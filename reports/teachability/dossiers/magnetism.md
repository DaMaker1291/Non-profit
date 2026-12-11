# Magnetism (`magnetism`)

- Subject: **physics**
- Genome stage: **2**
- Genome prereqs: none
- Curriculum: GCSE Physics, electromagnetism: magnetic fields, electromagnets and the motor effect
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 377
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Describe magnetic poles and field lines and explain how a compass aligns with a field.**
   - Evidence of success: The learner states that field lines leave north and enter south, and that like poles repel while unlike poles attract.
2. **Calculate the force on a current-carrying wire in a magnetic field using F = BIL.**
   - Evidence of success: For B = 0.5 T, I = 2 A and L = 0.3 m, the learner calculates 0.3 N.
3. **Explain how a current creates a magnetic field and how a motor uses the force on a coil, including the direction of the force predicted by Fleming's left-hand rule.**
   - Evidence of success: The learner describes the field around a straight wire, uses Fleming's left-hand rule to predict the force direction, and describes the pair of forces that turns a coil in a motor.

## Declared prior knowledge and check

Concept ids: `forces-basics`

- **d1:** What happens when two north poles are brought together?
  - Expected answer: They repel; like poles repel and unlike poles attract.
  - Targets: forces-basics
- **d2:** What is a force measured in?
  - Expected answer: Force is measured in newtons, where one newton is the force needed to accelerate one kilogram at one metre per second squared.
  - Targets: forces-basics

## Introduction

**Hook:** A compass needle turns to line up with the Earth's field. A wire carrying a current deflects the needle, showing that the current has made its own field. Put the wire between two magnets and the field pushes it sideways. That push is the motor effect, and it is the same interaction that lets a loudspeaker move and a relay switch.

**Why it matters:** Magnetism is often taught as a list of facts about poles. The unifying idea is that moving charge creates a magnetic field, and a magnetic field exerts a force on moving charge. Field lines are a map of the force a north pole would feel. The motor effect is the cross-over between electricity and motion, and F = BIL quantifies it when the wire is perpendicular to the field.

## Explanation

### Poles and field lines

A magnet has a north pole and a south pole. Like poles repel and unlike poles attract. The force acts at a distance through a magnetic field, which can be represented by field lines. Lines leave a north pole and enter a south pole; the closer the lines, the stronger the field. A compass needle is a small magnet that aligns with the local field.

The Earth's magnetic field is not exactly aligned with the geographic axis, which is why magnetic north and true north differ. A field line is a model, not a physical object; it shows the direction a north pole would be pushed at that point. The model assumes a static field and a small test pole that does not disturb it.

### Current creates a magnetic field

A straight wire carrying a current produces a magnetic field in concentric circles around it. Reversing the current reverses the field direction. Coiling the wire concentrates the field inside the coil, making an electromagnet. An iron core strengthens it because the core becomes magnetised and adds its own field.

The strength of an electromagnet increases with the current, the number of turns and the permeability of the core. It can be switched off, which is why electromagnets are used in relays, cranes and door locks. The model assumes the coil is tightly wound and the core is not saturated; beyond a certain current, adding more turns or current gives diminishing returns.

### The motor effect and F = BIL

A current-carrying wire in a magnetic field experiences a force when the wire is not parallel to the field. The force is perpendicular to both the current and the field. Its magnitude is F = BIL when the wire is perpendicular to the field, where B is the flux density in tesla, I is the current in amperes and L is the length in metres.

For B = 0.5 T, I = 2 A and L = 0.3 m, F = 0.5 × 2 × 0.3 = 0.3 N. If the wire is at an angle, only the perpendicular component of the field contributes, so the full formula overstates the force. A motor uses a coil: the current flows in opposite directions on the two sides, so the forces are opposite and produce a turning effect. A commutator reverses the current every half turn to keep the coil rotating.

## Representations

### r1 — `physics.equation`

The force on a straight wire perpendicular to a uniform magnetic field is the product of flux density, current and length.

```text
F = BIL
```

Caption: For B = 0.5 T, I = 2 A and L = 0.3 m, the force is 0.3 N. The force is perpendicular to both the wire and the field.

### r2 — `physics.equation`

The force can be rearranged to find the current needed for a given force in a known field and length.

```text
I = F/(BL)
```

Caption: A force of 0.6 N in a 0.4 T field over 0.5 m needs I = 0.6/(0.4 × 0.5) = 3 A.

