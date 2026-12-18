#!/usr/bin/env node
// Render the 24 Hindi draft lessons' spoken frames with the Hindi piper voice
// rhasspy/piper-voices hi_IN/pratham medium (espeak-ng hi phonemes).
// One model load synthesises every frame, then scripts/process-lesson-audio.py
// applies the same frame rules as the English audio: trim/pad 0.05/0.10 s, cap
// gaps at 0.28 s, one pitch-preserving atempo per lesson to ~134 WPM, EBU R128
// -16 LUFS, true peak below -1.5 dBFS, no clipping. Nothing is played aloud.
//
// Output: public/audio/hi/<subject>/<concept>/<frame>.m4a and
// audit/arabic-audio.json.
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
const HI = require("../.verify/lessons/authored/hi/index.js");
const CONFIG = CFG.LESSON_AUDIO_CONFIG;
const MODEL = resolve(process.env.PIPER_MODEL || "/tmp/piper-hi/hi_IN-pratham-medium.onnx");
const PYTHON = process.env.PYTHON || "/tmp/piper-vi-env/bin/python";
const REPORT = join(ROOT, "audit", "hindi-audio.json");
const DRY = process.argv.includes("--dry-run");
const SAMPLE = process.argv.find((a) => a.startsWith("--sample="))?.split("=")[1] ?? null;
const DUMP = process.argv.find((a) => a.startsWith("--dump="))?.split("=")[1] ?? null;
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.split("=")[1] ?? null;
const MERGE = process.argv.includes("--merge");
const TARGET_WPM = Number(process.env.TARGET_WPM || 134);
const TP_TARGET = Number(process.env.TP_TARGET || -3.0);
const LUFS_TARGET = Number(process.env.LUFS_TARGET || CONFIG.loudness.integratedLufs);

if (!existsSync(MODEL)) {
  console.error(`Missing piper Hindi model: ${MODEL}`);
  process.exit(1);
}

const hash = (text) => createHash("sha1").update(text).digest("hex").slice(0, 16);
let jobs = [];

