#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE PUBLIC LEARNING PATH, CHECKED AS DATA AND AS STORAGE.
//
// This is not a browser walk. It pins the facts a page can otherwise claim by
// accident:
//   · every beginner step is a real, public, authored lesson;
//   · every prerequisite is either absent or earlier in the route;
//   · the route does not claim literacy content the genome does not hold;
//   · the device-local progress reader survives valid, corrupt, unavailable and
//     prototype-shaped input without throwing or rescuing a bad record;
//   · the public assessment wires anonymous marking, and the code runner keeps
//     its sandbox/opaque-origin/CSP contract.
//
// A browser walk still has to prove the rendered interactions. This gate stops
// the data and the security headers from drifting before that walk.
import { readFileSync } from "node:fs";
import { compileEngines } from "./compile-engines.mjs";

compileEngines();

const { createRequire } = await import("node:module");
const require = createRequire(import.meta.url);
const { BEGINNER_PATHWAY, beginnerPathProgress, nextBeginnerStep } = require("../.verify/beginner-pathway.js");
const {
  START_BANDS,
  START_COURSES,
  START_COURSE_SKIP,
  START_LEVEL_KEY,
  sanitizeStartAnswer,
  parseStartAnswer,
  readStartAnswer,
  saveStartAnswer,
  clearStartAnswer,
  startAnswerLabel,
  startAnswerStage,
} = require("../.verify/start-level.js");
const { levelRouteForBand } = require("../.verify/start-level-routes.js");
const { CONCEPTS } = require("../.verify/genome.js");
const { AUTHORED_BY_CONCEPT } = require("../.verify/lessons/authored/index.js");
const { clientAssessmentView, gradableAssessmentItems, isGradable } = require("../.verify/lesson-assessment.js");
const { publicViewerKind, publicRecordAction, storedRecordNote, courseIsReady } = require("../.verify/app-state.js");
const { PUBLIC_LESSON_IDS } = require("../.verify/public-lessons.js");
const {
  PUBLIC_PROGRESS_KEY,
  emptyPublicProgress,
  readPublicProgress,
  recordPublicLessonVisit,
  markPublicLessonComplete,
  clearPublicLessonComplete,
  resetPublicProgress,
  sanitizePublicProgress,
  publicRouteState,
  recordPublicAssessment,
  publicAssessmentSummary,
  PUBLIC_REVIEW_THRESHOLD,
} = require("../.verify/public-progress.js");

let passed = 0;
let failed = 0;
function ok(condition, label) {
  if (condition) { passed += 1; console.log(`  ✓ ${label}`); }
  else { failed += 1; console.error(`  ✗ ${label}`); }
}
const text = (path) => readFileSync(path, "utf8");
/** Security assertions must read the LIVE document, not the explanatory
 *  comments around it. The comments name the protections they describe ("no
 *  allow-same-origin", "never reads localStorage"), so a raw substring check
 *  would fail on the documentation and pass on the policy. */
const withoutComments = (source) => source
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/^\s*\/\/.*$/gm, "");

