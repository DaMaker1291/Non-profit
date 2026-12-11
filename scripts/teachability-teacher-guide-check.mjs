#!/usr/bin/env node
// Check the teacher run sheet that is generated from every authored lesson.
// This does not replace a teacher's judgement. It establishes only that the
// guide a teacher can print contains the delivery sequence, questions,
// differentiation, misconceptions, assessment prompts and exit ticket that the
// internal teacher-usability score claims.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

const require = createRequire(import.meta.url);
compileEngines();

const authored = require("../.verify/lessons/authored/index.js");
const genome = require("../.verify/genome.js");
const { teacherGuideFor } = require("../.verify/teacher-guide.js");

const OUT = path.join(process.cwd(), "reports", "teachability", "teacher-guide-check.json");
const rows = [];
const problems = [];

for (const concept of genome.CONCEPTS) {
  const lesson = authored.AUTHORED_LESSONS.find((l) => l.conceptId === concept.id);
  if (!lesson) {
    problems.push(`${concept.id}: no authored lesson`);
    rows.push({ conceptId: concept.id, pass: false, problem: "no authored lesson" });
    continue;
  }
  let guide;
  try {
    guide = teacherGuideFor(lesson, concept.title, "shared-devices");
  } catch (error) {
    problems.push(`${concept.id}: guide generation failed: ${error.message}`);
    rows.push({ conceptId: concept.id, pass: false, problem: error.message });
    continue;
  }
  const checks = {
    objectives: guide.objectives.length >= 1,
    sequence: guide.sequence.length >= 6,
    groups: guide.groups.length === 4,
    priorQuestions: guide.priorKnowledge.length >= 2 && guide.priorKnowledge.every((q) => q.question && q.answer),
    explanation: guide.explanation.length >= 1 && guide.explanation.every((e) => e.heading && e.paragraphs.length > 0),
    workedExample: Boolean(guide.workedExample?.steps?.length),
    misconceptions: guide.misconceptions.length >= 1,
    guidedPractice: guide.guidedPractice.length >= 1,
    assessmentPrompts: guide.assessment.length >= 1 && guide.assessmentTotal > 0,
    exitTicket: Boolean(guide.exitTicket?.prompt),
    followUp: guide.followUp.length >= 1,
    preparation: guide.preparation.length >= 1,
    boardWork: guide.boardWork.length >= 1,
  };
  const failed = Object.entries(checks).filter(([, ok]) => !ok).map(([k]) => k);
  if (failed.length) problems.push(`${concept.id}: missing ${failed.join(", ")}`);
  rows.push({ conceptId: concept.id, subject: concept.subject, pass: failed.length === 0, checks, failed });
}

const result = {
  generatedAt: new Date().toISOString(),
  generatedBy: "scripts/teachability-teacher-guide-check.mjs",
  method:
    "Generated teacherGuideFor(lesson, title, 'shared-devices') for every genome concept and checked the run sheet's actual fields. This is a document check, not a classroom trial.",
  total: rows.length,
  passed: rows.filter((r) => r.pass).length,
  failed: rows.filter((r) => !r.pass).map((r) => r.conceptId),
  problems,
  rows,
};
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, `${JSON.stringify(result, null, 2)}\n`);
console.log(`Teacher guide check: ${result.passed}/${result.total} pass`);
if (problems.length) console.log(problems.join("\n"));
if (result.passed !== result.total) process.exitCode = 1;
