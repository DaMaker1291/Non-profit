# Differentiation (`calculus-diff`)

- Subject: **maths**
- Genome stage: **5**
- Genome prereqs: `functions`, `indices-intro`
- Curriculum: A-level Mathematics, calculus: differentiation, gradients and stationary points
- Declared level: Key Stage 5
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 426
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Differentiate a polynomial using the power rule and evaluate the derivative at a point.**
   - Evidence of success: For y = 3x² − 4x + 1, the learner writes dy/dx = 6x − 4 and evaluates the gradient at x = 2 as 8.
2. **Find a stationary point by solving the derivative equal to zero and classify it using the second derivative or a sign change.**
   - Evidence of success: For y = 3x² − 12x + 5, the learner solves 6x − 12 = 0 to get x = 2 and identifies the point as a minimum.
3. **Use differentiation to solve an optimisation problem with a constraint.**
   - Evidence of success: For a rectangle with perimeter 20, the learner writes area in one variable, differentiates, and finds the maximum at a square of side 5.

## Declared prior knowledge and check

Concept ids: `functions`, `indices-intro`

- **d1:** What does f(2) mean for a function f?
  - Expected answer: It means the output of the function when the input is 2, not f multiplied by 2.
  - Targets: functions
- **d2:** Simplify x⁵ divided by x².
  - Expected answer: x³, because dividing powers of the same base subtracts the exponents.
  - Targets: indices-intro

## Introduction

**Hook:** A ball's height is modelled by h = 20t − 5t². Its gradient is not constant: it rises quickly, slows, stops at the top and then falls. Differentiation gives the gradient at any instant. Setting the derivative to zero finds the moment the height stops changing, which is the maximum. A graph can suggest that point; calculus proves it.

**Why it matters:** The derivative is often taught as a rule for bringing down a power. The rule is useful, but the idea is a limit: the gradient of a curve at a point is the gradient of the tangent there. This lesson connects the rule to the geometry, then uses stationary points and optimisation. The second derivative is introduced as a classification tool, not as a separate ritual.

## Explanation

### The derivative is the gradient at a point

For a straight line, the gradient is the same everywhere. For a curve, the gradient changes, so “the gradient” only makes sense at a chosen point. The derivative is the limit of the gradient between two nearby points as the gap shrinks. It gives the gradient of the tangent, which is the instantaneous rate of change.

The power rule follows from that limit. For f(x) = xⁿ, the difference quotient is ((x + h)ⁿ − xⁿ)/h. Expanding (x + h)ⁿ gives xⁿ + n xⁿ⁻¹ h plus terms containing h² and higher powers. Subtract xⁿ, divide by h, and the terms with h² still contain a factor h; letting h approach zero leaves n xⁿ⁻¹. For n = 2 the quotient is ((x + h)² − x²)/h = 2x + h, which tends to 2x. That is the derivation, not a pattern imposed on examples.

A constant term differentiates to zero because a horizontal line has zero gradient. A constant multiplier stays in front. These rules let a polynomial be differentiated term by term, which is enough for the curves in this lesson.

### Stationary points are where the gradient is zero

At a maximum or minimum, the tangent is horizontal, so the derivative is zero. Solving dy/dx = 0 gives the x-coordinates of the stationary points; substitute back into the original equation for the y-coordinate. A stationary point can also be a point of inflection, where the curve flattens but does not turn, so zero gradient alone does not prove a maximum or minimum.

The second derivative measures how the gradient itself is changing. If the second derivative is positive, the gradient is increasing and the curve is concave up, which makes the stationary point a minimum. If it is negative, the curve is concave down and the point is a maximum. If it is zero, the test is inconclusive and a sign table is needed.

### Optimisation turns a constraint into one variable

An optimisation problem usually has a quantity to maximise or minimise and a constraint linking two variables. Write the quantity in terms of one variable using the constraint, state the valid domain, differentiate and solve. For a rectangle with fixed perimeter 20, the sides are x and 10 − x, so the area is x(10 − x). Differentiating gives 10 − 2x, zero at x = 5, and the second derivative is negative, so it is a maximum.

The domain matters. A length must be positive, so x lies between 0 and 10. A stationary point outside that interval is not a valid answer. The endpoints may also be candidates in a real optimisation problem, so compare the stationary value with the boundary values rather than assuming the derivative found the best case.

## Representations

### r1 — `maths.expression`

The power rule differentiates each term of a polynomial. The exponent becomes a multiplier and then decreases by one.

```text
d/dx (axⁿ) = an x^(n−1); d/dx (constant) = 0
```

Caption: For y = 3x² − 4x + 1, the derivative is 6x − 4. The constant 1 disappears because it does not change the gradient.

### r2 — `maths.graph`

