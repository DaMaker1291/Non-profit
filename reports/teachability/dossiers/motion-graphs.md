# Motion (`motion-graphs`)

- Subject: **physics**
- Genome stage: **1**
- Genome prereqs: `forces-basics`, `straight-lines`
- Curriculum: GCSE Physics, forces and motion: distance–time and velocity–time graphs, gradient and area
- Declared level: Key Stage 3 to GCSE
- Lesson version: 1.2.0; declared status: draft
- Teaching words (explanation only): 631
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Read the gradient of a distance–time graph as speed, and distinguish instantaneous speed from average speed over a whole journey.**
   - Evidence of success: For a journey that covers 8 m in the first 4 s and then rests for 3 s, the learner reads 2 m/s from the first gradient and 0 m/s from the flat section, then calculates the average speed over the whole journey from total distance divided by total time.
2. **Read the gradient of a velocity–time graph as acceleration and the area under it as displacement, including negative values.**
   - Evidence of success: For a cyclist who reaches 8 m/s from rest in 4 s, the learner calculates an acceleration of 2 m/s² and a distance of 16 m from the triangular area, with the units stated.
3. **Explain why a high flat line on a distance–time graph is not a fast object, and why a flat velocity–time line is not an object at rest.**
   - Evidence of success: The learner says the height of a distance–time graph is how far away the object is, so a high flat line means it is far away and stationary; a flat velocity–time line means the velocity is constant, so the object is still moving and its displacement continues to grow.

## Declared prior knowledge and check

Concept ids: `forces-basics`, `straight-lines`

- **d1:** A straight line passes through the points (0, 0) and (4, 8). What is its gradient, and how did you find it?
  - Expected answer: The gradient is 2, because the change in the vertical value is 8 and the change in the horizontal value is 4, and 8 divided by 4 is 2.
  - Targets: straight-lines
- **d2:** A runner covers 100 m in 20 s. What is the average speed, and what does the answer mean?
  - Expected answer: The average speed is 5 m/s, which means that if the runner had moved at one steady speed for the whole 20 s, that speed would have covered the same 100 m.
  - Targets: forces-basics

## Introduction

**Hook:** A bus leaves a stop, waits at a red light, then travels steadily along a straight road. Its distance–time graph climbs, goes flat, then climbs again. The same journey drawn as velocity against time looks completely different: the bus speeds up, travels at a steady velocity, then slows to a stop.

**Why it matters:** A graph is a compact story about motion, but only if you know which question each axis answers. The gradient of a distance–time graph tells you how quickly position changes; the gradient of a velocity–time graph tells you how quickly velocity changes; the area under a velocity–time graph tells you how far the object has moved. Keeping those three readings separate is the whole of this topic, and it stops a learner from memorising formulas they cannot apply to an unfamiliar graph.

## Explanation

### The axes are the first sentence of the graph

Before reading any number, name the quantity on each axis and its unit. A distance–time graph plots position against time, so its vertical axis is in metres and its horizontal axis is in seconds. A velocity–time graph plots velocity against time, so its vertical axis is in metres per second. The same rising line therefore means different things on the two graphs: on the first it is a fast object, and on the second it is an object whose velocity is increasing.

The shape of the line is read between two points, not at a single point. A straight line means the gradient is constant, so the quantity represented by that gradient stays the same. A curved line means the gradient changes, so speed or acceleration is changing. A flat line means the vertical quantity is not changing, which is not the same as the object being absent or the graph being empty.

### Distance–time: the gradient is speed

On a distance–time graph, gradient is the change in distance divided by the change in time. Those are the units of speed, metres per second, so the gradient is the speed. A steep line means a large distance is covered in a short time, so the object is fast. A shallow line means the object is slow, and a flat line means its distance is not changing at all, so it is stationary.

For a journey with several stages, calculate the gradient of each straight section separately rather than joining the ends. A graph that rises, flattens and rises again has three different speeds, and the gradient of the whole line from start to finish is only the average velocity, not what happened at any particular moment. The average speed is a separate calculation: total distance travelled divided by total time taken. A return journey is the case that makes the difference unavoidable, because the distance travelled keeps increasing while the displacement can return to zero.

### Velocity–time: the gradient is acceleration, the area is displacement

On a velocity–time graph, gradient is the change in velocity divided by the change in time, which is acceleration. A positive gradient means velocity is increasing in the positive direction; a negative gradient means it is decreasing, or becoming more negative. A flat line means the velocity is constant, so the acceleration is zero and the object is not at rest unless the flat line sits on the horizontal axis.

