# Circle theorems (`circle-theorems`)

- Subject: **maths**
- Genome stage: **3**
- Genome prereqs: `angles-lines`
- Curriculum: GCSE Mathematics, geometry and measures: circle theorems — angle at the centre, angle in a semicircle, angles in the same segment, cyclic quadrilaterals and the tangent–radius property
- Declared level: Key Stage 4 to GCSE Higher
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 1216
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Identify the arc an angle stands on and distinguish angles on the same arc from angles on different arcs.**
   - Evidence of success: Given a circle with several marked angles, the learner states which pairs subtend the same arc and explains why two angles on opposite sides of a chord are not automatically equal.
2. **Apply the centre–circumference theorem and the angle-in-a-semicircle theorem with a stated reason.**
   - Evidence of success: The learner finds a circumference angle of 65° from a centre angle of 130°, and proves that an angle in a semicircle is 90° by using a centre angle of 180°.
3. **Apply the same-segment and cyclic-quadrilateral theorems, forming and solving an equation where the angles are given algebraically.**
   - Evidence of success: The learner solves x + (2x + 30) = 180 for a cyclic quadrilateral and obtains opposite angles 50° and 130°, naming the theorem each time.
4. **Use the tangent–radius property and the isosceles triangle formed by two radii to complete a multi-step angle calculation.**
   - Evidence of success: Given a tangent at A, centre O and angle APO = 32°, the learner uses the right angle at A to obtain angle AOP = 58° and states why OA is perpendicular to PA.

## Declared prior knowledge and check

Concept ids: `angles-lines`

- **d1:** Two angles lie on a straight line and one is 115°. What is the other?
  - Expected answer: Angles on a straight line add to 180°, so the other angle is 180° − 115° = 65°.
  - Targets: angles-lines
- **d2:** Two angles of a triangle are 48° and 67°. Find the third angle.
  - Expected answer: The angles of a triangle add to 180°, so the third is 180° − 48° − 67° = 65°.
  - Targets: angles-lines
- **d3:** A triangle has two equal sides. What is true about the angles opposite them?
  - Expected answer: The base angles are equal. An isosceles triangle has two equal angles opposite its two equal sides.
  - Targets: angles-lines

## Introduction

**Hook:** Draw a circle and a chord AB. Put a point C on the major arc and join C to A and B. Now move C anywhere along that same arc: the angle ACB does not change. Put a point D on the other arc and the angle ADB is different — it is supplementary to ACB, not equal to it. The chord and the arc decide which angles are related. Circle theorems are not a list of shapes to recognise; they are statements about which arc an angle stands on.

**Why it matters:** Circle theorems turn a diagram that looks unanswerable into a short chain of reasons. A surveyor can find an angle from a curved boundary, a designer can prove a joint is square, and a learner can justify a step instead of guessing from the picture. The same discipline — mark the arc, name the theorem, calculate, state the reason — is what an examiner rewards. The later advanced circle theorems build on exactly this habit, so the first five facts must be secure before the alternate-segment and intersecting-chord rules are introduced.

## Explanation

### The arc is the object; the angle is measured from it

An arc is a continuous part of a circle. A chord is the straight line joining the two endpoints of an arc. An angle subtends an arc when its two arms pass through the endpoints of that arc. The angle at the centre has its vertex at the centre O; an angle at the circumference has its vertex on the circle. Two angles can look similar and still stand on different arcs, which is why the first step is always to mark the arc rather than choose a formula.

For a chord AB, the circle is divided into two arcs, called the major and minor arcs unless they are equal. A point on one arc sees the chord AB from one side; a point on the other arc sees it from the opposite side. Angles whose vertices lie on the same arc are in the same segment. Angles whose vertices lie on opposite arcs are in opposite segments. The same-segment theorem applies only to the first group.

The word subtend is worth using precisely. Angle AOB subtends arc AB at the centre; angle ACB subtends the same arc AB at the circumference when C is on the other arc. If a question gives two angles and you cannot say which arc each one subtends, stop and mark the endpoints. A theorem applied to the wrong arc produces a number that looks plausible and is wrong.

### The centre angle is twice the circumference angle on the same arc

