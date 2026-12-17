import type { AuthoredLesson } from "../../lesson-contract";

// Batch 8 — percentages, the thinnest served explanation in the bank.
//
// The concept is where two earlier ideas meet: a fraction's denominator names a
// size of part (`fractions`), and a decimal is that same value written in base ten
// (`decimals`). A percent is simply the case where the size of the part is fixed
// at one hundred, which is why percentages compare amounts taken from different
// wholes fairly — and why a learner who forgets the fixed part size cannot see why
// 15% of 40 is smaller than 15% of 80.
//
// The lesson then builds change on one idea that is cheap to teach and expensive to
// miss: a percentage change is a MULTIPLIER, so a reverse percentage divides by
// that multiplier rather than adding a percentage of the answer, and two changes
// multiply (1.2 × 0.8 = 0.96) which is why +20% then −20% does not return to the
// start.
export const MATHS_PERCENTAGES: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "percentages",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: percentages, percentage change and reverse percentages",
    level: "Key Stage 2 to Key Stage 4",
    note: "Objective phrased against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Change a fraction, a decimal and a percentage into each other. Say why a percent is a share of one hundred.",
      evidence:
        "The learner explains that 85% and 0.85 and 85/100 are the same value written three ways, and says the denominator is fixed at 100 so two amounts can be compared.",
    },
    {
      statement: "Find a percentage of an amount. Use ten-per-cent parts or one multiplier.",
      evidence:
        "The learner works out 15% of 40 as 6, either by adding 10% and 5% of 40 or by multiplying 40 by 0.15, and can check the answer against a rough ten per cent.",
    },
    {
      statement:
        "Use a multiplier to apply a percentage change, and to reverse one. Say why an increase and an equal decrease do not cancel.",
      evidence:
        "The learner finds the original price from £48 after 20% off as £60 by dividing by 0.8, and says that a 20% rise then a 20% fall multiplies by 1.2 and 0.8 to give 0.96 of the start.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["fractions", "decimals"],
    check: [
      {
        id: "pc1",
        question: "What does the 4 in three quarters tell you?",
        answer: "That the whole is cut into four equal parts and each part is a quarter.",
        targets: ["fractions"],
      },
      {
        id: "pc2",
        question: "Write 0.25 as a fraction in its simplest form.",
        answer: "One quarter, because 25 hundredths simplifies to a quarter.",
        targets: ["decimals"],
      },
    ],
  },

  introduction: {
    hook:
      "Two shops both say 15% off. One takes it off a £40 item. The other takes it off a £400 item. The percentage is the same. The saving is not. A percentage is not an amount. It is a share of a whole, counted in hundredths.",
    why:
      "That is what makes percentages useful. Half of a small class and half of a big class are different numbers. They are the same share. To compare shares, you need one common unit. A percent is that unit: one hundredth of the whole. Read it as a share, not as a number on its own. Then three tasks become one skill. Changing forms, finding a percentage and applying a change all use multipliers.",
  },

  explanation: [
    {
      heading: "A percent is a share counted in hundredths",
      paragraphs: [
        "The words per cent mean out of a hundred. A percentage writes a share with a fixed denominator of one hundred. So 15% names fifteen hundredths of the whole. It matches the fraction 15/100 and the decimal 0.15. Three ways of writing a value are still one value. Because the bottom number never moves, two percentages compare fairly. A discount and a test score both count hundredths of their own whole. The hundred is the common unit that makes that comparison fair. Two fractions with different bottoms are hard to compare. Writing both over 100 puts them on one footing.",
        "A quantity can also be larger than one whole. A price can rise to 120% of the old price, which is 1.2 times the old price; a rise by 120% gives 2.2 times the old price. A share of a class cannot pass 100%, though. A percentage below 1 is small, not zero. Half a per cent of 400 is 2, because 0.005 × 400 = 2. Fractions change into percentages in the same way. Scale the fraction so its denominator becomes 100, or multiply by 100. Three quarters is 75 hundredths, so it is 75%. A test score of 80% means 80 marks out of every 100 possible. Remember that a percentage always acts on its own whole. The same share of two different wholes gives two different amounts.",
      ],
    },
    {
      heading: "A percentage of an amount is a multiplication",
      paragraphs: [
        "To find a percentage of an amount, turn the percentage into a decimal and multiply. Fifteen per cent of forty is 40 × 0.15, which gives 6. Splitting the percentage works as well, and it needs no calculator. Ten per cent of forty is 4. The 5% part is half of 4, so 2. Add 4 and 2 to get 6. The split works because 15% is 10% plus 5%. That split assumes the parts add back to the full percentage. The multiplier 0.15 is fifteen hundredths, so it does the same job.",
        "A ten per cent part gives a quick size check. Ten per cent is one tenth of the amount. So 15% of 40 must sit a little above 4. Six passes that check, and 60 fails it. The check also shows why two percentages can mislead. Fifteen per cent of a big amount can beat 40% of a small one. Round the numbers first, then check the exact answer looks sensible. The multiplication settles the comparison. Apply each percentage to its own whole before comparing; a larger percentage of a smaller whole can give a smaller amount.",
      ],
    },
    {
      heading: "A change is a multiplier, so reverse it by dividing",
      paragraphs: [
        "A rise of twenty per cent multiplies by 1.2. A fall of twenty per cent multiplies by 0.8. Two changes in a row means two multipliers, and you multiply them. A rise then an equal fall gives 1.2 × 0.8 = 0.96. The final amount is ninety-six hundredths of the start, not the start itself. Try forty pounds. It rises to £48, then falls to £38.40. Multiplying two multipliers assumes each percent acts on the new amount. The second percentage acts on the raised price. So the two changes do not cancel. Interest and tax questions use the same multiplier idea.",
        "Reverse percentage questions run the change backwards. That assumes the discount was worked out from the price before it was applied. A coat costs £48 after twenty per cent off. The £48 is eighty per cent of the price before the sale. So divide £48 by 0.8, which gives £60. Adding twenty per cent to £48 is a common error. It gives £57.60, and twenty per cent off that is £46.08. Keep the multiplier and divide by it to go back. Then multiply by 1.2 to add twenty per cent back on.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.area-model",
      body:
        "The grid has 100 squares and 15 are shaded: 15% means 15 out of 100. Taking 15% of 40 gives 6, because each of the 15 hundredths is 0.4.",
      notation: "15% of 40 = 6",
      caption:
        "Fifteen squares out of a hundred is fifteen hundredths. Applied to forty, each square is worth 0.4. Fifteen of them make 6.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 40,
          ticks: [
            { value: 0, label: "0" },
            { value: 10, label: "10" },
            { value: 20, label: "20" },
            { value: 30, label: "30" },
            { value: 40, label: "40" },
          ],
          marks: [{ value: 6, label: "6 = 15% of 40" }],
        },
        caption:
          "Six is fifteen hundredths of the way from 0 to 40. So 6 is 15% of 40. The ticks cut the whole into four parts of ten. Six lies between 0 and 10, a little past halfway. The hundred-square grid shades the same share.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body: "Splitting a percentage into parts that are easy to find. No calculator is needed.",
      notation: "15% of 40 = 10% + 5% = 4 + 2 = 6",
      caption:
        "Ten per cent is a tenth of the amount. Five per cent is half of that. The split route and the 0.15 multiplier agree.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body: "A rise and an equal fall are two multipliers. Multiplying them shows why they do not cancel.",
      notation: "40 × 1.2 × 0.8 = 38.40",
      caption:
        "The second multiplier acts on the raised price, not on the start. Together they give 0.96 of the start, not 1.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Work out 15% of 40.",
      steps: [
        {
          move: "Read the percentage as a share. 15% is fifteen hundredths, or 0.15.",
          why:
            "A percentage is a fraction. Its denominator is fixed at 100. Divide by 100 to write the decimal.",
        },
        {
          move: "Multiply the amount by that share. 40 × 0.15 = 6.",
          why:
            "A percentage of an amount is that share of it. The operation is multiplication, not a separate rule.",
        },
        {
          move: "Check with the split route. 10% of 40 is 4. 5% is 2. So 4 + 2 = 6.",
          why:
            "Two routes agree. The answer is also near a tenth per ten per cent. That makes it trustworthy.",
        },
      ],
      answer: "6",
    },
    {
      id: "w2",
      prompt: "A coat costs £48 after a 20% discount. Work out its price before the discount.",
      steps: [
        {
          move: "Name what £48 is. After 20% off, it is 80% of the original price.",
          why:
            "A discount of twenty per cent leaves eighty per cent. So the label price is a share of the original, not the original.",
        },
        {
          move: "Write the link as a multiplier. Original × 0.8 = 48.",
          why:
            "A percentage decrease is one multiplication. That makes the link reversible by division.",
        },
        {
          move: "Divide to reverse it. 48 ÷ 0.8 = 60. Check that 60 × 0.8 = 48.",
          why:
            "Dividing by the multiplier returns the amount the discount started from. The check confirms the £60 price.",
        },
      ],
      answer: "£60",
    },
    {
      id: "w3",
      prompt: "Write 85% as a decimal. Write it as a fraction in simplest form. Explain why all three names describe the same amount.",
      steps: [
        {
          move: "Write the percentage over one hundred. 85% = 85/100.",
          why:
            "Per cent means per hundred. The denominator is 100 before any simplifying.",
        },
        {
          move: "Divide by 100 to write the decimal. 85/100 = 0.85.",
          why:
            "Dividing by 100 moves each digit two columns right. 85 ones become 8 tenths and 5 hundredths.",
        },
        {
          move: "Simplify by dividing top and bottom by 5. 85/100 = 17/20.",
          why:
            "The value stays the same. The count and the part size are both divided by 5. 17/20 is the same share with larger pieces.",
        },
      ],
      answer: "85% = 0.85 = 17/20",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "To find the price before a 20% discount, add 20% of the discounted price. Then £48 becomes £57.60.",
      whyItFails:
        "Twenty per cent of the discounted price comes from a smaller amount. Adding it cannot restore the original. The discount came off the original. £48 is eighty per cent of that original. Adding a fifth of £48 gives a price that would discount to £46.08, not £48. The percentage was applied to the wrong whole.",
      correction:
        "Decide which amount is the whole. Then choose the operation. Going forward multiplies by the multiplier. Going back divides by the same multiplier. £48 ÷ 0.8 = £60.",
      contrast: {
        wrong: "48 + 20% of 48 = £57.60",
        right: "48 ÷ 0.8 = £60, because £48 is 80% of the original",
      },
    },
    {
      id: "m2",
      belief: "A 20% rise followed by a 20% fall returns a price to where it started.",
      whyItFails:
        "The two percentages come from different amounts. The rise is twenty per cent of the original. The fall is twenty per cent of the raised price. That price is larger, so the fall removes more than the rise added. As multipliers, 1.2 × 0.8 = 0.96. That leaves ninety-six per cent of the start. £40 becomes £48, then £38.40.",
      correction:
        "Multiply the multipliers. Do not add or subtract the percentages. Only a pair whose product is 1 returns the start. 1.2 × 0.8 is 0.96.",
      contrast: {
        wrong: "40 → +20% → 48 → −20% → 40",
        right: "40 × 1.2 × 0.8 = 38.40, because the fall is taken from £48",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Work out 30% of 80.",
      hint: "Thirty per cent is three lots of ten per cent, and ten per cent is a tenth.",
      answer: "24, because a tenth of 80 is 8 and three of those make 24",
      feedback: {
        correct: "The percentage was built from tenths, which needs no calculator and is easy to check.",
        incorrect:
          "Ten per cent of 80 is 8, and thirty per cent is three of those, so the answer is twenty-four.",
      },
    },
    {
      id: "p2",
      prompt: "Increase 250 by 12%.",
      hint: "An increase keeps the whole and adds the share, so the multiplier is above one.",
      answer: "280, because 250 × 1.12 = 280",
      feedback: {
        correct: "The increase was written as a multiplier above one, so the original amount was kept.",
        incorrect:
          "Twelve per cent of 250 is 30, and adding it to 250 gives 280; the multiplier 1.12 does both steps at once.",
      },
    },
    {
      id: "p3",
      prompt: "After a 25% discount a jacket costs £36. Work out the price before the discount.",
      hint: "Decide what share of the original £36 represents before dividing.",
      answer: "£48, because £36 is 75% of the original and 36 ÷ 0.75 = 48",
      feedback: {
        correct: "The discounted price was treated as a share of the original, so division reversed the change.",
        incorrect:
          "A quarter off leaves three quarters, so £36 is seventy-five per cent of the original and 36 divided by 0.75 is 48.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Work out 18% of 50.",
      modelAnswer: "9",
      marking: [
        "Multiplies by 0.18 or builds the amount from 10% and 8% rather than adding the percentage to the amount.",
        "Gives the result as 9.",
      ],
      check: { accepted: ["9"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A pupil says that a £40 item raised by 20% and then reduced by 20% is back to £40. Explain what actually happens, and why the two percentages do not cancel.",
      modelAnswer:
        "The rise takes the price to £48, because 40 × 1.2 = 48. The fall is twenty per cent of £48, not of £40, so it removes £9.60 and leaves £38.40. Written as multipliers the two changes are 1.2 and 0.8, whose product is 0.96: ninety-six per cent of the starting price, not one hundred. The percentages are equal but they are taken from different wholes, which is why only their product can tell you the result.",
      marking: [
        "Gives £38.40 with the intermediate £48.",
        "States that the fall is taken from the raised price.",
        "Uses the multipliers 1.2 and 0.8 and their product 0.96.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Write 85% as a decimal and as a fraction in simplest form. Explain why the three forms are the same value.",
      modelAnswer:
        "85% = 85/100 = 0.85 = 17/20. The percent form counts hundredths, the decimal records the same hundredths in place value, and 17/20 is the same share with both count and part size divided by five. None of the three changes the amount.",
      marking: [
        "Gives 0.85.",
        "Simplifies 85/100 to 17/20 by dividing both parts by 5.",
        "Explains that the forms differ in notation, not in value.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "After a 15% discount, a bicycle costs £68. Work out the price before the discount.",
      modelAnswer: "£80",
      marking: [
        "Recognises £68 as 85% of the original, not 100% minus £68.",
        "Divides by 0.85: 68 ÷ 0.85 = 80.",
        "Checks that 80 × 0.85 = 68.",
      ],
      check: { accepted: ["80", "£80", "80 pounds"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Shop A offers 15% off and then a further 10% off the reduced price. Shop B offers a single 25% discount. A pupil says the two shops are the same because 15 + 10 = 25. Decide which is cheaper and explain, using the multipliers.",
      whyItTransfers:
        "The learner must recognise that successive discounts multiply rather than add, and then compare two total multipliers on a price that is never named. Nothing in the arithmetic shows whether the reading was made, which is exactly what makes it a transfer task.",
      answer:
        "Shop B is cheaper. Shop A multiplies by 0.85 and then 0.9, giving 0.765, which is a 23.5% discount; Shop B multiplies by 0.75, a 25% discount. The second discount in Shop A is taken from the already reduced price, so the ten per cent removes less than ten per cent of the original, and the two reductions cannot be added.",
      marking: [
        "Multiplies the successive discounts, 0.85 × 0.9 = 0.765.",
        "Compares 0.765 with 0.75 and names Shop B as cheaper.",
        "Explains that the second discount applies to a smaller amount, so percentages of change do not add.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Write 45% as a decimal and as a fraction in its simplest form.",
      answer: "0.45 and nine twentieths, because 45 hundredths simplifies by five.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Work out 12.5% of 80.",
      answer: "10, because 12.5% is one eighth and an eighth of 80 is 10.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Increase 80 by 15%, and explain the multiplier you used.",
      answer:
        "92. A 15% increase leaves 115% of the original, so the multiplier is 1.15; 80 times 1.15 is 92. Adding 15% of 80, which is 12, gives the same result.",
      when: "month-later",
    },
  ],

  summary: [
    "A percent is a share. Its part size is fixed at one hundredth of the whole. The denominator is always 100.",
    "A percentage of an amount is a multiplication by that share. Ten-per-cent parts give a check without a calculator.",
    "A percentage change is a multiplier. 1.2 for a 20% increase. 0.8 for a 20% decrease.",
    "To reverse a change, divide by the multiplier. Successive changes multiply. They do not add.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every percentage is read as a share of a named whole, so the amount and the whole are heard together rather than as a bare number with a sign after it.",
    },
    {
      need: "dyslexia",
      alternative:
        "The multiplier for each change is written on its own line before the calculation, so the percentage and the multiplication are never crowded into one expression.",
    },
    {
      need: "motor",
      alternative:
        "Answers are entered as a single value with the units already supplied, so no currency symbol or percentage sign has to be typed.",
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
