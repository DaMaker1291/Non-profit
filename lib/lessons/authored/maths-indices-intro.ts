import type { AuthoredLesson } from "../../lesson-contract";

// AN INDEX COUNTS COPIES, AND EVERY LAW IS A COUNTING RULE.
//
// The reported failure is not "cannot evaluate a power". It is that the index is
// read as a multiplier (3⁴ = 12), that the multiplication law is applied to
// addition (a² + a³ = a⁵), and that zero, negative and fractional indices are
// memorised as three unrelated exceptions. This lesson derives each law from
// writing the copies out, makes the same-base condition explicit, and gives the
// learner one routine for any doubtful claim: substitute a small number and
// evaluate both sides.
export const MATHS_INDICES_INTRO: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "indices-intro",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, number: integer and fractional indices, roots, and the laws of indices for multiplying and dividing powers",
    level: "Key Stage 3 to GCSE Foundation and Higher",
    note:
      "Scope cited against the published GCSE mathematics subject content for number. The lesson derives the laws rather than asking for recall, and keeps the same-base condition explicit. No specification, textbook or commercial lesson text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Explain an index as a count of repeated factors. Work out a power without treating the index as a multiplier.",
      evidence:
        "The learner says 3⁴ is 3 × 3 × 3 × 3 = 81 rather than 12, explains why 2¹⁰ is 1024 rather than 20, and reads 2x³ as 2 × x³ rather than (2x)³.",
    },
    {
      statement:
        "Use the multiplication, division and power laws on expressions with the same base. Say why each law is true.",
      evidence:
        "The learner simplifies 3a² × 4a³ to 12a⁵, 8x⁵ ÷ 2x² to 4x³ and (2x³)² × x⁴ to 4x¹⁰, deriving the index arithmetic from written copies and refusing to combine 2³ × 3² into one power.",
    },
    {
      statement:
        "Explain and work out zero, negative and fractional indices. Derive them from the division law and from the reverse of multiplication.",
      evidence:
        "The learner derives a⁰ = 1 from aⁿ ÷ aⁿ, evaluates 2⁻³ as 1/8, and evaluates 27²⁄³ as 9 by taking the cube root before squaring, stating which number is the root and which is the power.",
    },
  ],

  priorKnowledge: {
    // The genome declares `order-ops` as the only prerequisite. The two checks
    // are the evaluation order this lesson relies on when a coefficient, a
    // bracket and a power appear in one expression.
    conceptIds: ["order-ops"],
    check: [
      {
        id: "d1",
        question: "Evaluate 2 + 3 × 4.",
        answer:
          "14. Multiplication goes before addition here. So 3 × 4 = 12, then 2 + 12 = 14. Reading left to right would give 20. That is the answer to the next check.",
        targets: ["order-ops"],
      },
      {
        id: "d2",
        question: "Evaluate (2 + 3) × 4.",
        answer:
          "20. The bracket is worked out first. 2 + 3 = 5, then 5 × 4 = 20. A bracket changes which operation acts first. In this lesson a bracket also changes the base of a power.",
        targets: ["order-ops"],
      },
    ],
  },

  introduction: {
    hook:
      "A sheet of paper is about 0.1 mm thick. Fold it in half ten times. The stack would be 0.1 × 2¹⁰ = 102.4 mm thick. That is about the width of your hand. The stack has 1024 layers. It does not have 10 × 2 = 20 layers. The small raised number here is called the index. The index counts how many copies you multiply. So a repeated doubling grows much faster than a repeated addition. The same shorthand shows why 2⁵ × 2³ = 2⁸. But 2⁵ + 2³ is 40. The multiplication law joins copies. Addition does not.",
    why:
      "An index is not a new operation. It is shorthand for repeated multiplication. That is why the laws are simple. Take a² × a³. Writing it out gives five copies of a, so the counts add. Dividing a⁵ by a² cancels two of them. (a²)³ is three groups of two copies. The laws hold only when the base is the same. Copies of different numbers cannot be counted together. Zero, negative and fractional indices are not three separate exceptions. The power a⁰ comes from dividing a power by itself. The power a⁻² comes from carrying the subtraction below zero. The power a¹⁄² comes from asking which number times itself gives a. The lesson ends with one check for any doubtful claim. Put in a small number. Work out both sides.",
  },

  explanation: [
    {
      heading: "The index counts copies. It does not multiply.",
      paragraphs: [
        "The symbol aⁿ means n copies of a multiplied together. So a⁵ = a × a × a × a × a. The a is the base. The base is the number being multiplied. The 5 is the index. Another name for the index is the exponent. The index counts copies. It is not a multiplier. 3⁴ = 3 × 3 × 3 × 3 = 81. It is not 3 × 4 = 12. In the same way 2¹⁰ = 1024, not 20. To evaluate a power is to work out its value. This is why powers grow so fast. Doubling the index squares the value, because a²ⁿ = (aⁿ)². Doubling a multiplier only doubles the result.",
        "The notation is already in the units for area and volume. A square of side 5 cm has area 5² = 25 cm². That is 5 × 5 squares of 1 cm². A cube of side 5 cm has volume 5³ = 125 cm³. In algebra the same shorthand keeps expressions short. The product x · x · x is x³. The power belongs only to the number it is written on. So 2x³ means 2 × x³. The 2 is the coefficient. A coefficient is the number that multiplies the letter part. A bracket changes the base. (2x)³ = 8x³, while 2x³ = 2 × x³.",
      ],
    },
    {
      heading: "Multiplying adds the counts. Dividing subtracts them.",
      paragraphs: [
        "Start with a² × a³ = (a × a)(a × a × a) = a⁵. The two groups of copies are written one after the other. So their counts add. In general aᵐ × aⁿ = aᵐ⁺ⁿ. This holds only when the base is the same. That condition is not decoration. 2³ × 2² = 2⁵. But 2³ × 3² cannot be written as one power. The copies are of different numbers. Its value is 8 × 9 = 72, not 6⁵.",
        "Division cancels copies. Now divide a⁵ by a². Two copies cancel, and three are left. So aᵐ ÷ aⁿ = aᵐ⁻ⁿ, as long as a is not zero. Coefficients are handled apart from the powers. A coefficient is not a power of the base. 3a² × 4a³ = (3 × 4)(a² × a³) = 12a⁵. Also 8x⁵ ÷ 2x² = 4x³. A power raised to a power multiplies the indices. (a²)³ means three copies of a². That is six copies of a. So (aᵐ)ⁿ = aᵐⁿ. This is a different law from multiplication. Mixing up the two is the most common index error.",
      ],
    },
    {
      heading: "Zero and negative indices carry on the pattern.",
      paragraphs: [
        "The rule is a⁰ = 1 for any base that is not zero. It is not a definition invented to fill a gap. Divide aⁿ by aⁿ. That gives aⁿ⁻ⁿ = a⁰. For example 5³ ÷ 5³ = 125 ÷ 125 = 1. So 5⁰ = 1. The base must not be zero. 0ⁿ ÷ 0ⁿ would divide by zero. 0⁰ is undefined. A value is undefined when the rule gives no answer at all. Zero to a negative power is undefined for the same reason.",
        "A negative index means a reciprocal. A reciprocal is 1 divided by the number. A negative index is not a negative value. The subtraction law keeps going below zero. 2² ÷ 2⁵ = 2⁻³. The same division is 4 ÷ 32 = 1/8. So 2⁻³ = 1/8. In general a⁻ⁿ = 1/aⁿ, as long as a is not zero. The result is positive whenever a is positive. The descending powers of 2 show the pattern with no algebra. 32, 16, 8, 4, 2, 1, 1/2, 1/4. Each term is half the one before. A negative index moves the power below the fraction bar. It does not change the sign of the answer.",
      ],
    },
    {
      heading: "A fractional index is a root. Two traps remain.",
      paragraphs: [
        "A fractional index means a root. A root is a number that multiplies by itself to give the base. The square root of a squares to a. The cube root of a cubes to a. The fourth root of a gives a when it is used four times. If a¹⁄² × a¹⁄² = a¹, then a¹⁄² times itself gives a. So a¹⁄² = √a, for a ≥ 0. The denominator of the fraction is the root. The numerator is the power. So aᵐ⁄ⁿ = (ⁿ√a)ᵐ. Then 16³⁄⁴ = (⁴√16)³ = 2³ = 8. The fourth root of 16 is 2. Then 2 cubed is 8. Also 27²⁄³ = (³√27)² = 3² = 9. A fractional index does not mean multiply by the fraction. 16³⁄⁴ is 8, not 12.",
        "Two traps survive every rule above. The first is where the power belongs. 2x³ means 2 × x³. But (2x)³ means (2x)(2x)(2x) = 8x³. With x = 2 the first is 16 and the second is 64. A missing bracket is not a small difference. The second trap is using a law on the wrong operation. Multiplying gives a² × a³ = a⁵. But a² + a³ is not a⁵. With a = 2 it is 4 + 8 = 12, while a⁵ is 32. When a law is in doubt, substitute a small number. To substitute means to put a number in place of the letter. Then work out both sides. A rule that fails at a = 2 is not a rule.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "a is the base number, no unit; a² is a × a, a³ is a × a × a. Laws say indices add when multiplying and multiply for a power, so a² × a³ = a⁵ and (a²)³ = a⁶.",
      notation:
        "a² × a³ = (a·a)(a·a·a) = a⁵   ·   a⁵ ÷ a² = a³   ·   (a²)³ = a⁶   ·   3a² × 4a³ = 12a⁵",
      caption:
        "The first line has two copies, then three copies. That is five in total, so the indices add. The second line cancels two of the five copies. Three are left, so the indices subtract. The third line is three groups of two copies. That is six in total, so the indices multiply. The coefficient 3 × 4 is separate. It counts whole terms, not copies of a.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "The descending powers of 2 show a pattern: 2⁵ 32, 2⁴ 16, 2³ 8, 2² 4, 2¹ 2, 2⁰ 1. Each step divides by 2, so 2⁻¹ is 1/2 and 2⁻² is 1/4.",
      notation:
        "2⁵ 32 · 2⁴ 16 · 2³ 8 · 2² 4 · 2¹ 2 · 2⁰ 1 · 2⁻¹ 1/2 · 2⁻² 1/4   ·   each term is the one before divided by 2",
      caption:
        "Every step divides by 2. Going past 2¹ forces 2⁰ = 1. Then 2⁻¹ = 1/2 and 2⁻² = 1/4. The values stay positive. Only the index becomes negative. A negative index records a division, not a negative number.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "a is the base number, no unit; a fractional index takes a root (a square root for ½) then a power. The rule shows 16³⁄⁴ = (⁴√16)³ = 8, taking the fourth root then cubing.",
      notation:
        "16³⁄⁴ = (⁴√16)³ = 2³ = 8   ·   27²⁄³ = (³√27)² = 3² = 9   ·   aᵐ⁄ⁿ = (ⁿ√a)ᵐ",
      caption:
        "The order is a choice, not a rule. You can take the root before or after the power. Taking the root first keeps the numbers small. The fourth root of 16 is 2, then 2³ is 8. Raising first would give the fourth root of 4096. That is the same 8, but harder to see.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Simplify 3a² × 4a³. Check the result with a = 2.",
      steps: [
        {
          move: "Multiply the coefficients: 3 × 4 = 12.",
          why:
            "The coefficient counts whole copies of a² and a³. It is not a power of a, so the index law does not touch it. It multiplies on its own.",
        },
        {
          move: "Add the indices of the same base: a² × a³ = a²⁺³ = a⁵.",
          why:
            "Write the copies out. (a × a)(a × a × a) is five copies of a. The multiplication sign has already joined the groups. So the counts add, and do not multiply.",
        },
        {
          move: "Join the two parts: 3a² × 4a³ = 12a⁵.",
          why:
            "The expression is a number times a power. The coefficient and the power are multiplied, not added. Writing 12a⁵ keeps the coefficient outside the power. That is what the original expression meant.",
        },
        {
          move: "Check with a = 2. The original is 3 × 4 × 4 × 8 = 384. And 12a⁵ is 12 × 32 = 384.",
          why:
            "A substitution works out the original and the answer apart. A wrong coefficient or a wrong index would give two different numbers. Neat working cannot hide that, because both the 12 and the 5 must survive.",
        },
      ],
      answer: "12a⁵",
    },
    {
      id: "w2",
      prompt: "Simplify (2x³)² × x⁴. Check the result with x = 2.",
      steps: [
        {
          move: "Square the coefficient. Double the index inside the bracket. (2x³)² = 2² × x⁶ = 4x⁶.",
          why:
            "The bracket makes 2x³ the base. So the power applies to both parts: (2x³)(2x³). The coefficient is squared. The index is multiplied, because three copies squared is six copies.",
        },
        {
          move: "Multiply by x⁴: 4x⁶ × x⁴ = 4x⁶⁺⁴ = 4x¹⁰.",
          why:
            "Both bases are now x. So the multiplication law adds the counts. Six copies and four copies make ten. The coefficient 4 stays as it is. The power x⁴ has no coefficient of its own beyond 1.",
        },
        {
          move: "Check with x = 2. (2 × 8)² = 256, then 256 × 16 = 4096. And 4 × 2¹⁰ = 4 × 1024 = 4096.",
          why:
            "The check runs the original operations in their original order. That includes the bracket. So it catches a power on the wrong base. It also catches an index added instead of multiplied.",
        },
      ],
      answer: "4x¹⁰",
    },
    {
      id: "w3",
      prompt: "Work out 27²⁄³ without a calculator.",
      steps: [
        {
          move: "Read the denominator as a root. 27¹⁄³ = ∛27 = 3, because 3³ = 27.",
          why:
            "The denominator 3 asks which number cubes to 27. That is the cube root. Finding it first keeps the numbers small.",
        },
        {
          move: "Read the numerator as a power. Raise the root to the power 2, so 3² = 9.",
          why:
            "The numerator counts how many copies of the root you multiply. Root first, then square, gives the same answer. The arithmetic is easier this way.",
        },
        {
          move: "Check by turning the index round. 9³⁄² = (√9)³ = 3³ = 27. That returns the base, so 27²⁄³ = 9 is consistent.",
          why:
            "The indices 2/3 and 3/2 multiply to 1. So one undoes the other, and the base must come back. A wrong root or a wrong power would not come back to 27.",
        },
        {
          move: "State the result: 27²⁄³ = 9. The denominator 3 gave the root 3. The numerator 2 gave the square 9.",
          why:
            "Saying which part of the index gave which number makes the method reusable. The 9 is not a coincidence of 27. It is the cube root squared.",
        },
      ],
      answer: "9",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "a² × a³ = a⁶, because you multiply the indices when you multiply powers.",
      whyItFails:
        "The multiplication sign has already joined the two groups of copies. So the counts add. (a × a)(a × a × a) is five copies, not six. Multiplying the indices is the rule for a power of a power. (a²)³ = a⁶ is a different expression. Try a = 2. Then a² × a³ is 4 × 8 = 32. That is 2⁵, not 2⁶ = 64.",
      correction:
        "Add the indices when you multiply powers of the same base. Subtract them when you divide. Multiply them only for a power of a power. If the three rules get mixed up, check with a small base.",
      contrast: {
        wrong: "a² × a³ = a⁶, so 2² × 2³ = 64",
        right: "a² × a³ = a⁵, so 2² × 2³ = 32",
      },
    },
    {
      id: "m2",
      belief:
        "a⁻² is a negative number, because the index is negative.",
      whyItFails:
        "The sign of the index records a division. It does not set the sign of the value. Keep the descending powers of 2 going. 2⁰ = 1, 2⁻¹ = 1/2 and 2⁻² = 1/4. All of them are positive. A negative index moves the power below the fraction bar. So a⁻² = 1/a². For a positive base that is positive.",
      correction:
        "Rewrite a negative index as a reciprocal before you work it out. The rule is a⁻ⁿ = 1/aⁿ. Then take the sign from the base, not from the index. A negative base to an even power is positive. That is a separate rule about the base.",
      contrast: {
        wrong: "2⁻² = −4, because the index is negative",
        right: "2⁻² = 1/2² = 1/4, which is positive",
      },
    },
    {
      id: "m3",
      belief:
        "2a³ = (2a)³, because the power applies to the whole term.",
      whyItFails:
        "A power belongs only to the number it is written on. In 2a³ the base is a. The coefficient 2 sits outside the power. In (2a)³ the bracket makes 2a the base. So the 2 is cubed as well. With a = 2, 2a³ is 2 × 8 = 16. And (2a)³ is 4³ = 64.",
      correction:
        "Write the bracket whenever the coefficient is inside the power. Read 2a³ as 2 × a³. Read (2a)³ as 2³ × a³ = 8a³. Putting a value in shows the difference at once.",
      contrast: {
        wrong: "2a³ = (2a)³ = 8a³",
        right: "2a³ = 2 × a³, while (2a)³ = 8a³",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Write 5⁴ × 5³ as a single power.",
      hint:
        "The base is the same in both factors. Count the copies of 5: four in the first power and three in the second.",
      answer:
        "5⁷. The copies are 5 × 5 × 5 × 5 and 5 × 5 × 5, seven in total, so the indices add: 4 + 3 = 7. The value is 78,125, which is 5⁷.",
      feedback: {
        correct:
          "You added the counts because the bases matched, which is exactly what the multiplication law says.",
        incorrect:
          "Add the indices rather than multiplying them: 5⁴ × 5³ = 5⁴⁺³ = 5⁷. Four copies and three copies make seven copies, while 5¹² would be four groups of three copies, a different expression.",
      },
    },
    {
      id: "p2",
      prompt: "Simplify 8x⁵ ÷ 2x².",
      hint:
        "Divide the coefficients separately from the powers of x, then subtract the indices because the operation is division.",
      answer:
        "4x³. The coefficients give 8 ÷ 2 = 4, and the powers give x⁵⁻² = x³. Check with x = 2: 8 × 32 = 256 and 2 × 4 = 8, so the quotient is 32, which is 4 × 8 = 4x³.",
      feedback: {
        correct:
          "You separated the coefficient from the power and subtracted the indices, then checked the result numerically.",
        incorrect:
          "Divide the coefficients and subtract the indices: 8 ÷ 2 = 4 and 5 − 2 = 3, so the answer is 4x³. Multiplying the indices would treat the division as a power of a power, which it is not.",
      },
    },
    {
      id: "p3",
      prompt: "Evaluate 2⁻³ and 16¹⁄².",
      hint:
        "A negative index means a reciprocal, so write 2⁻³ as 1/2³ before evaluating. A half index means the square root.",
      answer:
        "2⁻³ = 1/2³ = 1/8, which is 0.125. 16¹⁄² = √16 = 4, because 4 × 4 = 16. Neither answer is negative: the negative index recorded a division, and the fractional index recorded a root.",
      feedback: {
        correct:
          "You rewrote the negative index as a reciprocal and the fractional index as a root before doing any arithmetic.",
        incorrect:
          "Rewrite first: 2⁻³ = 1/2³ = 1/8, not −8, and 16¹⁄² = √16 = 4. The sign of the index and the size of the index do different jobs.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explain why a⁰ = 1, for a ≠ 0. Explain why a⁻² = 1/a². Use the division law and a numerical example in each case.",
      modelAnswer:
        "Start with the division law, aᵐ ÷ aⁿ = aᵐ⁻ⁿ. It holds for a ≠ 0, because dividing by zero is undefined. If m and n are equal, the law gives aⁿ ÷ aⁿ = aⁿ⁻ⁿ = a⁰. Write that division out. It is a number divided by itself, which is 1. So a⁰ must be 1. For example 5³ ÷ 5³ = 125 ÷ 125 = 1. The law gives 5³⁻³ = 5⁰. So 5⁰ = 1. Now divide a smaller power by a larger one. a² ÷ a⁴ = a²⁻⁴ = a⁻². Written out, the division cancels two copies and leaves 1/a². So a⁻² = 1/a². For example 3² ÷ 3⁴ = 9 ÷ 81 = 1/9. The law gives 3⁻², so 3⁻² = 1/9. A negative index comes from subtracting a larger index from a smaller one. It records a reciprocal. It is not a negative value.",
      marking: [
        "States the division law and the condition a ≠ 0.",
        "Derives a⁰ from aⁿ ÷ aⁿ and a numerical example such as 5³ ÷ 5³ = 1.",
        "Derives a⁻² from a smaller power divided by a larger one, or from continuing the pattern below zero.",
        "Gives a numerical example such as 3⁻² = 1/9 and states that the value is positive, not negative.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Simplify 4x² × 3x⁵.",
      modelAnswer: "12x⁷",
      marking: [
        "Multiplies the coefficients: 4 × 3 = 12.",
        "Adds the indices of the same base: 2 + 5 = 7, giving 12x⁷.",
      ],
      check: { accepted: ["12x^7", "12x⁷", "12 x^7", "12x7"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Evaluate 27²⁄³.",
      modelAnswer: "9",
      marking: [
        "Takes the cube root first: 27¹⁄³ = 3.",
        "Squares the root: 3² = 9.",
      ],
      check: { accepted: ["9"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A rumour starts with one person. In each hour, every person who heard it in the previous hour tells three new people. Write the number who hear it in hour n as a power. How many hear it in hour 4, and how many people in total have heard it by then, including the first person? After how many hours does the number hearing it in one hour first exceed 100? Explain why the answer is not 3n. Explain why the total is not 3⁵.",
      whyItTransfers:
        "The lesson evaluates single powers and simplifies algebraic expressions. Here the learner must model a process with a power, compute a single hour and a cumulative total, find the first hour crossing a threshold, and explain two different errors — treating the growth as linear and treating the cumulative total as the next power. The index laws are familiar; building the expression and separating the hourly count from the running total are new.",
      answer:
        "Hour 0 has 1 = 3⁰ person, hour 1 has 3 = 3¹, hour 2 has 9 = 3², so hour n has 3ⁿ new listeners. Hour 4 has 3⁴ = 81. The total by hour 4 is 1 + 3 + 9 + 27 + 81 = 121, which is (3⁵ − 1)/2. Hour 4 gives 81, below 100, and hour 5 gives 3⁵ = 243, above 100, so the hourly number first exceeds 100 in hour 5. The answer is not 3n: at hour 4 that would be 12, because it adds three each hour instead of multiplying the previous hour's listeners by three. The total is not 3⁵ = 243: that is the number who hear it in hour 5 alone, while the total counts every hour including the first, so it is 121.",
      marking: [
        "Writes the hourly number as 3ⁿ, identifying 3 as the multiplier and n as the number of hours.",
        "Computes 3⁴ = 81 for hour 4.",
        "Sums the hours to 121, or uses (3⁵ − 1)/2, and distinguishes the running total from the hourly count.",
        "Finds hour 5 as the first hour above 100 (243) and explains why 3n and 3⁵ are both wrong answers to different questions.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Write a⁵ ÷ a² as a single power, and say which operation the indices undergo.",
      answer:
        "a³, because five copies of a divided by two copies cancels two and leaves three. The indices are subtracted: 5 − 2 = 3.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is 7⁰, and why is it not 0?",
      answer:
        "7⁰ = 1. Dividing 7ⁿ by 7ⁿ gives 7ⁿ⁻ⁿ = 7⁰, and a non-zero number divided by itself is 1. The value is not 0 because the index counts copies; zero copies of a factor leave the multiplicative identity, 1, not nothing.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Evaluate 25¹⁄² and 8¹⁄³.",
      answer:
        "25¹⁄² = √25 = 5, because 5² = 25. 8¹⁄³ = ∛8 = 2, because 2³ = 8. The denominator of the fractional index is the root.",
      when: "month-later",
    },
  ],

  summary: [
    "aⁿ means n copies of a multiplied together. The index counts copies. It is not a multiplier, so 3⁴ = 81, not 12.",
    "Multiplying powers of the same base adds the indices. Dividing subtracts them. A power of a power multiplies them. Different bases cannot be joined.",
    "a⁰ = 1 for a ≠ 0, because aⁿ ÷ aⁿ = 1. And a⁻ⁿ = 1/aⁿ. So a negative index means a reciprocal. It does not mean a negative value.",
    "aᵐ⁄ⁿ = (ⁿ√a)ᵐ. The denominator is the root. The numerator is the power. So 27²⁄³ = 9.",
    "A power belongs only to its base. 2x³ = 2 × x³, while (2x)³ = 8x³. If a law is in doubt, put in a small number. Then work out both sides.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every power is also written in words in the surrounding sentence (a to the power 5, the cube root of 27), and each expansion is given as a list of factors, so no answer depends on reading a superscript position.",
    },
    {
      need: "low-vision",
      alternative:
        "Powers and roots are set in the reading text at the learner's chosen size, and the three laws are repeated as a plain list rather than only inside a diagram or a small label.",
    },
    {
      need: "dyslexia",
      alternative:
        "Each law is stated on its own line with the same-base condition beside it, and the numerical check is a two-step routine: substitute a small value, evaluate both sides, compare.",
    },
    {
      need: "motor",
      alternative:
        "All practice and assessment answers are typed. No dragging, drawing or selecting a superscript is required to demonstrate the method.",
    },
    {
      need: "no-audio",
      alternative:
        "The lesson's teaching is entirely in text. The optional plan video is not required for any objective, and its caption status is marked unknown rather than described as captioned.",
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
        "All explanations, examples, practice, assessment and the rumour-spreading transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for number: integer and fractional indices.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-09",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
