# Subtraction (`subtraction`)

- Subject: **maths**
- Genome stage: **0**
- Genome prereqs: none
- Curriculum: GCSE Mathematics, number: subtraction and written methods
- Declared level: Key Stage 2 to Key Stage 3
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 437
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Subtract one whole number from another with a written method, exchanging a ten when a column cannot be reduced.**
   - Evidence of success: The learner works out 63 minus 28 as 35 and shows the exchanged ten in the ones column, rather than reversing the digits to avoid the exchange.
2. **Say what subtraction answers, and choose between taking away and finding the difference.**
   - Evidence of success: The learner answers a 'how many left' question and a 'how far apart' question with the same calculation, and says which reading the question asked for.
3. **Check a subtraction by adding the answer back, and by estimating first.**
   - Evidence of success: The learner checks 300 minus 47 as 253 by adding 253 and 47, and rejects an answer larger than the starting amount.

## Declared prior knowledge and check

Concept ids: `place-value`, `addition`

- **d1:** In 63, what is the 6 worth and what is the 3 worth?
  - Expected answer: The 6 is worth sixty and the 3 is worth three, because of their columns.
  - Targets: place-value
- **d2:** If you take one ten apart into ones, how many ones have you made?
  - Expected answer: Ten ones, because one ten is ten ones written in one symbol.
  - Targets: place-value
- **d3:** What is 35 plus 28?
  - Expected answer: 63. The check at the end of a subtraction adds the answer back, so this fact must be available. If it is not, add the tens and ones separately with counters or a written sum, then return to the subtraction.
  - Targets: addition

## Introduction

**Hook:** A jar holds 63 marbles: 40 are red and 23 are blue. How many are not blue? That is 63 minus 23, leaving 40. How many more red than blue? That is 40 minus 23, leaving 17. Both are subtraction, but they are not the same subtraction: the first takes blue away from the whole jar, while the second compares the red and blue groups. Naming which amounts are being compared is the first decision.

**Why it matters:** Subtraction is the inverse of addition, which is why it can be checked by adding back. The written method mirrors the addition method with one new move: when a column does not hold enough to take away from, one of the next column's tens is exchanged for ten ones. Nothing is created or destroyed, and the amount is unchanged. The addition check is not an optional flourish: it assumes you can add 35 and 28, so the third opening question checks that prerequisite and gives a route to rebuild it if needed.

## Explanation

### Two questions, one calculation

Sixty-three take away twenty-three asks how much is left when the blue marbles are removed from the whole jar. The forty red marbles are found that way. The question 'how many more red than blue?' is not 63 minus 40. It compares the red group with the blue group: 40 minus 23, which is 17. The two questions use different pairs of amounts.

Both readings are subtraction because each finds a gap or a remainder, but the reading decides which amounts are the pair. 'How many left' starts from the whole and removes one part. 'How many more' starts from the larger part and removes the smaller part. That is why a 'how many more' question and a 'how many left' question can look alike and still require different subtractions; choosing the reading is the step that tells you which numbers to use.

### Exchanging is the reverse of carrying

In sixty-three minus twenty-eight, the ones column holds three and needs to lose eight. Rather than reversing the digits, one of the six tens is exchanged for ten ones: the tens column drops to five and the ones column becomes thirteen. Thirteen take away eight is five, and five tens take away two tens is three, so the answer is thirty-five.

The exchange is legal because a ten and ten ones are the same amount written differently, exactly as in addition. What changes is the form, not the total. The figure recorded above the column is a note of the exchange, so a reader can see where the extra ten came from rather than having to trust it.

When the column you need to exchange from is itself empty, the exchange has to be made one column further left first. Three hundred take away forty-seven has no tens to borrow, so a hundred becomes ten tens, and then one of those tens becomes ten ones. Doing the two exchanges in that order is what keeps the amount unchanged while making each column large enough to reduce.

### The answer is checkable, because the operation has an inverse

Because subtraction undoes addition, adding the answer back must return the number you started with. Two hundred and fifty-three plus forty-seven is three hundred, so the subtraction is correct. A check that does not return the start is not a nitpick: it is evidence that something in the working is wrong.

Estimation checks the other direction. Three hundred minus fifty is two hundred and fifty, so an answer near two hundred and fifty is the right size, and an answer of three hundred and forty-seven is impossible because taking away cannot make a number larger. Direction and size together catch nearly every slip before it reaches a reader.

## Representations

### r1 — `maths.expression`

The written subtraction, with one ten exchanged for ten ones.

```text
63 − 28 = 35
```

Caption: Thirteen ones take away eight leaves five; five tens take away two leaves three. The exchange is the only new move.

