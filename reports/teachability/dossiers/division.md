# Division (`division`)

- Subject: **maths**
- Genome stage: **0**
- Genome prereqs: none
- Curriculum: GCSE Mathematics, number: division, remainders and written methods
- Declared level: Key Stage 2 to Key Stage 3
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 392
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Divide a whole number by a one-digit number with a written method, carrying the remainder between columns.**
   - Evidence of success: The learner works out 156 divided by 4 as 39 and carries the remainder from the hundreds into the tens rather than dropping it.
2. **Distinguish sharing from grouping, and say which reading a word problem is asking for.**
   - Evidence of success: The learner answers 'how many groups of 4 fit in 156' and 'how big is each share when 156 is split into 4 parts' with the same division, and explains why the reading changes the meaning of the remainder.
3. **Say when a quotient is larger than the number being divided, and check a division by multiplying.**
   - Evidence of success: The learner says that dividing by one half doubles the number, so 47 divided by 0.5 is 94, and checks a division by multiplying the answer by the divisor.

## Declared prior knowledge and check

Concept ids: `place-value`, `multiplication`, `subtraction`

- **d1:** In 156, what is the 5 worth?
  - Expected answer: Fifty, because it sits in the tens column.
  - Targets: place-value
- **d2:** What does it mean to exchange one ten for ten ones?
  - Expected answer: The amount stays the same while its form changes, so the ten becomes ten ones.
  - Targets: place-value
- **d3:** What is 4 multiplied by 39?
  - Expected answer: 156. The division check multiplies the quotient by the divisor, so this product is assumed. If it is not secure, split 39 into 30 and 9: four thirties are 120 and four nines are 36, giving 156.
  - Targets: multiplication
- **d4:** What is 15 minus 12?
  - Expected answer: 3. The written method subtracts the shared part from each column to find the remainder. If this is not secure, take twelve counters from fifteen and count what is left before returning.
  - Targets: subtraction

## Introduction

**Hook:** A coach has 156 players and four minibuses of the same size. Two questions sound different and are answered by the same calculation: how many players fit in each bus, and how many buses of four players each could be filled. The answer, 39, is the same; what it describes is not.

**Why it matters:** Division undoes multiplication, so every division can be checked by multiplying. The written method works left to right because place value does: the hundreds are shared first, and what is left over is carried into the tens as tens. A remainder is not a decimal and not a mistake; it is the amount that could not be shared into a whole group. The lesson assumes multiplication facts and simple subtraction for that check. The third and fourth opening questions probe them and name a route back if either is missing.

## Explanation

### Two readings, one calculation

Sharing splits an amount into a known number of equal parts and asks how big each part is: 156 players into four buses gives 39 per bus. Grouping takes a known group size and asks how many groups fit: 156 players in groups of four fills 39 buses. Both are division, and the number sentence is identical, but the question being answered is different and the remainder means something different in each.

That difference matters as soon as the answer is not exact. Thirteen sweets shared between four children gives three each with one left over, and the leftover is a sweet that cannot be split without cutting it. Thirteen sweets put into bags of four fills three bags with one sweet left over. The arithmetic is the same; whether the remainder is a usable amount or an unopened bag depends on which reading the question asked for.

### The written method shares by column and carries what is left

One hundred and fifty-six divided by four starts with the hundreds: one hundred cannot be shared into four whole hundreds, so it is exchanged for ten tens, giving fifteen tens. Fifteen tens shared into four gives three tens each with three tens left, and those three tens become thirty ones, which join the six to make thirty-six ones. Thirty-six shared into four is nine, so each share is thirty-nine.

Each step keeps the amount unchanged while changing its form, exactly as the exchanges in addition and subtraction did. The remainder carried from one column is not discarded: it is converted into ten of the next column down, because that is what the place value says it is worth. Dropping it is the single most common error in the method.

### Division does not always make smaller

Dividing by a number greater than one gives a smaller quotient, because the amount is being cut into more than one part. Dividing by a number below one does the opposite: asking how many halves fit in forty-seven gives ninety-four, because every whole contains two halves. The quotient is larger than the number being divided, and that is not an error.

Because division and multiplication are inverses, every division has a check: multiply the answer by the divisor and add any remainder. If the result is not the number you started with, the working is wrong. That check works on decimals too, which is why it is worth using even when the arithmetic looks straightforward.

## Representations

### r1 — `maths.expression`

Sharing by column, with the remainder carried from the hundreds into the tens.

```text
156 ÷ 4 = 39
```

Caption: One hundred becomes ten tens, giving fifteen tens; three tens are left after the tens are shared and become thirty ones, which join the six.

### r2 — `maths.area-model`

