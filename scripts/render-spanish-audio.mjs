#!/usr/bin/env node
// Render the 24 Spanish draft lessons' spoken frames with the Spanish piper
// voice rhasspy/piper-voices es_ES/sharvard medium (espeak-ng Spanish phonemes).
// One model load synthesises every frame, then scripts/process-lesson-audio.py
// applies the same frame rules as the English audio: trim/pad 0.05/0.10 s, cap
// gaps at 0.28 s, one pitch-preserving atempo per lesson to ~134 WPM, EBU R128
// -16 LUFS, true peak below -1.5 dBFS, no clipping. Nothing is played aloud.
//
// Output: public/audio/es/<subject>/<concept>/<frame>.m4a and
// audit/spanish-audio.json.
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
const ES = require("../.verify/lessons/authored/es/index.js");
const CONFIG = CFG.LESSON_AUDIO_CONFIG;
const MODEL = resolve(process.env.PIPER_MODEL || "/tmp/piper-es/es_ES-sharvard-medium.onnx");
const PYTHON = process.env.PYTHON || "/tmp/piper-vi-env/bin/python";
const REPORT = join(ROOT, "audit", "spanish-audio.json");
const DRY = process.argv.includes("--dry-run");
const SAMPLE = process.argv.find((a) => a.startsWith("--sample="))?.split("=")[1] ?? null;
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.split("=")[1] ?? null;
const MERGE = process.argv.includes("--merge");
const TARGET_WPM = Number(process.env.TARGET_WPM || 134);
const TP_TARGET = Number(process.env.TP_TARGET || -3.0);
const LUFS_TARGET = Number(process.env.LUFS_TARGET || CONFIG.loudness.integratedLufs);

if (!existsSync(MODEL)) {
  console.error(`Missing piper Spanish model: ${MODEL}`);
  process.exit(1);
}

// ── Spoken Spanish normalisation (for the TTS model only) ───────────────────
const UNITS = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
const TEENS = ["diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve"];
const TWENTIES = ["veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"];
const TENS = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
const HUNDREDS = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];

function under100(n) {
  if (n < 10) return UNITS[n];
  if (n < 20) return TEENS[n - 10];
  if (n < 30) return TWENTIES[n - 20];
  const t = Math.floor(n / 10);
  const u = n % 10;
  return TENS[t] + (u ? ` y ${UNITS[u]}` : "");
}

function under1000(n) {
  if (n === 0) return "cero";
  if (n === 100) return "cien";
  const h = Math.floor(n / 100);
  const rest = n % 100;
  if (h === 0) return under100(rest);
  return HUNDREDS[h] + (rest ? ` ${under100(rest)}` : "");
}

function integerWords(value) {
  let n = Math.floor(Number(value) || 0);
  if (n === 0) return "cero";
  if (n < 0) return `menos ${integerWords(-n)}`;
  if (n < 1000) return under1000(n);
  if (n < 1_000_000) {
    const thousands = Math.floor(n / 1000);
    const rest = n % 1000;
    const head = thousands === 1 ? "mil" : `${under1000(thousands)} mil`;
    return rest ? `${head} ${under1000(rest)}` : head;
  }
  if (n < 1_000_000_000) {
    const millions = Math.floor(n / 1_000_000);
    const rest = n % 1_000_000;
    const head = millions === 1 ? "un millón" : `${integerWords(millions)} millones`;
    return rest ? `${head} ${integerWords(rest)}` : head;
  }
  return String(n);
}

function numberWords(value) {
  const s = String(value).replace(/\u00a0/g, "").trim();
  // English-style thousands commas in the source: 4,782 is four thousand.
  if (/^[1-9]\d{0,2}(?:,\d{3})+$/.test(s)) return integerWords(s.replace(/,/g, ""));
  const sep = s.includes(".") ? "." : s.includes(",") ? "," : null;
  if (!sep) return integerWords(s);
  const at = s.indexOf(sep);
  const whole = s.slice(0, at) || "0";
  const frac = s.slice(at + 1);
  const fracWords = frac.startsWith("0") || frac.length > 2
    ? [...frac].map((d) => UNITS[Number(d)] ?? "cero").join(" ")
    : integerWords(frac);
  return `${integerWords(whole)} coma ${fracWords}`;
}

const DENOMINATORS = {
  2: "medio",
  3: "tercio",
  4: "cuarto",
  5: "quinto",
  6: "sexto",
  8: "octavo",
  10: "décimo",
  12: "dozavo",
  20: "vigésimo",
  100: "centésimo",
};

