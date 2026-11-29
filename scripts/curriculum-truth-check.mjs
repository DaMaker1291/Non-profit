#!/usr/bin/env node
// ── COUNTRY → COURSE TRUTHFULNESS ──────────────────────────────────────────
//
// The audit's Phase 3 asks for three things this can check without a human:
// that no country is ever handed another country's national curriculum, that
// the 251/70/71/181 numbers reconcile, and that the absence of a national
// mapping is labelled in every one of the fifteen languages rather than only
// in English.
//
// The numbers are asserted ABSOLUTELY. They are not a target and not a claim of
// coverage — they are the shape the product currently has, and a change to them
// is a decision that must be made deliberately rather than noticed later.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

compileEngines();
const require = createRequire(import.meta.url);
const availability = require("../.verify/curricula/availability.js");
const registry = require("../.verify/curricula/registry.js");
const world = require("../.verify/world-countries.js");
const spec = require("../.verify/specifications.js");

let passed = 0;
let failed = 0;
const ok = (condition, label) => {
  if (condition) passed += 1;
  else {
    failed += 1;
    console.error(`  ✗ ${label}`);
  }
};

console.log("▸ Curriculum availability");

const cov = availability.curriculumCoverage();
const codes = world.WORLD_COUNTRIES.map((c) => c.code);

ok(cov.countryChoices === 251, `251 country choices (${cov.countryChoices})`);
ok(cov.withNationalRoute === 71, `71 countries hold a national route (${cov.withNationalRoute})`);
ok(cov.nationalPathways === 72, `those countries hold 72 national pathways (${cov.nationalPathways})`);
ok(cov.withoutNationalRoute === 180, `180 choices have no national route (${cov.withoutNationalRoute})`);
ok(
  cov.withNationalRoute + cov.withoutNationalRoute === cov.countryChoices,
  "the two availability counts partition the country list",
);
ok(
  cov.nationalPathways === cov.withNationalRoute + cov.multiSystemCountries.reduce((s, m) => s + m.pathways - 1, 0),
  "the pathway count is countries plus their extra systems",
);
ok(
  cov.multiSystemCountries.length === 1 && cov.multiSystemCountries[0].code === "CM" && cov.multiSystemCountries[0].pathways === 2,
  `the reconciliation names Cameroon's two systems (${JSON.stringify(cov.multiSystemCountries)})`,
);
ok(cov.explanation.includes("Cameroon runs 2 systems"), "the explanation states the reconciliation, computed from the data");

// ── NO COUNTRY IS OFFERED ANOTHER COUNTRY'S NATIONAL CURRICULUM ────────────
const foreign = codes.filter((c) => availability.offersForeignNational(c));
ok(foreign.length === 0, `no country is offered a foreign national pathway (${foreign.slice(0, 5).join(", ") || "none"})`);

// ── EVERY CHOICE LEADS SOMEWHERE ───────────────────────────────────────────
const empty = codes.filter((c) => registry.pathwayChoices(c).length === 0);
ok(empty.length === 0, `every country offers at least one pathway (empty: ${empty.join(", ") || "none"})`);

// ── A QUALIFICATION CANNOT BE PULLED ACROSS A BORDER ───────────────────────
// One sampled spec per country is enough: the rule is `pathwayChoices`, not a
// per-spec table, and a violation would show on any of them.
const specs = spec.SPECIFICATIONS ?? [];
ok(specs.length > 0, "the specification registry is readable");
let crossed = 0;
for (const code of ["GB", "NG", "IN", "ZA", "CM", "KE", "FR", "US"]) {
  for (const s of specs.slice(0, 6)) {
    const pw = registry.pathwayForSpec(code, s.id);
    if (pw && pw.countryCode && pw.countryCode !== code && pw.pathwayType === "national") crossed += 1;
  }
}
ok(crossed === 0, `no sampled qualification resolves through a foreign national pathway (${crossed})`);

