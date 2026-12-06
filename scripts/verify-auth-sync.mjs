#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// CLASSROOM PLATFORM 1.1 — authentication and cross-device evidence.
//
// The previous classroom proof opened the teacher console with a profile id
// written into localStorage, and the cross-device claim was an API protocol test.
// Neither proves the two things this milestone is about:
//
//   · a teacher or pupil can sign in through the interface a person uses; and
//   · two independent browsers, signed into the SAME account, see work recorded
//     on the other one.
//
// This walk uses two Chrome processes with separate temporary user-data
// directories. A tab is not a device: tabs share storage, so a test that opens
// two of them can pass while the server is storing nothing. Here each browser
// has its own cookie jar and its own localStorage, and the only shared state is
// the learner's server record.
//
// It also asserts the server's ledger directly, because a page that renders a
// number it did not record is exactly the failure a UI-only test cannot see.
//
// THE RETURNING LEARNER HAS TWO CASES, AND THIS WALK KEEPS THEM APART. CASE A
// is an account whose setup genuinely did not finish: signing in must resume at
// the step that is missing, must not be asked for answers the record already
// holds, and must not land on Home as though the record were complete. CASE B
// is a learner whose account, enrolment, subjects and course are all complete
// and who already has evidence: signing in must land on Home directly, with the
// evidence still readable. The earlier version of this walk expected CASE B to
// walk the subjects screen; changing that expectation would have written the
// defect down as the contract.
//
// Run with the dev server up, on a scratch store:
//   OPENMIND_DATA_DIR=/tmp/openmind-auth-sync npm run dev
//   npm run verify:auth-sync
// Optional env: AUTH_SYNC_BASE (default http://127.0.0.1:4173), CHROME_BIN.
// ─────────────────────────────────────────────────────────────────────────────
import { launchChrome, pageFor } from "./browser.mjs";

const BASE = process.env.AUTH_SYNC_BASE ?? "http://127.0.0.1:4173";
// ── THIS WALK WRITES LEARNER RECORDS, SO IT MAY NOT RUN ON PRODUCTION ─────
// It creates accounts, marks answers and erases its fixtures at the end. That
// is safe in a scratch store and is exactly what must never touch a real one,
// so the target is refused unless it is loopback. A mis-set AUTH_SYNC_BASE
// fails here rather than creating a learner in the live store.
{
  let host = "";
  try { host = new URL(BASE).hostname; } catch { /* refused below */ }
  if (!/^(127\.0\.0\.1|localhost|\[::1\])$/.test(host)) {
    console.error(`Refusing to run against ${BASE}: this walk writes accounts and evidence, so it must target a scratch store on loopback.`);
    process.exit(2);
  }
}
const PORT_TEACHER = 9250 + Math.floor(Math.random() * 120);
const PORT_A = 9600 + Math.floor(Math.random() * 180);
const PORT_B = 9800 + Math.floor(Math.random() * 180);

let passed = 0;
let failed = 0;
const check = (cond, msg) => {
  if (cond) { passed++; console.log(`  ✓ ${msg}`); }
  else { failed++; console.error(`  ✗ FAIL: ${msg}`); }
};
const section = (name) => console.log(`\n▸ ${name}`);

async function call(path, opts) {
  const res = await fetch(BASE + path, opts);
  const text = await res.text();
  let body = null;
  try { body = text ? JSON.parse(text) : null; } catch { body = { raw: text.slice(0, 300) }; }
  return { status: res.status, body, headers: res.headers };
}
const json = (body, headers = {}) => ({
  method: "POST",
  headers: { "Content-Type": "application/json", ...headers },
  body: JSON.stringify(body),
});
const query = (params) => {
  const qs = new URLSearchParams(params).toString();
  return qs ? `?${qs}` : "";
};

const ACCOUNTS = new Map();
const created = [];

