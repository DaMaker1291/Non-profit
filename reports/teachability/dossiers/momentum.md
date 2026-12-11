# Momentum & collisions (`momentum`)

- Subject: **physics**
- Genome stage: **3**
- Genome prereqs: `newton-laws`
- Curriculum: GCSE Physics, forces and motion: momentum, conservation of momentum and impulse
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 369
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Calculate momentum with p = mv and state its unit.**
   - Evidence of success: For a 2 kg trolley moving at 3 m/s, the learner calculates 6 kg m/s.
2. **Apply conservation of momentum to a collision in which two objects join together.**
   - Evidence of success: The learner sets 2 × 3 = (2 + 1)v and finds v = 2 m/s.
3. **Use impulse FΔt to explain why a longer collision time reduces the force for the same momentum change.**
   - Evidence of success: The learner calculates the force stopping a 0.5 kg ball from 8 m/s in 0.02 s as 200 N and explains the airbag principle.

## Declared prior knowledge and check

Concept ids: `newton-laws`

- **d1:** What is the relationship between resultant force, mass and acceleration?
  - Expected answer: F = ma; the acceleration is in the direction of the resultant force.
  - Targets: newton-laws
- **d2:** A resultant force acts on an object. What happens to the object's velocity, and which of Newton's laws tells you?
  - Expected answer: The velocity changes: the object accelerates in the direction of the resultant force, as described by Newton's second law, F = ma.
  - Targets: newton-laws

## Introduction

**Hook:** A loaded lorry at 5 m/s is much harder to stop than a cyclist at 5 m/s, even though their speeds are equal. Momentum captures that difference: it is mass times velocity. In a collision, the total momentum before equals the total after, provided no external force acts. An airbag does not change the momentum change; it stretches the time over which it happens, reducing the force.

**Why it matters:** Momentum is a conserved quantity, which makes it a powerful shortcut for collisions that are too complicated to analyse force by force. The conservation law applies to the system, not to each object: one object can gain momentum while another loses it. Impulse is the bridge between momentum and force, and it explains safety features that otherwise look like magic. This lesson keeps the before/after bookkeeping and the direction signs visible.

## Explanation

### Momentum is mass times velocity

Momentum is p = mv, measured in kilogram metres per second. It is a vector: an object moving left has negative momentum if right is positive. A heavy slow object can have more momentum than a light fast one. A 2 kg trolley at 3 m/s has 6 kg m/s; a 0.5 kg ball at 8 m/s has 4 kg m/s. The comparison is not about speed alone.

The direction sign matters in a collision. If two objects move towards each other, their momenta have opposite signs before impact, and the total is the difference. Adding the sizes as if both were positive is the most common error. Choose a positive direction, write every velocity with its sign, and keep that convention through the calculation.

### Total momentum is conserved in a closed system

If no external resultant force acts on a system, the total momentum before an interaction equals the total after. In a collision where two trolleys join, the combined mass moves with a single velocity: m₁u₁ + m₂u₂ = (m₁ + m₂)v. If the second trolley is stationary, its initial momentum is zero, so 2 × 3 = 3v and v = 2 m/s.

Conservation does not mean each object keeps its momentum. The first trolley slows while the second speeds up; the total stays the same. The law is about the system. External forces such as friction eventually remove momentum from the system, which is why the conservation statement is restricted to the short interaction before friction has had a significant effect.

### Impulse connects force and time

Impulse is force multiplied by the time over which it acts, and it equals the change in momentum: FΔt = Δp. For a 0.5 kg ball travelling at 8 m/s and stopped in 0.02 s, the momentum change is 4 kg m/s, so the average force is 4/0.02 = 200 N. Stopping the same ball in 0.2 s would require only 20 N.

This is why airbags, crumple zones and catching a ball with relaxed hands work. The momentum change is fixed by the collision, but a longer stopping time lowers the average force. The model assumes the force is constant over the interval and neglects other forces during the short collision. It also treats the objects as rigid enough that the interaction time is well defined, which is an idealisation.

## Representations

### r1 — `physics.equation`

Momentum is the product of mass and velocity. Its direction is the direction of the velocity.

```text
p = mv
```

Caption: A 2 kg trolley at 3 m/s has momentum 6 kg m/s. Reversing the direction makes the momentum −6 kg m/s.

### r2 — `physics.equation`

In a closed system, total momentum is conserved. For two objects that join, the combined mass moves with one final velocity.

```text
m₁u₁ + m₂u₂ = (m₁ + m₂)v
```

