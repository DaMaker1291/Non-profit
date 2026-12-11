# Number bases & binary (`number-bases`)

- Subject: **maths**
- Genome stage: **2**
- Genome prereqs: `place-value`
- Curriculum: GCSE Mathematics, number: place value in bases other than ten, including binary and hexadecimal
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 366
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Convert a number from base 2 or base 16 to base 10 using place value.**
   - Evidence of success: The learner evaluates 1011₂ as 8 + 2 + 1 = 11 and 2A₁₆ as 2 × 16 + 10 = 42.
2. **Convert a base-10 number to another base by repeated division, reading remainders in reverse.**
   - Evidence of success: The learner converts 42 to base 2 as 101010 and to base 5 as 132.
3. **Explain why hexadecimal is a compact notation for binary and convert between the two in groups of four bits.**
   - Evidence of success: The learner pairs 1010 1010 with AA and explains that each hex digit represents four binary digits.

## Declared prior knowledge and check

Concept ids: `place-value`

- **d1:** What does the 3 in 3,405 represent?
  - Expected answer: Three thousands, because its place value is 10³ = 1000.
  - Targets: place-value
- **d2:** Why does a base-10 number use only the digits 0 to 9?
  - Expected answer: A place can hold at most nine units before it regroups into the next place; ten is the base.
  - Targets: place-value

## Introduction

**Hook:** A computer stores the number 11 as 1011. The digits look like a count of ones, but they are place values: 8, 4, 2 and 1. Only the 8, 2 and 1 places are switched on. Hexadecimal compresses the same bits into fewer symbols, which is why colour codes look like #2A5CFF. Base 10 is a convention, not a law of arithmetic.

**Why it matters:** Number bases are place value with a different multiplier. Once that is clear, conversion is not a set of tricks: it is expanding a number into powers of the base, or repeatedly dividing and collecting remainders. Binary and hexadecimal matter because computers use them, and the grouping of four bits per hex digit is a direct consequence of 16 = 2⁴. This lesson builds both directions and the bridge between the two.

## Explanation

### Every base is place value

In base b, the places are powers of b: b⁰, b¹, b², and so on from right to left. The digits allowed are 0 to b − 1. In base 2, only 0 and 1 are allowed; in base 5, 0 to 4; in base 16, 0 to 15, with A to F standing for 10 to 15. The value of a numeral is the sum of each digit times its place value.

For 1011₂, the places from the right are 1, 2, 4, 8. The digits contribute 1 × 1 + 1 × 2 + 0 × 4 + 1 × 8 = 11. The leading 1 is the most significant digit because it carries the largest place value. Reading the numeral left to right as a decimal number ignores the place values and is the usual first error.

### Converting to base 10 is expansion; from base 10 is division

To convert to base 10, expand the numeral in powers of its base and add. For 2A₁₆, A is 10, so the value is 2 × 16 + 10 = 42. For 132₅, the value is 1 × 25 + 3 × 5 + 2 = 42. Different numerals can represent the same number because the base changes, not the quantity.

To convert from base 10, divide repeatedly by the target base and record the remainders. The remainders, read from the last to the first, are the digits. For 42 in base 2: 42 ÷ 2 = 21 remainder 0; 21 ÷ 2 = 10 remainder 1; 10 ÷ 2 = 5 remainder 0; 5 ÷ 2 = 2 remainder 1; 2 ÷ 2 = 1 remainder 0; 1 ÷ 2 = 0 remainder 1. Reading upward gives 101010.

### Hexadecimal is shorthand for four bits

Because 16 = 2⁴, each hexadecimal digit corresponds to exactly four binary digits. Group the binary number into fours from the right, pad the leftmost group with leading zeros if needed, and convert each group. 1010 1010 becomes A A, or AA. This is why hex is used for colours, memory addresses and byte values: two hex digits represent one byte.

The grouping must start at the right, not the left, because the least significant bits define the ones place. Padding on the left preserves the value; padding on the right multiplies it by a power of two. A leading zero in a group is meaningful for the grouping even though it does not change the value.

## Representations

### r1 — `maths.expression`

A base-2 numeral is a sum of powers of two. Only the positions with a 1 contribute.

```text
1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 11
```

