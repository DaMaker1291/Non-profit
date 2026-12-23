#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE HONEST CATALOGUE, CHECKED AGAINST THE REAL CODE AND FILES.
//
// /catalogue tells the public what OpenMind has and what it has not proved.
// This gate pins the facts behind that page:
//   · every one of the 136 concepts appears once, grouped in the printed order,
//     with its real subject count;
//   · a full lesson has authored text, a drawn figure, piper audio and at least
//     three marked checks; every page currently passes, and a shortfall would
//     be named, never padded; equations-stoich's third check (a3, 32 g methane
//     → 88 g) is asserted against the English lesson;
//   · every piper audio frame the catalogue counts exists in public/ and is not
//     empty;
//   · all 92 exam mappings are listed, and only the two with a recorded source
//     say anything other than "not sourced"; no mapping claims a reviewer;
//   · English is 136 lessons and the 11 translated sets are 33 machine drafts
//     each, with no named reviewer, each with terms listed for confirmation;
//   · the four plain "what is not proven" sentences, the "what this is for"
//     line and the free link exist, and no translation is called ready or
//     verified by a native speaker.
//
// Run: node scripts/catalogue-check.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

const require = createRequire(import.meta.url);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
compileEngines();

const catalogue = require("../.verify/catalogue.js");
const { CONCEPTS } = require("../.verify/genome.js");
const A = require("../.verify/lessons/authored/index.js");
const P = require("../.verify/lesson-plans.js");
const F = require("../.verify/lesson-audio-frames.js");
const AS = require("../.verify/lesson-assessment.js");
const { SPECIFICATIONS } = require("../.verify/specifications.js");
const { CONCEPT_MAPPINGS } = require("../.verify/curricula/mappings.js");
const CFG = require("../.verify/lesson-audio-config.js");

let passed = 0;
const failures = [];
function ok(condition, label) {
  if (condition) { passed += 1; console.log(`  ✓ ${label}`); }
  else { failures.push(label); console.error(`  ✗ ${label}`); }
}
const text = (path) => readFileSync(join(ROOT, path), "utf8");
const withoutComments = (source) => source
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/^\s*\/\/.*$/gm, "");

const T = catalogue.CATALOGUE_LESSON_TOTALS;
const SUBJECTS = catalogue.CATALOGUE_SUBJECTS;
const ROWS = SUBJECTS.flatMap((subject) => subject.lessons);
const MAPPINGS = catalogue.CATALOGUE_MAPPINGS;
const LANGUAGES = catalogue.CATALOGUE_LANGUAGES;

