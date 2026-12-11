# Sine & cosine rules (`trig-rule`)

- Subject: **maths**
- Genome stage: **3**
- Genome prereqs: `trig-ratios`, `pythagoras`
- Curriculum: GCSE Mathematics, geometry and trigonometry: sine rule, cosine rule and triangle area
- Declared level: Key Stage 4, Higher
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 362
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Choose the sine rule or cosine rule from the information given and label each side with its opposite angle.**
   - Evidence of success: Given two angles and one side, the learner uses the sine rule; given two sides and the included angle, the learner uses the cosine rule, and explains the choice.
2. **Use the cosine rule to find a side or an angle in a non-right triangle.**
   - Evidence of success: For sides 7 and 9 with included angle 60°, the learner computes the third side as √67 ≈ 8.19 and checks it is between the other two sides.
3. **Use the area formula involving sin C and explain why the included angle is required.**
   - Evidence of success: The learner computes the area of a triangle with sides 6 and 8 and included angle 30° as 12 square units.

## Declared prior knowledge and check

Concept ids: `trig-ratios`, `pythagoras`

- **d1:** In a right triangle, what ratio defines sin A?
  - Expected answer: sin A is the side opposite A divided by the hypotenuse; it is a ratio, so it has no units.
  - Targets: trig-ratios
- **d2:** State Pythagoras' theorem for a right triangle with legs a and b and hypotenuse c.
  - Expected answer: a² + b² = c², where c is the side opposite the right angle.
  - Targets: pythagoras

## Introduction

**Hook:** A surveyor measures two angles and one side of a triangular plot. There is no right angle, so Pythagoras and SOHCAHTOA do not apply directly. The sine rule relates each side to the angle opposite it; the cosine rule relates three sides to one angle. Choosing the wrong one is not a small slip, because the formula needs a particular pairing of information.

**Why it matters:** The two rules are often memorised as two formulas and then selected by trial. The selection is actually determined by what is known. A matching side-and-opposite-angle pair points to the sine rule. Two sides and the angle between them, or all three sides, points to the cosine rule. This lesson starts with the labelling, because the most common error is pairing a side with the wrong angle before any calculation begins.

## Explanation

### Label sides by the angle they face

In a triangle, side a is opposite angle A, side b opposite B, and side c opposite C. The labels are not tied to a fixed orientation; they move with the triangle. Before choosing a formula, write the known and unknown values against the correct opposite pairs. A side and an angle that are not opposite are not a sine-rule pair, even if they are both marked on the diagram.

The longest side faces the largest angle. This ordering is a free sanity check: if a calculation makes the side opposite the largest angle shorter than another side, the pairing or the arithmetic is wrong. It also helps decide whether an angle found with the sine rule should be acute or obtuse, because the largest angle must face the longest side.

### The sine rule needs a matching pair

The sine rule states a/sin A = b/sin B = c/sin C. To use it, you need one complete side-and-opposite-angle pair and one other side or angle. Rearranging gives b = a sin B / sin A for a side, or sin B = b sin A / a for an angle. If the known angle and side are not opposite, the equation is false before any numbers are substituted.

The ambiguous case arises when two sides and a non-included angle are given. The sine of an angle and the sine of its supplement are equal, so an acute solution may have an obtuse partner. A diagram or the angle sum decides which triangle is intended. Reporting only the acute answer can miss a valid second triangle.

### The cosine rule generalises Pythagoras

The cosine rule states c² = a² + b² − 2ab cos C, where C is the angle between sides a and b. When C = 90°, cos C = 0 and the formula becomes Pythagoras. For any other angle, the cosine term corrects for the triangle not being right-angled. To find an angle from three sides, rearrange to cos C = (a² + b² − c²) / (2ab).

The area formula A = ½ab sin C uses the same included angle. Without the angle between the two known sides, the area is not determined: the sides can hinge and enclose different areas. That is why the formula names C, the included angle, rather than any angle in the triangle.

## Representations

### r1 — `maths.expression`

The sine rule pairs each side with the sine of its opposite angle. Every fraction is a complete pair.

```text
a / sin A = b / sin B = c / sin C
```

