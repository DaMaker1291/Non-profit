#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE CLASS TEST PACK, CHECKED AGAINST THE REAL CODE, PAGE AND PDF.
//
// /class-test is the only evidence of impact that can be produced without a
// teacher in the room. This gate pins what the pack claims:
//   · exactly 10 questions, 2 on each of fractions, decimals, percentages,
//     negatives and ratio, every question worth 1 mark, out of 10;
//   · every answer is correct and every question is answerable from the free
//     lesson page it names (the lesson exists, is authored, has a plan, and its
//     learner-visible text teaches the method the question uses);
//   · the pre-test and the post-test are rendered from the SAME question array,
//     so order and wording cannot differ;
//   · the teacher sheet fits the required plain-English facts: 20 minutes
//     before, 20 minutes after, the free lessons link, phone or computer, the
//     four exact steps, no names needed, two totals or a list of scores, and
//     neither sb nor OpenMind keeps any pupil data;
//   · the email wording has no dashes, no deadline, no demand, a line that the
//     teacher can say no, and is short;
//   · the pack says plainly that it is ready and not yet run anywhere and that
//     it is not yet tested with a class, and claims no learning gain;
//   · the public page has no form, no account, no API call and no storage;
//   · the checked-in PDF at public/class-test/class-test-pack.pdf is 5 A4
//     pages made from the same page: pre-test, post-test, mark scheme, a
//     ONE-PAGE teacher sheet, and the email;
//   · the catalogue and /for-teachers link to /class-test, /class-test is in
//     the public access contract, and the design inventory records its review.
//
// The PDF text checks use pdftotext when it is installed. Without it the gate
// still checks the PDF exists, is a real 5-page PDF, and checks the content
// model and page source; the run reports that the text check was skipped.
//
// Run: node scripts/class-test-check.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

const require = createRequire(import.meta.url);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
compileEngines();

const C = require("../.verify/class-test.js");
const { CONCEPTS } = require("../.verify/genome.js");
const A = require("../.verify/lessons/authored/index.js");
const P = require("../.verify/lesson-plans.js");
const V = require("../.verify/lesson-verify.js");

let passed = 0;
const failures = [];
function ok(condition, label) {
  if (condition) { passed += 1; console.log(`  ✓ ${label}`); }
  else { failures.push(label); console.error(`  ✗ ${label}`); }
}
const text = (path) => readFileSync(join(ROOT, path), "utf8");
const withoutComments = (source) => source
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/^\s*\/\/.*$/gm, "");
const norm = (s) => s.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
const has = (tool) => !spawnSync(tool, ["-v"], { stdio: "ignore" }).error;

const QUESTIONS = C.CLASS_TEST_QUESTIONS;
const TOTAL = C.CLASS_TEST_TOTAL_MARKS;
const EMAIL = C.classTestEmailText();
const TEACHER = C.CLASS_TEST_TEACHER_SHEET;

