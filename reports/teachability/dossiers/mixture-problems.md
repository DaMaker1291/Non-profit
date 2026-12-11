# Word problems & modelling (`mixture-problems`)

- Subject: **maths**
- Genome stage: **2**
- Genome prereqs: `linear-equations`, `ratio`
- Curriculum: GCSE Mathematics, algebra: forming and solving equations from word problems
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 351
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Define an unknown in words and translate each phrase of a problem into an operation before solving.**
   - Evidence of success: For “three more than twice a number is 17”, the learner writes 2x + 3 = 17 and states that x is the number, not the answer.
2. **Solve a mixture problem by expressing the amount of a component before and after a change.**
   - Evidence of success: The learner sets up 6 + x = 0.5(20 + x) for 20 litres of 30% juice with x litres of pure juice added, and solves x = 8.
3. **Check a solution against the original story and reject a value that is impossible in context.**
   - Evidence of success: The learner substitutes the value back into the sentence and rejects a negative length or a fractional number of people.

## Declared prior knowledge and check

Concept ids: `linear-equations`, `ratio`

- **d1:** Solve 3x + 5 = 20.
  - Expected answer: Subtract 5 from both sides to get 3x = 15, then divide by 3 to get x = 5.
  - Targets: linear-equations
- **d2:** What does a ratio of 2 : 3 tell you about two amounts?
  - Expected answer: For every 2 parts of the first amount there are 3 parts of the second; the total has 5 equal parts.
  - Targets: ratio

## Introduction

**Hook:** A café mixes 20 litres of juice that is 30% concentrate with x litres of pure concentrate. The new mixture is 50% concentrate. The story contains no equation, but the sentence “the amount of concentrate is half the new total” is an equation waiting to be written. The difficulty is not the algebra; it is deciding what x means and which quantities must balance.

**Why it matters:** Word problems fail for a predictable reason: the learner starts manipulating numbers before defining the unknown. This lesson makes the translation explicit. It names the variable, writes the amount of the important component in the old and new mixture, and only then solves. The final step returns to the story, because an algebraically correct value can still be a nonsensical amount.

## Explanation

### Define the unknown before writing symbols

“Three more than twice a number is 17” contains three operations in a fixed order: double the number, add three, and the result is 17. Writing 2x + 3 = 17 preserves that order. Writing 2(x + 3) = 17 doubles the wrong quantity. The variable should be defined in words first — “let x be the number” — so the expression can be checked against the sentence.

The equals sign marks a relationship, not a command to calculate. Everything to the left describes one quantity, everything to the right another, and the equation says they are the same. That is why the same problem can produce different-looking correct equations; they are different descriptions of the same balance.

### Mixtures are conserved quantities

In a mixture problem, track the component that is being changed. If 20 litres is 30% concentrate, it contains 6 litres of concentrate. Adding x litres of pure concentrate adds x to both the concentrate and the total. The new concentration is (6 + x) / (20 + x). Setting that equal to 0.5 gives an equation about the final state, not about the amount added.

Percentages must be converted to amounts before they can be added. Adding 30% and 50% as if they were ordinary numbers ignores the different volumes. The component equation — concentrate before plus concentrate added equals concentrate after — is the reliable structure. The same idea handles alloy, salt and paint mixtures.

### The answer must survive the story

A solution can satisfy the equation and still be impossible. A negative time, a negative length or 2.5 people cannot be the answer to a real question. Substituting back into the original sentence is the check: does the resulting statement make sense, and does it answer what was asked rather than only the variable?

Sometimes the equation gives two solutions and the context selects one. A quadratic model of a thrown object may have a negative time root; the positive root is the physical one. Rejecting a root is not ignoring mathematics; it is applying the domain the story supplies. Writing the domain down before solving makes that choice deliberate rather than an afterthought, and it stops a plausible-looking number from being reported as a real quantity.

## Representations

### r1 — `maths.expression`

The sentence is translated operation by operation. The variable is the number, and the left side is the result of doubling it and adding three.

```text
2x + 3 = 17
```

Caption: Solving gives x = 7. The answer to the question “what is the number?” is 7, not 17.

### r2 — `maths.expression`

