# Binomial expansion (`binomial`)

- Subject: **maths**
- Genome stage: **4**
- Genome prereqs: `polynomials`, `indices-intro`
- Curriculum: GCSE Mathematics, algebra: binomial expansion and Pascal's triangle
- Declared level: Key Stage 4, Higher
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 411
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Expand (a + b)ⁿ for a small positive integer n using Pascal's triangle or combinations.**
   - Evidence of success: The learner expands (x + 2)³ as x³ + 6x² + 12x + 8 and checks that the powers in each term sum to three.
2. **Find a single coefficient in a binomial expansion without writing every term.**
   - Evidence of success: The learner uses C(n, r) to find the coefficient of x² in (x + 3)³ and gets 9.
3. **Use a first-order binomial approximation and state the condition under which it is reasonable.**
   - Evidence of success: The learner approximates (1.01)⁵ as 1.05 and explains that the omitted terms are small because 0.01 is small.

## Declared prior knowledge and check

Concept ids: `polynomials`, `indices-intro`

- **d1:** What is the degree of (x + 2)³ before it is expanded?
  - Expected answer: Three, because the highest power of x comes from multiplying x by itself three times.
  - Targets: polynomials
- **d2:** Simplify x² × x³.
  - Expected answer: x⁵, because the indices add when the bases are the same.
  - Targets: indices-intro

## Introduction

**Hook:** Expanding (x + 2)³ by multiplying three brackets is possible but easy to lose a term. Pascal's triangle gives the coefficients 1, 3, 3, 1 in one line, and the powers follow a fixed pattern: x falls from three to zero while 2 rises from zero to three. The expansion can be written before the multiplication, then checked by substituting a value.

**Why it matters:** The binomial theorem is a pattern, but a pattern without its constraints becomes a guess. Every term has powers that add to n, the coefficients are symmetric, and the signs alternate when the second term is negative. This lesson derives the pattern from choosing factors, uses it for a single coefficient, and ends with an approximation whose error is visible. The check by substitution is what keeps the pattern honest.

## Explanation

### Each term chooses a power from each bracket

(a + b)³ means three identical factors. A term in the expansion is formed by choosing either a or b from each factor. Choosing b from r of the three factors and a from the rest gives a to the power 3 − r multiplied by b to the power r. The number of ways to choose those r factors is C(3, r), which is why the coefficients are 1, 3, 3, 1. The pattern is counting choices, not a magic row.

The powers in every term add to the original exponent. In (x + 2)³, the terms run x³, x²·2, x·2² and 2³; the exponents of x fall 3, 2, 1, 0 while the exponents of 2 rise 0, 1, 2, 3. If a proposed term has powers that do not sum to three, it cannot belong to this expansion.

### Pascal's triangle is a bookkeeping device

Row n of Pascal's triangle gives the coefficients for (a + b)ⁿ, counting the top 1 as row 0. Row 3 is 1, 3, 3, 1; row 4 is 1, 4, 6, 4, 1. Each interior entry is the sum of the two above it. The triangle is efficient for small n and becomes unwieldy for large n, which is where the combination formula C(n, r) takes over.

C(n, r) counts the number of ways to choose r items from n without regard to order. For the term containing b to the power r, the coefficient is C(n, r). This works for any n and any single term, so a learner does not need the whole row to answer “what is the coefficient of x²?”. The formula and the triangle must agree; if they do not, one of them has been misread.

### Signs and approximations need their own checks

When the binomial is (a − b)ⁿ, the signs alternate: the second term is negative, the third positive, and so on. The coefficient is still positive; the sign comes from the power of −b. Writing (x − 2)³ as x³ − 6x² + 12x − 8 is correct because the odd powers of −2 are negative. A missing alternating sign is one of the most common expansion errors.

For (1 + x)ⁿ with small x, the first two terms 1 + nx give a useful approximation because the later terms contain x², x³ and are much smaller. At x = 0.01 and n = 5, the x² term is about 0.001, so the approximation is close but not exact. The condition is not “x is small” in the abstract; it is that the omitted terms are negligible for the precision required.

## Representations

### r1 — `maths.expression`

The general term names the power of the second term and the coefficient that counts the choices. Setting r from 0 to n generates every term once.

