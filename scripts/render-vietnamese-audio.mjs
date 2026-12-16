#!/usr/bin/env node
// Render the Vietnamese draft lessons' spoken sections with the piper
// Vietnamese voice rhasspy/piper-voices vi_VN/vais1000 medium (espeak
// Vietnamese phonemes; model card dataset VAIS-1000, CC BY 4.0). One model load
// synthesises every frame, then ffmpeg converts each take to mono AAC at the
// same 32 kbps / 22.05 kHz budget as the other lesson audio.
// Output: public/audio/vi/<subject>/<concept>/<frame>.m4a.
//
// Before synthesis, digits, decimals, fractions, percentages, superscripts,
// chemical formulae and symbols are written as spoken Vietnamese words. Any
// character the piper voice cannot take is replaced by a space and counted in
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
const VI = require("../.verify/lessons/authored/vi/index.js");
const CONFIG = CFG.LESSON_AUDIO_CONFIG;
const MODEL = resolve(process.env.PIPER_MODEL || "/tmp/piper-vi/vi_VN-vais1000-medium.onnx");
const FORCE = process.argv.includes("--force");
const DRY = process.argv.includes("--dry-run");
const PYTHON = process.env.PYTHON || "/tmp/piper-vi-env/bin/python";
const REPORT = join(ROOT, "audit", "vietnamese-audio.json");
const MODEL_ID = "rhasspy/piper-voices/vi_VN/vais1000/medium";
const MODEL_LICENSE = "CC BY 4.0";
const MODEL_URL = "https://huggingface.co/rhasspy/piper-voices/tree/main/vi/vi_VN/vais1000/medium";
const DATASET_URL = "https://ieee-dataport.org/documents/vais-1000-vietnamese-speech-synthesis-corpus";

if (!existsSync(MODEL)) {
  console.error(`Missing piper Vietnamese model: ${MODEL}`);
  process.exit(1);
}

// ── Spoken Vietnamese normalisation (for the TTS model only) ───────────────
const DIGITS = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
function under1000(n, full = false) {
  const h = Math.floor(n / 100);
  const t = Math.floor((n % 100) / 10);
  const u = n % 10;
  const out = [];
  if (h > 0) out.push(DIGITS[h], "trăm");
  else if (full) out.push("không trăm");
  if (t > 0) {
    if (t === 1) out.push("mười");
    else out.push(DIGITS[t], "mươi");
    if (u > 0) {
      if (t > 1 && u === 1) out.push("mốt");
      else if (t >= 1 && u === 5) out.push("lăm");
      else if (t > 1 && u === 4) out.push("tư");
      else out.push(DIGITS[u]);
    }
  } else if (u > 0) {
    if (h > 0 || full) out.push("linh");
    out.push(DIGITS[u]);
  }
  return out.join(" ").trim() || "không";
}
function integerWords(value) {
  let n = Math.floor(Number(value) || 0);
  if (n === 0) return "không";
  const scales = [
    [1_000_000_000_000, "nghìn tỉ"],
    [1_000_000_000, "tỉ"],
    [1_000_000, "triệu"],
    [1_000, "nghìn"],
    [1, ""],
  ];
  const parts = [];
  for (const [size, name] of scales) {
    if (n < size) continue;
    const head = Math.floor(n / size);
    n %= size;
    parts.push(`${under1000(head, false)}${name ? ` ${name}` : ""}`);
  }
  return parts.join(" ").replace(/\s+/g, " ").trim();
}
function numberWords(value) {
  let s = String(value).replace(/[\u00a0 ]/g, "");
  // Vietnamese thousands dots: 3.040 is three thousand and forty. Decimals use
  // the comma in Vietnamese lesson text, so a dot grouping three digits is a
  // thousands separator, not a decimal point.
  if (/^[1-9]\d{0,2}(?:\.\d{3})+$/.test(s)) return integerWords(s.replace(/\./g, ""));
  const sep = s.includes(",") ? "," : s.includes(".") ? "." : null;
  if (!sep) return integerWords(s);
  const at = s.indexOf(sep);
  const whole = s.slice(0, at) || "0";
  const frac = s.slice(at + 1);
  return `${integerWords(whole)} phẩy ${[...frac].map((d) => DIGITS[Number(d)] ?? "không").join(" ")}`;
}
function superscriptWords(run) {
  const n = Number([...run].map((ch) => ({ "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" }[ch] ?? "")).join(""));
  return Number.isFinite(n) ? integerWords(n) : "";
}
function denominatorWords(b) {
  if (/^[1-9]\d?$/.test(b)) {
    const n = Number(b);
    if (n === 2) return "hai";
    if (n === 4) return "tư";
    if (n <= 9) return DIGITS[n];
  }
  return integerWords(b);
}

