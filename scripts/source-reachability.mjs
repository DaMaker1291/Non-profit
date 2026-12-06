#!/usr/bin/env node
// ── NATIONAL SOURCE REACHABILITY ─────────────────────────────────────────────
//
// WHAT THIS ANSWERS. The country ledger says which routes have a source URL.
// It deliberately does not say whether that URL answered on the day a reviewer
// read it. This report does:
//
//   * every distinct route- and stage-level URL in the national registry;
//   * whether a live HTTP probe answered it (2xx/3xx) or it was blocked;
//   * for a blocked URL, whether a reviewer opened the page directly and what
//     they saw;
//   * every national pathway, the URLs it owns, and whether it has a readable
//     source at all;
//   * every route that still has no source URL.
//
// THE PROBE IS NOT THE CHECK. Official ministry sites block, time out and rate
// limit; a probe result is evidence about one run, not a permanent fact. Run
// `npm run country:sources` to refresh the evidence. `--check` is the no-network
// gate: it proves the committed report still covers the registry exactly and
// that no pathway marked `researched` rests only on blocked, unread URLs. It
// is wired into `npm run verify`.
//
// A direct read is recorded by hand in DIRECT_READS below, with the evidence
// that was actually seen. It is not inferred from a probe failure, and it does
// not turn a blocked URL into a reachable one: the report keeps both facts.
//
// Run:
//   npm run country:sources         probe, write JSON + Markdown
//   npm run country:sources:check   no network; fail if the report is stale or
//                                   a researched pathway has no readable source
// ─────────────────────────────────────────────────────────────────────────────
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

compileEngines();
const require = createRequire(import.meta.url);
const registry = require("../.verify/curricula/registry.js");
const worlds = require("../.verify/world-countries.js");

const OUT_DIR = path.join(process.cwd(), "docs", "country-research");
const JSON_PATH = path.join(OUT_DIR, "SOURCE_REACHABILITY.json");
const MD_PATH = path.join(OUT_DIR, "SOURCE_REACHABILITY.md");
const CHECK = process.argv.includes("--check");
const TIMEOUT_MS = 20_000;
const ATTEMPTS = 2;
const CONCURRENCY = 6;
const METHOD =
  "HTTP GET, redirect follow, 2 attempts, 20s timeout, 6 concurrent, browser user-agent; 2xx/3xx = answered";

