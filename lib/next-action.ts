// ─────────────────────────────────────────────────────────────────────────────
// THE ONE NEXT ACTION A LEARNER IS SHOWN.
//
// There is already one decision engine (`lib/next-engine`), one door into it
// (`lib/decision`), and one card that renders its answer (`components/next-step`).
// The usability test still found four different "next steps" on four screens —
// a 37-item prerequisite queue, "Fractions" on the subject page, an unfinished
// diagnostic, and the lesson's own next topic — because those screens each
// answered a DIFFERENT question and called it the recommendation.
//
// This module makes the distinction explicit rather than adding a fifth engine:
//
//   measured      the learner's record supports a specific action. The action is
//                 the engine's, with its reason, citations and plan unchanged.
//   not-measured  nothing has been recorded yet. The honest action is the
//                 starting-point check, not a concept chosen from a year group or
//                 from the first row of a course. A lesson is offered as an
//                 ALTERNATIVE, labelled as the course's beginning rather than as
//                 a personal recommendation.
//   resume        the same, when the learner has a sitting they left unfinished:
//                 the action says "continue", because the server will resume it.
//
// Surfaces must not turn `not-measured` into a precise-sounding concept
// recommendation. That is the rule this type exists to make hard to break.
// ─────────────────────────────────────────────────────────────────────────────

import { decideOne, decisionContextFrom, hasRecordedWork, type DecisionAction, type DecisionOptions, type LedgerLike } from "./decision";
import { hasRecordedWorkInSubject } from "./learner-work";
import { getConcept } from "./genome";
import { servingCourseFor } from "./specifications";
import { chooseSubjectStart } from "./subject-start";
import { replayModel } from "./replay";
import type { SubjectId } from "./types";
import type { ProfileState } from "./types";

export type PlacementState = "measured" | "not-measured" | "resume" | "setup";

export interface PlacementAlternative {
  href: string;
  /** The concept's name, resolved in the learner's language. */
  title: string;
}

export interface CanonicalNext {
  action: DecisionAction;
  placement: PlacementState;
  /** A real lesson the learner may begin instead of the check. Only ever set
   *  for an unmeasured learner, and only when that lesson exists. */
  alternative: PlacementAlternative | null;
}

export interface UnfinishedHint {
  subject: string;
  /** When the sitting was opened. Lets a stale local hint be discarded: if the
   *  record holds that exact run as COMPLETED (it was finished on another tab
   *  or device), the hint is not allowed to turn the action back into a resume. */
  at?: number;
}

export interface CanonicalNextOptions extends DecisionOptions {
  /** The subject of a starting-point sitting this learner left open, or `true`
   *  when the caller only knows there is one. A hint, not a measurement: see
   *  lib/diagnostic-progress. */
  unfinishedDiagnostic?: boolean | string | UnfinishedHint;
  /** The page's subject. Both a placement AND a measured action are scoped by
   *  it: `/learn/chemistry` must offer the chemistry check, not the maths one
   *  the global decision happened to rank first, and after evidence it must
   *  choose from chemistry's record rather than carrying a maths concept over. */
  subject?: SubjectId;
}

/**
 * Is this action the starting-point check rather than a concept to work on?
 *
 * The engine already emits it for a learner with nothing recorded: a
 * `conceptId: null` action whose href is the diagnostic. The test is on those
 * two facts together — a null concept alone is also how `PROJECT` and `REST`
 * are expressed, and neither is a placement.
 */
export function isPlacementAction(action: Pick<DecisionAction, "conceptId" | "href">): boolean {
  return action.conceptId === null && action.href.startsWith("/diagnostic/");
}

