#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// ONE IDEA PER SCREEN, MEASURED.
//
// The bar: a teaching screen carries about four lines of prose at 360 px. This
// check opens EVERY screen of EVERY lesson at 360 px and counts the rendered
// lines of prose on it. A screen above four lines fails, so the screens cannot
// grow back after the split.
//
// It also holds the lesson SHAPE, so a new lesson cannot arrive without the
// rhythm the learner needs: teach screens, a worked example, a guided question,
// a solo question of the same kind, a transfer question that looks different,
// practice, an unseen exit check and a retry set.
//
//   node scripts/school-screen-lines.mjs
//
// It starts its own static server on a free port, so it needs nothing running
// and it is safe to call from `npm run verify`.
// ─────────────────────────────────────────────────────────────────────────────
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { spawn } from "node:child_process";
import { launchChrome, pageFor, sleep } from "./browser.mjs";

const ROOT = "public/school";
const WIDTH = 360;
const MAX_LINES = 4;
const PORT = Number(process.env.SCHOOL_PORT ?? 8123);
const BASE = process.env.SCHOOL_BASE ?? `http://127.0.0.1:${PORT}/school/`;

let passed = 0;
let failed = 0;
const check = (condition, message) => {
  if (condition) { passed++; }
  else { failed++; console.log(`   ✗ FAIL: ${message}`); }
};
const section = (name) => console.log(`\n▸ ${name}`);

// ── a static server of our own ───────────────────────────────────────────────
let server = null;
async function ensureServer() {
  if (process.env.SCHOOL_BASE) return;
  const up = await fetch(BASE + "lessons.json").then((r) => r.ok).catch(() => false);
  if (up) return;
  server = spawn("python3", ["-m", "http.server", String(PORT), "--bind", "127.0.0.1", "--directory", "public"], {
    stdio: "ignore",
  });
  for (let i = 0; i < 40; i++) {
    const ok = await fetch(BASE + "lessons.json").then((r) => r.ok).catch(() => false);
    if (ok) return;
    await sleep(250);
  }
  throw new Error(`the static server did not answer on ${BASE}`);
}

const index = JSON.parse(fs.readFileSync(path.join(ROOT, "lessons.json"), "utf8"));
const lessons = index.lessons.map((entry) => ({
  entry,
  data: JSON.parse(fs.readFileSync(path.join(ROOT, entry.data), "utf8")),
}));

// ── the shape every lesson must have ────────────────────────────────────────
section("every lesson has the teaching rhythm");
for (const { entry, data } of lessons) {
  const steps = data.steps || [];
  const byId = (id) => steps.find((s) => s.id === id);
  const teach = steps.filter((s) => s.type === "teach");
  const worked = steps.filter((s) => s.type === "worked_example");
  const guided = steps.filter((s) => s.type === "guided_practice");
  const practice = steps.filter((s) => s.type === "independent_practice");
  const gate = byId("mastery");
  const solo = byId("solo-same");
  const transfer = byId("transfer");
  check(teach.length >= 3, `${entry.id}: ${teach.length} teach screens before the worked example`);
  check(worked.length >= 1, `${entry.id}: a worked example with every step explained`);
  check(guided.length >= 1 && guided[0].shown && guided[0].shown.length >= 1, `${entry.id}: a guided question with the first step given`);
  check(!!solo && solo.questions && solo.questions.length >= 1, `${entry.id}: a solo question of the same kind`);
  check(!!transfer && transfer.questions && transfer.questions.length >= 1, `${entry.id}: a transfer question that looks different`);
  const practiceStep = byId("practice");
  check(!!practiceStep && practiceStep.questions.length >= 4, `${entry.id}: practice questions`);
  check(!!gate && gate.questions.length >= 6, `${entry.id}: an exit check of at least six questions`);
  check(!!gate && Array.isArray(gate.retryQuestions) && gate.retryQuestions.length >= 6, `${entry.id}: a second, unseen exit set`);
  check(!!gate && gate.passMark >= 0.8, `${entry.id}: the exit check needs 80 per cent`);
  // The order is the teaching: idea, then watch one, then do one together,
  // then alone, then a different shape, then practice, then the check.
  const order = steps.map((s) => s.id);
  const at = (id) => order.indexOf(id);
  check(at(teach[0].id) < at(worked[0].id) && at(worked[0].id) < at(guided[0].id) &&
    at(guided[0].id) < at("solo-same") && at("solo-same") < at("transfer") &&
    at("transfer") < at("practice") && at("practice") < at("mastery"),
    `${entry.id}: teach → worked → guided → solo → transfer → practice → exit check, in that order`);
  check(teach.every((s) => (s.body || []).length > 0), `${entry.id}: every teach screen carries teaching text`);
}

