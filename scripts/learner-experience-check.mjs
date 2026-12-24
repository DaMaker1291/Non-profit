// THE FIRST REAL USABILITY TEST, AS A DETERMINISTIC REGRESSION.
//
// The tester's two P0 findings were not "a button is in the wrong place":
//
//   1. a lesson check said "recorded" while My Evidence still said "Nothing
//      recorded yet", until a hard reload;
//   2. four screens recommended four different next steps, one of them a
//      37-item prerequisite queue.
//
// This file pins the parts that can be checked without a browser:
//   · an unplaced learner is offered the starting-point check, never a concept
//     that no evidence supports;
//   · the course-opening lesson (the alternative Home offers) is the SAME
//     concept /learn's Start button opens;
//   · recorded work changes the canonical action, and re-running the decision
//     on the same state produces the same one;
//   · an event id derived from a submission id is accepted once and reported as
//     a duplicate the second time (the ledger property the route replies on);
//   · representative year/course traces do not turn a school year into mastery;
//   · a lesson's duration is measured from its text and rounded, never printed
//     as invented precision.
//
// The browser-visible journey is checked separately by scripts/e2e-api.mjs and
// the UI walk; this script is the pure, fast half.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

compileEngines();

const require = createRequire(import.meta.url);
const nextAction = require("../.verify/next-action.js");
const decision = require("../.verify/decision.js");
const profileMod = require("../.verify/learner-profile.js");
const progressMod = require("../.verify/progress.js");
const specs = require("../.verify/specifications.js");
const evidence = require("../.verify/evidence.js");
const timing = require("../.verify/lesson-timing.js");
const storyboard = require("../.verify/lesson-storyboard.js");
const studioI18n = require("../.verify/lesson-studio-i18n.js");
const lessonFigures = require("../.verify/lesson-figure.js");
const authored = require("../.verify/lessons/authored/index.js");

let pass = 0;
let fail = 0;
function ok(cond, msg) {
  if (cond) pass += 1;
  else {
    fail += 1;
    console.error("  ✗ FAIL:", msg);
  }
}
function eq(actual, expected, msg) {
  ok(Object.is(actual, expected), `${msg} (expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)})`);
}

// A course-complete profile. The year is recorded, but it is NOT evidence: the
// point of the trace is that the engine must not infer mastery from it.
function learner(id, init) {
  return profileMod.newProfileState(id, {
    country: "GB",
    language: "en",
    subjects: ["maths"],
    onboardedAt: 1,
    ...init,
  });
}
function course(state, spec, level) {
  state.profile.spec = spec;
  state.profile.specLevel = level;
  state.profile.subjectCourses = { maths: { spec, specLevel: level } };
  return state;
}
function title(conceptId) {
  return require("../.verify/genome.js").getConcept(conceptId)?.title ?? conceptId;
}
function next(state, ledger = { events: [] }) {
  return nextAction.canonicalNext(state, ledger, { title, tt: (key) => key });
}

