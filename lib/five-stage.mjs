// OpenMind five-stage method: pure, deterministic, offline marking.
//
// There is no model, network call or keyword scorer in this file. Free writing
// is never passed to markQuestion: only authored choice and multi-select probes
// are marked. A seal is always derived from the recorded probe attempts.
export const FIVE_STAGE_SCHEMA = "openmind.five-stage/1";
export const TOPIC_SCHEMA = "openmind.topic/1.0";
export const CURRICULUM_SCHEMA = "openmind.curriculum/1.0";
export const FIGURE_SCHEMA = "openmind.figure/1.0";
export const PROVE_ITEMS = 5;
export const PROVE_FIRST_TRY_TO_OPEN_TEACH = 4;
export const DEFEND_ROUNDS = 3;

/** A fresh, device-local record. `topicVersion` invalidates an old seal when content changes. */
export function emptyProgress(topicVersion) {
  return {
    v: 1,
    topicVersion,
    prove: { run: { items: {} }, history: [] },
    teach: { draft: "", draftSubmitted: false, probes: {} },
    defend: { rounds: {} },
  };
}

/** Parse storage without trusting its shapes. Anything stale or malformed starts fresh. */
export function restoreProgress(raw, topicVersion) {
  try {
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!parsed || parsed.v !== 1 || parsed.topicVersion !== topicVersion) return emptyProgress(topicVersion);
    const base = emptyProgress(topicVersion);
    if (!parsed.prove || typeof parsed.prove !== "object" || !parsed.prove.run) return base;
    base.prove = {
      run: { items: parsed.prove.run.items && typeof parsed.prove.run.items === "object" ? parsed.prove.run.items : {} },
      history: Array.isArray(parsed.prove.history) ? parsed.prove.history : [],
    };
    base.teach = {
      draft: typeof parsed.teach?.draft === "string" ? parsed.teach.draft : "",
      draftSubmitted: parsed.teach?.draftSubmitted === true,
      probes: parsed.teach?.probes && typeof parsed.teach.probes === "object" ? parsed.teach.probes : {},
    };
    base.defend = {
      rounds: parsed.defend?.rounds && typeof parsed.defend.rounds === "object" ? parsed.defend.rounds : {},
    };
    return base;
  } catch {
    return emptyProgress(topicVersion);
  }
}

/** Mark one authored probe. `answer` is an option index for choice, or an array of indices for multi. */
export function markQuestion(question, answer) {
  const options = Array.isArray(question?.options) ? question.options : [];
  const selected = Array.isArray(answer)
    ? [...new Set(answer.filter((n) => Number.isInteger(n) && n >= 0 && n < options.length))].sort((a, b) => a - b)
    : Number.isInteger(answer) && answer >= 0 && answer < options.length
      ? [answer]
      : [];
  const required = [];
  for (let i = 0; i < options.length; i += 1) if (options[i]?.correct === true) required.push(i);
  const missing = required.filter((i) => !selected.includes(i));
  const extra = selected.filter((i) => options[i]?.correct !== true);
  return {
    correct: selected.length === required.length && missing.length === 0 && extra.length === 0,
    selected,
    required,
    missing,
    extra,
  };
}

/** First-try count in the current Prove run. Retries do not change it. */
export function firstTryCorrectCount(prove) {
  const items = prove?.run?.items ?? {};
  return Object.values(items).filter((record) => record?.first?.correct === true).length;
}

/** Whether one Prove idea is secure: right first try, or right on a parallel retry. */
export function ideaRepaired(record) {
  return record?.first?.correct === true || (Array.isArray(record?.retry) && record.retry.some((attempt) => attempt?.correct === true));
}

/**
 * Prove clears only when at least four of five ideas were right first try AND
 * every missed idea has been repaired on its parallel retry.
 */
export function provePassed(topic, progress) {
  const items = topic?.prove?.items ?? [];
  const records = progress?.prove?.run?.items ?? {};
  const firstTryCorrect = firstTryCorrectCount(progress?.prove);
  const repaired = items.length > 0 && items.every((item) => ideaRepaired(records[item.id]));
  return {
    passed: items.length === PROVE_ITEMS && firstTryCorrect >= PROVE_FIRST_TRY_TO_OPEN_TEACH && repaired,
    firstTryCorrect,
    repaired,
    total: items.length,
  };
}

