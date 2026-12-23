// ─────────────────────────────────────────────────────────────────────────────
// A LESSON'S OWN DRAWINGS, COMPUTED FROM THE NUMBERS THEY TEACH.
//
// The authored lesson renderer used to carry only text: a Venn diagram was a
// sentence listing four counts, and a tree was a line of fractions. That is a
// description of a picture, not the picture. A learner who needs to see the
// overlap counted once, or the second branch change because the first counter
// was not replaced, was being asked to build the drawing in their head.
//
// These kinds are deliberately SEPARATE from lib/types.ts#FigureSpec. A
// question figure must never give away its answer (`question-figure` is
// aria-hidden and captioned from the spec); a lesson figure is teaching, so its
// caption is authored prose and it may state the counts. Sharing a union would
// let a lesson drawing leak into a question, which is the one place a figure
// must not answer the question it illustrates.
//
// Geometry lives here, pure and testable. The renderer maps these numbers to
// SVG; it does not decide where a region goes or what a path is worth.
// ─────────────────────────────────────────────────────────────────────────────

import { pieLayout, rectangleLayout, type PieLayout, type RectangleSpec } from "./figures";

/** The area model's geometry is shared with question figures, so a lesson cell
 *  cannot label `x` × `x` as `xx`. Re-exported for the lesson-figure checks and
 *  for the renderer, which call it by kind. */
export { rectangleLayout };

export const LESSON_FIGURE_KINDS = ["venn", "tree", "bar", "scatter", "number-line", "rectangle", "vertical-line", "right-triangle", "pie", "ray", "grid"] as const;
export type LessonFigureKind = (typeof LESSON_FIGURE_KINDS)[number];

/** One segment of a part-whole bar. */
export interface LessonBarPart {
  readonly label: string;
  readonly units: number;
  readonly shade?: boolean;
}

/** One bar: its segments and what the whole is. */
export interface LessonBarRow {
  readonly parts: readonly LessonBarPart[];
  readonly totalLabel?: string;
}

/** A SECTOR OF A CIRCLE, DRAWN FROM THE SAME GEOMETRY AS A QUESTION PIE.
 *
 *  A lesson may name the fraction its sector is worth ("one sixth"); a question
 *  figure must not, because that fraction is the answer. So this arm carries the
 *  same fields and calls the same `pieLayout`, and only the captioning differs.
 *  `slices` cuts the whole circle into equal pieces, which is the fact a learner
 *  needs before `θ/360` means anything. */
export type LessonPieSpec = {
  kind: "pie";
  /** The marked sector, clockwise from 12 o'clock. 360 fills the circle. */
  sectorDegrees: number;
  /** Equal cuts across the whole circle, when the lesson counts pieces. */
  slices?: number;
  /** What the sector is worth, e.g. `1/6`. */
  label?: string;
  /** False prints the label without the angle beside it. */
  showDegrees?: boolean;
};

/** A PLACE-VALUE GRID IN ANY BASE, ONE COLUMN PER PLACE.
 *
 *  "1011 in base 2" is a place-value claim, and place value is columns. The
 *  grid prints each column's place value above its digit, so 1011 reads as
 *  8 + 0 + 2 + 1 rather than as four symbols. A base-10 number uses the same
 *  layout, which is the point: only the multiplier changes. */
export type LessonGridSpec = {
  kind: "grid";
  /** The digits, most significant place first. */
  digits: readonly number[];
  /** The base the columns count in. */
  base: number;
};

export interface GridLayout {
  readonly width: number;
  readonly height: number;
  readonly base: number;
  readonly columns: readonly {
    /** The digit in this column. */
    readonly digit: number;
    /** What one unit in this column is worth, e.g. 8 for the third base-2 column. */
    readonly place: number;
    /** The contribution this column makes, digit × place. */
    readonly contribution: number;
    /** The grid cell's left edge and width, in pixels. */
    readonly x: number;
    readonly w: number;
  }[];
  /** The numeral as written, e.g. `1011`. */
  readonly numeral: string;
  /** The contributions written as a sum, e.g. `8 + 0 + 2 + 1`. */
  readonly expanded: string;
  /** What the numeral is worth in base 10. */
  readonly total: number;
}

export function gridLayout(spec: LessonGridSpec): GridLayout {
  const base = Math.max(2, Math.round(Number(spec.base) || 10));
  const digits = (spec.digits ?? []).map((d) => Math.round(Number(d) || 0));
  const cell = 56;
  const gap = 6;
  const pad = 12;
  const columns = digits.map((digit, i) => {
    const place = base ** (digits.length - 1 - i);
    return {
      digit,
      place,
      contribution: digit * place,
      x: pad + i * (cell + gap),
      w: cell,
    };
  });
  return {
    width: pad * 2 + Math.max(1, digits.length) * cell + Math.max(0, digits.length - 1) * gap,
    height: 116,
    base,
    columns,
    numeral: digits.join(""),
    expanded: columns.map((c) => String(c.contribution)).join(" + "),
    total: columns.reduce((n, c) => n + c.contribution, 0),
  };
}

/** A BEARING: ONE LINE FROM A NORTH MARK, WITH THE ANGLE COUNTED CLOCKWISE.
 *
 *  A bearing is a direction, not a point, so the picture must start at north.
 *  Three digits are a convention a learner cannot see in a number list; the
 *  arc from north to the leg is what makes "clockwise from north" a thing you
 *  can read. The optional back bearing is the return leg, drawn faintly, because
 *  the commonest slip is to forget it differs by 180°. */
export type LessonRaySpec = {
  kind: "ray";
  /** The bearing, in degrees clockwise from north. */
  bearing: number;
  /** The return leg, if the lesson shows it. */
  backBearing?: number;
  /** What the leg is worth, e.g. `8 km`. Printed at its end. */
  label?: string;
};

