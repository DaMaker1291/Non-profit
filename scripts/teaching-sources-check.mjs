#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE SECOND-EXPLANATION GATE.
//
// A link is a teaching claim, and this file is where the claim is countable:
// every one of the genome's concepts has a direct, free page that teaches that
// exact concept, from a publisher on the allowlist, with no search URL and no
// homepage standing in for the item.
//
// The structural pass runs in `npm run verify` and needs no network. `--live`
// re-opens every URL and checks that the publisher still returns a real page
// rather than a redirect, a consent wall or a bot challenge. The live pass is
// deliberately NOT part of `verify`: a publisher's outage must not make the
// learner's lesson fail its build, but a dead link must not stay invisible
// either, which is what the separate command is for.
// ─────────────────────────────────────────────────────────────────────────────
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

compileEngines();
const require = createRequire(import.meta.url);
const {
  TEACHING_SOURCES,
  TEACHING_SOURCES_VERIFIED_AT,
  TEACHING_SOURCES_VERIFIED_LABEL,
  TEACHING_SOURCE_HOSTS,
  TEACHING_SOURCE_KINDS,
  teachingSourceCoverage,
  hasAuthoredCoverage,
} = require("../.verify/teaching-sources.js");
const { CONCEPTS, CONCEPTS_BY_ID } = require("../.verify/genome.js");
const { SOURCE_RECORDS, decideUse } = require("../.verify/source-registry.js");

const LIVE = process.argv.includes("--live");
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

console.log(`\nTeaching sources${LIVE ? " (live)" : ""}`);
console.log("─".repeat(64));

const coverage = teachingSourceCoverage();
ok(
  coverage.concepts === CONCEPTS.length,
  `the genome has ${CONCEPTS.length} concepts (found ${coverage.concepts})`,
);
ok(
  coverage.withSource === CONCEPTS.length,
  `every concept has at least one teaching source (${coverage.withSource}/${CONCEPTS.length})`,
);
ok(
  coverage.sources >= CONCEPTS.length,
  `there are at least as many direct pages as concepts (${coverage.sources})`,
);
ok(Object.keys(coverage.byProvider).length >= 5, "the catalogue uses at least five publishers");

const ALLOWED_HOSTS = TEACHING_SOURCE_HOSTS;
const KINDS = new Set(TEACHING_SOURCE_KINDS);
const seenConceptUrl = new Set();
const rightsById = new Map(SOURCE_RECORDS.map((record) => [record.id, record]));
const checkedRights = new Set();
let badUrls = 0;
let badRecords = 0;
let badRights = 0;

