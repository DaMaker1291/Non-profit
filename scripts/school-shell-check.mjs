#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE SCHOOL SHELL, CHECKED WITHOUT A BROWSER.
//
// This is the cheap gate that runs before the browser walk. It checks the
// contract that makes the shell maintainable:
//   · the home page and the one-line lesson index exist and agree;
//   · the manifest is installable and its icons are real local PNGs;
//   · one root worker caches the shell and every indexed lesson;
//   · the worker is cache-first, versioned, and does not skipWaiting on update;
//   · no shell file names a lesson, so adding a lesson is data plus one line;
//   · no outside origin, font, icon library or analytics is referenced;
//   · the first-visit transfer is under 400 KB at gzip sizes.
//
// It does not replace the browser walk. It cannot prove offline behaviour.
//
//   node scripts/school-shell-check.mjs
// ─────────────────────────────────────────────────────────────────────────────
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import vm from "node:vm";
import { buildTeacherData, teacherDataText } from "./school-teacher-data.mjs";
import { buildEnglishPack, englishPackText } from "./school-content.mjs";

const ROOT = "public/school";
const read = (file) => fs.readFileSync(file, "utf8");
const exists = (file) => fs.existsSync(file);
let passed = 0;
let failed = 0;
const check = (condition, message) => {
  if (condition) { passed++; console.log(`   ✓ ${message}`); }
  else { failed++; console.log(`   ✗ FAIL: ${message}`); }
};
const section = (name) => console.log(`\n▸ ${name}`);

const index = JSON.parse(read(`${ROOT}/lessons.json`));
const manifest = JSON.parse(read(`${ROOT}/manifest.webmanifest`));
const sw = read(`${ROOT}/sw.js`);
const home = read(`${ROOT}/index.html`);
const schoolJs = read(`${ROOT}/school.js`);
const lessonData = JSON.parse(read(`${ROOT}/fractions/lesson.json`));
const lessonData2 = JSON.parse(read(`${ROOT}/equivalent/lesson.json`));
const lessonPage = read(`${ROOT}/fractions/index.html`);
const viewer = read(`${ROOT}/lesson.html`);
const placementPage = read(`${ROOT}/placement.html`);
const placementJs = read(`${ROOT}/placement.js`);
const reviewPage = read(`${ROOT}/review.html`);
const reviewScript = read(`${ROOT}/review.js`);
const reviewJs = read(`${ROOT}/school-review.js`);
const teacherStore = read(`${ROOT}/school-teacher.js`);
const classStore = read(`${ROOT}/school-class.js`);
const teacherPage = read(`${ROOT}/teacher/index.html`);
const teacherJs = read(`${ROOT}/teacher/teacher.js`);
const answerKeyPage = read(`${ROOT}/teacher/answer-key.html`);
const answerKeyJs = read(`${ROOT}/teacher/answer-key.js`);
const progressPage = read(`${ROOT}/teacher/progress.html`);
const progressJs = read(`${ROOT}/teacher/progress.js`);
const teacherDataTextFile = read(`${ROOT}/teacher/teacher-data.js`);
const teacherData = buildTeacherData();
const renderer = lessonData.renderer || {};
const contentEn = read(`${ROOT}/content/en.js`);
const contentSw = read(`${ROOT}/content/sw.js`);
const i18n = read(`${ROOT}/school-i18n.js`);
const offlineGuide = read("docs/offline-classroom.md");
const teacherPilot = read("docs/teacher-pilot.md");
const evidenceStore = read(`${ROOT}/school-evidence.js`);
const evidenceTests = read(`${ROOT}/evidence/tests.js`);
const evidenceTestPage = read(`${ROOT}/evidence/test.html`);
const evidenceTestJs = read(`${ROOT}/evidence/test.js`);
const evidenceReportPage = read(`${ROOT}/evidence/report.html`);
const evidenceReportJs = read(`${ROOT}/evidence/report.js`);
const englishPack = buildEnglishPack();

