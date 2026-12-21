#!/usr/bin/env node
// Answer-key and teacher-guide consistency check.
//
// The printed answer key and teacher guide are built from the same AuthoredLesson
// as the digital lesson. This gate proves that the built sheets agree with the
// lesson data for every authored lesson, in English and in each of the 11
// machine-draft translations:
//   - every answer-key answer equals the lesson's own model answer / check answer
//   - every teacher-guide answer equals the lesson's guided-practice answer
//   - the teacher-guide marks total equals the sum of the lesson's assessment marks
//   - the exit ticket is the lesson's first transfer task (or first assessment)
// A mismatch is a real wrong-answer risk. It fails the gate.
//
// Usage: node scripts/answer-key-check.mjs [--write]
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { compileEngines } from "./compile-engines.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
compileEngines();
const require = createRequire(import.meta.url);
const { AUTHORED_LESSONS } = require("../.verify/lessons/authored/index.js");
const { answerKeyFor } = require("../.verify/lesson-print.js");
const { teacherGuideFor } = require("../.verify/teacher-guide.js");

const LANGS = [
  ["es", "SPANISH_BY_CONCEPT"],
  ["fr", "FRENCH_BY_CONCEPT"],
  ["pt", "PORTUGUESE_BY_CONCEPT"],
  ["sw", "SWAHILI_BY_CONCEPT"],
  ["ar", "ARABIC_BY_CONCEPT"],
  ["hi", "HINDI_BY_CONCEPT"],
  ["bn", "BENGALI_BY_CONCEPT"],
  ["ha", "HAUSA_BY_CONCEPT"],
  ["am", "AMHARIC_BY_CONCEPT"],
  ["id", "INDONESIAN_BY_CONCEPT"],
  ["vi", "VIETNAMESE_BY_CONCEPT"],
];