console.log("\n▸ The beginner route names real, public, authored lessons");
{
  const concepts = new Map(CONCEPTS.map((c) => [c.id, c]));
  const authored = new Set(Object.keys(AUTHORED_BY_CONCEPT));
  const publicIds = new Set(PUBLIC_LESSON_IDS);
  const seen = new Set();
  let duplicate = "";
  let missing = "";
  let notAuthored = "";
  let notPublic = "";
  const order = [];
  for (const step of BEGINNER_PATHWAY.steps) {
    if (seen.has(step.conceptId)) duplicate ||= step.conceptId;
    seen.add(step.conceptId);
    order.push(step.conceptId);
    if (!concepts.has(step.conceptId)) missing ||= step.conceptId;
    if (!authored.has(step.conceptId)) notAuthored ||= step.conceptId;
    if (!publicIds.has(step.conceptId)) notPublic ||= step.conceptId;
  }
  ok(BEGINNER_PATHWAY.steps.length >= 12, `the route has a real sequence (${BEGINNER_PATHWAY.steps.length} steps)`);
  ok(!duplicate, `no concept appears twice${duplicate ? ` (duplicate ${duplicate})` : ""}`);
  ok(!missing, `every step is a genome concept${missing ? ` (missing ${missing})` : ""}`);
  ok(!notAuthored, `every step has an authored lesson${notAuthored ? ` (missing ${notAuthored})` : ""}`);
  ok(!notPublic, `every step has a public lesson${notPublic ? ` (not public ${notPublic})` : ""}`);
  ok(BEGINNER_PATHWAY.steps.every((step) => ["number", "reasoning", "world", "code"].includes(step.strand)),
    "every step carries one of the route's orientation strands");

  const misplaced = BEGINNER_PATHWAY.steps.flatMap((step, index) => {
    const concept = concepts.get(step.conceptId);
    return (concept?.prereqs ?? [])
      .filter((prereq) => !order.slice(0, index).includes(prereq))
      .map((prereq) => `${step.conceptId} needs ${prereq}`);
  });
  ok(misplaced.length === 0, `no step depends on an idea later in the route${misplaced.length ? ` (${misplaced.join("; ")})` : ""}`);

  const first = nextBeginnerStep([]);
  ok(first?.conceptId === BEGINNER_PATHWAY.steps[0].conceptId, "an empty record starts at step 1");
  const afterTwo = nextBeginnerStep(order.slice(0, 2));
  ok(afterTwo?.conceptId === order[2], "a partial record resumes at the next unfinished step");
  ok(beginnerPathProgress(order.slice(0, 3)).done === 3, "the progress count is the completed prefix, not a mastery estimate");
  const marked = (lesson) => lesson.assessment.some((item) => item.gaps || item.matching || item.ordering ||
    item.diagram || item.structured || item.check?.accepted?.length);
  const unmarked = BEGINNER_PATHWAY.steps.filter((step) => !marked(AUTHORED_BY_CONCEPT[step.conceptId]));
  ok(unmarked.length === 0, `every step has at least one server-marked activity${unmarked.length ? ` (${unmarked.map((s) => s.conceptId).join(", ")})` : ""}`);
  const unmarkedPublic = PUBLIC_LESSON_IDS.filter((id) => !marked(AUTHORED_BY_CONCEPT[id]));
  ok(unmarkedPublic.length === 0, `every public concept page has at least one server-marked activity${unmarkedPublic.length ? ` (${unmarkedPublic.join(", ")})` : ""}`);

  // THE COUNT THAT DRIVES READINESS MUST BE THE CLIENT'S COUNT. The first
  // implementation used an `isGradable` that knew only `markable`/structured/
  // check, so gap-fill, matching, ordering and diagram items were invisible on
  // the server while the page rendered them as marked controls. A learner could
  // answer the one short answer on `fractions`, leave the diagram blank, and be
  // shown 1/1 and the next lesson. Assert the two views agree for every lesson,
  // and name the measured cases rather than trusting the predicate.
  const countMismatch = Object.entries(AUTHORED_BY_CONCEPT).flatMap(([id, lesson]) => {
    const raw = gradableAssessmentItems(lesson).length;
    const client = gradableAssessmentItems(clientAssessmentView(lesson)).length;
    return raw === client ? [] : [`${id}: ${raw} raw vs ${client} client`];
  });
  ok(countMismatch.length === 0, `raw and client agree on every gradable item${countMismatch.length ? ` (${countMismatch.join("; ")})` : ""}`);
  const interactionCounts = ["fractions", "photosynthesis", "what-is-code"]
    .map((id) => `${id}=${gradableAssessmentItems(AUTHORED_BY_CONCEPT[id]).length}`);
  ok(gradableAssessmentItems(AUTHORED_BY_CONCEPT.fractions).length === 2,
    `fractions has two marked items (${interactionCounts.join(", ")})`);
  ok(gradableAssessmentItems(AUTHORED_BY_CONCEPT.photosynthesis).length > 1,
    "a lesson made only of gap-fill and matching still counts as marked");
  ok(gradableAssessmentItems(AUTHORED_BY_CONCEPT["what-is-code"]).length > 1,
    "a computing lesson with interaction items is not reported as having no marked check");
  const interactionItem = AUTHORED_BY_CONCEPT.fractions.assessment.find((item) => item.diagram);
  ok(Boolean(interactionItem) && isGradable(interactionItem), "a diagram item is gradable on the raw server lesson");
  const gapLesson = Object.values(AUTHORED_BY_CONCEPT).find((lesson) => lesson.assessment.some((item) => item.gaps));
  ok(Boolean(gapLesson) && gradableAssessmentItems(gapLesson).length > 0, "a gap-fill item is gradable on the raw server lesson");
}

console.log("\n▸ The route states its own limits rather than inventing literacy content");
{
  const limits = BEGINNER_PATHWAY.notYetTaught.join(" ").toLowerCase();
  ok(limits.includes("reading and writing"), "the route names the missing literacy strand");
  ok(limits.includes("counting"), "the route names the gap below place value");
  ok(limits.includes("translated") && limits.includes("machine drafts") && limits.includes("no teacher has reviewed"),
    "the route says which lesson languages exist and that no teacher has reviewed the translations");
  ok(limits.includes("11 other languages") && limits.includes("recorded lesson audio") && limits.includes("screen only") &&
     limits.includes("amharic") && limits.includes("indonesian") && limits.includes("vietnamese"),
    "the route names the translated languages, recorded audio and the three screen-only languages");
  ok(!limits.includes("english-only") && !limits.includes("lessons are written in english"),
    "the route no longer claims the lessons are English-only");
  ok(limits.includes("reviewed") || limits.includes("tested"), "the route does not imply educator or learner validation");
  const literacy = CONCEPTS.filter((c) => /\b(reading|literacy|phonics|comprehension|writing)\b/i.test(`${c.id} ${c.title}`));
  ok(literacy.length === 0, "the genome still holds no lesson the route could mistake for literacy");
  const page = text("app/start/page.tsx");
  ok(page.includes("BEGINNER_PATHWAY.notYetTaught.map"), "the start page renders the limits from the same data the gate checks");
  ok(page.includes("Start from the beginning"), "the start page names itself plainly");
  const cta = text("components/start-route-cta.tsx");
  const startFlow = text("components/start-level.tsx");
  ok(page.includes("<StartLevelFlow") && startFlow.includes("<StartRouteCta") &&
    cta.includes("publicRouteState") && cta.includes("route?.next"),
    "the primary /start action resumes at the first lesson that is not ready, not always step 1");
}

