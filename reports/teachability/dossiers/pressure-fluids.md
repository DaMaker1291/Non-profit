# Pressure & density (`pressure-fluids`)

- Subject: **physics**
- Genome stage: **2**
- Genome prereqs: `forces-basics`
- Curriculum: GCSE Physics, forces and pressure: pressure, density and pressure in fluids
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 403
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Calculate pressure as force divided by area and explain why the same force can produce very different pressures.**
   - Evidence of success: For a 600 N force over 0.02 m², the learner calculates 30,000 Pa and explains the stiletto-heel effect.
2. **Calculate the pressure at a depth in a fluid using P = ρgh.**
   - Evidence of success: For water of density 1,000 kg/m³ at 5 m depth, the learner calculates 49,000 Pa.
3. **Use the hydraulic principle to find a force or area in a simple hydraulic system.**
   - Evidence of success: The learner uses equal pressure to find the output force when a small piston and a larger piston have known areas.

## Declared prior knowledge and check

Concept ids: `forces-basics`

- **d1:** What is the weight of a 10 kg mass where g = 9.8 N/kg?
  - Expected answer: W = mg = 10 × 9.8 = 98 N. Weight is a force, not a mass.
  - Targets: forces-basics
- **d2:** What is the difference between mass and weight?
  - Expected answer: Mass is the amount of matter, measured in kilograms; weight is the gravitational force on that mass, measured in newtons and equal to mg.
  - Targets: forces-basics

## Introduction

**Hook:** A stiletto heel and a flat shoe can exert the same force on a floor, but the heel dents wood while the flat shoe does not. The difference is the area over which the force is spread. In a fluid, pressure grows with depth: a dam must be thicker at the bottom because the water pressure there is greater. Hydraulic brakes use the same principle to multiply a small force into a large one.

**Why it matters:** Pressure links force to area, and in fluids it links depth to density. The two formulas look different but share the same idea: force spread over an area. P = F/A is direct; P = ρgh comes from the weight of the fluid column above a point. Hydraulics uses equal pressure at the same height to trade force for area. This lesson keeps the area and depth dependencies separate and checks the units at each step. Two definitions are built here rather than assumed: pressure is force per unit area, and density is mass per unit volume. If either is new, the first explanation section builds it from force, area and mass before the formulas are used.

## Explanation

### Pressure is force spread over area

Pressure is P = F/A, measured in pascals. One pascal is one newton per square metre. A 600 N person standing on a 0.02 m² heel exerts 30,000 Pa; the same person on a 0.2 m² flat sole exerts 3,000 Pa. The force is the same, but the smaller area concentrates it. This is why sharp knives cut and wide tyres float on soft ground.

The force in P = F/A is the component perpendicular to the surface. A force parallel to the surface produces shear, not pressure in this sense. The area is the contact area, not the total surface area of the object. The model assumes the force is evenly distributed; a real contact may have high-pressure points, which is why a rough surface can scratch even when the average pressure is low.

### Pressure in a fluid increases with depth

In a static fluid, the pressure at depth h is P = ρgh, where ρ is the density and g is the gravitational field strength. The pressure comes from the weight of the fluid column above the point. For water with ρ = 1,000 kg/m³ at 5 m, P = 1,000 × 9.8 × 5 = 49,000 Pa. This is the pressure due to the water alone; the total pressure also includes atmospheric pressure at the surface.

The pressure acts equally in all directions at a given depth, which is why a diver feels it on the ears and why a hole in a container sprays water sideways as well as downwards. The model assumes the fluid is incompressible and its density is constant. Water is nearly incompressible at ordinary pressures; a gas is not, so P = ρgh is a poor approximation for a tall column of gas.

### Hydraulics uses equal pressure to multiply force

In a sealed hydraulic system, the pressure applied at one piston is transmitted to the other. If the second piston has a larger area, the force on it is larger: F₂ = F₁ × A₂/A₁. A 20 N force on a 0.01 m² piston produces 2,000 Pa; applied to a 0.05 m² piston, that pressure gives 100 N. The force is multiplied, but the smaller piston must move farther, so the work done is the same in an ideal system.

The model assumes the fluid is incompressible, the system is sealed and friction is negligible. Real hydraulic fluid leaks, hoses expand and friction loses energy, so the output force is somewhat less than the ideal prediction. The multiplication of force is not free energy; it is a trade of distance for force.