const CHEMICALS = {
  "c₆h₁₂o₆": "glucozơ",
  "caco₃": "canxi cacbonat",
  "cuso₄": "đồng sunfat",
  "c₃h₈": "propan",
  "c₄h₁₀": "butan",
  "ch₄": "mêtan",
  "h₂o": "nước",
  "co₂": "cacbon đioxit",
  "o₂": "khí oxi",
  "h₂": "khí hiđro",
  "n₂": "khí nitơ",
  "nh₃": "amoniac",
  "naoh": "natri hiđroxit",
  "hcl": "axit clohiđric",
  "nacl": "natri clorua",
  "mgo": "magie oxit",
  "co₃²⁻": "ion cacbonat",
  "so₄²⁻": "ion sunfat",
  "h⁺": "ion hiđro",
  "oh⁻": "ion hiđroxit",
};
const FORMULA_UNITS = [
  ["kj/mol", " ki lô jun trên mol "],
  ["kj mol⁻¹", " ki lô jun trên mol "],
  ["g/mol", " gam trên mol "],
  ["g/cm³", " gam trên xăng ti mét khối "],
  ["mol/dm³", " mol trên đề xi mét khối "],
  ["mol/l", " mol trên lít "],
  ["kj", " ki lô jun "],
  ["m/s", " mét trên giây "],
  ["n/m", " niu tơn trên mét "],
  ["cm³", " xăng ti mét khối "],
  ["dm³", " đề xi mét khối "],
  ["m³", " mét khối "],
  ["cm²", " xăng ti mét vuông "],
  ["m²", " mét vuông "],
  ["cm", " xăng ti mét "],
  ["mm", " mi li mét "],
  ["dm", " đề xi mét "],
  ["°c", " độ xê "],
];
const SYMBOLS = {
  "×": " nhân ", "·": " nhân ", "÷": " chia ", "−": " trừ ", "–": " đến ", "—": " đến ",
  "+": " cộng ", "=": " bằng ", "≈": " xấp xỉ ", "≤": " nhỏ hơn hoặc bằng ",
  "≥": " lớn hơn hoặc bằng ", "<": " nhỏ hơn ", ">": " lớn hơn ", "≠": " khác ",
  "→": " tạo ra ", "←": " từ ", "⇒": " suy ra ", "⇌": " cân bằng thuận nghịch ",
  "↔": " qua lại ", "±": " cộng trừ ", "√": " căn bậc hai của ", "∛": " căn bậc ba của ",
  "π": " pi ", "°": " độ ", "Δ": " đen ta ", "δ": " đen ta ", "∞": " vô cùng ", "ω": " ôm ", "σ": " tổng ",
  "Ω": " ôm ", "μ": " mi ", "µ": " mi ", "θ": " tê ta ", "λ": " lam đa ",
  "α": " an pha ", "β": " bê ta ", "γ": " ga ma ", "Σ": " tổng ", "∈": " thuộc ",
  "∪": " hợp ", "∩": " giao ", "∝": " tỉ lệ thuận ", "≠": " khác ",
  "&": " và ", "_": " ", "•": " ", "✓": " ", "✔": " ", "✗": " ", "£": " bảng ", "$": " đô la ",
  "⁄": " trên ", "\u00a0": " ", "\u201c": " ", "\u201d": " ", "\u2018": " ", "\u2019": "'",
};
const SUBSCRIPT = { "₀": " không ", "₁": " một ", "₂": " hai ", "₃": " ba ", "₄": " bốn ", "₅": " năm ", "₆": " sáu ", "₇": " bảy ", "₈": " tám ", "₉": " chín ", "ₐ": " a ", "ₑ": " e ", "ₒ": " o ", "ₓ": " x ", "ᵣ": " r ", "ₙ": " n " };
const SUPER = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };
const VIETNAMESE_LETTERS = "a-zàáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ";

