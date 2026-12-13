#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// NOTHING THIS REPO RUNS MAY MAKE A SOUND ON THE MACHINE IT RUNS ON.
//
// The defect this exists for happened twice. A release check opened a headless
// Chrome, clicked the lesson's audio player to prove the control works, and the
// voice came out of the speakers of the laptop it was running on. The first fix
// put `--mute-audio` in `scripts/browser.mjs` because that is the only file that
// spawned a browser — and the sound came back, because Chrome's mute flag does
// not touch `window.speechSynthesis`, which talks to the OS mixer directly. The
// lesson player falls back to speech synthesis when a file does not load, so a
// muted browser can still talk.
//
// Two rules, both mechanical:
//   1. Any file that launches a browser passes `--mute-audio` and
//      `--autoplay-policy=user-gesture-required`.
//   2. The shared harness stubs `speechSynthesis` and mutes media playback, and
//      no script calls a command-line player (`afplay`, `ffplay`, `play`) or
//      `say` in playback mode (`say -o <file>` writes a file and is allowed —
//      that is how the lessons are rendered).
//
// A failure names the file and the line, because "some test made a noise" is
// not something a person can act on.
//
// Usage: node scripts/no-sound-guard.mjs [--self-test]
// ─────────────────────────────────────────────────────────────────────────────
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SELF_TEST = process.argv.includes("--self-test");

const MUTE = "--mute-audio";
const AUTOPLAY = "--autoplay-policy=user-gesture-required";

/** Files that spawn a process. A browser launcher must be one of them. */
function scriptFiles() {
  const dir = join(ROOT, "scripts");
  return readdirSync(dir)
    .filter((name) => name.endsWith(".mjs"))
    // This file holds the patterns and the planted controls, so it is the one
    // file that must mention a player without calling one.
    .filter((name) => name !== "no-sound-guard.mjs")
    .map((name) => ({ name, path: join(dir, name), text: readFileSync(join(dir, name), "utf8") }));
}