async function createAccount(role, handle) {
  const stamp = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
  const email = `authsync-${role}-${stamp}@example.test`;
  const password = "authsync-password-123";
  const r = await call("/api/auth/signup", json({
    email, password, name: handle, role,
    country: "GB", language: "en", subjects: ["maths"],
  }));
  const state = r.body?.profile?.profile;
  const id = state?.id;
  const secret = r.body?.secret;
  const cookie = (r.headers.get("set-cookie") ?? "").split(";")[0];
  if (r.status !== 200 || !id || !secret) {
    throw new Error(`could not create ${role} account: HTTP ${r.status} ${String(r.body?.error ?? "")}`);
  }
  const account = { id, secret, cookie, email, password, role };
  ACCOUNTS.set(id, account);
  created.push(account);
  return account;
}
const authed = (account, path, extra = {}) =>
  call(`${path}${query({ id: account.id, secret: account.secret, ...extra })}`, {
    headers: account.cookie ? { Cookie: account.cookie } : {},
  });
/** The class LISTING answers `me`, not `id` — `id` on this route names a CLASS.
 *  Sending the learner id as `id` asks for a class whose id is the learner's. */
const classList = (account) =>
  call(`/api/classes${query({ me: account.id, secret: account.secret })}`, {
    headers: account.cookie ? { Cookie: account.cookie } : {},
  });
const profilePatch = (account, body) =>
  call("/api/profile", json({ id: account.id, secret: account.secret, ...body }, account.cookie ? { Cookie: account.cookie } : {}));
const ledger = async (account) => {
  const r = await authed(account, "/api/evidence");
  return Array.isArray(r.body?.events) ? r.body.events : [];
};

/** THE STATE A SIGNED-IN SESSION LEAVES THE PAGE IN — one predicate, because a
 *  learner and a pupil reach this code by different routes and the two copies
 *  are how a walk comes to accept a page the other one refuses. */
const signedInLanding = () =>
  `return !document.querySelector("main input[type=email]") && (` +
  `!!document.querySelector("main input[type=text]") || ` +
  `document.querySelectorAll("main input[type=checkbox]").length > 0 || ` +
  `location.pathname !== "/onboarding"` +
  `);`;

const isLogin = (url) => {
  try { return new URL(url).pathname === "/api/auth/login"; } catch { return false; }
};
const button = (predicate) => `[...document.querySelectorAll("main button")].find(b => ${predicate})`;
const exactButton = (text) => button(`(b.textContent || "").trim() === ${JSON.stringify(text)}`);
const prefixedButton = (prefix) => button(`(b.textContent || "").trim().startsWith(${JSON.stringify(prefix)})`);

async function open(port) {
  const requests = [];
  const chrome = await launchChrome({
    port,
    onEvent: (m) => {
      if (m.method === "Network.requestWillBeSent") requests.push(m.params.request.url);
    },
  });
  return { ...chrome, requests, p: pageFor(chrome.send) };
}

async function signIn(p, requests, account, role = "") {
  const qs = role ? `?role=${role}&mode=signin` : "?mode=signin";
  await p.goto(`${BASE}/onboarding${qs}`);
  await p.waitFor(`return !!document.querySelector("main input[type=email]");`, "the sign-in form", 25000);
  await p.typeInto(`document.querySelector("main input[type=email]")`, account.email, "the email address");
  await p.typeInto(`document.querySelector("main input[type=password]")`, account.password, "the password");
  const before = requests.filter(isLogin).length;
  await p.clickExpr(exactButton("Sign in"), "the Sign in button");
  // A RETURNING LEARNER MAY ALREADY HAVE A PROFILE. Sign-in then resumes at
  // the form's remaining step (subjects), while a teacher or a new learner sees
  // the name step. Either way the credentials form must be gone — that is the
  // sign-in succeeding — and the login request below is the stronger proof.
  await p.waitFor(signedInLanding(), "the signed-in step after a successful sign-in", 30000);
  const after = requests.filter(isLogin).length;
  check(after > before, "the normal sign-in interface submitted /api/auth/login");
  check(after - before === 1, "one press produced one login request");
}

