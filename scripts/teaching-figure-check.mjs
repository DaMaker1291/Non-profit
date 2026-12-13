#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// EVERY SUBJECT, EVERY TOPIC, AND THE PICTURE ITS LESSON SHOWS.
//
// `npm run verify` already proves that a PLAN figure is a known kind with a real
// caption, and the browser walk measures a hand-written list of them at phone
// width. Neither is a claim about the curriculum: a concept could be authored
// with no drawing at all, and the walk would not notice, because the list is
// data beside the data.
//
// This gate takes the AUTHORED LESSONS as the denominator. Every concept a
// learner can open must display a teaching figure — its own representation's,
// or its plan's (including the supplementary catalogue). Each drawing must be a
// kind the renderer knows and carry a caption that teaches (25 prose words,
// the standard the plan figures already hold), and its geometry is BUILT 100
// TIMES and compared: a layout that drifts between calls, or that produces a
// non-finite coordinate, is a drawing that can differ from the caption that was
// reviewed. 100 builds per topic is the "100 times over each" the coverage asked
// for; it is cheap here because this is pure arithmetic, while the browser walk
// proves the same figure on a real 320-px page.
//
// Run: node scripts/teaching-figure-check.mjs
//      TEACHING_FIGURE_REPEATS=10 node scripts/teaching-figure-check.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { createRequire } from "node:module";
import { compileEngines } from "./compile-engines.mjs";

const require = createRequire(import.meta.url);
compileEngines();

const rp = require("../.verify/lesson-plans.js");
const figs = require("../.verify/figures.js");
const lessonFigure = require("../.verify/lesson-figure.js");
const authored = require("../.verify/lessons/authored/index.js");

const REPEATS = Math.max(1, Number(process.env.TEACHING_FIGURE_REPEATS) || 100);

let passed = 0;
const failures = [];
const check = (ok, label) => {
  if (ok) passed++;
  else failures.push(label);
};

const proseWords = (text) =>
  String(text).split(/\s+/).filter((word) => /[A-Za-z]/.test(word)).length;

/** A figure spec is only drawable if every number in it is finite. `JSON`
 *  turns NaN into null, so the walk is explicit rather than serialising. */
function assertFinite(value, path = "$") {
  if (typeof value === "number") return Number.isFinite(value) ? null : path;
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      const bad = assertFinite(value[i], `${path}[${i}]`);
      if (bad) return bad;
    }
    return null;
  }
  if (value && typeof value === "object") {
    for (const [key, inner] of Object.entries(value)) {
      const bad = assertFinite(inner, `${path}.${key}`);
      if (bad) return bad;
    }
  }
  return null;
}

const LAYOUT = {
  "number-line": (spec) => figs.numberLineLayout(spec),
  pie: (spec) => figs.pieLayout(spec),
  balance: (spec) => figs.balanceLayout(spec),
  rectangle: (spec) => figs.rectangleLayout(spec),
  "surd-square": (spec) => figs.surdSquareLayout(spec),
  particles: (spec) => figs.particlesLayout(spec),
  circuit: (spec) => figs.circuitLayout(spec),
  cell: (spec) => figs.cellLayout(spec),
  atom: (spec) => figs.atomLayout(spec),
  "energy-profile": (spec) => figs.energyProfileLayout(spec),
  chem: (spec) => figs.chemLayout(spec),
  flow: (spec) => figs.flowLayout(spec),
  distribution: (spec) => figs.distributionLayout(spec),
  hierarchy: (spec) => figs.hierarchyLayout(spec),
  circle: (spec) => figs.circleLayout(spec),
  wave: (spec) => figs.waveLayout(spec),
  // RAY AND GRID LIVE IN THE LESSON FIGURE MODULE, and the same functions are
  // what both React renderers call. Delegating here keeps one owner rather than
  // teaching this gate to re-derive a bearing's arc.
  ray: (spec) => lessonFigure.rayLayout(spec),
  grid: (spec) => lessonFigure.gridLayout(spec),
  axes: (spec) => axesStructure(spec),
  "right-triangle": (spec) => rightTriangleStructure(spec),
};

