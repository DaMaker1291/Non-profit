# Reversible reactions & equilibrium (`equilibria`)

- Subject: **chemistry**
- Genome stage: **4**
- Genome prereqs: `rates-reaction`, `energy-changes`
- Curriculum: A-level Chemistry, reversible reactions and equilibrium: dynamic equilibrium, Le Chatelier's principle, the equilibrium constant and the Haber process
- Declared level: A-level / advanced secondary
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 602
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Explain dynamic equilibrium as equal forward and reverse rates with constant amounts, not as a reaction that has stopped.**
   - Evidence of success: The learner explains why a sealed tube of N₂O₄ and NO₂ can look unchanged while both gases are still reacting, and distinguishes constant concentrations from zero rate.
2. **Predict the direction of a concentration, pressure or temperature change using Le Chatelier's principle, counting gas molecules where pressure is involved.**
   - Evidence of success: For N₂ + 3H₂ ⇌ 2NH₃, the learner predicts that more pressure favours ammonia because four gas molecules become two, and that more heat favours the endothermic reverse reaction.
3. **Write an equilibrium constant expression and calculate Kc from equilibrium concentrations, keeping the position of equilibrium distinct from the value of Kc.**
   - Evidence of success: The learner writes Kc = [HI]² / ([H₂][I₂]), calculates 64 from 0.20, 0.20 and 1.60 mol/dm³, and states that only a temperature change alters Kc.
4. **Explain the Haber process as a compromise between a high yield and a useful rate, including the role of the iron catalyst.**
   - Evidence of success: The learner explains why 450 °C is used although a lower temperature would give a higher equilibrium yield: the rate would be too slow, and the catalyst does not change the position.

## Declared prior knowledge and check

Concept ids: `rates-reaction`, `energy-changes`

- **d1:** Why does increasing the temperature usually make a reaction faster, even when the reaction is exothermic?
  - Expected answer: A higher temperature gives a larger fraction of collisions enough energy to clear the activation barrier. The enthalpy change decides whether the reaction releases energy overall, not how fast it reaches the products.
  - Targets: rates-reaction
- **d2:** For an exothermic reaction, is ΔH positive or negative, and does the reaction warm or cool its surroundings?
  - Expected answer: ΔH is negative because the products have lower enthalpy than the reactants. The system loses enthalpy to the surroundings, so the surroundings warm.
  - Targets: energy-changes

## Introduction

**Hook:** Seal nitrogen dioxide in a tube and it fades towards a pale brown. Leave it, and the colour stops changing — but it has not stopped. The forward reaction is still making N₂O₄ and the reverse reaction is still breaking it apart, at the same rate. That is dynamic equilibrium: a balance of rates, not a lack of activity.

**Why it matters:** Equilibrium is where chemistry stops asking only "how fast?" and starts asking "how much?". The answer depends on conditions, which is why an industrial plant chooses a pressure and a temperature rather than accepting whatever a reaction gives. The same ideas explain why a fizzy drink goes flat when opened, why a catalyst does not improve a yield, and why a high equilibrium constant can still be useless if the reaction is too slow to reach it.

## Explanation

### At equilibrium the rates are equal, so the amounts stop changing

A reversible reaction can proceed in both directions. When the forward rate and the reverse rate become equal, the concentrations of reactants and products stop changing. Nothing has switched off: at the molecular level, reactant molecules are still becoming products and product molecules are still becoming reactants. The two changes cancel, so a measurement of concentration sees a still mixture.

This is why equilibrium is described as dynamic. If the reaction had truly stopped, adding more reactant would not restart it; in a dynamic equilibrium it does. The position of equilibrium says how much product is present at that balance. It does not say how quickly the balance was reached, and a mixture can be at equilibrium at any proportion from mostly reactants to mostly products.

### Le Chatelier: a change is opposed, not reversed

