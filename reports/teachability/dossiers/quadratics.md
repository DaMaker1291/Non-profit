# Quadratic equations (`quadratics`)

- Subject: **maths**
- Genome stage: **3**
- Genome prereqs: `algebra-expand`, `straight-lines`
- Curriculum: GCSE Mathematics, algebra: quadratic equations and graphs
- Declared level: Key Stage 4, GCSE Higher
- Lesson version: 1.1.0; declared status: draft
- Teaching words (explanation only): 504
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Solve a quadratic equation by factorising, and explain why a product equal to zero lets you split the equation into two simpler equations.**
   - Evidence of success: Given x squared plus five x plus six equals zero, the learner writes the two factors, sets each factor to zero, and explains that a product can be zero only when at least one factor is zero.
2. **Decide whether a quadratic has two, one or no real solutions by using the discriminant, and connect that number to the graph.**
   - Evidence of success: For x squared minus four x plus five equals zero, the learner calculates the discriminant as negative four, states that there are no real roots, and says the parabola does not cross the x-axis.
3. **Translate a geometric or everyday situation into a quadratic and reject a solution that the situation cannot allow.**
   - Evidence of success: For a rectangle whose length is five centimetres more than its width and whose area is twenty-four square centimetres, the learner forms x times x plus five equals twenty-four, solves it, and rejects the negative root because a length cannot be negative.

## Declared prior knowledge and check

Concept ids: `algebra-expand`, `straight-lines`

- **d1:** Expand (x + 2)(x + 3).
  - Expected answer: x squared plus five x plus six: each term in the first bracket multiplies each term in the second, and the two x terms combine.
  - Targets: algebra-expand
- **d2:** What does the graph of y equals x squared look like, and where does it cross the x-axis?
  - Expected answer: It is a U-shaped parabola with its lowest point at the origin. It touches the x-axis at x equals zero and does not cross it anywhere else.
  - Targets: straight-lines, quadratics

## Introduction

**Hook:** A rectangular garden is five metres longer than it is wide, and its area is twenty-four square metres. You could guess the width and keep checking, but there is a better way: call the width x, write the area as x times x plus five, and set it equal to twenty-four. The equation you get is a quadratic, and solving it gives the one width that works.

**Why it matters:** A quadratic is not a formula to memorise. It is a relationship in which one quantity depends on the square of another, so its graph is a curve rather than a straight line. The curve can cross the x-axis twice, once, or not at all, and those crossings are the solutions. The factorised form, the completed square and the discriminant are three ways of reading the same curve. This lesson teaches what each one tells you, so a method you have not seen is still a problem you can start.

## Explanation

### A quadratic describes a curve, and its roots are where the curve meets the axis

A quadratic expression has an x squared term as its highest power, such as x squared plus five x plus six. Its graph is a parabola: a smooth U-shape that opens upwards when the x squared coefficient is positive and downwards when it is negative. The solutions of the equation are the x-values where the curve crosses the x-axis, because those are the points where the expression equals zero. A curve can cross twice, just touch the axis once, or miss it entirely, so a quadratic can have two, one or no real solutions.

That geometric picture is the check on every algebraic answer. If factorising gives two roots, the parabola should cross the axis at those two values. If the discriminant says there are no real roots, the curve should sit entirely above or entirely below the axis. An answer that disagrees with the picture is not a small slip; one of the two representations is wrong, and the disagreement is the information you need.

### Factorising works because a product can be zero only when a factor is zero

The zero product property is the engine of this method: if two numbers multiply to zero, at least one of them must be zero. So if x plus two times x plus three equals zero, then either x plus two is zero or x plus three is zero. That gives x equals negative two or x equals negative three. The step is not a trick for moving numbers across the equals sign; it is a fact about multiplication that turns one quadratic equation into two linear equations.

Factorising reverses expansion. Expanding x plus two times x plus three gives x squared plus five x plus six, so a quadratic whose constant and middle coefficient come from the same pair can be written back as a product. The pair must multiply to the constant term and add to the x coefficient. When the x squared coefficient is not one, the pair has to account for that coefficient as well, which is why checking by expanding is not optional: it is how you know the factors are right before you rely on them.

### Completing the square and the discriminant answer different questions

Completing the square rewrites the quadratic around its turning point. Half the x coefficient, square it, and add and subtract it so the value is unchanged: x squared plus six x plus five becomes x plus three squared minus four. The bracket shows that the smallest value is negative four, reached at x equals negative three, which is the vertex. That form is useful when the question asks for a maximum, a minimum or a turning point rather than a crossing.

The discriminant, b squared minus four a c, answers how many real roots exist before you find them. A positive value gives two roots, zero gives one repeated root, and a negative value gives no real roots. It is a check on the graph and on the factorisation, not a substitute for them. A learner who knows all three forms can choose the one that fits the question instead of applying the only procedure they remember.

