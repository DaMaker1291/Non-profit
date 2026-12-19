// ─────────────────────────────────────────────────────────────────────────────
// OpenMind — core domain types
// ─────────────────────────────────────────────────────────────────────────────

import type { ClassroomProfile } from "./classroom-context";

/** Subject areas OpenMind supports. */
export type SubjectId = "maths" | "physics" | "chemistry" | "biology" | "computing";

/** Stage id inside the Knowledge Genome (0 = foundations, 5 = frontier). */
export type StageId = 0 | 1 | 2 | 3 | 4 | 5;

/** Board / awarding body the student follows. Defined here (not in
 *  lib/curriculum.ts) so the country routes and the specification layer
 *  (lib/specifications.ts) cannot drift apart. */
export type BoardId =
  // South Asia
  | "cbse" | "icse" | "matric" | "state"
  // International qualifications
  | "igcse" | "cambridge" | "ib"
  // UK awarding bodies
  | "aqa" | "edexcel" | "ocr" | "wjec"
  // Africa
  | "nigerian" | "kenyan" | "caps"
  // Cameroon (lib/curricula/registry.ts): the GCE Board in the Anglophone
  // system and MINESEC in the Francophone one. Two ids rather than one, because
  // they are two awarding bodies with two examination structures, and the term
  // profile and the paper's own header derive from this id.
  | "gce" | "minesec"
  // Americas, Asia-Pacific
  | "philippine" | "bangladeshi" | "indonesian" | "brazilian" | "mexican"
  | "commoncore" | "collegeboard" | "acara" | "canadian"
  // The countries the picker has always offered and the product never had a
  // curriculum for: 51 ministries and examination councils, one id each.
  // A SHARED id is not an option here — `boardName` returns the FIRST pathway
  // that binds an id, so reusing "state" for France would have shown a French
  // learner India's "State board" label in the context strip. See
  // lib/curricula/registry.ts for the source each of these is recorded from.
  // Africa
  | "ethiopian" | "egyptian" | "moroccan" | "rwandan" | "zambian"
  | "zimsec" | "malawian" | "malian" | "senegalese" | "ivorian"
  | "nigerien" | "burkinabe" | "somali" | "sudanese"
  // Asia & Middle East
  | "vietnamese" | "turkish" | "iranian" | "afghan" | "chinese"
  | "japanese" | "korean" | "yemeni" | "iraqi" | "syrian"
  | "jordanian" | "lebanese" | "nepali" | "srilankan" | "myanmar"
  | "cambodian" | "lao" | "mongolian" | "kazakh" | "uzbek"
  // The United Arab Emirates' Ministry of Education. One id, because it is the
  // country's national awarding authority and not an emirate regulator: KHDA
  // and ADEK license and inspect private schools, they do not award the MOE
  // Grade 12 certificate.
  | "moe"
  // Europe
  | "spanish" | "french" | "german" | "italian" | "polish" | "ukrainian"
  // Americas
  | "colombian" | "argentine" | "peruvian" | "haitian" | "bolivian"
  | "ecuadorian" | "guatemalan" | "honduran" | "nicaraguan" | "salvadoran"
  | "dominican";

/** Runtime registry for the BoardId union — the single source of truth shared
 *  by the profile API, the enrolment UI and the specification layer. Without
 *  this, each call site re-listed the ids by hand and a new board could not be
 *  saved by the very API it was added for. */
export const BOARD_IDS: BoardId[] = [
  "cbse", "icse", "matric", "state",
  "igcse", "cambridge", "ib",
  "aqa", "edexcel", "ocr", "wjec",
  "nigerian", "kenyan", "caps",
  "gce", "minesec",
  "philippine", "bangladeshi", "indonesian", "brazilian", "mexican",
  "commoncore", "collegeboard", "acara", "canadian",
  // Africa
  "ethiopian", "egyptian", "moroccan", "rwandan", "zambian",
  "zimsec", "malawian", "malian", "senegalese", "ivorian",
  "nigerien", "burkinabe", "somali", "sudanese",
  // Asia & Middle East
  "vietnamese", "turkish", "iranian", "afghan", "chinese",
  "japanese", "korean", "yemeni", "iraqi", "syrian",
  "jordanian", "lebanese", "nepali", "srilankan", "myanmar",
  "cambodian", "lao", "mongolian", "kazakh", "uzbek",
  "moe",
  // Europe
  "spanish", "french", "german", "italian", "polish", "ukrainian",
  // Americas
  "colombian", "argentine", "peruvian", "haitian", "bolivian",
  "ecuadorian", "guatemalan", "honduran", "nicaraguan", "salvadoran",
  "dominican",
];

export function isBoardId(value: unknown): value is BoardId {
  return typeof value === "string" && (BOARD_IDS as string[]).includes(value);
}

// Compile-time guard: the union and the runtime list must stay in step.
type _BoardIdsExhaustive = Exclude<BoardId, (typeof BOARD_IDS)[number]>;
const _boardIdsCover: _BoardIdsExhaustive extends never ? true : never = true;
void _boardIdsCover;

/** Learning style preference the student finds most effective. */
export type LearningStyle = "visual" | "auditory" | "kinesthetic" | "reading-writing";

/** HOW A LEARNER WANTS TO BE TAUGHT, declared by the learner.
 *
 *  This is NOT chronological age, a school year, a curriculum stage, a
 *  qualification or a mastery level, and it is never derived from `birthYear`.
 *  An adult studying foundational mathematics and a child who has already
 *  mastered it can share a knowledge state while needing different teaching;
 *  conflating the two is the defect this field exists to prevent.
 *
 *  `general` is deliberately absent: it is the honest state of a lesson that
 *  has no declared audience, not an instructional stage a learner can choose.
 *  The list is the one runtime owner; the profile API, the settings screen and
 *  the lesson selector all validate against it. */
export const INSTRUCTIONAL_STAGE_IDS = [
  "early-childhood",
  "early-primary",
  "upper-primary",
  "lower-secondary",
  "upper-secondary",
  "higher-education",
  "adult-foundational",
  "adult-advanced",
  "vocational",
] as const;
export type InstructionalStageId = (typeof INSTRUCTIONAL_STAGE_IDS)[number];

/** The audience a lesson was written for. `general` means a base lesson with
 *  no validated instructional stage — not "suitable for everyone". */
export type LessonAudience = "general" | InstructionalStageId;

export function isInstructionalStageId(value: unknown): value is InstructionalStageId {
  return typeof value === "string" && (INSTRUCTIONAL_STAGE_IDS as readonly string[]).includes(value);
}

/** Dictionary keys for the stage names. Kept beside the ids so a new stage
 *  cannot be added without the type system demanding a label for it. */
export const INSTRUCTIONAL_STAGE_LABEL_KEYS: Record<InstructionalStageId, string> = {
  "early-childhood": "stage.earlyChildhood",
  "early-primary": "stage.earlyPrimary",
  "upper-primary": "stage.upperPrimary",
  "lower-secondary": "stage.lowerSecondary",
  "upper-secondary": "stage.upperSecondary",
  "higher-education": "stage.higherEducation",
  "adult-foundational": "stage.adultFoundational",
  "adult-advanced": "stage.adultAdvanced",
  "vocational": "stage.vocational",
};

export type AccountRole = "student" | "teacher" | "org";

/** A node in the Knowledge Genome: one teachable atomic concept. */
export interface Concept {
  /** Canonical id, e.g. "fractions". */
  id: string;
  subject: SubjectId;
  /** Genome stage: rough depth level used for ordering and unlocking. */
  stage: StageId;
  /** Human name (English source of truth; i18n layer overlays local names). */
  title: string;
  /** One-sentence summary. */
  blurb: string;
  /** 2–4 sentence teaching explanation shown on the lesson page. */
  lesson: string;
  /** Canonical prerequisite ids (must exist in the genome). */
  prereqs: string[];
  /** Misconception catalogues that this concept explicitly targets. */
  misconceptions?: string[];
  tags?: string[];
}

/**
 * HOW A QUESTION IS ANSWERED — the one field that decides whether a surface
 * shows a row of choices or an answer box.
 *
 * Every item in the bank before this existed was `"choice"`, so the field is
 * OPTIONAL and absent means choice: a stored question, an old pack and a new
 * draw all read the same way, and no existing generator had to change.
 *
 * A numeric item keeps its `choices` as the mark-free MCQ version of the same
 * question (the same four values, shuffled), so the diagnostic ladder, the
 * papers sampler and the static twin — which are multiple-choice instruments —
 * can keep serving a numeric concept WITHOUT handing the learner an input box
 * they cannot grade. `answerValue` is the truth; `choices` is the projection.
 */
export type ResponseKind = "choice" | "numeric" | "fraction" | "pair";

/**
 * How close a typed number must be to the canonical answer.
 *
 * A tolerance is REQUIRED for a numeric item, not defaulted: grading a typed
 * answer to the last bit of floating point would mark a learner wrong for
 * 3.14 against π, which teaches nothing except that the machine is unfair. The
 * author of the item is the only one who knows whether the answer is exact
 * (a count of iterations, a mole ratio) or approximate (a decimal computed from
 * an irrational), so the item states it rather than the grader guessing.
 */
export interface NumericTolerance {
  /** Absolute slack: |given − answer| ≤ abs. */
  abs?: number;
  /** Relative slack: |given − answer| ≤ rel × |answer| (for large magnitudes). */
  rel?: number;
  /** The unit the answer is in, shown beside the box ("cm", "g", "mol"). */
  unit?: string;
  /** How the answer should be shown when it is revealed (e.g. "0.75", "1/2").
   *  Absent = the number formatted by the shared rule. */
  display?: string;
}

/** ── A DIAGRAM, AS DATA ─────────────────────────────────────────────────────
 *
 *  Some questions cannot be asked in prose. "A pie chart shows 30° for walk"
 *  named a chart that was never drawn; "a point has x-coordinate −4 and
 *  y-coordinate 3" describes a picture; a number line is the whole method in a
 *  "5 − 18" item. Until this existed the generator could only DESCRIBE the
 *  figure, and a learner had to build it in their head before they could start.
 *
 *  The spec is deliberately DATA, not markup: a generator returns plain numbers
 *  and labels, the renderer (components/question-figure.tsx) turns them into an
 *  SVG, and the same spec survives JSON to the client, the static build and the
 *  printed pack. A generator cannot hand-write SVG, so it cannot drift from the
 *  numbers its own prompt states.
 *
 *  THE ONE RULE A GENERATOR MUST KEEP: a figure may restate the question, and
 *  it may show the tool the question is about — it may NEVER mark, label or
 *  imply the ANSWER. An item whose answer can be read off its own diagram is a
 *  broken instrument, whatever its declared difficulty says.
 *
 *  A mark's `at`, a tick or an axis value are all in the SAME units as the
 *  question's own numbers, so the figure and the stem cannot disagree. */
