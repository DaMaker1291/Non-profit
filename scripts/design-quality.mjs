#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE DESIGN-QUALITY GATE — a page nobody listed is a page nobody reviewed.
//
// WHY THIS EXISTS. `docs/DESIGN_QUALITY.md` makes design review continuous:
// whenever a screen is touched, its whole appearance is reviewed in a browser,
// and every new route is reviewed before it ships. A rule that only lives in a
// document is the rule this repository has watched decay before — the backlog
// already contains screens "documented for a future sprint". So the mandate has
// a machine-readable half: `audit/design-inventory.json` names every route, and
// this gate refuses every way that inventory stops being true.
//
// THE CENTRAL PROMISE IS THE GRANDFATHER RULE, not a total. The screens that
// existed when the mandate landed are `grandfathered: true`: they are the honest
// backlog, and the committed `legacyRoutes` snapshot is the only set allowed to
// carry that flag. A route with `grandfathered: false` must be `reviewed` before
// it can ship, so "add a page, raise the ceiling" is no longer a way through,
// and "mark the new page legacy" is refused because it is not in the snapshot.
// A review is only accepted with a real date, an author, browser method, all six
// viewports and ONE EXISTING SCREENSHOT PER VIEWPORT under `screenshots/design/`.
//
// WHAT IT CATCHES, each planted in `--self-test`:
//   1. a new `app/**/page.tsx` that is not in the inventory;
//   2. an inventory entry whose page has been deleted (a stale claim);
//   3. a route listed twice, or two page files resolving to one URL;
//   4. `status: "reviewed"` without a date, author, browser method, all six
//      viewports, interaction states, or one screenshot per claimed width;
//   5. a new, non-grandfathered route left unreviewed;
//   6. an unreviewed count ABOVE the committed ceiling;
//   7. a ceiling that is LOOSE — the ratchet must tighten, not become decoration;
//   8. a required design token removed from the first `:root` block;
//   9. a whole-application audit recorded as overdue (`lastFullAudit`).
//
// WHAT IT DOES NOT DO. It cannot judge whether a screen looks good, and it does
// not pretend to. Neither does it take screenshots or diff pixels: the browser
// walks (`verify:a11y`, `verify:ui`, `verify:lesson`, `verify:print`,
// `verify:live-browser`) drive real Chrome over CDP, and a pixel-diff gate that
// flakes on font rendering is a gate that gets disabled. The inventory gate is
// the part that can be exact, offline and boring, so it is the part that runs in
// `verify`.
//
// HOW TO LIVE WITH IT. Add the route with `grandfathered: false`; review it in
// the browser; store `<route>-<width>.png` for all six widths under
// `screenshots/design/`; record the review; then `--tighten` the ceiling. The
// existing backlog is reviewed in batches (see `--list`), and each batch updates
// `lastFullAudit` when the whole application has been walked.
//
//   npm run verify:design
//   npm run verify:design -- --list
//   npm run verify:design -- --tighten
//   npm run verify:design -- --self-test
// ─────────────────────────────────────────────────────────────────────────────
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const INVENTORY = "audit/design-inventory.json";
const TOKEN_FILE = "app/globals.css";
const STANDARD = "docs/DESIGN_QUALITY.md";

/** The six widths `docs/DESIGN_QUALITY.md` §4 requires for a claimed review. */
const VIEWPORTS = [320, 375, 430, 768, 1024, 1440];
const SURFACES = ["public", "learner", "teacher", "classroom", "print", "internal"];
const STATES = [
  "default", "hover", "focus", "active", "disabled", "loading", "success",
  "error", "empty", "validation", "confirmation", "expanded", "collapsed",
  "offline", "syncing",
];
/** The token floor. Removing one is a design-system change, not a tidy-up. */
const TOKENS = [
  "--paper", "--paper-deep", "--surface", "--grid", "--accent", "--ink",
  "--ink-soft", "--pencil", "--line", "--s1", "--s2", "--s3", "--s4", "--s5",
  "--s6", "--radius-card", "--radius-btn", "--radius-input", "--font",
  "--font-read", "--mono", "--text", "--text-soft", "--text-muted",
  "--mark-wrong", "--mark-correct", "--mark-caution", "--shell-max",
  "--prose-max",
];
const IMAGE = /\.(png|jpe?g|webp|gif)$/i;
/** The accessibility checks every screen review must name. The full list is in
 *  docs/DESIGN_QUALITY.md §9; these three apply to every screen. */
