#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// A SCHOOL UPDATE MUST NOT INTERRUPT A LESSON.
//
// This test serves two copies of the school on a temporary local origin:
//   v1 — the current files;
//   v2 — the same files with a new cache name, a new worker version and a
//        visible version marker.
//
// It then proves the contract:
//   · v2 downloads in the background while v1 is still active;
//   · the open page and the lesson stay on v1 while v2 waits;
//   · the learner's saved answer is still there;
//   · after the browser is closed and reopened, v2 is active, v1's cache is
//     gone, and the saved answer is still there.
//
// It uses a temporary copy, not the project files, and a different port. It is
// a browser test of the worker logic, not a real deployment.
//
//   node scripts/school-shell-update-test.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { launchChrome, pageFor, sleep } from "./browser.mjs";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const PORT = 8100;
const BASE = `http://127.0.0.1:${PORT}/school/`;
const LESSON = new URL("lesson.html?lesson=fractions/lesson.json", BASE).href;
const V1 = "/tmp/openmind-school-update-v1";
const V2 = "/tmp/openmind-school-update-v2";
const PROFILE = "/tmp/openmind-school-update-profile";

let passed = 0;
let failed = 0;
const check = (condition, message) => {
  if (condition) { passed++; console.log(`   ✓ ${message}`); }
  else { failed++; console.log(`   ✗ FAIL: ${message}`); }
};
const section = (name) => console.log(`\n▸ ${name}`);

function copySchool(from, to) {
  fs.rmSync(to, { recursive: true, force: true });
  fs.cpSync(from, to, { recursive: true });
}

function markVersion(dir, version) {
  for (const file of ["index.html", "lesson.html", "fractions/index.html"]) {
    const full = path.join(dir, file);
    let html = fs.readFileSync(full, "utf8");
    html = html.replace("<head>", `<head>\n  <meta name="school-version" content="${version}">`);
    fs.writeFileSync(full, html);
  }
}

copySchool("public/school", V1);
// The project is on v2 now. Make the temp "old" copy v1 so this test still
// proves the waiting/activation mechanism, not today's version number.
for (const file of ["lessons.json", "fractions/lesson.json", "equivalent/lesson.json"]) {
  const full = path.join(V1, file);
  fs.writeFileSync(full, fs.readFileSync(full, "utf8").replaceAll("openmind-school-v3", "openmind-school-v1"));
}
fs.writeFileSync(
  path.join(V1, "sw.js"),
  fs.readFileSync(path.join(V1, "sw.js"), "utf8").replace('const VERSION = "v3";', 'const VERSION = "v1";'),
);
markVersion(V1, 1);
copySchool(V1, V2);
markVersion(V2, 2);
for (const file of ["lessons.json", "fractions/lesson.json", "equivalent/lesson.json"]) {
  const full = path.join(V2, file);
  fs.writeFileSync(full, fs.readFileSync(full, "utf8").replaceAll("openmind-school-v1", "openmind-school-v3"));
}
fs.writeFileSync(
  path.join(V2, "sw.js"),
  fs.readFileSync(path.join(V2, "sw.js"), "utf8").replace('const VERSION = "v1";', 'const VERSION = "v3";'),
);

let root = V1;
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".png": "image/png",
};
const server = http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname); }
  catch { res.writeHead(400); res.end("bad request"); return; }
  if (!pathname.startsWith("/school/")) { res.writeHead(404); res.end("not found"); return; }
  let relative = pathname.slice("/school/".length);
  if (!relative || relative.endsWith("/")) relative += "index.html";
  const file = path.join(root, relative);
  if (!file.startsWith(root + path.sep)) { res.writeHead(403); res.end("forbidden"); return; }
  fs.readFile(file, (error, data) => {
    if (error) { res.writeHead(404); res.end("not found"); return; }
    res.writeHead(200, {
      "Content-Type": MIME[path.extname(file)] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    res.end(data);
  });
});
await new Promise((resolve) => server.listen(PORT, "127.0.0.1", resolve));