/** ONE MOLECULE IN A PARTICLE DIAGRAM.
 *
 *  `atoms` are element symbols, in the order they are drawn: the first is the
 *  centre of a three- or four-atom molecule, so H₂O is written ["O", "H", "H"]
 *  and not ["H", "H", "O"]. `count` is how many copies of that molecule the
 *  side of the equation contains — the coefficient, not an atom count. */
export interface ParticleMolecule {
  atoms: string[];
  count: number;
}

export type FigureSpec =
  | {
      kind: "axes"; xMin: number; xMax: number; yMin: number; yMax: number;
      /** Plotted points. A point is drawn as a POSITION, and only carries a
       *  label when the label is something the prompt already says (the
       *  origin). A point labelled with its own coordinates would BE the
       *  answer to "which coordinate pair is this?". */
      points?: AxisPoint[];
      lines?: AxisLine[];
      /** A CURVE, GIVEN AS ITS COEFFICIENTS: y = ax² + bx + c.
       *
       *  A quadratic's shape is the teaching — the roots are where it crosses
       *  the horizontal axis, the turning point sits halfway between them, and
       *  a negative discriminant is a curve that never arrives. None of those
       *  is visible in a factored expression on its own.
       *
       *  The coefficients are DATA, and every drawn point is computed from them
       *  (lib/figures.ts#parabolaLayout), so a picture cannot be drawn for a
       *  different quadratic than the one the lesson names — the failure mode a
       *  hand-written path would have, invisibly, forever.
       *
       *  FOR A LESSON, NOT FOR AN ASSESSMENT. A question generator must not emit
       *  one: the curve's crossings ARE the answer to "solve this quadratic". */
      curve?: { a: number; b: number; c: number };
      /** A RISE/RUN TRIANGLE, drawn on a line: two points on the line, and the
       *  right-angled triangle they close.
       *
       *  Gradient is `rise ÷ run`, which is a sentence until the two legs are
       *  drawn. The legs are labelled with their own lengths and NOT with the
       *  quotient: the division is the thing the lesson asks the learner to do,
       *  so printing it would answer the question the picture exists to raise. */
      gradient?: { from: [number, number]; to: [number, number]; runWord?: string; riseWord?: string };
      /** Fill the area between the curve and y = 0, for an integral. */
      shadeUnderCurve?: boolean;
      /** What each axis measures, when the drawing is teaching a relationship
       *  rather than asking for a coordinate. Optional: a question grid must not
       *  name the quantity its own prompt withholds. */
      xLabel?: string;
      yLabel?: string;
    }
  | {
      /** A SQUARE CUT INTO EQUAL SMALLER SQUARES — what a surd simplification
       *  actually says.
       *
       *  √50 = 5√2 is not a rule a learner can see: it is the claim that a square
       *  of area 50 can be tiled exactly by 25 squares of area 2, so each edge is
       *  five of them long. Drawn, the simplification IS the tiling, which is why
       *  the figure states `total` and `parts` and computes everything else.
       *
       *  A `parts` that does not tile exactly is REFUSED rather than drawn
       *  roughly (lib/figures.ts#surdSquareLayout): a ragged sliver would show a
       *  division that is not there. */
      kind: "surd-square";
      /** The big square's area — the number under the root. */
      total: number;
      /** How many equal small squares it is cut into; must be a perfect square
       *  for a picture of it to exist. */
      parts: number;
    }
  | {
      /** A CIRCLE WITH ONE SECTOR MARKED — and, optionally, cut into equal
       *  slices, which is a different claim from "this much is shaded".
       *
       *  `slices` exists for the one idea a bare sector cannot state: the SAME
       *  amount counted in different pieces. 2/3 and 4/6 are the same shading of
       *  the same circle, and a learner can only see that when the circle is
       *  actually cut into six — which is exactly the move `fraction-ops` asks
       *  them to make before adding. Adding the field rather than a new kind keeps
       *  one drawing per claim: the shading says how much, the cuts say in what. */
      kind: "pie";
      /** The sector that is marked, in degrees of the 360°. */
      sectorDegrees: number;
      label?: string;
      /** How many equal slices the WHOLE circle is divided into. Absent means
       *  the circle is undivided, which is right for an angle question and wrong
       *  for an equivalence one. */
      slices?: number;
      /** Whether the readout under the chart appends the sector's angle. True by
       *  default because a sector question turns on the number of degrees; a
       *  figure whose label already names the fraction would otherwise print
       *  `2/3 = 4/6 · 240°`, which reads as two different answers. */
      showDegrees?: boolean;
    }
  | {
      /** A BEARING: one leg from a north mark, with the angle counted
       *  CLOCKWISE from north. The arc is the direction, so "clockwise from
       *  north" is a shape rather than a rule to remember. Geometry and the
       *  three-digit label are `lib/lesson-figure.ts#rayLayout`. */
      kind: "ray";
      /** The bearing, in degrees clockwise from north. */
      bearing: number;
      /** The return leg, drawn faintly, when the lesson shows it. */
      backBearing?: number;
      /** What the leg is worth, e.g. `8 km`. Printed at its end. */
      label?: string;
    }
  | {
      /** A PLACE-VALUE GRID: one column per place, with what that place is
       *  WORTH printed above its digit. Base 2 becomes columns before it is a
       *  sum. Geometry and the printed total are `lib/lesson-figure.ts#gridLayout`. */
      kind: "grid";
      /** The digits, most significant place first. */
      digits: number[];
      /** The base the columns count in. */
      base: number;
    }
  | {
      /** A right-angled triangle, right angle at the bottom-left, drawn to
       *  SCALE from its two legs — so the picture and the numbers cannot
       *  disagree. A side whose label is `false` is the UNKNOWN and is drawn
       *  with a `?`: the figure never states what the question asks for. */
      kind: "right-triangle"; legA: number; legB: number; unit?: string;
      labelA?: boolean; labelB?: boolean; labelC?: boolean;
    }
  | {
      /** A NUMBER LINE WITH ONE JOURNEY DRAWN ON IT.
       *
       *  The arrow is the whole point. "Subtract a negative" moves RIGHT, which
       *  is the fact learners get wrong, and it is a fact about a line rather
       *  than about a rule — so the picture shows the direction and the lesson
       *  does not have to assert it. Positions come from the values, so the ticks
       *  and the arrow cannot disagree about which way it went. */
      kind: "number-line"; min: number; max: number; from: number; to: number;
    }
  | {
      /** A BALANCE: two pans holding a number of unknown BAGS and known UNIT
       *  weights each. Bags and weights are drawn as two different shapes, so
       *  "three bags and five weights" is countable rather than described.
       *
       *  The beam is drawn level, because the equation it illustrates is a claim
       *  that the two sides ARE equal; what a learner does with the picture is
       *  take the SAME thing off both pans, which is the operation the plan
       *  teaches.
       *
       *  THE PANS ARE LABELLED with what they hold (`3x + 5` and `20`), derived
       *  from the same counts the shapes are drawn from. Without the label the
       *  picture can only be read by counting — and the right pan of a real
       *  equation holds twenty weights, so counting is the one thing a learner
       *  should not have to do to see the equation the lesson is about. */
      kind: "balance";
      left: { bags: number; units: number };
      right: { bags: number; units: number };
      /** The letter a bag stands for. `x` unless the equation uses another. */
      variable?: string;
    }
  | {
      /** AN AREA MODEL: a rectangle whose width and height are each split into
       *  parts. 3(x + 4) is one band of 3 against two columns, x and 4, and each
       *  cell is labelled with the product of its two bands (`3x`, `12`) — the
       *  multiplication is drawn instead of stated.
       *
       *  `units` sets a part's PROPORTION (an x-band is one unit wide), so the
       *  shape of the rectangle is the shape of the product. */
      kind: "rectangle";
      widthParts: { units: number; label: string }[];
      heightParts: { units: number; label: string }[];
      /** Cell labels in row-major order, for a grid whose cells are entries
       *  rather than products (a matrix). Absent means each cell is the area
       *  term of its row and column. */
      cellLabels?: string[];
      /** THE CELLS THAT CARRY THE POINT, by label.
       *
       *  An area model has one thing to say per lesson, and in `completing-square`
       *  that thing is the corner you ADD: `x² + 6x` drawn as a square with two
       *  strips is missing the 3 × 3, and the 9 has to read as the new piece
       *  rather than as one of four equal cells. Cells whose label appears here
       *  are drawn filled; the label is the address, so an author emphasises a
       *  TERM and cannot accidentally emphasise a cell position. A label that
       *  appears twice (the two `3x` strips) emphasises both — that is the right
       *  reading of "these are the same term". */
      emphasis?: string[];
    }
  | {
      /** A CHEMICAL EQUATION AS PARTICLES, before and after the arrow.
       *
       *  A balanced equation is a claim about atoms, and a coefficient is a
       *  claim about molecules: 2H₂ + O₂ → 2H₂O has four H and two O on each
       *  side, but a learner who counts the formulas instead of the atoms sees
       *  "two plus one becomes two". Drawing the molecules makes the
       *  rearrangement visible and lets the counts be checked.
       *
       *  The layout computes `leftAtoms` and `rightAtoms` from the same data the
       *  drawing uses; a caption or test can therefore say what the picture
       *  shows without re-counting it by hand. */
      kind: "particles";
      left: ParticleMolecule[];
      right: ParticleMolecule[];
    }
  | {
      /** A SIMPLE SERIES CIRCUIT with an ammeter in the loop and, optionally,
       *  a voltmeter across the resistor. The drawing is schematic: it teaches
       *  the CONNECTION, not the physical layout of a lab bench. */
      kind: "circuit";
      showVoltmeter?: boolean;
    }
  | {
      /** A PLANT OR ANIMAL CELL, with numbered organelles rather than English
       *  labels. The numbers are language-neutral and the caption maps them, so
       *  a translated lesson can translate the caption without the SVG growing
       *  a second English paragraph. */
      kind: "cell";
      variant: "plant" | "animal";
    }
  | {
      /** A SINGLE ATOM, with its nucleus and occupied electron shells.
       *
       *  "Atomic number" and "electron configuration" are counts, and a count is
       *  hard to feel until it is drawn: carbon's 2,4 shells show why it forms
       *  four bonds, and sodium's 2,8,1 shows the one outer electron it loses.
       *  The layout computes every electron position from `shells`, so the
       *  picture cannot show a different configuration from the caption. */
      kind: "atom";
      symbol: string;
      protons: number;
      neutrons: number;
      /** Occupied shells, innermost first. At most three are drawn. */
      shells: number[];
    }
  | {
      /** A REACTION-ENERGY PROFILE, drawn as a schematic path: reactants on the
       *  left, products on the right, the activation-energy hill between them.
       *  `delta` is the signed enthalpy change in kJ/mol (negative = exothermic,
       *  products lower); `activation` is the forward barrier. The layout computes
       *  every y-coordinate, so the picture cannot show an exothermic reaction
       *  with products above reactants. */
      kind: "energy-profile";
      reaction: string;
      activation: number;
      delta: number;
    }
  | {
      /** A CHEMISTRY SCHEMATIC from the shared scene vocabulary.
       *
       *  These are the pictures that make a chemical relationship visible: a
       *  particle box for element/compound/mixture, the periodic table's group
       *  and period cross, electron transfer versus sharing versus a metal
       *  lattice, a mole as a count, a rate/equilibrium graph, the pH scale, an
       *  electrolysis cell, flame-test colours and a displayed organic formula.
       *  They are drawn from this data by `chemLayout`, so the renderers cannot
       *  silently draw a different relationship from the caption. */
      kind: "chem";
      variant: "particle-box" | "periodic" | "ionic" | "covalent" | "metallic" | "mole" | "chart" | "ph" | "electrolysis" | "flame" | "organic";
      /** A chart's series, in data coordinates. Used only by `variant: "chart"`. */
      series?: readonly {
        readonly points: readonly (readonly [number, number])[];
        readonly tone?: "accent" | "muted";
        readonly dashed?: boolean;
      }[];
      xMax?: number;
      yMax?: number;
    }
  | {
      /** A PROCESS, DRAWN AS BOXES AND ARROWS. Computing and biology teach
       *  sequences and branches — packets routed, blood circulated, an enzyme
       *  fitting or not — and a paragraph lists the steps without showing
       *  their order. A decision node is a diamond; an edge that travels back
       *  up the drawing is a loop, drawn around the side so it cannot be read
       *  as the next step.
       *
       *  Rows are explicit where a branch diverges and computed in array order
       *  otherwise, so a linear process needs no coordinates. Two columns are
       *  enough for every branch this vocabulary supports; a third would make
       *  a 320-px drawing unreadable, which is why `col` is 0 or 1 rather than
       *  a number. */
      kind: "flow";
      nodes: readonly {
        readonly id: string;
        readonly label: string;
        /** A second, smaller line: a value, a condition or the name of the
         *  structure. Kept separate from `label` so a diagram can be scanned
         *  without reading every word. */
        readonly detail?: string;
        readonly kind?: "start" | "process" | "decision" | "end";
        /** Zero-based vertical band. Absent means the node's array index. */
        readonly row?: number;
        readonly col?: 0 | 1;
      }[];
      edges: readonly {
        readonly from: string;
        readonly to: string;
        readonly label?: string;
      }[];
    }
  | {
      /** A DISTRIBUTION, DRAWN AS BINS RATHER THAN A LIST OF NUMBERS.
       *
       *  An average is not the shape of the data. One long bar with a short
       *  outlier bar is the fact that makes "the mean is pulled by an outlier"
       *  visible; a sentence listing 2, 4, 4, 5, 18 asks the learner to build
       *  the shape in their head. The marker positions are in bar-index units,
       *  not raw data units, so a mean can sit between two bins without the
       *  drawing pretending the bins are a continuous scale. */
      kind: "distribution";
      bins: readonly { readonly label: string; readonly count: number; readonly highlight?: boolean }[];
      markers?: readonly { readonly at: number; readonly label: string; readonly tone?: "accent" | "muted" }[];
      xLabel?: string;
      yLabel?: string;
    }
  | {
      /** A HIERARCHY: one whole, its parts, and what those parts produce.
       *
       *  Biodiversity is three LEVELS (habitat, species, genes) feeding one
       *  outcome (resilience), not a four-step process. Drawing it as a chain
       *  made the levels look sequential; this keeps the parts siblings under
       *  one root and the outcome below all three. */
      kind: "hierarchy";
      root: string;
      branches: readonly { readonly label: string; readonly detail?: string }[];
      outcome: string;
    }
  | {
      /** A CIRCLE WITH NAMED POINTS, CHORDS AND RADII — the geometry a circle
       *  theorem is about. Angles are degrees clockwise from 3 o'clock, so the
       *  point positions are data and the labels cannot drift off the rim. */
      kind: "circle";
      points: readonly { readonly angle: number; readonly label?: string; readonly tone?: "accent" | "muted" }[];
      chords?: readonly (readonly [number, number])[];
      radii?: readonly number[];
      /** Mark an angle at a point index, or at the centre, between two points. */
      angles?: readonly {
        readonly at: number | "center";
        readonly from: number;
        readonly to: number;
        readonly label?: string;
        readonly radius?: number;
      }[];
      centerLabel?: string;
      radiusLabel?: string;
    }
  | {
      /** ONE OR TWO WAVES ON A SHARED AXIS. A wave is a shape, not a formula:
       *  the distance between peaks is the wavelength, the height is the
       *  amplitude, and a second wave with a different spacing shows what
       *  changes when the medium changes. */
      kind: "wave";
      cycles: number;
      amplitude?: number;
      xLabel?: string;
      yLabel?: string;
      markers?: readonly { readonly at: number; readonly label: string }[];
      /** A measured distance along the axis, drawn as a labelled span rather
       *  than a single tick: one wavelength is the gap between two peaks. */
      spans?: readonly { readonly from: number; readonly to: number; readonly label: string }[];
      second?: { readonly cycles: number; readonly amplitude?: number; readonly label?: string };
    };

