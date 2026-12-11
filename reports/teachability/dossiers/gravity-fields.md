# Gravity & orbits (`gravity-fields`)

- Subject: **physics**
- Genome stage: **2**
- Genome prereqs: `newton-laws`, `proportion`
- Curriculum: GCSE Physics, forces: gravitational fields, weight and the inverse-square law
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 387
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Calculate the gravitational force between two masses using Newton's law of gravitation.**
   - Evidence of success: The learner uses F = Gm₁m₂/r² and reports the force with its unit.
2. **Explain the inverse-square relationship between distance and gravitational field strength.**
   - Evidence of success: The learner states that doubling the distance quarters the field strength and applies it to a weight calculation.
3. **Explain why an orbiting satellite is falling around Earth rather than escaping it.**
   - Evidence of success: The learner describes gravity as the centripetal force that continuously changes the satellite's direction.

## Declared prior knowledge and check

Concept ids: `newton-laws`, `proportion`

- **d1:** State Newton's second law and explain what a resultant force does to a moving object.
  - Expected answer: F = ma: a resultant force changes the object's velocity, giving an acceleration in the direction of the force. A perpendicular resultant force changes direction without changing speed.
  - Targets: newton-laws
- **d2:** What happens to y when x is doubled in an inverse-square relationship?
  - Expected answer: y becomes one quarter of its original value.
  - Targets: proportion

## Introduction

**Hook:** The Moon does not fall into the Earth, and the International Space Station does not float beyond gravity. Both are falling continuously, but their sideways motion carries them around the Earth instead of into it. Gravity is the centripetal force that keeps them in orbit, and its strength falls with the square of the distance.

**Why it matters:** Gravity is the first force a learner meets that acts at a distance with no visible contact. The inverse-square law explains why weight changes with altitude and why planets farther from the Sun move more slowly. The orbit explanation corrects the common belief that astronauts are weightless because there is no gravity. This lesson connects the force law to the field strength and then to circular motion.

## Explanation

### Every mass attracts every other mass

Newton's law of gravitation states that the force between two point masses is proportional to the product of the masses and inversely proportional to the square of the distance between their centres. The constant G is the gravitational constant. The force is always attractive and acts along the line joining the centres.

For a uniform sphere, the field outside it behaves as if all the mass were concentrated at its centre. That is why the Earth can be treated as a point mass for satellite calculations. The model assumes point masses or uniform spheres and ignores the effects of rotation, which makes the effective weight slightly less at the equator than at the poles.

### Field strength is force per unit mass

The gravitational field strength g is the force per kilogram at a point. Near Earth's surface it is about 9.8 N/kg, so a 1 kg mass weighs 9.8 N. Far from Earth, g is smaller. The field strength of a spherical mass is g = GM/r², which is the force law divided by the test mass.

The inverse-square law means that doubling the distance from the centre quarters the field strength. At twice Earth's radius, g would be about 2.45 N/kg, so a 100 kg astronaut would weigh about 245 N instead of 980 N. The astronaut's mass is still 100 kg; only the weight changes. The model assumes the mass distribution is spherically symmetric and the distance is measured from the centre.

### Orbits are continuous free fall

A satellite in a circular orbit moves sideways fast enough that the Earth's surface curves away beneath it at the same rate it falls. Gravity provides the centripetal force, changing the direction of the velocity without changing its magnitude. The satellite is in free fall, which is why objects inside it appear weightless relative to the spacecraft.

A geostationary satellite has a period of 24 hours and orbits above the equator in the same direction as Earth's rotation, so it stays above one point. A lower orbit has a shorter period because the gravitational field is stronger there, giving a larger centripetal acceleration and therefore a higher orbital speed; the satellite covers a smaller circumference at that higher speed, so the period falls. The model assumes a circular orbit and a spherical Earth; real orbits are slightly elliptical and are perturbed by the Moon, the Sun and Earth's uneven mass distribution.

## Representations

### r1 — `physics.equation`

Newton's law of gravitation gives the attractive force between two masses separated by a distance measured between their centres.

```text
F = Gm₁m₂/r²
```

Caption: The force is proportional to both masses and inversely proportional to the square of the separation. Doubling r quarters the force.

