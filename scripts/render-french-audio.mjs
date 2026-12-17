#!/usr/bin/env node
// Render the 24 French draft lessons' spoken frames with the French piper
// voice rhasspy/piper-voices fr_FR/siwis medium (espeak-ng French phonemes).
// One model load synthesises every frame, then scripts/process-lesson-audio.py
// applies the same frame rules as the English audio: trim/pad 0.05/0.10 s, cap
// gaps at 0.28 s, one pitch-preserving atempo per lesson to ~134 WPM, EBU R128
// -16 LUFS, true peak below -1.5 dBFS, no clipping. Nothing is played aloud.
//
// Output: public/audio/fr/<subject>/<concept>/<frame>.m4a and
// audit/french-audio.json.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
compileEngines();

const CFG = require("../.verify/lesson-audio-config.js");
const N = require("../.verify/lesson-audio.js");
const F = require("../.verify/lesson-audio-frames.js");
const P = require("../.verify/lesson-plans.js");
const FR = require("../.verify/lessons/authored/fr/index.js");
const CONFIG = CFG.LESSON_AUDIO_CONFIG;
const MODEL = resolve(process.env.PIPER_MODEL || "/tmp/piper-fr/fr_FR-siwis-medium.onnx");
const PYTHON = process.env.PYTHON || "/tmp/piper-vi-env/bin/python";
const REPORT = join(ROOT, "audit", "french-audio.json");
const DRY = process.argv.includes("--dry-run");
const SAMPLE = process.argv.find((a) => a.startsWith("--sample="))?.split("=")[1] ?? null;
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.split("=")[1] ?? null;
const MERGE = process.argv.includes("--merge");
const TARGET_WPM = Number(process.env.TARGET_WPM || 134);
const TP_TARGET = Number(process.env.TP_TARGET || -3.0);
const LUFS_TARGET = Number(process.env.LUFS_TARGET || CONFIG.loudness.integratedLufs);

if (!existsSync(MODEL)) {
  console.error(`Missing piper French model: ${MODEL}`);
  process.exit(1);
}

// ── Spoken French normalisation (for the TTS model only) ───────────────────
const UNITS = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf"];
const TEENS = ["dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf"];
const TENS = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante", "soixante", "quatre-vingt", "quatre-vingt"];

function under100(n) {
  if (n < 10) return UNITS[n];
  if (n < 20) return TEENS[n - 10];
  if (n < 70) {
    const t = Math.floor(n / 10);
    const u = n % 10;
    if (u === 0) return TENS[t];
    if (u === 1) return `${TENS[t]} et un`;
    return `${TENS[t]}-${UNITS[u]}`;
  }
  if (n < 80) {
    const u = n - 60;
    if (u === 11) return "soixante et onze";
    return `soixante-${TEENS[u - 10]}`;
  }
  const u = n - 80;
  if (u === 0) return "quatre-vingts";
  return `quatre-vingt-${u < 10 ? UNITS[u] : TEENS[u - 10]}`;
}

function under1000(n) {
  if (n < 100) return under100(n);
  const h = Math.floor(n / 100);
  const rest = n % 100;
  if (h === 1) return rest ? `cent ${under100(rest)}` : "cent";
  return `${UNITS[h]} cent${rest === 0 ? "s" : ""}${rest ? ` ${under100(rest)}` : ""}`;
}

function integerWords(value) {
  let n = Math.floor(Number(value) || 0);
  if (n === 0) return "zéro";
  if (n < 0) return `moins ${integerWords(-n)}`;
  if (n < 1000) return under1000(n);
  if (n < 1_000_000) {
    const thousands = Math.floor(n / 1000);
    const rest = n % 1000;
    const head = thousands === 1 ? "mille" : `${integerWords(thousands)} mille`;
    return rest ? `${head} ${under1000(rest)}` : head;
  }
  if (n < 1_000_000_000) {
    const millions = Math.floor(n / 1_000_000);
    const rest = n % 1_000_000;
    const head = millions === 1 ? "un million" : `${integerWords(millions)} millions`;
    return rest ? `${head} ${integerWords(rest)}` : head;
  }
  return String(n);
}