Caption: For a 2 kg trolley at 3 m/s hitting a stationary 1 kg trolley and joining, 6 = 3v, so v = 2 m/s.

### r3 — `physics.units`

Momentum is measured in kilogram metres per second, force in newtons and time in seconds. Impulse and momentum change share the same unit.

```text
p: kg m/s · F: N · t: s · Δp: kg m/s
```

Caption: A newton second is the same as a kilogram metre per second, because a newton is a kilogram metre per second squared and multiplying by seconds leaves kilogram metres per second.

## Worked examples

### w1: A 2 kg trolley moving at 3 m/s collides with a stationary 1 kg trolley and they move off together. Find their common velocity.

1. **Move:** Calculate the momentum before: p = 2 kg × 3 m/s + 1 kg × 0 m/s = 6 kg m/s.
   - **Why:** Momentum is mass times velocity. The stationary trolley contributes zero, so the total is just the first trolley's momentum.
2. **Move:** After the collision the combined mass is 2 kg + 1 kg = 3 kg, moving at v.
   - **Why:** The trolleys join, so they have one common velocity. The total mass is the sum, not the difference.
3. **Move:** Apply conservation: 6 kg m/s = 3 kg × v, so v = 2 m/s.
   - **Why:** Total momentum is unchanged in the collision. Dividing by the combined mass gives the common velocity.

**Answer:** The common velocity is 2 m/s in the original direction.

### w2: A 0.5 kg ball moving at 8 m/s is stopped in 0.02 s. Calculate the average force on the ball.

1. **Move:** Find the momentum change: Δp = 0.5 kg × (0 − 8 m/s) = −4 kg m/s.
   - **Why:** The final velocity is zero, so the change is final minus initial. The negative sign shows the momentum change is opposite to the ball's motion.
2. **Move:** Use FΔt = Δp and rearrange to F = Δp/Δt.
   - **Why:** Impulse equals the change in momentum. The average force is the momentum change divided by the contact time.
3. **Move:** Substitute F = −4 kg m/s / 0.02 s = −200 N.
   - **Why:** The magnitude is 200 N, directed opposite to the ball's initial motion. The negative sign is consistent with a stopping force.

**Answer:** The average stopping force has magnitude 200 N.

## Misconceptions taught

### m1

- **Belief:** Momentum is conserved for each object in a collision.
- **Why it fails:** Individual momenta change; that is the point of a collision. The conserved quantity is the total momentum of the system. One trolley loses momentum while the other gains an equal amount, so the sum stays constant.
- **Correction:** Add the momenta of all objects before and after. Check that the totals match. Do not expect each object's momentum to stay the same.
- **Contrast:** wrong: The moving trolley keeps 6 kg m/s and the stationary one also gains 6 kg m/s. · right: The total is 6 kg m/s before and after, shared between the two trolleys.

### m2

- **Belief:** An airbag reduces the momentum change, which is why it reduces injury.
- **Why it fails:** The momentum change is fixed by the crash: the passenger must be brought to rest. The airbag increases the time over which the change happens, so the average force is smaller. Reducing the momentum change would mean not stopping the passenger.
- **Correction:** Use F = Δp/Δt. Keep Δp fixed and increase Δt to reduce F. The airbag changes the force, not the required change in momentum.
- **Contrast:** wrong: The airbag absorbs some of the momentum. · right: The airbag lengthens the stopping time, lowering the force for the same momentum change.

## Guided practice

### p1

- **Prompt:** Calculate the momentum of a 4 kg object moving at 2.5 m/s.
- **Hint:** Multiply the mass in kilograms by the velocity in metres per second.
- **Answer:** p = 4 kg × 2.5 m/s = 10 kg m/s.
- **Feedback:** correct: You multiplied mass by velocity and kept the unit. · incorrect: Momentum is 4 × 2.5 = 10 kg m/s. Dividing would give a speed, not momentum.

### p2

- **Prompt:** A 3 kg trolley at 4 m/s collides with a stationary 1 kg trolley and they join. Find the common velocity.
- **Hint:** The total momentum before equals the combined mass times the common velocity.
- **Answer:** 12 = (3 + 1)v, so v = 3 m/s.
- **Feedback:** correct: You conserved the total momentum and used the combined mass. · incorrect: The total momentum is 12 kg m/s and the combined mass is 4 kg, so v = 3 m/s, not 4 m/s.

### p3

