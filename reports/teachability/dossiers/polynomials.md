# Polynomials & factor theorem (`polynomials`)

- Subject: **maths**
- Genome stage: **4**
- Genome prereqs: `algebra-expand`, `quadratics`
- Curriculum: GCSE Mathematics, algebra: polynomials, the factor theorem and algebraic division
- Declared level: Key Stage 4, Higher
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 535
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Use the factor theorem to test whether a linear expression is a factor of a polynomial.**
   - Evidence of success: For P(x) = x³ − 2x² − 5x + 6, the learner evaluates P(1) = 0 and concludes that x − 1 is a factor, showing the substitution rather than guessing.
2. **Divide a cubic by a known linear factor and factorise the remaining quadratic.**
   - Evidence of success: The learner divides by x − 1 to obtain x² − x − 6, factorises it as (x − 3)(x + 2), and states all three roots.
3. **Explain why a cubic has at most three real roots and use the degree to reject an impossible answer.**
   - Evidence of success: The learner rejects a list of four real roots for a cubic and says the degree bounds the number of real roots.

## Declared prior knowledge and check

Concept ids: `algebra-expand`, `quadratics`

- **d1:** Expand (x − 3)(x + 2).
  - Expected answer: x² − x − 6, because the cross terms −3x and +2x combine to −x.
  - Targets: algebra-expand
- **d2:** What does it mean for x = 3 to be a root of a polynomial?
  - Expected answer: Substituting x = 3 makes the polynomial equal to zero, so the graph crosses or touches the x-axis at 3.
  - Targets: quadratics

## Introduction

**Hook:** A cubic can cross the x-axis three times, twice, once or not at all. Finding every crossing by drawing a table is slow, and a graph may hide a root between two plotted points. The factor theorem gives a faster route: test a value, and if the polynomial becomes zero, a linear factor has been found. Divide it out and the cubic becomes a quadratic that can be factorised or solved.

**Why it matters:** The factor theorem is often memorised as “substitute and if it is zero, it is a factor” without the reason. The reason is the remainder theorem: dividing by x − a leaves a remainder equal to P(a). A zero remainder means the division is exact, which is exactly what “is a factor” means. This lesson keeps that connection visible, then uses division to reduce the problem instead of treating the cubic as a new species.

## Explanation

### The degree tells you the maximum, not the actual number

A polynomial's degree is its highest power. A cubic has degree three, so it can have at most three real roots; a quartic has at most four. The bound counts roots with multiplicity and over the complex numbers, so a cubic always has three complex roots, but it may have only one real crossing. “At most” is the honest phrase: the degree limits the list, it does not guarantee every value appears.

End behaviour is separate from the roots. An odd-degree polynomial goes in opposite directions at the two ends, so a cubic must cross the x-axis at least once. An even-degree polynomial goes the same way at both ends and may never cross. These shape facts are checks on a claimed factorisation: a cubic that has been given four real roots contradicts its degree before any arithmetic is checked.

### A zero remainder is what makes a factor

Dividing P(x) by x − a gives a quotient and a remainder. The remainder theorem says that remainder is P(a). If P(a) = 0, the division has no remainder, so P(x) = (x − a)Q(x) for some polynomial Q. That equation is the factor theorem. Testing a value is not a shortcut that replaces division; it is the condition that tells you the division will be exact.

The sign is easy to reverse. A factor of x − 3 corresponds to the root x = 3, because the factor is zero when x = 3. A factor of x + 2 corresponds to x = −2. When a learner substitutes 3 and gets zero, the factor is x − 3, not x + 3. Writing the factor from the root is a one-line check that prevents a sign error from spreading into the quotient.

### Division lowers the degree one step at a time

Once one factor is known, divide it out. Long division makes every move reproducible. Divide x³ − 2x² − 5x + 6 by x − 1. Match the leading terms: x³ ÷ x = x², so write x² in the quotient. Multiply x²(x − 1) = x³ − x² and subtract from the dividend; the x³ terms cancel and −2x² − (−x²) = −x². Bring down −5x, so the working line is −x² − 5x. Divide −x² by x to get −x, multiply −x(x − 1) = −x² + x, and subtract: −5x − x = −6x. Bring down +6. Divide −6x by x to get −6, multiply −6(x − 1) = −6x + 6, and subtract: the remainder is 0. The quotient is x² − x − 6, and multiplying (x − 1)(x² − x − 6) returns the original cubic.

