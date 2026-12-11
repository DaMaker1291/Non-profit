# Negative numbers (`negatives`)

- Subject: **maths**
- Genome stage: **0**
- Genome prereqs: none
- Curriculum: GCSE Mathematics, number: negative numbers, ordering and the four operations
- Declared level: Key Stage 3 to GCSE
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 678
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Place negative numbers on a number line and order a mixed set, explaining why a larger digit below zero means a smaller number.**
   - Evidence of success: The learner orders minus nine, minus four, zero and two correctly and says that minus nine is further left, so it is smaller even though nine is the larger digit.
2. **Subtract a negative number by treating it as undoing a move to the left, and justify the direction with a number line.**
   - Evidence of success: The learner works out 5 minus minus three as 8 and explains that removing a debt of three leaves them three better off, rather than subtracting the sizes to get 2.
3. **Decide the sign of a product or quotient before calculating, and check a division against its multiplication.**
   - Evidence of success: The learner says minus two times minus three must be positive because the direction reverses twice, gives 6, and checks it with 6 divided by minus three equals minus two.
4. **Apply the same four operations to negative fractions, ordering them by position and using a common denominator before adding or subtracting.**
   - Evidence of success: The learner works out minus two thirds plus one quarter as minus five twelfths, and minus three quarters divided by two fifths as minus fifteen eighths, deciding the sign before computing.

## Declared prior knowledge and check

Concept ids: `place-value`, `fractions`, `fraction-ops`

- **n1:** In 156, what is the 5 worth?
  - Expected answer: Fifty, because it sits in the tens column.
  - Targets: place-value
- **n2:** Which number is further from zero: 7 or 2?
  - Expected answer: Seven, by five steps.
  - Targets: place-value
- **n3:** Which is larger, three quarters or two thirds?
  - Expected answer: Three quarters: in twelfths they are nine twelfths and eight twelfths. The last two objectives compare and calculate with negative fractions, so this positive comparison must be secure. If it is not, read the fractions lesson before continuing.
  - Targets: fractions
- **n4:** Work out two thirds plus one quarter.
  - Expected answer: Eleven twelfths: eight twelfths plus three twelfths. The fraction objectives use the same common-denominator method with signs attached. If this is not secure, use the fraction-arithmetic lesson to rebuild it before the final section.
  - Targets: fraction-ops

## Introduction

**Hook:** An underground car park numbers its floors minus one, minus two and minus three. Nothing about minus two means 'take away two cars': it is a floor, two levels below the street. Once a negative is a position, every question about negatives becomes a question about where something sits and which way a move goes.

**Why it matters:** The same reading covers a temperature below zero, a debt, a depth below sea level and a point under the x-axis. What changes between them is the direction that counts as below; what stays the same is that the sign says which side of zero a value is on, and the digits say how far from zero it reaches. Every rule in this lesson is derived from that one picture, which is why a learner who has forgotten the rules can rebuild them. Plan two sittings: the whole-number line, ordering, subtraction and sign rules first; the negative-fraction section second. The fraction section assumes common denominators and fraction multiplication, and the third and fourth opening questions check that ground before you reach it.

## Explanation

### Below zero is still a position

A negative number is a position on the number line, not a minus sign attached to an amount. Temperatures below zero, floors below ground, depths under water and debts are all measured in one direction: downward, leftward, below the line where zero sits. Two is two steps to the right of zero and minus two is two steps to the left, so the two numbers are equally far from zero and sit on opposite sides of it.

Distance from zero and position matter separately, which is why ordering negatives surprises people. Seven is bigger than two, but minus seven is further left than minus two, so minus seven is the smaller number. The digits tell you how far from zero a value sits; the sign tells you which side. Reading left to right along the line always gives the order from smallest to largest, so minus seven comes before minus two.

### Adding moves right, subtracting moves left

Adding moves you along the line, subtracting moves you the opposite way, and the sign of the number says which direction the move has. Adding four moves right four; adding minus four moves left four. Subtraction undoes a move: subtracting three moves left three, and subtracting minus three undoes a leftward move, which sends you right three. The operation names the move and the sign names the direction.

That is why five minus minus three is eight rather than two. A debt of three cancelled is three you no longer owe, so your position improves by three and the total rises from five to eight. Read as a journey, starting at five and removing a move of three to the left lands you at eight. Checking the answer against the line catches the common slip of subtracting the sizes instead of the signed values.

