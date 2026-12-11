# Electromagnetic induction (`em-induction`)

- Subject: **physics**
- Genome stage: **3**
- Genome prereqs: `magnetism`, `electricity-circuits`
- Curriculum: GCSE Physics, electromagnetism: electromagnetic induction, generators and transformers
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 360
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Explain that a changing magnetic flux through a coil induces a voltage, and name the factors that increase it.**
   - Evidence of success: The learner states that moving a magnet faster, using more turns or using a stronger magnet increases the induced voltage.
2. **Use the transformer turns ratio to calculate a secondary voltage.**
   - Evidence of success: For 240 V across 1,200 primary turns and 100 secondary turns, the learner finds 20 V.
3. **Use power conservation in an ideal transformer to find a current.**
   - Evidence of success: For a 230 V primary and a 23 V secondary delivering 2 A, the learner finds a primary current of 0.2 A.

## Declared prior knowledge and check

Concept ids: `magnetism`, `electricity-circuits`

- **d1:** What happens to a wire carrying a current in a magnetic field?
  - Expected answer: It experiences a force perpendicular to both the current and the field, described by the motor effect.
  - Targets: magnetism
- **d2:** What is electrical power in terms of voltage and current?
  - Expected answer: P = VI; power equals voltage multiplied by current.
  - Targets: electricity-circuits

## Introduction

**Hook:** A magnet pushed into a coil makes a meter deflect; hold it still and the deflection stops. The meter responds to change, not to the presence of the magnet. That is electromagnetic induction: a changing magnetic flux drives a voltage. The same idea runs generators, and it is why transformers only work with alternating current.

**Why it matters:** Induction is the reverse of the motor effect. A current in a field feels a force; a changing field through a coil drives a current. The symmetry is the heart of the topic. Generators convert motion into electrical energy, transformers change voltage while conserving power in an ideal device, and the requirement for change explains why DC does not pass a transformer. This lesson keeps the change and the turns ratio at the centre.

## Explanation

### Induction needs a change, not just a field

A stationary magnet near a coil produces no induced voltage, even though the coil is in a magnetic field. Moving the magnet changes the flux through the coil, and that change induces a voltage. The faster the change, the larger the voltage. Reversing the motion reverses the voltage, because the flux is changing in the opposite direction.

The induced voltage also increases with the number of turns and the strength of the magnet. A coil with more turns links more flux, so each change produces a larger effect. The model assumes the coil is stationary and the flux changes uniformly; a rotating coil produces an alternating voltage because the flux through it rises and falls periodically.

### Generators turn motion into alternating voltage

An AC generator rotates a coil in a magnetic field. As the coil turns, the flux through it changes from maximum to zero and back, so the induced voltage alternates. Slip rings connect the rotating coil to the external circuit without twisting the wires. A DC generator uses a commutator instead, which reverses the connections every half turn so the external current stays in one direction.

The output frequency equals the number of complete rotations per second. A turbine that spins faster produces a higher frequency, and more turns or a stronger field produce a larger voltage. The model assumes a uniform field and a constant rotation rate; a real generator has losses and its output is not a perfect sine wave.

### Transformers change voltage by the turns ratio

A transformer has a primary coil and a secondary coil wound on a shared iron core. Alternating current in the primary creates a changing flux in the core, which links the secondary and induces a voltage. The voltage ratio equals the turns ratio: Vp/Vs = Np/Ns. A step-down transformer has fewer secondary turns; a step-up transformer has more.

In an ideal transformer, power is conserved, so VpIp = VsIs. A transformer that steps voltage down therefore steps current up. The ideal model assumes no flux leakage, no heating in the coils and a core that does not saturate. Real transformers are close to ideal but not perfect, and they cannot change DC because a steady current produces a steady flux, which induces no voltage.

## Representations

### r1 — `physics.equation`

The voltage ratio across an ideal transformer equals the ratio of turns on the primary and secondary coils.

```text
Vp/Vs = Np/Ns
```

