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

export type FrameFigureSpec = PriceCardsSpec | BarPartsSpec | CircleSectorSpec | BarsSpec | FrameWaveSpec;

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
      "The weight of one kilogram at two distances from the Earth's centre. At one radius it is 9.8 newtons. At twice the distance it is about 2.5 newtons, a quarter as much.",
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
      "A star seen from ten times as far away looks one hundred times fainter, because brightness falls with the square of the distance.",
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
      "Momentum before a collision and after it. Both bars are the same length: in a closed system the total momentum does not change.",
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
      "The rate of an enzyme reaction at three temperatures. It is slow when cold, fastest near body temperature, and stops when the active site is denatured by heat.",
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
      "Energy captured from one glucose molecule. Aerobic respiration yields about thirty ATP. With no oxygen it yields two, because the breakdown stops early.",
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
      "Twice as many pens cost twice as much. Four pens cost six pounds, and eight cost twelve. The rate stays the same, which is what direct proportion means.",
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
      "A mixture in two parts acid and three parts water. The whole is five parts, so acid is two fifths and water is three fifths.",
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
      "The ratio in 2H₂ + O₂ gives 2H₂O. Two moles of hydrogen need one mole of oxygen, and they make two moles of water. The coefficients are the ratio of amounts.",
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
      "Comparisons a bubble sort makes as the list grows. Eight items take 28 comparisons. Sixteen items take 120. Doubling the list roughly quadruples the work.",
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
      "The force on a wire in a magnetic field doubles when the current doubles. Twice the current gives twice the force, because the force is proportional to the current.",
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
      "The same push over three metres. A force of 20 newtons does 60 joules of work. Twice the force over the same distance does twice the work, 120 joules.",
  },
  "light-optics": {
    spec: {
      kind: "bars",
      bars: [
        { label: "in water", value: "22°", weight: 0.73 },
        { label: "in air", value: "30°", weight: 1 },
      ],
    },
    description:
      "A ray in air meets water at 30 degrees to the normal. It bends towards the normal, to about 22 degrees, because water is denser than air.",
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
      "The same acceleration, two metres per second squared, for two masses. Two kilograms need four newtons. Four kilograms need eight newtons, because force is proportional to mass.",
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
      "Waves in the same medium keep the same speed. At six metres per second, a one hertz wave has a wavelength of six metres. A two hertz wave has a wavelength of three metres.",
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
      "A carbon-14 nucleus. Six protons give the element, carbon. Eight neutrons add mass, so the mass number is fourteen. The bar lengths show the proton and neutron counts in the same nucleus.",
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
      "An ideal transformer with twice as many turns on the secondary coil. Twelve volts across the primary gives twenty-four volts across the secondary. In an ideal transformer the voltage follows the turns ratio.",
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
      "The number of four digit and six digit PINs a brute force attack could try. Four digits give ten thousand combinations. Six digits give a million, a hundred times as many, so the bars differ hugely in length.",
  },
  "what-is-code": {
    spec: {
      kind: "bar-parts",
      parts: ["2", "3"],
      weights: [0.4, 0.6],
      total: "5",
    },
    description:
      "A program takes two inputs, two and three, adds them, and returns five. The bar shows the two inputs joined, and the number above it is the output.",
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
      "A SELECT query over a table of one hundred records. The WHERE clause keeps only the twelve rows that match its test. The query returns those twelve rows, not the whole table.",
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
      "A common split of one hundred labelled examples. Eighty go to training the model. Twenty are held back to test it on examples it has never seen.",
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
      "A for loop running from one to four makes four iterations. Running from one to eight makes eight. Each turn is one pass through the body of the loop.",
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
      "Two arrays that both use rows of four. Three rows of four make twelve. Five rows of four make twenty. Each extra row adds four to the product.",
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
      "The same twelve shared two ways. Sharing twelve into four equal groups gives three in each. Sharing twelve into three equal groups gives four in each. A larger divisor makes a smaller share.",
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
      "Holding one addend fixed while the other grows. Twenty plus thirty is fifty. Twenty plus forty is sixty. Adding ten more to one addend adds ten to the sum.",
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
      "A point on the perpendicular bisector of two points A and B. It is the same distance from each, five centimetres here. Every point on the bisector is equidistant from A and B.",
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
      "Two examples of one claim: the sum of two consecutive whole numbers is always odd. Four plus five is nine. Seven plus eight is fifteen. The algebra shows it for every case: n + (n + 1) = 2n + 1, which is odd.",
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
      "A population of two thousand falls by ten per cent each year, drawn to scale. Multiply by 0.9 four times and you get about 1312. The bars show the size at the start and after four years of decay.",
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
      "The area of a triangle with sides six and eight around the given angle, using one half a b sine C. At thirty degrees the area is twelve square centimetres. At ninety degrees it is twenty-four, twice as much.",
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
      "Eighty pounds shared in the ratio three to five. There are eight parts in total, so each part is ten pounds. Three parts make thirty pounds and five parts make fifty pounds.",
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
      "A truth table for two inputs has four rows. P OR Q is true in three of them, every row where at least one input is true. NOT P is true in two of them, the rows where P is false. The bars show the two counts out of four to scale.",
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
      "Comparing three quarters with two thirds in twelfths. Three quarters is nine twelfths. Two thirds is eight twelfths. Nine twelfths is larger than eight twelfths, so three quarters is the bigger fraction.",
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
};

export function frameFigureFor(conceptId: string): FrameFigure | undefined {
  return FRAME_FIGURES[conceptId];
}