### Two negatives multiply to a positive, and the pattern proves it

Multiplying by a negative number reverses direction, and multiplying by two negatives reverses it twice, which returns you to where you started. Multiplying six by minus one gives minus six; applying minus one again gives six back. That is the whole reason two negatives give a positive: each negative factor flips the sign, and two flips cancel. Division follows the same rule, because a division asks which number multiplied by the divisor gives the result.

A pattern makes the rule visible without appealing to it. Fix the second factor at minus three: three times minus three is minus nine, two times minus three is minus six, one times minus three is minus three, and zero times minus three is zero. Each time the first factor falls by one, the product rises by three. Continuing the pattern gives minus one times minus three as three, and minus two times minus three as six. The same continuation works for any fixed negative factor, which is why the sign rule is not a special case.

### A fraction can sit below zero too

A fraction is a number, so it has a position on the same line. Minus two thirds is two thirds of a step to the left of zero; minus three quarters is three quarters of a step to the left. To order them, give them a common denominator: minus two thirds is minus eight twelfths, and minus three quarters is minus nine twelfths. Since minus nine twelfths is further left, minus three quarters is the smaller number. The negative sign does not change how fractions compare; it changes which side of zero they are on.

The four operations use the same sign rules, with the fraction arithmetic you already know. Add or subtract only after the denominators match: minus two thirds plus one quarter is minus eight twelfths plus three twelfths, which is minus five twelfths. The negative term is larger in size, so the answer stays negative. For multiplication and division, decide the sign first and then work with the sizes: minus two thirds times minus one half is positive one third, and minus three quarters divided by two fifths is minus three quarters times five halves, which is minus fifteen eighths. A negative fraction is not a different kind of number; it is the same arithmetic with a direction.

## Representations

### r1 — `maths.number-line`

Start at five. Subtracting minus three removes a move of three to the left, so the journey continues three to the right and ends at eight.

```text
5 − (−3) = 8
```

Caption: The arrow turns around rather than shortening: removing a leftward move sends the position right, which is why the answer grows.

Figure kind: number-line; caption: The arrow shows the result of 5 − (−3): three places to the right of 5, landing on 8. Subtracting a negative gives the same answer as adding its size, and the ticks make that direction visible, so the rule is a move along the line rather than a sign to memorise.

### r2 — `maths.number-line`

Four values on one line: minus nine, minus four, zero and two, read from left to right.

```text
−9 < −4 < 0 < 2
```

Caption: Left to right is smallest to largest. Minus nine is furthest left, so it is the smallest, even though nine is the largest digit on the line.

### r3 — `maths.expression`

The sign of a product is decided before the arithmetic: each negative factor flips the sign once, and the size is the product of the two sizes.

```text
(−2) × (−3) = 6
```

Caption: Two flips restore the positive sign; the size, six, comes from multiplying the two sizes and is unaffected by the signs.

### r4 — `maths.expression`

The same denominators turn a comparison of fractions into a comparison of positions.

```text
−2/3 = −8/12   −3/4 = −9/12   so −3/4 < −2/3
```

Caption: Both values are left of zero; minus nine twelfths is further left than minus eight twelfths, so it is the smaller number.

### r5 — `maths.expression`

The sign is decided first; the sizes are multiplied or divided second.

```text
−3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8
```

Caption: One negative value makes the quotient negative. Dividing by two fifths is the same as multiplying by five halves, so the size is fifteen eighths.

## Worked examples

### w1: Work out 5 − (−3).

1. **Move:** Read the calculation as starting at 5 and undoing a move of 3 to the left.
   - **Why:** Subtracting a negative undoes a leftward move, so the journey reverses direction rather than continuing it.
2. **Move:** Undoing three left is three right, so move from 5 to 8.
   - **Why:** The size of the move is unchanged and only its direction reverses, which is exactly what the double sign does.
3. **Move:** State the answer as 8, then check it by adding: 8 + (−3) = 5.
   - **Why:** Adding the negative back returns the starting value, which confirms the direction was reversed correctly rather than ignored.

**Answer:** 8

### w2: Work out (−2) × (−3) by continuing a pattern, and check the sign.

