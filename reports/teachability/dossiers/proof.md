# Proof & reasoning (`proof`)

- Subject: **maths**
- Genome stage: **4**
- Genome prereqs: `algebra-expressions`, `inequalities`
- Curriculum: GCSE Mathematics, algebra: algebraic proof and reasoning
- Declared level: Key Stage 4, Higher
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 355
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Represent odd and even integers algebraically and use the representations to prove a general statement.**
   - Evidence of success: The learner proves that the sum of two odd numbers is even by writing 2m + 1 and 2n + 1 and simplifying to 2(m + n + 1).
2. **Disprove a universal statement with a single counterexample and explain why one is enough.**
   - Evidence of success: The learner disproves “n² is odd for every integer n” with n = 2 and states that the universal claim requires every case.
3. **Distinguish proof by exhaustion, direct algebraic proof and disproof by counterexample, and choose the appropriate method.**
   - Evidence of success: The learner chooses exhaustion for a statement about digits, algebra for a statement about all integers, and a counterexample for a false universal claim.

## Declared prior knowledge and check

Concept ids: `algebra-expressions`, `inequalities`

- **d1:** How would you write an even integer in algebra?
  - Expected answer: 2n for an integer n, because it is a multiple of 2.
  - Targets: algebra-expressions
- **d2:** What does it mean for a statement to hold for all integers?
  - Expected answer: Every integer must satisfy it; one exception is enough to disprove the universal claim.
  - Targets: inequalities

## Introduction

**Hook:** Someone says every odd number squared is one more than a multiple of eight. Checking 3, 5 and 7 works, but that is not a proof; the next odd number might fail. A proof must cover every case, not a sample. The same distinction decides how to react to a claim: one counterexample disproves a universal statement, while any number of examples cannot prove one.

**Why it matters:** Proof is where mathematics stops being a set of calculations and becomes an argument. The lesson separates three methods that are often blurred: direct algebra for “all integers”, exhaustion for a finite set of cases, and a counterexample for a false claim. It also treats notation as part of the reasoning: an odd number is 2n + 1, not “an odd-looking number”, and the algebra must end in the form the claim requires.

## Explanation

### Algebra turns a pattern into a general statement

An even integer is 2n and an odd integer is 2n + 1 for some integer n. These forms are not examples; they cover every integer of that parity. Consecutive integers can be written n and n + 1, and consecutive odd integers as 2n + 1 and 2n + 3. The representation carries the property the proof needs, so the algebra can manipulate it without losing generality.

A direct proof starts from the definitions, performs valid algebraic steps and ends in the form the claim requires. To prove a sum is even, the final expression must be 2 times an integer. To prove a product is a multiple of 3, it must be 3 times an integer. Ending with “it looks even” is not enough; the structure has to be visible.

### One counterexample defeats a universal claim

A statement of the form “for all n” is false as soon as one valid n fails. The counterexample must satisfy the statement's conditions; testing n = 0 against a claim about positive integers is not a counterexample. Once a valid exception is found, the universal claim is disproved and no further cases are needed.

A counterexample does not prove the statement false for every value; it proves the universal claim is false. Other values may still satisfy it. The correct conclusion is precise: “the statement is not true for all n, because n = 2 fails”. Saying “the statement is always false” overstates what one exception establishes.

### Exhaustion is for a finite set of cases

Proof by exhaustion checks every possible case. It is appropriate when the cases are finite and small, such as the last digit of a square or the possible remainders modulo 4. It is not appropriate for all integers, because there are infinitely many and no finite checklist can cover them.

The method needs a reason that the list is complete. “I checked 1, 2 and 3” is not exhaustion unless the statement is only about those three values. Stating the case split and why it covers every possibility is part of the proof, not administrative detail. Without that justification, the work is a sample, and a sample cannot establish a universal claim. That is the standard every exhaustion proof must meet.

## Representations

### r1 — `maths.expression`

The algebraic forms encode parity for every integer. The proof manipulates these forms and ends with the structure the claim requires.

```text
odd: 2n + 1; even: 2n; consecutive: n and n + 1
```

Caption: The sum (2m + 1) + (2n + 1) = 2(m + n + 1), which is even because m + n + 1 is an integer.

### r2 — `maths.expression`

A direct proof of the sum of two consecutive squares being odd ends with an odd form, not merely an example.

```text
n² + (n + 1)² = 2n² + 2n + 1 = 2(n² + n) + 1
```

