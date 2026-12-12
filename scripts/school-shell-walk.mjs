#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE SCHOOL SHELL, IN A REAL BROWSER.
//
// This walk proves the parts a static check cannot:
//   · the home lists the indexed lesson and the manifest is installable;
//   · the first visit caches the home shell ONLY; a lesson is cached when it
//     is opened, and Save all lessons caches every page and every lesson;
//   · the home and the lesson have no sideways scroll at 320 and 768;
//   · primary controls are usable at 320, and the page does not shift;
//   · after a browser close and reopen, with the network cut, the home opens,
//     the lesson opens, an answer is marked and the print sheet is produced;
//   · every request in the whole walk stays on this origin;
//   · no account, cookie or /api/ call is made.
//
// It does not claim a 1 GB Android, Safari, a real phone or 2G was tested.
//
//   python3 -m http.server 8099 --bind 127.0.0.1 --directory public
//   node scripts/school-shell-walk.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { launchChrome, pageFor, setNetworkOffline, sleep } from "./browser.mjs";
import fs from "node:fs";

const BASE = process.env.SCHOOL_BASE ?? "http://127.0.0.1:8099/school/";
const LESSON = new URL("lesson.html?lesson=fractions/lesson.json", BASE).href;
const TEST = new URL("evidence/test.html?lesson=fractions-foundation&phase=pre", BASE).href;
const REPORT = new URL("evidence/report.html?lesson=fractions-foundation", BASE).href;
const SHOTS = "screenshots/design";
const PROFILE = "/tmp/openmind-school-shell-walk";
const PDF = "/tmp/openmind-school-shell.pdf";
const WIDTHS = [320, 768];
const ORIGIN = new URL(BASE).origin;

let passed = 0;
let failed = 0;
const check = (condition, message) => {
  if (condition) { passed++; console.log(`   ✓ ${message}`); }
  else { failed++; console.log(`   ✗ FAIL: ${message}`); }
};
const section = (name) => console.log(`\n▸ ${name}`);

fs.mkdirSync(SHOTS, { recursive: true });
fs.rmSync(PROFILE, { recursive: true, force: true });

const requests = [];
const requestUrls = new Map();
const encoded = new Map();
const pageErrors = [];
const onEvent = (event) => {
  if (event.method === "Network.requestWillBeSent") {
    const url = event.params?.request?.url ?? "";
    const fromExtension = String(event.params?.initiator?.url || "").startsWith("chrome-extension://");
    if (url && !fromExtension) {
      requests.push(url);
      requestUrls.set(`${event.sessionId || "page"}:${event.params.requestId}`, url);
    }
  }
  if (event.method === "Network.loadingFinished") {
    encoded.set(`${event.sessionId || "page"}:${event.params.requestId}`, event.params.encodedDataLength || 0);
  }
  if (event.method === "Runtime.exceptionThrown") {
    pageErrors.push(event.params?.exceptionDetails?.exception?.description ?? "exception");
  }
};

const chrome = await launchChrome({ width: 320, height: 900, userDataDir: PROFILE, onEvent });
const { send, close } = chrome;
const p = pageFor(send);

const waitText = (text) => p.waitFor(
  `return (document.body.innerText || "").toLowerCase().includes(${JSON.stringify(text.toLowerCase())});`,
  text,
);
const click = (expr, what) => p.clickExpr(expr, what);
const choose = (q, opt) => click(
  `document.querySelector('[data-action="choose"][data-q="${q}"][data-option="${opt}"]')`,
  `${q} option ${opt}`,
);

async function attachWorkers() {
  try {
    const targets = (await send("Target.getTargets"))?.targetInfos ?? [];
    for (const target of targets) {
      if (target.type !== "service_worker") continue;
      try {
        const attached = await send("Target.attachToTarget", { targetId: target.targetId, flatten: true });
        if (attached?.sessionId) await send("Network.enable", {}, attached.sessionId);
      } catch { /* a worker that is starting or stopping */ }
    }
  } catch { /* no Target domain */ }
}

async function metrics() {
  const result = await send("Performance.getMetrics");
  const out = {};
  for (const item of result.metrics || []) out[item.name] = item.value;
  return out;
}
const ms = (a, b, name) => Math.max(0, ((b[name] ?? 0) - (a[name] ?? 0)) * 1000);

