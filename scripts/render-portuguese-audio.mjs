#!/usr/bin/env node
// Render the 24 Portuguese draft lessons' spoken frames with the Brazilian
// Portuguese piper voice rhasspy/piper-voices pt_BR/faber medium (espeak-ng
// pt-br phonemes). One model load synthesises every frame, then
// scripts/process-lesson-audio.py applies the same frame rules as the English
// audio: trim/pad 0.05/0.10 s, cap gaps at 0.28 s, one pitch-preserving atempo
// per lesson to ~134 WPM, EBU R128 -16 LUFS, true peak below -1.5 dBFS, no
// clipping. Nothing is played aloud.
//
// Output: public/audio/pt/<subject>/<concept>/<frame>.m4a and
// audit/portuguese-audio.json.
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
const PT = require("../.verify/lessons/authored/pt/index.js");
const CONFIG = CFG.LESSON_AUDIO_CONFIG;
const MODEL = resolve(process.env.PIPER_MODEL || "/tmp/piper-pt/pt_BR-faber-medium.onnx");
const PYTHON = process.env.PYTHON || "/tmp/piper-vi-env/bin/python";
const REPORT = join(ROOT, "audit", "portuguese-audio.json");
const DRY = process.argv.includes("--dry-run");
const SAMPLE = process.argv.find((a) => a.startsWith("--sample="))?.split("=")[1] ?? null;
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.split("=")[1] ?? null;
const MERGE = process.argv.includes("--merge");
const TARGET_WPM = Number(process.env.TARGET_WPM || 134);
const TP_TARGET = Number(process.env.TP_TARGET || -3.0);
const LUFS_TARGET = Number(process.env.LUFS_TARGET || CONFIG.loudness.integratedLufs);

if (!existsSync(MODEL)) {
  console.error(`Missing piper Portuguese model: ${MODEL}`);
  process.exit(1);
}

// ── Spoken Brazilian Portuguese normalisation (for the TTS model only) ───────
const UNITS = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove"];
const TEENS = ["dez", "onze", "doze", "treze", "catorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove"];
const TENS = ["", "", "vinte", "trinta", "quarenta", "cinquenta", "sessenta", "setenta", "oitenta", "noventa"];
const HUNDREDS = ["", "cem", "duzentos", "trezentos", "quatrocentos", "quinhentos", "seiscentos", "setecentos", "oitocentos", "novecentos"];

function under100(n) {
  if (n < 10) return UNITS[n];
  if (n < 20) return TEENS[n - 10];
  const t = Math.floor(n / 10);
  const u = n % 10;
  if (u === 0) return TENS[t];
  return `${TENS[t]} e ${UNITS[u]}`;
}

function under1000(n) {
  if (n < 100) return under100(n);
  if (n === 100) return "cem";
  const h = Math.floor(n / 100);
  const rest = n % 100;
  const head = h === 1 ? "cento" : HUNDREDS[h];
  return rest ? `${head} e ${under100(rest)}` : head;
}

function integerWords(value) {
  let n = Math.floor(Number(value) || 0);
  if (n === 0) return "zero";
  if (n < 0) return `menos ${integerWords(-n)}`;
  if (n < 1000) return under1000(n);
  if (n < 1_000_000) {
    const thousands = Math.floor(n / 1000);
    const rest = n % 1000;
    const head = thousands === 1 ? "mil" : `${integerWords(thousands)} mil`;
    if (!rest) return head;
    if (rest < 100 || rest % 100 === 0) return `${head} e ${under1000(rest)}`;
    return `${head} ${under1000(rest)}`;
  }
  if (n < 1_000_000_000) {
    const millions = Math.floor(n / 1_000_000);
    const rest = n % 1_000_000;
    const head = millions === 1 ? "um milhão" : `${integerWords(millions)} milhões`;
    if (!rest) return head;
    if (rest < 100 || rest % 100 === 0) return `${head} e ${integerWords(rest)}`;
    return `${head} ${integerWords(rest)}`;
  }
  return String(n);
}

function decimalWords(whole, frac) {
  const fracWords = [...frac].map((d) => UNITS[Number(d)] ?? "zero").join(" ");
  return `${integerWords(whole)} vírgula ${fracWords}`;
}

