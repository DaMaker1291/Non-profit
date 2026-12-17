import type { AuthoredLesson } from "../../lesson-contract";

// Foundation batch 4, concept 5 — equal groups combined.
//
// WHY THIS CONCEPT. Multiplication is where learners first meet a structure
// rather than a count: four groups of three is not four plus three. Taught as
// repeated addition alone, it survives small numbers and collapses at the
// two-digit method, where the second partial product is written a column left
// and the missing zero becomes the most common error in the whole of arithmetic.
export const MATHS_MULTIPLICATION: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "multiplication",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: multiplication and written methods",
    level: "Key Stage 2 to Key Stage 3",
    note: "Objective phrased against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Multiply a two-digit number by a one-digit number. Split it by place value.",
      evidence:
        "The learner works out 23 multiplied by 4 as 92 by doing 20 fours and 3 fours separately, rather than counting on four twenty-three times.",
    },
    {
      statement: "Multiply two two-digit numbers. Start the second partial product one column left.",
      evidence:
        "The learner works out 23 multiplied by 14 as 322 and explains why the second partial product is 230 rather than 23.",
    },
    {
      statement: "Say when multiplication makes a number smaller. Predict the size of a product before you work it out.",
      evidence:
        "The learner says that multiplying by a number below one takes a part of the amount, so 0.5 multiplied by 0.5 is 0.25 rather than 2.5.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "addition"],
    check: [
      {
        id: "d1",
        question: "In 23, what is the 2 worth?",
        answer: "Twenty, because it sits in the tens column.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "If you move a digit one column to the left, what happens to its value?",
        answer: "It becomes ten times larger, which is why a partial product shifts a column.",
        targets: ["place-value"],
      },
      {
        id: "d3",
        question: "What is 7 multiplied by 8, and what is 230 plus 92?",
        answer:
          "56 and 322. The method assumes the times tables and column addition, rather than teaching them again. If 7 eights is not secure, build it as five eights plus two eights. If 230 plus 92 is not secure, add the tens and ones by column first; both routes return to the same product.",
        targets: [],
      },
      {
        id: "d4",
        question: "What is 20 plus 3?",
        answer:
          "23. The split of 23 into 20 and 3 is the move the method uses. If it is not obvious, show it with two tens and three ones, then rejoin them.",
        targets: ["addition"],
      },
    ],
  },

  introduction: {
    hook:
      "A hall has fourteen rows of twenty-three chairs. Nobody counts every chair. The seats make a rectangle. You can cut the rectangle into pieces that are easy to count. Ten rows of twenty-three, and four rows of twenty-three.",
    why:
      "Multiplication joins equal groups. The written methods cut a rectangle into pieces you already know. That is why place value matters here. You can split the answer into a tens part and a ones part. Then you add the parts back. This also explains why multiplying can make a number smaller. The lesson needs two earlier skills: the times tables, and adding in columns. The third opening question tests them. If either is missing, it names a way back.",
  },

  explanation: [
    {
      heading: "Multiplication joins equal groups",
      paragraphs: [
        "Multiplication is a fast way to combine equal groups. Four groups of three make twelve. Each group holds exactly the same count. Repeated addition gives the same total here. Three plus three plus three plus three is twelve. Seven would answer four plus three instead. That is a different question. An array is another picture of the same thing. Picture four rows with three counters in each row. The product is the total count of counters. Here the product is twelve.",
        "The times tables store these facts. Knowing that six sevens are forty-two saves time later. You can factorise, estimate and spot patterns quickly. You do not rebuild every product from scratch. A remembered fact frees your attention for the written method. The factors are the numbers you multiply together. In four times three, the factors are four and three. Swapping their order leaves the answer unchanged. That is called the commutative law.",
      ],
    },
    {
      heading: "Split by place value",
      paragraphs: [
        "Twenty-three times four looks hard at first. Twenty-three is not a fact the tables hold. So partition it into twenty and three. To partition means splitting by place value. Four groups of twenty make eighty. Four groups of three make twelve. Eighty plus twelve makes ninety-two. The split is fair because the parts rejoin to twenty-three. Each part receives the same multiplier, four. The distributive law justifies this move.",
        "The grid method draws the same split as a rectangle. Imagine a rectangle twenty-three long and four wide, cut in two. One block is twenty by four, which holds eighty. The other is three by four, which holds twelve. Adding the two blocks gives ninety-two. Short multiplication writes the same working in columns. When four threes make twelve, the twelve overflows the ones column. Ten ones become one ten, so a one is carried. Then that ten is added to the tens column. Carrying works because ten ones equal one ten. It is an exchange, not a magic rule. The grid method assumes each digit keeps its place value. That assumption treats twenty as two tens, not as a two.",
      ],
    },
    {
      heading: "The second partial product moves one column left",
      paragraphs: [
        "Now multiply twenty-three by fourteen. Imagine fourteen rows of twenty-three chairs. Cut the fourteen rows into ten rows and four rows. Ten rows of twenty-three make two hundred and thirty. Four rows make ninety-two, as before. Add the parts: two hundred and thirty plus ninety-two is three hundred and twenty-two. These two pieces are the partial products. The 1 in fourteen is worth ten, not one. That is why the second partial product shifts one column left. Writing twenty-three without the shift is the classic slip. It treats a ten as a one.",
        "A full grid for twenty-three by fourteen shows four blocks. They are ten by twenty, ten by three, four by twenty and four by three. Their values are two hundred, thirty, eighty and twelve. The total is three hundred and twenty-two again. The order of the factors does not change the product. Eight times five equals five times eight, both forty. The area model assumes the sides keep a constant length. It also assumes the blocks fit without gaps or overlaps.",
      ],
    },
    {
      heading: "Predict the size before you work",
      paragraphs: [
        "Multiplication does not always make a number bigger. Multiplying by a number below one takes a fraction of the amount. Half of a half is a quarter, so 0.5 times 0.5 is 0.25. That is four times smaller than 0.5 times 2. The written method still applies. Multiply the digits as whole numbers, then place the decimal point. Count the decimal places in both factors to place it. Five tenths times five tenths has two decimal places in its answer. A quick estimate catches a misplaced point. Forty times thirty is twelve hundred, so a four-figure answer fits. The same principle holds for decimal long multiplication.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "The calculation shows 23 × 4 split by place value: 20 × 4 = 80, 3 × 4 = 12, and adding gives 92.",
      notation: "23 × 4 = (20 × 4) + (3 × 4) = 80 + 12 = 92",
      caption:
        "The rectangle splits into twenty fours and three fours. The twelve from the ones makes one ten. That ten goes into the tens column.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "The area model shows 14 × 23 split into tens and ones, making four blocks: 200, 30, 80 and 12.",
      notation: "(10 + 4) × (20 + 3) = 200 + 30 + 80 + 12",
      caption:
        "Four blocks, four partial products. The 200 block is the one the shifted row stands for.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body:
        "The number line shows four jumps of 20 and four jumps of 3; 80 + 12 gives 92.",
      notation: "4 × 20 = 80; 4 × 3 = 12; 80 + 12 = 92",
      caption:
        "The jumps are not four jumps of 23 drawn to scale. They are the same four groups, split by place value. Four twenties reach eighty. Four threes add twelve. The parts rejoin at ninety-two.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Work out 23 multiplied by 4.",
      steps: [
        {
          move: "Split 23 into 20 and 3 before you multiply.",
          why:
            "Twenty-three is not a fact you know by heart. Twenty and three are. The split turns one hard product into two easy ones.",
        },
        {
          move: "Multiply each part by 4. Twenty fours make 80. Three fours make 12.",
          why:
            "Both parts get the same 4. Together they are the whole number. Multiplying one part only would answer a different question.",
        },
        {
          move: "Add the parts: 92. Carry the ten from the 12 into the tens column.",
          why:
            "Eighty and twelve make ninety-two. The ten inside the twelve is why the method records a carry. It does not write twelve in the ones column.",
        },
      ],
      answer: "92",
    },
    {
      id: "w2",
      prompt: "Work out 23 multiplied by 14.",
      steps: [
        {
          move: "Split 14 into 10 and 4. Multiply 23 by each part.",
          why:
            "Fourteen rows of twenty-three is ten rows plus four rows. The split keeps each product small enough to be sure of.",
        },
        {
          move: "Four rows give 92. Ten rows give 230. Multiplying by ten moves every digit one column left.",
          why:
            "The 1 in 14 is in the tens column. It multiplies by ten, not by one. That shift is why the second row starts one column left.",
        },
        {
          move: "Add both partial products. 230 plus 92 is 322.",
          why:
            "The two parts are the two pieces of one rectangle. Their total is the chair count. Writing 23 instead of 230 loses two hundred.",
        },
      ],
      answer: "322",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "The second line of the written method is the ones product written again.",
      whyItFails:
        "The second row is multiplied by the tens digit. So every digit in it is ten times larger. Twenty-three times the 1 in fourteen is two hundred and thirty. It is not twenty-three. Leaving out the shift loses two hundred. Then 23 times 14 gives 115, about a third of the true answer.",
      correction:
        "Write a zero in the ones column of the second row. Or start it one column left. Say out loud that the row counts tens. The placement is the maths. It is not a layout choice.",
      contrast: {
        wrong: "23 × 14 = 23 + 92 = 115",
        right: "23 × 14 = 230 + 92 = 322",
      },
    },
    {
      id: "m2",
      belief: "Multiplying always makes a number bigger. So a product must be bigger than both factors.",
      whyItFails:
        "Multiplication grows an amount only when the multiplier is above one. Half of a half is a quarter. So 0.5 times 0.5 is 0.25. That is smaller than either factor. A factor is one of the numbers you multiply. A learner who thinks otherwise accepts a point in the wrong place. 2.5 fits the expectation. 0.25 does not.",
      correction:
        "Predict the size before you compute. Two tenths of three tenths must be less than three tenths. If the digits give a bigger answer, the point is in the wrong place. The prediction catches it.",
      contrast: {
        wrong: "0.5 × 0.5 = 2.5, because multiplying makes numbers bigger",
        right: "0.5 × 0.5 = 0.25, because a half of a half is a quarter",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Work out 68 multiplied by 7.",
      hint: "Split 68 into 60 and 8, then multiply each part by 7.",
      answer: "476, because 60 sevens are 420 and 8 sevens are 56",
      feedback: {
        correct: "Splitting by place value kept both products inside the tables.",
        incorrect: "Sixty sevens make 420 and eight sevens make 56; adding them gives 476.",
      },
    },
    {
      id: "p2",
      prompt: "Work out 34 × 12. Say why the second row starts one column left.",
      hint: "Twelve is ten and two. Multiply by each and line the results up by place value.",
      answer: "408, because 34 tens are 340 and 34 twos are 68",
      feedback: {
        correct: "You placed the tens product where its value belongs.",
        incorrect: "The 1 in 12 is worth ten, so 34 times it is 340, not 34.",
      },
    },
    {
      id: "p3",
      prompt: "Without calculating, decide whether 0.4 multiplied by 0.6 is more or less than 0.4.",
      hint: "The multiplier is below one, so ask what fraction of 0.4 you are taking.",
      answer: "Less, because six tenths of 0.4 is a part of 0.4",
      feedback: {
        correct: "The prediction is the check that catches a misplaced point.",
        incorrect: "You are taking six tenths of 0.4, which must be smaller than 0.4 itself.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Work out 36 multiplied by 17.",
      modelAnswer: "612",
      marking: [
        "Multiplies by the tens digit as tens, shifting the product one column left: 36 tens are 360, not 36.",
        "Adds both partial products: 360 plus 252 equals 612.",
      ],
      check: { accepted: ["612"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner works out 23 multiplied by 14 as 115, writing 23 and then 92 on the next line and adding. Explain the mistake and give the correct answer.",
      modelAnswer:
        "The second line is the product of 23 with the 1 in 14, and that 1 is worth ten, so the line should be 230 rather than 23. Fourteen rows of twenty-three is ten rows of twenty-three plus four rows, which is 230 plus 92, giving 322. The learner's 115 is the sum of four rows and one row, so it counts five rows instead of fourteen.",
      marking: [
        "Identifies that the 1 in 14 multiplies as ten, not as one.",
        "Shows the second partial product as 230, or explains the column shift.",
        "Gives 322 and connects it to the two parts of the rectangle.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Without calculating the product, decide whether 0.6 multiplied by 0.8 is larger or smaller than 0.6. Explain your decision.",
      modelAnswer:
        "It is smaller. 0.8 is less than one, so multiplying by it takes eight tenths of 0.6 rather than adding to it. A part of a positive amount is smaller than the whole amount, so the product is 0.48, below 0.6.",
      marking: [
        "States that 0.8 is below one, so the operation takes a part of 0.6.",
        "Concludes that the product is smaller than 0.6, not larger.",
        "Gives 0.48 as the consistent value.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Work out 27 multiplied by 43.",
      modelAnswer: "1161",
      marking: [
        "Splits 43 into 40 and 3, keeping the tens value of the 4.",
        "Uses 27 × 40 = 1,080 and 27 × 3 = 81, then adds them to get 1,161.",
      ],
      check: { accepted: ["1161", "1,161"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A tiler is covering a floor twelve tiles wide and thirty-four tiles long, and has 400 tiles in the van. Use a multiplication you can justify. Decide whether the van holds enough. Explain how you know the answer is the right size.",
      whyItTransfers:
        "The numbers require the two-digit method, the question asks for a decision rather than a product, and the learner has to justify the size of the answer in a setting where an error has a cost.",
      answer:
        "The floor needs 408 tiles, because 34 tens are 340 and 34 twos are 68. The van holds 400, so it is eight short; the estimate of about 400 confirms the size.",
      marking: [
        "Multiplies 34 by 12, splitting 12 into ten and two.",
        "Gives 408 and compares it with 400.",
        "States the decision, that the van is short, consistently with the product.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Work out 46 multiplied by 3.",
      answer: "138, because 40 threes are 120 and 6 threes are 18.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Without calculating, is 0.7 multiplied by 0.8 more or less than 0.7?",
      answer: "Less, because eight tenths of 0.7 is a part of it.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "A rectangle is 18 tiles wide and 24 tiles long. Work out its area and explain the two partial products.",
      answer:
        "432 tiles. Split 24 into 20 and 4: 18 times 20 is 360, and 18 times 4 is 72; the two partial products add to 432.",
      when: "month-later",
    },
  ],

  summary: [
    "Multiplication joins equal groups. A rectangle is its natural picture.",
    "Splitting a number by place value turns one hard product into two easy ones.",
    "The tens digit counts tens. So its partial product moves one column left.",
    "Multiplying by a number below one takes a part. So the product is smaller.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Each partial product is announced with the multiplier that produced it, so the column shift is described rather than seen.",
    },
    {
      need: "dyslexia",
      alternative:
        "The area model is labelled with all four partial products, and the written method is shown beside it with matching labels.",
    },
    {
      need: "motor",
      alternative:
        "Partial products can be entered one per line with the column alignment handled by the page, so the method is not lost to spacing errors.",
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