Take an arc AB and a point C on the other part of the circle. The angle at the centre, AOB, is twice the angle at the circumference, ACB: ∠AOB = 2∠ACB. The reason is that the triangle formed by joining C to O can be split into two isosceles triangles, because OA, OB and OC are all radii. The two base angles in each isosceles triangle are equal, and adding the two exterior angles gives the centre angle as twice the angle at C.

The theorem is often used in the direction “centre given, circumference wanted”, so divide by two. If ∠AOB = 130°, then ∠ACB = 65°. It can also be used the other way: if ∠ACB = 41°, the centre angle on the same arc is 82°. The result is an angle, so the unit stays degrees; the factor of two is not a unit conversion.

The same-arc condition is the whole theorem. If C and D are on opposite arcs, ∠ACB and ∠ADB do not both equal half the same centre angle; they are supplementary. A learner who applies “centre is double” to an angle on the other arc is not making an arithmetic slip; they have chosen the wrong arc.

### A semicircle and a shared segment are two consequences

If AB is a diameter, the centre angle AOB is a straight angle of 180°. The centre–circumference theorem then gives ∠ACB = 90° for any point C on the circle other than A or B. This is the angle-in-a-semicircle theorem. The triangle is not necessarily isosceles: the right angle is fixed, while the other two angles can vary and still add to 90°.

Angles in the same segment are equal. If C and D are on the same arc and both are joined to the endpoints of chord AB, then ∠ACB = ∠ADB. Each angle is half the same centre angle, so they are equal to each other. The theorem is useful when a diagram gives one angle at the circumference and asks for another angle that stands on the same chord from the same side.

Angles in opposite segments are supplementary, not equal. If C and D are on opposite arcs, the quadrilateral ACBD is cyclic, and its opposite angles at C and D add to 180°. This is the same cyclic-quadrilateral theorem in a different wording. The distinction between “same segment” and “opposite segments” is the most common source of wrong answers in this topic.

### A cyclic quadrilateral has opposite angles summing to 180°

A cyclic quadrilateral is a four-sided shape whose four vertices all lie on one circle. Its opposite angles are supplementary: ∠A + ∠C = 180° and ∠B + ∠D = 180°. The proof joins two opposite vertices to the centre and uses the centre–circumference theorem; the two centre angles on the two arcs add to 360°, so the two circumference angles add to 180°.

The theorem applies to both pairs of opposite angles, not just the pair that looks widest. If one angle is 110°, the angle opposite it is 70°. The other two angles are a separate pair and must also sum to 180°, so a complete quadrilateral has two supplementary pairs. This gives a strong check: once three angles are known, the fourth is fixed, and the two pair sums must both hold.

An algebraic angle is still an angle. If opposite angles are x and 2x + 30, the equation is x + (2x + 30) = 180, not x + 2x + 30 = 90. Solving gives 3x = 150, so x = 50 and the angles are 50° and 130°. Substitute both back: 50 + 130 = 180. The reason is the cyclic-quadrilateral theorem, not the fact that the diagram looks like a particular shape.

### A tangent is perpendicular to the radius at the point of contact

A tangent is a line that touches a circle at exactly one point, called the point of contact. At that point, the radius drawn to the point of contact is perpendicular to the tangent. If PA is tangent at A and O is the centre, then OA ⟂ PA and ∠OAP = 90°. The right angle is at the point of contact, not at the external point P.

This right angle often creates a right triangle. In triangle OAP, the angle at A is 90°. If ∠APO = 32°, then ∠AOP = 180° − 90° − 32° = 58°. The calculation uses the triangle angle sum, but the reason the triangle is right-angled is the tangent–radius theorem. Both reasons belong in the written solution.

A line from the centre to some other point on the tangent is not generally perpendicular to the tangent. Only the radius to the point of contact is. The tangent also does not pass through the centre; if it did, it would cut the circle twice and would be a secant, not a tangent. These distinctions matter when a diagram shows several lines through an external point.

### Build a chain of reasons, not a chain of guesses

Most circle-theorem questions need more than one fact. A reliable routine is: mark the arc or the point of contact; write the theorem that connects the known and unknown angles; substitute the numbers; solve; then write the reason beside the answer. If the diagram contains a radius and a tangent, look for the right angle. If it contains a diameter, look for a right angle at the circumference. If it contains four points on a circle, look for a cyclic quadrilateral.

