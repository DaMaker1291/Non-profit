# Error bounds & limits of accuracy (`bounds`)

- Subject: **maths**
- Genome stage: **3**
- Genome prereqs: `rounding`
- Curriculum: GCSE Mathematics, number: upper and lower bounds and error intervals
- Declared level: Key Stage 4, Higher
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 359
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Write the error interval for a value rounded to a given accuracy and identify its upper and lower bounds.**
   - Evidence of success: For 12 rounded to the nearest whole number, the learner writes 11.5 ≤ x < 12.5 and names both bounds.
2. **Calculate the bounds of a sum, difference, product or quotient using the correct combination of bounds.**
   - Evidence of success: For a rectangle measured to the nearest centimetre, the learner uses lower × lower for the minimum area and upper × upper for the maximum.
3. **Explain why a calculated value should be reported with its error interval rather than as a single exact number.**
   - Evidence of success: The learner states that a measurement rounded to 1 decimal place represents a range and that calculations inherit that uncertainty.

## Declared prior knowledge and check

Concept ids: `rounding`

- **d1:** What is 7.46 rounded to one decimal place?
  - Expected answer: 7.5, because the hundredths digit 6 rounds the tenths digit up.
  - Targets: rounding
- **d2:** What does “to the nearest whole number” mean?
  - Expected answer: The true value lies within half a unit of the reported whole number, so the interval has width one.
  - Targets: rounding

## Introduction

**Hook:** A table is measured as 120 cm to the nearest centimetre. Its true length is not exactly 120; it could be 119.6 or 120.3. If the width is also rounded, the area calculated from the two rounded values has a range. Reporting “area = 7,200 cm²” as if it were exact hides that range, and in engineering the range can decide whether a part fits.

**Why it matters:** Bounds are the arithmetic of uncertainty. Every rounded measurement stands for an interval, and calculations combine those intervals. The combination rules are not arbitrary: a maximum product uses both upper bounds because both factors can be at their largest, while a minimum difference uses the lower bound of the first and the upper bound of the second. This lesson derives the rules from the interval rather than listing them as formulas to memorise.

## Explanation

### A rounded value represents an interval

Rounding to the nearest whole number means the true value is within 0.5 of the reported value. A report of 12 therefore represents 11.5 ≤ x < 12.5. The lower bound is included and the upper bound is not, because a value exactly 12.5 would round up to 13. The half-unit width comes from the rounding precision, not from the number of digits in the report.

For one decimal place, the half-unit is 0.05: 3.6 represents 3.55 ≤ x < 3.65. For two decimal places, it is 0.005. The pattern is half of the place value of the last reported digit. Writing the interval first makes the later calculation a question about ranges, not a hunt for a formula.

### Combine bounds according to the operation

For a sum, the maximum uses both upper bounds and the minimum uses both lower bounds. For a difference, the maximum uses the upper bound of the first minus the lower bound of the second; the minimum reverses that. Subtraction is where learners often add the wrong pair, because the operation's direction matters.

For a product, the maximum uses upper × upper and the minimum uses lower × lower when both quantities are positive. For a quotient, the maximum uses the upper bound of the numerator divided by the lower bound of the denominator, and the minimum uses the lower numerator over the upper denominator. These rules follow from choosing the values that make the result as large or small as possible within the intervals.

### Report the interval, not a false precision

A calculated value cannot be more precise than the measurements that produced it. If the sides are known only to the nearest centimetre, an area reported to five decimal places suggests an accuracy the data does not support. The honest report is the central estimate with its bounds, or a suitably rounded value with the interval stated separately.

Bounds also reveal when a claim is unsafe. If a component's minimum length is below a required threshold, the measurement does not prove it fits, even if the central estimate is above the threshold. The decision should use the bound that matters, not the rounded number that looks convenient. That is the practical reason tolerance is part of the drawing, not an afterthought.

## Representations

### r1 — `maths.expression`

The error interval is centred on the reported value and extends half a unit of the last place in each direction.

```text
12 rounded to nearest whole: 11.5 ≤ x < 12.5
```

Caption: The lower bound is 11.5 and the upper bound is 12.5. The upper bound is excluded because 12.5 would round to 13.

### r2 — `maths.expression`

For a difference, the maximum reverses the combination: the larger first value minus the smaller second value.

```text
max(a − b) = a_upper − b_lower; min(a − b) = a_lower − b_upper
```

Caption: If a is between 7 and 8 and b is between 2 and 3, the difference ranges from 4 to 6, not from 5 to 5.

### r3 — `maths.expression`

For a product of positive quantities, the maximum uses both upper bounds and the minimum uses both lower bounds.

