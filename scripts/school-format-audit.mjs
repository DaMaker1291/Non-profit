#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// WHAT THE SCHOOL PAGES LOOK LIKE, MEASURED.
//
// The school suite is a static product, so this needs no Next build: an HTTP
// server over `public/` and a real Chrome are enough. For every lesson STEP and
// every shell page, at 375 / 768 / 1280 px, it records:
//   · sideways scroll (document wider than the viewport) and what sticks out;
//   · prose measured in CHARACTERS PER LINE (a canvas measure, not a guess);
//   · visible text below 16px, and the smallest line-height ratio;
//   · interactive targets below 44px, and sibling controls that overlap;
//   · text that overflows its own box (scrollWidth > clientWidth);
//   · the vertical gaps between the page's blocks, to see uneven rhythm.
//
// It writes one screenshot per step and width under screenshots/design/ and a
// JSON report to /tmp/school-format-audit.json. It is REVIEW EVIDENCE, not a
// gate: the numbers tell you where to look, a person still has to look.
//
//   python3 -m http.server 8099 --bind 127.0.0.1 --directory public
//   node scripts/school-format-audit.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { launchChrome, pageFor, sleep } from "./browser.mjs";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.SCHOOL_BASE ?? "http://127.0.0.1:8099/school/";
const SHOTS = "screenshots/design/school-format";
const REPORT = "/tmp/school-format-audit.json";
const WIDTHS = [320, 375, 430, 768, 1024, 1440];