For a cubic, the quotient is quadratic; factorise it or use the quadratic formula on it. The quotient's degree is one less than the original, which is why each known factor makes the remaining problem smaller. The subtraction is the step that is easiest to lose: when you subtract a negative term, you add its positive. Writing the multiplication check underneath catches both a sign slip and a missing term before the quotient is used.

A remainder that is not zero is still useful. It says the tested value is not a root, and its size is how far the polynomial is from zero there. If a guessed factor leaves a remainder, do not adjust the quotient to absorb it; the guess is wrong. Check the next candidate or use the graph to choose a better one. The arithmetic is diagnostic, not something to force.

## Representations

### r1 — `maths.expression`

The factor theorem is an if-and-only-if statement: a linear expression is a factor exactly when substituting its root gives zero. The equivalence is the reason testing a value is enough.

```text
P(x) = (x − a)Q(x)  ⇔  P(a) = 0
```

Caption: The quotient Q has degree one less than P. A zero remainder means the division is exact, so the factor is genuine rather than approximate.

### r2 — `maths.expression`

Dividing a cubic by a known factor reduces it to a quadratic. The roots of the quotient are the remaining roots of the original polynomial.

```text
x³ − 2x² − 5x + 6 = (x − 1)(x² − x − 6) = (x − 1)(x − 3)(x + 2)
```

Caption: The three roots are 1, 3 and −2. The degree of three matches the number of linear factors, which is the consistency check.

### r3 — `maths.graph`

A cubic with three distinct real roots crosses the x-axis three times. The sign of the polynomial changes at each simple crossing, so a sketch can confirm the number of roots.

```text
y = (x − 1)(x − 3)(x + 2)
```

Caption: The crossings at −2, 1 and 3 are the roots found algebraically. A fourth crossing would contradict the cubic's degree.

## Worked examples

### w1: Show that x − 1 is a factor of P(x) = x³ − 2x² − 5x + 6, then factorise P completely.

1. **Move:** Substitute x = 1: P(1) = 1 − 2 − 5 + 6 = 0.
   - **Why:** The factor theorem says a zero value at x = 1 is exactly what makes x − 1 a factor. The substitution is the test, not a guess.
2. **Move:** Set out the long division: x³ − 2x² − 5x + 6 divided by x − 1. Match the leading term: x³ ÷ x = x², so write x² above the division.
   - **Why:** The quotient's first term must multiply x to give x³. Matching the leading term is what makes the subtraction cancel the highest power.
3. **Move:** Multiply x²(x − 1) = x³ − x² and subtract: the working line becomes −x² − 5x. Bring down the −5x term.
   - **Why:** Subtracting removes the x³ term and reduces the remaining degree by one. Bringing down the next term keeps every term of the original accounted for.
4. **Move:** Divide −x² by x to get −x. Multiply −x(x − 1) = −x² + x and subtract: the working line becomes −6x + 6. Bring down +6.
   - **Why:** Each quotient term is chosen so that the highest remaining term cancels. Subtracting −x² + x is the same as adding x² − x, which is why the signs must be written carefully.
5. **Move:** Divide −6x by x to get −6. Multiply −6(x − 1) = −6x + 6 and subtract: the remainder is 0, so the quotient is x² − x − 6.
   - **Why:** A zero remainder is the division form of the factor theorem. The quotient has degree two, so its roots are the remaining roots of the cubic.
6. **Move:** Check by multiplying: (x − 1)(x² − x − 6) = x³ − 2x² − 5x + 6.
   - **Why:** The multiplication check reconstructs the original polynomial. It catches a sign error or an omitted term that a plausible-looking quotient can hide.
7. **Move:** Factorise x² − x − 6 as (x − 3)(x + 2), so P(x) = (x − 1)(x − 3)(x + 2).
   - **Why:** The two numbers must multiply to −6 and add to −1. The complete factorisation names the roots 1, 3 and −2.

**Answer:** P(x) = (x − 1)(x − 3)(x + 2), with roots 1, 3 and −2.

### w2: Show that x = 2 is a root of P(x) = x³ + 2x² − 5x − 6 and factorise the polynomial.

1. **Move:** Evaluate P(2) = 8 + 8 − 10 − 6 = 0, so x − 2 is a factor.
   - **Why:** Each power is evaluated at 2. A zero result means the division by x − 2 has no remainder.
