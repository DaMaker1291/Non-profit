#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE PRE/POST EVIDENCE CHECK.
//
// This is a simulated class, not a claim about real learning:
//   · one learner gains 4 items (above the 2-item floor);
//   · one learner stays at 5 (inside the noise);
//   · one learner has no post test.
// It proves the report shows all three, the counts add up, the report prints,
// the pre test never shows answers, the post test is blocked before the gate,
// and no evidence request leaves this origin.
//
//   python3 -m http.server 8099 --bind 127.0.0.1 --directory public
//   node scripts/school-evidence-check.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { launchChrome, pageFor, sleep } from "./browser.mjs";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { pathToFileURL } from "node:url";

const BASE = process.env.SCHOOL_BASE ?? "http://127.0.0.1:8099/school/";
const TEST = new URL("evidence/test.html", BASE).href;
const REPORT = new URL("evidence/report.html", BASE).href;
const LESSON1 = new URL("lesson.html?lesson=fractions/lesson.json", BASE).href;
const LESSON2 = new URL("lesson.html?lesson=equivalent/lesson.json", BASE).href;
const FORM = pathToFileURL(path.resolve("docs/teacher-pilot-form.html")).href;
const PROFILE = "/tmp/openmind-school-evidence-check";
const SHOTS = "screenshots/design";
const PDF = "/tmp/openmind-school-evidence-report.pdf";
const LESSON = "fractions-foundation";

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync("public/school/evidence/tests.js", "utf8"), sandbox);
const bank = sandbox.window.OpenMindTests;
const test = bank.lessons[LESSON];
const answersFor = (n) => test.items.map((item, i) => i < n ? item.answer : "wrong-answer");
const names = ["Asha", "Ben", "Chitra"];
const lessonPrompts = new Set();
for (const file of ["public/school/fractions/lesson.json", "public/school/equivalent/lesson.json"]) {
  const lesson = JSON.parse(fs.readFileSync(file, "utf8"));
  (function walk(node) {
    if (!node || typeof node !== "object") return;
    if (typeof node.prompt === "string") lessonPrompts.add(node.prompt);
    for (const key in node) walk(node[key]);
  })(lesson);
}
let copiedItems = 0;
for (const lesson of Object.values(bank.lessons)) {
  for (const item of lesson.items) if (lessonPrompts.has(item.prompt)) copiedItems++;
}

let passed = 0;
let failed = 0;
const check = (condition, message) => {
  if (condition) { passed++; console.log(`   ✓ ${message}`); }
  else { failed++; console.log(`   ✗ FAIL: ${message}`); }
};
const section = (name) => console.log(`\n▸ ${name}`);
check(copiedItems === 0, `no test item copies a lesson prompt (found ${copiedItems})`);
const errors = [];
fs.mkdirSync(SHOTS, { recursive: true });
fs.rmSync(PROFILE, { recursive: true, force: true });

