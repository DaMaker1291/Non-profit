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
const { CONCEPTS } = require("../.verify/genome.js");
const { AUTHORED_BY_CONCEPT } = require("../.verify/lessons/authored/index.js");
const { clientAssessmentView } = require("../.verify/lesson-assessment.js");
const { publicViewerKind, publicRecordAction, courseIsReady } = require("../.verify/app-state.js");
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
  completedInPath,
  publicResume,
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
}

console.log("\n▸ The route states its own limits rather than inventing literacy content");
{
  const limits = BEGINNER_PATHWAY.notYetTaught.join(" ").toLowerCase();
  ok(limits.includes("reading and writing"), "the route names the missing literacy strand");
  ok(limits.includes("counting"), "the route names the gap below place value");
  ok(limits.includes("translated"), "the route says the lessons are English-only");
  ok(limits.includes("reviewed") || limits.includes("tested"), "the route does not imply educator or learner validation");
  const literacy = CONCEPTS.filter((c) => /\b(reading|literacy|phonics|comprehension|writing)\b/i.test(`${c.id} ${c.title}`));
  ok(literacy.length === 0, "the genome still holds no lesson the route could mistake for literacy");
  const page = text("app/start/page.tsx");
  ok(page.includes("BEGINNER_PATHWAY.notYetTaught.map"), "the start page renders the limits from the same data the gate checks");
  ok(page.includes("Start from the beginning"), "the start page names itself plainly");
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
  ok(publicRecordAction("guest")?.label.includes("Create an account to keep this record"),
    "the anonymous result says how to preserve it");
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
  ok(completedInPath(marked.progress, BEGINNER_PATHWAY.steps).join(",") === "place-value", "completedInPath reads the route, not a second list");
  const resume = publicResume(marked.progress, BEGINNER_PATHWAY.steps);
  ok(resume.last === "place-value" && resume.done === 1 && resume.next?.conceptId === BEGINNER_PATHWAY.steps[1].conceptId,
    "one helper gives every resume surface the same last, next and count");
  const offRouteStore = new MemoryStore();
  const offRouteVisit = recordPublicLessonVisit("photosynthesis", 3500, offRouteStore);
  const offRouteResume = publicResume(offRouteVisit.progress, BEGINNER_PATHWAY.steps);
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
  ok(lesson.includes('lang="en"') && lesson.includes('dir="ltr"'), "the English lesson declares its own language and direction");
  ok((lesson.match(/SpeakButton/g) ?? []).length >= 1 && lesson.includes('lang="en"'), "read-aloud is given the lesson's language, not the interface language");
  ok(lesson.includes("speaks English") && lesson.includes("not translated"), "the page says the teaching and the voice are English");
  ok(speak.includes("data-speech-fallback") && speak.includes("not available for this text") && speak.includes("hasVoiceFor"),
    "a missing speech engine or a missing voice for the lesson's language has a visible fallback");
}

console.log(`\npublic learning: ${passed} passed, ${failed} failed`);
if (failed) {
  console.error("public learning: a route, marking, storage or isolation claim did not hold");
  process.exit(1);
}
console.log("✓ the beginner route is real, anonymous marking is wired, device progress is defensive, and the runner keeps its opaque-frame contract.");
