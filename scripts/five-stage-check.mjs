#!/usr/bin/env node
// Focused gate for the five-stage method. No model, network or textbook truth
// claim: this checks schema, deterministic marking, gates, seal derivation,
// version invalidation and the grade-honesty rule.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  deriveSeal,
  emptyProgress,
  firstTryCorrectCount,
  ideaRepaired,
  markQuestion,
  provePassed,
  restoreProgress,
  startNewProveRun,
  teachPassed,
  defendPassed,
  validateCurriculum,
  validateFigure,
  validateTopic,
  workingAt,
} from "../lib/five-stage.mjs";

const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const readJson = (relative) => JSON.parse(fs.readFileSync(path.join(root, relative), "utf8"));
let passed = 0;
const failures = [];
function check(condition, message) {
  if (condition) passed += 1;
  else failures.push(message);
}
function eq(actual, expected, message) {
  check(JSON.stringify(actual) === JSON.stringify(expected), `${message} (got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)})`);
}
function correctAnswer(question) {
  return question.kind === "choice"
    ? question.options.findIndex((option) => option.correct === true)
    : question.options.map((option, index) => (option.correct === true ? index : -1)).filter((index) => index >= 0);
}
function wrongAnswer(question) {
  const index = question.options.findIndex((option) => option.correct !== true);
  check(index >= 0, `${question.id}: needs a distractor for the wrong-answer test`);
  return index;
}
function recordFirst(progress, question, correct) {
  const mark = markQuestion(question, correct ? correctAnswer(question) : wrongAnswer(question));
  const existing = progress.prove.run.items[question.id] ?? {};
  progress.prove.run.items[question.id] = { ...existing, first: { selected: mark.selected, correct: mark.correct } };
  return mark;
}
function recordRetry(progress, item, correct) {
  const mark = markQuestion(item.retryQuestion, correct ? correctAnswer(item.retryQuestion) : wrongAnswer(item.retryQuestion));
  const existing = progress.prove.run.items[item.id] ?? {};
  const retry = Array.isArray(existing.retry) ? existing.retry : [];
  progress.prove.run.items[item.id] = { ...existing, retry: [...retry, { selected: mark.selected, correct: mark.correct }] };
  return mark;
}
function solveProbes(topic, progress) {
  for (const probe of topic.teach.probes) progress.teach.probes[probe.id] = { tries: [{ selected: correctAnswer(probe), correct: true }] };
}
function solveRounds(topic, progress) {
  for (const round of topic.defend.rounds) progress.defend.rounds[round.id] = { tries: [{ selected: correctAnswer(round), correct: true }] };
}
function fullPass(topic, progress) {
  topic.prove.items.forEach((item) => recordFirst(progress, item, true));
  solveProbes(topic, progress);
  solveRounds(topic, progress);
  return progress;
}

// 1. Data files load, validate and cross-reference.
const curriculumIds = ["cambridge-igcse-biology-0610", "cbse-class-x-mathematics", "ngss-hs-ls1-5"];
const topics = [];
const curricula = [];
for (const id of curriculumIds) {
  const base = `content/curricula/${id}`;
  const curriculum = readJson(`${base}/curriculum.json`);
  curricula.push(curriculum);
  eq(validateCurriculum(curriculum), [], `${id}: curriculum schema`);
  for (const entry of curriculum.topics) {
    const topic = readJson(`${base}/${entry.path}`);
    topics.push(topic);
    eq(validateTopic(topic), [], `${topic.id}: topic schema`);
    check(topic.curriculumId === id, `${topic.id}: curriculumId matches its folder`);
    check(curriculum.topics.some((t) => t.id === topic.id), `${topic.id}: listed in curriculum topics`);
    check(topic.prove.items.length === 5, `${topic.id}: five prove questions`);
    check(topic.defend.rounds.length === 3, `${topic.id}: three defend rounds`);
    check(topic.teach.probes.length >= 2, `${topic.id}: at least two teach probes`);
    if (topic.figureId) {
      const figure = readJson(`content/figures/${topic.figureId}.json`);
      eq(validateFigure(figure), [], `${topic.id}: figure schema`);
      check(Array.isArray(figure.rows) && figure.rows.length > 0, `${topic.id}: figure has data rows`);
    }
  }
}
check(topics.length === 3, "exactly three proof topics are shipped");
check(new Set(topics.map((t) => t.id)).size === 3, "topic ids are unique");
check(curricula.every((c) => c.gradeMapping === null), "no grade claim is made without a sourced mapping");