function numberWords(value) {
  let s = String(value).replace(/\u00a0/g, "").trim();
  s = s.replace(/^(\d{1,3})(?: (\d{3}))+$/, (m) => m.replace(/ /g, ""));
  if (!/[.,]/.test(s)) return integerWords(s);
  const at = s.search(/[.,]/);
  const whole = s.slice(0, at) || "0";
  const frac = s.slice(at + 1);
  return decimalWords(whole, frac);
}

const DENOMINATORS = {
  2: "meio",
  3: "terço",
  4: "quarto",
  5: "quinto",
  6: "sexto",
  8: "oitavo",
  10: "décimo",
  12: "doze avos",
  20: "vigésimo",
  100: "centésimo",
};

function fractionWords(num, den) {
  const n = Number(num);
  const d = Number(den);
  const base = DENOMINATORS[d];
  if (!base) return `${integerWords(n)} sobre ${integerWords(d)}`;
  if (base === "doze avos") return `${integerWords(n)} doze avos`;
  if (n === 1) return d === 2 ? "um meio" : `um ${base}`;
  const plural = base.endsWith("s") ? base : base === "meio" ? "meios" : `${base}s`;
  return `${integerWords(n)} ${plural}`;
}

function mixedWords(whole, num, den) {
  return `${integerWords(whole)} e ${fractionWords(num, den)}`;
}

const ORDINALS = ["", "primeiro", "segundo", "terceiro", "quarto", "quinto", "sexto", "sétimo", "oitavo", "nono", "décimo"];

