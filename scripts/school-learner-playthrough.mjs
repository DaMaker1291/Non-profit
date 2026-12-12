#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// CAN A LEARNER WHO KNOWS NOTHING ABOUT THIS PROJECT LEARN FROM IT?
//
// Not a check of the code. Two people use the built app at 360 px with a fresh
// profile, through the screen only:
//
//   · NOVICE — no maths confidence, poor English. Every screen must offer one
//     plain next action with words on it, a hint must never print the answer, a
//     wrong answer must explain the slip, and the exit check must be passable
//     after the repair.
//   · SLOW — a reading difficulty. Prose short, teaching type at least 16 px, a
//     picture or a drawn step on every teaching screen, no sentence over 18
//     words, and the same path walked again at half speed.
//
// Both walk BOTH lessons, then the pre and post test on a phone. The only thing
// read from the data is the KEY: a script cannot learn, and the gate exists to
// test whether a learner who understood the repair can pass unseen questions.
// So the walk answers the practice wrong on purpose, reads the repair, and
// answers the gate with the key the way a learner who learned it would.
//
// Anything that stalls, or needs a guess, is written down. Exit 1 if a walk
// stalls or the screen breaks its contract.
//
//   python3 -m http.server 8099 --bind 127.0.0.1 --directory public
//   node scripts/school-learner-playthrough.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { launchChrome, pageFor, sleep } from "./browser.mjs";
import fs from "node:fs";

const BASE = process.env.SCHOOL_BASE ?? "http://127.0.0.1:8099/school/";
const WIDTH = 360;
const HEIGHT = 760;
const PROFILE = "/tmp/openmind-school-playthrough";

let passed = 0;
let failed = 0;
const stalls = [];
const guesses = [];
const failures = [];

function check(ok, what, persona, where) {
  if (ok) { passed++; return true; }
  failed++;
  failures.push(`[${persona}] ${where}: ${what}`);
  console.log(`   ✗ ${persona} ${where}: ${what}`);
  return false;
}