Le Chatelier's principle says that when a system at equilibrium is disturbed, the position of equilibrium moves in the direction that opposes the disturbance. Adding a reactant pushes the reaction towards products; removing a product also pulls it towards products. The principle predicts the direction of the shift, not the new amounts and not how long the shift takes.

For a pressure change, count gas molecules rather than looking at coefficients of solids or liquids. N₂ + 3H₂ ⇌ 2NH₃ has four gas molecules on the left and two on the right. Increasing pressure favours the side with fewer gas molecules, because that reduces the pressure. A reaction with equal gas molecules on both sides has no pressure shift. Adding an inert gas at constant volume does not change the partial pressures, so it does not shift this equilibrium.

For a temperature change, identify the endothermic direction. Increasing temperature favours the endothermic direction, because that absorbs the added thermal energy. In the Haber process the forward reaction is exothermic, so a higher temperature lowers the equilibrium yield. Decreasing temperature favours the exothermic direction, but it also slows both reactions, so a plant cannot simply cool the reactor to get a large yield in a useful time.

### Kc measures the balance; the position says where it sits

For a general equilibrium, the equilibrium constant is the product concentrations multiplied together, each raised to its coefficient, divided by the reactant concentrations treated the same way. Concentrations are equilibrium values in mol/dm³. Solids and pure liquids are omitted because their concentration is effectively constant. Kc depends only on temperature: changing concentration or pressure moves the position but leaves Kc unchanged at that temperature.

A large Kc means the equilibrium mixture is product-rich; a small Kc means it is reactant-rich. The value does not say how fast equilibrium is reached. A reaction can have a very favourable Kc and still be too slow to be useful without a catalyst. This is why a catalyst is not a way to improve the equilibrium yield: it lowers the activation energy of both directions equally, so the system reaches the same position sooner.

### The Haber process chooses a compromise, not a perfect yield

The Haber process makes ammonia from nitrogen and hydrogen: N₂(g) + 3H₂(g) ⇌ 2NH₃(g), with ΔH negative in the forward direction. High pressure favours ammonia because four gas molecules become two. Low temperature also favours ammonia because the forward reaction is exothermic, but at low temperature the rate is too slow for an economical plant.

The industrial compromise is about 450 °C and 200 atm with an iron catalyst. The temperature is higher than the yield alone would suggest, because it gives a useful rate; the pressure is high enough to improve the yield without making the plant impossibly expensive; and the catalyst reaches equilibrium faster without changing Kc. Ammonia is removed by cooling and condensing it, which pulls the equilibrium forward as it is used up. The unreacted nitrogen and hydrogen are recycled.

## Representations

### r1 — `chemistry.equation`

The Haber equation is reversible. Four gas molecules on the left become two on the right, and the forward reaction releases energy. Those two facts decide the pressure and temperature predictions.

```text
N₂(g) + 3H₂(g) ⇌ 2NH₃(g)   forward →   ΔH < 0
```

Caption: High pressure favours the two-molecule side. High temperature favours the endothermic reverse direction, so it lowers the ammonia yield.

### r2 — `chemistry.formula`

The equilibrium constant is a ratio of product concentrations to reactant concentrations, each raised to its balanced-equation coefficient.

```text
Kc = [NH₃]² / ([N₂][H₂]³)
```

Caption: Only temperature changes Kc. Adding nitrogen or removing ammonia changes the position, but at the same temperature the value of Kc is unchanged.

### r3 — `chemistry.calculation`

For H₂ + I₂ ⇌ 2HI, the equilibrium concentrations are substituted directly. The numerator is squared because the equation produces two HI molecules.

```text
Kc = (1.60)² / (0.20 × 0.20) = 64
```

Caption: Kc has no units here because there are two gas molecules on each side of the equation; the units cancel.

### r4 — `chemistry.particle-model`

At equilibrium both arrows are still active. The forward and reverse collisions occur at equal rates, so the number of each kind of molecule stays constant even though individual molecules are changing.

```text
N₂ + 3H₂ ⇌ 2NH₃ (both directions active)
```