// 2. Deterministic marking: choice and multi, including partial and invalid answers.
{
  const choice = { options: [{ correct: false, text: "a", why: "w" }, { correct: true, text: "b", why: "w" }, { correct: false, text: "c", why: "w" }] };
  eq(markQuestion(choice, 1).correct, true, "choice: correct index passes");
  eq(markQuestion(choice, 0).correct, false, "choice: distractor fails");
  eq(markQuestion(choice, 99).correct, false, "choice: out-of-range fails");
  eq(markQuestion(choice, []).correct, false, "choice: empty answer fails");
  const multi = { options: [{ correct: true, text: "a", why: "w" }, { correct: true, text: "b", why: "w" }, { correct: false, text: "c", why: "w" }, { correct: false, text: "d", why: "w" }] };
  const good = markQuestion(multi, [1, 0]);
  eq(good.correct, true, "multi: both correct options pass in any order");
  eq(good.selected, [0, 1], "multi: selected is sorted and deduplicated");
  const partial = markQuestion(multi, [0]);
  eq(partial.correct, false, "multi: partial selection fails");
  eq(partial.missing, [1], "multi: missing correct option is reported");
  const withExtra = markQuestion(multi, [0, 1, 2]);
  eq(withExtra.correct, false, "multi: extra distractor fails");
  eq(withExtra.extra, [2], "multi: extra option is reported");
  eq(markQuestion(multi, [0, 1, 1]).correct, true, "multi: duplicate selection is ignored");
  eq(markQuestion(multi, [0, 9, 1]).correct, true, "multi: out-of-range selection is ignored");
}

// 3. Prove gates, first-try preservation and parallel retry.
for (const topic of topics) {
  let progress = emptyProgress(topic.version);
  for (let i = 0; i < 4; i += 1) recordFirst(progress, topic.prove.items[i], true);
  recordFirst(progress, topic.prove.items[4], false);
  eq(provePassed(topic, progress).passed, false, `${topic.id}: 4/5 with an unrepaired miss does not pass`);
  check(provePassed(topic, progress).repaired === false, `${topic.id}: unrepaired miss is reported`);
  eq(firstTryCorrectCount(progress.prove), 4, `${topic.id}: first-try count stays 4 after a wrong first try`);
  recordRetry(progress, topic.prove.items[4], true);
  eq(ideaRepaired(progress.prove.run.items[topic.prove.items[4].id]), true, `${topic.id}: a correct parallel retry repairs the idea`);
  const afterRepair = provePassed(topic, progress);
  eq(afterRepair.passed, true, `${topic.id}: 4/5 first try plus repair opens Teach`);
  eq(afterRepair.firstTryCorrect, 4, `${topic.id}: repair does not rewrite first-try evidence`);
  check(deriveSeal(topic, progress).sealed === false, `${topic.id}: proof alone does not seal`);

  let three = emptyProgress(topic.version);
  for (let i = 0; i < 3; i += 1) recordFirst(three, topic.prove.items[i], true);
  for (let i = 3; i < 5; i += 1) recordFirst(three, topic.prove.items[i], false);
  recordRetry(three, topic.prove.items[3], true);
  recordRetry(three, topic.prove.items[4], true);
  eq(provePassed(topic, three).passed, false, `${topic.id}: 3/5 first try plus repairs still needs another run`);
  eq(provePassed(topic, three).repaired, true, `${topic.id}: all ideas repaired but first-try gate still closed`);
  const rerun = startNewProveRun(three);
  eq(rerun.prove.history.length, 1, `${topic.id}: a new run preserves the old run in history`);
  eq(rerun.prove.history[0].firstTryCorrect, 3, `${topic.id}: old first-try count is preserved`);
  check(Object.keys(rerun.prove.run.items).length === 0, `${topic.id}: new run starts empty`);
  eq(provePassed(topic, rerun).passed, false, `${topic.id}: new run does not inherit a pass`);
  for (const item of topic.prove.items) recordFirst(rerun, item, true);
  eq(provePassed(topic, rerun).passed, true, `${topic.id}: 5/5 first try passes`);
}

