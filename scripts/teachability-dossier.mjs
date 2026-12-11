#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE TEACHABILITY DOSSIERS.
//
// This script does NOT rate a lesson. It prints the actual teaching a learner
// receives — objectives, prerequisite checks, explanations, worked reasoning,
// misconceptions, practice, assessment, transfer and retrieval — so a reviewer
// can read the content rather than infer quality from fields being present.
//
// One dossier per concept, plus a group manifest. The audit is done by reading
// these files and recording scores and evidence against the rubric in
// reports/teachability/RUBRIC.md. A field existing is never evidence that it
// teaches.
//
// Run: node scripts/teachability-dossier.mjs
// ─────────────────────────────────────────────────────────────────────────────
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

const require = createRequire(import.meta.url);
compileEngines();

const genome = require("../.verify/genome.js");
const authored = require("../.verify/lessons/authored/index.js");

const ROOT = process.cwd();
const OUT = path.join(ROOT, "reports", "teachability");
const DOSSIERS = path.join(OUT, "dossiers");
const GROUPS_DIR = path.join(OUT, "groups");
fs.mkdirSync(DOSSIERS, { recursive: true });
fs.mkdirSync(GROUPS_DIR, { recursive: true });

const byId = new Map(genome.CONCEPTS.map((c) => [c.id, c]));
const lessonById = new Map(authored.AUTHORED_LESSONS.map((l) => [l.conceptId, l]));

const SUBJECT_ORDER = ["maths", "physics", "chemistry", "biology", "computing"];

