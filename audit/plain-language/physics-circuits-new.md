# physics-circuits after

Learner-facing prose, as the lesson page renders it. Layout, figures and check answers are unchanged.

## What you will be able to do

- Use the link between potential difference, current and resistance. Find any one of the three when the other two are known.
- Predict what is shared in a series circuit and in a parallel circuit. Say whether it is the current or the potential difference. Justify the prediction from conservation.
- Explain why a second bulb in parallel stays as bright as before. Explain why a second bulb in series dims both bulbs.

## Start here

Two identical bulbs. One battery. Wire them one after the other. Both look dim. Now wire them side by side. Give each bulb its own path back to the battery. Both look as bright as one bulb alone.

## Why it matters

The bulbs did not change. The battery did not change. So the difference must be in what each bulb gets. A circuit is an energy story told in two currencies. Charge flows, and is never used up. Energy per charge is handed over, and is used up. Keep those two apart, and this topic is simple.

## The idea

### Current is charge passing, not charge used up

A circuit is a closed path for charge. Current is the rate at which charge passes a point. We measure it in amperes. One ampere is one coulomb each second. A coulomb is a large amount of charge. Charge is never made and never lost. So in one loop, the same charge passes every point. The current is the same before the bulb as after it.

A bulb does not use up current. It takes energy from the charge that passes through. That is why an ammeter reads the same anywhere in a series loop. An ammeter is the meter that measures current. The two readings either side of a component are not a before and an after. If current were used up, charge would pile up inside the bulb. Nothing in the physics allows that.

### Potential difference is energy per charge, and it is what gets shared

The battery gives each coulomb a certain amount of energy. As charge passes through a component, some energy leaves as light and heat. The potential difference across that component counts the energy. It is the energy transferred for each coulomb that passes. Its unit is the volt. One volt is one joule per coulomb. So the number and its unit are both part of the answer.

In a series loop, charge passes every component in turn. The energy per coulomb is handed out in stages. So the potential differences add to the supply voltage. In a parallel circuit, each branch sits straight across the supply. Every branch gets the whole energy per coulomb. So each branch has the full supply voltage. The current then splits, because the charge has more than one route. A voltmeter measures potential difference. It is connected across a component, not in line with it.

### Resistance is the opposition that sets the current

Resistance measures how much a component opposes the current. Its unit is the ohm. For a component at a steady temperature, the current is proportional to the potential difference. Proportional means one doubles when the other doubles. The constant in that link is the resistance. So potential difference equals current times resistance. Rearranging is the everyday skill. Resistance is voltage divided by current. Current is voltage divided by resistance.

That rule assumes the temperature stays the same. A filament bulb heats up as it glows. Its resistance rises as it gets hotter. So its graph of current against voltage curves. The line is not straight. Naming the assumption is part of using the equation honestly. Some components break the assumption on purpose. A thermistor changes resistance with temperature. A diode lets current pass one way only.

### Series and parallel are consequences, not conventions

In series there is one path. The current has nowhere else to go. So it is the same all round the loop. The resistances add, because charge is pushed through each obstacle in turn. In parallel there are several paths. The current splits between them. The total resistance falls. A new path makes it easier for charge to flow. So a parallel circuit draws more current from the same supply.

Both rules come from the same two facts. Charge is conserved at a junction. Energy per coulomb is conserved around a loop. A learner who can derive the rules can start a new question. That question may be one they have never seen. A learner who memorised 'series adds' has nothing to fall back on. A combination circuit needs both rules at once.

## See it

**physics.equation** · `V = I R`

The link between potential difference, current and resistance. Rearrange before you substitute. Then the quantity you want is alone on the left.

*V is the potential difference in volts. I is the current in amperes. R is the resistance in ohms. The equation holds for a component at a constant temperature.*

**physics.units** · `V in volts (V) · I in amperes (A) · R in ohms (Ω) · P in watts (W)`

Each symbol is a quantity with a unit. The unit is what makes an answer checkable.