// A probe is allowed to fail and still be useful evidence. These are the pages
// a reviewer opened through the readable-page tool after the probe blocked them.
// Keep the note about what was READ, not a guess from the URL.
const DIRECT_READS = new Map([
  [
    "https://www.knec.ac.ke/services/school-exams/k-c-s-e/",
    "read_url returned the KNEC K-C-S-E page with its secondary-examination description (2026-12-05).",
  ],
  [
    "https://www.deped.gov.ph/wp-content/uploads/2019/08/DO_s2019_021.pdf",
    "read_url returned the DepEd Order 021 policy text for the K to 12 programme (2026-12-05).",
  ],
  [
    "https://kurikulum.kemendikdasmen.go.id/file/paparan_kurikulum.pdf",
    "read_url returned the Kurikulum Merdeka presentation and its national applicability (2026-12-05).",
  ],
  [
    "https://moe.gov.et/storage/Books/Curriculum%20Framework%20for%20Ethiopian%20Education%20(KG%20%E2%80%93%20Grade%2012).pdf",
    "read_url returned the Ethiopian Curriculum Framework covering KG to Grade 12 (2026-12-05).",
  ],
  [
    "https://moe.gov.eg/en/examination-paper-for-general-education-general-secondary-stage/",
    "read_url returned Egypt's general-secondary examination-paper specifications page (2026-12-05).",
  ],
  [
    "https://moe.gov.jo/en/Education-System-in-Jordan",
    "read_url returned Jordan's education-system page and its philosophy of education (2026-12-05).",
  ],
  [
    "https://moe.gov.lk/wp-content/uploads/2026/10/Revised-National-Curriculum-Framework-for-General-Education-in-Sri-Lanka-English.pdf",
    "read_url returned Sri Lanka's revised National Curriculum Framework (2026-12-05).",
  ],
  [
    "https://www.education.gouv.fr/les-programmes-du-college-3203",
    "read_url returned France's collège programmes page (2026-12-05).",
  ],
  [
    "https://www.education.gouv.fr/les-programmes-du-lycee-general-et-technologique-9812",
    "read_url returned France's lycée général et technologique programmes page (2026-12-05).",
  ],
  [
    "https://www.mineducacion.gov.co/portal/micrositios-preescolar-basica-y-media/Evaluacion/Evaluacion-de-estudiantes/397384:Pruebas-saber",
    "read_url returned Colombia's Saber 11 assessment page (2026-12-05).",
  ],
  [
    "https://educacion.gob.ec/bachillerato-general/",
    "read_url returned Ecuador's Bachillerato General page (2026-12-05).",
  ],
  [
    "https://www.se.gob.hn/media/files/basica/cnb.pdf",
    "read_url returned Honduras's Currículo Nacional Básico (2026-12-05).",
  ],
  [
    "https://www.mined.gob.sv/programas-de-estudio",
    "read_url returned El Salvador's study-programmes library (2026-12-05).",
  ],
  [
    "https://ministeriodeeducacion.gob.do/sobre-nosotros/areas-institucionales/direccion-general-de-curriculo/diseno-curricular",
    "read_url returned the Dominican Republic's curriculum-design page and its secondary curriculum download (2026-12-05).",
  ],
  [
    "https://www.minesec.gov.cm/web/index.php/en/systeme-educatif-en/progammes-d-etudes-en",
    "read_url returned Cameroon's syllabus page (2026-12-05).",
  ],
  [
    "https://www.minesec.gov.cm/web/index.php/en/systeme-educatif-en/offre-de-formation-en/sous-systeme-anglophone-en",
    "read_url returned Cameroon's English sub-system training-offer page (2026-12-05).",
  ],
  [
    "https://www.men.gov.ma/fr/%C3%A9ducation-nationale",
    "read_url returned Morocco's national-education page, which supports the cycle structure but not a secondary subject syllabus (2026-12-05).",
  ],
  [
    "https://www.men.gov.ma/fr/documents-officiels",
    "read_url returned Morocco's official-documents library; no standalone secondary syllabus was readable there (2026-12-05).",
  ],
  [
    "https://moe.gov.et/resources/files/335/download",
    "read_url returned the ministry resource file; it is an EMIS report, not a curriculum document (2026-12-05).",
  ],
  [
    "https://www.minesec.gov.cm/web/index.php/fr/systeme-educatif/offre-de-formation/sous-systeme-francophone",
    "read_url returned Cameroon's francophone sub-system training-offer page (2026-12-05).",
  ],
  [
    "https://nacca.gov.gh/secondary-education-curriculum",
    "read_url returned the NaCCA secondary-education curriculum page (2026-12-05).",
  ],
  [
    "https://curricula.moed.gov.sy/classes/",
    "read_url returned the Syrian classes/curriculum page despite the expired certificate in the HTTP probe (2026-12-05).",
  ],
  [
    "https://moe.gov.jo/ar/node/17072",
    "read_url returned the Arabic education-system node (2026-12-05).",
  ],
  [
    "https://www.knec.ac.ke/wp-content/uploads/2026/06/GUIDELINES-ON-ADMINISTRATION-OF-THE-2026-KCSE-QUALIFYING-TEST.pdf",
    "read_url returned the 2026 KCSE qualifying-test guidelines PDF (2026-12-05).",
  ],
  [
    "https://cisce.org/icse-publications/",
    "read_url returned CISCE's ICSE publications page (2026-12-05).",
  ],
  [
    "https://cisce.org/wp-content/uploads/2026/11/ICSE-Year-2027-Examination-Timetable-and-Instructions-to-Candidates.pdf",
    "read_url returned the ICSE 2027 examination timetable and instructions PDF (2026-12-05).",
  ],
  [
    "https://dpfc-ci.net/documents/programmes-educatifs-et-guides-dexecution/programmes-educatifs-et-guides-dexecution-du-secondaire/",
    "read_url returned the DPFC secondary programme library page (2026-12-05).",
  ],
]);

const NAME = new Map(worlds.WORLD_COUNTRIES.map((c) => [c.code, c.name]));
const nationalCodes = registry.nationalRouteCodes().sort();
const nationalPaths = registry.allPathways().filter((p) => p.pathwayType === "national");

// One inventory entry per distinct URL. A URL shared by two routes or by a
// route and its stage framework is still one probe and one report row.
const inventory = new Map();
const addUrl = (url, code, pathwayId, surface) => {
  let item = inventory.get(url);
  if (!item) {
    item = { url, countryCodes: new Set(), pathwayIds: new Set(), surfaces: new Set() };
    inventory.set(url, item);
  }
  item.countryCodes.add(code);
  item.pathwayIds.add(pathwayId);
  item.surfaces.add(surface);
};
const pathSources = registry.pathwaySourceUrls;
for (const code of nationalCodes) {
  for (const p of registry.nationalPathwaysFor(code)) {
    for (const url of p.sourceUrls ?? []) addUrl(url, code, p.id, "route");
    for (const stage of p.stages ?? []) {
      for (const url of stage.sourceUrls ?? []) addUrl(url, code, p.id, "stage");
    }
  }
}
for (const url of DIRECT_READS.keys()) {
  if (!inventory.has(url)) {
    console.error(`Direct-read note names a URL that is not in the national registry: ${url}`);
    process.exit(1);
  }
}
const allUrls = [...inventory.keys()].sort();

