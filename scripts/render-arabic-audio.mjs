#!/usr/bin/env node
// Render the 24 Arabic draft lessons' spoken frames with the Arabic piper voice
// rhasspy/piper-voices ar_JO/kareem medium (espeak-ng ar phonemes).
// One model load synthesises every frame, then scripts/process-lesson-audio.py
// applies the same frame rules as the English audio: trim/pad 0.05/0.10 s, cap
// gaps at 0.28 s, one pitch-preserving atempo per lesson to ~134 WPM, EBU R128
// -16 LUFS, true peak below -1.5 dBFS, no clipping. Nothing is played aloud.
//
// Output: public/audio/ar/<subject>/<concept>/<frame>.m4a and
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
const AR = require("../.verify/lessons/authored/ar/index.js");
const CONFIG = CFG.LESSON_AUDIO_CONFIG;
const MODEL = resolve(process.env.PIPER_MODEL || "/tmp/piper-ar/ar_JO-kareem-medium.onnx");
const PYTHON = process.env.PYTHON || "/tmp/piper-vi-env/bin/python";
const REPORT = join(ROOT, "audit", "arabic-audio.json");
const DRY = process.argv.includes("--dry-run");
const SAMPLE = process.argv.find((a) => a.startsWith("--sample="))?.split("=")[1] ?? null;
const DUMP = process.argv.find((a) => a.startsWith("--dump="))?.split("=")[1] ?? null;
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.split("=")[1] ?? null;
const MERGE = process.argv.includes("--merge");
const TARGET_WPM = Number(process.env.TARGET_WPM || 134);
const TP_TARGET = Number(process.env.TP_TARGET || -3.0);
const LUFS_TARGET = Number(process.env.LUFS_TARGET || CONFIG.loudness.integratedLufs);

if (!existsSync(MODEL)) {
  console.error(`Missing piper Arabic model: ${MODEL}`);
  process.exit(1);
}

