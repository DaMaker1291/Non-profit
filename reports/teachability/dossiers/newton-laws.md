# Newton's laws (`newton-laws`)

- Subject: **physics**
- Genome stage: **2**
- Genome prereqs: `forces-basics`, `motion-graphs`
- Curriculum: GCSE Physics, forces and motion: Newton's three laws, resultant force, mass and weight
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 416
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Use Newton's second law, F = ma, to relate resultant force, mass and acceleration.**
   - Evidence of success: For a 1,200 kg car with a resultant force of 3,600 N, the learner calculates an acceleration of 3 m/s² and states the unit.
2. **Distinguish mass from weight and calculate weight with W = mg.**
   - Evidence of success: The learner finds the weight of a 5 kg mass on Earth as 49 N and explains that the mass stays 5 kg on the Moon while the weight changes.
3. **Identify Newton's third-law pairs and explain why they do not cancel.**
   - Evidence of success: The learner names the force of a swimmer on the water and the water on the swimmer as an equal and opposite pair acting on different bodies.

## Declared prior knowledge and check

Concept ids: `forces-basics`, `motion-graphs`

- **d1:** What is a resultant force?
  - Expected answer: The single force that has the same effect as all the forces acting on an object combined.
  - Targets: forces-basics
- **d2:** What does the gradient of a velocity–time graph represent?
  - Expected answer: Acceleration, measured in metres per second squared.
  - Targets: motion-graphs

## Introduction

**Hook:** A shopping trolley accelerates when pushed, but a loaded trolley accelerates less for the same push. A swimmer pushes water backwards and moves forwards. A book resting on a table pushes down on the table while the table pushes up on the book. These three observations are the three laws: force changes motion, mass resists the change, and forces come in pairs acting on different objects.

**Why it matters:** Newton's laws are often reduced to three sentences, but the sentences are easy to misapply. The second law is about the resultant force, not any single force. Weight is a force, while mass is a property of the object. Third-law pairs act on different bodies, so they never cancel on the same body. This lesson keeps those distinctions explicit and checks each calculation against the physical situation.

## Explanation

### The first law: no resultant force means no change in velocity

An object remains at rest or moves at a constant velocity unless a resultant force acts on it. Constant velocity includes moving in a straight line at a steady speed, so a car cruising on a straight motorway has no resultant force even though the engine is working. The engine's forward force balances friction and air resistance; the forces are present, but their sum is zero.

The first law is not a statement that motion requires a force. It is a statement that a change in motion requires a resultant force. A spacecraft far from any star can drift at constant velocity with no engine on. The law also explains why passengers lurch forward when a bus brakes: their bodies continue at the original velocity while the bus slows.

### The second law: F = ma connects force, mass and acceleration

The resultant force on an object equals its mass times its acceleration. The force and acceleration point in the same direction. A larger mass needs a larger force for the same acceleration, which is why a loaded trolley is harder to get moving. If the resultant force is zero, the acceleration is zero, and the first law follows as a special case.

The equation uses the resultant force, not the applied force alone. If a 1,200 kg car has a driving force of 4,000 N and 400 N of resistance, the resultant is 3,600 N, so the acceleration is 3 m/s². Using 4,000 N would overstate the acceleration. The model assumes the mass is constant and the resultant force is steady; a real car's mass changes as fuel burns and its resistance changes with speed.

### The third law: equal and opposite forces on different bodies

When A exerts a force on B, B exerts an equal and opposite force on A. The two forces are the same kind, act along the same line and act on different objects. A swimmer pushes water backwards; the water pushes the swimmer forwards. The pair does not cancel because each force acts on a different body, and only forces on the same body can be added to find a resultant.

Mass and weight are often confused because both are measured in everyday language with the same scales. Mass is the amount of matter, measured in kilograms, and does not change with location. Weight is the gravitational force on that mass, measured in newtons, and depends on the gravitational field strength g. On Earth g is about 9.8 N/kg, so a 5 kg mass weighs 49 N; on the Moon g is about 1.6 N/kg, so the same mass weighs 8 N.

## Representations

### r1 — `physics.equation`

Newton's second law relates the resultant force to mass and acceleration. The force must be the vector sum of all forces on the object.

```text
F = ma
```

Caption: A resultant force of 3,600 N on a 1,200 kg car gives a = 3,600/1,200 = 3 m/s². The acceleration is in the same direction as the resultant force.

### r2 — `physics.equation`

Weight is the gravitational force on a mass. The field strength g is the force per kilogram at that location.

```text
W = mg
```

