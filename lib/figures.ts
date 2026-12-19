// ─────────────────────────────────────────────────────────────────────────────
// FIGURE GEOMETRY, COMPUTED ONCE, IN ONE PLACE.
//
// `components/question-figure.tsx` draws a FigureSpec. It used to compute every
// coordinate inside its own JSX, which meant the one thing a diagram must get
// right — that the picture agrees with the numbers — could only be checked by
// looking at it. A figure that says "5 − (−3) jumps right" and draws the arrow
// left is a diagram that actively teaches the wrong thing, and no assertion over
// a React tree would see it.
//
// So the arithmetic lives here, as pure functions of the spec, and the renderer
// is a mapping from these numbers to SVG elements. The suite drives them
// directly: a tick order, a pan that must be level, a cell whose width must be
// proportional to the term it stands for.
//
// THE THREE NEW KINDS ARE HERE FOR A REASON, NOT FOR COVERAGE.
//
//   number-line — the pilot cluster's first concept is `negatives`, and the
//                 fact a learner gets wrong (subtracting a negative moves
//                 RIGHT) is a fact about a line. The picture makes the direction
//                 visible before the rule is stated.
//   balance     — `linear-equations` is taught as a balance beam in its own
//                 plan; without a picture "whatever you do to one side" is a
//                 sentence to memorise. Both pans carry their bags and weights
//                 so the learner can COUNT the difference the equation states.
//   rectangle   — `algebra-expressions` teaches 3(x + 4); the area model is what
//                 makes "the 4 is multiplied too" visible rather than asserted.
//
// Values are computed from the spec, never hardcoded, so a figure cannot go
// stale beside the numbers it was written for.
// ─────────────────────────────────────────────────────────────────────────────
import type { FigureSpec } from "./types";

export const FIGURE_KINDS = [
  "axes",
  "pie",
  // RAY AND GRID ARE LESSON KINDS THAT A PLAN MAY ALSO CARRY: a bearing and a
  // place-value grid are the pictures `bearings` and `number-bases` need. Their
  // geometry lives in `lib/lesson-figure.ts` and both renderers call it.
  "ray",
  "grid",
  "right-triangle",
  "number-line",
  "balance",
  "rectangle",
  "surd-square",
  "particles",
  "circuit",
  "cell",
  "atom",
  "energy-profile",
  "chem",
  "flow",
  "distribution",
  "hierarchy",
  "circle",
  "wave",
] as const;

export type FigureKind = (typeof FIGURE_KINDS)[number];

export type NumberLineSpec = Extract<FigureSpec, { kind: "number-line" }>;
export type BalanceSpec = Extract<FigureSpec, { kind: "balance" }>;
export type RectangleSpec = Extract<FigureSpec, { kind: "rectangle" }>;
export type SurdSquareSpec = Extract<FigureSpec, { kind: "surd-square" }>;

// ── number line ─────────────────────────────────────────────────────────────

export const NL_W = 380;
export const NL_H = 132;
export const NL_PAD = 28;

export interface NumberLineLayout {
  width: number;
  height: number;
  /** The line itself, at a fixed height above the tick labels. */
  baselineY: number;
  ticks: { value: number; x: number }[];
  fromX: number;
  toX: number;
  /** WHICH WAY THE JOURNEY TRAVELS — the fact the picture exists to show. */
  direction: "right" | "left" | "none";
  /** How far the arrowhead points, in pixels (0 for a journey of no length). */
  span: number;
}

export function numberLineLayout(spec: NumberLineSpec): NumberLineLayout {
  const min = Math.min(spec.min, spec.max);
  const max = Math.max(spec.min, spec.max);
  const span = max - min;
  const x = (v: number) => (span === 0 ? NL_W / 2 : NL_PAD + ((v - min) / span) * (NL_W - NL_PAD * 2));
  // A tick on every integer where the range allows, otherwise every whole step
  // that still leaves room for its own label. The tick values are what the
  // learner reads the jump against, so they cannot be decorative.
  const step = span <= 20 ? 1 : Math.max(1, Math.ceil(span / 16));
  const ticks: { value: number; x: number }[] = [];
  for (let v = Math.ceil(min); v <= Math.floor(max); v += step) {
    ticks.push({ value: v, x: x(v) });
  }
  const direction = spec.to > spec.from ? "right" : spec.to < spec.from ? "left" : "none";
  return {
    width: NL_W,
    height: NL_H,
    baselineY: 62,
    ticks,
    fromX: x(spec.from),
    toX: x(spec.to),
    direction,
    span: Math.abs(x(spec.to) - x(spec.from)),
  };
}

// ── balance ─────────────────────────────────────────────────────────────────

export const BAL_W = 340;
export const BAL_H = 206;
const BAL_BEAM_Y = 54;
const BAL_PAN_Y = 96;
const BAL_ARM = 96;

/* THE VESSEL'S OWN MEASUREMENTS, in one place.
 *
 * The pan used to be a fixed 96 × 20 trapezoid with the contents placed by
 * arithmetic that did not know about it: the bags row sat ABOVE the rim
 * (`BAL_PAN_Y - bagH - 4`) and the weight rows marched DOWN past a floor that
 * was twenty pixels under the lip. A screenshot of 3x + 5 = 20 showed three
 * bags floating over a pan and sixteen of the twenty weights below it — a
 * picture of an equation the lesson does not state. The layout now measures its
 * contents FIRST, sizes the vessel to them, and lays them out from the FLOOR up,
 * so "the weights are in the pan" is true at every count rather than at zero. */
const PAN_PAD = 12;        // clearance between the contents and the rim
const PAN_FLOOR_INSET = 6; // the vessel narrows slightly at the floor
const PAN_MIN_W = 104;
const PAN_MIN_DEPTH = 48;
const BAG_W = 18;
const BAG_H = 26;
const BAG_GAP_ABOVE_UNITS = 8;
const UNIT_R = 7;
const UNIT_GAP = 4;
const UNIT_PITCH = UNIT_R * 2 + UNIT_GAP; // one weight plus its gap
const UNITS_PER_ROW = 5;
const ROW_PITCH = UNIT_R * 2 + 3;

export interface BalanceLayout {
  width: number;
  height: number;
  beam: { x1: number; x2: number; y: number };
  fulcrum: { x: number; y: number; baseY: number };
  pans: {
    side: "left" | "right";
    /** The pan's own top edge, and the centre its contents hang from. */
    topY: number;
    centreX: number;
    width: number;
    /** How far the vessel extends below its lip, and where its floor is. Both
     *  renderers draw the pan from these, so they cannot disagree about the
     *  shape the contents are claimed to sit in. */
    depth: number;
    bottomY: number;
    bags: { x: number; y: number }[];
    units: { x: number; y: number }[];
    /** WHAT THIS PAN HOLDS, in symbols: `3x + 5`. Derived from the counts, so
     *  the label and the shapes cannot disagree. */
    label: string;
    /** The baseline the label is set on — below the pan and below its lowest
     *  weight, so a full pan never has a number written through it. */
    labelY: number;
  }[];
  /** What each pan holds — the equation, as counts rather than as symbols. */
  left: { bags: number; units: number };
  right: { bags: number; units: number };
  /** Bags on one side against bags on the other: the move the plan teaches
   *  (take the same away from both) is only visible when this is not zero. */
  bagDifference: number;
  unitDifference: number;
}

/**
 * WHAT A PAN HOLDS, WRITTEN AS THE EQUATION DOES.
 *
 * Three bags and five weights is `3x + 5`; no bags is just `20`. A coefficient of
 * 1 is not written ("1x" is a notation nobody uses), and a pan holding nothing
 * says `0` rather than an empty string — an empty label on a pan reads as a
 * drawing error, not as zero.
 *
 * Pure and exported because the renderer must not compute it: a label assembled
 * inside JSX is a label no test can compare against the counts it sits under.
 */
export function panLabel(pan: { bags: number; units: number }, variable = "x"): string {
  const bags = Math.max(0, Math.floor(pan.bags));
  const units = Math.max(0, Math.floor(pan.units));
  const bag = bags === 0 ? "" : bags === 1 ? variable : `${bags}${variable}`;
  if (bag === "") return `${units}`;
  return units === 0 ? bag : `${bag} + ${units}`;
}

export function balanceLayout(spec: BalanceSpec): BalanceLayout {
  const cx = BAL_W / 2;
  const variable = spec.variable && spec.variable.trim() ? spec.variable.trim() : "x";

  // 1 · MEASURE EACH SIDE. How many rows of weights, how wide the widest row is,
  // and how tall the contents are — all before a single coordinate is chosen.
  const measure = (bags: number, units: number) => {
    const b = Math.max(0, Math.floor(bags));
    const u = Math.max(0, Math.floor(units));
    const rows = Math.ceil(u / UNITS_PER_ROW);
    const widest = Math.max(
      b > 0 ? (b - 1) * UNIT_PITCH + BAG_W : 0,
      rows > 0 ? (Math.min(u, UNITS_PER_ROW) - 1) * UNIT_PITCH + UNIT_R * 2 : 0,
    );
    const contentH = (b > 0 ? BAG_H + (rows > 0 ? BAG_GAP_ABOVE_UNITS : 0) : 0) + rows * ROW_PITCH;
    return { b, u, rows, width: Math.max(PAN_MIN_W, widest + PAN_PAD * 2), contentH };
  };
  const shapeL = measure(spec.left.bags, spec.left.units);
  const shapeR = measure(spec.right.bags, spec.right.units);
  // ONE VESSEL SIZE FOR BOTH PANS, and one depth: a balance whose pans are
  // different sizes reads as two different containers, which is noise in a
  // picture whose job is "the same operation on both sides".
  const panW = Math.max(shapeL.width, shapeR.width);
  const depth = Math.max(PAN_MIN_DEPTH, PAN_PAD * 2 + Math.max(shapeL.contentH, shapeR.contentH));
  const bottomY = BAL_PAN_Y + depth;

  const pan = (side: "left" | "right", shape: ReturnType<typeof measure>) => {
    const { b, u, rows } = shape;
    const centreX = side === "left" ? cx - BAL_ARM : cx + BAL_ARM;
    // 2 · LAY THE CONTENTS OUT FROM THE FLOOR UP, so they rest IN the vessel at
    // every count. The weight block is bottom-aligned; the bags stand on top of
    // it, and an empty pan simply has nothing to place.
    const floorY = bottomY - PAN_PAD;
    const unitRow = Array.from({ length: u }, (_, i) => {
      const row = Math.floor(i / UNITS_PER_ROW);
      const inRow = Math.min(UNITS_PER_ROW, u - row * UNITS_PER_ROW);
      const idx = i % UNITS_PER_ROW;
      return {
        x: centreX - ((inRow - 1) * UNIT_PITCH) / 2 + idx * UNIT_PITCH,
        y: floorY - UNIT_R - (rows - 1 - row) * ROW_PITCH,
      };
    });
    const bagBlockTop = floorY - rows * ROW_PITCH;
    // BAGS ARE CENTRED BY THEIR OWN BOX, not by a shared corner: `x` is a rect's
    // LEFT edge, so spacing the left edges evenly shifted the whole row half a
    // bag to the right of the pan's centre (measured in the screenshot: three
    // bags sat over the right half of the weights). Centres are spaced, then the
    // width is subtracted back off.
    const bagRow = Array.from({ length: b }, (_, i) => ({
      x: centreX + (i - (b - 1) / 2) * UNIT_PITCH - BAG_W / 2,
      y: bagBlockTop - BAG_H - (rows > 0 ? BAG_GAP_ABOVE_UNITS : 0),
    }));
    // 3 · THE LABEL GOES UNDER THE VESSEL, never inside it: it is a caption for
    // the contents, and writing it through the bottom row of weights is the
    // defect the current layout used to have.
    const labelY = bottomY + 18;
    return {
      side,
      topY: BAL_PAN_Y,
      centreX,
      width: panW,
      depth,
      bottomY,
      bags: bagRow,
      units: unitRow,
      label: panLabel({ bags: b, units: u }, variable),
      labelY,
    };
  };

  const pans = [pan("left", shapeL), pan("right", shapeR)];
  // A pan deep enough to need more rows pushes the labels down, and the picture
  // grows with them rather than clipping the sentence it exists to show.
  const height = Math.max(BAL_H, ...pans.map((p) => p.labelY + 12));

  return {
    width: BAL_W,
    height,
    beam: { x1: cx - BAL_ARM, x2: cx + BAL_ARM, y: BAL_BEAM_Y },
    fulcrum: { x: cx, y: BAL_BEAM_Y, baseY: height - 18 },
    pans,
    left: { bags: spec.left.bags, units: spec.left.units },
    right: { bags: spec.right.bags, units: spec.right.units },
    bagDifference: spec.left.bags - spec.right.bags,
    unitDifference: spec.left.units - spec.right.units,
  };
}

