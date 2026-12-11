# Quadratic graphs (`quadratic-graphs`)

- Subject: **maths**
- Genome stage: **3**
- Genome prereqs: `quadratics`, `completing-square`
- Curriculum: GCSE Mathematics, algebra and graphs: quadratic functions and their graphs
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 366
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Sketch a quadratic from its equation, identifying the direction of opening, the roots and the y-intercept.**
   - Evidence of success: For y = x² − 4x + 3, the learner factors to (x − 1)(x − 3), states the roots 1 and 3, and marks the y-intercept 3.
2. **Find the turning point by completing the square and identify the axis of symmetry.**
   - Evidence of success: The learner rewrites x² − 4x + 3 as (x − 2)² − 1 and states the vertex (2, −1) and axis x = 2.
3. **Use the discriminant to decide how many times the graph crosses the x-axis without solving the equation.**
   - Evidence of success: The learner computes b² − 4ac and distinguishes two, one or no real roots from the sign.

## Declared prior knowledge and check

Concept ids: `quadratics`, `completing-square`

- **d1:** How do you find the roots of a quadratic from its factorised form?
  - Expected answer: Set each factor equal to zero and solve; for (x − 1)(x − 3), the roots are 1 and 3.
  - Targets: quadratics
- **d2:** What is the turning point of y = (x − 2)² − 1?
  - Expected answer: The minimum is (2, −1), because the square is zero at x = 2 and the constant is −1.
  - Targets: completing-square

## Introduction

**Hook:** A ball's height follows a quadratic. The graph crosses the ground at two times, reaches a highest point halfway between them and is symmetric about that line. The equation contains all of that structure: the roots are the ground crossings, the completed square gives the highest point, and the sign of the x² coefficient says whether the curve opens up or down. No table of values is needed to sketch it.

**Why it matters:** Quadratic graphs are often plotted point by point, which produces a shape but not an explanation. The structure is faster and more reliable: factorise for roots, complete the square for the vertex, read the intercept from the constant. The axis of symmetry is halfway between the roots. This lesson connects the algebra to the picture so a sketch becomes an argument, not a decoration.

## Explanation

### The coefficient of x² decides the shape

The graph of y = ax² + bx + c is a parabola. If a is positive, it opens upward and has a minimum; if a is negative, it opens downward and has a maximum. The magnitude of a controls the width: a larger absolute value makes a narrower curve, while a fraction makes it wider. The constant c is the y-intercept because substituting x = 0 leaves c.

The roots are where y = 0, so they are the x-intercepts. A quadratic can have two, one repeated or no real roots. The discriminant b² − 4ac decides which before any solving: positive gives two, zero gives one repeated root, negative gives none. The graph's crossings and the discriminant must agree.

### Completing the square locates the vertex

Writing y = (x − h)² + k shows the vertex at (h, k). The square is zero at x = h and cannot be negative, so k is the minimum when the bracket is added and the maximum when it is subtracted. For y = x² − 4x + 3, completing the square gives (x − 2)² − 1, so the vertex is (2, −1) and the axis of symmetry is x = 2.

The axis of symmetry is halfway between the two roots when they exist. For roots 1 and 3, the midpoint is 2, matching the vertex's x-coordinate. This is a check on both calculations: if the vertex is not halfway between the roots, one of them is wrong.

### Sketch the structure, not a table of points

A useful sketch marks the roots, the y-intercept, the vertex and the direction of opening. Those four features determine the shape well enough to answer questions about where the graph is positive, negative or increasing. A table of values can fill in detail, but it should not be the source of the structure. The sketch is a summary of the algebra, so every marked point should be traceable to a calculation.

The graph also solves inequalities. If the parabola opens upward and crosses at 1 and 3, it is below the x-axis between the roots and above outside them. Reading the regions from the sketch is faster than testing many values, provided the roots and the opening direction are correct. The sketch turns an algebraic inequality into a question about which side of the axis the curve lies on.

## Representations

### r1 — `maths.expression`

Factoring gives the roots directly. The x-intercepts are the values that make each factor zero.

```text
y = x² − 4x + 3 = (x − 1)(x − 3)
```

Caption: The roots are 1 and 3. The y-intercept is 3 because substituting x = 0 gives the constant. The plotted points (0, 3), (1, 0), (2, −1), (3, 0) and (4, 3) show the U shape and the symmetry about x = 2.

