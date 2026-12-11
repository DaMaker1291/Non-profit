# Space & astrophysics (`astrophysics`)

- Subject: **physics**
- Genome stage: **3**
- Genome prereqs: `gravity-fields`, `waves-basics`
- Curriculum: GCSE Physics, space physics: orbits, stellar life cycles, redshift and the expanding universe
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 374
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Explain how gravity keeps planets and satellites in orbit and why orbital speed depends on radius.**
   - Evidence of success: The learner describes gravity as the centripetal force and explains that a smaller orbit requires a faster speed.
2. **Describe the life cycle of a star and how the outcome depends on its mass.**
   - Evidence of success: The learner distinguishes a Sun-like star's white dwarf end from a massive star's neutron star or black hole.
3. **Use Hubble's law to relate redshift to distance and explain why it supports an expanding universe.**
   - Evidence of success: For H₀ = 70 km/s/Mpc and a galaxy 100 Mpc away, the learner finds a recession speed of about 7,000 km/s.

## Declared prior knowledge and check

Concept ids: `gravity-fields`, `waves-basics`

- **d1:** What force keeps a satellite in orbit?
  - Expected answer: Gravity, acting as the centripetal force toward the body being orbited.
  - Targets: gravity-fields
- **d2:** What happens to the wavelength of a wave moving away from an observer?
  - Expected answer: It increases, which is a redshift for light.
  - Targets: waves-basics

## Introduction

**Hook:** The light from distant galaxies is shifted towards the red end of the spectrum. The farther away a galaxy is, the larger the shift. That pattern is Hubble's law, and it is the main evidence that the universe is expanding. The same gravity that keeps a satellite in orbit also assembles stars and determines whether they end as white dwarfs, neutron stars or black holes.

**Why it matters:** Astrophysics applies familiar physics on an enormous scale. Orbits use gravity and circular motion; stars use gravity, pressure and nuclear fusion; redshift uses wave properties and the Doppler effect. The topics are often taught as separate facts, but they share one question: how do we know? The evidence for expansion is a relationship between distance and recession speed, not a picture of the Big Bang. This lesson keeps the evidence and the model distinct.

## Explanation

### Orbits are governed by gravity

A planet orbits a star because gravity provides the centripetal force needed to keep it moving in a curve. The force is directed towards the star and changes the planet's direction, not its speed, in a circular orbit. A smaller orbital radius requires a larger speed for the same central mass, which is why Mercury orbits faster than Neptune.

The orbital period is the time for one complete orbit. For a circular orbit, speed is the circumference divided by the period. The model assumes a circular orbit and a central mass much larger than the orbiting body; an elliptical orbit has a varying speed, and a binary system requires both masses to be considered.

### Stars form, fuse and die

Stars form from clouds of gas and dust that collapse under gravity. As the core compresses, it heats until hydrogen nuclei fuse into helium, releasing energy that balances the inward pull of gravity. The star spends most of its life on the main sequence, fusing hydrogen in its core.

When the hydrogen runs out, the core contracts and the outer layers expand. A Sun-like star becomes a red giant, sheds its outer layers and leaves a white dwarf. A much more massive star can fuse heavier elements, then explode as a supernova, leaving a neutron star or, if the remnant is massive enough, a black hole. The model assumes the star is isolated and that mass loss during the late stages is not extreme; a close companion can change the outcome.

### Redshift and the expanding universe

When a source moves away, the observed wavelength of its light increases, shifting the spectrum towards the red end. The fractional shift gives the recession speed for speeds much less than the speed of light. Hubble found that recession speed is proportional to distance: v = H₀d. For H₀ = 70 km/s per megaparsec and a galaxy 100 Mpc away, v = 7,000 km/s.

The relationship is evidence that the universe is expanding: the farther a galaxy is, the faster it recedes. It is not evidence that Earth is at the centre; the expansion looks the same from every galaxy. The model assumes the Hubble constant is the same everywhere and that peculiar velocities are small. At very large distances, the simple linear law needs correction for the history of the expansion.

## Representations

### r1 — `physics.equation`

For a circular orbit, the orbital speed is the circumference divided by the period.

```text
v = 2πr/T
```

Caption: A geostationary orbit with r = 4.22 × 10⁷ m and T = 86,400 s has v ≈ 3.1 × 10³ m/s.

### r2 — `physics.equation`

Hubble's law relates recession speed to distance through the Hubble constant.

```text
v = H₀d
```

Caption: With H₀ = 70 km/s/Mpc and d = 100 Mpc, v = 7,000 km/s. The units cancel to leave a speed.