function numberWords(value) {
  let s = String(value).replace(/\u00a0/g, "").trim();
  s = s.replace(/^(\d{1,3})(?: (\d{3}))+$/, (m) => m.replace(/ /g, ""));
  if (!/[.,]/.test(s)) return integerWords(s);
  const at = s.search(/[.,]/);
  const whole = s.slice(0, at) || "0";
  const frac = s.slice(at + 1);
  const fracWords = [...frac].map((d) => UNITS[Number(d)] ?? "zéro").join(" ");
  return `${integerWords(whole)} virgule ${fracWords}`;
}

const DENOMINATORS = {
  2: "demi",
  3: "tiers",
  4: "quart",
  5: "cinquième",
  6: "sixième",
  8: "huitième",
  10: "dixième",
  12: "douzième",
  20: "vingtième",
  100: "centième",
};

function fractionWords(num, den) {
  const n = Number(num);
  const d = Number(den);
  const base = DENOMINATORS[d];
  if (!base) return `${integerWords(n)} sur ${integerWords(d)}`;
  if (n === 1) return d === 2 ? "un demi" : `un ${base}`;
  const plural = base.endsWith("s") ? base : base === "demi" ? "demis" : `${base}s`;
  return `${integerWords(n)} ${plural}`;
}

function mixedWords(whole, num, den) {
  return `${integerWords(whole)} et ${fractionWords(num, den)}`;
}

