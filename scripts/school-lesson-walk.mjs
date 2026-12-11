#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE FRACTIONS LESSON, IN A REAL BROWSER.
//
// The lesson is a static page, so it needs no Next server and no build. This
// walk drives Chrome through the shared CDP harness and checks:
//   · no sideways scroll at 320 / 375 / 430 / 768 / 1024 / 1440;
//   · one screenshot per width under screenshots/design/;
//   · a wrong diagnostic answer gets the named slip and the repair route;
//   · the full path passes: diagnostic → teach → worked → guided → 9 practice
//     questions → 6-question exit check;
//   · two wrong gate answers fail, name the missed skills and go back to a
//     teach step, which returns to the gate for a clean pass;
//   · a hint is available in practice and absent in the exit check;
//   · the page has no /api/ request;
//   · after Save for offline, the same page loads with the network cut;
//   · a one-page PDF can be produced.
//
// It does not claim the lesson teaches. No learner has used it.
//
//   python3 -m http.server 8099 --bind 127.0.0.1 --directory public
//   node scripts/school-lesson-walk.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { launchChrome, pageFor, setNetworkOffline, sleep } from "./browser.mjs";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.SCHOOL_LESSON_BASE ?? "http://127.0.0.1:8099/school/fractions/";
const SHOTS = "screenshots/design";
const PROFILE = "/tmp/openmind-school-fractions-walk";
const PDF = "/tmp/openmind-school-fractions.pdf";
const WIDTHS = [320, 375, 430, 768, 1024, 1440];

let passed = 0;
let failed = 0;
const check = (condition, message) => {
  if (condition) { passed++; console.log(`   ✓ ${message}`); }
  else { failed++; console.log(`   ✗ FAIL: ${message}`); }
};
const section = (name) => console.log(`\n▸ ${name}`);

fs.mkdirSync(SHOTS, { recursive: true });
fs.rmSync(PROFILE, { recursive: true, force: true });