At a stationary point the tangent is horizontal. The sign of the gradient changes from positive to negative at a maximum and from negative to positive at a minimum.

```text
dy/dx = 0 at x = 2; y = 3x² − 12x + 5 has a minimum at (2, −7)
```

Caption: The second derivative is 6, which is positive, so the curve is concave up and the stationary point is a minimum.

Figure kind: scatter; caption: The curve y = 3x² − 12x + 5 falls to a lowest point at (2, −7), where the tangent is horizontal, then rises. The plotted points make the turning point visible; the second derivative confirms it is a minimum.

### r3 — `maths.expression`

A fixed perimeter turns the area into a function of one side. The constraint removes the second variable before differentiation.

```text
P = 2x + 2y = 20 ⇒ y = 10 − x; A = x(10 − x) = 10x − x²
```

Caption: Differentiating gives 10 − 2x, so x = 5 and y = 5. The maximum area is 25 square units, attained by a square.

## Worked examples

### w1: Differentiate y = 3x² − 4x + 1 and find the gradient at x = 2.

1. **Move:** Differentiate term by term: 3x² becomes 6x, −4x becomes −4, and 1 becomes 0.
   - **Why:** The power rule multiplies by the exponent and reduces it by one. A constant has zero gradient, so it disappears.
2. **Move:** Write dy/dx = 6x − 4.
   - **Why:** The derivative is a new function that gives the gradient at any x, not a single number.
3. **Move:** Substitute x = 2: 6(2) − 4 = 8.
   - **Why:** The value 8 is the gradient of the tangent at x = 2. It is positive, so the curve is rising there.

**Answer:** dy/dx = 6x − 4, and the gradient at x = 2 is 8.

### w2: Find the stationary point of y = 3x² − 12x + 5 and classify it.

1. **Move:** Differentiate: dy/dx = 6x − 12.
   - **Why:** The power rule gives 6x from 3x² and −12 from −12x; the constant 5 vanishes.
2. **Move:** Set the derivative to zero: 6x − 12 = 0, so x = 2.
   - **Why:** A stationary point has a horizontal tangent, which is exactly a zero derivative.
3. **Move:** Substitute x = 2 into the original: y = 12 − 24 + 5 = −7. The second derivative is 6 > 0, so it is a minimum.
   - **Why:** The y-coordinate belongs to the original curve, not the derivative. A positive second derivative means the gradient is increasing, so the curve turns upward.

**Answer:** The stationary point is (2, −7), a minimum.

### w3: A rectangle has perimeter 20 cm. Find the dimensions that maximise its area.

1. **Move:** Let the sides be x and y. The perimeter gives 2x + 2y = 20, so y = 10 − x.
   - **Why:** The constraint removes one variable. Without it, many rectangles share the same perimeter but have different areas.
2. **Move:** Write the area A = x(10 − x) = 10x − x², with 0 < x < 10.
   - **Why:** The domain comes from the sides being positive. A stationary point outside this interval would not describe a rectangle.
3. **Move:** Differentiate: dA/dx = 10 − 2x. Set it to zero to get x = 5, so y = 5 and A = 25.
   - **Why:** The second derivative is −2, which is negative, so the stationary point is a maximum. The square gives the largest area for this perimeter.

**Answer:** The maximum area is 25 cm² for a 5 cm by 5 cm square.

## Misconceptions taught

### m1

- **Belief:** The derivative of 3x² is 3x, because the 2 is removed.
- **Why it fails:** The power rule multiplies by the exponent before reducing it: 3x² becomes 2 × 3x = 6x. Dropping the factor of 2 underestimates the gradient by half. At x = 1 the correct derivative is 6, not 3.
- **Correction:** Bring the exponent down as a multiplier, then subtract one from the exponent. Check the coefficient before simplifying.
- **Contrast:** wrong: d/dx(3x²) = 3x · right: d/dx(3x²) = 6x

### m2

- **Belief:** Every point where the derivative is zero is a maximum or minimum.
- **Why it fails:** A point of inflection can also have zero gradient, such as y = x³ at x = 0. The curve flattens there but continues in the same direction. Zero gradient is necessary for a turning point, not sufficient.
- **Correction:** Check the second derivative or the sign of the gradient on both sides. A sign change identifies a turn; no sign change indicates an inflection.
- **Contrast:** wrong: dy/dx = 0, so it must be a minimum. · right: dy/dx = 0, so it is stationary; check the second derivative or sign change to classify it.

## Guided practice

### p1

- **Prompt:** Differentiate y = 5x³ − 2x + 7.
- **Hint:** Apply the power rule to each term; the constant disappears.
- **Answer:** dy/dx = 15x² − 2.
- **Feedback:** correct: You multiplied by each exponent and reduced it by one. · incorrect: 5x³ becomes 15x², −2x becomes −2, and 7 becomes 0. The derivative is 15x² − 2.

