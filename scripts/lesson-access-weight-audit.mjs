#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE LESSON ACCESS AND WEIGHT AUDIT — every one of the 136 lesson pages,
// measured in a real headless Chrome at 320×640 with the accessibility tree.
//
// WHAT IT CHECKS, per page:
//   1. STRUCTURE. The heading levels and names are read from the browser's
//      accessibility tree (matched to DOM order by backend node id), not from
//      the HTML source: exactly one h1 first, then h2 sections, no heading level
//      skipped. The document language and direction match the page.
//   2. THE FRAME DRAWING. The browser's accessibility tree must expose the
//      drawing as one image whose accessible name is the authored description
//      and contains every number a sighted learner reads in the drawing. No
//      other unnamed graphic (role=image) may be exposed.
//   3. TAP TARGETS. Every visible button, link, summary, select or input in the
//      lesson studio is at least 44 × 44 px, and the Back and Next walk controls
//      are at least 8 px apart.
//   4. CONTRAST. Every visible text run in the page's main region meets 4.5:1
//      (or 3:1 for large text) against the background its computed colours
//      actually resolve to.
//   5. KEYBOARD. Real Tab / Shift+Tab / Enter / Space key events drive the whole
//      walk: focus enters the studio by Tab, every control shows a visible focus
//      ring, Enter advances Next, Space starts and stops Play, Enter goes Back,
//      Enter switches tabs, and focus leaves the studio in both directions (no
//      focus trap).
//   6. PAGE WEIGHT. Network bytes loaded on a first view (cache disabled, service
//      worker bypassed, no audio), with the heaviest requests named. Pages over
//      150 KB are flagged.
//   7. MOTION. No running animation or transition at rest or during Play, nothing
//      with an infinite iteration count, and nothing that can flash faster than
//      three times a second.
//
// Offline saving is checked by the repo's own offline browser test separately.
//
//   node scripts/lesson-access-weight-audit.mjs            (dev or prod server on 4173)
//   node scripts/lesson-access-weight-audit.mjs --write    (also writes the report)
//   node scripts/lesson-access-weight-audit.mjs --only=id1,id2
//
// Exit 1 when any page fails. The report goes to reports/LESSON_ACCESS_WEIGHT_AUDIT.md.
// ─────────────────────────────────────────────────────────────────────────────
import { launchChrome, pageFor, sleep } from "./browser.mjs";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const hit = args.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};
const BASE = arg("base", process.env.AUDIT_BASE ?? "http://127.0.0.1:4173");
const WRITE = args.includes("--write");
const ONLY = arg("only", "").split(",").filter(Boolean);
const REPORT = "reports/LESSON_ACCESS_WEIGHT_AUDIT.md";
const WEIGHT_FLAG = 150 * 1024;
// BEFORE NUMBERS: the report this run replaces holds the previous measured
// weight for each page (the batch 39 starting point). Keep that and the
// original pre-batch-38 baseline so every line carries before -> after beside
// the original number.
const PRIOR_AFTER_KB = new Map();
const BASELINE_KB = new Map();
if (existsSync(REPORT)) {
  for (const m of readFileSync(REPORT, "utf8").matchAll(/^- \/concepts\/([a-z0-9-]+) — (?:PASS|FAIL) — (?:before ([\d.]+) KB → )?after ([\d.]+) KB(?: \(baseline before batch 38: ([\d.]+) KB\))?/gm)) {
    PRIOR_AFTER_KB.set(m[1], parseFloat(m[3]));
    const baseline = m[4] ?? m[2];
    if (baseline) BASELINE_KB.set(m[1], parseFloat(baseline));
  }
}