### r2 — `physics.equation`

Gravitational field strength is the force per unit mass. For a spherical mass, it is GM divided by the square of the distance from the centre.

```text
g = F/m = GM/r²
```

Caption: At Earth's surface, g is about 9.8 N/kg. At twice the radius, the field strength is one quarter as large.

### r3 — `physics.units`

Force is measured in newtons, mass in kilograms, distance in metres and field strength in newtons per kilogram.

```text
F: N · m: kg · r: m · g: N/kg · G: N m²/kg²
```

Caption: The units of G are chosen so that Gm₁m₂/r² gives newtons. Field strength in N/kg is numerically the same as acceleration in m/s².

## Worked examples

### w1: Calculate the weight of a 100 kg astronaut at Earth's surface. Take g = 9.8 N/kg.

1. **Move:** Use W = mg.
   - **Why:** Weight is the gravitational force on the mass. The field strength g tells you the force per kilogram.
2. **Move:** Substitute W = 100 kg × 9.8 N/kg.
   - **Why:** The kilograms cancel, leaving newtons. The mass is 100 kg, but the weight depends on the field strength.
3. **Move:** W = 980 N.
   - **Why:** This is the gravitational force at the surface. At a higher altitude, g would be smaller and the weight would be less.

**Answer:** The astronaut weighs 980 N at Earth's surface.

### w2: At twice Earth's radius from the centre, what is the gravitational field strength? Take the surface value as 9.8 N/kg.

1. **Move:** The field strength follows an inverse-square law, so g ∝ 1/r².
   - **Why:** Doubling the distance from the centre increases r² by a factor of four, so g falls by a factor of four.
2. **Move:** Calculate g = 9.8 N/kg / 4.
   - **Why:** The surface value is at one Earth radius; at twice that distance, the field is one quarter as strong.
3. **Move:** g = 2.45 N/kg.
   - **Why:** A 100 kg astronaut would weigh 245 N there. The mass is unchanged; only the gravitational force is smaller.

**Answer:** The field strength is 2.45 N/kg.

## Misconceptions taught

### m1

- **Belief:** Astronauts on the International Space Station are weightless because there is no gravity there.
- **Why it fails:** The station is only a few hundred kilometres above the surface, where Earth's gravity is still almost as strong as at the ground. The astronauts and the station are both falling around Earth at the same rate, so they appear to float relative to the station. This is free fall, not the absence of gravity.
- **Correction:** Distinguish apparent weightlessness from zero gravity. Gravity provides the centripetal force for the orbit, and everything inside the station is in the same free fall.
- **Contrast:** wrong: There is no gravity in orbit, so astronauts float. · right: Gravity is still strong; astronauts float because they and the station are falling together.

### m2

- **Belief:** Doubling the distance between two masses halves the gravitational force.
- **Why it fails:** The force follows an inverse-square law, so doubling the distance reduces the force to one quarter, not one half. The square applies to the distance, not to the force.
- **Correction:** Square the distance factor before taking the reciprocal. A factor of 2 in distance gives a factor of 4 in the denominator.
- **Contrast:** wrong: Double the distance, halve the force. · right: Double the distance, quarter the force.

## Guided practice

### p1

- **Prompt:** What is the weight of a 60 kg person where g = 9.8 N/kg?
- **Hint:** Multiply the mass by the gravitational field strength.
- **Answer:** W = 60 × 9.8 = 588 N.
- **Feedback:** correct: You multiplied mass by field strength and kept the force unit. · incorrect: Weight is 60 × 9.8 = 588 N. The mass is 60 kg, but weight is a force.

### p2

- **Prompt:** If the distance between two masses is tripled, what happens to the gravitational force?
- **Hint:** The force is inversely proportional to the square of the distance.
- **Answer:** It becomes one ninth of its original value.
- **Feedback:** correct: You squared the distance factor and took the reciprocal. · incorrect: Tripling the distance makes the denominator nine times larger, so the force is one ninth, not one third.

### p3

- **Prompt:** Why does a satellite not fall straight down?
- **Hint:** It has a sideways velocity as well as a downward acceleration.
- **Answer:** Its sideways velocity carries it around Earth as it falls, so it continuously misses the surface.
- **Feedback:** correct: You described the orbit as continuous free fall with a tangential velocity. · incorrect: Gravity does pull the satellite down, but its sideways motion makes it curve around Earth instead of hitting it.