export interface RayLayout {
  readonly width: number;
  readonly height: number;
  readonly cx: number;
  readonly cy: number;
  /** Where north is, in pixels: the tip of the north line. */
  readonly north: [number, number];
  /** The end of the bearing line. */
  readonly leg: [number, number];
  /** The end of the return leg, when the spec asks for one. */
  readonly back?: [number, number];
  /** The angle arc, from the north line to the leg, clockwise. */
  readonly arc: {
    readonly radius: number;
    readonly from: [number, number];
    readonly to: [number, number];
    readonly largeArc: boolean;
  };
  /** The bearing as a printed label, in the three-digit convention. */
  readonly bearingText: string;
  /** Where the bearing label goes: on the arc's bisector, clear of the leg. */
  readonly bearingLabel: [number, number];
  /** Where the leg's value label goes: past its end, along its own direction. */
  readonly legLabel: [number, number];
}

export const RAY_SIDE = 240;
/** HOW FAR THE LEG REACHES, as a fraction of the frame. The first value was
 *  0.78, which put the north tip ABOVE the frame (120 − 187) and pushed the
 *  "N" and the distance label off a 320-px screen. The browser walk found it,
 *  not a geometry assertion: the angles were right all along. */
export const RAY_REACH = 0.34;
/** The bearing label's distance from the centre: inside the 0.3 arc, low enough
 *  to clear the leg's own label for every bearing the lessons draw. */
export const BEARING_LABEL_RADIUS = 26;

export function rayLayout(spec: LessonRaySpec): RayLayout {
  const cx = RAY_SIDE / 2;
  const cy = RAY_SIDE / 2;
  const reach = RAY_SIDE * RAY_REACH;
  const norm = (d: number) => ((Number(d) % 360) + 360) % 360;
  const bearing = norm(spec.bearing);
  const point = (deg: number, r: number): [number, number] => [
    cx + r * Math.sin((deg * Math.PI) / 180),
    cy - r * Math.cos((deg * Math.PI) / 180),
  ];
  const arcRadius = RAY_SIDE * 0.3;
  return {
    width: RAY_SIDE,
    height: RAY_SIDE,
    cx,
    cy,
    north: [cx, cy - reach],
    leg: point(bearing, reach),
    ...(spec.backBearing == null ? {} : { back: point(norm(spec.backBearing), reach) }),
    arc: {
      radius: arcRadius,
      from: [cx, cy - arcRadius],
      to: point(bearing, arcRadius),
      largeArc: bearing > 180,
    },
    bearingText: `${String(Math.round(bearing)).padStart(3, "0")}°`,
    // TWO LABELS, TWO PLACES. The first version put the bearing just past the
    // arc and the distance beside the leg's end, and at 320 px on a 045° bearing
    // they overlapped ("045° × 8 km" — the browser walk). The angle now sits on
    // the arc's own bisector, and the value sits past the leg along the leg.
    // The offsets are PERPENDICULAR, because two labels on one line collide at
    // 0° whatever the radius: measured, "045°" and "8 km" eight pixels apart.
    // The angle sits left of the arc's bisector, the value right of the leg.
    // INSIDE THE ARC, not outside it. Outside, the angle label reached the north
    // mark's own "N" at 320 (measured: "N × 045°"); inside, it sits between the
    // centre and the arc, where the drawing is already empty.
    // MEASURED SEPARATION, NOT HOPED-FOR. On a 035° bearing the angle label
    // (near the arc) and the distance label (past the leg) sat 21 units apart
    // vertically and collided at 320 px: "035° × 5 km". The angle now sits low
    // on the bisector, INSIDE the arc, and the distance sits past the tip with
    // a perpendicular push, so the two labels separate on both axes for a
    // bearing from 0° to 315° (the two-label case the lessons draw).
    bearingLabel: point(bearing / 2, BEARING_LABEL_RADIUS),
    legLabel: (() => {
      const at = point(bearing, reach + 22);
      const a = (bearing * Math.PI) / 180;
      return [at[0] + 22 * Math.cos(a), at[1] + 22 * Math.sin(a)];
    })(),
  };
}

/** The one owner of a pie's geometry, for lessons and questions alike. */
export function lessonPieLayout(spec: LessonPieSpec): PieLayout {
  return pieLayout({ ...spec, kind: "pie" });
}