Caption: A still colour is not a stopped reaction. The balance is between rates, and it can be disturbed by changing concentration, pressure or temperature.

## Worked examples

### w1: For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH is negative. Predict the effect on the equilibrium yield of ammonia of (a) increasing the pressure and (b) increasing the temperature. Explain each prediction.

1. **Move:** Count the gas molecules on each side: four on the left, two on the right.
   - **Why:** Pressure changes only shift an equilibrium when the number of gas molecules differs between the two sides.
2. **Move:** Increasing pressure favours the side with fewer gas molecules, so it favours ammonia.
   - **Why:** The system opposes the increase in pressure by moving to the side that occupies less volume; two gas molecules occupy less than four at the same temperature.
3. **Move:** Identify the forward reaction as exothermic, so the reverse reaction is endothermic.
   - **Why:** Le Chatelier's temperature rule is about the direction that absorbs the added thermal energy, and that is the endothermic direction.
4. **Move:** Increasing temperature favours the endothermic reverse reaction, so the ammonia yield falls.
   - **Why:** The system absorbs the added heat by shifting towards the direction that takes energy in, even though that reduces the amount of product.

**Answer:** Increasing pressure increases the ammonia yield; increasing temperature decreases it. The pressure effect comes from four gas molecules becoming two, and the temperature effect comes from the forward reaction being exothermic.

### w2: At equilibrium, a mixture has [H₂] = 0.20 mol/dm³, [I₂] = 0.20 mol/dm³ and [HI] = 1.60 mol/dm³ for H₂ + I₂ ⇌ 2HI. Calculate Kc and state its units.

1. **Move:** Write the expression with the product concentration squared: Kc = [HI]² / ([H₂][I₂]).
   - **Why:** The coefficient of HI is 2 in the balanced equation, so its concentration is raised to the power 2; the reactants each have coefficient 1.
2. **Move:** Substitute the equilibrium values: Kc = (1.60)² / (0.20 × 0.20).
   - **Why:** Kc uses equilibrium concentrations, not initial amounts and not changes. Substituting before the mixture has settled would calculate a different quantity.
3. **Move:** Calculate the numerator and denominator: 2.56 / 0.040 = 64.
   - **Why:** The arithmetic gives the value of the constant at this temperature; the large value means the equilibrium mixture is product-rich.
4. **Move:** Cancel the concentration units: two powers of concentration on top and two underneath, so Kc is dimensionless here.
   - **Why:** The units of Kc depend on the sum of the product coefficients minus the sum of the reactant coefficients; here 2 − (1 + 1) = 0.

**Answer:** Kc = 64, with no units for this reaction.

## Misconceptions taught

### m1

- **Belief:** At equilibrium the reaction has stopped, so the concentrations are zero or no collisions are happening.
- **Why it fails:** Equilibrium is dynamic: both directions continue at equal rates. The concentrations are constant, not zero, and individual molecules are still reacting. If the reaction had stopped, changing a concentration would not restart it, but in a dynamic equilibrium it does.
- **Correction:** Describe equilibrium as two rates that are equal, not two amounts that are zero. The observable is a constant concentration, while the molecular process continues in both directions.
- **Contrast:** wrong: the forward reaction has finished, so the mixture stops changing · right: the forward and reverse reactions are still running at equal rates, so the amounts stop changing

### m2

- **Belief:** Increasing pressure always shifts an equilibrium towards the side with more gas molecules.
- **Why it fails:** Increasing pressure favours the side with FEWER gas molecules, because that side occupies less volume and opposes the pressure increase. The rule only applies when the two sides have different numbers of gas molecules; if they are equal, pressure has no effect on the position.
- **Correction:** Count the gas molecules on each side before predicting. More pressure goes towards fewer gas molecules; equal counts mean no shift.
- **Contrast:** wrong: more pressure pushes the equilibrium towards the side with more molecules · right: more pressure pushes the equilibrium towards the side with fewer gas molecules

### m3