const MEASURE = `(() => {
  const vw = window.innerWidth;
  const cs = (el) => getComputedStyle(el);
  const shown = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && cs(el).visibility !== "hidden" && cs(el).display !== "none";
  };
  const label = (el) => el.tagName.toLowerCase() + (el.className ? "." + String(el.className).trim().split(/\\s+/)[0] : "");
  const scope = [...document.querySelectorAll("main *, header *, footer *")].filter(shown);
  const out = {};
  out.doc = document.documentElement.scrollWidth;
  out.view = vw;
  out.outside = scope.filter((el) => {
    const r = el.getBoundingClientRect();
    return r.right > vw + 1 || r.left < -1;
  }).slice(0, 8).map((el) => ({ sel: label(el), right: Math.round(el.getBoundingClientRect().right), left: Math.round(el.getBoundingClientRect().left), text: (el.textContent || "").trim().slice(0, 40) }));
  out.overflow = scope.filter((el) => el.scrollWidth > el.clientWidth + 1 && cs(el).overflowX === "visible" && cs(el).display !== "inline")
    .slice(0, 8).map((el) => ({ sel: label(el), by: el.scrollWidth - el.clientWidth, text: (el.textContent || "").trim().slice(0, 40) }));

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const charsPerLine = (el) => {
    const st = cs(el);
    ctx.font = st.fontStyle + " " + st.fontWeight + " " + st.fontSize + " " + st.fontFamily;
    const sample = (el.textContent || "").trim().replace(/\\s+/g, " ").slice(0, 80);
    if (!sample) return 0;
    const per = ctx.measureText(sample).width / sample.length;
    if (!per) return 0;
    return Math.round(el.clientWidth / per);
  };
  // A FLEX ROW IS NOT A LINE OF PROSE. "Step 1 of 6" and "Your place is saved"
  // are two items on one row, so counting characters across the row measures
  // nothing. Only block-level text is measured.
  const blockChild = (el) => [...el.children].some((c) => /block|flex|grid|table/.test(cs(c).display));
  const prose = [...document.querySelectorAll("main p, main li, main .option-text, main .lesson-idea, main .question-prompt, main figcaption")]
    .filter((el) => shown(el) && (el.textContent || "").trim().length > 40 && !/flex|grid/.test(cs(el).display) && !blockChild(el));
  out.measure = prose.map((el) => ({ sel: label(el), chars: charsPerLine(el), width: Math.round(el.clientWidth), text: (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 50) }))
    .sort((a, b) => b.chars - a.chars).slice(0, 8);

  // TEXT A PERSON MUST READ, AND HOW SMALL IT IS. Any run of twelve characters
  // or more below 14px is a fault at every width; below 13px is a fault
  // anywhere. The teaching itself (a claim, a step, an option, a question) must
  // reach 16px, because a 14-year-old on a 360px phone reads it at arm's length.
  const TEACHING = ".lesson-idea, .lead, ol.steps li, .question-prompt, .option-text, figcaption, .feedback p, .hint-box p, .answer-line";
  // A PRINT SHEET IS MEASURED AS PRINT. The progress and answer-key pages are
  // A4 proofs set in points, and their on-screen 9pt is the sheet's own size,
  // not a reading screen's. Exempting them here is what lets the type rule be
  // strict everywhere a learner or teacher actually reads.
  const PRINT_SURFACE = ".progress-sheet, .answer-sheet, .answer-key-sheet, .print-sheet, .worksheet-sheet";
  out.small = scope.filter((el) => {
    if (el.children.length > 0) return false;
    if (el.closest(PRINT_SURFACE)) return false;
    const st = cs(el);
    const size = parseFloat(st.fontSize);
    return size > 0 && size < 16 && (el.textContent || "").trim().length >= 12;
  }).slice(0, 12).map((el) => ({
    sel: label(el), px: +parseFloat(cs(el).fontSize).toFixed(1),
    teaching: !!el.closest(TEACHING),
    text: (el.textContent || "").trim().slice(0, 40),
  }));

  // LEADING IS A BODY-TEXT RULE. A display heading set at 1.15 is a typographic
  // choice, not a defect; a paragraph a learner reads for a minute is.
  const ratios = scope.filter((el) => shown(el) && (el.textContent || "").trim().length > 40 && el.children.length === 0
      && !/^(H1|H2|H3|H4|BUTTON|A|STRONG|B|SUMMARY|TH)$/.test(el.tagName))
    .map((el) => {
      const st = cs(el); const size = parseFloat(st.fontSize);
      const lh = st.lineHeight === "normal" ? size * 1.2 : parseFloat(st.lineHeight);
      return { ratio: +((lh / size) || 0).toFixed(2), sel: label(el), text: (el.textContent || "").trim().slice(0, 40) };
    })
    .sort((a, b) => a.ratio - b.ratio);
  out.minLineRatio = ratios.length ? ratios[0].ratio : null;
  out.tightLines = ratios.filter((x) => x.ratio < 1.4).slice(0, 6);

  out.targets = scope.filter((el) => /^(a|button|select|input|textarea)$/.test(el.tagName))
    .map((el) => { const r = el.getBoundingClientRect(); return { sel: label(el), w: Math.round(r.width), h: Math.round(r.height), text: (el.textContent || "").trim().slice(0, 24) }; })
    .filter((t) => t.h > 0 && (t.h < 44 || t.w < 44));

  const actions = [...document.querySelectorAll("main .actions, main .guided-choices, footer .actions")].filter(shown);
  out.overlaps = [];
  for (const box of actions) {
    const kids = [...box.children].filter(shown);
    for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) {
      const a = kids[i].getBoundingClientRect(), b = kids[j].getBoundingClientRect();
      const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ox > 1 && oy > 1) out.overlaps.push({ a: (kids[i].textContent || "").trim().slice(0, 20), b: (kids[j].textContent || "").trim().slice(0, 20) });
    }
  }

  // A STACKED FRACTION MUST FIT IN THE LINE BOX IT SITS ON. The line box is the
  // parent's computed line-height (a Range rect is only the glyph box, so it
  // cannot answer this). A fraction taller than its line is drawn over the line
  // below — the defect this audit was written for. Measured before the fix:
  // 35px in a 28px line.
  out.fracOverflow = [];
  for (const f of [...document.querySelectorAll(".frac")].filter(shown)) {
    const par = f.parentElement;
    if (!par) continue;
    const st = cs(par);
    const line = parseFloat(st.lineHeight) || parseFloat(st.fontSize) * 1.2;
    const fr = f.getBoundingClientRect();
    const over = Math.round(fr.height - line);
    if (over > 1) out.fracOverflow.push({ text: f.textContent, over, h: Math.round(fr.height), line: Math.round(line) });
  }

  const blocks = [...(document.querySelector("main") ? document.querySelector("main").children : [])].filter(shown);
  const gaps = [];
  for (let i = 1; i < blocks.length; i++) {
    const prev = blocks[i - 1].getBoundingClientRect(), next = blocks[i].getBoundingClientRect();
    const gap = Math.round(next.top - prev.bottom);
    if (gap >= 0) gaps.push(gap);
  }
  out.gaps = gaps;
  out.heading = (document.querySelector("#step-title") || document.querySelector("main h1"))?.textContent?.trim().slice(0, 60) ?? null;
  out.bytes = performance.getEntriesByType("resource").length;
  return out;
})()`;

