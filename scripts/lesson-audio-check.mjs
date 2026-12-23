#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE AUDIO-FIRST LESSONS, CHECKED AS A LEARNER MEETS THEM.
//
// Five subjects now have audio: maths, chemistry, physics, biology and computing. This
// is the gate the request asks for, and it is deliberately about the FRAMES,
// not about a script having run:
//   • every concept in those subjects has an authored lesson and a diagram,
//   • every frame has at most two sentences, a picture and its own audio file,
//   • every audio file exists in public/ (so it is in the build) and is not
//     empty,
//   • every lesson's audio is under 2.5 MB at 32 kbps mono,
//   • the spoken text says the meaning, never the symbols or a filename,
//   • the chemistry placement check is six spoken questions and can be skipped,
//   • each subject has its own spoken marked-check instructions,
//   • the player offers play, play all, pause, next, back and a progress line,
//     starts only on a tap, and falls back to text plus device speech,
//   • each subject's first lesson comes from the course, and the route is
//     cached for offline use.
//
// It reads the REAL compiled frames (lib/lesson-audio-frames.ts), so a change
// to the frame builder cannot pass by leaving this list behind.
//
// Run: node scripts/lesson-audio-check.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { existsSync, readFileSync, statSync } from "node:fs";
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
const COV = require("../.verify/lesson-audio-coverage.js");

const CONFIG = CFG.LESSON_AUDIO_CONFIG;
const SUBJECTS = CFG.AUDIO_SUBJECTS;
let passed = 0;
const failures = [];
function ok(condition, label) {
  if (condition) passed += 1;
  else failures.push(label);
}

/** A public path is in the build when the file is in public/. Next serves that
 *  directory at the site root, so this is the file a phone downloads. */
