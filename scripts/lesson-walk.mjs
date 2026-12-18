#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE LESSON WALK — the pilot's teaching experience, in a real browser.
//
// WHY THIS EXISTS. Everything the pilot promised was, until now, checked by
// reading compiled modules: the plan has four paragraphs, the figure's cells are
// the terms they label, the repair exists for this slip. All of that is true and
// none of it is the same claim as "a learner opening this page reads a lesson".
// The failure modes a module test cannot see are the ones a learner sees first:
// a figure that overflows a 320-px screen, two labels on top of each other, a
// worked example rendered as a wall because the CSS that breaks it into
// paragraphs matched nothing, a repair card that never paints because the
// condition guarding it is false for the record the UI itself created.
//
// WHAT IT DOES. It drives Chrome through the DevTools Protocol with REAL input
// (the shared harness in scripts/browser.mjs — no Playwright, no new
// dependency) and:
//
//   1. enrols a fresh learner and chooses a maths course, because every learning
//      surface refuses a learner with none;
//   2. opens EVERY authored lesson (all 136, in AUTHORED_CONTRACT, cross-checked
//      against planFor by `npm run verify`) and MEASURES it at 320×640, 375, 768
//      and 1280×900: every figure the page painted, in EVERY subject — inside
//      its box and the viewport, labels above 9 px, no two overlapping, no
//      sideways scroll. The explicit FIGURED/MORE_FIGURED/FLOW_FIGURED lists
//      still carry the per-kind assertions, but coverage no longer depends on a
//      list of remembered names: a topic with a caption and no drawing, or a
//      drawing that a phone cuts, fails on its own page;
//   3. asserts the read stage's ORDER — objective → intuition → figure → idea →
//      worked → we-do → traps → door — because "teaches before it tests" is an
//      order, not a list of components that exist;
//   4. presses "Show me how" and requires the working to appear, then "Show the
//      first step" and requires the fade to be SHORTER than the whole;
//   5. answers a coordinates question wrong until one arrives carrying an
//      author-written note, and requires that note AND the repair card to paint;
//   6. reopens the lesson and requires it to open on the slip the practice just
//      made, with the count towards retirement printed from the model;
//   7. switches the interface to Spanish AND then German through the real picker
//      and requires the coaching paragraph under a misconception name to be in
//      that language — and the lesson to say, in it, what is translated.
//   8. opens every AUTHORED lesson that has no pilot plan — the ones FIGURED
//      cannot carry, because that list is cross-checked against planFor and a row
//      for an unplanned concept fails the suite — and requires the authored
//      sections to paint, at 1280 and at 320. Without this, "the lesson is
//      authored" is a claim about a module that no browser has ever opened.
//
// There is a tenth claim it deliberately does NOT make: "this teaches well".
// That needs learners. It distinguishes the review states on screen
// (`plan.unreviewed`) and reports them rather than dressing them up.
//
//   npm run verify:lesson            (with the dev server up on 4173)
//
// Optional env: LESSON_WALK_BASE (default http://127.0.0.1:4173), CHROME_BIN,
//               LESSON_WALK_SHOTS=0 to skip screenshots.
//
// Screenshots go to screenshots/lesson-walk/. They are evidence, not a gate:
// the assertions are what fail the run.
// ─────────────────────────────────────────────────────────────────────────────
import { pageFor, launchChrome, sleep } from "./browser.mjs";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

import { requireIsolation } from "./test-isolation.mjs";
const iso = requireIsolation({ suite: "lesson walk", baseEnv: "LESSON_WALK_BASE" });
const BASE = iso.base;
const PORT = 9333 + Math.floor(Math.random() * 600);
const SHOTS = process.env.LESSON_WALK_SHOTS !== "0";
const SHOT_DIR = "screenshots/lesson-walk";

let passed = 0;
let failed = 0;
const check = (cond, msg) => {
  if (cond) { passed++; console.log(`   ✓ ${msg}`); }
  else { failed++; console.log(`   ✗ FAIL: ${msg}`); }
};
const section = (name) => console.log(`\n▸ ${name}`);

/** EVERY pilot plan, and the figure its page displays — `null` where neither
 *  the plan nor the authored representation carries a drawing (order-ops is the
 *  clearest case: its picture is the notation itself). A page may now carry a
 *  plan drawing AND a different authored one, so the walk selects the row's own
 *  kind rather than whichever drawing comes first. A page that gains or loses a
 *  figure shows up here as a mismatch rather than being skipped; `npm run verify`
 *  cross-checks this list against the plans and the authored representations. */
const FIGURED = [
  // The authored lesson's number line is the figure this row measures. The plan
  // figure is a different kind and may also be on the page; the walk selects the
  // authored one by kind.
  ["place-value", "number-line"],
  // The array IS this lesson's opening idea: four rows of three and three rows
  // of four are the same twelve, which is the commutativity the rectangle shows.
  // The column method is taught by its own worked example, not by a picture.
  ["multiplication", "rectangle"],
  ["decimals", "number-line"],
  ["fractions", "bar"],
  // The four pages that became full lessons together. Each row names the kind
  // its own lesson draws, and `verify` fails if that disagrees with the plan.
  ["ratio", "bar"],
  ["proportion", "scatter"],
  ["pythagoras", "right-triangle"],
  ["area-perimeter", "rectangle"],
  ["angles-lines", "axes"],
  ["averages", "distribution"],
  ["data-charts", "distribution"],
  ["inequalities", "axes"],
  ["sequences", "axes"],
  ["standard-form", "flow"],
  ["simultaneous", "axes"],
  ["trig-identity", "axes"],
  ["circle-theorems", "circle"],
  ["volume", "axes"],
  ["sim-equations-quad", "axes"],
  ["trig-ratios", "right-triangle"],
  ["functions", "vertical-line"],
  ["tree-diagrams", "tree"],
  ["scatter-correlation", "scatter"],
  ["transformations", "axes"],
  ["vectors", "axes"],
  ["probability-basics", "venn"],
  ["circle-geometry-adv", "circle"],
  ["loci-constructions", "circle"],
  ["division", "pie"],
  ["addition", "number-line"],
  ["subtraction", "number-line"],
  ["rounding", "number-line"],
  ["sets-venn", "venn"],
  ["logic-maths", "rectangle"],
  ["financial-maths", "scatter"],
  ["bounds", "axes"],
  ["quadratic-graphs", "scatter"],
  ["algebraic-fractions", "flow"],
  ["iteration", "flow"],
  ["mixture-problems", "flow"],
  ["growth-decay", "axes"],
  ["binomial", "rectangle"],
  ["trig-rule", "axes"],
  ["kinematics", "scatter"],
  ["proof", "flow"],
  ["polynomials", "axes"],
  ["factors-primes", "rectangle"],
  ["fraction-ops", "number-line"],
  ["percentages", "number-line"],
  ["negatives", "number-line"],
  ["order-ops", "flow"],
  ["algebra-expressions", "rectangle"],
  ["coordinates", "axes"],
  ["algebra-expand", "rectangle"],
  ["straight-lines", "axes"],
  ["completing-square", "rectangle"],
  ["quadratics", "axes"],
  ["surds", "surd-square"],
  ["indices-intro", "rectangle"],
  ["linear-equations", "balance"],
  // The four science lessons added to the CBSE pilot candidate. The plant cell
  // and the balanced equation now carry their own drawings; photosynthesis and
  // circuits keep their graphs, so all four are measured at both widths. The
  // third element is the subject their page actually lives under: the first run
  // of this walk opened all four at /learn/maths and reported the real page as
  // "Concept not found", which is a test that cannot tell a broken lesson from
  // its own wrong URL.
  ["cells", "cell", "biology"],
  ["photosynthesis", "axes", "biology"],
  ["equations-stoich", "particles", "chemistry"],
  ["electricity-circuits", "axes", "physics"],
  // The four gap lessons with a plan, in the order they were finished. Each row
  // names the figure its plan supplies through LESSON_FIGURES, so a change of
  // kind on the page fails here instead of shipping unmeasured.
  ["circle-area-arc", "pie", "maths"],
  ["bearings", "ray", "maths"],
  // The page's own drawing is the scatter of points on the line; a scatter IS a
  // graph, and it is the figure the learner sees, so the row names it.
  ["proportional-graphs", "scatter", "maths"],
  ["number-bases", "grid", "maths"],
];

/** AUTHORED LESSONS WHOSE CONTRACT THE WALK MEASURES.
 *
 *  FIGURED is checked against `planFor` by `npm run verify` — a row whose concept
 *  has no plan is a FAILURE there, and rightly so: it would mean the walk measures
 *  a lesson the content strategy does not contain. This list is its complement:
 *  authored lessons whose authored sections must paint on a real page. Most have
 *  no pilot plan (the foundation batch and the science and computing lessons), but
 *  some do — `decimals`, `algebra-expressions`, `angles-lines`, `coordinates` and
 *  `indices-intro` are in both lists, because a plan carries the figure while the
 *  authored lesson carries the diagnostic, the corrections, the assessment and
 *  the honest footer. Listed rather than discovered so the set is reviewable, and
 *  asserted below to RENDER — a browser check on a module is not a browser
 *  check. */
/** THE PROCESS FIGURES THAT LIVE OUTSIDE THE PILOT PLAN LIST. These lessons
 *  are supplemental plans, so `FIGURED` (which verify cross-checks against
 *  pilotPlanIds) cannot carry them. They are listed here so the computing and
 *  biology drawings are measured in a browser rather than only type-checked.
 *  The public page is used because these concepts have no signed-in-only
 *  authored representation to open. */
const FLOW_FIGURED = [
  ["what-is-code", "computing"], ["variables", "computing"], ["conditionals", "computing"],
  ["loops", "computing"], ["lists-arrays", "computing"], ["functions-code", "computing"],
  ["dictionaries", "computing"], ["algorithms-search", "computing"], ["algorithms-sort", "computing"],
  ["recursion", "computing"],
  ["networks", "computing"], ["cybersecurity", "computing"], ["databases-sql", "computing"],
  ["web-stack", "computing"], ["ai-basics", "computing"],
  ["microscopy", "biology"], ["enzymes", "biology"], ["digestion", "biology"],
  ["circulation", "biology"], ["breathing-gas", "biology"], ["diffusion", "biology"],
  ["respiration", "biology"], ["nervous-system", "biology"], ["hormones", "biology"],
  ["genetics", "biology"], ["evolution", "biology"], ["ecosystems", "biology"],
  ["immune-health", "biology"],
];

/** THE MATHS AND SCIENCE FIGURES ADDED AFTER THE PROCESS BATCH.
 *
 *  These are plan figures on the public concept page, including the ones whose
 *  authored lesson also exists: the point of this sweep is that the PLAN's
 *  drawing renders and fits a phone, not that it is the only drawing on the
 *  route. A row names the kind the plan declares so a silently changed kind is
 *  a failure rather than a different picture that happens to paint. */
const MORE_FIGURED = [
  ["order-ops", "flow"], ["standard-form", "flow"], ["inequalities", "axes"],
  ["circle-theorems", "circle"],
  ["volume", "axes"], ["transformations", "axes"], ["vectors", "axes"],
  ["binomial", "rectangle"],
  ["trig-rule", "axes"], ["mixture-problems", "flow"], ["calculus-int", "axes"],
  ["proof", "flow"], ["matrices-intro", "rectangle"], ["financial-maths", "flow"],
  ["bounds", "axes"], ["loci-constructions", "circle"],
  ["algebraic-fractions", "flow"], ["iteration", "flow"], ["circle-geometry-adv", "circle"],
  ["logic-maths", "rectangle"], ["forces-basics", "axes"],
  ["energy-conservation", "flow"], ["waves-basics", "wave"], ["light-optics", "axes"],
  ["sound-acoustics", "wave"], ["magnetism", "axes"], ["em-induction", "flow"],
  ["astrophysics", "flow"], ["gravity-fields", "axes"],
  ["statistics-data", "distribution"], ["biodiversity", "hierarchy"],
  // MOVED OUT OF FLOW_FIGURED when their drawings changed: a growth curve and a
  // place-value grid are not process flows, and a row that names the wrong kind
  // must fail rather than measure a different picture.
  ["complexity", "axes"], ["binary-data", "grid"],
];

/** AUTHORED DRAWINGS THAT ARE THE ONLY FIGURE OF THEIR KIND ON THE PAGE.
 *
 *  These are not plan figures, so MORE_FIGURED cannot measure them: the page's
 *  plan either has a drawing of another kind (functions) or the authored
 *  drawing deliberately replaces the plan's own triangle because it carries the
 *  side names (trig-ratios). They are listed here so the new teaching figures
 *  are measured at both widths on the route a learner actually opens, rather
 *  than only type-checked in a module. */
const AUTHORED_FIGURED = {
  functions: "vertical-line",
  "trig-ratios": "right-triangle",
};

const AUTHORED_CONTRACT = [
  { concept: "place-value", subject: "maths" },
  { concept: "addition", subject: "maths" },
  { concept: "subtraction", subject: "maths" },
  { concept: "rounding", subject: "maths" },
  { concept: "multiplication", subject: "maths" },
  { concept: "division", subject: "maths" },
  { concept: "area-perimeter", subject: "maths" },
  { concept: "averages", subject: "maths" },
  // Batch 26 — the chart concept, which has no pilot plan and therefore no
  // drawing to inherit; its teaching is prose, tables and angle arithmetic.
  { concept: "data-charts", subject: "maths" },
  { concept: "respiration", subject: "biology" },
  { concept: "breathing-gas", subject: "biology" },
  { concept: "digestion", subject: "biology" },
  { concept: "microscopy", subject: "biology" },
  { concept: "compounds-mixtures", subject: "chemistry" },
  { concept: "conditionals", subject: "computing" },
  { concept: "binary-data", subject: "computing" },
  { concept: "lists-arrays", subject: "computing" },
  { concept: "functions-code", subject: "computing" },
  { concept: "dictionaries", subject: "computing" },
  // A planned lesson can still need its authored contract measured on the page:
  // the plan carries the figure, while this route carries the diagnostic,
  // misconception corrections, assessment and honest footer.
  { concept: "algebra-expressions", subject: "maths" },
  { concept: "angles-lines", subject: "maths" },
  { concept: "coordinates", subject: "maths" },
  { concept: "indices-intro", subject: "maths" },
  { concept: "probability-basics", subject: "maths" },
  // Batch 29 — the three authored lessons added after the probability engine.
  // They are in this list, not inferred from the registry, so a lesson that
  // exists on disk but never paints is a failure rather than a silently absent
  // row.
  { concept: "ratio", subject: "maths" },
  { concept: "proportion", subject: "maths" },
  { concept: "sequences", subject: "maths" },
  // Batch 33–34 — the two authored biology lessons added after the queue was
  // regenerated. They have no pilot plan, so the FIGURED loop cannot reach them;
  // listing them here makes a page that stops painting a failure, not a silent
  // omission.
  { concept: "biodiversity", subject: "biology" },
  { concept: "circulation", subject: "biology" },
  // Batch 35 — ecosystems. It has no drawn figure, so the authored-contract
  // loop is what makes its prose, assessment and footer paint on a real page.
  { concept: "ecosystems", subject: "biology" },
  // Batch 36 — evolution. The allele-frequency item is a visible server check,
  // not only a rendered input.
  { concept: "evolution", subject: "biology" },
  // Batch 37 — genetics. It has no pilot plan, so the authored-contract loop is
  // what makes the full lesson paint; its numeric monohybrid probability is
  // submitted separately below.
  { concept: "genetics", subject: "biology" },
  // Batch 38 — hormones. Its numeric glucose calculation is submitted below;
  // the authored-contract loop proves the loop teaching itself paints.
  { concept: "hormones", subject: "biology" },
  // Batch 39 — immune-health. Its vaccine-trial percentage is submitted below;
  // the authored-contract loop proves the immune-response teaching paints.
  { concept: "immune-health", subject: "biology" },
  // Batch 40 — nervous-system. Its reaction-time percentage is submitted below;
  // the authored-contract loop proves the neurone, synapse and reflex teaching
  // paints at all four widths.
  { concept: "nervous-system", subject: "biology" },
  // Batch 41 — acids-bases. Its pH dilution is submitted below; the contract
  // loop proves the proton-transfer, pH and strength teaching paints.
  { concept: "acids-bases", subject: "chemistry" },
  // Batch 42 — analysis-tests. Its Rf calculation is submitted below; the
  // contract loop proves the identification sequence and its limits paint.
  { concept: "analysis-tests", subject: "chemistry" },
  // Batch 43 — covalent-bonding. Its visible assessment is submitted below;
  // the contract loop proves the electron-count, simple-molecule and giant-
  // network teaching paints at every width.
  { concept: "covalent-bonding", subject: "chemistry" },
  // Batch 44 — electrolysis. Its Q = It answer is submitted below; the contract
  // loop proves the mobile-ion, half-equation and aqueous-competition teaching
  // paints at every width.
  { concept: "electrolysis", subject: "chemistry" },
  // Batch 45 — energy-changes. Authored with the bond ledger, calorimetry and
  // the reaction profile; its contract must paint at every width.
  { concept: "energy-changes", subject: "chemistry" },
  // Batch 46 — equilibria. Its Kc calculation is submitted below; the contract
  // loop proves the dynamic-equilibrium, Le Chatelier and Haber teaching paints.
  { concept: "equilibria", subject: "chemistry" },
  // Batch 47 — ionic-bonding. Its oxide-ion electron count is submitted below;
  // the contract loop proves the electron-transfer, lattice and formula teaching
  // paints at every width.
  { concept: "ionic-bonding", subject: "chemistry" },
  // Batch 48 — metallic-bonding. Its three-electron aluminium count is
  // submitted below; the contract loop proves the electron-sea, alloy and
  // material-choice teaching paints at every width.
  { concept: "metallic-bonding", subject: "chemistry" },
  // Batch 49 — moles-calcs. Its concentration calculation is submitted below;
  // the contract loop proves the mole, ratio and limiting-reactant teaching
  // paints at every width.
  { concept: "moles-calcs", subject: "chemistry" },
  // Batch 50 — organic-intro. The alkene naming item is submitted below; the
  // contract loop proves the carbon-skeleton, cracking and polymer teaching
  // paints at every width.
  { concept: "organic-intro", subject: "chemistry" },
  // Batch 51 — rates-reaction. Its visible rate calculation is submitted below;
  // the contract loop proves the collision-theory, catalyst and graph teaching
  // paints at every width.
  { concept: "rates-reaction", subject: "chemistry" },
  // COVERAGE REPAIR — the remaining authored lessons. The earlier list grew by
  // batch, so the page check followed a subset of the authored set; the FIGURED
  // loop reached some of these lessons but only measured their plan's drawing.
  // Listing every authored lesson here makes `AUTHORED_CONTRACT.length` the
  // honest browser-coverage denominator, and a lesson added without a row is a
  // visible omission rather than a number that looks complete.
  { concept: "cells", subject: "biology" },
  { concept: "diffusion", subject: "biology" },
  { concept: "enzymes", subject: "biology" },
  { concept: "photosynthesis", subject: "biology" },
  { concept: "atoms-elements", subject: "chemistry" },
  { concept: "electron-shells", subject: "chemistry" },
  { concept: "equations-stoich", subject: "chemistry" },
  { concept: "periodic-table", subject: "chemistry" },
  { concept: "algorithms-search", subject: "computing" },
  { concept: "loops", subject: "computing" },
  { concept: "variables", subject: "computing" },
  { concept: "what-is-code", subject: "computing" },
  { concept: "decimals", subject: "maths" },
  { concept: "fractions", subject: "maths" },
  { concept: "factors-primes", subject: "maths" },
  { concept: "fraction-ops", subject: "maths" },
  { concept: "negatives", subject: "maths" },
  { concept: "order-ops", subject: "maths" },
  { concept: "percentages", subject: "maths" },
  { concept: "linear-equations", subject: "maths" },
  { concept: "quadratics", subject: "maths" },
  // Batch 53 — completing-square. It already has a FIGURED row because its plan
  // owns the marked-corner rectangle; this row measures the authored contract
  // (diagnostic, corrections, assessment and footer) on the same page.
  { concept: "completing-square", subject: "maths" },
  { concept: "electricity-circuits", subject: "physics" },
  { concept: "energy-conservation", subject: "physics" },
  { concept: "forces-basics", subject: "physics" },
  { concept: "motion-graphs", subject: "physics" },
  { concept: "waves-basics", subject: "physics" },
  // Batch 52 — the first secondary mathematics outlines after the science
  // tranche. algebra-expand and straight-lines also have a plan figure and are
  // measured by FIGURED; this row measures the authored contract on the page.
  { concept: "standard-form", subject: "maths" },
  { concept: "algebra-expand", subject: "maths" },
  { concept: "straight-lines", subject: "maths" },
  { concept: "inequalities", subject: "maths" },
  { concept: "surds", subject: "maths" },
  { concept: "simultaneous", subject: "maths" },
  { concept: "sim-equations-quad", subject: "maths" },
  { concept: "functions", subject: "maths" },
  { concept: "trig-ratios", subject: "maths" },
  { concept: "trig-identity", subject: "maths" },
  { concept: "circle-theorems", subject: "maths" },
  { concept: "pythagoras", subject: "maths" },
  { concept: "volume", subject: "maths" },
  { concept: "transformations", subject: "maths" },
  { concept: "vectors", subject: "maths" },
  { concept: "tree-diagrams", subject: "maths" },
  { concept: "scatter-correlation", subject: "maths" },
  // Batch 54 — the curriculum-gap tranche. Every lesson below was authored to
  // close the remaining outline gap, so it needs a paint row like every earlier
  // batch. Listing rather than deriving keeps a missing page visible.
  { concept: "ai-basics", subject: "computing" },
  { concept: "algorithms-sort", subject: "computing" },
  { concept: "complexity", subject: "computing" },
  { concept: "cybersecurity", subject: "computing" },
  { concept: "databases-sql", subject: "computing" },
  { concept: "networks", subject: "computing" },
  { concept: "recursion", subject: "computing" },
  { concept: "statistics-data", subject: "computing" },
  { concept: "web-stack", subject: "computing" },
  { concept: "polynomials", subject: "maths" },
  { concept: "binomial", subject: "maths" },
  { concept: "trig-rule", subject: "maths" },
  { concept: "circle-area-arc", subject: "maths" },
  { concept: "mixture-problems", subject: "maths" },
  { concept: "growth-decay", subject: "maths" },
  { concept: "logs", subject: "maths" },
  { concept: "calculus-diff", subject: "maths" },
  { concept: "calculus-int", subject: "maths" },
  { concept: "kinematics", subject: "maths" },
  { concept: "proof", subject: "maths" },
  { concept: "matrices-intro", subject: "maths" },
  { concept: "sets-venn", subject: "maths" },
  { concept: "financial-maths", subject: "maths" },
  { concept: "bounds", subject: "maths" },
  { concept: "loci-constructions", subject: "maths" },
  { concept: "bearings", subject: "maths" },
  { concept: "proportional-graphs", subject: "maths" },
  { concept: "quadratic-graphs", subject: "maths" },
  { concept: "algebraic-fractions", subject: "maths" },
  { concept: "iteration", subject: "maths" },
  { concept: "circle-geometry-adv", subject: "maths" },
  { concept: "number-bases", subject: "maths" },
  { concept: "logic-maths", subject: "maths" },
  { concept: "newton-laws", subject: "physics" },
  { concept: "momentum", subject: "physics" },
  { concept: "work-power", subject: "physics" },
  { concept: "light-optics", subject: "physics" },
  { concept: "sound-acoustics", subject: "physics" },
  { concept: "magnetism", subject: "physics" },
  { concept: "em-induction", subject: "physics" },
  { concept: "thermal-physics", subject: "physics" },
  { concept: "pressure-fluids", subject: "physics" },
  { concept: "atoms-nucleus", subject: "physics" },
  { concept: "radioactivity", subject: "physics" },
  { concept: "gravity-fields", subject: "physics" },
  { concept: "astrophysics", subject: "physics" },
];

/** The first short-answer key in each gap lesson, submitted through the real
 *  visible assessment control. The list is explicit so a typed item that stops
 *  accepting its own model answer fails here rather than passing on prose.
 *
 *  EACH KEY IS THE FIRST ACCEPTED SPELLING THE LESSON ITSELF CARRIES (`a1`'s
 *  `check.accepted[0]`), copied from the authored source. The list used to hold
 *  numbers the walk had carried over from other items, so most of these lessons
 *  were answered with a value the page rightly refused and the walk waited on a
 *  verdict that never came. `null` marks the three lessons whose `a1` is marked
 *  against criteria rather than a key: they offer no input to submit. */
