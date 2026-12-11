// ── IS THE PILOT PREPARATION PACK ACTUALLY READY? ───────────────────────────
//
// This is a DOCUMENT and EVIDENCE gate, not a teaching-quality gate. It checks
// four things:
//
//   1. the teacher materials exist and contain the fields a teacher needs;
//   2. the selected lesson is really in the generated review pack;
//   3. the pack's counts agree with the generated data, not with a hand-written
//      table (the older scope page said 15 concepts and 154 items);
//   4. no review or learner result has been invented.
//
// It does not say the lesson is good, reviewed or tested. Those are external
// facts. A green run here means "the preparation is internally consistent".
//
// Run it through `npm run pilot:ready`, which first regenerates and checks the
// teacher pack. That compile is what makes the `.verify` mirror fresh; this
// script reads the mirror rather than compiling a second time.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const authored = require("../.verify/lessons/authored/index.js");
const review = require("../.verify/validation/review.js");

let passed = 0;
const failures = [];
const check = (condition, label) => {
  if (condition) {
    passed += 1;
    console.log(`  ✓ ${label}`);
    return;
  }
  failures.push(label);
  console.error(`  ✗ ${label}`);
};

const read = (file) => {
  try {
    return fs.readFileSync(file, "utf8");
  } catch {
    return null;
  }
};

console.log("▸ The teacher materials exist");
const required = [
  "docs/pilot/README.md",
  "docs/pilot/ONE_PAGE.md",
  "docs/pilot/TEACHER_GUIDE.md",
  "docs/pilot/EVALUATION.md",
  "docs/pilot/FORMS.md",
  "docs/pilot/PRIVACY_AND_SAFEGUARDING.md",
  "docs/pilot/FEEDBACK.md",
  "docs/pilot/ISSUES.md",
  "docs/pilot/LESSON_PACK_fractions.md",
  "docs/pilot/PILOT_DOCUMENT_AUDIT.md",
  "docs/pilot/CLASSROOM_CHECK.md",
];
for (const file of required) check(Boolean(read(file)), file);

console.log("\n▸ The generated review pack is the source of the scope");
const pack = JSON.parse(read("audit/pilot-pack.json") ?? "{}");
const concepts = pack.concepts ?? [];
const totals = pack.totals ?? {};
check(totals.concepts === 21, `the pack has 21 concepts (got ${totals.concepts})`);
check(totals.items === 228, `the pack has 228 items (got ${totals.items})`);
check(totals.promptDerived === 3, `the pack reports 3 prompt-derived concepts (got ${totals.promptDerived})`);
check(pack.reviewState?.reviewedConcepts === 0, "the pack reports 0 reviewed concepts");
check(concepts.some((entry) => (entry.id ?? entry.conceptId) === "fractions"), "fractions is in the review pack");

const scope = read("docs/PILOT_SCOPE.md") ?? "";
check(scope.includes("21 concepts and 228 items"), "PILOT_SCOPE states 21 concepts and 228 items");
check(scope.includes("concepts            21"), "PILOT_SCOPE's computed block states 21 concepts");
check(!scope.includes("154 items"), "PILOT_SCOPE no longer states 154 items");
check(!scope.includes("| Concepts | **14**"), "PILOT_SCOPE no longer states 14 concepts");

console.log("\n▸ The selected lesson is complete and unreviewed");
const lesson = authored.AUTHORED_BY_CONCEPT?.fractions;
check(Boolean(lesson), "the fractions authored lesson resolves");
if (lesson) {
  check(lesson.version === "1.1.1", `lesson version is 1.1.1 (got ${lesson.version})`);
  check(lesson.misconceptions?.length === 3, `the lesson names 3 misconceptions (got ${lesson.misconceptions?.length})`);
  check(lesson.assessment?.length === 4, `the lesson has 4 assessment items (got ${lesson.assessment?.length})`);
  check(lesson.transfer?.length === 1, `the lesson has 1 transfer task (got ${lesson.transfer?.length})`);
  check(lesson.retrieval?.length === 3, `the lesson has 3 retrieval prompts (got ${lesson.retrieval?.length})`);
  check((lesson.reviews ?? []).length === 0, "the lesson has 0 reviews on record");
  check((lesson.learnerTesting ?? []).length === 0, "the lesson has 0 learner tests on record");
  check(lesson.declaredStatus === "draft", "the lesson declares itself as a draft");
  const hash = review.lessonContentHash(lesson);
  const packDoc = read("docs/pilot/LESSON_PACK_fractions.md") ?? "";
  check(packDoc.includes(hash), "the teacher pack prints the current content hash");
  check(packDoc.includes(lesson.version), "the teacher pack prints the current lesson version");
  check(/UNREVIEWED/i.test(packDoc), "the teacher pack says UNREVIEWED");
  check(packDoc.includes("a3") && packDoc.includes("a4"), "the teacher pack names the offline-markable items");
  check(packDoc.includes("Known limitations"), "the teacher pack has a limitations section");
  check(packDoc.includes("The seven questions are preparation notes"), "the pack says the route's six checks are the record");
  check(packDoc.includes("How the seven map to the route's six"), "the pack maps its seven questions to the six route checks");
  const a4 = lesson.assessment?.find((item) => item.id === "a4");
  check(Boolean(a4) && /equivalent/i.test(a4.prompt ?? "") && !/plus/i.test(a4.prompt ?? ""), "a4 tests equivalent fractions, not untaught addition");
  check(!(a4?.check?.accepted ?? []).includes("0.75"), "a4 does not accept a decimal for a fraction prompt");
}

