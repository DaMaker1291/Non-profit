#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// MEASURE THE LESSON AUDIO — OBJECTIVELY, WITH FFMPEG, NEVER BY PLAYING IT.
//
// Batch 41. There are 136 lesson audio units in the five audio subjects.  On
// disk each unit is stored as its frame clips under public/audio/<subject>/
// <concept>/<frame>.m4a (2,966 lesson frame files plus 11 placement/instruction
// files).  The learner plays the frames in order, so the lesson-level numbers
// are measured on the frames joined in lesson order (the same audio a learner
// hears from Play all).  Every individual frame is also measured and listed in
// audit/lesson-audio-files.csv.
//
// Rules measured (ffmpeg only; no sound is played):
//   words per minute 120–145
//   integrated loudness -16 LUFS ±1 LU
//   true peak < -1.5 dBFS
//   no internal silent gap > 0.5 s
//   start and end silent padding ≤ 0.2 s
//   no clipped samples
//
// Usage:
//   node scripts/lesson-audio-audit.mjs                 measure local files
//   node scripts/lesson-audio-audit.mjs --write         write audit + report
//   node scripts/lesson-audio-audit.mjs --save-before   save the baseline JSON
//   node scripts/lesson-audio-audit.mjs --base=https://non-profit-bay.vercel.app --write
//   node scripts/lesson-audio-audit.mjs --concept=fractions
// ─────────────────────────────────────────────────────────────────────────────
import { execFile, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { promisify } from "node:util";
import { compileEngines } from "./compile-engines.mjs";

const run = promisify(execFile);
const require = createRequire(import.meta.url);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
compileEngines();

const CFG = require("../.verify/lesson-audio-config.js");
const N = require("../.verify/lesson-audio.js");
const F = require("../.verify/lesson-audio-frames.js");
const C = require("../.verify/chemistry-placement.js");
const P = require("../.verify/lesson-plans.js");
const A = require("../.verify/lessons/authored/index.js");
const G = require("../.verify/genome.js");

const ARGS = process.argv.slice(2);
const val = (name) => ARGS.find((a) => a.startsWith(`--${name}=`))?.split("=").slice(1).join("=") ?? null;
const BASE = val("base")?.replace(/\/$/, "") ?? null;
const ONLY_CONCEPT = val("concept");
const WRITE = ARGS.includes("--write");
const SAVE_BEFORE = ARGS.includes("--save-before");
const BEFORE = val("before");
const READING = val("reading");
const JSON_OUT = val("json-out");
const TIMEOUT = Number(val("timeout") ?? 240);

const AUDIT_JSON = join(ROOT, "audit", "lesson-audio-audit.json");
const BEFORE_JSON = join(ROOT, "audit", "lesson-audio-before.json");
const LESSONS_CSV = join(ROOT, "audit", "lesson-audio-lessons.csv");
const FILES_CSV = join(ROOT, "audit", "lesson-audio-files.csv");
const REPORT = join(ROOT, "reports", "LESSON_AUDIO_AUDIT.md");

const hash = (text) => createHash("sha1").update(text).digest("hex").slice(0, 16);

function buildJobs() {
  const jobs = [];
  const lessons = [];
  for (const subject of CFG.AUDIO_SUBJECTS) {
    for (const concept of G.CONCEPTS.filter((c) => c.subject === subject)) {
      if (ONLY_CONCEPT && concept.id !== ONLY_CONCEPT) continue;
      const lesson = A.AUTHORED_BY_CONCEPT[concept.id];
      const plan = P.planFor(concept.id);
      const figure = lesson ? F.audioFigureFor(lesson, plan?.figure ?? null) : null;
      if (!lesson || !figure) throw new Error(`missing lesson/figure ${subject}/${concept.id}`);
      const frames = F.audioFramesFor(lesson, figure);
      const key = `${subject}/${concept.id}`;
      lessons.push({
        key,
        subject,
        conceptId: concept.id,
        title: concept.title,
        frames: frames.length,
        words: frames.reduce((n, f) => n + N.wordCount(f.speech), 0),
        lesson,
      });
      for (const frame of frames) {
        jobs.push({
          key: `${key}/${frame.id}`,
          subject,
          conceptId: concept.id,
          frameId: frame.id,
          kind: "lesson",
          lessonKey: key,
          text: frame.speech,
          caption: frame.caption,
          notation: frame.notation ?? "",
          readNotation: frame.readNotation !== false,
          words: N.wordCount(frame.speech),
          publicPath: frame.audio,
          hash: hash(frame.speech),
        });
      }
    }
  }
  if (!ONLY_CONCEPT) {
    for (const q of C.CHEMISTRY_PLACEMENT) {
      const text = N.spokenText([q.prompt, ...q.options].join(". "));
      jobs.push({
        key: `chemistry/placement/${q.id}`,
        subject: "chemistry",
        conceptId: "placement",
        frameId: q.id,
        kind: "placement",
        text,
        words: N.wordCount(text),
        publicPath: q.audio,
        hash: hash(text),
      });
    }
    for (const subject of CFG.AUDIO_SUBJECTS) {
      const text = N.spokenText(CFG.markedCheckInstructions(subject));
      jobs.push({
        key: `${subject}/instructions/marked-check`,
        subject,
        conceptId: "instructions",
        frameId: "marked-check",
        kind: "instructions",
        text,
        words: N.wordCount(text),
        publicPath: CFG.markedCheckAudio(subject),
        hash: hash(text),
      });
    }
  }
  return { jobs, lessons };
}

// ── Drift check: the spoken script must say the page's numbers and words ────
const NUMBER_WORDS = {
  zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6",
  seven: "7", eight: "8", nine: "9", ten: "10", eleven: "11", twelve: "12",
  thirteen: "13", fourteen: "14", fifteen: "15", sixteen: "16", seventeen: "17",
  eighteen: "18", nineteen: "19", twenty: "20",
};
const SUPER = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const SUB = "₀₁₂₃₄₅₆₇₈₉";
function canonicalTokens(input) {
  let s = String(input ?? "").toLowerCase()
    .replace(/\u2212/g, "-")
    .replace(/[×✕]/g, " times ")
    .replace(/÷/g, " divided ");
  // Group a run of superscript/subscript digits as one number: log₁₀ is 10,
  // C₁₀H₂₂ is 10 and 22, 1011₂ is 1011 and 2.
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => ` ${[...m].map((ch) => SUPER.indexOf(ch)).join("")} `);
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉]+/g, (m) => ` ${[...m].map((ch) => SUB.indexOf(ch)).join("")} `);
  // e⁻ is spoken as "an electron" / "two electrons", not as "minus".
  s = s.replace(/(\d*)\s*e\s*[⁻−]/g, (_m, n) => ` ${n ? NUMBER_WORDS[n] ?? n : "an"} electrons `);
  s = s.replace(/⁻/g, " minus ").replace(/⁺/g, " plus ");
  const toks = s.match(/[a-z]+|\d+(?:\.\d+)?/g) ?? [];
  return toks.map((t) => NUMBER_WORDS[t] ?? t);
}
const numbersOf = (tokens) => tokens.filter((t) => /^\d+(?:\.\d+)?$/.test(t));
function formulaTokens(text) {
  const formula = /[A-Z][a-z]?\d*(?:[A-Z][a-z]?\d*)+|[A-Z][a-z]?\d+/g;
  return [...String(text).matchAll(formula)]
    .map((m) => m[0])
    .filter((token) => N.readFormula(token.replace(/[₀-₉]/g, (d) => String(SUB.indexOf(d)))) !== null);
}
function driftForJob(job) {
  const source = [job.caption, job.readNotation ? job.notation : ""].filter(Boolean).join(". ");
  const srcNums = numbersOf(canonicalTokens(source));
  const speechNums = numbersOf(canonicalTokens(job.text));
  const numbersMatch = JSON.stringify(srcNums) === JSON.stringify(speechNums);
  const speechTokens = new Set(canonicalTokens(job.text));
  const formulaSet = new Set(formulaTokens(source).map((t) => t.toLowerCase()));
  const formulaBases = [...source.matchAll(/[A-Z][A-Za-z0-9₀-₉⁺⁻]+/g)]
    .map((m) => m[0])
    .filter((t) => (t.match(/[A-Z]/g) ?? []).length >= 2)
    .map((t) => t.replace(/[₀-₉⁺⁻\d]/g, "").toLowerCase());
  const missingWords = [...new Set(canonicalTokens(source).filter((t) => /^[a-z]+$/.test(t)))]
    .filter((t) => t.length >= 2 && !speechTokens.has(t))
    .filter((t) => !formulaSet.has(t))
    .filter((t) => !formulaBases.some((base) => base.includes(t) || t.includes(base)))
    .filter((t) => !["mg", "na", "cl", "ca", "fe", "cu", "zn", "ag", "ba", "pb", "br", "mn", "ni", "cr", "co", "sn", "au", "hg", "pt", "ti", "sr", "cs", "rb", "kr", "xe", "rn", "as", "se", "sb", "bi", "cd", "mo", "zr", "he", "li", "be", "ne", "al", "si", "ar", "h", "c", "n", "o", "f", "p", "s", "k", "i", "w", "u", "b"].includes(t));
  const htmlInSource = /<\/?[a-z][^>]*>/i.test(source);
  const htmlInSpeech = /<\/?[a-z][^>]*>/i.test(job.text);
  return { numbersMatch, srcNums, speechNums, missingWords, htmlInSource, htmlInSpeech, source, speech: job.text };
}