export interface AxisPoint {
  at: [number, number];
  label?: string;
  open?: boolean;
}

export interface AxisLine {
  from: [number, number];
  to: [number, number];
  label?: string;
  /** Where the label sits: at `to` (the default), `from`, or the segment's midpoint. */
  labelAt?: "start" | "middle" | "end";
  dashed?: boolean;
  /** Draw an arrowhead at `to`, for a vector, force or ray. */
  arrow?: boolean;
}

/** One generated practice question. */
export interface Question {
  id: string;
  conceptId: string;
  /** Compact difficulty 0–1. */
  difficulty: number;
  /** WHAT EACH WRONG OPTION REPRESENTS, aligned with `choices`, `""` where no
   *  note was authored. Returned with the GRADE and never with the serve
   *  (`serveView` strips it): explaining a wrong option can narrow the answer
   *  down, and a learner who reads it before choosing has been handed a hint.
   *
   *  A note is written for a distractor that stands for a real move — "you
   *  subtracted instead of adding" — and says what the learner's numbers would
   *  have been if they had made it. It never guesses WHY this learner picked it:
   *  the item is tagged with the misconception it discriminates, and the learner
   *  is told that separately. */
  choiceNotes?: string[];
  /** Prompt with $...$ maths placeholders the UI renders as-is. */
  prompt: string;
  /** Multiple-choice options; correctness via `answer`. For a numeric item these
   *  are the same values in choice form (see `responseKind`). */
  choices: string[];
  /** Index into `choices` (or index of canonical choice for type-in). */
  answer: number;
  /** Human explanation of why the answer is right. */
  explanation: string;
  /** Which misconception catalogues this question discriminates. This is the
   *  union for retrieval and targeting, not a claim that every wrong option
   *  represents that belief. */
  misconceptionTags: string[];
  /** ONE NAMED BELIEF PER OPTION, aligned with `choices`; `""` means the option
   *  is a slip, near-miss or padded distractor and MUST NOT be diagnosed as a
   *  named misconception. Grader-only, never served. */
  choiceMisconceptions?: string[];
  /** How the learner answers it. Absent = "choice". */
  responseKind?: ResponseKind;
  /** The canonical answer as a NUMBER, present exactly when
   *  `responseKind === "numeric"`. `choices[answer]` is its display form. */
  answerValue?: number;
  /** The canonical answer as a FRACTION, present exactly when
   *  `responseKind === "fraction"`. Two integers rather than a decimal, because
   *  1/3 has no exact decimal form and a learner's answer must be marked by the
   *  number it names, not by a rounded copy of it. */
  answerFraction?: { numerator: number; denominator: number };
  /** The canonical answer as a COORDINATE PAIR, present exactly when
   *  `responseKind === "pair"`. Ordered: (3, 5) and (5, 3) are different points. */
  answerPair?: { x: number; y: number };
  /** How close a typed answer must be. Required on a numeric item. */
  tolerance?: NumericTolerance;
  /** The four MCQ option VALUES, aligned with `choices` by index. Present on a
   *  numeric item so a chosen option grades by value — a learner who picks the
   *  option "0.75" and a learner who types 0.75 are the same answer, and the
   *  ledger should record them the same way. */
  choiceValues?: number[];
  /** The diagram this item needs, when it needs one — drawn above the prompt by
   *  every surface that renders a question. Absent on the majority of items (a
   *  figure the question does not use is noise, not decoration). See FigureSpec
   *  for the rule a generator must keep. */
  figure?: FigureSpec;
}

/** ONE ITEM WORKED IN FULL, for the lesson's worked example ("I do" before "you
 *  do"). It is deliberately NOT a QuestionView: a served question withholds its
 *  key, while a worked example's whole purpose is to hand it over — so the two
 *  shapes are separate types rather than one shape with a flag, or the compiler
 *  would let a served question be rendered as a solved one.
 *
 *  Declared here, not in the route: the client module and the route both need
 *  it, and a wire shape that lives in a route file drags the route's server
 *  imports into the browser bundle. */
export interface WorkedExampleView {
  conceptId: string;
  prompt: string;
  choices: string[];
  figure?: FigureSpec;
  responseKind: ResponseKind;
  /** The index of the correct choice — the point of a worked example. */
  answerIndex: number;
  /** The item's own explanation, which IS the working. */
  explanation: string;
  /** The misconception this item discriminates, when it names one. */
  misconceptionId: string | null;
}

export interface Misconception {
  id: string;
  /** Short English name, e.g. "Sign slip on negative coefficients". */
  name: string;
  /** What the student likely believes / does. */
  pattern: string;
  /** Targeted coaching note returned when this misconception is active. */
  coaching: string;
  /** Concepts where this misconception is most commonly seen. */
  concepts: string[];
}

/** Result of running a diagnostic for one concept. */
export interface ConceptScore {
  conceptId: string;
  /** Raw proportion correct (0–1). */
  correct: number;
  /** Bayesian-smoothed mastery in [0,1]. */
  mastery: number;
  asked: number;
  /** Hardest difficulty genuinely served — a claim's depth ceiling (audit
   *  P0-A). Optional so older stored results stay type-compatible. */
  cap?: number;
}

/** A diagnosed, personalised plan for one concept. */
export interface PathStep {
  conceptId: string;
  mastery: number;
  /** Ordered action list for this concept. */
  actions: PathAction[];
  /** Coaches note derived from detected misconceptions. */
  note?: string;
}

export type PathAction =
  | { kind: "prerequisite"; conceptId: string }
  | { kind: "learn"; conceptId: string }
  | { kind: "practice"; conceptId: string; count: number; difficulty: number }
  | { kind: "master"; conceptId: number | string; count: number; difficulty: number };

