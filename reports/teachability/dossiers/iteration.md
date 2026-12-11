# Numerical iteration (`iteration`)

- Subject: **maths**
- Genome stage: **4**
- Genome prereqs: `quadratics`, `functions`
- Curriculum: GCSE Mathematics, algebra: iterative methods for solving equations
- Declared level: Key Stage 4, Higher
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 353
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Use a rearrangement x = g(x) to generate a sequence of approximations from a starting value.**
   - Evidence of success: Starting from x₀ = 1 with xₙ₊₁ = (xₙ + 5)/2, the learner computes x₁ = 3 and x₂ = 4.
2. **Explain what convergence means and how to recognise it from successive values.**
   - Evidence of success: The learner states that the values settle toward a limit when the differences shrink, and distinguishes that from oscillation or divergence.
3. **Use iteration to solve an equation to a stated accuracy and check the result by substitution.**
   - Evidence of success: The learner iterates to a root of x³ + x = 20 and verifies the final value in the original equation rather than only in the rearrangement.

## Declared prior knowledge and check

Concept ids: `quadratics`, `functions`

- **d1:** What is a function, and what does f(3) mean?
  - Expected answer: A function maps an input to one output; f(3) is the output when the input is 3.
  - Targets: functions
- **d2:** Why can some equations not be solved by factorising?
  - Expected answer: They may have no rational roots or no simple factorisation, so numerical methods approximate the solution instead.
  - Targets: quadratics

## Introduction

**Hook:** A calculator's solve button does not factorise every equation. It starts with a guess, evaluates a rearrangement, feeds the result back in, and repeats until the digits stop changing. The method is simple enough to do by hand for a few steps, and its behaviour reveals whether the rearrangement is stable or runs away.

**Why it matters:** Iteration is numerical problem solving rather than symbolic manipulation. The equation is rewritten as x = g(x), and the output becomes the next input. A good rearrangement converges quickly; an unstable one can oscillate or diverge even when the same root exists. This lesson uses a simple linear rearrangement to make convergence visible, then applies the idea to an equation with no neat factorisation.

## Explanation

### A rearrangement turns a root into a fixed point

If x is a solution of an equation, it satisfies x = g(x) for some rearrangement. Starting with x₀, compute x₁ = g(x₀), then x₂ = g(x₁), and so on. A fixed point of g is a value that returns itself, which is exactly a root of the original equation. The iteration is a search for that fixed point.

Different rearrangements of the same equation can behave differently. For x² − x − 2 = 0, x = (x + 2)/x is one rearrangement and x = x² − 2 is another. The first may converge from a suitable start while the second diverges. The algebra is equivalent at the root, but the iteration's stability depends on the rearrangement. Choosing a good one is part of the method, not a detail after it.

### Convergence is a shrinking gap

A sequence converges when successive values get closer to a limit. On a calculator, the digits settle: 3, 4, 4.5, 4.75, … approaches 5. The differences 1, 0.5, 0.25, 0.125 shrink by a constant factor. That factor is related to the gradient of g near the fixed point; a gradient smaller than one in magnitude usually contracts the gap.

Divergence is the opposite: the values move farther apart or grow without bound. Oscillation can persist between two values without settling. Checking several steps is therefore part of the method, not an optional extra. A single output that looks stable may be the first step of a slow drift.

### Accuracy and checking

Iteration gives an approximation, so the answer must be reported to the accuracy the question asks for. Stopping when two successive values round to the same number is a practical criterion, but the final value should be substituted into the original equation. A value that satisfies the rearrangement but not the original is either a different root or an arithmetic slip.

The starting value matters. A rearrangement can have several fixed points, and different starts can converge to different ones. A sketch or a sign change helps choose a start near the root you want. The method does not replace understanding the equation; it refines a guess. A poor start can converge to the wrong root even when the rearrangement itself is stable.

## Representations

### r1 — `maths.expression`

The iteration feeds each output back as the next input. The fixed point is the value that does not change.

```text
xₙ₊₁ = g(xₙ); at the limit, x = g(x)
```

Caption: For g(x) = (x + 5)/2 and x₀ = 1, the sequence is 1, 3, 4, 4.5, 4.75, … approaching 5.

### r2 — `maths.expression`

The equation x³ + x = 20 can be rearranged as x = cube root of 20 − x. The iteration evaluates that rearrangement repeatedly.

```text
xₙ₊₁ = ∛(20 − xₙ)
```