const routes = nationalCodes.map((code) => {
  const paths = registry.nationalPathwaysFor(code);
  const urls = [...new Set(paths.flatMap(pathSources))].sort();
  return {
    code,
    name: NAME.get(code) ?? code,
    pathwayIds: paths.map((p) => p.id),
    pathways: paths.map((p) => ({
      id: p.id,
      recordReview: p.recordReview,
      sourceCount: pathSources(p).length,
    })),
    sources: urls,
  };
});

function errorText(error) {
  const cause = error?.cause?.code ?? error?.cause?.message;
  return `${error?.name ?? "Error"}: ${error?.message ?? String(error)}${cause ? ` (${cause})` : ""}`;
}

async function probeOne(url) {
  let lastError = null;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(url, {
        redirect: "follow",
        signal: controller.signal,
        headers: {
          "user-agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36",
          accept: "text/html,application/pdf,*/*",
        },
      });
      const status = response.status;
      const contentType = response.headers.get("content-type");
      const finalUrl = response.url || url;
      try {
        await response.body?.cancel();
      } catch {
        // A response body that cannot be cancelled is still evidence of a status.
      }
      if (status >= 500 && attempt < ATTEMPTS) {
        lastError = `HTTP ${status}`;
        continue;
      }
      return {
        status: status >= 200 && status < 400 ? "answered" : "blocked",
        httpStatus: status,
        finalUrl: finalUrl === url ? null : finalUrl,
        contentType: contentType || null,
        error: null,
        attempts: attempt,
      };
    } catch (error) {
      lastError = errorText(error);
      if (attempt < ATTEMPTS) continue;
      return {
        status: "blocked",
        httpStatus: null,
        finalUrl: null,
        contentType: null,
        error: lastError,
        attempts: attempt,
      };
    } finally {
      clearTimeout(timer);
    }
  }
  return {
    status: "blocked",
    httpStatus: null,
    finalUrl: null,
    contentType: null,
    error: lastError ?? "probe did not run",
    attempts: ATTEMPTS,
  };
}

async function probeAll() {
  const results = new Map();
  let cursor = 0;
  const worker = async () => {
    while (cursor < allUrls.length) {
      const url = allUrls[cursor++];
      results.set(url, await probeOne(url));
      process.stderr.write(`\r${results.size}/${allUrls.length} probed`);
    }
  };
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, allUrls.length) }, worker));
  process.stderr.write("\n");
  return results;
}

