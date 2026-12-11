#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// ONE SCHOOL LESSON, CHECKED AS DATA.
//
// This is not a claim that the lesson teaches. It checks the structure the
// renderer depends on, the marking contract, the misconception coverage and the
// one-page print content. It also reports the lesson's file weight and a 3G
// estimate, because a 1 GB phone on a slow link is the target.
//
//   node scripts/school-lesson-check.mjs
// ─────────────────────────────────────────────────────────────────────────────
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const ROOT = process.cwd();
const LESSON = "public/school/fractions/lesson.json";
const FILES = [
  "public/school/fractions/index.html",
  "public/school/fractions/lesson.json",
  "public/school/lesson.css",
  "public/school/lesson.js",
];
const TYPES = ["teach", "worked_example", "guided_practice", "independent_practice", "check", "mastery_gate"];

let failed = 0;
const check = (condition, message) => {
  if (condition) console.log(`   ✓ ${message}`);
  else { failed++; console.log(`   ✗ FAIL: ${message}`); }
};
const section = (name) => console.log(`\n▸ ${name}`);

const read = (file) => fs.readFileSync(path.join(ROOT, file), "utf8");
const lesson = JSON.parse(read(LESSON));

section("structure");
check(lesson.schema === "openmind.school-lesson/1.0", "schema is openmind.school-lesson/1.0");
check(lesson.status === "unreviewed", "status is unreviewed");
check(lesson.language === "en", "language is English");
check(Array.isArray(lesson.steps) && lesson.steps.length > 0, "the lesson has steps");
const ids = new Set();
for (const step of lesson.steps) {
  check(TYPES.includes(step.type), `${step.id}: type ${step.type} is one of the six`);
  check(typeof step.id === "string" && step.id.length > 0, "every step has an id");
  check(!ids.has(step.id), `${step.id}: id is unique`);
  ids.add(step.id);
  if (step.type === "teach") {
    check(Array.isArray(step.body) && step.body.length >= 3, `${step.id}: teach step has at least three paragraphs`);
  }
}
for (const step of lesson.steps) {
  if (step.type === "teach" || step.type === "worked_example" || step.type === "guided_practice" ||
      step.type === "independent_practice" || step.type === "check" || step.type === "mastery_gate") {
    check(typeof step.title === "string" && step.title.length > 0, `${step.id}: has a title`);
  }
}

section("renderer settings");
const renderer = lesson.renderer || {};
check(typeof renderer.storageKey === "string" && renderer.storageKey.length > 10, "renderer names a storage key");
check(typeof renderer.cacheName === "string" && renderer.cacheName.length > 10, "renderer names a cache");
check(Array.isArray(renderer.assets) && renderer.assets.includes("./lesson.json") && renderer.assets.includes("../lesson.js"), "renderer lists the lesson files");
check(Array.isArray(renderer.mainSteps) && renderer.mainSteps.length >= 5, "renderer lists the main steps");
for (const id of renderer.mainSteps || []) check(ids.has(id), `renderer main step ${id} exists`);
check((renderer.mainSteps || []).slice(-1)[0] === "mastery", "the progress bar ends at the gate");