## Representations

### r1 — `physics.equation`

Pressure is the force perpendicular to a surface divided by the contact area.

```text
P = F/A
```

Caption: A 600 N force on 0.02 m² gives 30,000 Pa. The same force on 0.2 m² gives 3,000 Pa, so the larger area lowers the pressure.

### r2 — `physics.equation`

The pressure due to a fluid column depends on density, gravitational field strength and depth.

```text
P = ρgh
```

Caption: Water of density 1,000 kg/m³ at 5 m gives 49,000 Pa. Doubling the depth doubles this pressure because the column is twice as tall.

### r3 — `physics.units`

Pressure is measured in pascals, force in newtons, area in square metres, density in kilograms per cubic metre and depth in metres.

```text
P: Pa · F: N · A: m² · ρ: kg/m³ · h: m
```

Caption: One pascal is one newton per square metre. Multiplying kilograms per cubic metre by metres per second squared by metres also gives newtons per square metre.

## Worked examples

### w1: A force of 600 N acts on an area of 0.02 m². Calculate the pressure.

1. **Move:** Use P = F/A.
   - **Why:** Pressure is force divided by the contact area. The force must be perpendicular to the surface.
2. **Move:** Substitute P = 600 N / 0.02 m².
   - **Why:** Newtons divided by square metres give pascals. The area is small, so the pressure will be large.
3. **Move:** P = 30,000 Pa.
   - **Why:** The same force over a larger area would give a smaller pressure. The pascal is the unit of pressure.

**Answer:** The pressure is 30,000 Pa.

### w2: Calculate the pressure due to water at a depth of 5 m. The density of water is 1,000 kg/m³ and g = 9.8 N/kg.

1. **Move:** Use P = ρgh.
   - **Why:** The pressure comes from the weight of the water column above the point. Density, field strength and depth are the three factors.
2. **Move:** Substitute P = 1,000 kg/m³ × 9.8 N/kg × 5 m.
   - **Why:** The units combine to give newtons per square metre, which is pascals.
3. **Move:** P = 49,000 Pa.
   - **Why:** This is the gauge pressure due to the water. The total pressure would also include atmospheric pressure at the surface.

**Answer:** The pressure due to the water is 49,000 Pa.

## Misconceptions taught

### m1

- **Belief:** Pressure depends only on the force, so a larger force always means a larger pressure.
- **Why it fails:** Pressure is force divided by area. A large force spread over a very large area can produce a smaller pressure than a small force concentrated on a tiny area. The area is part of the definition.
- **Correction:** Compare both force and area. Use P = F/A and check whether the area changed as well as the force.
- **Contrast:** wrong: The larger force always gives the larger pressure. · right: Pressure depends on force per unit area; the area can reverse the comparison.

### m2

- **Belief:** The pressure at a depth depends on the total volume of water in the container.
- **Why it fails:** The pressure at a depth depends on the height of the fluid column above it, not on the total volume. A narrow tube and a wide tank filled to the same height have the same pressure at the bottom, because the weight per unit area is the same.
- **Correction:** Use P = ρgh and identify the vertical depth. The shape and total volume do not enter the formula for a static fluid of uniform density.
- **Contrast:** wrong: A wider tank has more pressure at the same depth because it holds more water. · right: The pressure at the same depth is the same; only the depth, density and g matter.

## Guided practice

### p1

- **Prompt:** A force of 200 N acts on an area of 0.5 m². Calculate the pressure.
- **Hint:** Divide the force in newtons by the area in square metres.
- **Answer:** P = 200/0.5 = 400 Pa.
- **Feedback:** correct: You divided force by area and kept the pascal unit. · incorrect: Pressure is 200/0.5 = 400 Pa. Multiplying would give a force times area, not a pressure.

### p2

- **Prompt:** Calculate the pressure due to water at a depth of 2 m. Use ρ = 1,000 kg/m³ and g = 9.8 N/kg.
- **Hint:** Multiply density, gravitational field strength and depth.
- **Answer:** P = 1,000 × 9.8 × 2 = 19,600 Pa.
- **Feedback:** correct: You applied P = ρgh with the depth in metres. · incorrect: The pressure is 1,000 × 9.8 × 2 = 19,600 Pa. Using the volume instead of the depth would be wrong.

### p3