// ── pie ─────────────────────────────────────────────────────────────────────
//
// ONE CIRCLE, ONE SHADED SECTOR — and, when the spec asks, the equal cuts that
// make the same shading readable as a different count of pieces.
//
// The geometry is here rather than in the two renderers because there ARE two
// (the React component and the offline twin) and each used to compute its own
// arc: the sector path, the start angle at 12 o'clock, the large-arc flag, all
// written twice in two languages. Two copies of one arc is one copy too many
// when the claim the drawing makes is "this shaded part IS that fraction": a
// rounded degree in one renderer and not the other is a picture that disagrees
// with the caption beside it on every device but the author's.
//
// `slices` is the part a learner can read. 240° shaded is "a lot"; 240° shaded
// with the circle cut into six equal pieces is FOUR of them, which is the fact
// `fraction-ops` needs before it can add 5/6.

export const PIE_SIDE = 240;
export const PIE_R = 82;

export type PieSpec = Extract<FigureSpec, { kind: "pie" }>;

export interface PieLayout {
  width: number;
  height: number;
  cx: number;
  cy: number;
  radius: number;
  /** The marked sector, clamped to the circle: 0 draws nothing, 360 fills it. */
  degrees: number;
  /** The sector's bounding angles, in degrees measured clockwise from 12
   *  o'clock, so a renderer never re-derives the convention that the arc starts
   *  at the top. */
  start: number;
  end: number;
  /** The sector's arc endpoints, in pixels. */
  arcFrom: [number, number];
  arcTo: [number, number];
  /** SVG's large-arc flag for this sector — arithmetic, not a judgement call. */
  largeArc: boolean;
  /** The circle is entirely shaded: there is no sector edge to draw. */
  full: boolean;
  /** Angles of the equal cuts across the WHOLE circle, degrees from 12 o'clock.
   *  Empty when the spec does not ask for slices, and when the count cannot make
   *  equal pieces (fewer than 2, more than 24, or not a whole number). */
  divisions: number[];
  /** How many equal pieces each division is worth, for a caller that labels one. */
  sliceDegrees: number;
  /** WHAT IS WRITTEN UNDER THE CHART. The labelled fraction when the spec names
   *  one, with the angle appended only where the caller asked for it. */
  labelText: string;
}

export function pieLayout(spec: PieSpec): PieLayout {
  const cx = PIE_SIDE / 2;
  const cy = PIE_SIDE / 2;
  const degrees = Math.max(0, Math.min(360, Number(spec.sectorDegrees) || 0));
  const start = 0; // 12 o'clock; the arc sweeps clockwise from it
  const end = degrees;
  const at = (deg: number): [number, number] => {
    const a = -Math.PI / 2 + (deg * Math.PI) / 180;
    return [cx + PIE_R * Math.cos(a), cy + PIE_R * Math.sin(a)];
  };
  // Equal cuts: the count has to DIVIDE the circle to give equal pieces, so a
  // fractional or absurd count draws none rather than a ragged last slice.
  const n = spec.slices == null ? 0 : Math.round(Number(spec.slices));
  const exact = n >= 2 && n <= 24 && Number.isFinite(n) && Math.abs(n - Number(spec.slices)) < 1e-9;
  const sliceDegrees = exact ? 360 / n : 0;
  const divisions = exact ? Array.from({ length: n }, (_, i) => i * sliceDegrees) : [];
  const showDegrees = spec.showDegrees !== false;
  const labelText =
    degrees <= 0
      ? ""
      : spec.label && degrees < 360
        ? showDegrees
          ? `${spec.label} · ${degrees}°`
          : spec.label
        : showDegrees
          ? `${degrees}°`
          : "";
  return {
    width: PIE_SIDE,
    height: PIE_SIDE,
    cx,
    cy,
    radius: PIE_R,
    degrees,
    start,
    end,
    arcFrom: at(start),
    arcTo: at(end),
    largeArc: degrees > 180,
    full: degrees >= 360,
    divisions,
    sliceDegrees,
    labelText,
  };
}

// ── what a drawing SAYS, in words ──────────────────────────────
//
// A question's SVG is `aria-hidden`, and the reason given for that was "the stem
// says everything the picture says". MEASURED, THAT WAS NOT TRUE: `scatter-
// correlation` plots the data itself, so its points appear nowhere in the stem,
// and a screen-reader learner was being asked about a scatter plot they could
// not read. The fix is not to un-hide the SVG (a screen reader reads a grid of
// unlabelled shapes as noise) but to say what it shows, once, in the reader's
// own language.
//
// The words are built HERE, from the same spec the drawing is built from, so a
// caption cannot describe a different chart from the one on screen: the numbers
// in it are the numbers in `spec`, not a sentence an author typed beside it.
//
// IT ANSWERS NULL FOR A KIND WITH NO TEMPLATE, deliberately. A caption invented
// for an untaught kind would be prose nobody reviewed; a null makes the suite
// fail instead (every question figure must have one), which is how the next
// family an author writes gets told it needs words rather than shipping silent.

export interface FigureCaption {
  /** The dictionary key holding the sentence, with `{placeholders}`. */
  key: string;
  values: Record<string, string>;
}

export function figureCaption(spec: FigureSpec): FigureCaption | null {
  if (spec.kind === "axes") {
    // EVERY plotted point, because for a scatter plot the points ARE the data.
    // A blank grid would be a caption of the frame rather than of the chart.
    const points = (spec.points ?? []).map((p) => `(${p.at[0]}, ${p.at[1]})`);
    return { key: "fig.cap.axes", values: { points: points.join(", ") || "—" } };
  }
  if (spec.kind === "right-triangle") {
    const unit = spec.unit ?? "";
    return { key: "fig.cap.triangle", values: { a: String(spec.legA), b: String(spec.legB), unit } };
  }
  return null;
}

// ── rectangle (area model) ──────────────────────────────────────────────────

export const RECT_W = 340;
const RECT_MAX_H = 200;
// 48, NOT 34. The height label is drawn right-aligned into the left gutter, so
// a 15-unit label such as "3 cm" needs the room or it crosses the frame edge
// (area-perimeter, 320 px).
const RECT_MARGIN = 48;

export interface RectangleLayout {
  width: number;
  height: number;
  /** One cell per (column band × row band), each labelled with its term. The
   *  `emphasis` flag is resolved HERE from the spec's labels, so the renderer
   *  never has to decide what a highlighted cell is. */
  cells: { x: number; y: number; w: number; h: number; label: string; emphasis: boolean }[];
  /** Column boundaries, left to right, in pixels. */
  colX: number[];
  /** Row boundaries, top to bottom, in pixels. */
  rowY: number[];
  widthUnits: number;
  heightUnits: number;
}

/** WHAT ONE CELL OF AN AREA MODEL STANDS FOR.
 *
 *  The cells are the teaching, not decoration: 3 rows of an x-band and a 4-band
 *  is `3x` beside `12`, and seeing `12` is what makes "the 4 is multiplied too"
 *  a fact rather than an assertion. So the label is the PRODUCT of the two band
 *  labels, and it is computed rather than authored — a spec cannot pair a 3 with
 *  a 4 and print 34.
 *
 *  A coefficient of 1 is dropped (`1x` is `x`), which is the convention every
 *  textbook uses and the one a learner will be expected to write. */
/** A band label read as coefficient × symbol^power, so two labels can be
 *  MULTIPLIED rather than glued together. `2x` is 2·x¹, `x²` is 1·x², `3` is 3
 *  with no symbol. Anything this cannot read answers null and the caller falls
 *  back to concatenation: an author's unusual label must never silently become a
 *  wrong product, which is the whole reason this function exists. */
function readTerm(t: string): { coef: number; sym: string; pow: number } | null {
  const s = t.trim().replace(/\s+/g, "");
  if (s === "") return null;
  const m = s.match(/^(\d*)([A-Za-z]?)([⁰¹²³⁴⁵⁶⁷⁸⁹]+|\^\d+)?$/);
  if (!m) return null;
  const [, coefRaw, symRaw, powRaw] = m;
  if (coefRaw === "" && symRaw === "" && !powRaw) return null;
  let pow = 1;
  if (powRaw) {
    const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
    pow = powRaw.startsWith("^")
      ? Number(powRaw.slice(1))
      : [...powRaw].reduce((acc, ch) => acc * 10 + SUP.indexOf(ch), 0);
    if (!Number.isFinite(pow)) return null;
  }
  return { coef: coefRaw === "" ? 1 : Number(coefRaw), sym: symRaw, pow: symRaw === "" ? 0 : pow };
}

/** The superscript form of a power, for a label a learner reads as maths. */
const SUP_DIGITS = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];
function superscript(n: number): string {
  return n <= 9 ? SUP_DIGITS[n] : `^${n}`;
}

function writeTerm(coef: number, sym: string, pow: number): string {
  if (sym === "") return String(coef);
  const head = coef === 1 ? "" : String(coef);
  return pow === 1 ? `${head}${sym}` : `${head}${sym}${superscript(pow)}`;
}

export function areaTerm(row: string, col: string): string {
  const r = row.trim();
  const c = col.trim();
  const a = readTerm(r);
  const b = readTerm(c);
  // A label this cannot read is left exactly as it was written, joined — the old
  // behaviour, kept for the one case where guessing would be worse.
  if (!a || !b) return `${r}${c}`;
  if (a.sym === "" || b.sym === "") {
    // One side is a pure number: it scales the other, and a pure number times a
    // pure number is the plain product (the 3 × 4 corner that must read 12).
    return writeTerm(a.coef * b.coef, a.sym || b.sym, a.sym ? a.pow : b.pow);
  }
  if (a.sym !== b.sym) return `${r}${c}`;
  // Both sides carry the SAME letter, which is what an expansion grid needs:
  // x × x is x², not "xx". The coefficients multiply and the powers add, which
  // is the index law the very next concept teaches.
  return writeTerm(a.coef * b.coef, a.sym, a.pow + b.pow);
}

export function rectangleLayout(spec: RectangleSpec): RectangleLayout {
  const widthUnits = spec.widthParts.reduce((s, p) => s + Math.max(0, p.units), 0) || 1;
  const heightUnits = spec.heightParts.reduce((s, p) => s + Math.max(0, p.units), 0) || 1;
  // The rectangle keeps its parts' own PROPORTIONS, and the frame keeps the
  // whole shape's: a 3 × 5 model drawn square would teach the wrong area.
  const boxW = RECT_W - RECT_MARGIN * 2;
  let boxH = (boxW * heightUnits) / widthUnits;
  let width = RECT_W;
  if (boxH > RECT_MAX_H) {
    boxH = RECT_MAX_H;
    width = Math.min(RECT_W, (boxH * widthUnits) / heightUnits + RECT_MARGIN * 2);
  }
  const drawW = width - RECT_MARGIN * 2;
  const x0 = RECT_MARGIN;
  const y0 = RECT_MARGIN / 2;

  const colX = [x0];
  for (const p of spec.widthParts) colX.push(colX[colX.length - 1] + (drawW * Math.max(0, p.units)) / widthUnits);
  const rowY = [y0];
  for (const p of spec.heightParts) rowY.push(rowY[rowY.length - 1] + (boxH * Math.max(0, p.units)) / heightUnits);

  const marked = new Set(spec.emphasis ?? []);
  const cells: RectangleLayout["cells"] = [];
  spec.heightParts.forEach((hp, r) => {
    spec.widthParts.forEach((wp, c) => {
      const label = spec.cellLabels?.[r * spec.widthParts.length + c] ?? areaTerm(hp.label, wp.label);
      cells.push({
        x: colX[c],
        y: rowY[r],
        w: colX[c + 1] - colX[c],
        h: rowY[r + 1] - rowY[r],
        label,
        emphasis: marked.has(label),
      });
    });
  });

  return { width, height: boxH + RECT_MARGIN, cells, colX, rowY, widthUnits, heightUnits };
}

