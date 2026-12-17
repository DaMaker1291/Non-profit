import { defineGapLesson } from "./_gap-lesson";

// MATHS GAP BATCH 2 — modelling, repeated change and the first calculus idea.

export const MATHS_MIXTURE_PROBLEMS = defineGapLesson({
  conceptId: "mixture-problems",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, algebra: forming and solving equations from word problems",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE mathematics subject content for modelling and linear equations. The contexts and examples are original.",
  },
  objectives: [
    {
      statement:
        "Define an unknown in words and translate each phrase of a problem into an operation before solving.",
      evidence:
        "For “three more than twice a number is 17”, the learner writes 2x + 3 = 17 and states that x is the number, not the answer.",
    },
    {
      statement:
        "Solve a mixture problem by expressing the amount of a component before and after a change.",
      evidence:
        "The learner sets up 6 + x = 0.5(20 + x) for 20 litres of 30% juice with x litres of pure juice added, and solves x = 8.",
    },
    {
      statement:
        "Check a solution against the original story and reject a value that is impossible in context.",
      evidence:
        "The learner substitutes the value back into the sentence and rejects a negative length or a fractional number of people.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["linear-equations", "ratio"],
    check: [
      {
        id: "d1",
        question: "Solve 3x + 5 = 20.",
        answer:
          "Subtract 5 from both sides to get 3x = 15, then divide by 3 to get x = 5.",
        targets: ["linear-equations"],
      },
      {
        id: "d2",
        question: "What does a ratio of 2 : 3 tell you about two amounts?",
        answer:
          "For every 2 parts of the first amount there are 3 parts of the second; the total has 5 equal parts.",
        targets: ["ratio"],
      },
    ],
  },
  introduction: {
    hook:
      "A café mixes 20 litres of juice. That juice is 30% concentrate. The café adds x litres of pure concentrate. The new mixture is 50% concentrate. The story holds no equation yet. The sentence “the concentrate is half the new total” becomes one. The hard part is not the algebra. It is deciding what x means. It is also choosing which amounts must balance.",
    why:
      "Word problems fail for a known reason. The learner moves numbers before naming the unknown. This lesson makes the translation explicit. It names the variable first. It writes the important component before and after the change. Only then does it solve. The last step returns to the story. A correct value can still be a nonsense amount.",
  },
  explanation: [
    {
      heading: "Define the unknown before writing symbols",
      paragraphs: [
        "“Three more than twice a number is 17” holds three steps in a fixed order. Double the number first. Add three next. The result is 17. Writing 2x + 3 = 17 keeps that order. Writing 2(x + 3) = 17 doubles the three as well. Name the variable in words before any symbol. “Let x be the number” is that naming step. Then read the sentence back to front to test the expression. If the order changes, the expression is wrong.",
        "The equals sign states a relationship. It is not a command to calculate. The left side describes one quantity. The right side describes another. The equation says the two are the same. So one problem can give several correct equations. Each one balances the same pair of quantities. Pick the one you can explain in a sentence. Write that sentence under the equation before you solve. It keeps the symbols tied to the story.",
      ],
    },
    {
      heading: "Mixtures are conserved quantities",
      paragraphs: [
        "A mixture written as 2 parts to 3 is a statement about the whole. The whole has five parts: two of one thing and three of another. So the first amount is 2/5 of the mixture. The second amount is 3/5. One amount gives the other. If the whole is 40 litres, the parts are 16 and 24 litres. If one part is 12 litres, the whole is 30 litres. The parts add to 5, not 2 or 3. Always add them before you share out.",
        "In a mixture problem, track the substance that changes. 20 litres at 30% holds 6 litres of concentrate. Adding x litres of pure concentrate adds x to the concentrate. It also adds x to the whole volume. The new share is (6 + x) / (20 + x). Setting that share to 0.5 gives an equation about the final mixture. The equation is about the end state, not the amount added. Keep the units in litres on both sides.",
        "Turn every percentage into an amount before you add anything. 30% of 20 litres is 6 litres. 50% of a different total is a different amount. Adding 30 and 50 as plain numbers ignores the two volumes. The safe structure is the component equation. Concentrate before, plus concentrate added, equals concentrate after. The totals follow the same rule. Alloys, salt water and paint all obey it. A mixture always sits between its two starting strengths.",
      ],
    },
    {
      heading: "The answer must survive the story",
      paragraphs: [
        "A solution can fit the equation and still be impossible. A negative time cannot answer a question about hours. Neither can 2.5 people. Put the value back into the original sentence and read it. Does the statement make sense now? Does it answer what was asked, or only the variable? Write down the possible values before you solve. Then the choice is deliberate, not an afterthought. Sometimes the equation gives two values and the story picks one. A thrown object can have a negative time root. The positive root is the real one. Read the story for the limits first. Lengths are positive amounts. Times are positive. A share sits between 0 and 1. Check the answer against those limits. A plausible number can still describe something that cannot happen. Rejecting a value is not ignoring the mathematics. It applies the limit the story gives.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x is the number the story asks for, with no unit. The equation says twice x plus three equals 17, so 2x = 14 and x = 7.",
      notation: "2x + 3 = 17",
      caption:
        "The equation solves to x = 7. The question asked for the number, and the number is 7. The 17 is the result of the words, not the answer. So it is not the value to report.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x is the litres of pure juice added, in litres. The equation says 6 + x equals half of 20 + x, so 12 + 2x = 20 + x and x = 8.",
      notation: "6 + x = 0.5(20 + x)",
      caption:
        "The answer is 8 litres of pure juice. Put it back and the mix holds 14 litres of concentrate in 28 litres. That is 50%, which is the strength the story asked for.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "One painter does one quarter of the job each hour and the other does one sixth, so their rates add to five twelfths per hour. The equation shows the job takes twelve fifths, or 2.4 hours, not 10 hours.",
      notation: "1/4 + 1/6 = 5/12 job per hour, so the time is 12/5 = 2.4 hours",
      caption:
        "The rates add to 5/12 of the job per hour, so the job takes 12/5 = 2.4 hours. Adding 4 and 6 would give 10 hours, which is slower than either painter alone. Rates add; times do not.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Three more than twice a number is 17. Find the number and check it in the original sentence.",
      steps: [
        {
          move: "Let x be the number. Twice the number is 2x. Three more is 2x + 3.",
          why:
            "The sentence doubles first and adds second. The expression must keep that order.",
        },
        {
          move: "Set 2x + 3 = 17. Subtract 3, so 2x = 14. Then divide by 2.",
          why:
            "The equation is a balance. Take the same amount from both sides, and the x term is left alone.",
        },
        {
          move: "x = 7. Check: twice 7 is 14, and three more is 17.",
          why:
            "The check goes back to the words, not just the equation. It tests the value and the translation.",
        },
      ],
      answer: "The number is 7.",
    },
    {
      id: "w2",
      prompt:
        "Twenty litres of juice is 30% concentrate. How much pure concentrate must be added to make the mixture 50% concentrate?",
      steps: [
        {
          move: "30% of 20 is 6 litres of concentrate. Let x be the litres of pure concentrate added.",
          why:
            "The component is measured in litres, not in percentage points. Defining x in litres keeps the units matching.",
        },
        {
          move: "After adding, concentrate is 6 + x and total volume is 20 + x. So 6 + x = 0.5(20 + x).",
          why:
            "The new share is the new concentrate over the new total. Setting it to 50% gives the equation.",
        },
        {
          move: "Solve: 6 + x = 10 + 0.5x, so 0.5x = 4 and x = 8 litres.",
          why:
            "Taking 0.5x from both sides gathers the variable. The answer is positive and below 20, which is plausible.",
        },
        {
          move: "Check: 6 + 8 = 14 litres of concentrate in 28 litres total, which is 50%.",
          why:
            "The check uses the new totals. It confirms the final state the question describes.",
        },
      ],
      answer: "8 litres of pure concentrate.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "“Three more than twice a number” means 2(x + 3).",
      whyItFails:
        "2(x + 3) doubles the number and the three, which gives 2x + 6. The sentence doubles the number first, then adds three. That is 2x + 3. At x = 7 the two forms give 17 and 20, so the gap is easy to see.",
      correction:
        "Translate the sentence in the order it is written. Test it with a small value. An expression that gives a different result from the words has the wrong grouping.",
      contrast: {
        wrong: "2(x + 3) = 17",
        right: "2x + 3 = 17",
      },
    },
    {
      id: "m2",
      belief: "Adding 20 litres of 30% juice to 20 litres of 50% juice gives 80% juice.",
      whyItFails:
        "Percentages are not amounts, so they cannot be added directly. The first container holds 6 litres of concentrate. The second holds 10. Together they hold 16 litres in 40 litres, which is 40%. A mixture sits between its two starting strengths. It never goes above both.",
      correction:
        "Turn each percentage into an amount, using its own total. Add the amounts, then add the totals. Divide one by the other. Check that the answer lies between the two starting strengths.",
      contrast: {
        wrong: "30% + 50% = 80%",
        right: "6 + 10 = 16 litres in 40, so the mixture is 40%",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Five less than three times a number is 16. Write an equation and solve it.",
      hint: "Triple the number first. Then subtract five.",
      answer: "3x − 5 = 16, so 3x = 21 and x = 7.",
      feedback: {
        correct: "You kept the order: multiply first, then subtract.",
        incorrect:
          "The expression is 3x − 5, not 3(x − 5). Add 5 to get 3x = 21, so x = 7.",
      },
    },
    {
      id: "p2",
      prompt:
        "Ten litres of paint is 20% white. How much pure white paint must be added to make it 50% white?",
      hint: "The original white is 2 litres. After adding x, white is 2 + x and the total is 10 + x.",
      answer: "2 + x = 0.5(10 + x), so 2 + x = 5 + 0.5x and x = 6 litres.",
      feedback: {
        correct: "You balanced the white against half of the new total.",
        incorrect:
          "The equation is 2 + x = 0.5(10 + x). That gives 0.5x = 3, so x = 6 litres, not 8.",
      },
    },
    {
      id: "p3",
      prompt:
        "One painter takes 4 hours and another takes 6 hours. How long do they take together?",
      hint: "Add their rates as fractions of the job per hour. Then take the reciprocal.",
      answer: "1/4 + 1/6 = 5/12 job per hour, so the time is 12/5 = 2.4 hours.",
      feedback: {
        correct: "You added rates, then turned the rate back into a time.",
        incorrect:
          "4 + 6 = 10 hours would be slower than either painter. Rates add: 1/4 + 1/6 = 5/12, so the job takes 12/5 hours.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "A 15% salt solution has a total volume of 24 litres. How many litres of pure salt must be added to make the mixture 25% salt?",
      modelAnswer: "3.2",
      marking: [
        "Finds the original salt as 15% of 24 = 3.6 litres.",
        "Solves 3.6 + x = 0.25(24 + x) to get x = 3.2 litres.",
      ],
      check: { accepted: ["3.2", "3.2 litres", "16/5"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A number is multiplied by four, then seven is subtracted. The result is 29. Find the number.",
      modelAnswer: "9",
      marking: [
        "Forms 4x − 7 = 29, preserving the order of the operations.",
        "Adds 7 and divides by 4 to get x = 9.",
      ],
      check: { accepted: ["9", "nine"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why you must convert percentages to amounts first. Explain why the answer must be checked against the story.",
      modelAnswer:
        "A percentage is a fraction of a particular total, so 30% of 20 litres is 6 litres while 30% of 50 litres is 15 litres. Adding percentages directly ignores the different totals. After solving, substitute back into the original quantities: the new concentration must lie between the starting concentrations, and a negative or oversized amount is impossible even if it satisfies the algebra.",
      marking: [
        "Explains that a percentage depends on the total it is taken from.",
        "Converts each percentage to an amount before combining.",
        "Checks the solution's size and meaning in the original context.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A school buys 120 tickets for a trip. Adult tickets cost £9 and child tickets cost £5. The total cost is £760. Find the number of adult and child tickets. Explain why the counts must be whole numbers.",
      whyItTransfers:
        "The lesson models one unknown and one mixture. The ticket problem has two unknowns and two constraints, so the learner must define both variables and use both the count and the cost equations.",
      answer:
        "Let a be adult tickets and c child tickets. Then a + c = 120 and 9a + 5c = 760. Substituting c = 120 − a gives 9a + 600 − 5a = 760, so 4a = 160 and a = 40; c = 80. Both are whole numbers and non-negative, so the solution is valid.",
      marking: [
        "Defines two variables and writes both the count and cost equations.",
        "Solves the system and gets 40 adults and 80 children.",
        "Checks that both values are non-negative whole numbers.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Translate “five less than three times a number” into an expression.",
      answer: "3x − 5, because the multiplication happens before the subtraction.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Why do work rates add rather than times?",
      answer:
        "Each rate is a fraction of the job done per hour; together they complete the sum of those fractions each hour, so the combined time is the reciprocal.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Give one example of an algebraic solution that must be rejected in context.",
      answer:
        "A negative time or a fractional number of people, because the story's domain requires non-negative or whole values.",
      when: "month-later",
    },
  ],
  summary: [
    "Define the unknown in words before writing an expression, and preserve the order of operations in the sentence.",
    "In a mixture, convert percentages to amounts and balance the component before and after the change.",
    "Rates add; times do not. The combined time is the reciprocal of the sum of the rates.",
    "Check the solution in the original story and reject values outside the context's domain.",
  ],
});

export const MATHS_GROWTH_DECAY = defineGapLesson({
  conceptId: "growth-decay",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, ratio, proportion and rates of change: exponential growth and decay",
    level: "Key Stage 4, Higher",
    note:
      "Scope cites the published GCSE mathematics subject content for repeated proportional change. The examples are original.",
  },
  objectives: [
    {
      statement:
        "Write repeated percentage change as a multiplier and use a power for n periods.",
      evidence:
        "The learner writes a 4% annual increase as ×1.04 and computes £500 × 1.04³ = £562.43 after three years.",
    },
    {
      statement:
        "Distinguish exponential decay from simple subtraction by using a repeated multiplier below one.",
      evidence:
        "The learner computes 80 g after three half-lives as 80 × (1/2)³ = 10 g rather than 80 − 3 × 40.",
    },
    {
      statement:
        "Interpret doubling time or half-life and use it to compare growth or decay rates.",
      evidence:
        "The learner explains that a quantity with a 20-year half-life is not reduced by the same absolute amount each year.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["indices-intro", "percentages"],
    check: [
      {
        id: "d1",
        question: "What is 1.04³ as a single multiplier?",
        answer:
          "1.04 × 1.04 × 1.04 ≈ 1.124864, so three years of 4% growth is about a 12.49% total increase.",
        targets: ["indices-intro"],
      },
      {
        id: "d2",
        question: "What multiplier represents a 12% decrease?",
        answer:
          "0.88, because the new amount is 100% − 12% = 88% of the old amount.",
        targets: ["percentages"],
      },
    ],
  },
  introduction: {
    hook:
      "A town of 1,200 people grows by 5% a year. After one year it holds 1,260. The next 5% comes from the larger total. So the yearly rise itself grows. That is why the graph bends upward. It is also why 5% for ten years is not 50% in total.",
    why:
      "Simple interest and compound growth both start with a percentage. The base is what differs. Simple change uses the original amount every time. Exponential change uses the current amount. A multiplier and a power write that rule in one short expression. The examples here cover interest, population and half-life, so growth and decay share one structure.",
  },
  explanation: [
    {
      heading: "A percentage change is a multiplier",
      paragraphs: [
        "Every repeated percentage step has a multiplier. An increase of 5% gives 105% of the old amount, so the multiplier is 1.05. A decrease of 12% leaves 88%, so its multiplier is 0.88. To repeat the same step across several periods, multiply by that number each time. A power is the short way to write the repeats. After n periods the amount is the start multiplied by the multiplier raised to n. The power counts how often the whole amount is multiplied. It never means adding percentages together.",
        "The multiplier must match the length of the period. A rate of 5% each year is not 5% each month. Either change the rate to match the period. Or count the time in years. A common slip pairs a yearly multiplier with a monthly count. It appears in loan problems and in science data. One way to catch it is to write the unit beside the multiplier. Check that the unit agrees with the exponent. The rule assumes the rate stays constant for every period. If the rate changes, multiply by each period's own multiplier in turn. Keep a note of each multiplier, so a later check is quick.",
      ],
    },
    {
      heading: "Compound growth uses the new total each time",
      paragraphs: [
        "Start with £500 at 4% a year. After one year the amount is £520. The next year's interest is 4% of £520, and not 4% of £500. So 500 × 1.04² gives £540.80. A third year gives 500 × 1.04³, which is £562.43. The extra money is interest paid on interest from earlier years. That is what compound interest means. Each year the base is the total at the start of that year. The base grows, so the interest grows too.",
        "The same rule fits a growing town, a spreading infection and savings. The model assumes the same rate for every period. It also assumes nothing caps the growth. Real populations meet food and space limits. Real rates rise and fall. So the formula is a model with assumptions, not a law of nature. A curve that fits three years can still miss the tenth. State your assumptions, and treat a long prediction with care. A prediction is only as sound as the rate you feed it. A town growing 5% a year for ten years ends about 1.63 times as big. It does not simply grow by 50%.",
      ],
    },
    {
      heading: "Decay is a multiplier below one",
      paragraphs: [
        "A 12% yearly fall has the multiplier 0.88. Three years of it give the start × 0.88³. Half-life is a specific case: the multiplier is 1/2 for one set interval. Let the half-life be h years and the time t years. The fraction left is (1/2) raised to t/h. After three half-lives, one eighth of the start is left. Subtracting three halves is the wrong move. A 20-year half-life removes half the amount in 20 years. The next 20 years remove half of what is left. Each step takes half of the current total, not half of the first total.",
        "Doubling time is the growth partner of half-life. If a quantity doubles every d years, the multiplier is 2 raised to t/d. Here t is the time you wait. Doubling every 10 years has the same shape as halving every 10 years. Only the base changes. One expression therefore covers both growth and decay. Multiply out a simple case to check that you did not forget to compound. Sketch the curve to check the period count. A learner who sees this structure can answer either kind in one line. The method assumes the same factor in every equal period. It also assumes the quantity never hits a ceiling.",
      ],
    }
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "A is the final amount in pounds; P is the starting amount in pounds; r is the rate, no unit; n is the count of periods. The formula says A = P(1 + r)ⁿ multiplies by the factor n times.",
      notation: "A = P(1 + r)ⁿ for growth; A = P(1 − r)ⁿ for decay",
      caption:
        "For P = 500, r = 0.04 and n = 3, growth gives 500 × 1.04³ = £562.43; decay uses 1 − 0.04 = 0.96 as the multiplier each period.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "A is final mass in grams; A₀ is starting mass in grams; h is half-life in years (units); t is time in years (units). The formula says A is A₀ times one half to the power t/h.",
      notation: "A = A₀ × (1/2)^(t/h)",
      caption:
        "For a 20 g sample with a 5-year half-life, 15 years holds three intervals. The exponent is 3, so 20 × (1/2)³ = 2.5 g remains after that time. Each further half-life halves what is left again.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x is the time in years (units); y is the amount in pounds (units). The equations show y = 1200 × 1.05ˣ multiplies by 1.05 each year (power x counts years), while y = 1200 + 60x adds 60 yearly.",
      notation: "y = 1200 × 1.05ˣ versus y = 1200 + 60x",
      caption:
        "After 10 years, multiplying by 1.05 each year gives about 1,955, while adding 60 each year gives 1,800. The gap widens because the multiplying amount grows each year.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "£500 is invested at 4% compound interest per year. Find the amount after three years, to the nearest penny.",
      steps: [
        {
          move: "Write the annual multiplier as 1.04. A 4% increase leaves 104% of the amount.",
          why:
            "The multiplier applies to the current balance. Adding 4% of the original each year gives simple interest, and not compound interest.",
        },
        {
          move: "Raise the multiplier to the third power for three years: 1.04³.",
          why:
            "Each year multiplies the previous balance. The same factor is applied three times.",
        },
        {
          move: "Multiply: 500 × 1.04³ = 562.432, which rounds to £562.43.",
          why:
            "The result is above 500 + 3 × 20 = 560, because interest is earned on interest. The units are pounds.",
        },
      ],
      answer: "£562.43 after three years.",
    },
    {
      id: "w2",
      prompt:
        "A radioactive sample has a half-life of 5 years. How much of an 80 g sample remains after 15 years?",
      steps: [
        {
          move: "Find the number of half-lives: 15 ÷ 5 = 3.",
          why:
            "The exponent counts half-life intervals, and not years. Three intervals halve the sample three times.",
        },
        {
          move: "Apply the multiplier: 80 × (1/2)³.",
          why:
            "Each half-life multiplies the mass left by one half. The process repeats, and nothing is subtracted.",
        },
        {
          move: "Compute 80 × 1/8 = 10, so 10 g remains.",
          why:
            "The result is one eighth of the start, and not 80 − 3 × 40. The units are grams.",
        },
      ],
      answer: "10 g remains after 15 years.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "A 5% increase for 10 years is a 50% increase in total.",
      whyItFails:
        "Each year's 5% comes from a larger balance, so the increases grow too. The true multiplier is 1.05¹⁰ ≈ 1.6289, which is a 62.89% rise. Adding the percentages ignores the base.",
      correction:
        "Change the rate to a multiplier and raise it to the number of periods. Compare it with the simple-interest result to see the extra.",
      contrast: {
        wrong: "5% × 10 = 50% total",
        right: "1.05¹⁰ − 1 ≈ 62.89% total",
      },
    },
    {
      id: "m2",
      belief: "After three half-lives, none of the sample remains.",
      whyItFails:
        "Each half-life removes half of what is left, and not a fixed amount. After one half-life 1/2 remains. After two, 1/4. After three, 1/8. The model nears zero without reaching it.",
      correction:
        "Multiply by 1/2 once per half-life. After n half-lives the remaining fraction is (1/2)ⁿ, which is small and still positive.",
      contrast: {
        wrong: "Three half-lives remove everything.",
        right: "Three half-lives leave one eighth of the original mass.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Write a 12% annual decrease as a multiplier.",
      hint: "The new amount is 100% − 12% of the old amount.",
      answer: "0.88, because 88% of the old amount remains.",
      feedback: {
        correct: "You took the percentage off 100% before converting to a decimal.",
        incorrect:
          "A 12% decrease leaves 88%, so the multiplier is 0.88. It is not 0.12 or 1.12.",
      },
    },
    {
      id: "p2",
      prompt: "A population of 1,200 grows by 5% per year. What is the multiplier after 10 years?",
      hint: "Use 1.05 raised to 10, and not 1.05 × 10.",
      answer: "1.05¹⁰ ≈ 1.6289. The multiplier is about 1.6289; multiplying by 1,200 gives the population.",
      feedback: {
        correct: "You raised the multiplier to the number of years.",
        incorrect:
          "The exponent counts years, so it is 1.05¹⁰. The result is about 1.6289 times the start.",
      },
    },
    {
      id: "p3",
      prompt: "A 40 g sample loses half its mass every 8 years. How much remains after 24 years?",
      hint: "24 years holds three half-lives of 8 years.",
      answer: "40 × (1/2)³ = 5 g.",
      feedback: {
        correct: "You counted three half-lives and halved the mass three times.",
        incorrect:
          "24 ÷ 8 = 3 half-lives. The mass is 40 × 1/8 = 5 g, and not 40 − 3 × 20.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "£750 grows at 3.5% compound interest for four years. What is the amount to the nearest penny?",
      modelAnswer: "860.64",
      marking: [
        "Uses the multiplier 1.035 raised to 4.",
        "Rounds £860.642... to £860.64.",
      ],
      check: { accepted: ["860.64", "£860.64", "860.64 pounds"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A 64 g sample has a half-life of 7 years. How many grams remain after 21 years?",
      modelAnswer: "8",
      marking: [
        "Counts three half-lives in 21 years.",
        "Multiplies 64 by (1/2)³ to get 8 g.",
      ],
      check: { accepted: ["8", "8 g", "8 grams", "eight"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "£750 grows at 3.5% for four years. Compare simple interest with compound interest. Give both amounts. Say why the gap grows with time.",
      modelAnswer:
        "Simple interest pays 3.5% of the original £750 each year, so the total interest is 750 × 0.035 × 4 = £105 and the amount is £855. Compound interest applies 3.5% to the current balance, giving 750 × 1.035⁴ = £860.64. The gap is £5.64 after four years and grows because each year's interest is added to the base for the next year, so later interest is earned on earlier interest.",
      marking: [
        "Computes simple interest as four fixed payments of £26.25.",
        "Computes compound interest with the multiplier 1.035⁴.",
        "Explains that the gap grows because interest is earned on earlier interest.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "A 120 g sample halves every 20 years. A learner says that after 60 years none remains because 3 × 40 = 120. Explain the error and give the correct remaining mass.",
      modelAnswer:
        "The sample loses half of what remains in each 20-year interval, not a fixed 40 g. After one half-life 60 g remains, after two 30 g, and after three 15 g. The calculation is 120 × (1/2)³ = 15 g. The sample approaches zero but does not reach it in three half-lives, so subtracting three fixed 40 g amounts is the wrong model.",
      marking: [
        "Identifies that each half-life removes half of the current mass, not a fixed 40 g.",
        "Counts three half-lives in 60 years and applies (1/2)³.",
        "Computes 15 g and explains why the mass does not reach zero.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A patient takes 200 mg of a medicine that leaves the body at 15% per hour. A second dose is safe only when less than 40 mg remains. Estimate when the next dose can be taken. Explain why linear subtraction would be different and unsafe.",
      whyItTransfers:
        "The lesson uses annual and half-life examples. The medicine adds a safety threshold and an hourly rate, so the learner must solve an inequality with a repeated multiplier and compare it with the wrong linear model.",
      answer:
        "The remaining amount is 200 × 0.85ᵗ. Solve 200 × 0.85ᵗ < 40, so 0.85ᵗ < 0.2. Taking logs gives t > log(0.2)/log(0.85) ≈ 9.9 hours. A linear model subtracting 30 mg per hour would predict about 5.3 hours, but the body removes a percentage of what remains, so the true decay slows and the safe time is later.",
      marking: [
        "Writes the repeated-decay expression with multiplier 0.85.",
        "Solves the inequality using logarithms or systematic trial.",
        "Explains that linear subtraction removes too much early and predicts an unsafe early dose.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What multiplier represents a 9% increase?",
      answer: "1.09, because the new amount is 109% of the old amount.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "After four half-lives, what fraction remains?",
      answer: "One sixteenth, because (1/2)⁴ = 1/16.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why does an exponential growth curve bend upward?",
      answer:
        "The increase is proportional to the current amount, so as the amount grows the increase also grows.",
      when: "month-later",
    },
  ],
  summary: [
    "A percentage change is a multiplier: 1 + r for growth and 1 − r for decay.",
    "Repeated change raises the multiplier to the number of periods; it does not multiply the percentage by the periods.",
    "Half-life and doubling time count intervals, so the exponent is time divided by the interval.",
    "Exponential models assume a constant rate and no limiting factor; state that assumption when applying them.",
  ],
});

export const MATHS_LOGS = defineGapLesson({
  conceptId: "logs",
  subject: "maths",
  curriculum: {
    reference: "A-level Mathematics, algebra and functions: logarithms and solving exponential equations",
    level: "Key Stage 5",
    note:
      "Scope cites the A-level mathematics subject content for logarithms and exponential equations, not GCSE Mathematics. The examples are original.",
  },
  objectives: [
    {
      statement:
        "Interpret a logarithm as the exponent needed to produce a number and evaluate simple logarithms exactly.",
      evidence:
        "The learner evaluates log₂ 32 = 5 and log₃(1/9) = −2, explaining each as an exponent rather than a division.",
    },
    {
      statement:
        "Use logarithms to solve an exponential equation where the unknown is in the exponent.",
      evidence:
        "For 3ˣ = 20, the learner takes logs of both sides and obtains x = log 20 / log 3 ≈ 2.727.",
    },
    {
      statement:
        "Apply the laws of logarithms to combine or split terms, and state the domain restriction.",
      evidence:
        "The learner writes log a + log b = log(ab) and explains that logarithms are defined only for positive arguments.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["indices-intro", "growth-decay"],
    check: [
      {
        id: "d1",
        question: "What does 2⁵ equal, and what exponent gives 32?",
        answer: "2⁵ = 32, so the exponent that turns 2 into 32 is 5.",
        targets: ["indices-intro"],
      },
      {
        id: "d2",
        question: "Why can an exponential equation not be solved by subtracting the base?",
        answer:
          "The unknown is in the exponent, so the base is raised to an unknown power; inverse operations must undo exponentiation, not addition.",
        targets: ["growth-decay"],
      },
    ],
  },
  introduction: {
    hook:
              "A population doubles every 10 years. How long until it is 20 times the start? The equation is 2 to the power t/10 equals 20. The unknown sits in the exponent. Trial and improvement can narrow it. A logarithm answers it at once. The log tells you which exponent produces a number. It is the inverse question to raising a base to a power.",
    why:
      "Logs are often taught as button presses with no meaning. The meaning is an exponent. Once that is clear, the laws come from the index laws. Multiplying powers adds exponents, so adding logs multiplies the arguments. This lesson starts with exact powers. It moves to a change of base for an odd base. It keeps the domain visible, because a log of zero has no real value.",
  },
  explanation: [
    {
      heading: "A logarithm is an exponent",
      paragraphs: [
        "A logarithm answers a question about a power. It asks which exponent turns a chosen base into a given number. Read log₂ 32 as: two to what power makes 32? Since 2⁵ = 32, the value is 5. In the same way, log₁₀ 1000 = 3, because 10³ = 1000. The small number below the log is the base. The large number beside it is the argument. The answer is the exponent, not the argument itself. The base can be any positive number except one. Try log₃ 81: three to the fourth power is 81, so the answer is 4. Some answers come out negative. For log₂ (1/8), 2⁻³ = 1/8, so the value is −3. A negative log is no mistake. It simply records an exponent below zero.",
        "Two quick identities follow from the definition. Any valid base raised to zero gives one, so logₐ 1 = 0. Raising a base to one leaves it unchanged, so logₐ a = 1. The definition also fixes the domain. A positive base raised to any power stays positive. So zero and negative arguments have no real log. Your calculator reports an error there. That error states a fact about the domain, not a machine fault. Take care with the notation. A log written with no base means base ten in most texts. The symbol ln means base e, the natural log. Both obey the same laws. Only the base changes.",
      ],
    },
    {
      heading: "The laws come from adding exponents",
      paragraphs: [
        "The laws of logs come from the index laws. When you multiply two powers of the same base, the exponents add. Logs read that rule backwards. So log a + log b = log(ab), because the product holds the sum of the exponents. Division subtracts exponents, so log(a/b) = log a − log b. A power lifts to the front, so log(aⁿ) = n log a. None of these rules is new. Each one is an index law read the other way. Work an example with numbers: log 4 + log 9 = log 36. Also log 100 − log 4 = log 25. And 2 log 3 = log 9. Each line restates an index law.",
        "Each law needs matching bases and positive arguments. For example, log 4 + log 9 = log 36 with base ten. But log 4 + log₃ 9 cannot be combined directly. The bases differ, so a change of base must come first. Learners often miss this because the notation looks alike. State the base of every term before combining anything. A common slip is to write log a + log b = log(a + b). Test a = 10 and b = 90. The left side is log 10 + log 90, about 2.954. The right side is log 100, which is 2. The two sides differ.",
      ],
    },
    {
      heading: "Taking logs turns an exponent into a factor",
      paragraphs: [
        "Logs also undo exponentiation, which solves equations. Take 3ˣ = 20. Apply log to both sides, giving log(3ˣ) = log 20. The power law moves the exponent down: x log 3 = log 20. The unknown is now a multiplier, not an exponent. Divide and x = log 20 / log 3 ≈ 2.727. The base of the log must match on both sides. Check by substitution: 3 to the power 2.727 is about 20. The value lies between 2 and 3, because 3² = 9 and 3³ = 27. A trace helps here. For 5ˣ = 40, x = log 40 / log 5 ≈ 2.292. Check: 5² = 25 and 5³ = 125, so 2.292 is plausible.",
        "The change-of-base formula is the same division. logₐ b = log b / log a lets a calculator handle any base. Read it as a ratio of two logs sharing one base. That formula also solves half-life and growth questions. The same steps work whenever the unknown sits in an exponent. Before you answer, test the result against the nearest powers. That check shows a wrong base at once. A quick estimate checks the division before you compute. log 20 is about 1.301, log 3 about 0.477, and the ratio is 2.727.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "a is the base (no unit); b is the number (no unit); c is the power (no unit). The definition says logₐ b = c means aᶜ = b: a logarithm is the power you raise the base to.",
      notation: "logₐ b = c  ⇔  aᶜ = b, for a > 0, a ≠ 1, b > 0",
      caption:
        "log₂ 32 = 5 because 2⁵ = 32. The logarithm tells you the power: read the base below the log and the number you want after it.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x is a positive number (no unit); y is a positive number (no unit); a is the base (no unit). The product law says the logarithm of xy is the sum of their logs: multiply the numbers, add the powers.",
      notation: "logₐ(xy) = logₐ x + logₐ y",
      caption:
        "For x = 4 and y = 8 with base 2, log₂ 4 + log₂ 8 = 2 + 3 = 5, and log₂ 32 is also 5. The two sides agree, because 4 × 8 = 32, so the product law holds for any positive pair.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x is the positive input (no unit); y is its base-10 logarithm (no unit). The graph shows log₁₀ x is the power of 10 giving x, so y = 0 when x = 1 and x must be above 0.",
      notation: "y = log₁₀ x; domain x > 0; y = 0 at x = 1",
      caption:
        "The curve crosses the horizontal axis at x = 1 and never touches the vertical axis, because x must be above 0. Only positive inputs have a logarithm, so the curve never meets the vertical axis at x = 0.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Evaluate log₂ 32 without a calculator.",
      steps: [
        {
          move: "Ask which power of 2 gives 32: 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16, 2⁵ = 32.",
          why:
            "The logarithm is the exponent. So the task is to write 32 as a power of the given base.",
        },
        {
          move: "The exponent is 5, so log₂ 32 = 5.",
          why:
            "The definition says logₐ b = c exactly when aᶜ = b. Substituting 2⁵ = 32 confirms the value.",
        },
      ],
      answer: "log₂ 32 = 5.",
    },
    {
      id: "w2",
      prompt: "Solve 3ˣ = 20, giving the answer to three decimal places.",
      steps: [
        {
          move: "Take logarithms of both sides: log(3ˣ) = log 20.",
          why:
            "The same increasing function applies to both sides, so equality holds. The log is the inverse that brings the exponent down.",
        },
        {
          move: "Use the power law: x log 3 = log 20.",
          why:
            "The exponent moves to the front as a multiplier. The unknown is now outside the exponent, and easy to isolate.",
        },
        {
          move: "Divide: x = log 20 / log 3 ≈ 2.727.",
          why:
            "The answer lies between 2 and 3, because 3² = 9 and 3³ = 27. Substitution gives about 20.",
        },
      ],
      answer: "x = log 20 / log 3 ≈ 2.727.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "log(a + b) = log a + log b.",
      whyItFails:
        "The product law works for multiplication, and not for addition. Take a = 10 and b = 90. Then log 100 = 2, while log 10 + log 90 ≈ 2.954. The two sides differ, so the law is false. No simple law splits a sum.",
      correction:
        "Use log(ab) = log a + log b for a product. For a sum, simplify the sum first or leave it whole. Do not split it.",
      contrast: {
        wrong: "log(10 + 90) = log 10 + log 90",
        right: "log(10 × 90) = log 10 + log 90",
      },
    },
    {
      id: "m2",
      belief: "You can take the logarithm of any number, including zero and negatives.",
      whyItFails:
        "A positive base raised to any real power stays positive. So no real exponent gives zero or a negative result. The real log needs a positive argument. A calculator error reports the domain, and not a glitch.",
      correction:
        "State x > 0 before solving. An equation can give a log of zero or of a negative value. That branch then has no real solution.",
      contrast: {
        wrong: "log(−5) is just a negative logarithm.",
        right: "log(−5) has no real value; the domain is positive arguments only.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Evaluate log₃ 81.",
      hint: "Which power of 3 gives 81?",
      answer: "4, because 3⁴ = 81.",
      feedback: {
        correct: "You wrote 81 as a power of the base.",
        incorrect:
          "3⁴ = 81, so the exponent is 4. The logarithm is not 81 divided by 3.",
      },
    },
    {
      id: "p2",
      prompt: "Simplify log 6 + log 5 using one logarithm.",
      hint: "The sum of logs of one base is the log of the product.",
      answer: "log 30, because 6 × 5 = 30.",
      feedback: {
        correct: "You applied the product law forwards.",
        incorrect:
          "Adding logs multiplies the arguments, so log 6 + log 5 = log 30. It is not log 11.",
      },
    },
    {
      id: "p3",
      prompt: "Solve 2ˣ = 50 to three significant figures.",
      hint: "Take logs of both sides, then divide by log 2.",
      answer: "x = log 50 / log 2 ≈ 5.64.",
      feedback: {
        correct: "You brought the exponent down and divided by log 2.",
        incorrect:
          "Taking logs gives x log 2 = log 50, so x ≈ 5.64. It lies between 5 (32) and 6 (64).",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "What is log₅ 125?",
      modelAnswer: "3",
      marking: [
        "Expresses 125 as 5³.",
        "Reads the exponent 3 as the logarithm.",
      ],
      check: { accepted: ["3", "three"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "What is log₃(1/9)?",
      modelAnswer: "−2",
      marking: [
        "Recognises 1/9 as 3⁻².",
        "Reports the negative exponent rather than a positive one.",
      ],
      check: { accepted: ["-2", "−2", "negative two"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why log(ab) = log a + log b. Use the index law for multiplying powers. State the domain restriction and give one numerical check.",
      modelAnswer:
        "Write a = 10ᵐ and b = 10ⁿ, so log a = m and log b = n. Then ab = 10ᵐ × 10ⁿ = 10 to the power m + n, so log(ab) = m + n = log a + log b. The arguments must be positive because a positive base raised to a real power is positive. For example, log 4 + log 25 = log 100 = 2, and 4 × 25 = 100.",
      marking: [
        "Writes each argument as a power of the base and adds the exponents.",
        "Connects the added exponents to the sum of the logarithms.",
        "States that the arguments must be positive and supplies a numerical check.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Solve 5ˣ = 80, giving x to three significant figures.",
      modelAnswer: "2.72",
      marking: [
        "Takes logarithms of both sides to get x log 5 = log 80.",
        "Divides log 80 by log 5 and rounds 2.7227... to 2.72.",
      ],
      check: { accepted: ["2.72", "x = 2.72"] },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A bacterial culture doubles every 3 hours. Starting with 500 cells, how long until it reaches 20,000? Solve with logarithms. Explain why the answer is not 40 × 3 hours.",
      whyItTransfers:
        "The lesson solves bare exponential equations. The culture adds a starting amount and a doubling interval, so the learner must form the model 500 times 2 to the power t/3 equals 20,000 before taking logs.",
      answer:
        "Divide by 500: 2 to the power t/3 equals 40. Take logs: (t/3) log 2 = log 40, so t = 3 log 40 / log 2 ≈ 15.97 hours. The answer is not 40 × 3 because 40 is the factor increase, not the number of doublings; log₂ 40 ≈ 5.32 doublings are needed, and 5.32 × 3 ≈ 15.97 hours.",
      marking: [
        "Forms 500 times 2 to the power t/3 equal to 20,000 and divides by the starting amount.",
        "Takes logarithms and solves for t in hours.",
        "Explains that the factor 40 is not the number of doublings.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What is logₐ 1 for any valid base a?",
      answer: "0, because a⁰ = 1.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Write log(a/b) as a difference of logarithms.",
      answer: "log a − log b, for positive a and b.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why is the logarithm of a negative number undefined in the real numbers?",
      answer:
        "A positive base raised to any real exponent is positive, so no real exponent can produce a negative argument.",
      when: "month-later",
    },
  ],
  summary: [
    "A logarithm is the exponent needed to produce a number in a given base.",
    "The product, quotient and power laws are the index laws read in reverse.",
    "Taking logs brings an unknown exponent down as a multiplier, which makes the equation solvable.",
    "Logarithms require positive arguments and a valid base greater than zero but not equal to one.",
  ],
});

export const MATHS_CALCULUS_DIFF = defineGapLesson({
  conceptId: "calculus-diff",
  subject: "maths",
  curriculum: {
    reference: "A-level Mathematics, calculus: differentiation, gradients and stationary points",
    level: "Key Stage 5",
    note:
      "Scope cites the A-level mathematics subject content for differentiation and its applications, not GCSE Mathematics. The examples are original.",
  },
  objectives: [
    {
      statement:
        "Differentiate a polynomial using the power rule and evaluate the derivative at a point.",
      evidence:
        "For y = 3x² − 4x + 1, the learner writes dy/dx = 6x − 4 and evaluates the gradient at x = 2 as 8.",
    },
    {
      statement:
        "Find a stationary point by solving the derivative equal to zero and classify it using the second derivative or a sign change.",
      evidence:
        "For y = 3x² − 12x + 5, the learner solves 6x − 12 = 0 to get x = 2 and identifies the point as a minimum.",
    },
    {
      statement:
        "Use differentiation to solve an optimisation problem with a constraint.",
      evidence:
        "For a rectangle with perimeter 20, the learner writes area in one variable, differentiates, and finds the maximum at a square of side 5.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["functions", "indices-intro"],
    check: [
      {
        id: "d1",
        question: "What does f(2) mean for a function f?",
        answer:
          "It means the output of the function when the input is 2, not f multiplied by 2.",
        targets: ["functions"],
      },
      {
        id: "d2",
        question: "Simplify x⁵ divided by x².",
        answer:
          "x³, because dividing powers of the same base subtracts the exponents.",
        targets: ["indices-intro"],
      },
    ],
  },
  introduction: {
    hook:
      "A ball's height is h = 20t − 5t². Its gradient changes as it moves. It rises fast, slows, stops at the top, then falls. Differentiation gives the gradient at any instant. Setting the derivative to zero finds the moment the height stops changing. That moment is the maximum. A graph can suggest the point, and calculus proves it.",
    why:
      "The derivative is often taught as a rule for bringing down a power. The rule is useful, but the idea is a limit. The gradient of a curve at a point is the gradient of the tangent there. This lesson joins the rule to the geometry. It then uses stationary points and optimisation. The second derivative appears as a sorting tool, and not as a separate ritual.",
  },
  explanation: [
    {
      heading: "The derivative is the gradient at a point",
      paragraphs: [
        "A straight line keeps one gradient along its whole length. A curve changes slope, so its gradient belongs to a chosen point. Imagine two points on the curve and the chord between them. Slide one point toward the other. The chord steepens or flattens toward the tangent. The gradient of that tangent is the derivative. It measures the rate of change at that exact instant. The same idea applies to any smooth curve. At a sharp corner there is no single tangent, so no derivative exists.",
        "The power rule comes from that same limiting idea. For f(x) = xⁿ, compare f(x + h) with f(x). Expand (x + h)ⁿ using the binomial pattern. Replacing gives xⁿ plus n xⁿ⁻¹ h and smaller terms. Subtract xⁿ and divide by h. Every remaining term still carries a factor h. Let h shrink to zero and those terms vanish. Only n xⁿ⁻¹ survives. Test n = 2: the quotient is 2x + h. As h tends to zero this gives 2x. That derivation shows why the rule works.",
        "Two more rules finish the job for polynomials. A constant number has zero gradient, because its graph is flat. So a constant term differentiates to zero. A constant multiplier stays in front of the derivative. Together these rules let you differentiate any polynomial term by term. Every curve in this lesson is a polynomial. For example, y = 4x³ − 7x + 2 becomes dy/dx = 12x² − 7. Check each term again before you trust a gradient.",
      ],
    },
    {
      heading: "Stationary points are where the gradient is zero",
      paragraphs: [
        "At a maximum or a minimum, the tangent runs flat. That means the derivative equals zero there. Solve dy/dx = 0 to find the x values of stationary points. Put each x back into the original equation to get y. A flat spot is not always a turn. A point of inflection is stationary too, yet the curve continues in the same direction. A zero gradient alone therefore settles nothing. Work it on y = 3x² − 12x + 5. The derivative is 6x − 12, which is zero at x = 2. The y value there is −7.",
        "The second derivative describes how the gradient itself changes. Differentiate once more to find it. If the second derivative is positive, the gradient is growing. The curve bends upward, so the point is a minimum. If it is negative, the gradient is shrinking. The curve bends downward, so the point is a maximum. When it is zero, the test gives no answer. Then check the sign of dy/dx just either side. For that example the second derivative is 6, which is positive. So the point (2, −7) is a minimum.",
      ],
    },
    {
      heading: "Optimisation turns a constraint into one variable",
      paragraphs: [
        "An optimisation problem asks for a largest or smallest value. A constraint ties two variables together. Use the constraint to rewrite the target in one variable. For a rectangle with perimeter 20, the sides are x and 10 − x. The area is A = x(10 − x) = 10x − x². Differentiate to get 10 − 2x. Set this to zero and x = 5. The second derivative is negative, so the area is a maximum there. Sides of 5 and 5 give area 25. The best rectangle for a fixed perimeter is always a square.",
        "The allowed domain belongs in every answer. A side length must be positive, so x lies between 0 and 10. A stationary point outside that range means nothing here. The two ends of the range are candidates as well. Compare them with the stationary value before you conclude. Differentiation finds the turning points. It does not tell you whether a boundary wins. Check both.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "a is the coefficient (no unit); x is the variable (no unit); n is the power (no unit); d/dx is the derivative (no unit). The rule says d/dx of axⁿ is n·a·xⁿ⁻¹: multiply by n, lower the power by one.",
      notation: "d/dx (axⁿ) = an x^(n−1); d/dx (constant) = 0",
      caption:
        "For the expression 3x² − 4x + 1, the derivative is 6x − 4. The constant 1 disappears, because it does not change the gradient at any point, and the −4x term leaves −4.",
    },
    {
      id: "r2",
      kind: "maths.graph",
      body:
        "d/dx = gradient, no unit; x = input, no unit; y = output, no unit. At x = 2, y = 3x² − 12x + 5 has zero gradient; x² means x squared, and (2, −7) is the minimum.",
      notation: "dy/dx = 0 at x = 2; y = 3x² − 12x + 5 has a minimum at (2, −7)",
      caption:
        "The gradient is negative just before x = 2 and positive just after, so the point (2, −7) is a minimum. The curve turns upward there, which is why the gradient is zero.",
      figure: {
        spec: {
          kind: "scatter",
          xLabel: "x",
          yLabel: "y",
          xMin: 0,
          xMax: 4,
          yMin: -10,
          yMax: 12,
          points: [
            { x: 0, y: 5 },
            { x: 1, y: -4 },
            { x: 2, y: -7 },
            { x: 3, y: -4 },
            { x: 4, y: 5 },
          ],
        },
        caption:
          "The curve y = 3x² − 12x + 5 falls to a lowest point at (2, −7), where the tangent is horizontal, then rises. The plotted points make the turning point visible; the second derivative confirms it is a minimum.",
      },
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x, y are sides (metres); P is perimeter (metres); A is area (square metres). The rule gives P = 2x + 2y = 20, so y = 10 − x and A = 10x − x²; squared means times itself.",
      notation: "P = 2x + 2y = 20 ⇒ y = 10 − x; A = x(10 − x) = 10x − x²",
      caption:
        "Differentiating gives 10 − 2x, so x = 5 and y = 5. The maximum area is 25 square units, and a square attains it here. That shape is the best one for any fixed length of wall.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Differentiate y = 3x² − 4x + 1 and find the gradient at x = 2.",
      steps: [
        {
          move: "Differentiate term by term: 3x² becomes 6x, −4x becomes −4, and 1 becomes 0.",
          why:
            "The power rule multiplies by the exponent, then reduces it by one. A constant has zero gradient, so it disappears.",
        },
        {
          move: "Write dy/dx = 6x − 4.",
          why:
            "The derivative is a new function. It gives the gradient at any x, and not a single number.",
        },
        {
          move: "Substitute x = 2: 6(2) − 4 = 8.",
          why:
            "The value 8 is the gradient of the tangent at x = 2. It is positive, so the curve rises there.",
        },
      ],
      answer: "dy/dx = 6x − 4, and the gradient at x = 2 is 8.",
    },
    {
      id: "w2",
      prompt:
        "Find the stationary point of y = 3x² − 12x + 5 and classify it.",
      steps: [
        {
          move: "Differentiate: dy/dx = 6x − 12.",
          why:
            "The power rule gives 6x from 3x² and −12 from −12x. The constant 5 vanishes.",
        },
        {
          move: "Set the derivative to zero: 6x − 12 = 0, so x = 2.",
          why:
            "A stationary point has a horizontal tangent. That is exactly a zero derivative.",
        },
        {
          move: "Substitute x = 2 into the original: y = 12 − 24 + 5 = −7.",
          why:
            "The y value belongs to the original curve, and not to the derivative. The second derivative is 6 > 0, so the curve turns upward at a minimum.",
        },
      ],
      answer: "The stationary point is (2, −7), a minimum.",
    },
    {
      id: "w3",
      prompt:
        "A rectangle has perimeter 20 cm. Find the dimensions that maximise its area.",
      steps: [
        {
          move: "Let the sides be x and y. The perimeter gives 2x + 2y = 20, so y = 10 − x.",
          why:
            "The constraint removes one variable. Without it, many rectangles share the perimeter and hold different areas.",
        },
        {
          move: "Write the area A = x(10 − x) = 10x − x², with 0 < x < 10.",
          why:
            "The domain comes from the sides being positive. A point outside it would not describe a rectangle.",
        },
        {
          move: "Differentiate: dA/dx = 10 − 2x. Set it to zero to get x = 5, so y = 5 and A = 25.",
          why:
            "The second derivative is −2, so the point is a maximum. The square holds the largest area for this perimeter.",
        },
      ],
      answer: "The maximum area is 25 cm² for a 5 cm by 5 cm square.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "The derivative of 3x² is 3x, because the 2 is removed.",
      whyItFails:
        "The power rule multiplies by the exponent first, then reduces it. So 3x² becomes 2 × 3x = 6x. Dropping the 2 halves the gradient. At x = 1 the true derivative is 6, and not 3.",
      correction:
        "Bring the exponent down as a multiplier, then subtract one from the exponent. Check the coefficient before simplifying.",
      contrast: {
        wrong: "d/dx(3x²) = 3x",
        right: "d/dx(3x²) = 6x",
      },
    },
    {
      id: "m2",
      belief: "Every point where the derivative is zero is a maximum or minimum.",
      whyItFails:
        "A point of inflection can also have zero gradient. y = x³ at x = 0 does exactly that. The curve flattens and keeps going the same way. A zero gradient is needed for a turn, and not enough for one.",
      correction:
        "Check the second derivative, or the gradient sign on both sides. A sign change means a turn, and no sign change means an inflection.",
      contrast: {
        wrong: "dy/dx = 0, so it must be a minimum.",
        right: "dy/dx = 0, so it is stationary; check the second derivative or sign change to classify it.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Differentiate y = 5x³ − 2x + 7.",
      hint: "Apply the power rule to each term. The constant disappears.",
      answer: "dy/dx = 15x² − 2.",
      feedback: {
        correct: "You multiplied by each exponent and reduced it by one.",
        incorrect:
          "5x³ becomes 15x², −2x becomes −2, and 7 becomes 0. The derivative is 15x² − 2.",
      },
    },
    {
      id: "p2",
      prompt: "Find the stationary point of y = x² − 6x + 4.",
      hint: "Differentiate, set to zero, then substitute back for y.",
      answer: "dy/dx = 2x − 6 = 0 gives x = 3; y = 9 − 18 + 4 = −5, so (3, −5).",
      feedback: {
        correct: "You found x from the derivative, and y from the original.",
        incorrect:
          "The derivative gives x = 3. The y value comes from the original equation, which gives −5. The point is (3, −5).",
      },
    },
    {
      id: "p3",
      prompt:
        "A rectangle has perimeter 24 cm. Write its area as a function of one side. Find the maximum.",
      hint: "If the sides are x and 12 − x, the area is x(12 − x).",
      answer: "A = 12x − x², dA/dx = 12 − 2x = 0 gives x = 6, so the maximum area is 36 cm².",
      feedback: {
        correct: "You used the perimeter to remove one variable before differentiating.",
        incorrect:
          "The sides are x and 12 − x, so A = 12x − x². The derivative gives x = 6 and A = 36 cm².",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "For y = 2x³ − 5x² + x, what is the gradient at x = 2?",
      modelAnswer: "5",
      marking: [
        "Differentiates to 6x² − 10x + 1.",
        "Substitutes x = 2 to get 24 − 20 + 1 = 5.",
      ],
      check: { accepted: ["5", "five"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "At what x-coordinate is the stationary point of y = x² − 8x + 3?",
      modelAnswer: "4",
      marking: [
        "Differentiates to 2x − 8.",
        "Solves 2x − 8 = 0 to get x = 4.",
      ],
      check: { accepted: ["4", "four", "x = 4"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why a zero derivative marks a stationary point. Explain why it does not prove a maximum or minimum. Use y = x³ at x = 0 as an example.",
      modelAnswer:
        "A zero derivative means the tangent is horizontal, which happens at maxima, minima and points of inflection. For y = x³, dy/dx = 3x², which is zero at x = 0, but the gradient is positive on both sides, so the curve does not turn. The second derivative is also zero there, so a sign table is needed; the point is an inflection, not an extremum.",
      marking: [
        "Defines a stationary point as one with zero gradient.",
        "Explains that a point of inflection can also have zero gradient.",
        "Uses y = x³ to show no sign change and classifies it as an inflection.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "A rectangle has perimeter 16 cm. What is its maximum possible area in cm²?",
      modelAnswer: "16",
      marking: [
        "Writes the sides as x and 8 − x, so the area is x(8 − x).",
        "Differentiates to 8 − 2x, solves x = 4, and computes 4 × 4 = 16 cm².",
      ],
      check: { accepted: ["16", "16 cm²", "16 square centimetres"] },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A farmer has 60 m of fencing to enclose a rectangular pen against an existing straight wall, so only three sides need fencing. Find the dimensions that maximise the area. Compare this with a four-sided pen of the same perimeter. Explain why the answers differ.",
      whyItTransfers:
        "The lesson optimises a rectangle with a fixed perimeter. The wall removes one side from the constraint, so the learner must rebuild the area function and interpret a different domain rather than reuse the earlier answer.",
      answer:
        "Let the two sides perpendicular to the wall be x and the side parallel be 60 − 2x. Area = x(60 − 2x) = 60x − 2x². dA/dx = 60 − 4x = 0 gives x = 15, so the parallel side is 30 m and the maximum area is 450 m². A four-sided pen with 60 m has a maximum square of 15 m by 15 m, area 225 m². The wall allows the same fencing to cover twice the area because one side is free.",
      marking: [
        "Uses only three fenced sides in the constraint.",
        "Differentiates the correct area function and finds 15 m by 30 m.",
        "Compares 450 m² with the four-sided maximum and explains the wall's effect.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Differentiate x⁴.",
      answer: "4x³.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What does a positive second derivative tell you about a stationary point?",
      answer:
        "The gradient is increasing, so the curve is concave up and the point is a local minimum.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why does a constant term disappear when differentiating?",
      answer:
        "A constant shifts the graph vertically without changing its gradient, so its rate of change is zero.",
      when: "month-later",
    },
  ],
  summary: [
    "The derivative is the gradient of the tangent at a point, not the gradient of the whole curve.",
    "The power rule multiplies by the exponent and reduces it by one; constants differentiate to zero.",
    "A stationary point has zero gradient; classify it with the second derivative or a sign change.",
    "Optimisation uses the constraint to write the quantity in one variable, then differentiates within the valid domain.",
  ],
});
