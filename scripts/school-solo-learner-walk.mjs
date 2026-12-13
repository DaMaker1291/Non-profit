#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// A LEARNER WITH NO TEACHER, WALKED THROUGH THE WHOLE LESSON.
//
// The persona is the one this work exists for: a 14 year old on a 360 px
// Android phone, no account, no signal, English as a second language, and
// nobody to ask. This walk plays that learner honestly:
//
//   · every question is answered WRONG on purpose first, so the feedback path
//     is the one that runs, not the happy path;
//   · all three hints are used on every question, and the ladder must grow and
//     must never print the answer;
//   · every instruction must carry a drawn picture beside it;
//   · the guided step is answered wrong, then right, because that is the one
//     place the page lets a learner try again;
//   · the exit check is then answered correctly, because a learner who never
//     gets help still has to be able to pass it. If this walk cannot pass the
//     gate after the lesson, the lesson does not teach enough to finish.
//
// It does not claim a person used it, and it is not a learning-gain claim.
//
//   python3 -m http.server 8099 --bind 127.0.0.1 --directory public
//   node scripts/school-solo-learner-walk.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { launchChrome, pageFor, sleep } from "./browser.mjs";
import fs from "node:fs";

const BASE = process.env.SCHOOL_BASE ?? "http://127.0.0.1:8099/school/";
const LESSON = new URL("lesson.html?lesson=fractions/lesson.json", BASE).href;
const DATA = "public/school/fractions/lesson.json";
const PROFILE = "/tmp/openmind-school-solo-learner";
const SHOT = "screenshots/design/school-solo-learner-360.png";
const WIDTH = 360;

let passed = 0;
let failed = 0;
const check = (condition, message) => {
  if (condition) { passed++; console.log(`   ✓ ${message}`); }
  else { failed++; console.log(`   ✗ FAIL: ${message}`); }
};
const section = (name) => console.log(`\n▸ ${name}`);

const lesson = JSON.parse(fs.readFileSync(DATA, "utf8"));
const questions = new Map();
for (const step of lesson.steps) {
  for (const q of step.questions || []) questions.set(q.id, q);
  if (step.type === "guided_practice") questions.set(step.id, step);
}
const answerOf = (q) => (q.kind === "choice" ? q.options.find((o) => o.id === q.answer) : null);
const answerText = (q) => (q.kind === "choice" ? (answerOf(q) || {}).text || "" : String(q.answer));
const wrongOption = (q) => (q.options || []).find((o) => o.id !== q.answer);
const norm = (value) => String(value || "").replace(/\s+/g, "").toLowerCase();
// A fraction on screen is a stack of digits, so compare letters and digits
// only: "5/2 says" and "5 2 says" are the same words.
const flat = (value) => String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");

