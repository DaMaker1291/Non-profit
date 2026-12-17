import { defineGapLesson } from "./_gap-lesson";

// MATHS GAP BATCH 4 — sets, money and measurement error.

export const MATHS_SETS_VENN = defineGapLesson({
  conceptId: "sets-venn",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, probability and set notation: union, intersection and complement",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE mathematics subject content for sets, Venn diagrams and probability. The survey examples are original.",
  },
  objectives: [
    {
      statement:
        "Use union, intersection and complement notation to describe the regions of a two-set Venn diagram.",
      evidence:
        "For A = {1, 2, 3, 4, 5} and B = {4, 5, 6, 7}, the learner lists A ∪ B with seven elements and A ∩ B with two.",
    },
    {
      statement:
        "Apply the addition rule P(A ∪ B) = P(A) + P(B) − P(A ∩ B) and explain why the overlap is subtracted.",
      evidence:
        "For a survey with 18 football, 12 tennis and 5 both, the learner computes the number in either as 25 and the number in neither as 5.",
    },
    {
      statement:
        "Translate a word problem into a Venn diagram and use the completed regions to answer a counting or probability question.",
      evidence:
        "The learner fills the four regions from the total and the overlap, then answers a question about “only one” rather than “either”.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["probability-basics"],
    check: [
      {
        id: "d1",
        question: "What is the probability of an event that is certain?",
        answer: "1, because every possible outcome is in the event.",
        targets: ["probability-basics"],
      },
      {
        id: "d2",
        question: "If two events cannot happen together, how do you find the probability of either?",
        answer:
          "Add their probabilities, because there is no overlap to subtract.",
        targets: ["probability-basics"],
      },
    ],
  },
  introduction: {
    hook:
      "A survey asks 30 pupils about football and tennis. Eighteen play football, twelve play tennis and five play both. Add 18 and 12 and you get 30. That would mean nobody plays neither. But the five who play both were counted twice. The count in at least one sport is 25. So five pupils sit outside both, and a Venn diagram makes that double count visible.",
    why:
      "Set notation is short, and the short form can hide the decision that matters. Does a pupil sit in one set, the other, both, or neither? The addition rule is what happens when two lists overlap. It is not a formula to memorise. This lesson fills the diagram from the overlap outward. Then the arithmetic follows the regions.",
  },
  explanation: [
    {
      heading: "The four regions of a two-set diagram",
      paragraphs: [
        "Two sets drawn as circles split a whole group into four separate areas. One area holds the people in A alone. Another holds the people in B alone. The middle area holds the people in both. The last area, outside the circles, holds everyone in neither. The rectangle around the circles is the universal set. The union A ∪ B covers the first three areas together. The intersection A ∩ B is just the middle overlap. The complement A′ is everything outside the A circle, including the outside area.",
        "Read each symbol before you fill anything in. Union joins two lists into one, so it means in either set or in both. Intersection keeps only the members that appear on both lists. Complement flips membership, so A′ means everything not in A. That includes the region outside both circles. A set lying inside another is a subset. Suppose every member of A sits in B too. Then A is a subset of B. The A circle then sits wholly inside B. The notation is compact, but each symbol matches one region of the drawing.",
      ],
    },
    {
      heading: "Build from the overlap outward",
      paragraphs: [
        "Start with a survey of thirty pupils about two sports. Eighteen play football, twelve play tennis, and five play both. The five belongs in the middle, where the circles overlap. Next work outwards from that middle figure. Subtract five from eighteen to get thirteen, the football-only count. Subtract five from twelve to get seven, the tennis-only count. The three inside areas now total thirteen plus five plus seven, which is twenty-five. Thirty minus twenty-five leaves five pupils outside both circles. Add thirteen, seven, five and five to confirm thirty.",
        "The addition rule says the union size is eighteen plus twelve minus five. That gives twenty-five, matching the diagram. The subtraction repairs a double count. Each pupil in the middle area sits in the football list. That same pupil also sits in the tennis list. Adding both totals counts those five twice. Taking the overlap off once leaves every person counted exactly once. The formula assumes the overlap belongs to both lists you are adding. It also assumes every member sits inside the universal set. Write it as |A ∪ B| = 18 + 12 − 5 = 25. Repeat the same steps for any two lists that overlap.",
        "Sometimes the overlap is the missing piece. Suppose thirty pupils name tea or coffee, with eight naming neither. Fourteen like tea and eleven like coffee. The union is thirty minus eight, which is twenty-two. The overlap must make fourteen plus eleven drop to twenty-two. So the overlap is twenty-five minus twenty-two, which is three. The regions then read eleven tea only, eight coffee only, three both, and eight neither. Every row adds back to thirty, and each set total matches its list. A region built on the wrong base fails this check at once.",
      ],
    },
    {
      heading: "“Either” and “only one” are different questions",
      paragraphs: [
        "Now read carefully what the question asks for. Plays either sport covers the union, both included. Plays only one sport means the union minus the overlap, which is twenty here. That is thirteen football-only plus seven tennis-only. Probability puts a region's count over the universal total. The chance a pupil plays both is five over thirty, which simplifies to one sixth. The chance a pupil plays either is twenty-five over thirty, which is five sixths. The chance of neither is the complement, one sixth. The rule for adding probabilities assumes each pupil is equally likely to be chosen. Check that every probability sits between zero and one. The union's chance cannot be smaller than one set's chance. If it is, you probably added the overlap instead of subtracting it.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "A, B and n are two sets and an element count, with no unit. The rule shows n(A ∪ B) = n(A) + n(B) − n(A ∩ B): add both counts and subtract the overlap once.",
      notation: "n(A ∪ B) = n(A) + n(B) − n(A ∩ B)",
      caption:
        "For A = {1, 2, 3, 4, 5} and B = {4, 5, 6, 7}, the shared elements are 4 and 5, which is two elements. The sum 5 + 4 − 2 = 7 gives the union, because the two shared elements were counted once each.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "A is an event, with no unit; P(A) is its probability, a number with no unit. The rule says P(A′) = 1 − P(A): the chance of A not happening is 1 minus the chance of A.",
      notation: "P(A′) = 1 − P(A)",
      caption:
        "If 25 of 30 pupils play at least one of the two sports, then 5 play neither. The probability of neither is 5/30, and that is also 1 − 25/30, so both routes agree.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "The Venn diagram shows four regions: football only 13, tennis only 7, both 5 and neither 5. Fill the overlap first; subtract it from each count, then subtract the union from 30 for neither.",
      notation: "football only = 18 − 5 = 13; tennis only = 12 − 5 = 7; both = 5; neither = 30 − 25 = 5",
      caption:
        "The union is 13 + 5 + 7 = 25. Adding 18 and 12 would count the five who play both twice and give 30. The five outside both circles are the pupils a count of the circles would miss.",
      figure: {
        spec: {
          kind: "venn",
          labelA: "football",
          labelB: "tennis",
          onlyA: 13,
          onlyB: 7,
          both: 5,
          neither: 5,
        },
        caption:
          "Thirteen pupils play football only, seven tennis only, five play both and five play neither. The two circles together hold 25 of the 30 pupils, and the five outside both circles are the ones a count of the circles alone would miss.",
      },
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "A = {1, 2, 3, 4, 5} and B = {4, 5, 6, 7}. Find A ∪ B, A ∩ B and the number in neither if the universal set is {1, 2, 3, 4, 5, 6, 7, 8}.",
      steps: [
        {
          move: "List the shared elements first. A ∩ B = {4, 5}, so the intersection holds two elements.",
          why:
            "The intersection holds the elements in both sets. Listing it first makes the double count visible.",
        },
        {
          move: "Combine the sets and write each shared element once. A ∪ B = {1, 2, 3, 4, 5, 6, 7}, which is seven elements.",
          why:
            "The union holds each element once, even when it belongs to both sets. Repeating 4 and 5 would overcount the union.",
        },
        {
          move: "The universal set holds 8 elements and the union holds 7. So one element, 8, is in neither.",
          why:
            "The neither region is the complement of the union. Take the union off the universal total to find it.",
        },
      ],
      answer: "A ∪ B has 7 elements, A ∩ B has 2, and 1 element is in neither.",
    },
    {
      id: "w2",
      prompt:
        "In a class of 30, 18 play football, 12 play tennis and 5 play both. How many play at least one, and how many play neither?",
      steps: [
        {
          move: "Put 5 in the both region. Then football only is 18 − 5 = 13 and tennis only is 12 − 5 = 7.",
          why:
            "The set totals include the overlap. Taking it off once gives the regions that belong to only one set.",
        },
        {
          move: "Add the three inside regions: 13 + 5 + 7 = 25 play at least one.",
          why:
            "The union is the sum of regions that do not overlap. Adding 18 and 12 would count the five twice and give 30.",
        },
        {
          move: "Take the union off the class total: 30 − 25 = 5 play neither.",
          why:
            "The neither region sits outside both circles. No set total includes those pupils.",
        },
      ],
      answer: "25 play at least one sport and 5 play neither.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "The number in A ∪ B is always n(A) + n(B).",
      whyItFails:
        "That sum counts every element of the overlap twice. Five pupils play both sports, so adding 18 and 12 counts those five twice and gives 30. The union is 25. The overlap has to come off once.",
      correction:
        "Use n(A ∪ B) = n(A) + n(B) − n(A ∩ B). If the overlap is unknown, fill the regions or solve from the total.",
      contrast: {
        wrong: "18 + 12 = 30 play at least one.",
        right: "18 + 12 − 5 = 25 play at least one.",
      },
    },
    {
      id: "m2",
      belief: "“A or B” means only A or only B, never both.",
      whyItFails:
        "In set notation, or is inclusive unless the question says otherwise. A ∪ B includes the intersection. A pupil who plays both still plays football or tennis. Leaving them out undercounts the union.",
      correction:
        "Read or as at least one, and only as the exclusive region. A question that means one but not both will say only one or exactly one.",
      contrast: {
        wrong: "Football or tennis means 13 + 7 = 20.",
        right: "Football or tennis includes both, so 13 + 7 + 5 = 25.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "If n(A) = 10, n(B) = 7 and n(A ∩ B) = 3, what is n(A ∪ B)?",
      hint: "Add the two set sizes and take the overlap off once.",
      answer: "10 + 7 − 3 = 14.",
      feedback: {
        correct: "You removed the double count.",
        incorrect:
          "Adding 10 and 7 counts the three shared elements twice. Take 3 off and you get 14.",
      },
    },
    {
      id: "p2",
      prompt:
        "In a survey, 20 like tea, 15 like coffee and 8 like both. How many like at least one?",
      hint: "Use the addition rule, with the overlap taken off once.",
      answer: "20 + 15 − 8 = 27.",
      feedback: {
        correct: "You took the overlap off the sum once.",
        incorrect:
          "The overlap sits in both totals. So 20 + 15 − 8 = 27 like at least one.",
      },
    },
    {
      id: "p3",
      prompt:
        "A class of 25 has 12 cyclists and 9 swimmers, with 4 who do both. How many do neither?",
      hint: "Find the union first. Then take it off 25.",
      answer: "Union = 12 + 9 − 4 = 17, so 25 − 17 = 8 do neither.",
      feedback: {
        correct: "You found the union before you used the class total.",
        incorrect:
          "The union is 17. The neither group is 25 − 17 = 8, not 25 − 12 − 9.",
      },
    },
  ],
  assessment: [
        {
      id: "a1",
      kind: "short-answer",
      prompt: "A = {2, 4, 6, 8} and B = {6, 8, 10}. How many elements are in A ∪ B?",
      modelAnswer: "5",
      marking: [
        "Combines the sets without repeating 6 and 8.",
        "Counts the five distinct elements 2, 4, 6, 8, 10.",
      ],
      check: { accepted: ["5", "five"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "In a class of 30, 17 pupils like tea, 14 like coffee and 6 like both. How many like neither?",
      modelAnswer: "5",
      marking: [
        "Finds the union as 17 + 14 − 6 = 25.",
        "Subtracts the union from 30 to get 5.",
      ],
      check: { accepted: ["5", "five"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Why does n(A ∪ B) = n(A) + n(B) − n(A ∩ B) hold? Explain it with a survey that has an overlap.",
      modelAnswer:
        "Adding n(A) and n(B) counts every element in the intersection twice, once as a member of A and once as a member of B. Subtracting n(A ∩ B) once removes the duplicate. In a class where 18 play football, 12 play tennis and 5 play both, 18 + 12 − 5 = 25 play at least one, not 30.",
      marking: [
        "Explains the double count of the intersection.",
        "Subtracts the intersection once to correct it.",
        "Supports the rule with a numerical survey example.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "In a class of 30, 17 pupils like tea, 14 like coffee and 6 like both. Find the number who like exactly one drink. Find the number who like neither. Explain why “exactly one” is not the same as the union.",
      modelAnswer:
        "Only tea is 17 − 6 = 11 and only coffee is 14 − 6 = 8, so exactly one is 11 + 8 = 19. The union is 17 + 14 − 6 = 25, which includes the 6 who like both. The number who like neither is 30 − 25 = 5. “Exactly one” excludes the overlap; the union includes it, so the two counts answer different questions.",
      marking: [
        "Subtracts the overlap from each group: 17 − 6 = 11 and 14 − 6 = 8.",
        "Adds to get 19 for exactly one.",
        "Computes the union 25 and the neither count 5.",
        "Explains that the union includes the overlap while exactly one excludes it.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A school surveys 120 pupils about two clubs. 70 join chess, 45 join coding, and 20 join neither. Find the number who join both. Then find the probability that a random pupil joins exactly one club.",
      whyItTransfers:
        "The lesson builds a diagram from a known overlap. This survey gives the neither count instead, so the learner must solve for the overlap and then distinguish “exactly one” from the union.",
      answer:
        "The union is 120 − 20 = 100. Let x be the overlap; 70 + 45 − x = 100, so x = 15 join both. Exactly one is (70 − 15) + (45 − 15) = 40 + 30 = 70, so the probability is 70/120 = 7/12.",
      marking: [
        "Subtracts the neither count to find the union.",
        "Solves for the overlap using the addition rule.",
        "Computes exactly one, not the union, and divides by the universal total.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What does A ∩ B contain?",
      answer: "The elements that belong to both A and B.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "How is the complement of A written and what does it contain?",
      answer:
        "A′ contains everything in the universal set that is not in A.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why is the overlap subtracted in the addition rule?",
      answer:
        "It is counted once in each set total, so subtracting it once removes the duplicate.",
      when: "month-later",
    },
  ],
  summary: [
    "A two-set Venn diagram has four regions: only A, only B, both and neither.",
    "The union counts everything in either set; the intersection counts only the shared elements.",
    "n(A ∪ B) = n(A) + n(B) − n(A ∩ B) removes the double count.",
    "“Either” includes both; “only one” excludes the overlap.",
  ],
});

export const MATHS_FINANCIAL_MATHS = defineGapLesson({
  conceptId: "financial-maths",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, finance: simple and compound interest, depreciation and loans",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE mathematics subject content for percentages, interest and financial mathematics. The examples are original.",
  },
  objectives: [
    {
      statement:
        "Distinguish simple from compound interest and compute both over several periods.",
      evidence:
        "For £500 at 4% for three years, the learner computes £560 simple and £562.43 compound, explaining the difference.",
    },
    {
      statement:
        "Use a multiplier for depreciation and compare the result with a linear subtraction.",
      evidence:
        "For a £12,000 car losing 15% per year, the learner computes 12000 × 0.85³ ≈ £7,369.50 after three years.",
    },
    {
      statement:
        "Compare two financial offers by computing their total cost rather than comparing headline rates.",
      evidence:
        "The learner compares a lower rate with a fee against a higher rate without a fee and states the assumption about the repayment period.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["percentages", "growth-decay"],
    check: [
      {
        id: "d1",
        question: "What is 15% of £80?",
        answer: "£12, because 0.15 × 80 = 12.",
        targets: ["percentages"],
      },
      {
        id: "d2",
        question: "What multiplier represents a 15% decrease?",
        answer: "0.85, because 85% of the amount remains.",
        targets: ["growth-decay"],
      },
    ],
  },
  introduction: {
    hook:
      "Two accounts both advertise 4%. One pays simple interest and the other pays compound. After one year the balances match. After ten years the compound account is ahead. It pays interest on interest, so the gap keeps growing. The headline rate is the same. The calculation is not.",
    why:
      "Financial maths is percentage change with time added. Three choices decide the answer. Does the rate act on the original amount or the current balance? Is the rate yearly or monthly? Are fees paid once or every period? This lesson computes both interest types and applies the same multipliers to depreciation. Then it compares offers by total cost.",
  },
  explanation: [
    {
      heading: "Simple interest uses the original amount every time",
      paragraphs: [
        "Simple interest pays a set percentage of the starting sum at every period. The starting sum has a name: the principal. Put £500 in an account at 4% simple interest. Each year pays 4% of £500, which is £20. After three years the interest totals £60. The balance is then £560. The rule multiplies principal, rate and number of years. Interest is never added to the base, so the base never grows.",
        "That rule assumes the rate stays fixed for the whole term. It also assumes no money is paid in or taken out. Under those conditions the growth is linear. Ten years at the same rate adds £200, and the balance is £700. Most bank accounts do not work this way. They add interest to the balance, and then pay interest on that larger figure.",
        "Read the wording of a question with care. Interest on the original sum means simple interest. Interest on the current balance means compound interest. The two phrases look alike but give different totals. A short loan of one year hides the gap. Both methods agree after one period. The difference appears in the second year and widens after that.",
      ],
    },
    {
      heading: "Compound interest applies the rate to the current balance",
      paragraphs: [
        "Compound interest adds each payment to the balance before the next period. So the next percentage works on a bigger amount. Add 4% to £500 and you get £520 after one year. The second year pays 4% of £520, which is £20.80. The third year pays 4% of £540.80, which is £21.63. The balance rounds to £562.43.",
        "The formula collects those steps into one line. Write the multiplier as 1 + r, where r is the decimal rate. After n periods the balance is P(1 + r)ⁿ. Here P is the principal and n counts the periods. Put P = £500, r = 0.04 and n = 3. You get 500 × 1.04³, which is £562.43. The extra £2.43 over simple interest is interest paid on interest.",
        "The period must match the rate. A yearly rate of 4% paid monthly uses 4%/12 each month. Three years then gives 36 periods, not three. That choice changes the result. The effective annual rate puts both accounts on one footing. It is the single yearly percentage that gives the same year-end total.",
        "The formula assumes the rate never changes. It also assumes interest is added on a fixed schedule. Round only at the end. If you round each year's interest to the penny, the error builds. Carry the full figure through the working. Then round the final amount to the nearest penny.",
      ],
    },
    {
      heading: "Depreciation and loans are the same structure",
      paragraphs: [
        "Depreciation is the same method with a multiplier below one. A car worth £12,000 loses 15% of its value each year. Each year it keeps 85%, so the multiplier is 0.85. Three years of loss give 12000 × 0.85³. That is about £7,369.50. Do not take 15% of the original every year. That would give £6,600, which is too low. Later losses come from a smaller base. A discount or tax uses the same kind of multiplier. Profit and loss use the same percentage change on a cost price.",
        "A loan uses the same growth in reverse. Each payment covers the interest first, then cuts the principal. Early payments are mostly interest, because the balance is large. Later payments reduce the principal faster. Two offers compare fairly only on total cost. Add every fee, use the same term, and state when repayment happens. That total, worked over the same period, is the honest comparison.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "P, r, t, I and A are principal in £, yearly rate, no unit, time in years, interest in £ and amount in £. The formulas give simple interest from principal, rate and time, and total from principal plus interest.",
      notation: "I = P × r × t; A = P + I",
      caption:
        "For P = 500, r = 0.04 and t = 3, each year pays £20. The interest is £60 and the amount is £560. The base stays at £500 in every year, so the interest never grows.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "A, P and r are final amount in £, principal in £ and yearly rate, no unit. The formula says A = P(1 + r)ⁿ: the power means multiply principal by (1 + r) once for each year.",
      notation: "A = P(1 + r)ⁿ",
      caption:
        "For the same £500 at 4% over three years, 500 × 1.04³ = £562.43. The extra £2.43 comes from interest on interest. Each year's percentage acts on a larger balance, so the gap grows with time.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "V is the car's value in £. The formula V = 12000 × 0.85ᵗ shows depreciation: multiply by 0.85 each year, so after 3 years V is about £7,369.50.",
      notation: "V = 12000 × 0.85ᵗ; after 3 years V ≈ 7369.50",
      caption:
        "The car loses 15% of its current value each year, not 15% of the original £12,000. So the first year takes £1,800 and the second only £1,530. The curve flattens as the value falls.",
      figure: {
        spec: {
          kind: "scatter",
          xLabel: "years",
          yLabel: "value (£)",
          xMin: 0,
          xMax: 5,
          yMin: 0,
          yMax: 12500,
          points: [
            { x: 0, y: 12000 },
            { x: 1, y: 10200 },
            { x: 2, y: 8670 },
            { x: 3, y: 7369.5 },
            { x: 4, y: 6264 },
            { x: 5, y: 5324 },
          ],
        },
        caption:
          "The value after each year: 12,000 × 0.85ᵗ. The first year takes off £1,800, the second only £1,530, because each 15% is taken from a smaller balance. The points fall steeply and then flatten, and none of them reaches zero.",
      },
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Find the simple interest on £500 at 4% per year for three years.",
      steps: [
        {
          move: "Change the rate to a decimal: 4% = 0.04.",
          why:
            "A percentage is a part of 100. Using 4 in place of 0.04 would multiply the interest by 100.",
        },
        {
          move: "Multiply principal × rate × time: 500 × 0.04 × 3 = 60.",
          why:
            "Simple interest takes the same percentage of the original sum each year. So the yearly interest stays at £20.",
        },
        {
          move: "Add the interest to the principal: 500 + 60 = 560.",
          why:
            "The question asks for the amount, not only the interest. The balance is £560 after three years.",
        },
      ],
      answer: "£60 interest, so the amount is £560.",
    },
    {
      id: "w2",
      prompt: "Find the compound amount on £500 at 4% per year for three years.",
      steps: [
        {
          move: "Write the yearly multiplier: 1 + 0.04 = 1.04.",
          why:
            "Each year's balance is 104% of the year before. The multiplier acts on the current amount.",
        },
        {
          move: "Raise the multiplier to the third power: 1.04³ ≈ 1.124864.",
          why:
            "Three years means three multiplications. The exponent counts periods, not the interest rate.",
        },
        {
          move: "Multiply by the principal: 500 × 1.124864 = 562.432, which is £562.43.",
          why:
            "This is £2.43 above simple interest. The extra comes from interest that earns interest in later years.",
        },
      ],
      answer: "£562.43 after three years.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Compound interest is just simple interest plus 4% of the interest.",
      whyItFails:
        "That misses the repeat. Each year's interest is added to the balance. The next percentage acts on the new balance. The extra is not a fixed 4% of the first year's interest. It grows, because the base grows.",
      correction:
        "Use the multiplier 1.04 for each year and raise it to the number of years. Compare the result with simple interest to see the effect.",
      contrast: {
        wrong: "Add 4% of £20 each year to the simple interest.",
        right: "Multiply the whole balance by 1.04 each year.",
      },
    },
    {
      id: "m2",
      belief: "A 15% annual depreciation means subtracting 15% of the original price every year.",
      whyItFails:
        "Depreciation acts on the current value, which falls each year. Taking 15% of the original £12,000 removes £1,800 every year. That reaches zero in under seven years. The percentage model never reaches zero in finite time.",
      correction:
        "Use the multiplier 0.85 each year. The loss in pounds shrinks as the value shrinks, so the curve flattens.",
      contrast: {
        wrong: "£12,000 − 3 × £1,800 = £6,600",
        right: "£12,000 × 0.85³ ≈ £7,369.50",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Find the simple interest on £800 at 3% for four years.",
      hint: "Use P × r × t, with the rate as a decimal.",
      answer: "800 × 0.03 × 4 = £96.",
      feedback: {
        correct: "You kept the principal fixed and multiplied by the number of years.",
        incorrect:
          "The yearly interest is 0.03 × 800 = £24. Over four years that is £96, not £24.",
      },
    },
    {
      id: "p2",
      prompt: "Find the compound amount on £800 at 3% for four years.",
      hint: "Raise 1.03 to the fourth power, then multiply by 800.",
      answer: "800 × 1.03⁴ ≈ £900.41.",
      feedback: {
        correct: "You raised the multiplier to the number of years.",
        incorrect:
          "The multiplier is 1.03 and the exponent is 4. That gives about £900.41. Four separate 3% amounts on the original would be simple interest.",
      },
    },
    {
      id: "p3",
      prompt: "A £12,000 car loses 15% of its value each year. What is it worth after three years?",
      hint: "Use 12000 × 0.85³, not 12000 − 3 × 1800.",
      answer: "12000 × 0.614125 ≈ £7,369.50.",
      feedback: {
        correct: "You applied the percentage to the current value each year.",
        incorrect:
          "The multiplier is 0.85 for each year. Three years gives about £7,369.50, above three fixed £1,800 losses.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "What is the amount after simple interest on £1,200 at 5% for three years?",
      modelAnswer: "1380",
      marking: [
        "Computes the annual interest as £60.",
        "Adds three years of interest, £180, to the principal.",
      ],
      check: { accepted: ["1380", "£1380", "1380 pounds", "1,380"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "What is the amount after compound interest on £1,200 at 5% for three years, to the nearest penny?",
      modelAnswer: "1389.15",
      marking: [
        "Uses the multiplier 1.05 raised to 3.",
        "Rounds £1,389.15 to two decimal places.",
      ],
      check: { accepted: ["1389.15", "£1389.15", "1389.15 pounds", "1,389.15"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why compound interest eventually passes simple interest. Use the £1,200 at 5% example. State what happens to the gap over time.",
      modelAnswer:
        "Simple interest pays 5% of the original £1,200 each year, so it adds £60 every year and the amount is £1,380 after three years. Compound interest adds the interest to the balance, so the next 5% is taken from a larger amount: 1200 × 1.05³ = £1,389.15. The gap is £9.15 after three years and grows each year because the interest itself begins to earn interest.",
      marking: [
        "Explains that simple interest uses the original principal.",
        "Explains that compound interest uses the current balance.",
        "Uses the numerical example and states that the gap grows over time.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "A £12,000 car loses 15% of its value each year. What is its value after two years, to the nearest pound?",
      modelAnswer: "8670",
      marking: [
        "Uses the multiplier 0.85 for each year.",
        "Computes 12000 × 0.85² = 8670, not 12000 − 2 × 1800 = 8400.",
      ],
      check: { accepted: ["8670", "£8670", "8670 pounds", "8,670"] },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "A £5,000 loan is offered at 4% simple interest for 3 years, or at 3.5% compound interest for 3 years with an £80 arrangement fee. Compute both total repayments and state which offer is cheaper. Show the fee in the total.",
      modelAnswer:
        "Simple: interest = 5000 × 0.04 × 3 = £600, so the total is £5,600. Compound: 5000 × 1.035³ = £5,543.59, and adding the £80 fee gives £5,623.59. The simple-interest offer is cheaper by £23.59. The comparison must use the total repayment including the fee, not the headline rates alone.",
      marking: [
        "Computes the simple-interest total as £5,600.",
        "Computes compound interest as £5,543.59 and adds the £80 fee to get £5,623.59.",
        "Compares the totals and identifies the simple offer as cheaper by £23.59.",
        "Shows that the fee is included rather than comparing only the interest rates.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A £9,000 loan is offered at 6% annual simple interest over 4 years, or 5.5% compound over 4 years with a £150 arrangement fee. Compare the total repayments and explain which is cheaper, stating one assumption.",
      whyItTransfers:
        "The lesson computes interest in isolation. The loan adds a fee and two different structures, so the learner must compute total cost rather than compare headline rates and must state an assumption about repayment timing.",
      answer:
        "Simple: interest = 9000 × 0.06 × 4 = £2,160, total £11,160. Compound: 9000 × 1.055⁴ = £11,149.42, plus the £150 fee gives £11,299.42. The simple-interest loan is cheaper by about £139.42. The comparison assumes no repayments are made until the end and the fee is paid upfront.",
      marking: [
        "Computes simple interest on the original principal.",
        "Computes compound interest with 1.055⁴ and adds the fee.",
        "Compares totals and states the repayment assumption.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What is the difference between simple and compound interest?",
      answer:
        "Simple interest is calculated on the original principal; compound interest is calculated on the current balance including earlier interest.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What multiplier represents 15% depreciation?",
      answer: "0.85, because 85% of the current value remains.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why should loan offers be compared by total repayment?",
      answer:
        "A lower monthly payment can hide a longer term or a large final payment; total repayment including fees shows the actual cost.",
      when: "month-later",
    },
  ],
  summary: [
    "Simple interest uses the original principal each period; compound interest uses the current balance.",
    "Use A = P(1 + r)ⁿ for compound growth and P(1 + r × t) for simple interest.",
    "Depreciation is repeated percentage decrease with a multiplier below one.",
    "Compare financial offers by total cost, including fees and the repayment period.",
  ],
});

export const MATHS_BOUNDS = defineGapLesson({
  conceptId: "bounds",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: upper and lower bounds and error intervals",
    level: "Key Stage 4, Higher",
    note:
      "Scope cites the published GCSE mathematics subject content for rounding and bounds. The measurements and examples are original.",
  },
  objectives: [
    {
      statement:
        "Write the error interval for a value rounded to a given accuracy and identify its upper and lower bounds.",
      evidence:
        "For 12 rounded to the nearest whole number, the learner writes 11.5 ≤ x < 12.5 and names both bounds.",
    },
    {
      statement:
        "Calculate the bounds of a sum, difference, product or quotient using the correct combination of bounds.",
      evidence:
        "For a rectangle measured to the nearest centimetre, the learner uses lower × lower for the minimum area and upper × upper for the maximum.",
    },
    {
      statement:
        "Explain why a calculated value should be reported with its error interval rather than as a single exact number.",
      evidence:
        "The learner states that a measurement rounded to 1 decimal place represents a range and that calculations inherit that uncertainty.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["rounding"],
    check: [
      {
        id: "d1",
        question: "What is 7.46 rounded to one decimal place?",
        answer:
          "7.5, because the hundredths digit 6 rounds the tenths digit up.",
        targets: ["rounding"],
      },
      {
        id: "d2",
        question: "What does “to the nearest whole number” mean?",
        answer:
          "The true value lies within half a unit of the reported whole number, so the interval has width one.",
        targets: ["rounding"],
      },
    ],
  },
  introduction: {
    hook:
      "A table is measured as 120 cm to the nearest centimetre. Its true length is not exactly 120. It could be 119.6 cm or 120.3 cm. The width is rounded too, so the area from the two values has a range. Reporting the area as one exact number hides that range. In engineering the range decides whether a part fits.",
    why:
      "Bounds are the arithmetic of uncertainty. A rounded measurement stands for an interval, and a calculation combines intervals. The rules are not arbitrary. A maximum product uses both upper bounds, because both factors can be largest. A minimum difference uses the lower first value and the upper second. This lesson builds the rules from the interval.",
  },
  explanation: [
    {
      heading: "A rounded value represents an interval",
      paragraphs: [
        "Rounding to the nearest whole number puts the true value within 0.5 of the report. So 12 stands for the interval 11.5 ≤ x < 12.5. The lower end is included and the upper end is not. A value of exactly 12.5 would round up to 13, not down to 12. The half-step comes from the rounding place, not from the digits written down. One decimal place uses a half-step of 0.05. So 7.4 stands for 7.35 ≤ x < 7.45. Two decimal places use 0.005. That rule assumes the rounding was done in the usual way, to the nearest value. Write the interval first, and the rest of the lesson becomes a question about ranges.",
        "Some questions round to significant figures instead of decimal places. A value reported as 47 to two significant figures has its own interval. It stands for 46.5 ≤ x < 47.5. The step between neighbouring reports is one, so the half-step is 0.5. The inequality signs matter as much as the numbers do. The lower bound is included. The upper bound is left out. Writing ≤ at the top would make 47.5 round to two different reports at once. That cannot happen, so the strict sign is the correct one. Test the interval by picking a value just inside each end and rounding it.",
      ],
    },
    {
      heading: "Combine bounds according to the operation",
      paragraphs: [
        "For a sum, the largest possible total uses both upper bounds. The smallest uses both lower bounds. For a difference, the largest answer takes the upper first value and the lower second. The smallest reverses that pair. Subtraction is where the wrong pair is easiest to choose, because its direction matters. Try 9 and 4, each rounded to the nearest whole number. The sum lies between 8.5 + 3.5 = 12 and 9.5 + 4.5 = 14. The difference lies between 8.5 − 4.5 = 4 and 9.5 − 3.5 = 6. Notice that the second pairing gives a smaller answer than the first.",
        "For a product of positive amounts, the maximum uses both upper bounds. The minimum uses both lower bounds. For a quotient, the maximum divides the upper numerator by the lower denominator. The minimum divides the lower numerator by the upper denominator. Each rule picks the values that push the result to the end you want. Test it on a rectangle. A table top measures 5 cm by 4 cm to the nearest centimetre. The smallest area is 4.5 × 3.5 = 15.75 square centimetres. The largest is 5.5 × 4.5 = 24.75 square centimetres. The reported 20 square centimetres sits between them, and neither end equals 20. The rule assumes both lengths are positive, which they are here.",
      ],
    },
    {
      heading: "Report the interval, not a false precision",
      paragraphs: [
        "A result cannot be sharper than the measurements behind it. The two sides are known only to the nearest centimetre. An area quoted to five decimal places claims accuracy the data does not have. The honest report gives the central value together with its bounds. It can also state the interval beside a rounded number. That habit stops a learner treating a rounded figure as exact. The same idea appears on every measuring instrument with a marked scale.",
        "Bounds show when a claim is unsafe. A part may need a length of at least 50 mm. Measure it as 50 mm to the nearest millimetre. That reading has a lower bound of 49.5 mm. That lower bound sits below the threshold, so the measurement does not prove a fit. The central value looked fine. The bound tells the truth. That is why tolerances appear on an engineering drawing. Choose the bound that matters for the decision, not the number that looks neat.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x is the true value before rounding, with no unit. The interval 11.5 ≤ x < 12.5 shows every value that rounds to 12, reaching half a unit either way.",
      notation: "12 rounded to nearest whole: 11.5 ≤ x < 12.5",
      caption:
        "The lower bound is 11.5 and the upper bound is 12.5. The upper bound is excluded, because 12.5 would round to 13; the interval has width 1 unit.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "a, b, a_lower, b_lower, a_upper and b_upper are rounded values, their smallest and largest possible values, all with no unit. The rule says max(a − b) uses the largest a minus the smallest b, and min uses the reverse.",
      notation: "max(a − b) = a_upper − b_lower; min(a − b) = a_lower − b_upper",
      caption:
        "If a lies between 7 and 8 and b between 2 and 3, the difference ranges from 4 to 6. It does not stay at 5. The maximum uses the upper a and the lower b.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "a, b, a_lower, b_lower, a_upper and b_upper are positive amounts, their smallest and largest possible values, all with no unit. The rule says max(ab) = a_upper × b_upper and min(ab) = a_lower × b_lower.",
      notation: "max(ab) = a_upper × b_upper; min(ab) = a_lower × b_lower",
      caption:
        "A 5 cm by 4 cm rectangle is measured to the nearest centimetre. Its area lies between 4.5 × 3.5 = 15.75 and 5.5 × 4.5 = 24.75 cm². The reported 20 cm² is not one of the ends.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "A length is 12 cm to the nearest centimetre. Write its error interval and state the lower and upper bounds.",
      steps: [
        {
          move: "The rounding place is one whole centimetre, so the half-step is 0.5 cm.",
          why:
            "The nearest whole number changes at the half-step. That half-step is the largest gap between the true value and the report.",
        },
        {
          move: "Take 0.5 away and add 0.5: the lower bound is 11.5 and the upper bound is 12.5.",
          why:
            "The interval is centred on 12. A value below 11.5 rounds to 11, and a value of 12.5 or more rounds to 13.",
        },
        {
          move: "Write 11.5 ≤ x < 12.5, with the upper bound excluded.",
          why:
            "The strict sign matters at the edge, because 12.5 rounds up. The interval has a width of 1 cm.",
        },
      ],
      answer: "11.5 ≤ x < 12.5; lower bound 11.5 cm, upper bound 12.5 cm.",
    },
    {
      id: "w2",
      prompt:
        "A square has side 5.0 cm to one decimal place. Find the lower and upper bounds of its perimeter.",
      steps: [
        {
          move: "The half-step for one decimal place is 0.05, so the side lies between 4.95 and 5.05 cm.",
          why:
            "The last digit is tenths, and half of 0.1 is 0.05. The true side lies in that interval.",
        },
        {
          move: "The smallest perimeter uses the lower side four times: 4 × 4.95 = 19.8 cm.",
          why:
            "All four sides share the measured length. The smallest perimeter uses the smallest possible side.",
        },
        {
          move: "The largest uses 4 × 5.05 = 20.2 cm, so the perimeter is between 19.8 and 20.2 cm.",
          why:
            "The upper bound is the largest possible perimeter. Reporting 20 cm alone would hide the range.",
        },
      ],
      answer: "The perimeter is between 19.8 cm and 20.2 cm.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "The upper bound of 12 rounded to the nearest whole number is 12.4.",
      whyItFails:
        "The boundary is halfway to the next whole number, which is 12.5. A value of 12.4 still rounds to 12. A value of 12.5 rounds to 13. Using 12.4 drops valid measurements between 12.4 and 12.5.",
      correction:
        "Halve the place value of the last reported digit and add it to the report. For whole numbers the half-step is 0.5.",
      contrast: {
        wrong: "11.6 ≤ x ≤ 12.4",
        right: "11.5 ≤ x < 12.5",
      },
    },
    {
      id: "m2",
      belief: "To find the maximum of a difference, subtract the upper bound from the upper bound.",
      whyItFails:
        "Upper minus upper can be smaller than other pairs. To make a difference large, the first amount must be large and the second small. The pair is upper minus lower, not upper minus upper.",
      correction:
        "Watch the direction of the operation. Addition pushes both bounds the same way, and subtraction turns the second around. For a difference, use upper − lower for the maximum.",
      contrast: {
        wrong: "max(a − b) = a_upper − b_upper",
        right: "max(a − b) = a_upper − b_lower",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Write the error interval for 3.6 rounded to one decimal place.",
      hint: "Half of 0.1 is 0.05.",
      answer: "3.55 ≤ x < 3.65.",
      feedback: {
        correct: "You used half the place value of the last digit.",
        incorrect:
          "The last digit is tenths, so the half-step is 0.05. The interval is 3.55 to 3.65, with the upper end excluded.",
      },
    },
    {
      id: "p2",
      prompt:
        "A length is 8 cm to the nearest centimetre. What are its lower and upper bounds?",
      hint: "Take away and add half a centimetre.",
      answer: "7.5 cm and 8.5 cm.",
      feedback: {
        correct: "You centred the interval on the reported value.",
        incorrect:
          "The half-step is 0.5 cm, so the bounds are 7.5 and 8.5, not 7 and 9.",
      },
    },
    {
      id: "p3",
      prompt:
        "A rectangle is 5 cm by 4 cm, each measured to the nearest centimetre. Find the minimum possible area.",
      hint: "The smallest area uses both lower bounds.",
      answer: "4.5 × 3.5 = 15.75 cm².",
      feedback: {
        correct: "You multiplied the two lower bounds for the minimum.",
        incorrect:
          "The lower bounds are 4.5 and 3.5, so the smallest area is 15.75 cm², not 20 cm².",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "What is the upper bound of 7.4 rounded to one decimal place?",
      modelAnswer: "7.45",
      marking: [
        "Adds half of 0.1, which is 0.05, to the reported value.",
        "Recognises that 7.45 is excluded from the interval.",
      ],
      check: { accepted: ["7.45", "7.45 cm", "7.45 centimetres"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Two lengths are 8.6 cm and 3.2 cm, each measured to one decimal place. What is the maximum possible difference between them, in centimetres?",
      modelAnswer: "5.50",
      marking: [
        "Uses the upper bound 8.65 and the lower bound 3.15.",
        "Subtracts to get 5.50 cm, not 8.6 − 3.2 = 5.4 cm.",
      ],
      check: { accepted: ["5.5", "5.50", "5.5 cm", "5.50 cm"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why a maximum difference uses one upper and one lower bound. Explain why a maximum sum uses both upper bounds.",
      modelAnswer:
        "A sum is largest when both contributions are as large as possible, so both upper bounds are used. A difference is largest when the quantity being subtracted is as small as possible, because subtracting a smaller amount leaves more. Therefore the maximum difference is the upper bound of the first minus the lower bound of the second. For example, 8 minus 3 is larger than 8 minus 5.",
      marking: [
        "Explains that both terms of a sum push the result in the same direction.",
        "Explains that subtracting a smaller amount makes a difference larger.",
        "Gives a numerical comparison that supports the rule.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A rectangle is 6 cm by 3 cm, each measured to the nearest centimetre. What is the upper bound of its area in cm²?",
      modelAnswer: "22.75",
      marking: [
        "Uses the upper bounds 6.5 cm and 3.5 cm.",
        "Multiplies 6.5 × 3.5 = 22.75 cm² rather than 6 × 3 = 18 cm².",
      ],
      check: { accepted: ["22.75", "22.75 cm²", "22.75 square centimetres"] },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Two lengths are reported as 8.6 cm and 3.2 cm, each to one decimal place. Their sum is reported as 11.8 cm. Write the error interval for the sum. Explain why 11.8 cm alone is incomplete.",
      modelAnswer:
        "The lower bounds are 8.55 and 3.15, so the lower bound of the sum is 11.70 cm. The upper bounds are 8.65 and 3.25, so the upper bound is 11.90 cm. The sum therefore lies in 11.70 ≤ s < 11.90 cm. The value 11.8 cm is consistent with that interval, but it hides the uncertainty: the true sum could be 11.71 or 11.89. Reporting the error interval states what is actually known from the measurements.",
      marking: [
        "Adds the lower bounds to get 11.70 cm.",
        "Adds the upper bounds to get 11.90 cm and uses a strict upper inequality.",
        "Writes the interval 11.70 ≤ s < 11.90 cm.",
        "Explains that the single value hides the measurement uncertainty.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A metal rod must be at least 50.0 cm long. A supplier reports lengths as 50 cm to the nearest centimetre. Can the supplier guarantee that every rod meets the requirement? Explain using bounds and state what additional information would settle it.",
      whyItTransfers:
        "The lesson computes bounds from a rounded value. The supplier adds a threshold and a guarantee, so the learner must compare the lower bound with the requirement rather than the rounded report.",
      answer:
        "No. A report of 50 cm to the nearest centimetre represents 49.5 ≤ x < 50.5, so a rod could be 49.6 cm and fail the 50.0 cm requirement. The lower bound is below the threshold, so the rounded report cannot guarantee compliance. A measurement with a smaller error interval, or a guaranteed minimum length, would be needed.",
      marking: [
        "Writes the error interval 49.5 ≤ x < 50.5.",
        "Compares the lower bound with the 50.0 cm requirement.",
        "States that a tighter measurement or a guaranteed minimum would settle it.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What is the error interval for 7 rounded to the nearest whole number?",
      answer: "6.5 ≤ x < 7.5.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Which bounds give the maximum of a product of two positive quantities?",
      answer: "The product of both upper bounds.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why is an upper bound often excluded from an error interval?",
      answer:
        "A value exactly at the upper bound would round to the next value up, so it belongs to the next interval.",
      when: "month-later",
    },
  ],
  summary: [
    "A rounded value represents an interval of half a unit of the last reported place on each side.",
    "For a sum, use both upper bounds for the maximum and both lower bounds for the minimum.",
    "For a difference, use upper minus lower for the maximum and lower minus upper for the minimum.",
    "Report calculated values with their error interval rather than implying false precision.",
  ],
});