for (const source of TEACHING_SOURCES) {
  const concept = CONCEPTS_BY_ID[source.conceptId];
  if (!concept) {
    badRecords += 1;
    fail(`unknown concept id "${source.conceptId}"`);
    continue;
  }
  // A CARD MUST DESCRIBE ITS OWN PAGE. The old catalogue used one provider
  // sentence on every card, so "For Trigonometry: a full GCSE lesson" told a
  // learner nothing they could not have guessed. A specific note names the
  // topic; this refuses the provider-template openers that made 139 cards
  // interchangeable.
  const providerBoilerplate = /^(A full GCSE lesson|A revision guide|A tutorial with diagrams|A chemistry explanation|A free textbook section|A video walkthrough|Classroom activities|A guide to how the web works|A short reference lesson)/i;
  if (!source.pageTitle || !source.rightsId || !source.provider || !source.teaches || providerBoilerplate.test(source.teaches.trim())) {
    badRecords += 1;
    fail(`${source.conceptId}: a card is missing its page title, rights row, publisher or teaching claim`);
  }
  if (!checkedRights.has(source.rightsId)) {
    checkedRights.add(source.rightsId);
    const record = rightsById.get(source.rightsId);
    if (!record) {
      badRights += 1;
      fail(`${source.conceptId}: no source-registry record for rights id "${source.rightsId}"`);
    } else {
      const decision = decideUse(record, "link");
      if (decision.status !== "link-only") {
        badRights += 1;
        fail(`${source.conceptId}: ${source.rightsId} is not cleared for a public link (${decision.status})`);
      }
    }
  }
  if (!KINDS.has(source.kind)) {
    badRecords += 1;
    fail(`${source.conceptId}: unknown resource kind "${source.kind}"`);
  }
  if (
    source.language !== "en" ||
    source.access !== "free" ||
    source.linkOnly !== true ||
    source.httpStatus !== 200 ||
    source.verifiedAt !== TEACHING_SOURCES_VERIFIED_AT
  ) {
    badRecords += 1;
    fail(`${source.conceptId}: the record's rights or verification fields are incomplete`);
  }

  let url;
  try {
    url = new URL(source.url);
  } catch {
    badUrls += 1;
    fail(`${source.conceptId}: "${source.url}" is not a URL`);
    continue;
  }
  const host = url.hostname.replace(/^www\./, "");
  if (url.protocol !== "https:") {
    badUrls += 1;
    fail(`${source.conceptId}: ${source.url} is not https`);
  }
  if (!ALLOWED_HOSTS.some((allowed) => host === allowed || host.endsWith(`.${allowed}`))) {
    badUrls += 1;
    fail(`${source.conceptId}: ${host} is not an approved teaching publisher`);
  }
  if (url.pathname === "/" || url.pathname === "") {
    badUrls += 1;
    fail(`${source.conceptId}: ${source.url} is a homepage, not a concept page`);
  }
  if (/\/search\b/i.test(url.pathname) || url.searchParams.has("q")) {
    badUrls += 1;
    fail(`${source.conceptId}: ${source.url} is a search page, not a concept page`);
  }
  if (url.search !== "") {
    badUrls += 1;
    fail(`${source.conceptId}: ${source.url} carries a query string; the item must be the URL`);
  }
  const key = `${source.conceptId} ${source.url}`;
  if (seenConceptUrl.has(key)) {
    badUrls += 1;
    fail(`${source.conceptId}: duplicate source URL ${source.url}`);
  }
  seenConceptUrl.add(key);
}

ok(badRecords === 0, "every record carries the publisher's page title, teaching claim and check date");
ok(badUrls === 0, "every URL is a direct https concept page from an approved publisher");
ok(badRights === 0, "every publisher has a rights record and is cleared for a public link only");
const labelFromDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(`${TEACHING_SOURCES_VERIFIED_AT}T00:00:00Z`));
ok(
  TEACHING_SOURCES_VERIFIED_LABEL === labelFromDate,
  `the card prints the date the links were opened (${labelFromDate})`,
);

for (const concept of CONCEPTS) {
  const count = TEACHING_SOURCES.filter((s) => s.conceptId === concept.id).length;
  if (count === 0) fail(`${concept.id}: no teaching source`);
}
ok(
  CONCEPTS.every((concept) => TEACHING_SOURCES.some((s) => s.conceptId === concept.id)),
  "no concept falls through the catalogue",
);
// A PAGE TITLE IN A PROVIDER SENTENCE IS NOT A COVERAGE NOTE. Every row must
// have an explicitly authored, URL-keyed note. The provider fallback still
// exists as a last-resort type-safe value, but no shipped card may use it, and
// no two cards may print the same sentence: a concept-wide string reused under
// three different pages is the same defect one indirection further away.
const unowned = TEACHING_SOURCES.filter((source) => !hasAuthoredCoverage(source.conceptId, source.url));
ok(
  unowned.length === 0,
  `every card says what its page covers instead of repeating a provider sentence (${unowned.length} fallback${unowned.length === 1 ? "" : "s"}${unowned.length ? `: ${unowned.slice(0, 4).map((s) => s.conceptId).join(", ")}` : ""})`,
);
const notesBySentence = new Map();
for (const source of TEACHING_SOURCES) {
  const key = source.teaches.trim();
  notesBySentence.set(key, [...(notesBySentence.get(key) ?? []), `${source.conceptId} (${source.provider})`]);
}
const repeatedNotes = [...notesBySentence].filter(([, rows]) => rows.length > 1);
ok(
  repeatedNotes.length === 0,
  `no two cards print the same coverage sentence (${repeatedNotes.length ? repeatedNotes.map(([, rows]) => rows.join(" / ")).join("; ") : "all 147 notes are page-specific"})`,
);
const thinNotes = TEACHING_SOURCES.filter(
  (source) => source.teaches.split(/\s+/).filter((word) => /[A-Za-z]/.test(word)).length < 7,
);
ok(
  thinNotes.length === 0,
  `every coverage note names the page's actual content, not a one-word label (${thinNotes.length ? thinNotes.slice(0, 5).map((s) => s.conceptId).join(", ") : "all notes are substantive"})`,
);
// A CARD DESCRIBES ITS OWN PAGE, NOT THE CARD BELOW IT. "The next link
// covers..." told the learner about navigation instead of the page in front of
// them, and made two of the three cards in a split topic sound like apologies.
const navigationNotes = TEACHING_SOURCES.filter((source) =>
  /\bnext (link|page)\b|\bthe page below\b|\bthis page\b/i.test(source.teaches),
);
ok(
  navigationNotes.length === 0,
  `no coverage note describes a different page instead of its own (${navigationNotes.length ? navigationNotes.map((s) => s.conceptId).join(", ") : "all notes describe the linked page"})`,
);

