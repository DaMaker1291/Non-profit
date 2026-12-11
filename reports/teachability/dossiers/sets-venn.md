# Sets & Venn diagrams (`sets-venn`)

- Subject: **maths**
- Genome stage: **2**
- Genome prereqs: `probability-basics`
- Curriculum: GCSE Mathematics, probability and set notation: union, intersection and complement
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 360
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Use union, intersection and complement notation to describe the regions of a two-set Venn diagram.**
   - Evidence of success: For A = {1, 2, 3, 4, 5} and B = {4, 5, 6, 7}, the learner lists A ∪ B with seven elements and A ∩ B with two.
2. **Apply the addition rule P(A ∪ B) = P(A) + P(B) − P(A ∩ B) and explain why the overlap is subtracted.**
   - Evidence of success: For a survey with 18 football, 12 tennis and 5 both, the learner computes the number in either as 25 and the number in neither as 5.
3. **Translate a word problem into a Venn diagram and use the completed regions to answer a counting or probability question.**
   - Evidence of success: The learner fills the four regions from the total and the overlap, then answers a question about “only one” rather than “either”.

## Declared prior knowledge and check

Concept ids: `probability-basics`

- **d1:** What is the probability of an event that is certain?
  - Expected answer: 1, because every possible outcome is in the event.
  - Targets: probability-basics
- **d2:** If two events cannot happen together, how do you find the probability of either?
  - Expected answer: Add their probabilities, because there is no overlap to subtract.
  - Targets: probability-basics

## Introduction

**Hook:** A survey asks 30 pupils whether they play football or tennis. Eighteen play football, twelve play tennis, and five play both. Adding 18 and 12 gives 30, which would suggest nobody plays neither. But the five who play both have been counted twice. The correct count in at least one sport is 25, leaving five pupils outside both. A Venn diagram makes the double count visible.

**Why it matters:** Set notation is compact, but the compactness can hide the decision that matters: whether an element belongs to one set, the other, both or neither. The addition rule is not a formula to memorise; it is what happens when two lists overlap. This lesson builds the diagram from the overlap outward, so the arithmetic follows the regions rather than guessing which numbers to add or subtract.

## Explanation

### The four regions of a two-set diagram

Two sets divide the universal set into four regions: only A, only B, both, and neither. The union A ∪ B contains the first three; the intersection A ∩ B is the middle region; the complement of A is everything outside the A circle, including the neither region. A number written in a region belongs to exactly that combination, so the regions must not overlap in the diagram's meaning.

The “both” region is the one that causes double counting. If you add the number in A to the number in B, each member of the overlap is counted twice. Subtracting the overlap once repairs the count. This is the addition rule in words: count A, count B, then remove the duplication.

### Build from the overlap outward

When a problem gives the overlap, fill it first. Then subtract it from each set's total to get the “only” regions. Finally, subtract the three inside regions from the universal total to get “neither”. Filling in this order avoids the common error of putting the full set total in the only region, which counts the overlap twice again.

When the problem does not give the overlap, use the total and the neither count to find it. Let x be the overlap; the union is the sum of the set totals minus x, and the universal total is the union plus neither. Solving that equation is the same region logic with one unknown.

### “Either” and “only one” are different questions

“Plays football or tennis” usually means the union, including those who play both. “Plays only football” excludes the overlap. A question can turn on that word, and a correct diagram can still produce a wrong answer if the region is misread. Underline the exact phrase before selecting a region.

Probability follows the same regions. If a pupil is chosen at random, the probability of the union is the number in the union divided by the universal total. The complement's probability is one minus the event's probability, which is often faster than counting the outside region directly. The diagram and the probability rule should agree, and a mismatch usually means a region was filled from the wrong total. Checking the regions sum to the universal total catches that error immediately.

## Representations

### r1 — `maths.expression`

The union counts everything in either set; the intersection counts only the shared elements. The addition rule subtracts the shared part once.

```text
n(A ∪ B) = n(A) + n(B) − n(A ∩ B)
```

Caption: For A = {1, 2, 3, 4, 5} and B = {4, 5, 6, 7}, 5 + 4 − 2 = 7. The union has seven elements.

### r2 — `maths.expression`

The complement of A is everything outside A. Its probability is one minus the probability of A.

