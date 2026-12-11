# Logic & truth tables (`logic-maths`)

- Subject: **maths**
- Genome stage: **3**
- Genome prereqs: `sets-venn`
- Curriculum: GCSE Mathematics, algebra and proof: propositions, connectives and truth tables
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 358
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Combine propositions with AND, OR and NOT and evaluate the result for given truth values.**
   - Evidence of success: The learner completes a four-row truth table for P AND Q and identifies the single true row.
2. **Construct a truth table for an implication and distinguish it from its converse.**
   - Evidence of success: The learner states that P → Q is false only when P is true and Q is false, and that the converse Q → P is a different proposition.
3. **Use a truth table to test whether two compound propositions are logically equivalent.**
   - Evidence of success: The learner compares the columns for NOT (P AND Q) and (NOT P) OR (NOT Q) and shows they match.

## Declared prior knowledge and check

Concept ids: `sets-venn`

- **d1:** What does the intersection of two sets contain?
  - Expected answer: The elements in both sets; it corresponds to AND.
  - Targets: sets-venn
- **d2:** What does the union of two sets contain?
  - Expected answer: The elements in either set or both; it corresponds to OR.
  - Targets: sets-venn

## Introduction

**Hook:** A website says: “If you are a member, you get free delivery.” When is that promise broken? Only when someone is a member and does not get free delivery. A non-member getting free delivery does not break it, and a non-member not getting it does not break it either. That asymmetry is the truth table for implication, and it is why “if” is not the same as “if and only if”.

**Why it matters:** Logic turns everyday connectives into rules with exact truth conditions. AND, OR and NOT behave like intersection, union and complement, which is why set diagrams and truth tables reinforce each other. Implication is the one that surprises people: it is false only in the case where the premise is true and the conclusion is false. This lesson builds truth tables systematically so the result is checked rather than guessed.

## Explanation

### Propositions and the basic connectives

A proposition is a statement that is either true or false, not a question or a command. “It is raining” is a proposition; “Is it raining?” is not. Compound propositions combine simpler ones with AND, OR and NOT. P AND Q is true only when both are true. P OR Q is true when at least one is true, including the case where both are.

NOT reverses the truth value. These connectives match set operations: AND is intersection, OR is union, NOT is complement. A truth table lists every combination of truth values for the inputs and evaluates the compound statement for each row. With two inputs there are four rows; with three, eight. The number doubles with each additional proposition.

### Implication has one false case

P → Q means “if P then Q”. It is false only when P is true and Q is false. In every other row it is true, including the rows where P is false. This is not a claim that P causes Q; it is a promise that the combination P true and Q false does not occur. A false premise makes the implication vacuously true.

The converse Q → P swaps the premise and conclusion and is a different proposition. “If it is a square, it is a rectangle” is true, but its converse “if it is a rectangle, it is a square” is false. The inverse and contrapositive are further variations; the contrapositive NOT Q → NOT P is logically equivalent to the original implication, while the converse is not.

### Truth tables test equivalence

Two compound propositions are logically equivalent when their truth tables have identical output columns for every row. This is a mechanical check that does not depend on intuition. For example, NOT (P AND Q) and (NOT P) OR (NOT Q) have the same column, which is one of De Morgan's laws.

A single mismatching row is enough to disprove equivalence. Construct the tables with the same input order and compare row by row. The table is also a proof: it covers every possible case, so no counterexample can be hiding outside it. That completeness is why truth tables are accepted as a rigorous method for finite propositional logic.

## Representations

### r1 — `maths.expression`

AND is true only when both inputs are true. OR is true when at least one is true.

```text
P AND Q; P OR Q
```

Caption: For P true and Q false, P AND Q is false, while P OR Q is true. The connectives differ on exactly that row.

### r2 — `maths.expression`

An implication is false only when the premise is true and the conclusion is false.

```text
P → Q is false exactly when P is true and Q is false
```

Caption: The three other rows are true, including the rows where P is false. The promise is not broken by a false premise.

### r3 — `maths.expression`