1. **Move:** Fix the second factor at minus three and write the products as the first factor falls: 3 × (−3) = −9, 2 × (−3) = −6, 1 × (−3) = −3, 0 × (−3) = 0.
   - **Why:** Each line is one fewer copy of the same negative amount, so the pattern is forced by the arithmetic rather than chosen. Keeping the second factor fixed is what makes the final line answer the product asked for.
2. **Move:** Notice that the product rises by 3 every time the first factor falls by 1.
   - **Why:** The step size is the size of the second factor, because one fewer copy removes exactly that amount from a negative total.
3. **Move:** Continue two lines: (−1) × (−3) = 3, then (−2) × (−3) = 6. Check with 6 ÷ (−3) = −2.
   - **Why:** The product now follows from the same rule on two consecutive lines, not from a jump to a different second factor. The division returns the first factor and confirms the sign: a positive divided by a negative is negative.

**Answer:** 6

### w3: Work out −2/3 + 1/4.

1. **Move:** Write both fractions over the common denominator 12: −2/3 = −8/12 and 1/4 = 3/12.
   - **Why:** Twelfths are a common unit, so the numerators can then be added. The value of each fraction is unchanged because its numerator and denominator were multiplied by the same number.
2. **Move:** Add the signed numerators: −8 + 3 = −5, so the sum is −5/12.
   - **Why:** The negative term is larger in size, so the result is still negative. Adding three twelfths to minus eight twelfths moves right, but not far enough to reach zero.
3. **Move:** Check on the line: −2/3 is about −0.67; adding 0.25 moves right to about −0.42, which is −5/12.
   - **Why:** The answer must lie between −2/3 and 0 because only a positive quarter was added. Minus five twelfths is about −0.42, which fits that interval.

**Answer:** −5/12

### w4: Work out −3/4 ÷ 2/5.

1. **Move:** Decide the sign first: there is one negative value, so the quotient is negative.
   - **Why:** Division follows the same sign rule as multiplication: one negative factor flips the sign once.
2. **Move:** Replace division by 2/5 with multiplication by its reciprocal, 5/2: 3/4 × 5/2.
   - **Why:** Dividing by a fraction asks how many of that fraction fit. Multiplying by the reciprocal gives the same count: three quarters divided by two fifths is three quarters times five halves.
3. **Move:** Multiply the sizes: 3 × 5 = 15 and 4 × 2 = 8, so the size is 15/8; apply the sign to get −15/8, or −1 7/8.
   - **Why:** The answer is larger in size than three quarters because dividing by a number below one increases the count. Check it: −15/8 × 2/5 = −30/40 = −3/4.

**Answer:** −15/8 (or −1 7/8)

### w5: Which is smaller, −3/4 or −2/3?

1. **Move:** Write both fractions with denominator 12: −3/4 = −9/12 and −2/3 = −8/12.
   - **Why:** A common denominator makes the pieces the same size, so the numerators become counts of the same unit and can be compared directly.
2. **Move:** Compare the positions: −9/12 is one twelfth further left than −8/12.
   - **Why:** On the number line, further left means smaller. The negative signs do not reverse that reading; they place both values on the left of zero.
3. **Move:** Conclude that −3/4 is smaller, and check with decimals: −0.75 is less than −0.666... .
   - **Why:** The decimal check agrees with the common-denominator comparison, so the conclusion does not depend on the fraction notation alone.

**Answer:** −3/4

## Misconceptions taught

### m1

- **Belief:** Minus seven is bigger than minus two, because seven is bigger than two.
- **Why it fails:** Order on the number line is position, not distance. Minus seven sits further left than minus two, and further left is smaller, so comparing the digits gives the opposite answer. A temperature of minus seven is colder than minus two, which is the ordering a learner can check against something real.
- **Correction:** Compare positions rather than digits: locate both numbers on the line and read left to right. When the signs differ, the negative is always the smaller; when both are negative, the larger digits make the smaller number.
- **Contrast:** wrong: −7 > −2, because 7 is greater than 2 · right: −7 < −2, because −7 is further left and seven degrees colder

### m2