### r3 — `physics.units`

Orbital speed is in metres per second, period in seconds, distance in metres or megaparsecs and the Hubble constant in kilometres per second per megaparsec.

```text
v: m/s or km/s · T: s · r: m · d: Mpc · H₀: km/s/Mpc
```

Caption: The Hubble constant's unit looks like a speed per distance, which is a reciprocal time. The megaparsec is a distance unit used for galaxies.

## Worked examples

### w1: A satellite orbits at a radius of 4.22 × 10⁷ m with a period of 86,400 s. Calculate its orbital speed.

1. **Move:** Find the circumference: 2πr = 2π × 4.22 × 10⁷ m ≈ 2.65 × 10⁸ m.
   - **Why:** The satellite travels one circumference in one period, so the circumference is the distance covered.
2. **Move:** Use v = 2πr/T.
   - **Why:** Speed is distance divided by time. The period is the time for one complete orbit.
3. **Move:** Substitute v ≈ 2.65 × 10⁸ m / 86,400 s ≈ 3.1 × 10³ m/s.
   - **Why:** The result is about 3.1 km/s. A geostationary satellite must travel this fast to stay above the same point.

**Answer:** The orbital speed is about 3.1 × 10³ m/s.

### w2: A galaxy is 100 Mpc away. Using H₀ = 70 km/s/Mpc, calculate its recession speed.

1. **Move:** Use Hubble's law v = H₀d.
   - **Why:** The recession speed is proportional to distance, with the Hubble constant as the constant of proportionality.
2. **Move:** Substitute v = 70 km/s/Mpc × 100 Mpc.
   - **Why:** The megaparsec units cancel, leaving kilometres per second.
3. **Move:** v = 7,000 km/s.
   - **Why:** The galaxy is receding at about 7,000 km/s. A galaxy twice as far would recede twice as fast.

**Answer:** The recession speed is 7,000 km/s.

## Misconceptions taught

### m1

- **Belief:** The universe is expanding into empty space from a centre where the Big Bang happened.
- **Why it fails:** The expansion is a stretching of space between galaxies, not galaxies flying outward through a pre-existing space from a central point. Every observer sees distant galaxies receding, so no galaxy is at a privileged centre. The Big Bang happened everywhere at once, not at a single location.
- **Correction:** Describe expansion as increasing separation between galaxies, with no centre. The redshift–distance relation is the evidence, not a map of a blast.
- **Contrast:** wrong: Galaxies fly away from a central explosion point. · right: Space expands between galaxies; the pattern looks the same from any galaxy.

### m2

- **Belief:** All stars end as black holes if they are old enough.
- **Why it fails:** The end state depends on mass. A Sun-like star leaves a white dwarf; a more massive star can leave a neutron star or, above a higher mass threshold, a black hole. Age alone does not determine the outcome.
- **Correction:** Compare the star's mass with the thresholds for white dwarf, neutron star and black hole formation. The life cycle branches by mass.
- **Contrast:** wrong: Every old star becomes a black hole. · right: Sun-like stars become white dwarfs; only the most massive stars can become black holes.

## Guided practice

### p1

- **Prompt:** A satellite orbits at 8,000 m/s with a period of 5,000 s. What is the orbital radius?
- **Hint:** Rearrange v = 2πr/T to make r the subject.
- **Answer:** r = vT/(2π) = 8,000 × 5,000/(2π) ≈ 6.37 × 10⁶ m.
- **Feedback:** correct: You rearranged the orbital-speed relationship and kept the units. · incorrect: Multiply speed by period to get the circumference, then divide by 2π: about 6.37 × 10⁶ m.

### p2

- **Prompt:** A galaxy at 50 Mpc recedes at 3,500 km/s. What is the Hubble constant?
- **Hint:** Rearrange v = H₀d to make H₀ the subject.
- **Answer:** H₀ = 3,500/50 = 70 km/s/Mpc.
- **Feedback:** correct: You divided the speed by the distance. · incorrect: The Hubble constant is speed divided by distance: 3,500/50 = 70 km/s/Mpc.

### p3

- **Prompt:** What happens to a Sun-like star after its main-sequence stage?
- **Hint:** It expands, sheds layers and leaves a dense core.
- **Answer:** It becomes a red giant, sheds its outer layers and leaves a white dwarf.
- **Feedback:** correct: You described the red giant and white dwarf stages. · incorrect: A Sun-like star becomes a red giant, then a planetary nebula and a white dwarf; it does not become a black hole.

## Assessment