```text
max(ab) = a_upper × b_upper; min(ab) = a_lower × b_lower
```

Caption: A 5 cm by 4 cm rectangle measured to the nearest centimetre has area between 4.5 × 3.5 = 15.75 and 5.5 × 4.5 = 24.75 cm².

## Worked examples

### w1: A length is 12 cm to the nearest centimetre. Write its error interval and state the lower and upper bounds.

1. **Move:** The rounding precision is one whole centimetre, so half a unit is 0.5 cm.
   - **Why:** The nearest whole number changes at the half-unit point. That half-unit is the maximum distance between the true value and the report.
2. **Move:** Subtract and add 0.5: the lower bound is 11.5 and the upper bound is 12.5.
   - **Why:** The interval is centred on 12. A value below 11.5 would round to 11; a value of 12.5 or more would round to 13.
3. **Move:** Write 11.5 ≤ x < 12.5, with the upper bound excluded.
   - **Why:** The strict inequality matters at the boundary because 12.5 rounds up. The interval has width 1 cm.

**Answer:** 11.5 ≤ x < 12.5; lower bound 11.5 cm, upper bound 12.5 cm.

### w2: A square has side 5.0 cm to one decimal place. Find the lower and upper bounds of its perimeter.

1. **Move:** The half-unit for one decimal place is 0.05, so the side is between 4.95 and 5.05 cm.
   - **Why:** The last reported digit is the tenths place; half of 0.1 is 0.05. The true side lies in that interval.
2. **Move:** The minimum perimeter uses the lower side four times: 4 × 4.95 = 19.8 cm.
   - **Why:** All four sides are the same measured length, so the smallest possible perimeter uses the smallest possible side.
3. **Move:** The maximum uses 4 × 5.05 = 20.2 cm, so the perimeter is between 19.8 and 20.2 cm.
   - **Why:** The upper bound is the largest possible perimeter. Reporting 20 cm alone would hide the range.

**Answer:** The perimeter is between 19.8 cm and 20.2 cm.

## Misconceptions taught

### m1

- **Belief:** The upper bound of 12 rounded to the nearest whole number is 12.4.
- **Why it fails:** The rounding boundary is halfway to the next whole number, which is 12.5. A value of 12.4 still rounds to 12; a value of 12.5 rounds to 13. Using 12.4 excludes valid measurements between 12.4 and 12.5.
- **Correction:** Take half of the place value of the last reported digit and add it to the reported value. For whole numbers the half-unit is 0.5.
- **Contrast:** wrong: 11.6 ≤ x ≤ 12.4 · right: 11.5 ≤ x < 12.5

### m2

- **Belief:** To find the maximum of a difference, subtract the upper bound from the upper bound.
- **Why it fails:** Upper minus upper can be smaller than other combinations. To make a difference as large as possible, the first quantity must be as large as possible and the second as small as possible. The combination is upper minus lower, not upper minus upper.
- **Correction:** Think about the direction of the operation: addition pushes both bounds the same way; subtraction reverses the second. For a difference, use upper − lower for the maximum.
- **Contrast:** wrong: max(a − b) = a_upper − b_upper · right: max(a − b) = a_upper − b_lower

## Guided practice

### p1

- **Prompt:** Write the error interval for 3.6 rounded to one decimal place.
- **Hint:** Half of 0.1 is 0.05.
- **Answer:** 3.55 ≤ x < 3.65.
- **Feedback:** correct: You used half the place value of the last digit. · incorrect: The last digit is tenths, so the half-unit is 0.05. The interval is 3.55 to 3.65, with the upper bound excluded.

### p2

- **Prompt:** A length is 8 cm to the nearest centimetre. What are its lower and upper bounds?
- **Hint:** Subtract and add half a centimetre.
- **Answer:** 7.5 cm and 8.5 cm.
- **Feedback:** correct: You centred the interval on the reported value. · incorrect: The half-unit is 0.5 cm, so the bounds are 7.5 and 8.5, not 7 and 9.

### p3

- **Prompt:** A rectangle is 5 cm by 4 cm, each measured to the nearest centimetre. Find the minimum possible area.
- **Hint:** The minimum area uses both lower bounds.
- **Answer:** 4.5 × 3.5 = 15.75 cm².
- **Feedback:** correct: You multiplied the two lower bounds for the minimum. · incorrect: The lower bounds are 4.5 and 3.5, so the minimum area is 15.75 cm², not 20 cm².

## Assessment

### a1 — `short-answer`

