// ─────────────────────────────────────────────────────────────────────────────
// `npm run production-check` — THE DEPLOYMENT CHECKLIST, EXECUTABLE (§35).
//
// The brief asks for a checklist that is not a document but a command, and this
// is that command. It answers, on one machine, in one run:
//
//   ✓ production build              ✓ environment validation
//   ✓ content graph + questions     ✓ content release version
//   ✓ typecheck                     ✓ unit/engine tests
//   ✓ static asset integrity        ✓ production render
//   ✓ health + readiness endpoints  ✓ external smoke (uptime-style)
//   ✓ auth (session is server-side) ✓ permissions (the §9 matrix)
//   ✓ offline sync (dedupe/replay)  ✓ AI fallback (a supported outcome)
//   ✓ database schema + migrations  (when DATABASE_URL is set — §4)
//
// HOW IT RUNS, and why two servers rather than one:
//
//   · the PRODUCTION build is assembled and served on a scratch port, because
//     the serve gates (asset integrity, render, smoke, permissions, sync) must
//     judge the artefact that would actually ship;
//   · the DEVELOPMENT server is started separately for `npm run e2e`, which
//     drives the `reveal` test hook a production build strips on purpose — a
//     hook that works in production is a production hole. Starting the wrong
//     server there reports the product broken when the harness is at fault.
//
// Everything writes to a TEMPORARY data directory, so a run never touches a real
// classroom's store. Nothing is left running: the servers are killed on exit.
//
// Flags / env:
//   OPENMIND_CHECK_PORT       production port (default 3210)
//   OPENMIND_CHECK_DEV_PORT   development port (default 3211)
//   OPENMIND_CHECK_UI=1       also run the real-browser accessibility walk
//                             (needs Chrome; OFF by default with a SKIP line)
//
// The one thing this does NOT do is migrate a database, because this deployment
// has no database: its store is a directory of JSON/JSONL files. The step that
// WOULD be there is called out as a NOTE rather than faked. See docs/DEPLOYMENT.md.
// ─────────────────────────────────────────────────────────────────────────────
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
// The ONE owner of the disk-headroom rule (scripts/disk-headroom.mjs). This
// checklist and `scripts/e2e-api.mjs` both used to carry their own thresholds and
// a comment asking the other file to stay in step with them.
import { headroomOneLine, measureHeadroom } from "./disk-headroom.mjs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { GENERATED, snapshotGenerated, restoreGenerated } from "./generated-files.mjs";
// The ONE owner of "is this a scratch store?": the end-to-end suite refuses a
// directory it did not create (no marker, inside the repo, or the live store),
// so the gate must hand it a store from the same owner rather than a bare mkdtemp.
import { createScratchStore } from "./test-isolation.mjs";

const require = createRequire(import.meta.url);
const ROOT = process.cwd();
const PROD_PORT = Number(process.env.OPENMIND_CHECK_PORT ?? 3210);
const DEV_PORT = Number(process.env.OPENMIND_CHECK_DEV_PORT ?? 3211);
const DIST = ".next-prod";
const PROD_BASE = `http://localhost:${PROD_PORT}`;
const DEV_BASE = `http://localhost:${DEV_PORT}`;

const results = [];
const record = (name, ok, detail = "") => {
  results.push({ name, ok, detail });
  console.log(`${ok ? "  ✓" : "  ✗"} ${name}${detail ? ` — ${detail}` : ""}`);
};
const skip = (name, why) => {
  results.push({ name, ok: true, skipped: true, detail: why });
  console.log(`  · ${name} — SKIPPED: ${why}`);
};
const section = (n) => console.log(`\n▶ ${n}`);

// ── Generated files this run will rewrite ───────────────────────────────────
// `next dev` and `next build` each rewrite `next-env.d.ts` to name their OWN
// dist types, and the file is TRACKED — so a build that is left alone dirties the
// working tree at exactly the moment a release inspects its own diff. The
// snapshot is taken here, before the first build, and restored (and asserted) in
// the closing section. The rule itself lives in scripts/generated-files.mjs:
// `npm run restore-drill` builds too, and two copies of this would be two
// opinions about what the tree should contain.
const generatedBefore = snapshotGenerated(ROOT);

