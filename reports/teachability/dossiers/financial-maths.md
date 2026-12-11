# Financial mathematics (`financial-maths`)

- Subject: **maths**
- Genome stage: **3**
- Genome prereqs: `percentages`, `growth-decay`
- Curriculum: GCSE Mathematics, finance: simple and compound interest, depreciation and loans
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 361
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Distinguish simple from compound interest and compute both over several periods.**
   - Evidence of success: For £500 at 4% for three years, the learner computes £560 simple and £562.43 compound, explaining the difference.
2. **Use a multiplier for depreciation and compare the result with a linear subtraction.**
   - Evidence of success: For a £12,000 car losing 15% per year, the learner computes 12000 × 0.85³ ≈ £7,369.50 after three years.
3. **Compare two financial offers by computing their total cost rather than comparing headline rates.**
   - Evidence of success: The learner compares a lower rate with a fee against a higher rate without a fee and states the assumption about the repayment period.

## Declared prior knowledge and check

Concept ids: `percentages`, `growth-decay`

- **d1:** What is 15% of £80?
  - Expected answer: £12, because 0.15 × 80 = 12.
  - Targets: percentages
- **d2:** What multiplier represents a 15% decrease?
  - Expected answer: 0.85, because 85% of the amount remains.
  - Targets: growth-decay

## Introduction

**Hook:** Two savings accounts both advertise 4%. One pays simple interest, the other compound. After one year they are identical. After ten years the compound account is ahead, and the gap keeps growing because it pays interest on interest. The headline rate is the same; the structure of the calculation is not.

**Why it matters:** Financial mathematics is percentage change with a time dimension. The key decisions are whether the rate applies to the original amount or the current balance, whether the rate is annual or monthly, and whether fees are paid once or repeatedly. This lesson computes both interest types, applies the same multiplier logic to depreciation, and compares offers by total cost. The arithmetic is simple; the assumptions are where the money is.

## Explanation

### Simple interest uses the original amount every time

Simple interest pays a fixed percentage of the principal each period. For £500 at 4% for three years, each year pays £20, so the total interest is £60 and the balance is £560. The calculation is linear: principal × rate × number of years. The interest does not earn interest because it is not added to the base for the next calculation.

Simple interest is useful for short-term loans and as a comparison, but most savings and loans compound. The difference is small at first and grows with time. A three-year comparison may look almost identical; a thirty-year comparison does not. The reason is that the interest itself becomes part of the base, so the growth is proportional to the growing balance rather than to a fixed principal.

### Compound interest applies the rate to the current balance

Compound interest adds the interest to the balance before the next period, so the next percentage is taken from a larger amount. The multiplier is 1 + r, and after n periods the balance is P(1 + r)ⁿ. For £500 at 4% for three years, 500 × 1.04³ = £562.43. The extra £2.43 over simple interest is interest on the first two years' interest.

The compounding period must match the rate. A nominal annual rate compounded monthly uses r/12 for each month and 12n periods. That is not the same as applying the annual rate once. The difference is the effective annual rate, which is the number a saver should compare across accounts.

### Depreciation and loans are the same structure

Depreciation is repeated percentage decrease, so the multiplier is below one. A car losing 15% per year retains 85%, and after three years its value is 12000 × 0.85³ ≈ £7,369.50. Subtracting 15% of the original each year would overstate the value, because the later losses are taken from a smaller base.

A loan repayment splits each payment between interest and principal. Early payments are mostly interest because the balance is large; later payments reduce the principal faster. Comparing offers by monthly payment alone can hide a longer term or a large final payment. The honest comparison is total amount repaid, including fees, over the same period. That total is the number that leaves the borrower's account, so it is the fairest single figure for a like-for-like choice.

## Representations

### r1 — `maths.expression`

Simple interest is linear in time because the same principal is used each period.

```text
I = P × r × t; A = P + I
```

Caption: For P = 500, r = 0.04 and t = 3, the interest is £60 and the amount is £560.

### r2 — `maths.expression`

Compound interest multiplies the current balance by the same factor each period. The exponent counts periods.

```text
A = P(1 + r)ⁿ
```

Caption: For the same £500 at 4% for three years, 500 × 1.04³ = £562.43. The extra comes from interest on earlier interest.

### r3 — `maths.graph`

Depreciation uses a multiplier below one. The value falls quickly at first and then more slowly in absolute terms, but never reaches zero in the model.