### p2

- **Prompt:** Find the stationary point of y = x² − 6x + 4.
- **Hint:** Differentiate, set to zero, then substitute back for y.
- **Answer:** dy/dx = 2x − 6 = 0 gives x = 3; y = 9 − 18 + 4 = −5, so (3, −5).
- **Feedback:** correct: You found the x-coordinate from the derivative and the y from the original. · incorrect: The derivative gives x = 3; the y-coordinate comes from the original equation, giving −5. The point is (3, −5).

### p3

- **Prompt:** A rectangle has perimeter 24 cm. Write its area as a function of one side and find the maximum.
- **Hint:** If the sides are x and 12 − x, the area is x(12 − x).
- **Answer:** A = 12x − x², dA/dx = 12 − 2x = 0 gives x = 6, so the maximum area is 36 cm².
- **Feedback:** correct: You used the perimeter to eliminate one variable before differentiating. · incorrect: The sides are x and 12 − x, so A = 12x − x². The derivative gives x = 6 and A = 36 cm².

## Assessment

### a1 — `short-answer`

- **Prompt:** For y = 2x³ − 5x² + x, what is the gradient at x = 2?
- **Model answer:** 5
- **Marking criteria:** Differentiates to 6x² − 10x + 1. · Substitutes x = 2 to get 24 − 20 + 1 = 5.
- **Accepted answers:** 5 · five

### a2 — `short-answer`

- **Prompt:** At what x-coordinate is the stationary point of y = x² − 8x + 3?
- **Model answer:** 4
- **Marking criteria:** Differentiates to 2x − 8. · Solves 2x − 8 = 0 to get x = 4.
- **Accepted answers:** 4 · four · x = 4

### a3 — `constructed-response`

- **Prompt:** Explain why a zero derivative locates a stationary point but does not by itself prove a maximum or minimum. Use y = x³ at x = 0 as an example.
- **Model answer:** A zero derivative means the tangent is horizontal, which happens at maxima, minima and points of inflection. For y = x³, dy/dx = 3x², which is zero at x = 0, but the gradient is positive on both sides, so the curve does not turn. The second derivative is also zero there, so a sign table is needed; the point is an inflection, not an extremum.
- **Marking criteria:** Defines a stationary point as one with zero gradient. · Explains that a point of inflection can also have zero gradient. · Uses y = x³ to show no sign change and classifies it as an inflection.

### a4 — `short-answer`

- **Prompt:** A rectangle has perimeter 16 cm. What is its maximum possible area in cm²?
- **Model answer:** 16
- **Marking criteria:** Writes the sides as x and 8 − x, so the area is x(8 − x). · Differentiates to 8 − 2x, solves x = 4, and computes 4 × 4 = 16 cm².
- **Accepted answers:** 16 · 16 cm² · 16 square centimetres

## Transfer

### t1

- **Prompt:** A farmer has 60 m of fencing to enclose a rectangular pen against an existing straight wall, so only three sides need fencing. Find the dimensions that maximise the area and compare the result with a four-sided pen of the same perimeter. Explain why the answers differ.
- **Why it transfers:** The lesson optimises a rectangle with a fixed perimeter. The wall removes one side from the constraint, so the learner must rebuild the area function and interpret a different domain rather than reuse the earlier answer.
- **Answer:** Let the two sides perpendicular to the wall be x and the side parallel be 60 − 2x. Area = x(60 − 2x) = 60x − 2x². dA/dx = 60 − 4x = 0 gives x = 15, so the parallel side is 30 m and the maximum area is 450 m². A four-sided pen with 60 m has a maximum square of 15 m by 15 m, area 225 m². The wall allows the same fencing to cover twice the area because one side is free.
- **Marking:** Uses only three fenced sides in the constraint. · Differentiates the correct area function and finds 15 m by 30 m. · Compares 450 m² with the four-sided maximum and explains the wall's effect.

## Retrieval

- **x1 (next-day):** Differentiate x⁴. — answer: 4x³.
- **x2 (week-later):** What does a positive second derivative tell you about a stationary point? — answer: The gradient is increasing, so the curve is concave up and the point is a local minimum.
- **x3 (month-later):** Why does a constant term disappear when differentiating? — answer: A constant shifts the graph vertically without changing its gradient, so its rate of change is zero.

## Summary

- The derivative is the gradient of the tangent at a point, not the gradient of the whole curve.
- The power rule multiplies by the exponent and reduces it by one; constants differentiate to zero.
- A stationary point has zero gradient; classify it with the second derivative or a sign change.
- Optimisation uses the constraint to write the quantity in one variable, then differentiates within the valid domain.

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