The area between the line and the time axis gives the displacement. Split the area into rectangles and triangles rather than looking for a single formula. A rectangle of height 8 m/s and width 6 s contributes 48 m; a triangle of height 8 m/s and base 4 s contributes 16 m. If the line crosses below the time axis, that area is negative displacement, so the object is moving back towards its starting point and the signed areas must be added rather than all counted as distance.

### Signs, averages and the assumptions a graph makes

Speed is a scalar: it has size but no direction, so it is never negative. Velocity is a vector: its sign says which way the object moves. That is why a graph can show a negative velocity, and why average speed and average velocity can disagree. A runner who goes 100 m out and 100 m back in 50 s has an average speed of 4 m/s but an average velocity of zero, because the displacement is zero even though the distance travelled is 200 m.

The straight-line model assumes constant acceleration between the marked points, and it treats the motion as one-dimensional. Those assumptions are idealisations: a real car changes acceleration continuously, and a real road bends. The graph is still useful because it captures the part of the motion we care about, but an answer should say when the model is being used outside the range where it is a good approximation.

## Representations

### r1 — `physics.equation`

The gradient of a straight line is the change in the vertical quantity divided by the change in the horizontal quantity. On a motion graph, the axes decide which physical quantity that gradient represents.

```text
gradient = change in vertical value / change in horizontal value
```

Caption: On a distance–time graph the gradient is speed in metres per second. On a velocity–time graph the gradient is acceleration in metres per second squared. The units are the clue: dividing metres by seconds gives metres per second.

### r2 — `physics.equation`

The area under a velocity–time graph is the displacement. A rectangle contributes height times width, and a triangle contributes one half times base times height.

```text
displacement = area under velocity–time graph
```

Caption: A velocity of 8 m/s held for 6 s gives an area of 48 m. A velocity rising steadily from zero to 8 m/s over 4 s gives a triangle of area 16 m. The area's unit is metres because metres per second multiplied by seconds is metres.

### r3 — `physics.units`

Every reading from a motion graph carries a unit, and the unit is how you check that you have read the right feature. A bare number cannot tell you whether it is a distance, a speed or an acceleration.

```text
distance: m · time: s · speed: m/s · velocity: m/s · acceleration: m/s²
```

Caption: Metres divided by seconds gives metres per second. A change in metres per second divided by seconds gives metres per second squared. If the unit does not match the question, the gradient or area has been read from the wrong graph.

### r4 — `physics.model`

The two graphs answer different questions. A distance–time graph says where the object is; a velocity–time graph says how its velocity is changing and how far it has travelled.

```text
distance–time: height = position, gradient = speed, flat = stationary
velocity–time: height = velocity, gradient = acceleration, flat = constant velocity, area = displacement
```

Caption: A flat distance–time line means the object has stopped. A flat velocity–time line means the object is moving at a steady velocity. The same shape has opposite meanings because the vertical axes are different quantities.

## Worked examples

### w1: A walker moves 8 m away from a sensor in the first 4 s, rests for 3 s, then walks 6 m back towards the sensor in the next 3 s. Calculate the speed during each stage, the total distance, the displacement and the average speed for the whole 10 s.

1. **Move:** For the first stage, gradient = change in distance / change in time = 8 m / 4 s = 2 m/s.
   - **Why:** The distance–time gradient is speed, and the first section is a straight line, so the walker's speed is constant at 2 m/s away from the sensor.
2. **Move:** The middle stage is flat, so its gradient is 0 m / 3 s = 0 m/s, which means the walker is stationary.
   - **Why:** A flat distance–time line means the distance from the sensor is not changing, so the walker is at rest for those 3 s.
3. **Move:** The final stage has gradient = 6 m / 3 s = 2 m/s back towards the sensor, so the velocity is negative if away is positive.
   - **Why:** The distance is falling, so the change is negative; the speed is 2 m/s but the direction is opposite to the first stage.
4. **Move:** Total distance = 8 m + 6 m = 14 m; displacement = 8 m − 6 m = 2 m away; average speed = 14 m / 10 s = 1.4 m/s.
   - **Why:** Distance counts both directions, while displacement counts the straight-line change from start to finish. Average speed uses the total distance, not the displacement.

**Answer:** The speeds are 2 m/s, 0 m/s and 2 m/s; the total distance is 14 m, the displacement is 2 m away from the sensor, and the average speed is 1.4 m/s.