section("files and index");
for (const file of [
  "index.html", "start.html", "school.css", "school.js", "lessons.json", "manifest.webmanifest", "sw.js",
  "lesson.css", "lesson.js", "lesson.html", "icons/icon-192.png", "icons/icon-512.png",
  "school-teacher.js", "school-class.js", "school-review.js", "placement.html", "placement.js", "review.html", "review.js",
  "teacher/index.html", "teacher/teacher.css", "teacher/teacher.js", "teacher/teacher-data.js",
  "teacher/answer-key.html", "teacher/answer-key.js", "teacher/progress.html", "teacher/progress.js",
  "content/en.js", "content/sw.js", "school-i18n.js", "school-a11y.js", "school-evidence.js",
  "evidence/tests.js", "evidence/test.html", "evidence/test.js", "evidence/report.html", "evidence/report.js", "evidence/evidence.css",
  "fractions/index.html", "fractions/lesson.json", "equivalent/lesson.json",
]) check(exists(`${ROOT}/${file}`), `${file} exists`);
check(exists("docs/offline-classroom.md"), "docs/offline-classroom.md exists");
check(exists("docs/teacher-pilot.md") && exists("docs/teacher-pilot-form.html"), "the teacher pilot and its paper form exist");
check(teacherDataTextFile === teacherDataText(teacherData), "the generated teacher data matches the lesson files");
check(teacherData.lessons.length === index.lessons.length, "teacher data covers every indexed lesson");
check(teacherData.lessons.every((lesson) => lesson.answerKey.length > 0), "every lesson has an answer key");
check(teacherData.lessons.every((lesson) => lesson.answerKey.every((q) => q.answer && q.wrong.length >= 1)), "every answer key question has an answer and wrong-answer misconceptions");
check(Array.isArray(index.lessons) && index.lessons.length === 2, "the index lists two lessons");
check(index.lessons[0].id === "fractions-foundation", "the index names the fractions lesson first");
check(index.lessons[1].id === "equivalent-foundations", "the index names the equivalent lesson second");
check(index.lessons[0].href === "lesson.html?lesson=fractions/lesson.json", "the fractions href is the generic viewer");
check(index.lessons[1].href === "lesson.html?lesson=equivalent/lesson.json", "the equivalent href is the generic viewer");
check(index.lessons[1].data === "equivalent/lesson.json", "the index names the equivalent data");
check(exists(`${ROOT}/${index.lessons[1].data}`), "the indexed equivalent data exists");
check(exists(`${ROOT}/fractions/index.html`), "the direct fractions page still exists");
check(index.cacheName === "openmind-school-v3", "the index uses the current root cache");
check(index.cacheName === renderer.cacheName && index.cacheName === lessonData2.renderer.cacheName, "every lesson uses the root cache");
check(index.lessons[0].storageKey === renderer.storageKey, "the index and fractions lesson use the same storage key");
check(index.lessons[1].storageKey === lessonData2.renderer.storageKey, "the index and equivalent lesson use the same storage key");
check(new Set(index.lessons.map((lesson) => lesson.storageKey)).size === index.lessons.length, "each lesson has its own storage key");
check(index.lessons.every((lesson) => lesson.status === "unreviewed"), "both lessons are still marked unreviewed");

section("language packs and fallback");
check(index.language === "en" && manifest.language === "en", "the content index and manifest name English");
check(contentEn === englishPackText(englishPack), "the English pack matches the lesson files");
check(englishPack.language === "en" && !englishPack.lessons && englishPack.ui["home.title"] && englishPack.ui["lesson.correct"], "the English pack holds the UI words and no second copy of the lessons");
check(contentSw.includes("language: \"sw\"") && contentSw.includes("sample: true") && contentSw.includes("unverified: true"), "the Swahili file is marked as a sample and unverified");
check(contentSw.includes("Mzungumzaji asilia wa Kiswahili") && contentSw.includes("Sample only") && contentSw.includes("fractions-foundation"), "the Swahili sample says a native speaker must check it");
check(viewer.includes("language-note") && read(`${ROOT}/lesson.js`).includes("OpenMindI18n.sample(lesson.id)"), "the lesson shows the sample warning only on the sampled lesson");
check(i18n.includes("sample(lessonId)") && i18n.includes("pack.lessons[lessonId].sample"), "the sample warning is tied to the lesson that has sample text");
check(contentSw.includes("worked-compare") && contentSw.includes("lesson.correct"), "the Swahili sample has a worked example and feedback lines");
check(!contentSw.includes("equivalent-foundations"), "the Swahili file is a sample, not a full pack");
check(i18n.includes("onerror") && i18n.includes("pack = english"), "a missing language file falls back to English");
check(i18n.includes("data-i18n") && i18n.includes("OpenMindI18n"), "the language loader applies local words");
for (const [name, page] of [["home", home], ["viewer", viewer], ["placement", placementPage], ["review", reviewPage], ["teacher", teacherPage], ["answer key", answerKeyPage], ["progress", progressPage]]) {
  check(page.includes("content/en.js") && page.includes("school-i18n.js"), `${name} loads the English pack and the language loader`);
}
check(read(`${ROOT}/lesson.js`).includes("OpenMindI18n.lesson") && read(`${ROOT}/lesson.js`).includes("T(\"lesson.correct\""), "the lesson uses the language pack for its words and feedback");
check(sw.includes("./content/en.js") && sw.includes("./content/sw.js") && sw.includes("./school-i18n.js"), "the worker caches the language packs");
for (const page of ["lesson.html", "fractions/index.html", "placement.html", "review.html", "evidence/test.html"]) {
  const html = read(`${ROOT}/${page}`);
  check(html.includes('id="reader-tools"') && html.includes("school-a11y.js"), `${page} carries the reading tools`);
  check(html.includes("openmind:school:reader:v1"), `${page} applies the saved text size before the first paint`);
}
const a11y = read(`${ROOT}/school-a11y.js`);
check(a11y.includes("speechSynthesis") && a11y.includes("a11y.noStart"), "read aloud uses the browser and names a fallback when it does not start");
check(a11y.includes("openmind:reader-change"), "a reading change is announced to the lesson renderer");
check(read(`${ROOT}/lesson.css`).includes('html[data-reader-size="2"]') && read(`${ROOT}/lesson.css`).includes('html[data-reader-easy="on"]'), "the stylesheet applies text size and easy reading");