function normalizeForPiper(text) {
  let s = text;
  s = s.replace(/</g, " inférieur à ").replace(/>/g, " supérieur à ");
  s = s.replace(/⁄/g, "/");
  s = s.replace(/\b(\d+)\s+(\d+)\s*\/\s*(\d+)\b/g, (_m, a, b, c) => mixedWords(a, b, c));
  s = s.replace(/\b(\d+)\s*\/\s*(\d+)\b/g, (_m, a, b) => fractionWords(a, b));
  s = s.replace(/(\d+(?:[.,]\d+)?)\s*%/g, (_m, v) => `${numberWords(v)} pour cent`);
  s = s.replace(/£\s*(\d+(?:[.,]\d+)?)/g, (_m, v) => `${numberWords(v)} livres`);
  s = s.replace(/€\s*(\d+(?:[.,]\d+)?)/g, (_m, v) => `${numberWords(v)} euros`);
  s = s.replace(/\$\s*(\d+(?:[.,]\d+)?)/g, (_m, v) => `${numberWords(v)} dollars`);
  s = s.replace(/\b(\d{1,3})((?: \d{3})+)\b/g, (_m, head, groups) => head + groups.replace(/ /g, ""));
  // A coefficient next to a letter, such as 5x or 4ac, is spoken as a number
  // followed by the letter, not dropped by the character cleanup.
  s = s.replace(/(\d+)([a-zA-Z])/g, (_m, n, letter) => `${numberWords(n)} ${letter}`);
  // "1 mol" is "une mole"; "1 molécule" is "une molécule".
  s = s.replace(/\b1\s+(molécule|partie|unité|livre|fois|mole|boîte|tas)\b/g, "une $1");
  s = s.replace(/\b1\s+(mol|gramme|kilogramme|litre|mètre|centimètre|millimètre|décimètre|kilojoule|joule|volt|ampère|ohm|degré|euro|dollar|atome|carbone|hydrogène|oxygène|sodium|électron|proton|neutron|ion|nombre|exemple|pas|carré|triangle|rectangle)\b/g, "un $1");
  s = s.replace(/\b\d+(?:[.,]\d+)?\b/g, (v) => numberWords(v));
  s = s.replace(/\)\s*\(/g, ") fois (");
  s = s.replace(/([a-zA-Z0-9])\(/g, "$1 fois (");
  s = s.replace(/\s*\/\s*/g, " sur ");
  s = s.replace(/[–—]/g, " ");
  s = s.replace(/[’]/g, "'");
  s = s.replace(/[()\[\]{}"«»]/g, " ");
  s = s.replace(/[^a-zA-ZàâäçéèêëîïôöùûüÿœæÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŸŒÆ'\s.,;:?!-]/g, " ");
  return s
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:?!])/g, "$1")
    .replace(/\.{2,}/g, ".")
    .trim();
}

const hash = (text) => createHash("sha1").update(text).digest("hex").slice(0, 16);
let jobs = [];

for (const lesson of FR.FRENCH_LESSONS) {
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  const frames = F.audioFramesFor(lesson, figure, "fr");
  if (frames.length === 0) {
    console.error(`No French audio frames for ${lesson.conceptId}`);
    process.exit(1);
  }
  for (const frame of frames) {
    const text = frame.speech;
    const ttsText = normalizeForPiper(text);
    jobs.push({
      id: `fr/${lesson.subject}/${lesson.conceptId}/${frame.id}`,
      key: `${lesson.subject}/${lesson.conceptId}/${frame.id}`,
      kind: "lesson",
      subject: lesson.subject,
      conceptId: lesson.conceptId,
      frameId: frame.id,
      text,
      ttsText,
      words: N.wordCount(ttsText),
      hash: hash(ttsText),
      publicPath: frame.audio,
    });
  }
}

for (const subject of CFG.AUDIO_SUBJECTS) {
  const text = CFG.markedCheckInstructions(subject, "fr");
  const ttsText = normalizeForPiper(text);
  jobs.push({
    id: `fr/${subject}/instructions/marked-check`,
    key: `${subject}/instructions/marked-check`,
    kind: "instructions",
    subject,
    conceptId: "instructions",
    frameId: "marked-check",
    text,
    ttsText,
    words: N.wordCount(ttsText),
    hash: hash(ttsText),
    publicPath: CFG.markedCheckAudio(subject, "fr"),
  });
}

if (ONLY) jobs = jobs.filter((job) => job.id === ONLY || job.id.includes(ONLY));
if (jobs.length === 0) {
  console.error(`No French audio job matches ${ONLY}`);
  process.exit(1);
}

const bad = jobs.filter(
  (job) =>
    !job.ttsText ||
    /\d/.test(job.ttsText) ||
    /[^a-zA-ZàâäçéèêëîïôöùûüÿœæÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŸŒÆ'\s.,;:?!-]/.test(job.ttsText),
);
if (bad.length > 0) {
  console.error(`Normalisation left unsupported characters in ${bad.length} frame(s):`);
  for (const job of bad.slice(0, 10)) console.error(`  ${job.id}: ${JSON.stringify(job.ttsText)}`);
  process.exit(1);
}

const badGrammar = jobs.filter(
  (job) =>
    /\b(propane|méthane|glucose|eau|dioxygène|dioxyde de carbone|peroxyde d'hydrogène|chlorure d'hydrogène|dihydrogène)\s+\1\b/i.test(job.ttsText) ||
    /\bun (moles|molécules|électrons|atomes)\b/i.test(job.ttsText) ||
    /\b(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|\d+) (eau|dioxygène|dioxyde de carbone|dihydrogène|méthane|propane|glucose)\b/i.test(job.ttsText) ||
    /\b(de eau|de dioxyde de carbone\s+2)\b/i.test(job.ttsText),
);
if (badGrammar.length > 0) {
  console.error(`French spoken form left ${badGrammar.length} ungrammatical frame(s):`);
  for (const job of badGrammar.slice(0, 10)) console.error(`  ${job.id}: ${JSON.stringify(job.ttsText)}`);
  process.exit(1);
}

if (DRY) {
  console.log(`French audio dry run: ${jobs.length} frames (${jobs.length - CFG.AUDIO_SUBJECTS.length} lesson frames + ${CFG.AUDIO_SUBJECTS.length} instruction clips)`);
  console.log(`lessons=${FR.FRENCH_LESSONS.length} subjects=${CFG.AUDIO_SUBJECTS.length}`);
  const sample = SAMPLE ? jobs.filter((job) => job.id.includes(SAMPLE)) : jobs;
  for (const job of sample.slice(0, 8)) console.log(`- ${job.id}\n  page: ${job.text}\n  tts : ${job.ttsText}`);
  if (!SAMPLE) for (const job of jobs.filter((j) => j.conceptId === "instructions").slice(0, 1)) console.log(`- ${job.id}\n  tts : ${job.ttsText}`);
  process.exit(0);
}

const workDir = join(tmpdir(), `openmind-fr-${process.pid}`);
mkdirSync(workDir, { recursive: true });
const jobFile = join(workDir, "jobs.json");
const wavFor = (job) => join(workDir, `${job.id.replace(/\//g, "__")}.wav`);
writeFileSync(
  jobFile,
  JSON.stringify(jobs.map((job) => ({ id: job.id, text: job.ttsText, out: wavFor(job) }))),
  "utf8",
);

try {
  console.log(`Synthesising ${jobs.length} French frames with one piper pass (${MODEL}) …`);
  const piper = spawnSync(
    PYTHON,
    [
      join(ROOT, "scripts", "render-piper.py"),
      "--model",
      MODEL,
      "--jobs",
      jobFile,
      "--length-scale",
      String(CONFIG.piperLengthScale),
      "--silence",
      String(CONFIG.piperSentenceSilence),
    ],
    { stdio: "inherit", maxBuffer: 64 * 1024 * 1024 },
  );
  if (piper.status !== 0) throw new Error(`render-piper.py failed (${piper.status})`);

  const payload = {
    root: ROOT,
    targetWpm: TARGET_WPM,
    lufs: LUFS_TARGET,
    tp: TP_TARGET,
    jobs: jobs.map((job) => ({
      id: job.id,
      key: job.key,
      kind: job.kind,
      subject: job.subject,
      conceptId: job.conceptId,
      frameId: job.frameId,
      words: job.words,
      hash: job.hash,
      publicPath: job.publicPath,
      sourcePath: wavFor(job),
    })),
  };
  console.log(`Processing ${jobs.length} French clips to the English frame rules …`);
  const processed = spawnSync(PYTHON, [join(ROOT, "scripts", "process-lesson-audio.py")], {
    input: JSON.stringify(payload),
    stdio: ["pipe", "pipe", "inherit"],
    maxBuffer: 256 * 1024 * 1024,
    timeout: 30 * 60 * 1000,
  });
  if (processed.status !== 0) throw new Error(`process-lesson-audio.py failed (${processed.status})`);
  const result = JSON.parse(processed.stdout.toString());

  const framePass = (row, conceptId) =>
    Boolean(
      row.rules?.loudness &&
        row.rules?.truePeak &&
        row.rules?.gap &&
        row.rules?.padding &&
        row.rules?.clipping &&
        (conceptId === "instructions" ? row.rules?.wpm : true),
    );
  const frames = {};
  for (const job of jobs) {
    const row = result.files[job.id];
    if (!row) continue;
    frames[job.id] = {
      hash: job.hash,
      bytes: row.bytes,
      seconds: Number(row.seconds.toFixed(2)),
      audio: job.publicPath,
      subject: job.subject,
      conceptId: job.conceptId,
      words: job.words,
      ttsWords: N.wordCount(job.ttsText),
      wpm: row.wpm,
      lufs: row.lufs,
      tp: row.tp,
      clipped: row.clipped,
      gap: row.gap,
      startPad: row.startPad,
      endPad: row.endPad,
      rules: row.rules,
      pass: framePass(row, job.conceptId),
      factor: row.factor,
    };
  }

  const totalBytes = Object.values(frames).reduce((n, frame) => n + frame.bytes, 0);
  const totalSeconds = Object.values(frames).reduce((n, frame) => n + frame.seconds, 0);
  const report = {
    voice: "rhasspy/piper-voices fr_FR/siwis medium (piper French, espeak-ng fr phonemes)",
    model: "rhasspy/piper-voices/fr/fr_FR/siwis/medium",
    modelFile: "fr_FR-siwis-medium.onnx",
    license: "MIT (piper-voices repository metadata); voice card: https://huggingface.co/rhasspy/piper-voices/tree/main/fr/fr_FR/siwis/medium",
    engine: "piper (VITS, espeak-ng French phonemes)",
    language: "fr",
    format: {
      container: CONFIG.format,
      codec: CONFIG.codec,
      bitrate: CONFIG.bitrate,
      sampleRate: CONFIG.sampleRate,
      channels: CONFIG.channels,
    },
    clipCount: jobs.length,
    normalization:
      "French spoken form: symbols, units, formulae and equations written as French words; digits, decimals, fractions, percentages and currency written as spoken French words; unsupported characters replaced by spaces",
    unplayedByHuman: true,
    playNote: "Files measured with ffprobe and decoded with ffmpeg only; never played aloud on the rendering machine.",
    frames,
    lessons: result.lessons,
    failures: result.failures,
    totals: {
      lessons: FR.FRENCH_LESSONS.length,
      subjects: CFG.AUDIO_SUBJECTS.length,
      frames: jobs.length,
      lessonFrames: jobs.length - CFG.AUDIO_SUBJECTS.length,
      instructionClips: CFG.AUDIO_SUBJECTS.length,
      bytes: totalBytes,
      seconds: Math.round(totalSeconds * 1000) / 1000,
    },
    renderedAt: new Date().toISOString(),
  };
  if (MERGE && existsSync(REPORT)) {
    const previous = JSON.parse(readFileSync(REPORT, "utf8"));
    report.frames = { ...(previous.frames ?? {}), ...report.frames };
    report.lessons = { ...(previous.lessons ?? {}), ...report.lessons };
    report.failures = [
      ...(previous.failures ?? []).filter((failure) => !jobs.some((job) => job.id === failure.id)),
      ...(report.failures ?? []),
    ];
    const mergedFrames = Object.values(report.frames);
    report.clipCount = mergedFrames.length;
    report.totals = {
      ...previous.totals,
      frames: mergedFrames.length,
      lessonFrames: mergedFrames.filter((frame) => frame.conceptId !== "instructions").length,
      instructionClips: mergedFrames.filter((frame) => frame.conceptId === "instructions").length,
      bytes: mergedFrames.reduce((n, frame) => n + frame.bytes, 0),
      seconds: Math.round(mergedFrames.reduce((n, frame) => n + frame.seconds, 0) * 1000) / 1000,
    };
  }
  mkdirSync(dirname(REPORT), { recursive: true });
  writeFileSync(REPORT, `${JSON.stringify(report, null, 2)}\n`);

  if (result.failures?.length) {
    console.error(`Failures after processing: ${result.failures.length}`);
    for (const failure of result.failures.slice(0, 30)) {
      console.error(`  ✗ ${failure.id}: ${failure.failed?.join(", ")}`);
    }
    process.exitCode = 1;
  }
  const failedFrames = Object.values(frames).filter((frame) => !frame.pass).length;
  console.log(`✓ rendered ${jobs.length} French frames across ${FR.FRENCH_LESSONS.length} lessons (${totalBytes} bytes, ${totalSeconds.toFixed(1)} s)`);
  console.log(`✓ frame checks: ${jobs.length - failedFrames}/${jobs.length} pass`);
  if (failedFrames > 0) process.exitCode = 1;
} finally {
  try {
    rmSync(workDir, { recursive: true, force: true });
  } catch {
    /* best effort */
  }
}