// ── 1. The unplaced learner: a check, not a concept ─────────────────────────
{
  const noCourse = learner("prof_no_course");
  const setup = next(noCourse);
  eq(setup.placement, "setup", "a learner with no qualification gets a course-setup state, not 'measured'");
  ok(setup.action.href === "/curriculum" || setup.action.href.startsWith("/curriculum?"),
    `and the action is the curriculum page (${setup.action.href})`);

  const state = course(learner("prof_year10_higher", { grade: "Year 10" }), "uk-gcse", "higher");
  const canonical = next(state);
  ok(canonical, "a Year 10 GCSE Higher learner with no evidence gets a recommendation");
  eq(canonical.placement, "not-measured", "with no recorded work the action is explicitly NOT MEASURED");
  ok(canonical.action.href.startsWith("/diagnostic/maths"),
    `the unplaced action is the starting-point check (${canonical.action.href})`);
  eq(canonical.action.conceptId, null, "the check is not dressed up as a concept recommendation");
  ok(canonical.alternative, "a learner who would rather start now is offered the course's opening lesson");
  ok(canonical.alternative && canonical.alternative.href.startsWith("/learn/maths/"),
    "the alternative is a real lesson route, not another assessment");

  const served = specs.servingCourseFor(state.profile, "maths");
  ok(served.ok, "the Year 10 Higher course resolves");
  if (served.ok) {
    const start = require("../.verify/subject-start.js").chooseSubjectStart("maths", served.active, null);
    eq(canonical.alternative?.href, `/learn/maths/${start.conceptId}`,
      "Home's alternative and /learn's Start open the SAME concept");
    eq(start.reason, "first", "and /learn labels it as the course's first lesson, not as a personal recommendation");
    // A GLOBAL DECISION CAN NAME A CONCEPT THIS COURSE DOES NOT TEACH. The
    // page used to keep that id as Start (`currentId ?? chooser`), so no row
    // was recommended and the unavailable line was suppressed. The chooser
    // must validate the hint; an out-of-course id is a fallback, not a Start.
    const scoped = require("../.verify/subject-start.js").chooseSubjectStart("maths", served.active, "what-is-code");
    ok(scoped.conceptId && scoped.conceptId !== "what-is-code" && scoped.reason !== "current",
      `an out-of-course canonical hint is discarded (${scoped.conceptId}, ${scoped.reason})`);
    const learnPage = fs.readFileSync("app/learn/[subject]/page.tsx", "utf8");
    ok(learnPage.includes("chooseSubjectStart(subject, active, currentId).conceptId"),
      "/learn passes the canonical hint through the subject scoper rather than trusting it");
    const conceptPage = fs.readFileSync("app/learn/[subject]/[concept]/page.tsx", "utf8");
    ok(conceptPage.includes("block.figure?.spec.kind === plan.figure?.spec.kind"),
      "a different authored drawing does not suppress the plan's teaching figure");
  }

  // The diagnostic's resume wording is a label on the same action; it must not
  // change the action itself.
  const resumed = nextAction.canonicalNext(state, { events: [] }, { title, tt: (k) => k, unfinishedDiagnostic: true });
  eq(resumed.action.href, canonical.action.href, "an unfinished sitting resumes the same check");
  eq(resumed.placement, "resume", "and is labelled as a resume, not as a fresh start");

  // A SUBJECT PAGE SCOPES A PLACEMENT. The global decision may rank maths
  // first; /learn/chemistry must still offer the chemistry check.
  const multi = structuredClone(state);
  multi.profile.subjects = ["maths", "physics"];
  const physics = nextAction.canonicalNext(multi, { events: [] }, { title, tt: (k) => k, subject: "physics" });
  eq(physics.action.href, "/diagnostic/physics", "a subject page offers that subject's starting-point check");
  eq(next(multi).action.href, "/diagnostic/maths", "while Home keeps the global (first-subject) placement");

  // The URL subject is the scope even before it is added to the profile: a
  // maths-only learner opening /learn/physics must not see the maths action.
  const notYetSelected = structuredClone(state);
  const unselectedPhysics = nextAction.canonicalNext(notYetSelected, { events: [] }, {
    title, tt: (k) => k, subject: "physics",
  });
  ok(!unselectedPhysics.action.href.includes("/maths/"),
    "a physics page for a maths-only profile never shows a maths action");
  eq(unselectedPhysics.action.href, "/diagnostic/physics",
    "it offers the physics starting point instead");

  // MATHs work is not PHYSICS evidence. The global decision would name a maths
  // concept; the physics page must still offer the physics check.
  const withMaths = structuredClone(multi);
  withMaths.progress.fractions = { ...progressMod.emptyProgress(), attempts: 2, correct: 2 };
  const physicsAfterMaths = nextAction.canonicalNext(withMaths, { events: [] }, {
    title, tt: (k) => k, subject: "physics",
  });
  eq(physicsAfterMaths.action.href, "/diagnostic/physics",
    "physics with no physics evidence gets the physics check, never a maths concept");
  eq(physicsAfterMaths.placement, "not-measured", "and is labelled as unmeasured for physics");

  // Once BOTH courses have evidence, the global ranking can still prefer maths.
  // A physics result panel must not inherit that maths concept.
  const mixed = structuredClone(withMaths);
  mixed.profile.subjectCourses.physics = { spec: "uk-gcse", specLevel: "higher" };
  mixed.progress["forces-basics"] = {
    ...progressMod.emptyProgress(), attempts: 6, correct: 6, streak: 6, mastery: 0.9, accuracy: 1,
  };
  mixed.progress["motion-graphs"] = {
    ...progressMod.emptyProgress(), attempts: 6, correct: 6, streak: 6, mastery: 0.9, accuracy: 1,
  };
  const physicsMeasured = nextAction.canonicalNext(mixed, { events: [] }, {
    title, tt: (k) => k, subject: "physics",
  });
  const physicsOnly = structuredClone(mixed);
  delete physicsOnly.progress.fractions;
  const onlyPhysics = nextAction.canonicalNext(physicsOnly, { events: [] }, {
    title, tt: (k) => k, subject: "physics",
  });
  eq(physicsMeasured.placement, "measured", "a measured physics page stays measured");
  eq(physicsMeasured.action.conceptId, onlyPhysics.action.conceptId,
    "adding maths evidence cannot change the physics recommendation");
  eq(physicsMeasured.action.href, onlyPhysics.action.href,
    "the physics route is stable when another subject gets stronger");
  ok(physicsMeasured.action.href.startsWith("/learn/physics/"),
    `the measured physics action opens a physics lesson (${physicsMeasured.action.href})`);
  ok(!physicsMeasured.action.href.includes("/maths/"),
    "the measured physics action can never open a maths lesson");
  ok(physicsMeasured.action.reason.length > 0 && physicsMeasured.action.evidence.length > 0,
    "the subject action keeps the engine's explanation and evidence");

  // A ledger answer is evidence even before the model projection catches up.
  const ledgerOnly = structuredClone(multi);
  ledgerOnly.profile.subjectCourses.physics = { spec: "uk-gcse", specLevel: "higher" };
  ledgerOnly.progress = {};
  const physicsEvent = evidence.answerEvidence({
    id: "ev_physics_ledger_only",
    learnerId: "fixture-learner",
    at: 2000,
    source: "practice",
    subject: "physics",
    conceptId: "motion-graphs",
    specificationId: "uk-gcse",
    questionId: "lesson:forces-basics:item-1",
    correct: true,
    chosen: 0,
    mode: "independent",
    hints: 0,
    tags: [],
  });
  const fromLedger = nextAction.canonicalNext(ledgerOnly, { events: [physicsEvent] }, {
    title, tt: (k) => k, subject: "physics",
  });
  eq(fromLedger.placement, "measured", "ledger-only physics work is still work");
  eq(fromLedger.action.conceptId, "motion-graphs",
    "the ledger-only action follows the concept that was actually answered");
  ok(fromLedger.action.href.startsWith("/learn/physics/"),
    `ledger-only physics opens a physics lesson, not a check (${fromLedger.action.href})`);
  ok(!fromLedger.action.href.startsWith("/diagnostic/"),
    "ledger-only physics is not offered a starting-point check it has already started");
  ok(fromLedger.action.reason.length > 0 && fromLedger.action.evidence.length > 0,
    "a ledger-only action keeps a real explanation and evidence, not a blank action");
}

// ── 1b. THE USABILITY TEST'S OWN STATE: ONE ANSWER, THEN LEAVE ──────────────
//
// The diagnostic writes a partial result after every answer so a crash cannot
// lose the sitting, and the model therefore holds a `diagnostics` entry for a
// sitting that was never finished. The engine read ANY entry as "measured" and
// Home recommended Fractions while the check the learner had just left said
// they were not placed. The record now says which it is (`completed`), so the
// resume is derived from the RECORD — not from a device-local hint.
{
  const state = course(learner("prof_left_diagnostic", { grade: "Year 10" }), "uk-gcse", "higher");
  state.diagnostics["maths:1796152321126"] = {
    startedAt: 1796152321126,
    completed: false,
    answered: 1,
    asked: 1,
    scores: [{ conceptId: "quadratics", correct: 0, mastery: 0.2, asked: 1 }],
    gaps: [],
    strengths: [],
    misconceptions: [],
    path: [],
    kind: "baseline",
    probedConcepts: ["quadratics"],
  };
  const withoutHint = next(state);
  eq(withoutHint.placement, "resume", "a partial record is recognised as unfinished WITHOUT a device hint");
  eq(withoutHint.action.href, "/diagnostic/maths", "it opens the sitting, not the course's first lesson");
  ok(withoutHint.alternative && withoutHint.alternative.href.startsWith("/learn/maths/"),
    "the course opening is still offered as the alternative to being assessed");

  const resumed = nextAction.canonicalNext(state, { events: [] }, {
    title, tt: (k) => k, unfinishedDiagnostic: "maths",
  });
  eq(resumed.placement, "resume", "the local hint agrees with the record rather than changing the action");
  eq(resumed.action.href, "/diagnostic/maths", "the resume opens the sitting, not the course's first lesson");
  eq(JSON.stringify(nextAction.canonicalNext(state, { events: [] }, {
    title, tt: (k) => k, unfinishedDiagnostic: "maths",
  })), JSON.stringify(resumed), "the resume decision is deterministic");

  // A hint for another subject must not hijack this recommendation.
  const elsewhere = nextAction.canonicalNext(state, { events: [] }, {
    title, tt: (k) => k, unfinishedDiagnostic: "physics",
  });
  ok(elsewhere.placement !== "resume", "a sitting in another subject does not become this subject's action");

  // A FINISHED run is a measurement, and must not be resumed.
  const finished = structuredClone(state);
  finished.diagnostics["maths:1796152321126"].completed = true;
  ok(next(finished).placement !== "resume", "a finished diagnostic is not offered as a resume");
  const liveHint = nextAction.canonicalNext(state, { events: [] }, {
    title, tt: (k) => k, unfinishedDiagnostic: { subject: "maths", at: 1796152321126 },
  });
  eq(liveHint.placement, "resume", "a timestamped local hint agrees with the in-progress record");
  const staleHint = nextAction.canonicalNext(finished, { events: [] }, {
    title, tt: (k) => k, unfinishedDiagnostic: { subject: "maths", at: 1796152321126 },
  });
  ok(staleHint.placement !== "resume",
    "a stale hint cannot turn a run the record marks finished back into a resume");

  // The record owner, not a page: a partial run is not a completed check for
  // the surfaces that print "Diagnostic ✓".
  const appState = require("../.verify/app-state.js");
  eq(appState.diagnosedSubjects(state, true).length, 0,
    "a partial run does not tick the completed-diagnostic line");
  eq(appState.diagnosedSubjects(finished, true).join(","), "maths",
    "a finished run does");
}

