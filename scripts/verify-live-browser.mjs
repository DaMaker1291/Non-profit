#!/usr/bin/env node
// ── LIVE CLASSROOM, IN REAL BROWSERS ────────────────────────────────────────
//
// The server suite proves the state machine. This walk proves the classroom a
// person uses: a teacher signs in through the form, opens their class, starts a
// room and publishes an activity; two pupils in independent Chrome processes
// receive it WITHOUT a reload; their submissions appear on the teacher's screen;
// pausing and ending reach the pupils; and a third browser signed into the same
// pupil sees the same recorded submission.
//
// It never injects a session or calls the login API on the browser's behalf.
// Run with the dev server on a scratch store, with test content approvals on:
//   OPENMIND_DATA_DIR=/tmp/openmind-live OPENMIND_TEST_CONTENT_APPROVALS=1 npm run dev
//   node scripts/verify-live-browser.mjs
import { finishTeacherIfShown, launchChrome, pageFor } from "./browser.mjs";

const BASE = process.env.LIVE_BASE ?? "http://127.0.0.1:4173";
const ports = [10100, 10200, 10300, 10400].map((n) => n + Math.floor(Math.random() * 80));
let passed = 0, failed = 0;
const check = (cond, msg) => {
  if (cond) { passed++; console.log(`  ✓ ${msg}`); }
  else { failed++; console.error(`  ✗ FAIL: ${msg}`); }
};
const section = (s) => console.log(`\n▸ ${s}`);
const json = (body, cookie = null) => ({
  method: "POST",
  headers: { "Content-Type": "application/json", ...(cookie ? { Cookie: cookie } : {}) },
  body: JSON.stringify(body),
});
const qs = (o) => new URLSearchParams(o).toString();
async function call(path, opts) {
  const r = await fetch(BASE + path, opts);
  const text = await r.text();
  let body = null;
  try { body = text ? JSON.parse(text) : null; } catch { body = { raw: text.slice(0, 300) }; }
  return { status: r.status, body, headers: r.headers };
}
const created = [];
async function account(role, handle) {
  const stamp = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
  const email = `live-${role}-${stamp}@example.test`;
  const password = "live-password-123";
  const r = await call("/api/auth/signup", json({
    email, password, name: handle, role,
    country: "GB", language: "en", subjects: ["maths"],
  }));
  const id = r.body?.profile?.profile?.id;
  const secret = r.body?.secret;
  const cookie = (r.headers.get("set-cookie") ?? "").split(";")[0];
  if (r.status !== 200 || !id || !secret) throw new Error(`signup ${role}: ${r.status} ${JSON.stringify(r.body)}`);
  const a = { email, password, id, secret, cookie, handle };
  created.push(a);
  return a;
}
const patch = (a, body) => call("/api/profile", json({ id: a.id, secret: a.secret, ...body }, a.cookie));
const exactButton = (text) => `[...document.querySelectorAll("main button")].find(b => (b.textContent || "").trim() === ${JSON.stringify(text)})`;
const prefixedButton = (text) => `[...document.querySelectorAll("main button")].find(b => (b.textContent || "").trim().startsWith(${JSON.stringify(text)}))`;
const isLogin = (url) => { try { return new URL(url).pathname === "/api/auth/login"; } catch { return false; } };

async function open() {
  const requests = [];
  const responses = [];
  const exceptions = [];
  const port = ports.pop();
  const chrome = await launchChrome({
    port,
    onEvent: (m) => {
      if (m.method === "Network.requestWillBeSent") requests.push(m.params.request.url);
      if (m.method === "Network.responseReceived" && /\/api\/classroom/.test(m.params.response.url)) {
        responses.push({ url: m.params.response.url, status: m.params.response.status });
      }
      if (m.method === "Runtime.exceptionThrown") {
        exceptions.push(m.params.exceptionDetails?.exception?.description ?? m.params.exceptionDetails?.text ?? "exception");
      }
    },
  });
  return { ...chrome, requests, responses, exceptions, p: pageFor(chrome.send) };
}

