#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// RENDER THE AUDIO-FIRST LESSONS TO AUDIO, AHEAD OF TIME.
//
// A phone on a metered link must not call a text-to-speech service to hear a
// lesson. Every frame's voice is rendered here, once, and checked into public/.
// The page then asks the browser for a plain file.
//
// Chain: piper, a neural voice that runs offline from a model file (109 MB,
//     fetched once, not committed)
//   → else macOS `say` (the installed Enhanced/Premium voice when there is one)
//   → mono AAC, 32 kbps, 22.05 kHz
//   → EBU R128 loudness normalised (-16 LUFS, -1.5 dBTP)
//   → public/audio/<subject>/<concept>/<frame>.m4a
//
// ONE SCRIPT, FIVE SUBJECTS. The subject comes from the authored lesson, so a
// subject cannot be half-rendered: every authored lesson in maths, chemistry,
// physics, biology and computing is rendered, and a missing diagram or an
// over-budget lesson fails the run. The maths lesson TEXT is unchanged.
//
// The voice and rate live in lib/lesson-audio-config.ts. A human recording
// replaces the output file; nothing else changes.
//
// Usage:
//   node scripts/render-lesson-audio.mjs            render missing/stale frames
//   node scripts/render-lesson-audio.mjs --force    re-render everything
//   node scripts/render-lesson-audio.mjs --check     verify only, render nothing
//   npm run audio:lessons
// ─────────────────────────────────────────────────────────────────────────────
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { compileEngines } from "./compile-engines.mjs";
import { createRequire } from "node:module";

const run = promisify(execFile);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);

const FORCE = process.argv.includes("--force");
const CHECK = process.argv.includes("--check");
// `--subject=physics` or `--concept=electrolysis` renders one slice, so a voice
// can be heard on a real lesson without re-rendering 1,300 frames first. A
// filtered run still writes the same report; the unfiltered run catches up.
const argValue = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1] ?? null;
const ONLY_SUBJECT = argValue("subject");
const ONLY_CONCEPT = argValue("concept");

compileEngines();
const CFG = require("../.verify/lesson-audio-config.js");
const N = require("../.verify/lesson-audio.js");
const F = require("../.verify/lesson-audio-frames.js");
const C = require("../.verify/chemistry-placement.js");
const P = require("../.verify/lesson-plans.js");
const A = require("../.verify/lessons/authored/index.js");
const G = require("../.verify/genome.js");

const CONFIG = CFG.LESSON_AUDIO_CONFIG;
const SUBJECTS = CFG.AUDIO_SUBJECTS;
const REPORT = join(ROOT, "audit", "lesson-audio.json");

/** The engine and voice this machine can actually run.
 *  piper is preferred: it is a neural model, and the model file is the only
 *  thing it needs. `PIPER_MODEL=<path>` overrides the configured file. Nothing
 *  here plays sound: `say -o` and `piper -f` both write a file. */
async function pickEngine() {
  if (CONFIG.engine === "piper") {
    const model = resolve(ROOT, process.env.PIPER_MODEL || CONFIG.piperModel);
    const hasPiper = await hasBinary("piper");
    if (hasPiper && existsSync(model)) {
      return { engine: "piper", model, label: `${basename(model).replace(/\.onnx$/, "")} (piper, neural)` };
    }
    console.warn(`! piper ${hasPiper ? `cannot find ${model}` : "is not installed"} — falling back to \`say\``);
  }
  const { voice, enhanced } = await pickVoice();
  return { engine: "say", voice, label: `${voice}${enhanced ? " (enhanced/premium)" : " (standard — no enhanced voice is installed on this Mac)"}` };
}

// The piper package lives in one Python. Homebrew's pip puts it under 3.11,
// which is not necessarily `python3` on this machine; the first import wins.
const PYTHONS = [process.env.PYTHON, "python3", "/opt/homebrew/opt/python@3.11/bin/python3.11"].filter(Boolean);