Figure kind: scatter; caption: The parabola opens upward, crosses the x-axis at 1 and 3, and has its lowest plotted point at (2, −1). The points on either side of x = 2 are mirror images, which is the axis of symmetry the algebra predicts.

### r2 — `maths.expression`

Completing the square exposes the vertex. The bracket's constant gives the x-coordinate with the opposite sign, and the outside constant gives the y-coordinate.

```text
y = (x − 2)² − 1; vertex (2, −1); axis x = 2
```

Caption: The square is zero at x = 2, so the minimum value is −1. The axis of symmetry is the vertical line through the vertex.

### r3 — `maths.graph`

The discriminant counts the x-intercepts. A positive value gives two, zero gives a repeated root, and a negative value gives none.

```text
b² − 4ac for x² − 4x + 3: 16 − 12 = 4 > 0
```

Caption: A positive discriminant confirms two distinct roots, matching the crossings at 1 and 3. The sign of a tells you whether the curve opens up or down.

## Worked examples

### w1: Sketch y = x² − 4x + 3 by finding its roots, vertex and y-intercept.

1. **Move:** Factorise: y = (x − 1)(x − 3), so the roots are 1 and 3.
   - **Why:** The roots are where y = 0. A product is zero when either factor is zero, giving the two x-intercepts.
2. **Move:** The y-intercept is 3 because substituting x = 0 leaves the constant.
   - **Why:** The constant term is the value on the vertical axis. It gives a third point for the sketch.
3. **Move:** Complete the square: (x − 2)² − 1, so the vertex is (2, −1) and the axis is x = 2.
   - **Why:** The vertex lies halfway between the roots, at x = 2. The minus one is the minimum value because the square is non-negative.
4. **Move:** The roots are 1 and 3; the vertex is (2, −1); the curve opens upward.
   - **Why:** The positive x² coefficient makes the parabola open upward, so the vertex is a minimum and the arms rise on both sides.

**Answer:** Roots 1 and 3, vertex (2, −1), y-intercept 3, opening upward.

### w2: Find the roots and vertex of y = (x + 2)² − 9.

1. **Move:** Set y = 0: (x + 2)² = 9.
   - **Why:** The completed-square form isolates the square, making the roots accessible by taking both square roots.
2. **Move:** Take both roots: x + 2 = 3 or x + 2 = −3, so x = 1 or x = −5.
   - **Why:** A positive number has two square roots. Taking only the positive one would lose the left-hand crossing.
3. **Move:** The vertex is (−2, −9), because the square is zero at x = −2 and the constant is −9.
   - **Why:** The bracket's sign reverses for the x-coordinate. The outside constant is the minimum value.

**Answer:** Roots 1 and −5; vertex (−2, −9).

## Misconceptions taught

### m1

- **Belief:** The vertex of y = (x − 2)² − 1 is (−2, −1).
- **Why it fails:** The bracket is zero when x = 2, not x = −2. Substituting x = −2 gives (−4)² − 1 = 15, which is not the minimum. The sign of the x-coordinate is opposite to the sign inside the bracket.
- **Correction:** Set the bracket equal to zero and solve for x. For (x − 2)², that gives x = 2; for (x + 2)², it gives x = −2.
- **Contrast:** wrong: Vertex at (−2, −1) · right: Vertex at (2, −1)

### m2

- **Belief:** A quadratic with no real roots does not cross the x-axis, so it has no vertex.
- **Why it fails:** The vertex is a turning point, not a root. A parabola that never reaches the x-axis still has a highest or lowest point. For example, y = (x − 1)² + 4 has vertex (1, 4) and no real roots.
- **Correction:** Find the vertex from the completed-square form independently of the roots. The discriminant tells you about x-intercepts, not about the turning point.
- **Contrast:** wrong: No roots means no vertex. · right: No roots means no x-intercepts; the vertex still exists above or below the axis.

## Guided practice

### p1

- **Prompt:** Find the roots of y = x² − 5x + 6.
- **Hint:** Factorise into two brackets whose numbers multiply to 6 and add to −5.
- **Answer:** (x − 2)(x − 3), so the roots are 2 and 3.
- **Feedback:** correct: You found the factor pair and set each bracket to zero. · incorrect: The factors are (x − 2)(x − 3). The roots are 2 and 3, not −2 and −3.

### p2