const itemReviews = JSON.parse(read("audit/item-reviews.json") ?? "{}");
check((itemReviews.reviews ?? []).length === 0, "audit/item-reviews.json has no fabricated review");

console.log("\n▸ The teacher and learner instruments are usable");
const forms = read("docs/pilot/FORMS.md") ?? "";
for (const label of ["Form A — Class record", "Form B — Baseline slip", "Form C — Independent task", "Form D — Delayed retrieval", "Form E — Teacher marking guide", "Form F — Observation log", "Form G — Teacher debrief"]) {
  check(forms.includes(label), `FORMS.md contains ${label}`);
}
check(forms.includes("Learner code"), "the learner slips use a learner code");
check(forms.includes("Do not give this form to pupils"), "the marking guide is marked teacher-only");
check(forms.includes("correct answer alone is **1**"), "the marking guide rejects a correct guess as understanding");
check(forms.includes("2 = 8/12 and says top and bottom"), "B2 requires a reason for 2 marks");
check(forms.includes("Explain how you found each one"), "I2 asks for its method");
check(forms.includes("4 is less than half of 9"), "I3 accepts the valid half-of-nine reason");
check(!forms.includes("would give the wrong answer"), "T2 does not tell the pupil the comparison is wrong");
check(forms.includes("Starts on"), "the forms table gives each form's start page");
check(forms.includes("The cover is page 1"), "the forms table explains the cover page");
const formsHtml = read("docs/pilot/forms.html") ?? "";
check(Boolean(formsHtml), "the print-ready forms packet exists");
check(formsHtml.includes("Form E"), "the forms packet contains the marking guide");
check(formsHtml.includes("break-before: page"), "the forms packet has A4 page breaks");
check(formsHtml.includes("Explain how you found each one"), "the forms packet carries the I2 method prompt");
check(formsHtml.includes("2 = 8/12 and says"), "the forms packet carries the B2 marking rule");
check(!formsHtml.includes("would give the wrong answer"), "the forms packet carries the neutral T2 prompt");
check(formsHtml.includes("Starts on"), "the printed forms table gives each form's start page");

const guide = read("docs/pilot/TEACHER_GUIDE.md") ?? "";
check(guide.includes("no pupil devices") || guide.includes("No pupil devices"), "the guide covers delivery without pupil devices");
check(guide.includes("Shared devices"), "the guide covers shared devices");
check(guide.includes("One device each"), "the guide covers one device per pupil");
check(guide.includes("Do not write names"), "the guide forbids names on slips");
check(guide.toLowerCase().includes("offline"), "the guide explains the offline route");
check(guide.includes("136 authored lessons"), "the guide uses the live 136-lesson count");
check(guide.includes("24 lessons"), "the guide uses the live 24 authored sequences");
check(guide.includes("25 slides"), "the guide says the presenter has 25 slides");
check(!guide.includes("The full review pack"), "the guide does not call the one-lesson pack the full review");
check(guide.includes("Record the review decision before you teach"), "the start-here path requires the review");
check(guide.includes("/onboarding?role=teacher&mode=signin"), "the guide says how to get a teacher account");
check(guide.includes("Form E, the teacher marking guide"), "the guide points marking at Form E");
check(!guide.includes("section D, the teacher marking guide"), "the guide does not point marking at Form D");
check(guide.includes("It teaches why one eighth is smaller"), "the guide does not treat the lesson target as prior knowledge");
check(!guide.includes("It does **not** teach addition of fractions with different denominators"), "the guide does not claim the lesson omits a method its misconception correction names");
check(/forms\s+packet\s+is\s+10/.test(guide), "the guide states the forms page count");

const onePage = read("docs/pilot/ONE_PAGE.md") ?? "";
check(onePage.includes("20-minute teaching core"), "the one-page copy has a 20-minute teaching core");
check(!/ten questions|ten-question/i.test(onePage + "\n" + (read("docs/pilot/EVALUATION.md") ?? "")), "the debrief count is twelve, not ten");

