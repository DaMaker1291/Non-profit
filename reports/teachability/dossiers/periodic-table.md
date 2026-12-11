# The periodic table (`periodic-table`)

- Subject: **chemistry**
- Genome stage: **1**
- Genome prereqs: `atoms-elements`, `electron-shells`
- Curriculum: GCSE Chemistry, atomic structure and the periodic table: groups, periods and trends
- Declared level: Key Stage 3 to GCSE
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 558
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Use proton number to place an element in the table and explain why its group and period follow from its electron configuration.**
   - Evidence of success: For an element with 17 protons and the configuration 2,8,7, the learner places it in group 7 and period 3, and explains that the group is set by the outer-shell count and the period by the number of occupied shells.
2. **Explain the trend in reactivity down group 1 and down group 7 in terms of the attraction between the nucleus and the outer electrons.**
   - Evidence of success: The learner states that group 1 reactivity increases down the group because the outer electron is further from the nucleus and shielded, while group 7 reactivity decreases for the same reason applied to an incoming electron.
3. **Predict the formula of an ionic compound from the group numbers of its elements and explain the electron transfer that produces it.**
   - Evidence of success: For magnesium and chlorine, the learner explains that magnesium loses two electrons and each chlorine gains one, so two chloride ions are needed and the formula is MgCl₂.

## Declared prior knowledge and check

Concept ids: `atoms-elements`, `electron-shells`

- **d1:** What does the atomic number of an element tell you?
  - Expected answer: The number of protons in the nucleus, which is also the number of electrons in a neutral atom and is what identifies the element.
  - Targets: atoms-elements
- **d2:** Write the electron configuration of sodium, which has 11 electrons.
  - Expected answer: 2, 8, 1: two electrons in the first shell, eight in the second and one in the third.
  - Targets: electron-shells
- **d3:** Why is the outer shell important in chemistry?
  - Expected answer: Chemical behaviour depends on the outer electrons, because a full outer shell is stable and atoms lose, gain or share electrons to reach one.
  - Targets: electron-shells

## Introduction

**Hook:** Sodium and potassium sit one above the other in the same column, and both fizz when they hit water. Sodium skates around the surface; potassium catches fire and can explode. Their atoms differ by one shell, and that one shell is the whole difference between a demonstration and a hazard. The table is arranged so that a column tells you the behaviour, and the reason is buried in the electron arrangement.

**Why it matters:** The periodic table is not a list to memorise. It is a map of proton number, and the repeating pattern exists because outer electron arrangements repeat. Once you can read an element's position, you can predict how many electrons it will lose or gain, what formula its compound will have, and whether it will be more or less reactive than its neighbours. That is prediction, not recall.

## Explanation

### The table is ordered by proton number, not by weight

Elements are arranged in order of increasing proton number, which is the number of protons in the nucleus and therefore the number of electrons in a neutral atom. Mendeleev arranged his table by relative atomic mass and left gaps where the pattern demanded an element that had not been found; the modern table keeps the pattern and orders it by proton number, which is why a few pairs appear in the opposite order to their masses.

Argon is placed before potassium even though argon atoms are slightly heavier, because argon has 18 protons and potassium has 19. Ordering by proton number puts each element exactly where its chemistry belongs, and the pattern does not need exceptions. That is the difference between a table that describes and a table that predicts.

### A group is a column of the same outer-shell count

For groups 1, 2, 6 and 7, the group number is the number of electrons in the outer shell. Group 1 elements have one outer electron and group 7 have seven. Group 0 is the exception: its atoms have a full outer shell (two electrons for helium, eight for the others), and the group number 0 is a label for that full-shell family, not a count of zero outer electrons. Elements in the same group behave similarly because the outer electrons are the ones involved in bonding, so a group is a set of elements with the same bonding toolkit.

The period number is the number of occupied shells. Sodium, with the configuration 2,8,1, is in period 3 and group 1; chlorine, with 2,8,7, is in period 3 and group 7. Reading position from configuration, and configuration from position, is the skill the table is designed to support. A learner who can do both can work out where an unfamiliar element belongs.

### Reactivity down a group is about distance and shielding

Going down group 1, the atoms get larger and the outer electron occupies a shell further from the nucleus. The inner shells also shield the outer electron from the positive charge. Both effects weaken the attraction between the nucleus and the outer electron, so it is easier to remove, and the element reacts more vigorously. Potassium reacts more fiercely than sodium for the same reason lithium is calmer than both.

