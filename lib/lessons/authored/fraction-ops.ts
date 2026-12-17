import type { AuthoredLesson } from "../../lesson-contract";

// Batch 7 — fraction-ops, the concept the `denom-add` repair assumes.
//
// The bank already catches the most common belief in the whole curriculum (adding
// the bottoms: 1/3 + 1/4 = 2/7) and offers a coaching paragraph for it. That
// repair only works if the lesson has taught WHY counts can be combined only when
// the part sizes match, so the teaching here is built on one sentence: a
// denominator names a size, and a numerator counts those sizes.
//
// Multiplication and division are then read as English rather than as procedures —
// "two thirds OF three fifths" and "how many sixths FIT IN two thirds" — because
// the flip rule is unmemorable when it is only a rule, and obvious when the
// question it answers is on the page.
export const MATHS_FRACTION_OPS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "fraction-ops",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: adding, subtracting, multiplying and dividing fractions, including improper fractions and mixed numbers",
    level: "Key Stage 2 to Key Stage 3",
    note: "Objective phrased against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Add and subtract fractions with different bottoms. Rewrite them to a common denominator first. Say why the tops cannot be added until the sizes match.",
      evidence:
        "The learner rewrites one third and one quarter as four twelfths and three twelfths, gives seven twelfths, and says that the sizes had to match before the counts could be added.",
    },
    {
      statement:
        "Multiply two positive proper fractions. A proper fraction has a top smaller than its bottom. Read the multiplication as of a quantity. Say why the answer is smaller than either fraction. Then say why a factor above one makes it larger.",
      evidence:
        "The learner works out two thirds of three fifths as six fifteenths, simplifies it to two fifths, and explains that a part of a part is smaller. They also compute three halves times eight thirds as four and explain that the factor above one makes the product larger than eight thirds.",
    },
    {
      statement:
        "Divide by a fraction. Ask how many of the divisor fit. Use that to say why you flip the second fraction and multiply.",
      evidence:
        "The learner answers two thirds divided by one sixth as 4, saying four sixths fit into two thirds, and confirms it with two thirds multiplied by six over one.",
    },
    {
      statement:
        "Change a mixed number to an improper fraction. A mixed number is a whole number and a fraction. An improper fraction has a top at least as big as its bottom. Change mixed numbers before you add, subtract, multiply or divide.",
      evidence:
        "The learner converts 2 3/4 to 11/4, adds 1 1/2 as 6/4 to get 17/4 = 4 1/4, and explains why the whole parts cannot simply be combined with an improper fraction part and left there.",
    },
  ],

  priorKnowledge: {
    // ONLY WHAT THE GENOME DECLARES.
    //
    // This lesson first listed `multiplication` here, because multiplying the
    // counts is what section three asks a learner to do. The gate refused it:
    // `fraction-ops` declares `fractions`, so any prior knowledge has to be a
    // transitive DECLARED prerequisite, and inventing one makes the page's
    // assumptions disagree with the path that delivered the learner. It is the
    // rule the mandate sets, enforced in code — so the multiplication reading is
    // TAUGHT inside the lesson ("a part of a part") rather than asserted before it.
    conceptIds: ["fractions"],
    check: [
      {
        id: "f1",
        question: "What does the 4 in three quarters tell you?",
        answer: "That the whole is cut into four equal parts, and each part is a quarter.",
        targets: ["fractions"],
      },
      {
        id: "f2",
        question: "Are one half and three sixths the same amount?",
        answer: "Yes, because multiplying the top and bottom by three changes the way it is written, not what it is worth.",
        targets: ["fractions"],
      },
    ],
  },

  introduction: {
    hook:
      "A recipe asks for two thirds of a cup. The jug is marked in twelfths. Nothing is wrong. Two thirds is not a different amount in twelfths. It is the same amount in a different size of part. Most fraction mistakes are about the size of the part. They are not about the arithmetic.",
    why:
      "The denominator names how big one part is. The numerator counts how many parts you have. You can add counts only when the sizes match. Three metres plus four metres is seven metres. Three metres plus four centimetres is not seven of anything yet. Fractions work the same way. Once you see that, the four operations follow. They stop being rules to remember.",
  },

  explanation: [
    {
      heading: "A denominator is a size",
      paragraphs: [
        "A fraction carries two pieces of information. The bottom number, called the denominator, says how big one part is. Quarters are bigger than sixths, because the same whole cuts into fewer pieces. The top number, called the numerator, counts how many parts you have. Three quarters plus one quarter is easy. Both counts use the same size, so four quarters make one whole. One third plus one quarter is not that kind of sum. The parts being counted are different sizes.",
        "Measurement works the same way. Three metres plus four metres is seven metres. Three metres plus four centimetres is not seven of anything until you convert one. A sum like one third plus one quarter must be rewritten first. Until then the counts do not mean the same thing. Seeing that the sizes differ is the hard part. The arithmetic after that is ordinary counting.",
      ],
    },
    {
      heading: "A common denominator changes the names, not the amounts",
      paragraphs: [
        "Multiply the top and the bottom by the same number. The size and the count change together. The value does not change. One third becomes four twelfths when you multiply both numbers by four. The parts are four times smaller. There are four times as many of them. One quarter becomes three twelfths when you multiply both numbers by three. Now both fractions count twelfths. That shared bottom is called a common denominator.",
        "Any common multiple will do. The lowest common multiple keeps the numbers small. It is the smallest number that both bottoms divide into. Twelve serves thirds and quarters. Twenty-four also works, but you must simplify at the end. Subtraction needs the same rewriting. Taking away a count of parts needs the parts to be the same size. Never add the bottoms together. Two sizes added make a size that belongs to neither fraction.",
      ],
    },
    {
      heading: "Multiplying means of. Dividing means how many fit.",
      paragraphs: [
        "Two thirds of three fifths means a part of a part. Both are proper fractions, so the answer must be smaller than either one. Multiply the counts, and multiply the sizes. Six fifteenths simplifies to two fifths. The picture is a rectangle cut into five columns and three rows. Two columns and three rows are shaded. That overlap is six fifteenths. Reading it as of shows why the answer can be small. Half of a half is a quarter, not one. The rule has a condition. If either factor is above one, the product is larger than the other factor. Three halves times eight thirds is four. Four is larger than eight thirds. Three halves means one and a half copies, not a part.",
        "Division asks a different question. How many of the divisor fit inside the dividend? Two thirds divided by one sixth asks how many sixths fit in two thirds. The answer is four, because two thirds is four sixths. That is why flipping the second fraction and multiplying gives the same count. Flipping is called multiplying by the reciprocal. Multiplying by six over one counts sixths directly. Dividing by a fraction below one gives an answer larger than the dividend. Check that before you trust the arithmetic.",
      ],
    },
    {
      heading: "A mixed number and an improper fraction name the same amount",
      paragraphs: [
        "Two and three quarters means two wholes plus three quarters. That is a mixed number. Each whole is four quarters. Two wholes are eight quarters. Eight quarters plus three quarters is eleven quarters. That is an improper fraction. The top is bigger than the bottom. The mixed form shows the size at a glance. The improper form gives one count of one part size. The four operations need that. Neither form is more correct. Changing between them does not change the number.",
        "Add two and three quarters to one and a half. Change both first. Two and three quarters is eleven quarters. One and a half is three halves, which is six quarters. The sum is seventeen quarters. Sixteen quarters make four wholes. One quarter is left. So the answer is four and a quarter. Adding the wholes and the fractions separately gives three and five quarters. That is also four and a quarter, but only after you change the five quarters. Stopping at three and five quarters leaves an improper fraction inside a mixed number.",
        "Multiplication and division also start from the improper form. One and a half times two and two thirds is three halves times eight thirds. That is twenty-four sixths, or four. Multiplying the wholes and the fractions separately gives two and one third. That is not four. A mixed number is one number. You cannot multiply its parts on their own.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "Both fractions are rewritten in twelfths: one third is four twelfths and one quarter is three twelfths. The equation shows the parts are now the same size, so four twelfths plus three twelfths is seven twelfths.",
      notation: "1/3 + 1/4 = 4/12 + 3/12 = 7/12",
      caption:
        "Each top and bottom was multiplied by the same number. The values did not change. Only the size of the parts changed.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "A rectangle is cut into five columns and three rows, with three columns and two rows shaded. The overlap shows six fifteenths of the whole, which simplifies to two fifths.",
      notation: "2/3 × 3/5 = 6/15 = 2/5",
      caption:
        "The overlap is the part of a part. The grid shows why the counts multiply. It is two of the three rows, inside three of the five columns.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body: "The number line marks two thirds in sixths: each third is two sixths, so two thirds is four sixths. The line shows four sixths fit into two thirds, so the division answer is four.",
      notation: "2/3 ÷ 1/6 = 4",
      caption:
        "Count the sixths up to two thirds. There are four. That is the division answered as a question about fit. You do not need to flip anything.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 1,
          ticks: [
            { value: 0, label: "0" },
            { value: 1 / 6, label: "1/6" },
            { value: 2 / 6, label: "2/6" },
            { value: 3 / 6, label: "3/6" },
            { value: 4 / 6, label: "4/6" },
            { value: 5 / 6, label: "5/6" },
            { value: 1, label: "1" },
          ],
          marks: [{ value: 2 / 3, label: "2/3" }],
          jump: { from: 0, to: 2 / 3, label: "four sixths" },
        },
        caption:
          "The arrow counts sixths from 0 to 2/3. Four of them fit exactly. The mark at 2/3 lands on the fourth tick. So the count answers 2/3 ÷ 1/6. You measure the distance. You do not flip anything.",
      },
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Work out 1/3 + 1/4.",
      steps: [
        {
          move: "The part sizes differ. Thirds and quarters cannot be counted together.",
          why:
            "The counts only mean something when the sizes match. Rewrite the sum before you add.",
        },
        {
          move: "Rewrite both in twelfths. 1/3 = 4/12, after multiplying the top and bottom by 4. 1/4 = 3/12, after multiplying by 3.",
          why:
            "The same factor changes the size and the count together. The value is unchanged.",
        },
        {
          move: "Add the counts of twelfths. 4/12 + 3/12 = 7/12. Check that the answer sits between one third and one half.",
          why:
            "Twelfths are now the same size, so this is ordinary addition. The estimate confirms the size of the result.",
        },
      ],
      answer: "7/12",
    },
    {
      id: "w2",
      prompt: "Work out 2/3 ÷ 1/6, and explain why the answer is larger than 2/3.",
      steps: [
        {
          move: "Read the division as a question. How many sixths fit inside two thirds?",
          why:
            "The fit reading turns a rule into a count. It shows what the answer measures before you move any symbols.",
        },
        {
          move: "Rewrite two thirds in sixths. 2/3 = 4/6, because each third is two sixths.",
          why:
            "A common denominator makes the counts comparable. It does the same job as when you add.",
        },
        {
          move: "Count them. Four sixths fit, so the answer is 4. Confirm it with 2/3 × 6/1 = 12/3 = 4.",
          why:
            "Flipping the divisor multiplies by the number of sixths in one whole. That is the same count, reached directly.",
        },
      ],
      answer: "4",
    },
    {
      id: "w3",
      prompt: "Work out 3 1/3 + 2 1/2.",
      steps: [
        {
          move: "Change both mixed numbers to improper fractions. 3 1/3 = 10/3 and 2 1/2 = 5/2.",
          why:
            "Each whole adds the same bottom as the fraction part. Three wholes are nine thirds. Two wholes are four halves. One count of each part size makes the addition possible.",
        },
        {
          move: "Use a common denominator of six. 10/3 = 20/6 and 5/2 = 15/6. The sum is 35/6.",
          why:
            "Thirds and halves are different sizes. You can add only counts of the same size. Six is the smallest number both bottoms divide into.",
        },
        {
          move: "Change 35/6 back to a mixed number. 35 ÷ 6 = 5 remainder 5. The answer is 5 5/6.",
          why:
            "Six sixths make one whole. Thirty-six sixths would be six wholes. Thirty-five sixths is five wholes and five sixths. That is the same amount in the form the question used.",
        },
      ],
      answer: "5 5/6",
    },
    {
      id: "w4",
      prompt:
        "Compare two products: 2/3 × 3/5 and 3/2 × 8/3. Say which is bigger before you calculate. Then calculate both, and explain the difference.",
      steps: [
        {
          move:
            "Look at the factors first. In 2/3 × 3/5 both are proper fractions below one. In 3/2 × 8/3 the factor 3/2 is above one.",
          why:
            "The size rule depends on the factors, not on the word multiplication. A proper fraction takes a part. A factor above one takes more than one whole copy.",
        },
        {
          move:
            "For 2/3 × 3/5, multiply the counts and the sizes. 2 × 3 over 3 × 5 gives 6/15. That simplifies to 2/5. It is below both 2/3 and 3/5.",
          why:
            "Two thirds of three fifths is a part of three fifths. That part is also below two thirds, because three fifths is below one. Both comparisons hold when both factors are below one.",
        },
        {
          move:
            "For 3/2 × 8/3, multiply. 3 × 8 over 2 × 3 gives 24/6, which is 4. This is larger than 8/3, not smaller.",
          why:
            "Three halves is one and a half. One and a half copies of eight thirds must be more than eight thirds. The product is not a part of a part here.",
        },
        {
          move:
            "State the rule with its condition. Two positive proper fractions multiply to a product smaller than either factor. A factor above one can make the product larger.",
          why:
            "The condition is part of the rule. Saying multiplication always makes fractions smaller would contradict the second product. Then a learner cannot tell which answer to trust.",
        },
      ],
      answer: "2/3 × 3/5 = 2/5, below both factors; 3/2 × 8/3 = 4, above 8/3",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Add the tops and the bottoms: one third plus one quarter is two sevenths.",
      whyItFails:
        "The denominator names the size of a part. Adding the bottoms invents a size, one seventh, that is smaller than both parts. A sum of two positive fractions must be larger than either one. Two sevenths is smaller than one third. So the answer cannot be right. The counts were added while the sizes were different. Counting does not allow that.",
      correction:
        "Rewrite both fractions to a common denominator first. Then add only the numerators. One third and one quarter become four twelfths and three twelfths. Those add to seven twelfths.",
      contrast: {
        wrong: "1/3 + 1/4 = 2/7, adding the numerators and the denominators",
        right: "1/3 + 1/4 = 4/12 + 3/12 = 7/12, counting twelfths",
      },
    },
    {
      id: "m2",
            belief:
        "Divide the tops and the bottoms too. Two thirds divided by one sixth is two eighteenths.",
      whyItFails:
        "That calculation answers a different question. It takes two eighteenths of the first fraction. It does not count how many sixths fit in it. Two thirds holds four sixths. The answer must be larger than two thirds, because the divisor is below one. Two eighteenths is smaller than both numbers in the question. That is the sign that the operation was read wrongly.",
      correction:
        "Read the division as how many of the divisor fit. Count them on a common denominator. Or flip the divisor and multiply. Two thirds times six over one gives four.",
      contrast: {
        wrong: "2/3 ÷ 1/6 = 2/18, dividing the tops and the bottoms",
        right: "2/3 ÷ 1/6 = 4, because four sixths fit into two thirds",
      },
    },
    {
      id: "m3",
      belief: "Multiply the whole parts, then the fraction parts. So 1 1/2 × 2 2/3 = 2 1/3.",
      whyItFails:
        "A mixed number is one number. It is not a whole number plus a separate fraction to multiply on its own. One and a half is three halves. Two and two thirds is eight thirds. Their product is twenty-four sixths, which is four. Multiplying one by two, and one half by two thirds, gives two and one third. That is much smaller, because most of each factor was left out.",
      correction:
        "Change every mixed number to an improper fraction first. Then multiply the tops and the bottoms. Simplify. Change back only if the question asks for a mixed number.",
      contrast: {
        wrong: "1 1/2 × 2 2/3 = 2 1/3, multiplying wholes and fractions separately",
        right: "1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Work out 1/2 + 1/5.",
      hint: "Halves and fifths are different sizes; find a size both can be written in.",
      answer: "7/10, because one half is five tenths and one fifth is two tenths",
      feedback: {
        correct: "Both fractions were rewritten to tenths before any counts were added.",
        incorrect:
          "Ten serves both halves and fifths: one half is five tenths and one fifth is two tenths, so the total is seven tenths.",
      },
    },
    {
      id: "p2",
      prompt: "Work out 2/3 × 3/4.",
      hint: "Read it as two thirds OF three quarters, so the answer must be smaller than both.",
      answer: "1/2, because six twelfths simplifies to one half",
      feedback: {
        correct: "The counts multiplied and the result was simplified, and the size was checked against both fractions.",
        incorrect:
          "Multiplying the counts gives six twelfths, which simplifies to one half, and a half is smaller than both fractions.",
      },
    },
    {
      id: "p3",
      prompt: "Work out 3/4 ÷ 1/8.",
      hint: "Ask how many eighths fit inside three quarters.",
      answer: "6, because three quarters is six eighths",
      feedback: {
        correct: "The division was answered as a count of eighths, so the rule was not needed.",
        incorrect:
          "Each quarter holds two eighths, so three quarters holds six, and six eighths is the whole of three quarters.",
      },
    },
    {
      id: "p4",
      prompt: "Work out 2 1/4 × 1 1/3.",
      hint: "Convert both mixed numbers to improper fractions before multiplying. Two and a quarter is nine quarters, and one and a third is four thirds.",
      answer: "3, because 9/4 × 4/3 = 36/12 = 3",
      feedback: {
        correct:
          "Both mixed numbers were converted first, so the whole parts could not be multiplied separately by mistake.",
        incorrect:
          "Two and a quarter is 9/4 and one and a third is 4/3. Multiplying gives 36/12, which simplifies to 3; multiplying the whole parts and fraction parts separately gives 2 1/12 and is not the same number.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Work out 2/5 + 1/2.",
      modelAnswer: "9/10",
      marking: [
        "Rewrites both fractions to a common denominator of ten rather than adding the numerators and denominators.",
        "Gives nine tenths, which is larger than a half as it must be.",
      ],
      check: { accepted: ["9/10", "0.9"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner writes one third plus one quarter equals two sevenths and says they added the tops and the bottoms. Explain why that answer cannot be right, then give the correct sum.",
      modelAnswer:
        "Adding the denominators adds two part sizes, which produces a part size of one seventh that belongs to neither fraction. A sum of two positive fractions must be larger than either addend, and two sevenths is smaller than one third, so it fails a check that needs no arithmetic. The fractions must first be written in the same size of part: one third is four twelfths and one quarter is three twelfths, which add to seven twelfths.",
      marking: [
        "States that the denominators name part sizes and cannot be added.",
        "Uses the size check: the sum must exceed either fraction.",
        "Rewrites both fractions in twelfths and gives seven twelfths.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Work out 4 1/5 − 2 3/4. Give your answer as a mixed number.",
      modelAnswer: "1 9/20",
      marking: [
        "Converts both mixed numbers to improper fractions: 21/5 and 11/4.",
        "Uses a common denominator of 20 and subtracts 55/20 from 84/20 to get 29/20.",
        "Converts 29/20 back to 1 9/20.",
      ],
      check: { accepted: ["1 9/20", "29/20", "1.45"] },
    },
    {
      id: "a4",
      kind: "structured",
      prompt:
        "A baker has 3 3/4 kg of flour. Each full batch of cakes uses 2/3 kg. Work out the number of full batches. Find how much flour is left over.",
      modelAnswer:
        "3 3/4 = 15/4. Dividing by 2/3 is the same as multiplying by 3/2: 15/4 × 3/2 = 45/8 = 5 5/8. So 5 full batches can be made. Five batches use 5 × 2/3 = 10/3 kg. The flour left is 15/4 − 10/3 = 45/12 − 40/12 = 5/12 kg. The 5/8 in 5 5/8 is five eighths of a batch, not five eighths of a kilogram.",
      marking: [
        "Converts 3 3/4 to the improper fraction 15/4 (M1).",
        "Replaces division by 2/3 with multiplication by its reciprocal 3/2, or uses an equivalent common-denominator division (M1).",
        "Gives 45/8 or 5 5/8 (A1).",
        "Interprets the quotient as 5 full batches (A1).",
        "Finds the remaining mass as 5/12 kg, distinguishing it from the fractional part of the batch count (A1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Write 3 3/4 as an improper fraction.",
            marks: 1,
            answer: 3.75,
            accepted: ["15/4", "3.75"],
            explanation:
              "Three whole ones are twelve quarters, and the extra three quarters make fifteen quarters. So 3 3/4 = 15/4. The denominator stays four because the pieces are still quarters.",
          },
          {
            id: "b",
            prompt:
              "Work out 3 3/4 ÷ 2/3. Show your working and give the answer as a mixed number.",
            marks: 2,
            answer: 5.625,
            accepted: ["45/8", "5 5/8", "5.625"],
            method: {
              id: "b:M1",
              marks: 1,
              prompt: "Show the division changed into a multiplication by the reciprocal, or an equivalent common-denominator division.",
              accept: [
                "15/4 × 3/2",
                "15/4 * 3/2",
                "15/4 ÷ 2/3",
                "45/12 ÷ 8/12",
                "45/12 / 8/12",
                "45 ÷ 8",
                "3 3/4 ÷ 2/3",
              ],
              label: "a correct division by 2/3 (multiplying by 3/2 or dividing eighths into twelfths)",
            },
            explanation:
              "15/4 ÷ 2/3 means how many two-thirds fit into fifteen quarters. Dividing by a fraction is multiplying by its reciprocal: 15/4 × 3/2 = 45/8. Forty-five eighths is five whole ones and five eighths, so 5 5/8. A common-denominator method gives the same count: 45/12 ÷ 8/12 = 45 ÷ 8 = 5 5/8. The reciprocal is 3/2, not 2/3: the question is not asking for two thirds of the flour.",
          },
          {
            id: "c",
            prompt: "How many FULL batches can the baker make?",
            marks: 1,
            answer: 5,
            accepted: ["5", "5 batches", "five"],
            explanation:
              "The division gives 5 5/8 batches. Five full batches use 5 × 2/3 = 10/3 = 3 1/3 kg, and the remaining flour is not enough for another 2/3 kg batch. So the baker can make 5 full batches. The fractional part of the quotient is a fraction of a batch, not a number of kilograms.",
          },
          {
            id: "d",
            prompt:
              "How much flour is left over? Give your answer in kilograms.",
            marks: 1,
            answer: 5 / 12,
            tolerance: { abs: 0.0001 },
            accepted: ["5/12", "5/12 kg", "5/12kg", "0.4167", "0.417"],
            unit: "kg",
            explanation:
              "Five batches use 5 × 2/3 = 10/3 kg. Subtract that from the flour the baker started with: 15/4 − 10/3 = 45/12 − 40/12 = 5/12 kg. The 5/8 in 5 5/8 is five eighths of a batch, not five eighths of a kilogram. One batch is 2/3 kg, so the leftover part is 5/8 × 2/3 = 5/12 kg, which agrees with the subtraction.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "structured",
      prompt:
        "Work out 2 1/3 × 3/4. Show your working. Give your answer as a mixed number in its simplest form.",
      modelAnswer:
        "2 1/3 = 7/3. Multiplying the numerators and the denominators gives 7/3 × 3/4 = 21/12. The common factor of 3 cancels: 21/12 = 7/4, which is 1 3/4. The answer is larger than 3/4, as multiplying by a number greater than one must be, and smaller than 2 1/3, as multiplying by a number less than one must be.",
      marking: [
        "Converts 2 1/3 to the improper fraction 7/3 (M1).",
        "Multiplies the numerators and the denominators, then simplifies 21/12 to 7/4 or 1 3/4 (A1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Write 2 1/3 as an improper fraction.",
            marks: 1,
            answer: 7 / 3,
            tolerance: { abs: 0.0001 },
            accepted: ["7/3", "2.3333", "2.333"],
            explanation:
              "Two whole ones are six thirds, because each whole contains three thirds. Add the extra third: six thirds plus one third is seven thirds, so 2 1/3 = 7/3. The denominator stays three because the pieces are still thirds.",
          },
          {
            id: "b",
            prompt:
              "Work out 2 1/3 × 3/4. Give your answer as a mixed number in its simplest form.",
            marks: 1,
            answer: 1.75,
            accepted: ["7/4", "1 3/4", "1.75"],
            explanation:
              "Use the improper fraction: 7/3 × 3/4 = 21/12. Both 21 and 12 divide by three, so 21/12 = 7/4. Seven quarters is one whole and three quarters, written 1 3/4. The three in the numerator and the three in the denominator cancel before multiplying, which is the same simplification done earlier.",
          },
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A baker has 4 cups of flour and each loaf needs 2/3 of a cup. A pupil works out 4 × 2/3 = 8/3 and says they can bake two and a bit loaves. Give the correct number of loaves. Explain which operation the question asked for.",
      whyItTransfers:
        "The learner has to decide whether the situation is a part-of or a how-many-fit question, then choose the operation that matches. The arithmetic in both readings is easy; the reading is the concept, and it is invisible in a bare calculation.",
      answer:
        "Six loaves, because 4 ÷ 2/3 = 4 × 3/2 = 12/2 = 6: the question asks how many two-thirds fit into four cups, so it is a division. Multiplying gives the amount of flour used by two and two thirds loaves, which is the wrong direction — it answers how much, not how many.",
      marking: [
        "Gives 6 loaves.",
        "Writes the division 4 ÷ 2/3 and evaluates it, or counts two-thirds up to four.",
        "Explains that multiplication would answer how much flour is used, not how many loaves fit.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Work out 1/4 + 1/8.",
      answer: "3/8, because one quarter is two eighths and one eighth more makes three.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Work out 3/5 × 5/6.",
      answer: "1/2, because fifteen thirtieths simplifies to one half.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Work out 5/6 − 1/3, and explain why sixths are a useful common denominator.",
      answer:
        "1/2. One third is two sixths, and five sixths minus two sixths is three sixths, which simplifies to one half. Sixths work because the existing denominator is already a multiple of three.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Convert 3 2/5 to an improper fraction, then multiply it by 5/17 and simplify.",
      answer:
        "3 2/5 = 17/5. Multiplying by 5/17 gives 85/85, which is 1. Converting first exposed the common factor 17 and 5.",
      when: "month-later",
    },
  ],

  summary: [
    "The denominator names the size of a part. The numerator counts those parts.",
    "Add or subtract only when the sizes match. Rewrite to a common denominator first.",
    "Multiplying two proper fractions finds a part of a part. The product is smaller than either factor. A factor above one can make it larger.",
    "Dividing asks how many of the divisor fit. That is why flipping the divisor and multiplying gives the same count.",
    "A mixed number is a whole plus a fraction. Change it to an improper fraction before you add, subtract, multiply or divide.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Each fraction is read as a count and a size in words as well as in notation, so a denominator is never heard as a second number to add.",
    },
    {
      need: "dyslexia",
      alternative:
        "The common denominator step is written as two separate lines before the sum, so the rewriting and the adding are never on one crowded line.",
    },
    {
      need: "motor",
      alternative:
        "The answer can be entered as a numerator and a denominator separately, so no stacked fraction has to be drawn in a single field.",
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
