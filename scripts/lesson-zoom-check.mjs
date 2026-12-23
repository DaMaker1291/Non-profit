#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// LAYOUT REGRESSION CHECK FOR EVERY LESSON: 360 px, 320 px, AND 200% ZOOM AT 320 px
//
// A learner on a small phone must read every lesson without sideways scrolling.
// At 200% browser zoom a 320 px screen has only 160 CSS px of layout width, and
// that is where the authored formula alignment, matrices and fraction panels
// used to push the page wider than the viewport.
//
// This check opens every lesson at three widths, opens the hidden disclosures
// so their content is measured too, and requires for each width:
//   · documentElement.scrollWidth <= innerWidth + 1  (no horizontal page scroll)
//   · no visible element extends past the left or right edge of the viewport
//     (elements inside a deliberate horizontal-scroll container are exempt, but
//     the scroll container itself still counts in scrollWidth);
//   · no text leaf is clipped by an overflow:hidden/clip ancestor;
//   · at 160 CSS px (200% zoom on a 320 px viewport) all three studio tabs
//     (walkthrough, flashcards, quick check) and the first written-answer step
//     of the marked check also pass the same rules.
//
// The lesson list is read from lib/lesson-frame-figures.ts, the same source of
// truth the learner trial uses, so a new lesson is covered automatically.
//
// Usage: start the app (npm run start, or npm run dev on 4173), then:
//   node scripts/lesson-zoom-check.mjs [--base http://127.0.0.1:4173]
//        [--only id,id] [--widths 360,320,160] [--out report.md]
// ─────────────────────────────────────────────────────────────────────────────
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { launchChrome, pageFor, sleep } from "./browser.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const argVal = (name, fallback = "") => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const BASE = (argVal("base", process.env.LESSON_ZOOM_BASE ?? "http://127.0.0.1:4173")).replace(/\/$/, "");
const ONLY = argVal("only", "") ? argVal("only").split(",").map((s) => s.trim()).filter(Boolean) : null;
const OUT = argVal("out", "");
const WIDTHS = argVal("widths", "360,320,160").split(",").map(Number).filter((n) => n > 0);
const ALL_IDS = [...readFileSync(path.join(ROOT, "lib/lesson-frame-figures.ts"), "utf8").matchAll(/^  "?([a-z0-9-]+)"?: \{$/gm)].map((m) => m[1]);
const IDS = ONLY || ALL_IDS;

const MEASURE = `const iw=window.innerWidth, sw=document.documentElement.scrollWidth;
  const hidden=el=>!!el.closest('.visually-hidden,.sr-only,[hidden],.skip-link');
  const inScroller=el=>{let a=el.parentElement;while(a&&a!==document.body){const cs=getComputedStyle(a);if(cs.overflowX==='auto'||cs.overflowX==='scroll')return true;a=a.parentElement;}return false;};
  const over=[...document.querySelectorAll('main *, .bottomnav *')].filter(el=>{
    if(hidden(el)) return false;
    const r=el.getBoundingClientRect(); const cs=getComputedStyle(el);
    if(r.width===0||r.height===0||cs.visibility==='hidden'||cs.display==='none') return false;
    if(cs.overflowX==='auto'||cs.overflowX==='scroll') return false;
    if(inScroller(el)) return false;
    return r.right>iw+1||r.left<-1;
  }).slice(0,4).map(el=>({tag:el.tagName,cls:String(el.className||'').slice(0,36),left:Math.round(el.getBoundingClientRect().left),right:Math.round(el.getBoundingClientRect().right),text:(el.innerText||'').replace(/\\s+/g,' ').slice(0,40)}));
  const clipped=[...document.querySelectorAll('main *')].filter(el=>{
    if(hidden(el)||el.children.length>0||el.matches('input,textarea,select')) return false;
    const cs=getComputedStyle(el);
    if(cs.display==='none'||cs.display==='inline'||cs.visibility==='hidden') return false;
    if(cs.overflowX!=='hidden'&&cs.overflowX!=='clip') return false;
    if(inScroller(el)) return false;
    return el.scrollWidth>el.clientWidth+1;
  }).slice(0,4).map(el=>({tag:el.tagName,cls:String(el.className||'').slice(0,36),sw:el.scrollWidth,cw:el.clientWidth,text:(el.innerText||'').replace(/\\s+/g,' ').slice(0,40)}));
  return {sw,iw,over,clipped};`;

async function measure(p) {
  const m = await p.evaluate(MEASURE);
  return { ok: m.sw <= m.iw + 1 && m.over.length === 0 && m.clipped.length === 0, ...m };
}

async function setWidth(ch, width) {
  const zoomed = width <= 160;
  await ch.send("Emulation.setDeviceMetricsOverride", {
    width, height: zoomed ? 320 : 640, deviceScaleFactor: zoomed ? 2 : 1, mobile: true,
  });
  await sleep(140);
}

function describe(m) {
  if (m.ok) return "ok";
  const parts = [];
  if (m.sw > m.iw + 1) parts.push(`scrollWidth ${m.sw} > ${m.iw}`);
  if (m.over.length) parts.push(`over ${JSON.stringify(m.over[0])}`);
  if (m.clipped.length) parts.push(`clipped ${JSON.stringify(m.clipped[0])}`);
  return parts.join("; ");
}

async function main() {
  console.log(`Lesson zoom check: ${IDS.length} lessons at widths ${WIDTHS.join(", ")} CSS px on ${BASE}`);
  const ch = await launchChrome({ width: 360, height: 640, port: 9765 });
  const p = pageFor(ch.send);
  const rows = [];
  try {
    for (let i = 0; i < IDS.length; i++) {
      const id = IDS[i];
      const row = { id, ok: false, widths: {}, tabs: {}, written: null, error: "" };
      try {
        await setWidth(ch, WIDTHS[0]);
        await p.goto(`${BASE}/concepts/${id}`);
        await p.waitFor(`return !!document.querySelector('#lesson-studio') && !!document.querySelector('#lesson-guided') && !!document.querySelector('#lesson-assessment')`, `${id} page`, 45000);
        await sleep(220);
        // Open every disclosure (hints, answers, misconceptions, more practice) so
        // the content a learner can open is measured, not just the collapsed view.
        await p.evaluate(`document.querySelectorAll('main details:not([open])').forEach(d=>{ d.open = true; }); return true;`);
        await sleep(80);
        for (const width of WIDTHS) {
          await setWidth(ch, width);
          row.widths[width] = await measure(p);
          if (width <= 160) {
            for (const tab of ["cards", "check", "walk"]) {
              await p.evaluate(`const t=document.querySelector('#lesson-studio [data-tab="${tab}"]'); if(t) t.click(); return true;`);
              await sleep(120);
              row.tabs[tab] = await measure(p);
            }
            // The first written-answer step (solo practice) can be several questions in.
            for (let tries = 0; tries < 10; tries++) {
              const hasText = await p.evaluate(`const step=document.querySelector('[data-assessment-step]:not([hidden])'); return !!step && !!step.querySelector('textarea');`);
              if (hasText) break;
              const next = await p.evaluate(`const bs=[...document.querySelectorAll('#lesson-assessment button')]; const b=bs.find(x=>(x.innerText||'').includes('Next question')); if(!b||b.disabled) return false; b.click(); return true;`);
              if (!next) break;
              await sleep(120);
            }
            row.written = await measure(p);
          }
        }
        row.ok = WIDTHS.every((w) => row.widths[w]?.ok) &&
          Object.values(row.tabs).every((m) => m.ok) &&
          (!row.written || row.written.ok);
      } catch (e) {
        row.error = String(e.message || e).replace(/\s+/g, " ").slice(0, 240);
      }
      rows.push(row);
      const failedWidths = WIDTHS.filter((w) => row.widths[w] && !row.widths[w].ok).map((w) => `${w}: ${describe(row.widths[w])}`);
      const failedTabs = Object.entries(row.tabs).filter(([, m]) => !m.ok).map(([t, m]) => `tab ${t}: ${describe(m)}`);
      const failedWritten = row.written && !row.written.ok ? [`written step: ${describe(row.written)}`] : [];
      console.log(`${i + 1}/${IDS.length} ${id} ${row.ok ? "PASS" : "FAIL"}${row.ok ? "" : " — " + [...failedWidths, ...failedTabs, ...failedWritten, row.error].filter(Boolean).join(" | ").slice(0, 260)}`);
    }
  } finally {
    await ch.close();
  }

  const passed = rows.filter((r) => r.ok).length;
  console.log(`SUMMARY zoom ${passed}/${rows.length} lessons pass at ${WIDTHS.join(", ")} CSS px`);
  if (OUT) {
    const lines = [
      "# Lesson zoom regression check",
      "",
      `Base: ${BASE}`,
      `Widths: ${WIDTHS.join(", ")} CSS px (160 CSS px is 200% zoom on a 320 px viewport)`,
      `Result: **${passed} / ${rows.length}** lessons pass`,
      "",
      "| Lesson | Result | Details |",
      "| --- | --- | --- |",
      ...rows.map((r) => {
        const failedWidths = WIDTHS.filter((w) => r.widths[w] && !r.widths[w].ok).map((w) => `${w}: ${describe(r.widths[w])}`);
        const failedTabs = Object.entries(r.tabs).filter(([, m]) => !m.ok).map(([t, m]) => `tab ${t}: ${describe(m)}`);
        const failedWritten = r.written && !r.written.ok ? [`written step: ${describe(r.written)}`] : [];
        const detail = r.ok ? "—" : [...failedWidths, ...failedTabs, ...failedWritten, r.error].filter(Boolean).join("; ").replace(/\|/g, "\\|");
        return `| ${r.id} | ${r.ok ? "PASS" : "FAIL"} | ${detail} |`;
      }),
      "",
    ];
    writeFileSync(OUT, lines.join("\n"));
    console.log(`REPORT ${OUT}`);
  }
  process.exitCode = passed === rows.length ? 0 : 1;
}

await main();