// ── 1b2. THE TESTER'S OWN RECORD: A PARTIAL WRITTEN BEFORE THE MARKER ──────
//
// Existing sittings have no `completed` field. The public state is where the
// session is stripped, so it must settle the ambiguity first — otherwise a
// learner mid-check at deploy sees Home recommend Fractions while TODAY ticks
// the check they are still sitting.
{
  const lp = require("../.verify/learner-profile.js");
  const state = course(learner("prof_legacy_partial", { grade: "Year 10" }), "uk-gcse", "higher");
  state.diagnostics["maths:1796152321126"] = {
    startedAt: 1796152321126,
    answered: 1,
    asked: 1,
    scores: [],
    gaps: [],
    strengths: [],
    misconceptions: [],
    path: [],
    kind: "baseline",
    probedConcepts: [],
  };
  state["maths:session"] = { startedAt: 1796152321126 };
  const pub = lp.publicProfileState(state);
  eq(pub.diagnostics["maths:1796152321126"].completed, false,
    "a pre-marker run with a live session is normalised as IN PROGRESS before the session is stripped");
  ok(!("maths:session" in pub), "the live session itself still does not cross the wire");
  eq(next(pub).placement, "resume", "and the client can now recognise the resume with no local hint");
}

// ── 1b3. A FINISHED ALL-SKIPPED SITTING IS NOT A RESUME ─────────────────────
// The engine's established answer for an unplaced learner is the course's own
// opening idea (not another check); what must never happen is treating the
// sitting as unfinished and offering a resume beside it.
{
  const state = course(learner("prof_skipped_all", { grade: "Year 10" }), "uk-gcse", "higher");
  state.diagnostics["maths:1796152321127"] = {
    startedAt: 1796152321127,
    completed: true,
    answered: 0,
    asked: 0,
    scores: [],
    gaps: [],
    strengths: [],
    misconceptions: [],
    path: [],
    kind: "baseline",
    probedConcepts: [],
  };
  const canonical = next(state);
  ok(canonical.placement !== "resume",
    "a finished all-skipped sitting is not offered as an unfinished check");
  eq(canonical.action.conceptId, "fractions",
    "and an unplaced learner begins at their course's opening idea");
}

// ── 1c. ONE OWNER OF "HAS THIS LEARNER DONE ANY WORK" ──────────────────────
{
  const learnerWork = require("../.verify/learner-work.js");
  const viaAttempts = course(learner("prof_work_attempts", { grade: "Year 10" }), "uk-gcse", "higher");
  viaAttempts.progress.fractions = { ...progressMod.emptyProgress(), attempts: 1 };
  const viaIndependent = course(learner("prof_work_independent", { grade: "Year 10" }), "uk-gcse", "higher");
  viaIndependent.progress.fractions = {
    ...progressMod.emptyProgress(),
    independent: { asked: 1, correct: 1 },
  };
  ok(learnerWork.hasRecordedWork(viaAttempts), "an attempt is recorded work");
  ok(learnerWork.hasRecordedWork(viaIndependent), "an independence attempt is recorded work too");
  eq(decision.hasRecordedWork(viaIndependent), learnerWork.hasRecordedWork(viaIndependent),
    "the decision door and the shared owner agree on a partial projection");
  ok(learnerWork.hasRecordedWorkInSubject(viaAttempts, "maths"),
    "work in maths is evidence for the maths page");
  ok(!learnerWork.hasRecordedWorkInSubject(viaAttempts, "physics"),
    "and is NOT evidence for the physics page");
}

// ── 2. Evidence changes the action, and the action is deterministic ─────────
{
  const empty = course(learner("prof_recorded", { grade: "Year 10" }), "uk-gcse", "higher");
  const before = next(empty);
  const recorded = structuredClone(empty);
  const rec = progressMod.emptyProgress();
  rec.attempts = 2;
  rec.correct = 1;
  rec.independent = { asked: 1, correct: 1 };
  rec.lessonCheck = { asked: 1, correct: 1 };
  recorded.progress.fractions = rec;

  ok(decision.hasRecordedWork(recorded), "the fixture really holds recorded work");
  const after = next(recorded);
  eq(after.placement, "measured", "once work is recorded, the action is no longer a placement");
  ok(after.action.href !== before.action.href,
    `new evidence changes the recommended action (${before.action.href} → ${after.action.href})`);
  ok(after.action.conceptId !== null, "the measured action names a concept");
  ok(after.action.href.startsWith("/learn/maths/") || after.action.href.startsWith("/session"),
    `and it is a learning action, not another course setup screen (${after.action.href})`);

  const again = next(recorded);
  eq(JSON.stringify(again), JSON.stringify(after),
    "the same learner and ledger produce byte-identical decisions (Home, Learn and Evidence cannot disagree)");
}

// ── 3. A school year is not mastery ─────────────────────────────────────────
{
  // Complete courses: every one must start at the check, whatever the year.
  const complete = [
    ["Year 10 GCSE Higher", course(learner("p_y10h", { grade: "Year 10" }), "uk-gcse", "higher")],
    ["Year 11 GCSE Foundation", course(learner("p_y11f", { grade: "Year 11" }), "uk-gcse", "foundation")],
    ["Year 11 GCSE Higher", course(learner("p_y11h", { grade: "Year 11" }), "uk-gcse", "higher")],
    ["A-level", course(learner("p_y12", { grade: "Year 12" }), "uk-alevel", "a2")],
  ];
  for (const [label, state] of complete) {
    const canonical = next(state);
    eq(canonical.placement, "not-measured", `${label}: no evidence means no concept is recommended as known`);
    ok(canonical.action.href.startsWith("/diagnostic/"),
      `${label}: the honest action is the starting-point check (${canonical.action.href})`);
  }

  // Year 5 and Year 7 deliberately have no GCSE course: the UK primary/lower-
  // secondary stages are not authored as qualifications. The engine must say so
  // rather than infer a course from the year.
  for (const [label, grade, id] of [["Year 5", "Year 5", "p_y5"], ["Year 7", "Year 7", "p_y7"]]) {
    const state = learner(id, { grade });
    const canonical = next(state);
    ok(canonical, `${label}: still gets an action`);
    eq(canonical.action.conceptId, null, `${label}: no concept is invented from the year group`);
    ok(canonical.action.href === "/curriculum" || canonical.action.href.startsWith("/diagnostic/"),
      `${label}: the action is course setup or a check, not a fabricated lesson (${canonical.action.href})`);
  }
}

