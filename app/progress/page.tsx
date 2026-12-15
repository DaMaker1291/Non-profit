"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { MasteryBar, useI18n, useProfile, fetchProfile, loadLocalProfileId, useRecordedRevision } from "@/lib/client";
import { getConcept } from "@/lib/genome";
import { catchUpPath } from "@/lib/foundations";
import { MISCONCEPTIONS_BY_ID } from "@/lib/misconceptions";
import { confidenceOf } from "@/lib/retention";
import { SUBJECT_IDS, SUBJECT_LABELS } from "@/lib/subjects";
import { ctitle, mcName, mcCoaching } from "@/lib/content-i18n";
import { localeFor } from "@/lib/i18n-core";
import { loadLedgerState, conceptKnowledge, type LedgerLoad } from "@/lib/evidence-view";
// The one verdict rule and its four short names, shared with the sentence under
// the mark, the session headline and the teacher's monitor.
import { proofLabelKey, strongestProof, type ProofVerdict } from "@/lib/proof";
import RecentAnswers from "@/components/recent-answers";
import NextStep from "@/components/next-step";
import { Dims } from "@/components/dims";
import { Loading } from "@/components/states";
import type { ConceptProgress } from "@/lib/types";

interface AggMisconception {
  id: string;
  hits: number;
  conceptIds: string[];
}

/** A gain is only printed once BOTH ends of the comparison have real work.
 *  Two answers cannot show a change, and a one-question diagnostic beside a
 *  one-answer lesson produced "+90 points" — precise, and unsupported. */
const GAIN_MIN_LEARNING_ANSWERS = 5;
const GAIN_MIN_DIAG_ANSWERS = 3;