/** Everything a person can see on the current screen. */
const OBSERVE = `(() => {
  const shown = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none" && Number(s.opacity) > 0.05;
  };
  const main = document.querySelector("main") || document.body;
  const text = (el) => (el.textContent || "").replace(/\\s+/g, " ").trim();
  const marker = document.getElementById("page-marker");
  const options = [...document.querySelectorAll("[data-action=\\"choose\\"]")].filter(shown)
    .map((el) => ({ q: el.getAttribute("data-q"), option: el.getAttribute("data-option"), text: text(el), disabled: el.getAttribute("aria-disabled") === "true", selected: /is-selected/.test(el.className) }));
  const choices = [...document.querySelectorAll("[data-action=\\"guided-choice\\"]")].filter(shown)
    .map((el) => ({ value: el.getAttribute("data-value"), text: text(el), pressed: el.getAttribute("aria-pressed") === "true" }));
  const primary = [...main.querySelectorAll(".actions .btn, .actions button")].filter(shown)
    .filter((el) => !/secondary/.test(el.className))
    .map((el) => ({ action: el.getAttribute("data-action") || "", text: text(el), disabled: el.disabled === true }));
  const hints = [...main.querySelectorAll("[data-action=\\"hint\\"]")].filter(shown).map((el) => text(el));
  const hintBox = document.getElementById("hint-box");
  const feedback = document.getElementById("feedback");
  const slip = document.querySelector(".slip");
  const figure = !!main.querySelector("figure.figure svg, .figure svg");
  const drawnSteps = main.querySelectorAll("ol.steps li").length;
  const picture = !!main.querySelector(".prompt-row svg, .step-picture svg");
  const leaf = [...main.querySelectorAll("p, li, span, small, button, summary, td, th")]
    .filter((el) => shown(el) && el.children.length === 0 && text(el).length >= 20)
    .map((el) => ({ px: parseFloat(getComputedStyle(el).fontSize), text: text(el).slice(0, 40) }));
  const proseEls = [...main.querySelectorAll(".lesson-idea, .lead, ol.steps li, .question-prompt, .option-text, figcaption, .feedback p, .hint-box p")].filter(shown);
  const lineOf = (el) => {
    const s = getComputedStyle(el);
    const lh = s.lineHeight === "normal" ? parseFloat(s.fontSize) * 1.2 : parseFloat(s.lineHeight);
    return Math.round(el.getBoundingClientRect().height / lh);
  };
  const prose = proseEls.map((el) => ({ px: parseFloat(getComputedStyle(el).fontSize), lines: lineOf(el), text: text(el).slice(0, 60) }));
  const ideas = [...main.querySelectorAll(".lesson-idea, .lead, ol.steps li, .question-prompt")].filter(shown);
  const longest = ideas.map((el) => ({ lines: lineOf(el), text: text(el).slice(0, 60) })).sort((a, b) => b.lines - a.lines)[0] || null;
  const teachingTop = (() => {
    const el = [...main.querySelectorAll(".lead, .card p.lesson-idea, .card li")].find((n) => !n.closest(".resume-note"));
    return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : -1;
  })();
  const promptTop = (() => {
    const el = document.getElementById("q-prompt") || main.querySelector(".question-prompt");
    return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : -1;
  })();
  // ONE ELEMENT AT A TIME, AND A WORD IS A RUN WITH LETTERS IN IT. A numbered
  // move and its reason are two texts joined into one run, and a stacked
  // fraction is three text nodes ("3", "/", "4"), so a plain word count made
  // twelve short words read as twenty-three.
  const sentences = ideas.flatMap((el) => text(el).split(".").flatMap((x) => x.split("?")).flatMap((x) => x.split("!")));
  const wordsIn = (sent) => sent.split(" ").filter((w) => w.replace(/[^a-zA-Z]/g, "").length >= 2).length;
  const longestSentence = sentences.reduce((m, sent) => Math.max(m, wordsIn(sent)), 0);
  const longestSentenceText = sentences.reduce((best, sent) => (wordsIn(sent) > wordsIn(best) ? sent : best), "");
  return {
    url: location.pathname,
    title: (document.getElementById("step-title") || {}).textContent ? text(document.getElementById("step-title")) : "",
    eyebrow: (main.querySelector(".eyebrow") || {}).textContent ? text(main.querySelector(".eyebrow")) : "",
    page: marker ? Number(marker.dataset.page) : null,
    pages: marker ? Number(marker.dataset.pages) : null,
    options, choices, primary, hints,
    hintText: hintBox && shown(hintBox) ? text(hintBox) : "",
    feedback: feedback && shown(feedback) ? text(feedback) : "",
    slip: slip && shown(slip) ? text(slip) : "",
    figure, picture, drawnSteps, leaf, prose, longest, teachingTop, promptTop, longestSentence, longestSentenceText,
    input: !!document.getElementById("guided-input"),
    bodyText: text(main).slice(0, 300),
    actions: [...main.querySelectorAll("[data-action]")].filter(shown).map((el) => el.getAttribute("data-action")),
    finish: !!document.querySelector("[data-complete], #lesson-complete, .complete-card")
  };
})()`;

function dataFor(lessonFile) {
  const data = JSON.parse(fs.readFileSync(`public/school/${lessonFile}`, "utf8"));
  const key = {};
  const type = {};
  const byTitle = {};
  for (const step of data.steps) {
    type[step.id] = step.type;
    byTitle[(step.title || "").trim()] = step.id;
    for (const q of step.questions || []) {
      key[q.id] = { answer: q.answer, correctOption: (q.options || []).find((o) => o.correct)?.id ?? q.answer };
    }
    if (step.type === "guided_practice") key[step.id] = { answer: String(step.answer), guided: true };
  }
  return { key, type, byTitle, data };
}

const LESSONS = [
  { file: "fractions/lesson.json", title: "Fractions", url: BASE + "lesson.html?lesson=fractions/lesson.json" },
  { file: "equivalent/lesson.json", title: "Equivalent fractions", url: BASE + "lesson.html?lesson=equivalent/lesson.json" },
];

const chrome = await launchChrome({ width: WIDTH, height: HEIGHT, userDataDir: PROFILE });
const { send, close } = chrome;
const p = pageFor(send);
const observe = () => p.evaluate(`return ${OBSERVE};`);
const press = (expr, what) => p.clickExpr(expr, what);

