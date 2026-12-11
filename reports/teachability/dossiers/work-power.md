# Work, power & efficiency (`work-power`)

- Subject: **physics**
- Genome stage: **2**
- Genome prereqs: `energy-conservation`
- Curriculum: GCSE Physics, energy: work, power and efficiency
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 377
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Calculate work done when a force moves an object through a distance in the force's direction.**
   - Evidence of success: For a 2 kg mass lifted 1.5 m, the learner calculates the work done against gravity as 29.4 J.
2. **Calculate power as work done divided by time and state the unit.**
   - Evidence of success: The learner finds that doing 29.4 J of work in 0.5 s requires 58.8 W.
3. **Calculate efficiency as useful output divided by total input and explain where the remaining energy goes.**
   - Evidence of success: The learner finds an efficiency of 0.75 for a motor that uses 200 J to deliver 150 J of useful work and accounts for the 50 J transferred to the surroundings.

## Declared prior knowledge and check

Concept ids: `energy-conservation`

- **d1:** What is the principle of conservation of energy?
  - Expected answer: Energy cannot be created or destroyed; it is transferred between stores, with the total remaining constant.
  - Targets: energy-conservation
- **d2:** What is gravitational potential energy, and how is it calculated?
  - Expected answer: Energy stored by an object raised in a gravitational field; near Earth it is mgh.
  - Targets: energy-conservation

## Introduction

**Hook:** Lifting a box onto a shelf and carrying it up a ladder can do the same amount of work against gravity, but the ladder takes longer. Work measures the energy transferred by the force; power measures how quickly that transfer happens. A 60 W lamp transfers 60 J every second, while a 1,200 W kettle transfers the same 60 J in a twentieth of a second.

**Why it matters:** Work and power are often treated as synonyms for effort, which hides the physics. Work is force times displacement in the direction of the force, so carrying a box horizontally does no work against gravity even though it is tiring. Power is the rate of energy transfer, and efficiency compares useful output with total input. This lesson separates the three quantities and uses units to keep them distinct.

## Explanation

### Work is force times displacement in the force's direction

Work done by a force is W = Fs, where s is the displacement in the direction of the force. The unit is the joule: one newton metre. Lifting a 2 kg mass by 1.5 m requires a force equal to its weight, 19.6 N, so the work is 19.6 × 1.5 = 29.4 J. The work is energy transferred to the gravitational store.

If the force and displacement are perpendicular, the force does no work. Carrying a box horizontally at constant height does no work against gravity, because the displacement is not in the direction of the weight. The carrier may still do work on the box to overcome air resistance or to accelerate it, but that is a different force. The formula is about the component of force along the displacement.

### Power is the rate of doing work

Power is P = W/t, measured in watts. One watt is one joule per second. Doing 29.4 J of work in 0.5 s requires 58.8 W; doing the same work in 2 s requires only 14.7 W. The energy transferred is the same, but the rate is different. A more powerful machine does not necessarily do more work; it does the same work faster.

The relationship also applies to electrical power, where P = VI, and to mechanical power, where P = Fv for a constant force. The unifying idea is energy per unit time. The calculation assumes the force is constant and the displacement is measured along its direction; a varying force would require an average or an area under a force–distance graph.

### Efficiency compares useful output with total input

Efficiency is useful energy output divided by total energy input, often expressed as a percentage. A motor that draws 200 J and delivers 150 J of useful work has an efficiency of 0.75, or 75%. The remaining 50 J is not destroyed; it is transferred to the surroundings, usually by heating and sound. Efficiency can never exceed 1 in an ordinary machine.

The model assumes the input and output are measured over the same time and that all the losses are accounted for. In practice, some energy may be stored in the machine itself, so a snapshot measurement can appear to have an efficiency above one. The conservation law is not violated; the missing energy is in a store that was not included in the measurement.

## Representations

### r1 — `physics.equation`

Work is the energy transferred when a force moves an object through a displacement in the direction of the force.

```text
W = Fs
```

