# Exponential growth & decay (`growth-decay`)

- Subject: **maths**
- Genome stage: **3**
- Genome prereqs: `indices-intro`, `percentages`
- Curriculum: GCSE Mathematics, ratio, proportion and rates of change: exponential growth and decay
- Declared level: Key Stage 4, Higher
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 357
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Write repeated percentage change as a multiplier and use a power for n periods.**
   - Evidence of success: The learner writes a 4% annual increase as ×1.04 and computes £500 × 1.04³ = £562.43 after three years.
2. **Distinguish exponential decay from simple subtraction by using a repeated multiplier below one.**
   - Evidence of success: The learner computes 80 g after three half-lives as 80 × (1/2)³ = 10 g rather than 80 − 3 × 40.
3. **Interpret doubling time or half-life and use it to compare growth or decay rates.**
   - Evidence of success: The learner explains that a quantity with a 20-year half-life is not reduced by the same absolute amount each year.

## Declared prior knowledge and check

Concept ids: `indices-intro`, `percentages`

- **d1:** What is 1.04³ as a single multiplier?
  - Expected answer: 1.04 × 1.04 × 1.04 ≈ 1.124864, so three years of 4% growth is about a 12.49% total increase.
  - Targets: indices-intro
- **d2:** What multiplier represents a 12% decrease?
  - Expected answer: 0.88, because the new amount is 100% − 12% = 88% of the old amount.
  - Targets: percentages

## Introduction

**Hook:** A town of 1,200 people grows by 5% each year. After one year it has 1,260; after two, the 5% applies to the larger total, not the original 1,200. The increase itself grows. That is why a graph of the population bends upward rather than following a straight line, and why “5% for ten years” is not the same as “50% in total”.

**Why it matters:** Simple interest and compound growth are often conflated because both start with a percentage. The difference is the base: simple change always uses the original amount, while exponential change uses the current amount. A multiplier and a power express that recursion in one expression. This lesson uses compound interest, population and half-life so the same structure is seen in growth and decay.

## Explanation

### A percentage change is a multiplier

Increasing by 5% gives 105% of the old amount, so the multiplier is 1.05. Decreasing by 12% gives 88%, so the multiplier is 0.88. For several periods, multiply repeatedly: after n periods the amount is the starting amount times the multiplier to the power n. The power is not a shorthand for adding percentages; it counts how many times the current amount is multiplied.

The multiplier must match the period. A 5% annual rate applied monthly is not 5% each month. Either convert the rate to the period or convert the time to years. Mixing an annual multiplier with a monthly count is one of the most common errors in finance and science problems.

### Compound growth uses the new total each time

After one year, £500 at 4% becomes £520. The second year's interest is 4% of £520, not 4% of £500. The expression 500 × 1.04² gives 540.80, and 500 × 1.04³ gives 562.43. The extra compared with simple interest is the interest earned on earlier interest.

The same recursion describes population growth, a spreading infection in its early phase and a savings account. The model assumes the rate stays constant and the quantity is unrestricted. Real populations meet limits, and real interest rates change; the exponential expression is a model with assumptions, not a law. Naming those assumptions is part of using the formula responsibly, because a curve that fits the first few years can fail badly once a limiting factor appears.

### Decay is a multiplier below one

A 12% annual decrease is ×0.88 per year. After three years the amount is the start × 0.88³. Half-life is the special case where the multiplier is 1/2 for each fixed time interval: after h years, the remaining fraction is (1/2) raised to t/h. After three half-lives, one eighth remains, not one half minus three halves.

Doubling time is the growth counterpart. If a quantity doubles every d years, after t years the multiplier is 2 raised to t/d. The phrase “doubles every 10 years” contains the same structure as “halves every 10 years”; only the base differs. Recognising that structure lets one formula handle both, and comparing a result with a simple-interest estimate gives a quick check that compounding has not been forgotten.

## Representations

### r1 — `maths.expression`

Repeated proportional change is a starting amount times a multiplier raised to the number of periods.

```text
A = P(1 + r)ⁿ for growth; A = P(1 − r)ⁿ for decay
```

Caption: For P = 500, r = 0.04 and n = 3, the amount is 500 × 1.04³ = £562.43. The exponent counts periods, not the percentage.

### r2 — `maths.expression`