A triangle with two radii is isosceles. If OA and OB are radii, then OA = OB, so the angles opposite them are equal. This is not a circle theorem in its own right, but it is often the bridge between a centre angle and a circumference angle. It also explains why the centre–circumference proof works: two isosceles triangles share the radius OC.

Finally, check the answer against the diagram's constraints. An angle in a triangle must be positive and the three angles must sum to 180°. A cyclic quadrilateral's opposite pairs must both sum to 180°. A tangent–radius angle must be exactly 90°. If a calculated angle violates one of these, the theorem was applied to the wrong arc or the wrong pair of angles.

## Representations

### r1 — `maths.proof`

For an arc AB, the angle at the centre is twice the angle at the circumference when both stand on that arc.

```text
∠AOB = 2 × ∠ACB   ·   centre 130° → circumference 65°   ·   circumference 41° → centre 82°
```

Caption: The vertex C must be on the arc opposite the arc AB used for the centre angle. Mark the arc before applying the factor of two.

### r2 — `maths.proof`

A diameter makes a straight centre angle, so every angle in the semicircle is a right angle; angles in the same segment are equal.

```text
AB diameter → ∠ACB = 90°   ·   C and D in the same segment → ∠ACB = ∠ADB
```

Caption: The semicircle result is the centre–circumference theorem with a centre angle of 180°. The same-segment result is the same theorem applied to the same arc from two different points.

### r3 — `maths.expression`

Opposite angles of a cyclic quadrilateral are supplementary, and the equation is formed from that pair.

```text
∠A + ∠C = 180°   ·   ∠B + ∠D = 180°   ·   x + (2x + 30) = 180 → x = 50
```

Caption: The angles are opposite, not adjacent. Solving gives 50° and 130°; substituting both back confirms the pair sums to 180°.

### r4 — `maths.proof`

The tangent at A is perpendicular to the radius OA, so triangle OAP has a right angle at A.

```text
OA ⟂ PA at A   ·   ∠OAP = 90°   ·   ∠APO = 32° → ∠AOP = 180° − 90° − 32° = 58°
```

Caption: The right angle is at the point of contact A. The external point P is not the right angle, and the tangent does not pass through the centre.

## Worked examples

### w1: A, B and C lie on a circle with centre O. The angle at the centre, ∠AOB, is 130°. C is on the major arc. Find the angle at the circumference, ∠ACB.

1. **Move:** Mark the arc AB that the centre angle stands on. The angle at C uses the same endpoints A and B, so it stands on the same arc.
   - **Why:** The centre–circumference theorem requires both angles to subtend the same arc. Marking the arc first prevents using an angle from the other side of the chord.
2. **Move:** Write the theorem: ∠AOB = 2 × ∠ACB.
   - **Why:** The angle at the centre is twice the angle at the circumference on the same arc. This is the relationship, not a formula to rearrange blindly.
3. **Move:** Substitute 130° = 2 × ∠ACB.
   - **Why:** The centre angle is known and the circumference angle is unknown. Substituting first makes the division explicit.
4. **Move:** Divide both sides by 2: ∠ACB = 65°.
   - **Why:** The unknown was multiplied by 2, so division undoes it. The answer is an angle in degrees.
5. **Move:** Check: 2 × 65° = 130°, so the circumference angle is 65°.
   - **Why:** The check reverses the theorem and confirms that the centre angle is double the circumference angle.

**Answer:** ∠ACB = 65°

### w2: ABCD is a cyclic quadrilateral. The angle at A is x and the opposite angle at C is 2x + 30. Find both angles.

1. **Move:** Identify the opposite pair: A and C are opposite vertices of the cyclic quadrilateral.
   - **Why:** The cyclic-quadrilateral theorem applies to opposite angles. A and C are not adjacent; they are separated by B and D around the circle.
2. **Move:** Write the theorem as an equation: x + (2x + 30) = 180.
   - **Why:** Opposite angles of a cyclic quadrilateral sum to 180°. Both angle expressions belong on the same side of the equation because they are the two angles being added.
