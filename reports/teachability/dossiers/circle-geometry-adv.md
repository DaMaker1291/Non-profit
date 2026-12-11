# Advanced circle geometry (`circle-geometry-adv`)

- Subject: **maths**
- Genome stage: **4**
- Genome prereqs: `circle-theorems`
- Curriculum: GCSE Mathematics, geometry: advanced circle theorems and intersecting chords
- Declared level: Key Stage 4, Higher
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 384
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Use the intersecting-chords theorem to find an unknown length when two chords cross inside a circle.**
   - Evidence of success: For chords crossing at P with PA = 4, PB = 6 and PC = 3, the learner uses PA × PB = PC × PD to find PD = 8.
2. **Use the tangent-secant theorem to relate a tangent length to a secant through an external point.**
   - Evidence of success: For a tangent of length t and a secant with external part 4 and total length 9, the learner solves t² = 4 × 9 and finds t = 6.
3. **Apply the alternate segment theorem and the equal-tangent property in a multi-step angle problem.**
   - Evidence of success: The learner identifies the angle between a tangent and a chord as equal to the angle in the alternate segment and chains it with an isosceles triangle.

## Declared prior knowledge and check

Concept ids: `circle-theorems`

- **d1:** What is the angle in a semicircle?
  - Expected answer: A right angle, because the angle subtended by a diameter at the circumference is 90°.
  - Targets: circle-theorems
- **d2:** What is true of the two tangents drawn from an external point to a circle?
  - Expected answer: They are equal in length and make equal angles with the line joining the external point to the centre.
  - Targets: circle-theorems

## Introduction

**Hook:** Two chords cross inside a circle. The products of their two parts are equal, even though the chords have different lengths and cross at an awkward angle. Move the crossing point and the individual lengths change, but the product stays fixed. That invariant is one of a small set of circle theorems that turn a tangle of lines into a solvable equation.

**Why it matters:** The advanced circle theorems are often memorised as separate facts, which makes it hard to know which one to use. The underlying idea is similarity: triangles formed by chords and tangents share angles, so their sides are in proportion. The product rules are the similarity ratios written without the fractions. This lesson states each theorem, shows the product or angle it produces, and chains them in a multi-step problem.

## Explanation

### Intersecting chords: equal products

When two chords AB and CD intersect at P inside a circle, PA × PB = PC × PD. The triangles formed by joining the endpoints are similar, so the ratios of corresponding sides are equal; cross-multiplying gives the product rule. The rule works for any two chords, including a diameter, and does not require the chords to be perpendicular.

The product uses the two parts of each chord measured from the intersection. If a chord has total length 10 and one part is 4, the other part is 6. Confusing a whole chord with a part is the most common arithmetic error. Label the parts from the crossing point before substituting.

### Tangent and secant: the tangent squared

From an external point P, a tangent touches the circle at T and a secant meets the circle at A and B, with A nearer P. Then PT² = PA × PB, where PA is the external part and PB is the whole secant. The square comes from the secant similarity: the tangent is the repeated side in the limiting case where the two intersections of the secant coincide at T. The equal-tangent property explains why two tangents drawn from P have the same length, but the square itself comes from that similarity, not from equal tangents alone.

The secant must be measured as the whole length from P to the far intersection, not only the part outside the circle. For an external part of 4 and a total of 9, the product is 36 and the tangent is 6. Using 4 × 5 would incorrectly use the internal chord instead of the whole secant.

### Alternate segment and equal tangents

The angle between a tangent and a chord at the point of contact equals the angle in the alternate segment, on the other side of the chord. This converts a tangent-chord angle into a circumference angle. The equal-tangent property then supplies equal lengths and an isosceles triangle when two tangents meet at an external point.

A multi-step problem usually chains these: use the alternate segment theorem to move an angle, use the equal tangent lengths to mark a triangle isosceles, then use the angle sum or an exterior angle. Each step should name the theorem that licenses it. A correct number without a reason is not a complete solution. Writing the theorem beside the step also makes a wrong turn easy to find.

## Representations

### r1 — `maths.expression`

For two chords crossing at P, the product of the parts of one chord equals the product of the parts of the other.

```text
PA × PB = PC × PD
```

Caption: With PA = 4, PB = 6 and PC = 3, the product is 24, so PD = 24/3 = 8.

### r2 — `maths.expression`

For a tangent and a secant from the same external point, the tangent squared equals the external part times the whole secant.

```text
PT² = PA × PB
```

Caption: With external part 4 and whole secant 9, PT² = 36, so the tangent is 6.

### r3 — `maths.expression`

