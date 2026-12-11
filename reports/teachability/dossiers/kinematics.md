# Kinematics (`kinematics`)

- Subject: **maths**
- Genome stage: **4**
- Genome prereqs: `straight-lines`, `area-perimeter`
- Curriculum: A-level Mathematics/Physics, mechanics: kinematics with constant acceleration
- Declared level: Key Stage 5
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 382
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Select and rearrange a constant-acceleration equation from the quantities given and required.**
   - Evidence of success: Given initial velocity, acceleration and time, the learner uses v = u + at; given distance instead of final velocity, the learner uses s = ut + ½at².
2. **Interpret the gradient and area of a velocity-time graph as acceleration and displacement.**
   - Evidence of success: The learner explains that the gradient of a velocity-time graph is acceleration and the area under it is displacement.
3. **Check a kinematic answer against the physical situation, including the sign of the acceleration and the reasonableness of the speed.**
   - Evidence of success: For braking from 20 m/s at 5 m/s², the learner obtains a stopping distance of 40 m and explains why the negative acceleration reduces the speed.

## Declared prior knowledge and check

Concept ids: `straight-lines`, `area-perimeter`

- **d1:** What does the gradient of a straight-line graph represent?
  - Expected answer: The rate of change of the vertical quantity with respect to the horizontal quantity.
  - Targets: straight-lines
- **d2:** How do you find the area of a trapezium?
  - Expected answer: Average the two parallel sides and multiply by the perpendicular height: ½(a + b)h.
  - Targets: area-perimeter

## Introduction

**Hook:** A train accelerates uniformly from 10 m/s to 26 m/s in 4 seconds. How far did it travel? The average velocity is 18 m/s, so in 4 seconds it covers 72 m. The formula s = ut + ½at² gives the same answer. A velocity-time graph shows why: the area under the line is a trapezium, and its area is the distance.

**Why it matters:** The constant-acceleration equations are often memorised as five letters with no link to a graph. The graph explains both the formulas and their limits: the gradient is acceleration, the area is displacement, and the equations only apply while acceleration is constant. This lesson selects the equation from the information, then checks the result against the graph and the physical direction. That check is not optional decoration; it is how a plausible arithmetic slip is caught before it becomes a reported distance.

## Explanation

### The five quantities and the equations that link them

The quantities are displacement s, initial velocity u, final velocity v, acceleration a and time t. Each constant-acceleration equation omits one of them. v = u + at links v, u, a and t; s = ut + ½at² links s, u, a and t; v² = u² + 2as links v, u, a and s; s = ½(u + v)t links s, u, v and t. Choosing the equation is a matter of listing what is known and what is wanted.

The equations assume constant acceleration and motion in a straight line. If the acceleration changes, the formulas do not describe the whole journey; split the journey into intervals or use a graph. The sign convention must also be fixed before substituting: choose a positive direction and give u, v, a and s signs consistent with it.

### The velocity-time graph is the model

On a velocity-time graph, the gradient is the change in velocity per unit of time, which is acceleration. A horizontal line means constant velocity and zero acceleration. A straight line with a negative gradient means constant deceleration. The area between the line and the time axis is displacement; area below the axis counts as negative displacement.

For constant acceleration, the area is a trapezium with parallel sides u and v and height t, giving s = ½(u + v)t. The other equations follow from combining this area with v = u + at. The graph is not a separate method; it is a picture of the same assumptions and a check on the algebra.

### Signs and stopping distances

Deceleration is not a separate quantity with its own formula; it is acceleration whose direction is opposite to the chosen positive velocity. If the car is moving forward and the brakes are applied, the velocity and acceleration have opposite signs. Substituting that signed value into v² = u² + 2as makes the squared speed fall, which is the algebraic signature of slowing down. A result that makes the car speed up while braking is a sign error, not a surprising physical effect.

Stopping distance is the distance travelled before v = 0. Using v² = u² + 2as with v = 0 gives s = −u²/(2a). The negative acceleration makes the denominator negative, so the distance is positive. The result should be compared with the speed: a car at 20 m/s braking at 5 m/s² takes 4 seconds and travels 40 m, which is plausible for dry road conditions.

## Representations

### r1 — `maths.expression`

The constant-acceleration equations each omit one quantity. Listing the knowns and the required value selects the equation without trial.