// ── Server lifecycle ────────────────────────────────────────────────────────
const children = [];
function startServer(cmd, args, env, logFile, cwd = ROOT) {
  const out = fs.openSync(logFile, "a");
  const child = spawn(cmd, args, { cwd, env: { ...process.env, ...env }, stdio: ["ignore", out, out] });
  children.push(child);
  return child;
}
async function waitFor(url, seconds, child) {
  for (let i = 0; i < seconds * 2; i++) {
    if (child && child.exitCode !== null) return false;
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(2000) });
      if (res.status < 500) return true;
    } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 500));
  }
  return false;
}
function shutdown() {
  for (const c of children) {
    try { if (c.exitCode === null) c.kill("SIGTERM"); } catch { /* already gone */ }
  }
}
process.on("SIGINT", () => { shutdown(); process.exit(130); });
process.on("SIGTERM", () => { shutdown(); process.exit(143); });
process.on("exit", shutdown);

const runScript = (script, env = {}) => {
  const r = spawnSync("npm", ["run", script], {
    cwd: ROOT, stdio: "inherit", env: { ...process.env, ...env },
  });
  return r.status === 0;
};
const runNode = (args, env = {}) => {
  const r = spawnSync("node", args, { cwd: ROOT, stdio: "inherit", env: { ...process.env, ...env } });
  return r.status === 0;
};

console.log(`\nOpenMind — production check`);
console.log(`  dist ${DIST} · production :${PROD_PORT} · development :${DEV_PORT}\n`);

// ── 1. Static gates ─────────────────────────────────────────────────────────
section("1 · static gates (no server)");
const typecheckOk = runScript("typecheck");
record("typecheck", typecheckOk, "tsc --noEmit");

const verifyOk = runScript("verify");
record("engine + content-graph suite", verifyOk, "npm run verify (compiles .verify)");

// The storage port's own semantics, driven against every backend this build can
// serve (docs/STORAGE_SPEC.md §6). It belongs in the release checklist because
// the failure it prevents is a second backend arriving with a second test suite
// — a store that passes its own tests and not the product's — and because the
// things it asserts (clock-ordered history, owner-scoped reads, the erase
// tombstone) are the promises the routes already depend on. While no Postgres
// backend exists the suite SKIPS that half with the reason stated, which is
// reported here as passing-with-a-note rather than as parity it never measured.
const storageOk = runScript("storage-check");
record("storage conformance", storageOk, "npm run storage-check (the port, against every configured backend)");

// ── Disk headroom ───────────────────────────────────────────────────────────
// This checklist BUILDS things — two Next builds, a compiled mirror, a static
// bundle — and the product stores a learner's progress as files. Both write to
// the same filesystem, so a full disk does not fail one step: it fails whatever
// happens to be writing at the time, and the failure wears a costume. Measured:
// a full volume surfaced as `ENOSPC` inside the dev server's webpack cache, and
// the run reported it as `✗ end-to-end suite — TypeError: fetch failed`, which
// reads like a broken product rather than a full disk. Hence a step that says
// which it is. The LOW bar fails (writes are about to start failing); the WARN
// bar reports, because a tight disk is a fact to fix, not a reason to refuse a
// release that can still be built and served. The bars are bracketed by
// measurement rather than chosen: ENOSPC at 4.1 GB and ~4 GB (both times while a
// stale build cache was rewritten), the full suite green at 5.1 GB. A LOW bar
// below that range refuses nothing — the first cut used 500 MB, which would have
// passed the very run it existed for. The bars are owned by
// `scripts/disk-headroom.mjs` (with a self-test that asserts the bracket), and
// `scripts/e2e-api.mjs` refuses through the same module before line one.
{
  const headroom = measureHeadroom(ROOT);
  if (headroom.state === "unknown") {
    skip("disk headroom", headroomOneLine(headroom));
  } else {
    // `low` fails the release; `warn` is recorded as passing, because a tight disk
    // is a fact to fix rather than a reason to withhold an artefact that can still
    // be built and served.
    record("disk headroom", headroom.state !== "low", headroomOneLine(headroom));
  }
}

