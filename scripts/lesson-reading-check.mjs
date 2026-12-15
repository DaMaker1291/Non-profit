#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// BATCH 41 READING-PATH CHECK — ALL 136 LESSONS AT 320 PX.
//
// Reading is the primary path, not a fallback. For each lesson page this checks
// in a real browser, with audio requests blocked and without playing anything:
//   • the full spoken-frame transcript is visible on screen;
//   • every frame caption (and read notation) is present in the visible text;
//   • the authored lesson reading is visible without pressing Next or opening
//     any disclosure (core teaching: hook, why, ideas, representations, worked
//     examples, traps, summary);
//   • at 320 px wide the page does not scroll sideways, no visible text leaf is
//     clipped, and body text stays at a readable size.
//
// Usage:
//   node scripts/lesson-reading-check.mjs --base=http://127.0.0.1:4173 --write
//   node scripts/lesson-reading-check.mjs --route=learn --base=... --write
// ─────────────────────────────────────────────────────────────────────────────
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";
import { launchChrome, pageFor, sleep } from "./browser.mjs";

const require = createRequire(import.meta.url);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
compileEngines();

const CFG = require("../.verify/lesson-audio-config.js");
const F = require("../.verify/lesson-audio-frames.js");
const P = require("../.verify/lesson-plans.js");
const A = require("../.verify/lessons/authored/index.js");
const G = require("../.verify/genome.js");

const ARGS = process.argv.slice(2);
const val = (name) => ARGS.find((a) => a.startsWith(`--${name}=`))?.split("=").slice(1).join("=") ?? null;
const BASE = (val("base") ?? "https://non-profit-bay.vercel.app").replace(/\/$/, "");
const ROUTE = val("route") ?? "concepts";
const WRITE = ARGS.includes("--write");
const ONLY = val("concept");
const OUT = join(ROOT, "audit", "reading-check.json");

const norm = (s) => String(s ?? "")
  .normalize("NFKC")
  .replace(/[\u2018\u2019]/g, "'")
  .replace(/[\u201C\u201D]/g, "\"")
  .replace(/[\u2212\u2013\u2014]/g, "-")
  .toLowerCase()
  .replace(/\s+/g, " ")
  .trim();
const words = (s) => norm(s).match(/[a-z]+|\d+(?:\.\d+)?/g) ?? [];

function expectedFor(concept) {
  const lesson = A.AUTHORED_BY_CONCEPT[concept.id];
  const plan = P.planFor(concept.id);
  const figure = lesson ? F.audioFigureFor(lesson, plan?.figure ?? null) : null;
  const frames = lesson && figure ? F.audioFramesFor(lesson, figure) : [];
  const transcript = frames.map((f) => ({
    id: f.id,
    text: norm([f.caption, f.readNotation !== false ? f.notation : ""].filter(Boolean).join(" ")),
    words: words([f.caption, f.readNotation !== false ? f.notation : ""].filter(Boolean).join(" ")),
  }));
  const core = [];
  if (lesson) {
    core.push(["hook", lesson.introduction.hook]);
    core.push(["why", lesson.introduction.why]);
    for (const [i, sec] of lesson.explanation.entries()) {
      core.push([`idea-${i + 1}-heading`, sec.heading]);
      for (const [j, p] of sec.paragraphs.entries()) core.push([`idea-${i + 1}-p-${j + 1}`, p]);
    }
    for (const [i, block] of lesson.representations.entries()) {
      core.push([`see-${i + 1}-caption`, block.caption]);
      core.push([`see-${i + 1}-body`, block.body]);
    }
    for (const [i, ex] of lesson.workedExamples.entries()) {
      core.push([`example-${i + 1}-prompt`, ex.prompt]);
      core.push([`example-${i + 1}-answer`, ex.answer]);
      for (const [j, st] of ex.steps.entries()) {
        core.push([`example-${i + 1}-${j + 1}-move`, st.move]);
        core.push([`example-${i + 1}-${j + 1}-why`, st.why]);
      }
    }
    for (const [i, trap] of lesson.misconceptions.entries()) {
      core.push([`trap-${i + 1}-belief`, trap.belief]);
      core.push([`trap-${i + 1}-why`, trap.whyItFails]);
      core.push([`trap-${i + 1}-wrong`, trap.contrast.wrong]);
      core.push([`trap-${i + 1}-right`, trap.contrast.right]);
    }
    for (const [i, s] of lesson.summary.entries()) core.push([`summary-${i + 1}`, s]);
  }
  return { frames, transcript, core: core.filter(([, t]) => t && norm(t)) };
}

