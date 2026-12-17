import type { AuthoredLesson } from "../../lesson-contract";

// TWO UNKNOWNS NEED TWO INDEPENDENT FACTS.
//
// The lesson starts with a pair of conditions that must be true at the same
// time, because a single equation such as x + y = 10 has infinitely many
// solutions. Elimination is taught as a way of making one unknown disappear by
// combining the equations, not as a sequence of signs to copy. Substitution is
// taught as the same idea when one equation already names one unknown in terms of
// the other. The graphical meaning is kept visible: each equation is a line, and
// the solution is their intersection. That picture also explains the two special
// cases — parallel lines with no intersection and coincident lines with every
// point in common — which a purely algebraic method can otherwise present as
// arithmetic accidents.
export const MATHS_SIMULTANEOUS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "simultaneous",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, algebra: simultaneous linear equations, elimination, substitution and graphical interpretation",
    level: "Key Stage 3 to GCSE",
    note:
      "Scope cited against the published GCSE mathematics subject content. All explanations, examples, practice, assessment and the ticket-price transfer are original. No specification, textbook or examination text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Explain why one linear equation with two unknowns does not determine a single pair of values.",
      evidence:
        "The learner states that x + y = 10 has infinitely many pairs, gives at least two examples, and explains that a second independent equation is needed to fix one pair.",
    },
    {
      statement:
        "Solve a pair of simultaneous equations by elimination, including when a multiplier is needed first.",
      evidence:
        "The learner solves 2x + 3y = 12 and 4x − 3y = 6 by adding to eliminate y, obtains x = 3 and y = 2, and checks both original equations.",
    },
    {
      statement:
        "Solve a pair of simultaneous equations by substitution when one equation is already in the form y = ... .",
      evidence:
        "The learner substitutes y = 2x + 1 into 3x + 2y = 16, solves 7x + 2 = 16 to get x = 2, and back-substitutes to get y = 5.",
    },
    {
      statement:
        "Interpret the solution graphically and distinguish one solution from no solution or infinitely many.",
      evidence:
        "The learner explains that the solution is the intersection of two lines, that parallel lines give no solution, and that two copies of the same line give infinitely many.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["linear-equations"],
    check: [
      {
        id: "d1",
        question: "Solve 2x + 5 = 17, showing each inverse operation.",
        answer:
          "Subtract 5 from both sides to get 2x = 12, then divide by 2 to get x = 6. The same operation is applied to both sides so the equation stays balanced.",
        targets: ["linear-equations"],
      },
      {
        id: "d2",
        question: "If y = 3x + 2 and x = 4, what is y?",
        answer:
          "Substitute 4 for x: y = 3 × 4 + 2 = 14. The expression gives y directly once x is known.",
        targets: ["linear-equations"],
      },
      {
        id: "d3",
        question: "What does it mean for two equations to be independent?",
        answer:
          "It means neither equation can be obtained from the other by rearranging or multiplying. Two independent equations provide different information, which is why together they can fix two unknowns.",
        targets: ["linear-equations"],
      },
    ],
  },

  introduction: {
    hook:
      "A cinema sells adult tickets for £9 and child tickets for £5. One evening 40 tickets are sold and the total is £260. Let a be adults and c be children. Then a + c = 40 and 9a + 5c = 260. One equation alone does not fix a and c. Many pairs add to 40. The two equations describe the same evening. Only one pair satisfies both. Solving the pair finds that one story.",
    why:
      "Two conditions often constrain the same two amounts. Mixing ingredients to hit a target is one case. Finding where two tariffs meet is another. The method is not new algebra. It is the same balance as one equation, used on two equations. One unknown is removed so the other can be found. The graph matters too. Each equation is a line, and the answer is where they meet. That picture explains no solution and infinitely many.",
  },

  explanation: [
    {
      heading: "One equation is a relationship, not a value",
      paragraphs: [
        "An equation such as x + y = 10 holds for many pairs. (1, 9), (4, 6) and (10, 0) all work. It fixes a relationship, not one pair. A second equation adds another relationship. With x − y = 4, only (7, 3) satisfies both. The equations are independent when one cannot be rearranged into the other. If the second were 2x + 2y = 20, it would repeat the first.",
        "The graph shows how many solutions exist. Each linear equation is a straight line. Every point on that line is a pair that fits it. A solution sits on both lines, so it is their crossing point. Two lines that are not parallel cross once. Parallel lines never cross. The same line twice crosses everywhere. The algebra and the picture must agree. When they do not, one of them is wrong.",
        "A solution is a pair of values, not two separate answers. A pair is complete only when both values fit both equations. Checking one equation is not enough. A pair can fit one line and miss the other. Substitute both values into both original equations. Both must be true.",
      ],
    },
    {
      heading: "Elimination removes one unknown by combining the equations",
      paragraphs: [
        "Adding equal amounts to both sides keeps an equation true. Two true equations can be added side by side. The result is another true equation. When one unknown has equal and opposite coefficients, it cancels. Take 2x + 3y = 12 and 4x − 3y = 6. Adding gives 6x = 18, so x = 3. The y terms vanished because +3y and −3y make zero.",
        "Once one unknown is known, substitute it into either equation. Put x = 3 into 2x + 3y = 12. You get 6 + 3y = 12. So 3y = 6 and y = 2. Check in the other equation: 12 − 6 = 6, which is true. The pair (3, 2) satisfies both, so it is the solution.",
        "If the coefficients do not match, multiply one or both equations. Take 3x + 2y = 16 and x + y = 6. Multiplying the second by 2 gives 2x + 2y = 12. Subtracting that from the first gives x = 4. Back-substitution then gives y = 2. Multiply the whole equation, not one term.",
      ],
    },
    {
      heading: "Substitution uses one equation to name an unknown",
      paragraphs: [
        "When one equation says y = ..., substitution is often quicker. Take y = 2x + 1 and 3x + 2y = 16. Replace y in the second equation with 2x + 1. That gives 3x + 2(2x + 1) = 16. Expand: 3x + 4x + 2 = 16. So 7x = 14 and x = 2. Then y = 2 × 2 + 1 = 5. The pair (2, 5) fits both.",
        "Treat the substituted expression as one quantity. Writing 2(2x + 1) as 4x + 1 loses the 1 × 2. That changes the equation and the answer. The brackets keep the expression together while it moves. Expand carefully after the substitution. That step protects the solution.",
        "Substitution also works when no equation starts as y = .... Rearrange one equation to make x or y the subject. That is the same work as solving a one-variable equation. Choose the unknown with coefficient 1 or −1 if you can. Then you avoid fractions. The method is the same idea as elimination. Each one reduces the pair to a single unknown.",
      ],
    },
    {
      heading: "No solution and infinitely many are real answers",
      paragraphs: [
        "Two lines with the same gradient but different intercepts never meet. The pair then has no solution. The algebra shows this with a false statement, such as 0 = 5. That is not a mistake in the arithmetic. The equations are saying that no pair fits both. Do not force a value for x at that point.",
        "Two equations for the same line have infinitely many solutions. Multiplying x + y = 4 by 2 gives 2x + 2y = 8. That is the same relationship. Elimination then gives 0 = 0, which is true for every point. The answer is the whole line, not one pair. Spotting this case stops a learner inventing an answer.",
        "In a real problem, the number of solutions has meaning. One crossing means one break-even point. No crossing means two cost models never meet. Infinitely many means the two descriptions are the same. Translate the algebra back into the situation. A bare “no solution” can look like failure when it is the answer.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x and y are the two unknown numbers, with no unit. Adding 2x + 3y = 12 and 4x − 3y = 6 cancels y, gives 6x = 18, so x = 3 and y = 2.",
      notation: "2x + 3y = 12   ·   4x − 3y = 6   ·   add: 6x = 18   ·   x = 3, y = 2",
      caption:
        "The y terms are +3y and −3y, so they cancel. The new equation gives x, and back-substitution gives y.",
    },
    {
      id: "r2",
      kind: "maths.graph",
      body:
        "x and y are coordinates, with no unit. The graph shows each equation as a line; x + y = 10 and x − y = 4 cross at (7, 3), where both equations are true.",
      notation: "x + y = 10 and x − y = 4   ·   intersection (7, 3)",
      caption:
        "The point (7, 3) lies on both lines. Check: 7 + 3 = 10 and 7 − 3 = 4. Parallel lines share no point. Identical lines share every point.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x and y are the two unknown numbers, with no unit. Substituting y = 2x + 1 into 3x + 2y = 16 gives 7x + 2 = 16, so x = 2 and y = 5.",
      notation: "y = 2x + 1 into 3x + 2y = 16   →   3x + 2(2x + 1) = 16   →   7x + 2 = 16   →   x = 2, y = 5",
      caption:
        "The bracket keeps 2x + 1 together while it is substituted. Expanding it first gives one equation in x.",
    },
    {
      id: "r4",
      kind: "maths.proof",
      body:
        "A, B, C and D are quantities, with no unit. If A = B and C = D, then A + C = B + D: adding equal amounts to equal amounts keeps the equation true.",
      notation: "if A = B and C = D, then A + C = B + D",
      caption:
        "This is the same balance used in one equation. Equal amounts are added to equal amounts, so the result stays true.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Solve the simultaneous equations 2x + 3y = 12 and 4x − 3y = 6.",
      steps: [
        {
          move: "Add the two equations. 2x + 4x = 6x, and 3y + (−3y) = 0. The right sides give 12 + 6 = 18. So 6x = 18.",
          why:
            "The y coefficients are equal and opposite. Adding makes the y terms cancel and leaves one equation in x.",
        },
        {
          move: "Divide by 6: x = 3.",
          why:
            "The new equation holds only x. Dividing by its coefficient gives x.",
        },
        {
          move: "Substitute x = 3 into 2x + 3y = 12. 6 + 3y = 12, so 3y = 6 and y = 2.",
          why:
            "Once one unknown is known, either equation becomes a one-variable equation.",
        },
        {
          move: "Check (3, 2) in both: 2 × 3 + 3 × 2 = 12 and 4 × 3 − 3 × 2 = 6.",
          why:
            "A solution must satisfy both original equations, not only the one used for substitution.",
        },
      ],
      answer: "x = 3, y = 2",
    },
    {
      id: "w2",
      prompt: "Solve y = 2x + 1 and 3x + 2y = 16 by substitution.",
      steps: [
        {
          move: "Replace y in 3x + 2y = 16 with 2x + 1. That gives 3x + 2(2x + 1) = 16.",
          why:
            "The first equation expresses y in terms of x. That leaves one unknown in the second.",
        },
        {
          move: "Expand the bracket. 3x + 4x + 2 = 16, so 7x + 2 = 16.",
          why:
            "Every term inside the bracket is multiplied by 2. Dropping the +2 changes the equation.",
        },
        {
          move: "Subtract 2 and divide by 7: 7x = 14, so x = 2. Then y = 2 × 2 + 1 = 5.",
          why:
            "The one-variable equation gives x. The expression for y then gives its value.",
        },
        {
          move: "Check (2, 5) in 3x + 2y = 16: 6 + 10 = 16.",
          why:
            "The second equation was used for substitution. Checking it catches a bracket error.",
        },
      ],
      answer: "x = 2, y = 5",
    },
    {
      id: "w3",
      prompt:
        "A theatre sells 40 tickets. Adult tickets cost £9 and child tickets cost £5. The total taken is £260. Find the number of adult and child tickets.",
      steps: [
        {
          move: "Let a be adult tickets and c child tickets. Write a + c = 40 and 9a + 5c = 260.",
          why:
            "One equation counts tickets. The other counts money. They are independent facts about the same two amounts.",
        },
        {
          move: "Multiply the first equation by 5: 5a + 5c = 200. Subtract it from the money equation: 4a = 60.",
          why:
            "Equal c coefficients let subtraction remove c. What is left is the cost difference per adult ticket.",
        },
        {
          move: "Divide by 4: a = 15. Then c = 40 − 15 = 25.",
          why:
            "The adult count is found first. The ticket-count equation then gives the child tickets.",
        },
        {
          move: "Check the money: 15 × 9 + 25 × 5. That is 135 + 125 = 260.",
          why:
            "The total confirms that the count and the prices were both used correctly.",
        },
      ],
      answer: "15 adult tickets and 25 child tickets",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Adding the equations always removes one unknown.",
      whyItFails:
        "Adding only removes an unknown when its coefficients are equal and opposite. Take 2x + 3y = 12 and 4x + 3y = 18. Adding gives 6x + 6y = 30, which still holds both unknowns. Subtracting would remove y, because the coefficients are equal and have the same sign. Choose the operation from the coefficients.",
      correction:
        "Compare the coefficients of one unknown. Opposite signs mean add. Equal signs mean subtract. If neither, multiply first to make them match.",
      contrast: {
        wrong: "always add the equations to eliminate a variable",
        right: "add when the coefficients are opposite, subtract when they are equal; otherwise scale first",
      },
    },
    {
      id: "m2",
      belief: "Once x is found, any y will do.",
      whyItFails:
        "The answer is a pair, and both values must fit both equations. Put x = 3 into 2x + 3y = 12. Then 6 + 3y = 12, so y must be 2. Choosing y = 0 gives 6, not 12. A pair is a solution only when both values are right.",
      correction:
        "Put the known value back into an original equation. Solve for the other unknown. Then check the pair in the other equation.",
      contrast: {
        wrong: "x = 3, so any y works",
        right: "x = 3 forces y = 2 in 2x + 3y = 12",
      },
    },
    {
      id: "m3",
      belief: "Two equations always have exactly one solution.",
      whyItFails:
        "Two lines can be parallel. Then they never meet and there is no solution. They can also be the same line. Then every point on it is a solution. x + y = 4 and 2x + 2y = 8 are one relationship. So there are infinitely many pairs. The count belongs to the pair of equations.",
      correction:
        "Compare the gradients and intercepts, or read the result of elimination. A false statement means none. A statement always true means infinitely many.",
      contrast: {
        wrong: "every pair of linear equations has one solution",
        right: "parallel lines give none, identical lines give infinitely many, and crossing lines give one",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Solve x + y = 10 and x − y = 4.",
      hint: "Add the equations. The y terms are opposite, so they cancel. Then substitute the x-value into either equation.",
      answer: "x = 7, y = 3",
      feedback: {
        correct:
          "Adding gives 2x = 14, so x = 7. Substituting gives y = 3. The pair satisfies both equations.",
        incorrect:
          "Adding removes y because +y and −y cancel. 2x = 14, so x = 7. Then 7 + y = 10 gives y = 3.",
      },
    },
    {
      id: "p2",
      prompt: "Solve 3x + y = 11 and y = x + 3.",
      hint: "Substitute x + 3 for y in the first equation. Expand carefully, then solve for x.",
      answer: "x = 2, y = 5",
      feedback: {
        correct:
          "Substitution gives 3x + x + 3 = 11, so 4x = 8 and x = 2. Then y = 2 + 3 = 5. 6 + 5 = 11 confirms the first equation.",
        incorrect:
          "Replace y with the whole expression x + 3. 3x + (x + 3) = 11, so 4x + 3 = 11 and x = 2. Then y = 5.",
      },
    },
    {
      id: "p3",
      prompt: "Solve 2x + 3y = 16 and x + y = 6.",
      hint: "Multiply the second equation by 2 so the x coefficients match. Then subtract.",
      answer: "x = 2, y = 4",
      feedback: {
        correct:
          "Multiplying x + y = 6 by 2 gives 2x + 2y = 12. Subtracting from 2x + 3y = 16 leaves y = 4. Then x + 4 = 6, so x = 2. Check: 4 + 12 = 16.",
        incorrect:
          "Scale the whole second equation: 2x + 2y = 12. Subtracting from 2x + 3y = 16 gives y = 4, then x = 2. The pair is (2, 4), not (4, 2).",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Solve x + y = 12 and x − y = 2.",
      modelAnswer: "x = 7, y = 5",
      marking: [
        "Adds the equations to eliminate y and obtains 2x = 14.",
        "Back-substitutes x = 7 to obtain y = 5 and checks both equations.",
      ],
      check: { accepted: ["x = 7, y = 5", "x=7,y=5", "7,5"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner solving 2x + 3y = 12 and 4x + 3y = 18 adds the equations and gets 6x + 6y = 30. Explain why adding did not help. State which operation would eliminate y. Solve the pair.",
      modelAnswer:
        "Adding did not eliminate y because both equations have +3y, so the y terms add to +6y rather than cancelling. Subtracting the first equation from the second eliminates y because 3y − 3y = 0. That gives 2x = 6, so x = 3. Substituting into 2x + 3y = 12 gives 6 + 3y = 12, so y = 2. The solution is x = 3, y = 2, and it satisfies both equations. Adding is only the right operation when the coefficients of the chosen unknown are opposite.",
      marking: [
        "Explains that adding equal-sign coefficients produces 6y rather than eliminating y.",
        "Chooses subtraction and obtains 2x = 6, so x = 3.",
        "Back-substitutes to get y = 2 and checks both equations.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Solve y = x + 2 and 2x + y = 11.",
      modelAnswer: "x = 3, y = 5",
      marking: [
        "Substitutes x + 2 for y to obtain 3x + 2 = 11.",
        "Solves x = 3 and finds y = 5, checking the pair.",
      ],
      check: { accepted: ["x = 3, y = 5", "x=3,y=5", "3,5"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "The graphs of y = x + 2 and y = 2x − 1 intersect at the point (3, 5). Explain what the intersection represents. Check that (3, 5) satisfies both equations. Explain why two non-parallel lines have exactly one intersection.",
      modelAnswer:
        "The intersection is the pair of values that satisfies both equations at once: x = 3 and y = 5 solve the simultaneous pair. Checking: 3 + 2 = 5 in the first equation, and 2 × 3 − 1 = 5 in the second. The lines have different gradients, 1 and 2, so they are not parallel and must cross exactly once; after that crossing their separation grows and they never meet again.",
      marking: [
        "Explains the intersection as the simultaneous solution, not just a point on one line.",
        "Substitutes (3, 5) into both equations and shows 5 = 5 in each.",
        "Explains that different gradients mean non-parallel lines, which cross exactly once.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A leisure centre sells 120 visits in a month. An adult visit costs £6 and a child visit costs £3.50. The total income is £570. Find the number of adult and child visits. Then explain what the solution would mean if the total income were £600 instead, and solve that case if it has a solution.",
      whyItTransfers:
        "The learner must form a count equation and a money equation, choose a multiplier that eliminates one unknown, and interpret the result. The second total changes the right-hand side of the money equation, so the learner has to solve a new pair and compare it, rather than reuse the first answer. The task also asks whether the new pair is physically possible, which connects the algebra to the context.",
      answer:
        "Let a be adult visits and c child visits. Then a + c = 120 and 6a + 3.5c = 570. Multiply the first equation by 3.5: 3.5a + 3.5c = 420. Subtract from the money equation: 2.5a = 150, so a = 60. Then c = 60. Check: 60 × 6 + 60 × 3.5 = 360 + 210 = 570. For £600, 6a + 3.5c = 600 with a + c = 120 gives 2.5a = 180, so a = 72 and c = 48. Both counts are whole and non-negative, so the £600 case is possible; the extra £30 comes from replacing 12 child visits with 12 adult visits, each worth £2.50 more.",
      marking: [
        "Writes both equations and scales the count equation correctly.",
        "Eliminates one unknown to obtain 60 adult and 60 child visits for £570.",
        "Repeats the method for £600 and obtains 72 adult and 48 child visits.",
        "Checks the totals and explains the change as the replacement of child visits by adult visits.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Solve x + y = 9 and x − y = 3.",
      answer: "x = 6, y = 3, because adding gives 2x = 12 and substituting gives y = 3.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Why does a pair of parallel lines have no simultaneous solution?",
      answer:
        "A solution is a point on both lines. Parallel lines never meet, so no point lies on both, and the equations have no common pair of values.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Solve 2x + y = 10 and y = x + 1.",
      answer:
        "Substitute x + 1 for y: 2x + x + 1 = 10, so 3x = 9, x = 3 and y = 4. Check: 6 + 4 = 10.",
      when: "month-later",
    },
  ],

  summary: [
    "One linear equation with two unknowns has infinitely many pairs; two independent equations can determine one pair.",
    "Elimination combines equations so one unknown cancels: add when coefficients are opposite, subtract when they are equal, and scale first when neither.",
    "Substitution replaces one unknown with an expression from the other equation and reduces the pair to one equation.",
    "Graphically, the solution is the intersection of two lines; parallel lines give no solution and identical lines give infinitely many.",
    "Always check the pair in both original equations, and interpret the result in the context of the problem.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "The two equations are read as separate sentences with their operations named, and the solution is read as a pair of values rather than as a coordinate string.",
    },
    {
      need: "dyslexia",
      alternative:
        "Elimination is laid out one operation per line, with the operation named between the equations, so the cancellation is visible without tracking a dense block of symbols.",
    },
    {
      need: "colour-vision",
      alternative:
        "The two lines in the graphical representation are distinguished by their equations and labels as well as by visual style, and the intersection is named in the caption.",
    },
    {
      need: "motor",
      alternative:
        "Both values are typed; no dragging of lines or clicking an intersection point is required.",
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
        "All teaching prose, examples, practice, assessments and the leisure-centre transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for simultaneous equations.",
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