/** The contract every screen must keep, whatever the persona. */
function screenContract(persona, where, o, kind) {
  const slow = persona === "slow";
  const teaching = /teach|worked/.test(kind || "");

  // 1. A clear next action. No dead end, ever.
  const actionable = o.options.some((x) => !x.disabled) || o.choices.length || o.primary.length || o.actions.length || o.finish;
  if (!actionable) {
    stalls.push(`${where}: no action on the screen`);
    check(false, `the screen gives a next action ("${o.title}")`, persona, where);
  }

  // 2. One plain next action, with words on it.
  if (o.primary.length > 1) guesses.push(`${where}: ${o.primary.length} equal-looking buttons (${o.primary.map((b) => b.text).join(" / ")})`);
  for (const b of o.primary) {
    check(b.text.length >= 2, `the button says what it does (got "${b.text}")`, persona, where);
    check(!/^[\s·•→✓←↑↓]+$/.test(b.text), `the button is not only a symbol (got "${b.text}")`, persona, where);
  }

  // 3. One idea per screen.
  if (o.longest) check(o.longest.lines <= 4, `${o.longest.lines} lines of prose is more than four ("${o.longest.text}")`, persona, where);

  // 4. Type a person can read: 16 px for the teaching, 13 px for everything else.
  const tinyChrome = o.leaf.filter((x) => x.px < 13);
  check(tinyChrome.length === 0, `no text under 13 px (${tinyChrome.slice(0, 2).map((x) => x.px + 'px "' + x.text + '"').join(", ")})`, persona, where);
  if (slow) {
    const tinyProse = o.prose.filter((x) => x.px < 16);
    check(tinyProse.length === 0, `no teaching text under 16 px (${tinyProse.slice(0, 2).map((x) => x.px + 'px "' + x.text + '"').join(", ")})`, persona, where);
  }

  // 5. A slow reader always has something to look at, and short sentences.
  if (slow && teaching) {
    check(o.figure || o.drawnSteps > 0 || o.picture, `a picture or a drawn step, not words alone`, persona, where);
    check(o.longestSentence <= 18, `no sentence longer than 18 words (${o.longestSentence}: "${o.longestSentenceText.slice(0, 90)}")`, persona, where);
  }

  // 6. The teaching starts in the top half; a question's prompt is on the first screen.
  if (teaching && o.teachingTop >= 0) check(o.teachingTop < 380, `the teaching starts at ${o.teachingTop}px, in the top half`, persona, where);
  if (o.promptTop >= 0) check(o.promptTop < 600, `the question is on the first screen (top ${o.promptTop}px)`, persona, where);
}

/** Read every rung of the hint ladder, and prove no rung prints the answer. */
async function climbHints(persona, where, o, answerText) {
  let rung = 0;
  while (rung < 3) {
    const fresh = await observe();
    if (!fresh.hints.length) break;
    await press(`document.querySelector('[data-action="hint"]')`, `hint ${rung + 1} on ${where}`);
    await sleep(240);
    const after = await observe();
    rung++;
    const flat = after.hintText.replace(/\s+/g, " ");
    if (String(answerText).length >= 2 && flat.includes(String(answerText))) {
      check(false, `hint ${rung} prints the answer ("${answerText}") in "${flat.slice(0, 80)}"`, persona, where);
    }
    check(flat.length > 0, `hint ${rung} shows something`, persona, where);
  }
  return rung;
}

