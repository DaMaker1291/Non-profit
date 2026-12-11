# Matrices (`matrices-intro`)

- Subject: **maths**
- Genome stage: **5**
- Genome prereqs: `simultaneous`, `vectors`
- Curriculum: A-level/Further Mathematics, matrices and transformations
- Declared level: Key Stage 5
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 427
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Multiply compatible matrices and explain why the order of multiplication matters.**
   - Evidence of success: The learner multiplies a 2×2 by a 2×2 matrix by taking row-by-column dot products, and shows that reversing the order can change the result.
2. **Compute a 2×2 determinant and interpret its sign and magnitude as area scaling and orientation.**
   - Evidence of success: For the matrix with rows (2, 3) and (1, 4), the learner computes determinant 5 and explains that areas are scaled by 5.
3. **Explain why a zero determinant means no inverse and a collapse of the plane.**
   - Evidence of success: The learner states that a zero determinant sends a 2D region to a line or point, so distinct inputs can map to the same output and no inverse can recover them.

## Declared prior knowledge and check

Concept ids: `simultaneous`, `vectors`

- **d1:** How does a vector represent a translation?
  - Expected answer: By its components: the horizontal and vertical displacements applied to every point.
  - Targets: vectors
- **d2:** What does it mean for two equations to be solved simultaneously?
  - Expected answer: The solution values satisfy both equations at the same time, usually the point where their graphs meet.
  - Targets: simultaneous

## Introduction

**Hook:** A computer rotates an image by 90°, then reflects it. Applying the transformations in the other order gives a different picture. Matrices make that order explicit: each transformation is an array, and multiplying the arrays composes the operations. The product is not commutative, which is why “rotate then reflect” is not the same instruction as “reflect then rotate”.

**Why it matters:** A matrix is often introduced as a grid of numbers to multiply by a rule. The rule is row-by-column because each output component is a dot product of a row with the input vector. Once that is clear, the determinant and inverse have geometric meanings: area scaling and undoing a transformation. This lesson keeps the geometry beside the arithmetic so the formulas are not arbitrary.

## Explanation

### Matrix multiplication composes transformations

A 2×2 matrix maps a vector to another vector. The first row computes the first output component from the input components; the second row computes the second. Multiplying two matrices means applying one transformation and then the other. The row-by-column rule is exactly the composition: each entry is the dot product of a row from the left matrix with a column from the right.

The inner dimensions must match: a 2×3 matrix can multiply a 3×2 matrix, producing a 2×2 result, but the reverse order produces a 3×3 result. Even when both products exist, AB and BA are usually different. Matrix multiplication is associative but not commutative, which matches the fact that transformations do not generally commute.

### The determinant measures area scaling

For a 2×2 matrix with rows (a, b) and (c, d), the determinant is ad − bc. Its absolute value is the factor by which the transformation scales area. A determinant of 5 means a unit square maps to a shape with area 5; a determinant of 0.5 shrinks areas by half. The sign records whether orientation is preserved or reversed.

A negative determinant means the transformation reflects the plane, reversing clockwise and anticlockwise. A zero determinant means the image collapses to a line or a point: area becomes zero, distinct inputs can share an output, and the transformation cannot be undone. That is why the inverse formula divides by the determinant and fails when it is zero.

Determinants multiply when transformations are composed: det(AB) = det(A)det(B). If A doubles area and B triples it, applying B and then A scales area by six. A rotation matrix has determinant 1 because it preserves area and orientation; a reflection matrix has determinant −1 because it preserves area but reverses orientation. A rotation followed by a reflection therefore has determinant −1. The product rule is a consequence of composition, not a separate fact to memorise.

### Inverses undo a transformation

The inverse of a 2×2 matrix swaps the diagonal entries, changes the signs of the off-diagonal entries, and divides by the determinant. Multiplying a matrix by its inverse gives the identity matrix, which leaves every vector unchanged. The inverse exists exactly when the determinant is non-zero.