function fractionWords(num, den) {
  const n = Number(num);
  const d = Number(den);
  const base = DENOMINATORS[d];
  if (!base) return `${integerWords(n)} entre ${integerWords(d)}`;
  if (n === 1) {
    if (d === 2) return "un medio";
    if (d === 3) return "un tercio";
    if (d === 4) return "un cuarto";
    if (d === 5) return "un quinto";
    if (d === 6) return "un sexto";
    if (d === 8) return "un octavo";
    if (d === 10) return "un décimo";
    if (d === 12) return "un dozavo";
    if (d === 20) return "un vigésimo";
    if (d === 100) return "un centésimo";
  }
  const plural = base.endsWith("o") ? `${base.slice(0, -1)}os` : `${base}s`;
  return `${integerWords(n)} ${plural}`;
}

function mixedWords(whole, num, den) {
  if (Number(num) === 1 && Number(den) === 2) return `${integerWords(whole)} y medio`;
  return `${integerWords(whole)} y ${fractionWords(num, den)}`;
}

function normalizeForPiper(text) {
  let s = text;
  s = s.replace(/</g, " menor que ").replace(/>/g, " mayor que ");
  s = s.replace(/\b(\d+)\s+(\d+)\s*\/\s*(\d+)\b/g, (_m, a, b, c) => mixedWords(a, b, c));
  s = s.replace(/\b(\d+)\s*\/\s*(\d+)\b/g, (_m, a, b) => fractionWords(a, b));
  s = s.replace(/(\d+(?:[.,]\d+)?)\s*%/g, (_m, v) => `${numberWords(v)} por ciento`);
  s = s.replace(/£\s*(\d+(?:[.,]\d+)?)/g, (_m, v) => `${numberWords(v)} libras`);
  s = s.replace(/€\s*(\d+(?:[.,]\d+)?)/g, (_m, v) => `${numberWords(v)} euros`);
  s = s.replace(/\$\s*(\d+(?:[.,]\d+)?)/g, (_m, v) => `${numberWords(v)} dólares`);
  s = s.replace(/\b([1-9]\d{0,2})((?:,\d{3})+)\b/g, (_m, head, groups) => head + groups.replace(/,/g, ""));
  // A coefficient next to a letter, such as 5x or 4ac, is spoken as a number
  // followed by the letter, not dropped by the character cleanup.
  s = s.replace(/(\d+)([a-zA-Z])/g, (_m, n, letter) => `${numberWords(n)} ${letter}`);
  // "1 mol" is "un mol", not "uno mol"; "1 molécula" is "una molécula".
  s = s.replace(/\b1\s+(molécula|libra|parte|vez|unidad|fórmula|sustancia)\b/g, "una $1");
  s = s.replace(/\b1\s+(mol|gramo|kilogramo|litro|metro|centímetro|milímetro|decímetro|kilojulio|julio|voltio|amperio|ohmio|grado|euro|dólar|átomo|carbono|hidrógeno|oxígeno|sodio|electrón|protón|neutrón|ion|número)\b/g, "un $1");
  s = s.replace(/\b\d+(?:[.,]\d+)?\b/g, (v) => numberWords(v));
  s = s.replace(/\)\s*\(/g, ") por (");
  s = s.replace(/([a-zA-Z0-9])\(/g, "$1 por (");
  s = s.replace(/\s*\/\s*/g, " entre ");
  s = s.replace(/[–—-]/g, " ");
  s = s.replace(/[()\[\]{}"']/g, " ");
  s = s.replace(/[^a-záéíóúüñA-ZÁÉÍÓÚÜÑ\s.,;:?!¡¿]/g, " ");
  return s
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:?!])/g, "$1")
    .replace(/\.{2,}/g, ".")
    .trim();
}

const hash = (text) => createHash("sha1").update(text).digest("hex").slice(0, 16);
let jobs = [];