export type LessonFigureSpec =
  | {
      /** TWO OVERLAPPING SETS, WITH THE FOUR REGIONS COUNTED. */
      kind: "venn";
      labelA: string;
      labelB: string;
      onlyA: number;
      onlyB: number;
      both: number;
      neither: number;
    }
  | {
      /** A TWO-STAGE TREE. Each first branch carries its own second branches,
       *  because that is what "without replacement" means: the second
       *  probabilities depend on which first branch was taken. A single shared
       *  second list could not draw the lesson's 3-red-2-blue bag. */
      kind: "tree";
      first: readonly {
        readonly label: string;
        readonly probability: number;
        /** How the branch is written, e.g. `3/5`. Absent renders a percentage. */
        readonly display?: string;
        readonly second: readonly {
          readonly label: string;
          readonly probability: number;
          readonly display?: string;
          /** How the whole path is written, e.g. `6/20`. */
          readonly pathDisplay?: string;
        }[];
      }[];
    }
  | {
      /** A PART-WHOLE BAR: one bar split into proportional parts, with the
       *  whole stated underneath. A ratio is a relationship between parts, so a
       *  learner should be able to COUNT the parts and see the whole they make,
       *  not only read `5 : 2` as two numbers. Internal unit ticks keep the
       *  boxes equal; the part labels say what each side is worth. */
      kind: "bar";
      /** The single-bar form. Kept for every existing lesson. */
      readonly parts?: readonly LessonBarPart[];
      /** What the whole bar is, e.g. `5 equal parts` or `£84`. */
      readonly totalLabel?: string;
      /** SEVERAL BARS, STACKED AND ALIGNED. Equivalent fractions are the reason
       *  this exists: saying "two identical bars" above a drawing of one bar is
       *  a caption that contradicts its picture. Two rows share one width, so
       *  the learner can see that the shaded halves are the same amount even
       *  though the piece count has doubled. */
      readonly rows?: readonly LessonBarRow[];
    }
  | LessonPieSpec
  | LessonRaySpec
  | LessonGridSpec
  | {
      /** A CLOUD OF PAIRED MEASUREMENTS. One point is one individual or trial,
       *  with a value on each axis. The domain is explicit because the axes are
       *  a teaching claim: a learner must see the observed range, and a line
       *  drawn outside the points is extrapolation the picture has to support.
       *  The optional line is a model fitted to the cloud, not a join-the-dots
       *  path; geometry clips it to the declared plot. */
      kind: "scatter";
      readonly xLabel: string;
      readonly yLabel: string;
      readonly xMin: number;
      readonly xMax: number;
      readonly yMin: number;
      readonly yMax: number;
      readonly points: readonly { readonly x: number; readonly y: number }[];
      readonly line?: { readonly gradient: number; readonly intercept: number };
    }
  | {
      /** A NUMBER LINE WITH NAMED POINTS AND, OPTIONALLY, ONE ARROWED MOVE.
       *
       *  Fractions, decimals, negatives, rounding and place value are all
       *  claims about POSITION, and a list of numbers does not show position.
       *  The line is the representation a learner can reason from: 0.09 is to
       *  the left of 0.10, −4 is left of 0, and subtracting a negative is a
       *  move to the right rather than a shorter move to the left.
       *
       *  Ticks and marks are separate on purpose. A tick says where the scale
       *  is; a mark says which position the lesson is about, in the lesson's own
       *  spelling (`1/8`, `3.040`, `−4`). The drawing derives every coordinate
       *  from the values, so it cannot place 3,040 to the right of 3,400. */
      kind: "number-line";
      readonly min: number;
      readonly max: number;
      /** The labelled scale. Omitted means a readable interval is chosen. */
      readonly ticks?: readonly { readonly value: number; readonly label?: string }[];
      /** The points the lesson is about. */
      readonly marks?: readonly {
        readonly value: number;
        readonly label?: string;
        readonly tone?: "accent" | "muted";
      }[];
      /** One arrowed move above the line: the operation, not another label. */
      readonly jump?: {
        readonly from: number;
        readonly to: number;
        readonly label?: string;
      };
    }
  | {
      /** THE VERTICAL-LINE TEST, DRAWN AS THE TWO CASES IT DISTINGUISHES.
       *
       * A sentence can say "a vertical line crosses twice", but the learner has
       * to build both graphs and the line in their head. These panels draw
       * y = x² and x = y² from their equations, put the SAME vertical line at
       * `probe`, and count the crossings. The verdict is computed from those
       * crossings, never authored beside the picture, so the words cannot say
       * "once" over a drawing that cuts twice. */
      kind: "vertical-line";
      /** The x-value of the vertical test line. Positive, so x = y² cuts twice. */
      readonly probe: number;
      /** Optional translated words for the computed verdict. Omitted means English. */
      readonly labels?: {
        readonly cuts?: string;
        readonly once?: string;
        readonly twice?: string;
        readonly times?: string;
        readonly isFunction?: string;
        readonly notFunction?: string;
        /** Whole translated verdict for the passing panel, e.g. "coupe une fois · une fonction". */
        readonly passText?: string;
        readonly failText?: string;
      };
    }
  | {
      /** A RIGHT TRIANGLE LABELLED FROM A CHOSEN ACUTE ANGLE.
       *
       * The side names are the teaching: the hypotenuse is opposite the right
       * angle, the opposite side faces the marked angle, and the adjacent side
       * touches it. The marked acute angle is the left-hand one; a mirrored
       * variant would need its own label room outside the frame. */
      kind: "right-triangle";
      /** Optional translated side names. Omitted means English. */
      readonly labels?: {
        readonly adjacent?: string;
        readonly opposite?: string;
        readonly hypotenuse?: string;
      };
    }
  /** AN AREA MODEL. The authored lesson's "four regions" paragraph used to be
   *  followed by an equation and no rectangle, which is a description of a
   *  picture rather than the picture. This reuses `lib/figures.ts#rectangleLayout`
   *  so the cell terms are the products of their bands (`x` × `x` is `x²`, never
   *  `xx`) and an emphasised corner is resolved from its label. The two unions
   *  stay separate: only a lesson may state the answer its drawing shows. */
  | RectangleSpec;

// ── Venn ────────────────────────────────────────────────────────────────────

export const VENN_W = 360;
export const VENN_H = 220;
export const VENN_R = 84;
export const VENN_CY = 108;
const VENN_AX = 132;
const VENN_BX = 228;

export interface VennLayout {
  width: number;
  height: number;
  circles: {
    key: "A" | "B";
    cx: number;
    cy: number;
    r: number;
    label: string;
    labelX: number;
    labelY: number;
  }[];
  regions: {
    key: "onlyA" | "onlyB" | "both" | "neither";
    x: number;
    y: number;
    count: number;
  }[];
  onlyA: number;
  onlyB: number;
  both: number;
  neither: number;
  union: number;
  total: number;
}