Caption: The final expression is one more than twice an integer, so it is odd for every integer n.

### r3 — `maths.expression`

A counterexample is a valid value that makes the universal claim false. It must meet the statement's hypotheses.

```text
Claim: n² is odd for every integer n. Counterexample: n = 2, n² = 4, which is even.
```

Caption: One valid exception disproves the universal claim. It does not show that n² is always even; other values may be odd.

## Worked examples

### w1: Prove that the sum of two odd integers is even.

1. **Move:** Let the odd integers be 2m + 1 and 2n + 1 for integers m and n.
   - **Why:** The form 2m + 1 represents every odd integer, not a particular example. Two different letters allow the two numbers to be different.
2. **Move:** Add: (2m + 1) + (2n + 1) = 2m + 2n + 2.
   - **Why:** The constants 1 + 1 combine to 2, and the terms with m and n remain. No assumption has been made about the values.
3. **Move:** Factor out 2: 2(m + n + 1). Since m + n + 1 is an integer, the sum is even.
   - **Why:** The definition of even is exactly “2 times an integer”. The factor 2 is the proof, not a coincidence of the example.

**Answer:** The sum is 2(m + n + 1), which is even for all integers m and n.

### w2: Prove that the sum of the squares of two consecutive integers is odd.

1. **Move:** Let the consecutive integers be n and n + 1.
   - **Why:** Consecutive integers differ by one, so one letter and a shift covers every pair.
2. **Move:** Expand: n² + (n + 1)² = n² + n² + 2n + 1 = 2n² + 2n + 1.
   - **Why:** The middle term 2n comes from expanding the bracket. Collecting like terms is valid for every n.
3. **Move:** Factor: 2(n² + n) + 1, which is one more than an even number and therefore odd.
   - **Why:** The form 2k + 1 is the definition of odd. The proof ends with the required structure, not with a checked example.

**Answer:** The sum is 2(n² + n) + 1, which is odd for every integer n.

## Misconceptions taught

### m1

- **Belief:** Checking several examples proves a statement for all integers.
- **Why it fails:** Examples can only show that the statement holds for those values. They cannot rule out a later exception. A universal claim needs an argument that covers every integer, such as the algebraic form 2n + 1 or a complete case split.
- **Correction:** Use algebra for an infinite set and exhaustion only for a genuinely finite set. State why the representation covers every case, not just the ones tested.
- **Contrast:** wrong: It works for 1, 2 and 3, so it works for all n. · right: Write the general forms and prove the result for arbitrary n.

### m2

- **Belief:** One counterexample proves the statement is false for every value.
- **Why it fails:** A counterexample disproves the universal claim, but it says nothing about other values. The statement “all n satisfy P” is false, yet P may still hold for many n. The conclusion must match what the counterexample establishes.
- **Correction:** Say “the statement is not true for all n, because n = 2 fails”. Do not claim the property never holds without a separate proof.
- **Contrast:** wrong: n = 2 fails, so n² is never odd. · right: n = 2 fails, so the claim that n² is always odd is false.

## Guided practice

### p1

- **Prompt:** Write an expression for an odd integer and explain why it covers every odd integer.
- **Hint:** An odd integer is one more than a multiple of two.
- **Answer:** 2n + 1 for an integer n; every odd integer is one more than an even integer.
- **Feedback:** correct: You used the definition of odd rather than an example. · incorrect: The form 2n + 1 covers every odd integer because every odd number is one more than a multiple of 2.

### p2

- **Prompt:** Disprove the claim “n² is odd for every integer n”.
- **Hint:** Find an integer whose square is even.
- **Answer:** n = 2 gives n² = 4, which is even, so the universal claim is false.
- **Feedback:** correct: You gave a valid counterexample and drew the precise conclusion. · incorrect: n = 2 is a valid integer and 2² = 4 is even. One valid exception is enough to disprove the universal claim.

### p3

- **Prompt:** Prove that the product of two odd integers is odd.
- **Hint:** Write both as 2m + 1 and 2n + 1, expand, then factor out 2 with a remainder of 1.
- **Answer:** (2m + 1)(2n + 1) = 4mn + 2m + 2n + 1 = 2(2mn + m + n) + 1, which is odd.
- **Feedback:** correct: You expanded and ended with the 2k + 1 structure. · incorrect: The product expands to 4mn + 2m + 2n + 1. Factoring 2 from the first three terms leaves 2(2mn + m + n) + 1, which is odd.