// 4. Draft is unscored. The seal comes only from checkable probes and rounds.
for (const topic of topics) {
  let progress = emptyProgress(topic.version);
  for (const item of topic.prove.items) recordFirst(progress, item, true);
  progress.teach.draft = "energy food soil ".repeat(100);
  eq(teachPassed(topic, progress).passed, false, `${topic.id}: prose with keywords cannot pass Teach`);
  eq(deriveSeal(topic, progress).sealed, false, `${topic.id}: prose cannot seal`);
  solveProbes(topic, progress);
  progress.teach.draft = "";
  eq(teachPassed(topic, progress).passed, true, `${topic.id}: solved probes pass Teach with an empty draft`);
  eq(deriveSeal(topic, progress).sealed, false, `${topic.id}: prove and teach without defend cannot seal`);
  solveRounds(topic, progress);
  const seal = deriveSeal(topic, progress);
  eq(seal.sealed, true, `${topic.id}: prove + teach probes + defend seals`);
  check(seal.versionMatches === true && seal.version === topic.version, `${topic.id}: seal carries the topic version`);
  check(seal.prove.firstTryCorrect === 5, `${topic.id}: seal reports the first-try evidence`);
  progress.teach.draft = "unrelated words only";
  eq(deriveSeal(topic, progress).sealed, true, `${topic.id}: changing the draft does not change the seal`);
  progress.topicVersion = "old-version";
  eq(deriveSeal(topic, progress).sealed, false, `${topic.id}: stale topic version invalidates the seal`);
  progress = fullPass(topic, emptyProgress(topic.version));
  const forged = { ...progress, sealed: true, teach: { ...progress.teach, probes: {} } };
  eq(deriveSeal(topic, forged).sealed, false, `${topic.id}: a stored sealed flag and missing probes cannot seal`);
  const missingOneRound = emptyProgress(topic.version);
  for (const item of topic.prove.items) recordFirst(missingOneRound, item, true);
  solveProbes(topic, missingOneRound);
  solveRounds(topic, missingOneRound);
  delete missingOneRound.defend.rounds[topic.defend.rounds[0].id];
  eq(defendPassed(topic, missingOneRound).passed, false, `${topic.id}: one missing defend round fails`);
  eq(deriveSeal(topic, missingOneRound).sealed, false, `${topic.id}: one missing defend round blocks the seal`);
}

// 5. Storage restores only matching versions, and malformed data fails safe.
{
  const topic = topics[0];
  const fresh = emptyProgress(topic.version);
  fresh.teach.draft = "kept";
  eq(restoreProgress(JSON.stringify(fresh), topic.version).teach.draft, "kept", "matching progress is restored");
  eq(restoreProgress("{not json", topic.version).teach.draft, "", "malformed storage starts fresh");
  eq(restoreProgress(JSON.stringify({ ...fresh, topicVersion: "other" }), topic.version).teach.draft, "", "other-version storage starts fresh");
  eq(restoreProgress(JSON.stringify({ ...fresh, v: 9 }), topic.version).teach.draft, "", "invalid storage version starts fresh");
}

// 6. Grade honesty: coverage only unless a sourced mapping has enough coverage.
{
  const noMapping = curricula[0];
  const coverageOnly = workingAt(noMapping, 1);
  eq(coverageOnly.showsGrade, false, "no sourced mapping: grade is not shown");
  eq(coverageOnly.grade, null, "no sourced mapping: grade is null");
  eq(coverageOnly.coverage, 1, "no sourced mapping: coverage is still shown");
  const mapped = { gradeMapping: { grade: "Grade 10", sourceRef: "Example syllabus p. 4", topicsRequired: 3 } };
  eq(workingAt(mapped, 2).showsGrade, false, "sourced mapping with too little coverage: no grade");
  const enough = workingAt(mapped, 3);
  eq(enough.showsGrade, true, "sourced mapping with enough coverage: grade is shown");
  eq(enough.grade, "Grade 10", "sourced mapping: grade value is returned");
  eq(enough.sourceRef, "Example syllabus p. 4", "sourced mapping: source is carried with the grade");
  eq(workingAt({ gradeMapping: { grade: "Grade 10", sourceRef: "", topicsRequired: 1 } }, 5).showsGrade, false, "unsourced mapping: no grade");
}

// 7. The answer key is never hidden in a prose field: only option.correct marks.
{
  const topic = topics[0];
  const item = topic.prove.items[0];
  check(item.options.some((o) => o.why && o.why.trim()), "each option carries authored feedback");
  check(!("keywords" in (topic.teach ?? {})), "teach has no keyword scorer");
  check(!("model" in (topic.teach ?? {})), "teach has no model call");
}

if (failures.length) {
  console.error(`five-stage-check: ${failures.length} FAILED, ${passed} passed`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}
console.log(`five-stage-check: ${passed} checks passed across ${topics.length} topics`);