function buildReport(results) {
  const entries = allUrls.map((url) => {
    const meta = inventory.get(url);
    const result = results.get(url);
    if (!result) throw new Error(`no probe result for ${url}`);
    const evidence = DIRECT_READS.get(url) ?? null;
    return {
      url,
      countryCodes: [...meta.countryCodes].sort(),
      pathwayIds: [...meta.pathwayIds].sort(),
      surfaces: [...meta.surfaces].sort(),
      status: result.status,
      httpStatus: result.httpStatus,
      finalUrl: result.finalUrl,
      contentType: result.contentType,
      error: result.error,
      attempts: result.attempts,
      readDirectly: Boolean(evidence),
      readEvidence: evidence,
    };
  });
  const byUrl = new Map(entries.map((entry) => [entry.url, entry]));
  const readable = (url) => {
    const entry = byUrl.get(url);
    return Boolean(entry && (entry.status === "answered" || entry.readDirectly));
  };

  const routeRows = routes.map((route) => {
    const readableSources = route.sources.filter(readable).length;
    return {
      ...route,
      sourceCount: route.sources.length,
      readableSources,
      status: route.sources.length === 0 ? "unsourced" : readableSources > 0 ? "readable" : "blocked",
    };
  });
  for (const route of routeRows) {
    for (const pathway of route.pathways) {
      const pathUrls = pathSources(registry.nationalPathwaysFor(route.code).find((p) => p.id === pathway.id));
      pathway.readableSources = pathUrls.filter(readable).length;
    }
  }

  const answered = entries.filter((entry) => entry.status === "answered").length;
  const blocked = entries.length - answered;
  const blockedReadDirectly = entries.filter((entry) => entry.status === "blocked" && entry.readDirectly).length;
  const unsourced = routeRows
    .filter((route) => route.status === "unsourced")
    .map((route) => ({ code: route.code, name: route.name, pathwayIds: route.pathwayIds }));
  const researched = nationalPaths.filter((p) => registry.reviewAtLeast(p.recordReview, "researched"));
  const readablePaths = nationalPaths.filter((p) => pathSources(p).some(readable)).length;

  return {
    version: 1,
    probedAt: new Date().toISOString(),
    method: METHOD,
    sourceOfTruth: "lib/curricula/registry.ts",
    summary: {
      urls: entries.length,
      answered,
      blocked,
      blockedReadDirectly,
      routes: routeRows.length,
      pathways: nationalPaths.length,
      sourcedPaths: nationalPaths.length - nationalPaths.filter((p) => pathSources(p).length === 0).length,
      researchedPaths: researched.length,
      mappedPaths: nationalPaths.length - researched.length,
      readablePaths,
      unsourcedRoutes: unsourced.length,
      readableRoutes: routeRows.filter((route) => route.status === "readable").length,
      blockedRoutes: routeRows.filter((route) => route.status === "blocked").length,
      researchedWithoutReadableSource: researched.filter((p) =>
        pathSources(p).every((url) => !readable(url)),
      ).length,
    },
    unsourced,
    routes: routeRows.map((route) => ({
      code: route.code,
      name: route.name,
      pathwayIds: route.pathwayIds,
      pathways: route.pathways,
      sources: route.sources,
      sourceCount: route.sourceCount,
      readableSources: route.readableSources,
      status: route.status,
    })),
    urls: entries,
  };
}

function expectedInventory() {
  return new Map(
    allUrls.map((url) => {
      const meta = inventory.get(url);
      return [
        url,
        {
          countryCodes: [...meta.countryCodes].sort(),
          pathwayIds: [...meta.pathwayIds].sort(),
          surfaces: [...meta.surfaces].sort(),
        },
      ];
    }),
  );
}

function sameArray(a, b) {
  return Array.isArray(a) && a.length === b.length && a.every((value, index) => value === b[index]);
}