*An answer of four is not an answer. Four ohms is an answer. Four volts would be a different claim about the circuit.*

**physics.model** · `series: one path · parallel: two branches across the same supply`

Two circuits side by side. In the series circuit one path runs through both bulbs. The same current passes each bulb. The supply voltage divides between them. In the parallel circuit each bulb has its own branch. Each branch has the full supply voltage. The current divides between the branches.

*The arrows matter. In series the current has one route. In parallel it splits at the junction and rejoins. The voltage label is written across each branch. It is not written across the whole circuit.*

**physics.graph** · `resistor: straight through origin · bulb: curve steepening then flattening`

Current against potential difference, for a fixed resistor and for a filament bulb. The resistor gives a straight line through the origin. The bulb curve rises as it heats. Its resistance rises with it.

*The gradient of the straight line is one over the resistance. Gradient means steepness. The curve is not a mistake. The constant-temperature assumption has stopped holding.*

## Worked examples

**A twelve volt supply drives a current of three amps through a resistor. Find its resistance.**

- Write the equation. Rearrange it for the quantity asked for: R = V / I. — The question gives V and I. It asks for R. So R must be alone before any numbers go in. Substituting first and rearranging later is where errors start.
- Substitute the values: R = 12 / 3. — Twelve volts and three amps are already in the right units. So no conversion is needed. Writing the units beside the numbers shows what the division means.
- Calculate and state the unit: R = 4 Ω. — Volts divided by amps gives ohms. A bare four does not say which unit it is. It could be four ohms, four volts or four amps.

Answer: 4 Ω

**Two six ohm resistors are connected in series across a twelve volt supply. Find the current through the circuit and the potential difference across each resistor.**

- Find the total resistance: R = 6 + 6 = 12 Ω. — In series the charge passes through both resistors in turn. So the two obstacles add. The same current flows through each one.
- Rearrange V = I R to get current alone. Then I = V / R = 12 / 12. — The supply voltage acts across the whole series combination. So the total resistance is the right divisor for the total current.
- Calculate: I = 1 A. Then find each potential difference: V = I R = 1 × 6. — The current is the same through both resistors. So each takes one amp. Each potential difference is six volts. The two add to the twelve volt supply. That addition is the check on the energy bookkeeping.

Answer: 1 A, with 6 V across each resistor

## Wrong moves

**"Current is used up as it goes round the circuit. So the bulb uses some of it."**

Charge is conserved. If a bulb used up current, charge would have to pile up inside it. Nothing in the physics allows that. What the bulb takes is energy, not charge. So the current after the bulb equals the current before it.

Fix: Keep the two currencies apart. Charge flows round the loop and is never used up. Energy per charge is handed over at each component. An ammeter reads the same value all round a series loop. The voltmeter reading is the one that changes.

**"The voltage is the same everywhere in a series circuit."**

Potential difference is energy transferred per coulomb. In a series loop each coulomb passes every component in turn. Suppose every component took the full supply voltage. Then the charge would gain energy it was never given. So the potential differences must add to the supply voltage.

Fix: In series the current is the same everywhere. The potential differences add. In parallel the potential difference is the same across every branch. The currents add. The two rules are mirror images of each other.

**"Adding a second bulb in parallel makes the circuit harder to push current through. So both bulbs dim."**

A parallel branch gives the charge another route. That makes it easier to flow, not harder. The total resistance falls, so the supply delivers more current. Each branch still sits straight across the supply. So each bulb keeps the full voltage and stays as bright as before.

Fix: In series the resistances add. Every component shares the voltage, so both dim. In parallel each branch sees the full supply voltage. Brightness is unchanged, and the battery supplies more total current.

## Keep this

- Charge is conserved and flows. Energy per charge is transferred. Current and potential difference are those two ideas measured.
- In series the current is the same everywhere. The potential differences add. In parallel the potential difference is the same across each branch. The currents add.
- V = I R holds for a component at a constant temperature. The unit is part of the answer.
- Brightness follows the energy transferred per coulomb. That is the potential difference across the bulb.