console.log("\n▸ The start step asks level first, offers one optional course question, and remembers it on this device");
{
  const ids = START_BANDS.map((band) => band.id);
  ok(["primary", "lower", "gcse", "alevel", "browse"].every((id) => ids.includes(id)),
    "the first step offers Year 1–6, Year 7–9, GCSE, A-level and other / just browsing");
  ok(START_BANDS.find((band) => band.id === "gcse")?.stage === 2 &&
    START_BANDS.find((band) => band.id === "alevel")?.stage === 3,
    "GCSE and A-level use the stage the lessons already carry, not a new scale");
  ok(START_COURSES.some((course) => course.id === "uk-gcse") &&
    START_COURSES.some((course) => course.id === "uk-alevel") &&
    START_COURSES.some((course) => course.id === "ng-waec") &&
    START_COURSES.some((course) => course.id === "ke-kcse") &&
    START_COURSES.some((course) => course.id === "in-cbse") &&
    START_COURSES.some((course) => course.id === "za-nsc") &&
    START_COURSES.some((course) => course.id === START_COURSE_SKIP),
    "the optional question lists the existing exams and has not sure / skip");

  class MemoryStore {
    constructor() { this.map = new Map(); }
    getItem(key) { return this.map.has(key) ? this.map.get(key) : null; }
    setItem(key, value) { this.map.set(key, String(value)); }
    removeItem(key) { this.map.delete(key); }
  }
  const store = new MemoryStore();
  const answer = { version: 1, band: "gcse", course: "uk-gcse" };
  ok(saveStartAnswer(answer, store) && readStartAnswer(store)?.band === "gcse" && readStartAnswer(store)?.course === "uk-gcse",
    "the year and course answer round-trips through the device store");
  ok(startAnswerLabel(answer) === "GCSE" && startAnswerStage(answer) === 2,
    "a GCSE answer shows 'Starting at GCSE' and starts at stage 2");
  const skippedCourse = { version: 1, band: "gcse", course: START_COURSE_SKIP };
  ok(saveStartAnswer(skippedCourse, store) && readStartAnswer(store)?.band === "gcse",
    "choosing not sure / skip keeps the year answer");
  ok(startAnswerLabel({ version: 1, band: "browse", course: START_COURSE_SKIP }) === "just browsing",
    "just browsing names itself plainly");
  ok(readStartAnswer(null) === null && parseStartAnswer("{not json") === null &&
    parseStartAnswer('{"version":2,"band":"gcse","course":"uk-gcse"}') === null &&
    sanitizeStartAnswer({ version: 1, band: "gcse", course: "made-up" }) === null,
    "a missing, corrupt, unknown-version or unknown-course answer is refused rather than reused");
  ok(clearStartAnswer(store) && readStartAnswer(store) === null && store.map.has(START_LEVEL_KEY) === false,
    "skip / clear removes the remembered answer without touching lesson progress");

  const primary = levelRouteForBand(START_BANDS.find((band) => band.id === "primary"));
  const gcse = levelRouteForBand(START_BANDS.find((band) => band.id === "gcse"));
  const alevel = levelRouteForBand(START_BANDS.find((band) => band.id === "alevel"));
  ok(gcse.rows.length > 0 && gcse.rows[0].conceptId !== "place-value",
    `a GCSE route starts at a GCSE-stage lesson (${gcse.rows[0]?.conceptId}), not place value`);
  ok(alevel.rows.length > 0 && alevel.rows[0].conceptId !== gcse.rows[0].conceptId,
    `an A-level route starts at a different, higher-stage lesson (${alevel.rows[0]?.conceptId})`);
  ok(primary.notes.some((note) => /no lesson at Year 1–6 level yet.*Nearest level: Core/i.test(note)),
    "a subject with no lesson at the chosen level says so and names the nearest level");
  ok([...primary.rows, ...gcse.rows, ...alevel.rows].every((row) => row.assessmentItems.length > 0),
    "every level-route step carries a real marked assessment");
  const startFlow = text("components/start-level.tsx");
  ok(startFlow.includes("readStartAnswer") && startFlow.includes("saveStartAnswer") &&
    startFlow.includes("clearStartAnswer") && startFlow.includes("Starting at") &&
    startFlow.includes("Skip — show the original route") && startFlow.includes("START_COURSES"),
    "the start step remembers the answer, shows the change line and keeps Skip available");
}

console.log("\n▸ The public hub offers the route and a device-local resume");
{
  const hub = text("app/concepts/page.tsx");
  ok(hub.includes('href="/start"'), "the hub has a prominent route link");
  ok(hub.includes("<ResumeLearning"), "the hub renders the device-local resume strip");
  ok(hub.includes("BEGINNER_PATHWAY"), "the resume strip is built from the checked pathway");
  ok(text("app/sitemap.ts").includes('path: "/start"'), "the route is in the sitemap");
  const home = text("app/page.tsx");
  const landing = text("components/landing.tsx");
  ok(home.includes("resumeSteps") && landing.includes("<DeviceResumeLink") && landing.includes('href="/start"'),
    "the home page's primary learner action is the public route and it reads the same device resume");
  ok(landing.includes('appState?.stage === "home"'),
    "an unplaced guest is not sent to onboarding by the resume branch");
}

