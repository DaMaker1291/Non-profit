// ─────────────────────────────────────────────────────────────────────────────
// A DRAWING BUILT FOR THE FRAME, NOT A PAGE DRAWING MADE SMALL.
//
// The walkthrough frame is narrow: about 250 px inside a 320 px phone. A plan
// figure is drawn for the page's full column, so reusing it here shrank its
// labels to 7.5 px — measured, on 62 figures, by `scripts/lesson-walk.mjs`. A
// label a learner cannot read is worse than no drawing, so the frame gets its
// own: one idea, at most four labels, every label 12 px or larger at 320.
//
// The rule that keeps it honest, in the owner's words: draw a new figure for the
// frame; if a label cannot fit at 12 px, drop the label and let the picture show
// one idea only. Nothing here is a page figure with the text removed.
//
// PURE. The geometry is in the renderer (`components/frame-figure.tsx`) so the
// suite can assert the specs and the browser can measure the drawn labels.
// ─────────────────────────────────────────────────────────────────────────────

import { SWAHILI_FRAME_FIGURES } from "./lesson-frame-figures-sw";
import { ARABIC_FRAME_FIGURES } from "./lesson-frame-figures-ar";
import { HINDI_FRAME_FIGURES } from "./lesson-frame-figures-hi";
import { BENGALI_FRAME_FIGURES } from "./lesson-frame-figures-bn";
import { HAUSA_FRAME_FIGURES } from "./lesson-frame-figures-ha";
import { AMHARIC_FRAME_FIGURES } from "./lesson-frame-figures-am";
import { INDONESIAN_FRAME_FIGURES } from "./lesson-frame-figures-id";
import { VIETNAMESE_FRAME_FIGURES } from "./lesson-frame-figures-vi";
import { SPANISH_FRAME_FIGURES } from "./lesson-frame-figures-es";
import { FRENCH_FRAME_FIGURES } from "./lesson-frame-figures-fr";
import { PORTUGUESE_FRAME_FIGURES } from "./lesson-frame-figures-pt";

/** Two prices side by side: the same cut, a different starting amount. */
export interface PriceCardsSpec {
  readonly kind: "price-cards";
  /** Two cards, each the price before and after the same reduction. */
  readonly cards: readonly { readonly price: string; readonly reduced: string }[];
}

/** One bar, cut into parts, with what the whole bar is worth above it. */
export interface BarPartsSpec {
  readonly kind: "bar-parts";
  readonly parts: readonly string[];
  /** Wider than narrow, in the same order as `parts`, so the shape says the size. */
  readonly weights?: readonly number[];
  readonly total: string;
}

/** Two or three quantities compared as bars. The category label sits to the
 *  LEFT of its bar and the value inside it, so nothing is printed under a shape
 *  — a label below a bar reads as a caption for the next one. */
export interface BarsSpec {
  readonly kind: "bars";
  readonly bars: readonly {
    readonly label: string;
    readonly value: string;
    /** Relative length, 0–1. The picture says "this much", not a scale. */
    readonly weight: number;
  }[];
}

/** Two traces of the same width: the same medium, a different number of cycles.
 *  Frequency is a count in a fixed space, and that is what the shape shows. */
export interface FrameWaveSpec {
  readonly kind: "frame-wave";
  readonly traces: readonly { readonly label: string; readonly cycles: number }[];
}

/** A circle with one sector marked: the angle is the fraction, so the slice is
 *  the picture. Two labels at most, both inside the frame. */
export interface CircleSectorSpec {
  readonly kind: "frame-circle";
  /** The marked sector, in degrees, counted clockwise from 12 o'clock. */
  readonly sectorDegrees: number;
  readonly angleLabel: string;
  readonly noteLabel: string;
}

/** A ray crossing a boundary, with both angles marked from the normal. The
 *  normal is the dashed vertical line; the angles are arcs between that line
 *  and each ray, not between the ray and the surface. */
export interface OpticsRaySpec {
  readonly kind: "optics-ray";
  /** The angle in the first medium, measured from the normal. */
  readonly incidentDegrees: number;
  /** The angle in the second medium, measured from the normal. */
  readonly refractedDegrees: number;
  readonly topLabel: string;
  readonly bottomLabel: string;
}

export type FrameFigureSpec = PriceCardsSpec | BarPartsSpec | CircleSectorSpec | BarsSpec | FrameWaveSpec | OpticsRaySpec;

export interface FrameFigure {
  readonly spec: FrameFigureSpec;
  /** What the drawing shows, for a screen reader and the frame's read-aloud.
   *  Never printed under the drawing: the picture is the frame's second way in,
   *  not a second paragraph. */
  readonly description: string;
}

/** The frame drawings that exist, by concept. A concept absent from this map
 *  has no frame drawing, and its opening frame is text — which is the honest
 *  state for a lesson nobody has drawn one for. */
