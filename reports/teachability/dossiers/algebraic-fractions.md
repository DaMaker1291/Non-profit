# Algebraic fractions (`algebraic-fractions`)

- Subject: **maths**
- Genome stage: **3**
- Genome prereqs: `fraction-ops`, `algebra-expand`
- Curriculum: GCSE Mathematics, algebra: simplifying, adding and solving algebraic fractions
- Declared level: Key Stage 4, Higher
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 362
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Factorise a numerator or denominator before cancelling common factors in an algebraic fraction.**
   - Evidence of success: The learner simplifies (x² − 9)/(x + 3) to x − 3 by factorising the difference of squares and stating the restriction x ≠ −3.
2. **Add or subtract algebraic fractions by constructing a common denominator from their factors.**
   - Evidence of success: The learner combines 1/x and 1/(x + 1) into (2x + 1)/(x(x + 1)) and states the domain.
3. **Solve an equation containing an algebraic fraction by multiplying through, then check for extraneous solutions.**
   - Evidence of success: The learner solves 3/(x − 1) = 2 to get x = 2.5 and checks that the denominator is not zero.

## Declared prior knowledge and check

Concept ids: `fraction-ops`, `algebra-expand`

- **d1:** How do you add 1/2 and 1/3?
  - Expected answer: Use the common denominator 6: 3/6 + 2/6 = 5/6.
  - Targets: fraction-ops
- **d2:** Factorise x² − 9.
  - Expected answer: It is a difference of squares: (x − 3)(x + 3).
  - Targets: algebra-expand

## Introduction

**Hook:** The fraction (x² − 9)/(x + 3) looks complicated until the numerator is factorised. Then it is (x − 3)(x + 3)/(x + 3), and the common factor cancels, leaving x − 3, provided x is not −3. The restriction matters: the original fraction is undefined at −3 even though the simplified expression is perfectly happy there.

**Why it matters:** Algebraic fractions are ordinary fractions with letters. The same rules apply: factorise before cancelling, build a common denominator before adding, and multiply through before solving. The new difficulty is the domain. Cancelling a factor removes a hole in the graph, and multiplying by an expression that can be zero can introduce a solution that does not satisfy the original equation. This lesson keeps those conditions visible.

## Explanation

### Factorise before cancelling

A fraction can be simplified only when the numerator and denominator have a common factor. In (x² − 9)/(x + 3), the numerator is a difference of squares and factors to (x − 3)(x + 3). The factor (x + 3) is common, so it cancels, leaving x − 3. Cancelling before factorising is the algebraic equivalent of cancelling the 2 in (2 + 4)/2 to get 1 + 4, which is false.

The cancelled factor may be zero. The original fraction is undefined when x + 3 = 0, so x = −3 must be excluded from the domain. The simplified expression x − 3 is defined at −3, but it is not equal to the original there because the original has no value. Stating the restriction is part of the simplification, not an optional footnote. The same reasoning applies to every cancelled factor, including ones that look harmless because they are linear.

### A common denominator is built from factors

To add 1/x and 1/(x + 1), multiply each fraction by the denominator it lacks: the first by (x + 1)/(x + 1), the second by x/x. The common denominator is x(x + 1), not x + (x + 1). The numerators become (x + 1) + x = 2x + 1, so the sum is (2x + 1)/(x(x + 1)).

When the denominators already share a factor, the least common multiple is smaller than the product. For 1/(x + 1) and 1/(x + 1)², the common denominator is (x + 1)², not (x + 1)³. Factoring first reveals the shared part and keeps the algebra simpler. A larger denominator is not wrong, but it creates extra cancellation and more chances for a slip.

### Multiplying through can create false solutions

To solve 3/(x − 1) = 2, multiply both sides by x − 1 to get 3 = 2(x − 1), so x = 2.5. The step is valid only if x ≠ 1, because the original fraction is undefined there. A solution that makes a denominator zero is extraneous and must be rejected even if it satisfies the multiplied equation.

The check is substitution into the original equation, not the cleared one. If the left side is undefined at the candidate, the candidate is not a solution. This is the same domain issue as cancelling, seen through an equation rather than a simplification. A quick domain list before solving saves the later check from becoming a guessing game.

## Representations

### r1 — `maths.expression`

Factorising the difference of squares reveals the common factor. The restriction records the value that made the original denominator zero.

```text
(x² − 9)/(x + 3) = (x − 3)(x + 3)/(x + 3) = x − 3, x ≠ −3
```

Caption: The simplified expression is x − 3, but the original fraction has a hole at x = −3. The domain restriction preserves that fact.

### r2 — `maths.expression`

Adding fractions requires a common denominator built from the product of the distinct factors.

