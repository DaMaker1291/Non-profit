import type { AuthoredLesson } from "../../lesson-contract";

// One representative Chemistry lesson, authored to openmind.lesson/1.0.
//
// WHY THIS CONCEPT. A balanced equation is the point where a learner stops
// describing a reaction and starts predicting it. The skill it replaces —
// "copy the formula and adjust the numbers until it looks balanced" — produces
// correct-looking equations about substances that do not exist.
export const CHEMISTRY_EQUATIONS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "equations-stoich",
  version: "1.0.0",
  subject: "chemistry",
  curriculum: {
    reference: "GCSE Chemistry, quantitative chemistry: chemical equations and the mole",
    level: "Key Stage 3 to GCSE",
    note: "Scope cited against the published subject content; no specification text reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Balance a symbol equation by changing only the numbers in front. Say why a small number inside a formula may never change.",
      evidence:
        "Given propane burning, the learner writes C₃H₈ + 5O₂ → 3CO₂ + 4H₂O and says that changing H₂O to H₂O₂ would have invented a different substance rather than balanced the same reaction.",
    },
    {
      statement:
        "Read a balanced equation as a ratio of amounts in moles. It is not a recipe in grams.",
      evidence:
        "The learner states that two moles of hydrogen produce two moles of water, and that the ratio is two to two regardless of how many grams are used.",
    },
    {
      statement:
        "Find the mass of a product from the mass of a reactant. Use relative formula mass and the ratio of amounts.",
      evidence:
        "From 4.4 g of propane the learner finds 0.1 mol, scales to 0.4 mol of water by the ratio, and answers 7.2 g rather than 4.4 g doubled.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["atoms-elements", "linear-equations"],
    check: [
      {
        id: "d1",
        question: "In a chemical reaction, what happens to the atoms?",
        answer:
          "They are rearranged into new groups. No atom is created. No atom is destroyed. So each element must match on both sides of an equation.",
        targets: ["atoms-elements"],
      },
      {
        id: "d2",
        question: "Solve 3x = 12 for x. Say what you did to both sides.",
        answer: "x = 4. Both sides were divided by three.",
        targets: ["linear-equations"],
      },
    ],
  },

  introduction: {
    hook:
      "A gas hob burns methane with a clean blue flame. A faulty boiler burns the same methane with a yellow flame. That flame makes a gas that can kill people in their sleep. The fuel is the same. The air supply is not. The amount of oxygen that reached the flame changed the product.",
    why:
      "Chemistry has one central claim about atoms. A reaction never creates them. It never destroys them. It only rearranges them. An equation has to record that. Once the record is right, the equation says more. It says how much of each substance is needed and made. A factory, a boiler and a lung all depend on that.",
  },

  explanation: [
    {
      heading: "An equation records conservation. It is not a description.",
      paragraphs: [
        "A balanced symbol equation shows the same atoms before the reaction and after it. The count does not change. Only the arrangement of the atoms changes. Methane burning is written CH₄ + 2O₂ → CO₂ + 2H₂O. Count the carbon: one atom on each side. Count the hydrogen: four atoms on each side. Count the oxygen: four atoms on each side. So the equation records a rule about matter. Matter is never created in a reaction. It is never destroyed either. So you can check an equation without knowing how the reaction happens. Count each element on both sides, one element at a time. If one count differs, the equation has invented or lost matter. No real reaction does that. This check is also how an examiner marks a balancing answer. Propane, C₃H₈, needs five O₂ to give three CO₂ and four H₂O. Carbon is three and three. Hydrogen is eight and eight. Oxygen is ten and ten.",
        "The numbers in an equation are also a plan for a real process. A gas hob burns methane in plenty of air and gives a blue flame. A faulty boiler burns the same methane in too little air. That yellow flame makes carbon monoxide, which can kill people in their sleep. The fuel did not change. The amount of oxygen that reached the flame changed. A balanced equation is the record. It tells you which product a given supply of air can make.",
      ],
    },
    {
      heading: "A number in front changes the amount. A number inside changes the substance.",
      paragraphs: [
        "The number in front of a formula is called a coefficient. It multiplies the whole species. Two O₂ means four oxygen atoms, not two. The small number inside a formula is a subscript. That number belongs to the substance itself. H₂O is water. H₂O₂ is hydrogen peroxide, which is a bleach. Both are real chemicals, so a subscript is never yours to change. Change H₂O into H₂O₂ and you have balanced a different reaction. The atom count matches and the chemistry is false. That leaves one allowed move, and only one. Put a coefficient in front of a whole formula, or change one. Keep going until every element matches on both sides. Think of it as algebra with atoms. You are looking for whole-number multipliers. The smallest set of whole numbers is the answer an examiner expects. A coefficient that refuses to stay whole usually means the equation needs doubling. Change O₂ to O₃ and you have ozone instead of oxygen. The count can match. The substances are wrong.",
      ],
    },
    {
      heading: "A balanced equation is a ratio of amounts",
      paragraphs: [
        "The coefficients give the ratio in which particles react. Two H₂ plus one O₂ gives two H₂O. Two molecules meet one molecule, and two molecules of water are made. Count in moles, and the ratio is identical. A mole is a fixed and very large number of particles. The ratio is a ratio of amounts. It is never a ratio of masses. One mole of oxygen molecules has a mass of 32 g. One mole of hydrogen molecules has a mass of 2 g. So the mole ratio and the mass ratio are different numbers entirely. Mixing them up is the commonest error in this topic.",
        "The ratio also assumes that both reactants are present in the right amounts. The reactant that runs out first is the limiting reactant. It decides how much product can form. The other reactant is in excess, and some of it is left over. Read a question for that phrase before you calculate. A question may give the amounts of two reactants. Work out the moles of each one. Then compare each with the ratio in the equation.",
      ],
    },
    {
      heading: "Mass and moles are joined by one division",
      paragraphs: [
        "A mole holds Avogadro's number of particles. That number is fixed and very large. The mass of one mole, in grams, is the relative formula mass. Water has a relative formula mass of 18. So one mole of water weighs 18 g. One division takes you from a mass to an amount. Moles equal mass divided by relative formula mass. The equation's ratio then takes you to the other substance. One multiplication takes you back to grams. Take 4.4 g of propane. Divide by 44 and you hold 0.1 mol. The equation gives four moles of water for each mole of propane. So you hold 0.4 mol of water. Multiply by 18 and the answer is 7.2 g. Doubling 4.4 g would be wrong, because the ratio counts particles. Write the three steps down before you substitute a number. Then the units stay honest. If you never divided, you still hold grams. The ratio needs moles."
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.equation",
      body:
        "C, H and O are carbon, hydrogen and oxygen. The equation shows methane burning in oxygen: one carbon, four hydrogen and four oxygen atoms sit on each side after rearrangement.",
      notation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
      caption:
        "The numbers in front are amounts: changing the 2 in front of O₂ unbalances oxygen. Changing the small 2 in H₂O gives hydrogen peroxide, not water.",
    },
    {
      id: "r2",
      kind: "chemistry.equation",
      body:
        "C, H and O are carbon, hydrogen and oxygen. The equation shows propane burning: 3CO₂ and 4H₂O balance 10 oxygen atoms, so 5O₂ are needed on the left.",
      notation: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
      caption:
        "Carbon forces three CO₂ and hydrogen forces four H₂O. That needs ten oxygen atoms on the right, which is five O₂ molecules on the left.",
    },
    {
      id: "r3",
      kind: "chemistry.particle-model",
      body:
        "C, H and O are carbon, hydrogen and oxygen. The diagram shows one methane molecule and two oxygen molecules becoming one carbon dioxide and two water molecules, with every atom conserved.",
      notation: "1 CH₄ + 2 O₂ → 1 CO₂ + 2 H₂O (particle counts)",
      caption:
        "No atom is created or lost; the atoms are only rearranged. The symbol equation compresses this particle picture into one line.",
    },
    {
      id: "r4",
      kind: "chemistry.calculation",
      body:
        "n is amount in moles; m is mass in grams; Mᵣ is relative formula mass, with no unit. The flow says divide mass by Mᵣ to get moles, use the balanced-equation ratio, then multiply by the other Mᵣ to get mass.",
      notation: "n = m / Mᵣ  →  ratio from the balanced equation  →  m = n × Mᵣ",
      caption:
        "Divide by relative formula mass to reach moles, apply the equation's mole ratio, then multiply by the other relative formula mass to return to grams. Skipping the first step is the common error.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Balance the equation for propane burning: C₃H₈ + O₂ → CO₂ + H₂O.",
      steps: [
        {
          move: "Balance carbon first. Three carbons on the left need three CO₂ on the right.",
          why:
            "Carbon appears in only one product. So its coefficient can be fixed at once. Starting with an element in several places makes every later step provisional.",
        },
        {
          move: "Balance hydrogen next. Eight hydrogens on the left need four H₂O.",
          why:
            "Each water molecule holds two hydrogen atoms. Four water molecules hold eight. Hydrogen also appears in one product only. So this coefficient is fixed too.",
        },
        {
          move: "Count oxygen last. Three CO₂ hold six atoms. Four H₂O hold four more. Ten are needed, so five O₂.",
          why:
            "Oxygen appears in both products. So it can be counted only after the others are set. Five O₂ supplies ten atoms. That matches the right-hand side.",
        },
      ],
      answer: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
    },
    {
      id: "w2",
      prompt:
        "What mass of water is produced when 4.4 g of propane burns completely? The relative formula mass of propane is 44 and of water is 18.",
      steps: [
        {
          move: "Change the mass of propane to moles. 4.4 divided by 44 is 0.1 mol.",
          why:
            "The ratio is a ratio of amounts, not of grams. So the first job is always to reach moles. Dividing by relative formula mass is the only route from grams.",
        },
        {
          move: "Use the ratio. One mole of propane gives four moles of water. So 0.1 mol gives 0.4 mol.",
          why:
            "Water's coefficient is four. Propane's is one. So every mole of propane makes four moles of water. The ratio does not depend on your starting amount.",
        },
        {
          move: "Go back to mass. 0.4 mol times 18 is 7.2 g.",
          why:
            "Moles times relative formula mass gives grams. Multiplying 4.4 g by four would be wrong. Four is a ratio of amounts. Water molecules are lighter than propane molecules.",
        },
      ],
      answer: "7.2 g of water",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "You balance an equation by changing the small numbers inside the formulas.",
      whyItFails:
        "A subscript is part of the substance's identity. H₂O turned into H₂O₂ balances the hydrogen. It also stops describing water. Hydrogen peroxide is a different compound with different properties. The equation would be balanced and false.",
      correction:
        "Balance with coefficients in front of whole formulas. The substance fixes its formula. You choose only how many of it you have.",
      contrast: {
        wrong: "CH₄ + O₂ → CO₂ + H₂O₂ (balanced by editing a subscript)",
        right: "CH₄ + 2O₂ → CO₂ + 2H₂O (balanced with coefficients)",
      },
    },
    {
      id: "m2",
      belief:
        "The equation balances if both sides have the same number of molecules.",
      whyItFails:
        "Counting molecules is not counting atoms. One propane and five oxygen molecules make eight product molecules. The atom counts still balance. The reverse error is just as easy. Equal molecule counts can hide unequal atom counts. Molecules differ in size.",
      correction:
        "Count each element separately on both sides. The check is per element, never per species.",
      contrast: {
        wrong: "one molecule each side, so it balances",
        right: "one carbon, four hydrogen and four oxygen on each side, so it balances",
      },
    },
    {
      id: "m3",
      belief: "The coefficients are masses. So 4.4 g of propane gives four times as much water.",
      whyItFails:
        "The coefficients count particles. Different particles have different masses. Four moles of water weigh seventy-two grams. One mole of propane weighs forty-four grams. So the mass ratio is not four to one. Treating a mole ratio as a mass ratio gives the wrong size and units.",
      correction:
        "Change to moles first. Apply the ratio. Then change back to mass. The three steps are not optional. Each one changes the currency you hold.",
      contrast: {
        wrong: "4.4 g × 4 = 17.6 g of water",
        right: "4.4 g → 0.1 mol → 0.4 mol → 7.2 g of water",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Balance: H₂ + O₂ → H₂O.",
      hint:
        "Count the oxygen atoms on the left first: there are two in one O₂ molecule, so the right-hand side needs to supply two as well.",
      answer: "2H₂ + O₂ → 2H₂O",
      feedback: {
        correct:
          "Two water molecules account for both oxygen atoms, and four hydrogen atoms on the right are matched by two H₂ on the left.",
        incorrect:
          "If you wrote H₂ + O₂ → H₂O, the oxygen count is two on the left and one on the right. Only coefficients may change.",
      },
    },
    {
      id: "p2",
      prompt: "How many moles of water are produced when 4 mol of hydrogen burns in excess oxygen?",
      hint: "Use the balanced equation 2H₂ + O₂ → 2H₂O and compare the coefficients of hydrogen and water.",
      answer: "4 mol of water",
      feedback: {
        correct:
          "The coefficients of hydrogen and water are both two, so the ratio is one to one and four moles give four moles.",
        incorrect:
          "If you answered eight, you multiplied by the coefficient instead of using the ratio. The coefficient tells you the proportion, not a multiplier to apply twice.",
      },
    },
    {
      id: "p3",
      prompt:
        "What mass of carbon dioxide is produced when 12 g of carbon burns completely? The relative formula mass of carbon dioxide is 44.",
      hint:
        "Carbon is 12 g per mole. Find the moles of carbon, then use C + O₂ → CO₂ for the ratio.",
      answer: "44 g of carbon dioxide",
      feedback: {
        correct:
          "Twelve grams of carbon is one mole, the ratio is one to one, and one mole of carbon dioxide has a mass of forty-four grams.",
        incorrect:
          "Check whether you added the mass of oxygen to the mass of carbon by accident and then also multiplied. The route is grams to moles, ratio, moles to grams.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "A learner balances methane burning as CH₄ + O₂ → CO₂ + H₂O₂. The atom counts match. Explain why the equation is still wrong.",
      modelAnswer:
        "The subscript change turns water into hydrogen peroxide. That is a different substance. Balancing must not change which chemicals are present. So the formula stays H₂O. The coefficient in front of it goes up to two instead. The corrected equation is CH₄ + 2O₂ → CO₂ + 2H₂O.",
      marking: [
        "States that a subscript is part of the substance's identity and H₂O₂ is a different compound.",
        "States that only coefficients may be changed when balancing.",
        "Gives the correct balanced equation with the coefficient two in front of H₂O and O₂.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "8.8 g of propane burns completely. What mass of carbon dioxide is produced? Propane's relative formula mass is 44. Carbon dioxide's is 44.",
      // This model answer must stay byte-identical: it is one of its own
      // accepted strings, and the marking engine checks the key against them.
      modelAnswer:
        "8.8 g of propane is 0.2 mol. The equation C₃H₈ + 5O₂ → 3CO₂ + 4H₂O gives three moles of carbon dioxide per mole of propane, so 0.6 mol of carbon dioxide is produced. At 44 g per mole that is 26.4 g.",
      marking: [
        "Converts the mass of propane to moles by dividing by 44.",
        "Uses the coefficient ratio of three to one from the balanced equation.",
        "Converts the moles of carbon dioxide back to a mass and states the unit.",
      ],
      check: {
        accepted: [
          "26.4 g", "26.4g", "26.40 g", "26.40g",
          "8.8 g of propane is 0.2 mol. The equation C₃H₈ + 5O₂ → 3CO₂ + 4H₂O gives three moles of carbon dioxide per mole of propane, so 0.6 mol of carbon dioxide is produced. At 44 g per mole that is 26.4 g.",
        ],
      },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "32 g of methane burns completely. What mass of carbon dioxide is produced? The relative formula mass of methane is 16 and of carbon dioxide is 44.",
      modelAnswer:
        "32 g of methane is 32 ÷ 16 = 2 mol. The equation CH₄ + 2O₂ → CO₂ + 2H₂O gives one mole of carbon dioxide for each mole of methane, so 2 mol of carbon dioxide is produced. At 44 g per mole that is 2 × 44 = 88 g.",
      marking: [
        "Divides the mass of methane by 16 to obtain 2 mol.",
        "Takes the 1 : 1 ratio between methane and carbon dioxide from the balanced equation.",
        "Converts moles to mass and states 88 g.",
      ],
      check: {
        accepted: [
          "88 g", "88g", "88.0 g", "88.0g", "88",
          "32 g of methane is 32 ÷ 16 = 2 mol. The equation CH₄ + 2O₂ → CO₂ + 2H₂O gives one mole of carbon dioxide for each mole of methane, so 2 mol of carbon dioxide is produced. At 44 g per mole that is 2 × 44 = 88 g.",
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "In a poorly ventilated room a heater burns methane with a limited supply of air, producing carbon monoxide and water rather than carbon dioxide and water. Write the balanced equation for methane burning to carbon monoxide. Explain why one fuel can give two products.",
      whyItTransfers:
        "The learner must construct an equation for a reaction not shown in the lesson, and explain a change of product in terms of a changed reactant amount. It is the same conservation reasoning applied to an unfamiliar case, which is exactly what combustion safety requires.",
      answer:
        "2CH₄ + 3O₂ → 2CO + 4H₂O. With less oxygen available, each carbon can only reach carbon monoxide rather than carbon dioxide, so the products differ while the atoms are still conserved.",
      marking: [
        "Gives a balanced equation with the same number of each element on both sides.",
        "States that the products depend on how much oxygen is available.",
        "Explains the difference in terms of the oxygen supply, not in terms of the fuel changing.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Balance: Fe + O₂ → Fe₂O₃.",
      answer: "4Fe + 3O₂ → 2Fe₂O₃",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Explain why the coefficients in a balanced equation cannot be used as a mass ratio.",
      answer:
        "They count particles or moles, and different particles have different masses, so the mass ratio differs from the mole ratio unless the substances happen to have equal relative formula mass.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "24 g of magnesium burns in oxygen. What mass of magnesium oxide forms? Magnesium is 24 and magnesium oxide is 40.",
      answer: "One mole of magnesium gives one mole of magnesium oxide, so 40 g.",
      when: "month-later",
    },
  ],

  summary: [
    "An equation balances atoms, because a reaction conserves them.",
    "A coefficient changes the amount. A subscript changes the substance.",
    "A balanced equation is a ratio of moles, not a ratio of masses.",
    "Quantitative work has three steps: mass to moles, ratio, moles to mass.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Formulas are announced element by element with their subscripts read as words — C H four — and coefficients are announced as 'two molecules of'.",
    },
    {
      need: "low-vision",
      alternative:
        "Equations render at large size with the coefficients and subscripts visually separated, so a coefficient is never mistaken for a subscript.",
    },
    {
      need: "dyslexia",
      alternative:
        "The balancing method is given as a fixed order — carbon, then hydrogen, then oxygen — repeated in every worked example.",
    },
    {
      need: "colour-vision",
      alternative:
        "The particle model labels each atom with its symbol rather than relying on colour coding.",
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
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Scope cited against the published GCSE chemistry subject content for quantitative chemistry.",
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
