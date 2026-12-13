import type { AuthoredLesson } from "../../lesson-contract";

// ENERGY CHANGES IS TWO ACCOUNTINGS THAT MUST AGREE.
//
// The first is the bond ledger: breaking bonds costs energy, making bonds pays
// it back, and the sign of ΔH says which side was larger. The second is the
// calorimeter: q = m c ΔT measures the heat the surroundings gained or lost,
// and dividing by the amount that reacted turns that heat into a molar change.
// The lesson keeps them separate before joining them, because the commonest
// error is not arithmetic — it is reporting q as though it were ΔH per mole, or
// saying that a reaction which feels hot must have released energy when its
// bonds broke.
//
// The reaction profile is the third representation: a barrier (activation
// energy) and a difference between levels (ΔH) are not the same height, and a
// catalyst changes only the first. A learner who can say which quantity the
// question is asking about can read the diagram instead of guessing from it.
export const CHEMISTRY_ENERGY_CHANGES: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "energy-changes",
  version: "1.1.0",
  subject: "chemistry",
  curriculum: {
    reference:
      "GCSE Chemistry, energy changes: exothermic and endothermic reactions, bond energies, reaction profiles and calorimetry",
    level: "Key Stage 3 to GCSE",
    note:
      "Scope cited against the published subject content for energy changes. All explanations, examples, practice items and assessments are original; no specification text, examination question or mark scheme is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Sort a reaction as exothermic or endothermic. Use the temperature change and the sign of ΔH. Say what the sign describes.",
      evidence:
        "For a hand warmer, a cold pack and the combustion of methane, the learner states whether the surroundings warm or cool, gives the sign of ΔH, and explains that the sign describes the system rather than the thermometer.",
    },
    {
      statement:
        "Work out ΔH from bond enthalpies. Say why the answer is only an estimate.",
      evidence:
        "For H₂ + Cl₂ → 2HCl, the learner adds the bonds broken (436 + 243 = 679), adds the bonds formed (2 × 432 = 864), reports ΔH = −185 kJ/mol and says that average bond enthalpies make the result approximate.",
    },
    {
      statement:
        "Use q = m c ΔT to find the heat exchanged. Divide it by the moles to get ΔH per mole.",
      evidence:
        "The learner calculates q for a stated mass and temperature rise, converts joules to kilojoules, divides by the amount that reacted, and assigns the sign from whether the water warmed or cooled.",
    },
    {
      statement:
        "Tell activation energy apart from ΔH on a reaction profile. Say what a catalyst changes.",
      evidence:
        "The learner marks Eₐ as the climb from reactants to the peak and ΔH as the difference between the reactant and product levels, then states that a catalyst lowers Eₐ without moving either level.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["rates-reaction", "energy-conservation"],
    check: [
      {
        id: "d1",
        question:
          "Hydrogen and oxygen do not react at room temperature. The reaction releases a lot of energy. Why does it not happen?",
        answer:
          "The molecules must collide first. A collision must carry enough energy to break the bonds. Then new bonds can form. At room temperature very few collisions have that energy. So the reaction is very slow. It still releases energy overall. It is just too slow to see.",
        targets: ["rates-reaction"],
      },
      {
        id: "d2",
        question:
          "A ball falls, hits the floor and stops. Was its energy destroyed? Say where it went.",
        answer:
          "No. The ball's kinetic store emptied. The energy moved to the thermal store of the ball, the floor and the air. Some of it became sound. The total energy of the wider system is the same.",
        targets: ["energy-conservation"],
      },
    ],
  },

  introduction: {
    hook:
      "Open a hand warmer and it gets hot. Crack a cold pack and it gets cold. Both are chemical reactions. Neither is plugged in. The difference is the direction of the energy. In the hand warmer, the products hold less enthalpy than the reactants. The spare energy leaves as heat. In the cold pack, the products hold more. That extra energy comes from your hand.",
    why:
      "Energy changes are how chemistry pays for itself. A fuel is useful because burning it releases energy. A cold pack is useful because dissolving a salt absorbs energy. The same accounting explains a reaction profile. It explains why the profile has a hill. It explains why a catalyst makes a reaction faster. It does not make the reaction release more energy. It also explains a calorimetry result. A temperature rise must be divided by the amount that reacted. One definition of exothermic cannot answer those questions.",
  },

  explanation: [
    {
      heading: "The sign of ΔH says which way the energy went",
      paragraphs: [
        "Enthalpy is the energy a system holds at constant pressure. A reaction can change that holding. The products may sit lower than the reactants. They may sit higher. ΔH is the difference. It is products minus reactants. When the products hold less, ΔH is negative. That reaction is exothermic. The energy that left the system warms the surroundings. When the products hold more, ΔH is positive. That reaction is endothermic. It takes energy from the surroundings, so they cool.",
        "The thermometer reads the surroundings, not the system. That is why the sign can feel backwards. An exothermic reaction has a negative ΔH. It still makes the solution warmer. An endothermic reaction has a positive ΔH. It makes the solution colder. A reaction that feels neither hot nor cold may still change energy. The change may be small. The reaction may also be slow. Heat then leaves as fast as it arrives.",
      ],
    },
    {
      heading: "Breaking bonds costs energy; making bonds pays it back",
      paragraphs: [
        "A covalent bond is a stable arrangement of shared electrons. Pulling the atoms apart takes energy. So every bond broken in the reactants is a cost. Forming a new bond releases energy. So every bond made in the products is a payment. A reaction is exothermic when the payments are bigger than the costs. Breaking a bond does not release energy. The overall ledger simply has more coming in than going out.",
        "Bond enthalpies are averages. Each one is measured for a bond in the gaseous state. So the total is an estimate, not an exact value. The same O–H bond has slightly different enthalpies in water and in an alcohol. The table gives an average across many compounds. The method predicts the sign well. It predicts the rough size well too. It cannot replace a calorimeter when an accurate value is needed. The calculation also assumes every listed bond breaks. That is true of the atoms. The mechanism may break different bonds.",
      ],
    },
    {
      heading: "Calorimetry measures the heat, then the mole divides it",
      paragraphs: [
        "The container that holds the water is called a calorimeter. A calorimetry experiment lets the reaction heat or cool a known mass of water. The energy exchanged is the water's mass, times its specific heat capacity. Multiply that by the temperature change. Specific heat capacity is the energy needed to raise one gram by one degree Celsius. For water it is about 4.18 joules per gram per degree. The result, q, is the heat for the amount that reacted in that experiment. It is not the heat for a whole mole.",
        "To report ΔH per mole, divide q by the number of moles that reacted. Convert joules to kilojoules before you report kilojoules per mole. Then choose the sign from the temperature change. If the water warmed, the reaction released heat. So ΔH is negative. The division is where many answers go wrong. q is a total energy. It has no per-mole meaning until it is divided by the amount.",
      ],
    },
    {
      heading: "A profile shows a barrier and a difference",
      paragraphs: [
        "A reaction profile plots energy against the progress of the reaction. The reactants sit at one level. The products sit at another. Between them is a peak. The climb from the reactants to the peak is the activation energy. That is the least energy colliding particles need to start the reaction. The difference between the two levels is ΔH. Those are two different heights. Confusing them is the error the diagram best exposes.",
        "A catalyst opens another route. It lowers the peak, so that more collisions have enough energy. The rate then rises. The catalyst does not move the reactant or product levels. So ΔH does not change. For an exothermic reaction the products sit below the reactants. For an endothermic reaction they sit above. The profile is a sketch. It shows the barrier and the difference. It does not show every step of a real mechanism.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.equation",
      body:
        "The balanced equation fixes how many bonds break and how many form. One hydrogen molecule and one chlorine molecule break three bonds in total. Two hydrogen chloride molecules then form two new bonds.",
      notation: "H₂ + Cl₂ → 2HCl",
      caption:
        "The equation is balanced. Each side has two hydrogen atoms and two chlorine atoms. Use H–H 436, Cl–Cl 243 and H–Cl 432 kJ/mol. Then ΔH = 679 − 864 = −185 kJ/mol.",
    },
    {
      id: "r2",
      kind: "chemistry.calculation",
      body:
        "The calorimetry equation counts the heat gained by the water. The mass must be in grams. The specific heat capacity must be in joules per gram per degree. The temperature change must be in degrees Celsius. The result is in joules.",
      notation: "q = m × c × ΔT",
      caption:
        "The water has a mass of 100 g and warms by 6.8 °C. Then q = 100 × 4.18 × 6.8 = 2842.4 J. That is the heat for the amount that reacted. It is not yet an enthalpy change per mole.",
    },
    {
      id: "r3",
      kind: "chemistry.particle-model",
      body:
        "At the peak, the colliding particles have enough energy to start breaking the old bonds. The peak is a transition state. It is not a stable product. Particles that do not reach it bounce apart unchanged. That is why a favourable reaction can still be slow.",
      notation: "reactants → transition state → products",
      caption:
        "The barrier is the activation energy. The difference between the reactant and product levels is ΔH. A catalyst lowers the barrier. It does not change the difference.",
    },
    {
      id: "r4",
      kind: "chemistry.formula",
      body:
        "The bond ledger is a subtraction, and the order matters. Add every bond broken in the reactants. Add every bond formed in the products. Then subtract the second total from the first. A negative result means the bonds formed released more than the bonds broken absorbed.",
      notation: "ΔH = Σ(bonds broken) − Σ(bonds formed)",
      caption:
        "For H₂ + Cl₂ → 2HCl: 679 − 864 = −185 kJ/mol. The answer is an estimate. Bond enthalpies are averages, not values for this one reaction.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Work out ΔH for H₂ + Cl₂ → 2HCl. Use H–H 436, Cl–Cl 243 and H–Cl 432 kJ/mol. Say whether the reaction is exothermic or endothermic.",
      steps: [
        {
          move: "List the bonds broken in the reactants: one H–H and one Cl–Cl.",
          why:
            "Bond breaking is the energy cost. Count every reactant bond that breaks before you look at any product bond.",
        },
        {
          move: "Add the bond enthalpies: 436 + 243 = 679 kJ/mol absorbed.",
          why:
            "These are averages for gaseous bonds. The total estimates the energy needed to separate the reactants into atoms.",
        },
        {
          move: "List and add the bonds formed: two H–Cl bonds. That is 2 × 432 = 864 kJ/mol released.",
          why:
            "Two H–Cl bonds form. The balanced equation makes two molecules of hydrogen chloride, not one.",
        },
        {
          move: "Subtract the energy released from the energy absorbed. ΔH = 679 − 864 = −185 kJ/mol.",
          why:
            "A negative result means forming bonds released more than breaking bonds absorbed. So the reaction is exothermic.",
        },
      ],
      answer: "ΔH = −185 kJ/mol, so the reaction is exothermic.",
    },
    {
      id: "w2",
      prompt:
        "A reaction raises the temperature of 100 g of water by 6.8 °C. The amount reacting is 0.0500 mol. Take c = 4.18 J/g °C. Work out ΔH per mole.",
      steps: [
        {
          move: "Work out the heat gained by the water: q = 100 × 4.18 × 6.8 = 2842.4 J.",
          why:
            "The water's mass, its specific heat capacity and its temperature rise are the inputs. Together they give the energy it absorbed. The unit is joules.",
        },
        {
          move: "Convert the heat to kilojoules: 2842.4 ÷ 1000 = 2.8424 kJ.",
          why:
            "ΔH per mole is usually reported in kilojoules per mole. So convert the joules first.",
        },
        {
          move: "Divide by the amount reacting: 2.8424 ÷ 0.0500 = 56.848 kJ/mol.",
          why:
            "The experiment measured the heat for 0.0500 mol. It did not measure a whole mole, so scale it to one.",
        },
        {
          move: "Choose the sign. The water warmed, so the reaction released heat. That gives ΔH = −56.8 kJ/mol.",
          why:
            "The thermometer measures the surroundings. A rise in temperature means the system lost enthalpy to them.",
        },
      ],
      answer: "ΔH = −56.8 kJ/mol, so the reaction is exothermic.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Breaking bonds releases energy, which is why a burning fuel gives out heat.",
      whyItFails:
        "Breaking any bond takes energy. A bond is a stable arrangement. Pulling it apart costs. A fuel burns exothermically for a different reason. The new bonds in carbon dioxide and water release more energy. The bonds broken in the fuel and oxygen absorbed less. The heat is the difference. It does not come from the breaking.",
      correction:
        "Write the ledger on two lines. Bonds broken are a cost. Bonds formed are a payment. The sign of ΔH is payments minus costs.",
      contrast: {
        wrong: "the bonds in the fuel break and release the heat",
        right:
          "breaking the fuel's bonds costs energy; forming carbon dioxide and water releases more, so the difference leaves as heat",
      },
    },
    {
      id: "m2",
      belief: "An exothermic reaction has a positive ΔH, because the temperature rises.",
      whyItFails:
        "ΔH describes the system. The temperature describes the surroundings. In an exothermic reaction the system loses enthalpy to the surroundings. So ΔH is negative, even though the thermometer rises. An endothermic reaction has a positive ΔH. It cools the surroundings.",
      correction:
        "Decide the sign from the direction of the energy transfer. Do not read it off the thermometer. Exothermic means energy leaves the system, so ΔH is negative.",
      contrast: {
        wrong: "the mixture got hotter, so ΔH must be positive",
        right:
          "the mixture got hotter because the system released enthalpy, so ΔH is negative",
      },
    },
    {
      id: "m3",
      belief: "The q from m c ΔT is already the enthalpy change per mole.",
      whyItFails:
        "q is the heat exchanged for the amount that reacted in that experiment. Its unit is joules. Enthalpy per mole needs q divided by the moles. Then convert to kilojoules per mole. Take the sign from the temperature change. Reporting q alone gives a total energy. That total depends on how much you happened to use.",
      correction:
        "Carry the units. q is in joules. n is in moles. q ÷ n is in joules per mole. Convert to kilojoules per mole only after the division.",
      contrast: {
        wrong: "q = 2842.4 J, so ΔH = 2842.4 kJ/mol",
        right:
          "q = 2842.4 J for 0.0500 mol, so ΔH = −2.8424 ÷ 0.0500 = −56.8 kJ/mol",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Use bond enthalpies to calculate ΔH for N₂ + 3H₂ → 2NH₃. N≡N 945, H–H 436 and N–H 391 kJ/mol.",
      hint:
        "Count three H–H bonds broken and six N–H bonds formed; the coefficients in the balanced equation decide both counts.",
      answer:
        "Bonds broken = 945 + 3 × 436 = 2253 kJ/mol. Bonds formed = 6 × 391 = 2346 kJ/mol. ΔH = 2253 − 2346 = −93 kJ/mol, so the reaction is exothermic.",
      feedback: {
        correct:
          "Correct. The six N–H bonds come from two NH₃ molecules, each with three N–H bonds; the negative sign means the bonds formed released more than the bonds broken absorbed.",
        incorrect:
          "Check the counts: three H–H bonds break, and two NH₃ molecules form six N–H bonds. Then subtract bonds formed from bonds broken.",
      },
    },
    {
      id: "p2",
      prompt:
        "25.0 cm³ of 1.00 mol/dm³ hydrochloric acid is neutralised by excess sodium hydroxide. The temperature rises by 6.5 °C. Calculate q, then ΔH per mole of water formed. Assume the solution has the density and specific heat capacity of water.",
      hint:
        "25.0 cm³ of solution is about 25.0 g. Convert the volume to dm³ before finding the moles: 25.0 cm³ = 0.0250 dm³.",
      answer:
        "q = 25.0 × 4.18 × 6.5 = 679.25 J = 0.679 kJ. Moles of acid = 1.00 × 0.0250 = 0.0250 mol, and each mole of acid forms one mole of water. ΔH = −0.679 ÷ 0.0250 = −27.2 kJ/mol.",
      feedback: {
        correct:
          "Correct. The sign is negative because the temperature rose, and the division by 0.0250 mol is what turns the measured heat into a molar enthalpy change.",
        incorrect:
          "Two checks: 25.0 cm³ is 0.0250 dm³, not 25 dm³; and q must be divided by the moles before it is called ΔH per mole.",
      },
    },
    {
      id: "p3",
      prompt:
        "An exothermic reaction has reactants at 120 kJ/mol and products at 50 kJ/mol. The peak of its profile is at 270 kJ/mol. State the activation energy and ΔH. Explain what a catalyst changes, and what it does not.",
      hint:
        "Eₐ is the climb from the reactants to the peak; ΔH is the products' level minus the reactants' level.",
      answer:
        "Eₐ = 270 − 120 = 150 kJ/mol. ΔH = 50 − 120 = −70 kJ/mol. A catalyst lowers the peak, so Eₐ falls, but it does not move the reactant or product levels, so ΔH stays at −70 kJ/mol.",
      feedback: {
        correct:
          "Correct. The barrier is measured from the reactants, while ΔH is measured between the two levels, which is why a catalyst can change one without changing the other.",
        incorrect:
          "Eₐ is the climb from the reactants to the peak (150 kJ/mol), not the peak's height above zero; ΔH is products minus reactants, so 50 − 120 = −70 kJ/mol.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Work out ΔH for H₂ + Br₂ → 2HBr. Use H–H 436, Br–Br 193 and H–Br 366 kJ/mol.",
      modelAnswer: "ΔH = −103 kJ/mol",
      marking: [
        "Adds the bonds broken: 436 + 193 = 629 kJ/mol.",
        "Adds the bonds formed: 2 × 366 = 732 kJ/mol, then reports 629 − 732 = −103 kJ/mol.",
      ],
      check: {
        accepted: [
          "−103 kJ/mol",
          "-103 kJ/mol",
          "ΔH = −103 kJ/mol",
          "ΔH = -103 kJ/mol",
          "−103",
          "-103",
        ],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A reaction raises the temperature of 50.0 g of water by 4.0 °C. Work out the heat gained by the water. Take c = 4.18 J/g °C.",
      modelAnswer: "836 J",
      marking: [
        "Uses q = m c ΔT with the mass in grams and the temperature change in degrees.",
        "Reports 50.0 × 4.18 × 4.0 = 836 J with the unit.",
      ],
      check: {
        accepted: ["836 J", "836", "0.836 kJ"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "A catalyst makes a reaction faster. The enthalpy change with and without the catalyst is the same. Explain why both statements are true.",
      modelAnswer:
        "A catalyst opens another route. That route has a lower activation energy. So more collisions have enough energy to react. The rate goes up. The catalyst does not change the energy of the reactants or the products. ΔH is the difference between those two levels. So ΔH does not change. The catalyst lowers the barrier between the levels. It does not move the levels. The catalyst is not used up either. So it can repeat the same route many times.",
      marking: [
        "Explains that a catalyst lowers the activation energy by providing an alternative route.",
        "Links the lower barrier to a larger fraction of successful collisions and therefore a faster rate.",
        "States that the reactant and product energy levels, and therefore ΔH, are unchanged.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "A learner plans a calorimetry experiment. Zinc reacts with copper(II) sulfate solution. Describe the measurements needed. Explain how to find the heat exchanged. Then explain how to find ΔH per mole. State one change that would reduce heat loss.",
      modelAnswer:
        "Measure a known volume of copper(II) sulfate solution. Assume its density is the density of water, so you get its mass. Record the starting temperature. Add a known excess of zinc. Stir. Record the highest temperature reached. Work out the heat gained by the solution with q = m c ΔT, using c = 4.18 J/g °C. Find the moles of copper(II) sulfate that reacted. Use its concentration and volume. Convert q to kilojoules. Divide by those moles. The reaction is exothermic, so the solution warms and ΔH is negative: ΔH = −q/n. Use an insulated cup or a lid. That cuts heat loss to the surroundings. Add the zinc quickly, so the highest temperature is not missed.",
      marking: [
        "Measures the solution volume or mass, the initial temperature and the maximum temperature after adding zinc.",
        "Uses q = m c ΔT with the solution's mass and temperature rise, and converts joules to kilojoules.",
        "Divides q by the moles of copper(II) sulfate that reacted and gives ΔH a negative sign because the solution warmed.",
        "Names a genuine improvement, such as an insulated vessel or lid, that reduces heat loss to the surroundings.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A cold pack contains solid ammonium nitrate separated from water by a seal. When the seal is broken, the salt dissolves and the pack becomes cold. Explain why the pack cools, using ΔH and the surroundings. Predict the sign of ΔH for the dissolving.",
      whyItTransfers:
        "The lesson used a reaction between two chemicals. Here the process is dissolving, and the learner must transfer the same system-versus-surroundings accounting to a physical change rather than a reaction, then choose the sign from the direction of the energy transfer.",
      answer:
        "Dissolving ammonium nitrate is endothermic: the process takes in more energy than it releases. The system (the salt and water) gains enthalpy, so ΔH is positive. That energy comes from the surroundings, including the water and the pack, so their thermal energy falls and the pack feels cold. Energy has not been destroyed; it has moved from the surroundings into the system. The pack is useful because the cold sensation lasts while the salt continues to dissolve.",
      marking: [
        "Identifies the process as endothermic and gives ΔH a positive sign.",
        "Explains that energy is taken from the surroundings, lowering their temperature.",
        "Uses conservation of energy rather than saying the cold is created or that energy disappears.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "State the relationship between bond breaking, bond making and the sign of ΔH.",
      answer:
        "Breaking bonds absorbs energy and making bonds releases it. ΔH is the energy absorbed minus the energy released; a negative ΔH means more was released than absorbed, so the reaction is exothermic.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "A reaction raises the temperature of 150 g of water by 10.0 °C. Taking c = 4.18 J/g °C, calculate the heat gained by the water.",
      answer: "q = 150 × 4.18 × 10.0 = 6270 J, or 6.27 kJ.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Explain why the activation energy on a reaction profile is not the same quantity as ΔH.",
      answer:
        "Activation energy is the height from the reactants to the peak, the barrier a collision must clear. ΔH is the difference between the reactant and product levels. A catalyst can lower the barrier without changing ΔH.",
      when: "month-later",
    },
  ],

  summary: [
    "ΔH is the products' enthalpy minus the reactants'. It is negative for exothermic and positive for endothermic.",
    "Breaking bonds costs energy. Making bonds releases it. So ΔH = bonds broken − bonds formed. Average bond enthalpies make that result an estimate.",
    "Calorimetry gives q = m c ΔT for the amount that reacted. Divide by the moles. Then convert to kilojoules per mole.",
    "On a profile, Eₐ is the climb from the reactants to the peak. ΔH is the difference between the two levels. A catalyst changes only the climb.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every equation and calculation is also stated in words, and the reaction profile is described as an ordered list of levels and heights rather than as a coloured curve.",
    },
    {
      need: "colour-vision",
      alternative:
        "Exothermic and endothermic are labelled with words and signs, not distinguished by colour alone; the profile's peak and levels carry text labels.",
    },
    {
      need: "dyslexia",
      alternative:
        "Each calculation follows the same four-line pattern: the relationship, the substitution with units, the result in kilojoules, and the sign with its reason.",
    },
    {
      need: "motor",
      alternative:
        "All answers are typed or selected; no diagram has to be dragged, drawn or resized to complete the lesson.",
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
        "All explanations, examples, practice items, assessments and the reaction-profile description are original to OpenMind.",
    },
    {
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE chemistry subject content for energy changes.",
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