The alternate segment theorem moves an angle from the tangent-chord boundary to the opposite arc. The two angles are equal.

```text
angle between tangent and chord = angle in the alternate segment
```

Caption: The theorem is an angle equality, not a length rule. It is often paired with the equal-tangent property, which gives an isosceles triangle.

## Worked examples

### w1: Chords AB and CD intersect at P inside a circle. PA = 4 cm, PB = 6 cm and PC = 3 cm. Find PD.

1. **Move:** Apply the intersecting-chords theorem: PA × PB = PC × PD.
   - **Why:** The two chords cross inside the circle, so the products of their parts are equal.
2. **Move:** Substitute: 4 × 6 = 3 × PD, so 24 = 3PD.
   - **Why:** Both parts of the first chord are known. The second chord has one known part and one unknown part.
3. **Move:** Divide by 3: PD = 8 cm.
   - **Why:** The result is a length, so it must be positive. It is also longer than PC, which is consistent with the product staying fixed.

**Answer:** PD = 8 cm.

### w2: From an external point P, a tangent PT touches a circle and a secant meets the circle at A and B. PA = 4 cm and AB = 5 cm. Find PT.

1. **Move:** The whole secant is PB = PA + AB = 4 + 5 = 9 cm.
   - **Why:** The tangent-secant theorem uses the whole secant from the external point, not only the part outside the circle.
2. **Move:** Apply PT² = PA × PB = 4 × 9 = 36.
   - **Why:** The tangent length squared equals the product of the external part and the whole secant.
3. **Move:** Take the positive square root: PT = 6 cm.
   - **Why:** A length cannot be negative, so only the positive root is meaningful.

**Answer:** PT = 6 cm.

### w3: Two tangents PA and PB are drawn from an external point P to a circle. Angle APB = 40°. Find angle PAB and the angle between tangent PA and chord AB.

1. **Move:** PA and PB are equal tangents, so triangle APB is isosceles with PA = PB.
   - **Why:** The two tangent lengths from the same external point are equal, so the base angles opposite them are equal.
2. **Move:** The base angles are (180° − 40°) / 2 = 70°, so angle PAB = 70°.
   - **Why:** The angle sum of a triangle is 180°, and the two base angles are equal because the triangle is isosceles.
3. **Move:** The angle between tangent PA and chord AB is 70°. By the alternate segment theorem, the angle in the alternate segment is also 70°.
   - **Why:** The tangent-chord angle equals the angle in the alternate segment. The equal-tangent step supplies the 70° angle that the theorem moves.

**Answer:** Angle PAB = 70° and the angle in the alternate segment is 70°.

## Misconceptions taught

### m1

- **Belief:** The intersecting-chords rule is PA + PB = PC + PD.
- **Why it fails:** The theorem comes from similar triangles, whose sides are in proportion, not from equal sums. A sum rule would fail as soon as the crossing point moves: the parts change in opposite directions, keeping the product fixed, not the sum.
- **Correction:** Multiply the two parts of each chord. Check with a simple case such as two diameters crossing at the centre, where all four parts are radii and the products are equal.
- **Contrast:** wrong: 4 + 6 = 3 + PD, so PD = 7 · right: 4 × 6 = 3 × PD, so PD = 8

### m2

- **Belief:** The secant length in the tangent-secant theorem is only the part outside the circle.
- **Why it fails:** The theorem uses the whole secant from the external point to the far intersection. Using only the external part would pair a tangent with a shorter segment and give the wrong length. The similar-triangle ratio includes the chord inside the circle.
- **Correction:** Add the external part and the internal chord to get the whole secant before multiplying. Label P, A and B so the whole length is unambiguous.
- **Contrast:** wrong: PT² = 4 × 5 · right: PT² = 4 × 9

## Guided practice

### p1

- **Prompt:** Two chords cross at P. One has parts 5 cm and 8 cm; the other has parts 4 cm and x. Find x.
- **Hint:** Set the products of the parts equal.
- **Answer:** 5 × 8 = 4x, so x = 10 cm.
- **Feedback:** correct: You multiplied the parts and divided by the known part. · incorrect: The product is 40, so x = 40/4 = 10 cm. The rule is a product, not a sum.

### p2

- **Prompt:** A tangent of length 8 cm is drawn from P, and a secant from P has external part 4 cm. Find the whole secant.
- **Hint:** Square the tangent and set it equal to the external part times the whole secant.
- **Answer:** 64 = 4 × whole, so the whole secant is 16 cm.
- **Feedback:** correct: You solved for the whole secant, not just the internal chord. · incorrect: The whole secant is 64/4 = 16 cm. The internal chord would be 12 cm, but the theorem uses the whole length.