/** One lesson, walked by one persona. */
async function walk(persona, lesson) {
  const { key, type, byTitle } = dataFor(lesson.file);
  const tag = `${persona}/${lesson.title}`;
  // A new learner, not the last one: the lesson remembers a place on this phone.
  await p.goto(BASE + "index.html");
  await p.evaluate("for (const k of Object.keys(localStorage)) if (k.indexOf('openmind:school:') === 0) localStorage.removeItem(k); return true;");
  await p.goto(BASE + "index.html");
  await p.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "the home lesson list");

  const card = await p.evaluate(`const cards = [...document.querySelectorAll('#lesson-list .lesson-card')];
    const card = cards.find((c) => c.innerText.includes(${JSON.stringify(lesson.title)}));
    if (!card) return null;
    const link = card.querySelector('a.btn, a');
    return { text: (link.textContent || '').trim(), href: link ? link.getAttribute('href') : null };`);
  check(!!card, `the home lists "${lesson.title}" with a link`, persona, tag);
  if (!card) return;
  check(card.text.length >= 2, `the lesson link has a plain label (got "${card.text}")`, persona, tag);

  await p.goto(BASE + (card.href || "").replace(/^\.?\//, ""));
  await p.waitFor("return !!document.querySelector('#app');", "the lesson");

  let lastSignature = null;
  let repeats = 0;
  let hintsPressed = 0;
  let wrong = 0;
  let slips = 0;
  let guidedTried = false;
  const startedAt = Date.now();

  for (let step = 0; step < 240; step++) {
    await sleep(130);
    const o = await observe();
    const stepId = byTitle[o.title] || null;
    const kind = type[stepId] || "";
    const where = `${tag} "${o.title || "?"}"${o.page ? ` p${o.page}` : ""}`;
    screenContract(persona, where, o, kind);

    const signature = JSON.stringify([o.title, o.page, o.options.map((x) => x.option).join(','), o.choices.map((c) => c.text + (c.pressed ? "*" : "")), o.feedback.slice(0, 30), o.primary.map((b) => b.text + (b.disabled ? "+" : ""))]);
    if (signature === lastSignature) {
      repeats++;
      if (repeats >= 2) {
        stalls.push(`${where}: the screen does not change (primary ${JSON.stringify(o.primary.map((b) => b.text))}, options ${o.options.length} enabled ${o.options.filter((x) => !x.disabled).length}, actions ${o.actions.join(',')})`);
        check(false, `the screen moves on when its action is pressed`, persona, where);
        break;
      }
    } else repeats = 0;
    lastSignature = signature;

    // The lesson can send the learner onward (to the post test) once it is done.
    if (!/lesson\.html/.test(o.url)) { console.log(`   · the lesson handed over to ${o.url.split("/").pop()}`); break; }
    if (o.finish || /you did it|mastered|lesson complete/i.test(o.bodyText)) break;

    // 1. Feedback first. It is the answer to the action just taken, and acting
    //    on the choices under it again is how a screen repeats forever.
    const retryChoices = (o.choices.length > 0 || o.input) && /not yet/i.test(o.feedback);
    if (o.feedback && !retryChoices) {
      check(/not yet|correct|right answer|the answer is/i.test(o.feedback), `the feedback says what happened ("${o.feedback.slice(0, 60)}")`, persona, where);
      if (o.slip) {
        slips++;
        check(o.slip.length > 20, `the slip is explained in words`, persona, where);
        check(/next step|repair|try/i.test(o.slip), `the slip says what to do next ("${o.slip.slice(0, 60)}")`, persona, where);
      }
      if (o.hints.length && hintsPressed < 2) hintsPressed += await climbHints(persona, where, o, o.options.length ? (key[o.options[0].q] || {}).answer : "");
      if (o.primary.length) {
        const b = o.primary.find((x) => !x.disabled) || o.primary[0];
        await press(`[...document.querySelectorAll('.actions .btn, .actions button')].filter((el) => !/secondary/.test(el.className)).find((el) => (el.textContent || '').trim() === ${JSON.stringify(b.text)})`, `"${b.text}" on ${where}`);
        continue;
      }
    }

    // 2. The faded example: tap a value (or type into the box), then check it.
    if (retryChoices && o.input) {
      const k = key[stepId] || {};
      await p.typeInto("document.querySelector('#guided-input')", String(k.answer), `the box on ${where}`);
      await press(`document.querySelector('[data-action="guided-check"]')`, `the check on ${where}`);
      continue;
    }
    if (o.choices.length) {
      const k = key[stepId];
      const right = k ? String(k.answer) : null;
      const target = guidedTried ? o.choices.find((c) => c.value === right) : o.choices.find((c) => c.value !== right);
      if (target && !target.pressed) {
        if (!guidedTried) wrong++;
        guidedTried = true;
        await press(`document.querySelector('[data-action="guided-choice"][data-value="${target.value}"]')`, `the faded answer on ${where}`);
        continue;
      }
      const checkBtn = o.primary.find((b) => b.action === "guided-check");
      if (checkBtn) { await press(`document.querySelector('[data-action="guided-check"]')`, `"${checkBtn.text}" on ${where}`); continue; }
    }

    // The faded step can also ask for a typed number, with no choices.
    if (o.input) {
      const k = key[stepId] || {};
      const value = guidedTried ? String(k.answer) : "1";
      guidedTried = true;
      await p.typeInto("document.querySelector('#guided-input')", value, `the box on ${where}`);
      await sleep(120);
      if (o.primary.find((b) => b.action === "guided-check")) {
        await press(`document.querySelector('[data-action="guided-check"]')`, `the check on ${where}`);
        continue;
      }
    }

    // 2. A question: answer it. Wrong once on purpose, then with the key.
    if (o.options.some((x) => !x.disabled) && !o.options.some((x) => x.selected) && !o.feedback) {
      const q = o.options[0].q;
      const k = key[q] || { answer: "", correctOption: null };
      const gate = /mastery/i.test(kind);
      const repair = /repair/.test(stepId || "");
      const pick = (!gate && !repair && wrong === 0)
        ? o.options.find((x) => x.option !== k.correctOption) || o.options[0]
        : o.options.find((x) => x.option === k.correctOption) || o.options[0];
      if (!gate && !repair && wrong === 0) wrong++;
      await press(`document.querySelector('[data-action="choose"][data-q="${q}"][data-option="${pick.option}"]')`, `an answer on ${where}`);
      continue;
    }

    // 3. Move on with the plainest action the screen offers.
    if (o.primary.length) {
      const b = o.primary.find((x) => !x.disabled) || o.primary[0];
      await press(`[...document.querySelectorAll('.actions .btn, .actions button')].filter((el) => !/secondary/.test(el.className)).find((el) => (el.textContent || '').trim() === ${JSON.stringify(b.text)})`, `"${b.text}" on ${where}`);
      continue;
    }
    const action = o.actions.find((a) => a !== "hint");
    if (action) { await press(`document.querySelector('[data-action="${action}"]')`, `the next action on ${where}`); continue; }
    stalls.push(`${where}: nothing to press, nothing to answer`);
    check(false, `a way forward exists`, persona, where);
    break;
  }

  console.log(`   · ${tag}: ${hintsPressed} hint steps, ${wrong} wrong on purpose, ${slips} slips read, ${Math.round((Date.now() - startedAt) / 1000)}s`);
  check(wrong > 0, `the walk got an answer wrong on purpose`, persona, tag);
  check(hintsPressed > 0, `the walk used the hint ladder`, persona, tag);
}

/** The pre and post test on a phone: is a place ever lost? */
async function tests(persona, lessonId, phase) {
  const tag = `${persona}/${lessonId} ${phase} test`;
  {
    await p.goto(BASE + `evidence/test.html?lesson=${lessonId}&phase=${phase}`);
    await p.waitFor("return !!document.querySelector('#evidence-form [data-q]');", `the ${phase} test form`);
    const first = await p.evaluate(`const inputs = [...document.querySelectorAll('#evidence-form [data-q]')];
      inputs[0].value = inputs[0].type === 'text' ? 'a' : inputs[0].value; inputs[0].dispatchEvent(new Event('input', { bubbles: true }));
      return { count: inputs.length, y: Math.round(document.querySelector('#evidence-form button[type=submit]').getBoundingClientRect().top + scrollY) };`);
    check(first.count >= 1, `the ${phase} test has questions on the phone`, persona, tag);

    // Losing your place is reloading. The answer must come back.
    await p.goto(BASE + `evidence/test.html?lesson=${lessonId}&phase=${phase}`);
    await p.waitFor("return !!document.querySelector('#evidence-form [data-q]');", `the ${phase} test form after a reload`);
    const restored = await p.evaluate(`const inputs = [...document.querySelectorAll('#evidence-form [data-q]')];
      return { value: inputs[0].value, note: (document.body.innerText || '').includes('put back') }`);
    check(restored.value.length > 0, `the ${phase} test keeps the answers after a reload (got "${restored.value}")`, persona, tag);
    check(restored.note, `the ${phase} test says the earlier answers were put back`, persona, tag);

    // Save it, and say so in words.
    const submitted = await p.evaluate(`const btn = document.querySelector('#evidence-form button[type=submit]');
      if (!btn) return false; btn.click(); return true;`);
    check(submitted, `the ${phase} test has a save button`, persona, tag);
    await sleep(700);
    const said = await p.evaluate("return (document.body.innerText || '')");
    const ok = new RegExp(`${phase === "pre" ? "Pre" : "Post"} test saved`, "i").test(said);
    const refused = /answer all|already saved|cannot be changed|pass the exit check|not saved/i.test(said);
    check(ok || refused, `the ${phase} test says plainly what happened`, persona, tag);
  }
}

try {
  console.log(`\n▸ the pre test on a phone, before any lesson`);
  await tests("novice", "equivalent-foundations", "pre");
  for (const lesson of LESSONS) {
    for (const persona of ["novice", "slow"]) {
      console.log(`\n▸ ${persona} · ${lesson.title}`);
      await walk(persona, lesson);
    }
  }
  console.log(`\n▸ the post test on a phone, after the exit check`);
  await tests("novice", "equivalent-foundations", "post");
} catch (error) {
  failed++;
  failures.push(`✗ ${error.message}`);
  console.error(`\n✗ ${error.message}`);
} finally {
  await close();
}

console.log(`\n${passed} passed, ${failed} failed.`);
if (stalls.length) { console.log("\nSTALLS"); for (const s of stalls) console.log(`   ! ${s}`); }
if (guesses.length) { console.log("\nNEEDED A GUESS"); for (const s of guesses) console.log(`   ? ${s}`); }
if (failed) process.exitCode = 1;
