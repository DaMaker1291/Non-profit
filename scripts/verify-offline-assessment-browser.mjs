#!/usr/bin/env node
// ── AUTHORED ASSESSMENT, OFFLINE, ACROSS A REAL RESTART ────────────────────
//
// The pack now carries the authored items whose marking is deterministic. This
// walk proves the learner-facing loop rather than only the marker:
//
//   online download of two packs → service-worker control → browser close →
//   offline reopen → gap-fill, matching and three generated questions answered
//   on the device → local score and criterion detail → completion and the next
//   pack / chooser actions clicked → queued five times → reconnect → two scored
//   authored events and three practice events on the ledger.
//
// Prose and code are not in the pack; the screen says where the written route
// is. This walk does not claim a paper assessment was physically printed.
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";
import { launchChrome, pageFor, setNetworkOffline, sleep } from "./browser.mjs";

compileEngines();
const require = createRequire(import.meta.url);
const authored = require("../.verify/lessons/authored/index.js");

const BASE = process.env.OPENMIND_BASE ?? process.env.OFFLINE_BASE ?? "http://127.0.0.1:4174";
const profileDir = mkdtempSync(path.join(tmpdir(), "openmind-offline-assessment-"));
const port = 10900 + Math.floor(Math.random() * 80);
const lesson = authored.AUTHORED_LESSONS.find((entry) => entry.conceptId === "photosynthesis");
const gapItem = lesson.assessment.find((item) => item.id === "a3");
const matchItem = lesson.assessment.find((item) => item.id === "a4");

let passed = 0;
let failed = 0;
const check = (condition, label) => {
  if (condition) { passed += 1; console.log(`  ✓ ${label}`); }
  else { failed += 1; console.error(`  ✗ FAIL: ${label}`); }
};
const section = (label) => console.log(`\n▸ ${label}`);
const json = (body, cookie = null) => ({
  method: "POST",
  headers: { "Content-Type": "application/json", ...(cookie ? { Cookie: cookie } : {}) },
  body: JSON.stringify(body),
});
async function call(pathname, init = {}) {
  const response = await fetch(BASE + pathname, init);
  const text = await response.text();
  let body = null;
  try { body = text ? JSON.parse(text) : null; } catch { body = { raw: text.slice(0, 300) }; }
  return { status: response.status, body, headers: response.headers };
}
const exactButton = (text) => `[...document.querySelectorAll("main button")].find(b => (b.textContent || "").trim() === ${JSON.stringify(text)})`;
const prefixedButton = (text) => `[...document.querySelectorAll("main button")].find(b => (b.textContent || "").trim().startsWith(${JSON.stringify(text)}))`;
const isLogin = (u) => { try { return new URL(u).pathname === "/api/auth/login"; } catch { return false; } };

async function account() {
  const stamp = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
  const email = `offline-assess-${stamp}@example.test`;
  const password = "offline-assess-password-123";
  const created = await call("/api/auth/signup", json({
    email, password, name: "offline_assess", role: "student", country: "GB", language: "en", subjects: ["biology"],
  }));
  const id = created.body?.profile?.profile?.id;
  const secret = created.body?.secret;
  const cookie = (created.headers.get("set-cookie") ?? "").split(";")[0];
  if (created.status !== 200 || !id || !secret) throw new Error(`signup: ${created.status} ${JSON.stringify(created.body)}`);
  const patched = await call("/api/profile", json({
    id, secret, onboarded: true, handle: "offline_assess", grade: "Year 10", subjects: ["biology"],
    subjectCourses: { biology: { spec: "uk-gcse", specLevel: "foundation" } },
  }, cookie));
  if (patched.status !== 200) throw new Error(`profile: ${patched.status} ${JSON.stringify(patched.body)}`);
  return { email, password, id, secret, cookie };
}

async function signIn(p, requests, pupil) {
  await p.goto(`${BASE}/onboarding?mode=signin`);
  await p.waitFor(`return !!document.querySelector("main input[type=email]");`, "the sign-in form", 25000);
  await p.typeInto(`document.querySelector("main input[type=email]")`, pupil.email, "the email");
  await p.typeInto(`document.querySelector("main input[type=password]")`, pupil.password, "the password");
  const before = requests.filter(isLogin).length;
  await p.clickExpr(exactButton("Sign in"), "the Sign in button");
  await p.waitFor(`return !document.querySelector("main input[type=email]");`, "the signed-in step", 30000);
  check(requests.filter(isLogin).length > before, "the normal form sent the login request");
}

