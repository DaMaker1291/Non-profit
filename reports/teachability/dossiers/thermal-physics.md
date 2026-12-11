# Thermal physics (`thermal-physics`)

- Subject: **physics**
- Genome stage: **2**
- Genome prereqs: `energy-conservation`
- Curriculum: GCSE Physics, energy: conduction, convection, radiation, specific heat capacity and latent heat
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 376
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Distinguish temperature from heat and describe conduction, convection and radiation.**
   - Evidence of success: The learner explains that temperature measures average particle kinetic energy while heat is energy transferred, and matches each transfer process to its mechanism.
2. **Calculate the energy needed to change the temperature of a substance using E = mcΔT.**
   - Evidence of success: For 2 kg of water heated by 10 °C, the learner calculates 84,000 J.
3. **Calculate the energy needed for a state change using E = mL.**
   - Evidence of success: For 0.5 kg of ice melted with a specific latent heat of 334,000 J/kg, the learner calculates 167,000 J.

## Declared prior knowledge and check

Concept ids: `energy-conservation`

- **d1:** What happens to energy in a closed system?
  - Expected answer: It is conserved: energy is transferred between stores but not created or destroyed.
  - Targets: energy-conservation
- **d2:** What is the difference between temperature and heat?
  - Expected answer: Temperature measures the average kinetic energy of particles; heat is energy transferred because of a temperature difference.
  - Targets: energy-conservation

## Introduction

**Hook:** A metal spoon in hot soup heats quickly, while a wooden handle stays cool. Both are at the same temperature at the surface, but the metal conducts energy through its lattice much faster. A radiator heats a room by convection, and the Sun heats the Earth by radiation across empty space. Three different mechanisms move the same quantity: thermal energy.

**Why it matters:** Thermal physics is full of distinctions that are easy to blur: temperature versus heat, specific heat versus latent heat, conduction versus convection. The equations are simple, but they answer different questions. E = mcΔT is for a temperature change with no state change; E = mL is for a state change at constant temperature. This lesson keeps the store and the transfer separate so the right equation is chosen.

## Explanation

### Temperature, heat and the three transfer mechanisms

Temperature is a measure of the average kinetic energy of the particles in a substance. Heat is energy transferred from a hotter body to a cooler one because of the temperature difference. A small spark can be hotter than a bath, but the bath contains far more thermal energy because it has more particles. Temperature and total thermal energy are not the same quantity.

Conduction transfers energy through collisions between particles, and metals conduct well because free electrons carry energy quickly. Convection transfers energy by the bulk movement of a fluid: warmer, less dense fluid rises and cooler fluid sinks. Radiation transfers energy by infrared electromagnetic waves and needs no medium, which is how the Sun's energy reaches Earth. The model assumes ordinary temperatures and no phase change; at extreme temperatures other processes matter.

### Specific heat capacity: energy for a temperature change

The energy needed to raise the temperature of a mass m by ΔT is E = mcΔT, where c is the specific heat capacity. For water, c is about 4,200 J/kg°C, so 2 kg heated by 10 °C needs 2 × 4,200 × 10 = 84,000 J. Water's high specific heat capacity is why it takes a long time to boil and why coastal climates are milder.

The equation assumes no state change and no heat loss to the surroundings. It also assumes c is constant over the temperature range; in reality c varies slightly. A well-insulated container and a small temperature change make the idealisation closer to reality. The unit of c, joules per kilogram per degree Celsius, shows that the energy depends on mass and temperature change.

### Latent heat: energy for a state change

During melting or boiling, the temperature stays constant even though energy is being supplied. The energy breaks the bonds or overcomes the attractions between particles rather than increasing their average kinetic energy. The energy per kilogram is the specific latent heat L, and E = mL. For 0.5 kg of ice with L = 334,000 J/kg, melting needs 167,000 J.

Latent heat of fusion is for solid–liquid changes; latent heat of vaporisation is for liquid–gas changes and is usually much larger because the particles must be completely separated. The model assumes the substance is pure and the pressure is constant. Impurities lower the melting point and change the measured value, so a pure sample is part of the idealisation.

## Representations

### r1 — `physics.equation`

The energy transferred to change a substance's temperature depends on its mass, specific heat capacity and temperature change.

```text
E = mcΔT
```

Caption: For 2 kg of water with c = 4,200 J/kg°C and ΔT = 10 °C, E = 84,000 J. The unit of c makes the result a joule.

### r2 — `physics.equation`

The energy needed for a state change depends on the mass and the specific latent heat. The temperature does not change during the process.

