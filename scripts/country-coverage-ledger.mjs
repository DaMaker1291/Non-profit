#!/usr/bin/env node
// ── THE COUNTRY COVERAGE LEDGER ─────────────────────────────────────────────
//
// THE QUESTION THIS ANSWERS. "Are all countries' curricula there?" is not one
// question. The picker offers 251 country/territory choices; a recorded national
// route exists for 71 of them; a source is on file for some of those routes; a
// subject specialist has reviewed none of the mappings. A reader who collapses
// those into one number will either believe the app covers 251 national
// curricula or conclude it covers none. Both are false.
//
// WHAT THIS FILE IS. A generated, checked ledger of every country choice, the
// national route it has (or the explicit statement that it has none), the
// source URLs on file, and the review state. It is deliberately a document and
// not a second registry: `lib/curricula/registry.ts` is the data, and this is
// the audit surface a person can read.
//
// WHAT IT REFUSES TO DO. It never adds a route. A national route needs the
// system's own years, qualifications, awarding body and a source; inventing
// those for the 180 choices without one is the fake coverage the curriculum
// gate and OPENMIND_SCOPE.json exist to prevent. The no-route table is a
// research queue, not a hole to fill with plausible-looking rows.
//
// Run:
//   npm run country:ledger          write the ledger
//   npm run country:ledger:check    fail if the ledger is stale
//
// The check is wired into `npm run verify`, so a registry change cannot leave
// the published coverage statement behind.
// ─────────────────────────────────────────────────────────────────────────────
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

compileEngines();
const require = createRequire(import.meta.url);
const worlds = require("../.verify/world-countries.js");
const registry = require("../.verify/curricula/registry.js");
const availability = require("../.verify/curricula/availability.js");
const mappings = require("../.verify/curricula/mappings.js");

const OUT = path.join(process.cwd(), "docs", "country-research", "COUNTRY_COVERAGE_LEDGER.md");
const CHECK = process.argv.includes("--check");

const NAME = new Map(worlds.WORLD_COUNTRIES.map((c) => [c.code, c.name]));
const codes = worlds.WORLD_COUNTRIES.map((c) => c.code);
const nationalPaths = registry.allPathways().filter((p) => p.pathwayType === "national");
const nationalCodes = registry.nationalRouteCodes();
const reviewRank = (status) => registry.REVIEW_ORDER.indexOf(status);
const strongest = (statuses) => statuses.reduce((best, s) => (reviewRank(s) > reviewRank(best) ? s : best), "unmapped");
const escapeCell = (value) => String(value ?? "").replace(/\|/g, "\\|").replace(/\s+/g, " ").trim();
// A national route can cite a stage-specific framework (e.g. a non-qualification
// Key Stage) as well as route-level documents. Both belong to the source set;
// the registry owns that union once for every generated surface.
const pathSources = registry.pathwaySourceUrls;
const host = (url) => {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
};

const rows = codes.map((code) => {
  const paths = registry.nationalPathwaysFor(code);
  const sources = [...new Set(paths.flatMap(pathSources))].sort();
  const specs = [...new Set(paths.flatMap((p) => p.specificationIds))].sort();
  const years = [...new Set(paths.flatMap((p) => p.schoolYears.map((y) => y.label)))];
  const offered = registry.pathwayChoices(code).filter((p) => p.pathwayType !== "national");
  return {
    code,
    name: NAME.get(code) ?? code,
    paths,
    hasNational: paths.length > 0,
    sources,
    specs,
    years,
    notes: [...new Set(paths.flatMap((p) => (p.sourceNote ? [p.sourceNote] : [])))],
    offered,
    record: paths.length ? strongest(paths.map((p) => p.recordReview)) : "—",
    mapping: paths.length ? strongest(paths.map((p) => p.mappingReview)) : "—",
  };
});

