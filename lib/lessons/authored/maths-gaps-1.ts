import { defineGapLesson } from "./_gap-lesson";

// MATHS GAP BATCH 1 — higher algebra and non-right trigonometry.
// Every numeric claim here is also recomputed by scripts/maths-gap-check.mjs;
// the lesson contract only proves the reasoning is present, not that it is true.

export const MATHS_POLYNOMIALS = defineGapLesson({
  conceptId: "polynomials",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, algebra: polynomials, the factor theorem and algebraic division",
    level: "Key Stage 4, Higher",
    note:
      "Scope cites the published GCSE mathematics subject content for higher-degree expressions and the factor theorem. All examples and explanations are original.",
  },
  objectives: [
    {
      statement:
        "Use the factor theorem to test whether a linear expression is a factor of a polynomial.",
      evidence:
        "For P(x) = x³ − 2x² − 5x + 6, the learner evaluates P(1) = 0 and concludes that x − 1 is a factor, showing the substitution rather than guessing.",
    },
    {
      statement:
        "Divide a cubic by a known linear factor and factorise the remaining quadratic.",
      evidence:
        "The learner divides by x − 1 to obtain x² − x − 6, factorises it as (x − 3)(x + 2), and states all three roots.",
    },
    {
      statement:
        "Explain why a cubic has at most three real roots and use the degree to reject an impossible answer.",
      evidence:
        "The learner rejects a list of four real roots for a cubic and says the degree bounds the number of real roots.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["algebra-expand", "quadratics"],
    check: [
      {
        id: "d1",
        question: "Expand (x − 3)(x + 2).",
        answer: "x² − x − 6, because the cross terms −3x and +2x combine to −x.",
        targets: ["algebra-expand"],
      },
      {
        id: "d2",
        question: "What does it mean for x = 3 to be a root of a polynomial?",
        answer:
          "Substituting x = 3 makes the polynomial equal to zero, so the graph crosses or touches the x-axis at 3.",
        targets: ["quadratics"],
      },
    ],
  },
  introduction: {
    hook:
      "A cubic can meet the x-axis at one, two or three points. Drawing a table to find every crossing is slow. A graph may also hide a root between two plotted points. The factor theorem gives a faster route. Test a value, and a zero result proves a linear factor. Divide it out, and the cubic becomes a quadratic you can factorise.",
    why:
      "Most learners memorise “substitute, and a zero means a factor” without the reason. The reason is the remainder theorem. Dividing by x − a leaves a remainder equal to P(a). A zero remainder means the division is exact. That is what “is a factor” means. This lesson keeps that link visible, then uses division to shrink the problem.",
  },
  explanation: [
    {
      heading: "The degree gives the maximum, not the actual number",
      paragraphs: [
        "A polynomial's degree is its highest power. A cubic has degree three, so it has at most three real roots. A quartic has at most four. The bound counts roots with multiplicity, and over the complex numbers. So a cubic always has three complex roots. It may have only one real crossing. “At most” is the honest phrase. The degree limits the list, and it does not guarantee that every value appears.",
        "End behaviour is a separate fact from the roots. An odd-degree polynomial runs in opposite directions at its two ends. So a cubic must cross the x-axis at least once. An even-degree polynomial runs the same way at both ends, and it may never cross. These shape facts check a claimed factorisation. A cubic given four real roots contradicts its degree before any arithmetic is checked.",
      ],
    },
    {
      heading: "A zero remainder is what makes a factor",
      paragraphs: [
        "Divide P(x) by x − a, and you get a quotient and a remainder. The remainder theorem says that remainder is P(a). If P(a) = 0, the division has no remainder, so P(x) = (x − a)Q(x) for some polynomial Q. That equation is the factor theorem. Testing a value is not a shortcut that replaces division. It is the condition that tells you the division will be exact.",
        "The sign is easy to reverse. A factor of x − 3 goes with the root x = 3, because the factor is zero at 3. A factor of x + 2 goes with x = −2. When a learner substitutes 3 and gets zero, the factor is x − 3, and not x + 3. Writing the factor from the root takes one line. It also stops a sign error spreading into the quotient.",
      ],
    },
    {
      heading: "Division lowers the degree one step at a time",
      paragraphs: [
        "Once one factor is known, divide it out. Long division makes every move reproducible. Divide x³ − 2x² − 5x + 6 by x − 1. Match the leading terms: x³ ÷ x = x², so write x² in the quotient. Multiply x²(x − 1) = x³ − x² and subtract. The x³ terms cancel, and −2x² − (−x²) = −x². Bring down −5x, so the working line is −x² − 5x. Divide −x² by x to get −x. Multiply −x(x − 1) = −x² + x, then subtract: −5x − x = −6x. Bring down +6. Divide −6x by x to get −6. Multiply −6(x − 1) = −6x + 6, then subtract: the remainder is 0. The quotient is x² − x − 6, and (x − 1)(x² − x − 6) gives the original cubic back.",
        "For a cubic, the quotient is quadratic. Factorise it, or use the quadratic formula on it. The quotient's degree is one less than the original. That is why each known factor makes the remaining problem smaller. The subtraction is the easiest step to lose. When you subtract a negative term, you add its positive. Write the multiplication check underneath. It catches both a sign slip and a missing term.",
        "A remainder that is not zero is still useful. It says the tested value is not a root. Its size shows how far the polynomial is from zero there. If a guessed factor leaves a remainder, do not bend the quotient to absorb it. The guess is wrong. Check the next candidate, or read a better one off the graph. The arithmetic is diagnostic, and it is not something to force.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "P, Q, x and a are polynomial, quotient, variable and root, all with no unit. The factor theorem says P(x) = (x − a)Q(x) exactly when P(a) = 0.",
      notation: "P(x) = (x − a)Q(x)  ⇔  P(a) = 0",
      caption:
        "Q is the quotient and has one lower power than P. A zero remainder means the division is exact; a non-zero remainder shows a is not a root.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x is the variable, with no unit; cubed and squared mean times itself. The factorisation shows x³ − 2x² − 5x + 6 = (x − 1)(x − 3)(x + 2), giving roots 1, 3 and −2.",
      notation:
        "x³ − 2x² − 5x + 6 = (x − 1)(x² − x − 6) = (x − 1)(x − 3)(x + 2)",
      caption:
        "The three roots are 1, 3 and −2, and the degree of three matches the three linear factors. That match is the final consistency check on the factorisation.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "x and y are the graph's coordinates, both with no unit. The graph shows the cubic y = (x − 1)(x − 3)(x + 2) crosses the x-axis at −2, 1 and 3, its three real roots.",
      notation: "y = (x − 1)(x − 3)(x + 2)",
      caption:
        "The crossings at −2, 1 and 3 are the roots found algebraically. A fourth crossing would contradict the cubic's degree. So the picture and the algebra agree exactly.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Show that x − 1 is a factor of P(x) = x³ − 2x² − 5x + 6, then factorise P completely.",
      steps: [
        {
          move: "Substitute x = 1: P(1) = 1 − 2 − 5 + 6 = 0.",
          why:
            "The factor theorem says a zero value at x = 1 makes x − 1 a factor. The substitution is the test, and not a guess.",
        },
        {
          move: "Set out the long division: x³ − 2x² − 5x + 6 divided by x − 1. Match the leading term: x³ ÷ x = x², so write x² above the division.",
          why:
            "The quotient's first term must multiply x to give x³. Matching the leading term makes the subtraction cancel the highest power.",
        },
        {
          move: "Multiply x²(x − 1) = x³ − x² and subtract: the working line becomes −x² − 5x. Bring down the −5x term.",
          why:
            "Subtracting removes the x³ term and drops the degree by one. Bringing down the next term keeps every term accounted for.",
        },
        {
          move: "Divide −x² by x to get −x. Multiply −x(x − 1) = −x² + x and subtract: the working line becomes −6x + 6. Bring down +6.",
          why:
            "Each quotient term is chosen so the highest remaining term cancels. Subtracting −x² + x is the same as adding x² − x, so write the signs carefully.",
        },
        {
          move: "Divide −6x by x to get −6. Multiply −6(x − 1) = −6x + 6 and subtract: the remainder is 0, so the quotient is x² − x − 6.",
          why:
            "A zero remainder is the division form of the factor theorem. The quotient has degree two, so its roots are the remaining roots.",
        },
        {
          move: "Check by multiplying: (x − 1)(x² − x − 6) = x³ − 2x² − 5x + 6.",
          why:
            "The multiplication check rebuilds the original polynomial. It catches a sign error or an omitted term that a tidy quotient can hide.",
        },
        {
          move: "Factorise x² − x − 6 as (x − 3)(x + 2), so P(x) = (x − 1)(x − 3)(x + 2).",
          why:
            "The two numbers must multiply to −6 and add to −1. The complete factorisation names the roots 1, 3 and −2. Three factors match the degree.",
        }
      ],
      answer: "P(x) = (x − 1)(x − 3)(x + 2), with roots 1, 3 and −2.",
    },
    {
      id: "w2",
      prompt:
        "Show that x = 2 is a root of P(x) = x³ + 2x² − 5x − 6 and factorise the polynomial.",
      steps: [
        {
          move: "Evaluate P(2) = 8 + 8 − 10 − 6 = 0, so x − 2 is a factor.",
          why:
            "Each power is evaluated at 2. A zero result means the division by x − 2 has no remainder at all.",
        },
        {
          move: "Divide by x − 2 to obtain x² + 4x + 3.",
          why:
            "The quotient's leading term is x², because x² times x gives x³. The remaining quadratic carries the other two roots.",
        },
        {
          move: "Factorise x² + 4x + 3 as (x + 1)(x + 3), giving P(x) = (x − 2)(x + 1)(x + 3).",
          why:
            "The factors' roots are 2, −1 and −3. Three linear factors match the cubic's degree of three.",
        },
      ],
      answer: "P(x) = (x − 2)(x + 1)(x + 3), with roots 2, −1 and −3.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "If P(2) = 0, then x + 2 is a factor.",
      whyItFails:
        "The factor is zero at the root. x + 2 is zero at x = −2, and not at x = 2. Substituting 2 into x + 2 gives 4, so the proposed factor does not vanish where the polynomial does. The sign of the root and the sign inside the factor are opposite.",
      correction:
        "Write the factor as x minus the root. Root 2 gives x − 2, and root −3 gives x + 3. Check the factor at the root before dividing.",
      contrast: {
        wrong: "P(2) = 0, so x + 2 is a factor.",
        right: "P(2) = 0, so x − 2 is a factor.",
      },
    },
    {
      id: "m2",
      belief: "A cubic must have three real roots because its degree is three.",
      whyItFails:
        "The degree bounds the number of complex roots, and not the number of real crossings. A cubic can have one real root and two complex roots, or a repeated root. The graph may cross once. The polynomial still has three roots over the complex numbers.",
      correction:
        "Say “at most three real roots”. Use the graph, or the discriminant of the quotient, to see how many are real. Do not invent roots to fill the degree.",
      contrast: {
        wrong: "It is a cubic, so there must be three x-intercepts.",
        right: "It is a cubic, so there are at most three real roots; this one crosses once.",
      },
    },
    {
      id: "m3",
      belief: "If a division leaves a remainder, the quotient can absorb it by adding the remainder to the constant term.",
      whyItFails:
        "The division identity is P(x) = (x − a)Q(x) + R, with R kept separate. Adding R to Q changes the product by (x − a)R, and not by R. For example, x² + 1 divided by x − 1 gives quotient x + 1 and remainder 2, because (x − 1)(x + 1) = x² − 1. Writing the quotient as x + 2 gives (x − 1)(x + 2) = x² + x − 2, which is not x² + 1.",
      correction:
        "Write the identity with R kept separate: P(x) = (x − a)Q(x) + R. A zero remainder is the factor condition. A non-zero remainder means x − a is not a factor. The remainder is P(a), and not a correction to the quotient.",
      contrast: {
        wrong: "x² + 1 divided by x − 1 is x + 2 with no remainder.",
        right: "x² + 1 divided by x − 1 is x + 1 remainder 2, so x − 1 is not a factor.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Evaluate P(x) = x³ − 4x² + x + 6 at x = 2.",
      hint: "Substitute 2 for every x, then combine the terms. Watch the signs.",
      answer: "P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.",
      feedback: {
        correct: "You evaluated every term, and you read the zero as the factor-theorem condition.",
        incorrect:
          "The powers are 8, 16, 2 and 6. The signs give 8 − 16 + 2 + 6, which is zero, so x − 2 is a factor.",
      },
    },
    {
      id: "p2",
      prompt: "x = 2 is a root. Factorise x³ − 4x² + x + 6 completely.",
      hint: "First divide x³ by x to get x². Multiply x²(x − 2) and subtract, so the next line is −2x² + x + 6. Repeat for the next quotient term. Then factorise the quadratic quotient.",
      answer: "P(x) = (x − 2)(x − 3)(x + 1), with roots 2, 3 and −1.",
      feedback: {
        correct: "You reduced the cubic to a quadratic and found its two roots.",
        incorrect:
          "Dividing by x − 2 gives x² − 2x − 3, which factorises as (x − 3)(x + 1). The third root is −1, and not +1.",
      },
    },
    {
      id: "p3",
      prompt: "A student claims a cubic has roots 1, 2, 3 and 4. What is wrong before checking any arithmetic?",
      hint: "Count the linear factors a cubic can have.",
      answer:
        "A cubic has degree three, so it has at most three real roots; four distinct roots would require at least degree four.",
      feedback: {
        correct: "You used the degree as a bound before doing any substitution.",
        incorrect:
          "Four distinct linear factors would multiply to a quartic. The claim contradicts the degree, so the roots or the degree are wrong.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "What is P(2) for P(x) = x³ − 4x² + x + 6?",
      modelAnswer: "0",
      marking: [
        "Substitutes 2 into every term.",
        "Combines the signed terms to zero, showing x − 2 is a factor.",
      ],
      check: { accepted: ["0", "zero"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Given P(x) = (x − 2)(x − 3)(x + 1), what is the root that comes from the factor x + 1?",
      modelAnswer: "−1",
      marking: [
        "Sets x + 1 equal to zero.",
        "Reports the root with the opposite sign to the factor's constant.",
      ],
      check: { accepted: ["-1", "−1", "negative one"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "P(a) = 0. Explain why that makes x − a a factor of P(x). Use the remainder theorem. Explain why a non-zero remainder fails the factor test.",
      modelAnswer:
        "Dividing P(x) by x − a leaves a remainder equal to P(a). If P(a) = 0, the remainder is zero, so the division is exact and P(x) = (x − a)Q(x). If the remainder is not zero, the division leaves something over, so x − a does not divide the polynomial exactly and is not a factor.",
      marking: [
        "States that the remainder on division by x − a is P(a).",
        "Connects a zero remainder to an exact division and a factor.",
        "Explains that a non-zero remainder means the factor is not exact.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Divide x³ − 2x² − 5x + 6 by x − 1. State the quotient and the remainder, and check your answer by multiplying.",
      modelAnswer:
        "The quotient is x² − x − 6 and the remainder is 0. The division steps are x³ ÷ x = x²; subtract x²(x − 1) = x³ − x² to leave −x² − 5x; divide −x² by x to get −x; subtract −x(x − 1) = −x² + x to leave −6x + 6; divide −6x by x to get −6; subtract −6(x − 1) = −6x + 6 to leave 0. Check: (x − 1)(x² − x − 6) = x³ − 2x² − 5x + 6.",
      marking: [
        "Matches the leading term x³ ÷ x = x² and subtracts x²(x − 1).",
        "Continues the division to obtain −x and −6 in the quotient.",
        "States quotient x² − x − 6 and remainder 0.",
        "Multiplies the quotient by x − 1 to recover the original cubic.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A cuboid has length x + 2, width x + 1 and height x − 1. Its volume is 40 cm³. Show that x = 3 is a solution. Find the dimensions. Explain why the cubic has no other positive real solution.",
      whyItTransfers:
        "The lesson factors polynomials with given roots. The cuboid supplies the polynomial from a geometric context and adds a domain restriction, so the learner must factor, interpret the quotient and reject values that cannot be lengths.",
      answer:
        "The volume is (x + 2)(x + 1)(x − 1) = x³ + 2x² − x − 2. Setting it equal to 40 gives x³ + 2x² − x − 42 = 0. At x = 3, 27 + 18 − 3 − 42 = 0, so x − 3 is a factor. Dividing gives x³ + 2x² − x − 42 = (x − 3)(x² + 5x + 14). The quotient has discriminant 5² − 4 × 1 × 14 = 25 − 56 = −31, which is negative, so it has no real roots. Therefore x = 3 is the only real solution and the dimensions are 5 cm, 4 cm and 2 cm; their product is 40 cm³. A negative root would also be rejected because a length must be positive, but here there is no other real root to reject.",
      marking: [
        "Expands the volume expression and forms x³ + 2x² − x − 42 = 0.",
        "Substitutes x = 3 and shows the result is zero.",
        "Divides by x − 3 and obtains the quotient x² + 5x + 14.",
        "Uses the negative discriminant to show that the quotient has no real roots.",
        "States the dimensions 5 cm, 4 cm and 2 cm with units and checks the volume.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "If P(3) = 0, what linear factor does P have?",
      answer: "x − 3, because the factor is zero at the root 3.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is the maximum number of real roots of a quartic?",
      answer: "Four, because the degree is four; it may have fewer real roots.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "After dividing a cubic by a linear factor, what degree is the quotient?",
      answer: "Degree two, a quadratic, whose roots are the remaining roots.",
      when: "month-later",
    },
  ],
  summary: [
    "A polynomial of degree n has at most n real roots; the degree is a bound, not a guarantee.",
    "The remainder on dividing by x − a is P(a), so P(a) = 0 means x − a is a factor.",
    "Dividing out a known factor lowers the degree by one and leaves a simpler polynomial to solve.",
    "Check the sign: a root at a gives the factor x − a, not x + a.",
  ],
});

export const MATHS_BINOMIAL = defineGapLesson({
  conceptId: "binomial",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, algebra: binomial expansion and Pascal's triangle",
    level: "Key Stage 4, Higher",
    note:
      "Scope cites the published GCSE mathematics subject content for binomial expansion. The patterns and examples are original.",
  },
  objectives: [
    {
      statement:
        "Expand (a + b)ⁿ for a small positive integer n using Pascal's triangle or combinations.",
      evidence:
        "The learner expands (x + 2)³ as x³ + 6x² + 12x + 8 and checks that the powers in each term sum to three.",
    },
    {
      statement:
        "Find a single coefficient in a binomial expansion without writing every term.",
      evidence:
        "The learner uses C(n, r) to find the coefficient of x² in (x + 3)³ and gets 9.",
    },
    {
      statement:
        "Use a first-order binomial approximation and state the condition under which it is reasonable.",
      evidence:
        "The learner approximates (1.01)⁵ as 1.05 and explains that the omitted terms are small because 0.01 is small.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["polynomials", "indices-intro"],
    check: [
      {
        id: "d1",
        question: "What is the degree of (x + 2)³ before it is expanded?",
        answer:
          "Three, because the highest power of x comes from multiplying x by itself three times.",
        targets: ["polynomials"],
      },
      {
        id: "d2",
        question: "Simplify x² × x³.",
        answer: "x⁵, because the indices add when the bases are the same.",
        targets: ["indices-intro"],
      },
    ],
  },
  introduction: {
    hook:
      "Multiplying three brackets by hand is slow, and one lost term spoils the answer. Pascal's triangle gives the coefficients for a cube in one line. The powers of x then fall while the powers of 2 rise. Write the expansion first, then check it with a value.",
    why:
      "The pattern is a rule about choices. A rule without its conditions turns into a guess. Every term has powers that add to n, and the coefficients are symmetric. The signs alternate when the second term is negative. This lesson builds the pattern from choosing factors. It finds a single coefficient. It ends with an approximation whose error you can see. A check by substitution keeps the pattern honest.",
  },
  explanation: [
    {
      heading: "Each term chooses a power from each bracket",
      paragraphs: [
        "(a + b)³ means three identical factors multiplied together. Each term comes from picking a or b from every factor. Suppose b is picked from r of the three factors. The other 3 − r factors each give an a. So a carries the power 3 − r and b carries r. The number of ways to choose those r factors is C(3, r). That gives 1, 3, 3, 1, the coefficients of the expansion. Each coefficient counts choices, and none of them is a magic row.",
        "The powers in every term add up to the original power. In (x + 2)³ the terms run x³, x²·2, x·2² and 2³. The exponents of x fall from 3 down to 0. The exponents of 2 climb from 0 up to 3. A term whose two powers do not sum to three cannot belong. Use that sum as a quick test on each term you write. Expanding then gives x³ + 6x² + 12x + 8. The method assumes the brackets really are identical factors.",
        "One formula describes every term for any positive whole power n. That term multiplies C(n, r) by a to the power n − r. It also multiplies by b to the power r. The expansion has n + 1 terms, from r = 0 up to r = n. No negative powers appear, because the expansion is a polynomial. So the first term is always aⁿ and the last is always bⁿ. The formula assumes n is a positive whole number, not a fraction.",
      ],
    },
    {
      heading: "Pascal's triangle is a bookkeeping device",
      paragraphs: [
        "Row n of Pascal's triangle lists the coefficients of (a + b)ⁿ. The top single 1 counts as row 0. Row 3 reads 1, 3, 3, 1. Row 4 reads 1, 4, 6, 4, 1. Each inside entry is the sum of the two numbers above it. Row 5 therefore starts 1, 5, 10, 10, and ends 5, 1. The triangle suits small powers and fits on rough paper. For a large power it grows wide and clumsy. Then the combination formula becomes the better tool.",
        "C(n, r) counts ways to choose r items from n, ignoring order. The term holding b to the power r carries C(n, r) as its coefficient. One coefficient then costs one calculation, with no need for a whole row. For example, the x² coefficient in (x + 3)³ is C(3, 1) × 3 = 9. Check it against the full expansion: x³ + 9x² + 27x + 27. The triangle and the formula must agree, because both count the same choices. If they disagree, one of them has been misread.",
      ],
    },
    {
      heading: "Signs and approximations need their own checks",
      paragraphs: [
        "In (a − b)ⁿ the signs alternate along the expansion. The second term is negative and the third is positive. Each coefficient stays positive, and the minus sign lives in the power of −b. So (x − 2)³ gives x³ − 6x² + 12x − 8. The odd powers of −2 are the negative terms. That fact explains every sign in the row. A dropped minus sign is a common and costly error. The pattern assumes the second term is exactly what is being subtracted.",
        "For (1 + x)ⁿ with a small x, the first two terms give an estimate. Later terms carry x² and x³, and those are much smaller. At x = 0.01 and n = 5, the x² term is C(5, 2) × 0.0001 = 0.001. So (1.01)⁵ is close to 1 + 5 × 0.01 = 1.05. The estimate is useful and it is not exact. The approximation assumes the omitted terms are negligible for the accuracy you need. It gets weaker as x grows towards 1.",
        "Check an expansion by substituting a simple value for x. In x³ + 6x² + 12x + 8, put x = 1. The result is 1 + 6 + 12 + 8 = 27, which is also 3³. If the two sides differ, a term or a sign has gone wrong. This check cannot prove an expansion right for every x. It can still catch many slips in seconds.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "a, b, n, r, C(n, r) and Σ are terms, power, b-count, choice count and sum, all no unit. The formula says expand (a + b)ⁿ by summing C(n, r) aⁿ⁻ʳ bʳ for r = 0 to n.",
      notation: "(a + b)ⁿ = Σ C(n, r) a^(n−r) b^r, for r = 0 to n",
      caption:
        "The power of a falls as the power of b rises. The two exponents always add to n. C(n, r) counts the ways to choose the b factors. That count is what the coefficient records.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "n is the row number and power, with no unit. Pascal's triangle gives the coefficients for (a + b)ⁿ; each row starts and ends with 1 and reads the same both ways.",
      notation:
        "n = 0: 1\nn = 1: 1  1\nn = 2: 1  2  1\nn = 3: 1  3  3  1\nn = 4: 1  4  6  4  1",
      caption:
        "The row for n = 3 gives 1, 3, 3, 1, the coefficients of a cube. Each inside entry is the sum of the two entries above it.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "The calculation shows (1 + 2)³ = 27 and 1 + 6 + 12 + 8 = 27. A cubed number is multiplied by itself three times, so the bracket and expansion agree.",
      notation: "(1 + 2)³ = 27 and 1 + 6 + 12 + 8 = 27",
      caption:
        "A check at one value does not prove the algebra for every pair of numbers. A mismatch does prove the expansion wrong. It is a cheap guard against a missing term.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Expand (x + 2)³.",
      steps: [
        {
          move: "Take row 3 of Pascal's triangle, which is 1, 3, 3, 1.",
          why:
            "The row number is the power. Four coefficients serve four terms, from x³ down to the constant.",
        },
        {
          move: "Write the powers x³, x²·2, x·2² and 2³, then attach a coefficient to each.",
          why:
            "The powers of x fall from 3 to 0 while the powers of 2 rise from 0 to 3. Every term's exponents add to three.",
        },
        {
          move: "Combine the terms to get x³ + 6x² + 12x + 8.",
          why:
            "The coefficients multiply the powers: 3·2 = 6, 3·4 = 12 and 1·8 = 8. The expansion has four terms, which is n + 1.",
        },
      ],
      answer: "x³ + 6x² + 12x + 8.",
    },
    {
      id: "w2",
      prompt: "Expand (2x − 1)³.",
      steps: [
        {
          move: "Use 1, 3, 3, 1 with the terms (2x)³, (2x)²(−1), (2x)(−1)² and (−1)³.",
          why:
            "The second term is −1, so its odd powers are negative. The coefficients from the triangle stay positive.",
        },
        {
          move: "Evaluate each term to get 8x³, −4x², 2x and −1. The odd powers of −1 carry the minus signs.",
          why:
            "The sign belongs to the term and not to the coefficient. Keep them apart, and a double negative cannot happen.",
        },
        {
          move: "Combine the terms to get 8x³ − 12x² + 6x − 1.",
          why:
            "The signs alternate because the powers of −1 alternate. The constant at the end is negative.",
        },
      ],
      answer: "8x³ − 12x² + 6x − 1.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "(x + 2)³ is x³ + 8, because each part is cubed.",
      whyItFails:
        "Cubing a bracket means multiplying the whole bracket three times over. That produces cross terms. At x = 1 the correct value is 27, and x³ + 8 gives 9. The missing terms carry most of the value.",
      correction:
        "Write the bracket three times, or take the coefficients from row 3. Check with a value such as x = 1 before you trust the answer.",
      contrast: {
        wrong: "(x + 2)³ = x³ + 8",
        right: "(x + 2)³ = x³ + 6x² + 12x + 8",
      },
    },
    {
      id: "m2",
      belief: "Pascal's row 3 can be used for (x + 2)⁴ because the first term is x.",
      whyItFails:
        "The row is chosen by the power on the bracket. The first term does not decide it. (x + 2)⁴ needs row 4, which holds 1, 4, 6, 4, 1. Row 3 gives four terms and misses the x⁴ term entirely.",
      correction:
        "Match the row number to n, and expect n + 1 terms. Both end coefficients are 1, which is a quick check on the row.",
      contrast: {
        wrong: "(x + 2)⁴ uses 1, 3, 3, 1",
        right: "(x + 2)⁴ uses 1, 4, 6, 4, 1",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Expand (x + 1)⁴.",
      hint: "Take row 4 of the triangle, and remember that every power of 1 is still 1.",
      answer: "x⁴ + 4x³ + 6x² + 4x + 1.",
      feedback: {
        correct: "You found row 4, kept five terms, and let the powers of x fall to zero.",
        incorrect:
          "Row 4 is 1, 4, 6, 4, 1, so there are five terms. The powers of x run from 4 down to 0.",
      },
    },
    {
      id: "p2",
      prompt: "Find the coefficient of x² in (x + 3)³.",
      hint: "The x² term takes one 3 and two x's, so the count is C(3, 1).",
      answer: "The coefficient is 3 × 3 = 9, so the term is 9x².",
      feedback: {
        correct: "You joined the count of choices to the value of the chosen constant.",
        incorrect:
          "The x² term picks one 3 from the three factors, in C(3, 1) = 3 ways. Each choice brings 3, so the coefficient is 9.",
      },
    },
    {
      id: "p3",
      prompt: "Use the first two terms of (1 + x)⁵ to approximate (1.01)⁵.",
      hint: "Put x = 0.01 into the first two terms, 1 + 5x.",
      answer: "1 + 5(0.01) = 1.05, with the omitted terms making the true value slightly larger.",
      feedback: {
        correct: "You spotted n = 5 and put the small x into the linear term.",
        incorrect:
          "The first two terms are 1 + 5x, which gives 1.05 at x = 0.01. The x² term adds about 0.001, so 1.05 is an estimate and not the exact value.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "What is the coefficient of x² in the expansion of (x + 3)³?",
      modelAnswer: "9",
      marking: [
        "Uses C(3, 1) or the row 1, 3, 3, 1.",
        "Multiplies the coefficient 3 by the constant 3.",
      ],
      check: { accepted: ["9", "nine"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "What is the constant term in the expansion of (2x + 1)³?",
      modelAnswer: "1",
      marking: [
        "Raises the constant 1 to the third power.",
        "Recognises that the constant term has no x.",
      ],
      check: { accepted: ["1", "one"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why the coefficients in (a + b)ⁿ are symmetric. Explain why the powers in every term add to n. Use a term from (x + 2)³ as an example.",
      modelAnswer:
        "Choosing b from r of the n factors also chooses a from the other n − r factors, so C(n, r) = C(n, n − r), which makes the coefficients symmetric. Every term is a product of one choice from each of the n factors, so the exponents of a and b must add to n. In (x + 2)³ the term 6x² comes from choosing one 2 and two x's, and 2 + 1 = 3.",
      marking: [
        "Explains symmetry by pairing choosing r factors with choosing the complement.",
        "Explains that each term chooses one factor from each bracket, so exponents sum to n.",
        "Applies the explanation to a specific term in (x + 2)³.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A scientist estimates (1 + r)ⁿ for a small growth rate r over n periods. Explain how the expansion gives the estimate 1 + nr. Explain why it fails when r is not small.",
      whyItTransfers:
        "The lesson expands algebraic brackets. The scientist uses the same coefficients as an approximation with a stated error, so the learner must connect the omitted terms to the reliability of a numerical model.",
      answer:
        "Expanding (1 + r)ⁿ gives 1 + nr + C(n, 2)r² + … . When r is small, the r² and higher terms are much smaller than nr, so 1 + nr is a useful first approximation. When r is large, those terms are no longer negligible; for example at r = 0.5 and n = 4 the omitted terms change the value substantially. The approximation's condition is small r, not simply a large n.",
      marking: [
        "Writes the first two terms of the binomial expansion.",
        "Explains that the omitted terms contain higher powers of r.",
        "States that the approximation requires small r and checks or bounds the error.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What are the coefficients in row 4 of Pascal's triangle?",
      answer: "1, 4, 6, 4, 1.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "How many terms does (a + b)⁶ have when expanded?",
      answer: "Seven, because the powers run from 6 down to 0.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why do the signs alternate in (a − b)⁴?",
      answer:
        "The odd powers of −b are negative and the even powers are positive, so the terms alternate in sign.",
      when: "month-later",
    },
  ],
  summary: [
    "The coefficients of (a + b)ⁿ come from row n of Pascal's triangle or from C(n, r).",
    "In every term the powers of a and b add to n, and there are n + 1 terms.",
    "A negative second term makes the signs alternate; the coefficients themselves stay positive.",
    "The first two terms give a useful approximation only when the omitted higher powers are negligible.",
  ],
});

export const MATHS_TRIG_RULE = defineGapLesson({
  conceptId: "trig-rule",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, geometry and trigonometry: sine rule, cosine rule and triangle area",
    level: "Key Stage 4, Higher",
    note:
      "Scope cites the published GCSE mathematics subject content for non-right triangles. The triangles and examples are original.",
  },
  objectives: [
    {
      statement:
        "Choose the sine rule or cosine rule from the information given and label each side with its opposite angle.",
      evidence:
        "Given two angles and one side, the learner uses the sine rule; given two sides and the included angle, the learner uses the cosine rule, and explains the choice.",
    },
    {
      statement:
        "Use the cosine rule to find a side or an angle in a non-right triangle.",
      evidence:
        "For sides 7 and 9 with included angle 60°, the learner computes the third side as √67 ≈ 8.19 and checks it is between the other two sides.",
    },
    {
      statement:
        "Use the area formula involving sin C and explain why the included angle is required.",
      evidence:
        "The learner computes the area of a triangle with sides 6 and 8 and included angle 30° as 12 square units.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["trig-ratios", "pythagoras"],
    check: [
      {
        id: "d1",
        question: "In a right triangle, what ratio defines sin A?",
        answer:
          "sin A is the side opposite A divided by the hypotenuse; it is a ratio, so it has no units.",
        targets: ["trig-ratios"],
      },
      {
        id: "d2",
        question: "State Pythagoras' theorem for a right triangle with legs a and b and hypotenuse c.",
        answer: "a² + b² = c², where c is the side opposite the right angle.",
        targets: ["pythagoras"],
      },
    ],
  },
  introduction: {
    hook:
      "A surveyor measures two angles and one side of a triangular plot. There is no right angle, so Pythagoras does not apply. The sine rule ties each side to the angle opposite it. The cosine rule ties three sides to one angle. The wrong choice is not a small slip. Each rule needs its own pairing of facts.",
    why:
      "Both rules are often memorised and then picked by trial. The facts in front of you make the choice for you. A side with its opposite angle points to the sine rule. Two sides and the angle between them points to the cosine rule. This lesson starts with the labels. The usual error is a side paired with the wrong angle.",
  },
  explanation: [
    {
      heading: "Label sides by the angle they face",
      paragraphs: [
        "Side a sits opposite angle A, side b faces B and side c faces C. The labels belong to the triangle, not to the page. So a side and an angle form a pair only when they face each other. Write every known value beside its partner before you start. A side next to an angle is not a pair, however tidy the diagram looks. Marking the triangle with matching letters keeps the pairs obvious. A quick sketch with the letters on it costs seconds and saves errors.",
        "The longest side always faces the largest angle. That ordering hands you a free check on any answer. If the side opposite the largest angle comes out shortest, something is wrong. Look at the arithmetic first, then look at the pairing. The same order tells you whether an angle should be acute or obtuse. An obtuse angle must sit opposite the longest side of the three. This idea assumes the measurements describe a real triangle. Three lengths that break the triangle inequality cannot form one at all.",
        "Many pupils label the side next to angle A as a, because that looks natural. That naming breaks both rules at once. Rename the sides from the angles they face before choosing a rule. It takes one careful pass over the diagram. After that, every formula reads straight from the picture.",
      ],
    },
    {
      heading: "The sine rule needs a matching pair",
      paragraphs: [
        "Sine turns an angle into a ratio: draw a right-angled triangle, and sine is the side facing that angle divided by the hypotenuse. The sine rule says a ÷ sin A = b ÷ sin B = c ÷ sin C. One complete pair is the price of using it. You also need one further side or angle from the other pair. To find a side, rearrange to b = a sin B ÷ sin A. To find an angle, use sin B = b sin A ÷ a. Take a triangle with a = 5 facing 30°, and let angle B be 90°. Then b = 5 × sin 90° ÷ sin 30° = 10. That answer is the longest side, which fits the largest angle. Every equation holds only if the paired values truly face each other.",
        "Two sides and an angle that is not between them can cause trouble. An angle and its supplement share the same sine. Both 60° and 120° give sin 60° ≈ 0.866, to three decimal places. So a calculated acute angle may hide an obtuse partner. The angle sum or the diagram usually settles which one is meant. If the largest angle is not yet known, both triangles may be valid. Reporting the acute answer alone can therefore lose a real second triangle. The rule itself assumes a genuine triangle, so check the angle sum too.",
      ],
    },
    {
      heading: "The cosine rule generalises Pythagoras",
      paragraphs: [
        "The cosine rule reads c² = a² + b² − 2ab cos C. The angle C is the one between sides a and b. Put C = 90°, and cos 90° = 0, so the rule becomes Pythagoras. At any other angle the last term bends the total up or down. Take sides 7 and 5 with an included angle of 60°. Then c² = 49 + 25 − 2 × 7 × 5 × 0.5 = 39. The third side is √39 ≈ 6.24, which sits between 5 and 7. The rule assumes the angle given is the included one.",
        "Three sides let you find an angle by rearranging the same rule. Then cos C = (a² + b² − c²) ÷ (2ab). A value outside −1 to 1 cannot be the cosine of a real angle. Then the three lengths do not make a triangle, or a number is wrong. The area formula A = ½ab sin C uses the included angle as well. That assumption matters, because the two sides can hinge. As they swing, the area changes while the sides stay the same length. Sides 6 and 8 around 30° give an area of 12 square units. The same sides around 90° would give 24, so the angle is doing real work.",
        "Check the picture against the numbers before you trust the result. The longest side must face the largest angle, and the other sides follow in order. An area must be positive, and a triangle's sine values are positive. A side longer than the other two added together is impossible. A cosine too large for the angle it claims also points to a slip. When one of these checks fails, look again at the labels.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "A, B and C are angles in degrees; a, b and c are the sides opposite them, in cm; sine is opposite ÷ hypotenuse for an angle. The sine rule says a/sin A = b/sin B = c/sin C.",
      notation: "a / sin A = b / sin B = c / sin C",
      caption:
        "Use the rule when one fraction is complete and the other holds the unknown. The side and the angle inside a fraction must face each other. That pairing is the whole condition.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "C is an angle in degrees; a, b and c are sides in cm; squared means times itself. Cosine is adjacent ÷ hypotenuse; the rule says c² = a² + b² − 2ab cos C, where c is opposite C.",
      notation: "c² = a² + b² − 2ab cos C",
      caption:
        "At 90° the cosine of 90° is 0, so the rule becomes Pythagoras' theorem: c² = a² + b². The angle C sits between sides a and b.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "C is an angle in degrees; a and b are side lengths in cm around C. Sine is opposite ÷ hypotenuse for an angle; the formula says area = ½ab sin C.",
      notation: "Area = ½ab sin C",
      caption:
        "With sides 6 and 8 around an angle of 30°, the area is ½ × 6 × 8 × 0.5 = 12 square units. Hinging the same two sides changes the area. That is why the angle has to be given.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "In a triangle, angle A = 40°, angle B = 75° and side a = 8 cm. Find side b.",
      steps: [
        {
          move: "Use the sine rule with the complete pair a and A. The unknown b pairs with B.",
          why:
            "Side a is opposite A, and side b is opposite B. Each fraction holds a matching pair, which is the condition for this rule.",
        },
        {
          move: "Rearrange to b = a sin B / sin A, which gives 8 sin 75° / sin 40°.",
          why:
            "Multiplying both sides by sin B leaves b alone. The known side is multiplied by the ratio of the two sines.",
        },
        {
          move: "Evaluate to reach b ≈ 12.0 cm.",
          why:
            "The answer is longer than side a, and B is larger than A. So the side-to-angle ordering holds.",
        },
      ],
      answer: "b ≈ 12.0 cm.",
    },
    {
      id: "w2",
      prompt:
        "Two sides of a triangle are 7 cm and 9 cm, and the angle between them is 60°. Find the third side.",
      steps: [
        {
          move: "Use the cosine rule with a = 7, b = 9 and C = 60°, where c is the unknown.",
          why:
            "The known angle sits between the two known sides, which is the cosine-rule shape. The sine rule has no complete pair here.",
        },
        {
          move: "Substitute to get c² = 49 + 81 − 2 × 7 × 9 × cos 60° = 130 − 63 = 67.",
          why:
            "cos 60° = 0.5, so the correction term is 63. The square of the third side is 67, and not 130.",
        },
        {
          move: "Take the positive root, which gives c = √67 ≈ 8.19 cm.",
          why:
            "A length cannot be negative. The answer lies between 7 and 9, which fits an angle between the two known sides.",
        },
      ],
      answer: "c = √67 ≈ 8.19 cm.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "The sine rule can be used with any side and any angle in the triangle.",
      whyItFails:
        "The sine rule pairs a side with its opposite angle. A side and a neighbouring angle do not make a valid fraction. The equation is wrong from the start, even when the numbers look plausible. The result will fail the triangle.",
      correction:
        "Label each side with the angle it faces before you substitute. If a fraction mixes a side with an angle that is not opposite, stop. Relabel before you substitute.",
      contrast: {
        wrong: "Use side a with angle B because both are known.",
        right: "Use side a with angle A, and side b with angle B.",
      },
    },
    {
      id: "m2",
      belief: "The cosine rule always gives the longest side.",
      whyItFails:
        "The rule gives the side opposite the angle you used. That side may be any of the three. It is not a formula for the longest side. With a small included angle the opposite side can be shorter than a given side.",
      correction:
        "Name the side opposite the included angle, and solve for it. Then check the answer against the triangle inequality and the side-angle ordering.",
      contrast: {
        wrong: "c must be the longest side because it is by itself.",
        right: "c is the side opposite angle C; its length depends on the included angle.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A triangle has angle A = 30°, angle B = 90° and side a = 7 cm. Find side b.",
      hint: "This is a sine-rule pair: a goes with A, and b goes with B.",
      answer: "b = 7 sin 90° / sin 30° = 14 cm.",
      feedback: {
        correct: "You used the complete pair, and you took the sine of 90° as 1.",
        incorrect:
          "The pair is a with A and b with B. sin 90° = 1 and sin 30° = 0.5, so b = 7 / 0.5 = 14 cm.",
      },
    },
    {
      id: "p2",
      prompt:
        "Two sides are 3 cm and 4 cm with an included angle of 60°. Find the third side.",
      hint: "Use c² = a² + b² − 2ab cos C, with cos 60° = 0.5.",
      answer: "c² = 9 + 16 − 12 = 13, so c = √13 ≈ 3.61 cm.",
      feedback: {
        correct: "You subtracted the cosine correction instead of adding it.",
        incorrect:
          "The correction is 2 × 3 × 4 × 0.5 = 12, so c² = 25 − 12 = 13. The third side is about 3.61 cm.",
      },
    },
    {
      id: "p3",
      prompt: "A triangle has sides 6 cm and 8 cm, with 30° between them. Find its area.",
      hint: "Use ½ab sin C, and keep the angle between the two given sides.",
      answer: "Area = ½ × 6 × 8 × sin 30° = 12 cm².",
      feedback: {
        correct: "You used the included angle and halved the product.",
        incorrect:
          "The formula is ½ab sin C, with sin 30° = 0.5. So the area is ½ × 6 × 8 × 0.5 = 12 cm².",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "In a triangle, angle A = 30°, angle B = 90° and side a = 7 cm. What is side b, in centimetres?",
      modelAnswer: "14",
      marking: [
        "Uses the sine rule with a opposite A and b opposite B.",
        "Substitutes sin 90° = 1 and sin 30° = 0.5.",
      ],
      check: { accepted: ["14", "14 cm", "fourteen"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Two sides are 7 cm and 9 cm with an included angle of 60°. What is the square of the third side?",
      modelAnswer: "67",
      marking: [
        "Uses the cosine rule with the included angle.",
        "Computes 49 + 81 − 63 = 67.",
      ],
      check: { accepted: ["67", "sixty seven"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain how you decide between the sine rule and the cosine rule. Use one example of each. Name the information that rules the other one out.",
      modelAnswer:
        "Use the sine rule when a side and its opposite angle form a complete pair, as with a = 8 opposite A = 40° and b opposite B = 75°. Use the cosine rule when two sides and the included angle are known, or when all three sides are known, as with sides 7 and 9 and the 60° angle between them. The sine rule is unsuitable for the second case because no side is paired with its opposite angle; the cosine rule is unsuitable for the first because it needs the angle between two known sides.",
      marking: [
        "Names the matching side-and-opposite-angle pair as the sine-rule condition.",
        "Names two sides with the included angle, or three sides, as the cosine-rule condition.",
        "Explains why the other rule lacks the required information in each example.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A triangular solar panel has two edges of 1.8 m and 2.4 m meeting at 35°. A second design uses the same two edges but a 55° angle. Which design has the larger area, and by how much? Explain why the third edge alone would not settle the area.",
      whyItTransfers:
        "The lesson computes a single area from an included angle. Comparing two designs requires the learner to see the angle as a variable and to explain why three side lengths determine a triangle but an area needs the included angle in this formula.",
      answer:
        "Area = ½ × 1.8 × 2.4 × sin C. At 35° the area is about 1.24 m²; at 55° it is about 1.77 m², so the 55° design is larger by about 0.53 m². Knowing the third edge would determine the triangle, but the area formula still needs the angle between the two known edges; a side length alone does not tell you how the edges hinge.",
      marking: [
        "Uses the area formula with the included angle for both designs.",
        "Computes both areas and states the difference with units.",
        "Explains that the included angle, not merely a third side, is what the area formula uses.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "State the sine rule.",
      answer: "a / sin A = b / sin B = c / sin C, with each side opposite its matching angle.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "When is the cosine rule the natural choice?",
      answer:
        "When two sides and the included angle are known, or when all three sides are known and an angle is required.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why does the area formula use sin C rather than cos C?",
      answer:
        "The area is ½ab sin C; the sine gives the height component perpendicular to the base, while the cosine would give the projection along it.",
      when: "month-later",
    },
  ],
  summary: [
    "Label each side with the angle it faces; the longest side faces the largest angle.",
    "The sine rule needs a complete side-and-opposite-angle pair.",
    "The cosine rule needs two sides and the included angle, or three sides.",
    "The area formula ½ab sin C needs the angle between the two known sides.",
  ],
});

export const MATHS_CIRCLE_AREA_ARC = defineGapLesson({
  conceptId: "circle-area-arc",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, geometry and measures: arcs, sectors and circles",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE mathematics subject content for circles, arcs and sectors. The examples are original.",
  },
  objectives: [
    {
      statement:
        "Find the area of a sector. Find the length of its arc. Do both as a fraction of the whole circle.",
      evidence:
        "For a sector of radius 6 cm and angle 60°, the learner computes the area as 6π cm² and the arc length as 2π cm.",
    },
    {
      statement:
        "Find the perimeter of a sector. Add the two radii to the arc.",
      evidence:
        "The learner computes the perimeter of the 60° sector as 12 + 2π cm, not 2π alone.",
    },
    {
      statement:
        "Say why the fraction θ/360 works for the area and for the circumference. Use it to check each answer against the whole circle.",
      evidence:
        "The learner states that a sector is the same fraction of the circle's area and boundary, and checks that each sector answer is smaller than the full circle.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["area-perimeter"],
    check: [
      {
        id: "d1",
        question: "What is the area of a circle? Its radius is r.",
        answer:
          "πr². The radius is squared, not doubled. The radius is the line from the centre to the edge.",
        targets: ["area-perimeter"],
      },
      {
        id: "d2",
        question: "What is the circumference of a circle of radius r?",
        answer:
          "2πr. It is also πd. The circumference is the distance all the way round. The diameter is twice the radius.",
        targets: ["area-perimeter"],
      },
    ],
  },
  introduction: {
    hook:
      "A pizza is cut into six equal slices. Each slice is one sixth of the pizza. So it has one sixth of the area. It has one sixth of the crust too. The angle at the centre is 60°. That is 360° ÷ 6. A slice with straight sides is called a sector. A sector is the part of a circle between two radii. Each radius is a line from the centre to the edge. One idea covers the area and the crust. Take the fraction of the circle. Then take the same fraction of the whole.",
    why:
      "Two sector formulas look alike. So learners mix up which one uses the radius squared. The fraction idea removes that need. A sector is a slice of the same circle. So the same fraction applies to its area and to its edge. The lesson also keeps arc length apart from perimeter. A slice's edge includes two straight radii. It is not only the curved arc.",
  },
  explanation: [
    {
      heading: "The angle at the centre gives the fraction",
      paragraphs: [
        "A full turn is 360 degrees. A sector is a slice cut by two radii. Its angle at the centre tells you how big the slice is. Divide that angle by 360. The answer is the fraction of the circle the sector takes. At 60° the fraction is one sixth. At 90° it is one quarter. At 180° it is one half. A 30° slice is one twelfth. A 120° slice is one third. The fraction compares two angles, so it has no units. It works for every part of the same circle.",
        "The arc is the curved part of the edge. Its length is that fraction of the circumference. A circle's circumference is 2πr, so the arc is (θ/360) × 2πr. The sector's area is the same fraction of the circle's area. A circle's area is πr², so the sector's area is (θ/360) × πr². The two formulas look alike. Only the whole they take a fraction of is different. π is about 3.14 for every circle.",
      ],
    },
    {
      heading: "Perimeter is not the same as arc length",
      paragraphs: [
        "A sector's edge has three parts. One part is the arc. The other two are the radii from the centre. Each radius runs from the centre to the end of the arc. So the perimeter is the arc plus 2r. A 60° sector with radius 6 cm has an arc of 2π cm. Its perimeter is 2π + 12 cm. A learner who writes 2π cm has measured only the curve. The straight sides are still part of the distance round. Think of a slice of pizza. The crust is the arc. The two cut edges are the radii.",
        "A semicircle is a good check on the rule. Its angle is 180°, so its fraction is one half. Its arc is half the circumference, which is πr. Its straight edge is the diameter, which is 2r. So its perimeter is πr + 2r. A full circle has no straight radii on its edge. That is why its perimeter is just 2πr. The fraction rule still holds in every case. The shape at the ends is what changes.",
      ],
    },
    {
      heading: "Check every sector against the whole circle",
      paragraphs: [
        "Every sector answer must be smaller than the whole circle. Its area is less than πr². Its arc is shorter than 2πr. That is true for every angle below 360°. An area bigger than πr² cannot be right. An arc longer than the circumference cannot be right either. An answer equal to the whole circle means the fraction came out as 1. Check the angle you put in. One sixth of 36π is 6π. That is well under 36π, so it passes. A 300° slice is large, but its area is still under πr².",
        "The units follow the maths. Area multiplies two lengths, so it uses square units. Arc length and perimeter are lengths, so they use the unit of the radius. A radius of 6 cm gives an area in cm². It gives an arc and a perimeter in cm. Watch the units when you check an answer. A sector area in cm means 2πr was used by mistake. If the question asks for cm², it wants the area, not the arc. Match the unit in the question with the unit in your answer.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "r is the radius in cm; θ is the sector angle in degrees; π is pi, the circle ratio with no unit. The formulas give θ/360 of πr² (r squared, r × r) for area and 2πr for arc length.",
      notation: "Area of sector = (θ/360) × πr²\nArc length = (θ/360) × 2πr",
      caption:
        "Here θ = 60° and r = 6. The fraction is one sixth. The area is 6π cm². The arc is 2π cm. Each is one sixth of the full measure.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "r is the radius in cm; θ is the sector angle in degrees; π is pi, the circle ratio with no unit. The formula says the perimeter adds the arc (θ/360 × 2πr) to the two radii.",
      notation: "Perimeter of sector = arc length + 2r = (θ/360) × 2πr + 2r",
      caption:
        "The 60° sector with radius 6 has perimeter 2π + 12 cm. The 12 comes from the two straight edges. It does not come from the arc.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "The angle of a sector is a fraction of a full turn. That fraction links the angle to the length and to the area.",
      notation: "60° / 360° = 1/6; 90° / 360° = 1/4; 180° / 360° = 1/2",
      caption:
        "The fraction has no units. It multiplies the full-circle length or area without changing its value. That is why one idea covers both formulas.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Find the area of a sector with radius 6 cm and centre angle 60°. Give the answer in terms of π.",
      steps: [
        {
          move: "Write the fraction: 60/360 = 1/6.",
          why:
            "The angle is one sixth of a full turn. So the area is one sixth of the circle's area.",
        },
        {
          move: "Work out the whole circle's area: π × 6² = 36π cm².",
          why:
            "The radius is squared, not doubled. The whole area is what the fraction reduces.",
        },
        {
          move: "Multiply: (1/6) × 36π = 6π cm².",
          why:
            "The answer is smaller than 36π, as a sector must be. The unit is square centimetres, because it is an area.",
        },
      ],
      answer: "6π cm², approximately 18.85 cm².",
    },
    {
      id: "w2",
      prompt:
        "Find the perimeter of the same sector. The radius is 6 cm and the angle is 60°.",
      steps: [
        {
          move: "Find the arc length: (1/6) × 2π × 6 = 2π cm.",
          why:
            "The arc is the same fraction of the circumference. The circumference is 12π, so one sixth is 2π.",
        },
        {
          move: "Add the two radii: 2π + 6 + 6.",
          why:
            "The edge includes the two straight sides from the centre. It is not only the curved part.",
        },
        {
          move: "The perimeter is 12 + 2π cm. That is about 18.28 cm.",
          why:
            "The straight sides give 12 cm. The arc gives about 6.28 cm. The total is larger than either part.",
        },
      ],
      answer: "12 + 2π cm, approximately 18.28 cm.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "The area of a sector is (θ/360) × 2πr.",
      whyItFails:
        "2πr is the circumference. That is a length. A fraction of a length is still a length, not an area. Area needs two length factors. So the area formula uses πr². The two formulas look alike because both use the same fraction. Their wholes are different.",
      correction:
        "Decide what the question asks for. It asks either for a distance round the edge or for a surface inside. Use 2πr for the arc and πr² for the area. Then attach the right units.",
      contrast: {
        wrong: "Sector area = (60/360) × 2π × 6 = 2π cm",
        right: "Sector area = (60/360) × π × 6² = 6π cm²",
      },
    },
    {
      id: "m2",
      belief: "The perimeter of a sector is just its arc length.",
      whyItFails:
        "The arc is only the curved part of the edge. The sector also has two straight radii. They run from the centre to the ends of the arc. Reporting the arc alone undercounts the distance round the shape.",
      correction:
        "Add the arc to 2r. A 60° sector of radius 6 has perimeter 2π + 12 cm. It is not 2π cm.",
      contrast: {
        wrong: "Perimeter = 2π cm",
        right: "Perimeter = 2π + 12 cm",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "A sector has radius 4 cm and angle 90°. Find its area.",
      hint: "A quarter of the circle's area, πr².",
      answer: "A quarter of 16π is 4π cm².",
      feedback: {
        correct: "You used the quarter fraction and the area formula.",
        incorrect:
          "90° is one quarter of 360°, and the whole area is 16π. The sector area is 4π cm².",
      },
    },
    {
      id: "p2",
      prompt: "A sector has radius 10 cm and angle 36°. Find its arc length.",
      hint: "36° is one tenth of a full turn; the circumference is 20π.",
      answer: "One tenth of 20π is 2π cm.",
      feedback: {
        correct: "You applied the fraction to the circumference rather than the area.",
        incorrect:
          "The circumference is 2π × 10 = 20π. One tenth of that is 2π cm, a length.",
      },
    },
    {
      id: "p3",
      prompt: "A sector has radius 5 cm and angle 180°. What is its perimeter?",
      hint: "A semicircle's boundary is the arc plus the diameter.",
      answer: "Arc = 5π cm; perimeter = 5π + 10 cm.",
      feedback: {
        correct: "You added the diameter, which is the two radii joined.",
        incorrect:
          "The arc is half the circumference, 5π. The straight edge is the diameter, 10 cm, so the perimeter is 5π + 10 cm.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Find the area of a sector with radius 6 cm. Its angle is 60°. Give the answer in terms of π.",
      modelAnswer: "6π",
      marking: [
        "Uses the fraction 60/360 = 1/6.",
        "Multiplies by πr² = 36π to get 6π.",
      ],
      check: { accepted: ["6π", "6 pi", "6π cm²", "6 pi cm²"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Find the arc length of the same sector. Its radius is 6 cm and its angle is 60°. Give the answer in terms of π.",
      modelAnswer: "2π",
      marking: [
        "Uses the same fraction 1/6 on the circumference.",
        "Multiplies 1/6 by 12π to get 2π.",
      ],
      check: { accepted: ["2π", "2 pi", "2π cm", "2 pi cm"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Say why the fraction θ/360 works for the area and for the arc length. Say why a sector's perimeter is not just its arc length.",
      modelAnswer:
        "A sector is the part of the circle swept by an angle θ. So it is θ/360 of the whole circle. That fraction applies to the area πr². It also applies to the circumference 2πr. Both are properties of the same whole. The arc is only the curved part of the edge. The perimeter also includes the two radii. They run from the centre to the ends of the arc. So the perimeter is the arc plus 2r.",
      marking: [
        "Explains the sector as the same fraction of the whole circle in both measures.",
        "Names πr² and 2πr as the two wholes the fraction multiplies.",
        "Distinguishes the arc from the two straight radii in the perimeter.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A running track has two straight sections of 80 m and two semicircular ends of radius 30 m. Calculate the total length of one lap. Find the area enclosed. Say which parts use the circle formulas and which do not.",
      whyItTransfers:
        "The lesson treats a single sector. The track combines straight and curved parts and asks for both boundary and area, so the learner must decompose the shape and avoid applying a sector formula to the rectangle.",
      answer:
        "The two semicircles make one full circle of radius 30: circumference 60π m, area 900π m². The two straights add 160 m to the boundary. The rectangle between them is 80 m by 60 m, area 4800 m². Total lap = 160 + 60π m; total area = 4800 + 900π m².",
      marking: [
        "Combines the two semicircles into one circle and uses the correct circumference and area.",
        "Adds both straight sections to the boundary.",
        "Separates the rectangular area from the circular area.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What fraction of a circle is a 90° sector?",
      answer: "One quarter, because 90/360 = 1/4.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is the arc length formula for a sector?",
      answer: "(θ/360) × 2πr, the same fraction of the circumference.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "What two parts make up the perimeter of a sector?",
      answer: "The arc and the two radii, so perimeter = arc + 2r.",
      when: "month-later",
    },
  ],
  summary: [
    "A sector is θ/360 of the whole circle. The same fraction applies to the area and to the circumference.",
    "Sector area is (θ/360) × πr². Arc length is (θ/360) × 2πr.",
    "The perimeter of a sector is the arc plus the two radii. It is not the arc alone.",
    "Check the area against πr² and the arc against 2πr. Keep square units for area.",
  ],
});