Inverse matrices solve simultaneous equations written as a matrix equation. If A times x equals b, then x equals A inverse times b, provided A is invertible. This is the same elimination method in compact form; the determinant condition is the matrix version of “the equations are independent”. When the determinant is zero, the equations share a dependency and the system has either no solution or infinitely many. That is the singular case.

## Representations

### r1 — `maths.expression`

Each entry of a product is a row of the left matrix dotted with a column of the right matrix. The inner dimensions must agree.

```text
[[a, b], [c, d]] × [[e, f], [g, h]] = [[ae + bg, af + bh], [ce + dg, cf + dh]]
```

Caption: The top-left entry uses the first row and first column; the top-right uses the first row and second column. The pattern is row-by-column throughout.

### r2 — `maths.expression`

The determinant is the difference of the diagonal products. Its absolute value scales area and its sign records orientation.

```text
det [[a, b], [c, d]] = ad − bc
```

Caption: For [[2, 3], [1, 4]], det = 8 − 3 = 5, so areas are multiplied by 5 and orientation is preserved.

### r3 — `maths.expression`

The inverse swaps the diagonal, negates the off-diagonal and divides by the determinant. It exists only when the determinant is non-zero.

```text
A⁻¹ = (1/(ad − bc)) [[d, −b], [−c, a]]
```

Caption: For A = [[2, 3], [1, 4]], A⁻¹ = (1/5)[[4, −3], [−1, 2]]. Multiplying A by this gives the identity.

## Worked examples

### w1: Multiply A = [[1, 2], [3, 4]] by B = [[2, 0], [1, 1]].

1. **Move:** Compute the top-left entry: 1×2 + 2×1 = 4.
   - **Why:** The first row of A dots the first column of B. Both products use the same inner index, which is why the dimensions must match.
2. **Move:** Compute the top-right: 1×0 + 2×1 = 2. The bottom-left is 3×2 + 4×1 = 10.
   - **Why:** Each output entry pairs a row of A with a column of B. The positions come from the row and column indices, not from the order of the numbers.
3. **Move:** Compute the bottom-right: 3×0 + 4×1 = 4. The product is [[4, 2], [10, 4]].
   - **Why:** All four entries follow the same rule. Reversing the order would generally produce a different matrix.

**Answer:** AB = [[4, 2], [10, 4]].

### w2: Find the determinant of A = [[2, 3], [1, 4]] and explain what it says about the transformation.

1. **Move:** Compute ad − bc = 2×4 − 3×1 = 8 − 3 = 5.
   - **Why:** The determinant is the difference of the diagonal products. The subtraction is what makes a zero determinant possible when the rows are dependent.
2. **Move:** The absolute value 5 means areas are scaled by 5.
   - **Why:** A unit square maps to a parallelogram whose area is the determinant. A factor larger than one enlarges areas.
3. **Move:** The determinant is 5; the positive sign means orientation is preserved, and the non-zero value means an inverse exists.
   - **Why:** A negative determinant would reverse orientation; zero would collapse area and make the matrix non-invertible.

**Answer:** det A = 5; areas scale by 5, orientation is preserved, and A is invertible.

### w3: Find the inverse of A = [[2, 3], [1, 4]] and check one entry of the product A A⁻¹.

1. **Move:** Compute the determinant: 2×4 − 3×1 = 5.
   - **Why:** The determinant is non-zero, so the inverse exists. If it were zero, the formula would divide by zero and the transformation would not be reversible.
2. **Move:** Swap the diagonal entries and negate the off-diagonal entries: [[4, −3], [−1, 2]].
   - **Why:** This rearrangement is the cofactor pattern for a 2×2 matrix. It is derived from solving the two simultaneous equations that undo the transformation.
3. **Move:** Divide every entry by the determinant: A⁻¹ = (1/5)[[4, −3], [−1, 2]] = [[4/5, −3/5], [−1/5, 2/5]].
   - **Why:** Scaling by the reciprocal determinant makes the product with A the identity. The inverse must undo both the rotation and the area scaling.