Caption: A 19.6 N weight lifted 1.5 m gives W = 19.6 × 1.5 = 29.4 J. The displacement must be along the force.

### r2 — `physics.equation`

Power is the rate of energy transfer, equal to work done divided by time.

```text
P = W/t
```

Caption: 29.4 J transferred in 0.5 s gives 58.8 W. The same work in 2 s gives 14.7 W, because the rate is lower.

### r3 — `physics.units`

Work and energy are measured in joules, power in watts, force in newtons and time in seconds.

```text
W: J · P: W · F: N · s: m · t: s
```

Caption: One joule is one newton metre, and one watt is one joule per second. Dividing joules by seconds gives watts; multiplying newtons by metres gives joules.

## Worked examples

### w1: A 2 kg mass is lifted vertically by 1.5 m. Calculate the work done against gravity, taking g = 9.8 N/kg.

1. **Move:** Calculate the weight: W = mg = 2 kg × 9.8 N/kg = 19.6 N.
   - **Why:** The lifting force must balance the weight to raise the mass at a steady speed, so the force needed is the weight.
2. **Move:** Use work = force × distance: W = 19.6 N × 1.5 m.
   - **Why:** The displacement is vertical, in the same direction as the lifting force, so the full distance counts.
3. **Move:** Substitute: W = 29.4 J.
   - **Why:** The joule is the unit of energy transferred. The work is stored as gravitational potential energy.

**Answer:** The work done against gravity is 29.4 J.

### w2: A motor uses 200 J of electrical energy and delivers 150 J of useful mechanical work. Calculate its efficiency and the energy wasted.

1. **Move:** Use efficiency = useful output / total input = 150 J / 200 J.
   - **Why:** Efficiency compares the useful energy with the total energy supplied. Both quantities must be in the same unit.
2. **Move:** Divide: efficiency = 0.75, or 75%.
   - **Why:** The ratio is dimensionless. Multiplying by 100 expresses it as a percentage.
3. **Move:** Wasted energy = 200 J − 150 J = 50 J.
   - **Why:** Conservation of energy means the missing energy is transferred to the surroundings, usually by heating and sound, not destroyed.

**Answer:** The efficiency is 0.75, and 50 J is transferred to the surroundings.

## Misconceptions taught

### m1

- **Belief:** Carrying a box horizontally does work against gravity because the carrier gets tired.
- **Why it fails:** The weight acts downwards while the displacement is horizontal, so the force and displacement are perpendicular and the work done against gravity is zero. The tiredness comes from muscles doing internal work and from accelerating and supporting the box, not from lifting it.
- **Correction:** Use only the component of force along the displacement. For a horizontal carry at constant height, the vertical weight has no displacement in its direction.
- **Contrast:** wrong: Carrying a box across a room does mgh of work. · right: Carrying it at constant height does no work against gravity; lifting it does.

### m2

- **Belief:** A more powerful machine always does more work.
- **Why it fails:** Power is the rate of work, not the total. A 2,000 W motor running for 1 s does 2,000 J, while a 100 W motor running for 100 s does 10,000 J. The more powerful machine can do work faster, but the total depends on time as well.
- **Correction:** Multiply power by time to compare total work. Use P = W/t and rearrange to W = Pt when the rate and duration are known.
- **Contrast:** wrong: The 2,000 W motor does more work because its power is higher. · right: The total work depends on power and time; the 100 W motor running longer can do more.

## Guided practice

### p1

- **Prompt:** A force of 50 N moves a crate 4 m in the direction of the force. Calculate the work done.
- **Hint:** Multiply the force in newtons by the distance in metres.
- **Answer:** W = 50 N × 4 m = 200 J.
- **Feedback:** correct: You multiplied force by displacement and gave the energy in joules. · incorrect: Work is 50 × 4 = 200 J. Dividing by distance would give a force, not work.

### p2

- **Prompt:** A machine does 600 J of work in 3 s. Calculate its power.
- **Hint:** Divide the work in joules by the time in seconds.
- **Answer:** P = 600 J / 3 s = 200 W.
- **Feedback:** correct: You divided work by time and kept the watt unit. · incorrect: Power is 600/3 = 200 W. Multiplying would give 1,800 J s, which is not a power.