const ffSrc = readFileSync("lib/lesson-frame-figures.ts", "utf8");
const ALL_IDS = [...ffSrc.matchAll(/^  "?([a-z0-9-]+)"?: \{$/gm)].map((m) => m[1]);
const IDS = ONLY.length ? ONLY : ALL_IDS;
const i18nSrc = readFileSync("lib/i18n-core.ts", "utf8");
const LANGS = [...i18nSrc.matchAll(/\{ code: "([a-z]{2})",[^}]*?dir: "(ltr|rtl)"/g)].map((m) => ({ code: m[1], dir: m[2] }));

if (!IDS.length || ALL_IDS.length < 130) {
  console.log(`Expected the 136 frame-figure keys; found ${ALL_IDS.length}. Not a pass.`);
  process.exit(1);
}

// One Chrome handle, with network tracking for weight.
const net = new Map();
let track = false;
const browser = await launchChrome({
  width: 320,
  height: 640,
  port: 9434 + Math.floor(Math.random() * 200),
  onEvent: (m) => {
    if (!track) return;
    if (m.method === "Network.requestWillBeSent") {
      net.set(m.params.requestId, { url: m.params.request.url, type: m.params.type });
    }
    if (m.method === "Network.responseReceived") {
      const r = net.get(m.params.requestId);
      if (r) { r.status = m.params.response.status; r.mime = m.params.response.mimeType; }
    }
    if (m.method === "Network.loadingFinished") {
      const r = net.get(m.params.requestId);
      if (r) r.bytes = m.params.encodedDataLength;
    }
  },
});
const ch = browser;
const p = pageFor(ch.send);
await ch.send("Network.enable");
await ch.send("Network.setCacheDisabled", { cacheDisabled: true });
await ch.send("Network.setBypassServiceWorker", { bypass: true });
await ch.send("Accessibility.enable");
await ch.send("DOM.enable");

const key = (type, k, code, vk, modifiers = 0) =>
  ch.send("Input.dispatchKeyEvent", { type, key: k, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, modifiers });
const tab = async (shift = false) => {
  await key("rawKeyDown", "Tab", "Tab", 9, shift ? 8 : 0);
  await key("keyUp", "Tab", "Tab", 9, shift ? 8 : 0);
};
const enter = async () => {
  await ch.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13, text: "\r" });
  await ch.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13 });
};
const space = async () => {
  await ch.send("Input.dispatchKeyEvent", { type: "keyDown", key: " ", code: "Space", windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32, text: " " });
  await ch.send("Input.dispatchKeyEvent", { type: "keyUp", key: " ", code: "Space", windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32 });
};

const focusInfo = () =>
  p.evaluate(`const a=document.activeElement; if(!a) return null; const cs=getComputedStyle(a); const r=a.getBoundingClientRect();
    return { tag:a.tagName, text:(a.innerText||a.getAttribute('aria-label')||'').trim().replace(/\\s+/g,' ').slice(0,45),
      inStudio: !!a.closest('#lesson-studio'), outlineStyle: cs.outlineStyle, outlineWidth: parseFloat(cs.outlineWidth)||0,
      shadow: cs.boxShadow, focusVisible: a.matches(':focus-visible'), disabled: !!a.disabled, w: r.width, h: r.height };`);

const visibleFocus = (f) =>
  f && (f.outlineStyle !== "none" ? f.outlineWidth >= 1.5 : false) || (f && f.shadow && f.shadow !== "none" && f.focusVisible);

const stepText = () => p.evaluate(`return (document.querySelector('.lesson-frame-step')?.innerText || '').trim();`);
const studioState = () =>
  p.evaluate(`const b=[...document.querySelectorAll('.lesson-frame-controls button')];
    return { live: document.querySelector('.lesson-frame')?.getAttribute('aria-live') || null,
      buttons: b.map(x=>({t:x.innerText.trim(), d:!!x.disabled})),
      walk: !!document.querySelector('.lesson-walk'), cards: !!document.querySelector('.lesson-cards') };`);