function words(text) {
  return String(text ?? "").split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

function list(value, render) {
  if (!Array.isArray(value) || value.length === 0) return ["_(none)_"];
  return value.flatMap((item, index) => render(item, index));
}

function dossier(concept) {
  const lesson = lessonById.get(concept.id) ?? null;
  const lines = [];
  lines.push(`# ${concept.title} (\`${concept.id}\`)`);
  lines.push("");
  lines.push(`- Subject: **${concept.subject}**`);
  lines.push(`- Genome stage: **${concept.stage}**`);
  lines.push(`- Genome prereqs: ${concept.prereqs?.length ? concept.prereqs.map((id) => `\`${id}\``).join(", ") : "none"}`);
  if (lesson) {
    lines.push(`- Curriculum: ${lesson.curriculum.reference}`);
    lines.push(`- Declared level: ${lesson.curriculum.level}`);
    lines.push(`- Lesson version: ${lesson.version}; declared status: ${lesson.declaredStatus}`);
    lines.push(`- Teaching words (explanation only): ${lesson.explanation.reduce((n, e) => n + e.paragraphs.reduce((m, p) => m + words(p), 0), 0)}`);
    lines.push(`- Reviews: ${lesson.reviews.length}; learner testing: ${lesson.learnerTesting.length}; translations: ${lesson.translations.length}`);
  } else {
    lines.push("- **NO AUTHORED LESSON**");
  }
  lines.push("");

  if (!lesson) {
    lines.push("## What the learner gets");
    lines.push("");
    lines.push("No full authored lesson exists for this concept. The page falls back to the genome paragraph and any plan outline. This is a hard failure of teachability, not a formatting defect.");
    return `${lines.join("\n")}\n`;
  }

  lines.push("## Learning objectives");
  lines.push("");
  lines.push(...list(lesson.objectives, (o, i) => [
    `${i + 1}. **${o.statement}**`,
    `   - Evidence of success: ${o.evidence}`,
  ]));
  lines.push("");

  lines.push("## Declared prior knowledge and check");
  lines.push("");
  lines.push(`Concept ids: ${lesson.priorKnowledge.conceptIds.length ? lesson.priorKnowledge.conceptIds.map((id) => `\`${id}\``).join(", ") : "none"}`);
  lines.push("");
  lines.push(...list(lesson.priorKnowledge.check, (d) => [
    `- **${d.id}:** ${d.question}`,
    `  - Expected answer: ${d.answer}`,
    `  - Targets: ${d.targets.join(", ") || "none"}`,
  ]));
  lines.push("");

  lines.push("## Introduction");
  lines.push("");
  lines.push(`**Hook:** ${lesson.introduction.hook}`);
  lines.push("");
  lines.push(`**Why it matters:** ${lesson.introduction.why}`);
  lines.push("");

  lines.push("## Explanation");
  lines.push("");
  for (const section of lesson.explanation) {
    lines.push(`### ${section.heading}`);
    lines.push("");
    for (const paragraph of section.paragraphs) {
      lines.push(paragraph);
      lines.push("");
    }
  }

  lines.push("## Representations");
  lines.push("");
  for (const r of lesson.representations) {
    lines.push(`### ${r.id} — \`${r.kind}\``);
    lines.push("");
    lines.push(r.body);
    lines.push("");
    if (r.notation) {
      lines.push("```text");
      lines.push(r.notation);
      lines.push("```");
      lines.push("");
    }
    if (r.caption) {
      lines.push(`Caption: ${r.caption}`);
      lines.push("");
    }
    if (r.figure) {
      lines.push(`Figure kind: ${r.figure.spec?.kind ?? "unknown"}; caption: ${r.figure.caption}`);
      lines.push("");
    }
  }

  lines.push("## Worked examples");
  lines.push("");
  for (const w of lesson.workedExamples) {
    lines.push(`### ${w.id}: ${w.prompt}`);
    lines.push("");
    for (const [i, step] of w.steps.entries()) {
      lines.push(`${i + 1}. **Move:** ${step.move}`);
      lines.push(`   - **Why:** ${step.why}`);
    }
    lines.push("");
    lines.push(`**Answer:** ${w.answer}`);
    lines.push("");
  }

  lines.push("## Misconceptions taught");
  lines.push("");
  for (const m of lesson.misconceptions) {
    lines.push(`### ${m.id}`);
    lines.push("");
    lines.push(`- **Belief:** ${m.belief}`);
    lines.push(`- **Why it fails:** ${m.whyItFails}`);
    lines.push(`- **Correction:** ${m.correction}`);
    lines.push(`- **Contrast:** wrong: ${m.contrast.wrong} · right: ${m.contrast.right}`);
    lines.push("");
  }

  lines.push("## Guided practice");
  lines.push("");
  for (const g of lesson.guidedPractice) {
    lines.push(`### ${g.id}`);
    lines.push("");
    lines.push(`- **Prompt:** ${g.prompt}`);
    lines.push(`- **Hint:** ${g.hint}`);
    lines.push(`- **Answer:** ${g.answer}`);
    lines.push(`- **Feedback:** correct: ${g.feedback.correct} · incorrect: ${g.feedback.incorrect}`);
    lines.push("");
  }

  lines.push("## Assessment");
  lines.push("");
  for (const a of lesson.assessment) {
    lines.push(`### ${a.id} — \`${a.kind}\`${a.scored === false ? " (unscored reflection)" : ""}`);
    lines.push("");
    lines.push(`- **Prompt:** ${a.prompt}`);
    lines.push(`- **Model answer:** ${a.modelAnswer}`);
    lines.push(`- **Marking criteria:** ${a.marking.join(" · ")}`);
    if (a.check?.accepted) lines.push(`- **Accepted answers:** ${a.check.accepted.join(" · ")}`);
    if (a.gaps) lines.push(`- **Gap-fill:** ${a.gaps.template} (gaps: ${a.gaps.gaps.map((g) => `${g.id}=${g.accepted.join("/")}`).join("; ")})`);
    if (a.structured) lines.push(`- **Structured parts:** ${JSON.stringify(a.structured.parts).slice(0, 1200)}`);
    if (a.code) lines.push(`- **Code exercise:** ${a.code.tests?.length ?? 0} tests`);
    lines.push("");
  }

  lines.push("## Transfer");
  lines.push("");
  for (const t of lesson.transfer) {
    lines.push(`### ${t.id}`);
    lines.push("");
    lines.push(`- **Prompt:** ${t.prompt}`);
    lines.push(`- **Why it transfers:** ${t.whyItTransfers}`);
    lines.push(`- **Answer:** ${t.answer}`);
    lines.push(`- **Marking:** ${t.marking.join(" · ")}`);
    lines.push("");
  }

  lines.push("## Retrieval");
  lines.push("");
  for (const r of lesson.retrieval) {
    lines.push(`- **${r.id} (${r.when}):** ${r.prompt} — answer: ${r.answer}`);
  }
  lines.push("");

  lines.push("## Summary");
  lines.push("");
  lines.push(...list(lesson.summary, (s) => [`- ${s}`]));
  lines.push("");

  lines.push("## Accessibility alternatives");
  lines.push("");
  lines.push(...list(lesson.accessibility, (a) => [`- **${a.need}:** ${a.alternative}`]));
  lines.push("");

  lines.push("## Provenance and review state");
  lines.push("");
  lines.push(...list(lesson.provenance, (p) => [`- ${p.sourceId}: ${p.basis}; licence: ${p.licence}; reproduction: ${p.reproduction}`]));
  lines.push(`- Authors: ${lesson.authors.map((a) => `${a.author} (${a.method})`).join("; ")}`);
  lines.push(`- Reviews: ${lesson.reviews.length ? JSON.stringify(lesson.reviews) : "none"}`);
  lines.push(`- Learner testing: ${lesson.learnerTesting.length ? JSON.stringify(lesson.learnerTesting) : "none"}`);
  lines.push(`- Translations: ${lesson.translations.length ? JSON.stringify(lesson.translations) : "none"}`);
  lines.push("");
  return `${lines.join("\n")}\n`;
}

const bySubject = new Map(SUBJECT_ORDER.map((s) => [s, []]));
for (const concept of genome.CONCEPTS) {
  const listFor = bySubject.get(concept.subject);
  if (!listFor) throw new Error(`unknown subject ${concept.subject}`);
  listFor.push(concept);
}

