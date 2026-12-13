"use client";

// ── AN OFFLINE LESSON A LEARNER CAN ACTUALLY USE ────────────────────────────
//
// The pack is downloaded while online and kept in this browser under the
// learner's own id. With the network gone, the page reads the LOCAL pack model
// and marks each answer locally; the answer is then queued as a device event
// and sent through /api/evidence when the connection returns.
//
// The three status sentences are the contract: local-only work is never called
// synced; a queued answer is never called recorded; and only a server response
// that accepted (or de-duplicated) the event earns the synced state.
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import OfflineAuthoredAssessment from "@/components/offline-authored-assessment";
import { LessonStep, LessonSteps } from "@/components/lesson-steps";
import LessonAudioPlayer, { type AudioPlayerFrame } from "@/components/lesson-audio-player";
import { FigureGraphic } from "@/components/question-figure";
import { loadLocalProfileId, loadLocalProfileSecret, signOut } from "@/lib/client";
import { EVIDENCE_DOOR, offlinePack, offlinePackList } from "@/lib/api/client";
import {
  loadOfflineDraft,
  loadOfflinePack,
  localOfflinePacks,
  newOfflineSubmissionId,
  offlineEvent,
  removeOfflinePack,
  saveOfflineDraft,
  saveOfflinePack,
  type OfflineAnswer,
  type OfflineDraft,
  type OfflinePack,
} from "@/lib/offline-pack";
import { enqueueAnswer, flushQueue, postAnswer, queueSummary, setSyncScope } from "@/lib/sync-queue";
import { offlineAssessmentEvent, offlinePackProgress, type OfflineMark } from "@/lib/offline-assessment";
import type { AssessmentItem } from "@/lib/lesson-contract";
import type { Question } from "@/lib/types";
import { deleteStoredLesson, getStoredLesson } from "@/lib/lesson-store";