fs.rmSync(PROFILE, { recursive: true, force: true });
const apiRequests = [];
const pageErrors = [];
const chrome = await launchChrome({
  width: WIDTH, height: 740, userDataDir: PROFILE,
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

// The page ignores a step tap within 250 ms of the previous one, so every tap
// waits first: this is a deliberate second action, not a double tap.
const click = async (expr, what) => { await sleep(320); const r = await p.clickExpr(expr, what); await sleep(300); return r; };
const screen = () => p.evaluate(`
  return {
    text: document.body.innerText || "",
    options: [...document.querySelectorAll('[data-action="choose"]')].map((b) => ({
      q: b.getAttribute("data-q"), opt: b.getAttribute("data-option"),
      disabled: b.getAttribute("aria-disabled") === "true"
    })),
    feedback: !!document.querySelector("#feedback"),
    hintButton: !!document.querySelector('[data-action="hint"]'),
    hintBox: (document.querySelector("#hint-box") || {}).innerText || "",
    hintCount: document.querySelectorAll("#hint-box p").length,
    gateNext: !!document.querySelector("#gate-next"),
    gateEnabled: (() => { const b = document.querySelector("#gate-next"); return !!b && !b.disabled; })(),
    next: !!document.querySelector('[data-action="next"]'),
    nextQuestion: !!document.querySelector('[data-action="next-question"]'),
    guided: !!document.querySelector("#guided-input"),
    promptPicture: !!document.querySelector(".prompt-row .step-pic"),
    stepPicture: !!document.querySelector(".lead-row .step-pic"),
    title: (document.querySelector("#step-title") || {}).textContent || "",
    sideways: document.documentElement.scrollWidth > window.innerWidth
  };
`);

/** Use all three hints and prove the ladder grows and never gives the answer. */
async function useHints(q, label) {
  const seen = [];
  for (let level = 1; level <= 3; level++) {
    const before = await screen();
    if (!before.hintButton) break;
    await click(`document.querySelector('[data-action="hint"]')`, `${label} hint ${level}`);
    const after = await screen();
    check(after.hintCount >= level, `${label}: hint ${level} of 3 is shown`);
    check(norm(after.hintBox) !== norm(before.hintBox), `${label}: hint ${level} adds something new`);
    const answer = flat(answerText(q));
    if (answer.length >= 3) {
      check(!flat(after.hintBox).includes(answer), `${label}: hint ${level} does not print the answer`);
    }
    seen.push(after.hintBox);
  }
  const final = await screen();
  check(!final.hintButton, `${label}: the ladder stops at three hints`);
  return seen.length;
}

try {
  await p.goto(LESSON);
  await p.waitFor("return !!document.querySelector('#app h2');", "the lesson to render");
  await p.evaluate("localStorage.clear(); return true;");
  await p.goto(LESSON);
  await p.waitFor("return (document.body.innerText || '').includes('Before we start');", "the first screen");

  section("the phone, the picture and the first screen");
  const first = await screen();
  check(!first.sideways, `${WIDTH}px: no sideways scroll on the first screen`);
  check(first.stepPicture, "the first instruction carries a drawn picture");

  section("answer everything wrong, use every hint, then pass the gate");
  let actions = 0;
  let wrongAnswers = 0;
  let hintQuestions = 0;
  let gateQuestions = 0;
  let gatePassed = false;
  let guidedRetried = false;
  let wentRepair = false;
  let mainStarted = false;
  const gateIds = new Set();

  while (actions < 260) {
    actions++;
    const s = await screen();
    if (s.text.includes("You passed the exit check")) { gatePassed = true; break; }
    check(!s.sideways, `action ${actions}: no sideways scroll`);

    if (s.gateEnabled) {
      await click(`document.querySelector('[data-action="gate-next"]')`, "the next exit question");
      continue;
    }

    // The two entry questions are not the lesson. A learner who cannot do
    // them gets the short repair first, and this walk plays that: wrong once,
    // repair, then right, because the repair is what taught it.
    if (!s.options.length && /Go to the short repair/.test(s.text)) {
      await click(`document.querySelector('[data-action="go"][data-next="repair"]')`, "go to the short repair");
      wentRepair = true;
      continue;
    }
    if (!s.options.length && /Start the lesson/.test(s.text)) {
      await click(`document.querySelector('[data-action="next"]')`, "start the lesson");
      mainStarted = true;
      continue;
    }
    if (!s.options.length && /Try the check again/.test(s.text)) {
      await click(`document.querySelector('[data-action="retry-check"]')`, "try the check again");
      continue;
    }

    if (s.options.length && !s.feedback) {
      const qid = s.options[0].q;
      const q = questions.get(qid);
      if (!q) throw new Error(`the page asked ${qid}, which is not in the lesson data`);
      const inGate = /^(m|n)\d+$/.test(qid);
      const entryQ = !mainStarted;
      check(s.promptPicture, `${qid}: the question carries a drawn picture`);
      if (inGate) {
        gateIds.add(qid);
        gateQuestions++;
        check(!s.hintButton, `${qid}: the exit check has no hint control`);
        await click(`document.querySelector('[data-action="choose"][data-q="${qid}"][data-option="${q.answer}"]')`, `${qid} correct`);
        continue;
      }
      hintQuestions++;
      await useHints(q, qid);
      // After the repair the same two questions come back, and this learner
      // now gets them right, because the repair is the teaching.
      const rightNow = entryQ && wentRepair;
      if (rightNow) {
        await click(`document.querySelector('[data-action="choose"][data-q="${qid}"][data-option="${q.answer}"]')`, `${qid} right after the repair`);
        check(/correct/i.test((await screen()).text), `${qid}: the repair taught the entry idea`);
        continue;
      }
      const wrong = wrongOption(q);
      await click(`document.querySelector('[data-action="choose"][data-q="${qid}"][data-option="${wrong.id}"]')`, `${qid} wrong on purpose`);
      const after = await screen();
      wrongAnswers++;
      check(/not yet/i.test(after.text), `${qid}: a wrong answer is marked not yet`);
      check(/common slip/i.test(after.text), `${qid}: the wrong answer names the slip`);
      check(/next step:/i.test(after.text), `${qid}: the wrong answer gives one next step`);
      check(flat(after.text).includes(flat(wrong.why).slice(0, 24)), `${qid}: the reason names the mistake the learner made`);
      continue;
    }

    // After a wrong blank the page keeps the choices on screen, so the second
    // attempt is made by tapping the right choice, as a learner would.
    if (s.guided && s.feedback && guidedRetried) {
      const step = questions.get("guided-one-step");
      const want = String(step.answer).replace(/"/g, '\\"');
      const tapped = await p.evaluate(
        `const b=document.querySelector('[data-action="guided-choice"][data-value="${want}"]'); if(!b) return false; b.click(); return true;`
      ).catch(() => false);
      if (tapped) {
        await click(`document.querySelector('[data-action="guided-check"]')`, "check my step");
        continue;
      }
    }

    if (s.guided && !s.feedback) {
      const step = questions.get("guided-one-step");
      check(s.promptPicture || s.stepPicture, "guided-one-step: the instruction carries a drawn picture");
      if (!guidedRetried) {
        hintQuestions++;
        await useHints(step, "guided-one-step");
        await p.typeInto("document.querySelector('#guided-input')", String(step.wrongAnswers[0].value), "a wrong blank");
        await click(`document.querySelector('[data-action="guided-check"]')`, "check the wrong blank");
        const after = await screen();
        check(/not yet/i.test(after.text), "guided-one-step: a wrong blank is marked not yet");
        check(/next step:|common slip/i.test(after.text), "guided-one-step: the wrong blank says why");
        guidedRetried = true;
        continue;
      }
      await p.typeInto("document.querySelector('#guided-input')", String(step.answer), "the right blank");
      await click(`document.querySelector('[data-action="guided-check"]')`, "check the right blank");
      continue;
    }

    if (s.nextQuestion) {
      await click(`document.querySelector('[data-action="next-question"]')`, "the next question");
      continue;
    }
    if (s.next) {
      await click(`document.querySelector('[data-action="next"]')`, "continue");
      continue;
    }
    throw new Error(`the walk is stuck on "${s.title}" with no control to press`);
  }

  section("what the learner did");
  check(gatePassed, "the learner reaches and passes the exit check with no help");
  check(wrongAnswers >= 10, `the learner answered ${wrongAnswers} questions wrong on purpose`);
  check(hintQuestions >= 10, `the learner used the three-step ladder on ${hintQuestions} questions`);
  check(gateQuestions >= 6, `the exit check asked ${gateQuestions} questions`);
  check(guidedRetried, "the guided step let the learner try again after a wrong blank");

  section("the gate is unseen");
  const practiceIds = new Set();
  for (const step of lesson.steps) {
    if (step.type === "independent_practice" || step.type === "check") {
      for (const q of step.questions || []) practiceIds.add(q.id);
    }
  }
  const repeated = [...gateIds].filter((id) => practiceIds.has(id));
  check(repeated.length === 0, `no exit question was already answered in the lesson${repeated.length ? ` (${repeated.join(", ")})` : ""}`);
  const prompts = new Set();
  for (const step of lesson.steps) {
    if (step.type === "independent_practice" || step.type === "check" || step.type === "guided_practice") {
      if (step.prompt) prompts.add(norm(step.prompt));
      for (const q of step.questions || []) prompts.add(norm(q.prompt));
    }
  }
  const copied = [...gateIds].filter((id) => prompts.has(norm(questions.get(id).prompt)));
  check(copied.length === 0, `no exit question repeats a prompt from the lesson${copied.length ? ` (${copied.join(", ")})` : ""}`);

  section("offline and private");
  check(apiRequests.length === 0, `no /api/ request was made${apiRequests.length ? ` (${apiRequests[0]})` : ""}`);
  check(pageErrors.length === 0, `no uncaught page exception${pageErrors.length ? ` (${pageErrors[0]})` : ""}`);

  const layout = await send("Page.getLayoutMetrics");
  const height = Math.min(Math.ceil(layout.cssContentSize?.height ?? layout.contentSize.height), 6000);
  const shot = await send("Page.captureScreenshot", {
    format: "png", fromSurface: true, captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: WIDTH, height, scale: 1 },
  });
  fs.mkdirSync("screenshots/design", { recursive: true });
  fs.writeFileSync(SHOT, Buffer.from(shot.data, "base64"));
  check(fs.statSync(SHOT).size > 5000, `the last screen is saved at ${SHOT}`);

  section("result");
  console.log(`\n${passed} passed, ${failed} failed.`);
  console.log("A scripted learner, not a person. It answers wrong on purpose and still passes the gate.");
  if (failed) process.exitCode = 1;
} catch (error) {
  failed++;
  console.error(`\n✗ FAIL: ${error.message}`);
  try { console.log(await p.allText()); } catch { /* page gone */ }
  process.exitCode = 1;
} finally {
  await close();
}