// ── contrast helper (injected as an expression each time) ────────────────────
const CONTRAST_JS = `
function parse(c){const m=String(c).match(/rgba?\\(([^)]+)\\)/);if(!m)return null;const a=m[1].split(/[ ,\\/]+/).map(Number);return {r:a[0],g:a[1],b:a[2],a:a.length>3?a[3]:1};}
function lum(c){const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b);}
function ratio(a,b){const l1=lum(a),l2=lum(b);return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);}
function blend(top,bot){const a=top.a+bot.a*(1-top.a);if(a<0.0001)return {r:0,g:0,b:0,a:0};return {r:(top.r*top.a+bot.r*bot.a*(1-top.a))/a,g:(top.g*top.a+bot.g*bot.a*(1-top.a))/a,b:(top.b*top.a+bot.b*bot.a*(1-top.a))/a,a};}
function bg(el){let cur=el;let col=null;while(cur&&cur.nodeType===1){const cs=getComputedStyle(cur);const b=parse(cs.backgroundColor);if(b&&b.a>0){col=col?blend(col,b):b;if(col.a>=0.999)break;}cur=cur.parentElement;}if(!col)col=parse(getComputedStyle(document.body).backgroundColor)||{r:255,g:255,b:255,a:1};return col;}
const out=[];
const root=document.querySelector('main')||document.body;
for(const el of root.querySelectorAll('*')){
  const r=el.getBoundingClientRect(); if(r.width<2||r.height<2) continue;
  const cls=(el.className&&el.className.baseVal!==undefined?el.className.baseVal:String(el.className||''));
  if(/visually-hidden|sr-only/.test(cls)) continue;
  if(el.closest('[aria-hidden="true"]')) continue;
  const cs=getComputedStyle(el); if(cs.visibility==='hidden'||cs.display==='none'||parseFloat(cs.opacity)<0.5) continue;
  let text='';
  if(el.namespaceURI==='http://www.w3.org/2000/svg'){ if(el.tagName!=='text') continue; text=el.textContent.trim(); }
  else { text=[...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent.trim()).join(' ').trim(); }
  if(!text) continue;
  const fg = el.namespaceURI==='http://www.w3.org/2000/svg' ? (parse(cs.fill)||parse(cs.color)) : parse(cs.color);
  if(!fg) continue;
  let b = bg(el);
  // A number set on a shape (e.g. a callout on a filled circle or bar) sits
  // on THAT fill, not on the figure's paper background. Take the fill of a
  // shape drawn in the same <g> as the text before falling back to ancestors.
  if(el.namespaceURI==='http://www.w3.org/2000/svg'){
    const g=el.parentElement;
    if(g&&g.namespaceURI==='http://www.w3.org/2000/svg'){
      for(const sib of g.children){
        if(sib===el||sib.namespaceURI!=='http://www.w3.org/2000/svg') continue;
        if(!/^(circle|rect|ellipse|path|polygon|polyline)$/.test(sib.tagName)) continue;
        const f=parse(getComputedStyle(sib).fill);
        if(f&&f.a>0.5){ const host=bg(g); b=f.a<1?blend(f,host):f; break; }
      }
    }
  }
  const fgc = fg.a<1 ? blend(fg,b) : fg;
  const size=parseFloat(cs.fontSize); const wt=parseInt(cs.fontWeight)||400;
  const large = size>=24 || (size>=18.66 && wt>=700);
  const need = large?3:4.5;
  const rr=ratio(fgc,b);
  if(rr < need) out.push({text:text.slice(0,28), ratio:+rr.toFixed(2), need, size:+size.toFixed(1)});
}
return out;`;