The mixture equation balances the concentrate. The left side is the amount after adding x litres of pure juice; the right side is half of the new total.

```text
6 + x = 0.5(20 + x)
```

Caption: Solving gives x = 8 litres. Substituting back gives 14 litres of concentrate in 28 litres, which is 50%.

### r3 — `maths.expression`

A work-rate problem adds rates, not times. If one painter finishes in 4 hours and another in 6, their combined rate is the sum of the fractions of the job done per hour.

```text
1/4 + 1/6 = 5/12 job per hour, so the time is 12/5 = 2.4 hours
```

Caption: Adding 4 and 6 would give 10 hours, which is longer than either painter alone. Rates add; times do not.

## Worked examples

### w1: Three more than twice a number is 17. Find the number and check it in the original sentence.

1. **Move:** Let x be the number, then twice the number is 2x and three more is 2x + 3.
   - **Why:** The order of operations in the sentence is double first, then add. The expression must preserve that order.
2. **Move:** Set 2x + 3 = 17, subtract 3 to get 2x = 14, then divide by 2.
   - **Why:** The equation is a balance. Subtracting the same amount from both sides isolates the term containing x.
3. **Move:** x = 7. Check: twice 7 is 14, and three more is 17.
   - **Why:** The check substitutes back into the original words, not just the simplified equation. It confirms both the value and the translation.

**Answer:** The number is 7.

### w2: Twenty litres of juice is 30% concentrate. How much pure concentrate must be added to make the mixture 50% concentrate?

1. **Move:** The original concentrate is 30% of 20, which is 6 litres. Let x be the litres of pure concentrate added.
   - **Why:** The component is measured in litres, not percentage points. Defining x as litres keeps the units consistent.
2. **Move:** After adding, concentrate is 6 + x and total volume is 20 + x, so 6 + x = 0.5(20 + x).
   - **Why:** The new concentration is the new concentrate divided by the new total. Setting it to 50% gives the equation.
3. **Move:** Solve: 6 + x = 10 + 0.5x, so 0.5x = 4 and x = 8 litres.
   - **Why:** Subtracting 0.5x from both sides collects the variable. The result is positive and smaller than the original volume, which is plausible.
4. **Move:** Check: 6 + 8 = 14 litres of concentrate in 28 litres total, which is 50%.
   - **Why:** The check uses the new totals, not the old concentration. It confirms the answer satisfies the final state described in the question.

**Answer:** 8 litres of pure concentrate.

## Misconceptions taught

### m1

- **Belief:** “Three more than twice a number” means 2(x + 3).
- **Why it fails:** 2(x + 3) doubles the number and also doubles the three, giving 2x + 6. The sentence says double the number first, then add three, which is 2x + 3. At x = 7 the two expressions give 17 and 20, so the difference is visible.
- **Correction:** Translate the sentence in the order it is written, then test with a small value. If the expression gives a different result from the words, the grouping is wrong.
- **Contrast:** wrong: 2(x + 3) = 17 · right: 2x + 3 = 17

### m2

- **Belief:** Adding 20 litres of 30% juice to 20 litres of 50% juice gives 80% juice.
- **Why it fails:** Percentages are not amounts that can be added directly. The first container has 6 litres of concentrate and the second has 10; together they have 16 litres in 40 litres, which is 40%, not 80%. The concentration of a mixture lies between the concentrations mixed, never above both.
- **Correction:** Convert each percentage to an amount using its own total, add the amounts and the totals separately, then divide. Check that the result lies between the two starting concentrations.
- **Contrast:** wrong: 30% + 50% = 80% · right: 6 + 10 = 16 litres in 40, so the mixture is 40%

## Guided practice

### p1

- **Prompt:** Five less than three times a number is 16. Write an equation and solve it.
- **Hint:** Triple the number first, then subtract five.
- **Answer:** 3x − 5 = 16, so 3x = 21 and x = 7.
- **Feedback:** correct: You preserved the order: multiply first, then subtract. · incorrect: The expression is 3x − 5, not 3(x − 5). Adding 5 gives 3x = 21, so x = 7.

### p2