/** Start a fresh Prove run. The old run stays in history, so first-try evidence is never erased. */
export function startNewProveRun(progress) {
  const old = progress?.prove?.run?.items ?? {};
  const history = Array.isArray(progress?.prove?.history) ? progress.prove.history : [];
  const record = Object.keys(old).length > 0
    ? [...history, { items: old, firstTryCorrect: Object.values(old).filter((r) => r?.first?.correct === true).length }]
    : history;
  return { ...progress, prove: { run: { items: {} }, history: record } };
}

/** Free writing is deliberately absent from this calculation. Only probes carry the Teach gate. */
export function teachPassed(topic, progress) {
  const probes = topic?.teach?.probes ?? [];
  const records = progress?.teach?.probes ?? {};
  return {
    passed: probes.length > 0 && probes.every((probe) => Array.isArray(records[probe.id]?.tries) && records[probe.id].tries.some((t) => t?.correct === true)),
    solved: probes.filter((probe) => records[probe.id]?.tries?.some((t) => t?.correct === true)).length,
    total: probes.length,
  };
}

export function defendPassed(topic, progress) {
  const rounds = topic?.defend?.rounds ?? [];
  const records = progress?.defend?.rounds ?? {};
  return {
    passed: rounds.length === DEFEND_ROUNDS && rounds.every((round) => Array.isArray(records[round.id]?.tries) && records[round.id].tries.some((t) => t?.correct === true)),
    solved: rounds.filter((round) => records[round.id]?.tries?.some((t) => t?.correct === true)).length,
    total: rounds.length,
  };
}

/**
 * The seal is derived, never stored as authority. A stale topic version cannot
 * keep an old seal. Draft text, keyword matches and `sealed: true` in storage
 * are all ignored.
 */
export function deriveSeal(topic, progress) {
  const versionMatches = progress?.v === 1 && progress?.topicVersion === topic?.version;
  const prove = provePassed(topic, progress);
  const teach = teachPassed(topic, progress);
  const defend = defendPassed(topic, progress);
  return {
    sealed: versionMatches && prove.passed && teach.passed && defend.passed,
    versionMatches,
    version: topic?.version ?? null,
    prove,
    teach,
    defend,
  };
}

/**
 * Working-at shows a grade only when the curriculum names a sourced grade
 * mapping and enough of that curriculum is authored. Otherwise it shows
 * coverage alone.
 */
export function workingAt(curriculum, authoredTopics) {
  const mapping = curriculum?.gradeMapping;
  const hasSourcedMapping = !!mapping && typeof mapping.grade === "string" && typeof mapping.sourceRef === "string" && mapping.sourceRef.trim().length > 0;
  const required = hasSourcedMapping && Number.isInteger(mapping.topicsRequired) ? mapping.topicsRequired : Infinity;
  const enough = hasSourcedMapping && authoredTopics >= required;
  return {
    showsGrade: enough,
    grade: enough ? mapping.grade : null,
    coverage: authoredTopics,
    required: hasSourcedMapping ? required : null,
    sourceRef: enough ? mapping.sourceRef : null,
  };
}

function questionProblems(question, at) {
  const problems = [];
  if (!question || typeof question !== "object") return [`${at}: missing question`];
  if (typeof question.id !== "string" || !question.id.trim()) problems.push(`${at}: missing id`);
  if (typeof question.prompt !== "string" || !question.prompt.trim()) problems.push(`${at}: missing prompt`);
  if (question.kind !== "choice" && question.kind !== "multi") problems.push(`${at}: kind must be choice or multi`);
  if (typeof question.explanation !== "string" || !question.explanation.trim()) problems.push(`${at}: missing explanation`);
  const options = Array.isArray(question.options) ? question.options : [];
  if (options.length < 3) problems.push(`${at}: at least three options are required`);
  const correct = options.filter((option) => option?.correct === true).length;
  if (question.kind === "choice" && correct !== 1) problems.push(`${at}: a choice question needs exactly one correct option`);
  if (question.kind === "multi") {
    if (correct < 2) problems.push(`${at}: a multi-select question needs at least two correct options`);
    if (correct === options.length) problems.push(`${at}: a multi-select question needs at least one distractor`);
  }
  options.forEach((option, index) => {
    if (typeof option?.text !== "string" || !option.text.trim()) problems.push(`${at}: option ${index} has no text`);
    if (typeof option?.why !== "string" || !option.why.trim()) problems.push(`${at}: option ${index} has no authored feedback`);
  });
  return problems;
}

