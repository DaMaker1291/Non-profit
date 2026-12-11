# Proportional graphs (`proportional-graphs`)

- Subject: **maths**
- Genome stage: **2**
- Genome prereqs: `proportion`, `straight-lines`
- Curriculum: GCSE Mathematics, ratio and proportion: direct and inverse proportion graphs
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 352
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Recognise a direct-proportion graph as a straight line through the origin and use its constant of proportionality.**
   - Evidence of success: For y proportional to x with y = 6 when x = 4, the learner finds k = 1.5 and predicts y = 15 when x = 10.
2. **Recognise an inverse-proportion graph as a hyperbola and use y = k/x to solve for an unknown.**
   - Evidence of success: For y inversely proportional to x with y = 6 when x = 4, the learner finds k = 24 and y = 3 when x = 8.
3. **Choose between direct and inverse models from a description of how quantities change together.**
   - Evidence of success: The learner explains that speed and time for a fixed distance are inversely proportional while cost and quantity at a fixed price are directly proportional.

## Declared prior knowledge and check

Concept ids: `proportion`, `straight-lines`

- **d1:** What does it mean for y to be directly proportional to x?
  - Expected answer: y = kx for a constant k; doubling x doubles y, and the graph is a straight line through the origin.
  - Targets: proportion
- **d2:** What is the gradient of a straight line through the origin?
  - Expected answer: The constant ratio y/x, which is the same at every point on the line.
  - Targets: straight-lines

## Introduction

**Hook:** A shop sells notebooks at a fixed price. Twice as many notebooks cost twice as much, and the graph of cost against quantity is a straight line through the origin. A car travelling a fixed distance behaves differently: twice the speed means half the time, and the graph curves toward the axes. Both are proportional relationships, but one multiplies and the other divides.

**Why it matters:** Direct and inverse proportion are often taught as two formulas without the graph. The graph is the quickest diagnostic: a straight line through the origin is direct; a curve that never touches either axis is inverse. The constant of proportionality is the bridge between the two quantities, and finding it from one pair lets every other pair be predicted. This lesson uses the graph to choose the model, then the constant to compute.

## Explanation

### Direct proportion is a constant ratio

If y is directly proportional to x, then y/x is constant. The graph is a straight line through the origin because when x is zero, y is zero. The gradient is the constant of proportionality k. Doubling x doubles y; tripling x triples y. The relationship can also be written y = kx.

A direct-proportion graph that does not pass through the origin is not direct proportion, even if it is a straight line. It may be a linear relationship with a fixed starting cost, but the ratio y/x changes. The origin is part of the definition, not a drawing detail.

### Inverse proportion is a constant product

If y is inversely proportional to x, then xy is constant. The graph is a hyperbola that approaches both axes but never touches them: as x grows, y shrinks, and as x approaches zero, y grows without bound. The constant k is the product of the two quantities, and the equation is y = k/x.

The inverse graph is not a straight line with a negative gradient. A straight line would eventually cross an axis, while the inverse curve never does. Doubling x halves y, which is a different pattern from subtracting a fixed amount. The product test is the quickest numerical check.

### Choose the model from the relationship, not the data alone

Two points can fit many models. A direct model requires the ratio to stay constant; an inverse model requires the product to stay constant. With several pairs, compute both and see which is stable. With a description, reason about the mechanism: a fixed total distance makes speed and time inverse; a fixed price makes cost and quantity direct.

The constant has units. In a direct model, k is the amount of y per unit of x. In an inverse model, k is the product of the two quantities and its units are the product of their units. Carrying the units helps distinguish a rate from a total and catches a model that has been inverted. A constant with the wrong units is a warning that the relationship has been misread, even when the arithmetic looks tidy. The units also tell you what a single unit of the constant actually represents.

## Representations

### r1 — `maths.expression`

Direct proportion has a constant ratio and a graph through the origin. The gradient is the constant of proportionality.

```text
y = kx; y/x = k
```