// ── THE SENTENCE NEVER OVERCLAIMS ──────────────────────────────────────────
const unmapped = availability.countryAvailability("FR");
const noRouteCode = codes.find((c) => !cov.withNationalRoute || !registry.nationalRouteCodes().includes(c));
ok(!!noRouteCode, "there is a country without a national route to test");
if (noRouteCode) {
  const absent = availability.countryAvailability(noRouteCode);
  ok(absent.national.available === false, `${noRouteCode} reports no national route`);
  ok(absent.curriculumResearch === "not-recorded", `${noRouteCode} reports no curriculum research`);
  ok(absent.mapping === "not-mapped", `${noRouteCode} reports no mapping`);
  ok(absent.fallback.pathwayIds.length > 0, `${noRouteCode} still offers a course`);
  ok(/not a mapping/i.test(absent.sentence), `${noRouteCode}'s sentence says what it is NOT`);
  ok(!/national curriculum recorded/i.test(absent.sentence), `${noRouteCode}'s sentence does not claim a national curriculum`);
}
const mapped = availability.countryAvailability("GB");
ok(/no curriculum specialist has reviewed/i.test(mapped.sentence), "a mapped country says the mapping is unreviewed");

// ── THE UAE ASKS, AND BRITISH/INDIAN ARE REAL COURSES ──────────────────────
// The reproduction of the reported defect: the UAE record offered only the MOE
// course, preselected it, and a British- or Indian-school pupil could not reach
// their own system from the country's own choice. These are the regressions.
const ae = availability.countryAvailability("AE");
ok(ae.national.available && ae.international.pathwayIds.includes("int-british"),
  "the UAE records the MOE system and the British programme beside it");
ok(ae.international.pathwayIds.includes("int-indian") &&
  ae.international.pathwayIds.includes("int-american") &&
  ae.international.pathwayIds.includes("int-international"),
  `British, American, IB and Indian are all offered (${ae.international.pathwayIds.join(", ")})`);
const internationalNames = ae.international.pathwayIds.map((id) => registry.pathwayById(id)?.name ?? "");
ok(internationalNames.every((name) => name && ae.sentence.includes(name)),
  `the availability sentence names every international pathway (${internationalNames.length})`);
ok(registry.initialPathwayFor("AE") === "",
  "the UAE course screen does not preselect the MOE pathway");
ok(registry.pathwayQuestionNeeded("AE") === true && registry.pathwayChoiceRequired("AE") === true,
  "and a UAE learner is asked which school system they follow");

const britishSpecs = spec.specsFor("AE", "int-british").map((s) => s.id);
ok(britishSpecs.includes("uk-gcse") && britishSpecs.includes("uk-alevel"),
  `a British-school pupil is offered GCSE and A-Level (${britishSpecs.join(", ")})`);
ok(!britishSpecs.includes("ae-moe"), "and is not offered the MOE course as their own");
const cambridgeSpecs = spec.specsFor("AE", "int-international").map((s) => s.id);
ok(cambridgeSpecs.includes("int-igcse") && cambridgeSpecs.includes("int-ib"),
  `Cambridge IGCSE and the IB remain a separate choice (${cambridgeSpecs.join(", ")})`);
const britishCourse = spec.resolveCourse({
  country: "AE", pathway: "int-british", grade: "Year 11", subjects: ["maths"],
  subjectCourses: { maths: { spec: "uk-gcse", specLevel: "higher" } },
}, "maths");
ok(britishCourse.complete && britishCourse.spec?.id === "uk-gcse" && britishCourse.gaps.length === 0,
  `British + Year 11 + GCSE Higher completes a course (${JSON.stringify({ spec: britishCourse.spec?.id, gaps: britishCourse.gaps })})`);

const indianSpecs = spec.specsFor("AE", "int-indian").map((s) => s.id);
ok(indianSpecs.includes("in-cbse") && indianSpecs.includes("in-icse"),
  `an Indian-school pupil is offered CBSE and ICSE (${indianSpecs.join(", ")})`);
ok(!indianSpecs.includes("ae-moe"), "and is not offered the MOE course as their own");
const indianCourse = spec.resolveCourse({
  country: "AE", pathway: "int-indian", grade: "Class 10", subjects: ["maths"],
  subjectCourses: { maths: { spec: "in-cbse", specLevel: "class10" } },
}, "maths");
ok(indianCourse.complete && indianCourse.spec?.id === "in-cbse" && indianCourse.gaps.length === 0,
  `Indian + Class 10 + CBSE completes a course (${JSON.stringify({ spec: indianCourse.spec?.id, gaps: indianCourse.gaps })})`);

