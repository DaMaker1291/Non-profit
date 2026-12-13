import type { AuthoredLesson } from "../../lesson-contract";

// THE FIRST LETTER IS A QUANTITY, NOT A DECORATION.
//
// A learner who reads 3x as "three and x" can still add numerical expressions
// and will fail the moment a letter is substituted, expanded or compared. This
// lesson makes the coefficient a count of an unknown, makes the letter part the
// thing that decides whether two terms are the same family, and makes the area
// model the reason an expansion multiplies every term. Substitution is the
// closing check because it can expose a simplification that has changed the
// value of the expression.
export const MATHS_ALGEBRA_EXPRESSIONS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "algebra-expressions",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, algebra: notation, collecting like terms and expanding brackets",
    level: "Key Stage 3 to GCSE Foundation",
    note:
      "Scope cited against the published GCSE mathematics subject content. No specification or textbook text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Read 5x as a count of x. Explain how 5x, 5 + x and x times x differ.",
      evidence:
        "For x = 4, the learner evaluates 5x as 20, distinguishes it from 5 + x = 9, and explains that x multiplied by x is x squared rather than 2x.",
    },
    {
      statement:
        "Simplify an expression by collecting terms with the same letter. Say why unlike terms cannot be merged.",
      evidence:
        "The learner simplifies 7x + 4 − 3x + 9 to 4x + 13, groups the x terms separately from the constants, and rejects 3x + 2y = 5xy with a substitution.",
    },
    {
      statement:
        "Expand a single bracket by multiplying every term in it. Check the answer with a value.",
      evidence:
        "The learner expands 3(x + 4) to 3x + 12, explains why 3x + 4 is too small, and checks both forms at x = 2 by obtaining 18 from each.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["order-ops"],
    check: [
      {
        id: "d1",
        question: "Work out 3 + 4 × 2.",
        answer:
          "11. The multiplication makes one amount of eight. The three is added to it. Working left to right would wrongly give 14.",
        targets: ["order-ops"],
      },
      {
        id: "d2",
        question: "Work out (3 + 4) × 2.",
        answer:
          "14. The bracket makes seven the amount being doubled. That is a different grouping from the first check.",
        targets: ["order-ops"],
      },
    ],
  },

  introduction: {
    hook:
      "A school keeps its whiteboard pens in identical boxes. Each box holds the same unknown number of pens. The shelf has three boxes and four loose pens. You can write the total as 3x + 4. That is shorter than drawing every box. It is useful only if you can still answer questions. How many pens are there if a box holds six? What happens if another teacher adds two more boxes? The expression is a short description of an amount. It is not a code to learn.",
    why:
      "Algebra starts when a number is not known yet. You still have to count it, combine it and compare it. A letter is a name for that number. The number in front of the letter says how many copies you have. One problem can give the letter different values. Inside one expression, the letter stands for one value. Three moves follow from that idea. Collect the terms that describe the same kind of thing. Expand a bracket that multiplies a whole amount. Put in a value to check that the expression still means the same.",
  },

  explanation: [
    {
      heading: "A letter is a number with a name",
      paragraphs: [
        "In 5x, the 5 is called the coefficient. The x is the unknown. The expression means five copies of x added together. If x is 4, the value is 20. It does not mean five followed by four. It does not mean five plus four either. The coefficient tells you how many copies of the unknown you have. The letter tells you which unknown is being counted. So 5x and 5 + x are different expressions. They hold the same two symbols, but they do not hold the same amount.",
        "A letter can be a variable. A variable is a number that changes from case to case. A letter can also be an unknown. An unknown is a number you have not found yet. A notebook costs £3. The cost of n notebooks is 3n. Here n is a variable, because the number of notebooks can change. Now take three boxes and four loose pens, with twenty-two pens in total. Here x is an unknown, because there is one value to find. The algebra works the same way in both cases. Put in a value, and the expression becomes a number. Keep that meaning in view. Then you will not treat x as an object. You will not read x as a short way to write the digit 1.",
      ],
    },
    {
      heading: "Only like terms can be counted together",
      paragraphs: [
        "Terms are the parts of an expression. Addition and subtraction separate them. In 7x + 4 − 3x + 9 there are four terms. Two are x terms. Two are constants. The x terms are like terms, because their letter part is exactly the same. The constants are like terms too, because they have no letter part. Collect 7x and −3x to get 4x. Collect 4 and 9 to get 13. The expression simplifies to 4x + 13. The order of the terms does not change the value. Grouping the families makes the count easy to see.",
        "Terms with different letters cannot be merged. You cannot add their coefficients. In 3x + 2y, x and y are different unknowns. The expression counts three of one thing and two of another. So it stays as 3x + 2y. Writing 5xy invents a product that was never in the question. Substitution shows the error quickly. Take x = 2 and y = 2. The original expression is 10. The expression 5xy is 20. The same rule keeps x and x squared apart. One x is a length. x squared is an area. So 3x + 2x squared cannot become 5x squared or 5x cubed. The letter parts name amounts of different sizes.",
      ],
    },
    {
      heading: "Expanding multiplies the whole bracket",
      paragraphs: [
        "A bracket groups terms into one amount. In 3(x + 4), the whole amount x + 4 is tripled. So the x and the 4 are both tripled. That gives 3x + 12. The area model shows why. Draw a rectangle three units high. Split its width into a part labelled x and a part labelled 4. The large cell has area 3x. The narrow cell has area 12. The total area is the two cells added. Expanding writes the two cell areas separately. Naming the whole rectangle at once does the same job in one step.",
        "The rule also works with a subtraction inside the bracket. It also works when the factor is negative. In 4(2x − 3), the 4 multiplies 2x and −3. That gives 8x − 12. In −2(x + 5), the minus sign belongs to the factor. Both products change sign, so the answer is −2x − 10. A good check is to put in a number after expanding. Take x = 1. Then 4(2x − 3) is 4 × (−1) = −4. And 8x − 12 is 8 − 12 = −4. If the two values differ, you missed a term or lost a sign.",
      ],
    },
    {
      heading: "Substitution shows the expression still means the same",
      paragraphs: [
        "Substitution means putting a number in place of every copy of the letter. Then you evaluate the result. To evaluate is to work out its value. It is the most direct test of a simplification. The original and the simplified expression must give the same value for every allowed number. Take 7x + 4 − 3x + 9 and its simplification 4x + 13. At x = 2 the original gives 21: 14 + 4 − 6 + 9. The simplified expression is 8 + 13 = 21. Suppose a learner wrote 4x + 9. Then the value would be 17. The check finds the missing constant at once.",
        "Substitution also turns an expression into a tool. Take a rectangle. Its width is x centimetres. Its length is twice the width plus five centimetres. The perimeter is 2x + 2(2x + 5). That simplifies to 6x + 10. At x = 8 the perimeter is 58 centimetres. The algebra did not change the rectangle. It made the relation short enough to work out, compare and use again. The last substitution is not an extra. It joins the expression back to the amount it describes.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "A coefficient counts copies of one unknown. Three boxes and four loose counters are three copies of x plus four. They are not the digits three and four written side by side.",
      notation: "3x + 4",
      caption:
        "The 3 says there are three boxes. The x names what is in a box. The 4 counts loose counters, so it is a separate family. It cannot be merged with the boxes.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "A rectangle three units high has widths x and 4. It splits into two cells. The cell areas are 3x and 12. The whole area is their sum.",
      notation: "3(x + 4) = 3 × x + 3 × 4 = 3x + 12",
      caption:
        "The area model shows why every term in the bracket is multiplied. The 12 is not an extra. It is the area of the second cell.",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 4, label: "4" },
          ],
          heightParts: [{ units: 3, label: "3" }],
        },
        caption:
          "Three rows of height 3 cover an x-wide strip and a 4-wide strip. The two cell areas are 3x and 12. The whole rectangle is 3x + 12. The bracket describes the same amount. You can read the total from the picture.",
      },
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Collecting like terms groups by the letter part first. The x terms and the constants are counted in separate families. Then they are written together.",
      notation: "7x + 4 − 3x + 9 = (7x − 3x) + (4 + 9) = 4x + 13",
      caption:
        "The x terms combine to four copies of x. The constants combine to thirteen. The two results stay apart, because they describe different kinds of amount.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Simplify 7x + 4 − 3x + 9.",
      steps: [
        {
          move: "Group the x terms together. Group the constants together. That gives 7x − 3x and 4 + 9.",
          why:
            "Only terms with the same letter part can be counted together. Grouping first makes it harder to merge an x term with a constant by mistake.",
        },
        {
          move: "Subtract the x coefficients: 7 − 3 = 4. The x terms make 4x.",
          why:
            "The coefficients count copies of the same unknown. Their counts subtract. The letter part stays x.",
        },
        {
          move: "Add the constants: 4 + 9 = 13. The simplified expression is 4x + 13.",
          why:
            "The constants are a separate family, so 13 stays a constant. The answer holds the 4 from the x terms and the 13 from the constants.",
        },
      ],
      answer: "4x + 13",
    },
    {
      id: "w2",
      prompt: "Expand and simplify 3(2x − 5) + 4x.",
      steps: [
        {
          move: "Multiply both terms in the bracket by 3. 3 × 2x = 6x, and 3 × (−5) = −15.",
          why:
            "The bracket is one amount being tripled. Every term inside is tripled. Multiplying only the 2x would leave the −5 at its old size.",
        },
        {
          move: "Write the expansion as 6x − 15 + 4x. Then collect the x terms.",
          why:
            "The 6x and the 4x are like terms. The −15 is a constant. The like terms give 6x + 4x = 10x.",
        },
        {
          move: "The simplified expression is 10x − 15. Check at x = 2. The original gives 3(−1) + 8 = 5. The answer gives 20 − 15 = 5.",
          why:
            "Both forms give the same value. That confirms the expansion and the collection kept the expression. The answer holds the 10 from the x terms and the 15 from the constant.",
        },
      ],
      answer: "10x − 15",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "3x + 2y simplifies to 5xy, because you add the coefficients and join the letters.",
      whyItFails:
        "Adding counts how many copies of each kind you have. The letters x and y are different kinds, so their counts cannot be merged. Joining the letters also turns a sum into a product that was never there. Take x = 2 and y = 2. The original expression is 10. The product 5xy is 20.",
      correction:
        "Keep terms with different letters apart. Leave 3x + 2y as it is. Then put a value into the original and into the proposed simplification. The values will differ.",
      contrast: {
        wrong: "3x + 2y = 5xy",
        right: "3x + 2y stays 3x + 2y, because x and y are unlike terms",
      },
    },
    {
      id: "m2",
      belief: "3(x + 4) expands to 3x + 4, because the 3 only multiplies the x.",
      whyItFails:
        "The bracket groups x + 4 as one amount. The 3 multiplies that whole amount. The 4 is part of the group, so it is multiplied too. At x = 2 the true value is 18. The expression 3x + 4 gives 10.",
      correction:
        "Draw the two cells of the area model. Or write the multiplication over both terms: 3 × x plus 3 × 4. Then put a value into the bracket and into the expansion. A mismatch means you missed a term.",
      contrast: {
        wrong: "3(x + 4) = 3x + 4",
        right: "3(x + 4) = 3x + 12",
      },
    },
    {
      id: "m3",
      belief: "x multiplied by x is 2x, because the two x terms add their coefficients.",
      whyItFails:
        "Multiplication and addition are different operations. Two copies of x added make 2x. Two copies multiplied make x squared, because the letter is used as a factor twice. At x = 3, 2x is 6. x squared is 9.",
      correction:
        "Ask whether the expression counts copies or multiplies factors. Use the area model for a product. A square of side x has area x squared, not twice x. Write the coefficient and the power in separate places.",
      contrast: {
        wrong: "x × x = 2x",
        right: "x × x = x squared, while x + x = 2x",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Simplify 5x + 8 − 2x + 3.",
      hint:
        "Separate the x terms from the constants before doing any arithmetic. Only terms in the same family can be combined.",
      answer:
        "The x terms make 5x − 2x = 3x, and the constants make 8 + 3 = 11, so the expression is 3x + 11.",
      feedback: {
        correct:
          "You collected each family separately and kept the x term and the constant from merging.",
        incorrect:
          "Group 5x and −2x together, then group 8 and 3 together. The two results stay separate: 3x + 11, not 14x.",
      },
    },
    {
      id: "p2",
      prompt: "Expand 2(3x + 4).",
      hint:
        "The 2 multiplies the whole bracket, so it must reach both the 3x and the 4.",
      answer:
        "2 × 3x = 6x and 2 × 4 = 8, so the expansion is 6x + 8. Check at x = 1: 2(7) = 14 and 6 + 8 = 14.",
      feedback: {
        correct:
          "Both terms inside the bracket were multiplied, and the substitution check gives the same value from both forms.",
        incorrect:
          "Multiply the 4 as well as the 3x. The bracket is one quantity being doubled, so 2(3x + 4) is 6x + 8, not 6x + 4.",
      },
    },
    {
      id: "p3",
      prompt: "Evaluate 4x − 3 when x = −2.",
      hint:
        "Put the negative value in brackets before multiplying, so the sign travels with the number. Multiplication is completed before the subtraction.",
      answer:
        "4 × (−2) − 3 = −8 − 3 = −11. The negative value makes the first term negative, and subtracting three more takes the result to −11.",
      feedback: {
        correct:
          "You substituted the negative value with its sign and completed the multiplication before subtracting.",
        incorrect:
          "Write 4 × (−2) first, which is −8, then subtract 3: −8 − 3 = −11. Writing 4 × −2 without brackets is how the sign gets lost.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explain why 3x + 2y cannot become 5xy. Many learners expand 3(x + 4) to 3x + 4. Explain why the right expansion is 3x + 12. Use a substitution in at least one answer.",
      modelAnswer:
        "The terms 3x and 2y have different letters. They describe different kinds of amount, so their counts cannot be added. Writing 5xy turns their sum into a product. At x = 2 and y = 2 the original is 10. The product 5xy is 20. So the proposed simplification changed the value. In 3(x + 4) the bracket groups x + 4 into one amount. The 3 multiplies the whole group, so both terms are tripled. That gives 3x + 12. At x = 2 the bracket gives 18. The expression 3x + 12 also gives 18. The expression 3x + 4 gives only 10. The area model shows the same thing. The 12 is the area of the second cell, not an extra.",
      marking: [
        "States that x and y are unlike terms, so their coefficients cannot be added.",
        "Explains that 5xy is a product rather than a sum, and supports the distinction with a substitution.",
        "Explains that the factor multiplies the whole bracket, not only its first term.",
        "Expands correctly to 3x + 12 and uses a substitution or area model to confirm the value.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Simplify 8x + 5 − 3x + 2.",
      modelAnswer: "5x + 7",
      marking: [
        "Collects the x terms: 8x − 3x = 5x.",
        "Collects the constants: 5 + 2 = 7, and keeps the two families separate.",
      ],
      check: { accepted: ["5x + 7", "5x+7"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Expand 4(2x − 3).",
      modelAnswer: "8x − 12",
      marking: [
        "Multiplies 4 by 2x to obtain 8x.",
        "Multiplies 4 by −3 to obtain −12, keeping the negative sign.",
      ],
      check: { accepted: ["8x - 12", "8x−12", "8x-12"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A rectangle has width x centimetres and length 2x + 5 centimetres. Write an expression for its perimeter and simplify it. Then work out the perimeter when x = 8.",
      whyItTransfers:
        "The lesson simplifies expressions and expands a single bracket in a worked example. Here the learner must choose the perimeter structure, form two copies of each dimension, expand the bracket, collect the resulting terms and then evaluate the simplified expression in the original situation. The algebra is familiar; the quantity and the order of the steps are not given.",
      answer:
        "The perimeter is 2x + 2(2x + 5). Expanding gives 2x + 4x + 10, which simplifies to 6x + 10. When x = 8, the perimeter is 6 × 8 + 10 = 48 + 10 = 58 centimetres. A check from the dimensions gives width 8 cm and length 21 cm, so 2(8 + 21) = 58 cm.",
      marking: [
        "Forms the perimeter as twice the width plus twice the length, rather than adding only one of each.",
        "Expands 2(2x + 5) to 4x + 10 and collects the x terms to obtain 6x + 10.",
        "Substitutes x = 8 into the simplified expression and obtains 58.",
        "States the unit as centimetres and checks the result from the actual dimensions.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Simplify 4x + 3x − 2.",
      answer:
        "The x terms combine to 7x, while the constant stays separate, so the expression is 7x − 2.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Expand 5(x − 2).",
      answer:
        "The 5 multiplies both terms inside the bracket: 5x − 10. At x = 3 the bracket is 5 and the expansion is 15 − 10 = 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Why is 3x + 2x squared not equal to 5x squared?",
      answer:
        "The letter parts are different: x and x squared are different-sized quantities, so their coefficients cannot be added. At x = 2 the original is 6 + 8 = 14, while 5x squared is 20.",
      when: "month-later",
    },
  ],

  summary: [
    "A coefficient counts copies of an unknown. 3x means three copies of x. It does not mean three plus x.",
    "Only terms with the same letter part can be collected. 3x + 2y and 3x + 2x squared stay separate.",
    "Expanding multiplies every term in the bracket. So 3(x + 4) = 3x + 12.",
    "Put a value into the original and into the simplified form. The two values must agree.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every expression is read as a sentence as well as symbols: 3x is described as three copies of x, and each worked step names the operation before the result.",
    },
    {
      need: "low-vision",
      alternative:
        "The area model is described in words, and expressions are placed in large, high-contrast blocks with no meaning carried by colour or a small superscript alone.",
    },
    {
      need: "dyslexia",
      alternative:
        "The lesson separates the family being collected from the arithmetic result on its own line, so a reader does not have to track two kinds of term through a dense paragraph.",
    },
    {
      need: "motor",
      alternative:
        "All practice is typed or selected, and no drag-and-drop movement of terms is required.",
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
        "The explanations, examples, practice and assessment are original to OpenMind.",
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
      authoredAt: "2026-11-09",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