async function signIn(p, requests, a) {
  await p.goto(`${BASE}/onboarding?mode=signin`);
  await p.waitFor(`return !!document.querySelector("main input[type=email]");`, "the sign-in form", 25000);
  await p.typeInto(`document.querySelector("main input[type=email]")`, a.email, "the email");
  await p.typeInto(`document.querySelector("main input[type=password]")`, a.password, "the password");
  const before = requests.filter(isLogin).length;
  await p.clickExpr(exactButton("Sign in"), "the Sign in button");
  await p.waitFor(
    `return !document.querySelector("main input[type=email]") && (!!document.querySelector("main input[type=text]") || document.querySelectorAll("main input[type=checkbox]").length > 0 || location.pathname !== "/onboarding");`,
    "the signed-in step",
    30000,
  );
  check(requests.filter(isLogin).length > before, "the normal form sent the login request");
}


async function finishPupil(p) {
  // A COMPLETED PUPIL NO LONGER WALKS THE WIZARD. The fixture below has a
  // complete course, so signing in now decides from the record and lands on
  // Home; waiting for a Next button that never renders was a harness failure,
  // not a product one. The wizard is only walked when the sign-in actually left
  // the learner in it.
  await p.waitFor(
    `return location.pathname !== "/onboarding" || !!${prefixedButton("Next")} || !!${prefixedButton("Start learning")};`,
    "the pupil's landing after sign-in",
    30000,
  );
  if ((await p.evaluate(`return location.pathname`)) !== "/onboarding") return;
  if (await p.evaluate(`return !!${prefixedButton("Next")};`)) {
    await p.clickExpr(prefixedButton("Next"), "the pupil Next button");
    await p.waitFor(`return document.querySelectorAll("main input[type=checkbox]").length > 0;`, "the subjects step", 20000);
  }
  await p.clickExpr(prefixedButton("Start learning"), "the pupil finish button");
  await p.waitFor(`return location.pathname !== "/onboarding";`, "the pupil to leave enrolment", 30000);
}

async function openClass(p, cls) {
  await p.waitFor(`return !!document.querySelector('a.class-card[href="#class-${cls.id}"]');`, "the class card", 25000);
  await p.clickExpr(`document.querySelector('a.class-card[href="#class-${cls.id}"]')`, "the class card");
  await p.waitFor(`return !!document.getElementById("class-${cls.id}");`, "the opened class", 25000);
}

async function openLiveTab(p) {
  await p.clickExpr(`[...document.querySelectorAll("main button")].find(b => (b.textContent || "").trim() === "Live")`, "the Live tab");
  await p.waitFor(`return !!document.querySelector("[data-live-classroom]");`, "the live classroom", 25000);
}

/** The phone check the release checklist asks for: the live surface may wrap,
 *  but it may not make the page wider than the viewport or hide a control
 *  behind a horizontal scroll. */
async function noHorizontalOverflow(p, label) {
  const size = await p.evaluate(`return {
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    bodyWidth: document.body.scrollWidth,
  };`);
  check(size.scrollWidth <= size.innerWidth + 1 && size.bodyWidth <= size.innerWidth + 1,
    `${label} fits the ${size.innerWidth}px viewport without sideways scrolling`, JSON.stringify(size));
}

/** Measure the same screen at each width the release checklist names. A phone
 *  is not a narrow desktop window: the override sets `mobile` below 800 so the
 *  layout is the one a phone actually gets. */
async function atEachWidth(browser, p, label, widths) {
  for (const width of widths) {
    await browser.send("Emulation.setDeviceMetricsOverride", {
      width, height: 900, deviceScaleFactor: 1, mobile: width < 800,
    });
    await new Promise((resolve) => setTimeout(resolve, 250));
    await noHorizontalOverflow(p, `${label} at ${width}px`);
  }
  await browser.send("Emulation.setDeviceMetricsOverride", {
    width: 1280, height: 900, deviceScaleFactor: 1, mobile: false,
  });
  await new Promise((resolve) => setTimeout(resolve, 200));
}

/** One review row, by position. The panel is a list, and the walk marks the
 *  first pupil's answer. */
const reviewRow = (index) => `document.querySelectorAll("[data-live-review-row]")[${index}]`;

