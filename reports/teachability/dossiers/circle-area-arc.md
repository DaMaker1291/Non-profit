# Arcs, sectors & circles (`circle-area-arc`)

- Subject: **maths**
- Genome stage: **2**
- Genome prereqs: `area-perimeter`
- Curriculum: GCSE Mathematics, geometry and measures: arcs, sectors and circles
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 378
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Calculate the area of a sector and the length of its arc as fractions of the whole circle.**
   - Evidence of success: For a sector of radius 6 cm and angle 60°, the learner computes the area as 6π cm² and the arc length as 2π cm.
2. **Calculate the perimeter of a sector by combining the arc with the two radii.**
   - Evidence of success: The learner computes the perimeter of the 60° sector as 12 + 2π cm, not 2π alone.
3. **Explain why the fraction θ/360 applies to both area and circumference, and use it to check the answer against the whole circle.**
   - Evidence of success: The learner states that a sector is the same fraction of the circle's area and boundary, and checks that each sector answer is smaller than the full circle.

## Declared prior knowledge and check

Concept ids: `area-perimeter`

- **d1:** What is the area of a circle of radius r?
  - Expected answer: πr²; the radius is squared, not doubled.
  - Targets: area-perimeter
- **d2:** What is the circumference of a circle of radius r?
  - Expected answer: 2πr, or πd where d is the diameter.
  - Targets: area-perimeter

## Introduction

**Hook:** A pizza is cut into six equal slices. Each slice is one sixth of the pizza, so it has one sixth of the area and one sixth of the crust. The angle at the centre is 60° because 360° ÷ 6 = 60°. The formula for a sector is that sentence in symbols: the fraction of the circle times the whole area or the whole circumference.

**Why it matters:** Learners often memorise two sector formulas and then mix up which one uses the radius squared. The fraction idea removes the need to remember them separately: a sector is a slice of the same circle, so the same fraction applies to its area and its boundary. The lesson also separates arc length from perimeter, because a slice's edge includes the two straight radii as well as the curved arc.

## Explanation

### The angle at the centre is the fraction of a full turn

A full turn is 360°, so a sector with centre angle θ is θ/360 of the circle. At 60° the fraction is one sixth; at 90° it is one quarter; at 180° it is one half. The fraction is a ratio of angles, so it has no units. It applies to every one-dimensional measure around the circle and every two-dimensional measure inside it, because the sector is a scaled copy of the whole in the angular direction.

The arc is the curved part of the sector's boundary. Its length is the same fraction of the circumference: (θ/360) × 2πr. The sector's area is the same fraction of the circle's area: (θ/360) × πr². The formulas differ only in the whole they take a fraction of. Keeping that structure prevents the common mistake of using the circumference formula for an area.

### Perimeter is not the same as arc length

A sector's boundary has three parts: the arc and the two radii that meet at the centre. The perimeter is therefore arc length + 2r. A learner who reports only the arc has measured the curved edge and ignored the straight sides. In a real object such as a slice of paper, the straight edges are part of the distance around the shape.

A semicircle is a useful check because its fraction is one half. Its arc is πr and its perimeter is πr + 2r. A full circle has no straight radii in its boundary, which is why its perimeter is just 2πr. The formula changes at the endpoints because the shape changes, not because the fraction rule stopped working.

### Check every sector against the whole circle

A sector's area must be smaller than πr² and its arc must be shorter than 2πr, unless the angle is 360°. A result larger than the whole circle is impossible. A result equal to the whole circle means the fraction was applied as 1, so check whether the angle was entered in degrees when the formula expects a fraction of 360.

The units follow the operation. Area is measured in square units because two lengths are multiplied; arc length and perimeter are measured in the same units as the radius. If a radius is given in centimetres, the area is in square centimetres and the perimeter in centimetres. Carrying the units through the calculation catches a formula that multiplies the wrong quantities.

## Representations

### r1 — `maths.expression`

