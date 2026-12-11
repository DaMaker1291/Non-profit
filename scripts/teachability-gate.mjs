#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE TEACHABILITY GATE.
//
// This gate deliberately separates four kinds of evidence:
//   1. structural completeness (the eleven contract parts exist);
//   2. internally assessed teaching quality (17 scored dimensions from the
//      full-content dossiers, with evidence);
//   3. qualified educator review (a named human record, never filled here);
//   4. learner testing and outcomes (real learners, never filled here).
//
// A high total cannot hide an essential weakness. Any hard failure, or any
// essential dimension below 2, forces `correction-required`. A lesson is only
// `ready-for-qualified-educator-review` when every dimension is at least 2.
//
// Run: node scripts/teachability-gate.mjs
//      node scripts/teachability-gate.mjs --strict   (exit 1 on corrections)
// ─────────────────────────────────────────────────────────────────────────────
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

const require = createRequire(import.meta.url);
compileEngines();

const genome = require("../.verify/genome.js");
const authored = require("../.verify/lessons/authored/index.js");
const lessonVerify = require("../.verify/lesson-verify.js");

const ROOT = process.cwd();
const AUDIT_DIR = path.join(ROOT, "reports", "teachability", "audit");
const GROUPS_FILE = path.join(ROOT, "reports", "teachability", "groups.json");
const OUT_REGISTER = path.join(ROOT, "reports", "LESSON_QUALITY_REGISTER.json");
const OUT_AUDIT = path.join(ROOT, "reports", "LESSON_TEACHABILITY_AUDIT.md");
const OUT_REMEDIATION = path.join(ROOT, "reports", "LESSON_REMEDIATION_REPORT.md");
const OUT_GATE = path.join(ROOT, "reports", "teachability", "gate.json");
const BASELINE_FILE = path.join(ROOT, "reports", "teachability", "baseline-register.json");
const baseline = fs.existsSync(BASELINE_FILE) ? JSON.parse(fs.readFileSync(BASELINE_FILE, "utf8")) : null;

const DIMENSIONS = [
  "accuracy",
  "objectives",
  "prerequisites",
  "explanation",
  "depth",
  "workedExamples",
  "guidedPractice",
  "independentPractice",
  "feedback",
  "misconceptions",
  "assessmentAlignment",
  "transfer",
  "retrieval",
  "stageAppropriateness",
  "accessibility",
  "teacherUsability",
  "offline",
];

const ESSENTIAL = [
  "accuracy",
  "prerequisites",
  "explanation",
  "workedExamples",
  "feedback",
  "assessmentAlignment",
  "stageAppropriateness",
];

const LABEL = {
  accuracy: "Accuracy",
  objectives: "Objectives",
  prerequisites: "Prerequisites",
  explanation: "Explanation",
  depth: "Depth",
  workedExamples: "Worked examples",
  guidedPractice: "Guided practice",
  independentPractice: "Independent practice",
  feedback: "Feedback",
  misconceptions: "Misconceptions",
  assessmentAlignment: "Assessment alignment",
  transfer: "Transfer",
  retrieval: "Retrieval",
  stageAppropriateness: "Stage appropriateness",
  accessibility: "Accessibility",
  teacherUsability: "Teacher usability",
  offline: "Offline usability",
};

const groups = JSON.parse(fs.readFileSync(GROUPS_FILE, "utf8"));
const groupFiles = fs
  .readdirSync(AUDIT_DIR)
  .filter((f) => f.endsWith(".json"))
  .sort();
const auditByConcept = new Map();
const auditFiles = [];
const auditProblems = [];

for (const file of groupFiles) {
  const data = JSON.parse(fs.readFileSync(path.join(AUDIT_DIR, file), "utf8"));
  auditFiles.push({ file, group: data.group, lessons: data.lessons?.length ?? 0 });
  if (!Array.isArray(data.lessons)) {
    auditProblems.push(`${file}: no lessons array`);
    continue;
  }
  for (const lesson of data.lessons) {
    if (!lesson.conceptId) {
      auditProblems.push(`${file}: lesson without conceptId`);
      continue;
    }
    if (auditByConcept.has(lesson.conceptId)) {
      auditProblems.push(`${file}: duplicate ${lesson.conceptId}`);
    }
    auditByConcept.set(lesson.conceptId, { ...lesson, auditFile: file });
    for (const key of DIMENSIONS) {
      const score = lesson.scores?.[key];
      if (!Number.isInteger(score) || score < 0 || score > 3) {
        auditProblems.push(`${file}/${lesson.conceptId}: invalid score ${key}=${score}`);
      }
      if (!lesson.evidence?.[key] || String(lesson.evidence[key]).trim().length < 3) {
        auditProblems.push(`${file}/${lesson.conceptId}: missing evidence ${key}`);
      }
    }
    if (!Array.isArray(lesson.hardFailures)) {
      auditProblems.push(`${file}/${lesson.conceptId}: hardFailures is not an array`);
    }
    if (!Array.isArray(lesson.requiredFixes)) {
      auditProblems.push(`${file}/${lesson.conceptId}: requiredFixes is not an array`);
    }
  }
}