- **Prompt:** Find the vertex of y = (x − 3)² + 2.
- **Hint:** The bracket is zero at the x-coordinate; the outside constant is the y-coordinate.
- **Answer:** Vertex (3, 2), a minimum.
- **Feedback:** correct: You reversed the sign inside the bracket for x and kept the outside constant. · incorrect: The bracket is zero at x = 3, and the minimum value is 2. The vertex is (3, 2), not (−3, 2).

### p3

- **Prompt:** How many times does y = x² + 2x + 5 cross the x-axis?
- **Hint:** Compute the discriminant b² − 4ac.
- **Answer:** 4 − 20 = −16 < 0, so it does not cross the x-axis.
- **Feedback:** correct: You used the discriminant's sign to count real roots. · incorrect: The discriminant is 2² − 4 × 1 × 5 = −16. A negative discriminant means no real roots, so there are no crossings.

## Assessment

### a1 — `short-answer`

- **Prompt:** What are the roots of y = x² − 7x + 12?
- **Model answer:** 3 and 4
- **Marking criteria:** Factorises as (x − 3)(x − 4). · Sets each factor to zero to get 3 and 4.
- **Accepted answers:** 3 and 4 · 3, 4 · x = 3 or x = 4 · 4 and 3

### a2 — `short-answer`

- **Prompt:** What is the vertex of y = (x + 4)² − 3?
- **Model answer:** (−4, −3)
- **Marking criteria:** Sets the bracket x + 4 equal to zero. · Reverses the sign inside the bracket for the x-coordinate and keeps −3 as the y-coordinate.
- **Accepted answers:** (-4, -3) · (−4, −3) · -4, -3 · −4, −3 · x = -4, y = -3

### a3 — `constructed-response`

- **Prompt:** Explain how the roots, vertex and y-intercept together determine the sketch of a quadratic. Use y = x² − 4x + 3 as your example.
- **Model answer:** The roots 1 and 3 are the x-intercepts. The y-intercept is 3 because substituting x = 0 leaves the constant. Completing the square gives (x − 2)² − 1, so the vertex is (2, −1) and the axis of symmetry is x = 2, halfway between the roots. The positive x² coefficient means the parabola opens upward, so the vertex is a minimum.
- **Marking criteria:** Identifies the roots as the x-intercepts. · Uses the completed-square form to locate the vertex and axis. · Uses the sign of the x² coefficient to choose the opening direction.

### a4 — `short-answer`

- **Prompt:** How many times does y = x² − 6x + 11 cross the x-axis? Use the discriminant and explain what its sign means.
- **Model answer:** The discriminant is (−6)² − 4(1)(11) = 36 − 44 = −8. It is negative, so the equation x² − 6x + 11 = 0 has no real roots and the graph does not cross the x-axis.
- **Marking criteria:** Computes b² − 4ac = −8. · Interprets a negative discriminant as no real roots. · Connects no real roots to no x-axis crossings.

## Transfer

### t1

- **Prompt:** A ball's height is h = 20t − 5t² metres after t seconds. Find when it hits the ground, its maximum height and the time of that maximum. Explain how the graph's symmetry checks the answer.
- **Why it transfers:** The lesson sketches a quadratic from its equation. The ball adds a physical domain and asks for the meaning of the roots and vertex, so the learner must interpret the algebra in context and reject a negative time.
- **Answer:** Set h = 0: 5t(4 − t) = 0, so t = 0 or t = 4. The ball hits the ground at 4 seconds. Completing the square gives 20t − 5t² = −5(t² − 4t) = −5((t − 2)² − 4) = −5(t − 2)² + 20. The vertex is (2, 20), so the maximum height is 20 m at 2 seconds, halfway between the roots.
- **Marking:** Sets the height to zero and finds the non-zero root. · Completes the square correctly and identifies the maximum height and time. · Uses the midpoint of the roots as a symmetry check.

## Retrieval

- **x1 (next-day):** What does the sign of the x² coefficient tell you about a parabola? — answer: Positive opens upward and has a minimum; negative opens downward and has a maximum.
- **x2 (week-later):** What is the axis of symmetry of y = (x − 3)² + 2? — answer: x = 3, the vertical line through the vertex.
- **x3 (month-later):** What does a negative discriminant mean for a quadratic graph? — answer: It has no real roots, so the graph does not cross the x-axis.

## Summary

- The sign of the x² coefficient decides whether the parabola opens upward or downward.
- Roots are the x-intercepts; the y-intercept is the constant term.
- Completing the square gives the vertex and the axis of symmetry.
- The discriminant counts real roots and must agree with the graph's crossings.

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

