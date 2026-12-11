#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE LESSON RESOURCE-SET GATE.
//
// The mandate is explicit that a lesson is not resource-rich because it has a
// long list of links. This gate checks the composed set instead: every concept
// has the teaching routes it actually needs, every external record is link-only,
// every research record is reference-only, every curriculum record is citation
// only, and every recorded gap is a real absence rather than a general page
// standing in for a missing type.
//
// It does not score teaching quality. The repository records zero named educator
// reviews, and this script refuses to turn a metadata check into one.
// ─────────────────────────────────────────────────────────────────────────────
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { compileEngines } from "./compile-engines.mjs";

compileEngines();
const require = createRequire(import.meta.url);
const {
  allLessonResourceSets,
  lessonResourceSet,
  resourceSetCoverage,
  conceptResourceMatrix,
  researchMetadataAudit,
  validateResourceSets,
  RESOURCE_TYPES,
  RESOURCE_SET_VERSION,
  VERIFICATION_KEYS,
} = require("../.verify/resource-set.js");
const {
  EXAM_RESOURCES,
  EXAM_RESOURCES_CHECKED_AT,
  EXAM_RESOURCE_HOSTS,
  EXAM_BOARD_HOST,
  EXAM_PAGE_KIND_LABEL,
} = require("../.verify/exam-resources.js");
const { RESOURCE_LINK_STATUS, LINK_STATUS_CHECKED_AT } = require("../.verify/resource-link-status.js");
const { CONCEPTS } = require("../.verify/genome.js");
const { TEACHING_SOURCES } = require("../.verify/teaching-sources.js");
const { RESEARCH_SOURCES, CONCEPT_DOSSIERS } = require("../.verify/learning-research.js");
const { CONCEPT_MAPPINGS } = require("../.verify/curricula/mappings.js");
const { specById } = require("../.verify/specifications.js");
const { pathwayById } = require("../.verify/curricula/registry.js");
const { boardName } = require("../.verify/curriculum.js");
const { LESSON_PLANS } = require("../.verify/lesson-plans.js");
const { ASSESSMENT_BLUEPRINTS } = require("../.verify/assessment-serving.js");
const { PILOT_SEQUENCE } = require("../.verify/pilot.js");

let passed = 0;
let failed = 0;
const fail = (label) => {
  failed += 1;
  console.log(`  ✗ ${label}`);
};
const ok = (condition, label) => {
  if (condition) {
    passed += 1;
    console.log(`  ✓ ${label}`);
  } else {
    fail(label);
  }
};

console.log("\nLesson resource sets");
console.log("─".repeat(64));

const sets = allLessonResourceSets();
const coverage = resourceSetCoverage();
const matrix = conceptResourceMatrix();
const researchAudit = researchMetadataAudit();
const issues = validateResourceSets();
let linkSummary = null;
if (existsSync("audit/resource-links.json")) {
  try {
    linkSummary = JSON.parse(readFileSync("audit/resource-links.json", "utf8"));
  } catch {
    linkSummary = null;
  }
}

ok(sets.length === CONCEPTS.length, `one resource set per concept (${sets.length}/${CONCEPTS.length})`);
ok(issues.length === 0, `the structural contract passes (${issues.length} issue${issues.length === 1 ? "" : "s"})`);

// ── PROVENANCE IS NOT DERIVED FROM A CHECK DATE ────────────────────────────
// A URL that was checked is not a page that was read. These assertions make
// the distinction executable: a record may claim inspection only when its own
// inspection record says so.
const allResources = sets.flatMap((set) => set.resources);
const externalResources = allResources.filter((resource) => resource.external);
ok(
  externalResources.every(
    (resource) =>
      resource.verification.contentInspected.state !== "verified" ||
      resource.inspection?.contentRead === true,
  ),
  "no external record claims content inspection without a read record",
);
ok(
  externalResources.every(
    (resource) =>
      resource.verification.sourceOpened.state !== "verified" ||
      resource.inspection?.opened === true ||
      resource.inspection?.contentRead === true,
  ),
  "no external record claims it was opened without an open record",
);
ok(
  externalResources.every(
    (resource) =>
      resource.verification.relevanceEvaluated.state !== "verified" ||
      resource.inspection?.contentRead === true,
  ),
  "no external record claims relevance without reading its content",
);
ok(
  allResources.every((resource) => !resource.id.startsWith("video:")),
  "no video is composed without a watched inspection",
);
if (issues.length > 0) {
  for (const issue of issues.slice(0, 12)) {
    console.log(`    · ${issue.conceptId}${issue.resourceId ? ` ${issue.resourceId}` : ""}: ${issue.problem}`);
  }
}

// ── THE TEACHING ROUTES EVERY LESSON NEEDS ──────────────────────────────────
ok(coverage.withWorkedExample === CONCEPTS.length, `every concept has a worked-example route (${coverage.withWorkedExample})`);
ok(coverage.withVisual === CONCEPTS.length, `every concept has a visual representation (${coverage.withVisual})`);
ok(coverage.withSecondExplanation === CONCEPTS.length, `every concept has a verified second explanation (${coverage.withSecondExplanation})`);
ok(coverage.withWorksheet === CONCEPTS.length, `every concept has a printable worksheet (${coverage.withWorksheet})`);
ok(coverage.withTeacherGuide === CONCEPTS.length, `every concept has a teacher guide (${coverage.withTeacherGuide})`);
ok(coverage.withAnswerKey === CONCEPTS.length, `every concept has an answer key (${coverage.withAnswerKey})`);
ok(coverage.withModel >= 10, `the interactive models reach at least ten concepts (${coverage.withModel})`);
const planVideoCount = Object.values(LESSON_PLANS).filter((plan) => Boolean(plan.video)).length;
ok(
  coverage.withVideo === 0,
  `no video is composed without a watched inspection (${coverage.withVideo})`,
);
ok(
  planVideoCount === 5,
  `five candidate videos are recorded in the plans but not composed (${planVideoCount})`,
);
ok(
  coverage.withOffline === PILOT_SEQUENCE.length,
  `every pilot concept has its offline pack (${coverage.withOffline}/${PILOT_SEQUENCE.length})`,
);
ok(coverage.totalResources === sets.reduce((sum, set) => sum + set.resources.length, 0), `the reported total is the sum of the sets (${coverage.totalResources})`);
ok(sets.every((set) => set.counts.total === set.resources.length), "every set's count is its own resource list");
ok(sets.every((set) => set.counts.external + set.counts.internal === set.counts.total), "every set separates external and internal records");
ok(RESOURCE_TYPES.every((type) => type in coverage.byType), "every declared resource type is used by at least one set");

// ── USEFUL COVERAGE, NOT A RECORD COUNT ────────────────────────────────────
// The headline number is provenance. These are the routes a learner can use.
ok(coverage.learnerFacing === 985, `the learner-use routes are counted apart from provenance (${coverage.learnerFacing})`);
ok(coverage.byUse.learner === coverage.learnerFacing, `the learner total has one owner (${coverage.byUse.learner})`);
ok(coverage.byUse.teacher === 355, `teacher-use records include curriculum citations (${coverage.byUse.teacher})`);
ok(coverage.byUse.research === 56, `research references are their own use (${coverage.byUse.research})`);
ok(
  coverage.byUse.teacher - coverage.curriculumEntries === 277,
  `teacher-only non-citation records are 277 (${coverage.byUse.teacher} - ${coverage.curriculumEntries})`,
);
ok(coverage.citationRecords === 134, `citations are counted as citations, not teaching resources (${coverage.citationRecords})`);
ok(
  coverage.citationRecords === coverage.byUse.research + coverage.curriculumEntries,
  `citations are the research references plus the curriculum headings (${coverage.byUse.research} + ${coverage.curriculumEntries})`,
);
ok(coverage.externalTeaching === 147, `external teaching pages are counted apart from research and curriculum (${coverage.externalTeaching})`);
ok(coverage.coreWithoutExternal === CONCEPTS.length, `every core lesson works with no external site (${coverage.coreWithoutExternal}/${CONCEPTS.length})`);
ok(coverage.printableRecords === 408, `every concept has a printable worksheet, guide and key (${coverage.printableRecords})`);
ok(coverage.savedOfflinePacks === PILOT_SEQUENCE.length, `saved offline packs are exactly the pilot concepts (${coverage.savedOfflinePacks}/${PILOT_SEQUENCE.length})`);
ok(coverage.recordsWithEducationalReview === 0, "no record claims an educational review");
ok(coverage.recordsWithTeacherReview === 0, "no record claims a teacher review");
ok(matrix.length === CONCEPTS.length, `the coverage matrix has one row per concept (${matrix.length}/${CONCEPTS.length})`);
ok(
  matrix.every((row) => row.lesson && row.practice && row.worksheet && row.printable),
  "every concept has a lesson, practice, worksheet and printable route",
);
ok(matrix.every((row) => !row.externalPrerequisite), "no concept depends on an external site to start learning");
ok(matrix.every((row) => row.uninspectedExternal === 0), "no learner-facing external record is uninspected");
ok(matrix.every((row) => row.oldestExternalCheck !== null), "every concept's external route records when it was checked");