const ACCESSIBILITY = [
  "keyboard", "focus-visible", "contrast", "labels", "reflow",
  "reduced-motion", "touch-targets", "diagram-alternative",
];
const REQUIRED_ACCESSIBILITY = ["keyboard", "focus-visible", "contrast"];

/** The filename stem a route's screenshots must use: `/` is `home`, and dynamic
 *  segments drop their brackets (`/learn/[subject]` → `learn-subject`). */
export function routeSlug(route) {
  if (route === "/") return "home";
  return route.replace(/^\//, "")
    .replace(/\[([^\]]+)\]/g, "$1")
    .replace(/\//g, "-")
    .replace(/[^a-zA-Z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}

/** Every page route under `app/`, derived from the filesystem. Route groups
 *  (`(group)`) are not URL segments, and `_private` / `@slot` folders are not
 *  routes in Next. A directory without a `page.tsx` is not a route, so
 *  `api/route.ts` is correctly absent. */
export function discoverPages(root) {
  const appDir = path.join(root, "app");
  const pages = [];
  if (!fs.existsSync(appDir)) return pages;
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) { walk(full); continue; }
      if (entry.name !== "page.tsx") continue;
      const rawSegments = path.relative(appDir, dir).split(path.sep).filter(Boolean);
      // `_folder` is private and `@slot` is a parallel route: neither is a URL
      // of its own, so a page inside one is not a standalone screen. Route
      // groups `(group)` DO still render their page at the parent URL.
      if (rawSegments.some((segment) => segment.startsWith("_") || segment.startsWith("@"))) continue;
      const segments = rawSegments.filter((segment) => !/^\(.+\)$/.test(segment));
      const route = segments.length ? `/${segments.join("/")}` : "/";
      pages.push({ route, file: path.relative(root, full).split(path.sep).join("/") });
    }
  };
  walk(appDir);
  return pages.sort((a, b) => a.route.localeCompare(b.route));
}

/** The declarations inside the FIRST `:root { … }` block, so a token that only
 *  survives in the dark theme does not count as present. */
export function declaredTokens(css) {
  const start = css.indexOf(":root");
  if (start < 0) return null;
  const open = css.indexOf("{", start);
  if (open < 0) return null;
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") {
      depth--;
      if (depth === 0) {
        const body = css.slice(open + 1, i);
        const names = new Set();
        for (const match of body.matchAll(/(--[a-z0-9-]+)\s*:/gi)) names.add(match[1]);
        return names;
      }
    }
  }
  return null;
}

const isDate = (value) => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  // A round-trip rejects 2026-02-31, which Date.parse would silently normalise.
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};

const daysBetween = (from, to) =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);

/** A file inside the repository: no absolute paths, no `..`, no directory. */
function insideRoot(root, relative) {
  if (typeof relative !== "string" || !relative.trim()) return false;
  const normal = relative.replace(/\\/g, "/");
  if (normal.startsWith("/") || /^[a-z]+:/i.test(normal)) return false;
  if (normal.split("/").includes("..")) return false;
  try {
    return fs.statSync(path.join(root, normal)).isFile();
  } catch {
    return false;
  }
}

/**
 * The whole judgement, pure with respect to the tree it is given, so the
 * self-test can plant every defect in a fixture rather than in this repository.
 */
