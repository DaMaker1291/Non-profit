import type { AuthoredLesson } from "../../lesson-contract";

// PROBABILITY IS A MEASURE ON A SET OF OUTCOMES, NOT A FORMULA TO MATCH.
//
// The reported failures are not arithmetic. They are assumptions: adding
// probabilities of overlapping events and counting the overlap twice, reading
// "mutually exclusive" as "independent", treating "at least one" as "exactly
// one", and applying a repeated-trials formula to draws that are not
// independent. This lesson makes the sample space and its equally-likely
// assumption explicit, derives the addition rule from a Venn count, and derives
// the at-least-one rule from the complement rather than presenting it as a
// formula. The transfer is a diagnostic test, where ignoring the base rate is
// the same error in a setting the lesson never mentions.
export const MATHS_PROBABILITY_BASICS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "probability-basics",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, probability: the probability scale, equally likely outcomes, relative frequency, complementary events, mutually exclusive events, the addition rule, independent events and tree diagrams",
    level: "Key Stage 3 to GCSE Foundation and Higher",
    note:
      "Scope cited against the published GCSE mathematics subject content for probability. The lesson keeps the sample-space assumption explicit, derives the addition rule rather than asking for recall, and separates mutually exclusive from independent. No specification, textbook or commercial lesson text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Construct a sample space, count favourable outcomes, and state the assumption that makes a probability count valid.",
      evidence:
        "For two dice the learner lists the 36 ordered outcomes, finds six ways to make 7 and one way to make 12, and says the count is valid only because the dice are fair and the outcomes are equally likely.",
    },
    {
      statement:
        "Use the complement, the mutually exclusive addition rule and the general addition rule with the intersection, and say which one a situation requires.",
      evidence:
        "The learner computes P(not A) = 1 − P(A), adds 0.3 and 0.5 for mutually exclusive events, and computes 18/30 + 12/30 − 6/30 = 4/5 for two overlapping groups rather than 30/30.",
    },
    {
      statement:
        "Distinguish mutually exclusive from independent, and calculate repeated independent trials and at least one success from the complement.",
      evidence:
        "The learner explains that a heart and a spade cannot both occur while a heart and a king can, computes P(at least one head in three tosses) = 7/8, and does not apply 1 − (1 − p)ⁿ to a draw without replacement.",
    },
  ],

  priorKnowledge: {
    // The genome declares NO prerequisites for probability-basics. The two checks
    // probe skills the lesson uses — a fraction of a whole and a percentage of a
    // count — without claiming a graph edge that does not exist.
    conceptIds: [],
    check: [
      {
        id: "d1",
        question: "A bag has 5 red and 3 green counters. What fraction of the counters is red?",
        answer:
          "5/8. There are 5 + 3 = 8 counters in total and 5 are red, so the fraction is 5/8. The denominator is the whole set, not the number of colours.",
        targets: ["fractions"],
      },
      {
        id: "d2",
        question: "What is 40% of 30?",
        answer:
          "12. Ten per cent of 30 is 3, so 40% is 4 × 3 = 12. Percentages are fractions of 100, and the same 'part of the whole' idea is what a probability records.",
        targets: ["percentages"],
      },
    ],
  },

  introduction: {
    hook:
      "In a group of 30 students, 18 like football. Twelve like tennis and 6 like both. How many like at least one sport? The tempting answer is 18 + 12 = 30. That would leave nobody out. But the 6 who like both were counted twice. The true number is 24, so 6 students like neither. The overlap decides the rule, not a detail at the end. A probability measures a set of outcomes. Build the set first, then do the arithmetic.",
    why:
      "Probability looks like a list of formulas. The formulas are easy to write down. The hard part is choosing the right one. Three questions decide most school problems. What are the possible outcomes, and are they equally likely? Do the two events overlap? Are the trials independent, or does one change the next? A fair coin and a biased coin both have two outcomes. Only the fair one has probability 1/2 for heads. Two events can be mutually exclusive, independent, both or neither. The words are not synonyms. This lesson answers the three questions from the sample space.",
  },

  explanation: [
    {
      heading: "Outcomes, events and the sample space",
      paragraphs: [
        "An outcome is one result of a trial. A coin lands heads, a die shows 4, or a drawn counter is red. An event is a set of outcomes. 'The die shows an even number' holds three outcomes: 2, 4 and 6. Its probability is the total of those outcomes. The sample space lists every possible outcome once. For one fair die the list is 1, 2, 3, 4, 5 and 6. For two dice the list holds 36 ordered pairs. A 3 then a 5 differs from a 5 then a 3. The totals match and the pairs do not.",
        "When outcomes are equally likely, count the favourable ones and divide by the total. Every probability lies from 0 to 1. Zero means impossible and 1 means certain. All the outcomes together add to 1, because the list holds every case once. Equal likelihood is an assumption, not a fact about the word random. A bag with 3 red and 2 blue counters has two colours and five counters. So P(red) = 3/5, not 1/2. A weighted die has six faces and may not have six equal chances. Before you count, say what makes the outcomes equally likely. A fair coin or a fair die does. So does a well-mixed bag or a random draw from a full list.",
      ],
    },
    {
      heading: "Theoretical probability and relative frequency",
      paragraphs: [
        "Theoretical probability comes from the structure of the situation. A fair coin has P(heads) = 1/2, because one of two equal outcomes is heads. Experimental probability comes from what happened. If a coin lands heads 47 times in 100 tosses, the relative frequency is 47/100 = 0.47. The two numbers need not match in a short experiment. A fair coin can give 47 heads, or 55. That variation is why we run the experiment, and it is not proof of bias.",
        "With many trials, the relative frequency of a fair coin settles near 1/2. It never has to equal 1/2 exactly. Ten tosses say very little. Seven heads in ten tosses is ordinary. Seven hundred in a thousand would be a surprise for a fair coin. Experimental probability estimates the true chance. It does not replace it. A simulation is not an observation of the real world. If a computer simulates 10,000 tosses, it shows what the model does. It says nothing about the coin in your hand.",
      ],
    },
    {
      heading: "The complement, and the two meanings of 'one'",
      paragraphs: [
        "The complement of an event A is 'A does not happen'. Write it as not A. An event either happens or it does not, so P(not A) = 1 − P(A). If P(rain) = 0.35, then P(no rain) = 0.65. The rule helps when the opposite is easier to count. Take at least one head in three tosses. Adding the cases is long. The only way to fail is no head at all, which is TTT with probability 1/8. So P(at least one head) = 1 − 1/8 = 7/8.",
        "'At least one' and 'exactly one' are different events. The complement trick answers only the first. In three tosses, exactly one head means HTT, THT or TTH. That is 3 of the 8 lists, so P(exactly one head) = 3/8. At least one head counts 7 of the 8 lists. It also counts two heads and three heads. The same split appears with repeated independent trials. Each trial succeeds with probability p and fails with 1 − p. Independence lets the failures multiply: P(at least one success) = 1 − (1 − p)ⁿ. For four rolls of a fair die, P(at least one six) = 1 − (5/6)⁴ = 671/1296 ≈ 0.5177. P(exactly one six) is 4 × (1/6) × (5/6)³ = 500/1296 ≈ 0.3858.",
      ],
    },
    {
      heading: "Mutually exclusive is not independent",
      paragraphs: [
        "Two events are mutually exclusive when both cannot happen in one trial. A card cannot be a heart and a spade. A die roll cannot be even and 1. For such events P(A ∩ B) = 0, so P(A ∪ B) = P(A) + P(B). Two events are independent when one does not change the chance of the other. The first coin toss does not affect the second. A card's suit does not change the chance it is a king. For independent events P(A ∩ B) = P(A) × P(B).",
        "The two ideas answer different questions. Exclusivity is about one trial and forbids the overlap. Independence is about information and allows it. A heart and a king can both happen: the king of hearts. They are independent, because P(heart) = 13/52, P(king) = 4/52 and P(heart and king) = 1/52. A heart and a spade are mutually exclusive and not independent. If the card is a heart, it is certainly not a spade. In fact, two events with non-zero probability cannot be both exclusive and independent. Exclusivity makes the joint probability 0. Independence makes it the product of two positive numbers.",
      ],
    },
    {
      heading: "The addition rule, the Venn diagram and the tree",
      paragraphs: [
        "For any two events, P(A ∪ B) = P(A) + P(B) − P(A ∩ B). The subtraction removes the outcomes counted twice. In the group of 30, 18 like football and 12 like tennis. Six like both. Adding 18 and 12 counts those 6 twice. So P(football or tennis) = 18/30 + 12/30 − 6/30 = 24/30 = 4/5. The Venn diagram shows the counts. Twelve like football only, 6 like tennis only, 6 like both and 6 like neither. Those add to 30. Exactly one sport is 12 + 6 = 18, so its probability is 18/30 = 3/5. Neither is 6/30 = 1/5.",
        "A tree diagram helps when the chances change. A bag holds 3 red and 2 blue counters. Draw two without replacement. On the first draw P(red) = 3/5 and P(blue) = 2/5. After a red, 2 red and 2 blue remain, so the next red is 2/4. After a blue, 3 red and 1 blue remain, so the next red is 3/4. Multiply along each path. P(red then red) = (3/5)(2/4) = 6/20, P(red then blue) = 6/20, P(blue then red) = (2/5)(3/4) = 6/20 and P(blue then blue) = (2/5)(1/4) = 2/20. The four paths sum to 20/20. P(at least one red) = 1 − 2/20 = 18/20 = 9/10. With replacement the second draw ignores the first. Then P(at least one red) = 1 − (2/5)² = 21/25. The formula is not wrong. It answers a different case.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "P is a probability, a number from 0 to 1 with no unit; A is an event, with no unit. The rule says P(not A) = 1 − P(A): the chance A fails is 1 minus the chance A happens.",
      notation:
        "0 impossible · 1/8 · 1/4 · 1/2 · 3/4 · 7/8 · 1 certain   ·   P(not A) = 1 − P(A)",
      caption:
        "The scale runs from 0 to 1 and never past either end. The marks are 1/8, 1/4, 1/2, 3/4 and 7/8. The 1/8 is the chance of no heads in three tosses. The 7/8 is at least one head. They are complements, so they add to 1.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "P is a probability, a number from 0 to 1 with no unit. The table shows 36 outcomes: six make a total of 7, so P(7) = 6/36 = 1/6, and one makes 12, so P(12) = 1/36.",
      notation:
        "sum 7: (1,6) (2,5) (3,4) (4,3) (5,2) (6,1) = 6 ways   ·   sum 12: (6,6) = 1 way   ·   P(7) = 6/36 = 1/6   ·   P(12) = 1/36",
      caption:
        "The six ways to make 7 are different outcomes, even though the totals match. The dice are distinguishable, so (3,4) and (4,3) are counted apart. The total 12 has one way only, the pair (6,6). So P(7) = 6/36 = 1/6 and P(12) = 1/36.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "P is probability, 0 to 1 (no unit); F is the football event (no unit); T is the tennis event (no unit). The rule says P(F ∪ T) = 24/30 = 4/5, adding both groups minus the 6 counted twice.",
      notation:
        "30 students: football 18, tennis 12, both 6   ·   football only 12 · tennis only 6 · both 6 · neither 6   ·   P(F ∪ T) = 24/30 = 4/5   ·   P(neither) = 6/30 = 1/5",
      caption:
        "The 18 football lovers include the 6 who also like tennis. The 12 tennis lovers include the same 6. Adding 18 and 12 counts the both-region twice. That is why the union is 24 and not 30. The 6 who like neither were never in either count.",
      figure: {
        spec: {
          kind: "venn",
          labelA: "Football",
          labelB: "Tennis",
          onlyA: 12,
          onlyB: 6,
          both: 6,
          neither: 6,
        },
        caption:
          "Each student appears in exactly one region. The 18 football lovers are the 12 football-only plus the 6 in the overlap; the 12 tennis lovers are the 6 tennis-only plus the same 6. The 6 outside both circles are why the four regions total 30 while the union is only 24.",
      },
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "R is drawing a red counter (no unit); B is drawing a blue counter (no unit); P is probability, from 0 to 1 (no unit). The tree shows P(at least one red) = 1 − 2/20 = 9/10.",
      notation:
        "3 red, 2 blue, two draws without replacement   ·   RR 3/5 × 2/4 = 6/20 · RB 3/5 × 2/4 = 6/20 · BR 2/5 × 3/4 = 6/20 · BB 2/5 × 1/4 = 2/20   ·   P(at least one red) = 1 − 2/20 = 9/10",
      caption:
        "The second branch uses the counters that remain. The denominator falls from 5 to 4, and the numerator depends on the first draw. The four path chances are 6/20, 6/20, 6/20 and 2/20, and they sum to 1. Only blue then blue has no red, so the complement gives 9/10.",
      figure: {
        spec: {
          kind: "tree",
          first: [
            {
              label: "Red",
              probability: 3 / 5,
              display: "3/5",
              second: [
                { label: "Red", probability: 2 / 4, display: "2/4", pathDisplay: "6/20" },
                { label: "Blue", probability: 2 / 4, display: "2/4", pathDisplay: "6/20" },
              ],
            },
            {
              label: "Blue",
              probability: 2 / 5,
              display: "2/5",
              second: [
                { label: "Red", probability: 3 / 4, display: "3/4", pathDisplay: "6/20" },
                { label: "Blue", probability: 1 / 4, display: "1/4", pathDisplay: "2/20" },
              ],
            },
          ],
        },
        caption:
          "The first branch changes the second: after a red counter is taken, 2 red and 2 blue remain, so the next red is 2/4; after a blue is taken, 3 red and 1 blue remain, so the next red is 3/4. The four complete paths are 6/20, 6/20, 6/20 and 2/20, and their sum is 1.",
      },
    },
    {
      id: "r5",
      kind: "maths.expression",
      body:
        "P is a probability, from 0 to 1 with no unit. The rule shows P(at least one six) = 1 − (5/6)⁴ = 671/1296, raising 5/6 to the power 4, while exactly one six has chance 4 × (1/6) × (5/6)³ = 500/1296.",
      notation:
        "four fair dice rolls   ·   P(no six) = (5/6)⁴ = 625/1296   ·   P(at least one six) = 1 − 625/1296 = 671/1296 ≈ 0.5177   ·   P(exactly one six) = 4 × (1/6) × (5/6)³ = 500/1296 ≈ 0.3858",
      caption:
        "At least one six and exactly one six are different events. The complement counts one, two, three or four sixes. Exactly one counts only the four lists with a single six. The two chances are close, 671/1296 and 500/1296, which is why the words need care.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Two fair dice are rolled. Find the probability that the total is 7 or 12.",
      steps: [
        {
          move: "List all 36 ordered pairs. Each die is distinguishable and each pair has the same chance.",
          why:
            "Counting favourable outcomes only works if every outcome is equally likely. Two fair dice give 6 × 6 = 36 equal pairs.",
        },
        {
          move: "Count the pairs that make 7: (1,6), (2,5), (3,4), (4,3), (5,2) and (6,1). That is six outcomes.",
          why:
            "The total 7 comes in six ways. Order counts in the sample space, so (3,4) and (4,3) are separate outcomes.",
        },
        {
          move: "Count the pairs that make 12. Only (6,6) works, so there is one. The two events cannot both happen.",
          why:
            "One roll gives one total, so the totals 7 and 12 never occur together. With no overlap, no subtraction is needed.",
        },
        {
          move: "Add the counts: 6 + 1 = 7 outcomes out of 36. So P(7 or 12) = 7/36.",
          why:
            "The events share no outcome, so the counts add. If they had overlapped, the shared outcomes would be counted twice.",
        },
      ],
      answer: "7/36",
    },
    {
      id: "w2",
      prompt: "A fair coin is tossed three times. Find the probability of at least one head, and the probability of exactly one head.",
      steps: [
        {
          move: "List the eight lists: HHH, HHT, HTH, HTT, THH, THT, TTH and TTT.",
          why:
            "Three tosses give 2 × 2 × 2 = 8 ordered lists. Each list has the same chance, because the coin is fair.",
        },
        {
          move: "Count the other side for at least one head. The only list with no head is TTT, at 1/8.",
          why:
            "Counting at least one head means counting seven lists. Counting none means one list, and the complement does the rest.",
        },
        {
          move: "Subtract from 1: P(at least one head) = 1 − 1/8 = 7/8.",
          why:
            "At least one head and no head are complements, so their chances add to 1. The subtraction is exact.",
        },
        {
          move: "For exactly one head, count HTT, THT and TTH. That is three lists, so P(exactly one head) = 3/8.",
          why:
            "At least one head is 7/8, which also counts two heads and HHH. Exactly one head is a smaller event with a different answer.",
        },
      ],
      answer: "7/8 for at least one head; 3/8 for exactly one head",
    },
    {
      id: "w3",
      prompt:
        "In a group of 30 students, 18 like football, 12 like tennis and 6 like both. Find the probability that a student chosen at random likes football or tennis, and the probability that they like neither.",
      steps: [
        {
          move: "Draw the Venn diagram with four regions: football only, tennis only, both and neither.",
          why:
            "The groups overlap, so two circles alone cannot show where the 6 belong. Four regions count each student once.",
        },
        {
          move: "Place 6 in the overlap. Football only is 18 − 6 = 12 and tennis only is 12 − 6 = 6. The three regions total 24, so neither is 30 − 24 = 6.",
          why:
            "The 18 football lovers include the 6 who also like tennis. Subtracting the overlap stops those 6 being counted twice.",
        },
        {
          move: "Apply the addition rule: P(football or tennis) = 18/30 + 12/30 − 6/30 = 24/30 = 4/5.",
          why:
            "Adding the two chances counts the 6 in both twice. Subtracting the overlap once leaves the 24 in at least one sport.",
        },
        {
          move: "The rest is the complement: 6 of 30, so P(neither) = 6/30 = 1/5. Check 4/5 + 1/5 = 1.",
          why:
            "Every student is inside the union or outside it. The two chances must add to 1.",
        },
      ],
      answer: "4/5 for football or tennis; 1/5 for neither",
    },
    {
      id: "w4",
      prompt:
        "A bag contains 3 red and 2 blue counters. Two counters are drawn without replacement. Find the probability of at least one red.",
      steps: [
        {
          move: "Use ordered draws: 5 choices first and 4 second, so 20 equal pairs.",
          why:
            "Without replacement the second draw has one fewer counter. Ordered pairs keep each sequence distinct.",
        },
        {
          move: "Count the pairs with no red. Both counters are blue: 2 choices then 1, which is 2 pairs.",
          why:
            "No red means blue twice. Only one blue is left for the second draw, so there are 2 × 1 = 2 pairs.",
        },
        {
          move: "Use the complement: P(at least one red) = 1 − 2/20 = 18/20 = 9/10.",
          why:
            "The complement of at least one red is no red at all. That is the 2 blue-blue pairs.",
        },
        {
          move: "With replacement the second draw still has 2 blue in 5. Then P(no red) = (2/5)² = 4/25 and P(at least one red) = 21/25, not 9/10.",
          why:
            "The first draw changes the bag without replacement, so the second chance changes. With replacement the draws are independent and the same chance repeats.",
        },
      ],
      answer: "9/10",
    },
    {
      id: "w5",
      prompt: "A fair die is rolled four times. Find the probability of at least one six, and the probability of exactly one six.",
      steps: [
        {
          move: "Start from the complement: no six on any of the four rolls. Each roll fails with probability 5/6.",
          why:
            "The rolls are independent, so the failures multiply. That independence is what allows the product.",
        },
        {
          move: "Multiply: P(no six) = (5/6)⁴ = 625/1296.",
          why:
            "Four independent failures at 5/6 each give 625/1296. The denominator 1296 is 6⁴, the number of four-roll lists.",
        },
        {
          move: "Subtract: P(at least one six) = 1 − 625/1296 = 671/1296 ≈ 0.5177.",
          why:
            "At least one six and no six are complements. The answer is a little over half, which is hard to guess.",
        },
        {
          move: "For exactly one six, choose which roll is the six in 4 ways. Then 4 × (1/6) × (5/6)³ = 500/1296 ≈ 0.3858.",
          why:
            "Exactly one fixes one success and three failures. The four choices of roll are separate outcomes. At least one also counts two, three and four sixes.",
        },
      ],
      answer: "671/1296 ≈ 0.5177 for at least one six; 500/1296 ≈ 0.3858 for exactly one six",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "P(A or B) = P(A) + P(B), even when A and B can happen together.",
      whyItFails:
        "Adding counts the outcomes in both events twice. In the group of 30, 18 like football and 12 like tennis. Six like both. Adding 18 and 12 gives 30, as though nobody liked neither. The union is 24. The 6 outside both groups show the count went wrong.",
      correction:
        "Subtract the overlap once: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Draw the Venn diagram and count the four regions first. Then the overlap is placed, not counted twice.",
      contrast: {
        wrong: "18/30 + 12/30 = 30/30, so every student likes a sport",
        right: "18/30 + 12/30 − 6/30 = 24/30 = 4/5, and 6 students like neither",
      },
    },
    {
      id: "m2",
      belief:
        "Mutually exclusive and independent mean the same thing. If two events cannot happen together, they do not affect each other.",
      whyItFails:
        "Exclusivity is about one trial and forbids the overlap. Independence is about information and allows it. A heart and a spade cannot both be drawn. Knowing the card is a heart makes a spade impossible, so they are dependent. A heart and a king can both happen. They are independent: P(heart and king) = 1/52 = (13/52) × (4/52).",
      correction:
        "Ask two questions. Can both happen in this trial? If no, they are mutually exclusive and the joint chance is 0. Does one change the other's chance? If no, they are independent and the joint chance is the product. Two events with non-zero chance cannot be both.",
      contrast: {
        wrong: "a heart and a spade are independent because a card cannot be both",
        right: "a heart and a spade are mutually exclusive, but knowing one rules out the other, so they are dependent",
      },
    },
    {
      id: "m3",
      belief:
        "\"At least one\" and \"exactly one\" are the same, so the complement formula answers both.",
      whyItFails:
        "At least one head in three tosses counts 7 of the 8 lists. They are HTT, THT, TTH, HHT, HTH, THH and HHH. Exactly one counts only HTT, THT and TTH, so 3 of 8. The complement of none counts every list with one or more heads. It does not count the lists with precisely one.",
      correction:
        "Read the words as sets. At least one means one or more, so use 1 − P(none). Exactly one means precisely one. Count the places for the single success: n × p × (1 − p)ⁿ⁻¹.",
      contrast: {
        wrong: "at least one head in three tosses is 3/8, the same as exactly one",
        right: "at least one head is 7/8, while exactly one head is 3/8",
      },
    },
    {
      id: "m4",
      belief:
        "Seven heads in ten tosses proves the coin is biased, because the true chance is 1/2.",
      whyItFails:
        "A fair coin can give 7 heads in 10 tosses. The chance of that is not small. Relative frequency moves around the true chance. Ten trials cannot separate a fair coin from a slightly biased one. The true chance describes the long run, not a short run.",
      correction:
        "Treat relative frequency as an estimate with variation. Compare it with the model over many trials. Remember that a simulation tests the model and not the physical coin. More trials narrow the variation and never guarantee an exact match.",
      contrast: {
        wrong: "7 heads in 10 tosses proves the coin is biased",
        right: "7 heads in 10 tosses is unsurprising for a fair coin; 700 in 1000 would need explaining",
      },
    },
    {
      id: "m5",
      belief:
        "The formula 1 − (1 − p)ⁿ works for any repeated trial, including a draw without replacement.",
      whyItFails:
        "The formula multiplies the same failure chance n times. That is only right when trials are independent and p stays fixed. Without replacement the bag changes. After one blue is gone, the next blue is less likely. So the second factor is not 1 − p, and the formula gives the with-replacement answer.",
      correction:
        "Check independence before using the power formula. If the trials depend on each other, draw a tree. Multiply each path with the chance that applies on that branch.",
      contrast: {
        wrong: "for 3 red and 2 blue drawn twice without replacement, P(no red) = (2/5)²",
        right: "P(blue then blue) = (2/5)(1/4) = 2/20, because only one blue remains",
      },
    },
    {
      id: "m6",
      belief:
        "A situation with two possible outcomes gives 1/2 to each, because the outcomes are equally likely.",
      whyItFails:
        "Two outcomes are not automatically equally likely. A bag with 3 red and 2 blue counters has two colours and five counters, so P(red) = 3/5. A biased coin has two faces and not 1/2 for heads. Equal likelihood is an assumption about the mechanism, not a result of counting categories.",
      correction:
        "Justify equal likelihood from the mechanism. A fair coin or a fair die will do. So will a well-mixed bag or a random draw from a full list. Otherwise count the individual outcomes, not the categories. If the mechanism is unknown, the chances stay unknown.",
      contrast: {
        wrong: "there are two colours, so P(red) = 1/2",
        right: "there are five counters and three are red, so P(red) = 3/5",
      },
    },
    {
      id: "m7",
      belief:
        "The outcomes of a sample space add to 1. Each one still lies between 0 and 1.",
      whyItFails:
        "The sample space lists every outcome once, so the total chance is 1. A total of 0.9 means an outcome is missing. A total of 1.1 means an outcome is counted twice or the outcomes overlap. The sum is the check that the list is complete and disjoint.",
      correction:
        "List the outcomes once each. Check that no two can happen together. Add the chances. If the total is not 1, find the missing or doubled outcome. Do this before you use any of them.",
      contrast: {
        wrong: "0.6 + 0.5 = 1.1 is acceptable because both values are below 1",
        right: "the total must be 1, so 1.1 means an outcome was counted twice",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "A bag has 5 red and 3 green counters. Find P(red) and P(not red).",
      hint:
        "Count all the counters for the denominator, not the number of colours. The complement then gives the second answer from the first.",
      answer:
        "There are 8 counters and 5 are red, so P(red) = 5/8. P(not red) = 1 − 5/8 = 3/8, which is also the 3 green counters out of 8.",
      feedback: {
        correct:
          "You used the 8 counters rather than the two colours, and the complement matched the 3 green counters.",
        incorrect:
          "The denominator is 5 + 3 = 8, so P(red) = 5/8. The complement is 1 − 5/8 = 3/8, which is the chance of green.",
      },
    },
    {
      id: "p2",
      prompt: "A fair coin is tossed twice. Find P(at least one head) and P(exactly one head).",
      hint:
        "List the four outcomes HH, HT, TH and TT. At least one head is the complement of TT. Exactly one head is HT or TH.",
      answer:
        "The outcomes are HH, HT, TH and TT, each with probability 1/4. At least one head is 1 − P(TT) = 1 − 1/4 = 3/4. Exactly one head is HT or TH, so 2/4 = 1/2.",
      feedback: {
        correct:
          "You separated one-or-more from precisely one, and both counts came from the same four outcomes.",
        incorrect:
          "At least one head is 3/4, because only TT has none. Exactly one head is 2/4 = 1/2, because HH has two heads.",
      },
    },
    {
      id: "p3",
      prompt:
        "In a group of 40 students, 25 like tea, 15 like coffee and 8 like both. Find P(tea or coffee) and P(neither).",
      hint:
        "Subtract the 8 who like both once, then add. The students in neither are the complement of the union.",
      answer:
        "P(tea or coffee) = 25/40 + 15/40 − 8/40 = 32/40 = 4/5. The union has 32 students, so 8 of the 40 like neither and P(neither) = 8/40 = 1/5.",
      feedback: {
        correct:
          "You subtracted the overlap once and used the complement for the students in neither group.",
        incorrect:
          "Adding 25 and 15 counts the 8 who like both twice. The union is 25 + 15 − 8 = 32, so P(tea or coffee) = 32/40 = 4/5. The other 8 give P(neither) = 1/5.",
      },
    },
    {
      id: "p4",
      prompt:
        "A bag has 4 red and 2 blue counters. Two are drawn without replacement. Find P(both blue) and P(at least one red).",
      hint:
        "The second draw has one fewer counter. Multiply the blue-blue branch, then take the complement for at least one red.",
      answer:
        "P(blue then blue) = (2/6)(1/5) = 2/30 = 1/15. P(at least one red) = 1 − 1/15 = 14/15.",
      feedback: {
        correct:
          "You changed the denominator on the second draw and used the complement of the blue-blue path.",
        incorrect:
          "The first blue is 2/6. After it, one blue and five counters remain, so the second is 1/5. The product is 2/30 = 1/15, and the complement gives 14/15.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      // This is a reflection, not a mark. The page says so, and the API refuses
      // to award a verdict because there is no valid rubric for free prose.
      scored: false,
      prompt:
        "A bag has 4 red and 3 blue counters. Two counters are drawn without replacement. Explain why the draws are dependent. Calculate the probability of at least one red. Explain why 1 − (4/7)² is the wrong calculation.",
      modelAnswer:
        "The draws are dependent because the first counter is not replaced: after it is removed, there are 6 counters left, and the number of red counters left depends on what the first draw was. If the first is red, 3 red and 3 blue remain, so the second red has probability 3/6; if the first is blue, 4 red and 2 blue remain, so the second red has probability 4/6. To find the probability of at least one red, use the complement: the only way to fail is blue then blue, which has probability (3/7)(2/6) = 6/42 = 1/7. So P(at least one red) = 1 − 1/7 = 6/7. The expression 1 − (4/7)² is wrong because it treats the two draws as independent with the same probability 4/7 of red on each draw. After a red is removed the chance of a second red is 3/6, not 4/7, so the failure probability is not (4/7)². That expression would answer the with-replacement question, where the bag is restored and the draws are independent.",
      marking: [
        "Explains dependence by the changing contents: 6 counters remain and the number of reds left depends on the first draw.",
        "Gives the correct second-draw probabilities for both first-draw cases (3/6 and 4/6).",
        "Computes P(blue then blue) = (3/7)(2/6) = 1/7 and P(at least one red) = 6/7.",
        "Explains that 1 − (4/7)² assumes independence and a constant 4/7, so it answers the with-replacement case.",
        "Distinguishes the complement event (no red) from the event being calculated (at least one red).",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "A bag has 4 red and 7 green counters. What is P(not red)?",
      modelAnswer: "7/11",
      marking: [
        "Counts 11 counters in total.",
        "Uses the complement or the 7 green counters: 1 − 4/11 = 7/11.",
      ],
      check: { accepted: ["7/11", "14/22", "0.636", "0.6364", "63.6%", "7/11ths"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "A and B are independent with P(A) = 0.4 and P(B) = 0.5. What is P(A and B)?",
      modelAnswer: "0.2",
      marking: [
        "Multiplies the probabilities because the events are independent.",
        "Obtains 0.4 × 0.5 = 0.2.",
      ],
      check: { accepted: ["0.2", "1/5", "20%", "0.20"] },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A and B are mutually exclusive with P(A) = 0.3 and P(B) = 0.5. What is P(A or B)?",
      modelAnswer: "0.8",
      marking: [
        "Adds the probabilities because the events cannot both happen.",
        "Obtains 0.3 + 0.5 = 0.8, with no intersection to subtract.",
      ],
      check: { accepted: ["0.8", "4/5", "80%", "0.80"] },
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "In a group of 50 students, 30 like tea, 22 like coffee and 10 like both. What is the probability that a student chosen at random likes neither?",
      modelAnswer: "4/25",
      marking: [
        "Finds the union: 30 + 22 − 10 = 42 like at least one drink.",
        "Takes the complement: (50 − 42)/50 = 8/50 = 4/25.",
      ],
      check: { accepted: ["4/25", "8/50", "0.16", "16%", "16/100"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A diagnostic test for a condition is 90% sensitive (it is positive in 90% of people who have the condition) and 90% specific (it is negative in 90% of people who do not). In a population of 10,000 people, 1% have the condition. A person tests positive. Explain why the chance they have it is not 90%. Calculate it from the 10,000 people. Explain what happens if 10% of the population had the condition.",
      whyItTransfers:
        "The lesson calculates probabilities from a fully specified sample space and separates P(A) from P(A given B). Here the sample space is a population with two attributes, the test result and the condition, and the question asks for the share of positives who are true positives. The arithmetic is percentages and counts the lesson already uses; the new move is building the two-way table and seeing that the base rate is part of the calculation. No formula for conditional probability is required or named.",
      answer:
        "With 10,000 people and 1% prevalence, 100 have the condition. The test is positive in 90% of them, so 90 true positives. The other 9,900 do not have the condition, and the test is wrongly positive in 10% of them, so 990 false positives. There are 90 + 990 = 1,080 positive tests, of which 90 are true positives, so the probability is 90/1,080 = 1/12 ≈ 8.3%, not 90%. The 90% sensitivity is the chance of a positive test given the condition, while the question asks for the chance of the condition given a positive test; the base rate decides how many false positives there are. If 10% had the condition, 1,000 people would be affected and 900 would test positive; the 9,000 unaffected would produce 900 false positives. Then 900/1,800 = 1/2, so the answer would be 50%. The same test gives a very different answer because the prevalence changed, which is why a positive result cannot be read without knowing how common the condition is.",
      marking: [
        "Builds the two-way counts for 10,000 people: 100 with the condition and 9,900 without.",
        "Computes 90 true positives and 990 false positives, and divides 90 by 1,080 to get 1/12 ≈ 8.3%.",
        "Explains that 90% is P(positive given condition), while the question asks for P(condition given positive).",
        "Repeats the calculation at 10% prevalence and obtains 900/1,800 = 50%.",
        "States that the base rate, not the test's accuracy alone, drives the answer.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "P(A) = 0.35. What is P(not A)?",
      answer:
        "0.65, because A and not A are complements and their probabilities sum to 1: 1 − 0.35 = 0.65.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "A and B are independent with P(A) = 0.2 and P(B) = 0.5. What is P(A and B)?",
      answer:
        "0.1. Independence means the probabilities multiply: 0.2 × 0.5 = 0.1. If the events were mutually exclusive the answer would be 0, which shows the two conditions are different.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "A fair coin is tossed twice. What is P(at least one head)?",
      answer:
        "3/4. The complement is two tails, with probability 1/4, so at least one head is 1 − 1/4 = 3/4. Exactly one head would be 1/2, because HH has two heads and is excluded from 'exactly one'.",
      when: "month-later",
    },
  ],

  summary: [
    "A probability is a measure on a sample space: count the favourable outcomes and divide by the total only when the outcomes are equally likely, and check that every probability lies between 0 and 1.",
    "The probabilities of all the outcomes in a sample space sum to 1; P(not A) = 1 − P(A), which turns a hard count into a subtraction.",
    "For mutually exclusive events, P(A or B) = P(A) + P(B); for overlapping events, P(A ∪ B) = P(A) + P(B) − P(A ∩ B), and the subtraction removes the double count.",
    "Mutually exclusive is not independent: exclusivity forbids the overlap in one trial, while independence multiplies probabilities across trials or attributes.",
    "For n independent trials with success probability p, P(at least one) = 1 − (1 − p)ⁿ; 'exactly one' is a different event, and dependent trials need a tree rather than the formula.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every set is also given as a list of outcomes and counts in words, and each probability notation is read alongside a sentence naming the event (P of red, the probability that the counter is not red), so no answer depends on recognising a symbol.",
    },
    {
      need: "low-vision",
      alternative:
        "Fractions and notation are set in the reading text at the learner's chosen size, and the Venn and tree results are repeated as counts in the paragraph beside them rather than only inside a diagram.",
    },
    {
      need: "dyslexia",
      alternative:
        "Each rule is stated on its own line, the event being calculated is named in words before its notation, and the reading routine is three short questions: outcomes, overlap, independence.",
    },
    {
      need: "colour-vision",
      alternative:
        "Venn regions are labelled with their counts rather than distinguished by colour, and tree branches are named by their outcome (red then blue), so the diagram never relies on a colour key.",
    },
    {
      need: "motor",
      alternative:
        "All practice and assessment answers are typed. No dragging counters, shading regions or manipulating a tree is required to demonstrate the method.",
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
        "All explanations, examples, practice, assessment and the diagnostic-test transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for probability.",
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
