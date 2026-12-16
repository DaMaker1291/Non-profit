#!/usr/bin/env node
// Render the Hausa draft lessons' spoken sections with the offline community
// Piper/VITS Hausa model (adab-tech/murya-piper-hausa-tts, CC BY-NC-SA 4.0).
// One model load synthesises every frame, then ffmpeg converts each take to
// mono AAC at the same 32 kbps / 22.05 kHz budget as the English lesson audio.
// Output: public/audio/ha/<subject>/<concept>/<frame>.m4a.
//
// The community model's character map accepts lowercase Latin letters and the
// hooked letters ɓ ɗ ƙ ƴ, plus a small punctuation set, but not uppercase
// letters, digits or mathematical symbols. Text is normalised to spoken Hausa
// before synthesis: lowercase, numbers and symbols written as Hausa words, and
// unsupported characters removed. The page text is never changed.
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
const HA = require("../.verify/lessons/authored/ha/index.js");
const CONFIG = CFG.LESSON_AUDIO_CONFIG;
const MODEL = resolve(process.env.PIPER_MODEL || "/tmp/piper-ha/model.onnx");
const FORCE = process.argv.includes("--force");
const DRY = process.argv.includes("--dry-run");
const PYTHON = process.env.PYTHON || "/opt/homebrew/opt/python@3.11/bin/python3.11";
const REPORT = join(ROOT, "audit", "hausa-audio.json");
const MODEL_ID = "adab-tech/murya-piper-hausa-tts";
const MODEL_LICENSE = "CC BY-NC-SA 4.0";
const MODEL_URL = "https://huggingface.co/adab-tech/murya-piper-hausa-tts";

if (!existsSync(MODEL)) {
  console.error(`Missing piper Hausa model: ${MODEL}`);
  process.exit(1);
}