// ── a square cut into equal squares (a surd simplification) ─────────────────
//
// √50 = 5√2 is a rule learners memorise and cannot see. Drawn, it is a tiling: a
// square of area 50 is 25 squares of area 2 laid 5 by 5, so one edge is five of
// them — five √2s — long. The figure states the AREA and the NUMBER of parts and
// computes the rest, so it cannot label an edge with a value the tiling does not
// have.

export const SURD_SIDE = 300;
const SURD_PAD = 36;

export interface SurdSquareLayout {
  width: number;
  height: number;
  /** Squares along one edge. */
  n: number;
  /** Whether `parts` really tiles the square. A spec that does not ({50, 49})
   *  is REFUSED: the renderer draws nothing, because a ragged last row would
   *  show a division that does not exist. */
  exact: boolean;
  total: number;
  /** The area of one small square — 2 in the √50 case, which is the number under
   *  the simplified root. */
  cellArea: number;
  cells: { x: number; y: number; w: number; h: number }[];
  /** The edge, in surd form (`5√2`) — the thing the picture exists to show. */
  sideLabel: string;
  /** The small square's AREA, which is what the tiling counts. */
  cellLabel: string;
}

export function surdSquareLayout(spec: SurdSquareSpec): SurdSquareLayout {
  const n = Math.round(Math.sqrt(Math.max(0, spec.parts)));
  const exact = n > 0 && n * n === spec.parts && spec.total > 0;
  const cellArea = exact ? spec.total / spec.parts : NaN;
  const box = SURD_SIDE - SURD_PAD * 2;
  const cellPx = exact ? box / n : 0;
  const cells = exact
    ? Array.from({ length: n * n }, (_, i) => ({
        x: SURD_PAD + (i % n) * cellPx,
        y: SURD_PAD + Math.floor(i / n) * cellPx,
        w: cellPx,
        h: cellPx,
      }))
    : [];
  const num = (v: number) => (Number.isInteger(v) ? String(v) : String(Number(v.toFixed(3))));
  const sideLabel = !exact ? "" : cellArea === 1 ? num(n) : n === 1 ? `√${num(spec.total)}` : `${num(n)}√${num(cellArea)}`;
  return {
    width: SURD_SIDE,
    height: SURD_SIDE,
    n,
    exact,
    total: spec.total,
    cellArea,
    cells,
    sideLabel,
    cellLabel: exact ? num(cellArea) : "",
  };
}

// ── a parabola, from its coefficients ───────────────────────────────────────
//
// THE SHAPE IS THE TEACHING. A factored expression on the page says "the roots
// are 2 and 3"; the curve says WHY (it crosses there), what the turning point
// has to do with them (it sits halfway), and what a negative discriminant means
// (the curve never arrives) — none of which a learner can see in (x − 2)(x − 3).
//
// So the points are computed from a, b and c rather than authored, and the
// SUITE drives the arithmetic: a drawing that crossed anywhere but at its own
// roots would be a picture contradicting the paragraph beside it.

export interface ParabolaSpec {
  a: number; b: number; c: number;
  xMin: number; xMax: number; yMin: number; yMax: number;
  /** How finely the curve is sampled across the frame. The default is one point
   *  per ~1.5 px of a 340-px frame, which is smoother than the eye resolves. */
  samples?: number;
}

export interface ParabolaLayout {
  /** Consecutive runs of plotted points, in the spec's own DATA units.
   *
   *  A curve that leaves the frame is BROKEN, not clamped: pinning its points to
   *  yMax would draw a flat section and claim the function stops rising there.
   *  More than one run therefore means "the curve was outside and came back" —
   *  which is what a parabola does when the frame is narrow and it is steep. */
  runs: [number, number][][];
  /** The x-values where it crosses zero, ascending. Empty when it never does,
   *  and ONE value when it only touches — an invented second root would be the
   *  "repeated root" mistake drawn as fact. */
  roots: number[];
  vertex: { x: number; y: number };
  opens: "up" | "down";
  discriminant: number;
}

export function parabolaLayout(spec: ParabolaSpec): ParabolaLayout {
  const { a, b, c, xMin, xMax, yMin, yMax } = spec;
  const f = (x: number) => a * x * x + b * x + c;
  const n = Math.max(2, Math.min(2000, Math.round(spec.samples ?? 240)));
  const eps = 1e-9;

  const runs: [number, number][][] = [];
  let run: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const x = xMin + ((xMax - xMin) * i) / n;
    const y = f(x);
    if (y >= yMin - eps && y <= yMax + eps) {
      run.push([x, Math.min(yMax, Math.max(yMin, y))]);
    } else if (run.length) {
      runs.push(run);
      run = [];
    }
  }
  if (run.length) runs.push(run);

  const flat = Math.abs(a) < 1e-12; // not a parabola: a line, or a constant
  const discriminant = b * b - 4 * a * c;
  let roots: number[];
  if (flat) {
    roots = Math.abs(b) < 1e-12 ? [] : [Number((-c / b).toFixed(12))];
  } else if (Math.abs(discriminant) <= eps) {
    roots = [Number((-b / (2 * a)).toFixed(12))];
  } else if (discriminant < 0) {
    roots = [];
  } else {
    const s = Math.sqrt(discriminant);
    roots = [Number(((-b - s) / (2 * a)).toFixed(12)), Number(((-b + s) / (2 * a)).toFixed(12))].sort((p, q) => p - q);
  }
  const vx = flat ? 0 : -b / (2 * a);

  return {
    // One point draws nothing, so a "run" of one is not a curve — dropping it
    // keeps the renderer from emitting a degenerate polyline.
    runs: runs.filter((r) => r.length >= 2),
    roots,
    vertex: { x: vx, y: f(vx) },
    opens: a >= 0 ? "up" : "down",
    discriminant,
  };
}

// ── a rise/run triangle ─────────────────────────────────────────────────────
//
// `m = rise ÷ run` is a sentence until the two legs are drawn on the line: the
// horizontal leg shows the run, the vertical leg the rise, and the division is
// the thing the learner does with them. The legs are labelled with their own
// LENGTHS (the sign is carried by the direction the leg travels, which the
// drawing shows and a label cannot).

export interface GradientLayout {
  from: [number, number];
  to: [number, number];
  /** The right angle: across from the start, level with the end. */
  corner: [number, number];
  run: number;
  rise: number;
  runLabel: string;
  riseLabel: string;
}

export function gradientLayout(g: { from: [number, number]; to: [number, number]; runWord?: string; riseWord?: string }): GradientLayout {
  const run = g.to[0] - g.from[0];
  const rise = g.to[1] - g.from[1];
  const num = (v: number) => (Number.isInteger(v) ? String(v) : String(Number(v.toFixed(3))));
  const runWord = g.runWord ?? "run";
  const riseWord = g.riseWord ?? "rise";
  return {
    from: g.from,
    to: g.to,
    corner: [g.to[0], g.from[1]],
    run,
    rise,
    runLabel: `${runWord} ${num(Math.abs(run))}`,
    riseLabel: `${riseWord} ${num(Math.abs(rise))}`,
  };
}

// ── a coordinate grid ───────────────────────────────────────────────────────
//
// ONE OWNER FOR THE AXES ARITHMETIC. The React renderer and the curriculum gate
// both draw/validate this figure, and before this layout they each computed the
// same pixel positions: a change to the frame or the label guard would have made
// the gate vouch for a drawing nobody rendered. Every number the renderer needs
// is returned here — grid, axes, ticks, titles, curve runs, clipped lines with
// their end labels, the rise/run triangle and the points — so the 100× build
// exercises the same function that paints the page.

export const AXES_SIDE = 340;
export const AXES_PAD = 30;

export type AxesAnchor = "start" | "middle" | "end";
export interface AxesLineLayout {
  x1: number; y1: number; x2: number; y2: number;
  dashed: boolean;
  arrow: string | null;
  label: { x: number; y: number; anchor: AxesAnchor; text: string } | null;
}
export interface AxesLayout {
  width: number;
  height: number;
  grid: { x1: number; y1: number; x2: number; y2: number }[];
  axes: { x1: number; y1: number; x2: number; y2: number }[];
  ticks: { x: number; y: number; value: number; side: "x" | "y" }[];
  titles: {
    x: { x: number; y: number; text: string } | null;
    y: { x: number; y: number; text: string } | null;
  };
  curve: { area: string | null; runs: string[] } | null;
  lines: AxesLineLayout[];
  gradient: {
    path: string;
    rightAngle: string;
    run: { x: number; y: number; text: string };
    rise: { x: number; y: number; anchor: AxesAnchor; text: string };
  } | null;
  points: { cx: number; cy: number; open: boolean; label: { x: number; y: number; text: string } | null }[];
}

function axScale(v: number, lo: number, hi: number, a: number, b: number): number {
  if (hi === lo) return (a + b) / 2;
  return a + ((v - lo) / (hi - lo)) * (b - a);
}

/** Liang–Barsky clip against the declared domain, so a line that leaves the
 *  frame stops at the frame instead of being drawn over the tick labels. */
function axClip(
  x1: number, y1: number, x2: number, y2: number,
  xMin: number, xMax: number, yMin: number, yMax: number,
): [number, number, number, number] | null {
  const dx = x2 - x1;
  const dy = y2 - y1;
  let t0 = 0;
  let t1 = 1;
  const p = [-dx, dx, -dy, dy];
  const q = [x1 - xMin, xMax - x1, y1 - yMin, yMax - y1];
  for (let i = 0; i < 4; i++) {
    if (p[i] === 0) {
      if (q[i] < 0) return null;
      continue;
    }
    const r = q[i] / p[i];
    if (p[i] < 0) {
      if (r > t1) return null;
      if (r > t0) t0 = r;
    } else {
      if (r < t0) return null;
      if (r < t1) t1 = r;
    }
  }
  return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy];
}