/** Validate an authored topic's structure. This checks the schema, not the subject accuracy. */
export function validateTopic(topic) {
  const problems = [];
  if (!topic || typeof topic !== "object") return ["topic is not an object"];
  if (topic.schema !== TOPIC_SCHEMA) problems.push(`topic schema must be ${TOPIC_SCHEMA}`);
  for (const key of ["id", "curriculumId", "title", "version", "sourceRef", "claim"]) {
    if (typeof topic[key] !== "string" || !topic[key].trim()) problems.push(`topic.${key} is required`);
  }
  if (!Array.isArray(topic.learn?.sections) || topic.learn.sections.length < 3) problems.push("learn.sections needs at least three sections");
  if (!Array.isArray(topic.sources) || topic.sources.length === 0) problems.push("at least one source is required");
  for (const [i, source] of (topic.sources ?? []).entries()) {
    if (typeof source?.title !== "string" || !source.title.trim()) problems.push(`sources[${i}]: title is required`);
    if (typeof source?.url !== "string" || !/^https:\/\//.test(source.url)) problems.push(`sources[${i}]: an https URL is required`);
  }
  const ids = new Set();
  const addQuestion = (question, at) => {
    for (const problem of questionProblems(question, at)) problems.push(problem);
    if (ids.has(question?.id)) problems.push(`${at}: duplicate id ${question?.id}`);
    ids.add(question?.id);
  };
  const proveItems = topic.prove?.items;
  if (!Array.isArray(proveItems) || proveItems.length !== PROVE_ITEMS) problems.push(`prove.items must contain exactly ${PROVE_ITEMS} questions`);
  for (const [i, item] of (Array.isArray(proveItems) ? proveItems : []).entries()) {
    const at = `prove.items[${i}]`;
    addQuestion(item, at);
    if (typeof item?.level !== "string" || !item.level.trim()) problems.push(`${at}: level is required`);
    if (typeof item?.commandWord !== "string" || !item.commandWord.trim()) problems.push(`${at}: commandWord is required`);
    if (!Array.isArray(item?.points) || item.points.length === 0) problems.push(`${at}: points are required`);
    if (typeof item?.reteach !== "string" || !item.reteach.trim()) problems.push(`${at}: reteach is required`);
    addQuestion(item?.retryQuestion, `${at}.retryQuestion`);
    if (item?.retryQuestion?.id === item?.id) problems.push(`${at}: retryQuestion needs its own id`);
    if (item?.retryQuestion?.prompt === item?.prompt) problems.push(`${at}: retryQuestion must be a parallel question, not the same prompt`);
  }
  const probes = topic.teach?.probes;
  if (!Array.isArray(probes) || probes.length < 2) problems.push("teach.probes needs at least two checkable probes");
  for (const [i, probe] of (Array.isArray(probes) ? probes : []).entries()) {
    addQuestion(probe, `teach.probes[${i}]`);
    if (typeof probe?.reteach !== "string" || !probe.reteach.trim()) problems.push(`teach.probes[${i}]: reteach is required`);
  }
  if (typeof topic.teach?.draftPrompt !== "string" || !topic.teach.draftPrompt.trim()) problems.push("teach.draftPrompt is required");
  if (typeof topic.teach?.draftNotice !== "string" || !topic.teach.draftNotice.trim()) problems.push("teach.draftNotice is required");
  if (typeof topic.defend?.claim !== "string" || !topic.defend.claim.trim()) problems.push("defend.claim is required");
  const descriptors = topic.defend?.descriptors;
  if (!Array.isArray(descriptors) || descriptors.length === 0) problems.push("defend.descriptors are required");
  const descriptorIds = new Set((descriptors ?? []).map((d) => d.id));
  for (const [i, d] of (descriptors ?? []).entries()) {
    if (typeof d?.id !== "string" || !d.id || typeof d?.text !== "string" || !d.text.trim()) problems.push(`defend.descriptors[${i}] needs an id and text`);
  }
  const rounds = topic.defend?.rounds;
  if (!Array.isArray(rounds) || rounds.length !== DEFEND_ROUNDS) problems.push(`defend.rounds must contain exactly ${DEFEND_ROUNDS} rounds`);
  for (const [i, round] of (Array.isArray(rounds) ? rounds : []).entries()) {
    const at = `defend.rounds[${i}]`;
    addQuestion(round, at);
    for (const key of ["opponent", "objection", "task", "reteach"]) {
      if (typeof round?.[key] !== "string" || !round[key].trim()) problems.push(`${at}: ${key} is required`);
    }
    if (!Array.isArray(round?.descriptorIds) || round.descriptorIds.length === 0) problems.push(`${at}: descriptorIds are required`);
    for (const id of round?.descriptorIds ?? []) if (!descriptorIds.has(id)) problems.push(`${at}: unknown descriptor ${id}`);
  }
  if (topic.figureId !== null && typeof topic.figureId !== "string") problems.push("figureId must be null or a shared figure id");
  return problems;
}

export function validateCurriculum(curriculum) {
  const problems = [];
  if (!curriculum || typeof curriculum !== "object") return ["curriculum is not an object"];
  if (curriculum.schema !== CURRICULUM_SCHEMA) problems.push(`curriculum schema must be ${CURRICULUM_SCHEMA}`);
  for (const key of ["id", "title", "sourceRef", "jurisdiction", "qualification"]) {
    if (typeof curriculum[key] !== "string" || !curriculum[key].trim()) problems.push(`curriculum.${key} is required`);
  }
  if (!Array.isArray(curriculum.topics) || curriculum.topics.length === 0) problems.push("curriculum.topics is required");
  const mapping = curriculum.gradeMapping;
  if (mapping !== null) {
    if (!mapping || typeof mapping !== "object") problems.push("gradeMapping must be null or an object");
    else {
      if (typeof mapping.grade !== "string" || !mapping.grade.trim()) problems.push("gradeMapping.grade is required");
      if (typeof mapping.sourceRef !== "string" || !mapping.sourceRef.trim()) problems.push("gradeMapping.sourceRef is required");
      if (!Number.isInteger(mapping.topicsRequired) || mapping.topicsRequired < 1) problems.push("gradeMapping.topicsRequired must be a positive integer");
    }
  }
  for (const [i, item] of (curriculum.topics ?? []).entries()) {
    if (typeof item?.id !== "string" || !item.id) problems.push(`topics[${i}]: id is required`);
    if (typeof item?.path !== "string" || !item.path.endsWith(".json")) problems.push(`topics[${i}]: path must be a JSON path`);
  }
  return problems;
}

export function validateFigure(figure) {
  const problems = [];
  if (!figure || typeof figure !== "object") return ["figure is not an object"];
  if (figure.schema !== FIGURE_SCHEMA) problems.push(`figure schema must be ${FIGURE_SCHEMA}`);
  for (const key of ["id", "title", "caption", "attribution"]) {
    if (typeof figure[key] !== "string" || !figure[key].trim()) problems.push(`figure.${key} is required`);
  }
  if (!Array.isArray(figure.columns) || figure.columns.length < 2) problems.push("figure.columns needs at least two columns");
  if (!Array.isArray(figure.rows) || figure.rows.length === 0) problems.push("figure.rows is required");
  for (const [i, row] of (figure.rows ?? []).entries()) {
    if (!Array.isArray(row) || row.length !== (figure.columns ?? []).length) problems.push(`figure.rows[${i}] must match the columns`);
  }
  return problems;
}