Caption: For y = 6 when x = 4, k = 1.5. The point (10, 15) lies on the same line because 15/10 = 1.5. The plotted points are (0, 0), (2, 3), (4, 6), (6, 9) and (10, 15).

Figure kind: scatter; caption: A straight line through the origin. Every plotted point has y/x = 1.5, so doubling x doubles y. The line would not pass through the origin if the relationship had a fixed starting cost.

### r2 — `maths.expression`

Inverse proportion has a constant product. The graph is a hyperbola and neither axis is reached.

```text
y = k/x; xy = k
```

Caption: For y = 6 when x = 4, k = 24. When x = 8, y = 3, and 8 × 3 = 24. The plotted points are (1, 24), (2, 12), (3, 8), (4, 6), (6, 4), (8, 3) and (12, 2).

Figure kind: scatter; caption: The points curve toward both axes but never reach either: as x grows, y shrinks, and the product xy stays 24. A straight decreasing line would eventually cross an axis and would not have a constant product.

### r3 — `maths.graph`

A direct graph is a straight line through the origin; an inverse graph curves toward both axes without touching them.

```text
direct: y = 1.5x; inverse: y = 24/x
```

Caption: The direct line doubles both coordinates together. The inverse curve halves the vertical coordinate when the horizontal doubles.

## Worked examples

### w1: y is directly proportional to x, and y = 6 when x = 4. Find k and y when x = 10.

1. **Move:** Write y = kx and substitute the known pair: 6 = 4k.
   - **Why:** Direct proportion means the ratio y/x is constant, so one pair is enough to find the constant.
2. **Move:** Solve k = 6/4 = 1.5.
   - **Why:** The constant is the amount of y for each unit of x. It is also the gradient of the graph.
3. **Move:** Substitute x = 10: y = 1.5 × 10 = 15.
   - **Why:** The same constant applies to every pair. The point (10, 15) lies on the line through the origin.

**Answer:** k = 1.5, and y = 15 when x = 10.

### w2: y is inversely proportional to x, and y = 6 when x = 4. Find k and y when x = 8.

1. **Move:** Write y = k/x and substitute: 6 = k/4.
   - **Why:** Inverse proportion means the product xy is constant, so the known pair gives the constant.
2. **Move:** Multiply by 4: k = 24.
   - **Why:** The constant is the product of the two quantities. It is not the ratio, which would be 1.5.
3. **Move:** Substitute x = 8: y = 24/8 = 3.
   - **Why:** Doubling x from 4 to 8 halves y from 6 to 3, which is the defining behaviour of inverse proportion.

**Answer:** k = 24, and y = 3 when x = 8.

## Misconceptions taught

### m1

- **Belief:** Any straight-line graph represents direct proportion.
- **Why it fails:** Direct proportion requires the line to pass through the origin. A line such as y = 2x + 5 is straight, but y/x changes with x and a zero input gives 5, not 0. The fixed 5 is a starting cost, not a proportional relationship.
- **Correction:** Check both the straightness and the origin. If the line does not pass through (0, 0), the relationship is linear but not directly proportional.
- **Contrast:** wrong: y = 2x + 5 is direct proportion. · right: y = 2x is direct proportion; y = 2x + 5 is only linear.

### m2

- **Belief:** Inverse proportion means y decreases as x increases, so any decreasing graph is inverse.
- **Why it fails:** A straight line with a negative gradient also decreases, but it eventually crosses the axes and does not have a constant product. Inverse proportion has a constant xy and a curved graph that approaches the axes without touching them.
- **Correction:** Test the product xy across pairs. If it stays constant, the relationship is inverse; if the difference or ratio is constant instead, it is a different model.
- **Contrast:** wrong: y = 10 − x is inverse proportion. · right: y = 10/x is inverse proportion.

## Guided practice

### p1