export interface DiagnosticResult {
  startedAt: number;
  /** Has this run FINISHED? A sitting writes its partial result after every
   *  answer so a crash cannot lose the sitting, which used to make "a run
   *  exists" and "the run is complete" the same fact — Home offered Fractions
   *  while TODAY ticked the check, and My Evidence listed one answered
   *  question as a finished diagnostic with a retake. `false` is written by
   *  every in-progress write and `true` by the finish action. `undefined` is a
   *  record from before this field existed; callers that can see the live
   *  session resolve it against that, and readers treat it as completed. */
  completed?: boolean;
  answered: number;
  asked: number;
  scores: ConceptScore[];
  gaps: ConceptScore[]; // mastery < 0.65, ordered weakest-first
  strengths: ConceptScore[]; // mastery ≥ 0.85
  misconceptions: Array<{ id: string; name: string; count: number; conceptId: string }>;
  path: PathStep[];
  /** Benchmark run type (audit P0-B): "baseline" is the first matched run on
   *  a subject's anchor concepts; "retest" is a later run on the SAME anchors
   *  with parallel-form questions (same skills, different surface numbers).
   *  Legacy/quick runs are "probe" and are excluded from gain statistics. */
  kind?: "baseline" | "retest" | "probe";
  /** Concept ids actually probed (asked > 0) — benchmark comparisons use only
   *  concepts both runs directly measured, never the inherited 0.2 priors. */
  probedConcepts?: string[];
  /** What the probe can say about DEMAND LEVEL, not just about topics.
   *  `estimate.measured === false` means not measured — a different claim from
   *  a measured 0. The estimate carries its own CONFIDENCE, because 2/2 is not
   *  6/6: a surface that shows the percentage without the confidence is
   *  over-claiming. `inBank: false` marks a skill this bank cannot produce at
   *  all (extended written response is impossible from a multiple-choice item),
   *  so the UI says so rather than letting the learner assume it was assessed.
   *  Types are imported as types only, keeping types.ts a leaf module. */
  skills?: Array<{
    skill: import("./question-bank").SkillId;
    inBank: boolean;
    /** Whether this course's questions could reach the band at all — an
     *  unmeasured band says WHY (beyond the instrument, beyond the bank, or
     *  beyond what this course's questions reach). */
    reachable: boolean;
    /** The third why, and the only one that is a fact about the SITTING rather
     *  than about the learner or the bank: this band sits below the rung the
     *  sitting's own placement opened at (`openingStageFor`), and a run that
     *  answered correctly on the way up never descended to it. Shown to the
     *  learner so a deliberately-unasked band is never read as a gap in them. */
    notAsked?: boolean;
    estimate: import("./question-bank").EvidenceEstimate;
  }>;
  /** Demand bands a later concept did NOT re-prove, because the session had
   *  already demonstrated them (lib/diagnostic.ts `startingStage`). Reported so
   *  a shorter diagnostic is visibly a decision rather than a missing half. */
  skippedBands?: Array<import("./question-bank").SkillId>;
  /** What the learner said about their own knowing during the sitting, tallied
   *  before any verdict was shown. `unsureCorrect` is the number an accuracy
   *  figure cannot express: right for now, and not yet trusted by the person who
   *  got it right. Shape declared inline because types.ts is a leaf module and
   *  must not import the evidence layer. */
  certainty?: { stated: number; unsure: number; unsureCorrect: number };
}

/** The goal-first intent a student picks before anything else ("" = skipped). */
export type IntentId = "exams" | "understand" | "project" | "code" | "competition" | "life";

/** How much data this learner has said they can spend on optional external
 *  media. This is a preference the learner sets; it is never inferred from
 *  their country, language, device or a speed test. */
export type DataPreference = "text" | "low" | "balanced" | "high";

export const DATA_PREFERENCES: readonly DataPreference[] = ["text", "low", "balanced", "high"];

/** Persisted, anonymised student profile. */
export interface StudentProfile {
  id: string;
  /** Optional display handle, chosen by the learner — never minted. No real
   *  names required; undefined falls back to a neutral greeting. Teacher
   *  flows that need an identifier use the profile id, not a fabrication. */
  handle?: string; // display handle, no real names required
  /** The school or organisation a teacher teaches at. A CLASS does not carry
   *  it: a teacher with two classes at one school would otherwise store the
   *  same name twice, and the two copies would drift. Free text, teacher-set,
   *  never required — a tutor working alone has no school and is not asked. */
  school?: string;
  country: string; // ISO-3166 alpha-2, "XX" = unspecified
  /** WHICH PART OF THAT COUNTRY, when the part itself decides the language
   *  (lib/regions.ts: Quebec, Cameroon's Anglophone regions, the Indian states).
   *  An id from `regionsFor(country)`, validated against the country at the
   *  door, so a record can never carry "quebec" on a learner in France.
   *
   *  Absent for every country whose division does not decide anything — which
   *  is most of them. It is stored because it is the learner's own answer
   *  about where they are, and re-asking it on the next visit is the behaviour
   *  a saved profile exists to avoid; it is NOT a second course selector. */
  region?: string;
  birthYear: number | null;
  /** SELF-DECLARED instructional stage (lib/types.ts#INSTRUCTIONAL_STAGE_IDS).
   *  Absent means the learner has not declared one; it does NOT mean a stage was
   *  inferred. Never set from `birthYear`, `grade`, a curriculum stage, a
   *  qualification or mastery — the profile API only writes what the learner
   *  explicitly sends, and `null` clears it. */
  instructionalStage?: InstructionalStageId;
  language: string; // interface language (menus, buttons) — BCP-47-ish tag
  /** Language explanations are taught in. Defaults to `language`. */
  teachingLang?: string;
  /** Language the student answers in. Defaults to `teachingLang`. */
  answerLang?: string;
  /** Language the student's school uses (terms kept in this language). */
  schoolLang?: string;
  /** Language the examination or assessment is sat in. This is deliberately
   *  separate from `answerLang`: a learner may be taught in Bengali, answer in
   *  Bengali and sit an English paper. */
  examLang?: string;
  /** Optional second teaching language; absent or empty means none. */
  secondaryLang?: string;
  /** Show the original-language technical term beside the translated one. */
  bilingualTerms?: boolean;
  /** The learner's own data budget for optional external media. */
  dataPreference?: DataPreference;
  /** Curriculum grade/level within their system, e.g. "Form 2". */
  grade?: string;
  /** Example context the student is familiar with (see lib/culture.ts). */
  examples?: string;
  /** Technical terms: "mixed" (English + local explanation) or "local". */
  termsMode?: "local" | "mixed";
  /** Preferred explanation length. */
  explainLen?: "short" | "full";
  /** What the learner has: textbook, worksheets, phone, internet, teacher. */
  resources?: string[];
  /** ONE SUBJECT, ONE COURSE. A learner does not sit one qualification: GCSE
   *  Maths (Foundation) alongside A-Level Physics is an ordinary combination,
   *  and a single flat `spec` cannot express it — worse, a single flat
   *  difficulty band pitches one of the two subjects at the wrong depth.
   *
   *  Keyed by subject. The flat fields below stay as the fallback so profiles
   *  enrolled before this existed keep their course, and the flat fields are
   *  also kept in step with the learner's FIRST subject (so a reader that only
   *  knows about one course — a countdown, a paper's tag — still gets a true
   *  one). Resolve through `specForProfile(profile, subject)`; never read the
   *  flat fields directly for a subject-specific decision. */
  subjectCourses?: Partial<Record<SubjectId, SubjectCourse>>;
  /** Board they follow (e.g. "cbse", "igcse"). */
  board?: BoardId;
  /** Curriculum specification being followed (lib/specifications.ts id, e.g.
   *  "uk-gcse", "in-cbse", "us-sat"). Absent = derived from country + board. */
  spec?: string;
  /** Tier within that specification (e.g. "foundation", "class10", "form4").
   *  Chooses the stage window, the difficulty band and the terminology. */
  specLevel?: string;
  /** The education system the learner follows (lib/curricula/registry.ts id,
   *  e.g. "cm-anglophone-general-secondary"). Stored only when the learner
   *  actually chose one — absent means the country's own default applies, which
   *  is the state every profile enrolled before pathways existed is in. It
   *  scopes the years and the qualification list, so it is part of the course
   *  and not a preference. */
  pathway?: string;
  /** Exam they're preparing for (e.g. "AISSCE Class 12", "KCSE Form 4"). */
  exam?: string;
  /** When that exam is sat (YYYY-MM-DD). Drives the countdown on Home and how
   *  much revision the next-step choice schedules. Absent = no date chosen. */
  examDate?: string;
  /** Minutes a day the learner can realistically study; sizes the daily plan. */
  timePerDay?: number;
  /** Set when the enrolment flow actually completed. Absent = onboarding was
   *  abandoned part-way, which the app is allowed to say out loud. */
  onboardedAt?: number;
  /** Items a diagnostic or assessment pool has already spent on this learner:
   *  item id → when it was first served. Practice items are not recorded here;
   *  re-serving a PROBE would let "you improved" mean "you remembered".
   *  Server-side only in intent, but harmless if seen — it is the learner's own
   *  record, and it is stripped by no one because it leaks nothing. */
  seenQuestions?: Record<string, number>;
  /** Learning-style preference the student finds most effective. */
  learningStyle?: LearningStyle;
  goal: string;
  /** Coarse motivation picked on the first screen; refines the dashboard. */
  intent: IntentId | "";
  subjects: SubjectId[];
  createdAt: number;
}

/** The course chosen for ONE subject: which qualification, which tier, which
 *  board, which named exam and when it is sat. Every field is optional because
 *  a learner may change one thing about one subject (the tier, say) without
 *  restating everything; anything absent falls back to the profile's flat
 *  course fields. */
export interface SubjectCourse {
  /** lib/specifications.ts id, e.g. "uk-gcse", "in-cbse", "any-independent". */
  spec?: string;
  /** Tier within that specification, e.g. "foundation", "class10", "core". */
  specLevel?: string;
  board?: BoardId;
  /** Named exam, e.g. "AISSCE Class 12", "KCSE Form 4". */
  exam?: string;
  /** YYYY-MM-DD. Drives the countdown and how much revision is scheduled. */
  examDate?: string;
}

/** An account is an email + password that owns one StudentProfile. Kept in
 *  lib/types.ts next to the profile it points at so the client and the server
 *  cannot disagree about its shape. */