The sector is a fraction of the whole circle. The same fraction multiplies the area and the circumference; only the whole changes.

```text
Area of sector = (θ/360) × πr²
Arc length = (θ/360) × 2πr
```

Caption: For θ = 60° and r = 6, the fraction is one sixth. The area is 6π cm² and the arc is 2π cm, each one sixth of the full measure.

### r2 — `maths.expression`

The perimeter of a sector adds the two radii to the arc. The arc alone is only the curved part of the boundary.

```text
Perimeter of sector = arc length + 2r = (θ/360) × 2πr + 2r
```

Caption: The 60° sector with radius 6 has perimeter 2π + 12 cm. The 12 comes from the two straight edges, not from the arc.

### r3 — `maths.graph`

A sector's angle is a fraction of a full turn. The fraction is the bridge between the angle and the linear or area measure.

```text
60° / 360° = 1/6; 90° / 360° = 1/4; 180° / 360° = 1/2
```

Caption: The fraction is dimensionless. It can be applied to πr² or 2πr without changing its value, which is why one idea covers both formulas.

## Worked examples

### w1: Find the area of a sector with radius 6 cm and centre angle 60°. Give the answer in terms of π.

1. **Move:** Write the fraction of the circle: 60/360 = 1/6.
   - **Why:** The sector's angle is one sixth of a full turn, so its area is one sixth of the circle's area.
2. **Move:** Compute the whole circle's area: π × 6² = 36π cm².
   - **Why:** The radius is squared, not doubled. The whole area is the amount the fraction will reduce.
3. **Move:** Multiply: (1/6) × 36π = 6π cm².
   - **Why:** The result is smaller than 36π, as a sector must be. The units are square centimetres because it is an area.

**Answer:** 6π cm², approximately 18.85 cm².

### w2: Find the perimeter of the same sector: radius 6 cm and centre angle 60°.

1. **Move:** Find the arc length: (1/6) × 2π × 6 = 2π cm.
   - **Why:** The arc is the same fraction of the circumference. The circumference is 12π, so one sixth is 2π.
2. **Move:** Add the two radii: 2π + 6 + 6.
   - **Why:** The sector's boundary includes the two straight edges from the centre to the arc, not only the curved part.
3. **Move:** The perimeter is 12 + 2π cm, approximately 18.28 cm.
   - **Why:** The straight edges contribute 12 cm and the arc contributes about 6.28 cm. The total is larger than either part.

**Answer:** 12 + 2π cm, approximately 18.28 cm.

## Misconceptions taught

### m1

- **Belief:** The area of a sector is (θ/360) × 2πr.
- **Why it fails:** 2πr is the circumference, a length. Multiplying it by a fraction gives a length, not an area. The area formula must use πr², which has two length factors. The two formulas look similar because both use the same fraction, but their wholes are different.
- **Correction:** Decide whether the question asks for a distance around the edge or a surface inside. Use 2πr for the arc and πr² for the area, then attach the correct units.
- **Contrast:** wrong: Sector area = (60/360) × 2π × 6 = 2π cm · right: Sector area = (60/360) × π × 6² = 6π cm²

### m2

- **Belief:** The perimeter of a sector is just its arc length.
- **Why it fails:** The arc is only the curved part of the boundary. The sector also has two straight radii from the centre to the ends of the arc. Reporting the arc alone undercounts the distance around the shape.
- **Correction:** Add the arc to 2r. For a 60° sector of radius 6, the perimeter is 2π + 12 cm, not 2π cm.
- **Contrast:** wrong: Perimeter = 2π cm · right: Perimeter = 2π + 12 cm

## Guided practice

### p1

- **Prompt:** Find the area of a sector with radius 4 cm and angle 90°.
- **Hint:** A quarter of the circle's area, πr².
- **Answer:** A quarter of 16π is 4π cm².
- **Feedback:** correct: You used the quarter fraction and the area formula. · incorrect: 90° is one quarter of 360°, and the whole area is 16π. The sector area is 4π cm².