// ── The ledger's own facts, computed from the registry ──────────────────────
const countriesWithNational = new Set(nationalPaths.map((p) => p.countryCode)).size;
const noRoute = rows.filter((r) => !r.hasNational);
const nationalRows = rows.filter((r) => r.hasNational).sort((a, b) => a.name.localeCompare(b.name, "en"));
const noRouteRows = noRoute.sort((a, b) => a.name.localeCompare(b.name, "en"));
const unsourcedPaths = nationalPaths.filter((p) => pathSources(p).length === 0);
const sourcedPaths = nationalPaths.length - unsourcedPaths.length;
const researchedPaths = nationalPaths.filter((p) => registry.reviewAtLeast(p.recordReview, "researched")).length;
const mappedPaths = nationalPaths.filter((p) => !registry.reviewAtLeast(p.recordReview, "researched"));
const sourcedMappedPaths = mappedPaths.filter((p) => pathSources(p).length > 0);
const unsourcedMappedPaths = mappedPaths.filter((p) => pathSources(p).length === 0);
const namesFor = (paths) =>
  [...new Set(paths.map((p) => NAME.get(p.countryCode) ?? p.countryCode))]
    .sort((a, b) => a.localeCompare(b, "en"))
    .join(", ") || "none";
const reviewedMappings = registry.allPathways().filter((p) => registry.reviewAtLeast(p.mappingReview, "reviewed")).length;
// A PATHWAY LABEL IS NOT A MAPPING FILE. `mappingReview: "mapped"` is the
// registry's own state for every route; only two course specifications have a
// concept-by-concept mapping on file (`CONCEPT_MAPPINGS`). The ledger must not
// read the label as 72 syllabus mappings.
const conceptMappingsOnFile = mappings.CONCEPT_MAPPINGS.length;
const conceptMappedSpecs = new Set(mappings.CONCEPT_MAPPINGS.map((m) => m.specId));
const reviewedConceptMappings = mappings.CONCEPT_MAPPINGS.filter((m) => mappings.mappingIsReviewed(m)).length;
const totalSources = new Set(nationalPaths.flatMap(pathSources)).size;
const multiSystem = [...new Set(nationalPaths.map((p) => p.countryCode))]
  .map((code) => ({ code, count: nationalPaths.filter((p) => p.countryCode === code).length }))
  .filter((x) => x.count > 1)
  .sort((a, b) => a.code.localeCompare(b.code));
const multiSystemNote = multiSystem
  .map((m) => `${NAME.get(m.code) ?? m.code} runs ${m.count} systems`)
  .join("; ");

// ── Assertions the ledger is worth trusting for ─────────────────────────────
// These are not a second curriculum gate. They are the invariants that make the
// DOCUMENT true: every choice appears once, a country with no route has no
// national pathway, no country is handed somebody else's national pathway, and
// a "researched" route has a source. A count may move when the registry moves;
// the ledger regenerates, and `--check` is what catches a stale copy.
const problems = [];
if (rows.length !== worlds.WORLD_COUNTRIES.length) {
  problems.push(`the ledger has ${rows.length} rows for ${worlds.WORLD_COUNTRIES.length} country choices`);
}
if (new Set(codes).size !== codes.length) problems.push("a country code appears twice in the picker");
if (countriesWithNational !== nationalCodes.length) {
  problems.push(`nationalRouteCodes() has ${nationalCodes.length} countries but the pathways cover ${countriesWithNational}`);
}
if (nationalPaths.length !== nationalCodes.length + multiSystem.reduce((s, m) => s + m.count - 1, 0)) {
  problems.push(`the ${nationalPaths.length} national pathways do not reconcile with ${nationalCodes.length} countries and their extra systems`);
}
for (const row of rows) {
  if (row.hasNational !== (row.paths.length > 0)) problems.push(`${row.code}: national flag disagrees with its pathways`);
  if (!row.hasNational && row.paths.length > 0) problems.push(`${row.code}: has a national pathway but is listed as no-route`);
  if (row.hasNational && row.paths.length === 0) problems.push(`${row.code}: is listed as national with no pathway`);
  if (availability.offersForeignNational(row.code)) problems.push(`${row.code}: is offered another country's national pathway`);
  for (const p of row.paths) {
    if (p.countryCode !== row.code) problems.push(`${row.code}: national pathway ${p.id} belongs to ${p.countryCode}`);
    if (registry.reviewAtLeast(p.recordReview, "researched") && pathSources(p).length === 0) {
      problems.push(`${row.code}: ${p.id} claims ${p.recordReview} with no source`);
    }
  }
}
if (problems.length) {
  console.error("Country coverage ledger is not trustworthy:");
  for (const problem of problems) console.error(`  · ${problem}`);
  process.exit(1);
}

