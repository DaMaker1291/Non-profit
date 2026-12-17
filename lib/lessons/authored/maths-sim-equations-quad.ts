import type { AuthoredLesson } from "../../lesson-contract";

// A LINE AND A CURVE CAN MEET TWICE, ONCE, OR NOT AT ALL.
//
// The algebra is substitution, which the learner already owns from simultaneous
// linear equations. The new idea is that substituting a linear expression into a
// quadratic produces a quadratic in one unknown, and that its roots are the
// x-coordinates of the intersections — not yet the points. The lesson keeps the
// graph and the discriminant beside the algebra so "two roots", "one repeated
// root" and "no real root" are three visible geometric cases rather than three
// formula outcomes. The worked examples deliberately include a tangent and a
// miss, because a learner who only ever sees two crossings starts believing that
// two is guaranteed.
export const MATHS_SIM_EQUATIONS_QUAD: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "sim-equations-quad",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, algebra: simultaneous equations with one linear and one quadratic equation; line–curve intersection",
    level: "Key Stage 4 to GCSE Higher",
    note:
      "Scope cited against the published GCSE mathematics subject content. All explanations, examples, practice, assessment and the break-even transfer are original. No specification, textbook or examination text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Solve a linear–quadratic pair by substituting the linear expression into the quadratic and forming a quadratic in one unknown.",
      evidence:
        "The learner turns y = x + 3 and y = x² + 1 into x + 3 = x² + 1, rearranges to x² − x − 2 = 0, factorises it and obtains both x-values.",
    },
    {
      statement:
        "Turn each x-value into a coordinate pair by substituting into the line, and check both pairs in both original equations.",
      evidence:
        "The learner reports (2, 5) and (−1, 2) for that pair, substitutes each point into both equations, and does not stop at x = 2 and x = −1.",
    },
    {
      statement:
        "Use the discriminant or the graph to distinguish two intersections, one tangent intersection and no real intersection.",
      evidence:
        "The learner explains that a positive discriminant gives two points, zero gives one repeated point, and a negative discriminant gives no real point.",
    },
    {
      statement:
        "Avoid losing a root when the substituted equation has a common factor, and avoid pairing an x-value with the wrong y-value.",
      evidence:
        "The learner factorises x² − x = 0 as x(x − 1) = 0 rather than dividing by x, and pairs each x with the y from the same line.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["quadratics", "simultaneous"],
    check: [
      {
        id: "d1",
        question: "Solve x² − 5x + 6 = 0 by factorising.",
        answer:
          "x² − 5x + 6 = (x − 2)(x − 3), so x = 2 or x = 3. A product is zero when either factor is zero.",
        targets: ["quadratics"],
      },
      {
        id: "d2",
        question: "Solve the simultaneous equations y = x + 3 and y = 2x − 1.",
        answer:
          "Both expressions equal y, so x + 3 = 2x − 1. Then 4 = x, and y = 7. The solution is (4, 7).",
        targets: ["simultaneous"],
      },
      {
        id: "d3",
        question: "What does the discriminant b² − 4ac tell you about a quadratic?",
        answer:
          "It tells you how many real roots there are: positive gives two, zero gives one repeated root, and negative gives no real roots.",
        targets: ["quadratics"],
      },
    ],
  },

  introduction: {
    hook:
      "A ramp is a straight line: y = x + 3. A curved bank is a parabola: y = x² + 1. The two surfaces meet where both equations are true. Set them equal: x + 3 = x² + 1. Rearranging gives x² − x − 2 = 0. The roots are x = 2 and x = −1. The matching points are (2, 5) and (−1, 2). The line crossed the curve twice. Change the ramp's height and you can get one touching point, or none.",
    why:
      "Two lines meet once, never, or everywhere. A line and a quadratic meet twice at most. The algebra is the same substitution as before. The new part is the quadratic that comes out. Its discriminant and its graph decide how many points are real. This is also the algebra behind break-even. A linear cost meets a quadratic revenue, and both roots matter.",
  },

  explanation: [
    {
      heading: "Substitution turns two equations into one quadratic",
      paragraphs: [
        "Rearrange the line, because it has no squared term. If the line is y = x + 3, put x + 3 in place of y. Then x + 3 = x² + 1. The y has gone. What is left is a quadratic in x.",
        "Collect every term on one side before you solve. x + 3 = x² + 1 becomes x² − x − 2 = 0. A quadratic must equal zero before you factorise it. Subtract x and 3 from both sides. Every term changes, not just the first.",
        "Factorising gives (x − 2)(x + 1) = 0. So x = 2 or x = −1. These are the x-coordinates of the crossings. They are not the final answer. A point on a graph has two coordinates.",
      ],
    },
    {
      heading: "Each x becomes a point through the line",
      paragraphs: [
        "Put each x into the simpler equation, which is the line. For x = 2, y = 2 + 3 = 5. That gives (2, 5). For x = −1, y = −1 + 3 = 2. That gives (−1, 2).",
        "Pair each value with its own x. (2, 5) uses the root x = 2. It is not (2, 2) or (−1, 5). Write x = 2 → y = 5 and x = −1 → y = 2. That keeps each pair together.",
        "Check each point in both original equations. For (2, 5): 5 = 2 + 3 and 5 = 2² + 1 = 5. For (−1, 2): 2 = −1 + 3 and 2 = (−1)² + 1 = 2. The check catches a sign error or a lost root. A point on the line alone is not a crossing.",
      ],
    },
    {
      heading: "The discriminant counts the crossings",
      paragraphs: [
        "A line and a quadratic cross twice, touch once, or miss. After substitution, the discriminant b² − 4ac reports which case is real. In x² − x − 2 = 0, it is (−1)² − 4(1)(−2) = 9. A positive value means two distinct roots, so two crossing points.",
        "If the discriminant is zero, the quadratic has one repeated root. The line then touches the curve at one point. The line is a tangent. For y = 2x − 3 and y = x² − 4x + 6, you get x² − 6x + 9 = 0. The discriminant is 36 − 36 = 0. The root is x = 3, so the only point is (3, 3).",
        "If the discriminant is negative, there are no real roots. The line never meets the curve. For y = x + 1 and y = x² + 2, you get x² − x + 1 = 0. The discriminant is 1 − 4 = −3. The line sits below the parabola with a gap. The algebra and the picture agree.",
      ],
    },
    {
      heading: "Do not lose a root by dividing",
      paragraphs: [
        "Some substitutions give a quadratic with no constant term. For y = x and y = x², you get x = x², so x² − x = 0. Factorise: x(x − 1) = 0. So x = 0 or x = 1. The points are (0, 0) and (1, 1).",
        "Dividing both sides by x leaves x = 1 only. That deletes the crossing at (0, 0). Dividing by a variable is safe only when it cannot be zero. Here x = 0 is one of the answers. Move every term to one side and factorise.",
        "A repeated root is not a lost root. (x − 3)² = 0 has two equal roots, x = 3 and x = 3. Those describe one point. Counting two roots and expecting two points confuses the count with the picture.",
      ],
    },
    {
      heading: "Read the answer as a statement about the graph",
      paragraphs: [
        "Each solution is a point on both graphs. Two points mean the line cuts the parabola twice. One point means it is tangent. No real point means the line misses. The discriminant tells you the count before you solve.",
        "A line cannot cut a parabola three times. Substitution gives a quadratic, and a quadratic has at most two real roots. That is an argument from the equation, not from the picture. It also explains why a higher curve can give more crossings.",
        "In a modelling question, the coordinates need meaning. Suppose x is time and y is height. A negative x may be outside the real situation. Reject that root with a reason. Rejecting a root is not the same as losing one. The algebra found it, and the context ruled it out.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x, y are coordinates (no unit). Equations say y = x + 3 meets y = x² + 1 where x² − x − 2 = 0, so x = 2 or x = −1; squared means times itself.",
      notation:
        "y = x + 3 and y = x² + 1  →  x + 3 = x² + 1  →  x² − x − 2 = 0  →  (x − 2)(x + 1) = 0  →  x = 2 or x = −1",
      caption:
        "The line is y = x + 3 and the curve is y = x² + 1. Together they give x² − x − 2 = 0. The points are (2, 5) and (−1, 2), and each pair fits both equations.",
    },
    {
      id: "r2",
      kind: "maths.graph",
      body:
        "a, b, c are coefficients (no unit); the discriminant is b² − 4ac, where b² means b times itself. The rule says a positive discriminant gives two intersection points, zero gives one tangent point, and negative gives none.",
      notation:
        "b² − 4ac > 0: two points   ·   b² − 4ac = 0: one tangent point   ·   b² − 4ac < 0: no real point",
      caption:
        "For y = x + 3 and y = x² + 1 the rearranged quadratic has discriminant 9. A positive value gives two points. Zero gives one tangent point, and a negative value gives no real point at all.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x is the unknown coordinate, with no unit. The equations say y = x and y = x² meet where x² − x = 0, so x = 0 or x = 1; squared means times itself.",
      notation: "x = x²  →  x² − x = 0  →  x(x − 1) = 0  →  x = 0 or x = 1  →  (0, 0) and (1, 1)",
      caption:
        "For y = x and y = x² the substitution gives x² − x = 0. Factorising gives x(x − 1) = 0, so x = 0 or x = 1. The points are (0, 0) and (1, 1), and dividing by x deletes the origin.",
    },
    {
      id: "r4",
      kind: "maths.proof",
      body:
        "x is the unknown coordinate, with no unit. The diagram shows that substituting a line into a quadratic gives a quadratic in x with at most two real roots, so a line and a parabola meet at most twice.",
      notation:
        "line into quadratic  →  quadratic in x  →  at most two real roots  →  at most two intersection points",
      caption:
        "A line into a quadratic gives a quadratic in x. It has at most two real roots. So a line and a parabola cannot meet three times. The equation explains the limit, and the picture only shows it.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Solve y = x + 3 and y = x² + 1.",
      steps: [
        {
          move: "Substitute x + 3 for y in the curve: x + 3 = x² + 1.",
          why:
            "Both expressions equal y, so they equal each other. This removes y and leaves one unknown.",
        },
        {
          move: "Collect every term on one side: x² − x − 2 = 0.",
          why:
            "A quadratic must equal zero before you factorise. Subtract x and 3 from both sides.",
        },
        {
          move: "Factorise: (x − 2)(x + 1) = 0, so x = 2 or x = −1.",
          why:
            "A product is zero only when one factor is zero. Each factor gives a possible x.",
        },
        {
          move: "Put each x into the line. x = 2 gives y = 5. x = −1 gives y = 2.",
          why:
            "A crossing is a point, not an x-value. The line gives its y with less work.",
        },
        {
          move: "Check both points in both equations: (2, 5) and (−1, 2) both fit.",
          why:
            "The check catches a pairing error or a sign error. Both equations must hold for each point.",
        },
      ],
      answer: "(2, 5) and (−1, 2)",
    },
    {
      id: "w2",
      prompt: "Solve y = 2x − 3 and y = x² − 4x + 6. Explain why there is only one intersection.",
      steps: [
        {
          move: "Substitute 2x − 3 for y: 2x − 3 = x² − 4x + 6.",
          why:
            "The line is already in y = ... form. It can replace y in the curve directly.",
        },
        {
          move: "Rearrange: x² − 6x + 9 = 0.",
          why:
            "Subtract 2x and add 3 on both sides. Then combine the like terms.",
        },
        {
          move: "Factorise: (x − 3)² = 0, so x = 3 is a repeated root.",
          why:
            "A repeated root counts one x-value twice. It does not give two different points.",
        },
        {
          move: "The line gives y = 2(3) − 3 = 3, so the only point is (3, 3).",
          why:
            "The discriminant is zero, so the line touches the curve. The check is 3 = 2(3) − 3 and 3 = 3² − 4(3) + 6.",
        },
      ],
      answer: "(3, 3), a tangent point with a repeated root",
    },
    {
      id: "w3",
      prompt: "Solve y = x + 1 and y = x² + 2. What does the result tell you about the graphs?",
      steps: [
        {
          move: "Substitute: x + 1 = x² + 2.",
          why:
            "The linear expression replaces y in the curve. One unknown is left.",
        },
        {
          move: "Rearrange: x² − x + 1 = 0.",
          why:
            "Subtract x and 1 from both sides, so the quadratic equals zero.",
        },
        {
          move: "Find the discriminant: (−1)² − 4(1)(1) = 1 − 4 = −3.",
          why:
            "A negative discriminant means no real roots. There is no real x to pair with a y.",
        },
        {
          move: "There is no real crossing: the discriminant is −3, so the graphs never meet.",
          why:
            "No real root is a geometric answer. It is not a failure to finish.",
        },
      ],
      answer: "No real intersection; the discriminant is −3",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "The x-values are the final answer, and the y-values are optional.",
      whyItFails:
        "A crossing is a point, and a point has two coordinates. x = 2 and x = −1 alone describe vertical lines. They are not the crossings of y = x + 3 and y = x² + 1. The points are (2, 5) and (−1, 2).",
      correction:
        "After each x, put it into the line to get its y. Write the pair together. Then check the pair in both equations.",
      contrast: {
        wrong: "x = 2 or x = −1",
        right: "(2, 5) and (−1, 2)",
      },
    },
    {
      id: "m2",
      belief: "A quadratic always has two crossings with a line.",
      whyItFails:
        "A quadratic can have two roots, one repeated root, or none. Take y = 2x − 3 and y = x² − 4x + 6. They give (x − 3)² = 0, so there is one tangent point. Take y = x + 1 and y = x² + 2. They give a negative discriminant, so there is no real point. Two is the maximum, not a promise.",
      correction:
        "Use the discriminant or the graph to count the crossings. Positive gives two, zero gives one, and negative gives none.",
      contrast: {
        wrong: "every line–quadratic pair has two solutions",
        right: "two, one tangent point, or none, according to the discriminant",
      },
    },
    {
      id: "m3",
      belief: "Dividing both sides by x is a harmless simplification.",
      whyItFails:
        "For y = x and y = x², substitution gives x = x². Dividing by x assumes x is not zero. But x = 0 gives the crossing (0, 0). The division deletes that root and leaves only (1, 1).",
      correction:
        "Move every term to one side and factorise: x² − x = x(x − 1) = 0. Then x = 0 or x = 1. Never divide by a variable that could be zero.",
      contrast: {
        wrong: "x = x², divide by x, so x = 1",
        right: "x² − x = x(x − 1) = 0, so x = 0 or x = 1",
      },
    },
    {
      id: "m4",
      belief: "The two x-values can be paired with the two y-values in either order.",
      whyItFails:
        "Each y belongs to one x through the line. For y = x + 3, x = 2 gives y = 5 and x = −1 gives y = 2. So (2, 2) lies on neither graph. The y-values are not interchangeable.",
      correction:
        "Put each x in separately. Write the arrow from that x to its y. Then check each finished pair in both equations.",
      contrast: {
        wrong: "x = 2 or −1. So the points are (2, 2) and (−1, 5)",
        right: "(2, 5) and (−1, 2), each y produced by its own x",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Solve y = x + 2 and y = x².",
      hint:
        "Substitute x + 2 for y. Rearrange to x² − x − 2 = 0, factorise, then use the line for each y.",
      answer: "(2, 4) and (−1, 1)",
      feedback: {
        correct:
          "x + 2 = x² gives x² − x − 2 = 0. Its factors are (x − 2)(x + 1), so x = 2 or x = −1. The line gives y = 4 and y = 1. Both points fit y = x².",
        incorrect:
          "Move every term to one side: x² − x − 2 = 0. The factors are (x − 2)(x + 1). Then put each x into the line to find its y.",
      },
    },
    {
      id: "p2",
      prompt: "Solve y = 2x and y = x² + 1. How many intersections are there?",
      hint:
        "Substitute 2x for y. Rearrange to x² − 2x + 1 = 0 and spot the perfect square.",
      answer: "One intersection at (1, 2), because (x − 1)² = 0 has a repeated root.",
      feedback: {
        correct:
          "2x = x² + 1 gives x² − 2x + 1 = 0. That is (x − 1)², so x = 1 and y = 2. The discriminant is zero, so the line touches at one point.",
        incorrect:
          "The quadratic is x² − 2x + 1 = 0, which is (x − 1)². A repeated root gives one point, not two: (1, 2).",
      },
    },
    {
      id: "p3",
      prompt: "Solve y = x + 4 and y = x² + 2.",
      hint:
        "Substitute x + 4 for y. Rearrange, then factorise the quadratic you get.",
      answer: "(2, 6) and (−1, 3)",
      feedback: {
        correct:
          "x + 4 = x² + 2 gives x² − x − 2 = 0, so x = 2 or x = −1. The line gives y = 6 and y = 3. Both pairs fit the curve.",
        incorrect:
          "Collect on one side: x² − x − 2 = 0. The factors are (x − 2)(x + 1). Put each x into y = x + 4 to get its y.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Solve y = x + 6 and y = x².",
      modelAnswer: "(3, 9) and (−2, 4)",
      marking: [
        "Substitutes x + 6 for y and rearranges to x² − x − 6 = 0.",
        "Factorises to (x − 3)(x + 2) = 0 and obtains x = 3 or x = −2.",
        "Uses the line to obtain y = 9 and y = 4, and checks both points in the curve.",
      ],
      check: { accepted: ["(3, 9) and (−2, 4)", "(3,9),(-2,4)", "x = 3, y = 9; x = −2, y = 4"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner solves y = 2x − 1 and y = x² − 2x + 3 and obtains (x − 2)² = 0. Explain what this tells them about the graphs. State the intersection point. Say why “only one root” does not mean an answer was lost.",
      modelAnswer:
        "The equation (x − 2)² = 0 has a repeated root at x = 2, so its discriminant is zero and the line is tangent to the parabola. The line gives y = 2(2) − 1 = 3, so the single intersection is (2, 3). The quadratic has two equal roots, x = 2 and x = 2, which describe the same point; no distinct second point exists, so nothing was lost. A positive discriminant would give two distinct x-values and two points, while a negative discriminant would give no real point.",
      marking: [
        "Interprets the repeated root as a tangent or discriminant-zero case.",
        "Obtains the point (2, 3) by substituting x = 2 into the line.",
        "Explains that the two equal roots coincide, so one point is the complete answer.",
        "Contrasts this with the positive and negative discriminant cases.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "A learner finds x = 1 and x = 4 for y = x + 1 and y = x² − 4x + 5, then writes the solutions as (1, 1) and (4, 4). Correct the pairings and explain the error.",
      modelAnswer:
        "(1, 2) and (4, 5). The y-values must come from substituting each x into the same line: 1 + 1 = 2 and 4 + 1 = 5. The learner used each x as its own y, which is not the line's rule.",
      marking: [
        "Corrects both points to (1, 2) and (4, 5).",
        "Explains that the y-coordinate is obtained from the line for that x, not copied from x.",
      ],
      check: {
        accepted: [
          "(1, 2) and (4, 5). The y-values must come from substituting each x into the same line: 1 + 1 = 2 and 4 + 1 = 5. The learner used each x as its own y, which is not the line's rule.",
          "(1, 2) and (4, 5)",
          "(1,2),(4,5)",
          "x = 1, y = 2; x = 4, y = 5",
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A small workshop's revenue from selling n items is R = 12n − n² pounds, and its cost is C = 2n + 9 pounds. Find the break-even values of n by solving R = C. Explain what the two solutions mean. State where the workshop makes a profit.",
      whyItTransfers:
        "The learner must recognise that break-even means the two expressions are equal, substitute one into the other, solve a quadratic in context, and then interpret both roots rather than automatically accepting them. The profit interval requires reading the quadratic's sign between its roots, which is a different question from finding the roots. The context also makes the two-intersection case meaningful: one break-even point would be a tangent, and no real point would mean the workshop never covers its costs.",
      answer:
        "Set 12n − n² = 2n + 9. Rearranging gives n² − 10n + 9 = 0, so (n − 1)(n − 9) = 0 and n = 1 or n = 9. At n = 1, R = 11 and C = 11; at n = 9, R = 27 and C = 27. The workshop breaks even at 1 item and at 9 items. Between them, for 1 < n < 9, revenue is greater than cost, so it makes a profit; outside that interval it makes a loss. Both roots are admissible because a whole number of items can be 1 or 9.",
      marking: [
        "Sets the revenue and cost expressions equal and rearranges to n² − 10n + 9 = 0.",
        "Factorises or solves the quadratic to obtain n = 1 and n = 9.",
        "Checks both break-even values in R and C.",
        "Explains that profit occurs between the roots, not at them, and states 1 < n < 9.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Solve y = x and y = x².",
      answer:
        "x = x² gives x² − x = x(x − 1) = 0, so x = 0 or x = 1. The points are (0, 0) and (1, 1). Dividing by x would have lost the origin.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Without solving, how many real intersections do y = x + 5 and y = x² + 1 have? Explain using the discriminant.",
      answer:
        "Substitution gives x² − x − 4 = 0. Its discriminant is 1 + 16 = 17, which is positive, so there are two distinct real intersections.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Explain why a line and a quadratic cannot have three intersection points.",
      answer:
        "Substituting the line into the quadratic produces a quadratic equation in one unknown. A quadratic has at most two real roots, and each intersection gives one of those roots, so there can be at most two intersection points.",
      when: "month-later",
    },
  ],

  summary: [
    "Substitute the linear expression into the quadratic to obtain a quadratic in one unknown.",
    "Rearrange to zero, factorise or use the quadratic formula, and keep every root.",
    "Each root is an x-coordinate; substitute it into the line to obtain the matching y and write the point.",
    "The discriminant decides the geometry: positive gives two points, zero gives one tangent point, negative gives no real point.",
    "Never divide by a variable that could be zero; factorise instead.",
    "Check each coordinate pair in both original equations and interpret the roots in context.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Each equation is read as a separate sentence, substitution is announced as “replace y with x plus three”, and each intersection is read as a coordinate pair with its two values named.",
    },
    {
      need: "dyslexia",
      alternative:
        "The rearrangement is laid out one operation per line, with the operation named between lines, so collecting terms and factorising are not hidden inside a dense block of symbols.",
    },
    {
      need: "colour-vision",
      alternative:
        "The line and curve in the graph are distinguished by their equations and labels as well as by colour, and the number of intersections is stated in text beside the drawing.",
    },
    {
      need: "motor",
      alternative:
        "All answers are typed. No dragging a line, clicking an intersection or manipulating a graph is required.",
    },
    {
      need: "cognitive",
      alternative:
        "The three cases are presented as a repeated structure: substitute, rearrange, discriminate, solve, pair, check. The same six steps are used in every worked example.",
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
        "All teaching prose, examples, practice, assessment and the workshop break-even transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for simultaneous equations with one linear and one quadratic equation.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-11",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