console.log("\n▸ Public assessments are actually marked, not reveal-only");
{
  const lesson = text("app/concepts/[concept]/page.tsx");
  const assessment = text("components/authored-assessment.tsx");
  const reading = text("components/authored-lesson.tsx");
  ok(lesson.includes("anonymous"), "the public lesson passes the anonymous-marking flag");
  ok(reading.includes("anonymous") && reading.includes("<AssessmentBlock"), "the lesson renderer forwards it to the assessment");
  ok(assessment.includes("ensureAnonProfile"), "the assessment creates the same lazy anonymous profile the practice wedge uses");
  ok(assessment.includes("api.lessonCheck"), "a public answer goes through the existing server marking engine");
  ok(assessment.includes("{canMark &&"), "the check control is rendered for an anonymous learner");
  ok(assessment.includes("{!canMark && <SelfCheck"), "the model answer is withheld while the item is markable");
  ok(assessment.includes("Try another marked question"), "a marked retry is offered as a fresh item");
  // A STORED MARK IS NOT A LOST ONE. The account offer belongs before the mark;
  // beside it the page must say where the mark is and ask for nothing, because
  // the verdict only exists after the server wrote the answer.
  ok(storedRecordNote("guest") === "Saved in this device's private record.",
    "the anonymous result says the mark is kept, rather than asking for an account to keep it");
  ok(!/account/i.test(storedRecordNote("guest") ?? ""),
    "the sentence beside a stored guest mark does not ask for an account");
  ok(storedRecordNote("ready") === null && storedRecordNote("setup") === null && storedRecordNote("course") === null,
    "only a guest gets the note: every other state already links to its own record");
  ok(assessment.includes("storedRecordNote(viewerKind)") && assessment.includes("{storedNote}"),
    "the assessment renders the one note the table owns, not a second copy of the words");
  ok(assessment.includes("useProfile") && assessment.includes("viewer?.profile?.id"),
    "a signed-in visitor's public answer is recorded on their account, not a second anonymous profile");
  ok(assessment.includes("waitingForAccount") && assessment.includes("!accountReady"),
    "marking waits for both the profile and the session probe instead of guessing while either loads");
  ok(assessment.includes("publicViewerKind") && assessment.includes("publicRecordAction") && assessment.includes("recordAction"),
    "one predicate decides the viewer and one table decides the record action");
  ok(!assessment.includes("needsSetup") && !assessment.includes("needsCourse"),
    "the assessment no longer forwards separate setup/course booleans that can disagree with the action");
  // A named device profile is still a guest. Reading the handle let a learner
  // who had chosen a name and a course look signed in, so the page claimed
  // work was on an account and linked to /progress (which redirects a guest to
  // course setup). The three public surfaces must agree with the session.
  for (const file of [
    "components/public-lesson-progress.tsx",
    "components/public-lesson-account-cta.tsx",
  ]) {
    const src = text(file);
    ok(src.includes("publicViewerKind") && !src.includes('handle !== "anon"'),
      `${file} derives the viewer from one predicate, so a named guest is not told their work is on an account`);
  }
  const cta = text("components/public-lesson-account-cta.tsx");
  ok(cta.includes("publicViewerKind") && cta.includes("publicRecordAction"),
    "the saved-record header renders the same action table as the assessment link");

  const raw = AUTHORED_BY_CONCEPT["place-value"];
  const rawKeyed = raw.assessment.find((item) => item.check?.accepted?.length);
  const view = clientAssessmentView(raw);
  const keyed = view.assessment.find((item) => item.id === rawKeyed?.id);
  ok(Boolean(rawKeyed) && Boolean(keyed) && keyed.markable === true && !("check" in keyed),
    "a marked short answer still renders as marked after its key leaves the payload");
  ok(keyed?.modelAnswer === "" && keyed?.marking?.length === 0,
    "the server-held model answer and criteria do not cross to the browser with the item");
  const futureRaw = { ...raw, assessment: raw.assessment.map((item) =>
    item.id === rawKeyed?.id ? { ...item, futureAnswerField: "SECRET" } : item) };
  const futureView = clientAssessmentView(futureRaw).assessment.find((item) => item.id === rawKeyed?.id);
  ok(futureView && !("futureAnswerField" in futureView),
    "a new answer-bearing field is withheld by the client allowlist even before anyone remembers to strip it");
  const constructed = view.assessment.find((item) => item.kind === "constructed-response");
  ok(Boolean(constructed?.modelAnswer), "a self-marked constructed response keeps the criteria the learner needs");

  const structuredRaw = Object.values(AUTHORED_BY_CONCEPT)
    .find((lesson) => lesson.assessment.some((item) => item.structured?.parts.length));
  const structuredView = structuredRaw ? clientAssessmentView(structuredRaw) : null;
  const parts = structuredView?.assessment.flatMap((item) => item.structured?.parts ?? []) ?? [];
  ok(parts.length > 0 && parts.every((part) =>
    part.answer === undefined &&
    (part.accepted?.length ?? 0) === 0 &&
    part.tolerance === undefined &&
    (part.method?.accept.length ?? 0) === 0 &&
    (part.graph?.m ?? 0) === 0 &&
    (part.plot?.points.length ?? 0) === 0 &&
    (part.algebra?.accepted.length ?? 0) === 0 &&
    part.explanation === ""
  ), "structured parts keep their prompts and marks but none of their keys");

  const allViews = Object.values(AUTHORED_BY_CONCEPT).map(clientAssessmentView);
  ok(allViews.every((lesson) => lesson.assessment.every((item) =>
    !item.markable || (!("check" in item) && item.modelAnswer === "" && item.marking.length === 0)
  )), "no marked item in any public lesson carries a key or model answer in its client view");
  const codeLesson = text("lib/lessons/authored/computing-what-is-code.ts");
  ok(codeLesson.includes("for n in range(2, 11, 2)") && codeLesson.includes("the total includes 10"),
    "the public code lab starter actually satisfies its own inclusive-range check, so its first run does not fail a correct program");
  ok(allViews.every((lesson) => lesson.assessment.every((item) =>
    !item.gaps || item.gaps.gaps.every((gap) => gap.accepted.length === 0)
  )), "gap-fill keys are stripped before serialisation");
  ok(allViews.every((lesson) => lesson.assessment.every((item) =>
    !item.ordering || item.ordering.correctOrder.length === 0
  )), "ordering keys are stripped before serialisation");
  ok(allViews.every((lesson) => lesson.assessment.every((item) =>
    !item.matching || Object.keys(item.matching.pairs).length === 0
  )), "matching keys are stripped before serialisation");
  ok(allViews.every((lesson) => lesson.assessment.every((item) =>
    !item.diagram || item.diagram.labels.every((label) => label.targetId === "")
  )), "diagram keys are stripped before serialisation");
}