### p2

- **Prompt:** Find the arc length of a sector with radius 10 cm and angle 36°.
- **Hint:** 36° is one tenth of a full turn; the circumference is 20π.
- **Answer:** One tenth of 20π is 2π cm.
- **Feedback:** correct: You applied the fraction to the circumference rather than the area. · incorrect: The circumference is 2π × 10 = 20π. One tenth of that is 2π cm, a length.

### p3

- **Prompt:** A sector has radius 5 cm and angle 180°. What is its perimeter?
- **Hint:** A semicircle's boundary is the arc plus the diameter.
- **Answer:** Arc = 5π cm; perimeter = 5π + 10 cm.
- **Feedback:** correct: You added the diameter, which is the two radii joined. · incorrect: The arc is half the circumference, 5π. The straight edge is the diameter, 10 cm, so the perimeter is 5π + 10 cm.

## Assessment

### a1 — `short-answer`

- **Prompt:** What is the area, in terms of π, of a sector with radius 6 cm and angle 60°?
- **Model answer:** 6π
- **Marking criteria:** Uses the fraction 60/360 = 1/6. · Multiplies by πr² = 36π to get 6π.
- **Accepted answers:** 6π · 6 pi · 6π cm² · 6 pi cm²

### a2 — `short-answer`

- **Prompt:** What is the arc length, in terms of π, of a sector with radius 6 cm and angle 60°?
- **Model answer:** 2π
- **Marking criteria:** Uses the same fraction 1/6 on the circumference. · Multiplies 1/6 by 12π to get 2π.
- **Accepted answers:** 2π · 2 pi · 2π cm · 2 pi cm

### a3 — `constructed-response`

- **Prompt:** Explain why the same fraction θ/360 is used for both sector area and arc length, and why the perimeter of a sector is not the same as its arc length.
- **Model answer:** A sector is the part of the circle swept by an angle θ, so it is θ/360 of the whole circle. That fraction applies to the area πr² and to the circumference 2πr because both are properties of the same whole. The arc is only the curved part of the boundary; the perimeter also includes the two radii from the centre to the ends of the arc, so perimeter = arc + 2r.
- **Marking criteria:** Explains the sector as the same fraction of the whole circle in both measures. · Names πr² and 2πr as the two wholes the fraction multiplies. · Distinguishes the arc from the two straight radii in the perimeter.

## Transfer

### t1

- **Prompt:** A running track has two straight sections of 80 m and two semicircular ends of radius 30 m. Calculate the total length of one lap and the area enclosed, explaining which parts use the circle formulas and which do not.
- **Why it transfers:** The lesson treats a single sector. The track combines straight and curved parts and asks for both boundary and area, so the learner must decompose the shape and avoid applying a sector formula to the rectangle.
- **Answer:** The two semicircles make one full circle of radius 30: circumference 60π m, area 900π m². The two straights add 160 m to the boundary. The rectangle between them is 80 m by 60 m, area 4800 m². Total lap = 160 + 60π m; total area = 4800 + 900π m².
- **Marking:** Combines the two semicircles into one circle and uses the correct circumference and area. · Adds both straight sections to the boundary. · Separates the rectangular area from the circular area.

## Retrieval

- **x1 (next-day):** What fraction of a circle is a 90° sector? — answer: One quarter, because 90/360 = 1/4.
- **x2 (week-later):** What is the arc length formula for a sector? — answer: (θ/360) × 2πr, the same fraction of the circumference.
- **x3 (month-later):** What two parts make up the perimeter of a sector? — answer: The arc and the two radii, so perimeter = arc + 2r.

## Summary

- A sector is θ/360 of the whole circle, so the same fraction applies to area and circumference.
- Sector area is (θ/360) × πr²; arc length is (θ/360) × 2πr.
- The perimeter of a sector is the arc plus the two radii, not the arc alone.
- Check that area is smaller than πr² and arc is shorter than 2πr, and keep square units for area.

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