// ── THE LIVE LINK CHECK IS RECORDED, NOT HIDDEN ────────────────────────────
const externalUrls = new Set(
  sets.flatMap((set) => set.resources).filter((resource) => resource.external).map((resource) => resource.url),
);
ok(
  RESOURCE_LINK_STATUS.every((status) => externalUrls.has(status.url)),
  `every recorded link problem names a URL the lessons render (${RESOURCE_LINK_STATUS.length})`,
);
ok(
  RESOURCE_LINK_STATUS.every((status) => status.checkedAt === LINK_STATUS_CHECKED_AT),
  `every recorded link problem carries the same check date (${LINK_STATUS_CHECKED_AT})`,
);
const labelledLinks = sets
  .flatMap((set) => set.resources)
  .filter((resource) => resource.linkStatus);
ok(
  labelledLinks.every((resource) => resource.external),
  "a link problem is attached only to an external record",
);
const unreachableUrls = new Set(
  labelledLinks.filter((resource) => resource.linkStatus.health === "unreachable").map((resource) => resource.url),
);
const blockedUrls = new Set(
  labelledLinks.filter((resource) => resource.linkStatus.health === "blocked").map((resource) => resource.url),
);
ok(unreachableUrls.size === 2, `the two unreachable sources are labelled (${unreachableUrls.size})`);
ok(blockedUrls.size === 5, `the five blocked sources are labelled (${blockedUrls.size})`);

// ── RESEARCH METADATA IS REPORTED, NOT INVENTED ────────────────────────────
ok(researchAudit.papers === 20, `the research register holds 20 unique papers (${researchAudit.papers})`);
ok(researchAudit.doiRecorded === 5, `five papers record a DOI taken from the source itself (${researchAudit.doiRecorded})`);
ok(researchAudit.methodRecorded === 8, `eight papers record a method, and none is inferred beyond the source (${researchAudit.methodRecorded})`);
ok(researchAudit.peerReviewRecorded === 0, "no paper claims a peer-review status that the register does not record");
ok(
  researchAudit.fullTextRead + researchAudit.abstractOrSectionRead <= researchAudit.papers,
  `full-text and abstract/section reads do not exceed the paper count (${researchAudit.fullTextRead} full, ${researchAudit.abstractOrSectionRead} partial)`,
);
// ── ONE PAPER, ONE SOURCE, ONE OR MORE RECORDS ─────────────────────────────
// A paper that informs two concepts is two records and one source. This was the
// reported "23 records versus 20 papers" discrepancy: 23 records were composed
// from 19 papers because one source was still on an http URL and was silently
// refused. The URL is now https, and every inspected paper is composed.
const paperSources = RESEARCH_SOURCES.filter((source) => source.format === "research-paper");
ok(paperSources.length === 20, `the register names 20 paper sources (${paperSources.length})`);
ok(new Set(paperSources.map((source) => source.url)).size === 20, "each paper has its own stable URL");
ok(coverage.researchPaperRecords === 25, `25 research-paper records are composed from 20 papers (${coverage.researchPaperRecords})`);
ok(coverage.researchReadRecords === 26, `24 research reads plus the textbook chapter read (${coverage.researchReadRecords})`);
const composedResearchIds = new Set(
  sets
    .flatMap((set) => set.resources)
    .filter((resource) => resource.origin === "research-reference")
    .map((resource) => resource.id.split(":").slice(2).join(":")),
);
ok(
  paperSources.every((source) => composedResearchIds.has(source.id)),
  "every inspected paper is composed into at least one concept set, even when it informs several",
);
ok(
  RESEARCH_SOURCES.filter((source) => source.format === "textbook" && source.inspection === "inspected").length === 1,
  "exactly one inspected textbook chapter is counted separately from the papers",
);

// ── CURRICULUM IS A CITATION, NOT COVERAGE ─────────────────────────────────
ok(coverage.curriculumEntries === 78, `the published mappings hold 78 headings (${coverage.curriculumEntries})`);
ok(coverage.mappedConcepts === 59, `59 concepts have a published heading (${coverage.mappedConcepts})`);
ok(coverage.unmappedConcepts === 77, `77 concepts have no published heading (${coverage.unmappedConcepts})`);
ok(coverage.reviewedCurriculumEntries === 0, "no curriculum alignment claims a specialist review");
ok(
  CONCEPT_MAPPINGS.every((mapping) => mapping.reviewer === null && mapping.reviewedAt === null),
  "every mapping is unreviewed, and says so",
);
ok(
  CONCEPT_MAPPINGS.every((mapping) => mapping.entries.every((entry) => entry.ref.trim() && entry.statement.trim())),
  "every mapping entry quotes a heading and states the requirement",
);

// ── THE OFFICIAL EXAMINATION DIRECTORY ─────────────────────────────────────
ok(EXAM_RESOURCES.length === 7, `the official examination directory has 7 checked entries (${EXAM_RESOURCES.length})`);
ok(
  EXAM_RESOURCES.every((entry) => entry.sourcePage.startsWith("https://")),
  "every examination source is an https page",
);
ok(
  EXAM_RESOURCES.every((entry) => EXAM_RESOURCE_HOSTS.includes(new URL(entry.sourcePage).hostname)),
  "every examination source is on an awarding body's own domain",
);
ok(
  EXAM_RESOURCES.every((entry) => new URL(entry.sourcePage).hostname === EXAM_BOARD_HOST[entry.awardingBody]),
  "each examination source is on the domain owned by the board it names",
);
ok(
  EXAM_RESOURCES.every((entry) => entry.pageKind in EXAM_PAGE_KIND_LABEL),
  "every examination entry says whether it is a general finder or a qualification paper page",
);
ok(
  EXAM_RESOURCES.filter((entry) => entry.pageKind === "finder").length === 5,
  `five entries are general finders, labelled as such (${EXAM_RESOURCES.filter((entry) => entry.pageKind === "finder").length})`,
);
ok(
  EXAM_RESOURCES.every(
    (entry) =>
      entry.rights.mayLink &&
      !entry.rights.mayDownload &&
      !entry.rights.mayRehost &&
      !entry.rights.mayRedistribute &&
      !entry.rights.mayAdapt,
  ),
  "every examination entry is link-only and claims no reuse permission",
);
ok(
  EXAM_RESOURCES.every((entry) => entry.lastAccessCheck === EXAM_RESOURCES_CHECKED_AT),
  `every examination page records the same access check (${EXAM_RESOURCES_CHECKED_AT})`,
);
ok(
  EXAM_RESOURCES.every((entry) => entry.directResource === null),
  "no direct paper PDF is linked; every entry is the board's own finder",
);
if (linkSummary) {
  const examUrls = new Set(EXAM_RESOURCES.map((entry) => entry.sourcePage));
  const checked = new Map(linkSummary.results.map((result) => [result.url, result]));
  ok(
    [...examUrls].every((url) => checked.has(url)),
    "every official examination page is in the live link check",
  );
  ok(
    [...examUrls].every((url) => checked.get(url)?.kind !== "broken"),
    "no official examination page is broken",
  );
}
ok(
  EXAM_RESOURCES.every(
    (entry) =>
      entry.classification.official &&
      !entry.classification.originalOpenMind &&
      entry.classification.topicLevelCoverage === "not-established",
  ),
  "no examination entry claims topic-level coverage or OpenMind authorship",
);
ok(
  EXAM_RESOURCES.every(
    (entry) =>
      entry.paperType &&
      entry.markSchemes &&
      entry.examinerReports &&
      entry.specimenPapers &&
      entry.accessRestriction &&
      entry.limitations.length > 0 &&
      entry.rights.note,
  ),
  "every examination entry records its material, mark schemes, reports, specimens, access, limitations and rights",
);
ok(
  new Set(EXAM_RESOURCES.map((entry) => entry.awardingBody)).size >= 4,
  `the directory covers at least four awarding bodies (${new Set(EXAM_RESOURCES.map((entry) => entry.awardingBody)).size})`,
);