async function finishTeacher(p) {
  // THE LANDING IS A RENDER, NOT A URL. The sign-in wait above is allowed to
  // resolve the moment the pathname leaves /onboarding, and this helper used to
  // read the display-name input in that gap: it found nothing, tried to type
  // into nothing, and failed with "nothing clickable for the teacher display
  // name" while the console was already arriving. The fixture teacher is
  // onboarded, so the console is the expected landing; only a genuinely new
  // teacher sees the name/Teacher step.
  await p.waitFor(
    `return location.pathname === "/teacher" || !!document.querySelector("main input[type=text]") || !!${prefixedButton("Teacher")};`,
    "the teacher's landing step",
    30000,
  );
  if ((await p.evaluate(`return location.pathname`)) !== "/teacher") {
    const name = await p.valueOf(`document.querySelector("main input[type=text]")`);
    if (!name) {
      await p.waitFor(`return !!document.querySelector("main input[type=text]");`, "the teacher display name field", 15000);
      await p.typeInto(`document.querySelector("main input[type=text]")`, "authsync_teacher", "the teacher display name");
    }
    await p.clickExpr(prefixedButton("Teacher"), "the teacher finish button");
  }
  await p.waitFor(`return location.pathname === "/teacher";`, "the teacher console", 30000);
  check(true, "the teacher reached the class console through the interface");
}

/** CASE B — a learner whose setup is complete lands on Home, not in the wizard.
 *  The wait is on the URL because the newer wizard holds a skeleton until the
 *  resume decision has been made; a wizard control can no longer flash first. */
async function landOnDashboard(p, who) {
  // THE URL IS NOT THE LANDING. The wizard holds a skeleton until the resume
  // decision is made, so a pathname can change a beat before anything renders;
  // waiting for the heading is what makes "they reached Home" mean a page.
  await p.waitFor(
    `return location.pathname === "/dashboard" && !!document.querySelector("main h1");`,
    `${who} to land on Home after signing in`,
    30000,
  );
  const view = await p.evaluate(`return {
    path: location.pathname,
    email: !!document.querySelector("main input[type=email]"),
    wizard: !!document.querySelector(".wizard-progress"),
    boxes: document.querySelectorAll("main input[type=checkbox]").length,
    heading: (document.querySelector("main h1")?.innerText || "").trim(),
    text: (document.querySelector("main")?.innerText || "").trim().length,
  };`);
  check(view.email === false, `${who} is not asked for credentials twice`);
  check(view.wizard === false && view.boxes === 0,
    `${who} is NOT put through onboarding again (no wizard, no subject checklist)`);
  // A REAL PAGE, not merely an <h1> (which the wait above already required):
  // a shell with a heading and nothing in it would satisfy the URL and nothing
  // else. The heading is printed as the trace.
  check(view.text > 40, `${who} reaches a rendered Home ("${view.heading.slice(0, 60)}", ${view.text} chars)`);
}

/** The course screen is where an enrolled learner with no qualification belongs. */
async function landOnCourse(p, who) {
  await p.waitFor(
    `return location.pathname === "/curriculum" && !!document.querySelector("main h1");`,
    `${who} to land on the course screen`,
    30000,
  );
  // THE COURSE SCREEN'S OWN SUBJECT EDITOR, not merely "a page". Changing what
  // they study is an explicit Save on that screen, which is what makes "a
  // completed learner can change subjects without replaying the wizard" true. A
  // `.wizard-progress` cannot exist on this route, so asserting its absence
  // proved nothing.
  const view = await p.evaluate(`return {
    editor: !!document.querySelector("#subjects"),
    heading: (document.querySelector("main h1")?.innerText || "").trim(),
  };`);
  check(view.editor, `${who} lands on the course screen with its explicit subject editor ("${view.heading.slice(0, 60)}")`);
}

/** CASE A — walk only the step the record still owes. */
async function finishUnfinishedSetup(p) {
  const next = prefixedButton("Next");
  await p.waitFor(
    `return location.pathname === "/onboarding" && (!!${next} || !!${prefixedButton("Start learning")});`,
    "the unfinished learner's remaining step",
    30000,
  );
  if (await p.evaluate(`return !!${next};`)) {
    await p.clickExpr(next, "the Next button on the remaining step");
    await p.waitFor(`return document.querySelectorAll("main input[type=checkbox]").length > 0;`, "the subjects step", 15000);
  }
  await p.clickExpr(prefixedButton("Start learning"), "the finish button on the remaining step");
}