- **Belief:** A catalyst increases the equilibrium yield because it makes the forward reaction faster.
- **Why it fails:** A catalyst lowers the activation energy of both the forward and reverse reactions by the same amount. Both rates increase, so equilibrium is reached sooner, but the position and Kc are unchanged. A catalyst changes the rate, not the thermodynamics.
- **Correction:** Separate rate from position: a catalyst shortens the time to equilibrium; only a temperature change alters Kc. The yield at equilibrium is decided by the conditions, not by how fast they are reached.
- **Contrast:** wrong: the catalyst makes more ammonia because the reaction is faster · right: the catalyst reaches the same equilibrium sooner; the equilibrium yield is unchanged

## Guided practice

### p1

- **Prompt:** For 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), an equilibrium mixture has [SO₂] = 0.40, [O₂] = 0.20 and [SO₃] = 0.80 mol/dm³. Calculate Kc and give its units.
- **Hint:** Square [SO₃] and [SO₂] because their coefficient is 2. For the units, subtract the sum of reactant powers from the sum of product powers.
- **Answer:** Kc = (0.80)² / ((0.40)² × 0.20) = 0.64 / 0.032 = 20. The powers give 2 − 3 = −1, so the units are mol⁻¹ dm³.
- **Feedback:** correct: Correct. Kc = 20 with units mol⁻¹ dm³; the negative unit power comes from three gas molecules on the left becoming two on the right. · incorrect: Check the powers: both SO₂ and SO₃ are squared, while O₂ is not. The denominator is 0.40² × 0.20 = 0.032, not 0.40 × 0.20.

### p2

- **Prompt:** A reversible reaction is endothermic in the forward direction. Predict the effect of increasing the temperature on the equilibrium yield of the products, and explain using both rate and position.
- **Hint:** Le Chatelier gives the position; collision theory gives the rate. State both, because they can point in the same direction or in opposite directions.
- **Answer:** Increasing temperature favours the endothermic forward direction, so the equilibrium yield of products increases. It also increases the rates of both forward and reverse reactions, so equilibrium is reached sooner. The position prediction comes from Le Chatelier; the rate prediction comes from the larger fraction of collisions with enough energy.
- **Feedback:** correct: Correct. The yield rises because the forward direction absorbs heat, and the rate rises because more collisions clear the activation barrier. · incorrect: Separate the two questions. Temperature changes both the rate and the equilibrium position; saying "the reaction gets faster" does not say which side is favoured.

### p3

- **Prompt:** Explain why increasing the pressure has no effect on the equilibrium position of H₂(g) + I₂(g) ⇌ 2HI(g).
- **Hint:** Count the gas molecules on each side before applying the pressure rule.
- **Answer:** There are two gas molecules on the left and two on the right, so the two sides occupy the same volume for a given amount of gas. Increasing pressure does not favour either direction, so the position of equilibrium is unchanged. Kc is also unchanged at constant temperature.
- **Feedback:** correct: Correct. Equal gas-molecule counts mean no pressure shift; the pressure changes the concentrations but not the balance between them. · incorrect: The pressure rule is not "pressure always shifts the equilibrium". Count the gas molecules first: two on each side means no shift.

## Assessment

### a1 — `constructed-response`

- **Prompt:** For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH is negative. State and explain the effect of increasing pressure and of increasing temperature on the equilibrium yield of ammonia. Your answer must name the direction of each shift and give the reason.
- **Model answer:** Increasing pressure shifts the equilibrium towards ammonia, so the yield increases. There are four gas molecules on the left and two on the right, so the forward direction produces fewer gas molecules and is favoured by higher pressure. Increasing temperature shifts the equilibrium towards the reactants, so the ammonia yield decreases. The forward reaction is exothermic, and heating favours the endothermic reverse reaction. Temperature also changes Kc; pressure changes the position at constant temperature but not Kc.
- **Marking criteria:** States that increasing pressure increases the ammonia yield and explains it by four gas molecules becoming two. · States that increasing temperature decreases the ammonia yield and explains it by the forward reaction being exothermic. · Names the direction of each shift, rather than giving only 'pressure increases' or 'temperature decreases'. · Distinguishes the change in position from the change in Kc: temperature changes Kc, pressure does not at constant temperature.

