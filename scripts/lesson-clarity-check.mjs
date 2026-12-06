#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE CLARITY GATE — mechanical defects in authored teaching prose.
//
// This is NOT a claim that a lesson makes sense. Only a reader can decide that,
// and no lesson here has had an educator review. What this gate can do is stop
// the defects that are visible without judgement: a placeholder left in, a word
// typed twice, a sentence that has stopped being a sentence, a paragraph that
// became a wall. Those are the failures a learner experiences as "the text does
// not make sense", and they should fail a build rather than wait for a reader.
//
// It deliberately does NOT flag mathematical repetition ("five minus minus
// three") or a long formula: those are correct notation, and a gate that
// rewrites them is worse than no gate.
// ─────────────────────────────────────────────────────────────────────────────
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

compileEngines();
const require = createRequire(import.meta.url);
const { AUTHORED_LESSONS } = require("../.verify/lessons/authored/index.js");
const { CONCEPTS } = require("../.verify/genome.js");
const { planFor } = require("../.verify/lesson-plans.js");

let passed = 0;
let failed = 0;
const failures = [];
const fail = (lesson, where, message) => {
  failed += 1;
  const id = typeof lesson === "string" ? lesson : lesson.conceptId;
  failures.push(`${id} ${where}: ${message}`);
};
const ok = (condition, label) => {
  if (condition) {
    passed += 1;
    console.log(`  ✓ ${label}`);
  } else {
    failed += 1;
    console.log(`  ✗ ${label}`);
  }
};