function normalizeForPiper(text, conceptId = "") {
  let s = text;
  s = s.replace(/\b(\d+)\s*\.?\s*[ºª]/g, (_m, n) => ORDINALS[Number(n)] ?? `${numberWords(n)}`);
  // Brazilian Portuguese uses a dot for thousands and a comma for decimals,
  // while the lessons use a dot for both. A three-digit tail after a non-zero
  // head is a thousands group unless it is a known decimal/repeating number.
  s = s.replace(/\b(\d{1,3})\.(\d{3})(\.\.\.)?\b/g, (m, head, tail, dots) => {
    const decimalContext =
      head === "0" ||
      Boolean(dots) ||
      (head === "2" && tail === "700" && conceptId === "decimals") ||
      (tail === "333" && ["fractions", "fraction-ops", "decimals"].includes(conceptId)) ||
      (tail === "625" && ["fractions", "fraction-ops", "decimals"].includes(conceptId));
    if (decimalContext) return decimalWords(head, tail);
    return integerWords(Number(head + tail));
  });
  s = s.replace(/</g, " menor que ").replace(/>/g, " maior que ");
  s = s.replace(/⁄/g, "/");
  s = s.replace(/\b(\d+)\s+(\d+)\s*\/\s*(\d+)\b/g, (_m, a, b, c) => mixedWords(a, b, c));
  s = s.replace(/\b(\d+)\s*\/\s*(\d+)\b/g, (_m, a, b) => fractionWords(a, b));
  s = s.replace(/(\d+(?:[.,]\d+)?)\s*%/g, (_m, v) => `${numberWords(v)} por cento`);
  s = s.replace(/R\$\s*(\d+(?:[.,]\d+)?)/g, (_m, v) => `${numberWords(v)} reais`);
  s = s.replace(/£\s*(\d+(?:[.,]\d+)?)/g, (_m, v) => `${numberWords(v)} libras`);
  s = s.replace(/€\s*(\d+(?:[.,]\d+)?)/g, (_m, v) => `${numberWords(v)} euros`);
  s = s.replace(/\$\s*(\d+(?:[.,]\d+)?)/g, (_m, v) => `${numberWords(v)} dólares`);
  s = s.replace(/\b(\d{1,3})((?: \d{3})+)\b/g, (_m, head, groups) => head + groups.replace(/ /g, ""));
  // A coefficient next to a letter, such as 5x or 4ac, is spoken as a number
  // followed by the letter, not dropped by the character cleanup.
  s = s.replace(/(\d+)([a-zA-Z])/g, (_m, n, letter) => `${numberWords(n)} ${letter}`);
  // Agreement for molecule counts and feminine nouns.
  s = s.replace(/\b(1|um|uma)\s+moléculas\b/gi, "uma molécula");
  s = s.replace(/\b(2|dois|duas)\s+moléculas\b/gi, "duas moléculas");
  // "1 mol" is "um mol"; "1 molécula" is "uma molécula".
  s = s.replace(/\b1\s+(molécula|parte|unidade|libra|vez|vezes|caixa|tabela|coluna|fração|equação|expressão)\b/g, "uma $1");
  s = s.replace(/\b1\s+(mol|grama|quilograma|litro|metro|centímetro|milímetro|decímetro|quilojoule|joule|volt|ampère|ohm|grau|euro|dólar|real|átomo|carbono|hidrogênio|oxigênio|sódio|elétron|próton|nêutron|íon|número|exemplo|passo|quadrado|triângulo|retângulo|meio|terço|quarto)\b/g, "um $1");
  s = s.replace(/\b\d+(?:\.\d+)?\b/g, (v) => {
    if (/^\d+\.\d$/.test(v)) return numberWords(v);
    if (/^\d{1,3}\.\d{3,}$/.test(v)) {
      const [head, tail] = v.split(".");
      return decimalWords(head, tail);
    }
    return numberWords(v);
  });
  // Number agreement for common feminine nouns after digit-to-word conversion.
  s = s.replace(/\bum\s+(unidades|centenas|dezenas|colunas|partes|frações|equações|expressões|células|raízes|soluções|caixas|tabelas|linhas|retas|curvas|vezes|libras|horas)\b/g, "uma $1");
  s = s.replace(/\bdois\s+(unidades|centenas|dezenas|colunas|partes|frações|equações|expressões|células|raízes|soluções|caixas|tabelas|linhas|retas|curvas|vezes|libras|horas)\b/g, "duas $1");
  s = s.replace(/\)\s*\(/g, ") vezes (");
  s = s.replace(/([a-zA-Z0-9])\(/g, "$1 vezes (");
  s = s.replace(/\s*\/\s*/g, " dividido por ");
  s = s.replace(/[–—]/g, " ");
  s = s.replace(/[’]/g, "'");
  s = s.replace(/[()\[\]{}"“”«»]/g, " ");
  s = s.replace(/[^a-zA-ZÀ-ÿ0-9'\s.,;:?!-]/g, " ");
  return s
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:?!])/g, "$1")
    .replace(/\.{2,}/g, ".")
    .trim();
}

const hash = (text) => createHash("sha1").update(text).digest("hex").slice(0, 16);
let jobs = [];

for (const lesson of PT.PORTUGUESE_LESSONS) {
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  const frames = F.audioFramesFor(lesson, figure, "pt");
  if (frames.length === 0) {
    console.error(`No Portuguese audio frames for ${lesson.conceptId}`);
    process.exit(1);
  }
  for (const frame of frames) {
    const text = frame.speech;
    const ttsText = normalizeForPiper(text, lesson.conceptId);
    jobs.push({
      id: `pt/${lesson.subject}/${lesson.conceptId}/${frame.id}`,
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
  const text = CFG.markedCheckInstructions(subject, "pt");
  const ttsText = normalizeForPiper(text);
  jobs.push({
    id: `pt/${subject}/instructions/marked-check`,
    key: `${subject}/instructions/marked-check`,
    kind: "instructions",
    subject,
    conceptId: "instructions",
    frameId: "marked-check",
    text,
    ttsText,
    words: N.wordCount(ttsText),
    hash: hash(ttsText),
    publicPath: CFG.markedCheckAudio(subject, "pt"),
  });
}

if (ONLY) jobs = jobs.filter((job) => job.id === ONLY || job.id.includes(ONLY));
if (jobs.length === 0) {
  console.error(`No Portuguese audio job matches ${ONLY}`);
  process.exit(1);
}

const bad = jobs.filter(
  (job) =>
    !job.ttsText ||
    /\d/.test(job.ttsText) ||
    /[^a-zA-ZÀ-ÿ'\s.,;:?!-]/.test(job.ttsText),
);
if (bad.length > 0) {
  console.error(`Normalisation left unsupported characters in ${bad.length} frame(s):`);
  for (const job of bad.slice(0, 10)) console.error(`  ${job.id}: ${JSON.stringify(job.ttsText)}`);
  process.exit(1);
}

const badGrammar = jobs.filter(
  (job) =>
    /\b(propano|metano|glicose|água|oxigênio|dióxido de carbono|peróxido de hidrogênio|cloreto de hidrogênio|hidrogênio|nitrogênio|amônia|cloro)\s+\1\b/i.test(job.ttsText) ||
    /\b(um|uma) (moles|moléculas|elétrons|átomos)\b/i.test(job.ttsText) ||
    /\b(dois|duas|três|quatro|cinco|seis|sete|oito|nove|dez|\d+) (água|oxigênio|dióxido de carbono|hidrogênio|metano|propano|glicose)\b/i.test(job.ttsText) ||
    /\b(de água|de oxigênio|de dióxido de carbono|de hidrogênio)\s+2\b/i.test(job.ttsText) ||
    /\buma (mol|elétron|átomo|próton|nêutron)(?![a-zà-ÿ])/i.test(job.ttsText),
);
if (badGrammar.length > 0) {
  console.error(`Portuguese spoken form left ${badGrammar.length} ungrammatical frame(s):`);
  for (const job of badGrammar.slice(0, 10)) console.error(`  ${job.id}: ${JSON.stringify(job.ttsText)}`);
  process.exit(1);
}

if (DRY) {
  console.log(`Portuguese audio dry run: ${jobs.length} frames (${jobs.length - CFG.AUDIO_SUBJECTS.length} lesson frames + ${CFG.AUDIO_SUBJECTS.length} instruction clips)`);
  console.log(`lessons=${PT.PORTUGUESE_LESSONS.length} subjects=${CFG.AUDIO_SUBJECTS.length}`);
  const sample = SAMPLE ? jobs.filter((job) => job.id.includes(SAMPLE)) : jobs;
  for (const job of sample.slice(0, 8)) console.log(`- ${job.id}\n  page: ${job.text}\n  tts : ${job.ttsText}`);
  if (!SAMPLE) for (const job of jobs.filter((j) => j.conceptId === "instructions").slice(0, 1)) console.log(`- ${job.id}\n  tts : ${job.ttsText}`);
  process.exit(0);
}

const workDir = join(tmpdir(), `openmind-pt-${process.pid}`);
mkdirSync(workDir, { recursive: true });
const jobFile = join(workDir, "jobs.json");
const wavFor = (job) => join(workDir, `${job.id.replace(/\//g, "__")}.wav`);
writeFileSync(
  jobFile,
  JSON.stringify(jobs.map((job) => ({ id: job.id, text: job.ttsText, out: wavFor(job) }))),
  "utf8",
);

try {
  console.log(`Synthesising ${jobs.length} Portuguese frames with one piper pass (${MODEL}) …`);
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
  console.log(`Processing ${jobs.length} Portuguese clips to the English frame rules …`);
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
    voice: "rhasspy/piper-voices pt_BR/faber medium (piper Brazilian Portuguese, espeak-ng pt-br phonemes)",
    model: "rhasspy/piper-voices/pt/pt_BR/faber/medium",
    modelFile: "pt_BR-faber-medium.onnx",
    license: "MIT (piper-voices repository metadata); voice card: https://huggingface.co/rhasspy/piper-voices/tree/main/pt/pt_BR/faber/medium",
    engine: "piper (VITS, espeak-ng pt-br phonemes)",
    language: "pt",
    format: {
      container: CONFIG.format,
      codec: CONFIG.codec,
      bitrate: CONFIG.bitrate,
      sampleRate: CONFIG.sampleRate,
      channels: CONFIG.channels,
    },
    clipCount: jobs.length,
    normalization:
      "Brazilian Portuguese spoken form: symbols, units, formulae and equations written as Portuguese words; digits, decimals, fractions, percentages and currency written as spoken Portuguese words; unsupported characters replaced by spaces",
    unplayedByHuman: true,
    playNote: "Files measured with ffprobe and decoded with ffmpeg only; never played aloud on the rendering machine.",
    frames,
    lessons: result.lessons,
    failures: result.failures,
    totals: {
      lessons: PT.PORTUGUESE_LESSONS.length,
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
    // Rebuild every lesson rollup from the merged frames. Copying the previous
    // rollups while `--only` replaces a lesson row left a one-frame lesson
    // beside the 22 real frames, and the gate did not compare the two.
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
  console.log(`✓ rendered ${jobs.length} Portuguese frames across ${PT.PORTUGUESE_LESSONS.length} lessons (${totalBytes} bytes, ${totalSeconds.toFixed(1)} s)`);
  console.log(`✓ frame checks: ${jobs.length - failedFrames}/${jobs.length} pass`);
  if (failedFrames > 0) process.exitCode = 1;
} finally {
  try {
    rmSync(workDir, { recursive: true, force: true });
  } catch {
    /* best effort */
  }
}