export default function ProgressPage() {
  const { t, lang } = useI18n();
  const { state, loading, set: setState } = useProfile();
  // The record this page IS: a confirmed recorded answer re-reads both the
  // model and the ledger, so the page cannot say "nothing recorded" under work
  // it has just been told about.
  const recorded = useRecordedRevision();
  // The ledger, not the mutable model, is what this page vouches for: the
  // timeline and the per-concept dimension rates are folded from recorded
  // events. The model-only part of the page still renders when the record
  // cannot be read, but the evidence sections SAY so instead of quietly
  // vanishing — a missing record is not an empty one (§Sprint 2.1).
  const [ledger, setLedger] = useState<LedgerLoad>({ status: "loading" });
  const [tries, setTries] = useState(0);
  useEffect(() => {
    const pid = loadLocalProfileId();
    if (!pid) return;
    let alive = true;
    // THE MODEL AND THE LEDGER ARE BOTH RE-READ ON ARRIVAL. The profile context
    // is shared across the tab and was only fetched at boot, so a learner who
    // answered a question and then opened this page saw the record as it stood
    // BEFORE that answer until a hard reload. The answer is already written by
    // the server; this asks for it rather than trusting a cached copy.
    setLedger({ status: "loading" });
    Promise.all([fetchProfile(pid), loadLedgerState(pid)]).then(([fresh, r]) => {
      if (!alive) return;
      if (fresh) setState(fresh);
      setLedger(r.status === "ready" ? { status: "ready", ledger: r.ledger } : { status: "failed" });
    });
    return () => { alive = false; };
  }, [tries, setState, recorded]);
  const ready = ledger.status === "ready" ? ledger.ledger : null;
  const retry = () => setTries((n) => n + 1);

  const data = useMemo(() => {
    if (!state) return null;
    const entries = Object.entries(state.progress).filter(([cid]) => !!getConcept(cid));
    const totalAttempts = entries.reduce((n, [, p]) => n + p.attempts, 0);
    const totalCorrect = entries.reduce((n, [, p]) => n + p.correct, 0);
    const mastered = entries.filter(([, p]) => p.mastery >= 0.9).length;
    const accuracy = totalAttempts ? totalCorrect / totalAttempts : 0;

    // misconception ledger: hits aggregated over concepts; "recurring" = seen on 2+ answers
    const miscMap = new Map<string, AggMisconception>();
    for (const [cid, p] of entries) {
      for (const [mid, hits] of Object.entries(p.misconceptions)) {
        const agg = miscMap.get(mid) ?? { id: mid, hits: 0, conceptIds: [] };
        agg.hits += hits;
        if (!agg.conceptIds.includes(cid)) agg.conceptIds.push(cid);
        miscMap.set(mid, agg);
      }
    }
    const misconceptions = [...miscMap.values()].sort((a, b) => b.hits - a.hits);

    // diagnostic runs per subject, oldest → newest: the learning-gains evidence.
    // Audit P0-B: the average covers only directly probed concepts. Older
    // runs mixed in weak priors for unprobed concepts, which made gains a
    // statement about coverage, not learning.
    interface DiagRun { date: string; asked: number; misc: number; avg: number; at: number }
    const diagRuns = new Map<string, DiagRun[]>();
    for (const [key, d] of Object.entries(state.diagnostics)) {
      // A sitting in progress is a record of work, not a completed baseline;
      // counting it here printed "1 questions · 10% · Retake the diagnostic".
      if (d.completed === false) continue;
      const subject = key.split(":")[0];
      const probed = d.probedConcepts?.length
        ? d.scores.filter((s) => s.asked > 0)
        : d.scores;
      const avg = probed.length ? probed.reduce((n, s) => n + s.mastery, 0) / probed.length : 0;
      const arr = diagRuns.get(subject) ?? [];
      arr.push({ date: new Date(d.startedAt).toLocaleDateString(localeFor(lang), { day: "numeric", month: "short" }), asked: d.asked, misc: d.misconceptions.length, avg, at: d.startedAt });
      diagRuns.set(subject, arr);
    }
    for (const arr of diagRuns.values()) arr.sort((a, b) => a.at - b.at);

    // per-subject concept rows (only touched concepts)
    const bySubject = new Map<string, Array<{ cid: string; p: ConceptProgress }>>();
    for (const [cid, p] of entries) {
      const c = getConcept(cid);
      if (!c) continue;
      const arr = bySubject.get(c.subject) ?? [];
      arr.push({ cid, p });
      bySubject.set(c.subject, arr);
    }
    for (const arr of bySubject.values()) arr.sort((a, b) => a.p.mastery - b.p.mastery);

    // THE PATH, from the learner's own evidence. Targets are the concepts they
    // have actually touched — never a year group and never a course they have
    // not declared. A learner with no ancestors open sees no section at all,
    // rather than a congratulation the record cannot support.
    // Targets are the learner's DECLARED subjects first: an enrolled learner
    // who has answered nothing yet (an adult returning, a pupil resuming after
    // an interruption) must still be able to see what their course rests on.
    const catchPath = catchUpPath(state, { limit: 5, subjects: state.profile.subjects });

    return { entries, totalAttempts, accuracy, mastered, misconceptions, diagRuns, bySubject, state, catchPath };
  }, [state, lang]);

  // THE LEDGER IS THE RECORD, THE MODEL IS A PROJECTION OF IT. A diagnostic
  // answer is on the ledger but deliberately NOT folded into `progress`, so a
  // page that gates on concept entries declared "Nothing recorded yet" over an
  // answer the learner had just given. The timeline, the headline count and the
  // accuracy now read the record when it is available; the model still supplies
  // the mastery rows it alone can compute.
  const ledgerAnswers = ledger.status === "ready"
    ? ledger.ledger.events.filter((e) => e.type === "answer_submitted")
    : null;
  // The record exists if the ledger has an answer OR the model has a completed
  // diagnostic run. An all-skipped sitting records no answer events, and the
  // page used to call that "Nothing recorded yet" while TODAY ticked it.
  const hasRecorded = (ledgerAnswers?.length ?? 0) > 0 || (data?.diagRuns.size ?? 0) > 0;
  const recordedAnswers = ledgerAnswers ? ledgerAnswers.length : (data?.totalAttempts ?? 0);
  const recordedCorrect = ledgerAnswers
    ? ledgerAnswers.filter((e) => e.type === "answer_submitted" && e.correct).length
    : Math.round((data?.accuracy ?? 0) * (data?.totalAttempts ?? 0));
  const firstTryRate = recordedAnswers ? recordedCorrect / recordedAnswers : 0;

  if (loading) {
    // The record this page is ABOUT has not arrived. A skeleton says that;
    // an empty state would claim the learner has nothing recorded.
    return (
      <main className="container narrow page">
        <Loading lines={5} />
      </main>
    );
  }

  if (!state || !data) {
    return (
      <main className="container narrow page">
        <Loading lines={5} />
      </main>
    );
  }

  // A RECORD STILL BEING READ IS NOT AN EMPTY RECORD. Waiting for the ledger is
  // a state, not a claim that the learner has done nothing.
  if (ledger.status === "loading" && data.entries.length === 0) {
    return (
      <main className="container narrow page">
        <Loading lines={5} />
      </main>
    );
  }

  if (data.entries.length === 0 && !hasRecorded) {
    // A FAILED READ IS NOT AN EMPTY RECORD. The old empty state printed
    // "Nothing recorded yet" directly under the sentence saying the record
    // could not be read.
    if (ledger.status === "failed") {
      return (
        <main className="container narrow" style={{ paddingTop: 48 }}>
          <h1>{t("prog.title")}</h1>
          <p className="lead">{t("evv.ledgerFailed")}</p>
          <button type="button" className="btn ghost" onClick={retry} style={{ cursor: "pointer" }}>
            {t("evv.ledgerRetry")}
          </button>
        </main>
      );
    }
    return (
      <main className="container narrow" style={{ paddingTop: 48 }}>
        <h1>{t("prog.title")}</h1>
        <p className="lead">{t("prog.empty")}</p>
        {/* Every subject gets a diagnostic from here. Offering only maths made
            the other four subjects look like they did not exist. */}
        <div className="actions">
          {SUBJECT_IDS.map((s) => (
            <Link key={s} href={`/diagnostic/${s}`} className="btn ghost">{t(`subj.${s}`)} →</Link>
          ))}
          <Link href="/learn" className="btn ghost">{t("nav.subjects")}</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container" style={{ paddingTop: 40 }}>
      <h1>{t("prog.title")}</h1>
      <p className="lead">{t("prog.sub")}</p>

      {/* THE SAME CARD AS HOME, FROM THE SAME DECISION.
          My Evidence used to describe the learner's work and then leave them to
          work out what to do about it — while Home, the subject page and the
          lesson each offered their own answer. This is the one canonical action,
          rendered by the one component, on the screen where a learner is most
          likely to ask "so what now?". */}
      <NextStep state={state} ledger={ready} />

      <div className="grid cols3" style={{ margin: "18px 0 30px" }}>
        <div className="card soft"><div className="stat">{recordedAnswers}</div><div className="stat-label">{t("prog.attempts")}</div></div>
        <div className="card soft"><div className="stat">{Math.round(firstTryRate * 100)}%</div><div className="stat-label">{t("prog.accuracy")}</div></div>
        <div className="card soft"><div className="stat">{data.mastered}</div><div className="stat-label">{t("learn.mastered")}</div></div>
      </div>

      {(() => {
        // Learning gains: Diagnostic → Learning → Independent → Transfer.
        // "Got it right" ≠ "knows it": independent means hint-free prove-it
        // answers; transfer means unfamiliar wording without hints.
        const rows = [...data.diagRuns.entries()].map(([subj, runs]) => {
          const cids = [...data.bySubject.get(subj) ?? []].map((r) => r.cid);
          const ps = cids.map((cid) => data.state.progress[cid]).filter(Boolean);
          const learning = ps.length ? ps.reduce((s, p) => s + p.mastery, 0) / ps.length : 0;
          const indAsked = ps.reduce((s, p) => s + (p.independent?.asked ?? 0), 0);
          const indOk = ps.reduce((s, p) => s + (p.independent?.correct ?? 0), 0);
          const trAsked = ps.reduce((s, p) => s + (p.transfer?.asked ?? 0), 0);
          const trOk = ps.reduce((s, p) => s + (p.transfer?.correct ?? 0), 0);
          // Retention belongs on this line for the same reason the other two do:
          // it is the dimension the ladder schedules work to produce, and the
          // one a learner cannot reach by trying harder in one sitting. Null
          // until it has been MEASURED (asked at all) — "—" is not 0%.
          const retAsked = ps.reduce((s, p) => s + (p.retention?.asked ?? 0), 0);
          const retOk = ps.reduce((s, p) => s + (p.retention?.correct ?? 0), 0);
          const before = runs.length ? runs[0].avg : 0;
          const head = trAsked > 0 ? trOk / trAsked : indAsked > 0 ? indOk / indAsked : learning;
          // A "gain" is a claim about CHANGE, and a change needs more than one
          // answer at each end. One correct answer after a one-question
          // diagnostic printed "GAIN: +90 points" — a precise-looking number
          // the record cannot support, on the page whose own lead promises no
          // estimates. The thresholds are deliberately modest but absolute.
          // LEARNING ANSWERS ARE THE ONES THAT ARE NOT THE BASELINE. A
          // finished diagnostic seeds `progress[].attempts`, so summing the
          // model counted the diagnostic itself as the learning it was meant to
          // be compared against. The ledger names the source of every answer.
          const learningAsked = ledgerAnswers
            ? ledgerAnswers.filter((e) => e.source !== "diagnostic" && e.subject === subj).length
            : 0;
          const diagAsked = runs[0]?.asked ?? 0;
          return { subj, before, learning, indAsked, indRate: indAsked ? indOk / indAsked : null, trRate: trAsked ? trOk / trAsked : null, retRate: retAsked ? retOk / retAsked : null, head, n: runs.length, learningAsked, diagAsked };
        });
        if (rows.length === 0) return null;
        return (
          <section className="ruled" style={{ borderTop: "2px solid var(--ink)", paddingTop: 18, marginBottom: 30 }}>
            <p className="eyebrow"><span className="no">↗</span> {t("prog.impact")}</p>
            {rows.map((r) => {
              const d = Math.round((r.head - r.before) * 100);
              const enough = r.diagAsked >= GAIN_MIN_DIAG_ANSWERS && r.learningAsked >= GAIN_MIN_LEARNING_ANSWERS;
              return (
                <div key={r.subj} className="small" style={{ margin: "8px 0" }}>
                  <b>{t(`subj.${r.subj}`)}</b>
                  {/* THE ARROW LINE IS ITSELF A CHANGE CLAIM. Under "What
                      changed" it reads as progress even with no GAIN line, so
                      until both ends hold real work the section says only that
                      it is too early — it does not draw the comparison. */}
                  {enough ? (
                    <>
                      <span className="mono" style={{ display: "block", marginTop: 2 }}>
                        {t("prog.diagnostic")} {Math.round(r.before * 100)}% → {t("prog.learning")} {Math.round(r.learning * 100)}% →{" "}
                        {t("prog.independent")} {r.indRate === null ? "—" : `${Math.round(r.indRate * 100)}%`} →{" "}
                        {t("prog.transfer")} {r.trRate === null ? "—" : `${Math.round(r.trRate * 100)}%`} →{" "}
                        {t("evv.dim.retention")} {r.retRate === null ? "—" : `${Math.round(r.retRate * 100)}%`}
                      </span>
                      <span className={d > 0 ? "" : "muted"}>{t("prog.gain")} {d >= 0 ? "+" : ""}{d} {t("prog.points")}{r.n > 1 ? ` · ${r.n} ${t("prog.diagnostics")}` : ""}</span>
                    </>
                  ) : (
                    <span className="muted">{t("prog.gainEarly")}</span>
                  )}
                </div>
              );
            })}
          </section>
        );
      })()}

      {/* ONE ANSWER STREAM. This page used to draw a recent-answers timeline
          here and then the shared `RecentAnswers` component a few sections
          below, from the same ledger — the same eight rows twice. The shared
          component owns the presentation, and it is the one that links each
          answer to the concept it belongs to. */}

      {/* ── SECONDARY: WHAT THE CURRENT WORK RESTS ON ──────────────────────
          This queue used to sit near the top of My Evidence, beside the one
          action, and the usability test reasonably read it as the platform's
          recommendation (37 items, none of them the next thing). It is useful
          reference material, not a next step, so it now comes after the record
          and stays collapsed. The primary action above remains the engine's. */}
      {data.catchPath.total > 0 && (
        <details className="ruled" style={{ borderTop: "2px solid var(--ink)", paddingTop: 18, marginBottom: 30 }}>
          <summary className="eyebrow" style={{ cursor: "pointer" }}>
            <span className="no">↳</span> {t("catch.title")}{" "}
            <span className="mono">{data.catchPath.total}</span>
          </summary>
          <p className="small" style={{ marginTop: 10 }}>{t("catch.lead")}</p>
          <ol className="timeline">
            {data.catchPath.steps.map((s) => (
              <li key={s.conceptId}>
                <span className="tl-date">
                  {s.state === "unmeasured" ? t("catch.unmeasured") : t("catch.weak")}
                </span>
                <div className="tl-body">
                  <Link href={`/learn/${s.subject}/${s.conceptId}`} style={{ fontWeight: 650 }}>
                    {ctitle(lang, s.conceptId)}
                  </Link>
                  <div className="tl-marks">
                    {/* A dash, never 0%, for an idea nobody has asked about. */}
                    <span className="chip">{s.state === "weak" ? `${Math.round(s.mastery * 100)}%` : "—"}</span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          {data.catchPath.total > data.catchPath.steps.length && (
            <p className="small muted" style={{ margin: 0 }}>
              {t("catch.more").replace("{n}", String(data.catchPath.total - data.catchPath.steps.length))}
            </p>
          )}
        </details>
      )}

      {/* ── The ledger's view: what OpenMind has actually recorded ──────────
          The mutable model shows where you are; this shows WHY. Each section
          is folded from recorded events, translated to human lines — no event
          ids, no schema versions. Absent dimensions render as "not yet
          measured", never as 0 (§unknown-not-zero, in the learner's face). */}
      {ledger.status === "failed" && (
        <section className="ruled" style={{ borderTop: "2px solid var(--ink)", paddingTop: 18, marginBottom: 30 }}>
          <p className="eyebrow"><span className="no">≡</span> {t("evv.theEvidence")}</p>
          <p className="small" style={{ margin: 0 }}>
            {t("evv.ledgerFailed")}{" "}
            <button type="button" className="chip" onClick={retry} style={{ cursor: "pointer" }}>
              {t("evv.ledgerRetry")}
            </button>
          </p>
        </section>
      )}

      {ready && (() => {
        const concepts = Object.values(ready.projection.byConcept);
        const withInd = concepts.filter((c) => c.independent.asked > 0);
        const withTr = concepts.filter((c) => c.transfer.asked > 0);
        const withRet = concepts.filter((c) => c.retention.asked > 0);
        // WHAT THIS CONCEPT'S RECORD PROVED, by the one shared rule: the
        // strongest claim any of its answers earned. The dimension rows below
        // already read the same way everywhere; this is the single word that
        // says which of them the learner actually reached — and it is null for
        // a concept whose answers were all wrong, because "the answers
        // happened" is not "something was proved".
        const provedFor = (cid: string): ProofVerdict | null => {
          const c = ready.projection.byConcept[cid];
          if (!c) return null;
          return strongestProof({
            correct: c.correct,
            independentCorrect: c.independent.correct,
            transferCorrect: c.transfer.correct,
            retentionCorrect: c.retention.correct,
          });
        };
        return (
          <>
            <section className="ruled" style={{ borderTop: "2px solid var(--ink)", paddingTop: 18, marginBottom: 30 }}>
              <p className="eyebrow"><span className="no">≡</span> {t("evv.theEvidence")}</p>
              <p className="small muted" style={{ margin: "0 0 10px" }}>{t("pev.fromLedger")}</p>
              {/* One presentation of the record, shared with Home — the rows
                  and their disclosure rules live in the component. */}
              <RecentAnswers ledger={ready} limit={8} />
            </section>

            <section className="ruled" style={{ borderTop: "2px solid var(--ink)", paddingTop: 18, marginBottom: 30 }}>
              <p className="eyebrow"><span className="no">▦</span> {t("evv.basedOn")}</p>
              {concepts.length === 0 && <p className="small muted" style={{ margin: 0 }}>{t("evv.noCitations")}</p>}
              {concepts.map((c) => (
                <div key={c.conceptId} style={{ marginBottom: 12 }}>
                  {/* Through to the concept's Mind page: the same dimensions,
                      plus the answers behind them and the reason the plan says
                      what it says. */}
                  <Link href={`/mind/${c.conceptId}`} className="small" style={{ fontWeight: 700 }}>
                    {ctitle(lang, c.conceptId)}
                  </Link>{" "}
                  {(() => {
                    const v = provedFor(c.conceptId);
                    return v ? <span className="chip good">{t(proofLabelKey(v))}</span> : null;
                  })()}
                  {/* The same rows, from the same function, as the concept page
                      and the Mind map — a second implementation of "what does
                      Recall mean" is how two surfaces end up disagreeing about
                      one learner. `showRate` adds the exact fraction here,
                      because this is the page where the record is inspected. */}
                  <div style={{ marginTop: 6 }}>
                    <Dims rows={conceptKnowledge(ready.projection, c.conceptId, t).rows} showRate collapse />
                  </div>
                </div>
              ))}
              {/* The unknowns, named: not-yet-measured dimensions of concepts
                  the learner has touched. Unknown stays unknown. */}
              {(() => {
                const unknowns: string[] = [];
                if (withInd.length < concepts.length) unknowns.push(t("evv.dim.applied"));
                if (withTr.length < concepts.length) unknowns.push(t("evv.dim.transferred"));
                // Named as unknown only while it IS unknown: a concept this
                // learner has already been re-measured on after a gap is not a
                // gap in their record, and saying so would be the opposite lie.
                if (withRet.length < concepts.length) unknowns.push(t("evv.dim.retention"));
                return unknowns.length > 0 ? (
                  <p className="small muted" style={{ marginTop: 6 }}>
                    <strong>{t("evv.notYet")}</strong> {unknowns.join(" · ")}
                  </p>
                ) : null;
              })()}
            </section>
          </>
        );
      })()}

      {data.misconceptions.length > 0 && (
        <section className="ruled" style={{ borderTop: "2px solid var(--ink)", paddingTop: 18, marginBottom: 28 }}>
          <p className="eyebrow"><span className="no">!</span> {t("res.misconceptions")}</p>
          {data.misconceptions.map((m) => {
            const misc = MISCONCEPTIONS_BY_ID[m.id];
            const recurring = m.hits >= 2;
            return (
              <div key={m.id} className="note">
                <strong>
                  {mcName(lang, m.id, misc?.name ?? m.id)}{" "}
                  <span className={`chip ${recurring ? "warn" : "good"}`} style={{ marginLeft: 6 }}>
                    {recurring ? `${t("prog.recurring")} ×${m.hits}` : t("prog.seenOnce")}
                  </span>
                </strong>
                <span className="small muted">
                  {m.conceptIds.map((cid) => ctitle(lang, cid)).join(" · ")}
                </span>
                {misc && mcCoaching(lang, m.id, misc.coaching) !== "" && (
                  <span className="small">{mcCoaching(lang, m.id, misc.coaching)}</span>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* No concept rows is not a heading with nothing under it: a learner whose
          only record is a diagnostic has no mastery row yet, by design. */}
      {data.entries.length > 0 && (
      <section style={{ marginBottom: 30 }}>
        <p className="eyebrow"><span className="no">▦</span> {t("prog.mastery")}</p>
        {[...data.bySubject.entries()].map(([subject, rows]) => (
          <div key={subject} style={{ marginBottom: 22 }}>
            <div className="stage-label">
              {t(SUBJECT_LABELS[subject as keyof typeof SUBJECT_LABELS] ?? subject)}
            </div>
            {rows.map(({ cid, p }) => (
              <div key={cid} className="rowline mastery-row">
                <Link href={`/learn/${subject}/${cid}`} className="grow mastery-name">
                  {ctitle(lang, cid)}
                </Link>
                <span className="mastery-bar"><MasteryBar value={p.mastery} /></span>
                <span className="mono small mastery-num">{Math.round(p.mastery * 100)}%</span>
                <span
                  className="mono small muted mastery-conf"
                  title={t("prog.confidence")}
                >
                  {(() => {
                    const conf = confidenceOf(p);
                    return conf === null ? "—" : `${Math.round(conf * 100)}%`;
                  })()}
                </span>
                <span className="mono small muted mastery-count">{p.correct}/{p.attempts}</span>
              </div>
            ))}
          </div>
        ))}
      </section>
      )}

      {data.diagRuns.size > 0 && (
        <section className="ruled" style={{ borderTop: "2px solid var(--ink)", paddingTop: 18, marginBottom: 40 }}>
          <p className="eyebrow"><span className="no">✓</span> {t("diag.title")}</p>
          {[...data.diagRuns.entries()].map(([subject, runs]) => {
            const first = runs[0];
            const last = runs[runs.length - 1];
            const gained = runs.length >= 2 ? last.avg - first.avg : null;
            return (
              <div key={subject} className="rowline" style={{ alignItems: "baseline" }}>
                <span className="grow">{t(SUBJECT_LABELS[subject as keyof typeof SUBJECT_LABELS] ?? subject)}</span>
                {gained !== null ? (
                  <>
                    <span className="mono small muted">{first.date} → {last.date}</span>
                    <span className="mono small">{Math.round(first.avg * 100)}% → {Math.round(last.avg * 100)}%</span>
                    <span className={`chip ${gained >= 0 ? "good" : "warn"}`} style={{ marginLeft: 8 }}>
                      {gained >= 0 ? "+" : ""}{Math.round(gained * 100)} {t("prog.gainPts")}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="small muted">{last.date}</span>
                    <span className="mono small" style={{ marginLeft: 8 }}>
                      {last.asked} {t("diag.q1")} · {Math.round(last.avg * 100)}%
                    </span>
                  </>
                )}
              </div>
            );
          })}
          {[...data.diagRuns.values()].some((r) => r.length < 2) && (
            <p className="small muted" style={{ marginTop: 10 }}>{t("prog.gainHint")}</p>
          )}
        </section>
      )}

      <div className="actions" style={{ marginBottom: 44 }}>
        {/* THE LABEL IS THE DESTINATION, NOT A GREETING. It read "← Welcome back"
            over a link to Home: `dash.hi` is the heading a learner is greeted
            with on their dashboard, and a greeting does not tell anyone where a
            control goes. */}
        <Link href="/dashboard" className="btn ghost">← {t("nav.home")}</Link>
      </div>
    </main>
  );
}