for (const lesson of HI.HINDI_LESSONS) {
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  const frames = F.audioFramesFor(lesson, figure, "hi");
  if (frames.length === 0) {
    console.error(`No Hindi audio frames for ${lesson.conceptId}`);
    process.exit(1);
  }
  for (const frame of frames) {
    const text = frame.speech;
    const ttsText = N.spokenTextHi(text);
    jobs.push({
      id: `hi/${lesson.subject}/${lesson.conceptId}/${frame.id}`,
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
  const text = CFG.markedCheckInstructions(subject, "hi");
  const ttsText = N.spokenTextHi(text);
  jobs.push({
    id: `hi/${subject}/instructions/marked-check`,
    key: `${subject}/instructions/marked-check`,
    kind: "instructions",
    subject,
    conceptId: "instructions",
    frameId: "marked-check",
    text,
    ttsText,
    words: N.wordCount(ttsText),
    hash: hash(ttsText),
    publicPath: CFG.markedCheckAudio(subject, "hi"),
  });
}

if (ONLY) jobs = jobs.filter((job) => job.id === ONLY || job.id.includes(ONLY));
if (jobs.length === 0) {
  console.error(`No Hindi audio job matches ${ONLY}`);
  process.exit(1);
}

const bad = jobs.filter(
  (job) =>
    !job.ttsText ||
    /\d/.test(job.ttsText) ||
    /[A-Za-z]/.test(job.ttsText) ||
    /[^\u0900-\u097F\s.,;:?!।]/.test(job.ttsText),
);
if (bad.length > 0) {
  console.error(`Normalisation left unsupported characters in ${bad.length} frame(s):`);
  for (const job of bad.slice(0, 10)) console.error(`  ${job.id}: ${JSON.stringify(job.ttsText)}`);
  process.exit(1);
}

if (DUMP) {
  writeFileSync(DUMP, JSON.stringify(jobs.map(({ id, text, ttsText }) => ({ id, text, ttsText })), null, 2));
  console.log(`Hindi dry dump: ${jobs.length} jobs -> ${DUMP}`);
  process.exit(0);
}
if (DRY) {
  console.log(`Hindi audio dry run: ${jobs.length} frames (${jobs.length - CFG.AUDIO_SUBJECTS.length} lesson frames + ${CFG.AUDIO_SUBJECTS.length} instruction clips)`);
  console.log(`lessons=${HI.HINDI_LESSONS.length} subjects=${CFG.AUDIO_SUBJECTS.length}`);
  const sample = SAMPLE ? jobs.filter((job) => job.id.includes(SAMPLE)) : jobs;
  for (const job of sample.slice(0, 8)) console.log(`- ${job.id}\n  page: ${job.text}\n  tts : ${job.ttsText}`);
  if (!SAMPLE) for (const job of jobs.filter((j) => j.conceptId === "instructions").slice(0, 1)) console.log(`- ${job.id}\n  tts : ${job.ttsText}`);
  process.exit(0);
}

const workDir = join(tmpdir(), `openmind-hi-${process.pid}`);
mkdirSync(workDir, { recursive: true });
const jobFile = join(workDir, "jobs.json");
const wavFor = (job) => join(workDir, `${job.id.replace(/\//g, "__")}.wav`);
writeFileSync(
  jobFile,
  JSON.stringify(jobs.map((job) => ({ id: job.id, text: job.ttsText, out: wavFor(job) }))),
  "utf8",
);

try {
  console.log(`Synthesising ${jobs.length} Hindi frames with one piper pass (${MODEL}) …`);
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
  console.log(`Processing ${jobs.length} Hindi clips to the English frame rules …`);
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
    voice: "rhasspy/piper-voices hi_IN/pratham medium (piper Hindi)",
    model: "rhasspy/piper-voices/hi/hi_IN/pratham/medium",
    modelFile: "hi_IN-pratham-medium.onnx",
    license: "MIT (piper-voices repository metadata); voice card: https://huggingface.co/rhasspy/piper-voices/tree/main/hi/hi_IN/pratham/medium",
    engine: "piper (VITS, espeak-ng hi phonemes)",
    language: "hi",
    format: {
      container: CONFIG.format,
      codec: CONFIG.codec,
      bitrate: CONFIG.bitrate,
      sampleRate: CONFIG.sampleRate,
      channels: CONFIG.channels,
    },
    clipCount: jobs.length,
    normalization:
      "Hindi spoken form: Latin variables, symbols, units, formulae and equations written as Hindi words; digits, decimals, fractions, percentages and currency written as spoken Hindi words; directional isolates removed",
    unplayedByHuman: true,
    playNote: "Files measured with ffprobe and decoded with ffmpeg only; never played aloud on the rendering machine.",
    frames,
    lessons: result.lessons,
    failures: result.failures,
    totals: {
      lessons: HI.HINDI_LESSONS.length,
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
    const rolls = {};
    for (const frame of mergedFrames) {
      if (frame.conceptId === "instructions") continue;
      const key = `${frame.subject}/${frame.conceptId}`;
      const roll = (rolls[key] ??= { key, frames: 0, seconds: 0, words: 0, factor: frame.factor, jobIds: [] });
      roll.frames += 1;
      roll.seconds += frame.seconds;
      roll.words += frame.words;
      roll.jobIds.push(frame.audio);
    }
    report.lessons = Object.fromEntries(
      Object.entries(rolls)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, roll]) => [
          key,
          {
            key,
            frames: roll.frames,
            seconds: Math.round(roll.seconds * 1000) / 1000,
            words: roll.words,
            wpm: roll.seconds ? Math.round((roll.words / roll.seconds) * 60 * 100) / 100 : null,
            factor: roll.factor,
          },
        ]),
    );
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
  console.log(`✓ rendered ${jobs.length} Hindi frames across ${HI.HINDI_LESSONS.length} lessons (${totalBytes} bytes, ${totalSeconds.toFixed(1)} s)`);
  console.log(`✓ frame checks: ${jobs.length - failedFrames}/${jobs.length} pass`);
  if (failedFrames > 0) process.exitCode = 1;
} finally {
  try {
    rmSync(workDir, { recursive: true, force: true });
  } catch {
    /* best effort */
  }
}