/** A line that starts a browser: a spawn/exec naming Chrome, or the harness. */
const BROWSER_LAUNCH = /(spawn|execFile|execFileSync|spawnSync)\s*\(.*(chrome|Chrome|CHROM|chromium)/;

// A COMMAND, not the English word. The first cut of this guard matched the
// letters `say` and reported 55 files, most of them prose — "the message says"
// is not a command, and a guard that cries wolf gets switched off. Each pattern
// below matches a spawn/exec whose FIRST argument is the command name, which is
// the only shape that can start a process.
const CALL = String.raw`(?:run|spawn|exec|execFile|spawnSync|execFileSync)\s*\(\s*["'\x60]`;
const PLAYERS = [
  { name: "afplay", test: new RegExp(CALL + String.raw`afplay`) },
  { name: "ffplay", test: new RegExp(CALL + String.raw`ffplay`) },
  { name: "play (sox)", test: new RegExp(CALL + String.raw`play`) },
  // Two legal forms that say nothing out loud: `say -o <file>` writes a file
  // (how every lesson frame is rendered) and `say -v ?` lists the installed
  // voices on stdout (how the renderer picks one). Everything else speaks.
  {
    name: "say (playback)",
    test: new RegExp(CALL + String.raw`say["'\x60]\s*,\s*\[(?![^\]]*["'\x60](?:-o|\?)["'\x60])`),
  },
];

export function audit(files) {
  const offences = [];
  const launchers = [];
  for (const file of files) {
    // Comments describe this rule; they are not the rule. Strip them so the
    // guard cannot be tripped by its own explanation, and cannot be satisfied
    // by a commented-out flag either.
    const code = file.text
      .split("\n")
      .map((line) => line.replace(/\/\/.*$/, ""))
      .map((line) => line.replace(/\/\*[\s\S]*?\*\//g, ""));
    // A call can span lines — `run("say", [` and its `-o` arguing are often on
    // different ones — so the whole file is the unit of a match and the line is
    // recovered from the index. A per-line test reported the renderer's own
    // `say -o` as playback, which is exactly the false positive that teaches a
    // team to ignore a guard.
    const whole = code.join("\n");
    const lineOf = (index) => whole.slice(0, index).split("\n").length;
    code.forEach((line, index) => {
      const where = `${file.name}:${index + 1}`;
      if (BROWSER_LAUNCH.test(line)) {
        launchers.push(where);
        if (!whole.includes(MUTE)) offences.push(`${where}: launches a browser without ${MUTE}`);
        if (!whole.includes(AUTOPLAY)) offences.push(`${where}: launches a browser without ${AUTOPLAY}`);
      }
    });
    for (const player of PLAYERS) {
      const found = whole.search(player.test);
      if (found >= 0) offences.push(`${file.name}:${lineOf(found)}: calls ${player.name}, which plays sound out loud`);
    }
  }
  return { offences, launchers };
}

/** The shared harness must neuter the path the mute flag cannot reach. */
function harnessOffences(files) {
  const harness = files.find((file) => file.name === "browser.mjs");
  if (!harness) return ["scripts/browser.mjs is missing, so no launch can be checked"];
  const offences = [];
  if (!harness.text.includes(`${MUTE}`)) offences.push("scripts/browser.mjs: no --mute-audio in the launch args");
  if (!harness.text.includes(AUTOPLAY)) offences.push(`scripts/browser.mjs: no ${AUTOPLAY} in the launch args`);
  if (!/speechSynthesis/.test(harness.text)) offences.push("scripts/browser.mjs: speech synthesis is not stubbed, and it is not muted by any Chrome flag");
  if (!/addScriptToEvaluateOnNewDocument/.test(harness.text)) offences.push("scripts/browser.mjs: the stub is not injected before the page script runs");
  return offences;
}

const files = scriptFiles();
const { offences, launchers } = audit(files);
const harness = harnessOffences(files);
const found = [...harness, ...offences];

if (SELF_TEST) {
  // Planted controls: a launcher with no flag, an afplay, a say in playback
  // mode, and the one call that must stay legal (`say -o`).
  const planted = [
    { name: "planted-muted.mjs", text: `spawn("chrome", ["--mute-audio", "${AUTOPLAY}"]);` },
    { name: "planted-loud.mjs", text: `spawn("chrome", ["--headless=new"]);` },
    { name: "planted-player.mjs", text: `run("afplay", ["a.m4a"]);` },
    { name: "planted-say.mjs", text: `run("say", ["hello"]);` },
    { name: "planted-render.mjs", text: `run("say", ["-v", "X", "-o", "out.aiff", "hello"]);` },
  ];
  const controls = audit(planted).offences;
  const failures = [];
  if (!controls.some((o) => o.startsWith("planted-loud.mjs"))) failures.push("the mute check does not catch an unmuted launch");
  if (!controls.some((o) => o.startsWith("planted-player.mjs"))) failures.push("the player check does not catch afplay");
  if (!controls.some((o) => o.startsWith("planted-say.mjs"))) failures.push("the player check does not catch say in playback mode");
  if (controls.some((o) => o.startsWith("planted-render.mjs"))) failures.push("say -o is a file render, not playback, and must be allowed");
  if (controls.some((o) => o.startsWith("planted-muted.mjs"))) failures.push("a correctly muted launch was reported as an offence");
  for (const failure of failures) console.error(`✗ ${failure}`);
  console.log(failures.length === 0 ? `✓ the guard catches an unmuted launch, afplay and say, and allows say -o (${controls.length} planted offences found, as expected)` : `${failures.length} guard failures`);
  process.exit(failures.length === 0 ? 0 : 1);
}

console.log(`Browser launches found: ${launchers.length === 0 ? "none" : launchers.join(", ")}`);
if (found.length > 0) {
  console.error(`✗ ${found.length} way${found.length === 1 ? "" : "s"} this repo could play a sound out loud:`);
  for (const offence of found) console.error(`  · ${offence}`);
  process.exit(1);
}
console.log(`✓ no script launches a browser without ${MUTE} and ${AUTOPLAY}, no harness skips the speech stub, and no script calls a player`);
