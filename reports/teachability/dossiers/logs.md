# Logarithms (`logs`)

- Subject: **maths**
- Genome stage: **5**
- Genome prereqs: `growth-decay`, `indices-intro`
- Curriculum: A-level Mathematics, algebra and functions: logarithms and solving exponential equations
- Declared level: Key Stage 5
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 357
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Interpret a logarithm as the exponent needed to produce a number and evaluate simple logarithms exactly.**
   - Evidence of success: The learner evaluates log₂ 32 = 5 and log₃(1/9) = −2, explaining each as an exponent rather than a division.
2. **Use logarithms to solve an exponential equation where the unknown is in the exponent.**
   - Evidence of success: For 3ˣ = 20, the learner takes logs of both sides and obtains x = log 20 / log 3 ≈ 2.727.
3. **Apply the laws of logarithms to combine or split terms, and state the domain restriction.**
   - Evidence of success: The learner writes log a + log b = log(ab) and explains that logarithms are defined only for positive arguments.

## Declared prior knowledge and check

Concept ids: `indices-intro`, `growth-decay`

- **d1:** What does 2⁵ equal, and what exponent gives 32?
  - Expected answer: 2⁵ = 32, so the exponent that turns 2 into 32 is 5.
  - Targets: indices-intro
- **d2:** Why can an exponential equation not be solved by subtracting the base?
  - Expected answer: The unknown is in the exponent, so the base is raised to an unknown power; inverse operations must undo exponentiation, not addition.
  - Targets: growth-decay

## Introduction

**Hook:** A population doubles every 10 years. How long until it is 20 times its starting size? The equation is 2 to the power t/10 equals 20, and the unknown is in the exponent. Trial and improvement can narrow it, but a logarithm answers it directly: the log tells you what exponent produces a given number. It is the inverse question to “raise this base to a power”.

**Why it matters:** Logarithms are often introduced as button presses with no meaning. The meaning is an exponent. Once that is clear, the laws follow from the laws of indices: multiplying powers adds exponents, so adding logs multiplies arguments. This lesson starts with exact powers, moves to the change of base needed for an arbitrary base, and keeps the domain restriction visible because a logarithm of zero or a negative number has no real value.

## Explanation

### A logarithm is an exponent

log₂ 32 asks “what power of 2 gives 32?”. Since 2⁵ = 32, the answer is 5. The base is written small; the argument is the result. log₁₀ 1000 = 3 because 10³ = 1000. A logarithm is not a different kind of number; it is the exponent in a known base.

The definition immediately gives two identities: logₐ 1 = 0 because a⁰ = 1, and logₐ a = 1 because a¹ = a. It also restricts the argument to positive values, because a positive base raised to any real power is positive. Trying to take the log of zero or a negative number is not a hard calculation; it is outside the real domain.

### The laws come from adding exponents

When you multiply powers of the same base, you add the exponents: a to the power m times a to the power n equals a to the power m + n. Taking logs reverses that, so log(ab) = log a + log b. Division subtracts exponents, so log(a/b) = log a − log b. A power moves the exponent to the front: log(aⁿ) = n log a. These are not three unrelated rules; they are the index laws read backwards.

The laws require the same base and positive arguments. log 4 + log 9 = log 36, but log 4 + log₃ 9 is not a single logarithm without changing a base. Combining terms with different bases is a common error because the notation looks similar.

### Taking logs turns an exponent into a factor

To solve 3ˣ = 20, take logarithms of both sides: log(3ˣ) = log 20, so x log 3 = log 20. The unknown is no longer an exponent; it is multiplied by a known number, so divide. The result x = log 20 / log 3 ≈ 2.727 is the same whichever base you use, as long as both sides use the same one.

The change-of-base formula logₐ b = log b / log a is that same division. It lets a calculator with only base-10 or natural logs evaluate any base. The answer should be checked by substitution: 3 to the power 2.727 is about 20, and the exponent lies between 2 (9) and 3 (27), as it must. A logarithm therefore answers a question about time or growth as naturally as it answers a question about exponents.