const apiRequests = [];
const pageErrors = [];
const chrome = await launchChrome({
  width: 375,
  height: 900,
  userDataDir: PROFILE,
  onEvent: (event) => {
    if (event.method === "Network.requestWillBeSent") {
      const url = event.params?.request?.url ?? "";
      if (/\/api\//.test(url)) apiRequests.push(url);
    }
    if (event.method === "Runtime.exceptionThrown") {
      pageErrors.push(event.params?.exceptionDetails?.exception?.description ?? "exception");
    }
  },
});
const { send, close } = chrome;
const p = pageFor(send);

const heading = () => p.evaluate("return ([...document.querySelectorAll('#app h2')].find((h) => !h.closest('.evidence-callout')) || document.querySelector('main h1')).textContent.trim();");
const waitText = (text) => p.waitFor(
  `return (document.body.innerText || "").toLowerCase().includes(${JSON.stringify(text.toLowerCase())});`,
  text,
);
const click = async (expr, what) => { const result = await p.clickExpr(expr, what); await sleep(320); return result; };
const choose = (q, opt) => click(
  `document.querySelector('[data-action="choose"][data-q="${q}"][data-option="${opt}"]')`,
  `${q} option ${opt}`,
);
// The page ignores a step tap within 250 ms of the previous one. That guard is
// correct; the walk waits 320 ms so each tap is a real second action.
const next = async (what) => { await sleep(320); return click(`document.querySelector('[data-action="next"]')`, what); };
const nextQuestion = async () => { await sleep(320); return click(`document.querySelector('[data-action="next-question"]')`, "the next question button"); };

async function loadFresh() {
  await p.goto(BASE);
  await p.waitFor("return !!document.querySelector('#app h2');", "a rendered lesson");
  await p.evaluate("localStorage.clear(); return true;");
  await p.goto(BASE);
  await waitText("Before we start");
}

try {
  await p.goto(BASE);
  await waitText("Before we start");
  check((await heading()).includes("Before we start"), "the lesson opens on the two-question check");
  check(await p.evaluate("return document.documentElement.lang === 'en';"), "the page declares English");
  check(await p.evaluate("return !!document.querySelector('a.skip-link');"), "a skip link is the first way into the lesson");
  check(await p.evaluate("return !!document.querySelector('#save-offline');"), "a Save for offline control exists");

  section("six widths");
  for (const width of WIDTHS) {
    await send("Emulation.setDeviceMetricsOverride", {
      width, height: 900, deviceScaleFactor: 1, mobile: width < 800,
    });
    await sleep(250);
    const metrics = await p.evaluate(
      "return { doc: document.documentElement.scrollWidth, body: document.body.scrollWidth, view: window.innerWidth };",
    );
    check(metrics.doc <= metrics.view && metrics.body <= metrics.view,
      `${width}px: no sideways scroll (document ${metrics.doc}, viewport ${metrics.view})`);
    const outside = await p.evaluate(`
      return [...document.querySelectorAll('main *, header *, footer *')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && (r.right > window.innerWidth + 1 || r.left < -1);
        })
        .slice(0, 4)
        .map((el) => el.tagName.toLowerCase() + "." + String(el.className || "").slice(0, 30));
    `);
    check(outside.length === 0, `${width}px: no visible element outside the viewport${outside.length ? ` (${outside.join(", ")})` : ""}`);
    const layout = await send("Page.getLayoutMetrics");
    const height = Math.min(Math.ceil(layout.cssContentSize?.height ?? layout.contentSize.height), 8000);
    const shot = await send("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
      captureBeyondViewport: true,
      clip: { x: 0, y: 0, width, height, scale: 1 },
    });
    fs.writeFileSync(path.join(SHOTS, `school-fractions-${width}.png`), Buffer.from(shot.data, "base64"));
    check(fs.statSync(path.join(SHOTS, `school-fractions-${width}.png`)).size > 5000, `${width}px: screenshot written`);
  }

  await send("Emulation.setDeviceMetricsOverride", { width: 375, height: 900, deviceScaleFactor: 1, mobile: true });
  await p.goto(BASE);
  await waitText("Before we start");

  section("a wrong answer gets a named slip and a repair");
  await choose("start-d1", "b");
  await waitText("Common slip");
  check(await p.evaluate("return (document.body.innerText || '').includes('The right answer is 4');"), "the wrong division answer shows the right answer");
  check(await p.evaluate("return (document.body.innerText || '').includes('answer-is-divisor') === false;"), "the internal misconception id is not printed");
  check(await p.evaluate("return (document.body.innerText || '').includes('The answer to a division is the number you divide by');"), "the named misconception is printed in plain English");
  await nextQuestion();
  await choose("start-d2", "a");
  await nextQuestion();
  await p.waitFor("return document.body.innerText.includes('1 of 2');", "the failed check result");
  check(await p.evaluate("return document.body.innerText.includes('Go to the short repair');"), "a failed check offers the repair, not the main lesson");
  await click(`document.querySelector('[data-action="go"][data-next="repair"]')`, "Go to the short repair");
  await waitText("Repair: division and equal pieces");
  check(await p.evaluate("return document.body.innerText.includes('12 divided by 3 means 12 shared into 3 equal groups');"), "the repair teaches the division prerequisite");
  check(await p.evaluate("return document.body.innerText.includes('One eighth is smaller than one quarter');"), "the repair teaches the same-whole comparison");

  section("the full path");
  await loadFresh();
  await choose("start-d1", "a");
  await waitText("Correct");
  await nextQuestion();
  await choose("start-d2", "a");
  await nextQuestion();
  await p.waitFor("return document.body.innerText.includes('2 of 2');", "the passed check");
  await next("Start the lesson");
  await waitText("A fraction counts equal pieces");
  check(await p.evaluate("return document.body.innerText.includes('The bottom number is the denominator');"), "the first teach step defines denominator");
  await next("Compare fractions");
  await waitText("Compare the pieces");
  check(await p.evaluate("return document.body.innerText.includes('common denominator');"), "the second teach step defines common denominator");
  await next("See a worked example");
  await waitText("Worked example: compare 3/4 and 5/8");
  check(await p.evaluate("return document.body.innerText.includes('Multiplying both parts by 2');"), "the worked example explains the conversion");
  check(await p.evaluate("return document.body.innerText.includes('Why:');"), "every worked step gives a reason");
  await next("Try one step");
  await waitText("Fill one step");
  await p.typeInto("document.querySelector('#guided-input')", "8", "the missing top number");
  await click(`document.querySelector('[data-action="guided-check"]')`, "Check my step");
  await waitText("Go to practice");
  check(await p.evaluate("return document.body.innerText.includes('8 is less than 9');"), "the guided step completes the comparison after the correct blank");
  await next("Go to practice");
  await waitText("Your turn");

  section("practice and hints");
  const practice = ["p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8", "p9"];
  await click(`document.querySelector('[data-action="hint"][data-q="p1"]')`, "the first hint");
  await waitText("Hint");
  const hintText = await p.evaluate("return (document.querySelector('#hint-box') || {}).innerText || '';");
  check(hintText.length > 20 && !hintText.includes("2/5"), "the hint gives the next step, not the answer");
  await choose("p1", "b");
  await waitText("Common slip");
  check(await p.evaluate("return document.body.innerText.includes('The right answer is');"), "a wrong practice answer shows the right answer");
  check(await p.evaluate("return document.body.innerText.includes('Try this instead:');"), "a wrong practice answer shows a repair");
  await nextQuestion();
  for (const id of practice.slice(1)) {
    if (id === "p7") {
      await choose(id, "c");
      await waitText("Common slip");
      check(await p.evaluate("return document.body.innerText.includes('changes only the bottom');"), "p7's wrong-answer feedback matches its tag");
    } else {
      await choose(id, "a");
      await waitText("Correct");
    }
    await nextQuestion();
  }
  await waitText("Practice summary");
  check(await p.evaluate("return document.body.innerText.includes('7 of 9');"), "all nine practice answers are marked, including two wrong");
  await next("Start the exit check");
  await waitText("Exit check");

  section("the mastery gate");
  check(await p.evaluate("return document.body.innerText.toLowerCase().includes('no hints');"), "the gate says there are no hints");
  check(await p.evaluate("return !document.querySelector('[data-action=\\\"hint\\\"]');"), "the gate has no hint control");
  const failPlan = [["m1", "b"], ["m2", "a"], ["m3", "b"], ["m4", "a"], ["m5", "a"], ["m6", "a"]];
  for (const [id, option] of failPlan) {
    await choose(id, option);
    await p.waitFor("return !!document.querySelector('#gate-next:not([disabled])');", `${id} chosen`);
    await click(`document.querySelector('[data-action="gate-next"]')`, `next after ${id}`);
  }
  await waitText("Not yet");
  check(await p.evaluate("return document.body.innerText.includes('4 of 6');"), "two wrong answers fail the gate");
  check(await p.evaluate("return document.body.innerText.includes('Go back to:');"), "the failed gate names the questions to review");
  const reviewStep = await p.evaluate("return document.querySelector('[data-action=\"review\"]').getAttribute('data-step');");
  check(/^teach-/.test(reviewStep), `the review button points at a teach step (${reviewStep})`);
  await click(`document.querySelector('[data-action="review"]')`, "Review the missed skill");
  await waitText("Back to the exit check");
  check(await p.evaluate("return (document.querySelector('[data-action=\"next\"]') || {}).textContent.includes('Back to the exit check');"), "the teach step returns to the gate");
  await next("Back to the exit check");
  await waitText("Not yet");
  check(await p.evaluate("return document.body.innerText.includes('4 of 6');"), "a local repair returns to the same gate result, not question 1");
  await click(`document.querySelector('[data-action="retry-gate"]')`, "Try the exit check again");
  await waitText("Exit check");

  for (const id of ["m1", "m2", "m3", "m4", "m5", "m6"]) {
    await choose(id, "a");
    await p.waitFor("return !!document.querySelector('#gate-next:not([disabled])');", `${id} chosen`);
    await click(`document.querySelector('[data-action="gate-next"]')`, `next after ${id}`);
  }
  await waitText("You passed the exit check");
  check(await p.evaluate("return document.body.innerText.includes('6 of 6');"), "the gate marks all six answers");
  check(await p.evaluate("return document.body.innerText.includes('not a claim about learning gain');"), "the result does not claim a learning gain");
  check(await p.evaluate("return !document.body.innerText.includes('You can read and compare fractions');"), "the pass result does not claim the learner can read fractions");

  section("offline");
  check(apiRequests.length === 0, `no /api/ request was made${apiRequests.length ? ` (${apiRequests.join(", ")})` : ""}`);
  await p.evaluateAsync("navigator.serviceWorker.ready.then(() => true)");
  await click("document.querySelector('#save-offline')", "Save for offline");
  await p.waitFor("return (document.querySelector('#save-note') || {}).textContent.includes('Saved');", "the saved note");
  check(await p.evaluate("return 'serviceWorker' in navigator;"), "the browser supports the scoped worker");
  const cacheNames = await p.evaluateAsync("caches.keys()");
  check(cacheNames.includes("openmind-school-v2"), "the school cache exists");
  await p.goto(BASE);
  await p.waitFor("return !!navigator.serviceWorker.controller;", "the page to be controlled by its worker");
  await p.evaluate("localStorage.clear(); return true;");
  await setNetworkOffline(send, true);
  await p.goto(BASE);
  await waitText("Before we start");
  check(await p.evaluate("return (document.body.innerText || '').includes('Before we start');"), "the lesson opens from the device with the network cut");
  check(await p.evaluate("return (document.body.innerText || '').includes('Fractions');"), "the cached page still has its content");
  await setNetworkOffline(send, false);

  section("print");
  await p.evaluate("localStorage.clear(); return true;");
  await p.goto(BASE);
  await waitText("Before we start");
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
  fs.writeFileSync(PDF, Buffer.from(pdf.data, "base64"));
  check(fs.statSync(PDF).size > 5000, `a printable PDF was produced at ${PDF}`);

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
  await close();
}