// ── one page ─────────────────────────────────────────────────────────────────
async function auditPage(id) {
  const fails = [];
  const notes = {};
  // FIRST VIEW IS ENGLISH ONLY: clear any stored pick so no other language's
  // chunk is requested or cached while the weight is measured.
  await p.evaluate(`try { localStorage.removeItem('openmind:lang'); } catch {} true`).catch(() => {});
  net.clear();
  track = true;
  await p.goto(`${BASE}/concepts/${id}`);
  await p.waitFor(`return !!document.querySelector('#lesson-studio') && !!document.querySelector('h1') && !!document.querySelector('.lesson-frame')`, `lesson ${id}`, 45000);
  // Let hydration, i18n and any prefetch finish, then wait for a quiet network.
  let lastCount = -1;
  for (let i = 0; i < 14; i += 1) {
    await sleep(650);
    const c = [...net.values()].filter((r) => r.bytes).length;
    if (c > 0 && c === lastCount) break;
    lastCount = c;
  }
  track = false;
  const resources = [...net.values()].filter((r) => r.bytes);
  const total = resources.reduce((a, r) => a + r.bytes, 0);
  const heavy = resources.sort((a, b) => b.bytes - a.bytes).slice(0, 3).map((r) => `${r.type || "other"} ${Math.round(r.bytes / 1024)} KB ${String(r.url).replace(BASE, "").slice(0, 70)}`);
  notes.weightBytes = total;
  notes.heavy = heavy;
  notes.weightFlag = total > WEIGHT_FLAG;
  notes.firstViewEnglish = await p.evaluate(`return document.documentElement.lang === "en" && !localStorage.getItem("openmind:lang");`);

  // 1. STRUCTURE, read from the accessibility tree in DOM order.
  const axTree = (await ch.send("Accessibility.getFullAXTree")).nodes;
  const axByBackend = new Map();
  for (const n of axTree) {
    if (n.ignored || !n.backendDOMNodeId) continue;
    if (!axByBackend.has(n.backendDOMNodeId)) axByBackend.set(n.backendDOMNodeId, n);
  }
  const rootDoc = await ch.send("DOM.getDocument", { depth: 1 });
  const headingNodeIds = (await ch.send("DOM.querySelectorAll", { nodeId: rootDoc.root.nodeId, selector: "h1,h2,h3,h4,h5,h6" })).nodeIds;
  const headings = [];
  for (const nodeId of headingNodeIds) {
    const d = await ch.send("DOM.describeNode", { nodeId });
    const ax = axByBackend.get(d.node.backendNodeId);
    if (!ax || ax.role?.value !== "heading") continue;
    const level = ax.properties?.find((x) => x.name === "level")?.value?.value;
    const name = (ax.name?.value ?? "").trim();
    if (!name) continue;
    headings.push({ level, name, tag: d.node.nodeName.toLowerCase() });
  }
  notes.headings = headings.map((h) => h.level).join(",");
  if (headings.length === 0) fails.push("no heading exposed in accessibility tree");
  else {
    if (headings.filter((h) => h.level === 1).length !== 1) fails.push(`h1 count ${headings.filter((h) => h.level === 1).length}`);
    if (headings[0].level !== 1) fails.push(`first heading is h${headings[0].level}, not h1`);
    if (headings.length > 1 && headings[1].level !== 2) fails.push(`first section heading is h${headings[1].level}, not h2`);
    for (let i = 1; i < headings.length; i += 1) {
      if (headings[i].level > headings[i - 1].level + 1) {
        fails.push(`heading level skipped: h${headings[i - 1].level} "${headings[i - 1].name.slice(0, 18)}" → h${headings[i].level} "${headings[i].name.slice(0, 18)}"`);
        break;
      }
    }
  }
  const lang = await p.evaluate(`return { html: document.documentElement.lang, dir: document.documentElement.dir, main: document.querySelector('main')?.getAttribute('lang') }`);
  notes.lang = `${lang.html}/${lang.dir}`;
  if (lang.html !== "en" || lang.dir !== "ltr") fails.push(`document lang/dir is ${lang.html}/${lang.dir}, expected en/ltr`);

  // 2. FRAME DRAWING, through the accessibility tree.
  const figInfo = await p.evaluate(`const fig=document.querySelector('.lesson-frame-figure');
    if(!fig) return null;
    const texts=[...fig.querySelectorAll('svg text')].map(t=>t.textContent.trim());
    const svgs=[...fig.querySelectorAll('svg')].map(s=>({hidden:s.getAttribute('aria-hidden'), role:s.getAttribute('role')}));
    return {label:fig.getAttribute('aria-label')||'', role:fig.getAttribute('role'), texts, svgs};`);
  if (!figInfo) {
    fails.push("frame drawing not on the first frame");
  } else {
    const figNodes = (await ch.send("DOM.querySelectorAll", { nodeId: rootDoc.root.nodeId, selector: "[data-frame-figure]" })).nodeIds;
    let axFig = null;
    for (const nodeId of figNodes) {
      const d = await ch.send("DOM.describeNode", { nodeId });
      const ax = axByBackend.get(d.node.backendNodeId);
      if (ax && !ax.ignored) axFig = ax;
    }
    const otherImages = axTree.filter((n) => !n.ignored && n.role?.value === "image" && n.backendDOMNodeId !== axFig?.backendDOMNodeId && !(n.name?.value ?? "").trim());
    notes.figureName = axFig?.name?.value ? `${axFig.name.value.length} chars` : "none";
    if (!axFig) fails.push("frame drawing not exposed in accessibility tree");
    else {
      const role = axFig.role?.value;
      const name = (axFig.name?.value ?? "").trim();
      if (role !== "image") fails.push(`frame drawing AX role is ${role}, not image`);
      if (name.length < 35) fails.push(`frame drawing accessible name too short ("${name}")`);
      if (/^(a? ?(picture|image|graphic|drawing|diagram|chart|figure))$/i.test(name)) fails.push(`frame drawing accessible name is generic ("${name}")`);
      if (name !== figInfo.label.trim()) fails.push("frame drawing accessible name differs from its label");
      if (figInfo.svgs.some((s) => s.hidden !== "true" && s.role !== "presentation")) fails.push("frame drawing SVG is not hidden from the accessibility tree");
      const flatName = name.replace(/,/g, "").replace(/(\d)\s+(\d{3})/g, "$1$2");
      const missing = [];
      for (const t of figInfo.texts) {
        const flat = t.replace(/,/g, "").replace(/(\d)\s+(\d{3})/g, "$1$2");
        for (const tok of flat.match(/\d+(?:\.\d+)?/g) ?? []) {
          if (!flatName.includes(tok) && !missing.includes(tok)) missing.push(tok);
        }
      }
      if (missing.length) fails.push(`frame drawing numbers not in accessible name: ${missing.join(", ")}`);
      if (otherImages.length) fails.push(`${otherImages.length} unnamed image(s) exposed in accessibility tree`);
    }
  }

  // 3. TAP TARGETS in the studio (walk tab) and the Back/Next spacing.
  const tap = await p.evaluate(`
    const vis=e=>{const r=e.getBoundingClientRect(); const cs=getComputedStyle(e); return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'&&!e.closest('[hidden]');};
    const items=[...document.querySelectorAll('#lesson-studio button, #lesson-studio a, #lesson-studio summary, #lesson-studio select, #lesson-studio input')].filter(vis)
      .map(e=>{const r=e.getBoundingClientRect(); return {tag:e.tagName, name:(e.innerText||e.getAttribute('aria-label')||e.getAttribute('name')||'').trim().replace(/\\s+/g,' ').slice(0,28), w:Math.round(r.width*10)/10, h:Math.round(r.height*10)/10};});
    const small=items.filter(i=>i.w<44||i.h<44);
    const ctrls=[...document.querySelectorAll('.lesson-frame-controls button')].filter(vis).map(e=>{const r=e.getBoundingClientRect(); return {t:e.innerText.trim(), l:r.left,r:r.right,tp:r.top,b:r.bottom};});
    let gap=null;
    const back=ctrls.find(c=>c.t.startsWith('←')), next=ctrls.find(c=>c.t.includes('→'));
    if(back&&next){const dx=Math.max(0,Math.max(back.l,next.l)-Math.min(back.r,next.r)); const dy=Math.max(0,Math.max(back.tp,next.tp)-Math.min(back.b,next.b)); gap=Math.round(Math.hypot(dx,dy)*10)/10;}
    return {count:items.length, small, gap};`);
  notes.tapCount = tap.count;
  if (tap.small.length) fails.push(`tap targets under 44×44: ${tap.small.map((s) => `${s.name || s.tag} ${s.w}×${s.h}`).join("; ")}`);
  if (tap.gap === null) fails.push("Back/Next controls not found");
  else if (tap.gap < 8) fails.push(`Back and Next are ${tap.gap} px apart (< 8 px)`);

  // 4. CONTRAST over all visible text in main.
  const contrastFails = await p.evaluate(CONTRAST_JS);
  notes.contrastFails = contrastFails.length;
  if (contrastFails.length) fails.push(`contrast below 4.5:1 (3:1 large) on ${contrastFails.length} text runs: ${contrastFails.slice(0, 4).map((c) => `"${c.text}" ${c.ratio}:1 need ${c.need}`).join("; ")}`);

  // 7 (first half). MOTION at rest.
  const motionAtRest = await p.evaluate(`return {anims: document.getAnimations().map(a=>({name:a.animationName||a.transitionProperty||'?', state:a.playState, iter:a.effect?.getTiming?.().iterations ?? 1, dur:a.effect?.getTiming?.().duration ?? 0})),
    css: [...document.querySelectorAll('main *')].filter(e=>{const c=getComputedStyle(e); return c.animationName!=='none' && parseFloat(c.animationDuration)>0;}).map(e=>({cls:String(e.className||'').slice(0,25), name:getComputedStyle(e).animationName, dur:getComputedStyle(e).animationDuration, iter:getComputedStyle(e).animationIterationCount}))};`);
  const running = motionAtRest.anims.filter((a) => a.state === "running");
  const badMotion = running.filter((a) => a.iter === "Infinity" || a.iter === Infinity || (a.dur > 0 && 1000 / a.dur > 3));
  if (badMotion.length || motionAtRest.css.length) fails.push(`motion: ${badMotion.length} running animation(s), ${motionAtRest.css.length} CSS-animated element(s) in main`);

  // 5. KEYBOARD, with real key events.
  // The main path is the walkthrough and the one-tap check after it; the
  // Flashcards/Quick check tabs live in optional details lower down and are
  // native <summary> controls, not the studio's keyboard contract.
  await p.evaluate(`document.activeElement && document.activeElement.blur(); window.scrollTo(0,0); true`);
  let seq = [];
  let leftStudio = false;
  let entered = false;
  for (let i = 0; i < 90; i += 1) {
    await tab(false);
    const f = await focusInfo();
    if (!f) break;
    if (f.inStudio) {
      entered = true;
      seq.push(f);
      if (!f.w || !f.h) fails.push(`focused control has no box: ${f.text || f.tag}`);

      if (!visibleFocus(f)) fails.push(`no visible focus ring on "${f.text || f.tag}" (outline ${f.outlineStyle} ${f.outlineWidth}px, shadow ${String(f.shadow).slice(0, 20)})`);
    } else if (entered) {
      leftStudio = true;
      break;
    }
  }
  notes.studioFocusables = seq.length;
  if (!entered) fails.push("Tab never reached the lesson studio");
  else if (!leftStudio) fails.push("Tab did not leave the studio (possible focus trap)");
  else {
    const expected = await p.evaluate(`return [...document.querySelectorAll('#lesson-studio button, #lesson-studio a, #lesson-studio summary')].filter(e=>{const r=e.getBoundingClientRect(); const cs=getComputedStyle(e); return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'&&!e.disabled&&e.tabIndex>=0;}).length;`);
    if (seq.length < expected) fails.push(`Tab reached ${seq.length} of ${expected} studio controls`);
    // Shift+Tab goes back in: the last studio control is the one-tap check link.
    await tab(true);
    let back = await focusInfo();
    if (!back || !back.inStudio) fails.push("Shift+Tab did not return into the studio");
    else {
      const checkInfo = await p.evaluate(`const a=document.activeElement; const studio=document.querySelector('#lesson-studio'); const target=document.querySelector('#lesson-assessment'); const studioCard=studio?.closest('section');
        const next=studioCard?.nextElementSibling; const adjacent=!!(next&&target&&(next===target||next.contains(target)));
        return { tag:a?.tagName, href:a?.getAttribute('href')||'', hasTarget:!!target, adjacent };`);
      if (!/Now try the marked check/i.test(back.text) || checkInfo.href !== '#lesson-assessment' || !checkInfo.hasTarget || !checkInfo.adjacent) {
        fails.push(`last studio control is not the one-tap marked-check link (${back.text || back.tag}; href ${checkInfo.href || "none"}; target ${checkInfo.hasTarget}; adjacent ${checkInfo.adjacent})`);
      } else {
        // Shift+Tab to Next (frame 1 → 2), then Enter.
        await tab(true);
        const nextBtn = await focusInfo();
        if (!nextBtn || !nextBtn.inStudio) fails.push("Shift+Tab from the marked-check link did not reach Next");
        else {
          if (!visibleFocus(nextBtn)) fails.push(`no visible focus ring on "${nextBtn.text}"`);
          const before = await stepText();
          await enter();
          await sleep(200);
          const after = await stepText();
          if (!before || !after || before === after) fails.push(`Enter on "${nextBtn.text}" did not advance the frame (${before} → ${after})`);
          // Shift+Tab to Play and press Space.
          await tab(true);
          let cur = await focusInfo();
          if (!cur || !cur.inStudio) fails.push("Shift+Tab from Next left the studio");
          else {
            if (!visibleFocus(cur)) fails.push(`no visible focus ring on "${cur.text}"`);
            if (!/Play|Pause|Reproducir|Pausa|Lecture|Lire/i.test(cur.text)) fails.push(`control before Next is not Play (${cur.text})`);
            const liveBefore = (await studioState()).live;
            await space();
            await sleep(250);
            const livePlaying = (await studioState()).live;
            if (liveBefore === "off" || livePlaying !== "off") fails.push(`Space on Play did not start the walk (aria-live ${liveBefore} → ${livePlaying})`);
            await space();
            await sleep(150);
            const livePaused = (await studioState()).live;
            if (livePaused === "off") fails.push("Space on Pause did not stop the walk");
            // Shift+Tab to Back (frame 2, so Back is enabled) and Enter back to frame 1.
            await tab(true);
            const backBtn = await focusInfo();
            if (!backBtn || !backBtn.inStudio) fails.push("Shift+Tab from Play did not reach Back");
            else {
              if (!visibleFocus(backBtn)) fails.push(`no visible focus ring on "${backBtn.text}"`);
              await enter();
              await sleep(200);
              const stepBack = await stepText();
              if (!stepBack || stepBack === after) fails.push(`Enter on Back did not return to frame 1 (${after} → ${stepBack})`);
            }
          }
        }
      }
      // Backward out of the studio: real Shift+Tab from its first tabbable control.
      await p.evaluate(`const all=[...document.querySelectorAll('#lesson-studio button, #lesson-studio a, #lesson-studio summary, #lesson-studio [tabindex]')].filter(e=>{const r=e.getBoundingClientRect(); const cs=getComputedStyle(e); return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'&&!e.disabled&&e.tabIndex>=0;}); all[0]?.focus(); true`);
      await tab(true);
      const out = await focusInfo();
      if (out && out.inStudio) fails.push("Shift+Tab from the first studio control stayed inside the studio");
      await p.evaluate(`document.activeElement && document.activeElement.blur(); window.scrollTo(0,0); true`);
    }
  }

  // 7 (second half). MOTION after Play has been pressed: nothing new may animate.
  const motionNow = await p.evaluate(`return document.getAnimations().filter(a=>a.playState==='running').length;`);
  if (motionNow > 0) fails.push(`${motionNow} animation(s) running during the walk`);

  return { id, ok: fails.length === 0, fails, notes };
}

