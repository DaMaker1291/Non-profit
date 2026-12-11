# Bearings & navigation (`bearings`)

- Subject: **maths**
- Genome stage: **2**
- Genome prereqs: `trig-rule`
- Curriculum: GCSE Mathematics, geometry: bearings and navigation
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 353
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Measure and state a bearing as a three-digit angle measured clockwise from north.**
   - Evidence of success: The learner writes a bearing of 45° as 045° and explains that it is measured from north, not from the horizontal.
2. **Find the reverse bearing by adding or subtracting 180° and explain why the result is the opposite direction.**
   - Evidence of success: The learner converts a bearing of 060° from A to B into 240° from B to A.
3. **Use a bearing with the sine or cosine rule to solve a navigation problem.**
   - Evidence of success: Given two sides and the included angle from a port, the learner uses the cosine rule to find the distance and interprets the result.

## Declared prior knowledge and check

Concept ids: `trig-rule`

- **d1:** When would you use the cosine rule rather than the sine rule?
  - Expected answer: When two sides and the included angle are known, or when all three sides are known and an angle is required.
  - Targets: trig-rule
- **d2:** In a triangle, two sides are 8 cm and 5 cm and the angle between them is 60°. Which rule finds the third side, and why?
  - Expected answer: The cosine rule: c² = a² + b² − 2ab cos C, because two sides and the included angle are known.
  - Targets: trig-rule

## Introduction

**Hook:** A ship leaves port on a bearing of 060°. To return, it cannot simply steer 060° again; that would take it further away. The return bearing is 240°, the opposite direction. A bearing is not a slope or an angle from the horizontal; it is a clockwise turn from north, written with three digits so there is no ambiguity.

**Why it matters:** Bearings combine a convention with geometry. The convention is easy to state but easy to break: clockwise, from north, three digits. The geometry is the part that transfers: a there-and-back journey reverses direction by 180°, and a navigation triangle can be solved with the sine or cosine rule. This lesson keeps the convention visible at every step so a correct triangle is not reported with the wrong heading.

## Explanation

### North is the reference, and clockwise is the direction

A bearing is measured clockwise from north. East is 090°, south is 180° and west is 270°. The three-digit format is not decoration: 045° and 45° mean the same angle, but the leading zero makes clear that the measurement is a bearing rather than an angle from some other line. A bearing is always between 000° and 360°.

To measure a bearing on a diagram, draw a north line at the point and measure clockwise from it. If the angle given is anticlockwise or measured from another line, convert it before using it. A common error is to measure from the horizontal because the page is wide; the north line, not the page, is the reference.

### The reverse bearing differs by 180°

If B is on a bearing of θ from A, then A is on the bearing θ + 180° from B, subtracting 360° if the result exceeds it. The two directions are opposite, so the line between them is the same line traversed in the other direction. For 060°, the reverse is 240°; for 310°, the reverse is 130°.

The reverse bearing is not always the sum of the two headings in a multi-leg journey. Each leg has its own bearing, and the return bearing applies to that leg. Drawing the north lines at each point prevents the error of carrying one bearing across a turn.

### Bearings become triangle problems

A navigation problem often gives two distances from a point and the angle between them, or two bearings and a distance. Convert the bearings into the interior angle of the triangle: the angle between two bearings from the same point is the difference between them. Then use the cosine rule for two sides and the included angle, or the sine rule when a matching pair is available.

The final bearing must be converted back from the triangle's angle. A triangle may give an interior angle of 40°, but the bearing could be 040°, 140° or 220° depending on which side of north the direction lies. Sketch the north lines and the direction before writing the three-digit answer. The sketch is the check that the triangle's geometry and the compass direction describe the same journey.

## Representations

### r1 — `maths.expression`

The reverse bearing is the opposite direction, so it differs by a half turn.

```text
reverse bearing = θ + 180° (mod 360°)
```

Caption: For θ = 060°, the reverse is 240°. For θ = 310°, adding 180° gives 490°, and subtracting 360° gives 130°.

### r2 — `maths.graph`

The angle between two bearings from the same point is the difference between them. That difference is the included angle in the navigation triangle.

```text
bearing 030° and bearing 110° ⇒ included angle = 80°
```

Caption: Subtract the smaller bearing from the larger when both are measured from the same north line. The triangle uses the interior angle, not the bearings themselves.

### r3 — `maths.expression`

The cosine rule finds the distance between two positions when the two sides from the starting point and the included angle are known.