// Small reviewer groups: eight to twelve lessons is enough to read fully and
// short enough that a reviewer can quote the actual teaching, not skim fields.
const GROUPS = [];
function addGroups(subject, count) {
  const concepts = bySubject.get(subject);
  const size = Math.ceil(concepts.length / count);
  for (let i = 0; i < concepts.length; i += size) {
    GROUPS.push({ id: `${subject}-${Math.floor(i / size) + 1}`, subject, concepts: concepts.slice(i, i + size) });
  }
}
addGroups("maths", 6);
addGroups("physics", 2);
addGroups("chemistry", 2);
addGroups("biology", 2);
addGroups("computing", 2);

const manifest = [];
for (const group of GROUPS) {
  const entries = [];
  for (const concept of group.concepts) {
    const file = path.join("dossiers", `${concept.id}.md`);
    fs.writeFileSync(path.join(DOSSIERS, `${concept.id}.md`), dossier(byId.get(concept.id)));
    entries.push({
      conceptId: concept.id,
      title: concept.title,
      subject: concept.subject,
      stage: concept.stage,
      dossier: file,
    });
  }
  fs.writeFileSync(
    path.join(GROUPS_DIR, `${group.id}.json`),
    `${JSON.stringify({ group: group.id, subject: group.subject, lessons: entries }, null, 2)}\n`,
  );
  manifest.push({ group: group.id, subject: group.subject, count: entries.length, lessons: entries });
}

fs.writeFileSync(path.join(OUT, "groups.json"), `${JSON.stringify({ generatedAt: new Date().toISOString(), groups: manifest }, null, 2)}\n`);

const rubric = `# Lesson teachability rubric

This is the reviewer instruction for the 136-concept audit. Read the full dossier
for every concept in your group. Do not rate a dimension because a field exists;
quote or paraphrase the actual teaching and say why it meets or fails the
standard. This is a simulated instructional review by an AI, not a teacher
review and not a learner trial.

## Scores

0 — Missing, incorrect or unusable.
1 — Present but insufficient.
2 — Meets the required standard.
3 — Particularly strong.

Score these seventeen dimensions for every lesson:

1. Subject accuracy.
2. Learning objective clarity.
3. Prerequisite handling.
4. Explanation quality.
5. Conceptual depth.
6. Worked examples.
7. Guided practice.
8. Independent practice.
9. Feedback quality.
10. Misconception coverage.
11. Assessment alignment.
12. Transfer and application.
13. Retrieval and retention.
14. Stage appropriateness.
15. Accessibility.
16. Teacher usability.
17. Offline usability.

Essential dimensions: subject accuracy, explanation quality, prerequisite
handling, worked examples, feedback quality, assessment alignment, stage
appropriateness. A lesson with any essential dimension below 2 fails.

## Hard failures

Record any of these explicitly, with the evidence:

- Core subject content is inaccurate.
- The explanation is insufficient to teach the stated concept.
- Essential prior knowledge is assumed but not named or checked.
- Questions are presented before the required teaching.
- Examples are incorrect or unexplained.
- Feedback does not help a learner improve.
- Assessment does not test the stated objectives.
- Essential teaching depends on inaccessible third-party material.
- The educational stage is misleading.

## Evidence

For every dimension, write one short reason. For every score below 2, quote the
specific sentence, equation, step or omission that supports the score. For
accuracy, always name what you checked. Do not invent research or learner data.

## Status

Use only these internally-audited statuses:

- \`correction-required\` — any hard failure or essential score below 2.
- \`structurally-complete\` — all parts exist but the content was not fully audited.
- \`internally-audited\` — all dimensions scored and no hard failure.
- \`ready-for-qualified-educator-review\` — internally audited and no correction
  required. This is not teacher approval.

Never write \`educator-reviewed\`, \`learner-tested\` or \`outcomes-evaluated\`.
Those require a named human and real evidence.

## Output

Write one JSON file and one Markdown file in \`reports/teachability/audit/\` for
your group. The JSON shape is:

\`\`\`json
{
  "group": "maths-1",
  "reviewer": "OpenMind content audit (AI-assisted)",
  "method": "Full dossier read; simulated novice walkthrough; no learner evidence.",
  "lessons": [
    {
      "conceptId": "...",
      "subject": "...",
      "stage": 0,
      "intendedLearner": "...",
      "scores": { "accuracy": 2, "objectives": 2, "...": 2 },
      "evidence": { "accuracy": "...", "objectives": "...", "...": "..." },
      "hardFailures": [],
      "strengths": ["..."],
      "defects": ["..."],
      "requiredFixes": ["..."],
      "noviceWalkthrough": "One paragraph: where a first-time learner would first be lost or would succeed.",
      "status": "internally-audited"
    }
  ]
}
\`\`\`

Every one of the seventeen keys must be present in \`scores\` and \`evidence\`.
Be concise but specific. Do not edit lesson source files in this pass.
`;

fs.writeFileSync(path.join(OUT, "RUBRIC.md"), rubric);

console.log(`Teachability dossiers: ${genome.CONCEPTS.length} concepts`);
console.log(`  groups: ${GROUPS.length}`);
for (const group of GROUPS) console.log(`  ${group.id}: ${group.concepts.length} (${group.subject})`);
console.log("  wrote reports/teachability/dossiers/, groups/, groups.json and RUBRIC.md");