section("the required route");
const start = lesson.steps.find((s) => s.id === "start-check");
const repair = lesson.steps.find((s) => s.id === "repair");
const repairCheck = lesson.steps.find((s) => s.id === "repair-check");
const worked = lesson.steps.find((s) => s.id === "worked-compare");
const guided = lesson.steps.find((s) => s.id === "guided-one-step");
const practice = lesson.steps.find((s) => s.id === "practice");
const mastery = lesson.steps.find((s) => s.id === "mastery");
check(!!start && start.type === "check" && start.questions.length === 2, "a two-question start check exists");
check(start.onFail === "repair", "a failed start check routes to a repair");
check(!!repair && repair.type === "teach", "a short repair teach step exists");
check(repair.body.join(" ").includes("12 divided by 3"), "the repair teaches the division prerequisite");
check(!!repairCheck && repairCheck.type === "check" && repairCheck.questions.length === 2, "the repair has its own two-question check");
check(repairCheck.questions.some((q) => q.skill === "prerequisite-division"), "the repair check retests division");
check(!!worked && worked.type === "worked_example" && worked.steps.length >= 5, "a fully shown worked example exists");
check(!!guided && guided.type === "guided_practice", "a guided practice with one blank exists");
check(guided.shown.length >= 2, "the guided practice shows the working before the blank");
check(typeof guided.answer === "string" && guided.answer.length > 0, "the guided blank has an answer");
check(Array.isArray(guided.choices) && guided.choices.length >= 3 && guided.choices.includes(guided.answer) && new Set(guided.choices).size === guided.choices.length, "the guided blank can be answered by tapping");
check(Array.isArray(guided.wrongAnswers) && guided.wrongAnswers.length >= 3, "the guided blank has three likely wrong values");
for (const w of guided.wrongAnswers || []) {
  check(typeof w.misconception === "string" && !!lesson.misconceptions[w.misconception], `guided/${w.value}: known misconception`);
  check(typeof w.why === "string" && w.why.length > 20, `guided/${w.value}: says why the value is wrong`);
}
check(!!practice && practice.type === "independent_practice", "an independent practice step exists");
check(practice.questions.length >= 8, `independent practice has at least 8 questions (found ${practice.questions.length})`);
check(!!mastery && mastery.type === "mastery_gate", "a mastery gate exists");
check(mastery.questions.length >= 6, `the gate has at least 6 questions (found ${mastery.questions.length})`);
check(mastery.passMark === 0.8, "the gate pass mark is 80 per cent");
check(Math.ceil(mastery.questions.length * mastery.passMark) === 5, "5 of 6 passes");

section("questions and marking");
const allQuestions = [];
for (const step of lesson.steps) {
  if (!step.questions) continue;
  for (const q of step.questions) allQuestions.push({ q, step });
}
check(allQuestions.length >= 18, `the lesson has at least 18 marked questions (found ${allQuestions.length})`);
const questionIds = new Set();
for (const { q, step } of allQuestions) {
  const at = `${step.id}/${q.id}`;
  check(typeof q.id === "string" && !questionIds.has(q.id), `${at}: unique question id`);
  questionIds.add(q.id);
  check(typeof q.concept === "string" && q.concept.length > 0, `${at}: names the concept it tests`);
  check(typeof q.skill === "string" && !!lesson.skills[q.skill], `${at}: names a known skill`);
  check(typeof q.prompt === "string" && q.prompt.length > 0, `${at}: has a prompt`);
  check(typeof q.explanation === "string" && q.explanation.length > 0, `${at}: has an explanation`);
  if (step.type === "mastery_gate") {
    check(!("hint" in q), `${at}: the mastery gate has no hint`);
  } else {
    check(typeof q.hint === "string" && q.hint.length > 0, `${at}: has a hint`);
  }
  if (q.kind === "choice") {
    check(Array.isArray(q.options) && q.options.length === 4, `${at}: four options`);
    const correct = q.options.filter((o) => o.correct);
    check(correct.length === 1, `${at}: exactly one correct option`);
    check(correct[0] && correct[0].id === q.answer, `${at}: answer names the correct option`);
    const wrong = q.options.filter((o) => !o.correct);
    check(wrong.length === 3, `${at}: three wrong options`);
    for (const o of wrong) {
      check(typeof o.misconception === "string" && !!lesson.misconceptions[o.misconception], `${at}/${o.id}: known misconception`);
      check(typeof o.why === "string" && o.why.length > 20, `${at}/${o.id}: says why the option is wrong`);
      const why = String(o.why || "").toLowerCase();
      if (why.includes("only the bottom")) {
        check(["changes-only-bottom", "divides-bottom-only"].includes(o.misconception), `${at}/${o.id}: the why says only the bottom, so the tag must match`);
      }
      if (why.includes("only the top")) {
        check(["changes-only-top", "divides-top-only"].includes(o.misconception), `${at}/${o.id}: the why says only the top, so the tag must match`);
      }
    }
  } else if (q.kind === "number") {
    check(typeof q.answer === "string" && q.answer.length > 0, `${at}: numeric answer`);
    check(Array.isArray(q.wrongAnswers) && q.wrongAnswers.length >= 3, `${at}: three likely wrong values`);
    for (const w of q.wrongAnswers || []) {
      check(typeof w.misconception === "string" && !!lesson.misconceptions[w.misconception], `${at}/${w.value}: known misconception`);
      check(typeof w.why === "string" && w.why.length > 20, `${at}/${w.value}: says why the value is wrong`);
    }
  } else {
    check(false, `${at}: kind is choice or number`);
  }
}