// Environment validation uses the engine the readiness check uses, from the one
// compiled mirror — no second list of "the variables that matter" here.
let envOk = false;
try {
  const envMod = require(path.join(ROOT, ".verify", "env.js"));
  const report = envMod.envReport(process.env);
  envOk = report.ok;
  console.log(`    deployment profile: ${report.deployment.profile.id}${report.deployment.problem ? ` (REFUSED: ${report.deployment.problem})` : ""}`);
  console.log(`    ai provider: ${report.ai.provider} · data dir: ${report.dataDir || "(default)"}`);
  for (const p of report.problems) console.log(`    ✗ ${p.key} — ${p.detail}`);
  for (const n of report.notes) console.log(`    · note ${n.key}: ${n.detail}`);
  record("environment validation", envOk, report.problems.length ? `${report.problems.length} problem(s)` : "well-formed");
} catch (e) {
  record("environment validation", false, `could not load .verify/env.js (${e.message})`);
}

const contentOk = runScript("verify:q");
record("question coverage", contentOk, "npm run verify:q — every generated question is answerable");

const releaseOk = runScript("verify:content-release");
record("content release version", releaseOk, "the served content matches the published version");

// A school-local mirror is a release artefact too: the export must be complete,
// checksummed from disk, free of learner records/keys, and served read-only.
const localContentOk = runScript("verify:local-content");
record("school-local content mirror", localContentOk, "npm run verify:local-content — export, SHA-256, no accounts/keys, read-only HTTP");

// The curriculum-integrity gate (§7): the country → education-system → years →
// qualifications registry. It fails when a pathway names a course nobody can be
// enrolled in, when a year list has a hole, when a pathway claims research it
// cannot cite, when two systems in one country overlap, or when a country is
// handed another country's curriculum. `content-check` cannot see any of that —
// it judges the graph; this judges the ROUTE, which is what the learner's
// country actually selects.
const curriculumOk = runScript("curriculum-gate");
record("curriculum integrity", curriculumOk, "npm run curriculum-gate — every country gets its own curriculum, or is told there is none");

// The paper-shape audit. `curriculum-gate` judges the ROUTE (which country is
// offered which curriculum); this judges the PAPERS that route then hands over —
// whether each one's shape is the awarding body's published structure or
// OpenMind's own, whether every claim about another country's exam names its
// source, and how many countries are still waiting for a shape at all. A paper
// that says it mirrors a board's format when no such format is on file is a
// false statement to a learner, and this is the step that refuses it.
const paperShapesOk = runScript("paper-audit");
record("paper shapes", paperShapesOk, "npm run paper-audit — every paper says what its shape is, and no uncited claim about another country's exam");

// The assessment-validity gate. `verify:q` proves every generated item is
// ANSWERABLE; this proves it is not answerable from the OPTION LENGTHS alone, on
// the surface a learner meets. Both are content claims and they fail for
// different reasons, so both are steps.
const optionsOk = runScript("gate:options");
record("option-length gate", optionsOk, "npm run gate:options — no concept may be beaten by a length-only strategy");

// THE CONTENT PLATFORM CONTRACT, before any lesson can be published. It checks
// the typed document shape, block-level provenance, the rights decision for
// every source use, and mathematical equivalence on the authored forms. A
// linked resource that tries to power teaching text fails here.
const contentPlatformOk = runScript("content-platform:check");
record("content platform schema and rights", contentPlatformOk, "npm run content-platform:check — typed lessons, source rights, coverage and mathematical equivalence");

// Constructed-response marking is a separate contract from the generated
// multiple-choice bank: method marks survive a wrong answer, a required unit is
// part of the answer, and a blank response is not a wrong belief. The audit
// exercises all 13 authored items against those cases.
const structuredOk = runScript("audit:structured");
record("constructed-response marking", structuredOk, "npm run audit:structured — correct, partial, unit-missing and blank responses mark as authored");

// The published-numbers check (§30). Every figure OpenMind states about itself —
// concepts, specifications, how many are verified, how many still carry an
// option-length tell — is DERIVED by scripts/status-report.mjs into
// audit/status.json and the README table. This step fails when either has gone
// stale, which is the whole point: a summary and the repository cannot disagree,
// because the summary is regenerated from the repository. Two of these numbers
// had already drifted before it existed (the README said "25 specifications
// across 20 countries" while the registry held 30 over 19).
// The review pack (docs/REVIEW_PACK.md + audit/pilot-pack.json) is generated
// from the bank, so it describes the items a reviewer would actually read. It is
// checked BEFORE the published numbers because the status report quotes the size
// of the review burden, and a stale pack would make that number describe a bank
// that no longer exists.
const pilotOk = runNode(["scripts/pilot-pack.mjs", "--check"]);
record("pilot review pack", pilotOk, "npm run pilot-pack --check — the pack a teacher reads matches the bank");

