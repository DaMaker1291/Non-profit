import { defineGapLesson } from "./_gap-lesson";

// MATHS GAP BATCH 7 — circle theorems, place value in other bases, and propositional logic.

export const MATHS_CIRCLE_GEOMETRY_ADV = defineGapLesson({
  conceptId: "circle-geometry-adv",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, geometry: advanced circle theorems and intersecting chords",
    level: "Key Stage 4, Higher",
    note:
      "Scope cites the published GCSE mathematics subject content for circle theorems. The diagrams are described in words and the examples are original.",
  },
  objectives: [
    {
      statement:
        "Use the intersecting-chords theorem to find an unknown length when two chords cross inside a circle.",
      evidence:
        "For chords crossing at P with PA = 4, PB = 6 and PC = 3, the learner uses PA × PB = PC × PD to find PD = 8.",
    },
    {
      statement:
        "Use the tangent-secant theorem to relate a tangent length to a secant through an external point.",
      evidence:
        "For a tangent of length t and a secant with external part 4 and total length 9, the learner solves t² = 4 × 9 and finds t = 6.",
    },
    {
      statement:
        "Apply the alternate segment theorem and the equal-tangent property in a multi-step angle problem.",
      evidence:
        "The learner identifies the angle between a tangent and a chord as equal to the angle in the alternate segment and chains it with an isosceles triangle.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["circle-theorems"],
    check: [
      {
        id: "d1",
        question: "What is the angle in a semicircle?",
        answer:
          "A right angle, because the angle subtended by a diameter at the circumference is 90°.",
        targets: ["circle-theorems"],
      },
      {
        id: "d2",
        question: "What is true of the two tangents drawn from an external point to a circle?",
        answer:
          "They are equal in length and make equal angles with the line joining the external point to the centre.",
        targets: ["circle-theorems"],
      },
    ],
  },
  introduction: {
    hook:
      "Two chords cross inside a circle. Multiply the two parts of one chord. Do the same for the other. The two products match, even when the chords differ in length. They may also cross at an odd angle. Move the crossing point and each part changes. The product stays the same. That fixed product is one circle theorem among a small set. Each one turns a tangle of lines into an equation you can solve.",
    why:
      "People often learn the advanced circle theorems as separate facts. Then they cannot tell which one a diagram needs. The shared idea is similarity. Triangles made by chords and tangents share angles, so their sides are in proportion. The product rules are those ratios written without fractions. This lesson states each theorem and shows the product or angle it gives. Then it chains the steps in one problem.",
  },
  explanation: [
    {
      heading: "Two chords that cross inside the circle",
      paragraphs: [
        "Two chords AB and CD cross at P inside the circle. Join the four endpoints to make two triangles. Those triangles share two angles, so they are similar. Their sides are in proportion. Cross-multiplying that proportion gives PA × PB = PC × PD. The rule works for any two chords. It still works when the chords are not perpendicular. It works with a diameter as well. Measure each part from the crossing point P. The whole chord is 10 cm. One part is 4 cm, so the other part is 6 cm. The usual arithmetic error is mixing a whole chord with a part. Label both parts at P before you substitute. Then the product on each chord is safe.",
      ],
    },
    {
      heading: "A tangent and a secant from the same point",
      paragraphs: [
        "A tangent from P touches the circle at one point, T. A secant from P cuts the circle at A and B, with A nearer P. Then PT² = PA × PB. Here PA is the outside part and PB is the whole secant. The square appears because the tangent counts twice in the similarity. The product uses the whole secant, not only the piece outside the circle. The outside part is 4 cm and the whole secant is 9 cm. The product is 36. The tangent is 6 cm, because 6 × 6 = 36. Using 4 × 5 would multiply the outside part by the inner chord only. That gives 20, and the square root is not a whole number.",
      ],
    },
    {
      heading: "The angle at the centre is twice the angle at the edge",
      paragraphs: [
        "Two points A and B on a circle subtend an angle at the centre. They subtend another angle at a point on the rest of the circle. The centre angle is twice the edge angle. Both angles stand on the same arc AB. If the centre angle is 80°, the edge angle is 40°. The rule holds for every point on that arc.",
        "A special case is the angle in a semicircle. The centre angle is then 180°, so the edge angle is 90°. That is the reason. A triangle with a diameter as its longest side has a right angle.",
      ],
    },
    {
      heading: "A cyclic quadrilateral has opposite angles that add to 180°",
      paragraphs: [
        "Every corner of a cyclic quadrilateral sits on one circle. Each pair of opposite angles adds to 180°. If one angle is 95°, the angle opposite it is 85°. The rule finds an angle from one fact. Check the pairing first. Opposite means across the shape, not next to it. The reason uses the centre angle. Each opposite angle is half of its own arc. The two arcs together make the whole circle, so the two halves add to 180°.",
      ],
    },
    {
      heading: "The alternate segment, equal tangents and a chain of reasons",
      paragraphs: [
        "A tangent and a chord meet at the point of contact. The angle between them equals the angle in the alternate segment. That segment lies on the other side of the chord. The rule turns a tangent angle into a circle angle. Two tangents from one external point are equal in length, so their triangle is isosceles. A longer problem chains these steps. Move an angle with the alternate segment rule. Mark the isosceles triangle made by the equal tangents. Then use the angle sum of the triangle. Write the name of the theorem beside each step. A correct number with no reason is not a full answer. A named reason also makes a wrong turn easy to spot.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "A, B, C and D are points on the circle (no unit); P is the intersection point (no unit). The theorem says the two products of chord parts are equal: PA × PB = PC × PD.",
      notation: "PA × PB = PC × PD",
      caption:
        "Chords AB and CD cross at P. With PA = 4, PB = 6 and PC = 3, the first product is 4 × 6 = 24. So PD = 24 ÷ 3 = 8. The second product is 3 × 8 = 24, so both chords agree.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "P is the outside point (no unit); T is the tangent point (no unit); A and B are secant points (no unit). The rule says PT² = PA × PB: squared means times itself; tangent squared equals outside times whole.",
      notation: "PT² = PA × PB",
      caption:
        "A tangent PT and a secant from P. The outside part PA is 4 and the whole secant PB is 9, so PT² = 4 × 9 = 36. The tangent is 6, because 6² = 36.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "The diagram shows an angle between a tangent and a chord. The angle between the tangent and chord equals the angle in the alternate segment, the part of the circle on the other side of that chord.",
      notation: "angle between tangent and chord = angle in the alternate segment",
      caption:
        "The tangent meets a chord at the point of contact. The angle between them equals the angle in the alternate segment. That angle stands on the same chord. This rule gives an angle, not a length.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Chords AB and CD intersect at P inside a circle. PA = 4 cm, PB = 6 cm and PC = 3 cm. Find PD.",
      steps: [
        {
          move: "Use the intersecting-chords theorem: PA × PB = PC × PD.",
          why:
            "The chords cross inside the circle. That is the condition the theorem needs.",
        },
        {
          move: "Substitute the parts: 4 × 6 = 3 × PD. So 24 = 3 × PD.",
          why:
            "Both parts of the first chord are known. The second chord has one known part.",
        },
        {
          move: "Divide both sides by 3: PD = 8 cm.",
          why:
            "A length must be positive. PD is also longer than PC, and the product still holds.",
        },
      ],
      answer: "PD = 8 cm.",
    },
    {
      id: "w2",
      prompt:
        "From an external point P, a tangent PT touches a circle and a secant meets the circle at A and B. PA = 4 cm and AB = 5 cm. Find PT.",
      steps: [
        {
          move: "Find the whole secant: PB = PA + AB = 4 + 5 = 9 cm.",
          why:
            "The theorem uses the whole secant from P. The outside part alone is not enough.",
        },
        {
          move: "Apply the theorem: PT² = PA × PB = 4 × 9 = 36.",
          why:
            "The tangent squared equals the outside part times the whole secant.",
        },
        {
          move: "Take the positive square root: PT = 6 cm.",
          why:
            "A length is positive, so only the positive root makes sense here.",
        },
      ],
      answer: "PT = 6 cm.",
    },
    {
      id: "w3",
      prompt:
        "Two tangents PA and PB are drawn from an external point P to a circle. Angle APB = 40°. Find angle PAB and the angle between tangent PA and chord AB.",
      steps: [
        {
          move: "PA and PB are equal tangents, so triangle APB is isosceles and PA = PB.",
          why:
            "Two tangents from one external point are equal. The angles opposite them are then equal too.",
        },
        {
          move: "The base angles are (180° − 40°) ÷ 2 = 70°. So angle PAB = 70°.",
          why:
            "A triangle's angles add to 180°. The two base angles match because the triangle is isosceles.",
        },
        {
          move: "The angle between tangent PA and chord AB is 70°. The alternate segment angle is also 70°.",
          why:
            "The tangent-chord angle equals the angle in the alternate segment. The isosceles step gave the angle the rule moves.",
        },
      ],
      answer: "Angle PAB = 70° and the angle in the alternate segment is 70°.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "The intersecting-chords rule is PA + PB = PC + PD.",
      whyItFails:
        "The rule comes from similar triangles, and their sides are in proportion. It is a product, not a sum. A sum rule fails as soon as the crossing moves. The parts shift in opposite ways. The product stays fixed, and the sum does not.",
      correction:
        "Multiply the two parts of each chord. Test it on two diameters crossing at the centre. All four parts are radii, so the products match.",
      contrast: {
        wrong: "4 + 6 = 3 + PD, so PD = 7",
        right: "4 × 6 = 3 × PD, so PD = 8",
      },
    },
    {
      id: "m2",
      belief: "The secant length in the tangent-secant theorem is only the part outside the circle.",
      whyItFails:
        "The theorem uses the whole secant, from P to the far point. Using only the outside part pairs the tangent with a shorter segment. The answer then comes out too small. The similar-triangle ratio includes the chord inside the circle.",
      correction:
        "Add the outside part and the inner chord first. Then multiply. Name P, A and B so the whole length is clear.",
      contrast: {
        wrong: "PT² = 4 × 5",
        right: "PT² = 4 × 9",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Two chords cross at P. One has parts 5 cm and 8 cm; the other has parts 4 cm and x. Find x.",
      hint: "Set the two products equal. Then divide by the known part.",
      answer: "5 × 8 = 4x, so x = 10 cm.",
      feedback: {
        correct: "You multiplied the parts and divided by the known one. 5 × 8 = 40, so x = 10 cm.",
        incorrect:
          "The product is 5 × 8 = 40, so x = 40 ÷ 4 = 10 cm. The rule multiplies; it does not add.",
      },
    },
    {
      id: "p2",
      prompt:
        "A tangent of length 8 cm is drawn from P, and a secant from P has external part 4 cm. Find the whole secant.",
      hint: "Square the tangent. Set it equal to the outside part times the whole secant.",
      answer: "64 = 4 × whole, so the whole secant is 16 cm.",
      feedback: {
        correct: "You solved for the whole secant. 64 ÷ 4 = 16 cm, not the inner chord.",
        incorrect:
          "The whole secant is 64 ÷ 4 = 16 cm. The inner chord would be 12 cm, and the theorem wants the whole length.",
      },
    },
    {
      id: "p3",
      prompt:
        "What is the angle between a tangent and a chord equal to?",
      hint: "Look at the angle on the other side of the chord.",
      answer: "The angle in the alternate segment.",
      feedback: {
        correct: "You named the alternate segment theorem.",
        incorrect:
          "The tangent-chord angle equals the angle in the alternate segment. That segment lies on the opposite side of the chord.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Chords AB and CD intersect at P. PA = 5 cm, PB = 8 cm and PC = 4 cm. Find PD.",
      modelAnswer: "10 cm",
      marking: [
        "Applies PA × PB = PC × PD.",
        "Computes 40 ÷ 4 = 10.",
      ],
      check: { accepted: ["10", "10 cm", "10cm"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "From an external point, a tangent has length t and a secant has external part 5 cm and whole length 20 cm. Find t.",
      modelAnswer: "10 cm",
      marking: [
        "Uses t² = 5 × 20.",
        "Takes the positive square root of 100.",
      ],
      check: { accepted: ["10", "10 cm", "10cm"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain how the intersecting-chords and tangent-secant theorems come from similar triangles. Explain why one uses two parts and the other a tangent squared.",
      modelAnswer:
        "Joining the endpoints of the chords or secants creates triangles with equal angles, so corresponding sides are in proportion. Cross-multiplying the ratio gives the product of the parts. For the tangent-secant case, the tangent is the repeated side in the limiting similarity, so the product of the two coincident tangent factors becomes a square. Equal tangents explain equal lengths, not the square by themselves.",
      marking: [
        "Identifies similar triangles as the source of the ratio.",
        "Explains the product of chord parts from cross-multiplying.",
        "Explains the square from the repeated tangent side in the similarity, not from equal tangents alone.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Two tangents PA and PB are drawn from an external point P to a circle. Angle APB = 50°. Find angle PAB and the angle in the alternate segment.",
      modelAnswer:
        "PA = PB, so triangle APB is isosceles. The base angles are (180° − 50°)/2 = 65°. Angle PAB = 65°, and by the alternate segment theorem the angle in the alternate segment is also 65°.",
      marking: [
        "Uses equal tangents to make triangle APB isosceles.",
        "Computes the base angle as 65°.",
        "Applies the alternate segment theorem to get 65°.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A circular arch has a horizontal span AB of 12 m. A vertical strut through a point P on the span, 3 m from A, meets the arch at C and the circle again at D. CP = 4 m. Find CD and the radius. Name the theorem you use. Explain why the strut is not a diameter.",
      whyItTransfers:
        "The lesson applies chord products. The arch embeds two chords in a physical structure, so the learner must identify the parts measured from the crossing point, use the product rule, and then find the centre from the perpendicular bisector rather than assuming the chord is a diameter.",
      answer:
        "AP = 3 m and PB = 9 m, so the intersecting-chords theorem gives CP × PD = AP × PB: 4 × PD = 27, so PD = 6.75 m. Then CD = 4 + 6.75 = 10.75 m. CD is a chord, not a diameter, so its half is not the radius. The centre lies on the perpendicular bisector of AB, at x = 6. Let the centre be (6, k). Equating its distances to A and C: 36 + k² = 9 + (4 − k)² = 25 − 8k + k², so 36 = 25 − 8k and k = −1.375. The radius is √(36 + 1.375²) ≈ 6.16 m. The strut is not a diameter because P is 3 m from A, not at the midpoint of the span.",
      marking: [
        "Identifies the intersecting-chords theorem.",
        "Uses AP = 3 and PB = 9 to find PD = 6.75 m and CD = 10.75 m.",
        "Does not halve CD; locates the centre from the perpendicular bisector and computes a radius of about 6.16 m.",
        "Explains why the strut is not a diameter.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What is the intersecting-chords theorem?",
      answer:
        "If two chords cross at P, the products of their parts are equal: PA × PB = PC × PD.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is the tangent-secant theorem?",
      answer:
        "From an external point, tangent² = external part × whole secant.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "What does the alternate segment theorem say?",
      answer:
        "The angle between a tangent and a chord equals the angle in the alternate segment.",
      when: "month-later",
    },
  ],
  summary: [
    "Intersecting chords give equal products of their parts.",
    "A tangent squared equals the external part times the whole secant.",
    "The alternate segment theorem moves angles between a tangent-chord boundary and the opposite arc.",
    "Name the theorem at each step in a multi-step circle problem.",
  ],
});

export const MATHS_NUMBER_BASES = defineGapLesson({
  conceptId: "number-bases",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: place value in bases other than ten, including binary and hexadecimal",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE mathematics subject content for number bases and place value. The conversions are original.",
  },
  objectives: [
    {
      statement:
        "Convert a number from base 2 or base 16 to base 10 using place value.",
      evidence:
        "The learner evaluates 1011₂ as 8 + 2 + 1 = 11 and 2A₁₆ as 2 × 16 + 10 = 42.",
    },
    {
      statement:
        "Convert a base-10 number to another base by repeated division, reading remainders in reverse.",
      evidence:
        "The learner converts 42 to base 2 as 101010 and to base 5 as 132.",
    },
    {
      statement:
        "Explain why hexadecimal is compact notation for binary. Convert between the two in groups of four bits.",
      evidence:
        "The learner pairs 1010 1010 with AA and explains that each hex digit represents four binary digits.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["place-value"],
    check: [
      {
        id: "d1",
        question: "What does the 3 in 3,405 represent?",
        answer:
          "Three thousands, because its place value is 10³ = 1000.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "Why does a base-10 number use only the digits 0 to 9?",
        answer:
          "A place holds at most nine units. At ten it regroups into the next place. Ten is the base.",
        targets: ["place-value"],
      },
    ],
  },
  introduction: {
    hook:
      "A computer stores the number 11 as 1011. Those four digits are not a count of ones. Each one marks a place value: 8, 4, 2 and 1. The 8, the 2 and the 1 are switched on. The 4 is switched off. A base is the size of the group you count in. Base 10 uses groups of ten. Hexadecimal uses groups of sixteen. It packs the same bits into fewer symbols. That is why colour codes look like #2A5CFF.",
    why:
      "A number base is place value with a different multiplier. Once that is clear, conversion is not a set of tricks. Going one way, you expand the number in powers of the base. Going the other way, you divide again and again and keep the remainders. Binary is base 2. Hexadecimal is base 16. Computers use both. One hex digit covers four bits, because 16 = 2⁴. This lesson builds both directions and the bridge between them.",
  },
  explanation: [
    {
      heading: "Every base is place value",
      paragraphs: [
        "A base tells you how many symbols a counting system uses. Base ten has ten digits, 0 to 9. Base two has just 0 and 1. Base sixteen needs sixteen symbols. So it borrows the letters A to F for ten through fifteen. Base eight uses the digits 0 to 7. Whichever base you pick, the rule is the same. A digit is worth its face value times its column value. The columns grow by a factor of the base each time you step left. That rule assumes every column holds exactly one digit.",
        "In base two, the right-hand columns are worth 1, 2, 4, 8 and 16. Take the numeral 1011 with a small 2 after it. That small 2 is a subscript, and it names the base. The columns with a 1 switched on are 8, 2 and 1. The 4 column holds a 0, so it adds nothing. Total those values to get eleven. The leftmost 1 is the most significant digit. Never read 1011 as one thousand and eleven here. It is a different notation with a different meaning. Check the base before you read any digits.",
      ],
    },
    {
      heading: "Expanding goes one way. Division goes the other",
      paragraphs: [
        "Going the other way means writing a base-ten number in a new base. Divide the number by that base and note the remainder. The remainder is the least significant digit. Divide the quotient again and record the next remainder. Keep going until the quotient reaches zero. The remainders, read from the last one back to the first, spell the numeral. Let us use 42 and base two. 42 ÷ 2 = 21 with remainder 0. Then 21 ÷ 2 = 10 with remainder 1. Then 10 ÷ 2 = 5 with remainder 0. Then 5 ÷ 2 = 2 with remainder 1. Then 2 ÷ 2 = 1 with remainder 0. Finally 1 ÷ 2 = 0 with remainder 1. Read upward: 101010. Expanding it back gives 32 + 8 + 2 = 42.",
        "Try base five with the same number, 42. Then 42 ÷ 5 = 8 with remainder 2. Then 8 ÷ 5 = 1 with remainder 3. Then 1 ÷ 5 = 0 with remainder 1. Read upward: 132. Check it by expanding: 1 × 25 + 3 × 5 + 2 = 42. Now go the opposite way from a non-decimal numeral. For 2A in base sixteen, A means ten. So 2 × 16 + 10 = 42. For 132 in base five, the same place-value sum gives 42. Changing the base never changes the number. It only changes the symbols used to write it. It assumes the symbols keep their usual meaning. Always write the base as a subscript to avoid confusion.",
      ],
    },
    {
      heading: "Hexadecimal is shorthand for four bits",
      paragraphs: [
        "Sixteen is two to the fourth power. That is why one hexadecimal digit matches exactly four binary digits. A single binary digit is called a bit. Split a binary numeral into groups of four, starting from the right-hand end. If the leftmost group is short, pad it with leading zeros. Convert each group separately using the sixteen four-bit patterns. 1010 1010 becomes AA, and 1111 0000 becomes F0. Eight bits make a byte, so two hex digits describe one byte. Colour codes use this because they stay short. Binary suits the machine, while hex suits the person reading its memory.",
        "Grouping must begin at the right, where the ones column sits. That least significant group sets the ones digit of the hex numeral. Padding on the left adds nothing to the value. Padding on the right would multiply the whole number by a power of two. A leading zero inside a four-bit group still keeps its place. Dropping it would change 0011 from three into a one-bit value. Treat every group as four columns, even when some hold zeros. Try one group if you are unsure. 0110 means four plus two, which is 6. That habit assumes each hex digit covers four places. It prevents most conversion slips.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "A base-2 numeral uses digits 0 and 1, and each place is a power of two: 1, 2, 4, 8. The equation shows 1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 11.",
      notation: "1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 11",
      caption:
        "The places from the right are 1, 2, 4 and 8. The zero in the fours place means that power is not used.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "A₁₆ is the hexadecimal digit A, worth ten, with no unit; places are powers of sixteen. The equation shows 2A₁₆ = 2×16 + 10×1 = 42, so 2 is worth thirty-two and A is worth ten.",
      notation: "2A₁₆ = 2×16 + 10×1 = 42",
      caption:
        "The symbol A stands for ten. The numeral is not “twenty-A”; it is a place-value expression.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Repeated division by 2 gives the digits of a base-2 numeral as remainders. The example shows 42 ÷ 2 giving remainders 0, 1, 0, 1, 0, 1; read them from last to first to get 101010₂.",
      notation: "42 ÷ 2: remainders 0, 1, 0, 1, 0, 1 ⇒ 101010₂",
      caption:
        "The first remainder is the least significant digit. Reading the remainders in the order produced would reverse the number.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "A, B, C, D, E and F are the hex digits for ten, eleven, twelve, thirteen, fourteen and fifteen, with no unit. The table shows each hex digit as a four-bit pattern, so grouping binary digits in fours from the right lets you replace each group with one hex digit.",
      notation:
        "0 = 0000   1 = 0001   2 = 0010   3 = 0011\n4 = 0100   5 = 0101   6 = 0110   7 = 0111\n8 = 1000   9 = 1001   A = 1010   B = 1011\nC = 1100   D = 1101   E = 1110   F = 1111",
      caption:
        "Group binary digits in fours from the right. Then replace each group with its hex digit. 1010 1100 becomes AC. C3 becomes 1100 0011. Two hex digits make one byte. That is because 2 × 4 = 8 bits.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Convert 1011₂ to base 10.",
      steps: [
        {
          move: "Write the place values from the right: 1, 2, 4, 8.",
          why:
            "Base 2 uses powers of two. The rightmost place is 2⁰ = 1. Each place to the left doubles.",
        },
        {
          move: "Multiply each digit by its place value: 1×8 + 0×4 + 1×2 + 1×1.",
          why:
            "Only the positions with a 1 contribute. The 0 in the fours place means no four is added.",
        },
        {
          move: "Add: 8 + 0 + 2 + 1 = 11.",
          why:
            "The sum is the base-10 value. The numeral 1011 is not one thousand and eleven in base 2.",
        },
      ],
      answer: "1011₂ = 11.",
    },
    {
      id: "w2",
      prompt: "Convert 42 to base 2 and to base 5.",
      steps: [
        {
          move:
            "Divide 42 by 2 again and again. 42 gives 21, remainder 0. 21 gives 10, remainder 1. 10 gives 5, remainder 0. 5 gives 2, remainder 1. 2 gives 1, remainder 0. 1 gives 0, remainder 1.",
          why:
            "Each remainder is the digit in the current place. Dividing by the base strips off the least significant digit each time.",
        },
        {
          move: "Read the remainders from last to first: 101010.",
          why:
            "The first remainder is the ones digit. So you must reverse the order to write the numeral.",
        },
        {
          move:
            "For base 5, divide by 5. 42 gives 8, remainder 2. 8 gives 1, remainder 3. 1 gives 0, remainder 1. Read upward: 132.",
          why:
            "The same division method works for any base. Check it: 1×25 + 3×5 + 2 = 42.",
        },
      ],
      answer: "42 = 101010₂ = 132₅.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "1011₂ means one thousand and eleven.",
      whyItFails:
        "The subscript 2 says the places are powers of two, not powers of ten. Reading the digits as a decimal number ignores the base. The correct value is 11. It is much smaller, because the highest place is 8, not 1000.",
      correction:
        "Write the place values above the digits before converting. In base 2, the fourth place from the right is 8, not 1000.",
      contrast: {
        wrong: "1011₂ = 1011",
        right: "1011₂ = 8 + 2 + 1 = 11",
      },
    },
    {
      id: "m2",
      belief: "When converting from base 10, read the remainders in the order they appear.",
      whyItFails:
        "The first division gives the least significant digit. That is the remainder after the higher powers go. Reading in that order reverses the number. For 42, the first remainder is 0, the ones digit. Starting with it would put a zero in the most significant place.",
      correction:
        "Write the remainders in a column and read from the bottom to the top. Check by expanding the result back to base 10.",
      contrast: {
        wrong: "Remainders 0,1,0,1,0,1 give 010101",
        right: "Remainders read upward give 101010",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Convert 110₂ to base 10.",
      hint: "The places are 4, 2 and 1.",
      answer: "4 + 2 + 0 = 6.",
      feedback: {
        correct: "You expanded the numeral in powers of two.",
        incorrect:
          "110₂ = 1×4 + 1×2 + 0×1 = 6, not one hundred and ten.",
      },
    },
    {
      id: "p2",
      prompt: "Convert 10 to base 2.",
      hint: "Divide by 2 and read the remainders upward.",
      answer: "1010₂.",
      feedback: {
        correct: "You used repeated division and reversed the remainders.",
        incorrect:
          "10 ÷ 2 = 5 rem 0; 5 ÷ 2 = 2 rem 1; 2 ÷ 2 = 1 rem 0; 1 ÷ 2 = 0 rem 1. Reading upward gives 1010.",
      },
    },
    {
      id: "p3",
      prompt: "Convert 1111 0000₂ to hexadecimal.",
      hint: "Group the bits in fours from the right.",
      answer: "F0₁₆.",
      feedback: {
        correct: "You converted each four-bit group to one hex digit.",
        incorrect:
          "1111 is F and 0000 is 0, so the hexadecimal form is F0. Grouping must start at the right.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Convert 1101₂ to base 10.",
      modelAnswer: "13",
      marking: [
        "Expands the places 8, 4, 2 and 1.",
        "Adds 8 + 4 + 0 + 1 = 13.",
      ],
      check: { accepted: ["13", "thirteen"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Convert 3B₁₆ to base 10.",
      modelAnswer: "59",
      marking: [
        "Treats B as 11.",
        "Computes 3 × 16 + 11 = 59.",
      ],
      check: { accepted: ["59", "fifty-nine", "fifty nine"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why one hexadecimal digit represents four binary digits. Then convert 1010 1100₂ to hexadecimal and C3₁₆ to binary.",
      modelAnswer:
        "16 = 2⁴, so one hexadecimal place covers four binary places. Group binary digits in fours, starting at the right. 1010 1100 becomes AC. The other way works too. Each hex digit expands to four bits. C = 1100 and 3 = 0011. So C3 = 1100 0011.",
      marking: [
        "Explains the link 16 = 2⁴.",
        "Groups 1010 1100 from the right and gets AC.",
        "Expands C to 1100 and 3 to 0011, keeping the leading zeros.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Convert 50 to base 4. Show the remainders.",
      modelAnswer:
        "50 ÷ 4 = 12 remainder 2; 12 ÷ 4 = 3 remainder 0; 3 ÷ 4 = 0 remainder 3. Reading upward gives 302₄. Check: 3 × 16 + 0 × 4 + 2 = 50.",
      marking: [
        "Divides repeatedly by 4 and records the remainders.",
        "Reads the remainders upward to get 302.",
        "Checks by expanding 302₄ back to 50.",
      ],
      check: { accepted: [ "50 ÷ 4 = 12 remainder 2; 12 ÷ 4 = 3 remainder 0; 3 ÷ 4 = 0 remainder 3. Reading upward gives 302₄. Check: 3 × 16 + 0 × 4 + 2 = 50.", "302 base 4","302", "302₄", "302_4"] },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A colour is stored as the hexadecimal value #2A5C. Convert each pair of hex digits to binary. Explain why one byte needs two hex digits. What decimal value does the middle pair 5C represent?",
      whyItTransfers:
        "The lesson converts between bases and groups bits. The colour code uses the same grouping in a real format, and the middle pair asks for a decimal value, so the learner must move between hex, binary and base 10.",
      answer:
        "#2A5C groups as 2A and 5C. 2A = 0010 1010₂; 5C = 0101 1100₂. Each hex digit is four bits, so two hex digits are eight bits, one byte. 5C = 5 × 16 + 12 = 92 in decimal.",
      marking: [
        "Converts 2A and 5C to eight-bit binary groups.",
        "Explains that one byte is eight bits and each hex digit is four bits.",
        "Converts 5C to 92 using place value and C = 12.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What are the place values in base 2?",
      answer: "Powers of two: 1, 2, 4, 8, 16, … from the right.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "How do you convert a base-10 number to another base?",
      answer:
        "Divide repeatedly by the base and read the remainders from last to first.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why does one hexadecimal digit represent four binary digits?",
      answer: "Because 16 = 2⁴, so each hex place covers four binary places.",
      when: "month-later",
    },
  ],
  summary: [
    "In base b, the places are powers of b. The digits run from 0 to b − 1.",
    "Expanding in powers of the base converts to base 10.",
    "Repeated division with remainders read upward converts from base 10.",
    "Hexadecimal groups four bits per digit because 16 = 2⁴.",
  ],
});

export const MATHS_LOGIC_MATHS = defineGapLesson({
  conceptId: "logic-maths",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, algebra and proof: propositions, connectives and truth tables",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE mathematics subject content for logical argument and truth tables. The examples are original.",
  },
  objectives: [
    {
      statement:
        "Combine propositions with AND, OR and NOT and evaluate the result for given truth values.",
      evidence:
        "The learner completes a four-row truth table for P AND Q and identifies the single true row.",
    },
    {
      statement:
        "Construct a truth table for an implication and distinguish it from its converse.",
      evidence:
        "The learner states that P → Q is false only when P is true and Q is false, and that the converse Q → P is a different proposition.",
    },
    {
      statement:
        "Use a truth table to test whether two compound propositions are logically equivalent.",
      evidence:
        "The learner compares the columns for NOT (P AND Q) and (NOT P) OR (NOT Q) and shows they match.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["sets-venn"],
    check: [
      {
        id: "d1",
        question: "What does the intersection of two sets contain?",
        answer:
          "The elements in both sets; it corresponds to AND.",
        targets: ["sets-venn"],
      },
      {
        id: "d2",
        question: "What does the union of two sets contain?",
        answer:
          "The elements in either set or both; it corresponds to OR.",
        targets: ["sets-venn"],
      },
    ],
  },
  introduction: {
    hook:
      "A website promises free delivery to members. When is that promise broken? Only when a member does not get free delivery. A non-member who gets free delivery does not break it. A non-member without it does not break it either. That one-sided failure is the truth table for implication. It is why “if” is not the same as “if and only if”.",
    why:
      "Logic turns everyday words into rules with exact truth conditions. AND, OR and NOT work like intersection, union and complement. Set diagrams and truth tables therefore support each other. Implication is the one that surprises people. It fails only when the premise is true and the conclusion is false. This lesson builds truth tables step by step. You check each result rather than guess it.",
  },
  explanation: [
    {
      heading: "Propositions and the basic connectives",
      paragraphs: [
        "A proposition is a sentence we can call true or false. “The bus is late” counts as one. “Is the bus late?” does not, and neither does “Wait there”. Joining two propositions with connectives builds a compound proposition. AND says both parts hold. OR says at least one part holds, and it allows both. NOT flips whatever value the statement had. A truth table lists every possible input combination. It then works out the result for each row. Two propositions produce four rows, in a fixed order such as TT, TF, FT, FF.",
        "These connectives mirror set operations you already know. AND matches intersection, OR matches union, and NOT matches the complement. A Venn diagram therefore draws the same logic with overlapping circles. Three inputs double the row count to eight. Every extra input doubles the table again. The shape of the table is a grid with one column per component. Input columns sit at the left and output columns at the right. Reading down an output column tells you the answer for every case. That layout assumes each input takes only two values. Keep the four rows in one order so comparisons stay honest.",
      ],
    },
    {
      heading: "Implication has one false case",
      paragraphs: [
        "The conditional “if P then Q” is written P → Q. It fails in just one row. That row is P true and Q false. Every other row counts as true, including both rows where P is false. The statement is not a claim that P causes Q. It says only that P true with Q false never happens. Some call those false-premise rows vacuously true. The test is always the same. Look for the forbidden pair. With four rows in a table, three of them come out true.",
        "Swapping the two halves gives the converse, Q → P. That is a new statement with its own truth conditions. “If the shape is a square, it is a rectangle” holds. Its converse claims that every rectangle is a square. A long thin rectangle breaks that claim. Negating both halves and keeping their order gives the inverse, NOT P → NOT Q. It has the same truth values as the converse. The contrapositive negates both halves and also swaps them. It reads NOT Q → NOT P. The contrapositive always matches the original implication, row for row.",
        "One example separates all four forms quickly. Take “if a number ends in 0 or 5, it is divisible by 5”. That statement is true. The converse says any multiple of 5 ends in 0 or 5, which also holds. The inverse says a number ending in neither digit is not a multiple of 5. That is true as well. The contrapositive says a number not divisible by 5 ends in neither digit. Here all four forms happen to share a truth value. Now try “if it is a square, it has four sides”. The converse is false because many four-sided shapes are not squares.",
      ],
    },
    {
      heading: "Truth tables test equivalence",
      paragraphs: [
        "Two compound propositions are logically equivalent when their output columns agree on every row. The check does not rely on intuition or a feeling. For instance, NOT (P AND Q) gives false only when both inputs are true. Meanwhile (NOT P) OR (NOT Q) is false on that same row alone. The columns match exactly, so the two expressions are equivalent. This pair is known as one of De Morgan's laws. A single differing row would be enough to show they are not equivalent. One counterexample row settles the question.",
        "Build both columns side by side in one table. Keep the input order identical between the parts you compare. Label the output columns clearly so you compare values, not positions. When the columns agree, write one sentence saying what the match proves. A complete table covers every possible combination, so nothing is left untested. That completeness is why a truth table counts as a proof for finite cases. It cannot replace an algebraic proof for infinitely many values. It assumes each input has only the two values, true or false.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "P and Q are statements that are either true or false, with no unit. The rule says P AND Q is true only when both are true, while P OR Q is true when at least one is true.",
      notation: "P AND Q; P OR Q",
      caption:
        "For P true and Q false, P AND Q is false. P OR Q is true on that same row. The two connectives differ here and on no other row of the four.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "P and Q are statements that are either true or false, with no unit. The rule says P → Q means 'if P then Q', and it is false only when P is true and Q is false.",
      notation: "P → Q is false exactly when P is true and Q is false",
      caption:
        "The three other rows are true, and they include the rows where P is false. A promise is not broken when its premise never happens, so the implication still stands.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "P and Q are statements that are either true or false, with no unit. The rule says NOT (P AND Q) = (NOT P) OR (NOT Q): negating 'both' means at least one is false.",
      notation: "NOT (P AND Q) = (NOT P) OR (NOT Q)",
      caption:
        "The two expressions have identical truth columns. That match is what equivalence means. A truth table proves the match by covering all four rows at once.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "P is a statement with no unit; Q is a statement with no unit; T is the true value with no unit; F is the false value with no unit. The truth table shows one row for each pair of inputs, evaluating P AND Q, P OR Q and P → Q.",
      notation:
        "P  Q  |  P AND Q  |  P OR Q  |  P → Q\nT  T  |    T      |    T     |    T\nT  F  |    F      |    T     |    F\nF  T  |    F      |    T     |    T\nF  F  |    F      |    F     |    T",
      caption:
        "The AND column is true only in the first row. The OR column is true in the first three rows. The implication is false only in the second row. That is the row where P is true and Q is false. A screen reader can read each row as a sentence. Take the row with P true and Q false. It reads false for P AND Q and true for P OR Q.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Construct the truth table for P AND Q and state when it is true.",
      steps: [
        {
          move: "List the four combinations of P and Q: TT, TF, FT, FF.",
          why:
            "Each proposition has two values, so there are 2 × 2 = 4 rows. Every combination must appear exactly once.",
        },
        {
          move: "Evaluate AND on each row: TT gives true; TF, FT and FF give false.",
          why:
            "AND needs both inputs to be true. One false input makes the conjunction false.",
        },
        {
          move: "The compound proposition is true only in the TT row.",
          why:
            "That is the only row where P and Q both hold. The other three rows each hold at least one false.",
        },
        {
          move:
            "Write the table: P Q | P AND Q; T T | T; T F | F; F T | F; F F | F.",
          why:
            "The grid lists every combination. The single true row for P AND Q is then visible without guessing.",
        },
      ],
      answer: "P AND Q is true only when both P and Q are true.",
    },
    {
      id: "w2",
      prompt:
        "Construct the truth table for P → Q and explain why it is true when P is false.",
      steps: [
        {
          move: "List the four rows: TT, TF, FT, FF.",
          why:
            "The implication takes two inputs, so the same four combinations apply.",
        },
        {
          move: "Mark the implication false only in the TF row. That row has P true and Q is false.",
          why:
            "That row alone breaks the promise “if P then Q”. No other row shows P true with Q false.",
        },
        {
          move: "The FT and FF rows are true because the premise is false. A false premise leaves the implication vacuously satisfied.",
          why:
            "A false premise cannot produce the forbidden combination. The statement does not claim that P is true. It claims only what follows if P is true.",
        },
        {
          move:
            "Write the table: P Q | P → Q; T T | T; T F | F; F T | T; F F | T.",
          why:
            "The grid shows the single false row of P → Q. It also confirms that every row with a false premise is true.",
        },
      ],
      answer:
        "P → Q is false only when P is true and Q is false; all other rows are true.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "P → Q is false whenever Q is false.",
      whyItFails:
        "A false Q can sit beside a false P. No row then breaks the promise. The forbidden pair is P true with Q false. Take “if it is a square, it has four sides”. A triangle is not a square, so it cannot refute the statement at all.",
      correction:
        "Check the premise first. The implication fails only where P is true and Q is false. A false Q beside a false P does not break it.",
      contrast: {
        wrong: "P false, Q false makes P → Q false.",
        right: "P false, Q false makes P → Q true.",
      },
    },
    {
      id: "m2",
      belief: "A statement and its converse are logically equivalent.",
      whyItFails:
        "Swapping the premise and the conclusion changes the truth conditions. “If it is a square, it is a rectangle” is true. “If it is a rectangle, it is a square” fails for a long thin rectangle. The two propositions have different truth tables.",
      correction:
        "Write the converse as its own statement and test it. One counterexample settles it. Only the contrapositive matches the original implication.",
      contrast: {
        wrong: "P → Q and Q → P are the same.",
        right: "P → Q and Q → P can differ; only NOT Q → NOT P is equivalent to P → Q.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "If P is true and Q is false, what is P OR Q?",
      hint: "OR needs at least one true input.",
      answer: "True.",
      feedback: {
        correct: "You applied the inclusive OR.",
        incorrect:
          "OR is true when at least one input is true. P is true here, so P OR Q is true even though Q is false.",
      },
    },
    {
      id: "p2",
      prompt: "If P is true and Q is false, what is P → Q?",
      hint: "This is the one row where the implication fails.",
      answer: "False.",
      feedback: {
        correct: "You found the only false row for an implication.",
        incorrect:
          "An implication fails when the premise is true and the conclusion is false. That is the case here, so P → Q is false.",
      },
    },
    {
      id: "p3",
      prompt: "How many rows does a truth table with three propositions need?",
      hint: "Each proposition doubles the number of combinations.",
      answer: "8 rows.",
      feedback: {
        correct: "You used 2³ = 8.",
        incorrect:
          "Three propositions give 2 × 2 × 2 = 8 combinations. The table needs 8 rows for that reason.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "If P is false and Q is true, what is the truth value of P → Q?",
      modelAnswer: "true",
      marking: [
        "Recalls that implication fails only when the premise is true and the conclusion is false.",
        "Recognises that a false premise makes this implication vacuously true.",
      ],
      check: { accepted: ["true", "True", "yes"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "What is the contrapositive of “if P then Q”.",
      modelAnswer: "if not Q then not P",
      marking: [
        "Negates both parts and swaps their order.",
        "Distinguishes it from the converse.",
      ],
      check: {
        accepted: [
          "if not q then not p",
          "if not Q then not P",
          "not Q implies not P",
          "¬Q → ¬P",
        ],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "The two statements are NOT (P AND Q) and (NOT P) OR (NOT Q). Show they are equivalent with a truth table. Explain what the table proves.",
      modelAnswer:
        "The four rows are TT, TF, FT, FF. P AND Q is true only in TT, so NOT (P AND Q) is false only in TT and true in the other three rows. NOT P is false in the T rows and true in the F rows; NOT Q is false in the T rows for Q and true otherwise. Their OR is false only in TT and true in the other three rows. The output columns match in every row, so the propositions are equivalent.",
      marking: [
        "Lists all four input combinations.",
        "Evaluates both compound propositions row by row.",
        "Shows identical output columns and concludes equivalence.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A statement says: if it is a square, then it is a rectangle. Write its converse. Say whether the converse is true.",
      modelAnswer:
        "The converse is “if it is a rectangle, then it is a square”. It is false: a non-square rectangle is a counterexample.",
      marking: [
        "Swaps the premise and conclusion.",
        "States that the converse is false.",
        "Gives a non-square rectangle as a counterexample.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A security rule says: “The alarm sounds if the door is opened AND the code is not entered.” Write the rule using P and Q, state when it is false, and explain how the contrapositive describes the same rule.",
      whyItTransfers:
        "The lesson evaluates connectives and implications. The security rule combines AND and NOT in a real conditional, so the learner must translate the sentence, identify the false case and form the contrapositive without changing the meaning.",
      answer:
        "Let P be “the door is opened” and Q be “the code is entered”. The rule is P AND NOT Q → alarm. It is false when the door is opened, the code is not entered, and the alarm does not sound. The contrapositive is: if the alarm does not sound, then it is not the case that (P and not Q), which means the door was not opened or the code was entered.",
      marking: [
        "Translates the sentence into P AND NOT Q implying the alarm.",
        "Identifies the false case as the premise true and the alarm false.",
        "Forms the contrapositive correctly using De Morgan's law.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "When is P AND Q true?",
      answer: "Only when both P and Q are true.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "When is P → Q false?",
      answer: "Only when P is true and Q is false.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "What is the contrapositive of P → Q, and how does it relate to the original?",
      answer:
        "NOT Q → NOT P; it is logically equivalent to P → Q.",
      when: "month-later",
    },
  ],
  summary: [
    "AND requires both inputs; OR requires at least one; NOT reverses the value.",
    "An implication is false only when the premise is true and the conclusion is false.",
    "The converse swaps the parts and is not equivalent; the contrapositive is equivalent.",
    "Truth tables compare every row and prove logical equivalence when the output columns match.",
  ],
});