export function axesLayout(spec: Extract<FigureSpec, { kind: "axes" }>): AxesLayout {
  const { xMin, xMax, yMin, yMax, xLabel, yLabel } = spec;
  const X = (v: number) => axScale(v, xMin, xMax, AXES_PAD, AXES_SIDE - AXES_PAD);
  const Y = (v: number) => AXES_SIDE - AXES_PAD - axScale(v, yMin, yMax, 0, AXES_SIDE - AXES_PAD * 2);
  const span = Math.max(xMax - xMin, yMax - yMin);
  const labelEvery = span <= 14 ? 1 : Math.ceil(span / 12);

  const grid: AxesLayout["grid"] = [];
  for (let v = Math.ceil(xMin); v <= Math.floor(xMax); v++) {
    grid.push({ x1: X(v), y1: Y(yMin), x2: X(v), y2: Y(yMax) });
  }
  for (let v = Math.ceil(yMin); v <= Math.floor(yMax); v++) {
    grid.push({ x1: X(xMin), y1: Y(v), x2: X(xMax), y2: Y(v) });
  }

  const axes: AxesLayout["axes"] = [];
  if (yMin <= 0 && yMax >= 0) axes.push({ x1: X(xMin), y1: Y(0), x2: X(xMax), y2: Y(0) });
  if (xMin <= 0 && xMax >= 0) axes.push({ x1: X(0), y1: Y(yMin), x2: X(0), y2: Y(yMax) });

  const ticks: AxesLayout["ticks"] = [];
  for (let v = Math.ceil(xMin); v <= Math.floor(xMax); v++) {
    if (v === 0 || v % labelEvery !== 0) continue;
    ticks.push({ x: X(v), y: Y(yMin) + 15, value: v, side: "x" });
  }
  for (let v = Math.ceil(yMin); v <= Math.floor(yMax); v++) {
    if (v === 0 || v % labelEvery !== 0) continue;
    ticks.push({ x: X(xMin) - 7, y: Y(v) + 4, value: v, side: "y" });
  }

  const titles: AxesLayout["titles"] = {
    x: xLabel ? { x: (X(xMin) + X(xMax)) / 2, y: AXES_SIDE + 6, text: xLabel } : null,
    y: yLabel ? { x: 10, y: AXES_SIDE / 2, text: yLabel } : null,
  };

  let curve: AxesLayout["curve"] = null;
  if (spec.curve) {
    const drawn = parabolaLayout({ ...spec.curve, xMin, xMax, yMin, yMax });
    const runs = drawn.runs.map((run) =>
      run.map(([x, y], j) => `${j === 0 ? "M" : "L"} ${X(x).toFixed(2)} ${Y(y).toFixed(2)}`).join(" "),
    );
    let area: string | null = null;
    if (spec.shadeUnderCurve) {
      const points = drawn.runs.flat();
      if (points.length > 1) {
        area = [
          `M ${X(points[0][0]).toFixed(2)} ${Y(yMin).toFixed(2)}`,
          ...points.map(([x, y]) => `L ${X(x).toFixed(2)} ${Y(y).toFixed(2)}`),
          `L ${X(points[points.length - 1][0]).toFixed(2)} ${Y(yMin).toFixed(2)}`,
          "Z",
        ].join(" ");
      }
    }
    curve = { area, runs };
  }

  const lines: AxesLineLayout[] = [];
  for (const l of spec.lines ?? []) {
    const clipped = axClip(l.from[0], l.from[1], l.to[0], l.to[1], xMin, xMax, yMin, yMax);
    if (!clipped) continue;
    const x1 = X(clipped[0]);
    const y1 = Y(clipped[1]);
    const x2 = X(clipped[2]);
    const y2 = Y(clipped[3]);
    let arrow: string | null = null;
    if (l.arrow) {
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const size = 8;
      const back = angle + Math.PI;
      const lx = x2 + Math.cos(back + 0.4) * size;
      const ly = y2 + Math.sin(back + 0.4) * size;
      const rx = x2 + Math.cos(back - 0.4) * size;
      const ry = y2 + Math.sin(back - 0.4) * size;
      arrow = `${x2},${y2} ${lx},${ly} ${rx},${ry}`;
    }
    let label: AxesLineLayout["label"] = null;
    if (l.label) {
      const at = l.labelAt ?? "end";
      const lx = at === "start" ? x1 : at === "middle" ? (x1 + x2) / 2 : x2;
      const ly = at === "start" ? y1 : at === "middle" ? (y1 + y2) / 2 : y2;
      // A label at a line's end is still a box and can leave the frame: anchor
      // the end labels inward by their half-width (55 units at 15 px), and keep
      // the baseline at 20 so the ascenders clear the top edge.
      const anchor: AxesAnchor = lx < 55 ? "start" : lx > AXES_SIDE - 55 ? "end" : "middle";
      label = { x: Math.min(AXES_SIDE - 2, Math.max(2, lx)), y: Math.max(20, ly - 8), anchor, text: l.label };
    }
    lines.push({ x1, y1, x2, y2, dashed: !!l.dashed, arrow, label });
  }

  let gradient: AxesLayout["gradient"] = null;
  if (spec.gradient) {
    const tri = gradientLayout(spec.gradient);
    const [x0, y0] = tri.from;
    const [x1, y1] = tri.corner;
    const [x2, y2] = tri.to;
    const arm = 8;
    const sx = x1 >= x0 ? -arm : arm;
    const sy = y1 >= y2 ? arm : -arm;
    gradient = {
      path: `M ${X(x0)} ${Y(y0)} L ${X(x1)} ${Y(y1)} L ${X(x2)} ${Y(y2)}`,
      rightAngle: `M ${X(x1) + sx} ${Y(y1)} L ${X(x1) + sx} ${Y(y1) + sy} L ${X(x1)} ${Y(y1) + sy}`,
      run: { x: (X(x0) + X(x1)) / 2, y: Y(y1) - 7, text: tri.runLabel },
      rise: { x: X(x1) + (x1 >= x0 ? 7 : -7), y: (Y(y1) + Y(y2)) / 2 + 4, anchor: x1 >= x0 ? "start" : "end", text: tri.riseLabel },
    };
  }

  const points: AxesLayout["points"] = (spec.points ?? []).map((p) => ({
    cx: X(p.at[0]),
    cy: Y(p.at[1]),
    open: !!p.open,
    label: p.label ? { x: X(p.at[0]) + 10, y: Y(p.at[1]) - 9, text: p.label } : null,
  }));

  return {
    width: AXES_SIDE,
    height: AXES_SIDE + (xLabel ? 14 : 0),
    grid,
    axes,
    ticks,
    titles,
    curve,
    lines,
    gradient,
    points,
  };
}

// ── a right-angled triangle, drawn to scale from its own legs ───────────────
export const RT_W = 340;
export const RT_H = 250;
export const RT_PAD = 42;
export interface RightTriangleLayout {
  width: number;
  height: number;
  originX: number;
  baseY: number;
  bx: number;
  cy: number;
  w: number;
  h: number;
  hypotenuse: number;
}

export function rightTriangleLayout(spec: { legA: number; legB: number }): RightTriangleLayout {
  // Keep the legs' OWN ratio: a 3–4 triangle must not be drawn as an equilateral
  // one, or the picture teaches the wrong shape.
  const maxW = RT_W - RT_PAD * 2;
  const maxH = RT_H - RT_PAD * 2;
  const ratio = spec.legA > 0 && spec.legB > 0 ? spec.legB / spec.legA : 0.75;
  let w = maxW;
  let h = w * ratio;
  if (h > maxH) { h = maxH; w = ratio > 0 ? h / ratio : maxW; }
  const originX = RT_PAD;
  const baseY = RT_H - RT_PAD;
  return {
    width: RT_W,
    height: RT_H,
    originX,
    baseY,
    bx: originX + w,
    cy: baseY - h,
    w,
    h,
    hypotenuse: Math.round(Math.hypot(spec.legA, spec.legB) * 1000) / 1000,
  };
}

// ── a chemical equation as particles ────────────────────────────────────────
//
// The coefficient is the thing learners misread. 2H₂ + O₂ → 2H₂O has four
// hydrogen atoms and two oxygen atoms on each side, but a learner who counts
// the FORMULAS sees "two plus one becomes two". Drawing every molecule makes the
// rearrangement visible, and the layout returns the atom counts it drew so a
// caption or a test never has to count them again by eye.

export const PART_W = 380;
export const PART_H = 220;
export const PART_PAD = 24;

interface PlacedAtom { x: number; y: number; label: string }
export interface PlacedMolecule {
  x: number;
  y: number;
  atoms: PlacedAtom[];
  bonds: [number, number][];
}
export interface ParticlesLayout {
  width: number;
  height: number;
  left: PlacedMolecule[];
  right: PlacedMolecule[];
  arrow: { x1: number; x2: number; y: number };
  leftAtoms: Record<string, number>;
  rightAtoms: Record<string, number>;
  /** True only when the drawn atoms are the same on both sides. Unbalanced is a
   *  legitimate teaching state (a learner is asked to balance it), so the layout
   *  reports the fact rather than refusing to draw. */
  balanced: boolean;
}

/** Where the atoms of ONE molecule sit, relative to its centre. The first atom
 *  is the centre for a three- or four-atom molecule, which is why H₂O is
 *  authored as ["O", "H", "H"]. */
function atomOffsets(atoms: string[]): { label: string; dx: number; dy: number; bonds: [number, number][] }[] {
  const labels = atoms.slice(0, 4);
  if (labels.length <= 1) return [{ label: labels[0] ?? "?", dx: 0, dy: 0, bonds: [] }];
  if (labels.length === 2) {
    return labels.map((label, i) => ({ label, dx: i === 0 ? -10 : 10, dy: 0, bonds: [[0, 1] as [number, number]] }));
  }
  if (labels.length === 3) {
    const spots = [{ dx: 0, dy: 0 }, { dx: -13, dy: -8 }, { dx: 13, dy: -8 }];
    return labels.map((label, i) => ({ label, ...spots[i], bonds: [[0, 1], [0, 2]] as [number, number][] }));
  }
  const spots = [{ dx: -10, dy: -10 }, { dx: 10, dy: -10 }, { dx: -10, dy: 10 }, { dx: 10, dy: 10 }];
  return labels.map((label, i) => ({
    label,
    ...spots[i],
    bonds: [[0, 1], [1, 3], [3, 2], [2, 0]] as [number, number][],
  }));
}

function expandMolecules(molecules: { atoms: string[]; count: number }[]): { atoms: string[] }[] {
  const out: { atoms: string[] }[] = [];
  for (const molecule of molecules) {
    const copies = Math.max(0, Math.round(Number(molecule.count) || 0));
    for (let i = 0; i < copies; i++) out.push({ atoms: molecule.atoms });
  }
  return out;
}

function atomCounts(molecules: { atoms: string[]; count: number }[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const molecule of molecules) {
    const copies = Math.max(0, Math.round(Number(molecule.count) || 0));
    for (const atom of molecule.atoms) counts[atom] = (counts[atom] ?? 0) + copies;
  }
  return counts;
}

function sameCounts(a: Record<string, number>, b: Record<string, number>): boolean {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  return [...keys].every((key) => (a[key] ?? 0) === (b[key] ?? 0));
}

function placeGroup(
  molecules: { atoms: string[]; count: number }[],
  x0: number,
  width: number,
): PlacedMolecule[] {
  const list = expandMolecules(molecules);
  if (!list.length) return [];
  const cols = list.length <= 3 ? list.length : 2;
  const rows = Math.ceil(list.length / cols);
  const cellW = width / cols;
  const cellH = 70;
  const top = PART_H / 2 - (rows * cellH) / 2 + 8;
  return list.map((molecule, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const cx = x0 + (col + 0.5) * cellW;
    const cy = top + row * cellH + cellH / 2;
    const offsets = atomOffsets(molecule.atoms);
    return {
      x: cx,
      y: cy,
      atoms: offsets.map((a) => ({ label: a.label, x: cx + a.dx, y: cy + a.dy })),
      // One bond list is enough: every atom in a molecule shares the same list.
      bonds: offsets[0]?.bonds ?? [],
    };
  });
}

export function particlesLayout(spec: Extract<FigureSpec, { kind: "particles" }>): ParticlesLayout {
  const groupW = 150;
  const left = placeGroup(spec.left, PART_PAD, groupW);
  const right = placeGroup(spec.right, PART_W - PART_PAD - groupW, groupW);
  const leftAtoms = atomCounts(spec.left);
  const rightAtoms = atomCounts(spec.right);
  return {
    width: PART_W,
    height: PART_H,
    left,
    right,
    arrow: { x1: PART_PAD + groupW + 4, x2: PART_W - PART_PAD - groupW - 4, y: PART_H / 2 },
    leftAtoms,
    rightAtoms,
    balanced: Object.keys(leftAtoms).length > 0 && sameCounts(leftAtoms, rightAtoms),
  };
}

// ── a circuit ───────────────────────────────────────────────────────────────
//
// A schematic, not a picture of a bench. The one thing it must get right is the
// CONNECTION: the ammeter is in the same path as the resistor, and the voltmeter
// is across it. The wire segments and the meter positions come from one layout,
// so a renderer cannot draw a voltmeter in series by accident.

