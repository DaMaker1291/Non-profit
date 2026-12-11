#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE MASTERY ENGINE, WALKED LIKE A LEARNER.
//
// This is the browser proof for piece 4:
//   · a strong learner is placed ahead, at lesson 2, by the placement check;
//   · a weak learner fails lesson 2's gate, is sent to lesson 1's short repair,
//     and comes back to the same gate result with the place kept;
//   · the gate fails twice, shows the near miss, and only marks mastery on the
//     third pass with 6 of 6;
//   · wrong answers become review items due on a later day;
//   · a closed page reopens with the network cut and the place intact;
//   · a clock moved backward is named, and it cannot skip a review;
//   · the home shows what is due today;
//   · lesson 2 has no sideways scroll at 320 or 768, and prints one A4 page.
//
// It does not claim a real learner used this, or that learning happened.
//
//   python3 -m http.server 8099 --bind 127.0.0.1 --directory public
//   node scripts/school-mastery-walk.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { launchChrome, pageFor, setNetworkOffline, sleep } from "./browser.mjs";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const BASE = process.env.SCHOOL_BASE ?? "http://127.0.0.1:8099/school/";
const PLACEMENT = new URL("placement.html", BASE).href;
const LESSON1 = new URL("lesson.html?lesson=fractions/lesson.json", BASE).href;
const LESSON2 = new URL("lesson.html?lesson=equivalent/lesson.json", BASE).href;
const TEACHER = new URL("teacher/", BASE).href;
const ANSWER2 = new URL("teacher/answer-key.html?lesson=equivalent-foundations", BASE).href;
const ANSWER1 = new URL("teacher/answer-key.html?lesson=fractions-foundation", BASE).href;
const PROGRESS = new URL("teacher/progress.html", BASE).href;
const L2_KEY = "openmind:school:equivalent:v1:learner:l1";
const FILE_ANSWER = pathToFileURL(path.resolve("public/school/teacher/answer-key.html")).href + "?lesson=equivalent-foundations";
const SHOTS = "screenshots/design";
const PROFILE = "/tmp/openmind-school-mastery-walk";
const PDF = "/tmp/openmind-school-equivalent.pdf";
const ANSWER_PDF = "/tmp/openmind-school-answer.pdf";
const PROGRESS_PDF = "/tmp/openmind-school-progress.pdf";
const WORKSHEET_PDF = "/tmp/openmind-school-worksheet.pdf";
const DAY = 86400000;

let passed = 0;
let failed = 0;
const check = (condition, message) => {
  if (condition) { passed++; console.log(`   ✓ ${message}`); }
  else { failed++; console.log(`   ✗ FAIL: ${message}`); }
};
const section = (name) => console.log(`\n▸ ${name}`);

fs.mkdirSync(SHOTS, { recursive: true });
fs.rmSync(PROFILE, { recursive: true, force: true });

const pageErrors = [];
const onEvent = (event) => {
  if (event.method === "Runtime.exceptionThrown") {
    pageErrors.push(event.params?.exceptionDetails?.exception?.description ?? "exception");
  }
};

const chrome = await launchChrome({ width: 320, height: 900, userDataDir: PROFILE, onEvent });
const { send, close } = chrome;
const p = pageFor(send);

const waitText = (page, text) => page.waitFor(
  `return (document.body.innerText || "").toLowerCase().includes(${JSON.stringify(text.toLowerCase())});`,
  text,
);
const click = async (page, expr, what) => { const result = await page.clickExpr(expr, what); await sleep(320); return result; };
const choose = (page, q, opt) => click(
  page,
  `document.querySelector('[data-action="choose"][data-q="${q}"][data-option="${opt}"]')`,
  `${q} option ${opt}`,
);
const choosePlacement = (page, opt) => click(
  page,
  `document.querySelector('#placement-app [data-option="${opt}"]')`,
  `placement option ${opt}`,
);
// The page ignores a step tap within 250 ms of the previous one. That guard is
// correct; the walk waits 320 ms so each tap is a real second action.
const nextQuestion = async (page) => { await sleep(320); return click(page, `document.querySelector('[data-action="next-question"]')`, "next question"); };
const next = async (page) => { await sleep(320); return click(page, `document.querySelector('[data-action="next"]')`, "next"); };
// A teaching step is several screens now. Press the same button until the
// text of the next step is on screen.
const advanceTo = async (page, text) => {
  for (let i = 0; i < 40; i++) {
    if (await page.evaluate(`return (document.body.innerText || '').includes(${JSON.stringify(text)});`)) return;
    await next(page);
    await sleep(120);
  }
  throw new Error(`never reached "${text}"`);
};

// Turn the pages of the current teaching step until the sentence is on screen.
const sawText = async (page, text) => {
  for (let i = 0; i < 20; i++) {
    if (await page.evaluate(`return (document.body.innerText || '').includes(${JSON.stringify(text)});`)) return true;
    const label = await page.evaluate(`const b=document.querySelector('[data-action="next"]'); return b ? (b.textContent||'').trim() : '';`);
    if (label !== "Continue") return false;
    await next(page);
    await sleep(120);
  }
  return false;
};
const untilInput = async (page) => {
  for (let i = 0; i < 20; i++) {
    if (await page.evaluate("return !!document.querySelector('#guided-input');")) return;
    await next(page);
    await sleep(120);
  }
  throw new Error("the guided answer box never appeared");
};