## Representations

### r1 — `maths.expression`

The same quadratic in expanded and factorised form. The factors are the two numbers that multiply to six and add to five.

```text
x² + 5x + 6 = (x + 2)(x + 3)
```

Caption: Expanding the right-hand side returns the left-hand side exactly. The roots are the values that make a bracket zero, so they are negative two and negative three, not positive two and positive three.

### r2 — `maths.expression`

Expanding multiplies every term in one bracket by every term in the other. The four products are x squared, two x, three x and six; the two x-terms combine into the middle term.

```text
(x + 2)(x + 3) = x² + 2x + 3x + 6 = x² + 5x + 6
```

Caption: Every term in the first bracket meets every term in the second. The two x-terms are different products that happen to add, which is why the middle coefficient is five.

### r3 — `maths.expression`

The discriminant is the part under the square root in the quadratic formula. Its sign decides how many times the parabola meets the x-axis.

```text
x = (−b ± √(b² − 4ac)) / 2a   ·   Δ = b² − 4ac
```

Caption: A positive discriminant gives two real roots, zero gives one repeated root, and a negative discriminant gives no real roots. The formula still works, but the square root of a negative number is not real.

## Worked examples

### w1: Solve x² + 5x + 6 = 0 by factorising.

1. **Move:** Look for two numbers that multiply to six and add to five: two and three.
   - **Why:** The constant term is the product of the two numbers in the brackets, and the x coefficient is their sum. Checking both conditions before writing the brackets prevents a pair that fits one but not the other.
2. **Move:** Write the quadratic as (x + 2)(x + 3) = 0.
   - **Why:** Expanding gives back x squared plus five x plus six, so the factorised form is equivalent. The equation has not changed; only the way it is written has.
3. **Move:** Use the zero product property: x + 2 = 0 or x + 3 = 0, so x = −2 or x = −3.
   - **Why:** A product is zero only when one of its factors is zero. Each bracket therefore gives a linear equation, and solving both gives both roots. The signs are negative because each bracket is set to zero, not to the number inside it.

**Answer:** x = −2 or x = −3

### w2: A rectangle is five centimetres longer than it is wide and has an area of 24 square centimetres. Find its width.

1. **Move:** Let the width be x, so the length is x + 5, and write the area equation x(x + 5) = 24.
   - **Why:** Area is width times length. Naming the width first means the length can be written from the same variable, so the equation has one unknown rather than two.
2. **Move:** Expand and rearrange: x² + 5x − 24 = 0, then factorise as (x + 8)(x − 3) = 0.
   - **Why:** The equation must equal zero before the zero product property can be used. The pair eight and negative three multiplies to negative twenty-four and adds to five, which matches the expanded form.
3. **Move:** Solve the factors: x = −8 or x = 3. Reject −8 because a width cannot be negative, so the width is 3 cm.
   - **Why:** Both values solve the algebra, but only one describes the rectangle. Checking the answer against the situation is part of solving a modelled problem, not an optional extra.

**Answer:** The width is 3 cm, so the length is 8 cm.

### w3: Use the discriminant to decide how many real roots x² − 6x + 10 = 0 has, and explain what the answer means on the graph.

1. **Move:** Write down a = 1, b = −6 and c = 10, then substitute into b² − 4ac.
   - **Why:** The discriminant only works when the equation is in the form ax² + bx + c = 0. Reading the coefficients first, with their signs, prevents substituting +6 for b and changing the sign of the whole expression.
2. **Move:** Calculate Δ = (−6)² − 4(1)(10) = 36 − 40 = −4.
   - **Why:** A negative discriminant is the square root of a negative number in the quadratic formula. No real number squares to −4, so the formula cannot produce a real root.
3. **Move:** The discriminant is −4, so there are no real roots and the parabola does not cross the x-axis; its vertex is above the axis.
   - **Why:** The sign of the discriminant counts the crossings: positive gives two, zero gives one, negative gives none. The completed square x² − 6x + 10 = (x − 3)² + 1 makes the same fact visible, because the smallest value is 1 at x = 3.

**Answer:** The discriminant is −4, so there are no real roots and the parabola does not cross the x-axis.

## Misconceptions taught

### m1

- **Belief:** If (x + 2)(x + 3) = 6, then x + 2 = 6 or x + 3 = 6.
- **Why it fails:** The zero product property works only when the product is zero. Six has many factor pairs, so a product of six does not force either bracket to equal six. The equation must be rearranged so one side is zero before the factors can be split.
- **Correction:** Move every term to one side first, expand and simplify, then factorise the expression that equals zero. Only then set each factor to zero.
- **Contrast:** wrong: (x + 2)(x + 3) = 6, so x = 4 or x = 3 · right: x² + 5x + 6 = 6 becomes x² + 5x = 0, so x(x + 5) = 0 and x = 0 or x = −5