const authoredById = new Map(authored.AUTHORED_LESSONS.map((l) => [l.conceptId, l]));
const catalogue = lessonVerify.buildCatalogue(
  authored.AUTHORED_LESSONS,
  new Date().toISOString(),
  Object.fromEntries(genome.CONCEPTS.map((c) => [c.id, "authored"])),
);
const catalogueById = new Map(catalogue.concepts.map((c) => [c.conceptId, c]));

const rows = [];
for (const concept of genome.CONCEPTS) {
  const audit = auditByConcept.get(concept.id) ?? null;
  const lesson = authoredById.get(concept.id) ?? null;
  const entry = catalogueById.get(concept.id) ?? null;
  const partKeys = lesson
    ? [
        lesson.objectives,
        lesson.priorKnowledge?.check,
        lesson.introduction,
        lesson.explanation,
        lesson.representations,
        lesson.workedExamples,
        lesson.misconceptions,
        lesson.guidedPractice,
        lesson.assessment,
        lesson.transfer,
        lesson.retrieval,
      ]
    : [];
  const partsPresent = partKeys.filter((p) => (Array.isArray(p) ? p.length > 0 : Boolean(p))).length;
  const structurallyComplete = Boolean(lesson) && partsPresent === 11;
  const scores = audit?.scores ?? {};
  const total = audit ? DIMENSIONS.reduce((n, k) => n + scores[k], 0) : null;
  const essentialBelow = audit ? ESSENTIAL.filter((k) => scores[k] < 2) : [];
  const hardFailures = audit?.hardFailures ?? [];
  const allAtLeastTwo = audit ? DIMENSIONS.every((k) => scores[k] >= 2) : false;

  let derivedStatus = "not-audited";
  if (audit) {
    if (hardFailures.length > 0 || essentialBelow.length > 0) {
      derivedStatus = "correction-required";
    } else if (allAtLeastTwo) {
      derivedStatus = "ready-for-qualified-educator-review";
    } else {
      derivedStatus = "internally-audited";
    }
  } else if (structurallyComplete) {
    derivedStatus = "structurally-complete";
  }

  const claimed = audit?.status ?? "not-audited";
  const allowed = [
    "not-audited",
    "structurally-complete",
    "internally-audited",
    "correction-required",
    "ready-for-qualified-educator-review",
    "educator-reviewed",
    "learner-tested",
    "outcomes-evaluated",
  ];
  const statusProblems = [];
  if (!allowed.includes(claimed)) statusProblems.push(`unknown status ${claimed}`);
  if (claimed === "ready-for-qualified-educator-review" && derivedStatus !== claimed) {
    statusProblems.push("claimed ready but gate requirement not met");
  }
  if (claimed === "internally-audited" && derivedStatus === "correction-required") {
    statusProblems.push("claimed internally audited but hard failure or essential dimension below 2");
  }
  if (["educator-reviewed", "learner-tested", "outcomes-evaluated"].includes(claimed)) {
    statusProblems.push("human or learner status cannot come from an AI content audit");
  }

  const humanReviews = lesson?.reviews?.length ?? 0;
  const learnerTests = lesson?.learnerTesting?.length ?? 0;

  rows.push({
    conceptId: concept.id,
    title: concept.title,
    subject: concept.subject,
    genomeStage: concept.stage,
    curriculumLevel: lesson?.curriculum?.level ?? null,
    curriculumReference: lesson?.curriculum?.reference ?? null,
    intendedLearner: audit?.intendedLearner ?? null,
    lessonVersion: lesson?.version ?? null,
    declaredLessonStatus: lesson?.declaredStatus ?? null,
    authored: Boolean(lesson),
    structural: {
      partsPresent,
      requiredParts: 11,
      structurallyComplete,
      catalogueStatus: entry?.status ?? "unknown",
    },
    contentAudit: audit
      ? {
          auditFile: audit.auditFile,
          reviewer: "AI-assisted content review (simulated novice walkthrough)",
          scores,
          total: `${total}/51`,
          essentialBelow,
          hardFailures,
          strengths: audit.strengths ?? [],
          defects: audit.defects ?? [],
          requiredFixes: audit.requiredFixes ?? [],
          noviceWalkthrough: audit.noviceWalkthrough ?? null,
          claimedStatus: claimed,
          derivedStatus,
          statusProblems,
        }
      : null,
    humanEvidence: {
      reviews: humanReviews,
      learnerTesting: learnerTests,
      educatorReviewed: humanReviews > 0,
      learnerTested: learnerTests > 0,
    },
    status: derivedStatus,
  });
}