/** Turn lesson text into the lowercase Vietnamese character stream the model accepts. */
export function normalizeForPiper(text) {
  let s = text.normalize("NFC").toLowerCase().replace(/\u200b/g, " ").replace(/ⁿ/g, " mũ n ").replace(/ᵐ/g, " mũ m ");
  // Chemical formulae and units first, while their scripts are intact.
  for (const [formula, name] of Object.entries(CHEMICALS)) s = s.split(formula).join(` ${name} `);
  s = s.replace(/([a-z])-([a-zà-ỹ])/g, "$1 $2");
  s = s.replace(/(\d)\s*-\s*(\d)/g, "$1 đến $2");
  s = s.replace(/(^|[^\p{L}\d])-(?=\d)/gu, "$1 trừ ");
  s = s.replace(/−\s*\(\s*−\s*/g, " trừ âm ");
  for (const [unit, words] of FORMULA_UNITS) s = s.split(unit).join(words);
  // Short units after a number: say them in words, not as letters. Use a
  // Unicode boundary so a unit letter does not eat the first letter of a
  // Vietnamese word ("5 và" must not become "năm vônà").
  const END = "(?![\\p{L}\\p{N}])";
  const SHORT_UNITS = [
    [/(\d)\s*kg/g, "$1 ki lô gam"], [/(\d)\s*mg/g, "$1 mi li gam"],
    [/(\d)\s*g/g, "$1 gam"], [/(\d)\s*m/g, "$1 mét"],
    [/(\d)\s*km/g, "$1 ki lô mét"], [/(\d)\s*ml/g, "$1 mi li lít"],
    [/(\d)\s*min/g, "$1 phút"], [/(\d)\s*h/g, "$1 giờ"],
    [/(\d)\s*l/g, "$1 lít"], [/(\d)\s*s/g, "$1 giây"],
    [/(\d)\s*v/g, "$1 vôn"], [/(\d)\s*a/g, "$1 ampe"],
    [/(\d)\s*w/g, "$1 oát"], [/(\d)\s*j/g, "$1 jun"],
    [/(\d)\s*n/g, "$1 niu tơn"], [/(\d)\s*pa/g, "$1 pát"],
    [/(\d)\s*hz/g, "$1 héc"], [/(\d)\s*k/g, "$1 kenvin"],
  ];
  for (const [re, words] of SHORT_UNITS) {
    const src = re.source + END;
    s = s.replace(new RegExp(src, "gu"), words);
  }
  // Superscripts: x² -> x mũ hai; 10²³ -> 10 mũ hai mươi ba.
  s = s.replace(/([a-zà-ỹ0-9)\]])\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_m, base, run) => `${base} mũ ${superscriptWords(run)}`);
  s = s.replace(/⁻([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_m, run) => ` mũ trừ ${superscriptWords(run)} `);
  s = s.replace(/⁺([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_m, run) => ` mũ cộng ${superscriptWords(run)} `);
  s = s.replace(/⁻/g, " trừ ").replace(/⁺/g, " cộng ");
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (run) => ` ${superscriptWords(run)} `);
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉ₐₑₒₓᵣₙ]/g, (ch) => SUBSCRIPT[ch] ?? " ");
  // Percentages and fractions before the general number pass.
  s = s.replace(/(\d+(?:[.,]\d+)?)\s*%/g, (_m, v) => ` ${numberWords(v)} phần trăm `);
  s = s.replace(/(\d+)\s+(\d+)\s*\/\s*(\d+)/g, (_m, w, a, b) => ` ${integerWords(w)} và ${integerWords(a)} phần ${denominatorWords(b)} `);
  s = s.replace(/(\d+)\s*\/\s*(\d+)/g, (_m, a, b) => ` ${integerWords(a)} phần ${denominatorWords(b)} `);
  s = s.replace(/\b([1-9]\d{0,2})((?:\.\d{3})+)\b/g, (_m, head, groups) => head + groups.replace(/\./g, ""));
  s = s.replace(/(\d+)\s*:\s*(\d+)/g, (_m, a, b) => ` ${integerWords(a)} trên ${integerWords(b)} `);
  s = s.replace(/%/g, " phần trăm ");
  for (const [from, to] of Object.entries(SYMBOLS)) s = s.split(from).join(to);
  s = s.replace(/-/g, " ");
  s = s.replace(/\^/g, " mũ ");
  s = s.replace(/\//g, " trên ");
  s = s.replace(/\d+(?:[.,]\d+)?/g, (v) => ` ${numberWords(v)} `);
  s = s.replace(new RegExp(`[^${VIETNAMESE_LETTERS}\\s.,?!:;']`, "g"), (ch) => `@@${ch}@@`);
  const dropped = {};
  s = s.replace(/@@(.)@@/g, (_, ch) => { dropped[ch] = (dropped[ch] ?? 0) + 1; return " "; });
  s = s.replace(/\s+/g, " ").replace(/\s+([.,?!:;])/g, "$1").trim();
  return { text: s, dropped };
}