const countOf = (value: number): number => {
  const n = Math.round(Number(value));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export function vennLayout(spec: Extract<LessonFigureSpec, { kind: "venn" }>): VennLayout {
  const onlyA = countOf(spec.onlyA);
  const onlyB = countOf(spec.onlyB);
  const both = countOf(spec.both);
  const neither = countOf(spec.neither);
  const union = onlyA + onlyB + both;
  return {
    width: VENN_W,
    height: VENN_H,
    circles: [
      {
        key: "A", cx: VENN_AX, cy: VENN_CY, r: VENN_R,
        label: spec.labelA, labelX: VENN_AX - 56, labelY: 30,
      },
      {
        key: "B", cx: VENN_BX, cy: VENN_CY, r: VENN_R,
        label: spec.labelB, labelX: VENN_BX + 56, labelY: 30,
      },
    ],
    regions: [
      { key: "onlyA", x: VENN_AX - 48, y: VENN_CY, count: onlyA },
      { key: "onlyB", x: VENN_BX + 48, y: VENN_CY, count: onlyB },
      { key: "both", x: (VENN_AX + VENN_BX) / 2, y: VENN_CY, count: both },
      { key: "neither", x: VENN_W - 34, y: VENN_H - 18, count: neither },
    ],
    onlyA, onlyB, both, neither, union, total: union + neither,
  };
}

// ── tree ────────────────────────────────────────────────────────────────────

// WIDE ENOUGH FOR A LEAF LABEL AT THE PHONE'S TYPE SIZE. A path label is
// left-anchored at the leaf (x = 332) and reads `Blue 6/20`; at the narrow
// screen's 26-unit type it ends near x = 452, which the old 440-unit frame cut.
// The extra 30 units are drawing margin, not a bigger diagram: the tree still
// scales to the card, and the label is inside the frame it is measured against.
export const TREE_W = 470;
export const TREE_H = 270;
const TREE_ROOT_X = 24;
const TREE_FIRST_X = 178;
const TREE_LEAF_X = 332;
const TREE_TOP = 38;
const TREE_BOTTOM = 232;

export interface TreeEdge {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  label: string;
}

export interface TreePath {
  first: string;
  second: string;
  probability: number;
  label: string;
  leafX: number;
  leafY: number;
}

export interface TreeLayout {
  width: number;
  height: number;
  rootX: number;
  rootY: number;
  firstNodes: { x: number; y: number; label: string; probability: number }[];
  edges: TreeEdge[];
  paths: TreePath[];
  totalProbability: number;
}

function probabilityText(probability: number, display?: string): string {
  if (display && display.trim()) return display.trim();
  const percent = probability * 100;
  return `${Math.round(percent * 10) / 10}%`;
}

export function treeLayout(spec: Extract<LessonFigureSpec, { kind: "tree" }>): TreeLayout {
  const totalLeaves = Math.max(1, spec.first.reduce((n, branch) => n + branch.second.length, 0));
  const leafGap = totalLeaves > 1 ? (TREE_BOTTOM - TREE_TOP) / (totalLeaves - 1) : 0;
  const rootY = (TREE_TOP + TREE_BOTTOM) / 2;

  const paths: TreePath[] = [];
  const leavesByFirst: { x: number; y: number }[][] = [];
  let leafIndex = 0;
  for (const branch of spec.first) {
    const leaves: { x: number; y: number }[] = [];
    for (const next of branch.second) {
      const y = totalLeaves === 1 ? rootY : TREE_TOP + leafIndex * leafGap;
      const probability = branch.probability * next.probability;
      paths.push({
        first: branch.label,
        second: next.label,
        probability,
        label: `${next.label} ${probabilityText(probability, next.pathDisplay)}`,
        leafX: TREE_LEAF_X,
        leafY: y,
      });
      leaves.push({ x: TREE_LEAF_X, y });
      leafIndex += 1;
    }
    leavesByFirst.push(leaves);
  }

  const firstNodes = spec.first.map((branch, index) => {
    const leaves = leavesByFirst[index] ?? [];
    const y = leaves.length > 0
      ? (leaves[0].y + leaves[leaves.length - 1].y) / 2
      : totalLeaves === 1 ? rootY : TREE_TOP + (index + 0.5) * ((TREE_BOTTOM - TREE_TOP) / Math.max(1, spec.first.length));
    return {
      x: TREE_FIRST_X,
      y,
      label: `${branch.label} ${probabilityText(branch.probability, branch.display)}`,
      probability: branch.probability,
    };
  });

  const edges: TreeEdge[] = [];
  spec.first.forEach((branch, index) => {
    const first = firstNodes[index];
    edges.push({
      fromX: TREE_ROOT_X, fromY: rootY, toX: first.x, toY: first.y,
      label: probabilityText(branch.probability, branch.display),
    });
    branch.second.forEach((next, secondIndex) => {
      const leaf = leavesByFirst[index]?.[secondIndex];
      if (!leaf) return;
      edges.push({
        fromX: first.x, fromY: first.y, toX: leaf.x, toY: leaf.y,
        label: probabilityText(next.probability, next.display),
      });
    });
  });

  return {
    width: TREE_W,
    height: TREE_H,
    rootX: TREE_ROOT_X,
    rootY,
    firstNodes,
    edges,
    paths,
    totalProbability: paths.reduce((total, path) => total + path.probability, 0),
  };
}

// ── bar ─────────────────────────────────────────────────────────────────────
//
// A part-whole bar is the reusable representation behind ratio, proportion and
// percentage work. The widths are computed from the units, so the drawing can
// never say 3:2 while occupying three boxes and two boxes of a seven-box whole.

export const BAR_W = 420;
export const BAR_H = 118;
const BAR_PAD = 22;
const BAR_TOP = 44;
const BAR_THICKNESS = 38;
/** One bar plus its total label, with breathing room before the next one. */
const BAR_ROW_STEP = 94;

export interface BarLayout {
  width: number;
  height: number;
  /** The first row, kept as top-level fields for callers written before a bar
   *  could have more than one row. */
  bar: { x: number; y: number; w: number; h: number };
  total: number;
  parts: {
    label: string;
    units: number;
    shade: boolean;
    x: number;
    width: number;
    labelX: number;
  }[];
  /** Internal boundaries between equal units, including part boundaries. */
  ticks: number[];
  totalLabel: string;
  /** Every bar, top to bottom. Always at least one for a non-empty spec. */
  rows: BarRowLayout[];
}

export interface BarRowLayout {
  bar: { x: number; y: number; w: number; h: number };
  total: number;
  parts: {
    label: string;
    units: number;
    shade: boolean;
    x: number;
    width: number;
    labelX: number;
  }[];
  ticks: number[];
  totalLabel: string;
  /** Where this row's total label sits, below its bar and clear of the next. */
  totalY: number;
}

export function barLayout(spec: Extract<LessonFigureSpec, { kind: "bar" }>): BarLayout {
  const width = BAR_W - BAR_PAD * 2;
  // A row is one whole bar. `parts` is the single-row spelling every existing
  // lesson uses; `rows` is the comparison spelling. Normalising here means the
  // renderer and the checks have one shape to read, and a one-row spec cannot
  // take a different path from a two-row one.
  const specs: readonly LessonBarRow[] = spec.rows && spec.rows.length > 0
    ? spec.rows
    : [{ parts: spec.parts ?? [], totalLabel: spec.totalLabel }];
  const rows = specs.map((row, index): BarRowLayout => {
    const parts = row.parts
      .map((part) => ({
        label: part.label,
        units: Math.max(0, Math.round(Number(part.units))),
        shade: part.shade === true,
      }))
      .filter((part) => part.units > 0);
    const total = parts.reduce((sum, part) => sum + part.units, 0);
    const y = BAR_TOP + index * BAR_ROW_STEP;
    const bar = { x: BAR_PAD, y, w: width, h: BAR_THICKNESS };
    let cursor = 0;
    const placed = total === 0
      ? []
      : parts.map((part) => {
          const x = BAR_PAD + (cursor / total) * width;
          const partWidth = (part.units / total) * width;
          cursor += part.units;
          return { ...part, x, width: partWidth, labelX: x + partWidth / 2 };
        });
    const ticks = total <= 1
      ? []
      : Array.from({ length: total - 1 }, (_, cut) => BAR_PAD + ((cut + 1) / total) * width);
    return {
      bar,
      total,
      parts: placed,
      ticks,
      totalLabel: row.totalLabel?.trim() || `${total} equal parts`,
      totalY: y + BAR_THICKNESS + 20,
    };
  });
  const first = rows[0] ?? {
    bar: { x: BAR_PAD, y: BAR_TOP, w: width, h: BAR_THICKNESS },
    total: 0,
    parts: [],
    ticks: [],
    totalLabel: "",
    totalY: BAR_TOP + BAR_THICKNESS + 20,
  };
  return {
    width: BAR_W,
    height: Math.max(BAR_H, (rows.at(-1)?.totalY ?? BAR_H) + 10),
    bar: first.bar,
    total: first.total,
    parts: first.parts,
    ticks: first.ticks,
    totalLabel: first.totalLabel,
    rows,
  };
}

// ── number line ─────────────────────────────────────────────────────────────
//
// A number line is a scale, so every position must come from a value and the
// same `xOf` must place the ticks, the marks and the arrow. A hand-placed dot
// could agree with the text today and drift from it after an edit; this layout
// cannot.

export const NUMBER_LINE_W = 440;
export const NUMBER_LINE_H = 154;
// WIDE ENOUGH FOR THE LARGEST TICK AT THE PHONE'S TYPE SIZE. A number line's
// extreme ticks are centred on the axis ends, and the narrow-screen rule sets
// SVG type to 26 units: `3,000` is then about 75 units wide, so a 30-unit pad
// put half of it outside the viewBox. The frame is the drawing's edge, and a
// tick clipped by it is a number the learner cannot finish reading.
const NUMBER_LINE_PAD = 46;
const NUMBER_LINE_AXIS_Y = 96;
const NUMBER_LINE_JUMP_Y = 48;

export interface NumberLineTick {
  value: number;
  label: string;
  x: number;
  tickY: number;
  labelY: number;
}

export interface NumberLineMark {
  value: number;
  label: string;
  tone: "accent" | "muted";
  x: number;
  y: number;
  labelY: number;
}

export interface NumberLineJump {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  labelX: number;
  labelY: number;
}

export interface NumberLineLayout {
  width: number;
  height: number;
  axis: { x1: number; y1: number; x2: number; y2: number };
  ticks: NumberLineTick[];
  marks: NumberLineMark[];
  jump: NumberLineJump | null;
}

/** A tick's own value, without locale punctuation: an author supplies a label
 *  when the lesson spells a number in its language (3.040 / 3 040). */
function numberLineText(value: number): string {
  if (Math.abs(value) < 1e-10) return "0";
  return String(Number(value.toFixed(6)));
}

function numberLineTicks(spec: Extract<LessonFigureSpec, { kind: "number-line" }>): { value: number; label?: string }[] {
  if (spec.ticks && spec.ticks.length > 0) return [...spec.ticks].sort((a, b) => a.value - b.value);
  return axisTicks(spec.min, spec.max, 8).map((value) => ({ value }));
}

export function numberLineLayout(spec: Extract<LessonFigureSpec, { kind: "number-line" }>): NumberLineLayout {
  const { min, max } = spec;
  if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) {
    throw new Error("number-line figure needs a finite, increasing domain");
  }
  const width = NUMBER_LINE_W;
  const xOf = (value: number): number =>
    NUMBER_LINE_PAD + ((value - min) / (max - min)) * (width - NUMBER_LINE_PAD * 2);
  const inRange = (value: number): boolean => Number.isFinite(value) && value >= min - 1e-9 && value <= max + 1e-9;

  const ticks = numberLineTicks(spec).map((entry, index) => {
    if (!inRange(entry.value)) throw new Error(`number-line tick ${index} lies outside the declared domain`);
    const x = xOf(entry.value);
    return {
      value: entry.value,
      label: entry.label?.trim() || numberLineText(entry.value),
      x,
      tickY: NUMBER_LINE_AXIS_Y + 5,
      labelY: NUMBER_LINE_AXIS_Y + 22,
    };
  });

  const marks = (spec.marks ?? []).map((mark, index) => {
    if (!inRange(mark.value)) throw new Error(`number-line mark ${index} lies outside the declared domain`);
    return {
      value: mark.value,
      label: mark.label?.trim() || numberLineText(mark.value),
      tone: mark.tone ?? "accent",
      x: xOf(mark.value),
      y: NUMBER_LINE_AXIS_Y,
      labelY: NUMBER_LINE_AXIS_Y - 16,
    };
  });

  let jump: NumberLineJump | null = null;
  if (spec.jump) {
    const { from, to } = spec.jump;
    if (!inRange(from) || !inRange(to)) throw new Error("number-line jump lies outside the declared domain");
    if (Math.abs(to - from) < 1e-12) throw new Error("number-line jump must move between two different values");
    const x1 = xOf(from);
    const x2 = xOf(to);
    jump = {
      x1,
      y1: NUMBER_LINE_JUMP_Y,
      x2,
      y2: NUMBER_LINE_JUMP_Y,
      label: spec.jump.label?.trim() || `${to > from ? "+" : "−"}${numberLineText(Math.abs(to - from))}`,
      labelX: (x1 + x2) / 2,
      labelY: NUMBER_LINE_JUMP_Y - 12,
    };
  }

  return {
    width,
    height: NUMBER_LINE_H,
    axis: {
      x1: NUMBER_LINE_PAD,
      y1: NUMBER_LINE_AXIS_Y,
      x2: width - NUMBER_LINE_PAD,
      y2: NUMBER_LINE_AXIS_Y,
    },
    ticks,
    marks,
    jump,
  };
}