### w2: A cyclist accelerates uniformly from rest to 8 m/s in 4 s, then travels at 8 m/s for 6 s. Calculate the acceleration during the first stage and the total displacement shown by the velocity–time graph.

1. **Move:** For the first stage, acceleration = change in velocity / change in time = 8 m/s / 4 s = 2 m/s².
   - **Why:** The velocity–time gradient is acceleration. The velocity rises by 8 m/s in 4 s, so the acceleration is 2 metres per second squared.
2. **Move:** The first stage's area is a triangle: one half times base times height = one half times 4 s times 8 m/s = 16 m.
   - **Why:** The velocity rises steadily from zero, so the area under that section is a triangle rather than a rectangle.
3. **Move:** The second stage's area is a rectangle: 8 m/s times 6 s = 48 m. Total displacement = 16 m + 48 m = 64 m.
   - **Why:** A constant velocity for 6 s contributes height times width, and the two areas add because both stages move in the same direction.

**Answer:** The acceleration is 2 m/s² and the total displacement is 64 m.

## Misconceptions taught

### m1

- **Belief:** The height of a distance–time graph tells you how fast the object is moving.
- **Why it fails:** Height is the object's distance from the starting point, not its speed. A high flat line means the object is far away and stationary, while a line starting at zero and rising steeply means the object is close but moving quickly. The speed is the gradient, which is how steeply the line rises, not how high it has reached.
- **Correction:** Read speed from the gradient of the distance–time line. Read position from its height. A flat line at any height means zero speed.
- **Contrast:** wrong: the line is high, so the object must be moving fast · right: the line is high but flat, so the object is far away and stationary

### m2

- **Belief:** A flat velocity–time graph means the object has stopped.
- **Why it fails:** A flat velocity–time line means the velocity is not changing, so the object is moving at a constant velocity. It has stopped only if the line lies on the horizontal axis at zero. A flat line above the axis shows a steady speed, and the area beneath it continues to add displacement every second.
- **Correction:** A flat velocity–time line means zero acceleration, not zero velocity. Check the height of the line to see whether the constant velocity is zero or non-zero.
- **Contrast:** wrong: the velocity–time line is flat, so the car is parked · right: the line is flat at 8 m/s, so the car is moving steadily at 8 m/s

### m3

- **Belief:** Negative acceleration always means the object is slowing down.
- **Why it fails:** Acceleration is a vector. A negative acceleration means the acceleration points in the negative direction. An object already moving in the negative direction speeds up when its acceleration is negative, while an object moving in the positive direction slows down. The sign alone does not tell you whether the speed is rising or falling; you need the direction of motion as well.
- **Correction:** Compare the signs of velocity and acceleration. If they point the same way, the object speeds up; if they point in opposite directions, it slows down. Negative acceleration is not a synonym for deceleration.
- **Contrast:** wrong: acceleration is negative, so the object must be slowing · right: the object is moving left and accelerating left, so its speed is increasing

## Guided practice

### g1

- **Prompt:** A distance–time graph shows a cyclist moving 6 m in the first 2 s, stopping for 3 s, then moving 9 m in the next 3 s. Calculate the speed in each stage and the average speed over the whole 8 s.
- **Hint:** Find the gradient of each straight section separately. For the average, add the distances first and divide by the total time, including the stop.
- **Answer:** The speeds are 3 m/s, 0 m/s and 3 m/s. The total distance is 15 m over 8 s, so the average speed is 1.875 m/s, or about 1.9 m/s.
- **Feedback:** correct: You read each gradient separately and used total distance over total time for the average. The stop still counts in the time, so it lowers the average. · incorrect: If you averaged the two moving speeds and ignored the stop, you would overstate the average. The average uses the whole 8 s, including the 3 s at zero speed.

### g2

- **Prompt:** A car travelling at 20 m/s brakes uniformly to rest in 5 s. Calculate its acceleration and the distance it travels while braking.
- **Hint:** The gradient of a velocity–time graph is acceleration. The distance is the area of the triangle under the line.
- **Answer:** Acceleration = (0 − 20) m/s / 5 s = −4 m/s². Distance = one half × 5 s × 20 m/s = 50 m.
- **Feedback:** correct: The negative sign shows the acceleration opposes the motion, and the triangular area gives 50 m. The car slows down, so the acceleration and velocity have opposite signs. · incorrect: A common slip is to use the area of a rectangle, 20 × 5 = 100 m. The velocity falls steadily to zero, so the area is a triangle and the distance is half of that.