// ── The document ────────────────────────────────────────────────────────────
const lines = [];
lines.push("<!-- Generated by scripts/country-coverage-ledger.mjs. Do not edit by hand: run `npm run country:ledger`. -->");
lines.push("");
lines.push("# Country curriculum coverage ledger");
lines.push("");
lines.push("> Every country/territory choice the enrolment picker offers, the national");
lines.push("> curriculum the registry actually records for it, and the source and review");
lines.push("> state of that record. **This is not a claim that all 251 choices have a");
lines.push("> national curriculum.** It is the exact list of which do, which do not, and");
lines.push("> what has been checked.");
lines.push("");
lines.push("## Summary");
lines.push("");
lines.push("| Measure | Count |");
lines.push("|---|---:|");
lines.push(`| Country/territory choices in the picker | ${rows.length} |`);
lines.push(`| Countries with a recorded national route | ${countriesWithNational} |`);
lines.push(`| National pathways${multiSystemNote ? ` (${multiSystemNote})` : ""} | ${nationalPaths.length} |`);
lines.push(`| Choices with no national route | ${noRouteRows.length} |`);
lines.push(`| National pathways with at least one source URL | ${sourcedPaths} of ${nationalPaths.length} |`);
lines.push(`| National pathways with **no source URL** | ${unsourcedPaths.length} |`);
lines.push(`| Distinct source URLs across national routes (route and stage) | ${totalSources} |`);
lines.push(`| National pathways whose structural record is \`researched\` | ${researchedPaths} |`);
lines.push(`| National pathways whose structural record is \`mapped\` | ${mappedPaths.length} |`);
lines.push(`| Maths course specifications with a concept-by-concept mapping on file | ${conceptMappingsOnFile} |`);
lines.push(`| Concept mappings with a named reviewer | ${reviewedConceptMappings} |`);
lines.push(`| Pathways whose mapping label is \`reviewed\` or above | ${reviewedMappings} |`);
lines.push("");
lines.push("**Read the columns as separate facts.** A recorded route means the years,");
lines.push("qualifications and awarding body are modelled. A source on file means the");
lines.push("route points at an authoritative reference. `recordReview: researched` means");
lines.push("at least one source is on file; it is a registry label, not proof that every");
lines.push(`year was read, and it does **not** mean the concept mapping was reviewed. \`mappingReview: mapped\` is the pathway label; only ${conceptMappingsOnFile} course`);
lines.push("specifications have a concept-by-concept mapping on file, and no specialist");
lines.push("has signed one, in any country. Classroom validation is zero everywhere.");
lines.push("");
lines.push(`A source on file is not a live-page check either: official sites can block or time out, so \`${sourcedPaths}/${nationalPaths.length}\` means that many routes name an authoritative reference, not that every URL was reachable from this machine. The generated \`SOURCE_REACHABILITY.json\` report records the last probe, every blocked URL that was read directly, and every route that remains unsourced.`);
lines.push("");
if (multiSystem.length) {
  lines.push(`The pathway count exceeds the country count because ${multiSystemNote}.`);
  lines.push("");
}
lines.push("## The six facts, not one number");
lines.push("");
lines.push("| Fact | What it means | Count |");
lines.push("|---|---|---:|");
lines.push(`| Country availability | A learner can name this country/territory | ${rows.length} |`);
lines.push(`| National route | A school system is recorded for it | ${countriesWithNational} |`);
lines.push(`| Curriculum source | At least one source URL is on file for that route | ${sourcedPaths} of ${nationalPaths.length} pathways |`);
lines.push(`| Concept mapping | A maths concept-by-concept mapping file exists for the course | ${conceptMappingsOnFile} specifications (all ${nationalPaths.length} pathways carry the \`mapped\` label) |`);
lines.push(`| Mapping review | A subject specialist has reviewed that mapping | ${reviewedConceptMappings} |`);
lines.push("| Classroom validation | A real class has been taught and assessed | 0 |");
lines.push("");
lines.push(`A route record is **not** a syllabus mapping. Only ${conceptMappingsOnFile} maths specifications`);
lines.push(`have a concept-by-concept mapping on file (${[...conceptMappedSpecs].sort().join(", ")});`);
lines.push("every pathway carries the `mapped` label, which is OpenMind's own mapping state,");
lines.push("not a specialist's review. The app's concept coverage is OpenMind's own; the");
lines.push("curriculum gate reports the mapping state separately.");
lines.push("");
lines.push("## National route records");
lines.push("");
lines.push("`National` here means a country-level route record, not a claim that one national syllabus governs every school. Federal and provincial systems — the US, Canada, Australia, Mexico and Brazil — are modelled at country level; their specifications and boards say what each route covers.");
lines.push("");
lines.push(`${nationalRows.length} countries hold ${nationalPaths.length} national pathways.`);
lines.push("");
lines.push("| Code | Country | System | Years | Specifications | Sources | Record | Mapping |");
lines.push("|---|---|---|---|---|---|---|---|");
for (const row of nationalRows) {
  const system = row.paths.map((p) => p.name).join("<br>");
  const years = row.years.join(", ") || "—";
  const specs = row.specs.join(", ") || "—";
  const sources = row.sources.length
    ? row.sources.map((u) => `[${escapeCell(host(u))}](${u})`).join("<br>")
    : "**none**";
  lines.push(`| ${row.code} | ${escapeCell(row.name)} | ${escapeCell(system)} | ${escapeCell(years)} | ${escapeCell(specs)} | ${sources} | ${row.record} | ${row.mapping} |`);
}
lines.push("");
lines.push(`Only ${conceptMappingsOnFile} maths course specifications (${[...conceptMappedSpecs].sort().join(", ")}) have a concept-by-concept mapping on file; the \`mapping\` column is the pathway label, not a syllabus mapping.`);
lines.push("");
lines.push("### Source gaps in recorded national routes");
lines.push("");
if (unsourcedPaths.length === 0) {
  lines.push("None: every recorded national pathway has at least one source URL.");
  lines.push("");
} else {
  lines.push(`${unsourcedPaths.length} national pathways have no source URL. They are`);
  lines.push("structurally recorded but **not** sourced, so they are not evidence of a");
  lines.push("verified curriculum. The ledger names them rather than hiding the gap:");
  lines.push("");
  const gapCodes = [...new Set(unsourcedPaths.map((p) => p.countryCode))].sort();
  for (const code of gapCodes) {
    const paths = unsourcedPaths.filter((p) => p.countryCode === code);
    lines.push(`- **${code}** — ${NAME.get(code) ?? code} (${paths.map((p) => p.name).join("; ")})`);
  }
  lines.push("");
}
lines.push(`Of ${nationalPaths.length} national pathways, ${researchedPaths} are \`researched\` and ${mappedPaths.length} are \`mapped\`.`);
lines.push(`The mapped routes are ${namesFor(mappedPaths)}. ${sourcedMappedPaths.length} of them carry at least one source (${namesFor(sourcedMappedPaths)}); ${unsourcedMappedPaths.length} carry none (${namesFor(unsourcedMappedPaths)}).`);
lines.push("`mapped` means the record's years and qualifications have not been read against a source. A source on file is not a structural read; the label is not proof of a read.");
const sourceNotes = nationalRows.flatMap((row) => row.notes.map((note) => ({ code: row.code, name: row.name, note })));
if (sourceNotes.length) {
  lines.push("");
  lines.push("### Source limitations");
  lines.push("");
  for (const item of sourceNotes) {
    lines.push(`- **${item.code}** — ${escapeCell(item.name)}: ${escapeCell(item.note)}`);
  }
}
lines.push("");
lines.push(`## No national curriculum recorded (${noRouteRows.length} choices)`);
lines.push("");
lines.push("These countries and territories can be named, but the registry does **not**");
lines.push("record a national route for them. A learner there is offered the international");
lines.push("programmes and the independent skills pathway; that is not a mapping of the");
lines.push("country's curriculum, and no national curriculum is claimed. They are the");
lines.push("research queue, not a silent fallback.");
lines.push("");
lines.push("| Code | Country/territory | Offered instead |");
lines.push("|---|---|---|");
for (const row of noRouteRows) {
  const offered = row.offered.map((p) => p.name).join("; ") || "—";
  lines.push(`| ${row.code} | ${escapeCell(row.name)} | ${escapeCell(offered)} |`);
}
lines.push("");
lines.push("## What would make a missing country real");
lines.push("");
lines.push("A national curriculum is not a row in a table. For each country, the work is:");
lines.push("");
lines.push("1. Read the current official curriculum or syllabus from the ministry or");
lines.push("   awarding body, and record its URL and publication date.");
lines.push("2. Record the system's own years, stages, qualifications and awarding bodies.");
lines.push("3. Map the concepts OpenMind actually teaches onto that syllabus, concept by");
lines.push("   concept, and record the mapping in `lib/curricula/mappings.ts`.");
lines.push("4. Have a subject specialist review that mapping and record their name and");
lines.push("   date. Until then, the mapping stays `mapped`, not `reviewed`.");
lines.push("5. Only then add the route and its specification to the registry, with its");
lines.push("   source, and regenerate this ledger.");
lines.push("");
lines.push(`The ${noRouteRows.length} no-route choices cannot be made real by code. Inventing years,`);
lines.push("qualifications or sources for them would make the product look more capable");
lines.push("without making it more useful, which is exactly what `OPENMIND_SCOPE.json`");
lines.push("freezes.");
lines.push("");
lines.push("## Reproduce this ledger");
lines.push("");
lines.push("```bash");
lines.push("npm run country:ledger        # regenerate");
lines.push("npm run country:ledger:check  # fail if this file is stale");
lines.push("npm run country:sources       # probe the source URLs and write SOURCE_REACHABILITY.json");
lines.push("npm run country:sources:check # no network; fail if the report is stale or a source is unreadable");
lines.push("```");
lines.push("");

