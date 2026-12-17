import type { AuthoredLesson } from "../../lesson-contract";

// Foundation batch 3, concept 1 — the root of the mathematics chain.
//
// WHY THIS CONCEPT FIRST. Every later idea in the maths genome reads a written
// number: decimals extend this system to the right of the point, standard form
// compresses it, and column arithmetic relies on it entirely. A learner who
// reads "452" as three separate digits will find every one of those topics
// arbitrary.
export const MATHS_PLACE_VALUE: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "place-value",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: place value and the number system",
    level: "Key Stage 2 to Key Stage 3",
    note: "Objective phrased against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Read a digit's value from its column. Compare two numbers by the highest column that differs, not by length.",
      evidence:
        "Given 3,040 and 3,400, the learner says 3,400 is larger because the hundreds digit is 4 rather than 0, and does not compare 3040 with 3400 digit by digit from the left as though the digits were independent.",
    },
    {
      statement: "Write a number in expanded form. Rebuild it from its parts.",
      evidence:
        "The learner writes 3,040 as 3,000 + 40 and explains that the zero in the hundreds column holds that column empty rather than adding nothing.",
    },
    {
      statement: "Explain why moving a digit one place left multiplies its value by ten.",
      evidence:
        "The learner says each column is ten times the column on its right, so the same digit in the next column along is worth ten of what it was.",
    },
  ],

  priorKnowledge: {
    conceptIds: [],
    check: [
      {
        id: "d1",
        question: "Count on from 8 by one. What comes after 9?",
        answer:
          "Ten: the count of ten ones is written as 1 in the next column. If counting to ten is not secure, count ten counters aloud before starting the lesson.",
        targets: [],
      },
      {
        id: "d2",
        question: "Which is more, 7 or 2?",
        answer:
          "Seven. If comparing single-digit amounts is not secure, put seven counters beside two and match them one for one; the unmatched five show that seven is more.",
        targets: [],
      },
    ],
  },

  introduction: {
    hook:
      "A shop assistant reads a price tag out loud: forty-five, not four and five. The two digits are the same shapes on the card. Only their position turned them into a price.",
    why:
      "Written numbers are not a list of digits. Each position is a column with a fixed value. The digit in it says how many of that column there are. That one rule lets ten symbols write any number. It also lets the same digit be worth four or four hundred. The two opening checks are not a test. If counting to ten is not secure, do the short bridge first. If comparing two small groups is not secure, do that bridge first. Then come back to the first explanation. Nothing later depends on speed. It depends on counting a group and saying which group is larger.",
  },

  explanation: [
    {
      heading: "Every column has its own value",
      paragraphs: [
        "Take the number four hundred and fifty-two. The digit 4 does not stand for four. It stands for four hundreds, because that is its column. The 5 stands for five tens, which is fifty. The 2 stands for two ones, which is two. Add the three amounts together and you get the number itself. That is why the same digit changes its worth when it moves. A written digit is a count of something. The column tells you what is being counted. The columns are set out before any digit arrives. Nothing about the digit itself decides them. That is why ten marks can write any amount you like. A 7 tucked in the tens place counts seventy. That very same shape in the thousands place counts seven thousand. Learners who forget this often read a number digit by digit. They say four, five, two instead of four hundred and fifty-two. Reading by column fixes that habit. Point at each column and name its worth before you say the whole number.",
        "Partitioning splits a number into those column amounts. Four hundred and five splits into four hundred and five ones. Write it as 400 + 5, and you have shown the place value. Rebuild it by adding the parts back together. That gives 405 again. A zero column adds nothing to the sum, so people often leave it out there. Leaving it out of the written number is a different matter. The sum can skip an empty column; the numeral cannot.",
      ],
    },
    {
      heading: "Each column is ten of the one on its right",
      paragraphs: [
        "Group ten ones and you have made one ten. Group ten tens and you have one hundred. Group ten hundreds and you have one thousand. So every column is worth ten copies of its neighbour on the right. Slide a digit one column left and its value becomes ten times bigger. Slide it one column right and its value divides by ten. The digit stays the same shape throughout. Only its address changes. This rule is what makes carrying work when a column passes nine.",
        "To the right of the decimal point the rule reverses. Each new column there is a tenth of the one before it. So a 5 just after the point counts five tenths. It does not count five ones. The point is a marker between two neighbour columns. It is not a wall between two separate numbers. A number such as 3.5 is one row of columns. The whole part and the decimal part belong to the same number. That is why 3.50 and 3.5 name the same amount. The trailing zero adds no value there, though it does elsewhere.",
      ],
    },
    {
      heading: "A zero holds a column open",
      paragraphs: [
        "Now look at three thousand and forty. A zero sits where the hundreds should be. That column holds nothing. The zero is not just an absence, though. It keeps the other digits in their proper places. Delete that zero and every digit to its left shifts right. Three thousand and forty would turn into three hundred and four. That is a very different amount. This idea assumes you read the digits left to right in fixed columns. The zero is a placeholder, and it does real work. A number without it is a new number. It is never a shortened form of the old one.",
        "Another trap is the belief that more digits means a bigger amount. Nine hundred and ninety-nine has three digits. One thousand has four, and it is larger. Now try the other way round with a shorter number. Ninety-nine is shorter than one hundred and it is smaller. Length alone never settles a comparison. Find the column on the left that is not empty. Compare the digits there first. Only if they match do you step right to the next column. That single column is worth more than all the columns to its right together. So it settles most comparisons straight away.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "The number 452 is written as the amounts its columns hold: four hundreds, five tens and two ones. The equation shows four hundred plus fifty plus two gives 452.",
      notation: "452 = 400 + 50 + 2",
      caption:
        "The four is worth four hundreds. The five is worth fifty. The two is worth two. Add the three amounts and you get the number back.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "The base-ten blocks show 452 as four flat hundreds, five ten-rods and two unit cubes. The picture shows the same sum as the digits: ten ones make one rod, and ten rods make one flat.",
      notation: "4 hundreds + 5 tens + 2 ones",
      caption:
        "Ten unit cubes make one rod. Ten rods make one flat. So each column is worth ten of the one on its right. That is why carrying works.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body: "The number line shows 3,040 compared with 3,400, which have the same digits in different columns. The highest column that differs is the hundreds column: zero hundreds is less than four hundreds, so 3,040 is smaller.",
      notation: "3,040 — 3,400",
      caption:
        "In 3,040 the hundreds digit is 0. In 3,400 it is 4. The highest column that differs decides. Here that is the hundreds column.",
      figure: {
        spec: {
          kind: "number-line",
          min: 3000,
          max: 3500,
          ticks: [
            { value: 3000, label: "3,000" },
            { value: 3500, label: "3,500" },
          ],
          marks: [
            { value: 3040, label: "3,040" },
            { value: 3400, label: "3,400" },
          ],
        },
        caption:
          "3,040 sits just past 3,000. 3,400 is four hundred to the right of that same 3,000. Both numbers have four digits. Counting digits cannot decide which is larger. The hundreds column does. Forty against four hundred is the difference that places them.",
      },
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Which is larger, 452 or 425? Explain your answer.",
      steps: [
        {
          move: "Line the two numbers up by column. Do not follow the order of the digits.",
          why:
            "Comparing left to right works only when the columns line up. Write one number under the other. Put the ones under the ones. Then each digit faces the digit in the same column.",
        },
        {
          move: "Compare the highest column first. Both have 4 hundreds. So hundreds do not decide it.",
          why:
            "The highest column that differs settles the comparison. It is worth more than all the columns below it. Equal hundreds mean you move one column right.",
        },
        {
          move: "Compare the tens. Five tens against two tens. So 452 is larger.",
          why:
            "Fifty is more than twenty. The ones column cannot make up a difference of thirty. So 452 beats 425, even though the later digits suggest otherwise.",
        },
      ],
      answer: "452 is larger, because 5 tens is more than 2 tens",
    },
    {
      id: "w2",
      prompt: "Write 3,040 in expanded form. Say what the zero is doing.",
      steps: [
        {
          move: "Read each column in turn. There are 3 thousands, 0 hundreds, 4 tens and 0 ones.",
          why:
            "Expanded form works column by column from the left. Read the digits in order. That keeps the columns from sliding. Sliding is the error this step prevents.",
        },
        {
          move: "Write only the amounts that are not zero: 3,000 + 40.",
          why:
            "Zero hundreds add nothing to the sum. So leave them out of the addition. Leave them out of the written number and you have a different mistake.",
        },
        {
          move: "Keep the zero in the original number: 3,040. It holds the hundreds column open between the 3 and the 4.",
          why:
            "Without that zero the digits shift right. The number reads as three hundred and four. The zero does a job. It does not stand for an amount.",
        },
      ],
      answer: "3,040 = 3,000 + 40, and the zero holds the hundreds column open",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "The longer number is always the larger one.",
      whyItFails:
        "Length counts columns. A column can be empty or small. Nine hundred and ninety-nine has three digits. One thousand has four. Yet one thousand is larger. Length ignores what each column is worth.",
      correction:
        "Compare the leftmost column that is not empty. It outweighs every column to its right. So it decides before you read any other digit.",
      contrast: {
        wrong: "999 is bigger than 1,000 because it has more of its digits filled",
        right: "1,000 is bigger because its highest column is thousands",
      },
    },
    {
      id: "m2",
      belief: "A zero adds nothing, so it can be left out of a number.",
      whyItFails:
        "The zero has no value of its own. But it holds a column open. Remove it and every digit to its right slides one column left. Then each digit is worth something else. Three thousand and forty becomes three hundred and four.",
      correction:
        "Read the zero as an instruction about the column. It is not an amount. It says this column is empty. It does not say you can delete the column.",
      contrast: {
        wrong: "3,040 = 340",
        right: "3,040 = 3,000 + 40, with the hundreds column empty",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "What is the digit 7 worth in 5,720?",
      hint: "Name the column the 7 sits in before you say its value.",
      answer: "Seven hundred, because it sits in the hundreds column",
      feedback: {
        correct: "You named the column first, which is what makes the value follow.",
        incorrect: "The 7 is not worth seven. Count the columns from the right: ones, tens, hundreds.",
      },
    },
    {
      id: "p2",
      prompt: "Write 6,005 in expanded form.",
      hint: "There are two empty columns. Name each column before you add anything.",
      answer: "6,000 + 5",
      feedback: {
        correct: "Six thousands and five ones, with the hundreds and tens columns empty.",
        incorrect: "Check the columns: 6 in thousands, 0 hundreds, 0 tens, 5 ones.",
      },
    },
    {
      id: "p3",
      prompt: "Which is larger, 4,099 or 4,100? Say which column decides it.",
      hint: "The thousands are equal. Move one column right and compare again.",
      answer: "4,100 is larger; the hundreds column decides it",
      feedback: {
        correct: "Both numbers have four thousands. 4,099 has no hundreds and 4,100 has one hundred, so the hundreds column decides.",
        incorrect: "Compare column by column from the left, not digit by digit within the number.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Write 3,040 as a number.",
      // A short-answer item's answer IS its key: "3040" is the whole answer, and
      // padding it into a sentence would be writing for the gate rather than for
      // the learner. The marking notes are what a person would still look at —
      // the columns, not just the digits — so there are two of them.
      modelAnswer: "3040",
      marking: [
        "Writes four digits, with the same columns as 3,040.",
        "Keeps the zero between the 3 and the 4, so the 4 stays in the tens column rather than sliding into the hundreds.",
      ],
      check: { accepted: ["3040", "3,040"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner says 999 is larger than 1,000 because it has three of its digits filled and 1,000 has only one. Explain what is wrong with that reasoning.",
      modelAnswer:
        "Counting filled digits compares columns as though they were all worth the same. The columns are not equal: the 1 in 1,000 is worth one thousand, which is more than the 999's nine hundreds, nine tens and nine ones added together. The leftmost non-empty column decides the comparison.",
      marking: [
        "States that columns have different values rather than all counting the same.",
        "Identifies the thousands column as outweighing the hundreds, tens and ones together.",
        "Concludes that 1,000 is larger, consistent with the reasoning.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "In 452, the 5 is moved one place to the left. State its new value. Explain why the value changed by that factor.",
      modelAnswer:
        "It becomes 500 rather than 50. The 5 moves from the tens column to the hundreds column. Each column is ten times the column on its right, so the same digit in the next column left is worth ten times as much: five tens becomes five hundreds.",
      marking: [
        "Gives 500, not 50 or 5.",
        "Explains the change as a move from the tens column to the hundreds column.",
        "States the ten-to-one relationship between adjacent columns.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Which is larger, 6,084 or 6,408? Explain by naming the highest column that differs, not by counting digits.",
      modelAnswer:
        "6,408 is larger. Both numbers have 6 thousands, so the thousands column does not decide it. The hundreds digits differ: 4 hundreds against 0 hundreds, and 400 is more than 80 + 4. The highest differing column therefore makes 6,408 larger.",
      marking: [
        "Aligns the numbers by column and notes that the thousands are equal.",
        "Identifies the hundreds column as the highest column that differs.",
        "Concludes 6,408 and rules out digit counting as the reason.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A till displays 1,050 and a receipt prints 1,500. A customer says the receipt must be wrong because both numbers have four digits and the same first two digits. Use place value to say which is larger. Explain why the digits alone do not settle it.",
      whyItTransfers:
        "The setting is a receipt rather than a worksheet and the two numbers differ in a column that is easy to skip. The learner has to apply the column rule to a real comparison instead of a written exercise.",
      answer:
        "1,500 is larger, because the hundreds digit is 5 rather than 0. Both have 1 thousand, so the decision moves to the hundreds column.",
      marking: [
        "Aligns the numbers by column.",
        "Identifies the hundreds column as the one that differs.",
        "Concludes that 1,500 is larger, referring to the column rather than the digit count.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "What is the digit 8 worth in 2,806?",
      answer: "Eight hundred, because it sits in the hundreds column.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Write four thousand and six in digits.",
      answer: "4,006, with the hundreds and tens columns empty.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Write thirty thousand four hundred and seven in digits, and state the value of its 3.",
      answer:
        "30,407. The 3 sits in the ten-thousands column, so it is worth thirty thousand; the zero holds the thousands column open and the 4 is four hundred.",
      when: "month-later",
    },
  ],

  summary: [
    "A digit's value comes from its column. The columns run left and right from the ones.",
    "Each column is worth ten of the one on its right. A digit moving left is worth ten times more.",
    "A zero holds a column open. Remove it and the digits slide. Then the number changes.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Column headings are announced before the digits beneath them, so the digit and its column are heard together rather than as a run of symbols.",
    },
    {
      need: "dyslexia",
      alternative:
        "Long numbers are grouped by column with visible spacing, and expanded form is written one column per line.",
    },
    {
      need: "colour-vision",
      alternative:
        "Base-ten blocks are distinguished by shape and by a printed count, never by colour alone.",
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
  // The RECORD of what exists in other languages. It lives on the English
  // source as well as on each translation, so the catalogue can count
  // translations without loading every translated lesson — and so "machine" is
  // visible where a reader looks up the lesson's own status.
  translations: [
    { language: "es", status: "machine", translator: "OpenMind translation pipeline", lessonVersion: "1.0.0" },
    { language: "fr", status: "machine", translator: "OpenMind translation pipeline", lessonVersion: "1.0.0" },
  ],
};