export interface Account {
  /** Unique account identifier. */
  id: string;
  /** Normalised (lowercased, trimmed) — the unique key for sign-in. */
  email: string;
  /** Display name the learner typed. Never required to be a real name. */
  name: string;
  role: AccountRole;
  /** scrypt(password, salt) hex. The plain password is never stored or logged. */
  passHash: string;
  /** Per-account salt for scrypt. */
  salt: string;
  createdAt: number;
  /** Last time the account was accessed, used for activity tracking. */
  lastSeenAt: number;
  /** The learner profile this account owns (lib/types.ts ProfileState). */
  profileId: string;
  /** Honest status: TRUE only when a confirmation link was mailed to this address and came back through `/api/auth/verify`.
   *  False means "nobody has verified this address" — which is also the permanent state of a deployment with no mail key
   *  (`lib/server/mail.ts#mailConfigured`), where the UI says so rather than implying a verification step that never ran. */
  verified: boolean;
  /**
   * THE PENDING EMAIL PROOF, stored only as a scrypt hash plus its own salt —
   * exactly as the recovery code is, and for the same reason: a verification link
   * is a bearer credential, so a store holding it in the clear would make every
   * backup a way to confirm somebody else's address.
   *
   * Absent on an account with no link outstanding, and cleared in the SAME write
   * that sets `verified` (single use). The expiry rides with the hash, because a
   * link that exists without an end date is a key that never stops working. See
   * lib/server/verification.ts.
   */
  verifySalt?: string;
  verifyHash?: string;
  verifyExpiresAt?: number;
  /** Bumped on sign-out. Every session token records the epoch it was issued in, so bumping this invalidates every outstanding token for the account — which is what makes signing out a SERVER decision rather than a client courtesy. Without it, "sign out" only cleared the cookie: the token kept verifying until its 60-day expiry, so anyone who had a copy of it (a shared phone's history, a synced profile) stayed signed in. On a shared phone that is the behaviour a learner actually needs. */
  sessionEpoch?: number;
  /**
   * THE RECOVERY CODE, stored only as a scrypt hash plus its own salt.
   *
   * Why a hash rather than the code: a recovery code is a bearer credential —
   * whoever holds it can take the account over — so a store that held it in the
   * clear would make every backup, every `.openmind-data` copy and every support
   * screenshot a password-equivalent. It is minted once (lib/recovery-code.ts),
   * shown once, and rotated on use.
   *
   * Absent on accounts created before this existed: those have no recovery code
   * until they ask for one from a signed-in session, which is the honest state and
   * not an error — see `rotateRecoveryCode` in lib/server/auth.ts.
   */
  recoverySalt?: string;
  recoveryHash?: string;
  /**
   * A TEACHER-ISSUED RESET GRANT, and the reason it is not the recovery code.
   *
   * The learner who needs this is the one who has lost the printed paper, has no
   * mailbox they control, and is sitting in front of a teacher who can see them on
   * a roster. The grant is short (15 minutes), single use, and verified against its
   * own hash — so reading it aloud in a corridor is survivable, and it can never be
   * confused with the long-lived code the learner keeps.
   */
  resetSalt?: string;
  resetHash?: string;
  /** When the grant stops working. A missing or past value makes the hash inert. */
  resetExpiresAt?: number;
}

/** A read-only subset of Account — safe to send to the client without exposing
 *  password hashes, salts or recovery secrets. */
export interface PublicAccount {
  id: string;
  email: string;
  name: string;
  role: AccountRole;
  createdAt: number;
  /** Last time the account was accessed, used for activity tracking. */
  lastSeenAt: number;
  /** The learner profile this account owns. */
  profileId: string;
  /** True = a mailed link came back and proved the address. False = it was never proved
   *  (a deployment with no mail key stays here, and the UI says which). */
  verified: boolean;
}

/** One micro-diagnostic probe of a misconception (see lib/microdiag.ts).
 *  score is null until the student answers — never guessed. */
export interface MicroDiagState {
  misconceptionId: string;
  askedAt: number;
  answeredAt: number | null;
  /** 0–1: share of micro-checks passed. null = not yet answered. */
  score: number | null;
}

/** Everything the platform remembers about one learner's interaction with a concept. */
export interface ConceptProgress {
  attempts: number;
  correct: number;
  streak: number;
  mastery: number; // integrated evidence score in [0,1] — see lib/mastery.ts
  /** EWMA of graded-answer outcomes — the accuracy signal mastery integrates. */
  accuracy?: number;
  lastSeen: number;
  /** Learner testing status for this concept:
   *  metadata_only: no learner testing data
   *  outline: basic testing data exists (some attempts recorded)
   *  draft: learner testing in progress (answers being recorded)
   *  educator_reviewed: educator has reviewed test results
   *  learner_tested: sufficient learner testing data exists
   *  published: all gates pass and content is deployed
   */
  testingStatus?: "metadata_only" | "outline" | "draft" | "educator_reviewed" | "learner_tested" | "published";
  /** Misconception id -> hit count, only incremented on wrong answers. */
  misconceptions: Record<string, number>;
  /** Help level (1-4) -> times requested. Scaffolding demand is learner-model data.
   *
   *  Written by the hint endpoint itself, and — deliberately — NOT by the
   *  ledger fold: the per-answer hint count rides on the answer event, so
   *  folding it in here as well would count every hint twice. Anything that
   *  needs scaffolding demand and must survive a rebuild reads `hinted`. */
  hints?: Record<string, number>;
  /** How many of this concept's graded answers took at least one hint.
   *
   *  The fold-carried half of scaffolding demand, and the reason it exists:
   *  the level tally above is an annotation the ledger does not carry, so a
   *  rule keyed on it works for a learner answering live and goes inert for one
   *  whose work arrived from a device after working offline. This one is
   *  incremented from `answer_submitted.hints`, which the event carries and the
   *  fold replays, so the two agree wherever both are present. */
  hinted?: number;
  /** Misconception id -> recent hit/miss window (1s and 0s, recency order).
   *  Bounded by the micro-diagnostic engine's window size. */
  recentHits?: Record<string, number[]>;
  /** Misconception id -> micro-diagnostic probe result (§4–5). */
  microDiag?: Record<string, MicroDiagState>;
  /** Starter Mode (problem initiation): how often the bridge step was asked
   *  and how often the student picked the connecting concept unprompted. */
  starter?: { asked: number; correct: number };
  /** Independence evidence: prove-it answers without hints. */
  independent?: { asked: number; correct: number };
  /** Transfer evidence: harder, unfamiliar-wording answers without hints.
   *  Recorded server-side only — the serve request stages the transfer, so a
   *  client cannot claim transfer credit for an ordinary practice question. */
  transfer?: { asked: number; correct: number };
  /** Retention evidence: born only when a concept the SCHEDULER (lib/retention)
   *  said was due is retrieved hint-free, at least a day after the last evidence
   *  on it. Same-session work never counts — the answer that proves memory is
   *  the one given when the concept had genuinely aged.
   *
   *  `lastHeld` is the LATEST such recall's outcome, and it is what lets the
   *  record say "forgotten" rather than only "1 of 2": held-then-lost and
   *  lost-then-held have identical counts and opposite states. See
   *  lib/proof.ts#retentionState — the one rule that names them, and the reason
   *  the fact is kept rather than re-derived by each surface. */
  retention?: { asked: number; correct: number; lastHeld?: boolean | null };
  /** Peer teaching: explanations checked and strong ones. */
  peer?: { checks: number; strong: number };
  /** A lesson's OWN assessment items (openmind.lesson/1.0): answered and right.
   *  Kept apart from bank attempts because these items carry a deterministic key
   *  rather than a generated tolerance — mixing them would make one counter mean
   *  two different things. Absent until the learner answers one. */
  lessonCheck?: { asked: number; correct: number };
  /** Total answer time in ms (for pace evidence; count in `answers`). */
  totalMs?: number;
  answers?: number;
  /** CUMULATIVE MARKS, NOT CURRENT MASTERY. The marks awarded and available
   *  across every scheme-marked answer recorded on this concept, accumulated
   *  per attempt and rebuilt from the ledger with the same rule. They answer
   *  "how much credit has this learner earned here", not "what share of the
   *  concept do they know": two 5/6 attempts are 10 of 12, and the denominator
   *  grows with them. A surface showing a percentage must divide one by the
   *  other and call it cumulative. Optional so a record written before scheme
   *  marking still loads, and absent (not zero) for a concept never marked
   *  against a scheme. */
  marksAwarded?: number;
  marksAvailable?: number;
  /** Proctored diagnostic measurement of this concept (audit P0-A). The
   *  learner model's initial-state estimator: the claim pins to this number
   *  until enough fresh practice evidence accumulates to overturn it.
   *  `atAnswers` records how many graded answers existed when measured, so
   *  "evidence since the diagnostic" is computable without a second field. */
  diag?: { mastery: number; asked: number; correct: number; at: number; atAnswers: number };
}

/**
 * The learner model as it stood BEFORE the ledger became authoritative for
 * this learner — the one thing a replay cannot rebuild.
 *
 * Why this has to exist rather than "just replay the ledger": a learner may
 * have a real model and no ledger at all (every learner who used OpenMind
 * before the ledger did). Flipping the source of truth to a full replay would
 * silently reset their mastery to zero on their next answer, which is exactly
 * the data loss this project must not do. The base is the snapshot those
 * earlier answers produced; the projection folds every later event ON TOP of
 * it, so counts continue (13 attempts becomes 14) instead of restarting.
 *
 * It is stamped ONCE, lazily, by the first write after the cutover, and never
 * rewritten afterwards — a moving base would make the model unreproducible.
 */
export interface ProjectionBase {
  /** conceptId -> progress, as of the cutover. */
  progress: Record<string, ConceptProgress>;
  /** The mastery map (≥0.9 stamps) as of the cutover. */
  masteries: Record<string, number>;
  /** How many of the learner's ledger events (counted in the ledger's own
   *  append order) are ALREADY inside `progress`. The projection folds the
   *  suffix after this mark and nothing before it.
   *
   * A POSITION, deliberately, not a timestamp. The base is stamped at the
   * moment of a write, when the events already on the ledger are exactly the
   * ones the snapshot accounts for — so "the snapshot covers the first N" is
   * exact, while "the snapshot covers everything before time T" is a guess
   * that gets a device sync wrong in one direction or the other: an event
   * whose clock is older than a timestamp already folded would be counted
   * twice, and one that is merely listed out of order would be dropped. The
   * ledger is append-only, so a position never moves. (Deleting a learner's
   * ledger file, which only account deletion does, would invalidate it — they
   * would then need their model rebuilt from the ledger alone.) */
  ledgerMark: number;
  /** When the snapshot was taken. For disclosure only — never for the fold. */
  at: number;
  /** The PROJECTION_VERSION that produced the model from this base. */
  version: number;
  /** What the ledger demonstrably could NOT rebuild at cutover, MEASURED by
   *  reconciling the ledger against the model rather than inferred from "the
   *  model was not empty". Zero is a real and common answer; a learner whose
   *  ledger already covers their history never gets a base at all. */
  unprojected: { concepts: number; attempts: number };
}