Caption: The places from the right are 1, 2, 4 and 8. The zero in the fours place means that power is not used.

### r2 — `maths.expression`

A base-16 numeral uses A to F for ten to fifteen. Each digit is multiplied by a power of sixteen.

```text
2A₁₆ = 2×16 + 10×1 = 42
```

Caption: The symbol A stands for ten. The numeral is not “twenty-A”; it is a place-value expression.

### r3 — `maths.expression`

Repeated division by the target base produces the digits as remainders, read from last to first.

```text
42 ÷ 2: remainders 0, 1, 0, 1, 0, 1 ⇒ 101010₂
```

Caption: The first remainder is the least significant digit. Reading the remainders in the order produced would reverse the number.

### r4 — `maths.expression`

Every hexadecimal digit is exactly one four-bit pattern. The table below is the bridge between the two notations; the leading zeros in a nibble are part of the pattern, not decoration.

```text
0 = 0000   1 = 0001   2 = 0010   3 = 0011
4 = 0100   5 = 0101   6 = 0110   7 = 0111
8 = 1000   9 = 1001   A = 1010   B = 1011
C = 1100   D = 1101   E = 1110   F = 1111
```

Caption: Group binary digits in fours from the right, then replace each group with its hex digit. 1010 1100 becomes AC; C3 becomes 1100 0011. Two hex digits make one byte because 2 × 4 = 8 bits.

## Worked examples

### w1: Convert 1011₂ to base 10.

1. **Move:** Write the place values from the right: 1, 2, 4, 8.
   - **Why:** Base 2 uses powers of two. The rightmost place is 2⁰ = 1 and each place to the left doubles.
2. **Move:** Multiply each digit by its place value: 1×8 + 0×4 + 1×2 + 1×1.
   - **Why:** Only the positions with a 1 contribute. The 0 in the fours place means no four is added.
3. **Move:** Add: 8 + 0 + 2 + 1 = 11.
   - **Why:** The sum is the base-10 value. The numeral 1011 is not one thousand and eleven in base 2.

**Answer:** 1011₂ = 11.

### w2: Convert 42 to base 2 and to base 5.

1. **Move:** Divide 42 repeatedly by 2: 42→21 rem 0; 21→10 rem 1; 10→5 rem 0; 5→2 rem 1; 2→1 rem 0; 1→0 rem 1.
   - **Why:** Each remainder is the digit in the current place. Dividing by the base strips off the least significant digit each time.
2. **Move:** Read the remainders from last to first: 101010.
   - **Why:** The first remainder is the ones digit, so the order must be reversed to write the numeral left to right.
3. **Move:** For base 5, divide by 5: 42 = 8 rem 2; 8 = 1 rem 3; 1 = 0 rem 1. Read upward: 132.
   - **Why:** The same division method works for any base. Check: 1×25 + 3×5 + 2 = 42.

**Answer:** 42 = 101010₂ = 132₅.

## Misconceptions taught

### m1

- **Belief:** 1011₂ means one thousand and eleven.
- **Why it fails:** The subscript 2 says the places are powers of two, not powers of ten. Reading the digits as a decimal number ignores the base. The correct value is 11, which is much smaller because the highest place is 8, not 1000.
- **Correction:** Write the place values above the digits before converting. In base 2, the fourth place from the right is 8, not 1000.
- **Contrast:** wrong: 1011₂ = 1011 · right: 1011₂ = 8 + 2 + 1 = 11

### m2

- **Belief:** When converting from base 10, read the remainders in the order they appear.
- **Why it fails:** The first division produces the least significant digit, because it is the remainder after removing all higher powers. Reading in that order reverses the number. For 42, the first remainder is 0 (the ones digit), so starting with it would put a zero in the most significant place.
- **Correction:** Write the remainders in a column and read from the bottom to the top. Check by expanding the result back to base 10.
- **Contrast:** wrong: Remainders 0,1,0,1,0,1 give 010101 · right: Remainders read upward give 101010

## Guided practice

### p1

- **Prompt:** Convert 110₂ to base 10.
- **Hint:** The places are 4, 2 and 1.
- **Answer:** 4 + 2 + 0 = 6.
- **Feedback:** correct: You expanded the numeral in powers of two. · incorrect: 110₂ = 1×4 + 1×2 + 0×1 = 6, not one hundred and ten.

