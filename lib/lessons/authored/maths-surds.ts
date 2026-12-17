import type { AuthoredLesson } from "../../lesson-contract";

// A SURD IS AN EXACT ROOT, NOT A DECIMAL WAITING TO BE ROUNDED.
//
// The lesson begins with the difference between an approximation and the number
// itself: 1.414 is close to the square root of two, but squaring it does not give
// exactly two. That distinction is what makes surds worth keeping. Simplifying
// uses the product rule for roots, which is derived by squaring both sides rather
// than asserted. Rationalising the denominator is then a multiplication by a form
// of one, chosen so that the irrational part disappears: multiply by the surd for
// a single-term denominator, and by the conjugate for a two-term denominator.
//
// The lesson keeps three operations separate — simplifying, adding and
// rationalising — because each has a different reason and learners often apply
// the product rule where it does not belong. The transfer uses an exact area to
// show why the form is useful in geometry: the answer is 3, not a rounded value
// that only looks like 3.
export const MATHS_SURDS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "surds",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, number: surds, simplifying square roots, adding and multiplying surds, and rationalising denominators",
    level: "Key Stage 4 to GCSE Higher",
    note:
      "Scope cited against the published GCSE mathematics subject content. All explanations, examples, practice, assessment and the exact-area transfer are original. No specification, textbook or examination text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Say what a surd is. Say why an exact root can be more useful than a decimal approximation.",
      evidence:
        "The learner states that √2 is irrational, that 1.414 is only an approximation, and that squaring 1.414 does not return exactly 2.",
    },
    {
      statement:
        "Simplify a square root. Take out the largest square factor, using the product rule for roots.",
      evidence:
        "The learner simplifies √72 to 6√2 by writing 72 as 36 × 2 and using √36 = 6, and simplifies √50 to 5√2.",
    },
    {
      statement:
        "Add or multiply surds only when the rule allows it. Collect like surds.",
      evidence:
        "The learner simplifies √18 + √8 to 5√2, while rejecting √2 + √3 = √5 and explaining why the sum cannot be combined.",
    },
    {
      statement:
        "Rationalise a denominator with a root in it. Use the conjugate when the bottom has two terms.",
      evidence:
        "The learner rationalises 6/√3 to 2√3 and 1/(3 + √2) to (3 − √2)/7, showing the multiplier that makes the denominator rational.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["indices-intro"],
    check: [
      {
        id: "d1",
        question: "What does squaring a number mean? What is the square root of 49?",
        answer:
          "Squaring means multiplying a number by itself. Seven squared is 49. The square root of 49 is 7, because 7 × 7 = 49. A square root asks which number was squared to give this value.",
        targets: ["indices-intro"],
      },
      {
        id: "d2",
        question: "What is 36 × 2? Why is it useful to split 72 into those two factors?",
        answer:
          "36 × 2 = 72. The factor 36 is a perfect square. Its square root is a whole number. Splitting a number into a square factor and a rest makes the root simpler.",
        targets: ["indices-intro"],
      },
      {
        id: "d3",
        question: "What is the difference between 2√5 and √10?",
        answer:
          "2√5 means two copies of the square root of five. √10 is the square root of ten. They are different numbers. 2√5 is about 4.47 and √10 is about 3.16. A number outside a surd multiplies it. You do not add it to the number inside.",
        targets: ["indices-intro"],
      },
    ],
  },

  introduction: {
    hook:
      "A square has area 2 square metres. Its side is the square root of 2 metres. No fraction writes that length exactly. The decimal 1.414 goes on forever and never repeats. Suppose a builder rounds the side to 1.4. The area becomes 1.96 square metres. The error grows when several such lengths are multiplied. Keep the side as √2 and the link stays exact. A surd is the number itself, written so that it stays exact.",
    why:
      "Surds appear whenever a calculation undoes a square. That happens in Pythagoras, the quadratic formula, trigonometry and exact areas. Rounding early turns an exact cancellation into a small error. It also hides the structure of the answer. Simplifying makes surds comparable. √50 and 5√2 are the same number. Seeing that lets you add or cancel terms correctly. The rules are not a separate algebra. They come from squaring and from the product rule.",
  },

  explanation: [
    {
      heading: "An exact root is a number, not a decimal",
      paragraphs: [
        "The square root of a number is the value that gives it when squared. Nine is three squared, so the square root of 9 is 3. The square root of 2 is the positive number that squares to 2. No fraction squares to exactly 2. A number like that is called irrational. Its decimal never stops and never repeats. So √2 keeps the exact value. The exact value is the number itself, not a rounded copy. The decimal 1.414 keeps only four places. That is an approximation. It is close, but it is not the same number. A root left in root-sign form is called a surd. A surd keeps the exact value.",
        "Square the side to see why this matters. A side of √2 gives an area of exactly 2. Round the side to 1.414 and the area becomes 1.999396. The answer should be a whole number. Now it is slightly small. One small gap can grow. Multiply several rounded lengths and the gaps multiply too. Keep the exact form instead. Round once, at the end. Then you choose where the rounding happens.",
        "A surd can be simplified without being approximated. 72 is 36 × 2, and √36 is 6. So √72 = 6√2. The value has not changed. Only the way of writing it has changed. The simpler form shows the structure. It also makes two surds easier to compare.",
      ],
    },
    {
      heading: "The product rule takes a square factor out",
      paragraphs: [
        "The product rule says √(a × b) = √a × √b. It works when a and b are zero or more. The rule is not a guess. Square the right-hand side to see it. √a × √b × √a × √b gives a × b. Both sides are zero or more. The same square means the same number. So the rule is true. This is how a square factor leaves a root. A square number, also called a perfect square, is a whole number times itself.",
        "For √72, look for the largest square factor. The factors of a number are whole numbers that multiply to give it. 36 and 2 are factors, and 36 is a square. So √72 = √36 × √2 = 6√2. Choosing 9 × 8 gives 3√8. That is correct but unfinished, because 8 still holds the square 4. The largest square factor gives the simplest form. Always check that no square factor is left.",
        "The rule also runs the other way, for multiplying. √3 × √12 = √36 = 6. √5 × √5 = 5, because two equal roots make the number itself. A number in front multiplies on its own. The number in front is called the coefficient. 2√3 × 4√5 = 8√15. The coefficients multiply together. The numbers inside the roots multiply together. They do not cross over.",
      ],
    },
    {
      heading: "Only like surds can be added",
      paragraphs: [
        "Addition works like collecting like terms. 3√2 + 4√2 = 7√2, because there are seven copies of one surd. √2 + √3 is different. The two roots are different numbers. Their sum is not the root of the sum. Check with decimals. √2 + √3 is about 3.146. √5 is about 2.236. The two are far apart, so the rule fails. Surds with the same number under the root are like surds.",
        "Two surds that look different can become like surds. √18 = 3√2 and √8 = 2√2. So √18 + √8 = 5√2. Simplify each root first, every time. The shared surd may be hidden inside a bigger number. A change in the coefficient does not change the surd. Only the number under the root does.",
        "√2 + √8 can be simplified, because the second term holds √2. √2 + √3 cannot. The test is the part under the root, once every square factor is out. If those parts match, collect the coefficients. If they do not, leave the sum as it is. An uncombined exact sum is a finished answer. It is not a mistake.",
      ],
    },
    {
      heading: "Rationalising keeps the value",
      paragraphs: [
        "A root on the bottom of a fraction is allowed. The bottom number of a fraction is called the denominator. Such fractions are awkward to compare or add. To rationalise a denominator is to rewrite it with a whole number on the bottom. Multiply the top and the bottom by the same thing. That is a multiplication by 1, so the value stays the same. For 6/√3, multiply both by √3. The top becomes 6√3 and the bottom becomes 3. The answer is 2√3.",
        "A bottom like 3 + √2 needs a different multiplier. √2 alone will not clear it, because the bottom is a sum. The conjugate is the same two terms with the middle sign swapped. Here it is 3 − √2. Multiply the two: 9 − 2 = 7, a whole number. The cross terms cancel. That is the difference of two squares. The pattern is (a + b)(a − b) = a² − b². The two square terms stay, and the cross terms go. Multiply the top by the same conjugate. So 1/(3 + √2) = (3 − √2)/7.",
        "Find the conjugate by changing the sign between the terms. Do not change the sign of the whole bottom. For 5 − √3 the conjugate is 5 + √3. Their product is 25 − 3 = 22. The wrong sign leaves a surd on the bottom. It usually changes the value too. Check with a decimal before and after. A correct rationalisation gives the same decimal, in a new form.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "A surd is a square root that is not whole; the root of a product is the product of the roots. The equation shows √72 = √(36 × 2) = √36 × √2 = 6√2, using the largest square factor.",
      notation: "√72 = √(36 × 2) = √36 × √2 = 6√2",
      caption:
        "The factor 36 is a perfect square. Its root is the whole number 6. The factor 2 has no square factor except 1. So 6√2 is fully simplified.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "Like surds add by collecting their coefficients, while unlike surds stay separate. The equation shows √18 + √8 = 3√2 + 2√2 = 5√2 after each square root is simplified.",
      notation: "√18 + √8 = 3√2 + 2√2 = 5√2   ·   √2 + √3 cannot be combined",
      caption:
        "The first sum has five copies of one surd. The second has two different surds. Their sum is not the root of the sum.",
    },
    {
      id: "r3",
      kind: "maths.proof",
      body:
        "Rationalising a denominator removes the square root from the bottom. The calculation shows 1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/7, because the surd terms cancel.",
      notation: "1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7",
      caption:
        "The bottom becomes 7, because the surd terms cancel. The top changes too. The value of the fraction does not, because it was multiplied by 1.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "Squaring an expression means multiplying it by itself. The calculation shows (√2 + √3)² = 5 + 2√6 ≈ 9.899, which is not 5, so √2 + √3 is not √5; the square root of 5 squared is 5.",
      notation: "(√2 + √3)² = 5 + 2√6 ≈ 9.899   ·   (√5)² = 5",
      caption:
        "The square of √2 + √3 is well above 5. So √2 + √3 is not √5. The cross term 2√6 is the reason.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Simplify √72.",
      steps: [
        {
          move: "Look for the largest square factor of 72. 36 × 2 = 72, and 36 is a square.",
          why:
            "A square factor turns part of the root into a whole number. The largest one gives the simplest answer.",
        },
        {
          move: "Use the product rule. √72 = √36 × √2.",
          why:
            "The root of a product is the product of the roots. So the square factor can leave the root.",
        },
        {
          move: "√36 is 6, so the answer is 6√2.",
          why:
            "Six is exact. The root of 2 stays, because 2 has no square factor.",
        },
        {
          move: "Check that 2 has no square factor above 1. Then 6√2 is fully simplified.",
          why:
            "A square factor left inside would mean more work. The check shows the form is complete.",
        },
      ],
      answer: "6√2",
    },
    {
      id: "w2",
      prompt: "Simplify √18 + √8.",
      steps: [
        {
          move: "Simplify each root. √18 = √(9 × 2) = 3√2, and √8 = √(4 × 2) = 2√2.",
          why:
            "Simplifying first shows the shared surd. Without it the two terms look unlike.",
        },
        {
          move: "Both terms hold √2. Collect the coefficients: 3 + 2 = 5, so the sum is 5√2.",
          why:
            "The coefficient counts copies of one surd. This is the same as collecting like terms.",
        },
        {
          move: "Check with decimals: 4.243 + 2.828 = 7.071, and 5√2 is 7.071.",
          why:
            "A decimal check shows the combined form has the same value as the sum.",
        },
      ],
      answer: "5√2",
    },
    {
      id: "w3",
      prompt: "Rationalise the denominator of 1/(3 + √2).",
      steps: [
        {
          move: "Multiply the top and the bottom by the conjugate, 3 − √2.",
          why:
            "That choice makes the surd terms cancel. The bottom then becomes a whole number.",
        },
        {
          move: "Expand the bottom: (3 + √2)(3 − √2) = 9 − 2 = 7.",
          why:
            "The two brackets are a difference of two squares. The cross terms cancel.",
        },
        {
          move: "The top becomes 3 − √2, so the fraction is (3 − √2)/7.",
          why:
            "The top must get the same multiplier. That keeps the value the same.",
        },
        {
          move: "Check: 1/(3 + 1.414) is about 0.2265, and (3 − 1.414)/7 is about 0.2265.",
          why:
            "The decimal is unchanged. Rationalising changed the form only, not the value.",
        },
      ],
      answer: "(3 − √2)/7",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "The square root of a sum is the sum of the two square roots. So √2 + √3 = √5.",
      whyItFails:
        "Square both sides to see the error. The square of √5 is 5. The square of √2 + √3 is 5 + 2√6. That is about 9.899. The cross term is missing from the proposed rule. So the two sides are not equal. Decimals agree: √2 + √3 is about 3.146, and √5 is about 2.236.",
      correction:
        "The product rule is for multiplying, not adding. Add surds only when they are like surds. Leave unlike sums in exact form. Do not invent a combined root.",
      contrast: {
        wrong: "√2 + √3 = √5",
        right: "√2 + √3 stays as it is; √2 × √3 = √6 because the product rule applies",
      },
    },
    {
      id: "m2",
      belief: "A coefficient outside a surd can move inside. Just add it to the number under the root.",
      whyItFails:
        "2√5 means 2 × √5. It does not mean √(5 + 2). To move the 2 inside, square it first. 2√5 = √(4 × 5) = √20. Adding gives √7, a much smaller number. To take a square factor out, take its square root. √20 = √(4 × 5) = 2√5. The coefficient multiplies. Only squaring and square-rooting keep the value.",
      correction:
        "Square a number before moving it inside a root. Take a square root to bring a square factor out. Adding, subtracting or dividing it changes the value.",
      contrast: {
        wrong: "2√5 = √7",
        right: "2√5 = √20, because 2 squared is 4 and 4 × 5 = 20",
      },
    },
    {
      id: "m3",
      belief: "Rationalising a denominator only needs the surd, even when the bottom has two terms.",
      whyItFails:
        "Take 3 + √2 and multiply by √2. You get 3√2 + 2, and a surd is still there. The bottom is a sum, so one factor cannot clear it. You need the conjugate, 3 − √2. Then the cross terms cancel, through the difference of two squares.",
      correction:
        "Use the surd itself for a one-term bottom, like √3. Use the conjugate for a two-term bottom, like 3 + √2. Multiply the top and the bottom by the same thing.",
      contrast: {
        wrong: "1/(3 + √2) is rationalised by multiplying by √2",
        right: "1/(3 + √2) is rationalised by multiplying by (3 − √2)/(3 − √2)",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Simplify √50.",
      hint: "Find the largest square factor of 50. The square numbers are 1, 4, 9, 16, 25, 36 and 49.",
      answer: "5√2, because 50 = 25 × 2 and √25 = 5.",
      feedback: {
        correct:
          "You extracted the largest square factor and left the irreducible root of 2, so the surd is fully simplified.",
        incorrect:
          "The largest square factor of 50 is 25, not 5. √50 = √25 × √2 = 5√2, and 2 has no square factor left.",
      },
    },
    {
      id: "p2",
      prompt: "Simplify √75 + √12.",
      hint: "Simplify each root separately. Look for the largest square factor in 75 and in 12, then see whether the remaining surds match.",
      answer: "7√3, because √75 = 5√3 and √12 = 2√3.",
      feedback: {
        correct:
          "Both roots contain √3 after simplification, so the coefficients 5 and 2 add to 7.",
        incorrect:
          "√75 = √(25 × 3) = 5√3 and √12 = √(4 × 3) = 2√3. The sum is 7√3, not √87; unlike the product rule, addition does not combine the numbers under the roots.",
      },
    },
    {
      id: "p3",
      prompt: "Rationalise 8/√2.",
      hint: "Multiply numerator and denominator by √2. The denominator becomes 2, so the fraction can then be simplified.",
      answer: "4√2",
      feedback: {
        correct:
          "Multiplying by √2/√2 gives 8√2/2, which simplifies to 4√2.",
        incorrect:
          "The denominator becomes 2, not 1, so the numerator 8√2 is divided by 2. The answer is 4√2, not 8√2 or 4.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Simplify √98.",
      modelAnswer: "7√2",
      marking: [
        "Finds the largest square factor 49 and writes √98 = √49 × √2.",
        "Replaces √49 with 7 and leaves √2 in the answer.",
      ],
      check: { accepted: ["7√2", "7 sqrt 2", "7sqrt2"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner writes √2 + √8 = √10. Explain why that is wrong. Give the correct simplified sum. Describe a test that would catch the error.",
      modelAnswer:
        "The learner added the numbers under the roots. But the square root of a sum is not the sum of the square roots. Simplify √8 first: √8 = √(4 × 2) = 2√2. Then √2 + 2√2 = 3√2. The proposed √10 is about 3.162. 3√2 is about 4.243. So the values differ. Square both sides, or check decimals, to catch the error. The square of √2 + √8 has a cross term. √10 has none.",
      marking: [
        "States that roots cannot be added by adding the radicands.",
        "Simplifies √8 to 2√2 and collects like surds to obtain 3√2.",
        "Uses a decimal or squaring check to show that √10 and 3√2 are different.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Rationalise the denominator of 10/√5.",
      modelAnswer: "2√5",
      marking: [
        "Multiplies numerator and denominator by √5.",
        "Simplifies 10√5/5 to 2√5.",
      ],
      check: { accepted: ["2√5", "2 sqrt 5", "2sqrt5"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Rationalise the denominator of 5/(2 + √3). Show the conjugate. Expand the denominator. Check the result with decimals.",
      modelAnswer:
        "Multiply the top and the bottom by the conjugate, 2 − √3. That gives 5(2 − √3)/((2 + √3)(2 − √3)). The bottom is 4 − 3 = 1. So the result is 5(2 − √3) = 10 − 5√3. Check with decimals. 5/(2 + 1.732) is about 1.340. 10 − 5(1.732) is also about 1.340. So the value is unchanged.",
      marking: [
        "Chooses the conjugate 2 − √3, not just √3.",
        "Expands the denominator as a difference of squares to obtain 1.",
        "Multiplies the numerator by the same conjugate and states 10 − 5√3.",
        "Checks the result numerically or by substitution.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A rectangle has sides of length √7 + 2 metres and √7 − 2 metres. Calculate its area exactly. Show that the result is a whole number. Explain why both sides cannot be rational.",
      whyItTransfers:
        "The learner must multiply a pair of conjugate surds, recognise the difference of two squares, and interpret the exact result in a geometric context. The side lengths are irrational individually but their product is rational, which is a property of conjugates rather than a coincidence. The task also asks for a reason, not just a number.",
      answer:
        "Area = (√7 + 2)(√7 − 2) = 7 − 4 = 3 square metres. The cross terms +2√7 and −2√7 cancel because the brackets are conjugates, leaving the difference of the squares. A whole-number area does not make either side rational: √7 is irrational, and adding or subtracting 2 does not remove that irrational part. The product is rational because the irrational parts are equal and opposite.",
      marking: [
        "Multiplies the two binomials and cancels the cross terms correctly.",
        "Obtains the exact area 3 square metres.",
        "Explains that each side contains √7 and is therefore irrational, while their product is rational because the brackets are conjugates.",
        "States the result with square units.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Simplify √45.",
      answer: "3√5, because 45 = 9 × 5 and √9 = 3.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Simplify √12 + √27.",
      answer:
        "√12 = 2√3 and √27 = 3√3, so the sum is 5√3. The roots become like surds after simplification.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Rationalise 3/(2 − √3).",
      answer:
        "Multiply by (2 + √3)/(2 + √3). The denominator becomes 4 − 3 = 1, so the result is 3(2 + √3) = 6 + 3√3.",
      when: "month-later",
    },
  ],

  summary: [
    "A surd is an exact root. A decimal is only an approximation, even with many places.",
    "Simplify a root by taking out the largest square factor. √72 = 6√2 and √50 = 5√2.",
    "Add only like surds. Simplify first, and never add the numbers under the roots.",
    "Multiply with the product rule. Coefficients stay in front and roots stay inside.",
    "Rationalise a one-term bottom with the surd. Rationalise a two-term bottom with its conjugate. Both are multiplications by 1.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every surd is read as the square root of a number, and every coefficient is spoken as a multiplier, so two root five is not mistaken for the root of twenty-five.",
    },
    {
      need: "dyslexia",
      alternative:
        "The simplification is laid out as three short lines — factor, split the root, evaluate the square root — rather than as one dense chain of symbols.",
    },
    {
      need: "low-vision",
      alternative:
        "The radical sign and the radicand are set in the same enlarged text as the prose, and the notation is available as a spoken formula rather than only as a small glyph.",
    },
    {
      need: "motor",
      alternative:
        "All answers are typed; no dragging of factors out of a root or interactive simplification is required.",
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
        "All teaching prose, examples, practice, assessments and the conjugate-rectangle transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for surds.",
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