```text
V = 12000 × 0.85ᵗ; after 3 years V ≈ 7369.50
```

Caption: The car loses 15% of its current value each year, not 15% of the original £12,000. The difference grows with time.

Figure kind: scatter; caption: The value after each year: 12,000 × 0.85ᵗ. The first year takes off £1,800, the second only £1,530, because each 15% is taken from a smaller balance. The points fall steeply and then flatten, and none of them reaches zero.

## Worked examples

### w1: Find the simple interest on £500 at 4% per year for three years.

1. **Move:** Convert the rate to a decimal: 4% = 0.04.
   - **Why:** A percentage is a fraction of 100. Using 4 instead of 0.04 would multiply the interest by 100.
2. **Move:** Multiply principal × rate × time: 500 × 0.04 × 3 = 60.
   - **Why:** Simple interest takes the same percentage of the original principal each year, so the annual interest is constant.
3. **Move:** Add the interest to the principal: 500 + 60 = 560.
   - **Why:** The question asks for the amount, not only the interest. The balance is £560 after three years.

**Answer:** £60 interest, so the amount is £560.

### w2: Find the compound amount on £500 at 4% per year for three years.

1. **Move:** Write the annual multiplier: 1 + 0.04 = 1.04.
   - **Why:** Each year's balance is 104% of the previous balance. The multiplier applies to the current amount, not the original.
2. **Move:** Raise the multiplier to the third power: 1.04³ ≈ 1.124864.
   - **Why:** Three years means three multiplications. The exponent counts periods, not the interest rate.
3. **Move:** Multiply by the principal: 500 × 1.124864 = 562.432, which is £562.43.
   - **Why:** The result is £2.43 more than simple interest because the interest earns interest in later years.

**Answer:** £562.43 after three years.

## Misconceptions taught

### m1

- **Belief:** Compound interest is just simple interest plus 4% of the interest.
- **Why it fails:** That description misses the recursion: each year's interest is added to the balance, and the next year's percentage applies to the new balance. The extra is not a fixed 4% of the first year's interest; it grows because the base grows.
- **Correction:** Use the multiplier 1.04 for each year and raise it to the number of years. Compare the result with simple interest to see the compounding effect.
- **Contrast:** wrong: Add 4% of £20 each year to the simple interest. · right: Multiply the whole balance by 1.04 each year.

### m2

- **Belief:** A 15% annual depreciation means subtracting 15% of the original price every year.
- **Why it fails:** Depreciation applies to the current value, which is smaller each year. Subtracting 15% of the original £12,000 every year removes £1,800 each time and reaches zero after fewer than seven years, while the percentage model never reaches zero in finite time.
- **Correction:** Use the multiplier 0.85 each year. The absolute loss shrinks as the value shrinks, which is why the curve flattens.
- **Contrast:** wrong: £12,000 − 3 × £1,800 = £6,600 · right: £12,000 × 0.85³ ≈ £7,369.50

## Guided practice

### p1

- **Prompt:** Find the simple interest on £800 at 3% for four years.
- **Hint:** Use P × r × t with the rate as a decimal.
- **Answer:** 800 × 0.03 × 4 = £96.
- **Feedback:** correct: You kept the principal fixed and multiplied by the number of years. · incorrect: The annual interest is 0.03 × 800 = £24; over four years that is £96, not £24.

### p2

- **Prompt:** Find the compound amount on £800 at 3% for four years.
- **Hint:** Raise the compound multiplier 1.03 to the fourth power and multiply by 800.
- **Answer:** 800 × 1.03⁴ ≈ £900.41.
- **Feedback:** correct: You raised the multiplier to the number of years. · incorrect: The multiplier is 1.03 and the exponent is 4, giving about £900.41. Adding four separate 3% amounts to the original would be simple interest.

### p3

- **Prompt:** A £12,000 car loses 15% of its value each year. What is it worth after three years?
- **Hint:** Use 12000 × 0.85³, not 12000 − 3 × 1800.
- **Answer:** 12000 × 0.614125 ≈ £7,369.50.
- **Feedback:** correct: You applied the percentage to the current value each year. · incorrect: The multiplier is 0.85 for each year. Three years gives about £7,369.50, which is higher than subtracting three fixed £1,800 losses.

## Assessment

### a1 — `short-answer`

