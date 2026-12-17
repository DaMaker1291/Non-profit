import type { AuthoredLesson } from "../../lesson-contract";

// RATIO IS A COMPARISON OF PARTS, NOT A FRACTION WITH A COLON.
//
// The concept is stage 1 and `proportion` declares it as a prerequisite, so the
// teaching has to leave a learner able to say what the parts are, what the whole
// is, and why multiplying both parts by the same number changes the name but not
// the comparison. The lesson deliberately separates part-to-part from
// part-to-whole before any sharing method is introduced: most ratio errors are
// not arithmetic errors, they are a choice of the wrong whole.
export const MATHS_RATIO: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "ratio",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, ratio, proportion and rates of change: ratio notation, simplifying and equivalent ratios, dividing a quantity in a given ratio, and ratios in context",
    level: "Key Stage 3 to GCSE Foundation",
    note:
      "Scope cited against the published subject content. The lesson keeps part-to-part and part-to-whole distinct, and treats a ratio as a comparison rather than as a fraction. No specification or textbook text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Interpret a ratio as a comparison of parts, and say what the whole is when the parts are combined.",
      evidence:
        "For a ratio of 3 : 2 the learner identifies three parts of one kind and two of another, states that there are five parts altogether, and writes the two shares as 3/5 and 2/5 of the whole rather than as 3/2 and 2/3.",
    },
    {
      statement:
        "Simplify a ratio and form an equivalent ratio by multiplying or dividing every part by the same non-zero number.",
      evidence:
        "The learner simplifies 18 : 24 to 3 : 4 by dividing both parts by 6, and explains why adding 1 to both parts of 3 : 2 gives 4 : 3, which is not equivalent.",
    },
    {
      statement:
        "Divide a quantity in a given ratio, including a ratio whose parts have different units, and check that the shares reconstruct the whole.",
      evidence:
        "The learner shares £84 in the ratio 5 : 2 as £60 and £24, and converts 1.5 m : 50 cm to 150 : 50 before simplifying it to 3 : 1.",
    },
  ],

  priorKnowledge: {
    // `ratio` declares no prerequisite in the genome. The lesson still needs
    // fraction-of-a-whole language, so the two checks probe that idea rather
    // than asserting a graph edge that does not exist.
    conceptIds: ["fractions", "division", "multiplication"],
    check: [
      {
        id: "d1",
        question:
          "A class has 12 girls and 18 boys. What fraction of the class is girls?",
        answer:
          "12/30, which simplifies to 2/5. The denominator is the whole class, 12 + 18 = 30, not the number of boys.",
        targets: ["fractions"],
      },
      {
        id: "d2",
        question: "Simplify 15/20 and say what you divided both parts by.",
        answer:
          "3/4, after dividing the numerator and denominator by 5. The value is unchanged because both parts were divided by the same number.",
        targets: ["fractions"],
      },
      {
        id: "d3",
        question: "What is 84 divided by 7?",
        answer:
          "12. Sharing in a ratio divides the quantity by the total number of parts, so this division is assumed. If it is not secure, use the division lesson to rebuild the place-value method before continuing.",
        targets: ["division"],
      },
      {
        id: "d4",
        question: "What is 5 multiplied by 12?",
        answer:
          "60. Each share is the value of one part multiplied by its number of parts. If this is not secure, split 12 into 10 and 2 and multiply each part by 5.",
        targets: ["multiplication"],
      },
    ],
  },

  introduction: {
    hook:
      "A squash bottle says one part juice to four parts water. Read that as one quarter and the drink is far too strong. The bottle means five parts in all, not four. The juice and the water are both parts of the drink. The colon is not a fraction bar. It says two amounts are compared, part against part.",
    why:
      "This lesson makes the parts visible. A ratio compares a part with another part. A fraction compares a part with the whole. Mixing these two up turns 3 : 2 into 3/2 of a mixture. So the lesson finds the whole first. The same bar model then simplifies, shares and converts units. Sharing uses division and multiplication, so the opening checks test both.",
  },

  explanation: [
    {
      heading: "A ratio compares parts with parts",
      paragraphs: [
        "A ratio places two amounts side by side, such as 3 : 2. It tells you there are three parts of one kind. There are two parts of the other kind. The colon simply says the amounts are being compared. It does not mean divide, and it does not mean a fraction. A ratio counts how many parts of each kind there are. It never states how large one part is. So 3 : 2, 6 : 4 and 30 : 20 all name one mix. Each version has that same pattern of three to two. A bottle of squash may say one part juice to four parts water. That is a ratio, and it is not a quarter of juice. The juice shares the drink with four water parts.",
        "Once you want a share of the whole, add the parts first. A 3 : 2 mix has five parts altogether. The first amount is 3/5 of the mix. The second is 2/5 of it. Writing 3/2 compares one part with the other part. That is not a share of the whole. Put each part over the total number of parts instead. The two fractions must add to one, because together they make the whole. Check: 3/5 + 2/5 = 5/5 = 1. Add the parts of every ratio before you write a fraction. This step is where most ratio slips begin. Learners often put one part over the other part. Using the wrong whole changes every share that follows.",
      ],
    },
    {
      heading: "Equivalent ratios are made by scaling every part",
      paragraphs: [
        "Multiply every part by the same number and the comparison holds. Starting from 3 : 2, multiplying both parts by four gives 12 : 8. The batch is bigger, but the mix is identical. To simplify a ratio, divide every part by a common factor. Take 18 : 24. Both parts divide by 6, so the simplest form is 3 : 4. Similarly, 6 : 9 reduces to 2 : 3 after dividing by 3. A ratio in its simplest form has no whole number that divides every part. This rule assumes every part is scaled by the same factor. Scaling both parts leaves the comparison unchanged.",
        "Adding the same amount to each part is not scaling. From 3 : 2, adding one to both parts gives 4 : 3. That is a different mix. Three parts against two is not four against three. A recipe doubled by adding one cup to each ingredient would taste wrong. Only multiplying or dividing every part by one number keeps the comparison. Subtracting the same amount fails too, for the same reason. Take 6 : 4. Subtract 2 from each part. That gives 4 : 2, which is 2 : 1. The share has changed, so the ratio has changed.",
      ],
    },
    {
      heading: "Sharing a quantity means giving each part its value",
      paragraphs: [
        "To share an amount, first add the parts of the ratio. For 3 : 5, the total is eight parts. Divide the amount by eight to find one part. Then multiply by each part's count. Now share £80 in 3 : 5. One part is £80 ÷ 8 = £10. The first share is 3 × £10 = £30. The second is 5 × £10 = £50. Check: £30 + £50 = £80. The check matters, because it catches a part count that was wrong. If the shares do not rebuild the amount, look again at the total parts.",
        "A bar model shows the same reasoning with boxes. Draw eight equal boxes, three for the first share and five for the second. Mark one box with its value. If you divided by three or five instead of eight, boxes would be left over. The number of boxes is always the sum of the parts. Convert units before you share or compare. One and a half metres is 150 centimetres. So 1.5 m : 50 cm becomes 150 : 50. That simplifies to 3 : 1. Leaving metres against centimetres would compare unlike things. This method assumes every part has the same value.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "The ratio 3 : 2 compares three parts to two parts, making five equal parts in total. The shares are 3/5 and 2/5 of the whole, not 3/2 or 2/3.",
      notation: "3 : 2   →   3 parts to 2 parts   →   3 + 2 = 5 parts in total   →   3/5 and 2/5 of the whole",
      caption:
        "The ratio 3 : 2 has five parts altogether. The first share is three of those five parts. The second share is two parts. The fractions of the whole are 3/5 and 2/5. They are not 3/2 and 2/3.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "The bar is split into five equal boxes: three shaded boxes for 3 and two plain boxes for 2. The diagram shows the ratio 3 : 2 as three parts and two parts of one whole.",
      notation: "3 : 2   →   [ ][ ][ ] | [ ][ ]   →   five equal parts",
      caption:
        "The bar has five boxes because 3 + 2 = 5. Three shaded boxes are three fifths of the bar. The two plain boxes are two fifths. Three boxes alone would be wrong, because the second share needs two.",
      figure: {
        spec: {
          kind: "bar",
          parts: [
            { label: "3 parts", units: 3, shade: true },
            { label: "2 parts", units: 2 },
          ],
          totalLabel: "5 equal parts",
        },
        caption:
          "A bar split into five equal boxes: three shaded and two plain. The whole is five parts. The shaded share is 3/5. The plain share is 2/5.",
      },
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "The calculation shows 1.5 m : 50 cm changed to the same unit: 150 cm : 50 cm, then 150 : 50, which simplifies to 3 : 1.",
      notation: "1.5 m : 50 cm   →   150 cm : 50 cm   →   150 : 50   →   3 : 1",
      caption:
        "One and a half metres is 150 centimetres. The comparison is 150 to 50. That simplifies to 3 : 1. Writing 1.5 : 50 compares metres with centimetres. It gives a ratio with no meaning.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Simplify 18 : 24 and write each share as a fraction of the whole.",
      steps: [
        {
          move:
            "Find a number that divides both parts. Six divides 18 and 24, so divide both by 6.",
          why:
            "Dividing every part by the same number keeps the comparison the same. The parts are packed into larger groups. The mixture does not change.",
        },
        {
          move: "The simplified ratio is 3 : 4. Add the parts to find the whole: 3 + 4 = 7.",
          why:
            "The whole is the sum of the parts. The simplified ratio has seven equal parts in total. Combining the two shares makes them one whole.",
        },
        {
          move:
            "The first share is 3 of the 7 parts. The second is 4 of the 7. The fractions are 3/7 and 4/7. Check that 3/7 + 4/7 = 1.",
          why:
            "A fraction of the whole uses the total as its denominator. The two shares must add to one. Together they are the whole. So 3 : 4 means 3/7 and 4/7, not 3/4 and 4/3.",
        },
      ],
      answer: "3 : 4; the shares are 3/7 and 4/7 of the whole",
    },
    {
      id: "w2",
      prompt: "Share £84 in the ratio 5 : 2.",
      steps: [
        {
          move: "Add the parts: 5 + 2 = 7 equal parts altogether.",
          why:
            "The ratio says how many parts each share gets. It does not say what one part is worth. Adding the parts gives the number of equal boxes.",
        },
        {
          move: "Divide £84 by 7 to find the value of one part. 84 ÷ 7 = £12.",
          why:
            "Seven equal parts make £84. So one part is £84 divided by seven. Every share is built from this unit value.",
        },
        {
          move:
            "Multiply each part of the ratio by £12. 5 × 12 = £60 and 2 × 12 = £24. Check £60 + £24 = £84.",
          why:
            "The first share gets five of the seven parts. The second gets two. So the shares are five and two times the unit value. The check shows the shares rebuild £84 with nothing lost.",
        },
      ],
      answer: "£60 and £24",
    },
    {
      id: "w3",
      prompt: "Write the ratio 1.5 m : 50 cm in its simplest form.",
      steps: [
        {
          move:
            "Convert both quantities to the same unit. 1.5 m is 150 cm, so the ratio becomes 150 cm : 50 cm.",
          why:
            "A ratio compares quantities of the same kind. Metres and centimetres are different-sized units. Converting first puts both numbers in one unit. That is what the comparison needs.",
        },
        {
          move:
            "Remove the common unit. Divide both parts by 50. 150 ÷ 50 = 3 and 50 ÷ 50 = 1.",
          why:
            "Both quantities are in centimetres now. The common unit can be left out of the ratio. Dividing both numbers by the same factor simplifies the comparison.",
        },
        {
          move: "The simplest form is 3 : 1. The first length is three times the second.",
          why:
            "The simplified ratio says 150 cm is three times 50 cm. The 3 and the 1 are the comparison. They are not the original measurements. Check: 3 × 50 = 150.",
        },
      ],
      answer: "3 : 1",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "A ratio of 3 : 2 means the first share is 3/2 of the whole.",
      whyItFails:
        "The fraction 3/2 compares the first part with the second part. It does not compare a part with the whole. The whole holds both shares, so it has 3 + 2 = 5 parts. The first share is 3/5. The second is 2/5. A share of 3/2 would be more than one whole. The second ingredient would have no room.",
      correction:
        "Add the parts first to find the whole. Then put each part over that total. For 3 : 2 the shares are 3/5 and 2/5. Those two fractions add to 1.",
      contrast: {
        wrong: "3 : 2 means 3/2 of the mixture is the first ingredient",
        right: "3 : 2 splits the mixture into five parts. The first is 3/5 and the second is 2/5",
      },
    },
    {
      id: "m2",
      belief: "Adding the same amount to both parts keeps a ratio equivalent.",
      whyItFails:
        "Adding changes the size of the parts. It does not scale them together. From 3 : 2, adding one gives 4 : 3. Four against three is a different comparison from three against two. The first share grows from three fifths to four sevenths. Only multiplying or dividing every part keeps the comparison.",
      correction:
        "Scale by multiplication or division, not by addition. Multiply both parts by the same factor for a larger batch. Divide both by a common factor to simplify. Adding a number changes the ratio.",
      contrast: {
        wrong: "Adding 1 to both parts keeps the mix the same. 3 : 2 becomes 4 : 3",
        right: "Multiplying both parts by 2 gives 6 : 4, which is still three to two",
      },
    },
    {
      id: "m3",
      belief: "A ratio can be simplified without converting different units first.",
      whyItFails:
        "A ratio only compares quantities in the same unit. The ratio 1.5 m : 50 cm is not 1.5 : 50. The first number counts metres. The second counts centimetres. Dividing them compares a metre with a centimetre. The answer comes out a hundred times too small.",
      correction:
        "Convert both quantities to a common unit before you simplify. 1.5 m becomes 150 cm. So the ratio is 150 : 50, which simplifies to 3 : 1.",
      contrast: {
        wrong: "1.5 m : 50 cm simplifies to 1.5 : 50",
        right: "1.5 m : 50 cm is 150 cm : 50 cm. That simplifies to 3 : 1",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Simplify the ratio 24 : 36.",
      hint:
        "Find the largest number that divides both parts. Both are multiples of twelve. Divide each part by twelve.",
      answer: "2 : 3. Both parts divide by 12. 24 ÷ 12 = 2 and 36 ÷ 12 = 3",
      feedback: {
        correct:
          "Both parts were divided by the same factor. The comparison is unchanged. The ratio is in its simplest form.",
        incorrect:
          "The largest common factor is 12. 24 divided by 12 is 2 and 36 divided by 12 is 3. So the simplest form is 2 : 3. Dividing only one part would change the comparison.",
      },
    },
    {
      id: "p2",
      prompt: "Share 45 in the ratio 4 : 5.",
      hint:
        "Add the parts first. Four parts plus five parts make nine equal parts. One part is 45 divided by nine.",
      answer: "20 and 25. 4 + 5 = 9, so one part is 45 ÷ 9 = 5. Then 4 × 5 = 20 and 5 × 5 = 25",
      feedback: {
        correct:
          "The parts were added to find the whole. One part was valued. Both shares were checked against 45.",
        incorrect:
          "There are nine equal parts, so one part is 5. The shares are four parts and five parts: 20 and 25. Dividing 45 by four or five would use a share as the whole.",
      },
    },
    {
      id: "p3",
      prompt:
        "Flour and sugar are mixed in the ratio 5 : 2. The recipe uses 300 g of flour. How much sugar is needed? What is the total mass?",
      hint:
        "Five parts of flour is 300 g. Find the mass of one part first. Then use two parts for the sugar.",
      answer:
        "120 g of sugar, and 420 g in total. One part is 300 ÷ 5 = 60 g. So sugar is 2 × 60 = 120 g. The total is 300 + 120 = 420 g.",
      feedback: {
        correct:
          "You valued one part from the flour. You used it for the sugar and the total. The ratio was applied the same way each time.",
        incorrect:
          "Five parts of flour are 300 g, so one part is 60 g. Sugar is two parts, 120 g. The total is 300 + 120 = 420 g. Dividing 300 by 2 would reverse the ratio.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Simplify the ratio 45 : 60.",
      modelAnswer: "3 : 4",
      marking: [
        "Divides both parts by the same common factor, here 15.",
        "Gives the ratio in its simplest form as 3 : 4.",
      ],
      check: { accepted: ["3 : 4", "3:4", "3 to 4"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner says that 3 : 2 means the first share is 3/2 of the whole. Explain what is wrong. Write the two shares as fractions of the whole.",
      modelAnswer:
        "The ratio 3 : 2 compares the first part with the second part, not with the whole. The whole contains both shares, so it has 3 + 2 = 5 equal parts. The first share is therefore 3/5 of the whole and the second is 2/5. The fraction 3/2 compares the first part with the second part, and it is larger than one whole because the first part is larger than the second; it cannot be a share of the whole when the second part also has to fit inside it. The check is that 3/5 + 2/5 = 1, so the two shares account for the entire mixture.",
      marking: [
        "Identifies that the ratio compares part with part, while a fraction of the whole compares a part with the total.",
        "Adds the parts to obtain a whole of five parts.",
        "Gives 3/5 and 2/5 and checks that they sum to one.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Share 72 in the ratio 5 : 4.",
      modelAnswer: "40 and 32",
      marking: [
        "Adds the parts to get nine equal parts and divides 72 by 9.",
        "Multiplies 5 and 4 by the value of one part, 8.",
      ],
      check: { accepted: ["40 and 32", "40:32", "40,32", "40 and 32 pounds"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Simplify the ratio 1.5 m : 50 cm. Explain why the units must be converted before the ratio is simplified.",
      modelAnswer:
        "1.5 m is 150 cm, so the ratio is 150 cm : 50 cm. The units are now the same, so both parts can be divided by 50 to give 3 : 1. Without converting, 1.5 : 50 would compare metres with centimetres, and the two numbers would be counting different-sized units; the ratio would not describe the same comparison.",
      marking: [
        "Converts 1.5 m to 150 cm.",
        "Simplifies 150 : 50 to 3 : 1.",
        "Explains that a ratio compares counts of the same unit, so the units must match first.",
      ],
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "A paint mix uses blue and white in the ratio 2 : 5. A decorator has 1.2 litres of blue and 4 litres of white. If all the blue is used, how much white is needed and how much is left? If all the white is used instead, how much blue is needed? Which colour limits the mix?",
      modelAnswer:
        "For every 2 litres of blue the mix needs 5 litres of white, so 1.2 litres of blue needs 1.2 × 5/2 = 3 litres of white. That leaves 4 − 3 = 1 litre of white. Using all 4 litres of white would need 4 × 2/5 = 1.6 litres of blue, which is 0.4 litres more than the decorator has. The blue is therefore the limiting colour: the white stock is more than enough for all the blue, but the blue is not enough for all the white.",
      marking: [
        "Scales the ratio from 2 parts blue to 1.2 litres, not by adding the same amount to both sides.",
        "Finds 3 litres of white needed and 1 litre left.",
        "Finds 1.6 litres of blue needed for all the white and identifies blue as limiting.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A concrete mix uses cement and sand in the ratio 1 : 4 by mass. A builder has 150 kg of cement and 750 kg of sand. If the builder uses all 150 kg of cement, how much sand is needed, how much sand is left, and what would be needed to use all 750 kg of sand instead?",
      whyItTransfers:
        "The learner must choose the whole from a real stock rather than share a total that has already been given. The ratio is unchanged, but the question asks which ingredient limits the mix, so the arithmetic has to be attached to a decision. That is a different task from dividing a stated quantity, even though it uses the same parts.",
      answer:
        "With 150 kg of cement, the ratio 1 : 4 requires 4 × 150 = 600 kg of sand, so 750 − 600 = 150 kg of sand is left. To use all 750 kg of sand at the same ratio, the cement needed is 750 ÷ 4 = 187.5 kg, which is 37.5 kg more than the builder has. The cement is therefore the limiting ingredient; using all the sand would require more cement, not a different ratio.",
      marking: [
        "Uses the ratio to calculate 600 kg of sand for 150 kg of cement.",
        "Subtracts to find 150 kg of sand left.",
        "Divides 750 by 4 to find 187.5 kg of cement and states that the builder is 37.5 kg short.",
        "Explains that the ratio stays 1 : 4; only the available quantities decide which ingredient limits the batch.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Simplify 16 : 24.",
      answer:
        "2 : 3, because both parts divide by 8. The comparison is unchanged; the parts have simply been grouped into larger units.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Share 35 in the ratio 2 : 5.",
      answer:
        "10 and 25. There are seven parts, one part is 5, and the shares are 2 × 5 and 5 × 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "A ratio is 4 : 5 and the whole is 63. What are the two shares?",
      answer:
        "28 and 35. There are nine parts, 63 ÷ 9 = 7, and 4 × 7 = 28 while 5 × 7 = 35.",
      when: "month-later",
    },
  ],

  summary: [
    "A ratio compares parts with parts; the whole is the sum of the parts, not either part on its own.",
    "A part-to-part ratio becomes a fraction of the whole only after the parts are added; 3 : 2 gives 3/5 and 2/5.",
    "Equivalent ratios are made by multiplying or dividing every part by the same non-zero number, never by adding.",
    "To share a quantity, add the parts, divide by the total number of parts, then multiply by each share and check the sum.",
    "Convert different units to the same unit before simplifying a ratio such as 1.5 m : 50 cm.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every ratio is read as words — three to two — and the bar model is described as three shaded boxes out of five equal boxes, so the colon is never the only cue.",
    },
    {
      need: "dyslexia",
      alternative:
        "The parts are listed on separate lines before the ratio notation appears, and each sharing example repeats the same three moves: add the parts, value one part, multiply each share.",
    },
    {
      need: "motor",
      alternative:
        "All answers are typed as numbers or short phrases; no dragging or colouring is required to demonstrate the ratio method.",
    },
    {
      need: "colour-vision",
      alternative:
        "The bar model labels each group with its part count and its share, so the two groups do not rely on a colour difference.",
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
        "All explanations, examples, practice, assessments and the concrete-mix transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for ratio, proportion and rates of change.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-09",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
