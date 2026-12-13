import type { AuthoredLesson } from "../../lesson-contract";

// COMPLETING THE SQUARE IS A PICTURE BEFORE IT IS A PROCEDURE.
//
// The usual lesson gives the rule — halve the coefficient, square it, add and
// subtract — and leaves the learner to remember which number is subtracted from
// what. The plan's area model makes the reason visible: x² + 6x is a square with
// two 3-by-x strips and a missing corner, and the 9 is the piece that closes it.
// This lesson therefore starts with the shape, derives the rule from the shape,
// and uses expansion and substitution as independent checks rather than as
// decoration at the end.
//
// The figure is the plan's, not a second drawing: `lib/lesson-plans.ts` owns the
// rectangle with the `9` corner emphasised, and `verify` already asserts that the
// marked cell is the added corner and is nine times the x² cell. The authored
// representations below say what the picture means in words and in notation.
export const MATHS_COMPLETING_SQUARE: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "completing-square",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, algebra: completing the square, turning points and solving quadratic equations",
    level: "Key Stage 4, Higher",
    note:
      "Scope cited against the published GCSE mathematics subject content. The patio model, examples, practice, assessment, transfer and retrieval are original to OpenMind. No specification, textbook or examination text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Complete the square on a quadratic like x² + bx + c. Write it as (x + p)² + q. Say why the value stays the same.",
      evidence:
        "Given x² + 6x + 5, the learner writes (x + 3)² − 4, shows that 9 was added inside the bracket and subtracted outside, and checks that both forms give 5 when x is zero.",
    },
    {
      statement:
        "Read the turning point and the minimum or maximum from the completed square. Do it even when the bracket sign is negative.",
      evidence:
        "For (x − 4)² − 5, the learner states that the minimum is −5 and that it occurs at x = 4, and explains that the square cannot be negative.",
    },
    {
      statement:
        "Solve a quadratic equation by making a perfect square. Take both square roots. Check the answer by substitution.",
      evidence:
        "For x² + 4x + 1 = 0, the learner reaches (x + 2)² = 3, writes x = −2 + √3 or x = −2 − √3, and substitutes one root back into the original equation.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["quadratics", "algebra-expand"],
    check: [
      {
        id: "d1",
        question: "Expand (x + 3)². Keep the middle term.",
        answer:
          "(x + 3)(x + 3) = x² + 3x + 3x + 9. That is x² + 6x + 9. The two 3x pieces are the cross products. Collect them. Do not throw them away.",
        targets: ["algebra-expand"],
      },
      {
        id: "d2",
        question:
          "Solve x² − 5x + 6 = 0 by factorising. That means writing it as two brackets. Say what the two answers mean on a graph.",
        answer:
          "The factors are (x − 2)(x − 3). So x = 2 or x = 3. Those are the two places where the U-shaped curve, the parabola, crosses the x-axis.",
        targets: ["quadratics"],
      },
    ],
  },

  introduction: {
    hook:
      "A patio is a square, x metres by x metres. Two strips go along two sides. Each strip is 3 metres wide. The new shape is almost a square. But there is a square notch at the corner. The strips do not meet there. The notch is 3 metres by 3 metres. So far the area is x² + 3x + 3x. That is x² + 6x. The notch is the 9 that would finish the square.",
    why:
      "Many lessons give completing the square as a list of steps. Halve the coefficient. Square it. Add it. Subtract it. A learner can say the list and still use the wrong number. The patio gives the steps a job you can see. Half of 6 is the width of each strip. Squaring 3 gives the missing corner. Adding and subtracting the same 9 changes the writing, not the value. Once the shape makes sense, the turning point and the roots follow from it.",
  },

  explanation: [
    {
      heading: "A square and two equal strips leave a notch",
      paragraphs: [
        "x² + 6x is not a perfect square. A perfect square is one bracket multiplied by itself. The x² is a square with side x. The 6x is two equal strips, each 3x. One strip runs along each of two sides. Splitting 6 into 3 + 3 is not a trick. The strips are equal because the first shape is a square. So each strip takes half of the x coefficient. The shape is a square, two strips and a missing corner. That is why one bracket cannot yet describe it.",
        "The missing corner is 3 metres by 3 metres. Its area is 9. Add that corner and you get x² + 6x + 9. That is a square with side x + 3. To expand is to multiply out the brackets. Expand (x + 3)² and you get x² + 3x + 3x + 9. Those are the same four pieces: the square, the two strips and the corner. The picture and the expansion describe one object. Each one checks the other. The 6 was halved because there are two equal strips. It was not because 6 is a friendly number.",
      ],
    },
    {
      heading: "Add the corner, then take it back out",
      paragraphs: [
        "Sometimes the constant is already there. In x² + 6x + 5 the constant is 5, not 9. A constant is a number with no x in it. Add 9 to make the perfect square. Then subtract 9 at once. So the writing is (x² + 6x + 9) − 9 + 5. The two changes cancel. The value is the same for every x. The bracket is now a perfect square. The numbers left over can be combined.",
        "The answer is (x + 3)² − 4. The bracket is the completed square. The −4 is what is left. The added 9 comes out, and the 5 goes in. The coefficient is the number in front of x. The rule fits in one line. Halve the x coefficient. Square that half. Put the half in the bracket. Subtract the square from the constant. For x² + 6x + 5 the half is 3. Its square is 9. Then 5 − 9 = −4. The form is (x + 3)² − 4.",
        "The sign of the half follows the sign of the x term. For x² − 6x the half is −3. So the bracket is (x − 3)². The square you subtract is still 9. Writing (x + 3)² for x² − 6x is not a small slip. Expand it and the middle term is +6x. The sign is wrong, so the expression has changed. One expansion line catches that error. That is why the method ends with a check, not a remembered answer.",
      ],
    },
    {
      heading: "The completed square shows the turning point",
      paragraphs: [
        "A square is never negative. (x + 3)² is zero at x = −3. It is positive everywhere else. So (x + 3)² − 4 is at least −4. It reaches −4 only when the bracket is zero. That happens at x = −3. So the turning point is (−3, −4). The turning point is the lowest or highest point of the curve. The vertical line through it is the axis of symmetry. The curve mirrors on each side of that line. This one is a minimum, and you needed no table and no drawing. The number after the bracket is the minimum value. The number that makes the bracket zero is the x-coordinate. Its sign is the opposite of the bracket's sign.",
        "If the square is subtracted, the answer flips. 5 − (x − 2)² has a maximum of 5 at x = 2. The square is at least zero, and you take it away. So the top of the curve is 5. The sign in front of the bracket decides minimum or maximum. The sign inside the bracket decides the x-coordinate. Keep those two signs apart. That is most of the skill.",
      ],
    },
    {
      heading: "The same move solves equations",
      paragraphs: [
        "Completing the square also solves equations that do not factorise. Start with x² + 4x + 1 = 0. An equation has an equals sign, and it asks for the x values. Write the left side as (x + 2)² − 3. Move the −3 across: (x + 2)² = 3. A square equal to 3 has two square roots. A square root is the number that squares to give the value. The roots are +√3 and −√3. So x + 2 = √3 or x + 2 = −√3. That gives x = −2 + √3 or x = −2 − √3. Taking only the positive root loses one answer. That is the same loss as dropping the ± in the quadratic formula.",
        "The quadratic formula is this process done once with letters. A quadratic is an expression with an x² term. Divide by a. Complete the square on the general coefficients. The formula appears with its ± because a square has two roots. That is why the formula needs no separate proof to be believed. It is this method with letters instead of numbers. The part under the root decides the two roots. They can be real, repeated or absent. The graph shows the same fact.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.area-model",
      body:
        "The patio is a square of side x, with two strips of 3 by x. The corner is 3 by 3, so its area is 9. The marked corner is the piece that turns the notched shape into a square.",
      notation: "x² + 6x + 9 = (x + 3)²",
      caption:
        "The x² square and the two 3x strips make x² + 6x. The marked 9 closes the corner. The completed square has side x + 3 and area (x + 3)².",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          heightParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          emphasis: ["9"],
        },
        caption:
          "The x² square and the two 3x strips are the notched shape. Only the 3-by-3 corner is missing. It is drawn filled. Adding its 9 completes a square of side x + 3.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "When the expression already has a constant, add the missing corner and subtract it again. The two changes cancel. The value stays the same, and the bracket becomes a perfect square.",
      notation: "x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4",
      caption:
        "The 9 goes in inside the square and comes straight back out. At x = 0 both forms give 5. That is the check that the value did not change.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "The completed square is a shifted copy of y = x². The bracket moves the curve sideways. The constant moves it up or down. So you can read the turning point from the numbers.",
      notation: "y = (x + 3)² − 4   ·   turning point (−3, −4)",
      caption:
        "The square is zero at x = −3, so the lowest point is there. The −4 after the bracket moves the whole curve down by 4. So −4 is the minimum value.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Write x² + 6x + 5 as (x + p)² + q. State the turning point.",
      steps: [
        {
          move:
            "Halve the x coefficient. Half of 6 is 3. So the bracket is (x + 3).",
          why:
            "The 6x is two 3x strips. Half the coefficient gives the length added to x. The bracket uses that half, not the whole 6.",
        },
        {
          move:
            "Square the half: 3² = 9. Add 9 inside the square and subtract 9 outside.",
          why:
            "The 9 is the missing corner. Adding it completes the square. Subtracting the same 9 keeps the value.",
        },
        {
          move:
            "Write (x + 3)² for x² + 6x + 9. Then combine the constants. (x + 3)² − 9 + 5 = (x + 3)² − 4.",
          why:
            "The bracket is now a perfect square. The numbers left are −9 and the original 5. They combine to −4.",
        },
        {
          move:
            "The bracket is zero at x = −3. So the minimum is −4. The turning point is (−3, −4).",
          why:
            "A square is never negative. The smallest value is the constant after the bracket. The x-coordinate makes the bracket zero.",
        },
      ],
      answer: "(x + 3)² − 4; turning point (−3, −4), a minimum.",
    },
    {
      id: "w2",
      prompt:
        "Write x² − 8x + 11 in completed-square form. State its minimum value.",
      steps: [
        {
          move: "Halve −8 to get −4. So the bracket is (x − 4).",
          why:
            "The sign of the half follows the sign of the x term. (x + 4) would expand to +8x in the middle. That sign is wrong.",
        },
        {
          move: "Square −4 to get 16. Add 16 and subtract 16.",
          why:
            "The square of a negative half is positive. The missing corner has area 16. Adding and subtracting the same number keeps the value.",
        },
        {
          move: "Write (x − 4)² − 16 + 11. That is (x − 4)² − 5.",
          why:
            "The first three terms make the completed square. The two numbers combine to −5.",
        },
        {
          move:
            "The bracket is zero at x = 4. So the minimum is −5, at the point (4, −5).",
          why:
            "The square is zero at x = 4 and positive elsewhere. That makes the whole expression smallest there.",
        },
      ],
      answer: "(x − 4)² − 5; minimum −5 at x = 4, turning point (4, −5).",
    },
    {
      id: "w3",
      prompt: "Solve x² + 4x + 1 = 0 by completing the square.",
      steps: [
        {
          move: "Half of 4 is 2. So start with (x + 2)².",
          why:
            "The 4 splits into two equal 2x strips. That is why the bracket uses 2, not 4.",
        },
        {
          move:
            "Add 4 and subtract 4. So x² + 4x + 1 becomes (x + 2)² − 4 + 1. That is (x + 2)² − 3.",
          why:
            "The 4 completes the square. The same 4 comes out, and the original 1 is included in the −3.",
        },
        {
          move:
            "Set the square equal to zero: (x + 2)² − 3 = 0. So (x + 2)² = 3.",
          why:
            "Moving the number isolates the square. Both roots can be taken from that form.",
        },
        {
          move:
            "Take both roots: x + 2 = √3 or x + 2 = −√3. So x = −2 + √3 or x = −2 − √3.",
          why:
            "Both √3 and −√3 square to 3. Taking one root would lose a solution.",
        },
      ],
      answer: "x = −2 + √3 or x = −2 − √3.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "(x + 3)² is x² + 9, because squaring the bracket squares each part.",
      whyItFails:
        "Squaring a bracket means multiplying the whole bracket by itself. (x + 3)(x + 3) = x² + 3x + 3x + 9. The two 3x terms are the strips in the patio. Dropping them removes the whole middle term. At x = 1 the correct square is 16. x² + 9 gives 10. So the rule already fails at a value you can check.",
      correction:
        "Write the bracket twice. Multiply every term in the first by every term in the second. The result has a middle term unless the cross products cancel. They cancel only in a difference of two squares.",
      contrast: {
        wrong: "(x + 3)² = x² + 9",
        right: "(x + 3)² = x² + 6x + 9",
      },
    },
    {
      id: "m2",
      belief:
        "x² + 6x + 5 becomes (x + 3)² − 9. The reason given: the 9 is the number subtracted.",
      whyItFails:
        "The subtraction removes the corner that was added. But the original +5 is left out. So the expression no longer equals the one you started with. Put x = 0 in both. The original gives 5. (x + 3)² − 9 gives 0. The leftover number must include the 5 as well as the subtracted 9.",
      correction:
        "After completing the square, combine every number that is left. Here −9 + 5 = −4. So the form is (x + 3)² − 4. Put x = 0: 9 − 4 = 5, as required.",
      contrast: {
        wrong: "x² + 6x + 5 = (x + 3)² − 9",
        right: "x² + 6x + 5 = (x + 3)² − 4",
      },
    },
    {
      id: "m3",
      belief:
        "The bracket for x² − 6x + 5 is (x + 3)². The reason given: half of 6 is 3.",
      whyItFails:
        "Half of −6 is −3, not +3. The sign belongs to the x term, so it goes into the bracket. Expand (x + 3)² and the middle term is +6x. The original has −6x. That sign is wrong. The expansion check finds this before the wrong form is used.",
      correction:
        "Halve the signed coefficient: −6 ÷ 2 = −3. So the bracket is (x − 3)². Expand the candidate. The middle term must come back with its original sign.",
      contrast: {
        wrong: "x² − 6x + 5 = (x + 3)² − 4",
        right: "x² − 6x + 5 = (x − 3)² − 4",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Write x² + 10x + 7 in completed-square form. State the minimum value.",
      hint:
        "Half of 10 is 5, so start with (x + 5)². Square the 5, then add and subtract it before combining the constants.",
      answer: "(x + 5)² − 18; the minimum is −18 at x = −5.",
      feedback: {
        correct:
          "You halved 10, squared 5 to get 25, and combined −25 + 7 to leave −18. The bracket is zero at x = −5, so −18 is the minimum.",
        incorrect:
          "The bracket should be (x + 5)² and the square being subtracted is 25. Combining −25 with the original 7 gives −18, not 7 or −25.",
      },
    },
    {
      id: "p2",
      prompt: "Write x² − 4x + 1 in completed-square form. State its turning point.",
      hint:
        "Half of −4 is −2, so the bracket uses a minus sign. Square −2 to get 4, then add and subtract 4.",
      answer: "(x − 2)² − 3; the turning point is (2, −3), a minimum.",
      feedback: {
        correct:
          "The bracket is (x − 2)² and the constants combine to −3. The bracket is zero at x = 2, so the minimum is −3.",
        incorrect:
          "The half of −4 is −2, so the bracket is (x − 2), not (x + 2). After subtracting 4 and adding the original 1, the constant is −3.",
      },
    },
    {
      id: "p3",
      prompt: "Solve x² + 6x + 2 = 0 by completing the square.",
      hint:
        "Half of 6 is 3. Write (x + 3)², subtract 9, and include the original 2. Then isolate the square and take both roots.",
      answer: "(x + 3)² = 7, so x = −3 + √7 or x = −3 − √7.",
      feedback: {
        correct:
          "Completing the square gives (x + 3)² − 7 = 0. Taking both square roots gives the two exact solutions.",
        incorrect:
          "The completed square is (x + 3)² − 7, not (x + 3)² − 9. After moving 7 across, take both the positive and negative square roots; otherwise one solution is lost.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Which number do you add and subtract to complete the square for x² + 12x?",
      modelAnswer: "36",
      marking: [
        "Halves the coefficient 12 to get 6.",
        "Squares the half to get 36, which is the missing corner.",
      ],
      check: {
        accepted: ["36", "36.0"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "x² − 10x + 27 is written as (x − 5)² + q. What is the minimum value?",
      modelAnswer: "2",
      marking: [
        "Completes the square: (x − 5)² − 25 + 27 = (x − 5)² + 2.",
        "Reads the minimum as the constant after the square, which is 2.",
      ],
      check: {
        accepted: ["2", "2.0"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Adding 9 then subtracting 9 adds zero. Explain why x² + 6x + 5 does not change. Say why (x + 3)² is not x² + 9. Use one substitution for each point.",
      modelAnswer:
        "Adding 9 and subtracting 9 is adding zero. So the value is the same for every x: x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4. At x = 0 the original gives 5. The completed form gives 9 − 4. That is also 5. But (x + 3)² means (x + 3)(x + 3). That expands to x² + 3x + 3x + 9. So it is x² + 6x + 9, not x² + 9. At x = 1 the bracket gives 16. x² + 9 gives 10. The cross terms are not optional.",
      marking: [
        "Explains that adding and subtracting the same number is adding zero, so the value is unchanged.",
        "Shows the completed-square form (x + 3)² − 4 and a substitution that agrees with the original.",
        "Expands (x + 3)² to x² + 6x + 9, naming the two cross terms.",
        "Uses a numerical substitution to show that x² + 9 is not equal to the square.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "The graph of y = (x + 3)² − 4 has a turning point. State its coordinates and its axis of symmetry. Explain how the completed square shows that −4 is the minimum.",
      modelAnswer:
        "The turning point is (−3, −4). The axis of symmetry is the vertical line x = −3 through that point. A square is never negative. So (x + 3)² is at least 0 for every x. Add −4, and y is at least −4. The value −4 is reached when x + 3 = 0. That is x = −3. So −4 is the minimum, not just a point on the curve.",
      marking: [
        "States the turning point (−3, −4).",
        "Gives the axis of symmetry x = −3.",
        "Explains that (x + 3)² is never negative, so y is at least −4 and reaches that value at x = −3.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A theatre models its monthly profit, in hundreds of pounds, as P = 80x − 2x² − 600, where x is the ticket price in pounds. Complete the square to find the price that maximises profit. State the maximum profit. Explain why −2 must be factored out first.",
      whyItTransfers:
        "The quadratic has a leading coefficient of −2 and describes a maximum rather than a minimum, so the learner must factor before completing the square and interpret the negative bracket correctly. The context also requires the answer to be stated in pounds and as a price, not only as an algebraic point.",
      answer:
        "P = −2(x² − 40x + 300) = −2((x − 20)² − 100) = −2(x − 20)² + 200. The bracket is zero at x = 20, and the negative coefficient makes the turning point a maximum, so the maximum profit is 200 hundred pounds, or £20,000, at a ticket price of £20. The −2 is factored out first because the completed-square rule assumes a leading coefficient of 1; leaving it inside would make the bracket expand to −2x² rather than x².",
      marking: [
        "Factors out −2 before completing the square.",
        "Obtains P = −2(x − 20)² + 200.",
        "Reads the maximum as 200 hundred pounds, or £20,000.",
        "States the ticket price as £20 and explains why the negative coefficient makes this a maximum.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Write x² + 8x + 7 in completed-square form.",
      answer: "(x + 4)² − 9, because half of 8 is 4 and 7 − 16 = −9.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Solve (x − 2)² = 5, giving both roots.",
      answer: "x = 2 + √5 or x = 2 − √5; both signs are needed because both square to 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Write x² − 12x + 32 in completed-square form and state its turning point.",
      answer:
        "(x − 6)² − 4, so the turning point is (6, −4) and it is a minimum.",
      when: "month-later",
    },
  ],

  summary: [
    "x² + bx is a square of side x with two equal strips. Half of b is the strip width. Squaring that half gives the missing corner.",
    "To complete the square, add the corner inside the bracket. Subtract the same number outside. Then combine the constants.",
    "The form (x + p)² + q has its turning point at (−p, q). A square is never negative. So q is a minimum when the bracket is added. It is a maximum when the bracket is subtracted.",
    "Solving this way makes a perfect square and takes both roots. A positive number has a positive and a negative square root.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every completed-square expression is read in words as well as symbols: “x plus three, all squared, minus four”, so the bracket and the subtracted constant are not mistaken for separate terms.",
    },
    {
      need: "dyslexia",
      alternative:
        "The method is laid out as four short labelled moves — halve, square, adjust, read — with one line per move rather than a dense block of symbols.",
    },
    {
      need: "colour-vision",
      alternative:
        "The plan's area model labels the marked 9 with its value as well as shading it, so the added corner is identifiable without relying on colour.",
    },
    {
      need: "motor",
      alternative:
        "All answers are typed into ordinary text boxes; the figure is read-only and no dragging or precise pointer movement is required.",
    },
    {
      need: "low-vision",
      alternative:
        "The figure and its caption are set at the same text size as the explanation, and the caption states the completed square in words for a learner who cannot read the drawing.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Written for OpenMind.",
      reproduction: "none",
      note:
        "All teaching prose, patio model, examples, practice, assessment, transfer and retrieval are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for algebra and quadratic equations.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-12",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