async function answerGate(page, plan) {
  for (const [id, opt] of plan) {
    await choose(page, id, opt);
    await page.waitFor("return !!document.querySelector('#gate-next:not([disabled])');", `${id} chosen`);
    await sleep(320);
    await click(page, `document.querySelector('[data-action="gate-next"]')`, `gate next after ${id}`);
  }
}

async function widthChecks(page, label, cdp = send) {
  for (const width of [320, 768]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 800 });
    await sleep(250);
    const metrics = await page.evaluate(
      "return { doc: document.documentElement.scrollWidth, body: document.body.scrollWidth, view: window.innerWidth };",
    );
    check(metrics.doc <= metrics.view && metrics.body <= metrics.view,
      `${label} ${width}px: no sideways scroll (document ${metrics.doc}, viewport ${metrics.view})`);
    const outside = await page.evaluate(`
      return [...document.querySelectorAll('main *, header *, footer *')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && (r.right > window.innerWidth + 1 || r.left < -1);
        })
        .slice(0, 4)
        .map((el) => el.tagName.toLowerCase() + "." + String(el.className || "").slice(0, 30));
    `);
    check(outside.length === 0, `${label} ${width}px: no visible element outside the viewport${outside.length ? ` (${outside.join(", ")})` : ""}`);
    const small = await page.evaluate(`
      return [...document.querySelectorAll('a, button, input')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          const s = getComputedStyle(el);
          return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none";
        })
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { tag: el.tagName.toLowerCase(), text: (el.textContent || "").trim().slice(0, 24), w: Math.round(r.width), h: Math.round(r.height) };
        })
        .filter((x) => x.w < 24 || x.h < 24);
    `);
    check(small.length === 0, `${label} ${width}px: every control is at least 24x24${small.length ? ` (${small.slice(0, 3).map((x) => `${x.tag} ${x.w}x${x.h}`).join(", ")})` : ""}`);
    const primary = await page.evaluate(`
      return [...document.querySelectorAll('.btn, button, .brand, .lesson-card h2 a')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          const s = getComputedStyle(el);
          return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none";
        })
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { tag: el.tagName.toLowerCase(), text: (el.textContent || "").trim().slice(0, 24), w: Math.round(r.width), h: Math.round(r.height) };
        })
        .filter((x) => x.h < 44);
    `);
    check(primary.length === 0, `${label} ${width}px: primary controls are at least 44px tall${primary.length ? ` (${primary.slice(0, 3).map((x) => `${x.tag} ${x.w}x${x.h}`).join(", ")})` : ""}`);
  }
}