const statusOk = runScript("status:check");
record("published numbers", statusOk, "npm run status:check — audit/status.json and the README table match the content");

// ── 2. The database, when there is one ──────────────────────────────────────
// The store is a directory of JSON/JSONL files by default, so this section has
// three honest states rather than one:
//
//   · no DATABASE_URL — recorded as a SKIP that states the reason. Never as a
//     pass, because "we did not look" and "it is fine" are different claims;
//   · a configured database whose schema is BEHIND or DRIFTED — a FAIL. The
//     deployment sequence is backup → migration → rollout → health check, so a
//     running app on an unmigrated schema is the exact ordering this check
//     exists to catch;
//   · a migrated database — its own invariants are then re-proved by `verify`
//     (append-only, idempotent re-send, erasure). A schema that merely EXISTS
//     proves nothing: the ledger's rules are what the learning architecture
//     rests on, and they are assertions, not decoration.
//
// `status` is a read. This command never migrates — applying a migration is a
// deployment step with a backup in front of it, and a checklist that quietly
// changed a production schema while reporting PASS would be the worst possible
// behaviour for the one command people run to decide whether to ship.
section("2 · the database");
if (!process.env.DATABASE_URL) {
  skip("database schema and migrations",
    "DATABASE_URL is not set — the store is a directory of JSON/JSONL files (docs/DEPLOYMENT.md §5)");
} else {
  const dbReport = spawnSync("node", ["scripts/migrate.mjs", "status", "--json"], { cwd: ROOT, encoding: "utf8", env: process.env });
  let parsed = null;
  try { parsed = JSON.parse((dbReport.stdout ?? "").trim()); } catch { /* reported as unreachable below */ }
  record("database reachable and schema recorded",
    dbReport.status === 0 && Boolean(parsed?.configured),
    parsed ? `${parsed.applied.length} migration(s) applied` : `migrate.mjs exited ${dbReport.status}`);
  const schemaOk = Boolean(parsed) && parsed.pending.length === 0 && parsed.drift.length === 0;
  record("schema migrations up to date", schemaOk,
    parsed ? `${parsed.pending.length} pending · ${parsed.drift.length} drift` : "no report — run `npm run db:status`");
  if (schemaOk) {
    const verifyDbOk = runNode(["scripts/migrate.mjs", "verify"]);
    record("evidence schema invariants", verifyDbOk, "append-only, idempotent re-send, erasure");
  } else {
    record("evidence schema invariants", false, "not run — the schema is not the one the migration files describe");
  }
}

// ── 3. The production build ─────────────────────────────────────────────────
section("3 · the production build and the artefact it serves");
const buildOk = runScript("build", { NEXT_DIST_DIR: DIST });
record("production build", buildOk, `next build → ${DIST}`);

if (!buildOk) {
  console.error("\nThe build failed — nothing further can be judged. Stopping.");
  console.log(`\nPRODUCTION CHECK: FAIL`);
  process.exit(1);
}

// Assemble the standalone bundle exactly as start-openmind.sh does: next build
// with output:"standalone" does NOT copy the static tree into the bundle.
try {
  fs.rmSync(path.join(DIST, "standalone", "public"), { recursive: true, force: true });
  fs.rmSync(path.join(DIST, "standalone", DIST, "static"), { recursive: true, force: true });
  fs.cpSync(path.join(ROOT, "public"), path.join(DIST, "standalone", "public"), { recursive: true });
  fs.cpSync(path.join(ROOT, DIST, "static"), path.join(DIST, "standalone", DIST, "static"), { recursive: true });
} catch (e) {
  record("assemble standalone bundle", false, e.message);
}