## Assessment

### a1 — `short-answer`

- **Prompt:** Calculate the gravitational force between Earth (6.0 × 10²⁴ kg) and the Moon (7.4 × 10²² kg) when their centres are 3.8 × 10⁸ m apart. Take G = 6.67 × 10⁻¹¹ N m²/kg². Give your answer to two significant figures.
- **Model answer:** 2.1 × 10²⁰ N
- **Marking criteria:** Uses F = Gm₁m₂/r² and squares the separation. · Computes about 2.05 × 10²⁰ N, reported as 2.1 × 10²⁰ N.
- **Accepted answers:** 2.1 × 10²⁰ N · 2.1 x 10^20 N · 2.05 × 10²⁰ N · 2.05 x 10^20 N

### a2 — `short-answer`

- **Prompt:** At three Earth radii from the centre, what is the gravitational field strength? Take the surface value as 9.8 N/kg.
- **Model answer:** 1.1 N/kg
- **Marking criteria:** Uses the inverse-square law: tripling r makes r² nine times larger. · Divides 9.8 by 9 to get about 1.09 N/kg, reported as 1.1 N/kg.
- **Accepted answers:** 1.1 N/kg · 1.09 N/kg · 1.1 N kg^-1 · 1.1

### a3 — `constructed-response`

- **Prompt:** Explain why the gravitational field strength decreases with distance, why an astronaut in orbit appears weightless, and why a geostationary satellite stays above the same point.
- **Model answer:** The field strength is the force per unit mass, and the force is inversely proportional to the square of the distance from the centre, so g decreases as distance increases. An astronaut in orbit is in free fall with the spacecraft, so both accelerate together and the astronaut appears to float; gravity is still acting. A geostationary satellite has a 24-hour period, orbits above the equator and moves in the same direction as Earth's rotation, so it stays above the same point.
- **Marking criteria:** Connects the inverse-square force law to the decrease in g. · Explains apparent weightlessness as free fall, not zero gravity. · States the 24-hour period and equatorial, same-direction orbit for geostationary.

## Transfer

### t1

- **Prompt:** A 500 kg satellite orbits Earth at a distance of 7.0 × 10⁶ m from the centre. Using g = GM/r² with GM = 3.98 × 10¹⁴ m³/s², find the field strength and the gravitational force on the satellite. Explain why the force does not change the satellite's speed in a circular orbit. State an assumption.
- **Why it transfers:** The lesson calculates surface weight and a field-strength ratio. The satellite problem uses the field strength at a non-surface distance and connects the force to circular motion, so the learner must reason beyond a simple weight calculation.
- **Answer:** g = GM/r² = 3.98 × 10¹⁴ / (7.0 × 10⁶)² ≈ 8.1 N/kg. The force is F = mg = 500 × 8.1 ≈ 4,050 N. In a circular orbit the force is perpendicular to the velocity, so it changes the direction of motion but not the speed. The calculation assumes a circular orbit and a spherically symmetric Earth.
- **Marking:** Squares the distance and divides GM by it to get about 8.1 N/kg. · Multiplies by 500 kg to get about 4,050 N. · Explains that a perpendicular force changes direction, not speed, and states an assumption.

## Retrieval

- **x1 (next-day):** State Newton's law of gravitation. — answer: The force between two masses is proportional to their product and inversely proportional to the square of their separation: F = Gm₁m₂/r².
- **x2 (week-later):** What happens to gravitational field strength when distance is doubled? — answer: It becomes one quarter as strong, because g is inversely proportional to r².
- **x3 (month-later):** Why does a satellite stay in orbit instead of falling straight down? — answer: It has a sideways velocity, so it continuously falls around Earth rather than into it.

## Summary

- Every mass attracts every other mass with F = Gm₁m₂/r².
- Gravitational field strength is force per unit mass and follows an inverse-square law.
- Orbiting objects are in continuous free fall; gravity provides the centripetal force.
- A geostationary satellite has a 24-hour period above the equator and stays over one point.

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