## Representations

### r1 — `maths.expression`

The definition links a logarithm to the exponent in a power. The base stays the same on both sides.

```text
logₐ b = c  ⇔  aᶜ = b, for a > 0, a ≠ 1, b > 0
```

Caption: log₂ 32 = 5 because 2⁵ = 32. The logarithm answers “what exponent?”, not “what root?”.

### r2 — `maths.expression`

The product law is the index law for adding exponents, read in reverse. The arguments multiply while the logs add.

```text
logₐ(xy) = logₐ x + logₐ y
```

Caption: For x = 4 and y = 8 with base 2, log₂ 4 + log₂ 8 = 2 + 3 = 5, and log₂ 32 = 5. The two sides agree.

### r3 — `maths.expression`

The graph of y = log x is the reflection of y = 10ˣ in the line y = x. It grows without bound but ever more slowly and is undefined at x = 0.

```text
y = log₁₀ x; domain x > 0; y = 0 at x = 1
```

Caption: The curve crosses the x-axis at 1 and never touches the y-axis. The vertical asymptote at x = 0 is the domain restriction made visible.

## Worked examples

### w1: Evaluate log₂ 32 without a calculator.

1. **Move:** Ask what power of 2 gives 32: 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16, 2⁵ = 32.
   - **Why:** The logarithm is the exponent, so the task is to express 32 as a power of the given base.
2. **Move:** The exponent is 5, so log₂ 32 = 5.
   - **Why:** The definition says logₐ b = c exactly when aᶜ = b. Substituting 2⁵ = 32 confirms the value.

**Answer:** log₂ 32 = 5.

### w2: Solve 3ˣ = 20, giving the answer to three decimal places.

1. **Move:** Take logarithms of both sides: log(3ˣ) = log 20.
   - **Why:** Applying the same increasing function to both sides preserves the equality. The logarithm is the inverse that can bring the exponent down.
2. **Move:** Use the power law: x log 3 = log 20.
   - **Why:** The exponent moves to the front as a multiplier. The unknown is now outside the exponent.
3. **Move:** Divide: x = log 20 / log 3 ≈ 2.727.
   - **Why:** The result lies between 2 and 3 because 3² = 9 and 3³ = 27. Substituting back gives approximately 20.

**Answer:** x = log 20 / log 3 ≈ 2.727.

## Misconceptions taught

### m1

- **Belief:** log(a + b) = log a + log b.
- **Why it fails:** The product law applies to multiplication, not addition. Taking a = 10 and b = 90, log(100) = 2, while log 10 + log 90 ≈ 2.954. The two sides differ, so the proposed law is false. There is no simple log law for a sum.
- **Correction:** Use log(ab) = log a + log b for a product. For a sum, simplify the sum first or leave it as a single logarithm; do not split it.
- **Contrast:** wrong: log(10 + 90) = log 10 + log 90 · right: log(10 × 90) = log 10 + log 90

### m2

- **Belief:** You can take the logarithm of any number, including zero and negatives.
- **Why it fails:** A positive base raised to any real power is always positive, so no real exponent produces zero or a negative result. The real logarithm is defined only for positive arguments. A calculator error is reporting the domain, not a temporary glitch.
- **Correction:** State the domain x > 0 before solving. If an equation leads to a log of a non-positive value, that branch has no real solution.
- **Contrast:** wrong: log(−5) is just a negative logarithm. · right: log(−5) has no real value; the domain is positive arguments only.

## Guided practice

### p1

- **Prompt:** Evaluate log₃ 81.
- **Hint:** What power of 3 gives 81?
- **Answer:** 4, because 3⁴ = 81.
- **Feedback:** correct: You expressed 81 as a power of the base. · incorrect: 3⁴ = 81, so the exponent is 4. The logarithm is not 81 divided by 3.

### p2