```text
P(A′) = 1 − P(A)
```

Caption: If 25 of 30 pupils play at least one of the two sports, the probability of neither is 5/30, which is also 1 − 25/30.

### r3 — `maths.graph`

The four regions are only A, only B, both and neither. Filling the overlap first makes the other regions follow by subtraction.

```text
football only = 18 − 5 = 13; tennis only = 12 − 5 = 7; both = 5; neither = 30 − 25 = 5
```

Caption: The union is 13 + 5 + 7 = 25. Adding 18 and 12 without subtracting the 5 would count the overlap twice.

Figure kind: venn; caption: Thirteen pupils play football only, seven tennis only, five play both and five play neither. The two circles together hold 25 of the 30 pupils, and the five outside both circles are the ones a count of the circles alone would miss.

## Worked examples

### w1: A = {1, 2, 3, 4, 5} and B = {4, 5, 6, 7}. Find A ∪ B, A ∩ B and the number in neither if the universal set is {1, 2, 3, 4, 5, 6, 7, 8}.

1. **Move:** List the shared elements: A ∩ B = {4, 5}, so the intersection has two elements.
   - **Why:** The intersection contains elements that appear in both sets. Listing it first makes the double count visible.
2. **Move:** Combine the sets without repeating the shared elements: A ∪ B = {1, 2, 3, 4, 5, 6, 7}, seven elements.
   - **Why:** The union contains each element once, even if it belongs to both sets. Repeating 4 and 5 would overcount the union.
3. **Move:** The universal set has 8, and the union has 7, so one element, 8, is in neither.
   - **Why:** The neither region is the complement of the union. It is found by subtracting the union from the universal total.

**Answer:** A ∪ B has 7 elements, A ∩ B has 2, and 1 element is in neither.

### w2: In a class of 30, 18 play football, 12 play tennis and 5 play both. How many play at least one, and how many play neither?

1. **Move:** Put 5 in the both region, then subtract: football only = 18 − 5 = 13 and tennis only = 12 − 5 = 7.
   - **Why:** The set totals include the overlap. Subtracting it once gives the regions that belong to only one set.
2. **Move:** Add the three inside regions: 13 + 5 + 7 = 25 play at least one.
   - **Why:** The union is the sum of the disjoint regions. Adding 18 and 12 directly would count the five twice and give 30.
3. **Move:** Subtract from the class total: 30 − 25 = 5 play neither.
   - **Why:** The neither region is outside both circles. It is not part of either set total.

**Answer:** 25 play at least one sport and 5 play neither.

## Misconceptions taught

### m1

- **Belief:** The number in A ∪ B is always n(A) + n(B).
- **Why it fails:** That sum counts every element in the overlap twice. If five pupils play both sports, adding 18 and 12 counts those five twice, producing 30 instead of 25. The union needs the overlap subtracted once.
- **Correction:** Use n(A ∪ B) = n(A) + n(B) − n(A ∩ B). If the overlap is unknown, fill the Venn regions or solve for it using the total.
- **Contrast:** wrong: 18 + 12 = 30 play at least one. · right: 18 + 12 − 5 = 25 play at least one.

### m2

- **Belief:** “A or B” means only A or only B, never both.
- **Why it fails:** In set notation, “or” is inclusive unless the question says “exclusive”. A ∪ B includes the intersection. A pupil who plays both still plays football or tennis, so excluding them undercounts the union.
- **Correction:** Read “or” as “at least one” and “only” as the exclusive region. If the question means one but not both, it will usually say “only one” or “exactly one”.
- **Contrast:** wrong: Football or tennis means 13 + 7 = 20. · right: Football or tennis includes both, so 13 + 7 + 5 = 25.

## Guided practice

### p1

- **Prompt:** If n(A) = 10, n(B) = 7 and n(A ∩ B) = 3, what is n(A ∪ B)?
- **Hint:** Add the set sizes and subtract the overlap once.
- **Answer:** 10 + 7 − 3 = 14.
- **Feedback:** correct: You removed the double count. · incorrect: Adding 10 and 7 counts the three shared elements twice. Subtracting 3 gives 14.

### p2