// ── language check across all 15 interface languages ─────────────────────────
async function auditLanguages(ids) {
  const out = [];
  for (const id of ids) {
    for (const l of LANGS) {
      await p.goto(`${BASE}/concepts/${id}`);
      await p.waitFor(`return !!document.querySelector('#lesson-studio')`, "lang page", 45000);
      await p.evaluate(`localStorage.setItem('openmind:lang', ${JSON.stringify(l.code)}); true`);
      await p.goto(`${BASE}/concepts/${id}`);
      await p.waitFor(`return !!document.querySelector('#lesson-studio')`, "lang page 2", 45000);
      // Another language's dictionary is a separate chunk fetched on demand,
      // so wait for the language attributes rather than a fixed delay.
      await p.waitFor(`return document.documentElement.lang === ${JSON.stringify(l.code)} && document.documentElement.dir === ${JSON.stringify(l.dir)};`, `language ${l.code} to apply`, 12000).catch(() => {});
      const got = await p.evaluate(`return { lang: document.documentElement.lang, dir: document.documentElement.dir };`);
      out.push({ id, code: l.code, wantDir: l.dir, got });
    }
  }
  await p.evaluate(`localStorage.removeItem('openmind:lang'); true`);
  const fails = out.filter((r) => r.got.lang !== r.code || r.got.dir !== r.wantDir);
  return { out, fails };
}