3. **Move:** Collect like terms: 3x + 30 = 180, then subtract 30: 3x = 150.
   - **Why:** The equation is linear in x. Subtracting the constant from both sides isolates the x-term.
4. **Move:** Divide by 3: x = 50.
   - **Why:** Division undoes the multiplication by 3. This is the value of the unknown, not yet the two angle measures.
5. **Move:** Substitute back: ∠A = 50° and ∠C = 2(50) + 30 = 130°. Check 50° + 130° = 180°.
   - **Why:** Both angles must be stated, and the pair must sum to 180°. The check catches an arithmetic error before it becomes the final answer.

**Answer:** ∠A = 50° and ∠C = 130°

### w3: PA is a tangent to a circle at A. O is the centre and P is an external point. Angle APO = 32°. Find angle AOP.

1. **Move:** Draw OA, the radius to the point of contact A.
   - **Why:** The tangent–radius theorem is about the radius at the point of contact. Without OA there is no right angle to use.
2. **Move:** State the tangent–radius theorem: OA ⟂ PA, so ∠OAP = 90°.
   - **Why:** A tangent is perpendicular to the radius at the point where it touches the circle. The right angle is at A, not at P.
3. **Move:** In triangle OAP, the angles sum to 180°: ∠AOP + 90° + 32° = 180°.
   - **Why:** The triangle angle sum applies to triangle OAP once the right angle at A is known.
4. **Move:** Subtract: ∠AOP = 180° − 90° − 32° = 58°.
   - **Why:** The two known angles are removed from 180° to leave the angle at the centre.
5. **Move:** Check: 90° + 32° + 58° = 180°, so ∠AOP = 58°.
   - **Why:** The three angles of triangle OAP must sum to 180°. The check also confirms that the right angle was placed at the point of contact.

**Answer:** ∠AOP = 58°

## Misconceptions taught

### m1

- **Belief:** The angle at the centre is twice any angle at the circumference in the same circle.
- **Why it fails:** The theorem compares two angles that stand on the same arc. If the circumference angle is on the other arc, it is not half the same centre angle; the two angles are supplementary instead. Applying the factor of two to the wrong arc gives a plausible but false value.
- **Correction:** Mark the chord endpoints and the arc first. Use ∠AOB = 2∠ACB only when both angles subtend the same arc AB. If the points are on opposite arcs, use the cyclic-quadrilateral relationship.
- **Contrast:** wrong: Any centre angle is twice any circumference angle. · right: The centre angle is twice the circumference angle on the SAME arc.

### m2

- **Belief:** Angles in the same segment can have their vertices on opposite sides of the chord.
- **Why it fails:** The segment is the region between the chord and one arc. Points on opposite sides of the chord lie in opposite segments, and their angles are supplementary, not equal. The equality comes from both angles standing on the same arc from the same side.
- **Correction:** Shade the segment containing the two vertices. If they are in the same shaded region, the angles are equal; if they are in opposite regions, use the cyclic-quadrilateral theorem.
- **Contrast:** wrong: ∠ACB = ∠ADB for any C and D on the circle · right: ∠ACB = ∠ADB when C and D are in the same segment; on opposite sides they are supplementary

### m3

- **Belief:** The angle in a semicircle is 90° only when the triangle is isosceles.
- **Why it fails:** The right angle comes from the diameter, not from equal sides. The centre angle on a diameter is 180°, so every circumference angle on that arc is 90°. The other two angles can be any pair that adds to 90°, so the triangle is usually not isosceles.
- **Correction:** Look for a diameter, not for equal marks. If AB is a diameter and C is any other point on the circle, ∠ACB = 90° regardless of where C sits.
- **Contrast:** wrong: The angle is 90° only if CA = CB · right: Any angle subtended by a diameter is 90°

### m4

- **Belief:** A tangent is perpendicular to every radius, or the right angle is at the external point P.
- **Why it fails:** The perpendicularity is only at the point of contact. A radius drawn to any other point of the tangent is not generally perpendicular. The right angle is between the tangent and the radius OA at A, not between the tangent and the line OP at P.
- **Correction:** Draw the radius to the point where the tangent touches the circle. Mark the right angle there. Use triangle OAP with the right angle at A; the angle at P is one of the acute angles.
- **Contrast:** wrong: ∠OPA = 90° because PA is a tangent · right: ∠OAP = 90° at the point of contact A