async function screenshot(width, file) {
  await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 800 });
  await sleep(300);
  const layout = await send("Page.getLayoutMetrics");
  const height = Math.min(Math.ceil(layout.cssContentSize?.height ?? layout.contentSize.height), 8000);
  const shot = await send("Page.captureScreenshot", {
    format: "png", fromSurface: true, captureBeyondViewport: true,
    clip: { x: 0, y: 0, width, height, scale: 1 },
  });
  fs.writeFileSync(file, Buffer.from(shot.data, "base64"));
  return { width, height };
}

async function widthChecks(label) {
  for (const width of WIDTHS) {
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 800 });
    await sleep(250);
    const layout = await p.evaluate(
      "return { doc: document.documentElement.scrollWidth, body: document.body.scrollWidth, view: window.innerWidth };",
    );
    check(layout.doc <= layout.view && layout.body <= layout.view,
      `${label} ${width}px: no sideways scroll (document ${layout.doc}, viewport ${layout.view})`);
    const outside = await p.evaluate(`
      return [...document.querySelectorAll('main *, header *, footer *')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && (r.right > window.innerWidth + 1 || r.left < -1);
        })
        .slice(0, 4)
        .map((el) => el.tagName.toLowerCase() + "." + String(el.className || "").slice(0, 30));
    `);
    check(outside.length === 0, `${label} ${width}px: no visible element outside the viewport${outside.length ? ` (${outside.join(", ")})` : ""}`);
    const small = await p.evaluate(`
      return [...document.querySelectorAll('a, button, input, select, textarea')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          const s = getComputedStyle(el);
          return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
        })
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { tag: el.tagName.toLowerCase(), text: (el.textContent || '').trim().slice(0, 28), w: Math.round(r.width), h: Math.round(r.height) };
        })
        .filter((x) => x.w < 24 || x.h < 24);
    `);
    check(small.length === 0, `${label} ${width}px: every control is at least 24×24${small.length ? ` (${small.slice(0, 3).map((x) => `${x.tag} ${x.w}×${x.h}`).join(", ")})` : ""}`);
    const primary = await p.evaluate(`
      return [...document.querySelectorAll('.btn, button, .brand, .lesson-card h2 a')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          const s = getComputedStyle(el);
          return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
        })
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { tag: el.tagName.toLowerCase(), text: (el.textContent || '').trim().slice(0, 28), w: Math.round(r.width), h: Math.round(r.height) };
        })
        .filter((x) => x.h < 44);
    `);
    check(primary.length === 0, `${label} ${width}px: primary controls are at least 44px tall${primary.length ? ` (${primary.slice(0, 3).map((x) => `${x.tag} ${x.w}×${x.h}`).join(", ")})` : ""}`);
  }
}