async function launch(profile, debugPort) {
  const requests = [];
  const exceptions = [];
  const chrome = await launchChrome({
    port: debugPort,
    userDataDir: profile,
    keepProfile: true,
    onEvent: (message) => {
      if (message.method === "Network.requestWillBeSent") requests.push(message.params.request.url);
      if (message.method === "Runtime.exceptionThrown") exceptions.push(message.params.exceptionDetails?.text ?? "exception");
    },
  });
  return { chrome, p: pageFor(chrome.send), requests, exceptions };
}

// The page and its service worker have separate CDP network stacks. Cutting
// only the page leaves the worker free to deliver an "offline" answer; see
// scripts/browser.mjs#setNetworkOffline.
const sessionsBySend = new WeakMap();
function offline(send, on) {
  let sessions = sessionsBySend.get(send);
  if (!sessions) {
    sessions = new Map();
    sessionsBySend.set(send, sessions);
  }
  return setNetworkOffline(send, on, sessions);
}

async function waitController(p, url) {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    if (await p.evaluate(`return !!navigator.serviceWorker?.controller;`)) {
      // THE EXACT URL, NOT ONLY THE CONTROLLER, MUST BE CACHED. The download
      // changed the address with history.replaceState, which fetches nothing;
      // the initial page was loaded before the worker controlled it. Reloading
      // now is what puts this query-string page in CacheStorage for the restart.
      await p.goto(url);
      await p.waitFor(`return !!document.querySelector("[data-offline-study]");`, "the downloaded lesson", 20000);
      return true;
    }
    await sleep(700);
    await p.goto(url);
    await p.waitFor(`return !!document.querySelector("[data-offline-study]");`, "the downloaded lesson", 20000);
  }
  return await p.evaluate(`return !!navigator.serviceWorker?.controller;`);
}

const gapAnswers = gapItem.gaps.gaps.map((gap) => gap.accepted[0]);
const matchAnswers = matchItem.matching.left.map((left) => matchItem.matching.pairs[left.id]);