function validateReport(report) {
  const errors = [];
  if (!report || report.version !== 1) return ["report is not version 1"];
  if (!Array.isArray(report.urls)) return ["report has no urls array"];
  if (!Array.isArray(report.routes)) return ["report has no routes array"];
  if (typeof report.probedAt !== "string" || Number.isNaN(Date.parse(report.probedAt))) {
    errors.push("probedAt is not an ISO date");
  }
  if (typeof report.method !== "string" || !report.method) errors.push("method is missing");
  if (report.sourceOfTruth !== "lib/curricula/registry.ts") errors.push("sourceOfTruth is not the registry");

  const expected = expectedInventory();
  const seen = new Set();
  const byUrl = new Map();
  for (const entry of report.urls) {
    if (!entry || typeof entry.url !== "string") {
      errors.push("a URL entry has no url");
      continue;
    }
    if (seen.has(entry.url)) errors.push(`duplicate URL entry: ${entry.url}`);
    seen.add(entry.url);
    const meta = expected.get(entry.url);
    if (!meta) {
      errors.push(`URL is not in the registry: ${entry.url}`);
      continue;
    }
    if (!sameArray(entry.countryCodes, meta.countryCodes)) errors.push(`countryCodes drift: ${entry.url}`);
    if (!sameArray(entry.pathwayIds, meta.pathwayIds)) errors.push(`pathwayIds drift: ${entry.url}`);
    if (!sameArray(entry.surfaces, meta.surfaces)) errors.push(`surfaces drift: ${entry.url}`);
    if (entry.status !== "answered" && entry.status !== "blocked") {
      errors.push(`invalid status for ${entry.url}: ${entry.status}`);
    }
    if (entry.status === "answered" && !(entry.httpStatus >= 200 && entry.httpStatus < 400)) {
      errors.push(`answered URL has no 2xx/3xx status: ${entry.url}`);
    }
    if (entry.status === "blocked" && entry.httpStatus >= 200 && entry.httpStatus < 400) {
      errors.push(`blocked URL has a 2xx/3xx status: ${entry.url}`);
    }
    if (typeof entry.readDirectly !== "boolean") errors.push(`readDirectly is not boolean: ${entry.url}`);
    if (entry.readDirectly && (typeof entry.readEvidence !== "string" || !entry.readEvidence)) {
      errors.push(`direct read has no evidence: ${entry.url}`);
    }
    if (entry.readDirectly && entry.readEvidence !== DIRECT_READS.get(entry.url)) {
      errors.push(`direct-read evidence drift: ${entry.url}`);
    }
    if (!entry.readDirectly && entry.readEvidence !== null) {
      errors.push(`unread URL has evidence: ${entry.url}`);
    }
    byUrl.set(entry.url, entry);
  }
  for (const url of expected.keys()) {
    if (!seen.has(url)) errors.push(`URL missing from report: ${url}`);
  }
  for (const url of DIRECT_READS.keys()) {
    const entry = byUrl.get(url);
    if (!entry) errors.push(`direct-read note is stale: ${url}`);
    else if (!entry.readDirectly) errors.push(`direct-read note is not represented: ${url}`);
  }

  const readable = (url) => {
    const entry = byUrl.get(url);
    return Boolean(entry && (entry.status === "answered" || entry.readDirectly));
  };
  const routeByCode = new Map();
  const expectedRoutes = new Map(
    routes.map((route) => [
      route.code,
      {
        name: route.name,
        pathwayIds: route.pathwayIds,
        sources: route.sources,
      },
    ]),
  );
  for (const route of report.routes) {
    if (!route || typeof route.code !== "string") {
      errors.push("a route entry has no code");
      continue;
    }
    if (routeByCode.has(route.code)) errors.push(`duplicate route: ${route.code}`);
    routeByCode.set(route.code, route);
    const meta = expectedRoutes.get(route.code);
    if (!meta) {
      errors.push(`route is not in the registry: ${route.code}`);
      continue;
    }
    if (route.name !== meta.name) errors.push(`route name drift: ${route.code}`);
    if (!sameArray(route.pathwayIds, meta.pathwayIds)) errors.push(`route pathwayIds drift: ${route.code}`);
    if (!sameArray(route.sources, meta.sources)) errors.push(`route sources drift: ${route.code}`);
    const actualPathwayIds = (route.pathways ?? []).map((pathway) => pathway.id).sort();
    if (!sameArray(actualPathwayIds, meta.pathwayIds)) errors.push(`route pathway rows drift: ${route.code}`);
    if (route.sourceCount !== meta.sources.length) errors.push(`route sourceCount drift: ${route.code}`);
    if (route.readableSources !== meta.sources.filter(readable).length) {
      errors.push(`route readableSources drift: ${route.code}`);
    }
    const expectedStatus =
      meta.sources.length === 0 ? "unsourced" : meta.sources.some(readable) ? "readable" : "blocked";
    if (route.status !== expectedStatus) errors.push(`route status drift: ${route.code}`);
    if (!Array.isArray(route.pathways) || route.pathways.length !== meta.pathwayIds.length) {
      errors.push(`route pathway list drift: ${route.code}`);
    }
    for (const pathway of route.pathways ?? []) {
      const registered = registry.nationalPathwaysFor(route.code).find((p) => p.id === pathway.id);
      if (!registered) {
        errors.push(`pathway is not in the registry: ${route.code}/${pathway.id}`);
        continue;
      }
      const sourceCount = pathSources(registered).length;
      const readableCount = pathSources(registered).filter(readable).length;
      if (pathway.sourceCount !== sourceCount) errors.push(`pathway sourceCount drift: ${route.code}/${pathway.id}`);
      if (pathway.readableSources !== readableCount) {
        errors.push(`pathway readableSources drift: ${route.code}/${pathway.id}`);
      }
      if (pathway.recordReview !== registered.recordReview) {
        errors.push(`pathway recordReview drift: ${route.code}/${pathway.id}`);
      }
    }
  }
  for (const code of expectedRoutes.keys()) {
    if (!routeByCode.has(code)) errors.push(`route missing from report: ${code}`);
  }

  const unsourced = [...routeByCode.values()]
    .filter((route) => route.status === "unsourced")
    .map((route) => ({ code: route.code, name: route.name, pathwayIds: route.pathwayIds }))
    .sort((a, b) => a.code.localeCompare(b.code));
  const reportedUnsourced = (report.unsourced ?? []).slice().sort((a, b) => a.code.localeCompare(b.code));
  if (JSON.stringify(unsourced) !== JSON.stringify(reportedUnsourced)) {
    errors.push("unsourced route list does not match the route statuses");
  }
  for (const route of unsourced) {
    for (const pathway of routeByCode.get(route.code).pathways) {
      if (registry.reviewAtLeast(pathway.recordReview, "researched")) {
        errors.push(`unsourced researched pathway: ${route.code}/${pathway.id}`);
      }
    }
  }

  const answered = report.urls.filter((entry) => entry.status === "answered").length;
  const blocked = report.urls.length - answered;
  const blockedReadDirectly = report.urls.filter((entry) => entry.status === "blocked" && entry.readDirectly).length;
  const researched = nationalPaths.filter((p) => registry.reviewAtLeast(p.recordReview, "researched"));
  const researchedWithoutReadable = researched.filter((p) =>
    pathSources(p).every((url) => !readable(url)),
  ).length;
  const expectedSummary = {
    urls: expected.size,
    answered,
    blocked,
    blockedReadDirectly,
    routes: expectedRoutes.size,
    pathways: nationalPaths.length,
    sourcedPaths: nationalPaths.filter((p) => pathSources(p).length > 0).length,
    researchedPaths: researched.length,
    mappedPaths: nationalPaths.length - researched.length,
    readablePaths: nationalPaths.filter((p) => pathSources(p).some(readable)).length,
    unsourcedRoutes: unsourced.length,
    readableRoutes: [...routeByCode.values()].filter((route) => route.status === "readable").length,
    blockedRoutes: [...routeByCode.values()].filter((route) => route.status === "blocked").length,
    researchedWithoutReadableSource: researchedWithoutReadable,
  };
  for (const [key, value] of Object.entries(expectedSummary)) {
    if (report.summary?.[key] !== value) errors.push(`summary.${key} is ${report.summary?.[key]}, expected ${value}`);
  }
  if (researchedWithoutReadable > 0) {
    errors.push(`${researchedWithoutReadable} researched pathway(s) have no readable source in this report`);
  }
  return errors;
}

