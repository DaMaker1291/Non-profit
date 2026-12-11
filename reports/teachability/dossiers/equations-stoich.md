# Chemical equations (`equations-stoich`)

- Subject: **chemistry**
- Genome stage: **2**
- Genome prereqs: `atoms-elements`, `linear-equations`
- Curriculum: GCSE Chemistry, quantitative chemistry: chemical equations and the mole
- Declared level: Key Stage 3 to GCSE
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 430
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Balance a symbol equation by changing coefficients only, and explain why a subscript may never be changed.**
   - Evidence of success: Given propane burning, the learner writes C₃H₈ + 5O₂ → 3CO₂ + 4H₂O and says that changing H₂O to H₂O₂ would have invented a different substance rather than balanced the same reaction.
2. **Read a balanced equation as a ratio of amounts in moles, not as a recipe in grams.**
   - Evidence of success: The learner states that two moles of hydrogen produce two moles of water, and that the ratio is two to two regardless of how many grams are used.
3. **Calculate the mass of a product from the mass of a reactant using relative formula mass and the mole ratio.**
   - Evidence of success: From 4.4 g of propane the learner finds 0.1 mol, scales to 0.4 mol of water by the ratio, and answers 7.2 g rather than 4.4 g doubled.

## Declared prior knowledge and check

Concept ids: `atoms-elements`, `linear-equations`

- **d1:** In a chemical reaction, what happens to the atoms?
  - Expected answer: They are rearranged into new combinations. No atom is created or destroyed, which is why the number of each element must match on both sides of an equation.
  - Targets: atoms-elements
- **d2:** Solve 3x = 12 for x, and say what you did to both sides.
  - Expected answer: x = 4, because both sides were divided by three.
  - Targets: linear-equations

## Introduction

**Hook:** A gas hob burns methane with a clean blue flame. A faulty boiler burns the same methane with a yellow flame and produces a gas that kills people in their sleep. Same fuel, same air supply in principle — and a different product, because the amount of oxygen that actually reached the flame changed.

**Why it matters:** Chemistry's central bookkeeping claim is that atoms are never created or destroyed in a reaction, only rearranged. That claim is what an equation has to record. Once the record is correct, it also tells you how much of each substance is needed and produced — which is how a factory, a boiler or a lung knows whether it has enough oxygen.

## Explanation

### An equation is a conservation statement, not a description

A balanced symbol equation records that the same atoms appear before and after a reaction, in the same numbers, arranged differently. Methane burning is written CH₄ plus two O₂ giving CO₂ plus two H₂O. One carbon, four hydrogen and four oxygen appear on each side; the only thing that changed is which atoms are joined to which.

That is why an equation can be checked without knowing anything about the reaction's mechanism. Count each element on both sides. If a count differs, the equation describes a process that would create or destroy matter, and no such process exists.

### Coefficients change the amount; subscripts change the substance

The number written in front of a formula is a coefficient, and it multiplies the whole species: two O₂ means four oxygen atoms. The small number inside a formula is a subscript, and it is part of the substance's identity. H₂O is water; H₂O₂ is hydrogen peroxide, a bleach. Changing a subscript to make the counts match does not balance the reaction — it answers a question nobody asked, about a different chemical.

So the only permitted move is to place or change coefficients until every element's count matches. This is algebra with atoms: you are finding whole-number multipliers, and the smallest whole-number set is the conventional answer.

### A balanced equation is a ratio of amounts

The coefficients do not only balance atoms; they state the ratio in which particles react. Two H₂ plus one O₂ giving two H₂O means two molecules of hydrogen react with one molecule of oxygen to make two molecules of water, and — scaled up by Avogadro's number — two moles react with one mole to make two moles.

The ratio is about amounts, not masses. One mole of oxygen molecules has a mass of thirty-two grams while one mole of hydrogen molecules has a mass of two grams, so the mass ratio is nothing like the mole ratio. Confusing the two is the most common quantitative error in the subject.

### Mass, moles and the bridge between them

