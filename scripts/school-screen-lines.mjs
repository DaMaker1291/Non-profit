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

// ── the layout of one screen, at one width ──────────────────────────────────
// A screen is not finished because it fits at 360 px. At every width the page
// must not scroll sideways, nothing may leave its column, no text may be cut
// off, and a picture must not sit on the words beside it.
const LAYOUT = `const view = window.innerWidth;
  const app = document.getElementById("app");
  const out = { sideways: document.documentElement.scrollWidth - view, wide: [], clipped: [], overlap: [] };
  const name = (el) => el.tagName.toLowerCase() + (el.className ? "." + String(el.className).split(" ")[0] : "");
  for (const el of app.querySelectorAll("*")) {
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) continue;
    if (r.right > view + 1 || r.left < -1) out.wide.push(name(el) + " " + Math.round(r.left) + "→" + Math.round(r.right));
  }
  for (const el of app.querySelectorAll("p, li, figcaption, h2, .option")) {
    if (el.scrollWidth > el.clientWidth + 1) out.clipped.push(name(el) + " " + el.scrollWidth + ">" + el.clientWidth);
  }
  for (const row of app.querySelectorAll(".lead-row, .prompt-row")) {
    const pic = row.querySelector(".step-pic");
    const text = row.querySelector(".lead, .question-prompt, p");
    if (pic && text) {
      const a = pic.getBoundingClientRect(), b = text.getBoundingClientRect();
      if (a.right > b.left + 1 && a.bottom > b.top + 1 && a.top < b.bottom - 1) out.overlap.push("the picture sits on its text");
    }
  }
  const svg = app.querySelector("figure svg");
  if (svg) {
    const box = svg.getBoundingClientRect();
    const column = svg.closest("figure").getBoundingClientRect();
    if (box.width > column.width + 1) out.wide.push("figure svg wider than its column");
  }
  return out;`;

// The widths every screen is measured at. 320 is the narrowest phone still in
// use, 1440 a laptop: a page that only works at one width is not finished.
const WIDTHS = [320, 360, 768, 1440];

await ensureServer();
// A FRESH PROFILE EVERY RUN. The service worker caches the lesson and its
// stylesheet, so a reused profile measured the copy from the previous run:
// a page edited between runs was still read as it was before the edit.
const PROFILE = "/tmp/openmind-school-screen-lines";
fs.rmSync(PROFILE, { recursive: true, force: true });
const chrome = await launchChrome({ width: WIDTH, height: 760, userDataDir: PROFILE });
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
    let lowestFirst = 0;
    let lowestFirstWhere = "";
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
        // The teaching must start on the first screen, not below it.
        if (page === 0) {
          // The teaching line is the first thing the learner must read: the
          // lead sentence, the idea, or the numbered move. The saved-place note
          // is not teaching, so it is never the line this measures.
          const first = await p.evaluate(`const el = [...document.querySelectorAll("#app .lead, #app .card p.lesson-idea, #app .card li")]
              .find((node) => !node.closest(".resume-note"));
            if (!el) return -1;
            return Math.round(el.getBoundingClientRect().top + window.scrollY);`);
          if (first >= 0) {
            if (first > lowestFirst) { lowestFirst = first; lowestFirstWhere = `${step.id} page ${page + 1}`; }
            check(first < 380,
              `${entry.id}/${step.id}: the teaching starts at ${first}px, in the top half of a 760px phone`);
          }
        }
        for (const width of WIDTHS) {
          await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 800 });
          await sleep(90);
          const layout = await p.evaluate(LAYOUT);
          const where = `${entry.id}/${step.id} page ${page + 1}/${total} at ${width}px`;
          check(layout.sideways <= 0, `${where}: no sideways scroll (${layout.sideways}px)`);
          check(layout.wide.length === 0, `${where}: nothing leaves its column — ${layout.wide.slice(0, 3).join(" | ")}`);
          check(layout.clipped.length === 0, `${where}: no cut-off text — ${layout.clipped.slice(0, 3).join(" | ")}`);
          check(layout.overlap.length === 0, `${where}: ${layout.overlap.slice(0, 2).join(" | ")}`);
        }
        await send("Emulation.clearDeviceMetricsOverride");
        await sleep(60);
      }
    }
    console.log(`   · ${entry.id}: ${screens} teaching screens, longest ${worst} lines (${worstWhere}); the lowest first teaching line sits at ${lowestFirst}px at ${WIDTH}px (${lowestFirstWhere})`);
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