// ── 4. The ledger accepts a submission id once ──────────────────────────────
{
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "om-usability-"));
  process.env.OPENMIND_DATA_DIR = tmp;
  const serverEvidence = require("../.verify/server/evidence.js");
  const submission = "sub_usability0001";
  const eventId = evidence.submissionEventId(submission);
  ok(eventId && eventId.startsWith("ev_"), "a submission id maps to one stable event id");
  eq(evidence.submissionEventId(submission), eventId, "the mapping is stable across retries");
  eq(evidence.submissionEventId("short"), null, "a malformed submission id cannot invent an event id");

  const event = evidence.answerEvidence({
    id: eventId,
    learnerId: "fixture-learner",
    at: 1000,
    source: "practice",
    subject: "maths",
    conceptId: "fractions",
    specificationId: "uk-gcse",
    questionId: "lesson:fractions:item-1",
    correct: true,
    chosen: 0,
    mode: "independent",
    hints: 0,
    tags: [],
  });
  const first = await serverEvidence.appendEvidence("fixture-learner", [event]);
  const second = await serverEvidence.appendEvidence("fixture-learner", [event]);
  ok(first.accepted.includes(eventId), "the first delivery is accepted");
  eq(second.accepted.length, 0, "the second delivery of the same event is not accepted");
  eq((await serverEvidence.readEvidence("fixture-learner")).length, 1,
    "the ledger holds one event after two deliveries — the duplicate cannot double-count evidence");
  await serverEvidence.deleteEvidence("fixture-learner");
  fs.rmSync(tmp, { recursive: true, force: true });
}

// ── 5. A placement action is not every null-concept action ──────────────────
{
  ok(nextAction.isPlacementAction({ conceptId: null, href: "/diagnostic/maths" }),
    "a diagnostic action is a placement");
  ok(!nextAction.isPlacementAction({ conceptId: null, href: "/session" }),
    "a rest/project action with no concept is NOT a placement");
  ok(!nextAction.isPlacementAction({ conceptId: "fractions", href: "/diagnostic/maths" }),
    "a concept action is not a placement even if the href is odd");
}

// ── 6. Lesson length is measured, rounded and labelled approximate ──────────
{
  const lesson = authored.AUTHORED_BY_CONCEPT.fractions;
  ok(lesson, "the fractions authored lesson exists");
  if (lesson) {
    const scope = timing.lessonScope(lesson);
    ok(scope.approximate === true, "the duration is typed as approximate");
    ok(scope.words > 100, `the estimate is measured from real text (${scope.words} words)`);
    ok(scope.minutes >= 5 && scope.minutes % 5 === 0,
      `the duration is rounded to five minutes, never invented precision (${scope.minutes})`);
    const interactive = timing.lessonSections(lesson, false, false);
    const complete = timing.lessonSections(lesson, true, true);
    ok(!interactive.some((s) => s.id === "lesson-start"),
      "the interactive page's contents do not link to a teaching section it does not render");
    ok(!interactive.some((s) => s.id === "lesson-objectives"),
      "and do not repeat objectives the page already states");
    ok(complete.some((s) => s.id === "lesson-start"), "the public lesson's contents do include its teaching");
    eq(new Set(interactive.map((s) => s.id)).size, interactive.length, "no contents entry is duplicated");
    ok(interactive.every((s) => typeof s.label === "string" && s.label.length > 0), "every contents entry has a label");
  }
}