Half-life uses a multiplier of one half for each interval of h. The exponent is the number of intervals, t divided by h.

```text
A = A₀ × (1/2)^(t/h)
```

Caption: For a 20 g sample with a 5-year half-life, after 15 years the exponent is 3, so 20 × (1/2)³ = 2.5 g remains.

### r3 — `maths.expression`

Exponential growth curves upward because the increase is proportional to the current amount. Exponential decay approaches zero without reaching it in the model.

```text
y = 1200 × 1.05ˣ versus y = 1200 + 60x
```

Caption: After 10 years the exponential model gives about 1,955, while the linear model gives 1,800. The gap widens because the exponential increase itself grows.

## Worked examples

### w1: £500 is invested at 4% compound interest per year. Find the amount after three years, to the nearest penny.

1. **Move:** Write the annual multiplier as 1.04, because a 4% increase leaves 104% of the amount.
   - **Why:** The multiplier applies to the current balance. Adding 4% of the original each year would be simple interest, not compound interest.
2. **Move:** Raise the multiplier to the third power for three years: 1.04³.
   - **Why:** Each year multiplies the previous balance, so the same factor is applied three times.
3. **Move:** Multiply: 500 × 1.04³ = 562.432, which rounds to £562.43.
   - **Why:** The result is larger than 500 + 3 × 20 = 560 because interest is earned on earlier interest. The units are pounds.

**Answer:** £562.43 after three years.

### w2: A radioactive sample has a half-life of 5 years. How much of an 80 g sample remains after 15 years?

1. **Move:** Find the number of half-lives: 15 ÷ 5 = 3.
   - **Why:** The exponent counts intervals of one half-life, not years. Three intervals means the sample is halved three times.
2. **Move:** Apply the multiplier: 80 × (1/2)³.
   - **Why:** Each half-life multiplies the remaining mass by one half. The process is repeated, not subtracted.
3. **Move:** Compute 80 × 1/8 = 10, so 10 g remains.
   - **Why:** The result is one eighth of the original, not 80 − 3 × 40. The units are grams.

**Answer:** 10 g remains after 15 years.

## Misconceptions taught

### m1

- **Belief:** A 5% increase for 10 years is a 50% increase in total.
- **Why it fails:** Each year's 5% is taken from a larger balance, so the increases themselves grow. The correct multiplier is 1.05¹⁰ ≈ 1.6289, a 62.89% increase, not 50%. Adding percentages ignores the compounding base.
- **Correction:** Convert the rate to a multiplier and raise it to the number of periods. Compare with the simple-interest result to see the extra from compounding.
- **Contrast:** wrong: 5% × 10 = 50% total · right: 1.05¹⁰ − 1 ≈ 62.89% total

### m2

- **Belief:** After three half-lives, none of the sample remains.
- **Why it fails:** Each half-life removes half of what is left, not a fixed amount. After one half-life 1/2 remains, after two 1/4, after three 1/8. The model approaches zero but never reaches it in a finite number of half-lives.
- **Correction:** Multiply by 1/2 once per half-life. The remaining fraction after n half-lives is (1/2)ⁿ, which is small but positive.
- **Contrast:** wrong: Three half-lives remove everything. · right: Three half-lives leave one eighth of the original mass.

## Guided practice

### p1

- **Prompt:** Write a 12% annual decrease as a multiplier.
- **Hint:** The new amount is 100% − 12% of the old amount.
- **Answer:** 0.88, because 88% of the old amount remains.
- **Feedback:** correct: You subtracted the percentage from 100% before converting to a decimal. · incorrect: A 12% decrease leaves 88%, so the multiplier is 0.88, not 0.12 or 1.12.

### p2

- **Prompt:** A population of 1,200 grows by 5% per year. What is the multiplier after 10 years?
- **Hint:** Use 1.05 raised to 10, not 1.05 × 10.
- **Answer:** 1.05¹⁰ ≈ 1.6289. The multiplier is about 1.6289; multiplying by 1,200 gives the population.
- **Feedback:** correct: You raised the multiplier to the number of years. · incorrect: The exponent counts years: 1.05¹⁰, not 1.05 × 10. The result is about 1.6289 times the starting population.

### p3