Caption: Use it when one fraction is complete and the other contains the unknown. The side and angle in each fraction must be opposite each other.

### r2 — `maths.expression`

The cosine rule uses the angle between two sides. The side being found is opposite that included angle.

```text
c² = a² + b² − 2ab cos C
```

Caption: At C = 90° the cosine term vanishes and the rule becomes Pythagoras. The included angle is the one between the two known sides.

### r3 — `maths.expression`

The area formula uses two sides and the sine of the angle between them. The angle is not optional because the same two sides can enclose different areas.

```text
Area = ½ab sin C
```

Caption: For sides 6 and 8 with included angle 30°, the area is ½ × 6 × 8 × 0.5 = 12 square units.

## Worked examples

### w1: In a triangle, angle A = 40°, angle B = 75° and side a = 8 cm. Find side b.

1. **Move:** Use the sine rule with the complete pair a and A, and the unknown b with B.
   - **Why:** Side a is opposite angle A and side b is opposite angle B. Each fraction contains a matching pair, which is the condition for the sine rule.
2. **Move:** Rearrange to b = a sin B / sin A = 8 sin 75° / sin 40°.
   - **Why:** Multiplying both sides by sin B isolates b. The known side is multiplied by the ratio of the two sines.
3. **Move:** Evaluate to get b ≈ 12.0 cm.
   - **Why:** The result is longer than side a, and B is larger than A, so the side-to-angle ordering is consistent.

**Answer:** b ≈ 12.0 cm.

### w2: Two sides of a triangle are 7 cm and 9 cm, and the angle between them is 60°. Find the third side.

1. **Move:** Use the cosine rule with a = 7, b = 9 and C = 60°, where c is the unknown side.
   - **Why:** The known angle is between the two known sides, which is exactly the cosine-rule configuration; the sine rule has no complete pair.
2. **Move:** Substitute: c² = 49 + 81 − 2 × 7 × 9 × cos 60° = 130 − 63 = 67.
   - **Why:** cos 60° = 0.5, so the correction term is 63. The square of the third side is 67, not 130.
3. **Move:** Take the positive root: c = √67 ≈ 8.19 cm.
   - **Why:** A length cannot be negative. The result lies between 7 and 9, consistent with the angle being between the two known sides.

**Answer:** c = √67 ≈ 8.19 cm.

## Misconceptions taught

### m1

- **Belief:** The sine rule can be used with any side and any angle in the triangle.
- **Why it fails:** The sine rule pairs a side with the angle opposite it. A side and an adjacent angle do not form a valid fraction, so the equation is structurally wrong even if the numbers look plausible. The result will not satisfy the triangle.
- **Correction:** Label each side with the angle it faces before substituting. If a fraction mixes a side with an angle that is not opposite, stop and relabel.
- **Contrast:** wrong: Use side a with angle B because both are known. · right: Use side a with angle A, and side b with angle B.

### m2

- **Belief:** The cosine rule always gives the longest side.
- **Why it fails:** The cosine rule gives the side opposite the included angle, which may be any of the three sides depending on which angle is used. It is not a formula for the longest side. If the included angle is small, the opposite side can be shorter than one of the given sides.
- **Correction:** Identify which side is opposite the included angle and solve for that side. Then check the result against the triangle inequality and the side-angle ordering.
- **Contrast:** wrong: c must be the longest side because it is by itself. · right: c is the side opposite angle C; its length depends on the included angle.

## Guided practice

### p1

- **Prompt:** A triangle has angle A = 30°, angle B = 90° and side a = 7 cm. Find side b.
- **Hint:** This is a sine-rule pair: a with A, b with B.
- **Answer:** b = 7 sin 90° / sin 30° = 14 cm.
- **Feedback:** correct: You used the complete pair and the right angle's sine of 1. · incorrect: The pair is a with A and b with B. sin 90° = 1 and sin 30° = 0.5, so b = 7 / 0.5 = 14 cm.

### p2