- **Belief:** 5 − (−3) = 2, because subtracting always makes a number smaller.
- **Why it fails:** The rule that subtraction reduces applies to subtracting a positive amount. Subtracting a negative removes a debt, so the total rises by the size of that debt. Cancelling three of debt leaves the borrower three better off, so the position moves up to 8 rather than down to 2.
- **Correction:** Rewrite every subtraction of a negative as an addition of its opposite before calculating, so 5 − (−3) becomes 5 + 3. The direction is then unambiguous and the number line agrees with the answer.
- **Contrast:** wrong: 5 − (−3) = 2, because subtracting makes it smaller · right: 5 − (−3) = 8, because removing a debt of 3 leaves 3 more than before

### m3

- **Belief:** −2/3 + 1/4 = −1/7, because you add the tops and the bottoms.
- **Why it fails:** The denominators name the size of the pieces, and thirds and quarters are different sizes. Adding them as though they were counts of the same piece produces a denominator that is not a common unit, so the answer does not describe any real amount. The fractions must first be rewritten over 12: −8/12 + 3/12 = −5/12.
- **Correction:** Find a common denominator first, then add only the numerators. The sign of each numerator travels with it, so the negative term contributes −8 twelfths rather than +8 twelfths.
- **Contrast:** wrong: −2/3 + 1/4 = −1/7 · right: −2/3 + 1/4 = −5/12

### m4

- **Belief:** −3/4 ÷ 2/5 = −3/4 × 2/5, because division by a fraction just means multiplying the fractions.
- **Why it fails:** Division by two fifths asks how many two-fifths fit into minus three quarters, which is larger than multiplying by two fifths. The reciprocal is five halves, not two fifths. Multiplying by the same fraction would make the result smaller and would reverse the operation.
- **Correction:** Keep the first fraction, change division to multiplication, and invert the second: −3/4 × 5/2 = −15/8. Decide the sign first, then multiply the sizes.
- **Contrast:** wrong: −3/4 ÷ 2/5 = −6/20 · right: −3/4 ÷ 2/5 = −15/8

## Guided practice

### p1

- **Prompt:** Put these in order, smallest first: −4, 2, −9, 0.
- **Hint:** Find where each value sits relative to zero before comparing any two of them.
- **Answer:** −9, −4, 0, 2
- **Feedback:** correct: Ordering by position on the line rather than by digit size gives this straight away. · incorrect: Minus nine is furthest left, so it comes first; the digits only tell you how far from zero each value sits.

### p2

- **Prompt:** Work out 3 − (−6).
- **Hint:** Subtracting a negative undoes a leftward move, so the position travels right.
- **Answer:** 9, because undoing a leftward move of 6 from 3 lands at 9
- **Feedback:** correct: The double sign reversed the direction and the answer grew, which is the check that it worked. · incorrect: Three with a move of six to the left removed travels six to the right instead, arriving at nine.

### p3

- **Prompt:** Work out (−4) × 5, and decide the sign before you multiply.
- **Hint:** One negative factor flips the sign once; the size is 4 multiplied by 5.
- **Answer:** −20, because one negative factor makes the product negative
- **Feedback:** correct: The sign was decided from the number of negative factors, not from the digits. · incorrect: Four times five is twenty, and one negative factor makes that product negative, so the answer is minus twenty.

### p4

- **Prompt:** Put these in order, smallest first: −3/4, −1/2, −7/8.
- **Hint:** Write all three with denominator 8 before comparing them.
- **Answer:** −7/8, −3/4, −1/2, because in eighths they are −7/8, −6/8 and −4/8
- **Feedback:** correct: A common denominator turned a fraction comparison into a comparison of positions. · incorrect: In eighths the values are −7/8, −6/8 and −4/8. The most negative is furthest left, so it comes first.

### p5

- **Prompt:** Work out −1/2 + 3/4.
- **Hint:** Write both fractions over 4, then add the signed numerators.
- **Answer:** 1/4, because −2/4 + 3/4 = 1/4
- **Feedback:** correct: The common denominator let the signed numerators combine directly. · incorrect: Minus one half is minus two quarters. Adding three quarters gives one quarter, which is still positive but smaller than three quarters.

### p6

- **Prompt:** Work out (−2/3) × (−3/5).
- **Hint:** Decide the sign from the number of negative factors before multiplying the sizes.
- **Answer:** 2/5, because two negative factors give a positive product and 6/15 simplifies to 2/5
- **Feedback:** correct: You decided the sign first and then simplified the size. · incorrect: Two negative factors make the product positive. Multiply the sizes to get 6/15, then divide top and bottom by 3 to get 2/5.

## Assessment