A rectangle of 156 unit squares cut into four equal columns. Each column holds thirty-nine squares.

```text
4 × 39 = 156
```

Caption: The picture is the inverse relationship: four columns of thirty-nine is the 156 the division started from.

### r3 — `maths.number-line`

Four equal jumps of thirty-nine from zero to one hundred and fifty-six.

```text
0 → 39 → 78 → 117 → 156
```

Caption: Each jump is one group of thirty-nine, and four equal jumps reach 156. The number of jumps is the quotient; the size of each jump is the divisor's partner in the check 4 × 39 = 156.

## Worked examples

### w1: Work out 156 divided by 4.

1. **Move:** Start at the hundreds: 1 hundred cannot be shared into 4 whole hundreds, so exchange it for 10 tens.
   - **Why:** Sharing happens one column at a time, from the left, and a column that cannot be shared has to be exchanged rather than skipped. Skipping it would silently lose a hundred.
2. **Move:** Share 15 tens into 4: 3 tens each, with 3 tens left over.
   - **Why:** Three tens times four is twelve tens, and three remain. That remainder is tens, so it must be converted before the ones column is shared.
3. **Move:** Turn the 3 remaining tens into 30 ones, add the 6 ones, and share 36 into 4 to get 9.
   - **Why:** Thirty-six ones shared into four equal parts is nine in each part. Converting the remainder is what makes the final digit correct rather than three short.
4. **Move:** Read the answer as 39, then check by multiplying 39 by 4 to get 156.
   - **Why:** The check returns the starting number, which is what the inverse relationship guarantees when the working is right.

**Answer:** 39

### w2: Work out 47 divided by 0.5, and explain why the answer is larger than 47.

1. **Move:** Read the division as a grouping question: how many halves fit inside 47?
   - **Why:** The grouping reading makes the size of the answer visible before any arithmetic. Dividing by a half is not cutting 47 in half.
2. **Move:** Each whole contains two halves, so 47 wholes contain 47 lots of two halves.
   - **Why:** The relationship between a whole and its halves is exact and needs no borrowing. Multiplying by two is the same operation written differently.
3. **Move:** Conclude that the answer is 94, and check it by multiplying 94 by 0.5 to get 47.
   - **Why:** The check returns the starting number, and it also confirms the direction: a quotient larger than the dividend is correct when the divisor is below one.

**Answer:** 94

## Misconceptions taught

### m1

- **Belief:** Division always makes a number smaller, so a quotient larger than the number you started with must be wrong.
- **Why it fails:** Division asks how many of the divisor fit into the amount. When the divisor is below one, more than one of them fits into every whole, so the quotient exceeds the amount. Dividing 47 by 0.5 gives 94 because each whole holds two halves, and rejecting that answer throws away a correct result.
- **Correction:** Compare the divisor with one before predicting the size. Above one, the quotient is smaller; below one, it is larger; equal to one, it is unchanged. The prediction then checks the arithmetic rather than fighting it.
- **Contrast:** wrong: 47 ÷ 0.5 must be less than 47, so the answer is 23.5 · right: 47 ÷ 0.5 = 94, because every whole contains two halves

### m2

- **Belief:** A remainder can be dropped, or written as a decimal by putting it after a point, so 13 divided by 4 is 3.1.
- **Why it fails:** The remainder is a count of ones, not a count of tenths. One left over from sharing thirteen into four parts is one quarter of the next whole, so the exact quotient is 3.25, not 3.1. Dropping it instead loses a quarter of the amount entirely.
- **Correction:** Convert the remainder into the next column down before continuing: one remainder becomes ten tenths, which shared into four gives two tenths and a remainder of two, and the process continues to 3.25.
- **Contrast:** wrong: 13 ÷ 4 = 3.1, writing the remainder of 1 as a tenth · right: 13 ÷ 4 = 3 remainder 1 = 3.25, because the remainder is a whole one

## Guided practice

### p1

- **Prompt:** Work out 96 divided by 8.
- **Hint:** Start at the tens: can 9 tens be shared into 8 equal parts?
- **Answer:** 12, because 8 tens give 1 ten each with 1 ten left, which becomes 16 ones
- **Feedback:** correct: The remainder from the tens column was converted rather than dropped. · incorrect: Nine tens shared into eight gives one ten each and one ten left, which is sixteen ones.

### p2

- **Prompt:** Thirteen sweets are shared between four children. How many each, and what happens to the leftover?
- **Hint:** Decide whether the question is sharing or grouping before you deal with the remainder.
- **Answer:** Three each with one left over; the leftover cannot be shared without cutting it
- **Feedback:** correct: The remainder was interpreted, not just computed. · incorrect: Four threes make twelve, so one sweet remains and the question is what it means here.