// ── scatter ─────────────────────────────────────────────────────────────────
//
// A scatter graph is not a bar chart with dots. The axes are continuous, so a
// point's position is a pair of measurements and the cloud's shape is the
// teaching. The domain is explicit so the picture cannot silently rescale an
// outlier away, and the fitted line is clipped to the plot so a model outside
// the observed range is not drawn as though it had been observed.

export const SCATTER_W = 360;
export const SCATTER_H = 250;
// Wide enough for a tick label in the narrow container's enlarged type. The
// first depreciation plot printed "000" because `10,000` began left of the
// viewBox and was clipped; the margin is part of the drawing, not decoration.
const SCATTER_LEFT = 88;
const SCATTER_RIGHT = 12;
const SCATTER_TOP = 18;
// 66, NOT 52. The x-axis title sits under the tick labels, and at 250 units of
// height a 52-unit gutter put the title's box on the ticks (proportion, 1280).
const SCATTER_BOTTOM = 66;

export interface ScatterTick {
  value: number;
  /** Pixel position on the axis the tick belongs to. */
  position: number;
}

export interface ScatterPlottedPoint {
  x: number;
  y: number;
  /** Pixel centre, already mapped through the axis scales. */
  cx: number;
  cy: number;
}

export interface ScatterPlottedLine {
  gradient: number;
  intercept: number;
  start: ScatterPlottedPoint;
  end: ScatterPlottedPoint;
}

