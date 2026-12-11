#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// A LIVE LINK CHECK, SEPARATE FROM THE OFFLINE GATE.
//
// `npm run verify:resources` proves what the records CLAIM. This script asks the
// network what is still there. It is deliberately not part of `npm run verify`:
// a publisher's outage or a bot wall must not fail a build, and a green run must
// not be read as "every source is permanently available".
//
// It reads the generated registry, so it checks the URLs the lessons actually
// render. It writes `audit/resource-links.json` with the status and the date.
// A 401/403/429 is `blocked`, not `broken`: the page may be fine for a learner
// with an account. A 404/410 is broken and exits 1.
// ─────────────────────────────────────────────────────────────────────────────
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";

const REGISTRY = "audit/resource-records.json";
const OUTPUT = "audit/resource-links.json";
const CONCURRENCY = 8;
const TIMEOUT_MS = 12_000;

if (!existsSync(REGISTRY)) {
  console.error(`Missing ${REGISTRY}. Run \`npm run verify:resources\` first.`);
  process.exit(2);
}

const records = JSON.parse(readFileSync(REGISTRY, "utf8"));
// The official examination directory is link-only and lives outside the lesson
// sets, so its pages are not in the registry. They are still learner-facing
// links and must be checked with the same rules.
const registry = JSON.parse(readFileSync("audit/resource-set.json", "utf8"));
const examUrls = [
  ...new Set(
    (registry.examResources ?? [])
      .map((entry) => entry.sourcePage)
      .filter((url) => typeof url === "string" && url.startsWith("https://")),
  ),
];
const urls = [
  ...new Set([
    ...records.filter((record) => record.external && record.url).map((record) => record.url),
    ...examUrls,
  ]),
];
const checkedAt = new Date().toISOString();

async function check(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: {
        "user-agent": "OpenMind resource link check (one request per source)",
        range: "bytes=0-2048",
        accept: "text/html,application/xhtml+xml,application/pdf;q=0.9,*/*;q=0.8",
      },
      signal: controller.signal,
    });
    const status = response.status;
    await response.body?.cancel();
    const kind =
      status >= 200 && status < 300
        ? "ok"
        : status === 401 || status === 403 || status === 429
          ? "blocked"
          : status === 404 || status === 410
            ? "broken"
            : "failed";
    return { url, status, kind, finalUrl: response.url || url, error: null };
  } catch (error) {
    return {
      url,
      status: null,
      kind: "failed",
      finalUrl: url,
      error: error instanceof Error ? error.message : String(error),
    };
  } finally {
    clearTimeout(timer);
  }
}

const results = [];
let cursor = 0;
async function worker() {
  while (cursor < urls.length) {
    const index = cursor;
    cursor += 1;
    const url = urls[index];
    const result = await check(url);
    results.push(result);
    process.stdout.write(
      `${result.kind === "ok" ? "✓" : result.kind === "blocked" ? "•" : "✗"} ${result.status ?? "—"} ${url}\n`,
    );
  }
}

await Promise.all(Array.from({ length: Math.min(CONCURRENCY, urls.length) }, () => worker()));

const summary = {
  checkedAt,
  totalRecords: records.length,
  examPages: examUrls.length,
  uniqueUrls: urls.length,
  ok: results.filter((result) => result.kind === "ok").length,
  blocked: results.filter((result) => result.kind === "blocked").length,
  broken: results.filter((result) => result.kind === "broken").length,
  failed: results.filter((result) => result.kind === "failed").length,
  results: results.sort((a, b) => a.url.localeCompare(b.url)),
};

mkdirSync("audit", { recursive: true });
writeFileSync(OUTPUT, `${JSON.stringify(summary, null, 2)}\n`);

console.log("─".repeat(64));
console.log(
  `Links: ${summary.ok} ok, ${summary.blocked} blocked, ${summary.broken} broken, ${summary.failed} failed (${summary.uniqueUrls} unique URLs, including ${summary.examPages} official examination pages)`,
);
console.log(`  · ${OUTPUT} written`);
if (summary.broken > 0) process.exit(1);