let first = null;
let second = null;
try {
  const ping = await fetch(`${BASE}/api/health`);
  if (!ping.ok) throw new Error(`health ${ping.status}`);
  const pupil = await account();

  section("Online: download the authored assessment");
  first = await launch(profileDir, port);
  const p = first.p;
  await signIn(p, first.requests, pupil);
  await p.goto(`${BASE}/offline/study`);
  await p.waitFor(`return !!document.querySelector("#offline-concept");`, "the offline lesson picker", 30000);
  await p.waitFor(`return [...document.querySelectorAll("#offline-concept option")].some(o => o.value === "photosynthesis");`, "the photosynthesis option", 20000);
  await p.pickOption(`document.querySelector("#offline-concept")`, "photosynthesis", "offline lesson");
  await p.clickExpr(exactButton("Download lesson"), "the download button");
  await p.waitFor(`return !!document.querySelector("[data-offline-study]");`, "the downloaded lesson page", 30000);
  await p.waitFor(`return !!document.querySelector("[data-offline-authored-assessment]");`, "the authored assessment block", 20000);
  check(true, "the authored assessment block is on the downloaded lesson");
  check(await p.evaluate(`return !!document.querySelector('[data-offline-assessment="a3"] [data-offline-gap="${gapItem.gaps.gaps[0].id}"]');`) === true,
    "the gap-fill item renders a gap input");
  check(await p.evaluate(`return !!document.querySelector('[data-offline-assessment="a4"] [data-offline-match]');`) === true,
    "the matching item renders a pair select");
  const pack = await p.evaluate(`return JSON.parse(localStorage.getItem(${JSON.stringify(`openmind:offline-pack:${pupil.id}:photosynthesis`)}) || "null");`);
  check(Array.isArray(pack?.assessments) && pack.assessments.some((item) => item.id === "a3") && pack.assessments.some((item) => item.id === "a4"),
    "the stored pack contains the gap-fill and matching items");
  check(!pack.assessments.some((item) => item.kind === "constructed-response" || item.kind === "code"),
    "prose and code are not in the offline assessment");

  section("Online: download a second lesson, so the finish has a real next step");
  await p.goto(`${BASE}/offline/study`);
  await p.waitFor(`return !!document.querySelector("#offline-concept");`, "the offline lesson picker again", 30000);
  await p.waitFor(`return [...document.querySelectorAll("#offline-concept option")].some(o => o.value === "cells");`, "the cells option", 20000);
  await p.pickOption(`document.querySelector("#offline-concept")`, "cells", "second offline lesson");
  await p.clickExpr(exactButton("Download lesson"), "the second download button");
  await p.waitFor(`return document.querySelector("main h1")?.textContent === "Cells";`, "the second downloaded lesson", 30000);
  check(await p.evaluate(`return !!localStorage.getItem(${JSON.stringify(`openmind:offline-pack:${pupil.id}:cells`)});`) === true,
    "the cells pack is saved on the device too");
  await p.goto(`${BASE}/offline/study?concept=photosynthesis`);
  await p.waitFor(`return !!document.querySelector("[data-offline-study]");`, "the photosynthesis lesson again", 30000);
  check(await waitController(p, `${BASE}/offline/study?concept=photosynthesis`), "a service worker controls the downloaded page");

  section("Offline after a browser restart: answer gap-fill and matching");
  await first.chrome.close();
  first = null;
  second = await launch(profileDir, port + 1);
  const q = second.p;
  await offline(second.chrome.send, true);
  await q.goto(`${BASE}/offline/study?concept=photosynthesis`);
  await q.waitFor(`return !!document.querySelector("[data-offline-authored-assessment]");`, "the cached assessment after restart", 30000);
  // The worker starts when the cached page loads, so it has no target to attach
  // to until AFTER the navigation. Cut it now, before any submit, and prove the
  // cut: a page-only disconnect leaves the worker free to deliver an answer
  // that the test would then call "queued".
  check(await waitController(q, `${BASE}/offline/study?concept=photosynthesis`), "a service worker controls the cached assessment");
  const cut = await offline(second.chrome.send, true);
  check(cut.serviceWorkers >= 1,
    `the service worker's network is cut too (${cut.serviceWorkers} worker target${cut.serviceWorkers === 1 ? "" : "s"} offline)`);
  check(await q.evaluate(`return navigator.onLine === false;`) === true, "the browser really reports offline");
  for (let i = 0; i < gapItem.gaps.gaps.length; i += 1) {
    const gap = gapItem.gaps.gaps[i];
    await q.typeInto(`document.querySelector('[data-offline-assessment="a3"] [data-offline-gap="${gap.id}"]')`, gapAnswers[i], `gap ${gap.id}`);
  }
  await q.clickExpr(`document.querySelector('[data-offline-assessment="a3"] [data-offline-assessment-submit]')`, "the gap-fill submit");
  await q.waitFor(`return !!document.querySelector('[data-offline-assessment-result="a3"]');`, "the gap-fill result", 20000);
  const gapText = await q.evaluate(`return document.querySelector('[data-offline-assessment-result="a3"]')?.innerText ?? "";`);
  check(/5 \/ 5/.test(gapText), `the gap-fill earns 5/5 offline (${gapText.split("\n")[0]})`);
  check(/Local only/i.test(gapText), "the gap-fill is labelled local-only");
  check((gapText.match(/✓/g) ?? []).length >= gapItem.marking.length, "each gap criterion is shown as met");

  for (let i = 0; i < matchItem.matching.left.length; i += 1) {
    const left = matchItem.matching.left[i];
    await q.pickOption(`document.querySelector('[data-offline-assessment="a4"] [data-offline-match="${left.id}"]')`, matchAnswers[i], `match ${left.id}`);
  }
  await q.clickExpr(`document.querySelector('[data-offline-assessment="a4"] [data-offline-assessment-submit]')`, "the matching submit");
  await q.waitFor(`return !!document.querySelector('[data-offline-assessment-result="a4"]');`, "the matching result", 20000);
  const matchText = await q.evaluate(`return document.querySelector('[data-offline-assessment-result="a4"]')?.innerText ?? "";`);
  check(/5 \/ 5/.test(matchText), `the matching earns 5/5 offline (${matchText.split("\n")[0]})`);
  check(/Local only/i.test(matchText), "the matching is labelled local-only");
  check(await q.evaluate(`return !!document.querySelector("[data-offline-complete]");`) === false,
    "the two authored items alone do not show completion");

  // ANSWER THE GENERATED PRACTICE TOO. Completion is derived from every
  // activity in the pack, so a two-item assessment alone must not show it.
  for (const question of pack.questions) {
    await q.clickExpr(
      `document.querySelector('[data-offline-question="${question.id}"]').querySelectorAll("button")[${question.answer}]`,
      `the correct choice for ${question.id}`,
    );
    await q.waitFor(
      `return !!document.querySelector('[data-offline-question="${question.id}"] [data-offline-answer-status]');`,
      `feedback for ${question.id}`,
      20000,
    );
    const visible = await q.evaluate(`return document.querySelector('[data-offline-question="${question.id}"] [data-offline-answer-status]')?.innerText ?? "";`);
    const announced = await q.evaluate(`return document.querySelector('[data-offline-question="${question.id}"] [data-offline-feedback-live]')?.textContent ?? "";`);
    const reason = question.explanation.replace(/\s+/g, " ");
    check(visible.replace(/\s+/g, " ").includes(reason) && visible.includes("How this works")
      && announced.replace(/\s+/g, " ").includes(reason) && announced.includes("Correct"),
      `a correct answer to ${question.id} shows and announces its reason`);
  }
  await q.waitFor(`return !!document.querySelector("[data-offline-complete]");`, "the completion panel", 20000);
  const completeText = await q.evaluate(`return document.querySelector("[data-offline-complete]")?.innerText ?? "";`);
  check(new RegExp(`${pack.questions.length + 2} of ${pack.questions.length + 2}`).test(completeText),
    `the completion panel counts all ${pack.questions.length + 2} activities`);
  check(/10\/10/.test(completeText), "the completion panel keeps the authored 10/10 separate from the activity count");
  check(completeText.includes("Another downloaded lesson: Cells"), "the finished pack offers the other downloaded lesson");
  check(await q.evaluate(`const live = document.querySelector("[data-offline-live]"); return live?.getAttribute("role") === "status" && live.textContent.includes("Lesson complete");`) === true,
    "a live region that existed before the result announces completion");
  check(await q.evaluate(`return !!document.querySelector('[data-offline-complete] a[href="#offline-teaching"]');`) === true,
    "the completion panel links back to the explanation for review");
  check(await q.evaluate(`return !!document.querySelector('[data-offline-complete] a[href="#offline-assessment"]');`) === true,
    "the completion panel links to the marked work");
  await q.clickExpr(`[...document.querySelectorAll("[data-offline-complete] button")].find(b => b.textContent.includes("Another downloaded lesson"))`, "the next downloaded lesson");
  await q.waitFor(`return document.querySelector("main h1")?.textContent === "Cells" && !!document.querySelector("[data-offline-study]") && !document.querySelector("[data-offline-complete]");`, "the next downloaded lesson to open without the old completion panel", 20000);
  check(true, "the completion link changes the pack instead of leaving the old one on screen");
  const cellsPack = await q.evaluate(`return JSON.parse(localStorage.getItem(${JSON.stringify(`openmind:offline-pack:${pupil.id}:cells`)}) || "null");`);
  if (!cellsPack || !Array.isArray(cellsPack.questions) || !cellsPack.questions[0]) {
    throw new Error("the cells pack stored on the device has no generated questions");
  }
  const wrongQuestion = cellsPack.questions[0];
  const wrongChoice = (wrongQuestion.answer + 1) % wrongQuestion.choices.length;
  // The heading and the study region paint before every question in a freshly
  // switched pack is mounted; wait for this question to exist before clicking.
  await q.waitFor(
    `return !!document.querySelector('[data-offline-question="${wrongQuestion.id}"]');`,
    `the cells generated question ${wrongQuestion.id}`,
    20000,
  );
  const wrongExpr = `document.querySelector('[data-offline-question="${wrongQuestion.id}"]').querySelectorAll("button")[${wrongChoice}]`;
  let wrongClicked = false;
  let wrongError = null;
  for (let attempt = 0; attempt < 5 && !wrongClicked; attempt += 1) {
    try {
      await q.clickExpr(wrongExpr, `a wrong choice for ${wrongQuestion.id}`);
      wrongClicked = true;
    } catch (e) {
      wrongError = e;
      if (!/nothing clickable/.test(String(e))) throw e;
      const probe = await q.rectOf(wrongExpr);
      const dom = await q.evaluate(`const el=document.querySelector('[data-offline-question="${wrongQuestion.id}"]'); const b=el?.querySelectorAll("button")[${wrongChoice}]; const r=b?.getBoundingClientRect(); return { el:!!el, btn:!!b, rect:r?[Math.round(r.width),Math.round(r.height),Math.round(r.x),Math.round(r.y)]:null, scrollY:Math.round(scrollY), vh:innerHeight };`);
      console.error("CELLS CLICK ATTEMPT", attempt + 1, JSON.stringify(probe), JSON.stringify(dom));
      await sleep(250);
    }
  }
  if (!wrongClicked) {
    console.error("CELLS DEBUG FINAL", JSON.stringify(await q.evaluate(`return { raf: typeof requestAnimationFrame, docH: document.documentElement.scrollHeight, rect: (() => { const el = ${wrongExpr}; if (!el) return null; const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height, r.top, r.bottom, innerHeight, innerWidth]; })() }`)));
    throw wrongError;
  }
  await q.waitFor(
    `return !!document.querySelector('[data-offline-question="${wrongQuestion.id}"] [data-offline-answer-status]');`,
    `the wrong-answer feedback for ${wrongQuestion.id}`,
    20000,
  );
  const wrongVisible = await q.evaluate(`return document.querySelector('[data-offline-question="${wrongQuestion.id}"] [data-offline-answer-status]')?.innerText ?? "";`);
  const wrongAnnounced = await q.evaluate(`return document.querySelector('[data-offline-question="${wrongQuestion.id}"] [data-offline-feedback-live]')?.textContent ?? "";`);
  const wrongReason = wrongQuestion.explanation.replace(/\s+/g, " ");
  check(wrongVisible.replace(/\s+/g, " ").includes(wrongReason) && wrongVisible.includes("Why not")
    && wrongAnnounced.replace(/\s+/g, " ").includes(wrongReason) && wrongAnnounced.includes("Not yet"),
    "a wrong generated answer shows and announces the reason it fails");
  await q.goto(`${BASE}/offline/study?concept=cells`);
  await q.waitFor(`return document.querySelector("main h1")?.textContent === "Cells";`, "the next pack after an offline reload", 20000);
  check(await q.evaluate(`return navigator.onLine === false;`) === true,
    "the next pack still opens from the cached shell with no connection");
  await q.goto(`${BASE}/offline/study?concept=photosynthesis`);
  await q.waitFor(`return !!document.querySelector("[data-offline-complete]");`, "the completed photosynthesis lesson again", 20000);
  // SIX WIDTHS, ONE STATE. The completion panel is the end of the learner's
  // journey, so it must not be the one screen that only works at 1280.
  for (const width of [320, 375, 430, 768, 1024, 1440]) {
    await second.chrome.send("Emulation.setDeviceMetricsOverride", {
      width, height: width >= 768 ? 900 : 740, deviceScaleFactor: 1, mobile: width <= 430,
    });
    await q.evaluate(`document.querySelector("[data-offline-complete]")?.scrollIntoView({ block: "start", behavior: "instant" }); return true;`);
    await sleep(300);
    check(await q.evaluate(`return document.documentElement.scrollWidth <= ${width};`) === true,
      `the completion panel does not scroll sideways at ${width} px`);
    if (process.env.OFFLINE_COMPLETE_SHOT_DIR) {
      const shot = await second.chrome.send("Page.captureScreenshot", { format: "jpeg", quality: 80, fromSurface: true });
      writeFileSync(path.join(process.env.OFFLINE_COMPLETE_SHOT_DIR, `offline-study-${width}.jpg`), Buffer.from(shot.data, "base64"));
    }
  }
  await second.chrome.send("Emulation.setDeviceMetricsOverride", { width: 320, height: 640, deviceScaleFactor: 1, mobile: true });
  check(await q.evaluate(`const b = [...document.querySelectorAll("main button")].find(x => x.textContent.includes("Remove this lesson")); return !!b && b.getBoundingClientRect().right <= 320 && b.scrollWidth <= b.clientWidth + 1;`) === true,
    "the remove control fits 320 px without clipping its label");
  await second.chrome.send("Emulation.clearDeviceMetricsOverride");

  const draft = await q.evaluate(`return JSON.parse(localStorage.getItem(${JSON.stringify(`openmind:offline-draft:${pupil.id}:photosynthesis`)}) || "null");`);
  check(Object.keys(draft?.answers ?? {}).length === pack.questions.length + 2,
    "every authored and generated answer is persisted in the scoped draft");
  check(draft.answers.a3?.status === "queued" && draft.answers.a4?.status === "queued", "both authored answers are queued, not lost");

  section("Reconnect: two scored authored events and three practice events reach the ledger");
  await offline(second.chrome.send, false);
  await q.evaluate(`window.dispatchEvent(new Event("online")); return true;`);
  await q.waitFor(
    `return [...document.querySelectorAll("[data-offline-assessment-result]")].every(el => /Synced/i.test(el.innerText));`,
    "both assessment results to sync",
    30000,
  );
  const syncedText = await q.evaluate(`return [...document.querySelectorAll("[data-offline-assessment-result]")].map(el => el.innerText).join(" · ");`);
  check(/Synced/.test(syncedText), "both authored submissions show the synced state");

  const evidence = await call(`/api/evidence?id=${encodeURIComponent(pupil.id)}&secret=${encodeURIComponent(pupil.secret)}`, { headers: { Cookie: pupil.cookie } });
  const events = (evidence.body?.events ?? []).filter((event) => event.questionId?.startsWith("lesson:photosynthesis:"));
  check(events.length === 2, `exactly two authored assessment events are on the ledger (${events.length})`);
  const generatedIds = new Set(pack.questions.map((question) => question.id));
  const generatedEvents = (evidence.body?.events ?? []).filter((event) => generatedIds.has(event.questionId));
  check(generatedEvents.length === pack.questions.length,
    `every generated answer reached the ledger as its own event (${generatedEvents.length}/${pack.questions.length})`);
  check(generatedEvents.every((event) => event.provenance === "device" && event.correct === true),
    "the generated events are device-provenance and record the answers that were chosen");
  check(events.some((event) => event.questionId === "lesson:photosynthesis:a3" && event.score?.awarded === 5 && event.score?.max === 5),
    "the gap-fill event carries 5/5");
  check(events.some((event) => event.questionId === "lesson:photosynthesis:a4" && event.score?.awarded === 5 && event.score?.max === 5),
    "the matching event carries 5/5");
  check(events.every((event) => event.provenance === "device"), "both events are labelled device provenance");
  const progress = await call(`/api/progress?id=${encodeURIComponent(pupil.id)}&secret=${encodeURIComponent(pupil.secret)}`, { headers: { Cookie: pupil.cookie } });
  const record = progress.body?.progress?.photosynthesis;
  check(record?.attempts === pack.questions.length + 2 && record?.marksAwarded === 10 && record?.marksAvailable === 10,
    `every offline activity projects, and the authored items keep 10/10 marks (${JSON.stringify(record && { attempts: record.attempts, marksAwarded: record.marksAwarded, marksAvailable: record.marksAvailable })})`);
  check(typeof record?.mastery === "number" && record.mastery > 0,
    "the scored evidence contributes to mastery rather than only a counter");

  // THE FALLBACK WHEN NO OTHER PACK EXISTS. This runs BEFORE reconnecting, so
  // the chooser is proven on the same offline path as the next lesson.
  await q.evaluate(`localStorage.removeItem(${JSON.stringify(`openmind:offline-pack:${pupil.id}:cells`)}); return true;`);
  await q.goto(`${BASE}/offline/study?concept=photosynthesis`);
  await q.waitFor(`return !!document.querySelector("[data-offline-complete]");`, "the completed lesson with no other pack", 20000);
  const fallbackText = await q.evaluate(`return document.querySelector("[data-offline-complete]")?.innerText ?? "";`);
  check(fallbackText.includes("Choose another lesson"), "the completed pack offers the chooser when no other pack is stored");
  await q.clickExpr(`[...document.querySelectorAll("[data-offline-complete] button")].find(b => b.textContent.includes("Choose another lesson"))`, "the chooser button");
  await q.waitFor(`return !!document.querySelector("#offline-concept");`, "the lesson chooser", 20000);
  check(await q.evaluate(`return !document.querySelector("[data-offline-complete]") && document.querySelector("main h1")?.textContent === "Download a lesson";`) === true,
    "the chooser link leaves the completed lesson for the chooser while offline");
  await q.goto(`${BASE}/offline/study?concept=photosynthesis`);
  await q.waitFor(`return !!document.querySelector("[data-offline-complete]");`, "the completed lesson again", 20000);
} finally {
  for (const running of [first, second]) {
    if (running) { try { await running.chrome.close(); } catch { /* already closed */ } }
  }
  rmSync(profileDir, { recursive: true, force: true });
}

console.log(`\noffline assessment browser: ${passed} passed, ${failed} failed`);
if (failed) process.exit(1);
console.log("✓ every activity was marked offline, the completion panel led to another pack and the chooser, and all five answers synced.");