export const CIRC_W = 360;
export const CIRC_H = 220;

export interface CircuitLayout {
  width: number;
  height: number;
  wires: { points: [number, number][]; dashed?: boolean }[];
  battery: { x: number; y: number };
  resistor: { x1: number; x2: number; y: number };
  ammeter: { x: number; y: number; r: number };
  voltmeter: { x: number; y: number; r: number } | null;
}

export function circuitLayout(spec: Extract<FigureSpec, { kind: "circuit" }>): CircuitLayout {
  const left = 40;
  const right = 320;
  const top = 50;
  const bottom = 170;
  const mid = (top + bottom) / 2;
  const resistor = { x1: 140, x2: 220, y: top };
  const showVoltmeter = spec.showVoltmeter !== false;
  const wires: { points: [number, number][]; dashed?: boolean }[] = [
    { points: [[left, top], [resistor.x1, top]] },
    { points: [[resistor.x2, top], [right, top]] },
    { points: [[right, top], [right, bottom]] },
    { points: [[right, bottom], [left, bottom]] },
    { points: [[left, bottom], [left, mid + 20]] },
    { points: [[left, mid - 20], [left, top]] },
  ];
  if (showVoltmeter) {
    wires.push(
      { points: [[resistor.x1, top], [resistor.x1, 145], [162, 145]], dashed: true },
      { points: [[resistor.x2, top], [resistor.x2, 145], [198, 145]], dashed: true },
    );
  }
  return {
    width: CIRC_W,
    height: CIRC_H,
    wires,
    battery: { x: left, y: mid },
    resistor,
    ammeter: { x: right, y: mid, r: 18 },
    voltmeter: showVoltmeter ? { x: 180, y: 145, r: 18 } : null,
  };
}

// ── a cell ──────────────────────────────────────────────────────────────────
//
// Numbered organelles, not English labels. The caption is the teaching and is
// translatable; the drawing stays language-neutral. The numbers are part of the
// layout so a caption and a picture cannot disagree about which part is 4.

export const CELL_W = 360;
export const CELL_H = 270;

export type CellShapeKind =
  | "wall"
  | "membrane"
  | "nucleus"
  | "nucleolus"
  | "vacuole"
  | "chloroplast"
  | "mitochondrion";

export interface CellShape {
  kind: CellShapeKind;
  x: number;
  y: number;
  /** Rectangles (`wall`, `membrane`). */
  w?: number;
  h?: number;
  /** Ellipses and circles (`vacuole`, `chloroplast`, `mitochondrion`, `nucleus`). */
  rx?: number;
  ry?: number;
  rotate?: number;
  fill: "none" | "sunken" | "accent";
}

export interface CellLayout {
  width: number;
  height: number;
  variant: "plant" | "animal";
  shapes: CellShape[];
  numbers: { n: number; x: number; y: number }[];
}

export function cellLayout(spec: Extract<FigureSpec, { kind: "cell" }>): CellLayout {
  if (spec.variant === "animal") {
    return {
      width: CELL_W,
      height: CELL_H,
      variant: "animal",
      shapes: [
        { kind: "membrane", x: 28, y: 28, w: 304, h: 214, fill: "sunken" },
        { kind: "nucleus", x: 140, y: 120, rx: 38, ry: 38, fill: "sunken" },
        { kind: "nucleolus", x: 140, y: 120, rx: 10, ry: 10, fill: "accent" },
        { kind: "mitochondrion", x: 75, y: 80, rx: 22, ry: 10, rotate: 25, fill: "accent" },
        { kind: "mitochondrion", x: 285, y: 170, rx: 22, ry: 10, rotate: -20, fill: "accent" },
      ],
      numbers: [
        { n: 1, x: 140, y: 120 },
        { n: 2, x: 75, y: 140 },
        { n: 3, x: 75, y: 80 },
        { n: 4, x: 30, y: 40 },
      ],
    };
  }
  return {
    width: CELL_W,
    height: CELL_H,
    variant: "plant",
    shapes: [
      { kind: "wall", x: 16, y: 16, w: 328, h: 238, fill: "none" },
      { kind: "membrane", x: 28, y: 28, w: 304, h: 214, fill: "sunken" },
      { kind: "vacuole", x: 235, y: 145, rx: 62, ry: 52, fill: "accent" },
      { kind: "nucleus", x: 130, y: 120, rx: 36, ry: 36, fill: "sunken" },
      { kind: "nucleolus", x: 130, y: 120, rx: 10, ry: 10, fill: "accent" },
      { kind: "chloroplast", x: 70, y: 190, rx: 20, ry: 10, rotate: -20, fill: "accent" },
      { kind: "chloroplast", x: 255, y: 75, rx: 20, ry: 10, rotate: 30, fill: "accent" },
      { kind: "chloroplast", x: 290, y: 205, rx: 18, ry: 9, rotate: -35, fill: "accent" },
      { kind: "mitochondrion", x: 70, y: 75, rx: 22, ry: 10, rotate: 25, fill: "accent" },
      { kind: "mitochondrion", x: 290, y: 120, rx: 22, ry: 10, rotate: -20, fill: "accent" },
    ],
    numbers: [
      { n: 1, x: 130, y: 120 },
      { n: 2, x: 65, y: 140 },
      { n: 3, x: 235, y: 145 },
      { n: 4, x: 70, y: 190 },
      { n: 5, x: 70, y: 75 },
      { n: 6, x: 30, y: 40 },
    ],
  };
}

// ── a reaction-energy profile ────────────────────────────────────────────────
//
// Energetics is the one chemistry topic where a sentence and a picture can
// contradict each other without either looking wrong: "exothermic" beside a
// diagram whose product line is ABOVE the reactant line is a lesson teaching the
// opposite of its caption. The layout therefore derives both levels from one
// signed ΔH, and the renderer only maps these numbers to SVG.

export const EP_W = 420;
export const EP_H = 260;
export const EP_PAD = 42;

export interface EnergyProfileLayout {
  width: number;
  height: number;
  x1: number;
  x2: number;
  peakX: number;
  reactantY: number;
  productY: number;
  peakY: number;
  /** The polyline the renderer draws, already in SVG coordinates. */
  points: [number, number][];
  activation: number;
  delta: number;
  exothermic: boolean;
  activationLabel: string;
  deltaLabel: string;
}

export function energyProfileLayout(
  spec: Extract<FigureSpec, { kind: "energy-profile" }>,
): EnergyProfileLayout {
  const activation = Math.max(0, Number(spec.activation) || 0);
  const delta = Number(spec.delta) || 0;
  // Place the REACTANTS inside the frame, not on its bottom edge. An exothermic
  // product is drawn BELOW the reactants, so anchoring reactants at the bottom
  // pushed the product out of the picture; the baseline now leaves room on both
  // sides. The peak sits an activation above the higher level, so an endothermic
  // reaction needs delta + activation of headroom.
  const spanAbove = Math.max(0, delta) + activation;
  const spanBelow = Math.max(0, -delta);
  const scale = (EP_H - EP_PAD * 2) / Math.max(spanAbove + spanBelow, 1);
  const reactantY = EP_PAD + spanAbove * scale;
  const productY = reactantY - delta * scale;
  const peakY = Math.min(reactantY, productY) - activation * scale;
  const x1 = EP_PAD;
  const x2 = EP_W - EP_PAD;
  const peakX = (x1 + x2) / 2;
  return {
    width: EP_W,
    height: EP_H,
    x1,
    x2,
    peakX,
    reactantY,
    productY,
    peakY,
    points: [
      [x1, reactantY],
      [x1 + 18, reactantY],
      [peakX - 24, peakY],
      [peakX, peakY],
      [peakX + 24, peakY],
      [x2 - 18, productY],
      [x2, productY],
    ],
    activation,
    delta,
    exothermic: delta < 0,
    activationLabel: "Ea",
    deltaLabel: `ΔH = ${delta > 0 ? "+" : ""}${delta} kJ/mol`,
  };
}

// ── an atom ─────────────────────────────────────────────────────────────────
//
// The shells are not decoration: they are the electron configuration the lesson
// names. Every dot comes from `shells`, so sodium cannot be drawn as 2,8,2 or
// carbon as 2,2,2 while the caption says 2,4. The first three shells fit the
// frame; a fourth would be outside it, so the layout reports `truncated` rather
// than drawing a dot on the edge.

export const ATOM_W = 360;
export const ATOM_H = 260;
export const ATOM_CX = ATOM_W / 2;
export const ATOM_CY = 132;
export const ATOM_NUCLEUS_R = 26;

export interface AtomShell {
  radius: number;
  electrons: { x: number; y: number }[];
}

export interface AtomLayout {
  width: number;
  height: number;
  cx: number;
  cy: number;
  nucleusRadius: number;
  shells: AtomShell[];
  electronsTotal: number;
  truncated: boolean;
}

// ── chemistry schematics ────────────────────────────────────────────────────
//
// A small scene vocabulary rather than nine separate SVG components: a shape is
// still DATA, every coordinate is computed here, and both renderers consume the
// same list. The variants are deliberately fixed schematics (which group/period,
// which ions, which pH values) because each is attached to exactly one lesson;
// the caption states the relationship and the drawing repeats it.

export type ChemPaint =
  | "accent" | "muted" | "line" | "surface" | "sunken" | "text" | "none"
  // Real flame-test colours. Tokens rather than raw hex so the static twin and
  // the React renderer cannot drift, and so a theme can still override them.
  | "flame-li" | "flame-na" | "flame-k" | "flame-ca" | "flame-cu";

export type ChemShape =
  | { kind: "rect"; x: number; y: number; w: number; h: number; rx?: number; fill?: ChemPaint; fillOpacity?: number; stroke?: ChemPaint; strokeWidth?: number }
  | { kind: "circle"; cx: number; cy: number; r: number; fill?: ChemPaint; fillOpacity?: number; stroke?: ChemPaint; strokeWidth?: number }
  | { kind: "line"; x1: number; y1: number; x2: number; y2: number; stroke?: ChemPaint; strokeWidth?: number; dashed?: boolean }
  | { kind: "path"; d: string; fill?: ChemPaint; fillOpacity?: number; stroke?: ChemPaint; strokeWidth?: number }
  | { kind: "polyline"; points: readonly (readonly [number, number])[]; stroke?: ChemPaint; strokeWidth?: number; dashed?: boolean }
  | { kind: "text"; x: number; y: number; text: string; size?: number; anchor?: "start" | "middle" | "end"; weight?: number; fill?: ChemPaint };

export interface ChemLayout {
  width: number;
  height: number;
  shapes: readonly ChemShape[];
}

const CHEM_W = 360;
const CHEM_H = 220;