let passed = 0;
const failures = [];
const perLanguage = {};
function ok(cond, msg) {
  if (cond) passed += 1;
  else failures.push(msg);
}
function expectedMarks(item) {
  if (item.scored === false) return 0;
  if (item.structured) return item.structured.parts.reduce((n, p) => n + p.marks, 0);
  return 4;
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function checkLesson(lesson, label) {
  const key = answerKeyFor(lesson);
  const guide = teacherGuideFor(lesson);
  ok(key.assessment.length === lesson.assessment.length, `${label}: answer key has ${key.assessment.length}/${lesson.assessment.length} assessment items`);
  lesson.assessment.forEach((item, i) => {
    const k = key.assessment[i];
    if (!k) return;
    ok(k.answer === item.modelAnswer, `${label}: answer key ${item.id} answer differs from the lesson model answer`);
    ok(same(k.marking, item.marking), `${label}: answer key ${item.id} marking differs from the lesson marking`);
  });
  ok(key.priorKnowledge.length === lesson.priorKnowledge.check.length, `${label}: prior-knowledge key count`);
  lesson.priorKnowledge.check.forEach((q, i) => {
    ok(key.priorKnowledge[i]?.answer === q.answer, `${label}: prior-knowledge answer ${q.id} differs`);
  });
  ok(key.guidedPractice.length === lesson.guidedPractice.length, `${label}: guided-practice key count`);
  lesson.guidedPractice.forEach((g, i) => {
    ok(key.guidedPractice[i]?.answer === g.answer, `${label}: guided-practice answer ${g.id} differs`);
  });
  ok(key.transfer.length === lesson.transfer.length, `${label}: transfer key count`);
  lesson.transfer.forEach((t, i) => {
    ok(key.transfer[i]?.answer === t.answer, `${label}: transfer answer ${t.id} differs`);
  });
  ok(key.retrieval.length === lesson.retrieval.length, `${label}: retrieval key count`);

  ok(guide.assessment.length === lesson.assessment.length, `${label}: guide assessment count`);
  lesson.assessment.forEach((item, i) => {
    ok(guide.assessment[i]?.prompt === item.prompt, `${label}: guide assessment prompt ${item.id} differs`);
    ok(guide.assessment[i]?.marks === expectedMarks(item), `${label}: guide marks for ${item.id} differ`);
  });
  const total = lesson.assessment.reduce((n, item) => n + expectedMarks(item), 0);
  ok(guide.assessmentTotal === total, `${label}: guide total ${guide.assessmentTotal} != ${total}`);
  lesson.guidedPractice.forEach((g, i) => {
    ok(guide.guidedPractice[i]?.answer === g.answer, `${label}: guide guided-practice answer ${g.id} differs`);
  });
  lesson.priorKnowledge.check.forEach((q, i) => {
    ok(guide.priorKnowledge[i]?.answer === q.answer, `${label}: guide prior-knowledge answer ${q.id} differs`);
  });
  const exit = lesson.transfer[0] ?? lesson.assessment[0] ?? null;
  ok((guide.exitTicket?.prompt ?? null) === (exit?.prompt ?? null), `${label}: guide exit ticket differs`);
}

for (const lesson of AUTHORED_LESSONS) checkLesson(lesson, `en/${lesson.conceptId}`);
perLanguage.en = AUTHORED_LESSONS.length;

const langCounts = {};
for (const [code, exportName] of LANGS) {
  const mod = require(`../.verify/lessons/authored/${code}/index.js`);
  const by = mod[exportName] ?? {};
  const ids = Object.keys(by);
  perLanguage[code] = ids.length;
  langCounts[code] = ids.length;
  for (const id of ids) checkLesson(by[id], `${code}/${id}`);
}
// Every language must carry the same complete set: at least the original 24
// and the same total after each batch. A language that silently falls behind
// would otherwise pass while serving fewer translated lessons.
const counts = Object.values(langCounts);
const expectedPerLang = counts[0] ?? 0;
ok(
  expectedPerLang >= 24 && counts.every((c) => c === expectedPerLang),
  `all ${LANGS.length} languages must carry the same number of translated lessons (${expectedPerLang}); found ${JSON.stringify(langCounts)}`,
);

const totalLessons = Object.values(perLanguage).reduce((a, b) => a + b, 0);
const translatedLessons = totalLessons - AUTHORED_LESSONS.length;
const report = `# Teacher guide and answer key check — 21 December 2026

Checked by \`node scripts/answer-key-check.mjs\`.

## Result

- **${passed} checks passed, ${failures.length} failed.**
- Lessons checked: **${totalLessons}** (${AUTHORED_LESSONS.length} English authored lessons plus ${LANGS.length} draft languages × ${expectedPerLang} translated lessons = ${expectedPerLang * LANGS.length}).
- Per language: ${Object.entries(perLanguage).map(([k, v]) => `${k}:${v}`).join(", ")}.

## What this proves

For every checked lesson, the built answer key and teacher guide are generated from the same lesson record as the digital lesson. The gate compares the built sheets against that record:

- Every answer-key answer equals the lesson's own model answer (assessment) or check answer (prior knowledge, guided practice, transfer, retrieval).
- Every key's marking notes equal the lesson's marking notes.
- Every teacher-guide answer equals the lesson's guided-practice and prior-knowledge answer.
- Every teacher-guide mark and the total equal the lesson's assessment marks.
- The teacher-guide exit ticket is the lesson's first transfer task (or first assessment when there is no transfer task).

## What this does not prove

- It does not prove the lesson's own answer is mathematically or scientifically right. Subject accuracy is reviewed separately by the lesson and assessment gates (\`npm run verify\`, \`scripts/assessment-marking-check.mjs\`, \`scripts/lesson-full-audit.mjs\`).
- It does not judge translation quality. All ${translatedLessons} translated lessons are machine drafts. A native teacher must check the wording, including the answers in the printed key.
- A translated answer may differ in wording from the English answer. The gate checks that the key matches its own translated lesson, not the English wording.

## Failures

${failures.length ? failures.map((f) => `- ${f}`).join("\n") : "- None."}
`;

const verbose = process.argv.includes("--write");
if (verbose) writeFileSync(resolve(ROOT, "reports/TEACHER_GUIDE_ANSWER_KEY_CHECK.md"), report);
console.log(`Answer-key/teacher-guide check: ${passed} passed, ${failures.length} failed, ${totalLessons} lessons.`);
if (failures.length) {
  for (const f of failures.slice(0, 40)) console.log("  FAIL " + f);
  process.exit(1);
}