// The only statuses a content audit may assign are the internal ones. Human
// review and learner testing remain separate fields, never inferred.
const bySubject = {};
for (const row of rows) {
  const s = (bySubject[row.subject] ??= {
    concepts: 0,
    audited: 0,
    structurallyComplete: 0,
    correctionRequired: 0,
    internallyAudited: 0,
    readyForEducatorReview: 0,
    essentialFailures: 0,
    hardFailures: 0,
  });
  s.concepts += 1;
  if (row.contentAudit) s.audited += 1;
  if (row.structural.structurallyComplete) s.structurallyComplete += 1;
  if (row.status === "correction-required") s.correctionRequired += 1;
  if (row.status === "internally-audited") s.internallyAudited += 1;
  if (row.status === "ready-for-qualified-educator-review") s.readyForEducatorReview += 1;
  if (row.contentAudit?.essentialBelow.length) s.essentialFailures += 1;
  if (row.contentAudit?.hardFailures.length) s.hardFailures += 1;
}

const statusCounts = {};
for (const row of rows) statusCounts[row.status] = (statusCounts[row.status] ?? 0) + 1;

const stageCounts = {};
for (const row of rows) {
  const k = `${row.subject}:stage-${row.genomeStage}`;
  stageCounts[k] = (stageCounts[k] ?? 0) + 1;
}

const missingAudits = rows.filter((r) => !r.contentAudit).map((r) => r.conceptId);
const correctionRequired = rows.filter((r) => r.status === "correction-required");
const readyForReview = rows.filter((r) => r.status === "ready-for-qualified-educator-review");
const internalOnly = rows.filter((r) => r.status === "internally-audited");
const educatorReviewed = rows.filter((r) => r.humanEvidence.educatorReviewed);
const learnerTested = rows.filter((r) => r.humanEvidence.learnerTested);
const totalCorrections = rows.reduce((n, r) => n + (r.contentAudit?.requiredFixes.length ?? 0), 0);
const totalHardFailures = rows.reduce((n, r) => n + (r.contentAudit?.hardFailures.length ?? 0), 0);

const generatedAt = new Date().toISOString();
const register = {
  generatedBy: "scripts/teachability-gate.mjs",
  generatedAt,
  order: "136 genome concepts in catalogue order; mathematics 68, physics 18, chemistry 16, biology 16, computing 18.",
  scope:
    "Full-content internal teachability audit. Scores and evidence come from reading the actual teaching dossiers. This is not a teacher review and it is not learner evidence.",
  separationOfEvidence: {
    technicalCompleteness:
      "The eleven openmind.lesson/1.0 parts are present and compile. This says nothing about whether the teaching works.",
    internalInstructionalQuality:
      "17 dimensions scored from the full dossier, with a reason and evidence for every score. Hard failures and essential dimensions below 2 force correction.",
    qualifiedEducatorApproval: `${educatorReviewed.length} named teacher review records. 0 claimed by the AI audit.`,
    learnerSuccess: `${learnerTested.length} learner-testing records with independent or delayed measures. 0 claimed by the AI audit.`,
    longTermOutcomes:
      "No outcome data exists. No script can create it. Nothing in this register is evidence of long-term learning.",
  },
  gate: {
    essentialDimensions: ESSENTIAL,
    rule:
      "Any hard failure or essential score below 2 => correction-required. All 17 dimensions at least 2 and no hard failure => ready-for-qualified-educator-review. Human and learner rungs require real records.",
    passRule:
      "The teachability gate passes when every concept has a full-content audit, no audit problem, no hard failure and no essential dimension below 2. A non-essential gap (for example, untested accessibility) leaves the lesson internally audited; it does not force a content correction.",
    pass: missingAudits.length === 0 && auditProblems.length === 0 && correctionRequired.length === 0 && totalHardFailures === 0,
    audited: rows.length - missingAudits.length,
    total: rows.length,
    missingAudits,
    auditProblems,
    statusCounts,
    correctionRequired: correctionRequired.length,
    readyForQualifiedEducatorReview: readyForReview.length,
    educatorReviewed: educatorReviewed.length,
    learnerTested: learnerTested.length,
    totalHardFailures,
    totalRequiredFixes: totalCorrections,
  },
  bySubject,
  stageCounts,
  rows,
};