function particleBoxShapes(): ChemShape[] {
  const out: ChemShape[] = [];
  const boxes = [12, 130, 248];
  // THE BOXES USED TO BE UNLABELLED, so a learner saw three arrangements of
  // dots and had to read the caption to know which was which. The formula under
  // each box is the diagram's own key: one element, one compound, a mixture.
  const keys = ["C", "H₂O", "O₂ + N₂"];
  for (const [i, x] of boxes.entries()) {
    out.push({ kind: "rect", x, y: 34, w: 100, h: 126, rx: 8, fill: "surface", stroke: "line" });
    if (i === 0) {
      for (let n = 0; n < 6; n++) out.push({ kind: "circle", cx: x + 24 + (n % 3) * 26, cy: 66 + Math.floor(n / 3) * 30, r: 9, fill: "accent" });
    } else if (i === 1) {
      // Water is two H joined to one O, not three equal circles. The sizes and
      // colours carry that before the formula under the box names it.
      out.push({ kind: "line", x1: x + 34, y1: 82, x2: x + 50, y2: 108, stroke: "line" });
      out.push({ kind: "line", x1: x + 66, y1: 82, x2: x + 50, y2: 108, stroke: "line" });
      out.push({ kind: "circle", cx: x + 34, cy: 78, r: 7, fill: "muted" });
      out.push({ kind: "circle", cx: x + 66, cy: 78, r: 7, fill: "muted" });
      out.push({ kind: "circle", cx: x + 50, cy: 112, r: 12, fill: "accent" });
    } else {
      // Two separate diatomic molecules: O₂ and N₂. The line inside each pair
      // is the covalent bond; there is no line between the two molecules.
      out.push({ kind: "line", x1: x + 32, y1: 72, x2: x + 50, y2: 72, stroke: "line" });
      out.push({ kind: "circle", cx: x + 30, cy: 72, r: 8, fill: "accent" });
      out.push({ kind: "circle", cx: x + 52, cy: 72, r: 8, fill: "accent" });
      out.push({ kind: "line", x1: x + 66, y1: 112, x2: x + 82, y2: 128, stroke: "line" });
      out.push({ kind: "circle", cx: x + 64, cy: 110, r: 9, fill: "muted" });
      out.push({ kind: "circle", cx: x + 84, cy: 130, r: 9, fill: "muted" });
    }
    out.push({ kind: "text", x: x + 50, y: 181, text: keys[i], size: i === 1 ? 12 : 11, anchor: "middle", weight: 700, fill: i === 1 ? "accent" : "text" });
  }
  return out;
}

function periodicShapes(): ChemShape[] {
  const out: ChemShape[] = [];
  const x0 = 30;
  const y0 = 30;
  const cell = 16;
  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 18; col++) {
      const x = x0 + col * cell;
      const y = y0 + row * cell;
      const highlight = col === 0 || row === 2;
      out.push({ kind: "rect", x, y, w: cell - 2, h: cell - 2, rx: 2, fill: highlight ? "accent" : "surface", fillOpacity: highlight ? 0.22 : 1, stroke: "line" });
    }
  }
  out.push({ kind: "text", x: x0 + 6, y: y0 + cell * 2 + 12, text: "Na", size: 11, anchor: "middle", weight: 700, fill: "text" });
  out.push({ kind: "text", x: x0 - 9, y: y0 + cell * 2 + 11, text: "1", size: 10, anchor: "end", weight: 700, fill: "accent" });
  out.push({ kind: "text", x: x0 + 5, y: y0 + cell * 2 - 5, text: "3", size: 10, anchor: "start", weight: 700, fill: "accent" });
  return out;
}

function ionicShapes(): ChemShape[] {
  return [
    { kind: "circle", cx: 105, cy: 110, r: 36, fill: "surface", stroke: "accent", strokeWidth: 2 },
    { kind: "text", x: 105, y: 115, text: "Na⁺", size: 16, anchor: "middle", weight: 700, fill: "text" },
    { kind: "circle", cx: 255, cy: 110, r: 36, fill: "surface", stroke: "accent", strokeWidth: 2 },
    { kind: "text", x: 255, y: 115, text: "Cl⁻", size: 16, anchor: "middle", weight: 700, fill: "text" },
    { kind: "circle", cx: 105, cy: 62, r: 5, fill: "accent" },
    { kind: "line", x1: 118, y1: 66, x2: 225, y2: 82, stroke: "accent", strokeWidth: 2 },
    { kind: "path", d: "M 218 75 L 228 84 L 220 91", fill: "none", stroke: "accent", strokeWidth: 2 },
    { kind: "text", x: 172, y: 58, text: "e⁻", size: 10, anchor: "middle", fill: "muted" },
  ];
}

function covalentShapes(): ChemShape[] {
  return [
    { kind: "circle", cx: 135, cy: 110, r: 32, fill: "surface", stroke: "accent", strokeWidth: 2 },
    { kind: "text", x: 135, y: 115, text: "H", size: 18, anchor: "middle", weight: 700, fill: "text" },
    { kind: "circle", cx: 225, cy: 110, r: 32, fill: "surface", stroke: "accent", strokeWidth: 2 },
    { kind: "text", x: 225, y: 115, text: "H", size: 18, anchor: "middle", weight: 700, fill: "text" },
    { kind: "circle", cx: 169, cy: 102, r: 4, fill: "accent" },
    { kind: "circle", cx: 191, cy: 102, r: 4, fill: "accent" },
    { kind: "line", x1: 169, y1: 102, x2: 191, y2: 102, stroke: "accent", strokeWidth: 1 },
    { kind: "text", x: 180, y: 72, text: "2e⁻", size: 10, anchor: "middle", fill: "muted" },
  ];
}

function metallicShapes(): ChemShape[] {
  const out: ChemShape[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const cx = 100 + c * 80;
      const cy = 65 + r * 48;
      out.push({ kind: "circle", cx, cy, r: 15, fill: "surface", stroke: "accent", strokeWidth: 1.5 });
      out.push({ kind: "text", x: cx, y: cy + 4, text: "+", size: 11, anchor: "middle", weight: 700, fill: "accent" });
    }
  }
  for (const [cx, cy] of [[140, 89], [220, 89], [180, 113], [140, 137], [220, 137]] as const) {
    out.push({ kind: "circle", cx, cy, r: 3, fill: "accent" });
  }
  out.push({ kind: "text", x: 180, y: 30, text: "e⁻", size: 10, anchor: "middle", fill: "muted" });
  return out;
}

function moleShapes(): ChemShape[] {
  return [
    { kind: "rect", x: 70, y: 35, w: 220, h: 150, rx: 12, fill: "surface", stroke: "accent", strokeWidth: 2 },
    { kind: "text", x: 180, y: 72, text: "1 mol", size: 18, anchor: "middle", weight: 700, fill: "text" },
    { kind: "text", x: 180, y: 102, text: "H₂O", size: 20, anchor: "middle", weight: 700, fill: "accent" },
    { kind: "text", x: 180, y: 132, text: "18 g", size: 16, anchor: "middle", weight: 700, fill: "text" },
    { kind: "text", x: 180, y: 158, text: "6.02 × 10²³", size: 12, anchor: "middle", fill: "muted" },
    { kind: "line", x1: 70, y1: 185, x2: 290, y2: 185, stroke: "line", strokeWidth: 1 },
  ];
}

function chartShapes(spec: Extract<FigureSpec, { kind: "chem" }>): ChemShape[] {
  const out: ChemShape[] = [];
  const x0 = 42;
  const y0 = CHEM_H - 32;
  const x1 = CHEM_W - 18;
  const y1 = 24;
  const xMax = spec.xMax && spec.xMax > 0 ? spec.xMax : 10;
  const yMax = spec.yMax && spec.yMax > 0 ? spec.yMax : 10;
  out.push({ kind: "line", x1: x0, y1, x2: x0, y2: y0, stroke: "line", strokeWidth: 1.5 });
  out.push({ kind: "line", x1: x0, y1: y0, x2: x1, y2: y0, stroke: "line", strokeWidth: 1.5 });
  for (const s of spec.series ?? []) {
    const points = s.points.map(([x, y]) => [x0 + (Math.max(0, Math.min(xMax, x)) / xMax) * (x1 - x0), y0 - (Math.max(0, Math.min(yMax, y)) / yMax) * (y0 - y1)] as const);
    out.push({ kind: "polyline", points, stroke: s.tone === "muted" ? "muted" : "accent", strokeWidth: 2.5, dashed: s.dashed });
  }
  // An unlabelled pair of axes is a squiggle, not a graph: the reader cannot
  // tell time from temperature or see where zero is. The caption still carries
  // the full explanation; these labels name the axes and the origin.
  out.push({ kind: "text", x: x1, y: y0 + 14, text: "t", size: 10, anchor: "end", fill: "muted" });
  out.push({ kind: "text", x: x0 + 4, y: y1 - 6, text: "amount", size: 9, anchor: "start", fill: "muted" });
  out.push({ kind: "text", x: x0 - 6, y: y0 + 4, text: "0", size: 9, anchor: "end", fill: "muted" });
  return out;
}

function phShapes(): ChemShape[] {
  const out: ChemShape[] = [];
  const x0 = 20;
  const step = 320 / 15;
  for (let i = 0; i < 15; i++) {
    out.push({ kind: "rect", x: x0 + i * step, y: 88, w: step - 1, h: 22, fill: i < 7 ? "accent" : i === 7 ? "muted" : "accent", fillOpacity: i < 7 ? 0.9 - i * 0.08 : i === 7 ? 1 : 0.35 + (i - 7) * 0.035, stroke: "none" });
    out.push({ kind: "text", x: x0 + i * step + (step - 1) / 2, y: 128, text: String(i), size: 9, anchor: "middle", fill: "muted" });
  }
  for (const [i, range] of [[2, "0–6"], [7, "7"], [12, "8–14"]] as const) {
    const cx = x0 + i * step + (step - 1) / 2;
    out.push({ kind: "circle", cx, cy: 99, r: 5, fill: "surface", stroke: "text", strokeWidth: 1.5 });
    out.push({ kind: "text", x: cx, y: 70, text: String(i), size: 13, anchor: "middle", weight: 700, fill: "text" });
    out.push({ kind: "text", x: cx, y: 162, text: range, size: 9, anchor: "middle", fill: "muted" });
  }
  out.push({ kind: "text", x: 30, y: 48, text: "H⁺", size: 13, weight: 700, fill: "accent" });
  out.push({ kind: "text", x: 330, y: 48, text: "OH⁻", size: 13, anchor: "end", weight: 700, fill: "accent" });
  return out;
}

function electrolysisShapes(): ChemShape[] {
  return [
    { kind: "rect", x: 70, y: 75, w: 220, h: 105, rx: 6, fill: "surface", stroke: "line", strokeWidth: 2 },
    { kind: "rect", x: 78, y: 126, w: 204, h: 48, fill: "accent", fillOpacity: 0.16, stroke: "none" },
    { kind: "line", x1: 125, y1: 95, x2: 125, y2: 160, stroke: "text", strokeWidth: 5 },
    { kind: "line", x1: 235, y1: 95, x2: 235, y2: 160, stroke: "text", strokeWidth: 5 },
    { kind: "line", x1: 125, y1: 95, x2: 125, y2: 42, stroke: "text", strokeWidth: 2 },
    { kind: "line", x1: 235, y1: 95, x2: 235, y2: 42, stroke: "text", strokeWidth: 2 },
    { kind: "line", x1: 125, y1: 42, x2: 235, y2: 42, stroke: "text", strokeWidth: 2 },
    { kind: "line", x1: 164, y1: 42, x2: 164, y2: 33, stroke: "text", strokeWidth: 2 },
    { kind: "line", x1: 180, y1: 33, x2: 180, y2: 51, stroke: "text", strokeWidth: 3 },
    { kind: "text", x: 125, y: 30, text: "+", size: 12, anchor: "middle", weight: 700, fill: "text" },
    { kind: "text", x: 235, y: 30, text: "−", size: 12, anchor: "middle", weight: 700, fill: "text" },
    { kind: "circle", cx: 145, cy: 145, r: 3, fill: "surface" },
    { kind: "circle", cx: 154, cy: 136, r: 2.5, fill: "surface" },
    { kind: "circle", cx: 218, cy: 145, r: 3, fill: "surface" },
    { kind: "circle", cx: 207, cy: 136, r: 2.5, fill: "surface" },
  ];
}

function flameShapes(): ChemShape[] {
  const out: ChemShape[] = [];
  const ions = ["Li⁺", "Na⁺", "K⁺", "Ca²⁺", "Cu²⁺"];
  const colours = ["flame-li", "flame-na", "flame-k", "flame-ca", "flame-cu"] as const;
  for (let i = 0; i < 5; i++) {
    const x = 54 + i * 63;
    // The colour IS the observation in a flame test. Five identical flames with
    // different captions would be a key, not a diagram.
    out.push({ kind: "path", d: `M ${x} 170 C ${x - 20} 140 ${x - 12} 105 ${x} 70 C ${x + 12} 105 ${x + 20} 140 ${x} 170 Z`, fill: colours[i], fillOpacity: 0.28, stroke: colours[i], strokeWidth: 2 });
    out.push({ kind: "text", x, y: 194, text: ions[i], size: 12, anchor: "middle", weight: 700, fill: "text" });
  }
  return out;
}

