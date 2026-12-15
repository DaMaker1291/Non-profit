"use client";

// ─────────────────────────────────────────────────────────────────────────────
// LEARN — the learner's OWN curriculum, with a status per topic.
//
// This page used to print the PLATFORM's concept count under the learner's own
// qualification, and read the flat `board` field that mirrors a learner's FIRST
// subject. Measured against the real courses those are different numbers:
// uk-alevel/a2 covers 43 of 67 maths concepts and uk-gcse/foundation 55 of 67,
// so an A2 learner was reading `place-value` and `addition` as A-Level work and
// a Foundation learner was reading completing-square and binomial under a
// Foundation heading.
//
// Three claims, each made where it can be checked:
//
//   THE LIST IS THE COURSE. It comes from `coverageOf(specForProfile(p, subject))`
//   — the course resolved WITH the subject — and the header cannot print the
//   platform's count as if it were the learner's. A course the learner has not
//   finished choosing lists nothing rather than everything.
//
//   THE TOPICS CARRY A STATUS. One band per topic, from the learner's own
//   answers, through the SAME function that bands a single concept. A second
//   threshold here would give one learner two words for the same 8 of 10.
//
//   WHAT IS OUTSIDE IS NAMED. Not deleted, and not presented as the syllabus:
//   the genome is larger than any qualification, and that is a feature.
//
// The evidence chips stay honest. A concept with no recorded answer says
// nothing at all about recall — not "0%", not "weak" — because a prior is not a
// measurement.
// ─────────────────────────────────────────────────────────────────────────────
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { loadLocalProfileId, useI18n, useProfile, useRecordedRevision } from "@/lib/client";
import { bySubject } from "@/lib/genome";
import { planFor } from "@/lib/lesson-plans";
import { chooseSubjectStart } from "@/lib/subject-start";
import { ctitle, cblurb } from "@/lib/content-i18n";
import { proofLabelKey } from "@/lib/proof";
import { conceptStanding, demonstratedLabelKey } from "@/lib/learner-model";
import { canonicalNext } from "@/lib/next-action";
import { coverageOf, courseGaps, resolveCourse, specForProfile } from "@/lib/specifications";
import { dimensionFor, loadLedger, type LedgerFetch } from "@/lib/evidence-view";
import { hasRecordedWorkInSubject } from "@/lib/learner-work";
import { bandKey } from "@/components/dims";
import { SubjectTheoryMap } from "@/components/subject-theory-map";
import NextStep from "@/components/next-step";
import SubjectStart from "@/components/subject-start";
import { isAudioSubject } from "@/lib/lesson-audio-config";
import { fill } from "@/lib/i18n-core";
import type { SubjectId } from "@/lib/types";

