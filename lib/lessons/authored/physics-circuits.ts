import type { AuthoredLesson } from "../../lesson-contract";

// One representative Physics lesson, authored to openmind.lesson/1.0.
//
// WHY THIS CONCEPT. Circuits is where a learner first has to hold a MODEL and a
// MEASUREMENT at the same time: charge is conserved, energy is transferred, and
// the two bookkeeping rules (same current in series, same voltage in parallel)
// are consequences rather than facts to memorise.
export const PHYSICS_CIRCUITS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "electricity-circuits",
  version: "1.0.0",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, electricity: current, potential difference and resistance",
    level: "Key Stage 3 to GCSE",
    note: "Scope cited from the published subject content; no specification text reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Use the link between potential difference, current and resistance. Find any one of the three when the other two are known.",
      evidence:
        "Given a twelve volt supply driving three amps, the learner rearranges to resistance equals voltage divided by current and answers four ohms, with the unit.",
    },
    {
      statement:
        "Predict what is shared in a series circuit and in a parallel circuit. Say whether it is the current or the potential difference. Justify the prediction from conservation.",
      evidence:
        "The learner says the current is the same at every point in a series loop because charge cannot pile up, and that the potential differences add because energy per coulomb is transferred in stages.",
    },
    {
      statement:
        "Explain why a second bulb in parallel stays as bright as before. Explain why a second bulb in series dims both bulbs.",
      evidence:
        "The learner attributes the parallel case to each branch having the full supply voltage, and the series case to the supply voltage being shared between two resistances.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["energy-conservation"],
    check: [
      {
        id: "d1",
        question: "What does a battery do to the charge that flows through it?",
        answer:
          "It gives energy to the charge. Each coulomb leaves with more energy than it arrived with. That energy per coulomb is the potential difference.",
        targets: ["energy-conservation"],
      },
      {
        id: "d2",
        question:
          "A torch uses twenty joules of energy in four seconds. What is its power, and what does the number mean?",
        answer:
          "Five watts. That means five joules of energy are transferred every second.",
        targets: ["energy-conservation"],
      },
    ],
  },

  introduction: {
    hook:
      "Two identical bulbs. One battery. Wire them one after the other. Both look dim. Now wire them side by side. Give each bulb its own path back to the battery. Both look as bright as one bulb alone.",
    why:
      "The bulbs did not change. The battery did not change. So the difference must be in what each bulb gets. A circuit is an energy story told in two currencies. Charge flows, and is never used up. Energy per charge is handed over, and is used up. Keep those two apart, and this topic is simple.",
  },

  explanation: [
    {
      heading: "Current is charge passing, not charge used up",
      paragraphs: [
        "A circuit is a closed path for charge. Current is the rate at which charge passes a point. We measure it in amperes. One ampere is one coulomb each second. A coulomb is a large amount of charge. Charge is never made and never lost. So in one loop, the same charge passes every point. The current is the same before the bulb as after it.",
        "A bulb does not use up current. It takes energy from the charge that passes through. That is why an ammeter reads the same anywhere in a series loop. An ammeter is the meter that measures current. The two readings either side of a component are not a before and an after. If current were used up, charge would pile up inside the bulb. Nothing in the physics allows that.",
      ],
    },
    {
      heading: "Potential difference is energy per charge, and it is what gets shared",
      paragraphs: [
        "The battery gives each coulomb a certain amount of energy. As charge passes through a component, some energy leaves as light and heat. The potential difference across that component counts the energy. It is the energy transferred for each coulomb that passes. Its unit is the volt. One volt is one joule per coulomb. So the number and its unit are both part of the answer.",
        "In a series loop, charge passes every component in turn. The energy per coulomb is handed out in stages. So the potential differences add to the supply voltage. In a parallel circuit, each branch sits straight across the supply. Every branch gets the whole energy per coulomb. So each branch has the full supply voltage. The current then splits, because the charge has more than one route. A voltmeter measures potential difference. It is connected across a component, not in line with it.",
      ],
    },
    {
      heading: "Resistance is the opposition that sets the current",
      paragraphs: [
        "Resistance measures how much a component opposes the current. Its unit is the ohm. For a component at a steady temperature, the current is proportional to the potential difference. Proportional means one doubles when the other doubles. The constant in that link is the resistance. So potential difference equals current times resistance. Rearranging is the everyday skill. Resistance is voltage divided by current. Current is voltage divided by resistance.",
        "That rule assumes the temperature stays the same. A filament bulb heats up as it glows. Its resistance rises as it gets hotter. So its graph of current against voltage curves. The line is not straight. Naming the assumption is part of using the equation honestly. Some components break the assumption on purpose. A thermistor changes resistance with temperature. A diode lets current pass one way only.",
      ],
    },
    {
      heading: "Series and parallel are consequences, not conventions",
      paragraphs: [
        "In series there is one path. The current has nowhere else to go. So it is the same all round the loop. The resistances add, because charge is pushed through each obstacle in turn. In parallel there are several paths. The current splits between them. The total resistance falls. A new path makes it easier for charge to flow. So a parallel circuit draws more current from the same supply.",
        "Both rules come from the same two facts. Charge is conserved at a junction. Energy per coulomb is conserved around a loop. A learner who can derive the rules can start a new question. That question may be one they have never seen. A learner who memorised 'series adds' has nothing to fall back on. A combination circuit needs both rules at once.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "V is potential difference (voltage) in volts; I is current in amperes; R is resistance in ohms. The equation V = I R says voltage equals current times resistance for a component at constant temperature.",
      notation: "V = I R",
      caption:
        "V is the potential difference in volts. I is the current in amperes. R is the resistance in ohms. The equation holds for a component at a constant temperature.",
    },
    {
      id: "r2",
      kind: "physics.units",
      body:
        "V is potential difference in volts (V); I is current in amperes (A); R is resistance in ohms (Ω); P is power in watts (W). The key shows the unit that each quantity is measured in.",
      notation: "V in volts (V) · I in amperes (A) · R in ohms (Ω) · P in watts (W)",
      caption:
        "An answer of four is not an answer. Four ohms is an answer. Four volts would be a different claim about the circuit.",
    },
    {
      id: "r3",
      kind: "physics.model",
      body:
        "The diagram shows series: one path, so the same current passes both bulbs and the supply voltage divides. In parallel each bulb has its own branch across the supply, so voltage is full and current divides.",
      notation: "series: one path · parallel: two branches across the same supply",
      caption:
        "The arrows matter. In series the current has one route. In parallel it splits at the junction and rejoins. The voltage label is written across each branch. It is not written across the whole circuit.",
    },
    {
      id: "r4",
      kind: "physics.graph",
      body:
        "The graph shows current against potential difference for a fixed resistor and a filament bulb. The resistor gives a straight line through the origin. The bulb curve rises as it heats, so its resistance rises with it.",
      notation: "resistor: straight through origin · bulb: curve steepening then flattening",
      caption:
        "The gradient of the straight line is one over the resistance. Gradient means steepness. The curve is not a mistake. The constant-temperature assumption has stopped holding.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "A twelve volt supply drives a current of three amps through a resistor. Find its resistance.",
      steps: [
        {
          move: "Write the equation. Rearrange it for the quantity asked for: R = V / I.",
          why:
            "The question gives V and I. It asks for R. So R must be alone before any numbers go in. Substituting first and rearranging later is where errors start.",
        },
        {
          move: "Substitute the values: R = 12 / 3.",
          why:
            "Twelve volts and three amps are already in the right units. So no conversion is needed. Writing the units beside the numbers shows what the division means.",
        },
        {
          move: "Calculate and state the unit: R = 4 Ω.",
          why:
            "Volts divided by amps gives ohms. A bare four does not say which unit it is. It could be four ohms, four volts or four amps.",
        },
      ],
      answer: "4 Ω",
    },
    {
      id: "w2",
      prompt:
        "Two six ohm resistors are connected in series across a twelve volt supply. Find the current through the circuit and the potential difference across each resistor.",
      steps: [
        {
          move: "Find the total resistance: R = 6 + 6 = 12 Ω.",
          why:
            "In series the charge passes through both resistors in turn. So the two obstacles add. The same current flows through each one.",
        },
        {
          move: "Rearrange V = I R to get current alone. Then I = V / R = 12 / 12.",
          why:
            "The supply voltage acts across the whole series combination. So the total resistance is the right divisor for the total current.",
        },
        {
          move: "Calculate: I = 1 A. Then find each potential difference: V = I R = 1 × 6.",
          why:
            "The current is the same through both resistors. So each takes one amp. Each potential difference is six volts. The two add to the twelve volt supply. That addition is the check on the energy bookkeeping.",
        },
      ],
      answer: "1 A, with 6 V across each resistor",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Current is used up as it goes round the circuit. So the bulb uses some of it.",
      whyItFails:
        "Charge is conserved. If a bulb used up current, charge would have to pile up inside it. Nothing in the physics allows that. What the bulb takes is energy, not charge. So the current after the bulb equals the current before it.",
      correction:
        "Keep the two currencies apart. Charge flows round the loop and is never used up. Energy per charge is handed over at each component. An ammeter reads the same value all round a series loop. The voltmeter reading is the one that changes.",
      contrast: {
        wrong: "the current after the bulb is smaller because the bulb used some up",
        right: "the current is the same; the bulb transferred energy from the charge passing through it",
      },
    },
    {
      id: "m2",
      belief: "The voltage is the same everywhere in a series circuit.",
      whyItFails:
        "Potential difference is energy transferred per coulomb. In a series loop each coulomb passes every component in turn. Suppose every component took the full supply voltage. Then the charge would gain energy it was never given. So the potential differences must add to the supply voltage.",
      correction:
        "In series the current is the same everywhere. The potential differences add. In parallel the potential difference is the same across every branch. The currents add. The two rules are mirror images of each other.",
      contrast: {
        wrong: "series: 12 V across each of two bulbs",
        right: "series: 6 V across each of two equal bulbs, adding to 12 V",
      },
    },
    {
      id: "m3",
      belief: "Adding a second bulb in parallel makes the circuit harder to push current through. So both bulbs dim.",
      whyItFails:
        "A parallel branch gives the charge another route. That makes it easier to flow, not harder. The total resistance falls, so the supply delivers more current. Each branch still sits straight across the supply. So each bulb keeps the full voltage and stays as bright as before.",
      correction:
        "In series the resistances add. Every component shares the voltage, so both dim. In parallel each branch sees the full supply voltage. Brightness is unchanged, and the battery supplies more total current.",
      contrast: {
        wrong: "parallel: two bulbs share 12 V, so each gets 6 V",
        right: "parallel: each branch gets 12 V and the currents add",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A resistor of resistance eight ohms carries a current of two amps. What is the potential difference across it?",
      hint: "You are asked for V, and the equation already has V alone on the left.",
      answer: "16 V",
      feedback: {
        correct:
          "You substituted into V = I R and kept the unit: two amps times eight ohms is sixteen volts.",
        incorrect:
          "Check which quantity you calculated. Dividing instead of multiplying would give a quarter, which is a resistance-like answer to a voltage question.",
      },
    },
    {
      id: "p2",
      prompt:
        "Three identical bulbs are connected in series to a twelve volt supply. What is the potential difference across each bulb, and what current flows if each has resistance four ohms?",
      hint:
        "The supply voltage is shared equally because the bulbs are identical. Find the total resistance first, then the current.",
      answer: "4 V across each bulb, and a current of 1 A",
      feedback: {
        correct:
          "Twelve volts shared between three identical bulbs is four volts each, and twelve volts across twelve ohms is one amp.",
        incorrect:
          "If you gave each bulb twelve volts, the potential differences would add to thirty-six volts from a twelve volt supply. In series the voltages share and the current is common.",
      },
    },
    {
      id: "p3",
      prompt:
        "Two bulbs are connected in parallel across a six volt supply. Each has resistance three ohms. Find the current in each branch. Then find the total current from the supply.",
      hint:
        "Each branch sits directly across the supply, so each branch has the full six volts. Work out one branch first.",
      answer: "2 A in each branch, so 4 A in total",
      feedback: {
        correct:
          "Each branch took the full six volts and drew two amps, and the currents add at the junction because charge is conserved.",
        incorrect:
          "If you halved the voltage between the branches, you treated a parallel circuit as though it were series. Each branch is connected straight across the supply.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explain why a second parallel bulb does not dim the first. Explain why a second series bulb does.",
      modelAnswer:
        "In parallel, each branch sits straight across the supply. So each bulb has the full supply potential difference. Each bulb transfers the same energy per coulomb as before. The supply delivers more total current because there are two routes. In series there is one route. The charge passes through both bulbs. The supply potential difference is shared between them. Each bulb transfers less energy per coulomb. So both are dimmer.",
      marking: [
        "States that each parallel branch has the full supply potential difference.",
        "States that in series the potential difference is shared between the components.",
        "Links the potential difference across a bulb to the energy transferred per coulomb, and therefore to brightness.",
        "Explains the change in total current in the parallel case as an additional route, not as a change to each branch.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A twelve volt supply is connected to a series combination of a four ohm resistor and an eight ohm resistor. Find the current and the potential difference across each resistor.",
      modelAnswer:
        "The total resistance is twelve ohms. So the current is one amp. The four ohm resistor takes four volts. The eight ohm resistor takes eight volts. Four and eight add to the twelve volt supply.",
      marking: [
        "Adds the resistances for a series combination.",
        "Uses I = V / R with the total resistance to find one amp.",
        "Uses V = I R on each resistor separately to get four volts and eight volts, and checks they add to the supply.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt:
        "A 12 V supply is connected across a 4 Ω resistor. Answer all three parts, showing the calculation for each. Write the unit with every final answer (for example, 3 A).",
      modelAnswer:
        "Part (a): I = V ÷ R = 12 ÷ 4 = 3 A. Part (b): V = I R = 0.50 × 4 = 2 V. Part (c): Q = I t = 3 × 20 = 60 C.",
      marking: [
        "Uses current = voltage ÷ resistance for part (a).",
        "Gives 3 A with the ampere unit for part (a).",
        "Uses voltage = current × resistance for part (b).",
        "Gives 2 V with the volt unit for part (b).",
        "Uses charge = current × time for part (c).",
        "Gives 60 C with the coulomb unit for part (c).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Calculate the current through the resistor. Give your answer in A, with the unit.",
            marks: 2,
            answer: 3,
            unit: "A",
            unitRequired: true,
            accepted: ["3 A", "3A", "3.0 A", "3.0A"],
            method: {
              id: "a:M1",
              marks: 1,
              prompt: "Show the calculation you used",
              accept: ["12 / 4", "12 ÷ 4", "12/4", "12 ÷ 4 = 3", "12 / 4 = 3", "12/4=3", "V / R = 12 / 4", "V/R=12/4"],
              label: "voltage ÷ resistance",
            },
            explanation:
              "Current is voltage divided by resistance. So 12 V ÷ 4 Ω = 3 A. The ampere unit belongs to the answer. Current is the quantity being calculated, not the voltage.",
          },
          {
            id: "b",
            prompt: "The current is changed to 0.50 A. Calculate the potential difference across the same resistor. Give your answer in V, with the unit.",
            marks: 2,
            answer: 2,
            unit: "V",
            unitRequired: true,
            accepted: ["2 V", "2V", "2.0 V", "2.0V", "2.00 V", "2.00V"],
            method: {
              id: "b:M1",
              marks: 1,
              prompt: "Show the calculation you used",
              accept: ["0.5 × 4", "0.50 × 4", "0.5*4", "0.50*4", "0.5 x 4", "0.50 x 4"],
              label: "current × resistance",
            },
            explanation:
              "Potential difference is current multiplied by resistance. So 0.50 A × 4 Ω = 2 V. A smaller current gives a smaller potential difference across the same resistor. That is the proportional link the equation describes.",
          },
          {
            id: "c",
            prompt: "The 3 A current flows for 20 s. Calculate the charge transferred. Give your answer in C, with the unit.",
            marks: 2,
            answer: 60,
            unit: "C",
            unitRequired: true,
            accepted: ["60 C", "60C", "60.0 C", "60.0C"],
            method: {
              id: "c:M1",
              marks: 1,
              prompt: "Show the calculation you used",
              accept: ["3 × 20", "3*20", "3 x 20", "3 × 20 = 60"],
              label: "current × time",
            },
            explanation:
              "Charge is current multiplied by time. So 3 A × 20 s = 60 C. Multiplying by time adds up the charge that passes each second. So the answer is a total charge, not a rate.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "diagram",
      prompt:
        "Match each circuit component to its position in the drawing.",
      modelAnswer:
        "The battery is the pair of parallel lines on the left. The resistor is the rectangle on the top wire. The ammeter is the circle marked A on the right. The connecting wire is the line that joins the components.",
      marking: [
        "Recognises the battery symbol.",
        "Recognises the resistor symbol.",
        "Recognises the ammeter symbol.",
        "Recognises a connecting wire.",
      ],
      diagram: {
        width: 380,
        height: 190,
        caption:
          "A rectangular circuit. The battery is on the left wire. The resistor is on the top wire. The ammeter, marked A, is on the right wire. Position 1 marks the battery on the left wire. Position 2 marks the resistor on the top wire. Position 3 marks the ammeter, marked A, on the right wire. Position 4 marks a connecting wire on the top wire.",
        shapes: [
          { kind: "line", x1: 40, y1: 40, x2: 340, y2: 40 },
          { kind: "line", x1: 340, y1: 40, x2: 340, y2: 140 },
          { kind: "line", x1: 340, y1: 140, x2: 40, y2: 140 },
          { kind: "line", x1: 40, y1: 140, x2: 40, y2: 40 },
          { kind: "line", x1: 28, y1: 78, x2: 52, y2: 78 },
          { kind: "line", x1: 32, y1: 92, x2: 48, y2: 92 },
          { kind: "rect", x: 160, y: 31, width: 60, height: 18 },
          { kind: "circle", cx: 340, cy: 90, r: 16 },
          { kind: "text", x: 335, y: 96, text: "A", size: 15 },
        ],
        targets: [
          { id: "battery", x: 16, y: 85 },
          { id: "resistor", x: 190, y: 22 },
          { id: "ammeter", x: 365, y: 120 },
          { id: "wire", x: 100, y: 40 },
        ],
        labels: [
          { id: "l1", text: "Battery: the component that provides the potential difference", targetId: "battery" },
          { id: "l2", text: "Resistor: the component that opposes the current", targetId: "resistor" },
          { id: "l3", text: "Ammeter: the meter that measures current", targetId: "ammeter" },
          { id: "l4", text: "Connecting wire: the path that carries charge around the circuit", targetId: "wire" },
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A car has two identical headlight bulbs. With both connected, the battery supplies more current than with one. A student says this proves the second bulb is using extra energy that the first no longer gets. Use the parallel rules to explain what happens. Explain why the first bulb is unaffected.",
      whyItTransfers:
        "The setting is a vehicle rather than a drawn circuit, and the wrong explanation is plausible because the total current really does rise. The learner has to separate the branch quantity from the supply quantity, which is the same reasoning in a context with no diagram.",
      answer:
        "The bulbs are in parallel, so each branch has the full battery voltage and draws the same current it did alone. The battery supplies more total current because there are two branches, not because the first bulb lost anything. Energy per coulomb across the first bulb is unchanged, so its brightness is unchanged.",
      marking: [
        "Identifies the parallel connection and states each branch has the full supply voltage.",
        "Distinguishes total current from branch current.",
        "Concludes that the first bulb's potential difference, and therefore its brightness, is unchanged.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "A two ohm and a six ohm resistor are in parallel across a twelve volt supply. What is the current in each branch?",
      answer: "Six amps in the two ohm branch and two amps in the six ohm branch.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Explain, in terms of energy per coulomb, what a voltmeter reading of six volts across a bulb means.",
      answer:
        "Six joules of energy are transferred from the charge to the bulb's surroundings, per coulomb of charge passing through it — as light and heat.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "A filament bulb's current-voltage graph curves upward. What does that tell you about its resistance as it heats, and which assumption in V = I R has stopped holding?",
      answer:
        "The resistance rises as the filament heats, so the graph is not a straight line. The assumption that temperature stays constant has stopped holding.",
      when: "month-later",
    },
  ],

  summary: [
    "Charge is conserved and flows. Energy per charge is transferred. Current and potential difference are those two ideas measured.",
    "In series the current is the same everywhere. The potential differences add. In parallel the potential difference is the same across each branch. The currents add.",
    "V = I R holds for a component at a constant temperature. The unit is part of the answer.",
    "Brightness follows the energy transferred per coulomb. That is the potential difference across the bulb.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Circuit diagrams are described as connected components in reading order, with each branch's voltage label announced before the components it belongs to.",
    },
    {
      need: "low-vision",
      alternative:
        "The circuit model can be viewed at large scale with high-contrast arrows, and every value is also printed as text beside the diagram.",
    },
    {
      need: "dyslexia",
      alternative:
        "The two circuit rules are given as a matched pair of short sentences, and the worked examples follow the same rearrange, substitute, unit sequence every time.",
    },
    {
      need: "motor",
      alternative:
        "No interaction is required: the parallel and series cases are shown side by side rather than built by the learner.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Written for OpenMind.",
      reproduction: "none",
      note: "All explanations, examples, practice and assessments in this lesson are original to OpenMind.",
    },
    {
      sourceId: "gcse-physics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Scope cited against the published GCSE physics subject content for electricity.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-04",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
