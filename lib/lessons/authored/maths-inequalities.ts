import type { AuthoredLesson } from "../../lesson-contract";

// AN INEQUALITY IS A RANGE, AND THE RANGE HAS A DIRECTION.
//
// x > 3 has infinitely many solutions. The lesson keeps three questions
// separate: where the boundary is, whether the boundary is included, and which
// side satisfies the comparison. The sign-flip rule is derived from reflection
// on the number line rather than announced as a special case, so a learner can
// test it with one substitution. Compound inequalities are one interval with two
// boundaries, and a contextual answer is not finished until the range has been
// translated back into whole items, whole people or whole crates.
export const MATHS_INEQUALITIES: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "inequalities",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, algebra: linear inequalities, solution sets on a number line, compound inequalities and integer solutions",
    level: "Key Stage 3 to GCSE",
    note:
      "Scope cited against the published GCSE mathematics subject content. All explanations, examples, practice, assessment and the delivery-van transfer are original. No specification, textbook or examination text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Solve a linear inequality and represent its solution set on a number line.",
      evidence:
        "The learner solves 4x − 3 ≤ 17 as x ≤ 5, draws a filled circle at 5 with the arrow left, and checks that 5 satisfies the inequality while 6 does not.",
    },
    {
      statement:
        "Explain why multiplying or dividing by a negative reverses the inequality, and apply the rule correctly.",
      evidence:
        "The learner solves −3x + 2 > 11 as x < −3, states that dividing by −3 reverses the order, and checks a value on each side of −3.",
    },
    {
      statement:
        "Solve a compound inequality and list its integer solutions.",
      evidence:
        "The learner solves −2 ≤ 2x + 4 < 10 as −3 ≤ x < 3 and lists −3, −2, −1, 0, 1 and 2, excluding 3 because the upper boundary is strict.",
    },
    {
      statement:
        "Turn a constraint in words into an inequality and interpret the result in context.",
      evidence:
        "The learner models a £20 budget with a £5 entry fee and £3 tickets as 3n + 5 ≤ 20, solves n ≤ 5, and states that at most five tickets can be bought.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["linear-equations"],
    check: [
      {
        id: "d1",
        question: "Solve 5x + 4 = 19, showing each inverse operation.",
        answer:
          "Subtract 4 from both sides to get 5x = 15, then divide both sides by 5 to get x = 3. The same operation is applied to both sides to keep the equation balanced.",
        targets: ["linear-equations"],
      },
      {
        id: "d2",
        question: "On a number line, which is greater, −2 or −5?",
        answer:
          "−2 is greater because it lies to the right of −5. Greater means further right, so a negative number closer to zero is larger than one further from zero.",
        targets: ["linear-equations"],
      },
      {
        id: "d3",
        question: "What does ≤ mean, and how is it different from <?",
        answer:
          "≤ means less than or equal to, so the boundary is included. < means strictly less than, so the boundary is not included. That difference decides whether a circle is filled or open.",
        targets: ["linear-equations"],
      },
    ],
  },

  introduction: {
    hook:
      "A lift can carry at most 400 kilograms. Each crate weighs 25 kilograms. The porter weighs 80 kilograms. So 25c + 80 ≤ 400, where c is the number of crates. Solve it: c ≤ 12.8. Only whole crates count, so the most is 12. Thirteen crates would be too heavy. The algebra gives a range. The situation says which values make sense.",
    why:
      "An equation asks for one value. An inequality asks for a set of values. That matters when a budget, a speed limit or a load sets a bound. The working is nearly the same as an equation. One step is different: dividing by a negative reverses the order. A learner who only remembers the rule often applies it in the wrong place. A learner who sees the reflection can test any answer with one value.",
  },

  explanation: [
    {
      heading: "The solution is a range, not a single number",
      paragraphs: [
        "An inequality compares two expressions instead of saying they are equal. x > 3 is true for every number above 3. So the solution is a whole set of numbers. On a number line, draw an open circle at 3. The circle says 3 is not included. An arrow to the right shows which values work. For x ≥ 3, fill the circle, because 3 is included. The boundary and the direction are two separate facts. Show both.",
        "Solve an inequality with the same steps as an equation. Take 4x − 3 ≤ 17. Add 3 to both sides: 4x ≤ 20. Divide by 4: x ≤ 5. Adding or subtracting the same amount moves both sides equally. The order does not change. Multiplying or dividing by a positive number scales both sides by the same factor. That keeps the order too. These steps are safe for the same reason they are safe in an equation.",
        "Check the answer by substituting values. Do not just reread your working. For x ≤ 5, try 5 and 6. At x = 5 the left side is 17, which is ≤ 17. At x = 6 it is 21, which is not. One value inside and one outside tests the boundary and the arrow. An answer that only passes the boundary test may point the wrong way.",
      ],
    },
    {
      heading: "Multiplying by a negative reflects the number line",
      paragraphs: [
        "The order of two numbers flips when you multiply both by a negative. On a number line, 2 sits right of 1. But −2 sits left of −1. Every point reflects across zero, so the whole line turns around. That is why −3x > 9 becomes x < −3. Dividing by −3 reverses the order. Multiplying by −1 does the same thing.",
        "The rule covers multiplication and division by a negative. It does not cover addition or subtraction. Adding −5 to both sides slides the line. It does not flip it. Take −3x + 2 > 11. Subtract 2 to get −3x > 9. Divide by −3 and reverse: x < −3. The first step keeps the order. The second step flips it. Both steps must be right for the arrow to be right.",
        "A sign error is easy to make and hard to see. So test values on both sides. Try x = −4, which should work for x < −3. The left side is 12 + 2 = 14, and 14 > 11 is true. Try x = 0, which should fail. The left side is 2, and 2 > 11 is false. A wrong answer of x > −3 fails the test at −4 at once.",
      ],
    },
    {
      heading: "A compound inequality is one interval with two boundaries",
      paragraphs: [
        "Take −2 ≤ 2x + 4 < 10. This says the middle part is at least −2 and less than 10. It is one range, not two problems. Apply each step to all three parts. Subtract 4: −6 ≤ 2x < 6. Divide by 2: −3 ≤ x < 3. The lower end is included and the upper end is not. So the integers stop at 2, not 3.",
        "The two ends can follow different rules. That difference is part of the answer. Fill the circle at −3 and leave it open at 3. That matches the symbols. Suppose the question said −2 < 2x + 4 ≤ 10. Then −3 would be out and 3 would be in. Read the symbols with care. They change which values count.",
        "When the variable sits in the middle, change all three parts. If you divide by a negative, both signs reverse. So −6 ≤ −2x < 4 becomes 3 ≥ x > −2. Write that as −2 < x ≤ 3. The range is the same. Every boundary and every arrow has turned around.",
      ],
    },
    {
      heading: "The situation decides which values make sense",
      paragraphs: [
        "An inequality gives a mathematical range. A real problem may allow only some of it. Tickets must be whole. A length must be positive. A time cannot be negative. The lift gives c ≤ 12.8. Crates are whole, so the most is 12. The algebra finds the boundary. The situation says how to read it.",
        "A good answer does three jobs. It writes the inequality. It solves it. It says what the answer means. 'c ≤ 12.8' alone leaves the reader to decide about 0.8 of a crate. 'At most 12 crates' answers the question. End by naming the quantity and the direction of the bound.",
        "Watch the boundary itself. Reaching the limit exactly may count or not. 'No more than 400 kg' includes 400. 'Less than 400 kg' does not. Match the symbol to the words before you solve. A correct calculation from the wrong inequality is still a wrong answer.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.number-line",
      body:
        "x is the unknown number, no unit. A filled circle at 5 with an arrow left shows x ≤ 5; an open circle at 3 with an arrow right shows x > 3.",
      notation: "x ≤ 5: filled circle at 5, arrow left   ·   x > 3: open circle at 3, arrow right",
      caption:
        "The circle and the arrow are two separate claims. A filled circle with the arrow pointing the wrong way describes a different set. Read both from the symbols.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x is the unknown number, no unit. Solving −3x + 2 > 11 gives x < −3: subtracting 2 keeps the sign, and dividing by −3 reverses it.",
      notation: "−3x + 2 > 11   →   −3x > 9   →   x < −3",
      caption:
        "Subtracting 2 keeps the direction. Dividing by −3 flips it, because every point crosses to the other side of zero.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x is the unknown number, no unit. The compound inequality −2 ≤ 2x + 4 < 10 gives −3 ≤ x < 3: subtract 4 from all three parts, then divide by 2.",
      notation: "−2 ≤ 2x + 4 < 10   →   −6 ≤ 2x < 6   →   −3 ≤ x < 3",
      caption:
        "The integers are −3, −2, −1, 0, 1 and 2. Three is left out because the upper sign is strict. −3 is included because the lower sign allows equality.",
    },
    {
      id: "r4",
      kind: "maths.proof",
      body:
        "The number line shows the flip rule: multiplying 1 < 2 by −1 reflects both numbers across zero and gives −1 > −2.",
      notation: "1 < 2   ·   multiply by −1   ·   −1 > −2",
      caption:
        "The smaller number becomes the larger after the reflection. Every pair of values reflects the same way. That is why the sign reverses when you multiply or divide by a negative.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Solve 4x − 3 ≤ 17 and describe the solution on a number line.",
      steps: [
        {
          move: "Add 3 to both sides: 4x ≤ 20.",
          why:
            "Adding the same amount to both sides moves them equally. The order does not change.",
        },
        {
          move: "Divide both sides by 4: x ≤ 5.",
          why:
            "Dividing by a positive number keeps the direction. Both sides shrink by the same factor.",
        },
        {
          move: "Draw a filled circle at 5 with an arrow pointing left.",
          why:
            "The filled circle says 5 works. The arrow shows that smaller values work too.",
        },
        {
          move: "Check 5 and 6. 4 × 5 − 3 = 17 works. 4 × 6 − 3 = 21 does not.",
          why:
            "One value inside and one outside tests the boundary and the arrow.",
        },
      ],
      answer: "x ≤ 5",
    },
    {
      id: "w2",
      prompt: "Solve −3x + 2 > 11.",
      steps: [
        {
          move: "Subtract 2 from both sides: −3x > 9.",
          why:
            "Subtraction is adding a negative. It does not reverse the order, so the sign stays.",
        },
        {
          move: "Divide both sides by −3 and reverse the sign: x < −3.",
          why:
            "Dividing by a negative reflects every point. So the comparison must reverse too.",
        },
        {
          move: "Check x = −4: 12 + 2 = 14. And 14 > 11 is true. Check x = 0: 2 > 11 is false. The boundary is x = −3, and the true side is below it.",
          why:
            "A value on each side of the boundary confirms the direction and the position.",
        },
      ],
      answer: "x < −3",
    },
    {
      id: "w3",
      prompt:
        "A school trip costs £5 per learner for entry. The coach costs £40. The total budget is £160. Write an inequality for the number of learners n. Solve it. State the greatest possible number of learners.",
      steps: [
        {
          move: "Write the total cost as 5n + 40 and require it to be at most 160: 5n + 40 ≤ 160.",
          why:
            "The entry cost grows with the learners. The coach charge is fixed. The budget sets the upper bound.",
        },
        {
          move: "Subtract 40 from both sides: 5n ≤ 120.",
          why:
            "This takes off the fixed charge. What is left pays for learner tickets. Subtraction keeps the sign.",
        },
        {
          move: "Divide by 5: n ≤ 24.",
          why:
            "Dividing by a positive number keeps the direction. The answer is the most learner tickets.",
        },
        {
          move: "The greatest whole number of learners is 24, with total cost 5 × 24 + 40 = 160.",
          why:
            "Learners come in whole numbers. A check at the boundary shows the budget is used exactly.",
        },
      ],
      answer: "5n + 40 ≤ 160, so n ≤ 24; at most 24 learners.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "The sign reverses only when the variable is negative.",
      whyItFails:
        "The sign reverses when you multiply or divide by a negative number. It does not matter whether the variable is negative. Dividing 4x ≤ 20 by positive 4 keeps the direction. Dividing −4x ≤ 20 by −4 reverses it to x ≥ −5. Look at the number you divide by. Not at the answer.",
      correction:
        "Look at the number you multiply or divide by. A negative reverses the sign. A positive leaves it. Addition and subtraction never reverse it.",
      contrast: {
        wrong: "−4x ≤ 20 becomes x ≤ −5 because the answer is negative",
        right: "−4x ≤ 20 becomes x ≥ −5 because both sides are divided by −4",
      },
    },
    {
      id: "m2",
      belief: "The circle is always open, because the statement is an inequality.",
      whyItFails:
        "The circle shows whether the boundary itself counts. It does not show that the statement is an inequality. For x ≤ 5, the boundary 5 satisfies the inequality, so the circle is filled. For x < 5 it does not, so the circle is open. An open circle would drop 5 when 5 belongs.",
      correction:
        "Match the circle to the symbol. Fill it for ≤ or ≥. Leave it open for < or >. Then test the boundary value in the original.",
      contrast: {
        wrong: "x ≤ 5 is drawn with an open circle at 5",
        right: "x ≤ 5 is drawn with a filled circle at 5 and an arrow to the left",
      },
    },
    {
      id: "m3",
      belief: "A compound inequality can be solved by changing the middle only.",
      whyItFails:
        "The two comparisons tie the middle part to both outer parts. Changing only the middle breaks that link. The inequalities then describe a different range. Subtracting 4 from 2x alone in −2 ≤ 2x + 4 < 10 compares the wrong things.",
      correction:
        "Apply every step to all three parts. If you divide by a negative, reverse both signs. Both comparisons have been reflected.",
      contrast: {
        wrong: "−2 ≤ 2x + 4 < 10 is solved by subtracting 4 only from 2x",
        right: "−2 ≤ 2x + 4 < 10 becomes −6 ≤ 2x < 6, then −3 ≤ x < 3",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Solve 7x + 2 < 30.",
      hint: "Subtract 2 from both sides. Then divide by the positive 7. The direction should not change.",
      answer: "x < 4",
      feedback: {
        correct:
          "Subtract 2: 7x < 28. Divide by 7: x < 4. The boundary 4 is open because the sign is strict.",
        incorrect:
          "The steps give 7x < 28, then x < 4. Dividing by positive 7 does not reverse the sign. The circle at 4 is open because the sign is <, not ≤.",
      },
    },
    {
      id: "p2",
      prompt: "Solve −2x ≥ 10.",
      hint: "Divide both sides by −2. Decide the direction before you write the answer.",
      answer: "x ≤ −5",
      feedback: {
        correct:
          "Dividing by a negative reverses the order. So −2x ≥ 10 becomes x ≤ −5. Check x = −6. −2 × −6 = 12, and 12 ≥ 10 is true.",
        incorrect:
          "Dividing by −2 reverses the sign. The answer is x ≤ −5, not x ≥ −5. The check at x = −6 works. The check at x = 0 fails.",
      },
    },
    {
      id: "p3",
      prompt: "Solve 1 < 3x − 5 ≤ 13. List the integer solutions.",
      hint: "Add 5 to all three parts. Then divide all three by 3. Note which ends are included.",
      answer: "2 < x ≤ 6, so the integer solutions are 3, 4, 5 and 6.",
      feedback: {
        correct:
          "Adding 5 gives 6 < 3x ≤ 18. Dividing by 3 gives 2 < x ≤ 6. The lower end is out and the upper end is in.",
        incorrect:
          "Every part must change. 1 + 5 < 3x ≤ 13 + 5 gives 6 < 3x ≤ 18. Then 2 < x ≤ 6. The integers start at 3, because 2 is out. They include 6, because ≤ includes it.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Solve −5x ≥ 20.",
      modelAnswer: "x ≤ −4",
      marking: [
        "Divides both sides by −5 and reverses the inequality sign.",
        "States the solution as x ≤ −4 and preserves the negative boundary.",
      ],
      check: { accepted: ["x ≤ −4", "x<=-4", "x ≤ -4"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner solves −4x + 3 < 19 and writes x < −4. Explain what is wrong. Give the correct solution. Use a test value to justify the direction.",
      modelAnswer:
        "The learner subtracted 3 correctly to get −4x < 16, but then divided by −4 without reversing the inequality. The correct solution is x > −4. Testing x = 0 gives 3 < 19, which is true, and 0 is greater than −4. Testing x = −5 gives 23 < 19, which is false, and −5 is less than −4. The direction must therefore be greater than, not less than.",
      marking: [
        "Identifies the missing reversal when dividing by −4.",
        "Gives the correct solution x > −4.",
        "Uses a test value inside and outside the range to justify the direction.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "How many integer values satisfy −1 ≤ 2x + 3 < 9?",
      modelAnswer: "5",
      marking: [
        "Solves the compound inequality to obtain −2 ≤ x < 3.",
        "Counts the integers −2, −1, 0, 1 and 2, giving 5 values after excluding 3.",
      ],
      check: { accepted: ["5", "five"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A delivery van can carry at most 900 kg. It already carries a 150 kg driver and equipment. Each box has mass 32 kg. Write and solve an inequality for b. State the greatest number that can be loaded. Then explain how the answer changes with 35 kg boxes.",
      whyItTransfers:
        "The learner has to build the inequality from a capacity constraint, solve it with a positive coefficient, and round down because boxes are whole. The second part changes one parameter and asks for a comparison, testing whether the learner understands the boundary rather than remembering the first answer.",
      answer:
        "The load is 150 + 32b, so 150 + 32b ≤ 900. Subtract 150: 32b ≤ 750. Divide by 32: b ≤ 23.4375, so at most 23 boxes. With 35 kg boxes, 150 + 35b ≤ 900 gives 35b ≤ 750 and b ≤ 21.428..., so at most 21 boxes. The heavier boxes reduce the maximum by two because each one uses more of the same remaining capacity.",
      marking: [
        "Writes 150 + 32b ≤ 900 and solves it correctly.",
        "Rounds down to 23 whole boxes and explains why a fraction of a box is not allowed.",
        "Repeats the calculation for 35 kg and obtains 21 boxes.",
        "Compares the two answers and explains the change in terms of capacity per box.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Solve 2x + 7 > 15.",
      answer: "x > 4, because subtracting 7 gives 2x > 8 and dividing by 2 preserves the direction.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "When does the direction of an inequality reverse?",
      answer:
        "When both sides are multiplied or divided by a negative number. Adding or subtracting a negative does not reverse it, and multiplying or dividing by a positive number does not reverse it either.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Solve −3 ≤ x + 2 < 5 and list the integer solutions.",
      answer:
        "Subtract 2 from all parts to get −5 ≤ x < 3. The integers are −5, −4, −3, −2, −1, 0, 1 and 2; 3 is excluded.",
      when: "month-later",
    },
  ],

  summary: [
    "An inequality describes a range; the boundary is included for ≤ or ≥ and excluded for < or >.",
    "Solve with inverse operations as for an equation, but reverse the sign when multiplying or dividing both sides by a negative.",
    "The reversal is a reflection of the number line: 1 < 2 becomes −1 > −2 after multiplying by −1.",
    "A compound inequality applies every operation to all three parts and describes one interval with two boundaries.",
    "Check with a value inside and outside the range, and let the context decide whether the boundary must be a whole number.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every number-line solution is also stated in words, such as all values less than or equal to five, and every inequality symbol is read by name rather than as a character.",
    },
    {
      need: "colour-vision",
      alternative:
        "Included and excluded boundaries are distinguished by filled versus open circles and by the words in the caption, not by colour alone.",
    },
    {
      need: "dyslexia",
      alternative:
        "The sign-flip rule is shown as a before-and-after line with the operation named between them, so the reversal is not buried in a paragraph.",
    },
    {
      need: "motor",
      alternative:
        "Solutions are typed; no dragging of a point along a number line is required.",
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
        "All teaching prose, examples, practice, assessments and the delivery-van transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for inequalities.",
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