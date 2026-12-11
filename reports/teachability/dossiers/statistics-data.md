# Data analysis & statistics (`statistics-data`)

- Subject: **computing**
- Genome stage: **2**
- Genome prereqs: `averages`, `lists-arrays`
- Curriculum: GCSE Computer Science, data analysis and statistics
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 406
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Compute and interpret mean, median, range and an outlier for a small data set, choosing the summary that answers the question.**
   - Evidence of success: For a set with one extreme value, the learner explains why the median is more representative than the mean and names the outlier.
2. **Write a program that loads a list of records, filters them and computes a summary without hard-coding the answer.**
   - Evidence of success: The learner writes a loop that accumulates a count and a total, then divides by the count while handling the empty case.
3. **Identify a sampling bias or a misleading chart and explain how it could change a conclusion.**
   - Evidence of success: The learner explains that a survey of one club cannot support a claim about a whole school and that a truncated axis exaggerates a small difference.

## Declared prior knowledge and check

Concept ids: `averages`, `lists-arrays`

- **d1:** How is the mean of a list calculated, and what happens if the list is empty?
  - Expected answer: Add the values and divide by how many there are; an empty list has no mean, so the code must return a defined result rather than divide by zero.
  - Targets: averages
- **d2:** How do you traverse every item in a list?
  - Expected answer: Use a loop over the list, either directly over the items or over their indices, and process one item per iteration.
  - Targets: lists-arrays

## Introduction

**Hook:** Two classes both average 60% on a test. In one, every pupil scored between 55 and 65. In the other, half scored 90 and half scored 30. The mean is identical and the experiences were not. A summary that reports only the average has thrown away the shape of the data, which is often the part that matters.

**Why it matters:** Data analysis is not a hunt for a single number. The useful questions are: what is typical, how spread out is it, is any point pulling the summary, and who was measured? Code makes it easy to compute a thousand means and just as easy to compute a misleading one. This lesson pairs the calculation with the judgement, so a learner does not mistake a precise-looking output for a valid conclusion.

## Explanation

### Mean, median and range answer different questions

The mean adds every value and divides by the count; it uses all the data and is pulled by an extreme value. The median sorts the values and takes the middle one (or the mean of the two middle values), so it is resistant to outliers. The range is the largest minus the smallest and describes the total spread, but a single extreme value can make it large without saying where the rest of the data sits.

A good summary names the question. For a salary distribution with one very high earner, the median is a better description of a typical worker; the mean is useful if the total payroll matters. For a quality-control process, the range may matter because any value outside the limits is a fault. Reporting all three and explaining the choice is stronger than choosing one number and calling it “the average”.

### The shape of the data changes the conclusion

A histogram groups values into bins and shows where they cluster. A box plot marks the median and quartiles and makes skew visible. A line chart implies an order over time, so using one for unordered categories invents a trend. The chart type is an argument about the data, not decoration; a truncated vertical axis exaggerates a small difference, and a pie chart with too many slices hides the comparison it claims to show.

An outlier is a value far from the rest, but “far” needs a reason. It may be a data-entry error, a different population or a genuine rare event. Removing it silently is a form of editing the evidence. The defensible move is to identify it, investigate its source and report the summary with and without it when the choice changes the conclusion.

### Sampling decides what the number can support

A sample that is not representative cannot be repaired by making it larger. A survey of the school chess club may have ten thousand responses and still say nothing about the school's favourite sport. Random selection, a clear population and a check for non-response bias are what let a sample support a claim about a wider group.

Correlation is not causation. Two quantities can move together because a third factor drives both, or by coincidence. A dataset can show that ice-cream sales and drowning incidents rise together without either causing the other; hot weather is the common cause. Before making a causal claim, ask whether the data came from a controlled comparison, whether the order is known and whether a plausible confounder was measured.

## Representations

### r1 — `computing.code`

The function returns a summary dictionary and handles the empty list explicitly. The loop accumulates a count and a total, so the mean is computed from the data rather than typed in.

```text
def summarise(values):
    if not values:
        return {"count": 0, "mean": None, "median": None}
    ordered = sorted(values)
    middle = len(ordered) // 2
    median = ordered[middle] if len(ordered) % 2 else (ordered[middle - 1] + ordered[middle]) / 2
    return {"count": len(ordered), "mean": sum(ordered) / len(ordered), "median": median}

print(summarise([4, 6, 8, 10]))
```

Caption: Sorting is needed only for the median; the mean uses the original values. The empty case returns null rather than crashing on a division by zero.

### r2 — `computing.trace`

The trace records how a single extreme value moves the mean but not the median. The two summaries are computed from the same list.

```text
data = [10, 12, 12, 14, 100]
sum = 148; count = 5; mean = 29.6
sorted = [10, 12, 12, 14, 100]; median = 12
without outlier: mean = 12; median = 12
outlier = 100; range = 90
```

Caption: The mean moves from 12 to 29.6 when the 100 is included, while the median stays at 12. The outlier changes the story a mean tells.

### r3 — `computing.test`

The tests cover an even count, an odd count and the empty list. The even case is where a median needs the mean of two middle values, a step that is easy to omit.

