# Atomic structure (`atoms-nucleus`)

- Subject: **physics**
- Genome stage: **2**
- Genome prereqs: `electricity-circuits`
- Curriculum: GCSE Physics, atomic structure: the nuclear model, atomic number, mass number and isotopes
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 458
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Describe the nuclear model of the atom and the charges and relative masses of protons, neutrons and electrons.**
   - Evidence of success: The learner states that the nucleus contains protons and neutrons, that electrons occupy shells, and that the atom is mostly empty space.
2. **Use atomic number and mass number to find the numbers of protons, neutrons and electrons.**
   - Evidence of success: For carbon-14, the learner identifies 6 protons, 8 neutrons and 6 electrons.
3. **Explain what isotopes are and why they have the same chemical properties but different masses.**
   - Evidence of success: The learner describes isotopes as atoms of the same element with different neutron numbers and gives an example.

## Declared prior knowledge and check

Concept ids: `electricity-circuits`

- **d1:** What is electric current?
  - Expected answer: The rate of flow of electric charge, measured in amperes.
  - Targets: electricity-circuits
- **d2:** What is the unit of electric charge, and what does a current of 2 A mean?
  - Expected answer: Charge is measured in coulombs; 2 A means 2 coulombs of charge pass a point each second.
  - Targets: electricity-circuits

## Introduction

**Hook:** Most of an atom is empty space. A nucleus about a hundred thousand times smaller than the atom contains almost all its mass. The number of protons fixes the element; the number of neutrons can vary without changing the element. That is why carbon-12 and carbon-14 are both carbon but have different masses and different stability.

**Why it matters:** The nuclear model is a story of evidence, not a diagram to memorise. Rutherford's gold-foil experiment showed that positive charge and mass are concentrated in a tiny nucleus, because most alpha particles passed straight through while a few bounced back. Atomic number and mass number are bookkeeping on that model. Isotopes follow from varying the neutron count, and they explain why relative atomic masses are not whole numbers.

## Explanation

### The nucleus and the shells

Start with the particles, because the rest of the lesson uses their charges. A proton has charge +1, a neutron has no charge, and an electron has charge −1. An atom is neutral when its numbers of protons and electrons are equal. These charges are the bridge from the current and charge you met in circuits to the nuclear model; if they are new, learn them here before using the diagnostic check.

An atom has a tiny, dense nucleus made of protons and neutrons, surrounded by electrons in shells. The nucleus is positively charged because of the protons; the neutrons add mass but no charge. Electrons are negatively charged and occupy most of the atom's volume, but contribute very little to its mass. The positive charge of the protons is balanced by an equal number of electrons in a neutral atom.

The nuclear model replaced earlier models because of scattering evidence. In the gold-foil experiment, most alpha particles passed through, some were deflected and a few bounced back. That pattern is consistent with a small, dense, positive nucleus and mostly empty space, not with a uniformly spread positive charge. The model is an idealisation: it ignores the internal structure of protons and neutrons and treats the nucleus as a cluster of particles.

### Atomic number and mass number

The atomic number Z is the number of protons. It identifies the element: every carbon atom has 6 protons, and changing the proton number changes the element. The mass number A is the total number of protons and neutrons. The neutron number is A − Z. For carbon-14, Z = 6 and A = 14, so there are 6 protons, 8 neutrons and, in a neutral atom, 6 electrons.

The notation for a nuclide places the mass number as a superscript and the atomic number as a subscript before the symbol, as in carbon-14 or uranium-238. The mass number is not the same as the relative atomic mass on the periodic table, which is a weighted average over the naturally occurring isotopes. A single atom has an integer mass number; a sample has an average.

### Isotopes and why they matter

Isotopes are atoms of the same element with different numbers of neutrons. They have the same electron configuration, so their chemical properties are nearly identical, but their masses and nuclear stability differ. Carbon-12 and carbon-14 both form the same compounds; carbon-14 is radioactive and decays, which is why it is used for dating.

The relative atomic mass of an element is the weighted mean of its isotopes' masses, weighted by their abundances. Chlorine's two main isotopes, chlorine-35 and chlorine-37, give an average near 35.5. The model assumes the isotopes are simply mixed and that chemical behaviour is unaffected by the mass difference; small kinetic isotope effects exist but are usually neglected at this level.