```text
c² = a² + b² − 2ab cos C
```

Caption: For sides 8 km and 5 km with an included angle of 60°, c² = 64 + 25 − 40 = 49, so the distance is 7 km.

### r4 — `maths.expression`

Measuring a bearing is a physical sequence. The north line is the reference, and the protractor is placed so that its zero is on north.

```text
1. Draw a vertical north line through the point.
2. Place the protractor centre on the point, with 0° on the north line.
3. Read clockwise from north.
4. Write the angle with three digits, between 000° and 360°.
```

Caption: If the measured angle is 45°, the bearing is written 045°. A protractor read anticlockwise gives the wrong direction even when the number looks plausible.

Figure kind: scatter; caption: A is at the origin and B is the point 5 km away on a bearing of 035°. The ray from A to B makes 35° with the north axis, turning clockwise toward east. The plotted point is approximately (2.87 east, 4.10 north); the positive ray is the bearing direction, not the whole infinite line.

## Worked examples

### w1: A ship sails from A on a bearing of 060° to B. What is the bearing of A from B?

1. **Move:** The reverse direction is a half turn from the original bearing.
   - **Why:** Travelling from B back to A means facing the opposite way along the same line, so the bearing changes by 180°.
2. **Move:** Add 180° to 060° to get 240°.
   - **Why:** The result is between 000° and 360°, so no adjustment is needed. It points southwest, opposite the original northeast direction.
3. **Move:** Write the answer with three digits: 240°.
   - **Why:** The three-digit convention distinguishes a bearing from an ordinary angle and keeps the format consistent.

**Answer:** The bearing of A from B is 240°.

### w2: Two ships leave a port. One sails 8 km on a bearing of 030° and the other 5 km on a bearing of 090°. How far apart are they?

1. **Move:** Find the angle between the two bearings: 090° − 030° = 60°.
   - **Why:** Both bearings are measured clockwise from the same north line, so their difference is the included angle at the port.
2. **Move:** Use the cosine rule with sides 8 and 5 and included angle 60°: c² = 64 + 25 − 2 × 8 × 5 × 0.5.
   - **Why:** The two routes form two sides of a triangle from the port, and the angle between them is known. The cosine rule gives the third side.
3. **Move:** c² = 89 − 40 = 49, so c = 7 km.
   - **Why:** The distance is the positive square root. It lies between the difference and the sum of the two sides, as the triangle inequality requires.

**Answer:** The ships are 7 km apart.

## Misconceptions taught

### m1

- **Belief:** The reverse of a bearing of 060° is 120°, because you add 60° twice.
- **Why it fails:** Doubling the bearing does not reverse the direction. The opposite direction is a half turn, 180°, so 060° becomes 240°. Adding 60° gives a direction that is only 60° further around, not the way back.
- **Correction:** Add or subtract 180° and adjust into the range 000° to 360°. Sketch both north lines to see that the return journey faces the opposite way.
- **Contrast:** wrong: 060° back is 120° · right: 060° back is 240°

### m2

- **Belief:** A bearing can be measured anticlockwise from north if that is the smaller angle.
- **Why it fails:** The convention fixes the direction: clockwise from north. An anticlockwise angle describes a different point unless it is converted. Two people using different conventions can draw the same number in opposite directions.
- **Correction:** Always measure clockwise from the north line. If an angle is given anticlockwise, subtract it from 360° before treating it as a bearing.
- **Contrast:** wrong: 30° anticlockwise from north is 030°. · right: 30° anticlockwise from north is 330°.

## Guided practice

### p1

- **Prompt:** What is the bearing of east?
- **Hint:** East is a quarter turn clockwise from north.
- **Answer:** 090°.
- **Feedback:** correct: You used a quarter turn clockwise and wrote three digits. · incorrect: East is 90° clockwise from north, written as 090° to show it is a bearing.

### p2

- **Prompt:** A bearing from A to B is 135°. What is the bearing from B to A?
- **Hint:** Add 180° and adjust if the result exceeds 360°.
- **Answer:** 315°.
- **Feedback:** correct: You added a half turn to get the opposite direction. · incorrect: 135° + 180° = 315°, which is already between 000° and 360°. The reverse bearing is 315°.

### p3

- **Prompt:** Two bearings from the same point are 040° and 120°. What is the angle between the routes?
- **Hint:** Subtract the smaller bearing from the larger.
- **Answer:** 80°.
- **Feedback:** correct: You used the difference of the bearings as the included angle. · incorrect: Both are measured from the same north line, so the angle between them is 120° − 40° = 80°.