- **Prompt:** Ten litres of paint is 20% white. How much pure white paint must be added to make it 50% white?
- **Hint:** The original white is 2 litres. After adding x, white is 2 + x and total is 10 + x.
- **Answer:** 2 + x = 0.5(10 + x), so 2 + x = 5 + 0.5x and x = 6 litres.
- **Feedback:** correct: You balanced the white component against half the new total. · incorrect: The equation is 2 + x = 0.5(10 + x). Solving gives 0.5x = 3, so x = 6 litres, not 8.

### p3

- **Prompt:** One painter takes 4 hours and another takes 6 hours. How long do they take together?
- **Hint:** Add their rates as fractions of the job per hour, then take the reciprocal.
- **Answer:** 1/4 + 1/6 = 5/12 job per hour, so the time is 12/5 = 2.4 hours.
- **Feedback:** correct: You added rates and converted back to time. · incorrect: Adding 4 and 6 gives 10 hours, which is slower than either painter. Rates add: 1/4 + 1/6 = 5/12, so the job takes 12/5 hours.

## Assessment

### a1 — `short-answer`

- **Prompt:** A 15% salt solution has a total volume of 24 litres. How many litres of pure salt must be added to make the mixture 25% salt?
- **Model answer:** 3.2
- **Marking criteria:** Finds the original salt as 15% of 24 = 3.6 litres. · Solves 3.6 + x = 0.25(24 + x) to get x = 3.2 litres.
- **Accepted answers:** 3.2 · 3.2 litres · 16/5

### a2 — `short-answer`

- **Prompt:** A number is multiplied by four, then seven is subtracted. The result is 29. Find the number.
- **Model answer:** 9
- **Marking criteria:** Forms 4x − 7 = 29, preserving the order of the operations. · Adds 7 and divides by 4 to get x = 9.
- **Accepted answers:** 9 · nine

### a3 — `constructed-response`

- **Prompt:** Explain why you must convert percentages to amounts before solving a mixture problem, and why the final answer must be checked against the story rather than only the equation.
- **Model answer:** A percentage is a fraction of a particular total, so 30% of 20 litres is 6 litres while 30% of 50 litres is 15 litres. Adding percentages directly ignores the different totals. After solving, substitute back into the original quantities: the new concentration must lie between the starting concentrations, and a negative or oversized amount is impossible even if it satisfies the algebra.
- **Marking criteria:** Explains that a percentage depends on the total it is taken from. · Converts each percentage to an amount before combining. · Checks the solution's size and meaning in the original context.

## Transfer

### t1

- **Prompt:** A school buys 120 tickets for a trip. Adult tickets cost £9 and child tickets cost £5. The total cost is £760. Find the number of adult and child tickets, and explain why the answer must be checked for whole-number counts.
- **Why it transfers:** The lesson models one unknown and one mixture. The ticket problem has two unknowns and two constraints, so the learner must define both variables and use both the count and the cost equations.
- **Answer:** Let a be adult tickets and c child tickets. Then a + c = 120 and 9a + 5c = 760. Substituting c = 120 − a gives 9a + 600 − 5a = 760, so 4a = 160 and a = 40; c = 80. Both are whole numbers and non-negative, so the solution is valid.
- **Marking:** Defines two variables and writes both the count and cost equations. · Solves the system and gets 40 adults and 80 children. · Checks that both values are non-negative whole numbers.

## Retrieval

- **x1 (next-day):** Translate “five less than three times a number” into an expression. — answer: 3x − 5, because the multiplication happens before the subtraction.
- **x2 (week-later):** Why do work rates add rather than times? — answer: Each rate is a fraction of the job done per hour; together they complete the sum of those fractions each hour, so the combined time is the reciprocal.
- **x3 (month-later):** Give one example of an algebraic solution that must be rejected in context. — answer: A negative time or a fractional number of people, because the story's domain requires non-negative or whole values.

## Summary

- Define the unknown in words before writing an expression, and preserve the order of operations in the sentence.
- In a mixture, convert percentages to amounts and balance the component before and after the change.
- Rates add; times do not. The combined time is the reciprocal of the sum of the rates.
- Check the solution in the original story and reject values outside the context's domain.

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