try {
  section("A teacher, a class and two pupils, all with real accounts");
  const teacher = await account("teacher", "live_teacher");
  check((await patch(teacher, { onboarded: true, handle: "live_teacher", country: "GB", language: "en" })).status === 200, "teacher profile complete");
  const clsRes = await call("/api/classes", json({
    action: "create", name: "Live Class", subject: "maths", specificationId: "uk-gcse",
    levelId: "foundation", yearGroup: "Year 10",
  }, teacher.cookie));
  const cls = clsRes.body?.cls;
  check(clsRes.status === 200 && !!cls?.joinCode, "the class exists with a join code");
  const pupils = [];
  for (const h of ["live_p1", "live_p2"]) {
    const p = await account("student", h);
    await patch(p, {
      onboarded: true, handle: h, grade: "Year 10", subjects: ["maths"],
      subjectCourses: { maths: { spec: "uk-gcse", specLevel: "foundation" } },
    });
    const join = await call("/api/classes", json({ action: "join", id: p.id, secret: p.secret, joinCode: cls.joinCode, handle: h }, p.cookie));
    check(join.status === 200, `${h} joined the class`);
    pupils.push(p);
  }

  let teacherBrowser = null, aBrowser = null, bBrowser = null, cBrowser = null;
  try {
    section("The teacher signs in and starts a room through the Live tab");
    teacherBrowser = await open();
    const t = teacherBrowser.p;
    await signIn(t, teacherBrowser.requests, teacher);
    await finishTeacherIfShown(t);
    await openClass(t, cls);
    await openLiveTab(t);
    await t.clickExpr(exactButton("Start live class"), "Start live class");
    await t.waitFor(`return (document.body.innerText || "").includes("Publish a reviewed lesson above");`, "the started room", 20000);
    check(true, "the room starts and waits for an activity");
    await noHorizontalOverflow(t, "the teacher's live room");

    section("Two independent pupil browsers open the class before anything is published");
    aBrowser = await open();
    bBrowser = await open();
    const a = aBrowser.p, b = bBrowser.p;
    for (const [name, p] of [["pupil A", a], ["pupil B", b]]) {
      await signIn(p, name === "pupil A" ? aBrowser.requests : bBrowser.requests, pupils[name === "pupil A" ? 0 : 1]);
      await finishPupil(p);
      await p.goto(`${BASE}/classroom`);
      await p.waitFor(`return (document.body.innerText || "").includes("Live Class");`, `${name}'s class`, 25000);
      await p.waitFor(`return !!document.querySelector('[data-live-state="waiting-for-teacher"]') || !!document.querySelector("[data-live-state]");`, `${name}'s live room`, 25000);
      check(await p.evaluate(`return (document.querySelector("[data-live-state]")?.innerText || "").length > 20;`),
        `${name} is told what the room is waiting for`);
    }
    check(aBrowser.port !== bBrowser.port, "the two pupils are separate browser processes");
    check(!(await a.evaluate(`return (document.body.innerText || "").includes("Publish activity");`)), "a pupil has no teacher control");

    // Join before the activity is published, so the next assertion is about the
    // stream carrying a NEW activity, not about a page that was loaded after it.
    for (const [name, p, browser] of [["pupil A", a, aBrowser], ["pupil B", b, bBrowser]]) {
      // Wait for the CONTROL, not for a sentence that can be on screen while the
      // panel is still settling. This was a race in the first walk: it checked a
      // button in the same tick that the loading branch was replaced.
      let present = false;
      try {
        await p.waitFor(`return !!${exactButton("Join this class")};`, `${name}'s join control`, 20000);
        present = true;
      } catch { present = false; }
      check(present, `${name} is offered the join control`);
      if (present) {
        await p.clickExpr(exactButton("Join this class"), "Join this class");
        try {
          await p.waitFor(`return !${exactButton("Join this class")};`, `${name}'s join to take effect`, 15000);
        } catch (e) {
          console.error(`    ${name} classroom responses:`, JSON.stringify(browser.responses));
          console.error(`    ${name} exceptions:`, JSON.stringify(browser.exceptions));
          console.error(`    ${name} panel:`, await p.evaluate(`return (document.querySelector("[data-live-classroom]")?.innerText || "").replace(/\\n+/g, " · ").slice(0, 900);`));
          throw e;
        }
      }
    }
    check(true, "both pupils joined before the activity existed");

    section("The teacher publishes; both pupils receive it without a reload");
    // THE CONTROL, NOT THE CLICK. The Live panel re-renders as pupils join, so
    // the lesson picker can be absent for a tick; picking it without waiting
    // failed the walk on a correct page ("the activity lesson select is not on
    // the page"). Waiting for it keeps the assertion and removes the race.
    await t.waitFor(
      `return !!document.querySelector("[data-live-classroom] select");`,
      "the activity lesson picker",
      25000,
    );
    await t.pickOption(`document.querySelector("[data-live-classroom] select")`, "fractions", "the activity lesson");
    await t.clickExpr(exactButton("Publish activity"), "Publish activity");
    await t.waitFor(`return !!document.querySelector("[data-live-activity]");`, "the teacher's activity", 20000);
    const prompt = await t.evaluate(`return (document.querySelector("[data-live-activity] p")?.innerText || "").trim();`);
    await noHorizontalOverflow(t, "the teacher's published activity");
    check(!!prompt, `the teacher sees the published prompt (${prompt.slice(0, 60)})`);
    for (const [name, p] of [["pupil A", a], ["pupil B", b]]) {
      await p.waitFor(`return (document.body.innerText || "").includes(${JSON.stringify(prompt)});`, `${name}'s streamed activity`, 30000);
      check(true, `${name} received the activity with no navigation`);
    }

    section("Pupils submit through the interface; the teacher sees participation");
    for (const [name, p] of [["pupil A", a], ["pupil B", b]]) {
      const diag = await p.evaluate(`return {
        text: (document.querySelector("[data-live-classroom]")?.innerText || document.body.innerText || "").replace(/\\n+/g, " · ").slice(0, 900),
        buttons: [...document.querySelectorAll("[data-live-classroom] button")].map(x => (x.textContent || "").trim()).slice(0, 12),
        activityButtons: [...document.querySelectorAll("[data-live-activity] button")].map(x => (x.textContent || "").trim()).slice(0, 8),
        choices: document.querySelectorAll("[data-live-activity] button.btn.ghost").length,
      };`);
      console.log(`    ${name} DOM: ${JSON.stringify(diag)}`);
      check(diag.choices > 0, `${name} has answer choices rendered`);
      await p.clickExpr(`document.querySelector("[data-live-activity] button.btn.ghost")`, "a live answer option");
      check(await p.evaluate(`return (document.querySelector("[data-live-state]")?.getAttribute("data-live-state") || "") === "in-progress";`),
        `${name} sees the answer held in progress before sending`);
      await p.clickExpr(exactButton("Send my answer"), "Send my answer");
      await p.waitFor(`return !!document.querySelector("[data-live-receipt]");`, `${name}'s receipt`, 25000);
      check(await p.evaluate(`return (document.querySelector("[data-live-state]")?.getAttribute("data-live-state") || "") === "answer-submitted";`),
        `${name} is told the answer was sent and not yet reviewed`);
    }
    await t.waitFor(`return (document.body.innerText || "").includes("2 submitted");`, "the teacher's live participation count", 30000);
    check(true, "the teacher sees both submissions without reloading");

    section("The teacher marks one answer and returns a note");
    await t.waitFor(`return document.querySelectorAll("[data-live-review-row]").length === 2;`, "the review rows", 25000);
    check(await t.evaluate(`return (document.body.innerText || "").includes("2 submitted answers need your review");`),
      "the teacher is told how much of the room still needs a person");

    const NOTE = "Your choice is right. Now say the reason out loud to your partner.";
    await t.clickExpr(`[...${reviewRow(0)}.querySelectorAll("button")].find(b => (b.textContent || "").trim() === "1 / 1")`, "a full mark");
    await t.typeInto(`${reviewRow(0)}.querySelector("textarea")`, NOTE, "the feedback note");
    await t.clickExpr(`${reviewRow(0)}.querySelector('input[type="checkbox"]')`, "send this feedback now");
    await t.clickExpr(`[...${reviewRow(0)}.querySelectorAll("button")].find(b => (b.textContent || "").trim() === "Save review")`, "Save review");
    await t.waitFor(`return (document.body.innerText || "").includes("1 reviewed by you");`, "the reviewed count", 20000);
    check(true, "the teacher's mark is recorded on the room");

    await a.waitFor(`return !!document.querySelector("[data-live-feedback]");`, "pupil A's returned feedback", 30000);
    check(await a.evaluate(`return (document.querySelector("[data-live-feedback]")?.innerText || "").includes(${JSON.stringify(NOTE)});`),
      "pupil A receives the teacher's own words without a reload");
    check(await a.evaluate(`return (document.querySelector("[data-live-state]")?.getAttribute("data-live-state") || "") === "feedback-available";`),
      "pupil A's state changes to feedback ready");
    check(await a.evaluate(`return (document.body.innerText || "").includes("Marked by your teacher");`),
      "the mark is attributed to the teacher, not the computer");
    check(!(await b.evaluate(`return !!document.querySelector("[data-live-feedback]");`)),
      "pupil B receives no note meant for another pupil");
    check(await b.evaluate(`return (document.querySelector("[data-live-state]")?.getAttribute("data-live-state") || "") === "answer-submitted";`),
      "and pupil B's state still says no person has reviewed it");
    await atEachWidth(aBrowser, a, "the pupil's feedback panel", [320, 375, 430, 768, 1024, 1440]);
    await atEachWidth(teacherBrowser, t, "the teacher's review panel", [768, 1024, 1440]);

    section("Closing submissions keeps the pupils' answers; ending is visible on every screen");
    await t.clickExpr(exactButton("Close submissions"), "Close submissions");
    await t.waitFor(`return !!${exactButton("Reopen submissions")};`, "the reopen control", 20000);
    check(true, "the teacher's control flips to Reopen submissions");
    for (const [name, p] of [["pupil A", a], ["pupil B", b]]) {
      check(await p.evaluate(`return !!document.querySelector("[data-live-receipt]");`),
        `${name} keeps their submitted answer on screen after the close`);
    }
    await t.clickExpr(exactButton("End class"), "End class");
    for (const [name, p] of [["pupil A", a], ["pupil B", b]]) {
      await p.waitFor(`return !!document.querySelector('[data-live-state="session-ended"]');`, `${name}'s ended state`, 25000);
      check(true, `${name} sees the session ended without a reload`);
    }

    section("The teacher refreshes; the room, its marks and its note remain on the server");
    await t.goto(`${BASE}/teacher`);
    await openClass(t, cls);
    await openLiveTab(t);
    await t.waitFor(`return (document.body.innerText || "").includes("Room version");`, "the persisted ended room", 25000);
    check((await t.evaluate(`return (document.body.innerText || "").includes("2 submitted");`)), "the refreshed teacher page still shows two submissions");
    check((await t.evaluate(`return (document.body.innerText || "").includes("1 reviewed by you");`)), "and the reviewed count survives the reload");
    check((await t.evaluate(`return (document.querySelector("[data-live-review-row] textarea")?.value || "").includes("say the reason");`)),
      "and the note the teacher wrote is still in the box");

    section("The same pupil signs in on a third device and sees their own submission");
    cBrowser = await open();
    const c = cBrowser.p;
    // THE PUPIL WHO RECEIVED THE NOTE, not the other one. The point of this
    // check is that the returned feedback is read from the server on a device
    // that never saw the teacher's browser; signing in as pupil B asserted the
    // opposite of what the previous section proved.
    await signIn(c, cBrowser.requests, pupils[0]);
    await finishPupil(c);
    await c.goto(`${BASE}/classroom`);
    await c.waitFor(`return !!document.querySelector('[data-live-state="session-ended"]');`, "the third device's room", 30000);
    check(await c.evaluate(`return !!document.querySelector("[data-live-receipt]");`),
      "the third device sees the same pupil's recorded result");
    check(await c.evaluate(`return (document.querySelector("[data-live-feedback]")?.innerText || "").includes(${JSON.stringify(NOTE)});`),
      "and the returned feedback, from the server rather than this browser");

    console.log(`\n${"─".repeat(58)}`);
    console.log(`LIVE BROWSER: ${passed} passed, ${failed} failed`);
  } finally {
    for (const b of [teacherBrowser, aBrowser, bBrowser, cBrowser]) {
      if (b) await b.close();
    }
  }
} finally {
  for (const a of created) {
    await call(`/api/profile?id=${encodeURIComponent(a.id)}&secret=${encodeURIComponent(a.secret)}&confirm=ERASE`, { method: "DELETE" });
  }
}
process.exit(failed ? 1 : 0);