// THESE TWO BUILD THE DRAWING, not a copy of its arithmetic: the same
// `lib/figures.ts` functions the React renderer calls. A proxy that re-derived
// pixel positions could stay green while the page drew something else — so the
// gate reads the layout the renderer reads, and additionally fails a spec whose
// LINE OR CURVE WOULD DRAW NOTHING (a line entirely outside the domain is
// clipped away; a curve entirely outside the frame returns no runs).
function axesStructure(spec) {
  const { xMin, xMax, yMin, yMax } = spec;
  if (![xMin, xMax, yMin, yMax].every(Number.isFinite) || xMax <= xMin || yMax <= yMin) {
    throw new Error("axes needs a finite, increasing domain on both axes");
  }
  const layout = figs.axesLayout(spec);
  if ((spec.lines ?? []).length !== layout.lines.length) {
    throw new Error("an axes line lies entirely outside the declared domain, so the drawing would show nothing");
  }
  if (spec.curve && !layout.curve.runs.some((run) => run.includes("L"))) {
    throw new Error("the axis curve lies entirely outside the frame, so the drawing would show nothing");
  }
  return layout;
}

function rightTriangleStructure(spec) {
  if (!(spec.legA > 0) || !(spec.legB > 0)) throw new Error("right-triangle needs two positive legs");
  const layout = figs.rightTriangleLayout(spec);
  if (!(layout.w > 0) || !(layout.h > 0)) throw new Error("right-triangle has no drawn area");
  return layout;
}

// THE AUTHORED UNION HAS ITS OWN GEOMETRY OWNER (`lib/lesson-figure.ts`), and
// it is measured on the same 100 builds: a bar's segments must not move between
// calls any more than a pH scale's must.
const AUTHORED_LAYOUT = {
  venn: (spec) => lessonFigure.vennLayout(spec),
  tree: (spec) => lessonFigure.treeLayout(spec),
  bar: (spec) => lessonFigure.barLayout(spec),
  scatter: (spec) => lessonFigure.scatterLayout(spec),
  "number-line": (spec) => lessonFigure.numberLineLayout(spec),
  rectangle: (spec) => lessonFigure.rectangleLayout(spec),
  "vertical-line": (spec) => lessonFigure.verticalLineLayout(spec),
  "right-triangle": (spec) => lessonFigure.rightTriangleLessonLayout(spec),
  // The two kinds added for the gap lessons. An authored drawing calls the same
  // function the plan drawing does, so one geometry owner covers both surfaces.
  ray: (spec) => lessonFigure.rayLayout(spec),
  grid: (spec) => lessonFigure.gridLayout(spec),
};

// ── the denominator: every authored lesson, by subject ─────────────────────
const lessons = new Map();
for (const lesson of authored.AUTHORED_LESSONS) {
  if (!lessons.has(lesson.conceptId)) lessons.set(lesson.conceptId, lesson);
}

const subjects = new Map();
let plansDrawn = 0;
let authoredDrawn = 0;
let layoutBuilds = 0;
const builtByKind = new Map();
const browserOnlyKinds = new Set();