const evaluation = read("docs/pilot/EVALUATION.md") ?? "";
for (const label of ["Baseline", "Immediate", "Misconception", "Transfer", "Delayed"]) {
  check(evaluation.includes(label), `EVALUATION.md covers ${label}`);
}
check(evaluation.includes("no control group"), "EVALUATION.md states that there is no control group");

const readme = read("docs/pilot/README.md") ?? "";
check(readme.includes("later review queue"), "README separates the first lesson review from the later bank");
check(!readme.includes("The 21-concept review pack is the **review scope**"), "README does not call the bank the first review");
check(readme.includes("Forms B and C") && readme.includes("Form D"), "README points at the right forms");
check(readme.includes("forms.html"), "README lists the print-ready forms packet");
check(readme.includes("record the six checks at"), "README's one action includes the review");
check(readme.includes("The review route, the teacher-led presentation and the answer key"), "README says the review needs a teacher account");
check(readme.includes("1.1.1"), "README names the current lesson version");
check(!scope.includes("5 of 135") && !scope.includes("130 are structurally"), "PILOT_SCOPE uses the live 136/131 counts");
check(!scope.includes("Does not exist: a **review workflow**"), "PILOT_SCOPE no longer says the review workflow does not exist");
check(scope.includes("paper Form B"), "PILOT_SCOPE names the first-cycle baseline instrument");
check(scope.includes("later bank review checklist"), "PILOT_SCOPE labels the seven bank questions as later");
check(scope.includes("record the six checks at"), "PILOT_SCOPE asks the first-cycle reviewer for the six route checks");
check(scope.includes("anonymised paper slips"), "PILOT_SCOPE names the first-cycle paper flow");
check(!scope.includes("is the only thing that leaves the class"), "PILOT_SCOPE does not call the impact report the only thing that leaves the class");
const reviewForm = read("components/lesson-review-form.tsx") ?? "";
const reviewServer = read("lib/validation/review.ts") ?? "";
check(reviewForm.includes("REVIEW_APPROVAL_NOTE_MIN") && reviewForm.includes("findings.length > 0"), "the review form uses the shared approval threshold and requires a finding");
check(reviewServer.includes("REVIEW_APPROVAL_NOTE_MIN") && reviewServer.includes("changes_need_finding"), "the server uses the shared threshold and requires a finding");
check(scope.includes("one lesson plus a delayed check"), "PILOT_SCOPE separates the first cycle from the bank cycle");

const feedback = read("docs/pilot/FEEDBACK.md") ?? "";
for (const label of ["Blocker", "Major", "Minor", "Retest", "fixed, awaiting retest"]) {
  check(feedback.includes(label), `FEEDBACK.md covers ${label}`);
}

const privacy = read("docs/pilot/PRIVACY_AND_SAFEGUARDING.md") ?? "";
check(privacy.includes("named responsible adult"), "privacy names a responsible adult");
check(privacy.includes("Do not start the cycle until"), "privacy blocks the cycle until school approval");
check(privacy.includes("withdraw"), "privacy explains withdrawal");

console.log("\n▸ The older documents point at the first cycle");
const protocol = read("docs/PILOT_PROTOCOL.md") ?? "";
check(protocol.includes("Stage 0"), "PILOT_PROTOCOL has a Stage 0 section");
check(protocol.includes("136 authored lessons"), "PILOT_PROTOCOL uses the live 136-lesson count");
const auditDoc = read("docs/pilot/PILOT_DOCUMENT_AUDIT.md") ?? "";
check(auditDoc.includes("synthetic test accounts"), "the audit says the rehearsal used synthetic accounts");
const classroom = read("docs/pilot/CLASSROOM_CHECK.md") ?? "";
check(classroom.includes("55 passed, 0 failed"), "the rehearsal record states 55/0");
check(classroom.includes("forms.html"), "the rehearsal record covers the forms packet");
check(protocol.includes("docs/pilot/LESSON_PACK_fractions.md"), "PILOT_PROTOCOL points at the selected lesson pack");
const form = read("docs/TEACHER_REVIEW_FORM.md") ?? "";
check(form.includes("pilot/LESSON_PACK_fractions.md"), "TEACHER_REVIEW_FORM points at the selected lesson pack");
check(form.includes("/lesson-review/fractions"), "TEACHER_REVIEW_FORM points at the review route");

console.log(`\nPilot readiness: ${passed} passed, ${failures.length} failed.`);
if (failures.length) {
  for (const failure of failures) console.error(`  ✗ ${failure}`);
  process.exit(1);
}