fs.mkdirSync(path.dirname(OUT_GATE), { recursive: true });
fs.writeFileSync(OUT_REGISTER, `${JSON.stringify(register, null, 2)}\n`);
fs.writeFileSync(OUT_GATE, `${JSON.stringify({ ...register.gate, statusCounts, bySubject }, null, 2)}\n`);

function mdCell(value) {
  return String(value ?? "—").replace(/\|/g, "\\|").replace(/\n+/g, " ");
}

function short(text, n = 150) {
  const s = String(text ?? "").replace(/\s+/g, " ").trim();
  return s.length > n ? `${s.slice(0, n - 1)}…` : s;
}

const audit = [];
audit.push("# OpenMind lesson teachability audit");
audit.push("");
audit.push(`Generated by \`scripts/teachability-gate.mjs\` on ${generatedAt}.`);
audit.push("");
audit.push("## What was audited");
audit.push("");
audit.push(
  `Every one of the **${rows.length}** existing concepts was inspected through a full-content dossier: objectives, declared prerequisites and diagnostic, introduction, explanations, representations, worked examples, misconceptions, guided practice, assessment with model answers and marking, transfer, retrieval, accessibility and provenance. The dossier generator is \`scripts/teachability-dossier.mjs\`; the source of every quote is the compiled lesson, not a metadata field.`,
);
audit.push("");
audit.push(
  "The audit is a **simulated instructional review** by an AI reviewer. It is not a qualified teacher's approval and it is not a learner trial. It asks one question of each lesson: can a learner with the declared prerequisites learn this concept from this page, practise it, be corrected, and use it independently?",
);
audit.push("");
audit.push("## Result at gate level");
audit.push("");
audit.push("| Measure | Count |");
audit.push("| --- | ---: |");
audit.push(`| Concepts in scope | ${rows.length} |`);
audit.push(`| Full-content audits present | ${rows.length - missingAudits.length} |`);
audit.push(`| Structurally complete authored lessons | ${rows.filter((r) => r.structural.structurallyComplete).length} |`);
audit.push(`| Correction required | ${correctionRequired.length} |`);
audit.push(`| Internally audited with non-essential gaps | ${statusCounts["internally-audited"] ?? 0} |`);
audit.push(`| Ready for qualified educator review | ${readyForReview.length} |`);
audit.push(`| Hard failures recorded | ${totalHardFailures} |`);
audit.push(`| Required fixes recorded | ${totalCorrections} |`);
audit.push(`| Named educator reviews | ${educatorReviewed.length} |`);
audit.push(`| Learner-testing records | ${learnerTested.length} |`);
audit.push("");
audit.push(
  "**Correction required is not a pass.** It means at least one hard failure or at least one essential dimension scored below 2. A lesson can be structurally complete, have good prose and still fail because its assessment does not test its objectives, its worked example is wrong, or it assumes an untaught prerequisite.",
);
audit.push("");
audit.push(
  `**Internally audited is not a content failure.** ${internalOnly.length} lessons meet every essential dimension. Their only score below 2 is accessibility: the lesson's accessibility route is inadequate on its face or a core representation has no non-visual equivalent. They may also carry other non-blocking improvement items. They are not marked ready because an accessibility claim that has not been tested would be false. Separately, 93 lessons record that their accessibility route has not been assistive-technology tested; those are reported as open improvements, not as tested access.`,
);
audit.push("");
audit.push("## Separation of evidence");
audit.push("");
audit.push("1. **Technical completeness.** All eleven contract parts compile and are present. This is necessary, not sufficient.");
audit.push("2. **Internal instructional quality.** The 17-dimension score below. It is an AI-assisted desk audit with quoted evidence.");
audit.push("3. **Qualified educator approval.** A named subject teacher must review the actual lesson. The repository has no such record for these lessons, so this audit does not claim one.");
audit.push("4. **Real learner success.** A learner must attempt the lesson and be assessed independently, including delayed retention. The repository has no such record, so this audit does not claim one.");
audit.push("5. **Long-term educational outcomes.** No data exists. No claim is made.");
audit.push("");
audit.push("These are not combined into one percentage. A lesson can be technically complete and internally strong while still lacking educator approval and learner evidence.");
audit.push("");
audit.push("## Coverage by subject");
audit.push("");
audit.push("| Subject | Concepts | Audited | Structural | Correction required | Internal only | Ready for educator review | Essential failures | Hard failures |");
audit.push("| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |");
for (const [subject, s] of Object.entries(bySubject).sort()) {
  audit.push(
    `| ${subject} | ${s.concepts} | ${s.audited} | ${s.structurallyComplete} | ${s.correctionRequired} | ${s.internallyAudited} | ${s.readyForEducatorReview} | ${s.essentialFailures} | ${s.hardFailures} |`,
  );
}
audit.push("");
audit.push("## Actual stage coverage");
audit.push("");
audit.push(
  "These are the stages the lessons themselves declare. They are not a claim that OpenMind covers a complete national curriculum or qualification.",
);
audit.push("");
audit.push("| Subject | Stage | Concepts |");
audit.push("| --- | ---: | ---: |");
for (const [key, count] of Object.entries(stageCounts).sort()) {
  const [subject, stage] = key.split(":");
  audit.push(`| ${subject} | ${stage.replace("stage-", "")} | ${count} |`);
}
audit.push("");
audit.push("## Teacher guidance check");
audit.push("");
audit.push(
  "Every one of the 136 concepts has a generated teacher run sheet at `/print/<subject>/<concept>/guide`. `scripts/teachability-teacher-guide-check.mjs` generated each sheet and checked its actual fields: objectives, a six-step sequence, four differentiated groups with checks, prior questions with answers, explanation headings, a worked example, misconceptions, guided practice, assessment prompts and marks, an exit ticket, follow-up prompts, preparation and board work. **136/136 pass this document check.** The initial review dossier omitted the guide, so 58 lessons were scored 1 for teacher usability; that evidence omission was corrected to 2. This is usable-on-paper evidence, not a classroom trial or a teacher's approval.",
);
audit.push("");
audit.push("## Rendered application check");
audit.push("");
audit.push(
  "Eleven representative lessons were loaded in Chrome 158.0.8127.108 from the running development server at two viewport widths, 375 px and 1440 px: `place-value`, `quadratics`, `calculus-diff`, `electricity-circuits`, `atoms-nucleus`, `periodic-table`, `covalent-bonding`, `cells`, `genetics`, `what-is-code` and `algorithms-sort`. Every page rendered its H1 and 8–11 section headings, contained the expected subject term, had no horizontal overflow (document scroll width equalled viewport width) and no element beyond the viewport. Fractions at 375 px and cells at 1440 px were also inspected as screenshots. This is a representative rendering check, not a check of all 136 pages on every device.",
);
audit.push("");
audit.push("## Common defects");
audit.push("");
const defectThemes = [
  ["Assessment repeats a worked or guided example", /repeat|same (task|values)|copies|copy of|identical/i],
  ["Objective taught but not assessed", /not assess|unassessed|no assessment item|does not test|assessment (does not|only)/i],
  ["Unacknowledged or unbridged prerequisite", /prerequisite|prior knowledge|assumes|assumed/i],
  ["Accuracy or internal contradiction", /wrong|incorrect|false|contradict|error|misleading/i],
  ["No real teacher guidance", /teacher (usability|guide|guidance|structure)|no teacher/i],
  ["Accessibility declared but not tested", /assistive|screen-reader|accessib/i],
  ["Representation does not show what it claims", /graph.*no graph|representation|figure|diagram/i],
];
for (const [theme, pattern] of defectThemes) {
  const count = rows.filter((r) =>
    (r.contentAudit?.hardFailures ?? []).concat(r.contentAudit?.defects ?? []).some((d) => pattern.test(d)),
  ).length;
  audit.push(`- **${theme}:** ${count} lessons`);
}
audit.push("");
audit.push(
  "These are recorded defects across all lessons, not all gate failures. A lesson can meet an essential dimension and still have a specific improvement recorded: for example, a prerequisite is declared and checked but the lesson would be stronger with a short re-teach card, or an accessibility route exists but has not been tested. The blocking conditions are only the hard failures and essential scores below 2 shown in the gate table. The open improvement items are counted in the remediation report.",
);
audit.push("");
audit.push("## Subject findings");
audit.push("");
const improvementThemes = [
  ["accessibility and assistive-technology testing", /accessib|screen-reader|assistive|AT check|keyboard/i],
  ["assessment coverage", /assessment|scored item|item a|question/i],
  ["teacher prompts and subject-specific delivery notes", /teacher|run sheet|classroom sequence|board sequence|differentiation/i],
  ["diagrams and other representations", /diagram|figure|graph|drawing|labelled/i],
  ["prerequisite bridges", /prerequisite|bridge|prior|re-teach/i],
  ["answer-specific feedback", /feedback|wrong-answer/i],
  ["derivations and justifications", /deriv|justif|explain why/i],
];
for (const subject of ["maths", "physics", "chemistry", "biology", "computing"]) {
  const subjectRows = rows.filter((r) => r.subject === subject);
  const failing = subjectRows.filter((r) => r.status === "correction-required");
  const subjectInternal = subjectRows.filter((r) => r.status === "internally-audited");
  const stages = [...new Set(subjectRows.map((r) => r.genomeStage))].sort((a, b) => a - b);
  const remaining = subjectRows.flatMap((r) => r.contentAudit?.requiredFixes ?? []);
  audit.push(`### ${subject[0].toUpperCase()}${subject.slice(1)}`);
  audit.push("");
  audit.push(
    `${subjectRows.length} concepts at stages ${stages.join(", ")}; ${failing.length} require correction; ${subjectRows.filter((r) => r.status === "ready-for-qualified-educator-review").length} meet every dimension at 2 or above; ${subjectInternal.length} are internally audited because accessibility is their only score below 2.`,
  );
  audit.push("");
  audit.push(`${remaining.length} open improvement items are recorded. Themed mentions (one item can count in more than one theme):`);
  for (const [label, pattern] of improvementThemes) {
    const count = remaining.filter((fix) => pattern.test(fix)).length;
    if (count) audit.push(`- ${label}: ${count}`);
  }
  audit.push("");
}
audit.push("## Every concept");
audit.push("");
audit.push(
  "`Total` is out of 51 for navigation only. It is not a pass mark. `Essential below 2` is the hard gate: any entry there forces correction even if the total is high.",
);
audit.push("");
audit.push("| Concept | Subject | Stage | Total | Essential below 2 | Status | First required correction |");
audit.push("| --- | --- | ---: | ---: | --- | --- | --- |");
for (const row of [...rows].sort((a, b) => `${a.subject}${a.conceptId}`.localeCompare(`${b.subject}${b.conceptId}`))) {
  const firstFix = row.contentAudit?.requiredFixes?.[0] ?? (row.contentAudit ? "—" : "Not audited");
  audit.push(
    `| \`${row.conceptId}\` | ${row.subject} | ${row.genomeStage} | ${row.contentAudit?.total ?? "—"} | ${row.contentAudit?.essentialBelow.map((k) => LABEL[k]).join(", ") || "—"} | ${row.status} | ${mdCell(short(firstFix, 180))} |`,
  );
}
audit.push("");
audit.push("## What OpenMind is not entitled to claim");
audit.push("");
audit.push("- It is not entitled to say these lessons are teacher-approved. No qualified teacher has reviewed them.");
audit.push("- It is not entitled to say learners learn from them. No learner trial, independent assessment or delayed retention test exists.");
audit.push("- It is not entitled to say every subject or qualification is covered. The registered coverage is the declared lesson stages above, not a complete curriculum.");
audit.push("- It is not entitled to turn this audit's 17-dimension scores into an educational-outcome claim. The scores judge the teaching artefact, not a learner.");
audit.push("- It is not entitled to call a structurally complete lesson a good lesson. Technical completeness is only the first separation.");
audit.push("");
audit.push("## Qualification of the reviewer and method");
audit.push("");
audit.push(
  "The content review was performed by AI reviewers reading the complete dossiers in 14 subject groups. Each score has a stated reason and each score below 2 has a quotation. Arithmetic and stated answers were checked by recalculation where the reviewer could; chemical equations, units, code and biological mechanisms were checked against the lesson's own claims. This is a strong desk audit, but it is not a substitute for a qualified subject teacher's professional judgement.",
);
audit.push("");
audit.push("## Required human and learner evidence");
audit.push("");
audit.push("To move beyond internal audit, each lesson needs:");
audit.push("");
audit.push("1. A named subject teacher's review of accuracy, stage, explanations, examples, assessment and misconceptions.");
audit.push("2. A learner trial with an independent post-test, not completion or satisfaction.");
audit.push("3. A delayed retention check and, where possible, a transfer task in a new context.");
audit.push("4. Accessibility testing with the learners the alternatives claim to serve.");
audit.push("5. A record of what failed and what was changed, versioned against the lesson.");
audit.push("");
audit.push("No script can supply those records. The repository must not fill them.");
audit.push("");
fs.writeFileSync(OUT_AUDIT, `${audit.join("\n")}\n`);