export interface ProfileState {
  /** Ids of the learner's OWN papers (marks and concept tags only — never
   *  question text). Private to them: the route reads them owner-scoped. */
  personalPapers?: string[];
  profile: StudentProfile;
  /** Secret capability token (audit P0-E): created with the profile, checked
   *  on every write. Held in localStorage client-side; a leaked profile id
   *  alone can no longer mutate or read the learner's state. */
  secret: string;
  /** conceptId -> progress */
  progress: Record<string, ConceptProgress>;
  /** sessionKey -> DiagnosticResult (sessionKey = `${subject}:${isoDate}`) */
  diagnostics: Record<string, DiagnosticResult>;
  /** conceptId -> timestamp of last mastery (≥0.9) */
  masteries: Record<string, number>;
  /** The pre-ledger snapshot the projection folds onto (lib/replay.ts).
   *  Absent for a learner born after the cutover, whose whole history is
   *  already in the ledger — for them the projection is the ledger alone. */
  projectionBase?: ProjectionBase;
  /** Concepts directly probed by a baseline diagnostic -> timestamp (audit
   *  P0-B). The boundary between observed evidence and inferred priors. */
  observed?: Record<string, number>;
  /** The last finished learning session (lib/session.ts) — what changed and
   *  why. Persisted so Home can show the model moving rather than asking the
   *  learner to remember the previous screen. Structural only: no translated
   *  text, so one language can never be frozen into a profile.
   *  Inline type import: types.ts is the leaf module and must not gain a
   *  runtime import edge (lib/session.ts itself imports these types). */
  lastSession?: import("./session").SessionSummary;
  /** Items a MEASURING pool has already spent on this learner: item id → when
   *  it was first served (lib/question-bank.ts). Practice items are never
   *  recorded here — re-serving a probe would let "you improved" mean "you
   *  remembered", which is the most misleading thing this system could say. */
  seenQuestions?: Record<string, number>;
}

// ── Study packs (open, forkable learning resources) ─────────────────────────

/** A community-authored study resource attached to one concept.
 *  Forks are full copies with `forkOf` pointing at the parent id; the Helpful
 *  count is the community's signal for which fork rose to the top. */
export interface StudyPack {
  id: string;
  conceptId: string;
  /** BCP-47-ish tag of the pack's content language. */
  language: string;
  title: string;
  body: string;
  /** Anonymised author handle (profile id chain resolved client-side). */
  author: string;
  createdAt: number;
  helpful: number;
  forkOf?: string;
}

// ── Live classroom sessions ──────────────────────────────────────────────────
// A live session belongs to ONE class and is controlled by that class's
// OWNING teacher account. It stores the activity and its question so every
// pupil is answering the same item, and it stores submissions so a teacher can
// see participation. The answers themselves are also written to each learner's
// ordinary evidence ledger — this record is the room's state, not a second
// learning record.

export type ClassroomSessionStatus = "live" | "paused" | "ended";

export interface ClassroomParticipant {
  learnerId: string;
  handle: string;
  joinedAt: number;
  lastSeenAt: number;
}

/** A person's verdict on one answer. `unmarked` means only the computer has
 *  marked it; `reviewed` means the teacher marked it but has not sent it back;
 *  `returned` means the pupil can read it. A returned review is what makes
 *  "feedback available" true. */
export type ClassroomReviewState = "unmarked" | "reviewed" | "returned";

export interface ClassroomSubmission {
  learnerId: string;
  handle: string;
  activityVersion: number;
  questionId: string;
  submissionId: string;
  choiceIndex: number;
  correct: boolean;
  at: number;
  /** The mark a PERSON gave. Absent until a teacher reviews the answer, so the
   *  computer's `correct` is never dressed as a teacher's decision. */
  awarded?: number;
  /** Marks available for this item. Absent on records written before teacher
   *  review existed; the view defaults it to 1, which is what a choice item is
   *  worth. */
  marks?: number;
  /** The teacher's own words. Free text, bounded at the route. */
  feedback?: string;
  reviewState?: ClassroomReviewState;
  reviewedAt?: number;
  /** The TEACHER ACCOUNT that reviewed it — an audit trail, not a pupil field. */
  reviewedBy?: string;
  /** An activity the teacher chose for the pupil next. Must be a concept this
   *  class may be taught; the route refuses anything else. */
  followUpConceptId?: string;
}

export interface ClassroomActivity {
  version: number;
  conceptId: string;
  conceptTitle: string;
  /** The full generated item. The API NEVER sends the key or the explanation
   *  before a pupil has submitted; the view below is the only wire shape. */
  question: Question;
  publishedAt: number;
  submissionsOpen: boolean;
}

export interface ClassroomSession {
  id: string;
  clsId: string;
  className: string;
  teacherAccountId: string;
  teacherId: string;
  status: ClassroomSessionStatus;
  /** Monotonic event/version counter. Every state transition increments it, so
   *  an SSE client can tell a real update from a repeated snapshot. */
  version: number;
  activity: ClassroomActivity | null;
  participants: ClassroomParticipant[];
  /** Append-only history across activities, bounded by the store. */
  submissions: ClassroomSubmission[];
  startedAt: number;
  updatedAt: number;
  endedAt?: number;
}

export interface ClassroomActivityView {
  version: number;
  conceptId: string;
  conceptTitle: string;
  questionId: string;
  prompt: string;
  choices: string[];
  figure?: import("./types").FigureSpec;
  publishedAt: number;
  submissionsOpen: boolean;
}

export interface ClassroomParticipantView {
  handle: string;
  joinedAt: number;
  lastSeenAt: number;
  submitted: boolean;
  correct: boolean | null;
  /** Present only to the teacher: the record they are marking, the answer it
   *  holds, and the mark and note they have already written. A pupil never
   *  receives a peer row, and the id is what the review action names — never a
   *  handle, which a roster can hold two of. */
  submissionId?: string | null;
  choiceIndex?: number | null;
  awarded?: number;
  marks?: number;
  feedback?: string | null;
  reviewState?: ClassroomReviewState;
  /** What the teacher chose for this pupil next, so the review panel shows
   *  the follow-up already set instead of a blank picker on a second visit. */
  followUpConceptId?: string | null;
}

export interface ClassroomSubmissionView {
  submissionId: string;
  activityVersion: number;
  choiceIndex: number;
  correct: boolean;
  at: number;
  /** The mark that counts: the teacher's when a person has reviewed it, else
   *  the computer's. `markSource` says which, so a screen cannot imply a
   *  person agreed when only the computer has marked. */
  awarded: number;
  marks: number;
  markSource: "computer" | "teacher";
  reviewState: ClassroomReviewState;
  /** The teacher's note, shown to the pupil only once it is returned. */
  feedback: string | null;
  reviewedAt: number | null;
  followUpConceptId: string | null;
  /** The correct option, revealed to the pupil ONLY after their own answer
   *  exists. Before submission the key is not in the wire shape at all. */
  correctChoiceIndex: number;
}

export interface ClassroomSessionView {
  id: string;
  clsId: string;
  className: string;
  status: ClassroomSessionStatus;
  version: number;
  activity: ClassroomActivityView | null;
  /** Who the caller is in this room. */
  me: {
    learnerId: string | null;
    handle: string | null;
    joined: boolean;
    submission: ClassroomSubmissionView | null;
  };
  /** The teacher gets every participant; a pupil sees only their own row. */
  participants: ClassroomParticipantView[];
  /** `reviewed` counts answers a person has marked. It is separate from
   *  `correct`, which is the computer's count: a class can be 8 correct and
   *  0 reviewed. */
  counts: { participants: number; submitted: number; correct: number; reviewed: number };
  canControl: boolean;
  startedAt: number;
  updatedAt: number;
  endedAt?: number;
  /** Present only to the owning teacher, after an activity is published. */
  answerIndex?: number;
  explanation?: string;
}

// ── Study rooms & classes ───────────────────────────────────────────────────

export interface RoomMessage {
  id: string;
  author: string;
  text: string;
  at: number;
  /** The tutor's reply to this message, when there is one. */
  tutorReply?: string;
  /** WHO wrote that reply: a configured model, or the offline engine. Stored
   *  with the message so the disclosure survives a reload and can never be
   *  reconstructed wrongly — a fallback reply must never read as AI. */
  tutorSource?: "ai" | "offline";
  /** The i18n key the room renders to say who answered. */
  tutorLabelKey?: string;
  /** Why a model did not answer (no_key, provider_error, timeout, malformed,
   *  or no_focus when the room had no concept to ground a turn in). */
  tutorUnavailable?: string | null;
  /** The concept the turn was grounded in — null when the room had none and
   *  the tutor had to ask which idea the learner means. */
  tutorFocus?: string | null;
}

export interface StudyRoom {
  id: string;
  name: string;
  subject: SubjectId;
  conceptIds: string[];
  language: string;
  createdBy: string;
  createdAt: number;
  /** Anonymised member handles. */
  members: string[];
  messages: RoomMessage[];
  /** Next id to hand out; rooms fork by copying and bumping `forkOf`. */
  nextMsgId: number;
  forkOf?: string;
}

/** One member's classroom credential. The PIN itself is never stored, only the
 *  scrypt hash of it, exactly as a password is handled (lib/server/store.ts
 *  #hashPassword). `failed`/`lockedUntil` live here rather than in the rate
 *  limiter's in-memory table because a lockout must survive the restart that a
 *  child will try first. */
export interface KioskCredential {
  salt: string;
  hash: string;
  issuedAt: number;
  /** Consecutive failures, reset on success. */
  failed?: number;
  /** Epoch ms before which even a CORRECT PIN is refused. */
  lockedUntil?: number;
}

