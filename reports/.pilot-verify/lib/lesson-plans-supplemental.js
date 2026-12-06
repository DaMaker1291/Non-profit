"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PATH_ORDINALS = exports.SUPPLEMENTAL_LESSON_PLANS = exports.LESSON_FIGURES = void 0;
exports.supplementalConceptIds = supplementalConceptIds;
exports.supplementalPlanFor = supplementalPlanFor;
exports.supplementalProblems = supplementalProblems;
exports.conceptPath = conceptPath;
const genome_1 = require("./genome");
const misconceptions_1 = require("./misconceptions");
const lesson_plans_maths_1 = require("./lesson-plans-maths");
const lesson_plans_science_1 = require("./lesson-plans-science");
const lesson_plans_computing_1 = require("./lesson-plans-computing");
/** The concept-specific content for every non-pilot concept. The union is kept
 *  here so a concept added to the genome without a lens is visible as a gap,
 *  rather than silently inheriting another concept's teaching. */
const LENSES = {
    ...lesson_plans_maths_1.MATHS_LENSES,
    ...lesson_plans_science_1.SCIENCE_LENSES,
    ...lesson_plans_computing_1.COMPUTING_LENSES,
};
/** Two subject-level traps complete the three-trap minimum when a concept has
 *  no named misconception of its own. They are deliberately about the habits
 *  that fail across the subject, not about any one topic. */
const SUBJECT_TRAPS = {
    maths: [
        {
            move: "Works through the steps without checking the sign, the units or the size of the answer.",
            why: "A correct-looking calculation can still describe the wrong quantity. Check the sign against the context, keep the units consistent, and estimate the answer before trusting the arithmetic.",
        },
        {
            move: "Memorises a rule and applies it to a case the rule was never about.",
            why: "A rule has conditions. Say what the rule assumes before using it — a right angle, a common denominator, a positive base — and check those conditions against the question in front of you.",
        },
    ],
    physics: [
        {
            move: "Quotes a numerical answer without its unit or direction.",
            why: "A magnitude alone does not identify a physical quantity. State the unit and, for a vector, the direction; an answer of 5 could be 5 m, 5 m/s or 5 N, and those are not interchangeable.",
        },
        {
            move: "Uses a formula without checking the physical situation it assumes.",
            why: "Equations such as SUVAT or V = IR hold under stated conditions. Name the assumption — constant acceleration, constant temperature, a closed circuit — before substituting values into the formula.",
        },
    ],
    chemistry: [
        {
            move: "Balances an equation by changing a subscript instead of a coefficient.",
            why: "Changing a subscript changes the substance itself: H₂O is water, H₂O₂ is hydrogen peroxide. Balance by placing coefficients in front of the formulas, never by editing the formulas.",
        },
        {
            move: "Confuses the amount of a substance with its concentration or its strength.",
            why: "Amount, concentration and strength are different axes. Say which one the question asks about, and convert with moles = mass ÷ Mr or concentration = moles ÷ volume rather than guessing.",
        },
    ],
    biology: [
        {
            move: "Names a structure without saying what its shape lets it do.",
            why: "Biology marks the link between structure and function: alveoli are thin and folded for diffusion, villi are long and packed for absorption. A name alone is a label, not an explanation.",
        },
        {
            move: "Treats a model or a diagram as the whole living process.",
            why: "A diagram selects features to make a relationship visible; it omits others. State what the model shows and what it leaves out before drawing a conclusion about the organism.",
        },
    ],
    computing: [
        {
            move: "Tests one example and declares the program correct.",
            why: "One input cannot exercise every branch. Test a normal case, a boundary case and an invalid case; a program that works for 3 may still fail at 0, at the last item, or on empty input.",
        },
        {
            move: "Chooses a data structure or algorithm by habit rather than by cost.",
            why: "The right structure changes how work grows: a list scan is O(n), a dictionary lookup is typically O(1), and a nested loop is O(n²). State the operation the program performs most often, then choose for that operation.",
        },
    ],
};
const ORDINALS = ["first", "second", "third", "fourth", "fifth"];
/** The chemistry figures that belong to supplemental plans. They are attached
 *  here rather than to the lens because a figure is a plan-level teaching claim,
 *  and the plan builder is the one place every supplemental lesson passes
 *  through. Both show a count the prose names: carbon's 2,4 shells and sodium's
 *  2,8,1. */
