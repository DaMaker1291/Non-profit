#!/usr/bin/env node
// Build the plain static school, then check the built copy, not the source:
//   · it opens from file:// with the network cut;
//   · a lesson opens from the same file:// copy;
//   · the served copy has a manifest and an active service worker cache;
//   · the start page prints one A4 page at six widths.
//
//   node scripts/school-static-check.mjs
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { launchChrome, pageFor, sleep } from "./browser.mjs";

const OUT = path.resolve("dist/school-static");
const PROFILE = "/tmp/openmind-school-static-check";
const SHOTS = "screenshots/design";
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".png": "image/png",
};
let passed = 0;
let failed = 0;
const check = (ok, message) => {
  if (ok) { passed++; console.log(`   ✓ ${message}`); }
  else { failed++; console.log(`   ✗ FAIL: ${message}`); }
};
const section = (name) => console.log(`\n▸ ${name}`);

execFileSync(process.execPath, ["scripts/build-school-static.mjs"], { stdio: "inherit" });
check(fs.existsSync(path.join(OUT, "index.html")), "the built folder has a top-level index");
check(fs.existsSync(path.join(OUT, "school/start.html")), "the built folder has the start page");
check(fs.existsSync(path.join(OUT, "school/content/en.js")), "the built folder has the English pack");
check(fs.existsSync(path.join(OUT, "school/icons/icon-512.png")), "the built folder has the icons");
check(fs.existsSync(path.join(OUT, "school/sw.js")), "the built folder has the service worker");

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://127.0.0.1");
  let file = path.join(OUT, decodeURIComponent(url.pathname));
  if (url.pathname.endsWith("/")) file = path.join(file, "index.html");
  if (!file.startsWith(OUT)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (error, data) => {
    if (error) { res.writeHead(404); res.end("not found"); return; }
    res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;
const base = `http://127.0.0.1:${port}/school/`;

fs.rmSync(PROFILE, { recursive: true, force: true });
const chrome = await launchChrome({ width: 320, height: 900, userDataDir: PROFILE });
const { send, close } = chrome;
const p = pageFor(send);
const waitText = (text) => p.waitFor(
  `return (document.body.innerText || "").toLowerCase().includes(${JSON.stringify(text.toLowerCase())});`,
  text,
);

try {
  section("file:// with the network off");
  await send("Network.enable");
  await send("Network.emulateNetworkConditions", { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
  await p.goto(pathToFileURL(path.join(OUT, "index.html")).href);
  await waitText("Lessons that work without a signal");
  check(await p.evaluate("return location.pathname.endsWith('/school/') || location.pathname.endsWith('/school/index.html');"), "the top-level index opens the school home");
  check(await p.evaluate("return document.querySelectorAll('#lesson-list .lesson-card').length === 2;"), "the file:// home reads the local lesson index");
  await p.goto(pathToFileURL(path.join(OUT, "school/lesson.html")).href + "?lesson=fractions/lesson.json");
  await waitText("Before we start");
  check(await p.evaluate("return (document.body.innerText || '').includes('Fractions');"), "a lesson opens from file:// with no network");
  check(await p.evaluate("return !!document.querySelector('#app h2');"), "the file:// lesson renders its first step");

  section("served install contract");
  await send("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  await p.goto(base);
  await waitText("Lessons that work without a signal");
  // `navigator.serviceWorker.ready` is a PROMISE, so testing that it exists
  // proves nothing and the registration is read while install is still running.
  // That read was a flake twice: the first run saw an inactive worker, the
  // second passed on the same files. Wait for an ACTIVE worker.
  let activeWorker = false;
  for (let attempt = 0; attempt < 60 && !activeWorker; attempt++) {
    activeWorker = await p.evaluateAsync("navigator.serviceWorker.getRegistrations().then((rs) => rs.some((r) => !!r.active))");
    if (!activeWorker) await sleep(250);
  }
  const workers = await p.evaluateAsync("navigator.serviceWorker.getRegistrations().then((rs) => rs.map((r) => ({ scope: r.scope, active: !!r.active, waiting: !!r.waiting, installing: !!r.installing })))");
  check(workers.some((worker) => worker.active && worker.scope.endsWith("/school/")), `the served copy has an active worker for /school/${workers.length ? ` (${JSON.stringify(workers)})` : ""}`);
  const cache = await p.evaluateAsync("caches.keys()");
  check(Array.isArray(cache) && cache.includes("openmind-school-v2"), `the served copy has the versioned school cache${Array.isArray(cache) ? ` (${cache.join(", ")})` : ""}`);
  const manifest = await send("Page.getAppManifest");
  check(manifest && manifest.url && manifest.data && manifest.errors.length === 0, "the served copy has a valid web app manifest");
  const install = await send("Page.getInstallabilityErrors");
  check(install && install.installabilityErrors.length === 0, `the served copy is installable${install && install.installabilityErrors.length ? ` (${install.installabilityErrors[0].errorId})` : ""}`);

  section("start page print and widths");
  await p.goto(base + "start.html");
  await waitText("Start here");
  for (const width of [320, 375, 430, 768, 1024, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 800 });
    await sleep(150);
    const metrics = await p.evaluate("return { doc: document.documentElement.scrollWidth, view: window.innerWidth };");
    check(metrics.doc <= metrics.view, `start page ${width}px: no sideways scroll`);
    const layout = await send("Page.getLayoutMetrics");
    const height = Math.min(Math.ceil(layout.cssContentSize?.height ?? layout.contentSize.height), 8000);
    const shot = await send("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: true, clip: { x: 0, y: 0, width, height, scale: 1 } });
    fs.mkdirSync(SHOTS, { recursive: true });
    fs.writeFileSync(path.join(SHOTS, `school-start-${width}.png`), Buffer.from(shot.data, "base64"));
  }
  const pdf = await send("Page.printToPDF", { printBackground: true, preferCSSPageSize: true, paperWidth: 8.27, paperHeight: 11.69, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
  const pdfText = Buffer.from(pdf.data, "base64").toString("latin1");
  const pages = (pdfText.match(/\/Type\s*\/Page[^s]/g) || []).length;
  check(pages === 1, `the start page prints one A4 page (found ${pages})`);
  await send("Emulation.setEmulatedMedia", { media: "print" });
  const startVisible = await p.evaluate(`const el = document.querySelector('.page');
    let node = el;
    while (node) { if (getComputedStyle(node).display === 'none') return false; node = node.parentElement; }
    return !!el && (el.innerText || '').includes('Start here');`);
  await send("Emulation.setEmulatedMedia", { media: "screen" });
  check(startVisible, "the start page is visible in print, not a blank sheet");
} finally {
  await close();
  await new Promise((resolve) => server.close(resolve));
}

console.log(`\n${passed} passed, ${failed} failed.`);
if (failed) process.exitCode = 1;