async function waitForWaiting(p, timeout = 20000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    try {
      if (await p.evaluateAsync("navigator.serviceWorker.getRegistration().then((r) => !!r.waiting)")) return true;
    } catch { /* mid-navigation */ }
    await sleep(200);
  }
  return false;
}

const chrome = await launchChrome({ width: 320, height: 900, userDataDir: PROFILE });
const { send, close } = chrome;
const p = pageFor(send);

try {
  section("v1 first visit");
  await p.goto(BASE);
  await p.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "the v1 home");
  await p.evaluateAsync("navigator.serviceWorker.ready.then(() => true)");
  check(await p.evaluate("return document.querySelector('meta[name=\"school-version\"]').content === '1';"), "the home is v1");
  check(await p.evaluateAsync("caches.keys().then((keys) => keys.includes('openmind-school-v1'))"), "the v1 cache exists");

  await p.goto(LESSON);
  await p.waitFor("return document.body.innerText.includes('Before we start');", "the v1 lesson");
  await p.clickExpr('document.querySelector(\'[data-action="choose"][data-q="start-d1"][data-option="a"]\')', "the v1 answer");
  await p.waitFor("return document.body.innerText.toLowerCase().includes('correct');", "the v1 marked answer");
  const saved = await p.evaluate("return localStorage.getItem('openmind:school:fractions:v1');");
  check(!!saved && saved.includes("start-d1"), "the learner's answer is saved before the update");

  section("v2 downloads in the background");
  root = V2;
  await p.goto(BASE);
  await p.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "the v1 home after the server switch");
  check(await waitForWaiting(p), "the v2 worker is waiting");
  check(await p.evaluate("return document.querySelector('meta[name=\"school-version\"]').content === '1';"), "the open home stays on v1");
  check(await p.evaluateAsync("caches.keys().then((keys) => keys.includes('openmind-school-v3'))"), "the v2 cache was fetched in the background");
  check(await p.evaluateAsync("caches.keys().then((keys) => keys.includes('openmind-school-v1'))"), "the v1 cache is still the active one");

  section("the lesson is not changed mid-lesson");
  await p.goto(LESSON);
  await p.waitFor("return document.body.innerText.includes('Before we start');", "the v1 lesson while v2 waits");
  check(await p.evaluate("return document.querySelector('meta[name=\"school-version\"]').content === '1';"), "the open lesson stays on v1");
  check(await p.evaluate("return (localStorage.getItem('openmind:school:fractions:v1') || '').includes('start-d1');"), "the saved answer is still there while v2 waits");

  section("v2 applies on the next open");
  await close();
  const cold = await launchChrome({ width: 320, height: 900, userDataDir: PROFILE, keepProfile: true });
  const p2 = pageFor(cold.send);
  try {
    await p2.goto(BASE);
    await p2.waitFor("return !!document.querySelector('#lesson-list .lesson-card');", "the v2 home");
    await p2.evaluateAsync("navigator.serviceWorker.ready.then(() => true)");
    check(await p2.evaluate("return document.querySelector('meta[name=\"school-version\"]').content === '2';"), "the next open serves v2");
    check(await p2.evaluateAsync("caches.keys().then((keys) => keys.includes('openmind-school-v3'))"), "the v2 cache is active");
    check(await p2.evaluateAsync("caches.keys().then((keys) => !keys.includes('openmind-school-v1'))"), "the v1 cache was deleted");
    check(await p2.evaluate("return (localStorage.getItem('openmind:school:fractions:v1') || '').includes('start-d1');"), "the saved answer survived the update");
  } finally {
    await cold.close();
  }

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
  await new Promise((resolve) => server.close(resolve));
  fs.rmSync(V1, { recursive: true, force: true });
  fs.rmSync(V2, { recursive: true, force: true });
  fs.rmSync(PROFILE, { recursive: true, force: true });
}