### m5

- **Belief:** Opposite angles of a cyclic quadrilateral are equal.
- **Why it fails:** They are supplementary: each pair sums to 180°. They are equal only in the special case where both are 90°, which is not true of a general cyclic quadrilateral. Using equality instead of a sum halves or doubles the wrong angle.
- **Correction:** Write the pair sum as an equation: ∠A + ∠C = 180°. Substitute the expressions, solve, then check both angles add to 180°.
- **Contrast:** wrong: ∠A = ∠C for a cyclic quadrilateral · right: ∠A + ∠C = 180°

## Guided practice

### p1

- **Prompt:** A, B and C lie on a circle with centre O. ∠AOB = 84° and C is on the major arc. Find ∠ACB.
- **Hint:** Both angles stand on arc AB. Use the centre–circumference theorem and divide by 2.
- **Answer:** ∠ACB = 42°
- **Feedback:** correct: ∠AOB = 2∠ACB, so 84° = 2∠ACB and ∠ACB = 42°. The check is 2 × 42° = 84°. · incorrect: The centre angle is double the circumference angle on the same arc. Divide 84° by 2 to get 42°, not multiply by 2.

### p2

- **Prompt:** AB is a diameter of a circle and C is a point on the circle. Angle ABC = 28°. Find angle ACB and angle BAC.
- **Hint:** A diameter makes the angle at C a right angle. Then use the triangle angle sum.
- **Answer:** ∠ACB = 90° and ∠BAC = 62°
- **Feedback:** correct: The angle in a semicircle is 90°, so ∠ACB = 90°. Then ∠BAC = 180° − 90° − 28° = 62°. · incorrect: Start with the diameter: the angle at C is 90°. The remaining two angles of the triangle add to 90°, so ∠BAC = 62°, not 28°.

### p3

- **Prompt:** PQRS is a cyclic quadrilateral. Opposite angles at P and R are 3x and x + 20. Find x and both angles.
- **Hint:** Opposite angles of a cyclic quadrilateral sum to 180°. Form an equation and solve.
- **Answer:** x = 40, so the angles are 120° and 60°
- **Feedback:** correct: 3x + (x + 20) = 180, so 4x = 160 and x = 40. The angles are 120° and 60°, which sum to 180°. · incorrect: The opposite angles are supplementary, not equal: 3x + x + 20 = 180. Solve 4x = 160 to get x = 40, then substitute for 120° and 60°.

## Assessment

### a1 — `short-answer`

- **Prompt:** A, B and C lie on a circle with centre O. ∠AOB = 146° and C is on the major arc. Find ∠ACB.
- **Model answer:** ∠ACB = 73°
- **Marking criteria:** States the centre–circumference theorem: the centre angle is twice the circumference angle on the same arc. · Forms 146° = 2∠ACB and divides by 2. · Gives ∠ACB = 73° with degrees.
- **Accepted answers:** ∠ACB = 73° · 73° · 73

### a2 — `constructed-response`

- **Prompt:** AB is a diameter of a circle with centre O and C is another point on the circle. Explain why ∠ACB = 90°. Then explain why two angles in the same segment are equal.
- **Model answer:** AB is a diameter, so the centre angle ∠AOB is 180°, a straight angle. The angle at the centre is twice the angle at the circumference on the same arc, so ∠ACB = 180°/2 = 90°. For two points C and D in the same segment, both angles ∠ACB and ∠ADB stand on the same arc AB. Each is half the same centre angle, so they are equal. The same-arc condition is essential: points on opposite sides of the chord would be in opposite segments and their angles would be supplementary, not equal.
- **Marking criteria:** States that a diameter gives a centre angle of 180°. · Applies the centre–circumference theorem to obtain 90°. · Explains that same-segment angles stand on the same arc and are each half the same centre angle. · Distinguishes same-segment from opposite-segment angles.

### a3 — `short-answer`