const chrome = await launchChrome({
  width: 320,
  height: 900,
  userDataDir: PROFILE,
  onEvent: (event) => {
    if (event.method === "Runtime.exceptionThrown") errors.push(event.params?.exceptionDetails?.exception?.description ?? "exception");
  },
});
const { send, close } = chrome;
const p = pageFor(send);
const waitText = async (page, text) => {
  const expr = `return (document.body.innerText || "").toLowerCase().includes(${JSON.stringify(text.toLowerCase())});`;
  for (let i = 0; i < 150; i++) {
    if (await page.evaluate(expr)) return;
    await sleep(100);
  }
  const head = await page.evaluate("return (document.body.innerText || '').slice(0, 300);");
  throw new Error(`timed out waiting for ${text} — on screen: ${JSON.stringify(head)}`);
};
const click = (page, expr, what) => page.clickExpr(expr, what);
// A real learner reads the feedback before tapping Next. The page ignores a
// control for 250 ms after a step action (the double-tap guard), so the check
// must not tap Next and then an answer inside that window.
const STEP_SETTLE_MS = 300;
const settleStep = () => sleep(STEP_SETTLE_MS);
const waitCorrect = async () => {
  await sleep(350);
  for (let i = 0; i < 60; i++) {
    const verdict = await p.evaluate("const f = document.querySelector('#feedback .verdict'); return f ? f.textContent : '';");
    if (String(verdict || '').toLowerCase().includes('correct')) return;
    await sleep(100);
  }
  const diag = await p.evaluate(`const raw = localStorage.getItem("openmind:school:fractions:v1:learner:l1"); const s = raw ? JSON.parse(raw) : null; const f = document.querySelector("#feedback"); const app = document.querySelector("#app");
    return { answers: s && s.answers, cursors: s && s.cursors, step: s && s.stepId, feedback: f ? f.innerText.slice(0, 100) : null, appTail: app ? app.innerText.slice(-260) : null, body: (document.body.innerText || "").slice(0, 240), active: window.OpenMindClass && OpenMindClass.activeId() };`);
  throw new Error(`feedback was not correct — ${JSON.stringify(diag)}; page errors ${JSON.stringify(errors.slice(0, 3))}`);
};
const choose = async (q, opt) => {
  await click(p, `document.querySelector('[data-action="choose"][data-q="${q}"][data-option="${opt}"]')`, `${q} option ${opt}`);
  await settleStep();
};
const nextQuestion = async () => {
  await click(p, `document.querySelector('[data-action="next-question"]')`, "next question");
  await settleStep();
};
const next = async () => {
  await click(p, `document.querySelector('[data-action="next"]')`, "next");
  await settleStep();
};
// A teaching step is several screens now. Press the same button until the
// text of the next step is on screen.
const advanceTo = async (text) => {
  for (let i = 0; i < 40; i++) {
    if (await p.evaluate(`return (document.body.innerText || '').includes(${JSON.stringify(text)});`)) return;
    await next();
    await sleep(120);
  }
  throw new Error(`never reached "${text}"`);
};
const untilInput = async () => {
  for (let i = 0; i < 20; i++) {
    if (await p.evaluate("return !!document.querySelector('#guided-input');")) return;
    await next();
    await sleep(120);
  }
  throw new Error("the guided answer box never appeared");
};


async function passFractionsGate() {
  await p.goto(LESSON1);
  await waitText(p, "Before we start");
  await choose("start-d1", "a");
  await waitCorrect();
  await nextQuestion();
  await choose("start-d2", "a");
  await waitCorrect();
  await nextQuestion();
  await waitText(p, "2 of 2");
  await advanceTo("A fraction counts equal pieces");
  await advanceTo("More cuts make smaller pieces");
  await advanceTo("Compare the pieces");
  await advanceTo("Make the pieces the same size");
  await advanceTo("Same amount, more pieces");
  await advanceTo("Worked example");
  await advanceTo("Fill one step");
  await untilInput();
  await p.typeInto("document.querySelector('#guided-input')", "8", "the missing top number");
  await click(p, `document.querySelector('[data-action="guided-check"]')`, "check my step");
  await settleStep();
  await waitText(p, "Your turn on your own");
  await advanceTo("On your own");
  await choose("s1", "a");
  await nextQuestion();
  await advanceTo("A different question");
  await choose("t1", "a");
  await nextQuestion();
  await advanceTo("Your turn");
  for (const id of ["p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8", "p9"]) {
    await choose(id, "a");
    await nextQuestion();
  }
  await waitText(p, "Practice summary");
  await advanceTo("Exit check");
  for (const id of ["m1", "m2", "m3", "m4", "m5", "m6"]) {
    await choose(id, "a");
    await p.waitFor("return !!document.querySelector('#gate-next:not([disabled])');", `${id} chosen`);
    await click(p, `document.querySelector('[data-action="gate-next"]')`, `gate next after ${id}`);
    await settleStep();
  }
  await waitText(p, "You passed the exit check");
}