### g3

- **Prompt:** A velocity–time graph rises from 0 to 6 m/s in 2 s, stays at 6 m/s for 3 s, then falls to 0 m/s in 3 s. Calculate the acceleration in each stage and the total displacement.
- **Hint:** Use the gradient for each acceleration and split the area into a triangle, a rectangle and a triangle.
- **Answer:** Accelerations: 3 m/s², 0 m/s² and −2 m/s². Displacements: 6 m + 18 m + 9 m = 33 m.
- **Feedback:** correct: You kept the three stages separate and added their signed areas. The flat stage has zero acceleration but still adds displacement because the velocity is not zero. · incorrect: If you treated the flat stage as zero displacement, you would miss 18 m. A constant velocity still covers distance; it simply does not change speed.

## Assessment

### a1 — `constructed-response`

- **Prompt:** A velocity–time graph shows a train moving at 12 m/s for 4 s, then decelerating uniformly to rest in 6 s. Describe what the gradient and the area represent in each stage, and calculate the total displacement. Explain why the deceleration does not make the displacement negative.
- **Model answer:** In the first stage the gradient is zero, so the acceleration is zero, and the area is a rectangle of 12 m/s × 4 s = 48 m. In the second stage the gradient is negative, so the train decelerates, and the area is a triangle of one half × 6 s × 12 m/s = 36 m. The total displacement is 84 m. The deceleration is negative because the velocity is falling, but the velocity itself stays positive, so the train keeps moving forward and both areas add rather than cancel.
- **Marking criteria:** Reads the first stage as zero acceleration and a rectangular area of 48 m. · Reads the second stage as negative acceleration and a triangular area of 36 m. · Adds the areas to 84 m and explains that positive velocity keeps the displacement positive even while the train slows.

### a2 — `short-answer`

- **Prompt:** A train accelerates uniformly from rest to 12 m/s in 6.0 s. Calculate the distance it travels during this acceleration, stating the unit.
- **Model answer:** 36 m
- **Marking criteria:** Uses the triangular area under the velocity–time graph, or the equivalent uniform-acceleration relationship. · Substitutes 12 m/s and 6.0 s and gives 36 m with the unit.
- **Accepted answers:** 36 m · 36m

### a3 — `constructed-response`

- **Prompt:** A runner completes one lap of a 400 m track and returns to the starting point in 80 s. Explain why the average speed is 5 m/s but the average velocity is zero.
- **Model answer:** The distance travelled is 400 m, so the average speed is 400 m divided by 80 s, which is 5 m/s. The displacement is zero because the runner returns to the starting point, so the average velocity is zero divided by 80 s, which is zero.
- **Marking criteria:** Distinguishes distance travelled from displacement. · Calculates average speed as 5 m/s and explains that zero displacement makes average velocity zero.

### a4 — `structured`

- **Prompt:** A cyclist's velocity–time graph is the straight line y = 2x + 4, where y is velocity in m/s and x is time in seconds. Give the line on the grid, then read the velocity at 3 s from the line you have drawn.
- **Model answer:** The line y = 2x + 4 passes through (0, 4) and (6, 16), so those two points define it. At x = 3 the line gives y = 2 × 3 + 4 = 10, so the velocity is 10 m/s. The read-off is marked against the learner's own line, so a consistent follow-through keeps its mark even when the drawn line is slightly off.
- **Marking criteria:** Plots a line with the correct gradient 2, within the allowed tolerance. · Plots a line with the correct intercept 4, within the allowed tolerance. · Reads a velocity at 3 s that is consistent with the learner's own line, within the stated tolerance.
- **Structured parts:** [{"id":"a","prompt":"Give two points on the line y = 2x + 4.","marks":2,"response":"graph","graph":{"xMin":0,"xMax":6,"yMin":0,"yMax":18,"m":2,"c":4,"tolerance":{"m":0.4,"c":1.5}},"explanation":"Every point on the line satisfies y = 2x + 4. At x = 0 the velocity is 4 m/s, and at x = 6 it is 16 m/s. Two points fix a straight line, so the marker compares the line they define with the required gradient and intercept rather than demanding one particular pair."},{"id":"b","prompt":"Use your line to read the velocity at 3 s.","marks":1,"response":"readoff","readOff":{"from":"a","at":3,"tolerance":1.2},"explanation":"At x = 3 the required line gives 10 m/s. The read-off follows the learner's own line: a learner who draws a line slightly high or low still earns the mark when the reading is consistent with that line. This separates reading a graph from remembering a number."}]