const GAP_ASSESSMENTS = [
  ["ai-basics", "computing", "training data"],
  ["algorithms-sort", "computing", "3"],
  ["complexity", "computing", null],
  ["cybersecurity", "computing", "hashing"],
  ["databases-sql", "computing", "WHERE"],
  ["networks", "computing", "DNS"],
  ["recursion", "computing", null],
  ["statistics-data", "computing", "10"],
  ["web-stack", "computing", "HTML"],
  ["polynomials", "maths", "0"],
  ["binomial", "maths", "9"],
  ["trig-rule", "maths", "14"],
  ["circle-area-arc", "maths", "6π"],
  ["mixture-problems", "maths", "3.2"],
  ["growth-decay", "maths", "860.64"],
  ["logs", "maths", "3"],
  ["calculus-diff", "maths", "5"],
  ["calculus-int", "maths", "6"],
  ["kinematics", "maths", "27"],
  ["proof", "maths", "2n"],
  ["matrices-intro", "maths", "8"],
  ["sets-venn", "maths", "5"],
  ["financial-maths", "maths", "1380"],
  ["bounds", "maths", "7.45"],
  ["loci-constructions", "maths", null],
  ["bearings", "maths", "045"],
  ["proportional-graphs", "maths", "1.6"],
  ["quadratic-graphs", "maths", "3 and 4"],
  ["algebraic-fractions", "maths", "x - 4, x ≠ -4"],
  ["iteration", "maths", "4"],
  ["circle-geometry-adv", "maths", "10"],
  ["number-bases", "maths", "13"],
  ["logic-maths", "maths", "true"],
  ["newton-laws", "physics", "3.25 m/s²"],
  ["momentum", "physics", "2.4 m/s"],
  ["work-power", "physics", "98 J"],
  ["light-optics", "physics", "41.8°"],
  ["sound-acoustics", "physics", "136 m"],
  ["magnetism", "physics", "0.20 N"],
  ["em-induction", "physics", "15 V"],
  ["thermal-physics", "physics", "126,000 J"],
  ["pressure-fluids", "physics", "12,000 Pa"],
  ["atoms-nucleus", "physics", "7"],
  ["radioactivity", "physics", "7.5 g"],
  ["gravity-fields", "physics", "2.1 × 10²⁰ N"],
  ["astrophysics", "physics", "7.6 × 10³ m/s"],
];

/** Every kind a plan OR an authored representation can display. The two
 *  unions overlap but are not the same: `bar` and `scatter` belong to the
 *  authored lesson figure, while `flow` belongs to the plan figure. */
const KINDS = ["axes", "pie", "bar", "scatter", "flow", "right-triangle", "number-line", "balance", "rectangle", "surd-square", "particles", "circuit", "cell", "atom", "chem", "energy-profile", "distribution", "hierarchy", "circle", "wave", "ray", "grid", "vertical-line", "tree", "venn"];