async function pdfPages(file, cdp = send) {
  const pdf = await cdp("Page.printToPDF", {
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

async function screenshot(page, width, file, cdp = send) {
  await cdp("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 800 });
  await sleep(250);
  const layout = await cdp("Page.getLayoutMetrics");
  const height = Math.min(Math.ceil(layout.cssContentSize?.height ?? layout.contentSize.height), 8000);
  const shot = await cdp("Page.captureScreenshot", {
    format: "png", fromSurface: true, captureBeyondViewport: true,
    clip: { x: 0, y: 0, width, height, scale: 1 },
  });
  fs.writeFileSync(file, Buffer.from(shot.data, "base64"));
}

try {
  section("home has the placement and review doors");
  await p.goto(BASE);
  await p.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "the home cards");
  check(await p.evaluate("return document.querySelectorAll('#lesson-list .lesson-card').length === 2;"), "the home lists both lessons");
  check(await p.evaluate("return !!document.querySelector('#placement-link') && !!document.querySelector('#review-card');"), "the home shows the placement link and the review card");
  check(await p.evaluate("return (document.querySelector('#review-count') || {}).textContent.trim() === '0 due';"), "no review is due at a cold start");

  section("a language pack changes the words, and a missing pack falls back");
  await p.goto(LESSON1 + "&lang=sw");
  await waitText(p, "Sehemu");
  check(await p.evaluate("return (document.getElementById('lesson-title') || {}).textContent.includes('Sehemu');"), "?lang=sw changes the lesson title");
  check(await p.evaluate("return (document.getElementById('language-note') || {}).textContent.includes('Sample only');"), "the Swahili sample shows that a native speaker must check it");
  check(await p.evaluate("return (document.getElementById('lesson-objective-text') || {}).textContent.includes('Soma sehemu');"), "?lang=sw changes the lesson objective");
  await choose(p, "start-d1", "b");
  await waitText(p, "Bado");
  check(await p.evaluate("return (document.body.innerText || '').includes('Jibu sahihi ni');"), "?lang=sw changes the feedback lines");
  await p.evaluate("localStorage.removeItem('openmind:school:fractions:v1'); return true;");
  await p.goto(LESSON1 + "&lang=sw");
  await waitText(p, "Sehemu");
  await choose(p, "start-d1", "a");
  await nextQuestion(p);
  await choose(p, "start-d2", "a");
  await nextQuestion(p);
  // The lesson now teaches one idea per screen, so the worked example sits
  // behind many screens. Walk forward until it is on screen.
  await advanceTo(p, "Mfano uliofanywa");
  check(await sawText(p, "Sehemu hizi zina vitengo tofauti"), "?lang=sw changes the worked example");
  await p.evaluate("document.body.setAttribute('data-print', 'worksheet'); return true;");
  const swWorksheetPages = await pdfPages(WORKSHEET_PDF, send);
  check(swWorksheetPages === 1, `the fractions worksheet is one A4 page (found ${swWorksheetPages})`);
  check(await p.evaluate("return document.querySelectorAll('#worksheet-sheet .ws-q').length >= 18 && ((document.querySelector('#worksheet-sheet .ws-answers') || {}).textContent || '').trim().length > 10;"), "the fractions worksheet has every question and an answer key");
  await p.evaluate("document.body.removeAttribute('data-print'); return true;");
  await p.goto(LESSON2 + "&lang=sw");
  await waitText(p, "Equivalent fractions");
  check(await p.evaluate("return document.getElementById('language-note').hidden === true;"), "the sample warning does not appear on a lesson with no sample text");
  await p.goto(LESSON1 + "&lang=en");
  await waitText(p, "Fractions");
  check(await p.evaluate("return (document.getElementById('lesson-title') || {}).textContent.includes('Fractions') && !(document.body.innerText || '').includes('Sehemu');"), "?lang=en clears the saved Swahili choice");
  await p.goto(LESSON1);
  await waitText(p, "Fractions");
  check(await p.evaluate("return !(document.body.innerText || '').includes('Sehemu');"), "the English choice stays after a page with no language query");
  await p.goto(LESSON1 + "&lang=zz");
  await waitText(p, "Fractions");
  check(await p.evaluate("return (document.getElementById('lesson-title') || {}).textContent.includes('Fractions') && !(document.body.innerText || '').includes('Sehemu');"), "a missing language pack falls back to English, not a blank page");
  await p.goto(LESSON1);
  await waitText(p, "Fractions");
  check(await p.evaluate("return !(document.body.innerText || '').includes('Sehemu');"), "a failed pack does not leave the old language saved");

  section("a strong learner is placed ahead");
  await p.goto(PLACEMENT);
  await p.waitFor("return !!document.querySelector('#placement-next');", "the placement question");
  check(await p.evaluate("return [...document.querySelectorAll('#placement-app .option-letter')].map((el) => el.textContent).join('') === 'ABCD';"), "placement option letters are in display order");
  const placementAnswers = ["a", "a", "a", "a"];
  for (const answer of placementAnswers) {
    await choosePlacement(p, answer);
    await p.waitFor("return !!document.querySelector('#placement-next:not([disabled])');", `placement ${answer} chosen`);
    await click(p, "document.querySelector('#placement-next')", "placement next");
  }
  await p.waitFor("return !!document.querySelector('#placement-result');", "the placement result");
  check((await p.evaluate("return document.querySelector('#placement-result').textContent;")).includes("Equivalent fractions"), "the strong learner is placed at lesson 2, not lesson 1");
  check(await p.evaluate("return (document.body.innerText || '').includes('Rule: start at the highest lesson whose entry check you pass');"), "the result shows the placement rule in plain words");
  check(await p.evaluate("return (document.body.innerText || '').includes('You did not start at Fractions') === true;"), "the result says why lesson 1 was skipped");
  check(await p.evaluate("return (document.body.innerText || '').includes('already showed the skill Equivalent fractions needs first');"), "the skipped-lesson sentence names the skill, not a passed entry check");
  check(await p.evaluate("return JSON.parse(localStorage.getItem('openmind:school:placement:v1')).lessonId === 'equivalent-foundations';"), "the placement result is saved on this phone");
  await widthChecks(p, "placement result", send);
  await screenshot(p, 320, `${SHOTS}/school-mastery-placement-320.png`, send);

  section("teacher review and one-page answer keys");
  await p.goto(TEACHER);
  await p.waitFor("return document.querySelectorAll('[data-lesson-review]').length === 2;", "the teacher review cards");
  check(await p.evaluate("return (document.body.innerText || '').includes('Content is not checked by a person.');"), "an unreviewed lesson says a person has not checked it");
  check(await p.evaluate("return !document.querySelector('[data-lesson-review=\"equivalent-foundations\"] [data-action=\"clear\"], [data-lesson-review=\"equivalent-foundations\"] button[class*=\"clear\"]');"), "the teacher card has no clear-review control");
  await p.typeInto('document.querySelector(\'[data-review-form="equivalent-foundations"] [name="name"]\')', "Ms Rao", "the teacher name");
  await p.evaluate("const el = document.querySelector('[data-review-form=\"equivalent-foundations\"] [name=\"date\"]'); el.value = '2026-12-11'; el.dispatchEvent(new Event('input', { bubbles: true })); return true;");
  await click(p, "document.querySelector('[data-review-form=\"equivalent-foundations\"] button[type=\"submit\"]')", "mark lesson 2 reviewed");
  await p.waitFor("return document.querySelector('[data-lesson-review=\"equivalent-foundations\"]').getAttribute('data-reviewed') === 'true';", "the reviewed label");
  check(await p.evaluate("return (document.body.innerText || '').includes('Reviewed by Ms Rao on 11 Dec 2026');"), "the reviewed label names the teacher and date");
  check(await p.evaluate("return document.querySelector('[data-lesson-review=\"fractions-foundation\"] [data-review-state]').textContent.includes('Unreviewed');"), "lesson 1 stays unreviewed until its own review");
  await widthChecks(p, "teacher page", send);
  await screenshot(p, 320, `${SHOTS}/school-teacher-320.png`, send);
  await p.goto(ANSWER2);
  await p.waitFor("return document.querySelectorAll('#answer-sheet [data-q]').length === 16;", "the equivalent answer key");
  check(await p.evaluate("return (document.body.innerText || '').includes('Answer:') && (document.body.innerText || '').includes('Wrong:');"), "the answer key shows answers and wrong-option misconceptions");
  await widthChecks(p, "answer key", send);
  await screenshot(p, 320, `${SHOTS}/school-answer-key-320.png`, send);
  const answer2Pages = await pdfPages(ANSWER_PDF, send);
  check(answer2Pages === 1, `the equivalent answer key is one A4 page (found ${answer2Pages})`);
  await p.goto(ANSWER1);
  await p.waitFor("return document.querySelectorAll('#answer-sheet [data-q]').length === 21;", "the fractions answer key");
  const answer1Pages = await pdfPages(ANSWER_PDF, send);
  check(answer1Pages === 1, `the fractions answer key is one A4 page (found ${answer1Pages})`);
  await p.goto(FILE_ANSWER);
  await p.waitFor("return document.querySelectorAll('#answer-sheet [data-q]').length === 16;", "the file:// answer key");
  const filePages = await pdfPages(ANSWER_PDF, send);
  check(filePages === 1, `the file:// answer key prints one A4 page (found ${filePages})`);
  await p.goto(TEACHER);
  await p.waitFor("return !!document.querySelector('#roster-input');", "the class roster");
  const names = Array.from({ length: 60 }, (_, i) => `Pupil ${String(i + 1).padStart(2, "0")}`).join("\n");
  await p.evaluate(`document.querySelector('#roster-input').value = ${JSON.stringify(names)}; return true;`);
  await click(p, "document.querySelector('#save-class')", "save the 60-learner class");
  await p.waitFor("return document.querySelectorAll('#active-learner option').length === 60;", "the 60 learner names");
  check(await p.evaluate("return (document.querySelector('#class-status') || {}).textContent.includes('60 learners saved');"), "the class status says 60 learners");
  check(await p.evaluate("return document.querySelectorAll('#class-body tr').length === 20;"), "the summary loads the first group of 20, not all 60");
  check(await p.evaluate("return document.querySelectorAll('#group-tabs button').length === 3;"), "the class has three groups of 20");
  check(await p.evaluate("return OpenMindClass.activeId() === 'l1' && document.querySelector('#active-learner').value === 'l1';" ), "the first learner is the active learner");
  check(await p.evaluate("return (document.body.innerText || '').includes('No wrong answers recorded yet.');"), "the reteach list is empty before any attempts");
  check(await p.evaluate("return !document.querySelector('[data-lesson-review=\"equivalent-foundations\"] form');"), "a reviewed lesson cannot be overwritten from the teacher page");
  check(await p.evaluate("return !!document.querySelector('[data-lesson-review=\"fractions-foundation\"] form');"), "an unreviewed lesson still has its review form");
  await p.evaluate(`
    const seed = (id) => {
      OpenMindClass.setActive(id);
      OpenMindClass.recordAttempt({ lessonId: 'equivalent-foundations', lessonTitle: 'Equivalent fractions', skill: 'compare-different', label: 'Compare fractions with different bottoms', correct: false });
      OpenMindReview.recordAnswer({ lessonId: 'equivalent-foundations', skill: 'compare-different', label: 'Compare fractions with different bottoms', correct: false });
    };
    seed('l2'); seed('l3'); OpenMindClass.setActive('l1');
    return true;
  `);
  await p.evaluate("const s = document.querySelector('#active-learner'); s.value = 'l2'; s.dispatchEvent(new Event('change', { bubbles: true })); return true;");
  await p.goto(LESSON2);
  await waitText(p, "Before we start");
  check(await p.evaluate("return !(document.body.innerText || '').includes('You passed the exit check');"), "a second learner does not see the first learner's gate result");
  await p.goto(TEACHER);
  await p.waitFor("return !!document.querySelector('#active-learner');", "the teacher page after switching learners");
  await p.evaluate("const s = document.querySelector('#active-learner'); s.value = 'l1'; s.dispatchEvent(new Event('change', { bubbles: true })); return true;");

  await p.goto(BASE);
  await p.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "the home after placement");
  check(await p.evaluate("return (document.body.innerText || '').includes('Your start: Equivalent fractions');"), "the home shows the placed start");
  check(await p.evaluate("return (document.body.innerText || '').includes('Checked by Ms Rao');"), "the home label clears after the teacher review");
  check(await p.evaluate("return [...document.querySelectorAll('.lesson-card')].some((card) => card.innerText.includes('Equivalent fractions') && !!card.querySelector('.start-badge'));"), "the placed lesson has a Start here badge");

  section("walk lesson 2 to the gate");
  await p.goto(LESSON2);
  await waitText(p, "Before we start");
  check(await p.evaluate("return (document.getElementById('lesson-review-note') || {}).textContent.includes('Reviewed by Ms Rao');"), "the lesson footer reads the teacher review");
  await p.evaluate("document.body.setAttribute('data-print', 'worksheet'); return true;");
  const eqWorksheetPages = await pdfPages(WORKSHEET_PDF, send);
  check(eqWorksheetPages === 1, `the equivalent worksheet is one A4 page (found ${eqWorksheetPages})`);
  check(await p.evaluate("return document.querySelectorAll('#worksheet-sheet .ws-q').length >= 14 && (document.querySelector('#worksheet-sheet .ws-answers') || {}).textContent.includes('Answer key');"), "the equivalent worksheet has every question and an answer key");
  await p.evaluate("document.body.removeAttribute('data-print'); return true;");
  await choose(p, "eq-start-1", "a");
  await nextQuestion(p);
  await choose(p, "eq-start-2", "a");
  await nextQuestion(p);
  await waitText(p, "2 of 2");
  await advanceTo(p, "A fraction is a part of a whole");
  await advanceTo(p, "Two names, one amount");
  await advanceTo(p, "Make an equivalent fraction");
  await advanceTo(p, "Worked example");
  await advanceTo(p, "Fill one step");
  await untilInput(p);
  await p.typeInto("document.querySelector('#guided-input')", "4", "the new top");
  await click(p, "document.querySelector('[data-action=\"guided-check\"]')", "Check my step");
  await waitText(p, "Your turn on your own");
  await advanceTo(p, "On your own");
  await choose(p, "eq-s1", "a");
  await waitText(p, "Correct");
  await nextQuestion(p);
  await advanceTo(p, "A different question");
  await choose(p, "eq-t1", "a");
  await waitText(p, "Correct");
  await nextQuestion(p);
  await advanceTo(p, "Your turn");
  for (const id of ["eq-p1", "eq-p2", "eq-p3", "eq-p4"]) {
    await choose(p, id, "a");
    await waitText(p, "Correct");
    await nextQuestion(p);
  }
  await waitText(p, "Practice summary");
  check(await p.evaluate("return (document.body.innerText || '').includes('4 of 4');"), "all four practice answers are marked");
  await advanceTo(p, "Exit check");
  check(await p.evaluate("return !!document.querySelector('#gate-next') && document.querySelector('#gate-next').disabled;"), "the gate cannot be skipped before an answer");
  check(await p.evaluate("return !document.querySelector('[data-action=\"hint\"]');"), "the gate has no hint control");

  section("first gate failure: near miss and a cross-lesson repair");
  await answerGate(p, [
    ["eq-m1", "b"],
    ["eq-m2", "a"],
    ["eq-m3", "a"],
    ["eq-m4", "b"],
    ["eq-m5", "a"],
    ["eq-m6", "a"],
  ]);
  await waitText(p, "Not yet");
  check(await p.evaluate("return (document.body.innerText || '').includes('4 of 6');"), "the first gate attempt fails at 4 of 6");
  check(await p.evaluate("return (document.body.innerText || '').includes('Near miss');"), "a near miss is named, not passed");
  check(await p.evaluate("return (document.body.innerText || '').includes('Missing skill');"), "the gate names the missing skill");
  check(await p.evaluate("return !!document.querySelector('a[href*=\"repair=compare-different\"]');"), "the gate offers the shortest repair in lesson 1");
  check(await p.evaluate(`return JSON.parse(localStorage.getItem('${L2_KEY}')).mastery.attempts === 1 && JSON.parse(localStorage.getItem('${L2_KEY}')).mastery.passed === false;`), "the first attempt is stored as not mastered");
  const sameDay = await p.evaluate("return window.OpenMindReview.summary();");
  check(sameDay.count === 0 && !!sameDay.next, "a wrong answer is scheduled for a later day, not the same day");

  await p.goto(BASE);
  await p.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "home before close");
  await click(p, "document.querySelector('#save-all')", "Save all lessons");
  await p.waitFor("return (document.querySelector('#connection-note') || {}).textContent.includes('Saved');", "the saved note");

  section("close and reopen offline with the gate place kept");
  await close();
  const cold = await launchChrome({ width: 320, height: 900, userDataDir: PROFILE, keepProfile: true, onEvent });
  const s2 = cold.send;
  const p2 = pageFor(s2);
  const closeCold = cold.close;
  try {
    await setNetworkOffline(s2, true);
    await p2.goto(BASE, async () => { await setNetworkOffline(s2, true); });
    await p2.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "the offline home");
    check(await p2.evaluate("return (document.body.innerText || '').includes('Equivalent fractions');"), "the offline home still lists lesson 2");
    await p2.goto(LESSON2, async () => { await setNetworkOffline(s2, true); });
    await waitText(p2, "Not yet");
    check(await p2.evaluate("return (document.body.innerText || '').includes('4 of 6');"), "the gate result survives a cold offline reopen");
    check(await p2.evaluate(`return JSON.parse(localStorage.getItem('${L2_KEY}')).mastery.attempts === 1;`), "the saved attempt count survives the close");

    section("the short repair returns to the same lesson");
    await click(p2, "document.querySelector('a[href*=\"repair=compare-different\"]')", "the right-bottom repair link");
    await waitText(p2, "Short repair");
    check(await p2.evaluate("return (document.body.innerText || '').includes('Missing skill: Compare fractions with different bottoms');"), "the repair names the missing skill");
    check(await p2.evaluate("return (document.body.innerText || '').includes('Your place is kept');"), "the repair promises the place is kept");
    check(await p2.evaluate("return [...document.querySelectorAll('a.btn')].some((a) => a.textContent.includes('Back to my lesson') && a.href.includes('lesson=equivalent'));"), "the repair has a return link");
    check(await p2.evaluate("return ![...document.querySelectorAll('[data-action=\"next\"]')].some((el) => !el.hidden);"), "the repair hides the normal next button");
    await click(p2, "[...document.querySelectorAll('a.btn')].find((a) => a.textContent.includes('Back to my lesson'))", "Back to my lesson");
    await waitText(p2, "Not yet");
    check(await p2.evaluate("return (document.body.innerText || '').includes('4 of 6');"), "returning lands on the same gate result");

    section("second gate failure");
    await click(p2, "document.querySelector('[data-action=\"retry-gate\"]')", "Try the exit check again");
    await waitText(p2, "Exit check");
    // The second attempt is the second six: a learner cannot pass by
    // remembering the first set.
    check(await p2.evaluate("return !!document.querySelector('[data-q=\"eq-n1\"]') && !document.querySelector('[data-q=\"eq-m1\"]');"), "the second attempt serves questions the learner has not answered");
    await answerGate(p2, [
      ["eq-n1", "b"],
      ["eq-n2", "a"],
      ["eq-n3", "b"],
      ["eq-n4", "a"],
      ["eq-n5", "a"],
      ["eq-n6", "b"],
    ]);
    await waitText(p2, "Not yet");
    check(await p2.evaluate("return (document.body.innerText || '').includes('3 of 6');"), "the second gate attempt fails again");
    check(await p2.evaluate("return (document.body.innerText || '').includes('Attempt 2');"), "the second attempt is named");
    check(await p2.evaluate(`return JSON.parse(localStorage.getItem('${L2_KEY}')).mastery.attempts === 2 && JSON.parse(localStorage.getItem('${L2_KEY}')).mastery.passed === false;`), "two failures do not mark mastery");

    section("third gate attempt: evidence of mastery");
    await click(p2, "document.querySelector('[data-action=\"retry-gate\"]')", "Try the exit check again");
    await waitText(p2, "Exit check");
    await answerGate(p2, [
      ["eq-m1", "a"],
      ["eq-m2", "a"],
      ["eq-m3", "a"],
      ["eq-m4", "a"],
      ["eq-m5", "a"],
      ["eq-m6", "a"],
    ]);
    await waitText(p2, "You passed the exit check");
    check(await p2.evaluate("return (document.body.innerText || '').includes('6 of 6');"), "the third attempt passes 6 of 6");
    check(await p2.evaluate("return (document.body.innerText || '').includes('marked mastered on this phone');"), "mastery is marked on the device");
    check(await p2.evaluate(`return JSON.parse(localStorage.getItem('${L2_KEY}')).mastery.passed === true && JSON.parse(localStorage.getItem('${L2_KEY}')).mastery.attempts === 3;`), "mastery is stored only after the third pass");

    await p2.goto(BASE, async () => { await setNetworkOffline(s2, true); });
    await p2.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "the home after mastery");
    check(await p2.evaluate("return [...document.querySelectorAll('.lesson-card')].some((card) => card.innerText.includes('Equivalent fractions') && card.innerText.includes('Mastered'));"), "the home shows Mastered only after the gate pass");

    section("review becomes due on a later day");
    const future = Date.now() + 8 * DAY;
    const futureScript = await s2("Page.addScriptToEvaluateOnNewDocument", { source: `Date.now = () => ${future};` });
    await p2.goto(BASE, async () => { await setNetworkOffline(s2, true); });
    await p2.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "the future home");
    check(await p2.evaluate("return (document.body.innerText || '').includes('jumped forward by more than a week');"), "a forward clock is named on screen");
    check(await p2.evaluate("return !/^0 due$/.test((document.querySelector('#review-count') || {}).textContent.trim());"), "the review count is no longer zero");
    check(await p2.evaluate("return (document.body.innerText || '').includes('to review today');"), "the home shows what is due today");
    check(await p2.evaluate("return !!document.querySelector('#review-start') && !document.querySelector('#review-start').hidden;"), "the review now button appears");
    check(await p2.evaluate("return [...document.querySelectorAll('#review-list li')].some((li) => li.innerText.includes('Compare fractions with different bottoms'));"), "the due list names the missed skill");
    const dueBefore = await p2.evaluate("return window.OpenMindReview.summary().count;");
    await click(p2, "document.querySelector('#review-start')", "Review now");
    await p2.waitFor("return !!document.querySelector('#review-question');", "the first review question");
    check(await p2.evaluate("return location.pathname.endsWith('/school/review.html');"), "Review now opens the review page, not the lesson gate");
    check(await p2.evaluate("return (document.body.innerText || '').toLowerCase().includes('review due');"), "the review page names the due skill");
    await widthChecks(p2, "review page", s2);
    await screenshot(p2, 320, `${SHOTS}/school-mastery-review-320.png`, s2);
    await screenshot(p2, 768, `${SHOTS}/school-mastery-review-768.png`, s2);
    while (await p2.evaluate("return !!document.querySelector('#review-question');")) {
      await click(p2, "document.querySelector('#review-app [data-option=\"a\"]')", "the review answer");
      await p2.waitFor("return !!document.querySelector('#review-next');", "the review feedback");
      await click(p2, "document.querySelector('#review-next')", "the next review question");
    }
    await waitText(p2, "Review finished");
    check(await p2.evaluate("return (document.body.innerText || '').includes('This skill moved on');"), "a correct review moves the schedule on");
    await click(p2, "[...document.querySelectorAll('a.btn')].find((a) => a.textContent.includes('Back to lessons'))", "Back to lessons after review");
    await p2.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "the home after review");
    const dueAfter = await p2.evaluate("return window.OpenMindReview.summary().count;");
    check(dueAfter < dueBefore, `the due count falls after a correct review (${dueBefore} -> ${dueAfter})`);

    section("teacher class summary and reteach from stored attempts");
    await p2.goto(TEACHER, async () => { await setNetworkOffline(s2, true); });
    await p2.waitFor("return document.querySelectorAll('#class-body tr').length === 20;", "the teacher summary offline");
    check(await p2.evaluate("return document.querySelectorAll('#active-learner option').length === 60;"), "the offline teacher page still has all 60 learners");
    const activeId = await p2.evaluate("return OpenMindClass.activeId();");
    const classDue = await p2.evaluate(`return OpenMindClass.summary([${JSON.stringify(activeId)}])[0].due;`);
    const rowDue = Number(await p2.evaluate(`return document.querySelector('#class-body tr[data-learner="${activeId}"]').getAttribute('data-due');`));
    check(rowDue === classDue, `the summary due count matches the stored attempts (${rowDue} = ${classDue})`);
    check(await p2.evaluate("return document.querySelector('#class-body tr[data-learner=\"l1\"] td:nth-child(2)').textContent.includes('Mastered: Equivalent fractions');"), "the summary shows the learner has mastered the placed lesson");
    check(await p2.evaluate("return document.querySelector('#class-body tr[data-learner=\"l1\"] td:nth-child(3)').textContent.includes('Write the same amount');"), "the summary shows the mastered skill labels");
    const reteach = await p2.evaluate("return document.querySelector('#reteach-list').innerText;");
    check(await p2.evaluate("return document.querySelectorAll('#reteach-list li').length >= 2;"), "the reteach list names two or three skills");
    // The skills the walk got wrong on the second gate attempt, read from the
    // lesson itself, so this stays true when the questions change.
    const eqLesson = JSON.parse(fs.readFileSync("public/school/equivalent/lesson.json", "utf8"));
    const eqPool = [];
    for (const step of eqLesson.steps) eqPool.push(...(step.questions || []), ...(step.retryQuestions || []));
    const missed = ["eq-n1", "eq-n3", "eq-n6"].map((id) => {
      const q = eqPool.find((x) => x.id === id);
      return ((eqLesson.skills || {})[q.skill] || {}).label || q.skill;
    });
    check(missed.every((label) => reteach.includes(label)), `the reteach list names the skills the walk failed (${reteach.replace(/\s+/g, " ").trim()})`);
    check(reteach.includes("3 learners"), "the reteach list ranks a skill failed by three learners first");
    const reteachHref = await p2.evaluate("return document.querySelector('#reteach-list a').href;");
    check(reteachHref.includes('/school/lesson.html') && !reteachHref.includes('/school/teacher/lesson.html'), "the reteach link opens the lesson, not a page under teacher/");
    await widthChecks(p2, "teacher page after attempts", s2);
    await screenshot(p2, 320, `${SHOTS}/school-teacher-class-320.png`, s2);
    await screenshot(p2, 768, `${SHOTS}/school-teacher-class-768.png`, s2);
    await p2.goto(PROGRESS, async () => { await setNetworkOffline(s2, true); });
    await p2.waitFor("return document.querySelectorAll('#progress-sheet tbody tr').length === 60;", "the 60-learner progress sheet");
    check(await p2.evaluate("return document.querySelectorAll('#progress-sheet tbody tr').length === 60;"), "the progress sheet prints all 60 learners");
    await widthChecks(p2, "progress sheet", s2);
    await screenshot(p2, 320, `${SHOTS}/school-progress-320.png`, s2);
    await screenshot(p2, 768, `${SHOTS}/school-progress-768.png`, s2);
    const progressPages = await pdfPages(PROGRESS_PDF, s2);
    check(progressPages >= 1, `the class progress sheet prints (${progressPages} A4 page${progressPages === 1 ? "" : "s"})`);
    await p2.goto(FILE_ANSWER, async () => { await setNetworkOffline(s2, true); });
    await p2.waitFor("return document.querySelectorAll('#answer-sheet [data-q]').length === 16;", "the file:// answer key with the network off");
    const fileOfflinePages = await pdfPages(ANSWER_PDF, s2);
    check(fileOfflinePages === 1, `the file:// answer key prints with the network off (${fileOfflinePages} page)`);
    await s2("Page.removeScriptToEvaluateOnNewDocument", { identifier: futureScript.identifier });

    section("a wrong device clock cannot skip the review");
    // Stay after the due date but move the clock back one day from the future
    // visit. That is a wrong backward clock and a review that must remain due.
    const past = future - DAY;
    const pastScript = await s2("Page.addScriptToEvaluateOnNewDocument", { source: `Date.now = () => ${past};` });
    await p2.goto(BASE, async () => { await setNetworkOffline(s2, true); });
    await p2.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "the past-clock home");
    check(await p2.evaluate("return (document.body.innerText || '').includes('The phone clock moved backward');"), "a backward clock is named on screen");
    check(await p2.evaluate("return !/^0 due$/.test((document.querySelector('#review-count') || {}).textContent.trim());"), "moving the clock back does not skip the due review");
    await s2("Page.removeScriptToEvaluateOnNewDocument", { identifier: pastScript.identifier });

    section("layout and print for lesson 2");
    await p2.goto(LESSON2, async () => { await setNetworkOffline(s2, true); });
    await waitText(p2, "You passed the exit check");
    check(await p2.evaluate("return ((document.querySelector('#print-sheet') || {}).textContent || '').includes('The bottom 2 is multiplied by 4 to make 8');"), "the lesson 2 print sheet uses lesson 2's guided working");
    check(await p2.evaluate("return ((document.querySelector('#print-sheet') || {}).textContent || '').includes('Compare 2/3 and 3/4') === false;"), "the lesson 2 print sheet does not reuse lesson 1's guided prompt");
    await widthChecks(p2, "lesson 2 gate", s2);
    await screenshot(p2, 320, `${SHOTS}/school-mastery-lesson-320.png`, s2);
    await screenshot(p2, 768, `${SHOTS}/school-mastery-lesson-768.png`, s2);
    const pdf = await s2("Page.printToPDF", {
      printBackground: true,
      preferCSSPageSize: true,
      paperWidth: 8.27,
      paperHeight: 11.69,
      marginTop: 0,
      marginBottom: 0,
      marginLeft: 0,
      marginRight: 0,
    });
    fs.writeFileSync(PDF, Buffer.from(pdf.data, "base64"));
    const pdfText = fs.readFileSync(PDF).toString("latin1");
    const pages = (pdfText.match(/\/Type\s*\/Page[^s]/g) || []).length;
    check(fs.statSync(PDF).size > 5000, `the lesson 2 teacher sheet is a PDF (${(fs.statSync(PDF).size / 1024).toFixed(1)} KiB)`);
    check(pages === 1, `the lesson 2 teacher sheet is one A4 page (found ${pages})`);

    await p2.goto(BASE, async () => { await setNetworkOffline(s2, true); });
    await p2.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "the final home");
    await widthChecks(p2, "home after mastery", s2);
    await screenshot(p2, 320, `${SHOTS}/school-mastery-home-320.png`, s2);
    await screenshot(p2, 768, `${SHOTS}/school-mastery-home-768.png`, s2);
  } finally {
    await closeCold();
  }

  section("third cold open: mastered progress is still there");
  const cold2 = await launchChrome({ width: 320, height: 900, userDataDir: PROFILE, keepProfile: true, onEvent });
  const s3 = cold2.send;
  const p3 = pageFor(s3);
  try {
    await setNetworkOffline(s3, true);
    await p3.goto(BASE, async () => { await setNetworkOffline(s3, true); });
    await p3.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "the mastered offline home");
    check(await p3.evaluate("return [...document.querySelectorAll('.lesson-card')].some((card) => card.innerText.includes('Equivalent fractions') && card.innerText.includes('Mastered'));"), "the mastered state survives a cold offline start");
    await p3.goto(LESSON2, async () => { await setNetworkOffline(s3, true); });
    await waitText(p3, "You passed the exit check");
    check(await p3.evaluate("return (document.body.innerText || '').includes('6 of 6');"), "the passed gate survives a cold offline start");
  } finally {
    await cold2.close();
  }

  section("request and error guards");
  check(pageErrors.length === 0, `no uncaught page exception${pageErrors.length ? ` (${pageErrors[0]})` : ""}`);

  section("result");
  console.log(`\n${passed} passed, ${failed} failed.`);
  if (failed) process.exitCode = 1;
} catch (error) {
  failed++;
  console.error(`\n✗ FAIL: ${error.message}`);
  try { console.log(await p.allText()); } catch { /* page gone */ }
  process.exitCode = 1;
} finally {
  try { await close(); } catch { /* already closed */ }
}