function organicShapes(): ChemShape[] {
  return [
    { kind: "circle", cx: 180, cy: 110, r: 26, fill: "surface", stroke: "accent", strokeWidth: 2 },
    { kind: "text", x: 180, y: 115, text: "C", size: 16, anchor: "middle", weight: 700, fill: "text" },
    { kind: "line", x1: 180, y1: 84, x2: 180, y2: 44, stroke: "line", strokeWidth: 2 },
    { kind: "line", x1: 180, y1: 136, x2: 180, y2: 176, stroke: "line", strokeWidth: 2 },
    { kind: "line", x1: 154, y1: 110, x2: 110, y2: 110, stroke: "line", strokeWidth: 2 },
    { kind: "line", x1: 206, y1: 110, x2: 250, y2: 110, stroke: "line", strokeWidth: 2 },
    { kind: "text", x: 180, y: 34, text: "H", size: 14, anchor: "middle", weight: 700, fill: "accent" },
    { kind: "text", x: 180, y: 194, text: "H", size: 14, anchor: "middle", weight: 700, fill: "accent" },
    { kind: "text", x: 98, y: 115, text: "H", size: 14, anchor: "middle", weight: 700, fill: "accent" },
    { kind: "text", x: 262, y: 115, text: "H", size: 14, anchor: "middle", weight: 700, fill: "accent" },
    { kind: "text", x: 180, y: 210, text: "CH₄", size: 12, anchor: "middle", fill: "muted" },
  ];
}

export function chemLayout(spec: Extract<FigureSpec, { kind: "chem" }>): ChemLayout {
  const shapes: ChemShape[] =
    spec.variant === "particle-box" ? particleBoxShapes()
      : spec.variant === "periodic" ? periodicShapes()
        : spec.variant === "ionic" ? ionicShapes()
          : spec.variant === "covalent" ? covalentShapes()
            : spec.variant === "metallic" ? metallicShapes()
              : spec.variant === "mole" ? moleShapes()
                : spec.variant === "chart" ? chartShapes(spec)
                  : spec.variant === "ph" ? phShapes()
                    : spec.variant === "electrolysis" ? electrolysisShapes()
                      : spec.variant === "flame" ? flameShapes()
                        : organicShapes();
  return { width: CHEM_W, height: CHEM_H, shapes };
}

// ── flow (a process or a branch) ────────────────────────────────────────────
//
// Computing and biology teach an ORDER: a packet is addressed, routed and
// reassembled; blood goes body → right heart → lungs → left heart → body; an
// enzyme either fits its substrate or it does not. A paragraph can list those
// steps, but a list does not show which step follows which, and it cannot show
// a loop at all.
//
// The geometry is deliberately a small, vertical grid rather than a general
// graph layout. Two columns fit a 320-px phone, a back edge is routed around
// the left margin so it cannot be mistaken for the next step, and every box
// grows to contain its own wrapped label. A node is never clipped and a label
// is never dropped: the drawing has to be readable before it can teach.

export const FLOW_W = 340;
const FLOW_PAD = 10;
const FLOW_GAP = 26;
const FLOW_NODE_PAD = 11;

export interface FlowNodeLayout {
  id: string;
  label: string;
  detail?: string;
  kind: "start" | "process" | "decision" | "end";
  row: number;
  col: 0 | 1;
  x: number;
  y: number;
  w: number;
  h: number;
  lines: string[];
  /** The detail, already wrapped to the node's width. Rendering only the raw
   *  string put a long aside outside a 150-px column; the node height counted
   *  these lines, so the layout and the picture disagreed. */
  detailLines: string[];
}

export interface FlowEdgeLayout {
  from: string;
  to: string;
  label?: string;
  path: string;
  labelX: number;
  labelY: number;
  arrow: string;
}

export interface FlowLayout {
  width: number;
  height: number;
  nodes: FlowNodeLayout[];
  edges: FlowEdgeLayout[];
}

/** Break a label into lines that fit the box. The 6.4-px estimate is for the
 *  10.5-px sans face the renderer uses; a short word is never split, because a
 *  broken word is harder to read than a slightly wide line. */
function flowLines(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxChars || current === "") {
      current = next;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [""];
}

/** Does an axis-aligned segment pass through a node's box? Back edges are
 *  routed with this rather than trusting a lane: moving `found` and `discard`
 *  made the current picture clean, but the next flow with a back edge from the
 *  right column would have crossed the left one exactly as this one did. */
function flowSegmentHitsNode(
  x1: number, y1: number, x2: number, y2: number,
  node: { x: number; y: number; w: number; h: number },
  pad = 2,
): boolean {
  const minX = Math.min(x1, x2) - pad;
  const maxX = Math.max(x1, x2) + pad;
  const minY = Math.min(y1, y2) - pad;
  const maxY = Math.max(y1, y2) + pad;
  return maxX >= node.x && minX <= node.x + node.w && maxY >= node.y && minY <= node.y + node.h;
}

function flowArrow(x: number, y: number, angle: number): string {
  const size = 7;
  const back = angle + Math.PI;
  const left = { x: x + Math.cos(back + 0.42) * size, y: y + Math.sin(back + 0.42) * size };
  const right = { x: x + Math.cos(back - 0.42) * size, y: y + Math.sin(back - 0.42) * size };
  return `${x},${y} ${left.x},${left.y} ${right.x},${right.y}`;
}

export function flowLayout(spec: Extract<FigureSpec, { kind: "flow" }>): FlowLayout {
  if (!Array.isArray(spec.nodes) || spec.nodes.length < 2) {
    throw new Error("flow figure needs at least two nodes");
  }
  const ids = new Set<string>();
  for (const node of spec.nodes) {
    if (!node.id.trim()) throw new Error("flow node needs an id");
    if (ids.has(node.id)) throw new Error(`duplicate flow node id: ${node.id}`);
    ids.add(node.id);
  }

  const usesColumn = spec.nodes.some((node) => (node.col ?? 0) === 1);
  const nodeW = usesColumn ? 150 : 260;
  const xFor = (col: 0 | 1): number =>
    usesColumn ? (col === 0 ? FLOW_PAD : FLOW_W - FLOW_PAD - nodeW) : (FLOW_W - nodeW) / 2;
  const maxChars = usesColumn ? 23 : 41;

  const prepared = spec.nodes.map((node, index) => {
    const row = node.row ?? index;
    if (!Number.isInteger(row) || row < 0) throw new Error(`flow node ${node.id} has an invalid row`);
    const lines = flowLines(node.label, maxChars);
    const detailLines = node.detail ? flowLines(node.detail, maxChars + 2) : [];
    // THE PITCH IS THE PHONE'S TYPE SIZE. Lines set 13 units apart collided as
    // soon as the narrow-screen rule made the type legible (13.5 units in a
    // 231-px card), because a wrapped line's box is taller than 13. Seventeen
    // units leaves room for the type the phone actually renders without
    // changing the labels a wide page shows.
    const height = Math.max(44, FLOW_NODE_PAD * 2 + lines.length * 17 + detailLines.length * 17 + 6);
    return {
      id: node.id,
      label: node.label,
      ...(node.detail ? { detail: node.detail } : {}),
      kind: node.kind ?? "process",
      row,
      col: node.col ?? 0,
      x: xFor(node.col ?? 0),
      y: 0,
      w: nodeW,
      h: height,
      lines,
      detailLines,
    };
  });

  // Row heights come from the boxes in that row, so a two-line label pushes
  // only its own row down. The top of the next row is computed after every
  // node in the current one has a height.
  const rows = [...new Set(prepared.map((node) => node.row))].sort((a, b) => a - b);
  let cursor = FLOW_PAD;
  for (const row of rows) {
    const inRow = prepared.filter((node) => node.row === row);
    const height = Math.max(...inRow.map((node) => node.h));
    for (const node of inRow) {
      node.y = cursor;
      node.h = height;
    }
    cursor += height + FLOW_GAP;
  }

  const byId = new Map(prepared.map((node) => [node.id, node]));
  const edges: FlowEdgeLayout[] = spec.edges.map((edge) => {
    const from = byId.get(edge.from);
    const to = byId.get(edge.to);
    if (!from || !to) throw new Error(`flow edge names a missing node: ${edge.from} → ${edge.to}`);
    if (from.id === to.id) throw new Error("a flow edge cannot point at its own node");

    let path: string;
    let labelX: number;
    let labelY: number;
    let arrow: string;

    if (to.row === from.row && to.col !== from.col) {
      // A SIDE-BY-SIDE BRANCH: the target is on the same row, so a downward
      // path would leave the source's bottom and climb into the target's top.
      // `loops` did exactly that ("more items?" to "stop and show total"). Draw
      // the edge horizontally between the facing sides instead.
      const rightward = to.x > from.x;
      const sx = rightward ? from.x + from.w : from.x;
      const sy = from.y + from.h / 2;
      const tx = rightward ? to.x : to.x + to.w;
      const ty = to.y + to.h / 2;
      path = `M ${sx} ${sy} L ${tx} ${ty}`;
      labelX = (sx + tx) / 2;
      labelY = sy - 6;
      arrow = flowArrow(tx, ty, rightward ? 0 : Math.PI);
    } else if (to.y < from.y) {
      // A BACK EDGE: travel up an outside margin so it cannot be mistaken for
      // the next step in the column. The side is CHOSEN, not assumed: the first
      // version always left from the left edge, so a back edge out of the right
      // column crossed the node in the left one. Try each margin, reject a route
      // whose horizontal runs pass through any other node, and fall back to the
      // target's own side only when both are blocked.
      const sy = from.y + from.h / 2;
      const ty = to.y + to.h / 2;
      const left = {
        path: `M ${from.x} ${sy} L 4 ${sy} L 4 ${ty} L ${to.x} ${ty}`,
        lane: 4,
        labelX: 12,
        arrow: flowArrow(to.x, ty, 0),
        side: "left" as const,
        segments: [
          [from.x, sy, 4, sy],
          [4, sy, 4, ty],
          [4, ty, to.x, ty],
        ] as const,
      };
      const rightLane = FLOW_W - 4;
      const right = {
        path: `M ${from.x + from.w} ${sy} L ${rightLane} ${sy} L ${rightLane} ${ty} L ${to.x + to.w} ${ty}`,
        lane: rightLane,
        labelX: rightLane - 8,
        arrow: flowArrow(to.x + to.w, ty, Math.PI),
        side: "right" as const,
        segments: [
          [from.x + from.w, sy, rightLane, sy],
          [rightLane, sy, rightLane, ty],
          [rightLane, ty, to.x + to.w, ty],
        ] as const,
      };
      const clear = (candidate: { segments: readonly (readonly [number, number, number, number])[] }) => candidate.segments.every(([ax, ay, bx, by]) =>
        prepared.every((node) => node === from || node === to || !flowSegmentHitsNode(ax, ay, bx, by, node)));
      const chosen = clear(left) ? left : clear(right) ? right : to.col === 0 ? left : right;
      path = chosen.path;
      labelX = chosen.labelX;
      labelY = (sy + ty) / 2;
      arrow = chosen.arrow;
    } else {
      const sx = from.x + from.w / 2;
      const sy = from.y + from.h;
      const tx = to.x + to.w / 2;
      const ty = to.y;
      path = `M ${sx} ${sy} L ${tx} ${ty}`;
      labelX = (sx + tx) / 2;
      labelY = (sy + ty) / 2 - 4;
      arrow = flowArrow(tx, ty, Math.atan2(ty - sy, tx - sx));
    }

    return edge.label
      ? { from: edge.from, to: edge.to, label: edge.label, path, labelX, labelY, arrow }
      : { from: edge.from, to: edge.to, path, labelX, labelY, arrow };
  });

  const lastRow = prepared.reduce((max, node) => Math.max(max, node.row), 0);
  const lastY = prepared
    .filter((node) => node.row === lastRow)
    .reduce((max, node) => Math.max(max, node.y + node.h), 0);

  return {
    width: FLOW_W,
    height: lastY + FLOW_PAD,
    nodes: prepared,
    edges,
  };
}

