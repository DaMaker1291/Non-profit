// ─────────────────────────────────────────────────────────────────────────────
// THE CURRICULUM-STAGE DATA MIGRATION.
//
// WHY THIS EXISTS. Before a stage could end without a qualification, the only
// way to record a Year 8 pupil, a Cameroon Form 1 learner or a Guatemalan
// ciclo-básico learner was to attach a qualification the model could hold — and
// the qualification it attached was the country's first: GCSE Foundation for
// England. Those records are not wrong about where the learner is; they are
// wrong about what they are studying. This migration removes the qualification
// from a record whose year now sits in a declared stage that carries no
// qualification FOR THAT SUBJECT, and changes NOTHING else: the country, the
// pathway, the year and the subjects stay exactly as the learner answered them.
// The subject matters: Guatemala's diversificado stage ends in a maths-only
// Graduandos, so a physics course on that stage is stale even though the stage
// itself carries an award.
//
// WHAT IT REFUSES TO DO.
//   · It does not touch a learner who is not in a declared curriculum stage.
//   · It does not clear a qualification that GENUINELY maps to the subject and
//     year (the resolver's `mapped` is true) — an early-entry candidate is a
//     real choice, not a stale record.
//   · It does not invent a qualification, a grade or a replacement course.
//   · It does not run against a store unless `--apply` is given. The default is
//     a dry run that prints every record it WOULD change.
//
// USAGE
//   node scripts/migrate-curriculum-stages.mjs              # dry run
//   node scripts/migrate-curriculum-stages.mjs --apply      # write
//   node scripts/migrate-curriculum-stages.mjs --self-test  # no store at all
//
// The self-test is the regression test for the migration rule itself: it runs
// the plan against fixtures for England Year 8, Cameroon Form 3 and Guatemala
// 2º básico, asserts the after-state is a complete, unmapped pathway, and
// asserts that a Year 11 GCSE Higher record is untouched.
// ─────────────────────────────────────────────────────────────────────────────
import { compileEngines } from "./compile-engines.mjs";
import { createRequire } from "node:module";

compileEngines();
const require = createRequire(import.meta.url);
const S = require("../.verify/specifications.js");
const C = require("../.verify/curriculum.js");
const L = require("../.verify/learner-profile.js");

const argv = process.argv.slice(2);
const APPLY = argv.includes("--apply");
const SELF_TEST = argv.includes("--self-test");

function routeFor(profile) {
  return C.routeForPathwayId(profile.country, profile.pathway) ??
    C.curriculumFor(profile.country) ??
    C.INDEPENDENT_ROUTE;
}

function stageFor(profile) {
  return C.stageForYear(routeFor(profile), profile.grade);
}

/**
 * WHAT WOULD CHANGE FOR THIS RECORD, or null.
 *
 * A change is one stored qualification that does NOT map to the learner's own
 * subject and year (`mapped === false`). The stage having no qualification for
 * the subject is the precondition; the invalid stored course is the thing
 * removed. A qualification the stage does provide is never touched: a maths
 * Graduandos on a 4º diversificado maths record is a real course.
 */
function planForProfile(profile) {
  const stage = stageFor(profile);
  if (!stage) return null;

  const changes = [];
  const perSubject = profile.subjectCourses && Object.keys(profile.subjectCourses).length > 0;
  if (perSubject) {
    for (const subject of Object.keys(profile.subjectCourses)) {
      const resolved = S.resolveCourse(profile, subject);
      if (resolved.spec && !resolved.mapped) {
        changes.push({ subject, spec: resolved.spec.id, level: resolved.tier?.id ?? null });
      }
    }
  } else if (profile.spec) {
    const subject = (profile.subjects ?? [])[0] ?? "maths";
    const resolved = S.resolveCourse(profile, subject);
    if (resolved.spec && !resolved.mapped) {
      changes.push({ flat: true, spec: resolved.spec.id, level: resolved.tier?.id ?? null });
    }
  }
  return changes.length > 0 ? { stage, changes } : null;
}

/** Apply a plan in place. Returns the profile. */
function applyPlan(profile, plan) {
  let touchedFirst = false;
  for (const change of plan.changes) {
    if (change.flat) {
      delete profile.spec;
      delete profile.specLevel;
    } else {
      const entry = profile.subjectCourses?.[change.subject];
      if (entry) {
        delete entry.spec;
        delete entry.specLevel;
        if (Object.keys(entry).length === 0) delete profile.subjectCourses[change.subject];
        if (change.subject === (profile.subjects ?? [])[0]) touchedFirst = true;
      }
    }
  }
  if (profile.subjectCourses && Object.keys(profile.subjectCourses).length === 0) delete profile.subjectCourses;
  // The flat fields mirror the first subject's course. Clearing the first
  // subject's entry must clear the mirror too, or the old qualification
  // resolves again through the legacy shape.
  if (touchedFirst) L.syncFlatCourse(profile, true);
  return profile;
}

function describe(change) {
  return change.flat
    ? `flat course ${change.spec}${change.level ? `/${change.level}` : ""}`
    : `${change.subject}: ${change.spec}${change.level ? `/${change.level}` : ""}`;
}