export const FRAME_FIGURES: Record<string, FrameFigure> = {
  percentages: {
    spec: {
      kind: "price-cards",
      cards: [
        { price: "£40", reduced: "£34" },
        { price: "£400", reduced: "£340" },
      ],
    },
    description:
      "Two prices side by side. £40 becomes £34, and £400 becomes £340. The cut is the same share of each price. The starting prices are not the same.",
  },
  "algebra-expressions": {
    spec: { kind: "bar-parts", parts: ["3x", "4"], weights: [3, 1], total: "3x + 4" },
    description:
      "One bar cut into two parts, 3x and 4. The whole bar is 3x + 4, so the 4 is part of the length and cannot be dropped.",
  },

  "sound-acoustics": {
    spec: {
      kind: "frame-wave",
      traces: [
        { label: "low pitch", cycles: 2 },
        { label: "high pitch", cycles: 6 },
      ],
    },
    description:
      "Two traces of the same width. The top one fits two waves, the bottom one fits six. More waves in the same space is a higher frequency, and a higher pitch.",
  },
  "gravity-fields": {
    spec: {
      kind: "bars",
      bars: [
        { label: "1 radius", value: "9.8 N", weight: 1 },
        { label: "2 radii", value: "2.5 N", weight: 0.25 },
      ],
    },
    description:
      "The weight of one kilogram at two distances from the Earth's centre. At 1 radius it is 9.8 newtons. At 2 radii it is about 2.5 newtons, a quarter as much. The bars show the two weights to scale.",
  },
  astrophysics: {
    spec: {
      kind: "bars",
      bars: [
        { label: "1 pc", value: "100×", weight: 1 },
        { label: "10 pc", value: "1×", weight: 0.01 },
      ],
    },
    description:
      "A star at 1 pc is 100 times brighter than the same star at 10 pc. The nearer distance gives 100× the brightness; at 10 pc the brightness is 1×, because brightness falls with the square of the distance.",
  },
  momentum: {
    spec: {
      kind: "bars",
      bars: [
        { label: "before", value: "6 kg m/s", weight: 1 },
        { label: "after", value: "6 kg m/s", weight: 1 },
      ],
    },
    description:
      "Momentum before a collision and after it. Both bars show 6 kg m/s, so they are the same length: in a closed system the total momentum does not change.",
  },
  photosynthesis: {
    spec: {
      kind: "bars",
      bars: [
        { label: "dim light", value: "slow", weight: 0.3 },
        { label: "brighter", value: "faster", weight: 0.7 },
        { label: "very bright", value: "no change", weight: 0.7 },
      ],
    },
    description:
      "The rate of photosynthesis as light gets brighter. It rises at first, then stops rising: something else, such as carbon dioxide or temperature, is now the limiting factor.",
  },
  enzymes: {
    spec: {
      kind: "bars",
      bars: [
        { label: "10 °C", value: "slow", weight: 0.25 },
        { label: "37 °C", value: "fastest", weight: 1 },
        { label: "80 °C", value: "none", weight: 0.02 },
      ],
    },
    description:
      "The rate of an enzyme reaction at 10 °C, 37 °C and 80 °C. It is slow when cold, fastest at 37 °C near body temperature, and none at 80 °C because the active site is denatured by heat.",
  },
  diffusion: {
    spec: {
      kind: "bars",
      bars: [
        { label: "short path", value: "fast", weight: 1 },
        { label: "long path", value: "slow", weight: 0.2 },
      ],
    },
    description:
      "The same substance diffusing over a short distance and a long one. The shorter the distance, the faster the net movement.",
  },
  respiration: {
    spec: {
      kind: "bars",
      bars: [
        { label: "with oxygen", value: "30 ATP", weight: 1 },
        { label: "no oxygen", value: "2 ATP", weight: 0.07 },
      ],
    },
    description:
      "Energy captured from one glucose molecule. Aerobic respiration yields about 30 ATP. With no oxygen it yields 2 ATP, because the breakdown stops early. The bars show both amounts to scale.",
  },

  "circle-geometry-adv": {
    spec: {
      kind: "bars",
      bars: [
        { label: "at centre", value: "80°", weight: 1 },
        { label: "at edge", value: "40°", weight: 0.5 },
      ],
    },
    description:
      "Two angles on the same arc. The angle at the centre is 80 degrees. The angle at the edge is 40 degrees, exactly half.",
  },
  "proportional-graphs": {
    spec: {
      kind: "bars",
      bars: [
        { label: "4 pens", value: "£6", weight: 0.5 },
        { label: "8 pens", value: "£12", weight: 1 },
      ],
    },
    description:
      "Twice as many pens cost twice as much. 4 pens cost £6, and 8 pens cost £12. The rate stays the same, which is what direct proportion means.",
  },
  "mixture-problems": {
    spec: {
      kind: "bars",
      bars: [
        { label: "acid", value: "2 parts", weight: 0.4 },
        { label: "water", value: "3 parts", weight: 0.6 },
      ],
    },
    description:
      "A mixture of 2 parts acid and 3 parts water. The whole is 5 parts, so acid is two fifths and water is three fifths. The bars show the 2 parts and the 3 parts to scale.",
  },
  "circle-area-arc": {
    spec: { kind: "frame-circle", sectorDegrees: 90, angleLabel: "90°", noteLabel: "quarter of the circle" },
    description:
      "A circle with a quarter of it marked. A 90 degree slice is one quarter of 360, so its arc is one quarter of the circumference and its area is one quarter of the circle's area.",
  },

  "equations-stoich": {
    spec: {
      kind: "bars",
      bars: [
        { label: "H₂", value: "2 mol", weight: 0.66 },
        { label: "O₂", value: "1 mol", weight: 0.33 },
        { label: "H₂O", value: "2 mol", weight: 0.66 },
      ],
    },
    description:
      "The ratio in 2H₂ + O₂ gives 2H₂O. 2 mol of hydrogen need 1 mol of oxygen, and they make 2 mol of water. The coefficients are the ratio of amounts.",
  },
  "algorithms-sort": {
    spec: {
      kind: "bars",
      bars: [
        { label: "8 items", value: "28 compares", weight: 0.23 },
        { label: "16 items", value: "120 compares", weight: 1 },
      ],
    },
    description:
      "Comparisons a bubble sort makes as the list grows. 8 items take 28 comparisons. 16 items take 120. Doubling the list roughly quadruples the work.",
  },
  "statistics-data": {
    spec: {
      kind: "bars",
      bars: [
        { label: "median", value: "12", weight: 0.57 },
        { label: "mean", value: "21", weight: 1 },
      ],
    },
    description:
      "One set of readings with a single high outlier. The median stays at 12, in the middle of the group. The mean rises to 21, pulled up by the outlier.",
  },
  magnetism: {
    spec: {
      kind: "bars",
      bars: [
        { label: "2 A", value: "F", weight: 0.5 },
        { label: "4 A", value: "2F", weight: 1 },
      ],
    },
    description:
      "The force on a wire in a magnetic field doubles when the current doubles. 2 A gives force F, and 4 A gives 2F, because the force is proportional to the current.",
  },

  "thermal-physics": {
    spec: {
      kind: "bars",
      bars: [
        { label: "aluminium", value: "900", weight: 0.22 },
        { label: "water", value: "4200", weight: 1 },
      ],
    },
    description:
      "Specific heat capacity in joules per kilogram per degree. Aluminium takes 900 joules to warm one kilogram by one degree. Water takes 4200, so water warms slowly.",
  },
  "pressure-fluids": {
    spec: {
      kind: "bars",
      bars: [
        { label: "1 m deep", value: "10 kPa", weight: 0.33 },
        { label: "3 m deep", value: "30 kPa", weight: 1 },
      ],
    },
    description:
      "Pressure in water rises with depth. At one metre the water adds about 10 kilopascals. At three metres it adds about 30, because there is three times as much water above.",
  },
  "work-power": {
    spec: {
      kind: "bars",
      bars: [
        { label: "20 N", value: "60 J", weight: 0.5 },
        { label: "40 N", value: "120 J", weight: 1 },
      ],
    },
    description:
      "The same push over 3 metres. A force of 20 N does 60 J of work. 40 N over the same distance does twice the work, 120 J. The bars show the two work values to scale.",
  },
  "light-optics": {
    spec: {
      kind: "optics-ray",
      incidentDegrees: 30,
      refractedDegrees: 22,
      topLabel: "air",
      bottomLabel: "water",
    },
    description:
      "A ray in air meets the water surface at 30 degrees to the normal. It bends towards the normal in the water, to about 22 degrees, because light travels slower in water than in air.",
  },

  "newton-laws": {
    spec: {
      kind: "bars",
      bars: [
        { label: "2 kg", value: "4 N", weight: 0.5 },
        { label: "4 kg", value: "8 N", weight: 1 },
      ],
    },
    description:
      "The same acceleration, 2 m/s², for two masses. 2 kg needs 4 N. 4 kg needs 8 N, because force is proportional to mass. The bars show the 2 kg and 4 kg forces to scale.",
  },
  "energy-conservation": {
    spec: {
      kind: "bars",
      bars: [
        { label: "at the top", value: "490 J", weight: 1 },
        { label: "at ground", value: "490 J", weight: 1 },
      ],
    },
    description:
      "A ten kilogram box held five metres up has about 490 joules of gravitational potential energy. With no air resistance, that becomes 490 joules of kinetic energy just before it lands.",
  },
  "waves-basics": {
    spec: {
      kind: "bars",
      bars: [
        { label: "1 Hz", value: "6 m", weight: 1 },
        { label: "2 Hz", value: "3 m", weight: 0.5 },
      ],
    },
    description:
      "Waves in the same medium keep the same speed. At 6 m/s, a 1 Hz wave has a wavelength of 6 m. A 2 Hz wave has a wavelength of 3 m. Each frequency is shown against its wavelength.",
  },

  "atoms-nucleus": {
    spec: {
      kind: "bars",
      bars: [
        { label: "protons", value: "6", weight: 0.75 },
        { label: "neutrons", value: "8", weight: 1 },
      ],
    },
    description:
      "A carbon-14 nucleus. 6 protons give the element, carbon. 8 neutrons add mass, so the mass number is 14. The bar lengths show the 6 protons and 8 neutrons in the same nucleus.",
  },
  "em-induction": {
    spec: {
      kind: "bars",
      bars: [
        { label: "primary", value: "12 V", weight: 0.5 },
        { label: "secondary", value: "24 V", weight: 1 },
      ],
    },
    description:
      "An ideal transformer with twice as many turns on the secondary coil. 12 V across the primary gives 24 V across the secondary. In an ideal transformer the voltage follows the turns ratio. The bars show the two voltages to scale.",
  },
  cybersecurity: {
    spec: {
      kind: "bars",
      bars: [
        { label: "4 digits", value: "10 000", weight: 0.01 },
        { label: "6 digits", value: "1 000 000", weight: 1 },
      ],
    },
    description:
      "The number of 4-digit and 6-digit PINs a brute force attack could try. 4 digits give 10,000 combinations. 6 digits give 1,000,000, which is a hundred times as many, so the bars differ hugely in length.",
  },
  "what-is-code": {
    spec: {
      kind: "bar-parts",
      parts: ["2", "3"],
      weights: [0.4, 0.6],
      total: "5",
    },
    description:
      "A program takes two inputs, 2 and 3, adds them, and returns 5. The bar shows the 2 and 3 joined, and the 5 above it is the output.",
  },

  recursion: {
    spec: {
      kind: "bars",
      bars: [
        { label: "n = 3", value: "3 calls", weight: 0.6 },
        { label: "n = 5", value: "5 calls", weight: 1 },
      ],
    },
    description:
      "A recursive factorial calls itself once for each step down to the base case. For n = 3 it makes three calls. For n = 5 it makes five. Each call waits on the call stack until the base case returns.",
  },
  "databases-sql": {
    spec: {
      kind: "bars",
      bars: [
        { label: "all rows", value: "100", weight: 1 },
        { label: "matched", value: "12", weight: 0.12 },
      ],
    },
    description:
      "A SELECT query over a table of 100 records. The WHERE clause keeps only the 12 rows that match its test. The query returns those 12 rows, not the whole table. The bars show 100 rows and 12 matched.",
  },
  "ai-basics": {
    spec: {
      kind: "bars",
      bars: [
        { label: "training", value: "80", weight: 0.8 },
        { label: "test", value: "20", weight: 0.2 },
      ],
    },
    description:
      "A common split of 100 labelled examples. 80 go to training the model. 20 are held back to test it on examples it has never seen. The bars show the 80 and the 20 to scale.",
  },
  networks: {
    spec: {
      kind: "bar-parts",
      parts: ["header", "data"],
      weights: [0.4, 0.6],
      total: "packet",
    },
    description:
      "One packet of data sent across a network. The header carries the source address, the destination address and the sequence number. The data is the part of the message being carried.",
  },

  loops: {
    spec: {
      kind: "bars",
      bars: [
        { label: "1 to 4", value: "4 turns", weight: 0.5 },
        { label: "1 to 8", value: "8 turns", weight: 1 },
      ],
    },
    description:
      "A for loop running from 1 to 4 makes 4 iterations. Running from 1 to 8 makes 8 turns. Each turn is one pass through the body of the loop. The bars show the 4 and the 8 turns to scale.",
  },
  "web-stack": {
    spec: {
      kind: "bar-parts",
      parts: ["HTML", "CSS", "JS"],
      weights: [0.5, 0.25, 0.25],
      total: "page",
    },
    description:
      "A web page built from three parts. HTML gives the structure. CSS gives the look. JavaScript gives the behaviour, so the page can respond to the user.",
  },
  "functions-code": {
    spec: {
      kind: "bars",
      bars: [
        { label: "square 3", value: "9", weight: 0.36 },
        { label: "square 5", value: "25", weight: 1 },
      ],
    },
    description:
      "The same square function called twice. One call takes 3 and returns 9. Another takes 5 and returns 25. The function writes the steps once and works for each argument.",
  },
  variables: {
    spec: {
      kind: "bar-parts",
      parts: ["3", "2"],
      weights: [0.6, 0.4],
      total: "5",
    },
    description:
      "A variable named score starts at 3. The statement score = score + 2 adds 2, so the variable now holds 5. The bar joins the old value and the amount added.",
  },

  "place-value": {
    spec: {
      kind: "bars",
      bars: [
        { label: "hundreds", value: "400", weight: 1 },
        { label: "tens", value: "50", weight: 0.125 },
        { label: "ones", value: "2", weight: 0.04 },
      ],
    },
    description:
      "The number 452 split by place value, drawn to scale. The hundreds column holds 400, the tens column holds 50 and the ones column holds 2. Each column is ten times the value of the column on its right, so the parts join to make 452.",
  },
  multiplication: {
    spec: {
      kind: "bars",
      bars: [
        { label: "3 × 4", value: "12", weight: 0.6 },
        { label: "5 × 4", value: "20", weight: 1 },
      ],
    },
    description:
      "Two arrays that both use rows of 4. 3 rows of 4 make 12. 5 rows of 4 make 20. Each extra row adds 4 to the product.",
  },
  rounding: {
    spec: {
      kind: "bars",
      bars: [
        { label: "43", value: "40", weight: 0.8 },
        { label: "47", value: "50", weight: 1 },
      ],
    },
    description:
      "Rounding two numbers to the nearest ten. The number 43 is three away from 40, so it rounds down to 40. The number 47 is three away from 50, so it rounds up to 50.",
  },
  subtraction: {
    spec: {
      kind: "bars",
      bars: [
        { label: "52 − 19", value: "33", weight: 0.6 },
        { label: "52 − 29", value: "23", weight: 0.42 },
      ],
    },
    description:
      "The same start with two different amounts taken away. Take 19 from 52 and the difference is 33. Take 29 from 52 and the difference is 23. Taking ten more away leaves ten less.",
  },

  division: {
    spec: {
      kind: "bars",
      bars: [
        { label: "12 ÷ 4", value: "3", weight: 0.75 },
        { label: "12 ÷ 3", value: "4", weight: 1 },
      ],
    },
    description:
      "The same 12 shared two ways. Sharing 12 into 4 equal groups gives 3 in each. Sharing 12 into 3 equal groups gives 4 in each. A larger divisor makes a smaller share.",
  },
  addition: {
    spec: {
      kind: "bars",
      bars: [
        { label: "20 + 30", value: "50", weight: 0.83 },
        { label: "20 + 40", value: "60", weight: 1 },
      ],
    },
    description:
      "Holding one addend fixed while the other grows. 20 + 30 is 50. 20 + 40 is 60. Adding 10 more to one addend adds 10 to the sum.",
  },
  "quadratic-graphs": {
    spec: {
      kind: "bars",
      bars: [
        { label: "first root", value: "1", weight: 0.33 },
        { label: "second root", value: "3", weight: 1 },
      ],
    },
    description:
      "The graph of y = x squared minus 4x plus 3 crosses the x-axis at two roots. One root is at x = 1. The other is at x = 3. The curve is symmetric about the line x = 2, where its lowest point is (2, minus 1).",
  },

  bearings: {
    spec: { kind: "frame-circle", sectorDegrees: 60, angleLabel: "060°", noteLabel: "clockwise from north" },
    description:
      "A bearing measured from the north line. Turn clockwise from north through sixty degrees and you face along the bearing 060. A bearing is always written with three figures and is always below 360.",
  },
  "loci-constructions": {
    spec: {
      kind: "bars",
      bars: [
        { label: "from A", value: "5 cm", weight: 1 },
        { label: "from B", value: "5 cm", weight: 1 },
      ],
    },
    description:
      "A point on the perpendicular bisector of two points A and B. It is the same distance from each, 5 cm here. Every point on the bisector is equidistant from A and B. The bars show the 5 cm to each point.",
  },
  iteration: {
    spec: {
      kind: "bars",
      bars: [
        { label: "x1", value: "3", weight: 0.6 },
        { label: "x2", value: "4", weight: 0.8 },
        { label: "x3", value: "4.5", weight: 0.9 },
      ],
    },
    description:
      "Successive values from an iteration, drawn to scale against a limit of five. Start at x0 = 1 with x next = (x + 5) / 2. The first three values are 3, 4 and 4.5. They creep closer to 5 each time.",
  },
  proof: {
    spec: {
      kind: "bars",
      bars: [
        { label: "4 + 5", value: "9", weight: 0.6 },
        { label: "7 + 8", value: "15", weight: 1 },
      ],
    },
    description:
      "Two examples of one claim: the sum of two consecutive whole numbers is always odd. 4 + 5 is 9. 7 + 8 is 15. The algebra shows it for every case: n + (n + 1) = 2n + 1, which is odd.",
  },

  "growth-decay": {
    spec: {
      kind: "bars",
      bars: [
        { label: "year 0", value: "2000", weight: 1 },
        { label: "year 4", value: "1312", weight: 0.656 },
      ],
    },
    description:
      "A population of 2000 falls by ten per cent each year, drawn to scale. Multiply by 0.9 four times and you get about 1312. The bars show year 0 at 2000 and year 4 at 1312.",
  },
  "trig-rule": {
    spec: {
      kind: "bars",
      bars: [
        { label: "30°", value: "12 cm²", weight: 0.5 },
        { label: "90°", value: "24 cm²", weight: 1 },
      ],
    },
    description:
      "The area of a triangle with sides 6 and 8 around the given angle, using one half a b sine C. At 30° the area is 12 cm². At 90° it is 24 cm², twice as much.",
  },
  binomial: {
    spec: {
      kind: "bars",
      bars: [
        { label: "x² term", value: "6", weight: 0.5 },
        { label: "x term", value: "12", weight: 1 },
      ],
    },
    description:
      "Expanding (x + 2) cubed gives x cubed plus 6 x squared plus 12 x plus 8. The bars compare two coefficients, 6 and 12, drawn to scale. They come from row three of Pascal's triangle, 1 3 3 1, times the powers of 2.",
  },
  proportion: {
    spec: {
      kind: "bars",
      bars: [
        { label: "x = 2", value: "5", weight: 0.5 },
        { label: "x = 4", value: "10", weight: 1 },
      ],
    },
    description:
      "Direct proportion with constant of proportionality 2.5. When x is 2, y is 5. When x is 4, y is 10. Doubling x doubles y, so the bars are drawn to scale.",
  },

  bounds: {
    spec: {
      kind: "bars",
      bars: [
        { label: "min area", value: "15.75", weight: 0.636 },
        { label: "max area", value: "24.75", weight: 1 },
      ],
    },
    description:
      "The smallest and largest possible area of a rectangle measured as 5 cm by 4 cm, rounded to the nearest centimetre. The lower bounds give 4.5 times 3.5, which is 15.75 square centimetres. The upper bounds give 5.5 times 4.5, which is 24.75.",
  },
  "algebraic-fractions": {
    spec: {
      kind: "bars",
      bars: [
        { label: "x = 6", value: "2", weight: 0.667 },
        { label: "x = 9", value: "3", weight: 1 },
      ],
    },
    description:
      "The algebraic fraction x over x minus 2, divided by 3 over x minus 2, simplifies to x over 3. Put x = 6 and the value is 2. Put x = 9 and the value is 3. The value x = 2 is excluded, because it would make a denominator zero.",
  },
  ratio: {
    spec: {
      kind: "bars",
      bars: [
        { label: "3 parts", value: "£30", weight: 0.6 },
        { label: "5 parts", value: "£50", weight: 1 },
      ],
    },
    description:
      "Eighty pounds shared in the ratio 3 to 5. There are 8 parts in total, so each part is £10. 3 parts make £30 and 5 parts make £50. The bars show the two shares to scale.",
  },
  "matrices-intro": {
    spec: {
      kind: "bars",
      bars: [
        { label: "matrix A", value: "6", weight: 0.75 },
        { label: "matrix B", value: "8", weight: 1 },
      ],
    },
    description:
      "The determinants of two two by two matrices. Matrix A is rows 2, 1 and 0, 3, so its determinant is 2 times 3 minus 1 times 0, which is 6. Matrix B keeps the top row 2, 1 and has bottom row 0, 4, so its determinant is 2 times 4 minus 0, which is 8. The bars compare the two values to scale.",
  },

  "calculus-diff": {
    spec: {
      kind: "bars",
      bars: [
        { label: "x = 2", value: "4", weight: 0.5 },
        { label: "x = 4", value: "8", weight: 1 },
      ],
    },
    description:
      "The gradient of y = x squared at two points. The derivative is 2x. At x = 2 the gradient is 4. At x = 4 the gradient is 8. The bars show the two gradients to scale.",
  },
  logs: {
    spec: {
      kind: "bars",
      bars: [
        { label: "log₂ 8", value: "3", weight: 0.75 },
        { label: "log₂ 16", value: "4", weight: 1 },
      ],
    },
    description:
      "A logarithm asks what power of the base gives the number. Base two: two cubed is 8, so log base two of 8 is 3. Two to the fourth is 16, so log base two of 16 is 4.",
  },
  "financial-maths": {
    spec: {
      kind: "bars",
      bars: [
        { label: "simple", value: "£900", weight: 0.8215 },
        { label: "compound", value: "£1095.56", weight: 1 },
      ],
    },
    description:
      "Five hundred pounds at four per cent for twenty years. Simple interest adds twenty pounds each year, giving 900 pounds in total. Compound interest multiplies by 1.04 each year, giving 1095.56 pounds after twenty years.",
  },
  "calculus-int": {
    spec: {
      kind: "bars",
      bars: [
        { label: "exact", value: "2.67", weight: 0.89 },
        { label: "trapezium", value: "3", weight: 1 },
      ],
    },
    description:
      "The area under y = x squared from 0 to 2. The exact integral is 8 divided by 3, about 2.67. The trapezium rule with two strips of width 1 gives 0.5 for the first strip and 2.5 for the second, a total of 3, which overestimates the curve.",
  },

  "logic-maths": {
    spec: {
      kind: "bars",
      bars: [
        { label: "OR true", value: "3", weight: 3 / 4 },
        { label: "NOT P true", value: "2", weight: 2 / 4 },
      ],
    },
    description:
      "A truth table for two inputs has 4 rows. P OR Q is true in 3 of them, every row where at least one input is true. NOT P is true in 2 of them, the rows where P is false. The bars show 3 and 2 out of 4 to scale.",
  },
  fractions: {
    spec: {
      kind: "bars",
      bars: [
        { label: "3/4", value: "9/12", weight: 9 / 12 },
        { label: "2/3", value: "8/12", weight: 8 / 12 },
      ],
    },
    description:
      "Comparing 3/4 with 2/3 in twelfths. 3/4 is 9/12. 2/3 is 8/12. 9/12 is larger than 8/12, so 3/4 is the bigger fraction.",
  },
  kinematics: {
    spec: {
      kind: "bars",
      bars: [
        { label: "t = 3 s", value: "6 m/s", weight: 6 / 10 },
        { label: "t = 5 s", value: "10 m/s", weight: 10 / 10 },
      ],
    },
    description:
      "A car starts from rest and accelerates at 2 metres per second squared. Speed follows v = u + at. After 3 seconds the speed is 6 metres per second. After 5 seconds it is 10 metres per second.",
  },
  "number-bases": {
    spec: {
      kind: "bars",
      bars: [
        { label: "1011", value: "11", weight: 11 / 15 },
        { label: "1111", value: "15", weight: 15 / 15 },
      ],
    },
    description:
      "Two binary numbers converted to denary. Each column is a power of two, doubling from right to left. 1011 is 8 plus 0 plus 2 plus 1, which is 11. 1111 is 8 plus 4 plus 2 plus 1, which is 15.",
  },
  "sets-venn": {
    spec: {
      kind: "bars",
      bars: [
        { label: "both", value: "5", weight: 5 / 7 },
        { label: "tea only", value: "7", weight: 7 / 7 },
        { label: "coffee only", value: "4", weight: 4 / 7 },
      ],
    },
    description:
      "A Venn diagram with twenty pupils. Twelve like tea, nine like coffee and five like both. Tea only is 12 minus 5, which is 7. Coffee only is 9 minus 5, which is 4. The union is 16 and four pupils like neither. The bars show the three regions to scale.",
  },

  cells: {
    spec: {
      kind: "bars",
      bars: [
        { label: "1 cm cube", value: "6 to 1", weight: 6 / 6 },
        { label: "2 cm cube", value: "3 to 1", weight: 3 / 6 },
      ],
    },
    description:
      "Two cubes and their surface area to volume ratio. A cube of side 1 cm has surface area 6 cm² and volume 1 cm³, a ratio of 6 to 1. A cube of side 2 cm has surface area 24 cm² and volume 8 cm³, a ratio of 3 to 1. The larger cube has less surface for each unit of volume.",
  },
  "energy-changes": {
    spec: {
      kind: "bars",
      bars: [
        { label: "broken", value: "679", weight: 679 / 864 },
        { label: "formed", value: "864", weight: 864 / 864 },
      ],
    },
    description:
      "Bond energies for H₂ + Cl₂ → 2HCl, in kJ per mole. Bonds broken: 436 + 243 = 679. Bonds formed: 2 × 432 = 864. More energy is released than taken in, so ΔH = 679 − 864 = −185 kJ per mole.",
  },
  coordinates: {
    spec: {
      kind: "bars",
      bars: [
        { label: "x = 3", value: "3", weight: 3 / 4 },
        { label: "y = 4", value: "4", weight: 4 / 4 },
      ],
    },
    description:
      "The point (3, 4). The x-coordinate is 3, so move 3 places right. The y-coordinate is 4, so move 4 places up. Swapping the numbers gives (4, 3): 4 right and 3 up. That is a different point.",
  },
  "linear-equations": {
    spec: { kind: "bar-parts", parts: ["3x", "5"], weights: [15, 5], total: "20" },
    description:
      "One bar for the equation 3x + 5 = 20. The whole bar is 20. One part is the 5, so the rest, 3x, is 20 minus 5, which is 15. Divide 15 by 3 to get x = 5.",
  },
  quadratics: {
    spec: { kind: "bar-parts", parts: ["2x", "3x"], weights: [2, 3], total: "5x" },
    description:
      "The middle term of (x + 2)(x + 3) is 5x. It comes from x times 3, which is 3x, and 2 times x, which is 2x. The bar splits 5x into 2x and 3x, and 2 + 3 is 5. The constant 6 is 2 times 3.",
  },
  "straight-lines": {
    spec: {
      kind: "bars",
      bars: [
        { label: "change y", value: "8", weight: 8 / 8 },
        { label: "change x", value: "4", weight: 4 / 8 },
      ],
    },
    description:
      "A line passes through (2, 5) and (6, 13). The rise is 13 minus 5, which is 8. The run is 6 minus 2, which is 4. Gradient is rise over run: 8 divided by 4, which is 2.",
  },
  surds: {
    spec: {
      kind: "bars",
      bars: [
        { label: "√36", value: "6", weight: Math.sqrt(36) / Math.sqrt(72) },
        { label: "√72", value: "6√2", weight: Math.sqrt(72) / Math.sqrt(72) },
      ],
    },
    description:
      "Two surds. The square root of 36 is 6. The square root of 72 is 6 times the square root of 2, because 72 is 36 times 2. √72 is about 8.49, so its bar is longer. Six divided by 8.49 is about 0.707, which is one over √2.",
  },
  "electricity-circuits": {
    spec: {
      kind: "bars",
      bars: [
        { label: "12 V", value: "3 A", weight: (12 / 4) / (12 / 4) },
        { label: "6 V", value: "1.5 A", weight: (6 / 4) / (12 / 4) },
      ],
    },
    description:
      "A 4 ohm resistor. With a 12 volt supply, current is 12 divided by 4, which is 3 amps. With a 6 volt supply, current is 6 divided by 4, which is 1.5 amps. Halving the voltage halves the current.",
  },
  "angles-lines": {
    spec: { kind: "bar-parts", parts: ["52°", "63°", "65°"], weights: [52, 63, 65], total: "180°" },
    description:
      "A triangle has three angles. The bar is the 180 degrees in a triangle, split into 52 degrees, 63 degrees and 65 degrees. 52 plus 63 plus 65 is 180, so the third angle is 180 minus 52 minus 63, which is 65 degrees.",
  },
  "circle-theorems": {
    spec: { kind: "frame-circle", sectorDegrees: 130, angleLabel: "130°", noteLabel: "angle at centre" },
    description:
      "An angle at the centre of a circle is 130 degrees. The angle at the circumference on the same arc is half of it. Half of 130 degrees is 65 degrees.",
  },
  transformations: {
    spec: {
      kind: "bars",
      bars: [
        { label: "before", value: "3 cm", weight: 3 / 6 },
        { label: "after", value: "6 cm", weight: 6 / 6 },
      ],
    },
    description:
      "Enlargement with a scale factor of 2. A side of 3 cm becomes 6 cm, so its bar doubles. The area is multiplied by 4, because 2 times 2 is 4.",
  },
  vectors: {
    spec: {
      kind: "bars",
      bars: [
        { label: "vector a", value: "3.61", weight: Math.sqrt(13) / Math.sqrt(17) },
        { label: "vector b", value: "4.12", weight: Math.sqrt(17) / Math.sqrt(17) },
      ],
    },
    description:
      "Two vectors. Vector a is (3, −2), so its length is the square root of 9 plus 4, which is √13, about 3.61. Vector b is (−1, 4), so its length is the square root of 1 plus 16, which is √17, about 4.12. The bars show the lengths to scale.",
  },
  volume: {
    spec: {
      kind: "bars",
      bars: [
        { label: "cuboid", value: "60 cm³", weight: 60 / 125 },
        { label: "cube", value: "125 cm³", weight: 125 / 125 },
      ],
    },
    description:
      "Two volumes in cubic centimetres. The cuboid measures 3 cm by 4 cm by 5 cm. Its volume is 3 times 4 times 5, which is 60 cm³. The cube has 5 cm edges. Its volume is 5 times 5 times 5, which is 125 cm³.",
  },
  pythagoras: {
    spec: {
      kind: "bars",
      bars: [
        { label: "short leg", value: "3 cm", weight: 3 / 5 },
        { label: "long leg", value: "4 cm", weight: 4 / 5 },
        { label: "hypotenuse", value: "5 cm", weight: 5 / 5 },
      ],
    },
    description:
      "A right triangle with a short leg of 3 cm, a long leg of 4 cm and a hypotenuse of 5 cm. Three squared is 9, and four squared is 16. 9 plus 16 is 25, and the square root of 25 is 5. The bars show the three sides to scale.",
  },
  "trig-ratios": {
    spec: {
      kind: "bars",
      bars: [
        { label: "opposite", value: "6.88 cm", weight: Math.sin((35 * Math.PI) / 180) },
        { label: "hypotenuse", value: "12 cm", weight: 12 / 12 },
      ],
    },
    description:
      "A right triangle with a 35 degree angle and a hypotenuse of 12 cm. The sine of 35 degrees is the opposite side over the hypotenuse. The opposite side is 12 times the sine of 35 degrees. The sine of 35 degrees is about 0.574, so the opposite side is about 6.88 cm.",
  },
  "area-perimeter": {
    spec: {
      kind: "bars",
      bars: [
        { label: "rectangle", value: "24 cm²", weight: 24 / 25 },
        { label: "square", value: "25 cm²", weight: 25 / 25 },
      ],
    },
    description:
      "Two shapes with the same perimeter of 20 cm. A rectangle 6 cm by 4 cm has area 6 times 4, which is 24 cm². A square of side 5 cm has area 5 times 5, which is 25 cm². Their perimeters match, and their areas are almost the same.",
  },
  "completing-square": {
    spec: { kind: "bar-parts", parts: ["3x", "3x"], weights: [3, 3], total: "6x" },
    description:
      "The middle term of (x + 3) squared is 6x. It splits into 3x and 3x, one from each bracket. 3x plus 3x is 6x. The constant is 3 times 3, which is 9, so (x + 3) squared is x² + 6x + 9.",
  },
  "algebra-expand": {
    spec: {
      kind: "bars",
      bars: [
        { label: "8x − 20", value: "20", weight: 20 / 35 },
        { label: "8x − 5", value: "35", weight: 35 / 35 },
      ],
    },
    description:
      "Check the expansion of 4(2x − 5) at x = 5. The correct expansion is 8x − 20, which gives 40 − 20 = 20. The wrong expansion, 8x − 5, gives 40 − 5 = 35. Only 8x − 20 matches four times five, which is 20.",
  },
  simultaneous: {
    spec: {
      kind: "bars",
      bars: [
        { label: "x", value: "3", weight: 3 / 3 },
        { label: "y", value: "2", weight: 2 / 3 },
      ],
    },
    description:
      "Add the simultaneous equations 2x + 3y = 12 and 4x − 3y = 6. The plus 3y and the minus 3y cancel, leaving 6x = 18, so x = 3. Put x = 3 into the first equation. 6 + 3y = 12, so 3y = 6 and y = 2. The bars show x = 3 and y = 2 to scale.",
  },
  "indices-intro": {
    spec: {
      kind: "bars",
      bars: [
        { label: "2⁹", value: "512", weight: 512 / 1024 },
        { label: "2¹⁰", value: "1024", weight: 1024 / 1024 },
      ],
    },
    description:
      "Two powers of two. Two to the ninth is 512. Two to the tenth is 1024. Each step up in the index doubles the value, because 2 times 512 is 1024. The index counts copies of the base, so 2 to the tenth means ten twos multiplied.",
  },

  biodiversity: {
    spec: {
      kind: "bars",
      bars: [
        { label: "quadrat 1", value: "14", weight: 14 / 18 },
        { label: "quadrat 2", value: "16", weight: 16 / 18 },
        { label: "quadrat 3", value: "12", weight: 12 / 18 },
        { label: "quadrat 4", value: "18", weight: 18 / 18 },
      ],
    },
    description:
      "A student counts daisies in four quadrats, each half a square metre. The four counts are 14, 16, 12 and 18. Their mean is 15 per quadrat. Fifteen divided by 0.5 is 30, so the estimate is 30 daisies per square metre.",
  },
  "breathing-gas": {
    spec: {
      kind: "bars",
      bars: [
        { label: "inhale", value: "21% O₂", weight: 21 / 21 },
        { label: "exhale", value: "16% O₂", weight: 16 / 21 },
      ],
    },
    description:
      "Air breathed in is about 21 per cent oxygen. Air breathed out is about 16 per cent oxygen. The lungs take oxygen into the blood, so the share in the exhaled air falls.",
  },
  circulation: {
    spec: {
      kind: "bars",
      bars: [
        { label: "70 bpm", value: "4.9 L", weight: (70 * 70) / (70 * 140) },
        { label: "140 bpm", value: "9.8 L", weight: (70 * 140) / (70 * 140) },
      ],
    },
    description:
      "Cardiac output is stroke volume times heart rate. With a 70 millilitre stroke volume and a heart rate of 70 beats per minute, the output is 4,900 millilitres a minute, which is 4.9 litres. If the stroke volume stays at 70 millilitres and the heart rate doubles to 140, the output doubles to 9.8 litres a minute.",
  },
  digestion: {
    spec: {
      kind: "bars",
      bars: [
        { label: "stomach", value: "pH 3.5", weight: 3.5 / 6.8 },
        { label: "saliva", value: "pH 6.8", weight: 6.8 / 6.8 },
      ],
    },
    description:
      "The stomach is acidic, with a pH of about 1.5 to 3.5. The bar shows the top of that range, pH 3.5. Saliva is near neutral, with a pH of about 6.8. pH is a logarithmic scale, so each unit is a tenfold change in hydrogen ion concentration.",
  },
  ecosystems: {
    spec: { kind: "frame-circle", sectorDegrees: 36, angleLabel: "10%", noteLabel: "energy to next level" },
    description:
      "Only about 10 per cent of the energy available at one trophic level is passed to the next. The marked sector is 10 per cent of the circle. For producers holding 25,000 kilojoules, primary consumers receive 2,500 kilojoules and secondary consumers receive 250 kilojoules.",
  },
  evolution: {
    spec: { kind: "frame-circle", sectorDegrees: 144, angleLabel: "40%", noteLabel: "R allele frequency" },
    description:
      "In an insect population, 400 of 4,000 alleles are the resistance allele R before a disease. That is 0.10, or 10 per cent. Among the survivors, 1,200 of 3,000 alleles are R, which is 0.40. The marked sector is 40 per cent of the circle, the frequency of R after selection.",
  },
  genetics: {
    spec: {
      kind: "bars",
      bars: [
        { label: "body cell", value: "46", weight: 46 / 46 },
        { label: "gamete", value: "23", weight: 23 / 46 },
      ],
    },
    description:
      "A human body cell has 46 chromosomes, arranged as 23 pairs. A gamete has 23 chromosomes, one from each pair. When two gametes join at fertilisation, the new cell has 46 chromosomes again.",
  },
  hormones: {
    spec: {
      kind: "bars",
      bars: [
        { label: "before", value: "5.0", weight: 5 / 7.8 },
        { label: "after meal", value: "7.8", weight: 7.8 / 7.8 },
      ],
    },
    description:
      "Blood glucose is 5.0 millimoles per litre before a meal. After the meal it rises to 7.8 millimoles per litre. Insulin is released to bring it back down towards the set point.",
  },
  "immune-health": {
    spec: { kind: "frame-circle", sectorDegrees: 270, angleLabel: "75%", noteLabel: "cases prevented" },
    description:
      "In a vaccine trial, 20 of every 1,000 unvaccinated people caught the disease. Among the 1,000 vaccinated people, 5 caught it. That is 15 cases prevented out of 20, which is 75 per cent. The marked sector is 75 per cent of the circle.",
  },
  microscopy: {
    spec: {
      kind: "bars",
      bars: [
        { label: "×1000", value: "20 mm", weight: 20 / 40 },
        { label: "×2000", value: "40 mm", weight: 40 / 40 },
      ],
    },
    description:
      "A cell is 20 micrometres across. At a magnification of 1,000, the image is 20 micrometres times 1,000, which is 20,000 micrometres, or 20 millimetres. At a magnification of 2,000, the image is 40,000 micrometres, or 40 millimetres. Image size is magnification times actual size.",
  },
  "nervous-system": {
    spec: {
      kind: "bars",
      bars: [
        { label: "20 cm", value: "0.20 s", weight: 0.2 / 0.4 },
        { label: "80 cm", value: "0.40 s", weight: 0.4 / 0.4 },
      ],
    },
    description:
      "In a ruler drop test, a falling ruler moves a distance d given by d = ½ g t², with g about 9.8 metres per second squared. A fall of 20 cm takes about 0.20 seconds. A fall of 80 cm takes about 0.40 seconds. Four times the distance takes twice the time.",
  },
  "binary-data": {
    spec: {
      kind: "bars",
      bars: [
        { label: "1 bit", value: "2", weight: 2 / 4 },
        { label: "2 bits", value: "4", weight: 4 / 4 },
      ],
    },
    description:
      "One bit holds 2 patterns, 0 and 1. 2 bits hold 4 patterns: 00, 01, 10 and 11. Each extra bit doubles the pattern count, so 8 bits hold 256, because 2 to the power 8 is 256.",
  },
  conditionals: {
    spec: {
      kind: "bars",
      bars: [
        { label: "test 1", value: "20", weight: 20 / 35 },
        { label: "test 2", value: "30", weight: 30 / 35 },
        { label: "temp", value: "35", weight: 35 / 35 },
      ],
    },
    description:
      "A conditional chain checks temperature against 20 first and 30 second. The temperature is 35. It matches test 1, so it prints the warm label and never reaches hot. Put the most extreme test first to fix the chain. The bars show the two thresholds and 35 to scale.",
  },
  dictionaries: {
    spec: {
      kind: "bars",
      bars: [
        { label: "Ada", value: "8", weight: 8 / 10 },
        { label: "Lin", value: "10", weight: 10 / 10 },
        { label: "Sam", value: "7", weight: 7 / 10 },
      ],
    },
    description:
      "A dictionary maps keys to values. In scores = {\"Ada\": 8, \"Lin\": 10, \"Sam\": 7}, the key Ada holds 8, Lin holds 10 and Sam holds 7. scores[\"Lin\"] returns 10. The statement scores[\"Ada\"] = 9 changes Ada's value to 9.",
  },
  complexity: {
    spec: {
      kind: "bars",
      bars: [
        { label: "binary", value: "2", weight: 2 / 4 },
        { label: "linear", value: "4", weight: 4 / 4 },
      ],
    },
    description:
      "With 4 items, a binary search needs at most 2 comparisons and a linear search needs up to 4. With 8 items the counts are 3 and 8. Doubling the list doubles the linear work, which is O(n), but adds only one comparison to the binary search, which is O(log n).",
  },
  "lists-arrays": {
    spec: {
      kind: "bars",
      bars: [
        { label: "scores[0]", value: "72", weight: 72 / 90 },
        { label: "scores[1]", value: "85", weight: 85 / 90 },
        { label: "scores[2]", value: "64", weight: 64 / 90 },
        { label: "scores[3]", value: "90", weight: 90 / 90 },
      ],
    },
    description:
      "A Python list called scores starts with four values: 72, 85, 64 and 90. Counting from zero, 72 sits at position 0, 85 at 1, 64 at 2 and 90 at 3. So scores[1] reads the second value, 85. A list of four items ends at position 3.",
  },
  "algorithms-search": {
    spec: {
      kind: "bars",
      bars: [
        { label: "1024 items", value: "10", weight: 10 / 20 },
        { label: "1 million", value: "20", weight: 20 / 20 },
      ],
    },
    description:
      "A binary search halves the part of the list still worth checking on each comparison. For 1,024 items it needs at most 10 comparisons, because 2 to the 10th is 1,024. For 1,000,000 items it needs at most 20, because 2 to the 20th is 1,048,576. The bars show the two worst-case counts.",
  },
  "electron-shells": {
    spec: { kind: "bar-parts", parts: ["2", "8", "1"], weights: [2, 8, 1], total: "11 electrons" },
    description:
      "A sodium atom has 11 electrons arranged in three shells. The bar splits them as 2, 8 and 1. The first shell holds 2 electrons, the second holds 8 and the third holds 1 outer electron. Sodium is in group 1 because of that single outer electron.",
  },
  "moles-calcs": {
    spec: {
      kind: "bars",
      bars: [
        { label: "8.0 g", value: "0.20 mol", weight: 8 / 10 },
        { label: "10.0 g", value: "0.25 mol", weight: 10 / 10 },
      ],
    },
    description:
      "The relative formula mass of sodium hydroxide, NaOH, is 40. One mole of NaOH has a mass of 40 g. So 8.0 g is 8.0 divided by 40, which is 0.20 moles. 10.0 g is 10.0 divided by 40, which is 0.25 moles. The bars show the two masses to scale.",
  },
  "rates-reaction": {
    spec: {
      kind: "bars",
      bars: [
        { label: "72 cm³", value: "0.40 cm³/s", weight: 72 / 180 / (72 / 180) },
        { label: "48 cm³", value: "0.40 cm³/s", weight: 48 / 120 / (72 / 180) },
      ],
    },
    description:
      "Two experiments produce gas at the same mean rate. 72 cubic centimetres collected in 3.0 minutes is 72 divided by 180, which is 0.40 cubic centimetres per second. 48 cubic centimetres collected in 2.0 minutes is 48 divided by 120, which is also 0.40 cubic centimetres per second. The bars are equal because the rates are equal, even though the volumes differ.",
  },
  "acids-bases": {
    spec: {
      kind: "bars",
      bars: [
        { label: "before", value: "pH 3", weight: 3 / 4 },
        { label: "after", value: "pH 4", weight: 4 / 4 },
      ],
    },
    description:
      "Diluting a strong acid tenfold raises its pH by one unit, from pH 3 to pH 4. The hydrogen ion concentration falls from 10 to the minus 3 to 10 to the minus 4 moles per cubic decimetre, a factor of ten. pH is a logarithmic scale, so one unit is a tenfold change.",
  },
  "organic-intro": {
    spec: {
      kind: "bars",
      bars: [
        { label: "methane", value: "4 H", weight: 4 / 8 },
        { label: "ethane", value: "6 H", weight: 6 / 8 },
        { label: "propane", value: "8 H", weight: 8 / 8 },
      ],
    },
    description:
      "Three alkanes in order. Methane is CH₄, with 4 hydrogen atoms. Ethane is C₂H₆, with 6. Propane is C₃H₈, with 8. Each alkane adds one carbon and two hydrogens, so the bars grow by the same step.",
  },
  "atoms-elements": {
    spec: {
      kind: "bars",
      bars: [
        { label: "carbon", value: "6", weight: 6 / 7 },
        { label: "nitrogen", value: "7", weight: 7 / 7 },
      ],
    },
    description:
      "The proton count defines the element. An atom with 6 protons is carbon. An atom with 7 protons is nitrogen. A neutral atom has the same number of electrons as protons, so carbon has 6 electrons and nitrogen has 7. The bars show the proton counts to scale.",
  },
  "covalent-bonding": {
    spec: { kind: "bar-parts", parts: ["2", "6"], weights: [2, 6], total: "8 electrons" },
    description:
      "An oxygen atom has 8 electrons. The bar splits them as 2 and 6: two in the first shell and six in the second shell. Two more electrons complete the second shell, so one oxygen atom forms two covalent bonds.",
  },
  "periodic-table": {
    spec: { kind: "bar-parts", parts: ["2", "8", "7"], weights: [2, 8, 7], total: "17 electrons" },
    description:
      "A chlorine atom has 17 electrons. Its shells hold 2, 8 and 7. Three occupied shells put chlorine in period 3. Seven outer electrons put it in group 7. The bar splits the 17 electrons by shell.",
  },

  "analysis-tests": {
    spec: {
      kind: "bars",
      bars: [
        { label: "Cu²⁺", value: "2 OH⁻", weight: 2 / 3 },
        { label: "Fe³⁺", value: "3 OH⁻", weight: 3 / 3 },
      ],
    },
    description:
      "Adding hydroxide ions to copper(II) solution gives a blue precipitate. The equation is Cu²⁺ + 2OH⁻ → Cu(OH)₂(s), so each Cu²⁺ ion takes two OH⁻ ions. For iron(III) the precipitate is brown and the equation is Fe³⁺ + 3OH⁻ → Fe(OH)₃(s). The bars show how many hydroxide ions each positive ion needs.",
  },
  "compounds-mixtures": {
    spec: { kind: "bar-parts", parts: ["2 H", "1 O"], weights: [2, 1], total: "water" },
    description:
      "Water is made of two elements joined in a fixed ratio. Two hydrogen atoms bond to one oxygen atom, so its formula is H₂O. The bar splits water into 2 H and 1 O. Sodium chloride, NaCl, is an ionic compound with Na⁺ and Cl⁻ in a 1 to 1 ratio.",
  },
  electrolysis: {
    spec: {
      kind: "bars",
      bars: [
        { label: "Na⁺", value: "1 e⁻", weight: 1 / 2 },
        { label: "Pb²⁺", value: "2 e⁻", weight: 2 / 2 },
      ],
    },
    description:
      "A sodium ion gains 1 electron at the cathode: Na⁺ + e⁻ → Na. A lead(II) ion gains 2 electrons: Pb²⁺ + 2e⁻ → Pb. The bars show the electrons each ion gains. At the anode, 2 chloride ions each lose 1 electron to make one chlorine molecule: 2Cl⁻ → Cl₂ + 2e⁻.",
  },
  equilibria: {
    spec: {
      kind: "bars",
      bars: [
        { label: "N₂ + 3H₂", value: "4", weight: 4 / 4 },
        { label: "2NH₃", value: "2", weight: 2 / 4 },
      ],
    },
    description:
      "For the Haber equilibrium N₂ + 3H₂ ⇌ 2NH₃, count the gas molecules. There are 4 on the left and 2 on the right. A higher pressure pushes the balance towards the smaller number of gas molecules, which means towards ammonia. The bars show 4 and 2 to scale.",
  },
  "ionic-bonding": {
    spec: {
      kind: "bars",
      bars: [
        { label: "Na⁺", value: "10 e⁻", weight: 10 / 18 },
        { label: "Cl⁻", value: "18 e⁻", weight: 18 / 18 },
      ],
    },
    description:
      "A sodium atom is 2, 8, 1. It loses its one outer electron to form Na⁺, which has 10 electrons in the configuration 2, 8. A chlorine atom is 2, 8, 7. It gains one electron to form Cl⁻, which has 18 electrons in the configuration 2, 8, 8. The bars show the electron counts of the two ions.",
  },
  "metallic-bonding": {
    spec: {
      kind: "bars",
      bars: [
        { label: "Mg²⁺", value: "2 e⁻", weight: 2 / 3 },
        { label: "Al³⁺", value: "3 e⁻", weight: 3 / 3 },
      ],
    },
    description:
      "In a metal lattice, each atom contributes its outer electrons to a shared pool. A magnesium atom gives 2 outer electrons and an aluminium atom gives 3. Sodium gives 1. The electrons are delocalised, so they are not transferred to an anion. The bars show the outer electrons for magnesium and aluminium.",
  },
  decimals: {
    spec: {
      kind: "bars",
      bars: [
        { label: "first", value: "0.45", weight: 0.45 / 0.5 },
        { label: "second", value: "0.50", weight: 0.5 / 0.5 },
      ],
    },
    description:
      "Compare 0.45 with 0.5. Write 0.5 as 0.50 so both values have two decimal places. 0.45 is 4 tenths and 5 hundredths. 0.50 is 5 tenths and 0 hundredths. Since 50 exceeds 45 in the hundredths place, 0.5 is the larger number. The bars show the two values to scale.",
  },
  "fraction-ops": {
    spec: { kind: "bar-parts", parts: ["1/6", "1/6", "1/6", "1/6"], weights: [1, 1, 1, 1], total: "2/3" },
    description:
      "Two thirds divided by one sixth asks how many sixths fit into two thirds. The bar splits two thirds into four equal parts of one sixth. Four sixths make two thirds, because 4 times 1/6 is 4/6, which simplifies to 2/3. So the answer is 4.",
  },
  "factors-primes": {
    spec: {
      kind: "bars",
      bars: [
        { label: "24", value: "8", weight: 8 / 9 },
        { label: "36", value: "9", weight: 9 / 9 },
      ],
    },
    description:
      "The bars count the factors of 24 and 36. There are 8 factors of 24 and 9 factors of 36. Their prime factorisations differ: 24 is 2³ × 3 and 36 is 2² × 3². The highest common factor is 2² × 3, which is 12, and the lowest common multiple is 2³ × 3², which is 72.",
  },
  negatives: {
    spec: {
      kind: "bars",
      bars: [
        { label: "start", value: "5", weight: 5 / 8 },
        { label: "result", value: "8", weight: 8 / 8 },
      ],
    },
    description:
      "The calculation 5 − (−3) asks for the move from 5 three places to the right. That lands on 8. Taking away a negative is the same as adding its size: 5 + 3 = 8. The bars show the start value and the result to scale.",
  },
  "order-ops": {
    spec: {
      kind: "bars",
      bars: [
        { label: "as written", value: "14", weight: 14 / 20 },
        { label: "bracketed", value: "20", weight: 20 / 20 },
      ],
    },
    description:
      "In 2 + 3 × 4, multiplication runs before addition. So 3 × 4 is 12, and 2 + 12 is 14. Brackets change the order: (2 + 3) × 4 is 5 × 4, which is 20. The bars show the two results to scale.",
  },
  averages: {
    spec: {
      kind: "bars",
      bars: [
        { label: "median", value: "140", weight: 140 / 300 },
        { label: "mean", value: "300", weight: 300 / 300 },
      ],
    },
    description:
      "Daily sales are £120, £140, £140, £160 and £940. The total is £1,500, so the mean is £1,500 divided by 5, which is £300. The median is the middle value in order, which is £140. The £940 is an outlier, so the median describes a typical day better. The bars show the two averages to scale.",
  },
  "probability-basics": {
    spec: {
      kind: "bars",
      bars: [
        { label: "even", value: "3", weight: 3 / 3 },
        { label: "1 or 2", value: "2", weight: 2 / 3 },
      ],
    },
    description:
      "A fair die has six outcomes: 1, 2, 3, 4, 5 and 6. The even outcomes are 2, 4 and 6, which is three of the six, so the probability is 3/6, or 1/2. The outcomes 1 and 2 are two of the six, so the probability is 2/6, or 1/3. The bars show the two counts to scale.",
  },
  "tree-diagrams": {
    spec: {
      kind: "bars",
      bars: [
        { label: "same", value: "5/9", weight: (5 / 9) / (5 / 9) },
        { label: "different", value: "4/9", weight: (4 / 9) / (5 / 9) },
      ],
    },
    description:
      "A spinner lands on red with probability 1/3 and on blue with probability 2/3. Two spins give four paths. Red then red is 1/9 and blue then blue is 4/9, so the same colour twice is 5/9. Red then blue is 2/9 and blue then red is 2/9, so different colours is 4/9. The bars show the two totals to scale.",
  },
  "scatter-correlation": {
    spec: {
      kind: "bars",
      bars: [
        { label: "x = 2", value: "58", weight: 58 / 78 },
        { label: "x = 4.5", value: "70.5", weight: 70.5 / 78 },
        { label: "x = 6", value: "78", weight: 78 / 78 },
      ],
    },
    description:
      "A trend line passes through (2, 58) and (6, 78). Its gradient is 78 minus 58, which is 20, divided by 6 minus 2, which is 4. That gives 5. Using y = 5x + c at (2, 58) gives c = 48. At x = 4.5 the line predicts y = 5 times 4.5 plus 48, which is 70.5. The bars show the three values to scale.",
  },
  "data-charts": {
    spec: {
      kind: "bars",
      bars: [
        { label: "last year", value: "32", weight: 32 / 36 },
        { label: "this year", value: "36", weight: 36 / 36 },
      ],
    },
    description:
      "Cycling rose from 32 journeys last year to 36 this year. The true rise is 4, which is 12.5 per cent of 32. The bars start from zero and show 32 and 36 to scale, so the rise looks small. A chart whose axis starts at 30 draws bars of 2 and 6, making the rise look three times as tall.",
  },
  sequences: {
    spec: {
      kind: "bars",
      bars: [
        { label: "row 1", value: "20", weight: 20 / 29 },
        { label: "row 2", value: "23", weight: 23 / 29 },
        { label: "row 3", value: "26", weight: 26 / 29 },
        { label: "row 4", value: "29", weight: 29 / 29 },
      ],
    },
    description:
      "A theatre has 20 seats in row 1, and each row has 3 more seats than the row before. Row 2 has 23, row 3 has 26 and row 4 has 29. The rule is seats = 3n + 17. For row 30, 3 times 30 plus 17 gives 107 seats. The bars show the first four rows to scale.",
  },
  inequalities: {
    spec: {
      kind: "bars",
      bars: [
        { label: "x = 5", value: "5", weight: 5 / 6 },
        { label: "x = 6", value: "6", weight: 6 / 6 },
      ],
    },
    description:
      "Solve 4x − 3 ≤ 17. Add 3 to both sides: 4x ≤ 20. Divide by 4: x ≤ 5. At x = 5, 4 times 5 minus 3 is 17, which satisfies the inequality. At x = 6, 4 times 6 minus 3 is 21, which does not. The bars show the two test values to scale.",
  },

  functions: {
    spec: {
      kind: "bars",
      bars: [
        { label: "f(2)", value: "7", weight: 7 / 11 },
        { label: "f(4)", value: "11", weight: 11 / 11 },
      ],
    },
    description:
      "The function f(x) = 2x + 3 doubles the input and adds 3. For x = 2, 2 times 2 plus 3 is 7, so f(2) = 7. For x = 4, 2 times 4 plus 3 is 11, so f(4) = 11. The bars show the two outputs to scale.",
  },
  polynomials: {
    spec: {
      kind: "bars",
      bars: [
        { label: "P(5)", value: "56", weight: 56 / 120 },
        { label: "P(6)", value: "120", weight: 120 / 120 },
      ],
    },
    description:
      "For P(x) = x³ − 2x² − 5x + 6, replace every x with the input. At x = 5, 125 − 50 − 25 + 6 is 56. At x = 6, 216 − 72 − 30 + 6 is 120. The bars show the two values to scale. P(1) is 0, so x − 1 is a factor.",
  },
  "sim-equations-quad": {
    spec: {
      kind: "bars",
      bars: [
        { label: "line", value: "5", weight: 5 / 5 },
        { label: "curve", value: "5", weight: 5 / 5 },
      ],
    },
    description:
      "The line y = x + 3 and the curve y = x² + 1 meet where both give the same y. Setting them equal gives x + 3 = x² + 1, so x² − x − 2 = 0, which factorises as (x − 2)(x + 1). The roots are x = 2 and x = −1. At x = 2 both give y = 5, so (2, 5) lies on both. The bars show the two y-values at x = 2.",
  },
  "standard-form": {
    spec: {
      kind: "bars",
      bars: [
        { label: "product", value: "12 000", weight: 12000 / 20000 },
        { label: "quotient", value: "20 000", weight: 20000 / 20000 },
      ],
    },
    description:
      "Multiplying 3 × 10⁵ by 4 × 10⁻² multiplies the coefficients, 3 times 4 is 12, and adds the indices, 5 plus −2 is 3. That gives 12 × 10³, which is 1.2 × 10⁴, or 12,000. Dividing 6 × 10⁷ by 3 × 10³ divides the coefficients, 6 by 3 is 2, and subtracts the indices, 7 minus 3 is 4. That gives 2 × 10⁴, or 20,000. The bars show the two results to scale.",
  },
  "trig-identity": {
    spec: {
      kind: "bars",
      bars: [
        { label: "sin θ", value: "3/5", weight: (3 / 5) / (4 / 5) },
        { label: "cos θ", value: "4/5", weight: (4 / 5) / (4 / 5) },
        { label: "tan θ", value: "3/4", weight: (3 / 4) / (4 / 5) },
      ],
    },
    description:
      "For an acute angle with sin θ = 3/5, use sin²θ + cos²θ = 1. Nine twenty-fifths plus cos²θ is 1, so cos²θ is 16/25 and cos θ is 4/5. Then tan θ is sin θ divided by cos θ, which is 3/5 divided by 4/5, giving 3/4. The bars show the three ratios to scale.",
  },
  "forces-basics": {
    spec: {
      kind: "bars",
      bars: [
        { label: "resultant", value: "4.0 N", weight: 4 / 6 },
        { label: "forward", value: "6.0 N", weight: 6 / 6 },
      ],
    },
    description:
      "A 2.0 kilogram trolley has 6.0 newtons pushing it forward and 2.0 newtons of friction against it. The forces point in opposite directions, so subtract: 6.0 minus 2.0 gives a resultant of 4.0 newtons forwards. Acceleration is force divided by mass: 4.0 divided by 2.0 is 2.0 metres per second squared. The bars show the resultant and the forward force to scale.",
  },
  radioactivity: {
    spec: {
      kind: "bars",
      bars: [
        { label: "start", value: "80 g", weight: 80 / 80 },
        { label: "5 days", value: "40 g", weight: 40 / 80 },
      ],
    },
    description:
      "A sample holds 80 grams of a radioactive isotope with a half-life of 5 days. After one half-life, 5 days, half has decayed and 40 grams remain. After 10 days, 20 grams remain. After 15 days, 10 grams remain, because 80 times one half cubed is 10. The bars show the start mass and the mass after 5 days to scale.",
  },
  "motion-graphs": {
    spec: {
      kind: "bars",
      bars: [
        { label: "2 s", value: "4 m/s", weight: 4 / 8 },
        { label: "4 s", value: "8 m/s", weight: 8 / 8 },
      ],
    },
    description:
      "A cyclist starts from rest and speeds up steadily to 8 metres per second in 4 seconds. The gradient of the velocity-time graph is the acceleration: 8 divided by 4 is 2 metres per second squared. After 2 seconds the speed is 4 metres per second, and after 4 seconds it is 8. The area under the graph is a triangle, and half of 4 multiplied by 8 is 16 metres. The bars show the two speeds to scale.",
  },
};