A mole is Avogadro's number of particles, and its mass in grams is the relative formula mass. So the bridge from a mass to an amount is: moles equal mass divided by relative formula mass. From there the equation's ratio takes you to the amount of another substance, and multiplying by that substance's relative formula mass returns you to grams.

Every quantitative calculation in this topic is that same three-step journey. What changes is only the numbers. Writing the three steps down before substituting keeps the units honest and makes a wrong answer visible: if you have not divided by a relative formula mass at some point, you are still holding grams where the ratio needs moles.

## Representations

### r1 — `chemistry.equation`

Methane burning completely in oxygen. One carbon, four hydrogen and four oxygen on each side.

```text
CH₄ + 2O₂ → CO₂ + 2H₂O
```

Caption: The coefficients are the amounts. Changing the two in front of O₂ would leave oxygen unaccounted for; changing the subscript in H₂O would produce hydrogen peroxide instead of water.

### r2 — `chemistry.equation`

Propane burning completely. The coefficients are found by balancing carbon, then hydrogen, then oxygen last.

```text
C₃H₈ + 5O₂ → 3CO₂ + 4H₂O
```

Caption: Carbon forces three CO₂, hydrogen forces four H₂O, and oxygen is left to be counted: three times two plus four times one is ten oxygen atoms, which is five O₂ molecules.

### r3 — `chemistry.particle-model`

The same reaction drawn as particles: one methane molecule and two oxygen molecules on the left; one carbon dioxide and two water molecules on the right. Every atom on the left can be traced to its place on the right.

```text
1 CH₄ + 2 O₂ → 1 CO₂ + 2 H₂O (particle counts)
```

Caption: Nothing is created and nothing disappears; the atoms are rearranged. This is the picture the symbol equation is compressing into one line.

### r4 — `chemistry.calculation`

The three-step journey from a mass of one substance to a mass of another.

```text
n = m / Mᵣ  →  ratio from the balanced equation  →  m = n × Mᵣ
```

Caption: Divide by relative formula mass to reach moles, apply the equation's ratio, multiply by the other relative formula mass to return to grams. Skipping the first step is the error this caption exists to prevent.

## Worked examples

### w1: Balance the equation for propane burning: C₃H₈ + O₂ → CO₂ + H₂O.

1. **Move:** Balance carbon first: three carbons on the left need three CO₂ on the right.
   - **Why:** Carbon appears in only one product, so its coefficient can be fixed without affecting anything else. Starting with an element that appears in several places makes every later step provisional.
2. **Move:** Balance hydrogen next: eight hydrogens on the left need four H₂O, because each water molecule has two.
   - **Why:** Four water molecules hold eight hydrogen atoms. Hydrogen also appears in only one product, so this coefficient is now fixed too.
3. **Move:** Count oxygen last: three CO₂ hold six oxygen atoms and four H₂O hold four, so ten are needed, which is five O₂.
   - **Why:** Oxygen appears in both products, so it can only be counted once the other coefficients are settled. Five O₂ supplies ten atoms, which matches the right-hand side exactly.

**Answer:** C₃H₈ + 5O₂ → 3CO₂ + 4H₂O

### w2: What mass of water is produced when 4.4 g of propane burns completely? The relative formula mass of propane is 44 and of water is 18.

1. **Move:** Convert the mass of propane to moles: 4.4 divided by 44 is 0.1 mol.
   - **Why:** The equation's ratio is a ratio of amounts, not of grams, so the first job is always to reach moles. Dividing by the relative formula mass is the only route from grams.
2. **Move:** Use the ratio from the balanced equation: one mole of propane gives four moles of water, so 0.1 mol gives 0.4 mol.
   - **Why:** The coefficient of water is four and of propane is one, so every mole of propane produces four moles of water. The ratio is independent of how much you start with.
3. **Move:** Convert back to mass: 0.4 mol times 18 is 7.2 g.
   - **Why:** Moles times relative formula mass gives grams. Multiplying the original 4.4 g by four would have been wrong, because four is a ratio of amounts and water molecules are lighter than propane molecules.