export interface ClassRoster {
  id: string;
  name: string;
  teacher: string;
  joinCode: string;
  language: string;
  conceptIds: string[];
  /** handle -> per-concept aggregate mastery. Kept as the member's LAST
   *  self-report; the teacher's live view is derived from the ledger by
   *  /api/classes and lands in `live`. */
  students: Record<string, Record<string, number>>;
  /** handle -> misconceptionId -> hit count, reported alongside mastery. */
  misconceptions?: Record<string, Record<string, number>>;
  /** The learner ids that have joined, so reads can authorize by identity
   *  rather than by handle string. Optional: rosters created before this
   *  field existed authorize on the handle they do have. */
  members?: string[];
  /** handle -> the learner id that joined under it, so the live view can find
   *  a member's ledger by id instead of trusting handle uniqueness. */
  membersById?: Record<string, string>;
  /** The learner id of the teacher who created the class. It names WHOSE PROFILE
   *  the class belongs to — a display fact and the key the class is stored
   *  under. It is NOT the authority: a profile id travels with a capability
   *  secret, and a capability is what every reminder on a shared phone holds.
   *  Authority is `teacherAccountId` (lib/server/authority.ts). */
  ownerId?: string;
  /** THE ACCOUNT THAT MAY ADMINISTER THIS CLASS.
   *
   *  Recorded when a TEACHER ACCOUNT creates the class, and the only thing
   *  teacher-only doors accept. It is separate from `ownerId` on purpose: the
   *  audit measured that a learner's capability could create a class and then
   *  administer it, because every check asked "is this the owner's PROFILE?"
   *  and a capability is that profile. A profile secret proves who is asking;
   *  an account session proves what they may administer.
   *
   *  Absent on classes created before this field existed; those resolve their
   *  administrator from the creator's owning account, and a class whose creator
   *  has no account is administrable by nobody (409 class_has_no_teacher_account)
   *  rather than being handed to whoever presents a capability. */
  teacherAccountId?: string;
  /** Additional teaching ACCOUNTS allowed to administer this class. The owner
   *  invites them by email and may remove them; a co-teacher has the same
   *  class-management authority as the owner except for ownership itself
   *  (inviting/removing co-teachers). Account ids, not profile ids, for the same
   *  reason `teacherAccountId` is an account id: a profile capability proves
   *  identity, never authority. */
  coTeacherAccountIds?: string[];
  /** Class administration metadata. Optional throughout: a roster created
   *  before these fields existed remains valid, and the teacher console shows
   *  only what is actually declared. */
  school?: string;
  academicYear?: string;
  yearGroup?: string;
  description?: string;
  colour?: string;
  /** The join code's lifecycle. `joinCode` remains the active value only while
   *  it is neither revoked nor expired; a rotation replaces it in place. */
  joinCodeCreatedAt?: number;
  joinCodeExpiresAt?: number;
  joinCodeRevokedAt?: number;
  /** CLASSROOM CREDENTIALS, keyed by the learner's profile id — one entry per
   *  member whose access is a PIN rather than a stored capability.
   *
   *  A supervised classroom cannot keep 40 permanent bearer secrets on three
   *  handsets (see the shared-device audit): anyone holding the phone would hold
   *  every learner. The teacher issues a PIN; the server keeps only its scrypt
   *  hash and hands back a short-lived session instead. Deleting the entry is how
   *  a teacher revokes a PIN. */
  kiosk?: Record<string, KioskCredential>;
  /** The subject this class is taught, declared when it is created. Optional
   *  so rosters that predate the field keep working: the subject is then
   *  inferred from the concepts they carry (lib/teacher-plan#classSubject).
   *  Assigned work is drawn ONLY from the declared curriculum. */
  subject?: SubjectId;
  /** The course (specification) the class is taught, when the teacher names
   *  one. Null/absent means the class's whole subject curriculum is assignable.
   *
   *  Declared where the class is created, or set later on the class itself
   *  (`POST /api/classes {action:"update"}`), and validated the way a learner's
   *  course is: a qualification the subject is not part of is REFUSED BY NAME
   *  rather than dropped. It is what makes two classes of one subject at
   *  different qualifications different objects — the work that may be set
   *  (lib/server/assignment-view#assignableConcepts) and the week's plan
   *  (lib/teacher-plan) are both drawn from it. */
  specificationId?: string | null;
  /** THE TIER THIS CLASS SITS, for its declared subject and course.
   *
   *  Separate from `specificationId` because a qualification is not a course: a
   *  GCSE class is Foundation or Higher, and that choice must be the TEACHER'S.
   *  It used to be minted for provisioned learners as `spec.levels[0]` —
   *  Foundation for the GCSE — so a class taught Higher was enrolled at
   *  Foundation by an array index. Absent means the teacher has not finished
   *  configuring the class; assignments and kiosk practice then refuse and name
   *  the missing choice rather than guessing one. */
  levelId?: string | null;
  /** Work the teacher has set for the class. It lives on the roster because it
   *  IS class state, not a parallel store — and every number the teacher later
   *  reads about a member's progress is derived from that member's own evidence
   *  ledger (lib/server/assignment-view), never a counter kept here. */
  assignments?: Assignment[];
  createdAt: number;

  /** THE ROOM THIS CLASS IS TAUGHT IN, as its teacher declared it — class size,
   *  devices, connectivity, power, materials, languages and access needs.
   *
   *  It lives on the class because it is true of the class: one teacher may
   *  teach a 42-pupil room with no devices and a 12-pupil room with one each in
   *  the same week. Absent means nothing has been declared, which is different
   *  from "no devices": the plan then says what it assumed rather than printing
   *  a fact nobody gave (lib/classroom-context.ts). */
  classroom?: ClassroomProfile;
  /** HANDLE -> WORKING RUNG (0–5), set by the class's teacher from the
   *  right-level screen. This is the SERVER's copy, and it exists because the
   *  first version kept it in the teacher's browser: a level that lives on one
   *  device cannot change what a child is taught, so the feature informed a
   *  human and left `/api/next` serving grade-level content.
   *
   *  `number`, not the engine's `RungLevel` union, because this is a STORED
   *  field read back from JSON: a value outside 0–5 must be treatable as absent
   *  rather than trusted. `lib/right-level-serve#normalizeClassLevels` is the
   *  one place that validates it on the way in, and the resolver re-checks on
   *  the way out. Absent means the teacher has not placed the class, which is
   *  different from rung 0. */
  levels?: Record<string, number>;
  /** When the levels were last set, so a stale placement is visible rather than
   *  silently treated as current. */
  levelsUpdatedAt?: number;
  /** The lesson the teacher is preparing for this class. A teacher who leaves
   *  the setup flow and comes back on another device lands on the lesson they
   *  chose, not on an empty picker. */
  focusConceptId?: string | null;

  /** The teacher's live view of each member, DERIVED SERVER-SIDE from that
   *  member's own evidence ledger (present on reads, never stored). The stored
   *  `students`/`misconceptions` fields are the member's last self-report and
   *  are what `live` exists to supersede — the two are kept apart so a claim
   *  and a measurement can never be mistaken for each other. */
  live?: Record<string, ClassMemberLive>;
}

/** The publication state of an assignment. `draft` is visible only to the
 *  teacher; `scheduled` becomes visible at `releaseAt`; `closed` stops new work
 *  without deleting the evidence already recorded. Legacy records have no
 *  state and are treated as published. */
export type AssignmentState = "draft" | "scheduled" | "published" | "closed";

/** Work a teacher has set for a class: a set of concepts and a deadline.
 *
 *  This is a real state transition on the class (POST /api/assignments), not a
 *  decorative list — but it deliberately stores NO progress. Whether a member
 *  has done it, how accurately, which assigned concept is their weakness and
 *  which misconceptions their wrong answers carried are all DERIVED from the
 *  member's own evidence ledger, over the window that opens when this record's
 *  `createdAt` is stamped. A stored counter here could drift from the record;
 *  a derivation cannot. */
export interface Assignment {
  id: string;
  /** The class it was set in. */
  clsId: string;
  /** The teacher's learner id — the one authority that may change it. */
  createdBy: string;
  title: string;
  /** Publication state and the server stamp that makes a scheduled release
   *  real. `publishedAt` is the evidence window's start for work published
   *  later than it was created; absent on legacy records. */
  state?: AssignmentState;
  releaseAt?: number;
  publishedAt?: number;
  closedAt?: number;
  /** The curriculum the concepts came from, recorded at set time so a later
   *  course change cannot silently reinterpret the work. */
  subject: SubjectId;
  specificationId: string | null;
  /** The tier the work was drawn from, recorded when the class named one. The
   *  tier selects a coverage window, so it is part of the curriculum the work
   *  came from — not a display detail. Absent on work set before the field
   *  existed, and on classes that declared only a subject. */
  levelId?: string | null;
  conceptIds: string[];
  /** WHO the work is for, by the class's own row labels. Absent or empty means
   *  the WHOLE CLASS — the ordinary case, and the only shape the first version
   *  of this record had.
   *
   *  The labels are the roster's handles, and they are safe as keys because a
   *  handle is unique inside one class (lib/server/class-membership#freeHandle
   *  never rebinds one that is taken): two learners sharing a display name get
   *  two rows, and this list names the row, not the child's chosen name.
   *
   *  It is a TARGET, never a progress record — the same rule as the rest of
   *  this interface. What a targeted member did about the work is still derived
   *  from their own evidence ledger over the window (lib/server/assignment-view),
   *  and a member this list does not name does not receive the row at all. */
  targetHandles?: string[];
  /** Server clock the work was set — the window's start. An answer counts
   *  towards the assignment only if it reached the ledger at or after this. */
  createdAt: number;
  /** Deadline, server epoch ms. Never a client-supplied timestamp. */
  dueAt: number;
}

/** One member's row for one assignment, derived SERVER-SIDE from their own
 *  ledger over the assignment's window. Nothing here is stored. */
export interface AssignmentMemberProgress {
  handle: string;
  learnerId: string;
  /** Graded answers recorded on the assigned concepts since it was set. */
  answers: number;
  /** conceptId -> asked/correct/rate over the window, plus what that work
   *  PROVED. A concept the window holds no evidence on is ABSENT — unmeasured,
   *  never a zero. */
  concepts: Record<string, {
    asked: number;
    correct: number;
    rate: number;
    /** The strongest claim the window's answers on this concept earned
     *  (lib/proof.ts): retained > transfer > independent > supported, or null
     *  when every answer was wrong. Correct-with-hints is `supported` and never
     *  independence — which is the distinction a teacher needs when a class
     *  "finished" at 80%. */
    proof: import("./proof").ProofVerdict | null;
  }>;
  /** Assigned concepts with no evidence in the window: the work still owed. */
  outstanding: string[];
  /** Every assigned concept has at least one graded answer in the window. */
  complete: boolean;
  /** The weakest measured assigned concept, or null with no evidence at all. */
  weakest: { conceptId: string; rate: number } | null;
  /** Misconception ids the window's wrong answers were tagged with, with the
   *  concept each was seen on and how many carried it — the ledger's record,
   *  not a self-report and not a stored tally. */
  misconceptions: Record<string, { hits: number; conceptId: string }>;
  /** Answers already on each assigned concept BEFORE the window opened, so a
   *  teacher can tell work done for the assignment from work done before it. */
  prior: Record<string, number>;
  /** The projection algorithm the row was computed with. */
  projectionVersion: number;
}

/** Why a teacher might step in, derived from the rows — named so the reason is
 *  on screen rather than left to the reader to infer from a number. */
export interface AssignmentIntervention {
  handle: string;
  conceptId: string;
  rate: number | null;
  reason: "not_started" | "weak" | "misconception";
  misconceptionId?: string;
}

/** What the monitor reports about ONE assignment, for the teacher that owns it. */
export interface AssignmentMonitor {
  assignment: Assignment;
  className: string;
  members: AssignmentMemberProgress[];
  interventions: AssignmentIntervention[];
}

// ── THE EVIDENCE-TO-INTERVENTION LOOP (§8) ──────────────────────────────────
//
// One record connects a CLASS finding to the teacher's review of it, the
// work it was turned into, and the outcome the teacher later reads. It lives
// beside the class (the store's interventions.json), it stores NO progress
// number (everything measured is a projection of the members' own ledgers),
// and its baseline is the ledger's own append-only history split at an
// instant — never a copied snapshot that could drift.

