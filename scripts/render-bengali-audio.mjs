#!/usr/bin/env node
// Render the Bengali draft lessons' spoken sections with the offline piper
// Bengali model. One model load synthesises every frame, then ffmpeg converts
// each take to mono AAC at the same 32 kbps / 22.05 kHz budget as the English
// lesson audio. Output: public/audio/bn/<subject>/<concept>/<frame>.m4a.
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

const run = promisify(execFile);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
compileEngines();

const CFG = require("../.verify/lesson-audio-config.js");
const F = require("../.verify/lesson-audio-frames.js");
const BN = require("../.verify/lessons/authored/bn/index.js");
const CONFIG = CFG.LESSON_AUDIO_CONFIG;
const MODEL = resolve(process.env.PIPER_MODEL || "/tmp/piper-bn/bn_BD-google-medium.onnx");
const FORCE = process.argv.includes("--force");
const PYTHON = process.env.PYTHON || "/opt/homebrew/opt/python@3.11/bin/python3.11";
const REPORT = join(ROOT, "audit", "bengali-audio.json");

if (!existsSync(MODEL)) {
  console.error(`Missing piper Bengali model: ${MODEL}`);
  process.exit(1);
}

const jobs = [];
for (const lesson of BN.BENGALI_LESSONS) {
  const figure = F.audioFigureFor(lesson, null);
  const frames = F.audioFramesFor(lesson, figure, "bn");
  if (frames.length === 0) {
    console.error(`No Bengali audio frames for ${lesson.conceptId}`);
    process.exit(1);
  }
  for (const frame of frames) {
    jobs.push({
      id: `bn/${lesson.subject}/${lesson.conceptId}/${frame.id}`,
      subject: lesson.subject,
      conceptId: lesson.conceptId,
      frameId: frame.id,
      text: frame.speech,
      publicPath: frame.audio,
    });
  }
}
for (const subject of CFG.AUDIO_SUBJECTS) {
  jobs.push({
    id: `bn/${subject}/instructions/marked-check`,
    subject,
    conceptId: "instructions",
    frameId: "marked-check",
    text: CFG.markedCheckInstructions(subject, "bn"),
    publicPath: CFG.markedCheckAudio(subject, "bn"),
  });
}

const hash = (text) => createHash("sha1").update(text).digest("hex").slice(0, 16);
const outPath = (publicPath) => join(ROOT, "public", publicPath.replace(/^\//, ""));
const scratchFor = (id) => join(tmpdir(), `openmind-bn-${process.pid}-${id.replace(/[^a-zA-Z0-9-]/g, "-")}.wav`);
let previous = { frames: {}, lessons: {} };
try { previous = JSON.parse(readFileSync(REPORT, "utf8")); } catch { /* first run */ }
const stale = FORCE
  ? jobs
  : jobs.filter((job) => !existsSync(outPath(job.publicPath)) || previous.frames?.[job.id]?.hash !== hash(job.text));
console.log(`Synthesising ${stale.length} Bengali frames with one piper pass (${jobs.length - stale.length} unchanged) …`);
const jobFile = join(tmpdir(), `openmind-bn-jobs-${process.pid}.json`);
writeFileSync(jobFile, JSON.stringify(stale.map((job) => ({ id: job.id, text: job.text, out: scratchFor(job.id) }))), "utf8");
try {
  const { stdout, stderr } = await run(PYTHON, [
    join(ROOT, "scripts", "render-piper.py"),
    "--model", MODEL,
    "--jobs", jobFile,
    "--length-scale", String(CONFIG.piperLengthScale),
    "--silence", String(CONFIG.piperSentenceSilence),
  ], { maxBuffer: 32 * 1024 * 1024 });
  if (stdout?.trim()) console.log(stdout.trim());
  if (stderr?.trim()) console.log(stderr.trim());
} finally {
  try { unlinkSync(jobFile); } catch { /* best effort */ }
}

const loudness = `loudnorm=I=${CONFIG.loudness.integratedLufs}:TP=${CONFIG.loudness.truePeakDb}:LRA=${CONFIG.loudness.rangeLu}`;
const report = { voice: "bn_BD-google-medium (piper)", frames: { ...(previous.frames ?? {}) }, lessons: {}, renderedAt: new Date().toISOString() };
const failures = [];
let rendered = 0;
const queue = [...stale];

async function worker() {
  while (queue.length > 0) {
    const job = queue.shift();
    if (!job) return;
    const target = outPath(job.publicPath);
    const scratch = scratchFor(job.id);
    try {
      if (!existsSync(scratch)) throw new Error(`piper left no take at ${scratch}`);
      mkdirSync(dirname(target), { recursive: true });
      await run("ffmpeg", [
        "-hide_banner", "-loglevel", "error", "-y",
        "-i", scratch,
        "-ac", String(CONFIG.channels),
        "-ar", String(CONFIG.sampleRate),
        "-af", loudness,
        "-c:a", CONFIG.codec,
        "-b:a", CONFIG.bitrate,
        "-movflags", "+faststart",
        target,
      ], { maxBuffer: 8 * 1024 * 1024 });
      unlinkSync(scratch);
      const bytes = statSync(target).size;
      report.frames[job.id] = {
        hash: hash(job.text),
        bytes,
        audio: job.publicPath,
        subject: job.subject,
        conceptId: job.conceptId,
        words: job.text.trim().split(/\s+/).filter(Boolean).length,
      };
      const key = `${job.subject}/${job.conceptId}`;
      const bucket = report.lessons[key] ?? { subject: job.subject, conceptId: job.conceptId, frames: 0, bytes: 0 };
      bucket.frames += 1;
      bucket.bytes += bytes;
      report.lessons[key] = bucket;
      rendered += 1;
      if (rendered % 25 === 0) console.log(`  converted ${rendered}/${stale.length} …`);
    } catch (error) {
      failures.push(`${job.id}: ${error?.message ?? error}`);
      try { unlinkSync(scratch); } catch { /* best effort */ }
    }
  }
}

await Promise.all([worker(), worker(), worker(), worker()]);

// Rebuild per-lesson totals from every jobs entry so unchanged frames count too.
const totals = {};
for (const job of jobs) {
  const entry = report.frames[job.id];
  if (!entry) continue;
  const key = `${job.subject}/${job.conceptId}`;
  const bucket = totals[key] ?? { subject: job.subject, conceptId: job.conceptId, frames: 0, bytes: 0 };
  bucket.frames += 1;
  bucket.bytes += entry.bytes;
  totals[key] = bucket;
}
report.lessons = totals;
let overBudget = [];
for (const lesson of BN.BENGALI_LESSONS) {
  const bucket = report.lessons[`${lesson.subject}/${lesson.conceptId}`];
  if (!bucket) failures.push(`${lesson.subject}/${lesson.conceptId}: nothing rendered`);
  else if (bucket.bytes > CONFIG.maxLessonBytes) {
    overBudget.push(`${lesson.subject}/${lesson.conceptId}: ${(bucket.bytes / (1024 * 1024)).toFixed(2)} MB`);
  }
}
if (overBudget.length > 0) failures.push(...overBudget.map((line) => `${line} is over the 2.5 MB lesson limit`));
mkdirSync(dirname(REPORT), { recursive: true });
writeFileSync(REPORT, `${JSON.stringify(report, null, 2)}\n`);

if (failures.length > 0) {
  console.error("FAILURES");
  for (const failure of failures) console.error(`  ✗ ${failure}`);
  process.exit(1);
}
console.log(`✓ rendered ${rendered} updated Bengali frames across ${BN.BENGALI_LESSONS.length} lessons (${jobs.length} total frames in public/audio/bn)`);
