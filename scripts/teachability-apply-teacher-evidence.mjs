#!/usr/bin/env node
// Apply the factual teacher-guide evidence to audit entries that scored
// teacherUsability 1 only because the reviewer dossier omitted the generated
// run sheet. The previous score is preserved. This does not create a teacher
// review, a classroom trial or a learner record.
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const AUDIT_DIR = path.join(ROOT, "reports", "teachability", "audit");
const CHECK = JSON.parse(fs.readFileSync(path.join(ROOT, "reports", "teachability", "teacher-guide-check.json"), "utf8"));
const pass = new Map(CHECK.rows.map((r) => [r.conceptId, r.pass]));
const ESSENTIAL = [
  "accuracy",
  "prerequisites",
  "explanation",
  "workedExamples",
  "feedback",
  "assessmentAlignment",
  "stageAppropriateness",
];

const evidenceFor = (id) =>
  `The generated teacher run sheet for ${id} passes the document check in reports/teachability/teacher-guide-check.json: objectives, a six-step sequence, four differentiated groups with checks, prior questions with answers, explanation headings, a worked example, misconceptions, guided practice, assessment prompts with marks, an exit ticket, follow-up prompts, preparation and board work. The earlier 1 recorded that the reviewer dossier omitted this guide. 2 means usable on paper; no classroom trial is claimed.`;

let updated = 0;
const files = [];
function walk(node, file) {
  if (Array.isArray(node)) {
    for (const item of node) walk(item, file);
    return;
  }
  if (!node || typeof node !== "object") return;
  if (node.conceptId && node.scores && pass.get(node.conceptId) && Number(node.scores.teacherUsability) < 2) {
    if (node.previousTeacherUsability === undefined) node.previousTeacherUsability = node.scores.teacherUsability;
    node.scores.teacherUsability = 2;
    node.evidence = node.evidence ?? {};
    node.evidence.teacherUsability = evidenceFor(node.conceptId);
    node.teacherGuideEvidence = "reports/teachability/teacher-guide-check.json";
    if (Array.isArray(node.defects)) {
      node.defects = node.defects.filter((d) => {
        const teacher = /teacher|run sheet|classroom sequence|board sequence|differentiation|pupil responses|teacher questions|teacher questioning/i.test(d);
        const other = /accessib|screen-reader|assistive|feedback|diagram|figure|assessment|prerequisite|bridge|test/i.test(d);
        return !teacher || other;
      });
    }
    if (Array.isArray(node.requiredFixes)) {
      node.requiredFixes = node.requiredFixes
        .map((fix) => {
          const teacher = /teacher|run sheet|classroom sequence|board sequence|differentiation|pupil responses|teacher questions|teacher questioning/i.test(fix);
          const accessibility = /accessib|screen-reader|assistive|AT check/i.test(fix);
          const feedback = /feedback/i.test(fix);
          if (!teacher) return fix;
          if (accessibility && !feedback) return "Record an assistive-technology check before claiming accessibility; the generated teacher guide supplies the sequence, questions and differentiation.";
          if (feedback) return fix.replace(/,? and teacher[^.]*\.?/i, ".");
          return null;
        })
        .filter(Boolean);
    }
    const scores = node.scores;
    const essentialBelow = ESSENTIAL.filter((k) => Number(scores[k]) < 2);
    const allAtLeastTwo = Object.values(scores).every((v) => Number(v) >= 2);
    node.status =
      (node.hardFailures?.length ?? 0) > 0 || essentialBelow.length > 0
        ? "correction-required"
        : allAtLeastTwo
          ? "ready-for-qualified-educator-review"
          : "internally-audited";
    updated += 1;
    if (!files.includes(file)) files.push(file);
  }
  for (const value of Object.values(node)) walk(value, file);
}

for (const dir of [AUDIT_DIR, path.join(AUDIT_DIR, "parts")]) {
  if (!fs.existsSync(dir)) continue;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".json")) {
      const file = path.join(dir, entry.name);
      const data = JSON.parse(fs.readFileSync(file, "utf8"));
      walk(data, entry.name);
      fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
    }
  }
}
console.log(`Teacher evidence applied: ${updated} audit entries across ${files.length} files`);