```text
(a + b)ⁿ = Σ C(n, r) a^(n−r) b^r, for r = 0 to n
```

Caption: The exponent of a falls while the exponent of b rises, and the two exponents always add to n. C(n, r) is the number of ways to choose the b factors.

### r2 — `maths.expression`

Pascal's triangle supplies the coefficients for small powers. The row number is the power, and the entries are symmetric.

```text
n = 0: 1
n = 1: 1  1
n = 2: 1  2  1
n = 3: 1  3  3  1
n = 4: 1  4  6  4  1
```

Caption: Row 3 gives 1, 3, 3, 1, so (x + 2)³ has those coefficients before the powers of 2 are applied. Each interior entry is the sum of the two above it.

### r3 — `maths.graph`

Substituting x = 1 gives a numerical check on an expansion. The original bracket and the expanded polynomial must agree at that value.

```text
(1 + 2)³ = 27 and 1 + 6 + 12 + 8 = 27
```

Caption: The check does not prove the algebra for every x, but a mismatch proves the expansion is wrong. It is a cheap guard against a lost term.

## Worked examples

### w1: Expand (x + 2)³.

1. **Move:** Use row 3 of Pascal's triangle: the coefficients are 1, 3, 3, 1.
   - **Why:** The row number is the power. The four coefficients correspond to the four terms from x³ down to the constant.
2. **Move:** Write the powers: x³, x²·2, x·2², 2³, then apply the coefficients.
   - **Why:** The powers of x fall from 3 to 0 while the powers of 2 rise from 0 to 3; every term's exponents add to three.
3. **Move:** Combine to get x³ + 6x² + 12x + 8.
   - **Why:** The coefficients multiply the powers: 3·2 = 6, 3·4 = 12 and 1·8 = 8. The expansion has four terms, matching n + 1.

**Answer:** x³ + 6x² + 12x + 8.

### w2: Expand (2x − 1)³.

1. **Move:** Use coefficients 1, 3, 3, 1 and the terms (2x)³, (2x)²(−1), (2x)(−1)², (−1)³.
   - **Why:** The second term is −1, so its odd powers are negative. The coefficients from Pascal's triangle remain positive.
2. **Move:** Evaluate the powers: 8x³, 4x², 2x and −1, with the signs from the odd powers.
   - **Why:** The sign is part of the term, not part of the coefficient. Keeping them separate prevents a double negative.
3. **Move:** Combine to get 8x³ − 12x² + 6x − 1.
   - **Why:** The signs alternate because the powers of −1 alternate. The final constant is negative.

**Answer:** 8x³ − 12x² + 6x − 1.

## Misconceptions taught

### m1

- **Belief:** (x + 2)³ is x³ + 8, because each part is cubed.
- **Why it fails:** Cubing a bracket means multiplying the whole bracket by itself three times, which produces cross terms. At x = 1, the correct value is 27 while x³ + 8 is 9. The missing terms are not optional; they carry most of the value.
- **Correction:** Write the bracket three times or use the binomial coefficients. Check with a substitution such as x = 1 before trusting the expansion.
- **Contrast:** wrong: (x + 2)³ = x³ + 8 · right: (x + 2)³ = x³ + 6x² + 12x + 8

### m2

- **Belief:** Pascal's row 3 can be used for (x + 2)⁴ because the first term is x.
- **Why it fails:** The row is chosen by the exponent on the bracket, not by the first term. (x + 2)⁴ needs row 4, which has five coefficients 1, 4, 6, 4, 1. Using row 3 produces four terms and misses the x⁴ term entirely.
- **Correction:** Match the row number to n and expect n + 1 terms. The first and last coefficients are always 1, which is a quick check that the right row was used.
- **Contrast:** wrong: (x + 2)⁴ uses 1, 3, 3, 1 · right: (x + 2)⁴ uses 1, 4, 6, 4, 1

## Guided practice

### p1

- **Prompt:** Expand (x + 1)⁴.
- **Hint:** Use row 4 of Pascal's triangle and remember that every power of 1 is 1.
- **Answer:** x⁴ + 4x³ + 6x² + 4x + 1.
- **Feedback:** correct: You matched row 4 and kept five terms, with the powers of x falling to zero. · incorrect: Row 4 is 1, 4, 6, 4, 1 and there are five terms. The powers of x run from 4 down to 0.

