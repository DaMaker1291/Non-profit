import type { AuthoredLesson } from "../../lesson-contract";

// Quadratic equations are the first secondary algebra topic where a learner can
// follow every step of a worked example and still be unable to start the next
// one. The lesson therefore teaches the STRUCTURE — a product equal to zero —
// before the factorising routine, and makes the learner explain that structure
// rather than recite a list of steps.
export const MATHS_QUADRATICS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "quadratics",
  version: "1.1.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, algebra: quadratic equations and graphs",
    level: "Key Stage 4, GCSE Higher",
    note:
      "Scope cited against the published GCSE mathematics subject content. No specification or textbook text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Solve a quadratic equation by factorising. Explain why a product equal to zero splits into two simpler equations.",
      evidence:
        "Given x² plus five x plus six equals zero, the learner writes the two factors, sets each factor to zero, and explains that a product can be zero only when at least one factor is zero.",
    },
    {
      statement:
        "Decide whether a quadratic has two, one or no real solutions. Use the discriminant to decide. Link that count to the graph.",
      evidence:
        "For x² minus four x plus five equals zero, the learner calculates the discriminant as negative four, states that there are no real roots, and says the parabola does not cross the x-axis.",
    },
    {
      statement:
        "Turn a shape or a real situation into a quadratic. Reject a solution the situation cannot allow.",
      evidence:
        "For a rectangle whose length is five centimetres more than its width and whose area is twenty-four square centimetres, the learner forms x times x plus five equals twenty-four, solves it, and rejects the negative root because a length cannot be negative.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["algebra-expand", "straight-lines"],
    check: [
      {
        id: "d1",
        question: "Expand (x + 2)(x + 3).",
        answer:
          "x² plus five x plus six. Each term in the first bracket multiplies each term in the second. The two x terms then combine.",
        targets: ["algebra-expand"],
      },
      {
        id: "d2",
        question:
          "What does the graph of y equals x² look like? Where does it cross the x-axis?",
        answer:
          "It is a U-shaped curve, called a parabola. Its lowest point is at the origin. It touches the x-axis at x equals zero. It does not cross anywhere else.",
        targets: ["straight-lines", "quadratics"],
      },
    ],
  },

  introduction: {
    hook:
      "A rectangular garden is five metres longer than it is wide. Its area is twenty-four square metres. You could guess the width and keep checking. There is a better way. Call the width x. The area is x times x plus five. Set that equal to twenty-four. The equation you get is a quadratic. Solving it gives the one width that works.",
    why:
      "A quadratic is not a formula to memorise. It is a link between two quantities. One of them depends on the square of the other. So its graph is a curve, not a straight line. The curve can cross the x-axis twice, once, or not at all. Those crossings are the solutions. The factorised form, the completed square and the discriminant all read the same curve. Each one answers a different question. This lesson teaches what each one tells you. Then a method you have not seen is still a problem you can start.",
  },

  explanation: [
    {
      heading: "A quadratic describes a curve. Its roots are where the curve meets the axis",
      paragraphs: [
        "A quadratic expression has an x² term as its highest power. One example is x² plus five x plus six. Its graph is a parabola. That is a smooth U-shape. It opens upwards when the x² coefficient is positive. It opens downwards when that coefficient is negative. A coefficient is the number in front of the letter. The solutions of the equation are the x-values where the curve crosses the x-axis. At those points the expression equals zero. Those values are also called roots. A curve can cross twice, touch once, or miss the axis. So a quadratic can have two, one or no real solutions. A real solution is a value you can plot on the line.",
        "That picture checks every algebraic answer. If factorising gives two roots, the parabola should cross at those two values. The discriminant is a number made from the coefficients. It is b² minus four a c. It says how many real roots exist. A negative discriminant means the curve sits above the axis or below it. An answer that disagrees with the picture is not a small slip. One of the two descriptions is wrong. That disagreement is the information you need. The crossings also have a name. They are the x-intercepts.",
      ],
    },
    {
      heading: "Factorising works because a product is zero only when a factor is zero",
      paragraphs: [
        "This fact is called the zero product property. If two numbers multiply to zero, at least one of them must be zero. Suppose x plus two times x plus three equals zero. Then one bracket must be zero. Either x plus two is zero, or x plus three is zero. That gives x equals negative two or x equals negative three. The step is not a trick with the equals sign. It is a fact about multiplication. It turns one quadratic equation into two linear equations. A linear equation has x to the first power only.",
        "Factorising writes a sum as a product. It reverses expanding, which multiplies out the brackets. Expand x plus two times x plus three. You get x² plus five x plus six. So a quadratic can be written back as a product. Its constant and middle coefficient must come from the same pair. A constant is the number with no letter. The pair must multiply to the constant. It must also add to the x coefficient. When the x² coefficient is not one, the pair must account for it too. That is why expanding the factors back is not optional. It is how you know they are right.",
      ],
    },
    {
      heading: "Completing the square and the discriminant answer different questions",
      paragraphs: [
        "Completing the square rewrites the quadratic around its turning point. The turning point is the lowest or highest point on the curve. Take half the x coefficient. Square it. Add it and subtract it, so the value does not change. Now x² plus six x plus five is x plus three² minus four. The bracket shows the smallest value. It is negative four, at x equals negative three. That point is called the vertex. A maximum is the highest value. A minimum is the lowest. Use this form when the question asks for a maximum or a minimum. It also answers a turning-point question. The vertical line through the vertex is the axis of symmetry. The curve is a mirror image on each side.",
        "The discriminant tells you how many real roots exist. You do not have to find them. It is b² minus four a c, the same number as before. The square root of a number is the value that squares to it. A positive value gives two roots. Zero gives one repeated root. A repeated root is one value used twice. A negative value gives no real roots. It is a check on the graph and on the factorisation. It is not a substitute for either. A learner who knows all three forms can choose the one the question needs. They do not have to use the only method they remember.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x is the unknown number, with no unit; squared means multiplied by itself. The equation says x² + 5x + 6 = (x + 2)(x + 3), so the roots are x = −2 and x = −3.",
      notation: "x² + 5x + 6 = (x + 2)(x + 3)",
      caption:
        "Expanding the right-hand side returns the left-hand side exactly. A root is a value that makes a bracket zero. So the roots are negative two and negative three. They are not positive two and positive three.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x is the unknown number, with no unit; squared means multiplied by itself. The expansion shows (x + 2)(x + 3) = x² + 2x + 3x + 6 = x² + 5x + 6.",
      notation: "(x + 2)(x + 3) = x² + 2x + 3x + 6 = x² + 5x + 6",
      caption:
        "Every term in the first bracket meets every term in the second. The four products are x², two x, three x and six. The two x terms are different products that happen to add. That is why the middle coefficient is five.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "a, b, c are coefficients (no unit); x is the unknown (no unit); Δ is discriminant (no unit). The formula says x = (−b ± √(b² − 4ac))/2a: b² means b times itself, √ means square root; Δ counts roots.",
      notation: "x = (−b ± √(b² − 4ac)) / 2a   ·   Δ = b² − 4ac",
      caption:
        "A positive discriminant gives two real roots. Zero gives one repeated root. A negative discriminant gives no real roots. The formula still works. But the square root of a negative number is not real.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Solve x² + 5x + 6 = 0 by factorising.",
      steps: [
        {
          move:
            "Look for two numbers. They must multiply to six and add to five. Here they are two and three.",
          why:
            "The constant is the product of the two numbers in the brackets. The x coefficient is their sum. Check both conditions before you write the brackets. That stops a pair that fits only one of them.",
        },
        {
          move: "Write the quadratic as (x + 2)(x + 3) = 0.",
          why:
            "Expanding gives back x² plus five x plus six. So the factorised form is equivalent. The equation has not changed. Only the way it is written has.",
        },
        {
          move:
            "Use the zero product property. Take x + 2 = 0. Take x + 3 = 0. So x = −2 or x = −3.",
          why:
            "A product is zero only when one factor is zero. So each bracket gives a linear equation. Solving both gives both roots. The roots are negative because each bracket is set to zero.",
        },
      ],
      answer: "x = −2 or x = −3",
    },
    {
      id: "w2",
      prompt:
        "A rectangle is five centimetres longer than it is wide. Its area is 24 square centimetres. Find its width.",
      steps: [
        {
          move:
            "Let the width be x. The length is x + 5. Write the area equation x(x + 5) = 24.",
          why:
            "Area is width times length. Name the width first. Then the length can be written from the same variable. So the equation has one unknown, not two.",
        },
        {
          move:
            "Expand and rearrange: x² + 5x − 24 = 0. Then factorise as (x + 8)(x − 3) = 0.",
          why:
            "The equation must equal zero first. Only then can you use the zero product property. Eight and negative three multiply to negative twenty-four. They also add to five.",
        },
        {
          move:
            "Solve the factors: x = −8 or x = 3. Reject −8. A width cannot be negative. So the width is 3 cm.",
          why:
            "Both values solve the algebra. Only one describes this rectangle. Checking the answer against the situation is part of solving a modelled problem. It is not an optional extra.",
        },
      ],
      answer: "The width is 3 cm, so the length is 8 cm.",
    },
    {
      id: "w3",
      prompt:
        "For x² − 6x + 10 = 0, use the discriminant. Say how many real roots there are. Explain what that means on the graph.",
      steps: [
        {
          move: "Write down a = 1, b = −6 and c = 10. Then substitute into b² − 4ac.",
          why:
            "The discriminant only works in the form ax² + bx + c = 0. Read the coefficients first, with their signs. That stops a sign error before it starts. Here b is negative six, not six.",
        },
        {
          move: "Calculate Δ = (−6)² − 4(1)(10) = 36 − 40 = −4.",
          why:
            "A negative discriminant puts a negative number under the square root. No real number squares to −4. So the formula cannot give a real root.",
        },
        {
          move:
            "The discriminant is −4. So there are no real roots. The parabola does not cross the x-axis. Its vertex is above the axis.",
          why:
            "The sign of the discriminant counts the crossings. Positive gives two. Zero gives one. Negative gives none. The completed square makes the same fact visible. That form is (x − 3)² + 1. Its smallest value is 1, at x = 3.",
        },
      ],
      answer:
        "There are no real roots, because the discriminant is −4. The parabola does not cross the x-axis.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "If (x + 2)(x + 3) = 6, then x + 2 = 6. Or x + 3 = 6.",
      whyItFails:
        "The zero product property needs a product of zero. Six has many factor pairs. So a product of six does not force either bracket to equal six. Rearrange the equation first. One side must be zero before you split the factors.",
      correction:
        "Move every term to one side first. Expand and simplify. Then factorise the expression that equals zero. Only then set each factor to zero.",
      contrast: {
        wrong: "(x + 2)(x + 3) = 6, so x = 4 or x = 3",
        right: "x² + 5x + 6 = 6 becomes x² + 5x = 0, so x(x + 5) = 0 and x = 0 or x = −5",
      },
    },
    {
      id: "m2",
      belief:
        "The roots of (x + 2)(x + 3) = 0 are two and three.",
      whyItFails:
        "A root is the value that makes a bracket zero. The bracket x plus two is zero when x is negative two. It is not zero when x is positive two. Reading the numbers inside the brackets as the roots reverses every sign.",
      correction:
        "Set each bracket equal to zero. Solve that small equation. The root has the opposite sign to the number in the bracket.",
      contrast: {
        wrong: "the roots are 2 and 3",
        right: "x + 2 = 0 gives x = −2, and x + 3 = 0 gives x = −3",
      },
    },
    {
      id: "m3",
      belief:
        "A quadratic always has two solutions. So an answer with one root must be incomplete.",
      whyItFails:
        "A repeated root is still one value. A negative discriminant gives no real roots at all. The number of real solutions is a property of the curve. It is not a rule that every quadratic gives two different numbers.",
      correction:
        "Use the discriminant or the graph first. Decide how many real roots exist. If the discriminant is zero, say there is one repeated root. If it is negative, say there are no real roots.",
      contrast: {
        wrong: "every quadratic has two different roots",
        right: "x² − 4x + 4 = (x − 2)² has one repeated root, x = 2",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Factorise and solve x² + 7x + 12 = 0.",
      hint:
        "Find two numbers that multiply to twelve and add to seven. Write the brackets first, then set each bracket to zero.",
      answer: "(x + 3)(x + 4) = 0, so x = −3 or x = −4.",
      feedback: {
        correct:
          "Three and four multiply to twelve and add to seven, and setting each bracket to zero gives the two negative roots.",
        incorrect:
          "Check both conditions: the pair must multiply to twelve and add to seven. Then remember that a bracket equal to zero gives the opposite sign for x.",
      },
    },
    {
      id: "p2",
      prompt: "Solve x² − 4x = 0.",
      hint:
        "There is a common factor of x in both terms. Take it out before looking for two brackets.",
      answer: "x(x − 4) = 0, so x = 0 or x = 4.",
      feedback: {
        correct:
          "Taking out the common factor gives a product equal to zero, so one root is zero and the other comes from x minus four equals zero.",
        incorrect:
          "Do not divide both sides by x: that loses the solution x equals zero. Factorise instead, so both factors remain visible.",
      },
    },
    {
      id: "p3",
      prompt:
        "A ball's height in metres after t seconds is h = 12t − 5t². When does it return to the ground?",
      hint:
        "The ground is h = 0. Factorise the right-hand side by taking out t, then solve both factors.",
      answer: "t(12 − 5t) = 0, so t = 0 or t = 2.4 seconds.",
      feedback: {
        correct:
          "The two solutions are the launch time and the landing time. The question asks when it returns, so the non-zero solution is 2.4 seconds.",
        incorrect:
          "Both solutions are mathematically valid, but t equals zero is the launch. The return to the ground is the other root.",
      },
    },
    {
      id: "p4",
      prompt:
        "Use the discriminant on 2x² + 3x + 5 = 0. How many real roots are there? Do not solve the equation.",
      hint:
        "Identify a = 2, b = 3 and c = 5. Calculate b² − 4ac and read its sign; do not take the square root.",
      answer:
        "Δ = 3² − 4(2)(5) = 9 − 40 = −31. Because the discriminant is negative, there are no real roots.",
      feedback: {
        correct:
          "You used the discriminant as a count of real roots: negative means the parabola never crosses the x-axis, so no real value of x makes the expression zero.",
        incorrect:
          "Check the substitution before interpreting the sign: b² = 9 and 4ac = 4 × 2 × 5 = 40, so Δ = −31. A negative discriminant means no real roots; it does not mean the roots are negative.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Zero is special. (x + 2)(x + 3) = 0 gives x = −2 or x = −3. Six is not zero. So (x + 2)(x + 3) = 6 does not give x = 4 or x = 3. Explain why each case follows.",
      modelAnswer:
        "Zero is special. A product of two numbers is zero only when at least one number is zero. So each bracket can be set to zero. That gives x = −2 or x = −3. Six is not zero. Many pairs of numbers multiply to six. So neither bracket is forced to equal six. The equation with six must be rearranged to equal zero. Only then can its factors be split.",
      marking: [
        "States the zero product property: a product is zero only if a factor is zero.",
        "Applies it correctly to the equation equal to zero and obtains both negative roots.",
        "Explains that a non-zero product does not force either factor to equal that product.",
        "Recognises that the second equation must be rearranged to zero before factorising.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Solve x² − 7x + 10 = 0.",
      modelAnswer: "x = 2 or x = 5",
      marking: [
        "Factorises as (x − 2)(x − 5) = 0.",
        "Sets each factor to zero and gives both roots.",
      ],
      check: {
        accepted: ["x = 2 or x = 5", "x=2 or x=5", "2 or 5", "2, 5"],
      },
      feedback: {
        correct:
          "Factorising gives (x − 2)(x − 5) = 0, so x = 2 or x = 5; checking 2² − 14 + 10 = 0 confirms both.",
        incorrect:
          "Find two numbers that multiply to +10 and add to −7: −2 and −5. So (x − 2)(x − 5) = 0 and x = 2 or x = 5. Signs the other way, (x + 2)(x + 5), would give +7x.",
      },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "How many real roots does x² − 4x + 5 = 0 have? Use the discriminant.",
      modelAnswer: "no real roots",
      marking: [
        "Substitutes a = 1, b = −4 and c = 5 into b² − 4ac.",
        "Interprets the negative discriminant as no real roots.",
      ],
      check: {
        accepted: ["no real roots", "0 real roots", "zero real roots"],
      },
      feedback: {
        correct:
          "b² − 4ac = (−4)² − 4 × 1 × 5 = 16 − 20 = −4, which is negative, so there are no real roots.",
        incorrect:
          "Substitute a = 1, b = −4 and c = 5 into b² − 4ac: 16 − 20 = −4. A negative discriminant means the parabola never meets the x-axis, so there are no real roots, not two.",
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "The graph of y = x² − 5x + 6 is a parabola. State its two x-intercepts. Use the discriminant to confirm two real roots. Give the equation of its axis of symmetry.",
      modelAnswer:
        "Factorising gives (x − 2)(x − 3). So the x-intercepts are x = 2 and x = 3. The discriminant is b² − 4ac = 25 − 24 = 1. It is positive, so there are two distinct real roots. The parabola crosses the x-axis twice. The axis of symmetry is halfway between the roots. That is x = (2 + 3) / 2 = 2.5.",
      marking: [
        "Factorises or otherwise finds the two x-intercepts 2 and 3.",
        "Calculates the discriminant as 1 and reads a positive value as two real roots.",
        "Gives the axis of symmetry x = 2.5, halfway between the roots.",
      ],
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "A rectangular path is 2 metres longer than it is wide. Its area is 35 square metres. Form a quadratic equation and solve it. State the width. Explain why one solution is rejected.",
      modelAnswer:
        "Let the width be x metres. Then the length is x + 2 metres. So x(x + 2) = 35, which gives x² + 2x − 35 = 0. Factorising gives (x + 7)(x − 5) = 0. So x = −7 or x = 5. A width cannot be negative. So the width is 5 m and the length is 7 m. Check: 5 × 7 = 35 square metres.",
      marking: [
        "Defines the width as x and writes the length as x + 2, then forms x(x + 2) = 35.",
        "Rearranges to x² + 2x − 35 = 0 and factorises correctly as (x + 7)(x − 5).",
        "Obtains both roots and rejects −7 with a reason about a physical width.",
        "States the width as 5 m and checks the area.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A rectangular stage is three metres longer than it is wide. A safety rule says its area must be at least forty square metres. Find the smallest whole-number width that satisfies the rule. Explain why the negative root is rejected.",
      whyItTransfers:
        "The setting is a design constraint rather than a textbook equation, and the inequality changes what counts as an acceptable answer. The learner still has to form the quadratic, solve it and interpret the roots in context.",
      answer:
        "Let the width be x, so x(x + 3) is at least 40. The boundary equation x² + 3x − 40 = 0 factorises as (x + 8)(x − 5) = 0, giving x = 5 or x = −8. The smallest whole-number width that meets the rule is 5 m; the negative root is rejected because a width cannot be negative.",
      marking: [
        "Forms the area expression x(x + 3) and sets up the inequality or boundary equation.",
        "Solves the quadratic correctly and obtains 5 and −8.",
        "Rejects −8 with a reason about the physical width.",
        "Chooses 5 as the smallest whole-number width that satisfies the area rule.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Factorise and solve x² + 8x + 15 = 0.",
      answer: "(x + 3)(x + 5) = 0, so x = −3 or x = −5.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "What does a negative discriminant tell you about the graph of a quadratic?",
      answer:
        "The parabola does not cross the x-axis, so the equation has no real roots.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "A rectangle has width x and length x + 4. Its area is 21. Form and solve the equation, and explain why one root is rejected.",
      answer:
        "x² + 4x − 21 = 0, so (x + 7)(x − 3) = 0 and x = 3 or x = −7. The width must be positive, so x = 3 and the length is 7.",
      when: "month-later",
    },
  ],

  summary: [
    "The roots of a quadratic are where its parabola meets the x-axis. There can be two, one or none.",
    "Factorising turns a product equal to zero into two linear equations. A product is zero only when a factor is zero.",
    "Completing the square shows the turning point. The discriminant tells you how many real roots exist.",
    "In a modelled problem, solve the algebra. Then reject any root the situation cannot allow.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every expression is announced in words as well as symbols, with brackets named, and the graph's roots are described as values on the x-axis.",
    },
    {
      need: "dyslexia",
      alternative:
        "Each worked example follows the same three labelled moves — find the pair, write the factors, set each factor to zero — so the structure is predictable while the numbers change.",
    },
    {
      need: "colour-vision",
      alternative:
        "The area model's regions are labelled with their expressions as well as shaded, so no part depends on colour.",
    },
    {
      need: "motor",
      alternative:
        "The lesson requires typing or selecting, not dragging; the area model and graph are readable without interaction.",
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
        "All explanations, examples, practice and assessments are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for algebra.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-07",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
