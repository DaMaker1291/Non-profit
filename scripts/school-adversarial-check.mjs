#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE ADVERSARIAL AUDIT, ON THE BUILT COPY.
//
// This does not try to finish the school; it tries to break it. It uses one
// empty Chrome profile, cuts the network, and works on dist/school-static.
// The checks are the breaks a learner and a teacher can actually cause:
// double taps, reloads, Back, keyboard-only use, a sideways phone, a class of
// 60, two learners on one phone, rubbish in a typed box, a review opened in two
// tabs, and every printable at 320px and desktop width.
//
// It does not open the lesson answer key for the learner checks. The guided
// answer is reached only through the lesson's own feedback.
//
//   node scripts/school-adversarial-check.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { launchChrome, pageFor, setNetworkOffline, sleep } from "./browser.mjs";

const OUT = path.resolve("dist/school-static");
const PROFILE = "/tmp/openmind-school-adversarial";
const SHOTS = "/tmp/openmind-adversarial-shots";
const file = (name) => pathToFileURL(path.join(OUT, "school", name)).href;
const LESSON = file("lesson.html") + "?lesson=fractions/lesson.json";
const TEST = file("evidence/test.html");
const REPORT = file("evidence/report.html");
const TEACHER = file("teacher/index.html");
const ANSWER = file("teacher/answer-key.html");
const PROGRESS = file("teacher/progress.html");
const START = pathToFileURL(path.join(OUT, "index.html")).href;
const lessonData = JSON.parse(fs.readFileSync(path.join(OUT, "school/fractions/lesson.json"), "utf8"));
const BANK = (() => {
  const sandbox = { window: {} };
  new Function("window", fs.readFileSync(path.join(OUT, "school/evidence/tests.js"), "utf8"))(sandbox.window);
  return sandbox.window.OpenMindTests.lessons["fractions-foundation"];
})();

let passed = 0;
let failed = 0;
const notes = [];
const check = (ok, message) => {
  if (ok) { passed++; console.log(`   ✓ ${message}`); }
  else { failed++; console.log(`   ✗ FAIL: ${message}`); }
};
const note = (message) => { notes.push(message); console.log(`   ! OPEN: ${message}`); };
const section = (name) => console.log(`\n▸ ${name}`);
const waitText = (p, text) => p.waitFor(
  `return (document.body.innerText || "").toLowerCase().includes(${JSON.stringify(String(text).toLowerCase())});`,
  text,
);
const bodyText = (p) => p.evaluate("return document.body.innerText || '';");
const width = (p) => p.evaluate("return { screen: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth };");