Caption: With 240 V on 1,200 primary turns and 100 secondary turns, Vs = 240 × 100/1,200 = 20 V.

### r2 — `physics.equation`

Ideal transformer power is conserved: the primary power equals the secondary power.

```text
VpIp = VsIs
```

Caption: A 23 V secondary delivering 2 A uses 46 W, so a 230 V primary draws 0.2 A. The voltage falls by ten times and the current rises by ten times.

### r3 — `physics.units`

Voltage is measured in volts, current in amperes, power in watts and turns are counted, not measured in a physical unit.

```text
V: V · I: A · P: W · N: turns
```

Caption: The turns ratio is dimensionless, so the voltage unit is unchanged by the ratio. A transformer changes the size of the voltage, not its unit.

## Worked examples

### w1: A transformer has 1,200 turns on the primary and 100 turns on the secondary. The primary voltage is 240 V. Find the secondary voltage.

1. **Move:** Use Vp/Vs = Np/Ns and rearrange to Vs = Vp × Ns/Np.
   - **Why:** The secondary voltage is the unknown. The turns ratio scales the primary voltage up or down.
2. **Move:** Substitute Vs = 240 V × 100/1,200.
   - **Why:** The ratio 100/1,200 is less than one, so this is a step-down transformer and the secondary voltage will be smaller.
3. **Move:** Vs = 20 V.
   - **Why:** The voltage is in volts because the turns ratio is dimensionless. The secondary has one twelfth of the primary turns, so it has one twelfth of the voltage.

**Answer:** The secondary voltage is 20 V.

### w2: An ideal transformer has a 230 V primary and a 23 V secondary delivering 2 A. Find the primary current.

1. **Move:** Find the secondary power: Ps = VsIs = 23 V × 2 A = 46 W.
   - **Why:** Power is voltage times current. This is the power delivered to the secondary circuit.
2. **Move:** Use power conservation VpIp = VsIs and rearrange to Ip = Ps/Vp.
   - **Why:** An ideal transformer has no energy losses, so the primary power equals the secondary power.
3. **Move:** Substitute Ip = 46 W / 230 V = 0.2 A.
   - **Why:** The primary voltage is ten times the secondary, so the primary current is one tenth of the secondary current.

**Answer:** The primary current is 0.2 A.

## Misconceptions taught

### m1

- **Belief:** A transformer works with direct current because it still has a magnetic field.
- **Why it fails:** Induction requires a changing flux. A steady DC current produces a steady field, so the flux through the secondary does not change and no voltage is induced. The transformer may heat up, but it does not transfer power.
- **Correction:** Check whether the current changes. Transformers need alternating current, or a continuously changing current, to produce a changing flux.
- **Contrast:** wrong: DC passes through a transformer because the primary creates a field. · right: DC produces a steady flux, so no voltage is induced; transformers need AC.

### m2

- **Belief:** A step-up transformer increases power because it increases voltage.
- **Why it fails:** In an ideal transformer, power is conserved. Increasing the voltage decreases the current by the same factor, so the power stays the same. A real transformer loses some power to heating, so the output is slightly less than the input.
- **Correction:** Use VpIp = VsIs. The voltage and current change in opposite directions; the product is the power.
- **Contrast:** wrong: A step-up transformer gives more power out than in. · right: It raises voltage and lowers current, keeping ideal power constant.

## Guided practice

### p1

- **Prompt:** A transformer has 500 primary turns and 50 secondary turns. If the primary voltage is 100 V, find the secondary voltage.
- **Hint:** Use the turns ratio: the secondary voltage is the primary voltage multiplied by secondary turns over primary turns.
- **Answer:** Vs = 100 × 50/500 = 10 V.
- **Feedback:** correct: You applied the turns ratio and recognised a step-down transformer. · incorrect: The ratio is 50/500 = 0.1, so the secondary voltage is 10 V, not 1,000 V.

### p2