### r3 — `physics.units`

Flux density is measured in tesla, current in amperes and length in metres. The product gives newtons.

```text
B: T · I: A · L: m · F: N
```

Caption: One tesla is one newton per ampere metre. A tesla is a large unit; a strong permanent magnet may have a field of about 1 T.

### r4 — `physics.model`

Fleming's left-hand rule gives the direction of the force on a current-carrying wire. Point the first finger in the direction of the magnetic field (north to south), the second finger in the direction of the conventional current, and the thumb gives the direction of the force. The three directions are mutually perpendicular.

```text
first finger: field · second finger: current · thumb: force
```

Caption: For a wire carrying current from left to right in a field pointing away from you, the thumb points upwards. Reversing the current reverses the force; reversing the field also reverses it. The rule gives direction only; F = BIL gives the size.

## Worked examples

### w1: A 0.3 m wire carrying 2 A sits perpendicular to a uniform magnetic field of flux density 0.5 T. Calculate the force on the wire.

1. **Move:** Use F = BIL.
   - **Why:** The wire is perpendicular to the field, so the full formula applies without a sine factor.
2. **Move:** Substitute F = 0.5 T × 2 A × 0.3 m.
   - **Why:** The tesla, ampere and metre units combine to give newtons. The length is the part of the wire inside the field.
3. **Move:** F = 0.3 N.
   - **Why:** The force is perpendicular to both the current and the field. Its direction is given by Fleming's left-hand rule.

**Answer:** The force is 0.3 N.

### w2: A wire of length 0.5 m in a 0.4 T field experiences a force of 0.6 N. Calculate the current.

1. **Move:** Rearrange F = BIL to I = F/(BL).
   - **Why:** The current is the unknown, so the equation is rearranged before substituting.
2. **Move:** Substitute I = 0.6 N / (0.4 T × 0.5 m).
   - **Why:** The denominator is the force per ampere for this wire and field. Dividing the total force by it gives the current.
3. **Move:** I = 0.6 / 0.2 = 3 A.
   - **Why:** The result is in amperes. The wire must be perpendicular to the field for this value to apply.

**Answer:** The current is 3 A.

## Misconceptions taught

### m1

- **Belief:** A magnetic field exerts a force on any wire, whether or not it carries a current.
- **Why it fails:** The motor effect requires moving charge. A wire with no current has no net movement of charge, so the magnetic force on it is zero. A permanent magnet can attract iron, but that is a different effect involving alignment of domains.
- **Correction:** Check for a current. The F = BIL force acts on a current-carrying wire; a stationary charge or an unpowered wire does not experience this force in the same way.
- **Contrast:** wrong: Any wire in a magnetic field is pushed. · right: A current-carrying wire perpendicular to the field is pushed.

### m2

- **Belief:** Magnetic field lines can cross, and the force is strongest where lines are farthest apart.
- **Why it fails:** Field lines never cross, because a compass at a crossing point would have two directions at once. The field is strongest where the lines are closest together, not farthest apart. The spacing represents strength.
- **Correction:** Draw field lines so they do not cross and crowd them where the field is strong. Near a pole, the lines are dense; far away, they spread out.
- **Contrast:** wrong: Lines crossing means a stronger field. · right: Crowded lines mean a stronger field; lines never cross.

## Guided practice

### p1

- **Prompt:** A 0.2 m wire carries 3 A perpendicular to a 0.4 T field. Calculate the force.
- **Hint:** Multiply flux density, current and length.
- **Answer:** F = 0.4 × 3 × 0.2 = 0.24 N.
- **Feedback:** correct: You applied F = BIL with the perpendicular length. · incorrect: The force is 0.4 × 3 × 0.2 = 0.24 N. Adding the values would not give a force.

### p2

- **Prompt:** What happens to the force if the current is doubled?
- **Hint:** Look at the relationship between F and I in F = BIL.
- **Answer:** The force doubles, because F is directly proportional to I.
- **Feedback:** correct: You used the direct proportionality in the formula. · incorrect: F = BIL is linear in I, so doubling the current doubles the force if B and L stay the same.

### p3

- **Prompt:** Why does a current-carrying coil rotate in a magnetic field?
- **Hint:** The two sides of the coil carry current in opposite directions.
- **Answer:** The forces on the two sides are opposite, creating a turning effect; a commutator reverses the current to keep it turning.
- **Feedback:** correct: You identified the couple and the role of the commutator. · incorrect: The opposite sides experience opposite forces, which produces rotation. The commutator reverses the current every half turn so the rotation continues.