function publicFile(urlPath) {
  return join(ROOT, "public", urlPath.replace(/^\//, ""));
}

// ── 1. The spoken text says the meaning, not the symbols ─────────────────────
const SPEECH_CASES = [
  ["2e⁻", "two electrons"],
  ["H₂O", "H two O"],
  ["CO₂", "C O two"],
  ["5 − 3", "minus"],
  ["2H2 + O2 → 2H2O", "gives"],
  ["Mg²⁺", "magnesium two plus"],
  ["NaCl", "sodium chlorine"],
  ["See lib/questions.ts for the answer.", "See for the answer"],
  ["because −7 is further left", "because minus 7 is further left"],
  ["d/dx(3x²) = 6x", "d/dx"],
  ["opposite/hypotenuse", "opposite/hypotenuse"],
  ["1011₂", "1011 2"],
  ["H₀", "H zero"],
  ["4x¹⁰", "4x 10"],
];
for (const [input, expected] of SPEECH_CASES) {
  const spoken = N.spokenText(input);
  ok(spoken.includes(expected), `speech: "${input}" says "${expected}" (got "${spoken}")`);
}
ok(!/⁻|₂|→|₃/.test(N.spokenText("2e⁻ H₂O CO₂ →")), "speech: no symbol survives into the voice");
ok(!/questions\.ts|\.ts\b/.test(N.spokenText("See lib/questions.ts and src/app.tsx")), "speech: a file name or path is never read");
ok(!/electron/i.test(N.spokenText("because −7 is further left")), "speech: a word ending in e before a minus is not an electron");
ok(N.spokenText("opposite/hypotenuse").includes("opposite/hypotenuse") && N.spokenText("d/dx").includes("d/dx"), "speech: mathematical slashes are kept, not stripped as paths");
ok(N.spokenText("H₀").includes("H zero") && N.spokenText("4x¹⁰").includes("10"), "speech: subscript and superscript numbers are not dropped or split");
ok(!/```|`/.test(N.spokenText("`const x = 1` and ```py\nprint(1)\n```")), "speech: code is never read");
ok(!/⁻|₂|→/.test(N.spokenTextEs("2e⁻ H₂O CO₂ →")), "Spanish speech: no symbol survives into the voice");
ok(N.spokenTextEs("H₂O").includes("agua"), "Spanish speech: H₂O is agua");
ok(N.spokenTextEs("H₂O₂").includes("peróxido de hidrógeno") && !/agua 2/.test(N.spokenTextEs("H₂O₂")), "Spanish speech: H₂O₂ is hydrogen peroxide, not water 2");
ok(N.spokenTextEs("6.02 × 10²³").includes("elevado a 23"), "Spanish speech: 10²³ is elevado a 23");
ok(N.spokenTextEs("menos 9 < menos 4").includes("menor que"), "Spanish speech: < is menor que");
ok(N.spokenTextEs("menos 2 > menos 7").includes("mayor que"), "Spanish speech: > is mayor que");
ok(N.spokenTextEs("2H₂ + O₂ → 2H₂O").includes("dos moléculas de hidrógeno") && N.spokenTextEs("2H₂ + O₂ → 2H₂O").includes("dos moléculas de agua"), "Spanish speech: coefficients count molecules");
ok(N.spokenTextEs("el propano C₃H₈ necesita cinco O₂").includes("el propano necesita cinco moléculas de oxígeno"), "Spanish speech: a named formula is not repeated");
ok(N.spokenTextEs("forman glucosa C₆H₁₂O₆").includes("forman glucosa") && !/glucosa glucosa/.test(N.spokenTextEs("forman glucosa C₆H₁₂O₆")), "Spanish speech: glucose is not repeated");
ok(N.spokenTextEs("1 mol de C₃H₈").includes("un mol de propano"), "Spanish speech: one mole is un mol");
ok(N.spokenTextEs("1 dm³ = 1000 cm³").includes("un decímetro cúbico") && N.spokenTextEs("1 dm³ = 1000 cm³").includes("1000 centímetros cúbicos"), "Spanish speech: cubic units agree in number");
ok(N.spokenTextEs("I = 1 A").includes("un amperio"), "Spanish speech: one ampere is un amperio");
ok(CFG.hasRecordedAudio("es"), "Spanish audio: es is a recorded-audio language");
ok(CFG.lessonAudioPath("maths", "place-value", "start", "es") === "/audio/es/maths/place-value/start.m4a", "Spanish audio: path is under /audio/es");
ok(!/⁻|₂|→/.test(N.spokenTextFr("2e⁻ H₂O CO₂ →")), "French speech: no symbol survives into the voice");
ok(N.spokenTextFr("H₂O").includes("eau"), "French speech: H₂O is eau");
ok(N.spokenTextFr("H₂O₂").includes("peroxyde d'hydrogène") && !/eau 2/.test(N.spokenTextFr("H₂O₂")), "French speech: H₂O₂ is peroxyde d'hydrogène, not eau 2");
ok(N.spokenTextFr("6.02 × 10²³").includes("10 puissance 23"), "French speech: 10²³ is 10 puissance 23");
ok(N.spokenTextFr("moins 9 < moins 4").includes("inférieur à"), "French speech: < is inférieur à");
ok(N.spokenTextFr("moins 2 > moins 7").includes("supérieur à"), "French speech: > is supérieur à");
ok(N.spokenTextFr("2H₂ + O₂ → 2H₂O").includes("deux molécules de dihydrogène") && N.spokenTextFr("2H₂ + O₂ → 2H₂O").includes("deux molécules d'eau"), "French speech: coefficients count molecules");
ok(N.spokenTextFr("le propane C₃H₈").includes("le propane") && !/propane propane/.test(N.spokenTextFr("le propane C₃H₈")), "French speech: a named formula is not repeated");
ok(N.spokenTextFr("1 mol de C₃H₈").includes("une mole") && N.spokenTextFr("1 mol de C₃H₈").includes("propane"), "French speech: one mole is une mole");
ok(N.spokenTextFr("1 dm³ = 1000 cm³").includes("un décimètre cube") && N.spokenTextFr("1 dm³ = 1000 cm³").includes("centimètres cubes"), "French speech: cubic units agree in number");
ok(N.spokenTextFr("I = 1 A").includes("un ampère"), "French speech: one ampere is un ampère");
ok(CFG.hasRecordedAudio("fr"), "French audio: fr is a recorded-audio language");
ok(CFG.lessonAudioPath("maths", "place-value", "start", "fr") === "/audio/fr/maths/place-value/start.m4a", "French audio: path is under /audio/fr");
ok(!/⁻|₂|→/.test(N.spokenTextPt("2e⁻ H₂O CO₂ →")), "Portuguese speech: no symbol survives into the voice");
ok(N.spokenTextPt("H₂O").includes("água"), "Portuguese speech: H₂O is água");
ok(N.spokenTextPt("H₂O₂").includes("peróxido de hidrogênio") && !/água 2/.test(N.spokenTextPt("H₂O₂")), "Portuguese speech: H₂O₂ is peróxido de hidrogênio, not água 2");
ok(N.spokenTextPt("6.02 × 10²³").includes("10 elevado a 23"), "Portuguese speech: 10²³ is 10 elevado a 23");
ok(N.spokenTextPt("menos 9 < menos 4").includes("menor que"), "Portuguese speech: < is menor que");
ok(N.spokenTextPt("menos 2 > menos 7").includes("maior que"), "Portuguese speech: > is maior que");
ok(N.spokenTextPt("2H₂ + O₂ → 2H₂O").includes("duas moléculas de hidrogênio") && N.spokenTextPt("2H₂ + O₂ → 2H₂O").includes("duas moléculas de água"), "Portuguese speech: coefficients count molecules");
ok(N.spokenTextPt("o propano C₃H₈").includes("o propano") && !/propano propano/.test(N.spokenTextPt("o propano C₃H₈")), "Portuguese speech: a named formula is not repeated");
ok(N.spokenTextPt("1 mol de C₃H₈").includes("um mol") && N.spokenTextPt("1 mol de C₃H₈").includes("propano"), "Portuguese speech: one mole is um mol de propano");
ok(N.spokenTextPt("1 dm³ = 1000 cm³").includes("um decímetro cúbico") && N.spokenTextPt("1 dm³ = 1000 cm³").includes("centímetros cúbicos"), "Portuguese speech: cubic units agree in number");
ok(N.spokenTextPt("I = 1 A").includes("um ampère"), "Portuguese speech: one ampere is um ampère");
ok(CFG.hasRecordedAudio("pt"), "Portuguese audio: pt is a recorded-audio language");
ok(CFG.lessonAudioPath("maths", "place-value", "start", "pt") === "/audio/pt/maths/place-value/start.m4a", "Portuguese audio: path is under /audio/pt");
ok(!/⁻|₂|→/.test(N.spokenTextSw("2e⁻ H₂O CO₂ →")), "Swahili speech: no symbol survives into the voice");
ok(N.spokenTextSw("H₂O").includes("maji"), "Swahili speech: H₂O is maji");
ok(N.spokenTextSw("H₂O₂").includes("hidrojeni peroksidi") && !/maji 2/.test(N.spokenTextSw("H₂O₂")), "Swahili speech: H₂O₂ is hidrojeni peroksidi, not maji 2");
ok(N.spokenTextSw("6.02 × 10²³").includes("kipeo cha 23"), "Swahili speech: 10²³ is kipeo cha 23");
ok(N.spokenTextSw("hasi 9 < hasi 4").includes("ni ndogo kuliko"), "Swahili speech: < is ni ndogo kuliko");
ok(N.spokenTextSw("hasi 2 > hasi 7").includes("ni kubwa kuliko"), "Swahili speech: > is ni kubwa kuliko");
ok(N.spokenTextSw("2H₂ + O₂ → 2H₂O").includes("molekuli mbili za hidrojeni") && N.spokenTextSw("2H₂ + O₂ → 2H₂O").includes("molekuli mbili za maji"), "Swahili speech: coefficients count molecules");
ok(N.spokenTextSw("propani C₃H₈").includes("propani") && !/propani propani/.test(N.spokenTextSw("propani C₃H₈")), "Swahili speech: a named formula is not repeated");
ok(N.spokenTextSw("1 mol ya C₃H₈").includes("moli moja") && N.spokenTextSw("1 mol ya C₃H₈").includes("propani"), "Swahili speech: one mole is moli moja ya propani");
ok(N.spokenTextSw("1 dm³ = 1000 cm³").includes("desimita moja ya ujazo") && N.spokenTextSw("1 dm³ = 1000 cm³").includes("sentimita za ujazo"), "Swahili speech: cubic units are spoken in Swahili");
ok(N.spokenTextSw("I = 1 A").includes("ampea moja"), "Swahili speech: one ampere is ampea moja");
ok(CFG.hasRecordedAudio("sw"), "Swahili audio: sw is a recorded-audio language");
ok(CFG.lessonAudioPath("maths", "place-value", "start", "sw") === "/audio/sw/maths/place-value/start.m4a", "Swahili audio: path is under /audio/sw");
ok(N.sentenceCount("One. Two.") === 2 && N.sentenceCount("2.6. The answer") === 1, "speech: a decimal does not end a sentence");
ok(F.shortCaption("One short sentence. Two short sentences. Three sentences are too many.", 30).split(".").length <= 3, "speech: a frame caption is trimmed to two sentences");

// ── 2. Every subject, every lesson, every frame ─────────────────────────────
let totalFrames = 0;
let totalLessons = 0;
const sizes = [];

for (const subject of SUBJECTS) {
  const concepts = G.CONCEPTS.filter((c) => c.subject === subject);
  ok(concepts.length > 0, `${subject}: the genome has concepts`);
  for (const concept of concepts) {
    totalLessons += 1;
    const lesson = A.AUTHORED_BY_CONCEPT[concept.id];
    const plan = P.planFor(concept.id);
    ok(Boolean(lesson), `${subject}/${concept.id}: an authored lesson exists`);
    if (!lesson) continue;
    const figure = F.audioFigureFor(lesson, plan?.figure ?? null);
    ok(Boolean(figure?.spec), `${subject}/${concept.id}: the lesson has a diagram for every frame`);
    if (!figure) continue;

    const frames = F.audioFramesFor(lesson, figure);
    totalFrames += frames.length;
    ok(frames.length >= 12, `${subject}/${concept.id}: the audio lesson is a sequence (${frames.length} frames)`);
    ok(frames.length <= 24, `${subject}/${concept.id}: the audio lesson is paced (${frames.length} frames)`);

    let bytes = 0;
    for (const frame of frames) {
      const where = `${subject}/${concept.id}/${frame.id}`;
      ok(N.sentenceCount(frame.caption) <= CONFIG.maxSentences, `${where}: at most two sentences on screen`);
      ok(N.wordCount(frame.caption) <= CONFIG.maxWords + 8, `${where}: the caption is short (${N.wordCount(frame.caption)} words)`);
      ok(Boolean(frame.figure?.spec?.kind), `${where}: has a picture or diagram`);
      ok(frame.audio.startsWith(`${CFG.audioRoot(subject)}/`), `${where}: audio is a checked-in public file`);
      const file = publicFile(frame.audio);
      ok(existsSync(file), `${where}: audio exists in the build (${frame.audio})`);
      if (existsSync(file)) {
        const size = statSync(file).size;
        bytes += size;
        ok(size > 0, `${where}: audio is not empty`);
      }
      ok(frame.speech.length > 0, `${where}: has spoken text`);
      ok(!/⁻|₂|→/.test(frame.speech), `${where}: the voice reads meaning, not symbols`);
      if (frame.readNotation === false && frame.notation) {
        // A code listing is shown, never read. The whole listing is the probe:
        // if the voice contains all of it, the listing was spoken. (The caption
        // may quote one value from the code; that is teaching, not a listing.)
        ok(!frame.speech.includes(frame.notation), `${where}: code is shown, not read aloud`);
      }
    }
    ok(bytes > 0, `${subject}/${concept.id}: audio bytes measured`);
    ok(bytes <= CONFIG.maxLessonBytes, `${subject}/${concept.id}: audio is under 2.5 MB (${(bytes / (1024 * 1024)).toFixed(2)} MB)`);
    sizes.push({ subject, concept: concept.id, frames: frames.length, bytes });
  }
}
ok(totalLessons === 136, `the five audio subjects have their full authored set (${totalLessons} lessons)`);
ok(totalFrames >= totalLessons * 12, `the audio-first route is complete (${totalFrames} frames)`);

// ── 2b. Spanish taught lessons: the same frame rules, Spanish audio ─────────
const ES = require("../.verify/lessons/authored/es/index.js");
let spanishReport = null;
try {
  spanishReport = JSON.parse(readFileSync(join(ROOT, "audit", "spanish-audio.json"), "utf8"));
} catch {
  spanishReport = null;
}
ok(Boolean(spanishReport), "Spanish audio: audit/spanish-audio.json exists");
let spanishLessons = 0;
let spanishFrames = 0;
let spanishLessonsNoAudio = 0;
for (const lesson of ES.SPANISH_LESSONS) {
  if (!COV.hasRecordedLessonAudio(lesson.subject, lesson.conceptId, "es")) {
    spanishLessonsNoAudio += 1;
    ok(!existsSync(join(ROOT, "public", "audio", "es", lesson.subject, lesson.conceptId)), `es/${lesson.subject}/${lesson.conceptId}: no partial audio folder for an unrendered translation`);
    continue;
  }
  spanishLessons += 1;
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  ok(Boolean(figure?.spec), `es/${lesson.subject}/${lesson.conceptId}: the lesson has a diagram for every frame`);
  if (!figure) continue;
  const frames = F.audioFramesFor(lesson, figure, "es");
  spanishFrames += frames.length;
  ok(frames.length >= 12, `es/${lesson.subject}/${lesson.conceptId}: the audio lesson is a sequence (${frames.length} frames)`);
  ok(frames.length <= 24, `es/${lesson.subject}/${lesson.conceptId}: the audio lesson is paced (${frames.length} frames)`);
  let bytes = 0;
  for (const frame of frames) {
    const where = `es/${lesson.subject}/${lesson.conceptId}/${frame.id}`;
    ok(N.sentenceCount(frame.caption) <= CONFIG.maxSentences, `${where}: at most two sentences on screen`);
    ok(N.wordCount(frame.caption) <= CONFIG.maxWords + 8, `${where}: the caption is short (${N.wordCount(frame.caption)} words)`);
    ok(Boolean(frame.figure?.spec?.kind), `${where}: has a picture or diagram`);
    ok(frame.audio.startsWith(`/audio/es/${lesson.subject}/`), `${where}: audio is a checked-in Spanish public file`);
    const file = publicFile(frame.audio);
    ok(existsSync(file), `${where}: audio exists in the build (${frame.audio})`);
    if (existsSync(file)) {
      const size = statSync(file).size;
      bytes += size;
      ok(size > 0, `${where}: audio is not empty`);
    }
    ok(frame.speech.length > 0, `${where}: has spoken text`);
    ok(!/⁻|₂|→/.test(frame.speech), `${where}: the voice reads meaning, not symbols`);
    const row = spanishReport?.frames?.[where];
    ok(Boolean(row), `${where}: measured in audit/spanish-audio.json`);
    if (row) {
      ok(row.rules?.loudness === true, `${where}: loudness is -16 LUFS +/- 1`);
      ok(row.rules?.truePeak === true, `${where}: true peak is below -1.5 dBFS`);
      ok(row.rules?.gap === true, `${where}: gap is at most 0.5 s`);
      ok(row.rules?.padding === true, `${where}: padding is at most 0.2 s`);
      ok(row.rules?.clipping === true, `${where}: no clipping`);
      ok(row.pass === true, `${where}: the audit row passes the frame rules`);
    }
  }
  const lessonRow = spanishReport?.lessons?.[`${lesson.subject}/${lesson.conceptId}`];
  ok(Boolean(lessonRow), `es/${lesson.subject}/${lesson.conceptId}: lesson rollup exists`);
  ok(
    lessonRow?.wpm >= 120 && lessonRow?.wpm <= 145,
    `es/${lesson.subject}/${lesson.conceptId}: lesson WPM is 120-145 (${lessonRow?.wpm})`,
  );
  ok(bytes > 0, `es/${lesson.subject}/${lesson.conceptId}: audio bytes measured`);
  ok(bytes <= CONFIG.maxLessonBytes, `es/${lesson.subject}/${lesson.conceptId}: audio is under 2.5 MB (${(bytes / (1024 * 1024)).toFixed(2)} MB)`);
}
ok(spanishLessons === 24, `Spanish audio: all 24 recorded lessons are checked (${spanishLessons})`);
ok(ES.SPANISH_LESSONS.length === 34, `Spanish audio: current translation count is 34 (${ES.SPANISH_LESSONS.length})`);
ok(spanishLessons + spanishLessonsNoAudio === ES.SPANISH_LESSONS.length, `Spanish audio: every translated lesson is accounted for (${spanishLessons} with audio + ${spanishLessonsNoAudio} player-hidden)`);
ok(spanishFrames >= spanishLessons * 12, `Spanish audio: the sequence is complete (${spanishFrames} frames)`);
for (const subject of SUBJECTS) {
  const audioFile = publicFile(CFG.markedCheckAudio(subject, "es"));
  ok(existsSync(audioFile), `es/${subject}: the marked-check instructions are spoken (${CFG.markedCheckAudio(subject, "es")})`);
  const row = spanishReport?.frames?.[`es/${subject}/instructions/marked-check`];
  ok(Boolean(row?.pass), `es/${subject}: the instruction clip passes the frame rules`);
  ok(row?.rules?.wpm === true, `es/${subject}: the instruction clip WPM is 120-145`);
}

// ── 2c. French taught lessons: the same frame rules, French audio ──────────
const FR = require("../.verify/lessons/authored/fr/index.js");
let frenchReport = null;
try {
  frenchReport = JSON.parse(readFileSync(join(ROOT, "audit", "french-audio.json"), "utf8"));
} catch {
  frenchReport = null;
}
ok(Boolean(frenchReport), "French audio: audit/french-audio.json exists");
let frenchLessons = 0;
let frenchFrames = 0;
let frenchLessonsNoAudio = 0;
for (const lesson of FR.FRENCH_LESSONS) {
  if (!COV.hasRecordedLessonAudio(lesson.subject, lesson.conceptId, "fr")) {
    frenchLessonsNoAudio += 1;
    ok(!existsSync(join(ROOT, "public", "audio", "fr", lesson.subject, lesson.conceptId)), `fr/${lesson.subject}/${lesson.conceptId}: no partial audio folder for an unrendered translation`);
    continue;
  }
  frenchLessons += 1;
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  ok(Boolean(figure?.spec), `fr/${lesson.subject}/${lesson.conceptId}: the lesson has a diagram for every frame`);
  if (!figure) continue;
  const frames = F.audioFramesFor(lesson, figure, "fr");
  frenchFrames += frames.length;
  ok(frames.length >= 12, `fr/${lesson.subject}/${lesson.conceptId}: the audio lesson is a sequence (${frames.length} frames)`);
  ok(frames.length <= 24, `fr/${lesson.subject}/${lesson.conceptId}: the audio lesson is paced (${frames.length} frames)`);
  let bytes = 0;
  for (const frame of frames) {
    const where = `fr/${lesson.subject}/${lesson.conceptId}/${frame.id}`;
    ok(N.sentenceCount(frame.caption) <= CONFIG.maxSentences, `${where}: at most two sentences on screen`);
    ok(N.wordCount(frame.caption) <= CONFIG.maxWords + 8, `${where}: the caption is short (${N.wordCount(frame.caption)} words)`);
    ok(Boolean(frame.figure?.spec?.kind), `${where}: has a picture or diagram`);
    ok(frame.audio.startsWith(`/audio/fr/${lesson.subject}/`), `${where}: audio is a checked-in French public file`);
    const file = publicFile(frame.audio);
    ok(existsSync(file), `${where}: audio exists in the build (${frame.audio})`);
    if (existsSync(file)) {
      const size = statSync(file).size;
      bytes += size;
      ok(size > 0, `${where}: audio is not empty`);
    }
    ok(frame.speech.length > 0, `${where}: has spoken text`);
    ok(!/⁻|₂|→/.test(frame.speech), `${where}: the voice reads meaning, not symbols`);
    const row = frenchReport?.frames?.[where];
    ok(Boolean(row), `${where}: measured in audit/french-audio.json`);
    if (row) {
      ok(row.rules?.loudness === true, `${where}: loudness is -16 LUFS +/- 1`);
      ok(row.rules?.truePeak === true, `${where}: true peak is below -1.5 dBFS`);
      ok(row.rules?.gap === true, `${where}: gap is at most 0.5 s`);
      ok(row.rules?.padding === true, `${where}: padding is at most 0.2 s`);
      ok(row.rules?.clipping === true, `${where}: no clipping`);
      ok(row.pass === true, `${where}: the audit row passes the frame rules`);
    }
  }
  const lessonRow = frenchReport?.lessons?.[`${lesson.subject}/${lesson.conceptId}`];
  ok(Boolean(lessonRow), `fr/${lesson.subject}/${lesson.conceptId}: lesson rollup exists`);
  ok(
    lessonRow?.wpm >= 120 && lessonRow?.wpm <= 145,
    `fr/${lesson.subject}/${lesson.conceptId}: lesson WPM is 120-145 (${lessonRow?.wpm})`,
  );
  ok(bytes > 0, `fr/${lesson.subject}/${lesson.conceptId}: audio bytes measured`);
  ok(bytes <= CONFIG.maxLessonBytes, `fr/${lesson.subject}/${lesson.conceptId}: audio is under 2.5 MB (${(bytes / (1024 * 1024)).toFixed(2)} MB)`);
}
ok(frenchLessons === 24, `French audio: all 24 recorded lessons are checked (${frenchLessons})`);
ok(FR.FRENCH_LESSONS.length === 34, `French audio: current translation count is 34 (${FR.FRENCH_LESSONS.length})`);
ok(frenchLessons + frenchLessonsNoAudio === FR.FRENCH_LESSONS.length, `French audio: every translated lesson is accounted for (${frenchLessons} with audio + ${frenchLessonsNoAudio} player-hidden)`);
ok(frenchFrames >= frenchLessons * 12, `French audio: the sequence is complete (${frenchFrames} frames)`);
for (const subject of SUBJECTS) {
  const audioFile = publicFile(CFG.markedCheckAudio(subject, "fr"));
  ok(existsSync(audioFile), `fr/${subject}: the marked-check instructions are spoken (${CFG.markedCheckAudio(subject, "fr")})`);
  const row = frenchReport?.frames?.[`fr/${subject}/instructions/marked-check`];
  ok(Boolean(row?.pass), `fr/${subject}: the instruction clip passes the frame rules`);
  ok(row?.rules?.wpm === true, `fr/${subject}: the instruction clip WPM is 120-145`);
}
const frInstructions = CFG.markedCheckInstructions("maths", "fr");
ok(frInstructions.includes("vérification notée") && frInstructions.includes("mathématiques"), "French audio: marked-check instructions are French");

// ── 2d. Portuguese taught lessons: the same frame rules, Portuguese audio ──
const PT = require("../.verify/lessons/authored/pt/index.js");
let portugueseReport = null;
try {
  portugueseReport = JSON.parse(readFileSync(join(ROOT, "audit", "portuguese-audio.json"), "utf8"));
} catch {
  portugueseReport = null;
}
ok(Boolean(portugueseReport), "Portuguese audio: audit/portuguese-audio.json exists");
let portugueseLessons = 0;
let portugueseFrames = 0;
let portugueseLessonsNoAudio = 0;
for (const lesson of PT.PORTUGUESE_LESSONS) {
  if (!COV.hasRecordedLessonAudio(lesson.subject, lesson.conceptId, "pt")) {
    portugueseLessonsNoAudio += 1;
    ok(!existsSync(join(ROOT, "public", "audio", "pt", lesson.subject, lesson.conceptId)), `pt/${lesson.subject}/${lesson.conceptId}: no partial audio folder for an unrendered translation`);
    continue;
  }
  portugueseLessons += 1;
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  ok(Boolean(figure?.spec), `pt/${lesson.subject}/${lesson.conceptId}: the lesson has a diagram for every frame`);
  if (!figure) continue;
  const frames = F.audioFramesFor(lesson, figure, "pt");
  portugueseFrames += frames.length;
  ok(frames.length >= 12, `pt/${lesson.subject}/${lesson.conceptId}: the audio lesson is a sequence (${frames.length} frames)`);
  ok(frames.length <= 24, `pt/${lesson.subject}/${lesson.conceptId}: the audio lesson is paced (${frames.length} frames)`);
  let bytes = 0;
  for (const frame of frames) {
    const where = `pt/${lesson.subject}/${lesson.conceptId}/${frame.id}`;
    ok(N.sentenceCount(frame.caption) <= CONFIG.maxSentences, `${where}: at most two sentences on screen`);
    ok(N.wordCount(frame.caption) <= CONFIG.maxWords + 8, `${where}: the caption is short (${N.wordCount(frame.caption)} words)`);
    ok(Boolean(frame.figure?.spec?.kind), `${where}: has a picture or diagram`);
    ok(frame.audio.startsWith(`/audio/pt/${lesson.subject}/`), `${where}: audio is a checked-in Portuguese public file`);
    const file = publicFile(frame.audio);
    ok(existsSync(file), `${where}: audio exists in the build (${frame.audio})`);
    if (existsSync(file)) {
      const size = statSync(file).size;
      bytes += size;
      ok(size > 0, `${where}: audio is not empty`);
    }
    ok(frame.speech.length > 0, `${where}: has spoken text`);
    ok(!/⁻|₂|→/.test(frame.speech), `${where}: the voice reads meaning, not symbols`);
    const row = portugueseReport?.frames?.[where];
    ok(Boolean(row), `${where}: measured in audit/portuguese-audio.json`);
    if (row) {
      ok(row.rules?.loudness === true, `${where}: loudness is -16 LUFS +/- 1`);
      ok(row.rules?.truePeak === true, `${where}: true peak is below -1.5 dBFS`);
      ok(row.rules?.gap === true, `${where}: gap is at most 0.5 s`);
      ok(row.rules?.padding === true, `${where}: padding is at most 0.2 s`);
      ok(row.rules?.clipping === true, `${where}: no clipping`);
      ok(row.pass === true, `${where}: the audit row passes the frame rules`);
    }
  }
  const lessonRow = portugueseReport?.lessons?.[`${lesson.subject}/${lesson.conceptId}`];
  ok(Boolean(lessonRow), `pt/${lesson.subject}/${lesson.conceptId}: lesson rollup exists`);
  const rollRows = frames
    .map((frame) => portugueseReport?.frames?.[`pt/${lesson.subject}/${lesson.conceptId}/${frame.id}`])
    .filter(Boolean);
  const rollWords = rollRows.reduce((sum, row) => sum + (row.words ?? 0), 0);
  const rollSeconds = rollRows.reduce((sum, row) => sum + (row.seconds ?? 0), 0);
  const rollWpm = rollSeconds ? (rollWords / rollSeconds) * 60 : 0;
  ok(lessonRow?.frames === frames.length, `pt/${lesson.subject}/${lesson.conceptId}: lesson rollup frame count matches its frames (${lessonRow?.frames} vs ${frames.length})`);
  ok(lessonRow?.words === rollWords, `pt/${lesson.subject}/${lesson.conceptId}: lesson rollup words match its frames (${lessonRow?.words} vs ${rollWords})`);
  ok(Math.abs((lessonRow?.seconds ?? 0) - rollSeconds) < 0.05, `pt/${lesson.subject}/${lesson.conceptId}: lesson rollup seconds match its frames`);
  ok(Math.abs((lessonRow?.wpm ?? 0) - rollWpm) < 0.1, `pt/${lesson.subject}/${lesson.conceptId}: lesson rollup WPM matches its frames`);
  ok(
    lessonRow?.wpm >= 120 && lessonRow?.wpm <= 145,
    `pt/${lesson.subject}/${lesson.conceptId}: lesson WPM is 120-145 (${lessonRow?.wpm})`,
  );
  ok(bytes > 0, `pt/${lesson.subject}/${lesson.conceptId}: audio bytes measured`);
  ok(bytes <= CONFIG.maxLessonBytes, `pt/${lesson.subject}/${lesson.conceptId}: audio is under 2.5 MB (${(bytes / (1024 * 1024)).toFixed(2)} MB)`);
}
ok(portugueseLessons === 24, `Portuguese audio: all 24 recorded lessons are checked (${portugueseLessons})`);
ok(PT.PORTUGUESE_LESSONS.length === 34, `Portuguese audio: current translation count is 34 (${PT.PORTUGUESE_LESSONS.length})`);
ok(portugueseLessons + portugueseLessonsNoAudio === PT.PORTUGUESE_LESSONS.length, `Portuguese audio: every translated lesson is accounted for (${portugueseLessons} with audio + ${portugueseLessonsNoAudio} player-hidden)`);
ok(portugueseFrames >= portugueseLessons * 12, `Portuguese audio: the sequence is complete (${portugueseFrames} frames)`);
for (const subject of SUBJECTS) {
  const audioFile = publicFile(CFG.markedCheckAudio(subject, "pt"));
  ok(existsSync(audioFile), `pt/${subject}: the marked-check instructions are spoken (${CFG.markedCheckAudio(subject, "pt")})`);
  const row = portugueseReport?.frames?.[`pt/${subject}/instructions/marked-check`];
  ok(Boolean(row?.pass), `pt/${subject}: the instruction clip passes the frame rules`);
  ok(row?.rules?.wpm === true, `pt/${subject}: the instruction clip WPM is 120-145`);
}
const ptInstructions = CFG.markedCheckInstructions("maths", "pt");
ok(ptInstructions.includes("verificação avaliada") && ptInstructions.includes("matemática"), "Portuguese audio: marked-check instructions are Portuguese");

// ── 2e. Swahili taught lessons: the same frame rules, Swahili audio ──
const SW = require("../.verify/lessons/authored/sw/index.js");
let swahiliReport = null;
try {
  swahiliReport = JSON.parse(readFileSync(join(ROOT, "audit", "swahili-audio.json"), "utf8"));
} catch {
  swahiliReport = null;
}
ok(Boolean(swahiliReport), "Swahili audio: audit/swahili-audio.json exists");
let swahiliLessons = 0;
let swahiliFrames = 0;
let swahiliLessonsNoAudio = 0;
for (const lesson of SW.SWAHILI_LESSONS) {
  if (!COV.hasRecordedLessonAudio(lesson.subject, lesson.conceptId, "sw")) {
    swahiliLessonsNoAudio += 1;
    ok(!existsSync(join(ROOT, "public", "audio", "sw", lesson.subject, lesson.conceptId)), `sw/${lesson.subject}/${lesson.conceptId}: no partial audio folder for an unrendered translation`);
    continue;
  }
  swahiliLessons += 1;
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  ok(Boolean(figure?.spec), `sw/${lesson.subject}/${lesson.conceptId}: the lesson has a diagram for every frame`);
  if (!figure) continue;
  const frames = F.audioFramesFor(lesson, figure, "sw");
  swahiliFrames += frames.length;
  ok(frames.length >= 12, `sw/${lesson.subject}/${lesson.conceptId}: the audio lesson is a sequence (${frames.length} frames)`);
  ok(frames.length <= 24, `sw/${lesson.subject}/${lesson.conceptId}: the audio lesson is paced (${frames.length} frames)`);
  let bytes = 0;
  for (const frame of frames) {
    const where = `sw/${lesson.subject}/${lesson.conceptId}/${frame.id}`;
    ok(N.sentenceCount(frame.caption) <= CONFIG.maxSentences, `${where}: at most two sentences on screen`);
    ok(N.wordCount(frame.caption) <= CONFIG.maxWords + 8, `${where}: the caption is short (${N.wordCount(frame.caption)} words)`);
    ok(Boolean(frame.figure?.spec?.kind), `${where}: has a picture or diagram`);
    ok(frame.audio.startsWith(`/audio/sw/${lesson.subject}/`), `${where}: audio is a checked-in Swahili public file`);
    const file = publicFile(frame.audio);
    ok(existsSync(file), `${where}: audio exists in the build (${frame.audio})`);
    if (existsSync(file)) {
      const size = statSync(file).size;
      bytes += size;
      ok(size > 0, `${where}: audio is not empty`);
    }
    ok(frame.speech.length > 0, `${where}: has spoken text`);
    ok(!/⁻|₂|→/.test(frame.speech), `${where}: the voice reads meaning, not symbols`);
    const row = swahiliReport?.frames?.[where];
    ok(Boolean(row), `${where}: measured in audit/swahili-audio.json`);
    if (row) {
      ok(row.rules?.loudness === true, `${where}: loudness is -16 LUFS +/- 1`);
      ok(row.rules?.truePeak === true, `${where}: true peak is below -1.5 dBFS`);
      ok(row.rules?.gap === true, `${where}: gap is at most 0.5 s`);
      ok(row.rules?.padding === true, `${where}: padding is at most 0.2 s`);
      ok(row.rules?.clipping === true, `${where}: no clipping`);
      ok(row.pass === true, `${where}: the audit row passes the frame rules`);
    }
  }
  const lessonRow = swahiliReport?.lessons?.[`${lesson.subject}/${lesson.conceptId}`];
  ok(Boolean(lessonRow), `sw/${lesson.subject}/${lesson.conceptId}: lesson rollup exists`);
  const rollRows = frames
    .map((frame) => swahiliReport?.frames?.[`sw/${lesson.subject}/${lesson.conceptId}/${frame.id}`])
    .filter(Boolean);
  const rollWords = rollRows.reduce((sum, row) => sum + (row.words ?? 0), 0);
  const rollSeconds = rollRows.reduce((sum, row) => sum + (row.seconds ?? 0), 0);
  const rollWpm = rollSeconds ? (rollWords / rollSeconds) * 60 : 0;
  ok(lessonRow?.frames === frames.length, `sw/${lesson.subject}/${lesson.conceptId}: lesson rollup frame count matches its frames (${lessonRow?.frames} vs ${frames.length})`);
  ok(lessonRow?.words === rollWords, `sw/${lesson.subject}/${lesson.conceptId}: lesson rollup words match its frames (${lessonRow?.words} vs ${rollWords})`);
  ok(Math.abs((lessonRow?.seconds ?? 0) - rollSeconds) < 0.05, `sw/${lesson.subject}/${lesson.conceptId}: lesson rollup seconds match its frames`);
  ok(Math.abs((lessonRow?.wpm ?? 0) - rollWpm) < 0.1, `sw/${lesson.subject}/${lesson.conceptId}: lesson rollup WPM matches its frames`);
  ok(
    lessonRow?.wpm >= 120 && lessonRow?.wpm <= 145,
    `sw/${lesson.subject}/${lesson.conceptId}: lesson WPM is 120-145 (${lessonRow?.wpm})`,
  );
  ok(bytes > 0, `sw/${lesson.subject}/${lesson.conceptId}: audio bytes measured`);
  ok(bytes <= CONFIG.maxLessonBytes, `sw/${lesson.subject}/${lesson.conceptId}: audio is under 2.5 MB (${(bytes / (1024 * 1024)).toFixed(2)} MB)`);
}
ok(swahiliLessons === 24, `Swahili audio: all 24 recorded lessons are checked (${swahiliLessons})`);
ok(SW.SWAHILI_LESSONS.length === 34, `Swahili audio: current translation count is 34 (${SW.SWAHILI_LESSONS.length})`);
ok(swahiliLessons + swahiliLessonsNoAudio === SW.SWAHILI_LESSONS.length, `Swahili audio: every translated lesson is accounted for (${swahiliLessons} with audio + ${swahiliLessonsNoAudio} player-hidden)`);
ok(swahiliFrames >= swahiliLessons * 12, `Swahili audio: the sequence is complete (${swahiliFrames} frames)`);
for (const subject of SUBJECTS) {
  const audioFile = publicFile(CFG.markedCheckAudio(subject, "sw"));
  ok(existsSync(audioFile), `sw/${subject}: the marked-check instructions are spoken (${CFG.markedCheckAudio(subject, "sw")})`);
  const row = swahiliReport?.frames?.[`sw/${subject}/instructions/marked-check`];
  ok(Boolean(row?.pass), `sw/${subject}: the instruction clip passes the frame rules`);
  ok(row?.rules?.wpm === true, `sw/${subject}: the instruction clip WPM is 120-145`);
}
const swInstructions = CFG.markedCheckInstructions("maths", "sw");
ok(swInstructions.includes("mtihani wa alama") && swInstructions.includes("hisabati"), "Swahili audio: marked-check instructions are Swahili");

// ── 2f. Arabic taught lessons: the same frame rules, Arabic audio ──
ok(CFG.hasRecordedAudio("ar"), "Arabic audio: ar is a recorded-audio language");
ok(CFG.lessonAudioPath("maths", "place-value", "start", "ar") === "/audio/ar/maths/place-value/start.m4a", "Arabic audio: path is under /audio/ar");
const AR = require("../.verify/lessons/authored/ar/index.js");
let arabicReport = null;
try {
  arabicReport = JSON.parse(readFileSync(join(ROOT, "audit", "arabic-audio.json"), "utf8"));
} catch {
  arabicReport = null;
}
ok(Boolean(arabicReport), "Arabic audio: audit/arabic-audio.json exists");
let arabicLessons = 0;
let arabicFrames = 0;
let arabicLessonsNoAudio = 0;
for (const lesson of AR.ARABIC_LESSONS) {
  if (!COV.hasRecordedLessonAudio(lesson.subject, lesson.conceptId, "ar")) {
    arabicLessonsNoAudio += 1;
    ok(!existsSync(join(ROOT, "public", "audio", "ar", lesson.subject, lesson.conceptId)), `ar/${lesson.subject}/${lesson.conceptId}: no partial audio folder for an unrendered translation`);
    continue;
  }
  arabicLessons += 1;
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  ok(Boolean(figure?.spec), `ar/${lesson.subject}/${lesson.conceptId}: the lesson has a diagram for every frame`);
  if (!figure) continue;
  const frames = F.audioFramesFor(lesson, figure, "ar");
  arabicFrames += frames.length;
  ok(frames.length >= 12, `ar/${lesson.subject}/${lesson.conceptId}: the audio lesson is a sequence (${frames.length} frames)`);
  ok(frames.length <= 24, `ar/${lesson.subject}/${lesson.conceptId}: the audio lesson is paced (${frames.length} frames)`);
  let bytes = 0;
  for (const frame of frames) {
    const where = `ar/${lesson.subject}/${lesson.conceptId}/${frame.id}`;
    ok(N.sentenceCount(frame.caption) <= CONFIG.maxSentences, `${where}: at most two sentences on screen`);
    ok(N.wordCount(frame.caption) <= CONFIG.maxWords + 8, `${where}: the caption is short (${N.wordCount(frame.caption)} words)`);
    ok(Boolean(frame.figure?.spec?.kind), `${where}: has a picture or diagram`);
    ok(frame.audio.startsWith(`/audio/ar/${lesson.subject}/`), `${where}: audio is a checked-in Arabic public file`);
    const file = publicFile(frame.audio);
    ok(existsSync(file), `${where}: audio exists in the build (${frame.audio})`);
    if (existsSync(file)) {
      const size = statSync(file).size;
      bytes += size;
      ok(size > 0, `${where}: audio is not empty`);
    }
    ok(frame.speech.length > 0, `${where}: has spoken text`);
    ok(/[\u0600-\u06FF]/.test(frame.speech), `${where}: the spoken text is Arabic`);
    const row = arabicReport?.frames?.[where];
    ok(Boolean(row), `${where}: measured in audit/arabic-audio.json`);
    if (row) {
      ok(row.rules?.loudness === true, `${where}: loudness is -16 LUFS +/- 1`);
      ok(row.rules?.truePeak === true, `${where}: true peak is below -1.5 dBFS`);
      ok(row.rules?.gap === true, `${where}: gap is at most 0.5 s`);
      ok(row.rules?.padding === true, `${where}: padding is at most 0.2 s`);
      ok(row.rules?.clipping === true, `${where}: no clipping`);
      ok(row.pass === true, `${where}: the audit row passes the frame rules`);
    }
  }
  const lessonRow = arabicReport?.lessons?.[`${lesson.subject}/${lesson.conceptId}`];
  ok(Boolean(lessonRow), `ar/${lesson.subject}/${lesson.conceptId}: lesson rollup exists`);
  const rollRows = frames
    .map((frame) => arabicReport?.frames?.[`ar/${lesson.subject}/${lesson.conceptId}/${frame.id}`])
    .filter(Boolean);
  const rollWords = rollRows.reduce((sum, row) => sum + (row.words ?? 0), 0);
  const rollSeconds = rollRows.reduce((sum, row) => sum + (row.seconds ?? 0), 0);
  const rollWpm = rollSeconds ? (rollWords / rollSeconds) * 60 : 0;
  ok(lessonRow?.frames === frames.length, `ar/${lesson.subject}/${lesson.conceptId}: lesson rollup frame count matches its frames (${lessonRow?.frames} vs ${frames.length})`);
  ok(lessonRow?.words === rollWords, `ar/${lesson.subject}/${lesson.conceptId}: lesson rollup words match its frames (${lessonRow?.words} vs ${rollWords})`);
  ok(Math.abs((lessonRow?.seconds ?? 0) - rollSeconds) < 0.05, `ar/${lesson.subject}/${lesson.conceptId}: lesson rollup seconds match its frames`);
  ok(Math.abs((lessonRow?.wpm ?? 0) - rollWpm) < 0.1, `ar/${lesson.subject}/${lesson.conceptId}: lesson rollup WPM matches its frames`);
  ok(
    lessonRow?.wpm >= 120 && lessonRow?.wpm <= 145,
    `ar/${lesson.subject}/${lesson.conceptId}: lesson WPM is 120-145 (${lessonRow?.wpm})`,
  );
  ok(bytes > 0, `ar/${lesson.subject}/${lesson.conceptId}: audio bytes measured`);
  ok(bytes <= CONFIG.maxLessonBytes, `ar/${lesson.subject}/${lesson.conceptId}: audio is under 2.5 MB (${(bytes / (1024 * 1024)).toFixed(2)} MB)`);
}
ok(arabicLessons === 24, `Arabic audio: all 24 recorded lessons are checked (${arabicLessons})`);
ok(AR.ARABIC_LESSONS.length === 34, `Arabic audio: current translation count is 34 (${AR.ARABIC_LESSONS.length})`);
ok(arabicLessons + arabicLessonsNoAudio === AR.ARABIC_LESSONS.length, `Arabic audio: every translated lesson is accounted for (${arabicLessons} with audio + ${arabicLessonsNoAudio} player-hidden)`);
ok(arabicFrames >= arabicLessons * 12, `Arabic audio: the sequence is complete (${arabicFrames} frames)`);
for (const subject of SUBJECTS) {
  const audioFile = publicFile(CFG.markedCheckAudio(subject, "ar"));
  ok(existsSync(audioFile), `ar/${subject}: the marked-check instructions are spoken (${CFG.markedCheckAudio(subject, "ar")})`);
  const row = arabicReport?.frames?.[`ar/${subject}/instructions/marked-check`];
  ok(Boolean(row?.pass), `ar/${subject}: the instruction clip passes the frame rules`);
  ok(row?.rules?.wpm === true, `ar/${subject}: the instruction clip WPM is 120-145`);
}
const arInstructions = CFG.markedCheckInstructions("maths", "ar");
ok(arInstructions.includes("اختبار مُصحَّح") && arInstructions.includes("الرياضيات"), "Arabic audio: marked-check instructions are Arabic");
ok(!/⁻|₂|→|[0-9A-Za-z]/.test(N.spokenTextAr("2e⁻ H₂O CO₂ →")), "Arabic speech: no symbol, digit or Latin letter survives into the voice");
ok(N.spokenTextAr("H₂O").includes("ماء"), "Arabic speech: H₂O is ماء");
ok(N.spokenTextAr("H₂O₂").includes("فوق أكسيد الهيدروجين") && !/ماء 2/.test(N.spokenTextAr("H₂O₂")), "Arabic speech: H₂O₂ is فوق أكسيد الهيدروجين, not ماء 2");
ok(N.spokenTextAr("3 × 4 = 12").includes("ثلاثة ضرب أربعة يساوي اثنا عشر"), "Arabic speech: numbers and symbols are spoken as Arabic words");
ok(N.spokenTextAr("6.02 × 10²³").includes("أس ثلاثة وعشرون"), "Arabic speech: 10²³ is أس ثلاثة وعشرون");

// ── 2g. Hindi taught lessons: the same frame rules, Hindi audio ──
ok(CFG.hasRecordedAudio("hi"), "Hindi audio: hi is a recorded-audio language");
ok(CFG.lessonAudioPath("maths", "place-value", "start", "hi") === "/audio/hi/maths/place-value/start.m4a", "Hindi audio: path is under /audio/hi");
const HI = require("../.verify/lessons/authored/hi/index.js");
let hindiReport = null;
try {
  hindiReport = JSON.parse(readFileSync(join(ROOT, "audit", "hindi-audio.json"), "utf8"));
} catch {
  hindiReport = null;
}
ok(Boolean(hindiReport), "Hindi audio: audit/hindi-audio.json exists");
let hindiLessons = 0;
let hindiFrames = 0;
let hindiLessonsNoAudio = 0;
for (const lesson of HI.HINDI_LESSONS) {
  if (!COV.hasRecordedLessonAudio(lesson.subject, lesson.conceptId, "hi")) {
    hindiLessonsNoAudio += 1;
    ok(!existsSync(join(ROOT, "public", "audio", "hi", lesson.subject, lesson.conceptId)), `hi/${lesson.subject}/${lesson.conceptId}: no partial audio folder for an unrendered translation`);
    continue;
  }
  hindiLessons += 1;
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  ok(Boolean(figure?.spec), `hi/${lesson.subject}/${lesson.conceptId}: the lesson has a diagram for every frame`);
  if (!figure) continue;
  const frames = F.audioFramesFor(lesson, figure, "hi");
  hindiFrames += frames.length;
  ok(frames.length >= 12, `hi/${lesson.subject}/${lesson.conceptId}: the audio lesson is a sequence (${frames.length} frames)`);
  ok(frames.length <= 24, `hi/${lesson.subject}/${lesson.conceptId}: the audio lesson is paced (${frames.length} frames)`);
  let bytes = 0;
  for (const frame of frames) {
    const where = `hi/${lesson.subject}/${lesson.conceptId}/${frame.id}`;
    ok(N.sentenceCount(frame.caption) <= CONFIG.maxSentences, `${where}: at most two sentences on screen`);
    ok(N.wordCount(frame.caption) <= CONFIG.maxWords + 8, `${where}: the caption is short (${N.wordCount(frame.caption)} words)`);
    ok(Boolean(frame.figure?.spec?.kind), `${where}: has a picture or diagram`);
    ok(frame.audio.startsWith(`/audio/hi/${lesson.subject}/`), `${where}: audio is a checked-in Hindi public file`);
    ok(existsSync(publicFile(frame.audio)), `${where}: the audio file exists`);
    ok(frame.audio.endsWith(".m4a"), `${where}: audio is the shared m4a format`);
    ok(N.sentenceCount(frame.caption) <= CONFIG.maxSentences, `${where}: caption is within the sentence rule`);
    ok(Boolean(frame.speech?.trim()), `${where}: the frame has spoken text`);
    ok(/[\u0900-\u097F]/.test(frame.speech), `${where}: the spoken text is Hindi`);
    ok(!/[0-9A-Za-z⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉×÷→√%]/.test(frame.speech), `${where}: no digit, Latin letter or symbol survives into the Hindi voice`);
    ok(!/[\u0600-\u06FF]/.test(frame.speech), `${where}: the Hindi voice says no Arabic-script words`);
    ok(!frame.eyebrow || /[\u0900-\u097F]/.test(frame.eyebrow), `${where}: the eyebrow is Hindi`);
    const row = hindiReport?.frames?.[where];
    ok(Boolean(row?.pass), `${where}: passes the frame rules`);
    if (row) {
      bytes += row.bytes ?? 0;
      ok((row.bytes ?? 0) > 0, `${where}: has a byte count`);
      ok(row.rules?.loudness === true, `${where}: loudness is within -16 LUFS ±1`);
      ok(row.rules?.truePeak === true, `${where}: true peak is below -1.5 dBFS`);
      ok(row.rules?.gap === true, `${where}: gaps are capped at 0.28 s`);
      ok(row.rules?.padding === true, `${where}: start and end padding match the frame rules`);
      ok(row.rules?.clipping === true, `${where}: no clipping`);
      ok((row.seconds ?? 0) > 0.2, `${where}: has a measured duration`);
    }
    ok(bytes < 2.5 * 1024 * 1024, `${where}: audio is under 2.5 MB (${(bytes / (1024 * 1024)).toFixed(2)} MB)`);
  }
}
ok(hindiLessons === 24, `Hindi audio: all 24 recorded lessons are checked (${hindiLessons})`);
ok(HI.HINDI_LESSONS.length === 34, `Hindi audio: current translation count is 34 (${HI.HINDI_LESSONS.length})`);
ok(hindiLessons + hindiLessonsNoAudio === HI.HINDI_LESSONS.length, `Hindi audio: every translated lesson is accounted for (${hindiLessons} with audio + ${hindiLessonsNoAudio} player-hidden)`);
ok(hindiFrames >= hindiLessons * 12, `Hindi audio: the sequence is complete (${hindiFrames} frames)`);
for (const subject of SUBJECTS) {
  const audioFile = publicFile(CFG.markedCheckAudio(subject, "hi"));
  ok(existsSync(audioFile), `hi/${subject}: the marked-check instructions are spoken (${CFG.markedCheckAudio(subject, "hi")})`);
  const row = hindiReport?.frames?.[`hi/${subject}/instructions/marked-check`];
  ok(Boolean(row?.pass), `hi/${subject}: the instruction clip passes the frame rules`);
  ok(row?.rules?.wpm === true, `hi/${subject}: the instruction clip WPM is 120-145`);
}
const hiInstructions = CFG.markedCheckInstructions("maths", "hi");
ok(hiInstructions.includes("अंकित मूल्यांकन") && hiInstructions.includes("गणित"), "Hindi audio: marked-check instructions are Hindi");
ok(!/⁻|₂|→|[0-9A-Za-z]/.test(N.spokenTextHi("2e⁻ H₂O CO₂ →")), "Hindi speech: no symbol, digit or Latin letter survives into the voice");
ok(N.spokenTextHi("H₂O").includes("पानी"), "Hindi speech: H₂O is पानी");
ok(N.spokenTextHi("H₂O₂").includes("हाइड्रोजन परॉक्साइड") && !/पानी 2/.test(N.spokenTextHi("H₂O₂")), "Hindi speech: H₂O₂ is हाइड्रोजन परॉक्साइड, not पानी 2");
ok(N.spokenTextHi("3 × 4 = 12").includes("तीन गुणा चार बराबर बारह"), "Hindi speech: numbers and symbols are spoken as Hindi words");
ok(N.spokenTextHi("6.02 × 10²³").includes("की घात तेईस"), "Hindi speech: 10²³ is दस की घात तेईस");
ok(N.spokenTextHi("\u0969 × \u096a = \u0967\u0968").includes("तीन गुणा चार बराबर बारह"), "Hindi speech: Devanagari digits are read as Hindi words");

// ── 2h. Bengali taught lessons: the same frame rules, Bengali audio ──
ok(CFG.hasRecordedAudio("bn"), "Bengali audio: bn is a recorded-audio language");
ok(CFG.lessonAudioPath("maths", "place-value", "start", "bn") === "/audio/bn/maths/place-value/start.m4a", "Bengali audio: path is under /audio/bn");
const BN = require("../.verify/lessons/authored/bn/index.js");
let bengaliReport = null;
try {
  bengaliReport = JSON.parse(readFileSync(join(ROOT, "audit", "bengali-audio.json"), "utf8"));
} catch {
  bengaliReport = null;
}
ok(Boolean(bengaliReport), "Bengali audio: audit/bengali-audio.json exists");
let bengaliLessons = 0;
let bengaliFrames = 0;
let bengaliLessonsNoAudio = 0;
for (const lesson of BN.BENGALI_LESSONS) {
  if (!COV.hasRecordedLessonAudio(lesson.subject, lesson.conceptId, "bn")) {
    bengaliLessonsNoAudio += 1;
    ok(!existsSync(join(ROOT, "public", "audio", "bn", lesson.subject, lesson.conceptId)), `bn/${lesson.subject}/${lesson.conceptId}: no partial audio folder for an unrendered translation`);
    continue;
  }
  bengaliLessons += 1;
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  ok(Boolean(figure?.spec), `bn/${lesson.subject}/${lesson.conceptId}: the lesson has a diagram for every frame`);
  if (!figure) continue;
  const frames = F.audioFramesFor(lesson, figure, "bn");
  bengaliFrames += frames.length;
  ok(frames.length >= 12, `bn/${lesson.subject}/${lesson.conceptId}: the audio lesson is a sequence (${frames.length} frames)`);
  ok(frames.length <= 24, `bn/${lesson.subject}/${lesson.conceptId}: the audio lesson is paced (${frames.length} frames)`);
  let bytes = 0;
  for (const frame of frames) {
    const where = `bn/${lesson.subject}/${lesson.conceptId}/${frame.id}`;
    ok(N.sentenceCount(frame.caption) <= CONFIG.maxSentences, `${where}: at most two sentences on screen`);
    ok(N.wordCount(frame.caption) <= CONFIG.maxWords + 8, `${where}: the caption is short (${N.wordCount(frame.caption)} words)`);
    ok(Boolean(frame.figure?.spec?.kind), `${where}: has a picture or diagram`);
    ok(frame.audio.startsWith(`/audio/bn/${lesson.subject}/`), `${where}: audio is a checked-in Bengali public file`);
    ok(existsSync(publicFile(frame.audio)), `${where}: the audio file exists`);
    ok(frame.audio.endsWith(".m4a"), `${where}: audio is the shared m4a format`);
    ok(N.sentenceCount(frame.caption) <= CONFIG.maxSentences, `${where}: caption is within the sentence rule`);
    ok(Boolean(frame.speech?.trim()), `${where}: the frame has spoken text`);
    ok(/[\u0980-\u09FF]/.test(frame.speech), `${where}: the spoken text is Bengali`);
    ok(!/[0-9A-Za-z⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉×÷→√%]/.test(frame.speech), `${where}: no digit, Latin letter or symbol survives into the Bengali voice`);
    ok(!/[\u0600-\u06FF\u0900-\u097F]/.test(frame.speech), `${where}: the Bengali voice says no Arabic or Devanagari words`);
    ok(!frame.eyebrow || /[\u0980-\u09FF]/.test(frame.eyebrow), `${where}: the eyebrow is Bengali`);
    const row = bengaliReport?.frames?.[where];
    ok(Boolean(row?.pass), `${where}: passes the frame rules`);
    if (row) {
      bytes += row.bytes ?? 0;
      ok((row.bytes ?? 0) > 0, `${where}: has a byte count`);
      ok(row.rules?.loudness === true, `${where}: loudness is within -16 LUFS ±1`);
      ok(row.rules?.truePeak === true, `${where}: true peak is below -1.5 dBFS`);
      ok(row.rules?.gap === true, `${where}: gaps are capped at 0.28 s`);
      ok(row.rules?.padding === true, `${where}: start and end padding match the frame rules`);
      ok(row.rules?.clipping === true, `${where}: no clipping`);
      ok((row.seconds ?? 0) > 0.2, `${where}: has a measured duration`);
    }
    ok(bytes < 2.5 * 1024 * 1024, `${where}: audio is under 2.5 MB (${(bytes / (1024 * 1024)).toFixed(2)} MB)`);
  }
}
ok(bengaliLessons === 24, `Bengali audio: all 24 recorded lessons are checked (${bengaliLessons})`);
ok(BN.BENGALI_LESSONS.length === 34, `Bengali audio: current translation count is 34 (${BN.BENGALI_LESSONS.length})`);
ok(bengaliLessons + bengaliLessonsNoAudio === BN.BENGALI_LESSONS.length, `Bengali audio: every translated lesson is accounted for (${bengaliLessons} with audio + ${bengaliLessonsNoAudio} player-hidden)`);
ok(bengaliFrames >= bengaliLessons * 12, `Bengali audio: the sequence is complete (${bengaliFrames} frames)`);
for (const subject of SUBJECTS) {
  const audioFile = publicFile(CFG.markedCheckAudio(subject, "bn"));
  ok(existsSync(audioFile), `bn/${subject}: the marked-check instructions are spoken (${CFG.markedCheckAudio(subject, "bn")})`);
  const row = bengaliReport?.frames?.[`bn/${subject}/instructions/marked-check`];
  ok(Boolean(row?.pass), `bn/${subject}: the instruction clip passes the frame rules`);
  ok(row?.rules?.wpm === true, `bn/${subject}: the instruction clip WPM is 120-145`);
}
const bnInstructions = CFG.markedCheckInstructions("maths", "bn");
ok(bnInstructions.includes("নম্বরসহ") && bnInstructions.includes("গণিত"), "Bengali audio: marked-check instructions are Bengali");
ok(!/⁻|₂|→|[0-9A-Za-z]/.test(N.spokenTextBn("2e⁻ H₂O CO₂ →")), "Bengali speech: no symbol, digit or Latin letter survives into the voice");
ok(N.spokenTextBn("H₂O").includes("পানি"), "Bengali speech: H₂O is পানি");
ok(N.spokenTextBn("H₂O₂").includes("হাইড্রোজেন পারক্সাইড") && !/পানি 2/.test(N.spokenTextBn("H₂O₂")), "Bengali speech: H₂O₂ is হাইড্রোজেন পারক্সাইড, not পানি 2");
ok(N.spokenTextBn("3 × 4 = 12").includes("তিন গুণ চার সমান বারো"), "Bengali speech: numbers and symbols are spoken as Bengali words");
ok(N.spokenTextBn("6.02 × 10²³").includes("ঘাত তেইশ"), "Bengali speech: 10²³ is দশের ঘাত তেইশ");
ok(N.spokenTextBn("\u09E9 × \u09EA = \u09E7\u09E8").includes("তিন গুণ চার সমান বারো"), "Bengali speech: Bengali digits are read as Bengali words");
ok(N.spokenTextBn("40-এর 15%").includes("চল্লিশ এর পনেরো শতকরা"), "Bengali speech: a hyphen before a genitive suffix is not read as minus");

// ── 2i. Hausa taught lessons: the same frame rules, Hausa audio ──
ok(CFG.hasRecordedAudio("ha"), "Hausa audio: ha is a recorded-audio language");
ok(CFG.lessonAudioPath("maths", "place-value", "start", "ha") === "/audio/ha/maths/place-value/start.m4a", "Hausa audio: path is under /audio/ha");
const HAUD = require("../.verify/lessons/authored/ha/index.js");
let hausaReport = null;
try { hausaReport = JSON.parse(readFileSync(join(ROOT, "audit", "hausa-audio.json"), "utf8")); } catch { hausaReport = null; }
ok(Boolean(hausaReport), "Hausa audio: audit/hausa-audio.json exists");
let hausaLessons = 0;
let hausaFrames = 0;
let hausaLessonsNoAudio = 0;
for (const lesson of HAUD.HAUSA_LESSONS) {
  if (!COV.hasRecordedLessonAudio(lesson.subject, lesson.conceptId, "ha")) {
    hausaLessonsNoAudio += 1;
    ok(!existsSync(join(ROOT, "public", "audio", "ha", lesson.subject, lesson.conceptId)), `ha/${lesson.subject}/${lesson.conceptId}: no partial audio folder for an unrendered translation`);
    continue;
  }
  hausaLessons += 1;
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  ok(Boolean(figure?.spec), `ha/${lesson.subject}/${lesson.conceptId}: the lesson has a diagram for every frame`);
  if (!figure) continue;
  const frames = F.audioFramesFor(lesson, figure, "ha");
  hausaFrames += frames.length;
  ok(frames.length >= 12, `ha/${lesson.subject}/${lesson.conceptId}: the audio lesson is a sequence (${frames.length} frames)`);
  ok(frames.length <= 24, `ha/${lesson.subject}/${lesson.conceptId}: the audio lesson is paced (${frames.length} frames)`);
  let bytes = 0;
  for (const frame of frames) {
    const where = `ha/${lesson.subject}/${lesson.conceptId}/${frame.id}`;
    ok(N.sentenceCount(frame.caption) <= CONFIG.maxSentences, `${where}: at most two sentences on screen`);
    ok(frame.audio.startsWith(`/audio/ha/${lesson.subject}/`), `${where}: audio is a checked-in Hausa public file`);
    const file = publicFile(frame.audio);
    ok(existsSync(file), `${where}: audio exists in the build (${frame.audio})`);
    if (existsSync(file)) { const size = statSync(file).size; bytes += size; ok(size > 0, `${where}: audio is not empty`); }
    ok(frame.speech.length > 0, `${where}: has spoken text`);
    ok(!/[\u0600-\u06FF\u0900-\u097F\u0980-\u09FF\u0660-\u0669\u06F0-\u06F9]/.test(frame.speech), `${where}: the Hausa voice says no Arabic, Devanagari or Bengali script`);
    ok(!/\d/.test(frame.speech), `${where}: the Hausa voice speaks digits as words`);
    const row = hausaReport?.frames?.[where];
    ok(Boolean(row?.pass), `${where}: passes the frame rules`);
    if (row) {
      ok((row.bytes ?? 0) > 0, `${where}: has a byte count`);
      ok(row.rules?.loudness === true, `${where}: loudness is within -16 LUFS +/-1`);
      ok(row.rules?.truePeak === true, `${where}: true peak is below -1.5 dBFS`);
      ok(row.rules?.gap === true, `${where}: gaps are capped`);
      ok(row.rules?.padding === true, `${where}: start and end padding match the frame rules`);
      ok(row.rules?.clipping === true, `${where}: no clipping`);
    }
  }
  ok(hausaReport?.lessons?.[`${lesson.subject}/${lesson.conceptId}`]?.frames === frames.length, `ha/${lesson.subject}/${lesson.conceptId}: audit rollup matches the frame count`);
  ok(bytes > 0 && bytes < 2.5 * 1024 * 1024, `ha/${lesson.subject}/${lesson.conceptId}: audio is under 2.5 MB`);
}
ok(hausaLessons === 24, `Hausa audio: all 24 recorded lessons are checked (${hausaLessons})`);
ok(HAUD.HAUSA_LESSONS.length === 34, `Hausa audio: current translation count is 34 (${HAUD.HAUSA_LESSONS.length})`);
ok(hausaLessons + hausaLessonsNoAudio === HAUD.HAUSA_LESSONS.length, `Hausa audio: every translated lesson is accounted for (${hausaLessons} with audio + ${hausaLessonsNoAudio} player-hidden)`);
ok(hausaFrames >= hausaLessons * 12, `Hausa audio: the sequence is complete (${hausaFrames} frames)`);
for (const subject of SUBJECTS) {
  const audioFile = publicFile(CFG.markedCheckAudio(subject, "ha"));
  ok(existsSync(audioFile), `ha/${subject}: the marked-check instructions are spoken (${CFG.markedCheckAudio(subject, "ha")})`);
  const row = hausaReport?.frames?.[`ha/${subject}/instructions/marked-check`];
  ok(Boolean(row?.pass), `ha/${subject}: the instruction clip passes the frame rules`);
  ok(row?.rules?.wpm === true, `ha/${subject}: the instruction clip WPM is 120-145`);
}
const haInstructions = CFG.markedCheckInstructions("maths", "ha");
ok(haInstructions.includes("lissafi") && haInstructions.includes("maki"), "Hausa audio: marked-check instructions are Hausa");
ok(!/[\dA-Z\u0600-\u06FF\u0900-\u097F\u0980-\u09FF]/.test(N.spokenTextHa("3 × 4 = 12, H₂O →")), "Hausa speech: no digit, uppercase, symbol or non-Latin script survives into the voice");
ok(N.spokenTextHa("3 × 4 = 12").includes("uku sau huɗu daidai da goma sha biyu"), "Hausa speech: numbers and symbols are spoken as Hausa words");

// ── 2j. Amharic taught lessons: frame rules and Amharic audio ──
ok(CFG.hasRecordedAudio("am"), "Amharic audio: am is a recorded-audio language");
ok(CFG.lessonAudioPath("maths", "place-value", "start", "am") === "/audio/am/maths/place-value/start.m4a", "Amharic audio: path is under /audio/am");
const AMD = require("../.verify/lessons/authored/am/index.js");
let amharicReport = null;
try { amharicReport = JSON.parse(readFileSync(join(ROOT, "audit", "amharic-audio.json"), "utf8")); } catch { amharicReport = null; }
ok(Boolean(amharicReport), "Amharic audio: audit/amharic-audio.json exists");
let amharicLessons = 0;
let amharicFrames = 0;
let amharicLessonsNoAudio = 0;
for (const lesson of AMD.AMHARIC_LESSONS) {
  if (!COV.hasRecordedLessonAudio(lesson.subject, lesson.conceptId, "am")) {
    amharicLessonsNoAudio += 1;
    ok(!existsSync(join(ROOT, "public", "audio", "am", lesson.subject, lesson.conceptId)), `am/${lesson.subject}/${lesson.conceptId}: no partial audio folder for an unrendered translation`);
    continue;
  }
  amharicLessons += 1;
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  ok(Boolean(figure?.spec), `am/${lesson.subject}/${lesson.conceptId}: the lesson has a diagram for every frame`);
  if (!figure) continue;
  const frames = F.audioFramesFor(lesson, figure, "am");
  amharicFrames += frames.length;
  ok(frames.length >= 12, `am/${lesson.subject}/${lesson.conceptId}: the audio lesson is a sequence (${frames.length} frames)`);
  ok(frames.length <= 24, `am/${lesson.subject}/${lesson.conceptId}: the audio lesson is paced (${frames.length} frames)`);
  let bytes = 0;
  for (const frame of frames) {
    const where = `am/${lesson.subject}/${lesson.conceptId}/${frame.id}`;
    ok(N.sentenceCount(frame.caption) <= CONFIG.maxSentences, `${where}: at most two sentences on screen`);
    ok(frame.audio.startsWith(`/audio/am/${lesson.subject}/`), `${where}: audio is a checked-in Amharic public file`);
    const file = publicFile(frame.audio);
    ok(existsSync(file), `${where}: audio exists in the build (${frame.audio})`);
    if (existsSync(file)) { const size = statSync(file).size; bytes += size; ok(size > 0, `${where}: audio is not empty`); }
    ok(frame.speech.length > 0, `${where}: has spoken text`);
    ok(/[\u1200-\u137F]/.test(frame.speech), `${where}: the spoken text is in Ethiopic script`);
    ok(!/\b(?:times|minus|plus|divided by|per cent|approximately|degrees)\b/i.test(frame.speech), `${where}: no English maths word leaks into the Amharic voice`);
    const row = amharicReport?.frames?.[where];
    ok(Boolean(row?.bytes), `${where}: appears in the Amharic audio audit`);
  }
  ok(bytes > 0 && bytes < 2.5 * 1024 * 1024, `am/${lesson.subject}/${lesson.conceptId}: audio is under 2.5 MB`);
}
ok(amharicLessons === 24, `Amharic audio: all 24 recorded lessons are checked (${amharicLessons})`);
ok(AMD.AMHARIC_LESSONS.length === 34, `Amharic audio: current translation count is 34 (${AMD.AMHARIC_LESSONS.length})`);
ok(amharicLessons + amharicLessonsNoAudio === AMD.AMHARIC_LESSONS.length, `Amharic audio: every translated lesson is accounted for (${amharicLessons} with audio + ${amharicLessonsNoAudio} player-hidden)`);
ok(amharicFrames >= amharicLessons * 12, `Amharic audio: the sequence is complete (${amharicFrames} frames)`);
for (const subject of SUBJECTS) {
  const audioFile = publicFile(CFG.markedCheckAudio(subject, "am"));
  ok(existsSync(audioFile), `am/${subject}: the marked-check instructions are spoken (${CFG.markedCheckAudio(subject, "am")})`);
  const row = amharicReport?.frames?.[`am/${subject}/instructions/marked-check`];
  ok(Boolean(row?.bytes), `am/${subject}: the instruction clip appears in the Amharic audit`);
}
const amInstructions = CFG.markedCheckInstructions("maths", "am");
ok(/[\u1200-\u137F]/.test(amInstructions), "Amharic audio: marked-check instructions are in Ethiopic script");
ok(!/[\dA-Za-z\u0600-\u06FF\u0900-\u097F\u0980-\u09FF×÷→√%]/.test(N.spokenTextAm("3 × 4 = 12, H₂O →")), "Amharic speech: formula-only text has no digit, Latin symbol or other script left");
ok(N.spokenTextAm("3 × 4 = 12").includes("ሶስት ጊዜ አራት እኩል ነው አስር ሁለት"), "Amharic speech: formula words are spoken in Amharic");
ok(/[\u1200-\u137F]/.test(N.spokenTextAm("የቦታ እሴት 452")) && !/times|minus/.test(N.spokenTextAm("የቦታ እሴት 452 × 2")), "Amharic speech: prose stays Ethiopic and symbols become Amharic words");

// ── 2k. Indonesian taught lessons: frame rules and Indonesian audio ──
ok(CFG.hasRecordedAudio("id"), "Indonesian audio: id is a recorded-audio language");
ok(CFG.lessonAudioPath("maths", "place-value", "start", "id") === "/audio/id/maths/place-value/start.m4a", "Indonesian audio: path is under /audio/id");
const IDD = require("../.verify/lessons/authored/id/index.js");
let indonesianReport = null;
try { indonesianReport = JSON.parse(readFileSync(join(ROOT, "audit", "indonesian-audio.json"), "utf8")); } catch { indonesianReport = null; }
ok(Boolean(indonesianReport), "Indonesian audio: audit/indonesian-audio.json exists");
let indonesianLessons = 0;
let indonesianFrames = 0;
let indonesianLessonsNoAudio = 0;
for (const lesson of IDD.INDONESIAN_LESSONS) {
  if (!COV.hasRecordedLessonAudio(lesson.subject, lesson.conceptId, "id")) {
    indonesianLessonsNoAudio += 1;
    ok(!existsSync(join(ROOT, "public", "audio", "id", lesson.subject, lesson.conceptId)), `id/${lesson.subject}/${lesson.conceptId}: no partial audio folder for an unrendered translation`);
    continue;
  }
  indonesianLessons += 1;
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  ok(Boolean(figure?.spec), `id/${lesson.subject}/${lesson.conceptId}: the lesson has a diagram for every frame`);
  if (!figure) continue;
  const frames = F.audioFramesFor(lesson, figure, "id");
  indonesianFrames += frames.length;
  ok(frames.length >= 12, `id/${lesson.subject}/${lesson.conceptId}: the audio lesson is a sequence (${frames.length} frames)`);
  ok(frames.length <= 24, `id/${lesson.subject}/${lesson.conceptId}: the audio lesson is paced (${frames.length} frames)`);
  let bytes = 0;
  for (const frame of frames) {
    const where = `id/${lesson.subject}/${lesson.conceptId}/${frame.id}`;
    ok(N.sentenceCount(frame.caption) <= CONFIG.maxSentences, `${where}: at most two sentences on screen`);
    ok(frame.audio.startsWith(`/audio/id/${lesson.subject}/`), `${where}: audio is a checked-in Indonesian public file`);
    const file = publicFile(frame.audio);
    ok(existsSync(file), `${where}: audio exists in the build (${frame.audio})`);
    if (existsSync(file)) { const size = statSync(file).size; bytes += size; ok(size > 0, `${where}: audio is not empty`); }
    ok(frame.speech.length > 0, `${where}: has spoken text`);
    ok(/[a-z0-9]/i.test(frame.speech), `${where}: the spoken text has readable characters`);
    const row = indonesianReport?.frames?.[where];
    ok(Boolean(row?.bytes), `${where}: appears in the Indonesian audio audit`);
  }
  ok(bytes > 0 && bytes < 2.5 * 1024 * 1024, `id/${lesson.subject}/${lesson.conceptId}: audio is under 2.5 MB`);
}
ok(indonesianLessons === 24, `Indonesian audio: all 24 recorded lessons are checked (${indonesianLessons})`);
ok(IDD.INDONESIAN_LESSONS.length === 34, `Indonesian audio: current translation count is 34 (${IDD.INDONESIAN_LESSONS.length})`);
ok(indonesianLessons + indonesianLessonsNoAudio === IDD.INDONESIAN_LESSONS.length, `Indonesian audio: every translated lesson is accounted for (${indonesianLessons} with audio + ${indonesianLessonsNoAudio} player-hidden)`);
ok(indonesianFrames >= indonesianLessons * 12, `Indonesian audio: the sequence is complete (${indonesianFrames} frames)`);
for (const subject of SUBJECTS) {
  const audioFile = publicFile(CFG.markedCheckAudio(subject, "id"));
  ok(existsSync(audioFile), `id/${subject}: the marked-check instructions are spoken (${CFG.markedCheckAudio(subject, "id")})`);
  const row = indonesianReport?.frames?.[`id/${subject}/instructions/marked-check`];
  ok(Boolean(row?.bytes), `id/${subject}: the instruction clip appears in the Indonesian audit`);
}
const idInstructions = CFG.markedCheckInstructions("maths", "id");
ok(/Ini adalah ujian bertanda/.test(idInstructions), "Indonesian audio: marked-check instructions are in Indonesian");

// ── 2l. Vietnamese taught lessons: frame rules and Vietnamese audio ──
ok(CFG.hasRecordedAudio("vi"), "Vietnamese audio: vi is a recorded-audio language");
ok(CFG.lessonAudioPath("maths", "place-value", "start", "vi") === "/audio/vi/maths/place-value/start.m4a", "Vietnamese audio: path is under /audio/vi");
const VII = require("../.verify/lessons/authored/vi/index.js");
let vietnameseReport = null;
try { vietnameseReport = JSON.parse(readFileSync(join(ROOT, "audit", "vietnamese-audio.json"), "utf8")); } catch { vietnameseReport = null; }
ok(Boolean(vietnameseReport), "Vietnamese audio: audit/vietnamese-audio.json exists");
let vietnameseLessons = 0;
let vietnameseFrames = 0;
let vietnameseLessonsNoAudio = 0;
for (const lesson of VII.VIETNAMESE_LESSONS) {
  if (!COV.hasRecordedLessonAudio(lesson.subject, lesson.conceptId, "vi")) {
    vietnameseLessonsNoAudio += 1;
    ok(!existsSync(join(ROOT, "public", "audio", "vi", lesson.subject, lesson.conceptId)), `vi/${lesson.subject}/${lesson.conceptId}: no partial audio folder for an unrendered translation`);
    continue;
  }
  vietnameseLessons += 1;
  const figure = F.audioFigureFor(lesson, P.planFor(lesson.conceptId)?.figure ?? null);
  ok(Boolean(figure?.spec), `vi/${lesson.subject}/${lesson.conceptId}: the lesson has a diagram for every frame`);
  if (!figure) continue;
  const frames = F.audioFramesFor(lesson, figure, "vi");
  vietnameseFrames += frames.length;
  ok(frames.length >= 12, `vi/${lesson.subject}/${lesson.conceptId}: the audio lesson is a sequence (${frames.length} frames)`);
  ok(frames.length <= 24, `vi/${lesson.subject}/${lesson.conceptId}: the audio lesson is paced (${frames.length} frames)`);
  let bytes = 0;
  for (const frame of frames) {
    const where = `vi/${lesson.subject}/${lesson.conceptId}/${frame.id}`;
    ok(N.sentenceCount(frame.caption) <= CONFIG.maxSentences, `${where}: at most two sentences on screen`);
    ok(frame.audio.startsWith(`/audio/vi/${lesson.subject}/`), `${where}: audio is a checked-in Vietnamese public file`);
    const file = publicFile(frame.audio);
    ok(existsSync(file), `${where}: audio exists in the build (${frame.audio})`);
    if (existsSync(file)) { const size = statSync(file).size; bytes += size; ok(size > 0, `${where}: audio is not empty`); }
    ok(frame.speech.length > 0, `${where}: has spoken text`);
    ok(/[a-z0-9]/i.test(frame.speech), `${where}: the spoken text has readable characters`);
    const row = vietnameseReport?.frames?.[where];
    ok(Boolean(row?.bytes), `${where}: appears in the Vietnamese audio audit`);
  }
  ok(bytes > 0 && bytes < 2.5 * 1024 * 1024, `vi/${lesson.subject}/${lesson.conceptId}: audio is under 2.5 MB`);
}
ok(vietnameseLessons === 24, `Vietnamese audio: all 24 recorded lessons are checked (${vietnameseLessons})`);
ok(VII.VIETNAMESE_LESSONS.length === 34, `Vietnamese audio: current translation count is 34 (${VII.VIETNAMESE_LESSONS.length})`);
ok(vietnameseLessons + vietnameseLessonsNoAudio === VII.VIETNAMESE_LESSONS.length, `Vietnamese audio: every translated lesson is accounted for (${vietnameseLessons} with audio + ${vietnameseLessonsNoAudio} player-hidden)`);
ok(vietnameseFrames >= vietnameseLessons * 12, `Vietnamese audio: the sequence is complete (${vietnameseFrames} frames)`);
for (const subject of SUBJECTS) {
  const audioFile = publicFile(CFG.markedCheckAudio(subject, "vi"));
  ok(existsSync(audioFile), `vi/${subject}: the marked-check instructions are spoken (${CFG.markedCheckAudio(subject, "vi")})`);
  const row = vietnameseReport?.frames?.[`vi/${subject}/instructions/marked-check`];
  ok(Boolean(row?.bytes), `vi/${subject}: the instruction clip appears in the Vietnamese audit`);
}
const viInstructions = CFG.markedCheckInstructions("maths", "vi");
ok(/Đây là bài kiểm tra có chấm điểm/.test(viInstructions), "Vietnamese audio: marked-check instructions are in Vietnamese");

// ── 3. The placement check and each subject's spoken instructions ───────────
ok(C.CHEMISTRY_PLACEMENT.length === 6, `placement: six questions (${C.CHEMISTRY_PLACEMENT.length})`);
for (const question of C.CHEMISTRY_PLACEMENT) {
  ok(question.options.length >= 2, `placement ${question.id}: has options`);
  ok(question.answer >= 0 && question.answer < question.options.length, `placement ${question.id}: the key is one of the options`);
  const file = publicFile(question.audio);
  ok(existsSync(file), `placement ${question.id}: the question is spoken (${question.audio})`);
}
const sampleCourse = ["atoms-elements", "electron-shells", "ionic-bonding", "moles-calcs"];
ok(C.placementStart(0, sampleCourse) === "atoms-elements", "placement: a low score starts at the course opening");
ok(C.placementStart(6, sampleCourse) === "moles-calcs", "placement: a high score moves the start forward");
ok(C.placementStart(6, ["atoms-elements"]) === null, "placement: a start outside the course is refused");

for (const subject of SUBJECTS) {
  const audioFile = publicFile(CFG.markedCheckAudio(subject));
  ok(existsSync(audioFile), `${subject}: the marked-check instructions are spoken (${CFG.markedCheckAudio(subject)})`);
  const spoken = CFG.markedCheckInstructions(subject);
  ok(spoken.includes(subject), `${subject}: its instructions name the subject`);
  ok(N.spokenText(spoken).length > 0, `${subject}: the instructions have spoken text`);
}

// ── 4. The player and the routes, in the source that ships them ─────────────
const player = readFileSync(join(ROOT, "components", "lesson-audio-player.tsx"), "utf8");
const subjectLesson = readFileSync(join(ROOT, "components", "subject-lesson.tsx"), "utf8");
const checkInstructions = readFileSync(join(ROOT, "components", "subject-check-instructions.tsx"), "utf8");
const startCard = readFileSync(join(ROOT, "components", "subject-start.tsx"), "utf8");
const conceptPage = readFileSync(join(ROOT, "app", "learn", "[subject]", "[concept]", "page.tsx"), "utf8");
const subjectPage = readFileSync(join(ROOT, "app", "learn", "[subject]", "page.tsx"), "utf8");
const sw = readFileSync(join(ROOT, "public", "sw.js"), "utf8");
const transcript = readFileSync(join(ROOT, "components", "audio-transcript.tsx"), "utf8");
const conceptPageSource = readFileSync(join(ROOT, "app", "concepts", "[concept]", "page.tsx"), "utf8");

for (const label of ["Play all", "Pause", "Back", "Next", "audio-progress", "audio-caption", "onError"]) {
  ok(player.includes(label), `player: offers ${label}`);
}
ok(!/autoPlay/.test(player), "player: audio starts only when the learner taps play");
ok(player.includes("SpeakButton"), "player: a missing file falls back to the text and device read-aloud");
ok(player.includes("did not load"), "player: a missing file says so instead of showing a broken player");
ok(subjectLesson.includes("audioFramesFor") && subjectLesson.includes("LessonAudioPlayer"), "the shared lesson component renders the shared player");
ok(subjectLesson.includes("AudioTranscript") && transcript.includes("audio-transcript") && conceptPageSource.includes("AudioTranscript"), "reading: the spoken-frame transcript is rendered visibly on the lesson pages");
ok(conceptPage.includes("flat={!authoredLesson || isAudioSubject(c.subject)}"), "reading: audio-subject /learn pages show the full authored reading without Next steps");
ok(subjectLesson.includes("markedCheckAudio") && subjectLesson.includes("markedCheckInstructions"), "the lesson speaks the marked-check instructions for its own subject");
ok(checkInstructions.includes("markedCheckAudio") && checkInstructions.includes("type AudioSubject"), "the practice view speaks the instructions for its subject");
ok(startCard.includes("AudioSubject") && startCard.includes("courseIds") && startCard.includes("startId"), "the entry card takes the subject and the course's start");
ok(startCard.includes("placementScore") && startCard.includes("placementStart"), "the chemistry placement check is wired");
ok(startCard.includes("Skip"), "the placement check can be skipped");
ok(startCard.includes("/curriculum"), "the entry card asks for a course before the first lesson");
ok(conceptPage.includes("SubjectLesson") && conceptPage.includes("isAudioSubject"), "the lesson route renders the audio lesson for every audio subject");
ok(conceptPage.includes("SubjectCheckInstructions"), "the practice view speaks the check instructions");
ok(subjectPage.includes("SubjectStart") && subjectPage.includes("isAudioSubject"), "each audio subject's route starts from the course");
const swPlain = sw.replace(/\\\//g, "/");
ok(swPlain.includes("/audio/(?:maths|chemistry|physics|biology|computing)/"), "offline: every subject's audio is cached by the service worker");
ok(sw.includes("OFFLINE_LESSON") && /maths\|chemistry\|physics\|biology\|computing/.test(sw), "offline: every audio subject's lesson page is served after the first visit");

// ── 5. Report the real size of every lesson ─────────────────────────────────
console.log("Audio-first lessons, per lesson:");
console.log("lesson                                     frames    MB");
for (const row of sizes) {
  console.log(`${`${row.subject}/${row.concept}`.padEnd(42)} ${String(row.frames).padStart(4)} ${(row.bytes / (1024 * 1024)).toFixed(2).padStart(7)}`);
}
const all = sizes.reduce((n, row) => n + row.bytes, 0);
console.log(`\n${sizes.length} lessons, ${totalFrames} frames, ${(all / (1024 * 1024)).toFixed(2)} MB, limit ${(CONFIG.maxLessonBytes / (1024 * 1024)).toFixed(2)} MB per lesson`);

console.log(`\nLesson audio: ${passed} passed, ${failures.length} failed`);
if (failures.length > 0) {
  for (const failure of failures.slice(0, 50)) console.error(`  ✗ ${failure}`);
  if (failures.length > 50) console.error(`  … and ${failures.length - 50} more`);
  process.exit(1);
}
console.log("✓ every frame in every audio subject has two sentences, a diagram and its own audio, in the build");