### p3

- **Prompt:** Without calculating, is 250 divided by 5 larger or smaller than 250?
- **Hint:** Compare the divisor with one before predicting.
- **Answer:** Smaller, because the divisor is greater than one and the amount is cut into five parts
- **Feedback:** correct: The prediction gives you a size to check the answer against. · incorrect: Dividing by five cuts 250 into five parts, so the quotient must be smaller.

## Assessment

### a1 — `short-answer`

- **Prompt:** Work out 252 divided by 7.
- **Model answer:** 36
- **Marking criteria:** Exchanges the two hundreds for twenty tens, making twenty-five tens to share. · Converts the remainder from the tens column into ones rather than dropping it.
- **Accepted answers:** 36

### a2 — `constructed-response`

- **Prompt:** A learner says 36 divided by 0.5 must be smaller than 36, because division makes numbers smaller, and writes 18. Explain what is wrong and give the correct answer.
- **Model answer:** Division asks how many of the divisor fit into the amount, so the quotient is smaller only when the divisor is greater than one. A half fits into every whole twice, so 36 wholes contain 72 halves and the answer is 72. The learner has halved 36 instead of counting halves, and multiplying 72 by 0.5 returns 36, which checks the correct answer.
- **Marking criteria:** States that division by a number below one gives a larger quotient. · Explains the grouping reading: two halves fit in each whole. · Gives 72 and checks it by multiplying by 0.5.

### a3 — `constructed-response`

- **Prompt:** A class has 96 pencils. One pupil says 'share them into 8 equal pots' and another says 'make packs of 8'. Both get 12. Explain what each question means and how a remainder would be interpreted in each case.
- **Model answer:** Sharing into 8 pots asks how many pencils go in each pot: 12 per pot. Making packs of 8 asks how many packs can be filled: 12 packs. If there were 100 pencils, sharing into 8 pots would give 12 each with 4 left to distribute, while packs of 8 would give 12 full packs with 4 pencils not enough for another pack. The calculation is the same; the meaning of the remainder is not.
- **Marking criteria:** Distinguishes sharing (known number of parts) from grouping (known part size). · Gives 12 in both readings. · Interprets a remainder differently: a leftover amount versus an unfilled group.

### a4 — `short-answer`

- **Prompt:** Work out 263 divided by 6, giving the quotient and remainder.
- **Model answer:** 43 remainder 5
- **Marking criteria:** Shares the tens and converts the remainder into ones. · Gives 43 with 5 left, and checks 43 × 6 + 5 = 263.
- **Accepted answers:** 43 remainder 5 · 43 r 5 · 43r5

## Transfer

### t1

- **Prompt:** A school has 1,250 sheets of paper and photocopiers that use 25 sheets per booklet. Staff also want to split the paper equally between five year groups. Which question can the paper not answer twice, and what does the remainder mean in each case?
- **Why it transfers:** The learner has to choose between the two readings of division for the same quantity, and to interpret a remainder differently in each. That decision is the concept, and it is not visible in a bare calculation.
- **Answer:** The paper divides exactly both ways: 1,250 divided by 25 is 50 booklets, and 1,250 divided by 5 is 250 sheets per year group. If the numbers did not divide exactly, a leftover sheet would be an unusable part of a booklet in the first reading and a sheet that could still be given out in the second.
- **Marking:** Gives both quotients, 50 and 250. · Names the reading used in each case, grouping and sharing. · Explains what a remainder would mean in each reading.

## Retrieval

- **x1 (next-day):** Work out 84 divided by 7. — answer: 12, because seven twelves are eighty-four.
- **x2 (week-later):** What is 13 divided by 4, as a decimal? — answer: 3.25, because the remainder of one is a quarter of the next whole.
- **x3 (month-later):** 257 books are packed into boxes of 6. Work out the number of full boxes and explain what the remainder means here. — answer: 42 full boxes with 5 books left over: 42 times 6 is 252. The remainder cannot make another full box, but it is still five real books that need somewhere to go.

## Summary

- Division undoes multiplication, so every division can be checked by multiplying.
- Sharing and grouping are two readings of the same calculation, and they interpret a remainder differently.
- The written method shares from the left and converts each remainder into ten of the next column.
- Dividing by a number below one gives a quotient larger than the amount you started with.

## Accessibility alternatives

- **screen-reader:** Each column's share and remainder are announced together, so the carried amount is heard as part of the next column rather than as a lost digit.
- **dyslexia:** The written method is laid out in labelled columns with the converted remainder written in the next column, matching the area model beside it.
- **motor:** The division can be answered by entering each column's quotient and remainder separately, so a single long division layout is not required.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- gcse-mathematics-subject-content: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