section("reading age");
const bannedWords = /\b(utilise|furthermore|approximately|commence)\b/i;
const mathsText = /[0-9]|×|÷|=|<|>|\//;
function readabilityProblems(text) {
  const problems = [];
  if (mathsText.test(text)) return problems;
  for (const sentence of String(text).split(/(?<=[.!?])\s+/)) {
    const clean = sentence.trim();
    if (!clean) continue;
    const words = clean.split(/\s+/).filter(Boolean);
    if (words.length > 20) problems.push(`long sentence (${words.length} words): ${clean.slice(0, 80)}`);
    if (bannedWords.test(clean)) problems.push(`banned word: ${clean.slice(0, 80)}`);
  }
  return problems;
}
const learnerText = [];
function collectLearnerText(value, key = "") {
  if (Array.isArray(value)) { for (const item of value) collectLearnerText(item, key); return; }
  if (value && typeof value === "object") {
    for (const [name, child] of Object.entries(value)) {
      if (["authorGuide", "teacherNote", "print", "renderer", "graph", "schema", "curriculum", "readingTarget", "status", "conceptId", "subject", "language", "version", "id"].includes(name)) continue;
      collectLearnerText(child, name);
    }
    return;
  }
  if (typeof value === "string" && /[A-Za-z]/.test(value) && !mathsText.test(value)) learnerText.push(value);
}
for (const data of [lessonData, lessonData2]) collectLearnerText(data);
for (const lesson of index.lessons) if (lesson.description) learnerText.push(lesson.description);
const readingProblems = learnerText.flatMap((text) => readabilityProblems(text));
check(readingProblems.length === 0, `learner prose has no sentence over 20 words and no banned word${readingProblems.length ? ` (${readingProblems.slice(0, 3).join("; ")})` : ""}`);
const longTest = "This deliberately long sentence has many extra words and it keeps going well past the twenty word limit for a learner.";
check(readabilityProblems(longTest).length > 0, "the readability check catches a deliberately long sentence");
const mathsLong = "1/2 plus 1/4 equals 3/4 and this maths sentence is allowed to run past twenty words because it is maths text.";
check(readabilityProblems(mathsLong).length === 0, "the readability check does not gate maths text");

section("worksheet and offline guide");
check(viewer.includes("worksheet-sheet") && viewer.includes("print-worksheet"), "the lesson has a worksheet print view");
check(read(`${ROOT}/lesson.js`).includes("renderWorksheet") && read(`${ROOT}/lesson.js`).includes("worksheetQuestion"), "the worksheet renders every question and its answer key");
check(read(`${ROOT}/lesson.css`).includes('body[data-print="worksheet"]'), "the worksheet has its own print layout");
check(offlineGuide.length < 6000 && /install/i.test(offlineGuide) && /60 learners/i.test(offlineGuide) && /paper/i.test(offlineGuide) && /no device/i.test(offlineGuide), "the offline guide is one page and covers install, 60 learners, paper and no device");