### m2

- **Belief:** The roots of (x + 2)(x + 3) = 0 are positive two and positive three.
- **Why it fails:** The roots are the values that make each bracket zero. The bracket x plus two is zero when x is negative two, not positive two. Reading the numbers inside the brackets as the roots reverses every sign.
- **Correction:** Set each bracket equal to zero and solve the resulting small equation. The sign of the root is the opposite of the number in the bracket.
- **Contrast:** wrong: the roots are 2 and 3 · right: x + 2 = 0 gives x = −2, and x + 3 = 0 gives x = −3

### m3

- **Belief:** A quadratic always has two solutions, so an answer with one root must be incomplete.
- **Why it fails:** A repeated root is still one value, and a negative discriminant gives no real roots at all. The number of real solutions is a property of the curve, not a rule that every quadratic must produce two different numbers.
- **Correction:** Use the discriminant or the graph to decide how many real roots exist before solving. If the discriminant is zero, say there is one repeated root; if it is negative, say there are no real roots.
- **Contrast:** wrong: every quadratic has two different roots · right: x² − 4x + 4 = (x − 2)² has one repeated root, x = 2

## Guided practice

### p1

- **Prompt:** Factorise and solve x² + 7x + 12 = 0.
- **Hint:** Find two numbers that multiply to twelve and add to seven. Write the brackets first, then set each bracket to zero.
- **Answer:** (x + 3)(x + 4) = 0, so x = −3 or x = −4.
- **Feedback:** correct: Three and four multiply to twelve and add to seven, and setting each bracket to zero gives the two negative roots. · incorrect: Check both conditions: the pair must multiply to twelve and add to seven. Then remember that a bracket equal to zero gives the opposite sign for x.

### p2

- **Prompt:** Solve x² − 4x = 0.
- **Hint:** There is a common factor of x in both terms. Take it out before looking for two brackets.
- **Answer:** x(x − 4) = 0, so x = 0 or x = 4.
- **Feedback:** correct: Taking out the common factor gives a product equal to zero, so one root is zero and the other comes from x minus four equals zero. · incorrect: Do not divide both sides by x: that loses the solution x equals zero. Factorise instead, so both factors remain visible.

### p3

- **Prompt:** A ball's height in metres after t seconds is h = 12t − 5t². When does it return to the ground?
- **Hint:** The ground is h = 0. Factorise the right-hand side by taking out t, then solve both factors.
- **Answer:** t(12 − 5t) = 0, so t = 0 or t = 2.4 seconds.
- **Feedback:** correct: The two solutions are the launch time and the landing time. The question asks when it returns, so the non-zero solution is 2.4 seconds. · incorrect: Both solutions are mathematically valid, but t equals zero is the launch. The return to the ground is the other root.

### p4

- **Prompt:** Use the discriminant to decide how many real roots 2x² + 3x + 5 = 0 has. Do not solve the equation.
- **Hint:** Identify a = 2, b = 3 and c = 5. Calculate b² − 4ac and read its sign; do not take the square root.
- **Answer:** Δ = 3² − 4(2)(5) = 9 − 40 = −31. Because the discriminant is negative, there are no real roots.
- **Feedback:** correct: You used the discriminant as a count of real roots: negative means the parabola never crosses the x-axis, so no real value of x makes the expression zero. · incorrect: Check the substitution before interpreting the sign: b² = 9 and 4ac = 4 × 2 × 5 = 40, so Δ = −31. A negative discriminant means no real roots; it does not mean the roots are negative.

## Assessment

### a1 — `constructed-response`

- **Prompt:** Explain why (x + 2)(x + 3) = 0 allows you to conclude that x = −2 or x = −3, but (x + 2)(x + 3) = 6 does not allow you to conclude that x = 4 or x = 3.
- **Model answer:** Zero is special because a product of two numbers is zero only when at least one of the numbers is zero. So each bracket can be set to zero, giving x = −2 or x = −3. Six is not zero: many pairs of numbers multiply to six, so neither bracket is forced to equal six. The equation with six must be rearranged to equal zero before its factors can be split.
- **Marking criteria:** States the zero product property: a product is zero only if a factor is zero. · Applies it correctly to the equation equal to zero and obtains both negative roots. · Explains that a non-zero product does not force either factor to equal that product. · Recognises that the second equation must be rearranged to zero before factorising.

### a2 — `short-answer`

- **Prompt:** Solve x² − 7x + 10 = 0.
- **Model answer:** x = 2 or x = 5
- **Marking criteria:** Factorises as (x − 2)(x − 5) = 0. · Sets each factor to zero and gives both roots.
- **Accepted answers:** x = 2 or x = 5 · x=2 or x=5 · 2 or 5 · 2, 5