De Morgan's law rewrites a negated conjunction as a disjunction of negations.

```text
NOT (P AND Q) = (NOT P) OR (NOT Q)
```

Caption: The two expressions have identical truth columns. A truth table proves the equivalence by covering all four rows.

### r4 — `maths.expression`

A truth table is a grid with one row per combination of inputs. The table below is the complete four-row table for two propositions; read across a row to evaluate each compound statement.

```text
P  Q  |  P AND Q  |  P OR Q  |  P → Q
T  T  |    T      |    T     |    T
T  F  |    F      |    T     |    F
F  T  |    F      |    T     |    T
F  F  |    F      |    F     |    T
```

Caption: The AND column is true only in the first row. The OR column is true in the first three rows. The implication is false only in the second row, where P is true and Q is false. A screen reader can read each row as a sentence: P true, Q false, P AND Q false, P OR Q true, P implies Q false.

## Worked examples

### w1: Construct the truth table for P AND Q and state when it is true.

1. **Move:** List the four combinations of P and Q: TT, TF, FT, FF.
   - **Why:** Two propositions have two possible values each, so there are 2 × 2 = 4 rows. Every combination must appear exactly once.
2. **Move:** Evaluate AND on each row: TT gives true; TF, FT and FF give false.
   - **Why:** AND requires both inputs to be true. A single false input makes the conjunction false.
3. **Move:** The compound proposition is true only in the TT row.
   - **Why:** That is the only row where both P and Q hold. The other three rows each contain at least one false.
4. **Move:** Write the table: P Q | P AND Q; T T | T; T F | F; F T | F; F F | F.
   - **Why:** The grid lists every combination, so the single true row for P AND Q is visible without guessing.

**Answer:** P AND Q is true only when both P and Q are true.

### w2: Construct the truth table for P → Q and explain why it is true when P is false.

1. **Move:** List the four rows: TT, TF, FT, FF.
   - **Why:** The implication has two inputs, so the same four combinations apply.
2. **Move:** Mark the implication false only in the TF row, where P is true and Q is false.
   - **Why:** That is the only case that breaks the promise “if P then Q”. The other rows do not exhibit P true with Q false.
3. **Move:** The FT and FF rows are true because the premise is false; the implication is vacuously satisfied.
   - **Why:** A false premise cannot produce the forbidden combination. The statement does not claim that P is true, only what follows if it is.
4. **Move:** Write the table: P Q | P → Q; T T | T; T F | F; F T | T; F F | T.
   - **Why:** The grid makes the single false row for P → Q visible and confirms that every row with a false premise is true.

**Answer:** P → Q is false only when P is true and Q is false; all other rows are true.

## Misconceptions taught

### m1

- **Belief:** P → Q is false whenever Q is false.
- **Why it fails:** If P is also false, the implication is true because the forbidden combination (P true, Q false) has not occurred. For example, “if it is a square, it has four sides” is not refuted by a triangle, which is not a square and does not have four sides.
- **Correction:** Check the premise first. The implication fails only in the row where P is true and Q is false. A false Q with a false P does not break it.
- **Contrast:** wrong: P false, Q false makes P → Q false. · right: P false, Q false makes P → Q true.

### m2

- **Belief:** A statement and its converse are logically equivalent.
- **Why it fails:** Swapping premise and conclusion changes the truth conditions. “If it is a square, it is a rectangle” is true, but “if it is a rectangle, it is a square” is false for a non-square rectangle. The two propositions have different truth tables.
- **Correction:** Write the converse separately and test it with a counterexample. Only the contrapositive is equivalent to the original implication.
- **Contrast:** wrong: P → Q and Q → P are the same. · right: P → Q and Q → P can differ; only NOT Q → NOT P is equivalent to P → Q.

## Guided practice

### p1

- **Prompt:** If P is true and Q is false, what is P OR Q?
- **Hint:** OR needs at least one true input.
- **Answer:** True.
- **Feedback:** correct: You applied the inclusive OR. · incorrect: OR is true when at least one input is true. Since P is true, P OR Q is true even though Q is false.

