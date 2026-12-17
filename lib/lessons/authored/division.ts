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
        "Sharing means splitting an amount into a set number of equal parts. You know how many parts there are and you want the size of each. Grouping works the other way round. You know the size of each group and you want the number of groups. Both are division and both use the same calculation. Both readings are taught side by side for this reason. With 156 players and 4 minibuses, sharing answers 39 players per minibus. Grouping asks a different question: how many groups of 4 players would those players make? The sum is 156 ÷ 4 either way. What the answer describes is not the same.",
        "A remainder makes the difference clearer. Suppose 13 sweets go to 4 children. Each child gets 3 sweets and 1 sweet is left. Sharing leaves a sweet that cannot be split fairly without cutting it. Now pack the same sweets into bags of 4. You fill 3 bags and 1 sweet remains. Here the leftover is a bag that is not full yet. Only the reading tells you what the leftover means. The arithmetic never changes between these two cases. The question decides whether the leftover is a usable amount or an unfinished group.",
      ],
    },
    {
      heading: "The written method shares by column and carries what is left",
      paragraphs: [
        "Work through 156 ÷ 4 with a written method. Begin at the hundreds column. One hundred cannot make four whole hundreds, so change it into ten tens. Now you have fifteen tens to share. Fifteen tens shared between four gives three tens each. Three tens remain, so carry them into the ones column as thirty ones. A dropped ten would make the answer far too small. Add the six ones already there, and you have thirty-six ones. Thirty-six ones shared between four gives nine ones each. Every share is thirty-nine.",
        "Each step keeps the value the same while changing its form. Addition and subtraction use the very same exchange. A remainder from one column is never thrown away. It becomes ten of the next column down, as place value says. Dropping that digit is the commonest slip in this method. The written method assumes each digit stays in its own place-value column. It also assumes the remainder is counted again in the column below. Check the answer by multiplying it by the divisor. If the product returns your starting number, the working is right.",
      ],
    },
    {
      heading: "Division does not always make smaller",
      paragraphs: [
        "Dividing by a number greater than one shrinks the amount. Dividing by a number below one makes it larger. Ask how many halves fit into 47. Every whole holds two halves, so 47 wholes hold 94 halves. The quotient 94 is bigger than the 47 you began with, and that is correct. Subtracting a positive number, by contrast, always reduces a positive number. Division depends on the size of the divisor. Compare the divisor with one before you decide what size to expect. That habit turns a guess into a prediction you can test.",
        "Money shows how the carry continues into decimals. Share three pounds between four people. Each person gets seventy-five pence, not three pounds. The pounds become hundredths, and the written method carries on past the decimal point. Remember that dividing by 0.5 is not the same as halving. Halving 47 gives 23.5, while 47 ÷ 0.5 gives 94. A quotient with a remainder is not a decimal yet. To check any division, multiply the quotient by the divisor. Add a remainder if there is one. The result should restore the number you started with.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "The calculation shows 156 shared into four equal groups, giving 39 in each group with no remainder; the column method moves the remainder from hundreds to tens.",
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
      body: "The number line shows four equal jumps of 39 from 0 to 156; the divisor is 4 and each jump is 39, so the quotient is 39.",
      notation: "0 → 39 → 78 → 117 → 156",
      caption:
        "Each jump is one group of thirty-nine, and four equal jumps reach 156. The number of jumps is the divisor 4, and the size of each jump is the quotient 39. The check 4 × 39 = 156 uses them both.",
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