// A check that cannot be shown to reject a false report is not a check. These
// mutations are deliberately made on copies: the committed report is never
// written by `--check`, and every case must produce at least one validation
// error. The mutations name the failure modes this report exists to prevent.
function selfTest(report) {
  const cases = [
    ["missing URL", (copy) => copy.urls.pop()],
    ["missing route", (copy) => copy.routes.pop()],
    ["duplicate pathway row", (copy) => {
      const route = copy.routes.find((item) => item.pathways.length > 0);
      route.pathways.push({ ...route.pathways[0] });
    }],
    ["fabricated direct read", (copy) => {
      // Prefer a blocked URL that is not already annotated: that is the exact
      // fabrication this case is named for. If every URL answered, turn an
      // answered entry into a synthetic blocked one instead of dereferencing
      // undefined; a report with no blocked URLs must not crash the check.
      const entry = copy.urls.find((item) => item.status === "blocked" && !item.readDirectly)
        ?? copy.urls[0];
      if (!entry) return;
      entry.status = "blocked";
      entry.httpStatus = 500;
      entry.readDirectly = true;
      entry.readEvidence = "not the recorded evidence";
    }],
    ["wrong summary count", (copy) => { copy.summary.answered += 1; }],
    ["unknown URL", (copy) => copy.urls.push({ ...copy.urls[0], url: "https://example.invalid/not-registered" })],
  ];
  const failures = [];
  for (const [label, mutate] of cases) {
    const copy = JSON.parse(JSON.stringify(report));
    mutate(copy);
    if (validateReport(copy).length === 0) failures.push(label);
  }
  // A future probe may answer every URL. The self-test must remain a check,
  // not a crash, in that valid state; run the same mutations on a no-blocked
  // copy and require each one to be rejected.
  const allAnswered = JSON.parse(JSON.stringify(report));
  for (const entry of allAnswered.urls) {
    entry.status = "answered";
    entry.httpStatus = 200;
    entry.error = null;
  }
  allAnswered.summary.blocked = 0;
  allAnswered.summary.blockedReadDirectly = 0;
  allAnswered.summary.answered = allAnswered.urls.length;
  allAnswered.summary.readablePaths = allAnswered.routes.reduce(
    (total, route) => total + route.pathways.filter((pathway) => pathway.sourceCount > 0).length,
    0,
  );
  allAnswered.summary.readableRoutes = allAnswered.routes.filter((route) => route.sourceCount > 0).length;
  allAnswered.summary.blockedRoutes = 0;
  allAnswered.summary.researchedWithoutReadableSource = 0;
  for (const route of allAnswered.routes) {
    route.readableSources = route.sourceCount;
    route.status = route.sourceCount === 0 ? "unsourced" : "readable";
    for (const pathway of route.pathways) pathway.readableSources = pathway.sourceCount;
  }
  const allAnsweredErrors = validateReport(allAnswered);
  if (allAnsweredErrors.length) {
    failures.push(`all-answered report invalid: ${allAnsweredErrors[0]}`);
  } else {
    try {
      selfTestCases(allAnswered, failures);
    } catch (error) {
      failures.push(`all-answered self-test crashed: ${error.message}`);
    }
  }
  return { failures, total: cases.length, allAnswered: allAnsweredErrors.length === 0 };
}