### p3

- **Prompt:** A lamp uses 100 J of electrical energy and produces 20 J of useful light. What is its efficiency?
- **Hint:** Divide useful output by total input, then multiply by 100 if a percentage is wanted.
- **Answer:** 20/100 = 0.2, or 20%.
- **Feedback:** correct: You compared useful output with total input. · incorrect: The efficiency is 20 J / 100 J = 0.2. The remaining 80 J is transferred by heating.

## Assessment

### a1 — `short-answer`

- **Prompt:** Calculate the work done in lifting a 5 kg mass by 2.0 m, taking g = 9.8 N/kg. Give the unit.
- **Model answer:** 98 J
- **Marking criteria:** Calculates the weight as 5 × 9.8 = 49 N. · Multiplies by 2.0 m to get 98 J with the unit.
- **Accepted answers:** 98 J · 98J

### a2 — `short-answer`

- **Prompt:** A machine transfers 900 J of energy in 6.0 s. Calculate its power, stating the unit.
- **Model answer:** 150 W
- **Marking criteria:** Uses P = W/t. · Divides 900 by 6.0 to get 150 W with the unit.
- **Accepted answers:** 150 W · 150W

### a4 — `short-answer`

- **Prompt:** A motor uses 500 J of electrical energy and delivers 375 J of useful mechanical work. Calculate its efficiency as a fraction, stating whether it is below 1.
- **Model answer:** 0.75, which is below 1
- **Marking criteria:** Uses efficiency = useful output / total input. · Divides 375 by 500 to get 0.75 and states that 0.75 < 1.
- **Accepted answers:** 0.75 · 75% · 0.75 (75%)

### a3 — `constructed-response`

- **Prompt:** Explain why carrying a box horizontally does no work against gravity, and why a machine's efficiency cannot be greater than 1.
- **Model answer:** The weight acts vertically while the displacement is horizontal, so the force has no component along the displacement and the work against gravity is zero. Efficiency is useful output divided by total input. Energy is conserved, so the useful output cannot exceed the total input; any difference is transferred to the surroundings, and an efficiency above 1 would mean energy was created.
- **Marking criteria:** Explains that the force and displacement are perpendicular for a horizontal carry. · Defines efficiency as useful output over total input. · Uses conservation of energy to rule out efficiency above 1.

## Transfer

### t1

- **Prompt:** A pump lifts 30 kg of water through a height of 5 m every 10 s. Calculate the work done per second and the pump's useful power, then find its efficiency if it draws 200 W. State an assumption.
- **Why it transfers:** The lesson calculates work and power for a single lift. The pump repeats the lift continuously, so the learner must combine mgh with a rate and then compare useful power with input power.
- **Answer:** Work per lift = mgh = 30 × 9.8 × 5 = 1,470 J. Doing this every 10 s gives a useful power of 147 W. Efficiency = 147/200 = 0.735, or 73.5%. The calculation assumes the water is lifted at a steady rate, all the lifted water reaches the same height, and losses other than the input–output difference are neglected.
- **Marking:** Calculates the work per lift as 1,470 J. · Divides by 10 s to get 147 W. · Divides useful power by input power for about 73.5% and states an assumption.

## Retrieval

- **x1 (next-day):** What is work, and what is its unit? — answer: Work is force times displacement in the force's direction, measured in joules.
- **x2 (week-later):** What is power, and how is it calculated? — answer: Power is the rate of energy transfer, P = W/t, measured in watts.
- **x3 (month-later):** How is efficiency calculated? — answer: Useful output energy divided by total input energy, often expressed as a percentage.

## Summary

- Work is force times displacement in the direction of the force, measured in joules.
- Power is work divided by time, measured in watts; it measures the rate, not the total.
- Efficiency compares useful output with total input and cannot exceed 1.
- Energy that is not useful is transferred to the surroundings, usually by heating and sound.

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

