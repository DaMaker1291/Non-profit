import { defineGapLesson } from "./_gap-lesson";

// PHYSICS GAP BATCH 3 — electromagnetic induction, thermal energy and fluids.

export const PHYSICS_EM_INDUCTION = defineGapLesson({
  conceptId: "em-induction",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, electromagnetism: electromagnetic induction, generators and transformers",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE physics subject content for electromagnetic induction and transformers. The transformer examples are original.",
  },
  objectives: [
    {
      statement:
        "Explain that a changing magnetic flux through a coil induces a voltage, and name the factors that increase it.",
      evidence:
        "The learner states that moving a magnet faster, using more turns or using a stronger magnet increases the induced voltage.",
    },
    {
      statement:
        "Use the transformer turns ratio to calculate a secondary voltage.",
      evidence:
        "For 240 V across 1,200 primary turns and 100 secondary turns, the learner finds 20 V.",
    },
    {
      statement:
        "Use power conservation in an ideal transformer to find a current.",
      evidence:
        "For a 230 V primary and a 23 V secondary delivering 2 A, the learner finds a primary current of 0.2 A.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["magnetism", "electricity-circuits"],
    check: [
      {
        id: "d1",
        question: "What happens to a wire carrying a current in a magnetic field?",
        answer:
          "It experiences a force perpendicular to both the current and the field, described by the motor effect.",
        targets: ["magnetism"],
      },
      {
        id: "d2",
        question: "What is electrical power in terms of voltage and current?",
        answer: "P = VI; power equals voltage multiplied by current.",
        targets: ["electricity-circuits"],
      },
    ],
  },
  introduction: {
    hook:
      "Push a magnet into a coil and its meter needle jumps. Hold the magnet still and the needle falls back. The meter reacts to a changing flux, not to a steady magnet. This effect is electromagnetic induction. Generators use it, and so do transformers.",
    why:
      "Induction is the motor effect turned around. A current in a field feels a force. A moving field beside a coil makes a voltage. Generators turn motion into electricity this way. Transformers change voltage because the flux keeps changing. Direct current gives a steady flux, so it does nothing in a transformer.",
  },
  explanation: [
    {
      heading: "Induction needs a change, not just a field",
      paragraphs: [
        "Place a bar magnet beside a coil and leave it still. The meter shows nothing at all. Its field crosses the coil, yet no voltage appears. Move the magnet inward instead. The needle twitches at once. What matters is that the flux through the coil has altered. Electromagnetic induction is the name for this effect. A voltage is pushed across the ends of the wire. Pull the magnet back out and the needle swings the other way. Stop moving the magnet and the effect dies away.",
        "Three things make the induced voltage larger. Push the magnet faster. A quicker move squeezes the same change into less time, so the push is harder. Wind more turns on the coil. Every extra turn adds its own small voltage. Use a stronger magnet, which carries more flux through the coil. Wind a thousand turns and a hand-driven magnet can light a small lamp. Five turns will not do it. The induced current also sets up its own magnetic field. That new field opposes the motion that caused it. So the coil feels a drag against the magnet.",
      ],
    },
    {
      heading: "Generators turn motion into alternating voltage",
      paragraphs: [
        "A generator is a coil spun between the poles of a magnet. As it rotates, the amount of flux threading the coil rises and falls. The induced voltage rises and falls with it. Twice in each full turn the voltage reverses direction. Slip rings take the current out while the coil keeps spinning. The wires do not twist up, because each ring turns with its own brush. Power stations build machines like this. The grid needs alternating current, and spinning coils supply it. Fleming's right-hand rule predicts the direction of the induced current. Point the first finger with the field. Point the thumb along the motion. The second finger then shows the current.",
        "A dynamo for a bicycle lamp is a generator too, but it has a commutator. This split ring swaps the connections at every half turn. So the output current leaves in one direction only. That makes it direct current. Give the coil a faster spin. The voltage rises, and the alternations come more often. More turns or a stronger magnet raise the voltage as well. Spin it faster still and the lamp burns brighter.",
      ],
    },
    {
      heading: "Transformers change voltage by the turns ratio",
      paragraphs: [
        "A transformer is two separate coils sharing one iron core. Feed alternating current into the primary coil. Its field in the core keeps growing, collapsing and reversing. The iron carries that changing flux to the secondary coil. There the shifting flux induces a voltage across the ends. The size of the secondary voltage follows the turns. In a simple formula, primary voltage over secondary voltage equals primary turns over secondary turns. This formula assumes an ideal transformer. It assumes the iron core traps nearly all the flux. It also assumes there is negligible heating in the coils. A real transformer lets a little energy escape as heat.",
        "When the secondary has fewer turns than the primary, the device steps voltage down. When it has more turns, the voltage steps up. In an ideal transformer the power leaving equals the power entering. So reducing the voltage raises the current by the same factor. That is why a phone charger's lead is thin. It carries a larger current at low volts. A steady direct current will not work. It makes a constant field in the core. There is nothing there to induce a secondary voltage. That is why transformers run on alternating current.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "V is voltage in volts; N is the turns count, no unit; p and s are primary and secondary coil labels, no unit. The formula says primary voltage over secondary voltage equals primary turns over secondary turns.",
      notation: "Vp/Vs = Np/Ns",
      caption:
        "With 240 volts across 1,200 primary turns and 100 secondary turns, the secondary voltage is 240 × 100/1,200 = 20 volts.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "V is voltage in volts and I is current in amperes; p and s label primary and secondary coils. The equation says primary V times primary I equals secondary V times secondary I, so ideal power is conserved.",
      notation: "VpIp = VsIs",
      caption:
        "A 23 volt secondary delivering 2 amperes uses 46 watts, so a 230 volt primary draws 0.2 amperes. The voltage falls by ten times and the current rises by ten times.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "V is voltage in volts (V); I is current in amperes (A); P is power in watts (W); N is turns count, with no unit. The key shows the units; the turns ratio has no unit.",
      notation: "V: V · I: A · P: W · N: turns",
      caption:
        "The turns ratio has no unit, so it does not change the voltage unit. A transformer changes the size of the voltage, not its unit.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "A transformer has 1,200 turns on the primary and 100 turns on the secondary. The primary voltage is 240 V. Find the secondary voltage.",
      steps: [
        {
          move: "Use Vp/Vs = Np/Ns and rearrange to Vs = Vp × Ns/Np.",
          why:
            "The secondary voltage is the unknown. The turns ratio scales the primary voltage up or down.",
        },
        {
          move: "Substitute Vs = 240 V × 100/1,200.",
          why:
            "The ratio 100/1,200 is less than one, so this is a step-down transformer and the secondary voltage will be smaller.",
        },
        {
          move: "Vs = 20 V.",
          why:
            "The voltage is in volts because the turns ratio is dimensionless. The secondary has one twelfth of the primary turns, so it has one twelfth of the voltage.",
        },
      ],
      answer: "The secondary voltage is 20 V.",
    },
    {
      id: "w2",
      prompt:
        "An ideal transformer has a 230 V primary and a 23 V secondary delivering 2 A. Find the primary current.",
      steps: [
        {
          move: "Find the secondary power: Ps = VsIs = 23 V × 2 A = 46 W.",
          why:
            "Power is voltage times current. This is the power delivered to the secondary circuit.",
        },
        {
          move: "Use power conservation VpIp = VsIs and rearrange to Ip = Ps/Vp.",
          why:
            "An ideal transformer has no energy losses, so the primary power equals the secondary power.",
        },
        {
          move: "Substitute Ip = 46 W / 230 V = 0.2 A.",
          why:
            "The primary voltage is ten times the secondary, so the primary current is one tenth of the secondary current.",
        },
      ],
      answer: "The primary current is 0.2 A.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "A transformer works with direct current because it still has a magnetic field.",
      whyItFails:
        "Induction requires a changing flux. A steady DC current produces a steady field, so the flux through the secondary does not change and no voltage is induced. The transformer may heat up, but it does not transfer power.",
      correction:
        "Check whether the current changes. Transformers need alternating current, or a continuously changing current, to produce a changing flux.",
      contrast: {
        wrong: "DC passes through a transformer because the primary creates a field.",
        right: "DC produces a steady flux, so no voltage is induced; transformers need AC.",
      },
    },
    {
      id: "m2",
      belief: "A step-up transformer increases power because it increases voltage.",
      whyItFails:
        "In an ideal transformer, power is conserved. Increasing the voltage decreases the current by the same factor, so the power stays the same. A real transformer loses some power to heating, so the output is slightly less than the input.",
      correction:
        "Use VpIp = VsIs. The voltage and current change in opposite directions; the product is the power.",
      contrast: {
        wrong: "A step-up transformer gives more power out than in.",
        right: "It raises voltage and lowers current, keeping ideal power constant.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A transformer has 500 primary turns and 50 secondary turns. If the primary voltage is 100 V, find the secondary voltage.",
      hint: "Use the turns ratio: the secondary voltage is the primary voltage multiplied by secondary turns over primary turns.",
      answer: "Vs = 100 × 50/500 = 10 V.",
      feedback: {
        correct: "You applied the turns ratio and recognised a step-down transformer.",
        incorrect:
          "The ratio is 50/500 = 0.1, so the secondary voltage is 10 V, not 1,000 V.",
      },
    },
    {
      id: "p2",
      prompt:
        "Why does moving a magnet faster into a coil increase the induced voltage?",
      hint: "Think about how quickly the magnetic flux through the coil is changing.",
      answer:
        "A faster movement changes the flux more quickly, and a faster change induces a larger voltage.",
      feedback: {
        correct: "You linked the voltage to the rate of change of flux.",
        incorrect:
          "The induced voltage depends on how fast the flux changes. Moving the magnet faster makes the change happen in less time, so the voltage is larger.",
      },
    },
    {
      id: "p3",
      prompt:
        "An ideal transformer has a 12 V secondary delivering 3 A from a 240 V primary. Find the primary current.",
      hint: "Find the secondary power first, then divide by the primary voltage.",
      answer: "Ps = 36 W, so Ip = 36/240 = 0.15 A.",
      feedback: {
        correct: "You conserved power and divided by the primary voltage.",
        incorrect:
          "The secondary power is 12 × 3 = 36 W. The primary current is 36/240 = 0.15 A, not 3 A.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "A transformer has 1,500 primary turns, 75 secondary turns and a 300 V primary. Find the secondary voltage.",
      modelAnswer: "15 V",
      marking: [
        "Uses Vs = Vp × Ns/Np.",
        "Computes 300 × 75/1,500 = 15 V and recognises a step-down result.",
      ],
      check: { accepted: ["15 V", "15V", "15"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "An ideal transformer steps 240 V up to 600 V. The secondary circuit draws 0.8 A. Find the primary current.",
      modelAnswer: "2 A",
      marking: [
        "Finds the secondary power as 600 × 0.8 = 480 W.",
        "Uses power conservation and divides 480 W by 240 V to get 2 A.",
      ],
      check: { accepted: ["2 A", "2A", "2"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why a changing magnetic flux induces a voltage. Explain why a transformer fails on direct current.\nExplain why a step-up transformer does not add power.",
      modelAnswer:
        "A changing flux through a coil induces a voltage; a steady flux does not. A transformer relies on alternating current to create a changing flux in the core, so direct current produces no induced secondary voltage. In an ideal transformer, power is conserved, so a step-up in voltage is accompanied by a step-down in current and the power remains the same.",
      marking: [
        "Links induction to a changing magnetic flux.",
        "Explains that DC gives a steady flux and therefore no induced voltage.",
        "Uses power conservation to explain the voltage–current trade-off.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A power station generates at 25 kV and a transformer steps this up to 400 kV for transmission. The transmission line carries 500 A at 400 kV. Find the power transmitted. Find the current at 25 kV before the transformer.\nExplain why high voltage reduces heating losses. State an assumption.",
      whyItTransfers:
        "The lesson uses a two-coil transformer. The grid example chains a step-up transformer with transmission losses, so the learner must conserve power and connect a lower current to lower heating.",
      answer:
        "Power = 400 kV × 500 A = 200,000,000 W, or 200 MW. At 25 kV the current is 200 MW / 25 kV = 8,000 A. For the same power, a higher voltage means a lower current. Heating in the cables is I²R, so a smaller current greatly reduces the power lost as heat. The calculation assumes an ideal transformer and a transmission line whose resistance is constant.",
      marking: [
        "Calculates 200 MW from 400 kV and 500 A.",
        "Uses power conservation to find 8,000 A at 25 kV.",
        "Explains that lower current reduces I²R heating and states an assumption.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What is needed to induce a voltage in a coil?",
      answer: "A changing magnetic flux through the coil.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "State the transformer turns-ratio equation.",
      answer: "Vp/Vs = Np/Ns.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why does a transformer not work with DC?",
      answer:
        "DC produces a steady magnetic flux, so there is no change to induce a secondary voltage.",
      when: "month-later",
    },
  ],
  summary: [
    "A changing magnetic flux induces a voltage; a steady field does not.",
    "More turns, a stronger magnet or a faster change increases the induced voltage.",
    "Transformers use the turns ratio Vp/Vs = Np/Ns and need alternating current.",
    "Ideal transformers conserve power, so voltage and current change in opposite directions.",
  ],
});

export const PHYSICS_THERMAL_PHYSICS = defineGapLesson({
  conceptId: "thermal-physics",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, energy: conduction, convection, radiation, specific heat capacity and latent heat",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE physics subject content for thermal energy. The water and ice calculations are original.",
  },
  objectives: [
    {
      statement:
        "Distinguish temperature from heat and describe conduction, convection and radiation.",
      evidence:
        "The learner explains that temperature measures average particle kinetic energy while heat is energy transferred, and matches each transfer process to its mechanism.",
    },
    {
      statement:
        "Calculate the energy needed to change the temperature of a substance using E = mcΔT.",
      evidence:
        "For 2 kg of water heated by 10 °C, the learner calculates 84,000 J.",
    },
    {
      statement:
        "Calculate the energy needed for a state change using E = mL.",
      evidence:
        "For 0.5 kg of ice melted with a specific latent heat of 334,000 J/kg, the learner calculates 167,000 J.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["energy-conservation"],
    check: [
      {
        id: "d1",
        question: "What happens to energy in a closed system?",
        answer:
          "It is conserved: energy is transferred between stores but not created or destroyed.",
        targets: ["energy-conservation"],
      },
      {
        id: "d2",
        question: "What is the difference between temperature and heat?",
        answer:
          "Temperature measures the average kinetic energy of particles; heat is energy transferred because of a temperature difference.",
        targets: ["energy-conservation"],
      },
    ],
  },
  introduction: {
    hook:
      "A metal spoon in hot soup gets hot fast. A wooden handle stays cool. The metal moves energy through its lattice quickly. A radiator warms a room by convection. The Sun warms the Earth by radiation through empty space. Three mechanisms move the same thing: thermal energy.",
    why:
      "Thermal physics blurs words that must stay apart. Temperature is not heat. Specific heat is not latent heat. Conduction is not convection. The equations look simple, but each answers a different question. E = mcΔT is for a temperature change. E = mL is for a state change. This lesson keeps the store and the transfer separate.",
  },
  explanation: [
    {
      heading: "Temperature, heat and the three transfer mechanisms",
      paragraphs: [
        "Temperature measures the average kinetic energy of the particles in a substance. Heat is energy transferred from a hotter body to a cooler one. The transfer happens because of the temperature difference. A spark can be hotter than a bath. The bath holds far more thermal energy, because it has more particles. Temperature and total thermal energy are different quantities. A thermometer reads temperature, not stored energy.",
        "Conduction passes energy along by particle collisions. Metals conduct well, because free electrons carry energy quickly. Convection moves energy by the flow of a fluid. Warm fluid is less dense, so it rises. Cooler fluid sinks and takes its place. Radiation carries energy as infrared waves. It needs no medium, so sunlight crosses empty space. Every object above absolute zero radiates. A hot object radiates more than a cool one.",
        "The three mechanisms often work together in one object. A radiator warms the air near it by conduction and radiation. That warm air then rises and carries energy across the room. A vacuum flask slows all three at once. Its silvered walls reflect radiation. Its vacuum stops conduction and convection. The stopper closes the last path.",
      ],
    },
    {
      heading: "Specific heat capacity: energy for a temperature change",
      paragraphs: [
        "Specific heat capacity is the energy to raise one kilogram by one degree Celsius. Water has a high value, about 4,200 J/kg°C. The energy for a temperature change is E = mcΔT. Take 2 kg of water heated by 10 °C. Then E = 2 × 4,200 × 10 = 84,000 J. Water's high value explains slow kettles and mild coastal climates. Sand has a low value, so it heats and cools quickly. A sea breeze follows from that difference.",
        "The equation assumes no state change during the heating. It also assumes no energy is lost to the surroundings. A third assumption is that c stays constant over the range. In reality c changes slightly with temperature. A well-insulated container and a small rise keep the model close. The unit of c shows what the energy depends on. Joules per kilogram per degree means energy scales with mass. It also scales with the temperature change.",
      ],
    },
    {
      heading: "Latent heat: energy for a state change",
      paragraphs: [
        "Melting and boiling happen at a fixed temperature. Energy still goes in, but the reading does not rise. The energy breaks the attractions between particles. It does not raise their average kinetic energy. The energy per kilogram is the specific latent heat L. The equation is E = mL. For 0.5 kg of ice with L = 334,000 J/kg, melting needs 167,000 J. The temperature stays at 0 °C throughout.",
        "Latent heat of fusion covers solid to liquid changes. Latent heat of vaporisation covers liquid to gas. The second is much larger, because the particles must separate completely. The model assumes a pure sample at constant pressure. Impurities lower the melting point and change the measured value. A pure sample is part of the idealisation. Boiling point also depends on pressure, so water boils lower on a mountain.",
        "Heating a cold solid to hot gas takes three stages. The temperature rises within the solid. Then it holds steady through melting. It rises again in the liquid, then holds through boiling. Then it rises in the gas. Each steady stage costs latent heat. Each rising stage costs specific heat. A graph of temperature against energy shows the flat steps. That shape tells you which equation applies.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "E is energy transferred in joules; m is mass in kilograms; c is specific heat capacity in joules per kilogram per degree Celsius; ΔT is temperature change in degrees Celsius. The formula says energy equals mass times c times ΔT.",
      notation: "E = mcΔT",
      caption:
        "For 2 kilograms of water with c = 4,200 joules per kilogram per degree Celsius and ΔT = 10 degrees Celsius, E = 84,000 joules. The unit of c makes the result a joule.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "E is energy transferred in joules; m is mass in kilograms; L is specific latent heat in joules per kilogram. The formula E = mL says energy equals mass times specific latent heat during a state change.",
      notation: "E = mL",
      caption:
        "For 0.5 kg of ice with L = 334,000 J/kg, E = 167,000 J. The energy breaks the arrangement rather than raising the temperature.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "E is energy in J; m is mass in kg; ΔT is temperature change in °C; c is specific heat capacity in J/(kg°C); L is latent heat in J/kg. The key shows the units.",
      notation: "E: J · m: kg · ΔT: °C · c: J/(kg°C) · L: J/kg",
      caption:
        "Multiplying kilograms by joules per kilogram per degree Celsius by degrees Celsius leaves joules. Latent heat omits the temperature factor because temperature is constant.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Calculate the energy needed to heat 2 kg of water from 20 °C to 30 °C. Take c = 4,200 J/kg°C.",
      steps: [
        {
          move: "Find the temperature change: ΔT = 30 °C − 20 °C = 10 °C.",
          why:
            "The equation uses the change in temperature, not the final temperature. A change of 10 °C is the same size as a change of 10 K.",
        },
        {
          move: "Use E = mcΔT and substitute E = 2 kg × 4,200 J/kg°C × 10 °C.",
          why:
            "The mass, specific heat capacity and temperature change are all known. The units combine to give joules.",
        },
        {
          move: "E = 84,000 J.",
          why:
            "This is the energy transferred to the water, assuming no heat loss to the surroundings.",
        },
      ],
      answer: "The energy needed is 84,000 J.",
    },
    {
      id: "w2",
      prompt:
        "Calculate the energy needed to melt 0.5 kg of ice at 0 °C. The specific latent heat of fusion is 334,000 J/kg.",
      steps: [
        {
          move: "Use E = mL.",
          why:
            "Melting is a state change at constant temperature, so the temperature-change equation does not apply.",
        },
        {
          move: "Substitute E = 0.5 kg × 334,000 J/kg.",
          why:
            "The mass is in kilograms and the latent heat is energy per kilogram, so the product is in joules.",
        },
        {
          move: "E = 167,000 J.",
          why:
            "The energy breaks the ice lattice; the temperature stays at 0 °C until all the ice has melted.",
        },
      ],
      answer: "The energy needed is 167,000 J.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Adding energy to a substance always raises its temperature.",
      whyItFails:
        "During a state change, the energy changes the arrangement of particles rather than their average kinetic energy, so the temperature stays constant. The added energy is stored as latent heat, not reflected in a thermometer reading.",
      correction:
        "Check whether the substance is changing state. Use E = mcΔT only for a temperature change within one state; use E = mL during melting or boiling.",
      contrast: {
        wrong: "Ice at 0 °C rises in temperature as soon as it starts to melt.",
        right: "Melting ice stays at 0 °C until all the ice has become water.",
      },
    },
    {
      id: "m2",
      belief: "A metal at room temperature contains no thermal energy because it feels cold.",
      whyItFails:
        "Every object above absolute zero has thermal energy from particle motion. A metal feels cold because it conducts energy away from your hand quickly, not because it has no energy. Temperature is a measure of average particle kinetic energy, not a measure of total energy.",
      correction:
        "Distinguish temperature from total thermal energy. A large cool object can contain more thermal energy than a small hot one because it has more particles.",
      contrast: {
        wrong: "Cold metal has no thermal energy.",
        right: "It has thermal energy; it feels cold because it conducts heat away from the hand.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "How much energy is needed to heat 1 kg of water by 5 °C? Take c = 4,200 J/kg°C.",
      hint: "Multiply the mass, the specific heat capacity and the temperature change.",
      answer: "E = 1 × 4,200 × 5 = 21,000 J.",
      feedback: {
        correct: "You used E = mcΔT with the temperature change, not the final temperature.",
        incorrect:
          "The energy is 1 × 4,200 × 5 = 21,000 J. Using 25 °C as the change would overcount.",
      },
    },
    {
      id: "p2",
      prompt:
        "Why does a metal spoon heat up faster than a wooden spoon in hot soup?",
      hint: "Compare how easily each material conducts energy through its particles.",
      answer:
        "Metal conducts energy quickly through free electrons and particle collisions, while wood conducts poorly.",
      feedback: {
        correct: "You linked the rate to conduction and the material's structure.",
        incorrect:
          "Both spoons receive energy, but metal conducts it away from the hot end much faster because of its free electrons.",
      },
    },
    {
      id: "p3",
      prompt:
        "How much energy is needed to boil away 0.2 kg of water at 100 °C? The specific latent heat of vaporisation is 2,260,000 J/kg.",
      hint: "Use E = mL because the temperature stays at 100 °C during boiling.",
      answer: "E = 0.2 × 2,260,000 = 452,000 J.",
      feedback: {
        correct: "You used latent heat rather than a temperature-change equation.",
        incorrect:
          "Boiling is a state change, so use E = mL: 0.2 × 2,260,000 = 452,000 J. The temperature does not rise during boiling.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Calculate the energy needed to heat 3 kg of water. It is heated from 18 °C to 28 °C. Take c = 4,200 J/kg°C.",
      modelAnswer: "126,000 J",
      marking: [
        "Finds the temperature change as 28 − 18 = 10 °C, not 28 °C.",
        "Uses E = mcΔT and computes 3 × 4,200 × 10 = 126,000 J.",
      ],
      check: { accepted: ["126,000 J", "126000 J", "126 kJ", "126000"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Calculate the energy needed to melt 0.25 kg of ice. The ice is at 0 °C. The specific latent heat of fusion is 334,000 J/kg.",
      modelAnswer: "83,500 J",
      marking: [
        "Chooses E = mL because the temperature is constant during melting.",
        "Multiplies 0.25 by 334,000 to get 83,500 J.",
      ],
      check: { accepted: ["83,500 J", "83500 J", "83.5 kJ", "83500"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain how specific heat capacity and specific latent heat differ. Explain why temperature stays constant during a state change.",
      modelAnswer:
        "Specific heat capacity is the energy needed to raise the temperature of one kilogram of a substance by one degree Celsius. Specific latent heat is the energy needed to change the state of one kilogram of a substance without changing its temperature. During a state change, the energy overcomes the forces between particles rather than increasing their average kinetic energy, so the temperature remains constant.",
      marking: [
        "Defines specific heat capacity per kilogram per degree.",
        "Defines specific latent heat per kilogram for a state change.",
        "Explains that the energy changes particle arrangement, not average kinetic energy.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "A metal spoon is left in hot soup. (a) Name the main process that heats the spoon and explain it in terms of particles or free electrons. (b) A 0.3 kg block of ice at 0 °C is melted and the water is then heated to 20 °C. Calculate the total energy needed. Take L = 334,000 J/kg and c = 4,200 J/kg°C.",
      modelAnswer:
        "(a) Conduction. Particles at the hot end vibrate more and collide with neighbouring particles, passing energy along; in a metal, free electrons also carry energy quickly. (b) Melting: E = mL = 0.3 × 334,000 = 100,200 J. Heating the melted water: E = mcΔT = 0.3 × 4,200 × 20 = 25,200 J. Total = 100,200 + 25,200 = 125,400 J. The temperature stays at 0 °C during melting, then rises during the heating stage.",
      marking: [
        "Names conduction and explains energy transfer by particle collisions or free electrons.",
        "Uses E = mL for melting and gets 100,200 J.",
        "Uses E = mcΔT for the temperature change, adds the two stages and gets 125,400 J.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "An electric heater supplies 500 W to 1.5 kg of water for 4 minutes. Assuming no heat loss, find the temperature rise. Then explain why the actual rise would be smaller. Take c = 4,200 J/kg°C.",
      whyItTransfers:
        "The lesson calculates the energy for a temperature change. The heater supplies power over time, so the learner must first find the energy and then rearrange E = mcΔT, while recognising the idealisation.",
      answer:
        "Energy supplied = power × time = 500 W × 240 s = 120,000 J. Rearranging E = mcΔT gives ΔT = E/(mc) = 120,000/(1.5 × 4,200) ≈ 19.0 °C. In practice some energy is lost to the surroundings, so the water's temperature rise would be smaller; the calculation assumes perfect insulation and that all the heater's energy enters the water.",
      marking: [
        "Converts 4 minutes to 240 s and finds 120,000 J.",
        "Rearranges E = mcΔT and gets about 19 °C.",
        "Explains that heat loss makes the actual rise smaller and states the assumption.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What is the difference between temperature and heat?",
      answer:
        "Temperature measures average particle kinetic energy; heat is energy transferred because of a temperature difference.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "State the equation for a temperature change.",
      answer: "E = mcΔT.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why does the temperature stay constant during melting?",
      answer:
        "The energy changes the particle arrangement rather than increasing average kinetic energy.",
      when: "month-later",
    },
  ],
  summary: [
    "Temperature measures average particle kinetic energy; heat is energy in transit.",
    "Conduction, convection and radiation transfer thermal energy by different mechanisms.",
    "E = mcΔT applies to a temperature change within one state.",
    "E = mL applies to a state change at constant temperature.",
  ],
});

export const PHYSICS_PRESSURE_FLUIDS = defineGapLesson({
  conceptId: "pressure-fluids",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, forces and pressure: pressure, density and pressure in fluids",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE physics subject content for pressure and fluids. The hydraulic and depth examples are original.",
  },
  objectives: [
    {
      statement:
        "Calculate pressure as force divided by area and explain why the same force can produce very different pressures.",
      evidence:
        "For a 600 N force over 0.02 m², the learner calculates 30,000 Pa and explains the stiletto-heel effect.",
    },
    {
      statement:
        "Calculate the pressure at a depth in a fluid using P = ρgh.",
      evidence:
        "For water of density 1,000 kg/m³ at 5 m depth, the learner calculates 49,000 Pa.",
    },
    {
      statement:
        "Use the hydraulic principle to find a force or area in a simple hydraulic system.",
      evidence:
        "The learner uses equal pressure to find the output force when a small piston and a larger piston have known areas.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["forces-basics"],
    check: [
      {
        id: "d1",
        question: "What is the weight of a 10 kg mass where g = 9.8 N/kg?",
        answer: "W = mg = 10 × 9.8 = 98 N. Weight is a force, not a mass.",
        targets: ["forces-basics"],
      },
      {
        id: "d2",
        question: "What is the difference between mass and weight?",
        answer:
          "Mass is the amount of matter, measured in kilograms; weight is the gravitational force on that mass, measured in newtons and equal to mg.",
        targets: ["forces-basics"],
      },
    ],
  },
  introduction: {
    hook:
      "A stiletto heel and a flat shoe push on a floor with the same force. The heel dents wood. The flat shoe does not. The heel presses on a smaller area. In water, pressure grows with depth. A dam is thicker at the bottom for that reason. Hydraulic brakes turn a small force into a large one.",
    why:
      "Pressure links force to area. In a fluid it links depth to density. The two formulas share one idea: a force spread over an area. P = F/A is the direct form. P = ρgh comes from the weight of the fluid above. Hydraulics uses equal pressure to trade force for area. This lesson keeps the area and depth effects apart and checks units at each step.",
  },
  explanation: [
    {
      heading: "Pressure is force spread over area",
      paragraphs: [
        "Pressure is force divided by area, so P = F/A. The unit is the pascal, one newton per square metre. A 600 N person on a heel of 0.02 m² presses with 30,000 Pa. The same person on a flat sole of 0.2 m² presses with 3,000 Pa. The force is unchanged, but the small area concentrates it. Sharp knives cut for the same reason. Wide tyres spread the load on soft ground. A drawing pin works the same way in reverse. The sharp point presses hard, and the wide head stays kind to a thumb.",
        "Only the force perpendicular to the surface counts as pressure. A force along the surface produces shear instead. The area is the contact area, not the whole surface of the object. The model assumes the force is spread evenly over that area. Real contact can have small points of high pressure. A rough surface may scratch even when the average pressure is low. So the average is a guide, not a guarantee.",
      ],
    },
    {
      heading: "Pressure in a fluid increases with depth",
      paragraphs: [
        "In a still fluid, the pressure at depth h is P = ρgh. The pressure comes from the weight of the fluid column above. Density is mass per unit volume, measured in kg/m³. Take water of 1,000 kg/m³ at 5 m depth, with g = 9.8 N/kg. Then P = 1,000 × 9.8 × 5 = 49,000 Pa. That is the pressure from the water alone. The total also includes atmospheric pressure at the surface.",
        "At one depth, the pressure pushes equally in all directions. A diver feels it on the ears. A hole in a tank sprays sideways as well as down. The formula assumes a fluid of constant density. It also assumes the fluid is not moving. Water is nearly incompressible, so it fits well. A tall column of gas does not, because gas density falls with height. For a gas, P = ρgh is only a rough guide.",
      ],
    },
    {
      heading: "Hydraulics uses equal pressure to multiply force",
      paragraphs: [
        "A sealed hydraulic system carries pressure from one piston to another. The pressure is the same at both ends. If the second piston has a larger area, it feels a larger force. The rule is F₂ = F₁ × A₂/A₁. Push 20 N on 0.01 m² and the pressure is 2,000 Pa. On 0.05 m², that pressure gives 100 N. The force grows by the ratio of the two areas.",
        "The multiplication is not free energy. The small piston must move farther than the large one. Work in equals work out in an ideal system. The model assumes an incompressible fluid and a sealed system. It also assumes friction is negligible. Real fluid leaks, hoses stretch and friction loses energy. So the real output force is lower than the ideal value. A car lift trades a long slow push for a short strong one.",
        "Pressure also explains floating and sinking. A fluid pushes up on any object placed in it. That upward push is upthrust. It equals the weight of the fluid pushed aside. A block floats when its weight is less than that displaced weight. A steel ship floats because its hull displaces a large volume of water. The same steel block sinks, because it displaces less. This idea assumes the fluid is still. Moving water and currents change the force. The weight of the displaced fluid is the key quantity here.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "P is pressure in pascals; F is force in newtons; A is contact area in square metres. The formula P = F/A says pressure equals force divided by area.",
      notation: "P = F/A",
      caption:
        "A 600 newton force on 0.02 square metres gives 30,000 pascals; the same force on 0.2 square metres gives 3,000 pascals. A larger area lowers the pressure.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "P is fluid pressure in pascals; ρ is density in kilograms per cubic metre; g is gravitational field strength in newtons per kilogram; h is depth in metres. The formula says pressure equals density times g times depth.",
      notation: "P = ρgh",
      caption:
        "Water of density 1,000 kilograms per cubic metre at 5 metres depth gives 49,000 pascals. Doubling the depth doubles the pressure because the column is twice as tall.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "P is pressure in Pa; F is force in N; A is area in metres squared (m²); ρ is density in kilograms per metre cubed (kg/m³); h is depth in metres; m is metres. The key shows the units.",
      notation: "P: Pa · F: N · A: m² · ρ: kg/m³ · h: m",
      caption:
        "One pascal is one newton per square metre. Multiplying kilograms per cubic metre by metres per second squared by metres also gives newtons per square metre.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "A force of 600 N acts on an area of 0.02 m². Calculate the pressure.",
      steps: [
        {
          move: "Use P = F/A.",
          why:
            "Pressure is force divided by the contact area. The force must be perpendicular to the surface.",
        },
        {
          move: "Substitute P = 600 N / 0.02 m².",
          why:
            "Newtons divided by square metres give pascals. The area is small, so the pressure will be large.",
        },
        {
          move: "P = 30,000 Pa.",
          why:
            "The same force over a larger area would give a smaller pressure. The pascal is the unit of pressure.",
        },
      ],
      answer: "The pressure is 30,000 Pa.",
    },
    {
      id: "w2",
      prompt:
        "Calculate the pressure due to water at a depth of 5 m. The density of water is 1,000 kg/m³ and g = 9.8 N/kg.",
      steps: [
        {
          move: "Use P = ρgh.",
          why:
            "The pressure comes from the weight of the water column above the point. Density, field strength and depth are the three factors.",
        },
        {
          move: "Substitute P = 1,000 kg/m³ × 9.8 N/kg × 5 m.",
          why:
            "The units combine to give newtons per square metre, which is pascals.",
        },
        {
          move: "P = 49,000 Pa.",
          why:
            "This is the gauge pressure due to the water. The total pressure would also include atmospheric pressure at the surface.",
        },
      ],
      answer: "The pressure due to the water is 49,000 Pa.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Pressure depends only on the force, so a larger force always means a larger pressure.",
      whyItFails:
        "Pressure is force divided by area. A large force spread over a very large area can produce a smaller pressure than a small force concentrated on a tiny area. The area is part of the definition.",
      correction:
        "Compare both force and area. Use P = F/A and check whether the area changed as well as the force.",
      contrast: {
        wrong: "The larger force always gives the larger pressure.",
        right: "Pressure depends on force per unit area; the area can reverse the comparison.",
      },
    },
    {
      id: "m2",
      belief: "The pressure at a depth depends on the total volume of water in the container.",
      whyItFails:
        "The pressure at a depth depends on the height of the fluid column above it, not on the total volume. A narrow tube and a wide tank filled to the same height have the same pressure at the bottom, because the weight per unit area is the same.",
      correction:
        "Use P = ρgh and identify the vertical depth. The shape and total volume do not enter the formula for a static fluid of uniform density.",
      contrast: {
        wrong: "A wider tank has more pressure at the same depth because it holds more water.",
        right: "The pressure at the same depth is the same; only the depth, density and g matter.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A force of 200 N acts on an area of 0.5 m². Calculate the pressure.",
      hint: "Divide the force in newtons by the area in square metres.",
      answer: "P = 200/0.5 = 400 Pa.",
      feedback: {
        correct: "You divided force by area and kept the pascal unit.",
        incorrect:
          "Pressure is 200/0.5 = 400 Pa. Multiplying would give a force times area, not a pressure.",
      },
    },
    {
      id: "p2",
      prompt:
        "Calculate the pressure due to water at a depth of 2 m. Use ρ = 1,000 kg/m³ and g = 9.8 N/kg.",
      hint: "Multiply density, gravitational field strength and depth.",
      answer: "P = 1,000 × 9.8 × 2 = 19,600 Pa.",
      feedback: {
        correct: "You applied P = ρgh with the depth in metres.",
        incorrect:
          "The pressure is 1,000 × 9.8 × 2 = 19,600 Pa. Using the volume instead of the depth would be wrong.",
      },
    },
    {
      id: "p3",
      prompt:
        "In a hydraulic system, a 30 N force acts on a 0.01 m² piston. What force acts on a 0.06 m² piston?",
      hint: "Find the pressure first, then multiply by the larger area.",
      answer: "P = 3,000 Pa, so F = 3,000 × 0.06 = 180 N.",
      feedback: {
        correct: "You used equal pressure and the larger area to multiply the force.",
        incorrect:
          "The pressure is 30/0.01 = 3,000 Pa. On 0.06 m², the force is 180 N, not 30 N.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "A force of 480 N acts on an area of 0.04 m². Calculate the pressure.",
      modelAnswer: "12,000 Pa",
      marking: [
        "Uses P = F/A with the perpendicular force and contact area.",
        "Divides 480 by 0.04 to get 12,000 Pa.",
      ],
      check: { accepted: ["12,000 Pa", "12000 Pa", "12 kPa", "12000"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Calculate the pressure due to water at 3.5 m depth. Use ρ = 1,000 kg/m³ and g = 9.8 N/kg.",
      modelAnswer: "34,300 Pa",
      marking: [
        "Uses P = ρgh with the vertical depth, not the volume.",
        "Multiplies 1,000, 9.8 and 3.5 to get 34,300 Pa.",
      ],
      check: { accepted: ["34,300 Pa", "34300 Pa", "34.3 kPa", "34300"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why a stiletto heel dents the floor. A flat shoe does not dent it. Explain why dam pressure depends on depth, not on total volume.",
      modelAnswer:
        "The heel and the flat shoe may exert the same force, but the heel has a much smaller contact area, so P = F/A is much larger. In a static fluid, the pressure at a depth comes from the weight of the column above that point; it depends on density, g and depth, not on the total volume or the shape of the container. A narrow tube and a wide tank at the same depth have the same pressure at the bottom.",
      marking: [
        "Uses P = F/A to compare the heel and the flat shoe.",
        "Explains that fluid pressure depends on the weight of the column above.",
        "States that depth, density and g determine the pressure, not total volume.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A hydraulic system has an input piston of area 0.005 m² and an output piston of area 0.15 m². A force of 60 N is applied to the input. Find the output force.",
      modelAnswer: "1,800 N",
      marking: [
        "Finds the transmitted pressure as 60/0.005 = 12,000 Pa.",
        "Multiplies by 0.15 m² to get 1,800 N, using equal pressure.",
      ],
      check: { accepted: ["1,800 N", "1800 N", "1.8 kN", "1800"] },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A hydraulic car lift has an input piston of area 0.002 m² and an output piston of area 0.08 m². A force of 150 N is applied to the input. Find the output force. Find the distance the output piston moves.\nThe input piston moves 0.4 m. State an assumption.",
      whyItTransfers:
        "The lesson applies equal pressure in a simple hydraulic system. The car lift adds a distance calculation, so the learner must connect force multiplication to the conservation of work and see that the larger force moves a shorter distance.",
      answer:
        "Input pressure = 150 N / 0.002 m² = 75,000 Pa. Output force = 75,000 × 0.08 = 6,000 N. The work input is 150 N × 0.4 m = 60 J, so in an ideal system the output distance is 60 J / 6,000 N = 0.01 m. The calculation assumes an incompressible fluid, a sealed system and no friction or energy losses.",
      marking: [
        "Finds the input pressure as 75,000 Pa.",
        "Multiplies by the output area to get 6,000 N.",
        "Uses work conservation to get 0.01 m and states an assumption.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What is pressure, and what is its unit?",
      answer:
        "Force per unit area, measured in pascals; one pascal is one newton per square metre.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "How does pressure in a fluid change with depth?",
      answer:
        "It increases with depth according to P = ρgh, because the weight of fluid above increases.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why can a hydraulic system multiply force?",
      answer:
        "Equal pressure acting on a larger area produces a larger force; the smaller piston moves farther to conserve work.",
      when: "month-later",
    },
  ],
  summary: [
    "Pressure is force per unit area, measured in pascals.",
    "The same force produces a larger pressure over a smaller contact area.",
    "In a static fluid, pressure increases with depth according to P = ρgh.",
    "Hydraulic systems transmit equal pressure and trade distance for force.",
  ],
});
