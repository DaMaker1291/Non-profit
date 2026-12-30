// Gate: translated print pages must not contain English body or label text.
//
// Scope: every language in PRINT_TRANSLATED_LANGUAGES, every authored lesson that
// has a translation in that language, and all three print pages (pupil worksheet,
// teacher guide, teacher answer key) plus the two localised sign-in gates.
// Translations are rendered from the real builders (esbuild bundle of
// print-pages/print-html) so component labels are judged too, not only data.
//
// A failure is either:
//   1. a visible segment that is identical to the English page and contains
//      English prose, outside the explicit allowlist of legitimate same-spelling
//      words, scientific terms, formulas, units and proper nouns; or
//   2. any phrase from the known English template phrase list in visible text.
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import esbuild from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const verifyDir = path.join(root, ".verify");
if (!existsSync(verifyDir)) mkdirSync(verifyDir);
const bundlePath = path.join(verifyDir, "print-english-bundle.cjs");

const entry = `
import { buildWorksheetHtml } from "./lib/print-html";
import { buildAnswerKeyHtml, buildTeacherGuideHtml, buildAuthRequiredHtml } from "./lib/print-pages";
import { worksheetFor } from "./lib/lesson-print";
import { resolvePrintLesson, PRINT_TRANSLATED_LANGUAGES, untranslatedLessonsFor } from "./lib/print-locale";
import { AUTHORED_LESSONS } from "./lib/lessons/authored";
import { lessonResourceSet } from "./lib/resource-set";
export {
  buildWorksheetHtml, buildAnswerKeyHtml, buildTeacherGuideHtml, buildAuthRequiredHtml,
  worksheetFor, resolvePrintLesson, PRINT_TRANSLATED_LANGUAGES, untranslatedLessonsFor,
  AUTHORED_LESSONS, lessonResourceSet,
};
`;

const built = await esbuild.build({
  stdin: { contents: entry, resolveDir: root, loader: "ts" },
  bundle: true,
  platform: "node",
  format: "cjs",
  jsx: "automatic",
  alias: { "@": root },
  loader: { ".ts": "ts", ".tsx": "tsx" },
  write: false,
  logLevel: "silent",
});
writeFileSync(bundlePath, built.outputFiles[0].contents);
const require = createRequire(import.meta.url);
const mod = require(bundlePath);

function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)));
}

function visibleText(html) {
  const body = html.includes("<body") ? html.slice(html.indexOf("<body")) : html;
  return decodeEntities(
    body
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, "\n"),
  );
}

