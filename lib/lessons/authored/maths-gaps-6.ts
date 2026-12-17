import { defineGapLesson } from "./_gap-lesson";

// MATHS GAP BATCH 6 — graphs, rational expressions and numerical iteration.

export const MATHS_QUADRATIC_GRAPHS = defineGapLesson({
  conceptId: "quadratic-graphs",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, algebra and graphs: quadratic functions and their graphs",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE mathematics subject content for quadratic graphs, roots and turning points. The examples are original.",
  },
  objectives: [
    {
      statement:
        "Sketch a quadratic from its equation, identifying the direction of opening, the roots and the y-intercept.",
      evidence:
        "For y = x² − 4x + 3, the learner factors to (x − 1)(x − 3), states the roots 1 and 3, and marks the y-intercept 3.",
    },
    {
      statement:
        "Find the turning point by completing the square and identify the axis of symmetry.",
      evidence:
        "The learner rewrites x² − 4x + 3 as (x − 2)² − 1 and states the vertex (2, −1) and axis x = 2.",
    },
    {
      statement:
        "Use the discriminant to decide how many times the graph crosses the x-axis without solving the equation.",
      evidence:
        "The learner computes b² − 4ac and distinguishes two, one or no real roots from the sign.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["quadratics", "completing-square"],
    check: [
      {
        id: "d1",
        question: "How do you find the roots of a quadratic from its factorised form?",
        answer:
          "Set each factor equal to zero and solve; for (x − 1)(x − 3), the roots are 1 and 3.",
        targets: ["quadratics"],
      },
      {
        id: "d2",
        question: "What is the turning point of y = (x − 2)² − 1?",
        answer:
          "The minimum is (2, −1), because the square is zero at x = 2 and the constant is −1.",
        targets: ["completing-square"],
      },
    ],
  },
  introduction: {
    hook:
      "A ball goes up, slows, turns and falls. Its height over time is a quadratic. The graph holds the whole story. The roots are the ground crossings, and the vertex is the highest point.",
    why:
      "Plotting points gives a shape, but no reason. The algebra gives the structure. Factorise for the roots, and complete the square for the vertex. Read the y-intercept from the constant. The axis of symmetry sits halfway between the roots. Then a sketch becomes an argument.",
  },
  explanation: [
    {
      heading: "The coefficient of x² decides the shape",
      paragraphs: [
        "Every quadratic graph is a curve called a parabola. Its equation has the form y = ax² + bx + c. The sign of a tells you which way the arms point. When a is positive, both arms rise and the curve has a lowest point. When a is negative, both arms fall and the curve has a highest point. A bigger value of a squeezes the curve narrower. A small fraction of a below one widens it. The number c is the height where the curve meets the y-axis. Put x equal to zero and only c remains. That point is the y-intercept.",
        "Where the curve crosses the x-axis, the value of y is zero. Those crossing points are the roots of the equation. A quadratic can cross twice, touch once or miss the axis. The discriminant, written b² − 4ac, settles which case occurs. A positive result means two separate crossings. A result of zero means the curve just touches the axis. A negative result means the curve never reaches y = 0. The graph and the algebra must tell the same story. If the sign of the discriminant says two crossings, your sketch should show two. That check assumes the equation is written as ax² + bx + c = 0. It also assumes a is not zero.",
      ],
    },
    {
      heading: "Completing the square locates the vertex",
      paragraphs: [
        "Rewriting a quadratic by completing the square shows the turning point at a glance. The pattern looks like y = (x − h)² + k. A square can never be negative, so its smallest value is zero. That happens when x equals h. At that moment y equals k. So the point (h, k) is the vertex. When the arms point upward, the vertex is a minimum. A reflected pattern gives a maximum instead. One example is y = −(x − h)² + k. Take y = x² − 4x + 3. Completing the square turns it into (x − 2)² − 1. The vertex is therefore (2, −1).",
        "The vertical line through a vertex cuts the curve into two mirror halves. That line is the axis of symmetry. Its equation is simply x = h. When two roots exist, the axis lies exactly halfway between them. Add the roots and halve the total to find the midpoint. For roots 1 and 3, the midpoint is 2. That agrees with the vertex at x = 2. This gives a quick check on your working. Compare the midpoint with the completed square. If they disagree, one of the two steps is wrong. The matching midpoint assumes both roots are real. It also assumes the curve is symmetric about the line.",
      ],
    },
    {
      heading: "Sketch the shape from the algebra",
      paragraphs: [
        "A reliable sketch shows four features, not a scatter of plotted points. Mark the roots on the x-axis where the curve crosses. Mark the y-intercept where x is zero. Mark the vertex, with a clear minimum or maximum. Then make the arms follow the sign of a. Those four pieces fix the shape well enough to answer questions. They also show where the graph is positive or negative. A short table of values can add detail, but it should not decide the shape. Each marked point must trace back to a calculation.",
        "The same sketch solves quadratic inequalities. Picture a curve that opens upward and crosses at 1 and 3. Between those roots the curve dips below the x-axis. Outside them both arms rise above it. So x² − 4x + 3 is negative for values strictly between 1 and 3. It is positive when x is less than 1 or greater than 3. Reading this from a sketch works only when your roots and direction are right. The picture assumes the curve has two real crossings. With a correct drawing, a question about signs becomes quick to answer.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x and y are the graph's coordinates, with no unit; squared means times itself. The equation y = x² − 4x + 3 = (x − 1)(x − 3) shows the curve crosses the x-axis at 1 and 3.",
      notation: "y = x² − 4x + 3 = (x − 1)(x − 3)",
      caption:
        "The roots are 1 and 3. The y-intercept is 3, because x = 0 leaves the constant. The plotted points (0, 3), (1, 0), (2, −1), (3, 0) and (4, 3) show the U shape. They also show the symmetry about the line x = 2.",
      figure: {
        spec: {
          kind: "scatter",
          xLabel: "x",
          yLabel: "y",
          xMin: -1,
          xMax: 5,
          yMin: -2,
          yMax: 8,
          points: [
            { x: 0, y: 3 },
            { x: 1, y: 0 },
            { x: 2, y: -1 },
            { x: 3, y: 0 },
            { x: 4, y: 3 },
          ],
        },
        caption:
          "The parabola opens upward, crosses the x-axis at 1 and 3, and has its lowest plotted point at (2, −1). The points on either side of x = 2 are mirror images, which is the axis of symmetry the algebra predicts.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x and y are the graph's coordinates, with no unit; squared means times itself. The completed square y = (x − 2)² − 1 shows the vertex at (2, −1) and the axis of symmetry x = 2.",
      notation: "y = (x − 2)² − 1; vertex (2, −1); axis x = 2",
      caption:
        "The bracket is zero at x = 2, so the smallest value of y is −1. The axis of symmetry is the vertical line through the vertex, at x = 2.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "x, a, b and c are the variable and quadratic coefficients, no unit. Squared means times itself; for x² − 4x + 3, b² − 4ac = 16 − 12 = 4 is positive, so the graph shows two x-intercepts.",
      notation: "b² − 4ac for x² − 4x + 3: 16 − 12 = 4 > 0",
      caption:
        "A positive discriminant confirms two distinct roots, and the graph crosses at 1 and 3. The sign of a decides whether the curve opens up or down.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Sketch y = x² − 4x + 3 by finding its roots, vertex and y-intercept.",
      steps: [
        {
          move: "Factorise: y = (x − 1)(x − 3). The roots are 1 and 3.",
          why:
            "The roots are the values with y = 0. A product is zero when one factor is zero.",
        },
        {
          move: "The y-intercept is 3, because x = 0 leaves the constant.",
          why:
            "The constant is where the curve meets the vertical axis. It gives a third point for the sketch.",
        },
        {
          move: "Complete the square: (x − 2)² − 1. The vertex is (2, −1) and the axis is x = 2.",
          why:
            "The vertex sits halfway between the roots, at x = 2. The −1 is the smallest value, because a square cannot be negative.",
        },
        {
          move: "The sketch shows roots 1 and 3, the vertex (2, −1) and arms that open upward.",
          why:
            "A positive x² coefficient turns the arms up. The vertex is then a minimum, and both arms rise.",
        },
      ],
      answer: "Roots 1 and 3, vertex (2, −1), y-intercept 3, opening upward.",
    },
    {
      id: "w2",
      prompt:
        "Find the roots and vertex of y = (x + 2)² − 9.",
      steps: [
        {
          move: "Set y = 0. Then (x + 2)² = 9.",
          why:
            "The completed square isolates the square. Taking both roots then gives the roots.",
        },
        {
          move: "Take both roots: x + 2 = 3 or x + 2 = −3. So x = 1 or x = −5.",
          why:
            "A positive number has two square roots. Taking one loses the left-hand crossing.",
        },
        {
          move: "The vertex is (−2, −9), because the square is zero at x = −2.",
          why:
            "The sign inside the bracket flips for the x-coordinate. The constant outside is the smallest y value.",
        },
      ],
      answer: "Roots 1 and −5; vertex (−2, −9).",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "The vertex of y = (x − 2)² − 1 is (−2, −1).",
      whyItFails:
        "The bracket is zero at x = 2, and not at x = −2. Put x = −2 in and you get (−4)² − 1 = 15, which is far from the minimum. The x-coordinate has the opposite sign to the one inside the bracket.",
      correction:
        "Set the bracket to zero and solve. For (x − 2)² that gives x = 2, and for (x + 2)² it gives x = −2.",
      contrast: {
        wrong: "Vertex at (−2, −1)",
        right: "Vertex at (2, −1)",
      },
    },
    {
      id: "m2",
      belief: "A quadratic with no real roots does not cross the x-axis. So it has no vertex.",
      whyItFails:
        "A vertex is a turning point, and not a root. A parabola that never reaches the x-axis still has a highest or lowest point. For example, y = (x − 1)² + 4 has vertex (1, 4) and no real roots.",
      correction:
        "Find the vertex from the completed square alone. The discriminant tells you about x-intercepts, and nothing about the turning point.",
      contrast: {
        wrong: "No roots means no vertex.",
        right: "No roots means no x-intercepts; the vertex still exists above or below the axis.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Find the roots of y = x² − 5x + 6.",
      hint: "Factorise into two brackets. The numbers multiply to 6 and add to −5.",
      answer: "(x − 2)(x − 3), so the roots are 2 and 3.",
      feedback: {
        correct: "You found the factor pair and set each bracket to zero.",
        incorrect:
          "The factors are (x − 2)(x − 3). The roots are 2 and 3, and not −2 and −3.",
      },
    },
    {
      id: "p2",
      prompt: "Find the vertex of y = (x − 3)² + 2.",
      hint: "The bracket is zero at the x-coordinate. The outside constant is the y-coordinate.",
      answer: "Vertex (3, 2), a minimum.",
      feedback: {
        correct: "You flipped the sign inside the bracket for x and kept the outside constant.",
        incorrect:
          "The bracket is zero at x = 3, and the smallest value is 2. The vertex is (3, 2), and not (−3, 2).",
      },
    },
    {
      id: "p3",
      prompt: "How many times does y = x² + 2x + 5 cross the x-axis?",
      hint: "Work out the discriminant b² − 4ac.",
      answer: "4 − 20 = −16 < 0, so it does not cross the x-axis.",
      feedback: {
        correct: "You used the sign of the discriminant to count the real roots.",
        incorrect:
          "The discriminant is 2² − 4 × 1 × 5 = −16. A negative value means no real roots, so the curve never crosses.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "What are the roots of y = x² − 7x + 12?",
      modelAnswer: "3 and 4",
      marking: [
        "Factorises as (x − 3)(x − 4).",
        "Sets each factor to zero to get 3 and 4.",
      ],
      check: { accepted: ["3 and 4", "3, 4", "x = 3 or x = 4", "4 and 3"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "What is the vertex of y = (x + 4)² − 3?",
      modelAnswer: "(−4, −3)",
      marking: [
        "Sets the bracket x + 4 equal to zero.",
        "Reverses the sign inside the bracket for the x-coordinate and keeps −3 as the y-coordinate.",
      ],
      check: { accepted: ["(-4, -3)", "(−4, −3)", "-4, -3", "−4, −3", "x = -4, y = -3"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain how roots, vertex and y-intercept determine a quadratic's sketch. Use y = x² − 4x + 3 as your example.",
      modelAnswer:
        "The roots 1 and 3 are the x-intercepts. The y-intercept is 3 because substituting x = 0 leaves the constant. Completing the square gives (x − 2)² − 1, so the vertex is (2, −1) and the axis of symmetry is x = 2, halfway between the roots. The positive x² coefficient means the parabola opens upward, so the vertex is a minimum.",
      marking: [
        "Identifies the roots as the x-intercepts.",
        "Uses the completed-square form to locate the vertex and axis.",
        "Uses the sign of the x² coefficient to choose the opening direction.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "How many times does y = x² − 6x + 11 cross the x-axis? Use the discriminant and explain what its sign means.",
      modelAnswer:
        "The discriminant is (−6)² − 4(1)(11) = 36 − 44 = −8. It is negative, so the equation x² − 6x + 11 = 0 has no real roots and the graph does not cross the x-axis.",
      marking: [
        "Computes b² − 4ac = −8.",
        "Interprets a negative discriminant as no real roots.",
        "Connects no real roots to no x-axis crossings.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A ball's height is h = 20t − 5t² metres after t seconds. Find when it hits the ground. Find its maximum height and the time it occurs. Explain how the graph's symmetry checks the answer.",
      whyItTransfers:
        "The lesson sketches a quadratic from its equation. The ball adds a physical domain and asks for the meaning of the roots and vertex, so the learner must interpret the algebra in context and reject a negative time.",
      answer:
        "Set h = 0: 5t(4 − t) = 0, so t = 0 or t = 4. The ball hits the ground at 4 seconds. Completing the square gives 20t − 5t² = −5(t² − 4t) = −5((t − 2)² − 4) = −5(t − 2)² + 20. The vertex is (2, 20), so the maximum height is 20 m at 2 seconds, halfway between the roots.",
      marking: [
        "Sets the height to zero and finds the non-zero root.",
        "Completes the square correctly and identifies the maximum height and time.",
        "Uses the midpoint of the roots as a symmetry check.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What does the sign of the x² coefficient tell you about a parabola?",
      answer:
        "Positive opens upward and has a minimum; negative opens downward and has a maximum.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is the axis of symmetry of y = (x − 3)² + 2?",
      answer: "x = 3, the vertical line through the vertex.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "What does a negative discriminant mean for a quadratic graph?",
      answer:
        "It has no real roots, so the graph does not cross the x-axis.",
      when: "month-later",
    },
  ],
  summary: [
    "The sign of the x² coefficient decides whether the parabola opens upward or downward.",
    "Roots are the x-intercepts; the y-intercept is the constant term.",
    "Completing the square gives the vertex and the axis of symmetry.",
    "The discriminant counts real roots and must agree with the graph's crossings.",
  ],
});

export const MATHS_ALGEBRAIC_FRACTIONS = defineGapLesson({
  conceptId: "algebraic-fractions",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, algebra: simplifying, adding and solving algebraic fractions",
    level: "Key Stage 4, Higher",
    note:
      "Scope cites the published GCSE mathematics subject content for algebraic fractions. The examples are original.",
  },
  objectives: [
    {
      statement:
        "Factorise a numerator or denominator before cancelling common factors in an algebraic fraction.",
      evidence:
        "The learner simplifies (x² − 9)/(x + 3) to x − 3 by factorising the difference of squares and stating the restriction x ≠ −3.",
    },
    {
      statement:
        "Add or subtract algebraic fractions by constructing a common denominator from their factors.",
      evidence:
        "The learner combines 1/x and 1/(x + 1) into (2x + 1)/(x(x + 1)) and states the domain.",
    },
    {
      statement:
        "Solve an equation containing an algebraic fraction by multiplying through, then check for extraneous solutions.",
      evidence:
        "The learner solves 3/(x − 1) = 2 to get x = 2.5 and checks that the denominator is not zero.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["fraction-ops", "algebra-expand"],
    check: [
      {
        id: "d1",
        question: "How do you add 1/2 and 1/3?",
        answer:
          "Use the common denominator 6: 3/6 + 2/6 = 5/6.",
        targets: ["fraction-ops"],
      },
      {
        id: "d2",
        question: "Factorise x² − 9.",
        answer:
          "It is a difference of squares: (x − 3)(x + 3).",
        targets: ["algebra-expand"],
      },
    ],
  },
  introduction: {
    hook:
      "The fraction (x² − 9)/(x + 3) looks hard until the top is factorised. Then it is (x − 3)(x + 3) over (x + 3). The common bracket cancels, and x − 3 is left. One condition stays: x cannot be −3.",
    why:
      "An algebraic fraction is an ordinary fraction with letters. The same rules hold. Factorise before you cancel, and build a common denominator before you add. Multiply through before you solve. The new part is the domain. Cancelling leaves a hole, and multiplying can add a false solution. This lesson keeps both visible.",
  },
  explanation: [
    {
      heading: "Factorise before cancelling",
      paragraphs: [
        "A fraction can shrink only when its top and its bottom share a factor. Take (x² − 9)/(x + 3). The top is a difference of squares. It factorises to (x − 3)(x + 3). Now the bracket x + 3 appears above and below the line. Cancel that shared bracket and x − 3 remains. Many learners try to cancel single letters straight away. That fails. In (x + 2)/3, the x does not divide the 3. You may remove a factor, and never an addend. Test a number to check. Put x = 5 into the original: 16/8 = 2. Put x = 5 into x − 3: the answer is 2 again. The algebra agrees.",
        "The cancelled factor can itself be zero. In the example, x + 3 = 0 when x = −3. The original fraction is then undefined, because its bottom is zero. The simplified form x − 3 gives −6 at x = −3. So the two expressions disagree at that one point. Write x ≠ −3 beside the answer. Cancelling assumes the bracket you remove is not zero. Every cancelled factor needs this check. The check is short and easy to forget. Leaving it out loses a mark in an exam.",
      ],
    },
    {
      heading: "A common denominator is built from factors",
      paragraphs: [
        "Adding fractions needs equal bottoms. For 1/x and 1/(x + 1), the bottoms x and x + 1 differ. Multiply the top and bottom of the first by (x + 1). Multiply the second by x. Now both share the common denominator x(x + 1). Do not add the bottoms to get 2x + 1. That slip is a common exam error. The numerators become (x + 1) and x. Add them and you get 2x + 1. So the sum is (2x + 1)/(x(x + 1)). The answer is one fraction, not two. Keep the bottom factorised, since it may cancel later.",
        "Sometimes the two bottoms already share a factor. Look at 1/(x + 1) and 1/(x + 1)². The smallest common denominator here is (x + 1)². Using (x + 1)³ also works, but it forces extra cancelling later. Factorise each bottom first to see what they share. Then build the smallest denominator that fits. Subtraction follows the same plan. Change the plus to a minus and subtract the numerators. The denominator stays the same throughout.",
      ],
    },
    {
      heading: "Multiplying through can create false solutions",
      paragraphs: [
        "To solve 3/(x − 1) = 2, first note that x cannot equal 1. Then multiply both sides by x − 1. The left side becomes 3. The right side becomes 2(x − 1). So 3 = 2x − 2, which gives x = 2.5. Check the candidate in the original: 3/(2.5 − 1) = 3/1.5 = 2. The answer works. Multiplying through assumes x ≠ 1, and this candidate satisfies that condition.",
        "Some equations give a candidate that fails. Consider x/(x − 2) = 2/(x − 2). Cross multiplying gives x = 2. But x = 2 makes both bottoms zero. The original equation has no value there. Such a candidate is extraneous, and it must be rejected. So this equation has no solution at all. Checking every candidate in the original catches this. Checking only the cleared equation would not, because that step removed the hole.",
        "Dividing by a fraction means multiplying by its reciprocal. Take x/(x − 2) divided by 3/(x − 2). Flip the second fraction and multiply. Then x/(x − 2) × (x − 2)/3 = x/3 for x ≠ 2. Two jobs look alike but differ. Simplifying keeps an expression; solving finds a value. Simplifying cancels factors; solving multiplies through. Both need the forbidden values listed first. Then the final answer carries the condition the algebra created.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x is the variable, with no unit; squared means times itself. The simplification shows (x² − 9)/(x + 3) = (x − 3)(x + 3)/(x + 3) = x − 3, but x ≠ −3.",
      notation: "(x² − 9)/(x + 3) = (x − 3)(x + 3)/(x + 3) = x − 3, x ≠ −3",
      caption:
        "The simplified expression is x − 3, but the original fraction has a hole at x = −3. The value is undefined there, so the restriction travels with the answer.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x is the variable, with no unit. The rule shows 1/x + 1/(x + 1) = (x + 1 + x)/(x(x + 1)) = (2x + 1)/(x(x + 1)), using the common bottom x(x + 1).",
      notation: "1/x + 1/(x + 1) = (x + 1 + x)/(x(x + 1)) = (2x + 1)/(x(x + 1))",
      caption:
        "Each numerator is multiplied by the factor its own bottom lacks. Then the numerators add over one bottom. The answer is one fraction, and not a sum of two fractions.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x is the unknown number, with no unit. The equation gives 3/(x − 1) = 2, then 3 = 2(x − 1), so x = 2.5, provided x ≠ 1 because the bottom cannot be zero.",
      notation: "3/(x − 1) = 2 ⇒ 3 = 2(x − 1) ⇒ x = 2.5, x ≠ 1",
      caption:
        "The solution 2.5 does not make the bottom zero, so it is valid. A candidate equal to 1 would leave the bottom at zero and would be rejected.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Simplify (x² − 9)/(x + 3), stating any restriction.",
      steps: [
        {
          move: "Factorise the top as a difference of squares: (x − 3)(x + 3).",
          why:
            "The top has no common factor until it is a product. The pattern gives the two brackets at once.",
        },
        {
          move: "Cancel the common factor x + 3. The answer is x − 3.",
          why:
            "The same bracket sits above and below, so it divides to 1. That holds only where the bracket is not zero.",
        },
        {
          move: "State x ≠ −3, because the original bottom is zero there.",
          why:
            "The simplified form has a value at −3, and the original does not. The restriction records the original domain.",
        },
      ],
      answer: "x − 3, with x ≠ −3.",
    },
    {
      id: "w2",
      prompt: "Write 1/x + 1/(x + 1) as a single fraction.",
      steps: [
        {
          move: "The common denominator is x(x + 1), the product of the distinct factors.",
          why:
            "Each bottom is missing the other factor. Multiplying by it makes the two bottoms equal.",
        },
        {
          move: "Rewrite each fraction: (x + 1)/(x(x + 1)) + x/(x(x + 1)).",
          why:
            "The first numerator takes the factor x + 1, and the second takes x. The bottoms now match.",
        },
        {
          move: "Add the numerators: x + 1 + x = 2x + 1. The result is (2x + 1)/(x(x + 1)).",
          why:
            "Only the numerators add, and the common bottom stays. The value is undefined at x = 0 and x = −1.",
        },
      ],
      answer: "(2x + 1)/(x(x + 1)), with x ≠ 0 and x ≠ −1.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "(x² − 9)/(x + 3) simplifies to x − 3 by cancelling the 9 and the 3.",
      whyItFails:
        "Terms do not cancel, and factors do. The top factorises to (x − 3)(x + 3). The common factor is the bracket x + 3, and not the number 3. At x = 1 the fraction is −2, and x − 3 is also −2. Cancelling 9 with 3 gives 1/3 − 3, which is not −2.",
      correction:
        "Factorise the top and the bottom completely, then cancel whole factors. Never cancel a term across a plus or a minus sign.",
      contrast: {
        wrong: "(x² − 9)/(x + 3) = x²/3 − 3",
        right: "(x² − 9)/(x + 3) = x − 3, x ≠ −3",
      },
    },
    {
      id: "m2",
      belief: "Multiplying both sides of an equation by a denominator cannot change the solution set.",
      whyItFails:
        "The factor you multiply by can be zero. That can add a value the original cannot take. Multiply by x − 2, and x = 2 can appear as a candidate. The original fraction may have a zero bottom there. Then the new equation is not equivalent at that point.",
      correction:
        "List the values that make each bottom zero, then solve. Reject any candidate in that list, and check in the original equation.",
      contrast: {
        wrong: "Multiply by x − 2 and accept every solution.",
        right: "Multiply by x − 2, solve, then reject x = 2 because the original is undefined there.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Simplify (x² − 4)/(x − 2).",
      hint: "Factorise the top as a difference of squares.",
      answer: "x + 2, with x ≠ 2.",
      feedback: {
        correct: "You factorised, cancelled the whole factor and stated the restriction.",
        incorrect:
          "The top is (x − 2)(x + 2), so the fraction is x + 2 for x ≠ 2. Do not cancel the 4 and the 2 on their own.",
      },
    },
    {
      id: "p2",
      prompt: "Write 1/x + 1/(x − 1) as one fraction.",
      hint: "The common denominator is x(x − 1).",
      answer: "(2x − 1)/(x(x − 1)), with x ≠ 0, 1.",
      feedback: {
        correct: "You built the common denominator and added the numerators.",
        incorrect:
          "The numerators are (x − 1) and x, so the top is 2x − 1. The bottom is x(x − 1), and not x + (x − 1).",
      },
    },
    {
      id: "p3",
      prompt: "Solve 4/(x + 2) = 2 and check the domain.",
      hint: "Multiply both sides by x + 2, then check that the answer is not −2.",
      answer: "4 = 2(x + 2), so x = 0. The denominator is 2, so the solution is valid.",
      feedback: {
        correct: "You solved the cleared equation and checked the bottom.",
        incorrect:
          "Multiplying gives 4 = 2x + 4, so x = 0. The bottom at x = 0 is 2, so the answer is valid.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Simplify (x² − 16)/(x + 4), stating the restriction.",
      modelAnswer: "x − 4, x ≠ −4",
      marking: [
        "Factorises the numerator as (x − 4)(x + 4).",
        "Cancels the common factor and excludes x = −4.",
      ],
      check: {
        accepted: [
          "x - 4, x ≠ -4",
          "x − 4, x ≠ −4",
          "x-4, x≠-4",
          "x−4, x≠−4",
        ],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Write 1/x + 1/(x − 2) as a single fraction. State the values that must be excluded.",
      modelAnswer: "(2x − 2)/(x(x − 2)), x ≠ 0, x ≠ 2",
      marking: [
        "Uses the common denominator x(x − 2).",
        "Adds the numerators to get 2x − 2.",
        "States both excluded values, x = 0 and x = 2.",
      ],
      check: {
        accepted: [ "(2x − 2)/(x(x − 2)), x ≠ 0, x ≠ 2", "(2x-2)/(x(x-2)), x≠0, x≠2",
          "(2x - 2)/(x(x - 2)), x ≠ 0, 2",
          "(2x − 2)/(x(x − 2)), x ≠ 0, 2",
          "(2x-2)/(x(x-2)), x≠0, x≠2",
          "(2x−2)/(x(x−2)), x≠0, x≠2",
          "2(x - 1)/(x(x - 2)), x ≠ 0, 2",
          "2(x − 1)/(x(x − 2)), x ≠ 0, 2",
        ],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why cancelling a common factor can create a domain restriction. Explain why a solution from multiplying by a denominator must be checked.",
      modelAnswer:
        "Cancelling removes a factor that may be zero. The simplified expression is defined at that value, but the original fraction is not, so the value must be excluded. Multiplying an equation by a denominator can introduce a candidate that makes the denominator zero; the cleared equation is not equivalent there. Both issues are handled by recording the excluded values and checking candidates in the original equation.",
      marking: [
        "Explains that the cancelled factor can be zero.",
        "States that the original expression is undefined at that value.",
        "Connects multiplication by a denominator to extraneous candidates and checking.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Solve x/(x − 2) = 2/(x − 2). State the domain first, then check the candidate in the original equation. Explain why the equation has no solution.",
      modelAnswer:
        "The domain excludes x = 2, because the denominator x − 2 would be zero. Multiplying both sides by x − 2 gives x = 2. This candidate satisfies the cleared equation, but it is excluded from the domain and makes the original fractions undefined. Substituting x = 2 into the original gives 2/0 = 2/0, which is undefined, not true. The only candidate is extraneous, so the equation has no solution; the solution set is empty.",
      marking: [
        "States x ≠ 2 from the denominator before solving (1 mark).",
        "Multiplies through to get x = 2 (1 mark).",
        "Rejects x = 2 because it makes the original denominator zero (1 mark).",
        "Concludes that there is no solution, rather than reporting x = 2 (1 mark).",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A rate model gives the time for a journey as t = 120/(v − 5), where v is the speed in km/h. Explain the domain restriction. Find the speed that gives t = 3 hours. Explain why v = 5 is not a solution.",
      whyItTransfers:
        "The lesson simplifies and solves algebraic fractions. The rate model gives the restriction a physical meaning (zero denominator means division by zero speed difference), so the learner must connect the algebra to the context and check the solution.",
      answer:
        "The denominator cannot be zero, so v ≠ 5. Set 120/(v − 5) = 3: 120 = 3(v − 5), so v − 5 = 40 and v = 45 km/h. At v = 5 the model divides by zero and has no finite time; the expression grows without bound as v approaches 5, which is a breakdown of the model, not a journey time.",
      marking: [
        "States v ≠ 5 and explains the zero denominator.",
        "Solves the equation to get 45 km/h.",
        "Explains that v = 5 makes the model undefined rather than giving a finite time.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What must you do before cancelling terms in an algebraic fraction?",
      answer: "Factorise the numerator and denominator completely.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is the common denominator of 1/(x + 1) and 1/(x + 1)²?",
      answer: "(x + 1)², because it already contains the first denominator as a factor.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why can multiplying by a denominator introduce a false solution?",
      answer:
        "The multiplier can be zero at a candidate value, making the original fraction undefined while the cleared equation still holds.",
      when: "month-later",
    },
  ],
  summary: [
    "Factorise before cancelling; cancel whole factors, never individual terms.",
    "Record the values that make a denominator zero and exclude them from the domain.",
    "Build a common denominator from the distinct factors when adding or subtracting.",
    "After multiplying through an equation, check candidates in the original to reject extraneous solutions.",
  ],
});

export const MATHS_ITERATION = defineGapLesson({
  conceptId: "iteration",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, algebra: iterative methods for solving equations",
    level: "Key Stage 4, Higher",
    note:
      "Scope cites the published GCSE mathematics subject content for numerical iteration. The examples are original.",
  },
  objectives: [
    {
      statement:
        "Use a rearrangement x = g(x) to generate a sequence of approximations from a starting value.",
      evidence:
        "Starting from x₀ = 1 with xₙ₊₁ = (xₙ + 5)/2, the learner computes x₁ = 3 and x₂ = 4.",
    },
    {
      statement:
        "Explain what convergence means and how to recognise it from successive values.",
      evidence:
        "The learner states that the values settle toward a limit when the differences shrink, and distinguishes that from oscillation or divergence.",
    },
    {
      statement:
        "Use iteration to solve an equation to a stated accuracy and check the result by substitution.",
      evidence:
        "The learner iterates to a root of x³ + x = 20 and verifies the final value in the original equation rather than only in the rearrangement.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["quadratics", "functions"],
    check: [
      {
        id: "d1",
        question: "What is a function, and what does f(3) mean?",
        answer:
          "A function maps an input to one output; f(3) is the output when the input is 3.",
        targets: ["functions"],
      },
      {
        id: "d2",
        question: "Why can some equations not be solved by factorising?",
        answer:
          "They may have no rational roots or no simple factorisation, so numerical methods approximate the solution instead.",
        targets: ["quadratics"],
      },
    ],
  },
  introduction: {
    hook:
      "A calculator's solve button does not factorise. It starts with a guess, applies a rule, and feeds the result back in. It repeats until the digits stop changing. The method is short enough to do by hand for a few steps.",
    why:
      "Iteration is number work, and not symbol work. The equation is rewritten as x = g(x), and each output becomes the next input. A good rearrangement closes in fast. A poor one drifts away, even when the root is the same. This lesson starts with a simple rule, so convergence is visible.",
  },
  explanation: [
    {
      heading: "A rearrangement turns a root into a fixed point",
      paragraphs: [
        "Some equations cannot be neatly solved by factorising. Iteration offers a way to approximate their roots. First, rewrite the equation in the form x = g(x). For x³ + x = 20, one rewrite is x = ∛(20 − x). The right-hand side is the rule g. A root of the original makes both sides equal. At that point the input matches the output. Such a value is called a fixed point of g. Then feed each answer back in as the next input. The rule g is any rearrangement with x alone on the left.",
        "The notation xₙ₊₁ = g(xₙ) marks the step number. A small number beside x is a step label. It is not a power. Start with x₀, a chosen starting value. Then x₁ = g(x₀) and x₂ = g(x₁). Pick the rearrangement with care. One valid form is x = (x + 2)/x. Another valid form is x = x² − 2. Both rearrange x² − x − 2 = 0. Yet one can close in while the other moves away. Near the root 2, the second has a gradient of 4. A gap there is multiplied by about four each step. So a start near 2 is pushed away. A stable form is part of the method, not an optional extra.",
      ],
    },
    {
      heading: "Convergence is a shrinking gap",
      paragraphs: [
        "Start with x₀ = 1 and use xₙ₊₁ = (xₙ + 5)/2. The values go 1, 3, 4, 4.5, 4.75 and so on. The gaps are 2, 1, 0.5 and 0.25. Each gap is half the gap before it. The sequence settles toward the fixed point 5. A sequence like this is said to converge. The rule has gradient 1/2, and its size is below one. That is why every step shrinks the gap. This rule assumes the gradient stays below one in size near the root.",
        "Other sequences behave badly. A poor rearrangement makes the gaps grow. The values then run away from the root. That behaviour is called divergence. Some rules swing between two values forever. That is oscillation, and it never settles. Test a few steps before you trust a rule. Watch the gaps rather than one value alone. A single quiet step can still be the start of a drift. Write down every value so you can see the pattern.",
      ],
    },
    {
      heading: "Accuracy and checking",
      paragraphs: [
        "An iteration gives an approximation, so report it to the accuracy asked. Stop when two successive values round to the same answer. Then state your answer to that many decimal places. Always check the final value in the original equation. Substitute it into x³ + x = 20 and find the residual. A value may satisfy the rearrangement and fail the original. A rounding slip or a different fixed point can do that. Replace the value and run another step if the residual looks large. Round only at the end, and keep extra digits while you work.",
        "Your starting value decides which root you find. A rule can have more than one fixed point. A sketch or a sign change shows where the root lies. Pick a start on the correct side of it. For x³ + x = 20, x₀ = 2 gives x₁ ≈ 2.621. Then x₂ ≈ 2.590 and x₃ ≈ 2.592. The values have settled near 2.59. Check it: 2.59³ + 2.59 ≈ 19.96. That is close to 20, and 2.59 is the root to two decimal places. Keep a short table of step number and value. The table shows convergence or divergence early. Iteration refines a guess, and it does not replace understanding.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "g, x and xₙ are the rule (x + 5)/2, input and current term, all numbers with no unit. The rule says the next term is g(xₙ), and at the fixed point x = g(x).",
      notation: "xₙ₊₁ = g(xₙ); at the limit, x = g(x)",
      caption:
        "For g(x) = (x + 5)/2, starting at x = 1 gives 1, 3, 4, 4.5, 4.75 and on toward 5. Each value is the previous one plus five, halved, and the gaps shrink every time.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "xₙ is the current guess, a number with no unit. The iteration xₙ₊₁ = ∛(20 − xₙ) gives the next guess from the cube root of 20 minus xₙ; it settles near 2.59.",
      notation: "xₙ₊₁ = ∛(20 − xₙ)",
      caption:
        "Start at 2 and the values are about 2.621, then 2.590, then 2.592. They settle near 2.59, and the exact value is not a simple surd. The last two values agree to two decimal places. That is the accuracy this run aimed at.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "g and x are the rule (x + 5)/2 and input, both numbers with no unit. The graph shows the fixed point where g(x) = x, at x = 5.",
      notation: "g(x) = (x + 5)/2; fixed point at x = 5",
      caption:
        "The graph of g and the line through (0, 0) and (5, 5) cross at x = 5. Starting at 1, every step moves closer to that crossing. The crossing is the fixed point, because input and output agree there.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Use xₙ₊₁ = (xₙ + 5)/2 with x₀ = 1 to find x₁ and x₂.",
      steps: [
        {
          move: "Put x₀ = 1: x₁ = (1 + 5)/2 = 3.",
          why:
            "The output of the rule becomes the next input. The small number marks the step, and not a power.",
        },
        {
          move: "Put x₁ = 3: x₂ = (3 + 5)/2 = 4.",
          why:
            "The same rule runs on the new value. Each term depends on the one before it.",
        },
        {
          move: "The values rise toward 5, where x = (x + 5)/2 holds.",
          why:
            "Solving the fixed-point equation gives x = 5. The gap halves at each step, so the values close in.",
        },
      ],
      answer: "x₁ = 3 and x₂ = 4, approaching the fixed point 5.",
    },
    {
      id: "w2",
      prompt:
        "Use xₙ₊₁ = ∛(20 − xₙ) from x₀ = 2 to find x₁ and x₂, and comment on convergence.",
      steps: [
        {
          move: "x₁ = ∛(20 − 2) = ∛18 ≈ 2.621.",
          why:
            "The starting value goes into the rule. The cube root undoes a cube, which is why it isolates x.",
        },
        {
          move: "x₂ = ∛(20 − 2.621) = ∛17.379 ≈ 2.590.",
          why:
            "The second value uses the first. The change from 2.621 to 2.590 is smaller than the first step.",
        },
        {
          move: "The values settle near 2.59, so the iteration looks convergent.",
          why:
            "Shrinking gaps are the practical sign. Check the answer in x³ + x = 20.",
        },
      ],
      answer: "x₁ ≈ 2.621 and x₂ ≈ 2.590, converging near 2.59.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Any rearrangement of an equation will converge to its root.",
      whyItFails:
        "Convergence depends on how the rule behaves near the fixed point. Some rules move away from the root, and some swing between two values. The equation is the same at the root. The iteration is a process, though, and processes differ in stability.",
      correction:
        "Run several steps and watch the gaps. If they grow or swing, choose another rearrangement or a better start.",
      contrast: {
        wrong: "The rearrangement is algebraically correct, so it must converge.",
        right: "The rearrangement is correct at the root, but its iteration may still diverge.",
      },
    },
    {
      id: "m2",
      belief: "Two successive values that round to the same number prove the answer is exact.",
      whyItFails:
        "Rounding can hide a small error that keeps growing. A slow iteration can show the same rounded value while the true value still moves. Agreement shows stability at the displayed precision, and not exactness.",
      correction:
        "Substitute the value into the original equation and state the accuracy. Stop when the change is smaller than the tolerance you need.",
      contrast: {
        wrong: "The calculator shows 2.59 twice, so 2.59 is exact.",
        right: "The values agree to two decimal places; check the residual in the original equation.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "For xₙ₊₁ = (xₙ + 3)/2 with x₀ = 1, find x₁ and x₂.",
      hint: "Put in the previous value at each step, and not the first one.",
      answer: "x₁ = 2 and x₂ = 2.5.",
      feedback: {
        correct: "You fed each output back into the rule.",
        incorrect:
          "x₁ = (1 + 3)/2 = 2, and then x₂ = (2 + 3)/2 = 2.5. Do not reuse x₀ for the second step.",
      },
    },
    {
      id: "p2",
      prompt: "What does it mean for an iteration to converge?",
      hint: "Look at the gaps between one value and the next.",
      answer:
        "The successive values approach a fixed limit, with the differences shrinking toward zero.",
      feedback: {
        correct: "You described convergence as a limit, and not as one steady value.",
        incorrect:
          "Convergence means the values settle toward a limit. The gaps shrink and approach zero.",
      },
    },
    {
      id: "p3",
      prompt: "Why should an iterative solution be checked in the original equation?",
      hint: "The rule can have several fixed points, and arithmetic can slip.",
      answer:
        "The iteration may converge to a different root or accumulate a slip; substituting into the original confirms it satisfies the equation asked.",
      feedback: {
        correct: "You treated the iteration as an approximation that needs a check.",
        incorrect:
          "A fixed point should solve the original. Rounding and several roots mean the final value still goes back in.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "For xₙ₊₁ = (xₙ + 7)/2 with x₀ = 1, what is x₁?",
      modelAnswer: "4",
      marking: [
        "Substitutes x₀ = 1 into the rearrangement.",
        "Computes (1 + 7)/2 = 4.",
      ],
      check: { accepted: ["4", "four"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Using the same iteration xₙ₊₁ = (xₙ + 7)/2 and x₁ = 4, what is x₂?",
      modelAnswer: "5.5",
      marking: [
        "Uses x₁ = 4, not x₀, in the next step.",
        "Computes (4 + 7)/2 = 5.5.",
      ],
      check: { accepted: ["5.5", "5.50", "eleven halves", "11/2"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain what convergence means for an iteration. Explain why a rearrangement can fail to converge. It can still have the same root.",
      modelAnswer:
        "Convergence means successive values approach a fixed limit, with the differences shrinking. A rearrangement has the same root, but the iteration's behaviour depends on how the function g moves a value near the root. If the gradient of g is too large in magnitude, the gap grows or oscillates instead of shrinking, so the sequence diverges even though the fixed point exists.",
      marking: [
        "Defines convergence as approaching a limit with shrinking differences.",
        "Distinguishes algebraic equivalence at the root from the iteration's stability.",
        "Explains that the behaviour of the rearrangement near the root controls convergence.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Use xₙ₊₁ = ∛(20 − xₙ) from x₀ = 2. Solve x³ + x = 20 to two decimal places. Show your successive values. Check the final value in the original equation.",
      modelAnswer:
        "x₁ = ∛18 ≈ 2.621, x₂ = ∛(20 − 2.621) ≈ 2.590, x₃ ≈ 2.592. The values have settled, so x ≈ 2.59 to two decimal places. Check: 2.592³ + 2.592 ≈ 20.006, close to 20; using 2.59 gives 19.964, which is within the rounding interval. The answer satisfies the original equation to the stated accuracy.",
      marking: [
        "Generates at least three successive values using the previous value each time.",
        "Rounds the settled value to 2.59 and states the accuracy.",
        "Substitutes the approximation into x³ + x and shows the residual is consistent with two-decimal-place accuracy.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A population model uses pₙ₊₁ = 1.8pₙ(1 − pₙ/1000). Starting from 100, compute two steps and explain whether the population appears to be settling or changing rapidly. What does this show about iteration in a non-linear model?",
      whyItTransfers:
        "The lesson iterates a convergent linear rearrangement. The population model is non-linear and can oscillate or become chaotic, so the learner must compute carefully and interpret the sequence rather than assume convergence.",
      answer:
        "p₁ = 1.8 × 100 × (1 − 0.1) = 162. p₂ = 1.8 × 162 × (1 − 0.162) = 244.4 (approximately). The population is growing quickly, not settling; two steps are not enough to identify a long-term pattern, and non-linear iterations can converge, oscillate or behave chaotically depending on the parameter.",
      marking: [
        "Computes p₁ = 162 and p₂ ≈ 244.4.",
        "Observes that the values are changing rapidly rather than converging.",
        "Explains that non-linear iteration can have several behaviours, so more steps or analysis are needed.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What is a fixed point of an iteration?",
      answer: "A value x such that x = g(x), so the next value is the same.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is a practical sign that an iteration is converging?",
      answer: "Successive values get closer and their differences shrink.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why can two rearrangements of the same equation behave differently?",
      answer:
        "They define different functions g, whose behaviour near the root determines whether the iteration contracts or diverges.",
      when: "month-later",
    },
  ],
  summary: [
    "An iteration rewrites an equation as x = g(x) and feeds each output back as the next input.",
    "A fixed point of g is a root of the original equation.",
    "Convergence means successive values approach a limit; divergence or oscillation means the rearrangement is unsuitable.",
    "Check the final approximation in the original equation and report it to the required accuracy.",
  ],
});