### a1 — `short-answer`

- **Prompt:** Work out −6 + 9.
- **Model answer:** 3
- **Marking criteria:** Moves nine places to the right from minus six rather than adding the sizes regardless of sign. · Gives the result as 3.
- **Accepted answers:** 3 · +3

### a2 — `constructed-response`

- **Prompt:** A learner writes (−2) × (−3) = −6 and says that two negatives always make a negative. Explain what is wrong and give the correct product.
- **Model answer:** Each negative factor reverses direction, so two negative factors reverse it twice and the product is positive. The size is two times three, which is six, so the product is 6 and not minus six. Checking with division confirms it: six divided by minus three is minus two, which returns the factor that was multiplied. The learner has applied the rule for one negative factor to a product that has two.
- **Marking criteria:** States that each negative factor flips the sign, so two flips cancel. · Gives the product as 6 with the size two times three. · Checks the answer by dividing, and names the rule the learner over-applied.

### a3 — `structured`

- **Prompt:** Work out −2/3 + 1/4. Show the common denominator.
- **Model answer:** −2/3 = −8/12 and 1/4 = 3/12, so −2/3 + 1/4 = −8/12 + 3/12 = −5/12.
- **Marking criteria:** Part (a): writes −2/3 as −8/12 (1 mark). · Part (b): adds the signed numerators to get −5 (1 mark). · Part (b): writes the answer as −5/12 (1 mark).
- **Structured parts:** [{"id":"a","prompt":"What is the numerator when −2/3 is written with denominator 12?","marks":1,"answer":-8,"explanation":"Multiplying the numerator and denominator of −2/3 by 4 gives −8/12. The numerator is −8; the negative sign belongs to the whole fraction."},{"id":"b","prompt":"Hence work out −2/3 + 1/4. Give your answer as a fraction.","marks":2,"response":"short","short":[{"id":"b1","marks":2,"label":"−5/12","accept":["-5/12","−5/12"]}],"explanation":"−8/12 + 3/12 = −5/12. The negative term is larger in size, so the result is still negative."}]

### a4 — `structured`

- **Prompt:** Work out −3/4 ÷ 2/5. Give your answer as a fraction or a mixed number.
- **Model answer:** −3/4 ÷ 2/5 = −3/4 × 5/2 = −15/8 = −1 7/8.
- **Marking criteria:** Part (a): identifies the reciprocal 5/2 (1 mark). · Part (b): multiplies 3/4 by 5/2 to get 15/8 (1 mark). · Part (b): applies the negative sign, giving −15/8 or −1 7/8 (1 mark).
- **Structured parts:** [{"id":"a","prompt":"What is the reciprocal of 2/5?","marks":1,"response":"short","short":[{"id":"a1","marks":1,"label":"5/2","accept":["5/2","5 / 2"]}],"explanation":"The reciprocal of a fraction swaps its numerator and denominator: the reciprocal of 2/5 is 5/2."},{"id":"b","prompt":"Hence work out −3/4 ÷ 2/5.","marks":2,"response":"short","short":[{"id":"b1","marks":2,"label":"−15/8","accept":["-15/8","−15/8","-1 7/8","−1 7/8"]}],"explanation":"−3/4 × 5/2 = −15/8. The quotient is negative because there is one negative value, and its size is larger than 3/4 because it was divided by a number below 1."}]

### a5 — `constructed-response`

- **Prompt:** Which is smaller, −3/4 or −2/3? Explain using a common denominator.
- **Model answer:** −3/4 = −9/12 and −2/3 = −8/12. Both are left of zero, and −9/12 is further left than −8/12, so −3/4 is smaller. Writing both over 12 makes the comparison a comparison of counts of the same-sized piece: −9 is less than −8. The decimals agree: −0.75 is less than −0.666... .
- **Marking criteria:** Writes both fractions with denominator 12, or another common denominator (1 mark). · Concludes that −3/4 is smaller because it is further left (1 mark).

### a6 — `short-answer`

- **Prompt:** Order −4, 2, −9 and 0 from smallest to largest.
- **Model answer:** −9, −4, 0, 2
- **Marking criteria:** Places the negative numbers to the left of zero and orders them by position, so −9 is smaller than −4 even though 9 is larger than 4. · Gives the complete order −9, −4, 0, 2.
- **Accepted answers:** -9, -4, 0, 2 · −9, −4, 0, 2 · -9,-4,0,2 · −9,−4,0,2