### r2 — `maths.area-model`

Base-ten blocks for sixty-three, with one rod broken into ten cubes so that eight cubes can be removed.

```text
5 tens + 13 ones  −  2 tens + 8 ones  =  3 tens + 5 ones
```

Caption: The picture shows the exchange: a rod becomes ten cubes, so the tens count falls by one and the ones count rises by ten.

### r3 — `maths.number-line`

Two ways to find the same answer on the line.

```text
28 → 35 → 63
```

Caption: Counting on from twenty-eight to sixty-three is the same as taking twenty-eight from sixty-three: subtraction measures the gap.

## Worked examples

### w1: Work out 300 minus 47.

1. **Move:** Write the numbers by column: three hundreds, zero tens, zero ones, take away four tens and seven ones.
   - **Why:** The columns have to be visible before you can see that this sum needs more than one exchange. Writing it out is how the shortage appears.
2. **Move:** The ones column cannot lose seven, and the tens column is empty, so exchange a hundred for ten tens first.
   - **Why:** An exchange can only take from a column that has something in it. Dealing with the empty tens column before the ones column is what makes the second exchange possible.
3. **Move:** Exchange one of those tens for ten ones, then subtract: ten ones minus seven is three.
   - **Why:** After the first exchange the tens column holds ten; taking one of them leaves nine tens and ten ones. Now the ones column can be reduced and the amount is still three hundred.
4. **Move:** Subtract the tens, nine minus four, and read the answer as 253.
   - **Why:** Nine tens take away four tens leaves five tens. The answer is smaller than three hundred, which is the direction the estimate demanded.

**Answer:** 253

### w2: Work out 63 minus 28, then check the answer.

1. **Move:** Exchange one ten for ten ones, so the ones column holds thirteen and the tens column holds five.
   - **Why:** Three ones cannot lose eight. Exchanging keeps the total at sixty-three while making the ones column large enough to be reduced.
2. **Move:** Subtract the ones and the tens: thirteen minus eight is five, and five minus two is three.
   - **Why:** Each column is now large enough, so the subtraction is a direct one in both columns and no further exchange is needed.
3. **Move:** Check by adding 35 and 28 to get 63, the number you started with.
   - **Why:** The check returns the number you started with, which is exactly what the inverse relationship promises. A wrong answer usually fails this step.

**Answer:** 35

## Misconceptions taught

### m1

- **Belief:** In each column, take the smaller digit from the larger one, whoever is on top.
- **Why it fails:** That rule makes the answer independent of which number is being subtracted, so 63 minus 28 and 28 minus 63 come out the same. Subtraction is not commutative: the order names which amount is being removed, and reversing it changes the answer's meaning and its sign.
- **Correction:** When a column cannot be reduced, exchange one from the next column left rather than reversing the digits. Thirteen ones minus eight is five, and the exchange leaves five tens to subtract from.
- **Contrast:** wrong: 63 − 28 = 45, by taking 3 from 8 in the ones column · right: 63 − 28 = 35, by exchanging a ten for ten ones

### m2

- **Belief:** Subtracting makes a number bigger when you count on, so an answer larger than the starting number is possible.
- **Why it fails:** Counting on is a method for finding the gap, not a second subtraction that adds. The gap between two numbers can never exceed the larger of them, so an answer bigger than the number you started with is not a near miss: it is impossible.
- **Correction:** Estimate before calculating: 300 take away about 50 is about 250, so the answer must sit below 300. If the result is larger than the start, the columns were added rather than subtracted.
- **Contrast:** wrong: 300 − 47 = 347, because 300 and 47 were combined · right: 300 − 47 = 253, which is below 300 as taking away must be

## Guided practice

### p1

- **Prompt:** Work out 52 minus 37.
- **Hint:** The ones column cannot lose seven. Decide what to exchange before subtracting anything.
- **Answer:** 15, because one ten is exchanged to make twelve ones
- **Feedback:** correct: The exchange came first, so both columns could be subtracted directly. · incorrect: Twelve ones minus seven is five, and four tens minus three is one: the answer is fifteen.

### p2

- **Prompt:** A shop has 250 boxes and sells 76. Roughly how many are left, and is 326 a possible answer?
- **Hint:** Round both numbers, then think about which direction the answer should move.
- **Answer:** About 170, so 326 is impossible: selling boxes cannot leave more than you had
- **Feedback:** correct: The estimate ruled out an answer that no subtraction could produce. · incorrect: Two hundred and fifty take away about eighty is about one hundred and seventy, not three hundred and twenty-six.

### p3