```text
E = mL
```

Caption: For 0.5 kg of ice with L = 334,000 J/kg, E = 167,000 J. The energy breaks the arrangement rather than raising the temperature.

### r3 — `physics.units`

Energy is measured in joules, mass in kilograms, temperature change in degrees Celsius and specific heat capacity in joules per kilogram per degree Celsius.

```text
E: J · m: kg · ΔT: °C · c: J/(kg°C) · L: J/kg
```

Caption: Multiplying kilograms by joules per kilogram per degree Celsius by degrees Celsius leaves joules. Latent heat omits the temperature factor because temperature is constant.

## Worked examples

### w1: Calculate the energy needed to heat 2 kg of water from 20 °C to 30 °C. Take c = 4,200 J/kg°C.

1. **Move:** Find the temperature change: ΔT = 30 °C − 20 °C = 10 °C.
   - **Why:** The equation uses the change in temperature, not the final temperature. A change of 10 °C is the same size as a change of 10 K.
2. **Move:** Use E = mcΔT and substitute E = 2 kg × 4,200 J/kg°C × 10 °C.
   - **Why:** The mass, specific heat capacity and temperature change are all known. The units combine to give joules.
3. **Move:** E = 84,000 J.
   - **Why:** This is the energy transferred to the water, assuming no heat loss to the surroundings.

**Answer:** The energy needed is 84,000 J.

### w2: Calculate the energy needed to melt 0.5 kg of ice at 0 °C. The specific latent heat of fusion is 334,000 J/kg.

1. **Move:** Use E = mL.
   - **Why:** Melting is a state change at constant temperature, so the temperature-change equation does not apply.
2. **Move:** Substitute E = 0.5 kg × 334,000 J/kg.
   - **Why:** The mass is in kilograms and the latent heat is energy per kilogram, so the product is in joules.
3. **Move:** E = 167,000 J.
   - **Why:** The energy breaks the ice lattice; the temperature stays at 0 °C until all the ice has melted.

**Answer:** The energy needed is 167,000 J.

## Misconceptions taught

### m1

- **Belief:** Adding energy to a substance always raises its temperature.
- **Why it fails:** During a state change, the energy changes the arrangement of particles rather than their average kinetic energy, so the temperature stays constant. The added energy is stored as latent heat, not reflected in a thermometer reading.
- **Correction:** Check whether the substance is changing state. Use E = mcΔT only for a temperature change within one state; use E = mL during melting or boiling.
- **Contrast:** wrong: Ice at 0 °C rises in temperature as soon as it starts to melt. · right: Melting ice stays at 0 °C until all the ice has become water.

### m2

- **Belief:** A metal at room temperature contains no thermal energy because it feels cold.
- **Why it fails:** Every object above absolute zero has thermal energy from particle motion. A metal feels cold because it conducts energy away from your hand quickly, not because it has no energy. Temperature is a measure of average particle kinetic energy, not a measure of total energy.
- **Correction:** Distinguish temperature from total thermal energy. A large cool object can contain more thermal energy than a small hot one because it has more particles.
- **Contrast:** wrong: Cold metal has no thermal energy. · right: It has thermal energy; it feels cold because it conducts heat away from the hand.

## Guided practice

### p1

- **Prompt:** How much energy is needed to heat 1 kg of water by 5 °C? Take c = 4,200 J/kg°C.
- **Hint:** Multiply the mass, the specific heat capacity and the temperature change.
- **Answer:** E = 1 × 4,200 × 5 = 21,000 J.
- **Feedback:** correct: You used E = mcΔT with the temperature change, not the final temperature. · incorrect: The energy is 1 × 4,200 × 5 = 21,000 J. Using 25 °C as the change would overcount.

### p2

- **Prompt:** Why does a metal spoon heat up faster than a wooden spoon in hot soup?
- **Hint:** Compare how easily each material conducts energy through its particles.
- **Answer:** Metal conducts energy quickly through free electrons and particle collisions, while wood conducts poorly.
- **Feedback:** correct: You linked the rate to conduction and the material's structure. · incorrect: Both spoons receive energy, but metal conducts it away from the hot end much faster because of its free electrons.

### p3

- **Prompt:** How much energy is needed to boil away 0.2 kg of water at 100 °C? The specific latent heat of vaporisation is 2,260,000 J/kg.
- **Hint:** Use E = mL because the temperature stays at 100 °C during boiling.
- **Answer:** E = 0.2 × 2,260,000 = 452,000 J.
- **Feedback:** correct: You used latent heat rather than a temperature-change equation. · incorrect: Boiling is a state change, so use E = mL: 0.2 × 2,260,000 = 452,000 J. The temperature does not rise during boiling.