exports.LESSON_FIGURES = {
    // MATHS FIGURES FOR CONCEPTS THAT HAD NONE. Each drawing states a relationship
    // the prose has to assert: an addition moves right, a division cuts a whole
    // into equal groups, a right triangle's unknown side is the hypotenuse, a
    // quadratic's roots are where the curve crosses the axis. They are data, so the
    // geometry is computed and the caption cannot disagree with the drawing.
    addition: {
        spec: { kind: "number-line", min: 0, max: 15, from: 7, to: 12 },
        caption: "Start at 7 and add 5: the arrow moves five places to the right and lands on 12. Addition is a move along the line, and the direction is what the sign of the number controls.",
    },
    subtraction: {
        spec: { kind: "number-line", min: 0, max: 15, from: 12, to: 7 },
        caption: "Start at 12 and subtract 5: the arrow moves five places to the left and lands on 7. Subtracting a positive number is a leftward move; subtracting a negative number would turn it around.",
    },
    division: {
        spec: { kind: "pie", sectorDegrees: 120, slices: 3, label: "12 ÷ 3 = 4", showDegrees: false },
        caption: "The whole circle is 12, cut into three equal slices. One slice is 4, so 12 ÷ 3 = 4: division asks how many are in one group when the whole is split equally.",
    },
    rounding: {
        spec: { kind: "number-line", min: 20, max: 30, from: 27, to: 30 },
        caption: "27 is three places from 30 and seven places from 20, so it rounds to 30. The nearest ten is the closer end of the interval, not simply the next number along.",
    },
    pythagoras: {
        spec: { kind: "right-triangle", legA: 3, legB: 4, labelA: true, labelB: true, labelC: false },
        caption: "The two shorter sides are 3 and 4. The hypotenuse is the side opposite the right angle, and 3² + 4² = 5², so its length is 5. The picture marks the unknown side rather than printing the answer.",
    },
    "scatter-correlation": {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 10,
            yMin: 0,
            yMax: 10,
            points: [
                { at: [1, 2.2] }, { at: [2, 2.8] }, { at: [3, 4.4] },
                { at: [4, 4.8] }, { at: [5, 6.1] }, { at: [6, 6.9] },
            ],
            lines: [{ from: [0, 1], to: [7, 8], dashed: true }],
        },
        caption: "As the x-values increase, the y-values tend to increase: positive correlation. The points lie close to a line but not on it, which is what a real correlation looks like.",
    },
    "proportional-graphs": {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 10,
            yMin: 0,
            yMax: 20,
            xLabel: "x",
            yLabel: "y",
            lines: [{ from: [0, 0], to: [10, 20] }],
        },
        caption: "Direct proportion: the line passes through the origin, so doubling x doubles y. Its gradient is the constant of proportionality — here, 2 — and that single number relates every pair of values on the line.",
    },
    "quadratic-graphs": {
        spec: {
            kind: "axes",
            xMin: -1,
            xMax: 5,
            yMin: -2,
            yMax: 10,
            xLabel: "x",
            yLabel: "y",
            curve: { a: 1, b: -4, c: 3 },
        },
        caption: "y = x² − 4x + 3 crosses the x-axis at 1 and 3, and turns at (2, −1). The roots are the x-values where y is zero; the turning point is halfway between them.",
    },
    kinematics: {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 6,
            yMin: 0,
            yMax: 12,
            xLabel: "time (s)",
            yLabel: "velocity (m/s)",
            lines: [{ from: [0, 0], to: [5, 10] }],
        },
        caption: "A velocity–time graph: the gradient is acceleration and the area under the line is the distance travelled. This line rises 2 m/s every second, so the acceleration is 2 m/s².",
    },
    ratio: {
        spec: { kind: "pie", sectorDegrees: 144, slices: 5, label: "2 : 3", showDegrees: false },
        caption: "The circle is the whole, cut into five equal parts. Two parts are shaded and three are not, so the shaded and unshaded shares are in the ratio 2:3.",
    },
    sequences: {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 5,
            yMin: 0,
            yMax: 16,
            xLabel: "term number",
            yLabel: "term value",
            points: [{ at: [1, 3] }, { at: [2, 7] }, { at: [3, 11] }, { at: [4, 15] }],
        },
        caption: "An arithmetic sequence adds the same amount each time: 3, 7, 11, 15. The points lie on a straight line because the difference is constant; a geometric sequence would multiply by a constant instead.",
    },
    logs: {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 4,
            yMin: 0,
            yMax: 18,
            xLabel: "x",
            yLabel: "2^x",
            points: [{ at: [0, 1] }, { at: [1, 2] }, { at: [2, 4] }, { at: [3, 8] }, { at: [4, 16] }],
        },
        caption: "The graph of 2^x: each step of 1 on the x-axis doubles the value. A logarithm reverses the question: log₂(8) = 3 because 2³ = 8, so the log is the exponent that produces the number.",
    },
    polynomials: {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 4,
            yMin: -1,
            yMax: 6,
            xLabel: "x",
            yLabel: "y",
            curve: { a: 1, b: -3, c: 2 },
        },
        caption: "A polynomial is a sum of terms with whole-number powers. This one, x² − 3x + 2, has degree 2 and crosses the x-axis at x = 1 and x = 2, because both values make the expression zero.",
    },
    "trig-ratios": {
        spec: { kind: "right-triangle", legA: 3, legB: 4, labelA: true, labelB: true, labelC: false },
        caption: "A right triangle with legs 3 and 4 has hypotenuse 5. The hypotenuse is opposite the right angle; for a chosen acute angle, the other sides are the opposite and adjacent sides, and sin, cos and tan compare them.",
    },
    "atoms-nucleus": {
        spec: { kind: "atom", symbol: "C", protons: 6, neutrons: 6, shells: [2, 4] },
        caption: "Carbon-12: six protons and six neutrons in the nucleus, with six electrons in shells of 2 and 4. The nucleus holds nearly all the mass; isotopes of carbon have the same protons but different numbers of neutrons.",
    },
    "area-perimeter": {
        spec: {
            kind: "rectangle",
            widthParts: [{ units: 5, label: "5" }],
            heightParts: [{ units: 3, label: "3" }],
        },
        caption: "A 5 by 3 rectangle has area 15 square units, found by multiplying its rows and columns; its perimeter is 5 + 3 + 5 + 3 = 16 units. Area counts the surface, perimeter measures the edge, and the drawing labels both.",
    },
    "indices-intro": {
        spec: {
            kind: "rectangle",
            widthParts: [{ units: 2, label: "x" }],
            heightParts: [{ units: 2, label: "x" }],
        },
        caption: "A square of side x has area x²: x × x = x². Multiplying powers of the same base adds the indices, while a power of a power multiplies them.",
    },
    functions: {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 5,
            yMin: 0,
            yMax: 12,
            xLabel: "x",
            yLabel: "f(x)",
            lines: [{ from: [0, 1], to: [5, 11], label: "f(x) = 2x + 1" }],
        },
        caption: "A function gives exactly one output for each input. The graph of f(x) = 2x + 1 is a straight line: at x = 2 the output is 5, and each input has exactly one point on the graph.",
    },
    "growth-decay": {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 5,
            yMin: 0,
            yMax: 8,
            xLabel: "years",
            yLabel: "amount",
            points: [
                { at: [0, 1] }, { at: [1, 1.5] }, { at: [2, 2.25] },
                { at: [3, 3.375] }, { at: [4, 5.06] }, { at: [5, 7.59] },
            ],
        },
        caption: "At a 50% growth rate, each year multiplies the amount by 1.5. The points rise faster and faster because the increase is calculated on the new amount; a decay rate below 1 would make the points fall instead.",
    },
    "calculus-diff": {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 3,
            yMin: -1,
            yMax: 9,
            xLabel: "x",
            yLabel: "y",
            curve: { a: 1, b: 0, c: 0 },
            lines: [{ from: [0, -1], to: [3, 5], label: "tangent at x = 1" }],
        },
        caption: "The curve is y = x². The tangent at x = 1 has gradient 2, which is the derivative at that point; the tangent is the straight line the curve looks like when you zoom in.",
    },
    radioactivity: {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 5,
            yMin: 0,
            yMax: 9,
            xLabel: "half-lives",
            yLabel: "remaining count",
            points: [
                { at: [0, 8] }, { at: [1, 4] }, { at: [2, 2] },
                { at: [3, 1] }, { at: [4, 0.5] }, { at: [5, 0.25] },
            ],
        },
        caption: "Each half-life halves the remaining count: 8 → 4 → 2 → 1. After three half-lives one eighth is left. The count never reaches zero; a half-life is a fixed time in which half the remaining nuclei decay, so the process is described by probability rather than a stopping point.",
    },
    "circle-area-arc": {
        spec: { kind: "pie", sectorDegrees: 90, slices: 4, label: "quarter", showDegrees: false },
        caption: "A sector is a fraction of the whole circle. A 90° sector is one quarter of the area and one quarter of the circumference: area = (90/360)πr², arc length = (90/360) × 2πr.",
    },
    "factors-primes": {
        spec: {
            kind: "rectangle",
            widthParts: [{ units: 6, label: "6" }],
            heightParts: [{ units: 6, label: "6" }],
        },
        caption: "A 6 by 6 rectangle has area 36: 6 × 6 = 36, so 6 is a factor of 36 twice over. Other factor pairs are 1 × 36, 2 × 18, 3 × 12 and 4 × 9; every pair multiplies to 36, and the prime factorisation is 2² × 3².",
    },
    simultaneous: {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 6,
            yMin: 0,
            yMax: 6,
            xLabel: "x",
            yLabel: "y",
            lines: [
                { from: [0, 1], to: [5, 6], label: "y = x + 1" },
                { from: [0, 5], to: [5, 0], label: "y = -x + 5" },
            ],
        },
        caption: "The two lines cross at (2, 3). That point is on both lines at once, so (2, 3) satisfies both equations; it is the simultaneous solution, and the crossing is the only point the two equations share.",
    },
    "sim-equations-quad": {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 5,
            yMin: -1,
            yMax: 8,
            xLabel: "x",
            yLabel: "y",
            curve: { a: 1, b: -4, c: 3 },
            lines: [{ from: [0, -1], to: [5, 4], label: "y = x - 1" }],
        },
        caption: "The line meets the curve at (1, 0) and (4, 3). Those two points satisfy both equations at once, so the pair is solved by x = 1 and x = 4; a curve can meet a line in two places, not one.",
    },
    "motion-graphs": {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 6,
            yMin: 0,
            yMax: 25,
            xLabel: "time (s)",
            yLabel: "position (m)",
            lines: [{ from: [0, 0], to: [5, 20] }],
        },
        caption: "A position–time graph: the gradient is velocity. The object moves 20 m in 5 s, so its velocity is 4 m/s; a steeper line would mean a faster object.",
    },
    "newton-laws": {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 5,
            yMin: 0,
            yMax: 12,
            xLabel: "acceleration (m/s²)",
            yLabel: "force (N)",
            lines: [{ from: [0, 0], to: [5, 10] }],
        },
        caption: "For a 2 kg mass, force = mass × acceleration. Doubling the acceleration doubles the force, so the graph is a straight line through the origin with gradient 2.",
    },
    momentum: {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 5,
            yMin: 0,
            yMax: 16,
            xLabel: "velocity (m/s)",
            yLabel: "momentum (kg m/s)",
            lines: [{ from: [0, 0], to: [5, 15] }],
        },
        caption: "Momentum = mass × velocity. For a 3 kg object, each extra 1 m/s adds 3 kg m/s, so the graph is a straight line with gradient 3; doubling the velocity doubles the momentum while the mass is held fixed.",
    },
    "work-power": {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 5,
            yMin: 0,
            yMax: 12,
            xLabel: "time (s)",
            yLabel: "work done (J)",
            lines: [{ from: [0, 0], to: [5, 10] }],
        },
        caption: "Power is work done per second. This line shows 10 J transferred in 5 s, so the power is 2 W; the gradient is the power, and a steeper line would mean the same work is done in less time.",
    },
    "pressure-fluids": {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 5,
            yMin: 0,
            yMax: 12,
            xLabel: "depth (m)",
            yLabel: "pressure (kPa)",
            lines: [{ from: [0, 0], to: [5, 10] }],
        },
        caption: "Pressure in a fluid increases with depth. The relationship is linear for a liquid of constant density: twice the depth means twice the pressure increase above atmospheric pressure.",
    },
    "thermal-physics": {
        spec: {
            kind: "axes",
            xMin: 0,
            xMax: 6,
            yMin: 0,
            yMax: 10,
            xLabel: "heat added (J)",
            yLabel: "temperature (°C)",
            lines: [
                { from: [0, 0], to: [3, 6] },
                { from: [3, 6], to: [5, 6] },
            ],
        },
        caption: "Temperature rises as heat is added, then stays flat while the substance changes state. The flat section is the latent heat: energy is overcoming the forces between particles, not raising the temperature.",
    },
    "atoms-elements": {
        spec: { kind: "atom", symbol: "C", protons: 6, neutrons: 6, shells: [2, 4] },
        caption: "A carbon atom: six protons and six neutrons in the nucleus, with six electrons in two shells (2, 4). The outer four electrons are the ones that form bonds; the nucleus is what makes the element carbon.",
    },
    "electron-shells": {
        spec: { kind: "atom", symbol: "Na", protons: 11, neutrons: 12, shells: [2, 8, 1] },
        caption: "Sodium: 11 protons and 12 neutrons in the nucleus, with 11 electrons in shells of 2, 8 and 1. The single outer electron is why sodium loses one easily and forms Na⁺. A full outer shell would be stable; this one is one electron short of it.",
    },
    "compounds-mixtures": {
        spec: { kind: "chem", variant: "particle-box" },
        caption: "Three boxes: an element has identical atoms, a compound has different atoms chemically joined in a fixed ratio, and a mixture has different particles that are not chemically joined. A mixture can be separated physically; a compound cannot.",
    },
    "periodic-table": {
        spec: { kind: "chem", variant: "periodic" },
        caption: "A simplified periodic table with group 1 highlighted down the left and period 3 highlighted across. Sodium sits where they meet. The group number tells you the outer electrons; the period tells you the number of shells.",
    },
    "ionic-bonding": {
        spec: { kind: "chem", variant: "ionic" },
        caption: "Sodium transfers its one outer electron to chlorine. The resulting Na⁺ and Cl⁻ ions attract each other electrostatically, and each ion has a full outer shell. The transfer is the bond; the lattice is the repeating pattern of those ions.",
    },
    "covalent-bonding": {
        spec: { kind: "chem", variant: "covalent" },
        caption: "Two hydrogen atoms share a pair of electrons. The shared pair is the covalent bond, and neither atom loses an electron. Small molecules held by these bonds have low melting and boiling points.",
    },
    "metallic-bonding": {
        spec: { kind: "chem", variant: "metallic" },
        caption: "Metal cations sit in a regular lattice with delocalised electrons between them. The electrons are free to move, which explains why metals conduct electricity and heat, and why the layers can slide without the bond breaking.",
    },
    "moles-calcs": {
        spec: { kind: "chem", variant: "mole" },
        caption: "One mole of water contains 6.02 × 10²³ molecules and has a mass of 18 g. The mole is a count of particles, not a mass; molar mass is the bridge between the count and the balance.",
    },
    "rates-reaction": {
        spec: {
            kind: "chem",
            variant: "chart",
            xMax: 10,
            yMax: 10,
            series: [{ points: [[0, 9], [1, 7], [2, 5.2], [3, 4], [4, 3.2], [5, 2.7], [6, 2.4], [7, 2.2], [8, 2.1], [9, 2], [10, 1.95]] }],
        },
        caption: "The rate is steepest at the start, when reactant concentration is highest, then flattens as the reactants are used up. The gradient of this curve is the rate at that moment, not an average over the whole reaction.",
    },
    "acids-bases": {
        spec: { kind: "chem", variant: "ph" },
        caption: "The pH scale runs from 0 to 14: below 7 is acidic, 7 is neutral, and above 7 is alkaline. Each step of one pH unit means a tenfold change in hydrogen-ion concentration, so pH 2 is far more acidic than pH 4.",
    },
    "electrolysis": {
        spec: { kind: "chem", variant: "electrolysis" },
        caption: "A direct current passes through an electrolyte between two electrodes. Positive ions move to the cathode and negative ions to the anode, where the products form. The electrolyte must contain mobile ions; a solid ionic compound does not conduct.",
    },
    "organic-intro": {
        spec: { kind: "chem", variant: "organic" },
        caption: "Methane, CH₄: one carbon atom forms four single covalent bonds to hydrogen. Carbon's four bonds are why organic molecules can form chains, branches and rings, giving the huge range of organic compounds.",
    },
    "equilibria": {
        spec: {
            kind: "chem",
            variant: "chart",
            xMax: 10,
            yMax: 10,
            series: [
                { points: [[0, 9], [2, 7], [4, 5.5], [6, 4.7], [8, 4.3], [10, 4.2]], tone: "accent" },
                { points: [[0, 1], [2, 3], [4, 4.5], [6, 5.2], [8, 5.5], [10, 5.7]], tone: "muted", dashed: true },
            ],
        },
        caption: "At equilibrium the forward and reverse reactions continue at equal rates, so the concentrations stop changing even though both reactions are still happening. The curves flatten at the same time; equilibrium is dynamic, not a stopped reaction.",
    },
    "analysis-tests": {
        spec: { kind: "chem", variant: "flame" },
        caption: "Flame tests identify metal ions by colour: lithium red, sodium yellow, potassium lilac, calcium orange-red and copper green-blue. The colour is evidence for the metal ion, not a measurement of how much is present.",
    },
    // COMPUTING AND BIOLOGY PROCESSES. Each drawing is a sequence or a branch the
    // prose has to state in order; the arrows are the teaching, not decoration.
    // A back edge is routed around the margin so a loop cannot be read as the
    // next step in the column.
    "what-is-code": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "goal", label: "A goal, not yet a program", kind: "start" },
                { id: "decompose", label: "Decompose into small steps" },
                { id: "write", label: "Write each step as an instruction" },
                { id: "run", label: "Run it literally" },
                { id: "test", label: "Test an unexpected input", kind: "end" },
            ],
            edges: [
                { from: "goal", to: "decompose" },
                { from: "decompose", to: "write" },
                { from: "write", to: "run" },
                { from: "run", to: "test" },
            ],
        },
        caption: "Code starts with a goal that must be decomposed into instructions, then run exactly as written and tested on an input the author did not have in mind. The last step is not optional: a computer follows the words, not the intention behind them.",
    },
    variables: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "init", label: "score = 0", detail: "the box holds 0", kind: "start" },
                { id: "update", label: "score = score + 10", detail: "read 0, add 10, store 10" },
                { id: "after", label: "score = 10", detail: "the name is unchanged; the value moved", kind: "end" },
            ],
            edges: [
                { from: "init", to: "update" },
                { from: "update", to: "after" },
            ],
        },
        caption: "An assignment is evaluated on the right and stored in the name on the left. The second line reads the old value 0, adds 10 and stores 10, which is why the same name can hold a new value without becoming a new variable.",
    },
    conditionals: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "test", label: "temperature > 30?", kind: "decision", row: 0 },
                { id: "hot", label: "say “hot”", row: 1, col: 0 },
                { id: "cool", label: "say “cool”", row: 1, col: 1 },
                { id: "next", label: "continue after the branch", kind: "end", row: 2 },
            ],
            edges: [
                { from: "test", to: "hot", label: "true" },
                { from: "test", to: "cool", label: "false" },
                { from: "hot", to: "next" },
                { from: "cool", to: "next" },
            ],
        },
        caption: "A condition is tested once, and exactly one branch runs: the true branch when the comparison holds and the false branch when it does not. The two paths then rejoin, so the code after the conditional runs either way.",
    },
    loops: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "init", label: "total = 0", kind: "start", row: 0 },
                { id: "test", label: "more items?", kind: "decision", row: 1, col: 0 },
                { id: "body", label: "add the next item", row: 2, col: 0 },
                { id: "update", label: "move to the next item", row: 3, col: 0 },
                { id: "done", label: "stop and show total", kind: "end", row: 1, col: 1 },
            ],
            edges: [
                { from: "init", to: "test" },
                { from: "test", to: "body", label: "yes" },
                { from: "test", to: "done", label: "no" },
                { from: "body", to: "update" },
                { from: "update", to: "test" },
            ],
        },
        caption: "A loop tests its condition, runs the body when the test is true, updates the value the test depends on, and returns to the test. The back edge is the repetition; when the test is false, control leaves the loop and the total is shown.",
    },
    "lists-arrays": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "create", label: "fruits = [“apple”, “pear”]", kind: "start" },
                { id: "zero", label: "fruits[0] → “apple”", detail: "the first item is at index 0" },
                { id: "one", label: "fruits[1] → “pear”", detail: "the last valid index is length − 1" },
                { id: "append", label: "fruits.append(“plum”)", detail: "now length 3; index 2 is valid" },
                { id: "iterate", label: "for fruit in fruits", detail: "visits every item in order", kind: "end" },
            ],
            edges: [
                { from: "create", to: "zero" },
                { from: "zero", to: "one" },
                { from: "one", to: "append" },
                { from: "append", to: "iterate" },
            ],
        },
        caption: "A list keeps its items in order and addresses them from 0, so a three-item list has indices 0, 1 and 2. Appending adds at the end and increases the length; iteration visits every item without the programmer writing a separate line for each.",
    },
    "functions-code": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "call", label: "greet(“Ada”)", detail: "the caller supplies an argument", kind: "start" },
                { id: "bind", label: "name = “Ada”", detail: "the parameter receives the value" },
                { id: "return", label: "return “Hello, Ada”", detail: "the function hands a value back" },
                { id: "use", label: "the caller uses the result", kind: "end" },
            ],
            edges: [
                { from: "call", to: "bind" },
                { from: "bind", to: "return" },
                { from: "return", to: "use" },
            ],
        },
        caption: "A call supplies an argument, the parameter receives it, and the return statement hands a value back to the caller. The function is written once and can be called with a different argument each time; the body does not need to know which call it is serving.",
    },
    dictionaries: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "key", label: "ages[“Amina”]", detail: "the key is the name", kind: "start" },
                { id: "hash", label: "hash the key", detail: "the same key always gives the same slot" },
                { id: "bucket", label: "find the bucket" },
                { id: "value", label: "return 14", detail: "a direct lookup, not a scan", kind: "end" },
            ],
            edges: [
                { from: "key", to: "hash" },
                { from: "hash", to: "bucket" },
                { from: "bucket", to: "value" },
            ],
        },
        caption: "A dictionary hashes the key to find a bucket, then reads the value stored there. The lookup does not scan the other entries, which is why a dictionary stays fast as it grows; the hash is what turns a name into an address.",
    },
    "algorithms-search": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "sorted", label: "a sorted list", kind: "start", row: 0 },
                { id: "middle", label: "inspect the middle item", row: 1 },
                { id: "match", label: "is it the target?", kind: "decision", row: 2 },
                { id: "found", label: "found it", kind: "end", row: 3, col: 1 },
                { id: "discard", label: "discard the impossible half", row: 3, col: 0 },
            ],
            edges: [
                { from: "sorted", to: "middle" },
                { from: "middle", to: "match" },
                { from: "match", to: "found", label: "yes" },
                { from: "match", to: "discard", label: "no" },
                { from: "discard", to: "middle" },
            ],
        },
        caption: "Binary search inspects the middle of a sorted list and discards the half that cannot contain the target. The back edge is the halving: each return to the middle works on a smaller range, so a million items need about twenty inspections rather than a million.",
    },
    "algorithms-sort": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "unsorted", label: "8 3 5 1", kind: "start", row: 0 },
                { id: "split", label: "split in half", row: 1 },
                { id: "left", label: "8 3", detail: "left half", row: 2, col: 0 },
                { id: "right", label: "5 1", detail: "right half", row: 2, col: 1 },
                { id: "sortL", label: "3 8", detail: "sorted left", row: 3, col: 0 },
                { id: "sortR", label: "1 5", detail: "sorted right", row: 3, col: 1 },
                { id: "merge", label: "merge the fronts", detail: "1, then 3, then 5, then 8", row: 4 },
                { id: "sorted", label: "1 3 5 8", kind: "end", row: 5 },
            ],
            edges: [
                { from: "unsorted", to: "split" },
                { from: "split", to: "left" },
                { from: "split", to: "right" },
                { from: "left", to: "sortL" },
                { from: "right", to: "sortR" },
                { from: "sortL", to: "merge" },
                { from: "sortR", to: "merge" },
                { from: "merge", to: "sorted" },
            ],
        },
        caption: "Merge sort splits the list until the pieces are small enough to sort, then merges pairs of sorted pieces by repeatedly taking the smaller front item. The split tree is the first half of the work and the merge is the second; the output contains exactly the input items, in order.",
    },
    recursion: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "three", label: "factorial(3)", detail: "needs 3 × factorial(2)", kind: "start", row: 0, col: 0 },
                { id: "two", label: "factorial(2)", detail: "needs 2 × factorial(1)", row: 1, col: 0 },
                { id: "one", label: "factorial(1)", detail: "needs 1 × factorial(0)", row: 2, col: 0 },
                { id: "base", label: "factorial(0) = 1", detail: "the base case stops the descent", row: 3, col: 0 },
                { id: "r1", label: "factorial(1) = 1 × 1", detail: "returns 1", row: 3, col: 1 },
                { id: "r2", label: "factorial(2) = 2 × 1", detail: "returns 2", row: 2, col: 1 },
                { id: "r3", label: "factorial(3) = 3 × 2", detail: "returns 6", row: 1, col: 1 },
                { id: "six", label: "answer 6", kind: "end", row: 0, col: 1 },
            ],
            edges: [
                { from: "three", to: "two" },
                { from: "two", to: "one" },
                { from: "one", to: "base" },
                { from: "base", to: "r1" },
                { from: "r1", to: "r2", label: "× 1" },
                { from: "r2", to: "r3", label: "× 2" },
                { from: "r3", to: "six", label: "× 3" },
            ],
        },
        caption: "The left column is the descent: each call needs a smaller call. The base case returns 1, and the right column is the unwind: factorial(1) is 1 × 1, factorial(2) is 2 × 1, and factorial(3) is 3 × 2, so the answer is 6. Nothing is multiplied until the base case returns.",
    },
    complexity: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "n", label: "n = 100 items", kind: "start", row: 0 },
                { id: "linear", label: "O(n): about 100 steps", row: 1, col: 0 },
                { id: "quadratic", label: "O(n²): about 10,000 steps", row: 1, col: 1 },
                { id: "lesson", label: "the growth class is the difference", kind: "end", row: 2 },
            ],
            edges: [
                { from: "n", to: "linear" },
                { from: "n", to: "quadratic" },
                { from: "linear", to: "lesson" },
                { from: "quadratic", to: "lesson" },
            ],
        },
        caption: "At 100 items a single pass and a nested pair differ by a factor of 100; at 100,000 the difference is ten billion operations. Big-O names that growth, not the milliseconds on one machine, so it predicts which algorithm survives a larger input.",
    },
    "binary-data": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "denary", label: "denary 13", kind: "start" },
                { id: "divide", label: "divide by 2, keep the remainder", detail: "13 → 6 r 1" },
                { id: "repeat", label: "repeat until the quotient is 0", detail: "6 → 3 r 0, 3 → 1 r 1, 1 → 0 r 1" },
                { id: "read", label: "read remainders upwards", detail: "1 1 0 1" },
                { id: "binary", label: "binary 1101", kind: "end" },
            ],
            edges: [
                { from: "denary", to: "divide" },
                { from: "divide", to: "repeat" },
                { from: "repeat", to: "read" },
                { from: "read", to: "binary" },
            ],
        },
        caption: "Converting 13 to binary repeatedly divides by two and records the remainder, then reads the remainders from the last one back to the first. The result 1101 is the same number in base two; the positions are powers of two, not decimal columns.",
    },
    networks: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "data", label: "a message", kind: "start" },
                { id: "packets", label: "split into packets", detail: "each carries a destination address" },
                { id: "router", label: "routers forward each packet", detail: "packets may take different routes" },
                { id: "reassemble", label: "reassemble in order", detail: "TCP requests missing packets again" },
                { id: "message", label: "the whole message", kind: "end" },
            ],
            edges: [
                { from: "data", to: "packets" },
                { from: "packets", to: "router" },
                { from: "router", to: "reassemble" },
                { from: "reassemble", to: "message" },
            ],
        },
        caption: "A message is split into addressed packets, routed independently, and reassembled at the destination. The packets can arrive out of order or go missing, which is why TCP numbers them and asks for another copy when one does not arrive.",
    },
    cybersecurity: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "password", label: "a password", kind: "start" },
                { id: "hash", label: "hash it with a salt", detail: "the digest cannot be turned back into the password" },
                { id: "store", label: "store the digest", detail: "not the password itself" },
                { id: "login", label: "hash the next attempt", detail: "compare digests, never plain text" },
                { id: "match", label: "match → signed in", kind: "end" },
            ],
            edges: [
                { from: "password", to: "hash" },
                { from: "hash", to: "store" },
                { from: "store", to: "login" },
                { from: "login", to: "match" },
            ],
        },
        caption: "A password is hashed with a salt before storage, so the stored digest does not reveal the password. At login the system hashes the attempt and compares digests; hashing is one-way, which is why a stolen database should not hand over the original passwords.",
    },
    "databases-sql": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "table", label: "students table", detail: "rows have a primary key", kind: "start" },
                { id: "select", label: "SELECT name", detail: "choose the columns to return" },
                { id: "where", label: "WHERE grade > 80", detail: "filter the rows" },
                { id: "rows", label: "matching rows", kind: "end" },
            ],
            edges: [
                { from: "table", to: "select" },
                { from: "select", to: "where" },
                { from: "where", to: "rows" },
            ],
        },
        caption: "A query names the columns it wants, filters the rows with a condition, and returns only the matches. The primary key identifies a row and a foreign key points at a row in another table, which is how relational data is joined without duplicating it.",
    },
    "web-stack": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "url", label: "type a URL", kind: "start" },
                { id: "dns", label: "DNS finds the server", detail: "a name becomes an IP address" },
                { id: "request", label: "HTTP request", detail: "the browser asks for a resource" },
                { id: "server", label: "the server responds" },
                { id: "assets", label: "HTML, CSS and JavaScript", detail: "structure, style, behaviour" },
                { id: "render", label: "the browser renders the page", kind: "end" },
            ],
            edges: [
                { from: "url", to: "dns" },
                { from: "dns", to: "request" },
                { from: "request", to: "server" },
                { from: "server", to: "assets" },
                { from: "assets", to: "render" },
            ],
        },
        caption: "A URL is resolved to a server, an HTTP request asks for a resource, and the response carries HTML, CSS and JavaScript. HTML gives the page structure, CSS its appearance and JavaScript its behaviour; the browser builds the live DOM from that response.",
    },
    "ai-basics": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "data", label: "training examples", detail: "inputs paired with correct answers", kind: "start" },
                { id: "train", label: "adjust the weights", detail: "reduce the error on those examples" },
                { id: "model", label: "a trained model" },
                { id: "predict", label: "predict on new data" },
                { id: "check", label: "check the error", detail: "more data and better labels improve it", kind: "end" },
            ],
            edges: [
                { from: "data", to: "train" },
                { from: "train", to: "model" },
                { from: "model", to: "predict" },
                { from: "predict", to: "check" },
            ],
        },
        caption: "Machine learning fits a model to examples rather than following hand-written rules. Training adjusts the weights to reduce error, and the trained model is then tested on data it did not see; poor or biased examples cap what the model can learn.",
    },
    "statistics-data": {
        spec: {
            kind: "distribution",
            bins: [
                { label: "0–4", count: 3 },
                { label: "5–9", count: 5 },
                { label: "10–14", count: 0 },
                { label: "15–19", count: 1, highlight: true },
            ],
            markers: [
                { at: 1, label: "median 5", tone: "accent" },
                { at: 1.24, label: "mean 6.2", tone: "muted" },
            ],
            xLabel: "value",
            yLabel: "frequency",
        },
        caption: "The same nine values as a distribution: most sit between 5 and 9, but the single 18 on the right is an outlier. It pulls the mean to 6.2 while the median stays at 5, which is why the shape has to be looked at, not just the average.",
    },
    microscopy: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "specimen", label: "specimen on the stage", kind: "start" },
                { id: "objective", label: "objective lens magnifies", detail: "×4, ×10 or ×40" },
                { id: "eyepiece", label: "eyepiece magnifies again", detail: "usually ×10" },
                { id: "image", label: "total magnification", detail: "objective × eyepiece", kind: "end" },
            ],
            edges: [
                { from: "specimen", to: "objective" },
                { from: "objective", to: "eyepiece" },
                { from: "eyepiece", to: "image" },
            ],
        },
        caption: "The objective lens forms a magnified image and the eyepiece magnifies it again, so the total is the product of the two powers. Magnification makes an object look larger; resolution is the separate ability to tell two close points apart.",
    },
    enzymes: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "substrate", label: "substrate approaches", kind: "start", row: 0 },
                { id: "fit", label: "does its shape fit the active site?", kind: "decision", row: 1 },
                { id: "complex", label: "enzyme–substrate complex", row: 2, col: 0 },
                { id: "none", label: "no reaction", row: 2, col: 1 },
                { id: "products", label: "products released", kind: "end", row: 3, col: 0 },
            ],
            edges: [
                { from: "substrate", to: "fit" },
                { from: "fit", to: "complex", label: "yes" },
                { from: "fit", to: "none", label: "no" },
                { from: "complex", to: "products" },
            ],
        },
        caption: "An enzyme catalyses a reaction only when the substrate's shape fits its active site. The fit forms an enzyme–substrate complex and the products are released; a substrate that does not fit is not broken down, which is what specificity means.",
    },
    digestion: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "food", label: "food", kind: "start" },
                { id: "mouth", label: "mouth: amylase", detail: "starch → sugar" },
                { id: "stomach", label: "stomach: protease", detail: "protein → shorter peptides" },
                { id: "intestine", label: "small intestine: protease + lipase", detail: "peptides → amino acids; fat → fatty acids + glycerol" },
                { id: "absorb", label: "villi absorb the products", kind: "end" },
            ],
            edges: [
                { from: "food", to: "mouth" },
                { from: "mouth", to: "stomach" },
                { from: "stomach", to: "intestine" },
                { from: "intestine", to: "absorb" },
            ],
        },
        caption: "Digestion breaks each food group into molecules small enough to cross the gut wall: amylase starts on starch in the mouth, stomach protease begins on protein, and the small intestine finishes protein with protease and fat with lipase after bile emulsifies it. The villi then absorb the products, so surface area matters at the end of the sequence.",
    },
    circulation: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "body", label: "body", detail: "oxygen leaves the blood", kind: "start", row: 0 },
                { id: "right", label: "right heart", detail: "pumps to the lungs", row: 1 },
                { id: "lungs", label: "lungs", detail: "oxygen enters, carbon dioxide leaves", row: 2 },
                { id: "left", label: "left heart", detail: "thick wall pumps to the body", row: 3 },
                { id: "back", label: "body again", kind: "end", row: 4 },
            ],
            edges: [
                { from: "body", to: "right" },
                { from: "right", to: "lungs" },
                { from: "lungs", to: "left" },
                { from: "left", to: "back" },
                { from: "back", to: "right" },
            ],
        },
        caption: "Blood passes through the heart twice on one circuit: the right side sends it to the lungs and the left side sends it to the body. The left ventricle has the thicker wall because it pumps further; the back edge is the circulation returning to the heart.",
    },
    "breathing-gas": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "air", label: "air", kind: "start" },
                { id: "trachea", label: "trachea" },
                { id: "bronchi", label: "bronchi" },
                { id: "alveoli", label: "alveoli", detail: "one cell thick, moist, huge surface area" },
                { id: "blood", label: "blood", detail: "O₂ in, CO₂ out, down the gradient", kind: "end" },
            ],
            edges: [
                { from: "air", to: "trachea" },
                { from: "trachea", to: "bronchi" },
                { from: "bronchi", to: "alveoli" },
                { from: "alveoli", to: "blood" },
            ],
        },
        caption: "Air travels through the trachea and bronchi to the alveoli, where oxygen diffuses into the blood and carbon dioxide diffuses out. The direction is set by the concentration gradient; breathing ventilates the alveoli but does not pump gases into the blood.",
    },
    diffusion: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "high", label: "high concentration", kind: "start" },
                { id: "membrane", label: "partially permeable membrane", detail: "water moves by osmosis" },
                { id: "low", label: "low concentration" },
                { id: "equal", label: "net movement stops when the gradient is gone", kind: "end" },
            ],
            edges: [
                { from: "high", to: "membrane" },
                { from: "membrane", to: "low" },
                { from: "low", to: "equal" },
            ],
        },
        caption: "Particles move randomly, so the net movement is from high to low concentration until the gradient is gone. Osmosis is water's version through a partially permeable membrane; active transport is the different case that moves a substance against its gradient and needs energy.",
    },
    respiration: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "glucose", label: "glucose", kind: "start" },
                { id: "cytoplasm", label: "cytoplasm", detail: "glycolysis begins here" },
                { id: "mitochondria", label: "mitochondria", detail: "aerobic respiration with oxygen" },
                { id: "energy", label: "energy released", detail: "plus CO₂ and water", kind: "end" },
            ],
            edges: [
                { from: "glucose", to: "cytoplasm" },
                { from: "cytoplasm", to: "mitochondria" },
                { from: "mitochondria", to: "energy" },
            ],
        },
        caption: "Respiration releases energy from glucose in a series of reactions, beginning in the cytoplasm and continuing in the mitochondria when oxygen is available. Aerobic respiration releases more energy per glucose molecule than the anaerobic route, which leaves lactic acid in muscle cells.",
    },
    "nervous-system": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "stimulus", label: "stimulus", detail: "a hot pan", kind: "start" },
                { id: "receptor", label: "receptor detects it" },
                { id: "sensory", label: "sensory neurone" },
                { id: "relay", label: "relay neurone in the spinal cord" },
                { id: "motor", label: "motor neurone" },
                { id: "effector", label: "effector contracts", detail: "the hand pulls away", kind: "end" },
            ],
            edges: [
                { from: "stimulus", to: "receptor" },
                { from: "receptor", to: "sensory" },
                { from: "sensory", to: "relay" },
                { from: "relay", to: "motor" },
                { from: "motor", to: "effector" },
            ],
        },
        caption: "A reflex arc carries a signal from receptor to sensory neurone, relay neurone, motor neurone and effector without waiting for a decision in the brain. The brain is informed as the signal travels up the spinal cord, which is why the hand can move before the pain is felt.",
    },
    hormones: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "stimulus", label: "a change in the blood", kind: "start" },
                { id: "gland", label: "endocrine gland detects it" },
                { id: "hormone", label: "hormone released into the blood" },
                { id: "target", label: "target organ responds", detail: "for example, the liver stores glucose" },
                { id: "restore", label: "the change is reversed", detail: "negative feedback", kind: "end" },
            ],
            edges: [
                { from: "stimulus", to: "gland" },
                { from: "gland", to: "hormone" },
                { from: "hormone", to: "target" },
                { from: "target", to: "restore" },
                { from: "restore", to: "stimulus" },
            ],
        },
        caption: "An endocrine gland releases a hormone into the blood, and the hormone acts on a target organ that carries the matching receptor. The response reverses the original change, which is negative feedback; insulin lowering blood glucose is the standard example.",
    },
    genetics: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "dna", label: "DNA", detail: "the double helix", kind: "start" },
                { id: "gene", label: "gene", detail: "instructions for a protein" },
                { id: "allele", label: "allele", detail: "one version of the gene" },
                { id: "gamete", label: "gamete carries one allele", detail: "meiosis halves the chromosome number" },
                { id: "offspring", label: "offspring has two alleles", kind: "end" },
            ],
            edges: [
                { from: "dna", to: "gene" },
                { from: "gene", to: "allele" },
                { from: "allele", to: "gamete" },
                { from: "gamete", to: "offspring" },
            ],
        },
        caption: "A gene is a section of DNA that codes for a protein, and an allele is one version of that gene. Meiosis puts one allele into each gamete, so fertilisation gives the offspring two alleles — one from each parent — and the combination decides the phenotype.",
    },
    evolution: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "variation", label: "variation in the population", detail: "mutations create new alleles", kind: "start" },
                { id: "pressure", label: "selection pressure", detail: "for example, an antibiotic" },
                { id: "survive", label: "some variants survive and reproduce more" },
                { id: "frequency", label: "allele frequency changes" },
                { id: "population", label: "the population changes over generations", kind: "end" },
            ],
            edges: [
                { from: "variation", to: "pressure" },
                { from: "pressure", to: "survive" },
                { from: "survive", to: "frequency" },
                { from: "frequency", to: "population" },
            ],
        },
        caption: "Evolution is a change in allele frequencies across generations: variation already exists, a selection pressure favours some variants, and those variants leave more offspring. The individual does not change during its life; the population changes because the successful alleles become more common.",
    },
    ecosystems: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "sun", label: "sunlight", kind: "start", row: 0 },
                { id: "producer", label: "producer", detail: "photosynthesis stores energy", row: 1 },
                { id: "consumer", label: "consumer", detail: "about 90% of the energy is lost at each transfer", row: 2 },
                { id: "decomposer", label: "decomposer", detail: "returns nutrients to the soil", row: 3 },
                { id: "nutrients", label: "nutrients available again", kind: "end", row: 4 },
            ],
            edges: [
                { from: "sun", to: "producer" },
                { from: "producer", to: "consumer" },
                { from: "consumer", to: "decomposer" },
                { from: "decomposer", to: "nutrients" },
                { from: "nutrients", to: "producer" },
            ],
        },
        caption: "Energy enters as sunlight and passes through producers and consumers, losing most of it as heat at each transfer; matter is different because decomposers return nutrients to the soil. The back edge is that nutrient cycle, which is why matter can be reused while energy must keep arriving.",
    },
    biodiversity: {
        spec: {
            kind: "hierarchy",
            root: "biodiversity",
            branches: [
                { label: "habitat variety", detail: "woodland, pond, hedgerow" },
                { label: "species variety", detail: "how many species live there" },
                { label: "genetic variety", detail: "differences within one species" },
            ],
            outcome: "a more resilient ecosystem",
        },
        caption: "Biodiversity has three levels, drawn as siblings under one idea rather than as steps in a sequence: habitat variety, species variety and genetic variety within each species. All three feed resilience, because a system with more routes to recover is less likely to collapse after a disease, drought or other shock.",
    },
    "immune-health": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "pathogen", label: "pathogen enters", kind: "start" },
                { id: "barrier", label: "skin, mucus and acid", detail: "the first line of defence" },
                { id: "phagocyte", label: "phagocyte engulfs it" },
                { id: "antibody", label: "lymphocyte makes antibodies", detail: "specific to one antigen" },
                { id: "memory", label: "memory cells remain", detail: "a faster response next time", kind: "end" },
            ],
            edges: [
                { from: "pathogen", to: "barrier" },
                { from: "barrier", to: "phagocyte" },
                { from: "phagocyte", to: "antibody" },
                { from: "antibody", to: "memory" },
            ],
        },
        caption: "Defence happens in layers: barriers block pathogens, phagocytes engulf those that get through, and lymphocytes make antibodies specific to the antigen. Memory cells remain after recovery or vaccination, so a second encounter is met faster and stronger.",
    },
    "order-ops": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "expression", label: "3 + 4 × 2²", kind: "start" },
                { id: "indices", label: "indices first", detail: "2² = 4" },
                { id: "multiply", label: "then multiply", detail: "4 × 4 = 16" },
                { id: "add", label: "then add", detail: "3 + 16 = 19", kind: "end" },
            ],
            edges: [
                { from: "expression", to: "indices" },
                { from: "indices", to: "multiply" },
                { from: "multiply", to: "add" },
            ],
        },
        caption: "BIDMAS is an order, not a list: the same expression gives 19 when the index is evaluated first, multiplied next and added last. Changing that order gives a different answer, which is why the sequence is drawn left to right down the page.",
    },
    "standard-form": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "form", label: "3.2 × 10⁴", kind: "start" },
                { id: "move", label: "move the point 4 places", detail: "the power of ten counts the places" },
                { id: "plain", label: "32,000", kind: "end" },
            ],
            edges: [{ from: "form", to: "move" }, { from: "move", to: "plain" }],
        },
        caption: "Standard form separates a number into a value between 1 and 10 and a power of ten. The exponent is the number of places the decimal point moves: four positive places turn 3.2 into 32,000, and four negative places would turn it into 0.00032.",
    },
    inequalities: {
        spec: {
            kind: "axes",
            xMin: 0, xMax: 6, yMin: 0, yMax: 1,
            points: [{ at: [2, 0.5], label: "2", open: true }],
            lines: [{ from: [2, 0.5], to: [6, 0.5], arrow: true, label: "x > 2" }],
            xLabel: "x",
        },
        caption: "An inequality is a set of positions, not one number: x > 2 includes every point to the right of 2, shown by the arrow, while the open circle marks that 2 itself is not included. The direction of the arrow is the direction of the inequality.",
    },
    "trig-identity": {
        spec: {
            kind: "axes",
            xMin: 0, xMax: 1.1, yMin: 0, yMax: 0.9,
            lines: [
                { from: [0, 0], to: [0.8, 0], label: "cos θ", labelAt: "middle" },
                { from: [0.8, 0], to: [0.8, 0.6], label: "sin θ", labelAt: "middle" },
                { from: [0.8, 0.6], to: [0, 0], label: "1", labelAt: "middle" },
            ],
            points: [{ at: [0.04, 0.04], label: "θ" }],
        },
        caption: "A right triangle with hypotenuse 1 puts cos θ and sin θ on its two legs. Pythagoras then gives cos²θ + sin²θ = 1 directly: the identity is the triangle's side relationship, not a formula to memorise separately from the diagram.",
    },
    "circle-theorems": {
        spec: {
            kind: "circle",
            points: [
                { angle: 0, label: "A" }, { angle: 90, label: "B" },
                { angle: 180, label: "C" },
            ],
            chords: [[0, 1], [1, 2], [0, 2]],
            radii: [0, 1],
            angles: [
                { at: "center", from: 0, to: 1, label: "2θ", radius: 34 },
                { at: 2, from: 0, to: 1, label: "θ", radius: 27 },
            ],
            centerLabel: "O",
        },
        caption: "The central angle at O is cut off by radii O-A and O-B; the angle at C is cut off by chords C-A and C-B on the same arc. The marked central angle is 2θ and the circumference angle is θ, so the central angle is twice it; the semicircle case is where the circumference angle is 90°.",
    },
    "circle-geometry-adv": {
        spec: {
            kind: "circle",
            points: [
                { angle: 20, label: "A" }, { angle: 110, label: "B" },
                { angle: 200, label: "C" }, { angle: 290, label: "D" },
            ],
            chords: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]],
            centerLabel: "O",
        },
        caption: "A cyclic quadrilateral has all four vertices on the circle. Drawing both diagonals shows the structure the proof uses: opposite angles add to 180°, and the diagonals split the quadrilateral into triangles whose angles can be compared.",
    },
    "angles-lines": {
        spec: {
            kind: "axes",
            xMin: 0, xMax: 5, yMin: 0, yMax: 5,
            lines: [
                { from: [0, 2], to: [5, 2], label: "parallel" },
                { from: [0, 4], to: [5, 4] },
                { from: [0.5, 0.5], to: [4.5, 4.5], label: "transversal" },
            ],
            points: [{ at: [2, 2], label: "45°" }, { at: [4, 4], label: "45°" }],
        },
        caption: "A transversal cutting two parallel lines makes equal corresponding angles. The two labelled 45° angles are in the same relative position at each crossing, so the lines stay parallel; alternate and co-interior angles follow from the same picture.",
    },
    volume: {
        spec: {
            kind: "axes",
            xMin: 0, xMax: 6, yMin: 0, yMax: 5,
            lines: [
                { from: [0, 0], to: [4, 0], label: "4 cm" },
                { from: [4, 0], to: [4, 3], label: "3 cm" },
                { from: [4, 3], to: [0, 3] },
                { from: [0, 3], to: [0, 0] },
                { from: [1, 1], to: [5, 1], label: "2 cm" },
                { from: [5, 1], to: [5, 4] },
                { from: [5, 4], to: [1, 4] },
                { from: [1, 4], to: [1, 1] },
                { from: [0, 0], to: [1, 1] }, { from: [4, 0], to: [5, 1] },
                { from: [4, 3], to: [5, 4] }, { from: [0, 3], to: [1, 4] },
            ],
        },
        caption: "A cuboid's volume is the number of unit cubes it holds: length × width × height. The drawing labels the three independent edges, so 4 cm by 2 cm by 3 cm gives 24 cm³ rather than an area of one face.",
    },
    transformations: {
        spec: {
            kind: "axes",
            xMin: 0, xMax: 6, yMin: 0, yMax: 5,
            lines: [
                { from: [0, 0], to: [2, 0] }, { from: [2, 0], to: [0, 2] }, { from: [0, 2], to: [0, 0] },
                { from: [2, 1], to: [4, 1] }, { from: [4, 1], to: [2, 3] }, { from: [2, 3], to: [2, 1] },
                { from: [1, 0.5], to: [3, 1.5], arrow: true, label: "translation" },
            ],
            points: [{ at: [0, 0], label: "A" }, { at: [2, 1], label: "A′" }],
        },
        caption: "A translation moves every vertex by the same vector, so the image is congruent to the original and keeps its orientation. The arrow shows that displacement; a reflection, rotation or enlargement would change the image's orientation or size instead.",
    },
    vectors: {
        spec: {
            kind: "axes",
            xMin: 0, xMax: 5, yMin: 0, yMax: 5,
            lines: [
                { from: [1, 1], to: [4, 2], arrow: true, label: "a" },
                { from: [1, 1], to: [2, 4], arrow: true, label: "b" },
                { from: [1, 1], to: [5, 5], arrow: true, label: "a + b" },
                { from: [4, 2], to: [5, 5], dashed: true },
                { from: [2, 4], to: [5, 5], dashed: true },
            ],
        },
        caption: "A vector carries a length and a direction. Laying a and b head to tail gives a + b, and the dashed sides complete the parallelogram: the same sum is reached by adding either order, because vector addition commutes.",
    },
    averages: {
        spec: {
            kind: "distribution",
            bins: [
                { label: "4", count: 1 }, { label: "5", count: 2 },
                { label: "6", count: 3 }, { label: "7", count: 1 },
            ],
            markers: [
                { at: 1.85, label: "mean 5.6", tone: "muted" },
                { at: 2, label: "median 6", tone: "accent" },
            ],
            xLabel: "value", yLabel: "frequency",
        },
        caption: "The mean balances all seven values, while the median is the middle one after ordering and the mode is the most frequent. Here the mean is 5.6 but the median and mode are both 6, so no single average tells the whole story.",
    },
    "data-charts": {
        spec: {
            kind: "distribution",
            bins: [
                { label: "0–4", count: 2 }, { label: "5–9", count: 5 },
                { label: "10–14", count: 9 }, { label: "15–19", count: 4 },
                { label: "20–24", count: 1 },
            ],
            xLabel: "value", yLabel: "frequency",
        },
        caption: "A bar chart makes the shape of a frequency distribution visible: the tallest bar is the modal interval, and the long right tail is what a single average would hide. Choosing a display is choosing which comparison the reader can make.",
    },
    binomial: {
        spec: {
            kind: "rectangle",
            widthParts: [{ units: 1, label: "a" }, { units: 1, label: "b" }],
            heightParts: [{ units: 1, label: "a" }, { units: 1, label: "b" }],
            emphasis: ["ab"],
        },
        caption: "Squaring (a + b) is the area of a square with sides a + b. The four pieces are a², ab, ab and b², so the two ab terms are why the expansion is a² + 2ab + b² and not a² + b².",
    },
    "trig-rule": {
        spec: {
            kind: "axes",
            xMin: 0, xMax: 5, yMin: 0, yMax: 4,
            lines: [
                { from: [0, 0], to: [4, 0], label: "c", labelAt: "middle" },
                { from: [4, 0], to: [1, 3], label: "a", labelAt: "middle" },
                { from: [1, 3], to: [0, 0], label: "b", labelAt: "middle" },
            ],
            points: [{ at: [0, 0], label: "A" }, { at: [4, 0], label: "B" }, { at: [1, 3], label: "C" }],
        },
        caption: "The sine rule relates each side to the angle opposite it: a/sin A = b/sin B = c/sin C. The triangle need not be right-angled, which is why the labels name angles and opposite sides rather than a hypotenuse.",
    },
    "mixture-problems": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "a", label: "solution A", detail: "2 L acid + 8 L water", kind: "start" },
                { id: "b", label: "solution B", detail: "3 L acid + 7 L water" },
                { id: "total", label: "mix them", detail: "5 L acid in 20 L" },
                { id: "answer", label: "25% acid", kind: "end" },
            ],
            edges: [{ from: "a", to: "b" }, { from: "b", to: "total" }, { from: "total", to: "answer" }],
        },
        caption: "A mixture problem adds the parts, not the percentages: 2 L of acid plus 3 L gives 5 L of acid in 20 L of solution. Dividing 5 by 20 gives 25%, and the picture keeps the acid and water amounts visible so the percentages cannot simply be averaged.",
    },
    "calculus-int": {
        spec: {
            kind: "axes",
            xMin: 0, xMax: 4, yMin: 0, yMax: 5,
            curve: { a: -0.25, b: 2, c: 0 },
            shadeUnderCurve: true,
            xLabel: "x", yLabel: "y",
        },
        caption: "The shaded region is the area under y = 2x − 0.25x². A definite integral is that area, built by adding thinner and thinner rectangles; the curve is drawn so the learner can see the region the symbol represents, not just evaluate it.",
    },
    proof: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "claim", label: "take consecutive integers", detail: "n and n + 1", kind: "start" },
                { id: "sum", label: "add them", detail: "2n + 1" },
                { id: "form", label: "this is odd", detail: "2n is even, so 2n + 1 is odd" },
                { id: "done", label: "the claim holds", kind: "end" },
            ],
            edges: [{ from: "claim", to: "sum" }, { from: "sum", to: "form" }, { from: "form", to: "done" }],
        },
        caption: "A proof is a chain in which each step follows from the one before, not a worked example. Representing the integers as n and n + 1 lets the algebra show that their sum is always 2n + 1, and the final line is the claim the chain has earned.",
    },
    "matrices-intro": {
        spec: {
            kind: "rectangle",
            widthParts: [{ units: 1, label: "column 1" }, { units: 1, label: "column 2" }],
            heightParts: [{ units: 1, label: "row 1" }, { units: 1, label: "row 2" }],
            cellLabels: ["a", "b", "c", "d"],
        },
        caption: "A matrix is a rectangular array, and its shape is the number of rows by the number of columns. A 2 × 2 matrix has two rows and two columns; the entry's position, not just its value, is part of what the matrix means.",
    },
    "financial-maths": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "start", label: "£1,000 invested", kind: "start" },
                { id: "one", label: "after year 1", detail: "× 1.05 = £1,050" },
                { id: "two", label: "after year 2", detail: "× 1.05 = £1,102.50" },
                { id: "end", label: "interest earns interest", kind: "end" },
            ],
            edges: [{ from: "start", to: "one" }, { from: "one", to: "two" }, { from: "two", to: "end" }],
        },
        caption: "Compound interest multiplies the whole balance each year, so the second year's interest is earned on the first year's interest too. £1,000 at 5% becomes £1,050 and then £1,102.50, which is more than adding £50 twice.",
    },
    bounds: {
        spec: {
            kind: "axes",
            xMin: 4, xMax: 6, yMin: 0, yMax: 1,
            points: [
                { at: [4.5, 0.5], label: "4.5" },
                { at: [5, 0.5], label: "5" },
                { at: [5.5, 0.5], label: "5.5", open: true },
            ],
            lines: [{ from: [4.5, 0.5], to: [5.5, 0.5] }],
            xLabel: "value",
        },
        caption: "A measurement rounded to 5 has a range, not a single true value. The lower bound 4.5 is included, because it rounds up to 5; the upper bound 5.5 is excluded, because it rounds up to 6. The filled and open endpoints show that difference.",
    },
    "loci-constructions": {
        spec: {
            kind: "circle",
            points: [{ angle: 25, label: "P" }],
            radii: [0],
            centerLabel: "fixed point",
            radiusLabel: "r",
        },
        caption: "A locus is every point that satisfies a condition. The circle is the locus of points a fixed distance r from a fixed point; the radius drawn from the centre shows that every point on the rim is the same distance away.",
    },
    bearings: {
        spec: {
            kind: "axes",
            xMin: 0, xMax: 5, yMin: 0, yMax: 5,
            lines: [
                { from: [1, 1], to: [1, 2.3], arrow: true, label: "N" },
                { from: [1, 1], to: [4, 4], arrow: true, label: "bearing 045°" },
                { from: [1, 1], to: [4, 1], dashed: true, label: "east" },
            ],
            points: [{ at: [1, 1], label: "start" }],
        },
        caption: "A bearing is measured clockwise from north, so it names a direction with one number. The dashed east line makes the angle visible: 045° is halfway between north and east, and a bearing is always written with three figures.",
    },
    "algebraic-fractions": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "factor", label: "factorise top and bottom", detail: "look for a common factor", kind: "start" },
                { id: "cancel", label: "cancel the common factor", detail: "the same factor on both sides" },
                { id: "simple", label: "simplified fraction", kind: "end" },
            ],
            edges: [{ from: "factor", to: "cancel" }, { from: "cancel", to: "simple" }],
        },
        caption: "An algebraic fraction simplifies by the same rule as a numerical one: factorise the numerator and denominator, then cancel a factor common to both. Cancelling a term that is added rather than multiplied is the mistake the factorise-first step prevents.",
    },
    iteration: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "start", label: "start with x₀", detail: "choose a first guess", kind: "start" },
                { id: "formula", label: "substitute into xₙ₊₁", detail: "the formula gives the next value" },
                { id: "repeat", label: "repeat the step", detail: "values approach a limit" },
                { id: "end", label: "the limit is the solution", kind: "end" },
            ],
            edges: [{ from: "start", to: "formula" }, { from: "formula", to: "repeat" }, { from: "repeat", to: "end" }],
        },
        caption: "Iteration turns an equation into a rule for producing the next approximation from the current one. Each pass substitutes the last value, and a converging sequence closes in on the solution rather than jumping to it in one step.",
    },
    "number-bases": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "denary", label: "denary 13", kind: "start" },
                { id: "divide", label: "divide by the base", detail: "13 ÷ 2 = 6 remainder 1" },
                { id: "repeat", label: "repeat with the quotient", detail: "6 ÷ 2 = 3 r 0, 3 ÷ 2 = 1 r 1, 1 ÷ 2 = 0 r 1" },
                { id: "read", label: "read the remainders up", detail: "1 1 0 1", kind: "end" },
            ],
            edges: [{ from: "denary", to: "divide" }, { from: "divide", to: "repeat" }, { from: "repeat", to: "read" }],
        },
        caption: "A base is the size of the group that moves to the next column. Converting 13 to base two records the remainder at each division and reads those remainders upward, giving 1101; the same method works for any base.",
    },
    "logic-maths": {
        spec: {
            kind: "rectangle",
            widthParts: [{ units: 1, label: "P true" }, { units: 1, label: "P false" }],
            heightParts: [{ units: 1, label: "Q true" }, { units: 1, label: "Q false" }],
            // P → Q is false only when P is true and Q is false. Row-major,
            // Q=true comes first, so the single F is the third cell.
            cellLabels: ["T", "T", "F", "T"],
        },
        caption: "A truth table handles every combination of two statements. P → Q is false only when P is true and Q is false; the other three rows are true, which is why the table has one F and three T rather than a simple balance.",
    },
    "forces-basics": {
        spec: {
            kind: "axes",
            xMin: 0, xMax: 4, yMin: 0, yMax: 4,
            lines: [
                { from: [1, 2], to: [3.2, 2], arrow: true, label: "applied force" },
                { from: [1, 2], to: [1, 0.6], arrow: true, label: "weight" },
                { from: [1, 2], to: [1, 3.4], arrow: true, label: "normal force" },
            ],
            points: [{ at: [1, 2], label: "box" }],
        },
        caption: "Forces are arrows: each has a size and a direction, and the arrows add as vectors. The box's weight acts downward while the normal force acts upward; the applied force is horizontal, so the resultant is not simply the sum of all three lengths.",
    },
    "energy-conservation": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "top", label: "gravitational store", detail: "highest point, most potential energy", kind: "start" },
                { id: "fall", label: "kinetic store grows", detail: "height falls, speed rises" },
                { id: "bottom", label: "thermal and sound", detail: "some energy is dissipated" },
                { id: "total", label: "total stays the same", kind: "end" },
            ],
            edges: [{ from: "top", to: "fall" }, { from: "fall", to: "bottom" }, { from: "bottom", to: "total" }],
        },
        caption: "Energy is transferred between stores, not used up: gravitational potential energy becomes kinetic as an object falls, and some becomes thermal and sound on impact. The total before and after is the same, which is what conservation means.",
    },
    "waves-basics": {
        spec: {
            kind: "wave", cycles: 2, amplitude: 48, xLabel: "distance", yLabel: "displacement",
            spans: [{ from: 0.125, to: 0.625, label: "one wavelength" }],
        },
        caption: "A wave is a repeating disturbance: the wavelength is the distance between matching points, the amplitude is the height from the middle, and the frequency is how many cycles pass each second. The drawing makes the first two measurable.",
    },
    "light-optics": {
        spec: {
            kind: "axes",
            xMin: 0, xMax: 6, yMin: 0, yMax: 5,
            lines: [
                { from: [0.8, 2], to: [5.8, 2], label: "boundary", labelAt: "start" },
                { from: [3, 0], to: [3, 5], dashed: true, label: "normal" },
                { from: [0.5, 4.5], to: [3, 2], arrow: true, label: "incident ray", labelAt: "middle" },
                { from: [3, 2], to: [4.1, 0.1], arrow: true, label: "refracted ray", labelAt: "middle" },
            ],
        },
        caption: "Light crossing a boundary changes speed and bends. The normal is the reference line: the angle of incidence and the angle of refraction are measured from it, and the ray bends toward the normal when it slows down. The boundary is the horizontal line where the ray changes direction.",
    },
    "sound-acoustics": {
        spec: {
            kind: "wave", cycles: 3, amplitude: 42, xLabel: "distance", yLabel: "pressure",
            markers: [{ at: 0.083, label: "compression" }, { at: 0.25, label: "rarefaction" }],
        },
        caption: "Sound is a pressure wave: particles crowd together at a compression and spread apart at a rarefaction. The wave carries energy through the medium without carrying the particles along with it, which is why the pattern moves but the air does not.",
    },
    magnetism: {
        spec: {
            kind: "axes",
            xMin: 0, xMax: 5, yMin: 0, yMax: 5,
            lines: [
                { from: [1, 3.5], to: [4, 1.5], arrow: true, label: "field line" },
                { from: [1, 1.5], to: [4, 3.5], arrow: true },
                { from: [1, 2.5], to: [4, 2.5], arrow: true },
            ],
            points: [{ at: [0.7, 2.5], label: "N" }, { at: [4.3, 2.5], label: "S" }],
        },
        caption: "Magnetic field lines run from north to south outside a magnet; the arrows show that direction. A wire carrying current or a moving charge experiences a force because it sits in that field, not because the poles touch it.",
    },
    "em-induction": {
        spec: {
            kind: "flow",
            nodes: [
                { id: "move", label: "move a magnet near a coil", kind: "start" },
                { id: "flux", label: "the flux through the coil changes", detail: "more or fewer field lines cross it" },
                { id: "current", label: "a current is induced", detail: "the galvanometer deflects" },
                { id: "stop", label: "stop moving, current stops", kind: "end" },
            ],
            edges: [{ from: "move", to: "flux" }, { from: "flux", to: "current" }, { from: "current", to: "stop" }],
        },
        caption: "Electromagnetic induction needs a CHANGE in flux, not a steady field. Moving the magnet changes how many field lines pass through the coil, which drives a current; holding it still leaves the flux constant and the current falls to zero.",
    },
    astrophysics: {
        spec: {
            kind: "flow",
            nodes: [
                { id: "nebula", label: "nebula", detail: "gas and dust collapse", kind: "start" },
                { id: "main", label: "main-sequence star", detail: "hydrogen fusion balances gravity" },
                { id: "giant", label: "red giant", detail: "the core runs out of hydrogen" },
                { id: "dwarf", label: "white dwarf", detail: "a Sun-like star's remnant", kind: "end" },
            ],
            edges: [{ from: "nebula", to: "main" }, { from: "main", to: "giant" }, { from: "giant", to: "dwarf" }],
        },
        caption: "A star's life is a balance between gravity pulling inward and fusion pushing outward. A Sun-like star moves from nebula to main sequence to red giant and finally to a white dwarf; a much heavier star ends differently, which is why mass decides the path.",
    },
    "gravity-fields": {
        spec: {
            kind: "axes",
            xMin: -5, xMax: 5, yMin: -5, yMax: 5,
            lines: [
                { from: [-4, 4], to: [-0.8, 0.8], arrow: true, label: "field line" },
                { from: [4, 4], to: [0.8, 0.8], arrow: true },
                { from: [-4, -4], to: [-0.8, -0.8], arrow: true },
                { from: [4, -4], to: [0.8, -0.8], arrow: true },
            ],
            points: [{ at: [0, 0], label: "mass" }],
        },
        caption: "A gravitational field points toward the mass that creates it. The field lines converge on the mass and get farther apart with distance; the force follows the field, so two masses attract along the line joining them.",
    },
};
// NO CHEMISTRY VIDEO CARD IS EMITTED YET.
// Every previous chemistry card pointed at a BBC or Khan page that opened
// behind a consent choice; several ran four to six minutes, and one was a
// mixtures video on a compounds-and-mixtures lesson. A replacement must be a
// short, exact-concept, consent-free source before this map gets an entry.
function words(text) {
    return text.split(/\s+/).filter((w) => /[A-Za-z]/.test(w)).length;
}
/** Split a paragraph into sentence-sized pieces, then merge until each piece has
 *  enough words to stand as an idea paragraph. The last short piece is folded
 *  into the previous one rather than left as a fragment. */