**Answer:** 7.2 g of water

## Misconceptions taught

### m1

- **Belief:** You balance an equation by changing the small numbers inside the formulas.
- **Why it fails:** A subscript is part of the substance's identity. Turning H₂O into H₂O₂ balances the hydrogen count and simultaneously stops describing water: hydrogen peroxide is a different compound with different properties. The equation would be balanced and false.
- **Correction:** Balance with coefficients in front of complete formulas. The formula is fixed by the substance; only how many of it you have is yours to choose.
- **Contrast:** wrong: CH₄ + O₂ → CO₂ + H₂O₂ (balanced by editing a subscript) · right: CH₄ + 2O₂ → CO₂ + 2H₂O (balanced with coefficients)

### m2

- **Belief:** The equation is balanced if there are the same number of molecules on each side.
- **Why it fails:** Counting molecules is not counting atoms. One molecule of propane and five of oxygen make eight product molecules, yet the atom counts balance. The reverse error is just as easy: equal molecule counts can hide unequal atom counts, because molecules differ in size.
- **Correction:** Count each element separately on both sides. The check is per element, never per species.
- **Contrast:** wrong: one molecule each side, so it balances · right: one carbon, four hydrogen and four oxygen on each side, so it balances

### m3

- **Belief:** The coefficients are masses, so 4.4 g of propane gives four times as much water.
- **Why it fails:** The coefficients count particles, and different particles have different masses. Four moles of water have a mass of seventy-two grams while one mole of propane has a mass of forty-four, so the mass ratio is not four to one. Treating a mole ratio as a mass ratio gives an answer with the wrong size and the wrong units.
- **Correction:** Convert to moles first, apply the ratio, then convert back to mass. The three steps are not optional; each one changes the currency you are holding.
- **Contrast:** wrong: 4.4 g × 4 = 17.6 g of water · right: 4.4 g → 0.1 mol → 0.4 mol → 7.2 g of water

## Guided practice

### p1

- **Prompt:** Balance: H₂ + O₂ → H₂O.
- **Hint:** Count the oxygen atoms on the left first: there are two in one O₂ molecule, so the right-hand side needs to supply two as well.
- **Answer:** 2H₂ + O₂ → 2H₂O
- **Feedback:** correct: Two water molecules account for both oxygen atoms, and four hydrogen atoms on the right are matched by two H₂ on the left. · incorrect: If you wrote H₂ + O₂ → H₂O, the oxygen count is two on the left and one on the right. Only coefficients may change.

### p2

- **Prompt:** How many moles of water are produced when 4 mol of hydrogen burns in excess oxygen?
- **Hint:** Use the balanced equation 2H₂ + O₂ → 2H₂O and compare the coefficients of hydrogen and water.
- **Answer:** 4 mol of water
- **Feedback:** correct: The coefficients of hydrogen and water are both two, so the ratio is one to one and four moles give four moles. · incorrect: If you answered eight, you multiplied by the coefficient instead of using the ratio. The coefficient tells you the proportion, not a multiplier to apply twice.

### p3

- **Prompt:** What mass of carbon dioxide is produced when 12 g of carbon burns completely? The relative formula mass of carbon dioxide is 44.
- **Hint:** Carbon is 12 g per mole. Find the moles of carbon, then use C + O₂ → CO₂ for the ratio.
- **Answer:** 44 g of carbon dioxide
- **Feedback:** correct: Twelve grams of carbon is one mole, the ratio is one to one, and one mole of carbon dioxide has a mass of forty-four grams. · incorrect: Check whether you added the mass of oxygen to the mass of carbon by accident and then also multiplied. The route is grams to moles, ratio, moles to grams.

## Assessment

### a1 — `constructed-response`