section("misconception coverage");
const used = new Set();
for (const { q } of allQuestions) {
  if (q.kind === "choice") {
    for (const o of q.options) if (!o.correct) used.add(o.misconception);
  } else {
    for (const w of q.wrongAnswers || []) used.add(w.misconception);
  }
}
const guidedStep = lesson.steps.find((s) => s.id === "guided-one-step");
for (const w of (guidedStep && guidedStep.wrongAnswers) || []) used.add(w.misconception);
for (const key of Object.keys(lesson.misconceptions)) {
  check(used.has(key), `misconception ${key} is used by a wrong answer`);
}
for (const { q, step } of allQuestions) {
  const wrong = q.kind === "choice" ? q.options.filter((o) => !o.correct) : (q.wrongAnswers || []);
  check(wrong.length >= 3, `${step.id}/${q.id}: at least three tagged wrong answers`);
}
const bySkill = {};
for (const { q } of allQuestions) {
  const wrong = q.kind === "choice" ? q.options.filter((o) => !o.correct) : (q.wrongAnswers || []);
  bySkill[q.skill] = (bySkill[q.skill] || 0) + wrong.filter((w) => w.misconception).length;
}
if (guidedStep) {
  bySkill[guidedStep.skill] = (bySkill[guidedStep.skill] || 0) +
    (guidedStep.wrongAnswers || []).filter((w) => w.misconception).length;
}
for (const skill of Object.keys(lesson.skills)) {
  if (skill === "prerequisite-division") continue;
  check((bySkill[skill] || 0) >= 3, `skill ${skill} has at least 3 misconception-tagged wrong answers (found ${bySkill[skill] || 0})`);
}
console.log("   tagged wrong answers by skill:", JSON.stringify(bySkill));

section("tag coherence");
// A bigger bottom number does not always mean a bigger fraction. When a wrong
// option is tagged with that slip, its bottom number must be the larger one.
// Otherwise the tag describes the correct answer, not the mistake.
const fractionParts = (text) => {
  const match = String(text).match(/^(\d+)\s*\/\s*(\d+)$/);
  return match ? { top: Number(match[1]), bottom: Number(match[2]) } : null;
};
for (const { q, step } of allQuestions) {
  if (q.kind !== "choice") continue;
  const correct = q.options.find((o) => o.correct);
  const correctParts = correct ? fractionParts(correct.text) : null;
  for (const option of q.options) {
    if (option.correct) continue;
    const wrongParts = fractionParts(option.text);
    if (!wrongParts || !correctParts) continue;
    if (option.misconception === "bigger-denominator-means-bigger-fraction") {
      check(wrongParts.bottom > correctParts.bottom,
        `${step.id}/${q.id}: the bigger-bottom slip names the option with the bigger bottom (${option.text} vs ${correct.text})`);
    }
    if (option.misconception === "smaller-denominator-means-smaller-fraction") {
      check(wrongParts.bottom < correctParts.bottom,
        `${step.id}/${q.id}: the smaller-bottom slip names the option with the smaller bottom (${option.text} vs ${correct.text})`);
    }
  }
}