export function checkTree(root, today = new Date().toISOString().slice(0, 10)) {
  const problems = [];
  const notes = [];
  const pages = discoverPages(root);

  // Two page files can resolve to one URL: `app/foo` and `app/(group)/foo`.
  // Next silently picks one, so the other is an inventory claim that cannot be
  // true. This is checked before the inventory because it is a tree defect.
  const filesByRoute = new Map();
  for (const page of pages) {
    const list = filesByRoute.get(page.route) ?? [];
    list.push(page.file);
    filesByRoute.set(page.route, list);
  }
  for (const [route, files] of filesByRoute) {
    if (files.length > 1) {
      problems.push(`${route}: ${files.length} page files map to this URL (${files.join(", ")}) — Next resolves only one`);
    }
  }

  const inventoryPath = path.join(root, INVENTORY);
  if (!fs.existsSync(inventoryPath)) {
    return {
      problems: [...problems, `${INVENTORY} does not exist — the design inventory is the mandate's machine-readable half`],
      notes,
      stats: { routes: pages.length, reviewed: 0, unreviewed: pages.length, ceiling: null },
    };
  }

  let inventory;
  try {
    inventory = JSON.parse(fs.readFileSync(inventoryPath, "utf8"));
  } catch (error) {
    return { problems: [...problems, `${INVENTORY} is not valid JSON: ${error.message}`], notes, stats: null };
  }

  if (inventory.version !== 1) problems.push(`${INVENTORY}: version must be 1`);
  if (inventory.standard !== STANDARD) {
    problems.push(`${INVENTORY}: standard must name ${STANDARD} (found ${JSON.stringify(inventory.standard)})`);
  }

  const requiredViewports = Array.isArray(inventory.viewports) ? inventory.viewports : [];
  for (const width of VIEWPORTS) {
    if (!requiredViewports.includes(width)) {
      problems.push(`${INVENTORY}: viewports must include ${width}px (docs/DESIGN_QUALITY.md §4)`);
    }
  }

  const ceiling = inventory.unreviewedCeiling;
  if (!Number.isInteger(ceiling) || ceiling < 0) {
    problems.push(`${INVENTORY}: unreviewedCeiling must be a non-negative integer`);
  }

  const cadence = inventory.auditCadenceDays;
  if (!Number.isInteger(cadence) || cadence < 1) {
    problems.push(`${INVENTORY}: auditCadenceDays must be a positive integer (docs/DESIGN_QUALITY.md §13)`);
  }
  if (!isDate(inventory.firstAuditDueBy)) {
    problems.push(`${INVENTORY}: firstAuditDueBy must be a real YYYY-MM-DD date (found ${JSON.stringify(inventory.firstAuditDueBy)})`);
  } else if (inventory.lastFullAudit === null && inventory.firstAuditDueBy < today) {
    problems.push(
      `${INVENTORY}: no full-application design audit has been recorded by ${inventory.firstAuditDueBy}. ` +
      "Walk the inventory once and record lastFullAudit; the deadline cannot be extended silently.",
    );
  }
  if (inventory.lastFullAudit === null) {
    notes.push(`No full-application design audit is recorded yet (\`lastFullAudit\` is null); the first is due by ${inventory.firstAuditDueBy ?? "an unset date"}.`);
  } else if (!isDate(inventory.lastFullAudit)) {
    problems.push(`${INVENTORY}: lastFullAudit must be a real YYYY-MM-DD date or null (found ${JSON.stringify(inventory.lastFullAudit)})`);
  } else if (inventory.lastFullAudit > today) {
    problems.push(`${INVENTORY}: lastFullAudit ${inventory.lastFullAudit} is in the future`);
  } else if (Number.isInteger(cadence) && daysBetween(inventory.lastFullAudit, today) > cadence) {
    problems.push(
      `${INVENTORY}: lastFullAudit ${inventory.lastFullAudit} is ${daysBetween(inventory.lastFullAudit, today)} days old, ` +
      `beyond the ${cadence}-day whole-application audit cadence. Walk the next batch and record the date.`,
    );
  }

  if (!Array.isArray(inventory.routes)) {
    return { problems: [...problems, `${INVENTORY}: routes must be an array`], notes, stats: null };
  }

  const pageByRoute = new Map(pages.map((page) => [page.route, page]));
  const seen = new Map();
  let reviewed = 0;

  for (const [index, entry] of inventory.routes.entries()) {
    const at = `routes[${index}]`;
    if (!entry || typeof entry !== "object") {
      problems.push(`${at} is not an object`);
      continue;
    }
    const route = entry.route;
    if (typeof route !== "string" || !route.startsWith("/")) {
      problems.push(`${at}: route must be a path beginning with "/"`);
      continue;
    }
    if (seen.has(route)) {
      problems.push(`${route}: listed twice in ${INVENTORY} (first at routes[${seen.get(route)}], again at ${at})`);
      continue;
    }
    seen.set(route, index);

    const page = pageByRoute.get(route);
    if (!page) {
      problems.push(`${route}: ${INVENTORY} lists it but no app/**/page.tsx renders it — remove the stale entry or restore the page`);
      continue;
    }
    if (entry.file !== page.file) {
      problems.push(`${route}: inventory says ${JSON.stringify(entry.file)} but the page is ${page.file}`);
    }
    if (typeof entry.screen !== "string" || !entry.screen.trim()) {
      problems.push(`${route}: screen must be a non-empty human name`);
    }
    if (!SURFACES.includes(entry.surface)) {
      problems.push(`${route}: surface must be one of ${SURFACES.join(", ")} (found ${JSON.stringify(entry.surface)})`);
    }
    if (typeof entry.grandfathered !== "boolean") {
      problems.push(`${route}: grandfathered must be true (a screen that existed before the mandate) or false (a new screen)`);
    } else if (!entry.grandfathered && entry.status !== "reviewed") {
      problems.push(`${route}: a new route must be reviewed before it ships — set grandfathered only for screens that predate this mandate`);
    }

    if (entry.status === "reviewed") {
      reviewed++;
      if (!isDate(entry.reviewedAt)) {
        problems.push(`${route}: reviewedAt must be a real YYYY-MM-DD date (found ${JSON.stringify(entry.reviewedAt)})`);
      } else if (entry.reviewedAt > today) {
        problems.push(`${route}: reviewedAt ${entry.reviewedAt} is in the future`);
      }
      if (typeof entry.reviewedBy !== "string" || !entry.reviewedBy.trim()) {
        problems.push(`${route}: reviewedBy must name who reviewed it`);
      }
      if (entry.method !== "browser") {
        problems.push(`${route}: method must be "browser" — source inspection is not a design review`);
      }
      const measured = Array.isArray(entry.viewports) ? entry.viewports : [];
      const missingViewports = VIEWPORTS.filter((width) => !measured.includes(width));
      if (missingViewports.length) {
        problems.push(`${route}: claimed reviewed without measuring ${missingViewports.map((width) => `${width}px`).join(", ")}`);
      }
      if (!Array.isArray(entry.states) || entry.states.length === 0) {
        problems.push(`${route}: claimed reviewed without naming any interaction state`);
      } else {
        const unknown = entry.states.filter((state) => !STATES.includes(state));
        if (unknown.length) {
          problems.push(`${route}: unknown interaction state(s) ${unknown.join(", ")} — use the list in docs/DESIGN_QUALITY.md §8`);
        }
        if (!entry.states.includes("focus")) {
          problems.push(`${route}: review must exercise the focus state`);
        }
        if (!entry.states.some((state) => state !== "default" && state !== "focus")) {
          problems.push(`${route}: review must exercise at least one state beyond the initial and focus (empty, error, loading, disabled, offline, …)`);
        }
      }
      const a11y = Array.isArray(entry.accessibility) ? entry.accessibility : [];
      if (!a11y.length) {
        problems.push(`${route}: claimed reviewed without recording its accessibility checks`);
      } else {
        const unknownA11y = a11y.filter((check) => !ACCESSIBILITY.includes(check));
        if (unknownA11y.length) {
          problems.push(`${route}: unknown accessibility check(s) ${unknownA11y.join(", ")} — use the list in docs/DESIGN_QUALITY.md §9`);
        }
        const missingA11y = REQUIRED_ACCESSIBILITY.filter((check) => !a11y.includes(check));
        if (missingA11y.length) {
          problems.push(`${route}: review must record ${missingA11y.join(", ")} — accessibility is part of the design review`);
        }
      }
      const evidence = Array.isArray(entry.evidence) ? entry.evidence : [];
      if (!evidence.length) {
        problems.push(`${route}: claimed reviewed without evidence — store one screenshot per viewport under screenshots/design/`);
      } else {
        for (const file of evidence) {
          if (!insideRoot(root, file)) {
            problems.push(`${route}: evidence ${JSON.stringify(file)} is not an existing file inside the repository`);
          } else if (!file.replace(/\\/g, "/").startsWith("screenshots/design/")) {
            problems.push(`${route}: evidence ${JSON.stringify(file)} must live under screenshots/design/`);
          }
        }
        const images = evidence.filter((file) => typeof file === "string" && IMAGE.test(file));
        const slug = routeSlug(route);
        const stem = (file) => path.basename(file, path.extname(file)).toLowerCase();
        const missingShots = VIEWPORTS.filter((width) => !images.some((file) => stem(file) === `${slug}-${width}`));
        if (missingShots.length) {
          problems.push(
            `${route}: no screenshot for ${missingShots.map((width) => `${width}px`).join(", ")} — ` +
            `one existing image per claimed viewport, named ${slug}-<width>.png`,
          );
        }
      }
    } else if (entry.status !== "unreviewed") {
      problems.push(`${route}: status must be "reviewed" or "unreviewed" (found ${JSON.stringify(entry.status)})`);
    }
  }

  for (const page of pages) {
    if (!seen.has(page.route)) {
      problems.push(`${page.route} (${page.file}) is not in ${INVENTORY} — add it before the page can ship`);
    }
  }

  // THE LEGACY BOUNDARY IS A SNAPSHOT, NOT A FLAG. If a new route could mark
  // itself `grandfathered: true`, the central promise would be a convention any
  // hurried change could quietly break. The snapshot is the only set allowed to
  // carry the flag, and adding to it is a visible, reviewable diff.
  const legacySnapshot = inventory.legacyRoutes;
  if (!Array.isArray(legacySnapshot) || legacySnapshot.some((route) => typeof route !== "string")) {
    problems.push(`${INVENTORY}: legacyRoutes must be an array of route paths — the committed set of pre-mandate screens`);
  } else {
    const snapshot = new Set(legacySnapshot);
    if (snapshot.size !== legacySnapshot.length) {
      problems.push(`${INVENTORY}: legacyRoutes lists a route twice`);
    }
    const marked = new Set(inventory.routes.filter((entry) => entry?.grandfathered === true).map((entry) => entry.route));
    for (const route of marked) {
      if (!snapshot.has(route)) {
        problems.push(`${route}: grandfathered but not in the committed legacyRoutes snapshot — a new route cannot declare itself legacy`);
      }
    }
    for (const route of snapshot) {
      if (!marked.has(route)) {
        problems.push(`${route}: in legacyRoutes but no inventory entry marks it grandfathered — the snapshot and the entries disagree`);
      }
    }
  }

  const unreviewed = pages.length - reviewed;
  if (inventory.lastFullAudit !== null && unreviewed > 0) {
    problems.push(
      `${INVENTORY}: lastFullAudit ${inventory.lastFullAudit} claims a complete pass while ` +
      `${unreviewed} route${unreviewed === 1 ? " is" : "s are"} unreviewed — a full audit means the whole inventory was walked`,
    );
  }
  if (Number.isInteger(ceiling)) {
    if (unreviewed > ceiling) {
      const listed = pages
        .filter((page) => {
          const entry = inventory.routes.find((candidate) => candidate?.route === page.route);
          return !entry || entry.status !== "reviewed";
        })
        .slice(0, 12)
        .map((page) => page.route);
      problems.push(
        `${unreviewed} of ${pages.length} routes have no recorded review, above the ceiling of ${ceiling}. ` +
        `Review the new screen and record it, or raise unreviewedCeiling deliberately. Next: ${listed.join(", ")}`,
      );
    } else if (unreviewed < ceiling) {
      problems.push(
        `unreviewedCeiling is ${ceiling} but only ${unreviewed} routes are unreviewed — the ratchet is loose. ` +
        "Run `npm run verify:design -- --tighten` so it cannot be spent later.",
      );
    }
  }

  const tokenPath = path.join(root, TOKEN_FILE);
  if (!fs.existsSync(tokenPath)) {
    problems.push(`${TOKEN_FILE} is missing — the design tokens have one owner`);
  } else {
    const tokens = declaredTokens(fs.readFileSync(tokenPath, "utf8"));
    if (!tokens) {
      problems.push(`${TOKEN_FILE} has no :root token block`);
    } else {
      const missing = TOKENS.filter((token) => !tokens.has(token));
      if (missing.length) {
        problems.push(`${TOKEN_FILE} no longer declares ${missing.join(", ")} — update the design system deliberately, not by deletion`);
      }
    }
  }

  if (unreviewed > 0) {
    notes.push(
      `${unreviewed} of ${pages.length} routes have no recorded browser review. ` +
      "The ceiling is where that count may not rise; see `npm run verify:design -- --list`.",
    );
  }

  return {
    problems,
    notes,
    stats: {
      routes: pages.length,
      reviewed,
      unreviewed,
      ceiling,
      lastFullAudit: inventory.lastFullAudit ?? null,
    },
  };
}

