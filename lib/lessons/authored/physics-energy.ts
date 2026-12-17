import type { AuthoredLesson } from "../../lesson-contract";

// ENERGY IS THE ACCOUNTING RULE THE REST OF PHYSICS BORROWS.
//
// `electricity-circuits` already declares this concept as prior knowledge, but
// it had no authored lesson: a learner following that prerequisite was sent to
// a genome paragraph. The lesson therefore starts with the accounting idea —
// stores, transfers and a closed system — before either formula. The two
// formulas are introduced as ways of counting a store, not as definitions to
// memorise, because the common failure is not arithmetic: it is believing that
// energy disappears when something stops.
export const PHYSICS_ENERGY: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "energy-conservation",
  version: "1.0.0",
  subject: "physics",
  curriculum: {
    reference:
      "GCSE Physics, energy: energy stores and systems, conservation of energy, kinetic and gravitational potential energy",
    level: "Key Stage 3 to GCSE",
    note:
      "Scope cited against the published subject content. All explanations, examples and questions are original; no specification text or examination question is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Name the energy store that changes in a simple process and describe the transfer that fills or empties it.",
      evidence:
        "For a ball falling from a shelf, the learner names the gravitational potential store decreasing, the kinetic store increasing, and the heating of the air and ground as the transfer that eventually removes the energy from the ball's motion.",
    },
    {
      statement:
        "Calculate gravitational potential energy and kinetic energy, stating the unit of each answer.",
      evidence:
        "The learner calculates the gravitational potential energy of a 2 kg book lifted 1.5 m as 29.4 J, and the kinetic energy of a 0.20 kg ball moving at 5 m/s as 2.5 J, with the correct unit in both answers.",
    },
    {
      statement:
        "Use conservation of energy to explain why a moving object slows down without claiming that its energy has been destroyed.",
      evidence:
        "The learner explains that friction transfers energy from the kinetic store to the thermal store of the surroundings, so the total energy is unchanged even though the object's speed falls.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["multiplication", "indices-intro"],
    check: [
      {
        id: "d1",
        question: "Calculate 0.5 × 0.20 × 25, showing your working.",
        answer:
          "0.5 × 0.20 = 0.10, and 0.10 × 25 = 2.5. If decimal multiplication is difficult, practise multiplication before starting this lesson.",
        targets: ["multiplication"],
      },
      {
        id: "d2",
        question: "Calculate 5² and explain what the notation means.",
        answer:
          "5² means 5 × 5 = 25. The kinetic-energy formula squares the speed, so this operation is used in every KE calculation.",
        targets: ["indices-intro"],
      },
    ],
  },

  introduction: {
    hook:
      "A roller coaster climbs slowly, pauses at the top, then races down. It is barely moving at the top and fastest at the bottom. Nothing was added to the car on the way. The climb stored something, and the descent spent it.",
    why:
      "Energy is the number physicists use to keep that story honest. It is not a substance inside a moving object. It is a count of energy in different stores, followed through a transfer. The two formulas below are the common ways to count a store.",
  },

  explanation: [
    {
      heading: "Energy is stored, not used up",
      paragraphs: [
        "A system has energy when it can cause a change. A moving ball can dent a wall. A raised mass can spin a turbine as it falls. A stretched spring can launch a toy. Physicists call these possibilities stores. A moving object has energy in its kinetic store. A raised object has energy in its gravitational store. A stretched or squashed spring has energy in its elastic store. Fuel and food hold chemical energy. A hot object holds thermal energy. Each store is a way of counting.",
        "A transfer moves energy from one store to another. Lifting a box moves energy from your muscles to the box and the Earth. Dropping it reverses that transfer. The gravitational store empties as the kinetic store fills. When the box lands, the kinetic store empties and the thermal store fills. The energy has spread out, not vanished. Physicists call that spreading dissipation. Wasted energy is not destroyed. It is simply spread so thinly that we cannot use it again.",
      ],
    },
    {
      heading: "Gravitational potential energy depends on mass, height and gravity",
      paragraphs: [
        "Lifting an object works against its weight. Weight is mass times gravitational field strength. The energy transferred is weight times the height lifted. So the energy gained is mass times field strength times height. This equation assumes the field strength stays constant over the lift. Near the Earth's surface it is about 9.8 newtons per kilogram. The equation also assumes no energy goes into other stores. Over hundreds of kilometres the field weakens. There the simple formula stops being exact. A closed system then needs the full picture.",
        "The formula counts a change, not an absolute amount. We must choose a reference level and call it zero. A book resting on a table has zero gravitational energy in that choice. Lifting it one metre adds the same energy wherever the zero sits. The reference level cancels when the object comes back to its start. Choosing a different zero changes every number equally. It never changes an energy difference.",
      ],
    },
    {
      heading: "Kinetic energy depends on mass and the square of speed",
      paragraphs: [
        "Kinetic energy is the energy an object has because it is moving. Doubling the mass doubles the store. Doubling the speed multiplies it by four, because speed is squared. That is why braking distance grows so fast. At twice the speed the brakes must remove four times the energy. A car at 30 m/s moves twice as fast as at 15 m/s. Its kinetic energy is four times larger. The formula assumes the speed is much lower than the speed of light. For everyday vehicles that assumption is safe. It also assumes the mass stays the same.",
        "The square also means a light object can carry more energy than a heavy one. A 0.10 kg ball at 20 m/s has 20 J. A 2.0 kg ball at 2 m/s has 4 J. Mass matters, and speed matters more sharply. Comparing masses alone predicts the wrong object every time. The formula counts the motion of the whole object. The formula assumes the object is not spinning. A spinning ball has extra rotational kinetic energy.",
      ],
    },
    {
      heading: "Conservation lets you follow the whole transfer",
      paragraphs: [
        "In a closed system the total energy stays constant. Energy moves between stores, and it can leave the system as heat or sound. It is never created or destroyed. A falling ball is closed only with the Earth and the air included. With the ball alone, the missing energy sits outside the system. This rule turns a description into a calculation. With no friction, the gravitational loss equals the kinetic gain. The calculation assumes friction and air resistance are negligible. With heating, the same accounting works and the kinetic gain is smaller. The difference went to the thermal store of the surroundings. Nothing was lost.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "GPE is gravitational potential energy in joules; m is mass in kilograms; g is gravitational field strength in newtons per kilogram; h is height in metres. The formula says GPE equals mass times g times height.",
      notation: "GPE = m × g × h",
      caption:
        "GPE is in joules. Mass is in kilograms and height in metres. Field strength is in newtons per kilogram. A 2 kg book lifted 1.5 m gains 29.4 J. The unit comes out as joules.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "KE is kinetic energy in joules; m is mass in kilograms; v is speed in metres per second. The formula says KE equals ½ times m times v squared, where squared means v times itself.",
      notation: "KE = ½ × m × v²",
      caption:
        "KE is in joules. Mass is in kilograms and speed is in metres per second. A 0.20 kg ball at 5 m/s has 2.5 J. The square of the speed is why this number grows so fast.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "g is gravitational field strength in newtons per kilogram (N/kg); the key lists the unit for each energy quantity. The units show that mass times g times height gives joules.",
      notation: "energy: J · mass: kg · height: m · speed: m/s · g: N/kg",
      caption:
        "Kilograms times newtons per kilogram gives newtons. Newtons times metres gives joules. If the unit is not joules, the substitution or the rearrangement is wrong.",
    },
    {
      id: "r4",
      kind: "physics.model",
      body:
        "GPE is gravitational potential energy in joules (energy stored by height); KE is kinetic energy in joules (energy stored by motion). The diagram shows that as the coaster descends, GPE falls and KE rises, while friction and air add thermal and sound energy.",
      notation: "top: GPE large, KE small → bottom: GPE small, KE large + thermal + sound",
      caption:
        "The car does not create energy as it speeds up. It converts stored gravitational energy into kinetic energy. Some is dissipated to the track and the air.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "A 0.50 kg ball is released from rest and falls 1.8 m. Take g = 9.8 N/kg and ignore air resistance. Calculate the gravitational potential energy lost and the speed of the ball just before it lands.",
      steps: [
        {
          move: "Use GPE = m × g × h, then substitute: 0.50 × 9.8 × 1.8 = 8.82 J.",
          why:
            "The ball falls 1.8 m, so its gravitational store loses this much. Mass times field strength times height counts that loss in joules.",
        },
        {
          move:
            "Ignore air resistance, so the kinetic gain equals the gravitational loss: KE = 8.82 J.",
          why:
            "The ball and the Earth form a closed system here. The only transfer is from the gravitational store to the kinetic store.",
        },
        {
          move:
            "Rearrange KE = ½ × m × v²: v = √(2 × 8.82 ÷ 0.50) = 5.94 m/s.",
          why:
            "Dividing the energy by half the mass gives the square of the speed. The square root returns the speed in metres per second.",
        },
      ],
      answer:
        "The ball loses 8.82 J of gravitational potential energy and reaches about 5.9 m/s just before landing.",
    },
    {
      id: "w2",
      prompt:
        "A 60 kg cyclist freewheels from rest down a 12 m hill. Take g = 9.8 N/kg and ignore friction and air resistance. Calculate the gravitational potential energy lost and the speed at the bottom.",
      steps: [
        {
          move: "Name the equation, then substitute: 60 × 9.8 × 12 = 7056 J.",
          why:
            "The cyclist falls 12 m, so the store empties by mass times field strength times height. That is about 7.1 kilojoules.",
        },
        {
          move:
            "Use conservation: the kinetic energy at the bottom is also 7056 J.",
          why:
            "Ignoring friction and air leaves one transfer, from the gravitational store to the kinetic store.",
        },
        {
          move:
            "Rearrange to v = √(2 × 7056 ÷ 60) = √235.2 = 15.3 m/s.",
          why:
            "The speed comes from the energy and the mass, not from the height. The square root is needed because the speed is squared.",
        },
      ],
      answer:
        "The cyclist loses about 7060 J of gravitational potential energy and reaches about 15.3 m/s at the bottom, if friction and air resistance are ignored.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "When a moving object stops, its energy has been used up.",
      whyItFails:
        "The object's kinetic store empties. The energy moves to the thermal store of the object and the surroundings. Friction, air or an impact does the transfer. The total energy of the wider system is unchanged. Only its usefulness for moving the object has gone.",
      correction:
        "Follow the energy into the surroundings. Say the kinetic store empties and the thermal store fills. Do not say the energy disappeared.",
      contrast: {
        wrong: "the ball stopped, so its energy was used up",
        right:
          "the ball's kinetic store emptied into the thermal store of the floor and air. The total energy stayed the same",
      },
    },
    {
      id: "m2",
      belief: "A heavier object always has more kinetic energy.",
      whyItFails:
        "Kinetic energy depends on the square of speed as well. A 0.10 kg ball at 20 m/s has 20 J. A 2.0 kg ball at 2 m/s has 4 J. The lighter ball carries five times as much energy.",
      correction:
        "Compare mass and speed together. Calculate one half times mass times speed squared. Or compare mass times speed squared, since the half is common to both.",
      contrast: {
        wrong: "the 2 kg ball must have more kinetic energy because it is heavier",
        right:
          "the 0.10 kg ball at 20 m/s has 20 J. The 2.0 kg ball at 2 m/s has 4 J",
      },
    },
    {
      id: "m3",
      belief: "An object at the top of a hill has no energy until it moves.",
      whyItFails:
        "Gravitational potential energy comes from position in the field, not from motion. The raised object can do work if it is released. That is exactly what having a store of energy means.",
      correction:
        "Treat height above a chosen level as a store. The object at rest at the top has gravitational potential energy. Its kinetic energy is zero.",
      contrast: {
        wrong: "the car is stationary at the top, so it has no energy",
        right:
          "the car has gravitational potential energy because of its height. That store can be transferred to kinetic energy as it descends",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A 2.0 kg book is lifted from a table to a shelf 1.5 m above it. Take g = 9.8 N/kg. Calculate the gravitational potential energy gained.",
      hint:
        "Use mass times field strength times the height change. The table is the reference level, so the change is 1.5 m.",
      answer: "GPE = 2.0 kg × 9.8 N/kg × 1.5 m = 29.4 J.",
      feedback: {
        correct:
          "You used the change in height, not an absolute height. The unit is joules because the calculation counts energy.",
        incorrect:
          "Check that you multiplied the mass and the height change. Using only one of them cannot give an energy in joules.",
      },
    },
    {
      id: "p2",
      prompt:
        "A 0.20 kg ball is moving at 5.0 m/s. Calculate its kinetic energy and state the unit.",
      hint:
        "Kinetic energy is one half times mass times speed squared. Square the speed before multiplying by the mass.",
      answer: "KE = ½ × 0.20 kg × (5.0 m/s)² = 2.5 J.",
      feedback: {
        correct:
          "You squared the speed first, then multiplied by the mass and one half. The answer is in joules.",
        incorrect:
          "If you multiplied by 5 instead of 25, you used the speed, not its square. Kinetic energy uses the square of the speed.",
      },
    },
    {
      id: "p3",
      prompt:
        "A roller coaster car has 20,000 J of gravitational potential energy at the top of a hill. At the bottom it has 15,000 J of kinetic energy. Explain what happened to the other 5,000 J.",
      hint:
        "The car is not a closed system on its own. Look for a transfer to the track and the air.",
      answer:
        "The missing 5,000 J was transferred by friction and air resistance to the thermal store of the track, the car and the surrounding air, and some became sound. The total energy is still 20,000 J.",
      feedback: {
        correct:
          "You accounted for the difference as a transfer. The energy went to the surroundings and did not vanish.",
        incorrect:
          "Energy is conserved. The 5,000 J moved to the thermal store of the surroundings and to sound. It did not disappear.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "A ball is thrown upwards and then falls back to the thrower's hand. Describe the energy transfers during the whole motion.\nSay what changes when air resistance is not ignored. Explain why the ball returns slower than it was thrown.",
      modelAnswer:
        "As the ball rises, its kinetic store empties and its gravitational potential store fills; at the highest point the kinetic energy is zero and the gravitational potential energy is greatest. As it falls, the transfer reverses. Air resistance transfers energy from the kinetic store to the thermal store of the air and ball throughout the motion, so the total mechanical energy decreases. The ball returns with less kinetic energy, and therefore less speed, than it had when thrown; the missing mechanical energy is in the thermal store of the surroundings, not destroyed.",
      marking: [
        "Describes kinetic to gravitational potential transfer on the way up and the reverse on the way down.",
        "Identifies the highest point as zero kinetic energy and maximum gravitational potential energy.",
        "Explains that air resistance transfers energy to the thermal store of the surroundings.",
        "Concludes that the return speed is lower because mechanical energy has been dissipated, not destroyed.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A 0.25 kg ball moves at 8.0 m/s. Calculate its kinetic energy, showing the equation and the unit.",
      modelAnswer: "8 J",
      marking: [
        "Uses KE = ½ × m × v² rather than m × v.",
        "Substitutes 0.25 kg and 8.0 m/s and gives 8 J with the unit.",
      ],
      check: {
        accepted: ["8 J", "8.0 J", "8J", "8.0J"],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A 4.0 kg box is lifted by 3.0 m. Taking g = 9.8 N/kg, calculate the gravitational potential energy gained, stating the unit.",
      modelAnswer: "117.6 J",
      marking: [
        "Uses GPE = m × g × h.",
        "Substitutes 4.0, 9.8 and 3.0 and gives 117.6 J with the unit.",
      ],
      check: { accepted: ["117.6 J", "117.6J", "118 J", "117.6", "118", "118.0", "118.0 J"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "A book is lifted onto a shelf and then left there. Explain whether it has energy while stationary.\nName the store.",
      modelAnswer:
        "Yes. It has gravitational potential energy because of its height above the reference level, even though its kinetic energy is zero.",
      marking: [
        "States that the stationary book still has energy.",
        "Names the gravitational potential store and links it to height.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A hydroelectric reservoir stores water behind a dam. Water flows down through a turbine and then out into a river. Trace the energy from the reservoir water to the electrical output.\nExplain why the reservoir height and the water mass matter.",
      whyItTransfers:
        "The lesson used a falling ball and a cyclist on a hill. Here the same gravitational store is connected to a turbine and a generator, so the learner must follow a longer chain of transfers and distinguish the energy that becomes electrical from the energy dissipated to the surroundings.",
      answer:
        "Water at the top of the reservoir has gravitational potential energy. As it flows down, that store empties and the water's kinetic store fills. The moving water turns the turbine, transferring energy mechanically to the turbine and generator, which transfer it electrically to the grid. Friction in the pipes and turbulence in the water transfer some energy to the thermal store of the water and surroundings, and sound is produced. A greater height gives each kilogram of water more gravitational potential energy, and a greater mass of water gives more energy in total, so both increase the electrical output for the same flow conditions.",
      marking: [
        "Names gravitational potential energy in the reservoir and kinetic energy in the moving water.",
        "Follows the transfer through the turbine and generator to electrical energy.",
        "Accounts for thermal and sound transfers rather than claiming all the stored energy becomes electrical.",
        "Explains that height affects energy per kilogram and mass affects the total energy.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "State the law of conservation of energy in one sentence.",
      answer:
        "In a closed system, energy cannot be created or destroyed; it can only be transferred between stores.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "A 3.0 kg box is lifted 2.0 m. Taking g = 9.8 N/kg, calculate the gravitational potential energy gained.",
      answer: "GPE = 3.0 kg × 9.8 N/kg × 2.0 m = 58.8 J.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "A ball bounces back to a lower height than it was dropped from. Does this violate conservation of energy? Explain.",
      answer:
        "No. Some of the ball's mechanical energy is transferred to the thermal store of the ball, floor and air, and to sound, so the total energy is unchanged even though the ball reaches a lower height.",
      when: "month-later",
    },
  ],

  summary: [
    "Energy is counted in stores, including kinetic, gravitational potential, elastic potential, thermal, chemical and nuclear stores.",
    "Gravitational potential energy is mass times gravitational field strength times the change in height, measured in joules.",
    "Kinetic energy is one half times mass times the square of speed, so doubling the speed multiplies the kinetic energy by four.",
    "In a closed system the total energy is constant; friction and air resistance transfer energy to the thermal store of the surroundings rather than destroying it.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every equation is also stated in words, and the roller coaster model is described as an ordered list of stores and transfers rather than as a colour-coded picture.",
    },
    {
      need: "colour-vision",
      alternative:
        "Energy stores are labelled with names and arrows, and no meaning depends on telling two colours apart.",
    },
    {
      need: "dyslexia",
      alternative:
        "Each calculation follows the same three-line pattern: the equation, the substitution with units, and the answer with its unit, so the structure is predictable across examples.",
    },
    {
      need: "motor",
      alternative:
        "All answers are typed or selected; no diagram has to be dragged or resized to complete the lesson.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Written for OpenMind.",
      reproduction: "none",
      note:
        "All explanations, examples, practice items and assessments in this lesson are original to OpenMind.",
    },
    {
      sourceId: "gcse-physics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE physics subject content for energy.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-10",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