### a2 — `short-answer`

- **Prompt:** For PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), an equilibrium mixture has [PCl₅] = 0.50, [PCl₃] = 0.10 and [Cl₂] = 0.10 mol/dm³. Calculate Kc, including its units.
- **Model answer:** Kc = 0.020 mol/dm³
- **Marking criteria:** Writes Kc = [PCl₃][Cl₂] / [PCl₅]. · Substitutes the equilibrium concentrations and calculates 0.10 × 0.10 ÷ 0.50 = 0.020. · Gives the unit mol/dm³, because two product gas molecules form from one reactant gas molecule.
- **Accepted answers:** Kc = 0.020 mol/dm³ · 0.020 mol/dm³ · 0.02 mol/dm³ · 0.020 mol dm-3 · 0.02 mol dm-3

### a3 — `constructed-response`

- **Prompt:** A catalyst makes the Haber process reach equilibrium faster, but it does not increase the equilibrium yield. Explain why both statements are true.
- **Model answer:** A catalyst provides an alternative route with a lower activation energy for both the forward and reverse reactions. Both rates increase, so the system reaches equilibrium sooner. The catalyst does not change the energy of the reactants or products, so it does not change the position of equilibrium or Kc. The equilibrium yield is decided by temperature, pressure and the initial amounts, not by the rate at which equilibrium is reached.
- **Marking criteria:** Explains that the catalyst lowers the activation energy of both directions. · Links the lower barrier to a faster approach to equilibrium, not to a different equilibrium position. · States that Kc and the equilibrium yield are unchanged because the reactant and product energy levels are unchanged.

### a4 — `constructed-response`

- **Prompt:** A sealed tube contains N₂O₄(g) ⇌ 2NO₂(g). The colour and the concentrations stop changing, but the tube is not at rest. Explain why the mixture can look unchanged while both reactions are still occurring. Use the words forward rate, reverse rate and dynamic equilibrium.
- **Model answer:** The forward reaction converts N₂O₄ into NO₂ and the reverse reaction converts NO₂ back into N₂O₄. At dynamic equilibrium the two rates are equal, so each direction is producing and consuming the same amount in the same time. The concentrations of N₂O₄ and NO₂ therefore stay constant, and the colour stops changing. The reactions have not stopped: both are still happening at the molecular level, and the equilibrium is dynamic. If the temperature or volume changes, the rates become unequal and the concentrations shift to a new equilibrium.
- **Marking criteria:** States that the forward and reverse rates are equal at equilibrium. · Explains that both reactions continue even though the concentrations are constant. · Uses the N₂O₄/NO₂ example to connect constant colour or concentration with equal rates. · Does not describe equilibrium as a reaction that has stopped or as equal amounts of reactants and products.

### a5 — `constructed-response`

- **Prompt:** The Haber process uses a temperature of about 450 °C, a high pressure and an iron catalyst. Explain why 450 °C is a compromise rather than the temperature that gives the highest possible equilibrium yield. Your answer must discuss both yield and rate, and explain what the catalyst does and does not change.
- **Model answer:** The forward reaction is exothermic, so a lower temperature would shift the equilibrium towards ammonia and give a higher equilibrium yield. But at a lower temperature both the forward and reverse reactions are slower, so equilibrium would take too long to reach and the plant would make less ammonia per unit time. 450 °C is a compromise: it gives a useful rate while still producing a worthwhile equilibrium yield at high pressure. High pressure shifts the equilibrium towards ammonia because two gas molecules form from four. The iron catalyst lowers the activation energy for both directions, so equilibrium is reached sooner. It does not change the position of equilibrium, Kc or the final yield.
- **Marking criteria:** Explains that a lower temperature would increase the equilibrium yield because the forward reaction is exothermic. · Explains that a lower temperature would make the reaction too slow, so 450 °C is a rate-yield compromise. · States that high pressure favours ammonia because four gas molecules become two. · Explains that the catalyst increases the rate and reduces the time to equilibrium without changing the position, Kc or yield.