- **Prompt:** In a survey, 20 like tea, 15 like coffee and 8 like both. How many like at least one?
- **Hint:** Use the addition rule with the overlap.
- **Answer:** 20 + 15 − 8 = 27.
- **Feedback:** correct: You subtracted the overlap once from the sum. · incorrect: The overlap is counted in both totals, so 20 + 15 − 8 = 27 like at least one.

### p3

- **Prompt:** A class of 25 has 12 cyclists and 9 swimmers, with 4 who do both. How many do neither?
- **Hint:** Find the union first, then subtract from 25.
- **Answer:** Union = 12 + 9 − 4 = 17, so 25 − 17 = 8 do neither.
- **Feedback:** correct: You found the union before using the class total. · incorrect: The union is 17. The neither group is 25 − 17 = 8, not 25 − 12 − 9.

## Assessment

### a1 — `short-answer`

- **Prompt:** A = {2, 4, 6, 8} and B = {6, 8, 10}. How many elements are in A ∪ B?
- **Model answer:** 5
- **Marking criteria:** Combines the sets without repeating 6 and 8. · Counts the five distinct elements 2, 4, 6, 8, 10.
- **Accepted answers:** 5 · five

### a2 — `short-answer`

- **Prompt:** In a class of 30, 17 pupils like tea, 14 like coffee and 6 like both. How many like neither?
- **Model answer:** 5
- **Marking criteria:** Finds the union as 17 + 14 − 6 = 25. · Subtracts the union from 30 to get 5.
- **Accepted answers:** 5 · five

### a3 — `constructed-response`

- **Prompt:** Explain why n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Use a survey with an overlap to support your explanation.
- **Model answer:** Adding n(A) and n(B) counts every element in the intersection twice, once as a member of A and once as a member of B. Subtracting n(A ∩ B) once removes the duplicate. In a class where 18 play football, 12 play tennis and 5 play both, 18 + 12 − 5 = 25 play at least one, not 30.
- **Marking criteria:** Explains the double count of the intersection. · Subtracts the intersection once to correct it. · Supports the rule with a numerical survey example.

### a4 — `constructed-response`

- **Prompt:** In a class of 30, 17 pupils like tea, 14 like coffee and 6 like both. Find the number who like exactly one drink and the number who like neither. Explain why “exactly one” is not the same as the union.
- **Model answer:** Only tea is 17 − 6 = 11 and only coffee is 14 − 6 = 8, so exactly one is 11 + 8 = 19. The union is 17 + 14 − 6 = 25, which includes the 6 who like both. The number who like neither is 30 − 25 = 5. “Exactly one” excludes the overlap; the union includes it, so the two counts answer different questions.
- **Marking criteria:** Subtracts the overlap from each group: 17 − 6 = 11 and 14 − 6 = 8. · Adds to get 19 for exactly one. · Computes the union 25 and the neither count 5. · Explains that the union includes the overlap while exactly one excludes it.

## Transfer

### t1

- **Prompt:** A school surveys 120 pupils about two clubs. 70 join chess, 45 join coding, and 20 join neither. Find the number who join both, then the probability that a randomly chosen pupil joins exactly one club.
- **Why it transfers:** The lesson builds a diagram from a known overlap. This survey gives the neither count instead, so the learner must solve for the overlap and then distinguish “exactly one” from the union.
- **Answer:** The union is 120 − 20 = 100. Let x be the overlap; 70 + 45 − x = 100, so x = 15 join both. Exactly one is (70 − 15) + (45 − 15) = 40 + 30 = 70, so the probability is 70/120 = 7/12.
- **Marking:** Subtracts the neither count to find the union. · Solves for the overlap using the addition rule. · Computes exactly one, not the union, and divides by the universal total.

## Retrieval

- **x1 (next-day):** What does A ∩ B contain? — answer: The elements that belong to both A and B.
- **x2 (week-later):** How is the complement of A written and what does it contain? — answer: A′ contains everything in the universal set that is not in A.
- **x3 (month-later):** Why is the overlap subtracted in the addition rule? — answer: It is counted once in each set total, so subtracting it once removes the duplicate.

## Summary

- A two-set Venn diagram has four regions: only A, only B, both and neither.
- The union counts everything in either set; the intersection counts only the shared elements.
- n(A ∪ B) = n(A) + n(B) − n(A ∩ B) removes the double count.
- “Either” includes both; “only one” excludes the overlap.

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