### a3 — `short-answer`

- **Prompt:** How many real roots does x² − 4x + 5 = 0 have? Use the discriminant.
- **Model answer:** no real roots
- **Marking criteria:** Substitutes a = 1, b = −4 and c = 5 into b² − 4ac. · Interprets the negative discriminant as no real roots.
- **Accepted answers:** no real roots · 0 real roots · zero real roots

### a4 — `constructed-response`

- **Prompt:** The graph of y = x² − 5x + 6 is a parabola. State its two x-intercepts, use the discriminant to confirm that it has two real roots, and give the equation of its axis of symmetry.
- **Model answer:** Factorising gives (x − 2)(x − 3), so the x-intercepts are x = 2 and x = 3. The discriminant is b² − 4ac = 25 − 24 = 1, which is positive, so there are two distinct real roots and the parabola crosses the x-axis twice. The axis of symmetry is halfway between the roots: x = (2 + 3) / 2 = 2.5.
- **Marking criteria:** Factorises or otherwise finds the two x-intercepts 2 and 3. · Calculates the discriminant as 1 and reads a positive value as two real roots. · Gives the axis of symmetry x = 2.5, halfway between the roots.

### a5 — `constructed-response`

- **Prompt:** A rectangular path is 2 metres longer than it is wide. Its area is 35 square metres. Form a quadratic equation, solve it, and state the width. Explain why one solution is rejected.
- **Model answer:** Let the width be x metres, so the length is x + 2 metres. Then x(x + 2) = 35, so x² + 2x − 35 = 0. Factorising gives (x + 7)(x − 5) = 0, so x = −7 or x = 5. A width cannot be negative, so the width is 5 m and the length is 7 m. Checking: 5 × 7 = 35 square metres.
- **Marking criteria:** Defines the width as x and writes the length as x + 2, then forms x(x + 2) = 35. · Rearranges to x² + 2x − 35 = 0 and factorises correctly as (x + 7)(x − 5). · Obtains both roots and rejects −7 with a reason about a physical width. · States the width as 5 m and checks the area.

## Transfer

### t1

- **Prompt:** A rectangular stage is three metres longer than it is wide. A safety rule says its area must be at least forty square metres. Find the smallest whole-number width that satisfies the rule, and explain why the negative root is rejected.
- **Why it transfers:** The setting is a design constraint rather than a textbook equation, and the inequality changes what counts as an acceptable answer. The learner still has to form the quadratic, solve it and interpret the roots in context.
- **Answer:** Let the width be x, so x(x + 3) is at least 40. The boundary equation x² + 3x − 40 = 0 factorises as (x + 8)(x − 5) = 0, giving x = 5 or x = −8. The smallest whole-number width that meets the rule is 5 m; the negative root is rejected because a width cannot be negative.
- **Marking:** Forms the area expression x(x + 3) and sets up the inequality or boundary equation. · Solves the quadratic correctly and obtains 5 and −8. · Rejects −8 with a reason about the physical width. · Chooses 5 as the smallest whole-number width that satisfies the area rule.

## Retrieval

- **x1 (next-day):** Factorise and solve x² + 8x + 15 = 0. — answer: (x + 3)(x + 5) = 0, so x = −3 or x = −5.
- **x2 (week-later):** What does a negative discriminant tell you about the graph of a quadratic? — answer: The parabola does not cross the x-axis, so the equation has no real roots.
- **x3 (month-later):** A rectangle has width x and length x + 4. Its area is 21. Form and solve the equation, and explain why one root is rejected. — answer: x² + 4x − 21 = 0, so (x + 7)(x − 3) = 0 and x = 3 or x = −7. The width must be positive, so x = 3 and the length is 7.

## Summary

- A quadratic's roots are where its parabola meets the x-axis; it can have two, one or no real roots.
- Factorising turns a product equal to zero into two linear equations, because a product is zero only when a factor is zero.
- Completing the square reveals the turning point; the discriminant tells you how many real roots exist.
- In a modelled problem, solve the algebra and then reject any root the situation cannot allow.

## Accessibility alternatives

- **screen-reader:** Every expression is announced in words as well as symbols, with brackets named, and the graph's roots are described as values on the x-axis.
- **dyslexia:** Each worked example follows the same three labelled moves — find the pair, write the factors, set each factor to zero — so the structure is predictable while the numbers change.
- **colour-vision:** The area model's regions are labelled with their expressions as well as shaded, so no part depends on colour.
- **motor:** The lesson requires typing or selecting, not dragging; the area model and graph are readable without interaction.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- gcse-mathematics-subject-content: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

