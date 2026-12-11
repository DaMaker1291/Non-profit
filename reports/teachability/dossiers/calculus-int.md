# Integration (`calculus-int`)

- Subject: **maths**
- Genome stage: **5**
- Genome prereqs: `calculus-diff`
- Curriculum: A-level Mathematics, calculus: integration and areas under curves
- Declared level: Key Stage 5
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 422
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Integrate a polynomial using the reverse power rule and include the constant of integration.**
   - Evidence of success: The learner integrates 3x² + 2x to x³ + x² + C and explains why the constant cannot be recovered from the derivative alone.
2. **Evaluate a definite integral by subtracting the antiderivative at the lower limit from its value at the upper limit.**
   - Evidence of success: The learner evaluates the integral of 3x² from 1 to 3 as 26, showing the substitution at both limits.
3. **Interpret a definite integral as accumulated change and distinguish it from the gradient found by differentiation.**
   - Evidence of success: For a velocity function, the learner explains that the area under the graph gives displacement while the gradient gives acceleration.

## Declared prior knowledge and check

Concept ids: `calculus-diff`

- **d1:** Differentiate x³ + x² + 7.
  - Expected answer: 3x² + 2x; the constant 7 disappears because it does not change the gradient.
  - Targets: calculus-diff
- **d2:** What is the gradient of y = x² at x = 3?
  - Expected answer: Differentiate to get 2x, then substitute x = 3: the gradient is 6.
  - Targets: calculus-diff

## Introduction

**Hook:** A car's speedometer gives velocity at each instant. To find how far it travelled, you need the accumulation of those velocities over time, not the velocity at one moment. Integration adds infinitely many thin slices of rate times time. Differentiation goes the other way: it turns a total back into a rate. The two operations are inverse in a precise sense, and the definite integral makes that inverse useful for area and displacement.

**Why it matters:** Integration is often taught as “add one to the power and divide”, which is a rule without a meaning. The meaning is accumulation: a rate multiplied by a small interval gives a small amount, and the integral sums those amounts as the interval shrinks. The constant of integration appears because many functions share the same derivative; the definite integral removes the ambiguity by subtracting two values.

## Explanation

### Integration reverses the power rule

Differentiation turns xⁿ into n x to the power n − 1. Reversing it means raising the power by one and dividing by the new power: the integral of xⁿ is x to the power n + 1 divided by n + 1, provided n is not −1. A constant multiplier stays in front, and a sum is integrated term by term. The rule is a search for a function whose derivative is the integrand.

The reverse is not unique. x², x² + 3 and x² − 100 all differentiate to 2x, because a constant has zero derivative. The indefinite integral therefore includes + C. The constant is not decoration; it represents the family of functions that differ only by a vertical shift. A definite integral removes it because the same C is subtracted at both limits.

### A definite integral is a difference of boundary values

To evaluate the integral from a to b, find an antiderivative F, then compute F(b) − F(a). The notation with limits is a instruction to subtract, not a multiplication. The result is a number, not a function, and its units are the units of the integrand multiplied by the units of x. For a velocity in metres per second integrated over seconds, the result is metres.

The fundamental theorem explains why area and antiderivatives are the same idea. Let A(x) be the accumulated area from a to x. Increasing x by a small amount h adds a thin strip of height about f(x) and width h, so A(x + h) − A(x) ≈ f(x)h. Divide by h and let h shrink: the derivative of A is f(x). That is, the accumulation function is an antiderivative of the height function. The definite integral from a to b is therefore A(b) − A(a): the total accumulation is the antiderivative's change across the interval. This is the bridge between the two halves of calculus, not a coincidence of notation.

### Signed area and context need interpretation

A definite integral counts area below the x-axis as negative. That is useful for displacement, where moving backwards should cancel moving forwards, but it is not the same as total distance. For total distance, integrate the absolute value or split the interval at the crossings. The mathematical answer and the physical question can differ by a sign.

The constant of integration and the limits both matter in modelling. An initial condition selects one member of the family: if the amount is 500 at time zero, substitute to find C. A definite integral answers a question about a specific interval. Mixing the two — adding C to a definite integral — is a sign that the role of the constant has been misunderstood.

## Representations

### r1 — `maths.expression`

The reverse power rule raises the exponent by one and divides by the new exponent. The constant C records the vertical shift that differentiation loses.

```text
∫ xⁿ dx = x^(n+1)/(n+1) + C, for n ≠ −1
```

