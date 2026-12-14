import type { AuthoredLesson } from "../../lesson-contract";

// Foundation batch 4, concept 6 — sharing into equal groups.
//
// WHY THIS CONCEPT LAST. Division is the inverse of multiplication, so it can
// only be taught once multiplication's equal-group structure is secure. It is
// also the operation whose result most often surprises: a quotient can be larger
// than the number you started with, a remainder is not a decimal, and the two
// readings of the operation (sharing and grouping) answer different questions
// with the same calculation.
export const MATHS_DIVISION: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "division",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: division, remainders and written methods",
    level: "Key Stage 2 to Key Stage 3",
    note: "Objective phrased against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Divide a whole number by a one-digit number with a written method, carrying the remainder between columns.",
      evidence:
        "The learner works out 156 divided by 4 as 39 and carries the remainder from the hundreds into the tens rather than dropping it.",
    },
    {
      statement: "Distinguish sharing from grouping, and say which reading a word problem is asking for.",
      evidence:
        "The learner answers 'how many groups of 4 fit in 156' and 'how big is each share when 156 is split into 4 parts' with the same division, and explains why the reading changes the meaning of the remainder.",
    },
    {
      statement: "Say when a quotient is larger than the number being divided, and check a division by multiplying.",
      evidence:
        "The learner says that dividing by one half doubles the number, so 47 divided by 0.5 is 94, and checks a division by multiplying the answer by the divisor.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "multiplication", "subtraction"],
    check: [
      {
        id: "d1",
        question: "In 156, what is the 5 worth?",
        answer: "Fifty, because it sits in the tens column.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "What does it mean to exchange one ten for ten ones?",
        answer: "The amount stays the same while its form changes, so the ten becomes ten ones.",
        targets: ["place-value"],
      },
      {
        id: "d3",
        question: "What is 4 multiplied by 39?",
        answer:
          "156. The division check multiplies the quotient by the divisor, so this product is assumed. If it is not secure, split 39 into 30 and 9: four thirties are 120 and four nines are 36, giving 156.",
        targets: ["multiplication"],
      },
      {
        id: "d4",
        question: "What is 15 minus 12?",
        answer:
          "3. The written method subtracts the shared part from each column to find the remainder. If this is not secure, take twelve counters from fifteen and count what is left before returning.",
        targets: ["subtraction"],
      },
    ],
  },

  introduction: {
    hook:
      "A coach has 156 players and four minibuses of the same size. Two questions sound different. Both use the same sum. How many players fit in each bus? How many buses of four players each can be filled? The answer is 39 either way. What the answer describes is not the same.",
    why:
      "Division undoes multiplication. Multiply the answer by the divisor and you get back the start. The written method works from the left, because place value does. The hundreds are shared first. What is left becomes tens. A remainder is not a mistake and not a decimal. It is the amount that will not make one more whole group. This lesson assumes multiplication facts and simple subtraction for the check. The last two opening questions test them.",
  },

  explanation: [
    {
      heading: "Two readings, one calculation",
      paragraphs: [
        "Sharing splits an amount into a known number of equal parts. It asks how big each part is. 156 players in four buses gives 39 per bus. Grouping takes a known group size. It asks how many groups fit. 156 players in groups of four fills 39 buses. Both are division. The number sentence is the same. The question is different, and so is the meaning of a remainder.",
        "The difference matters when the answer is not exact. Thirteen sweets shared between four children gives three each. One sweet is left. That sweet cannot be split without cutting it. Thirteen sweets in bags of four fills three bags. One sweet is left. The arithmetic is the same. Whether the remainder is a usable amount or an unfilled bag depends on the reading.",
      ],
    },
    {
      heading: "The written method shares by column and carries what is left",
      paragraphs: [
        "156 divided by 4 starts at the hundreds. One hundred will not make four whole hundreds. So it becomes ten tens, and that gives fifteen tens. Fifteen tens shared into four gives three tens each. Three tens are left. They become thirty ones, which join the six. Thirty-six ones shared into four is nine. Each share is thirty-nine.",
        "Each step keeps the amount the same and changes its form. The exchanges in addition and subtraction did the same. The remainder from one column is not thrown away. It becomes ten of the next column down, as place value says. Dropping it is the most common error in this method.",
      ],
    },
    {
      heading: "Division does not always make smaller",
      paragraphs: [
        "Dividing by a number above one gives a smaller answer. The amount is cut into more than one part. Dividing by a number below one does the opposite. How many halves fit in forty-seven? Ninety-four, because every whole holds two halves. The answer is larger than the start, and it is not an error.",
        "Division and multiplication are inverses. So every division has a check. Multiply the answer by the divisor, then add any remainder. If the result is not the start, the working is wrong. The check works on decimals too, so use it even when the sums look easy.",
        "Money shows the same carry into decimals. Three pounds shared between four people is not three pounds each. The pounds become hundredths, and the answer is seventy-five pence each. The written method does not stop at the decimal point.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "Sharing by column. The remainder moves from the hundreds into the tens.",
      notation: "156 ÷ 4 = 39",
      caption:
        "One hundred becomes ten tens, which gives fifteen tens. Sharing fifteen tens leaves three tens. They become thirty ones and join the six, giving thirty-six ones to share into four.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "A rectangle of 156 squares, cut into four equal columns. Each column holds thirty-nine squares.",
      notation: "4 × 39 = 156",
      caption:
        "The picture shows the inverse link. Four columns of thirty-nine make the 156 the division started from. Division and multiplication describe the same rectangle from two directions.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body: "Four equal jumps of thirty-nine, from zero to one hundred and fifty-six.",
      notation: "0 → 39 → 78 → 117 → 156",
      caption:
        "Each jump is one group of thirty-nine. Four equal jumps reach 156. The number of jumps is the quotient. The size of each jump pairs with the divisor, as in the check 4 × 39 = 156.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Work out 156 divided by 4.",
      steps: [
        {
          move: "Start at the hundreds. One hundred will not make four whole hundreds. Change it into ten tens.",
          why:
            "Sharing goes one column at a time, from the left. A column that will not share is exchanged, not skipped. Skipping it would quietly lose one hundred.",
        },
        {
          move: "Share fifteen tens into four. Each share gets three tens. Three tens are left.",
          why:
            "Three tens times four is twelve tens. Three are left over. That remainder is tens, so convert it before the ones column.",
        },
        {
          move: "Change the three tens into thirty ones. Add the six ones. Share thirty-six into four, which gives nine.",
          why:
            "Thirty-six ones in four equal parts gives nine in each part. Converting the remainder keeps the last digit right, not three short.",
        },
        {
          move: "The answer is 39. Check it by multiplying 39 by 4, which gives 156.",
          why:
            "The check returns the start. That is what the inverse link promises when the working is right.",
        },
      ],
      answer: "39",
    },
    {
      id: "w2",
      prompt: "Work out 47 divided by 0.5, and explain why the answer is larger than 47.",
      steps: [
        {
          move: "Read the division as grouping. How many halves fit inside 47?",
          why:
            "The grouping reading shows the size of the answer before any sum. Dividing by a half is not cutting 47 in half.",
        },
        {
          move: "Each whole holds two halves. So 47 wholes hold 47 lots of two halves.",
          why:
            "The link between a whole and its halves is exact. No borrowing is needed. Multiplying by two is the same sum written another way.",
        },
        {
          move: "The answer is 94. Check it by multiplying 94 by 0.5, which gives 47.",
          why:
            "The check returns the start. It also confirms the direction: a divisor below one gives a larger answer.",
        },
      ],
      answer: "94",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Division always makes a number smaller. So an answer larger than the start must be wrong.",
      whyItFails:
        "Division asks how many of the divisor fit in the amount. When the divisor is below one, more than one fits in every whole. So the answer is larger than the amount. 47 divided by 0.5 is 94, because each whole holds two halves. Rejecting that answer throws away a correct result.",
      correction:
        "Compare the divisor with one before you predict. Above one, the answer is smaller. Below one, it is larger. Equal to one, it does not change. The prediction then checks the sum instead of fighting it.",
      contrast: {
        wrong: "47 ÷ 0.5 must be less than 47, so the answer is 23.5",
        right: "47 ÷ 0.5 = 94, because every whole contains two halves",
      },
    },
    {
      id: "m2",
      belief: "A remainder can be dropped. Or it can go after a point, so 13 divided by 4 is 3.1.",
      whyItFails:
        "The remainder counts ones, not tenths. One left over from thirteen shared into four parts is a quarter. It is one quarter of the next whole. So the exact answer is 3.25, not 3.1. Dropping it loses a quarter of the amount.",
      correction:
        "Change the remainder into the next column down. One whole becomes ten tenths. Shared into four, that gives two tenths and two tenths left. Carry on, and the answer is 3.25.",
      contrast: {
        wrong: "13 ÷ 4 = 3.1, writing the remainder of 1 as a tenth",
        right: "13 ÷ 4 = 3 remainder 1 = 3.25, because the remainder is a whole one",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Work out 96 divided by 8.",
      hint: "Start at the tens. Can 9 tens be shared into 8 equal parts?",
      answer: "12, because 8 tens give 1 ten each with 1 ten left, which becomes 16 ones",
      feedback: {
        correct: "The remainder from the tens column was changed, not dropped.",
        incorrect: "Nine tens shared into eight gives one ten each. One ten is left, which is sixteen ones.",
      },
    },
    {
      id: "p2",
      prompt: "Thirteen sweets are shared between four children. How many each, and what happens to the leftover?",
      hint: "Decide whether the question is sharing or grouping. Then deal with the remainder.",
      answer: "Three each with one left over; the leftover cannot be shared without cutting it",
      feedback: {
        correct: "The remainder was read, not just worked out.",
        incorrect: "Four threes make twelve. One sweet is left, and the question is what it means here.",
      },
    },
    {
      id: "p3",
      prompt: "Without calculating, is 250 divided by 5 larger or smaller than 250?",
      hint: "Compare the divisor with one before you predict.",
      answer: "Smaller, because the divisor is greater than one and the amount is cut into five parts",
      feedback: {
        correct: "The prediction gives a size to check the answer against.",
        incorrect: "Dividing by five cuts 250 into five parts. The answer must be smaller.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Work out 252 divided by 7.",
      modelAnswer: "36",
      marking: [
        "Exchanges the two hundreds for twenty tens, making twenty-five tens to share.",
        "Converts the remainder from the tens column into ones rather than dropping it.",
      ],
      check: { accepted: ["36"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner says 36 divided by 0.5 must be smaller than 36, because division makes numbers smaller, and writes 18. Explain what is wrong and give the correct answer.",
      modelAnswer:
        "Division asks how many of the divisor fit into the amount, so the quotient is smaller only when the divisor is greater than one. A half fits into every whole twice, so 36 wholes contain 72 halves and the answer is 72. The learner has halved 36 instead of counting halves, and multiplying 72 by 0.5 returns 36, which checks the correct answer.",
      marking: [
        "States that division by a number below one gives a larger quotient.",
        "Explains the grouping reading: two halves fit in each whole.",
        "Gives 72 and checks it by multiplying by 0.5.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "A class has 96 pencils. One pupil says 'share them into 8 equal pots' and another says 'make packs of 8'. Both get 12. Explain what each question means. Say how a remainder is read in each case.",
      modelAnswer:
        "Sharing into 8 pots asks how many pencils go in each pot: 12 per pot. Making packs of 8 asks how many packs can be filled: 12 packs. If there were 100 pencils, sharing into 8 pots would give 12 each with 4 left to distribute, while packs of 8 would give 12 full packs with 4 pencils not enough for another pack. The calculation is the same; the meaning of the remainder is not.",
      marking: [
        "Distinguishes sharing (known number of parts) from grouping (known part size).",
        "Gives 12 in both readings.",
        "Interprets a remainder differently: a leftover amount versus an unfilled group.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Work out 263 divided by 6, giving the quotient and remainder.",
      modelAnswer: "43 remainder 5",
      marking: [
        "Shares the tens and converts the remainder into ones.",
        "Gives 43 with 5 left, and checks 43 × 6 + 5 = 263.",
      ],
      check: { accepted: ["43 remainder 5", "43 r 5", "43r5"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A school has 1,250 sheets of paper and photocopiers that use 25 sheets per booklet. Staff also want to split the paper equally between five year groups. Which question can the paper not answer twice, and what does the remainder mean in each case?",
      whyItTransfers:
        "The learner has to choose between the two readings of division for the same quantity, and to interpret a remainder differently in each. That decision is the concept, and it is not visible in a bare calculation.",
      answer:
        "The paper divides exactly both ways: 1,250 divided by 25 is 50 booklets, and 1,250 divided by 5 is 250 sheets per year group. If the numbers did not divide exactly, a leftover sheet would be an unusable part of a booklet in the first reading and a sheet that could still be given out in the second.",
      marking: [
        "Gives both quotients, 50 and 250.",
        "Names the reading used in each case, grouping and sharing.",
        "Explains what a remainder would mean in each reading.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Work out 84 divided by 7.",
      answer: "12, because seven twelves are eighty-four.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is 13 divided by 4, as a decimal?",
      answer: "3.25, because the remainder of one is a quarter of the next whole.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "257 books are packed into boxes of 6. Work out the number of full boxes and explain what the remainder means here.",
      answer:
        "42 full boxes with 5 books left over: 42 times 6 is 252. The remainder cannot make another full box, but it is still five real books that need somewhere to go.",
      when: "month-later",
    },
  ],

  summary: [
    "Division undoes multiplication, so every division can be checked by multiplying.",
    "Sharing and grouping are two readings of the same calculation, and they interpret a remainder differently.",
    "The written method shares from the left and converts each remainder into ten of the next column.",
    "Dividing by a number below one gives a quotient larger than the amount you started with.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Each column's share and remainder are announced together, so the carried amount is heard as part of the next column rather than as a lost digit.",
    },
    {
      need: "dyslexia",
      alternative:
        "The written method is laid out in labelled columns with the converted remainder written in the next column, matching the area model beside it.",
    },
    {
      need: "motor",
      alternative:
        "The division can be answered by entering each column's quotient and remainder separately, so a single long division layout is not required.",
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