## Assessment

### a1 — `short-answer`

- **Prompt:** A 0.20 m wire carries 4 A perpendicular to a 0.25 T field. Calculate the force, giving the unit.
- **Model answer:** 0.20 N
- **Marking criteria:** Uses F = BIL. · Multiplies 0.25, 4 and 0.20 to get 0.20 N with the unit.
- **Accepted answers:** 0.20 N · 0.2 N · 0.20N · 0.2N

### a2 — `short-answer`

- **Prompt:** A 0.30 m wire in a 0.6 T field experiences a force of 0.9 N. Calculate the current, giving the unit.
- **Model answer:** 5 A
- **Marking criteria:** Rearranges F = BIL to I = F/(BL). · Divides 0.9 by (0.6 × 0.30) = 0.18 to get 5 A with the unit.
- **Accepted answers:** 5 A · 5A

### a4 — `constructed-response`

- **Prompt:** Describe the direction of the magnetic field lines around a bar magnet and explain how a compass needle aligns with the field. State why field lines never cross.
- **Model answer:** Field lines leave the north pole and enter the south pole outside the magnet. A compass needle is a small magnet, so its north pole points along the field line in the direction the field acts. Field lines never cross because a compass at a crossing would have to point in two directions at once; the field has one direction at each point.
- **Marking criteria:** States that field lines leave north and enter south outside the magnet. · Explains that the compass needle aligns with the local field direction. · Explains that crossing lines would require two field directions at one point.

### a5 — `short-answer`

- **Prompt:** A wire carries conventional current from left to right. The magnetic field points away from the viewer, into the page. Use Fleming's left-hand rule to state the direction of the force on the wire.
- **Model answer:** Vertically upwards
- **Marking criteria:** Places the first finger into the page for the field and the second finger to the right for the current. · Reads the thumb as pointing vertically upwards.
- **Accepted answers:** upwards · upward · vertically upwards · up

### a3 — `constructed-response`

- **Prompt:** Explain how a current produces a magnetic field, how an electromagnet can be made stronger, and why a motor needs a commutator.
- **Model answer:** A current is moving charge, and moving charge produces a magnetic field around it; a coil concentrates the field. An electromagnet is strengthened by increasing the current, adding turns or using a magnetic core. In a motor, the forces on opposite sides of the coil are opposite, producing rotation; the commutator reverses the current every half turn so the forces continue to turn the coil in the same direction.
- **Marking criteria:** Links current to moving charge and a magnetic field. · Names current, turns or core as ways to strengthen an electromagnet. · Explains the commutator's role in maintaining rotation.

## Transfer

### t1

- **Prompt:** A loudspeaker has a coil in a permanent magnetic field. Explain how an alternating current makes the cone vibrate, and calculate the force on a 0.02 m length of coil carrying 1.5 A in a 0.8 T field. State an assumption.
- **Why it transfers:** The lesson applies F = BIL to a straight wire and a motor. The loudspeaker uses the same force on a coil, but the current alternates, so the learner must connect the changing force direction to sound production.
- **Answer:** The alternating current reverses direction, so the force on the coil reverses, making the cone move back and forth and producing sound waves. F = BIL = 0.8 × 1.5 × 0.02 = 0.024 N. The calculation assumes the coil is perpendicular to the field, the field is uniform over the coil, and the current is at its stated value at that instant.
- **Marking:** Explains that the alternating current reverses the force direction. · Calculates 0.024 N using F = BIL. · States an assumption about the field or coil orientation.

## Retrieval

- **x1 (next-day):** Which poles attract and which repel? — answer: Unlike poles attract; like poles repel.
- **x2 (week-later):** What is the motor effect? — answer: A current-carrying wire in a magnetic field experiences a force perpendicular to both the current and the field.
- **x3 (month-later):** What does the commutator do in a motor? — answer: It reverses the current every half turn so the coil continues to rotate in the same direction.

## Summary

- Magnetic field lines leave north and enter south, and crowd where the field is strong.
- A current creates a magnetic field; a coil and core make an electromagnet.
- A current-carrying wire perpendicular to a field experiences F = BIL.
- A motor uses opposite forces on the sides of a coil, with a commutator to maintain rotation.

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