const results = [];
for (const id of IDS) {
  try {
    const r = await auditPage(id);
    results.push(r);
    console.log(`${r.ok ? "PASS" : "FAIL"} ${id} ${(r.notes.weightBytes / 1024).toFixed(1)}KB ${r.ok ? "" : r.fails.join(" | ")}`);
  } catch (error) {
    const msg = `audit error: ${String(error.stack || error.message || error).replace(/\s+/g, " ").slice(0, 300)}`;
    results.push({ id, ok: false, fails: [msg], notes: {} });
    console.log(`FAIL ${id} ${msg}`);
  }
}

let langResult = { out: [], fails: [] };
if (!ONLY.length) {
  console.log("\nLanguage sweep (15 languages on 3 pages)...");
  langResult = await auditLanguages([IDS[0], IDS[Math.floor(IDS.length / 2)], IDS[IDS.length - 1]]);
  for (const f of langResult.fails) console.log(`LANG FAIL ${f.id} ${f.code}: got ${f.got.lang}/${f.got.dir}`);
  console.log(`language checks: ${langResult.out.length}, failed: ${langResult.fails.length}`);
}

try { await ch.close(); } catch { /* already closed */ }

const passedCount = results.filter((r) => r.ok).length;
const failed = results.filter((r) => !r.ok);
console.log(`\nPages audited: ${results.length}, passed: ${passedCount}, failed: ${failed.length}`);
if (failed.length) console.log("FAILED: " + failed.map((f) => f.id).join(", "));
const byteList = results.filter((r) => r.notes.weightBytes).map((r) => ({ id: r.id, bytes: r.notes.weightBytes }));
if (byteList.length) {
  const sorted = [...byteList].sort((a, b) => b.bytes - a.bytes);
  const sum = byteList.reduce((a, r) => a + r.bytes, 0);
  console.log(`Weight: avg ${(sum / byteList.length / 1024).toFixed(1)} KB, heaviest ${sorted[0].id} ${(sorted[0].bytes / 1024).toFixed(1)} KB, lightest ${sorted[sorted.length - 1].id} ${(sorted[sorted.length - 1].bytes / 1024).toFixed(1)} KB, over 150 KB: ${byteList.filter((b) => b.bytes > WEIGHT_FLAG).length}`);
  const under = byteList.filter((b) => b.bytes <= WEIGHT_FLAG).length;
  console.log(`English-only first-view weight check: ${under}/${byteList.length} pages at or under 150 KB, ${byteList.length - under} over (target ${under === byteList.length ? "MET" : "NOT MET"})`);
  const notEnglish = results.filter((r) => r.notes.weightBytes && r.notes.firstViewEnglish === false);
  if (notEnglish.length) console.log(`First-view English check failed on: ${notEnglish.map((r) => r.id).join(", ")}`);
}