## Representations

### r1 — `physics.equation`

The mass number is the number of protons plus the number of neutrons. The neutron number is the mass number minus the atomic number.

```text
A = Z + N; N = A − Z
```

Caption: For carbon-14, Z = 6 and A = 14, so N = 8. The atom has 6 protons, 8 neutrons and 6 electrons when neutral.

### r2 — `physics.equation`

The charge of a nucleus is the number of protons times the elementary charge. A neutral atom has an equal number of electrons.

```text
nuclear charge = +Ze; neutral atom: electrons = Z
```

Caption: Carbon has Z = 6, so its nucleus has charge +6e and a neutral carbon atom has 6 electrons.

### r3 — `physics.units`

Proton and neutron numbers are counts, not lengths or masses. Atomic masses are often quoted in atomic mass units, while the kilogram is the SI unit.

```text
Z, N, A: counts · mass: u or kg · charge: C
```

Caption: A count has no unit. The mass number 14 means 14 nucleons, not 14 kilograms or 14 atomic mass units exactly, because binding energy changes the mass slightly.

## Worked examples

### w1: A neutral carbon-14 atom has atomic number 6 and mass number 14. Find its numbers of protons, neutrons and electrons.

1. **Move:** The atomic number gives the protons: Z = 6.
   - **Why:** The atomic number is defined as the number of protons, and it fixes the element as carbon.
2. **Move:** Neutrons = A − Z = 14 − 6 = 8.
   - **Why:** The mass number counts protons plus neutrons, so subtracting the protons leaves the neutrons.
3. **Move:** A neutral atom has electrons equal to protons, so 6 electrons.
   - **Why:** The positive and negative charges must balance for the atom to be neutral. An ion would have a different electron count.

**Answer:** Carbon-14 has 6 protons, 8 neutrons and 6 electrons.

### w2: A uranium-238 nucleus has atomic number 92 and mass number 238. Find its proton and neutron numbers.

1. **Move:** Protons = atomic number = 92.
   - **Why:** The atomic number identifies uranium and counts its protons.
2. **Move:** Neutrons = mass number − atomic number = 238 − 92 = 146.
   - **Why:** The mass number includes both protons and neutrons. Subtracting the protons isolates the neutrons.
3. **Move:** The nucleus has 92 protons and 146 neutrons, for 238 nucleons in total.
   - **Why:** The total nucleon count matches the mass number, which is a check on the subtraction.

**Answer:** Uranium-238 has 92 protons and 146 neutrons.

## Misconceptions taught

### m1

- **Belief:** The mass number is the same as the relative atomic mass on the periodic table.
- **Why it fails:** The mass number is an integer count of nucleons in one atom. The relative atomic mass is a weighted average of the isotopes in a natural sample and is often not a whole number. For chlorine, the mass number of an atom may be 35 or 37, while the relative atomic mass is about 35.5.
- **Correction:** Distinguish a single atom from a sample. Use the mass number for one nuclide; use the weighted average for an element's natural abundance.
- **Contrast:** wrong: Chlorine's mass number is 35.5. · right: A chlorine-35 atom has mass number 35; the relative atomic mass of the mixture is about 35.5.

### m2

- **Belief:** Isotopes have different chemical properties because they have different masses.
- **Why it fails:** Chemical properties are determined mainly by the electron arrangement, which is the same for isotopes of the same element because the proton number is the same. The mass difference affects physical properties and nuclear stability, but not the basic bonding behaviour.
- **Correction:** Compare the electron configurations. Isotopes of an element have the same number of electrons in the same shells, so they form the same compounds.
- **Contrast:** wrong: Carbon-14 behaves chemically like a different element. · right: Carbon-14 has the same chemistry as carbon-12 but a different mass and nuclear stability.

## Guided practice

### p1

- **Prompt:** An atom has 11 protons and 12 neutrons. What is its mass number?
- **Hint:** Add the proton and neutron counts.
- **Answer:** A = 11 + 12 = 23.
- **Feedback:** correct: You added the nucleon counts to get the mass number. · incorrect: The mass number counts both protons and neutrons, so it is 23, not 11 or 12.