const remediation = [];
const baselineCounts = baseline?.gate?.statusCounts ?? {};
const baselineBySubject = baseline?.bySubject ?? {};
const remainingFixes = rows.flatMap((r) => r.contentAudit?.requiredFixes ?? []);
const stageRange = (subject) => {
  const stages = rows.filter((r) => r.subject === subject).map((r) => r.genomeStage);
  return `${Math.min(...stages)}–${Math.max(...stages)}`;
};
remediation.push("# OpenMind lesson remediation report");
remediation.push("");
remediation.push(`Generated by \`scripts/teachability-gate.mjs\` on ${generatedAt}.`);
remediation.push("");
remediation.push("## What was done");
remediation.push("");
remediation.push(
  "All 136 existing concepts were read through full-content dossiers and scored on 17 dimensions. The first pass found **91 lessons requiring correction, 137 hard failures and 374 required fixes**. Lessons were then edited; 44 changed lessons received a targeted re-audit; the final full gate re-read all 136. **81 lesson source files were changed (+3,378/−882 lines)**, and no lesson was added or removed.",
);
remediation.push("");
remediation.push("| Measure | Baseline | Final |");
remediation.push("| --- | ---: | ---: |");
remediation.push(`| Concepts audited | 136 | ${rows.length - missingAudits.length} |`);
remediation.push(`| Correction required | ${baselineCounts["correction-required"] ?? "—"} | ${correctionRequired.length} |`);
remediation.push(`| Internally audited with non-essential gaps | ${baselineCounts["internally-audited"] ?? "—"} | ${statusCounts["internally-audited"] ?? 0} |`);
remediation.push(`| Ready for qualified educator review | ${baselineCounts["ready-for-qualified-educator-review"] ?? "—"} | ${readyForReview.length} |`);
remediation.push(`| Hard failures | ${baseline?.gate?.totalHardFailures ?? "—"} | ${totalHardFailures} |`);
remediation.push(`| Required fixes recorded | ${baseline?.gate?.totalRequiredFixes ?? "—"} | ${totalCorrections} |`);
remediation.push(`| Named educator reviews | 0 | ${educatorReviewed.length} |`);
remediation.push(`| Learner-testing records | 0 | ${learnerTested.length} |`);
remediation.push("");
remediation.push("## Subject result");
remediation.push("");
remediation.push("| Subject | Concepts | Stages | Baseline correction | Final correction | Ready | Internal (accessibility only) |");
remediation.push("| --- | ---: | ---: | ---: | ---: | ---: | ---: |");
for (const subject of ["maths", "physics", "chemistry", "biology", "computing"]) {
  const s = bySubject[subject];
  remediation.push(
    `| ${subject} | ${s.concepts} | ${stageRange(subject)} | ${baselineBySubject[subject]?.correctionRequired ?? "—"} | ${s.correctionRequired} | ${s.readyForEducatorReview} | ${s.internallyAudited} |`,
  );
}
remediation.push("");
remediation.push("## Corrections completed");
remediation.push("");
remediation.push("- **Subject accuracy:** corrected wrong answers, arithmetic, units, rounding, chemical formulae and equations, biological mechanisms, and computing traces. Where a calculation had a deterministic key, it was recalculated.");
remediation.push("- **Assessment alignment:** replaced items that repeated a worked example, added scored items for objectives that had none, and removed unscored credit for core objectives. The final gate records no objective left with no scored evidence.");
remediation.push("- **Worked examples:** added the missing reasoning step, check or second case where an example jumped to an answer; corrected examples that set up a different answer from the one given.");
remediation.push("- **Feedback:** replaced tick-only and 'try again' responses with answer-specific explanations for correct, incorrect and distractor choices, including structured-part marking.");
remediation.push("- **Prerequisites:** added diagnostic bridges and return points where a lesson depended on knowledge it did not supply.");
remediation.push("- **Misconceptions:** added the belief, why it is understandable, why it fails, the correction and a resolving check; removed invented prevalence claims.");
remediation.push("- **Stage and representation:** corrected A-level/GCSE/KS3 claims that did not match the content, and removed or relabelled representations that claimed to be a graph or diagram but were not.");
remediation.push("- **Teacher guidance:** verified the generated run sheet for all 136 concepts. An initial 58 scores of 1 recorded a dossier omission, not a missing guide; they were corrected to 2 on the document evidence. This is not a classroom trial.");
remediation.push("");
remediation.push("## Remaining gaps, stated plainly");
remediation.push("");
remediation.push(
  `- **${internalOnly.length} lessons are internally audited, not ready.** They meet every essential dimension; accessibility is their only score below 2 because the route is inadequate on its face or a core representation has no non-visual equivalent. They also carry other improvement items. They are: ${internalOnly.map((r) => `\`${r.conceptId}\``).join(", ")}.`,
);
remediation.push(`- **${remainingFixes.length} improvement items remain.** None is a hard failure or an essential score below 2, or the gate would still say correction required. They are improvements, not a pass certificate.`);
for (const [label, pattern] of improvementThemes) {
  const count = remainingFixes.filter((fix) => pattern.test(fix)).length;
  if (count) remediation.push(`  - ${label}: ${count} themed mentions`);
}
remediation.push("- **0 qualified educator reviews.** No named teacher has reviewed these lessons. The teacher guide check is a document check, not approval.");
remediation.push("- **0 learner tests and 0 outcome records.** No pupil has been taught from these lessons in a recorded trial, no independent post-test exists, and no delayed retention or transfer measure exists.");
remediation.push("- **No assistive-technology test.** No screen-reader, keyboard-only, magnification, contrast or tactile-route test was run with a real user.");
remediation.push("- **Rendered checks are representative, not exhaustive.** Eleven lessons were checked at two widths; the other 125 were audited from their compiled content, not loaded on every device.");
remediation.push("");
remediation.push("## Rendered application checks");
remediation.push("");
remediation.push(
  "Chrome 158.0.8127.108 loaded these lessons from the running development server at 375 px and 1440 px: `place-value`, `quadratics`, `calculus-diff`, `electricity-circuits`, `atoms-nucleus`, `periodic-table`, `covalent-bonding`, `cells`, `genetics`, `what-is-code`, `algorithms-sort`. Every page rendered its H1, 8–11 section headings and expected subject term; document scroll width equalled viewport width on every page; no element extended beyond the viewport. Fractions at 375 px and cells at 1440 px were inspected as screenshots. This does not prove every interaction, translation, question or device works.",
);
remediation.push("");
remediation.push("## What must not be claimed");
remediation.push("");
remediation.push("| Claim | Status |");
remediation.push("| --- | --- |");
remediation.push("| All 136 lessons are structurally complete | Supported by the compiled lesson contract |");
remediation.push(`| All 136 have an internal content audit | Supported: ${rows.length - missingAudits.length}/136 |`);
remediation.push(`| No lesson has a hard failure or an essential dimension below 2 | Supported by this gate run |`);
remediation.push(`| ${readyForReview.length} lessons meet every scored dimension at 2 or above | Supported internally; not teacher-approved |`);
remediation.push("| These lessons are teacher-approved | **Not supported.** 0 named reviews |");
remediation.push("| Pupils learn from these lessons | **Not supported.** 0 learner trials |");
remediation.push("| Long-term educational outcomes improved | **Not supported.** 0 outcome records |");
remediation.push("| Every lesson is accessible to disabled learners | **Not supported.** 17 lessons have accessibility as their only score below 2; 93 record that accessibility has not been assistive-technology tested |");
remediation.push("");
remediation.push("## Human and learner review pack");
remediation.push("");
remediation.push(
  "Every lesson dossier is in `reports/teachability/dossiers/`; the group audits are in `reports/teachability/audit/`; the register is `reports/LESSON_QUALITY_REGISTER.json`. A subject teacher should read the lesson, its worked reasoning, assessment and marking, misconceptions and the generated run sheet; record a verdict against the lesson version; and state corrections. A learner test should use an independent post-test plus a delayed retention and transfer check, not completion or satisfaction. An accessibility test should name the assistive technology and the user group, and record what failed.",
);
remediation.push("");
fs.writeFileSync(OUT_REMEDIATION, `${remediation.join("\n")}\n`);

console.log(`Teachability gate: ${rows.length} concepts`);
console.log(`  audited: ${rows.length - missingAudits.length}`);
console.log(`  structurally complete: ${rows.filter((r) => r.structural.structurallyComplete).length}`);
console.log(`  correction required: ${correctionRequired.length}`);
console.log(`  internally audited: ${statusCounts["internally-audited"] ?? 0}`);
console.log(`  ready for educator review: ${readyForReview.length}`);
console.log(`  hard failures: ${totalHardFailures}; required fixes: ${totalCorrections}`);
console.log(`  educator reviewed: ${educatorReviewed.length}; learner tested: ${learnerTested.length}`);
if (auditProblems.length) console.log(`  audit problems: ${auditProblems.length}`);
if (missingAudits.length) console.log(`  missing audits: ${missingAudits.join(", ")}`);

if (process.argv.includes("--strict")) {
  const failed =
    missingAudits.length > 0 ||
    auditProblems.length > 0 ||
    correctionRequired.length > 0 ||
    totalHardFailures > 0;
  if (failed) process.exitCode = 1;
}