// ── distribution ───────────────────────────────────────────────────────────

export const DIST_W = 340;
export const DIST_H = 220;

export interface DistributionLayout {
  width: number;
  height: number;
  baselineY: number;
  plotTop: number;
  bars: { x: number; y: number; w: number; h: number; label: string; count: number; highlight: boolean }[];
  markers: { x: number; label: string; tone: "accent" | "muted" }[];
  xLabel?: string;
  yLabel?: string;
}

/** Bars are counts in named bins, and the markers are where a mean or median
 *  sits in BAR-INDEX space. A distribution is a shape; a list of values is not. */
export function distributionLayout(spec: Extract<FigureSpec, { kind: "distribution" }>): DistributionLayout {
  if (!Array.isArray(spec.bins) || spec.bins.length < 2) throw new Error("distribution needs at least two bins");
  if (spec.bins.some((bin) => !Number.isFinite(bin.count) || bin.count < 0)) throw new Error("distribution bin counts must be non-negative");
  const n = spec.bins.length;
  const pad = 34;
  const gap = 8;
  const baselineY = DIST_H - 40;
  const plotTop = 28;
  const plotW = DIST_W - pad * 2;
  const step = plotW / n;
  const w = Math.max(10, step - gap);
  const max = Math.max(1, ...spec.bins.map((bin) => bin.count));
  const bars = spec.bins.map((bin, i) => {
    const h = (bin.count / max) * (baselineY - plotTop);
    return {
      x: pad + i * step + gap / 2,
      y: baselineY - h,
      w,
      h,
      label: bin.label,
      count: bin.count,
      highlight: Boolean(bin.highlight),
    };
  });
  const markers = (spec.markers ?? []).map((marker) => {
    if (!Number.isFinite(marker.at) || marker.at < 0 || marker.at > n - 1) {
      throw new Error(`distribution marker is outside the bins: ${marker.at}`);
    }
    return {
      x: pad + (marker.at + 0.5) * step,
      label: marker.label,
      tone: marker.tone ?? "muted",
    };
  });
  return { width: DIST_W, height: DIST_H, baselineY, plotTop, bars, markers, xLabel: spec.xLabel, yLabel: spec.yLabel };
}

// ── hierarchy ──────────────────────────────────────────────────────────────

export const HIER_W = 340;

export interface HierarchyLayout {
  width: number;
  height: number;
  root: { x: number; y: number; w: number; h: number; lines: string[]; detailLines: string[] };
  branches: { x: number; y: number; w: number; h: number; lines: string[]; detailLines: string[] }[];
  outcome: { x: number; y: number; w: number; h: number; lines: string[]; detailLines: string[] };
  connectors: { x1: number; y1: number; x2: number; y2: number }[];
}

export function hierarchyLayout(spec: Extract<FigureSpec, { kind: "hierarchy" }>): HierarchyLayout {
  if (!Array.isArray(spec.branches) || spec.branches.length < 2 || spec.branches.length > 3) {
    throw new Error("hierarchy needs two or three branches");
  }
  const pad = 12;
  const gap = 10;
  const rootW = 220;
  const rootH = 40;
  const branchY = 76;
  const branchH = 92;
  const outcomeY = branchY + branchH + 28;
  const outcomeH = 44;
  const branchW = (HIER_W - pad * 2 - gap * (spec.branches.length - 1)) / spec.branches.length;
  const root = { x: (HIER_W - rootW) / 2, y: 12, w: rootW, h: rootH, lines: flowLines(spec.root, 30), detailLines: [] as string[] };
  const branches = spec.branches.map((branch, i) => ({
    x: pad + i * (branchW + gap),
    y: branchY,
    w: branchW,
    h: branchH,
    lines: flowLines(branch.label, 13),
    detailLines: branch.detail ? flowLines(branch.detail, 16) : [],
  }));
  const outcomeW = 250;
  const outcome = { x: (HIER_W - outcomeW) / 2, y: outcomeY, w: outcomeW, h: outcomeH, lines: flowLines(spec.outcome, 32), detailLines: [] as string[] };
  const connectors = [];
  for (const branch of branches) {
    connectors.push({ x1: root.x + root.w / 2, y1: root.y + root.h, x2: branch.x + branch.w / 2, y2: branch.y });
    connectors.push({ x1: branch.x + branch.w / 2, y1: branch.y + branch.h, x2: outcome.x + outcome.w / 2, y2: outcome.y });
  }
  return { width: HIER_W, height: outcomeY + outcomeH + 12, root, branches, outcome, connectors };
}

// ── circle ─────────────────────────────────────────────────────────────────

export const CIRCLE_W = 340;
export const CIRCLE_H = 280;
export const CIRCLE_R = 100;

export interface CircleLayout {
  width: number;
  height: number;
  cx: number;
  cy: number;
  r: number;
  points: { x: number; y: number; label?: string; labelX: number; labelY: number; tone: "accent" | "muted" }[];
  chords: { x1: number; y1: number; x2: number; y2: number }[];
  radii: { x1: number; y1: number; x2: number; y2: number }[];
  angleMarks: { d: string; labelX: number; labelY: number; label?: string }[];
  centerLabel?: string;
  radiusLabel?: string;
}

export function circleLayout(spec: Extract<FigureSpec, { kind: "circle" }>): CircleLayout {
  const cx = CIRCLE_W / 2;
  const cy = CIRCLE_H / 2;
  const r = CIRCLE_R;
  const points = spec.points.map((point) => {
    const angle = (point.angle * Math.PI) / 180;
    const x = cx + Math.cos(angle) * r;
    const y = cy - Math.sin(angle) * r;
    return {
      x,
      y,
      label: point.label,
      labelX: cx + Math.cos(angle) * (r + 19),
      labelY: cy - Math.sin(angle) * (r + 19) + 4,
      tone: point.tone ?? "accent" as const,
    };
  });
  const chords = (spec.chords ?? []).map(([a, b]) => {
    if (!points[a] || !points[b]) throw new Error(`circle chord names a missing point: ${a}-${b}`);
    return { x1: points[a].x, y1: points[a].y, x2: points[b].x, y2: points[b].y };
  });
  const radii = (spec.radii ?? []).map((index) => {
    if (!points[index]) throw new Error(`circle radius names a missing point: ${index}`);
    return { x1: cx, y1: cy, x2: points[index].x, y2: points[index].y };
  });
  const angleMarks = (spec.angles ?? []).map((mark) => {
    const origin = mark.at === "center" ? { x: cx, y: cy } : points[mark.at];
    if (!origin) throw new Error(`circle angle names a missing point: ${mark.at}`);
    if (!points[mark.from] || !points[mark.to]) throw new Error(`circle angle names a missing ray: ${mark.from}-${mark.to}`);
    const a0 = Math.atan2(points[mark.from].y - origin.y, points[mark.from].x - origin.x);
    const a1 = Math.atan2(points[mark.to].y - origin.y, points[mark.to].x - origin.x);
    let delta = a1 - a0;
    while (delta > Math.PI) delta -= Math.PI * 2;
    while (delta < -Math.PI) delta += Math.PI * 2;
    const radius = Math.max(18, Math.min(60, mark.radius ?? 26));
    const sx = origin.x + Math.cos(a0) * radius;
    const sy = origin.y + Math.sin(a0) * radius;
    const ex = origin.x + Math.cos(a0 + delta) * radius;
    const ey = origin.y + Math.sin(a0 + delta) * radius;
    const mid = a0 + delta / 2;
    return {
      d: `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${radius} ${radius} 0 0 ${delta > 0 ? 1 : 0} ${ex.toFixed(2)} ${ey.toFixed(2)}`,
      labelX: origin.x + Math.cos(mid) * (radius + 12),
      labelY: origin.y + Math.sin(mid) * (radius + 12) + 4,
      label: mark.label,
    };
  });
  return { width: CIRCLE_W, height: CIRCLE_H, cx, cy, r, points, chords, radii, angleMarks, centerLabel: spec.centerLabel, radiusLabel: spec.radiusLabel };
}

// ── wave ───────────────────────────────────────────────────────────────────

export const WAVE_W = 340;
export const WAVE_H = 220;

export interface WaveLayout {
  width: number;
  height: number;
  left: number;
  right: number;
  mid: number;
  amplitude: number;
  paths: { d: string; label?: string; dashed?: boolean }[];
  markers: { x: number; y1: number; y2: number; labelY: number; label: string }[];
  spans: { x1: number; x2: number; y: number; label: string }[];
  xLabel?: string;
  yLabel?: string;
}

export function waveLayout(spec: Extract<FigureSpec, { kind: "wave" }>): WaveLayout {
  if (!Number.isFinite(spec.cycles) || spec.cycles <= 0) throw new Error("wave needs a positive cycle count");
  const left = 28;
  const right = WAVE_W - 18;
  const mid = 108;
  const amplitude = Math.max(8, Math.min(70, spec.amplitude ?? 50));
  const pathFor = (cycles: number, amp: number) => {
    const steps = 160;
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = left + t * (right - left);
      const y = mid - Math.sin(t * cycles * Math.PI * 2) * amp;
      d += `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)} `;
    }
    return d.trim();
  };
  const paths: WaveLayout["paths"] = [{ d: pathFor(spec.cycles, amplitude) }];
  if (spec.second) paths.push({ d: pathFor(spec.second.cycles, Math.max(8, Math.min(70, spec.second.amplitude ?? amplitude))), label: spec.second.label, dashed: true });
  const markers = (spec.markers ?? []).map((marker, index) => {
    if (!Number.isFinite(marker.at) || marker.at < 0 || marker.at > 1) throw new Error(`wave marker is outside the axis: ${marker.at}`);
    return { x: left + marker.at * (right - left), y1: mid - amplitude - 8, y2: mid + amplitude + 8, labelY: mid - amplitude - 14 - (index % 2) * 14, label: marker.label };
  });
  const spans = (spec.spans ?? []).map((span) => {
    if (!Number.isFinite(span.from) || !Number.isFinite(span.to) || span.from < 0 || span.to > 1 || span.to <= span.from) {
      throw new Error(`wave span is outside the axis: ${span.from}-${span.to}`);
    }
    return {
      x1: left + span.from * (right - left),
      x2: left + span.to * (right - left),
      y: Math.max(16, mid - amplitude - 22),
      label: span.label,
    };
  });
  return { width: WAVE_W, height: WAVE_H, left, right, mid, amplitude, paths, markers, spans, xLabel: spec.xLabel, yLabel: spec.yLabel };
}

export function atomLayout(spec: Extract<FigureSpec, { kind: "atom" }>): AtomLayout {
  const shown = spec.shells.slice(0, 3);
  const shells: AtomShell[] = shown.map((count, i) => {
    const radius = 48 + i * 30;
    const electrons = Math.max(0, Math.min(8, Math.round(Number(count) || 0)));
    const offset = -Math.PI / 2 + i * 0.28;
    return {
      radius,
      electrons: Array.from({ length: electrons }, (_, j) => {
        const angle = offset + (2 * Math.PI * j) / Math.max(electrons, 1);
        return { x: ATOM_CX + Math.cos(angle) * radius, y: ATOM_CY + Math.sin(angle) * radius };
      }),
    };
  });
  const electronsTotal = spec.shells.reduce((n, count) => n + Math.max(0, Math.round(Number(count) || 0)), 0);
  return {
    width: ATOM_W,
    height: ATOM_H,
    cx: ATOM_CX,
    cy: ATOM_CY,
    nucleusRadius: ATOM_NUCLEUS_R,
    shells,
    electronsTotal,
    truncated: spec.shells.length > 3,
  };
}
