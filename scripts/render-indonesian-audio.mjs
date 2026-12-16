#!/usr/bin/env node
// Render the Indonesian draft lessons' spoken sections with the piper
// Indonesian voice rhasspy/piper-voices id_ID/news_tts medium (espeak-ng
// Indonesian phonemes, CC BY-NC-SA 4.0). One model load synthesises every
// frame, then ffmpeg converts each take to mono AAC at the same 32 kbps /
// 22.05 kHz budget as the other lesson audio.
// Output: public/audio/id/<subject>/<concept>/<frame>.m4a.
//
// The piper voice accepts lowercase Latin text and a small punctuation set,
// not digits or mathematical symbols. Text is normalised to spoken Indonesian
// before synthesis: numbers, fractions and symbols are written as Indonesian
// words, and any unsupported character is replaced by a space and counted in
// the audit's droppedCharacters field. The page text is never changed.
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
const ID = require("../.verify/lessons/authored/id/index.js");
const CONFIG = CFG.LESSON_AUDIO_CONFIG;
const MODEL = resolve(process.env.PIPER_MODEL || "/tmp/piper-id/id_ID-news_tts-medium.onnx");
const FORCE = process.argv.includes("--force");
const DRY = process.argv.includes("--dry-run");
const PYTHON = process.env.PYTHON || "/opt/homebrew/opt/python@3.11/bin/python3.11";
const REPORT = join(ROOT, "audit", "indonesian-audio.json");
const MODEL_ID = "rhasspy/piper-voices/id_ID/news_tts/medium";
const MODEL_LICENSE = "CC BY-NC-SA 4.0";
const MODEL_URL = "https://huggingface.co/rhasspy/piper-voices/tree/main/id/id_ID/news_tts/medium";
const DATASET_URL = "https://github.com/s-sakti/data_indsp_news_tts";

if (!existsSync(MODEL)) {
  console.error(`Missing piper Indonesian model: ${MODEL}`);
  process.exit(1);
}