### p4

- **Prompt:** On paper, draw a point A and a north line through it. Draw a ray 35° clockwise from north and measure the angle with a protractor. Write the bearing.
- **Hint:** Place the protractor centre on A and its 0° mark on the north line, then read clockwise.
- **Answer:** The ray is 35° clockwise from north, so the bearing is 035°. The leading zero keeps the three-digit bearing format.
- **Feedback:** correct: You measured from north, clockwise, and wrote three digits. · incorrect: The angle is 35°, but a bearing is written 035° to show that it is measured clockwise from north. Starting from the horizontal would give a different direction.

## Assessment

### a1 — `short-answer`

- **Prompt:** What is the bearing of a direction 45° clockwise from north?
- **Model answer:** 045°
- **Marking criteria:** Measures clockwise from north. · Writes the angle with three digits.
- **Accepted answers:** 045 · 045°

### a2 — `short-answer`

- **Prompt:** A ship sails from A to B on a bearing of 130°. What is the bearing from B to A?
- **Model answer:** 310°
- **Marking criteria:** Adds 180° for the reverse direction. · Keeps the result in the range 000° to 360°.
- **Accepted answers:** 310 · 310°

### a3 — `constructed-response`

- **Prompt:** Explain how to find the angle between two routes from the same point when their bearings are given, and why the result is not itself a bearing until you convert it back.
- **Model answer:** Both bearings are measured clockwise from the same north line, so the angle between the routes is the difference between the bearings. That difference is an interior angle of the triangle, not a direction from north. After using the sine or cosine rule, convert the triangle's angle back into a bearing by checking which side of north the direction lies on and writing the clockwise angle from north.
- **Marking criteria:** Uses the difference of the bearings as the included angle. · Distinguishes an interior triangle angle from a bearing. · Converts the result back using the north line and clockwise direction.

### a4 — `short-answer`

- **Prompt:** Two boats leave the same port. One travels 10 km on a bearing of 040° and the other 7 km on a bearing of 100°. Find the distance between them.
- **Model answer:** The included angle is 100° − 40° = 60°. c² = 10² + 7² − 2(10)(7) cos 60° = 100 + 49 − 70 = 79, so c = √79 ≈ 8.89 km.
- **Marking criteria:** Uses the difference of the bearings as the included angle. · Applies the cosine rule with sides 10 and 7 and angle 60°. · Gives the positive square root, about 8.89 km.

## Transfer

### t1

- **Prompt:** A lifeboat leaves a harbour on a bearing of 110° and travels 12 km. A second boat leaves the same harbour on a bearing of 050° and travels 9 km. Find the distance between them and the bearing of the second boat from the first, explaining each conversion.
- **Why it transfers:** The lesson uses a simple two-bearing triangle. The lifeboat problem asks for both a distance and a return bearing, so the learner must use the cosine rule and then convert an interior angle back to a compass direction.
- **Answer:** The included angle is 110° − 50° = 60°. The distance squared is 12² + 9² − 2 × 12 × 9 × cos 60° = 144 + 81 − 108 = 117, so the distance is √117 ≈ 10.8 km. To find the bearing from the first boat to the second, use the sine rule for the angle at the first boat: sin θ / 9 = sin 60° / 10.8, so θ ≈ 46°. The first boat's direction back to the harbour is the reverse of 110°, which is 290°. The second boat lies 46° clockwise from that return direction, so the bearing is 290° + 46° = 336°, not 110° − 46°. A sketch with north lines at both boats confirms that the second boat is west of north from the first.
- **Marking:** Uses the difference of bearings as the included angle. · Applies the cosine rule and gets about 10.8 km. · Uses the sine rule, then adds the angle to the reverse bearing 290° to get about 336°.

## Retrieval

- **x1 (next-day):** What are the three rules for writing a bearing? — answer: Measure clockwise, from north, and write three digits.
- **x2 (week-later):** How do you find the reverse bearing? — answer: Add 180° and subtract 360° if the result is 360° or more.
- **x3 (month-later):** How do you find the angle between two routes from the same point? — answer: Subtract the smaller bearing from the larger.

## Summary

- A bearing is measured clockwise from north and written with three digits.
- The reverse bearing differs by 180°, adjusted into the range 000° to 360°.
- The angle between two routes from one point is the difference of their bearings.
- After solving the triangle, convert the interior angle back to a bearing using a north-line sketch.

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