// ── Spoken Arabic normalisation (for the TTS model only) ────────────────────
const UNITS = ["صفر", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة"];
const TEENS = [
  "عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر",
  "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر",
];
const TENS = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
const HUNDREDS = ["", "مائة", "مائتان", "ثلاثمائة", "أربعمائة", "خمسمائة", "ستمائة", "سبعمائة", "ثمانمائة", "تسعمائة"];

function under100(n) {
  if (n < 10) return UNITS[n];
  if (n < 20) return TEENS[n - 10];
  const t = Math.floor(n / 10);
  const u = n % 10;
  return u === 0 ? TENS[t] : `${UNITS[u]} و${TENS[t]}`;
}

function under1000(n) {
  if (n < 100) return under100(n);
  const h = Math.floor(n / 100);
  const rest = n % 100;
  return rest ? `${HUNDREDS[h]} و${under100(rest)}` : HUNDREDS[h];
}

function joinWa(a, b) {
  if (!a) return b;
  if (!b) return a;
  return `${a} و${b}`;
}

function thousandsWords(t) {
  if (t === 1) return "ألف";
  if (t === 2) return "ألفان";
  if (t <= 10) return `${UNITS[t]} آلاف`;
  return `${integerWords(t)} ألف`;
}

function millionsWords(m) {
  if (m === 1) return "مليون";
  if (m === 2) return "مليونان";
  if (m <= 10) return `${UNITS[m]} ملايين`;
  return `${integerWords(m)} مليون`;
}

function integerWords(value) {
  let n = Math.floor(Number(value) || 0);
  if (n === 0) return "صفر";
  if (n < 0) return `سالب ${integerWords(-n)}`;
  if (n < 1000) return under1000(n);
  if (n < 1_000_000) {
    const thousands = Math.floor(n / 1000);
    const rest = n % 1000;
    return joinWa(thousandsWords(thousands), rest ? under1000(rest) : "");
  }
  if (n < 1_000_000_000) {
    const millions = Math.floor(n / 1_000_000);
    const rest = n % 1_000_000;
    return joinWa(millionsWords(millions), rest ? integerWords(rest) : "");
  }
  return String(n);
}

function decimalWords(whole, frac) {
  const fracWords = [...frac].map((d) => UNITS[Number(d)] ?? "صفر").join(" ");
  return `${integerWords(whole)} فاصلة ${fracWords}`;
}

function numberWords(value) {
  const s = String(value);
  if (!s.includes(".")) return integerWords(s);
  const [whole, frac] = s.split(".");
  return decimalWords(whole || "0", frac);
}

const FORMULAS = [
  ["H₂O₂", "فوق أكسيد الهيدروجين"],
  ["H₂SO₄", "حمض الكبريتيك"],
  ["CaCO₃", "كربونات الكالسيوم"],
  ["CuSO₄", "كبريتات النحاس"],
  ["C₆H₁₂O₆", "غلوكوز"],
  ["C₃H₈", "بروبان"],
  ["NaOH", "هيدروكسيد الصوديوم"],
  ["H₂O", "ماء"],
  ["CO₂", "ثاني أكسيد الكربون"],
  ["O₂", "أكسجين"],
  ["H₂", "هيدروجين"],
  ["N₂", "نيتروجين"],
  ["CH₄", "ميثان"],
  ["HCl", "حمض الهيدروكلوريك"],
  ["NH₃", "أمونيا"],
  ["Cl₂", "كلور"],
];

const LATIN_LETTERS = {
  a: "إيه", b: "بي", c: "سي", d: "دي", e: "إي", f: "إف", g: "جي", h: "إتش",
  i: "آي", j: "جاي", k: "كاي", l: "إل", m: "إم", n: "إن", o: "أو", p: "بي",
  q: "كيو", r: "آر", s: "إس", t: "تي", u: "يو", v: "في", w: "دبليو", x: "إكس",
  y: "واي", z: "زد",
};

function normalizeForPiper(text) {
  let s = String(text ?? "");
  // Directional isolates and marks.
  s = s.replace(/[\u2066-\u2069\u200e\u200f\u202a-\u202e\u061c]/g, "");
  // Arabic-Indic and Extended Arabic-Indic digits -> Western digits.
  s = s.replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
  s = s.replace(/[\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
  s = s.replace(/[\u066b]/g, ".").replace(/[\u066c]/g, "").replace(/[\u066a]/g, "%");

  // Named chemical formulas.
  for (const [formula, name] of FORMULAS) s = s.split(formula).join(` ${name} `);

  // Units that carry a digit or a clear symbol.
  s = s.replace(/°C/g, " درجة مئوية ");
  s = s.replace(/dm³/g, " ديسيمتر مكعب ").replace(/cm³/g, " سنتيمتر مكعب ");
  s = s.replace(/dm²/g, " ديسيمتر مربع ").replace(/cm²/g, " سنتيمتر مربع ");
  s = s.replace(/m\/s²/g, " متر لكل ثانية مربعة ").replace(/m\/s/g, " متر لكل ثانية ");
  s = s.replace(/\bkJ\b/g, " كيلو جول ").replace(/\bkg\b/g, " كيلوغرام ");
  s = s.replace(/\bcm\b/g, " سنتيمتر ").replace(/\bdm\b/g, " ديسيمتر ");
  s = s.replace(/\bmm\b/g, " مليمتر ").replace(/\bkm\b/g, " كيلومتر ");
  s = s.replace(/\bmol\b/g, " مول ").replace(/\bHz\b/g, " هرتز ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*V\b/g, "$1 فولت ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*A\b/g, "$1 أمبير ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*Ω/g, "$1 أوم ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*J\b/g, "$1 جول ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*N\b/g, "$1 نيوتن ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*S\b/g, "$1 ثانية ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*L\b/g, "$1 لتر ");
  s = s.replace(/(\d+(?:\.\d+)?)\s*g\b/g, "$1 غرام ");

  // Superscripts and subscripts.
  const SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };
  const SUB = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
  s = s.replace(/([A-Za-z0-9)\]])\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_m, base, run) => {
    const digits = [...run].map((c) => SUP[c] ?? "").join("");
    return `${base} أس ${digits} `;
  });
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => SUP[c] ?? "");
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (c) => SUB[c] ?? "");
  s = s.replace(/ₐ/g, "");

  // Maths and grouping symbols.
  s = s.replace(/⁄/g, "/");
  s = s.replace(/√/g, " جذر ");
  s = s.replace(/[×·⋅*]/g, " ضرب ");
  s = s.replace(/÷/g, " قسمة على ");
  s = s.replace(/[−–—]/g, " ناقص ");
  s = s.replace(/-/g, " ناقص ");
  s = s.replace(/\+/g, " زائد ");
  s = s.replace(/±/g, " زائد أو ناقص ");
  s = s.replace(/=/g, " يساوي ");
  s = s.replace(/≈/g, " تقريبًا يساوي ");
  s = s.replace(/≠/g, " لا يساوي ");
  s = s.replace(/≤/g, " أصغر من أو يساوي ");
  s = s.replace(/≥/g, " أكبر من أو يساوي ");
  s = s.replace(/</g, " أصغر من ");
  s = s.replace(/>/g, " أكبر من ");
  s = s.replace(/[→⇒]/g, " يعطي ");
  s = s.replace(/%/g, " بالمائة ");
  s = s.replace(/°/g, " درجة ");
  s = s.replace(/£/g, " جنيه ");
  s = s.replace(/\$/g, " دولار ");
  s = s.replace(/€/g, " يورو ");
  s = s.replace(/π/g, " باي ");
  s = s.replace(/∞/g, " ما لا نهاية ");
  s = s.replace(/Δ/g, " دلتا ");
  s = s.replace(/Ω/g, " أوم ");
  s = s.replace(/μ/g, " ميكرو ");
  s = s.replace(/[“”"'«»()\[\]{}]/g, " ");
  s = s.replace(/[_^]/g, " ");
  s = s.replace(/\//g, " على ");

  // Thousands separators: 3,040 is one number.
  s = s.replace(/\b(\d{1,3})(?:,(\d{3}))+(?!\d)/g, (m) => m.replace(/,/g, ""));

  // Remaining Latin letters are variables or element letters: say letter names.
  s = s.replace(/[A-Za-z]/g, (letter) => ` ${LATIN_LETTERS[letter.toLowerCase()] ?? " "} `);

  // Every remaining number becomes spoken Arabic words.
  s = s.replace(/\d+(?:\.\d+)?/g, (v) => ` ${numberWords(v)} `);

  // Keep Arabic letters, spaces and sentence punctuation only.
  s = s.replace(/[^\u0600-\u06FF\s.,;:?!،؛؟]/g, " ");
  return s
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:?!،؛؟])/g, "$1")
    .replace(/\.{2,}/g, ".")
    .trim();
}