- **Prompt:** Why does moving a magnet faster into a coil increase the induced voltage?
- **Hint:** Think about how quickly the magnetic flux through the coil is changing.
- **Answer:** A faster movement changes the flux more quickly, and a faster change induces a larger voltage.
- **Feedback:** correct: You linked the voltage to the rate of change of flux. · incorrect: The induced voltage depends on how fast the flux changes. Moving the magnet faster makes the change happen in less time, so the voltage is larger.

### p3

- **Prompt:** An ideal transformer has a 12 V secondary delivering 3 A from a 240 V primary. Find the primary current.
- **Hint:** Find the secondary power first, then divide by the primary voltage.
- **Answer:** Ps = 36 W, so Ip = 36/240 = 0.15 A.
- **Feedback:** correct: You conserved power and divided by the primary voltage. · incorrect: The secondary power is 12 × 3 = 36 W. The primary current is 36/240 = 0.15 A, not 3 A.

## Assessment

### a1 — `short-answer`

- **Prompt:** A transformer has 1,500 primary turns, 75 secondary turns and a 300 V primary. Find the secondary voltage.
- **Model answer:** 15 V
- **Marking criteria:** Uses Vs = Vp × Ns/Np. · Computes 300 × 75/1,500 = 15 V and recognises a step-down result.
- **Accepted answers:** 15 V · 15V · 15

### a2 — `short-answer`

- **Prompt:** An ideal transformer steps 240 V up to 600 V. The secondary circuit draws 0.8 A. Find the primary current.
- **Model answer:** 2 A
- **Marking criteria:** Finds the secondary power as 600 × 0.8 = 480 W. · Uses power conservation and divides 480 W by 240 V to get 2 A.
- **Accepted answers:** 2 A · 2A · 2

### a3 — `constructed-response`

- **Prompt:** Explain why a changing magnetic flux induces a voltage, why a transformer does not work with direct current, and why a step-up transformer does not increase power.
- **Model answer:** A changing flux through a coil induces a voltage; a steady flux does not. A transformer relies on alternating current to create a changing flux in the core, so direct current produces no induced secondary voltage. In an ideal transformer, power is conserved, so a step-up in voltage is accompanied by a step-down in current and the power remains the same.
- **Marking criteria:** Links induction to a changing magnetic flux. · Explains that DC gives a steady flux and therefore no induced voltage. · Uses power conservation to explain the voltage–current trade-off.

## Transfer

### t1

- **Prompt:** A power station generates at 25 kV and a transformer steps this up to 400 kV for transmission. The transmission line carries 500 A at 400 kV. Find the power transmitted, the current at 25 kV before the transformer, and explain why high-voltage transmission reduces heating losses. State an assumption.
- **Why it transfers:** The lesson uses a two-coil transformer. The grid example chains a step-up transformer with transmission losses, so the learner must conserve power and connect a lower current to lower heating.
- **Answer:** Power = 400 kV × 500 A = 200,000,000 W, or 200 MW. At 25 kV the current is 200 MW / 25 kV = 8,000 A. For the same power, a higher voltage means a lower current. Heating in the cables is I²R, so a smaller current greatly reduces the power lost as heat. The calculation assumes an ideal transformer and a transmission line whose resistance is constant.
- **Marking:** Calculates 200 MW from 400 kV and 500 A. · Uses power conservation to find 8,000 A at 25 kV. · Explains that lower current reduces I²R heating and states an assumption.

## Retrieval

- **x1 (next-day):** What is needed to induce a voltage in a coil? — answer: A changing magnetic flux through the coil.
- **x2 (week-later):** State the transformer turns-ratio equation. — answer: Vp/Vs = Np/Ns.
- **x3 (month-later):** Why does a transformer not work with DC? — answer: DC produces a steady magnetic flux, so there is no change to induce a secondary voltage.

## Summary

- A changing magnetic flux induces a voltage; a steady field does not.
- More turns, a stronger magnet or a faster change increases the induced voltage.
- Transformers use the turns ratio Vp/Vs = Np/Ns and need alternating current.
- Ideal transformers conserve power, so voltage and current change in opposite directions.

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