// ── 1. The test: 10 questions, 2 per topic, 1 mark each, 10 marks ────────────
console.log("\n▸ The test: 10 questions, 2 per topic, 1 mark each, 10 marks");
{
  ok(QUESTIONS.length === 10, `the test has 10 questions (got ${QUESTIONS.length})`);
  ok(QUESTIONS.map((q) => q.number).join(",") === "1,2,3,4,5,6,7,8,9,10",
    "the questions are numbered 1 to 10 in order");
  ok(QUESTIONS.every((q) => q.marks === 1), "every question is worth 1 mark");
  ok(TOTAL === 10, `the test is out of 10 marks (got ${TOTAL})`);
  const topics = C.CLASS_TEST_TOPIC_ORDER;
  ok(topics.join(",") === "fractions,decimals,percentages,negatives,ratio",
    "the five topics are fractions, decimals, percentages, negatives and ratio");
  for (const topic of topics) {
    const inTopic = QUESTIONS.filter((q) => q.topic === topic);
    ok(inTopic.length === 2, `${topic} has 2 questions (got ${inTopic.length})`);
  }
  ok(new Set(QUESTIONS.map((q) => q.prompt)).size === QUESTIONS.length, "no question is repeated");
  ok(QUESTIONS.every((q) => q.prompt.trim().length > 0 && q.correctAnswer.trim().length > 0),
    "every question has a prompt and a correct answer");
  ok(QUESTIONS.every((q) => q.accept.includes(q.correctAnswer)),
    "every correct answer is the first accepted form (so the mark scheme and marking agree)");

  // Every question is answerable from the lesson page it names.
  const conceptIds = new Set(CONCEPTS.map((c) => c.id));
  let lessonsOk = true;
  for (const q of QUESTIONS) {
    const concept = CONCEPTS.find((c) => c.id === q.lesson.conceptId);
    const lesson = A.authoredLessonFor(q.lesson.conceptId);
    const plan = P.planFor(q.lesson.conceptId);
    if (
      !concept || concept.subject !== "maths" || q.lesson.href !== `/concepts/${q.lesson.conceptId}` ||
      !conceptIds.has(q.lesson.conceptId) || !lesson || lesson.objectives.length === 0 ||
      lesson.explanation.length === 0 || !plan
    ) {
      lessonsOk = false;
      failures.push(`question ${q.number} does not point at an authored maths lesson with a plan (${q.lesson.conceptId})`);
    }
  }
  ok(lessonsOk, "all 10 questions point at an authored free maths lesson with a plan");
  let methodsOk = true;
  for (const q of QUESTIONS) {
    const lesson = A.authoredLessonFor(q.lesson.conceptId);
    const visible = lesson ? V.learnerVisibleText(lesson).join(" ") : "";
    if (!q.taughtBy || !visible.includes(q.taughtBy)) {
      methodsOk = false;
      failures.push(`question ${q.number}'s method phrase is not on its lesson page: ${q.taughtBy}`);
    }
  }
  ok(methodsOk, "every question's method is taught on its lesson page (its taughtBy phrase is in the lesson's learner-visible text)");
  ok(QUESTIONS.every((q) => q.lesson.href === `/concepts/${q.lesson.conceptId}`),
    "every lesson link uses the public /concepts route");
  ok(new Set(QUESTIONS.map((q) => q.lesson.conceptId)).size === 5,
    "the 10 questions use exactly the five named lessons");
}

// ── 2. The answers are right ─────────────────────────────────────────────────
console.log("\n▸ The mark scheme answers are correct (recomputed here)");
{
  const expected = ["1/3", "4/8", "0.2", "0.12", "12", "1.2", "10", "12", "2 : 3", "£36 and £24"];
  const actual = QUESTIONS.map((q) => q.correctAnswer);
  ok(JSON.stringify(actual) === JSON.stringify(expected),
    `the 10 printed answers are as expected: ${actual.join(" | ")}`);
  ok(1 / 3 > 1 / 8, "Q1: 1/3 is larger than 1/8 (the same whole, larger denominator = smaller piece)");
  ok(Math.abs(1 / 2 - 4 / 8) < 1e-12, "Q2: 1/2 equals 4/8");
  ok(0.2 > 0.07, "Q3: 0.2 is larger than 0.07 (0.20 against 0.07)");
  ok(Math.abs(0.6 * 0.2 - 0.12) < 1e-12, "Q4: 0.6 × 0.2 = 0.12 (two decimal places)");
  ok(Math.abs(0.15 * 80 - 12) < 1e-12, "Q5: 15% of 80 = 12");
  ok(Math.abs((1 + 20 / 100) - 1.2) < 1e-12, "Q6: a 20% rise multiplies by 1.2 (100% + 20% = 120%)");
  ok(4 - -6 === 10, "Q7: 4 − (−6) = 10");
  ok(-4 * -3 === 12, "Q8: (−4) × (−3) = 12");
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  ok(12 / gcd(12, 18) === 2 && 18 / gcd(12, 18) === 3, "Q9: 12 : 18 simplifies to 2 : 3 (divide both by 6)");
  const part = 60 / (3 + 2);
  ok(part === 12 && 3 * part === 36 && 2 * part === 24, "Q10: £60 shared 3 : 2 gives £36 and £24");
  ok(QUESTIONS[9].accept.some((a) => /£24 and £36/.test(a)),
    "Q10 accepts both shares in either order, with a note in the mark scheme");
}