/** The subject the check is in, from its own href. Null when it is not one. */
export function placementSubject(action: Pick<DecisionAction, "href">): SubjectId | null {
  const match = /^\/diagnostic\/([a-z]+)(?:[/?#]|$)/.exec(action.href);
  return match ? (match[1] as SubjectId) : null;
}

/**
 * The course's first teachable lesson, offered to an unmeasured learner as a
 * genuine alternative to being assessed. It is NOT a recommendation about what
 * they know: the caller labels it "Start at the beginning".
 *
 * Only a concept with a complete lesson qualifies, so the alternative can never
 * be a page that says the concept is not taught yet.
 */
export function courseOpeningAlternative(
  state: ProfileState,
  subject: SubjectId,
  title?: (conceptId: string) => string,
): PlacementAlternative | null {
  const served = servingCourseFor(state.profile, subject);
  if (!served.ok) return null;
  // THE SAME CHOOSER THE SUBJECT PAGE USES, with no evidence hint. Home's
  // alternative and /learn's Start button must name one concept, not two
  // independently computed "course openings" that agree by luck.
  const opening = chooseSubjectStart(subject, served.active, null);
  if (!opening.conceptId) return null;
  const concept = getConcept(opening.conceptId);
  if (!concept) return null;
  return {
    href: `/learn/${subject}/${opening.conceptId}`,
    title: title ? title(opening.conceptId) : concept.title,
  };
}

/**
 * THE canonical answer to "what should I do next?" for every learner-facing
 * surface. Pure: the same state and ledger always produce the same action.
 */
export function canonicalNext(
  state: ProfileState,
  ledger: LedgerLike | null | undefined,
  opts: CanonicalNextOptions = {},
): CanonicalNext | null {
  const action = decideOne(decisionContextFrom(state, ledger), {
    tt: opts.tt,
    title: opts.title,
    now: opts.now,
  });
  if (!action) return null;

  const subject = placementSubject(action);
  const measured = hasRecordedWork(state);
  // THE SITTING IS NOW A FACT ON THE RECORD, not only a device hint: every
  // in-progress write carries `completed: false` and only the finish action
  // carries `true` (lib/types.ts#DiagnosticResult). This works across devices
  // for every sitting started after the marker existed. The local hint remains
  // for a device that started one before it, and for wording on this device.
  const inProgress = Object.entries(state.diagnostics ?? {})
    .find(([, d]) => d.completed === false)?.[0]?.split(":")[0] ?? null;

  // ── A SITTING LEFT OPEN IS RESUMED, NOT RE-DECIDED ────────────────────────
  //
  // The diagnostic has to write a partial result after every answer so a crash
  // cannot lose the sitting, and the engine used to read any entry as "this
  // subject has been measured" — so Home recommended the course's first lesson
  // while the check they were in the middle of said they had not been placed.
  // The marker above is the fix; this branch names the consequence. The action
  // is still the ENGINE's: a placement it already emitted for the subject that
  // is in progress is relabelled "resume", never hand-built.
  const rawHint = opts.unfinishedDiagnostic;
  const hintSubject = typeof rawHint === "string"
    ? rawHint
    : rawHint && typeof rawHint === "object"
      ? rawHint.subject
      : null;
  const hintAt = rawHint && typeof rawHint === "object" ? rawHint.at : undefined;
  // A HINT CAN BE STALE. If the record already holds that exact run as
  // completed, it was finished elsewhere and this device's marker is wrong.
  const held = hintSubject && hintAt !== undefined
    ? state.diagnostics?.[`${hintSubject}:${hintAt}`]
    : undefined;
  const stale = !!held && held.completed !== false;
  const hinted = stale
    ? null
    : (hintSubject ?? inProgress ?? (rawHint === true ? (subject ?? state.profile.subjects[0] ?? null) : null));

  // A COURSE CHOICE IS NOT A MEASURED RECOMMENDATION. The engine can answer
  // `/curriculum` when the qualification or tier is unset; calling that
  // "measured" made the card offer "Start this session" for a settings page.
  if (action.href === "/curriculum" || action.href.startsWith("/curriculum?") || action.href === "/access") {
    return { action, placement: "setup", alternative: null };
  }

  // A SUBJECT'S ACTION MUST BELONG TO THAT SUBJECT. A learner with maths work
  // who opens physics used to see a maths concept, because the global decision
  // ranked maths and the page only asked whether there was work ANYWHERE.
  // `chooseSubjectStart` is the subject page's existing course-and-tier chooser;
  // this is the same answer, expressed as the canonical action so a lesson
  // result panel cannot name a concept from another course.
  // The URL's subject is the scope, even when it is not yet in the learner's
  // selected list. The alternative is worse: a maths-only profile visiting
  // /learn/physics would otherwise be shown the global maths action on a page
  // headed Physics. A subject with no course gets its own gap/unavailable state.
  const scoped: SubjectId | null = opts.subject ?? null;
  const ledgerEvents = scoped
    ? (ledger?.events ?? []).filter((event) => event.subject === scoped)
    : [];
  const ledgerSubjectWork = ledgerEvents.length > 0;
  const subjectHasWork = scoped
    ? hasRecordedWorkInSubject(state, scoped) || ledgerSubjectWork
    : measured;

  // A SUBJECT-SCOPED DECISION, not a global one with the subject painted on.
  // The engine ranks the whole learner model; on a Physics page that can mean a
  // maths concept. Filtering the MODEL and the LEDGER to this subject lets the
  // same engine choose from this course's evidence — Motion after Motion, not
  // the course opening because a maths answer outranked it.
  const subjectDecision = (): DecisionAction | null => {
    if (!scoped) return null;
    let progress = Object.fromEntries(
      Object.entries(state.progress).filter(([id]) => getConcept(id)?.subject === scoped),
    ) as ProfileState["progress"];
    const diagnostics = Object.fromEntries(
      Object.entries(state.diagnostics ?? {}).filter(([key]) => key.startsWith(`${scoped}:`)),
    );
    // The projection is the fast path, but a just-recorded answer can still be
    // ledger-only. Replaying THIS subject's events gives the engine a model that
    // contains the answer, so it can name the concept and explain itself instead
    // of falling back to the course opening with a blank reason.
    if (Object.keys(progress).length === 0 && ledgerEvents.length > 0) {
      const replay = replayModel(ledgerEvents, state.profile.id, state.projectionBase, state.profile);
      progress = replay.progress;
    }
    return decideOne(decisionContextFrom(
      { ...state, progress, diagnostics },
      ledger ? { events: ledgerEvents } : null,
    ), { tt: opts.tt, title: opts.title, now: opts.now }) ?? null;
  };

  if (scoped && !subjectHasWork) {
    if (!(isPlacementAction(action) && placementSubject(action) === scoped)) {
      const blank = { ...state, progress: {}, diagnostics: {} };
      const template = decideOne(decisionContextFrom(blank, null), {
        tt: opts.tt,
        title: opts.title,
        now: opts.now,
      });
      if (template && isPlacementAction(template)) {
        return {
          action: { ...template, href: `/diagnostic/${scoped}` },
          placement: hinted === scoped ? "resume" : "not-measured",
          alternative: courseOpeningAlternative(state, scoped, opts.title),
        };
      }
    }
  }

  // A measured action for THIS page is decided from THIS subject's evidence.
  // The subject page and the result panel then share one recommendation, and
  // another subject's stronger record cannot move this learner backwards.
  if (scoped && subjectHasWork) {
    const scopedAction = subjectDecision();
    if (scopedAction && !isPlacementAction(scopedAction)) {
      return { action: scopedAction, placement: "measured", alternative: null };
    }
    // The subject has evidence but no usable non-placement decision (for
    // example its course is incomplete). Return nothing rather than a blank or
    // cross-subject action; the caller shows its honest unavailable state.
    return null;
  }

  // A legacy partial (written before `completed` existed) still looks measured
  // to the engine. In that one case, ask what the engine would say without the
  // partial entries and require a real placement for the hinted subject. New
  // sittings never take this path.
  if (hinted && !measured && (!scoped || !subjectHasWork) && !isPlacementAction(action) && (!subject || subject === hinted) && (!opts.subject || opts.subject === hinted)) {
    const fresh = decideOne(decisionContextFrom({ ...state, diagnostics: {} }, ledger), {
      tt: opts.tt,
      title: opts.title,
      now: opts.now,
    });
    if (fresh && isPlacementAction(fresh) && placementSubject(fresh) === hinted) {
      return {
        action: fresh,
        placement: "resume",
        alternative: courseOpeningAlternative(state, hinted, opts.title),
      };
    }
  }

  // A placement action is only honest when the model really holds no work. If a
  // future engine change emitted one for a learner with evidence, treat it as a
  // measured step rather than relabelling real work as unmeasured.
  if (!isPlacementAction(action) || measured || !subject) {
    return { action, placement: "measured", alternative: null };
  }

  const scope = opts.subject && state.profile.subjects.includes(opts.subject)
    ? opts.subject
    : subject;
  return {
    action: scope === subject ? action : { ...action, href: `/diagnostic/${scope}` },
    placement: hinted === scope ? "resume" : "not-measured",
    alternative: courseOpeningAlternative(state, scope, opts.title),
  };
}