- **Prompt:** A learner balances methane burning as CH₄ + O₂ → CO₂ + H₂O₂. Explain why this is not a correct balanced equation, even though the hydrogen and oxygen counts now match.
- **Model answer:** Changing the subscript in water turns it into hydrogen peroxide, which is a different substance. Balancing must not change which chemicals are present, so the formula has to stay H₂O and the coefficient in front of it must be increased to two instead. The corrected equation is CH₄ + 2O₂ → CO₂ + 2H₂O.
- **Marking criteria:** States that a subscript is part of the substance's identity and H₂O₂ is a different compound. · States that only coefficients may be changed when balancing. · Gives the correct balanced equation with the coefficient two in front of H₂O and O₂.

### a2 — `short-answer`

- **Prompt:** 8.8 g of propane burns completely. What mass of carbon dioxide is produced? The relative formula mass of propane is 44 and of carbon dioxide is 44.
- **Model answer:** 8.8 g of propane is 0.2 mol. The equation C₃H₈ + 5O₂ → 3CO₂ + 4H₂O gives three moles of carbon dioxide per mole of propane, so 0.6 mol of carbon dioxide is produced. At 44 g per mole that is 26.4 g.
- **Marking criteria:** Converts the mass of propane to moles by dividing by 44. · Uses the coefficient ratio of three to one from the balanced equation. · Converts the moles of carbon dioxide back to a mass and states the unit.
- **Accepted answers:** 26.4 g · 26.4g · 26.40 g · 26.40g · 8.8 g of propane is 0.2 mol. The equation C₃H₈ + 5O₂ → 3CO₂ + 4H₂O gives three moles of carbon dioxide per mole of propane, so 0.6 mol of carbon dioxide is produced. At 44 g per mole that is 26.4 g.

## Transfer

### t1

- **Prompt:** In a poorly ventilated room a heater burns methane with a limited supply of air, producing carbon monoxide and water rather than carbon dioxide and water. Write a balanced equation for the incomplete combustion of methane to carbon monoxide, and explain why the same fuel can give two different products.
- **Why it transfers:** The learner must construct an equation for a reaction not shown in the lesson, and explain a change of product in terms of a changed reactant amount. It is the same conservation reasoning applied to an unfamiliar case, which is exactly what combustion safety requires.
- **Answer:** 2CH₄ + 3O₂ → 2CO + 4H₂O. With less oxygen available, each carbon can only reach carbon monoxide rather than carbon dioxide, so the products differ while the atoms are still conserved.
- **Marking:** Gives a balanced equation with the same number of each element on both sides. · States that the products depend on how much oxygen is available. · Explains the difference in terms of the oxygen supply, not in terms of the fuel changing.

## Retrieval

- **x1 (next-day):** Balance: Fe + O₂ → Fe₂O₃. — answer: 4Fe + 3O₂ → 2Fe₂O₃
- **x2 (week-later):** Explain why the coefficients in a balanced equation cannot be used as a mass ratio. — answer: They count particles or moles, and different particles have different masses, so the mass ratio differs from the mole ratio unless the substances happen to have equal relative formula mass.
- **x3 (month-later):** 24 g of magnesium burns in oxygen. What mass of magnesium oxide forms? Magnesium is 24 and magnesium oxide is 40. — answer: One mole of magnesium gives one mole of magnesium oxide, so 40 g.

## Summary

- An equation balances atoms because atoms are conserved in a reaction.
- Coefficients change the amount; subscripts change the substance.
- A balanced equation is a ratio of amounts in moles, not a ratio of masses.
- Quantitative work is three steps: mass to moles, ratio, moles to mass.

## Accessibility alternatives

- **screen-reader:** Formulas are announced element by element with their subscripts read as words — C H four — and coefficients are announced as 'two molecules of'.
- **low-vision:** Equations render at large size with the coefficients and subscripts visually separated, so a coefficient is never mistaken for a subscript.
- **dyslexia:** The balancing method is given as a fixed order — carbon, then hydrogen, then oxygen — repeated in every worked example.
- **colour-vision:** The particle model labels each atom with its symbol rather than relying on colour coding.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- gcse-chemistry-subject-content: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