const findings = [];
const report = { base: BASE, at: new Date().toISOString(), pages: [] };
fs.mkdirSync(SHOTS, { recursive: true });

const chrome = await launchChrome({ width: 1280, height: 900 });
const { send, close } = chrome;
const p = pageFor(send);

async function shot(name, width, height) {
  const clipHeight = Math.min(Math.max(height, 200), 12000);
  const data = await send("Page.captureScreenshot", {
    format: "png", fromSurface: true, captureBeyondViewport: true,
    clip: { x: 0, y: 0, width, height: clipHeight, scale: 1 },
  });
  const file = path.join(SHOTS, `${name}-${width}.png`);
  fs.writeFileSync(file, Buffer.from(data.data, "base64"));
  return file;
}

// A STATE IS WRITTEN ONLY ONCE THE SITE'S OWN ORIGIN IS COMMITTED. Writing it
// straight after a navigation can land on a document that is not the site yet
// — or on a network error page, which has no storage at all — and `localStorage`
// then throws SecurityError, which is what failed a whole run at its first
// lesson view. The retry is the fix: a harness race must not read as a page fault.
async function seedState(state) {
  const write = `localStorage.setItem(${JSON.stringify(state.key)}, ${JSON.stringify(JSON.stringify(state.value))}); return true;`;
  for (let attempt = 0; attempt < 3; attempt++) {
    await p.goto(BASE + "index.html");
    if (!(await p.waitFor(`return location.protocol === "http:" && document.readyState === "complete";`, "the site's own origin", 8000))) continue;
    try {
      if (await p.evaluate(write)) return true;
    } catch { /* the origin was still not committed: retry */ }
  }
  throw new Error(`could not write ${state.key}: the page never reached the site's own origin`);
}