### p2

- **Prompt:** Convert 10 to base 2.
- **Hint:** Divide by 2 and read the remainders upward.
- **Answer:** 1010₂.
- **Feedback:** correct: You used repeated division and reversed the remainders. · incorrect: 10 ÷ 2 = 5 rem 0; 5 ÷ 2 = 2 rem 1; 2 ÷ 2 = 1 rem 0; 1 ÷ 2 = 0 rem 1. Reading upward gives 1010.

### p3

- **Prompt:** Convert 1111 0000₂ to hexadecimal.
- **Hint:** Group the bits in fours from the right.
- **Answer:** F0₁₆.
- **Feedback:** correct: You converted each four-bit group to one hex digit. · incorrect: 1111 is F and 0000 is 0, so the hexadecimal form is F0. Grouping must start at the right.

## Assessment

### a1 — `short-answer`

- **Prompt:** Convert 1101₂ to base 10.
- **Model answer:** 13
- **Marking criteria:** Expands the places 8, 4, 2 and 1. · Adds 8 + 4 + 0 + 1 = 13.
- **Accepted answers:** 13 · thirteen

### a2 — `short-answer`

- **Prompt:** Convert 3B₁₆ to base 10.
- **Model answer:** 59
- **Marking criteria:** Treats B as 11. · Computes 3 × 16 + 11 = 59.
- **Accepted answers:** 59 · fifty-nine · fifty nine

### a3 — `constructed-response`

- **Prompt:** Explain why one hexadecimal digit represents four binary digits. Then convert 1010 1100₂ to hexadecimal and C3₁₆ to binary.
- **Model answer:** Because 16 = 2⁴, one hexadecimal place covers four binary places. Group binary digits in fours from the right: 1010 1100 becomes AC. Conversely, each hex digit expands to four bits: C = 1100 and 3 = 0011, so C3 = 1100 0011.
- **Marking criteria:** Explains the link 16 = 2⁴. · Groups 1010 1100 from the right and gets AC. · Expands C to 1100 and 3 to 0011, keeping the leading zeros.

### a4 — `short-answer`

- **Prompt:** Convert 50 to base 4. Show the remainders.
- **Model answer:** 50 ÷ 4 = 12 remainder 2; 12 ÷ 4 = 3 remainder 0; 3 ÷ 4 = 0 remainder 3. Reading upward gives 302₄. Check: 3 × 16 + 0 × 4 + 2 = 50.
- **Marking criteria:** Divides repeatedly by 4 and records the remainders. · Reads the remainders upward to get 302. · Checks by expanding 302₄ back to 50.
- **Accepted answers:** 302 · 302₄ · 302_4

## Transfer

### t1

- **Prompt:** A colour is stored as the hexadecimal value #2A5C. Convert each pair of hex digits to binary and explain why two hex digits are used for one byte. What decimal value does the middle pair 5C represent?
- **Why it transfers:** The lesson converts between bases and groups bits. The colour code uses the same grouping in a real format, and the middle pair asks for a decimal value, so the learner must move between hex, binary and base 10.
- **Answer:** #2A5C groups as 2A and 5C. 2A = 0010 1010₂; 5C = 0101 1100₂. Each hex digit is four bits, so two hex digits are eight bits, one byte. 5C = 5 × 16 + 12 = 92 in decimal.
- **Marking:** Converts 2A and 5C to eight-bit binary groups. · Explains that one byte is eight bits and each hex digit is four bits. · Converts 5C to 92 using place value and C = 12.

## Retrieval

- **x1 (next-day):** What are the place values in base 2? — answer: Powers of two: 1, 2, 4, 8, 16, … from the right.
- **x2 (week-later):** How do you convert a base-10 number to another base? — answer: Divide repeatedly by the base and read the remainders from last to first.
- **x3 (month-later):** Why does one hexadecimal digit represent four binary digits? — answer: Because 16 = 2⁴, so each hex place covers four binary places.

## Summary

- In base b, places are powers of b and digits run from 0 to b − 1.
- Expanding in powers of the base converts to base 10.
- Repeated division with remainders read upward converts from base 10.
- Hexadecimal groups four bits per digit because 16 = 2⁴.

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