for (const [conceptId, lesson] of lessons) {
  const subject = lesson.subject;
  subjects.set(subject, (subjects.get(subject) ?? 0) + 1);

  const planFigure = rp.planFor(conceptId)?.figure ?? null;
  const ownFigures = lesson.representations
    .map((block) => block.figure)
    .filter((figure) => figure && figure.spec);

  // THE PAGE'S OWN PRECEDENCE. A plan drawing is suppressed only when the
  // authored lesson draws the SAME kind (one owner per kind); a different kind
  // is a second teaching picture, so both are displayed and both are counted.
  const planDisplayed = planFigure && !ownFigures.some((figure) => figure.spec.kind === planFigure.spec.kind);
  const displayed = [
    ...ownFigures.map((figure) => ({ ...figure, source: "authored" })),
    ...(planDisplayed ? [{ ...planFigure, source: "plan" }] : []),
  ];

  check(
    displayed.length > 0,
    `${subject}/${conceptId}: the lesson displays a teaching figure (none in the authored representations or the plan)`,
  );

  for (const figure of displayed) {
    const where = `${subject}/${conceptId}/${figure.source}-${figure.spec.kind}`;
    // TWO UNIONS, ON PURPOSE. An authored representation draws the lesson union
    // (`bar`, `venn`, `tree`, `scatter`, `vertical-line`, …); a plan draws the
    // FigureSpec union. Asking either renderer to accept the other's kind would
    // demand a drawing that does not exist, so the kind is checked against the
    // union that owns the spec.
    const kinds = figure.source === "authored" ? lessonFigure.LESSON_FIGURE_KINDS : figs.FIGURE_KINDS;
    check(kinds.includes(figure.spec.kind), `${where}: the kind is one the renderer declares (${figure.spec.kind})`);
    check(
      proseWords(figure.caption) >= 25,
      `${where}: the caption teaches in prose (${proseWords(figure.caption)} words, 25 required)`,
    );
    if (figure.source === "authored") authoredDrawn++;
    else plansDrawn++;

    // Two unions, two geometry owners, one repeatability rule. Every displayed
    // kind has a builder; the assertion after the loop fails if one does not, so
    // a new kind cannot enter coverage without geometry being built for it.
    const build = figure.source === "authored" ? AUTHORED_LAYOUT[figure.spec.kind] : LAYOUT[figure.spec.kind];
    if (!build) {
      browserOnlyKinds.add(figure.spec.kind);
      continue;
    }
    builtByKind.set(figure.spec.kind, (builtByKind.get(figure.spec.kind) ?? 0) + 1);

    let first = null;
    let bad = null;
    for (let i = 0; i < REPEATS; i++) {
      let layout;
      try {
        layout = build(figure.spec);
      } catch (error) {
        bad = `build ${i + 1} threw: ${error.message}`;
        break;
      }
      const nonFinite = assertFinite(layout);
      if (nonFinite) {
        bad = `build ${i + 1} produced a non-finite number at ${nonFinite}`;
        break;
      }
      const shape = JSON.stringify(layout);
      if (first == null) first = shape;
      else if (shape !== first) {
        bad = `build ${i + 1} differs from build 1 — the layout is not pure`;
        break;
      }
      layoutBuilds++;
    }
    check(bad == null, `${where}: geometry builds ${REPEATS} times identically and finitely${bad ? ` — ${bad}` : ""}`);
  }
}

// ── coverage, stated per subject rather than as one flattering total ────────
const subjectLine = [...subjects.entries()]
  .sort((a, b) => a[0].localeCompare(b[0]))
  .map(([subject, count]) => `${subject} ${count}`)
  .join(" · ");
console.log(`\nAuthored lessons: ${lessons.size} (${subjectLine})`);
console.log(`Teaching figures displayed: ${plansDrawn} plan/catalogue + ${authoredDrawn} authored = ${plansDrawn + authoredDrawn}`);
console.log(`Geometry builds compared: ${layoutBuilds} (${REPEATS} per figure with a pure layout)`);
console.log(`Built by kind: ${[...builtByKind.entries()].sort((a, b) => b[1] - a[1]).map(([kind, n]) => `${kind} ${n}`).join(" · ")}`);
check(
  browserOnlyKinds.size === 0,
  `every displayed figure has a geometry builder, so the ${REPEATS}× loop covers all ${plansDrawn + authoredDrawn} (browser-only: ${[...browserOnlyKinds].join(", ") || "none"})`,
);

if (failures.length) {
  console.error(`\n${failures.length} failure(s):`);
  for (const failure of failures.slice(0, 60)) console.error(` ✗ ${failure}`);
  if (failures.length > 60) console.error(` … ${failures.length - 60} more`);
  process.exitCode = 1;
} else {
  console.log(`\n${passed} checks passed. Every subject's every authored topic shows a captioned teaching figure.`);
}