async function audit(name, url, width, { before, state } = {}) {
  await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 800 });
  if (state) await seedState(state);
  await p.goto(url);
  if (state) {
    // A state written for the OTHER lesson is left alone. Re-writing after the
    // load covers a page whose own script cleared localStorage.
    if (!(await p.waitFor(`return location.protocol === "http:";`, "the lesson's own origin", 8000))) {
      throw new Error(`could not seed ${state.key} on ${url}: the page never reached the site's own origin`);
    }
    await p.evaluate(`localStorage.setItem(${JSON.stringify(state.key)}, ${JSON.stringify(JSON.stringify(state.value))}); return true;`);
    await p.goto(url);
  }
  await sleep(320);
  await p.waitFor(`return !!(document.querySelector("#step-title") || document.querySelector("main h1"));`, name).catch(() => null);
  const m = await p.evaluate(`return ${MEASURE};`);
  const layout = await send("Page.getLayoutMetrics");
  const height = Math.min(Math.ceil(layout.cssContentSize?.height ?? 900), 12000);
  const file = await shot(name, width, height);
  const row = { name, url, width, ...m, shot: file };
  report.pages.push(row);
  const faults = [];
  if (m.doc > m.view) faults.push(`SIDEWAYS ${m.doc}>${m.view}`);
  if (m.outside.length) faults.push(`OUTSIDE ${m.outside.map((o) => o.sel + "@" + o.right).join(", ")}`);
  if (m.overflow.length) faults.push(`OVERFLOW ${m.overflow.map((o) => o.sel + "+" + o.by).join(", ")}`);
  // A LINE OF PROSE IS READABLE BETWEEN 45 AND 75 CHARACTERS. The bar is 76, so
  // a line one character over the range is caught and a line at the top of it is
  // not: this was 72, which failed the placement page at 74 — inside the range.
  const wide = m.measure.filter((x) => x.chars > 76);
  if (wide.length) faults.push(`MEASURE ${wide.map((x) => x.sel + ":" + x.chars + "ch").join(", ")}`);
  // REAL FAULTS ONLY. Every rule below names what it caught and where, and the
  // run exits non-zero when any view carries one. The old run said "153 of 153
  // views with at least one fault" because a 13px label counted the same as a
  // sideways scroll; a gate nobody can pass is a gate nobody reads.
  const tiny = m.small.filter((x) => x.px < 14);
  const tiniest = m.small.filter((x) => x.px < 13);
  const teachingTiny = m.small.filter((x) => x.teaching && x.px < 16);
  if (tiny.length) faults.push(`TINY ${tiny.map((x) => x.sel + ":" + x.px + 'px "' + x.text + '"').join(" | ")}`);
  if (tiniest.length) faults.push(`TINY-UNDER-13 ${tiniest.map((x) => x.sel + ":" + x.px).join(", ")}`);
  if (teachingTiny.length) faults.push(`TEACHING-UNDER-16 ${teachingTiny.map((x) => x.sel + ":" + x.px).join(", ")}`);
  if (m.targets.length) faults.push(`TARGET ${m.targets.map((t) => t.sel + ":" + t.w + "x" + t.h).join(", ")}`);
  if (m.overlaps.length) faults.push(`OVERLAP ${m.overlaps.map((o) => o.a + "/" + o.b).join(", ")}`);
  if (m.fracOverflow.length) faults.push(`FRAC ${m.fracOverflow.map((o) => o.text + "+" + o.over + "px").join(", ")}`);
  if (m.minLineRatio !== null && m.minLineRatio < 1.4) faults.push(`LEADING ${m.minLineRatio} (${m.tightLines.map((x) => x.sel + ' "' + x.text + '"').join(" | ")})`);
  findings.push({ name, width, faults, gaps: m.gaps, doc: m.doc, view: m.view, measure: m.measure.slice(0, 3) });
  return row;
}

const LESSONS = [
  { id: "fractions", key: "openmind:school:fractions:v1", lessonId: "fractions-foundation", version: "1.0.0", data: "fractions/lesson.json" },
  { id: "equivalent", key: "openmind:school:equivalent:v1", lessonId: "equivalent-foundations", version: "0.2.0", data: "equivalent/lesson.json" },
];

function stateFor(lesson, patch) {
  return {
    key: lesson.key,
    value: {
      v: 1, lessonId: lesson.lessonId, lessonVersion: lesson.version, stepId: "start-check",
      cursors: { "start-check": 0, "repair-check": 0, practice: 0 }, answers: {}, hintUsed: {},
      gate: { answers: {}, index: 0, submitted: false, score: 0, passed: false, failedSkills: [] },
      reviewReturn: null, mastery: null, completed: false, skillMisses: {}, reveal: {}, preSkipped: true,
      retry: null, slow: null, updatedAt: 0, ...patch,
    },
  };
}