// ── every screen, measured at 360 px ────────────────────────────────────────
section("every teaching screen is four lines of prose or fewer at 360 px");

const PROSE = `return (() => {
  const skip = ".reading-tools, .actions, .dots, .card.soft, .lesson-meta, .eyebrow, .idea-progress, .progress, header, footer, .hint-box, .feedback";
  const nodes = [...document.querySelectorAll("#app p, #app li")].filter((el) => {
    if (el.closest(skip)) return false;
    if (el.classList.contains("small") || el.classList.contains("muted")) return false;
    if (!(el.innerText || "").trim()) return false;
    return true;
  });
  let lines = 0;
  const parts = [];
  for (const el of nodes) {
    const cs = getComputedStyle(el);
    const lh = parseFloat(cs.lineHeight) || 24;
    const n = Math.max(1, Math.round(el.getBoundingClientRect().height / lh));
    lines += n;
    parts.push(n + ":" + (el.innerText || "").trim().slice(0, 40));
  }
  return { lines, parts };
})()`;

await ensureServer();
const chrome = await launchChrome({ width: WIDTH, height: 760, userDataDir: "/tmp/openmind-school-screen-lines" });
const { send, close } = chrome;
const p = pageFor(send);

const stateFor = (data, stepId, page) => ({
  v: 1,
  lessonId: data.id,
  lessonVersion: data.version,
  stepId,
  cursors: { "start-check": 0, "repair-check": 0, practice: 0 },
  page: { [stepId]: page },
  answers: {},
  hintUsed: {},
  hintLevel: {},
  gate: { answers: {}, index: 0, submitted: false, score: 0, passed: false, failedSkills: [], seen: {}, set: [], repeat: false },
  reviewReturn: null,
  mastery: null,
  completed: false,
  skillMisses: {},
  reveal: {},
  preSkipped: true,
  retry: null,
  slow: null,
  updatedAt: Date.now(),
});

try {
  for (const { entry, data } of lessons) {
    const key = data.renderer.storageKey;
    const url = new URL(entry.href, BASE).href;
    const teaching = (data.steps || []).filter((s) => ["teach", "worked_example", "guided_practice"].includes(s.type));
    let screens = 0;
    let worst = 0;
    let worstWhere = "";
    for (const step of teaching) {
      let total = 1;
      for (let page = 0; page < total; page++) {
        await p.goto(BASE + "index.html");
        await p.evaluate(`localStorage.setItem(${JSON.stringify(key)}, ${JSON.stringify(JSON.stringify(stateFor(data, step.id, page)))}); return true;`);
        await p.goto(url);
        await sleep(220);
        const marker = await p.evaluate("const m=document.getElementById('page-marker'); return m ? { page: Number(m.dataset.page), pages: Number(m.dataset.pages) } : null;");
        if (!marker) { check(false, `${entry.id}/${step.id}: the screen says which page it is`); break; }
        total = marker.pages;
        screens += 1;
        const prose = await p.evaluate(PROSE);
        if (prose.lines > worst) { worst = prose.lines; worstWhere = `${step.id} page ${page + 1}`; }
        check(prose.lines <= MAX_LINES,
          `${entry.id}/${step.id} page ${page + 1}/${total}: ${prose.lines} lines of prose at ${WIDTH}px (max ${MAX_LINES})${prose.lines > MAX_LINES ? ` — ${prose.parts.join(" | ")}` : ""}`);
      }
    }
    console.log(`   · ${entry.id}: ${screens} teaching screens, longest ${worst} lines (${worstWhere})`);
    check(screens >= 12, `${entry.id}: the lesson is split into ${screens} teaching screens, not a few long ones`);
  }
} catch (error) {
  failed++;
  console.error(`\n✗ FAIL: ${error.message}`);
} finally {
  await close();
  if (server) server.kill();
}

console.log(`\n${passed} passed, ${failed} failed.`);
console.log(`A screen carries at most ${MAX_LINES} lines of prose at ${WIDTH}px.`);
if (failed) process.exitCode = 1;