Caption: The integral of 3x² is x³ + C because the derivative of x³ is 3x². The constant can be any real number.

### r2 — `maths.expression`

A definite integral is the antiderivative evaluated at the upper limit minus the same antiderivative at the lower limit.

```text
∫₀² 3x² dx = [x³]₀² = 8 − 0 = 8
```

Caption: The square brackets mean evaluate at 2 and at 0, then subtract. The constant cancels, so a definite integral is a single number.

### r3 — `maths.graph`

The definite integral measures signed area between the curve and the x-axis. Area below the axis counts as negative, which is why displacement can be smaller than distance.

```text
velocity v = 3t²; displacement from t = 0 to 4 is ∫₀⁴ 3t² dt = 64
```

Caption: The area under the velocity graph is 64 metres. The gradient of the velocity graph at a point would instead give acceleration.

Figure kind: scatter; caption: The points lie on v = 3t². The area beneath them from t = 0 to 4 is the displacement, 64 m; the gradient at a point is the acceleration, not the distance.

## Worked examples

### w1: Find the indefinite integral of 3x² + 2x with respect to x.

1. **Move:** Integrate 3x²: raise the power to 3 and divide by 3, giving x³.
   - **Why:** The reverse power rule must produce a function whose derivative is 3x². The derivative of x³ is 3x², so the coefficient cancels.
2. **Move:** Integrate 2x: raise the power to 2 and divide by 2, giving x².
   - **Why:** The same rule applies term by term. The derivative of x² is 2x, which recovers the original term.
3. **Move:** Add the constant: x³ + x² + C.
   - **Why:** Every constant has zero derivative, so the antiderivative is a family. The C records the information differentiation removed.

**Answer:** x³ + x² + C.

### w2: Evaluate the definite integral of 3x² from x = 1 to x = 3.

1. **Move:** Find an antiderivative: x³.
   - **Why:** The derivative of x³ is 3x², so x³ is the function whose accumulated change we need.
2. **Move:** Evaluate at the upper limit: 3³ = 27.
   - **Why:** The upper limit gives the accumulation up to x = 3, measured from the same fixed starting point used below.
3. **Move:** Evaluate at the lower limit: 1³ = 1, then subtract to get 26.
   - **Why:** Subtracting removes the accumulation before x = 1. A lower limit of zero would hide this subtraction because its antiderivative is also zero.

**Answer:** The definite integral is 26.

## Misconceptions taught

### m1

- **Belief:** The integral of x² is x³, because you add one to the power.
- **Why it fails:** Raising the power is only half the rule. The derivative of x³ is 3x², which is three times too large, so the antiderivative must be divided by 3. Differentiating the candidate is the check that catches the missing denominator.
- **Correction:** Raise the power and divide by the new power. Differentiate the result to confirm it returns the integrand, and include C for an indefinite integral.
- **Contrast:** wrong: ∫ x² dx = x³ + C · right: ∫ x² dx = x³/3 + C

### m2

- **Belief:** A definite integral and an indefinite integral are the same calculation with extra numbers.
- **Why it fails:** An indefinite integral is a family of functions and needs + C. A definite integral is a single number obtained by subtracting boundary values, and the constant cancels. Adding C to a definite answer is meaningless because the result is not a function.
- **Correction:** Decide which question is being asked: a family of antiderivatives or an accumulated amount over an interval. Use + C only for the family.
- **Contrast:** wrong: ∫₀² 2x dx = x² + C = 4 + C · right: ∫₀² 2x dx = [x²]₀² = 4

## Guided practice

### p1

- **Prompt:** Find the indefinite integral of 4x³.
- **Hint:** Raise the power to 4 and divide by 4, then add C.
- **Answer:** x⁴ + C.
- **Feedback:** correct: You reversed the power rule and included the constant. · incorrect: The new power is 4 and the coefficient 4 divides by 4, leaving x⁴. Do not forget + C.

### p2

- **Prompt:** Evaluate the definite integral of 2x from x = 1 to x = 3.
- **Hint:** An antiderivative is x²; evaluate at 3 and at 1 and subtract.
- **Answer:** 3² − 1² = 9 − 1 = 8.
- **Feedback:** correct: You subtracted the lower-limit value from the upper-limit value. · incorrect: The antiderivative is x², so the value is 9 − 1 = 8. Subtracting in the wrong order gives −8, which would reverse the interval.

### p3

