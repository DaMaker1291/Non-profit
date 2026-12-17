import type { AuthoredLesson } from "../../lesson-contract";

// AN AVERAGE IS A SUMMARY, NOT A VERDICT.
//
// The reported failure is not forgetting the mean formula. It is treating one
// number as the whole story: a single large salary makes the mean look typical,
// the median is calculated without sorting, and the range is reported as if it
// were another average. This lesson keeps four questions separate — what is the
// total shared out, what is the middle after ordering, what is most frequent,
// and how spread out is the data — and makes the choice of summary part of the
// answer rather than a formula to pick at random.
export const MATHS_AVERAGES: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "averages",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, statistics: mean, median, mode and range; frequency tables; describing, interpreting and comparing distributions",
    level: "Key Stage 3 to GCSE Foundation",
    note:
      "Scope cited against the published GCSE mathematics subject content and the National Curriculum for statistics. No specification, textbook or commercial lesson text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Calculate the mean, median, mode and range of a data set, including a frequency table, and state what each number measures.",
      evidence:
        "For 12, 15, 15, 18, 40 the learner gives mean 20, median 15, mode 15 and range 28, and explains that the mean is a total shared out rather than the middle value.",
    },
    {
      statement:
        "Choose an appropriate average for a context and justify the choice using outliers, skew, data type and spread.",
      evidence:
        "Given daily sales 120, 140, 140, 160 and 940, the learner chooses the median 140 rather than the mean 300 as the typical day, because 940 is an outlier; the learner also says that a mode is needed for categorical data and that range measures spread rather than a typical value.",
    },
    {
      statement:
        "Solve reverse-mean and combined-mean problems, including explaining why group sizes matter.",
      evidence:
        "The learner reconstructs a total from a mean to find a missing value, calculates a combined mean from two group totals, and explains why averaging the two group means is wrong when the groups have different sizes.",
    },
  ],

  priorKnowledge: {
    // The genome declares no prerequisites for `averages`. These two are named
    // because the mean is a total divided by a count, and both are probed.
    conceptIds: ["addition", "division"],
    check: [
      {
        id: "d1",
        question: "Work out 48 + 36 + 27.",
        answer:
          "111. The mean starts by rebuilding the total, so the addition must be secure before the division can be meaningful.",
        targets: ["addition"],
      },
      {
        id: "d2",
        question: "Work out 111 ÷ 3.",
        answer:
          "37. The mean of 48, 36 and 27 is 37: the total, 111, shared equally among three readings.",
        targets: ["division"],
      },
    ],
  },

  introduction: {
    hook:
      "Five weekly pay packets are £180, £220, £250, £270 and £1,080. The mean is £400. Four of the five workers earn less than that. The median is £250. Both numbers are correct. They answer different questions. The mean shares the weekly payroll equally. The median is the middle packet once the five are in order. A manager who reports only £400 has not lied. But the number misleads about a typical worker.",
    why:
      "An average replaces a long list with one number. The number only helps if it answers the question asked. The mean uses every value, so one extreme value pulls it. The median uses position after sorting, so an outlier barely moves it. The mode uses frequency. It is the only one of the three that works for categories such as colours. The range is not an average. It says how far apart the smallest and largest values sit. Choosing the summary is part of the answer. Justify the choice from the shape of the data, not from habit.",
  },

  explanation: [
    {
      heading: "The mean is a total shared out, not the middle value",
      paragraphs: [
        "The mean is the total of the values divided by how many there are. For 4, 7, 7, 9 and 13 the total is 40. There are five values, so the mean is 40 ÷ 5 = 8. If the total is missing, rebuild it from the mean and the count. A mean of 8 over five values means a total of 40. That reverse step finds a missing value. The mean need not be one of the values. Here 8 is not in the list. It must lie between the smallest and largest values. If it does not, the arithmetic is wrong.",
        "One extreme value moves the mean, because the mean uses every value. The list 3, 4, 4, 5, 30 has total 46 and mean 9.2. Four of those values are 5 or less. The median is 4. The mean answers a question. What would each value be if the total were shared equally? A value of 30 adds thirty times as much as a value of 1. That is a strength when every value belongs to the same group. It is a weakness when one value is a typing error. A breakdown or a billionaire does the same.",
      ],
    },
    {
      heading: "The median uses position, the mode uses frequency, the range uses spread",
      paragraphs: [
        "The median is the middle value after sorting. For 3, 4, 4, 5, 30 the middle is the third value, 4. An even count has no single middle, so average the two middle values. The list 2, 4, 5, 7, 8, 9 has middle pair 5 and 7. So the median is 6. Sorting is not optional. In 9, 2, 8, 4, 7 the unsorted middle is 8. The sorted list is 2, 4, 7, 8, 9, so the median is 7. An outlier does not move the median much. Raising 30 to 3,000 leaves the middle position unchanged.",
        "The mode is the value that occurs most often. A set can have one mode, several, or none when every value appears once. The mode is the only average that works for categories. The modal colour of a set of cars can be blue. A mean colour means nothing. The range is largest minus smallest. For 4, 7, 7, 9, 13 it is 13 − 4 = 9. The range measures spread, not a typical value. It is sensitive to an outlier. The list 3, 4, 4, 5, 30 has range 27. A small range means the values sit close together. It does not mean they sit close to the median.",
      ],
    },
    {
      heading: "Frequency tables and combined groups use totals, not shortcuts",
      paragraphs: [
        "A frequency table records how many times each value occurs. The values 0, 1, 2, 3 have frequencies 2, 5, 2, 1. Multiply each value by its frequency. The total is 0×2 + 1×5 + 2×2 + 3×1 = 12. There are 10 values, so the mean is 1.2. The median is the middle position after ordering. The fifth and sixth values are both 1, so the median is 1. The mode is the value with the largest frequency, also 1. The range is 3 − 0 = 3. Frequencies are counts, not values. Multiplying by them rebuilds the total without writing every item.",
        "A combined mean needs both groups' totals. It is not the average of the two means. Class A has 10 students with mean 60. Its total is 10 × 60 = 600. Class B has 20 students with mean 75. Its total is 20 × 75 = 1,500. The 30 students hold 2,100 marks. The combined mean is 2,100 ÷ 30 = 70. The unweighted average of 60 and 75 is 67.5. That is wrong because Class B has twice as many students. Its mean must count twice as much. Averaging two means works only when the group sizes are equal.",
      ],
    },
    {
      heading: "Choosing a summary is part of the answer",
      paragraphs: [
        "Use the mean for a balanced number set where every value counts. Use the median when there are outliers or strong skew. The median reports the middle of the data, not the balance point. Use the mode for categories. Use it for numbers too when the commonest value is the question. Report the range beside the centre when spread matters. Two classes can share a mean and differ in range. Choose the average that answers the question. Do not choose the one you remember best.",
        "A new value changes the mean by changing the total and the count. A value equal to the old mean leaves the mean unchanged. A value above the old mean raises it. A value below lowers it. The median may not move at all. One extra value only shifts the middle position. Adding 100 to a group with mean 62 raises the mean. The median still comes from the ordered list. Check four things at the end. The mean lies between the smallest and largest values. The median is a value or a midpoint. The mode appears in the data. The range is not negative. The unit of every summary is the unit of the data. A mean of 20 minutes is not 20.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "The list gives four measures: mean = total ÷ count, median = middle after sorting, mode = most frequent value, range = largest − smallest. The labels show what each word means for the data set.",
      notation:
        "4, 7, 7, 9, 13   ·   mean = 40 ÷ 5 = 8   ·   median = 7   ·   mode = 7   ·   range = 13 − 4 = 9",
      caption:
        "The median and mode are both 7 here, but they were found in different ways. Change 13 to 130 and neither moves. The mean rises from 8 to 31.4. The range rises from 9 to 126.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "n is the total count of data values, with no unit. The table shows mean = total ÷ n, with total = 0×2 + 1×5 + 2×2 + 3×1 = 12 and n = 10, so the mean is 1.2.",
      notation:
        "value 0, 1, 2, 3   ·   frequency 2, 5, 2, 1   ·   total = 0×2 + 1×5 + 2×2 + 3×1 = 12   ·   n = 10   ·   mean = 12 ÷ 10 = 1.2   ·   median = 1   ·   mode = 1   ·   range = 3",
      caption:
        "The mean 1.2 is not a recorded value, and that is allowed. The fifth and sixth values both fall in the group for 1. So the median is 1. The mode is the value with the largest frequency, also 1.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "A is group A with 10 students (no unit); B is group B with 20 students (no unit). The calculation shows the weighted mean is 70, not 67.5, because B has twice as many students.",
      notation:
        "A: 10 × 60 = 600   ·   B: 20 × 75 = 1,500   ·   combined = (600 + 1,500) ÷ 30 = 2,100 ÷ 30 = 70   ·   unweighted = (60 + 75) ÷ 2 = 67.5",
      caption:
        "The unweighted 67.5 gives each class equal influence. Class B has twice as many students. The correct combined mean, 70, sits closer to 75. The larger group carries more weight.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "A cafe records five daily takings in pounds: 12, 15, 15, 18 and 40. Find the mean, median, mode and range. Say which average best describes a typical day.",
      steps: [
        {
          move: "Add the values: 12 + 15 + 15 + 18 + 40 = 100. Divide by the count, 5: mean = 100 ÷ 5 = 20.",
          why:
            "The mean shares the total equally among the five days. The addition must include the 40.",
        },
        {
          move: "Put the values in order: 12, 15, 15, 18, 40. The third value is the middle, so the median is 15.",
          why:
            "With five values the median is the third after sorting. It is not the unsorted middle and not the mean.",
        },
        {
          move: "The value 15 occurs twice, more than any other, so the mode is 15. The range is 40 − 12 = 28.",
          why:
            "Frequency decides the mode. The two extremes decide the range. The range is a spread, not a typical value.",
        },
        {
          move: "The mean 20 is above four of the five values. The 40 pulls it up. The median 15 suits a typical day better. Report the median and the range, and explain the mean beside the outlier.",
          why:
            "A summary that hides the large day would mislead. The median resists it, and the range still shows the days differ.",
        },
      ],
      answer: "mean 20; median 15; mode 15; range 28; median is the better typical value here",
    },
    {
      id: "w2",
      prompt:
        "A frequency table has values 1, 2, 3 and 4. Their frequencies are 3, 4, 2 and 1. Find the mean, median, mode and range.",
      steps: [
        {
          move: "Rebuild the total: 1×3 + 2×4 + 3×2 + 4×1 = 3 + 8 + 6 + 4 = 21. The total frequency is 3 + 4 + 2 + 1 = 10.",
          why:
            "The frequency is how many times a value occurs. Multiplying rebuilds all ten values without listing them.",
        },
        {
          move: "Mean = 21 ÷ 10 = 2.1. The largest value present is 4. The smallest is 1, so the range is 3.",
          why:
            "The mean uses the total and the count. The range uses the extreme values that occur, not the frequencies.",
        },
        {
          move: "Cumulative frequencies are 3, 7, 9 and 10. The fifth and sixth values both lie in the group for 2. So the median is 2.",
          why:
            "With ten values the median is the mean of the fifth and sixth. Both are 2, so the median is 2, not 2.1.",
        },
        {
          move: "The largest frequency is 4, attached to the value 2, so the mode is 2.",
          why:
            "The mode is the value with the highest count. It is not the highest value in the table.",
        },
      ],
      answer: "mean 2.1; median 2; mode 2; range 3",
    },
    {
      id: "w3",
      prompt:
        "Class A has 12 students with a mean score of 65. Class B has 18 students with a mean score of 80. Find the mean score of both classes together.",
      steps: [
        {
          move: "Turn each mean back into a total. Class A has 12 × 65 = 780 marks. Class B has 18 × 80 = 1,440 marks.",
          why:
            "A mean is a total divided by a count. Multiplying recovers the total, and the two group sizes differ.",
        },
        {
          move: "Add the totals: 780 + 1,440 = 2,220 marks. Add the counts: 12 + 18 = 30 students.",
          why:
            "The combined group is one group of 30 once the totals are known. The counts must be added too.",
        },
        {
          move: "Divide: 2,220 ÷ 30 = 74. The unweighted average of 65 and 80 is 72.5. That is wrong because Class B is larger.",
          why:
            "The combined mean must give the 18-student class more weight. Averaging the two means gives both classes equal weight.",
        },
      ],
      answer: "combined mean = 74",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "The mean is the middle value. In 3, 4, 4, 5, 30 the middle is 4, so the mean is 4.",
      whyItFails:
        "The middle value is the median, not the mean. The mean is the total divided by the count: 46 ÷ 5 = 9.2. The 30 pulls it above four of the five values. That is why the mean and the median answer different questions.",
      correction:
        "Write the rule as total ÷ count, not middle. Rebuild the total first, then divide. When the data are skewed, calculate both the mean and the median. Compare them instead of assuming they match.",
      contrast: {
        wrong: "mean = 4 because 4 is in the middle",
        right: "mean = (3 + 4 + 4 + 5 + 30) ÷ 5 = 46 ÷ 5 = 9.2; median = 4",
      },
    },
    {
      id: "m2",
      belief:
        "The median can be read from the list as written. In 9, 2, 8, 4, 7 the middle is 8, so the median is 8.",
      whyItFails:
        "The median is positional only after the values are ordered. The sorted list is 2, 4, 7, 8, 9, so the middle is 7. The unsorted middle is whichever value happens to sit third.",
      correction:
        "Sort first, then count to the middle. With an even count, average the two middle values. Write the sorted list down instead of reading the original order.",
      contrast: {
        wrong: "median = 8 from 9, 2, 8, 4, 7",
        right: "sorted 2, 4, 7, 8, 9 → median = 7",
      },
    },
    {
      id: "m3",
      belief:
        "The mean is always the fairest average. A report should quote it even when one value is an extreme outlier.",
      whyItFails:
        "The mean shares the total equally. An outlier counts in full proportion to its size. In 120, 140, 140, 160, 940 the mean is 300. That is above four of the five days. The median 140 describes a typical day. The mean 300 describes the total divided by five, which is a different claim.",
      correction:
        "Ask what the summary is for. When the data are skewed, use the median for a typical value. Use the mode for categories. Use the mean when every value should count and the data are balanced. Report the range beside it. Never let one number stand for the whole set.",
      contrast: {
        wrong: "the mean is 300, so 300 is the typical day",
        right: "the median is 140; the mean 300 is pulled up by the 940 day and should be reported with that fact",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Find the mean, median, mode and range. The numbers are 6, 9, 9, 12 and 14.",
      hint:
        "Add all five values for the mean. Sort them for the median. Count repeats for the mode. Subtract the smallest from the largest for the range.",
      answer:
        "Mean = (6 + 9 + 9 + 12 + 14) ÷ 5 = 50 ÷ 5 = 10. Sorted, the middle is 9, so the median is 9. The mode is 9. The range is 14 − 6 = 8.",
      feedback: {
        correct:
          "You kept the total, the middle position, the frequency and the spread apart.",
        incorrect:
          "The answers are mean 10, median 9, mode 9 and range 8. A mean of 9 means you found the middle, not the total.",
      },
    },
    {
      id: "p2",
      prompt:
        "A frequency table has values 0, 1 and 2 with frequencies 4, 3 and 3. Find the mean, median and mode.",
      hint:
        "The total frequency is 10. Rebuild the total value with 0×4 + 1×3 + 2×3, then divide. For the median, use cumulative frequencies to find the fifth and sixth values.",
      answer:
        "Total = 0×4 + 1×3 + 2×3 = 0 + 3 + 6 = 9. There are 10 values, so the mean is 0.9. The cumulative frequencies are 4 and 7. The fifth and sixth values are both 1, so the median is 1. The largest frequency is 4, attached to 0, so the mode is 0.",
      feedback: {
        correct:
          "You used the frequencies as counts. You did not mistake the most frequent value for the largest value.",
        incorrect:
          "The mean is 0.9, the median is 1 and the mode is 0. The mode is the value with frequency 4, not the largest value.",
      },
    },
    {
      id: "p3",
      prompt:
        "The mean of six values is 14. Five of the values add to 67. What is the sixth value?",
      hint:
        "Rebuild the total from the mean and the count. Then subtract the five known values.",
      answer:
        "The total is 6 × 14 = 84. The five known values add to 67. So the sixth is 84 − 67 = 17.",
      feedback: {
        correct:
          "You rebuilt the total first. Multiplying the mean by the count is what makes the missing value findable.",
        incorrect:
          "The total is 6 × 14 = 84, not 14 + 6. The missing value is 84 − 67 = 17.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "A shop records five daily sales in pounds: 120, 140, 140, 160 and 940. Calculate the mean, median, mode and range. Which average best represents a typical day, and why? Explain when the mode is the only sensible average. Say why the range is not an average.",
      modelAnswer:
        "The total is 120 + 140 + 140 + 160 + 940 = 1,500, so the mean is 1,500 ÷ 5 = 300. Sorted, the middle value is 140, so the median is 140. The mode is 140 because it occurs twice. The range is 940 − 120 = 820. The median best represents a typical day: four of the five days are £160 or less, while the mean is pulled up by the £940 day. The mode is the only sensible average for categorical data such as colours or makes, where adding and dividing have no meaning. The range is not an average because it measures the distance between the smallest and largest values, not a typical value; it also shows that the sales are very spread out.",
      marking: [
        "Calculates the mean 300 from the total 1,500 and the count 5.",
        "Sorts or otherwise identifies the median 140 and the mode 140, and calculates the range 820.",
        "Chooses the median for a typical day because 940 is an outlier, not merely because it is smaller.",
        "Explains that the mode works for categories and that the range is a measure of spread, not a measure of centre.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A frequency table records values 1, 2 and 3 with frequencies 2, 5 and 3. Find the mean.",
      modelAnswer: "2.1",
      marking: [
        "Rebuilds the total as 1×2 + 2×5 + 3×3 = 21.",
        "Uses the total frequency 2 + 5 + 3 = 10, not the number of rows.",
        "Divides 21 by 10 to get 2.1.",
      ],
      check: { accepted: ["2.1", "2.10", "2.1 items"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "The mean of eight values is 15. Seven of the values add to 103. What is the eighth value?",
      modelAnswer: "17",
      marking: [
        "Rebuilds the total as 8 × 15 = 120.",
        "Subtracts the seven known values: 120 − 103 = 17.",
      ],
      check: { accepted: ["17", "17.0"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Two evening classes revise for a test. Class A has 12 learners with a mean score of 62. Class B has 18 learners with a mean score of 77. The tutor averages the two means and reports 69.5. Find the correct combined mean and explain the error. Then a 13th learner joins Class A and scores 100. Explain why Class A's mean rises more than its median. Which summary should the tutor publish, and what should it say?",
      whyItTransfers:
        "The lesson calculates means from a list and from a table. Here the learner must convert two means back to totals, give the larger group its proper weight, and then reason about a new outlier without being given the individual scores. The arithmetic is familiar; the decision about what the two summaries mean is new.",
      answer:
        "Class A holds 12 × 62 = 744 marks and Class B holds 18 × 77 = 1,386 marks, so the combined mean is (744 + 1,386) ÷ (12 + 18) = 2,130 ÷ 30 = 71. The reported 69.5 is the unweighted average of 62 and 77, which gives each class equal influence even though Class B has 18 learners to Class A's 12. When a 13th learner scores 100, Class A's new mean is (744 + 100) ÷ 13 ≈ 64.9, a rise of about 2.9 marks, because the mean uses the full size of the 100. The median moves much less: one new value changes the middle position but does not make the score of 100 carry its full arithmetic weight. The tutor should publish the median and the range, or both the mean and median with the group sizes, and say that the mean is pulled upward by the 100; publishing only the unweighted 69.5 hides the unequal group sizes and the outlier.",
      marking: [
        "Converts both means back to totals: 744 and 1,386, then divides 2,130 by 30 to get 71.",
        "Explains that the unweighted average 69.5 ignores the different group sizes; Class B must carry more weight.",
        "Calculates Class A's new mean (744 + 100) ÷ 13 ≈ 64.9 and explains that the mean responds to the full size of the 100.",
        "Explains that the median is positional and therefore changes much less, and recommends publishing a summary that names the outlier and the spread rather than hiding them.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "The mean of five values is 9. Four of them add to 31. What is the fifth value?",
      answer:
        "The total is 5 × 9 = 45, so the fifth value is 45 − 31 = 14.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "For 2, 9, 4, 7, 5 and 8, find the median, the range and the mode.",
      answer:
        "Sorted: 2, 4, 5, 7, 8, 9. The middle pair is 5 and 7, so the median is 6. The range is 9 − 2 = 7. Every value occurs once, so there is no mode.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "A frequency table has values 1, 2 and 3 with frequencies 5, 3 and 2. Find the mean and the median.",
      answer:
        "The total is 1×5 + 2×3 + 3×2 = 5 + 6 + 6 = 17 over 10 values, so the mean is 1.7. The cumulative frequencies are 5 and 8; the fifth and sixth values are 1 and 2, so the median is 1.5.",
      when: "month-later",
    },
  ],

  summary: [
    "Mean = total ÷ count. It uses every value and moves when an outlier moves.",
    "Median = the middle after sorting, or the mean of the two middle values. Mode = most frequent. Range = largest − smallest, a measure of spread.",
    "In a frequency table, multiply each value by its frequency to rebuild the total; the count is the total frequency.",
    "A combined mean needs both group totals. Average the two means only when the group sizes are equal.",
    "Choose the summary that answers the question without hiding outliers, skew or categories, and report spread alongside centre.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every data set is written in order in the prompt, and the sorted order is repeated in each worked explanation. No answer depends on seeing a table layout; frequency pairs are also described in words.",
    },
    {
      need: "low-vision",
      alternative:
        "Numbers and formulas are set in the reading text at the learner's chosen size. The frequency table is a short written list, not an image with small labels.",
    },
    {
      need: "dyslexia",
      alternative:
        "The calculation order is explicit and repeated: sort, count, total, divide, check. Mean, median, mode and range answers are written on separate lines with their names.",
    },
    {
      need: "colour-vision",
      alternative:
        "Values and categories are named in words, never distinguished by colour. The 'typical' choice is justified in prose, not by a coloured highlight.",
    },
    {
      need: "motor",
      alternative:
        "All practice and assessment answers are typed. No dragging, sorting by hand or drawing is required; a learner may write a sorted list on paper but is not assessed on the handwriting.",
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
        "All explanations, examples, practice, assessments and the two-class transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content and the National Curriculum for statistics.",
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