function packSentences(text, minimum = 20) {
    // SPLIT ONLY WHERE A TERMINATOR IS FOLLOWED BY SPACE AND A NEW SENTENCE.
    // The previous pattern treated every full stop as a terminator, including
    // the point in `3.25`: the paragraph became `3.` + `25.`, and a beginner read
    // "the decimal 3. 25" in a division lesson. A decimal point is not the end of
    // a sentence.
    const sentences = text.split(/(?<=[.!?])\s+(?=[A-Z0-9“‘"'(])/).map((s) => s.trim()).filter(Boolean);
    const out = [];
    let current = "";
    for (const sentence of sentences) {
        current = current ? `${current} ${sentence}` : sentence;
        if (words(current) >= minimum) {
            out.push(current);
            current = "";
        }
    }
    if (current) {
        if (out.length)
            out[out.length - 1] = `${out[out.length - 1]} ${current}`;
        else
            out.push(current);
    }
    return out;
}
function ensureIdea(text) {
    if (words(text) >= 20)
        return text;
    return `${text} Say what each quantity in this sentence means before you move on.`;
}
function nextConcepts(conceptId) {
    return genome_1.CONCEPTS.filter((c) => c.prereqs.includes(conceptId)).map((c) => c.title);
}
function pathParagraph(conceptId) {
    const next = nextConcepts(conceptId);
    if (!next.length) {
        return "This is a foundation for later ideas in the subject. Keep the definition and the check beside you whenever a problem uses it.";
    }
    const named = next.slice(0, 3).join(", ");
    return `This idea is the step before ${named}. Keep its definition and its check beside you when those topics use it.`;
}
function usedFor(conceptId) {
    const next = nextConcepts(conceptId);
    if (!next.length) {
        return `This is a foundation for later ${genome_1.CONCEPTS_BY_ID[conceptId]?.subject ?? "subject"} ideas; explain it whenever a problem uses it.`;
    }
    return `This is used next in ${next.slice(0, 3).join(", ")}${next.length > 3 ? ` and ${next.length - 3} more` : ""}. Keep its definition and its check beside you when those topics use it.`;
}
function buildPlan(conceptId) {
    const c = genome_1.CONCEPTS_BY_ID[conceptId];
    const lens = LENSES[conceptId];
    if (!c || !lens)
        return null;
    const core = packSentences(c.lesson);
    const first = ensureIdea(core[0] ?? c.lesson);
    const second = ensureIdea(core.slice(1).join(" ") || pathParagraph(conceptId));
    const idea = [first, second, ensureIdea(lens.move), ensureIdea(lens.check)];
    const named = (c.misconceptions ?? [])
        .map((id) => misconceptions_1.MISCONCEPTIONS_BY_ID[id])
        .filter((m) => Boolean(m))
        .map((m) => ({ move: m.pattern, why: m.coaching }));
    const subjectTraps = SUBJECT_TRAPS[c.subject] ?? SUBJECT_TRAPS.maths;
    const traps = [
        { move: lens.trap[0], why: lens.trap[1] },
        ...named,
        ...subjectTraps,
    ].slice(0, 3);
    const figure = exports.LESSON_FIGURES[conceptId];
    return {
        conceptId,
        // THE OBJECTIVE COMPLETES "By the end you can", THE EYEBROW THE PAGE PRINTS
        // ABOVE IT. The previous template pasted a lower-cased title into
        // "… in a problem, and explain why it works:", which rendered "By the end
        // you can addition in a problem…" — a sentence with no verb — and
        // "what is code? in a problem…" for the one question-shaped title. The
        // title is QUOTED rather than lower-cased, because that is the only form
        // that stays grammatical for every title in the genome, and the two things
        // the learner will do are stated as verbs.
        objective: `Explain the idea "${c.title}", then use it in a problem and say why the method works.`,
        intuition: lens.intuition,
        idea,
        traps,
        usedFor: usedFor(conceptId),
        review: "unreviewed",
        provenance: "supplemental",
        ...(figure ? { figure } : {}),
    };
}
/** Every concept that has a supplemental lens. Exported for the coverage gate:
 *  a concept added to the genome without one must be a visible gap. */
function supplementalConceptIds() {
    return Object.keys(LENSES);
}
exports.SUPPLEMENTAL_LESSON_PLANS = Object.fromEntries(supplementalConceptIds()
    .map((id) => [id, buildPlan(id)])
    .filter((entry) => entry[1] !== null));
/** The builder is also exported for a coverage test that asks for one concept. */
function supplementalPlanFor(conceptId) {
    return exports.SUPPLEMENTAL_LESSON_PLANS[conceptId] ?? null;
}
/** Names that have a lens but no genome row, or the reverse. A typo in a lens
 *  key is silent otherwise: it would simply never render. */
function supplementalProblems() {
    const problems = [];
    for (const id of Object.keys(LENSES)) {
        if (!genome_1.CONCEPTS_BY_ID[id])
            problems.push(`lens without concept: ${id}`);
    }
    for (const c of genome_1.CONCEPTS) {
        if (!LENSES[c.id] && !["decimals", "fractions", "fraction-ops", "percentages", "negatives", "order-ops", "algebra-expressions", "coordinates", "algebra-expand", "straight-lines", "completing-square", "quadratics", "surds", "indices-intro", "linear-equations", "cells", "photosynthesis", "equations-stoich", "electricity-circuits"].includes(c.id)) {
            problems.push(`concept without lens: ${c.id}`);
        }
    }
    return problems;
}
/** A compact path used by the lesson coverage test: the direct prerequisites and
 *  the direct dependants, both of which must themselves have lessons. */
function conceptPath(conceptId) {
    const c = genome_1.CONCEPTS_BY_ID[conceptId];
    if (!c)
        return { before: [], after: [] };
    return {
        before: [...c.prereqs],
        after: genome_1.CONCEPTS.filter((x) => x.prereqs.includes(conceptId)).map((x) => x.id),
    };
}
exports.PATH_ORDINALS = ORDINALS;