- **Prompt:** Two sides are 3 cm and 4 cm with an included angle of 60°. Find the third side.
- **Hint:** Use c² = a² + b² − 2ab cos C with cos 60° = 0.5.
- **Answer:** c² = 9 + 16 − 12 = 13, so c = √13 ≈ 3.61 cm.
- **Feedback:** correct: You subtracted the cosine correction rather than adding it. · incorrect: The correction is 2 × 3 × 4 × 0.5 = 12, so c² = 25 − 12 = 13. The third side is about 3.61 cm.

### p3

- **Prompt:** Find the area of a triangle with sides 6 cm and 8 cm and included angle 30°.
- **Hint:** Use ½ab sin C; the angle must be between the two sides.
- **Answer:** Area = ½ × 6 × 8 × sin 30° = 12 cm².
- **Feedback:** correct: You used the included angle and halved the product. · incorrect: The formula is ½ab sin C. sin 30° = 0.5, so the area is ½ × 6 × 8 × 0.5 = 12 cm².

## Assessment

### a1 — `short-answer`

- **Prompt:** In a triangle, angle A = 30°, angle B = 90° and side a = 7 cm. What is side b, in centimetres?
- **Model answer:** 14
- **Marking criteria:** Uses the sine rule with a opposite A and b opposite B. · Substitutes sin 90° = 1 and sin 30° = 0.5.
- **Accepted answers:** 14 · 14 cm · fourteen

### a2 — `short-answer`

- **Prompt:** Two sides are 7 cm and 9 cm with an included angle of 60°. What is the square of the third side?
- **Model answer:** 67
- **Marking criteria:** Uses the cosine rule with the included angle. · Computes 49 + 81 − 63 = 67.
- **Accepted answers:** 67 · sixty seven

### a3 — `constructed-response`

- **Prompt:** Explain how you decide between the sine rule and the cosine rule. Use one example of each and name the information that makes the other rule unsuitable.
- **Model answer:** Use the sine rule when a side and its opposite angle form a complete pair, as with a = 8 opposite A = 40° and b opposite B = 75°. Use the cosine rule when two sides and the included angle are known, or when all three sides are known, as with sides 7 and 9 and the 60° angle between them. The sine rule is unsuitable for the second case because no side is paired with its opposite angle; the cosine rule is unsuitable for the first because it needs the angle between two known sides.
- **Marking criteria:** Names the matching side-and-opposite-angle pair as the sine-rule condition. · Names two sides with the included angle, or three sides, as the cosine-rule condition. · Explains why the other rule lacks the required information in each example.

## Transfer

### t1

- **Prompt:** A triangular solar panel has two edges of 1.8 m and 2.4 m meeting at 35°. A second design uses the same two edges but a 55° angle. Which design has the larger area, and by how much? Explain why the third edge alone would not settle the area.
- **Why it transfers:** The lesson computes a single area from an included angle. Comparing two designs requires the learner to see the angle as a variable and to explain why three side lengths determine a triangle but an area needs the included angle in this formula.
- **Answer:** Area = ½ × 1.8 × 2.4 × sin C. At 35° the area is about 1.24 m²; at 55° it is about 1.77 m², so the 55° design is larger by about 0.53 m². Knowing the third edge would determine the triangle, but the area formula still needs the angle between the two known edges; a side length alone does not tell you how the edges hinge.
- **Marking:** Uses the area formula with the included angle for both designs. · Computes both areas and states the difference with units. · Explains that the included angle, not merely a third side, is what the area formula uses.

## Retrieval

- **x1 (next-day):** State the sine rule. — answer: a / sin A = b / sin B = c / sin C, with each side opposite its matching angle.
- **x2 (week-later):** When is the cosine rule the natural choice? — answer: When two sides and the included angle are known, or when all three sides are known and an angle is required.
- **x3 (month-later):** Why does the area formula use sin C rather than cos C? — answer: The area is ½ab sin C; the sine gives the height component perpendicular to the base, while the cosine would give the projection along it.

## Summary

- Label each side with the angle it faces; the longest side faces the largest angle.
- The sine rule needs a complete side-and-opposite-angle pair.
- The cosine rule needs two sides and the included angle, or three sides.
- The area formula ½ab sin C needs the angle between the two known sides.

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