function sizeText(bytes: number | null): string {
  if (!bytes || !Number.isFinite(bytes)) return "";
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

interface ListedConcept { id: string; title: string; subject: string | null; review: string; bytes?: number }

/**
 * `useSearchParams` must sit inside a Suspense boundary or Next cannot prerender
 * this route. The query is what selects the downloaded pack, so it cannot be
 * dropped: a completion link that changes `?concept=` must reach the new pack.
 */
export default function OfflineStudyPage() {
  return (
    <Suspense fallback={<main className="container narrow page" style={{ paddingTop: 40 }}><p className="lead">Loading the offline lesson…</p></main>}>
      <OfflineStudy />
    </Suspense>
  );
}

function OfflineStudy() {
  const params = useSearchParams();
  const routeConcept = params.get("concept") ?? "";
  const [learnerId, setLearnerId] = useState<string | null>(null);
  const [secret, setSecret] = useState<string | null>(null);
  const [conceptId, setConceptId] = useState("");
  const [pack, setPack] = useState<OfflinePack | null>(null);
  const [audio, setAudio] = useState<Record<string, Blob> | null>(null);
  const [savedBytes, setSavedBytes] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [playerFrames, setPlayerFrames] = useState<AudioPlayerFrame[]>([]);
  const [draft, setDraft] = useState<OfflineDraft | null>(null);
  const [concepts, setConcepts] = useState<ListedConcept[]>([]);
  const [online, setOnline] = useState(true);
  const [pending, setPending] = useState(0);
  const [refused, setRefused] = useState(0);
  const [busy, setBusy] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const answered = useMemo(() => Object.values(draft?.answers ?? {}), [draft]);
  const allSynced = answered.length > 0 && answered.every((a) => a.status === "synced");
  const anyQueued = answered.some((a) => a.status === "queued");
  // WHAT THE LEARNER HAS FINISHED, AND WHAT COMES NEXT. The completion panel is
  // derived from the pack and the saved draft; it is not a stored flag that can
  // say "done" after a partial save. A pack with no activities is not complete.
  const progress = useMemo(() => offlinePackProgress(pack, draft), [pack, draft]);
  const nextPack = learnerId && pack
    ? localOfflinePacks(learnerId).find((candidate) => candidate.conceptId !== pack.conceptId) ?? null
    : null;

  const refreshQueue = useCallback(() => {
    const q = queueSummary();
    setPending(q.pending);
    setRefused(q.refused);
    return q;
  }, []);

  const sync = useCallback(async () => {
    if (!navigator.onLine) return;
    setBusy(true);
    try {
      const r = await flushQueue();
      // A HANDOVER CAN HAPPEN WHILE THIS REQUEST IS IN FLIGHT. The learner who
      // started it is captured in `learnerId`; if the device now names someone
      // else (or nobody), this result belongs to the previous person and must
      // not be written back under their key after sign-out. This is how a
      // cleared draft reappeared under A while B was signing in.
      if (!learnerId || loadLocalProfileId() !== learnerId) return;
      refreshQueue();
      if (r.pending === 0 && r.refused === 0) {
        setDraft((d) => {
          // AN EMPTY DRAFT IS NOT WORK. `loadOfflineDraft` returns an empty
          // object for a lesson this learner has not answered, and this effect
          // runs on every online mount — so saving unconditionally wrote an
          // empty `openmind:offline-draft:<id>:<concept>` key for every visitor,
          // which then looked like the previous learner's work on a shared
          // device. Only an existing draft that holds answers is rewritten.
          if (!d || Object.keys(d.answers).length === 0) return d;
          const answers = Object.fromEntries(Object.entries(d.answers).map(([k, a]) => [
            k, a.status === "queued" ? { ...a, status: "synced" as const } : a,
          ]));
          const next = { ...d, answers };
          if (learnerId) saveOfflineDraft(learnerId, next);
          return next;
        });
      }
    } finally {
      setBusy(false);
    }
  }, [learnerId, refreshQueue]);

  useEffect(() => {
    const id = loadLocalProfileId();
    const s = loadLocalProfileSecret();
    // The shell may not have loaded the profile yet when this page is opened
    // offline. Bind the queue here too, or a reloaded page would look at a
    // different (unscoped) queue and believe the learner had no saved work.
    setSyncScope(id);
    setLearnerId(id);
    setSecret(s);
    setOnline(navigator.onLine);
    setPending(queueSummary().pending);
    setRefused(queueSummary().refused);
    if (!id) return;
    void offlinePackList(id, s)
      .then((j) => { if (Array.isArray(j.concepts)) setConcepts(j.concepts); })
      .catch(() => { /* offline: local packs still work */ });
    const on = () => { setOnline(true); void sync(); };
    const off = () => { setOnline(false); refreshQueue(); };
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    if (navigator.onLine) void sync();
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, [refreshQueue, sync]);

  /**
   * THE QUERY OWNS THE PACK. Without this effect a completion link changed the
   * address but left the previous pack and its completion panel on screen: the
   * learner's next action was a dead end. It also clears the pack for
   * `/offline/study` so "Choose another lesson" reaches the picker.
   */
  useEffect(() => {
    let alive = true;
    setConceptId(routeConcept);
    setLoaded(false);
    if (!learnerId || !routeConcept) {
      setPack(null);
      setDraft(null);
      setAudio(null);
      setSavedBytes(null);
      setLoaded(true);
      return;
    }
    // THE DURABLE STORE FIRST: it is the only copy that holds the audio and
    // survives the browser deciding to clear a cache. The older localStorage
    // pack is still read, so a lesson saved before this change is not lost.
    void (async () => {
      const stored = await getStoredLesson(learnerId, routeConcept).catch(() => null);
      if (!alive) return;
      const local = stored?.pack
        ?? loadOfflinePack(learnerId, routeConcept)
        ?? localOfflinePacks(learnerId).find((p) => p.conceptId === routeConcept)
        ?? null;
      setPack(local);
      setAudio(stored?.audio ?? null);
      setSavedBytes(stored?.bytes ?? null);
      setDraft(local ? loadOfflineDraft(learnerId, routeConcept) : null);
      setMessage("");
      setError("");
      setLoaded(true);
    })();
    return () => { alive = false; };
  }, [learnerId, routeConcept]);

  // Object URLs for the saved Blobs. They are revoked when the pack changes or
  // the page closes; a frame with no Blob keeps its path and shows the player's
  // own "audio did not load" fallback rather than a blank control.
  useEffect(() => {
    const frames = pack?.frames ?? [];
    if (frames.length === 0) { setPlayerFrames([]); return; }
    const made: string[] = [];
    const next: AudioPlayerFrame[] = frames.map((frame) => {
      const blob = audio?.[frame.id];
      const url = blob ? URL.createObjectURL(blob) : frame.audio;
      if (blob) made.push(url);
      return {
        id: frame.id,
        eyebrow: frame.eyebrow,
        caption: frame.caption,
        speech: frame.speech,
        notation: frame.notation,
        audio: url,
        figure: frame.figure,
      };
    });
    setPlayerFrames(next);
    return () => { for (const url of made) URL.revokeObjectURL(url); };
  }, [pack, audio]);

  /** Switch packs from the local store, without a route fetch. A Next link to a
   *  query-string page asks the router for a payload the offline cache may not
   *  hold; that is how a next-lesson action left the lesson and landed on the
   *  offline plan. The pack is already on this device, so open it here. */
  const openPack = (candidate: OfflinePack) => {
    if (!learnerId) return;
    setPack(candidate);
    setDraft(loadOfflineDraft(learnerId, candidate.conceptId));
    setConceptId(candidate.conceptId);
    setMessage("");
    setError("");
    window.history.replaceState(null, "", `/offline/study?concept=${encodeURIComponent(candidate.conceptId)}`);
    window.scrollTo(0, 0);
  };

  const chooseAnother = () => {
    setPack(null);
    setDraft(null);
    setConceptId("");
    setMessage("");
    setError("");
    window.history.replaceState(null, "", "/offline/study");
    window.scrollTo(0, 0);
  };

  const download = async (id: string) => {
    if (!learnerId) return;
    setBusy(true);
    setError("");
    try {
      const j = await offlinePack(learnerId, secret, id);
      if (!saveOfflinePack(learnerId, j as unknown as OfflinePack)) throw new Error("This browser could not store the lesson.");
      setPack(j as unknown as OfflinePack);
      setConceptId(id);
      setDraft(loadOfflineDraft(learnerId, id));
      setMessage("Lesson downloaded. It will open from this device with no connection.");
      window.history.replaceState(null, "", `/offline/study?concept=${encodeURIComponent(id)}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not download the lesson");
    } finally {
      setBusy(false);
    }
  };

  const answer = async (q: Question, choiceIndex: number) => {
    if (!learnerId || !secret || !pack || !draft) return;
    if (draft.answers[q.id]) return;
    const submissionId = newOfflineSubmissionId();
    const at = Date.now();
    const correct = choiceIndex === q.answer;
    const event = offlineEvent(learnerId, pack, q, choiceIndex, at, submissionId);
    const first: OfflineDraft = {
      ...draft,
      answers: {
        ...draft.answers,
        [q.id]: {
          questionId: q.id,
          choiceIndex,
          correct,
          at,
          submissionId,
          eventId: event.id,
          status: "queued",
        },
      },
      updatedAt: at,
    };
    setDraft(first);
    saveOfflineDraft(learnerId, first);
    setMessage(navigator.onLine ? "Submitting your answer…" : "Saved on this device. It has not reached OpenMind's server.");

    if (!navigator.onLine) {
      enqueueAnswer({
        submissionId,
        url: EVIDENCE_DOOR,
        body: { id: learnerId, secret, events: [event] },
        deviceAt: at,
        queuedAt: at,
      });
      refreshQueue();
      return;
    }

    const out = await postAnswer(EVIDENCE_DOOR, {
      submissionId,
      body: { id: learnerId, secret, events: [event] },
      deviceAt: at,
    });
    // Same rule on the answer path: an online submission that resolves after a
    // hand-back must not restore the previous learner's draft on this device.
    if (loadLocalProfileId() !== learnerId) return;
    const sent = out.kind === "sent" ? await out.res.json().catch(() => null) : null;
    const status: OfflineAnswer["status"] = out.kind === "sent"
      ? ((sent?.accepted ?? 0) > 0 || (sent?.duplicates ?? 0) > 0 ? "synced" : "refused")
      : out.kind === "refused" ? "refused" : "queued";
    const final = { ...first, answers: { ...first.answers, [q.id]: { ...first.answers[q.id], status } } };
    setDraft(final);
    saveOfflineDraft(learnerId, final);
    refreshQueue();
    if (status === "synced") setMessage("Synced — this answer has been received and recorded.");
    else if (status === "refused") setError("The server refused this answer. It was not recorded.");
    else setMessage("Not yet synced. Your answer is saved on this device and will retry.");
  };

  const answerAssessment = async (
    item: AssessmentItem,
    mark: OfflineMark,
    response: string[],
    working: string[],
  ) => {
    if (!learnerId || !secret || !pack || !draft) return;
    if (draft.answers[item.id]) return;
    const submissionId = newOfflineSubmissionId();
    const at = Date.now();
    const event = offlineAssessmentEvent(learnerId, pack, item, mark, at, submissionId);
    const first: OfflineDraft = {
      ...draft,
      answers: {
        ...draft.answers,
        [item.id]: {
          questionId: event.questionId,
          assessment: true,
          itemId: item.id,
          response,
          working,
          awarded: mark.awarded,
          marks: mark.marks,
          parts: mark.parts,
          correct: mark.correct,
          at,
          submissionId,
          eventId: event.id,
          status: "queued",
        },
      },
      updatedAt: at,
    };
    setDraft(first);
    saveOfflineDraft(learnerId, first);
    setMessage(navigator.onLine
      ? "Submitting your assessment…"
      : "Assessment marked on this device. It has not reached OpenMind's server.");

    if (!navigator.onLine) {
      enqueueAnswer({
        submissionId,
        url: EVIDENCE_DOOR,
        body: { id: learnerId, secret, events: [event] },
        deviceAt: at,
        queuedAt: at,
      });
      refreshQueue();
      return;
    }

    const out = await postAnswer(EVIDENCE_DOOR, {
      submissionId,
      body: { id: learnerId, secret, events: [event] },
      deviceAt: at,
    });
    if (loadLocalProfileId() !== learnerId) return;
    const sent = out.kind === "sent" ? await out.res.json().catch(() => null) : null;
    const status: OfflineAnswer["status"] = out.kind === "sent"
      ? ((sent?.accepted ?? 0) > 0 || (sent?.duplicates ?? 0) > 0 ? "synced" : "refused")
      : out.kind === "refused" ? "refused" : "queued";
    const final = { ...first, answers: { ...first.answers, [item.id]: { ...first.answers[item.id], status } } };
    setDraft(final);
    saveOfflineDraft(learnerId, final);
    refreshQueue();
    if (status === "synced") setMessage("Synced — this assessment has been received and recorded.");
    else if (status === "refused") setError("The server refused this assessment. It was not recorded.");
    else setMessage("Not yet synced. Your assessment is saved on this device and will retry.");
  };

  if (!learnerId) {
    return (
      <main className="container narrow page" style={{ paddingTop: 40 }}>
        <h1>Offline lesson</h1>
        <p className="lead">
          Start a profile first — it is free and you do not need an account — then
          download a lesson here. After that it opens with no connection.
        </p>
        <Link href="/onboarding" className="btn">Start learning →</Link>
      </main>
    );
  }

  if (!loaded) {
    return (
      <main className="container narrow page" style={{ paddingTop: 40 }}>
        <p className="lead">Opening the lesson on this phone…</p>
      </main>
    );
  }

  // A LESSON THAT WAS NEVER SAVED IS A SENTENCE, NOT A BLANK PAGE. Opened from
  // a bookmark with no connection, the page says which lesson is missing and
  // what to do on the next connection.
  if (!pack && routeConcept && !online) {
    return (
      <main className="container narrow page" style={{ paddingTop: 40 }}>
        <p className="eyebrow">Offline learning</p>
        <h1>This lesson is not on this phone</h1>
        <p className="lead">
          It was not saved before the connection went. Nothing is lost. Connect to the internet,
          open the lesson and press <b>Save lesson for offline</b>.
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link href="/" className="btn ghost">← Home</Link>
          <Link href="/offline/study" className="btn ghost">Lessons on this phone</Link>
        </div>
      </main>
    );
  }

  if (!pack) {
    return (
      <main className="container narrow page" style={{ paddingTop: 40 }}>
        <p className="eyebrow">Offline learning</p>
        <h1>Download a lesson</h1>
        <p className="lead">
          These are OpenMind-authored lessons. The pack includes the teaching, the lesson's keyed
          assessment where it can be marked on a device, and three practice questions;
          this device can mark them without a connection and send the evidence when it reconnects.
        </p>
        {!online && <p className="note">You are offline. Lessons already downloaded on this device are listed below.</p>}
        {error && <p className="small" role="alert" style={{ color: "var(--margin-red)" }}>{error}</p>}
        {message && <p className="small" role="status">{message}</p>}
        <div className="card soft">
          <label htmlFor="offline-concept" className="eyebrow">Lesson</label>
          <select id="offline-concept" value={conceptId} onChange={(e) => setConceptId(e.target.value)} style={{ width: "100%", margin: "6px 0 10px" }}>
            <option value="">Choose a lesson…</option>
            {concepts.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title} · {c.review.replace(/-/g, " ")}
                {typeof c.bytes === "number" && c.bytes > 0
                  ? ` · ${c.bytes < 1024 * 1024 ? `${Math.max(1, Math.round(c.bytes / 1024))} KB` : `${(c.bytes / (1024 * 1024)).toFixed(1)} MB`}`
                  : ""}
              </option>
            ))}
          </select>
          <button className="btn" disabled={busy || !conceptId || !online} onClick={() => void download(conceptId)}>
            {busy ? "Downloading…" : "Download lesson"}
          </button>
        </div>
        {localOfflinePacks(learnerId).length > 0 && (
          <section style={{ marginTop: 18 }}>
            <p className="eyebrow">Already on this device</p>
            {localOfflinePacks(learnerId).map((p) => (
              <p key={p.conceptId} style={{ margin: "6px 0" }}>
                <Link className="btn ghost small" href={`/offline/study?concept=${encodeURIComponent(p.conceptId)}`}>{p.title} →</Link>
              </p>
            ))}
          </section>
        )}
        <p className="small muted" style={{ marginTop: 18 }}><Link href="/offline">← Offline plan</Link></p>
      </main>
    );
  }

  // ONE LABEL PER PART THE PACK ACTUALLY HOLDS. A pack with no drawing has no
  // "See it" step, and a lesson that names no wrong move has no traps step, so a
  // learner is never handed an empty screen and told it is a step.
  const offlineSteps = [
    "Start here",
    "The idea",
    ...(pack.plan.figure ? ["See it"] : []),
    ...(pack.plan.traps.length > 0 ? ["Where it goes wrong"] : []),
  ];

  return (
    <main className="container narrow page" style={{ paddingTop: 36 }} data-offline-study>
      <p className="eyebrow">Offline lesson · {pack.title}</p>
      <h1>{pack.title}</h1>
      {/* A LIVE REGION THAT EXISTS BEFORE THE RESULT. Mounting a status region
          at the same moment as its message is not reliably announced; this one
          is present from the first lesson render and only its text changes. */}
      <p className="visually-hidden" role="status" aria-live="polite" data-offline-live>
        {progress.complete
          ? `Lesson complete: ${pack.title}. ${progress.correct} of ${progress.total} activities fully correct.`
          : ""}
      </p>
      <p className="small muted">{pack.review.replace(/-/g, " ")} · {pack.rights.basis} ({pack.rights.licence})</p>
      {savedBytes ? (
        <p className="small" data-offline-size>
          Saved on this phone · {sizeText(savedBytes)} · {playerFrames.length} spoken frames
        </p>
      ) : null}
      <p className="small muted" data-pack-language={pack.language}>
        Teaching: {pack.language.toUpperCase()}
        {pack.requestedLanguage && pack.requestedLanguage !== pack.language
          ? ` (requested ${pack.requestedLanguage.toUpperCase()}; no complete translation, so this pack is English)`
          : ""}
        {" · "}Questions: {(pack.questionLanguage ?? "en").toUpperCase()}
      </p>
      {pack.complete === false && (
        <p className="note small" role="status">
          This is a partial translation. The teaching is in {pack.language.toUpperCase()}
          {pack.questionsTranslated === false ? " and the marked questions are in English" : ""}.
          It is labelled partial rather than presented as a complete translation.
        </p>
      )}
      {progress.total > 0 && (
        <p className="small muted" data-offline-progress>
          {progress.answered} of {progress.total} activities answered
          {progress.complete ? " · all done" : ""}
        </p>
      )}

      {/* THE STATUS IS A SCREEN, NOT A PROMISE. Each state names what has
          actually happened to the learner's work. */}
      {!online && (
        <div className="note" role="status" data-offline-status="working">
          <b>Working offline</b>
          <p className="small" style={{ margin: "4px 0 0" }}>
            Local only. Your answer has been saved on this device. It has not yet reached OpenMind's server.
          </p>
        </div>
      )}
      {online && pending > 0 && (
        <div className="note" role="status" data-offline-status="syncing">
          <b>Synchronising</b>
          <p className="small" style={{ margin: "4px 0 0" }}>Your saved work is being submitted.</p>
        </div>
      )}
      {online && pending === 0 && allSynced && (
        <div className="note" role="status" data-offline-status="synced">
          <b>Synced</b>
          <p className="small" style={{ margin: "4px 0 0" }}>Your work has been received and recorded.</p>
        </div>
      )}
      {online && pending === 0 && anyQueued && refused === 0 && (
        <p className="small note">There is saved work still to send. It will retry when the connection is available.</p>
      )}
      {refused > 0 && <p className="small" role="alert" style={{ color: "var(--margin-red)" }}>{refused} saved answer(s) were refused by the server and were not recorded.</p>}
      {message && <p className="small" role="status">{message}</p>}
      {error && <p className="small" role="alert" style={{ color: "var(--margin-red)" }}>{error}</p>}

      {playerFrames.length > 0 && (
        <section className="card" style={{ marginTop: 16 }} data-offline-audio>
          <p className="eyebrow" style={{ margin: 0 }}>Listen · {playerFrames.length} spoken frames</p>
          <LessonAudioPlayer frames={playerFrames} label={`Listen to ${pack.title}`} />
          <p className="small muted" style={{ margin: "8px 0 0" }}>
            English, computer voice. Every sound and picture is on this phone, so none of this uses data.
          </p>
        </section>
      )}

      {/* THE SAME READ, ONE STEP AT A TIME, WITH NO SIGNAL.

          The online lesson is stepped (`components/lesson-steps`), and the offline
          page cannot use that route: it is served by the app, and the pack is the
          copy that survives with no connection. So the cached page carries the
          same four parts of the teaching in the same order — what it builds, the
          idea, the picture, the wrong moves — through the SAME stepper component,
          with the same bar, the same Next and the same read-aloud. A step whose
          content the pack does not hold is not shown, so a lesson with no drawing
          has no "See it" step rather than an empty one. The marked check follows
          the steps and is never behind them. */}
      <LessonSteps labels={offlineSteps} lang={pack.language}>
        <LessonStep index={0}>
          <section id="offline-teaching" className="card">
            <p className="eyebrow">What this builds</p>
            <p><b>{pack.plan.objective}</b></p>
            <p>{pack.plan.intuition}</p>
          </section>
        </LessonStep>
        <LessonStep index={1}>
          <section className="card">
            <p className="eyebrow">The idea</p>
            {pack.plan.idea.map((p, i) => <p key={i}>{p}</p>)}
          </section>
        </LessonStep>
        {pack.plan.figure && (
          <LessonStep index={2}>
            <section className="card">
              <p className="eyebrow">See it</p>
              <figure style={{ margin: "10px 0 0" }}>
                <FigureGraphic spec={pack.plan.figure.spec} />
                <figcaption className="small muted" style={{ marginTop: 4 }}>{pack.plan.figure.caption}</figcaption>
              </figure>
            </section>
          </LessonStep>
        )}
        {pack.plan.traps.length > 0 && (
          <LessonStep index={offlineSteps.length - 1}>
            <section className="card">
              <p className="eyebrow">Where it goes wrong</p>
              {pack.plan.traps.map((t, i) => (
                <p key={i} className="small"><b>{t.move}</b> — {t.why}</p>
              ))}
            </section>
          </LessonStep>
        )}
      </LessonSteps>

      <section style={{ marginTop: 20 }} id="offline-check">
        <p className="eyebrow">Your check</p>
        <p className="small muted">
          Marked on this device. Your answers are saved here and sent when the connection returns.
        </p>
      </section>

      <OfflineAuthoredAssessment
        pack={pack}
        draft={draft}
        onSubmit={(item, mark, response, working) => void answerAssessment(item, mark, response, working)}
      />

      <section style={{ marginTop: 20 }}>
        <p className="eyebrow">More practice</p>
        {/* THE PACK NOW CARRIES THE AUTHORED KEYED ITEMS ABOVE. What it still
            cannot carry honestly is prose needing a human, and code needing a
            runner. The written route remains the printed worksheet, and the
            teacher key stays on its own teacher-only page. */}
        <p className="small note">
          These generated questions are extra marked practice. For prose, code and the
          full written assessment, use the printable worksheet; the teacher answer key
          is a separate, teacher-only page.
          {pack.subject ? <> <Link href={`/print/${pack.subject}/${pack.conceptId}`}>Open the printable worksheet →</Link></> : null}
        </p>
        {pack.questions.map((q, qi) => {
          const a = draft?.answers[q.id];
          return (
            <div key={q.id} className="card soft" style={{ marginBottom: 12 }} data-offline-question={q.id}>
              <p style={{ fontWeight: 650 }}>{qi + 1}. {q.prompt}</p>
              {q.figure && <div style={{ margin: "6px 0" }}><FigureGraphic spec={q.figure} /></div>}
              <div style={{ display: "grid", gap: 6 }}>
                {q.choices.map((c, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`btn ghost ${a?.choiceIndex === i ? "warn" : ""}`}
                    disabled={!!a || busy}
                    aria-pressed={a?.choiceIndex === i}
                    onClick={() => void answer(q, i)}
                  >{c}</button>
                ))}
              </div>
              {/* THE VERDICT IS ANNOUNCED FROM A REGION THAT ALREADY EXISTS. A
                  status box mounted with its first message is not reliably read. */}
              <p className="visually-hidden" role="status" aria-live="polite" data-offline-feedback-live>
                {a
                  ? `${a.correct ? "Correct." : "Not yet."} ${a.correct ? "How this works: " : "Why not: "}${q.explanation}`
                  : ""}
              </p>
              {a && (
                <div className="note" style={{ marginTop: 8 }} data-offline-answer-status={a.status}>
                  <b>{a.correct ? "✓ Correct" : "Not yet"}</b>{" "}
                  <span className="small">
                    {a.status === "synced" ? "Synced — recorded on the server." : a.status === "refused" ? "Refused by the server; not recorded." : "Local only — saved on this device, not yet confirmed by the server."}
                  </span>
                  {/* A CORRECT CHOICE STILL NEEDS THE REASON. "How this works" stays
                      true even when the explanation also contrasts the wrong options. */}
                  <p className="small" style={{ margin: "4px 0 0" }}>
                    <b>{a.correct ? "How this works: " : "Why not: "}</b>{q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {progress.complete && (
        <section
          className="card primary"
          style={{ marginTop: 20 }}
          data-offline-complete
          aria-label={`Lesson complete: ${pack.title}`}
        >
          <p className="eyebrow" style={{ margin: 0 }}>Lesson complete</p>
          <h2 className="next-title" style={{ margin: "8px 0 4px" }}>{pack.title}</h2>
          <p className="small" style={{ margin: "0 0 4px" }}>
            <b>{progress.correct} of {progress.total}</b> activities fully correct
            {progress.assessmentItems > 0 && progress.marksAvailable > 0
              ? <> · <b>{progress.marksAwarded}/{progress.marksAvailable}</b> marks on the marked work</>
              : null}.
          </p>
          <p className="small muted" style={{ margin: "0 0 10px" }}>
            {allSynced
              ? "Your work is saved on this device and has been recorded by OpenMind."
              : pending > 0
                ? "Your work is saved on this device. It will sync when the connection returns."
                : "Your work is saved on this device."}
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            {nextPack ? (
              <button type="button" className="btn" onClick={() => openPack(nextPack)}>
                Another downloaded lesson: {nextPack.title} →
              </button>
            ) : (
              <button type="button" className="btn" onClick={chooseAnother}>Choose another lesson →</button>
            )}
            <a className="btn ghost small" href="#offline-teaching">Revisit the explanation</a>
            {progress.assessmentItems > 0 && (
              <a className="btn ghost small" href="#offline-assessment">Review the marked work</a>
            )}
          </div>
          <p className="small muted" style={{ margin: "10px 0 0" }}>
            Come back to this lesson after a few days and explain the idea again. That is how you check it stayed.
          </p>
        </section>
      )}

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16 }}>
        {online && (pending > 0 || anyQueued) && (
          <button className="btn" disabled={busy} onClick={() => void sync()}>Sync now</button>
        )}
        <button
          className="btn ghost small"
          onClick={() => {
            // THIS LESSON ONLY. The old control said "this lesson" while
            // clearing every pack the learner had; a delete must remove what it
            // names.
            if (learnerId) {
              removeOfflinePack(learnerId, pack.conceptId);
              void deleteStoredLesson(learnerId, pack.conceptId).catch(() => { /* already gone */ });
            }
            setPack(null);
            setAudio(null);
            setSavedBytes(null);
            setDraft(null);
            setMessage("This lesson was removed from this device.");
            window.dispatchEvent(new Event("openmind:lesson-saved"));
          }}
        >Remove this lesson from this device</button>
        {/* A SHARED HANDSET MUST BE HANDED BACK EVEN WITH NO NETWORK. The
            sign-out is local-first (see `signOut`): packs and drafts go, the
            unsynchronised queue stays scoped to this learner, and the next
            person cannot inherit the identity or the answers on screen. */}
        <button
          className="btn ghost small"
          disabled={leaving}
          onClick={async () => {
            setLeaving(true);
            await signOut();
            // STAY ON THIS DEVICE'S CACHED PAGE. A redirect to /onboarding is
            // a network navigation; offline it lands on a browser error page,
            // which is not a hand-back a learner can understand. Clearing the
            // local identity is the hand-back, and this screen then renders its
            // own sign-in prompt from the cached app shell.
            setLearnerId(null);
            setSecret(null);
            setPack(null);
            setDraft(null);
            setPending(0);
            setRefused(0);
            setMessage("");
          }}
        >
          {leaving ? "Handing back…" : "Hand back this device"}
        </button>
        <Link href="/offline" className="btn ghost small">← Offline plan</Link>
      </div>
    </main>
  );
}