export interface ScatterLayout {
  width: number;
  height: number;
  plot: { x: number; y: number; w: number; h: number };
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  xTicks: ScatterTick[];
  yTicks: ScatterTick[];
  points: ScatterPlottedPoint[];
  line: ScatterPlottedLine | null;
}

function axisTicks(min: number, max: number, target: number): number[] {
  const span = max - min;
  const rough = span / Math.max(1, target);
  const power = 10 ** Math.floor(Math.log10(rough));
  const normal = rough / power;
  const step = (normal <= 1 ? 1 : normal <= 2 ? 2 : normal <= 5 ? 5 : 10) * power;
  const first = Math.ceil(min / step - 1e-9) * step;
  const ticks: number[] = [];
  for (let value = first; value <= max + 1e-9; value += step) {
    ticks.push(Math.abs(value) < step * 1e-9 ? 0 : Number(value.toFixed(10)));
  }
  return ticks;
}

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

export function scatterLayout(spec: Extract<LessonFigureSpec, { kind: "scatter" }>): ScatterLayout {
  const { xMin, xMax, yMin, yMax } = spec;
  if (![xMin, xMax, yMin, yMax].every(Number.isFinite) || xMax <= xMin || yMax <= yMin) {
    throw new Error("scatter figure needs a finite, increasing domain on both axes");
  }
  if (!Array.isArray(spec.points) || spec.points.length === 0) {
    throw new Error("scatter figure needs at least one plotted point");
  }

  const plot = {
    x: SCATTER_LEFT,
    y: SCATTER_TOP,
    w: SCATTER_W - SCATTER_LEFT - SCATTER_RIGHT,
    h: SCATTER_H - SCATTER_TOP - SCATTER_BOTTOM,
  };
  const xToPixel = (x: number): number => plot.x + ((x - xMin) / (xMax - xMin)) * plot.w;
  const yToPixel = (y: number): number => plot.y + (1 - (y - yMin) / (yMax - yMin)) * plot.h;

  const points = spec.points.map((point, index) => {
    if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) {
      throw new Error(`scatter point ${index} is not a finite pair`);
    }
    if (point.x < xMin || point.x > xMax || point.y < yMin || point.y > yMax) {
      throw new Error(`scatter point ${index} (${point.x}, ${point.y}) lies outside the declared domain`);
    }
    return { x: point.x, y: point.y, cx: xToPixel(point.x), cy: yToPixel(point.y) };
  });

  let line: ScatterPlottedLine | null = null;
  if (spec.line) {
    const gradient = Number(spec.line.gradient);
    const intercept = Number(spec.line.intercept);
    if (!Number.isFinite(gradient) || !Number.isFinite(intercept)) {
      throw new Error("scatter line needs a finite gradient and intercept");
    }
    const xEps = (xMax - xMin) * 1e-9;
    const yEps = (yMax - yMin) * 1e-9;
    const candidates: ScatterPlottedPoint[] = [];
    const add = (x: number, y: number): void => {
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      if (x < xMin - xEps || x > xMax + xEps || y < yMin - yEps || y > yMax + yEps) return;
      const boundedX = clamp(x, xMin, xMax);
      const boundedY = clamp(y, yMin, yMax);
      if (candidates.some((point) => Math.abs(point.x - boundedX) < xEps && Math.abs(point.y - boundedY) < yEps)) return;
      candidates.push({ x: boundedX, y: boundedY, cx: xToPixel(boundedX), cy: yToPixel(boundedY) });
    };

    // The line meets a rectangle at up to two edges. Checking all four edge
    // intersections and keeping those inside the plot also handles a horizontal
    // line and a line that enters through a corner.
    add(xMin, gradient * xMin + intercept);
    add(xMax, gradient * xMax + intercept);
    if (Math.abs(gradient) > 1e-12) {
      add((yMin - intercept) / gradient, yMin);
      add((yMax - intercept) / gradient, yMax);
    }
    if (candidates.length >= 2) {
      candidates.sort((a, b) => a.x - b.x || a.y - b.y);
      const start = candidates[0];
      const end = candidates[candidates.length - 1];
      if (Math.hypot(end.cx - start.cx, end.cy - start.cy) > 0.5) {
        line = { gradient, intercept, start, end };
      }
    }
  }

  return {
    width: SCATTER_W,
    height: SCATTER_H,
    plot,
    xMin,
    xMax,
    yMin,
    yMax,
    xTicks: axisTicks(xMin, xMax, 8).map((value) => ({ value, position: xToPixel(value) })),
    yTicks: axisTicks(yMin, yMax, 6).map((value) => ({ value, position: yToPixel(value) })),
    points,
    line,
  };
}