```text
1/x + 1/(x + 1) = (x + 1 + x)/(x(x + 1)) = (2x + 1)/(x(x + 1))
```

Caption: Each numerator is multiplied by the factor its denominator lacks. The result is one fraction, not a sum of two.

### r3 — `maths.expression`

Multiplying through by the denominator clears the fraction, but the candidate must be checked against the original domain.

```text
3/(x − 1) = 2 ⇒ 3 = 2(x − 1) ⇒ x = 2.5, x ≠ 1
```

Caption: The solution 2.5 does not make the denominator zero, so it is valid. A candidate equal to 1 would be rejected.

## Worked examples

### w1: Simplify (x² − 9)/(x + 3), stating any restriction.

1. **Move:** Factorise the numerator as a difference of squares: (x − 3)(x + 3).
   - **Why:** The numerator has no common factor until it is written as a product. The difference of squares pattern gives the two factors directly.
2. **Move:** Cancel the common factor x + 3, leaving x − 3.
   - **Why:** The same factor appears in the numerator and denominator, so it divides to 1. This is valid only where the factor is not zero.
3. **Move:** State x ≠ −3, because the original denominator is zero there.
   - **Why:** The simplified expression is defined at −3, but the original fraction is not. The restriction records the original domain.

**Answer:** x − 3, with x ≠ −3.

### w2: Write 1/x + 1/(x + 1) as a single fraction.

1. **Move:** The common denominator is x(x + 1), the product of the distinct factors.
   - **Why:** Each denominator is missing the other factor. Multiplying by that factor creates a common denominator without changing the value.
2. **Move:** Rewrite each fraction: (x + 1)/(x(x + 1)) + x/(x(x + 1)).
   - **Why:** The first numerator is multiplied by x + 1 and the second by x. The denominators are now identical.
3. **Move:** Add the numerators: x + 1 + x = 2x + 1, so the result is (2x + 1)/(x(x + 1)).
   - **Why:** Only the numerators add; the denominator stays as the common denominator. The expression is undefined at x = 0 and x = −1.

**Answer:** (2x + 1)/(x(x + 1)), with x ≠ 0 and x ≠ −1.

## Misconceptions taught

### m1

- **Belief:** (x² − 9)/(x + 3) simplifies to x − 3 by cancelling the 9 and the 3.
- **Why it fails:** Cancelling individual terms is not valid because division distributes over a product, not over a sum or difference. The numerator must be factorised first, and the common factor is x + 3, not the number 3. At x = 1 the original fraction is −2, and the correct simplification x − 3 is also −2; cancelling 9 and 3 term by term would give 1/3 − 3, which is not equal to −2.
- **Correction:** Factorise the numerator and denominator completely, then cancel whole factors. Never cancel a term across a plus or minus sign.
- **Contrast:** wrong: (x² − 9)/(x + 3) = x²/3 − 3 · right: (x² − 9)/(x + 3) = x − 3, x ≠ −3

### m2

- **Belief:** Multiplying both sides of an equation by a denominator cannot change the solution set.
- **Why it fails:** Multiplying by an expression that can be zero can introduce a value that makes the original equation undefined. For example, multiplying by x − 2 can produce x = 2 as a candidate, but the original fraction may have a zero denominator there. The new equation is not equivalent at that point.
- **Correction:** Record the values that make each denominator zero, solve the cleared equation, then reject any candidate in that excluded set. Check in the original equation.
- **Contrast:** wrong: Multiply by x − 2 and accept every solution. · right: Multiply by x − 2, solve, then reject x = 2 because the original is undefined there.

## Guided practice

### p1

- **Prompt:** Simplify (x² − 4)/(x − 2).
- **Hint:** Factorise the numerator as a difference of squares.
- **Answer:** x + 2, with x ≠ 2.
- **Feedback:** correct: You factorised and cancelled the whole factor, then stated the restriction. · incorrect: The numerator is (x − 2)(x + 2), so the fraction simplifies to x + 2 for x ≠ 2. Do not cancel the 4 and 2 separately.

### p2

- **Prompt:** Write 1/x + 1/(x − 1) as one fraction.
- **Hint:** The common denominator is x(x − 1).
- **Answer:** (2x − 1)/(x(x − 1)), with x ≠ 0, 1.
- **Feedback:** correct: You built the common denominator and added the numerators. · incorrect: The numerators are (x − 1) and x, giving 2x − 1 over x(x − 1). The denominator is not x + (x − 1).

### p3

- **Prompt:** Solve 4/(x + 2) = 2 and check the domain.
- **Hint:** Multiply both sides by x + 2, then check that the result is not −2.
- **Answer:** 4 = 2(x + 2), so x = 0. The denominator is 2, so the solution is valid.
- **Feedback:** correct: You solved the cleared equation and checked the denominator. · incorrect: Multiplying gives 4 = 2x + 4, so x = 0. The denominator at x = 0 is 2, not zero, so the solution is valid.