section("pre and post evidence");
const testSandbox = { window: {} };
vm.runInNewContext(evidenceTests, testSandbox);
const testBank = testSandbox.window.OpenMindTests;
check(!!testBank && Object.keys(testBank.lessons || {}).length === 2, "the test bank covers both lessons");
for (const lessonId of Object.keys(testBank.lessons || {})) {
  const test = testBank.lessons[lessonId];
  check(Array.isArray(test.items) && test.items.length >= 8 && test.items.length <= 10, `${lessonId}: the test has 8 to 10 items`);
  check(test.items.every((item) => item.id && item.prompt && item.answer && item.skill), `${lessonId}: every test item has an id, prompt, answer and skill`);
  check(new Set(test.items.map((item) => item.id)).size === test.items.length, `${lessonId}: test item ids are unique`);
  check(test.items.every((item) => item.answer.split(/\s+/).length <= 3 && !/[.!?]$/.test(item.answer)), `${lessonId}: test answers are short answers`);
  check(test.items.every((item) => Array.isArray(item.choices) && item.choices.length >= 2 && new Set(item.choices).size === item.choices.length && item.choices.includes(item.answer)), `${lessonId}: every item can be answered by tapping, and the answer is one of the choices`);
  check(test.items.every((item) => typeof item.help === "string" && item.help.length >= 20), `${lessonId}: every item explains the words it uses`);
  const lessonPrompts = new Set((lessonId === lessonData.id ? lessonData : lessonData2).steps.flatMap((step) => (step.questions || []).map((q) => q.prompt)));
  check(test.items.every((item) => !lessonPrompts.has(item.prompt)), `${lessonId}: the test does not reuse a lesson prompt`);
  check(typeof test.error.text === "string" && test.error.items === 2 && /9 items/i.test(test.error.text), `${lessonId}: the measurement floor is stated`);
  check(test.items.some((item) => /\//.test(item.answer)) && test.items.some((item) => /^\d+$/.test(item.answer)), `${lessonId}: the test mixes fractions and whole numbers`);
}
check(evidenceStore.includes("openmind:school:evidence:v1") && evidenceStore.includes(":learner:"), "evidence is stored per learner on this phone");
check(evidenceStore.includes("phase === \"pre\"") && evidenceStore.includes("phase === \"post\"") && evidenceStore.includes("lessonStarted") && evidenceStore.includes("gatePassed"), "the pre test must come before the lesson and the post test after the gate");
check(evidenceTestPage.includes("test-body") && evidenceTestPage.includes("school-evidence.js") && evidenceTestJs.includes("evidence-form"), "the test page is local and uses the evidence store");
check(!/Correct answer is|data-answer|answer-key/i.test(evidenceTestPage + evidenceTestJs), "the test page never prints a correct answer");
check(evidenceTestJs.includes("Correct answers are not shown") && evidenceTestJs.includes("cannot be changed"), "the test page says answers are hidden and the result is fixed");
check(evidenceReportPage.includes("gain-report") && evidenceReportPage.includes("print-report"), "the report page is printable");
check(evidenceReportJs.includes("Mean pre") && evidenceReportJs.includes("Mean post") && evidenceReportJs.includes("Mean gain"), "the report shows class means");
check(evidenceReportJs.includes("No post test") && evidenceReportJs.includes("didNot") && evidenceReportJs.includes("gained"), "the report counts gained, not gained and no post");
check(evidenceReportJs.includes("What this report does not prove") && /no control group/i.test(evidenceReportJs) && /independent person has checked/i.test(evidenceReportJs), "the report states its limits");
check(evidenceReportJs.includes("n=") && evidenceReportJs.includes("with both tests"), "every report mean shows its count");
check(teacherPage.includes("evidence/report.html"), "the teacher page links the learning gain report");
check(read(`${ROOT}/lesson.js`).includes("evidenceCard") && englishPack.ui["lesson.takePost"] === "Take the 9-question post test", "the lesson offers the pre and post tests");
const installShellOnly = sw.match(/const SHELL = \[[\s\S]*?\];/)?.[0] || "";
check(sw.includes("./school-evidence.js") && !installShellOnly.includes("./evidence/test.html") && !installShellOnly.includes("./evidence/report.html"), "the evidence pages load only when opened, not in the first shell");
check(!/fetch\(|XMLHttpRequest|sendBeacon|https?:/i.test(evidenceStore + evidenceTestJs + evidenceReportJs + evidenceTestPage + evidenceReportPage), "the evidence layer makes no network request");
check(teacherPilot.length < 7000 && /40 minute|40-minute/i.test(teacherPilot) && /Six questions/i.test(teacherPilot) && /Five things/i.test(teacherPilot) && /Results table/i.test(teacherPilot) && /Paper form/i.test(teacherPilot), "the teacher pilot fits two pages and has the required sections");
check(/1\./.test(teacherPilot) && /2\./.test(teacherPilot) && /6\./.test(teacherPilot), "the teacher pilot gives the lesson in order");
check(read("docs/teacher-pilot-form.html").includes("Pre test") && read("docs/teacher-pilot-form.html").includes("Post test") && read("docs/teacher-pilot-form.html").includes("Observer notes"), "the paper form records pre, post, gain and observer notes");

section("skill graph, placement and mastery rules");
const findQuestion = (data, id) => {
  for (const step of data.steps || []) {
    for (const question of step.questions || []) if (question.id === id) return question;
  }
  return null;
};
for (const data of [lessonData, lessonData2]) {
  const graph = data.graph || {};
  const placement = graph.placement || {};
  const gateStep = (data.steps || []).find((step) => step.type === "mastery_gate");
  const rule = data.masteryRule || {};
  check(Array.isArray(graph.teaches) && graph.teaches.length > 0, `${data.id}: the graph lists taught skills`);
  check(graph.teaches.every((skill) => data.skills && data.skills[skill]), `${data.id}: every taught skill has a label and repair step`);
  check(Array.isArray(graph.requires), `${data.id}: the graph lists required skills`);
  check(graph.requires.every((req) => req.label && req.skill), `${data.id}: every prerequisite has a skill and a learner-facing label`);
  check(graph.requires.every((req) => req.local ? !!(data.skills[req.skill] && data.skills[req.skill].repairStep) : !!(req.lesson && req.href && req.repair)), `${data.id}: every prerequisite has a repair path`);
  check(Array.isArray(placement.questionIds) && placement.questionIds.length >= 2, `${data.id}: placement asks at least two questions`);
  check(placement.questionIds.every((id) => !!findQuestion(data, id)), `${data.id}: every placement question exists`);
  check(typeof placement.rule === "string" && /highest lesson/i.test(placement.rule), `${data.id}: the placement rule is in the data`);
  check(typeof placement.passMark === "number" && placement.passMark <= placement.questionIds.length, `${data.id}: placement pass mark is possible`);
  check(!!gateStep && gateStep.questions.length >= 6, `${data.id}: the gate has at least six questions`);
  check(!!gateStep && gateStep.passMark >= 0.8, `${data.id}: the gate needs at least 80 per cent`);
  check(!!gateStep && gateStep.questions.every((question) => !question.hint), `${data.id}: the gate has no hints`);
  check(!!gateStep && new Set(gateStep.questions.map((question) => question.skill)).size >= 2, `${data.id}: the gate checks at least two skills`);
  check(rule.questions === (gateStep ? gateStep.questions.length : -1), `${data.id}: the mastery rule matches the gate length`);
  check(rule.passMark === (gateStep ? Math.ceil(gateStep.questions.length * gateStep.passMark) : -1), `${data.id}: the mastery rule matches the pass mark`);
  check(rule.nearMiss === (rule.passMark - 1), `${data.id}: the near miss is one below the pass mark`);
  check(typeof rule.evidence === "string" && /no hints/i.test(rule.evidence), `${data.id}: the evidence rule says there are no hints`);
}
check(lessonData2.graph.requires.some((req) => req.lesson === "fractions-foundation" && req.skill === "compare-different"), "the second lesson names its prerequisite lesson");
check(lessonData.graph.requires.some((req) => req.skill === "prerequisite-division"), "the first lesson names its entry skill");

section("question and misconception integrity");
for (const data of [lessonData, lessonData2]) {
  const all = [];
  for (const step of data.steps || []) for (const q of step.questions || []) all.push({ q, step });
  const problems = [];
  const used = new Set();
  const seen = new Set();
  for (const { q, step } of all) {
    if (!q.id || seen.has(q.id)) problems.push(`${q.id || "?"}: duplicate or missing id`);
    seen.add(q.id);
    if (!data.skills[q.skill]) problems.push(`${q.id}: unknown skill ${q.skill}`);
    if (!q.prompt) problems.push(`${q.id}: no prompt`);
    if (!q.explanation) problems.push(`${q.id}: no explanation`);
    if (step.type === "mastery_gate" && "hint" in q) problems.push(`${q.id}: gate has a hint`);
    if (step.type !== "mastery_gate" && !q.hint) problems.push(`${q.id}: missing hint`);
    if (q.kind !== "choice") { problems.push(`${q.id}: not a choice question`); continue; }
    if (!Array.isArray(q.options) || q.options.length !== 4) problems.push(`${q.id}: needs four options`);
    const correct = (q.options || []).filter((option) => option.correct);
    if (correct.length !== 1 || !correct[0] || correct[0].id !== q.answer) problems.push(`${q.id}: answer does not name the one correct option`);
    for (const option of (q.options || []).filter((item) => !item.correct)) {
      if (!data.misconceptions[option.misconception]) problems.push(`${q.id}/${option.id}: unknown misconception ${option.misconception}`);
      else used.add(option.misconception);
      if (!option.why || option.why.length <= 20) problems.push(`${q.id}/${option.id}: no useful why`);
    }
  }
  const guided = (data.steps || []).find((step) => step.id === "guided-one-step");
  for (const wrong of (guided && guided.wrongAnswers) || []) {
    if (!data.misconceptions[wrong.misconception]) problems.push(`guided/${wrong.value}: unknown misconception`);
    else used.add(wrong.misconception);
  }
  for (const key of Object.keys(data.misconceptions || {})) {
    if (!used.has(key)) problems.push(`unused misconception ${key}`);
  }
  const gate = (data.steps || []).find((step) => step.type === "mastery_gate");
  const known = new Set([...(data.graph.teaches || []), ...(data.graph.requires || []).map((req) => req.skill)]);
  for (const q of (gate && gate.questions) || []) {
    if (!known.has(q.skill)) problems.push(`${q.id}: gate skill ${q.skill} is neither taught nor required`);
  }
  check(problems.length === 0, `${data.id}: ${all.length} questions and misconception map are consistent${problems.length ? ` (${problems.slice(0, 4).join("; ")})` : ""}`);
}

section("placement and review are local and data-driven");
check(placementPage.includes("placement.js"), "the placement page loads its script");
check(placementPage.includes("placement-app"), "the placement page has one app root");
check(placementJs.includes("lessons.json"), "placement reads the index");
check(placementJs.includes("graph.placement"), "placement reads the rule from content");
check(placementJs.includes("secureSkills"), "placement checks the required skill before moving ahead");
check(placementJs.includes("PLACEMENT_KEY"), "placement keeps its result on this phone");
check(placementJs.includes("highest lesson"), "placement shows the rule in plain words");
check(reviewPage.includes("review-app") && reviewScript.includes("review-question"), "there is a review page for a due skill");
check(reviewScript.includes("recordAnswer") && reviewScript.includes("advance: true"), "a correct review answer moves the schedule on");
check(schoolJs.includes("reviewHref") && schoolJs.includes("review.html"), "the home review link opens the review page");
check(reviewJs.includes("SCHEDULE = [1, 3, 7, 14]"), "review uses a fixed day schedule");
check(reviewJs.includes("lastSeen") && reviewJs.includes('note = "back"'), "review guards against a backward clock");
check(reviewJs.includes("OpenMindReview.recordAnswer") || reviewJs.includes("recordAnswer:"), "review exposes a record function");
check(reviewJs.includes("localStorage"), "review is local only");
check(home.includes("review-card") && home.includes("placement-link"), "home shows review and the placement link");
check(schoolJs.includes("renderReview") && schoolJs.includes("summary.count"), "home renders what is due today");
check(schoolJs.includes("mastery.passed") && schoolJs.includes("Mastered"), "home reads mastery evidence");
check(read(`${ROOT}/lesson.js`).includes("OpenMindReview.recordAnswer"), "lessons record wrong answers for review");
check(read(`${ROOT}/lesson.js`).includes("repairMode") && read(`${ROOT}/lesson.js`).includes('T("lesson.shortRepair")'), "lessons can open a short repair");
check(read(`${ROOT}/lesson.js`).includes("state.mastery"), "lessons store mastery evidence");

section("teacher review, answer key and class");
check(teacherPage.includes("review-cards") && teacherPage.includes("class-body"), "the teacher page has review and class areas");
check(home.includes("teacher/") && home.includes("teacher-link"), "the home links to the teacher tools");
check(teacherStore.includes("openmind:school:teacher:v1"), "the teacher review is a separate local record");
check(!/removeItem|localStorage\.clear/.test(teacherStore), "the teacher store has no clear action");
check(!/removeItem/.test(teacherJs) && !/Clear review|data-action="clear"/.test(teacherPage + teacherJs), "the teacher page has no clear-review control");
check(teacherJs.includes("statusLine") && teacherJs.includes("reviewFor"), "the teacher view reads the review record");
check(teacherJs.includes("This review is locked") && teacherJs.includes("var form = review ?"), "a reviewed lesson cannot be overwritten from the teacher page");
check(teacherJs.includes("new URL(\"../\", window.location.href)"), "the reteach link resolves from the school root, not teacher/");
check(teacherStore.includes("name.length < 2") && teacherStore.includes("date"), "a review needs a teacher name and a date");
check(schoolJs.includes("OpenMindTeacher") && schoolJs.includes("Unreviewed"), "the home changes its label from the teacher record");
check(read(`${ROOT}/lesson.js`).includes("OpenMindTeacher") && read(`${ROOT}/lesson.js`).includes("statusLine"), "the lesson and print sheet read the teacher record");
check(classStore.includes("MAX = 60") && classStore.includes("setRoster"), "the class store holds up to 60 learners");
check(classStore.includes("recordAttempt") && classStore.includes("recordGate") && classStore.includes("recordReview"), "attempts, gates and reviews feed the class record");
check(classStore.includes("input.lessonId + \"/\" + input.skill"), "class attempts are keyed by lesson and skill");
check(read(`${ROOT}/lesson.js`).includes(":learner:") && schoolJs.includes("scopedKey") && placementJs.includes("placementKey"), "lesson, home and placement state are scoped to the active learner");
check(read(`${ROOT}/fractions/index.html`).includes("school-class.js") && read(`${ROOT}/fractions/index.html`).includes("school-teacher.js"), "the direct fractions page loads the teacher and class stores");
check(read(`${ROOT}/lesson.js`).includes("OpenMindClass.recordAttempt") && read(`${ROOT}/lesson.js`).includes("OpenMindClass.recordGate"), "lessons write attempts and gates to the class record");
check(reviewScript.includes("OpenMindClass.recordReview"), "the review page writes its result to the class record");
check(classStore.includes("reteach") && teacherJs.includes("reteach"), "the reteach list comes from stored attempts");
check(teacherJs.includes("summary") && teacherJs.includes("slice(start, start + 20)"), "the class summary loads 20 learners at a time");
check(answerKeyPage.includes("answer-sheet") && answerKeyJs.includes("answerKey"), "the answer key page renders every question");
check(answerKeyPage.includes("teacher-data.js") && !/fetch\(/.test(answerKeyJs) && !/fetch\(/.test(answerKeyPage), "the answer key needs no fetch and opens from file://");
check(answerKeyPage.includes("@media") === false && answerKeyJs.includes("Answer:"), "the answer key prints the answer and misconceptions");
check(progressPage.includes("progress-sheet") && progressJs.includes("teacher-table"), "the class progress sheet is printable");
check(!/fetch\(/.test(teacherJs) && !/fetch\(/.test(progressJs) && !/fetch\(/.test(classStore), "the teacher pages make no network call");
check(teacherData.lessons.every((lesson) => lesson.answerKey.every((q) => q.wrong.every((w) => w.misconception))), "every wrong option names its misconception tag");

section("one lesson, one line");
for (const [name, text] of [["home", home], ["home script", schoolJs], ["worker", sw], ["viewer", viewer]]) {
  check(!/fractions/i.test(text), `${name} does not hard-code the fractions lesson`);
}
check(schoolJs.includes("fetch(\"./lessons.json\")"), "the home reads the index");
check(schoolJs.includes("lesson-list"), "the home renders the lesson list");
check(schoolJs.includes("storageKey"), "the home reads progress by the index key");
check(schoolJs.includes("beforeinstallprompt"), "the home offers install when the browser allows it");
check(schoolJs.includes("CACHE_ALL"), "the home can ask the worker to save every lesson");

section("manifest and icons");
check(manifest.name && manifest.name.length > 3, "the manifest has a name");
check(manifest.short_name && manifest.short_name.length <= 20, "the manifest has a short name");
check(manifest.start_url === "/school/", "start_url is /school/");
check(manifest.scope === "/school/", "scope is /school/");
check(manifest.display === "standalone", "display is standalone");
check(/^#[0-9a-f]{6}$/i.test(manifest.theme_color || ""), "the manifest has a theme colour");
check(Array.isArray(manifest.icons) && manifest.icons.length >= 2, "the manifest lists two icons");
check(manifest.icons.every((icon) => !/^https?:/i.test(icon.src)), "the icons are local, not an outside host");
check(home.includes('rel="manifest"'), "the home links the manifest");
check(lessonPage.includes('rel="manifest"'), "the direct lesson links the manifest");
check(viewer.includes('rel="manifest"'), "the viewer links the manifest");
check(viewer.includes('data-lesson=""'), "the viewer starts with an empty lesson path");
check(viewer.includes("URLSearchParams"), "the viewer reads the lesson from the query string");
check(viewer.includes('src="./lesson.js"'), "the viewer loads the shared renderer");
for (const size of [192, 512]) {
  const icon = manifest.icons.find((item) => item.sizes === `${size}x${size}`);
  check(!!icon, `the manifest has a ${size}px icon`);
  if (!icon) continue;
  const file = path.join(ROOT, icon.src.replace(/^\.\//, ""));
  check(exists(file), `${size}px icon file exists`);
  if (!exists(file)) continue;
  const bytes = fs.readFileSync(file);
  check(bytes.subarray(1, 4).toString() === "PNG", `${size}px icon is a real PNG`);
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  check(width === size && height === size, `${size}px icon is ${width}x${height}`);
}

section("one root worker");
check(sw.includes("const CACHE = \"openmind-school-\" + VERSION"), "the cache name is versioned");
check(sw.includes("self.registration.scope"), "the worker resolves URLs from its scope");
check(sw.includes("lessons.json"), "the worker reads the lesson index");
check(sw.includes("renderer.assets") || sw.includes("data.renderer"), "the worker reads each lesson's assets");
check(sw.includes("lesson.data || \"lesson.json\""), "the worker reads the lesson data path from the index");
check(sw.includes("const PAGES = [") && sw.includes("async function cacheAll()"), "a new lesson is cached by opening it and by Save all lessons");
check(sw.includes("urls.add(base.href)"), "the worker caches each lesson's direct page from its data path, not from a hard-coded name");
check(sw.includes("urls.add(pageUrl.href)"), "the worker caches the viewer URL");
check(sw.includes("./lesson.html"), "the shell caches the generic viewer");
check(home.includes("start.html"), "the home links the start page");
check(sw.includes("./school-review.js"), "the shell caches the review store");
check(sw.includes("./placement.html") && sw.includes("./placement.js"), "the shell caches the placement page");
check(sw.includes("./review.html") && sw.includes("./review.js"), "the shell caches the review page");
check(sw.includes("./teacher/") && sw.includes("./teacher/teacher-data.js"), "the shell caches the teacher pages");
check(sw.includes("./school-class.js") && sw.includes("./school-teacher.js"), "the shell caches the teacher and class stores");
check(sw.includes('clean.search = ""'), "the worker serves query URLs such as a repair link from the saved page");
check(sw.includes("const VERSION = \"v2\"") || sw.includes("openmind-school-"), "the worker cache is versioned");
check((renderer.assets || []).includes("./index.html"), "the fractions direct page is in its own assets");
check(sw.includes("cache.match(request)"), "the worker serves cache first");
check(sw.includes("cache.put(request"), "the worker fills the cache on a miss");
check(sw.includes("caches.delete"), "the worker deletes old caches on activate");
check(sw.includes("firstInstall"), "the worker knows a first install from an update");
check(sw.includes("if (firstInstall) await self.skipWaiting()"), "only a first install skips waiting");
check(!/self\.skipWaiting\(\)\s*;?\s*\}\);/.test(sw.replace(/if \(firstInstall\) await self\.skipWaiting\(\);/, "")), "no unconditional skipWaiting");
check(sw.includes("clients.claim"), "the worker claims its clients on activate");
check(sw.includes("CACHE_ALL"), "the worker accepts the save-all message");
check(sw.includes("OFFLINE_EXTRAS") && sw.includes("cacheExtras()"), "Save all lessons fetches the test and report extras");
check(sw.includes("./evidence/test.html") && sw.includes("./evidence/report.html"), "the test and report are in the saved extras");
const installShell = sw.match(/const SHELL = \[[\s\S]*?\];/)?.[0] || "";
check(!installShell.includes("evidence/test.html") && !installShell.includes("evidence/report.html"), "the test and report are not in the install shell");
check(sw.includes("event.source"), "the worker answers the save-all request");
check(sw.includes("status: 504"), "the worker has an offline miss response");
check(renderer.serviceWorker === "../sw.js", "the lesson registers the root worker");
check(renderer.cacheName === "openmind-school-v3", "the lesson uses the current root cache");
check(read(`${ROOT}/lesson.js`).includes("unregisterLessonWorker"), "the lesson removes its old per-lesson worker");
check(read(`${ROOT}/lesson.js`).includes("new URL(SERVICE_WORKER, lessonBase"), "the lesson registers the configured worker from the lesson base");
check(read(`${ROOT}/lesson.js`).includes("new URL(path, base)"), "the lesson checks its assets from the lesson base");
check(read(`${ROOT}/lesson.js`).includes("applyLessonChrome"), "the viewer fills its title and objective from the data");

section("no outside origin, font, icon library or analytics");
const textFiles = [
  `${ROOT}/index.html`, `${ROOT}/school.css`, `${ROOT}/school.js`, `${ROOT}/lessons.json`,
  `${ROOT}/manifest.webmanifest`, `${ROOT}/sw.js`, `${ROOT}/lesson.css`, `${ROOT}/lesson.js`,
  `${ROOT}/lesson.html`, `${ROOT}/fractions/index.html`, `${ROOT}/fractions/lesson.json`,
  `${ROOT}/equivalent/lesson.json`, `${ROOT}/school-review.js`, `${ROOT}/placement.html`, `${ROOT}/placement.js`,
  `${ROOT}/review.html`, `${ROOT}/review.js`, `${ROOT}/school-teacher.js`, `${ROOT}/school-class.js`,
  `${ROOT}/teacher/index.html`, `${ROOT}/teacher/teacher.css`, `${ROOT}/teacher/teacher.js`,
  `${ROOT}/teacher/teacher-data.js`, `${ROOT}/teacher/answer-key.html`, `${ROOT}/teacher/answer-key.js`,
  `${ROOT}/teacher/progress.html`, `${ROOT}/teacher/progress.js`,
  `${ROOT}/content/en.js`, `${ROOT}/content/sw.js`, `${ROOT}/school-i18n.js`, `${ROOT}/school-a11y.js`,
  `${ROOT}/school-evidence.js`, `${ROOT}/evidence/tests.js`, `${ROOT}/evidence/test.html`, `${ROOT}/evidence/test.js`,
  `${ROOT}/evidence/report.html`, `${ROOT}/evidence/report.js`, `${ROOT}/evidence/evidence.css`,
];
const external = [];
for (const file of textFiles) {
  const text = read(file);
  for (const match of text.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)) {
    if (/^(?:https?:)?\/\//i.test(match[1])) external.push(`${file}: ${match[1]}`);
  }
  for (const match of text.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
    if (/^(?:https?:)?\/\//i.test(match[1])) external.push(`${file}: ${match[1]}`);
  }
  if (/@import/i.test(text)) external.push(`${file}: @import`);
  if (/fonts\.googleapis|fonts\.gstatic|use\.typekit|fontawesome|cdnjs|unpkg|jsdelivr/i.test(text)) external.push(`${file}: font or icon host`);
  if (/google-analytics|googletagmanager|plausible\.io|sentry\.io|segment\.io|mixpanel/i.test(text)) external.push(`${file}: analytics`);
}
check(external.length === 0, `no outside reference in the shell${external.length ? ` (${external.slice(0, 3).join("; ")})` : ""}`);
const allText = textFiles.map((file) => read(file)).join("\n");
check(!/@font-face/i.test(allText), "no web font is loaded");
check(!/\b(react|vue|svelte|angular|jquery|bootstrap|tailwind)\b/i.test(allText), "no framework is added");
check(!/fontawesome|material-icons|bootstrap-icons|lucide|heroicons/i.test(allText), "no icon library is added");
check(!/localStorage\.getItem\([^)]*profile/i.test(schoolJs), "the home needs no learner profile");
check(!/\/api\//.test(schoolJs), "the home makes no API call");
check(!/document\.cookie/.test(schoolJs), "the home sets no cookie");

section("first-visit transfer");
/* THE LIST IS READ FROM THE WORKER, NOT RETYPED HERE.

   The first visit is exactly what sw.js puts in SHELL. A second copy in this
   file is how the two drift: the budget would describe files the worker no
   longer caches. A new first-visit file is a one-line change in the worker,
   and this check then measures it, cost included. */
const shellBlock = sw.match(/const SHELL = \[([\s\S]*?)\];/);
check(!!shellBlock, "the worker declares its first-visit shell");
const shellFiles = shellBlock ? [...shellBlock[1].matchAll(/"([^"]+)"/g)].map((match) => match[1]) : [];
check(shellFiles.length >= 8, `the first-visit shell lists its files (${shellFiles.length})`);
const fileFor = (entry) => {
  const clean = entry.replace(/^\.\//, "");
  if (!clean || clean === ".") return `${ROOT}/index.html`;
  // A directory URL is served by its index page, so that is the file to weigh.
  if (clean.endsWith("/")) return `${ROOT}/${clean}index.html`;
  return `${ROOT}/${clean}`;
};
const urls = new Map();
for (const entry of shellFiles) {
  const path = new URL(entry, "http://school.test/school/").pathname;
  if (!urls.has(path)) urls.set(path, fileFor(entry));
}
check([...urls.values()].every((file) => exists(file)), "every first-visit file exists");
let raw = 0;
let gzip = 0;
let pngRaw = 0;
let textGzip = 0;
const seen = new Set();
const perFile = [];
for (const [url, file] of urls) {
  const bytes = fs.readFileSync(file);
  const key = `${bytes.length}:${bytes.subarray(0, 64).toString("hex")}`;
  if (seen.has(key)) continue;
  seen.add(key);
  raw += bytes.length;
  let cost;
  if (file.endsWith(".png")) {
    pngRaw += bytes.length;
    cost = bytes.length;
  } else {
    cost = zlib.gzipSync(bytes, { level: 9 }).length;
    textGzip += cost;
  }
  gzip += cost;
  perFile.push([url.replace("/school/", ""), cost]);
}
const kb = (n) => (n / 1024).toFixed(1);
perFile.sort((a, b) => b[1] - a[1]);
console.log(`   first visit, gzip, biggest first: ${perFile.slice(0, 8).map(([name, cost]) => `${name || "/"} ${kb(cost)} KiB`).join("; ")}`);
console.log(`   unique files: ${seen.size}`);
console.log(`   raw: ${kb(raw)} KiB`);
console.log(`   gzip text: ${kb(textGzip)} KiB; PNG raw: ${kb(pngRaw)} KiB; total: ${kb(gzip)} KiB`);
const FIRST_VISIT_BUDGET = 60 * 1024;
check(gzip < FIRST_VISIT_BUDGET, `the first visit is under 60 KiB gzip (${kb(gzip)} KiB)`);
check(raw < 400 * 1024, `the first visit is under 400 KB raw (${kb(raw)} KiB)`);

section("no lesson is downloaded before it is opened");
const firstVisitFiles = [...urls.values()].concat([...urls.keys()]);
const earlyLesson = firstVisitFiles.filter((value) => /lesson\.json$|\/lesson\.js$|\/lesson\.html$|icon-512\.png$|content\/sw\.js$/.test(value));
check(earlyLesson.length === 0, `the first visit carries no lesson page, no lesson data and no second language pack${earlyLesson.length ? ` (${earlyLesson.join(", ")})` : ""}`);
check(!englishPack.lessons, "the English pack carries UI words only, not a second copy of both lessons");
check(englishPack.ui["home.title"] && englishPack.ui["lesson.correct"], "the English pack still carries the UI words every page needs");
check(sw.includes("const PAGES = [") && sw.includes("./lesson.html") && sw.includes("./teacher/"), "the worker still lists the pages it caches when they are opened");
check(sw.includes("await cacheShell();") && !sw.includes("await cacheAll();\n    if (firstInstall)"), "install caches the home shell, not every lesson");
check(/fetch\(request\)[\s\S]*cache\.put\(request, response\.clone\(\)\)/.test(sw), "a page fetched normally is cached when it is opened");
check(sw.includes('event.data.type !== "CACHE_ALL"') && /cacheAll\(\)/.test(sw), "Save all lessons still caches every page and every lesson");

console.log(`\n${passed} passed, ${failed} failed`);
if (failed) process.exitCode = 1;