// ── 6b. EVERY authored lesson has more than one way in ─────────────────────
// The studio is not a mock-up for one lesson. It is built from the lesson's own
// hook, headings, example, trap and summary, so every one of the 136 must yield
// a usable walkthrough, a usable deck and a quick check. A thin lesson would
// show up here as a frame with no body, not as a blank card in production.
{
  const all = authored.AUTHORED_LESSONS;
  ok(all.length >= 136, `all authored lessons are present (${all.length})`);
  const thin = [];
  const emptyCards = [];
  const noQuick = [];
  const incompleteExamples = [];
  const noRepresentation = [];
  const wrongRecap = [];
  const unquotedTrap = [];
  for (const lesson of all) {
    const studio = storyboard.lessonStudioFor(lesson);
    const frames = studio.frames;
    const cards = studio.cards;
    if (
      frames.length < 5 ||
      frames.length > 24 ||
      frames[0]?.kind !== "hook" ||
      frames[frames.length - 1]?.kind !== "recap" ||
      frames.some((frame) => !frame.title.trim() || !frame.body.trim())
    ) {
      thin.push(`${lesson.conceptId}: ${frames.length} frames`);
    }
    // Every authored idea is in the walkthrough; a studio is not an abridgement.
    const ideaFrames = frames.filter((frame) => frame.kind === "idea");
    if (ideaFrames.length !== lesson.explanation.length) {
      thin.push(`${lesson.conceptId}: ${ideaFrames.length}/${lesson.explanation.length} ideas`);
    }
    // The walkthrough must show the lesson's own material, not only prose.
    const repFrames = frames.filter((frame) => frame.kind === "representation");
    if (repFrames.length !== lesson.representations.length) {
      noRepresentation.push(`${lesson.conceptId}: ${repFrames.length}/${lesson.representations.length} representations`);
    }
    if (lesson.representations.some((block) => block.notation) && !repFrames.some((frame) => frame.notation)) {
      noRepresentation.push(`${lesson.conceptId}: notation`);
    }
    if (lesson.representations.some((block) => block.figure) && !repFrames.some((frame) => frame.figure)) {
      noRepresentation.push(`${lesson.conceptId}: figure`);
    }
    for (const frame of frames) {
      // A figure replaces the block caption on screen, so the spoken sentence
      // must be the figure's caption too — not the hidden block caption.
      const visible = [
        frame.title,
        frame.body,
        frame.notation,
        frame.figure ? frame.figure.caption : frame.caption,
        frame.note,
      ].filter(Boolean).join(" ");
      if (frame.speech !== visible) {
        thin.push(`${lesson.conceptId}: speech differs from the frame`);
      }
    }
    // A worked example is only a worked example with every move AND its reason,
    // and every authored example earns its own frame.
    const exampleFrames = frames.filter((frame) => frame.kind === "example");
    if (exampleFrames.length !== lesson.workedExamples.length) {
      incompleteExamples.push(`${lesson.conceptId}: ${exampleFrames.length}/${lesson.workedExamples.length} examples`);
    }
    lesson.workedExamples.forEach((authoredExample, index) => {
      const frame = exampleFrames[index];
      const body = frame?.body ?? "";
      const lost = authoredExample.steps.filter((step) => {
        const move = step.move.replace(/\s+/g, " ").trim();
        const why = step.why.replace(/\s+/g, " ").trim();
        return !body.includes(move) || !body.includes(why);
      });
      if (!frame || lost.length > 0 || !(frame.note ?? "").includes(authoredExample.answer.replace(/\s+/g, " ").trim())) {
        incompleteExamples.push(`${lesson.conceptId}#${index + 1}: ${lost.length} steps missing`);
      }
    });
    const recap = frames.find((frame) => frame.kind === "recap");
    if (recap && recap.title !== `${lesson.summary.length} things to take away`) {
      wrongRecap.push(`${lesson.conceptId}: ${recap.title}`);
    }
    const trap = frames.find((frame) => frame.kind === "trap");
    if (trap && (!trap.title.startsWith("“") || !trap.title.endsWith("”"))) {
      unquotedTrap.push(lesson.conceptId);
    }
    if (cards.length < 3 || cards.some((card) => !card.front.trim() || !card.back.trim() || card.front === card.back)) {
      emptyCards.push(`${lesson.conceptId}: ${cards.length} cards`);
    }
    if (!studio.quick || studio.quickItems.length !== lesson.guidedPractice.length) noQuick.push(lesson.conceptId);
    if (studio.conceptId !== lesson.conceptId) thin.push(`${lesson.conceptId}: wrong studio id`);
    if (studio.language !== "en") thin.push(`${lesson.conceptId}: wrong studio language`);
  }
  eq(thin.length, 0, `every lesson has a complete walkthrough${thin.length ? ` (${thin.slice(0, 5).join(", ")})` : ""}`);
  eq(noRepresentation.length, 0, `every lesson with authored material shows it in the walkthrough${noRepresentation.length ? ` (${noRepresentation.slice(0, 5).join(", ")})` : ""}`);
  eq(incompleteExamples.length, 0, `every worked example keeps every move and reason${incompleteExamples.length ? ` (${incompleteExamples.slice(0, 5).join(", ")})` : ""}`);
  eq(wrongRecap.length, 0, `every recap title states its own number of points${wrongRecap.length ? ` (${wrongRecap.slice(0, 5).join(", ")})` : ""}`);
  eq(unquotedTrap.length, 0, "a misconception is framed as a quoted wrong move, not as the lesson's claim");
  eq(emptyCards.length, 0, `every lesson has a usable flashcard deck${emptyCards.length ? ` (${emptyCards.slice(0, 5).join(", ")})` : ""}`);
  eq(noQuick.length, 0, "every lesson's guided questions are available to the quick check");
  eq(storyboard.lessonStudioFor(all[0], "es").language, "es",
    "the studio carries the lesson's language, so read-aloud can never use the wrong voice");
  const translatedThin = [];
  for (const [language, lessons] of Object.entries(authored.LESSON_TRANSLATIONS ?? {})) {
    for (const lesson of Object.values(lessons)) {
      const data = storyboard.lessonStudioFor(lesson, language);
      if (data.frames.length < 5 || data.cards.length < 3 || data.language !== language || !data.quick || data.quickItems.length === 0) {
        translatedThin.push(`${language}/${lesson.conceptId}`);
      }
    }
  }
  eq(translatedThin.length, 0, `every translated lesson also has a complete studio${translatedThin.length ? ` (${translatedThin.slice(0, 5).join(", ")})` : ""}`);

  // MORE LESSONS MUST DRAW THE IDEA, NOT ONLY DESCRIBE IT IN NOTATION. These
  // are teaching drawings, not decoration: a number line, a part-whole bar, a
  // Venn or a scatter cloud. Every spec is run through its real layout, so a
  // figure whose marks fall outside its domain fails here instead of rendering
  // a dot off the canvas.
  const drawn = all.filter((lesson) => lesson.representations.some((block) => block.figure));
  ok(drawn.length >= 13, `at least thirteen lessons carry a drawn figure (${drawn.length})`);
  ok(lessonFigures.LESSON_FIGURE_KINDS.includes("number-line"),
    "the lesson-figure vocabulary can draw a number line");
  ok(lessonFigures.LESSON_FIGURE_KINDS.includes("rectangle"),
    "the lesson-figure vocabulary can draw an area model");

  // ── A SECTOR IS ONE ARC, DRAWN ONCE ─────────────────────────────────────────
  //
  // The lesson vocabulary gained `pie`. The claim it has to earn is not "a
  // circle appears" but "the lesson drawing and the question drawing are the
  // SAME shape": both call `pieLayout`, so the test is the geometry plus the two
  // renderers naming that function rather than recomputing an arc.
  ok(lessonFigures.LESSON_FIGURE_KINDS.includes("pie"),
    "the lesson-figure vocabulary can draw a sector");
  {
    const sector = lessonFigures.lessonPieLayout({ kind: "pie", sectorDegrees: 60, slices: 6, label: "1/6" });
    ok(sector.degrees === 60 && sector.start === 0 && sector.end === 60,
      `a 60° sector sweeps 60° clockwise from 12 o'clock (${sector.start}→${sector.end})`);
    ok(sector.divisions.length === 6 && Math.abs(sector.sliceDegrees - 60) < 1e-9,
      `six cuts make six equal pieces worth 60° each (${sector.divisions.length})`);
    ok(sector.labelText.startsWith("1/6"), `the label names the fraction (${sector.labelText})`);
    const arcTo = `${sector.arcTo[0].toFixed(2)} ${sector.arcTo[1].toFixed(2)}`;
    ok(sector.largeArc === false, "a 60° sector is not a large arc");
    const lessonRenderer = fs.readFileSync("components/lesson-figure.tsx", "utf8");
    const twin = fs.readFileSync("docs/app.js", "utf8");
    ok(/\(spec\)/.test(lessonRenderer) && lessonRenderer.includes("lessonPieLayout(spec)"),
      "the app's lesson renderer takes the sector's shape from lessonPieLayout");
    ok(twin.includes("E.figures.pieLayout(spec)"),
      "the published twin takes the sector's shape from pieLayout, not a copy of the arc");
    ok(twin.includes("L.arcTo[0].toFixed(2)"),
      `the twin prints the arc endpoint the geometry gives it (${arcTo})`);
  }

  // ── A BEARING IS A DIRECTION FROM NORTH ─────────────────────────────────────
  //
  // The ray kind exists so bearings can be SEEN. What it must prove: the leg
  // points where the bearing says (045° is up and to the right), the arc starts
  // at north and runs clockwise, a bearing past 180° takes the large-arc path,
  // and the printed label keeps the three-digit convention.
  ok(lessonFigures.LESSON_FIGURE_KINDS.includes("ray"),
    "the lesson-figure vocabulary can draw a bearing");
  {
    const r45 = lessonFigures.rayLayout({ kind: "ray", bearing: 45, label: "8 km" });
    ok(r45.leg[0] > r45.cx && r45.leg[1] < r45.cy,
      `bearing 045° points up and to the right (${r45.leg[0].toFixed(0)}, ${r45.leg[1].toFixed(0)})`);
    ok(r45.arc.from[0] === r45.cx && r45.arc.from[1] < r45.cy,
      "the angle arc starts on the north line");
    ok(r45.arc.largeArc === false && r45.bearingText === "045°",
      `the arc takes the short path and the label is three digits (${r45.bearingText})`);
    const r200 = lessonFigures.rayLayout({ kind: "ray", bearing: 200 });
    ok(r200.arc.largeArc === true && r200.leg[1] > r200.cy,
      "a bearing past 180° takes the large-arc path and points below the centre");
    // A DRAWING THAT LEAVES ITS OWN FRAME IS CLIPPED, not merely cramped. The
    // first reach (0.78 of a 240-px frame) put the north tip at y = −67, so the
    // "N" and the distance label were cut off at 320 — a defect the browser walk
    // caught and no angle check could. Pin it here as geometry.
    const inside = (point, L) => point[0] >= 0 && point[0] <= L.width && point[1] >= 0 && point[1] <= L.height;
    const escapes = [];
    for (const bearing of [0, 45, 90, 135, 180, 225, 270, 315]) {
      const L = lessonFigures.rayLayout({ kind: "ray", bearing, backBearing: (bearing + 180) % 360, label: "8 km" });
      for (const [where, point] of [
        ["north", L.north],
        ["leg", L.leg],
        ["back", L.back],
        ["arc start", L.arc.from],
        ["arc end", L.arc.to],
        ["bearing label", L.bearingLabel],
        ["value label", L.legLabel],
      ]) {
        if (!inside(point, L)) escapes.push(`${bearing}° ${where}`);
      }
      // The label sits 8 px above the leg's end, so the end needs that room too.
      if (L.leg[1] - 8 < 0) escapes.push(`${bearing}° label`);
    }
    ok(escapes.length === 0, `every bearing mark stays inside the frame (${escapes.join(", ") || "8 bearings"})`);
    // AND THE TWO LABELS MUST NOT TOUCH. At 320 px the bearing and the distance
    // printed as "045° × 8 km" — one run of text, measured by the browser walk.
    const close = [];
    for (const bearing of [0, 45, 90, 135, 180, 225, 270, 315]) {
      const L = lessonFigures.rayLayout({ kind: "ray", bearing, label: "8 km" });
      const gap = Math.hypot(L.bearingLabel[0] - L.legLabel[0], L.bearingLabel[1] - L.legLabel[1]);
      if (gap < 30) close.push(`${bearing}° value ${gap.toFixed(0)}px`);
      // And the north mark's own "N" sits above the north tip.
      const nGap = Math.hypot(L.bearingLabel[0] - L.north[0], L.bearingLabel[1] - (L.north[1] - 6));
      if (nGap < 30) close.push(`${bearing}° N ${nGap.toFixed(0)}px`);
    }
    ok(close.length === 0, `the bearing and distance labels stay apart (${close.join(", ") || "8 bearings, 30px or more"})`);
    const back = lessonFigures.rayLayout({ kind: "ray", bearing: 45, backBearing: 225 });
    ok(back.back && back.back[0] < back.cx && back.back[1] > back.cy,
      "the return leg is drawn the other way");
    const lessonRendererRay = fs.readFileSync("components/lesson-figure.tsx", "utf8");
    const twinRay = fs.readFileSync("docs/app.js", "utf8");
    ok(lessonRendererRay.includes("rayLayout(spec)"),
      "the app's lesson renderer takes the bearing's shape from rayLayout");
    ok(twinRay.includes("E.lessonFigure.rayLayout(spec)"),
      "the published twin takes the bearing's shape from rayLayout, not a copy of it");
    ok(fs.readFileSync("scripts/build-static-app.mjs", "utf8").includes('lessonFigure: "lesson-figure"'),
      "the bundle publishes the lesson-figure geometry the twin calls");
  }

  // ── PLACE VALUE IS COLUMNS ─────────────────────────────────────────────────
  //
  // The grid exists so base 2 can be read, not only written. What it must prove:
  // each column prints what its place is worth, the digits keep their order, and
  // the printed sum is the numeral's base-10 value.
  ok(lessonFigures.LESSON_FIGURE_KINDS.includes("grid"),
    "the lesson-figure vocabulary can draw a place-value grid");
  {
    const bin = lessonFigures.gridLayout({ kind: "grid", digits: [1, 0, 1, 1], base: 2 });
    ok(bin.columns.map((c) => c.place).join(",") === "8,4,2,1",
      `base-2 columns print the places 8, 4, 2, 1 (${bin.columns.map((c) => c.place).join(",")})`);
    ok(bin.numeral === "1011" && bin.expanded === "8 + 0 + 2 + 1" && bin.total === 11,
      `1011 in base 2 reads as 8 + 0 + 2 + 1 = 11 (${bin.expanded} = ${bin.total})`);
    const tens = lessonFigures.gridLayout({ kind: "grid", digits: [2, 0, 3], base: 10 });
    ok(tens.expanded === "200 + 0 + 3" && tens.total === 203,
      `the same layout reads base 10 too (${tens.expanded} = ${tens.total})`);
    const lessonRendererGrid = fs.readFileSync("components/lesson-figure.tsx", "utf8");
    const twinGrid = fs.readFileSync("docs/app.js", "utf8");
    ok(lessonRendererGrid.includes("gridLayout(spec)") && lessonRendererGrid.includes("c.place"),
      "the app's grid prints each column's place value from gridLayout");
    ok(twinGrid.includes("E.lessonFigure.gridLayout(spec)"),
      "the published twin takes the grid's columns and total from gridLayout");
  }
  const badFigures = [];
  for (const lesson of all) {
    for (const block of lesson.representations) {
      if (!block.figure) continue;
      try {
        const spec = block.figure.spec;
        if (spec.kind === "venn") lessonFigures.vennLayout(spec);
        else if (spec.kind === "tree") lessonFigures.treeLayout(spec);
        else if (spec.kind === "bar") lessonFigures.barLayout(spec);
        else if (spec.kind === "scatter") lessonFigures.scatterLayout(spec);
        else if (spec.kind === "number-line") lessonFigures.numberLineLayout(spec);
        else if (spec.kind === "rectangle") lessonFigures.rectangleLayout(spec);
        else if (spec.kind === "vertical-line") lessonFigures.verticalLineLayout(spec);
        else if (spec.kind === "right-triangle") lessonFigures.rightTriangleLessonLayout(spec);
        else if (spec.kind === "pie") lessonFigures.lessonPieLayout(spec);
        else if (spec.kind === "ray") lessonFigures.rayLayout(spec);
        else if (spec.kind === "grid") lessonFigures.gridLayout(spec);
        else if (spec.kind === "axes") {
          if (![spec.xMin, spec.xMax, spec.yMin, spec.yMax].every(Number.isFinite) || spec.xMin >= spec.xMax || spec.yMin >= spec.yMax) {
            throw new Error("axes bounds are not a real plot");
          }
          if (spec.curve && (spec.points ?? []).some((point) =>
            Math.abs(point.at[1] - (spec.curve.a * point.at[0] ** 2 + spec.curve.b * point.at[0] + spec.curve.c)) > 1e-6)) {
            throw new Error("a marked point does not lie on the curve");
          }
        }
        else badFigures.push(`${lesson.conceptId}: unknown kind ${spec.kind}`);
      } catch (error) {
        badFigures.push(`${lesson.conceptId}: ${error.message}`);
      }
      if (block.figure.caption.trim().length < 30) {
        badFigures.push(`${lesson.conceptId}: caption too short`);
      }
    }
  }
  eq(badFigures.length, 0, `every drawn figure has an honest, valid layout${badFigures.length ? ` (${badFigures.slice(0, 5).join("; ")})` : ""}`);
  const place = authored.AUTHORED_BY_CONCEPT["place-value"];
  const placeFigure = place.representations.find((block) => block.figure?.spec.kind === "number-line")?.figure;
  if (placeFigure) {
    const line = lessonFigures.numberLineLayout(placeFigure.spec);
    const low = line.marks.find((mark) => mark.value === 3040);
    const high = line.marks.find((mark) => mark.value === 3400);
    ok(Boolean(low && high && low.x < high.x),
      "3,040 is drawn to the LEFT of 3,400, so the picture cannot contradict the comparison");
  } else {
    ok(false, "place-value draws its comparison on a number line");
  }

  // A LESSON'S AREA MODEL MUST LABEL ITS OWN CELLS. The expanding lesson
  // describes four regions; the rectangle's cells have to be the terms of
  // (x + 3)(x + 2), not four copies of one label. Quadratics keeps its plan's
  // parabola instead, so the roots are drawn once, from one spec.
  const expandRect = authored.AUTHORED_BY_CONCEPT["algebra-expand"]
    ?.representations.find((block) => block.figure?.spec.kind === "rectangle")?.figure;
  if (expandRect) {
    const cells = lessonFigures.rectangleLayout(expandRect.spec).cells.map((cell) => cell.label);
    ok(cells.join(",") === "x²,3x,2x,6",
      `the expanding area model's cells are the four terms of the product (${cells.join(",")})`);
  } else {
    ok(false, "algebra-expand draws the rectangle its prose describes");
  }
  const quadPlan = require("../.verify/lesson-plans.js").planFor("quadratics");
  const quadR1 = authored.AUTHORED_BY_CONCEPT["quadratics"]?.representations.find((block) => block.id === "r1");
  ok(quadPlan?.figure?.spec.curve?.b === 5 && quadPlan?.figure?.spec.curve?.c === 6 &&
    quadR1?.notation?.includes("x² + 5x + 6"),
    "the quadratics plan and its authored lesson solve the SAME quadratic, so their signs cannot disagree");
  const squareRect = authored.AUTHORED_BY_CONCEPT["completing-square"]
    ?.representations.find((block) => block.figure?.spec.kind === "rectangle")?.figure;
  if (squareRect) {
    const cells = lessonFigures.rectangleLayout(squareRect.spec).cells;
    ok(cells.find((cell) => cell.label === "9")?.emphasis === true &&
      cells.filter((cell) => cell.emphasis).length === 1,
      "completing-square marks exactly the added 9 corner, not every cell");
  } else {
    ok(false, "completing-square draws the corner its prose describes");
  }

  // THE STUDIO'S CONTROLS FOLLOW THE LESSON, NOT THE INTERFACE. Spanish place
  // value is a complete translated lesson; its buttons and frame labels must be
  // Spanish even when the surrounding UI is English.
  const esChrome = studioI18n.studioChrome("es");
  const frChrome = studioI18n.studioChrome("fr");
  const enChrome = studioI18n.studioChrome("en");
  ok(esChrome.tabWalk !== enChrome.tabWalk && frChrome.tabWalk !== enChrome.tabWalk,
    "Spanish and French each name the walkthrough in their own language");
  ok(esChrome.back !== enChrome.back && frChrome.back !== enChrome.back,
    "back/next controls are localized, not English everywhere");
  eq(frChrome.answerPrefix, "Réponse :",
    "French puts its typographic space before the answer colon");
  ok(frChrome.figureLabel("bar") === "Barre de parties" && esChrome.figureLabel("venn") === "Diagrama de Venn",
    "a drawn figure is named by its own kind in the lesson's language");
  ok(studioI18n.studioChrome("es-MX").tabCards === esChrome.tabCards,
    "a regional Spanish code follows its language, as the authored lesson does");
  const esPlace = authored.LESSON_TRANSLATIONS.es["place-value"];
  const esStudio = storyboard.lessonStudioFor(esPlace, "es");
  ok(esStudio.frames.some((frame) => frame.eyebrow === "La idea"),
    "a Spanish walkthrough labels its idea frames in Spanish");
  ok(esStudio.frames.some((frame) => /Recta numérica/.test(frame.title)),
    "a Spanish representation frame names the drawing in Spanish");
  /* A REPRESENTATION FRAME IS THE ONE THAT NAMES ITS DRAWING. The opening frame
     now carries the lesson's first picture too (the audit found two lessons whose
     walkthrough opened on a title and two sentences with nothing to look at), and
     its title is the lesson's aim, not the drawing's kind — so these three checks
     read representation frames, which is the population they were written about. */
  ok(esStudio.frames.filter((frame) => frame.kind === "representation" && frame.figure).every((frame) => frame.title === "Recta numérica"),
    "a figured frame is titled by the DRAWING's kind, not by the authored block kind");
  const fractionStudio = storyboard.lessonStudioFor(authored.AUTHORED_BY_CONCEPT.fractions);
  const barFrame = fractionStudio.frames.find((frame) => frame.kind === "representation" && frame.figure?.spec.kind === "bar");
  eq(barFrame?.title, "Part-whole bar",
    "a part-whole bar is not mislabelled as the area-model block it was authored in");
  const setStudio = storyboard.lessonStudioFor(authored.AUTHORED_BY_CONCEPT["sets-venn"]);
  const vennFrame = setStudio.frames.find((frame) => frame.kind === "representation" && frame.figure?.spec.kind === "venn");
  eq(vennFrame?.title, "Venn diagram",
    "a Venn in a graph block is titled a Venn diagram, not a graph");
  ok(esStudio.cards.some((card) => card.front.startsWith("Verdadero o falso:")),
    "a Spanish misconception card asks its question in Spanish");
  ok(esStudio.frames.filter((frame) => frame.kind === "example").every((frame) => frame.note?.startsWith("Respuesta:")),
    "a Spanish worked example labels its answer in Spanish, not with a hardcoded Answer:");
  ok(esStudio.frames.every((frame) => !frame.speech.includes("Answer:")),
    "no frame in a Spanish studio speaks an English answer label");
  ok(esStudio.frames.some((frame) => frame.figure?.spec.kind === "number-line"),
    "the Spanish place-value lesson keeps the drawn comparison");

  // The splitter must not cut a decimal in half, and must keep its input.
  const decimal = "13 ÷ 5 = 2.6. The answer is 2.6, not 2.60.";
  eq(storyboard.firstSentences(decimal, 1), "13 ÷ 5 = 2.6.", "the walkthrough splitter stops after the decimal, not inside it");
  eq(storyboard.firstSentences("e.g. this is one sentence. Another follows.", 1), "e.g. this is one sentence.",
    "and does not cut an abbreviation in half");
}