async function pdfPages(file) {
  const pdf = await send("Page.printToPDF", {
    printBackground: true,
    preferCSSPageSize: true,
    paperWidth: 8.27,
    paperHeight: 11.69,
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
  });
  fs.writeFileSync(file, Buffer.from(pdf.data, "base64"));
  const text = fs.readFileSync(file).toString("latin1");
  return (text.match(/\/Type\s*\/Page[^s]/g) || []).length;
}
async function screenshot(width, file) {
  await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 800 });
  await sleep(200);
  const layout = await send("Page.getLayoutMetrics");
  const height = Math.min(Math.ceil(layout.cssContentSize?.height ?? layout.contentSize.height), 8000);
  const shot = await send("Page.captureScreenshot", {
    format: "png", fromSurface: true, captureBeyondViewport: true,
    clip: { x: 0, y: 0, width, height, scale: 1 },
  });
  fs.writeFileSync(file, Buffer.from(shot.data, "base64"));
}
async function widthChecks(label, filePrefix) {
  for (const width of [320, 375, 430, 768, 1024, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 800 });
    await sleep(180);
    const metrics = await p.evaluate("return { doc: document.documentElement.scrollWidth, body: document.body.scrollWidth, view: window.innerWidth };");
    check(metrics.doc <= metrics.view && metrics.body <= metrics.view,
      `${label} ${width}px: no sideways scroll (document ${metrics.doc}, viewport ${metrics.view})`);
    const outside = await p.evaluate(`
      return [...document.querySelectorAll('main *, header *, footer *')]
        .filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.right > window.innerWidth + 1 || r.left < -1); })
        .slice(0, 4).map((el) => el.tagName.toLowerCase());
    `);
    check(outside.length === 0, `${label} ${width}px: no visible element outside the viewport${outside.length ? ` (${outside.join(", ")})` : ""}`);
    await screenshot(width, `${SHOTS}/${filePrefix}-${width}.png`);
  }
}
async function seedGate(learnerId, at) {
  await p.evaluate(`
    localStorage.setItem(${JSON.stringify("openmind:school:fractions:v1:learner:" + learnerId)}, JSON.stringify({
      v: 1, lessonId: ${JSON.stringify(LESSON)}, lessonVersion: "1.0.0", stepId: "mastery",
      startedAt: ${at - 1000}, updatedAt: ${at}, completed: true,
      mastery: { passed: true, score: 6, total: 6, needed: 5, attempts: 1, at: ${at} },
      gate: { answers: {}, index: 6, submitted: true, score: 6, passed: true, failedSkills: [] }
    }));
    return true;
  `);
}

