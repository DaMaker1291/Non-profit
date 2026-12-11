#!/usr/bin/env node
// ── THE FIRST-CYCLE REHEARSAL, ON THE SELECTED LESSON ───────────────────────
//
// This drives `fractions`, the lesson the first classroom cycle uses, through
// the five routes a teacher would actually meet:
//
//   1. the digital learner lesson;
//   2. the teacher-led presentation, whole class and shared devices;
//   3. the pupil worksheet, the teacher guide and the answer key as PDFs;
//   4. the offline pack, downloaded, restarted and reopened with no network;
//   5. a 320 px phone width for the printed sheet.
//
// It is a software rehearsal, not a classroom. It does not claim a physical
// printer, a projector, a school network, an old Android device or a person
// using a screen reader. Those are recorded as not tested in
// docs/pilot/CLASSROOM_CHECK.md.
//
// It writes no review and no teacher approval. It creates test accounts in the
// scratch store the server was started with.
//
//   OPENMIND_BASE=http://127.0.0.1:4174 node scripts/verify-pilot-classroom.mjs
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { launchChrome, pageFor, setNetworkOffline, sleep } from "./browser.mjs";

const BASE = (process.env.OPENMIND_BASE ?? "http://127.0.0.1:4174").replace(/\/$/, "");
const PRINT_DIR = path.join(tmpdir(), "openmind-pilot-print");
const profileDir = mkdtempSync(path.join(tmpdir(), "openmind-pilot-classroom-"));
const learnerProfileDir = mkdtempSync(path.join(tmpdir(), "openmind-pilot-learner-"));

let passed = 0;
let failed = 0;
const failures = [];
const check = (condition, label) => {
  if (condition) {
    passed += 1;
    console.log(`  ✓ ${label}`);
  } else {
    failed += 1;
    failures.push(label);
    console.error(`  ✗ FAIL: ${label}`);
  }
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
  return { status: response.status, body, cookie: (response.headers.get("set-cookie") ?? "").split(";")[0] };
}
const exactButton = (text) => `[...document.querySelectorAll("button")].find(b => (b.textContent || "").trim() === ${JSON.stringify(text)})`;

async function teacherAccount() {
  const stamp = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const email = `pilot-teacher-${stamp}@example.test`;
  const password = "pilot-teacher-password-123";
  const created = await call("/api/auth/signup", json({
    email, password, name: "Pilot Teacher", role: "teacher", country: "GB", language: "en", subjects: ["maths"],
  }));
  if (created.status !== 200) throw new Error(`teacher signup: ${created.status} ${JSON.stringify(created.body)}`);
  return { email, password };
}

async function learnerAccount() {
  const stamp = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
  const email = `pilot-learner-${stamp}@example.test`;
  const password = "pilot-learner-password-123";
  const created = await call("/api/auth/signup", json({
    email, password, name: "pilot_learner", role: "student", country: "GB", language: "en", subjects: ["maths"],
  }));
  const id = created.body?.profile?.profile?.id;
  const secret = created.body?.secret;
  const cookie = created.cookie;
  if (created.status !== 200 || !id || !secret) throw new Error(`learner signup: ${created.status} ${JSON.stringify(created.body)}`);
  const patched = await call("/api/profile", json({
    id, secret, onboarded: true, handle: "pilot_learner", grade: "Year 10", subjects: ["maths"],
    subjectCourses: { maths: { spec: "uk-gcse", specLevel: "foundation" } },
  }, cookie));
  if (patched.status !== 200) throw new Error(`learner profile: ${patched.status} ${JSON.stringify(patched.body)}`);
  return { email, password, id, secret };
}

async function signIn(p, account) {
  await p.goto(`${BASE}/onboarding?mode=signin`);
  await p.waitFor(`return !!document.querySelector("main input[type=email]");`, "the sign-in form", 25000);
  await p.typeInto(`document.querySelector("main input[type=email]")`, account.email, "the email");
  await p.typeInto(`document.querySelector("main input[type=password]")`, account.password, "the password");
  await p.clickExpr(exactButton("Sign in"), "Sign in");
  await p.waitFor(`return location.pathname !== "/onboarding" || !document.querySelector("main input[type=email]");`, "the signed-in state", 30000);
}

async function width(p, send, width, height = 900) {
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 800 });
}

async function noSideScroll(p, label) {
  await sleep(500);
  const metrics = await p.evaluate(`return { width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth };`);
  check(metrics.scroll <= metrics.width + 1, `${label} does not scroll sideways (${metrics.scroll} <= ${metrics.width})`);
}

