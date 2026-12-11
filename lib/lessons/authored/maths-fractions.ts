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
        "Decide which of two fractions is larger and justify it by the size of the pieces, not the size of the numbers.",
      evidence:
        "Given three eighths and two fifths, the learner writes that three eighths is smaller because fifteen fortieths is fewer than sixteen fortieths — or compares each with one half — rather than because eight is bigger than four.",
    },
    {
      statement:
        "Write an equivalent fraction and explain why its value has not changed.",
      evidence:
        "The learner produces fifteen twentieths for three quarters and says that multiplying the top and the bottom by the same number renames the pieces without changing how much there is.",
    },
    {
      statement:
        "Place a fraction on a number line between zero and one and read its position as a size.",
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
      "Two friends order the same size pizza. One cuts hers into four slices and eats one. The other cuts his into eight slices and eats one. Both say they had a slice, and one of them had twice as much pizza as the other.",
    why:
      "Both statements are true, and the reason is the whole idea: a fraction is two numbers doing two different jobs. The bottom number says how many pieces the whole was cut into — it is a size. The top number counts the pieces you have — it is an amount. Almost every fraction mistake comes from reading the bottom number as though it were the top one. The lesson also uses multiplication to make equivalent fractions, so the third opening question checks that fact; if it is not secure, build it with equal groups before the equivalent-fraction section.",
  },

  explanation: [
    {
      heading: "Fractions count pieces of a declared size",
      paragraphs: [
        "In three quarters, the four declares that the whole was cut into four equal pieces, and the three says how many of them you have. Read it aloud that way — three pieces, each a quarter — and the notation stops being two numbers stacked on top of each other. The bar between them is not a minus sign and not a division you have forgotten to finish; it is the word of, as in three of the four equal pieces.",
        "That reading immediately explains the fact that surprises almost everyone: one eighth is smaller than one quarter, even though eight is bigger than four. The bottom number is not how much you get. It is how many ways the whole was divided, so a larger bottom number means a smaller slice. If you cut the same cake into more pieces, each piece must be smaller — there is no way around it, because the cake did not grow.",
      ],
    },
    {
      heading: "The same amount can wear different names",
      paragraphs: [
        "One half, two quarters and three sixths are the same amount of the same whole. Multiplying the top and the bottom by the same number doubles the count and halves the piece size at the same time, and those two changes cancel exactly. You are renaming the pieces, not changing the amount of cake. That is why an equivalent fraction is written with an equals sign rather than an arrow: the number has not moved.",
        "This is the move that makes comparison possible. Two fractions cut into different sizes of piece cannot be compared by their top numbers, because three big pieces and two small pieces are not counts of the same thing. Give both fractions the same denominator — the same size of piece — and the top numbers become plain counts that can be compared directly.",
      ],
    },
    {
      heading: "A fraction is one number in a place on the line",
      paragraphs: [
        "Three quarters is not a calculation waiting to happen. It is a single number that sits between zero and one, closer to one than to zero. Once you can see it there, adding, comparing and scaling it are operations on a number rather than rules about two integers that happen to be written above and below a line.",
        "The number line also gives you a check that needs no arithmetic at all. Compare each fraction with one half: a fraction whose top is less than half its bottom is below one half, and one whose top is more than half its bottom is above it. Three eighths is below one half because three is less than four; two fifths is below one half because two is less than two and a half. To decide between them you still need a common denominator, but the check tells you immediately when an answer is impossible.",
      ],
    },
    {
      heading: "Decimals and percentages are the same number in another notation",
      paragraphs: [
        "Three quarters is also nought point seven five and also seventy-five per cent. Nothing about the quantity changes when the notation does: a fraction, a decimal and a percentage are three ways of writing one position on the number line. A learner who knows where three quarters sits already knows most of what the next two topics teach, and a learner who does not will find percentages mysterious for a reason that has nothing to do with percentages.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "The same amount written three ways. Each line is one number, not a sum.",
      notation: "3/4 = 0.75 = 75%",
      caption:
        "Three quarters, nought point seven five and seventy-five per cent are the same position on the number line. The equals signs are true because the quantity is unchanged, only its name.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Two identical bars. The top bar is cut into four equal parts with three shaded; the bottom is cut into eight equal parts with six shaded. The shaded area is the same, which is what three quarters equals six eighths means.",
      notation: "3/4 = 6/8",
      caption:
        "Cutting every quarter in half doubles the number of pieces and halves each piece, so the shaded amount does not move. This is why multiplying top and bottom by the same number never changes the value.",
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
        "A line from zero to one with halves marked, then quarters, then eighths. Three quarters sits three quarters of the way along; five eighths sits just past the halfway mark.",
      caption:
        "Position is size. Five eighths is past one half because five is more than half of eight, and that comparison needs no common denominator.",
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
            "Notice that the two fractions are cut into different sizes of piece: eighths and fifths, so the top numbers cannot be compared yet.",
          why:
            "Comparing three with two only works when both counts describe pieces of the same size. Here three eighths and two fifths are counts of different things.",
        },
        {
          move:
            "Rewrite both with a common denominator of forty: three eighths becomes fifteen fortieths, and two fifths becomes sixteen fortieths.",
          why:
            "Multiplying the top and the bottom by the same number renames the pieces without changing the amount, so each fraction keeps its value. Forty is the smallest number that both eight and five divide into.",
        },
        {
          move:
            "Now compare the counts of fortieths: fifteen is fewer than sixteen, so three eighths is the smaller fraction.",
          why:
            "Once the pieces are the same size, the top number is a plain count and can be compared directly. Fifteen fortieths is less than sixteen fortieths.",
        },
      ],
      answer: "three eighths is smaller than two fifths (15/40 against 16/40, so 3/8 < 2/5)",
    },
    {
      id: "w2",
      prompt:
        "One recipe uses three quarters of a bag of flour and another uses five sixths of a bag. Which uses more, and by what fraction of a bag?",
      steps: [
        {
          move:
            "Find a common denominator for quarters and sixths, which is twelve.",
          why:
            "The two amounts are in different sizes of piece, so they cannot be subtracted or compared until the pieces match. Twelve is the smallest number both four and six divide into.",
        },
        {
          move:
            "Convert both: three quarters is nine twelfths, and five sixths is ten twelfths.",
          why:
            "Each conversion multiplies top and bottom by the same number, so the amount of flour in each recipe is unchanged — only the way it is counted changes.",
        },
        {
          move:
            "Compare ten twelfths with nine twelfths, then subtract to find the difference: ten minus nine is one twelfth.",
          why:
            "With equal-sized pieces the counts can be compared and subtracted directly. The answer is a difference of one twelfth of a bag, not one twelfth of a recipe.",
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
        "The bottom number counts the pieces, so a larger bottom number means each piece is smaller. Cutting the same bar into eight makes every piece half the size of the quarter you had before. The numbers on the bottom are describing the cut, not the amount.",
      correction:
        "Read the bottom number as a size and the top as a count. One piece of a bar cut into eight is smaller than one piece of the same bar cut into four, because there are more pieces sharing the same whole.",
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
        "The top number is a count of pieces, and a piece of one size is not the same as a piece of another. Two large slices and three small slices cannot be counted against each other until the slices are the same size. Comparing tops alone answers a different question from the one that was asked.",
      correction:
        "Make the pieces the same size first, by finding a common denominator, and only then compare the counts. Alternatively compare each fraction with one half, which needs no conversion.",
      contrast: {
        wrong: "3/8 > 2/5 because 3 > 2",
        right: "3/8 < 2/5 because 15/40 < 16/40",
      },
    },
    {
      id: "m3",
      belief: "Adding two fractions means adding the tops and adding the bottoms.",
      whyItFails:
        "Adding the bottoms changes the size of every piece in the answer, so the sum is no longer made of the pieces you started with. One half plus one half would become two quarters, which is one half — but two halves are a whole. The arithmetic has described a different operation from the one intended.",
      correction:
        "Add counts of pieces that are already the same size. If the denominators match, add only the tops. If they do not, convert to a common denominator first, then add the tops.",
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
        "Explain why one eighth is smaller than one quarter, even though eight is larger than four.",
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
          "A rectangle divided into four equal vertical sections. The left three sections are shaded and the right section is unshaded. Numbered positions mark one shaded section, the unshaded section, the whole bar and the bar's lower edge.",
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
          { id: "t4", x: 60, y: 18 },
        ],
        labels: [
          { id: "l1", text: "One equal part, which is one quarter of the bar", targetId: "t1" },
          { id: "l2", text: "The part that is not shaded, also one quarter", targetId: "t2" },
          { id: "l3", text: "The denominator: the whole cut into four equal parts", targetId: "t3" },
          { id: "l4", text: "The numerator: the number of shaded quarters", targetId: "t4" },
        ],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Write a fraction equivalent to two thirds with denominator twelve. Explain why the value has not changed.",
      modelAnswer: "8/12",
      marking: [
        "Multiplies the denominator by four to reach twelve.",
        "Multiplies the numerator by the same factor, four, to get eight.",
        "States that the value is unchanged because both parts were scaled by the same number.",
      ],
      check: {
        accepted: ["8/12", "eight twelfths", "eight-twelfths"],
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
        "Two classes of the same size sit the same test. Three fifths of Class A pass and five eighths of Class B pass. Which class had the larger share pass? Decide without turning either fraction into a percentage, and say how you know.",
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
    "The bottom number names the size of the pieces; the top number counts them.",
    "More pieces means smaller pieces, so a larger denominator is a smaller fraction.",
    "Multiplying top and bottom by the same number renames the pieces without changing the amount, which is what makes comparison possible.",
    "A fraction is one number at one place on the line — decimals and percentages are the same place in another notation.",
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
