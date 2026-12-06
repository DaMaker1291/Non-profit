"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { canonicalNext } from "@/lib/next-action";
import { unfinishedDiagnostic, type UnfinishedDiagnostic } from "@/lib/diagnostic-progress";
import { demonstrationSplit, demonstratedLabelKey } from "@/lib/learner-model";
import { incompleteSubjects } from "@/lib/specifications";
import { getConcept } from "@/lib/genome";
import CourseFirst from "@/components/course-first";
import { ctitle } from "@/lib/content-i18n";
import { useI18n } from "@/lib/client";
import type { ProfileState, SubjectId } from "@/lib/types";
import type { EvidenceEvent, LearnerProjection } from "@/lib/evidence";
import EvidenceDrawer from "@/components/evidence-drawer";

/** THE NEXT STEP — the one primary decision on Home.
 *
 *  Exactly one dominant CTA. The engine's remaining actions are the plan
 *  queue, rendered quiet below — never a competing row of buttons.
 *
 *  The "why" is the ENGINE's, not React's: the card passes the action's reason,
 *  why-now, expected outcome and evidenceIds straight to the drawer, and when
 *  the learner's ledger is supplied the drawer expands those ids into the real
 *  recorded answers. Where the ledger is absent the action's own evidence line
 *  still shows — the model state, not a slogan — but no citations are invented.
 *
 *  A ledger still in flight is NOT an empty ledger: `decisionContextFrom` gives
 *  that action the basis `unknown`, so the learner is never told their history
 *  does not exist while the fetch is pending (or after one fails).
 */