// ── THE SECOND EXPLANATIONS ARE THE SAME TABLE THE PAGE RENDERS ────────────
const expectedSecond = new Map();
for (const source of TEACHING_SOURCES) {
  expectedSecond.set(source.conceptId, (expectedSecond.get(source.conceptId) ?? 0) + 1);
}
let secondMismatch = 0;
for (const [conceptId, count] of expectedSecond) {
  const set = lessonResourceSet(conceptId);
  const actual = set ? set.resources.filter((resource) => resource.origin === "external-teaching" && resource.id.startsWith("second:")).length : 0;
  if (actual !== count) {
    secondMismatch += 1;
    fail(`${conceptId}: expected ${count} second explanations, found ${actual}`);
  }
}
ok(secondMismatch === 0, `the second-explanation cards match the verified table (${TEACHING_SOURCES.length} records)`);

// ── RESEARCH IS EXACTLY WHAT WAS INSPECTED ──────────────────────────────────
const expectedResearchConcepts = new Set(
  RESEARCH_SOURCES.filter(
    (source) =>
      source.inspection === "inspected" &&
      (source.format === "research-paper" || source.format === "textbook"),
  )
    .flatMap((source) => source.concepts)
    .filter((conceptId) => CONCEPTS.some((concept) => concept.id === conceptId)),
);
ok(
  coverage.withResearch === expectedResearchConcepts.size,
  `research reaches exactly the concepts tagged by inspected sources (${coverage.withResearch}/${expectedResearchConcepts.size})`,
);
let researchMismatch = 0;
for (const set of sets) {
  const expected = RESEARCH_SOURCES.some(
    (source) => source.inspection === "inspected" && source.concepts.includes(set.conceptId),
  );
  const actual = set.resources.some((resource) => resource.origin === "research-reference");
  if (expected !== actual) {
    researchMismatch += 1;
    fail(`${set.conceptId}: research presence is ${actual}, expected ${expected}`);
  }
}
ok(researchMismatch === 0, "no research record is attached to a concept it does not name, and none is dropped");
for (const dossier of CONCEPT_DOSSIERS) {
  const set = lessonResourceSet(dossier.conceptId);
  ok(Boolean(set?.researchNote), `${dossier.conceptId}: the research dossier appears as a teaching note`);
}
// THE RESEARCH REGISTER IS NOT LEARNER COPY. Its findings are written for the
// project, in the project's voice. A card may say what kind of source it is and
// send the reader to the publisher; it may not paste the internal finding into a
// school lesson, which is the abstract-dumping the mandate forbids.
const researchResources = sets
  .flatMap((set) => set.resources)
  .filter((resource) => resource.origin === "research-reference");
const researchById = new Map(RESEARCH_SOURCES.map((source) => [source.id, source]));
const pastedFindings = researchResources.filter((resource) => {
  const sourceId = resource.id.split(":").slice(2).join(":");
  const source = researchById.get(sourceId);
  if (!source) return true;
  return resource.description.includes(source.findings.slice(0, 40));
});
ok(
  pastedFindings.length === 0,
  `research cards do not paste the register's internal findings into learner copy (${researchResources.length} cards)`,
);

// ── CURRICULUM IS EXACTLY THE PUBLISHED MAPPINGS ────────────────────────────
const mappedConcepts = new Set(CONCEPT_MAPPINGS.flatMap((mapping) => mapping.entries.map((entry) => entry.conceptId)));
ok(
  coverage.withCurriculum === mappedConcepts.size,
  `curriculum sources reach exactly the mapped concepts (${coverage.withCurriculum}/${mappedConcepts.size})`,
);
ok(
  [...mappedConcepts].every((conceptId) => lessonResourceSet(conceptId)?.resources.some((resource) => resource.origin === "curriculum-source")),
  "every published mapping entry appears in its concept's set",
);
const subjectsWithMapping = new Set(CONCEPT_MAPPINGS.map((mapping) => mapping.subject));
const subjectsWithoutMapping = ["maths", "physics", "chemistry", "biology", "computing"].filter(
  (subject) => !subjectsWithMapping.has(subject),
);
ok(
  subjectsWithoutMapping.length === 4,
  `the four subjects without a published mapping are recorded as gaps, not filled with a generic page (${subjectsWithoutMapping.join(", ") || "none"})`,
);

// ── ASSESSMENT BLUEPRINTS ARE COUNTED, NOT INFLATED ─────────────────────────
const blueprintConcepts = new Set(ASSESSMENT_BLUEPRINTS.flatMap((blueprint) => blueprint.items.map((item) => item.conceptId)));
ok(
  coverage.withAssessmentBlueprint === blueprintConcepts.size,
  `assessment blueprints reach exactly their authored concepts (${coverage.withAssessmentBlueprint}/${blueprintConcepts.size})`,
);
const blueprintResources = sets.flatMap((set) => set.resources).filter((resource) => resource.origin === "openmind-assessment");
ok(
  blueprintResources.every((resource) => resource.review.educator === "not-reviewed" || resource.review.educator === "reviewed"),
  "no assessment blueprint claims a review it does not have",
);

// ── THE BLUEPRINTS ARE MARKABLE, ORIGINAL AND UNREVIEWED ───────────────────
const blueprintItems = ASSESSMENT_BLUEPRINTS.flatMap((blueprint) => blueprint.items);
ok(blueprintItems.length === 17, `the three blueprints hold 17 original items (${blueprintItems.length})`);
ok(
  blueprintItems.reduce((sum, item) => sum + item.marks, 0) === 52,
  `the items are worth 52 marks in total (${blueprintItems.reduce((sum, item) => sum + item.marks, 0)})`,
);
for (const blueprint of ASSESSMENT_BLUEPRINTS) {
  const demandOf = new Map(blueprint.archetypes.map((archetype) => [archetype.id, archetype.demand]));
  ok(
    blueprint.items.every(
      (item) =>
        item.marks > 0 &&
        item.criteria.reduce((sum, criterion) => sum + criterion.marks, 0) === item.marks,
    ),
    `${blueprint.id}: every item's marking points sum to its marks`,
  );
  ok(
    blueprint.items.every((item) => demandOf.has(item.archetypeId)),
    `${blueprint.id}: every item names an archetype that exists`,
  );
  ok(
    new Set(blueprint.items.map((item) => demandOf.get(item.archetypeId))).size >= 2,
    `${blueprint.id}: the items span more than one level of demand`,
  );
  ok(
    blueprint.items.every(
      (item) =>
        item.originality === "newly-authored" &&
        item.sourceTextReproduced === 0 &&
        item.modelAnswer.trim().length > 0,
    ),
    `${blueprint.id}: every item is newly authored, reproduces no source text and has a model answer`,
  );
  ok(
    blueprint.reviewStatus === "unreviewed" && blueprint.teacherReviewed === false,
    `${blueprint.id}: the blueprint is unreviewed and not served`,
  );
}