### a1 — `short-answer`

- **Prompt:** A satellite orbits at 7.0 × 10⁶ m with a period of 5,800 s. Calculate its orbital speed to two significant figures.
- **Model answer:** 7.6 × 10³ m/s
- **Marking criteria:** Uses v = 2πr/T with the radius, not the diameter. · Computes about 7,583 m/s, reported as 7.6 × 10³ m/s.
- **Accepted answers:** 7.6 × 10³ m/s · 7.6 x 10^3 m/s · 7,600 m/s · 7600 m/s

### a2 — `short-answer`

- **Prompt:** A galaxy is 180 Mpc away. Using H₀ = 70 km/s/Mpc, what is its recession speed?
- **Model answer:** 12,600 km/s
- **Marking criteria:** Uses v = H₀d. · Multiplies 70 by 180 to get 12,600 km/s.
- **Accepted answers:** 12,600 km/s · 12600 km/s · 12600

### a3 — `constructed-response`

- **Prompt:** Explain how redshift provides evidence for an expanding universe, and why the expansion does not imply that Earth is at the centre.
- **Model answer:** Light from distant galaxies is shifted towards longer wavelengths, and the shift increases with distance. Hubble's law relates the recession speed to distance, which is consistent with space expanding between galaxies. The same relationship would be observed from any galaxy, so no observer is at a privileged centre; the expansion is not a movement away from a single point.
- **Marking criteria:** Links redshift to increasing wavelength and recession. · States Hubble's law and the distance–speed relationship. · Explains that the pattern is the same from any galaxy, so there is no centre.

### a4 — `short-answer`

- **Prompt:** A galaxy is observed with a recession speed of 9,800 km/s. Using H₀ = 70 km/s/Mpc, estimate its distance.
- **Model answer:** 140 Mpc
- **Marking criteria:** Rearranges Hubble's law to d = v/H₀. · Divides 9,800 by 70 to get 140 Mpc.
- **Accepted answers:** 140 Mpc · 140Mpc · 140

### a5 — `constructed-response`

- **Prompt:** Explain the end states of a Sun-like star and a star twenty times more massive than the Sun. Why does mass decide the outcome?
- **Model answer:** A Sun-like star becomes a red giant, sheds its outer layers and leaves a white dwarf. A star about twenty times the Sun's mass can fuse heavier elements, explode as a supernova and leave a neutron star or, if enough mass remains, a black hole. A more massive star has stronger gravitational compression and can reach the temperatures needed for further fusion, so it does not simply cool as a white dwarf. Mass decides how far fusion proceeds and how much of the core survives.
- **Marking criteria:** Describes the Sun-like path: red giant, outer layers shed, white dwarf. · Describes the massive-star path: heavier fusion, supernova, neutron star or black hole. · Explains that greater mass gives stronger compression and allows further fusion, so the end state branches by mass.

## Transfer

### t1

- **Prompt:** A galaxy is observed with a recession speed of 14,000 km/s. Using H₀ = 70 km/s/Mpc, estimate its distance. Explain why this estimate is uncertain for very distant galaxies and state an assumption.
- **Why it transfers:** The lesson uses Hubble's law to find speed from distance. The transfer reverses the calculation and asks about the limits of the model, so the learner must rearrange the law and reason about its assumptions.
- **Answer:** d = v/H₀ = 14,000/70 = 200 Mpc. For very distant galaxies, the simple linear law is uncertain because the Hubble constant may not have been constant over the light's travel time, peculiar velocities and measurement errors matter, and the expansion history affects the distance. The estimate assumes H₀ = 70 km/s/Mpc and that the galaxy's motion is dominated by cosmic expansion.
- **Marking:** Rearranges Hubble's law to d = v/H₀. · Calculates 200 Mpc. · Explains a limitation for distant galaxies and states an assumption.

## Retrieval

- **x1 (next-day):** What force keeps a planet in orbit? — answer: Gravity, acting as the centripetal force towards the star.
- **x2 (week-later):** What is Hubble's law? — answer: Recession speed is proportional to distance: v = H₀d.
- **x3 (month-later):** What determines whether a star ends as a white dwarf, neutron star or black hole? — answer: Its mass, with more massive stars leaving neutron stars or black holes.

## Summary

- Gravity provides the centripetal force for orbits, and smaller orbits require faster speeds.
- Stars form from collapsing gas, fuse hydrogen, and end according to their mass.
- Redshift increases with distance and supports an expanding universe.
- Hubble's law v = H₀d relates recession speed to distance, with no galaxy at a privileged centre.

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

