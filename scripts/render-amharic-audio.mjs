#!/usr/bin/env node
// Render the Amharic draft lessons' spoken sections with Meta MMS-TTS for
// Amharic, facebook/mms-tts-amh (CC BY-NC 4.0). One process loads the model
// once, synthesises every frame to 16 kHz WAV, then ffmpeg converts each take
// to mono AAC at the same 32 kbps / 22.05 kHz budget as the other lesson audio.
// Output: public/audio/am/<subject>/<concept>/<frame>.m4a.
//
// Requirements for the Python interpreter (set PYTHON or MMS_PYTHON):
// torch, transformers and uroman. Set HF_HOME to a cache with the model if the
// machine is offline. No audio is played on the machine.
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
const AM = require("../.verify/lessons/authored/am/index.js");
const CONFIG = CFG.LESSON_AUDIO_CONFIG;
const FORCE = process.argv.includes("--force");
const DRY = process.argv.includes("--dry-run");
const PYTHON = process.env.MMS_PYTHON || process.env.PYTHON || "python3";
const REPORT = join(ROOT, "audit", "amharic-audio.json");
const MODEL_ID = "facebook/mms-tts-amh";
const MODEL_LICENSE = "CC-BY-NC 4.0";
const MODEL_URL = "https://huggingface.co/facebook/mms-tts-amh";

const jobs = [];
for (const lesson of AM.AMHARIC_LESSONS) {
  const figure = F.audioFigureFor(lesson, null);
  const frames = F.audioFramesFor(lesson, figure, "am");
  if (frames.length === 0) {
    console.error(`No Amharic audio frames for ${lesson.conceptId}`);
    process.exit(1);
  }
  for (const frame of frames) {
    jobs.push({
      id: `am/${lesson.subject}/${lesson.conceptId}/${frame.id}`,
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
    id: `am/${subject}/instructions/marked-check`,
    subject,
    conceptId: "instructions",
    frameId: "marked-check",
    text: CFG.markedCheckInstructions(subject, "am"),
    publicPath: CFG.markedCheckAudio(subject, "am"),
  });
}

const hash = (text) => createHash("sha1").update(text).digest("hex").slice(0, 16);
const outPath = (publicPath) => join(ROOT, "public", publicPath.replace(/^\//, ""));
const scratchFor = (id) => join(tmpdir(), `openmind-am-take-${id.replace(/[^a-zA-Z0-9-]/g, "-")}.wav`);
let previous = { frames: {}, lessons: {} };
try { previous = JSON.parse(readFileSync(REPORT, "utf8")); } catch { /* first run */ }
if (previous.model && previous.model !== MODEL_ID) previous = { frames: {}, lessons: {} };
const stale = FORCE
  ? jobs
  : jobs.filter((job) => !existsSync(outPath(job.publicPath)) || previous.frames?.[job.id]?.hash !== hash(job.text));
console.log(`Synthesising ${stale.length} Amharic frames with MMS-TTS (${jobs.length - stale.length} unchanged) …`);
if (DRY) {
  console.log(`Amharic audio jobs: ${jobs.length} (${AM.AMHARIC_LESSONS.length} lessons, ${CFG.AUDIO_SUBJECTS.length} instruction clips)`);
  process.exit(0);
}
// MMS-TTS (VITS) on this machine runs about three times faster on CPU than
// on Metal, and one thread per process scales better than many threads in one
// process. Split the clips across a few single-thread CPU workers so the 530
// takes finish in minutes, not hours. Every worker loads the same model and
// writes its own WAVs; nothing is shared but read-only model weights.
const WORKERS = Math.max(1, Number(process.env.MMS_WORKERS || 6));
const jobFiles = [];
const chunks = Array.from({ length: WORKERS }, () => []);
const needSynth = stale.filter((job) => !existsSync(scratchFor(job.id)) || statSync(scratchFor(job.id)).size < 2000);
console.log(`MMS synthesis needed for ${needSynth.length} of ${stale.length} stale clips (${stale.length - needSynth.length} takes already present) …`);
needSynth.forEach((job, index) => chunks[index % WORKERS].push({ id: job.id, text: job.text, out: scratchFor(job.id) }));
try {
  const runs = chunks
    .filter((chunk) => chunk.length > 0)
    .map(async (chunk, index) => {
      const jobFile = join(tmpdir(), `openmind-am-jobs-${process.pid}-${index}.json`);
      jobFiles.push(jobFile);
      writeFileSync(jobFile, JSON.stringify(chunk), "utf8");
      return run(PYTHON, [
        join(ROOT, "scripts", "render-mms.py"),
        "--model", MODEL_ID,
        "--jobs", jobFile,
      ], {
        maxBuffer: 64 * 1024 * 1024,
        env: { ...process.env, MMS_DEVICE: "cpu", MMS_THREADS: "1", PYTHONUNBUFFERED: "1" },
      });
    });
  const results = await Promise.allSettled(runs);
  let failed = false;
  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`worker ${index + 1}: ${result.value.stdout.trim().split("\n").slice(-1)[0] ?? "done"}`);
      return;
    }
    failed = true;
    const error = result.reason;
    if (error?.stdout?.trim()) console.log(error.stdout.trim());
    if (error?.stderr?.trim()) console.error(error.stderr.trim());
    console.error(`MMS worker ${index + 1} failed: ${error?.message ?? error}`);
  });
  if (failed) throw new Error("one or more MMS workers failed");
} catch (error) {
  console.error(`MMS render failed: ${error?.message ?? error}`);
  process.exit(1);
} finally {
  for (const jobFile of jobFiles) { try { unlinkSync(jobFile); } catch { /* best effort */ } }
}