## Transfer

### t1

- **Prompt:** Carbonated water contains dissolved carbon dioxide in equilibrium with the gas above it: CO₂(aq) ⇌ CO₂(g). When the bottle is opened, the pressure above the liquid falls. Predict the effect on the amount of dissolved carbon dioxide, and explain why the drink eventually goes flat.
- **Why it transfers:** The lesson used an industrial reactor with a gas-phase equilibrium. Here the same pressure rule applies to a gas dissolving in a liquid, and the learner must connect the falling pressure to the escape of carbon dioxide rather than to a reaction that has stopped.
- **Answer:** Lowering the pressure above the liquid favours the direction that produces more gas molecules, which is the escape of CO₂ from solution. The equilibrium shifts towards CO₂(g), so dissolved carbon dioxide leaves and the drink becomes less carbonated. It eventually goes flat because the gas continues to escape until the new equilibrium is reached, and opening the bottle keeps the partial pressure of CO₂ above the liquid low.
- **Marking:** Predicts that lowering the pressure shifts the equilibrium towards CO₂(g). · Explains that dissolved carbon dioxide escapes, reducing the amount in solution. · Uses the pressure-dependent position of equilibrium rather than saying the reaction has stopped or that the gas is destroyed.

## Retrieval

- **x1 (next-day):** Define dynamic equilibrium in one sentence, naming both rates. — answer: Dynamic equilibrium is the state of a reversible reaction in which the forward and reverse reaction rates are equal, so the concentrations of reactants and products remain constant while both reactions continue.
- **x2 (week-later):** For H₂ + I₂ ⇌ 2HI, Kc = 64 at a certain temperature. A mixture has [H₂] = 0.50, [I₂] = 0.50 and [HI] = 2.00 mol/dm³. Calculate the reaction quotient and state which direction the reaction must go to reach equilibrium. — answer: Q = (2.00)² / (0.50 × 0.50) = 4.00 / 0.25 = 16. Q is less than Kc, so the forward reaction must increase the products and reduce the reactants until Q reaches 64.
- **x3 (month-later):** Explain why the Haber process uses 450 °C even though a lower temperature would give a higher equilibrium yield of ammonia. — answer: A lower temperature would favour the exothermic forward reaction and raise the equilibrium yield, but it would also make both reactions much slower, so equilibrium would take too long to reach. 450 °C is a compromise: it gives a useful rate while still producing a worthwhile yield at high pressure with an iron catalyst.

## Summary

- Dynamic equilibrium means the forward and reverse rates are equal; the amounts are constant, but both reactions continue.
- Le Chatelier predicts the direction of a shift: more pressure favours fewer gas molecules, more heat favours the endothermic direction, and a catalyst changes only the rate.
- Kc is an equilibrium constant in terms of concentrations; it changes with temperature, not with pressure or concentration, and a catalyst leaves it unchanged.
- The Haber process is a compromise: high pressure favours ammonia, a moderate temperature gives a useful rate, and the iron catalyst reaches equilibrium faster without changing the yield.

## Accessibility alternatives

- **screen-reader:** Every equation is also read as a sentence, and the Haber compromise is presented as an ordered list of conditions and effects rather than as a diagram alone.
- **colour-vision:** Forward and reverse directions are labelled with words and arrows, never distinguished by colour; equilibrium shifts are stated as "towards products" or "towards reactants".
- **dyslexia:** The Kc calculation follows a fixed four-line pattern: expression, substitution, arithmetic and units. The same pattern is used in the worked example and the practice item.
- **motor:** All answers are typed or selected; no graph has to be dragged or drawn, and the pressure rule is answered by counting typed gas molecules.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- a-level-chemistry-subject-content: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