Caption: A 5 kg mass on Earth, where g = 9.8 N/kg, has weight 49 N. The mass remains 5 kg on the Moon, but the weight becomes about 8 N because g is smaller.

### r3 — `physics.units`

Force is measured in newtons, mass in kilograms and acceleration in metres per second squared. The units of F = ma must agree on both sides.

```text
F: N · m: kg · a: m/s² · g: N/kg
```

Caption: One newton is one kilogram metre per second squared. Weight in newtons divided by mass in kilograms gives the field strength in newtons per kilogram, which is numerically the same as metres per second squared.

## Worked examples

### w1: A car of mass 1,200 kg experiences a driving force of 4,000 N and a total resistance of 400 N. Calculate its acceleration.

1. **Move:** Find the resultant force: F = 4,000 N − 400 N = 3,600 N.
   - **Why:** The driving force and resistance act in opposite directions, so the resultant is their difference. Newton's second law uses the resultant, not the driving force alone.
2. **Move:** Rearrange F = ma to a = F/m.
   - **Why:** The unknown is acceleration, so the equation is rearranged before substituting. This keeps the units visible and avoids plugging numbers into the wrong arrangement.
3. **Move:** Substitute a = 3,600 N / 1,200 kg = 3 m/s².
   - **Why:** Newtons divided by kilograms give metres per second squared. The acceleration is in the direction of the resultant forward force.

**Answer:** The acceleration is 3 m/s².

### w2: Calculate the weight of a 5 kg mass on Earth, where g = 9.8 N/kg, and state its mass on the Moon.

1. **Move:** Use W = mg.
   - **Why:** Weight is the gravitational force, so the mass is multiplied by the field strength at the location.
2. **Move:** Substitute W = 5 kg × 9.8 N/kg = 49 N.
   - **Why:** The kilograms cancel, leaving newtons. The weight is a force, so the unit must be newtons, not kilograms.
3. **Move:** The mass on the Moon is still 5 kg, because mass does not depend on g.
   - **Why:** Only the weight changes when the field strength changes. The amount of matter in the object is the same everywhere.

**Answer:** The weight on Earth is 49 N, and the mass on the Moon is still 5 kg.

## Misconceptions taught

### m1

- **Belief:** An object moving at constant velocity must have a forward force acting on it.
- **Why it fails:** Constant velocity means the acceleration is zero, so the resultant force is zero. The forward force may be non-zero, but it is balanced by resistance. Motion does not require a resultant force; only a change in motion does.
- **Correction:** Add all the forces as vectors. If they balance, the velocity stays constant. A cruising car has a forward force equal to its resistance, not a net forward force.
- **Contrast:** wrong: The car is moving, so the engine force must be larger than friction. · right: The car is moving at constant velocity, so the engine force equals friction.

### m2

- **Belief:** Newton's third-law forces cancel because they are equal and opposite.
- **Why it fails:** The two forces act on different bodies. Cancelling requires forces on the same body. The water's force on the swimmer is not cancelled by the swimmer's force on the water, because one acts on the swimmer and the other on the water.
- **Correction:** Name the body each force acts on. Only forces on the same body can be combined into a resultant. Third-law pairs always act on two different bodies.
- **Contrast:** wrong: The swimmer does not move because the two forces cancel. · right: The water's forward force on the swimmer is unbalanced on the swimmer, so the swimmer accelerates.

## Guided practice

### p1

- **Prompt:** A 2 kg trolley has a resultant force of 6 N. What is its acceleration?
- **Hint:** Rearrange F = ma to make acceleration the subject, then divide the force by the mass.
- **Answer:** a = 6 N / 2 kg = 3 m/s².
- **Feedback:** correct: You divided the resultant force by the mass and kept the unit. · incorrect: The acceleration is 6/2 = 3 m/s², not 12 m/s². Dividing by mass is the correct rearrangement of F = ma.

### p2

- **Prompt:** What is the weight of a 10 kg mass where g = 9.8 N/kg?
- **Hint:** Weight is mass times gravitational field strength, so multiply 10 kg by 9.8 N/kg.
- **Answer:** W = 10 kg × 9.8 N/kg = 98 N.
- **Feedback:** correct: You multiplied mass by field strength and gave the force in newtons. · incorrect: Weight is a force, so the answer is 98 N. The mass is 10 kg, but the weight depends on g.

### p3

- **Prompt:** A book rests on a table. Name the third-law pair to the book's weight and say which body each force acts on.
- **Hint:** The pair is not the normal reaction on the book; think about what the book pulls on.
- **Answer:** The book pulls the Earth upwards with a force equal to its weight; the Earth pulls the book downwards. The pair acts on the Earth and the book, respectively.
- **Feedback:** correct: You identified the gravitational pair and kept the bodies separate. · incorrect: The book's weight and the table's normal reaction are not a third-law pair; they act on the same body. The pair to the book's weight is the book's upward pull on the Earth.