- **Prompt:** In a cyclic quadrilateral, one pair of opposite angles is 4x and 2x + 30. Find x and both angles.
- **Model answer:** x = 25°, so the angles are 100° and 80°
- **Marking criteria:** Forms the equation 4x + (2x + 30) = 180 from the cyclic-quadrilateral theorem. · Solves 6x = 150 to obtain x = 25. · Substitutes to get 100° and 80°, and checks that they sum to 180°.
- **Accepted answers:** x = 25°, so the angles are 100° and 80° · x = 25; 100° and 80° · 25, 100, 80

## Transfer

### t1

- **Prompt:** A Ferris wheel has a circular rim with diameter AB. A cabin at point C on the rim is connected to A and B by straight support cables. Explain why triangle ACB is right-angled. If angle ABC is 35°, find angle BAC. The wheel's lowest point has a horizontal tangent; explain why the radius to that point is vertical.
- **Why it transfers:** The learner must transfer the semicircle and tangent–radius theorems from an abstract circle diagram to a physical structure. The diameter is the wheel's rim, the cabin is a point on the circumference, and the tangent is the ground-level platform. The final part asks for the geometric reason behind a familiar horizontal/vertical relationship, not a calculation.
- **Answer:** AB is a diameter, so the angle at C in the semicircle is 90°. Triangle ACB therefore has a right angle at C. Its angles sum to 180°, so ∠BAC = 180° − 90° − 35° = 55°. At the lowest point, the tangent is horizontal; the radius to the point of contact is perpendicular to the tangent, so that radius is vertical.
- **Marking:** Identifies AB as a diameter and applies the angle-in-a-semicircle theorem. · States ∠ACB = 90° and uses the triangle angle sum to obtain ∠BAC = 55°. · States that the tangent at the lowest point is horizontal. · Uses the tangent–radius theorem to conclude that the radius at that point is vertical.

## Retrieval

- **x1 (next-day):** State the centre–circumference theorem in your own words. If the centre angle is 110°, what is the circumference angle on the same arc? — answer: The angle at the centre is twice the angle at the circumference standing on the same arc. The circumference angle is 110°/2 = 55°. The two angles must use the same arc.
- **x2 (week-later):** In a cyclic quadrilateral, opposite angles are 4x and 5x. Find x and both angles. — answer: Opposite angles sum to 180°, so 4x + 5x = 180, 9x = 180 and x = 20. The angles are 80° and 100°, which sum to 180°.
- **x3 (month-later):** Explain the difference between angles in the same segment and angles in opposite segments. What is special about an angle in a semicircle, and where is the right angle formed by a tangent and a radius? — answer: Angles in the same segment have vertices on the same side of the chord and are equal; angles in opposite segments are supplementary. An angle in a semicircle is 90° because the diameter gives a centre angle of 180°. A tangent is perpendicular to the radius at the point of contact, so the right angle is at that point.

## Summary

- An angle subtends an arc; mark the arc before choosing a theorem.
- The angle at the centre is twice the angle at the circumference on the same arc.
- An angle in a semicircle is 90° because the diameter gives a centre angle of 180°.
- Angles in the same segment are equal; angles in opposite segments are supplementary.
- Opposite angles of a cyclic quadrilateral sum to 180°.
- A tangent is perpendicular to the radius at the point of contact, creating a right angle there.
- Write the theorem as the reason beside each calculated angle; a correct number without a reason is not a complete solution.

## Accessibility alternatives

- **screen-reader:** Each theorem is read as a sentence with its arc named, for example “angle A O B equals two times angle A C B on the same arc”. The construction is described in words before the notation, so the diagram is not required to follow the argument.
- **dyslexia:** Each calculation is on its own line with the reason written in words. The lesson avoids long chains of symbols and names the angle pair before substituting.
- **cognitive:** Every example uses the same four-step routine: mark the arc or point of contact, name the theorem, substitute, solve and check. The routine is repeated across the worked examples, practice and assessment.
- **colour-vision:** Angles and arcs are identified by their letter names and positions, not by colour. The same-segment distinction is stated in words as “same side of the chord”.
- **motor:** All answers are typed or selected; no dragging, measuring or interactive circle construction is required. A learner can draw the construction on paper if they choose.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- gcse-mathematics-subject-content: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