async function checkPage(p, concept, route) {
  const expected = expectedFor(concept);
  const url = route === "learn"
    ? `${BASE}/learn/${concept.subject}/${concept.id}`
    : `${BASE}/concepts/${concept.id}`;
  await p.goto(url);
  await p.waitFor(
    route === "learn"
      ? `return !!document.querySelector('h1') && !!document.querySelector('.audio-transcript')`
      : `return !!document.querySelector('h1') && !!document.querySelector('#lesson-assessment')`,
    `${route}/${concept.id}`, 30000,
  );
  await sleep(250);
  const data = await p.evaluate(`
    const skip = (el) => {
      if (!el) return true;
      if (el.closest('script,style,noscript,template,[hidden],.authored-answer,.speak-btn')) return true;
      if (el.closest('button,nav')) return true;
      const d = el.closest('details');
      if (d && !d.open && !el.closest('summary')) return true;
      const cs = getComputedStyle(el);
      return cs.display === 'none' || cs.visibility === 'hidden';
    };
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const parts = [];
    let n;
    while ((n = w.nextNode())) {
      const t = (n.nodeValue || '').replace(/\\s+/g, ' ').trim();
      if (!t) continue;
      const el = n.parentElement;
      if (!el || skip(el)) continue;
      parts.push(t);
    }
    const visibleText = parts.join(' ');
    const tr = document.querySelector('.audio-transcript');
    const items = tr ? [...tr.querySelectorAll('.audio-transcript-item')].map((li) => ({
      text: (li.innerText || '').replace(/\\s+/g, ' ').trim(),
      visible: li.getClientRects().length > 0,
    })) : [];
    const scroll = (() => {
      const sw = document.documentElement.scrollWidth;
      const iw = window.innerWidth;
      return { sw, iw, ok: sw <= iw + 1 };
    })();
    const clipped = [];
    let minFont = 999;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while ((n = walker.nextNode())) {
      const t = (n.nodeValue || '').trim();
      if (!t) continue;
      const el = n.parentElement;
      if (!el || skip(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const cs = getComputedStyle(el);
      if (cs.position === 'absolute' && cs.clip && cs.clip !== 'auto') continue;
      let scrollable = false;
      for (let a = el; a; a = a.parentElement) {
        const acs = getComputedStyle(a);
        if (acs.overflowX === 'auto' || acs.overflowX === 'scroll' || a.tagName === 'PRE' || a.classList.contains('math-notation')) { scrollable = true; break; }
      }
      if (r.right > window.innerWidth + 1 || r.left < -1) {
        if (!scrollable) clipped.push({ tag: el.tagName, cls: el.className, right: Math.round(r.right), text: t.slice(0, 60) });
      }
      const fs = parseFloat(cs.fontSize);
      if (fs > 0 && fs < minFont) minFont = fs;
    }
    return { visibleText, items, scroll, clipped, minFont };`);

  const pageTokens = new Set(words(data.visibleText));
  const itemText = norm(data.items.map((x) => x.text).join(" "));
  const missingTranscript = [];
  for (let i = 0; i < expected.transcript.length; i += 1) {
    const exp = expected.transcript[i];
    const item = data.items[i];
    if (!item || !item.visible) { missingTranscript.push(`${exp.id}: item not visible`); continue; }
    const itemWords = new Set(words(item.text));
    const missingTokens = exp.words.filter((w) => (w.length >= 2 || /^\d/.test(w)) && !itemWords.has(w));
    if (missingTokens.length) missingTranscript.push(`${exp.id}: missing words ${[...new Set(missingTokens)].slice(0, 5).join(",")}`);
  }
  const missingCore = [];
  for (const [id, text] of expected.core) {
    const tw = words(text);
    if (!tw.length) continue;
    const nums = tw.filter((w) => /^\d/.test(w));
    const alpha = tw.filter((w) => /^[a-z]{3,}$/.test(w));
    const missingNum = nums.filter((w) => !pageTokens.has(w));
    const hit = alpha.length ? alpha.filter((w) => pageTokens.has(w)).length / alpha.length : 1;
    if (missingNum.length > 0 || (alpha.length >= 4 && hit < 0.75)) {
      missingCore.push({ id, missingNum: missingNum.slice(0, 4), alphaHit: Math.round(hit * 100) / 100 });
    }
  }
  const transcriptOk = data.items.length === expected.frames.length && missingTranscript.length === 0;
  const textOk = missingCore.length === 0;
  const layoutOk = data.scroll.ok && data.clipped.length === 0 && data.minFont >= 11;
  return {
    id: concept.id,
    subject: concept.subject,
    route,
    url,
    pass: transcriptOk && textOk && layoutOk && data.items.every((x) => x.visible),
    expectedTranscriptFrames: expected.frames.length,
    transcriptItems: data.items.length,
    transcriptOk,
    missingTranscript: missingTranscript.slice(0, 6),
    textOk,
    missingCore: missingCore.slice(0, 8),
    layoutOk,
    scroll: data.scroll,
    clipped: data.clipped.slice(0, 6),
    minFont: data.minFont,
  };
}