Going down group 7, the trend reverses because the process is the opposite. A halogen reacts by gaining an electron, so the question is how strongly the nucleus attracts an incoming electron. A larger atom has its outer shell further out and more shielded, so the attraction is weaker and the element is less reactive. Fluorine is the most reactive halogen and iodine the least, which is why astatine is expected to be even less reactive.

### Formulae follow from electron transfer

A metal in group 1 loses one electron and a metal in group 2 loses two, leaving a positive ion with a full outer shell. A non-metal in group 7 gains one electron and a non-metal in group 6 gains two, leaving a negative ion. The number of electrons lost must equal the number gained, because the compound is neutral overall.

That balance is where a formula comes from. Magnesium loses two electrons, and each chlorine atom gains one, so one magnesium ion combines with two chloride ions to give MgCl₂. Sodium loses one and chlorine gains one, so the formula is NaCl. Predicting the formula is not a memory exercise; it is counting the electrons that have to move.

## Representations

### r1 — `chemistry.particle-model`

A sodium atom has one outer electron beyond a full second shell, so it loses that electron to form a positive ion with the stable configuration 2,8. A chlorine atom has seven outer electrons, so it gains one to reach 2,8,8 and form a negative ion, because both ions are more stable with a full outer shell.

```text
Na 2,8,1 → Na⁺ 2,8 · Cl 2,8,7 → Cl⁻ 2,8,8
```

Caption: The arrow is an electron transfer, not a change of element. The proton number is unchanged in each ion, which is why the element stays the same.

### r2 — `chemistry.equation`

Sodium and chlorine react to form sodium chloride. Two sodium atoms are needed for each chlorine molecule because chlorine is diatomic and each chlorine atom accepts one electron.

```text
2Na + Cl₂ → 2NaCl
```

Caption: The equation balances because every sodium atom lost exactly one electron and every chlorine atom gained one. The 2 in front of NaCl counts formula units, not atoms of sodium.

### r3 — `chemistry.equation`

Potassium reacts with water to form potassium hydroxide and hydrogen. The reaction is more vigorous than sodium's because potassium's outer electron is further from the nucleus and easier to remove.

```text
2K + 2H₂O → 2KOH + H₂
```

Caption: Hydrogen is produced as a gas and potassium hydroxide stays in solution. The balanced equation shows two potassium atoms displacing one hydrogen molecule from two water molecules.

### r4 — `chemistry.particle-model`

Down group 1 the outer electron sits in a higher shell that is further from the nucleus and shielded by more inner electrons, so the attraction holding it is weaker and less energy is needed to remove it; that is why reactivity increases down the group.

```text
Li 2,1 · Na 2,8,1 · K 2,8,8,1
```

Caption: The pattern is not that the atoms are bigger, but that the outer electron is further away and screened. Both facts point the same way: the electron is easier to lose.

## Worked examples

### w1: Magnesium is in group 2 and chlorine is in group 7. Predict the formula of the compound they form and explain your reasoning.

1. **Move:** State what each atom must do to reach a full outer shell: magnesium loses two electrons, and each chlorine atom gains one.
   - **Why:** Group 2 means two outer electrons, which are lost to leave the full shell below. Group 7 means seven outer electrons, so one more completes the shell.
2. **Move:** Balance the electrons: one magnesium losing two electrons supplies exactly what two chlorine atoms need.
   - **Why:** The compound must be electrically neutral overall, so the total positive charge must equal the total negative charge. One magnesium ion with a 2+ charge needs two chloride ions with a 1− charge each.
3. **Move:** Write the formula as MgCl₂.
   - **Why:** The subscript counts the chloride ions needed per magnesium ion. Writing MgCl would leave one electron unaccounted for and would not be neutral.

**Answer:** The formula is MgCl₂, because one magnesium ion with a 2+ charge balances two chloride ions with a 1− charge.

### w2: Explain why potassium reacts more vigorously with water than sodium does, even though both are in group 1.

1. **Move:** Identify what the two elements have in common: both have one outer electron, which they lose in the reaction.
   - **Why:** The similarity is why both react at all, and it is a consequence of being in the same group. A trend question always starts from the shared property.
2. **Move:** Compare the shells: potassium's outer electron is in the fourth shell, while sodium's is in the third.
   - **Why:** Going down the group adds a shell, so the outer electron is further from the nucleus. That distance is the variable the trend depends on.