- **Prompt:** What is the amount after simple interest on £1,200 at 5% for three years?
- **Model answer:** 1380
- **Marking criteria:** Computes the annual interest as £60. · Adds three years of interest, £180, to the principal.
- **Accepted answers:** 1380 · £1380 · 1380 pounds · 1,380

### a2 — `short-answer`

- **Prompt:** What is the amount after compound interest on £1,200 at 5% for three years, to the nearest penny?
- **Model answer:** 1389.15
- **Marking criteria:** Uses the multiplier 1.05 raised to 3. · Rounds £1,389.15 to two decimal places.
- **Accepted answers:** 1389.15 · £1389.15 · 1389.15 pounds · 1,389.15

### a3 — `constructed-response`

- **Prompt:** Explain why compound interest eventually grows faster than simple interest, using the £1,200 at 5% example. State what happens to the gap over time.
- **Model answer:** Simple interest pays 5% of the original £1,200 each year, so it adds £60 every year and the amount is £1,380 after three years. Compound interest adds the interest to the balance, so the next 5% is taken from a larger amount: 1200 × 1.05³ = £1,389.15. The gap is £9.15 after three years and grows each year because the interest itself begins to earn interest.
- **Marking criteria:** Explains that simple interest uses the original principal. · Explains that compound interest uses the current balance. · Uses the numerical example and states that the gap grows over time.

### a4 — `short-answer`

- **Prompt:** A £12,000 car loses 15% of its value each year. What is its value after two years, to the nearest pound?
- **Model answer:** 8670
- **Marking criteria:** Uses the multiplier 0.85 for each year. · Computes 12000 × 0.85² = 8670, not 12000 − 2 × 1800 = 8400.
- **Accepted answers:** 8670 · £8670 · 8670 pounds · 8,670

### a5 — `constructed-response`

- **Prompt:** A £5,000 loan is offered at 4% simple interest for 3 years, or at 3.5% compound interest for 3 years with an £80 arrangement fee. Compute both total repayments and state which offer is cheaper. Show the fee in the total.
- **Model answer:** Simple: interest = 5000 × 0.04 × 3 = £600, so the total is £5,600. Compound: 5000 × 1.035³ = £5,543.59, and adding the £80 fee gives £5,623.59. The simple-interest offer is cheaper by £23.59. The comparison must use the total repayment including the fee, not the headline rates alone.
- **Marking criteria:** Computes the simple-interest total as £5,600. · Computes compound interest as £5,543.59 and adds the £80 fee to get £5,623.59. · Compares the totals and identifies the simple offer as cheaper by £23.59. · Shows that the fee is included rather than comparing only the interest rates.

## Transfer

### t1

- **Prompt:** A £9,000 loan is offered at 6% annual simple interest over 4 years, or 5.5% compound over 4 years with a £150 arrangement fee. Compare the total repayments and explain which is cheaper, stating one assumption.
- **Why it transfers:** The lesson computes interest in isolation. The loan adds a fee and two different structures, so the learner must compute total cost rather than compare headline rates and must state an assumption about repayment timing.
- **Answer:** Simple: interest = 9000 × 0.06 × 4 = £2,160, total £11,160. Compound: 9000 × 1.055⁴ = £11,149.42, plus the £150 fee gives £11,299.42. The simple-interest loan is cheaper by about £139.42. The comparison assumes no repayments are made until the end and the fee is paid upfront.
- **Marking:** Computes simple interest on the original principal. · Computes compound interest with 1.055⁴ and adds the fee. · Compares totals and states the repayment assumption.

## Retrieval

- **x1 (next-day):** What is the difference between simple and compound interest? — answer: Simple interest is calculated on the original principal; compound interest is calculated on the current balance including earlier interest.
- **x2 (week-later):** What multiplier represents 15% depreciation? — answer: 0.85, because 85% of the current value remains.
- **x3 (month-later):** Why should loan offers be compared by total repayment? — answer: A lower monthly payment can hide a longer term or a large final payment; total repayment including fees shows the actual cost.

## Summary

- Simple interest uses the original principal each period; compound interest uses the current balance.
- Use A = P(1 + r)ⁿ for compound growth and P(1 + r × t) for simple interest.
- Depreciation is repeated percentage decrease with a multiplier below one.
- Compare financial offers by total cost, including fees and the repayment period.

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