// ── Spoken Hausa normalisation (for the TTS model only) ─────────────────────
const ONES = ["sifili", "ɗaya", "biyu", "uku", "huɗu", "biyar", "shida", "bakwai", "takwas", "tara"];
const TENS = {
  20: "ashirin", 30: "talatin", 40: "arba'in", 50: "hamsin",
  60: "sittin", 70: "saba'in", 80: "tamanin", 90: "casa'in",
};
function under100(n) {
  if (n < 10) return ONES[n];
  const t = Math.floor(n / 10) * 10;
  const r = n % 10;
  return TENS[t] + (r ? ` da ${ONES[r]}` : "");
}
function integerWords(value) {
  let n = Math.floor(value);
  if (n === 0) return "sifili";
  const parts = [];
  if (n >= 1_000_000) {
    const m = Math.floor(n / 1_000_000);
    parts.push(`${integerWords(m)} miliyan`);
    n %= 1_000_000;
  }
  if (n >= 1_000) {
    const th = Math.floor(n / 1_000);
    parts.push(th === 1 ? "dubu" : `dubu ${integerWords(th)}`);
    n %= 1_000;
  }
  if (n >= 100) {
    const h = Math.floor(n / 100);
    parts.push(h === 1 ? "ɗari" : `ɗari ${ONES[h]}`);
    n %= 100;
  }
  if (n > 0) parts.push(under100(n));
  return parts.join(" da ");
}
function numberWords(match) {
  const [whole, frac] = match.split(".");
  const head = integerWords(Number(whole));
  if (frac === undefined) return head;
  const digits = [...frac].map((d) => ONES[Number(d)]).join(" ");
  return `${head} digo ${digits}`;
}
const SUPERSCRIPT = {
  "⁰": " sifili", "¹": " ɗaya", "²": " murabba'i", "³": " kub",
  "⁴": " na huɗu", "⁵": " na biyar", "⁶": " na shida", "⁷": " na bakwai",
  "⁸": " na takwas", "⁹": " na tara", "⁻": " mara ", "⁺": " ƙari ",
};
const SUBSCRIPT = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
const SYMBOLS = {
  "°C": " digiri celsius ", "×": " sau ", "·": " sau ", "÷": " raba ", "/": " bisa ",
  "+": " da ", "=": " daidai da ", "≈": " kusan daidai da ", "≤": " ƙasa da ko daidai da ",
  "≥": " sama da ko daidai da ", "<": " ƙasa da ", ">": " sama da ", "%": " kashi ",
  "→": " zuwa ", "←": " daga ", "⇒": " yana nufin ", "⇌": " daidai da ", "↔": " daidai da ",
  "±": " fiye ko ƙasa da ", "√": " tushen ", "π": " pi ", "°": " digiri ",
  "Δ": " canjin ", "∞": " mara iyaka ", "≠": " ba daidai ba ", "∴": " saboda haka ",
  "∵": " domin ", "∈": " na cikin ", "∪": " haɗe da ", "∩": " da ",
  "∝": " daidai gwargwado ", "Σ": " jimlar ", "λ": " lambda ", "θ": " theta ",
  "Ω": " ohm ", "μ": " micro ", "α": " alpha ", "β": " beta ", "½": " rabin ",
  "¼": " rubu'in ", "¾": " uku bisa huɗu ", "&": " da ", "@": " a ",
  "−": "-", "–": "-", "—": "-", "“": " ", "”": " ", "‘": " ", "’": "'",
};
/** Turn lesson text into the lowercase Hausa character stream the model accepts. */
export function normalizeForPiper(text) {
  let s = text.normalize("NFC").toLowerCase();
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]/g, (ch) => SUPERSCRIPT[ch] ?? " ");
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (ch) => SUBSCRIPT[ch] ?? " ");
  for (const [from, to] of Object.entries(SYMBOLS)) s = s.split(from).join(to);
  // A hyphen between letters is a word break; any other dash is spoken "debe".
  s = s.replace(/([a-zɓɗƙƴ])-([a-zɓɗƙƴ])/g, "$1 $2");
  s = s.replace(/-/g, " debe ");
  s = s.replace(/\d+(?:\.\d+)?/g, numberWords);
  s = s.replace(/[^a-zɓɗƙƴ\s.,?!:;']/g, " ");
  return s.replace(/\s+/g, " ").replace(/\s+([.,?!:;])/g, "$1").trim();
}

const jobs = [];
for (const lesson of HA.HAUSA_LESSONS) {
  const figure = F.audioFigureFor(lesson, null);
  const frames = F.audioFramesFor(lesson, figure, "ha");
  if (frames.length === 0) {
    console.error(`No Hausa audio frames for ${lesson.conceptId}`);
    process.exit(1);
  }
  for (const frame of frames) {
    jobs.push({
      id: `ha/${lesson.subject}/${lesson.conceptId}/${frame.id}`,
      subject: lesson.subject,
      conceptId: lesson.conceptId,
      frameId: frame.id,
      text: frame.speech,
      ttsText: normalizeForPiper(frame.speech),
      publicPath: frame.audio,
    });
  }
}
for (const subject of CFG.AUDIO_SUBJECTS) {
  const text = CFG.markedCheckInstructions(subject, "ha");
  jobs.push({
    id: `ha/${subject}/instructions/marked-check`,
    subject,
    conceptId: "instructions",
    frameId: "marked-check",
    text,
    ttsText: normalizeForPiper(text),
    publicPath: CFG.markedCheckAudio(subject, "ha"),
  });
}

const bad = jobs.filter((job) => !job.ttsText || /[^a-zɓɗƙƴ\s.,?!:;']/.test(job.ttsText));
if (bad.length > 0) {
  console.error(`Normalisation left unsupported characters in ${bad.length} frame(s):`);
  for (const job of bad.slice(0, 5)) console.error(`  ${job.id}: ${JSON.stringify(job.ttsText)}`);
  process.exit(1);
}
if (DRY) {
  console.log(`Hausa audio dry run: ${jobs.length} frames (${jobs.length - CFG.AUDIO_SUBJECTS.length} lesson frames + ${CFG.AUDIO_SUBJECTS.length} instruction clips)`);
  console.log(`lessons=${HA.HAUSA_LESSONS.length} subjects=${CFG.AUDIO_SUBJECTS.length}`);
  for (const job of jobs.slice(0, 3)) console.log(`- ${job.id}\n  page: ${job.text}\n  tts : ${job.ttsText}`);
  process.exit(0);
}

const hash = (text) => createHash("sha1").update(text).digest("hex").slice(0, 16);
const outPath = (publicPath) => join(ROOT, "public", publicPath.replace(/^\//, ""));
const scratchFor = (id) => join(tmpdir(), `openmind-ha-${process.pid}-${id.replace(/[^a-zA-Z0-9-]/g, "-")}.wav`);
let previous = { frames: {}, lessons: {} };
try { previous = JSON.parse(readFileSync(REPORT, "utf8")); } catch { /* first run */ }
const stale = FORCE
  ? jobs
  : jobs.filter((job) => !existsSync(outPath(job.publicPath)) || previous.frames?.[job.id]?.hash !== hash(job.ttsText));
console.log(`Synthesising ${stale.length} Hausa frames with one piper pass (${jobs.length - stale.length} unchanged) …`);
const jobFile = join(tmpdir(), `openmind-ha-jobs-${process.pid}.json`);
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

const loudness = `loudnorm=I=${CONFIG.loudness.integratedLufs}:TP=${CONFIG.loudness.truePeakDb}:LRA=${CONFIG.loudness.rangeLu}`;
const report = {
  voice: "adab-tech/murya-piper-hausa-tts (piper community model, speaker F2 / id 0)",
  model: MODEL_ID,
  license: MODEL_LICENSE,
  attribution: MODEL_URL,
  language: "ha",
  normalization: "lowercase; digits written as spoken Hausa words; maths symbols written as spoken Hausa words",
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
report.totals = {
  lessons: HA.HAUSA_LESSONS.length,
  subjects: CFG.AUDIO_SUBJECTS.length,
  frames: jobs.length,
  lessonFrames: jobs.length - CFG.AUDIO_SUBJECTS.length,
  instructionClips: CFG.AUDIO_SUBJECTS.length,
};
const overBudget = [];
for (const lesson of HA.HAUSA_LESSONS) {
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
console.log(`✓ rendered ${rendered} updated Hausa frames across ${HA.HAUSA_LESSONS.length} lessons (${jobs.length} total frames in public/audio/ha)`);