2. **Move:** Divide by x − 2 to obtain x² + 4x + 3.
   - **Why:** The quotient's leading term is x² because x² times x gives x³. The remaining quadratic carries the other two roots.
3. **Move:** Factorise x² + 4x + 3 as (x + 1)(x + 3), giving P(x) = (x − 2)(x + 1)(x + 3).
   - **Why:** The factors' roots are 2, −1 and −3. Three linear factors match the cubic's degree.

**Answer:** P(x) = (x − 2)(x + 1)(x + 3), with roots 2, −1 and −3.

## Misconceptions taught

### m1

- **Belief:** If P(2) = 0, then x + 2 is a factor.
- **Why it fails:** The factor is zero at the root. x + 2 is zero at x = −2, not at x = 2. Substituting 2 into x + 2 gives 4, so the proposed factor does not vanish where the polynomial does. The sign of the root and the sign inside the factor are opposite.
- **Correction:** Write the factor as x minus the root: root 2 gives x − 2; root −3 gives x + 3. Check the factor at the root before dividing.
- **Contrast:** wrong: P(2) = 0, so x + 2 is a factor. · right: P(2) = 0, so x − 2 is a factor.

### m2

- **Belief:** A cubic must have three real roots because its degree is three.
- **Why it fails:** The degree bounds the number of complex roots, not the number of real crossings. A cubic can have one real root and two complex roots, or a repeated root. The graph may cross once even though the polynomial has three roots over the complex numbers.
- **Correction:** Say “at most three real roots” and use the graph or the discriminant of the quotient to see how many are real. Do not invent roots to fill the degree.
- **Contrast:** wrong: It is a cubic, so there must be three x-intercepts. · right: It is a cubic, so there are at most three real roots; this one crosses once.

### m3

- **Belief:** If a division leaves a remainder, the quotient can absorb it by adding the remainder to the constant term.
- **Why it fails:** The division identity is P(x) = (x − a)Q(x) + R, with R kept separate. Adding R to Q changes the product by (x − a)R, not by R. For example, dividing x² + 1 by x − 1 gives quotient x + 1 and remainder 2, because (x − 1)(x + 1) = x² − 1. Writing the quotient as x + 2 gives (x − 1)(x + 2) = x² + x − 2, which is not x² + 1.
- **Correction:** Write the identity with R separate: P(x) = (x − a)Q(x) + R. A zero remainder is the factor condition. A non-zero remainder means x − a is not a factor, and the remainder is P(a), not a correction to the quotient.
- **Contrast:** wrong: x² + 1 divided by x − 1 is x + 2 with no remainder. · right: x² + 1 divided by x − 1 is x + 1 remainder 2, so x − 1 is not a factor.

## Guided practice

### p1

- **Prompt:** Evaluate P(x) = x³ − 4x² + x + 6 at x = 2.
- **Hint:** Substitute 2 for every x and combine carefully, including the signs.
- **Answer:** P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.
- **Feedback:** correct: You evaluated every term and recognised the zero as the factor-theorem condition. · incorrect: The powers are 8, 16, 2 and 6; the signs give 8 − 16 + 2 + 6. The result is zero, so x − 2 is a factor.

### p2

- **Prompt:** Factorise x³ − 4x² + x + 6 completely, given that x = 2 is a root.
- **Hint:** First divide x³ by x to get x². Multiply x²(x − 2) and subtract; the next working line should be −2x² + x + 6. Repeat for the next quotient term, then factorise the quadratic quotient.
- **Answer:** P(x) = (x − 2)(x − 3)(x + 1), with roots 2, 3 and −1.
- **Feedback:** correct: You reduced the cubic to a quadratic and found its two roots. · incorrect: Dividing by x − 2 gives x² − 2x − 3, which factorises as (x − 3)(x + 1). The third root is −1, not +1.

### p3

- **Prompt:** A student claims a cubic has roots 1, 2, 3 and 4. What is wrong before checking any arithmetic?
- **Hint:** Count the linear factors a cubic can have.
- **Answer:** A cubic has degree three, so it has at most three real roots; four distinct roots would require at least degree four.
- **Feedback:** correct: You used the degree as a bound before doing any substitution. · incorrect: Four distinct linear factors would multiply to a quartic. The claim contradicts the degree, so one of the roots or the degree is wrong.

## Assessment

### a1 — `short-answer`