// ── vertical-line test ──────────────────────────────────────────────────────
//
// The two panels are the same test on two graphs: y = x² is a function, while
// x = y² is its inverse relation and is not. The test line is deliberately the
// SAME x in both panels, so the learner compares the crossings rather than two
// unrelated pictures. The result words are computed from the number of
// intersections, which is why the drawing cannot say "once" over two dots.

export const VLINE_W = 360;
export const VLINE_H = 344;
const VLINE_TOP = 24;
const VLINE_PANEL_H = 150;
const VLINE_PANEL_GAP = 22;
const VLINE_PLOT_X = 38;
const VLINE_PLOT_W = 304;
const VLINE_PLOT_H = 112;

export interface VerticalLinePoint {
  readonly x: number;
  readonly y: number;
  readonly cx: number;
  readonly cy: number;
}

export interface VerticalLinePanel {
  readonly key: "function" | "relation";
  readonly title: string;
  readonly plot: { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
  readonly curve: string;
  readonly xAxis: { readonly x1: number; readonly y1: number; readonly x2: number; readonly y2: number };
  readonly yAxis: { readonly x1: number; readonly y1: number; readonly x2: number; readonly y2: number };
  readonly probe: { readonly x1: number; readonly y1: number; readonly x2: number; readonly y2: number; readonly labelX: number; readonly labelY: number; readonly label: string; readonly labelAnchor: "start" | "end" };
  readonly crossings: readonly VerticalLinePoint[];
  readonly result: { readonly text: string; readonly x: number; readonly y: number; readonly passes: boolean };
}

export interface VerticalLineLayout {
  readonly width: number;
  readonly height: number;
  readonly probe: number;
  readonly panels: readonly VerticalLinePanel[];
}

const verticalPath = (points: readonly { cx: number; cy: number }[]): string =>
  points.map((point, index) => `${index === 0 ? "M" : "L"}${point.cx.toFixed(2)} ${point.cy.toFixed(2)}`).join(" ");

/** The vertical-line test for y = x² and x = y².
 *
 *  `probe` must be positive: at x = 0 the sideways parabola touches the line
 *  once (at its vertex), which would make the picture agree with the wrong
 *  verdict. It must also stay inside both plotted domains. */
export function verticalLineLayout(spec: Extract<LessonFigureSpec, { kind: "vertical-line" }>): VerticalLineLayout {
  const probe = Number(spec.probe);
  if (!Number.isFinite(probe) || probe <= 0 || probe > 2) {
    throw new Error("vertical-line figure needs a probe greater than 0 and at most 2");
  }

  const panel = (
    key: "function" | "relation",
    title: string,
    top: number,
    xMin: number,
    xMax: number,
    yMin: number,
    yMax: number,
    sample: (t: number) => { x: number; y: number },
    start: number,
    end: number,
  ): VerticalLinePanel => {
    const plot = { x: VLINE_PLOT_X, y: top, w: VLINE_PLOT_W, h: VLINE_PLOT_H };
    const px = (x: number): number => plot.x + ((x - xMin) / (xMax - xMin)) * plot.w;
    const py = (y: number): number => plot.y + (1 - (y - yMin) / (yMax - yMin)) * plot.h;
    const points = Array.from({ length: 81 }, (_, index) => {
      const value = start + ((end - start) * index) / 80;
      const { x, y } = sample(value);
      return { x, y, cx: px(x), cy: py(y) };
    });
    const crossings: VerticalLinePoint[] = [];
    if (key === "function") {
      const y = probe * probe;
      if (y >= yMin && y <= yMax) crossings.push({ x: probe, y, cx: px(probe), cy: py(y) });
    } else {
      for (const y of [-Math.sqrt(probe), Math.sqrt(probe)]) {
        if (y >= yMin && y <= yMax) crossings.push({ x: probe, y, cx: px(probe), cy: py(y) });
      }
      crossings.sort((a, b) => a.y - b.y);
    }
    const count = crossings.length;
    const words = spec.labels ?? {};
    const countWord = count === 1 ? (words.once ?? "once") : count === 2 ? (words.twice ?? "twice") : `${count} ${words.times ?? "times"}`;
    const passes = count === 1;
    const probeLabelX = px(probe) + 6;
    // Accepted probes can sit near the right edge (up to x = 2). Put that
    // label on the inside of its own line so it cannot leave the viewBox.
    const probeLabelAnchor = px(probe) > plot.x + plot.w - 50 ? "end" : "start";
    return {
      key,
      title,
      plot,
      curve: verticalPath(points),
      xAxis: { x1: plot.x, y1: py(0), x2: plot.x + plot.w, y2: py(0) },
      yAxis: { x1: px(0), y1: plot.y, x2: px(0), y2: plot.y + plot.h },
      probe: {
        x1: px(probe), y1: plot.y, x2: px(probe), y2: plot.y + plot.h,
        labelX: probeLabelX, labelY: plot.y + 14, label: `x = ${probe}`,
        labelAnchor: probeLabelAnchor,
      },
      crossings,
      result: {
        text: passes ? (words.passText ?? `${words.cuts ?? "cuts"} ${countWord} · ${words.isFunction ?? "a function"}`) : (words.failText ?? `${words.cuts ?? "cuts"} ${countWord} · ${words.notFunction ?? "not a function"}`),
        x: VLINE_W / 2,
        y: plot.y + plot.h + 24,
        passes,
      },
    };
  };

  return {
    width: VLINE_W,
    height: VLINE_H,
    probe,
    panels: [
      panel("function", "y = x²", VLINE_TOP, -2.1, 2.1, -0.5, 4.5,
        (x) => ({ x, y: x * x }), -2, 2),
      panel("relation", "x = y²", VLINE_TOP + VLINE_PANEL_H + VLINE_PANEL_GAP, -0.5, 4.5, -2.1, 2.1,
        (y) => ({ x: y * y, y }), -2, 2),
    ],
  };
}

// ── labelled right triangle ─────────────────────────────────────────────────
//
// The diagram is deliberately not the question figure: a question hides the
// side it asks for with `?`, while this figure exists to NAME every side. The
// labels are attached to the sides they describe and the angle arc marks the
// chosen acute vertex, so a learner can see that opposite/adjacent are relative
// to that angle and the hypotenuse is not.

// Wider than the vertical-line frame because the side names sit OUTSIDE the
// triangle. At 360 the right-hand "opposite" ran past the viewBox on the
// signed-in lesson's 174px card; the extra 20 units are label room, not shape.
export const RTRI_W = 380;
export const RTRI_H = 286;
const RTRI_BASE_Y = 232;
const RTRI_LEFT = 56;
const RTRI_RIGHT = 280;
const RTRI_TOP = 64;

export interface RightTriangleSideLabel {
  readonly label: string;
  readonly x: number;
  readonly y: number;
  readonly anchor: "start" | "middle" | "end";
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
}

export interface RightTriangleLessonLayout {
  readonly width: number;
  readonly height: number;
  readonly vertices: {
    readonly a: { readonly x: number; readonly y: number };
    readonly b: { readonly x: number; readonly y: number };
    readonly c: { readonly x: number; readonly y: number };
  };
  readonly outline: string;
  readonly rightAngle: string;
  readonly angleArc: string;
  readonly angleLabel: { readonly text: string; readonly x: number; readonly y: number; readonly anchor: "start" | "end" };
  readonly sides: {
    readonly adjacent: RightTriangleSideLabel;
    readonly opposite: RightTriangleSideLabel;
    readonly hypotenuse: RightTriangleSideLabel;
  };
}

export function rightTriangleLessonLayout(
  spec: Extract<LessonFigureSpec, { kind: "right-triangle" }>,
): RightTriangleLessonLayout {
  const words = spec.labels ?? {};
  const a = { x: RTRI_LEFT, y: RTRI_BASE_Y };
  const b = { x: RTRI_RIGHT, y: RTRI_BASE_Y };
  const c = { x: b.x, y: RTRI_TOP };
  const adjacentMid = { x: (a.x + b.x) / 2, y: RTRI_BASE_Y };
  const oppositeMid = { x: b.x, y: (b.y + c.y) / 2 };
  const hypotenuseMid = { x: (a.x + c.x) / 2, y: (a.y + c.y) / 2 };
  const rightDepth = 16;

  return {
    width: RTRI_W,
    height: RTRI_H,
    vertices: { a, b, c },
    outline: `${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y}`,
    rightAngle: `M ${b.x - rightDepth} ${b.y} L ${b.x - rightDepth} ${b.y - rightDepth} L ${b.x} ${b.y - rightDepth}`,
    angleArc: `M ${a.x + 30} ${a.y} A 30 30 0 0 0 ${a.x + 24} ${a.y - 18}`,
    angleLabel: {
      text: "θ",
      x: a.x + 34,
      y: a.y - 12,
      anchor: "start",
    },
    sides: {
      adjacent: {
        label: words.adjacent ?? "adjacent", x: adjacentMid.x, y: RTRI_BASE_Y + 26, anchor: "middle",
        x1: a.x, y1: a.y, x2: b.x, y2: b.y,
      },
      opposite: {
        label: words.opposite ?? "opposite",
        // Four units, not eight: the name keeps a real margin at the signed-in
        // lesson's 174px card while still starting outside the marked side.
        x: b.x + 4,
        y: oppositeMid.y + 5,
        anchor: "start",
        x1: b.x, y1: b.y, x2: c.x, y2: c.y,
      },
      hypotenuse: {
        label: words.hypotenuse ?? "hypotenuse",
        x: hypotenuseMid.x - 8,
        y: hypotenuseMid.y - 8,
        anchor: "end",
        x1: a.x, y1: a.y, x2: c.x, y2: c.y,
      },
    },
  };
}