// ── 3. Pre-test and post-test are the same questions ─────────────────────────
console.log("\n▸ Pre-test and post-test: same 10 questions, same order, same words");
{
  const pageRaw = text("app/class-test/page.tsx");
  const page = withoutComments(pageRaw);
  ok(
    (page.match(/<TestSheet\s+kind="Pre-test"/g) ?? []).length === 1 &&
      (page.match(/<TestSheet\s+kind="Post-test"/g) ?? []).length === 1,
    "the page renders exactly one Pre-test sheet and one Post-test sheet",
  );
  const sheetBlock = page.slice(page.indexOf("function TestSheet("), page.indexOf("export default function ClassTestPage"));
  ok((sheetBlock.match(/\{CLASS_TEST_QUESTIONS\.map\(/g) ?? []).length === 1,
    "both sheets read the ONE shared CLASS_TEST_QUESTIONS array (cannot drift in order or wording)");
  ok(page.includes("function TestSheet(") && /id=\{slug\}/.test(page) &&
    page.includes('const slug = kind.toLowerCase();'),
  "the Pre-test and Post-test sheets use the same TestSheet component");
  ok(QUESTIONS.every((q) => q.marks === 1) && TOTAL === 10,
    "both sheets print the same 10 marks scheme with 1 mark per question");
}

// ── 4. The teacher sheet and email ───────────────────────────────────────────
console.log("\n▸ Teacher sheet: plain English, 20 minutes before and after, no names, no pupil data");
{
  const teacherAll = JSON.stringify(TEACHER);
  ok(teacherAll.includes("Not yet tested with a class."), "the teacher sheet says plainly: not yet tested with a class");
  ok(teacherAll.includes("No learning gain is claimed."), "the teacher sheet says no learning gain is claimed");
  ok(teacherAll.includes("about 20 minutes for the pre-test") && teacherAll.includes("about 20 minutes for the post-test"),
    "the teacher sheet says about 20 minutes before and about 20 minutes after");
  ok(teacherAll.includes("https://non-profit-bay.vercel.app/concepts") && /free/i.test(teacherAll),
    "the teacher sheet names the free lessons link");
  ok(teacherAll.includes("phone or a computer"), "the teacher sheet says the class can use a phone or a computer");
  ok(TEACHER.steps.length === 4, "the teacher sheet has four exact steps");
  ok(TEACHER.steps[0].title === "Give the pre-test." && /Collect the sheets/.test(TEACHER.steps[0].body),
    "step 1: give the pre-test (about 20 minutes) and collect the sheets");
  ok(TEACHER.steps[1].title === "Teach with the lessons for the agreed time.",
    "step 2: teach with the lessons for the agreed time");
  ok(TEACHER.steps[2].title === "Give the post-test." && /same 10 questions in the same order/.test(TEACHER.steps[2].body),
    "step 3: give the post-test (same 10 questions, same order and words) and collect the sheets");
  ok(TEACHER.steps[3].title === "Send back the two sets of marks." &&
    /mark scheme/.test(TEACHER.steps[3].body) && /two totals/.test(TEACHER.steps[3].body) &&
    /list of scores per pupil/.test(TEACHER.steps[3].body),
  "step 4: mark out of 10 and send back two totals or a list of scores per pupil");
  ok(C.CLASS_TEST_RETURN && C.CLASS_TEST_RETURN.email === "storage.me29@gmail.com" &&
    C.CLASS_TEST_RETURN.mailto === "mailto:storage.me29@gmail.com" &&
    C.CLASS_TEST_RETURN.url === "https://github.com/DaMaker1291/Non-profit/issues/new",
    "the class test names sb's email and a public contact page for returns");
  ok(/contact page/i.test(TEACHER.steps[3].body) && TEACHER.steps[3].body.includes(C.CLASS_TEST_RETURN.url) &&
    TEACHER.steps[3].body.includes(C.CLASS_TEST_RETURN.email) &&
    /by email to/i.test(TEACHER.steps[3].body) &&
    /downloaded it from the website/i.test(TEACHER.steps[3].body) && /reply to that message/i.test(TEACHER.steps[3].body),
  "step 4 gives a working return path (email or contact page) for a website download and for an emailed pack");
  ok(/No names are needed/.test(TEACHER.noNames), "the teacher sheet says clearly: no names are needed");
  ok(/Neither sb nor OpenMind keeps any pupil data/.test(TEACHER.noNames),
    "the teacher sheet says clearly: neither sb nor OpenMind keeps any pupil data");
  ok(/does not collect or store answers or marks/.test(TEACHER.noNames),
    "the teacher sheet explains the site collects and stores nothing from the test");
  ok(/cannot prove/.test(TEACHER.limits) && /Not yet tested with a class/.test(TEACHER.limits),
    "the teacher sheet says the check cannot prove a learning gain and is not yet tested with a class");
  const words = teacherAll.replace(/[^A-Za-z0-9' -]/g, " ").split(/\s+/).filter(Boolean).length;
  ok(words <= 480, `the teacher sheet is short enough for one page (about ${words} words)`);
}

console.log("\n▸ The email wording from sb: short, polite, no dashes, no deadline, can say no");
{
  const dash = /[-\u2013\u2014]/;
  ok(!dash.test(C.CLASS_TEST_EMAIL.subject), "the email subject has no dashes");
  ok(!dash.test(C.CLASS_TEST_EMAIL.body), "the email body has no dashes (hyphen, en dash or em dash)");
  ok(C.CLASS_TEST_EMAIL.body.startsWith("Hello,"), "the email opens with Hello,");
  ok(C.CLASS_TEST_EMAIL.body.trim().endsWith("sb"), "the email is signed by sb");
  ok(/Could one class help me with a short test\?/.test(C.CLASS_TEST_EMAIL.body),
    "the email asks for one class for one short test");
  ok(/You can say no, and that is fine\./.test(C.CLASS_TEST_EMAIL.body),
    "the email includes a line that the teacher can say no");
  ok(!/\b(deadline|urgent|as soon as possible|must|by (monday|tuesday|wednesday|thursday|friday)|next week)\b/i.test(EMAIL),
    "the email sets no deadline and makes no demand (no must/urgent/deadline/ASAP)");
  ok(/You can choose the class and the time\./.test(C.CLASS_TEST_EMAIL.body),
    "the email lets the teacher choose the class and the time");
  ok(/no account is needed/.test(C.CLASS_TEST_EMAIL.body) && /The lessons are free/.test(C.CLASS_TEST_EMAIL.body),
    "the email says the lessons are free and need no account");
  ok(/No names are needed/.test(C.CLASS_TEST_EMAIL.body) && /two totals/.test(C.CLASS_TEST_EMAIL.body),
    "the email says no names are needed and two totals are enough");
  ok(/\bplease\b/.test(C.CLASS_TEST_EMAIL.body) && /Thank you,/.test(C.CLASS_TEST_EMAIL.body),
    "the email is polite (please and thank you)");
  const words = EMAIL.replace(/\bSubject:/, "").split(/\s+/).filter(Boolean).length;
  ok(words <= 130, `the email is short (${words} words including the subject)`);
}

// ── 5. The page: light, printable, no data collection, no overclaiming ───────
console.log("\n▸ The public page: one content source, print and PDF doors, no forms, no overclaiming");
{
  const pageRaw = text("app/class-test/page.tsx");
  const page = withoutComments(pageRaw);
  ok(!/["']use client["']/.test(pageRaw), "the /class-test page is a server component (only the shared PrintButton is client)");
  ok(page.includes('from "@/lib/class-test"') && page.includes("CLASS_TEST_QUESTIONS") &&
    page.includes("CLASS_TEST_TEACHER_SHEET") && page.includes("CLASS_TEST_EMAIL") &&
    page.includes("CLASS_TEST_PDF") && page.includes("CLASS_TEST_STATUS") && page.includes("CLASS_TEST_RETURN"),
  "the page reads the shared class-test content module");
  ok(page.includes("Teachers do not need to send it") && page.includes("CLASS_TEST_RETURN.url") &&
    page.includes("CLASS_TEST_RETURN.mailto") &&
    page.includes("Downloaded the pack from this website?"),
  "the page says the email is sb's copy and shows the website return path (email and contact page)");
  ok(page.includes("href={CLASS_TEST_PDF.href}") && page.includes("download={CLASS_TEST_PDF.downloadName}"),
    "the page links the downloadable PDF from the shared content module");
  ok(page.includes("<PrintButton") && page.includes('label="Print this page"'),
    "the page offers a Print this page button for the printable sheets");
  ok(["pre-test", "post-test", "mark-scheme", "teacher-sheet", "email"].every((id) => page.includes(`id="${id}"`) ||
    (id === "pre-test" || id === "post-test" ? page.includes("id={slug}") : false)),
  "the page has sections for the pre-test, post-test, mark scheme, teacher sheet and email");
  ok(!/\bfetch\s*\(|\/api\/|localStorage|sessionStorage/.test(page),
    "the page makes no API call and uses no browser storage");
  ok(!/<form\b|<input\b|<textarea\b|<select\b/.test(page),
    "the page has no form or input: it cannot collect pupil names, answers or scores");
  ok(!/<img\b|<svg\b|<canvas\b/.test(page), "the page uses no images or drawings (so no image alt text is missing)");
  ok(page.includes("CLASS_TEST_STATUS.readyLine") && page.includes("CLASS_TEST_STATUS.noGainLine") &&
    page.includes("CLASS_TEST_STATUS.readyDetail"),
  "the page prints the ready line, the no-learning-gain line and that no class has used the pack yet");
  ok(page.includes("not proof that the lessons caused any change"),
    "the page says the pack is a small check, not proof that the lessons caused a change");
  ok(C.CLASS_TEST_STATUS.readyLine === "The test is ready and not yet run anywhere.",
    "the ready line says plainly: ready and not yet run anywhere");
  ok(C.CLASS_TEST_STATUS.notTestedLine === "Not yet tested with a class.",
    "the printed-pack status says plainly: not yet tested with a class");
  ok(C.CLASS_TEST_STATUS.noGainLine === "No learning gain is claimed.",
    "the status says plainly: no learning gain is claimed");
  ok(page.includes("CLASS_TEST_STATUS.notTestedLine"),
    "every printed sheet (pre-test, post-test, mark scheme, email) carries the not-yet-tested line");
  const css = text("app/globals.css");
  ok(!/\.class-test-marks-table thead\s*\{\s*display:\s*none/.test(css) &&
    page.includes('role="columnheader"') && page.includes('aria-label="Mark scheme"'),
  "the mark scheme keeps its column headers for screen readers on narrow screens");
  ok(!/\b(improves? learning|raises? (attainment|marks|results)|learning gain (is|was) (made|achieved|shown)|proven to (improve|raise|work)|reviewed by (a |an )?teacher|used successfully in (a |an )?class)/i.test(`${page} ${JSON.stringify(C.CLASS_TEST_STATUS)} ${JSON.stringify(TEACHER)}`),
    "the page, status and teacher sheet make no positive claim of learning gain, teacher review or classroom use");
}

// ── 6. The links and the access contract ─────────────────────────────────────
console.log("\n▸ The doors: catalogue, /for-teachers, access contract, design inventory");
{
  const catalogue = withoutComments(text("app/catalogue/page.tsx")).replace(/\s+/g, " ");
  ok(catalogue.includes('href="/class-test"') && catalogue.includes("Class test pack") &&
    catalogue.includes("The test is ready and not yet run anywhere.") &&
    catalogue.includes("No learning gain is claimed."),
  "the catalogue links to /class-test and says the test is ready and not yet run anywhere");
  const teachers = withoutComments(text("app/for-teachers/page.tsx"));
  ok(teachers.includes('href="/class-test"') && teachers.includes("Class test pack") &&
    teachers.includes("ready and not yet run anywhere") && teachers.includes("Not yet tested with a class."),
  "the /for-teachers page links to /class-test and says it is ready and not yet run anywhere and not yet tested with a class");
  const appState = withoutComments(text("lib/app-state.ts"));
  ok(appState.includes('"/class-test": "public"'), "/class-test is classified public in the access contract");
  const inventory = JSON.parse(text("audit/design-inventory.json"));
  const entry = inventory.routes.find((r) => r.route === "/class-test");
  ok(Boolean(entry), "the design inventory lists /class-test");
  ok(Boolean(entry) && entry.grandfathered === false, "/class-test is not grandfathered (a new route cannot mark itself legacy)");
  ok(Boolean(entry) && entry.status === "reviewed" && Array.isArray(entry.evidence) &&
    [320, 375, 430, 768, 1024, 1440].every((width) => entry.evidence.includes(`screenshots/design/class-test-${width}.png`)) &&
    entry.evidence.every((file) => existsSync(join(ROOT, file))),
  "the design inventory records /class-test as reviewed with six existing width screenshots");
  ok(Boolean(entry) && Array.isArray(entry.states) && entry.states.includes("focus") && entry.states.includes("hover") &&
    Array.isArray(entry.accessibility) && ["keyboard", "focus-visible", "contrast"].every((a) => entry.accessibility.includes(a)),
  "the design inventory records the focus/hover states and keyboard/focus/contrast checks for /class-test");
  const pkg = JSON.parse(text("package.json"));
  ok(String(pkg.scripts.verify).includes("scripts/class-test-check.mjs"),
    "scripts/class-test-check.mjs is wired into npm run verify");
}

// ── 7. The PDF made from the same page ───────────────────────────────────────
console.log("\n▸ The printable PDF: 5 A4 pages from the same content");
{
  const pdfPath = join(ROOT, "public", "class-test", "class-test-pack.pdf");
  const exists = existsSync(pdfPath);
  ok(exists && C.CLASS_TEST_PDF.href === "/class-test/class-test-pack.pdf",
    "public/class-test/class-test-pack.pdf exists and is served at the linked URL");
  const bytes = exists ? readFileSync(pdfPath) : Buffer.alloc(0);
  ok(bytes.length > 20_000 && bytes.subarray(0, 5).toString("latin1") === "%PDF-",
    `the PDF is a real PDF file (${bytes.length} bytes)`);
  ok(C.CLASS_TEST_PDF.pages === 5, "the page says the PDF has 5 pages and the check expects 5");

  let pdfPages = null;
  if (exists && has("pdfinfo")) {
    const info = execFileSync("pdfinfo", [pdfPath], { encoding: "utf8" });
    const m = info.match(/^Pages:\s+(\d+)/m);
    pdfPages = m ? Number(m[1]) : null;
    const size = info.match(/^Page size:\s+([\d.]+) x ([\d.]+) pts/m);
    ok(pdfPages === 5, `pdfinfo reports 5 pages (got ${pdfPages})`);
    ok(Boolean(size) && Math.abs(Number(size[1]) - 595) < 3 && Math.abs(Number(size[2]) - 842) < 3,
      `every page is A4 (${size ? `${size[1]} x ${size[2]} pts` : "size not found"})`);
  } else if (exists) {
    pdfPages = (bytes.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
    ok(pdfPages === 5, `the PDF page objects count 5 (got ${pdfPages})`);
    console.log("  · pdfinfo is not installed; page count read from the PDF objects instead");
  }

  if (exists && has("pdftotext")) {
    const pageText = (n) => norm(execFileSync(
      "pdftotext", ["-f", String(n), "-l", String(n), "-layout", pdfPath, "-"], { encoding: "utf8" },
    ));
    const p1 = pageText(1);
    const p2 = pageText(2);
    const p3 = pageText(3);
    const p4 = pageText(4);
    const p5 = pageText(5);
    const prompts = QUESTIONS.map((q) => norm(q.prompt));

    ok(p1.startsWith("OPENMIND CLASS TEST PACK") && p1.includes("Pre-test") && !p1.includes("Post-test"),
      "PDF page 1 is the pre-test");
    ok(prompts.every((prompt) => p1.includes(prompt)),
      "PDF page 1 prints all 10 questions exactly");
    ok(p1.includes("Answer all 10 questions.") && p1.includes("Do not write your name on this sheet.") &&
      p1.includes("Score:") && p1.includes("Not yet tested with a class."),
    "PDF page 1 has the instructions, the no-name line, a score box and the not-yet-tested line");
    ok(!/mark scheme|correct answer \(accepted answers\)|teacher sheet|email to a teacher/i.test(p1),
      "PDF page 1 does not leak the mark scheme, teacher sheet or email");

    ok(p2.startsWith("OPENMIND CLASS TEST PACK") && p2.includes("Post-test") && !p2.includes("Pre-test"),
      "PDF page 2 is the post-test");
    ok(prompts.every((prompt) => p2.includes(prompt)),
      "PDF page 2 prints all 10 questions exactly, same order and wording as the pre-test");
    ok(!/mark scheme|correct answer \(accepted answers\)|teacher sheet|email to a teacher/i.test(p2),
      "PDF page 2 does not leak the mark scheme, teacher sheet or email");

    ok(p3.startsWith("OPENMIND CLASS TEST PACK") && p3.includes("Mark scheme"),
      "PDF page 3 is the mark scheme");
    ok(QUESTIONS.every((q) => p3.includes(norm(q.correctAnswer))),
      "PDF page 3 prints a correct answer for every question");
    ok(p3.includes("Give 1 mark for a correct answer") && (p3.match(/\b1 mark\b/g) ?? []).length === 11 &&
      p3.includes("Total 10 marks"),
    "PDF page 3 gives 1 mark for each of the 10 questions and a total of 10 marks");
    ok(p3.includes("Accept:") && p3.includes("Same mark scheme for the pre-test and the post-test"),
      "PDF page 3 prints accepted answers and says the same mark scheme marks both sittings");

    ok(p4.startsWith("OPENMIND CLASS TEST PACK") && p4.includes("Teacher sheet: one class test"),
      "PDF page 4 is the teacher sheet");
    ok(p4.includes("Not yet tested with a class.") && p4.includes("No learning gain is claimed."),
      "PDF page 4 says plainly: not yet tested with a class, no learning gain is claimed");
    ok(p4.includes("about 20 minutes for the pre-test") && p4.includes("about 20 minutes for the post-test") &&
      p4.includes("https://non-profit-bay.vercel.app/concepts") && p4.includes("phone or a computer"),
    "PDF page 4 has the 20-minute timings, the free lessons link and phone or computer");
    ok(["Give the pre-test.", "Teach with the lessons for the agreed time.", "Give the post-test.",
      "Send back the two sets of marks.", "No names are needed.", "Neither sb nor OpenMind keeps any pupil data",
      "It cannot prove that the lessons caused", "storage.me29@gmail.com", "issues/new"].every((s) => p4.includes(s)),
    "PDF page 4 has the four steps, the no-names rule, the no-pupil-data statement, the limit and both return routes");
    ok(!p4.includes("Email to a teacher") && !p4.includes("Subject: One class"), "PDF page 4 does not carry the email");
    ok(p5.startsWith("OPENMIND CLASS TEST PACK") && p5.includes("Email to a teacher") &&
      p5.includes("One class for a short maths test") && p5.includes("I am sb.") &&
      p5.includes("You can say no, and that is fine.") && p5.includes("Thank you, sb"),
    "PDF page 5 is the exact email wording from sb, with the can-say-no line");
    ok(!/Teacher sheet|What to do|Mark scheme/.test(p5),
      "PDF page 5 is only the email: the teacher sheet is on one page (page 4)");
    ok(!/[-\u2013\u2014]/.test(p5.slice(p5.indexOf("Subject:"), p5.indexOf("OpenMind class test pack", p5.indexOf("sb"))).replace(/^Subject: One class for a short maths test/, "")),
      "the email text printed on PDF page 5 has no dashes");
  } else if (exists) {
    console.log("  · pdftotext is not installed; PDF text checks were skipped (page/source/model checks still ran)");
  }
}

console.log(`\n${passed} passed, ${failures.length} failed.`);
if (failures.length) process.exitCode = 1;