function selfTestCases(report, failures) {
  const cases = [
    ["missing URL", (copy) => copy.urls.pop()],
    ["fabricated direct read", (copy) => {
      const entry = copy.urls[0];
      if (!entry) return;
      entry.status = "blocked";
      entry.httpStatus = 500;
      entry.readDirectly = true;
      entry.readEvidence = "not the recorded evidence";
    }],
  ];
  for (const [label, mutate] of cases) {
    const copy = JSON.parse(JSON.stringify(report));
    mutate(copy);
    if (validateReport(copy).length === 0) failures.push(`all-answered: ${label}`);
  }
}

const escapeCell = (value) => String(value ?? "").replace(/\|/g, "\\|").replace(/\s+/g, " ").trim();
const host = (url) => {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
};
// Parentheses are valid in a URL but end a Markdown link destination early.
// The registry keeps the real URL; only the report's link spelling is escaped.
const mdUrl = (url) => url.replace(/\(/g, "%28").replace(/\)/g, "%29");

function renderMarkdown(report) {
  const lines = [];
  const blockedRead = report.urls.filter((entry) => entry.status === "blocked" && entry.readDirectly);
  const blockedUnread = report.urls.filter((entry) => entry.status === "blocked" && !entry.readDirectly);
  lines.push("<!-- Generated by scripts/source-reachability.mjs. Do not edit by hand: run `npm run country:sources`. -->");
  lines.push("");
  lines.push("# National source reachability");
  lines.push("");
  lines.push(`Probed at: **${report.probedAt}**. Method: ${report.method}.`);
  lines.push("");
  lines.push("> A probe result is evidence about one run, not a permanent claim that an official site is live. The registry remains the source of truth for which URL belongs to which route; this report records what happened when the URLs were visited.");
  lines.push("");
  lines.push("## Summary");
  lines.push("");
  lines.push("| Measure | Count |");
  lines.push("|---|---:|");
  lines.push(`| Distinct national source URLs | ${report.summary.urls} |`);
  lines.push(`| Answered with 2xx/3xx | ${report.summary.answered} |`);
  lines.push(`| Blocked (4xx, 5xx, timeout, TLS or connection failure) | ${report.summary.blocked} |`);
  lines.push(`| Blocked but read directly | ${report.summary.blockedReadDirectly} |`);
  lines.push(`| National routes | ${report.summary.routes} |`);
  lines.push(`| National pathways | ${report.summary.pathways} |`);
  lines.push(`| Pathways with at least one readable source | ${report.summary.readablePaths} |`);
  lines.push(`| Pathways marked \`researched\` | ${report.summary.researchedPaths} |`);
  lines.push(`| Pathways marked \`mapped\` | ${report.summary.mappedPaths} |`);
  lines.push(`| Routes with no source URL | ${report.summary.unsourcedRoutes} |`);
  lines.push(`| Researched pathways with no readable source | ${report.summary.researchedWithoutReadableSource} |`);
  lines.push("");
  if (report.summary.researchedWithoutReadableSource > 0) {
    lines.push("**This report fails the reachability gate:** a pathway marked `researched` has no answered or directly-read source. Mark it `mapped` until one is read.");
    lines.push("");
  }
  lines.push("## Blocked but read directly");
  lines.push("");
  if (blockedRead.length === 0) {
    lines.push("None in this run.");
  } else {
    lines.push("These URLs did not answer the probe, but a reviewer opened the content through the readable-page tool. The probe result is kept as blocked; the direct read is separate evidence.");
    lines.push("");
    lines.push("| Route(s) | URL | Probe | Read evidence |");
    lines.push("|---|---|---|---|");
    for (const entry of blockedRead) {
      lines.push(
        `| ${entry.countryCodes.join(", ")} | [${escapeCell(host(entry.url))}](${mdUrl(entry.url)}) | ${entry.httpStatus ?? "—"}${entry.error ? ` · ${escapeCell(entry.error)}` : ""} | ${escapeCell(entry.readEvidence)} |`,
      );
    }
  }
  lines.push("");
  lines.push("## Blocked and not read directly");
  lines.push("");
  if (blockedUnread.length === 0) {
    lines.push("None in this run.");
  } else {
    lines.push("These URLs did not answer and have no recorded direct read. A route may still be readable through another source; a route whose every source is here is **not** evidence of a readable curriculum.");
    lines.push("");
    lines.push("| Route(s) | URL | Probe |");
    lines.push("|---|---|---|");
    for (const entry of blockedUnread) {
      lines.push(
        `| ${entry.countryCodes.join(", ")} | [${escapeCell(host(entry.url))}](${mdUrl(entry.url)}) | ${entry.httpStatus ?? "—"}${entry.error ? ` · ${escapeCell(entry.error)}` : ""} |`,
      );
    }
  }
  lines.push("");
  lines.push("## Routes with no source URL");
  lines.push("");
  if (report.unsourced.length === 0) {
    lines.push("None.");
  } else {
    for (const route of report.unsourced) {
      lines.push(`- **${route.code}** — ${escapeCell(route.name)} (${route.pathwayIds.join(", ")})`);
    }
  }
  lines.push("");
  lines.push("## All national source URLs");
  lines.push("");
  lines.push("| Route(s) | Surface | Status | HTTP | URL |");
  lines.push("|---|---|---|---|---|");
  for (const entry of report.urls) {
    const status = entry.readDirectly ? `${entry.status} · read directly` : entry.status;
    lines.push(
      `| ${entry.countryCodes.join(", ")} | ${entry.surfaces.join(", ")} | ${status} | ${entry.httpStatus ?? "—"}${entry.error ? ` · ${escapeCell(entry.error)}` : ""} | [${escapeCell(host(entry.url))}](${mdUrl(entry.url)}) |`,
    );
  }
  lines.push("");
  lines.push("## Reproduce this report");
  lines.push("");
  lines.push("```bash");
  lines.push("npm run country:sources        # probe the registry URLs and refresh this report");
  lines.push("npm run country:sources:check  # no network; fail if the report is stale or a researched pathway has no readable source");
  lines.push("```");
  lines.push("");
  return lines.join("\n");
}