// ── Self-test: the rule, on fixtures, with no store ────────────────────────
function selfTest() {
  let checks = 0;
  const ok = (condition, message) => {
    checks += 1;
    if (!condition) throw new Error(`self-test failed: ${message}`);
  };

  const cases = [
    {
      name: "England Year 8 with GCSE Foundation",
      profile: { country: "GB", grade: "Year 8", subjects: ["maths"], spec: "uk-gcse", specLevel: "foundation" },
      stage: "gb-ks3",
      changes: 1,
    },
    {
      name: "England Year 8 with a per-subject GCSE",
      profile: { country: "GB", grade: "Year 8", subjects: ["maths"], subjectCourses: { maths: { spec: "uk-gcse", specLevel: "higher" } } },
      stage: "gb-ks3",
      changes: 1,
    },
    {
      name: "Cameroon Form 3 with a GCE O Level",
      profile: { country: "CM", pathway: "cm-anglophone-general-secondary", grade: "Form 3", subjects: ["maths"], subjectCourses: { maths: { spec: "cm-gce-o", specLevel: "form5" } } },
      stage: "cm-lower-secondary",
      changes: 1,
    },
    {
      name: "Guatemala 2º básico with the diversificado course",
      profile: { country: "GT", grade: "2º básico", subjects: ["maths"], spec: "gt-diversificado", specLevel: "5-diversificado" },
      stage: "gt-ciclo-basico",
      changes: 1,
    },
    {
      name: "Guatemala 4º diversificado physics with the maths Graduandos",
      profile: { country: "GT", grade: "4º diversificado", subjects: ["physics"], subjectCourses: { physics: { spec: "gt-diversificado", specLevel: "5-diversificado" } } },
      stage: "gt-diversificado",
      changes: 1,
    },
  ];

  for (const testCase of cases) {
    const plan = planForProfile(testCase.profile);
    ok(Boolean(plan), `${testCase.name}: no plan produced`);
    ok(plan.stage.id === testCase.stage, `${testCase.name}: wrong stage ${plan.stage?.id}`);
    ok(plan.changes.length === testCase.changes, `${testCase.name}: wrong change count`);
    applyPlan(testCase.profile, plan);
    const subject = (testCase.profile.subjects ?? [])[0];
    const after = S.resolveCourse(testCase.profile, subject);
    ok(after.complete && after.status === "unmapped" && after.mapped === false,
      `${testCase.name}: after-state is not a complete, unmapped pathway (${JSON.stringify({ complete: after.complete, status: after.status, mapped: after.mapped, gaps: after.gaps })})`);
    ok(after.spec === null, `${testCase.name}: a specification survived the migration`);
    ok(after.stage?.id === testCase.stage, `${testCase.name}: the stage did not survive the migration`);
    ok(after.gaps.length === 0, `${testCase.name}: the migrated record still reports gaps`);
  }

  // A MATHS GRADUANDOS ON THE DIVERSIFICADO STAGE IS A REAL COURSE. The stage
  // has a maths qualification, so the migration must leave maths alone while it
  // clears the stale physics course above.
  ok(planForProfile({ country: "GT", grade: "4º diversificado", subjects: ["maths"], spec: "gt-diversificado", specLevel: "5-diversificado" }) === null,
    "a 4º diversificado maths Graduandos was proposed for migration");

  // A QUALIFICATION STAGE IS NEVER TOUCHED. Year 11 GCSE Higher is a real
  // course and the migration must leave it exactly as it is.
  const gcse = { country: "GB", grade: "Year 11", subjects: ["maths"], spec: "uk-gcse", specLevel: "higher" };
  ok(planForProfile(gcse) === null, "a Year 11 GCSE Higher record was proposed for migration");
  const before = S.resolveCourse(gcse, "maths");
  ok(before.complete && before.mapped && before.spec?.id === "uk-gcse" && before.tier?.id === "higher",
    "the Year 11 GCSE Higher record does not resolve before the migration");

  // A RECORD WITH NOTHING STORED IS NOT A RECORD TO CHANGE.
  ok(planForProfile({ country: "GB", grade: "Year 8", subjects: ["maths"] }) === null,
    "a Year 8 record with no stored qualification was proposed for migration");

  // AN EARLY-ENTRY QUALIFICATION THAT GENUINELY COVERS THE YEAR IS KEPT. No
  // specification in this repository declares Year 8, so the test is expressed
  // as the rule, not as a fixture that would require inventing one.
  const coverageRule = { country: "GB", grade: "Year 8", subjects: ["maths"], spec: "uk-gcse" };
  const resolved = S.resolveCourse(coverageRule, "maths");
  ok(resolved.yearCovered === false,
    "GCSE now claims to cover Year 8; the migration's precondition needs re-reading");

  console.log(`✓ curriculum-stage migration self-test: ${checks} checks passed`);
}

if (SELF_TEST) {
  selfTest();
  process.exit(0);
}

// ── Store pass ─────────────────────────────────────────────────────────────
// Required lazily so `--self-test` never resolves a DATA_DIR or opens a
// database. The store is the SAME port the application uses, so a migration
// written against the file backend cannot disagree with Postgres about a record.
const { activeStorage } = require("../.verify/server/storage-file.js");
const storage = activeStorage();

const states = await storage.listProfiles();
const planned = [];
for (const state of states) {
  const plan = planForProfile(state.profile);
  if (plan) planned.push({ state, plan });
}

console.log(`store: ${storage.kind}`);
console.log(`profiles: ${states.length}`);
console.log(`records in a non-qualification stage carrying a qualification: ${planned.length}`);
for (const { state, plan } of planned) {
  console.log(`  · ${state.profile.id} · ${state.profile.country ?? "??"} · ${state.profile.grade ?? "(no year)"} · ${plan.stage.id} → ${plan.changes.map(describe).join("; ")}`);
}

if (!APPLY) {
  console.log("");
  console.log("DRY RUN — nothing written. Re-run with --apply to remove those qualifications.");
  process.exit(0);
}

for (const { state, plan } of planned) {
  applyPlan(state.profile, plan);
  await storage.saveProfile(state);
}
console.log("");
console.log(`✓ applied to ${planned.length} record(s); country, pathway, year and subjects unchanged.`);