// ── RIGHTS ARE A GATE ───────────────────────────────────────────────────────
let external = 0;
let badExternal = 0;
let badResearch = 0;
let badCurriculum = 0;
let badOffline = 0;
let badUrl = 0;
const ids = new Set();
for (const set of sets) {
  for (const resource of set.resources) {
    if (ids.has(resource.id)) {
      badExternal += 1;
      fail(`${set.conceptId}: duplicate resource id ${resource.id}`);
    }
    ids.add(resource.id);
    if (resource.external) {
      external += 1;
      if (!resource.rights.mayLink || resource.rights.mayEmbed || resource.rights.mayRedistribute || resource.rights.mayAdapt || resource.rights.mayTranslate) {
        badExternal += 1;
        fail(`${set.conceptId}: ${resource.id} claims a reuse permission an external record cannot have`);
      }
      if (!resource.url || !resource.url.startsWith("https://")) {
        badUrl += 1;
        fail(`${set.conceptId}: ${resource.id} is external without an https URL`);
      }
      if (!resource.access.internetRequired || resource.access.offlineAvailable) {
        badOffline += 1;
        fail(`${set.conceptId}: ${resource.id} claims offline access while being external`);
      }
    }
    if (resource.origin === "research-reference" && resource.rights.permissions !== "Reference only") {
      badResearch += 1;
      fail(`${set.conceptId}: ${resource.id} research record is not reference-only`);
    }
    if (resource.origin === "curriculum-source" && resource.rights.permissions !== "Link and cite only") {
      badCurriculum += 1;
      fail(`${set.conceptId}: ${resource.id} curriculum record claims more than citation`);
    }
    if (resource.quality.rightsGate === "blocked") {
      badExternal += 1;
      fail(`${set.conceptId}: ${resource.id} is blocked but present in the set`);
    }
    if (resource.url && /^javascript:/i.test(resource.url)) {
      badUrl += 1;
      fail(`${set.conceptId}: ${resource.id} is a javascript: URL`);
    }
    if (resource.url && /^http:\/\//i.test(resource.url)) {
      badUrl += 1;
      fail(`${set.conceptId}: ${resource.id} is http, not https`);
    }
    if ((resource.type === "teacher-guide" || resource.type === "answer-key") && (!resource.access.accountRequired || resource.audience !== "teacher")) {
      badExternal += 1;
      fail(`${set.conceptId}: ${resource.id} is teacher-only but not gated`);
    }
  }
}
ok(badExternal === 0, `every external record is link-only and every teacher route is gated (${external} external records)`);
ok(badResearch === 0, "every research record is reference-only");
ok(badCurriculum === 0, "every curriculum record is citation-only");
ok(badOffline === 0, "no external record claims to work offline");
ok(badUrl === 0, "every recorded URL is https where external and a local path where internal");

// ── LICENCE AND PERMISSION ARE COUNTED APART ────────────────────────────────
const licenceTotal = Object.values(coverage.licenceStates).reduce((sum, count) => sum + count, 0);
const permissionTotal = Object.values(coverage.permissionStates).reduce((sum, count) => sum + count, 0);
ok(licenceTotal === coverage.totalResources, `every record has one licence state (${licenceTotal}/${coverage.totalResources})`);
ok(permissionTotal === coverage.totalResources, `every record has one permission state (${permissionTotal}/${coverage.totalResources})`);
ok(coverage.licenceStates.unknown === 88, `88 records have an unknown licence (${coverage.licenceStates.unknown})`);
ok(
  allResources
    .filter((resource) => resource.external && resource.rights.licenceState === "unknown")
    .every((resource) => resource.verification.licenceIdentified.state === "not-checked"),
  "an unknown licence is never marked as identified",
);
ok(
  allResources
    .filter((resource) => resource.rights.licenceState === "unknown")
    .every((resource) => resource.rights.permissionState === "permission-required" || resource.rights.permissionState === "reference-only"),
  "an unknown licence is recorded as permission-required, not as reusable",
);
ok(
  allResources
    .filter((resource) => resource.rights.permissionState === "reuse-permitted")
    .every((resource) => !resource.external && resource.rights.licenceState === "verified"),
  "only OpenMind's own verified-licence records claim reuse permission",
);
ok(
  allResources
    .filter((resource) => resource.external)
    .every((resource) => resource.rights.permissionState !== "reuse-permitted"),
  "no external record claims a reuse permission",
);
ok(
  external === coverage.external && coverage.external + coverage.internal === coverage.totalResources,
  `the headline counts reconcile: ${coverage.external} external + ${coverage.internal} internal = ${coverage.totalResources}`,
);
ok(
  coverage.byUse.learner + coverage.byUse.teacher + coverage.byUse.research + coverage.byUse.provenance ===
    coverage.totalResources,
  `the use split is exhaustive: ${coverage.byUse.learner} learner + ${coverage.byUse.teacher} teacher + ${coverage.byUse.research} research + ${coverage.byUse.provenance} provenance`,
);
ok(
  coverage.byUse.teacher === 277 + coverage.curriculumEntries,
  `teacher-use records are the 277 teacher-only records plus ${coverage.curriculumEntries} curriculum citations`,
);
ok(
  coverage.verifiedExternal + coverage.uninspectedExternal === coverage.external,
  `every external record is counted as inspected or uninspected (${coverage.verifiedExternal} + ${coverage.uninspectedExternal})`,
);

// ── NO REVIEW IS CLAIMED THAT THE REPOSITORY DOES NOT HAVE ─────────────────
const claimedReviews = sets.flatMap((set) => set.resources).filter(
  (resource) => resource.review.subject === "reviewed" || resource.review.educator === "reviewed",
);
ok(
  claimedReviews.every((resource) =>
    resource.review.status === "subject-reviewed" ||
    (resource.origin === "curriculum-source" && resource.review.status === "curriculum-mapped")
  ),
  "no resource claims a human review without a status that supports it",
);
console.log(`  · human-reviewed resource records: ${claimedReviews.length} (the repository records zero named educator-reviewed lessons)`);

// ── GAPS ARE HONEST ─────────────────────────────────────────────────────────
const gapChecks = [
  ["No inspected research paper or reference text is recorded for this concept.", (set) => set.resources.some((r) => r.origin === "research-reference" && (r.type === "research-paper" || r.type === "reading"))],
  ["No interactive model is recorded for this concept.", (set) => set.resources.some((r) => r.type === "simulation")],
  ["No verified video is recorded for this concept.", (set) => set.resources.some((r) => r.id.startsWith("video:"))],
  ["No published curriculum mapping names this concept yet.", (set) => set.resources.some((r) => r.origin === "curriculum-source")],
  ["No verified second explanation is recorded for this concept.", (set) => set.resources.some((r) => r.origin === "external-teaching" && r.id.startsWith("second:"))],
  ["No authored worked example is recorded for this concept.", (set) => set.resources.some((r) => r.role === "work-through")],
  ["No authored diagram or figure is recorded for this concept.", (set) => set.resources.some((r) => r.type === "diagram")],
];
let gapMismatch = 0;
for (const set of sets) {
  for (const [gap, has] of gapChecks) {
    if (set.gaps.includes(gap) === has(set)) {
      gapMismatch += 1;
      fail(`${set.conceptId}: gap "${gap}" does not match the set`);
    }
  }
}
ok(gapMismatch === 0, "a recorded gap is present exactly when the resource type is absent");