const prodData = fs.mkdtempSync(path.join(os.tmpdir(), "om-prodcheck-"));
const prodLog = path.join(prodData, "server.log");
// The standalone server must run from its OWN directory: server.js resolves its
// static tree relative to cwd, which is exactly the copy assembled above.
const prodChild = startServer(
  "node", ["server.js"],
  { PORT: String(PROD_PORT), HOSTNAME: "127.0.0.1", NODE_ENV: "production", OPENMIND_DATA_DIR: prodData },
  prodLog,
  path.join(ROOT, DIST, "standalone"),
);
const prodUp = await waitFor(`${PROD_BASE}/api/health`, 60, prodChild);
record("production server starts", prodUp, prodUp ? PROD_BASE : `see ${prodLog}`);

if (prodUp) {
  // ── 4. Serve gates against the real artefact ──────────────────────────────
  section("4 · what the running artefact actually serves");
  const assetsOk = runNode(["scripts/verify-build-assets.mjs", "--dist", DIST, "--port", String(PROD_PORT)]);
  record("static asset integrity", assetsOk, "the stylesheet and every referenced asset resolve");

  const renderOk = runNode(["scripts/verify-render.mjs", "--port", String(PROD_PORT)]);
  record("production render", renderOk, "typography, one nav per viewport, footer pushed down");

  const smokeOk = runNode(["scripts/smoke-production.mjs"], { OPENMIND_BASE: PROD_BASE });
  record("external smoke", smokeOk, "/, /about, /curriculum, /offline, /onboarding, health, ready, 404");

  const permOk = runNode(["scripts/verify-permissions.mjs"], { OPENMIND_BASE: PROD_BASE });
  record("authorization matrix", permOk, "the §9 rules, against a scratch store");

  const syncOk = runNode(["scripts/verify-offline-sync.mjs"], { OPENMIND_BASE: PROD_BASE });
  record("offline sync protocol", syncOk, "dedupe, refusals, paging, replay");

  // AI fallback is a supported state, not an error: with no key configured the
  // tutor must answer from the deterministic engine and say so. Asserted over
  // HTTP here because "the provider is down" is a production condition.
  try {
    const r = await fetch(`${PROD_BASE}/api/ai`);
    const j = await r.json();
    const configured = j && j.provider && j.provider !== "offline";
    // `provider` is null when no model is configured — that is the intended
    // offline state, not a failure. A real breakage is a non-200 status or a
    // non-null, non-string provider.
    record("AI status endpoint", r.status === 200 && (j.provider === null || typeof j.provider === "string"),
      configured ? `a model is configured (${j.provider}); the offline fallback remains supported` : "no model — the deterministic offline tutor is the answer");
  } catch (e) {
    record("AI status endpoint", false, e.message);
  }
} else {
  record("serve gates", false, "skipped — the production server did not start");
  console.log(`    (server log: ${prodLog})`);
}

// ── 5. End-to-end against a development server ──────────────────────────────
section("5 · HTTP end-to-end (development server, for the reveal hook)");
const devData = createScratchStore("devcheck").dir;
const devLog = path.join(devData, "server.log");
const devChild = startServer(
  "npx", ["next", "dev", "-p", String(DEV_PORT)],
  {
    NODE_ENV: "development", NEXT_DIST_DIR: ".next-dev", OPENMIND_DATA_DIR: devData,
    // THE E2E STORE IS THIS DIRECTORY, NEVER AN AMBIENT DATABASE. CI runs this
    // checklist with DATABASE_URL set (its Postgres service), and inheritance put
    // the lifecycle suite's learners in that database while the isolation guard
    // proved the canary was NOT in the scratch files — a refusal, correctly. The
    // suite reads the files it asserts on, so the file store is the target here;
    // the database half is exercised by its own sections above.
    DATABASE_URL: "",
    // The lifecycle suite exercises the assignment gate, and no real teacher
    // has approved a lesson. This is the same test-only fixture the browser
    // walks use; PILOT_APPROVALS itself stays empty.
    OPENMIND_TEST_CONTENT_APPROVALS: "1",
    // The server must accept the scratch store it was handed (and the suite
    // must be able to prove over HTTP that it did): the two-key test mode.
    OPENMIND_TEST_SCRATCH: "1",
  },
  devLog,
);
const devUp = await waitFor(`${DEV_BASE}/`, 90, devChild);
record("development server starts", devUp, devUp ? DEV_BASE : `see ${devLog}`);
if (devUp) {
  // The suite owns its port and store explicitly (`scripts/test-isolation.mjs`),
  // and refuses to run without them. `OPENMIND_BASE` must name that same port.
  const e2eOk = runScript("e2e", {
    OPENMIND_BASE: DEV_BASE, OPENMIND_DATA_DIR: devData,
    OPENMIND_TEST_SCRATCH: "1", OPENMIND_TEST_PORT: String(DEV_PORT),
    DATABASE_URL: "",
  });
  record("end-to-end suite", e2eOk, "npm run e2e");
} else {
  record("end-to-end suite", false, "skipped — the development server did not start");
}