- **Prompt:** A 40 g sample loses half its mass every 8 years. How much remains after 24 years?
- **Hint:** 24 years is three half-lives.
- **Answer:** 40 × (1/2)³ = 5 g.
- **Feedback:** correct: You counted three half-lives and applied the halving multiplier three times. · incorrect: 24 ÷ 8 = 3 half-lives. The remaining mass is 40 × 1/8 = 5 g, not 40 − 3 × 20.

## Assessment

### a1 — `short-answer`

- **Prompt:** £750 grows at 3.5% compound interest for four years. What is the amount to the nearest penny?
- **Model answer:** 860.64
- **Marking criteria:** Uses the multiplier 1.035 raised to 4. · Rounds £860.642... to £860.64.
- **Accepted answers:** 860.64 · £860.64 · 860.64 pounds

### a2 — `short-answer`

- **Prompt:** A 64 g sample has a half-life of 7 years. How many grams remain after 21 years?
- **Model answer:** 8
- **Marking criteria:** Counts three half-lives in 21 years. · Multiplies 64 by (1/2)³ to get 8 g.
- **Accepted answers:** 8 · 8 g · 8 grams · eight

### a3 — `constructed-response`

- **Prompt:** Explain the difference between simple interest and compound interest on £750 at 3.5% for four years. Include both amounts and say why the gap grows with time.
- **Model answer:** Simple interest pays 3.5% of the original £750 each year, so the total interest is 750 × 0.035 × 4 = £105 and the amount is £855. Compound interest applies 3.5% to the current balance, giving 750 × 1.035⁴ = £860.64. The gap is £5.64 after four years and grows because each year's interest is added to the base for the next year, so later interest is earned on earlier interest.
- **Marking criteria:** Computes simple interest as four fixed payments of £26.25. · Computes compound interest with the multiplier 1.035⁴. · Explains that the gap grows because interest is earned on earlier interest.

### a4 — `constructed-response`

- **Prompt:** A 120 g sample halves every 20 years. A learner says that after 60 years none remains because 3 × 40 = 120. Explain the error and give the correct remaining mass.
- **Model answer:** The sample loses half of what remains in each 20-year interval, not a fixed 40 g. After one half-life 60 g remains, after two 30 g, and after three 15 g. The calculation is 120 × (1/2)³ = 15 g. The sample approaches zero but does not reach it in three half-lives, so subtracting three fixed 40 g amounts is the wrong model.
- **Marking criteria:** Identifies that each half-life removes half of the current mass, not a fixed 40 g. · Counts three half-lives in 60 years and applies (1/2)³. · Computes 15 g and explains why the mass does not reach zero.

## Transfer

### t1

- **Prompt:** A patient takes 200 mg of a medicine that leaves the body at 15% per hour. A second dose is safe only when less than 40 mg remains. Estimate when the next dose can be taken, and explain why a linear subtraction model would give a different and unsafe answer.
- **Why it transfers:** The lesson uses annual and half-life examples. The medicine adds a safety threshold and an hourly rate, so the learner must solve an inequality with a repeated multiplier and compare it with the wrong linear model.
- **Answer:** The remaining amount is 200 × 0.85ᵗ. Solve 200 × 0.85ᵗ < 40, so 0.85ᵗ < 0.2. Taking logs gives t > log(0.2)/log(0.85) ≈ 10.2 hours. A linear model subtracting 30 mg per hour would predict about 5.3 hours, but the body removes a percentage of what remains, so the true decay slows and the safe time is later.
- **Marking:** Writes the repeated-decay expression with multiplier 0.85. · Solves the inequality using logarithms or systematic trial. · Explains that linear subtraction removes too much early and predicts an unsafe early dose.

## Retrieval

- **x1 (next-day):** What multiplier represents a 9% increase? — answer: 1.09, because the new amount is 109% of the old amount.
- **x2 (week-later):** After four half-lives, what fraction remains? — answer: One sixteenth, because (1/2)⁴ = 1/16.
- **x3 (month-later):** Why does an exponential growth curve bend upward? — answer: The increase is proportional to the current amount, so as the amount grows the increase also grows.

## Summary

- A percentage change is a multiplier: 1 + r for growth and 1 − r for decay.
- Repeated change raises the multiplier to the number of periods; it does not multiply the percentage by the periods.
- Half-life and doubling time count intervals, so the exponent is time divided by the interval.
- Exponential models assume a constant rate and no limiting factor; state that assumption when applying them.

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