try {
  section("empty report");
  await p.goto(REPORT + "?lesson=" + LESSON);
  await waitText(p, "Save a class first");
  check(await p.evaluate("return (document.body.innerText || '').includes('Save a class first');"), "an empty class report says to save a class");

  section("pre test, no answers shown, fixed result");
  await p.goto(BASE);
  await p.evaluate(`OpenMindClass.setRoster(${JSON.stringify(names)}); return true;`);
  check(await p.evaluate("return OpenMindClass.activeId() === 'l1';"), "the first learner is active");
  await p.goto(TEST + "?lesson=" + LESSON + "&phase=pre");
  await p.waitFor("return !!document.querySelector('#evidence-form [data-q]');", "the pre test form");
  check(await p.evaluate("return (document.body.innerText || '').includes('Tap an answer, or type it') && (document.body.innerText || '').includes('Spaces are ignored');"), "the test prints its marking rule and the tap choice");
  await p.evaluate(`[${JSON.stringify(answersFor(3))}].flat().forEach((value, i) => { const el = document.querySelectorAll('#evidence-form [data-q]')[i]; el.value = value; }); return true;`);
  await click(p, "document.querySelector('#evidence-form button[type=submit]')", "save the pre test");
  await waitText(p, "Pre test saved");
  check(await p.evaluate("return OpenMindEvidence.preFor('" + LESSON + "').score === 3;"), "the pre test score is stored per learner");
  check(await p.evaluate("return OpenMindEvidence.preFor('" + LESSON + "').total === 9;"), "the pre test records 9 items");
  check(await p.evaluate("return !document.querySelector('#evidence-form') && !(document.body.innerText || '').includes('Correct answer is');"), "the pre test shows no form and no correct answer after saving");
  check(await p.evaluate("return OpenMindEvidence.record('pre', '" + LESSON + "', " + JSON.stringify(answersFor(9)) + ").reason === 'already';"), "the pre test cannot be overwritten");

  section("post test is blocked before the gate");
  await p.evaluate("OpenMindClass.setActive('l2'); return true;");
  await p.goto(TEST + "?lesson=" + LESSON + "&phase=pre");
  await p.waitFor("return !!document.querySelector('#evidence-form [data-q]');", "the second learner pre test");
  await p.evaluate(`[${JSON.stringify(answersFor(5))}].flat().forEach((value, i) => { const el = document.querySelectorAll('#evidence-form [data-q]')[i]; el.value = value; }); return true;`);
  await click(p, "document.querySelector('#evidence-form button[type=submit]')", "save the second pre test");
  await waitText(p, "Pre test saved");
  await p.goto(TEST + "?lesson=" + LESSON + "&phase=post");
  await waitText(p, "Pass the exit check first");
  check(await p.evaluate("return !document.querySelector('#evidence-form');"), "the post test form is closed before the exit check");

  section("gate, post test, and two more cases");
  await p.goto(BASE);
  await p.evaluate("OpenMindClass.setActive('l1'); return true;");
  await passFractionsGate();
  await seedGate("l2", 1_800_000_001_000);
  await p.evaluate("OpenMindClass.setActive('l1'); return true;");
  await p.goto(TEST + "?lesson=" + LESSON + "&phase=post");
  await p.waitFor("return !!document.querySelector('#evidence-form [data-q]');", "the post test form");
  check(await p.evaluate("return OpenMindEvidence.lessonStarted('" + LESSON + "') && OpenMindEvidence.gatePassed('" + LESSON + "');"), "a real lesson run marks the gate passed and the lesson started");
  await p.evaluate(`[${JSON.stringify(answersFor(7))}].flat().forEach((value, i) => { const el = document.querySelectorAll('#evidence-form [data-q]')[i]; el.value = value; }); return true;`);
  await click(p, "document.querySelector('#evidence-form button[type=submit]')", "save the post test");
  await waitText(p, "Post test saved");
  check(await p.evaluate("return OpenMindEvidence.postFor('" + LESSON + "').score === 7;"), "the first learner's post score is 7");
  await p.evaluate(`
    OpenMindClass.setActive('l2');
    OpenMindEvidence.record('post', ${JSON.stringify(LESSON)}, ${JSON.stringify(answersFor(5))}, 'l2', 1800000002000);
    OpenMindClass.setActive('l3');
    OpenMindEvidence.record('pre', ${JSON.stringify(LESSON)}, ${JSON.stringify(answersFor(6))}, 'l3', 1800000003000);
    return true;
  `);
  await seedGate("l3", 1_800_000_004_000);
  check(await p.evaluate("return OpenMindEvidence.preFor('" + LESSON + "', 'l2').score === 5 && OpenMindEvidence.postFor('" + LESSON + "', 'l2').score === 5;"), "the second learner stays at 5");
  check(await p.evaluate("return OpenMindEvidence.preFor('" + LESSON + "', 'l3').score === 6 && !OpenMindEvidence.postFor('" + LESSON + "', 'l3');"), "the third learner has a pre test and no post test");

  section("report rows and class counts");
  await p.goto(REPORT + "?lesson=" + LESSON);
  await p.waitFor("return document.querySelectorAll('#gain-report .report-table tbody tr').length === 3;", "the three report rows");
  const rowText = async (id) => p.evaluate(`return (document.querySelector('#gain-report tr[data-learner="${id}"]') || {}).innerText || '';`);
  const asha = await rowText("l1");
  const ben = await rowText("l2");
  const chitra = await rowText("l3");
  check(asha.includes("3 / 9") && asha.includes("7 / 9") && asha.includes("+4 items") && asha.includes("Above the rule"), "the improving learner shows 3, 7, +4 and above the rule");
  check(ben.includes("5 / 9") && ben.includes("0 items") && ben.includes("Below the rule"), "the non-improving learner shows 5, 5, 0 and below the rule");
  check(chitra.includes("6 / 9") && chitra.includes("No result") && chitra.includes("No gain to compare"), "the no-post learner shows a pre result and no gain");
  const stats = await p.evaluate("return [...document.querySelectorAll('#gain-report .report-stat')].map((el) => el.innerText).join(' | ');");
  check(/Learners[^|]*3/.test(stats) && /Mean pre[^|]*n=3/.test(stats) && /Mean post[^|]*n=2/.test(stats) && /Mean gain[^|]*n=2/.test(stats), "the class means name their learner counts");
  check(/Gained[^|]*1/.test(stats) && /Did not gain[^|]*1/.test(stats) && /No post test[^|]*1/.test(stats), "gained, did not gain and no post are counted");
  const totals = await p.evaluate("const r = OpenMindEvidence.report('" + LESSON + "'); return { pre: r.summary.withPre, gained: r.summary.gained, didNot: r.summary.didNot, noPost: r.summary.noPost, noPre: r.summary.noPre, learners: r.summary.learners };");
  check(totals.gained + totals.didNot + totals.noPost === totals.pre, `the pre-test counts add up (${totals.gained} + ${totals.didNot} + ${totals.noPost} = ${totals.pre})`);
  check(totals.pre + totals.noPre === totals.learners, `the learner counts add up (${totals.pre} + ${totals.noPre} = ${totals.learners})`);
  check(await p.evaluate("return (document.body.innerText || '').includes('What this report does not prove') && (document.body.innerText || '').includes('no control group') && (document.body.innerText || '').includes('independent person') && (document.body.innerText || '').includes('measurement error has not been measured');"), "the report prints its limits and names the unmeasured error");

  section("print and local network");
  const pages = await pdfPages(PDF);
  check(fs.existsSync(PDF) && fs.statSync(PDF).size > 1000, "the report produced a printable PDF");
  check(pages === 1, `the report prints as one A4 page (found ${pages})`);
  const external = await p.evaluate("return performance.getEntriesByType('resource').map((entry) => entry.name).filter((name) => !name.startsWith(location.origin));");
  check(external.length === 0, `no evidence resource leaves this origin${external.length ? ` (${external.slice(0, 3).join(", ")})` : ""}`);
  check(await p.evaluate("return typeof OpenMindEvidence.report === 'function' && typeof OpenMindEvidence.record === 'function';"), "the evidence page uses the local evidence store");
  await p.goto(FORM);
  const formPages = await pdfPages(PDF);
  check(formPages === 1, `the paper pilot form prints one A4 page (found ${formPages})`);

  section("the test is bound to one learner");
  await p.goto(BASE);
  await p.evaluate("OpenMindClass.setActive('l1'); return true;");
  await p.goto(TEST + "?lesson=equivalent-foundations&phase=pre");
  await p.waitFor("return !!document.querySelector('#evidence-form [data-q]');", "the bound pre test form");
  check(await p.evaluate("return (document.getElementById('test-learner') || {}).textContent.includes('Asha');"), "the test names the learner it belongs to");
  await p.evaluate(`[${JSON.stringify(answersFor(4))}].flat().forEach((value, i) => { const el = document.querySelectorAll('#evidence-form [data-q]')[i]; el.value = value || 'x'; }); return true;`);
  await p.evaluate("OpenMindClass.setActive('l2'); return true;");
  await click(p, "document.querySelector('#evidence-form button[type=submit]')", "save after a learner switch");
  await waitText(p, "active learner changed");
  check(await p.evaluate("return !OpenMindEvidence.preFor('equivalent-foundations', 'l1') && !OpenMindEvidence.preFor('equivalent-foundations', 'l2');"), "a learner switch does not save the test to either learner");
  const storageReason = await p.evaluate(`
    OpenMindClass.setActive('l3');
    const original = Storage.prototype.setItem;
    let reason = '';
    try {
      Storage.prototype.setItem = function () { throw new Error('full'); };
      reason = OpenMindEvidence.record('pre', 'equivalent-foundations', ${JSON.stringify(answersFor(4))}, 'l3').reason;
    } finally { Storage.prototype.setItem = original; }
    return reason;
  `);
  check(storageReason === "storage", "a failed write is reported as a storage error, not as saved");
  check(await p.evaluate("return !OpenMindEvidence.preFor('equivalent-foundations', 'l3');"), "a failed write leaves no visible result");

  section("lesson links the pre and post tests");
  await p.goto(BASE);
  await p.evaluate("OpenMindClass.setActive('l3'); return true;");
  await p.goto(LESSON2);
  await waitText(p, "Before we start");
  check(await p.evaluate("return !!document.querySelector('.evidence-callout a[href*=\"phase=pre\"]');"), "the lesson offers the pre test before the start check");
  await screenshot(320, `${SHOTS}/school-evidence-lesson-pre-320.png`);
  await screenshot(1440, `${SHOTS}/school-evidence-lesson-pre-1440.png`);
  await p.evaluate(`
    localStorage.setItem('openmind:school:equivalent:v1:learner:l3', JSON.stringify({
      v: 1, lessonId: 'equivalent-foundations', lessonVersion: '0.2.0', stepId: 'mastery',
      startedAt: 1800000010000, updatedAt: 1800000011000, completed: true,
      gate: { answers: {}, index: 6, submitted: true, score: 6, passed: true, failedSkills: [] },
      mastery: { passed: true, score: 6, total: 6, needed: 5, attempts: 1, at: 1800000011000 }
    }));
    return true;
  `);
  await p.goto(LESSON2);
  await waitText(p, "You passed the exit check");
  check(await p.evaluate("return !!document.querySelector('a[href*=\"phase=post\"]');"), "the passed gate offers the post test");
  await screenshot(320, `${SHOTS}/school-evidence-lesson-post-320.png`);

  section("six widths");
  await p.evaluate("OpenMindClass.setActive('l1'); return true;");
  await p.goto(TEST + "?lesson=equivalent-foundations&phase=pre");
  await p.waitFor("return !!document.querySelector('#evidence-form [data-q]');", "the wide test form");
  await widthChecks("pre test", "school-evidence-test");
  await p.goto(REPORT + "?lesson=" + LESSON);
  await p.waitFor("return !!document.querySelector('#gain-report .report-table');", "the wide report");
  await widthChecks("learning gain report", "school-evidence-report");

  section("pre test is refused after the lesson starts");
  await p.goto(BASE);
  await p.evaluate(`OpenMindClass.setRoster(${JSON.stringify([...names, "Dev"])}); OpenMindClass.setActive('l4'); return true;`);
  await p.goto(LESSON1);
  await waitText(p, "Before we start");
  await choose("start-d1", "a");
  await waitText(p, "Correct");
  await p.goto(LESSON1);
  await waitText(p, "Before we start");
  check(await p.evaluate("return (document.body.innerText || '').includes('No pre test was saved before this lesson started');"), "a started lesson warns that a missing pre test cannot show a gain");
  await p.goto(TEST + "?lesson=" + LESSON + "&phase=pre");
  await waitText(p, "The lesson has started");
  check(await p.evaluate("return !document.querySelector('#evidence-form');"), "a pre test opened after the lesson starts is refused");

  section("no class, this phone only");
  await p.goto(BASE);
  await p.evaluate("OpenMindClass.setRoster([]); return true;");
  await p.goto(TEST + "?lesson=" + LESSON + "&phase=pre");
  await waitText(p, "This phone");
  check(await p.evaluate("return !!document.querySelector('#evidence-form') && (document.body.innerText || '').includes('This phone · no class saved');"), "a test with no class is labelled for this phone and stays open");
  check(await p.evaluate("return OpenMindEvidence.record('pre', '" + LESSON + "', " + JSON.stringify(answersFor(3)) + ", 'l1').reason === 'learner';"), "a test with no class is not saved under an orphan key");
  check(errors.length === 0, `no uncaught page exception${errors.length ? ` (${errors[0].slice(0, 120)})` : ""}`);
} finally {
  await close();
}

console.log(`\n${passed} passed, ${failed} failed.`);
if (failed) process.exitCode = 1;