- **Prompt:** In a hydraulic system, a 30 N force acts on a 0.01 m² piston. What force acts on a 0.06 m² piston?
- **Hint:** Find the pressure first, then multiply by the larger area.
- **Answer:** P = 3,000 Pa, so F = 3,000 × 0.06 = 180 N.
- **Feedback:** correct: You used equal pressure and the larger area to multiply the force. · incorrect: The pressure is 30/0.01 = 3,000 Pa. On 0.06 m², the force is 180 N, not 30 N.

## Assessment

### a1 — `short-answer`

- **Prompt:** A force of 480 N acts on an area of 0.04 m². Calculate the pressure.
- **Model answer:** 12,000 Pa
- **Marking criteria:** Uses P = F/A with the perpendicular force and contact area. · Divides 480 by 0.04 to get 12,000 Pa.
- **Accepted answers:** 12,000 Pa · 12000 Pa · 12 kPa · 12000

### a2 — `short-answer`

- **Prompt:** Calculate the pressure due to water at 3.5 m depth. Use ρ = 1,000 kg/m³ and g = 9.8 N/kg.
- **Model answer:** 34,300 Pa
- **Marking criteria:** Uses P = ρgh with the vertical depth, not the volume. · Multiplies 1,000, 9.8 and 3.5 to get 34,300 Pa.
- **Accepted answers:** 34,300 Pa · 34300 Pa · 34.3 kPa · 34300

### a3 — `constructed-response`

- **Prompt:** Explain why a stiletto heel can dent a floor while a flat shoe does not, and why the pressure at the bottom of a dam depends on depth rather than on the total volume of water.
- **Model answer:** The heel and the flat shoe may exert the same force, but the heel has a much smaller contact area, so P = F/A is much larger. In a static fluid, the pressure at a depth comes from the weight of the column above that point; it depends on density, g and depth, not on the total volume or the shape of the container. A narrow tube and a wide tank at the same depth have the same pressure at the bottom.
- **Marking criteria:** Uses P = F/A to compare the heel and the flat shoe. · Explains that fluid pressure depends on the weight of the column above. · States that depth, density and g determine the pressure, not total volume.

### a4 — `short-answer`

- **Prompt:** A hydraulic system has an input piston of area 0.005 m² and an output piston of area 0.15 m². A force of 60 N is applied to the input. Find the output force.
- **Model answer:** 1,800 N
- **Marking criteria:** Finds the transmitted pressure as 60/0.005 = 12,000 Pa. · Multiplies by 0.15 m² to get 1,800 N, using equal pressure.
- **Accepted answers:** 1,800 N · 1800 N · 1.8 kN · 1800

## Transfer

### t1

- **Prompt:** A hydraulic car lift has an input piston of area 0.002 m² and an output piston of area 0.08 m². A force of 150 N is applied to the input. Find the output force and the distance the output piston moves if the input piston moves 0.4 m. State an assumption.
- **Why it transfers:** The lesson applies equal pressure in a simple hydraulic system. The car lift adds a distance calculation, so the learner must connect force multiplication to the conservation of work and see that the larger force moves a shorter distance.
- **Answer:** Input pressure = 150 N / 0.002 m² = 75,000 Pa. Output force = 75,000 × 0.08 = 6,000 N. The work input is 150 N × 0.4 m = 60 J, so in an ideal system the output distance is 60 J / 6,000 N = 0.01 m. The calculation assumes an incompressible fluid, a sealed system and no friction or energy losses.
- **Marking:** Finds the input pressure as 75,000 Pa. · Multiplies by the output area to get 6,000 N. · Uses work conservation to get 0.01 m and states an assumption.

## Retrieval

- **x1 (next-day):** What is pressure, and what is its unit? — answer: Force per unit area, measured in pascals; one pascal is one newton per square metre.
- **x2 (week-later):** How does pressure in a fluid change with depth? — answer: It increases with depth according to P = ρgh, because the weight of fluid above increases.
- **x3 (month-later):** Why can a hydraulic system multiply force? — answer: Equal pressure acting on a larger area produces a larger force; the smaller piston moves farther to conserve work.

## Summary

- Pressure is force per unit area, measured in pascals.
- The same force produces a larger pressure over a smaller contact area.
- In a static fluid, pressure increases with depth according to P = ρgh.
- Hydraulic systems transmit equal pressure and trade distance for force.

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