Caption: Starting at 2 gives about 2.621, then 2.590, then 2.592, settling near 2.59. The exact value is not a simple surd.

### r3 — `maths.graph`

A fixed point is where the graph of y = g(x) meets the line y = x. A staircase or cobweb diagram shows the convergence visually.

```text
g(x) = (x + 5)/2; fixed point at x = 5
```

Caption: The line y = x and the line y = (x + 5)/2 cross at 5. Starting at 1, each step moves toward the crossing.

## Worked examples

### w1: Use xₙ₊₁ = (xₙ + 5)/2 with x₀ = 1 to find x₁ and x₂.

1. **Move:** Substitute x₀ = 1: x₁ = (1 + 5)/2 = 3.
   - **Why:** The output of the rearrangement becomes the next input. The subscript records the step, not a power.
2. **Move:** Substitute x₁ = 3: x₂ = (3 + 5)/2 = 4.
   - **Why:** The same rule is applied to the new value. The sequence is defined recursively, so each term depends on the previous one.
3. **Move:** The values are increasing toward 5, the fixed point where x = (x + 5)/2.
   - **Why:** Solving the fixed-point equation gives x = 5. The iteration approaches it because the gap halves each step.

**Answer:** x₁ = 3 and x₂ = 4, approaching the fixed point 5.

### w2: Use xₙ₊₁ = ∛(20 − xₙ) from x₀ = 2 to find x₁ and x₂, and comment on convergence.

1. **Move:** x₁ = ∛(20 − 2) = ∛18 ≈ 2.621.
   - **Why:** Substitute the starting value into the rearrangement. The cube root is the inverse of cubing, which is why it isolates x.
2. **Move:** x₂ = ∛(20 − 2.621) = ∛17.379 ≈ 2.590.
   - **Why:** The second value uses the first approximation. The change from 2.621 to 2.590 is smaller than the first step.
3. **Move:** The values are settling near 2.59, so the iteration appears to converge to that root.
   - **Why:** Shrinking differences are the practical sign of convergence. The final value should be checked in x³ + x = 20.

**Answer:** x₁ ≈ 2.621 and x₂ ≈ 2.590, converging near 2.59.

## Misconceptions taught

### m1

- **Belief:** Any rearrangement of an equation will converge to its root.
- **Why it fails:** Convergence depends on the rearrangement's behaviour near the fixed point. Some rearrangements move away from the root or oscillate. The equation is equivalent at the root, but the iteration is a dynamical process, and different processes can have different stability.
- **Correction:** Test several steps and check whether the differences shrink. If they grow or oscillate, choose a different rearrangement or a better starting value.
- **Contrast:** wrong: The rearrangement is algebraically correct, so it must converge. · right: The rearrangement is correct at the root, but its iteration may still diverge.

### m2

- **Belief:** Two successive values that round to the same number prove the answer is exact.
- **Why it fails:** Rounding can hide a small but growing error, and a slow convergence can produce identical rounded values while the true value is still moving. The agreement is evidence of stability at the displayed precision, not a proof of exactness.
- **Correction:** Substitute the value into the original equation and state the accuracy. Continue until the change is smaller than the required tolerance, not merely invisible at the current display.
- **Contrast:** wrong: The calculator shows 2.59 twice, so 2.59 is exact. · right: The values agree to two decimal places; check the residual in the original equation.

## Guided practice

### p1

- **Prompt:** For xₙ₊₁ = (xₙ + 3)/2 with x₀ = 1, find x₁ and x₂.
- **Hint:** Substitute the previous value, not the original, at each step.
- **Answer:** x₁ = 2 and x₂ = 2.5.
- **Feedback:** correct: You fed each output back into the rule. · incorrect: x₁ = (1 + 3)/2 = 2; then x₂ = (2 + 3)/2 = 2.5. Do not reuse x₀ for the second step.

### p2

- **Prompt:** What does it mean for an iteration to converge?
- **Hint:** Look at the differences between successive values.
- **Answer:** The successive values approach a fixed limit, with the differences shrinking toward zero.
- **Feedback:** correct: You described convergence as a limit, not just a single stable-looking value. · incorrect: Convergence means the sequence settles toward a limit; the gaps between successive terms become smaller and approach zero.

### p3