const hash = (text) => createHash("sha1").update(text).digest("hex").slice(0, 16);
let jobs = [];

for (const lesson of AR.ARABIC_LESSONS) {
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  const frames = F.audioFramesFor(lesson, figure, "ar");
  if (frames.length === 0) {
    console.error(`No Arabic audio frames for ${lesson.conceptId}`);
    process.exit(1);
  }
  for (const frame of frames) {
    const text = frame.speech;
    const ttsText = normalizeForPiper(text);
    jobs.push({
      id: `ar/${lesson.subject}/${lesson.conceptId}/${frame.id}`,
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
  const text = CFG.markedCheckInstructions(subject, "ar");
  const ttsText = normalizeForPiper(text);
  jobs.push({
    id: `ar/${subject}/instructions/marked-check`,
    key: `${subject}/instructions/marked-check`,
    kind: "instructions",
    subject,
    conceptId: "instructions",
    frameId: "marked-check",
    text,
    ttsText,
    words: N.wordCount(ttsText),
    hash: hash(ttsText),
    publicPath: CFG.markedCheckAudio(subject, "ar"),
  });
}

if (ONLY) jobs = jobs.filter((job) => job.id === ONLY || job.id.includes(ONLY));
if (jobs.length === 0) {
  console.error(`No Arabic audio job matches ${ONLY}`);
  process.exit(1);
}

const bad = jobs.filter(
  (job) =>
    !job.ttsText ||
    /\d/.test(job.ttsText) ||
    /[A-Za-z]/.test(job.ttsText) ||
    /[^\u0600-\u06FF\s.,;:?!،؛؟]/.test(job.ttsText),
);
if (bad.length > 0) {
  console.error(`Normalisation left unsupported characters in ${bad.length} frame(s):`);
  for (const job of bad.slice(0, 10)) console.error(`  ${job.id}: ${JSON.stringify(job.ttsText)}`);
  process.exit(1);
}

if (DUMP) {
  writeFileSync(DUMP, JSON.stringify(jobs.map(({ id, text, ttsText }) => ({ id, text, ttsText })), null, 2));
  console.log(`Arabic dry dump: ${jobs.length} jobs -> ${DUMP}`);
  process.exit(0);
}
if (DRY) {
  console.log(`Arabic audio dry run: ${jobs.length} frames (${jobs.length - CFG.AUDIO_SUBJECTS.length} lesson frames + ${CFG.AUDIO_SUBJECTS.length} instruction clips)`);
  console.log(`lessons=${AR.ARABIC_LESSONS.length} subjects=${CFG.AUDIO_SUBJECTS.length}`);
  const sample = SAMPLE ? jobs.filter((job) => job.id.includes(SAMPLE)) : jobs;
  for (const job of sample.slice(0, 8)) console.log(`- ${job.id}\n  page: ${job.text}\n  tts : ${job.ttsText}`);
  if (!SAMPLE) for (const job of jobs.filter((j) => j.conceptId === "instructions").slice(0, 1)) console.log(`- ${job.id}\n  tts : ${job.ttsText}`);
  process.exit(0);
}

const workDir = join(tmpdir(), `openmind-ar-${process.pid}`);
mkdirSync(workDir, { recursive: true });
const jobFile = join(workDir, "jobs.json");
const wavFor = (job) => join(workDir, `${job.id.replace(/\//g, "__")}.wav`);
writeFileSync(
  jobFile,
  JSON.stringify(jobs.map((job) => ({ id: job.id, text: job.ttsText, out: wavFor(job) }))),
  "utf8",
);

try {
  console.log(`Synthesising ${jobs.length} Arabic frames with one piper pass (${MODEL}) …`);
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
  console.log(`Processing ${jobs.length} Arabic clips to the English frame rules …`);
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
    voice: "rhasspy/piper-voices ar_JO/kareem medium (piper Arabic, espeak-ng ar phonemes)",
    model: "rhasspy/piper-voices/ar/ar_JO/kareem/medium",
    modelFile: "ar_JO-kareem-medium.onnx",
    license: "MIT (piper-voices repository metadata); voice card: https://huggingface.co/rhasspy/piper-voices/tree/main/ar/ar_JO/kareem/medium",
    engine: "piper (VITS, espeak-ng ar phonemes)",
    language: "ar",
    format: {
      container: CONFIG.format,
      codec: CONFIG.codec,
      bitrate: CONFIG.bitrate,
      sampleRate: CONFIG.sampleRate,
      channels: CONFIG.channels,
    },
    clipCount: jobs.length,
    normalization:
      "Arabic spoken form: Latin variables, symbols, units, formulae and equations written as Arabic words; digits, decimals, fractions, percentages and currency written as spoken Arabic words; directional isolates removed",
    unplayedByHuman: true,
    playNote: "Files measured with ffprobe and decoded with ffmpeg only; never played aloud on the rendering machine.",
    frames,
    lessons: result.lessons,
    failures: result.failures,
    totals: {
      lessons: AR.ARABIC_LESSONS.length,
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
  console.log(`✓ rendered ${jobs.length} Arabic frames across ${AR.ARABIC_LESSONS.length} lessons (${totalBytes} bytes, ${totalSeconds.toFixed(1)} s)`);
  console.log(`✓ frame checks: ${jobs.length - failedFrames}/${jobs.length} pass`);
  if (failedFrames > 0) process.exitCode = 1;
} finally {
  try {
    rmSync(workDir, { recursive: true, force: true });
  } catch {
    /* best effort */
  }
}