try {
  // ── the shell pages, once each ─────────────────────────────────────────────
  const SHELL = [
    ["school-home", "index.html"],
    ["school-placement", "placement.html"],
    ["school-review", "review.html"],
    ["school-start", "start.html"],
    ["school-evidence-test", "evidence/test.html"],
    ["school-evidence-report", "evidence/report.html"],
    ["school-teacher", "teacher/index.html"],
    ["school-answer-key", "teacher/answer-key.html"],
    ["school-progress", "teacher/progress.html"],
  ];
  for (const width of WIDTHS) {
    for (const [name, page] of SHELL) await audit(name, BASE + page, width);
  }

  // ── every lesson step, both lessons ───────────────────────────────────────
  for (const lesson of LESSONS) {
    const data = JSON.parse(fs.readFileSync(path.join("public/school", lesson.data), "utf8"));
    const ids = data.steps.map((s) => s.id);
    for (const width of WIDTHS) {
      const url = BASE + `lesson.html?lesson=${lesson.data}`;
      await audit(`school-${lesson.id}-start`, url, width);
      for (const id of ids) {
        await audit(`school-${lesson.id}-${id}`, url, width, { state: stateFor(lesson, { stepId: id }) });
      }
      // A wrong practice answer, with the hint open and the feedback painted.
      const first = (data.steps.find((s) => s.type === "independent_practice") || {}).questions?.[0];
      if (first) {
        const wrong = (first.options || []).find((o) => !o.correct);
        await audit(`school-${lesson.id}-practice-answered`, url, width, {
          state: stateFor(lesson, {
            stepId: "practice", cursors: { "start-check": 0, "repair-check": 0, practice: 0 },
            hintUsed: { [first.id]: true },
            answers: { [first.id]: { choice: wrong ? wrong.id : "b", correct: false, attempts: [], at: 1 } },
          }),
        });
      }
      // The failed exit check, with its review list and repair buttons.
      const gate = data.steps.find((s) => s.type === "mastery_gate");
      if (gate) {
        const answers = {};
        gate.questions.forEach((q, i) => { answers[q.id] = i < 2 ? (q.options.find((o) => !o.correct) || {}).id : q.answer; });
        await audit(`school-${lesson.id}-gate-failed`, url, width, {
          state: stateFor(lesson, {
            stepId: "mastery",
            gate: { answers, index: 0, submitted: true, score: gate.questions.length - 2, passed: false, failedSkills: [gate.questions[0].skill, gate.questions[1].skill].filter(Boolean) },
            mastery: { passed: false, score: gate.questions.length - 2, total: gate.questions.length, needed: 5, attempts: 1, at: 1 },
          }),
        });
        const allRight = {};
        gate.questions.forEach((q) => { allRight[q.id] = q.answer; });
        await audit(`school-${lesson.id}-gate-passed`, url, width, {
          state: stateFor(lesson, {
            stepId: "mastery", completed: true,
            gate: { answers: allRight, index: 0, submitted: true, score: gate.questions.length, passed: true, failedSkills: [] },
            mastery: { passed: true, score: gate.questions.length, total: gate.questions.length, needed: 5, attempts: 1, at: 1 },
          }),
        });
      }
      // The slower route ("one idea at a time") is a step too.
      const q = (data.steps.find((s) => s.type === "independent_practice") || {}).questions?.[0];
      if (q) {
        await audit(`school-${lesson.id}-slow-watch`, url, width, {
          state: stateFor(lesson, {
            stepId: "slow",
            slow: { qid: q.id, skill: q.skill, stage: "watch", index: 0, returnStep: "practice", baseAt: 0, baseTries: 0 },
            answers: { [q.id]: { choice: "b", correct: false, attempts: [], at: 1 } },
          }),
        });
        await audit(`school-${lesson.id}-slow-steps`, url, width, {
          state: stateFor(lesson, {
            stepId: "slow",
            slow: { qid: q.id, skill: q.skill, stage: "steps", index: 1, returnStep: "practice", baseAt: 0, baseTries: 0 },
            answers: { [q.id]: { choice: "b", correct: false, attempts: [], at: 1 } },
          }),
        });
      }
    }
  }

  fs.writeFileSync(REPORT, JSON.stringify(report, null, 2));
  let dirty = 0;
  console.log("\n▸ findings (only rows with a fault)");
  for (const f of findings) {
    if (!f.faults.length) continue;
    dirty++;
    console.log(`\n${f.name} @${f.width}  doc=${f.doc}/${f.view}`);
    for (const fault of f.faults) console.log(`   · ${fault}`);
  }
  console.log(`\n${findings.length} views measured, ${dirty} with at least one fault. Report: ${REPORT}`);
  // A FAULT IS A FAULT: the audit fails the build now, instead of printing a
  // number nobody acts on.
  if (dirty) process.exitCode = 1;
} catch (error) {
  console.error(`\n✗ ${error.message}`);
  process.exitCode = 1;
} finally {
  await close();
}