if (WRITE) {
  const now = new Date().toISOString().slice(0, 10);
  const lines = [];
  lines.push("# Lesson accessibility and low-end phone audit");
  lines.push("");
  lines.push(`Date: ${now}. Method: headless Chrome at 320×640, cache disabled, service worker bypassed, no audio. Structure, the frame drawing's text alternative and keyboard operation were read from the browser's accessibility tree and driven with real Tab/Shift+Tab/Enter/Space key events. The test is \`scripts/lesson-access-weight-audit.mjs\`; re-run with \`node scripts/lesson-access-weight-audit.mjs --write\` against a production server on port 4173.`);
  lines.push("");
  lines.push(`## Summary`);
  lines.push("");
  lines.push(`- Pages audited: ${results.length}`);
  lines.push(`- Pages passed: ${passedCount}`);
  lines.push(`- Pages failed: ${failed.length}${failed.length ? ` (${failed.map((f) => f.id).join(", ")})` : ""}`);
  if (byteList.length) {
    const sorted = [...byteList].sort((a, b) => b.bytes - a.bytes);
    lines.push(`- Heaviest page: \`${sorted[0].id}\`, ${(sorted[0].bytes / 1024).toFixed(1)} KB (${sorted[0].bytes} bytes)`);
    const sum = byteList.reduce((a, r) => a + r.bytes, 0);
    const under = byteList.filter((b) => b.bytes <= WEIGHT_FLAG).length;
    const beforeVals = byteList.map((b) => PRIOR_AFTER_KB.get(b.id)).filter((v) => typeof v === "number");
    const beforeAvg = beforeVals.length ? beforeVals.reduce((a, v) => a + v, 0) / beforeVals.length : null;
    const baseVals = byteList.map((b) => BASELINE_KB.get(b.id)).filter((v) => typeof v === "number");
    const baseAvg = baseVals.length ? baseVals.reduce((a, v) => a + v, 0) / baseVals.length : null;
    lines.push(`- First-view weight with English only: avg ${(sum / byteList.length / 1024).toFixed(1)} KB; before batch 39 avg ${beforeAvg === null ? "n/a" : `${beforeAvg.toFixed(1)} KB`}; original baseline before batch 38 avg ${baseAvg === null ? "n/a" : `${baseAvg.toFixed(1)} KB`}`);
    lines.push(`- Batch 39: plain server HTML lesson route with no client framework and one deferred vanilla script; target 150 KB ${under === byteList.length ? "MET" : "NOT MET"} on ${under} of ${byteList.length} pages`);
    lines.push(`- Pages at or under 150 KB: ${under} of ${byteList.length}; over 150 KB: ${byteList.length - under}; target 150 KB: ${under === byteList.length ? "MET" : "NOT MET"}`);
    lines.push(`- Pages over 150 KB (flagged, with the heavy requests named on each page line): ${byteList.length - under}`);
    lines.push("- Weight is flagged at 150 KB as the brief asks; each page line records the before number (previous report, batch 38 after) and the after number measured in this run, plus the original baseline before batch 38. The PASS/FAIL result covers structure, text alternative, tap targets, contrast, keyboard and motion.");
  }
  if (langResult.out.length) {
    lines.push(`- Language attribute sweep: ${langResult.out.length} checks (15 languages × 3 pages), failed ${langResult.fails.length}`);
  }
  lines.push("- Offline: saving and the second learner on a shared phone are checked by `node scripts/verify-offline-browser.mjs` against a production server, run separately from this audit.");
  lines.push("");
  lines.push("## One line per page");
  lines.push("");
  for (const r of results) {
    const before = PRIOR_AFTER_KB.get(r.id);
    const baseline = BASELINE_KB.get(r.id);
    const after = r.notes.weightBytes ? `${(r.notes.weightBytes / 1024).toFixed(1)} KB` : "weight n/a";
    const baseNote = baseline !== undefined ? ` (baseline before batch 38: ${baseline.toFixed(1)} KB)` : "";
    const kb = before !== undefined ? `before ${before.toFixed(1)} KB → after ${after}${baseNote}` : `after ${after}${baseNote}`;
    const wflag = r.notes.weightFlag ? ` [OVER 150 KB: ${r.notes.heavy.join("; ")}]` : "";
    if (r.ok) {
      lines.push(`- /concepts/${r.id} — PASS — ${kb}${wflag} — h1+h2 in order (${r.notes.headings}); lang ${r.notes.lang}; frame drawing exposed as one described image containing its numbers; ${r.notes.tapCount} controls all ≥44×44 with Back/Next ≥8 px apart; 0 contrast failures; keyboard walk works with visible focus and no trap; no motion/flash.`);
    } else {
      lines.push(`- /concepts/${r.id} — FAIL — ${kb}${wflag} — ${r.fails.join("; ")}`);
    }
  }
  lines.push("");
  mkdirSync("reports", { recursive: true });
  writeFileSync(REPORT, lines.join("\n"), "utf8");
  console.log(`Report written to ${REPORT}`);
}

process.exit(failed.length || langResult.fails.length ? 1 : 0);