async function main() {
  try {
    const r = await fetch(BASE, { method: "GET" });
    if (!r.ok) throw new Error(String(r.status));
  } catch {
    console.error(`The app is not answering at ${BASE}. Start it first:  npm run dev`);
    process.exit(2);
  }
  if (SHOTS) mkdirSync(SHOT_DIR, { recursive: true });

  // The server must prove it writes the scratch store before Chrome opens.
  await iso.proveServerIsolated();

  const { send, close } = await launchChrome({ port: PORT });
  const base = pageFor(send);
  const p = { ...base, pick: base.pickOption };

  /** NAVIGATE, AND DO NOT ACCEPT AN EMPTY DOCUMENT AS A PAGE.
   *
   * A cold `next dev` compiles a route when it is first asked for, and the first
   * navigation of a run occasionally landed on a document with no `main` at all
   * while the compile finished — which reported as "the wizard never appeared"
   * on a page that answers 200 to curl a second later. `readyState` was
   * `complete` for that empty document, so the wait after it timed out against a
   * blank tree. Three attempts, and a page only counts when it has a body. */
  const goto = async (url) => {
    for (let attempt = 0; attempt < 3; attempt++) {
      await p.goto(url);
      try {
        if (await p.evaluate(`return document.readyState === "complete" && !!document.querySelector("body > *");`)) return;
      } catch { /* mid-navigation */ }
      await sleep(900);
    }
  };

  /** A viewport is a measurement, not a decoration: the 320 pass is the one
   *  that finds a drawing wider than the phone it is meant for. */
  const viewport = async (width, height) => {
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
    await sleep(200);
  };
  const shot = async (name) => {
    if (!SHOTS) return;
    const r = await send("Page.captureScreenshot", { format: "png" });
    if (r?.data) writeFileSync(`${SHOT_DIR}/${name}.png`, Buffer.from(r.data, "base64"));
  };

  // A label's OWN text, not everything inside it (a select's options would
  // otherwise join the label) — the same rule scripts/ui-walk.mjs uses.
  const labelWith = (text) => `[...document.querySelectorAll("label")].find(l => { const span = l.querySelector(":scope > span"); const own = span ? span.textContent.trim() : (l.textContent || "").trim(); return own === ${JSON.stringify(text)}; })`;
  const selectUnder = (labelText) => `${labelWith(labelText)}?.querySelector("select")`;
  const buttonMatching = (re) => `[...document.querySelectorAll("button")].find(b => ${re}.test(b.textContent || ""))`;
  const door = buttonMatching("/Now your turn/");

  /** ── THE READ IS NINE STEPS NOW, SO THE WALK WALKS THE STEPS ────────────
   *
   * The read stage of a concept page is no longer one long document. It is nine
   * steps (`components/lesson-steps.tsx`), every step in the DOM and only the
   * active one laid out, with a bar that says "Step 3 of 9 · See it" and one
   * `Next: <label>` that advances and reads the new step aloud.
   *
   * A walk that measured the page once measured step 1 and called the other
   * eight missing. So the harness below opens the step a section is about first,
   * and then measures it: the picture is on step 3, the worked example on 5, the
   * guided practice on 6, the wrong moves on 7, the check on 9. `openFor` asks
   * the page which step carries an element, so the walk never has to remember a
   * number that a content change could move.
   *
   * A concept with no authored lesson renders the read flat (no steps), and both
   * helpers report `flat: true` so a caller can skip step navigation instead of
   * timing out on a control that does not exist. */
  const stepState = () => p.evaluate(`return (() => {
    const bar = document.querySelector(".lesson-step-count");
    const active = document.querySelector("[data-lesson-step]:not([hidden])");
    return {
      flat: !document.querySelector("[data-lesson-step]"),
      step: active ? Number(active.getAttribute("data-lesson-step")) : 0,
      total: document.querySelectorAll("[data-lesson-step]").length,
      bar: bar ? bar.innerText.replace(/ +/g, " ").trim() : null,
      label: bar ? (bar.innerText.split("·")[1] || "").replace(/ +/g, " ").trim() : null,
    };
  })()`);

  /** Open step `n` with the control a learner presses. Backwards uses Back, so
   *  the walk never depends on a step being reachable only from the start. */
  const goStep = async (n, why = "") => {
    for (let i = 0; i < 24; i++) {
      const s = await stepState();
      if (s.flat) return s;
      if (s.step === n) return s;
      const forward = s.step < n;
      const control = forward
        ? `[...document.querySelectorAll(".lesson-step-nav button")].find(b => /^Next:/.test((b.innerText || "").trim()))`
        : `[...document.querySelectorAll(".lesson-step-nav button")].find(b => /Back/.test((b.innerText || "").trim()))`;
      if (!(await p.evaluate(`return !!${control}`))) {
        // THE NAVIGATION CAN LAG THE STEP MARKUP. The steps are server-rendered
        // and the nav's buttons arrive with hydration, so a press that reads the
        // bar one frame early finds steps but no Next. Wait for the control
        // rather than calling it missing; a nav that never appears still throws.
        let appeared = false;
        for (let wait = 0; wait < 20 && !appeared; wait++) {
          await sleep(250);
          appeared = await p.evaluate(`return !!${control}`);
        }
        if (!appeared) throw new Error(`no ${forward ? "Next" : "Back"} control to reach step ${n}${why ? ` (${why})` : ""}`);
      }
      // A PRESS THAT FINDS NO BOX IS RETRIED ONCE. Advancing repaints the bar and
      // scrolls the new step to the top, and one press in the long run landed in
      // that frame: the control existed and measured 0×0, which is a harness race
      // rather than a missing control. The loop still fails if the step does not
      // move, so a real breakage is not hidden by the retry.
      // A PRESS IS AWAITED AND RETRIED UNTIL THE STEP MOVES. `clickExpr` sends
      // one real press and waits for the page to see it, but a press can still
      // arrive and change nothing (a repaint landing under the handler). The
      // step is re-read after every attempt, and the element's own click is the
      // last resort — never a second press after a press that already arrived.
      // Before this, `pressed` meant "clickExpr did not throw", so a press that
      // happened to arrive late was followed by its duplicate, two steps
      // advanced, and the loop oscillated until it gave up.
      // THE STEP BAR IS PRESSED ON THE ELEMENT, AND THE MOVE IS AWAITED.
      //
      // A pointer press worked out an (x, y) centre and dispatched a mouse
      // event there. At a phone width the sticky step bar sits over that point
      // and the bottom bar sits over the control, so the press landed on a bar
      // and the page received nothing — measured as 54 drops in one run. The
      // element's own click runs the same handler and cannot miss, so that is
      // the press here; a real pointer press is still tried when the element's
      // click changes nothing. After every attempt the step is re-read until it
      // moves, which is the retry a dropped press needs.
      let moved = false;
      for (let attempt = 0; attempt < 3 && !moved; attempt++) {
        if (attempt === 0) {
          await p.evaluate(`const el = ${control}; if (el) el.scrollIntoView({ block: "center", behavior: "instant" }); return true;`);
          await sleep(80);
          await p.evaluate(`const el = ${control}; if (el) el.click(); return true;`);
        } else {
          try {
            await p.evaluate(`const el = ${control}; if (el) el.scrollIntoView({ block: "center", behavior: "instant" }); return true;`);
            await sleep(120);
            await p.clickExpr(control, `${forward ? "next" : "back"} to step ${n}`);
          } catch {
            await sleep(250);
          }
        }
        for (let wait = 0; wait < 12 && !moved; wait++) {
          await sleep(120);
          const now = await stepState();
          moved = now.flat || now.step !== s.step;
        }
      }
      await sleep(120);
    }
    throw new Error(`could not reach step ${n}${why ? ` (${why})` : ""}`);
  };

  /** WHICH STEP CARRIES THIS ELEMENT — and open it. Returns the number, or 0
   *  for an element that lives outside the steps (the audio player, the studio),
   *  or null when the element is not on the page at all. */
  const openFor = async (selector, why = "") => {
    // A STEP'S COPY COMES FIRST. The shell carries its own copy of some lesson
    // elements (the studio's small drawing, for one), and `querySelector` returns
    // that copy first — which reported "no step" and measured a painting nobody
    // is taught from. So a match inside a step is looked for before one outside.
    const n = await p.evaluate(`const sels = ${JSON.stringify(selector)};
      const steps = [...document.querySelectorAll("[data-lesson-step]")];
      for (const st of steps) { if (st.querySelector(sels)) return Number(st.getAttribute("data-lesson-step")); }
      const e = document.querySelector(sels); if (!e) return null; const own = e.closest("[data-lesson-step]"); return own ? Number(own.getAttribute("data-lesson-step")) : 0;`);
    if (n === null) return null;
    if (n > 0) await goStep(n, why || selector);
    return n;
  };


  /** OPEN THE CHECK PAGE THAT CARRIES AN ITEM.
   *
   * The marked check shows ONE question at a time ("Question 2 of 5"), with the
   * others mounted and hidden so a typed answer survives going back. A walk that
   * typed into item a3 without paging found a control with a 0×0 box and reported
   * "nothing clickable". So this opens the check step, rewinds to question 1, and
   * pages forward with the control a learner presses until the item is laid out.
   */
  const openCheckItem = async (selector, why = "") => {
    await openFor(selector, why);
    for (let i = 0; i < 30; i++) {
      const back = await p.evaluate(`const b = [...document.querySelectorAll("#lesson-assessment button")].find(x => /Back/.test((x.innerText || "").trim())); return !!b && !b.disabled;`);
      if (!back) break;
      await p.clickExpr(`[...document.querySelectorAll("#lesson-assessment button")].find(x => /Back/.test((x.innerText || "").trim()))`, "back to the first check question");
      await sleep(120);
    }
    for (let i = 0; i < 30; i++) {
      const state = await p.evaluate(`const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return null; const r = el.getBoundingClientRect(); return { visible: r.width > 0 && r.height > 0, progress: (document.querySelector(".assessment-progress")?.innerText || "").trim() };`);
      if (!state) return null;
      if (state.visible) return state;
      const canNext = await p.evaluate(`const b = [...document.querySelectorAll("#lesson-assessment button")].find(x => /^Next question/i.test((x.innerText || "").trim())); return !!b && !b.disabled;`);
      if (!canNext) return state;
      await p.clickExpr(`[...document.querySelectorAll("#lesson-assessment button")].find(x => /^Next question/i.test((x.innerText || "").trim()))`, `the next check question (${state.progress})`);
      await sleep(240);
    }
    return null;
  };

  /** The whole read's text, hidden steps included. Page text read as
   *  `document.body.innerText` skips every step that is not open, which would
   *  make a translated paragraph on step 7 look absent. */
  const readText = () => p.evaluate(`return (document.body.textContent || "").replace(/ +/g, " ");`);

  /** THE LESSON LANGUAGE IS A SEPARATE SETTING FROM THE INTERFACE LANGUAGE.
   *
   *  A learner can read Spanish buttons while being taught in English, and the
   *  product deliberately lets those two choices differ. The walk below used to
   *  switch only the topbar picker and then require a Spanish/French lesson,
   *  which made a correct separation look like a missing translation. Set the
   *  teaching language through the real /access control, press Save, and let the
   *  profile carry it to the lesson — the same path a learner uses. */
  const setTeachingLanguage = async (code) => {
    await goto(`${BASE}/access`);
    await p.waitFor(`return !!${selectUnder("Teaching")};`, "the teaching-language control", 30000);
    await p.pick(selectUnder("Teaching"), code, "teaching language", null);
    await p.clickExpr(buttonMatching("/^(Save|Guardar|Enregistrer|Speichern)$/"), "Save access settings");
    await p.waitFor(
      `return [...document.querySelectorAll("button")].some(b => /Saved|Guardado|Enregistré|Gespeichert/.test(b.textContent || ""));`,
      "the access settings to be saved",
      15000,
    );
  };

  /** Every number below is read off the rendered DOM, never inferred from the
   *  spec that produced it. */
  const measureFigure = (kind = null) => p.evaluate(`
    // A plan's drawing is figure.lesson-figure; an authored lesson's drawing is
    // .authored-figure. Both carry data-figure. ONE OWNER PER KIND means a page
    // can now carry BOTH a plan drawing and a different authored one (the
    // financial flow above the depreciation scatter), so measuring whichever
    // came first measured the plan's pie on fractions and reported its authored
    // bar as missing. The caller names the kind its row is about.
    const target = ${JSON.stringify(kind)};
    // THE FIGURE IN THE OPEN STEP, not the first in the document. The shell
    // carries a small copy of the lesson's drawing (the studio), and it has no
    // caption and draws every label smaller — measuring it reported an empty
    // caption and 8.5-px labels on figures that are 12 px on the lesson itself.
    const openStep = document.querySelector("[data-lesson-step]:not([hidden])");
    // THE AUDIO PLAYER'S COPY IS NOT THE LESSON'S DRAWING. On an audio-subject
    // lesson the player renders its own aria-hidden copy of the frame's figure
    // (LessonFigure with showCaption=false; the caption is the audio transcript
    // line above it), and that copy sits earlier in the document than the
    // captioned drawing in the lesson-representations section. When the steps
    // are flat there is no open step to scope to, so document.querySelector
    // returned the audio copy: place-value, decimals, proportion, tree-diagrams,
    // probability-basics, sets-venn and percentages were reported as having a
    // caption "…" while their captioned figure was on the same page. The
    // audio copy is still measured for size and label collisions; it is only
    // never mistaken for the captioned figure.
    const outsideAudio = (sel) => [...document.querySelectorAll(sel)].find((el) => !el.closest(".audio-figure"));
    const find = (sel) => (openStep && openStep.querySelector(sel)) || outsideAudio(sel);
    const fig = target ? find('[data-figure="' + target + '"]') : find("figure.lesson-figure, .authored-figure[data-figure]");
    const svg = fig?.querySelector("svg");
    if (!svg) return { missing: true };
    const box = svg.getBoundingClientRect();
    // A LABEL'S RENDERED TYPE SIZE, NOT ITS BOUNDING BOX. A rotated side label
    // has a wide, short box ("6" is 16 px across and 9 px tall), so checking the
    // box height called a 12.5 px label illegible. The SVG user-unit font size
    // must be multiplied by the viewBox scale — that is the number a learner
    // actually sees, and it is the same for rotated and upright labels.
    const vb = svg.viewBox?.baseVal;
    const typeScale = vb && vb.width > 0 ? box.width / vb.width : 1;
    const texts = [...svg.querySelectorAll("text")]
      .filter((el) => getComputedStyle(el).display !== "none")
      .map((el) => {
        const r = el.getBoundingClientRect();
        return { text: (el.textContent || "").trim(), x: r.x, y: r.y, w: r.width, h: r.height, size: parseFloat(getComputedStyle(el).fontSize || "0") * typeScale };
      })
      .filter((label) => label.w > 0 && label.h > 0);
    const overlaps = [];
    for (let i = 0; i < texts.length; i++) {
      for (let j = i + 1; j < texts.length; j++) {
        const a = texts[i], b = texts[j];
        const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
        const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
        if (ox > 1 && oy > 1) {
          const smaller = Math.min(a.w * a.h, b.w * b.h) || 1;
          // A 20% threshold hid a real 2 px band between a flow label and its
          // detail line. Any overlap larger than a hairline is a collision.
          if ((ox * oy) / smaller > 0.02) overlaps.push(a.text + " × " + b.text);
        }
      }
    }
    return {
      box: { x: box.x, y: box.y, w: box.width, h: box.height },
      hidden: svg.getAttribute("aria-hidden"),
      caption: (fig.querySelector("figcaption, .authored-figure-cap")?.textContent || "").trim(),
      texts, overlaps,
      pageScroll: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    };
  `);

  /** EVERY FIGURE ON THE PAGE, MEASURED THE SAME WAY.
   *
   * `measureFigure` asks for one kind, because a page can carry a plan's
   * drawing and a different authored one. The coverage sweep is the other
   * question: a lesson in ANY subject displays a teaching figure, and the walk
   * used to measure only the ones an explicit list remembered. This returns
   * every figure the page actually painted, with the same DOM measurements, so
   * the coverage pass cannot drift from the targeted one. */
  const measurePageFigures = () => p.evaluate(`
    // THE OPEN STEP'S FIGURES. Every step is in the DOM, so the document's list
    // includes drawings that are not laid out and the studio's small copy of the
    // same drawing; both measure 0 px wide or set their labels smaller.
    const openStep = document.querySelector("[data-lesson-step]:not([hidden])");
    // The audio player's aria-hidden clone of a frame figure (no caption of its
    // own) is not a second drawing on the page; see measureFigure above.
    const figures = [...(openStep || document).querySelectorAll("figure.lesson-figure, .authored-figure[data-figure]")]
      .filter((fig) => !fig.closest(".audio-figure"));
    return figures.map((fig) => {
      const svg = fig.querySelector("svg");
      if (!svg) return { kind: fig.getAttribute("data-figure"), missing: true };
      const box = svg.getBoundingClientRect();
      const vb = svg.viewBox?.baseVal;
      const typeScale = vb && vb.width > 0 ? box.width / vb.width : 1;
      const texts = [...svg.querySelectorAll("text")]
        .filter((el) => getComputedStyle(el).display !== "none")
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { text: (el.textContent || "").trim(), x: r.x, y: r.y, w: r.width, h: r.height, size: parseFloat(getComputedStyle(el).fontSize || "0") * typeScale };
        })
        .filter((label) => label.w > 0 && label.h > 0);
      const overlaps = [];
      for (let i = 0; i < texts.length; i++) {
        for (let j = i + 1; j < texts.length; j++) {
          const a = texts[i], b = texts[j];
          const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
          const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
          if (ox > 1 && oy > 1) {
            const smaller = Math.min(a.w * a.h, b.w * b.h) || 1;
            if ((ox * oy) / smaller > 0.02) overlaps.push(a.text + " × " + b.text);
          }
        }
      }
      return {
        kind: fig.getAttribute("data-figure"),
        box: { x: box.x, y: box.y, w: box.width, h: box.height },
        hidden: svg.getAttribute("aria-hidden"),
        caption: (fig.querySelector("figcaption, .authored-figure-cap")?.textContent || "").trim(),
        texts, overlaps,
        pageScroll: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      };
    });
  `);

  /** WHICH ELEMENT IS WIDER THAN THE SCREEN.
   *
   * "333 vs 320" is a true measurement and a useless one: the next run has to
   * find the offending element all over again. The deepest overflowing node is
   * the cause (its ancestors are the symptom), so the failure names it. */
  const offenders = async () => {
    const bad = await p.evaluate(`
      const W = window.innerWidth;
      const depth = (el) => { let n = 0, e = el; while (e.parentElement) { n++; e = e.parentElement; } return n; };
      const describe = (el) => {
        const cls = el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className;
        return { tag: el.tagName.toLowerCase(), cls: String(cls).slice(0, 44), d: depth(el), text: (el.textContent || "").trim().replace(/\\s+/g, " ").slice(0, 44) };
      };
      const wide = [];   // a box whose right edge is past the screen
      const spill = [];  // a box whose CONTENT is wider than the box (nowrap text)
      // THE WHOLE BODY, not just main: the shell (topbar, nav, sticky bars) is as
      // capable of pushing a phone's page sideways as the lesson is, and
      // "nothing inside main is wider" is a dead end worth not hitting twice.
      for (const el of document.querySelectorAll("body *")) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;
        if (r.right > W + 1) wide.push({ ...describe(el), right: Math.round(r.right), w: Math.round(r.width) });
        // A nowrap sentence overflows its CONTAINER by ink, not by layout: every
        // rect stays inside 320 and the page still scrolls 13 px. That is the
        // signature, and it is the case that reported "nothing is wider".
        if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX !== "hidden") {
          spill.push({ ...describe(el), over: el.scrollWidth - el.clientWidth });
        }
      }
      wide.sort((a, b) => b.d - a.d);
      spill.sort((a, b) => b.over - a.over);
      return { wide: wide.slice(0, 3), spill: spill.slice(0, 3) };
    `);
    const fmt = (b, extra) => `<${b.tag}${b.cls ? ` class="${b.cls}"` : ""}> ${extra} "${b.text}"`;
    return [
      ...((bad?.wide ?? []).map((b) => fmt(b, `to ${b.w}px ends at ${b.right}`))),
      ...((bad?.spill ?? []).map((b) => fmt(b, `content ${b.over}px wider than its box`))),
    ];
  };

  /** Open a concept's practice: the read stage's own door, pressed for real.
   *
   * A served item is not always four options — the numeric layer asks the learner
   * to PRODUCE the answer — so this waits for either control and reports which.
   * Waiting only for `.choices` timed out on a numeric draw and read as "the
   * practice is broken". */
  const openPractice = async (concept) => {
    // THE DOOR IS REACHED BY A RELOAD, ONCE OR TWICE, BEFORE IT IS A FAULT. The
    // step navigation runs off the page's own script; a route visited for the
    // first time in a run has answered before that script has attached, and one
    // such frame failed three caption checks that have passed in every other
    // run. A genuinely missing control still fails on the third attempt.
    let reached = false;
    let lastError = null;
    for (let attempt = 1; attempt <= 3 && !reached; attempt++) {
      await goto(`${BASE}/learn/maths/${concept}`);
      try {
        await goStep(9, `the ${concept} practice door`);
        reached = true;
      } catch (e) {
        lastError = e;
        await sleep(1500);
      }
    }
    if (!reached) throw lastError;
    await p.waitFor(`return !!${door};`, `the ${concept} read stage to offer its practice door`, 30000);
    await p.clickExpr(door, `the practice door on ${concept}`);
    // EVERY ANSWER KIND THE PAGE DECLARES, not only the two oldest. `coordinates`
    // can serve a typed point (two fields) and other concepts serve a fraction;
    // waiting only for `.choices` or `.numeric-input` reported "no served
    // question" while a perfectly good pair item was on screen.
    await p.waitFor(
      `return !!document.querySelector(".choices button") || !!document.querySelector(".numeric-input") || !!document.querySelector(".fraction-input") || !!document.querySelector(".pair-input");`,
      `a served ${concept} question`,
      30000,
    );
    return p.evaluate(`
      const q = (s) => document.querySelector(s);
      return q(".numeric-input") ? "numeric"
        : q(".fraction-input") ? "fraction"
        : q(".pair-input") ? "pair"
        : "choice";`);
  };

  /** Answer the control the serve actually put on screen. The wrong-answer
   *  sections need a guaranteed miss, and the bank now has more than one kind of
   *  box: a number, a fraction (numerator/denominator) and a point (x/y). */
  const answerWrong = async (kind, choiceIndex = 0) => {
    if (kind === "numeric") {
      await p.typeInto(`document.querySelector(".numeric-input")`, "999", "the answer box");
      await p.clickExpr(buttonMatching("/Check/"), "Check the typed answer");
      return;
    }
    if (kind === "fraction") {
      const fields = `[...document.querySelectorAll(".fraction-input")]`;
      await p.typeInto(`${fields}[0]`, "999", "the numerator");
      await p.typeInto(`${fields}[1]`, "997", "the denominator");
      await p.clickExpr(buttonMatching("/Check/"), "Check the fraction");
      return;
    }
    if (kind === "pair") {
      const fields = `[...document.querySelectorAll(".pair-input")]`;
      await p.typeInto(`${fields}[0]`, "999", "the x coordinate");
      await p.typeInto(`${fields}[1]`, "999", "the y coordinate");
      await p.clickExpr(buttonMatching("/Check/"), "Check the coordinate pair");
      return;
    }
    const count = await p.evaluate(`return document.querySelectorAll(".choices button").length;`);
    if (count === 0) throw new Error("no answer control to click");
    await p.clickExpr(`[...document.querySelectorAll(".choices button")][${choiceIndex % count}]`, "a choice");
  };

  /** WHICH ELEMENT IS PUSHING THE PAGE WIDER — measured, not guessed.
   *
   * When no element's right edge is past the screen, the overflow is being made
   * by something subtler (a nowrap line, a fixed bar), and "nothing is wider" is
   * a diagnostic that costs a whole run to get past. So the failure HIDES each
   * candidate in turn and reports which one, removed, brings the page back to the
   * width of the screen. */
  const isolate = async () => {
    const r = await p.evaluate(`
      const W = window.innerWidth;
      const start = document.documentElement.scrollWidth;
      const trials = [];
      for (const sel of [".topbar-where", ".context-strip", ".dims", ".topbar", ".sidebar", ".bottomnav", "figure.lesson-figure", "body"]) {
        const el = document.querySelector(sel);
        if (!el) continue;
        const prev = el.style.display;
        el.style.display = "none";
        const now = document.documentElement.scrollWidth;
        el.style.display = prev;
        if (now <= W + 1) trials.push(sel);
      }
      return { start, inner: W, culprits: trials };
    `);
    return r.culprits?.length
      ? `hiding ${r.culprits.join(" or ")} brings it back to ${r.inner}`
      : `no single candidate explains ${r.start - r.inner}px of overflow`;
  };

  try {
    // ── 1. A learner, and a course ───────────────────────────────────────────
    section("A fresh learner enrols and chooses a maths course");
    await goto(`${BASE}/onboarding`);
    await p.evaluate(`localStorage.clear(); sessionStorage.clear(); return true;`);
    await goto(`${BASE}/onboarding`);
    // The first page of a cold `next dev` is compiled on demand, so this one
    // wait is generous: a 20-second ceiling here would blame the product for the
    // compiler's first route. About one run in three still landed on the
    // wizard's own "Loading…" frame for the whole ceiling while the first
    // compile finished, so a reload is tried once — the same thing a learner does
    // — and the assertion is unchanged.
    try {
      await p.waitFor(`return !!document.querySelector("h1");`, "the wizard", 60000);
    } catch {
      await goto(`${BASE}/onboarding`);
      await p.waitFor(`return !!document.querySelector("h1");`, "the wizard after a reload", 60000);
    }
    // THE STEP IS CLIENT-RENDERED, SO THE HEADING IS NOT THE STEP. Onboarding
    // renders `<Loading lines={4} />` until its own profile probe settles, and
    // the first `<h1>` can therefore arrive a frame before the account choices
    // do. Clicking in that frame failed with "nothing clickable for the
    // continue-without-an-account choice" — a harness race that reads exactly
    // like a missing guest path. Wait for the choices themselves, then read the
    // labels back: if the step is in another language, the failure names the
    // language it found instead of pretending the control does not exist.
    await p.waitFor(`return document.querySelectorAll("label").length >= 3;`, "the account step's choices", 30000);
    const modeLabels = await p.evaluate(`return [...document.querySelectorAll("label")].map(l => (l.textContent || "").trim()).filter(Boolean).slice(0, 8);`);
    const guestLabel = modeLabels.find((text) => /^Continue without an account$/i.test(text));
    if (!guestLabel) throw new Error(`the account step was in another language (labels: ${modeLabels.join(" | ")})`);
    await p.clickExpr(labelWith(guestLabel), "the continue-without-an-account choice");
    await p.clickExpr(buttonMatching("/(Next|Start learning)/"), "Next on the account step");
    await p.waitFor(`return !!${selectUnder("Where you are")};`, "the about step");
    // BY ITS LABEL, not by being the first text box on the page: the shell's own
    // fields come first now that the query is not scoped to a <main> the concept
    // page does not have, and typing into a search box that is not the name field
    // failed as "nothing clickable".
    await p.typeInto(`${labelWith("Your name")}?.querySelector("input")`, "lesson_walk", "the display-name field");
    await p.pick(selectUnder("Where you are"), "GB", "country");
    await p.clickExpr(buttonMatching("/(Next|Start learning)/"), "Next on the about step");
    await p.waitFor(`return !!${labelWith("Mathematics")};`, "the subject step");
    await p.clickExpr(`${labelWith("Mathematics")}?.querySelector("input")`, "the Mathematics subject");
    await p.clickExpr(buttonMatching("/(Next|Start learning)/"), "Next on the subject step");

    await p.waitFor(`return location.pathname === "/curriculum";`, "the course screen", 30000);
    check(true, "enrolment lands on the course screen, where a course can be explained");
    await p.waitFor(`return !!document.querySelector("#curr-spec");`, "the qualification select");
    const specs = await p.evaluate(`return [...document.querySelector("#curr-spec").options].map(o => ({ value: o.value, text: (o.textContent || "").trim() }));`);
    const gbSpec = specs.find((o) => /gcse/i.test(o.value) && /mathematics/i.test(o.text))?.value
      ?? specs.find((o) => /gcse/i.test(o.value))?.value ?? specs.find((o) => o.value)?.value;
    await p.pick(`document.querySelector("#curr-spec")`, gbSpec, "the maths qualification");
    await p.waitFor(`return !!document.querySelector("#curr-level");`, "the tier select");
    const tiers = await p.evaluate(`return [...document.querySelector("#curr-level").options].map(o => o.value).filter(Boolean);`);
    const tier = tiers.includes("foundation") ? "foundation" : tiers[0];
    await p.pick(`document.querySelector("#curr-level")`, tier, "the maths tier");
    await p.waitFor(`return [...(${selectUnder("Your grade level")}?.options ?? [])].some(o => o.value === "Year 10");`, "the year groups");
    await p.pick(selectUnder("Your grade level"), "Year 10", "year group");
    await p.clickExpr(buttonMatching("/Save my course/"), "Save my course");
    await p.waitFor(`return [...document.querySelectorAll("button")].some(b => /Saved/i.test(b.textContent || ""));`, "the save to confirm", 15000);
    check(true, `a learner with a ${tier} maths course exists, which is what the learning surfaces require`);

    // ── 2. Every figured lesson, measured at both widths ─────────────────────
    section("Every pilot figure, measured at 1280 and at 320");
    const kinds = new Set();
    for (const [concept, expectedKind, subject = "maths"] of FIGURED) {
      await viewport(1280, 900);
      await goto(`${BASE}/learn/${subject}/${concept}`);
      await p.waitFor(`return !!document.querySelector("h1");`, `the ${concept} lesson`, 30000);
      await sleep(600); // the plan's figure is server-rendered; a font swap can move a label

      if (!expectedKind) {
        const none = await p.evaluate(`return !document.querySelector("figure.lesson-figure, .authored-figure[data-figure]");`);
        check(none, `${concept} carries no drawing, because its plan declares none (decoration teaches a learner to skip pictures)`);
        // A LESSON WITH NO PICTURE IS STILL A PAGE A PHONE HAS TO HOLD.
        // The width sweep below hangs off the figure, so skipping the figure
        // would skip the sideways-scroll check with it — and the lessons with no
        // drawing are the prose-heavy ones: `decimals` is six paragraphs of
        // place-value talk with numbers inside the text, which is exactly the
        // shape that once pushed a 320-px page 13 px wide (a nowrap sentence, no
        // visible culprit). So the narrow screen is measured here too, without a
        // figure to measure.
        await viewport(320, 640);
        await sleep(420);
        const narrowProse = await p.evaluate(`return { scroll: document.documentElement.scrollWidth, inner: window.innerWidth };`);
        check(narrowProse.scroll <= narrowProse.inner + 1,
          `${concept} holds a 320-px screen without a drawing to explain the overflow (${narrowProse.scroll} vs ${narrowProse.inner})`);
        continue;
      }

      // THE PICTURE IS ON STEP 3, so a step that is not open has no laid-out
      // drawing to measure. `openFor` asks the page which step carries this
      // figure and opens it with the Next a learner presses.
      await openFor(`[data-figure="${expectedKind}"] svg`, `${concept}'s picture`);
      await p.waitFor(`return !!document.querySelector('[data-figure="${expectedKind}"] svg');`, `the ${concept} ${expectedKind} figure`, 20000);
      const kind = await p.evaluate(`return document.querySelector('[data-figure="${expectedKind}"]')?.getAttribute("data-figure") ?? null;`);
      check(kind === expectedKind, `${concept} draws the figure its plan declares (${kind}, expected ${expectedKind})`);
      check(KINDS.includes(kind), `and that kind is one the renderer's union declares (${kind})`);
      kinds.add(kind);

      const wide = await measureFigure(expectedKind);
      check(wide.box.w > 0 && wide.box.h > 0, `${concept}'s drawing has a size instead of collapsing (${Math.round(wide.box.w)}×${Math.round(wide.box.h)})`);
      check(wide.hidden === "true", `${concept}'s svg is aria-hidden, so its caption is what a screen reader hears`);
      check(wide.caption.length > 20, `${concept}'s caption states the point (${wide.caption.slice(0, 54)}…)`);
      // RENDERED HEIGHT, NOT THE SVG'S USER-UNIT FONT SIZE. A 9-unit label on a
      // 440-unit drawing scaled to 174 px is about 3.5 px on screen; the old
      // check read `fontSize` and would have called that legible. The box the
      // browser lays out is the thing a learner can see.
      const smallWide = wide.texts.length ? Math.min(...wide.texts.map((t) => t.size)) : 0;
      check(wide.texts.length > 0 && smallWide >= 9, `${concept}'s labels are legible (smallest ${smallWide.toFixed(1)}px rendered over ${wide.texts.length} labels)`);
      check(wide.overlaps.length === 0, `${concept}'s labels do not sit on top of one another${wide.overlaps.length ? " — " + wide.overlaps.slice(0, 3).join(", ") : ""}`);
      check(wide.box.x >= -1 && wide.box.x + wide.box.w <= wide.innerWidth + 1,
        `${concept}'s drawing is inside the viewport at 1280 (${Math.round(wide.box.x)}…${Math.round(wide.box.x + wide.box.w)} of ${wide.innerWidth})`);
      check(wide.pageScroll <= wide.innerWidth + 1, `${concept}'s lesson does not scroll sideways at 1280 (${wide.pageScroll} vs ${wide.innerWidth})`);
      if (concept === "negatives" || concept === "quadratics") await shot(`1280-${concept}`);

      // ── the narrow screen, which is the one the mission is for ────────────
      await viewport(320, 640);
      await sleep(420);
      const narrow = await measureFigure(expectedKind);
      check(narrow.box.w > 0 && narrow.box.x >= -1 && narrow.box.x + narrow.box.w <= narrow.innerWidth + 1,
        `${concept}'s drawing fits a 320-px screen (${Math.round(narrow.box.w)} px inside ${narrow.innerWidth})`);
      const outside = narrow.texts.filter((t) => t.x < -1 || t.x + t.w > narrow.innerWidth + 1);
      check(outside.length === 0, `${concept}'s labels are all inside the screen at 320${outside.length ? " — " + outside.slice(0, 3).map((t) => `"${t.text}"`).join(", ") : ""}`);
      check(narrow.overlaps.length === 0, `${concept}'s labels still do not collide at 320${narrow.overlaps.length ? " — " + narrow.overlaps.slice(0, 3).join(", ") : ""}`);
      if (narrow.pageScroll > narrow.innerWidth + 1) {
        const guilty = await offenders();
        const why = await isolate();
        check(false, `${concept}'s lesson does not scroll sideways at 320 (${narrow.pageScroll} vs ${narrow.innerWidth}) — ${why}; ${guilty.join(" · ") || "no element is past the edge"}`);
      } else {
        check(true, `${concept}'s lesson does not scroll sideways at 320 (${narrow.pageScroll} vs ${narrow.innerWidth})`);
      }
      const smallNarrow = narrow.texts.length ? Math.min(...narrow.texts.map((t) => t.size)) : 0;
      check(smallNarrow >= 9, `${concept}'s labels stay legible at 320 (smallest ${smallNarrow.toFixed(1)}px rendered)`);
      if (["linear-equations", "surds", "straight-lines"].includes(concept)) await shot(`320-${concept}`);
    }
    check(kinds.size >= 8, `the pilot's plans use ${kinds.size} distinct figure kinds (${[...kinds].join(", ")})`);

    // ── 2c. Every supplemental process figure, at the phone width ────────────
    section("Every computing and biology process figure, measured at 320");
    let flowDrawn = 0;
    for (const [concept, subject] of FLOW_FIGURED) {
      await viewport(320, 640);
      await goto(`${BASE}/concepts/${concept}`);
      await p.waitFor(`return !!document.querySelector('figure.lesson-figure[data-figure="flow"] svg');`, `the ${concept} process figure`, 20000);
      await sleep(300);
      const kind = await p.evaluate(`return document.querySelector("figure.lesson-figure")?.getAttribute("data-figure") ?? null;`);
      check(kind === "flow", `${subject}/${concept} draws its process figure (${kind})`);
      const narrow = await measureFigure("flow");
      if (narrow.missing) {
        check(false, `${subject}/${concept}'s process figure is present but could not be measured at 320`);
        continue;
      }
      check(narrow.box.w > 0 && narrow.box.x >= -1 && narrow.box.x + narrow.box.w <= narrow.innerWidth + 1,
        `${subject}/${concept}'s process figure fits a 320-px screen (${Math.round(narrow.box?.w ?? 0)} px inside ${narrow.innerWidth})`);
      const outside = (narrow.texts ?? []).filter((t) => t.x < -1 || t.x + t.w > narrow.innerWidth + 1);
      check(outside.length === 0, `${subject}/${concept}'s process labels are inside the screen at 320${outside.length ? " — " + outside.slice(0, 3).map((t) => `"${t.text}"`).join(", ") : ""}`);
      check(narrow.overlaps.length === 0, `${subject}/${concept}'s process labels do not collide at 320${narrow.overlaps.length ? " — " + narrow.overlaps.slice(0, 3).join(", ") : ""}`);
      const small = narrow.texts.length ? Math.min(...narrow.texts.map((t) => t.size)) : 0;
      check(small >= 9, `${subject}/${concept}'s process labels stay legible at 320 (smallest ${small.toFixed(1)}px)`);
      check(narrow.pageScroll <= narrow.innerWidth + 1, `${subject}/${concept} does not scroll sideways at 320 (${narrow.pageScroll} vs ${narrow.innerWidth})`);
      flowDrawn += 1;
    }
    check(flowDrawn === FLOW_FIGURED.length, `${flowDrawn}/${FLOW_FIGURED.length} supplemental process figures drew and passed the 320-px sweep`);

    // ── 2d. The maths and science batch, on the plan's public page ──────────
    // These concepts have authored lessons of their own, so `/learn` sometimes
    // shows the authored representation instead of the plan figure. `/concepts`
    // is the route that always renders the plan, which is what this batch added.
    section("Every maths and science plan figure, measured at 320");
    let moreDrawn = 0;
    for (const [concept, expectedKind] of MORE_FIGURED) {
      await viewport(320, 640);
      await goto(`${BASE}/concepts/${concept}`);
      await p.waitFor(`return !!document.querySelector('figure.lesson-figure[data-figure="${expectedKind}"] svg');`, `the ${concept} plan figure`, 20000);
      await sleep(300);
      const kind = await p.evaluate(`return document.querySelector("figure.lesson-figure")?.getAttribute("data-figure") ?? null;`);
      check(kind === expectedKind, `${concept} draws its plan figure (${kind}, expected ${expectedKind})`);
      const narrow = await measureFigure(expectedKind);
      if (narrow.missing) {
        check(false, `${concept}'s plan figure is present but could not be measured at 320`);
        continue;
      }
      check(narrow.box.w > 0 && narrow.box.x >= -1 && narrow.box.x + narrow.box.w <= narrow.innerWidth + 1,
        `${concept}'s plan figure fits a 320-px screen (${Math.round(narrow.box?.w ?? 0)} px inside ${narrow.innerWidth})`);
      const outside = (narrow.texts ?? []).filter((t) => t.x < -1 || t.x + t.w > narrow.innerWidth + 1);
      check(outside.length === 0, `${concept}'s plan labels are inside the screen at 320${outside.length ? " — " + outside.slice(0, 3).map((t) => `"${t.text}"`).join(", ") : ""}`);
      check(narrow.overlaps.length === 0, `${concept}'s plan labels do not collide at 320${narrow.overlaps.length ? " — " + narrow.overlaps.slice(0, 3).join(", ") : ""}`);
      const small = narrow.texts.length ? Math.min(...narrow.texts.map((t) => t.size)) : 0;
      check(small >= 9, `${concept}'s plan labels stay legible at 320 (smallest ${small.toFixed(1)}px)`);
      check(narrow.pageScroll <= narrow.innerWidth + 1, `${concept} does not scroll sideways at 320 (${narrow.pageScroll} vs ${narrow.innerWidth})`);
      // ONE OWNER PER KIND means financial-maths also displays its authored
      // depreciation scatter below the plan's growth flow. Measuring only the
      // flow left the new plot's clipped `10,000` unguarded; measure both.
      if (concept === "financial-maths") {
        await p.waitFor(`return !!document.querySelector('[data-figure="scatter"] svg');`, "financial-maths depreciation scatter", 20000);
        const depreciation = await measureFigure("scatter");
        check(depreciation.box.w > 0 && depreciation.box.x >= -1 && depreciation.box.x + depreciation.box.w <= depreciation.innerWidth + 1,
          `financial-maths' depreciation plot fits a 320-px screen (${Math.round(depreciation.box?.w ?? 0)} px)`);
        const clipped = (depreciation.texts ?? []).filter((t) => t.x < -1 || t.x + t.w > depreciation.innerWidth + 1);
        check(clipped.length === 0, `financial-maths' depreciation labels are inside the screen at 320${clipped.length ? " — " + clipped.slice(0, 3).map((t) => `"${t.text}"`).join(", ") : ""}`);
        check(depreciation.overlaps.length === 0, `financial-maths' depreciation labels do not collide at 320${depreciation.overlaps.length ? " — " + depreciation.overlaps.slice(0, 3).join(", ") : ""}`);
      }
      moreDrawn += 1;
    }
    check(moreDrawn === MORE_FIGURED.length, `${moreDrawn}/${MORE_FIGURED.length} maths and science plan figures drew and passed the 320-px sweep`);

    // ── 3. The read stage teaches in an order ────────────────────────────────
    // ── 2b. A fraction is set ON the line, not under it ─────────────────────
    //
    // Reported as "some of these questions look broken", with a screenshot of
    // `Work out 4/5 ÷ 5/4`: the numerators sat on the text line, the
    // denominators hung below it and the ÷ floated above the bars. The cause was
    // arithmetic, not taste — an inline-flex box takes its baseline from its
    // FIRST flex item, so `vertical-align: -0.42em` put the NUMERATOR on the
    // baseline instead of nudging the bar: measured in a browser, the bar landed
    // 12.3px BELOW the baseline where the maths axis (half the x-height) is ~5px
    // above it. Asserted as a ratio of the font size so it holds at every size
    // the product sets maths in, and so a stray !important cannot slip it back.
    section("A fraction sits on the line's maths axis");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/maths/fraction-ops`);
    // A PROMPT THAT IS LAID OUT. `openFor` returns the first step that CONTAINS
    // a fraction, and the idea step carries one inside a collapsed block; the
    // fraction this section measures is the one on screen. So the steps are
    // walked until one shows a fraction with a box.
    await openFor(".qprompt .mfrac", "a fraction in a question");
    for (let n = 1; n <= 9; n++) {
      await goStep(n, "a fraction that is on screen");
      const laidOut = await p.evaluate(`return [...document.querySelectorAll("[data-lesson-step]:not([hidden]) .qprompt .mfrac")].some((el) => el.getBoundingClientRect().height > 0);`);
      if (laidOut) break;
    }
    await p.waitFor(`return !!document.querySelector(".qprompt .mfrac");`, "a fraction in a question", 30000);
    await sleep(400);
    const fracGeo = await p.evaluate(`
      // THE OPEN STEP'S PROMPT, AND ONE THAT IS ACTUALLY LAID OUT. Every step
      // stays in the DOM, and the worked example holds fractions inside its
      // hidden answer as well; the first match measured 0 px tall.
      const open = document.querySelector("[data-lesson-step]:not([hidden])");
      const all = [...(open || document).querySelectorAll(".qprompt .mfrac")]
        .filter((el) => el.getBoundingClientRect().height > 0);
      const f = all[0] || document.querySelector(".qprompt .mfrac");
      if (!f) return null;
      const holder = f.closest(".math") || f.parentElement;
      const probe = document.createElement("span");
      probe.style.cssText = "font-size:0;line-height:0;display:inline-block;width:0;height:0;";
      // IMMEDIATELY BEFORE the fraction, not appended to the holder: in a
      // paragraph of prose the holder's last position can be on the NEXT line,
      // and then the probe measures that line's baseline (it reported the bar
      // 2.18em "above" the axis when the fraction was mid-sentence).
      holder.insertBefore(probe, f);
      const baseline = probe.getBoundingClientRect().top;
      probe.remove();
      const bar = f.querySelector(".mfrac-d").getBoundingClientRect().top;
      const em = parseFloat(getComputedStyle(holder).fontSize);
      return { above: (baseline - bar) / em, em, height: f.getBoundingClientRect().height };
    `);
    check(!!fracGeo && fracGeo.above > 0.1 && fracGeo.above < 0.45,
      fracGeo
        ? `the fraction's bar sits ${fracGeo.above.toFixed(2)}em ABOVE the baseline — on the maths axis, not under the line (${fracGeo.em}px text, ${Math.round(fracGeo.height)}px tall)`
        : "no fraction in a prompt to measure");

    // ── 3. THE READ LIES OPEN IN NINE TEACHING STAGES, IN ITS OWN ORDER ─────
    //
    // HISTORY, so this is not mistaken for a weakened check. Until 2026-12-15
    // this section walked nine `LessonSteps` with Next. Commit 20bca49a ("…
    // make reading primary") deliberately made the read flat on every /learn
    // lesson: `flat={!authoredLesson || isAudioSubject(c.subject)}`, and
    // `isAudioSubject` is true for all five subjects, so the stepper no longer
    // renders on this route. The old walk then waited for a control the page is
    // designed not to have. The claim is unchanged — the same nine stages, in
    // the same order, on the screen without pressing Next — so it is measured
    // on the open page: every stage is laid out (not hidden), carries its own
    // words, and appears in teaching order from top to bottom.
    section("The read lies open in nine teaching stages, in its own order");
    await viewport(1280, 900);
    // `negatives` carries the authored lesson AND a plan, so the objective, the
    // picture, the worked example, the guided practice, the wrong moves and the
    // check are all on the page, each its own section.
    await goto(`${BASE}/learn/maths/negatives`);
    await p.waitFor(`return !!document.querySelector(".plan-objective");`, "the objective card", 30000);
    await p.waitFor(`return !!document.querySelector("#lesson-assessment");`, "the check at the foot of the read", 30000);

    const FLAT_STAGES = [
      [".plan-objective", "your objective (Start here)"],
      ["#lesson-prior", "what this builds on"],
      ["#lesson-representations", "the picture (See it)"],
      ["#lesson-idea", "the idea"],
      ['section[aria-label="Worked example"]', "the worked example"],
      ["#lesson-guided", "try it with me"],
      ["#lesson-misconceptions", "where it goes wrong"],
      ["#lesson-summary", "the recap"],
      ["#lesson-assessment", "your check"],
    ];
    const flat = await p.evaluate(`
      const stages = ${JSON.stringify(FLAT_STAGES)};
      const els = stages.map(([sel]) => document.querySelector(sel));
      const shown = (el) => {
        if (!el) return false;
        let n = el;
        while (n && n.nodeType === 1) {
          const cs = getComputedStyle(n);
          if (cs.display === "none" || cs.visibility === "hidden" || n.hidden) return false;
          n = n.parentElement;
        }
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      };
      return {
        stepped: document.querySelectorAll("[data-lesson-step]").length,
        bars: document.querySelectorAll(".lesson-step-bar").length,
        nextGates: [...document.querySelectorAll(".lesson-step-nav button")].filter((b) => /^Next:/.test((b.innerText || "").trim())).length,
        transcript: !!document.querySelector(".audio-transcript"),
        audio: !!document.querySelector(".audio-lesson, .quick-listen audio, .audio-card audio"),
        stages: stages.map(([sel, name], i) => ({
          sel, name,
          shown: shown(els[i]),
          words: els[i] ? (els[i].innerText || "").trim().split(/\\s+/).filter(Boolean).length : 0,
          top: els[i] ? Math.round(els[i].getBoundingClientRect().top + window.scrollY) : null,
        })),
      };
    `);
    check(flat.stepped === 0 && flat.bars === 0 && flat.nextGates === 0,
      `the read opens without a Next gate (${flat.stepped} hidden step wrappers, ${flat.bars} step bars, ${flat.nextGates} Next gates)`);
    check(flat.transcript && flat.audio,
      `the spoken frames and the audio player stay on the page as well as the reading (transcript ${flat.transcript ? "present" : "missing"}, audio ${flat.audio ? "present" : "missing"})`);
    const missingStages = flat.stages.filter((s) => !s.shown || s.words <= 10);
    check(missingStages.length === 0,
      `all nine stages are laid out and carry their own teaching (${flat.stages.map((s) => s.words).join(" / ")} words)${missingStages.length ? ` — missing or empty: ${missingStages.map((s) => s.sel).join(", ")}` : ""}`);
    const inOrder = flat.stages.every((s, i) => s.shown && s.words > 10 && (i === 0 || (s.top !== null && flat.stages[i - 1].top !== null && s.top > flat.stages[i - 1].top)));
    check(inOrder,
      `the nine stages appear in the lesson's teaching order, top to bottom (${flat.stages.map((s) => s.name).join(" → ")})`);

    // THE AUDIO'S END LINK TAKES THE OPEN READ TO THE CHECK. The link lives on
    // the LAST frame, so the player is advanced the way the page asks a learner
    // to before it is pressed.
    for (let i = 0; i < 40; i++) {
      const more = await p.evaluate(`const b = document.querySelector(".audio-lesson .audio-small-controls .audio-btn:last-child"); return !!b && !b.disabled;`);
      if (!more) break;
      await p.clickExpr(`document.querySelector(".audio-lesson .audio-small-controls .audio-btn:last-child")`, "the audio's next frame");
      await sleep(80);
    }
    const linkPresent = await p.evaluate(`return !!document.querySelector('a[href="#lesson-assessment"]');`);
    if (!linkPresent) {
      check(false, "the audio never offers an end-of-lesson link to the check");
    } else {
      await p.clickExpr(`document.querySelector('a[href="#lesson-assessment"]')`, "the audio's end link");
      await sleep(1000);
      const atCheck = await p.evaluate(`const c = document.querySelector("#lesson-assessment"); if (!c || c.closest("[hidden]")) return { shown: false, hash: location.hash, top: null, view: innerHeight, inView: false }; const r = c.getBoundingClientRect(); return { shown: true, hash: location.hash, top: Math.round(r.top), view: innerHeight, inView: r.bottom > 0 && r.top < innerHeight * 0.5 };`);
      check(atCheck.shown && atCheck.hash === "#lesson-assessment" && atCheck.inView,
        `the audio's end link takes the open read to the check (${atCheck.hash}, check top ${atCheck.top}px in a ${atCheck.view}px viewport)`);
    }
    const stageText = await readText();
    check(/Not yet checked by a subject teacher/.test(stageText),
      "and the page says the plan has not been subject-reviewed, on the screen rather than in a document");

    // ── 3b. THE PHONE'S CHROME MUST NOT EAT THE LESSON ──────────────────────
    // The native <details> menu is closed until More is pressed. Its author
    // `display:grid` rule outranked the browser's closed-details rule, leaving a
    // live 200×576px panel over the right side of the lesson. This measures the
    // rendered state, not the source rule: a closed menu has no hit area, and an
    // open one stays inside the phone.
    section("The phone's More menu does not cover the lesson");
    await viewport(390, 844);
    await goto(`${BASE}/learn/maths/fractions`);
    await p.waitFor(`return !!document.querySelector(".bottomnav .nav-overflow");`, "the phone navigation", 25000);
    const phoneNav = await p.evaluate(`
      const d = document.querySelector(".bottomnav .nav-overflow");
      const m = d?.querySelector(".nav-overflow-menu");
      const closedDisplay = m ? getComputedStyle(m).display : null;
      const closedHit = document.elementFromPoint(innerWidth - 8, 415);
      if (d) d.open = true;
      const r = m?.getBoundingClientRect();
      const openDisplay = m ? getComputedStyle(m).display : null;
      const inside = r ? r.left >= -1 && r.right <= innerWidth + 1 : false;
      if (d) d.open = false;
      return {
        closedDisplay,
        openDisplay,
        inside,
        hitMenu: !!closedHit?.closest?.(".nav-overflow-menu"),
      };
    `);
    check(phoneNav.closedDisplay === "none" && !phoneNav.hitMenu,
      `a closed More menu has no live panel over the lesson (${phoneNav.closedDisplay}, hit=${phoneNav.hitMenu})`);
    check(phoneNav.openDisplay === "grid" && phoneNav.inside,
      `an open More menu stays inside the 390px screen (${phoneNav.openDisplay}, inside=${phoneNav.inside})`);

    // The read stage is several thousand pixels tall on a phone. Pressing the
    // final door must show the practice at its top, not preserve the old scroll
    // offset and leave the learner staring at the bottom of a shorter screen.
    section("The phone's practice door starts at the top");
    await goto(`${BASE}/learn/maths/fractions`);
    // The door lives on the LAST step, because the teaching ends at the check.
    await goStep(9, "the practice door on a phone");
    await p.waitFor(`return !!${door};`, "the practice door on a phone", 25000);
    // INSTANT, because the stylesheet sets `scroll-behavior: smooth`: a smooth
    // scroll is still animating when the door is clicked, and the old animation
    // can survive the stage change and leave the assertion reading its offset.
    // The product assertion below is unchanged — this only removes a harness race.
    await p.evaluate(`window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }); return true;`);
    await sleep(80);
    const beforeDoor = await p.evaluate(`return window.scrollY;`);
    await p.clickExpr(door, "the practice door at the foot of the lesson");
    await p.waitFor(`return !!document.querySelector(".sess-step-row");`, "the practice view", 20000);
    await p.waitFor(`return window.scrollY < 10;`, "the practice view at the top", 10000);
    const afterDoor = await p.evaluate(`return window.scrollY;`);
    check(beforeDoor > 1000 && afterDoor < 10,
      `the door moves from the lesson's foot to the practice top (${beforeDoor} → ${afterDoor})`);

    // Section 4 reads the worked example on the page section 3 opened. Restore
    // that page and width: the phone check above deliberately changed both, and
    // a missing restoration would make the next section fail for a harness
    // reason rather than a product one.
    await viewport(1280, 900);
    await goto(`${BASE}/learn/maths/negatives`);
    await p.waitFor(`return !!document.querySelector(".plan-objective");`, "the negatives read stage again", 30000);

    // ── 4. The worked example, and the fade ─────────────────────────────────
    section("The worked example shows the method, and the fade withholds it");
    const WORKED = 'section[aria-label="Worked example"]';
    // The example is its own step (5); open it with the Next a learner presses.
    await openFor(WORKED, "the worked example");
    const worked = await p.evaluate(`return (document.querySelector('${WORKED}')?.innerText || "");`);
    check(!/Explanation/.test(worked), "a solved item is not already solved when the page opens, so there is something to try first");
    // The example is fetched from a profile-less route, so the button appears
    // once that fetch lands. Waiting for it is not politeness: a cold dev server
    // compiles the route on first use, and clicking before it exists reported
    // "nothing clickable for Show me how" — a harness race that reads as a
    // missing feature.
    const showMe = `[...document.querySelectorAll('${WORKED} button')].find(b => /Show me how/.test(b.textContent || ""))`;
    await p.waitFor(`return !!${showMe};`, "the worked example to load", 30000);
    await p.clickExpr(showMe, "Show me how");
    await p.waitFor(`return /this is the answer/.test(document.querySelector('${WORKED}')?.innerText || "");`, "the working and the marked answer", 20000);
    const revealed = await p.evaluate(`
      const s = document.querySelector('${WORKED}');
      return { note: (s.querySelector(".note")?.innerText || ""), prompt: (s.querySelector(".qprompt")?.innerText || ""), choices: s.querySelectorAll(".worked-choices li").length, marked: s.querySelectorAll(".worked-choices .worked-correct").length };
    `);
    check(revealed.note.length > 80, `pressing it shows a worked solution, not a bare answer (${revealed.note.replace(/\s+/g, " ").slice(0, 90)}…)`);
    check(revealed.choices === 4, `the item is a real four-option item from the bank (${revealed.choices})`);
    check(revealed.marked === 1, `and exactly one of them is marked correct (${revealed.marked})`);
    await shot("1280-worked");

    const firstPrompt = revealed.prompt.replace(/\s+/g, " ");
    await p.clickExpr(`[...document.querySelectorAll('${WORKED} button')].find(b => /Another one, harder/.test(b.textContent || ""))`, "Another one, harder");
    await p.waitFor(`return /Show me how/.test(document.querySelector('${WORKED}')?.innerText || "");`, "a fresh, unrevealed example", 20000);
    const second = await p.evaluate(`return (document.querySelector('${WORKED} .qprompt')?.innerText || "").replace(/\\s+/g, " ");`);
    check(second.length > 0 && second !== firstPrompt, `and the next example is a NEW item at rising depth (${second.slice(0, 80)}…)`);

    // THE FADE IS MEASURED, not read off the mode prop: the first step must be
    // SHORTER than the whole, and pressing on must complete it. A "guided" stage
    // that shows everything is a worked example wearing another heading.
    // The we-do is its own step (6) in both compositions, so it is opened first.
    if ((await openFor("#lesson-guided", "the guided practice")) === null) {
      await openFor('section[aria-label^="Let"]', "the plan's faded example");
    }
    const guided = await p.evaluate(`
      const authored = document.querySelector("#lesson-guided");
      const plan = [...document.querySelectorAll("section.card")].find((el) => (el.getAttribute("aria-label") || "").startsWith("Let"));
      const s = authored || plan;
      if (!s) return null;
      s.setAttribute("data-walk", "guided");
      return { label: s.getAttribute("aria-label"), kind: authored ? "authored" : "plan" };
    `);
    check(!!guided, `the guided "we do" stage is on the page ("${guided?.label ?? "null"}")`);
    const GUIDED = 'section[data-walk="guided"]';
    if (guided?.kind === "plan") {
      await p.waitFor(`return !!${buttonMatching('/Show the first step/')};`, "the faded example to load", 30000);
      await p.clickExpr(`[...document.querySelectorAll('${GUIDED} button')].find(b => /Show the first step/.test(b.textContent || ""))`, "Show the first step");
      await p.waitFor(`return /Finish it in your head first/.test(document.querySelector('${GUIDED}')?.innerText || "");`, "the invitation to finish it", 20000);
      const firstStep = await p.evaluate(`return (document.querySelector('${GUIDED} .note')?.innerText || "");`);
      check(firstStep.length > 0, `the first move is shown and the rest withheld ("${firstStep.replace(/\s+/g, " ").slice(0, 80)}…")`);
      await p.clickExpr(`[...document.querySelectorAll('${GUIDED} button')].find(b => /Show the rest/.test(b.textContent || ""))`, "Show the rest");
      await p.waitFor(`return ![...document.querySelectorAll('${GUIDED} button')].some(b => /Show the rest/.test(b.textContent || ""));`, "the rest to be revealed", 20000);
      const wholeGuided = await p.evaluate(`return (document.querySelector('${GUIDED} .note')?.innerText || "");`);
      check(wholeGuided.length > firstStep.length + 20,
        `the first step is genuinely a fraction of the method (${firstStep.length} → ${wholeGuided.length} characters)`);
    } else if (guided) {
      // AN AUTHORED "WE DO" IS DONE, NOT DISCLOSED. The first attempt must be a
      // real input: the answer is absent until the learner commits to something,
      // and the authored feedback arrives with it. This is the same stage the
      // plan fade provides, in the form the authored contract authored.
      const before = await p.evaluate(`
        return {
          inputs: document.querySelectorAll('${GUIDED} .attempt-first input').length,
          answers: document.querySelectorAll('${GUIDED} .attempt-first [role="status"]').length,
        };
      `);
      check(before.inputs >= 1 && before.answers === 0,
        `the authored guided practice asks for an attempt before showing its answer (${before.inputs} input(s), ${before.answers} answer(s) visible)`);
      await p.typeInto(`document.querySelector('${GUIDED} .attempt-first input')`, "0", "a guided-practice attempt");
      await p.waitFor(`return [...document.querySelectorAll('${GUIDED} .attempt-first button')].some(b => /Check my answer/.test(b.textContent || "") && !b.disabled);`, "the check button to enable", 15000);
      await p.clickExpr(`[...document.querySelectorAll('${GUIDED} .attempt-first button')].find(b => /Check my answer/.test(b.textContent || ""))`, "Check my answer");
      await p.waitFor(`return !!document.querySelector('${GUIDED} .attempt-first [role="status"]');`, "the authored answer and feedback", 15000);
      const firstAttempt = await p.evaluate(`
        return {
          text: (document.querySelector('${GUIDED} .attempt-first [role="status"]')?.innerText || "").replace(/\\s+/g, " "),
          feedback: document.querySelector('${GUIDED} .attempt-first [role="status"]')?.getAttribute("data-attempt-feedback") || null,
          answer: document.querySelector('${GUIDED} .attempt-first [data-attempt-answer]')?.textContent || "",
        };
      `);
      check(/The answer/.test(firstAttempt.text) && firstAttempt.text.length > 40,
        `typing an attempt reveals the answer with feedback for the slip ("${firstAttempt.text.slice(0, 90)}…")`);
      // A WRONG PROSE ATTEMPT IS NOT TOLD IT WAS RIGHT. The authored answer is
      // prose, so the component must not invent a verdict: it prints both
      // coaching paragraphs under conditional headings. This is the defect the
      // first version shipped, and it was invisible to a check that only asked
      // whether the status element existed.
      check(firstAttempt.feedback === "unknowable" && /If your answer matches/.test(firstAttempt.text) && /If it doesn't/.test(firstAttempt.text),
        `a prose guided answer shows conditional coaching, not a false right/wrong verdict (${firstAttempt.feedback})`);
      // THE SAME ITEM, ANSWERED WITH ITS OWN ANSWER. The comparison is allowed
      // to be sure here because the typed text is the authored text; only the
      // correct paragraph may paint, and the repair must disappear.
      await goto(`${BASE}/learn/maths/negatives`);
      await openFor("#lesson-guided", "the guided practice after reload");
      await p.waitFor(`return !!document.querySelector('#lesson-guided .attempt-first input');`, "the guided practice after reload", 30000);
      await p.typeInto("document.querySelector('#lesson-guided .attempt-first input')", firstAttempt.answer, "the authored guided answer");
      await p.clickExpr(`[...document.querySelectorAll('#lesson-guided .attempt-first button')].find(b => /Check my answer/.test(b.textContent || ""))`, "Check my answer, exactly");
      await p.waitFor(`return document.querySelector('#lesson-guided .attempt-first [role="status"]')?.getAttribute("data-attempt-feedback") === "match";`, "the exact-answer verdict", 15000);
      const exactAttempt = await p.evaluate(`
        return {
          text: (document.querySelector('#lesson-guided .attempt-first [role="status"]')?.innerText || "").replace(/\\s+/g, " "),
          feedback: document.querySelector('#lesson-guided .attempt-first [role="status"]')?.getAttribute("data-attempt-feedback") || null,
        };
      `);
      check(exactAttempt.feedback === "match" && /Ordering by position on the line/.test(exactAttempt.text) && !/Minus nine is furthest left/.test(exactAttempt.text),
        `the authored answer is compared, so a correct attempt shows only the correct coaching (${exactAttempt.feedback})`);

      // A UNIT OR A GUESS IS NOT THE PLAIN NUMBER. scatter-correlation p1
      // answers "5"; "5 marks per hour", "5%" and "I guessed 5" may contain
      // the right digit and are still not the answer. The component must show
      // conditional self-check, never the correct-only verdict.
      await goto(`${BASE}/learn/maths/scatter-correlation`);
      await openFor("#lesson-guided", "the scatter guided practice");
      await p.waitFor(`return !!document.querySelector('#lesson-guided .attempt-first input');`, "the scatter guided practice", 30000);
      await p.typeInto("document.querySelector('#lesson-guided .attempt-first input')", "5 marks per hour", "the gradient in words");
      await p.clickExpr(`[...document.querySelectorAll('#lesson-guided .attempt-first button')].find(b => /Check my answer/.test(b.textContent || ""))`, "Check the worded gradient");
      await p.waitFor(`return document.querySelector('#lesson-guided .attempt-first [role="status"]')?.getAttribute("data-attempt-feedback") === "unknowable";`, "the worded-number verdict", 15000);
      const worded = await p.evaluate(`return (document.querySelector('#lesson-guided .attempt-first [role="status"]')?.innerText || "").replace(/\\s+/g, " ");`);
      check(/If your answer matches/.test(worded) && /If it doesn't/.test(worded),
        `a unit-bearing number is conditional self-check, not a claimed match (${worded.slice(0, 100)}…)`);
      await goto(`${BASE}/learn/maths/scatter-correlation`);
      await openFor("#lesson-guided", "the scatter guided practice again");
      await p.waitFor(`return !!document.querySelector('#lesson-guided .attempt-first input');`, "the scatter guided practice again", 30000);
      await p.typeInto("document.querySelector('#lesson-guided .attempt-first input')", "5%", "the gradient with a percent sign");
      await p.clickExpr(`[...document.querySelectorAll('#lesson-guided .attempt-first button')].find(b => /Check my answer/.test(b.textContent || ""))`, "Check the percent answer");
      await p.waitFor(`return document.querySelector('#lesson-guided .attempt-first [role="status"]')?.getAttribute("data-attempt-feedback") === "unknowable";`, "the percent-number verdict", 15000);
      const percent = await p.evaluate(`return (document.querySelector('#lesson-guided .attempt-first [role="status"]')?.innerText || "").replace(/\\s+/g, " ");`);
      check(/If your answer matches/.test(percent) && /If it doesn't/.test(percent),
        `5% does not earn the plain number 5's correct-only verdict (${percent.slice(0, 100)}…)`);
    }

    // ── 5. A wrong answer that has something to say ─────────────────────────
    //
    // coordinates is the pilot concept whose distractors each carry an authored
    // note, so it is where "the feedback is about YOUR option" is observable. An
    // item allows one attempt, so each try opens a fresh practice rather than
    // guessing twice at the same question.
    section("A wrong answer gets the note for that option, and the repair");
    // THE MEASUREMENT THIS SECTION IS FOR: not every `coordinates` item carries a
    // slip. The concept has three branches and one of them — a distance from the
    // origin — is a Pythagoras item, so its distractors are staircase/d²/
    // subtraction and the *option note* is the whole teaching; tagging it
    // `axis-swap` would name a belief the item does not discriminate. So this
    // draws until a TAGGED item is answered wrong, and reports how many draws
    // that took: a repair that reaches one served item in ten is a card most
    // learners never see, and the count is the honest way to say so.
    let noted = null;   // a wrong answer that had a per-option note
    let draws = 0;
    const servedLog = [];
    for (let i = 0; i < 12 && !noted; i++) {
      let control;
      try {
        control = await openPractice("coordinates");
      } catch (e) {
        check(false, `a coordinates practice could not be opened: ${e.message.slice(0, 200)}`);
        break;
      }
      draws++;
      servedLog.push((await p.evaluate(`return (document.querySelector(".qprompt")?.innerText || "").replace(/\\s+/g, " ").slice(0, 46);`)) ?? "");
      // A typed item has no options to read a note off, but it still has to be
      // answered; 999 (and 999/997, or the point (999, 999)) is wrong for every
      // coordinates answer the bank makes, so the draw produces the wrong-answer
      // surface rather than a correct one that skips the feedback.
      await answerWrong(control, i);
      await p.waitFor(`return /Not yet|Correct/.test(document.querySelector(".feedback .verdict")?.textContent || "");`, "the verdict", 25000);
      const graded = await p.evaluate(`
        const f = document.querySelector(".feedback");
        return {
          verdict: (f?.querySelector(".verdict")?.textContent || "").trim(),
          note: (f?.querySelector("p.small")?.textContent || "").trim(),
          repair: !!f.querySelector(".repair"),
          repairTitle: (f.querySelector(".repair .eyebrow")?.textContent || "").trim(),
          pairs: f.querySelectorAll(".repair-pair").length,
        };
      `);
      if (!/Not yet/.test(graded.verdict)) continue;
      if (!noted && graded.note.length > 20) { noted = graded; await shot("1280-wrong-answer"); }
    }
    check(!!noted,
      `a wrong answer was marked and explained in ${draws} draw(s)${noted ? "" : `; served: ${servedLog.slice(0, 4).join(" / ")}`}`);
    if (noted) {
      check(noted.note.length > 20 && !/^Misconception/.test(noted.note),
        `and the feedback speaks about the option the learner chose ("${noted.note.slice(0, 100)}…")`);
    }

    // ── 5b. The LOOP, on an item a click cannot get right ───────────────────
    //
    // The section above measures the OPTION NOTE, and it deliberately stops
    // there. It cannot measure the repair loop: the walk clicks a rotating
    // option, so roughly a quarter of its answers are right, the record's
    // accuracy stays healthy, and the serve never decides this learner needs a
    // repair — measured, 12 draws of `coordinates` at a GCSE Higher aim produced
    // none. That is a fact about guessing, not about the product: the decision
    // asks for a RUN of failure, and a learner clicking at random has not shown
    // one.
    //
    // A numeric item cannot be guessed by clicking, and 999 is wrong for every
    // item this bank makes, so the same few answers produce a genuine run of
    // failure. `linear-equations` is where the pilot authors `bal-slip` ("the
    // same thing must come off both sides"), so the serve has something to
    // chase, and what is asserted is the promise the strategy note makes: a
    // learner who keeps slipping is shown THAT belief's repair, on the answer.
    section("A learner who keeps slipping gets that belief's repair");
    let slipDraws = 0;
    let slipRepair = null;
    let slipSource = "";
    for (let i = 0; i < 8 && !slipRepair; i++) {
      let control;
      try {
        control = await openPractice("linear-equations");
      } catch {
        break;
      }
      slipDraws++;
      await answerWrong(control, 0);
      await p.waitFor(`return /Not yet|Correct/.test(document.querySelector(".feedback .verdict")?.textContent || "");`, "the verdict", 25000);
      const graded = await p.evaluate(`
        const f = document.querySelector(".feedback");
        return {
          verdict: (f?.querySelector(".verdict")?.textContent || "").trim(),
          repair: !!f.querySelector(".repair"),
          repairTitle: (f.querySelector(".repair .eyebrow")?.textContent || "").trim(),
          pairs: f.querySelectorAll(".repair-pair").length,
          source: (document.querySelector(".qprompt")?.innerText || "").replace(/\\s+/g, " ").slice(0, 60),
        };`);
      if (!/Not yet/.test(graded.verdict)) continue;
      if (graded.repair && graded.pairs > 0) { slipRepair = graded; slipSource = graded.source; }
    }
    check(!!slipRepair,
      slipRepair
        ? `a run of wrong answers is met with the authored repair, after ${slipDraws} draw(s) (${slipRepair.pairs} contrast pair(s), "${slipRepair.repairTitle}")`
        : `no repair card in ${slipDraws} failed draws — the serve never chased the slip`);

    // ── 5b. A NEW QUESTION MEETS AN EMPTY ANSWER BOX ────────────────────────
    //
    // Reported from the product: "in the practice part of each topic, the question
    // field doesn't clear after every input". It did not — the box is rendered at
    // the same place for every question, so React kept the instance and its
    // `value`, and the next item arrived with the previous answer still typed in
    // it, one press of Check from being marked as an attempt the learner never
    // made. Fixed in components/numeric-answer.tsx (a `questionId` prop and a
    // reset guarded by a ref), and this is the assertion that keeps it fixed —
    // `typeInto` CLEARS the field before typing, so every other section in this
    // walk would pass whether or not the bug existed.
    section("A new question starts with an empty answer box");
    await viewport(1280, 900);
    // WALK THE PRACTICE UNTIL THE SAME KIND OF QUESTION ARRIVES TWICE.
    //
    // The defect is a numeric box that survives the swap to the next numeric
    // item, so the measurement needs numeric → numeric. Reading "the first draw
    // was a choice" as a failure and re-serving instead is how this section
    // first went red for a reason that had nothing to do with the bug: a fresh
    // practice on `fraction-ops` opens on a choice draw, and every re-open
    // opened the same one again. Both response kinds are therefore answered and
    // advanced through, and the assertion is on the transition.
    const advance = `[...document.querySelectorAll("button")].find(b => !b.closest(".lesson-step-nav") && /^(Next|Retry|Continue|Finish)/i.test((b.textContent || "").trim()))`;
    const servedKinds = [];
    let boxCheck = null;
    // THREE DRAWS PER PRACTICE SESSION, then start again. The session has its own
    // arc (read → practise → prove → transfer), and walking past the practice
    // phase lands on a result panel with no question on it — which is what the
    // first version of this loop did, timing out on "the question after a choice
    // answer" and blaming the serve.
    // `linear-equations` asks for a NUMBER on nearly every draw (a numeric
    // answer with three-decimal tolerance), while `fraction-ops` opens on a
    // choice family — and the arc of a session (read → practise → prove →
    // transfer) means the test needs the numeric → numeric transition EARLY,
    // before the practice phase closes. So the concept is chosen for the
    // response kind it serves, and the walk only ever takes one step forward.
    for (const concept of ["linear-equations", "indices-intro", "fraction-ops"]) {
      if (boxCheck) break;
      await openPractice(concept);
      let typedThisSession = false;
      for (let step = 0; step < 1 && !boxCheck; step++) {
        const kind = await p.evaluate(`return document.querySelector(".numeric-input") ? "numeric" : document.querySelector(".choices") ? "choice" : "none";`);
        servedKinds.push(kind);
        if (kind === "none") break;
        if (kind === "numeric") {
          if (typedThisSession) {
            const held = await p.evaluate(`return document.querySelector(".numeric-input")?.value ?? null;`);
            // A box still holding the previous item's answer IS the defect.
            boxCheck = { kind: "numeric", value: held ?? "", keptWhileGraded: "carried over a NEW question" };
            break;
          }
          await p.typeInto(`document.querySelector(".numeric-input")`, "0.12345", "the answer box");
          // Submit through the FORM: in this viewport the tutor panel overlaps the
          // Check button's coordinates, and a click that lands on the panel does
          // nothing at all (a probe run wasted on exactly that).
          await p.evaluate(`const f = document.querySelector("form.numeric-answer"); if (f?.requestSubmit) f.requestSubmit(); return true;`);
          await p.waitFor(`return !!${advance};`, "the grade on the numeric item", 25000);
          // THE RETRY IS ONE EDIT AWAY: the graded item keeps what was typed while
          // its feedback is read. Without this the empty next box would prove
          // nothing (a box that cleared on every keystroke would also be empty).
          const kept = await p.evaluate(`return document.querySelector(".numeric-input")?.value ?? null;`);
          typedThisSession = true;
          await p.clickExpr(advance, "the advance button after a wrong numeric answer");
          // WAIT FOR THE GRADE TO LEAVE THE SCREEN, not merely for a box to
          // exist. The old box exists throughout the fetch, so reading the value
          // as soon as one is present measures the frame BEFORE the swap — and
          // in the planted-failure run that frame is indistinguishable from the
          // defect (both show the typed answer). The graded panel is what the
          // page removes when the next item arrives.
          await p.waitFor(`return !document.querySelector(".feedback");`, "the next question to replace the graded one", 25000);
          await sleep(150);
          const next = await p.evaluate(`
            const box = document.querySelector(".numeric-input");
            return box ? { kind: "numeric", value: box.value } : { kind: "choice", value: null };`);
          servedKinds.push(next.kind);
          if (next.kind === "numeric") boxCheck = { kind: "numeric", value: next.value, keptWhileGraded: kept };
          break;
        }
        await p.clickExpr(`document.querySelector(".choices button")`, "an option on the choice draw");
        await p.waitFor(`return !!${advance};`, "the grade on the choice draw", 25000);
        await p.clickExpr(advance, "the advance button after a choice answer");
        await p.waitFor(`return !document.querySelector(".feedback");`, "the question after a choice answer", 25000);
        await sleep(150);
      }
    }
    check(!!boxCheck && boxCheck.kind === "numeric",
      boxCheck
        ? "a numeric item follows a numeric item, which is the transition the defect lived in"
        : `no numeric draw in ${servedKinds.length} step(s), so the reset could not be measured (served: ${servedKinds.join(", ") || "none"})`);
    check(!!boxCheck && boxCheck.kind === "numeric",
      boxCheck
        ? "a numeric draw was served, which is the only kind that can show a stale value"
        : `no numeric draw in 4 serves, so the reset could not be measured (served: ${boxServes.join(", ") || "none"}; errors: ${boxErrors.join(" | ") || "none"})`);
    check(!!boxCheck && boxCheck.value === "",
      boxCheck
        ? `and the next question's box is EMPTY ("${boxCheck.value}"), while the graded one kept what was typed ("${boxCheck.keptWhileGraded}")`
        : "the next question's box was never reached");
    check(!!boxCheck && boxCheck.keptWhileGraded === "0.12345",
      "a retry is one edit away: the value stays visible while the feedback is read, and only a NEW question clears it");

    // ── 6. The lesson opens where this learner now is ───────────────────────
    section("The read stage opens with the slip the practice just made");
    // The concept the repair came from, not a fixed one: the slip is in that
    // concept's record, and asking any other lesson for it would be a different
    // question. `linear-equations` by default, because the loop above is what
    // produces a live slip deterministically.
    const slipConcept = slipRepair ? "linear-equations" : "coordinates";
    await goto(`${BASE}/learn/maths/${slipConcept}`);
    await p.waitFor(`return !!document.querySelector("h1");`, `the ${slipConcept} lesson`, 30000);
    // The slip card sits above the explanation, on the idea step (4).
    await openFor('section[aria-label="Start with the slip from last time"]', "the slip card");
    await sleep(700);
    const slip = await p.evaluate(`
      const s = document.querySelector('section[aria-label="Start with the slip from last time"]');
      if (!s) return null;
      const t = (s.innerText || "");
      return { text: t, pairs: s.querySelectorAll(".repair-pair").length, progress: (t.match(/Clean answers in a row:\\s*\\d+ of \\d+/) || [null])[0] };
    `);
    check(!!slip, "the concept page carries a section for the learner's live slip");
    if (slip) {
      check(slip.pairs > 0, `and it is the authored contrast pair, not a one-line warning (${slip.pairs})`);
      check(!!slip.progress, `the count towards retirement is printed from the model (${slip.progress})`);
      check(/This part disappears once you answer three in a row correctly/.test(slip.text),
        "and the section says what closes it, so the loop is visible rather than mysterious");
      check(/Not yet checked by a subject teacher/.test(slip.text), "the repair's review state is declared beside it");
    }
    await viewport(320, 640);
    await sleep(400);
    const slipNarrow = await p.evaluate(`return { scroll: document.documentElement.scrollWidth, inner: window.innerWidth, pairs: document.querySelectorAll(".repair-pair").length };`);
    if (slipNarrow.scroll > slipNarrow.inner + 1) {
      const guilty = await offenders();
      check(false, `the slip card does not push a 320-px page sideways (${slipNarrow.scroll} vs ${slipNarrow.inner}) — ${guilty.join(" · ") || "no element of main is wider, so the overflow is in the shell"}`);
    } else {
      check(true, `the slip card does not push a 320-px page sideways (${slipNarrow.scroll} vs ${slipNarrow.inner})`);
    }
    await shot("320-slip-lesson");

    // ── 7. Spanish, through the picker, on the rendered page ─────────────────
    //
    // The dictionary lookup was asserted in the suite. What was never asserted is
    // the PAGE: that the language a learner selected reaches the paragraph under a
    // misconception name. Switching through the topbar's real control is what a
    // learner does; the assertion is on the text that ends up on screen.
    section("The coaching paragraph a Spanish learner reads is Spanish");
    await viewport(1280, 900);
    await setTeachingLanguage("es");
    await goto(`${BASE}/learn/maths/coordinates`);
    await p.waitFor(`return !!document.querySelector(".lang-compact");`, "the interface language picker in the topbar", 25000);
    await p.pick('document.querySelector(".lang-compact")', "es", "interface language", 'document.documentElement.lang === "es"');
    await p.waitFor(`return document.documentElement.lang === "es";`, "the interface to switch to Spanish", 20000);
    check(true, "the topbar picker switches the interface language");
    await goto(`${BASE}/learn/maths/coordinates`);
    await p.waitFor(`return !!document.querySelector("h1");`, "the coordinates lesson in Spanish", 30000);
    await sleep(700);
    const es = await p.evaluate(`return { lang: document.documentElement.lang, text: (document.body.textContent || "") };`);
    check(es.lang === "es", `the document is in Spanish (${es.lang})`);
    check(/ANCHO/.test(es.text), "the coaching paragraph under the misconception is Spanish, not the English one");
    check(!/the first number is always how far ACROSS/.test(es.text), "and no English coaching paragraph sits under a Spanish heading");
    const note = await p.evaluate(`return (document.querySelector(".lang-note")?.textContent || "").trim();`);
    check(note.length > 20, `the lesson states in Spanish what is translated and what is not ("${note.slice(0, 80)}…")`);
    check(!/Concept names, blurbs and misconception names render natively/.test(note), "and that sentence is not the English one");
    const unreviewed = await p.evaluate(`return (document.body.textContent || "").includes("Aún no revisado");`);
    check(unreviewed, "the review state is translated with the rest of the interface");

    await viewport(320, 640);
    await sleep(400);
    const esNarrow = await p.evaluate(`return { scroll: document.documentElement.scrollWidth, inner: window.innerWidth };`);
    check(esNarrow.scroll <= esNarrow.inner + 1, `and the Spanish lesson does not scroll sideways at 320 (${esNarrow.scroll} vs ${esNarrow.inner})`);
    await shot("320-spanish-lesson");

    // ── 7b. German too, because one language is not a localisation path ──────
    //
    // Spanish proved the picker reaches the paragraph. It does not prove the
    // PARAGRAPHS exist: the translated coaching is authored per language, and a
    // language whose coaching was never written falls back to the NAME alone
    // (lib/content-i18n#mcCoaching). German is one of the four that have them, so
    // it is the second case that must actually paint — and the interface being
    // German while the paragraph stays English is the exact defect this pair of
    // checks exists to catch.
    section("The coaching paragraph a German learner reads is German");
    await viewport(1280, 900);
    // Put the interface back to English before finding the label "Teaching":
    // /access is rendered in the interface language, and the walk should name the
    // control it means rather than depend on the previous section's language.
    await p.pick('document.querySelector(".lang-compact")', "en", "interface language", 'document.documentElement.lang === "en"');
    await setTeachingLanguage("de");
    await goto(`${BASE}/learn/maths/coordinates`);
    await p.waitFor(`return !!document.querySelector(".lang-compact");`, "the interface language picker in the topbar", 25000);
    await p.pick('document.querySelector(".lang-compact")', "de", "interface language", 'document.documentElement.lang === "de"');
    await p.waitFor(`return document.documentElement.lang === "de";`, "the interface to switch to German", 20000);
    check(true, "the same picker switches to German, not only to Spanish");
    await goto(`${BASE}/learn/maths/coordinates`);
    await p.waitFor(`return !!document.querySelector("h1");`, "the coordinates lesson in German", 30000);
    await sleep(700);
    const de = await p.evaluate(`return { lang: document.documentElement.lang, text: (document.body.textContent || "") };`);
    check(de.lang === "de", `the document is in German (${de.lang})`);
    check(/RECHTS \(x\)/.test(de.text) || /erste Zahl ist immer der Weg/.test(de.text),
      "the coaching paragraph under the misconception is German");
    check(!/the first number is always how far ACROSS/.test(de.text), "with no English coaching paragraph under a German heading");
    check(/Konzeptnamen/.test(de.text), "and the page says, in German, which half of the teaching is translated");
    const deUnreviewed = await p.evaluate(`return (document.body.textContent || "").includes("Fachlehrkraft");`);
    check(deUnreviewed, "the review state is German too — the honesty line is translated with the rest");

    // ── 7b-ii. A LESSON THAT IS ACTUALLY TRANSLATED, in a browser ───────────
    //
    // The sections above prove that a translated INTERFACE reaches the page. They
    // do not prove the other half: that a lesson whose plan has been translated
    // is TAUGHT in that language and says so. `fractions` is the one concept with
    // a complete French plan (lib/lesson-plans-intl.ts), and this drives the same
    // picker a learner uses — so the mechanism is measured where it is read, not
    // only where it is stored. The English intuition's opening is asserted ABSENT
    // for the same reason the Spanish section asserts its paragraph is absent:
    // a French heading over an English paragraph is the exact failure the
    // all-or-nothing merge exists to prevent.
    section("A French learner is taught in French, and told what is not");
    await viewport(1280, 900);
    // The French plan is only reachable when French is the TEACHING language;
    // set it on the screen that owns that choice, then switch the interface so
    // the same page also proves the translated interface and plan meet.
    await p.pick('document.querySelector(".lang-compact")', "en", "interface language", 'document.documentElement.lang === "en"');
    await setTeachingLanguage("fr");
    await goto(`${BASE}/learn/maths/fractions`);
    await p.waitFor(`return !!document.querySelector(".lang-compact");`, "the picker for the translated lesson", 25000);
    await p.pick('document.querySelector(".lang-compact")', "fr", "interface language", 'document.documentElement.lang === "fr"');
    await goto(`${BASE}/learn/maths/fractions`);
    await p.waitFor(`return !!document.querySelector(".lang-compact");`, "the fractions lesson in French", 30000);
    await sleep(900);
    const fr = await p.evaluate(`return { lang: document.documentElement.lang, text: (document.body.textContent || "") };`);
    check(fr.lang === "fr", `the document is in French (${fr.lang})`);
    check(/Lire une fraction comme un nombre/.test(fr.text),
      "the objective is taught in French, not merely headed in it");
    check(/Le nombre du bas est une TAILLE/.test(fr.text),
      "and the idea paragraphs are French — the body of the lesson, not just its title");
    check(!/The bottom number is a SIZE, not a quantity/.test(fr.text),
      "with no English idea paragraph left under the French heading");
    check(/Une fraction compte des morceaux/.test(fr.text) && /Deux tablettes de chocolat identiques/.test(fr.text),
      "the intuition is French too, so the lesson does not switch language part-way");
    const frNote = await p.evaluate(`return (document.querySelector(".lang-note")?.textContent || "").trim();`);
    check(/Cette leçon est dans votre langue/.test(frNote),
      `and the page states the third true thing: the lesson is theirs, the practice is not ("${frNote.slice(0, 70)}…")`);
    check(/questions d'entraînement/.test(frNote) && !/English-authored/.test(frNote),
      "naming what stays English instead of claiming the whole product is translated");

    // Put the interface back, so a later walk in the same browser profile is not
    // surprised by Spanish — and because leaving a learner's app in a language
    // they did not choose is exactly the state this section is about.
    await viewport(1280, 900);
    await goto(`${BASE}/`);
    await p.waitFor(`return !!document.querySelector(".lang-compact");`, "the picker again", 25000);
    await p.pick('document.querySelector(".lang-compact")', "en", "interface language", 'document.documentElement.lang === "en"');
    check(await p.evaluate(`return document.documentElement.lang;`) === "en", "and the interface can be put back");

    // ── 7c. The drawing a question depends on is also described in words ────
    //
    // The SVG is aria-hidden, and the claim that made that safe ("the stem says
    // everything the picture says") was FALSE for one family: `scatter-
    // correlation` plots the data, so its points appear in no prompt. The caption
    // is the fix, and this is the app's page — the twin's caption is measured by
    // `npm run verify:live`, and one build proving it is not the other build
    // doing it.
    section("A question's diagram is stated in words as well as drawn");
    await viewport(1280, 900);
    // `coordinates` is the concept that DRAWS on most serves (its plots appear on
    // ~26 of 40 draws at a Higher aim); `pythagoras` was tried first and the loop
    // broke on the first draw without a drawing, reporting "no captioned figure in
    // 4 draws" as though the feature were missing. The prompt of every draw is
    // printed on failure for the same reason the contrast-pair section prints
    // its served prompts: a harness that says "none" without saying WHAT it saw
    // costs a whole run to get past.
    let figureCap = null;
    const servedPrompts = [];
    for (let i = 0; i < 6 && !figureCap; i++) {
      try {
        await openPractice("coordinates");
      } catch (e) {
        // An empty `served` list used to mean "the helper threw and nobody said
        // why". The reason is now part of the measurement. One failed open does
        // not end the loop: the page may answer on the next serve, and the check
        // still fails if six serves produce no captioned figure.
        servedPrompts.push(`OPEN_FAILED: ${String(e?.message ?? e).slice(0, 160)}`);
        if (servedPrompts.length < 6) { await sleep(1000); continue; }
        break;
      }
      servedPrompts.push((await p.evaluate(`return (document.querySelector(".qprompt, .q")?.innerText || "").replace(/\\s+/g, " ").slice(0, 70);`)) || "");
      figureCap = await p.evaluate(`
        const f = document.querySelector(".qfigure");
        if (!f) return null;
        const cap = f.querySelector("figcaption.qfigure-cap");
        return {
          kind: f.getAttribute("data-figure"),
          caption: (cap?.textContent || "").trim(),
          hidden: f.querySelector("svg")?.getAttribute("aria-hidden") === "true",
          labels: [...f.querySelectorAll("svg text")].map((t) => (t.textContent || "").trim()),
          size: cap ? parseFloat(getComputedStyle(cap).fontSize) : 0,
        };`);
    }
    check(!!figureCap && figureCap.caption.length > 20,
      figureCap
        ? `the drawing carries a caption a screen reader can read ("${figureCap.caption.slice(0, 64)}…")`
        : `no captioned figure appeared in ${servedPrompts.length} serve(s) — served: ${servedPrompts.join(" | ") || "nothing"}`);
    check(!!figureCap && figureCap.hidden && figureCap.labels.length >= 3,
      "while the SVG stays aria-hidden, because the words are the accessible reading of it");
    // THE READING ORDER, which is the part a sighted reader never has to find
    // out and a screen-reader one always does: the description must arrive BEFORE
    // the options, or a learner is asked to pick an answer to a picture that has
    // not been described yet. (Whether the caption's numbers ARE the drawn ones
    // is asserted in `npm run verify`, where the spec is in scope and the check
    // can compare the sentence against the points themselves.)
    // The control can be four options OR a numeric box — both are answers, so
    // the claim is that the description arrives before EITHER. Reading only
    // `.choices` returned null on a numeric draw and reported a reading-order
    // defect that was not there.
    const capBefore = await p.evaluate(`
      const cap = document.querySelector(".qfigure figcaption.qfigure-cap");
      const answer = document.querySelector(".choices") || document.querySelector("form.numeric-answer");
      if (!cap || !answer) return { ok: null, which: answer ? "caption" : "answer control" };
      return { ok: !!(cap.compareDocumentPosition(answer) & Node.DOCUMENT_POSITION_FOLLOWING), which: answer.className };`);
    check(capBefore?.ok === true,
      capBefore?.ok === true
        ? "and it is read before the answer control, so the picture is described before it is asked about"
        : `the caption was not read before the answer control (missing: ${capBefore?.which})`);

    // ── 8. Every authored lesson, including the planned ones ────────────────
    //
    // The batch above is authored teaching; the FIGURED loop measures a plan's
    // drawing but does not open every authored lesson's sections. Until this
    // section existed the only evidence those lessons rendered was that
    // `auditLesson` returned no problems: a claim about a module, never about a
    // page. What a module check cannot see is exactly what went wrong here
    // before (a section whose CSS matched nothing, a card that never paints), so
    // every authored lesson is opened and its sections are COUNTED.
    section("Every authored lesson teaches on the page");
    // THE LESSON LANGUAGE, NOT JUST THE BUTTONS.
    //
    // Section 7 deliberately leaves the learner being TAUGHT in Spanish (the
    // interface was put back to English afterwards, and those are separate
    // settings). `authoredLessonFor(id, "es")` answers null for every lesson
    // without a complete translation — so the lessons this section exists to
    // measure rendered the PLAN instead, and the one lesson that does have a
    // Spanish translation (`place-value`) appeared on its own. That is what the
    // first run of this section found: 1 of 6. Reset through the same /access
    // control a learner uses, exactly as section 7 set it.
    // PUT THE INTERFACE BACK INTO ENGLISH FIRST, through the page that OWNS the
    // setting. Section 7c switches the topbar picker back to English, but that
    // does not survive a navigation: /access re-reads the stored profile and came
    // up in French (`Adapte OpenMind à toi`), so the control below was labelled
    // "Langue d'enseignement" and an English-label search timed out — measured, not
    // assumed. The interface select is the first one on the page, and it re-renders
    // in place, so the English label exists by the time Save is pressed.
    await goto(`${BASE}/access`);
    await p.waitFor(`return !!document.querySelector("select");`, "the interface-language control", 30000);
    await p.pick(`document.querySelector("select")`, "en", "interface language", `document.documentElement.lang === "en"`);
    await p.clickExpr(buttonMatching("/^(Save|Guardar|Enregistrer|Speichern|Guardar|Opslaan)$/"), "Save access settings");
    await sleep(400);
    await setTeachingLanguage("en");
    await viewport(1280, 900);
    /** THE AUTHORED LESSON, COLLECTED STEP BY STEP.
     *
     * The authored teaching is no longer one block on one page: prior knowledge
     * is step 2, the representation blocks step 3, the guided practice 6, the
     * corrections 7, transfer and retrieval 8 and the check 9. Counting only the
     * authored block that happened to be laid out counted whichever step was
     * open and called the rest missing. So this opens every step with the Next a
     * learner presses, records that the authored block on it PAINTS, and adds up
     * the sections it carries. The numbers the assertions read are the same
     * numbers, measured on the step that carries them.
     *
     * A concept with no authored lesson renders the read flat, and the whole
     * page is the scope.
     */
    const collectAuthored = async (concept) => {
      const total = {
        contract: null, objectives: 0, misconceptions: 0, guided: 0, blocks: 0,
        paragraphs: 0, transferWords: 0, retrievalWords: 0, about: "", version: null,
        saysStatus: false, bar: null, scatter: null, painted: 0, authored: 0,
      };
      const steps = await p.evaluate(`return document.querySelectorAll("[data-lesson-step]").length;`);
      for (let n = 1; n <= (steps || 1); n++) {
        if (steps) await goStep(n, `${concept} step ${n}`);
        const part = await p.evaluate(`
          const scope = ${steps ? 'document.querySelector("[data-lesson-step]:not([hidden])")' : "document.body"};
          if (!scope) return null;
          const root = scope.classList.contains("authored-lesson") ? scope : scope.querySelector(".authored-lesson");
          const painted = root ? root.getClientRects().length > 0 : false;
          const sec = (label) => root ? root.querySelector('section[aria-label="' + label + '"]') : null;
          const kids = (label) => { const s = sec(label); return s ? s.querySelectorAll(":scope > div").length : 0; };
          const text = (label) => { const s = sec(label); return s ? String(s.textContent || "").replace(/ +/g, " ").trim() : ""; };
          const about = text("About this lesson");
          const planObjectives = document.querySelectorAll(".plan-objective li").length;
          return {
            hasAuthored: !!root,
            painted,
            contract: root ? root.getAttribute("data-contract") : null,
            objectives: planObjectives || (sec("Lesson objectives") ? sec("Lesson objectives").querySelectorAll("li").length : 0),
            misconceptions: kids("Common misconceptions"),
            guided: kids("Guided practice"),
            blocks: root ? root.querySelectorAll("figure.authored-block").length : 0,
            paragraphs: root ? root.querySelectorAll(".lesson-text").length : 0,
            transferWords: text("Transfer challenge").split(" ").filter(Boolean).length,
            retrievalWords: text("Retrieval and revision").split(" ").filter(Boolean).length,
            about,
            version: /Version ([0-9.]+)/.exec(about)?.[1] ?? null,
            saysStatus: /status: [a-z]/i.test(about) || /status: [a-z]/i.test(text("Lesson summary") + about),
            bar: (() => {
              const fig = root ? root.querySelector('[data-figure="bar"]') : null;
              if (!fig) return null;
              const whole = fig.querySelector('[data-bar="whole"]');
              return {
                whole: whole ? whole.getBoundingClientRect().width : 0,
                parts: [...fig.querySelectorAll("[data-bar-part]")].map((el) => ({
                  width: el.getBoundingClientRect().width,
                  units: Number(el.getAttribute("data-units")),
                  shade: el.getAttribute("data-shade") === "true",
                })),
                text: String(fig.textContent || "").trim(),
              };
            })(),
            scatter: (() => {
              const fig = root ? root.querySelector('[data-figure="scatter"]') : null;
              if (!fig) return null;
              const svg = fig.querySelector("svg");
              const line = fig.querySelector("[data-scatter-line]");
              return {
                points: [...fig.querySelectorAll("[data-scatter-point]")].map((el) => ({
                  x: Number(el.getAttribute("data-x")),
                  y: Number(el.getAttribute("data-y")),
                  cx: el.getBoundingClientRect().x,
                  cy: el.getBoundingClientRect().y,
                })),
                line: line ? {
                  x1: Number(line.getAttribute("x1")),
                  y1: Number(line.getAttribute("y1")),
                  x2: Number(line.getAttribute("x2")),
                  y2: Number(line.getAttribute("y2")),
                  dash: line.getAttribute("stroke-dasharray"),
                } : null,
                labels: [...fig.querySelectorAll("svg text")].map((el) => (el.textContent || "").trim()),
                caption: (fig.querySelector(".authored-figure-cap")?.textContent || "").trim(),
                ariaHidden: svg ? svg.getAttribute("aria-hidden") : null,
                width: svg ? svg.getBoundingClientRect().width : 0,
              };
            })(),
          };`);
        if (!part) continue;
        if (part.hasAuthored) {
          total.authored += 1;
          if (part.painted) total.painted += 1;
        }
        total.contract = total.contract || part.contract;
        total.objectives = Math.max(total.objectives, part.objectives);
        total.misconceptions += part.misconceptions;
        total.guided += part.guided;
        total.blocks += part.blocks;
        total.paragraphs += part.paragraphs;
        total.transferWords = Math.max(total.transferWords, part.transferWords);
        total.retrievalWords = Math.max(total.retrievalWords, part.retrievalWords);
        if (part.about) total.about = part.about;
        if (part.version) total.version = part.version;
        total.saysStatus = total.saysStatus || part.saysStatus;
        if (part.bar) total.bar = part.bar;
        if (part.scatter) total.scatter = part.scatter;
      }
      return total;
    };

    const authoredSeen = [];
    for (const { concept, subject } of AUTHORED_CONTRACT) {
      await viewport(1280, 900);
      await goto(`${BASE}/learn/${subject}/${concept}`);
      let seen = null;
      // THE REASON AN EVALUATION FAILED IS PART OF THE MEASUREMENT. A bare
      // `catch {}` reported "NO authored lesson rendered" for a page that was
      // rendering perfectly, and sent this run chasing the product instead of the
      // harness twice. Whatever throws is printed on the assertion.
      let evalErr = "";
      try {
        seen = await collectAuthored(concept);
      } catch (e) { evalErr = String(e?.message ?? e); }
      authoredSeen.push({ concept, subject, seen, evalErr });
      check(seen?.contract === "openmind.lesson/1.0",
        seen ? `${concept}: the authored lesson renders with its contract (${seen.contract})` : `${concept}: NO authored lesson rendered on the page`);
      // EVERY STEP THAT CARRIES AUTHORED TEACHING PAINTS. This is the claim the
      // flat page could make in one measurement and the stepped page has to make
      // per step: the block exists in the DOM AND is laid out when its step is
      // open, which is the difference between a lesson and markup nobody sees.
      check(!!seen && seen.authored > 0 && seen.painted === seen.authored,
        seen ? `${concept}: all ${seen.authored} steps that carry authored teaching paint when opened (${seen.painted}/${seen.authored})` : `${concept}: no step carried authored teaching`);
      check(!!seen && seen.objectives >= 3 && seen.misconceptions >= 2 && seen.guided >= 3,
        seen ? `${concept}: ${seen.objectives} objectives, ${seen.misconceptions} misconceptions, ${seen.guided} guided items across the steps` : `${concept}: sections could not be counted`);
      if (concept === "scatter-correlation") {
        const drawn = seen?.scatter;
        check(!!drawn && drawn.points.length === 7,
          `scatter-correlation: all seven paired observations are drawn as points (${drawn?.points.length ?? 0})`);
        check(!!drawn && drawn.points.every((point, index) => point.x === index + 1),
          "scatter-correlation: the plotted x-values are the observed hours 1 to 7");
        check(!!drawn && JSON.stringify(drawn.points.map((point) => point.y)) === JSON.stringify([52, 58, 61, 68, 72, 79, 83]),
          "scatter-correlation: the plotted y-values are the seven scores the lesson states");
        check(!!drawn && drawn.points.every((point, index, all) => index === 0 || point.cx > all[index - 1].cx),
          "scatter-correlation: the points run left to right as hours increase");
        check(!!drawn && !!drawn.line && drawn.line.x2 > drawn.line.x1 && drawn.line.y2 < drawn.line.y1 && drawn.line.dash === "6 4",
          "scatter-correlation: the fitted line is drawn as a rising dashed line, not described only in prose");
        check(!!drawn && ["0", "1", "2", "3", "4", "5", "6", "7", "8"].every((label) => drawn.labels.includes(label)) &&
          ["40", "50", "60", "70", "80", "90"].every((label) => drawn.labels.includes(label)),
          "scatter-correlation: both axes carry their tick labels on the drawing");
        check(!!drawn && drawn.labels.includes("Hours studied") && drawn.labels.includes("Test score"),
          "scatter-correlation: both axes are named, so the cloud is not an unlabelled shape");
        check(!!drawn && /strong and positive/i.test(drawn.caption) && /5x \+ 48/.test(drawn.caption),
          "scatter-correlation: the accessible caption names the direction, strength and fitted line");
        check(!!drawn && drawn.ariaHidden === "true" && drawn.width > 0,
          `scatter-correlation: the drawing is a silent, painted SVG (${Math.round(drawn?.width ?? 0)} px wide)`);
      }
      if (concept === "ratio") {
        const bar = seen?.bar;
        const widths = Array.isArray(bar?.parts) ? bar.parts.reduce((sum, part) => sum + part.width, 0) : 0;
        check(!!bar && bar.parts.length === 2 && bar.whole > 0,
          `ratio: the authored representation draws a two-part bar model (${bar?.parts?.length ?? 0} parts, ${Math.round(bar?.whole ?? 0)} px)`);
        check(!!bar && widths > 0 && Math.abs(bar.parts[0].width / widths - 3 / 5) < 0.02 &&
            Math.abs(bar.parts[1].width / widths - 2 / 5) < 0.02,
          `ratio: the 3:2 bar is split 3/5 and 2/5 by width (${bar?.parts ? bar.parts.map((part) => part.width.toFixed(1)).join(" : ") : "none"})`);
        check(!!bar && /3 parts/.test(bar.text) && /2 parts/.test(bar.text) && /5 equal parts/.test(bar.text),
          "ratio: the bar's labels and total are on screen, not only in the caption");
      }
      // THE RETRIEVAL BAR IS 8 WORDS, NOT 15: its section opens with one fixed
      // sentence ("Retrieval works because it is spaced…", 14 words) above the
      // items, so a 15-word threshold measured the sentence rather than whether
      // anything sits under it.
      check(!!seen && seen.paragraphs >= 2 && seen.blocks >= 2 && seen.transferWords > 15 && seen.retrievalWords > 8,
        seen ? `${concept}: ${seen.paragraphs} prose paragraphs, ${seen.blocks} representation blocks, transfer ${seen.transferWords}w, retrieval ${seen.retrievalWords}w` : `${concept}: teaching body could not be counted`);
      // THE FOOTER MUST STATE THE LESSON'S OWN VERSION, NOT A VERSION THIS
      // HARNESS REMEMBERS. A content edit legitimately bumps 1.0.0 to 1.1.0;
      // pinning the literal made a correct page look like a dishonest footer.
      check(!!seen && /^1\.[0-9]+\.[0-9]+$/.test(seen.version ?? "") && seen.saysStatus,
        seen ? `${concept}: the footer states version ${seen.version} and the declared status (about: "${String(seen.about).slice(0, 90)}")` : `${concept}: no honest footer`);
      const authoredKind = AUTHORED_FIGURED[concept];
      if (authoredKind) {
        await openFor(`[data-figure="${authoredKind}"] svg`, `${concept}'s authored figure`);
        await p.waitFor(`return !!document.querySelector('[data-figure="${authoredKind}"] svg');`,
          `the ${concept} authored ${authoredKind} figure`, 20000);
        const drawn = await measureFigure(authoredKind);
        if (drawn.missing) {
          check(false, `${concept}: the authored figure is present but could not be measured`);
        } else {
          const labels = drawn.texts.map((label) => label.text).join(" | ");
          check(drawn.box.w > 0 && drawn.box.x >= -1 && drawn.box.x + drawn.box.w <= drawn.innerWidth + 1,
            `${concept}: the authored ${authoredKind} figure fits the page at 1280 (${Math.round(drawn.box.w)} px)`);
          check(drawn.hidden === "true" && drawn.caption.length > 20,
            `${concept}: the authored figure is silent SVG with a teaching caption`);
          check(drawn.overlaps.length === 0 && drawn.texts.length > 0,
            `${concept}: the authored figure's labels do not collide at 1280${drawn.overlaps.length ? " — " + drawn.overlaps.slice(0, 3).join(", ") : ""}`);
          if (concept === "functions") {
            check(/y = x²/.test(labels) && /x = y²/.test(labels) && /x = 1/.test(labels),
              `functions: both graphs and the vertical test line are labelled (${labels.slice(0, 90)}…)`);
            check(/cuts once · a function/.test(labels) && /cuts twice · not a function/.test(labels),
              "functions: the drawing states the one-crossing and two-crossing verdicts it computes");
            check(drawn.texts.filter((label) => label.text === "x = 1").length === 2,
              "functions: the SAME x = 1 line is drawn on both graphs");
          } else {
            check(["adjacent", "opposite", "hypotenuse", "θ"].every((word) => drawn.texts.some((label) => label.text === word)),
              `trig-ratios: the drawing names adjacent, opposite, hypotenuse and the marked angle (${labels.slice(0, 90)}…)`);
            check(/opposite the right angle/i.test(drawn.caption) && /faces/i.test(drawn.caption) && /touches/i.test(drawn.caption),
              "trig-ratios: the caption defines all three names, not only points at them");
          }
        }
      }
      // THE PHONE WIDTH, measured on this page rather than borrowed from a plan's
      // figure: prose-heavy lessons are the ones that pushed a page sideways before.
      await viewport(320, 640);
      await sleep(120);
      const wide = await p.evaluate(`return { scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth };`);
      check(!!wide && wide.scroll <= wide.client,
        wide ? `${concept}: fits a 320-px screen (${wide.scroll} vs ${wide.client})` : `${concept}: width could not be measured`);
      if (authoredKind) {
        const narrowFigure = await measureFigure(authoredKind);
        check(!narrowFigure.missing && narrowFigure.box.w > 0 && narrowFigure.box.x >= -1 &&
          narrowFigure.box.x + narrowFigure.box.w <= narrowFigure.innerWidth + 1,
          `${concept}: the authored ${authoredKind} figure fits a 320-px screen (${Math.round(narrowFigure.box?.w ?? 0)} px)`);
        const outside = (narrowFigure.texts ?? []).filter((label) => label.x < -1 || label.x + label.w > narrowFigure.innerWidth + 1);
        check(outside.length === 0,
          `${concept}: the authored figure's labels are all inside the screen at 320${outside.length ? " — " + outside.slice(0, 3).map((label) => `"${label.text}"`).join(", ") : ""}`);
        const outsideFigure = (narrowFigure.texts ?? []).filter((label) =>
          label.x < narrowFigure.box.x - 1 || label.x + label.w > narrowFigure.box.x + narrowFigure.box.w + 1 ||
          label.y < narrowFigure.box.y - 1 || label.y + label.h > narrowFigure.box.y + narrowFigure.box.h + 1);
        check(outsideFigure.length === 0,
          `${concept}: the authored figure's labels stay inside its SVG frame at 320${outsideFigure.length ? " — " + outsideFigure.slice(0, 3).map((label) => `"${label.text}"`).join(", ") : ""}`);
        check(narrowFigure.overlaps.length === 0,
          `${concept}: the authored figure's labels do not collide at 320${narrowFigure.overlaps.length ? " — " + narrowFigure.overlaps.slice(0, 3).join(", ") : ""}`);
        const smallest = narrowFigure.texts.length ? Math.min(...narrowFigure.texts.map((label) => label.size)) : 0;
        check(smallest >= 9,
          `${concept}: the authored figure's labels stay legible at 320 (smallest ${smallest.toFixed(1)}px)`);
      }
      // ── EVERY TOPIC'S FIGURE, NOT ONLY THE LISTED ONES ───────────────────
      //
      // The figure loops above are explicit lists, and an explicit list is a
      // measurement of the author's memory. 136 authored lessons draw a figure
      // (their plan's, their catalogue entry's or their own representation's)
      // and this loop opens every one of them, so the phone-width sweep is run
      // here for all of them: the diagram fits the screen, every label fits the
      // SVG's own frame on BOTH axes, no two labels collide, nothing is set
      // below 9 px, and the drawing is silent SVG with a caption that means
      // something. A figure that only exists in a module is not a figure a
      // learner has seen on a phone.
      await openFor("figure.lesson-figure, .authored-figure[data-figure]", `${concept}'s teaching figure`);
      const pageFigures = await measurePageFigures();
      check(pageFigures.length > 0,
        `${concept}: the lesson draws its teaching figure at 320 (${pageFigures.length} figure${pageFigures.length === 1 ? "" : "s"} on the page)`);
      for (const figure of pageFigures) {
        if (figure.missing) {
          check(false, `${concept}: the ${figure.kind} figure has no SVG to measure`);
          continue;
        }
        const where = `${concept}/${figure.kind}`;
        check(figure.box.w > 0 && figure.box.x >= -1 && figure.box.x + figure.box.w <= figure.innerWidth + 1,
          `${where}: the drawing fits a 320-px screen (${Math.round(figure.box.w)} px inside ${figure.innerWidth})`);
        const offScreen = figure.texts.filter((label) => label.x < -1 || label.x + label.w > figure.innerWidth + 1);
        check(offScreen.length === 0,
          `${where}: every label is inside the screen at 320${offScreen.length ? " — " + offScreen.slice(0, 3).map((label) => `"${label.text}"`).join(", ") : ""}`);
        const offFrame = figure.texts.filter((label) =>
          label.x < figure.box.x - 1 || label.x + label.w > figure.box.x + figure.box.w + 1 ||
          label.y < figure.box.y - 1 || label.y + label.h > figure.box.y + figure.box.h + 1);
        check(offFrame.length === 0,
          `${where}: every label stays inside the SVG frame at 320${offFrame.length ? " — " + offFrame.slice(0, 3).map((label) => `"${label.text}"`).join(", ") : ""}`);
        check(figure.overlaps.length === 0,
          `${where}: no two labels collide at 320${figure.overlaps.length ? " — " + figure.overlaps.slice(0, 3).join(", ") : ""}`);
        const smallest = figure.texts.length ? Math.min(...figure.texts.map((label) => label.size)) : 0;
        check(figure.texts.length > 0 && smallest >= 9,
          `${where}: its labels stay legible at 320 (smallest ${smallest.toFixed(1)}px over ${figure.texts.length} labels)`);
        check(figure.hidden === "true",
          `${where}: the drawing is aria-hidden, so the caption is what a screen reader hears`);
        check(figure.caption.length > 20,
          `${where}: the caption states the point (${figure.caption.slice(0, 54)}…)`);
      }
      if (concept === "scatter-correlation") {
        const narrowScatter = await p.evaluate(`
          const fig = [...document.querySelectorAll('.authored-lesson')]
            .find((el) => el.getClientRects().length > 0)?.querySelector('[data-figure="scatter"]');
          if (!fig) return null;
          const svg = fig.querySelector('svg');
          const box = svg ? svg.getBoundingClientRect() : null;
          const labels = [...fig.querySelectorAll('svg text')]
            .filter((el) => getComputedStyle(el).display !== 'none')
            .map((el) => {
              const r = el.getBoundingClientRect();
              return { text: (el.textContent || '').trim(), x: r.x, y: r.y, w: r.width, h: r.height };
            })
            .filter((label) => label.w > 0 && label.h > 0);
          const overlaps = [];
          for (let i = 0; i < labels.length; i++) {
            for (let j = i + 1; j < labels.length; j++) {
              const a = labels[i], b = labels[j];
              const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
              const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
              if (ox > 1 && oy > 1) overlaps.push(a.text + ' x ' + b.text);
            }
          }
          return {
            box: box ? { x: box.x, w: box.width } : null,
            overlap: overlaps,
            caption: (fig.querySelector('.authored-figure-cap')?.textContent || '').replace(/\\s+/g, ' ').trim(),
            minTextHeight: labels.length ? Math.min(...labels.map((label) => label.h)) : 0,
          };`);
        check(!!narrowScatter && !!narrowScatter.box && narrowScatter.box.x >= -1 &&
          narrowScatter.box.x + narrowScatter.box.w <= 321,
          narrowScatter?.box ? `scatter-correlation: the cloud fits a 320-px screen (${Math.round(narrowScatter.box.w)} px)` : "scatter-correlation: the cloud's phone width could not be measured");
        check(!!narrowScatter && narrowScatter.overlap.length === 0,
          narrowScatter ? `scatter-correlation: its labels do not collide at 320${narrowScatter.overlap.length ? " — " + narrowScatter.overlap.slice(0, 3).join(", ") : ""}` : "scatter-correlation: phone label positions missing");
        check(!!narrowScatter && narrowScatter.minTextHeight >= 8,
          `scatter-correlation: its axis text stays legible at 320 (${(narrowScatter?.minTextHeight ?? 0).toFixed(1)} px high)`);
        // The axis titles are hidden at phone width because they collide with
        // the enlarged ticks. That is only acceptable when the caption still
        // names both axes; otherwise the chart has lost its meaning.
        check(!!narrowScatter && /hours/i.test(narrowScatter.caption) && /test score/i.test(narrowScatter.caption),
          `scatter-correlation: the caption still names both axes when the titles are hidden ("${String(narrowScatter?.caption ?? "").slice(0, 70)}…")`);
      }

      // 320 is the narrowest supported screen, not the only phone. The two
      // intermediate widths catch a rule that fits 320 and 1280 but breaks the
      // common 375-px phone or a 768-px tablet — the widths a real class uses.
      for (const [width, height, label] of [[375, 667, "375-px phone"], [768, 1024, "768-px tablet"]]) {
        await viewport(width, height);
        await sleep(100);
        const measured = await p.evaluate(`return { scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth };`);
        check(!!measured && measured.scroll <= measured.client + 1,
          measured ? `${concept}: fits a ${label} (${measured.scroll} vs ${measured.client})` : `${concept}: ${label} width could not be measured`);
      }

      // THE VISIBLE ASSESSMENT CONTROL, ANSWERED LIKE A LEARNER.
      //
      // Every other authored check reads the page. This one types into the
      // gradable input the learner actually sees, presses the button beside it,
      // and waits for the rendered verdict. It is deliberately one item on one
      // lesson: the API check covers the other keys, and this proves the control
      // is not disabled, does not lose the answer, and paints the server's mark.
      if (concept === "probability-basics") {
        await viewport(1280, 900);
        await sleep(200);
        await openCheckItem('input[id="probability-basics-a2"]', "the assessment step");
        const input = `document.querySelector('input[id="probability-basics-a2"]')`;
        const disabled = await p.evaluate(`return ${input} ? ${input}.disabled : "missing";`);
        check(disabled === false,
          disabled === true
            ? "probability-basics: the assessment input is disabled for a signed-in learner"
            : `probability-basics: the assessment input is present and enabled (${disabled})`);
        if (disabled === false) {
          await p.typeInto(input, "3/8", "the probability assessment answer");
          await p.clickExpr(`${input}.parentElement.querySelector("button")`, "Check on the probability answer");
          await p.waitFor(`return document.body.textContent.includes("recorded on this concept as an independent answer");`, "the rendered probability verdict", 15000);
          const verdict = await p.evaluate(`
            const input = ${input};
            let row = input;
            for (let i = 0; i < 4 && row.parentElement; i++) row = row.parentElement;
            return { text: row.innerText, disabled: input.disabled };`);
          check(/Correct/.test(verdict.text) && !/could not be marked/.test(verdict.text),
            `probability-basics: the visible form marks 3/8 and paints a verdict ("${String(verdict.text).slice(0, 80)}")`);
        }

        // THE DRAWING AND THE MODEL CAN SIT ON DIFFERENT STEPS: the drawn Venn
        // and tree are representations, the interactive table and spinner are the
        // transfer activity. Open the step the DRAWING is on, because that is the
        // one this block measures.
        await openFor('[data-figure="venn"]', "the drawn Venn");
        // THE DRAWINGS, MEASURED AS DRAWN. The geometry is unit-tested in the
        // gate; this checks that the browser actually received the two SVGs,
        // that both are silent, and that their authored captions are present.
        const visuals = await p.evaluate(`return (() => {
          // THE DRAWING'S OWN STEP IS OPEN (openFor above), and textContent is
          // read rather than innerText so a caption inside a collapsed detail is
          // still the words the lesson carries.
          const venn = document.querySelector('[data-figure="venn"]');
          const tree = document.querySelector('[data-figure="tree"]');
          const svgOf = (el) => el ? el.querySelector('svg[aria-hidden="true"]') : null;
          const textOf = (el) => el ? (el.textContent || "") : "";
          // THE SAME KIND CAN BE DRAWN TWICE: once as the authored
          // representation with its teaching caption, once as the interactive
          // activity's own drawing. The caption claim is about the drawn
          // teaching figure, so the longest authored caption wins, not whichever
          // copy came first in the DOM.
          const bestCaption = (kind) => [...document.querySelectorAll('[data-figure="' + kind + '"]')]
            .map((el) => textOf(el.querySelector(".authored-figure-cap, figcaption")))
            .sort((a, b) => b.length - a.length)[0] ?? "";
          return {
            venn: !!svgOf(venn),
            vennCircles: venn ? venn.querySelectorAll("circle").length : 0,
            vennText: textOf(venn),
            // A DRAWING'S CAPTION IS ITS OWN figcaption OR THE SHARED CAPTION
            // CLASS: the interactive Venn prints its words in a figcaption.
            vennCaption: bestCaption("venn"),
            tree: !!svgOf(tree),
            treePaths: tree ? tree.querySelectorAll("[data-path]").length : 0,
            treeText: textOf(tree),
            treeCaption: bestCaption("tree"),
          };
        })()`);
        check(!!visuals && visuals.venn && visuals.tree,
          visuals ? "probability-basics: the Venn and tree are drawn as silent SVGs" : "probability-basics: the drawings could not be found");
        check(!!visuals && visuals.vennCircles === 2 && visuals.treePaths === 4,
          visuals ? `probability-basics: two circles and four tree paths are drawn (${visuals.vennCircles}/${visuals.treePaths})` : "probability-basics: drawing counts missing");
        check(!!visuals && /12/.test(visuals.vennText) && /6/.test(visuals.vennText) && /6\/20/.test(visuals.treeText) && /2\/20/.test(visuals.treeText),
          visuals ? "probability-basics: the drawings show their counts, not just their shapes" : "probability-basics: drawing text missing");
        check(!!visuals && String(visuals.vennCaption).length > 80 && String(visuals.treeCaption).length > 80,
          visuals ? "probability-basics: both drawings carry an authored teaching caption" : "probability-basics: drawing captions missing");

        // THE ACCESSIBILITY TREE, not just the DOM. The SVG is aria-hidden, so
        // the caption is the picture for a learner using assistive technology.
        // This is an accessibility-tree measurement, NOT a screen-reader
        // session; the report says which of the two was actually run.
        await send("Accessibility.enable");
        const ax = await send("Accessibility.getFullAXTree");
        const axNames = (ax.nodes ?? []).map((node) => node.name?.value ?? "").join(" | ");
        check(/football/i.test(axNames) && /tennis/i.test(axNames) && /24/.test(axNames),
          "probability-basics: the Venn caption and its union reach the accessibility tree");
        check(/first branch changes the second/i.test(axNames) && /2\/20/.test(axNames),
          "probability-basics: the tree's changed branch and failing path reach the accessibility tree");

        // THE SIMULATION, PRESSED. It must add the run the button names, keep
        // heads and tails exhaustive, and reset to zero rather than to a story.
        // The activity has its own step, so that step is opened before a press.
        await openFor('[data-sim-toss="200"]', "the simulation");
        const simStart = await p.evaluate(`return document.querySelector('[data-sim-trials]')?.getAttribute('data-sim-trials') ?? null;`);
        check(simStart === "0", `probability-basics: the simulation starts at zero (${simStart})`);
        await p.clickExpr(`document.querySelector('[data-sim-toss="200"]')`, "Toss 200");
        await p.waitFor(`return document.querySelector('[data-sim-trials]')?.getAttribute('data-sim-trials') === '200';`, "the 200-toss simulation", 15000);
        const simRun = await p.evaluate(`return (() => {
          const el = document.querySelector('[data-sim-trials]');
          return el ? {
            trials: Number(el.getAttribute('data-sim-trials')),
            heads: Number(el.getAttribute('data-sim-heads')),
            tails: Number(el.getAttribute('data-sim-tails')),
            text: el.parentElement ? el.parentElement.innerText : '',
          } : null;
        })()`);
        check(!!simRun && simRun.trials === 200 && simRun.heads + simRun.tails === 200,
          simRun ? `probability-basics: the simulation adds 200 tosses and accounts for all of them (${simRun.heads}+${simRun.tails})` : "probability-basics: simulation did not run");
        check(!!simRun && /simulation of a fair-coin model/.test(simRun.text),
          "probability-basics: the simulation says it is a model, not a physical coin");
        await p.clickExpr(`document.querySelector('[data-sim-reset]')`, "Reset the simulation");
        await p.waitFor(`return document.querySelector('[data-sim-trials]')?.getAttribute('data-sim-trials') === '0';`, "the reset simulation", 15000);
        const simReset = await p.evaluate(`return document.querySelector('[data-sim-trials]')?.getAttribute('data-sim-trials') ?? null;`);
        check(simReset === "0", `probability-basics: the simulation resets to zero (${simReset})`);

        // THE INTERACTIVE REPRESENTATIONS, ANSWERED THROUGH THE PAGE.
        // The gate proves the region algebra and the path products; this proves
        // a learner can select a region, read the shaded feedback, complete a
        // tree, and get a server-marked verdict through the visible controls.
        const vennPresent = await p.evaluate(`return !!document.querySelector('[data-probability-venn]');`);
        check(vennPresent, "probability-basics: the interactive Venn is on the page");
        const vennFocus = await p.evaluate(`const el = document.querySelector('[data-venn-region="onlyA"]'); if (!el) return null; el.focus(); return { focused: document.activeElement === el, checked: el.checked };`);
        check(!!vennFocus && vennFocus.focused,
          "probability-basics: the Venn region checkbox receives keyboard focus");
        const beforeSpace = vennFocus?.checked;
        await p.press(" ");
        await sleep(120);
        const afterSpace = await p.evaluate(`return !!document.querySelector('[data-venn-region="onlyA"]')?.checked;`);
        check(afterSpace !== beforeSpace,
          "probability-basics: Space toggles the focused Venn region, so the table is keyboard-operable");

        const setVenn = async (region, wanted) => {
          const checked = await p.evaluate(`return !!document.querySelector('[data-venn-region="${region}"]')?.checked;`);
          if (checked !== wanted) {
            await p.clickExpr(`document.querySelector('[data-venn-region="${region}"]')`, `the ${region} Venn checkbox`);
          }
        };
        await setVenn("onlyA", true);
        await setVenn("onlyB", true);
        await setVenn("both", true);
        await setVenn("neither", false);
        await p.clickExpr(`document.querySelector('[data-venn-union-submit]')`, "Check the Venn regions");
        await p.waitFor(`return (document.querySelector('[data-venn-union-verdict]')?.innerText || "").includes("Correct");`, "the Venn union verdict", 15000);
        const unionText = await p.evaluate(`return document.querySelector('[data-venn-union-verdict]')?.innerText || "";`);
        check(/Correct/.test(unionText) && /24/.test(unionText),
          `probability-basics: the visible union selection is marked correct with the count ("${String(unionText).slice(0, 80)}")`);

        await p.typeInto(`document.querySelector('[data-venn-neither]')`, "20%", "the Venn neither probability");
        await p.clickExpr(`document.querySelector('[data-venn-value-submit]')`, "Check the Venn probability");
        await p.waitFor(`return (document.querySelector('[data-venn-value-verdict]')?.innerText || "").includes("Correct");`, "the Venn probability verdict", 15000);
        const vennValueText = await p.evaluate(`return document.querySelector('[data-venn-value-verdict]')?.innerText || "";`);
        check(/Correct/.test(vennValueText) && /1\/5/.test(vennValueText),
          `probability-basics: 20% is accepted visibly as the same answer as 1/5 ("${String(vennValueText).slice(0, 90)}")`);

        const treePresent = await p.evaluate(`return !!document.querySelector('[data-probability-tree]');`);
        check(treePresent, "probability-basics: the interactive probability tree is on the page");
        await p.typeInto(`document.querySelector('[data-tree-field="rr"]')`, "6/20", "P(red then red)");
        await p.typeInto(`document.querySelector('[data-tree-field="bb"]')`, "2/20", "P(blue then blue)");
        await p.typeInto(`document.querySelector('[data-tree-field="atLeastOneRed"]')`, "9/10", "P(at least one red)");
        await p.pickOption(`document.querySelector('[data-tree-field="dependent"]')`, "Dependent", "the tree dependence field");
        await p.clickExpr(`document.querySelector('[data-tree-submit]')`, "Check the tree");
        await p.waitFor(`return (document.querySelector('[data-tree-verdict]')?.innerText || "").includes("Correct");`, "the tree verdict", 15000);
        const treeText = await p.evaluate(`return document.querySelector('[data-tree-verdict]')?.innerText || "";`);
        check(/Correct/.test(treeText) && /6\/20/.test(treeText) && /9\/10/.test(treeText),
          `probability-basics: the completed dependent tree is marked correct and names the values ("${String(treeText).slice(0, 100)}")`);

        await p.typeInto(`document.querySelector('[data-tree-field="rr"]')`, "nonsense", "an invalid tree value");
        await p.clickExpr(`document.querySelector('[data-tree-submit]')`, "Check the invalid tree");
        await p.waitFor(`return /could not be marked|bad request/i.test(document.body.innerText);`, "the invalid tree refusal", 15000);
        const invalidTreeText = await p.evaluate(`return document.querySelector('[data-probability-tree]')?.innerText || "";`);
        check(!/Correct/.test(invalidTreeText) && /could not be marked|bad request/i.test(invalidTreeText),
          "probability-basics: invalid tree input is refused visibly instead of painted as correct");

        // THE OTHER EXPERIMENTS, THROUGH THE SAME CONTROL. The coin run was
        // already measured above; these prove the experiment selector changes
        // the model and that every outcome still accounts for the run.
        await p.pickOption(`document.querySelector('[data-sim-experiment]')`, "die", "the simulation experiment");
        await p.clickExpr(`document.querySelector('[data-sim-toss="200"]')`, "Roll 200");
        await p.waitFor(`return document.querySelector('[data-probability-simulation]')?.getAttribute('data-sim-kind') === 'die' && document.querySelector('[data-sim-trials]')?.getAttribute('data-sim-trials') === '200';`, "the 200-roll die simulation", 15000);
        const dieRun = await p.evaluate(`return (() => {
          const root = document.querySelector('[data-probability-simulation]');
          const outcomes = root ? [...root.querySelectorAll('[data-sim-outcome]')].map((el) => Number((el.querySelector('strong')?.textContent || '0').replace(/,/g, ''))) : [];
          return { kind: root?.getAttribute('data-sim-kind') ?? null, outcomes, text: root?.innerText ?? '' };
        })()`);
        check(dieRun.kind === "die" && dieRun.outcomes.length === 6 && dieRun.outcomes.reduce((n, value) => n + value, 0) === 200,
          `probability-basics: the die run has six faces and accounts for all 200 rolls (${dieRun.outcomes.join("+")})`);
        check(/1\/6 theoretical/i.test(dieRun.text) || /16\.7% theoretical/.test(dieRun.text),
          "probability-basics: the die run shows its theoretical 1/6 column");

        await p.pickOption(`document.querySelector('[data-sim-experiment]')`, "bag", "the simulation experiment");
        await p.clickExpr(`document.querySelector('[data-sim-toss="200"]')`, "Draw 200");
        await p.waitFor(`return document.querySelector('[data-probability-simulation]')?.getAttribute('data-sim-kind') === 'bag' && document.querySelector('[data-sim-trials]')?.getAttribute('data-sim-trials') === '200';`, "the 200-draw bag simulation", 15000);
        const bagRun = await p.evaluate(`return (() => {
          const root = document.querySelector('[data-probability-simulation]');
          const outcomes = root ? [...root.querySelectorAll('[data-sim-outcome]')].map((el) => Number((el.querySelector('strong')?.textContent || '0').replace(/,/g, ''))) : [];
          return { kind: root?.getAttribute('data-sim-kind') ?? null, outcomes, text: root?.innerText ?? '' };
        })()`);
        check(bagRun.kind === "bag" && bagRun.outcomes.length === 4 && bagRun.outcomes.reduce((n, value) => n + value, 0) === 200,
          `probability-basics: the without-replacement bag has four paths and accounts for all 200 trials (${bagRun.outcomes.join("+")})`);
        check(/10\.0% theoretical/.test(bagRun.text) && /30\.0% theoretical/.test(bagRun.text),
          "probability-basics: the bag run shows its conditional theoretical values, 10% and 30%");

        await viewport(320, 640);
        await sleep(150);
        const vennWidth = await p.evaluate(`const el = document.querySelector('[data-probability-venn]'); return el ? { scroll: el.scrollWidth, client: el.clientWidth } : null;`);
        check(!!vennWidth && vennWidth.scroll <= vennWidth.client + 1,
          vennWidth ? `probability-basics: the interactive Venn fits a 320-px screen (${vennWidth.scroll} vs ${vennWidth.client})` : "probability-basics: the interactive Venn width could not be measured");
        await viewport(1280, 900);
        await sleep(120);

        // The reflection sits after the check's questions, and the check shows
        // one question at a time — so it is paged to like any other item.
        await openCheckItem('[data-unscored-reflection]', "the unscored reflection");
        const reflection = await p.evaluate(`const el = document.querySelector('[data-unscored-reflection]'); return el ? { text: el.textContent || "", visible: el.getClientRects().length > 0 } : null;`);
        check(!!reflection && /Unscored reflection/.test(reflection.text) && /does not count towards mastery/.test(reflection.text) && reflection.visible,
          "probability-basics: the constructed response is visibly labelled as an unscored reflection before the disclosure");

        // THE OTHER ANSWER FORMS, THROUGH THE SAME VISIBLE CONTROL. 0.2 is a
        // decimal; 0.5 is a wrong answer whose model answer is 0.8, so the
        // feedback has to name what the right result would have been.
        const submitVisible = async (itemId, value, expected) => {
          await openCheckItem(`input[id="probability-basics-${itemId}"]`, "the assessment step");
          const sel = `document.querySelector('input[id="probability-basics-${itemId}"]')`;
          const state = await p.evaluate(`const i = ${sel}; return i ? { disabled: i.disabled } : null;`);
          if (!state || state.disabled !== false) return { text: "input missing or disabled", disabled: state?.disabled };
          await p.typeInto(sel, value, `the ${itemId} assessment answer`);
          await p.clickExpr(`${sel}.parentElement.querySelector("button")`, `Check on ${itemId}`);
          await p.waitFor(`const i = ${sel}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes(${JSON.stringify(expected)});`, `the ${itemId} verdict`, 15000);
          return await p.evaluate(`const i = ${sel}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
        };
        const decimalVerdict = await submitVisible("a3", "0.2", "0.2");
        check(/Correct/.test(decimalVerdict.text) && !/could not be marked/.test(decimalVerdict.text),
          `probability-basics: the visible form marks the decimal 0.2 ("${String(decimalVerdict.text).slice(0, 70)}")`);
        const wrongVerdict = await submitVisible("a4", "0.5", "0.8");
        check(/Not yet/.test(wrongVerdict.text) && /0\.8/.test(wrongVerdict.text),
          `probability-basics: a wrong visible answer is recorded and shows the correct 0.8 ("${String(wrongVerdict.text).slice(0, 70)}")`);
        // `a5` is the item that was previously API-only. Type the alternative
        // percentage form so the browser proves both the visible control and the
        // accepted-equivalent path, not merely the model answer's spelling.
        const a5Verdict = await submitVisible("a5", "20%", "1/5");
        check(/Correct/.test(a5Verdict.text) && /1\/5/.test(a5Verdict.text) && !/could not be marked/.test(a5Verdict.text),
          `probability-basics: a5 is submitted visibly as 20% and marked with 1/5 ("${String(a5Verdict.text).slice(0, 80)}")`);
        // ONE ATTEMPT, THEN A LOCK. The same input cannot be reused to try a
        // wrong answer and then an unparseable one: the app disables a marked
        // item so a learner cannot overwrite the answer that was recorded. The
        // walk used to click its disabled button and wait for a verdict that
        // correctly never came, reporting the product frozen. Assert the lock,
        // which is the behaviour a learner actually gets.
        check(a5Verdict.disabled === true,
          `probability-basics: a recorded item locks its input, so the marked answer cannot be overwritten (${a5Verdict.disabled})`);
      }
    }
    const rendered = authoredSeen.filter((r) => r.seen).length;
    const whyNot = authoredSeen.filter((r) => r.evalErr).map((r) => `${r.concept}: ${r.evalErr}`).join(" | ");
    check(rendered === AUTHORED_CONTRACT.length,
      `all ${AUTHORED_CONTRACT.length} authored lessons paint their teaching (${rendered}/${AUTHORED_CONTRACT.length})${whyNot ? ` — evaluation errors: ${whyNot}` : ""}`);

    // THE NEW LESSONS, SUBMITTED THROUGH THE SAME VISIBLE CONTROL.
    // A rendered page is not a completed assessment journey. Each of the three
    // batch-29 lessons types its first short-answer key, presses Check and waits
    // for the server's verdict; the value is deliberately a different spelling
    // where the key permits one.
    section("Ratio, proportion and sequences submit through the visible assessment");
    const visibleBatch = [
      { concept: "ratio", item: "a1", answer: "3:4" },
      { concept: "proportion", item: "a1", answer: "30" },
      { concept: "sequences", item: "a1", answer: "58" },
    ];
    for (const { concept, item, answer } of visibleBatch) {
      await viewport(1280, 900);
      await goto(`${BASE}/learn/maths/${concept}`);
      await p.waitFor(`return !!document.querySelector(".authored-lesson");`, `the authored lesson for ${concept}`, 30000);
      await openCheckItem(`input[id="${concept}-${item}"]`, "the assessment step");
      const sel = `document.querySelector('input[id="${concept}-${item}"]')`;
      const state = await p.evaluate(`const i = ${sel}; return i ? { disabled: i.disabled } : null;`);
      if (!state || state.disabled !== false) {
        check(false, `${concept}: the visible assessment input is present and enabled (${state?.disabled ?? "missing"})`);
        continue;
      }
      await p.typeInto(sel, answer, `the ${concept} ${item} answer`);
      await p.clickExpr(`${sel}.parentElement.querySelector("button")`, `Check on ${concept} ${item}`);
      await p.waitFor(`const i = ${sel}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, `the ${concept} verdict`, 15000);
      const verdict = await p.evaluate(`const i = ${sel}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(verdict.text) && !/could not be marked/.test(verdict.text) && verdict.disabled === true,
        `${concept}: ${item} is submitted visibly and marked correct ("${String(verdict.text).slice(0, 80)}")`);
    }

    // ── completing-square: the minimum read from the authored form ──────────
    // The plan's marked-corner figure is already measured by FIGURED. This
    // submits the authored assessment's minimum-value item through the visible
    // control, so the page proves the server marks the lesson's own key rather
    // than only painting the section.
    section("Completing the square's minimum is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/maths/completing-square`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored completing-square lesson", 30000);
    {
      await openCheckItem('input[id="completing-square-a2"]', "the assessment step");
      const sel = `document.querySelector('input[id="completing-square-a2"]')`;
      const state = await p.evaluate(`const i = ${sel}; return i ? { disabled: i.disabled } : null;`);
      check(state?.disabled === false,
        `completing-square: the visible assessment input is present and enabled (${state?.disabled ?? "missing"})`);
      if (state?.disabled === false) {
        await p.typeInto(sel, "2", "the completing-square minimum");
        await p.clickExpr(`${sel}.parentElement.querySelector("button")`, "Check on completing-square a2");
        await p.waitFor(`const i = ${sel}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the completing-square verdict", 15000);
        const verdict = await p.evaluate(`const i = ${sel}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
        check(/Correct/.test(verdict.text) && /\b2\b/.test(verdict.text) && !/could not be marked/.test(verdict.text) && verdict.disabled === true,
          `completing-square: a2 is submitted visibly, marked correct, and shows the minimum 2 ("${String(verdict.text).slice(0, 100)}")`);
      }
    }

    // ── a STRUCTURED item locks every control once it is recorded ───────────
    // The short-answer path already had one attempt per item; the structured
    // form did not, so a learner could edit a table cell after a verdict that
    // was awarded for the old value. This submits a real two-part table item
    // and requires every control, not only the submit button, to lock.
    section("A structured item records once and locks every part");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/maths/factors-primes`);
    await p.waitFor(`return !!document.querySelector('[data-structured-item="a3"]');`, "the factors structured item", 30000);
    {
      await openCheckItem('[data-structured-item="a3"]', "the structured item");
      const cells = `document.querySelectorAll('[data-structured-item="a3"] [data-answer-table] input')`;
      const count = await p.evaluate(`return ${cells}.length;`);
      check(count === 2, `factors-primes: the structured item asks for both table cells (${count})`);
      if (count === 2) {
        await p.typeInto(`${cells}[0]`, "12", "the factor of 36");
        await p.typeInto(`${cells}[1]`, "21", "the multiple of 7");
        await p.clickExpr(`document.querySelector('[data-structured-item="a3"] [data-structured-submit="1"]')`, "Check all parts on factors-primes a3");
        await p.waitFor(`return !!document.querySelector('[data-structured-item="a3"] [data-structured-verdict="1"]');`, "the structured verdict", 15000);
        const lock = await p.evaluate(`
          const item = document.querySelector('[data-structured-item="a3"]');
          const controls = [...item.querySelectorAll('input, select, textarea, button')];
          return {
            controls: controls.length,
            // A read-aloud button is not an answer control: the paged check adds
            // one per question so the item can be heard, and it must stay usable
            // after the answer is recorded. Every control that can CHANGE the
            // answer is still required to be locked.
            unlocked: controls.filter((el) => !el.disabled && !/Try this item again/.test(el.textContent || "") && !el.classList.contains("speak-btn")).map((el) => el.tagName),
            retries: controls.filter((el) => !el.disabled && /Try this item again/.test(el.textContent || "")).length,
            score: item.querySelector('[data-structured-score]')?.getAttribute('data-structured-score') || null,
          };
        `);
        // A retry is offered only after a partial or wrong result; a full-mark
        // item has nothing to improve and must not let a learner overwrite a
        // correct answer by accident. Every answer-bearing control is locked.
        check(lock.controls > 0 && lock.unlocked.length === 0 && lock.retries === 0,
          `factors-primes: answer controls lock once recorded, with no retry on a full-mark item (${lock.controls} controls, unlocked: ${lock.unlocked.join(", ") || "none"}, retries: ${lock.retries})`);
        check(lock.score === "full", `and the two authored table answers earn full marks (${lock.score})`);
      }
    }

    // ── tree-diagrams: the second tree, answered through the page ───────────
    // The module gate proves the path products; this proves a learner can fill
    // the visible fields, submit them, and receive the server's four-field
    // verdict. It then submits a malformed value and requires a refusal rather
    // than a painted "Correct". The activity is the lesson's own tree, not a
    // second copy: the same component reads TREE_DIAGRAM_ACTIVITY.
    section("Tree diagrams' interactive tree is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/maths/tree-diagrams`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored tree-diagrams lesson", 30000);
    await openFor('[data-probability-tree]', "the interactive spinner tree");
    const treeDiagramPresent = await p.evaluate(`return !!document.querySelector('[data-probability-tree]');`);
    check(treeDiagramPresent, "tree-diagrams: the interactive spinner tree is on the page");
    if (treeDiagramPresent) {
      await p.typeInto(`document.querySelector('[data-tree-field="rr"]')`, "1/9", "P(red then red)");
      await p.typeInto(`document.querySelector('[data-tree-field="bb"]')`, "4/9", "P(blue then blue)");
      await p.typeInto(`document.querySelector('[data-tree-field="exactlyOneRed"]')`, "4/9", "P(exactly one red)");
      await p.pickOption(`document.querySelector('[data-tree-field="independent"]')`, "Independent", "the independence field");
      await p.clickExpr(`document.querySelector('[data-tree-submit]')`, "Check the spinner tree");
      await p.waitFor(`return (document.querySelector('[data-tree-verdict]')?.innerText || "").includes("Correct");`, "the spinner tree verdict", 15000);
      const treeDiagramText = await p.evaluate(`return document.querySelector('[data-tree-verdict]')?.innerText || "";`);
      check(/Correct/.test(treeDiagramText) && /1\/9/.test(treeDiagramText) && /4\/9/.test(treeDiagramText),
        `tree-diagrams: the completed spinner tree is marked correct and names its paths ("${String(treeDiagramText).slice(0, 110)}")`);

      await p.typeInto(`document.querySelector('[data-tree-field="rr"]')`, "nonsense", "an invalid spinner value");
      await p.clickExpr(`document.querySelector('[data-tree-submit]')`, "Check the invalid spinner tree");
      await p.waitFor(`return /could not be marked|bad request/i.test(document.body.innerText);`, "the invalid spinner tree refusal", 15000);
      const invalidTreeDiagram = await p.evaluate(`return document.querySelector('[data-probability-tree]')?.innerText || "";`);
      check(/could not be marked|bad request/i.test(invalidTreeDiagram) && !/Correct/.test(invalidTreeDiagram),
        "tree-diagrams: malformed input is refused visibly instead of painted as correct");

      await viewport(320, 640);
      await sleep(150);
      const treeDiagramWidth = await p.evaluate(`const el = document.querySelector('[data-probability-tree]'); return el ? { scroll: el.scrollWidth, client: el.clientWidth } : null;`);
      check(!!treeDiagramWidth && treeDiagramWidth.scroll <= treeDiagramWidth.client + 1,
        treeDiagramWidth ? `tree-diagrams: the interactive tree fits a 320-px screen (${treeDiagramWidth.scroll} vs ${treeDiagramWidth.client})` : "tree-diagrams: the tree width could not be measured");
      await viewport(1280, 900);
      await sleep(120);
    }

    // ── the first biology numeric assessment through the page ───────────────
    // `circulation` is a numeric item whose answer is a volume per minute, not a
    // label. Typing 6 proves the visible control is enabled for a signed-in
    // learner, the server accepts the short form and the page paints BOTH the
    // verdict and the model answer with its unit.
    section("Circulation's numeric assessment is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/biology/circulation`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored circulation lesson", 30000);
    await openCheckItem('input[id="circulation-a2"]', "the assessment step");
    const circulationInput = `document.querySelector('input[id="circulation-a2"]')`;
    const circulationState = await p.evaluate(`const i = ${circulationInput}; return i ? { disabled: i.disabled } : null;`);
    check(circulationState?.disabled === false,
      `circulation: the visible assessment input is present and enabled (${circulationState?.disabled ?? "missing"})`);
    if (circulationState?.disabled === false) {
      // THE LESSON'S OWN KEY. a2 asks for a heart rate: 5,200 mL ÷ 65 mL = 80
      // beats per minute. The walk used to type 6 — the answer to a different
      // item — and waited for a correct verdict that the page rightly refused.
      await p.typeInto(circulationInput, "80", "the circulation heart-rate answer");
      await p.clickExpr(`${circulationInput}.parentElement.querySelector("button")`, "Check on circulation a2");
      await p.waitFor(`const i = ${circulationInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the circulation verdict", 15000);
      const circulationVerdict = await p.evaluate(`const i = ${circulationInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(circulationVerdict.text) && /80 beats per minute/.test(circulationVerdict.text) && !/could not be marked/.test(circulationVerdict.text) && circulationVerdict.disabled === true,
        `circulation: a2 is submitted visibly, marked correct, and shows the unit ("${String(circulationVerdict.text).slice(0, 100)}")`);
    }

    // ── the ecosystems energy-transfer item through the page ────────────────
    // `ecosystems-a2` is deliberately a two-step transfer: the tempting wrong
    // answer is 4,000 kJ (ten per cent of 40,000), while the key is 400 kJ
    // (ten per cent of the 4,000 kJ at the primary-consumer level). Typing the
    // key and seeing the server's model answer proves the visible control is
    // connected to the same marking path, not just that the page rendered.
    section("Ecosystems' energy-transfer assessment is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/biology/ecosystems`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored ecosystems lesson", 30000);
    await openCheckItem('input[id="ecosystems-a2"]', "the assessment step");
    const ecosystemsInput = `document.querySelector('input[id="ecosystems-a2"]')`;
    const ecosystemsState = await p.evaluate(`const i = ${ecosystemsInput}; return i ? { disabled: i.disabled } : null;`);
    check(ecosystemsState?.disabled === false,
      `ecosystems: the visible assessment input is present and enabled (${ecosystemsState?.disabled ?? "missing"})`);
    if (ecosystemsState?.disabled === false) {
      await p.typeInto(ecosystemsInput, "400", "the ecosystems energy-transfer answer");
      await p.clickExpr(`${ecosystemsInput}.parentElement.querySelector("button")`, "Check on ecosystems a2");
      await p.waitFor(`const i = ${ecosystemsInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the ecosystems verdict", 15000);
      const ecosystemsVerdict = await p.evaluate(`const i = ${ecosystemsInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(ecosystemsVerdict.text) && /400 kilojoules per square metre per year/.test(ecosystemsVerdict.text) && !/could not be marked/.test(ecosystemsVerdict.text) && ecosystemsVerdict.disabled === true,
        `ecosystems: a2 is submitted visibly, marked correct, and shows the unit ("${String(ecosystemsVerdict.text).slice(0, 100)}")`);
    }

    // ── the evolution allele-frequency item through the page ────────────────
    // The key is 0.1 (400 of 4,000 alleles). The check waits for the server's
    // evidence sentence before reading the verdict, so a rendered form that
    // never marked the answer cannot pass as a working assessment.
    section("Evolution's allele-frequency assessment is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/biology/evolution`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored evolution lesson", 30000);
    await openCheckItem('input[id="evolution-a2"]', "the assessment step");
    const evolutionInput = `document.querySelector('input[id="evolution-a2"]')`;
    const evolutionState = await p.evaluate(`const i = ${evolutionInput}; return i ? { disabled: i.disabled } : null;`);
    check(evolutionState?.disabled === false,
      `evolution: the visible assessment input is present and enabled (${evolutionState?.disabled ?? "missing"})`);
    if (evolutionState?.disabled === false) {
      await p.typeInto(evolutionInput, "0.1", "the evolution allele-frequency answer");
      await p.clickExpr(`${evolutionInput}.parentElement.querySelector("button")`, "Check on evolution a2");
      await p.waitFor(`const i = ${evolutionInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the evolution verdict", 15000);
      const evolutionVerdict = await p.evaluate(`const i = ${evolutionInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(evolutionVerdict.text) && /0\.1/.test(evolutionVerdict.text) && !/could not be marked/.test(evolutionVerdict.text) && evolutionVerdict.disabled === true,
        `evolution: a2 is submitted visibly, marked correct, and shows the key ("${String(evolutionVerdict.text).slice(0, 100)}")`);
    }

    // ── the genetics monohybrid probability through the page ────────────────
    // The key is 0.25 (one pp box in four). The same visible control carries the
    // answer to the server, and the verdict must appear before it is read.
    section("Genetics' monohybrid probability is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/biology/genetics`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored genetics lesson", 30000);
    await openCheckItem('input[id="genetics-a2"]', "the assessment step");
    const geneticsInput = `document.querySelector('input[id="genetics-a2"]')`;
    const geneticsState = await p.evaluate(`const i = ${geneticsInput}; return i ? { disabled: i.disabled } : null;`);
    check(geneticsState?.disabled === false,
      `genetics: the visible assessment input is present and enabled (${geneticsState?.disabled ?? "missing"})`);
    if (geneticsState?.disabled === false) {
      await p.typeInto(geneticsInput, "0.25", "the genetics monohybrid probability");
      await p.clickExpr(`${geneticsInput}.parentElement.querySelector("button")`, "Check on genetics a2");
      await p.waitFor(`const i = ${geneticsInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the genetics verdict", 15000);
      const geneticsVerdict = await p.evaluate(`const i = ${geneticsInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(geneticsVerdict.text) && /0\.25/.test(geneticsVerdict.text) && !/could not be marked/.test(geneticsVerdict.text) && geneticsVerdict.disabled === true,
        `genetics: a2 is submitted visibly, marked correct, and shows the probability ("${String(geneticsVerdict.text).slice(0, 100)}")`);
    }

    // ── the hormones glucose calculation through the page ───────────────────
    // The key is 3.5 mmol/L after subtracting 1.5 from 5.0. The server's verdict
    // and model answer must paint before the check reads them.
    section("Hormones' glucose calculation is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/biology/hormones`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored hormones lesson", 30000);
    await openCheckItem('input[id="hormones-a2"]', "the assessment step");
    const hormonesInput = `document.querySelector('input[id="hormones-a2"]')`;
    const hormonesState = await p.evaluate(`const i = ${hormonesInput}; return i ? { disabled: i.disabled } : null;`);
    check(hormonesState?.disabled === false,
      `hormones: the visible assessment input is present and enabled (${hormonesState?.disabled ?? "missing"})`);
    if (hormonesState?.disabled === false) {
      await p.typeInto(hormonesInput, "3.5", "the hormones glucose answer");
      await p.clickExpr(`${hormonesInput}.parentElement.querySelector("button")`, "Check on hormones a2");
      await p.waitFor(`const i = ${hormonesInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the hormones verdict", 15000);
      const hormonesVerdict = await p.evaluate(`const i = ${hormonesInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(hormonesVerdict.text) && /3\.5/.test(hormonesVerdict.text) && !/could not be marked/.test(hormonesVerdict.text) && hormonesVerdict.disabled === true,
        `hormones: a2 is submitted visibly, marked correct, and shows the concentration ("${String(hormonesVerdict.text).slice(0, 100)}")`);
    }

    // ── the immune-health vaccine-trial percentage through the page ──────────
    // The key is 75% — a reduction from 20 to 5 cases per 1,000 is 15/20.
    section("Immune-health's vaccine-trial reduction is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/biology/immune-health`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored immune-health lesson", 30000);
    await openCheckItem('input[id="immune-health-a2"]', "the assessment step");
    const immuneInput = `document.querySelector('input[id="immune-health-a2"]')`;
    const immuneState = await p.evaluate(`const i = ${immuneInput}; return i ? { disabled: i.disabled } : null;`);
    check(immuneState?.disabled === false,
      `immune-health: the visible assessment input is present and enabled (${immuneState?.disabled ?? "missing"})`);
    if (immuneState?.disabled === false) {
      await p.typeInto(immuneInput, "75", "the immune-health vaccine-trial answer");
      await p.clickExpr(`${immuneInput}.parentElement.querySelector("button")`, "Check on immune-health a2");
      await p.waitFor(`const i = ${immuneInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the immune-health verdict", 15000);
      const immuneVerdict = await p.evaluate(`const i = ${immuneInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(immuneVerdict.text) && /75%/.test(immuneVerdict.text) && !/could not be marked/.test(immuneVerdict.text) && immuneVerdict.disabled === true,
        `immune-health: a2 is submitted visibly, marked correct, and shows the reduction ("${String(immuneVerdict.text).slice(0, 100)}")`);
    }

    // ── the nervous-system reaction-time percentage through the page ─────────
    // The key is 20%: (0.25 − 0.20) ÷ 0.25 × 100. A single visible submission
    // proves the assessment control reaches the server's marking path, not only
    // that the lesson module validates.
    section("Nervous-system's reaction-time reduction is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/biology/nervous-system`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored nervous-system lesson", 30000);
    await openCheckItem('input[id="nervous-system-a2"]', "the assessment step");
    const nervousInput = `document.querySelector('input[id="nervous-system-a2"]')`;
    const nervousState = await p.evaluate(`const i = ${nervousInput}; return i ? { disabled: i.disabled } : null;`);
    check(nervousState?.disabled === false,
      `nervous-system: the visible assessment input is present and enabled (${nervousState?.disabled ?? "missing"})`);
    if (nervousState?.disabled === false) {
      await p.typeInto(nervousInput, "20", "the nervous-system reaction-time reduction");
      await p.clickExpr(`${nervousInput}.parentElement.querySelector("button")`, "Check on nervous-system a2");
      await p.waitFor(`const i = ${nervousInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the nervous-system verdict", 15000);
      const nervousVerdict = await p.evaluate(`const i = ${nervousInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(nervousVerdict.text) && /20%/.test(nervousVerdict.text) && !/could not be marked/.test(nervousVerdict.text) && nervousVerdict.disabled === true,
        `nervous-system: a2 is submitted visibly, marked correct, and shows the reduction ("${String(nervousVerdict.text).slice(0, 100)}")`);
    }

    // ── the acids-bases pH dilution through the page ─────────────────────────
    // The key is pH 5: a 100-fold dilution subtracts two from the exponent in
    // 10⁻³, and the visible form must reach the same marking path as the tests.
    section("Acids-bases' pH dilution is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/chemistry/acids-bases`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored acids-bases lesson", 30000);
    await openCheckItem('input[id="acids-bases-a2"]', "the assessment step");
    const acidsInput = `document.querySelector('input[id="acids-bases-a2"]')`;
    const acidsState = await p.evaluate(`const i = ${acidsInput}; return i ? { disabled: i.disabled } : null;`);
    check(acidsState?.disabled === false,
      `acids-bases: the visible assessment input is present and enabled (${acidsState?.disabled ?? "missing"})`);
    if (acidsState?.disabled === false) {
      await p.typeInto(acidsInput, "5", "the acids-bases pH dilution answer");
      await p.clickExpr(`${acidsInput}.parentElement.querySelector("button")`, "Check on acids-bases a2");
      await p.waitFor(`const i = ${acidsInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the acids-bases verdict", 15000);
      const acidsVerdict = await p.evaluate(`const i = ${acidsInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(acidsVerdict.text) && /pH 5/.test(acidsVerdict.text) && !/could not be marked/.test(acidsVerdict.text) && acidsVerdict.disabled === true,
        `acids-bases: a2 is submitted visibly, marked correct, and shows the new pH ("${String(acidsVerdict.text).slice(0, 100)}")`);
    }

    // ── the analysis-tests Rf calculation through the page ───────────────────
    // The key is 0.50: spot 4.5 cm ÷ solvent front 9.0 cm. Typing the key and
    // seeing the model answer proves the visible assessment reaches the server's
    // marking path; the contract loop above proves the test sequence paints.
    section("Analysis-tests' Rf calculation is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/chemistry/analysis-tests`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored analysis-tests lesson", 30000);
    await openCheckItem('input[id="analysis-tests-a2"]', "the assessment step");
    const analysisInput = `document.querySelector('input[id="analysis-tests-a2"]')`;
    const analysisState = await p.evaluate(`const i = ${analysisInput}; return i ? { disabled: i.disabled } : null;`);
    check(analysisState?.disabled === false,
      `analysis-tests: the visible assessment input is present and enabled (${analysisState?.disabled ?? "missing"})`);
    if (analysisState?.disabled === false) {
      await p.typeInto(analysisInput, "0.5", "the analysis-tests Rf answer");
      await p.clickExpr(`${analysisInput}.parentElement.querySelector("button")`, "Check on analysis-tests a2");
      await p.waitFor(`const i = ${analysisInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the analysis-tests verdict", 15000);
      const analysisVerdict = await p.evaluate(`const i = ${analysisInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(analysisVerdict.text) && /0\.50/.test(analysisVerdict.text) && !/could not be marked/.test(analysisVerdict.text) && analysisVerdict.disabled === true,
        `analysis-tests: a2 is submitted visibly, marked correct, and shows the Rf value ("${String(analysisVerdict.text).slice(0, 100)}")`);
    }

    // ── the covalent-bonding shared-electron count through the page ─────────
    // The key is 6: N≡N is three shared pairs, each pair two electrons. A single
    // visible submission proves the assessment control reaches the server's
    // marking path; the contract loop above proves the bonding model paints.
    section("Covalent-bonding's shared-electron count is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/chemistry/covalent-bonding`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored covalent-bonding lesson", 30000);
    await openCheckItem('input[id="covalent-bonding-a2"]', "the assessment step");
    const covalentInput = `document.querySelector('input[id="covalent-bonding-a2"]')`;
    const covalentState = await p.evaluate(`const i = ${covalentInput}; return i ? { disabled: i.disabled } : null;`);
    check(covalentState?.disabled === false,
      `covalent-bonding: the visible assessment input is present and enabled (${covalentState?.disabled ?? "missing"})`);
    if (covalentState?.disabled === false) {
      await p.typeInto(covalentInput, "6", "the covalent-bonding shared-electron answer");
      await p.clickExpr(`${covalentInput}.parentElement.querySelector("button")`, "Check on covalent-bonding a2");
      await p.waitFor(`const i = ${covalentInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the covalent-bonding verdict", 15000);
      const covalentVerdict = await p.evaluate(`const i = ${covalentInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(covalentVerdict.text) && /\b6\b/.test(covalentVerdict.text) && !/could not be marked/.test(covalentVerdict.text) && covalentVerdict.disabled === true,
        `covalent-bonding: a2 is submitted visibly, marked correct, and shows the shared-electron count ("${String(covalentVerdict.text).slice(0, 100)}")`);
    }

    // ── the electrolysis charge calculation through the page ───────────────
    // The key is 600 C: 2.0 A × 5.0 min, with the minutes converted to 300 s.
    // A visible submission proves the numerical marking path, not just that the
    // teaching text paints.
    section("Electrolysis' charge calculation is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/chemistry/electrolysis`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored electrolysis lesson", 30000);
    await openCheckItem('input[id="electrolysis-a2"]', "the assessment step");
    const electrolysisInput = `document.querySelector('input[id="electrolysis-a2"]')`;
    const electrolysisState = await p.evaluate(`const i = ${electrolysisInput}; return i ? { disabled: i.disabled } : null;`);
    check(electrolysisState?.disabled === false,
      `electrolysis: the visible assessment input is present and enabled (${electrolysisState?.disabled ?? "missing"})`);
    if (electrolysisState?.disabled === false) {
      await p.typeInto(electrolysisInput, "600", "the electrolysis charge answer");
      await p.clickExpr(`${electrolysisInput}.parentElement.querySelector("button")`, "Check on electrolysis a2");
      await p.waitFor(`const i = ${electrolysisInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the electrolysis verdict", 15000);
      const electrolysisVerdict = await p.evaluate(`const i = ${electrolysisInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(electrolysisVerdict.text) && /\b600\b/.test(electrolysisVerdict.text) && !/could not be marked/.test(electrolysisVerdict.text) && electrolysisVerdict.disabled === true,
        `electrolysis: a2 is submitted visibly, marked correct, and shows the charge ("${String(electrolysisVerdict.text).slice(0, 100)}")`);
    }

    // ── the oxide-ion electron count through the page ──────────────────────
    // The key is 10: oxygen has 8 electrons, and O²⁻ has gained 2. A visible
    // submission proves this lesson's assessment control reaches the server's
    // marking path, not only that its teaching text paints.
    section("Ionic-bonding's oxide-ion electron count is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/chemistry/ionic-bonding`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored ionic-bonding lesson", 30000);
    await openCheckItem('input[id="ionic-bonding-a2"]', "the assessment step");
    const ionicInput = `document.querySelector('input[id="ionic-bonding-a2"]')`;
    const ionicState = await p.evaluate(`const i = ${ionicInput}; return i ? { disabled: i.disabled } : null;`);
    check(ionicState?.disabled === false,
      `ionic-bonding: the visible assessment input is present and enabled (${ionicState?.disabled ?? "missing"})`);
    if (ionicState?.disabled === false) {
      await p.typeInto(ionicInput, "10", "the ionic-bonding oxide-ion electron count");
      await p.clickExpr(`${ionicInput}.parentElement.querySelector("button")`, "Check on ionic-bonding a2");
      await p.waitFor(`const i = ${ionicInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the ionic-bonding verdict", 15000);
      const ionicVerdict = await p.evaluate(`const i = ${ionicInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(ionicVerdict.text) && /\b10\b/.test(ionicVerdict.text) && !/could not be marked/.test(ionicVerdict.text) && ionicVerdict.disabled === true,
        `ionic-bonding: a2 is submitted visibly, marked correct, and shows 10 ("${String(ionicVerdict.text).slice(0, 100)}")`);
    }

    // ── the aluminium electron count through the page ──────────────────────
    // The key is 3: aluminium is 2, 8, 3, so the simple metallic model
    // contributes three outer electrons per atom. A visible submission proves
    // the lesson's assessment control reaches the server's marking path.
    section("Metallic-bonding's aluminium electron count is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/chemistry/metallic-bonding`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored metallic-bonding lesson", 30000);
    await openCheckItem('input[id="metallic-bonding-a2"]', "the assessment step");
    const metallicInput = `document.querySelector('input[id="metallic-bonding-a2"]')`;
    const metallicState = await p.evaluate(`const i = ${metallicInput}; return i ? { disabled: i.disabled } : null;`);
    check(metallicState?.disabled === false,
      `metallic-bonding: the visible assessment input is present and enabled (${metallicState?.disabled ?? "missing"})`);
    if (metallicState?.disabled === false) {
      await p.typeInto(metallicInput, "3", "the metallic-bonding aluminium electron count");
      await p.clickExpr(`${metallicInput}.parentElement.querySelector("button")`, "Check on metallic-bonding a2");
      await p.waitFor(`const i = ${metallicInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the metallic-bonding verdict", 15000);
      const metallicVerdict = await p.evaluate(`const i = ${metallicInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(metallicVerdict.text) && /\b3\b/.test(metallicVerdict.text) && !/could not be marked/.test(metallicVerdict.text) && metallicVerdict.disabled === true,
        `metallic-bonding: a2 is submitted visibly, marked correct, and shows 3 ("${String(metallicVerdict.text).slice(0, 100)}")`);
    }

    // ── the solution amount through the page ───────────────────────────────
    // The key is 0.0100 mol: 40.0 cm³ = 0.0400 dm³, and 0.250 × 0.0400 =
    // 0.0100. The walk used to type 0.0025, the answer to a different item, and
    // then waited for a correct verdict the page rightly refused.
    section("Moles-calcs' solution amount is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/chemistry/moles-calcs`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored moles-calcs lesson", 30000);
    await openCheckItem('input[id="moles-calcs-a2"]', "the assessment step");
    const molesInput = `document.querySelector('input[id="moles-calcs-a2"]')`;
    const molesState = await p.evaluate(`const i = ${molesInput}; return i ? { disabled: i.disabled } : null;`);
    check(molesState?.disabled === false,
      `moles-calcs: the visible assessment input is present and enabled (${molesState?.disabled ?? "missing"})`);
    if (molesState?.disabled === false) {
      await p.typeInto(molesInput, "0.01 mol", "the moles-calcs solution amount");
      await p.clickExpr(`${molesInput}.parentElement.querySelector("button")`, "Check on moles-calcs a2");
      await p.waitFor(`const i = ${molesInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the moles-calcs verdict", 15000);
      const molesVerdict = await p.evaluate(`const i = ${molesInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(molesVerdict.text) && /0\.01/.test(molesVerdict.text) && !/could not be marked/.test(molesVerdict.text) && molesVerdict.disabled === true,
        `moles-calcs: a2 is submitted visibly, marked correct, and shows 0.0025 ("${String(molesVerdict.text).slice(0, 100)}")`);
    }

    // ── the alkene name and formula through the page ────────────────────────
    // Propene is the three-carbon alkene. This checks the homologous-series
    // count and the short-answer path, not just the multiple-choice bank.
    section("Organic-intro's alkene name is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/chemistry/organic-intro`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored organic-intro lesson", 30000);
    await openCheckItem('input[id="organic-intro-a2"]', "the assessment step");
    const organicInput = `document.querySelector('input[id="organic-intro-a2"]')`;
    const organicState = await p.evaluate(`const i = ${organicInput}; return i ? { disabled: i.disabled } : null;`);
    check(organicState?.disabled === false,
      `organic-intro: the visible assessment input is present and enabled (${organicState?.disabled ?? "missing"})`);
    if (organicState?.disabled === false) {
      await p.typeInto(organicInput, "propene, C3H6", "the organic-intro alkene answer");
      await p.clickExpr(`${organicInput}.parentElement.querySelector("button")`, "Check on organic-intro a2");
      await p.waitFor(`const i = ${organicInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the organic-intro verdict", 15000);
      const organicVerdict = await p.evaluate(`const i = ${organicInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(organicVerdict.text) && /propene/i.test(organicVerdict.text) && !/could not be marked/.test(organicVerdict.text) && organicVerdict.disabled === true,
        `organic-intro: a2 is submitted visibly, marked correct, and shows propene ("${String(organicVerdict.text).slice(0, 100)}")`);
    }

    // ── the rates-reaction calculation through the page ─────────────────────
    // The visible item has a deterministic key, so this proves the authored
    // lesson's server-marked path rather than only that its prose paints.
    section("Rates-reaction's mean rate is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/chemistry/rates-reaction`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored rates-reaction lesson", 30000);
    await openCheckItem('input[id="rates-reaction-a1"]', "the assessment step");
    const ratesInput = `document.querySelector('input[id="rates-reaction-a1"]')`;
    const ratesState = await p.evaluate(`const i = ${ratesInput}; return i ? { disabled: i.disabled } : null;`);
    check(ratesState?.disabled === false,
      `rates-reaction: the visible assessment input is present and enabled (${ratesState?.disabled ?? "missing"})`);
    if (ratesState?.disabled === false) {
      await p.typeInto(ratesInput, "0.0040 g/s", "the rates-reaction rate answer");
      await p.clickExpr(`${ratesInput}.parentElement.querySelector("button")`, "Check on rates-reaction a1");
      await p.waitFor(`const i = ${ratesInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the rates-reaction verdict", 15000);
      const ratesVerdict = await p.evaluate(`const i = ${ratesInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(ratesVerdict.text) && /0\.0040/.test(ratesVerdict.text) && !/could not be marked/.test(ratesVerdict.text) && ratesVerdict.disabled === true,
        `rates-reaction: a1 is submitted visibly, marked correct, and shows the rate ("${String(ratesVerdict.text).slice(0, 100)}")`);
    }

    // ── the equilibrium-constant calculation through the page ──────────────
    // The key is 0.020: [PCl3][Cl2] / [PCl5] = 0.10 × 0.10 / 0.50. A visible
    // submission proves the numeric assessment path, not only that the
    // equilibrium teaching paints.
    section("Equilibria' Kc calculation is marked by the server");
    await viewport(1280, 900);
    await goto(`${BASE}/learn/chemistry/equilibria`);
    await p.waitFor(`return !!document.querySelector(".authored-lesson");`, "the authored equilibria lesson", 30000);
    await openCheckItem('input[id="equilibria-a2"]', "the assessment step");
    const equilibriaInput = `document.querySelector('input[id="equilibria-a2"]')`;
    const equilibriaState = await p.evaluate(`const i = ${equilibriaInput}; return i ? { disabled: i.disabled } : null;`);
    check(equilibriaState?.disabled === false,
      `equilibria: the visible assessment input is present and enabled (${equilibriaState?.disabled ?? "missing"})`);
    if (equilibriaState?.disabled === false) {
      await p.typeInto(equilibriaInput, "0.020 mol/dm³", "the equilibria Kc answer");
      await p.clickExpr(`${equilibriaInput}.parentElement.querySelector("button")`, "Check on equilibria a2");
      await p.waitFor(`const i = ${equilibriaInput}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, "the equilibria verdict", 15000);
      const equilibriaVerdict = await p.evaluate(`const i = ${equilibriaInput}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(equilibriaVerdict.text) && /\b0\.020\b/.test(equilibriaVerdict.text) && !/could not be marked/.test(equilibriaVerdict.text) && equilibriaVerdict.disabled === true,
        `equilibria: a2 is submitted visibly, marked correct, and shows Kc ("${String(equilibriaVerdict.text).slice(0, 100)}")`);
    }

    // ── the gap tranche's visible short answers, through the page ───────────
    // Each lesson authored to close an outline gap is submitted through its
    // real assessment control, not only checked as a module or painted as
    // prose. The key is the lesson's own first short answer; a wrong key here
    // means the visible form is not reaching the server's marking path.
    section("Every gap lesson's short answer is marked by the server");
    for (const [concept, subject, answer] of GAP_ASSESSMENTS) {
      await viewport(1280, 900);
      await goto(`${BASE}/learn/${subject}/${concept}`);
      await p.waitFor(`return !!document.querySelector(".authored-lesson");`, `the authored ${concept} lesson`, 30000);
      await openCheckItem(`input[id="${concept}-a1"]`, "the assessment step");
      const input = `document.querySelector('input[id="${concept}-a1"]')`;
      const state = await p.evaluate(`const i = ${input}; return i ? { disabled: i.disabled } : null;`);
      if (answer === null) {
        // NO KEY, NO INPUT. This lesson's a1 is marked against criteria, so the
        // page shows the prompt and the marking, not a box to submit. The walk
        // records that shape instead of claiming an input is missing.
        check(state === null, `${concept}: a1 is marked against criteria, so no server-marked input is offered (${state === null ? "none" : "an input appeared"})`);
        continue;
      }
      check(state?.disabled === false, `${concept}: a1 input is present and enabled (${state?.disabled ?? "missing"})`);
      if (state?.disabled !== false) continue;
      await p.typeInto(input, answer, `${concept} a1`);
      await p.clickExpr(`${input}.parentElement.querySelector("button")`, `Check on ${concept} a1`);
      // A REFUSED ANSWER MUST NOT TAKE THE RUN DOWN. The verdict wait used to
      // throw, which ended a 25-minute walk at the first stale key. It now
      // records the failure and moves to the next lesson, so one bad key reports
      // as one bad key instead of hiding every lesson after it.
      let recorded = true;
      try {
        await p.waitFor(`const i = ${input}; if (!i) return false; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.includes("recorded on this concept as an independent answer");`, `${concept} verdict`, 15000);
      } catch {
        recorded = false;
      }
      if (!recorded) {
        const onScreen = await p.evaluate(`const i = ${input}; if (!i) return "the input is gone"; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return row.innerText.slice(0, 140);`);
        check(false, `${concept}: a1 answered "${answer}" is marked by the server (no verdict appeared; on screen: ${JSON.stringify(onScreen)})`);
        continue;
      }
      const verdict = await p.evaluate(`const i = ${input}; let row = i; for (let n = 0; n < 2 && row.parentElement; n++) row = row.parentElement; return { text: row.innerText, disabled: i.disabled };`);
      check(/Correct/.test(verdict.text) && !/could not be marked/.test(verdict.text) && verdict.disabled === true,
        `${concept}: a1 is submitted visibly and marked correct ("${String(verdict.text).slice(0, 90)}")`);
    }

  } finally {
    try { await close(); } catch { /* already gone */ }
  }

  // THE BROWSER RESULT IS A FILE, NOT ONLY A LINE IN A TERMINAL. A later
  // checkpoint cannot truthfully say a page was measured from a transcript that
  // has scrolled away, so the walk writes the measured denominator and verdict
  // beside the catalogue it verifies.
  writeFileSync(
    new URL("../audit/lesson-browser.json", import.meta.url),
    `${JSON.stringify({
      generatedBy: "scripts/lesson-walk.mjs",
      at: new Date().toISOString(),
      command: "npm run verify:lesson",
      passed,
      failed,
      authoredLessons: AUTHORED_CONTRACT.length,
      authoredCatalogue: JSON.parse(readFileSync(new URL("../audit/lesson-catalogue.json", import.meta.url), "utf8")).totals.authored,
      allAuthoredPainted: failed === 0 && passed > 0,
      widths: [1280, 768, 375, 320],
      note: "Browser-measured authored lesson pages and plan figures. The authoredCatalogue value is checked against audit/lesson-catalogue.json; a mismatch is a stale record, not a pass.",
    }, null, 2)}\n`,
  );
  iso.assertLiveStoreUntouched("end of lesson walk");
  console.log(`\n${passed} passed, ${failed} failed`);
  if (SHOTS) console.log(`screenshots: ${SHOT_DIR}/`);
  process.exit(failed === 0 ? 0 : 1);
}

main().catch((e) => {
  console.error(`\nThe lesson walk could not finish: ${e?.message ?? e}`);
  // The stack, because a message alone sent one run hunting the product for a
  // harness bug: "reading 'mfrac'" is a line number in this file, not a lesson.
  if (e?.stack) console.error(e.stack.split("\n").slice(1, 6).join("\n"));
  process.exit(1);
});
