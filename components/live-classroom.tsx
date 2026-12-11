"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { getConcept } from "@/lib/genome";
import { classroom, classroomAction, classroomStreamUrl } from "@/lib/api/client";
import { classroomActivityState, markSentence, reviewQueueLine } from "@/lib/classroom-state";
import {
  clearClassroomDraft,
  readClassroomDraft,
  readFollowUpDone,
  saveClassroomDraft,
  saveFollowUpDone,
} from "@/lib/classroom-draft";
import type { ClassroomSessionView, ClassroomSubmissionView } from "@/lib/types";

interface Data {
  session: ClassroomSessionView | null;
  availableConcepts: { id: string; title: string }[];
  reviewGate: string | null;
}

function newSubmissionId(): string {
  const rnd = globalThis.crypto?.randomUUID?.().replace(/-/g, "")
    ?? `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
  return `live_${rnd}`;
}

/** A connection fact the browser owns. `navigator.onLine` is a claim about the
 *  interface, not about the far end of the wire, so it is used only to choose
 *  the SENTENCE. Whether the answer arrived is decided by the server alone. */
function useOnline(): boolean {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine !== false);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  return online;
}

/**
 * One live classroom surface. The teacher gets the controls, the class's
 * answers and the marking; a pupil gets their own question, their own receipt
 * and their own feedback. Both read the SAME server snapshot.
 *
 * The stream is an EventSource of persisted versions. There is no client
 * mutation of the room: publish, pause, review and end all POST, and the
 * resulting version is what every connected browser sees.
 */
export default function LiveClassroom({ clsId, teacher = false }: { clsId: string; teacher?: boolean }) {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [conceptId, setConceptId] = useState("");
  const [choice, setChoice] = useState<number | null>(null);
  const [draftSaved, setDraftSaved] = useState(false);
  const [submitNote, setSubmitNote] = useState("");
  const [followUpDone, setFollowUpDone] = useState(false);
  const online = useOnline();
  const draftKey = useRef<string>("");

  const load = useCallback(async () => {
    const j = await classroom(clsId);
    setData(j as Data);
    return j as Data;
  }, [clsId]);

  useEffect(() => {
    let alive = true;
    load().catch((e) => { if (alive) setError(e instanceof Error ? e.message : "Could not read the live class"); });
    const es = new EventSource(classroomStreamUrl(clsId));
    const onSession = (ev: MessageEvent) => {
      try {
        const next = JSON.parse(ev.data) as ClassroomSessionView;
        setData((prev) => (prev ? { ...prev, session: next } : prev));
        setError("");
      } catch { /* a malformed event is ignored; the next version may be fine */ }
    };
    const onAbsent = () => setData((prev) => (prev ? { ...prev, session: null } : prev));
    es.addEventListener("session", onSession as EventListener);
    es.addEventListener("absent", onAbsent as EventListener);
    es.onerror = () => { /* EventSource reconnects by itself */ };
    return () => { alive = false; es.close(); };
  }, [clsId, load]);

  const act = async (body: Record<string, unknown>) => {
    setBusy(true);
    setError("");
    try {
      const j = await classroomAction(clsId, body);
      if (j.session !== undefined) {
        setData((prev) => (prev ? { ...prev, session: j.session ?? null } : prev));
      }
      if (j.error) {
        setError(j.error === "submissions_paused"
          ? "Submissions are closed for this activity."
          : j.error === "activity_changed"
            ? "Your teacher changed the activity. Your answer was not sent."
            : j.error === "already_submitted"
              ? "This activity already has your answer."
              : String(j.error).replace(/_/g, " "));
      }
      return j;
    } catch (e) {
      setError(e instanceof Error ? e.message : "The action did not complete");
      return null;
    } finally {
      setBusy(false);
    }
  };

  const session = data?.session ?? null;
  const activity = session?.activity ?? null;
  const mine = session?.me.submission ?? null;
  const canControl = !!session?.canControl;

  // ── THE PUPIL'S DRAFT, RESTORED FROM THIS DEVICE ────────────────────────
  // A dropped connection must not delete a choice the pupil already made.
  // The draft is keyed by room AND activity, so an older lesson's answer can
  // never be offered as the answer to this one.
  useEffect(() => {
    if (!session || !activity || mine) {
      setDraftSaved(false);
      return;
    }
    const key = `${session.id}:${activity.version}`;
    if (draftKey.current === key) return;
    draftKey.current = key;
    const held = readClassroomDraft(session.id, activity.version);
    if (held) {
      setChoice(held.choiceIndex);
      setDraftSaved(true);
      setSubmitNote("Your earlier choice was saved on this device and is shown again. Nothing has been sent yet.");
    } else {
      setChoice(null);
      setDraftSaved(false);
      setSubmitNote("");
    }
    setFollowUpDone(readFollowUpDone(session.id, activity.version));
  }, [session, activity, mine]);

  const state = useMemo(
    () => classroomActivityState({
      hasSession: !!session,
      sessionStatus: session?.status ?? null,
      hasActivity: !!activity,
      submissionsOpen: !!activity?.submissionsOpen,
      joined: !!session?.me.joined,
      hasSavedDraft: draftSaved,
      submitted: !!mine,
      reviewState: mine?.reviewState ?? null,
      online,
      followUpDone,
    }),
    [session, activity, draftSaved, mine, online, followUpDone],
  );

  if (!data && error) {
    return <p className="small" role="alert" style={{ color: "var(--margin-red)" }}>Live class: {error}</p>;
  }
  if (!data) return <p className="small muted">Loading the live class…</p>;

  const choose = (index: number) => {
    setChoice(index);
    setError("");
    if (!session || !activity) return;
    const saved = saveClassroomDraft({
      sessionId: session.id,
      activityVersion: activity.version,
      choiceIndex: index,
      at: Date.now(),
    });
    setDraftSaved(saved);
    setSubmitNote(saved ? "" : "This device could not save your choice, so keep this screen open until you send it.");
  };

  const send = async () => {
    if (!session || !activity || choice === null) return;
    setSubmitNote("");
    const result = await act({
      action: "submit",
      sessionId: session.id,
      questionId: activity.questionId,
      choiceIndex: choice,
      submissionId: newSubmissionId(),
    });
    if (result?.session?.me.submission) {
      clearClassroomDraft();
      setDraftSaved(false);
    } else if (draftSaved) {
      setSubmitNote("Not sent. Your choice is still saved on this device; send it again when you are connected.");
    }
  };

  const markFollowUp = () => {
    if (!session || !activity) return;
    if (saveFollowUpDone(session.id, activity.version)) setFollowUpDone(true);
    else setSubmitNote("This device could not record that. Your teacher can see the follow-up separately.");
  };

  const concept = activity ? getConcept(activity.conceptId) : null;
  const presentHref = activity && concept ? `/teach/${concept.subject}/${activity.conceptId}` : null;

  return (
    <section className="card" style={{ padding: 16 }} aria-label="Live classroom" data-live-classroom>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", alignItems: "baseline" }}>
        <p className="eyebrow" style={{ margin: 0 }}>Live classroom</p>
        <span className="chip">{teacher ? (canControl ? "You control this room" : "Read only") : "Pupil view"}</span>
      </div>

      {/* THE STATE IS THE FIRST THING ON THE SCREEN. It is a live region so a
          screen reader hears a change of activity or a returned note; ordinary
          typing and slide movement are not announced. */}
      {!teacher && (
        <div
          className={`live-state ${state.tone}`}
          data-live-state={state.id}
          role="status"
          aria-live={state.announce ? "polite" : "off"}
          aria-atomic="true"
        >
          <strong>{state.label}</strong>
          <span>{state.detail}</span>
        </div>
      )}

      {error && <p className="small" role="alert" style={{ color: "var(--margin-red)" }}>{error}</p>}
      {submitNote && <p className="small note" role="status" data-live-draft-note>{submitNote}</p>}

      {!session && teacher && (
        <div style={{ marginTop: 12 }}>
          <p className="small muted">
            Start a room, then publish a reviewed lesson activity. Pupils in this class join from their own devices.
            Pupils need an account and a place on this class; this room does not create a second identity.
          </p>
          <button className="btn" disabled={busy} onClick={() => void act({ action: "start" })}>
            {busy ? "Starting…" : "Start live class"}
          </button>
          {data.reviewGate && <p className="small muted" style={{ marginTop: 8 }}>{data.reviewGate}</p>}
        </div>
      )}

      {!session && !teacher && (
        <p className="small muted" style={{ marginTop: 12 }}>
          Your teacher has not opened a session for this class yet.
        </p>
      )}

      {session && (
        <>
          <p className="small muted" style={{ margin: "8px 0" }}>
            {session.counts.participants} joined · {session.counts.submitted} submitted · {session.counts.correct} correct by computer
            {teacher ? ` · ${session.counts.reviewed} reviewed by you` : ""}
          </p>

          {/* JOINING IS A PROPERTY OF THE ROOM, NOT OF AN ACTIVITY. */}
          {!teacher && !session.me.joined && session.status !== "ended" && (
            <button className="btn" disabled={busy} onClick={() => void act({ action: "join", sessionId: session.id })}>
              Join this class
            </button>
          )}

          {teacher && session.status !== "ended" && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", margin: "10px 0" }}>
              {activity == null && (
                <>
                  <label className="small" htmlFor={`pick-${session.id}`} style={{ display: "grid", gap: 4 }}>
                    <span>Activity lesson</span>
                    <select
                      id={`pick-${session.id}`}
                      value={conceptId}
                      onChange={(e) => setConceptId(e.target.value)}
                    >
                      <option value="">Choose a reviewed lesson…</option>
                      {data.availableConcepts.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                    </select>
                  </label>
                  <button
                    className="btn small"
                    disabled={busy || !conceptId}
                    onClick={() => void act({ action: "publish", sessionId: session.id, conceptId })}
                  >Publish activity</button>
                </>
              )}
              {presentHref && (
                <a className="btn secondary small" href={presentHref} target="_blank" rel="noreferrer">
                  Present this lesson
                </a>
              )}
              {activity && (
                <button className="btn small" disabled={busy} onClick={() => void act({ action: "publish", sessionId: session.id, conceptId: activity.conceptId })}>
                  Publish another activity
                </button>
              )}
              {session.status === "live"
                ? <button className="btn ghost small" disabled={busy} onClick={() => void act({ action: "pause", sessionId: session.id })}>Close submissions</button>
                : <button className="btn ghost small" disabled={busy} onClick={() => void act({ action: "resume", sessionId: session.id })}>Reopen submissions</button>}
              <button className="btn ghost small" disabled={busy} onClick={() => void act({ action: "end", sessionId: session.id })}>End class</button>
            </div>
          )}

          {activity ? (
            <div data-live-activity style={{ marginTop: 12 }}>
              <p className="eyebrow" style={{ margin: 0 }}>{activity.conceptTitle}</p>
              <p style={{ fontSize: 20, fontWeight: 650, margin: "6px 0 10px" }}>{activity.prompt}</p>
              {activity.figure && <p className="small muted">This activity includes a diagram on the pupil’s screen.</p>}

              {teacher ? (
                <>
                  <p className="small">
                    <b>The correct option is:</b> {activity.choices[session.answerIndex ?? -1] ?? "—"}
                  </p>
                  <p className="small note" data-live-review-queue>{reviewQueueLine(session.counts.submitted, session.counts.reviewed)}</p>
                  {session.participants.length === 0 ? (
                    <p className="small muted">No pupil has joined yet.</p>
                  ) : (
                    <div className="live-review-list">
                      {session.participants.map((p) => (
                        <ReviewRow
                          key={p.submissionId ?? p.handle}
                          participant={p}
                          choices={activity.choices}
                          followUps={data.availableConcepts.filter((c) => c.id !== activity.conceptId)}
                          canControl={canControl}
                          busy={busy}
                          onReview={(body) => act({ action: "review", sessionId: session.id, ...body })}
                        />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <LearnerAnswer
                  session={session}
                  activity={activity}
                  mine={mine}
                  choice={choice}
                  busy={busy}
                  stateId={state.id}
                  online={online}
                  onChoose={choose}
                  onSend={send}
                  onFollowUp={markFollowUp}
                  followUpDone={followUpDone}
                />
              )}
            </div>
          ) : (
            <p className="small muted" style={{ marginTop: 12 }}>
              {teacher
                ? "Publish a reviewed lesson above to put a question on every pupil’s screen."
                : "Waiting for your teacher to publish an activity."}
            </p>
          )}

          {teacher && (
            <p className="small muted" style={{ marginTop: 10 }}>
              Room version {session.version}. Every pupil screen follows it automatically. A computer mark is not a
              teacher’s judgement; the review panel is where you make one.
            </p>
          )}
        </>
      )}
    </section>
  );
}

function LearnerAnswer({
  session,
  activity,
  mine,
  choice,
  busy,
  stateId,
  online,
  onChoose,
  onSend,
  onFollowUp,
  followUpDone,
}: {
  session: ClassroomSessionView;
  activity: NonNullable<ClassroomSessionView["activity"]>;
  mine: ClassroomSubmissionView | null;
  choice: number | null;
  busy: boolean;
  stateId: string;
  online: boolean;
  onChoose: (index: number) => void;
  onSend: () => void | Promise<void>;
  onFollowUp: () => void;
  followUpDone: boolean;
}) {
  if (mine) {
    const learnerChoice = activity.choices[mine.choiceIndex];
    const correctAnswer = activity.choices[mine.correctChoiceIndex] ?? null;
    // The subject is the CONCEPT'S own; a lesson id's prefix is not a subject
    // and a follow-up link built from it lands on the wrong tree.
    const subject = getConcept(activity.conceptId)?.subject ?? null;
    return (
      <div data-live-receipt>
        <p style={{ margin: 0 }}>
          <strong className={mine.awarded === mine.marks ? "yes" : "no"}>
            {mine.awarded} / {mine.marks}
          </strong>{" "}
          <span className={`chip ${mine.markSource === "teacher" ? "warn" : ""}`}>
            {mine.markSource === "teacher" ? "Marked by your teacher" : "Marked by computer"}
          </span>
        </p>
        <p className="small muted" style={{ marginTop: 4 }}>
          {markSentence({
            correct: mine.correct,
            reviewState: mine.reviewState,
            teacherAwarded: mine.awarded,
            marks: mine.marks,
          })}
        </p>
        <p className="small muted">You chose: {learnerChoice}</p>

        {/* THE FEEDBACK A PUPIL ACTUALLY NEEDS: the right answer, what their
            own answer showed, the teacher's note and the next action. When no
            person has written a note, the screen says so rather than guessing
            why the pupil chose what they chose. */}
        {mine.reviewState === "returned" && (
          <div className="live-feedback" data-live-feedback role="status" aria-live="polite">
            <p className="eyebrow" style={{ margin: 0 }}>Feedback from your teacher</p>
            <ul>
              <li>
                <b>The correct answer:</b> {correctAnswer ?? "Ask your teacher to show it."}
              </li>
              <li>
                <b>Your answer:</b> {learnerChoice}.{" "}
                {mine.awarded === mine.marks
                  ? "The mark is yours; be ready to explain the reason, not only the choice."
                  : "The mark is not yet there. Compare your choice with the correct one and say which word or step made the difference."}
              </li>
              <li>
                <b>Your teacher’s note:</b>{" "}
                {mine.feedback && mine.feedback.trim()
                  ? mine.feedback
                  : "Your teacher confirmed the mark and did not add a written note."}
              </li>
            </ul>
            {/* THE NEXT STEP DEPENDS ON WHAT THE ANSWER ACTUALLY SHOWED. A
                pupil at full marks is not sent round the same explanation
                again; a pupil who missed it is sent to the explanation before
                another question. Neither claim is about mastery: both are
                about what this ONE answer supports. */}
            <div className="actions" style={{ marginTop: 8 }}>
              {mine.followUpConceptId && subject ? (
                <Link className="btn small" href={`/learn/${subject}/${mine.followUpConceptId}`}>
                  Do the follow-up your teacher set
                </Link>
              ) : mine.awarded === mine.marks && subject ? (
                <Link className="btn small" href={`/learn/${subject}/${activity.conceptId}`}>
                  Open the lesson again
                </Link>
              ) : subject ? (
                <Link className="btn small" href={`/learn/${subject}/${activity.conceptId}`}>
                  Read the explanation again
                </Link>
              ) : null}
              <Link className="btn ghost small" href={`/try/${activity.conceptId}`}>
                {mine.awarded === mine.marks ? "Try a harder question" : "Try another question"}
              </Link>
              {mine.followUpConceptId && !followUpDone && (
                <button type="button" className="btn ghost small" onClick={onFollowUp}>
                  I have done the follow-up
                </button>
              )}
              {followUpDone && <span className="small muted">Follow-up marked done on this device.</span>}
            </div>
          </div>
        )}

        {mine.reviewState !== "returned" && (
          <p className="small note">
            {mine.reviewState === "reviewed"
              ? "Your teacher has marked this answer and will send the note back."
              : "A person has not reviewed this answer yet. If you are unsure, ask your teacher in class."}
          </p>
        )}
      </div>
    );
  }

  if (!session.me.joined) {
    return <p className="note">Join the class above to answer this activity.</p>;
  }

  if (stateId === "activity-locked") {
    return <p className="note">Your teacher has closed this activity. Your choice has not been sent.</p>;
  }

  return (
    <div>
      <div style={{ display: "grid", gap: 8 }} role="group" aria-label="Choose one answer">
        {activity.choices.map((c, i) => (
          <button
            key={i}
            type="button"
            className={`btn ghost live-choice ${choice === i ? "warn" : ""}`}
            aria-pressed={choice === i}
            onClick={() => onChoose(i)}
            disabled={busy}
          >
            {c}
          </button>
        ))}
      </div>
      <button
        className="btn"
        style={{ marginTop: 10 }}
        disabled={busy || choice === null}
        onClick={() => void onSend()}
        data-live-submit
      >
        {busy ? "Sending…" : online ? "Send my answer" : "Try to send"}
      </button>
      {!online && (
        <p className="small muted" style={{ marginTop: 6 }}>
          You are offline. Your choice stays on this device; it has not reached your teacher.
        </p>
      )}
    </div>
  );
}

function ReviewRow({
  participant,
  choices,
  followUps,
  canControl,
  busy,
  onReview,
}: {
  participant: ClassroomSessionView["participants"][number];
  choices: string[];
  followUps: { id: string; title: string }[];
  canControl: boolean;
  busy: boolean;
  onReview: (body: Record<string, unknown>) => void | Promise<unknown>;
}) {
  // A mark is stored once, but the words may be edited and sent again. The box
  // starts from what the teacher already wrote, so a second visit is an edit
  // rather than a blank form that would overwrite a note by accident.
  const [awarded, setAwarded] = useState<number | null>(
    typeof participant.awarded === "number" ? participant.awarded : null,
  );
  const [note, setNote] = useState(participant.feedback ?? "");
  // SEEDED FROM THE ROOM, NOT FROM false. A note already with the pupil must
  // stay with the pupil: an edit that defaulted this to unchecked would flip a
  // returned review back to private and delete the feedback the pupil had
  // already read.
  const [send, setSend] = useState(participant.reviewState === "returned");
  const [followUp, setFollowUp] = useState(participant.followUpConceptId ?? "");
  const marks = participant.marks ?? 1;
  const submitted = participant.submitted;
  const reviewed = participant.reviewState === "reviewed" || participant.reviewState === "returned";
  const answer = typeof participant.choiceIndex === "number" ? choices[participant.choiceIndex] : null;

  return (
    <div className="live-review-row" data-live-review-row data-reviewed={reviewed ? "yes" : "no"}>
      <div className="live-review-head">
        <strong>{participant.handle}</strong>
        <span className={`chip ${reviewed ? "warn" : ""}`}>
          {submitted ? (reviewed ? "Reviewed" : "Needs review") : "Waiting"}
        </span>
      </div>
      {submitted ? (
        <>
          <p className="small" style={{ margin: "4px 0" }}>
            <b>Answer:</b> {answer ?? "—"}{" "}
            <span className="muted">
              (computer: {participant.correct ? "correct" : "not yet"})
            </span>
          </p>
          {canControl && (
            <div style={{ display: "grid", gap: 6, marginTop: 6 }}>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }} role="group" aria-label={`Mark for ${participant.handle}`}>
                {Array.from({ length: marks + 1 }, (_, n) => (
                  <button
                    key={n}
                    type="button"
                    className={`btn ghost small ${awarded === n ? "warn" : ""}`}
                    aria-pressed={awarded === n}
                    onClick={() => setAwarded(n)}
                  >
                    {n} / {marks}
                  </button>
                ))}
              </div>
              <label className="small" htmlFor={`note-${participant.handle}`}>
                <span>Feedback for this pupil</span>
                <textarea
                  id={`note-${participant.handle}`}
                  className="input"
                  rows={2}
                  maxLength={900}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="What was right, what to change, and what to try next."
                  style={{ width: "100%", marginTop: 4 }}
                />
              </label>
                            <label className="small" htmlFor={`follow-${participant.submissionId ?? participant.handle}`}>
                <span>What should this pupil do next?</span>
                <select
                  id={`follow-${participant.submissionId ?? participant.handle}`}
                  className="input"
                  value={followUp}
                  onChange={(e) => setFollowUp(e.target.value)}
                  style={{ width: "100%", marginTop: 4 }}
                >
                  <option value="">Nothing extra</option>
                  {followUps.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </label>
              <label className="small" style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <input type="checkbox" checked={send} onChange={(e) => setSend(e.target.checked)} />
                <span>Send this feedback to the pupil now</span>
              </label>
              <button
                type="button"
                className="btn small"
                disabled={busy || awarded === null || !participant.submissionId}
                onClick={() => void onReview({
                  submissionId: participant.submissionId,
                  awarded,
                  feedback: note,
                  returnToLearner: send,
                  followUpConceptId: followUp || null,
                })}
              >
                {reviewed ? "Update review" : "Save review"}
              </button>
            </div>
          )}
        </>
      ) : (
        <p className="small muted" style={{ margin: "4px 0" }}>No answer yet.</p>
      )}
    </div>
  );
}