/** The ratchet is a pure decision so its raise guard is testable. */
export function tightenedCeiling(previous, current) {
  if (!Number.isInteger(previous) || previous < 0) {
    return { ceiling: previous, error: "the existing ceiling is not a non-negative integer" };
  }
  if (!Number.isInteger(current) || current < 0) {
    return { ceiling: previous, error: "the current unreviewed count is not a non-negative integer" };
  }
  if (current > previous) {
    return { ceiling: previous, error: `refusing to RAISE the ceiling from ${previous} to ${current} — review a route or make the increase a deliberate edit` };
  }
  return { ceiling: current, error: null };
}

function writeInventory(root, inventory) {
  const full = path.join(root, INVENTORY);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, `${JSON.stringify(inventory, null, 2)}\n`);
}

function listUnreviewed(root) {
  const inventory = JSON.parse(fs.readFileSync(path.join(root, INVENTORY), "utf8"));
  const bySurface = new Map();
  for (const entry of inventory.routes) {
    if (entry.status === "reviewed") continue;
    const list = bySurface.get(entry.surface) ?? [];
    list.push(entry);
    bySurface.set(entry.surface, list);
  }
  for (const surface of SURFACES) {
    const list = bySurface.get(surface);
    if (!list?.length) continue;
    console.log(`\n${surface.toUpperCase()} (${list.length})`);
    for (const entry of list.sort((a, b) => a.route.localeCompare(b.route))) {
      console.log(`  ${entry.route.padEnd(42)} ${entry.screen}`);
    }
  }
  const reviewed = inventory.routes.filter((entry) => entry.status === "reviewed").length;
  console.log(`\n${reviewed} reviewed · ${inventory.routes.length - reviewed} unreviewed · ceiling ${inventory.unreviewedCeiling}`);
  console.log(`last full audit: ${inventory.lastFullAudit ?? "not yet recorded"} · cadence ${inventory.auditCadenceDays} days`);
}