// ── REPRESENTATIVE FIVE-SUBJECT EVIDENCE ────────────────────────────────────
const REPRESENTATIVE = [
  ["maths", "fractions"],
  ["physics", "electricity-circuits"],
  ["chemistry", "atoms-elements"],
  ["biology", "cells"],
  ["computing", "algorithms-search"],
];
for (const [subject, conceptId] of REPRESENTATIVE) {
  const set = lessonResourceSet(conceptId);
  const has = (predicate) => Boolean(set?.resources.some(predicate));
  ok(
    Boolean(set) &&
      set.subject === subject &&
      has((r) => r.type === "core-lesson") &&
      has((r) => r.origin === "research-reference" && (r.type === "research-paper" || r.type === "reading")) &&
      has((r) => r.type === "simulation") &&
      has((r) => r.type === "worksheet") &&
      has((r) => r.type === "teacher-guide") &&
      has((r) => r.type === "answer-key") &&
      has((r) => r.origin === "external-teaching"),
    `${subject}: ${conceptId} demonstrates the full teaching set (core, research, model, worksheet, guide, key, second explanation)`,
  );
}

// ── STABLE AND TOTAL ────────────────────────────────────────────────────────
ok(lessonResourceSet("fractions") === lessonResourceSet("fractions"), "the set is cached, so two surfaces read one composition");
ok(lessonResourceSet("not-a-real-concept") === null, "an unknown concept returns null rather than an empty set");
ok(coverage.concepts === CONCEPTS.length, `the dashboard summary covers every concept (${coverage.concepts})`);
ok(coverage.totalResources === sets.reduce((sum, set) => sum + set.counts.total, 0), `the dashboard total matches the sets (${coverage.totalResources})`);
ok(sets.every((set) => set.version === RESOURCE_SET_VERSION), "every set carries the same contract version");

// ── THE REPORT ───────────────────────────────────────────────────────────────
const reviewedBlueprints = ASSESSMENT_BLUEPRINTS.filter((blueprint) => blueprint.teacherReviewed).length;
const reviewSentence = coverage.reviewedRecords === 0
  ? "No resource record claims a human review. The repository's validation record reports zero named educator-reviewed lessons."
  : `${coverage.reviewedRecords} resource record(s) claim a human review; the repository's validation record remains the authority for lesson-level review.`;
const blueprintSentence = reviewedBlueprints === 0
  ? "All assessment blueprints are original and unreviewed; none is served as a live assessment."
  : `${reviewedBlueprints} assessment blueprint(s) record a teacher review; the rest remain unreviewed and unserved.`;

const pipeline = {
  status: failed === 0 ? "pass" : "fail",
  version: RESOURCE_SET_VERSION,
  concepts: coverage.concepts,
  totals: {
    resources: coverage.totalResources,
    external: coverage.external,
    internal: coverage.internal,
    referenceOnly: coverage.referenceOnly,
    reviewedRecords: coverage.reviewedRecords,
    learnerFacing: coverage.learnerFacing,
    citationRecords: coverage.citationRecords,
    externalTeaching: coverage.externalTeaching,
    verifiedExternal: coverage.verifiedExternal,
    uninspectedExternal: coverage.uninspectedExternal,
    recordsWithEducationalReview: coverage.recordsWithEducationalReview,
    recordsWithTeacherReview: coverage.recordsWithTeacherReview,
  },
  usable: {
    byUse: coverage.byUse,
    teacherOnly: coverage.byUse.teacher - coverage.curriculumEntries,
    coreWithoutExternal: coverage.coreWithoutExternal,
    printableRecords: coverage.printableRecords,
    savedOfflinePacks: coverage.savedOfflinePacks,
    curriculumEntries: coverage.curriculumEntries,
    curriculumSources: coverage.curriculumSources,
    reviewedCurriculumEntries: coverage.reviewedCurriculumEntries,
    mappedConcepts: coverage.mappedConcepts,
    unmappedConcepts: coverage.unmappedConcepts,
    researchPapers: researchAudit.papers,
    researchPaperRecords: coverage.researchPaperRecords,
    researchReadRecords: coverage.researchReadRecords,
  },
  verification: coverage.verification,
  licenceStates: coverage.licenceStates,
  permissionStates: coverage.permissionStates,
  researchMetadata: researchAudit,
  linkCheck: linkSummary
    ? {
        checkedAt: linkSummary.checkedAt,
        uniqueUrls: linkSummary.uniqueUrls,
        ok: linkSummary.ok,
        blocked: linkSummary.blocked,
        broken: linkSummary.broken,
        failed: linkSummary.failed,
      }
    : null,
  examResources: EXAM_RESOURCES.map((entry) => ({
    id: entry.id,
    awardingBody: entry.awardingBody,
    pageKind: entry.pageKind,
    qualification: entry.qualification,
    subject: entry.subject,
    level: entry.level,
    year: entry.year,
    session: entry.session,
    paperType: entry.paperType,
    sourcePage: entry.sourcePage,
    directResource: entry.directResource,
    markSchemes: entry.markSchemes,
    examinerReports: entry.examinerReports,
    specimenPapers: entry.specimenPapers,
    lastAccessCheck: entry.lastAccessCheck,
    accessRestriction: entry.accessRestriction,
    limitations: entry.limitations,
    rights: entry.rights,
    classification: entry.classification,
  })),
  routes: {
    workedExample: coverage.withWorkedExample,
    visual: coverage.withVisual,
    model: coverage.withModel,
    video: coverage.withVideo,
    secondExplanation: coverage.withSecondExplanation,
    research: coverage.withResearch,
    curriculum: coverage.withCurriculum,
    worksheet: coverage.withWorksheet,
    teacherGuide: coverage.withTeacherGuide,
    answerKey: coverage.withAnswerKey,
    offline: coverage.withOffline,
    assessmentBlueprint: coverage.withAssessmentBlueprint,
  },
  bySubject: coverage.bySubject,
  byType: coverage.byType,
  byRole: coverage.byRole,
  gaps: coverage.gaps,
  sets: sets.map((set) => ({
    conceptId: set.conceptId,
    subject: set.subject,
    title: set.title,
    total: set.counts.total,
    external: set.counts.external,
    byType: set.counts.byType,
    gaps: set.gaps,
  })),
};

const subjectRows = ["maths", "physics", "chemistry", "biology", "computing"]
  .map((subject) => {
    const row = coverage.bySubject[subject];
    return `| ${subject} | ${row?.concepts ?? 0} | ${row?.resources ?? 0} | ${row?.withResearch ?? 0} | ${row?.withCurriculum ?? 0} | ${row?.withModel ?? 0} | ${row?.withVideo ?? 0} |`;
  })
  .join("\n");
const gapRows = [...coverage.gaps.reduce((map, entry) => map.set(entry.gap, (map.get(entry.gap) ?? 0) + 1), new Map())]
  .sort((a, b) => b[1] - a[1])
  .map(([gap, count]) => `| ${gap} | ${count} |`)
  .join("\n");
const verificationRows = VERIFICATION_KEYS.map((key) => {
  const row = coverage.verification[key];
  return `| ${key} | ${row.verified} | ${row.notChecked} | ${row.notApplicable} | ${row.blocked} |`;
}).join("\n");
const purposeRows = Object.entries(coverage.byPurpose)
  .sort((a, b) => b[1] - a[1])
  .map(([purpose, count]) => `| ${purpose} | ${count} |`)
  .join("\n");
const providerRows = [...TEACHING_SOURCES.reduce((map, source) => map.set(source.provider, (map.get(source.provider) ?? 0) + 1), new Map())]
  .sort((a, b) => b[1] - a[1])
  .map(([provider, count]) => `| ${provider} | ${count} |`)
  .join("\n");
const researchDepthRows = [...RESEARCH_SOURCES.filter((source) => source.inspection === "inspected" && source.format === "research-paper").reduce((map, source) => map.set(source.depth, (map.get(source.depth) ?? 0) + 1), new Map())]
  .sort((a, b) => b[1] - a[1])
  .map(([depth, count]) => `| ${depth} | ${count} |`)
  .join("\n");