## Assessment

### a1 — `short-answer`

- **Prompt:** Simplify (x² − 16)/(x + 4), stating the restriction.
- **Model answer:** x − 4, x ≠ −4
- **Marking criteria:** Factorises the numerator as (x − 4)(x + 4). · Cancels the common factor and excludes x = −4.
- **Accepted answers:** x - 4, x ≠ -4 · x − 4, x ≠ −4 · x-4, x≠-4 · x−4, x≠−4

### a2 — `short-answer`

- **Prompt:** Write 1/x + 1/(x − 2) as a single fraction, and state the values that must be excluded.
- **Model answer:** (2x − 2)/(x(x − 2)), x ≠ 0, x ≠ 2
- **Marking criteria:** Uses the common denominator x(x − 2). · Adds the numerators to get 2x − 2. · States both excluded values, x = 0 and x = 2.
- **Accepted answers:** (2x - 2)/(x(x - 2)), x ≠ 0, 2 · (2x − 2)/(x(x − 2)), x ≠ 0, 2 · (2x-2)/(x(x-2)), x≠0, x≠2 · (2x−2)/(x(x−2)), x≠0, x≠2 · 2(x - 1)/(x(x - 2)), x ≠ 0, 2 · 2(x − 1)/(x(x − 2)), x ≠ 0, 2

### a3 — `constructed-response`

- **Prompt:** Explain why cancelling a common factor in an algebraic fraction can create a domain restriction, and why a solution obtained after multiplying by a denominator must be checked.
- **Model answer:** Cancelling removes a factor that may be zero. The simplified expression is defined at that value, but the original fraction is not, so the value must be excluded. Multiplying an equation by a denominator can introduce a candidate that makes the denominator zero; the cleared equation is not equivalent there. Both issues are handled by recording the excluded values and checking candidates in the original equation.
- **Marking criteria:** Explains that the cancelled factor can be zero. · States that the original expression is undefined at that value. · Connects multiplication by a denominator to extraneous candidates and checking.

### a4 — `constructed-response`

- **Prompt:** Solve x/(x − 2) = 2/(x − 2). State the domain first, then check the candidate in the original equation. Explain why the equation has no solution.
- **Model answer:** The domain excludes x = 2, because the denominator x − 2 would be zero. Multiplying both sides by x − 2 gives x = 2. This candidate satisfies the cleared equation, but it is excluded from the domain and makes the original fractions undefined. Substituting x = 2 into the original gives 2/0 = 2/0, which is undefined, not true. The only candidate is extraneous, so the equation has no solution; the solution set is empty.
- **Marking criteria:** States x ≠ 2 from the denominator before solving (1 mark). · Multiplies through to get x = 2 (1 mark). · Rejects x = 2 because it makes the original denominator zero (1 mark). · Concludes that there is no solution, rather than reporting x = 2 (1 mark).

## Transfer

### t1

- **Prompt:** A rate model gives the time for a journey as t = 120/(v − 5), where v is the speed in km/h. Explain the domain restriction, find the speed that gives t = 3 hours, and explain why v = 5 is not a solution even if a calculation seems to approach it.
- **Why it transfers:** The lesson simplifies and solves algebraic fractions. The rate model gives the restriction a physical meaning (zero denominator means division by zero speed difference), so the learner must connect the algebra to the context and check the solution.
- **Answer:** The denominator cannot be zero, so v ≠ 5. Set 120/(v − 5) = 3: 120 = 3(v − 5), so v − 5 = 40 and v = 45 km/h. At v = 5 the model divides by zero and has no finite time; the expression grows without bound as v approaches 5, which is a breakdown of the model, not a journey time.
- **Marking:** States v ≠ 5 and explains the zero denominator. · Solves the equation to get 45 km/h. · Explains that v = 5 makes the model undefined rather than giving a finite time.

## Retrieval

- **x1 (next-day):** What must you do before cancelling terms in an algebraic fraction? — answer: Factorise the numerator and denominator completely.
- **x2 (week-later):** What is the common denominator of 1/(x + 1) and 1/(x + 1)²? — answer: (x + 1)², because it already contains the first denominator as a factor.
- **x3 (month-later):** Why can multiplying by a denominator introduce a false solution? — answer: The multiplier can be zero at a candidate value, making the original fraction undefined while the cleared equation still holds.

## Summary

- Factorise before cancelling; cancel whole factors, never individual terms.
- Record the values that make a denominator zero and exclude them from the domain.
- Build a common denominator from the distinct factors when adding or subtracting.
- After multiplying through an equation, check candidates in the original to reject extraneous solutions.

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