const loudness = `loudnorm=I=${CONFIG.loudness.integratedLufs}:TP=${CONFIG.loudness.truePeakDb}:LRA=${CONFIG.loudness.rangeLu}`;
const report = {
  voice: "facebook/mms-tts-amh (Meta MMS-TTS Amharic)",
  model: MODEL_ID,
  license: MODEL_LICENSE,
  attribution: MODEL_URL,
  engine: "Meta MMS-TTS (VITS)",
  language: "am",
  script: "Ethiopic (Ge'ez), left to right",
  format: {
    container: CONFIG.format,
    codec: CONFIG.codec,
    bitrate: CONFIG.bitrate,
    sampleRate: CONFIG.sampleRate,
    channels: CONFIG.channels,
  },
  clipCount: jobs.length,
  normalization: "Ethiopic punctuation and super/subscripts mapped for the tokenizer; bare-notation frames spelled in Amharic words when the tokenizer has no letters; text cleaned only on a failed pass",
  unplayedByHuman: true,
  playNote: "Files measured with ffprobe/ffmpeg only; never played aloud on the rendering machine.",
  frames: { ...(previous.frames ?? {}) },
  lessons: {},
  renderedAt: new Date().toISOString(),
};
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
      if (!existsSync(scratch)) throw new Error(`MMS left no take at ${scratch}`);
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
      rendered += 1;
      if (rendered % 25 === 0) console.log(`  converted ${rendered}/${stale.length} …`);
    } catch (error) {
      failures.push(`${job.id}: ${error?.message ?? error}`);
      try { unlinkSync(scratch); } catch { /* best effort */ }
    }
  }
}

await Promise.all([worker(), worker(), worker(), worker()]);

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
report.totals = {
  lessons: AM.AMHARIC_LESSONS.length,
  subjects: CFG.AUDIO_SUBJECTS.length,
  frames: jobs.length,
  lessonFrames: jobs.length - CFG.AUDIO_SUBJECTS.length,
  instructionClips: CFG.AUDIO_SUBJECTS.length,
};
const overBudget = [];
for (const lesson of AM.AMHARIC_LESSONS) {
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
console.log(`✓ rendered ${rendered} updated Amharic frames across ${AM.AMHARIC_LESSONS.length} lessons (${jobs.length} total frames in public/audio/am)`);