console.log("\n▸ The record link names the step the route guard will accept");
{
  // THE FIVE STATES, ASSERTED AS OUTPUT rather than as strings in a component.
  // The previous gate would pass if the booleans were inverted; this cannot.
  const complete = {
    profile: {
      handle: "viewer", subjects: ["maths"], country: "GB", grade: "Year 10", onboardedAt: 1,
      subjectCourses: { maths: { spec: "uk-gcse", specLevel: "foundation" } },
    },
    progress: {}, diagnostics: {}, secret: "s",
  };
  ok(courseIsReady(complete), "the complete-course fixture is actually a complete course");
  const at = (over = {}) => publicViewerKind({ accountReady: true, account: { role: "student" }, profile: complete, ...over });
  ok(at() === "ready", "an account with a complete course is offered its record");
  ok(at({ accountReady: false }) === "checking", "nothing is claimed while the session probe is still answering");
  ok(at({ account: null }) === "guest", "a device profile with no account is a guest, not a signed-in learner");
  ok(at({ profile: null }) === "checking", "an account whose profile has not arrived is not classified as setup");
  ok(at({ profile: { ...complete, profile: { ...complete.profile, onboardedAt: undefined } } }) === "setup",
    "an account that has not finished onboarding is sent to setup, not to evidence the guard refuses");
  const noCourse = { ...complete, profile: { ...complete.profile, subjects: [], subjectCourses: {} } };
  ok(at({ profile: noCourse }) === "course", "a student with no course is sent to course setup");
  ok(at({ account: { role: "teacher" }, profile: noCourse }) === "ready",
    "a teacher without a learner course can already open /progress, so is offered the record");
  ok(at({ account: { role: "org" }, profile: noCourse }) === "ready",
    "a school account gets the same exempt /progress door as a teacher");

  // THE ACTION, not just the state: route and words change together.
  const action = (kind) => publicRecordAction(kind);
  ok(action("checking") === null, "no link is offered while the identity is still being checked");
  ok(action("guest")?.href === "/onboarding" && /Create an account/.test(action("guest")?.label ?? ""),
    "a guest is offered an account at onboarding");
  ok(action("setup")?.href === "/onboarding?return=/progress" && /Finish setting up/.test(action("setup")?.label ?? ""),
    "an incomplete account is offered the setup screen and returned to its record");
  ok(action("course")?.href === "/curriculum?return=/progress" && /Choose a course/.test(action("course")?.label ?? ""),
    "a course-less student is offered course selection and returned to the record");
  ok(action("ready")?.href === "/progress" && /See it in My Evidence/.test(action("ready")?.label ?? ""),
    "a ready account is offered the record itself");
  ok(action("guest")?.ctaLabel === "Save marked work in an account" && action("ready")?.ctaLabel === "See your saved record",
    "the header uses the short labels from the same action table");
}

console.log("\n▸ Device progress is defensive and does not invent a sync");
{
  class MemoryStore {
    constructor() { this.map = new Map(); }
    getItem(key) { return this.map.has(key) ? this.map.get(key) : null; }
    setItem(key, value) { this.map.set(key, String(value)); }
    removeItem(key) { this.map.delete(key); }
  }
  const store = new MemoryStore();
  const empty = readPublicProgress(store, 1000);
  ok(empty.status === "empty" && Object.keys(empty.progress.lessons).length === 0, "an empty store is empty, not an error");
  const visit = recordPublicLessonVisit("place-value", 2000, store);
  ok(visit.status === "ok" && visit.progress.lessons["place-value"].visitedAt === 2000, "opening a lesson records a visit");
  ok(visit.progress.lessons["place-value"].completedAt === null, "opening a lesson does NOT mark it complete");
  const marked = markPublicLessonComplete("place-value", 3000, store);
  ok(marked.progress.lessons["place-value"].completedAt === 3000, "the learner's checkpoint is stored separately from the visit");
  const readingRouteSteps = BEGINNER_PATHWAY.steps.slice(0, 2).map((step) => ({ ...step, assessmentItems: [] }));
  const readingRoute = publicRouteState(marked.progress, readingRouteSteps);
  ok(readingRoute.last === "place-value" && readingRoute.done === 1 &&
    readingRoute.next?.conceptId === BEGINNER_PATHWAY.steps[1].conceptId,
    "one readiness-aware helper gives every resume surface the same last, next and count");
  const offRouteStore = new MemoryStore();
  const offRouteVisit = recordPublicLessonVisit("photosynthesis", 3500, offRouteStore);
  const offRouteResume = publicRouteState(offRouteVisit.progress, readingRouteSteps);
  ok(offRouteResume.last === "photosynthesis" && offRouteResume.next?.conceptId === BEGINNER_PATHWAY.steps[0].conceptId,
    "a lesson browsed outside the route can be reopened without moving the route's own next step");
  const cleared = clearPublicLessonComplete("place-value", 4000, store);
  ok(cleared.progress.lessons["place-value"].completedAt === null, "a checkpoint can be cleared without deleting the visit");

  store.setItem(PUBLIC_PROGRESS_KEY, "{not json");
  const corrupt = readPublicProgress(store, 5000);
  ok(corrupt.status === "corrupt" && Object.keys(corrupt.progress.lessons).length === 0, "corrupt JSON reports corrupt and renders no invented history");
  ok(store.getItem(PUBLIC_PROGRESS_KEY) === "{not json", "reading a corrupt value does not overwrite it");
  ok(readPublicProgress(null, 5000).status === "unavailable", "blocked storage is reported, not silently treated as empty");
  const routeUi = text("components/beginner-path.tsx");
  const homeResume = text("components/device-resume-link.tsx");
  ok(routeUi.includes("corrupt") && homeResume.includes("corrupt"),
    "both the route and the home resume say a damaged record is damaged, not empty");

  ok(sanitizePublicProgress({ version: 2, lessons: {}, updatedAt: 1, lastConceptId: null }) === null,
    "an unknown version is refused rather than reinterpreted");
  ok(sanitizePublicProgress(JSON.parse('{"version":1,"updatedAt":1,"lessons":{"__proto__":{"visitedAt":2},"ok-id":{"visitedAt":2}},"lastConceptId":"ok-id"}'))?.progress.lessons["ok-id"] !== undefined,
    "a prototype-shaped key is dropped while a valid lesson survives");
  ok(sanitizePublicProgress({ version: 1, updatedAt: 1, lessons: { "../etc": { visitedAt: 2 } }, lastConceptId: null }) === null,
    "an invalid concept id cannot enter the record");
  ok(sanitizePublicProgress({ version: 1, updatedAt: 1, lessons: { ok: { visitedAt: 999999999999999999999 } }, lastConceptId: null }) === null,
    "an out-of-range timestamp is corrupt, not rendered as a date");
  ok(sanitizePublicProgress({ version: 1, updatedAt: 1, lessons: { ok: { visitedAt: 2, completedAt: 1 } }, lastConceptId: "ok" })?.progress.lessons.ok.completedAt === null,
    "a completion before the visit is dropped, not trusted");
  ok(resetPublicProgress(store) && store.getItem(PUBLIC_PROGRESS_KEY) === null, "reset removes the device record");
  ok(emptyPublicProgress(1).version === 1, "the versioned record starts at version 1");
}