### a7 — `constructed-response`

- **Prompt:** Work out 3 − (−6) and explain why the answer is larger than 3. Check your answer by adding.
- **Model answer:** 3 − (−6) = 3 + 6 = 9. Subtracting a move of six to the left removes that leftward move, which is the same as moving six to the right. The answer is larger than 3 because the starting point moves in the positive direction. The check is 9 + (−6) = 3, which returns the number we started with.
- **Marking criteria:** Rewrites the subtraction as addition of the opposite, 3 + 6 (1 mark). · Gives the answer 9 (1 mark). · Explains the direction change: removing a leftward move moves the result to the right (1 mark). · Checks with 9 + (−6) = 3 (1 mark).

## Transfer

### t1

- **Prompt:** At the summit of a mountain the temperature is −7 °C and at sea level it is 3 °C. A pupil says the difference is 4 °C, because 7 − 3 = 4. Give the correct difference and explain what the subtraction represents.
- **Why it transfers:** The learner must choose a signed difference rather than a difference of sizes, and then interpret the number as a span on the line. That choice is the concept, and no bare calculation on the page shows whether it was made.
- **Answer:** The difference is 10 °C, because 3 − (−7) = 10: from the summit to sea level the temperature rises by ten degrees, crossing zero on the way. Subtracting 3 from 7 measures the gap between the two digits and ignores the side of zero the summit sits on.
- **Marking:** Gives 10 °C. · Writes the signed subtraction, 3 − (−7), rather than 7 − 3. · Explains that the span crosses zero and that the pupil compared sizes instead of positions.

### t2

- **Prompt:** A submarine is at −3/4 km relative to sea level and descends another 2/5 km. What is its new position? Explain why the answer is more negative than either starting value.
- **Why it transfers:** Both quantities are negative fractions, and the operation is an addition of two leftward moves. The learner must find a common denominator and keep the direction, rather than subtracting the sizes because one value is already negative.
- **Answer:** The new position is −23/20 km, or −1 3/20 km: −3/4 − 2/5 = −15/20 − 8/20 = −23/20. Both moves are downward, so the position moves further left and the result is more negative than either starting value.
- **Marking:** Writes both fractions over 20 (or another common denominator). · Adds the signed numerators to get −23/20, or −1 3/20 km. · Explains that two downward moves make the position more negative.

## Retrieval

- **x1 (next-day):** Work out 4 − (−6). — answer: 10, because removing a move of six to the left from four lands at ten.
- **x2 (week-later):** Work out (−3) × (−4), and say how many sign flips there are. — answer: 12, because two negative factors flip the sign twice.
- **x3 (month-later):** The temperature rises from −8 °C to 3 °C. Work out the rise and write the subtraction that shows it. — answer: 11 °C. The change is 3 − (−8) = 11: subtracting a negative move undoes it, so the temperature crosses zero and rises eleven degrees in total.
- **x4 (week-later):** Work out −1/2 + 3/4. — answer: 1/4, because −2/4 + 3/4 = 1/4.
- **x5 (month-later):** Work out (−2/3) × (−3/5). — answer: 2/5, because two negative factors give a positive product and 6/15 simplifies to 2/5.

## Summary

- A negative number is a position to the left of zero; the sign says which side and the digits say how far.
- Left to right on the line is smallest to largest, so minus seven is smaller than minus two.
- Subtracting a negative undoes a leftward move, which is why 5 − (−3) = 8.
- Each negative factor flips the sign once, so two negatives give a positive product.
- Negative fractions follow the same rules: order by position after a common denominator, and decide the sign before multiplying or dividing.
- To divide by a fraction, multiply by its reciprocal; the sign of the result is decided separately from its size.

## Accessibility alternatives

- **screen-reader:** Each journey is announced as a start, a direction and an end, so a move to the left is heard as a direction rather than as a minus sign before a number. A negative fraction is announced as 'minus two thirds', keeping the sign attached to the whole fraction.
- **dyslexia:** The sign and the size of each number are labelled separately in the worked examples, so a minus sign is never read as a dash between two amounts.
- **motor:** Answers are typed as signed numbers, so ordering and subtracting negatives never require dragging markers along a line.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- gcse-mathematics-subject-content: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