export function frameFigureFor(conceptId: string, language = "en"): FrameFigure | undefined {
  if (language === "sw") return SWAHILI_FRAME_FIGURES[conceptId] ?? FRAME_FIGURES[conceptId];
  if (language === "ar") return ARABIC_FRAME_FIGURES[conceptId] ?? FRAME_FIGURES[conceptId];
  if (language === "hi") return HINDI_FRAME_FIGURES[conceptId] ?? FRAME_FIGURES[conceptId];
  if (language === "bn") return BENGALI_FRAME_FIGURES[conceptId] ?? FRAME_FIGURES[conceptId];
  if (language === "ha") return HAUSA_FRAME_FIGURES[conceptId] ?? FRAME_FIGURES[conceptId];
  if (language === "am") return AMHARIC_FRAME_FIGURES[conceptId] ?? FRAME_FIGURES[conceptId];
  if (language === "id") return INDONESIAN_FRAME_FIGURES[conceptId] ?? FRAME_FIGURES[conceptId];
  if (language === "vi") return VIETNAMESE_FRAME_FIGURES[conceptId] ?? FRAME_FIGURES[conceptId];
  if (language === "es") return SPANISH_FRAME_FIGURES[conceptId] ?? FRAME_FIGURES[conceptId];
  if (language === "fr") return FRENCH_FRAME_FIGURES[conceptId] ?? FRAME_FIGURES[conceptId];
  if (language === "pt") return PORTUGUESE_FRAME_FIGURES[conceptId] ?? FRAME_FIGURES[conceptId];
  return FRAME_FIGURES[conceptId];
}