## Assessment

### a1 — `short-answer`

- **Prompt:** Write an expression for an even integer in terms of an integer n.
- **Model answer:** 2n
- **Marking criteria:** Uses the definition of even as a multiple of 2. · States that n is an integer.
- **Accepted answers:** 2n · 2 n · 2n where n is an integer

### a2 — `short-answer`

- **Prompt:** Give a counterexample to “n² is even for every integer n”.
- **Model answer:** 1
- **Marking criteria:** Chooses an integer whose square is odd. · Recognises that one valid exception disproves the universal claim.
- **Accepted answers:** 1 · n = 1 · one

### a3 — `constructed-response`

- **Prompt:** Prove that the product of two even integers is divisible by 4. State clearly why your algebra covers every pair of even integers.
- **Model answer:** Let the even integers be 2m and 2n for integers m and n. Their product is (2m)(2n) = 4mn. Since mn is an integer, the product is 4 times an integer, which is exactly the definition of divisible by 4. The letters m and n represent arbitrary integers, so the argument covers every pair of even integers.
- **Marking criteria:** Represents the two even integers as 2m and 2n. · Multiplies to 4mn and identifies 4 as a factor. · Explains why the representation covers every pair of even integers.

### a4 — `constructed-response`

- **Prompt:** For each statement, choose direct algebraic proof, proof by exhaustion, or disproof by counterexample. Justify the choice and carry it out. (i) n² + n is even for every integer n. (ii) Every odd integer from 3 to 7 is prime. (iii) Every prime number is odd.
- **Model answer:** (i) Direct algebraic proof: n² + n = n(n + 1), the product of consecutive integers. One of them is even, so the product is even for every integer n. (ii) Exhaustion: the odd integers from 3 to 7 are 3, 5 and 7, and each is prime. The list is finite and complete, so checking all three proves the statement. (iii) Counterexample: 2 is prime and is not odd, so the universal statement is false. One valid counterexample is enough. The method must match the shape of the claim: algebra for all integers, exhaustion only for a finite complete list, and a counterexample to disprove a universal claim.
- **Marking criteria:** Chooses direct algebraic proof for (i) and factorises n(n + 1), explaining why one factor is even (1 mark). · Chooses exhaustion for (ii) and checks the complete finite list 3, 5, 7 (1 mark). · Chooses counterexample for (iii) and gives 2 as a prime that is not odd (1 mark). · Explains why each method is appropriate rather than only giving the answers (1 mark).

## Transfer

### t1

- **Prompt:** A student claims that every odd number can be written as the sum of two prime numbers. Test the claim for 9, 11 and 15, then explain whether the tests prove or disprove it. If you find a counterexample, state exactly what it establishes.
- **Why it transfers:** The lesson proves algebraic statements about all integers. The prime-sum claim is a universal statement about odd numbers where examples and a counterexample play different roles, so the learner must apply the logic of disproof rather than algebra.
- **Answer:** 9 = 2 + 7 works, and 15 = 2 + 13 works, but 11 cannot be written as the sum of two primes: the only decompositions are 2 + 9, 3 + 8, 5 + 6 and 7 + 4, and each pair contains a composite number. So 11 is a counterexample and the universal claim is false. The successful cases for 9 and 15 do not prove the claim, because a universal statement needs an argument covering every odd number; one valid exception is enough to disprove it.
- **Marking:** Tests the stated values correctly and distinguishes a prime from a composite summand. · Explains that successful examples do not prove a universal claim. · States that one valid counterexample would disprove it and no conclusion beyond the tested cases follows.

## Retrieval

- **x1 (next-day):** How do you write an even integer algebraically? — answer: 2n for an integer n.
- **x2 (week-later):** What is disproof by counterexample? — answer: Finding one valid case that makes a universal statement false, which is enough to disprove the statement.
- **x3 (month-later):** When is proof by exhaustion appropriate? — answer: When the statement concerns a finite, complete set of cases that can each be checked.

## Summary

- Represent even and odd integers as 2n and 2n + 1 so an argument covers every case.
- A direct proof ends in the structure the claim requires, such as 2k for even or 2k + 1 for odd.
- One valid counterexample disproves a universal statement; examples cannot prove one.
- Exhaustion is valid only when the case list is genuinely complete and finite.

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