### p2

- **Prompt:** An atom has atomic number 17 and mass number 35. How many neutrons does it have?
- **Hint:** Subtract the atomic number from the mass number.
- **Answer:** 35 − 17 = 18 neutrons.
- **Feedback:** correct: You subtracted the protons from the total nucleons. · incorrect: Neutrons = 35 − 17 = 18. Adding would give the nucleon total, not the neutron count.

### p3

- **Prompt:** Why are atoms mostly empty space?
- **Hint:** Compare the size of the nucleus with the size of the whole atom.
- **Answer:** The nucleus is tiny compared with the atom, and the electrons occupy the much larger region outside it.
- **Feedback:** correct: You used the relative sizes of the nucleus and the atom. · incorrect: The nucleus is about a hundred thousand times smaller than the atom, so most of the atom's volume contains no nucleus.

## Assessment

### a1 — `short-answer`

- **Prompt:** A nitrogen-15 atom has atomic number 7 and mass number 15. How many protons does it have?
- **Model answer:** 7 protons
- **Marking criteria:** Uses the atomic number, not the mass number. · States 7 protons.
- **Accepted answers:** 7 · 7 protons · seven

### a2 — `short-answer`

- **Prompt:** A nitrogen-15 atom has atomic number 7 and mass number 15. How many neutrons does it have?
- **Model answer:** 8 neutrons
- **Marking criteria:** Subtracts the atomic number 7 from the mass number 15. · States 8 neutrons.
- **Accepted answers:** 8 · 8 neutrons · eight

### a3 — `constructed-response`

- **Prompt:** Explain how the gold-foil experiment supports the nuclear model, and why isotopes of an element have the same chemical properties.
- **Model answer:** Most alpha particles passed straight through the gold foil, some were deflected and a few bounced back. This is consistent with a tiny, dense, positively charged nucleus and mostly empty space. Isotopes have the same number of protons and therefore the same electron arrangement, so their chemical properties are the same; they differ in neutron number, which changes mass and nuclear stability but not the basic bonding.
- **Marking criteria:** Describes the scattering pattern of most, some and few alpha particles. · Connects the pattern to a small dense positive nucleus. · Explains that isotopes share an electron arrangement and differ in neutrons.

### a4 — `short-answer`

- **Prompt:** A sample of chlorine is 75% chlorine-35 and 25% chlorine-37. Calculate its relative atomic mass.
- **Model answer:** 35.5
- **Marking criteria:** Multiplies each isotope mass by its fractional abundance: 0.75 × 35 and 0.25 × 37. · Adds the contributions to get 35.5.
- **Accepted answers:** 35.5 · 35.5 u · 35.5 amu

## Transfer

### t1

- **Prompt:** A sample of magnesium contains 79% magnesium-24, 10% magnesium-25 and 11% magnesium-26. Calculate its relative atomic mass and explain why the answer is not a whole number. State an assumption.
- **Why it transfers:** The lesson counts nucleons in a single atom. The sample calculation moves from one atom to a weighted mixture, so the learner must use abundances and interpret an average rather than a count.
- **Answer:** Relative atomic mass = 0.79 × 24 + 0.10 × 25 + 0.11 × 26 = 18.96 + 2.50 + 2.86 = 24.32. The answer is not a whole number because it is a weighted average over atoms with different mass numbers. The calculation assumes the quoted percentages are accurate and that no other isotopes contribute significantly.
- **Marking:** Multiplies each mass number by its fractional abundance. · Adds the contributions to get about 24.3. · Explains the average and states an assumption about the abundances.

## Retrieval

- **x1 (next-day):** What does the atomic number represent? — answer: The number of protons in the nucleus; it identifies the element.
- **x2 (week-later):** What does the mass number represent? — answer: The total number of protons and neutrons in the nucleus.
- **x3 (month-later):** What are isotopes? — answer: Atoms of the same element with the same proton number but different neutron numbers.

## Summary

- The nucleus contains protons and neutrons and is tiny compared with the atom.
- Atomic number counts protons; mass number counts protons plus neutrons.
- A neutral atom has electrons equal to its protons.
- Isotopes differ in neutrons, so they have different masses but the same chemistry.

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