- **Prompt:** Why should an iterative solution be checked in the original equation?
- **Hint:** The rearrangement can have several fixed points or an arithmetic slip.
- **Answer:** The iteration may converge to a different root or accumulate a slip; substituting into the original confirms it satisfies the equation asked.
- **Feedback:** correct: You treated the iteration as an approximation needing verification. · incorrect: A fixed point of the rearrangement should solve the original, but rounding and multiple roots mean the final value must be substituted back.

## Assessment

### a1 — `short-answer`

- **Prompt:** For xₙ₊₁ = (xₙ + 7)/2 with x₀ = 1, what is x₁?
- **Model answer:** 4
- **Marking criteria:** Substitutes x₀ = 1 into the rearrangement. · Computes (1 + 7)/2 = 4.
- **Accepted answers:** 4 · four

### a2 — `short-answer`

- **Prompt:** Using the same iteration xₙ₊₁ = (xₙ + 7)/2 and x₁ = 4, what is x₂?
- **Model answer:** 5.5
- **Marking criteria:** Uses x₁ = 4, not x₀, in the next step. · Computes (4 + 7)/2 = 5.5.
- **Accepted answers:** 5.5 · 5.50 · eleven halves · 11/2

### a3 — `constructed-response`

- **Prompt:** Explain what convergence means for an iteration and why a rearrangement can fail to converge even when it is algebraically equivalent to the original equation at the root.
- **Model answer:** Convergence means successive values approach a fixed limit, with the differences shrinking. A rearrangement has the same root, but the iteration's behaviour depends on how the function g moves a value near the root. If the gradient of g is too large in magnitude, the gap grows or oscillates instead of shrinking, so the sequence diverges even though the fixed point exists.
- **Marking criteria:** Defines convergence as approaching a limit with shrinking differences. · Distinguishes algebraic equivalence at the root from the iteration's stability. · Explains that the behaviour of the rearrangement near the root controls convergence.

### a4 — `constructed-response`

- **Prompt:** Use xₙ₊₁ = ∛(20 − xₙ) from x₀ = 2 to solve x³ + x = 20 to two decimal places. Show your successive values and check the final value in the original equation.
- **Model answer:** x₁ = ∛18 ≈ 2.621, x₂ = ∛(20 − 2.621) ≈ 2.590, x₃ ≈ 2.592. The values have settled, so x ≈ 2.59 to two decimal places. Check: 2.592³ + 2.592 ≈ 20.006, close to 20; using 2.59 gives 19.964, which is within the rounding interval. The answer satisfies the original equation to the stated accuracy.
- **Marking criteria:** Generates at least three successive values using the previous value each time. · Rounds the settled value to 2.59 and states the accuracy. · Substitutes the approximation into x³ + x and shows the residual is consistent with two-decimal-place accuracy.

## Transfer

### t1

- **Prompt:** A population model uses pₙ₊₁ = 1.8pₙ(1 − pₙ/1000). Starting from 100, compute two steps and explain whether the population appears to be settling or changing rapidly. What does this show about iteration in a non-linear model?
- **Why it transfers:** The lesson iterates a convergent linear rearrangement. The population model is non-linear and can oscillate or become chaotic, so the learner must compute carefully and interpret the sequence rather than assume convergence.
- **Answer:** p₁ = 1.8 × 100 × (1 − 0.1) = 162. p₂ = 1.8 × 162 × (1 − 0.162) = 244.4 (approximately). The population is growing quickly, not settling; two steps are not enough to identify a long-term pattern, and non-linear iterations can converge, oscillate or behave chaotically depending on the parameter.
- **Marking:** Computes p₁ = 162 and p₂ ≈ 244.4. · Observes that the values are changing rapidly rather than converging. · Explains that non-linear iteration can have several behaviours, so more steps or analysis are needed.

## Retrieval

- **x1 (next-day):** What is a fixed point of an iteration? — answer: A value x such that x = g(x), so the next value is the same.
- **x2 (week-later):** What is a practical sign that an iteration is converging? — answer: Successive values get closer and their differences shrink.
- **x3 (month-later):** Why can two rearrangements of the same equation behave differently? — answer: They define different functions g, whose behaviour near the root determines whether the iteration contracts or diverges.

## Summary

- An iteration rewrites an equation as x = g(x) and feeds each output back as the next input.
- A fixed point of g is a root of the original equation.
- Convergence means successive values approach a limit; divergence or oscillation means the rearrangement is unsuitable.
- Check the final approximation in the original equation and report it to the required accuracy.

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