// ── 7. The surfaces consume the record, not their own story ─────────────────
// Wiring, not behaviour: a page can import the canonical card and still render
// a different primary. These assertions are here because that is exactly what
// the usability audit measured.
{
  const subjectPage = fs.readFileSync("app/learn/[subject]/page.tsx", "utf8");
  ok(subjectPage.includes("<NextStep state={state} ledger={ledger} subject={subject} />"),
    "/learn renders the SAME canonical card as Home for an unmeasured learner");
  ok(!subjectPage.includes("fromScratchId"),
    "and no longer offers a third, from-zero starting door beside it");
  ok(!subjectPage.includes("diagnosticInProgress"),
    "/learn does not re-derive 'unfinished' for its header; the card owns the decision");
  ok(!subjectPage.includes("next.title.startPoint"),
    "and its header offers no second check link beside the canonical card");
  const conceptPage = fs.readFileSync("app/learn/[subject]/[concept]/page.tsx", "utf8");
  ok(conceptPage.includes("c.subject !== subject"),
    "a lesson route refuses a concept from another subject");
  ok(conceptPage.includes("<LessonStudio studio={studio} />") && conceptPage.includes('lessonStudioFor(authoredLesson, teachLang, frameFigureFor(conceptId, teachLang))'),
    "the interactive lesson renders the walkthrough, cards and quick check from memoised data, and uses the localized frame figure for Vietnamese");
  const publicLesson = fs.readFileSync("app/concepts/[concept]/page.tsx", "utf8");
  ok(publicLesson.includes('lessonStudioFor(lesson, lessonLang, frameFigureFor(c.id, lessonLang))') &&
    publicLesson.includes('<LessonStudio studio={lessonStudioFor(lesson, lessonLang, frameFigureFor(c.id, lessonLang))} mode="walk" checkHref="#lesson-assessment" checkLabel={r15.checkLink} />') &&
    publicLesson.includes('mode="cards"') && publicLesson.includes('mode="check"'),
    "the public lesson renders the same studio (walkthrough first, with the marked-check door, then folded flashcards and quick check), and uses the localized frame figure for Vietnamese");
  const studioSource = fs.readFileSync("components/lesson-studio.tsx", "utf8");
  ok(studioSource.includes('key={`${currentQuick.id}-${language}-${checkAttempt}`}'),
    "the quick check remounts on a new language, question or retry, instead of keeping a stale answer");
  ok(studioSource.includes("chrome.anotherQuestion") && studioSource.includes("chrome.tryAgain"),
    "a learner can move through this lesson's guided questions rather than being locked out after one reveal");
  ok(studioSource.includes("studioChrome(language)") && studioSource.includes("{chrome.back}") && studioSource.includes("{chrome.tabWalk}"),
    "every studio control reads the lesson-language chrome rather than a hardcoded English label");
  ok(studioSource.includes("lang={language}"),
    "the studio section is language-tagged, so localized controls are announced in the lesson's voice");
  ok(studioSource.includes("[conceptId, language]"),
    "a language change resets frame/card/check state instead of leaving a stale position");
  ok(studioSource.includes("${chrome.answerPrefix} ${currentCard.back}"),
    "the flashcard live region announces its answer in the lesson's language, with French spacing");
  ok(!studioSource.includes("← Back") && !studioSource.includes("1. Walkthrough"),
    "no English control text survives beside the localized version");
  const figureSource = fs.readFileSync("components/lesson-figure.tsx", "utf8");
  // A PHONE FITS THE WHOLE DRAWING, INCLUDING THE TREE. The tree used to keep a
  // 400-px minimum and its own horizontal scroll; at 320 that put the leaf
  // labels off-screen until the learner discovered a sideways gesture inside a
  // figure. The browser walk now measures every figure at 320, so the contract
  // is the opposite one: nothing reserves a width, nothing scrolls inside its
  // wrapper, and the drawing scales to the card it is in.
  ok(!figureSource.includes("MIN_FIGURE_WIDTH") && !figureSource.includes("minWidth"),
    "every authored drawing scales to the card, including the tree, instead of reserving a width a phone must scroll");
  ok(!figureSource.includes('overflowX: spec.kind === "tree"'),
    "no authored figure hides its labels behind an inner horizontal scroll; the drawing fits instead");
  const figureCss = fs.readFileSync("app/globals.css", "utf8");
  ok(/@container \(max-width: 320px\)[\s\S]{0,260}\.authored-figure svg text \{ font-size: 26px; \}/.test(figureCss) && figureCss.includes("[data-bar-total]") && figureCss.includes("[data-venn-note]"),
    "a narrow figure container enlarges its labels and drops only secondary text, keeping the marks in view");
  const authoredSource = fs.readFileSync("components/authored-lesson.tsx", "utf8");
  ok(authoredSource.includes("block.caption && ("),
    "the public lesson keeps the authored teaching caption under a figure");
  const attemptSource = fs.readFileSync("components/attempt-first.tsx", "utf8");
  ok(attemptSource.includes("yourAnswerLabel") && attemptSource.includes("compareLabel"),
    "the quick check can label its input and honesty line in the lesson's language");
  ok(!studioSource.includes("correct={quick.feedback.correct}"),
    "the quick check never claims the learner did reasoning it cannot know they did");
  ok(studioSource.includes("current.caption && !current.figure"),
    "a figured representation shows one caption, not the same teaching twice");

  const progressPage = fs.readFileSync("app/progress/page.tsx", "utf8");
  ok(!progressPage.includes("recentAnswers(") && !progressPage.includes("prog.recent"),
    "My Evidence renders ONE answer stream (the shared ledger component), not two");
  ok(progressPage.includes("data.entries.length === 0 && !hasRecorded"),
    "its empty state requires no model entries AND no recorded work");
  ok(progressPage.includes("data?.diagRuns.size") || progressPage.includes("data.diagRuns.size"),
    "a finished all-skipped sitting still counts as recorded work");
  ok(progressPage.includes("d.completed === false"),
    "a sitting in progress is not listed as a completed baseline");
  ok(progressPage.includes("e.subject === subj"),
    "the gain gate counts learning answers in the row's OWN subject");
  ok(progressPage.includes("data.entries.length > 0"),
    "the mastery heading is not printed with no rows under it");

  const route = fs.readFileSync("app/api/diagnostic/route.ts", "utf8");
  ok(route.includes("buildResult(session, true)"),
    "only the finish action writes a completed result");
  const partialWrites = route.split("buildResult(session, true)").length - 1;
  eq(partialWrites, 1, "exactly one completed write exists in the diagnostic route");
}

console.log(`\nlearner experience: ${pass} passed, ${fail} failed`);
if (fail > 0) process.exit(1);