async function clickAt(send, x, y, count = 1) {
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
  await send("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "left", clickCount: count });
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", clickCount: count });
}
async function centerOf(p, selector) {
  return p.evaluate(`const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };`);
}
async function tabTo(send, p, selector, max = 80) {
  await p.evaluate("if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); window.scrollTo(0,0); return true;");
  for (let i = 0; i < max; i++) {
    await send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 });
    const hit = await p.evaluate(`return !!(document.activeElement && document.activeElement.matches && document.activeElement.matches(${JSON.stringify(selector)}));`);
    if (hit) return true;
  }
  return false;
}
async function enter(send) {
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13, text: "\r", unmodifiedText: "\r" });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13 });
}
async function pdfPages(send, filePath) {
  const pdf = await send("Page.printToPDF", {
    printBackground: true, preferCSSPageSize: true,
    paperWidth: 8.27, paperHeight: 11.69, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0,
  });
  const bytes = Buffer.from(pdf.data, "base64");
  fs.writeFileSync(filePath, bytes);
  return (bytes.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
}
async function printShot(send, filePath) {
  await send("Emulation.setEmulatedMedia", { media: "print" });
  const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  fs.writeFileSync(filePath, Buffer.from(shot.data, "base64"));
  await send("Emulation.setEmulatedMedia", { media: "screen" });
}

execFileSync(process.execPath, ["scripts/build-school-static.mjs"], { stdio: "inherit" });
fs.mkdirSync(SHOTS, { recursive: true });
fs.rmSync(PROFILE, { recursive: true, force: true });
const chrome = await launchChrome({ width: 320, height: 900, userDataDir: PROFILE });
const { send, close } = chrome;
const p = pageFor(send);

try {
  await send("Network.enable");
  await setNetworkOffline(send, true);

  // ── Hat 1: the learner who tries to get stuck ────────────────────────────
  section("learner: first screen, double tap, 320px");
  await p.goto(LESSON);
  await waitText(p, "Two short questions first");
  check((await width(p)).scroll <= (await width(p)).screen, "the first screen has no sideways scroll at 320px");
  const start = await p.rectOf('document.querySelector("[data-action=skip-pre]")');
  check(!!start && start.inView, "the first action on the first screen is Start learning and can be reached by scrolling");
  await clickAt(send, start.x, start.y, 1);
  await sleep(40);
  await clickAt(send, start.x, start.y, 2);
  await sleep(450);
  const afterDouble = await p.evaluate(`const raw = localStorage.getItem("openmind:school:fractions:v1"); const s = raw ? JSON.parse(raw) : null;
    return { href: location.href, step: s && s.stepId, answers: s && s.answers ? Object.keys(s.answers) : [], feedback: !!document.querySelector("#feedback") };`);
  check(afterDouble.step === "start-check" && afterDouble.answers.length === 0,
    `a double tap on Start learning does not answer the next question (step ${afterDouble.step}, answers ${afterDouble.answers.length}, page ${afterDouble.href})`);

  section("learner: wrong tap, reload mid-question, repair and Back");
  await p.clickExpr('document.querySelectorAll(".option")[0]', "the first entry answer");
  await sleep(300);
  check(await p.evaluate("return !!document.querySelector('#feedback');"), "a wrong tap shows feedback and does not crash");
  const firstAnswer = await p.evaluate(`const raw = localStorage.getItem("openmind:school:fractions:v1"); const s = raw ? JSON.parse(raw) : null; return s && Object.keys(s.answers).length;`);
  await p.goto(LESSON);
  await waitText(p, "Before we start");
  const resumed = await p.evaluate(`const raw = localStorage.getItem("openmind:school:fractions:v1"); const s = raw ? JSON.parse(raw) : null;
    return { step: s && s.stepId, answers: s && Object.keys(s.answers).length, feedback: !!document.querySelector("#feedback") };`);
  check(resumed.answers === firstAnswer && resumed.feedback, `reload mid-question keeps the answer and the feedback (${resumed.answers} answer)`);
  await p.clickExpr('document.querySelector("[data-action=next-question]")', "next question");
  await sleep(320);
  await p.clickExpr('document.querySelectorAll(".option")[0]', "the second entry answer");
  await sleep(320);
  await p.clickExpr('document.querySelector("[data-action=next-question]")', "see the entry result");
  await sleep(320);
  await p.goto(LESSON);
  await waitText(p, "Before we start");
  const repairLink = await p.evaluate("return !!document.querySelector('[data-action=go][data-next=repair]');");
  check(repairLink || (await p.evaluate("return !!document.querySelector('[data-action=next]')")), "the failed entry check offers a repair, not a dead end");
  if (repairLink) {
    await p.clickExpr('document.querySelector("[data-action=go][data-next=repair]")', "the repair");
    await sleep(320);
    await p.goto(LESSON + "?repair=equivalent&return=" + encodeURIComponent(LESSON));
    await waitText(p, "Short repair");
    const repairBack = await p.evaluate("return !!document.querySelector('.repair-banner a.btn');");
    check(repairBack, "reloading mid-repair keeps the short-repair banner and its way back");
    if (repairBack) {
      await p.clickExpr('document.querySelector(".repair-banner a.btn")', "Back from the repair");
      await sleep(320);
      check(!(await p.evaluate("return !!document.querySelector('.repair-banner')")), "Back from the repair returns to the lesson without a loop");
    }
  }

  section("learner: close and reopen, test draft, keyboard only");
  await p.goto(LESSON);
  await waitText(p, "Before we start");
  await p.goto("about:blank");
  await p.goto(LESSON);
  await waitText(p, "Before we start");
  const afterClose = await p.evaluate(`const raw = localStorage.getItem("openmind:school:fractions:v1"); const s = raw ? JSON.parse(raw) : null;
    return { answers: s && s.answers ? Object.keys(s.answers).length : 0, feedback: !!document.querySelector("#feedback") || (document.body.innerText || "").includes("Check result") };`);
  check(afterClose.answers >= 1 || afterClose.feedback, `closing and reopening keeps the answered question on the entry check (${afterClose.answers} answer)`);
  await p.evaluate("localStorage.removeItem('openmind:school:fractions:v1'); return true;");
  await p.goto(TEST + "?lesson=fractions-foundation&phase=pre");
  await waitText(p, "Before the lesson");
  await p.evaluate(`document.querySelectorAll("#evidence-form [data-q]").forEach((el, i) => { el.value = "draft-" + i; el.dispatchEvent(new Event("input", { bubbles: true })); }); return true;`);
  await p.goto(TEST + "?lesson=fractions-foundation&phase=pre");
  await p.waitFor("return !!document.querySelector('#evidence-form [data-q]');", "the restored test form");
  check(await p.evaluate("return document.querySelectorAll('#evidence-form [data-q]')[0].value === 'draft-0';"), "reload mid-test puts the earlier answers back");
  await p.evaluate(`const values = ["1/0", "abc", "0/5", "x".repeat(600), "🙂"]; const inputs = document.querySelectorAll("#evidence-form [data-q]");
    inputs.forEach((el, i) => { el.value = values[i] || ""; el.dispatchEvent(new Event("input", { bubbles: true })); }); return true;`);
  await p.clickExpr("document.querySelector('#submit-test')", "save the rubbish test");
  await sleep(350);
  check(await p.evaluate("return (document.body.innerText || '').includes('Answer all');"), "a test with blank typed boxes is refused, not saved");
  check((await width(p)).scroll <= (await width(p)).screen, "a 600-character test answer does not widen the 320px page");

  await p.evaluate("localStorage.removeItem('openmind:school:fractions:v1'); return true;");
  await p.goto(LESSON);
  await waitText(p, "Two short questions first");
  check(await tabTo(send, p, '[data-action="skip-pre"]'), "Tab reaches Start learning");
  await enter(send);
  await sleep(350);
  check(await p.evaluate("return !document.querySelector('[data-action=skip-pre]')"), "Enter on Start learning moves the lesson forward");
  check(await tabTo(send, p, ".option"), "Tab reaches an answer button");
  await enter(send);
  await sleep(350);
  check(await p.evaluate("return !!document.querySelector('#feedback');"), "Enter answers the question with no mouse");
  const sideways = await send("Emulation.setDeviceMetricsOverride", { width: 640, height: 320, deviceScaleFactor: 1, mobile: true });
  await p.goto(LESSON);
  await waitText(p, "Before we start");
  check((await width(p)).scroll <= (await width(p)).screen, "a sideways phone at 640x320 has no sideways scroll");
  await send("Emulation.clearDeviceMetricsOverride", sideways);

  section("learner: no-class test and no-class lesson cannot be credited to a later class");
  await p.evaluate("localStorage.removeItem('openmind:school:fractions:v1'); OpenMindClass.setRoster([]); return true;");
  await p.goto(TEST + "?lesson=fractions-foundation&phase=pre");
  await waitText(p, "Before the lesson");
  const noClassLearner = await p.evaluate(`OpenMindClass.setRoster(["A"]); return OpenMindClass.activeId();`);
  await p.evaluate(`document.querySelectorAll("#evidence-form [data-q]").forEach((el) => { el.value = "1"; el.dispatchEvent(new Event("input", { bubbles: true })); }); true;`);
  await p.clickExpr("document.querySelector('#submit-test')", "save the form after a class was added");
  await sleep(400);
  const noClassNote = await p.evaluate("return (document.body.innerText || '').includes('Another tab') || (document.body.innerText || '').includes('another tab') || (document.body.innerText || '').includes('not saved');");
  check(noClassNote, "a no-class test refuses to save after a class appears");
  check(await p.evaluate(`return !OpenMindEvidence.preFor("fractions-foundation", ${JSON.stringify(noClassLearner)});`), "the no-class test is not under the new class learner");

  await p.evaluate(`OpenMindClass.setRoster([]); localStorage.removeItem("openmind:school:fractions:v1"); return true;`);
  await p.goto(LESSON);
  await waitText(p, "Two short questions first");
  await p.evaluate("document.querySelector('[data-action=skip-pre]').click(); return true;");
  await sleep(320);
  const lessonLearner = await p.evaluate(`OpenMindClass.setRoster(["A"]); return OpenMindClass.activeId();`);
  await p.evaluate("document.querySelectorAll('.option')[0].click(); return true;");
  await sleep(320);
  const lessonCredited = await p.evaluate(`return Object.keys(OpenMindClass.readLearner(${JSON.stringify(lessonLearner)}).attempts).length;`);
  check(lessonCredited === 0, "a lesson opened with no class does not credit a class added later");

  section("learner: class ids are never reused after a removal");
  const ids = await p.evaluate(`OpenMindClass.setRoster(["A","B","C"]);
    const before = OpenMindClass.learners().map((x) => x.id);
    OpenMindClass.setActive("l3");
    OpenMindClass.recordAttempt({ lessonId: "fractions-foundation", skill: "read-fraction", correct: false });
    OpenMindClass.setRoster(["A","B"]);
    OpenMindClass.setRoster(["A","B","D"]);
    const after = OpenMindClass.learners();
    return { before, after, c: OpenMindClass.readLearner("l3"), d: after[2] ? OpenMindClass.readLearner(after[2].id) : null };`);
  check(new Set(ids.after.map((x) => x.id)).size === ids.after.length, "every learner in the roster has a unique id");
  check(ids.after[2] && ids.after[2].id !== "l3", "a new learner after a removal does not receive the removed learner's id");
  check(!ids.d || !ids.d.attempts || Object.keys(ids.d.attempts).length === 0, "the new learner does not inherit the removed learner's answers");

  section("learner: two learners in a row");
  const pair = await p.evaluate(`OpenMindClass.setRoster(["Asha","Ben"]); const list = OpenMindClass.learners(); OpenMindClass.setActive(list[0].id); return list;`);
  const ashaId = pair[0].id;
  const benId = pair[1].id;
  await p.goto(LESSON);
  await waitText(p, "Two short questions first");
  await p.evaluate("document.querySelector('[data-action=skip-pre]').click(); return true;");
  await sleep(320);
  await p.evaluate("document.querySelectorAll('.option')[0].click(); return true;");
  await sleep(320);
  const ashaAnswer = await p.evaluate(`const raw = localStorage.getItem(${JSON.stringify("openmind:school:fractions:v1:learner:" + ashaId)}); const s = raw ? JSON.parse(raw) : null; return s && Object.keys(s.answers).length;`);
  await p.evaluate(`OpenMindClass.setActive(${JSON.stringify(benId)}); return true;`);
  await p.goto(LESSON);
  await waitText(p, "Two short questions first");
  const ben = await p.evaluate(`const raw = localStorage.getItem(${JSON.stringify("openmind:school:fractions:v1:learner:" + benId)}); const s = raw ? JSON.parse(raw) : null;
    return { answers: s ? Object.keys(s.answers).length : 0, feedback: !!document.querySelector("#feedback") };`);
  check(ashaAnswer === 1, "the first learner's answer is saved");
  check(ben.answers === 0 && !ben.feedback, "the second learner opens a fresh lesson with none of the first learner's answers");
  await p.goto(TEST + "?lesson=fractions-foundation&phase=pre");
  await waitText(p, "Before the lesson");
  check(await p.evaluate("return (document.body.innerText || '').includes('Learner: Ben');"), "the second learner's test is labelled for Ben");
  await p.goto(REPORT + "?lesson=fractions-foundation");
  await p.waitFor("return !!document.querySelector('#gain-report .report-table');", "the class report");
  const reportText = await bodyText(p);
  check(reportText.includes("Anyone using this device can see these scores.") && reportText.includes("Answers are not shown."), "the class report says anyone using this device can see the scores and that answers are not shown");
  await send("Emulation.setEmulatedMedia", { media: "print" });
  const reportPrintVisible = await p.evaluate(`const el = document.querySelector('#gain-report');
    let node = el;
    while (node) { if (getComputedStyle(node).display === 'none') return false; node = node.parentElement; }
    return !!el && (el.innerText || '').includes('What this report does not prove');`);
  await send("Emulation.setEmulatedMedia", { media: "screen" });
  check(reportPrintVisible, "the class report is visible in print, not a blank sheet");
  console.log("   · ACCEPTED: the class report stays open without a sign-in. It is for shared devices in low-resource schools, and a forgotten teacher password would lock the class out of its own scores.");

  section("learner: rubbish in typed boxes and 320px wrapping");
  const stateKey = "openmind:school:fractions:v1:learner:" + benId;
  await p.goto(LESSON);
  await p.waitFor("return !!document.querySelector('#app');", "a lesson page for state setup");
  await p.evaluate(`localStorage.setItem(${JSON.stringify(stateKey)}, JSON.stringify({
    v: 1, lessonId: "fractions-foundation", lessonVersion: ${JSON.stringify(lessonData.version)},
    stepId: "guided-one-step", cursors: {}, page: { "guided-one-step": 99 }, answers: {}, hintUsed: {}, gate: { answers: {}, index: 0, submitted: false },
    reviewReturn: null, mastery: null, completed: false, skillMisses: {}, reveal: {}, preSkipped: true, retry: null, slow: null, updatedAt: Date.now()
  })); return true;`);
  await p.goto(LESSON);
  await waitText(p, "One step");
  const guided = "#guided-input";
  const rubbish = ["1/0", "abc", "0/5", "x".repeat(600), "🙂", ""];
  let guidedOk = true;
  for (const value of rubbish) {
    await p.evaluate(`const el = document.querySelector(${JSON.stringify(guided)}); el.value = ${JSON.stringify(value)}; el.dispatchEvent(new Event("input", { bubbles: true })); return true;`);
    await p.evaluate("document.querySelector('[data-action=guided-check]').click(); return true;");
    await sleep(220);
    const ok = await p.evaluate("return !!document.querySelector('#app');");
    if (!ok) guidedOk = false;
  }
  check(guidedOk, "six kinds of rubbish do not remove the guided screen");
  const longHistory = await p.evaluate(`const history = document.querySelector(".attempt-history"); const input = document.querySelector(${JSON.stringify(guided)});
    return { history: !!history, page: document.documentElement.scrollWidth, screen: document.documentElement.clientWidth, historyWidth: history ? history.scrollWidth : 0 };`);
  check(longHistory.page <= longHistory.screen, `a 600-character unbroken answer does not create sideways scroll (${longHistory.page}/${longHistory.screen})`);

  section("learner: no pre test, post test, no gain");
  await p.evaluate(`OpenMindClass.setActive(${JSON.stringify(benId)}); localStorage.setItem(${JSON.stringify("openmind:school:fractions:v1:learner:" + benId)}, JSON.stringify({
    v: 1, lessonId: "fractions-foundation", lessonVersion: ${JSON.stringify(lessonData.version)}, stepId: "mastery",
    cursors: {}, answers: {}, hintUsed: {}, gate: { answers: {}, index: 0, submitted: true, passed: true, score: 6 },
    reviewReturn: null, mastery: { passed: true, score: 6, total: 6, needed: 5, attempts: 1, at: Date.now() }, completed: true,
    skillMisses: {}, reveal: {}, preSkipped: true, retry: null, slow: null, updatedAt: Date.now()
  })); return true;`);
  await p.goto(TEST + "?lesson=fractions-foundation&phase=post");
  await waitText(p, "After the lesson");
  check(await p.evaluate("return !!document.querySelector('#evidence-form');"), "the post test opens after the exit check");
  await p.evaluate(`document.querySelectorAll("#evidence-form .evidence-item").forEach((item) => { const b = item.querySelector("[data-test-choice]"); if (b) b.click(); }); return true;`);
  await sleep(250);
  await p.clickExpr("document.querySelector('#submit-test')", "save the post test");
  await waitText(p, "Post test saved");
  const post = await p.evaluate(`return OpenMindEvidence.postFor("fractions-foundation", ${JSON.stringify(benId)});`);
  check(post && post.score >= 0, `the post test is saved under Ben (${post ? post.score : "none"}/${post ? post.total : "none"})`);
  check(await p.evaluate(`return !OpenMindEvidence.postFor("fractions-foundation", ${JSON.stringify(ashaId)});`), "Ben's post test is not saved under Asha");
  await p.goto(REPORT + "?lesson=fractions-foundation");
  await p.waitFor("return !!document.querySelector('#gain-report .report-table');", "the no-pre report");
  const noPreText = await bodyText(p);
  check(noPreText.includes("No pre test"), "the report names the missing pre test");
  check(noPreText.includes("No gain to compare"), "the report shows no gain for the learner with no pre test");
  check(!/Gained [1-9]/.test(noPreText), "the report does not claim a gain with no paired pre test");

  // ── Hat 2: the teacher who tries to run and print a class of 60 ──────────
  section("teacher: 60 learners, paging, reteach, answer key");
  const sixty = Array.from({ length: 60 }, (_, i) => "Learner " + String(i + 1).padStart(2, "0"));
  await p.goto(TEACHER);
  await waitText(p, "Teacher");
  await p.evaluate(`OpenMindClass.setRoster(${JSON.stringify(sixty)}); return true;`);
  await p.goto(TEACHER);
  await waitText(p, "Teacher");
  const teacher = await p.evaluate(`return {
    tabs: document.querySelectorAll("#group-tabs button").length,
    rows: document.querySelectorAll("#class-body tr").length,
    active: document.querySelectorAll("#active-learner option").length,
    reteach: !!document.querySelector("#reteach-list"),
    answer: !!document.querySelector('a[href*="answer-key"]')
  };`);
  check(teacher.tabs === 3, `the class page pages 60 learners in 3 groups (${teacher.tabs})`);
  check(teacher.rows === 20, `the first group shows 20 rows (${teacher.rows})`);
  check(teacher.active === 60, `the active learner select has all 60 names (${teacher.active})`);
  await p.evaluate("document.querySelectorAll('#group-tabs button')[2].click(); return true;");
  await sleep(250);
  check(await p.evaluate("return document.querySelectorAll('#class-body tr').length === 20 && document.querySelector('#class-body').innerText.includes('Learner 60');"), "the third group shows rows 41–60 including the last learner");
  check(await p.evaluate("return !!document.querySelector('#reteach-list') && !!document.querySelector('a[href*=\"answer-key\"]');"), "the reteach list and an answer-key link are present");
  await p.goto(ANSWER + "?lesson=fractions-foundation");
  await p.waitFor("return !!document.querySelector('#answer-sheet .key-q');", "the answer key");
  check(await p.evaluate("return document.querySelectorAll('#answer-sheet .key-q').length === 21;"), "the answer key has all 21 questions");
  await p.goto(PROGRESS);
  await p.waitFor("return !!document.querySelector('#progress-sheet .teacher-table tbody tr');", "the progress sheet");
  const progress = await p.evaluate(`return { rows: document.querySelectorAll('#progress-sheet tbody tr').length, text: document.body.innerText };`);
  check(progress.rows === 60, `the class progress sheet has all 60 rows (${progress.rows})`);
  check(await p.evaluate("return document.querySelectorAll('#progress-sheet .progress-page').length === 2;"), "the class progress sheet is two pages in the page, not one small page");
  check(await p.evaluate("const pages = [...document.querySelectorAll('#progress-sheet .progress-page')]; return pages.length === 2 && /Page 1 of 2/.test(pages[0].innerText) && /Page 2 of 2/.test(pages[1].innerText) && pages[1].querySelector('thead').innerText.includes('Learner');"), "both progress pages carry a page number and the second page repeats the Learner column heading");
  check((await width(p)).scroll <= (await width(p)).screen, "the 60-row progress sheet has no sideways scroll at 320px");

  section("teacher: print every printable at 320px and desktop width");
  const prints = [];
  async function printPage(name, url, setup) {
    const results = {};
    for (const w of [320, 1440]) {
      await send("Emulation.setDeviceMetricsOverride", { width: w, height: 900, deviceScaleFactor: 1, mobile: w === 320 });
      await p.goto(url);
      if (setup) await setup();
      await sleep(250);
      // The print preview uses A4, not the screen width; print at 794px (8.27in at 96dpi).
      await send("Emulation.setDeviceMetricsOverride", { width: 794, height: 1123, deviceScaleFactor: 1, mobile: false });
      await send("Emulation.setEmulatedMedia", { media: "print" });
      await sleep(200);
      results[w] = await pdfPages(send, path.join(SHOTS, name + "-" + w + ".pdf"));
      await send("Emulation.setEmulatedMedia", { media: "screen" });
    }
    await send("Emulation.clearDeviceMetricsOverride");
    prints.push({ name, ...results });
    return results;
  }
  const answerPages = await printPage("answer-key", ANSWER + "?lesson=fractions-foundation", async () => {
    await p.waitFor("return !!document.querySelector('#answer-sheet .key-q');", "the answer key sheet");
  });
  await send("Emulation.setEmulatedMedia", { media: "print" });
  const answerPrintVisible = await p.evaluate(`const el = document.querySelector('#answer-sheet');
    let node = el;
    while (node) { if (getComputedStyle(node).display === 'none') return false; node = node.parentElement; }
    return !!el && document.querySelectorAll('#answer-sheet .key-q').length === 21;`);
  await send("Emulation.setEmulatedMedia", { media: "screen" });
  check(answerPrintVisible, "the answer key is visible in print, not a blank sheet");
  const progressPages = await printPage("progress", PROGRESS, async () => {
    await p.waitFor("return !!document.querySelector('#progress-sheet .progress-page');", "the progress sheet page sections");
  });
  await send("Emulation.setEmulatedMedia", { media: "print" });
  const progressPrintVisible = await p.evaluate(`const pages = [...document.querySelectorAll('#progress-sheet .progress-page')];
    const visible = (el) => { let node = el; while (node) { if (getComputedStyle(node).display === 'none') return false; node = node.parentElement; } return true; };
    return pages.length === 2 && visible(pages[0]) && visible(pages[1]) && pages[0].innerText.includes('Page 1 of 2') && pages[1].innerText.includes('Page 2 of 2');`);
  await send("Emulation.setEmulatedMedia", { media: "screen" });
  check(progressPrintVisible, "both progress pages are visible in print, not a blank sheet");
  const lessonPages = await printPage("lesson-teacher", LESSON, async () => {
    await p.waitFor("return !!document.querySelector('#print-sheet .print-head h1');", "the lesson teacher print sheet");
    await p.evaluate("document.body.setAttribute('data-print','teacher'); return true;");
  });
  const worksheetPages = await printPage("worksheet", LESSON, async () => {
    await p.waitFor("return !!document.querySelector('#worksheet-sheet .ws-head h1');", "the worksheet print sheet");
    await p.evaluate("document.body.setAttribute('data-print','worksheet'); return true;");
  });
  check(answerPages[320] === 1 && answerPages[1440] === 1, `the answer key prints one A4 page at both widths (${answerPages[320]}/${answerPages[1440]})`);
  check(progressPages[320] === 2 && progressPages[1440] === 2, `the 60-row progress sheet prints two A4 pages at both widths (${progressPages[320]}/${progressPages[1440]})`);
  console.log(`   · the 60-row progress sheet prints on ${progressPages[320]} A4 pages at both widths; the DOM has all 60 rows in two page sections.`);
  if (lessonPages[320] !== 1 || lessonPages[1440] !== 1) note(`the lesson teacher sheet prints on ${lessonPages[320]}/${lessonPages[1440]} A4 pages, not one, though the start page says each sheet is one A4 page.`);
  if (worksheetPages[320] !== 1 || worksheetPages[1440] !== 1) note(`the worksheet prints on ${worksheetPages[320]}/${worksheetPages[1440]} A4 pages, not one, though the start page says each sheet is one A4 page.`);
  await send("Emulation.setDeviceMetricsOverride", { width: 320, height: 900, deviceScaleFactor: 1, mobile: true });
  await p.goto(ANSWER + "?lesson=fractions-foundation");
  await waitText(p, "Teacher answer key");
  await printShot(send, path.join(SHOTS, "answer-320-print.png"));
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await p.goto(ANSWER + "?lesson=fractions-foundation");
  await waitText(p, "Teacher answer key");
  await printShot(send, path.join(SHOTS, "answer-1440-print.png"));
  await send("Emulation.setDeviceMetricsOverride", { width: 320, height: 900, deviceScaleFactor: 1, mobile: true });
  await p.goto(PROGRESS);
  await waitText(p, "Class progress");
  await printShot(send, path.join(SHOTS, "progress-320-print.png"));
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await p.goto(PROGRESS);
  await waitText(p, "Class progress");
  await printShot(send, path.join(SHOTS, "progress-1440-print.png"));
  await send("Emulation.clearDeviceMetricsOverride");

  section("teacher: duplicate names, review lock, future date, no false gain");
  await p.goto(TEACHER);
  await waitText(p, "Teacher");
  await p.evaluate("document.querySelector('#roster-input').value = 'A\\nA'; return true;");
  await p.clickExpr("document.querySelector('#save-class')", "save the duplicate class");
  await sleep(250);
  check(await p.evaluate("return (document.body.innerText || '').toLowerCase().includes('different name');"), "the class page refuses duplicate learner names with a visible reason");
  await p.goto(TEACHER);
  await waitText(p, "Teacher");
  const form = await p.evaluate("return !!document.querySelector('[data-review-form]');");
  check(form, "the review form is open for an unreviewed lesson");
  if (form) {
    const nameSel = 'document.querySelector("[data-review-form] [name=name]")';
    await p.typeInto(nameSel, "Ms Rao", "the teacher name");
    await p.evaluate("const el = document.querySelector('[data-review-form] [name=date]'); el.value = '2026-12-11'; el.dispatchEvent(new Event('input', { bubbles: true })); return true;");
    await p.clickExpr("document.querySelector('[data-review-form] button[type=submit]')", "save the review");
    await sleep(350);
    check(await p.evaluate("return !document.querySelector('[data-review-form=fractions-foundation]');"), "after one save that lesson's review form is gone");
    const locked = await p.evaluate(`const first = OpenMindTeacher.reviewFor("fractions-foundation");
      const second = OpenMindTeacher.mark({ lessonId: "fractions-foundation", name: "Other Teacher", date: "2026-12-10", version: "x" });
      return { first, second, now: OpenMindTeacher.reviewFor("fractions-foundation") };`);
    check(locked.second && locked.second.locked && locked.now.name === "Ms Rao", "a second save in a stale tab cannot change the name or date");
    const future = await p.evaluate(`return OpenMindTeacher.mark({ lessonId: "equivalent-foundations", name: "Ms Rao", date: "2099-01-01", version: "x" });`);
    check(!future || !future.locked, "a review date in the future is not accepted");
  }
  await p.goto(PROGRESS);
  await waitText(p, "Class progress");
  const progressGain = await bodyText(p);
  check(progressGain.includes("not a learning-gain claim"), "the progress sheet says it is not a learning-gain claim");
  await p.goto(REPORT + "?lesson=fractions-foundation");
  await p.waitFor("return !!document.querySelector('#gain-report .report-table');", "the report for the no-gain check");
  const reportAll = await bodyText(p);
  check(reportAll.includes("Do not use one number as proof"), "the report warns that a gain is not proof the lesson caused it");
  check(reportAll.includes("No pre test"), "the report shows the no-pre learner instead of inventing a gain");

  // ── A slow first load, then a cut connection ─────────────────────────────
  section("learner: slow first load and a cut connection");
  const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".webmanifest": "application/manifest+json; charset=utf-8", ".png": "image/png" };
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://127.0.0.1");
    let target = path.join(OUT, decodeURIComponent(url.pathname));
    if (url.pathname.endsWith("/")) target = path.join(target, "index.html");
    if (!target.startsWith(OUT)) { res.writeHead(403); res.end(); return; }
    fs.readFile(target, (error, data) => {
      if (error) { res.writeHead(404); res.end("not found"); return; }
      res.writeHead(200, { "content-type": MIME[path.extname(target)] || "application/octet-stream" });
      res.end(data);
    });
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  const served = `http://127.0.0.1:${port}/school/lesson.html?lesson=fractions/lesson.json`;
  await setNetworkOffline(send, false);
  await send("Network.emulateNetworkConditions", { offline: false, latency: 350, downloadThroughput: 50000, uploadThroughput: 20000, connectionType: "cellular3g" });
  const slowStart = Date.now();
  await p.goto(served);
  await waitText(p, "Two short questions first");
  const slowSeconds = ((Date.now() - slowStart) / 1000).toFixed(1);
  check(true, `the first screen loads on a 50 KB/s connection in ${slowSeconds}s`);
  await p.evaluate("document.querySelector('[data-action=skip-pre]').click(); return true;");
  await sleep(320);
  await p.evaluate("document.querySelectorAll('.option')[0].click(); return true;");
  await sleep(320);
  // The first visit caches the home shell only; a lesson is kept when it is
  // opened. Wait for that save (it is a download, so it takes a moment on the
  // throttled connection) before the signal is cut, then prove it opens.
  for (let i = 0; i < 40; i++) {
    const saved = await p.evaluateAsync(`caches.open("openmind-school-v3").then((c) => c.match(${JSON.stringify(served)})).then(Boolean)`).catch(() => false);
    if (saved) break;
    await sleep(400);
  }
  await setNetworkOffline(send, true);
  let cut = { app: false, text: "" };
  try {
    await p.goto(served);
    await p.waitFor("return !!document.querySelector('#app');", "the lesson after the cut", 30000);
    cut = await p.evaluate("return { text: document.body.innerText, app: !!document.querySelector('#app') };");
  } catch (error) {
    cut = { app: false, text: String(error.message || error) };
  }
  check(cut.app, "after the connection is cut the lesson still opens (service worker or the page stays)");
  check(cut.text.includes("Saved place") || cut.text.includes("Correct") || cut.text.includes("Not yet") || cut.text.includes("Two short questions first") || cut.text.includes("Before we start"), "the cut did not leave an empty screen");
  server.close();

  // ── every tap choice, by brute force ──────────────────────────────────────
  section("learner: every tap choice on every question");
  await p.goto(TEACHER);
  await waitText(p, "Teacher");
  const firstId = await p.evaluate(`const list = OpenMindClass.learners(); OpenMindClass.setActive(list[0].id); return list[0].id;`);
  const firstKey = "openmind:school:fractions:v1:learner:" + firstId;
  const norm = (v) => String(v == null ? "" : v).trim().toLowerCase().replace(/\s+/g, "").replace(/\u2212/g, "-");
  const seed = async (stepId, cursor, extra) => {
    const state = {
      v: 1, lessonId: "fractions-foundation", lessonVersion: lessonData.version, stepId: stepId,
      cursors: { "start-check": 0, "repair-check": 0, practice: 0 }, answers: {}, hintUsed: {},
      gate: { answers: {}, index: 0, submitted: false, score: 0, passed: false, failedSkills: [] },
      reviewReturn: null, mastery: null, completed: false, skillMisses: {}, reveal: {}, preSkipped: true,
      retry: null, slow: null, updatedAt: Date.now(), ...extra
    };
    if (cursor != null && state.cursors) state.cursors[stepId] = cursor;
    // A teaching step is several screens; the answer box is on its last one.
    if (!state.page) state.page = {};
    state.page[stepId] = 99;
    await p.evaluate(`localStorage.setItem(${JSON.stringify(firstKey)}, ${JSON.stringify(JSON.stringify(state))}); return true;`);
    await p.goto(LESSON);
    await p.waitFor(stepId === "guided-one-step" ? "return !!document.querySelector('#guided-input');" : "return !!document.querySelector('.option');", "a question for the brute-force pass", 20000);
  };
  let bruteLesson = 0;
  let bruteMismatch = 0;
  let bruteCrashes = 0;
  const lessonSteps = Object.fromEntries(lessonData.steps.map((s) => [s.id, s]));
  const checkQuestion = async (step, q, selectState) => {
    for (const opt of q.options) {
      await seed(step.id, null, { gate: { answers: {}, index: selectState.index || 0, submitted: false } });
      // The practice and entry use the cursor; the gate uses gate.index.
      if (step.id === "mastery") {
        await p.evaluate(`const raw = localStorage.getItem(${JSON.stringify(firstKey)}); const s = JSON.parse(raw); s.cursors[${JSON.stringify(step.id)}] = 0; localStorage.setItem(${JSON.stringify(firstKey)}, JSON.stringify(s)); return true;`);
      }
      await p.evaluate(`const raw = localStorage.getItem(${JSON.stringify(firstKey)}); const s = JSON.parse(raw); s.stepId = ${JSON.stringify(step.id)};
        s.cursors[${JSON.stringify(step.id)}] = ${selectState.cursor};
        s.gate.index = ${selectState.index || 0};
        localStorage.setItem(${JSON.stringify(firstKey)}, JSON.stringify(s)); return true;`);
      await p.goto(LESSON);
      await p.waitFor("return !!document.querySelector('.option');", "the question option");
      const clicked = await p.evaluate(`const b = document.querySelector('.option[data-option=${JSON.stringify(opt.id)}]'); if (!b) return false; b.click(); return true;`);
      if (!clicked) { bruteCrashes++; continue; }
      await sleep(80);
      bruteLesson++;
      if (step.id === "mastery") {
        const stored = await p.evaluate(`const raw = localStorage.getItem(${JSON.stringify(firstKey)}); const s = JSON.parse(raw); return s && s.gate && s.gate.answers[${JSON.stringify(q.id)}];`);
        if (stored !== opt.id) bruteMismatch++;
      } else {
        const seen = await p.evaluate(`const raw = localStorage.getItem(${JSON.stringify(firstKey)}); const s = JSON.parse(raw); const a = s && s.answers[${JSON.stringify(q.id)}];
          return { choice: a && a.choice, correct: a && a.correct, verdict: (document.querySelector('#feedback .verdict') || {}).textContent || "" };`);
        if (!seen || seen.choice !== opt.id) bruteMismatch++;
        if (seen && (!!seen.correct !== !!opt.correct)) bruteMismatch++;
        if (seen && !seen.verdict) bruteMismatch++;
      }
    }
  };
  const startStep = lessonSteps["start-check"];
  for (let i = 0; i < startStep.questions.length; i++) await checkQuestion(startStep, startStep.questions[i], { cursor: i });
  const practiceStep = lessonSteps.practice;
  for (let i = 0; i < practiceStep.questions.length; i++) await checkQuestion(practiceStep, practiceStep.questions[i], { cursor: i });
  const gateStep = lessonSteps.mastery;
  for (let i = 0; i < gateStep.questions.length; i++) await checkQuestion(gateStep, gateStep.questions[i], { cursor: 0, index: i });
  let guidedChoices = 0;
  const guidedStep = lessonSteps["guided-one-step"];
  for (const choice of guidedStep.choices) {
    await seed("guided-one-step", null, {});
    await p.evaluate(`const b = [...document.querySelectorAll('[data-action=guided-choice]')].find((x) => x.getAttribute('data-value') === ${JSON.stringify(String(choice))}); if (!b) return false; b.click(); return true;`);
    await p.evaluate("document.querySelector('[data-action=guided-check]').click(); return true;");
    await sleep(100);
    guidedChoices++;
    const got = await p.evaluate(`const raw = localStorage.getItem(${JSON.stringify(firstKey)}); const s = raw ? JSON.parse(raw) : null; const a = s && s.answers["guided-one-step"];
      return { value: a && String(a.value), correct: a && a.correct };`);
    if (!got || got.value !== String(choice) || (!!got.correct !== (String(choice) === String(guidedStep.answer)))) bruteMismatch++;
  }
  check(bruteLesson === 2 * 4 + 9 * 4 + 6 * 4, `every tap choice on the 2 entry, 9 practice and 6 exit questions was accepted (${bruteLesson} taps)`);
  check(guidedChoices === 4, `every guided tap choice was checked (${guidedChoices})`);
  check(bruteMismatch === 0 && bruteCrashes === 0, `no tap was recorded as a different choice and none crashed (${bruteMismatch} mismatches, ${bruteCrashes} crashes)`);

  // The test page never shows a right answer; this only checks that each tap
  // fills the field with its own value and that the bank has one accepted choice.
  await p.evaluate(`OpenMindClass.setActive(${JSON.stringify(firstId)}); return true;`);
  await p.evaluate(`localStorage.removeItem(${JSON.stringify(firstKey)}); return true;`);
  await p.goto(TEST + "?lesson=fractions-foundation&phase=pre");
  await p.waitFor("return !!document.querySelector('#evidence-form');", "the test form for the brute-force pass");
  let testTaps = 0;
  let testMismatch = 0;
  let testCorrectChoices = 0;
  for (const item of BANK.items) {
    const accepted = [item.answer].concat(item.accept || []).map(norm);
    let correct = 0;
    for (let i = 0; i < item.choices.length; i++) {
      const button = await p.evaluate(`const b = document.querySelectorAll('[data-test-choice=${JSON.stringify(item.id)}]')[${i}];
        if (!b) return null; b.click(); return { value: b.getAttribute('data-value'), pressed: b.getAttribute('aria-pressed') };`);
      if (!button) { testMismatch++; continue; }
      testTaps++;
      const field = await p.evaluate(`return document.querySelector('#answer-${item.id}') ? document.querySelector('#answer-${item.id}').value : null;`);
      if (field !== button.value || button.pressed !== "true") testMismatch++;
      if (accepted.includes(norm(button.value))) correct++;
    }
    if (correct !== 1) testMismatch++;
    testCorrectChoices += correct;
  }
  check(testTaps === BANK.items.reduce((n, item) => n + item.choices.length, 0), `every tap choice on all 9 test items was clicked (${testTaps} taps)`);
  check(testMismatch === 0 && testCorrectChoices === BANK.items.length, `each test tap filled its own answer and each item has one accepted choice (${testMismatch} mismatches, ${testCorrectChoices} correct choices)`);
} finally {
  await close();
}

console.log(`\n${passed} passed, ${failed} failed, ${notes.length} open.`);
if (notes.length) {
  console.log("\nOPEN FINDINGS");
  for (const item of notes) console.log(" · " + item);
}
if (failed) process.exitCode = 1;
