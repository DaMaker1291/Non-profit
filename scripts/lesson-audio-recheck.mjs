#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// ONE COMMAND AFTER A HUMAN LISTENS TO ONE LESSON.
//
//   npm run audio:recheck -- --concept=fractions
//
// It measures the lesson before, re-renders its frames with piper
// en_GB-cori-high at the same length scale/sentence silence, re-applies the
// fixed trimming and EBU R128 -16 LUFS normalisation, re-measures, and prints
// the before and after numbers for every rule. It intentionally does not
// replace the full-site report; it is the local check for a person who has
// just heard the voice and wants to try a fix.
// ─────────────────────────────────────────────────────────────────────────────
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

const require = createRequire(import.meta.url);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
compileEngines();
const G = require("../.verify/genome.js");

const ARGS = process.argv.slice(2);
const concept = ARGS.find((a) => a.startsWith("--concept="))?.split("=")[1] ?? null;
if (!concept || !G.CONCEPTS.some((c) => c.id === concept)) {
  console.error("Usage: npm run audio:recheck -- --concept=<concept-id>");
  process.exit(2);
}
const dir = mkdtempSync(join(tmpdir(), "om-recheck-"));
const before = join(dir, "before.json");
const after = join(dir, "after.json");
const node = process.execPath;

function run(script, args) {
  return spawnSync(node, [join(ROOT, "scripts", script), ...args], { cwd: ROOT, stdio: "inherit" });
}
function measure(out) {
  run("lesson-audio-audit.mjs", [`--concept=${concept}`, `--json-out=${out}`]);
  return JSON.parse(readFileSync(out, "utf8"));
}
const fmt = (v, d = 2) => v === null || v === undefined ? "—" : Number(v).toFixed(d);
const show = (row) => `${fmt(row.wpm, 1)} WPM | ${fmt(row.lufs)} LUFS | ${fmt(row.tp)} dBFS TP | gap ${fmt(row.gap)} s | pad ${fmt(row.startPad)}/${fmt(row.endPad)} s | clipped ${row.clipped} | ${row.pass ? "PASS" : "FAIL"}`;

try {
  console.log(`Recheck ${concept}: measuring before…`);
  const b = measure(before);
  const beforeRow = Object.values(b.lessons)[0];
  console.log(`Before: ${show(beforeRow)}`);
  console.log("Re-rendering with piper en_GB-cori-high and normalising…");
  const fixed = run("lesson-audio-fix.mjs", [`--concept=${concept}`, "--force"]);
  if (fixed.status !== 0) throw new Error(`fix failed (${fixed.status})`);
  console.log("Measuring after…");
  const a = measure(after);
  const afterRow = Object.values(a.lessons)[0];
  console.log(`After:  ${show(afterRow)}`);
  if (!afterRow.pass) process.exitCode = 1;
  console.log(`\nDrift: ${a.drift.framesOk}/${a.drift.frames} frames match; number mismatches ${a.drift.numberMismatches}; missing words ${a.drift.unexpectedMissingWords}.`);
  console.log("No human has heard this audio; these are measured numbers only.");
} finally {
  try { rmSync(dir, { recursive: true, force: true }); } catch { /* temp */ }
}