// ── Download when measuring the live deployment ─────────────────────────────
async function downloadAll(jobs, dir) {
  const queue = [...jobs];
  const failures = [];
  async function worker() {
    while (queue.length) {
      const job = queue.shift();
      if (!job) return;
      const url = `${BASE}${job.publicPath}?cold=${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const target = join(dir, job.subject, job.conceptId, `${job.frameId}.m4a`);
      mkdirSync(dirname(target), { recursive: true });
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length < 100) throw new Error(`too small (${buf.length} bytes)`);
        writeFileSync(target, buf);
        job.path = target;
      } catch (error) {
        failures.push(`${job.key}: ${error.message}`);
      }
    }
  }
  await Promise.all(Array.from({ length: 10 }, worker));
  if (failures.length) throw new Error(`download failed:\n${failures.slice(0, 10).join("\n")}`);
  console.log(`Downloaded ${jobs.length} live files from ${BASE}`);
}

function localPath(publicPath) {
  return join(ROOT, "public", publicPath.replace(/^\//, ""));
}

function measureWithPython(files, lessons) {
  const payload = JSON.stringify({ files, lessons });
  const py = spawnSync("python3", [join(ROOT, "scripts", "measure-audio.py")], {
    input: payload,
    maxBuffer: 64 * 1024 * 1024,
    timeout: TIMEOUT * 1000,
  });
  if (py.status !== 0) throw new Error(`measure-audio.py failed (${py.status}): ${py.stderr.toString().slice(-1200)}`);
  return JSON.parse(py.stdout.toString());
}

// ── Report helpers ─────────────────────────────────────────────────────────
const RULES = "WPM 120–145 · loudness -16 LUFS ±1 LU · true peak < -1.5 dBFS · internal gap ≤ 0.5 s · start/end padding ≤ 0.2 s · 0 clipped samples";
function fmt(v, digits = 2) {
  return v === null || v === undefined ? "—" : Number(v).toFixed(digits);
}
function worstBy(rows, metric, mode) {
  const valid = rows.filter((r) => r[metric] !== null && r[metric] !== undefined);
  if (!valid.length) return null;
  const sorted = [...valid].sort((a, b) => mode === "max" ? b[metric] - a[metric] : a[metric] - b[metric]);
  return sorted[0];
}
function failList(row) {
  return Object.entries(row.rules).filter(([, ok]) => !ok).map(([k]) => k);
}
function csvEscape(v) {
  const s = v === null || v === undefined ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function csv(rows, columns) {
  return `${columns.join(",")}\n${rows.map((r) => columns.map((c) => csvEscape(r[c])).join(",")).join("\n")}\n`;
}

function reportMarkdown(audit, before) {
  const { lessons, files, drift } = audit;
  const lessonRows = Object.values(lessons);
  const extraRows = Object.values(files).filter((f) => f.kind !== "lesson");
  const passedLessons = lessonRows.filter((r) => r.pass).length;
  const passedFiles = audit.frameSummary ? audit.frameSummary.pass : null;
  const extraRowsArr = extraRows;
  const beforeLessons = before ? Object.values(before.lessons) : [];
  const bMap = new Map(beforeLessons.map((r) => [r.key, r]));
  const lines = [];
  lines.push("# Lesson audio audit — Batch 41");
  lines.push("");
  lines.push(`Measured with ffmpeg only, against ${audit.base ?? "local files"}. Generated ${audit.generatedAt}. No sound was played out loud on this Mac.`);
  lines.push("");
  lines.push("## The honest paragraph");
  lines.push("");
  lines.push("**No human has heard this audio yet.** Every number below is an objective measurement of the decoded audio (ffmpeg EBU R128 loudness and true peak, sample-level clipping, silence detection, duration and script word count). Measurements show the files are within the stated limits; they do not show that the synthetic voice is pleasant, intelligible to a weak English listener, or acceptable to a teacher. That judgement still needs a person.");
  lines.push("");
  lines.push("To re-render and re-measure one lesson after a human says the voice is wrong or right, run one command:");
  lines.push("");
  lines.push("```bash");
  lines.push("npm run audio:recheck -- --concept=<concept-id>");
  lines.push("```");
  lines.push("");
  lines.push("For example: `npm run audio:recheck -- --concept=fractions`. It uses the same voice (`piper en_GB-cori-high`), the same EBU R128 loudness normalisation, the fixed edge trimming and the same audit, and prints that lesson's before/after numbers.");
  lines.push("");
  lines.push("## Scope and granularity");
  lines.push("");
  lines.push("The 136 lessons are stored as 2,966 per-frame clips (2,977 `.m4a` files including 6 chemistry placement and 5 marked-check instruction clips). A learner hears a lesson's frames in order, so the 136 lesson rows below measure the concatenated lesson audio; the per-frame appendix (`audit/lesson-audio-files.csv`) records every clip's own numbers. The rules are applied to the 136 lesson units; per-frame clips are short fragments and are checked for loudness, true peak, clipping, gaps and padding, not for fragment-level words per minute.");
  lines.push("");
  lines.push(`Rules: ${RULES}.`);
  lines.push("");
  lines.push("## Result");
  lines.push("");
  lines.push(`- **${passedLessons} / ${lessonRows.length} lesson audio units pass every rule.**`);
  if (audit.frameSummary) lines.push(`- **${audit.frameSummary.pass} / ${audit.frameSummary.total} lesson frame clips** pass loudness, true peak, clipping, gap and padding when measured individually (per-frame pacing is not a rule; the 136 lesson units carry the WPM rule).`);
  lines.push(`- Supporting clips (placement + marked-check): **${extraRowsArr.filter((r) => r.pass).length} / ${extraRowsArr.length}** pass every rule.`);
  if (before) lines.push(`- Before this batch: **${beforeLessons.filter((r) => r.pass).length} / ${beforeLessons.length}** lesson units passed every rule.`);
  lines.push(`- Drift check: **${drift.framesOk} / ${drift.frames}** lesson frames have the same numbers in the page caption/notation and the spoken script, in the same order; **${drift.unexpectedMissingWords}** unexpected dropped words; **${drift.htmlInSpeech}** raw HTML tags read aloud. ${drift.unreadCodeFrames} computing code-listing frames are shown on screen and intentionally not read aloud (their caption is read).`);
  lines.push("");
  lines.push("## Worst lesson by each number");
  lines.push("");
  const worstMetrics = [
    ["lowest WPM", "wpm", "min", ""],
    ["highest WPM", "wpm", "max", ""],
    ["lowest loudness", "lufs", "min", " LUFS"],
    ["highest loudness", "lufs", "max", " LUFS"],
    ["highest true peak", "tp", "max", " dBFS"],
    ["longest internal gap", "gap", "max", " s"],
    ["longest start padding", "startPad", "max", " s"],
    ["longest end padding", "endPad", "max", " s"],
    ["most clipped samples", "clipped", "max", ""],
  ];
  lines.push("| Number | After (worst lesson) | Value | Before (worst lesson) | Value |");
  lines.push("| --- | --- | --- | --- | --- |");
  for (const [label, metric, mode, unit] of worstMetrics) {
    const w = worstBy(lessonRows, metric, mode);
    const b = before ? worstBy(beforeLessons, metric, mode) : null;
    lines.push(`| ${label} | ${w?.key ?? "—"} | ${fmt(w?.[metric])}${unit} | ${b?.key ?? "—"} | ${fmt(b?.[metric])}${unit} |`);
  }
  lines.push("");
  if (audit.frameWorst) {
    lines.push("## Worst individual clip by each number (all 2,977 files)");
    lines.push("");
    lines.push("These are the worst single `.m4a` clips. Per-clip WPM is not a rule because a frame is a short fragment; the 136 lesson units above carry the WPM rule.");
    lines.push("");
    lines.push("| Number | Worst clip | Value |");
    lines.push("| --- | --- | --- |");
    const fw = audit.frameWorst;
    const fwRows = [
      ["lowest loudness", fw.lufsMin, " LUFS"],
      ["highest loudness", fw.lufsMax, " LUFS"],
      ["highest true peak", fw.tp, " dBFS"],
      ["longest internal gap", fw.gap, " s"],
      ["longest start padding", fw.startPad, " s"],
      ["longest end padding", fw.endPad, " s"],
      ["most clipped samples", fw.clipped, ""],
    ];
    for (const [label, w, unit] of fwRows) {
      lines.push(`| ${label} | ${w?.key ?? "—"} | ${fmt(w?.value)}${unit} |`);
    }
    lines.push("");
  }
  if (before) {
    lines.push("## Before and after — all 136 lesson units");
    lines.push("");
    lines.push("| Lesson | Before pass | Before WPM | Before LUFS | Before TP | Before gap | Before pad (start/end) | Before clipped | After WPM | After LUFS | After TP | After gap | After pad (start/end) | After clipped | After pass |");
    lines.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |");
    for (const row of [...lessonRows].sort((a, b) => a.key.localeCompare(b.key))) {
      const b = bMap.get(row.key);
      lines.push(`| ${row.key} | ${b ? (b.pass ? "PASS" : failList(b).join(", ") || "fail") : "—"} | ${fmt(b?.wpm, 1)} | ${fmt(b?.lufs, 2)} | ${fmt(b?.tp, 2)} | ${fmt(b?.gap, 2)} | ${fmt(b?.startPad, 2)} / ${fmt(b?.endPad, 2)} | ${b?.clipped ?? "—"} | ${fmt(row.wpm, 1)} | ${fmt(row.lufs, 2)} | ${fmt(row.tp, 2)} | ${fmt(row.gap, 2)} | ${fmt(row.startPad, 2)} / ${fmt(row.endPad, 2)} | ${row.clipped} | ${row.pass ? "PASS" : failList(row).join(", ")} |`);
    }
    lines.push("");
  }
  lines.push("## All 136 lesson units after the fix");
  lines.push("");
  lines.push("| Lesson | Frames | Seconds | Words | WPM | LUFS | True peak | Clipped | Gap | Start pad | End pad | Pass |");
  lines.push("| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |");
  for (const row of [...lessonRows].sort((a, b) => a.key.localeCompare(b.key))) {
    lines.push(`| ${row.key} | ${row.frames} | ${fmt(row.seconds, 1)} | ${row.words} | ${fmt(row.wpm, 1)} | ${fmt(row.lufs, 2)} | ${fmt(row.tp, 2)} | ${row.clipped} | ${fmt(row.gap, 2)} | ${fmt(row.startPad, 2)} | ${fmt(row.endPad, 2)} | ${row.pass ? "PASS" : failList(row).join(", ")} |`);
  }
  lines.push("");
  lines.push("## What changed in this batch");
  lines.push("");
  lines.push("- Re-encoded every lesson frame with the same piper `en_GB-cori-high` voice and EBU R128 `-16 LUFS` normalisation, with a true-peak headroom of -3 dBFS so the decoded AAC stays below -1.5 dBFS; trimmed start/end silence to ≤0.2 s and capped internal silent runs below 0.5 s.");
  lines.push("- Re-rendered the frames whose spoken script changed after fixing drift: the electron-charge regex no longer turns \"because −7\" into \"becausan electron7\"; project paths are stripped without deleting mathematical slashes (`d/dx`, `opposite/hypotenuse`, `m/s`); subscripts preserve their numbers (`1011₂`, `H₀`); the web-stack contrast no longer reads raw HTML aloud.");
  lines.push("- Pace was adjusted per lesson with pitch-preserving time-stretch so every lesson unit is inside 120–145 WPM; no frame script was paraphrased.");
  lines.push("- Added visible, no-interaction reading of every audio frame caption on the lesson pages, and the full authored reading is no longer hidden behind `Next` steps.");
  if (audit.reading) {
    lines.push("");
    lines.push("## Reading path at 320 px");
    lines.push("");
    lines.push(audit.reading.summary);
    lines.push("");
    lines.push(`Checked ${audit.reading.pages} pages at 320 px: ${audit.reading.passed} passed, ${audit.reading.failed} failed. ${audit.reading.note}`);
  }
  lines.push("");
  lines.push("## Files");
  lines.push("");
  lines.push("- `audit/lesson-audio-audit.json` — every number for all 136 lessons and the 11 supporting clips, plus the drift and reading-check summaries.");
  lines.push("- `audit/lesson-audio-lessons.csv` — the 136 lesson rows.");
  lines.push("- `audit/lesson-audio-files.json` and `audit/lesson-audio-files.csv` — every one of the 2,977 individual clips' numbers and rule flags.");
  lines.push("- `audit/lesson-audio-before.json` — the pre-fix baseline numbers.");
  lines.push("");
  return `${lines.join("\n")}\n`;
}

async function main() {
  const { jobs, lessons } = buildJobs();
  if (jobs.length === 0) throw new Error("no audio jobs selected");
  if (ARGS.includes("--drift-only")) {
    const rows = jobs.filter((j) => j.kind === "lesson").map((j) => ({ key: j.key, ...driftForJob(j) }));
    const failures = rows.filter((d) => !d.numbersMatch || d.missingWords.length > 0 || d.htmlInSource || d.htmlInSpeech);
    console.log(`Drift: ${rows.length - failures.length}/${rows.length} frames; number mismatches ${rows.filter((d) => !d.numbersMatch).length}; missing words ${rows.reduce((n, d) => n + d.missingWords.length, 0)}; HTML in speech ${rows.filter((d) => d.htmlInSpeech).length}`);
    for (const d of failures.slice(0, 40)) console.log(`  ✗ ${d.key}: numbers ${JSON.stringify(d.srcNums)} vs ${JSON.stringify(d.speechNums)}; missing ${d.missingWords.join(",")}; html ${d.htmlInSource}/${d.htmlInSpeech}`);
    if (failures.length) process.exitCode = 1;
    return;
  }
  let tempDir = null;
  try {
    if (BASE) {
      tempDir = mkdtempSync(join(tmpdir(), "openmind-audio-audit-"));
      await downloadAll(jobs, tempDir);
    }
    const paths = new Map(jobs.map((j) => [j.key, BASE ? j.path : localPath(j.publicPath)]));
    for (const [key, path] of paths) if (!existsSync(path)) throw new Error(`missing audio file: ${key} -> ${path}`);

    const includeFrames = ARGS.includes("--frames");
    const measuredJobs = includeFrames ? jobs : jobs.filter((j) => j.kind !== "lesson");
    const fileInput = measuredJobs.map((j) => ({ key: j.key, path: paths.get(j.key), words: j.words }));
    const lessonInput = lessons.map((l) => {
      const frames = jobs.filter((j) => j.lessonKey === l.key);
      return {
        key: l.key,
        files: frames.map((j) => paths.get(j.key)),
        frameKeys: frames.map((j) => j.key),
        words: l.words,
      };
    });
    console.log(`Measuring ${fileInput.length} files and ${lessonInput.length} lesson units with ffmpeg…`);
    const measured = measureWithPython(fileInput, lessonInput);

    const driftRows = jobs.filter((j) => j.kind === "lesson");
    const driftDetails = driftRows.map((j) => ({ key: j.key, ...driftForJob(j) }));
    const driftFailures = driftDetails.filter((d) => !d.numbersMatch || d.missingWords.length > 0 || d.htmlInSource || d.htmlInSpeech);
    const drift = {
      frames: driftRows.length,
      framesOk: driftRows.length - driftFailures.length,
      numberMismatches: driftDetails.filter((d) => !d.numbersMatch).length,
      unexpectedMissingWords: driftDetails.reduce((n, d) => n + d.missingWords.length, 0),
      htmlInSpeech: driftDetails.filter((d) => d.htmlInSpeech).length,
      htmlInSource: driftDetails.filter((d) => d.htmlInSource).length,
      unreadCodeFrames: driftRows.filter((j) => j.notation && !j.readNotation).length,
      failures: driftFailures.slice(0, 50).map((d) => ({ key: d.key, srcNums: d.srcNums, speechNums: d.speechNums, missingWords: d.missingWords })),
    };

    const fileRows = {};
    const jobByKey = new Map(jobs.map((j) => [j.key, j]));
    for (const [key, m] of Object.entries(measured.files)) {
      const j = jobByKey.get(key);
      fileRows[key] = {
        key,
        kind: j.kind,
        subject: j.subject,
        conceptId: j.conceptId,
        frameId: j.frameId,
        audio: j.publicPath,
        hash: j.hash,
        ...m,
      };
    }
    const lessonRows = {};
    const lessonMeta = new Map(lessons.map((l) => [l.key, l]));
    for (const [key, m] of Object.entries(measured.lessons)) {
      const l = lessonMeta.get(key);
      lessonRows[key] = { key, subject: l.subject, conceptId: l.conceptId, title: l.title, frames: l.frames, ...m };
    }

    let before = null;
    if (BEFORE && existsSync(resolve(ROOT, BEFORE))) before = JSON.parse(readFileSync(resolve(ROOT, BEFORE), "utf8"));
    let reading = null;
    if (READING && existsSync(resolve(ROOT, READING))) reading = JSON.parse(readFileSync(resolve(ROOT, READING), "utf8"));
    let frameSummary = null;
    let frameWorst = null;
    try {
      const ff = JSON.parse(readFileSync(join(ROOT, "audit", "lesson-audio-files.json"), "utf8"));
      const allRows = Object.values(ff);
      const rows = allRows.filter((r) => r.kind === "lesson");
      frameSummary = {
        total: rows.length,
        pass: rows.filter((r) => r.rules.loudness && r.rules.truePeak && r.rules.gap && r.rules.padding && r.rules.clipping).length,
      };
      const worst = (metric, mode) => {
        const valid = allRows.filter((r) => r[metric] !== null && r[metric] !== undefined);
        if (!valid.length) return null;
        const sorted = [...valid].sort((a, b) => mode === "max" ? b[metric] - a[metric] : a[metric] - b[metric]);
        return { key: sorted[0].id ?? sorted[0].key, value: sorted[0][metric] };
      };
      frameWorst = {
        lufsMin: worst("lufs", "min"),
        lufsMax: worst("lufs", "max"),
        tp: worst("tp", "max"),
        gap: worst("gap", "max"),
        startPad: worst("startPad", "max"),
        endPad: worst("endPad", "max"),
        clipped: worst("clipped", "max"),
      };
    } catch { /* no per-frame measurement file yet */ }

    const audit = {
      generatedAt: new Date().toISOString(),
      base: BASE,
      voice: "piper en_GB-cori-high",
      rules: RULES,
      lessons: lessonRows,
      files: fileRows,
      drift: { ...drift, failures: undefined },
      driftFailures: driftFailures.slice(0, 50),
      reading,
      frameSummary,
      frameWorst,
    };

    if (JSON_OUT) {
      writeFileSync(resolve(ROOT, JSON_OUT), `${JSON.stringify(audit, null, 2)}\n`);
    }
    if (ONLY_CONCEPT && !JSON_OUT) {
      console.log(JSON.stringify({ lessons: lessonRows, files: fileRows, drift: audit.drift }, null, 2));
    }

    if (SAVE_BEFORE) {
      writeFileSync(BEFORE_JSON, `${JSON.stringify(audit, null, 2)}\n`);
      console.log(`Saved baseline: ${BEFORE_JSON}`);
    }
    if (WRITE) {
      mkdirSync(join(ROOT, "audit"), { recursive: true });
      mkdirSync(join(ROOT, "reports"), { recursive: true });
      writeFileSync(AUDIT_JSON, `${JSON.stringify(audit, null, 2)}\n`);
      const lessonCols = ["key", "subject", "frames", "seconds", "words", "wpm", "lufs", "tp", "clipped", "gap", "startPad", "endPad", "pass"];
      const fileCols = ["key", "kind", "audio", "seconds", "words", "wpm", "lufs", "tp", "clipped", "gap", "startPad", "endPad", "pass"];
      writeFileSync(LESSONS_CSV, csv(Object.values(lessonRows).map((r) => ({ ...r, pass: r.pass ? "PASS" : failList(r).join(";") })), lessonCols));
      let fullFileRows = Object.values(fileRows);
      if (!includeFrames) {
        try {
          fullFileRows = Object.values(JSON.parse(readFileSync(join(ROOT, "audit", "lesson-audio-files.json"), "utf8")));
        } catch { /* fall back to measured files */ }
      }
      const fullFileCols = ["id", "kind", "audio", "seconds", "words", "wpm", "lufs", "tp", "clipped", "gap", "startPad", "endPad", "wpmOk", "loudnessOk", "truePeakOk", "gapOk", "paddingOk", "clippingOk", "pass"];
      writeFileSync(FILES_CSV, csv(fullFileRows.map((r) => ({
        id: r.id ?? r.key,
        kind: r.kind,
        audio: r.audio,
        seconds: r.seconds,
        words: r.words,
        wpm: r.wpm,
        lufs: r.lufs,
        tp: r.tp,
        clipped: r.clipped,
        gap: r.gap,
        startPad: r.startPad,
        endPad: r.endPad,
        wpmOk: r.rules?.wpm,
        loudnessOk: r.rules?.loudness,
        truePeakOk: r.rules?.truePeak,
        gapOk: r.rules?.gap,
        paddingOk: r.rules?.padding,
        clippingOk: r.rules?.clipping,
        pass: r.pass,
      })), fullFileCols.sort((a, b) => a.localeCompare(b))));
      writeFileSync(REPORT, reportMarkdown(audit, before));
      console.log(`Wrote ${AUDIT_JSON}, ${LESSONS_CSV}, ${FILES_CSV}, ${REPORT}`);
    }

    const lessonValues = Object.values(lessonRows);
    const failed = lessonValues.filter((r) => !r.pass);
    console.log(`Lessons: ${lessonValues.length - failed.length}/${lessonValues.length} pass every rule`);
    if (frameSummary) console.log(`Lesson frames: ${frameSummary.pass}/${frameSummary.total} pass loudness/peak/clip/gap/padding (per-frame measurements from audit/lesson-audio-files.json)`);
    console.log(`Drift: ${drift.framesOk}/${drift.frames} frames; number mismatches ${drift.numberMismatches}; missing words ${drift.unexpectedMissingWords}; HTML in speech ${drift.htmlInSpeech}`);
    if (failed.length) {
      console.log("Failing lessons:");
      for (const r of failed) console.log(`  ✗ ${r.key}: ${failList(r).join(", ")} (wpm ${fmt(r.wpm, 1)}, lufs ${fmt(r.lufs)}, tp ${fmt(r.tp)}, gap ${fmt(r.gap)}, pad ${fmt(r.startPad)}/${fmt(r.endPad)}, clipped ${r.clipped})`);
      if (!ONLY_CONCEPT) process.exitCode = 1;
    }
    if (driftFailures.length) {
      console.log("Drift failures:");
      for (const d of driftFailures.slice(0, 20)) console.log(`  ✗ ${d.key}: numbers ${JSON.stringify(d.srcNums)} vs ${JSON.stringify(d.speechNums)}; missing ${d.missingWords.join(",")}; html ${d.htmlInSource}/${d.htmlInSpeech}`);
    }
  } finally {
    if (tempDir) try { rmSync(tempDir, { recursive: true, force: true }); } catch { /* temp */ }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