4. **Move:** Check the top-left entry of A A⁻¹: 2(4/5) + 3(−1/5) = 8/5 − 3/5 = 1. The top-right is 2(−3/5) + 3(2/5) = 0, as the identity requires.
   - **Why:** A check against the identity catches a sign or division error in the inverse. The calculation confirms the formula before it is used to solve a system.

**Answer:** A⁻¹ = [[4/5, −3/5], [−1/5, 2/5]], and A A⁻¹ = I.

## Misconceptions taught

### m1

- **Belief:** Matrix multiplication is commutative because multiplication of numbers is commutative.
- **Why it fails:** Matrix multiplication composes transformations, and transformations do not generally commute. Rotating then reflecting is not the same as reflecting then rotating. Even when both AB and BA are defined, the entries usually differ, so the order is part of the operation.
- **Correction:** Read AB as “apply B, then A” under the column-vector convention. Check the order in the problem and do not swap matrices to make the arithmetic easier.
- **Contrast:** wrong: AB = BA for any matrices of the same size. · right: AB and BA can differ; matrix multiplication is not commutative.

### m2

- **Belief:** Every 2×2 matrix has an inverse.
- **Why it fails:** The inverse formula divides by the determinant. If the determinant is zero, the division is undefined and the transformation collapses the plane, so information is lost. Distinct vectors can map to the same output, and no inverse can recover which input was used.
- **Correction:** Compute the determinant first. A non-zero determinant means an inverse exists; zero means the matrix is singular and the transformation is not reversible.
- **Contrast:** wrong: Use the inverse formula for any matrix. · right: Check det A ≠ 0 before using A⁻¹.

## Guided practice

### p1

- **Prompt:** Compute the determinant of [[3, 1], [2, 5]].
- **Hint:** Use ad − bc with the diagonals.
- **Answer:** 3×5 − 1×2 = 15 − 2 = 13.
- **Feedback:** correct: You subtracted the off-diagonal product from the main diagonal product. · incorrect: The determinant is 3×5 − 1×2 = 13, not the sum of the diagonal products.

### p2

- **Prompt:** What does a determinant of zero mean geometrically?
- **Hint:** Think about the area of the image of a unit square.
- **Answer:** The transformation collapses the plane to a line or a point, so area becomes zero and no inverse exists.
- **Feedback:** correct: You connected zero area scaling to the loss of invertibility. · incorrect: A zero determinant makes the image degenerate: a 2D region loses area, distinct points can collide, and the matrix has no inverse.

### p3

- **Prompt:** If A has determinant 4, what is the determinant of A⁻¹?
- **Hint:** The inverse undoes the area scaling.
- **Answer:** 1/4, because the inverse scales areas by the reciprocal.
- **Feedback:** correct: You treated the determinant as an area factor and reversed it. · incorrect: The inverse must undo the scaling, so its determinant is the reciprocal of 4, namely 1/4.

## Assessment

### a1 — `short-answer`

- **Prompt:** For A = [[3, 1], [2, 4]] and B = [[1, 2], [5, 0]], what is the top-left entry of AB?
- **Model answer:** 8
- **Marking criteria:** Dots the first row of A with the first column of B. · Computes 3×1 + 1×5 = 8.
- **Accepted answers:** 8 · eight

### a2 — `short-answer`

- **Prompt:** What is the determinant of [[4, 2], [3, 5]]?
- **Model answer:** 14
- **Marking criteria:** Computes 4×5 − 2×3. · Subtracts the off-diagonal product rather than adding it.
- **Accepted answers:** 14 · fourteen

### a3 — `constructed-response`

- **Prompt:** Explain why a 2×2 matrix with determinant zero has no inverse, using the idea of area and distinct inputs.
- **Model answer:** The determinant is the factor by which the transformation scales area. If it is zero, a 2D region collapses to a line or a point, so its area becomes zero. Distinct input vectors can then map to the same output, which means the transformation loses information. An inverse would have to recover the original input, but that information is no longer present, so no inverse exists.
- **Marking criteria:** Identifies the determinant as an area-scaling factor. · Explains that zero area means a collapse to a line or point. · Connects the lost information to the impossibility of an inverse.

