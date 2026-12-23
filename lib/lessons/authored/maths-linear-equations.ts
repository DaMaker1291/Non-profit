import type { AuthoredLesson } from "../../lesson-contract";

// THE EQUALS SIGN IS THE IDEA, NOT THE DECORATION. A learner who treats solving
// as "move it across and change the sign" can get the right answer for a while
// and then fail on brackets, division or unknowns on both sides. This lesson
// grounds every move in the balance and makes the substitution check the final,
// non-optional step.
export const MATHS_LINEAR_EQUATIONS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "linear-equations",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, algebra: solving linear equations",
    level: "Key Stage 3 to GCSE",
    note:
      "Scope cited against the published GCSE mathematics subject content. No specification or textbook text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Solve an equation that needs two steps. Undo the steps in reverse order. Say why each step goes on both sides of the equals sign.",
      evidence:
        "For 4x − 7 = 17, the learner adds 7 to both sides and then divides both sides by 4, obtaining x = 6 and checking it by substitution.",
    },
    {
      statement:
        "Solve an equation with x on both sides. Collect the x terms on one side. Collect the numbers on the other side.",
      evidence:
        "For 5x + 3 = 2x + 18, the learner subtracts 2x and then 3, obtains 3x = 15, and explains why the equation is still balanced.",
    },
    {
      statement:
        "Build an equation from a story. Solve it. Say what the answer means in the story.",
      evidence:
        "For a phone contract with a fixed charge and a rate per minute, the learner forms an equation, solves it, and states the number of minutes with units.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["algebra-expressions"],
    check: [
      {
        id: "d1",
        question: "Simplify 3x + 2x − 4.",
        answer:
          "5x − 4. The like terms 3x and 2x combine to 5x. The constant −4 cannot join an x term, so it stays. A constant is a number with no letter.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d2",
        question: "Expand 3(x + 2).",
        answer:
          "3x + 6. The 3 multiplies both terms inside the bracket. It does not multiply the x alone.",
        targets: ["algebra-expressions"],
      },
    ],
  },

  introduction: {
    hook:
      "Maya buys three notebooks and a pen for £5. She pays £20 in total. How much is one notebook? Try prices if you like. Algebra is a faster route. Let the notebook cost x. The letter x is the unknown. It is the value you have not found yet. Then 3x + 5 = 20. Undo the two steps that built the left side. Subtract the 5. Divide by 3. A notebook costs £5. The same two moves solve every equation of this shape.",
    why:
      "An equation is a claim. It says two sides have the same value. The equals sign is a balance. Change one side alone, and the claim is not the one you started with. To solve is to get the unknown alone. Do the same operation to both sides at every step. Undo the steps in reverse order. The expression was built in an order. x was multiplied by 3, and then 5 was added. So the addition comes off first. This lesson also covers unknowns on both sides, brackets, and the substitution check.",
  },

  explanation: [
    {
      heading: "An equation is a balance, and every move must keep it",
      paragraphs: [
        "3x + 5 is an expression. An expression has no equals sign. It is built from x in two moves. First multiply x by 3. Then add 5. The equation 3x + 5 = 20 says the result is 20. To find x, go back the way you came. The operation that undoes another is its inverse. Take off the 5 that was added. Then undo the multiply by 3. Each move works on a whole side. It is not a symbol jumping over the equals sign. Subtract 5 from the left alone, and that side changes value. The equation is broken.",
        "An equation says two expressions are equal. So the same operation goes on both sides. Add 7 to both sides of 4x − 7 = 17. You get 4x = 24. The sides are still equal, because both grew by the same amount. Divide both sides by 4. You get x = 6. This is not a set of rules. It is how a balance behaves. It holds for adding and subtracting. It holds for multiplying and dividing too. The number you divide by must not be zero.",
      ],
    },
    {
      heading: "Undo the operations in reverse order",
      paragraphs: [
        "Order matters. In 2x + 9 = 21, x was multiplied by 2. Then 9 was added. The addition came last, so it comes off first. Subtract 9 from both sides. You get 2x = 12. Divide by 2. You get x = 6. Divide by 2 first, and you get x + 4.5 = 10.5. That is still true. But x is not alone. You then subtract 4.5, and the numbers are harder.",
        "The same thinking handles a minus and a negative coefficient. A coefficient is the number in front of x. In 5 − 2x = 11, the x term is subtracted. Add 2x to both sides. That is often the clean first move. You get 5 = 11 + 2x. Subtract 11. Divide by 2. You get x = −3. More than one route can work. Every route must keep the balance. Every route must end with the unknown alone. A route that leaves x in the answer is not finished.",
      ],
    },
    {
      heading: "Unknowns on both sides: collect the x terms first",
      paragraphs: [
        "When x appears on both sides, gather the x terms on one side. Gather the numbers on the other. Take 5x + 3 = 2x + 18. Subtract 2x from both sides. You get 3x + 3 = 18. Subtract 3. You get 3x = 15. Divide by 3. You get x = 5. Why subtract 2x and not 5x? Both are allowed. Subtracting the smaller x term leaves a positive x term. That is usually easier. Either choice is right if the arithmetic is right.",
        "A bracket groups terms as one quantity. It adds a step, not a new rule. Take 3(x + 2) = 15. You can multiply out first. That gives 3x + 6 = 15, and then you solve. Or divide both sides by 3 first. That gives x + 2 = 5. Both routes are correct. Multiply out when the bracket is messy, or when both sides have brackets. Divide first when the factor divides the other side exactly. Choose by looking at the numbers. Do not run one routine every time.",
      ],
    },
    {
      heading: "Substitute back: the check is part of the solution",
      paragraphs: [
        "A solution is a value that makes the original equation true. You found x = 5 for 3x + 5 = 20. Put 5 into the left side of the original. Putting a number in place of the letter is called substitution. 3 × 5 + 5 = 15 + 5 = 20. That matches the right side. The check takes seconds. It catches a sign slip, an arithmetic slip, and a mistake in collecting terms. It matters most when the equation came from a story. The algebra can be right while the equation describes the wrong thing.",
        "The check also shows why 'move it across and change the sign' is not enough. That advice works for a term that is added or subtracted. Subtracting a term from both sides does look like a move across. But it does not describe a multiply or a divide. It gives no reason for the move. Name the operation. Say why it goes on both sides. Then you can solve equations the shortcut was never built for.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x is the unknown number, with no unit. The steps show subtracting 5 from both sides gives 3x = 15, then dividing by 3 gives x = 5, so each step keeps the balance.",
      notation: "3x + 5 = 20  →  3x = 15  →  x = 5",
      caption:
        "Each arrow is one operation on both sides. The balance holds at every step. So the last equation describes the same x as the first.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x is the unknown number, with no unit. The steps show subtracting 2x from both sides gives 3x + 3 = 18, then subtracting 3 and dividing by 3 gives x = 5.",
      notation: "5x + 3 = 2x + 18  →  3x + 3 = 18  →  3x = 15  →  x = 5",
      caption:
        "Subtract 2x from both sides. The x term leaves the right side, and the equality still holds. What is left is an equation with two steps.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x is the unknown number, with no unit. The steps show two routes: multiplying the bracket gives 3x + 6 = 15 and x = 3, while dividing by 3 gives x + 2 = 5 and x = 3.",
      notation: "3(x + 2) = 15  →  3x + 6 = 15  →  x = 3   ·   or   x + 2 = 5  →  x = 3",
      caption:
        "The two routes look different, but both use the balance. The shorter route is a choice about the numbers. It is not a different rule.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Solve 4x − 7 = 17.",
      steps: [
        {
          move: "Add 7 to both sides: 4x = 24.",
          why:
            "The expression was built by multiplying by 4, then subtracting 7. Adding 7 undoes the subtraction. Doing it to both sides keeps the balance.",
        },
        {
          move: "Divide both sides by 4: x = 6.",
          why:
            "Dividing by 4 undoes the multiply by 4. The unknown is alone now, so its value is 6.",
        },
        {
          move: "Check by substitution: 4 × 6 − 7 = 24 − 7 = 17.",
          why:
            "That is the right side of the original. So the value satisfies the equation. A check that rebuilds the other side proves the answer. It does more than repeat the working.",
        },
      ],
      answer: "x = 6",
    },
    {
      id: "w2",
      prompt: "Solve 5x + 3 = 2x + 18.",
      steps: [
        {
          move: "Subtract 2x from both sides: 3x + 3 = 18.",
          why:
            "Collecting the x terms on one side gives the two-step form you can already solve. Subtracting 2x is one operation on the whole of each side.",
        },
        {
          move: "Subtract 3 from both sides: 3x = 15.",
          why:
            "The 3 is now the only step left on the x term. Subtracting it leaves 3x alone.",
        },
        {
          move: "Divide both sides by 3: x = 5.",
          why:
            "The coefficient is the number in front of x. Dividing by it leaves x alone. The solution is 5.",
        },
        {
          move: "Check: 5 × 5 + 3 = 28 and 2 × 5 + 18 = 28.",
          why:
            "Both sides of the original give 28. So x = 5 satisfies the equation, and the working agrees.",
        },
      ],
      answer: "x = 5",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "You can subtract a number from one side, then do the same thing later.",
      whyItFails:
        "The equals sign says both sides have the same value at every step. Change one side alone, and that is false. The equation you solve afterwards is a different equation. The answer may look tidy. It does not satisfy the original.",
      correction:
        "Do each operation on the whole of both sides. Write it on both sides in your working. A substitution check exposes a one-sided move at once.",
      contrast: {
        wrong: "3x + 5 = 20, so 3x = 20 and x = 20/3",
        right: "3x + 5 = 20, so 3x = 15 and x = 5",
      },
    },
    {
      id: "m2",
      belief:
        "When a term moves across the equals sign, it always changes sign. That is the rule.",
      whyItFails:
        "Changing sides is not an operation. The rule is that the same operation goes on both sides. Take an added term. Subtracting it from both sides looks like a move with a sign change. That is why the shortcut lasts. It does not explain division, multiplication or brackets. It gives no reason to check.",
      correction:
        "Name the inverse operation. Apply it to both sides. 'Subtract 5 from both sides' is a reason. 'Move the 5 across' only describes the result.",
      contrast: {
        wrong: "move the 2x across without changing its sign, so 5x + 2x + 3 = 18",
        right: "subtract 2x from both sides, so 3x + 3 = 18",
      },
    },
    {
      id: "m3",
      belief: "3(x + 2) means 3x + 2, because the 3 only multiplies the x.",
      whyItFails:
        "The bracket groups x + 2 as one quantity. The 3 multiplies that whole quantity. Multiplying out gives 3x + 6. Lose the 6, and the equation changes. The answer then fails the check.",
      correction:
        "Multiply every term inside the bracket by the factor outside. Try x = 1 to see the gap. 3(1 + 2) = 9. But 3 × 1 + 2 = 5.",
      contrast: {
        wrong: "3(x + 2) = 3x + 2",
        right: "3(x + 2) = 3x + 6",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Solve 2x + 9 = 21.",
      hint:
        "The 9 was added last, so undo it first. Subtract 9 from both sides, then divide by 2.",
      answer: "2x = 12, so x = 6. Check: 2 × 6 + 9 = 21.",
      feedback: {
        correct:
          "You undid the addition before the multiplication and checked the value in the original equation.",
        incorrect:
          "Subtract 9 from both sides first. Dividing before removing the 9 leaves a fraction and does not isolate x.",
      },
    },
    {
      id: "p2",
      prompt: "Solve 7x − 4 = 3x + 12.",
      hint:
        "Subtract 3x from both sides to gather the x terms, then deal with the constant.",
      answer:
        "Subtract 3x: 4x − 4 = 12. Add 4: 4x = 16. Divide by 4: x = 4. Check: 7 × 4 − 4 = 24 and 3 × 4 + 12 = 24.",
      feedback: {
        correct:
          "You collected the unknown terms first and kept the equation balanced through both operations.",
        incorrect:
          "Subtract 3x from both sides first, giving 4x − 4 = 12. Then add 4 and divide by 4.",
      },
    },
    {
      id: "p3",
      prompt: "Solve 2(x + 3) = 14.",
      hint:
        "You can divide both sides by 2 first, or expand the bracket. Choose one route and check the result.",
      answer:
        "Dividing by 2 gives x + 3 = 7, so x = 4. Alternatively, expanding gives 2x + 6 = 14, then 2x = 8 and x = 4. Check: 2(4 + 3) = 14.",
      feedback: {
        correct:
          "You used a valid route and checked the value inside the original bracket.",
        incorrect:
          "If you expand, multiply both terms by 2: 2x + 6, not 2x + 3. Dividing both sides by 2 first avoids that slip.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Say why 5 comes off both sides before the divide by 3. Say why the answer must be checked by substitution.",
      modelAnswer:
        "The expression 3x + 5 was built in two steps. First x was multiplied by 3. Then 5 was added. To undo the build, reverse the last step first. Subtract 5 from both sides. That gives 3x = 15. Then divide both sides by 3. That gives x = 5. Subtracting from the left alone would break the balance. So the same operation goes on both sides. Substitute x = 5 into the original. 3 × 5 + 5 = 20. That proves the value satisfies the equation. It does more than fit the rearranged one.",
      marking: [
        "Explains that the operations are undone in reverse order because of the order in which the expression was built.",
        "States that the same operation is applied to both sides to preserve the equality.",
        "Obtains x = 5 and shows the intermediate equation 3x = 15.",
        "Checks by substituting into the original equation and shows both sides equal 20.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Solve 6x − 5 = 25.",
      modelAnswer: "x = 5",
      marking: [
        "Adds 5 to both sides to obtain 6x = 30.",
        "Divides both sides by 6 to obtain x = 5.",
      ],
      check: { accepted: ["x = 5", "x=5", "5"] },
      feedback: {
        correct: "Adding 5 to both sides gives 6x = 30, and dividing by 6 gives x = 5.",
        incorrect:
          "Undo the −5 first by adding 5 to both sides to get 6x = 30, then divide by 6 to reach x = 5. Dividing before adding gives x − 5 = 25/6, which is not the solution.",
      },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Solve 4x + 7 = 2x + 19.",
      modelAnswer: "x = 6",
      marking: [
        "Subtracts 2x from both sides to obtain 2x + 7 = 19.",
        "Subtracts 7 and divides by 2 to obtain x = 6.",
      ],
      check: { accepted: ["x = 6", "x=6", "6"] },
      feedback: {
        correct:
          "Subtracting 2x from both sides gives 2x + 7 = 19; subtracting 7 and dividing by 2 gives x = 6.",
        incorrect:
          "Collect the x-terms first: subtract 2x from both sides to get 2x + 7 = 19. Then subtract 7 and divide by 2 to reach x = 6. Removing only the +7 first leaves x on both sides.",
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A phone contract costs £25 per month plus £0.10 per minute of calls. A second contract costs £40 per month plus £0.05 per minute. After how many minutes do the two contracts cost the same, and what is that cost?",
      whyItTransfers:
        "The lesson solves equations with numerical coefficients. Here the learner must form both expressions from a tariff, set them equal, solve the resulting equation with decimals on one side, and then interpret the solution as a number of minutes and a cost. The structure is the same, but the equation and the meaning of the answer are not given.",
      answer:
        "Let m be the number of minutes. The first contract costs 25 + 0.10m and the second costs 40 + 0.05m. Set them equal: 25 + 0.10m = 40 + 0.05m. Subtract 0.05m: 25 + 0.05m = 40. Subtract 25: 0.05m = 15. Divide by 0.05: m = 300. The cost is 25 + 0.10 × 300 = £55, and the second contract gives 40 + 0.05 × 300 = £55, so the two agree at 300 minutes and £55.",
      marking: [
        "Forms both expressions correctly, with the fixed charge and the rate multiplied by the number of minutes.",
        "Sets the expressions equal and collects the variable terms on one side.",
        "Solves correctly to 300 minutes, handling the decimal coefficient.",
        "Interprets the solution with units and checks the cost in both contracts.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Solve 2x + 7 = 19.",
      answer: "2x = 12, so x = 6.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Solve 5x − 3 = 2x + 9.",
      answer:
        "Subtract 2x: 3x − 3 = 9. Add 3: 3x = 12. Divide by 3: x = 4.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Why must the same operation be applied to both sides of an equation?",
      answer:
        "Because the equation states that the two sides are equal; changing only one side destroys that equality and produces a different equation.",
      when: "month-later",
    },
  ],

  summary: [
    "An equation is a balance. Every operation goes on the whole of both sides.",
    "Undo the steps in reverse order. For 3x + 5 = 20, subtract 5 before you divide by 3.",
    "With x on both sides, collect the x terms on one side. Collect the numbers on the other. Then solve the two-step equation.",
    "Put the answer back into the original equation. The check is part of solving, not an extra.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every equation is read aloud as an operation in words as well as symbols, and each step is written on its own line so the sequence is not lost in a dense paragraph.",
    },
    {
      need: "low-vision",
      alternative:
        "The balance is described in words and the equations are set in a large, high-contrast block; no meaning depends on a small superscript or a colour.",
    },
    {
      need: "dyslexia",
      alternative:
        "The lesson uses one worked example per idea and keeps the operation on the left of each line, with the reason stated separately rather than embedded in the equation.",
    },
    {
      need: "motor",
      alternative:
        "All practice is typed or selected; no dragging of terms across a balance is required.",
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
      authoredAt: "2026-11-08",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