- **Prompt:** A velocity is v = 3t² m/s. What is the displacement from t = 0 to t = 4?
- **Hint:** Integrate 3t² to get t³, then evaluate from 0 to 4.
- **Answer:** ∫₀⁴ 3t² dt = [t³]₀⁴ = 64 m.
- **Feedback:** correct: You integrated the rate and attached the unit of displacement. · incorrect: The antiderivative of 3t² is t³. Evaluating from 0 to 4 gives 64, and the unit is metres because velocity times time is displacement.

## Assessment

### a1 — `short-answer`

- **Prompt:** What is the definite integral of 4x from x = 1 to x = 2?
- **Model answer:** 6
- **Marking criteria:** Uses 2x² as the antiderivative. · Evaluates 2(2²) − 2(1²) = 8 − 2 = 6.
- **Accepted answers:** 6 · six

### a2 — `short-answer`

- **Prompt:** What is the indefinite integral of 6x² − 2x? Include the constant.
- **Model answer:** 2x³ − x² + C
- **Marking criteria:** Raises each power by one and divides by the new power. · Includes the constant of integration.
- **Accepted answers:** 2x³ - x² + C · 2x^3 - x^2 + C · 2x³−x²+C · 2x^3-x^2+c

### a3 — `constructed-response`

- **Prompt:** Explain why an indefinite integral needs a constant of integration but a definite integral does not. Use one example of each.
- **Model answer:** Differentiating x², x² + 3 and x² − 10 all give 2x, so the antiderivative is a family x² + C. A definite integral subtracts the antiderivative at the lower limit from its value at the upper limit, so the same C appears in both terms and cancels. For example, the integral of 2x from 0 to 3 is 9, not 9 + C.
- **Marking criteria:** Explains that many functions share the same derivative because constants vanish. · Shows the same constant cancelling in a definite integral. · Gives a correct numerical example of the definite integral.

### a4 — `constructed-response`

- **Prompt:** A velocity v(t) is measured in metres per second. Explain what ∫₀⁴ v(t) dt represents, including its units, and why differentiating v gives a different quantity.
- **Model answer:** The definite integral accumulates velocity over the interval from t = 0 to t = 4. Velocity multiplied by time gives displacement, so the integral is the displacement in metres; if the velocity is negative, the integral counts that part as negative displacement. Differentiating v gives the rate of change of velocity, which is acceleration in metres per second squared. Integration accumulates a rate into a total over an interval, while differentiation turns a quantity into its instantaneous rate of change.
- **Marking criteria:** Identifies the integral as accumulated displacement, not velocity at one instant. · States the unit as metres and distinguishes signed displacement from total distance. · Explains that differentiating velocity gives acceleration, with the correct unit.

## Transfer

### t1

- **Prompt:** A factory's rate of production is modelled by r(t) = 120 − 6t items per hour for 0 ≤ t ≤ 15. Find the total production in the first 10 hours and explain why the integral of the rate, not the rate at t = 10, answers the question.
- **Why it transfers:** The lesson integrates polynomial rates. The factory adds a linear decreasing rate and a time interval, so the learner must interpret the integral as accumulated output and evaluate a definite integral rather than substitute one time.
- **Answer:** Total production = ∫₀¹⁰ (120 − 6t) dt = [120t − 3t²]₀¹⁰ = 1200 − 300 = 900 items. The rate at t = 10 is 60 items per hour, which is an instantaneous speed, not a total. The integral adds the varying rate over the whole interval.
- **Marking:** Sets up the definite integral of the rate over 0 to 10. · Evaluates the antiderivative at both limits to get 900 items. · Distinguishes an instantaneous rate from accumulated production.

## Retrieval

- **x1 (next-day):** What is the integral of x³? — answer: x⁴/4 + C.
- **x2 (week-later):** What does a definite integral compute? — answer: The accumulated change, or signed area, between the two limits; it is a number, not a family of functions.
- **x3 (month-later):** Why can the constant of integration not be recovered from a derivative? — answer: A constant has zero derivative, so every vertical shift of an antiderivative has the same derivative.

## Summary

- Integration reverses differentiation; the reverse power rule raises the exponent and divides by the new one.
- An indefinite integral is a family and needs + C; a definite integral is a number and the constant cancels.
- A definite integral accumulates a rate over an interval and counts area below the axis as negative.
- Differentiate an antiderivative to check it, and attach the units of rate times the input.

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