function readReport() {
  if (!fs.existsSync(JSON_PATH)) {
    console.error(`Source reachability report is missing: ${JSON_PATH}`);
    console.error("Run `npm run country:sources`.");
    process.exit(1);
  }
  try {
    return JSON.parse(fs.readFileSync(JSON_PATH, "utf8"));
  } catch (error) {
    console.error(`Source reachability report is not valid JSON: ${error.message}`);
    process.exit(1);
  }
}

if (CHECK) {
  const report = readReport();
  const errors = validateReport(report);
  const selfTestResult = selfTest(report);
  for (const failure of selfTestResult.failures) {
    errors.push(`self-test did not reject: ${failure}`);
  }
  const currentMarkdown = fs.existsSync(MD_PATH) ? fs.readFileSync(MD_PATH, "utf8") : null;
  if (currentMarkdown !== renderMarkdown(report)) {
    errors.push("SOURCE_REACHABILITY.md is stale; run `npm run country:sources`");
  }
  if (errors.length) {
    console.error("Source reachability report is not trustworthy:");
    for (const error of errors) console.error(`  · ${error}`);
    process.exit(1);
  }
  const probeAgeDays = Math.max(0, Math.floor((Date.now() - Date.parse(report.probedAt)) / 86_400_000));
  console.log(
    `Source reachability is current: ${report.summary.urls} URLs, ${report.summary.answered} answered, ` +
      `${report.summary.blocked} blocked, ${report.summary.blockedReadDirectly} read directly, ` +
      `${report.summary.unsourcedRoutes} unsourced routes, ${report.summary.researchedWithoutReadableSource} researched without a readable source, ` +
      `${selfTestResult.total - selfTestResult.failures.length}/${selfTestResult.total} self-test mutations rejected, ` +
      `all-answered variant ${selfTestResult.allAnswered ? "checked" : "FAILED"}; probe ${probeAgeDays} day(s) old (run \`npm run country:sources\` to refresh).`,
  );
  process.exit(0);
}

const probeResults = await probeAll();
const report = buildReport(probeResults);
const errors = validateReport(report);
fs.writeFileSync(JSON_PATH, `${JSON.stringify(report, null, 2)}\n`, "utf8");
fs.writeFileSync(MD_PATH, renderMarkdown(report), "utf8");
if (errors.length) {
  console.error("Source reachability report recorded a failure:");
  for (const error of errors) console.error(`  · ${error}`);
  process.exit(1);
}
console.log(
  `Source reachability → ${path.relative(process.cwd(), JSON_PATH)} and ${path.relative(process.cwd(), MD_PATH)}: ` +
    `${report.summary.urls} URLs, ${report.summary.answered} answered, ${report.summary.blocked} blocked, ` +
    `${report.summary.blockedReadDirectly} read directly, ${report.summary.unsourcedRoutes} unsourced routes.`,
);