export default function NextStep({
  state,
  ledger,
  subject,
}: {
  state: ProfileState;
  ledger?: { events: EvidenceEvent[]; projection: LearnerProjection } | null;
  /** Scope a placement to this page's subject. Home leaves it unset. */
  subject?: SubjectId;
}) {
  const { t, lang } = useI18n();
  // Through the ONE door (lib/next-action → lib/decision → lib/next-engine):
  // the model AND the ledger it was projected from. Concept names resolve
  // through the content layer, because the recommendation is the most-read text
  // in the product and must not be half English.
  //
  // An unfinished sitting is a local hint, read after mount so server rendering
  // cannot depend on a browser store. Its only effect is the wording of an
  // unmeasured learner's card; the action itself is still the engine's.
  const [unfinished, setUnfinished] = useState<UnfinishedDiagnostic | null>(null);
  useEffect(() => { setUnfinished(unfinishedDiagnostic()); }, []);
  const next = canonicalNext(state, ledger, {
    tt: t,
    title: (id) => ctitle(lang, id),
    // The timestamp lets the canonical layer discard a stale marker when the
    // record already holds that run as finished elsewhere.
    unfinishedDiagnostic: unfinished ?? undefined,
    subject,
  });
  const [open, setOpen] = useState(false);
  if (!next) return null;
  const top = next.action;

  // A RECOMMENDATION MUST REST ON A COURSE THE LEARNER CHOSE. Where a subject's
  // qualification or tier was never picked, specForProfile falls back to the
  // country's first listing — a silent default, and building the day's work on
  // it is the "personalised from static defaults" the platform must not do. The
  // card asks for the missing choice instead, naming the subject, rather than
  // presenting a plan derived from an answer nobody gave.
  const gaps = incompleteSubjects(state.profile);
  const gap = top.conceptId
    ? gaps.find((g) => g.subject === getConcept(top.conceptId as string)?.subject)
    : (subject ? gaps.find((g) => g.subject === subject) : gaps[0]);
  // `gap.missing` is the whole point of the gap report — it names WHICH part of
  // the course is unset (country, year group, qualification, tier). Passing only
  // the subject told every affected learner the same vague sentence.
  if (gap) return <CourseFirst subject={gap.subject} missing={gap.missing} />;
  // Setup with no named gap (for example an access choice): there is no honest
  // lesson to offer here, and the generic "Start this session" CTA would be a
  // false promise. The surface's own setup link remains the way forward.
  if (next.placement === "setup") return null;

  // ── NOTHING MEASURED YET: THE HONEST ACTION IS THE CHECK ────────────────
  //
  // The learner is not offered a concept as though their record justified it.
  // They are offered the starting-point check, explained, with the course's
  // first lesson as a real alternative for anyone who would rather begin now.
  // The card says what the check is for and that wrong answers are useful; the
  // diagnostic page adds the detail (it is adaptive, and a place is kept).
  if (next.placement !== "measured") {
    // The DECISION says resume, not this component: the record's `completed`
    // marker is now the fact, and a local hint is only allowed to add detail.
    const resume = next.placement === "resume";
    return (
      <section className="card primary next-head" aria-label={t("next.aria")}>
        <p className="eyebrow flush"><span className="no">→</span> {t("next.eyebrow")}</p>
        <p className="next-title">
          <Link href={top.href}>{resume ? t("next.title.resume") : top.title}</Link>
        </p>
        <p className="small next-reason">{t("state.needsDiagnostic")}</p>
        <p className="small muted" style={{ marginTop: 0 }}>{t("diag.sub")}</p>
        <NextCta href={top.href}>{resume ? t("state.resume") : top.title}</NextCta>
        {next.alternative && (
          <p className="small" style={{ margin: "10px 0 0" }}>
            {t("next.title.begin")}:{" "}
            <Link href={next.alternative.href}>{next.alternative.title} →</Link>
          </p>
        )}
      </section>
    );
  }

  if (top.kind === "REST") {
    return (
      <section className="card next-rest">
        <p className="eyebrow flush"><span className="no">✓</span> {t("next.title.caughtUp")}</p>
        <p className="small muted next-rest-reason">{top.reason}</p>
      </section>
    );
  }

  // WHAT THE RECORD HAS SHOWN, and what it has not (lib/learner-model
  // #demonstrationSplit — the ONE owner of that question, so this card and the
  // published static page cannot describe the same ledger two ways).
  //
  // Rendered only once something HAS been demonstrated. Four "not yet" rows on
  // a beginner's first screen is a page of deficits, and the decision for a
  // learner we have not measured is already "find your starting point" — the
  // split would add nothing but a list of things they have not failed yet.
  const split = top.conceptId ? demonstrationSplit(state, top.conceptId) : null;
  const showSplit = !!split && split.demonstrated.length > 0;
  return (
    <section className="card primary next-head" aria-label={t("next.aria")}>
      {/* No raw `kind` badge: it is an English enum (EXPLAIN, REMEDIATE) that no
          dictionary can translate, and the title already opens with the
          translated verb — "Learn:", "Practise:", "Fix:". */}
      <p className="eyebrow flush"><span className="no">→</span> {t("next.eyebrow")}</p>
      {/* THE ACTION FIRST, THE EVIDENCE FOR IT UNDERNEATH. This card's own name
          for itself is the next title — "Learn: Rounding & estimation" — and it
          used to be printed BELOW two rows of demonstrated/not-yet chips, so the
          largest text in the page's only primary card was a status list and the
          thing to do was third. A learner reading top-down met "you have
          demonstrated Recall, Application" before being told what to do about
          it. The order is now: what to do, why, then what the record shows — the
          proof supports the recommendation instead of introducing it. */}
      <p className="next-title">
        <Link href={top.href}>{top.title}</Link>
      </p>
      <p className="small next-reason">{top.reason}</p>
      {showSplit && split && (
        <div className="next-split">
          <p className="small flush">
            <span className="muted">{t("next.haveDemonstrated")}</span>{" "}
            {split.demonstrated.map((d) => (
              <span className="chip good next-chip" key={d}>✓ {t(demonstratedLabelKey(d))}</span>
            ))}
          </p>
          {split.pending.length > 0 && (
            <p className="small next-pending">
              <span className="muted">{t("next.notYetDemonstrated")}</span>{" "}
              {split.pending.map((d, i) => (
                // The FIRST pending rung is what this card's own action is for,
                // so it is marked as current (`.chip.on`) — the learner can see
                // which missing dimension today's work is aimed at without a
                // second sentence saying so.
                <span className={`chip next-chip${i === 0 ? " on" : ""}`} key={d}>
                  △ {t(demonstratedLabelKey(d))}
                </span>
              ))}
            </p>
          )}
        </div>
      )}

      {/* The single primary action. `next.ctaStart` names the verb AND its
          object — "Start this session" — because the card sits inside a page
          of links, and a CTA that could belong to any card belongs to none. */}
      <NextCta href={top.href}>{t("next.ctaStart")}</NextCta>

      {/* Evidence, subordinate by default. The drawer opens on demand: it
          answers questions a learner asks occasionally, not every visit. */}
      <p className="small muted next-whycue">
        <button
          type="button"
          className="chip"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {t("next.why")} {open ? "▴" : "▾"}
        </button>
      </p>
      {open && (
        // Nothing to cite is a STATE, not an empty citation list, and the
        // engine's own line is already the honest sentence for it — a drawer of
        // nothing would dress that up as a justification. `no_evidence` (nothing
        // measured yet) and `unrecorded` (work that predates the evidence
        // record) are the two such states; a drawer is drawn for neither.
        // Asked of the DECISION, never inferred from a missing ledger — a
        // learner with a full ledger and an unattributed action still gets the
        // drawer below.
        top.basis === "no_evidence" || top.basis === "unrecorded" ? (
          <div className="next-note">
            <p className="small muted next-note-line">{top.evidence}</p>
            {top.why && <p className="small muted next-note-line">{top.why}</p>}
          </div>
        ) : ledger ? (
          <div className="next-drawer">
            <EvidenceDrawer
              reason={top.reason}
              why={top.why}
              expectedOutcome={top.expectedOutcome}
              conceptId={top.conceptId}
              evidenceIds={top.evidenceIds}
              events={ledger.events}
              projection={ledger.projection}
              titleFor={(id) => ctitle(lang, id)}
            />
          </div>
        ) : (
          <div className="next-note">
            <p className="small muted next-note-line">{top.evidence}</p>
            {top.why && <p className="small muted next-note-line">{top.why}</p>}
            {top.plan.length > 0 && (
              <p className="small muted flush">
                <strong className="mono">{t("next.howTitle")}</strong>{" "}
                {top.plan.map((p) => `${p.count} ${t(`plan.${p.kind}`)}`).join(" → ")}
                {" · "}{t("next.oneThing")}
              </p>
            )}
          </div>
        )
      )}

      {/* The remaining ranked actions render as the plan queue on Home
          (PlanQueue in app/dashboard) — this card presents the decision,
          not a second menu. */}
    </section>
  );
}

/** The card's ONE primary action. A component rather than two copies of the
 *  same markup: the branch for an unplaced learner and the branch for a
 *  measured one must not drift, and a source-level "one primary CTA" check
 *  should count the action once, not once per render path. */
function NextCta({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="btn next-cta">
      {children} →
    </Link>
  );
}