- **Prompt:** What is the upper bound of 7.4 rounded to one decimal place?
- **Model answer:** 7.45
- **Marking criteria:** Adds half of 0.1, which is 0.05, to the reported value. · Recognises that 7.45 is excluded from the interval.
- **Accepted answers:** 7.45 · 7.45 cm · 7.45 centimetres

### a2 — `short-answer`

- **Prompt:** Two lengths are 8.6 cm and 3.2 cm, each measured to one decimal place. What is the maximum possible difference between them, in centimetres?
- **Model answer:** 5.50
- **Marking criteria:** Uses the upper bound 8.65 and the lower bound 3.15. · Subtracts to get 5.50 cm, not 8.6 − 3.2 = 5.4 cm.
- **Accepted answers:** 5.5 · 5.50 · 5.5 cm · 5.50 cm

### a3 — `constructed-response`

- **Prompt:** Explain why the maximum of a difference uses the upper bound of the first quantity and the lower bound of the second, while the maximum of a sum uses both upper bounds.
- **Model answer:** A sum is largest when both contributions are as large as possible, so both upper bounds are used. A difference is largest when the quantity being subtracted is as small as possible, because subtracting a smaller amount leaves more. Therefore the maximum difference is the upper bound of the first minus the lower bound of the second. For example, 8 minus 3 is larger than 8 minus 5.
- **Marking criteria:** Explains that both terms of a sum push the result in the same direction. · Explains that subtracting a smaller amount makes a difference larger. · Gives a numerical comparison that supports the rule.

### a4 — `short-answer`

- **Prompt:** A rectangle is 6 cm by 3 cm, each measured to the nearest centimetre. What is the upper bound of its area in cm²?
- **Model answer:** 22.75
- **Marking criteria:** Uses the upper bounds 6.5 cm and 3.5 cm. · Multiplies 6.5 × 3.5 = 22.75 cm² rather than 6 × 3 = 18 cm².
- **Accepted answers:** 22.75 · 22.75 cm² · 22.75 square centimetres

### a5 — `constructed-response`

- **Prompt:** Two lengths are reported as 8.6 cm and 3.2 cm, each to one decimal place. Their sum is reported as 11.8 cm. Write the error interval for the sum and explain why the single value 11.8 cm is an incomplete answer.
- **Model answer:** The lower bounds are 8.55 and 3.15, so the lower bound of the sum is 11.70 cm. The upper bounds are 8.65 and 3.25, so the upper bound is 11.90 cm. The sum therefore lies in 11.70 ≤ s < 11.90 cm. The value 11.8 cm is consistent with that interval, but it hides the uncertainty: the true sum could be 11.71 or 11.89. Reporting the error interval states what is actually known from the measurements.
- **Marking criteria:** Adds the lower bounds to get 11.70 cm. · Adds the upper bounds to get 11.90 cm and uses a strict upper inequality. · Writes the interval 11.70 ≤ s < 11.90 cm. · Explains that the single value hides the measurement uncertainty.

## Transfer

### t1

- **Prompt:** A metal rod must be at least 50.0 cm long. A supplier reports lengths as 50 cm to the nearest centimetre. Can the supplier guarantee that every rod meets the requirement? Explain using bounds and state what additional information would settle it.
- **Why it transfers:** The lesson computes bounds from a rounded value. The supplier adds a threshold and a guarantee, so the learner must compare the lower bound with the requirement rather than the rounded report.
- **Answer:** No. A report of 50 cm to the nearest centimetre represents 49.5 ≤ x < 50.5, so a rod could be 49.6 cm and fail the 50.0 cm requirement. The lower bound is below the threshold, so the rounded report cannot guarantee compliance. A measurement with a smaller error interval, or a guaranteed minimum length, would be needed.
- **Marking:** Writes the error interval 49.5 ≤ x < 50.5. · Compares the lower bound with the 50.0 cm requirement. · States that a tighter measurement or a guaranteed minimum would settle it.

## Retrieval

- **x1 (next-day):** What is the error interval for 7 rounded to the nearest whole number? — answer: 6.5 ≤ x < 7.5.
- **x2 (week-later):** Which bounds give the maximum of a product of two positive quantities? — answer: The product of both upper bounds.
- **x3 (month-later):** Why is an upper bound often excluded from an error interval? — answer: A value exactly at the upper bound would round to the next value up, so it belongs to the next interval.

## Summary

- A rounded value represents an interval of half a unit of the last reported place on each side.
- For a sum, use both upper bounds for the maximum and both lower bounds for the minimum.
- For a difference, use upper minus lower for the maximum and lower minus upper for the minimum.
- Report calculated values with their error interval rather than implying false precision.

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