for (const lesson of ES.SPANISH_LESSONS) {
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  const frames = F.audioFramesFor(lesson, figure, "es");
  if (frames.length === 0) {
    console.error(`No Spanish audio frames for ${lesson.conceptId}`);
    process.exit(1);
  }
  for (const frame of frames) {
    const text = frame.speech;
    const ttsText = normalizeForPiper(text);
    jobs.push({
      id: `es/${lesson.subject}/${lesson.conceptId}/${frame.id}`,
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
  const text = CFG.markedCheckInstructions(subject, "es");
  const ttsText = normalizeForPiper(text);
  jobs.push({
    id: `es/${subject}/instructions/marked-check`,
    key: `${subject}/instructions/marked-check`,
    kind: "instructions",
    subject,
    conceptId: "instructions",
    frameId: "marked-check",
    text,
    ttsText,
    words: N.wordCount(ttsText),
    hash: hash(ttsText),
    publicPath: CFG.markedCheckAudio(subject, "es"),
  });
}

if (ONLY) jobs = jobs.filter((job) => job.id === ONLY || job.id.includes(ONLY));
if (jobs.length === 0) {
  console.error(`No Spanish audio job matches ${ONLY}`);
  process.exit(1);
}

const bad = jobs.filter(
  (job) =>
    !job.ttsText ||
    /\d/.test(job.ttsText) ||
    /[^a-záéíóúüñA-ZÁÉÍÓÚÜÑ\s.,;:?!¡¿]/.test(job.ttsText),
);
if (bad.length > 0) {
  console.error(`Normalisation left unsupported characters in ${bad.length} frame(s):`);
  for (const job of bad.slice(0, 10)) console.error(`  ${job.id}: ${JSON.stringify(job.ttsText)}`);
  process.exit(1);
}

const badGrammar = jobs.filter(
  (job) =>
    /\b(propano|metano|glucosa|agua|oxígeno|dióxido de carbono)\s+\1\b/i.test(job.ttsText) ||
    /\buno (moles|gramos|litros|decímetros|centímetros|metros|kilojulios|julios|voltios|amperios|ohmios|moléculas)\b/i.test(job.ttsText) ||
    /\b(dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|\d+) (agua|oxígeno|dióxido de carbono|hidrógeno|metano|propano|glucosa)\b/i.test(job.ttsText) ||
    /\b(agua|oxígeno|dióxido de carbono)\s+2\b/i.test(job.ttsText),
);
if (badGrammar.length > 0) {
  console.error(`Spanish spoken form left ${badGrammar.length} ungrammatical frame(s):`);
  for (const job of badGrammar.slice(0, 10)) console.error(`  ${job.id}: ${JSON.stringify(job.ttsText)}`);
  process.exit(1);
}

if (DRY) {
  console.log(`Spanish audio dry run: ${jobs.length} frames (${jobs.length - CFG.AUDIO_SUBJECTS.length} lesson frames + ${CFG.AUDIO_SUBJECTS.length} instruction clips)`);
  console.log(`lessons=${ES.SPANISH_LESSONS.length} subjects=${CFG.AUDIO_SUBJECTS.length}`);
  const sample = SAMPLE ? jobs.filter((job) => job.id.includes(SAMPLE)) : jobs;
  for (const job of sample.slice(0, 8)) console.log(`- ${job.id}\n  page: ${job.text}\n  tts : ${job.ttsText}`);
  if (!SAMPLE) for (const job of jobs.filter((j) => j.conceptId === "instructions").slice(0, 1)) console.log(`- ${job.id}\n  tts : ${job.ttsText}`);
  process.exit(0);
}

const workDir = join(tmpdir(), `openmind-es-${process.pid}`);
mkdirSync(workDir, { recursive: true });
const jobFile = join(workDir, "jobs.json");
const wavFor = (job) => join(workDir, `${job.id.replace(/\//g, "__")}.wav`);
writeFileSync(
  jobFile,
  JSON.stringify(jobs.map((job) => ({ id: job.id, text: job.ttsText, out: wavFor(job) }))),
  "utf8",
);

try {
  console.log(`Synthesising ${jobs.length} Spanish frames with one piper pass (${MODEL}) …`);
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
  console.log(`Processing ${jobs.length} Spanish clips to the English frame rules …`);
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
    voice: "rhasspy/piper-voices es_ES/sharvard medium (piper Spanish, espeak-ng es phonemes)",
    model: "rhasspy/piper-voices/es_ES/sharvard/medium",
    modelFile: "es_ES-sharvard-medium.onnx",
    license: "MIT (piper-voices repository metadata); voice card: https://huggingface.co/rhasspy/piper-voices/tree/main/es/es_ES/sharvard/medium",
    engine: "piper (VITS, espeak-ng Spanish phonemes)",
    language: "es",
    format: {
      container: CONFIG.format,
      codec: CONFIG.codec,
      bitrate: CONFIG.bitrate,
      sampleRate: CONFIG.sampleRate,
      channels: CONFIG.channels,
    },
    clipCount: jobs.length,
    normalization:
      "Spanish spoken form: symbols, units, formulae and equations written as Spanish words; digits, decimals, fractions, percentages and currency written as spoken Spanish words; unsupported characters replaced by spaces",
    unplayedByHuman: true,
    playNote: "Files measured with ffprobe and decoded with ffmpeg only; never played aloud on the rendering machine.",
    frames,
    lessons: result.lessons,
    failures: result.failures,
    totals: {
      lessons: ES.SPANISH_LESSONS.length,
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
  console.log(`✓ rendered ${jobs.length} Spanish frames across ${ES.SPANISH_LESSONS.length} lessons (${totalBytes} bytes, ${totalSeconds.toFixed(1)} s)`);
  console.log(`✓ frame checks: ${jobs.length - failedFrames}/${jobs.length} pass`);
  if (failedFrames > 0) process.exitCode = 1;
} finally {
  try {
    rmSync(workDir, { recursive: true, force: true });
  } catch {
    /* best effort */
  }
}