async function printPdf(send, route, name) {
  await send("Emulation.setEmulatedMedia", { media: "print" });
  const pdf = await send("Page.printToPDF", {
    printBackground: true,
    preferCSSPageSize: true,
    paperWidth: 8.27,
    paperHeight: 11.69,
    marginTop: 0.35,
    marginBottom: 0.35,
    marginLeft: 0.35,
    marginRight: 0.35,
  });
  const bytes = Buffer.from(pdf.data, "base64");
  mkdirSync(PRINT_DIR, { recursive: true });
  const file = path.join(PRINT_DIR, `${name}.pdf`);
  // Written only to the system temp directory; the path is printed, not added
  // to the repository.
  const fs = await import("node:fs");
  fs.writeFileSync(file, bytes);
  const pages = (bytes.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
  await send("Emulation.setEmulatedMedia", { media: "screen" });
  console.log(`  · ${route} → ${pages} pages, ${bytes.length} bytes`);
  return { pages, bytes: bytes.length, file };
}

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

let teacherBrowser = null;
let learnerBrowser = null;
try {
  const ping = await fetch(`${BASE}/api/health`);
  if (!ping.ok) throw new Error(`health ${ping.status}: ${BASE}`);
  const teacher = await teacherAccount();
  const pupil = await learnerAccount();

  // ── 1. The teacher-led presentation ────────────────────────────────────────
  section("Teacher-led presentation, whole class");
  teacherBrowser = await launchChrome({ port: 10920 + Math.floor(Math.random() * 60), userDataDir: profileDir, keepProfile: true, width: 1280, height: 900 });
  const tb = pageFor(teacherBrowser.send);
  await signIn(tb, teacher);

  section("Review gate on the pilot lesson");
  await tb.goto(`${BASE}/lesson-review/fractions`);
  await tb.waitFor(`return !!document.querySelector("[data-lesson-review-form]");`, "the fractions review form", 30000);
  const reviewText = await tb.evaluate(`return document.querySelector("[data-lesson-review-form]")?.innerText ?? "";`);
  check(/1\.1\.1/.test(reviewText), "the review form shows the current lesson version");
  check(/47e1e12cddd71967/.test(reviewText), "the review form shows the current content hash");
  for (const label of ["Subject accuracy", "Curriculum accuracy", "Teaching quality", "Worked-example quality", "Assessment validity", "Accessibility"]) {
    check(reviewText.includes(label), `the review form shows ${label}`);
  }
  const reviewButton = await tb.evaluate(`const b = [...document.querySelectorAll("[data-lesson-review-form] button")].find((el) => (el.textContent || "").trim() === "Record human review"); return b ? { disabled: b.disabled } : null;`);
  check(Boolean(reviewButton) && reviewButton.disabled === true, "the review cannot be submitted before its checks and notes are complete");

  await tb.goto(`${BASE}/teach/maths/fractions?context=no-student-devices`);
  await tb.waitFor(`return !!document.querySelector(".presenter");`, "the classroom presenter", 30000);
  const kicker = await tb.evaluate(`return document.querySelector(".presenter-kicker")?.textContent?.trim() ?? "";`);
  check(/maths/i.test(kicker) && /fractions/i.test(kicker), `the presenter names the lesson (${kicker})`);
  const contextBar = await tb.evaluate(`return document.querySelector(".presenter-contextbar")?.innerText ?? "";`);
  check(/No pupil devices/i.test(contextBar), "the no-device context is stated");
  const countBefore = await tb.evaluate(`return document.querySelector(".presenter-count")?.textContent?.trim() ?? "";`);
  check(/Slide 1 of/i.test(countBefore), `the presenter starts on slide 1 (${countBefore})`);
  await tb.clickExpr(exactButton("Next"), "Next");
  const countAfter = await tb.evaluate(`return document.querySelector(".presenter-count")?.textContent?.trim() ?? "";`);
  check(/Slide 2 of/i.test(countAfter) && countAfter !== countBefore, "Next moves to the next slide");
  await tb.clickExpr(exactButton("Whole class"), "Whole class");
  await tb.waitFor(`return !!document.querySelector(".presenter-groupbar");`, "group mode", 10000);
  const groupBar = await tb.evaluate(`return document.querySelector(".presenter-groupbar")?.innerText ?? "";`);
  check(/Groups of four to six/i.test(groupBar), "group mode gives the no-device group routine");
  check(await tb.evaluate(`return !!document.querySelector('a[href="/print/maths/fractions"]') && !!document.querySelector('a[href^="/print/maths/fractions/guide"]') && !!document.querySelector('a[href="/print/maths/fractions/key"]');`) === true,
    "the presenter links to the worksheet, guide and key");
  await width(tb, teacherBrowser.send, 1024, 768);
  await noSideScroll(tb, "the 1024 px presentation");

  section("Teacher-led presentation, shared devices");
  const shared = await tb.evaluate(`const s = document.querySelector(".presenter-context-select select"); return s ? [...s.options].map(o => ({ value: o.value, text: o.textContent.trim() })) : [];`);
  check(shared.some((option) => option.value === "shared-devices"), "the presenter offers a shared-devices context");
  await tb.pickOption(
    `document.querySelector(".presenter-context-select select")`,
    "shared-devices",
    "classroom context",
    `new URLSearchParams(location.search).get("context") === "shared-devices"`,
  );
  await tb.waitFor(`return /Shared devices/i.test(document.querySelector(".presenter-contextbar")?.innerText ?? "");`, "the shared-devices context", 20000);
  // The context change is a full navigation, so group mode starts off. Turn it
  // on to show the shared-device group routine, then read the whole body: the
  // context bar and notes sit outside <main>.
  await tb.clickExpr(exactButton("Whole class"), "Whole class for shared devices");
  await tb.waitFor(`return !!document.querySelector(".presenter-groupbar");`, "the shared-device group routine", 10000);
  const sharedText = await tb.evaluate(`return (document.body.innerText || "").replace(/\\n+/g, " · ");`);
  check(/No learner answers are recorded in this mode/i.test(sharedText), "shared devices states that no learner answers are recorded");
  check(/kiosk/i.test(sharedText), "shared devices points at a kiosk session for individual evidence");
  check(/Groups of three or four/i.test(sharedText), "shared devices gives a group routine");
  await width(tb, teacherBrowser.send, 1280, 900);

  // ── 2. The printable route ────────────────────────────────────────────────
  section("Printed worksheet, teacher guide and answer key");
  await tb.goto(`${BASE}/print/maths/fractions`);
  await tb.waitFor(`return !!document.querySelector(".print-sheet");`, "the pupil worksheet", 30000);
  const worksheetText = await tb.evaluate(`return document.querySelector(".print-sheet")?.innerText ?? "";`);
  check(/Fractions/i.test(worksheetText), "the worksheet is the fractions lesson");
  check(!/Model answer/i.test(worksheetText), "the pupil worksheet contains no model answer");
  check(!/Teacher answer/i.test(worksheetText), "the pupil worksheet contains no teacher answer banner");
  const worksheetPdf = await printPdf(teacherBrowser.send, "/print/maths/fractions", "worksheet");

  await tb.goto(`${BASE}/print/maths/fractions/guide`);
  await tb.waitFor(`return !!document.querySelector(".print-sheet");`, "the teacher guide", 30000);
  const guideText = await tb.evaluate(`return document.querySelector(".print-sheet")?.innerText ?? "";`);
  check(/teacher guide|run of show/i.test(guideText), "the teacher guide identifies itself");
  check(!/Model answer/i.test(guideText), "the teacher guide withholds assessment model answers");
  const guidePdf = await printPdf(teacherBrowser.send, "/print/maths/fractions/guide", "guide");

  await tb.goto(`${BASE}/print/maths/fractions/key`);
  await tb.waitFor(`return !!document.querySelector(".print-key");`, "the teacher answer key", 30000);
  const keyText = await tb.evaluate(`return document.querySelector(".print-key")?.innerText ?? "";`);
  check(/Model answer/i.test(keyText), "the teacher key contains the model answers");
  const keyPdf = await printPdf(teacherBrowser.send, "/print/maths/fractions/key", "key");
  check(worksheetPdf.pages > 0 && guidePdf.pages > 0 && keyPdf.pages > 0, "all three print routes produce a PDF");

  section("Print-ready pilot forms");
  await tb.goto(`file://${path.resolve("docs/pilot/forms.html")}`);
  await tb.waitFor(`return !!document.querySelector("h2");`, "the print-ready forms packet", 30000);
  const formsText = await tb.evaluate(`return document.body.innerText || "";`);
  check(/Form A/.test(formsText) && /Form E/.test(formsText) && /Form G/.test(formsText), "the forms packet contains Forms A to G");
  check(/Do not print Form E for pupils/i.test(formsText), "the forms packet keeps the marking guide teacher-only");
  const formsPdf = await printPdf(teacherBrowser.send, "/docs/pilot/forms.html", "forms");
  check(formsPdf.pages >= 7, `the forms packet prints at least one page per form (${formsPdf.pages})`);

  section("The printed worksheet on a 320 px phone");
  await width(tb, teacherBrowser.send, 320, 640);
  await tb.goto(`${BASE}/print/maths/fractions`);
  await tb.waitFor(`return !!document.querySelector(".print-sheet");`, "the worksheet at 320 px", 30000);
  await sleep(500);
  const phone = await tb.evaluate(`return { width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth, sheetScroll: document.querySelector(".print-sheet")?.scrollWidth ?? 0, sheetClient: document.querySelector(".print-sheet")?.clientWidth ?? 0 };`);
  check(phone.scroll <= phone.width + 1, `the worksheet does not widen the document (${phone.scroll} <= ${phone.width})`);
  check(phone.sheetScroll <= phone.sheetClient + 1, `the worksheet does not need a sideways gesture inside the sheet (${phone.sheetScroll} <= ${phone.sheetClient})`);
  await width(tb, teacherBrowser.send, 1280, 900);

  // ── 3. The digital learner lesson ─────────────────────────────────────────
  section("Digital learner lesson");
  learnerBrowser = await launchChrome({ port: 10990 + Math.floor(Math.random() * 60), userDataDir: learnerProfileDir, keepProfile: true, width: 1280, height: 900 });
  const lb = pageFor(learnerBrowser.send);
  await signIn(lb, { email: pupil.email, password: pupil.password });
  await lb.goto(`${BASE}/learn/maths/fractions`);
  await lb.waitFor(`return !!document.querySelector("main h1");`, "the lesson heading", 30000);
  const lessonHeading = await lb.evaluate(`return document.querySelector("main h1")?.textContent?.trim() ?? "";`);
  check(/Fractions/i.test(lessonHeading), `the learner lesson is fractions (${lessonHeading})`);
  const lessonText = await lb.allText();
  check(/denominator|fraction/i.test(lessonText), "the learner lesson contains the teaching text");
  await width(lb, learnerBrowser.send, 375, 812);
  await noSideScroll(lb, "the 375 px lesson");
  await width(lb, learnerBrowser.send, 1280, 900);

  // ── 4. The offline pack ───────────────────────────────────────────────────
  section("Offline pack: download, restart, reopen with no network");
  await lb.goto(`${BASE}/offline/study`);
  await lb.waitFor(`return !!document.querySelector("#offline-concept");`, "the offline picker", 30000);
  await lb.waitFor(`return [...document.querySelectorAll("#offline-concept option")].some(o => o.value === "fractions");`, "the fractions option", 20000);
  await lb.pickOption(`document.querySelector("#offline-concept")`, "fractions", "offline lesson");
  await lb.clickExpr(exactButton("Download lesson"), "Download lesson");
  await lb.waitFor(`return !!document.querySelector("[data-offline-study]");`, "the downloaded fractions lesson", 30000);
  check(await lb.evaluate(`return !!document.querySelector("[data-offline-authored-assessment]");`) === true, "the authored assessment is in the pack");
  const stored = await lb.evaluate(`return JSON.parse(localStorage.getItem(${JSON.stringify(`openmind:offline-pack:${pupil.id}:fractions`)}) || "null");`);
  check(stored?.conceptId === "fractions", "the fractions pack is stored on the device");
  check(stored?.questions?.length === 3, `the pack carries 3 generated questions (got ${stored?.questions?.length})`);
  const assessmentIds = (stored?.assessments ?? []).map((item) => item.id).join(",");
  check(assessmentIds === "a3,a4", `the pack carries only the markable authored items (${assessmentIds})`);
  check(!(stored?.assessments ?? []).some((item) => item.kind === "constructed-response"), "the pack excludes the prose constructed responses");
  check((stored?.plan?.workedExamples ?? []).length >= 2, "the pack carries the authored worked examples");

  check(await waitController(lb, `${BASE}/offline/study?concept=fractions`), "a service worker controls the downloaded lesson");
  await learnerBrowser.close();
  // Reopen the SAME profile, as a pupil returning to the same device. The
  // downloaded pack and its draft must survive the restart; a fresh profile
  // would make this a first download, not a restart.
  learnerBrowser = await launchChrome({ port: 11050 + Math.floor(Math.random() * 60), userDataDir: learnerProfileDir, keepProfile: true, width: 1280, height: 900 });
  const lc = pageFor(learnerBrowser.send);
  await lc.goto(`${BASE}/offline/study?concept=fractions`);
  await lc.waitFor(`return !!document.querySelector("[data-offline-study]");`, "the downloaded lesson after restart", 30000);
  check(await waitController(lc, `${BASE}/offline/study?concept=fractions`), "the service worker still controls the lesson after restart");
  const cut = await offline(learnerBrowser.send, true);
  check(cut.serviceWorkers >= 1, `the service worker's network is cut too (${cut.serviceWorkers} worker target${cut.serviceWorkers === 1 ? "" : "s"})`);
  check(await lc.evaluate(`return navigator.onLine === false;`) === true, "the browser reports offline");
  await lc.goto(`${BASE}/offline/study?concept=fractions`);
  await lc.waitFor(`return !!document.querySelector("[data-offline-study]");`, "the cached lesson with no network", 30000);
  check(await lc.evaluate(`return !!document.querySelector("[data-offline-authored-assessment]");`) === true, "the authored assessment opens with no network");

  const labels = await lc.evaluate(`return JSON.parse(localStorage.getItem(${JSON.stringify(`openmind:offline-pack:${pupil.id}:fractions`)})).assessments.find(a => a.id === "a3").diagram.labels.map(l => l.targetId);`);
  for (let i = 0; i < labels.length; i += 1) {
    await lc.pickOption(`document.querySelectorAll('[data-offline-assessment="a3"] select')[${i}]`, labels[i], `diagram label ${i + 1}`);
  }
  await lc.clickExpr(`document.querySelector('[data-offline-assessment="a3"] [data-offline-assessment-submit="a3"]')`, "the diagram submit");
  await lc.waitFor(`return !!document.querySelector('[data-offline-assessment-result="a3"]');`, "the diagram result", 20000);
  const diagramResult = await lc.evaluate(`return document.querySelector('[data-offline-assessment-result="a3"]')?.innerText ?? "";`);
  check(/4 \/ 4/.test(diagramResult), "the diagram labelling earns 4/4 offline");
  check(/Local only/i.test(diagramResult), "the diagram result is labelled local-only");

  await lc.typeInto(`document.querySelector('[data-offline-short-answer="a4"]')`, "8/12", "the short answer");
  await lc.clickExpr(`document.querySelector('[data-offline-assessment="a4"] [data-offline-assessment-submit="a4"]')`, "the short-answer submit");
  await lc.waitFor(`return !!document.querySelector('[data-offline-assessment-result="a4"]');`, "the short-answer result", 20000);
  const shortResult = await lc.evaluate(`return document.querySelector('[data-offline-assessment-result="a4"]')?.innerText ?? "";`);
  check(/✓ Correct/.test(shortResult), "the short answer is marked correct offline");
  check(/Local only/i.test(shortResult), "the short-answer result is labelled local-only");
  check(await lc.evaluate(`return !!document.querySelector("[data-offline-complete]");`) === false, "two authored items alone do not show completion");

  for (const question of stored.questions) {
    await lc.clickExpr(`document.querySelector('[data-offline-question="${question.id}"] button')`, `a choice for ${question.id}`);
    await lc.waitFor(`return !!document.querySelector('[data-offline-question="${question.id}"] [data-offline-answer-status]');`, `the result for ${question.id}`, 20000);
  }
  await lc.waitFor(`return !!document.querySelector("[data-offline-complete]");`, "the completion panel", 20000);
  const completion = await lc.evaluate(`return document.querySelector("[data-offline-complete]")?.innerText ?? "";`);
  check(/Lesson complete/i.test(completion), "the completion panel appears after every activity is answered");
  check(/of 5/i.test(completion) && /activities/i.test(completion), `the completion panel counts all 5 activities (${completion.split("\n")[0]})`);
  check(/saved on this device|will sync/i.test(completion), "the completion panel states the local-only or pending sync state");
  check(await lc.evaluate(`return !!document.querySelector("[data-offline-complete] a[href='#offline-assessment']");`) === true, "the completion panel links back to the marked work");

  await offline(learnerBrowser.send, false).catch(() => { /* browser may be closing */ });
} catch (error) {
  failed += 1;
  failures.push(error.message);
  console.error(`\n✗ The rehearsal stopped: ${error.message}`);
} finally {
  try { if (teacherBrowser) await teacherBrowser.close(); } catch { /* already gone */ }
  try { if (learnerBrowser) await learnerBrowser.close(); } catch { /* already gone */ }
  try { rmSync(profileDir, { recursive: true, force: true }); } catch { /* best effort */ }
  try { rmSync(learnerProfileDir, { recursive: true, force: true }); } catch { /* best effort */ }
}

console.log(`\nPilot classroom rehearsal: ${passed} passed, ${failed} failed.`);
if (failed) {
  for (const failure of failures) console.error(`  ✗ ${failure}`);
  process.exit(1);
}