/** One model load, many frames: the batch driver does the whole stale set. */
async function runPiper(jobFile, model) {
  const driver = join(ROOT, "scripts", "render-piper.py");
  let lastError = null;
  for (const python of PYTHONS) {
    try {
      const { stderr } = await run(python, [
        driver,
        "--model", model,
        "--jobs", jobFile,
        "--length-scale", String(CONFIG.piperLengthScale),
        "--silence", String(CONFIG.piperSentenceSilence),
      ], { maxBuffer: 32 * 1024 * 1024 });
      if (stderr?.trim()) console.log(stderr.trim());
      return;
    } catch (error) {
      lastError = error;
      if (!/ModuleNotFoundError|No module named|ENOENT|cannot find/i.test(`${error.message}`)) throw error;
    }
  }
  throw new Error(`piper needs a Python with the piper package: ${lastError?.message ?? "no interpreter"}`);
}

async function hasBinary(name) {
  try {
    await run(name, ["--help"], { maxBuffer: 1024 * 1024 });
    return true;
  } catch (error) {
    // `--help` exits non-zero on some builds; a spawn failure is the only "no".
    return error?.code !== "ENOENT";
  }
}

/** The voice actually on this Mac, in the configured preference order. */
async function pickVoice() {
  const { stdout } = await run("say", ["-v", "?"]);
  const installed = stdout
    .split("\n")
    .map((line) => line.split(/\s{2,}/)[0]?.trim())
    .filter(Boolean);
  for (const wanted of CONFIG.preferredVoices) {
    const hit = installed.find((name) => name === wanted || name.startsWith(`${wanted} `));
    if (hit) return { voice: hit, enhanced: /enhanced|premium/i.test(hit) };
  }
  return { voice: CONFIG.voice, enhanced: /enhanced|premium/i.test(CONFIG.voice) };
}

function readReport() {
  try {
    return JSON.parse(readFileSync(REPORT, "utf8"));
  } catch {
    return { voice: null, frames: {} };
  }
}

function hash(text) {
  return createHash("sha1").update(text).digest("hex").slice(0, 16);
}

function outPath(publicPath) {
  return join(ROOT, "public", publicPath.replace(/^\//, ""));
}

async function duration(file) {
  try {
    const { stdout } = await run("ffprobe", [
      "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file,
    ]);
    return Number(stdout.trim()) || 0;
  } catch {
    return 0;
  }
}

/** Where a job's raw take lives while it is converted. Both the piper batch
 *  pass and the converter use this, so they cannot disagree about the name. */
function scratchFor(id, engine) {
  const stamp = `${process.pid}-${id.replace(/[^\w-]/g, "-")}`;
  return join(tmpdir(), `openmind-audio-${stamp}.${engine === "piper" ? "wav" : "aiff"}`);
}

/** Every job that needs a new take: missing file, or text that changed since. */
function isStale(job, report) {
  if (FORCE) return true;
  if (!existsSync(outPath(job.publicPath))) return true;
  return report.frames[job.id]?.hash !== hash(job.text);
}

async function renderOne({ id, text, publicPath, engine, voice }) {
  const target = outPath(publicPath);
  const scratch = scratchFor(id, engine);
  mkdirSync(dirname(target), { recursive: true });
  try {
    if (engine !== "piper") {
        await run("say", ["-v", voice, "-r", String(CONFIG.rate), "-o", scratch, text], { maxBuffer: 8 * 1024 * 1024 });
    }
    if (!existsSync(scratch)) throw new Error(`the ${engine} pass left no take at ${scratch}`);
    const loudness = `loudnorm=I=${CONFIG.loudness.integratedLufs}:TP=${CONFIG.loudness.truePeakDb}:LRA=${CONFIG.loudness.rangeLu}`;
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
    ]);
  } finally {
    try { if (existsSync(scratch)) unlinkSync(scratch); } catch { /* temp file, best effort */ }
  }
  const bytes = statSync(target).size;
  return { bytes, seconds: await duration(target) };
}