const jobs = [];
const droppedCharacters = {};
for (const lesson of VI.VIETNAMESE_LESSONS) {
  const figure = F.audioFigureFor(lesson, null);
  const frames = F.audioFramesFor(lesson, figure, "vi");
  if (frames.length === 0) {
    console.error(`No Vietnamese audio frames for ${lesson.conceptId}`);
    process.exit(1);
  }
  for (const frame of frames) {
    const norm = normalizeForPiper(frame.speech);
    for (const [ch, n] of Object.entries(norm.dropped)) droppedCharacters[ch] = (droppedCharacters[ch] ?? 0) + n;
    jobs.push({
      id: `vi/${lesson.subject}/${lesson.conceptId}/${frame.id}`,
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
  const text = CFG.markedCheckInstructions(subject, "vi");
  const norm = normalizeForPiper(text);
  for (const [ch, n] of Object.entries(norm.dropped)) droppedCharacters[ch] = (droppedCharacters[ch] ?? 0) + n;
  jobs.push({
    id: `vi/${subject}/instructions/marked-check`,
    subject,
    conceptId: "instructions",
    frameId: "marked-check",
    text,
    ttsText: norm.text,
    publicPath: CFG.markedCheckAudio(subject, "vi"),
  });
}

const bad = jobs.filter((job) => !job.ttsText || new RegExp(`[^${VIETNAMESE_LETTERS}\\s.,?!:;']`).test(job.ttsText));
if (bad.length > 0) {
  console.error(`Normalisation left unsupported characters in ${bad.length} frame(s):`);
  for (const job of bad.slice(0, 5)) console.error(`  ${job.id}: ${JSON.stringify(job.ttsText)}`);
  process.exit(1);
}
if (DRY) {
  console.log(`Vietnamese audio dry run: ${jobs.length} frames (${jobs.length - CFG.AUDIO_SUBJECTS.length} lesson frames + ${CFG.AUDIO_SUBJECTS.length} instruction clips)`);
  console.log(`lessons=${VI.VIETNAMESE_LESSONS.length} subjects=${CFG.AUDIO_SUBJECTS.length}`);
  console.log(`droppedCharacters=${JSON.stringify(droppedCharacters)}`);
  for (const job of jobs.slice(0, 4)) console.log(`- ${job.id}\n  page: ${job.text}\n  tts : ${job.ttsText}`);
  for (const job of jobs.filter((j) => j.conceptId === "instructions").slice(0, 1)) console.log(`- ${job.id}\n  tts : ${job.ttsText}`);
  process.exit(0);
}

const hash = (text) => createHash("sha1").update(text).digest("hex").slice(0, 16);
const outPath = (publicPath) => join(ROOT, "public", publicPath.replace(/^\//, ""));
const scratchFor = (id) => join(tmpdir(), `openmind-vi-${process.pid}-${id.replace(/[^a-zA-Z0-9-]/g, "-")}.wav`);
let previous = { frames: {}, lessons: {} };
try { previous = JSON.parse(readFileSync(REPORT, "utf8")); } catch { /* first run */ }
const stale = FORCE
  ? jobs
  : jobs.filter((job) => !existsSync(outPath(job.publicPath)) || previous.frames?.[job.id]?.hash !== hash(job.ttsText));
console.log(`Synthesising ${stale.length} Vietnamese frames with one piper pass (${jobs.length - stale.length} unchanged) …`);
if (stale.length > 0) {
  const jobFile = join(tmpdir(), `openmind-vi-jobs-${process.pid}.json`);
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
  voice: "rhasspy/piper-voices vi_VN/vais1000 medium (piper Vietnamese, espeak-ng vi phonemes)",
  model: MODEL_ID,
  modelFile: "vi_VN-vais1000-medium.onnx",
  license: MODEL_LICENSE,
  licenseNote: "The voice card lists the training dataset licence as CC BY 4.0; the piper-voices repository metadata is MIT. The card requires Piper 1.5 or higher; rendered with piper-tts 1.9.2.",
  attribution: MODEL_URL,
  dataset: DATASET_URL,
  datasetLicense: MODEL_LICENSE,
  baseModelNote: "The voice card says it is finetuned from the US English hifi_tts_92 base (Cori Samuel); it is used here only for Vietnamese text.",
  engine: "piper (VITS, espeak-ng Vietnamese phonemes)",
  language: "vi",
  script: "Latin with Vietnamese diacritics, left to right",
  format: {
    container: CONFIG.format,
    codec: CONFIG.codec,
    bitrate: CONFIG.bitrate,
    sampleRate: CONFIG.sampleRate,
    channels: CONFIG.channels,
  },
  clipCount: jobs.length,
  normalization: "lowercase NFC; digits, decimals, fractions, percentages and symbols written as spoken Vietnamese words; superscripts read as mũ; chemical formulae and units spelled in Vietnamese; unsupported characters replaced by spaces and counted in droppedCharacters",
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
  lessons: VI.VIETNAMESE_LESSONS.length,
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
for (const lesson of VI.VIETNAMESE_LESSONS) {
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
console.log(`✓ rendered ${rendered} updated Vietnamese frames across ${VI.VIETNAMESE_LESSONS.length} lessons (${jobs.length} total frames in public/audio/vi)`);
console.log(`✓ measured ${measured} and decoded ${decoded} clips, ${totalBytes} bytes, ${totalSeconds.toFixed(1)} s`);
console.log(`droppedCharacters=${JSON.stringify(droppedCharacters)}`);
