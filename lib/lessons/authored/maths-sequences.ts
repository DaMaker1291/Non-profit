import type { AuthoredLesson } from "../../lesson-contract";

// A SEQUENCE IS A RULE ATTACHED TO POSITIONS, NOT A LIST TO CONTINUE BY FEEL.
//
// The concept is stage 1 and declares algebraic notation as its prerequisite,
// because position-to-term rules use it from the first explanation. The central move is
// the distinction between a term-to-term rule (what changes from one term to the
// next) and a position-to-term rule (what the nth term is). The second is what
// makes a distant term reachable without listing every term before it.
export const MATHS_SEQUENCES: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "sequences",
  version: "1.1.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, algebra: sequences, term-to-term and position-to-term rules, arithmetic sequences, geometric sequences and the nth term",
    level: "Key Stage 3 to GCSE Foundation",
    note:
      "Scope cited against the published subject content. The lesson treats a sequence as a function from position to term, derives the nth term of an arithmetic sequence from its common difference, and includes geometric sequences and a quadratic contrast. No specification or textbook text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Describe a sequence by a term-to-term rule and use it to find the next terms, including arithmetic and geometric sequences.",
      evidence:
        "For 4, 7, 10, 13 the learner states the rule add 3 and finds 16 and 19; for 3, 6, 12, 24 the learner states multiply by 2 and finds 48, distinguishing a common difference from a common ratio.",
    },
    {
      statement:
        "Find and use a position-to-term rule for an arithmetic sequence, and explain why the coefficient of n is the common difference.",
      evidence:
        "The learner derives the nth term of 5, 9, 13, 17 as 4n + 1, checks it at n = 1 and n = 4, and uses it to find the 20th term without listing twenty terms.",
    },
    {
      statement:
        "Use a position-to-term rule to find a missing term or a distant term, and test whether a proposed rule generates the given sequence.",
      evidence:
        "The learner finds the missing term in 2, 7, 12, ?, 22 as 17 from the rule 5n − 3, and rejects 4n for 5, 9, 13, 17 because it gives 4, 8, 12, 16.",
    },
  ],

  priorKnowledge: {
    // Position-to-term rules use algebraic notation from the first explanation:
    // 4n means 4 × n. The check confirms that reading before the lesson relies
    // on it, so the dependency is declared rather than silently assumed.
    conceptIds: ["algebra-expressions"],
    check: [
      {
        id: "d1",
        question: "What is the value of 4n when n = 3?",
        answer:
          "12, because 4n means 4 multiplied by n, and 4 × 3 = 12. The letter is a placeholder for the position number.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d2",
        question: "What is the difference between 7 and 13, and between 13 and 19?",
        answer:
          "Both differences are 6. Subtracting the earlier number from the later one gives the change from one term to the next.",
        targets: [],
      },
    ],
  },

  introduction: {
    hook:
      "A theatre has 20 seats in row one. Row two has 23 and row three has 26. Row four has 29. You could add three seats row by row until row 30. That is twenty-six additions. A rule is faster: seats = 3n + 17. Row 30 has 3 × 30 + 17 = 107 seats. The pattern is not a list to remember. It is a rule that turns a position into a term.",
    why:
      "Sequences are the first place algebra describes a pattern. It does not solve an equation here. A term-to-term rule says what comes next. A position-to-term rule says what happens at any position. Learners often stop at the first rule. Then they count to a distant term, which is slow and easy to lose. This lesson separates the two rules. It builds the nth term from the common difference. It uses the same position idea for geometric and quadratic patterns. So sequence does not mean add the same number. If 4n is unfamiliar, read it as 4 × n. The letter n stands for the position number.",
  },

  explanation: [
    {
      heading: "A sequence is ordered, and a rule explains the order",
      paragraphs: [
        "A sequence is a list of numbers in a fixed order. Each number is a term. The order matters: 2, 5, 8 is a different sequence from 8, 5, 2. A term-to-term rule says how to get from one term to the next. In 4, 7, 10, 13 the rule is add 3. The next terms are 16 and 19. In 3, 6, 12, 24 the rule is multiply by 2. The next terms are 48 and 96. The first is arithmetic, because the difference is constant. The second is geometric, because the ratio is constant.",
        "Writing the rule in words is the mathematics, not a warm-up. A rule that says add 3 predicts every later term. A list of four terms predicts nothing beyond itself. Subtract to find the difference between terms. Divide one term by the previous one to find the ratio. Arithmetic sequences have a common difference. Geometric sequences have a common ratio. Some sequences are neither. The square numbers 1, 4, 9, 16 have differences 3, 5, 7. Those differences change, so no single addition fits.",
      ],
    },
    {
      heading: "The nth term turns a position into a term",
      paragraphs: [
        "The position of a term is its term number. The first term is at position 1 and the second at position 2. The general position is n. A position-to-term rule, or nth term, gives the term from n. For 5, 9, 13, 17 the difference is 4, so the rule starts 4n. At n = 1, 4n gives 4, but the first term is 5. So the rule needs one more: 4n + 1. Checking n = 2 gives 9 and n = 4 gives 17. The adjustment works for every term.",
        "The coefficient of n is the common difference. Each step from one position to the next adds one more copy of that difference. The constant at the end makes the first term correct. That gives a reliable method. Find the difference and write it before n. Compare the first term with the value at n = 1. Then add or subtract the gap. The method is not a trick. It follows because the sequence is a straight-line link between position and term.",
      ],
    },
    {
      heading: "Not every sequence is arithmetic",
      paragraphs: [
        "Geometric sequences multiply by a fixed ratio. The sequence 3, 6, 12, 24 has ratio 2. Its nth term is 3 × 2ⁿ⁻¹. The first term is 3 and each later position doubles one more time. The exponent is n − 1 because the first term is not doubled yet. A geometric sequence can grow fast. Its graph curves upward rather than forming a straight line.",
        "Quadratic sequences have a constant second difference. For 1, 4, 9, 16 the first differences are 3, 5, 7. The second differences are 2, 2, so the rule holds an n² term. A learner who fits 4n + something to a quadratic will find no constant works. Inspect the differences first. A constant first difference means arithmetic. A constant second difference means quadratic. A constant ratio means geometric.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "n is the position number, a count with no unit. The rule shows an arithmetic sequence adds 3 each time, and the position-to-term rule 3n + 1 gives the term at position n, so n = 10 gives 31.",
      notation: "4, 7, 10, 13, ...   ·   term-to-term: add 3   ·   position-to-term: 3n + 1   ·   n = 10 → 31",
      caption:
        "The common difference is 3, so the rule starts with 3n. At n = 1, 3n is 3 but the first term is 4. So the rule is 3n + 1. The tenth term is 31, without listing ten terms.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "n is the position number, a count with no unit. The table shows each term follows the rule 4n + 1: substituting n=1 gives 5 and n=4 gives 17.",
      notation: "n: 1, 2, 3, 4   ·   term: 5, 9, 13, 17   ·   rule: 4n + 1   ·   4(1) + 1 = 5, 4(4) + 1 = 17",
      caption:
        "The table checks the rule. Every pair must satisfy the same expression. A rule that fits the first term but fails the fourth has only been guessed.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body:
        "n is the position number, a count with no unit; the power means repeated multiplication. The sequence 3, 6, 12, 24 doubles each time, so its ratio is 2 and the nth term is 3 × 2ⁿ⁻¹.",
      notation: "positions 1, 2, 3, 4 → terms 3, 6, 12, 24   ·   ratio 2   ·   nth term 3 × 2ⁿ⁻¹",
      caption:
        "The points for 3, 6, 12, 24 do not rise by equal steps. They double. The ratio is constant even though the difference is not, so the sequence is geometric.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Find the nth term of the sequence 5, 9, 13, 17.",
      steps: [
        {
          move:
            "Subtract consecutive terms: 9 − 5 = 4, 13 − 9 = 4 and 17 − 13 = 4. The common difference is 4.",
          why:
            "The common difference is the amount added at each position. It is also the coefficient of n. One more position adds one more copy of the difference.",
        },
        {
          move:
            "Write 4n and test the first position. At n = 1, 4n = 4, but the first term is 5. So the rule needs +1.",
          why:
            "The coefficient gives the right step and the wrong starting value. Compare the first term with the value at n = 1 to find the constant.",
        },
        {
          move:
            "The rule is 4n + 1. Check n = 4: 4 × 4 + 1 = 17, which matches the fourth term.",
          why:
            "A rule is correct only if it reproduces every given term. Checking the fourth term catches an adjustment that fits only the first one.",
        },
      ],
      answer: "4n + 1",
    },
    {
      id: "w2",
      prompt: "Find the next two terms and the nth term of 3, 6, 12, 24.",
      steps: [
        {
          move:
            "Divide each term by the one before it: 6 ÷ 3 = 2, 12 ÷ 6 = 2 and 24 ÷ 12 = 2. The common ratio is 2.",
          why:
            "A geometric sequence has a constant ratio, not a constant difference. Dividing is the test that tells the two apart.",
        },
        {
          move:
            "Multiply the last term by 2 twice: 24 × 2 = 48 and 48 × 2 = 96. The next two terms are 48 and 96.",
          why:
            "The term-to-term rule applies the same multiplier at every step. Two applications give the next two terms without the nth term.",
        },
        {
          move:
            "The first term is 3 and each later position doubles one more time. So the nth term is 3 × 2ⁿ⁻¹. Check n = 4: 3 × 2³ = 24.",
          why:
            "The exponent is n − 1 because the first term is not doubled yet. Recovering 24 checks the first term and the number of doublings.",
        },
      ],
      answer: "48 and 96; nth term 3 × 2ⁿ⁻¹",
    },
    {
      id: "w3",
      prompt: "The sequence is 2, 7, 12, ?, 22. Find the missing term and the nth term.",
      steps: [
        {
          move:
            "Find the common difference from the terms beside the gap. 7 − 2 = 5. Then 22 is two steps after 12, so each step is 5.",
          why:
            "The gap does not stop the difference being found. The known terms fix the step. The missing term must follow the same rule.",
        },
        {
          move:
            "Add 5 to 12 to get 17. Check 17 + 5 = 22. The missing term is 17.",
          why:
            "The missing term is one step after 12, so the difference gives it. The next term confirms that the same difference continues.",
        },
        {
          move:
            "The difference is 5, so start with 5n. At n = 1, 5n = 5 but the first term is 2, so subtract 3. The rule is 5n − 3. Check n = 4: 5 × 4 − 3 = 17.",
          why:
            "The coefficient is the difference and the constant adjusts the first term. Checking position four gives 17, so rule and gap agree.",
        },
      ],
      answer: "17; nth term 5n − 3",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "The nth term is the common difference multiplied by n.",
      whyItFails:
        "The coefficient gives the right step and maybe the wrong starting value. For 5, 9, 13, 17 the difference is 4. But 4n gives 4, 8, 12, 16, which is the sequence shifted down by one. The first term is 5, so the rule needs +1. Without that adjustment every term is wrong, even though the gaps are right.",
      correction:
        "Find the difference and write it before n. Compare the first term with the value at n = 1. Adjust by the gap, then check a later term.",
      contrast: {
        wrong: "5, 9, 13, 17 has nth term 4n",
        right: "5, 9, 13, 17 has nth term 4n + 1, because 4(1) + 1 = 5",
      },
    },
    {
      id: "m2",
      belief: "A sequence that grows quickly is arithmetic if the differences look like a pattern.",
      whyItFails:
        "Arithmetic sequences have a constant first difference. The sequence 3, 6, 12, 24 has differences 3, 6 and 12. Those are not constant. Its ratio is 2 every time, so it is geometric. Adding to fit the gaps would predict 36 next. The rule gives 48.",
      correction:
        "Test the differences and the ratios. A constant difference means arithmetic. A constant ratio means geometric. If neither is constant, look for a quadratic or another kind.",
      contrast: {
        wrong: "3, 6, 12, 24 adds increasing amounts, so it is arithmetic",
        right: "3, 6, 12, 24 multiplies by 2 each time, so it is geometric",
      },
    },
    {
      id: "m3",
      belief: "The 10th term comes from substituting the term's value into the rule, not its position.",
      whyItFails:
        "The input to an nth-term rule is the position, not the term. For 4n + 1, the 10th term is 4 × 10 + 1 = 41. Substituting 41 gives 165, which is the term at position 41. The confusion reverses the direction of the rule.",
      correction:
        "Decide whether the number you have is a position or a term. To find a term, substitute its position for n. To find a position, solve the rule equal to that term.",
      contrast: {
        wrong: "the 10th term of 4n + 1 is 4(41) + 1 = 165",
        right: "the 10th term is 4(10) + 1 = 41",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Find the nth term of 6, 10, 14, 18. Use it to find the 20th term.",
      hint:
        "The common difference is 4, so start with 4n. Compare 4n at n = 1 with the first term. Then adjust.",
      answer: "4n + 2; the 20th term is 4 × 20 + 2 = 82",
      feedback: {
        correct:
          "The difference gave the coefficient. The first term gave the adjustment. Substituting n = 20 gave the distant term without listing it.",
        incorrect:
          "The difference is 4, but 4n gives 4 at n = 1. So the rule is 4n + 2. The 20th term is 82, not 80. The adjustment applies at every position.",
      },
    },
    {
      id: "p2",
      prompt: "Find the next two terms of 2, 6, 18, 54.",
      hint:
        "Divide one term by the previous term. If the ratio is constant, multiply the last term by it twice.",
      answer: "162 and 486, because the common ratio is 3",
      feedback: {
        correct:
          "You tested the ratio, not the difference. That recognised a geometric sequence, and you applied the multiplier twice.",
        incorrect:
          "The terms multiply by 3 each time. 6 ÷ 2 = 3, 18 ÷ 6 = 3 and 54 ÷ 18 = 3. The next terms are 162 and 486, not 58 and 62.",
      },
    },
    {
      id: "p3",
      prompt:
        "Find the nth term of 10, 16, 22, 28. Use it to find the 50th term.",
      hint:
        "The common difference is 6, so start with 6n. Compare 6n at n = 1 with the first term. Then adjust.",
      answer:
        "6n + 4; the 50th term is 6 × 50 + 4 = 304",
      feedback: {
        correct:
          "The difference gave the coefficient. The first term gave the adjustment. Substituting n = 50 reached the distant term directly.",
        incorrect:
          "The difference is 6 and 6n gives 6 at n = 1. So the rule is 6n + 4. The 50th term is 304, not 300.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "A sequence has nth term 5n − 2. Find the 12th term.",
      modelAnswer: "58",
      marking: [
        "Substitutes n = 12 into the position-to-term rule.",
        "Calculates 5 × 12 − 2 = 58.",
      ],
      check: { accepted: ["58"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "The sequence is 3, 7, 11, 15. A learner says the nth term is 4n. Explain why that rule is wrong and give the correct rule.",
      modelAnswer:
        "The common difference is 4, so the rule starts with 4n, but at n = 1, 4n gives 4 while the first term is 3. The rule must be shifted down by 1: 4n − 1. Checking n = 2 gives 7, n = 3 gives 11 and n = 4 gives 15, so the adjustment works for every term. The rule 4n would generate 4, 8, 12, 16, which has the right gaps but the wrong starting value.",
      marking: [
        "Identifies the common difference of 4 and the correct coefficient 4n.",
        "Compares 4n at n = 1 with the first term, 3, and finds the adjustment −1.",
        "Gives 4n − 1 and checks at least one later term.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Find the next term of 80, 40, 20, 10.",
      modelAnswer: "5",
      marking: [
        "Recognises the common ratio of 1/2 rather than a constant difference.",
        "Multiplies 10 by 1/2 to obtain 5.",
      ],
      check: { accepted: ["5"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A tiling pattern uses 5 tiles in figure 1, 8 tiles in figure 2 and 11 tiles in figure 3. Find the nth-term rule for the number of tiles. Use it for figure 20. Find the first figure that uses more than 100 tiles.",
      whyItTransfers:
        "The learner has to move from a visual growth pattern to an arithmetic sequence, then use the rule in two directions: forwards to a distant figure and backwards to find which position first crosses a bound. The last question cannot be answered by continuing the list, which is why the position-to-term rule is the tool.",
      answer:
        "The common difference is 3, so the rule is 3n + 2: at n = 1, 3n is 3 and the first figure has 5, so the adjustment is +2. Figure 20 has 3 × 20 + 2 = 62 tiles. For more than 100, solve 3n + 2 > 100, so 3n > 98 and n > 32.67; the first whole position is n = 33, with 3 × 33 + 2 = 101 tiles. Figure 32 has 98 tiles, so figure 33 is the first to exceed 100.",
      marking: [
        "Finds the common difference 3 and writes 3n + 2, checking it against at least one figure.",
        "Substitutes n = 20 to get 62 tiles.",
        "Solves or tests the inequality to find n = 33, and checks that figure 32 has 98 tiles.",
        "Explains why the answer is the first whole position rather than 32.67.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Find the next two terms of 11, 15, 19, 23.",
      answer:
        "27 and 31, because the common difference is 4. The nth term would be 4n + 7, and substituting n = 5 and n = 6 gives 27 and 31.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Find the nth term of 7, 12, 17, 22.",
      answer:
        "5n + 2. The difference is 5, and 5n at n = 1 is 5, which is 2 less than the first term.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Is 2, 6, 18, 54 arithmetic or geometric? Give the rule.",
      answer:
        "Geometric, because each term is multiplied by 3. The nth term is 2 × 3ⁿ⁻¹, and the next term is 162.",
      when: "month-later",
    },
  ],

  summary: [
    "A term-to-term rule tells you how to get the next term; a position-to-term rule gives any term directly from its position.",
    "An arithmetic sequence has a constant difference, so its nth term is of the form an + b, where a is the common difference.",
    "A geometric sequence has a constant ratio, so its nth term multiplies the first term by a power of that ratio.",
    "Find the difference or ratio first, then check the rule at more than one position; a rule that fits only the first term is a guess.",
    "A distant term is found by substituting its position, not by continuing the list.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Each sequence is read as an ordered list with its positions named, and every rule is read as a sentence — for example, the nth term is four n plus one — rather than as a string of symbols.",
    },
    {
      need: "dyslexia",
      alternative:
        "The difference and the adjustment are written on separate lines, so the rule is built in two visible steps rather than appearing as one unexplained expression.",
    },
    {
      need: "motor",
      alternative:
        "Terms and rules are typed; no drag-and-drop ordering or interactive graph manipulation is required.",
    },
    {
      need: "colour-vision",
      alternative:
        "The table and the graph are both described by their values and their constant difference or ratio, so no pattern depends on colour alone.",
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
        "All explanations, examples, practice, assessments and the tiling transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for algebra and sequences.",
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