// ── 1. The lesson pages ──────────────────────────────────────────────────────
console.log("\n▸ Lesson pages: 136 concepts, grouped honestly");
{
  ok(T.pages === 136 && CONCEPTS.length === 136, `136 lesson pages match the genome (got ${T.pages}/${CONCEPTS.length})`);
  ok(SUBJECTS.map((subject) => subject.id).join(",") === "maths,chemistry,physics,biology,computing",
    "subjects are printed in the requested order: maths, chemistry, physics, biology, computing");
  const genomeCounts = new Map();
  for (const concept of CONCEPTS) genomeCounts.set(concept.subject, (genomeCounts.get(concept.subject) ?? 0) + 1);
  ok(SUBJECTS.every((subject) => subject.count === genomeCounts.get(subject.id) && subject.lessons.length === subject.count),
    `subject counts are real: ${SUBJECTS.map((s) => `${s.label} ${s.count}`).join(", ")}`);
  const expectedCounts = { maths: 68, chemistry: 16, physics: 18, biology: 16, computing: 18 };
  ok(SUBJECTS.every((subject) => subject.count === expectedCounts[subject.id]),
    "subject counts are 68, 16, 18, 16, 18");

  const ids = ROWS.map((row) => row.conceptId);
  ok(new Set(ids).size === 136 && ids.every((id) => CONCEPTS.some((concept) => concept.id === id)),
    "every concept appears exactly once in the catalogue");
  ok(ROWS.every((row) => row.href === `/concepts/${row.conceptId}`), "every row links to its public lesson page");
  ok(T.full + T.incomplete + T.coverage === T.pages, "full + not full + coverage pages add up to the total");
  ok(T.full === 136 && T.incomplete === 0 && T.coverage === 0,
    `counts are 136 full, 0 not full, 0 coverage pages (got ${T.full}/${T.incomplete}/${T.coverage})`);
  ok(T.lessonsWithThreeOrMoreChecks === 136, "136 pages have at least three marked checks");
  ok(T.lessonsWithServerMarked === 136, "every page has at least one server-marked item");

  const incomplete = ROWS.filter((row) => row.kind === "incomplete");
  ok(incomplete.length === 0, "no page falls short of the full-lesson test");
  ok(ROWS.filter((row) => row.kind === "full").every((row) =>
    row.hasAuthoredText && row.hasDrawnFigure && row.hasPiperAudio && row.checks >= 3),
  "every full lesson passes the four-part test (text, figure, piper audio, three checks)");
  ok(ROWS.filter((row) => row.kind === "full").every((row) =>
    catalogue.lessonStatement(row).startsWith("Full lesson: authored text, drawn figure, piper audio,")),
  "every full row states text, drawn figure, piper audio and its check count");

  const equations = ROWS.find((row) => row.conceptId === "equations-stoich");
  const equationsLesson = A.AUTHORED_BY_CONCEPT["equations-stoich"];
  const a3 = equationsLesson?.assessment.find((item) => item.id === "a3");
  ok(equations?.kind === "full" && equations.checks === 3 && equations.serverMarkedChecks === 2,
    "Chemical equations is a full lesson with 3 marked checks, 2 marked by the server");
  ok(Boolean(a3) && a3.kind === "short-answer" && AS.isGradable(a3) && a3.check?.accepted.includes("88 g") &&
    a3.check?.accepted.includes(a3.modelAnswer),
  "equations-stoich a3 is a server-marked short answer that accepts 88 g and its own model answer");
  ok(Boolean(a3) && /32 g of methane/.test(a3.prompt) && /relative formula mass/.test(a3.prompt) &&
    /88 g/.test(a3.modelAnswer) && /CH₄ \+ 2O₂ → CO₂ \+ 2H₂O/.test(a3.modelAnswer),
  "equations-stoich a3 asks about 32 g of methane and uses the lesson's balanced equation");

  const checks = A.AUTHORED_LESSONS.reduce((sum, lesson) => sum + lesson.assessment.length, 0);
  const serverMarked = A.AUTHORED_LESSONS.reduce(
    (sum, lesson) => sum + lesson.assessment.filter((item) => AS.isGradable(item)).length, 0);
  ok(checks === 605 && serverMarked === 301 && T.checks === checks && T.serverMarkedChecks === serverMarked,
    `marked checks add up from the real lessons: ${checks} total, ${serverMarked} server-marked (got ${T.checks}/${T.serverMarkedChecks})`);
  ok(T.selfCheckedChecks === 304 && T.selfCheckedChecks + T.serverMarkedChecks === T.checks,
    "the other 304 marked checks are written answers checked against criteria");
  ok(T.figureInPlan === 129 && T.figureInLesson === 28 && T.figureInFrames === 136 && T.lessonsWithFigure === 136,
    `figure counts are real and overlap: plan ${T.figureInPlan}, lesson block ${T.figureInLesson}, frame ${T.figureInFrames}, pages with a figure ${T.lessonsWithFigure}`);
  ok(A.AUTHORED_LESSONS.length === 136 && CONCEPTS.every((concept) => Boolean(A.authoredLessonFor(concept.id))),
    "all 136 concepts have a public authored lesson");
}

