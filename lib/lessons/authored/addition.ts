import type { AuthoredLesson } from "../../lesson-contract";

// Foundation batch 4, concept 2 — combining quantities.
//
// WHY THIS CONCEPT. Addition is the first operation the genome places on top of
// place value, and the first place a learner's column reading is tested: the
// method only works because ones meet ones and tens meet tens. It is also where
// carrying is usually taught as a trick ("put the one on top") rather than as
// the exchange it is, which is why the same learner who can carry cannot say why
// the column total became a ten.
export const MATHS_ADDITION: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "addition",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: addition and written methods",
    level: "Key Stage 2 to Key Stage 3",
    note: "Objective phrased against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Add two whole numbers with a written method that lines up place values, carrying a group of ten into the next column.",
      evidence:
        "The learner works out 47 plus 25 as 72 and shows the ten ones exchanged for one ten, rather than writing a two-digit total inside a single column.",
    },
    {
      statement: "Say why addition gives the same total in either order, and use that to choose an easier order.",
      evidence:
        "The learner reorders 198 plus 203 as 200 plus 201, or adds 2 to one number and takes 2 from the other, and states that the total is unchanged.",
    },
    {
      statement: "Check an addition by estimating first and by adding back.",
      evidence:
        "The learner estimates 47 plus 25 as about 75, rejects an answer of 612 as impossible, and checks a subtraction by adding the parts.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value"],
    check: [
      {
        id: "d1",
        question: "In 47, what is the 4 worth, and what is the 7 worth?",
        answer: "The 4 is worth forty and the 7 is worth seven, because of the columns they sit in.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "How many ones make one ten?",
        answer: "Ten ones make one ten, which is why a column that reaches ten can be exchanged.",
        targets: ["place-value"],
      },
      {
        id: "d3",
        question: "What is 7 plus 5, and what is 8 plus 7?",
        answer:
          "7 plus 5 is 12; 8 plus 7 is 15. These single-digit facts are assumed, not taught here. If either is not secure, build it with counters or a ten-frame: fill ten, then count the remainder. Return to the column sum once the fact can be recalled without counting every counter.",
        targets: [],
      },
    ],
  },

  introduction: {
    hook:
      "A stadium turnstile counts 47 people through one gate and 25 through another. Nobody adds the digits 4, 7, 2 and 5 and gets 18. The queues are counted as amounts: forty-seven and twenty-five. The total is seventy-two.",
    why:
      "Adding combines two amounts of the same kind. The written method keeps the kinds apart. Ones are added to ones, and tens to tens. When a column reaches ten or more, exchange ten of them. They become one of the next column. That exchange is the only new idea here. Two things come from earlier work. You can count a group without losing your place. You know the single-digit facts, such as 7 plus 5. The third opening check probes those facts. If they are not secure, use counters or a ten-frame first. Build the fact, then return to the column method. The column sum is easier once the facts are automatic.",
  },

  explanation: [
    {
      heading: "You can only add things of the same kind",
      paragraphs: [
        "Imagine pooling two piles of coins on a table. One pile holds forty-seven coins, and the other holds twenty-five. The job is to count the whole collection once. Group the coins before you count them. Tens go with tens, and loose ones with loose ones. Written addition does exactly this work. Each column collects like quantities, so the answer describes one real amount.",
        "This is why you stack the numbers vertically before you add. The ones digits must sit directly above each other. Suppose a 7 and a 5 landed in separate columns. The sum would join unlike things. The result would describe an amount that does not exist. Lining up the columns is not tidiness for its own sake. It is the part that makes the method correct.",
        "Reading across the columns left to right assumes every digit keeps its place value throughout. The column heading does not change when a digit moves. Only its position does. So a column of ones never becomes a column of tens by itself. Any change of size has to come from an exchange you carry out on purpose.",
      ],
    },
    {
      heading: "Carrying is an exchange, not a trick",
      paragraphs: [
        "Now work through 47 plus 25. In the ones column, 7 and 5 give 12. Twelve loose ones will not stay in a single column. Ten of them are traded for one ten in the next column. That leaves 2 ones behind in their own place. A small 1 written above the tens column records the trade. It marks a ten that arrived from the right.",
        "Because it is a trade, the amount stays the same. Only the written form changes. Ten ones plus the two left over equals one ten and two ones. A learner who sees that can carry in any column with confidence. They can also say why a column total below ten needs no carry. There is simply nothing to trade yet. The idea works in the hundreds and thousands columns too.",
        "The carry is easy to forget once the tens are added. A learner who writes the small 1 but ignores it loses exactly ten. The method still looks finished, which is why the error hides. Always add the carried ten into the tens column. Then check the answer against a rough estimate. An estimate cannot prove a total, but it can catch a missing ten at once.",
      ],
    },
    {
      heading: "Order does not change the total, and that is useful",
      paragraphs: [
        "Putting the two piles together in the opposite order gives the same collection. So addition is commutative. Forty-seven plus twenty-five and twenty-five plus forty-seven both make seventy-two. Grouping three numbers in a different way also leaves the total alone. That property is called associative. A long list can therefore be added in whatever order feels easiest.",
        "That freedom is a tool, not merely a rule to quote. Two hundred and three plus one hundred and ninety-eight is clumsy in columns. Seen another way, it is two hundred plus two hundred and one. That comes to four hundred and one in one step. Spotting a number close to a round one pays off. Adjust it, then add the round parts.",
        "Estimation works the same freedom in reverse. Round each number, add the rounded pair, then judge your written answer against it. A column total far from the estimate holds a slip. This shortcut assumes the rounded numbers stay close to the originals. When they do, a wrong answer is hard to miss. It is a rough test, not a proof. Work the columns again before you trust the figure.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "The written sum shows forty-seven plus twenty-five. The ones add to twelve, so two ones stay and one ten is carried to the tens column.",
      notation: "47 + 25 = 72",
      caption:
        "Seven ones and five ones make twelve ones. Two ones stay in the ones column. One ten is carried into the tens column. The columns keep the kinds apart, so tens never mix with ones.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Four tens and seven ones plus two tens and five ones make seven tens and two ones. The picture shows ten ones trading for one rod, so the total stays the same.",
      notation: "4 tens + 7 ones  +  2 tens + 5 ones  =  7 tens + 2 ones",
      caption:
        "Ten unit cubes become one rod, so the picture is an exchange. The carried one belongs in the tens column. It is a ten, not a single one, so it joins the other tens.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body: "The number line adds twenty-five in two jumps: first forty-seven plus twenty makes sixty-seven, then plus five makes seventy-two. The jumps show addition as movement along the line.",
      notation: "47 → 67 → 72",
      caption:
        "Forty-seven plus twenty is sixty-seven. Then plus five more is seventy-two. Jumps on the line show addition as movement and as a mental method written down.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Work out 68 plus 27 using a written method.",
      steps: [
        {
          move: "Write the numbers one above the other, with the ones under the ones.",
          why:
            "The method only adds like with like if the columns line up. Aligning by column turns two numbers into two collections of the same kinds.",
        },
        {
          move: "Add the ones: 8 and 7 make 15, so write 5 and carry one ten.",
          why:
            "Fifteen ones is one ten and five ones. Only five can stay in the ones column. The ten is exchanged into the column where tens are counted.",
        },
        {
          move: "Add the tens, including the carried ten: 6 and 2 and 1 make 9.",
          why:
            "The carried ten is a ten, so it belongs with the other tens. Leaving it out is the most common slip. It loses ten from the answer.",
        },
        {
          move: "Read the total as 95, and check it against a rough estimate.",
          why:
            "Seventy plus thirty is about a hundred, so ninety-five is the right size. An estimate cannot prove the answer. It can reject one that is wildly wrong.",
        },
      ],
      answer: "95",
    },
    {
      id: "w2",
      prompt: "Work out 198 plus 203 without a written column method.",
      steps: [
        {
          move: "Notice that both numbers sit close to a round number.",
          why:
            "A number two away from two hundred is easy to adjust in the head. Column work would be slower. Choosing the method is part of doing the sum.",
        },
        {
          move: "Write 198 as 200 minus 2, and 203 as 200 plus 3.",
          why:
            "Both forms describe the same amounts. This way puts the round parts together. Only a small adjustment is left.",
        },
        {
          move: "Add 200 and 200 to get 400, then take 2 and add 3, giving 401.",
          why:
            "The adjustments are opposites, so they partly cancel. Do them after the round parts. The arithmetic stays small enough to trust.",
        },
      ],
      answer: "401",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Add each column and write the whole two-digit total in that column. So 47 plus 25 becomes 612.",
      whyItFails:
        "Writing 12 in the ones column puts a ten where ones are counted. The answer then claims twelve ones and no tens. The total 612 is a different quantity, not just untidy. Each column holds one digit. The rest has to be exchanged.",
      correction:
        "When a column reaches ten or more, keep one digit there. Exchange each ten for one in the next column left. Twelve ones becomes two ones and one ten. The ten is added with the tens.",
      contrast: {
        wrong: "47 + 25 = 612, with 12 written in the ones column",
        right: "47 + 25 = 72, with 12 ones exchanged for one ten and two ones",
      },
    },
    {
      id: "m2",
      belief:
        "The carried ten is separate from the other tens. It can be written beside the answer instead of added.",
      whyItFails:
        "The carry is a ten that has joined the tens column. So it is part of that column's total. Recording it separately loses it from the sum. 68 plus 27 would read as 85 rather than 95. The missing ten is exactly the exchanged group.",
      correction:
        "Add the carried ten in the same step as the other tens. The small figure above the column is a reminder. It is not a place to leave the ten.",
      contrast: {
        wrong: "68 + 27 = 85, with the carried one noted but not added",
        right: "68 + 27 = 95, with 6 and 2 and the carried 1 making 9 tens",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Work out 36 plus 48.",
      hint: "Start with the ones column, then decide whether anything needs exchanging.",
      answer: "84, because 6 and 8 make 14, giving 4 ones and one carried ten",
      feedback: {
        correct: "The exchange was made before the tens were added. That is the order that works.",
        incorrect: "Check the ones: 6 plus 8 is 14. So 4 stays and one ten carries into the tens column.",
      },
    },
    {
      id: "p2",
      prompt: "Estimate 397 plus 205. Say whether 6,020 is plausible.",
      hint: "Round both numbers to the nearest hundred before deciding.",
      answer: "About 600, so 6,020 is ten times too large",
      feedback: {
        correct: "An estimate is enough to reject an answer of the wrong size.",
        incorrect: "Four hundred plus two hundred is six hundred. It is not six thousand.",
      },
    },
    {
      id: "p3",
      prompt: "Work out 199 plus 201 by adjusting a round number.",
      hint: "One number is one below two hundred and the other is one above.",
      answer: "400, because the two adjustments cancel",
      feedback: {
        correct: "The adjustments cancelled, so the round total stayed exact.",
        incorrect: "Try 200 plus 200, then take one and add one. The total is unchanged.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Work out 76 plus 48.",
      modelAnswer: "124",
      marking: [
        "Adds the ones (6 + 8 = 14) and exchanges ten of them for one ten.",
        "Adds the carried ten with the other tens, giving twelve tens and then one hundred and twenty-four.",
      ],
      check: { accepted: ["124"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner works out 47 plus 25 and writes 612 as the answer. Explain what they did and the correct answer. Say why the carry exists.",
      modelAnswer:
        "They added each column and wrote the whole total in the column, so twelve ones were written as 12 in a column that can hold only one digit. Twelve ones is one ten and two ones, so the two stays in the ones column and the ten is exchanged into the tens column, where it is added to 4 and 2 to give 7 tens. The answer is 72, and the carry is the record of that exchange.",
      marking: [
        "Identifies that the ones column total was written as two digits in one column.",
        "Explains the exchange of ten ones for one ten, rather than describing a rule to memorise.",
        "Gives 72 and shows the carried ten added to the tens column.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Work out 198 plus 205 by adjusting a round number. Show the adjustment and say why the total is unchanged.",
      modelAnswer:
        "200 plus 205 is 405. But 198 is 2 less than 200, so the true total is 2 less: 403. The adjustment is legitimate because moving 2 from one number to the other, or subtracting the extra 2 after rounding, does not change the combined amount.",
      marking: [
        "Uses a round number such as 200 rather than a column sum.",
        "Accounts for the adjustment in the correct direction: 405 minus 2, not 405 plus 2.",
        "Gives 403 and explains why the total is unchanged.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "A learner says 397 plus 205 is 5,092. Use an estimate to show why 5,092 is impossible. Then give the correct total.",
      modelAnswer:
        "397 is about 400 and 205 is about 200, so the total is about 600. 5,092 is more than eight times that estimate and cannot come from adding two numbers of these sizes. The correct total is 602.",
      marking: [
        "Estimates both numbers to the nearest hundred.",
        "Compares the estimate of about 600 with 5,092 and rejects the answer as the wrong size.",
        "Gives 602, consistent with the estimate.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A club's three collections hold 198, 205 and 197 badges. Work out the total without writing a column sum. Explain the adjustment you made.",
      whyItTransfers:
        "The numbers are chosen so that three amounts sit either side of a round number, and the learner has to decide on a method before computing. Recognising when not to use the written method is the skill being tested.",
      answer:
        "600 badges. Round both end amounts to 200: 200 + 205 + 200 = 605. But 198 is 2 below 200 and 197 is 3 below 200, so the total is 2 + 3 = 5 too high. Subtract 5: 605 - 5 = 600.",
      marking: [
        "Uses a round number and adjusts, rather than adding digit by digit.",
        "Accounts for every adjustment made, in the right direction.",
        "Gives 600 with the reasoning visible enough to check.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Work out 58 plus 36.",
      answer: "94, because 8 and 6 make 14 and the carried ten makes 9 tens.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is 199 plus 205?",
      answer: "404, because 200 plus 205 is 405 and taking one leaves 404.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Work out 276 plus 158, and say which columns needed an exchange.",
      answer:
        "434. The ones make fourteen, so ten ones become one ten; the tens then make thirteen, so ten tens become one hundred. The hundreds column holds the new hundred.",
      when: "month-later",
    },
  ],

  summary: [
    "Addition combines two amounts of the same kind, which is why the columns are aligned.",
    "A column that reaches ten exchanges ten of its units for one of the column to its left.",
    "The total is the same in any order or grouping, which makes some sums easier in the head.",
    "Estimate first: an estimate cannot prove a total, but it can reject the wrong size.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "A written sum is announced column by column, with the carried figure named as part of the tens column rather than as a separate number.",
    },
    {
      need: "dyslexia",
      alternative:
        "Columns are ruled and labelled (hundreds, tens, ones), and the carried figure is placed in a marked box above its column instead of floating.",
    },
    {
      need: "motor",
      alternative:
        "The exchange can be recorded by selecting a carry button rather than writing a small figure above the column.",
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