```text
v = u + at; s = ut + ½at²; v² = u² + 2as; s = ½(u + v)t
```

Caption: For u = 10, a = 4 and t = 4, v = 10 + 16 = 26 m/s and s = 40 + 32 = 72 m. Both answers use the same acceleration.

### r2 — `maths.graph`

The gradient of a velocity-time graph is acceleration, and the area under it is displacement. A straight line represents constant acceleration.

```text
u = 10 m/s, v = 26 m/s, t = 4 s; area = ½(10 + 26) × 4 = 72 m
```

Caption: The trapezium's parallel sides are the initial and final velocities. Its area is the distance travelled, not the average velocity alone.

Figure kind: scatter; caption: The velocity rises by 4 m/s each second, so the gradient is 4 m/s². The area under the line from 0 to 4 s is the trapezium ½(10 + 26) × 4 = 72 m.

### r3 — `maths.expression`

A braking distance comes from setting the final velocity to zero. The negative acceleration makes the distance positive.

```text
0 = 20² + 2(−5)s ⇒ s = 400/10 = 40 m
```

Caption: The car travels 40 m before stopping. The time to stop is 4 s, which is consistent with a uniform deceleration from 20 m/s.

## Worked examples

### w1: A cyclist starts at 10 m/s and accelerates at 4 m/s² for 4 s. Find the final velocity and the distance travelled.

1. **Move:** List the knowns with signs: u = 10 m/s, a = 4 m/s², t = 4 s; v and s are unknown.
   - **Why:** A sign convention and a list of quantities prevent choosing an equation that contains two unknowns.
2. **Move:** Use v = u + at = 10 + 4 × 4 = 26 m/s.
   - **Why:** This equation links the four quantities that do not include distance. The velocity increases because acceleration is in the same direction.
3. **Move:** Use s = ut + ½at² = 10 × 4 + ½ × 4 × 16 = 40 + 32 = 72 m. The final velocity is 26 m/s and the distance is 72 m.
   - **Why:** The distance has two parts: the distance at the initial speed and the extra distance from acceleration. The units are metres.

**Answer:** v = 26 m/s and s = 72 m.

### w2: A car travelling at 20 m/s brakes uniformly at 5 m/s². Find its stopping distance.

1. **Move:** Take forward as positive: u = 20 m/s, v = 0, a = −5 m/s².
   - **Why:** The acceleration opposes the motion, so it must be negative under this convention. Setting v = 0 is the stopping condition.
2. **Move:** Use v² = u² + 2as: 0 = 400 + 2(−5)s.
   - **Why:** This equation links the velocities, acceleration and distance and does not need the time. The negative term reduces the square of the velocity.
3. **Move:** Solve: 0 = 400 − 10s, so s = 40 m.
   - **Why:** The distance is positive and plausible for a car at 20 m/s. A negative distance would signal a sign error.

**Answer:** The stopping distance is 40 m.

## Misconceptions taught

### m1

- **Belief:** A negative acceleration always means the object is slowing down.
- **Why it fails:** The sign of acceleration is relative to the chosen positive direction. An object moving in the negative direction with a negative acceleration is speeding up in that direction. “Deceleration” means the acceleration opposes the velocity, not that the number is negative.
- **Correction:** Compare the signs of velocity and acceleration. If they are the same, speed increases; if they are opposite, speed decreases. State the positive direction before interpreting either sign.
- **Contrast:** wrong: a = −3 m/s², so the object must be slowing. · right: a = −3 m/s² slows a positive velocity but speeds up a negative one.

### m2

- **Belief:** The area under a velocity-time graph is the acceleration.
- **Why it fails:** The gradient of a velocity-time graph is acceleration; the area is displacement. The units confirm it: velocity (m/s) multiplied by time (s) gives metres, not m/s². Reading the area as acceleration confuses the two graphical operations.
- **Correction:** Use gradient for rate of change and area for accumulation. On a velocity-time graph that means gradient = acceleration, area = displacement.
- **Contrast:** wrong: The area under the graph is the acceleration. · right: The gradient is acceleration; the area is displacement.

## Guided practice

### p1