const PLACEHOLDER = /\b(TODO|FIXME|lorem ipsum|\[insert|\{\{|\}\})\b/i;
const DUPLICATE = /\b([A-Za-z]{3,})\s+\1\b/gi;
const ALLOWED_REPEAT = new Set(["minus", "plus", "times", "that", "had"]);
const FRAGMENT = /^(This|That|It) is( not)?( why)?\.$/i;
// A DECIMAL POINT IS NOT A SENTENCE END. The supplement builder once split
// `3.25` into `3.` + `25.`, and the division lesson printed "the decimal 3. 25".
// `3. 25` is a broken decimal; `10. 12 × 10⁵` is a sentence ending in 10
// followed by the next sentence, and must not be reported as one.
const BROKEN_DECIMAL = /\d\.\s+\d{1,3}(?![\d₂A-Za-z])(?!\s*[×xX+*=])/;
const PLAN_PLACEHOLDER = /\b(TODO|FIXME|lorem ipsum|\[insert|\{\{|\}\})\b/i;

function proseFields(lesson) {
  const fields = [];
  const add = (where, text) => {
    if (typeof text === "string" && text.trim()) fields.push([where, text.trim()]);
  };
  add("hook", lesson.introduction?.hook);
  add("why", lesson.introduction?.why);
  lesson.explanation?.forEach((section, i) => {
    add(`explanation[${i}].heading`, section.heading);
    section.paragraphs?.forEach((paragraph, j) => add(`explanation[${i}].p[${j}]`, paragraph));
  });
  lesson.representations?.forEach((block, i) => {
    add(`representation[${i}].body`, block.body);
    add(`representation[${i}].caption`, block.caption);
  });
  lesson.workedExamples?.forEach((example, i) => {
    add(`example[${i}].prompt`, example.prompt);
    example.steps?.forEach((step, j) => {
      add(`example[${i}].step[${j}].move`, step.move);
      add(`example[${i}].step[${j}].why`, step.why);
    });
    add(`example[${i}].answer`, example.answer);
  });
  lesson.misconceptions?.forEach((item, i) => {
    add(`misconception[${i}].belief`, item.belief);
    add(`misconception[${i}].whyItFails`, item.whyItFails);
    add(`misconception[${i}].correction`, item.correction);
    add(`misconception[${i}].contrast.wrong`, item.contrast?.wrong);
    add(`misconception[${i}].contrast.right`, item.contrast?.right);
  });
  lesson.guidedPractice?.forEach((item, i) => {
    add(`guided[${i}].prompt`, item.prompt);
    add(`guided[${i}].hint`, item.hint);
    add(`guided[${i}].feedback.correct`, item.feedback?.correct);
    add(`guided[${i}].feedback.incorrect`, item.feedback?.incorrect);
  });
  lesson.summary?.forEach((line, i) => add(`summary[${i}]`, line));
  return fields;
}

console.log("\nLesson clarity");
console.log("─".repeat(64));

let longSentences = 0;
let duplicatedWords = 0;
let fragments = 0;
let placeholders = 0;
let longParagraphs = 0;

for (const lesson of AUTHORED_LESSONS) {
  for (const [where, text] of proseFields(lesson)) {
    if (PLACEHOLDER.test(text)) {
      placeholders += 1;
      fail(lesson, where, "placeholder text");
    }
    for (const match of text.matchAll(DUPLICATE)) {
      if (!ALLOWED_REPEAT.has(match[1].toLowerCase())) {
        duplicatedWords += 1;
        fail(lesson, where, `repeated word "${match[0]}"`);
      }
    }
    if (text.split(/\s+/).length > 180) {
      longParagraphs += 1;
      fail(lesson, where, `${text.split(/\s+/).length} words in one block`);
    }
    const sentences = text.split(/(?<=[.!?])\s+(?=[A-Z0-9“"(])/);
    for (const sentence of sentences) {
      const trimmed = sentence.trim();
      const words = trimmed.split(/\s+/).filter(Boolean).length;
      if (words > 65) {
        longSentences += 1;
        fail(lesson, where, `${words}-word sentence: "${trimmed.slice(0, 100)}…"`);
      }
      if (FRAGMENT.test(trimmed)) {
        fragments += 1;
        fail(lesson, where, `fragment "${trimmed}"`);
      }
    }
  }

  if (!lesson.representations?.some((block) => block.notation && block.notation.trim())) {
    fail(lesson, "representations", "no non-prose representation (notation)");
  }
  if (!lesson.workedExamples?.some((example) => example.steps?.length >= 2)) {
    fail(lesson, "workedExamples", "no worked example with at least two moves");
  }
  if (!lesson.summary || lesson.summary.length < 2) {
    fail(lesson, "summary", "fewer than two summary lines");
  }
}

ok(placeholders === 0, "no placeholder text survives into a lesson");
ok(duplicatedWords === 0, "no accidental repeated word (mathematical repetition allowed)");
ok(longSentences === 0, "no sentence over 65 words");
ok(fragments === 0, "no one-line 'This is why.' fragment");
ok(longParagraphs === 0, "no prose block over 180 words");
ok(
  AUTHORED_LESSONS.every((lesson) =>
    lesson.representations?.some((block) => block.notation && block.notation.trim()),
  ),
  "every lesson carries a non-prose representation",
);
ok(
  AUTHORED_LESSONS.every((lesson) =>
    lesson.workedExamples?.some((example) => example.steps?.length >= 2),
  ),
  "every lesson walks at least one example through two moves",
);
ok(
  AUTHORED_LESSONS.every((lesson) => lesson.summary && lesson.summary.length >= 2),
  "every lesson ends with at least two summary lines",
);

// ── THE 136 PLAN LESSONS, AUDITED AS PROSE ─────────────────────────────────
// The authored lessons above are the full lessons. The concept plans are the
// route most learners actually meet, and their sentences were previously checked
// only by the plan-length gate. This pass reads every plan field a learner sees:
// objective, intuition, idea paragraphs, traps and the "used next" line. It is
// deliberately limited to defects that are defects without judgement: a broken
// decimal, a repeated word, a runaway sentence. A sentence that is merely dull
// is not a clarity failure, and calling it one would train the gate to lie.
const planTexts = [];
let planBrokenDecimals = 0;
let planRepeats = 0;
let planLong = 0;
let planPlaceholders = 0;
for (const concept of CONCEPTS) {
  const plan = planFor(concept.id);
  if (!plan) {
    fail(concept.id, "plan", "no plan to read");
    continue;
  }
  const add = (where, text) => {
    if (typeof text !== "string" || !text.trim()) return;
    planTexts.push([concept.id, where, text.trim()]);
  };
  add("objective", plan.objective);
  add("intuition", plan.intuition);
  plan.idea.forEach((paragraph, i) => add(`idea[${i}]`, paragraph));
  plan.sections?.forEach((section, i) => {
    add(`section[${i}].heading`, section.heading);
    section.body?.forEach((paragraph, j) => add(`section[${i}].body[${j}]`, paragraph));
    section.steps?.forEach((step, j) => add(`section[${i}].step[${j}]`, step));
    add(`section[${i}].formula`, section.formula);
    add(`section[${i}].table.caption`, section.table?.caption);
    section.table?.columns?.forEach((column, j) => add(`section[${i}].table.column[${j}]`, column));
    section.table?.rows?.forEach((row, j) => row.forEach((cell, k) => add(`section[${i}].table.row[${j}].cell[${k}]`, cell)));
  });
  // The video card prints a title and a summary; the summary is the fallback
  // teaching when the video cannot be watched, so it is prose a learner reads.
  if (plan.video) {
    add("video.title", plan.video.title);
    add("video.summary", plan.video.summary);
  }
  if (plan.figure) {
    // THE CAPTION IS THE TEACHING, not a label: the SVG is aria-hidden, so this
    // is the sentence a screen reader hears and the only reading in print. It
    // belongs in the same clarity sweep as the prose around it.
    add("figure.caption", plan.figure.caption);
  }
  plan.terms?.forEach((term, i) => {
    add(`term[${i}].term`, term.term);
    add(`term[${i}].meaning`, term.meaning);
  });
  plan.recap?.forEach((line, i) => add(`recap[${i}]`, line));
  plan.traps.forEach((trap, i) => {
    add(`trap[${i}].move`, trap.move);
    add(`trap[${i}].why`, trap.why);
  });
  add("usedFor", plan.usedFor);
}
for (const [id, where, text] of planTexts) {
  if (BROKEN_DECIMAL.test(text)) {
    planBrokenDecimals += 1;
    fail(id, where, `decimal split by a space: "${text.match(BROKEN_DECIMAL)?.[0]}"`);
  }
  if (PLAN_PLACEHOLDER.test(text)) {
    planPlaceholders += 1;
    fail(id, where, "placeholder text");
  }
  for (const match of text.matchAll(DUPLICATE)) {
    if (!ALLOWED_REPEAT.has(match[1].toLowerCase())) {
      planRepeats += 1;
      fail(id, where, `repeated word "${match[0]}"`);
    }
  }
  for (const sentence of text.split(/(?<=[.!?])\s+(?=[A-Z0-9“‘"'(])/)) {
    const words = sentence.trim().split(/\s+/).filter(Boolean).length;
    if (words > 65) {
      planLong += 1;
      fail(id, where, `${words}-word sentence: "${sentence.trim().slice(0, 100)}…"`);
    }
  }
}
ok(planTexts.length > 1000, `every plan field is read as prose (${planTexts.length} fields across ${CONCEPTS.length} plans)`);
ok(planBrokenDecimals === 0, "no plan prints a decimal broken by a space");
ok(planRepeats === 0, "no plan repeats a word by accident");
ok(planLong === 0, "no plan sentence runs past 65 words");
ok(planPlaceholders === 0, "no plan carries placeholder text");
// The three sentences this pass found and repaired are pinned so they cannot
// come back through a copy of the old table.
const trigPlan = planFor("trig-ratios");
ok(trigPlan && trigPlan.traps.every((trap) => !/sector/i.test(trap.why)),
  "the trigonometry plan no longer explains sector formulas in a lesson about right-triangle ratios");
const divisionPlan = planFor("division");
ok(divisionPlan && divisionPlan.idea.some((paragraph) => paragraph.includes("3.25")) &&
  divisionPlan.idea.every((paragraph) => !paragraph.includes("3. 25")),
  "the division plan prints 3.25 as one decimal");
const placeValuePlan = planFor("place-value");
ok(placeValuePlan && !/nine times bigger/i.test(placeValuePlan.intuition),
  "the place-value intuition says what moving a digit does instead of comparing a number with itself");

if (failures.length > 0) {
  console.log("─".repeat(64));
  for (const failure of failures.slice(0, 40)) console.log(`  ✗ ${failure}`);
  if (failures.length > 40) console.log(`  … and ${failures.length - 40} more`);
}

console.log("─".repeat(64));
console.log(
  `Lesson clarity: ${passed} checks passed, ${failed} defect${failed === 1 ? "" : "s"} across ${AUTHORED_LESSONS.length} authored lessons and ${CONCEPTS.length} concept plans`,
);
if (failed > 0) process.exit(1);