### p2

- **Prompt:** If P is true and Q is false, what is P → Q?
- **Hint:** This is the one row where the implication fails.
- **Answer:** False.
- **Feedback:** correct: You identified the only false row for implication. · incorrect: An implication is false when the premise is true and the conclusion is false, so P → Q is false here.

### p3

- **Prompt:** How many rows does a truth table with three propositions need?
- **Hint:** Each proposition doubles the number of combinations.
- **Answer:** 8 rows.
- **Feedback:** correct: You used 2³ = 8. · incorrect: Three propositions give 2 × 2 × 2 = 8 combinations, so the table needs 8 rows.

## Assessment

### a1 — `short-answer`

- **Prompt:** If P is false and Q is true, what is the truth value of P → Q?
- **Model answer:** true
- **Marking criteria:** Recalls that implication fails only when the premise is true and the conclusion is false. · Recognises that a false premise makes this implication vacuously true.
- **Accepted answers:** true · True · yes

### a2 — `short-answer`

- **Prompt:** What is the contrapositive of “if P then Q”.
- **Model answer:** if not Q then not P
- **Marking criteria:** Negates both parts and swaps their order. · Distinguishes it from the converse.
- **Accepted answers:** if not q then not p · if not Q then not P · not Q implies not P · ¬Q → ¬P

### a3 — `constructed-response`

- **Prompt:** Use a truth table to show that NOT (P AND Q) is equivalent to (NOT P) OR (NOT Q). Explain what the table proves.
- **Model answer:** The four rows are TT, TF, FT, FF. P AND Q is true only in TT, so NOT (P AND Q) is false only in TT and true in the other three rows. NOT P is false in the T rows and true in the F rows; NOT Q is false in the T rows for Q and true otherwise. Their OR is false only in TT and true in the other three rows. The output columns match in every row, so the propositions are equivalent.
- **Marking criteria:** Lists all four input combinations. · Evaluates both compound propositions row by row. · Shows identical output columns and concludes equivalence.

### a4 — `short-answer`

- **Prompt:** Write the converse of “if it is a square, then it is a rectangle”, and say whether the converse is true.
- **Model answer:** The converse is “if it is a rectangle, then it is a square”. It is false: a non-square rectangle is a counterexample.
- **Marking criteria:** Swaps the premise and conclusion. · States that the converse is false. · Gives a non-square rectangle as a counterexample.

## Transfer

### t1

- **Prompt:** A security rule says: “The alarm sounds if the door is opened AND the code is not entered.” Write the rule using P and Q, state when it is false, and explain how the contrapositive describes the same rule.
- **Why it transfers:** The lesson evaluates connectives and implications. The security rule combines AND and NOT in a real conditional, so the learner must translate the sentence, identify the false case and form the contrapositive without changing the meaning.
- **Answer:** Let P be “the door is opened” and Q be “the code is entered”. The rule is P AND NOT Q → alarm. It is false when the door is opened, the code is not entered, and the alarm does not sound. The contrapositive is: if the alarm does not sound, then it is not the case that (P and not Q), which means the door was not opened or the code was entered.
- **Marking:** Translates the sentence into P AND NOT Q implying the alarm. · Identifies the false case as the premise true and the alarm false. · Forms the contrapositive correctly using De Morgan's law.

## Retrieval

- **x1 (next-day):** When is P AND Q true? — answer: Only when both P and Q are true.
- **x2 (week-later):** When is P → Q false? — answer: Only when P is true and Q is false.
- **x3 (month-later):** What is the contrapositive of P → Q, and how does it relate to the original? — answer: NOT Q → NOT P; it is logically equivalent to P → Q.

## Summary

- AND requires both inputs; OR requires at least one; NOT reverses the value.
- An implication is false only when the premise is true and the conclusion is false.
- The converse swaps the parts and is not equivalent; the contrapositive is equivalent.
- Truth tables compare every row and prove logical equivalence when the output columns match.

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