- **Prompt:** A car accelerates from 8 m/s at 3 m/s² for 5 s. Find its final velocity.
- **Hint:** Use the equation linking final velocity, initial velocity, acceleration and time.
- **Answer:** v = 8 + 3 × 5 = 23 m/s.
- **Feedback:** correct: You used the equation that links the four known quantities. · incorrect: The final velocity is the initial velocity plus the change: 8 + 15 = 23 m/s.

### p2

- **Prompt:** A train decelerates from 30 m/s to rest at 2 m/s². How far does it travel?
- **Hint:** Use v² = u² + 2as with v = 0 and a = −2.
- **Answer:** 0 = 900 − 4s, so s = 225 m.
- **Feedback:** correct: You set the final velocity to zero and kept the negative acceleration. · incorrect: With v = 0, 0 = 900 + 2(−2)s, so 4s = 900 and s = 225 m. Dropping the negative sign would give a negative distance.

### p3

- **Prompt:** What does the area under a velocity-time graph represent, and what does its gradient represent?
- **Hint:** Check the units of each operation.
- **Answer:** Area is displacement; gradient is acceleration.
- **Feedback:** correct: You matched the graphical operation to the physical quantity and its units. · incorrect: Velocity times time gives displacement; change in velocity divided by time gives acceleration. The two operations are not interchangeable.

## Assessment

### a1 — `short-answer`

- **Prompt:** A car starts at 12 m/s and accelerates at 2.5 m/s² for 6 s. What is its final velocity in m/s?
- **Model answer:** 27
- **Marking criteria:** Uses v = u + at. · Adds 12 and 15 to get 27 m/s.
- **Accepted answers:** 27 · 27 m/s · twenty seven

### a2 — `short-answer`

- **Prompt:** For the same car, what distance is travelled in the 6 s?
- **Model answer:** 117
- **Marking criteria:** Uses s = ut + ½at². · Computes 72 + 45 = 117 m.
- **Accepted answers:** 117 · 117 m · one hundred and seventeen

### a3 — `constructed-response`

- **Prompt:** Explain why a negative acceleration does not always mean an object is slowing down, and how a velocity-time graph shows the difference.
- **Model answer:** The sign of acceleration is relative to the chosen positive direction. If velocity and acceleration have the same sign, the speed increases; if they have opposite signs, it decreases. On a velocity-time graph, acceleration is the gradient: a line moving away from zero shows increasing speed, while a line moving toward zero shows decreasing speed, regardless of whether the gradient is positive or negative.
- **Marking criteria:** Explains that the sign depends on the chosen positive direction. · Compares the signs of velocity and acceleration. · Uses the gradient of a velocity-time graph to distinguish speeding up from slowing down.

## Transfer

### t1

- **Prompt:** A driver travelling at 30 m/s sees a hazard and brakes at 6 m/s² after a reaction time of 0.8 s. Calculate the total stopping distance and explain why the reaction distance is added to the braking distance.
- **Why it transfers:** The lesson computes a single braking phase. The driver adds a constant-speed reaction phase before braking, so the learner must split the motion into two intervals and apply different equations to each.
- **Answer:** During the 0.8 s reaction, the car travels 30 × 0.8 = 24 m at constant speed. Braking from 30 m/s at 6 m/s² gives 0 = 900 − 12s, so s = 75 m. The total is 99 m. The reaction distance is added because the car has not started braking yet; the two phases have different accelerations and cannot be combined in one constant-acceleration equation.
- **Marking:** Computes the reaction distance at constant velocity. · Computes the braking distance with v = 0 and a negative acceleration. · Adds the two phases and explains why one equation cannot cover both.

## Retrieval

- **x1 (next-day):** What does the gradient of a velocity-time graph represent? — answer: Acceleration, the rate of change of velocity.
- **x2 (week-later):** Which equation links v, u, a and s without t? — answer: v² = u² + 2as.
- **x3 (month-later):** What assumption do the constant-acceleration equations make? — answer: Acceleration is constant and motion is in a straight line; the equations do not describe a changing acceleration.

## Summary

- The constant-acceleration equations link s, u, v, a and t, each omitting one quantity.
- On a velocity-time graph, gradient is acceleration and area is displacement.
- Fix a positive direction and give velocity and acceleration consistent signs.
- Split a journey when the acceleration changes; one SUVAT equation cannot describe both phases.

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