// ── self-test ───────────────────────────────────────────────────────────────
// Every check is planted with the defect it exists for, and the control proves
// the fixture itself is valid — otherwise "all red" would look like a working
// gate when it is a broken fixture.
function selfTest() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "openmind-design-gate-"));
  let passed = 0;
  let failed = 0;
  const check = (condition, message) => {
    if (condition) { passed++; console.log(`   ✓ ${message}`); }
    else { failed++; console.log(`   ✗ FAIL: ${message}`); }
  };
  const planted = (problems, fragment) => problems.some((problem) => problem.includes(fragment));

  const writePage = (relative) => {
    const full = path.join(root, relative);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, "export default function Page() { return null; }\n");
  };
  const writeCss = (remove = null) => {
    const declarations = TOKENS.filter((token) => token !== remove)
      .map((token) => `${token}: 1px;`)
      .join("\n  ");
    fs.mkdirSync(path.join(root, "app"), { recursive: true });
    fs.writeFileSync(path.join(root, TOKEN_FILE), `:root {\n  ${declarations}\n}\n`);
  };
  const shots = VIEWPORTS.map((width) => `screenshots/design/home-${width}.png`);
  const extraShots = VIEWPORTS.map((width) => `screenshots/design/extra-${width}.png`);
  const reviewed = {
    route: "/", file: "app/page.tsx", screen: "Home", surface: "public",
    grandfathered: false, status: "reviewed", reviewedAt: "2026-12-01",
    reviewedBy: "self-test", method: "browser", viewports: VIEWPORTS,
    states: ["default", "focus", "empty"],
    accessibility: ["keyboard", "focus-visible", "contrast"], evidence: shots,
  };
  const unreviewed = (route, file, screen, surface = "learner") =>
    ({ route, file, screen, surface, grandfathered: true, status: "unreviewed" });
  const newRoute = (route, file, screen, surface = "learner") =>
    ({ route, file, screen, surface, grandfathered: false, status: "unreviewed" });

  try {
    fs.mkdirSync(path.join(root, "screenshots/design"), { recursive: true });
    for (const shot of [...shots, ...extraShots]) fs.writeFileSync(path.join(root, shot), "fixture\n");
    writePage("app/page.tsx");
    writePage("app/extra/page.tsx");
    writeCss();

    const setInventory = (routes, ceiling, extra = {}) => writeInventory(root, {
      version: 1, standard: STANDARD, viewports: VIEWPORTS,
      unreviewedCeiling: ceiling, auditCadenceDays: 30,
      lastFullAudit: null, firstAuditDueBy: "2027-01-06",
      legacyRoutes: routes.filter((route) => route.grandfathered).map((route) => route.route),
      routes, ...extra,
    });

    // 1. Control: a consistent tree passes, including the tight ceiling.
    setInventory([reviewed, unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1);
    let result = checkTree(root, "2026-12-07");
    check(result.problems.length === 0, `a complete inventory passes (found: ${result.problems.join(" | ") || "nothing"})`);

    // 2. A new page with no inventory entry.
    writePage("app/new/page.tsx");
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "/new (app/new/page.tsx) is not in"), "a new page missing from the inventory fails");

    // 3. A stale entry.
    fs.rmSync(path.join(root, "app/new"), { recursive: true, force: true });
    setInventory([reviewed, unreviewed("/extra", "app/extra/page.tsx", "Extra"),
      unreviewed("/gone", "app/gone/page.tsx", "Gone")], 2);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "no app/**/page.tsx renders it"), "an inventory entry whose page is gone fails");

    // 4. Duplicate route.
    setInventory([reviewed, unreviewed("/extra", "app/extra/page.tsx", "Extra"), reviewed], 1);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "listed twice"), "a duplicate route fails");

    // 5. A reviewed claim without evidence.
    setInventory([{ ...reviewed, evidence: [] }, unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "claimed reviewed without evidence"), "a review with no evidence fails");

    // 6. Evidence that does not exist.
    setInventory([{ ...reviewed, evidence: ["screenshots/design/missing-320.png"] },
      unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "is not an existing file inside the repository"), "evidence that is not on disk fails");

    // 7. A claim that skipped a viewport.
    setInventory([{ ...reviewed, viewports: [320, 375, 430, 768, 1024] },
      unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "without measuring 1440px"), "a review missing a viewport fails");

    // 8. A claim by source inspection only.
    setInventory([{ ...reviewed, method: "source" }, unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, 'method must be "browser"'), "source inspection is not accepted as a review");

    // 9. A new unreviewed route above the ceiling.
    writePage("app/new/page.tsx");
    setInventory([reviewed, unreviewed("/extra", "app/extra/page.tsx", "Extra"),
      newRoute("/new", "app/new/page.tsx", "New")], 1);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "above the ceiling of 1"), "a new unreviewed route above the ceiling fails");

    // 10. The central promise: a new route must be reviewed, ceiling or not.
    setInventory([reviewed, unreviewed("/extra", "app/extra/page.tsx", "Extra"),
      newRoute("/new", "app/new/page.tsx", "New")], 2);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "a new route must be reviewed before it ships"), "a non-grandfathered route cannot ship unreviewed");
    fs.rmSync(path.join(root, "app/new"), { recursive: true, force: true });

    // 11. A loose ceiling.
    setInventory([reviewed, unreviewed("/extra", "app/extra/page.tsx", "Extra")], 2);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "the ratchet is loose"), "a loose ceiling fails rather than lying about coverage");

    // 12. One screenshot cannot evidence six widths.
    setInventory([{ ...reviewed, evidence: ["screenshots/design/home-320.png"] },
      unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "no screenshot for 375px"), "one screenshot cannot stand for six viewports");

    // 13. An overdue whole-application audit (all routes reviewed, so the date
    // is allowed and only its age is in question).
    const reviewedExtra = { ...reviewed, route: "/extra", file: "app/extra/page.tsx", screen: "Extra", evidence: extraShots };
    setInventory([reviewed, reviewedExtra], 0, { lastFullAudit: "2026-01-01" });
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "beyond the 30-day whole-application audit cadence"), "an overdue whole-app audit fails");

    // 13b. A complete pass cannot be claimed while screens remain unreviewed.
    setInventory([reviewed, unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1, { lastFullAudit: "2026-12-07" });
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "claims a complete pass"), "a full-audit date is refused while routes are unreviewed");

    // 14. A removed design token.
    setInventory([reviewed, unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1);
    writeCss("--mark-wrong");
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "--mark-wrong"), "a removed design token fails");
    writeCss();

    // 15. A future review date.
    setInventory([{ ...reviewed, reviewedAt: "2099-01-01" },
      unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "is in the future"), "a review dated in the future fails");

    // 16. Two page files resolving to one URL.
    writePage("app/(group)/extra/page.tsx");
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "page files map to this URL"), "two page files mapping to one URL fails");
    fs.rmSync(path.join(root, "app/(group)"), { recursive: true, force: true });

    // 17. Private and parallel folders are not routes. Reset the fixture first:
    // case 15 planted a future review date and this control expects a clean tree.
    setInventory([reviewed, unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1);
    writePage("app/_draft/page.tsx");
    writePage("app/@modal/page.tsx");
    result = checkTree(root, "2026-12-07");
    check(result.problems.length === 0,
      `private and parallel folders are not treated as routes (found: ${result.problems.join(" | ") || "nothing"})`);
    fs.rmSync(path.join(root, "app/_draft"), { recursive: true, force: true });
    fs.rmSync(path.join(root, "app/@modal"), { recursive: true, force: true });

    // 18. The grandfather loophole: a new route cannot mark itself legacy.
    writePage("app/new/page.tsx");
    setInventory([reviewed, unreviewed("/extra", "app/extra/page.tsx", "Extra"),
      { ...newRoute("/new", "app/new/page.tsx", "New"), grandfathered: true }], 2,
    { legacyRoutes: ["/extra"] });
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "cannot declare itself legacy"),
      "a new route cannot mark itself grandfathered outside the snapshot");
    fs.rmSync(path.join(root, "app/new"), { recursive: true, force: true });

    // 19. Evidence must live in the one review-evidence directory.
    fs.mkdirSync(path.join(root, "public/evidence"), { recursive: true });
    for (const width of VIEWPORTS) fs.writeFileSync(path.join(root, `public/evidence/home-${width}.png`), "fixture\n");
    setInventory([{ ...reviewed, evidence: VIEWPORTS.map((width) => `public/evidence/home-${width}.png`) },
      unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "must live under screenshots/design/"),
      "evidence outside screenshots/design/ fails");

    // 20. The first whole-app audit has a deadline, even before one is recorded.
    setInventory([reviewed, unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1,
      { lastFullAudit: null, firstAuditDueBy: "2026-01-01" });
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "no full-application design audit has been recorded by"),
      "a missed first whole-app audit deadline fails");

    // 21. A review without an accessibility record is not a review.
    setInventory([{ ...reviewed, accessibility: [] }, unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "without recording its accessibility checks"),
      "a review without accessibility checks fails");

    // 22. Keyboard, focus and contrast are the minimum named checks.
    setInventory([{ ...reviewed, accessibility: ["keyboard", "contrast"] },
      unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "must record focus-visible"), "a review missing focus-visible fails");

    // 23. A review must exercise focus and one state beyond it.
    setInventory([{ ...reviewed, states: ["default", "focus"] },
      unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "beyond the initial and focus"), "a review with only default and focus fails");

    // 24. Evidence for another screen cannot certify this route.
    setInventory([unreviewed("/", "app/page.tsx", "Home"),
      { ...reviewed, route: "/extra", file: "app/extra/page.tsx", screen: "Extra", evidence: shots }], 1);
    result = checkTree(root, "2026-12-07");
    check(planted(result.problems, "named extra-<width>.png"), "evidence from another route cannot certify this one");

    // 25–27. The ratchet decision: lower, no-op, refuse to rise.
    setInventory([reviewed, unreviewed("/extra", "app/extra/page.tsx", "Extra")], 1);
    check(tightenedCeiling(3, 1).ceiling === 1 && !tightenedCeiling(3, 1).error, "the ratchet lowers");
    check(tightenedCeiling(1, 1).ceiling === 1 && !tightenedCeiling(1, 1).error, "the ratchet is a no-op at the same count");
    const raised = tightenedCeiling(1, 2);
    check(raised.ceiling === 1 && /refusing to RAISE/.test(raised.error), "the ratchet refuses to rise");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }

  console.log(`\n▸ Design gate self-test: ${passed} passed, ${failed} failed`);
  if (failed) process.exit(1);
}