async function joinThroughAccount(p, code, className) {
  await p.goto(`${BASE}/account`);
  await p.waitFor(`return !!document.querySelector("input[placeholder=ABC123]");`, "the class-code field", 25000);
  await p.typeInto(`document.querySelector("input[placeholder=ABC123]")`, code, "the class code");
  await p.clickExpr(
    `document.querySelector("input[placeholder=ABC123]").parentElement.querySelector("button")`,
    "the join-class button",
  );
  await p.waitFor(
    `return (document.body.innerText || "").includes(${JSON.stringify(className)});`,
    "the class to appear in the account's class list",
    25000,
  );
  check(true, `the pupil joined ${className} through the account interface`);
}

async function answerOne(p, concept, label) {
  await p.goto(`${BASE}/learn/maths/${concept}`);
  await p.waitFor(`return !!document.querySelector("main h1");`, `the ${concept} lesson`, 25000);
  const turn = button(`/Now your turn/.test(b.textContent || "")`);
  if (await p.evaluate(`return !!${turn};`)) {
    await p.clickExpr(turn, `the practice door on ${concept}`);
  }
  // FOUR ANSWER KINDS, NOT TWO. `fractions` can serve a fraction response, and
  // waiting only for `.choices` or a numeric box made a correctly rendered
  // numerator/denominator item look like a practice stage that never loaded.
  await p.waitFor(
    `return document.querySelectorAll("main .choices button").length > 0 || !!document.querySelector("main .numeric-input") || !!document.querySelector("main .fraction-input") || !!document.querySelector("main .pair-input");`,
    `a practice item on ${concept}`,
    30000,
  );
  const item = await p.evaluate(`return {
    prompt: (document.querySelector("main .qprompt")?.innerText || "").trim().slice(0, 140),
    choices: document.querySelectorAll("main .choices button").length,
    numeric: !!document.querySelector("main .numeric-input"),
    fraction: !!document.querySelector("main .fraction-input"),
    pair: !!document.querySelector("main .pair-input"),
  };`);
  check(item.prompt.length > 0, `${label} was served a real question ("${item.prompt.slice(0, 80)}")`);
  if (item.fraction) {
    const fields = `[...document.querySelectorAll("main .fraction-input")]`;
    await p.typeInto(`${fields}[0]`, "1", "the numerator");
    await p.typeInto(`${fields}[1]`, "2", "the denominator");
    await p.clickExpr(button(`/Check/.test(b.textContent || "")`), "the Check button");
  } else if (item.pair) {
    const fields = `[...document.querySelectorAll("main .pair-input")]`;
    await p.typeInto(`${fields}[0]`, "0", "the x coordinate");
    await p.typeInto(`${fields}[1]`, "0", "the y coordinate");
    await p.clickExpr(button(`/Check/.test(b.textContent || "")`), "the Check button");
  } else if (item.numeric) {
    await p.typeInto(`document.querySelector("main .numeric-input")`, "0", "the numeric answer box");
    await p.clickExpr(button(`/Check/.test(b.textContent || "")`), "the Check button");
  } else {
    await p.clickExpr(`document.querySelector("main .choices button")`, `the first choice on ${concept}`);
  }
  await p.waitFor(`return !!document.querySelector("main .feedback");`, `the grade on ${concept}`, 25000);
  const verdict = await p.evaluate(`return (document.querySelector("main .feedback")?.innerText || "").trim().replace(/\\n+/g, " · ").slice(0, 100);`);
  check(verdict.length > 0, `${label} received a server-marked verdict (${verdict})`);
  return item;
}