## Assessment

### a1 — `short-answer`

- **Prompt:** A 800 kg car experiences a driving force of 3,000 N and a total resistance of 400 N. Calculate its acceleration, stating the unit.
- **Model answer:** 3.25 m/s²
- **Marking criteria:** Finds the resultant force as 3,000 N − 400 N = 2,600 N. · Rearranges F = ma to a = F/m and divides 2,600 by 800. · Gives 3.25 m/s² with the unit.
- **Accepted answers:** 3.25 m/s² · 3.25 m/s2 · 3.25 m s^-2 · 3.25m/s²

### a2 — `short-answer`

- **Prompt:** Calculate the weight of an 8 kg mass on Earth, where g = 9.8 N/kg. Give the unit.
- **Model answer:** 78.4 N
- **Marking criteria:** Uses W = mg. · Multiplies 8 by 9.8 and gives 78.4 N with the unit.
- **Accepted answers:** 78.4 N · 78.4N

### a4 — `constructed-response`

- **Prompt:** A swimmer pushes the water backwards. Name the Newton's third-law pair to that push, state which body each force acts on, and explain why the pair does not cancel on the swimmer.
- **Model answer:** The swimmer pushes the water backwards; the water pushes the swimmer forwards with an equal and opposite force. The swimmer's push acts on the water and the water's push acts on the swimmer. The pair does not cancel because the two forces act on different bodies; only forces on the swimmer can be combined into a resultant on the swimmer.
- **Marking criteria:** Names the water's forward push on the swimmer as the pair to the swimmer's backward push on the water. · States the body each force acts on. · Explains that third-law forces act on different bodies and so do not cancel.

### a3 — `constructed-response`

- **Prompt:** Explain the difference between mass and weight, and explain why the forces in a Newton's third-law pair do not cancel.
- **Model answer:** Mass is the amount of matter in an object, measured in kilograms, and it does not change with location. Weight is the gravitational force on that mass, measured in newtons, and it depends on the gravitational field strength. A third-law pair consists of equal and opposite forces acting on two different bodies, so they cannot be added to find a resultant on one body and do not cancel.
- **Marking criteria:** Defines mass in kilograms as a property that does not change with location. · Defines weight as a force in newtons that depends on g. · Explains that third-law forces act on different bodies and so do not cancel.

## Transfer

### t1

- **Prompt:** A rocket burns fuel and pushes gas downwards. Explain, using all three laws, why the rocket accelerates upwards even though the gas and the rocket exert equal and opposite forces on each other. Include what happens to the acceleration as the rocket's mass falls.
- **Why it transfers:** The lesson applies the laws to a car and a book. The rocket combines a third-law pair with a changing mass, so the learner must separate the forces on the rocket from the pair and reason about F = ma with m decreasing.
- **Answer:** The rocket pushes gas downwards; the gas pushes the rocket upwards with an equal and opposite force. That upward force is the external force on the rocket, so it is not cancelled by the downward force on the gas, which acts on the gas. The resultant upward force accelerates the rocket in accordance with F = ma. As fuel is burned, the rocket's mass decreases, so for the same thrust the acceleration increases. Once the rocket is in space with no atmosphere, there is no drag to balance the thrust. The thrust therefore gives a resultant force, and the second law says the rocket keeps accelerating while that resultant acts; the first law would apply only if thrust and drag balanced, in which case the velocity would stay constant.
- **Marking:** Identifies the third-law pair and says the forces act on different bodies. · Uses the resultant force on the rocket and F = ma to explain the acceleration. · Explains that decreasing mass increases acceleration for the same thrust.

## Retrieval

- **x1 (next-day):** State Newton's second law in words and as an equation. — answer: The resultant force on an object equals its mass times its acceleration: F = ma.
- **x2 (week-later):** What is the difference between mass and weight? — answer: Mass is the amount of matter in kilograms and does not change with location; weight is the gravitational force in newtons and depends on g.
- **x3 (month-later):** Why do Newton's third-law forces not cancel? — answer: They act on different bodies, so they cannot be combined into a resultant on a single object.

## Summary

- No resultant force means no change in velocity, not necessarily no motion.
- F = ma uses the resultant force and gives acceleration in the same direction.
- Weight is W = mg, a force in newtons; mass in kilograms does not change with location.
- Third-law pairs are equal and opposite but act on different bodies, so they never cancel each other.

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