async function main() {
  const picked = await pickEngine();
  console.log(`Engine: ${picked.engine} · Voice: ${picked.label}`);
  console.log(
    picked.engine === "piper"
      ? `Pace: length-scale ${CONFIG.piperLengthScale} · sentence silence ${CONFIG.piperSentenceSilence}s · ${CONFIG.channels} channel · ${CONFIG.bitrate} ${CONFIG.codec} · ${CONFIG.sampleRate} Hz · ${CONFIG.loudness.integratedLufs} LUFS`
      : `Rate: ${CONFIG.rate} wpm · ${CONFIG.channels} channel · ${CONFIG.bitrate} ${CONFIG.codec} · ${CONFIG.sampleRate} Hz · ${CONFIG.loudness.integratedLufs} LUFS`,
  );
  console.log(`Subjects: ${SUBJECTS.join(", ")}\n`);

  const report = readReport();
  report.engine = picked.engine;
  report.voice = picked.label;
  report.config = {
    engine: picked.engine,
    rate: CONFIG.rate,
    piperLengthScale: picked.engine === "piper" ? CONFIG.piperLengthScale : null,
    piperSentenceSilence: picked.engine === "piper" ? CONFIG.piperSentenceSilence : null,
    bitrate: CONFIG.bitrate,
    sampleRate: CONFIG.sampleRate,
    loudness: CONFIG.loudness,
  };
  report.frames = report.frames ?? {};

  const jobs = [];
  const lessons = [];
  for (const subject of SUBJECTS) {
    if (ONLY_SUBJECT && subject !== ONLY_SUBJECT) continue;
    const concepts = G.CONCEPTS.filter((c) => c.subject === subject);
    for (const concept of concepts) {
      if (ONLY_CONCEPT && concept.id !== ONLY_CONCEPT) continue;
      const lesson = A.AUTHORED_BY_CONCEPT[concept.id];
      const plan = P.planFor(concept.id);
      // A maths plan may declare no figure; the lesson's authored representation
      // figure is the fallback. A lesson with neither cannot be an audio lesson.
      const figure = lesson ? F.audioFigureFor(lesson, plan?.figure ?? null) : null;
      if (!lesson || !figure) {
        console.error(`✗ ${subject}/${concept.id}: no authored lesson or no diagram — cannot render`);
        process.exit(1);
      }
      const frames = F.audioFramesFor(lesson, figure);
      if (frames.length === 0) {
        console.error(`✗ ${subject}/${concept.id}: the frame builder returned no frames`);
        process.exit(1);
      }
      lessons.push({ subject, conceptId: concept.id, frames: frames.length });
      for (const frame of frames) {
        jobs.push({ id: `${subject}/${concept.id}/${frame.id}`, subject, conceptId: concept.id, frameId: frame.id, text: frame.speech, publicPath: frame.audio });
      }
    }
  }
  for (const question of C.CHEMISTRY_PLACEMENT) {
    jobs.push({
      id: `chemistry/placement/${question.id}`,
      subject: "chemistry",
      conceptId: "placement",
      frameId: question.id,
      text: N.spokenText([question.prompt, ...question.options].join(". ")),
      publicPath: question.audio,
    });
  }
  for (const subject of SUBJECTS) {
    jobs.push({
      id: `${subject}/instructions/marked-check`,
      subject,
      conceptId: "instructions",
      frameId: "marked-check",
      text: N.spokenText(CFG.markedCheckInstructions(subject)),
      publicPath: CFG.markedCheckAudio(subject),
    });
  }

  // ── one synthesis pass, then convert in parallel ────────────────────────
  // piper's cost is its model load, not its speech, so every stale frame is
  // synthesised by a single process before any ffmpeg starts. The four
  // conversion workers below then only transcode a WAV they did not make.
  if (picked.engine === "piper" && !CHECK) {
    const stale = jobs.filter((job) => isStale(job, report));
    if (stale.length > 0) {
      const jobFile = join(tmpdir(), `openmind-piper-jobs-${process.pid}.json`);
      writeFileSync(jobFile, JSON.stringify(stale.map((job) => ({
        id: job.id, text: job.text, out: scratchFor(job.id, "piper"),
      }))), "utf8");
      console.log(`Synthesising ${stale.length} frames in one piper pass (one model load) …`);
      try {
        await runPiper(jobFile, picked.model);
      } finally {
        try { unlinkSync(jobFile); } catch { /* temp file, best effort */ }
      }
    }
  }

  let rendered = 0;
  let skipped = 0;
  const failures = [];
  const queue = [...jobs];

  async function worker() {
    while (queue.length > 0) {
      const job = queue.shift();
      if (!job) return;
      const textHash = hash(job.text);
      const target = outPath(job.publicPath);
      const known = report.frames[job.id];
      if (!FORCE && existsSync(target) && known?.hash === textHash) {
        skipped += 1;
        continue;
      }
      if (CHECK) {
        failures.push(`${job.id}: missing or stale audio (${job.publicPath})`);
        continue;
      }
      try {
        const { bytes, seconds } = await renderOne({ ...job, ...picked });
        report.frames[job.id] = {
          hash: textHash,
          bytes,
          seconds: Number(seconds.toFixed(2)),
          audio: job.publicPath,
          subject: job.subject,
          conceptId: job.conceptId,
          words: N.wordCount(job.text),
        };
        rendered += 1;
        if (rendered % 40 === 0) console.log(`  rendered ${rendered}/${jobs.length} …`);
      } catch (error) {
        failures.push(`${job.id}: ${error?.message ?? error}`);
      }
    }
  }

  await Promise.all([worker(), worker(), worker(), worker()]);

  // Per-lesson totals: the number the phone budget is judged on.
  const perLesson = {};
  for (const job of jobs) {
    const entry = report.frames[job.id];
    if (!entry) continue;
    const key = `${job.subject}/${job.conceptId}`;
    const bucket = perLesson[key] ?? { subject: job.subject, conceptId: job.conceptId, frames: 0, bytes: 0, seconds: 0 };
    bucket.frames += 1;
    bucket.bytes += entry.bytes;
    bucket.seconds += entry.seconds;
    perLesson[key] = bucket;
  }
  report.lessons = perLesson;
  report.renderedAt = new Date().toISOString();
  writeFileSync(REPORT, `${JSON.stringify(report, null, 2)}\n`);

  console.log("Lesson                                      frames   seconds    bytes      MB");
  console.log("--------------------------------------------------------------------------------");
  for (const lesson of lessons) {
    const bucket = perLesson[`${lesson.subject}/${lesson.conceptId}`];
    if (!bucket) {
      failures.push(`${lesson.subject}/${lesson.conceptId}: nothing rendered`);
      continue;
    }
    const mb = bucket.bytes / (1024 * 1024);
    console.log(
      `${`${lesson.subject}/${lesson.conceptId}`.padEnd(41)} ${String(bucket.frames).padStart(4)} ${bucket.seconds.toFixed(1).padStart(9)} ${String(bucket.bytes).padStart(9)} ${mb.toFixed(2).padStart(7)}`,
    );
    if (bucket.bytes > CONFIG.maxLessonBytes) {
      failures.push(`${lesson.subject}/${lesson.conceptId}: ${mb.toFixed(2)} MB is over the 2.5 MB lesson limit`);
    }
  }
  const extras = Object.entries(perLesson).filter(([key]) => key.includes("/placement") || key.includes("/instructions"));
  if (extras.length > 0) {
    const bytes = extras.reduce((n, [, bucket]) => n + bucket.bytes, 0);
    console.log(`\nplacement + instructions: ${(bytes / 1024).toFixed(0)} KB`);
  }
  console.log(`rendered ${rendered}, unchanged ${skipped}, checked ${jobs.length}`);

  if (failures.length > 0) {
    console.error("\nFAILURES");
    for (const failure of failures) console.error(`  ✗ ${failure}`);
    process.exit(1);
  }
  console.log(`\n✓ every frame in ${lessons.length} lessons has audio under 2.5 MB`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