// ── CLI ─────────────────────────────────────────────────────────────────────
const invokedDirectly = process.argv[1]
  && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (invokedDirectly) {
  const root = process.cwd();
  const args = new Set(process.argv.slice(2));

  if (args.has("--self-test")) {
    selfTest();
  } else if (args.has("--list")) {
    listUnreviewed(root);
  } else if (args.has("--tighten")) {
    const before = checkTree(root);
    const blocking = before.problems.filter((problem) =>
      !problem.startsWith("unreviewedCeiling is") && !problem.includes("above the ceiling of"));
    if (blocking.length) {
      console.error("Refusing to tighten an inventory with other problems:");
      for (const problem of blocking) console.error(`  · ${problem}`);
      process.exit(1);
    }
    const inventory = JSON.parse(fs.readFileSync(path.join(root, INVENTORY), "utf8"));
    const decision = tightenedCeiling(inventory.unreviewedCeiling, before.stats?.unreviewed);
    if (decision.error) {
      console.error(`Refusing to tighten: ${decision.error}`);
      process.exit(1);
    }
    const previous = inventory.unreviewedCeiling;
    inventory.unreviewedCeiling = decision.ceiling;
    writeInventory(root, inventory);
    console.log(`unreviewedCeiling: ${previous} → ${decision.ceiling}`);
    const after = checkTree(root);
    if (after.problems.length) {
      for (const problem of after.problems) console.log(`   ✗ ${problem}`);
      process.exit(1);
    }
    console.log(`✓ ${after.stats.reviewed} reviewed · ${after.stats.unreviewed} unreviewed`);
  } else {
    const result = checkTree(root);
    console.log("\n▸ Design inventory");
    if (result.stats) {
      console.log(`  ${result.stats.routes} routes · ${result.stats.reviewed} reviewed · ` +
        `${result.stats.unreviewed} unreviewed · ceiling ${result.stats.ceiling}`);
      console.log(`  last full audit: ${result.stats.lastFullAudit ?? "not yet recorded"}`);
    }
    for (const problem of result.problems) console.log(`   ✗ ${problem}`);
    for (const note of result.notes) console.log(`   · ${note}`);
    if (result.problems.length) {
      console.log(`\nDesign gate: ${result.problems.length} problem(s).`);
      process.exit(1);
    }
    console.log("   ✓ every route inventoried, every claimed review evidenced, the token floor intact, the ratchet tight");
  }
}