function segments(html) {
  return visibleText(html)
    .split("\n")
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

// Legitimate strings that are identical in English and the target language, or
// that are formulas/units/scientific loanwords rather than English prose.
const ALLOWED_SAME_SPELLING = new Set([
  "Fractions", // French
  "Multiplication", // French
  "Glucose", // French, Vietnamese, Hausa (chemical name)
  "Stomata", // Indonesian, Hausa (scientific term)
  "Xylem", // Hausa (scientific term)
  "Diagram", // Indonesian
  "Video", // Swahili, Indonesian, Vietnamese
  "Tutorial", // Indonesian
  "Source", // French
  "Type", // French
  "Divide: 36 ÷ 6 = 6.", // Spanish imperative is the same spelling
  // Formulas, calculations, units and answer values (maths/symbol content).
  "H₂ + Cl₂ → 2HCl",
  "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O       1 mol : 5 mol : 3 mol : 4 mol",
  "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O 1 mol : 5 mol : 3 mol : 4 mol",
  "LCM(6, 8) = 24",
  "25.0 cm³ = 0.0250 dm³. n = 0.100 × 0.0250 = 0.00250 mol.",
  "HCF = 12; LCM = 72",
  "ΔH = −103 kJ/mol",
  "0.0100 mol",
  "0.050 mol",
  "250 cm³ = 0.250 dm³. c = n ÷ V = 0.0500 ÷ 0.250 = 0.200 mol/dm³.",
  "50.0 cm³ = 0.0500 dm³. n = c × V = 0.200 × 0.0500 = 0.0100 mol.",
  "HCF = 6; LCM = 90",
  // Formula/unit conversion with no English prose; the same symbols in every language.
  "1.5 m : 50 cm → 150 cm : 50 cm → 150 : 50 → 3 : 1",
  // French "parts" is the same spelling as English.
  "3 parts",
  "2 parts",
  // Pure formula/unit notation with no English prose; symbols and units are the same in every language.
  "V = lwh · 3 cm × 4 cm × 5 cm → V = 60 cm³",
  "1 cm³ = 1 mL · 1 L = 1,000 cm³ · 1 m³ = 1,000,000 cm³ = 1,000 L · 72,000 cm³ = 72 L",
  "Volume: V = πr²h = π × 2² × 10 = π × 4 × 10 = 40π cm³.",
]);

const KNOWN_ENGLISH_PHRASES = [
  "You will show this by:",
  "Marking guidance:",
  "Classroom condition:",
  "Probes:",
  "Hint given:",
  "Start with the hint:",
  "First move:",
  "Leave the remaining moves blank",
  "Keep the key subject term visible",
  "Print the pupil worksheet and this guide",
  "Have the board and exercise books ready",
  "Secure the step before the new idea",
  "Use the new idea without the hint",
  "Apply it independently",
  "Transfer it to an unfamiliar problem",
  "Use the prior check or exit ticket",
  "Ask the prior questions",
  "Use the explanation headings below",
  "Reveal one step at a time",
  "Pupils answer independently",
  "Use the exit prompt below",
  "Close the lesson",
  "see marking criteria",
  "on the printed grid",
  "plot and join:",
  "read from the learner's line",
  "Correct order:",
  "Go to the teacher console",
  "Sign in as a teacher",
  "Teacher guide",
  "Teacher answer key",
  "Pupil worksheet",
  "teacher guide",
  "teacher answer key",
  "printable worksheet",
  "Printable lessons",
];

const langs = [...mod.PRINT_TRANSLATED_LANGUAGES];
const allLessons = mod.AUTHORED_LESSONS;
const authGates = [
  ["guide", "en"],
  ["key", "en"],
  ...langs.flatMap((lang) => [["guide", lang], ["key", lang]]),
];
const authCache = new Map(authGates.map(([kind, lang]) => [`${lang}:${kind}`, mod.buildAuthRequiredHtml(kind, lang === "en" ? undefined : lang)]));

function renderPages(lang, resolved) {
  const { lesson, title, subjectName } = resolved;
  const subject = lesson.subject;
  const concept = lesson.conceptId;
  const isTranslated = resolved.translated && resolved.language !== "en";
  const worksheet = mod.buildWorksheetHtml({
    sheet: mod.worksheetFor(lesson, title),
    subject,
    concept,
    title,
    lang: resolved.language,
    dir: resolved.dir,
    labels: resolved.labels,
    subjectName: resolved.translated ? subjectName : undefined,
  });
  if (!isTranslated) return { worksheet, guide: "", key: "" };
  return {
    worksheet,
    guide: mod.buildTeacherGuideHtml({
      lesson,
      title,
      subject,
      concept,
      context: "shared-devices",
      lang: resolved.language,
      dir: resolved.dir,
      labels: resolved.guideLabels,
      subjectName,
    }),
    key: mod.buildAnswerKeyHtml({
      lesson,
      title,
      subject,
      concept,
      lang: resolved.language,
      dir: resolved.dir,
      labels: resolved.answerKeyLabels,
    }),
  };
}

const failures = [];
const seenFailure = new Set();
const allowedByConcept = new Map();
function allowedFor(concept, resolved) {
  const key = `${concept}`;
  if (!allowedByConcept.has(key)) {
    const set = mod.lessonResourceSet(concept);
    const proper = new Set(["OpenMind"]);
    if (set) {
      for (const r of set.resources) {
        for (const value of [r.title, r.publisher, r.url]) if (value) proper.add(value.replace(/\s+/g, " ").trim());
      }
    }
    allowedByConcept.set(key, proper);
  }
  const set = allowedByConcept.get(key);
  const local = new Set(set);
  for (const title of [resolved.title, mod.resolvePrintLesson(concept, "en").title, resolved.subjectName]) {
    if (title) local.add(title.replace(/\s+/g, " ").trim());
  }
  return local;
}

let pagesScanned = 0;
let segmentsChecked = 0;
let translatedLessonPairs = 0;
const languageCounts = {};

// English reference segments, per page and concept.
const englishCache = new Map();
function englishSentences(concept, kind) {
  const key = `${kind}:${concept}`;
  if (!englishCache.has(key)) {
    const resolved = mod.resolvePrintLesson(concept, "en");
    const pages = renderPages("en", resolved);
    const all = new Set(segments(pages[kind]));
    const sentences = new Set();
    for (const seg of all) {
      for (const part of seg.split(/(?<=[.!?])\s+/)) {
        const s = part.trim();
        const words = (s.match(/[A-Za-z]{2,}/g) ?? []);
        if (s.length >= 18 && words.length >= 3) sentences.add(s);
      }
    }
    englishCache.set(key, { all, sentences });
  }
  return englishCache.get(key);
}

function checkPage(lang, kind, concept, html, resolved) {
  pagesScanned++;
  const text = visibleText(html);
  const segs = segments(html);
  segmentsChecked += segs.length;
  const en = englishSentences(concept, kind);
  const allowed = allowedFor(concept, resolved);
  const leaks = [];
  for (const s of segs) {
    if (!en.all.has(s)) continue;
    if (s.length < 3 || !/[A-Za-z]{3}/.test(s)) continue;
    if (ALLOWED_SAME_SPELLING.has(s) || allowed.has(s)) continue;
    const numbered = /^\d+\.\s+(.+)$/.exec(s);
    if (numbered && ALLOWED_SAME_SPELLING.has(numbered[1])) continue;
    leaks.push(s);
  }
  // Catch an English sentence embedded in a longer translated segment (for
  // example untranslated context notes joined to a translated note).
  const flat = text.replace(/\s+/g, " ");
  for (const s of en.sentences) {
    if (ALLOWED_SAME_SPELLING.has(s) || allowed.has(s)) continue;
    if (flat.includes(s.replace(/\s+/g, " "))) leaks.push(`embedded English sentence: ${s}`);
  }
  for (const phrase of KNOWN_ENGLISH_PHRASES) {
    if (text.includes(phrase)) leaks.push(`known phrase: ${phrase}`);
  }
  if (leaks.length > 0) {
    const tag = `${lang}/${concept}/${kind}`;
    for (const leak of leaks) {
      const dedupe = `${lang}/${concept}/${kind}:${leak}`;
      if (seenFailure.has(dedupe)) continue;
      seenFailure.add(dedupe);
      failures.push(`${tag}: ${leak.slice(0, 180)}`);
    }
  }
}

for (const lang of langs) {
  const translated = allLessons.filter((lesson) => {
    const r = mod.resolvePrintLesson(lesson.conceptId, lang);
    return r.translated && r.language === lang;
  });
  languageCounts[lang] = translated.length;
  translatedLessonPairs += translated.length;
  if (translated.length === 0) failures.push(`${lang}: no translated lessons resolved`);
  for (const lesson of translated) {
    const resolved = mod.resolvePrintLesson(lesson.conceptId, lang);
    const pages = renderPages(lang, resolved);
    for (const kind of ["worksheet", "guide", "key"]) {
      checkPage(lang, kind, lesson.conceptId, pages[kind], resolved);
    }
  }
}

// The sign-in gates are print pages too: one English reference, one per language.
for (const [kind, lang] of authGates) {
  const html = authCache.get(`${lang}:${kind}`);
  pagesScanned++;
  const segs = segments(html);
  segmentsChecked += segs.length;
  const text = visibleText(html);
  if (lang === "en") continue;
  const en = segments(authCache.get(`en:${kind}`));
  const leaks = [];
  for (const s of segs) {
    if (en.includes(s) && s.length >= 3 && /[A-Za-z]{3}/.test(s) && s !== "OpenMind" && !ALLOWED_SAME_SPELLING.has(s)) leaks.push(s);
  }
  for (const phrase of KNOWN_ENGLISH_PHRASES) {
    if (text.includes(phrase)) leaks.push(`known phrase: ${phrase}`);
  }
  for (const leak of leaks) failures.push(`${lang}/auth-${kind}: ${leak.slice(0, 180)}`);
}

const untranslated = langs.map((lang) => `${lang}=${mod.untranslatedLessonsFor(lang).length}`).join(" ");
console.log(
  `print-english-check: ${langs.length} languages, ${translatedLessonPairs} translated lesson pairs ` +
    `(${Object.entries(languageCounts).map(([k, v]) => `${k}:${v}`).join(" ")}), ` +
    `${pagesScanned} print pages scanned, ${segmentsChecked} visible segments checked, ` +
    `${failures.length} English leak(s).`,
);
if (failures.length > 0) {
  console.error("English text found on translated print pages:");
  for (const f of failures.slice(0, 80)) console.error("  " + f);
  if (failures.length > 80) console.error(`  ... and ${failures.length - 80} more`);
  process.exit(1);
}
console.log(`untranslated fallback lessons (English by design, outside this gate): ${untranslated}`);
console.log("PASS: no unchanged English body or label strings on translated print pages.");