async function main() {
  const concepts = G.CONCEPTS.filter((c) => CFG.AUDIO_SUBJECTS.includes(c.subject));
  const selected = ONLY ? concepts.filter((c) => c.id === ONLY) : concepts;
  if (!selected.length) throw new Error("no concepts selected");
  const routes = ROUTE === "both" ? ["concepts", "learn"] : [ROUTE];
  const rows = [];
  const ch = await launchChrome({ width: 320, height: 640, port: 9762 });
  const p = pageFor(ch.send);
  try {
    await ch.send("Network.enable");
    await ch.send("Network.setBlockedURLs", { urls: ["*/audio/*"] });
    await ch.send("Emulation.setDeviceMetricsOverride", { width: 320, height: 640, deviceScaleFactor: 1, mobile: true });
    for (const route of routes) {
      for (const concept of selected) {
        try {
          const row = await checkPage(p, concept, route);
          rows.push(row);
        } catch (error) {
          rows.push({ id: concept.id, subject: concept.subject, route, pass: false, error: String(error?.message ?? error).slice(0, 300) });
        }
      }
    }
  } finally {
    try { await ch.close?.(); } catch { /* browser helper may not expose close */ }
  }
  const passed = rows.filter((r) => r.pass).length;
  const failed = rows.length - passed;
  const summary = ROUTE === "both"
    ? `Checked both public /concepts and /learn lesson pages at 320 px with audio requests blocked.`
    : `Checked the public /concepts lesson pages at 320 px with audio requests blocked.`;
  const out = {
    generatedAt: new Date().toISOString(),
    base: BASE,
    route: ROUTE,
    pages: rows.length,
    passed,
    failed,
    pagesCount: concepts.length,
    summary,
    note: "Each passing page has every spoken frame's words visible in an ordered transcript without pressing Play/Next, and the authored teaching text visible without pressing Next or opening a disclosure.",
    rows,
  };
  if (WRITE) writeFileSync(OUT, `${JSON.stringify(out, null, 2)}\n`);
  console.log(`Reading path @320px (${ROUTE}) against ${BASE}: ${passed}/${rows.length} pages passed, ${failed} failed`);
  for (const r of rows.filter((x) => !x.pass).slice(0, 20)) {
    console.log(`  ✗ ${r.route}/${r.id}: transcript ${r.transcriptOk ? "ok" : "FAIL"} (${r.transcriptItems}/${r.expectedTranscriptFrames}) text ${r.textOk ? "ok" : "FAIL"} layout ${r.layoutOk ? "ok" : "FAIL"} ${r.error ?? ""}`);
    for (const m of r.missingTranscript ?? []) console.log(`      transcript: ${m}`);
    for (const m of r.missingCore ?? []) console.log(`      core: ${m.id} alpha ${m.alphaHit} missingNum ${m.missingNum?.join(",")}`);
    for (const c of r.clipped ?? []) console.log(`      clipped: ${c.tag}.${c.cls} right ${c.right} ${JSON.stringify(c.text)}`);
    if (r.scroll && !r.scroll.ok) console.log(`      overflow: scrollWidth ${r.scroll.sw} > ${r.scroll.iw}`);
    if (r.minFont !== undefined && r.minFont < 11) console.log(`      tiny font: ${r.minFont}px`);
  }
  if (failed) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
