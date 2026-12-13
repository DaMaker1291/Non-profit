# physics-circuits before

Learner-facing prose, as the lesson page renders it. Layout, figures and check answers are unchanged.

## What you will be able to do

- Use the relationship between potential difference, current and resistance to find any one of the three when the other two are known.
- Predict whether current or potential difference is shared in a series and in a parallel circuit, and justify the prediction from conservation.
- Explain why adding a second bulb in parallel makes each bulb as bright as before, while adding it in series dims both.

## Start here

Two identical bulbs, one battery. Wire them one after the other and both look dim. Wire them side by side, each with its own path back to the battery, and both look as bright as a single bulb on its own.

## Why it matters

The bulbs did not change and the battery did not change, so the difference must be in what each bulb is given. A circuit is an energy story told in two currencies: charge, which flows and is never used up, and energy per charge, which is transferred and is used up. Keeping those two separate is the whole of this topic.

## The idea

### Current is charge passing, not charge consumed

Current is the rate at which charge passes a point, measured in amperes: one amp is one coulomb each second. Charge is conserved, so in a single loop the same charge passes every point in the same time. The current is therefore the same before the bulb, inside the bulb and after it. A bulb does not use up current; it transfers energy from the charge that passes through it.

This is why an ammeter reads the same value anywhere in a series circuit, and why the readings either side of a component are not 'before and after'. If current were consumed, charge would accumulate inside the bulb, and nothing in the physics allows that.

### Potential difference is energy per charge, and it is what gets shared

The battery gives each coulomb a certain amount of energy. As charge passes through a component, some of that energy is transferred to the surroundings — as light and heat in a bulb. The potential difference across the component is the energy transferred per coulomb passing through it, measured in volts: one volt is one joule per coulomb.

In a series loop the charge passes through every component in turn, so the energy per coulomb is handed out in stages and the potential differences add to the supply voltage. In a parallel circuit each branch connects directly across the supply, so every branch gets the full energy per coulomb and the potential difference across each branch equals the supply voltage. The current then divides between the branches, because the same total charge per second has more than one route.

### Resistance is the opposition that sets the current

For a component at constant temperature, the current through it is proportional to the potential difference across it. The constant of proportionality is the resistance: potential difference equals current times resistance, with resistance in ohms. Rearranging is the everyday skill — resistance is voltage divided by current, and current is voltage divided by resistance.

The relationship assumes the temperature stays constant. A filament bulb heats up, its resistance rises, and the graph of current against voltage curves rather than staying straight. Naming that assumption is part of using the equation honestly, and a thermistor or a diode breaks it in a different direction on purpose.

### Series and parallel are consequences, not conventions

In series there is one path, so the current has nowhere else to go and is the same throughout; the resistances add because the charge is pushed through each obstacle in turn. In parallel there are several paths, so the current splits; the total resistance falls because adding a path makes it easier for charge to flow, which is why a parallel circuit draws more current from the same supply.

Both rules come from the same two conservation statements: charge is conserved at a junction, and energy per coulomb is conserved around a loop. A learner who can derive the rules from those statements can answer a circuit question they have not seen; a learner who has memorised 'series adds' will meet a combination circuit and have nothing to fall back on.

## See it

**physics.equation** · `V = I R`

The relationship between potential difference, current and resistance. Rearrange before substituting, so the quantity you want is alone on the left.

*V is the potential difference in volts, I the current in amperes and R the resistance in ohms. The equation holds for a component at constant temperature.*

**physics.units** · `V in volts (V) · I in amperes (A) · R in ohms (Ω) · P in watts (W)`

Each symbol is a quantity with a unit, and the unit is what makes an answer checkable.

*An answer of four is not an answer. Four ohms is, and four volts would be a different physical claim entirely.*

**physics.model** · `series: one path · parallel: two branches across the same supply`

Two circuits side by side. In the series circuit one path runs through both bulbs, so the same current passes each and the supply voltage divides between them. In the parallel circuit each bulb has its own branch across the supply, so each branch has the full supply voltage and the current divides.

*The arrows matter. In series the current arrow has one route; in parallel it splits at the junction and rejoins. The voltage label is written across each branch, not across the whole circuit.*

**physics.graph** · `resistor: straight through origin · bulb: curve steepening then flattening`

Current against potential difference for a fixed resistor and for a filament bulb. The resistor gives a straight line through the origin; the bulb curves as it heats and its resistance rises.

*The gradient of the straight line is one over the resistance. The curve is not a mistake: the assumption of constant temperature has stopped holding.*

## Worked examples

**A twelve volt supply drives a current of three amps through a resistor. Find its resistance.**

- Write the equation and rearrange it for the quantity asked for: R = V / I. — The question gives V and I and asks for R, so R must be alone on one side before any numbers go in. Substituting first and rearranging afterwards is where sign and division errors enter.
- Substitute the values: R = 12 / 3. — Twelve volts and three amps are in the correct units already, so no conversion is needed. Writing the units beside the numbers keeps track of what the division means.
- Calculate and state the unit: R = 4 Ω. — Volts divided by amps gives ohms. A bare four would not say whether it was four ohms, four volts or four amps.

Answer: 4 Ω

**Two six ohm resistors are connected in series across a twelve volt supply. Find the current through the circuit and the potential difference across each resistor.**

- Find the total resistance: R = 6 + 6 = 12 Ω. — In series the charge passes through both resistors in turn, so the two obstacles add. The same current flows through each.
- Rearrange V = I R for current: I = V / R = 12 / 12. — The supply voltage acts across the whole series combination, so the total resistance is the correct denominator for the total current.
- Calculate: I = 1 A, and then find each potential difference with V = I R = 1 × 6. — The current is the same through both resistors, so each takes one amp. Each potential difference is therefore six volts, and the two add to the twelve volt supply, which is the check that the energy bookkeeping is consistent.

Answer: 1 A, with 6 V across each resistor

## Wrong moves

**"Current is used up as it goes round the circuit, so the bulb uses some of it."**

Charge is conserved. If a bulb consumed current, charge would have to accumulate inside it, and there is nothing in the physics that allows that. What the bulb takes is energy, not charge, so the current after the bulb is the same as the current before it.

Fix: Separate the two currencies. Charge flows round the loop and is never consumed; energy per charge is transferred at each component. The ammeter reading is the same everywhere in a series loop, and the voltmeter reading is what changes.

**"The voltage is the same everywhere in a series circuit."**

Potential difference is energy transferred per coulomb, and in a series loop each coulomb passes through every component in turn. If every component took the full supply voltage, the charge would gain energy it was never given. The potential differences must add to the supply voltage.

Fix: In series the current is shared (it is the same everywhere) and the potential differences add. In parallel the potential difference is shared (it is the same across every branch) and the currents add. The two rules are mirror images.

**"Adding a second bulb in parallel makes the circuit harder to push current through, so both bulbs dim."**

Adding a parallel branch gives the charge another route, which makes it easier to flow, not harder. The total resistance falls and the supply delivers more current. Each branch still sits directly across the supply, so each bulb keeps the full voltage and stays as bright as it was alone.

Fix: In series the resistances add and every component shares the voltage, so both dim. In parallel the branches each see the full supply voltage, so brightness is unchanged and the battery supplies more total current.

## Keep this

- Charge is conserved and flows; energy per charge is transferred. Current and potential difference are those two ideas measured.
- In series the current is the same everywhere and the potential differences add; in parallel the potential difference is the same across each branch and the currents add.
- V = I R holds for a component at constant temperature, and the unit is part of the answer.
- Brightness follows the energy transferred per coulomb, which is the potential difference across the bulb.