- **Prompt:** Why does a longer collision time reduce the force on an object for the same momentum change?
- **Hint:** Look at F = Δp/Δt with Δp fixed.
- **Answer:** The same change in momentum divided by a longer time gives a smaller average force.
- **Feedback:** correct: You used the impulse relationship and held the momentum change fixed. · incorrect: The momentum change is fixed by the before and after velocities. Increasing the time in F = Δp/Δt decreases the force.

## Assessment

### a1 — `short-answer`

- **Prompt:** A 3 kg trolley at 4 m/s hits a stationary 2 kg trolley and they move off together. What is their common velocity? Give the unit.
- **Model answer:** 2.4 m/s
- **Marking criteria:** Calculates the total momentum as 3 × 4 = 12 kg m/s. · Divides by the combined mass 5 kg to get 2.4 m/s with the unit.
- **Accepted answers:** 2.4 m/s · 2.4m/s · 2.4 m s^-1

### a2 — `short-answer`

- **Prompt:** A 0.4 kg ball at 6 m/s is stopped in 0.05 s. What is the magnitude of the average force? Give the unit.
- **Model answer:** 48 N
- **Marking criteria:** Finds the momentum change as 0.4 × 6 = 2.4 kg m/s. · Divides by 0.05 s to get 48 N with the unit.
- **Accepted answers:** 48 N · 48N

### a4 — `short-answer`

- **Prompt:** A 0.10 kg trolley moving at 2.0 m/s collides with a stationary 0.30 kg trolley. After the collision the 0.10 kg trolley moves at −0.40 m/s. Calculate the velocity of the 0.30 kg trolley after the collision, giving its direction.
- **Model answer:** +0.80 m/s, in the original direction of the 0.10 kg trolley
- **Marking criteria:** Writes the total momentum before as 0.10 × 2.0 = 0.20 kg m/s. · Writes 0.20 = 0.10 × (−0.40) + 0.30v and solves for v = +0.80 m/s. · States that the 0.30 kg trolley moves in the original direction of the 0.10 kg trolley.
- **Accepted answers:** +0.80 m/s · +0.8 m/s · 0.80 m/s in the original direction · 0.8 m/s in the original direction · 0.80 m/s to the right

### a3 — `constructed-response`

- **Prompt:** Explain conservation of momentum in a collision and use the impulse relationship to explain why a crumple zone reduces the force on passengers.
- **Model answer:** In a closed system with no external resultant force, the total momentum before a collision equals the total after. The passengers must change momentum from their initial value to rest, so Δp is fixed. The crumple zone extends the collision time, and since F = Δp/Δt, a longer time produces a smaller average force and reduces injury.
- **Marking criteria:** States that total momentum is conserved in a closed system. · Identifies the passengers' momentum change as fixed by the crash. · Uses F = Δp/Δt to explain the smaller force from a longer time.

## Transfer

### t1

- **Prompt:** A 0.02 kg bullet is fired at 400 m/s from a 4 kg rifle. Find the rifle's recoil velocity and explain why the rifle's speed is much smaller than the bullet's. State any assumption.
- **Why it transfers:** The lesson conserves momentum in a join-together collision. The rifle is an explosion with objects moving apart, so the learner must use opposite signs and interpret the mass difference.
- **Answer:** Initial total momentum is zero. After firing, 0.02 × 400 + 4 × v = 0, so 8 + 4v = 0 and v = −2 m/s. The rifle recoils at 2 m/s opposite the bullet. The rifle's larger mass means it needs a smaller speed for the same magnitude of momentum. The calculation assumes no external force during firing and neglects the mass of the expelled gases.
- **Marking:** Sets the total momentum before firing to zero. · Solves 8 + 4v = 0 for v = −2 m/s. · Explains the smaller recoil speed by the larger mass and states an assumption.

## Retrieval

- **x1 (next-day):** What is the equation for momentum, and what is its unit? — answer: p = mv, measured in kg m/s.
- **x2 (week-later):** What is conserved in a collision in a closed system? — answer: Total momentum, provided no external resultant force acts.
- **x3 (month-later):** How does increasing collision time affect the force? — answer: For the same momentum change, a longer time gives a smaller average force because F = Δp/Δt.

## Summary

- Momentum is p = mv, a vector measured in kg m/s.
- Total momentum is conserved in a closed system; individual momenta can change.
- For objects that join, m₁u₁ + m₂u₂ = (m₁ + m₂)v.
- Impulse FΔt equals the change in momentum, so a longer collision time reduces the force.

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

