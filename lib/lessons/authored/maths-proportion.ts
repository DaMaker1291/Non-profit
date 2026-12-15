import type { AuthoredLesson } from "../../lesson-contract";

// PROPORTION IS A RELATIONSHIP WITH A CONSTANT, NOT A PAIR OF NUMBERS THAT
// HAPPEN TO GROW. `proportion` declares `ratio` as its prerequisite, so the
// lesson starts from the comparison the learner already has and asks what stays
// fixed when the quantities change. Direct proportion has a constant quotient;
// inverse proportion has a constant product. The two are separated by that
// invariant, not by the shape of a graph or by the phrase "one goes up".
export const MATHS_PROPORTION: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "proportion",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, ratio, proportion and rates of change: direct and inverse proportion, the constant of proportionality, and graphs of proportional relationships",
    level: "Key Stage 3 to GCSE Foundation and Higher",
    note:
      "Scope cited against the published subject content. The lesson derives direct and inverse relationships from their invariants, uses a table and a graph, and does not treat every straight line as proportional. No specification or textbook text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Decide whether two quantities are directly proportional by testing whether their quotient is constant, and find the constant of proportionality.",
      evidence:
        "Given a table in which every y divided by x is 3.5, the learner identifies direct proportion, writes y = 3.5x, and explains why a table whose differences are constant but whose quotients are not is not proportional.",
    },
    {
      statement:
        "Use a direct proportion to scale a quantity, including a quantity that is not in the table, and check the result against the unit rate.",
      evidence:
        "The learner finds that 5 kg costs £12.50, calculates the unit rate £2.50 per kg, and uses it to find the cost of 8 kg as £20 rather than adding £12.50 and £7.50 by guesswork.",
    },
    {
      statement:
        "Recognise inverse proportion from a constant product, use y = k/x, and distinguish it from a relationship that merely decreases.",
      evidence:
        "The learner shows that six workers take eight days and four workers take twelve because both give 48 worker-days, and rejects y = 10 − x as inverse proportion because its product is not constant.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["ratio"],
    check: [
      {
        id: "d1",
        question:
          "A recipe uses 2 parts flour to 3 parts milk. What fraction of the mixture is flour?",
        answer:
          "2/5. The whole has 2 + 3 = 5 parts, so the flour is two of those five parts; 2/3 would compare flour with milk rather than with the whole.",
        targets: ["ratio"],
      },
      {
        id: "d2",
        question: "Simplify the ratio 18 : 24.",
        answer:
          "3 : 4, after dividing both parts by 6. The comparison is unchanged because both quantities were divided by the same number.",
        targets: ["ratio"],
      },
    ],
  },

  introduction: {
    hook:
      "A shop sells potatoes at £2.50 a kilogram. Five kilograms cost £12.50 and eight kilograms cost £20. Every kilogram adds the same amount. A second shop charges £5 delivery plus £2 a kilogram. Its five-kilogram order is £15 and its eight-kilogram order is £21. Both prices rise with weight. Only the first is proportional. The difference is what stays constant, not which way the price moves.",
    why:
      "Proportion is the maths of a fixed rate. A recipe, a currency exchange and a map scale all use one constant. Once you know it, every other pair of values follows. Inverse proportion puts the constant in the product, not the quotient. This lesson teaches the test before the formula. Divide to check direct proportion. Multiply to check inverse proportion. Write the equation last. That order stops you calling every straight line proportional.",
  },

  explanation: [
    {
      heading: "Direct proportion has a constant quotient",
      paragraphs: [
        "Two amounts are in direct proportion when each is a fixed multiple of the other. Written as an equation, y = kx, where k is the constant of proportionality. Divide y by x for any matching pair and you get k. This quotient is the test and the answer in one step. A market stall charges £2.50 for each kilogram of apples. Every weight gives the same quotient, 2.50. Multiply the weight by two and the price doubles too. The stronger the rate, the steeper the line becomes. The points lie on a straight line that goes through (0, 0).",
        "A straight line by itself does not prove direct proportion. A taxi charges £3 to start plus £2 for each kilometre. Its cost is 2d + 3, which is straight but not proportional. For d = 4 the quotient is 2.75. For d = 9 the quotient is 2.33. The starting fee is paid once, so it never grows with the distance. That is why the line must pass through the origin. The quotient check catches a hidden fixed charge at once.",
      ],
    },
    {
      heading: "Find the constant, then use it",
      paragraphs: [
        "The constant is the value for one unit. Suppose 3 pens cost £1.20. Divide 1.20 by 3 to get £0.40 per pen. So k = 0.4 and the cost equation is C = 0.4n. Now any number of pens is quick to price. Seven pens cost 7 × 0.40 = £2.80. Twelve pens cost 12 × 0.40 = £4.80. A recipe works the same way. Four hundred grams of flour serves five people. Eighty grams per person then serves seven people with 560 grams. This method works when the new quantity is not a simple double. Doubling and halving fail on numbers like seven.",
        "A table of values shows the same idea in columns. Work out the quotient for each row next to the numbers. When every quotient matches, the pairs are in direct proportion. That shared value is k. Keep the unit with the constant so the meaning stays clear. A total that keeps rising does not settle the question. The taxi fare rose, yet its quotients did not match. A rate such as miles per hour is a constant quotient too. It tells you the speed for each hour of a steady journey.",
      ],
    },
    {
      heading: "Inverse proportion has a constant product",
      paragraphs: [
        "Two amounts are inversely proportional when their product stays fixed. So xy = k, which rearranges to y = k/x. Four workers take 6 days to finish a job. The total work is 4 × 6 = 24 worker-days. With 3 workers, divide 24 by 3 to get 8 days. Double the workers and the time halves, because the total job is fixed. Here k = 24 and the equation is d = 24/w. A print run is inverse as well. Six machines need 10 minutes, so twelve machines need 5 minutes.",
        "A graph that slopes down does not prove inverse proportion. A bath holds 100 litres and drains at 2 litres a minute. The water left is 100 − 2t litres. At t = 5 the product is 5 × 90 = 450. At t = 10 the product is 10 × 80 = 800. The products differ, so the pair is not inversely proportional. Draw the axes from zero when you plot the pair. The product test sorts a fixed total shared out from a falling amount. Any rule of this kind assumes the rate stays constant over the whole range. Check that assumption before you trust the formula.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Direct proportion is a constant quotient. The constant is the amount for one unit. The equation lets that unit rate work for any input.",
      notation: "y = kx   ·   k = y/x   ·   C = 2.50m   ·   5 kg → £12.50, so k = 2.50",
      caption:
        "The quotient is the test and the constant. Five kilograms at £2.50 a kilogram gives £12.50. Eight kilograms gives £20, because every kilogram adds the same amount.",
    },
    {
      id: "r2",
      kind: "maths.graph",
      body:
        "A table of a direct proportion has a constant quotient. The graph of the same relationship is a straight line through the origin. The two representations agree.",
      notation: "x: 2, 4, 6   ·   y: 7, 14, 21   ·   y/x = 3.5 every time   ·   y = 3.5x",
      caption:
        "The quotient is 3.5 for every pair. That is the evidence for direct proportion. The graph rises steadily and passes through the origin. A line with a fixed starting charge rises but misses the origin.",
      figure: {
        spec: {
          kind: "scatter",
          xLabel: "kilograms",
          yLabel: "cost (£)",
          xMin: 0,
          xMax: 7,
          yMin: 0,
          yMax: 24,
          points: [
            { x: 2, y: 7 },
            { x: 4, y: 14 },
            { x: 6, y: 21 },
          ],
          line: { gradient: 3.5, intercept: 0 },
        },
        caption:
          "The three pairs lie on one straight line through the origin. 2 kg costs £7, 4 kg costs £14 and 6 kg costs £21. Its gradient is 3.5, the same quotient every table row gives. Passing through the origin is what makes it proportional.",
      },
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Inverse proportion is a constant product. The equation divides the constant by the changing quantity. The product test replaces the quotient test.",
      notation: "xy = k   ·   y = k/x   ·   6 workers × 8 days = 48 worker-days   ·   4 workers → 48 ÷ 4 = 12 days",
      caption:
        "Six workers for eight days and four workers for twelve days both give 48 worker-days. The total work is fixed, so multiplying the two quantities is the invariant. The product is not the number of workers alone, nor the number of days alone.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Five kilograms of potatoes cost £12.50 at a fixed price per kilogram. Find the cost of eight kilograms.",
      steps: [
        {
          move:
            "Check that the cost is directly proportional to the mass. Find the cost of one kilogram: 12.50 ÷ 5 = £2.50.",
          why:
            "A fixed price per kilogram means the quotient is constant. Divide cost by mass to get it. Dividing by five gives the unit rate, which is the constant of proportionality.",
        },
        {
          move:
            "Write the relationship as C = 2.50m. C is the cost in pounds and m is the mass in kilograms.",
          why:
            "The equation records the constant once and makes it reusable. It is not a new method. It is the unit rate written for any mass.",
        },
        {
          move:
            "Substitute m = 8: C = 2.50 × 8 = 20. Eight kilograms cost £20. Check: 20 ÷ 8 = 2.50, the same unit rate.",
          why:
            "Substitution applies the constant to the new mass. The check shows the new pair has the same quotient as the first pair. The answer is £20, not £12.50 plus a guess.",
        },
      ],
      answer: "£20",
    },
    {
      id: "w2",
      prompt:
        "Six workers can complete a job in eight days. Assuming they work at the same rate, how long will four workers take?",
      steps: [
        {
          move:
            "Find the fixed amount of work. Multiply the workers by the days: 6 × 8 = 48 worker-days.",
          why:
            "The job is the same total amount of work. So the product of workers and days is constant. This is the inverse-proportion invariant.",
        },
        {
          move:
            "Write 4 × d = 48. Four workers must still do the same 48 worker-days.",
          why:
            "Fewer workers, but each one works at the same rate. The total work does not change. The product stays 48, so the days must rise.",
        },
        {
          move:
            "Divide both sides by 4: d = 48 ÷ 4 = 12. Four workers take twelve days. Check: 4 × 12 = 48.",
          why:
            "The division isolates the new time. The check shows the product matches the first pair. The answer is twelve days, not eight plus two.",
        },
      ],
      answer: "12 days",
    },
    {
      id: "w3",
      prompt:
        "The table shows x = 2, 5, 8 and y = 7, 17.5, 28. Decide whether y is directly proportional to x, and write the relationship.",
      steps: [
        {
          move:
            "Divide each y by its x. 7 ÷ 2 = 3.5. 17.5 ÷ 5 = 3.5. 28 ÷ 8 = 3.5.",
          why:
            "Direct proportion needs the same quotient for every pair. One different quotient means the link is not direct, even if the outputs rise.",
        },
        {
          move:
            "The quotient is always 3.5. So the relationship is directly proportional and k = 3.5.",
          why:
            "A constant quotient is what direct proportion means. The constant multiplies each x to give its y. It is not the gap between successive y-values.",
        },
        {
          move:
            "Write y = 3.5x. Check with the third pair: 3.5 × 8 = 28, which matches the table.",
          why:
            "The equation generates every pair. Put in one of the original inputs and get its output back. That is the check that the constant is applied correctly.",
        },
      ],
      answer: "Yes, y = 3.5x",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Every straight-line relationship is a direct proportion.",
      whyItFails:
        "A direct proportion needs a constant quotient and a graph through the origin. The line y = 3x + 2 is straight, but its quotient changes. At x = 1 the quotient is 5. At x = 2 it is 4. The +2 is a fixed amount that does not scale with x. So doubling x does not double y.",
      correction:
        "Test the quotient, not the shape. Divide y by x for at least two pairs. Different results mean the relationship is linear but not proportional. The graph must also pass through the origin.",
      contrast: {
        wrong: "y = 3x + 2 is proportional because its graph is a straight line",
        right: "y = 3x is proportional. y = 3x + 2 has a fixed charge, so its quotient changes",
      },
    },
    {
      id: "m2",
      belief: "If one quantity goes up while the other goes down, the relationship is inverse proportion.",
      whyItFails:
        "A decreasing relationship can follow any rule. The amount y = 100 − 2x falls as x rises. Its product with x is not constant. At x = 5 the product is 450. At x = 10 it is 800. Inverse proportion needs the product to stay the same. Then the same total is shared among a changing number.",
      correction:
        "Multiply the pair. Do not judge by direction alone. A constant xy means inverse proportion. A changing product means the decline comes from something else.",
      contrast: {
        wrong: "the tank is emptying, so the time and volume are inversely proportional",
        right: "the volume falls, but only a constant product would make the relationship inverse",
      },
    },
    {
      id: "m3",
      belief: "The constant of proportionality is the amount added each time. So a table with equal steps is proportional.",
      whyItFails:
        "Equal steps mean a constant difference, not a constant quotient. Take the sequence 3, 6, 9, 12. Its steps are equal. Its quotient is 3 every time: 3/1 = 6/2 = 9/3 = 12/4 = 3. So it is proportional. Now take 5, 8, 11, 14. Its steps are also equal. But the quotients are 5, 4, 3.67 and 3.5. So it is not proportional. The equal step alone cannot decide. The quotient test decides.",
      correction:
        "Find k by dividing one output by its input. Then test the same quotient on another pair. A constant difference is not a constant ratio.",
      contrast: {
        wrong: "5, 8, 11, 14 has a constant step of 3, so it is proportional",
        right: "5/1, 8/2, 11/3 and 14/4 are not equal, so the relationship is not proportional",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Four pens cost £6. At the same rate, how much do ten pens cost?",
      hint:
        "Find the cost of one pen first. Divide £6 by four. Then multiply that unit rate by ten.",
      answer: "£15, because one pen costs £1.50 and 10 × 1.50 = 15",
      feedback: {
        correct:
          "You found the unit rate and used it for ten pens. The same quotient applies to both pairs.",
        incorrect:
          "Four pens cost £6, so one pen costs £1.50. Ten pens cost ten times that, which is £15. Adding £6 and £9 would only work by luck.",
      },
    },
    {
      id: "p2",
      prompt:
        "Five machines take twelve hours to complete a job. How long would six machines take at the same rate?",
      hint:
        "The total work is constant. Multiply machines by hours to get machine-hours. Then divide by six.",
      answer: "10 hours, because 5 × 12 = 60 machine-hours and 60 ÷ 6 = 10",
      feedback: {
        correct:
          "You used the constant product, not a constant difference. So the extra machine shortened the job by the right amount.",
        incorrect:
          "The fixed work is 5 × 12 = 60 machine-hours. Six machines take 60 ÷ 6 = 10 hours, not twelve minus one. The product is what stays constant.",
      },
    },
    {
      id: "p3",
      prompt:
        "y is inversely proportional to x. When x = 5, y = 8. Find y when x = 10.",
      hint:
        "Inverse proportion has a constant product. Multiply 5 by 8 to find the constant. Then divide by the new x.",
      answer:
        "4, because 5 × 8 = 40 and 40 ÷ 10 = 4",
      feedback: {
        correct:
          "You used the constant product and checked 10 × 4 = 40 as well. The inverse relationship holds.",
        incorrect:
          "The constant is 5 × 8 = 40. The new value is 40 ÷ 10 = 4, not 8 ÷ 2 by guesswork. Doubling x halves y only because the product stays 40.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "y is directly proportional to x. When x = 6, y = 18. Find y when x = 10.",
      modelAnswer: "30",
      marking: [
        "Finds the constant from 18 ÷ 6 = 3.",
        "Multiplies the constant by 10 to obtain 30.",
      ],
      check: { accepted: ["30"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner says y = 3x + 2 is a direct proportion because doubling x doubles the 3x part. Explain why the relationship is not directly proportional.",
      modelAnswer:
        "Direct proportion requires the quotient y/x to be constant and the graph to pass through the origin. For y = 3x + 2, when x = 1, y = 5 and y/x = 5; when x = 2, y = 8 and y/x = 4. The quotient has changed, so the relationship is not direct. Doubling x doubles 3x, but the fixed 2 is still paid once; 2(3x + 2) = 6x + 4, while substituting 2x into the rule gives 6x + 2, so the outputs are not in the same ratio. The line is straight but its intercept is 2, not 0.",
      marking: [
        "States that direct proportion requires a constant quotient and a graph through the origin.",
        "Computes two quotients, such as 5/1 and 8/2, and shows they differ.",
        "Explains that the fixed 2 does not scale with x, so doubling x does not double y.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "y is inversely proportional to x. When x = 3, y = 4. Find y when x = 6.",
      modelAnswer: "2",
      marking: [
        "Finds the constant product 3 × 4 = 12.",
        "Divides 12 by the new x to obtain 2.",
      ],
      check: { accepted: ["2"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A cyclist's journey time is inversely proportional to average speed for a fixed route. At 15 km/h the journey takes 40 minutes. How long does it take at 20 km/h, and what average speed would make the journey take 30 minutes?",
      whyItTransfers:
        "The learner has to choose inverse proportion from a real situation, find the constant from a time and a speed rather than from a count of workers, and then use the same constant in two directions. The units are different from the lesson's examples, so the invariant has to be understood rather than matched to a remembered table.",
      answer:
        "The constant is 15 × 40 = 600 speed-minutes. At 20 km/h the time is 600 ÷ 20 = 30 minutes. For a 30-minute journey the speed is 600 ÷ 30 = 20 km/h, which agrees with the first result. The product stays 600 because the route is the same; doubling the speed halves the time, but only because the distance is fixed.",
      marking: [
        "Multiplies 15 by 40 to find the constant 600.",
        "Divides 600 by 20 to get 30 minutes.",
        "Divides 600 by 30 to get 20 km/h.",
        "Explains that the fixed distance makes the product constant, so the relationship is inverse.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "If y is directly proportional to x and y = 12 when x = 4, find y when x = 7.",
      answer:
        "21. The constant is 12 ÷ 4 = 3, so y = 3 × 7 = 21; the quotient is 3 for both pairs.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "If y is inversely proportional to x and y = 5 when x = 6, find y when x = 15.",
      answer:
        "2. The product is 30, so y = 30 ÷ 15 = 2; the product is 30 for both pairs.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "A table gives x = 1, 2, 3 and y = 4, 7, 10. Is y directly proportional to x? Explain in one sentence.",
      answer:
        "No: the quotients are 4, 3.5 and 3.33, so they are not constant. The equal differences of 3 show a linear relationship, not a proportional one.",
      when: "month-later",
    },
  ],

  summary: [
    "Direct proportion means y = kx: the quotient y/x is constant, k is the unit rate, and the graph passes through the origin.",
    "Inverse proportion means xy = k: the product is constant, and y = k/x, so doubling one quantity halves the other when the total is fixed.",
    "A straight line or a decreasing graph is not enough; test the quotient or the product before naming the relationship.",
    "Find the constant from one complete pair, then use it to calculate any other pair and check that the invariant still holds.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Each relationship is read as a sentence — y equals k times x, or x times y equals k — and every table is described by its pairs rather than by column position alone.",
    },
    {
      need: "dyslexia",
      alternative:
        "The test is written on its own line before the algebra: divide for direct proportion, multiply for inverse proportion, then write the equation.",
    },
    {
      need: "motor",
      alternative:
        "Answers are typed as a value or a short equation; no graph plotting or dragging is required to demonstrate the relationship.",
    },
    {
      need: "colour-vision",
      alternative:
        "The graph is described by its intercept and its constant quotient, so a colour difference between lines is never the only evidence.",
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
        "All explanations, tables, worked examples, practice items and the cycling transfer are original to OpenMind.",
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