3. **Move:** Explain the consequence: the outer electron is further away and more shielded, so it is easier to remove, and potassium reacts more vigorously.
   - **Why:** Reactivity here means how readily the atom loses its outer electron. Weaker attraction means less energy is needed, so the reaction proceeds faster and releases more energy in the same time.

**Answer:** Potassium's outer electron is in a shell further from the nucleus and is more shielded than sodium's, so it is easier to remove and potassium reacts more vigorously.

## Misconceptions taught

### m1

- **Belief:** The group number tells you how many electron shells an atom has.
- **Why it fails:** The group number counts the outer-shell electrons; the period number counts the occupied shells. Sodium is in group 1 and period 3: it has one outer electron and three occupied shells. Reading the group as the shell count would put sodium's electron in the first shell, which contradicts its configuration of 2,8,1.
- **Correction:** Separate the two readings: group equals outer electrons, period equals number of shells. Check both against the configuration before using either to predict a reaction.
- **Contrast:** wrong: sodium is in group 1, so it has one shell · right: sodium is in group 1 and period 3, so it has one outer electron in the third shell

### m2

- **Belief:** All group 1 metals react in exactly the same way, so the trend does not matter.
- **Why it fails:** They react in the same way because they all lose one electron, but they do not react equally vigorously. The vigour increases down the group as the outer electron becomes easier to remove. Lithium fizzes steadily, sodium skates and fizzes, and potassium can ignite the hydrogen it produces.
- **Correction:** State the shared behaviour and the trend separately: the same type of reaction, at an increasing rate down the group, for a reason that names distance and shielding.
- **Contrast:** wrong: they are all group 1, so they all react identically · right: they all lose one electron, but the rate increases down the group as that electron gets easier to remove

### m3

- **Belief:** Noble gases are unreactive because they are rare or heavy.
- **Why it fails:** Rarity has nothing to do with reactivity; helium is abundant in the universe and still unreactive. The cause is the full outer shell. With no spare capacity and no tendency to lose an electron, there is no low-energy route to a bond, so the element stays as separate atoms.
- **Correction:** Explain unreactivity from the electron configuration: a full outer shell means the atom neither needs to gain nor easily loses electrons, so it does not form bonds under ordinary conditions.
- **Contrast:** wrong: noble gases do not react because they are rare · right: noble gases do not react because their outer shells are full

## Guided practice

### p1

- **Prompt:** An element has the electron configuration 2,8,2. Identify its group and period, and predict whether it is a metal or a non-metal.
- **Hint:** Count the outer electrons for the group and the occupied shells for the period.
- **Answer:** It is in group 2 and period 3. It is a metal, because it has two outer electrons to lose rather than a nearly full shell to gain from.
- **Feedback:** correct: You read the group from the outer electrons and the period from the number of shells, then used the electron loss to identify a metal. · incorrect: Do not count all the electrons for the group. The group comes from the outer shell only; the period comes from how many shells are occupied.

### p2

- **Prompt:** Chlorine and bromine are both in group 7. Predict which reacts more vigorously with sodium, and explain why.
- **Hint:** Going down a group, the outer shell gets further from the nucleus. For a halogen, does it need to gain or lose an electron?
- **Answer:** Chlorine reacts more vigorously. It is above bromine in group 7, so its outer shell is closer to the nucleus and less shielded, which means it attracts an incoming electron more strongly.
- **Feedback:** correct: You applied the group 7 trend in the right direction, using the attraction for an incoming electron rather than the ease of losing one. · incorrect: Check the direction: group 7 reactivity decreases down the group. The atom needs to gain an electron, so a smaller, less shielded atom does it more strongly.

### p3

- **Prompt:** Calcium is in group 2 and oxygen is in group 6. Predict the formula of calcium oxide and explain the electron transfer.
- **Hint:** Calcium loses two electrons and oxygen needs two to complete its outer shell.
- **Answer:** The formula is CaO, because one calcium atom loses two electrons and one oxygen atom gains two, so one of each is needed.
- **Feedback:** correct: You matched the two electrons lost with the two electrons gained, which is what makes the formula neutral. · incorrect: Do not assume the formula needs subscripts. Count the electrons each atom loses or gains first; here they already match one to one.

## Assessment

### a1 — `constructed-response`