section("print fallback");
check(!!lesson.print && Array.isArray(lesson.print.teach) && lesson.print.teach.length >= 3, "print has teacher notes");
check(Array.isArray(lesson.print.worked) && lesson.print.worked.length >= 2, "print has the worked example");
check(Array.isArray(lesson.print.stuck) && lesson.print.stuck.length >= 1, "print has a stuck-learner note");
check(typeof lesson.print.check === "string" && lesson.print.check.length > 40, "print has the check-first prompt");
check(Array.isArray(lesson.print.practiceIds) && lesson.print.practiceIds.length >= 8, "print selects at least 8 practice questions");
const printIds = lesson.print.practiceIds || [];
const practiceIds = new Set(practice.questions.map((q) => q.id));
check(new Set(printIds).size === printIds.length, "print practice ids are unique");
check(printIds.every((id) => practiceIds.has(id)), "every print practice id exists in the practice step");
check(read("public/school/lesson.css").includes("@media print"), "the stylesheet has print rules");
check(read("public/school/lesson.js").includes("window.print"), "the page can print");

section("offline contract");
const js = read("public/school/lesson.js");
const sw = read("public/school/sw.js");
check(!/\/api\//.test(js), "the renderer makes no API call");
check(!/localStorage\.getItem\([^)]*profile/i.test(js), "the renderer needs no learner profile");
check(js.includes("localStorage.setItem(STORAGE_KEY"), "progress is stored on the device");
check(js.includes("data-action=\"choose\""), "answers are marked from the local data");
check(renderer.serviceWorker === "../sw.js", "the lesson registers the one school worker");
check(js.includes("unregisterLessonWorker"), "the lesson removes its old per-lesson worker");
check(sw.includes('const CACHE = "openmind-school-" + VERSION'), "the school worker versions its cache");
check(sw.includes("lessons.json"), "the school worker reads the lesson index");
check(sw.includes("renderer.assets") || sw.includes("data.renderer"), "the school worker caches each lesson's declared assets");
check(!js.includes("You can read and compare fractions"), "the pass result does not claim the learner can read fractions");

section("reading proxy");
const prose = [];
for (const step of lesson.steps) {
  if (step.body) prose.push(...step.body);
  if (step.steps) prose.push(...step.steps.map((s) => s.text));
  if (step.questions) prose.push(...step.questions.map((q) => q.explanation));
}
const text = prose.join(" ");
const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean);
const words = text.split(/\s+/).filter(Boolean);
const avg = sentences.length ? (words.length / sentences.length) : 0;
const long = sentences.filter((s) => s.split(/\s+/).length > 20).length;
console.log(`   ${words.length} words · ${sentences.length} sentences · ${avg.toFixed(1)} words/sentence · ${long} over 20 words`);
console.log("   This is a proxy, not a reading test. No learner has read it.");

section("size");
let raw = 0;
let gzip = 0;
for (const file of FILES) {
  const bytes = fs.statSync(path.join(ROOT, file)).size;
  const gz = zlib.gzipSync(fs.readFileSync(path.join(ROOT, file))).length;
  raw += bytes;
  gzip += gz;
  console.log(`   ${file}: ${(bytes / 1024).toFixed(1)} KiB raw, ${(gz / 1024).toFixed(1)} KiB gzip`);
}
console.log(`   total: ${(raw / 1024).toFixed(1)} KiB raw, ${(gzip / 1024).toFixed(1)} KiB gzip`);
const fast = (gzip * 8) / 400000 + 0.6 + 0.15;
const slow = (gzip * 8) / 200000 + 1.0 + 0.2;
console.log(`   estimate at 400 kbps / 300 ms RTT: ${fast.toFixed(1)} s to the first check question`);
console.log(`   estimate at 200 kbps / 500 ms RTT: ${slow.toFixed(1)} s to the first check question`);
console.log("   Estimate only: transfer, two round trips and parse/render. No 1 GB phone was measured.");

section("result");
if (failed) {
  console.log(`\n${failed} check(s) failed.`);
  process.exit(1);
}
console.log("\nAll structural checks passed. This is not a learning-gain claim.");