// ── Spoken Indonesian normalisation (for the TTS model only) ───────────────
const ONES = ["nol", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan"];
function under100(n) {
  if (n < 10) return ONES[n];
  if (n === 10) return "sepuluh";
  if (n === 11) return "sebelas";
  if (n < 20) return `${ONES[n - 10]} belas`;
  const t = Math.floor(n / 10);
  const r = n % 10;
  return `${ONES[t]} puluh${r ? ` ${ONES[r]}` : ""}`;
}
function under1000(n) {
  if (n < 100) return under100(n);
  const h = Math.floor(n / 100);
  const r = n % 100;
  const head = h === 1 ? "seratus" : `${ONES[h]} ratus`;
  return r ? `${head} ${under100(r)}` : head;
}
function integerWords(value) {
  let n = Math.floor(value);
  if (n === 0) return "nol";
  const parts = [];
  if (n >= 1_000_000_000) {
    const b = Math.floor(n / 1_000_000_000);
    parts.push(`${integerWords(b)} miliar`);
    n %= 1_000_000_000;
  }
  if (n >= 1_000_000) {
    const m = Math.floor(n / 1_000_000);
    parts.push(`${integerWords(m)} juta`);
    n %= 1_000_000;
  }
  if (n >= 1_000) {
    const th = Math.floor(n / 1_000);
    parts.push(th === 1 ? "seribu" : `${integerWords(th)} ribu`);
    n %= 1_000;
  }
  if (n > 0) parts.push(under1000(n));
  return parts.join(" ");
}
function numberWords(value) {
  const [whole, frac] = value.split(".");
  const head = integerWords(Number(whole));
  if (frac === undefined) return head;
  return `${head} koma ${[...frac].map((d) => ONES[Number(d)]).join(" ")}`;
}
function superscriptWords(digits) {
  return [...digits].map((ch) => ONES[Number(ch)]).join(" ");
}
const SUBSCRIPT = { "₀": " nol ", "₁": " satu ", "₂": " dua ", "₃": " tiga ", "₄": " empat ", "₅": " lima ", "₆": " enam ", "₇": " tujuh ", "₈": " delapan ", "₉": " sembilan " };
const SYMBOLS = {
  "°C": " derajat celsius ", "°F": " derajat fahrenheit ",
  "×": " kali ", "·": " kali ", "÷": " dibagi ", "/": " per ",
  "+": " tambah ", "−": " minus ", "–": " sampai ", "—": " sampai ", "-": " minus ",
  "=": " sama dengan ", "≈": " kira kira ", "≤": " kurang dari atau sama dengan ",
  "≥": " lebih dari atau sama dengan ", "<": " kurang dari ", ">": " lebih dari ",
  "%": " persen ", "→": " menjadi ", "←": " dari ", "⇒": " berarti ", "⇌": " kesetimbangan ",
  "↔": " bolak balik ", "±": " plus minus ", "√": " akar ", "π": " pi ", "°": " derajat ",
  "Δ": " delta ", "δ": " delta ", "∞": " tak hingga ", "≠": " tidak sama dengan ",
  "∴": " jadi ", "∵": " karena ", "∈": " anggota ", "∪": " gabungan ", "∩": " irisan ",
  "∝": " sebanding ", "Σ": " jumlah ", "λ": " lambda ", "θ": " theta ", "Ω": " ohm ",
  "μ": " mikro ", "µ": " mikro ", "α": " alfa ", "β": " beta ", "γ": " gama ",
  "η": " eta ", "ρ": " ro ", "σ": " sigma ", "τ": " tau ", "φ": " fi ", "χ": " khi ",
  "ψ": " psi ", "ω": " omega ", "ξ": " ksi ", "ζ": " zeta ", "ν": " nu ",
  "½": " setengah ", "¼": " seperempat ", "¾": " tiga per empat ",
  "&": " dan ", "@": " at ", "_": " ", "•": " ", "✓": " ", "✔": " ", "✗": " ",
  "£": " pound ", "$": " dolar ", "⁄": " per ", "ᵐ": " pangkat m ", "ⁿ": " pangkat n ", "ᵣ": " r ",
  "\u00a0": " ", "\u201c": " ", "\u201d": " ", "\u2018": " ", "\u2019": "'",
};
/** Turn lesson text into the lowercase Indonesian character stream the model accepts. */
export function normalizeForPiper(text) {
  let s = text.normalize("NFC").toLowerCase();
  s = s.replace(/([a-z])-([a-z])/g, "$1 $2");
  // Exponents: ⁻³ -> pangkat minus tiga; ² -> pangkat dua, and so on.
  s = s.replace(/⁻([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, d) => ` pangkat minus ${superscriptWords(d)} `);
  s = s.replace(/⁺([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, d) => ` pangkat plus ${superscriptWords(d)} `);
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (d) => ` pangkat ${superscriptWords(d)} `);
  s = s.replace(/⁻/g, " pangkat minus ").replace(/⁺/g, " pangkat plus ");
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (ch) => SUBSCRIPT[ch] ?? " ");
  // Fractions before the general slash replacement.
  s = s.replace(/(\d+)\s*\/\s*(\d+)/g, (_, a, b) => ` ${numberWords(a)} per ${numberWords(b)} `);
  for (const [from, to] of Object.entries(SYMBOLS)) s = s.split(from).join(to);
  s = s.replace(/\d+(?:\.\d+)?/g, numberWords);
  s = s.replace(/[^a-z\s.,?!:;']/g, (ch) => `@@${ch}@@`);
  const dropped = {};
  s = s.replace(/@@(.)@@/g, (_, ch) => { dropped[ch] = (dropped[ch] ?? 0) + 1; return " "; });
  s = s.replace(/\s+/g, " ").replace(/\s+([.,?!:;])/g, "$1").trim();
  return { text: s, dropped };
}

const jobs = [];
const droppedCharacters = {};
for (const lesson of ID.INDONESIAN_LESSONS) {
  const figure = F.audioFigureFor(lesson, null);
  const frames = F.audioFramesFor(lesson, figure, "id");
  if (frames.length === 0) {
    console.error(`No Indonesian audio frames for ${lesson.conceptId}`);
    process.exit(1);
  }
  for (const frame of frames) {
    const norm = normalizeForPiper(frame.speech);
    for (const [ch, n] of Object.entries(norm.dropped)) droppedCharacters[ch] = (droppedCharacters[ch] ?? 0) + n;
    jobs.push({
      id: `id/${lesson.subject}/${lesson.conceptId}/${frame.id}`,
      subject: lesson.subject,
      conceptId: lesson.conceptId,
      frameId: frame.id,
      text: frame.speech,
      ttsText: norm.text,
      publicPath: frame.audio,
    });
  }
}
for (const subject of CFG.AUDIO_SUBJECTS) {
  const text = CFG.markedCheckInstructions(subject, "id");
  const norm = normalizeForPiper(text);
  for (const [ch, n] of Object.entries(norm.dropped)) droppedCharacters[ch] = (droppedCharacters[ch] ?? 0) + n;
  jobs.push({
    id: `id/${subject}/instructions/marked-check`,
    subject,
    conceptId: "instructions",
    frameId: "marked-check",
    text,
    ttsText: norm.text,
    publicPath: CFG.markedCheckAudio(subject, "id"),
  });
}

const bad = jobs.filter((job) => !job.ttsText || /[^a-z\s.,?!:;']/.test(job.ttsText));
if (bad.length > 0) {
  console.error(`Normalisation left unsupported characters in ${bad.length} frame(s):`);
  for (const job of bad.slice(0, 5)) console.error(`  ${job.id}: ${JSON.stringify(job.ttsText)}`);
  process.exit(1);
}
if (DRY) {
  console.log(`Indonesian audio dry run: ${jobs.length} frames (${jobs.length - CFG.AUDIO_SUBJECTS.length} lesson frames + ${CFG.AUDIO_SUBJECTS.length} instruction clips)`);
  console.log(`lessons=${ID.INDONESIAN_LESSONS.length} subjects=${CFG.AUDIO_SUBJECTS.length}`);
  console.log(`droppedCharacters=${JSON.stringify(droppedCharacters)}`);
  for (const job of jobs.slice(0, 3)) console.log(`- ${job.id}\n  page: ${job.text}\n  tts : ${job.ttsText}`);
  process.exit(0);
}

const hash = (text) => createHash("sha1").update(text).digest("hex").slice(0, 16);
const outPath = (publicPath) => join(ROOT, "public", publicPath.replace(/^\//, ""));
const scratchFor = (id) => join(tmpdir(), `openmind-id-${process.pid}-${id.replace(/[^a-zA-Z0-9-]/g, "-")}.wav`);
let previous = { frames: {}, lessons: {} };
try { previous = JSON.parse(readFileSync(REPORT, "utf8")); } catch { /* first run */ }
const stale = FORCE
  ? jobs
  : jobs.filter((job) => !existsSync(outPath(job.publicPath)) || previous.frames?.[job.id]?.hash !== hash(job.ttsText));
console.log(`Synthesising ${stale.length} Indonesian frames with one piper pass (${jobs.length - stale.length} unchanged) …`);
if (stale.length > 0) {
  const jobFile = join(tmpdir(), `openmind-id-jobs-${process.pid}.json`);
  writeFileSync(jobFile, JSON.stringify(stale.map((job) => ({ id: job.id, text: job.ttsText, out: scratchFor(job.id) }))), "utf8");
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
}

const loudness = `loudnorm=I=${CONFIG.loudness.integratedLufs}:TP=${CONFIG.loudness.truePeakDb}:LRA=${CONFIG.loudness.rangeLu}`;
const report = {
  voice: "rhasspy/piper-voices id_ID/news_tts medium (piper Indonesian, espeak-ng id phonemes)",
  model: MODEL_ID,
  modelFile: "id_ID-news_tts-medium.onnx",
  license: MODEL_LICENSE,
  attribution: MODEL_URL,
  dataset: DATASET_URL,
  datasetLicense: MODEL_LICENSE,
  baseModelNote: "The voice model card says it is finetuned from the US English hifi_tts_92 base; it is used here only for Indonesian text.",
  engine: "piper (VITS, espeak-ng Indonesian phonemes)",
  language: "id",
  script: "Latin, left to right",
  format: {
    container: CONFIG.format,
    codec: CONFIG.codec,
    bitrate: CONFIG.bitrate,
    sampleRate: CONFIG.sampleRate,
    channels: CONFIG.channels,
  },
  clipCount: jobs.length,
  normalization: "lowercase; digits, decimals, fractions and maths symbols written as spoken Indonesian words; superscripts read as pangkat; Greek letters and unit symbols spelled; unsupported characters replaced by spaces and counted in droppedCharacters",
  droppedCharacters,
  unplayedByHuman: true,
  playNote: "Files measured with ffprobe and decoded with ffmpeg only; never played aloud on the rendering machine.",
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
        hash: hash(job.ttsText),
        bytes,
        audio: job.publicPath,
        subject: job.subject,
        conceptId: job.conceptId,
        words: job.text.trim().split(/\s+/).filter(Boolean).length,
        ttsWords: job.ttsText.trim().split(/\s+/).filter(Boolean).length,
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

// Measure every file with ffprobe and decode every file with ffmpeg. Nothing is played.
let measured = 0;
let decoded = 0;
let totalSeconds = 0;
let totalBytes = 0;
const measureQueue = [...jobs];
async function measurer() {
  while (measureQueue.length > 0) {
    const job = measureQueue.shift();
    if (!job) return;
    const target = outPath(job.publicPath);
    try {
      const { stdout } = await run("ffprobe", [
        "-v", "error",
        "-show_entries", "format=duration,size",
        "-show_entries", "stream=codec_name,sample_rate,channels",
        "-of", "json", target,
      ], { maxBuffer: 1024 * 1024 });
      const info = JSON.parse(stdout);
      const stream = info.streams?.[0] ?? {};
      const duration = Number(info.format?.duration ?? 0);
      if (stream.codec_name !== CONFIG.codec || Number(stream.sample_rate) !== CONFIG.sampleRate || Number(stream.channels) !== CONFIG.channels || !(duration > 0)) {
        throw new Error(`unexpected stream ${JSON.stringify(stream)} duration ${duration}`);
      }
      await run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-i", target, "-f", "null", "-"], { maxBuffer: 4 * 1024 * 1024 });
      const entry = report.frames[job.id];
      if (entry) {
        entry.durationSec = Math.round(duration * 1000) / 1000;
        entry.measured = true;
        entry.decoded = true;
      }
      measured += 1;
      decoded += 1;
      totalSeconds += duration;
      totalBytes += Number(info.format?.size ?? statSync(target).size);
    } catch (error) {
      failures.push(`${job.id}: measure/decode failed: ${error?.message ?? error}`);
    }
  }
}
await Promise.all([measurer(), measurer(), measurer(), measurer(), measurer(), measurer(), measurer(), measurer()]);

const totals = {};
for (const job of jobs) {
  const entry = report.frames[job.id];
  if (!entry) continue;
  const key = `${job.subject}/${job.conceptId}`;
  const bucket = totals[key] ?? { subject: job.subject, conceptId: job.conceptId, frames: 0, bytes: 0, seconds: 0 };
  bucket.frames += 1;
  bucket.bytes += entry.bytes;
  bucket.seconds += entry.durationSec ?? 0;
  totals[key] = bucket;
}
for (const bucket of Object.values(totals)) bucket.seconds = Math.round(bucket.seconds * 1000) / 1000;
report.lessons = totals;
report.totals = {
  lessons: ID.INDONESIAN_LESSONS.length,
  subjects: CFG.AUDIO_SUBJECTS.length,
  frames: jobs.length,
  lessonFrames: jobs.length - CFG.AUDIO_SUBJECTS.length,
  instructionClips: CFG.AUDIO_SUBJECTS.length,
  measured,
  decoded,
  bytes: totalBytes,
  seconds: Math.round(totalSeconds * 1000) / 1000,
};
const overBudget = [];
for (const lesson of ID.INDONESIAN_LESSONS) {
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
console.log(`✓ rendered ${rendered} updated Indonesian frames across ${ID.INDONESIAN_LESSONS.length} lessons (${jobs.length} total frames in public/audio/id)`);
console.log(`✓ measured ${measured} and decoded ${decoded} clips, ${totalBytes} bytes, ${totalSeconds.toFixed(1)} s`);
console.log(`droppedCharacters=${JSON.stringify(droppedCharacters)}`);