### p3

- **Prompt:** What is the angle between a tangent and a chord equal to?
- **Hint:** Look at the angle in the segment on the other side of the chord.
- **Answer:** The angle in the alternate segment.
- **Feedback:** correct: You named the alternate segment theorem. · incorrect: The tangent-chord angle equals the angle in the alternate segment, the segment on the opposite side of the chord.

## Assessment

### a1 — `short-answer`

- **Prompt:** Chords AB and CD intersect at P. PA = 5 cm, PB = 8 cm and PC = 4 cm. Find PD.
- **Model answer:** 10 cm
- **Marking criteria:** Applies PA × PB = PC × PD. · Computes 40 ÷ 4 = 10.
- **Accepted answers:** 10 · 10 cm · 10cm

### a2 — `short-answer`

- **Prompt:** From an external point, a tangent has length t and a secant has external part 5 cm and whole length 20 cm. Find t.
- **Model answer:** 10 cm
- **Marking criteria:** Uses t² = 5 × 20. · Takes the positive square root of 100.
- **Accepted answers:** 10 · 10 cm · 10cm

### a3 — `constructed-response`

- **Prompt:** Explain how the intersecting-chords theorem and the tangent-secant theorem both come from similar triangles, and why one uses a product of two parts while the other uses a tangent squared.
- **Model answer:** Joining the endpoints of the chords or secants creates triangles with equal angles, so corresponding sides are in proportion. Cross-multiplying the ratio gives the product of the parts. For the tangent-secant case, the tangent is the repeated side in the limiting similarity, so the product of the two coincident tangent factors becomes a square. Equal tangents explain equal lengths, not the square by themselves.
- **Marking criteria:** Identifies similar triangles as the source of the ratio. · Explains the product of chord parts from cross-multiplying. · Explains the square from the repeated tangent side in the similarity, not from equal tangents alone.

### a4 — `short-answer`

- **Prompt:** Two tangents PA and PB are drawn from an external point P to a circle. Angle APB = 50°. Find angle PAB and the angle in the alternate segment.
- **Model answer:** PA = PB, so triangle APB is isosceles. The base angles are (180° − 50°)/2 = 65°. Angle PAB = 65°, and by the alternate segment theorem the angle in the alternate segment is also 65°.
- **Marking criteria:** Uses equal tangents to make triangle APB isosceles. · Computes the base angle as 65°. · Applies the alternate segment theorem to get 65°.

## Transfer

### t1

- **Prompt:** A circular arch has a horizontal span AB of 12 m. A vertical strut through a point P on the span, 3 m from A, meets the arch at C and the circle again at D. CP = 4 m. Find CD and the radius, stating the theorem you use and why the strut is not a diameter.
- **Why it transfers:** The lesson applies chord products. The arch embeds two chords in a physical structure, so the learner must identify the parts measured from the crossing point, use the product rule, and then find the centre from the perpendicular bisector rather than assuming the chord is a diameter.
- **Answer:** AP = 3 m and PB = 9 m, so the intersecting-chords theorem gives CP × PD = AP × PB: 4 × PD = 27, so PD = 6.75 m. Then CD = 4 + 6.75 = 10.75 m. CD is a chord, not a diameter, so its half is not the radius. The centre lies on the perpendicular bisector of AB, at x = 6. Let the centre be (6, k). Equating its distances to A and C: 36 + k² = 9 + (4 − k)² = 25 − 8k + k², so 36 = 25 − 8k and k = −1.375. The radius is √(36 + 1.375²) ≈ 6.16 m. The strut is not a diameter because P is 3 m from A, not at the midpoint of the span.
- **Marking:** Identifies the intersecting-chords theorem. · Uses AP = 3 and PB = 9 to find PD = 6.75 m and CD = 10.75 m. · Does not halve CD; locates the centre from the perpendicular bisector and computes a radius of about 6.16 m. · Explains why the strut is not a diameter.

## Retrieval

- **x1 (next-day):** What is the intersecting-chords theorem? — answer: If two chords cross at P, the products of their parts are equal: PA × PB = PC × PD.
- **x2 (week-later):** What is the tangent-secant theorem? — answer: From an external point, tangent² = external part × whole secant.
- **x3 (month-later):** What does the alternate segment theorem say? — answer: The angle between a tangent and a chord equals the angle in the alternate segment.

## Summary

- Intersecting chords give equal products of their parts.
- A tangent squared equals the external part times the whole secant.
- The alternate segment theorem moves angles between a tangent-chord boundary and the opposite arc.
- Name the theorem at each step in a multi-step circle problem.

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

