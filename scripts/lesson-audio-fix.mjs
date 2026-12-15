#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// FIX THE LESSON AUDIO TO THE BATCH 41 RULES.
//
// What it does:
//   • re-renders with piper en_GB-cori-high only the frames whose spoken script
//     changed (or every frame of one lesson with --force for a human recheck);
//   • trims start/end silence to 0.05 s / 0.10 s, caps internal silent runs at
//     0.28 s, and chooses one pitch-preserving atempo per lesson so the lesson
//     unit lands near 134 WPM (inside 120–145);
//   • re-encodes every frame with EBU R128 -16 LUFS normalisation and a sample
//     limiter so decoded AAC true peak stays below -1.5 dBFS;
//   • measures every output file with ffmpeg and updates audit/lesson-audio.json
//     plus audit/lesson-audio-files.json/.csv.
//
// The voice is never changed: piper en_GB-cori-high, same model, same length
// scale. Nothing is played out loud.
//
// Usage:
//   node scripts/lesson-audio-fix.mjs                 fix stale/changed + all clips
//   node scripts/lesson-audio-fix.mjs --concept=fractions
//   node scripts/lesson-audio-fix.mjs --concept=fractions --force   re-render one lesson
// ─────────────────────────────────────────────────────────────────────────────
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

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
const ONLY_CONCEPT = val("concept");
const FORCE = ARGS.includes("--force");
const TARGET_WPM = Number(val("target") ?? 134);
const TP_TARGET = Number(val("tp") ?? -3.0);
const REPORT = join(ROOT, "audit", "lesson-audio.json");
const FILES_JSON = join(ROOT, "audit", "lesson-audio-files.json");
const FILES_CSV = join(ROOT, "audit", "lesson-audio-files.csv");
const PYTHONS = [process.env.PYTHON, "/opt/homebrew/opt/python@3.11/bin/python3.11", "python3"].filter(Boolean);
const python3 = () => {
  for (const p of PYTHONS) {
    const r = spawnSync(p, ["-c", "import numpy,piper"], { stdio: "ignore" });
    if (r.status === 0) return p;
  }
  return "python3";
};

