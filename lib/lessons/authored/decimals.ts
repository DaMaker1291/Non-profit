import type { AuthoredLesson } from "../../lesson-contract";

// Foundation batch 4, concept 1 — place value continued to the right of the point.
//
// WHY THIS IS THE FIRST OF THE SIX. Decimals are not a new system: they are the
// same columns place value already established, extended to the right, where each
// column is worth a tenth of the one on its left. A learner who meets this as
// "numbers with a dot in them" meets a second, unrelated system on top of the
// first, and every comparison after that is guesswork.
export const MATHS_DECIMALS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "decimals",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: decimals and decimal place value",
    level: "Key Stage 3 to GCSE Higher",
    note: "Objective phrased against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Say what a digit after the decimal point is worth. Compare two decimals by their first different column, not by how many digits they have.",
      evidence:
        "Given 0.45 and 0.5, the learner says 0.5 is larger because the tenths column holds 5 against 4, and does not argue from 45 being greater than 5.",
    },
    {
      statement: "Write a decimal as a fraction over ten, a hundred or a thousand. Turn that fraction back into a decimal.",
      evidence:
        "The learner writes 0.07 as seven hundredths and writes three tenths as 0.3, naming the denominator from the column the digit sits in.",
    },
    {
      statement: "Multiply two decimals. Place the point by thinking about how big the answer should be.",
      evidence:
        "The learner works out 0.3 multiplied by 0.2 as 0.06 and says the answer is smaller than both factors, because two tenths of three tenths is six hundredths.",
    },
    {
      statement:
        "Turn a recurring decimal into a fraction. Use the denominator to say whether a fraction terminates or recurs.",
      evidence:
        "The learner converts 0.272727... to 3/11 by subtracting a shifted copy, and says that 5/12 must recur because 12 has a prime factor of 3 as well as 2.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "fractions", "division"],
    check: [
      {
        id: "d1",
        question: "In the number 452, what is the 4 worth, and why?",
        answer:
          "Four hundred, because it sits in the hundreds column: a digit is worth its face value times the column it occupies.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "What happens to a digit's value when it moves one column to the left?",
        answer:
          "It becomes worth ten times as much, because every column is ten of the column on its right.",
        targets: ["place-value"],
      },
      {
        id: "d3",
        question: "What is three tenths written as a fraction, and what is one quarter written as a decimal?",
        answer:
          "Three tenths is 3/10 and one quarter is 0.25. The lesson converts between fractions and decimals throughout. If either conversion is not secure, read the fractions and decimals sections of the prerequisite lessons before continuing.",
        targets: ["fractions"],
      },
      {
        id: "d4",
        question: "What is 5 divided by 12, as a decimal?",
        answer:
          "0.41666..., with the 6 repeating. The lesson derives this division and then reverses it. If the long division is not secure, work through 5 ÷ 12 one digit at a time, carrying each remainder, before the recurring-decimal section.",
        targets: ["division"],
      },
    ],
  },

  introduction: {
    hook:
      "Two runners' times are printed. One is 10.9 seconds. The other is 10.45 seconds. The time with more digits, 10.45, is the faster one. Forty-five hundredths is less than nine tenths. Counting the digits tells you the opposite.",
    why:
      "A decimal is not a whole number with a dot on the end. It is the same row of columns you already know. They carry on past the ones. The decimal point only marks where the ones column stops. Once you see that, comparing decimals means comparing columns. Multiplying them means counting columns. This lesson also uses fractions and division. The last two opening questions check that ground. If either is missing, use the fractions or division lesson first.",
  },

  explanation: [
    {
      heading: "The point marks where the ones stop",
      paragraphs: [
        "Columns left of the point count wholes: ones, tens, hundreds. Each column is ten times the one on its right. The columns to the right carry on the same pattern. This is place value, carried past the point. The dot is the decimal point. It separates the ones column from the tenths. The first column counts tenths. The next counts hundredths. Each is a tenth of the column on its left. So a decimal is one row of columns. It is not two numbers joined by a dot.",
        "That is why 0.3 reads as three tenths. It is not just zero point three. The name should say which column the digit sits in. The 3 sits in the tenths column. So it counts three of them. Three tenths is the same amount as the fraction three over ten. The digit has not changed its meaning. It is still a count. What changed is the size of the thing counted. The top number of a fraction is the numerator. The bottom number is the denominator.",
      ],
    },
    {
      heading: "A zero at the end is silent",
      paragraphs: [
        "A zero at the end of a decimal changes nothing. It counts zero hundredths or zero thousandths. So 0.50 and 0.5 are the same number. 2.700 is 2.7. The extra zero can help when both numbers must show the same columns. It is useful when you add. It never changes the value.",
        "A zero between the point and a digit does the opposite job. In 0.05 the zero fills the tenths column. That column is empty. The 5 counts hundredths, so it is five hundredths. Remove that zero and you get 0.5. That is five tenths, ten times larger. The inner zero holds a column open. The zero in 3,040 does the same.",
      ],
    },
    {
      heading: "Multiply the digits, then count the columns",
      paragraphs: [
        "To multiply two decimals, multiply the digits as whole numbers. Then decide where the point goes. Three tenths times two tenths asks for two tenths of three tenths. Three times two is six. A tenth of a tenth is a hundredth. So the answer is six hundredths, 0.06. The answer has as many decimal places as the two factors together.",
        "The answer is smaller than both factors. That surprises learners who expect multiplication to grow a number. Multiplication grows a number only when the multiplier is more than one. A multiplier below one takes a part of the amount. Half of a half is a quarter. Two tenths of three tenths is less than three tenths. Check that direction to catch a misplaced point.",
      ],
    },
    {
      heading: "Some fractions do not terminate",
      paragraphs: [
        "Divide 1 by 3. The remainder is 1 every time. Ten divided by 3 is 3, remainder 1. Then the same division happens again. So the 3 repeats for ever. We write 0.333... or put a dot over the 3. A decimal that stops is terminating. A decimal that repeats for ever is recurring. The dots are not a sign of an approximate answer. They show that a block repeats with no end. In the same way 1/6 = 0.1666..., where the 6 repeats. And 1/7 = 0.142857142857..., where the six digits 142857 cycle.",
        "Whether a fraction terminates depends on its denominator. The denominator is the bottom number. A terminating decimal can be written with a denominator of 10, 100 or 1000. Those numbers are built only from the primes 2 and 5. So a fraction in simplest form terminates only in one case. Its denominator must have no prime factors other than 2 and 5. Take 3/8. 8 is 2 cubed, so 3/8 = 0.375, and it terminates. Take 5/12. 12 = 2² × 3. The small 2 is an index. It means 2 multiplied by itself. No power of ten divides by 3. So 5/12 recurs. The factor 3 forces the division to cycle.",
      ],
    },
    {
      heading: "A recurring decimal can become a fraction",
      paragraphs: [
        "The repeating tail makes the conversion possible. Take x = 0.272727... Multiply by 100. That moves the point past one whole block: 100x = 27.272727... Both numbers have the same digits after the point. So subtracting x removes the tail. 99x = 27, and x = 27/99 = 3/11. The multiplier is 10 to the length of the block. A two-digit block needs 100. A one-digit block needs 10.",
        "Sometimes only part of the decimal repeats. Then shift by the length of the whole repeating section first. Take x = 0.41666... . Then 100x = 41.666... and 10x = 4.1666... . Subtracting gives 90x = 37.5. So x = 37.5/90 = 375/900 = 5/12. The same argument settles 0.999... . 10x = 9.999..., so 9x = 9 and x = 1. A decimal that repeats is still a rational number. Rational means one integer over another. Going on for ever does not mean having no fraction. It means the same block comes again and again.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "The table shows each decimal and fraction names one amount: nought point three is three tenths, nought point zero seven is seven hundredths, and nought point two five is twenty-five hundredths. The denominator comes from the column: tenths or hundredths.",
      notation: "0.3 = 3/10   0.07 = 7/100   0.25 = 25/100",
      caption:
        "One decimal place means tenths. Two mean hundredths. The denominator is chosen by the column, not by the digit.",
    },
    {
      id: "r2",
      kind: "maths.number-line",
      body: "The number line compares nine hundredths with ten hundredths. Nine hundredths sits to the left of ten hundredths, because the tenths column decides: zero tenths is less than one tenth.",
      notation: "0.09 — 0.10",
      caption:
        "Nine hundredths is to the left of ten hundredths. The digits 9 and 1 mislead. The tenths column decides: 0 against 1.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0.08,
          max: 0.11,
          ticks: [
            { value: 0.08, label: "0.08" },
            { value: 0.11, label: "0.11" },
          ],
          marks: [
            { value: 0.09, label: "0.09" },
            { value: 0.10, label: "0.10" },
          ],
        },
        caption:
          "Nine hundredths sits one hundredth to the left of ten hundredths. The scale shows how small the gap is. Yet 9 and 1 look far apart. The tenths column decides, not the digits.",
      },
    },
    {
      id: "r3",
      kind: "maths.area-model",
      body:
        "A square is cut into one hundred equal cells. The picture shows three tenths of the square (thirty cells) and two tenths of that band (six cells), so the product is six hundredths.",
      notation: "0.3 × 0.2 = 0.06",
      caption:
        "Six cells out of a hundred is six hundredths. The picture shows why tenths times tenths land in the hundredths column.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body: "Three divisions never reach a remainder of zero, so the digits repeat: one third is nought point three repeating, one sixth is nought point one six repeating, and one seventh repeats one four two eight five seven. The dots or ellipsis mark the repeating block.",
      notation: "1/3 = 0.333...   1/6 = 0.1666...   1/7 = 0.142857142857...",
      caption:
        "The dots or the ellipsis mark the block that repeats. The length of the block decides what to multiply by. That is how you convert back to a fraction.",
    },
    {
      id: "r5",
      kind: "maths.expression",
      body: "x is the repeating decimal nought point two seven repeating, a number with no unit. The equation shows that multiplying by 100 lines up two copies of the repeating block; subtracting leaves 99x = 27, so x = 27/99 = 3/11.",
      notation: "x = 0.272727...   100x = 27.272727...   99x = 27   x = 27/99 = 3/11",
      caption:
        "Multiplying by 100 lines up two copies of the repeating block. Subtracting leaves a whole-number equation with no decimal tail.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Which is larger, 0.09 or 0.1? Explain your answer.",
      steps: [
        {
          move: "Write both numbers with the same number of decimal places. Now the columns line up.",
          why:
            "Comparing works column by column. Columns line up only when both numbers show the same columns. Writing 0.1 as 0.10 puts a digit in the hundredths column.",
        },
        {
          move: "Compare the tenths column first: 0 against 1.",
          why:
            "The highest column that differs settles the comparison. A tenth is worth more than any number of hundredths below it. Here it decides the answer at once.",
        },
        {
          move: "So 0.1 is larger. Check it with an amount you know.",
          why:
            "Ten hundredths is one tenth, which is ten pence against the nine pence of 0.09. The money check agrees with the columns. That makes the conclusion trustworthy.",
        },
      ],
      answer: "0.1 is larger, because its tenths column holds one against zero",
    },
    {
      id: "w2",
      prompt: "Work out 0.4 multiplied by 0.3.",
      steps: [
        {
          move: "Multiply the digits as if the points were not there. Four times three is twelve.",
          why:
            "The digits behave as they do in whole-number multiplication. Only the point is in question. Do the digits first, then place the point.",
        },
        {
          move: "Count the decimal places. One in 0.4 and one in 0.3, so the answer needs two.",
          why:
            "A tenth times a tenth gives a hundredth. Each decimal place in a factor adds one place to the answer. Two places in total here.",
        },
        {
          move: "Place the point to make 0.12. Then check the size against the factors.",
          why:
            "Three tenths of four tenths should be a small part of 0.4. 0.12 is a bit less than half of it. A wrong point gives 1.2, which is larger than both factors. That is impossible.",
        },
      ],
      answer: "0.12",
    },
    {
      id: "w3",
      prompt: "Write 0.41666... as a fraction in its simplest form.",
      steps: [
        {
          move: "Let x = 0.41666... and multiply by 100. So 100x = 41.666... .",
          why:
            "The repeating block is the single digit 6. The first digit after the point, 4, does not repeat. Multiplying by 100 moves the point past the 4 and the first 6. In 100x the repeating tail starts at once.",
        },
        {
          move: "Also multiply by 10: 10x = 4.1666... .",
          why:
            "Both shifted copies must have the same repeating tail. Then subtracting one from the other cancels it. 10x is shifted one place, which lines the tails up.",
        },
        {
          move: "Subtract: 90x = 37.5. So x = 37.5/90 = 375/900 = 5/12.",
          why:
            "41.666... minus 4.1666... is 37.5. Multiply the top and bottom by 10 to clear the decimal. Divide both by 75 to simplify. The answer is less than 1 and close to 0.4, which matches.",
        },
      ],
      answer: "5/12",
    },
    {
      id: "w4",
      prompt: "Write 5/12 as a decimal, and say whether it terminates or recurs.",
      steps: [
        {
          move: "Divide 5 by 12 with long division. Keep the remainders.",
          why:
            "A decimal is the result of division. Long division shows why a decimal stops or cycles. 50 divided by 12 is 4 remainder 2. Bring down a zero to make 20. 20 divided by 12 is 1 remainder 8.",
        },
        {
          move: "Keep going. 80 divided by 12 is 6 remainder 8. The remainder 8 has appeared before.",
          why:
            "Once a remainder repeats, every digit after it must repeat. The same division is happening again. The decimal does not stop. It cycles: 0.41666... .",
        },
        {
          move: "So 5/12 = 0.41666..., which recurs. Check the denominator. 12 = 2² × 3.",
          why:
            "A terminating decimal needs a denominator built only from 2s and 5s. Those are the only primes in 10, 100 and 1000. The factor 3 is neither. No power of ten is a multiple of 12. So the fraction cannot terminate.",
        },
      ],
      answer: "0.41666..., which recurs",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "0.45 is larger than 0.5, because 45 is larger than 5.",
      whyItFails:
        "The digits are read as whole numbers. That treats both as if they sat in the same column. They do not. 0.45 is forty-five hundredths. 0.5 is fifty hundredths. Fifty is the larger count. Comparing digit strings ignores the columns that give each digit its size.",
      correction:
        "Give both numbers the same number of decimal places. Then compare column by column from the left. As 0.45 and 0.50, the tenths column reads 4 against 5. The question is settled before you reach the hundredths.",
      contrast: {
        wrong: "0.45 is bigger than 0.5 because 45 is bigger than 5",
        right: "0.5 is bigger than 0.45, because five tenths is fifty hundredths",
      },
    },
    {
      id: "m2",
      belief: "Multiplying always makes a number bigger. So 0.3 times 0.2 must be more than 0.3.",
      whyItFails:
        "Multiplication grows a number only when the multiplier is more than one. A multiplier below one takes a part of the amount. So the answer must be smaller than the number you started with. If you expect growth, a misplaced point looks reasonable.",
      correction:
        "Read the multiplication as a fraction of an amount: two tenths of three tenths. A tenth of three tenths is three hundredths. Two of them is six hundredths, which is smaller than three tenths. The estimate gives the size before you place the point.",
      contrast: {
        wrong: "0.3 × 0.2 = 0.6, because three times two is six",
        right: "0.3 × 0.2 = 0.06, because tenths times tenths are hundredths",
      },
    },
    {
      id: "m3",
      belief: "0.999... is less than 1, because it begins with 0 and never reaches 1.",
      whyItFails:
        "The notation does not describe a process that stops just short of 1. It names the single number that the sequence 0.9, 0.99, 0.999, ... approaches. Let x = 0.999... . Then 10x = 9.999... . Subtracting gives 9x = 9, so x = 1. There is no number between 0.999... and 1. So they are the same number, written two ways.",
      correction:
        "Treat the recurring decimal as a number, not an unfinished sum. Use the subtraction argument. If the two numbers were different, their difference would be positive. Every cut-off copy falls short of 1 by an amount that shrinks below any bound. So no positive difference is left. The algebra makes the equality exact, not approximate.",
      contrast: {
        wrong: "0.999... is just under 1",
        right: "0.999... equals 1",
      },
    },
    {
      id: "m4",
      belief: "A decimal that goes on forever cannot be a fraction. So it must be irrational.",
      whyItFails:
        "Going on for ever is not the same as having no pattern. A recurring decimal repeats a fixed block. The subtraction method turns that block into a fraction: 0.272727... = 3/11. Irrational numbers, such as the square root of 2, neither terminate nor repeat. A recurring decimal is rational by construction.",
      correction:
        "Look for the repeating block. If there is one, multiply by 10 to the block length. Subtract the original number and solve. The result is one integer over another. That makes it rational. Only a decimal with no repeating block can be irrational.",
      contrast: {
        wrong: "0.333... is irrational because it never ends",
        right: "0.333... equals 1/3, so it is rational",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "What is the digit 7 worth in 0.27?",
      hint: "Count the columns to the right of the point: tenths first, then hundredths.",
      answer: "Seven hundredths, because it is in the second column after the point",
      feedback: {
        correct: "You named the column first, and the value followed from it.",
        incorrect: "The 7 is not worth seven tenths. The tenths column holds the 2; the 7 is one column further right.",
      },
    },
    {
      id: "p2",
      prompt: "Which is larger, 0.6 or 0.58?",
      hint: "Write both with two decimal places before you compare anything.",
      answer: "0.6 is larger, because 0.60 has six tenths against five tenths",
      feedback: {
        correct: "Making the places equal turned a digit comparison into a column comparison.",
        incorrect: "Compare the tenths column, not the digits: 6 against 5 settles it before the hundredths matter.",
      },
    },
    {
      id: "p3",
      prompt: "Work out 0.5 multiplied by 0.6. Say whether the answer should be smaller than 0.5.",
      hint: "Multiply five by six first, then decide how many decimal places the answer needs.",
      answer: "0.30, which is smaller than 0.5 because six tenths of it is a part of it",
      feedback: {
        correct: "Two decimal places, and the size check agrees with the digits.",
        incorrect: "Five times six is thirty, and two decimal places gives 0.30: an answer of 3 or 0.3 has the point in the wrong place.",
      },
    },
    {
      id: "p4",
      prompt: "Write 1/6 as a decimal, and say which digit repeats.",
      hint: "Divide 1 by 6 and watch the remainder after the first digit.",
      answer: "0.1666..., so the 6 repeats",
      feedback: {
        correct: "You followed the remainder, which is what makes the repeating digit visible.",
        incorrect: "One divided by six is not 0.16. After the first digit the remainder is 4, and bringing down zero gives 40 divided by 6, which is 6 remainder 4; the 6 repeats.",
      },
    },
    {
      id: "p5",
      prompt: "Write 0.444... as a fraction in its simplest form.",
      hint: "Let x = 0.444..., then multiply by 10 and subtract x.",
      answer: "4/9, because 10x minus x is 9x, and 9x = 4",
      feedback: {
        correct: "The subtraction removed the repeating tail and left a whole-number equation.",
        incorrect: "Multiplying by 10 gives 4.444..., not 4. Subtract the original x as well: 10x minus x is 9x, and the tails cancel to leave 4.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Work out 0.3 multiplied by 0.2 and give a decimal answer.",
      modelAnswer: "0.06",
      marking: [
        "Multiplies the digits to get six.",
        "Gives the answer two decimal places, because each factor has one.",
      ],
      check: { accepted: ["0.06", ".06", "0.060"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner says 0.45 must be larger than 0.5 because 45 is bigger than 5. Explain what is wrong with the reasoning. Show the comparison that settles it.",
      modelAnswer:
        "The reasoning compares the digits as though they were whole numbers in the same column, but they are not: 0.45 is forty-five hundredths and 0.5 is five tenths, which is fifty hundredths. Written with the same number of decimal places, 0.45 and 0.50, the tenths column reads 4 against 5, so 0.5 is the larger number. The digit count is irrelevant; the column is what gives a digit its value.",
      marking: [
        "States that the two numbers' digits sit in different columns.",
        "Converts both to hundredths, or pads 0.5 to 0.50, to compare like with like.",
        "Concludes that 0.5 is larger, consistent with the column comparison.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt:
        "Write 0.272727... as a fraction in its simplest form. Show the subtraction that removes the repeating part.",
      modelAnswer:
        "Let x = 0.272727... . Then 100x = 27.272727..., because multiplying by 100 moves the point past one whole block of two digits. Subtracting x from 100x gives 99x = 27, so x = 27/99 = 3/11. The repeating tail cancels because both numbers have the same digits after the point.",
      marking: [
        "Part (a): 100x − x = 27 (1 mark).",
        "Part (b): writes the fraction 27/99 (1 mark).",
        "Part (b): simplifies 27/99 to 3/11 (1 mark).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Let x = 0.272727... . What is 100x − x?",
            marks: 1,
            answer: 27,
            explanation:
              "100x = 27.272727... and x = 0.272727..., so subtracting gives 27 exactly. The repeating tail is identical in both numbers and cancels.",
          },
          {
            id: "b",
            prompt: "Hence write x as a fraction in its simplest form.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "3/11",
                accept: ["3/11", "3 / 11"],
              },
            ],
            explanation:
              "The subtraction gives 99x = 27, so x = 27/99. Both numbers divide by 9, giving 3/11. The answer is less than 1 and close to 0.27, which matches the original decimal.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "structured",
      prompt:
        "Write 5/12 as a decimal. Use dots or an ellipsis to show the repeating part.",
      modelAnswer:
        "0.41666..., where the 6 repeats. With dot notation, the dot sits over the 6.",
      marking: [
        "Part (a): writes 0.41666... and shows the 6 repeating (1 mark).",
        "Part (b): identifies 6 as the repeating digit (1 mark).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Write 5/12 as a decimal, continuing until a digit repeats.",
            marks: 1,
            response: "short",
            short: [
              {
                id: "a1",
                marks: 1,
                label: "0.41666... with the 6 repeating",
                accept: ["0.41666...", "0.4166...", "0.416 recurring", "0.41 6 recurring"],
              },
            ],
            explanation:
              "Dividing 5 by 12 gives 0.4 with remainder 2, then 0.41 with remainder 8, then 0.416 with remainder 8 again. The remainder 8 repeats, so the digit 6 repeats forever: 0.41666... .",
          },
          {
            id: "b",
            prompt: "Which digit repeats?",
            marks: 1,
            answer: 6,
            explanation:
              "After the digits 4 and 1, the remainder 8 keeps returning, so every following digit is 6. The repeating part is the single digit 6.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Explain why 5/12 recurs rather than terminates. Use the prime factors of 12 in your answer.",
      modelAnswer:
        "12 = 2 × 2 × 3. A fraction in simplest form has a terminating decimal only when its denominator can be written using powers of 2 and 5, because those are the only prime factors of 10, 100, 1000 and the other denominators that give terminating decimals. The factor 3 in 12 cannot be cancelled because 5 and 12 share no common factor, so no power of ten is a multiple of 12. The division therefore never reaches a remainder of zero and the decimal recurs: 5/12 = 0.41666... .",
      marking: [
        "Writes 12 = 2 squared times 3, or lists the primes 2, 2 and 3 (1 mark).",
        "States that a terminating decimal requires a denominator built only from 2s and 5s (1 mark).",
        "Concludes that the factor 3 makes the decimal recur, noting that 5/12 is already in simplest form (1 mark).",
      ],
    },
    {
      id: "a6",
      kind: "constructed-response",
      prompt:
        "A learner says 0.999... must be less than 1 because it begins with 0. Explain, using algebra, why 0.999... = 1.",
      modelAnswer:
        "Let x = 0.999... . Then 10x = 9.999... . Subtracting x from 10x gives 9x = 9, so x = 1. The subtraction is exact: the infinite tails are identical and cancel. There is no number between 0.999... and 1, so the two notations name the same number. The 0 before the point describes the first digit, not a value that stops short of 1.",
      marking: [
        "Sets x = 0.999... and multiplies by 10 (1 mark).",
        "Subtracts to obtain 9x = 9 (1 mark).",
        "Concludes x = 1 and explains that the repeating tails cancel exactly, rather than being rounded away (1 mark).",
      ],
    },
    {
      id: "a7",
      kind: "structured",
      prompt:
        "Write 0.41666... as a fraction in its simplest form. Show the two multiplications you subtract.",
      modelAnswer:
        "Let x = 0.41666... . Then 100x = 41.666... and 10x = 4.1666... . Subtracting gives 90x = 37.5, so x = 37.5/90 = 375/900 = 5/12.",
      marking: [
        "Part (a): 100x − 10x = 37.5 (1 mark).",
        "Part (b): writes 375/900 (1 mark).",
        "Part (b): simplifies 375/900 to 5/12 (1 mark).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Let x = 0.41666... . What is 100x − 10x?",
            marks: 1,
            answer: 37.5,
            explanation:
              "100x = 41.666... and 10x = 4.1666..., so subtracting gives 37.5. The repeating 6 tail is the same in both numbers and cancels.",
          },
          {
            id: "b",
            prompt: "Hence write x as a fraction in its simplest form.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "5/12",
                accept: ["5/12", "5 / 12"],
              },
            ],
            explanation:
              "The subtraction gives 90x = 37.5, so x = 37.5/90. Multiplying numerator and denominator by 10 gives 375/900, and dividing both by 75 gives 5/12.",
          },
        ],
      },
    },
    {
      id: "a8",
      kind: "constructed-response",
      prompt:
        "Write 0.07 as a fraction in its simplest form. Write 3/10 as a decimal. Explain what the columns tell you in each direction.",
      modelAnswer:
        "0.07 is 7 hundredths, or 7/100; the 0 in the tenths column says that column is empty and the 7 counts hundredths. 3/10 is 0.3, because the 3 sits in the tenths column, the first column after the point. The point marks where the ones end; the columns after it count tenths and hundredths, so a denominator of 10 or 100 maps directly onto those columns.",
      marking: [
        "Gives 7/100 for 0.07, not 7/10.",
        "Gives 0.3 for 3/10.",
        "Explains the tenths and hundredths columns and the role of the inner zero.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A pharmacy label reads 0.5 mg and a second reads 0.45 mg. A patient says the second label must be the larger dose because it has more digits. Which dose is larger, and what would you say to correct the reasoning without simply repeating the rule?",
      whyItTransfers:
        "The setting is a medicine label rather than a worksheet, and a wrong answer has a consequence. The learner must use the column comparison to correct a belief rather than to compute an answer.",
      answer:
        "The 0.5 mg dose is larger: five tenths is fifty hundredths against forty-five hundredths. More digits means more precision in the printing, not a larger amount.",
      marking: [
        "Identifies 0.5 mg as the larger dose.",
        "Explains the comparison in hundredths, or by padding 0.5 to 0.50.",
        "Separates the number of digits from the size of the amount.",
      ],
    },
    {
      id: "t2",
      prompt:
        "A till splits £1 equally between three people. It shows each share as £0.33, and a customer says the till has lost a penny. Explain what the exact share is. Say why the display is rounded. Say whether a penny has been lost.",
      whyItTransfers:
        "The learner must distinguish an exact recurring value from a rounded display, and reason about where the missing fraction of a penny has gone rather than treating the display as the answer.",
      answer:
        "Each exact share is 1/3 = £0.333..., which recurs. The till shows £0.33 because it displays money to the nearest penny. Three displays of £0.33 add to £0.99, but the penny is not lost: the exact shares add to £1, and a cash payment would need a rounding decision. The recurring decimal is the exact value, not an approximation.",
      marking: [
        "Gives the exact share as 1/3 or £0.333... (1 mark).",
        "Explains that £0.33 is a rounded display to the nearest penny (1 mark).",
        "Accounts for the apparent penny without claiming the exact shares sum to £0.99 (1 mark).",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Which is larger, 0.7 or 0.65?",
      answer: "0.7, because seven tenths is seventy hundredths against sixty-five.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Work out 0.5 multiplied by 0.4.",
      answer: "0.2, because five times four is twenty and two decimal places gives twenty hundredths.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Which is larger, 0.305 or 0.35? Explain by naming the column that decides.",
      answer:
        "0.35 is larger. Compare tenths first: both have three tenths, then 0.305 has no hundredths while 0.35 has five hundredths, so the hundredths column decides.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Write 0.363636... as a fraction in its simplest form.",
      answer: "4/11, because 100x − x = 99x = 36, and 36/99 simplifies to 4/11.",
      when: "week-later",
    },
    {
      id: "x5",
      prompt: "Which of 7/8 and 5/6 has a terminating decimal? Explain using the denominator.",
      answer:
        "7/8 terminates, because 8 = 2 cubed and the denominator uses only the prime 2. 5/6 recurs, because 6 = 2 × 3 and the factor 3 is not 2 or 5.",
      when: "month-later",
    },
  ],

  summary: [
    "Columns carry on past the point: tenths, hundredths, thousandths. Each is a tenth of the one before.",
    "Compare decimals column by column. First give both the same number of decimal places.",
    "A zero at the end changes nothing. A zero just after the point holds a column open.",
    "To multiply decimals, multiply the digits. Add the decimal places. Then check the size of the answer.",
    "A fraction in simplest form terminates only in one case. Its denominator must have no prime factors except 2 and 5. Otherwise its decimal recurs.",
    "To turn a recurring decimal into a fraction, multiply to line up one block. Then subtract and solve.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Each decimal is announced column by column, with the point named as the boundary between ones and tenths, so the digit and its column are heard together. A recurring decimal is announced as 'nought point three recurring', or with the repeating block named, so the dot is not read as an unfinished number.",
    },
    {
      need: "dyslexia",
      alternative:
        "Decimals are shown with the columns spaced and labelled above the digits, and comparisons are written one number above the other so the columns visibly align.",
    },
    {
      need: "motor",
      alternative:
        "Answers can be given with the point already placed and only the digits typed, so the response does not depend on finding a small key.",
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