- **Prompt:** What is P(2) for P(x) = x³ − 4x² + x + 6?
- **Model answer:** 0
- **Marking criteria:** Substitutes 2 into every term. · Combines the signed terms to zero, showing x − 2 is a factor.
- **Accepted answers:** 0 · zero

### a2 — `short-answer`

- **Prompt:** Given P(x) = (x − 2)(x − 3)(x + 1), what is the root that comes from the factor x + 1?
- **Model answer:** −1
- **Marking criteria:** Sets x + 1 equal to zero. · Reports the root with the opposite sign to the factor's constant.
- **Accepted answers:** -1 · −1 · negative one

### a3 — `constructed-response`

- **Prompt:** Explain why evaluating P(a) = 0 proves that x − a is a factor of P(x). Use the remainder theorem in your answer, and explain why a non-zero remainder means the factor test has failed.
- **Model answer:** Dividing P(x) by x − a leaves a remainder equal to P(a). If P(a) = 0, the remainder is zero, so the division is exact and P(x) = (x − a)Q(x). If the remainder is not zero, the division leaves something over, so x − a does not divide the polynomial exactly and is not a factor.
- **Marking criteria:** States that the remainder on division by x − a is P(a). · Connects a zero remainder to an exact division and a factor. · Explains that a non-zero remainder means the factor is not exact.

### a4 — `constructed-response`

- **Prompt:** Divide x³ − 2x² − 5x + 6 by x − 1. State the quotient and the remainder, and check your answer by multiplying.
- **Model answer:** The quotient is x² − x − 6 and the remainder is 0. The division steps are x³ ÷ x = x²; subtract x²(x − 1) = x³ − x² to leave −x² − 5x; divide −x² by x to get −x; subtract −x(x − 1) = −x² + x to leave −6x + 6; divide −6x by x to get −6; subtract −6(x − 1) = −6x + 6 to leave 0. Check: (x − 1)(x² − x − 6) = x³ − 2x² − 5x + 6.
- **Marking criteria:** Matches the leading term x³ ÷ x = x² and subtracts x²(x − 1). · Continues the division to obtain −x and −6 in the quotient. · States quotient x² − x − 6 and remainder 0. · Multiplies the quotient by x − 1 to recover the original cubic.

## Transfer

### t1

- **Prompt:** A cuboid has length x + 2, width x + 1 and height x − 1. Its volume is 40 cm³. Show that x = 3 is a solution, find the dimensions, and explain why the cubic has no other positive real solution.
- **Why it transfers:** The lesson factors polynomials with given roots. The cuboid supplies the polynomial from a geometric context and adds a domain restriction, so the learner must factor, interpret the quotient and reject values that cannot be lengths.
- **Answer:** The volume is (x + 2)(x + 1)(x − 1) = x³ + 2x² − x − 2. Setting it equal to 40 gives x³ + 2x² − x − 42 = 0. At x = 3, 27 + 18 − 3 − 42 = 0, so x − 3 is a factor. Dividing gives x³ + 2x² − x − 42 = (x − 3)(x² + 5x + 14). The quotient has discriminant 5² − 4 × 1 × 14 = 25 − 56 = −31, which is negative, so it has no real roots. Therefore x = 3 is the only real solution and the dimensions are 5 cm, 4 cm and 2 cm; their product is 40 cm³. A negative root would also be rejected because a length must be positive, but here there is no other real root to reject.
- **Marking:** Expands the volume expression and forms x³ + 2x² − x − 42 = 0. · Substitutes x = 3 and shows the result is zero. · Divides by x − 3 and obtains the quotient x² + 5x + 14. · Uses the negative discriminant to show that the quotient has no real roots. · States the dimensions 5 cm, 4 cm and 2 cm with units and checks the volume.

## Retrieval

- **x1 (next-day):** If P(3) = 0, what linear factor does P have? — answer: x − 3, because the factor is zero at the root 3.
- **x2 (week-later):** What is the maximum number of real roots of a quartic? — answer: Four, because the degree is four; it may have fewer real roots.
- **x3 (month-later):** After dividing a cubic by a linear factor, what degree is the quotient? — answer: Degree two, a quadratic, whose roots are the remaining roots.

## Summary

- A polynomial of degree n has at most n real roots; the degree is a bound, not a guarantee.
- The remainder on dividing by x − a is P(a), so P(a) = 0 means x − a is a factor.
- Dividing out a known factor lowers the degree by one and leaves a simpler polynomial to solve.
- Check the sign: a root at a gives the factor x − a, not x + a.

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