const hash = (text) => createHash("sha1").update(text).digest("hex").slice(0, 16);
// A backup of the pre-Batch-41 public/audio tree, when present, keeps repeated
// runs idempotent: an unchanged frame is always processed from the original
// take, never from an already re-encoded result.
const ORIGINAL_DIR = "/tmp/audio-original-41";
const originalFor = (job) => {
  const rel = job.publicPath.replace(/^\/audio\//, "");
  const p = join(ORIGINAL_DIR, rel);
  return existsSync(p) ? p : join(ROOT, "public", job.publicPath.replace(/^\//, ""));
};

function buildJobs() {
  const jobs = [];
  const extras = [];
  for (const subject of CFG.AUDIO_SUBJECTS) {
    for (const concept of G.CONCEPTS.filter((c) => c.subject === subject)) {
      if (ONLY_CONCEPT && concept.id !== ONLY_CONCEPT) continue;
      const lesson = A.AUTHORED_BY_CONCEPT[concept.id];
      const plan = P.planFor(concept.id);
      const figure = lesson ? F.audioFigureFor(lesson, plan?.figure ?? null) : null;
      if (!lesson || !figure) throw new Error(`missing lesson/figure ${subject}/${concept.id}`);
      for (const frame of F.audioFramesFor(lesson, figure)) {
        jobs.push({
          id: `${subject}/${concept.id}/${frame.id}`,
          key: `${subject}/${concept.id}/${frame.id}`,
          subject,
          conceptId: concept.id,
          frameId: frame.id,
          kind: "lesson",
          text: frame.speech,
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
      extras.push({
        id: `chemistry/placement/${q.id}`,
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
      extras.push({
        id: `${subject}/instructions/marked-check`,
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
  return { jobs, extras };
}

function renderWithPiper(items, outDir) {
  const model = resolve(ROOT, process.env.PIPER_MODEL || CFG.LESSON_AUDIO_CONFIG.piperModel);
  const jobFile = join(tmpdir(), `openmind-fix-piper-${process.pid}.json`);
  mkdirSync(outDir, { recursive: true });
  const payload = items.map((j) => ({
    id: j.id,
    text: j.text,
    out: join(outDir, `${j.id.replace(/\//g, "__")}.wav`),
  }));
  writeFileSync(jobFile, JSON.stringify(payload), "utf8");
  console.log(`Re-rendering ${payload.length} frame(s) with piper ${CFG.LESSON_AUDIO_CONFIG.piperModel} …`);
  const py = python3();
  const r = spawnSync(py, [
    join(ROOT, "scripts", "render-piper.py"),
    "--model", model,
    "--jobs", jobFile,
    "--length-scale", String(CFG.LESSON_AUDIO_CONFIG.piperLengthScale),
    "--silence", String(CFG.LESSON_AUDIO_CONFIG.piperSentenceSilence),
  ], { stdio: "inherit" });
  if (r.status !== 0) throw new Error(`piper render failed (${r.status})`);
  return new Map(payload.map((p) => [p.id, p.out]));
}

function main() {
  const report = JSON.parse(readFileSync(REPORT, "utf8"));
  const { jobs, extras } = buildJobs();
  if (jobs.length === 0) throw new Error(`no lesson selected: ${ONLY_CONCEPT}`);
  const all = [...jobs, ...extras];

  // Frames whose script changed since the last checked-in render (or missing).
  const freshDir = join(tmpdir(), `om-fix-render-${process.pid}`);
  const toRender = [];
  const sourcePath = new Map();
  if (FORCE) {
    for (const job of jobs) {
      const out = join(freshDir, `${job.id.replace(/\//g, "__")}.wav`);
      toRender.push(job);
      sourcePath.set(job.id, out);
    }
  } else {
    for (const job of all) {
      const file = join(ROOT, "public", job.publicPath.replace(/^\//, ""));
      const old = report.frames?.[job.id];
      const stale = !old || old.hash !== job.hash || !existsSync(file);
      if (stale && job.kind === "lesson") {
        // Initial Batch 41 run had rendered changed scripts into /tmp/audio_rerender.
        const cached = join("/tmp/audio_rerender", `${job.id.replace(/\//g, "__")}.wav`);
        if (existsSync(cached) && !FORCE) sourcePath.set(job.id, cached);
        else {
          toRender.push(job);
          sourcePath.set(job.id, join(freshDir, `${job.id.replace(/\//g, "__")}.wav`));
        }
      } else {
        sourcePath.set(job.id, originalFor(job));
      }
    }
  }
  if (toRender.length) {
    const rendered = renderWithPiper(toRender, freshDir);
    for (const [id, out] of rendered) sourcePath.set(id, out);
  }

  const payload = {
    root: ROOT,
    targetWpm: TARGET_WPM,
    lufs: CFG.LESSON_AUDIO_CONFIG.loudness.integratedLufs,
    tp: TP_TARGET,
    jobs: all.map((job) => ({
      id: job.id,
      key: job.key,
      kind: job.kind,
      subject: job.subject,
      conceptId: job.conceptId,
      frameId: job.frameId,
      words: job.words,
      hash: job.hash,
      publicPath: job.publicPath,
      sourcePath: sourcePath.get(job.id),
    })),
  };
  console.log(`Processing ${all.length} clips (${jobs.length} lesson frames, ${extras.length} supporting clips) …`);
  const r = spawnSync(python3(), [join(ROOT, "scripts", "process-lesson-audio.py")], {
    input: JSON.stringify(payload),
    stdio: ["pipe", "pipe", "inherit"],
    maxBuffer: 256 * 1024 * 1024,
    timeout: 30 * 60 * 1000,
  });
  if (r.status !== 0) throw new Error(`process-lesson-audio.py failed (${r.status})`);
  const result = JSON.parse(r.stdout.toString());
  if (result.failures?.length) {
    console.error(`Failures after processing: ${result.failures.length}`);
    for (const f of result.failures.slice(0, 20)) console.error(`  ✗ ${f.id}: ${f.failed?.join(", ")}`);
    process.exitCode = 1;
  }

  // Update audit/lesson-audio.json frame entries and lesson rollups.
  report.frames = report.frames ?? {};
  for (const job of all) {
    const row = result.files[job.id];
    if (!row) continue;
    report.frames[job.id] = {
      hash: job.hash,
      bytes: row.bytes,
      seconds: Number(row.seconds.toFixed(2)),
      audio: job.publicPath,
      subject: job.subject,
      conceptId: job.conceptId,
      words: job.words,
    };
  }
  const perLesson = {};
  for (const job of all) {
    const entry = report.frames[job.id];
    if (!entry) continue;
    const key = `${job.subject}/${job.conceptId}`;
    const bucket = perLesson[key] ?? { subject: job.subject, conceptId: job.conceptId, frames: 0, bytes: 0, seconds: 0 };
    bucket.frames += 1;
    bucket.bytes += entry.bytes;
    bucket.seconds += entry.seconds;
    perLesson[key] = bucket;
  }
  // Keep untouched lesson rollups when this is a one-lesson run.
  for (const [key, old] of Object.entries(report.lessons ?? {})) {
    if (!perLesson[key]) perLesson[key] = old;
  }
  report.lessons = perLesson;
  report.renderedAt = new Date().toISOString();
  report.config = {
    ...(report.config ?? {}),
    engine: report.config?.engine ?? "piper",
    piperLengthScale: CFG.LESSON_AUDIO_CONFIG.piperLengthScale,
    piperSentenceSilence: CFG.LESSON_AUDIO_CONFIG.piperSentenceSilence,
    bitrate: CFG.LESSON_AUDIO_CONFIG.bitrate,
    sampleRate: CFG.LESSON_AUDIO_CONFIG.sampleRate,
    loudness: CFG.LESSON_AUDIO_CONFIG.loudness,
    truePeakCeilingDb: TP_TARGET,
    edgePaddingSeconds: { start: 0.05, end: 0.10 },
    internalGapCapSeconds: 0.28,
    lessonTempoTargetWpm: TARGET_WPM,
  };
  writeFileSync(REPORT, `${JSON.stringify(report, null, 2)}\n`);

  // Per-frame measurements (merged for a one-lesson run).
  let existing = {};
  if (ONLY_CONCEPT && existsSync(FILES_JSON)) {
    try { existing = JSON.parse(readFileSync(FILES_JSON, "utf8")); } catch { existing = {}; }
  }
  const merged = { ...existing, ...result.files };
  writeFileSync(FILES_JSON, `${JSON.stringify(merged, null, 2)}\n`);
  const columns = ["id", "kind", "audio", "seconds", "words", "wpm", "lufs", "tp", "clipped", "gap", "startPad", "endPad", "wpmOk", "loudnessOk", "truePeakOk", "gapOk", "paddingOk", "clippingOk", "pass"];
  const lines = [columns.join(",")];
  for (const row of Object.values(merged).sort((a, b) => a.id.localeCompare(b.id))) {
    const vals = [
      row.id, row.kind, row.audio, row.seconds, row.words, row.wpm, row.lufs, row.tp, row.clipped, row.gap, row.startPad, row.endPad,
      row.rules.wpm, row.rules.loudness, row.rules.truePeak, row.rules.gap, row.rules.padding, row.rules.clipping, row.pass,
    ].map((v) => {
      const s = String(v ?? "");
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    });
    lines.push(vals.join(","));
  }
  writeFileSync(FILES_CSV, `${lines.join("\n")}\n`);

  let lessonPass = 0;
  for (const row of Object.values(result.files).filter((f) => f.kind === "lesson")) {
    if (row.rules.loudness && row.rules.truePeak && row.rules.gap && row.rules.padding && row.rules.clipping) lessonPass += 1;
  }
  const lessonFrames = Object.values(result.files).filter((f) => f.kind === "lesson").length;
  console.log(`Processed ${Object.keys(result.files).length} clips. Lesson frames passing loudness/peak/clip/gap/padding: ${lessonPass}/${lessonFrames}.`);
  for (const [key, row] of Object.entries(result.lessons)) {
    console.log(`  ${key}: ${row.frames} frames, ${row.seconds}s, ${row.wpm} WPM, factor ${row.factor}`);
  }
  if (result.failures?.length) process.exitCode = 1;
}

main();