function decodeEntities(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&rsquo;/g, "’")
    .replace(/&lsquo;/g, "‘")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”");
}

function normalizeTitle(text) {
  return decodeEntities(text).replace(/\s+/g, " ").trim().toLowerCase();
}

/** THE BODY HAS TO NAME THE CONCEPT, not only the <title>. A publisher can keep
 *  a page address and its title while the page under it changes; this strips the
 *  scripts and markup and asks whether the readable page still contains the
 *  concept's word. `contentAnchor` handles the cases where the publisher uses a
 *  different word from the concept title (selection for conditionals, interest
 *  for financial maths); otherwise any significant word from the title counts. */
const ANCHOR_STOP = new Set(
  "with what from that this your does mean work using into when they their there which about after before between through simple basics introduction".split(" "),
);
function readableText(html) {
  // Read the teaching content, not the chrome. A `<title>` or an `<h1>` repeats
  // the page's name and would let a page pass while the body taught something
  // else; navigation and cookie banners repeat site vocabulary for the same
  // reason. Scope to <main>/<article> where the publisher marks one, then remove
  // the page furniture and headings. The anchor has to survive in prose.
  const main = html.match(/<main\b[\s\S]*?<\/main>/i) || html.match(/<article\b[\s\S]*?<\/article>/i);
  const scope = main ? main[0] : html;
  return decodeEntities(
    scope
      .replace(/<(script|style|svg|nav|header|footer|aside|form|button|title|h[1-6])\b[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}
function anchorWords(source) {
  return [
    ...new Set(
      source.title
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length >= 4 && !ANCHOR_STOP.has(word)),
    ),
  ];
}
function contentMatchesText(source, text) {
  const haystack = String(text).toLowerCase();
  if (source.contentAnchor) return haystack.includes(source.contentAnchor.toLowerCase());
  const words = anchorWords(source);
  return words.some((word) => haystack.includes(word));
}
function contentMatches(source, html) {
  return contentMatchesText(source, readableText(html));
}

if (LIVE) {
  const UA = {
    "user-agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124 Safari/537.36",
    accept: "text/html",
  };
  let liveOk = 0;
  let liveBad = 0;
  const dead = [];
  const needsRender = [];
  for (let i = 0; i < TEACHING_SOURCES.length; i += 4) {
    await Promise.all(
      TEACHING_SOURCES.slice(i, i + 4).map(async (source) => {
        try {
          const response = await fetch(source.url, {
            redirect: "follow",
            headers: UA,
          });
          const body = await response.text();
          const title = decodeEntities(
            ((body.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1] || "").replace(/\s+/g, " ").trim(),
          );
          const final = new URL(response.url);
          const sourceHost = new URL(source.url).hostname.replace(/^www\./, "");
          const finalHost = final.hostname.replace(/^www\./, "");
          const samePublisher =
            finalHost === sourceHost ||
            finalHost.endsWith(`.${sourceHost}`) ||
            sourceHost.endsWith(`.${finalHost}`);
          const finalAllowed = ALLOWED_HOSTS.some(
            (allowed) => finalHost === allowed || finalHost.endsWith(`.${allowed}`),
          );
          const landedOnHome = final.pathname === "/" || final.pathname === "";
          const titleMatches = normalizeTitle(title) === normalizeTitle(source.pageTitle);
          const bodyMatches = contentMatches(source, body);
          const badPage = /client challenge|just a moment|access denied|captcha|page not found|\b404\b|not found/i.test(title);
          const baseOk = response.status === 200 && body.length > 2000 && samePublisher && finalAllowed && !landedOnHome && titleMatches && !badPage;
          if (baseOk && bodyMatches) {
            liveOk += 1;
          } else if (baseOk) {
            // A JavaScript app returns a shell with its teaching content fetched
            // after load. The static pass cannot see it; do not call that page
            // verified and do not call it dead. Render it in the browser below.
            needsRender.push(source);
          } else {
            liveBad += 1;
            const why = response.status !== 200
              ? `HTTP ${response.status}`
              : !samePublisher || !finalAllowed
                ? `redirected to ${finalHost}`
                : landedOnHome
                  ? "redirected to a homepage"
                  : badPage
                    ? "error/consent page"
                    : !titleMatches
                      ? `title changed: expected "${source.pageTitle.slice(0, 70)}", got "${title.slice(0, 70)}"`
                      : `body no longer names the concept ("${source.contentAnchor ?? source.title}")`;
            dead.push(`${source.conceptId} ${why}`);
          }
        } catch (error) {
          liveBad += 1;
          dead.push(`${source.conceptId} ERR ${error.message}`);
        }
      }),
    );
  }
  // A RENDERED SECOND PASS FOR JAVASCRIPT APPS. Maths Genie is a Next app: its
  // HTML has the title and a shell, and the lesson arrives after hydration. The
  // body claim must be tested on the page a learner actually sees, not on the
  // shell or on the repeated <title>. One Chrome instance is reused; only pages
  // that failed the static body check are opened.
  if (needsRender.length > 0) {
    let browser = null;
    try {
      const { launchChrome, pageFor, chromeAvailable } = await import("./browser.mjs");
      if (!chromeAvailable()) throw new Error("Chrome is not installed");
      browser = await launchChrome({ width: 1280, height: 900 });
      const page = pageFor(browser.send);
      for (const source of needsRender) {
        try {
          await page.goto(source.url);
          const anchor = source.contentAnchor ?? anchorWords(source)[0] ?? "";
          await page
            .waitFor(
              `const m = document.querySelector("main, article") || document.body;
               return !!m && (m.innerText || "").toLowerCase().includes(${JSON.stringify(anchor.toLowerCase())});`,
              `the rendered body of ${source.conceptId}`,
              10000,
            )
            .catch(() => false);
          const rendered = await page.evaluate(`
            const m = document.querySelector("main, article") || document.body;
            const clone = m.cloneNode(true);
            clone.querySelectorAll("script,style,svg,nav,header,footer,aside,form,button,title,h1,h2,h3,h4,h5,h6").forEach((el) => el.remove());
            return clone.innerText || clone.textContent || "";
          `);
          if (contentMatchesText(source, rendered)) {
            liveOk += 1;
          } else {
            liveBad += 1;
            dead.push(`${source.conceptId} rendered body does not name the concept ("${anchor}")`);
          }
        } catch (error) {
          liveBad += 1;
          dead.push(`${source.conceptId} rendered ERR ${error.message.slice(0, 140)}`);
        }
      }
    } catch (error) {
      liveBad += needsRender.length;
      for (const source of needsRender) dead.push(`${source.conceptId} rendered check unavailable: ${error.message.slice(0, 120)}`);
    } finally {
      if (browser) await browser.close().catch(() => {});
    }
  }
  for (const line of dead) console.log(`  ✗ live: ${line}`);
  console.log(`  · live: ${liveOk} pages answered and named their concept, ${liveBad} did not${needsRender.length ? `; ${needsRender.length} needed a browser render` : ""}`);
  ok(liveBad === 0, "every linked page still answers and names the concept in its body prose, outside its title and navigation");
}

console.log("─".repeat(64));
if (failed > 0) {
  console.log(`Teaching sources: ${passed} passed, ${failed} failed`);
  process.exit(1);
}
console.log(`Teaching sources: ${passed} passed, 0 failed`);