- **Prompt:** If y is directly proportional to x and y = 12 when x = 3, find k.
- **Hint:** Divide y by x, because direct proportion has a constant ratio.
- **Answer:** k = 12/3 = 4.
- **Feedback:** correct: You divided y by x for the constant ratio. · incorrect: Direct proportion gives k = y/x, so k = 4, not 36.

### p2

- **Prompt:** If y is inversely proportional to x and y = 8 when x = 2, find y when x = 4.
- **Hint:** Find the constant product first, then divide by the new x.
- **Answer:** k = 16, so y = 16/4 = 4.
- **Feedback:** correct: You used the constant product and halved y when x doubled. · incorrect: The constant is 2 × 8 = 16. At x = 4, y = 16/4 = 4, not 16.

### p3

- **Prompt:** A car travels a fixed 120 km. Are speed and time directly or inversely proportional? Explain.
- **Hint:** At double the speed, what happens to the time for the same distance?
- **Answer:** Inversely proportional: speed × time = 120, so doubling the speed halves the time.
- **Feedback:** correct: You identified the constant product and the halving behaviour. · incorrect: The distance is fixed, so speed and time multiply to 120. That constant product makes them inversely proportional.

## Assessment

### a1 — `short-answer`

- **Prompt:** y is directly proportional to x and y = 8 when x = 5. What is the constant of proportionality?
- **Model answer:** 1.6
- **Marking criteria:** Uses k = y/x. · Divides 8 by 5 to get 1.6.
- **Accepted answers:** 1.6 · 8/5

### a2 — `short-answer`

- **Prompt:** y is inversely proportional to x and y = 10 when x = 3. What is y when x = 5?
- **Model answer:** 6
- **Marking criteria:** Finds the constant product 30. · Divides 30 by 5 to get 6.
- **Accepted answers:** 6 · six

### a3 — `constructed-response`

- **Prompt:** Explain how the graphs of direct and inverse proportion differ, and how you would use a table of values to decide which model fits.
- **Model answer:** A direct-proportion graph is a straight line through the origin, and the ratio y/x is constant. An inverse-proportion graph is a curve that approaches both axes, and the product xy is constant. From a table, compute y/x and xy for each pair; if the ratios agree, the model is direct, and if the products agree, it is inverse.
- **Marking criteria:** Describes the direct graph as a straight line through the origin. · Describes the inverse graph as a curve with a constant product. · Uses the ratio and product tests on a table to choose the model.

## Transfer

### t1

- **Prompt:** A factory's output is directly proportional to the number of machines, and the time to complete an order is inversely proportional to the number of machines. With 6 machines, the factory produces 180 units per hour and takes 10 hours for an order. Find the output and time with 9 machines, and explain why the two answers move in opposite directions.
- **Why it transfers:** The lesson treats direct and inverse models separately. The factory combines them in one scenario, so the learner must identify which quantity is direct and which is inverse, then apply the correct constant to each.
- **Answer:** Output: 180/6 = 30 units per machine per hour, so 9 machines produce 270 units per hour. Time: 6 × 10 = 60 machine-hours, so 9 machines take 60/9 ≈ 6.67 hours. Output rises with machines because it is direct; time falls because the same total work is shared among more machines.
- **Marking:** Finds the direct constant 30 units per machine per hour. · Finds the inverse constant 60 machine-hours and divides by 9. · Explains why output increases while time decreases.

## Retrieval

- **x1 (next-day):** What does the graph of direct proportion look like? — answer: A straight line through the origin.
- **x2 (week-later):** What is constant in inverse proportion? — answer: The product of the two quantities, xy = k.
- **x3 (month-later):** How can a table distinguish direct from inverse proportion? — answer: Check whether y/x is constant (direct) or xy is constant (inverse).

## Summary

- Direct proportion has a constant ratio, y = kx, and a straight-line graph through the origin.
- Inverse proportion has a constant product, y = k/x, and a hyperbola that never touches the axes.
- A straight line with an intercept is linear but not directly proportional.
- Use the mechanism and a table of ratios/products to choose the model, then apply its constant.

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