const text = lines.join("\n");

if (CHECK) {
  if (!fs.existsSync(OUT)) {
    console.error(`Country coverage ledger is missing: ${OUT}`);
    console.error("Run `npm run country:ledger`.");
    process.exit(1);
  }
  const current = fs.readFileSync(OUT, "utf8");
  if (current !== text) {
    console.error("Country coverage ledger is stale.");
    console.error("Run `npm run country:ledger` and include the diff in the review.");
    process.exit(1);
  }
  console.log(
    `Country coverage ledger is current: ${rows.length} choices, ${countriesWithNational} countries with a national route, ` +
    `${noRouteRows.length} without one, ${sourcedPaths}/${nationalPaths.length} paths sourced, ${researchedPaths}/${nationalPaths.length} structurally researched, ${conceptMappingsOnFile} concept mappings on file, ${reviewedMappings} reviewed mappings.`,
  );
  process.exit(0);
}

fs.writeFileSync(OUT, text, "utf8");
console.log(
  `Country coverage ledger → ${path.relative(process.cwd(), OUT)}: ${rows.length} choices, ` +
  `${countriesWithNational} countries with a national route, ${noRouteRows.length} without one, ` +
  `${sourcedPaths}/${nationalPaths.length} paths sourced, ${researchedPaths}/${nationalPaths.length} structurally researched, ${unsourcedPaths.length} source gaps, ${conceptMappingsOnFile} concept mappings on file, ${reviewedMappings} reviewed mappings.`,
);