```text
assert summarise([]) == {"count": 0, "mean": None, "median": None}
assert summarise([1, 3, 5])["median"] == 3
assert summarise([1, 2, 3, 4])["median"] == 2.5
assert summarise([10, 12, 12, 14, 100])["mean"] == 29.6
```

Caption: The even-length median is 2.5, not 2 or 3. The extreme-value case shows the mean being pulled while the median remains 12.

## Worked examples

### w1: Find the mean and median of [4, 6, 8, 10] and explain which better represents a typical value.

1. **Move:** Add the values: 4 + 6 + 8 + 10 = 28, then divide by 4 to get a mean of 7.
   - **Why:** The mean uses every value and the count. It is the balance point of the data, not necessarily a value that appears in the list.
2. **Move:** Sort the four values and average the two middle ones: (6 + 8) / 2 = 7.
   - **Why:** With an even count there is no single middle item, so the median is the midpoint of the two central values.
3. **Move:** Both summaries are 7 here, so the data is symmetric enough that the choice does not change the description.
   - **Why:** The mean and median agree when the data is balanced around the centre. Comparing them is a quick check for skew or an outlier.

**Answer:** Mean 7 and median 7; either represents this symmetric set.

### w2: The values [10, 12, 12, 14, 100] have a mean of 29.6 and a median of 12. Which is more representative, and what should be investigated?

1. **Move:** Compare the mean with the median: 29.6 is far above 12, which signals a right-skewed set.
   - **Why:** The mean is pulled toward the large value while the median counts positions. A large gap is evidence of skew or an outlier, not a reason to pick the friendlier number.
2. **Move:** Identify 100 as the extreme value and ask whether it is a data error or a genuine case.
   - **Why:** An outlier can be a typo, a different population or a real rare event. The source determines whether it should be corrected, kept or reported separately.
3. **Move:** Report the median as the typical value and the mean with a note about the outlier.
   - **Why:** The median answers “what is typical?” while the mean answers “what is the total per item?”. Naming both prevents the summary from hiding the spread.

**Answer:** The median, 12, is more representative; investigate the 100 and report the mean alongside the outlier.

## Misconceptions taught

### m1

- **Belief:** The mean is always the best average because it uses every value.
- **Why it fails:** Using every value also means an extreme value can pull the mean away from the typical case. A salary or house-price distribution with a few very large values can have a mean that almost nobody earns or pays. The median can describe the typical case better.
- **Correction:** Choose the summary that matches the question and report the shape. If the total matters, use the mean; if the typical case matters and the data is skewed, use the median; show the spread as well.
- **Contrast:** wrong: The average salary is 80,000, so most staff earn around that. · right: The median salary is 32,000; the mean is 80,000 because a few senior salaries pull it up.

### m2

- **Belief:** A larger sample is always more trustworthy, even if it comes from one group.
- **Why it fails:** Sample size reduces random noise but does not remove bias. A huge sample from a chess club is still a chess-club sample and cannot estimate the whole school's favourite sport. The selection mechanism, not only the count, determines what the data can represent.
- **Correction:** Describe the population and how the sample was selected. A smaller random sample with a known response rate can support a broader claim than a huge convenience sample.
- **Contrast:** wrong: We surveyed 5,000 chess-club members, so this is the school's favourite sport. · right: The sample is large but selected from one club, so it describes that club, not the whole school.

## Guided practice

### p1

- **Prompt:** Find the median of [3, 7, 9, 12].
- **Hint:** Sort first, then average the two middle values because the count is even.
- **Answer:** The middle pair is 7 and 9, so the median is 8.
- **Feedback:** correct: You handled the even count by averaging the two central values. · incorrect: With four values there is no single middle item. The median is (7 + 9) / 2 = 8, not 7 or 9.

### p2

- **Prompt:** A list has mean 20 and median 12. What does the difference suggest?
- **Hint:** Which summary is pulled by a few large values?
- **Answer:** The data is likely right-skewed or contains a high outlier, because the mean is above the median. Inspect the largest values before choosing a summary.
- **Feedback:** correct: You read the gap as a shape clue rather than treating the two numbers as interchangeable. · incorrect: A mean above the median usually means a long right tail or an outlier pulling the mean up. The median is more resistant to that pull.

### p3

- **Prompt:** A bar chart starts its vertical axis at 90 instead of 0, and two bars are 92 and 96. What impression does the chart create?
- **Hint:** Compare the visible heights with the actual difference.
- **Answer:** The 96 bar appears several times taller than the 92 bar even though the values differ by four. A truncated axis exaggerates a small difference and should be labelled clearly.
- **Feedback:** correct: You separated the visual ratio from the numerical difference. · incorrect: Starting at 90 cuts off the common baseline, so small differences look large. The chart is not necessarily lying, but it is making a stronger visual claim than the data supports.

## Assessment

### a1 — `short-answer`

- **Prompt:** What is the mean of 5, 9, 11 and 15?
- **Model answer:** 10
- **Marking criteria:** Adds the values to 40 and divides by 4. · Reports the mean, not the median or the range.
- **Accepted answers:** 10 · ten