const ungated = spec.courseGaps(
  { country: "AE", grade: "Year 11", subjects: ["maths"], subjectCourses: { maths: { spec: "int-igcse", specLevel: "extended" } } },
  "maths",
);
ok(ungated.includes("pathway"),
  "a UAE course with no system chosen is refused by the course gate, not silently defaulted");

// ── EVERY COUNTRY LISTS EVERY INTERNATIONAL PROGRAMME ─────────────────────
// The reported defect: a country with no national route offered only the
// Cambridge/IB default, so a British-, American-, Indian-, French- or
// Filipino-school pupil could not name their own system. The rule is now
// global: every international programme is listed in every country unless the
// national route already teaches exactly that course — so the UK does not get
// a second "British" entry beside its own system, and India does not get a
// second "Indian" one.
const missingInternational = [];
for (const code of codes) {
  const rec = registry.countryRecord(code);
  const nationalSpecs = new Set((rec?.nationalPathways ?? []).flatMap((p) => p.specificationIds));
  const available = new Set(registry.internationalPathwaysFor(code).map((p) => p.id));
  for (const p of registry.allPathways().filter((p) => p.pathwayType === "international")) {
    if (available.has(p.id)) continue;
    if (p.specificationIds.every((id) => nationalSpecs.has(id))) continue;
    missingInternational.push(`${code}:${p.id}`);
  }
}
ok(missingInternational.length === 0,
  `every country lists every international programme it does not already teach (${missingInternational.length} missing${missingInternational.length ? `: ${missingInternational.slice(0, 6).join(", ")}` : ""})`);

const ngInternational = registry.internationalPathwaysFor("NG").map((p) => p.id);
const expectedInternational = ["int-british", "int-american", "int-indian", "int-pakistani",
  "int-french", "int-german", "int-canadian", "int-filipino", "int-international"];
ok(expectedInternational.every((id) => ngInternational.includes(id)),
  `Nigeria lists all ${expectedInternational.length} international programmes, not only Cambridge/IB (${ngInternational.length})`);

// The two registry codes that are not picker countries are held to the same
// rule: "International" is a record whose programmes ARE the route, and the
// "prefer not to say" code is the learner the independent pathway exists for.
// A stale country-code filter dropped every programme for one and the skills
// pathway for the other, because those codes are the pathways' own owner.
for (const code of ["INT", "XX"]) {
  const ids = registry.pathwayChoices(code).map((p) => p.id);
  ok(ids.length === expectedInternational.length + 1 && ids.includes("int-independent"),
    `${code} lists every programme and the skills pathway (${ids.length})`);
}

const gbInternational = registry.internationalPathwaysFor("GB").map((p) => p.id);
ok(!gbInternational.includes("int-british") && registry.pathwayChoices("GB").some((p) => p.id === "gb-national"),
  "the UK does not list a second British pathway beside its own national route");
const usInternational = registry.internationalPathwaysFor("US").map((p) => p.id);
ok(!usInternational.includes("int-american"),
  "the US does not list a second American pathway beside its own national route");

// ── THE LABEL EXISTS IN ALL FIFTEEN LANGUAGES ──────────────────────────────
// `curr.unmapped` is the string the course screen shows for a country with no
// national course. It is a dictionary key, so "labelled" means labelled for a
// learner who does not read English — a test that only checked the English
// string would pass while fourteen languages said nothing.
const i18nSource = fs.readFileSync(path.join(process.cwd(), "lib/i18n.ts"), "utf8");
const labelCount = (i18nSource.match(/"curr\.unmapped"\s*:/g) ?? []).length;
ok(labelCount === 15, `the no-national-mapping label is authored in all 15 dictionaries (${labelCount})`);

console.log(`  ${passed} passed, ${failed} failed`);
console.log(`  ${cov.explanation}`);
if (failed > 0) process.exitCode = 1;