## Assessment

### a1 — `short-answer`

- **Prompt:** Calculate the energy needed to heat 3 kg of water from 18 °C to 28 °C. Take c = 4,200 J/kg°C.
- **Model answer:** 126,000 J
- **Marking criteria:** Finds the temperature change as 28 − 18 = 10 °C, not 28 °C. · Uses E = mcΔT and computes 3 × 4,200 × 10 = 126,000 J.
- **Accepted answers:** 126,000 J · 126000 J · 126 kJ · 126000

### a2 — `short-answer`

- **Prompt:** Calculate the energy needed to melt 0.25 kg of ice at 0 °C. The specific latent heat of fusion is 334,000 J/kg.
- **Model answer:** 83,500 J
- **Marking criteria:** Chooses E = mL because the temperature is constant during melting. · Multiplies 0.25 by 334,000 to get 83,500 J.
- **Accepted answers:** 83,500 J · 83500 J · 83.5 kJ · 83500

### a3 — `constructed-response`

- **Prompt:** Explain the difference between specific heat capacity and specific latent heat, and explain why the temperature stays constant during a state change.
- **Model answer:** Specific heat capacity is the energy needed to raise the temperature of one kilogram of a substance by one degree Celsius. Specific latent heat is the energy needed to change the state of one kilogram of a substance without changing its temperature. During a state change, the energy overcomes the forces between particles rather than increasing their average kinetic energy, so the temperature remains constant.
- **Marking criteria:** Defines specific heat capacity per kilogram per degree. · Defines specific latent heat per kilogram for a state change. · Explains that the energy changes particle arrangement, not average kinetic energy.

### a4 — `constructed-response`

- **Prompt:** A metal spoon is left in hot soup. (a) Name the main process that heats the spoon and explain it in terms of particles or free electrons. (b) A 0.3 kg block of ice at 0 °C is melted and the water is then heated to 20 °C. Calculate the total energy needed. Take L = 334,000 J/kg and c = 4,200 J/kg°C.
- **Model answer:** (a) Conduction. Particles at the hot end vibrate more and collide with neighbouring particles, passing energy along; in a metal, free electrons also carry energy quickly. (b) Melting: E = mL = 0.3 × 334,000 = 100,200 J. Heating the melted water: E = mcΔT = 0.3 × 4,200 × 20 = 25,200 J. Total = 100,200 + 25,200 = 125,400 J. The temperature stays at 0 °C during melting, then rises during the heating stage.
- **Marking criteria:** Names conduction and explains energy transfer by particle collisions or free electrons. · Uses E = mL for melting and gets 100,200 J. · Uses E = mcΔT for the temperature change, adds the two stages and gets 125,400 J.

## Transfer

### t1

- **Prompt:** An electric heater supplies 500 W to 1.5 kg of water for 4 minutes. Assuming no heat loss, find the temperature rise. Then explain why the actual rise would be smaller. Take c = 4,200 J/kg°C.
- **Why it transfers:** The lesson calculates the energy for a temperature change. The heater supplies power over time, so the learner must first find the energy and then rearrange E = mcΔT, while recognising the idealisation.
- **Answer:** Energy supplied = power × time = 500 W × 240 s = 120,000 J. Rearranging E = mcΔT gives ΔT = E/(mc) = 120,000/(1.5 × 4,200) ≈ 19.0 °C. In practice some energy is lost to the surroundings, so the water's temperature rise would be smaller; the calculation assumes perfect insulation and that all the heater's energy enters the water.
- **Marking:** Converts 4 minutes to 240 s and finds 120,000 J. · Rearranges E = mcΔT and gets about 19 °C. · Explains that heat loss makes the actual rise smaller and states the assumption.

## Retrieval

- **x1 (next-day):** What is the difference between temperature and heat? — answer: Temperature measures average particle kinetic energy; heat is energy transferred because of a temperature difference.
- **x2 (week-later):** State the equation for a temperature change. — answer: E = mcΔT.
- **x3 (month-later):** Why does the temperature stay constant during melting? — answer: The energy changes the particle arrangement rather than increasing average kinetic energy.

## Summary

- Temperature measures average particle kinetic energy; heat is energy in transit.
- Conduction, convection and radiation transfer thermal energy by different mechanisms.
- E = mcΔT applies to a temperature change within one state.
- E = mL applies to a state change at constant temperature.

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