### a2 — `short-answer`

- **Prompt:** What is the range of 3, 7, 9 and 12?
- **Model answer:** 9
- **Marking criteria:** Subtracts the smallest value from the largest: 12 − 3. · Reports a spread, not a middle value.
- **Accepted answers:** 9 · nine

### a3 — `code`

- **Prompt:** Complete summarise(values) for a new data set. It must return the count, mean, median and range. Return None for mean, median and range when the list is empty, and average the two middle values for an even count. Print the result for [3, 5, 8, 10, 40].
- **Model answer:** Handle the empty list first. For a non-empty list, count the values, sum them for the mean, sort a copy for the median, choose the middle item or average the two middle items, and subtract the smallest from the largest for the range. The result for [3, 5, 8, 10, 40] is count 5, mean 13.2, median 8 and range 37.
- **Marking criteria:** Handles the empty list without dividing by zero or subtracting from None. · Computes the median correctly for both odd and even counts. · Computes the range as the largest minus the smallest, not as the mean deviation. · Returns count 5, mean 13.2, median 8 and range 37 for the stated data set.
- **Code exercise:** 1 tests

### a4 — `short-answer`

- **Prompt:** A bar chart of average salaries starts its vertical axis at £20,000. Two bars are labelled £24,000 and £28,000. Explain what the chart exaggerates, calculate the true percentage difference between the salaries, and say how the chart could mislead a reader.
- **Model answer:** The bars are drawn 4,000 and 8,000 units tall above the baseline, so the second looks twice as tall as the first. The true difference is 28,000 − 24,000 = 4,000, which is 4,000 ÷ 24,000 × 100 = 16.7% of the lower salary, not 100%. A reader compares the bar lengths rather than the printed values, so a 16.7% difference looks like a doubling; starting the axis at zero would show the true proportion.
- **Marking criteria:** Reads the drawn heights as 4,000 and 8,000, or states that the second bar looks twice as tall. · Calculates the true difference as 4,000 and the percentage as 16.7% of 24,000. · Explains that the truncated axis makes a 16.7% difference look like a doubling because readers compare bar lengths.

### a5 — `constructed-response`

- **Prompt:** For the data set 3, 5, 8, 10, 40, identify the outlier. Choose the mean or the median as the better summary of a typical value and justify the choice using the effect of the outlier.
- **Model answer:** The value 40 is an outlier: it is far above the other four values. The mean is (3 + 5 + 8 + 10 + 40) ÷ 5 = 66 ÷ 5 = 13.2, which is larger than four of the five values because the outlier pulls it up. The median is the middle value, 8, which is not pulled by the extreme value. The median is therefore the better summary of a typical value here, although the outlier should be investigated rather than deleted; the mean is still useful when the total matters.
- **Marking criteria:** Identifies 40 as the outlier and explains that it is far above the rest. · Computes the mean 13.2 and the median 8. · Chooses the median as the better typical value because the mean is pulled up by the outlier. · Does not recommend silently deleting the outlier.

## Transfer

### t1

- **Prompt:** A school reports that the average score in a revision app is 78% and concludes the app is effective. The data comes from pupils who chose to use the app and completed at least ten sessions. Explain two reasons the conclusion is unsafe and one additional measurement that would strengthen it.
- **Why it transfers:** The lesson computes summaries on clean lists. The school claim adds self-selection and a causal conclusion, so the learner must question who is in the data and what comparison is missing rather than only recompute the mean.
- **Answer:** The sample is self-selected: pupils who choose to revise and persist may already be more motivated or stronger. Completing ten sessions also selects survivors, so pupils who struggled and stopped are absent. The 78% has no comparison group. Measure a comparable group that did not use the app, or a before-and-after assessment with the same pupils, and report who was excluded.
- **Marking:** Names self-selection or survivor bias in the sample. · Explains that an average without a comparison cannot establish effectiveness. · Proposes a comparison group or a before-and-after measure and names who is missing.

## Retrieval

- **x1 (next-day):** When is the median more representative than the mean? — answer: When the data is skewed or has an extreme value that pulls the mean away from the typical case.
- **x2 (week-later):** What does the range measure? — answer: The distance between the largest and smallest values, a simple measure of total spread.
- **x3 (month-later):** Why can a large sample still be biased? — answer: Its selection mechanism can over-represent one group, so size reduces random noise but not systematic bias.

## Summary

- Mean uses every value and is pulled by extremes; median is positional and resists outliers.
- Range and charts describe spread and shape, which a single average hides.
- An outlier should be investigated, not silently deleted; report its effect on the summary.
- Sample selection limits the claims a data set can support, and correlation alone does not establish causation.

## Accessibility alternatives

- **screen-reader:** Every expression, table and trace is also stated in words, so a reader who cannot see the layout still hears what each part represents.
- **motor:** Answers are typed into ordinary fields or selected with standard buttons; no dragging, drawing or timed pointer movement is required.
- **dyslexia:** Working is split into short labelled lines, and a new term is defined where it first appears rather than in a separate glossary.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- curriculum-citation: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