- **Prompt:** Lithium and caesium are both in group 1. Predict which reacts more vigorously with water, and explain the trend using electron configuration, distance from the nucleus and shielding. Do not simply say that caesium is lower in the group.
- **Model answer:** Caesium reacts more vigorously. Both atoms have one outer electron, so both react in the same way, but caesium's outer electron is in the sixth shell while lithium's is in the second. Caesium's outer electron is therefore much further from the nucleus and is shielded by more inner shells. The attraction between the nucleus and that electron is weaker, so less energy is needed to remove it. Caesium loses its outer electron more easily than lithium, so it reacts more vigorously. The trend is caused by distance and shielding, not by position on the page.
- **Marking criteria:** Predicts that caesium reacts more vigorously than lithium. · States that both have one outer electron and therefore react in the same way. · Compares the outer-shell distance and the number of shielding shells. · Explains that weaker attraction makes the outer electron easier to remove, causing the greater vigour.

### a2 — `constructed-response`

- **Prompt:** Calcium is in group 2 and chlorine is in group 7. Predict the formula of calcium chloride and explain your reasoning.
- **Model answer:** Calcium loses two electrons and each chlorine gains one, so two chloride ions are needed for every calcium ion and the formula is CaCl₂.
- **Marking criteria:** States that calcium loses two electrons and chlorine gains one. · Balances the charges to give two chloride ions per calcium ion and the formula CaCl₂.

### a3 — `constructed-response`

- **Prompt:** An element has the electron configuration 2,8,7. State its group and its period, and explain how each is read from the configuration.
- **Model answer:** The element is in group 7 and period 3. The group is read from the outer-shell electron count: the third shell contains 7 electrons, so the element is in group 7. The period is read from the number of occupied shells: the configuration uses three shells (2, 8 and 7), so the element is in period 3. The element is chlorine.
- **Marking criteria:** States group 7 from the 7 outer-shell electrons. · States period 3 from the three occupied shells. · Distinguishes the outer-shell count used for the group from the total number of occupied shells used for the period. · Does not count the total number of electrons (17) as the period.

## Transfer

### t1

- **Prompt:** Argon has a greater relative atomic mass than potassium, yet it is placed before potassium in the periodic table. Explain why this does not break the table's ordering, and predict one property of astatine from its position below iodine in group 7.
- **Why it transfers:** The first part asks the learner to defend the ordering principle against a counter-example that looks like a failure, and the second asks for a prediction about an element the lesson never mentions. Neither can be answered by recalling a fact about sodium or chlorine.
- **Answer:** The table is ordered by proton number, not by relative atomic mass. Argon has 18 protons and potassium has 19, so argon comes first even though its atoms are slightly heavier; ordering by proton number keeps the repeating chemical pattern without exceptions. Astatine is below iodine in group 7, so it should be less reactive than iodine, because its outer shell is further from the nucleus and more shielded, making it a weaker attractor of an incoming electron.
- **Marking:** States that the ordering is by proton number and gives the proton counts that place argon first. · Explains that proton number preserves the repeating pattern. · Predicts that astatine is less reactive than iodine. · Justifies the prediction with distance and shielding of the outer shell.

## Retrieval

- **x1 (next-day):** What is the difference between a group and a period in the periodic table? — answer: A group is a column of elements with the same number of outer-shell electrons; a period is a row with the same number of occupied shells.
- **x2 (week-later):** Why does reactivity decrease down group 7? — answer: The atoms get larger, so an incoming electron is further from the nucleus and more shielded, and is attracted less strongly.
- **x3 (month-later):** Explain why the formula of magnesium oxide is MgO even though magnesium is in group 2 and oxygen in group 6. — answer: Magnesium loses two electrons and oxygen gains two, so one ion of each balances the charge and no subscripts are needed.

## Summary

- The table is ordered by proton number; the repeating pattern comes from repeating outer-electron arrangements.
- For groups 1, 2, 6 and 7, group equals outer-shell electrons; group 0 is the full-shell exception. Period equals occupied shells. That is why position predicts chemistry.
- Group 1 reactivity increases down the group and group 7 reactivity decreases, both explained by distance and shielding.
- An ionic formula balances the electrons lost by the metal against those gained by the non-metal.

## Accessibility alternatives

- **screen-reader:** Every electron configuration is read aloud as a list of shell counts, and group and period are stated in words before any notation is shown.
- **colour-vision:** Groups and periods are labelled in text rather than distinguished by colour, so the table's structure does not depend on shading.
- **dyslexia:** Each trend is presented as the same three-part chain — what changes, why the attraction changes, what the reactivity does — so the reasoning can be followed in order.
- **low-vision:** Chemical formulae are set in a font size at least as large as body text, with subscripts rendered as real subscripts rather than relying on position alone.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- gcse-chemistry-subject-content: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