### p2

- **Prompt:** Find the coefficient of x² in (x + 3)³.
- **Hint:** The x² term chooses one 3 and two x's; use C(3, 1).
- **Answer:** The coefficient is 3 × 3 = 9, so the term is 9x².
- **Feedback:** correct: You combined the choice count with the value of the chosen constant term. · incorrect: The x² term comes from choosing one 3 from the three factors, in C(3, 1) = 3 ways. Each contributes 3, so the coefficient is 9.

### p3

- **Prompt:** Use the first two terms of (1 + x)⁵ to approximate (1.01)⁵.
- **Hint:** Substitute x = 0.01 into 1 + 5x.
- **Answer:** 1 + 5(0.01) = 1.05, with the omitted terms making the true value slightly larger.
- **Feedback:** correct: You identified n = 5 and substituted the small x into the linear term. · incorrect: The first two terms are 1 + 5x. With x = 0.01 that is 1.05; the x² term adds about 0.001, so 1.05 is an approximation, not the exact value.

## Assessment

### a1 — `short-answer`

- **Prompt:** What is the coefficient of x² in the expansion of (x + 3)³?
- **Model answer:** 9
- **Marking criteria:** Uses C(3, 1) or the row 1, 3, 3, 1. · Multiplies the coefficient 3 by the constant 3.
- **Accepted answers:** 9 · nine

### a2 — `short-answer`

- **Prompt:** What is the constant term in the expansion of (2x + 1)³?
- **Model answer:** 1
- **Marking criteria:** Raises the constant 1 to the third power. · Recognises that the constant term has no x.
- **Accepted answers:** 1 · one

### a3 — `constructed-response`

- **Prompt:** Explain why the coefficients in (a + b)ⁿ are symmetric, and why the powers in every term add to n. Use a term from (x + 2)³ as an example.
- **Model answer:** Choosing b from r of the n factors also chooses a from the other n − r factors, so C(n, r) = C(n, n − r), which makes the coefficients symmetric. Every term is a product of one choice from each of the n factors, so the exponents of a and b must add to n. In (x + 2)³ the term 6x² comes from choosing one 2 and two x's, and 2 + 1 = 3.
- **Marking criteria:** Explains symmetry by pairing choosing r factors with choosing the complement. · Explains that each term chooses one factor from each bracket, so exponents sum to n. · Applies the explanation to a specific term in (x + 2)³.

## Transfer

### t1

- **Prompt:** A scientist estimates (1 + r)ⁿ for a small growth rate r over n periods. Explain how the binomial expansion gives the first-order estimate 1 + nr, and why the estimate becomes unreliable when r is not small.
- **Why it transfers:** The lesson expands algebraic brackets. The scientist uses the same coefficients as an approximation with a stated error, so the learner must connect the omitted terms to the reliability of a numerical model.
- **Answer:** Expanding (1 + r)ⁿ gives 1 + nr + C(n, 2)r² + … . When r is small, the r² and higher terms are much smaller than nr, so 1 + nr is a useful first approximation. When r is large, those terms are no longer negligible; for example at r = 0.5 and n = 4 the omitted terms change the value substantially. The approximation's condition is small r, not simply a large n.
- **Marking:** Writes the first two terms of the binomial expansion. · Explains that the omitted terms contain higher powers of r. · States that the approximation requires small r and checks or bounds the error.

## Retrieval

- **x1 (next-day):** What are the coefficients in row 4 of Pascal's triangle? — answer: 1, 4, 6, 4, 1.
- **x2 (week-later):** How many terms does (a + b)⁶ have when expanded? — answer: Seven, because the powers run from 6 down to 0.
- **x3 (month-later):** Why do the signs alternate in (a − b)⁴? — answer: The odd powers of −b are negative and the even powers are positive, so the terms alternate in sign.

## Summary

- The coefficients of (a + b)ⁿ come from row n of Pascal's triangle or from C(n, r).
- In every term the powers of a and b add to n, and there are n + 1 terms.
- A negative second term makes the signs alternate; the coefficients themselves stay positive.
- The first two terms give a useful approximation only when the omitted higher powers are negligible.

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