export default function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject: raw } = use(params);
  const { t, lang } = useI18n();
  const { state } = useProfile();
  const recorded = useRecordedRevision();
  const [ledger, setLedger] = useState<LedgerFetch | null>(null);
  const subject = (["maths", "physics", "chemistry", "biology", "computing"] as SubjectId[]).includes(raw as SubjectId)
    ? (raw as SubjectId)
    : "maths";
  const label = t(`subj.${subject}`);
  const p = state?.profile;

  // THE LEDGER IS PART OF THIS PAGE'S EVIDENCE. The profile projection is the
  // fast path, but a just-recorded answer can be in the ledger before it is
  // folded into `progress`; treating that learner as unplaced would offer a
  // starting-point check they have already begun. Re-read on every confirmed
  // recording, through the same signal the rest of the app uses.
  useEffect(() => {
    const pid = loadLocalProfileId();
    if (!pid) return;
    let live = true;
    loadLedger(pid).then((l) => { if (live) setLedger(l); }).catch(() => { /* no ledger is the honest fallback */ });
    return () => { live = false; };
  }, [recorded]);
  const ledgerHasSubject = ledger?.events.some((event) => event.subject === subject) ?? false;
  // "We have not measured you" and "here is your next step" are different
  // claims. A learner with no recorded work gets the course's opening lesson,
  // honestly labelled as the beginning — never as a personal recommendation,
  // which would imply a judgement no evidence supports.
  // EVIDENCE IS SUBJECT-SCOPED. A maths-only learner who adds physics has not
  // been measured in physics; this page must not call the first physics concept
  // "your next step" on the strength of a maths record.
  const noEvidence = !hasRecordedWorkInSubject(state, subject) && !ledgerHasSubject;

  // The WHOLE subject, as the genome defines it. This is the platform's list,
  // not the learner's course, so it is never the thing the header counts.
  const all = bySubject(subject);

  // What this learner's course still has not decided FOR THIS SUBJECT. A
  // learner who declared no subjects has nothing to configure, so the page
  // still lists the subject rather than refusing to render.
  const gaps = p ? courseGaps(p, subject) : [];

  // THE COURSE IN FORCE, resolved WITH the subject. Null until the course is
  // complete: a recommendation must never rest on a course nobody chose.
  // Only a MAPPED curriculum may be counted as the learner's course. A valid
  // non-qualification stage has no gaps and no qualification; naming the
  // country's first qualification there would be the GCSE Foundation defect.
  const active = p && gaps.length === 0 && resolveCourse(p, subject).mapped
    ? specForProfile(p, subject)
    : null;
  const inCourse = active ? coverageOf(active).filter((c) => c.subject === subject) : null;
  const listed = inCourse ?? all;
  /** The ids a chemistry placement may choose from. A start outside the course
   *  is refused rather than offered. */
  const courseIds = inCourse ? inCourse.map((c) => c.id) : [];

  // "Measured" means the learner's own record holds at least one answer — never
  // a mastery threshold. Counting by the score would describe untouched
  // concepts as progress.
  const askedOf = (id: string) => state?.progress[id]?.attempts ?? 0;
  const correctOf = (id: string) => state?.progress[id]?.correct ?? 0;
  const touched = listed.filter((c) => askedOf(c.id) > 0).length;
  // "Mastered" is the engine's own finished state, not a second threshold: a
  // concept counts here only when `conceptStanding` says the learner has
  // demonstrated it. Practising is not mastery, and the two counts are printed
  // as two different facts.
  const mastered = state
    ? listed.filter((c) => conceptStanding(state, c.id).done).length
    : 0;

  // What the course does NOT cover: computed, not assumed away, and never
  // deleted — it stays one link away on the same screen.
  const inIds = inCourse ? new Set(inCourse.map((c) => c.id)) : null;
  const outside = inIds ? all.filter((c) => !inIds.has(c.id)) : [];

  // WHICH IDEA "YOU ARE HERE" IS — not the first row, and not a guess. It is the
  // concept the ONE canonical action points at FOR THIS SUBJECT, so this list,
  // Home and the lesson result cannot name different next actions. The ledger
  // is supplied so a just-recorded answer counts before the model catches up.
  const canonical = state
    ? canonicalNext(state, ledger, { tt: t, title: (id) => ctitle(lang, id), subject })
    : null;
  const currentId = canonical?.action.conceptId ?? null;

  // THE PAGE'S ACTION MUST STAY INSIDE THIS COURSE.
  //
  // `currentId` is a GLOBAL decision: it ranks the whole learner model and does
  // not know which subject page is asking. On a Chemistry page it can name a
  // Mathematics idea. The chooser below validates that hint against this
  // subject's share of `coverageOf(active)` and refuses any cross-subject or
  // out-of-course fallback. If the course has no usable lesson, it answers null
  // and the page prints the unavailable state rather than sending a Chemistry
  // learner to Fractions.
  const startId = chooseSubjectStart(subject, active, currentId).conceptId;

  const subjectCode = active?.spec.subjectCodes?.[subject] ?? null;
  const syllabus = active?.spec.syllabi?.[subject] ?? null;
  const qualification = active
    ? `${active.spec.name} ${label}${subjectCode ? ` (${subjectCode})` : ""}`
    : null;

  /** One row of the syllabus. EVERY fact in it comes from
   *  lib/learner-model#conceptStanding — the same function the published static
   *  page asks. This row used to band a concept with its own accuracy ratio
   *  while the static list used the shared proof vocabulary, so one learner's
   *  record produced two different words for one idea depending on the product.
   *
   *  The marker is the ONE glyph a list can afford: ✓ finished (as the ENGINE
   *  means it), ◐ underway, ○ nothing measured. An unmeasured concept is ○, and
   *  says "not yet measured" — never "0%" and never "weak": a prior is not a
   *  measurement. */
  const row = (c: (typeof all)[number]) => {
    const s = state ? conceptStanding(state, c.id) : null;
    const pr = state?.progress[c.id];
    const mark = s?.mark === "done" ? "✓" : s?.mark === "underway" ? "◐" : "○";
    // ONE DECISION, ONE MARKER. `currentId` is the global engine's choice and
    // can point outside this course; `startId` is that hint after the subject
    // scoper. Marking `here` from the first while marking `recommended` from the
    // second let a fallback page show no row as "here" at all.
    const here = !!s && startId === c.id;
    const plan = planFor(c.id);
    const hasPlan = Boolean(plan);
    const recommended = startId === c.id;
    const reviewNote = plan?.review === "unreviewed" ? t("plan.unreviewed") : t("plan.reviewed");
    return (
      <Link key={c.id} href={`/learn/${subject}/${c.id}`} className={`concept-row${recommended ? " is-start" : ""}`}>
        <span className="grow">
          <b>
            <span className="mark" aria-hidden="true" style={{ fontFamily: "var(--mono)", marginInlineEnd: 6 }}>{mark}</span>
            {ctitle(lang, c.id)}
          </b>
          {!s?.proved && !here && <span className="blurb">{cblurb(lang, c.id)}</span>}
          {here && s && (s.pending.length > 0 || s.blockedBy.length > 0) && (
            <span className="standing" style={{ display: "block", marginTop: 4 }}>
              {/* ONE RUNG, NOT FOUR. This row used to carry the whole proof
                  breakdown — "You have demonstrated: Recall, Application" and
                  "You haven't yet demonstrated: Transfer, Long-term retention"
                  — which is four chips of a card's worth of detail inside one
                  line of a fifty-five-row index, and it repeated what the row's
                  own proof chip already says about what IS known. What the row
                  adds is the ONE rung the next session is aimed at; the rest is
                  on Home, where it belongs. */}
              {s.pending.length > 0 && (
                <span className="small">
                  <span className="muted">{t("next.notYetDemonstrated")}</span>{" "}
                  <span className="chip on" style={{ marginInlineStart: 6 }}>
                    △ {t(demonstratedLabelKey(s.pending[0]))}
                  </span>
                </span>
              )}
              {s.blockedBy.length > 0 && (
                <span style={{ display: "block", marginTop: 4 }} className="small muted">
                  {t("common.prereqs")} {s.blockedBy.map((id) => ctitle(lang, id)).join(" · ")} — {t("path.prerequisite")}
                </span>
              )}
            </span>
          )}
        </span>
        {/* THE CELL SAYS SOMETHING, OR NOTHING. Every row used to carry a grey
            "Not yet measured" pill, so 55 identical pills were the loudest thing
            on the page and none of them told a learner anything the row's own ○
            did not. A row now reports only when the record has something to
            report: the strongest proof it has, and the answers behind it. */}
        {(hasPlan || s?.proved || (pr && pr.attempts > 0)) && (
          <span className="concept-state">
            {/* WHICH ROWS ARE ACTUALLY TAUGHT. The list is the course, and every
                concept now opens a complete lesson plan; the lesson page still
                prints whether that plan is unreviewed, because "has a lesson"
                and "has been reviewed" are different claims. "Lesson" is
                `learn.lesson`, authored in all fifteen dictionaries. A plain
                chip, never `good`: the colour means demonstrated, and a lesson
                that exists is not evidence that anything was learned. */}
            {/* "Start" is only true of a learner who has not started. With
                evidence the highlighted row is the NEXT idea, and calling it a
                start re-created the tester's "why is it sending me back to the
                beginning?" reaction on a page that already knew better. */}
            {recommended && <span className="chip start-chip">{noEvidence ? t("plan.start") : t("learn.next")}</span>}
            {hasPlan && (
              <span className="chip" title={reviewNote} aria-label={`${t("learn.lesson")} — ${reviewNote}`}>
                {t("learn.lesson")}
              </span>
            )}
            {s?.proved && (
              <span className={`chip ${s.proved !== "supported" ? "good" : ""}`}>{t(proofLabelKey(s.proved))}</span>
            )}
            {pr && pr.attempts > 0 && (
              <span className="mono small muted">{pr.correct}/{pr.attempts}</span>
            )}
          </span>
        )}
        {/* NO PER-ROW ARROW. Every row IS a link, and 55 identical "→" down the
            right edge is a column of decoration that says the same thing 55
            times — the pointer and the full-row target already say it. */}
      </Link>
    );
  };

  // The two sentences about WHICH course is in force, and they are different
  // sentences: a course not yet finished is named as such, and a finished one
  // says how much of the subject it covers.
  const courseNote = p && gaps.length > 0
    ? t("curr.unmapped")
    : inCourse
      ? fill(t("cur.covers"), { n: String(inCourse.length), total: String(all.length) })
      : null;

  return (
    <main className="container page">
      <div className="page-head">
        <p className="eyebrow">{t("nav.subjects")}</p>
        {/* THE PAGE'S ONE ACTION SITS BESIDE ITS TITLE, not at the far end of a
            wrap-around row. It was the second child of the summary below, with
            the summary pushed apart by `space-between`, so on a 1440px screen
            "Start: Negative numbers" floated ~870px to the right of the count it
            belongs to, alone against the margin. A page action belongs on the
            title's line; the counts belong under it. */}
        <div className="page-title-row">
          <h1>{label}</h1>
          {/* ONE PRIMARY ACTION, and it is the canonical card below. This
              header used to render a second button to the same concept — for
              both measured and unmeasured learners — so a page that had one
              recommendation still showed two calls to action. The card owns
              the reason; the title row keeps the title. */}
        </div>
        {/* WHAT THE LIST ADDS UP TO, before the list: how much of the course has
            been measured. Without this the page opened with 55 rows of identical
            "not yet measured" and no answer to "so what should I do?". */}
        <div className="subject-summary">
          <div>
            {/* ONE FRACTION, ONE FIGURE. `8` and `/ 55` were two text runs in
                two sizes, which reads as a number followed by punctuation; the
                pair is set as a single figure and the noun is the caption. */}
            <p className="subject-count">
              {fill(t("subject.progressCount"), {
                practised: touched,
                total: listed.length,
                mastered,
              })}
            </p>
            <div className="coverage-bar" role="img" aria-label={fill(t("subject.progressCount"), {
              practised: touched,
              total: listed.length,
              mastered,
            })}>
              <span style={{ width: `${listed.length ? Math.round((touched / listed.length) * 100) : 0}%` }} />
            </div>
            {/* The count is ALREADY above the bar — this line used to repeat it
                ("55 concepts · Take a diagnostic →"), so the same number was
                printed twice in three lines and neither copy was the one the
                learner could act on. It carries the action only. */}
            {/* ONLY WHILE IT IS TRUE. This said "Before we recommend work, we
                need to see what you already know" on the page that was, three
                lines below, recommending exactly one piece of work. A learner
                with a record has already been measured enough to recommend
                from; a diagnostic stays available, but it is not a precondition
                and must not be dressed as one. */}

          </div>
        </div>
      </div>

      {/* Which course this is, in the learner's own terms, and how much of this
          list it covers — ONE line, because they are one fact: the qualification
          and its extent. Two paragraphs here stacked three lines of metadata
          between the header and the first concept. Nothing is defaulted: an
          unresolved course shows the honest gap sentence instead. */}
      {(active || courseNote) && (
        <p className="subject-course-line">
          {active && (
            <>
              <span className="chip">{qualification}</span>
              <span className="chip" style={{ marginInlineStart: 8 }}>{active.level.name}</span>
              {syllabus && (
                <span className="small muted">{fill(t("subject.syllabus"), { version: syllabus })}</span>
              )}
            </>
          )}
          {courseNote && <span className="small muted">{courseNote}</span>}
          {p && (
            <Link href="/curriculum#subjects" className="small" style={{ marginInlineStart: 8 }}>
              {t("curr.title")} →
            </Link>
          )}
        </p>
      )}

      {/* THE ROUTE STARTS FROM THE COURSE, NOT THE LIST. For the four audio-first
          subjects, the course and year group choose the opening lesson. A
          chemistry placement check may move it; with no course chosen the card
          asks for the course before offering a first lesson. */}
      {isAudioSubject(subject) && (
        <SubjectStart
          subject={subject}
          hasCourse={Boolean(active)}
          courseIds={courseIds}
          startId={startId}
          lang={lang}
        />
      )}

      {/* ONE CANONICAL CARD, measured or not. It is the same component Home
          renders, with the same subject-filtered decision and the same ledger,
          so this page cannot invent a second next step beside it. The card also
          asks for a missing course choice rather than recommending on top of a
          course nobody picked. */}
      {state ? <NextStep state={state} ledger={ledger} subject={subject} /> : (
        <p className="small muted subject-start-empty">{t("curr.noProfile")}</p>
      )}
      {/* THE MESSAGE IS ABOUT A MISSING LESSON, NOT A MISSING RECOMMENDATION.
          It was gated on `!canonical`, and `canonicalNext` returns null when a
          subject has some evidence but no non-placement action — exactly the
          state of a learner who answered one diagnostic question and left. A
          first-time Grade 10 learner therefore read "No complete lesson is
          available in this course yet" directly above Fractions and Decimals,
          each carrying a "Lesson" chip. `startId` is the chooser's answer about
          teachable lessons; when it exists, that sentence is false. */}
      {p && !startId && (
        <p className="small muted subject-start-empty">
          {active ? t("subject.startUnavailable") : t("curr.unmapped")}
        </p>
      )}

      {touched === 0 && listed.length > 0 && (
        <p className="small muted" style={{ marginBottom: 4 }}>{t("learn.notStarted")}</p>
      )}

      {/* EVERY CONCEPT IN ONE PICTURE. The topic list below is the course this
          learner is actually taking; this map is the whole subject the genome
          defines, including ideas outside that course. It is generated from the
          same `prereqs` the lesson maps read, so it cannot invent a relationship
          or omit a concept. A disclosure keeps a 67-node map from pushing the
          first lesson off the screen. */}
      <details className="theory-map-panel">
        <summary>
          <span>{t("theory.title")}</span>{" "}
          <span className="mono">{all.length}</span>
        </summary>
        <SubjectTheoryMap subject={subject} />
      </details>

      {/* One disclosure per topic. A topic's status is the learner's own answers
          in it, banded by the SAME rule a single concept uses, and an untouched
          topic is UNMEASURED rather than banded from a prior. */}
      {[0, 1, 2, 3, 4, 5].map((stage) => {
        const topic = { stage, concepts: listed.filter((c) => c.stage === stage) };
        if (!topic.concepts.length) return null;
        const a = topic.concepts.reduce((n, c) => n + askedOf(c.id), 0);
        const k = topic.concepts.reduce((n, c) => n + correctOf(c.id), 0);
        const d = dimensionFor("recalled", t(`stage.${stage}`), a > 0 ? { asked: a, correct: k } : null);
        // OPEN WHERE THE WORK IS. A stage opens when the learner has answered
        // something in it — and also when it holds the concept this page's own
        // action starts, because closing the out-of-course list (below) would
        // otherwise leave a new learner on a page of nothing but five closed
        // headings and no visible place to start. `startId`, not `currentId`:
        // the decision can name a concept with no complete lesson, and then the
        // action points at a different, taught concept — the stage holding the
        // thing the button offers is the one that has to be open. Measured on a
        // fresh IGCSE profile: every stage was closed, so even the fifteen
        // "Lesson" markers this list now carries were invisible.
        return (
          <details key={topic.stage}
            className="topic"
            open={topic.concepts.some((c) => askedOf(c.id) > 0) || topic.concepts.some((c) => c.id === startId)}
          >
            <summary>
              <span className="roman">{stage}</span> · {t(`stage.${stage}`)}
              {/* A bare `1/2` beside a stage name reads as a score. The band
                  chip below already carries the same numbers with the word for
                  what they mean, so the fraction is dropped rather than
                  repeated without one. */}
              {d.rate && (
                <span className={`chip ${d.band === "strong" ? "good" : ""}`} style={{ marginInlineStart: 8 }}>
                  {t(bandKey(d.band))} <span className="mono">{d.rate.correct}/{d.rate.asked}</span>
                </span>
              )}
            </summary>
            <div>{topic.concepts.map(row)}</div>
          </details>
        );
      })}

      {/* Not in the course — named, counted, still reachable, and OPEN.
          Every stage above sits inside a collapsed <details>, while this section
          rendered its rows unconditionally — so on a first visit the ONLY
          concepts a learner could see and click were the ones that are not in
          their syllabus, under the least prominent heading on the page and
          explained in a note beneath it. The summary now carries the exclusion
          BEFORE the list, and the list stays OPEN: a lesson a learner cannot see
          is a lesson they do not have. A learner who came to work still sees the
          course first; the outside rows are visibly labelled as outside it. */}
      {outside.length > 0 && (
        <details className="topic outside-course" open>
          <summary>
            <span>
              {t("cur.outside")} <span className="mono">{outside.length}</span>
            </span>
            <span className="outside-note">
              {fill(t("cur.outsideNote"), { n: String(outside.length), spec: active ? active.spec.name : "" })}
            </span>
          </summary>
          <div>{outside.map(row)}</div>
        </details>
      )}

      <div style={{ height: "var(--s4)" }} />
    </main>
  );
}