console.log("\n▸ A failing marked check closes the next idea instead of advancing");
{
  // THE DEFECT THIS PINS: the route advanced on a reading checkbox, so a
  // learner who got half the marked questions wrong was still handed the next
  // topic. Readiness is now derived from the marked assessment, not from time
  // spent or a page being marked read.
  class MemoryStore {
    constructor() { this.map = new Map(); }
    getItem(key) { return this.map.has(key) ? this.map.get(key) : null; }
    setItem(key, value) { this.map.set(key, String(value)); }
    removeItem(key) { this.map.delete(key); }
  }
  const store = new MemoryStore();
  recordPublicLessonVisit("fractions", 1000, store);
  const itemIds = [{ id: "fractions-check-1", marks: 1 }, { id: "fractions-check-2", marks: 1 }];
  const fresh = publicAssessmentSummary(readPublicProgress(store, 1001).progress.lessons.fractions, itemIds);
  ok(fresh.status === "not-started" && !fresh.ready, "a lesson with no marked attempt is not ready, even after it is opened");
  recordPublicAssessment("fractions", "fractions-check-1", 1, 1, 2000, store);
  const half = publicAssessmentSummary(readPublicProgress(store, 2001).progress.lessons.fractions, itemIds);
  ok(half.status === "incomplete" && !half.ready && half.attempted === 1,
    "one correct answer out of two marked items is not a completed check");
  recordPublicAssessment("fractions", "fractions-check-2", 0, 1, 3000, store);
  const failedRead = readPublicProgress(store, 3001);
  const failed = publicAssessmentSummary(failedRead.progress.lessons.fractions, itemIds);
  ok(failed.status === "review" && !failed.ready && failed.awarded === 1 && failed.marks === 2,
    "two marked items with one wrong is below the review threshold and closes the next idea");
  ok(Math.abs(failed.score - 0.5) < 1e-9 && PUBLIC_REVIEW_THRESHOLD === 0.7,
    "the threshold is an explicit proportion, not a hidden pass mark");
  recordPublicAssessment("fractions", "fractions-check-1", 1, 1, 4000, store);
  recordPublicAssessment("fractions", "fractions-check-2", 1, 1, 4001, store);
  const passed = publicAssessmentSummary(readPublicProgress(store, 4002).progress.lessons.fractions, itemIds);
  ok(passed.status === "ready" && passed.ready && passed.awarded === 2 && passed.marks === 2,
    "re-answering both marked items correctly opens the next idea");
  const reMarked = publicAssessmentSummary(readPublicProgress(store, 4002).progress.lessons.fractions, [
    { id: "fractions-check-1", marks: 1 },
    { id: "fractions-check-2", marks: 4 },
  ]);
  ok(reMarked.status === "review" && reMarked.marks === 5 && reMarked.awarded === 2 && !reMarked.ready,
    "raising an item's marks raises the denominator; a stale 1/1 cannot remain 100%");
  const stale = publicAssessmentSummary(readPublicProgress(store, 4002).progress.lessons.fractions, [
    { id: "fractions-check-1", marks: 1 },
    { id: "renamed-item", marks: 1 },
  ]);
  ok(stale.status === "incomplete" && stale.attempted === 1 && !stale.ready,
    "a renamed or removed item cannot satisfy the count; only the lesson's current IDs count");
  const twoStepRoute = [
    { conceptId: "fractions", assessmentItems: itemIds },
    { conceptId: "addition", assessmentItems: [{ id: "addition-check-1", marks: 1 }] },
  ];
  const afterPass = publicRouteState(readPublicProgress(store, 4002).progress, twoStepRoute);
  const afterFail = publicRouteState(failedRead.progress, twoStepRoute);
  ok(afterPass.done === 1 && afterPass.next?.conceptId === "addition",
    "a passed marked check advances the shared route state");
  ok(afterFail.done === 0 && afterFail.next?.conceptId === "fractions",
    "a failed marked check keeps the route's next step on the same lesson");
  const repaired = recordPublicAssessment("fractions", "fractions-check-2", 99, 1, 5000, store);
  const capped = publicAssessmentSummary(repaired.progress.lessons.fractions, itemIds);
  ok(capped.awarded === 2 && capped.marks === 2, "an award above the item's marks is clamped, not trusted");
  const markedRead = markPublicLessonComplete("fractions", 5200, store);
  ok(markedRead.progress.lessons.fractions.assessment?.items["fractions-check-1"] !== undefined &&
    publicAssessmentSummary(markedRead.progress.lessons.fractions, itemIds).ready,
    "marking a lesson read preserves its marked-check summary");
  const revisited = recordPublicLessonVisit("fractions", 5201, store);
  ok(revisited.progress.lessons.fractions.assessment?.items["fractions-check-2"] !== undefined,
    "reopening a lesson preserves its marked-check summary");

  const readingOnly = new MemoryStore();
  recordPublicLessonVisit("place-value", 6000, readingOnly);
  markPublicLessonComplete("place-value", 6001, readingOnly);
  const fallbackMarked = publicAssessmentSummary(readPublicProgress(readingOnly, 6002).progress.lessons["place-value"], []);
  ok(fallbackMarked.status === "no-assessment" && fallbackMarked.ready,
    "a lesson with no marked assessment falls back to its reading checkpoint, explicitly labelled");
  const fallbackUnread = publicAssessmentSummary(readPublicProgress(readingOnly, 6002).progress.lessons["place-value"], []);
  const other = publicAssessmentSummary(undefined, []);
  ok(other.status === "no-assessment" && !other.ready && fallbackUnread.ready,
    "an untouched reading-only lesson is not ready merely because another lesson was read");

  const corruptStore = new MemoryStore();
  corruptStore.setItem(PUBLIC_PROGRESS_KEY, "{not json");
  recordPublicAssessment("fractions", "fractions-check-1", 1, 1, 7000, corruptStore);
  ok(corruptStore.getItem(PUBLIC_PROGRESS_KEY) === "{not json",
    "a verdict never overwrites a corrupt device record");
  const malformed = sanitizePublicProgress({
    version: 1, updatedAt: 1, lastConceptId: "ok",
    lessons: { ok: { visitedAt: 1, completedAt: null, assessment: { items: { bad: { awarded: 2, marks: 1, at: 2 } }, updatedAt: 2 } } },
  });
  ok(malformed !== null && malformed.progress.lessons.ok.assessment === undefined && malformed.repaired,
    "an award above its marks drops the assessment summary rather than trusting it");
  const optional = sanitizePublicProgress({ version: 1, updatedAt: 1, lastConceptId: "ok", lessons: { ok: { visitedAt: 1, completedAt: null } } });
  ok(optional !== null && optional.progress.lessons.ok.assessment === undefined,
    "a record written before assessment summaries existed still loads");

  const lessonPage = text("app/concepts/[concept]/page.tsx");
  const progressCard = text("components/public-lesson-progress.tsx");
  const route = text("components/beginner-path.tsx");
  const assessment = text("components/authored-assessment.tsx");
  ok(lessonPage.includes("assessmentItems={assessmentItems}") &&
    lessonPage.includes("gradableAssessmentRefs(lesson)"),
    "the public page uses the one shared definition of a marked item");
  ok(lessonPage.includes("Back to the marked check") && !lessonPage.includes("Next: {path.next.title}"),
    "the bottom navigation no longer carries an ungated second Next link");
  ok(progressCard.includes("next step stays closed") && progressCard.includes("PUBLIC_REVIEW_THRESHOLD") &&
    progressCard.includes("!ready && hasAssessment"),
    "the progress card states the threshold and withholds the next link until it is met");
  ok(route.includes("publicAssessmentSummary") && route.includes("assessment passed") &&
    !route.includes("publicResume"),
    "the beginner route computes readiness from the marked assessment, not its old reading helper");
  ok(assessment.includes("recordPublicAssessment") && assessment.includes("r.awarded ?? (r.correct ? marks : 0)"),
    "a server-marked verdict is what the local readiness record stores");
  ok((assessment.match(/Try this item again/g) ?? []).length >= 3 && assessment.includes("clearStoredAttempt"),
    "every assessment control can be retried visibly, and the retry clears the cached settled verdict");
  ok(assessment.includes("!verdict.correct") && assessment.includes("verdict.awarded !== verdict.marks") &&
    assessment.includes("awarded !== marks"),
    "retry is offered only when the item is not already at full marks, so a correct result cannot be overwritten");
  ok((assessment.match(/restoreLocalMark\(/g) ?? []).length >= 4 &&
    assessment.includes("if (read.progress.lessons[conceptId]?.assessment?.items[itemId]) return;"),
    "a cached verdict from an older build backfills its missing local mark, but never overwrites a newer one");
  /* THE FIRST SCREEN IS FOR A LEARNER, AND THIS IS THE ASSERTION THAT KEEPS IT
     SO. The old check looked for the literal method words ("Open the guided
     walkthrough…", "faded guidance") because that sentence was the proof the
     route offered more than prose. It was also a 130-word paragraph of jargon
     above the lesson — the audit read it with a 14-year-old's English in mind and
     could not. So the check now asks the two things that matter: the page SENDS
     the visitor to the walkthrough first, and it does NOT open with the method
     words. Both can fail, and the negative one is what stops the jargon coming
     back. */
  ok(lessonPage.includes("Start the walkthrough") &&
    lessonPage.includes("The walkthrough, the flashcards and the quick check come first"),
    "the route sends a learner to the walkthrough, the flashcards and the check before the prose");
  ok(!/faded guidance|misconception contrast|retrieval prompts|deterministic key|constructed response|validated mastery score/.test(lessonPage),
    "the first screen names no method jargon a weak reader could not follow");
  const module = text("lib/public-progress.ts");
  ok(module.includes("PUBLIC_PROGRESS_EVENT") && progressCard.includes("addEventListener(PUBLIC_PROGRESS_EVENT"),
    "the gate updates when the assessment writes without a reload");
  ok(module.includes("A corrupt record is never overwritten by a verdict"),
    "the corruption guard is documented beside the write it protects");
}

console.log("\n▸ The code runner keeps its isolation contract");
{
  const runner = withoutComments(text("public/code-runner.html"));
  const runnerJs = withoutComments(text("public/code-runner.js"));
  const lab = withoutComments(text("components/code-lab.tsx"));
  const config = withoutComments(text("next.config.mjs"));
  ok(lab.includes('sandbox="allow-scripts"'), "the component applies allow-scripts to the frame");
  ok(!lab.includes("allow-same-origin") && !runner.includes("allow-same-origin"), "neither the frame nor its document opts into same-origin (the origin stays opaque)");
  ok(lab.includes('event.origin !== "null"'), "the parent rejects messages that do not come from an opaque-origin frame");
  ok(lab.includes("event.source !== frame.current?.contentWindow"), "the parent checks the message source window");
  ok(lab.includes('referrerPolicy="no-referrer"'), "the frame sends no referrer to the runner or its CDN");
  ok(!runner.includes("<script>") && runner.includes('src="/code-runner.js"'), "the framed document has no inline script");
  ok(runnerJs.includes("window.parent !== window") && runnerJs.includes('String(origin) === "null"'),
    "the public runner is inert when opened top-level and only accepts runs inside an opaque frame");
  ok(runnerJs.includes("event.source !== parent"), "the runner accepts run messages only from its parent lesson");
  ok(runnerJs.includes('data.type === "ping"') && lab.includes('postMessage({ type: "ping"') && lab.includes("onLoad={"),
    "a recreated runner is greeted on load instead of racing its one ready message");
  ok(runnerJs.includes("MAX_OUTPUT") && runnerJs.includes("MAX_CODE"), "runaway output and oversized code are bounded");
  ok(!/document\.cookie|localStorage|sessionStorage|parent\.document/.test(runnerJs), "the runner never touches cookies, storage or the parent DOM");
  ok(runnerJs.includes("cdn.jsdelivr.net/pyodide") && !runner.includes("cdn.jsdelivr.net/pyodide"),
    "the runtime loader is created only after the embedded check, not fetched by a direct visit");
  ok(config.includes('source: "/code-runner.html"'), "the framing exception is scoped to the runner document");
  ok(config.includes("frame-ancestors 'none'"), "every other route retains deny-framing");
  ok(config.includes("connect-src https://cdn.jsdelivr.net"), "the runner's CSP restricts network to the pinned Pyodide CDN");
  ok(config.includes("default-src 'none'") && config.includes("form-action 'none'") && config.includes("object-src 'none'"),
    "the runner's CSP denies everything not explicitly allowed");
  ok(config.includes("frame-ancestors 'self'"), "the runner itself may only be framed by this origin");
  ok(!config.includes("frame-ancestors *") && !config.includes("X-Frame-Options\", value: \"ALLOWALL\""),
    "the global framing policy was not weakened to make the lab work");
}

console.log("\n▸ Language and read-aloud do not overclaim");
{
  const lesson = text("app/concepts/[concept]/page.tsx");
  const speak = text("components/speak-button.tsx");
  ok(lesson.includes("lang={lessonLang}") && lesson.includes('dir={lessonLang === "ar" ? "rtl" : "ltr"}'), "the English lesson declares its own language and direction, and Arabic switches it to right to left");
  ok((lesson.match(/SpeakButton/g) ?? []).length >= 1 && lesson.includes('lang="en"'), "read-aloud is given the lesson's language, not the interface language");
  ok(lesson.includes("The teaching text on this page is in English, and the read-aloud voice speaks English") &&
     lesson.includes("Full lesson text is also translated into 11 languages") &&
     lesson.includes("no teacher has reviewed them") && lesson.includes("read on screen only"),
    "the English lesson page says this page is in English and names the translated, audio and screen-only languages");
  ok(!lesson.includes("Audio pelajaran ini direkam") && !lesson.includes("Âm thanh bài học được tạo") &&
     !lesson.includes("የአማርኛ የድምጽ ፍሬሞች አሉ"),
    "the screen-only draft lessons do not claim recorded audio exists");
  ok(speak.includes("data-speech-fallback") && speak.includes("not available for this text") && speak.includes("hasVoiceFor"),
    "a missing speech engine or a missing voice for the lesson's language has a visible fallback");
}

console.log(`\npublic learning: ${passed} passed, ${failed} failed`);
if (failed) {
  console.error("public learning: a route, marking, storage or isolation claim did not hold");
  process.exit(1);
}
console.log("✓ the beginner route is real, anonymous marking is wired, device progress is defensive, and the runner keeps its opaque-frame contract.");
