import type { AuthoredLesson } from "../../lesson-contract";

// Foundation batch 4, concept 3 — taking one amount from another.
//
// WHY THIS CONCEPT NEXT. Subtraction is the first place a learner meets an
// exchange in the other direction: a column that cannot be reduced borrows a ten
// from its neighbour. Taught as "borrow" with no account of what is borrowed, it
// produces the classic error of taking the smaller digit from the larger in each
// column, which is a rule about digits rather than a calculation about amounts.
export const MATHS_SUBTRACTION: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "subtraction",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: subtraction and written methods",
    level: "Key Stage 2 to Key Stage 3",
    note: "Objective phrased against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Subtract one whole number from another with a written method, exchanging a ten when a column cannot be reduced.",
      evidence:
        "The learner works out 63 minus 28 as 35 and shows the exchanged ten in the ones column, rather than reversing the digits to avoid the exchange.",
    },
    {
      statement: "Say what subtraction answers, and choose between taking away and finding the difference.",
      evidence:
        "The learner answers a 'how many left' question and a 'how far apart' question with the same calculation, and says which reading the question asked for.",
    },
    {
      statement: "Check a subtraction by adding the answer back, and by estimating first.",
      evidence:
        "The learner checks 300 minus 47 as 253 by adding 253 and 47, and rejects an answer larger than the starting amount.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "addition"],
    check: [
      {
        id: "d1",
        question: "In 63, what is the 6 worth and what is the 3 worth?",
        answer: "The 6 is worth sixty and the 3 is worth three, because of their columns.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "If you take one ten apart into ones, how many ones have you made?",
        answer: "Ten ones, because one ten is ten ones written in one symbol.",
        targets: ["place-value"],
      },
      {
        id: "d3",
        question: "What is 35 plus 28?",
        answer:
          "63. The check at the end of a subtraction adds the answer back, so this fact must be available. If it is not, add the tens and ones separately with counters or a written sum, then return to the subtraction.",
        targets: ["addition"],
      },
    ],
  },

  introduction: {
    hook:
      "A jar holds 63 marbles: 40 red and 23 blue. How many are not blue? Take 23 from 63 and 40 are left. How many more red than blue? Compare 40 with 23 and the gap is 17. Both answers use subtraction. The pairs of amounts differ, so name them first.",
    why:
      "Subtraction reverses addition, so adding the answer back checks it. The written method is the addition method with one new move. When a column cannot lose its digit, one ten is swapped for ten ones. Nothing is created or lost, and the amount stays the same. The check needs addition, so the third opening question tests that skill.",
  },

  explanation: [
    {
      heading: "Two questions, one calculation",
      paragraphs: [
        "Take 23 blue marbles from 63 and 40 are left. That is 63 − 23 = 40. Now ask how many more red than blue. Compare the two groups: 40 − 23 = 17. The two questions use different pairs of amounts.",
        "Both readings are subtraction. One finds what is left and the other finds a gap. A how-many-left question starts from the whole and removes a part. A how-many-more question starts from the larger part. Read the question first, then choose the numbers.",
      ],
    },
    {
      heading: "Exchanging is the reverse of carrying",
      paragraphs: [
        "In 63 − 28 the ones column holds 3 and must lose 8. Do not swap the digits over. Take one ten from the 6 and make ten ones. The tens column drops to 5 and the ones column becomes 13. Then 13 − 8 = 5 and 5 − 2 = 3, so the answer is 35.",
        "The swap is fair, because a ten and ten ones are one amount. Only the form changes, never the total. The small figure above the column records the swap. A reader can then see where the extra ten came from.",
        "Sometimes the column you want to borrow from is empty. Then swap from one column further left first. In 300 − 47 there are no tens at all. One hundred becomes ten tens, and one of those becomes ten ones. Do the two swaps in that order and the total stays 300.",
        "Decimals borrow in the same way. A tenth becomes ten hundredths when a column runs short. Write 4.20 for 4.2 first, so both numbers hold two places. Then borrow and subtract as usual.",
      ],
    },
    {
      heading: "The answer is checkable, because the operation has an inverse",
      paragraphs: [
        "Subtraction undoes addition, so adding the answer back must return the start. 253 + 47 = 300, so the working is right. A check that misses the start proves that something went wrong.",
        "Estimate the other way. 300 − 50 = 250, so an answer near 250 has the right size. An answer of 347 is impossible, because taking away cannot make a number larger. Size and direction catch most slips.",
        "The estimate also sets the size. Taking away a larger amount than the start leaves a negative number. That is allowed, and it means the whole was too small for the removal. Read the question before you accept it.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "The written subtraction, with one ten swapped for ten ones.",
      notation: "63 − 28 = 35",
      caption:
        "Thirteen ones take away eight leaves five. Five tens take away two leaves three. The answer is 35. The swap of one ten for ten ones is the only new move.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Base-ten blocks for 63, with one rod broken into ten cubes. Eight cubes can then be removed.",
      notation: "5 tens + 13 ones  −  2 tens + 8 ones  =  3 tens + 5 ones",
      caption:
        "The picture shows the swap. One rod becomes ten cubes. The tens count falls by one and the ones count rises by ten. The total stays 63, and eight cubes can now be taken away.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body: "Two ways to find the same answer on the line.",
      notation: "28 → 35 → 63",
      caption:
        "Count on from 28 to 63 and the gap is 35. Take 28 from 63 and the answer is also 35. Subtraction measures the gap between the two numbers. Both readings agree, so the check is simple.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Work out 300 minus 47.",
      steps: [
        {
          move: "Write the numbers in columns: 3 hundreds, 0 tens, 0 ones, minus 4 tens and 7 ones.",
          why:
            "The columns must be visible first. Only then can you see that this sum needs two swaps.",
        },
        {
          move: "The ones column cannot lose 7 and the tens column is empty. Swap a hundred for ten tens first.",
          why:
            "A swap needs a column with something in it. Fixing the empty tens column first makes the next swap possible.",
        },
        {
          move: "Swap one of those tens for ten ones. Then 10 − 7 = 3.",
          why:
            "The tens column now holds 10. Taking one leaves 9 tens and 10 ones, and the amount is still 300.",
        },
        {
          move: "Subtract the tens: 9 − 4 = 5. The answer is 253.",
          why:
            "Nine tens take away four leaves five. The answer is below 300, which is the direction the estimate gave.",
        },
      ],
      answer: "253",
    },
    {
      id: "w2",
      prompt: "Work out 63 minus 28, then check the answer.",
      steps: [
        {
          move: "Swap one ten for ten ones. The ones column holds 13 and the tens column holds 5.",
          why:
            "Three ones cannot lose eight. The swap keeps the total at 63 and gives the ones column enough.",
        },
        {
          move: "Subtract: 13 − 8 = 5, and 5 − 2 = 3.",
          why:
            "Both columns can now be reduced directly, so no further swap is needed.",
        },
        {
          move: "Check by adding: 35 + 28 = 63, the number you started with.",
          why:
            "The check returns the start, as the inverse promises. A wrong answer usually fails this step.",
        },
      ],
      answer: "35",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "In each column, take the smaller digit from the larger one.",
      whyItFails:
        "That rule gives the same answer either way round. Then 63 − 28 and 28 − 63 would match. Subtraction is not commutative: the order names what is removed. Reversing it changes the answer and its meaning.",
      correction:
        "When a column cannot be reduced, swap one from the column on the left. Do not swap the digits. 13 − 8 = 5, and five tens remain.",
      contrast: {
        wrong: "63 − 28 = 45, by taking 3 from 8 in the ones column",
        right: "63 − 28 = 35, by exchanging a ten for ten ones",
      },
    },
    {
      id: "m2",
      belief: "Counting on can make the answer bigger than the start.",
      whyItFails:
        "Counting on finds the gap. It does not add a second amount. A gap cannot be larger than the bigger number. So an answer above the start is impossible, not a near miss.",
      correction:
        "Estimate first. 300 take away about 50 is about 250. The answer must sit below 300. An answer above the start means the columns were added.",
      contrast: {
        wrong: "300 − 47 = 347, because 300 and 47 were combined",
        right: "300 − 47 = 253, which is below 300 as taking away must be",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Work out 52 minus 37.",
      hint: "The ones column cannot lose 7. Decide what to swap before you subtract.",
      answer: "15, because one ten is exchanged to make twelve ones",
      feedback: {
        correct: "You swapped first, so both columns could be subtracted.",
        incorrect: "12 − 7 = 5 and 4 − 3 = 1. The answer is 15, so check where the swap went.",
      },
    },
    {
      id: "p2",
      prompt: "A shop has 250 boxes and sells 76. Roughly how many are left, and is 326 a possible answer?",
      hint: "Round both numbers first. Then say which way the answer must move.",
      answer: "About 170, so 326 is impossible: selling boxes cannot leave more than you had",
      feedback: {
        correct: "The estimate ruled out an answer that subtraction cannot produce.",
        incorrect: "250 take away about 80 leaves about 170. It cannot be 326, because selling cannot leave more than you had.",
      },
    },
    {
      id: "p3",
      prompt: "Check whether 81 minus 46 equals 35 by adding back.",
      hint: "Add the answer to the number being subtracted.",
      answer: "Yes: 35 plus 46 is 81, so the subtraction is correct",
      feedback: {
        correct: "Adding back returned the start, which is what the check is for.",
        incorrect: "35 + 46 = 81, so the subtraction is right. Check your tens column again.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Work out 400 minus 86.",
      modelAnswer: "314",
      marking: [
        "Exchanges a hundred for ten tens, then one ten for ten ones, before reducing the ones column.",
        "Gives an answer below four hundred, as taking away must.",
      ],
      check: { accepted: ["314"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner works out 63 minus 28 and writes 45, explaining that they took 3 from 8 in the ones column. Explain what went wrong and the correct answer. Refer to the amounts, not to a rule.",
      modelAnswer:
        "Taking 3 from 8 has reversed the subtraction in that column, which makes the answer the same whichever number is on top, so it cannot be right. Three ones cannot lose eight, so one of the six tens is exchanged for ten ones: the tens column falls to five and the ones column becomes thirteen. Thirteen minus eight is five, five tens minus two tens is three tens, and the answer is 35. Adding 35 and 28 returns 63, which checks it.",
      marking: [
        "Identifies that reversing the digits in a column changes which amount is being subtracted.",
        "Describes the exchange of one ten for ten ones, with the tens count falling by one.",
        "Gives 35 and supports it with an addition check.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "A jar has 74 red counters and 58 blue counters. (a) Write the subtraction that answers 'how many more red than blue?' (b) Solve it.",
      modelAnswer:
        "(a) 74 minus 58. The comparison starts from the red group, not from the whole. (b) 16 more red counters. Exchange one ten for ten ones: 14 minus 8 is 6, and 6 tens minus 5 tens is 1 ten, giving 16.",
      marking: [
        "Chooses 74 minus 58, not 74 minus 16 or 132 minus 74.",
        "Explains that the comparison uses the two groups, not the whole and one group.",
        "Gives 16 and checks it by adding 16 and 58 to get 74.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "A learner says 402 minus 158 is 444. Explain why the answer is impossible, then give the correct answer.",
      modelAnswer:
        "Taking 158 away from 402 must leave less than 402, because an amount is being removed. 444 is larger than the starting number, so it cannot be a subtraction result here. The correct answer is 244: exchange a hundred for ten tens and one ten for ten ones, then subtract.",
      marking: [
        "States that subtraction must reduce the starting amount when a positive amount is removed.",
        "Rejects 444 because it is larger than 402.",
        "Gives 244 and supports it by adding 244 and 158 to get 402.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Two towns are 147 km apart. A driver has covered 89 km. Work out the remaining distance. Explain why counting on from 89 matches 147 minus 89.",
      whyItTransfers:
        "The question is phrased as remaining distance rather than as a subtraction, and it asks the learner to justify the method rather than only produce the number. Choosing the reading of the operation is the transferable act.",
      answer:
        "58 km remain. Counting on from 89 to 147 passes through 100 and then 47 more, so the gap is 58; taking 89 from 147 removes the same distance, so both methods measure the same gap.",
      marking: [
        "Gives 58 km.",
        "Explains that both methods measure the gap between the two amounts.",
        "Shows the counting-on steps or the written subtraction consistently.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Work out 74 minus 38.",
      answer: "36, because exchanging a ten makes fourteen ones and fourteen minus eight is six.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What must be added to 47 to make 100?",
      answer: "53, because 47 plus 53 is 100.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Work out 500 minus 268, and describe the exchanges you needed.",
      answer:
        "232. Exchange one hundred for ten tens, then one ten for ten ones, so the ones column can subtract eight; the answer checks because 232 plus 268 is 500.",
      when: "month-later",
    },
  ],

  summary: [
    "Subtraction finds what is left or how far apart two amounts are; both readings use the same calculation.",
    "When a column cannot be reduced, exchange one from the next column left for ten of the current column.",
    "Subtraction is not commutative: the order names which amount is removed.",
    "Add the answer back to check, and estimate first to reject impossible sizes.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "The exchanged column is announced with both its before and after values, so the change of form is heard rather than inferred from a floating figure.",
    },
    {
      need: "dyslexia",
      alternative:
        "Columns are ruled and labelled, and the exchange is shown as a struck-through ten with ten ones written in the column beside it.",
    },
    {
      need: "colour-vision",
      alternative:
        "Exchanged amounts are marked by shape and label, never by a change of colour alone.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Written for OpenMind.",
      reproduction: "none",
      note: "All explanations, examples, practice and assessments in this lesson are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Scope cited against the published GCSE mathematics subject content for number.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-04",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