// ── 2. Piper audio files exist ───────────────────────────────────────────────
console.log("\n▸ Piper audio: every counted clip exists in public/");
{
  ok(CFG.LESSON_AUDIO_CONFIG.engine === "piper", `the configured audio engine is piper (got ${CFG.LESSON_AUDIO_CONFIG.engine})`);
  let clips = 0;
  let missing = 0;
  let empty = 0;
  let lessonsWithoutFrames = 0;
  for (const concept of CONCEPTS) {
    const lesson = A.authoredLessonFor(concept.id);
    const plan = P.planFor(concept.id);
    const frames = lesson ? F.audioFramesFor(lesson, plan?.figure ?? null, "en") : [];
    if (frames.length === 0) lessonsWithoutFrames += 1;
    for (const frame of frames) {
      clips += 1;
      const file = join(ROOT, "public", frame.audio.replace(/^\//, ""));
      if (!existsSync(file)) { missing += 1; continue; }
      if (statSync(file).size === 0) empty += 1;
    }
  }
  ok(lessonsWithoutFrames === 0, "every lesson has at least one spoken frame");
  ok(missing === 0 && empty === 0, `all ${clips} frame audio files exist and are non-empty (missing ${missing}, empty ${empty})`);
  ok(clips === T.audioClips && T.audioClips === 2962,
    `the catalogue counts the real piper clips (${T.audioClips}, measured ${clips})`);
}

// ── 3. Exam mappings and their real sources ──────────────────────────────────
console.log("\n▸ Exam mappings: 2 sourced, 90 not sourced, none reviewed");
{
  ok(MAPPINGS.total === 92 && SPECIFICATIONS.length === 92 && MAPPINGS.all.length === 92,
    `all 92 exam mappings are listed (got ${MAPPINGS.total})`);
  ok(MAPPINGS.sourced.length === 2 && MAPPINGS.notSourced.length === 90,
    `2 are sourced and 90 say "not sourced" (got ${MAPPINGS.sourced.length}/${MAPPINGS.notSourced.length})`);
  ok(MAPPINGS.all.every((row) => SPECIFICATIONS.some((spec) => spec.id === row.specId)) &&
    new Set(MAPPINGS.all.map((row) => row.specId)).size === 92,
  "each specification appears exactly once");
  ok(MAPPINGS.sourced.map((row) => row.specId).sort().join(",") === "in-cbse,uk-gcse",
    "the two sourced mappings are GCSE (AQA) and CBSE");
  ok(MAPPINGS.sourced.every((row) =>
    row.source &&
    row.source.title.trim() && row.source.publisher.trim() && row.source.published.trim() &&
    /^https:\/\//.test(row.source.url) && row.source.note.trim().length > 20),
  "each sourced mapping carries a title, publisher, date, https link and note");
  ok(MAPPINGS.sourced.every((row) => {
    const real = CONCEPT_MAPPINGS.find((mapping) => mapping.specId === row.specId);
    return real && real.source.title === row.source.title && real.source.publisher === row.source.publisher &&
      real.source.published === row.source.published && real.source.url === row.source.url;
  }), "each printed source is the one recorded in lib/curricula/mappings.ts");
  ok(MAPPINGS.sourced.find((row) => row.specId === "uk-gcse")?.conceptsMapped === 57 &&
    MAPPINGS.sourced.find((row) => row.specId === "in-cbse")?.conceptsMapped === 21,
  "the mapped concept counts are real: 57 for GCSE, 21 for CBSE");
  ok(MAPPINGS.notSourced.every((row) => row.source === null && row.subject === null && !row.sourced),
    "no not-sourced mapping invents a source or subject");
  ok(MAPPINGS.all.every((row) => row.sourced === Boolean(CONCEPT_MAPPINGS.find((mapping) => mapping.specId === row.specId))),
    "sourced/not sourced follows the recorded mappings exactly");
  ok(MAPPINGS.reviewed === 0 && CONCEPT_MAPPINGS.every((mapping) => mapping.reviewer === null && mapping.reviewedAt === null),
    "no mapping has been reviewed by a person (0)");
}

// ── 4. Languages: English + 11 machine drafts ────────────────────────────────
console.log("\n▸ Languages: English reference set + 11 machine drafts awaiting review");
{
  const expectedOrder = ["en", "sw", "fr", "pt", "es", "ar", "hi", "bn", "ha", "am", "id", "vi"];
  ok(LANGUAGES.map((language) => language.code).join(",") === expectedOrder.join(","),
    "languages are printed as English, Swahili, French, Portuguese, Spanish, Arabic, Hindi, Bengali, Hausa, Amharic, Indonesian, Vietnamese");
  const english = LANGUAGES.find((language) => language.code === "en");
  ok(Boolean(english) && english.isEnglish && english.lessonCount === 136 && english.namedReviewers === 0,
    "English is the 136-lesson reference set with no named reviewer");
  const drafts = LANGUAGES.filter((language) => !language.isEnglish);
  ok(drafts.length === 11 && drafts.every((language) => language.lessonCount === 33),
    "11 translated languages, 33 draft lessons each");
  ok(drafts.every((language) => language.allDeclaredDraft && language.allMachine),
    "every translated lesson is declared a draft and its translation record is machine");
  ok(drafts.every((language) => language.namedReviewers === 0) && catalogue.CATALOGUE_LANGUAGE_TOTALS.namedReviewers === 0,
    "no translated set names a reviewer");
  ok(catalogue.CATALOGUE_LANGUAGE_TOTALS.allDraft === true && catalogue.CATALOGUE_LANGUAGE_TOTALS.translatedCount === 11,
    "the summary counts 11 machine-draft sets");

  let termTotal = 0;
  ok(drafts.every((language) => {
    termTotal += language.terms.length;
    const report = join(ROOT, language.report);
    return language.terms.length > 0 &&
      language.terms.every((term) => term.trim().length > 0 && !/[`*]/.test(term)) &&
      language.basis.trim().length > 0 && existsSync(report);
  }), `every language lists terms for confirmation from a real report (${termTotal} terms in total)`);
  ok(termTotal === 274, `the term lists hold the real extracted items (${termTotal})`);

  const sets = {
    sw: require("../.verify/lessons/authored/sw/index.js").SWAHILI_LESSONS,
    fr: require("../.verify/lessons/authored/fr/index.js").FRENCH_LESSONS,
    pt: require("../.verify/lessons/authored/pt/index.js").PORTUGUESE_LESSONS,
    es: require("../.verify/lessons/authored/es/index.js").SPANISH_LESSONS,
    ar: require("../.verify/lessons/authored/ar/index.js").ARABIC_LESSONS,
    hi: require("../.verify/lessons/authored/hi/index.js").HINDI_LESSONS,
    bn: require("../.verify/lessons/authored/bn/index.js").BENGALI_LESSONS,
    ha: require("../.verify/lessons/authored/ha/index.js").HAUSA_LESSONS,
    am: require("../.verify/lessons/authored/am/index.js").AMHARIC_LESSONS,
    id: require("../.verify/lessons/authored/id/index.js").INDONESIAN_LESSONS,
    vi: require("../.verify/lessons/authored/vi/index.js").VIETNAMESE_LESSONS,
  };
  ok(drafts.every((language) => {
    const set = sets[language.code];
    return set && set.length === language.lessonCount &&
      set.some((lesson) => lesson.conceptId === "place-value") &&
      language.sampleHref === `/concepts/place-value?lang=${language.code}`;
  }), "each draft's sample link opens a real draft lesson in that language");
  ok(drafts.every((language) => sets[language.code].every((lesson) =>
    lesson.declaredStatus === "draft" &&
    lesson.translations.some((record) => record.language === language.code && record.status === "machine" && !record.reviewer))),
  "the raw lesson records confirm draft + machine and no reviewer");
}

// ── 5. The page and its doors are true ───────────────────────────────────────
console.log("\n▸ The public page and the links to it");
{
  const pageRaw = text("app/catalogue/page.tsx");
  const page = withoutComments(pageRaw);
  ok(!/["']use client["']/.test(pageRaw) && !page.includes("@/lib/client"), "the catalogue is a server page with no client bundle");
  ok(page.includes('from "@/lib/catalogue"') &&
    page.includes("CATALOGUE_SUBJECTS") && page.includes("CATALOGUE_MAPPINGS") &&
    page.includes("CATALOGUE_LANGUAGES") && page.includes("CATALOGUE_LESSON_TOTALS"),
  "the page reads its counts from lib/catalogue.ts");
  ok(page.includes("What is not proven") &&
    page.includes("No teacher has reviewed the lessons.") &&
    page.includes("No learner trial has been run.") &&
    page.includes("No human has listened to the audio.") &&
    page.includes("No learning gain is claimed until one teacher and one class are tested before and after."),
  "the four plain not-proven sentences are on the page");
  ok(page.includes("What this is for."), "the short 'what this is for' line is on the page");
  ok(/className="btn"[\s\S]{0,80}href="\/concepts"/.test(page) || /href="\/concepts"[\s\S]{0,80}className="btn"/.test(page),
    "the free lessons link is on the page");
  ok(!/\bimg\b|<svg|<canvas/.test(page), "the page uses no images or drawn figures (so no image alt text is missing)");
  const languageSection = page.slice(page.indexOf('id="languages"'));
  ok(languageSection.length > 0 && !/\bready\b/i.test(languageSection) && !/verified by a native/i.test(page),
    "no translation is called ready or verified by a native speaker");
  ok(page.includes("<details") && page.includes("Terms still marked for confirmation"), "term lists use native keyboard-accessible disclosures");
  ok(/Machine draft, awaiting review by a native \{language\.name\}-speaking teacher\./.test(page),
    "each translated language is labelled a machine draft awaiting a native-speaking teacher");

  const landing = withoutComments(text("components/landing.tsx"));
  // The label is localised through the dictionary (t("home.catalogueLink")), so
  // the English wording lives in the English dictionary, not in landing.tsx.
  const enDict = text("lib/i18n-dicts/en.ts");
  ok(landing.includes('href="/catalogue"') && landing.includes('t("home.catalogueLink")') && /"home\.catalogueLink":\s*"Honest catalogue/.test(enDict),
    "the home page links to /catalogue with the honest catalogue label");
  const pageFlat = page.replace(/\s+/g, " ");
  ok(pageFlat.includes('href="/class-test"') && pageFlat.includes("Class test pack") &&
    pageFlat.includes("The test is ready and not yet run anywhere.") && pageFlat.includes("No learning gain is claimed."),
  "the catalogue links to the class test pack and says it is ready and not yet run anywhere");
  const teachers = withoutComments(text("app/for-teachers/page.tsx"));
  ok(teachers.includes('href="/catalogue"'), "the teacher page links to /catalogue");
  ok(!teachers.includes("Lessons and audio are English only") && teachers.includes("machine-draft lessons awaiting a"),
    "the teacher page no longer says lessons and audio are English only");
  ok(teachers.includes('href="/class-test"') && teachers.includes("Class test pack") &&
    teachers.includes("ready and not yet run anywhere"),
  "the teacher page links to the class test pack and says it is ready and not yet run anywhere");
}

console.log(`\n${passed} passed, ${failures.length} failed.`);
if (failures.length) process.exitCode = 1;
