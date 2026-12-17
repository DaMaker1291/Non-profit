import type { AuthoredLesson } from "../../lesson-contract";

// STANDARD FORM IS PLACE VALUE WITH A RECORD OF HOW FAR THE POINT MOVED.
//
// The notation A × 10ⁿ is often taught as a formatting rule: move the decimal
// point until the number is between 1 and 10, then count the moves. That rule
// produces the right answer and leaves the learner unable to say whether the
// exponent should be positive or negative, or why multiplying numbers in
// standard form adds their indices. This lesson keeps the movement and the place
// value together: the exponent records how many positions the digits were
// shifted, and its sign records which way. The index laws then do the arithmetic
// that the movement describes.
//
// The lesson also treats order-of-magnitude comparison as a reading skill. A
// learner comparing 3.4 × 10⁴ with 3.4 × 10³ should not need to expand both to
// full numbers; the exponent already says which is ten times larger.
export const MATHS_STANDARD_FORM: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "standard-form",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, number: standard form, converting between ordinary and standard form, comparing magnitudes, and calculating with numbers in standard form",
    level: "Key Stage 3 to GCSE",
    note:
      "Scope cited against the published GCSE mathematics subject content. All explanations, examples, practice items, assessments and the data-transfer task are original. No specification text, textbook extract or examination question is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Write a large or small number in standard form and explain the sign of the exponent from the direction the decimal point moved.",
      evidence:
        "The learner writes 3,600,000 as 3.6 × 10⁶ and 0.00042 as 4.2 × 10⁻⁴, stating that six places left gives a positive exponent and four places right gives a negative exponent.",
    },
    {
      statement:
        "Convert a number from standard form back to ordinary form without losing or inventing zeros.",
      evidence:
        "The learner writes 5.08 × 10³ as 5,080 and 2.7 × 10⁻² as 0.027, placing the digits from the coefficient rather than counting zeros by guesswork.",
    },
    {
      statement:
        "Multiply and divide numbers in standard form by combining the coefficients and applying the index laws to the powers of ten.",
      evidence:
        "The learner calculates (3 × 10⁵) × (4 × 10⁻²) as 1.2 × 10⁴ and (6 × 10⁷) ÷ (3 × 10³) as 2 × 10⁴, adjusting the coefficient when it leaves the range from 1 to 10.",
    },
    {
      statement:
        "Compare two numbers in standard form by their order of magnitude, and use that comparison to judge a claim about scale.",
      evidence:
        "The learner states that 3.4 × 10⁴ is ten times 3.4 × 10³ because the exponents differ by one, without expanding either number.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["indices-intro", "place-value"],
    check: [
      {
        id: "d1",
        question:
          "In the number 4072, what does the 4 stand for, and what does the 7 stand for?",
        answer:
          "The 4 stands for four thousands, because it is four places to the left of the units. The 7 stands for seven tens, because it is one place to the left of the units. Moving one place left multiplies a digit's value by ten.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question:
          "What is 10³ × 10², and what happens to the indices when powers with the same base are multiplied?",
        answer:
          "10³ × 10² = 10⁵. The indices add because the first factor contributes three tens and the second contributes two more, making five tens multiplied together in total.",
        targets: ["indices-intro"],
      },
      {
        id: "d3",
        question:
          "What is 10⁻² as a fraction, and why does a negative index produce a fraction rather than a negative number?",
        answer:
          "10⁻² = 1 ÷ 10² = 1/100. A negative index records division by that many factors of ten, not a negative value; the result is positive and smaller than one.",
        targets: ["indices-intro"],
      },
    ],
  },

  introduction: {
    hook:
      "The Sun is about 150,000,000 km from Earth. A human hair is about 0.00007 m wide. Both numbers are hard to read and easy to miscount. Compare them at a glance and you cannot. Standard form writes them as 1.5 × 10⁸ km and 7 × 10⁻⁵ m. The digits stay and the power of ten records the size.",
    why:
      "Science deals with sizes that differ by many powers of ten. One missing zero changes an answer by a factor of ten. Writing every zero hides the digits that matter. Standard form keeps the digits in one place and the scale in another. Multiplication then becomes index arithmetic. Comparison becomes a look at the exponents. The rule separates a value from its scale.",
  },

  explanation: [
    {
      heading: "The coefficient holds the digits; the power holds the scale",
      paragraphs: [
        "A number is in standard form when it looks like A × 10ⁿ. A is at least 1 and less than 10. n is a whole number. A carries the digits and 10ⁿ carries the size. The digits of 3,600,000 are 3 and 6, so A is 3.6. In 3.6 the point sits after the 6. In 3,600,000 it sits six places to the right. Move it six places left and you get 3.6. So 3,600,000 is 3.6 × 10⁶. The exponent is positive because the number is bigger than 3.6.",
        "A number smaller than one moves the other way. The first non-zero digit of 0.00042 is 4. The point must move four places right to sit after it, giving 4.2. The coefficient is now bigger than the original number. The power of ten must make it small again: 4.2 × 10⁻⁴. A negative exponent is not a negative value. It records division by four tens. So 4.2 × 10⁻⁴ is positive, while −4.2 × 10⁴ is negative.",
        "The range 1 ≤ A < 10 makes the form unique. Without it, 36 × 10⁵ and 0.36 × 10⁷ would both fit. One quantity would have two answers that look different. Fixing A between 1 and 10 gives each non-zero number one standard form. Zero is the exception. It has no non-zero leading digit, so it is written as 0.",
      ],
    },
    {
      heading: "Converting back is placing digits, not counting zeros",
      paragraphs: [
        "Convert 5.08 × 10³ back to an ordinary number. Move the point three places right: 5.08, 50.8, 508, then 5080. The digits 5, 0 and 8 keep their order. Only the point moves. The answer is 5,080, not 508,000 and not 5,008. Counting zeros by eye is where errors come from. The coefficient may already hold a zero. Place the digits from the coefficient instead.",
        "A negative exponent moves the point left. For 2.7 × 10⁻², move two places left: 0.27, then 0.027. The zero before the point is not a significant digit. It marks where the point sits. The rule is the same for every coefficient. The exponent gives the number of places. Its sign gives the direction. Write the middle step once to catch a point moved too far.",
        "Check the size of the answer against the exponent. A positive exponent gives a number at least as big as the coefficient. A negative exponent gives a number smaller than one. If 2.7 × 10⁻² came out as 270, the direction was wrong. The digits may still be right. The check takes a second and catches what a page of zeros hides.",
      ],
    },
    {
      heading: "Multiplying and dividing separates the digits from the powers",
      paragraphs: [
        "Multiplication can be rearranged. (3 × 10⁵) × (4 × 10⁻²) is (3 × 4) × (10⁵ × 10⁻²). The coefficients give 12. The powers give 10³. The result is 12 × 10³, which is not standard form. 12 is not less than 10. Write 12 as 1.2 × 10¹ and add the powers: 1.2 × 10⁴. That adjustment is not tidying. It restores the one allowed range.",
        "Division subtracts the indices. Split the work into coefficients and powers: (6 ÷ 3) × (10⁷ ÷ 10³). That is 2 × 10⁴. A coefficient below 1 needs one factor of ten moved back. (2 × 10³) ÷ (8 × 10⁵) gives 0.25 × 10⁻². Move one ten from the power to get 2.5 × 10⁻³. The exponent drops by one because the coefficient grew by ten.",
        "Addition and subtraction need matching powers first. 4.2 × 10⁵ + 3.5 × 10⁴ is not 7.7 × 10⁹. Make the smaller power match: 3.5 × 10⁴ = 0.35 × 10⁵. Then add 4.2 + 0.35 = 4.55, so the answer is 4.55 × 10⁵. The exponent stays at the larger scale. The coefficient may need rewriting afterwards. Keep the three methods separate.",
      ],
    },
    {
      heading: "The exponent is an order-of-magnitude label",
      paragraphs: [
        "Compare exponents before coefficients. 3.4 × 10⁴ and 3.4 × 10³ share a coefficient. The first is ten times the second because its exponent is one larger. 9 × 10³ is smaller than 1.1 × 10⁴, though 9 is larger than 1.1. The exponent wins, because it multiplies by another ten. Equal exponents let the coefficients decide.",
        "This is the language of orders of magnitude. One step in the exponent is a factor of ten. Three steps are a factor of a thousand. Saying one quantity is two orders larger is a claim about exponents. It says nothing about the exact coefficients. The claim is approximate on purpose. That suits measurements with only one or two significant figures.",
        "The label also exposes false precision. Writing 150,000,000 km suggests every zero was measured. It was not. Writing 1.5 × 10⁸ km states two significant figures and a scale. The number of digits in the coefficient is a claim about precision. Standard form makes that claim visible. A learner who reads the exponent sees both size and honesty.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Standard form writes a number as a coefficient between 1 and 10 times a power of 10. The equations show 3,600,000 = 3.6 × 10⁶ and 0.00042 = 4.2 × 10⁻⁴.",
      notation: "3,600,000 = 3.6 × 10⁶   ·   0.00042 = 4.2 × 10⁻⁴",
      caption:
        "For 3,600,000 the point moves six places left, so the exponent is positive six. For 0.00042 it moves four places right, so the exponent is negative four. The digits never change. Only the scale is recorded.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "To multiply standard form, multiply the coefficients and add the powers of 10. The calculation shows (3 × 10⁵) × (4 × 10⁻²) = 12 × 10³, then 12 = 1.2 × 10¹ gives 1.2 × 10⁴.",
      notation: "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴",
      caption:
        "The coefficients give 12 and the powers give 10³. Write 12 as 1.2 × 10¹, which adds one to the exponent. The answer is 1.2 × 10⁴, not 12 × 10³.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "To divide standard form, divide the coefficients and subtract the powers of 10. The calculation shows (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴ and (2 × 10³) ÷ (8 × 10⁵) = 2.5 × 10⁻³.",
      notation: "(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴   ·   (2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³",
      caption:
        "The first division gives a coefficient already in range. The second gives 0.25. Multiply it by ten and drop the exponent by one. The value does not change.",
    },
    {
      id: "r4",
      kind: "maths.number-line",
      body:
        "On a logarithmic scale, each power of ten sits the same distance from the next, because equal distances mean equal factors. The line shows 10⁰ to 10¹ is a factor of ten, just like 10² to 10³.",
      notation: "10⁰ —— 10¹ —— 10² —— 10³   ·   each step is ×10",
      caption:
        "A jump from 10² to 10³ is a factor of ten. So is a jump from 10⁰ to 10¹. That is why comparing exponents compares orders of magnitude. It also explains why one exponent step dwarfs a small coefficient change.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Write 0.000072 in standard form and explain the sign of the exponent.",
      steps: [
        {
          move:
            "Find the first non-zero digit, which is 7. Put the point just after it to make 7.2.",
          why:
            "The coefficient must sit between 1 and 10. So the point goes after the first non-zero digit, not after a zero.",
        },
        {
          move:
            "Count the places the point moved from 0.000072 to 7.2. It moves five places right.",
          why:
            "Each place is a factor of ten. The number of places becomes the size of the exponent.",
        },
        {
          move:
            "The original number is smaller than one, so the exponent is negative: 7.2 × 10⁻⁵.",
          why:
            "Moving the point right made the coefficient bigger. The power of ten must divide by five tens to bring the size back.",
        },
        {
          move:
            "Check by moving the point five places left from 7.2. It returns 0.000072.",
          why:
            "The reverse move must give the number you started with. If it does not, the exponent or its sign is wrong.",
        },
      ],
      answer: "7.2 × 10⁻⁵",
    },
    {
      id: "w2",
      prompt:
        "Calculate (3 × 10⁵) × (4 × 10⁻²), giving the answer in standard form.",
      steps: [
        {
          move:
            "Multiply the coefficients: 3 × 4 = 12.",
          why:
            "The coefficients are ordinary numbers. They multiply on their own, apart from the powers of ten.",
        },
        {
          move:
            "Add the indices: 10⁵ × 10⁻² = 10³, because 5 + (−2) = 3.",
          why:
            "Multiplying powers of the same base adds the indices. A negative index takes factors of ten away.",
        },
        {
          move:
            "Combine to get 12 × 10³, then write 12 as 1.2 × 10¹.",
          why:
            "12 is outside the allowed range. The coefficient must lie from 1 up to 10. The rest is a power of ten.",
        },
        {
          move:
            "Add the extra power: 1.2 × 10¹ × 10³ = 1.2 × 10⁴.",
          why:
            "The ten taken from the coefficient goes back into the exponent. The value stays the same.",
        },
      ],
      answer: "1.2 × 10⁴",
    },
    {
      id: "w3",
      prompt:
        "A bacterium has a mass of about 9.5 × 10⁻¹³ kg. A grain of sand has a mass of about 2.5 × 10⁻⁵ kg. How many times heavier is the grain of sand?",
      steps: [
        {
          move:
            "Divide the two masses: (2.5 × 10⁻⁵) ÷ (9.5 × 10⁻¹³).",
          why:
            "A ratio of two masses says how many times one holds the other. Division is the operation that compares sizes.",
        },
        {
          move:
            "Divide the coefficients: 2.5 ÷ 9.5 ≈ 0.263.",
          why:
            "The numbers are handled apart from the scale. Each part can then be checked.",
        },
        {
          move:
            "Subtract the indices: −5 − (−13) = 8, so the power is 10⁸.",
          why:
            "Dividing powers subtracts indices. Taking away a negative index adds its size, which gives a large positive power.",
        },
        {
          move:
            "The ratio is about 0.263 × 10⁸, which is 2.63 × 10⁷ after one move.",
          why:
            "The coefficient must be at least 1. Multiply it by ten and drop the exponent by one. The size stays the same.",
        },
      ],
      answer: "about 2.6 × 10⁷ times heavier",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "A negative exponent makes the whole number negative.",
      whyItFails:
        "The exponent records division by a power of ten. It says nothing about the sign of the coefficient. 4.2 × 10⁻⁴ means 4.2 divided by 10,000. That is 0.00042 and it is positive. A minus sign in front, as in −4.2 × 10⁴, is a separate statement. Confusing the two turns a tiny positive measurement into a negative one.",
      correction:
        "Read the exponent as a movement instruction. Positive means the ordinary number is larger than the coefficient. Negative means it is smaller. The coefficient carries the sign of the value, not the exponent.",
      contrast: {
        wrong: "4.2 × 10⁻⁴ is a negative number because the exponent is negative",
        right: "4.2 × 10⁻⁴ is positive and equals 0.00042; the negative exponent records division by ten thousand",
      },
    },
    {
      id: "m2",
      belief: "To convert back, count the number of zeros shown and write that many digits.",
      whyItFails:
        "The exponent counts places moved. It does not count zeros shown in the coefficient. 5.08 × 10³ holds one zero inside its coefficient. The exponent is three and the ordinary form is 5,080. Counting zeros could give 5,008 or 500,800. Place the digits from the coefficient and move the point.",
      correction:
        "Move the decimal point one place for each unit of the exponent. Write the digits in order. The exponent counts moves, not zeros.",
      contrast: {
        wrong: "5.08 × 10³ has one zero, so it is 5,008",
        right: "5.08 × 10³ moves the point three places, giving 5,080",
      },
    },
    {
      id: "m3",
      belief: "Multiplication in standard form multiplies the powers of ten too.",
      whyItFails:
        "Multiplying 10⁵ by 10⁻² gives 10³, not 10⁻¹⁰. The indices add. Multiplying the powers confuses two index laws. One law adds indices and the other multiplies the power. The coefficients multiply, but the powers combine by adding.",
      correction:
        "Use two lines. Multiply the coefficients, then add the indices. Check the size. A product of 10⁵ and 10⁻² should sit near 10³.",
      contrast: {
        wrong: "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10⁻¹⁰",
        right: "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Write 0.00063 in standard form.",
      hint:
        "Find the first non-zero digit and put the point after it. Count the places the point moved. The number is less than one, so the sign follows from that.",
      answer: "6.3 × 10⁻⁴. The point moves four places right and the number is less than one.",
      feedback: {
        correct:
          "The coefficient sits between 1 and 10. The exponent counts four places. The minus sign records that the original is smaller than one.",
        incorrect:
          "The first non-zero digit is 6, so the coefficient is 6.3. The point moves four places from 0.00063 to 6.3. The original is less than one, so the exponent is negative four.",
      },
    },
    {
      id: "p2",
      prompt: "Write 4.07 × 10³ as an ordinary number.",
      hint:
        "Move the point three places right. Keep the digits 4, 0 and 7 in order. Do not count the zeros in the coefficient.",
      answer: "4,070",
      feedback: {
        correct:
          "You moved the point three places and kept the zero inside the coefficient. The ordinary number is 4,070, not 4,007.",
        incorrect:
          "The exponent 3 means three places right: 4.07, then 40.7, then 407, then 4,070. The zero belongs between the 4 and the 7. It is part of the coefficient.",
      },
    },
    {
      id: "p3",
      prompt: "Calculate (5 × 10⁶) ÷ (2 × 10²). Give the answer in standard form.",
      hint:
        "Divide the coefficients and subtract the indices. If the coefficient lands between 1 and 10, stop there.",
      answer: "2.5 × 10⁴",
      feedback: {
        correct:
          "The coefficient division gives 2.5 and the index subtraction gives 10⁴. The answer is already in standard form.",
        incorrect:
          "Divide 5 by 2 to get 2.5. Then subtract the indices: 6 − 2 = 4. The answer is 2.5 × 10⁴, not 2.5 × 10³ or 2.5 × 10⁸.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Write 0.00000082 in standard form.",
      modelAnswer: "8.2 × 10⁻⁷",
      marking: [
        "Places the decimal point after the first non-zero digit to obtain a coefficient between 1 and 10.",
        "Counts seven places of movement and uses a negative exponent because the original number is less than one.",
      ],
      check: { accepted: ["8.2 × 10⁻⁷", "8.2 x 10^-7", "8.2*10^-7"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner writes 0.00036 as 36 × 10⁻⁵. Explain why this is not standard form. Give the correct standard-form answer.",
      modelAnswer:
        "The coefficient 36 is not between 1 and 10, so the representation is not standard form even though its value is correct. Rewrite 36 as 3.6 × 10¹ and combine the powers: 3.6 × 10¹ × 10⁻⁵ = 3.6 × 10⁻⁴. The value is unchanged, but the coefficient is now in the required range. This also shows why 36 × 10⁻⁵ and 3.6 × 10⁻⁴ are the same number written in two ways.",
      marking: [
        "States that the coefficient must be at least 1 and less than 10, so 36 is outside the allowed range.",
        "Rewrites 36 as 3.6 × 10¹ and combines the powers correctly.",
        "Gives 3.6 × 10⁻⁴ and explains that the value has not changed.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Calculate (2.4 × 10³) × (5 × 10⁴). Give the answer in standard form.",
      modelAnswer: "1.2 × 10⁸",
      marking: [
        "Multiplies the coefficients to obtain 12 and adds the indices to obtain 10⁷.",
        "Rewrites 12 × 10⁷ as 1.2 × 10⁸ so the coefficient lies between 1 and 10.",
      ],
      check: { accepted: ["1.2 × 10⁸", "1.2 x 10^8", "1.2*10^8"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A storage company advertises a data centre holding 8.4 × 10¹⁵ bytes. A smartphone holds 1.28 × 10¹¹ bytes. The company claims the data centre holds about 10,000 times as much data as the phone. Test the claim using standard form. State the ratio to two significant figures.",
      whyItTransfers:
        "The learner must choose division rather than multiplication, subtract a negative-free pair of indices correctly, and then interpret the result as an order-of-magnitude claim. The situation is new, but the structure is the same comparison used in the lesson: divide the coefficients, subtract the exponents, and read the remaining factor of ten as scale.",
      answer:
        "The ratio is (8.4 × 10¹⁵) ÷ (1.28 × 10¹¹). The coefficients give 8.4 ÷ 1.28 = 6.5625, and the indices give 10⁴, so the ratio is 6.5625 × 10⁴, or about 6.6 × 10⁴. That is about 66,000 times, not 10,000 times. The company's claim is too low by a factor of about 6.6; in orders of magnitude it is closer to five orders of magnitude than four.",
      marking: [
        "Sets up a division of the two quantities in standard form.",
        "Divides the coefficients and subtracts the indices correctly to obtain 6.5625 × 10⁴.",
        "Converts the result to about 66,000 and compares it with the claimed 10,000, noting that the claim is too low.",
        "States the ratio to two significant figures as 6.6 × 10⁴.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Write 7,200,000 in standard form.",
      answer: "7.2 × 10⁶, because the decimal point moves six places left from 7,200,000 to 7.2.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Which is larger, 9.1 × 10³ or 1.2 × 10⁴? Explain without expanding either number.",
      answer:
        "1.2 × 10⁴ is larger. Its exponent is one greater, so it is multiplied by an extra factor of ten; 1.2 × 10⁴ = 12,000, while 9.1 × 10³ = 9,100. The exponent decides before the coefficient does.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Calculate (8 × 10⁻³) ÷ (4 × 10⁻⁶) and give the answer in standard form.",
      answer:
        "Divide the coefficients to get 2 and subtract the indices: −3 − (−6) = 3. The answer is 2 × 10³, which is 2,000.",
      when: "month-later",
    },
  ],

  summary: [
    "Standard form is A × 10ⁿ with 1 ≤ A < 10; the coefficient carries the digits and the exponent carries the scale.",
    "Moving the decimal point left gives a positive exponent; moving it right gives a negative exponent. The exponent counts places, not zeros.",
    "To multiply, multiply the coefficients and add the indices; to divide, divide the coefficients and subtract the indices. Renormalise if the coefficient leaves the range.",
    "To add or subtract, first rewrite both numbers with the same power of ten, then combine the coefficients.",
    "Compare magnitudes by comparing exponents first; a difference of one exponent is a factor of ten.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every power of ten is read as a sentence, such as three point six times ten to the power six, and every movement is described as places left or right rather than as a visual shift of a point.",
    },
    {
      need: "low-vision",
      alternative:
        "The notation is set in the same enlarged text as the prose, and the exponent is spoken in the accessible name as well as drawn as a superscript so it does not depend on tiny raised type.",
    },
    {
      need: "dyslexia",
      alternative:
        "The conversion method is presented as three numbered actions — find the first digit, move the point, count the moves — with one line per action rather than a dense paragraph.",
    },
    {
      need: "motor",
      alternative:
        "All answers are typed; no dragging of a decimal point or interactive slider is required.",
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
        "All explanations, examples, practice items, assessment prompts and the data-centre transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for standard form.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-11",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};