- **Prompt:** Simplify log 6 + log 5 using one logarithm.
- **Hint:** The sum of logs of the same base is the log of the product.
- **Answer:** log 30, because 6 × 5 = 30.
- **Feedback:** correct: You applied the product law in the forward direction. · incorrect: Adding logs multiplies the arguments: log 6 + log 5 = log 30. It does not give log 11.

### p3

- **Prompt:** Solve 2ˣ = 50 to three significant figures.
- **Hint:** Take logs of both sides and divide by log 2.
- **Answer:** x = log 50 / log 2 ≈ 5.64.
- **Feedback:** correct: You brought the exponent down and divided by the log of the base. · incorrect: Taking logs gives x log 2 = log 50, so x ≈ 5.64. It lies between 5 (32) and 6 (64), as expected.

## Assessment

### a1 — `short-answer`

- **Prompt:** What is log₅ 125?
- **Model answer:** 3
- **Marking criteria:** Expresses 125 as 5³. · Reads the exponent 3 as the logarithm.
- **Accepted answers:** 3 · three

### a2 — `short-answer`

- **Prompt:** What is log₃(1/9)?
- **Model answer:** −2
- **Marking criteria:** Recognises 1/9 as 3⁻². · Reports the negative exponent rather than a positive one.
- **Accepted answers:** -2 · −2 · negative two

### a3 — `constructed-response`

- **Prompt:** Explain why log(ab) = log a + log b, using the index law for multiplying powers. State the domain restriction and give one numerical check.
- **Model answer:** Write a = 10ᵐ and b = 10ⁿ, so log a = m and log b = n. Then ab = 10ᵐ × 10ⁿ = 10 to the power m + n, so log(ab) = m + n = log a + log b. The arguments must be positive because a positive base raised to a real power is positive. For example, log 4 + log 25 = log 100 = 2, and 4 × 25 = 100.
- **Marking criteria:** Writes each argument as a power of the base and adds the exponents. · Connects the added exponents to the sum of the logarithms. · States that the arguments must be positive and supplies a numerical check.

### a4 — `short-answer`

- **Prompt:** Solve 5ˣ = 80, giving x to three significant figures.
- **Model answer:** 2.72
- **Marking criteria:** Takes logarithms of both sides to get x log 5 = log 80. · Divides log 80 by log 5 and rounds 2.7227... to 2.72.
- **Accepted answers:** 2.72 · x = 2.72

## Transfer

### t1

- **Prompt:** A bacterial culture doubles every 3 hours. Starting with 500 cells, how long until it reaches 20,000? Solve with logarithms and explain why the answer is not 40 × 3 hours.
- **Why it transfers:** The lesson solves bare exponential equations. The culture adds a starting amount and a doubling interval, so the learner must form the model 500 times 2 to the power t/3 equals 20,000 before taking logs.
- **Answer:** Divide by 500: 2 to the power t/3 equals 40. Take logs: (t/3) log 2 = log 40, so t = 3 log 40 / log 2 ≈ 15.97 hours. The answer is not 40 × 3 because 40 is the factor increase, not the number of doublings; log₂ 40 ≈ 5.32 doublings are needed, and 5.32 × 3 ≈ 15.97 hours.
- **Marking:** Forms 500 times 2 to the power t/3 equal to 20,000 and divides by the starting amount. · Takes logarithms and solves for t in hours. · Explains that the factor 40 is not the number of doublings.

## Retrieval

- **x1 (next-day):** What is logₐ 1 for any valid base a? — answer: 0, because a⁰ = 1.
- **x2 (week-later):** Write log(a/b) as a difference of logarithms. — answer: log a − log b, for positive a and b.
- **x3 (month-later):** Why is the logarithm of a negative number undefined in the real numbers? — answer: A positive base raised to any real exponent is positive, so no real exponent can produce a negative argument.

## Summary

- A logarithm is the exponent needed to produce a number in a given base.
- The product, quotient and power laws are the index laws read in reverse.
- Taking logs brings an unknown exponent down as a multiplier, which makes the equation solvable.
- Logarithms require positive arguments and a valid base greater than zero but not equal to one.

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