### a4 — `constructed-response`

- **Prompt:** For A = [[3, 1], [2, 4]] and B = [[1, 2], [5, 0]], compute the full products AB and BA. Show one row-by-column calculation for each, and explain why the two results differ.
- **Model answer:** AB = [[8, 6], [22, 4]]. The top-left entry is 3×1 + 1×5 = 8; the top-right is 3×2 + 1×0 = 6; the bottom-left is 2×1 + 4×5 = 22; the bottom-right is 2×2 + 4×0 = 4. BA = [[7, 9], [15, 5]], because 1×3 + 2×2 = 7 and so on. The products differ because matrix multiplication composes transformations, and applying A then B is not the same as applying B then A. The row of the left matrix is paired with the column of the right matrix, so changing the order changes which entries are combined.
- **Marking criteria:** Computes AB = [[8, 6], [22, 4]] correctly. · Computes BA = [[7, 9], [15, 5]] correctly. · Shows at least one row-by-column calculation rather than only the final matrices. · Explains non-commutativity by the order of transformations or the row-column pairing.

### a5 — `constructed-response`

- **Prompt:** Matrix P = [[2, 0], [0, 3]] and matrix Q = [[0, 1], [1, 0]]. Compute each determinant. Interpret the magnitude as an area scale factor and the sign as orientation, and explain what Q does to the plane.
- **Model answer:** det(P) = 2×3 − 0×0 = 6. The transformation multiplies areas by 6 and keeps orientation because the determinant is positive. det(Q) = 0×0 − 1×1 = −1. The magnitude 1 means areas are unchanged, while the negative sign means orientation is reversed: Q swaps the axes, which is a reflection in the line y = x. A determinant of −1 therefore describes a reflection, not an enlargement.
- **Marking criteria:** Computes det(P) = 6 and det(Q) = −1. · Interprets 6 as an area scale factor for P and 1 as unchanged area for Q. · Interprets the negative sign of det(Q) as reversed orientation or a reflection. · Names what Q does geometrically, such as swapping the axes or reflecting in y = x.

## Transfer

### t1

- **Prompt:** A graphics pipeline applies a rotation matrix R and a reflection matrix F to every point. Explain why RF and FR can produce different images, and what the determinant of each product says about area and orientation.
- **Why it transfers:** The lesson multiplies numerical matrices. The graphics pipeline asks the learner to interpret non-commutativity geometrically and to use determinant multiplicativity without recomputing every entry.
- **Answer:** RF means reflect first and then rotate, while FR means rotate first and then reflect; the operations do not generally commute, so the final positions differ. The determinant of a product is the product of the determinants. A rotation has determinant 1 and preserves orientation; a reflection has determinant −1 and reverses it. Both products have determinant −1, so both preserve area but reverse orientation, even though the images differ.
- **Marking:** Explains the order convention and why the transformations do not commute. · Uses det(AB) = det(A)det(B) to find the determinant of each product. · Distinguishes area scaling from orientation reversal.

## Retrieval

- **x1 (next-day):** How is the determinant of a 2×2 matrix calculated? — answer: ad − bc for the matrix with rows (a, b) and (c, d).
- **x2 (week-later):** What does the identity matrix do to a vector? — answer: It leaves the vector unchanged.
- **x3 (month-later):** Why is matrix multiplication not commutative? — answer: It composes transformations, and applying two transformations in the opposite order generally gives a different result.

## Summary

- Matrix multiplication is row-by-column and composes transformations; order matters.
- The determinant ad − bc scales area, and its sign records orientation.
- A zero determinant collapses area and means no inverse exists.
- The inverse undoes a transformation and exists only when the determinant is non-zero.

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