/** The five claims a finding may make, and only these. Each names what it is
 *  and is not — the wording on every surface must follow the kind's own
 *  licence (lib/server/needs.ts's header carries the full contract). */
export type FindingKind =
  | "misconception"     // a wrong RULE the ledger recorded, shared by several
  | "weak_rate"         // observed difficulty: low unaided accuracy, no why
  | "hint_dependent"    // right with help every time — scaffolding demand
  | "prereq_gap"        // LIKELY prerequisite lever, inferred from the genome
  | "unmeasured";       // not yet measured — an absence, never a failure

export type InterventionStatus =
  | "proposed"      // awaiting the teacher's review
  | "assigned"      // the work was set; outcome still to be read
  | "declined"      // the teacher reviewed it and chose not to act — recorded
  | "resolved"      // outcome read, teacher chose the next step
  | "superseded";   // a newer proposal at the same compound key kept open

/** ONE open learning need, as derived from the class's own ledgers. Pure
 *  output of lib/server/needs.ts — never stored as a truth, only as the
 *  description of what was reviewed. */
export interface ClassNeed {
  id: string;
  clsId: string;
  conceptId: string;
  kind: FindingKind;
  misconceptionId?: string;
  /** The population, named in full. `eligible` is every student of the class;
   *  `withEvidence` have any answer on the concept inside the window;
   *  `unmeasured` have none — COUNTED, never excluded and never 0-modelled;
   *  `showing` are the learners the pattern is observed on. Every proportion
   *  a surface shows states its own denominator. */
  eligible: number;
  withEvidence: number;
  unmeasured: number;
  showing: number;
  /** The class's combined UNAIDED rate on the concept in the window, or null
   *  when nobody answered without help (which is not 0%). */
  unaidedRate: number | null;
  /** The roster handles the pattern was observed on — teacher-visible, since
   *  the finding door is teacher-only. */
  handles: string[];
  /** The event ids that produced the claim, so the review links to the ledger
   *  itself (§2) — a linkable audit, not a trust-me number. */
  evIds: string[];
  /** Too sparse to justify a class-wide conclusion at full strength. A thin
   *  finding is still inspectable; the UI says what it is rather than
   *  inflating it into a diagnosis. */
  thin: boolean;
  from: number;
  nowMs: number;
}

/** One intervention: finding → review → proposal → assignment → baseline →
 *  outcome → decision. Fields beyond the finding keys are stamped at each
 *  teacher-only transition and are never edited after. */
export interface InterventionRecord {
  id: string;
  clsId: string;
  conceptId: string;
  kind: FindingKind;
  misconceptionId?: string;
  /** The finding this review came from, frozen at proposal time — the record
   *  must not move when the ledgers move. */
  finding: ClassNeed;
  status: InterventionStatus;
  /** The INTERVENTION DEFINITION version this record was proposed under
   *  (lib/server/interventions#INTERVENTION_VERSION). Stamped, never inferred:
   *  a flow that changes later leaves old records legible as what they were. */
  version: number;
  /** The teacher who proposed/acted. Every transition is theirs alone. */
  ownerId: string;
  createdAt: number;
  /** The server instant of each transition; absent until it happens. */
  assignedAt?: number;
  declinedAt?: number;
  resolvedAt?: number;
  /** The target population: handles, as the assignment will carry them.
   *  Empty (undefined) means the whole class — the same semantics as an
   *  assignment's absent `targetHandles`. Stamped at assign, so a teacher who
   *  edits the proposal's learners is what the outcome is read over. */
  targetHandles?: string[];
  /** The concepts the assignment ACTUALLY covered, stamped at assign — a
   *  teacher may edit the proposal's idea or add practice beside it, and the
   *  change is recorded rather than inferred back out of the assignment. */
  assignedConceptIds?: string[];
  /** The idea the OUTCOME is read against, stamped at assign. Normally the
   *  finding's own concept (`conceptId`, which stays the record's stable
   *  identity whatever the teacher edits); it differs only when the teacher
   *  replaced the proposal's idea outright, and then the comparison is made on
   *  what was actually set rather than on an idea nobody was given work on. */
  objectiveId?: string;
  /** The assignment the review produced (one, not several: the record IS the
   *  link, and the door refuses a second create). */
  assignmentId?: string;
  /** WHERE THE LEDGERS WERE at approval: the baseline instant. Nothing is
   *  copied; the outcome splits each member's own append-only ledger here. */
  baseAt?: number;
  /** The teacher's next decision recorded after the outcome was read. */
  /** A short teacher own-word on a decline or a decision, capped. */
  note?: string;
  /** The teacher's next decision recorded after the outcome was read. */
  decision?: { kind: DecisionKind; at: number; note?: string };
}

/** What a teacher may choose after reading the outcome — and this list is the
 *  UI's, not a free-form dump: each option is an action the product can
 *  actually take. */
export type DecisionKind =
  | "continue_concept"    // move the class forward
  | "repeat_practice"     // more of the same targeted work
  | "address_prerequisite"// the finding suggested a lever — work it first
  | "individual_support"  // one or a few: helping closers, not class work
  | "another_diagnostic"  // measure before measuring again
  | "collect_more_evidence"; // the verdict said not enough; keep watching

/** What the teacher's roster shows about one member, derived SERVER-SIDE from
 *  that member's own evidence ledger. Nothing here is accepted from the
 *  client: the numbers are the projection's, and what the ledger has never
 *  measured reads `null` — unknown, never zero. */
export interface ClassMemberLive {
  /** The calling member's learner id — what the teacher needs to know a
   *  "joined twice under two handles" case. Never the capability secret. */
  learnerId: string;
  /** Independent-work accuracy per concept the member has evidence on:
   *  correct/asked, plus the rate. A concept with no evidence is absent. */
  concepts: Record<string, { asked: number; correct: number; rate: number }>;
  /** The member's weakest measured concept, or null with no evidence at all. */
  weakest: { conceptId: string; rate: number } | null;
  /** Misconception patterns the LEDGER recorded for this member. */
  misconceptions: Record<string, number>;
  /** Total graded answers the member's ledger holds — the "has this student
   *  actually started?" signal, and zero only when they truly have none. */
  answers: number;
  /** The projection algorithm version the numbers were computed with, so a
   *  teacher (and a test) can tell which model produced the view. */
  projectionVersion: number;
}

/**
 * ONE member's evidence IN DETAIL, for the teacher who owns the class they are
 * in — the "what can this student actually demonstrate?" screen.
 *
 * Everything here is a projection of that member's own ledger: no number is
 * stored anywhere, none is accepted from a client, and what the record has
 * never measured is ABSENT (or named in `unmeasured`) rather than scored 0.
 *
 * Deliberately NO question text and no chosen option: the ledger keeps the
 * concept, how the answer was done and what it proved — never the item. A
 * surface that showed the item would have to read the question bank, and a
 * teacher would then be reading an item this child may never have been served.
 * A suspected misconception is therefore always labelled a HYPOTHESIS: the tag
 * says which wrong answer sat on a question BUILT to probe that rule, which is
 * evidence about a possibility, not a diagnosis of a child.
 *
 * This is the draw-order shape of the read (`GET /api/classes?learner=`), and
 * it answers a question the roster's one-line row cannot: the row says a rate,
 * this says what the work proved, how it was done, and what has never been
 * asked at all. */
export interface ClassMemberEvidence {
  handle: string;
  learnerId: string;
  /** False when the class has declared no subject: there is then no course to
   *  say what this learner was EXPECTED to be measured on, so `unmeasured` is
   *  empty rather than invented from a default curriculum. */
  curriculumDeclared: boolean;
  /** The four dimensions over the member's WHOLE record, straight from the
   *  projection's own counters — the same four the learner's own evidence view
   *  bands per concept, so both surfaces are reading one fact. `null` is never
   *  measured, never 0. */
  dimensions: {
    recalled: { asked: number; correct: number } | null;
    applied: { asked: number; correct: number } | null;
    transferred: { asked: number; correct: number } | null;
    retained: { asked: number; correct: number } | null;
  };
  /** One row per concept the record holds ANY answer on, weakest first. The
   *  INDEPENDENT slice is separated from the whole count on purpose: the
   *  roster's mastery column is the independent slice, and a drawer that
   *  reported a different number for the same learner would be the one thing
   *  this view must never do. */
  concepts: Array<{
    conceptId: string;
    /** Every recorded answer on the concept, any mode, any source. */
    answers: number;
    correct: number;
    /** The independent-work slice — the roster's number. `asked: 0` means no
     *  independent work has happened, which is not the same as 0%. */
    independent: { asked: number; correct: number; rate: number };
    /** The strongest claim the concept's work earned (lib/proof.ts#
     *  strongestProof): retained > transfer > independent > supported, or null
     *  when nothing on it was right. */
    proof: import("./proof").ProofVerdict | null;
    /** The state of delayed recall for this concept (lib/proof.ts#
     *  retentionState) — a state, not a ratio, and `unmeasured` until a due
     *  review actually happened. */
    retention: import("./proof").RetentionState;
    /** Server clock of the most recent recorded answer on it. */
    lastAt: number;
  }>;
  /** Concepts of the class's OWN curriculum with no recorded answer at all.
   *  Named, so a gap in the record is not read as a gap in the learner. */
  unmeasured: string[];
  /** The member's most recent recorded answers, newest first — the evidence a
   *  teacher inspects. `hypothesisIds` are the misconception tags the SERVER
   *  put on a wrong answer, which is the only way a teacher can see what
   *  triggered a signal about this student. */
  recent: Array<{
    conceptId: string;
    at: number;
    correct: boolean;
    mode: import("./evidence").AnswerMode;
    /** The evidence source the server attributed ("practice", "retrieval", a
     *  paper, the diagnostic) — a plain string, as it crosses JSON. */
    source: string;
    hints: number;
    /** What this ONE answer proved; null for a miss, which is evidence but not
     *  an achievement. */
    proof: import("./proof").ProofVerdict | null;
    hypothesisIds: string[];
    /** A device-reported answer (lib/evidence.ts#isDeviceReported): the server
     *  did not watch it happen, and the teacher is told rather than shown an
     *  unverifiable answer as an observed one. */
    offline: boolean;
    /** Marked on paper and entered by a teacher; `observed` says whether that
     *  teacher saw the individual doing the work. */
    teacherEntered: boolean;
    observed: boolean | null;
  }>;
  /** Misconception patterns the record holds, with how many wrong answers
   *  support each and the concepts it was seen on. A HYPOTHESIS, and each one
   *  is checkable against `recent` rather than taken on trust. */
  hypotheses: Array<{ id: string; hits: number; conceptIds: string[] }>;
  /** Graded answers the member's ledger holds. */
  answers: number;
  /** The projection algorithm version the detail was computed with. */
  projectionVersion: number;
}