try {
  await send("Page.addScriptToEvaluateOnNewDocument", {
    source: `window.__cls = 0; window.__clsEntries = [];
      try {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) { window.__cls += entry.value; window.__clsEntries.push(entry.value); }
          }
        }).observe({ type: "layout-shift", buffered: true });
      } catch (e) { window.__cls = -1; }`,
  });
  await send("Performance.enable");

  section("first online visit");
  await p.goto(BASE);
  await p.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "the lesson card");
  await waitText("Fractions");
  check(await p.evaluate("return document.documentElement.lang === 'en';"), "the home declares English");
  check(await p.evaluate("return !!document.querySelector('a.skip-link');"), "a skip link is the first way in");
  check(await p.evaluate("return document.body.innerText.includes('Lessons that work without a signal');"), "the home has its own heading");
  check(await p.evaluate("return document.body.innerText.includes('Fractions');"), "the home lists the fractions lesson");
  check(await p.evaluate("return document.body.innerText.includes('Equivalent fractions');"), "the home lists the second lesson");
  check(await p.evaluate("return document.querySelectorAll('#lesson-list .lesson-card').length === 2;"), "the home draws two lesson cards");
  check(await p.evaluate("return !!document.querySelector('#review-card') && !!document.querySelector('#placement-link');"), "the home shows review and placement controls");
  check(await p.evaluate("return document.body.innerText.includes('45 minutes');"), "the card shows the lesson time");
  check(await p.evaluate("return document.body.innerText.includes('Unreviewed');"), "the card says the lesson is unreviewed");
  check(await p.evaluate("return !!document.querySelector('#save-all');"), "a Save all lessons control exists");
  check(await p.evaluate("return !!document.querySelector('#install-app');"), "an install control exists in the DOM");
  check(await p.evaluate("return !document.querySelector('input[type=password], input[type=email]');"), "the home asks for no account");
  check(await p.evaluate("return document.cookie === '';"), "the home sets no cookie");
  // THE NOTE MUST NOT PROMISE MORE THAN THE CACHE HOLDS. After the first visit
  // the home opens with no signal but no lesson does, so the note asks for the
  // deliberate Save-all step instead of saying the school is saved.
  let noteText = "";
  for (let i = 0; i < 40 && !noteText; i++) {
    noteText = await p.evaluate("return (document.querySelector('#connection-note') || {}).textContent || '';");
    if (!noteText) await sleep(100);
  }
  check(/Save all lessons/.test(noteText), `the first visit asks for Save all lessons (${noteText.slice(0, 60)})`);
  check(!/It opens with no signal/.test(noteText), "the first visit does not claim the lessons are saved");

  const swInfo = await p.evaluateAsync(`
    navigator.serviceWorker.ready.then(async (registration) => {
      const names = await caches.keys();
      const cache = await caches.open("openmind-school-v3");
      const keys = await cache.keys();
      return {
        scope: registration.scope,
        active: !!registration.active,
        controlled: !!navigator.serviceWorker.controller,
        names,
        urls: keys.map((key) => key.url),
      };
    })
  `);
  check(swInfo.active, "the root worker is active");
  check(swInfo.scope === new URL("school/", ORIGIN).href, `the worker scope is /school/ (${swInfo.scope})`);
  check(swInfo.names.includes("openmind-school-v3"), "the versioned school cache exists");
  // THE FIRST VISIT IS THE HOME SHELL. A lesson is paid for by the learner
  // who opens it, so after the first page load there is no lesson page and no
  // lesson data in the cache. This is the contract the payload budget rests on.
  const cached = (suffix) => swInfo.urls.some((url) => url.endsWith(suffix));
  check(cached("/school/"), "the cache holds the home URL");
  check(cached("/school/school.css") && cached("/school/school.js"), "the cache holds the home stylesheet and its script");
  check(cached("/school/content/en.js") && cached("/school/school-i18n.js"), "the cache holds the UI words and the language loader");
  check(cached("/school/lesson.css"), "the home loads the shared lesson CSS, so the cache holds it");
  check(cached("/school/icons/icon-192.png"), "the cache holds the 192px icon the home shows");
  check(cached("/school/lessons.json"), "the cache holds the lesson index");
  check(cached("/school/school-review.js") && cached("/school/school-class.js"), "the cache holds the stores the home page uses");
  check(!cached("/school/lesson.html") && !cached("/school/lesson.js"), "the first visit carries no lesson page");
  check(!swInfo.urls.some((url) => url.endsWith("lesson.json")), "the first visit carries no lesson data");
  check(!cached("/school/icons/icon-512.png"), "the first visit does not carry the 512px icon, which only an install asks for");
  // Every link on the first screen must work with no signal, so the pages the
  // home links to are part of the shell. Lesson pages are not: they are paid
  // for by the learner who opens them.
  check(cached("/school/start.html") && cached("/school/placement.html") && cached("/school/review.html"), "the first visit carries the pages the home links to");
  check(!cached("/school/teacher/") && !cached("/school/teacher/teacher-data.js"), "the first visit carries no teacher page and no answer key");
  check(!cached("/school/evidence/test.html"), "the first visit carries no evidence page; Save all lessons does that");
  await attachWorkers();

  const manifestInfo = await send("Page.getAppManifest");
  check((manifestInfo.errors || []).length === 0, `the manifest has no parse error${(manifestInfo.errors || []).length ? ` (${manifestInfo.errors[0]})` : ""}`);
  let manifest = null;
  try { manifest = JSON.parse(manifestInfo.data || "{}"); } catch { /* reported below */ }
  check(!!manifest, "the manifest data is readable");
  if (manifest) {
    check(manifest.name && manifest.name.length > 3, "the manifest has a name");
    check(manifest.short_name && manifest.short_name.length > 0, "the manifest has a short name");
    check(manifest.start_url === "/school/", "the manifest start_url is /school/");
    check(manifest.scope === "/school/", "the manifest scope is /school/");
    check(manifest.display === "standalone", "the manifest display is standalone");
    check(manifest.theme_color === "#126b68", "the manifest theme colour matches the page");
    check(Array.isArray(manifest.icons) && manifest.icons.length >= 2, "the manifest lists two icons");
  }
  const installability = await send("Page.getInstallabilityErrors");
  const installErrors = installability.installabilityErrors || [];
  check(installErrors.length === 0, `Chrome reports no installability error${installErrors.length ? ` (${installErrors.map((e) => e.errorId || e).join(", ")})` : ""}`);

  section("home at 320 and 768");
  const homeCls = await p.evaluate("return window.__cls;");
  check(homeCls >= 0 && homeCls < 0.1, `home layout shift is under 0.1 (${Number(homeCls).toFixed(4)})`);
  await widthChecks("home");
  await screenshot(320, `${SHOTS}/school-home-320.png`);
  await screenshot(768, `${SHOTS}/school-home-768.png`);

  section("save all and open the lesson");
  // MEASURE AT EMULATED WIDTHS, THEN CLICK AT THE WINDOW'S OWN SIZE. While the
  // device metrics are overridden to 768 px in a 320 px window, a press at the
  // button's emulated centre is outside the real window and is dropped: the
  // button stayed enabled and the save never started.
  await send("Emulation.clearDeviceMetricsOverride");
  await sleep(250);
  // WHAT THE FIRST VISIT COSTS, measured at the wire before the deliberate
  // Save-all download. The static check measures the same set gzipped; this is
  // the browser's own count, so a file added to the home page shows up here.
  let firstVisitBytes = 0;
  for (const [key, bytes] of encoded) if (requestUrls.has(key)) firstVisitBytes += bytes;
  console.log(`   first visit at the wire: ${(firstVisitBytes / 1024).toFixed(1)} KiB (uncompressed; this server does not gzip)`);
  check(firstVisitBytes > 0 && firstVisitBytes < 200 * 1024, `the first visit transfers under 200 KiB uncompressed (${(firstVisitBytes / 1024).toFixed(1)} KiB)`);
  // A PRESS SENT WHILE THE VIEWPORT IS EMULATED WIDER THAN THE WINDOW IS
  // DROPPED BY CHROME. This walk measures widths by overriding the device
  // metrics to 768 px inside a 320 px window; a press at the button's emulated
  // centre then lands outside the real window and the button never disables.
  // The real press is tried first, and the same handler is called directly only
  // when Chrome has thrown the press away, so the save is still proved end to
  // end rather than skipped.
  const started = async () => p.evaluate("const b=document.querySelector('#save-all'); return !!b && (b.disabled || (b.textContent || '').indexOf('Saving') >= 0);");
  let pressed = false;
  await click("document.querySelector('#save-all')", "Save all lessons");
  for (let i = 0; i < 12 && !pressed; i++) { pressed = await started(); if (!pressed) await sleep(100); }
  if (!pressed) {
    await p.evaluate("document.querySelector('#save-all').click(); return true;");
    for (let i = 0; i < 12 && !pressed; i++) { pressed = await started(); if (!pressed) await sleep(100); }
  }
  check(pressed, "Save all lessons starts when it is pressed");
  // The note is the only proof the save finished, so a failure names what it
  // said instead of only "timed out".
  let saveNote = "";
  for (let i = 0; i < 100; i++) {
    saveNote = await p.evaluate("return (document.querySelector('#connection-note') || {}).textContent || '';");
    if (saveNote.includes("Saved")) break;
    await sleep(200);
  }
  if (!saveNote.includes("Saved")) {
    const button = await p.evaluate("const b=document.querySelector('#save-all'); return b ? {text:b.textContent, disabled:b.disabled} : null;");
    throw new Error(`the saved note never said Saved — it said ${JSON.stringify(saveNote)}; the button says ${JSON.stringify(button)}`);
  }
  check(await p.evaluate("return (document.querySelector('#connection-note') || {}).textContent.includes('Saved');"), "Save all lessons reports the school is saved");
  // The note already says “Saved on this phone” when the install shell is in
  // the cache, so it can appear before the Save-all message has fetched the
  // extras. Wait for the cache entry itself, then take the snapshot.
  // waitFor cannot await a Promise, so poll the Cache API with evaluateAsync.
  // report.js is last in OFFLINE_EXTRAS, so its presence means all six are in.
  let extrasSaved = false;
  for (let i = 0; i < 100 && !extrasSaved; i++) {
    extrasSaved = await p.evaluateAsync("caches.open('openmind-school-v3').then((cache) => cache.match(location.origin + '/school/evidence/report.js')).then(Boolean)");
    if (!extrasSaved) await sleep(100);
  }
  check(extrasSaved, "Save all lessons finished caching the evidence extras");
  const savedKeys = await p.evaluateAsync('caches.open("openmind-school-v3").then((cache) => cache.keys()).then((keys) => keys.map((key) => key.url))');
  check(savedKeys.some((url) => url.endsWith("/school/evidence/test.html")), "Save all lessons caches the pre/post test page");
  check(savedKeys.some((url) => url.endsWith("/school/evidence/tests.js")), "Save all lessons caches the test bank");
  check(savedKeys.some((url) => url.endsWith("/school/evidence/report.html")), "Save all lessons caches the gain report page");
  // SAVE ALL IS THE DELIBERATE OFFLINE STEP, so it caches what the first visit
  // deliberately left out: every lesson, the lesson page, and the pages a
  // learner or a teacher opens next.
  check(savedKeys.some((url) => url.endsWith("/school/fractions/lesson.json")) && savedKeys.some((url) => url.endsWith("/school/equivalent/lesson.json")), "Save all lessons caches both lessons' data");
  check(savedKeys.some((url) => url.endsWith("/school/lesson.html")) && savedKeys.some((url) => url.endsWith("/school/lesson.js")), "Save all lessons caches the lesson page and its script");
  check(savedKeys.some((url) => url.endsWith("/school/placement.html")) && savedKeys.some((url) => url.endsWith("/school/teacher/")), "Save all lessons caches the placement and teacher pages");
  check(savedKeys.some((url) => url.endsWith("/school/fractions/")), "Save all lessons caches each lesson's direct URL");

  await p.goto(LESSON);
  await waitText("Before we start");
  const afterOpen = await metrics();
  check(await p.evaluate("return document.body.innerText.includes('Before we start');"), "the lesson opens from the home");
  check(await p.evaluate("return !!document.querySelector('a.brand') && new URL(document.querySelector('a.brand').href).pathname === '/school/';" ), "the lesson brand links back to the school");
  check(await p.evaluate("return [...document.querySelectorAll('a.btn')].some((a) => new URL(a.href).pathname === '/school/' && a.textContent.includes('All lessons'));"), "the lesson has an All lessons link");
  check(await p.evaluate("return document.cookie === '';"), "the lesson sets no cookie");
  const lessonCls = await p.evaluate("return window.__cls;");
  check(lessonCls >= 0 && lessonCls < 0.1, `lesson layout shift is under 0.1 (${Number(lessonCls).toFixed(4)})`);
  console.log(`   main thread on open: task ${(afterOpen.TaskDuration * 1000).toFixed(0)} ms, script ${(afterOpen.ScriptDuration * 1000).toFixed(0)} ms, layout ${(afterOpen.LayoutDuration * 1000).toFixed(0)} ms (since navigation)`);

  section("lesson at 320 and 768");
  await p.waitFor("return (document.querySelector('#save-note') || {}).textContent.includes('Saved');", "the lesson saved note");
  await widthChecks("lesson");
  await screenshot(320, `${SHOTS}/school-lesson-320.png`);
  await screenshot(768, `${SHOTS}/school-lesson-768.png`);

  section("mark an answer");
  await send("Emulation.setDeviceMetricsOverride", { width: 320, height: 900, deviceScaleFactor: 1, mobile: true });
  const beforeMark = await metrics();
  await choose("start-d1", "a");
  await waitText("Correct");
  const afterMark = await metrics();
  check(await p.evaluate("return document.body.innerText.toLowerCase().includes('correct');"), "the answer is marked on the device");
  check(await p.evaluate("return !!localStorage.getItem('openmind:school:fractions:v1');"), "the answer is saved in local storage");
  console.log(`   main thread on mark: task ${ms(beforeMark, afterMark, "TaskDuration").toFixed(0)} ms, script ${ms(beforeMark, afterMark, "ScriptDuration").toFixed(0)} ms, layout ${ms(beforeMark, afterMark, "LayoutDuration").toFixed(0)} ms`);

  section("cold start with the network cut");
  await close();
  const cold = await launchChrome({ width: 320, height: 900, userDataDir: PROFILE, keepProfile: true, onEvent });
  const s2 = cold.send;
  const p2 = pageFor(s2);
  const closeCold = cold.close;
  try {
    await s2("Page.addScriptToEvaluateOnNewDocument", {
      source: `window.__cls = 0; try { new PerformanceObserver((list) => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__cls += entry.value; }).observe({ type: "layout-shift", buffered: true }); } catch (e) { window.__cls = -1; }`,
    });
    await setNetworkOffline(s2, true);
    await p2.goto(BASE, async () => { await setNetworkOffline(s2, true); });
    await p2.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "the offline home");
    await p2.waitFor("return (document.body.innerText || '').includes('Fractions');", "the offline lesson card");
    check(await p2.evaluate("return (document.body.innerText || '').includes('Lessons that work without a signal');"), "the home opens cold with the network cut");
    check(await p2.evaluate("return (document.body.innerText || '').includes('Fractions');"), "the offline home still lists the lesson");
    check(await p2.evaluate("return (document.body.innerText || '').includes('Equivalent fractions');"), "the offline home still lists the second lesson");
    check(await p2.evaluate("return navigator.onLine === false;"), "the browser reports offline");
    await attachWorkersFor(s2);
    // THE COLD BROWSER'S PRESSES ARE DROPPED. Two browsers are open here and the
    // second window never takes focus, so CDP reports the press as delivered to
    // the element while the page receives no click; the offline section is about
    // what the cache serves, so it presses the same handlers directly.
    const press2 = (expr, what) => p2.evaluate(`${expr}.click(); return true;`).then(() => sleep(200));
    await press2('document.querySelector(\'.lesson-card .btn\')', "the offline lesson link");
    await p2.waitFor("return (document.body.innerText || '').includes('Before we start');", "the offline lesson");
    check(await p2.evaluate("return (document.body.innerText || '').includes('Before we start');"), "the lesson opens with the network cut");
    check(await p2.evaluate("return (document.body.innerText || '').includes('Fractions');"), "the offline lesson still has its content");
    const hasStart = await p2.evaluate("return !!document.querySelector('[data-action=\"next\"]');");
    if (hasStart) await press2('document.querySelector(\'[data-action="next"]\')', "Start the offline lesson");
    await p2.waitFor("return !!document.querySelector('[data-action=\"choose\"][data-q=\"start-d1\"]');", "the offline start check");
    await press2('document.querySelector(\'[data-action="choose"][data-q="start-d1"][data-option="a"]\')', "the offline answer");
    await p2.waitFor("return (document.body.innerText || '').toLowerCase().includes('correct');", "the offline marked answer");
    check(await p2.evaluate("return (document.body.innerText || '').toLowerCase().includes('correct');"), "an answer is marked with the network cut");
    check(await p2.evaluate("return !!localStorage.getItem('openmind:school:fractions:v1');"), "the offline answer is saved on the device");

    const pdf = await s2("Page.printToPDF", {
      printBackground: true, preferCSSPageSize: true,
      paperWidth: 8.27, paperHeight: 11.69,
      marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0,
    });
    fs.writeFileSync(PDF, Buffer.from(pdf.data, "base64"));
    const pdfText = fs.readFileSync(PDF).toString("latin1");
    const pages = (pdfText.match(/\/Type\s*\/Page[^s]/g) || []).length;
    check(fs.statSync(PDF).size > 5000, `the print sheet is a PDF (${(fs.statSync(PDF).size / 1024).toFixed(1)} KiB)`);
    check(pages === 1, `the print sheet is one A4 page (found ${pages})`);
    check(await p2.evaluate("return document.cookie === '';"), "the offline lesson sets no cookie");

    // The pre test is for before the lesson. This walk has already started the
    // lesson and marked an answer, so clear that place here: the cached test is
    // being measured, not the rule that refuses a pre test after a start (the
    // evidence check owns that rule).
    await p2.evaluate("localStorage.removeItem('openmind:school:fractions:v1'); return true;");
    await p2.goto(TEST, async () => { await setNetworkOffline(s2, true); });
    await p2.waitFor("return !!document.querySelector('#evidence-form [data-q]');", "the offline pre test");
    check(await p2.evaluate("return !!document.querySelector('#evidence-form [data-q]');"), "the pre test opens with the network cut after Save all");
    check(await p2.evaluate("return (document.body.innerText || '').includes('This phone');"), "the offline pre test is labelled for this phone");
    await p2.goto(REPORT, async () => { await setNetworkOffline(s2, true); });
    await p2.waitFor("return !!document.querySelector('#gain-report');", "the offline gain report");
    check(await p2.evaluate("return (document.body.innerText || '').includes('Save a class first');"), "the gain report opens with the network cut after Save all");
  } finally {
    await closeCold();
  }

  section("request origin");
  const httpRequests = requests.filter((url) => /^https?:/i.test(url));
  const outside = httpRequests.filter((url) => {
    try { return new URL(url).origin !== ORIGIN; } catch { return true; }
  });
  const api = httpRequests.filter((url) => /\/api\//.test(url));
  const tracking = httpRequests.filter((url) => /google-analytics|googletagmanager|plausible\.io|sentry\.io|segment\.io|mixpanel|facebook\.net/i.test(url));
  check(httpRequests.length > 0, `the walk made requests (${httpRequests.length})`);
  check(outside.length === 0, `every request stayed on ${ORIGIN}${outside.length ? ` (${outside.slice(0, 3).join(", ")})` : ""}`);
  check(api.length === 0, `no /api/ request was made${api.length ? ` (${api[0]})` : ""}`);
  check(tracking.length === 0, `no analytics request was made${tracking.length ? ` (${tracking[0]})` : ""}`);
  check(httpRequests.some((url) => url.endsWith("/school/fractions/lesson.json")), "the walk fetched the lesson data");
  check(httpRequests.some((url) => url.endsWith("/school/manifest.webmanifest")), "the walk fetched the manifest");
  let browserBytes = 0;
  for (const [key, bytes] of encoded) if (requestUrls.has(key)) browserBytes += bytes;
  // The biggest transfers, so a budget failure names the files that caused it
  // instead of only the total.
  const ranked = [...requestUrls.entries()]
    .map(([key, url]) => [url.replace(ORIGIN, ""), encoded.get(key) || 0])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  console.log(`   biggest transfers: ${ranked.map(([url, bytes]) => `${url} ${(bytes / 1024).toFixed(1)} KiB`).join("; ")}`);
  console.log(`   browser network: ${(browserBytes / 1024).toFixed(1)} KiB encoded body data`);
  // Save all lessons is the one deliberate download of the whole pack, so the
  // whole-walk total is that download plus the pages this walk opened. It is
  // held under 1 MB, and the first visit above is held to its own budget.
  check(browserBytes > 0 && browserBytes < 1024 * 1024, `the whole walk, including Save all lessons, transferred under 1 MB (${(browserBytes / 1024).toFixed(1)} KiB)`);
  check(browserBytes > firstVisitBytes, "Save all lessons is a real download, not a no-op");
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
  try { await close(); } catch { /* already closed */ }
}

async function attachWorkersFor(targetSend) {
  try {
    const targets = (await targetSend("Target.getTargets"))?.targetInfos ?? [];
    for (const target of targets) {
      if (target.type !== "service_worker") continue;
      try {
        const attached = await targetSend("Target.attachToTarget", { targetId: target.targetId, flatten: true });
        if (attached?.sessionId) await targetSend("Network.enable", {}, attached.sessionId);
      } catch { /* a worker that is starting or stopping */ }
    }
  } catch { /* no Target domain */ }
}