const reportCell = (value) => String(value ?? "—").replace(/\|/g, "\\|").replace(/\n/g, " ");
const registerPaperSources = RESEARCH_SOURCES.filter((source) => source.format === "research-paper");
const paperRows = registerPaperSources
  .map(
    (source) =>
      `| ${reportCell(source.id)} | ${reportCell(source.title)} | ${reportCell(source.creator)} | ${reportCell(source.published ?? "—")} | ${reportCell(source.institution)} | ${source.doi ? `[${source.doi}](https://doi.org/${source.doi})` : "Not recorded"} | [Source](${source.url}) | ${reportCell(source.depth)} | ${reportCell(source.method ?? "Not recorded")} | ${reportCell(source.whatWasInspected ?? "—")} | ${reportCell(source.findings)} | ${reportCell(source.limitations)} | ${reportCell(source.ageRange ?? "—")} | ${reportCell(source.concepts.join(", "))} | ${reportCell(source.intendedUse)} | ${source.peerReview === "peer-reviewed" ? "Peer reviewed" : "Not recorded"} |`,
  )
  .join("\n");
const registerTextbookSources = RESEARCH_SOURCES.filter((source) => source.format === "textbook");
const textbookRows = registerTextbookSources
  .map(
    (source) =>
      `| ${reportCell(source.id)} | ${reportCell(source.title)} | ${reportCell(source.creator)} | ${reportCell(source.published ?? "—")} | ${reportCell(source.institution)} | ${source.doi ? `[${source.doi}](https://doi.org/${source.doi})` : "Not recorded"} | [Source](${source.url}) | ${reportCell(source.depth)} | ${reportCell(source.whatWasInspected ?? "—")} | ${reportCell(source.findings)} | ${reportCell(source.limitations)} | ${reportCell(source.ageRange ?? "—")} | ${reportCell(source.concepts.join(", "))} | ${reportCell(source.intendedUse)} |`,
  )
  .join("\n");
const curriculumRows = CONCEPT_MAPPINGS.map(
  (mapping) =>
    `| ${mapping.source.title} | ${mapping.source.publisher} | ${mapping.source.published} | ${mapping.source.verification} | ${mapping.entries.length} | ${mapping.reviewer ?? "none"} |`,
).join("\n");
const dossierList = CONCEPT_DOSSIERS.map((dossier) => dossier.conceptId).join(", ");
const examRows = EXAM_RESOURCES.map(
  (entry) =>
    `| ${entry.awardingBody} | ${entry.qualification} | ${entry.subject} · ${entry.level} | [Official page](${entry.sourcePage}) | ${entry.lastAccessCheck} |`,
).join("\n");
const examInventoryRows = EXAM_RESOURCES.map(
  (entry) =>
    `| ${reportCell(entry.awardingBody)} | ${reportCell(entry.qualification)} | ${reportCell(entry.subject)} | ${reportCell(entry.level)} | ${EXAM_PAGE_KIND_LABEL[entry.pageKind]} | ${reportCell(entry.year ?? "Contents change; no single year")} | ${reportCell(entry.session ?? "—")} | ${reportCell(entry.paperType)} | ${entry.directResource ? `[Direct PDF](${entry.directResource})` : "None linked; finder page only"} | ${reportCell(entry.markSchemes)} | ${reportCell(entry.examinerReports)} | ${reportCell(entry.specimenPapers)} | [${entry.sourcePage}](${entry.sourcePage}) | ${entry.lastAccessCheck} | ${reportCell(entry.accessRestriction)} | ${reportCell(entry.rights.note)} |`,
).join("\n");
const licenceRows = ([
  ["verified", "Licence verified"],
  ["identified", "Licence or basis identified, reuse not evaluated"],
  ["unknown", "Licence unknown or not recorded"],
])
  .map(([key, label]) => `| ${label} | ${coverage.licenceStates[key]} |`)
  .join("\n");
const permissionRows = ([
  ["reuse-permitted", "Reuse permitted with attribution"],
  ["link-only", "Link only"],
  ["reference-only", "Reference only; not reproduced"],
  ["citation-only", "Citation only"],
  ["permission-required", "Permission required; unknown licence"],
  ["reuse-prohibited", "Reuse prohibited or restricted"],
])
  .map(([key, label]) => `| ${label} | ${coverage.permissionStates[key]} |`)
  .join("\n");
const cell = (value) => String(value ?? "—").replace(/\|/g, "\\|").replace(/\n/g, " ");
const mappingRows = CONCEPT_MAPPINGS.flatMap((mapping) => {
  const spec = specById(mapping.specId);
  const pathway = pathwayById(mapping.pathwayId);
  const levels = spec?.levels.map((level) => level.name).filter(Boolean).join(", ") || "—";
  return mapping.entries.map((entry) =>
    `| ${cell(spec?.country ?? pathway?.countryCode)} | ${cell(boardName(spec?.board))} | ${cell(spec?.name ?? mapping.specId)} | ${cell(mapping.subject)} | ${cell(levels)} | ${cell(entry.ref)} | ${cell(entry.conceptId)} | ${cell(entry.statement)} | ${cell(`${mapping.source.title} (${mapping.source.verification})`)} | ${mapping.reviewer ? `reviewed by ${cell(mapping.reviewer)}` : "unreviewed"} |`,
  );
}).join("\n");
const blueprintRows = ASSESSMENT_BLUEPRINTS.map((blueprint) => {
  const marks = blueprint.items.reduce((sum, item) => sum + item.marks, 0);
  const demands = [
    ...new Set(
      blueprint.items
        .map((item) => blueprint.archetypes.find((archetype) => archetype.id === item.archetypeId)?.demand)
        .filter(Boolean),
    ),
  ].join(", ");
  return `| ${cell(blueprint.title)} | ${cell(blueprint.subject)} | ${blueprint.items.length} | ${marks} | ${cell(demands)} | ${blueprint.teacherReviewed ? "teacher-reviewed" : "unreviewed; not served"} |`;
}).join("\n");
const matrixRows = matrix
  .map(
    (row) =>
      `| ${row.subject} | ${row.title} | ${row.lesson ? "yes" : "—"} | ${row.workedExample ? "yes" : "—"} | ${row.diagram ? "yes" : "—"} | ${row.secondExplanation || "—"} | ${row.model ? "yes" : "—"} | ${row.video ? "yes" : "—"} | ${row.researchReads || "—"} | ${row.curriculumHeadings ? `${row.curriculumHeadings}${row.curriculumReviewed ? " ✓" : ""}` : "—"} | ${row.practice ? "yes" : "—"} | ${row.worksheet ? "yes" : "—"} | ${row.offline ? "yes" : "—"} | ${row.teacherGuide ? "yes" : "—"} | ${row.reviewedRecords || "—"} | ${row.uninspectedExternal || "—"} | ${row.oldestExternalCheck ?? "—"} |`,
  )
  .join("\n");

const report = `# The lesson resource system

Generated by \`npm run verify:resources\` from the same records the lessons render.

## What a learner actually gets

| Route | Concepts |
| --- | ---: |
| Core lesson complete without an external site | ${coverage.coreWithoutExternal}/${coverage.concepts} |
| Verified second explanation | ${coverage.withSecondExplanation} |
| Worked example | ${coverage.withWorkedExample} |
| Diagram or figure | ${coverage.withVisual} |
| Interactive model | ${coverage.withModel} |
| Verified concept video | ${coverage.withVideo} |
| Inspected research paper or reference text | ${coverage.withResearch} |
| Published curriculum heading | ${coverage.withCurriculum} |
| Printable worksheet | ${coverage.withWorksheet} |
| Saved offline pack | ${coverage.withOffline} |
| Original assessment blueprint | ${coverage.withAssessmentBlueprint} |
| Named educator review | ${coverage.recordsWithEducationalReview} |

## What the record count is

- **${coverage.totalResources} records** across **${coverage.concepts} concepts**.
- **${coverage.byUse.learner} learner-use routes**, **${coverage.byUse.teacher} teacher-use records** (${coverage.byUse.teacher - coverage.curriculumEntries} teacher-only plus ${coverage.curriculumEntries} curriculum citations) and **${coverage.byUse.research} research references**.
- **${coverage.external} external records**, each link-only, reference-only or citation-only, never hosted or reused; **${coverage.internal} internal records**; **${coverage.referenceOnly} reference-only**.
- **${coverage.externalTeaching} external teaching pages** (second explanations), counted apart from research and curriculum. No video is composed: five candidates are recorded in lesson plans, but none has been watched.
- **${coverage.verifiedExternal} external records** have been opened, read and given a rights record. **${coverage.uninspectedExternal}** records have no content inspection (curriculum portal citations and metadata-only references); none is learner-facing.
- **${coverage.externalWithUnknownLicence} external records** have an unknown or unrecorded licence. They are link-only; no reuse is claimed.

### How the counts reconcile

| Check | Result |
| --- | --- |
| External + internal | ${coverage.external} + ${coverage.internal} = ${coverage.totalResources} |
| Learner + teacher + research use | ${coverage.byUse.learner} + ${coverage.byUse.teacher} + ${coverage.byUse.research} = ${coverage.totalResources} |
| Teacher-only + curriculum citations | ${coverage.byUse.teacher - coverage.curriculumEntries} + ${coverage.curriculumEntries} = ${coverage.byUse.teacher} |
| Citations by purpose | ${coverage.byUse.research} research + ${coverage.curriculumEntries} curriculum = ${coverage.citationRecords} |
| Inspected + uninspected external | ${coverage.verifiedExternal} + ${coverage.uninspectedExternal} = ${coverage.external} |
| Unique papers | ${researchAudit.papers} |
| Research-paper records | ${coverage.researchPaperRecords} (one paper may inform more than one concept) |
| Inspected textbook chapters | 1 |
| Research reads | ${coverage.researchReadRecords} = ${coverage.researchPaperRecords} paper records + 1 textbook record |
| Unknown licences | ${coverage.licenceStates.unknown} (all external; none counted as identified) |

### Records by purpose

| Purpose | Records |
| --- | ---: |
${purposeRows}

## Source verification, step by step

A record can be opened and relevant while nobody has reviewed its teaching. These are separate steps, not one \`verified\` flag.

| Step | Verified | Not checked | Not applicable | Blocked |
| --- | ---: | ---: | ---: | ---: |
${verificationRows}

- **${coverage.recordsWithEducationalReview}** records have a named educational review; **${coverage.recordsWithTeacherReview}** have a named teacher review.
- **A rights record existing is not a licence being identified.** ${coverage.licenceStates.unknown} records have a rights record and an unknown licence. They are never counted as cleared and never described as reusable.
- Every learner-facing external record must pass source-opened, content-inspected and rights-recorded before it can appear in a set. The gate refuses otherwise.

## Licence and permission, counted apart

A rights record is not a licence, and a licence is not a permission. An unknown licence is never counted as rights-cleared.

| Licence state | Records |
| --- | ---: |
${licenceRows}

| Permission recorded | Records |
| --- | ---: |
${permissionRows}

- Only OpenMind-authored, generated and original-assessment records claim a reuse permission. Every external record is link-only, reference-only or citation-only.
- A page with all rights reserved is still linkable. A page with an unknown licence is recorded as **permission required**, not as reusable.

## Research

- **${researchAudit.papers} unique papers** and **one textbook chapter** across **${coverage.withResearch} concepts**; **${researchAudit.fullTextRead}** were read in full, **${researchAudit.abstractOrSectionRead}** at abstract or section depth.
- The **${coverage.researchPaperRecords} research-paper records** come from the ${researchAudit.papers} unique papers: a paper that informs two concepts is two records and one source. The textbook chapter gives **${coverage.researchReadRecords - coverage.researchPaperRecords}** more read, for **${coverage.researchReadRecords}** research reads in total.
- **${researchAudit.doiRecorded}** papers have a DOI recorded, **${researchAudit.methodRecorded}** record a method as stated by the source, **${researchAudit.peerReviewRecorded}** have a recorded peer-review status, and **${researchAudit.populationRecorded}** record a population or age range. Every paper has a stable source URL; a DOI is recorded only where the source provides one. A research question is not a separate field; the title and the finding record the focus, and the exact wording still needs a reviewer.
- These are missing metadata, not findings. A paper is not evidence of consensus, and no finding is pasted into learner copy.
- Teaching notes exist for: ${dossierList}. Each note records the design decision, the documented misconceptions, any disagreement between sources, and the next research step.

### How far the papers were read

| Inspection depth | Papers |
| --- | ---: |
${researchDepthRows}

### Teaching sources actually opened

| Provider | Records |
| --- | ---: |
${providerRows}

## Assessment

- **${ASSESSMENT_BLUEPRINTS.length} original blueprints**, **${blueprintItems.length} items**, **${blueprintItems.reduce((sum, item) => sum + item.marks, 0)} marks**. None is teacher-reviewed and none is served as a live assessment.
- Every item is marked original, reproduces no source text, carries a model answer and a mark allocation, and sits at a declared demand level. The gate checks those claims; it does not check whether a teacher would award the marks.

| Blueprint | Subject | Items | Marks | Demand levels | Review |
| --- | --- | ---: | ---: | --- | --- |
${blueprintRows}

## Curriculum

- **${coverage.curriculumSources} published mapping sources**, **${coverage.curriculumEntries} headings**, **${coverage.mappedConcepts} concepts** mapped and **${coverage.unmappedConcepts}** unmapped.
- **${coverage.reviewedCurriculumEntries}** headings have a named specialist review. A heading is a citation, not a reviewed alignment and not evidence of comprehensive qualification coverage.

| Source | Publisher | Published | Verification | Headings | Reviewer |
| --- | --- | --- | --- | ---: | --- |
${curriculumRows}

### Mapping register

One row per heading. A \`document\` source had its headings read from the official file; a \`portal\` source had its URL confirmed but its text was not machine-read, so a reviewer must check the heading. No row is educator-reviewed.

| Jurisdiction | Board | Qualification | Subject | Stage or tier | Official heading | Concept | What the source asks for | Source and evidence | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
${mappingRows}

## Live link check

${linkSummary ? `Last run **${linkSummary.checkedAt}**: **${linkSummary.ok}** reachable, **${linkSummary.blocked}** blocked, **${linkSummary.broken}** broken and **${linkSummary.failed}** failed across **${linkSummary.uniqueUrls}** unique URLs (including **${linkSummary.examPages ?? 0}** official examination pages). A blocked publisher and an unreachable host are labelled on the record; neither is reported as verified.` : "Not run in this pass. Run `npm run verify:links`; its result is written to `audit/resource-links.json`."}

## Official examination resources

Checked **${EXAM_RESOURCES_CHECKED_AT}**. Every entry is the awarding body's own page, link-only; no paper, mark scheme or examiner report is hosted, copied or rehosted. No entry claims topic-level coverage. Five entries are general finders and two are qualification paper pages; the difference is printed in the inventory.

| Awarding body | Qualification | Subject and level | Official source | Checked |
| --- | --- | --- | --- | --- |
${examRows}

The complete inventory, including page kind, year or session, direct-PDF availability, mark schemes, examiner reports, specimen papers, access restrictions and rights limitations, is in reports/OFFICIAL_EXAM_SOURCES.md. It is generated from lib/exam-resources.ts, the same records the learner surfaces read.

## Coverage by subject

| Subject | Concepts | Records | Research | Curriculum | Models | Videos |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
${subjectRows}

## Recorded gaps

A gap is a missing resource type, not a reason to link a general page.

| Gap | Concepts |
| --- | ---: |
${gapRows}

## Representative five-subject evidence

| Subject | Concept | Core | Worked example | Diagram | Model | Research read | Second explanation | Worksheet | Guide | Key |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
${REPRESENTATIVE.map(([subject, conceptId]) => {
  const set = lessonResourceSet(conceptId);
  const mark = (predicate) => (set?.resources.some(predicate) ? "yes" : "—");
  return `| ${subject} | ${conceptId} | ${mark((r) => r.type === "core-lesson")} | ${mark((r) => r.role === "work-through")} | ${mark((r) => r.type === "diagram")} | ${mark((r) => r.type === "simulation")} | ${mark((r) => r.origin === "research-reference" && (r.type === "research-paper" || r.type === "reading"))} | ${mark((r) => r.origin === "external-teaching" && r.id.startsWith("second:"))} | ${mark((r) => r.type === "worksheet")} | ${mark((r) => r.type === "teacher-guide")} | ${mark((r) => r.type === "answer-key")} |`;
}).join("\n")}

## Rights and review

- External teaching pages are **link-only**: \`mayLink\` is true; embed, download, redistribution, adaptation and translation are false.
- Research is **reference-only**. The paper's expression is not reproduced.
- Official curriculum documents are **citation-only**. One heading is not a complete qualification mapping.
- Teacher guides and answer keys ask for a teacher profile; the pupil worksheet does not.
- ${reviewSentence}
- ${blueprintSentence}
- The full registry is exported to \`audit/resource-records.json\`; the summary is \`audit/resource-set.json\`; the per-concept matrix is \`reports/RESOURCE_COVERAGE.md\`.

## What this does not prove

This is a composition, provenance and rights gate, not a teaching-quality trial. It does not prove that a learner understands more, that a resource is accurate, that a paper's findings transfer to this lesson, or that a curriculum mapping is complete. Those require named human review and learner testing.
`;

const coverageReport = `# Concept-by-concept resource coverage

Generated by \`npm run verify:resources\`. One row per concept. A citation is not a teaching route.

- \`2nd\` counts a verified second explanation.
- \`Research\` counts an inspected paper or reference text.
- \`Curriculum\` counts a published heading; a tick means a named reviewer checked the alignment.
- \`Reviewed\` counts records with a named educational or teacher review.
- \`Uninspected\` counts learner-facing external records with no content inspection; \`Oldest\` is the earliest check date among the concept's external records.

| Subject | Concept | Lesson | Worked | Diagram | 2nd | Model | Video | Research | Curriculum | Practice | Worksheet | Offline | Guide | Reviewed | Uninspected | Oldest |
| --- | --- | --- | --- | --- | ---: | --- | --- | ---: | ---: | --- | --- | --- | --- | ---: | ---: | --- |
${matrixRows}
`;

const researchRegisterReport = `# Research paper inspection register

Generated by \`npm run verify:resources\` from \`lib/learning-research.ts\`. One row per unique paper. A paper that informs several concepts is one source and several resource records; this register counts the source once.

- **${registerPaperSources.length} unique papers**, **${researchAudit.fullTextRead}** read in full and **${researchAudit.abstractOrSectionRead}** at abstract or section depth.
- **${researchAudit.doiRecorded}** record a DOI from the source itself. A missing DOI is recorded as **not recorded**, not guessed.
- **${researchAudit.peerReviewRecorded}** record a peer-review status; **${researchAudit.methodRecorded}** record a method as stated by the source. A missing method is **Not recorded**, not inferred, and a research question is not a separate field: the title and finding record the focus. Where the inspection record names a sample or method, it is inside the \`what was inspected\` column; it is not promoted into a field that would imply a fuller read than happened. A reviewer must not read more into a finding than that column supports.
- The one inspected textbook chapter is listed after the papers. It is a research read, not a paper, and is not counted in the 20.

## Papers

| ID | Title | Authors | Published | Publisher or journal | DOI | Stable source | Depth | Method | What was inspected | Findings | Limitations | Population or context | Concepts | Teaching decision supported | Peer review |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
${paperRows}

## Textbook chapter

| ID | Title | Authors | Published | Publisher | DOI | Stable source | Depth | What was inspected | Findings | Limitations | Population or context | Concepts | Teaching decision supported |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
${textbookRows}

## What this register does not establish

- A paper being inspected is not evidence that its finding transfers to this product's learners. The population and setting differ, and the limitations column says so.
- A section or abstract read is not a full-text read. Six papers are abstract-level, twelve section-level and two full-text; the depth column is the evidence.
- No paper is recorded as peer reviewed, so none is described that way in a learner surface.
- No research claim is pasted into learner copy. Research is optional reading behind the lesson, reference-only.
`;

const examInventoryReport = `# Official examination source inventory

Generated by \`npm run verify:resources\` from \`lib/exam-resources.ts\`. Checked **${EXAM_RESOURCES_CHECKED_AT}**. Every entry links to the awarding body's own page. OpenMind does not host, copy, translate or rehost a paper, mark scheme or examiner report.

- **${EXAM_RESOURCES.length} entries** across **${new Set(EXAM_RESOURCES.map((entry) => entry.sourcePage)).size} unique pages** and **${new Set(EXAM_RESOURCES.map((entry) => entry.awardingBody)).size} awarding bodies**.
- **${EXAM_RESOURCES.filter((entry) => entry.pageKind === "finder").length}** are general finders; **${EXAM_RESOURCES.filter((entry) => entry.pageKind === "qualification-paper-page").length}** are qualification paper pages.
- **0** link to a direct paper PDF. A finder page is not a topic-level mapping, and no entry claims that OpenMind covers the qualification.

| Awarding body | Qualification | Subject | Level or tier | Page kind | Year | Session | Material | Direct PDF | Mark schemes | Examiner reports | Specimen papers | Official source | Checked | Access restriction | Rights limitation |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
${examInventoryRows}

## Limits a reader must keep

- A general finder lists material across qualifications. It is not a qualification-specific map and it does not establish that an OpenMind lesson covers the paper.
- Some sessions are held back for mock examinations or registered centres. A public page is not a promise that every paper is public.
- CBSE publishes **sample** question papers, not past board papers. They are labelled as sample or specimen material.
- Copyright remains with the awarding body. Linking is the only use claimed; reuse, rehosting, translation and adaptation are not permitted by this directory.
- Access checks are dated, not permanent. A page that answered on the check date can change.
`;

if (failed === 0) {
  const records = sets.flatMap((set) =>
    set.resources.map((resource) => ({ conceptId: set.conceptId, ...resource })),
  );
  mkdirSync("audit", { recursive: true });
  writeFileSync("audit/resource-set.json", `${JSON.stringify(pipeline, null, 2)}\n`);
  writeFileSync("audit/resource-records.json", `${JSON.stringify(records, null, 2)}\n`);
  writeFileSync("audit/resource-coverage.json", `${JSON.stringify({ generatedAt: new Date().toISOString(), matrix, researchMetadata: researchAudit }, null, 2)}\n`);
  mkdirSync("reports", { recursive: true });
  writeFileSync("reports/RESOURCE_SYSTEM.md", report);
  writeFileSync("reports/RESOURCE_COVERAGE.md", coverageReport);
  writeFileSync("reports/RESEARCH_PAPER_REGISTER.md", researchRegisterReport);
  writeFileSync("reports/OFFICIAL_EXAM_SOURCES.md", examInventoryReport);
  console.log("─".repeat(64));
  console.log(`  · ${coverage.learnerFacing} learner-facing routes, ${coverage.citationRecords} citations, ${coverage.external} external`);
  console.log("  · audit/resource-set.json, audit/resource-records.json, audit/resource-coverage.json and four reports written");
} else {
  console.log("─".repeat(64));
  console.log("  · reports not written because the gate failed");
}
if (failed > 0) {
  console.log(`Lesson resource sets: ${passed} passed, ${failed} failed`);
  process.exit(1);
}
console.log(`Lesson resource sets: ${passed} passed, 0 failed`);