async function main() {
  try {
    const ping = await fetch(BASE, { method: "GET" });
    if (!ping.ok) throw new Error(String(ping.status));
  } catch {
    console.error(`The app is not answering at ${BASE}. Start it with a scratch store first.`);
    process.exit(2);
  }

  // ── FIXTURE: a teacher, a class, and a pupil whose course is complete ─────
  section("A real teacher, class and pupil fixture");
  const teacher = await createAccount("teacher", "authsync_teacher");
  const teacherReady = await profilePatch(teacher, {
    handle: "authsync_teacher", country: "GB", language: "en", onboarded: true,
  });
  check(teacherReady.status === 200, "the teacher profile is complete");
  const clsRes = await call("/api/classes", json({
    id: teacher.id, action: "create", name: "Auth Sync Class", subject: "maths", specificationId: "uk-gcse",
    levelId: "foundation", yearGroup: "Year 10",
  }, { Cookie: teacher.cookie }));
  const cls = clsRes.body?.cls;
  check(clsRes.status === 200 && !!cls?.joinCode, `the teacher owns a class with a join code (${cls?.joinCode ?? clsRes.status})`);
  const pupil = await createAccount("student", "authsync_pupil");
  const pupilReady = await profilePatch(pupil, {
    handle: "authsync_pupil", country: "GB", language: "en", grade: "Year 10",
    subjects: ["maths"], onboarded: true,
    subjectCourses: { maths: { spec: "uk-gcse", specLevel: "foundation" } },
  });
  const gaps = pupilReady.body?.courseGaps ?? [];
  check(pupilReady.status === 200 && gaps.length === 0, `the pupil has a complete GCSE course (${JSON.stringify(gaps)})`);

  let teacherBrowser = null;
  let one = null;
  let two = null;
  let resumeBrowser = null;
  let repeatBrowser = null;
  try {
    // ── THE TEACHER, IN THEIR OWN INDEPENDENT BROWSER ────────────────────────
    // This is deliberately not one of the two pupil devices below: the claim
    // under test is that TWO separate pupil browsers share ONE learner record.
    // Mixing a teacher session into that pair would make the second "device" a
    // different person.
    section("The teacher signs in through the normal form");
    teacherBrowser = await open(PORT_TEACHER);
    await signIn(teacherBrowser.p, teacherBrowser.requests, teacher, "teacher");
    await finishTeacher(teacherBrowser.p);
    await teacherBrowser.p.waitFor(`return (document.body.innerText || "").includes("Auth Sync Class");`, "the teacher's class", 25000);
    check(true, "the teacher's own class is visible in the console");
    await teacherBrowser.p.goto(`${BASE}/teacher`);
    await teacherBrowser.p.waitFor(`return (document.body.innerText || "").includes("Auth Sync Class");`, "the class after a refresh", 25000);
    check(true, "the teacher console survives a refresh with the same server session");
    await teacherBrowser.close();
    teacherBrowser = null;

    // ── DEVICE A: THE FIRST PUPIL BROWSER ───────────────────────────────────
    section("Device A signs the pupil in through the normal form");
    one = await open(PORT_A);
    const a = one.p;
    await signIn(a, one.requests, pupil);
    await landOnDashboard(a, "device A");
    // EVIDENCE EXISTS BEFORE THE SECOND DEVICE EVER SIGNS IN. That is what makes
    // the next assertion about preservation rather than about creation.
    const before = (await ledger(pupil)).length;
    await answerOne(a, "coordinates", "device A");
    const afterA = await ledger(pupil);
    check(afterA.length === before + 1,
      `device A recorded an answer before the second device signed in (${before} → ${afterA.length})`);

    // ── DEVICE B: THE SECOND PUPIL BROWSER, INCLUDING A REAL REFUSAL ────────
    section("Device B signs the same pupil in, after a real bad-password refusal");
    two = await open(PORT_B);
    const b = two.p;
    await b.goto(`${BASE}/onboarding?mode=signin`);
    await b.waitFor(`return !!document.querySelector("main input[type=email]");`, "the pupil sign-in form", 25000);
    await b.typeInto(`document.querySelector("main input[type=email]")`, pupil.email, "the pupil email");
    await b.typeInto(`document.querySelector("main input[type=password]")`, "not-the-right-password", "a wrong password");
    const badBefore = two.requests.filter(isLogin).length;
    await b.clickExpr(exactButton("Sign in"), "the Sign in button with a wrong password");
    await b.waitFor(
      `return !!document.querySelector("main input[type=email]") && /wrong|incorrect|not correct|match|invalid|not recognised/i.test(document.body.innerText || "");`,
      "the server's refusal to be shown",
      25000,
    );
    check(two.requests.filter(isLogin).length > badBefore, "the wrong password still reached the login endpoint");
    check(true, "the form stays open and explains the refusal instead of opening a console");
    // A refusal must not leave the form unusable. Re-enter BOTH fields: the
    // learner is standing at the same form, and the test must not assume the
    // refusal preserved anything it did not promise to preserve.
    await b.typeInto(`document.querySelector("main input[type=email]")`, pupil.email, "the pupil email after the refusal");
    await b.typeInto(`document.querySelector("main input[type=password]")`, pupil.password, "the correct password");
    await b.clickExpr(exactButton("Sign in"), "the Sign in button with the correct password");
    try {
      await b.waitFor(signedInLanding(), "the signed-in pupil step after sign-in", 30000);
    } catch (e) {
      const diag = await b.evaluate(`return {
        url: location.href,
        text: (document.body.innerText || "").slice(0, 1200),
        email: document.querySelector("main input[type=email]")?.value ?? null,
        passwordLength: document.querySelector("main input[type=password]")?.value?.length ?? null,
        signInDisabled: [...document.querySelectorAll("main button")].find(x => (x.textContent || "").trim() === "Sign in")?.disabled ?? null,
        alerts: [...document.querySelectorAll("[role=alert], .note, .small")].map(x => (x.textContent || "").trim()).filter(Boolean).slice(0, 12),
      };`);
      console.error("\n  Device B after the correct password:\n", JSON.stringify(diag, null, 2));
      console.error("  login requests:", two.requests.filter(isLogin).length, "before:", badBefore);
      throw e;
    }
    check(two.requests.filter(isLogin).length > badBefore, "the successful sign-in used the normal login request");
    await landOnDashboard(b, "device B");

    // Two independent processes, each with its own cookie jar and localStorage.
    const ids = await Promise.all([
      a.evaluate(`return localStorage.getItem("openmind:profileId");`),
      b.evaluate(`return localStorage.getItem("openmind:profileId");`),
    ]);
    check(ids[0] === pupil.id && ids[1] === pupil.id, "both browsers hold the SAME learner account, independently");
    check(one.port !== two.port, `the browsers are separate processes on separate CDP ports (${one.port} / ${two.port})`);

    // ── CLASS MEMBERSHIP, JOINED THROUGH THE UI, READ FROM THE OTHER DEVICE ──
    section("A class joined on one device is the learner's class on the other");
    await joinThroughAccount(b, cls.joinCode, "Auth Sync Class");
    const bClass = await b.evaluate(`return (document.body.innerText || "").includes("Auth Sync Class");`);
    check(bClass, "the joining device shows the class");
    await a.goto(`${BASE}/account`);
    await a.waitFor(`return (document.body.innerText || "").includes("Auth Sync Class");`, "the class on device A", 25000);
    check(true, "device A reads the membership B created, without a reload of the server");
    const pupilClasses = await classList(pupil);
    check(
      pupilClasses.status === 200 && (pupilClasses.body?.classes ?? []).some((c) => c.id === cls.id),
      `the server records exactly the pupil's membership (HTTP ${pupilClasses.status})`,
    );

    // ── TWO-WAY EVIDENCE: B READS WHAT A RECORDED, THEN B ANSWERS, A SEES ───
    section("Device B reads the evidence recorded before it signed in");
    check((await ledger(pupil)).length === afterA.length,
      `the cross-device sign-in did not add, move or drop a ledger event (${afterA.length})`);
    await b.goto(`${BASE}/progress`);
    // The page's headline stat is derived from the learner record; the old
    // public `/api/profile` shape no longer carries the answer timeline, so a
    // selector for that list would be testing a removed surface. Assert the
    // recorded count AND the concept the answer was on.
    await b.waitFor(
      `return document.querySelectorAll(".stat")[0]?.textContent?.trim() === "1" && /coordinates/i.test(document.body.innerText || "");`,
      "device B's recorded evidence",
      25000,
    );
    const bStat = await b.evaluate(`return document.querySelectorAll(".stat")[0]?.textContent?.trim() ?? null;`);
    check(bStat === "1", `device B sees the answer recorded on device A (${bStat} answer)`);

    section("Device B answers; Device A revalidates and sees both");
    await answerOne(b, "fractions", "device B");
    const afterB = await ledger(pupil);
    check(afterB.length === afterA.length + 1, `the second answer is on the same server ledger (${afterA.length} → ${afterB.length})`);
    await a.goto(`${BASE}/progress`);
    await a.waitFor(
      `return document.querySelectorAll(".stat")[0]?.textContent?.trim() === "2" && /fractions/i.test(document.body.innerText || "");`,
      "device A's refreshed evidence",
      25000,
    );
    const aStat = await a.evaluate(`return document.querySelectorAll(".stat")[0]?.textContent?.trim() ?? null;`);
    check(aStat === "2", `device A sees the answer recorded on device B (${aStat} answers)`);

    // The server — not the browser — is authoritative: a fresh browser with the
    // same account reads the same two events from an empty local storage.
    section("A third, empty browser profile reads the same account record");
    const three = await open(9600 + Math.floor(Math.random() * 1000));
    try {
      await signIn(three.p, three.requests, pupil);
      await landOnDashboard(three.p, "the third browser");
      const thirdLedger = await ledger(pupil);
      check(thirdLedger.length === afterB.length, `the server record is the source, not the first browser's storage (${thirdLedger.length})`);
    } finally {
      await three.close();
    }

    // Duplicate join is idempotent at the class door.
    const again = await call("/api/classes", json({
      id: pupil.id, secret: pupil.secret, action: "join", joinCode: cls.joinCode, handle: "authsync_pupil",
    }, { Cookie: pupil.cookie }));
    check(again.status === 200, "joining the same class again is accepted idempotently");
    const afterJoin = await classList(pupil);
    const rows = (afterJoin.body?.classes ?? []).filter((c) => c.id === cls.id);
    check(rows.length === 1, `and the learner still has exactly one membership row (${rows.length})`);

    // ── CASE A: AN UNFINISHED LEARNER RESUMES WHERE THEY STOPPED ────────────
    // The fixture is an account whose sign-up closed before enrolment finished:
    // its record already carries the name and subject, so the one thing missing
    // is the completion the last step writes. Signing in must show THAT step —
    // not step 1, and not Home.
    section("CASE A — an unfinished learner resumes at the step they still owe");
    const unfinished = await createAccount("student", "authsync_unfinished");
    // A SUBJECT THE WIZARD'S OWN DEFAULT IS NOT. Signup seeds ["maths"], which
    // is the form's untouched default too — a resume that ignored the record
    // would then look identical to one that read it. Physics separates the two,
    // so the tick asserted below is evidence the stored answer was READ.
    const seeded = await profilePatch(unfinished, { subjects: ["physics"] });
    check(seeded.status === 200, "the CASE A fixture carries a subject of its own (physics)");
    const firstState = await authed(unfinished, "/api/profile");
    check(typeof firstState.body?.profile?.onboardedAt !== "number",
      "the CASE A fixture genuinely has unfinished onboarding");

    resumeBrowser = await open(10000 + Math.floor(Math.random() * 400));
    const r = resumeBrowser.p;
    await signIn(r, resumeBrowser.requests, unfinished);
    // THE OWED STEP ITSELF, not merely "something signed-in". A page that
    // painted the name screen first and the subjects screen a beat later would
    // satisfy a generic wait and then fail three assertions with the wrong
    // reason; waiting for the step makes a wrong placement say so.
    await r.waitFor(
      `return location.pathname === "/onboarding" && document.querySelectorAll("main input[type=checkbox]").length > 0;`,
      "the unfinished learner to be placed on the subjects step they owe",
      30000,
    );
    check(await r.evaluate(`return location.pathname === "/onboarding";`),
      "signing in keeps an unfinished learner IN setup instead of sending them Home");
    const resumeView = await r.evaluate(`return {
      email: !!document.querySelector("main input[type=email]"),
      text: !!document.querySelector("main input[type=text]"),
      boxes: document.querySelectorAll("main input[type=checkbox]").length,
      ticked: [...document.querySelectorAll("main input[type=checkbox]")].filter(b => b.checked).length,
      tickedLabels: [...document.querySelectorAll("main .checks label")]
        .filter(l => l.querySelector("input")?.checked)
        .map(l => (l.textContent || "").trim()),
      start: !![...document.querySelectorAll("main button")].find(b => (b.textContent || "").trim().startsWith("Start learning")),
    };`);
    check(resumeView.email === false, "the credentials step is not shown again — one sign-in, not two");
    check(resumeView.text === false, "the name step is not re-asked: the record already carries the name");
    // `start` is the LAST step's own control; the earlier step offers Next. The
    // checkbox count is already guaranteed by the wait above.
    check(resumeView.start,
      "it resumes on the LAST step, whose button finishes setup (Start learning)");
    check(resumeView.ticked === 1, "the subject already chosen is ticked, so resuming does not reset their answer");
    check(resumeView.tickedLabels.length === 1 && /physics/i.test(resumeView.tickedLabels[0]),
      `the ticked subject is the one the record holds (${resumeView.tickedLabels.join(", ") || "none"})`);

    // SIGNING OUT ON THIS PAGE IS A NEW SIGN-IN. The wizard's own Sign out keeps
    // the page mounted; a remembered first exchange used to make the next Sign in
    // press report success with NO request, and the wizard then walked on with no
    // session, saving against a different record. Measured before the fix: 0 new
    // login requests; after it: a real one.
    const signOutHere = exactButton("Sign out");
    check(await r.evaluate(`return !!${signOutHere};`), "the resumed wizard offers its own Sign out");
    await r.clickExpr(signOutHere, "the wizard's Sign out");
    await r.waitFor(`return !!document.querySelector("main input[type=email]");`, "the form after signing out in place", 25000);
    const loginsBeforeRejoin = resumeBrowser.requests.filter(isLogin).length;
    await r.typeInto(`document.querySelector("main input[type=email]")`, unfinished.email, "the email after signing out");
    await r.typeInto(`document.querySelector("main input[type=password]")`, unfinished.password, "the password after signing out");
    await r.clickExpr(exactButton("Sign in"), "Sign in after signing out in place");
    await r.waitFor(`return location.pathname === "/onboarding" && document.querySelectorAll("main input[type=checkbox]").length > 0;`, "the subjects step after signing back in", 30000);
    check(resumeBrowser.requests.filter(isLogin).length > loginsBeforeRejoin,
      "signing out and back in on the same page really authenticates again (a new login request)");

    await finishUnfinishedSetup(r);
    await r.waitFor(`return location.pathname !== "/onboarding";`, "the unfinished learner to leave setup", 30000);
    check(true, "the remaining step finishes through the normal interface");
    await landOnCourse(r, "the just-enrolled learner");
    const firstDone = await authed(unfinished, "/api/profile");
    check(typeof firstDone.body?.profile?.onboardedAt === "number",
      "the server now records the enrolment as finished");
    // RESUMING MUST NOT REWRITE THE ANSWER. The form's own default is maths, so
    // a plain finish over an unread record would quietly enrol this learner in
    // a subject they did not choose.
    check(JSON.stringify(firstDone.body?.profile?.subjects ?? []) === JSON.stringify(["physics"]),
      `the subject the learner chose survived the resume (${JSON.stringify(firstDone.body?.profile?.subjects ?? null)})`);

    // AND IT DOES NOT REPEAT. A brand-new browser signs the same, now-enrolled
    // learner in again: the course is still missing, so /curriculum is right —
    // the wizard is not.
    await resumeBrowser.close();
    resumeBrowser = null;
    repeatBrowser = await open(10000 + Math.floor(Math.random() * 400));
    const r2 = repeatBrowser.p;
    await signIn(r2, repeatBrowser.requests, unfinished);
    await landOnCourse(r2, "the enrolled learner signing in again");
    check((await ledger(unfinished)).length === 0,
      "the second sign-in wrote no evidence and no second enrolment");
  } finally {
    if (teacherBrowser) await teacherBrowser.close();
    if (one) await one.close();
    if (two) await two.close();
    if (resumeBrowser) await resumeBrowser.close();
    if (repeatBrowser) await repeatBrowser.close();
    // Scratch-store cleanup. The account rows remain in a real store by design;
    // this walk is documented to run against a throwaway directory.
    for (const account of created) {
      await call(`/api/profile?id=${encodeURIComponent(account.id)}&secret=${encodeURIComponent(account.secret)}&confirm=ERASE`, { method: "DELETE" });
    }
  }

  console.log(`\n════ Auth + cross-device: ${passed} passed, ${failed} failed ════`);
  process.exit(failed === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