// ── 6. The real-browser accessibility walk (optional) ───────────────────────
section("6 · accessibility smoke (real browser)");
if (process.env.OPENMIND_CHECK_UI === "1") {
  const uiOk = runScript("verify:ui", { UI_WALK_BASE: DEV_BASE, OPENMIND_DATA_DIR: devData });
  record("accessibility / UI walk", uiOk, "npm run verify:ui (Chrome)");
  // These three browser journeys are print, offline assessment and measured
  // low-bandwidth delivery. They run against the PRODUCTION artefact, not the
  // dev server, because that is the bundle a school would receive.
  const printOk = runScript("verify:print", { PRINT_BASE: PROD_BASE });
  record("print / paper browser walk", printOk, "npm run verify:print — Chrome print-to-PDF, table, plot and separate key");
  const offlineAssessOk = runScript("verify:offline-assessment-browser", { OPENMIND_BASE: PROD_BASE });
  record("offline assessment browser walk", offlineAssessOk, "npm run verify:offline-assessment-browser — restart, local marking, one sync");
  const bandwidthOk = runScript("verify:bandwidth", { BANDWIDTH_BASE: PROD_BASE });
  record("measured low-bandwidth delivery", bandwidthOk, "npm run verify:bandwidth — 2G/3G emulation with the cache disabled");
} else {
  skip("accessibility / UI walk", "set OPENMIND_CHECK_UI=1 (needs Chrome installed)");
  skip("print / paper browser walk", "set OPENMIND_CHECK_UI=1 (needs Chrome installed)");
  skip("offline assessment browser walk", "set OPENMIND_CHECK_UI=1 (needs Chrome installed)");
  skip("measured low-bandwidth delivery", "set OPENMIND_CHECK_UI=1 (needs Chrome installed)");
}

// ── 7. What this deployment does NOT have ───────────────────────────────────
section("7 · honest notes about this deployment's shape");
if (!process.env.DATABASE_URL) {
  console.log("  · schema migrations:  N/A — the store is a directory of JSON/JSONL files (db/migrations exists and is rehearsed; it is not wired to this deployment)");
}
console.log("  · object storage:     N/A — large files are packs served from the app, not a bucket");
console.log("  · these become real steps only when the store moves to a database (see docs/DEPLOYMENT.md §5)");

// ── 8. What this run left on disk ───────────────────────────────────────────
// The servers go down first: a build that is still running could rewrite a
// snapshotted file after the restore and make the assertion below a lie.
section("8 · the tree this run leaves behind");
shutdown();
await new Promise((r) => setTimeout(r, 300));
const restored = restoreGenerated(generatedBefore, ROOT);
record(
  "generated files restored",
  restored.restoredAll,
  `${GENERATED.join(", ")} — the gate leaves the tree as it found it`,
);
const porcelain = spawnSync("git", ["status", "--porcelain"], { cwd: ROOT, encoding: "utf8" }).stdout ?? "";
const dirty = porcelain.split("\n").filter((l) => l.trim() !== "" && !l.startsWith("?? "));
console.log(
  dirty.length
    ? `  · note: tracked files still differ from HEAD — ${dirty.map((l) => l.trim().split(/\s+/).pop()).join(", ")} (this run did not write them)`
    : "  · note: no tracked file differs from HEAD after this run",
);

// ── Summary ─────────────────────────────────────────────────────────────────
const ran = results.filter((r) => !r.skipped);
const failed = ran.filter((r) => !r.ok);
console.log(`\n${"─".repeat(58)}`);
for (const r of results) console.log(`  ${r.ok ? "✓" : "✗"} ${r.name}${r.detail ? ` — ${r.detail}` : ""}`);
console.log(`\nPRODUCTION CHECK: ${failed.length === 0 ? "PASS" : `FAIL (${failed.length} failed)`}`);
process.exit(failed.length === 0 ? 0 : 1);
