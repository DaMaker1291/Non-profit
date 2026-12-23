import type { AuthoredLesson } from "../../lesson-contract";

// One representative Mathematics lesson, authored to openmind.lesson/1.0.
//
// WHY THIS CONCEPT. Fractions is the first place a learner meets a number that
// is not a count, and the misunderstanding it plants — "the bottom number is an
// amount" — is carried into ratio, proportion, probability and algebra. A
// lesson here is load-bearing for the rest of the mathematics genome.
export const MATHS_FRACTIONS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "fractions",
  version: "1.1.1",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: fractions",
    level: "Key Stage 3 to Foundation GCSE",
    note: "Objective phrased against the published subject content. No specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Decide which of two fractions is larger. Say why, using the size of the pieces.",
      evidence:
        "Given three eighths and two fifths, the learner writes that three eighths is smaller because fifteen fortieths is fewer than sixteen fortieths — or compares each with one half — rather than because eight is bigger than four.",
    },
    {
      statement:
        "Write an equivalent fraction. Say why its value stays the same.",
      evidence:
        "The learner produces fifteen twentieths for three quarters and says that multiplying the top and the bottom by the same number renames the pieces without changing how much there is.",
    },
    {
      statement:
        "Place a fraction on a number line from zero to one. Read its place as its size.",
      evidence:
        "The learner puts five eighths to the right of one half and left of one, and says why it is nearer to one half than to one.",
    },
  ],

  priorKnowledge: {
    // The genome declares no prerequisites for this stage-0 concept, so the
    // lesson names what a learner needs and PROBES it: the division check below
    // is the evidence, not an assumption about the course order.
    conceptIds: ["division", "multiplication"],
    check: [
      {
        id: "d1",
        question:
          "A chocolate bar is cut into four equal pieces and you eat one. A second identical bar is cut into eight equal pieces and you eat one of those. Which piece was bigger, and why?",
        answer:
          "The quarter. Cutting the same bar into more pieces makes each piece smaller, so an eighth is half the size of a quarter.",
        targets: ["division"],
      },
      {
        id: "d2",
        question: "What does twelve divided by three mean, in words?",
        answer:
          "Either how many groups of three fit into twelve, or how big each share is when twelve is split into three equal parts. Both answers are four.",
        targets: ["division"],
      },
      {
        id: "d3",
        question: "What is 3 multiplied by 4, and what is 2 multiplied by 4?",
        answer:
          "12 and 8. Multiplying the numerator and denominator by the same number is how an equivalent fraction is made. If these facts are not secure, build them with equal groups before continuing.",
        targets: ["multiplication"],
      },
    ],
  },

  introduction: {
    hook:
      "Two friends order the same size pizza. One cuts hers into four slices and eats one. The other cuts his into eight slices and eats one. Both say they had a slice. One of them had twice as much pizza.",
    why:
      "Both can be true at once. A fraction is two numbers with two different jobs. The bottom number is the size of each piece. It says how many pieces the whole was cut into. The top number counts the pieces you have. Most fraction mistakes come from swapping those two jobs. This lesson also uses multiplication to make equal fractions. If multiplication is not secure, build it with equal groups first.",
  },

  explanation: [
    {
      heading: "A fraction counts pieces of one size",
      paragraphs: [
        "Write a fraction as two whole numbers stacked with a line between them. In five eighths, the lower number is called the denominator. It records how many equal pieces the whole was cut into. The upper number is called the numerator. It counts how many of those pieces you take. Each piece is an eighth here, so five of them make five eighths. The line means out of, not subtraction. Read the fraction as five pieces, each of one eighth.",
        "A unit fraction has a numerator of one. A fifth is a unit fraction, and an eighth is another. A larger denominator means a smaller piece. Cut one cake into five equal parts and each part is a fifth. Cut the same cake into eight parts instead and each piece is smaller. Every part must shrink when the whole is shared more ways. The cake itself did not grow. So one eighth is less than one fifth, even though eight is more than five. The bottom number tells you the size of a piece. It never tells you how many pieces you have.",
      ],
    },
    {
      heading: "One amount, many names",
      paragraphs: [
        "Multiplying the numerator and the denominator by the same number makes an equivalent fraction. Take one half and multiply both numbers by three. You get three sixths. The pieces are now smaller and there are more of them. The total amount stays exactly the same. That is why an equals sign fits between the two fractions. You changed the name, not the value. Two thirds becomes four sixths, then six ninths, then eight twelfths. Each step keeps the value the same. The rule assumes you multiply both numbers by the same non-zero value.",
        "To compare two fractions, give them the same denominator. Three quarters and two thirds cannot be compared by their top numbers alone. Rewrite three quarters as nine twelfths. Rewrite two thirds as eight twelfths. Now the pieces match in size, so the counts decide. Nine is more than eight, so three quarters is larger. The same idea simplifies a fraction. Look for a common factor of both numbers. Twelve over eighteen divides top and bottom by six, giving two thirds. Stop when no factor above one remains. Cancelling assumes the factor you remove is not zero.",
      ],
    },
    {
      heading: "A fraction is one number on a line",
      paragraphs: [
        "Every fraction is a single point on the number line. Three quarters sits between zero and one. It is nearer to one than to zero. Once you see the fraction as a point, comparing and adding become easier. You are comparing positions, not juggling rules. An improper fraction such as seven quarters is also a point. Seven quarters is more than one. Write it as one whole and three quarters, which we call one and three quarters. Seven quarters divides by four to give one with three left over. A mixed number simply shows the wholes beside the leftover part.",
        "The number line gives a quick test against one half. Double the numerator and compare it with the denominator. If the double is smaller, the fraction lies below one half. Three eighths gives six, which is less than eight. So three eighths is below one half. Two fifths gives four, which is less than five. So two fifths is below one half too. To choose between them, rewrite both with a common denominator. This test still assumes the denominator is positive. To add fractions with the same denominator, add only the top numbers. One half plus one half is two halves. Two halves make one whole. Do not add the bottom numbers as well. One half plus one half is not two quarters, because the pieces are already halves and their size must not change.",
      ],
    },
    {
      heading: "Decimals and percentages name the same number",
      paragraphs: [
        "Three quarters can be written as nought point seven five. The same quantity is also seventy-five per cent. Changing the form never changes the size of the number. A fraction, a decimal and a percentage are three ways to write one value. Seeing three quarters clearly makes both later topics simpler. Without that picture, percentages can feel like a set of tricks. The gap would really sit in the fraction idea. Carry the same mental picture across all three forms.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "The same amount is written three ways: three quarters as a fraction, nought point seven five as a decimal, and seventy-five per cent as a percentage. The equals signs show all three names give the same value.",
      notation: "3/4 = 0.75 = 75%",
      caption:
        "Three quarters, nought point seven five and seventy-five per cent. All three sit at one point on the line. The equals signs are true. Only the name changes.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Two equal bars show the same shaded amount: the top bar has four parts with three shaded, and the bottom bar has eight parts with six shaded. Cutting every quarter in half doubles the pieces without changing the amount.",
      notation: "3/4 = 6/8",
      caption:
        "Cut every quarter in half. You get twice as many pieces. Each piece is half as big. The shaded amount does not move. That is why multiplying both parts keeps the value.",
      figure: {
        spec: {
          kind: "bar",
          rows: [
            {
              parts: [
                { label: "1/4", units: 1, shade: true },
                { label: "1/4", units: 1, shade: true },
                { label: "1/4", units: 1, shade: true },
                { label: "1/4", units: 1 },
              ],
              totalLabel: "4 parts · 3 shaded = 3/4",
            },
            {
              // No repeated 1/8 labels: eight of them at phone width are a
              // grey row, and the tick cuts already show the count. The total
              // label names what the bar is.
              parts: [
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1 },
                { label: "", units: 1 },
              ],
              totalLabel: "8 parts · 6 shaded = 6/8",
            },
          ],
        },
        caption:
          "The top bar has three of its four quarters shaded. Cutting every quarter in half gives the bottom bar: six of eight equal pieces shaded, the same amount in twice as many pieces.",
      },
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body:
        "The number line shows halves, quarters and eighths from zero to one. Three quarters sits three quarters of the way along, and five eighths sits just past the middle.",
      caption:
        "Position is size. Five eighths is past one half. Five is more than half of eight. You can see that without a common bottom number.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 1,
          ticks: [
            { value: 0, label: "0" },
            { value: 0.125, label: "1/8" },
            { value: 0.25, label: "1/4" },
            { value: 0.375, label: "3/8" },
            { value: 0.5, label: "1/2" },
            { value: 0.625, label: "5/8" },
            { value: 0.75, label: "3/4" },
            { value: 0.875, label: "7/8" },
            { value: 1, label: "1" },
          ],
          marks: [
            // ONE MARK, NOT TWO. A mark above the axis is wider than the tick
            // label below it, and at this scale the 5/8 and 3/4 marks printed
            // over each other as `5/83/4 = 6/8`. Five eighths already has a
            // tick label; the mark is reserved for the equivalence the figure
            // exists to show.
            { value: 0.75, label: "3/4 = 6/8", tone: "accent" },
          ],
        },
        caption:
          "Three quarters and six eighths land on the same point, because cutting each quarter in half doubles the count without changing the amount. Five eighths is to the left of that point and to the right of one half.",
      },
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Which is larger, three eighths or two fifths? Show how you decide.",
      steps: [
        {
          move:
            "Look at the piece sizes first. One fraction counts eighths. The other counts fifths. You cannot compare the top numbers yet.",
          why:
            "Three and two are only comparable when both counts use the same size piece. Here they do not.",
        },
        {
          move:
            "Rewrite both fractions with forty on the bottom. Three eighths becomes fifteen fortieths. Two fifths becomes sixteen fortieths.",
          why:
            "Forty is the smallest number that eight and five both divide into. Multiplying the top and bottom by the same number keeps the value.",
        },
        {
          move:
            "Compare the counts of fortieths. Fifteen is less than sixteen. So three eighths is the smaller fraction.",
          why:
            "Once the pieces are the same size, the top number is a plain count. Fifteen of a size is less than sixteen of the same size.",
        },
      ],
      answer: "three eighths is smaller than two fifths (15/40 against 16/40, so 3/8 < 2/5)",
    },
    {
      id: "w2",
      prompt:
        "One recipe uses three quarters of a bag of flour. Another uses five sixths. Which uses more, and by how much?",
      steps: [
        {
          move:
            "Find a common bottom for quarters and sixths. Twelve works.",
          why:
            "The pieces are different sizes now. You cannot compare or subtract them until they match. Twelve is the smallest number that four and six both divide into.",
        },
        {
          move:
            "Convert both. Three quarters is nine twelfths. Five sixths is ten twelfths.",
          why:
            "Each step multiplies the top and the bottom by the same number. The amount of flour does not change. Only the count changes.",
        },
        {
          move:
            "Compare ten twelfths with nine twelfths. Ten minus nine is one twelfth.",
          why:
            "Equal pieces mean you can subtract the counts directly. The answer is one twelfth of a bag. It is not one twelfth of a recipe.",
        },
      ],
      answer: "five sixths is larger, by 1/12 of a bag",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "One eighth is bigger than one quarter, because eight is bigger than four.",
      whyItFails:
        "The bottom number counts the pieces. A bigger bottom means each piece is smaller. Cut one bar into eight, not four. Every piece is half the size it was. The bottom numbers describe the cut. They do not describe the amount.",
      correction:
        "Read the bottom as a size and the top as a count. A bar cut into eight has smaller pieces than the same bar cut into four. More pieces share the same whole.",
      contrast: {
        wrong: "1/8 > 1/4 because 8 > 4",
        right: "1/8 < 1/4 because eighths are half the size of quarters",
      },
    },
    {
      id: "m2",
      belief:
        "Two fractions with different bottom numbers can be compared by looking at their top numbers.",
      whyItFails:
        "The top number counts pieces. A big piece and a small piece are not the same thing. Two large slices and three small slices cannot be counted against each other. Make the slices the same size first. Comparing tops alone answers a different question.",
      correction:
        "Make the pieces the same size first. Find a common bottom, then compare the counts. Or compare each fraction with one half. That needs no conversion.",
      contrast: {
        wrong: "3/8 > 2/5 because 3 > 2",
        right: "3/8 < 2/5 because 15/40 < 16/40",
      },
    },
    {
      id: "m3",
      belief: "Adding two fractions means adding the tops and adding the bottoms.",
      whyItFails:
        "Adding the bottoms changes the size of every piece in the answer. Then the sum is not made of the pieces you started with. One half plus one half would become two quarters. But two halves are one whole. The sum has described a different operation.",
      correction:
        "Add counts of pieces that are already the same size. If the bottoms match, add only the tops. If they do not match, convert first. Then add the tops.",
      contrast: {
        wrong: "1/2 + 1/2 = 2/4",
        right: "1/2 + 1/2 = 2/2 = 1",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Which is larger, two thirds or three fifths? Show the common denominator you used.",
      hint:
        "The smallest number that both three and five divide into is fifteen. Convert both fractions to fifteenths before comparing.",
      answer: "two thirds is larger: 2/3 = 10/15 and 3/5 = 9/15",
      feedback: {
        correct:
          "You converted both to fifteenths and compared ten with nine. The common denominator is what made the comparison possible.",
        incorrect:
          "Check which number you converted to. If the tops were compared directly, the pieces were still different sizes — convert both to fifteenths first.",
      },
    },
    {
      id: "p2",
      prompt: "Write a fraction equivalent to three quarters with denominator twenty.",
      hint:
        "Ask what four was multiplied by to reach twenty, then multiply the top by the same number.",
      answer: "fifteen twentieths",
      feedback: {
        correct:
          "Four times five is twenty, so three times five is fifteen. Multiplying both parts by five renamed the pieces without changing the amount.",
        incorrect:
          "If you wrote three twentieths, only the bottom changed — that makes the fraction five times smaller. Whatever you multiply the bottom by, multiply the top by too.",
      },
    },
    {
      id: "p3",
      prompt: "Put five eighths, one half and nine sixteenths in order, smallest first.",
      hint:
        "Sixteenths is a common denominator for all three. Convert each fraction before ordering.",
      answer: "one half, then nine sixteenths, then five eighths",
      feedback: {
        correct:
          "In sixteenths the three are eight, nine and ten, so the order is one half, nine sixteenths, five eighths.",
        incorrect:
          "Check the conversion of five eighths: eight times two is sixteen, so the top must also double to ten. Ordering by the top numbers alone would put five eighths first instead of last.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explain why one eighth is smaller than one quarter. Say why eight being larger than four does not decide it.",
      modelAnswer:
        "The bottom number says how many equal pieces the whole was cut into, so it describes the size of each piece rather than how many you have. Cutting the same whole into eight pieces instead of four makes every piece half as large, so one eighth is half of one quarter.",
      marking: [
        "States that the denominator describes the number (or size) of the pieces, not the quantity taken.",
        "Uses the same whole being cut into more pieces, so each piece must be smaller.",
        "Concludes that one eighth is smaller than one quarter, consistent with the reasoning.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Sam writes one half plus one half equals two quarters. Explain what has gone wrong and give the correct answer.",
      modelAnswer:
        "Sam added the denominators, which changes the size of the pieces in the answer. Halves and halves are already the same size, so only the top numbers should be added: one plus one is two halves, which is one whole. The answer is one, not two quarters.",
      marking: [
        "Identifies that adding the denominators changed the size of the pieces.",
        "States that fractions with the same denominator are added by adding the numerators only.",
        "Gives the correct answer of one whole.",
      ],
    },
    {
      id: "a3",
      kind: "diagram",
      prompt:
        "The bar is split into four equal parts and three of them are shaded. Match each description to the position on the drawing it describes.",
      modelAnswer:
        "Each of the four equal sections is one quarter. Three of them are shaded, so the shaded fraction is three quarters. The denominator is four because the whole was cut into four equal parts, while the numerator is three because three of those parts are shaded.",
      marking: [
        "Recognises one equal section as one quarter of the whole.",
        "Recognises the unshaded section as the remaining quarter.",
        "Connects three shaded quarters with the fraction three quarters.",
        "Connects the denominator four with the number of equal parts in the whole.",
      ],
      diagram: {
        width: 360,
        height: 150,
        caption:
          "A rectangle divided into four equal vertical sections. The left three sections are shaded and the right section is unshaded. Position 1 marks a single shaded part (one quarter of the bar). Position 2 marks the unshaded part (the final quarter). Position 3 marks below the bar (the whole cut into four equal parts, the denominator). Position 4 marks above the bar (the shaded parts counted, three, the numerator).",
        shapes: [
          { kind: "rect", x: 20, y: 30, width: 80, height: 70, filled: true },
          { kind: "rect", x: 100, y: 30, width: 80, height: 70, filled: true },
          { kind: "rect", x: 180, y: 30, width: 80, height: 70, filled: true },
          { kind: "rect", x: 260, y: 30, width: 80, height: 70 },
        ],
        targets: [
          { id: "t1", x: 60, y: 65 },
          { id: "t2", x: 300, y: 65 },
          { id: "t3", x: 180, y: 125 },
          { id: "t4", x: 140, y: 18 },
        ],
        labels: [
          { id: "l1", text: "A single shaded part: one quarter of the bar", targetId: "t1" },
          { id: "l2", text: "The unshaded part: the final quarter", targetId: "t2" },
          { id: "l3", text: "Below the bar: the whole cut into four equal parts, the denominator", targetId: "t3" },
          { id: "l4", text: "Above the bar: the shaded parts counted, three, the numerator", targetId: "t4" },
        ],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Write a fraction equivalent to two thirds with denominator twelve.",
      modelAnswer: "8/12",
      marking: [
        "Multiplies the denominator by four to reach twelve.",
        "Multiplies the numerator by the same factor, four, to get eight.",
        "States that the value is unchanged because both parts were scaled by the same number.",
      ],
      check: {
        accepted: ["8/12", "eight twelfths", "eight-twelfths"],
      },
      feedback: {
        correct:
          "You multiplied both the numerator and the denominator by 4: two thirds = (2 × 4)/(3 × 4) = 8/12, so the value is unchanged.",
        incorrect:
          "A denominator of 12 means multiplying 3 by 4, so the numerator must also be multiplied by 4. Two times 4 is 8, which gives 8/12, not 6/12 or 2/12.",
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Place five eighths on a number line between zero and one. Is it nearer to one half or to one? Explain using the position, not a decimal.",
      modelAnswer:
        "Five eighths is past one half, because five is more than half of eight. One half is four eighths, so five eighths is one eighth above one half. It is three eighths below one. One eighth is a smaller distance than three eighths, so five eighths is nearer to one half than to one.",
      marking: [
        "Locates five eighths between one half and one, not below one half.",
        "Uses eighths as the common unit: one half is four eighths.",
        "Compares the distances one eighth and three eighths and concludes it is nearer one half.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Two classes of the same size sit the same test. Three fifths of Class A pass and five eighths of Class B pass. Which class had the larger share pass? Decide without using a percentage. Say how you know.",
      whyItTransfers:
        "The comparison is the same one the worked example made, but the familiar bar model is gone and the quantities are described as shares of a group rather than parts of a shape. The learner has to choose the method rather than follow a diagram.",
      answer:
        "Class B: five eighths is larger than three fifths, because in fortieths they are twenty-five fortieths against twenty-four fortieths.",
      marking: [
        "Chooses a valid comparison method (common denominator or comparison with one half).",
        "Shows the converted values or the reasoning that establishes the order.",
        "Names Class B and connects the conclusion to the comparison.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Without a calculator, say which is larger: seven twelfths or four sevenths.",
      answer:
        "Seven twelfths: in eighty-fourths they are forty-nine eighty-fourths against forty-eight eighty-fourths. Seven twelfths is one eighty-fourth larger, so the common denominator decides it even though the difference is small.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Write nought point six as a fraction in its simplest form, and explain the link to tenths.",
      answer: "Three fifths, because nought point six is six tenths and both parts divide by two.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "A learner says one ninth is bigger than one tenth because nine is bigger than ten. What would you say to them?",
      answer:
        "The bottom number is the number of pieces the whole was cut into, so a ninth is a larger piece than a tenth — here the learner has the order right by accident and the reason wrong, which will fail on the next question.",
      when: "month-later",
    },
  ],

  summary: [
    "The bottom number is the size of each piece. It is called the denominator. The top number counts the pieces, and it is the numerator.",
    "More pieces means smaller pieces. A bigger bottom number is a smaller fraction.",
    "Multiply the top and the bottom by the same number. You rename the pieces. The amount stays the same.",
    "A fraction is one number at one place on the line. Decimals and percentages are the same place in another notation.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every fraction is announced as words — three eighths — and the bar model is described as the number of shaded parts out of the number of equal parts.",
    },
    {
      need: "dyslexia",
      alternative:
        "Paragraphs are short and each worked example repeats the same three moves in the same order, so the structure is predictable even when the numbers change.",
    },
    {
      need: "motor",
      alternative:
        "Nothing in the lesson requires dragging. Answers are typed or selected, and the number line is readable without interaction.",
    },
    {
      need: "colour-vision",
      alternative:
        "Shaded parts of the bar model are distinguished by pattern and by a written count, not by colour alone.",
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
      attribution:
        "Objective phrased against the published GCSE mathematics subject content for number.",
      reproduction: "none",
      note: "Cited for scope only. No specification or textbook text is reproduced, and no question is copied.",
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