- **Prompt:** Check whether 81 minus 46 equals 35 by adding back.
- **Hint:** Add the answer to the number being subtracted.
- **Answer:** Yes: 35 plus 46 is 81, so the subtraction is correct
- **Feedback:** correct: Adding back returned the starting number, which is what the check is for. · incorrect: Thirty-five plus forty-six is eighty-one, not eighty-five: recheck the tens column.

## Assessment

### a1 — `short-answer`

- **Prompt:** Work out 400 minus 86.
- **Model answer:** 314
- **Marking criteria:** Exchanges a hundred for ten tens, then one ten for ten ones, before reducing the ones column. · Gives an answer below four hundred, as taking away must.
- **Accepted answers:** 314

### a2 — `constructed-response`

- **Prompt:** A learner works out 63 minus 28 and writes 45, explaining that they took 3 from 8 in the ones column. Explain what has gone wrong and what the correct answer is, referring to the amounts rather than to a rule.
- **Model answer:** Taking 3 from 8 has reversed the subtraction in that column, which makes the answer the same whichever number is on top, so it cannot be right. Three ones cannot lose eight, so one of the six tens is exchanged for ten ones: the tens column falls to five and the ones column becomes thirteen. Thirteen minus eight is five, five tens minus two tens is three tens, and the answer is 35. Adding 35 and 28 returns 63, which checks it.
- **Marking criteria:** Identifies that reversing the digits in a column changes which amount is being subtracted. · Describes the exchange of one ten for ten ones, with the tens count falling by one. · Gives 35 and supports it with an addition check.

### a3 — `constructed-response`

- **Prompt:** A jar has 74 red counters and 58 blue counters. (a) Write the subtraction that answers 'how many more red than blue?' (b) Solve it.
- **Model answer:** (a) 74 minus 58. The comparison starts from the red group, not from the whole. (b) 16 more red counters. Exchange one ten for ten ones: 14 minus 8 is 6, and 6 tens minus 5 tens is 1 ten, giving 16.
- **Marking criteria:** Chooses 74 minus 58, not 74 minus 16 or 132 minus 74. · Explains that the comparison uses the two groups, not the whole and one group. · Gives 16 and checks it by adding 16 and 58 to get 74.

### a4 — `constructed-response`

- **Prompt:** A learner says 402 minus 158 is 444. Explain why the answer is impossible, then give the correct answer.
- **Model answer:** Taking 158 away from 402 must leave less than 402, because an amount is being removed. 444 is larger than the starting number, so it cannot be a subtraction result here. The correct answer is 244: exchange a hundred for ten tens and one ten for ten ones, then subtract.
- **Marking criteria:** States that subtraction must reduce the starting amount when a positive amount is removed. · Rejects 444 because it is larger than 402. · Gives 244 and supports it by adding 244 and 158 to get 402.

## Transfer

### t1

- **Prompt:** Two towns are 147 km apart. A driver has covered 89 km. Work out how much of the journey remains, and explain why counting on from 89 gives the same answer as taking 89 from 147.
- **Why it transfers:** The question is phrased as remaining distance rather than as a subtraction, and it asks the learner to justify the method rather than only produce the number. Choosing the reading of the operation is the transferable act.
- **Answer:** 58 km remain. Counting on from 89 to 147 passes through 100 and then 47 more, so the gap is 58; taking 89 from 147 removes the same distance, so both methods measure the same gap.
- **Marking:** Gives 58 km. · Explains that both methods measure the gap between the two amounts. · Shows the counting-on steps or the written subtraction consistently.

## Retrieval

- **x1 (next-day):** Work out 74 minus 38. — answer: 36, because exchanging a ten makes fourteen ones and fourteen minus eight is six.
- **x2 (week-later):** What must be added to 47 to make 100? — answer: 53, because 47 plus 53 is 100.
- **x3 (month-later):** Work out 500 minus 268, and describe the exchanges you needed. — answer: 232. Exchange one hundred for ten tens, then one ten for ten ones, so the ones column can subtract eight; the answer checks because 232 plus 268 is 500.

## Summary

- Subtraction finds what is left or how far apart two amounts are; both readings use the same calculation.
- When a column cannot be reduced, exchange one from the next column left for ten of the current column.
- Subtraction is not commutative: the order names which amount is removed.
- Add the answer back to check, and estimate first to reject impossible sizes.

## Accessibility alternatives

- **screen-reader:** The exchanged column is announced with both its before and after values, so the change of form is heard rather than inferred from a floating figure.
- **dyslexia:** Columns are ruled and labelled, and the exchange is shown as a struck-through ten with ten ones written in the column beside it.
- **colour-vision:** Exchanged amounts are marked by shape and label, never by a change of colour alone.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- gcse-mathematics-subject-content: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