### a5 — `short-answer`

- **Prompt:** A velocity–time graph shows +6 m/s for 2 s, then −4 m/s for 3 s. Calculate the displacement over the whole 5 s and the total distance travelled. State the unit for each.
- **Model answer:** Displacement = 0 m; distance = 24 m
- **Marking criteria:** Calculates the positive area as 6 × 2 = 12 m and the negative area as −4 × 3 = −12 m. · Adds the signed areas to get displacement 0 m. · Adds the sizes of the two areas to get distance 24 m with the unit.
- **Accepted answers:** displacement 0 m, distance 24 m · 0 m and 24 m · 0 m, 24 m

### a6 — `constructed-response`

- **Prompt:** A distance–time graph is flat at 40 m for 5 s. A velocity–time graph is flat at 6 m/s for 5 s. Explain what each flat line means and whether the object is moving in each case.
- **Model answer:** The flat distance–time line at 40 m means the object's position is not changing, so it is stationary 40 m from the origin. The flat velocity–time line at 6 m/s means the velocity is constant at 6 m/s, so the object is moving steadily and its displacement increases by 30 m over the 5 s. A flat line means the vertical quantity is not changing, not that the object is absent.
- **Marking criteria:** States that the flat distance–time line means the object is stationary at 40 m. · States that the flat velocity–time line means constant velocity, not rest. · Explains that the velocity–time object continues to move and gains displacement.

## Transfer

### t1

- **Prompt:** A ball is thrown vertically upwards and caught at the same height. Its velocity–time graph is a straight line with a negative gradient throughout. Explain what the gradient represents, why the line crosses the time axis, and why the displacement over the whole flight is zero.
- **Why it transfers:** The lesson used horizontal journeys and a braking cyclist. Here the same velocity–time reading is applied to vertical motion, where the sign of the velocity changes while the acceleration stays constant, so the learner must follow the direction as well as the size.
- **Answer:** The gradient is the acceleration due to gravity, about −9.8 m/s² if upwards is positive, because gravity acts downwards throughout. The line crosses the time axis at the highest point, where the velocity is momentarily zero before the ball falls back. The area above the axis is positive displacement on the way up and the equal area below is negative displacement on the way down, so the signed areas cancel and the total displacement is zero. With air resistance, the upward and downward areas would not be exactly equal, and the ball would return with less speed than it was thrown.
- **Marking:** Names the gradient as the acceleration due to gravity and keeps its direction fixed. · Explains the axis crossing as the turning point where velocity is zero, not where acceleration is zero. · Uses signed areas to show that equal up and down displacements cancel to zero, and can say how air resistance changes the result.

## Retrieval

- **x1 (next-day):** State what the gradient of a distance–time graph represents, and what a flat section means. — answer: The gradient is speed. A flat section means the distance is not changing, so the object is stationary.
- **x2 (week-later):** A car accelerates uniformly from rest to 20 m/s in 10 s. Calculate its acceleration and the distance travelled. — answer: Acceleration = 20 m/s divided by 10 s = 2 m/s². Distance = one half × 10 s × 20 m/s = 100 m.
- **x3 (month-later):** Explain the difference between a flat line on a distance–time graph and a flat line on a velocity–time graph. — answer: A flat distance–time line means the object is stationary because its position is not changing. A flat velocity–time line means the velocity is constant, so the object is moving steadily with zero acceleration and its displacement continues to increase.

## Summary

- On a distance–time graph, gradient is speed and height is position; a flat line means the object is stationary.
- On a velocity–time graph, gradient is acceleration and the area under the line is displacement; a flat line means constant velocity, not rest.
- Average speed uses total distance over total time, while average velocity uses displacement over time; a return journey can have a non-zero average speed and zero average velocity.
- A signed velocity–time graph can have negative area, which subtracts from displacement rather than adding to the distance travelled.

## Accessibility alternatives

- **screen-reader:** Every graph is described as an ordered list of stages with the axis quantities, the gradient and the area stated in words, so no meaning depends on seeing the line.
- **colour-vision:** The two graph types are named in the text and labelled by their axis quantities; no distinction relies on telling two colours apart.
- **dyslexia:** Each calculation follows the same pattern: name the quantity, write the relationship, substitute with units, then state the answer with its unit.
- **motor:** All assessment answers are typed; no graph has to be dragged, drawn or resized to complete the lesson.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- gcse-physics-subject-content: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

