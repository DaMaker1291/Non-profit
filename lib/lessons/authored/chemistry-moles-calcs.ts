import type { AuthoredLesson } from "../../lesson-contract";

// THE MOLE IS A BRIDGE, NOT A FORMULA TO RECITE.
//
// The lesson starts with a measured mass and converts it, so the learner meets
// the mole as the thing that makes a weighable sample countable. It then adds
// solution concentration, the equation's mole ratio and the limiting reagent in
// the order a calculation actually needs them. Every worked example keeps the
// unit check visible, because most wrong answers here come from dividing by the
// wrong quantity or using cubic centimetres where cubic decimetres are needed.
export const CHEMISTRY_MOLES_CALCS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "moles-calcs",
  version: "1.0.0",
  subject: "chemistry",
  curriculum: {
    reference:
      "GCSE Chemistry, quantitative chemistry: the mole, relative formula mass, concentration, reacting masses and limiting reactants",
    level: "Key Stage 4 / GCSE",
    note:
      "Scope cited against published GCSE subject content for quantitative chemistry. Every explanation, example, practice item and assessment is original; no specification text, examination question or mark scheme is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Explain the mole as a fixed count of particles. Use relative formula mass to turn a mass into an amount in moles.",
      evidence:
        "The learner calculates the relative formula mass of NaOH as 40, converts 8.0 g to 0.20 mol, and reverses the calculation to recover 8.0 g from 0.20 mol.",
    },
    {
      statement:
        "Work out the amount of solute in a solution. Use its concentration and its volume. Change cubic centimetres to cubic decimetres first.",
      evidence:
        "The learner calculates that 25.0 cm³ of 0.100 mol/dm³ solution contains 0.00250 mol, and explains why using 25 instead of 0.0250 would be a factor-of-1000 error.",
    },
    {
      statement:
        "Use the coefficients of a balanced equation as a mole ratio. Work out the amount of product formed.",
      evidence:
        "For C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, the learner converts 4.4 g of propane to 0.10 mol, applies the 1:4 ratio to water, and obtains 0.40 mol or 7.2 g of water.",
    },
    {
      statement:
        "Find the limiting reactant. Divide each amount by its coefficient and compare. Use it to work out the most product.",
      evidence:
        "Given 4.0 mol H₂ and 1.0 mol O₂ for 2H₂ + O₂ → 2H₂O, the learner identifies oxygen as limiting and calculates 2.0 mol of water, leaving 2.0 mol of hydrogen in excess.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["atoms-elements", "compounds-mixtures", "proportion"],
    check: [
      {
        id: "d1",
        question:
          "What does the formula CO₂ tell you about the atoms in one molecule?",
        answer:
          "One CO₂ molecule has one carbon atom and two oxygen atoms. A subscript belongs to the symbol just before it. So the 2 doubles the oxygen only. It does not double the whole formula.",
        targets: ["atoms-elements"],
      },
      {
        id: "d2",
        question:
          "A compound has a fixed formula. A mixture can vary. Why does that matter when you count particles?",
        answer:
          "A compound's formula fixes the ratio of its atoms. One formula unit always holds the same number of each kind of atom. A mixture can hold different proportions of its parts. So one fixed particle formula cannot describe a mixture.",
        targets: ["compounds-mixtures"],
      },
      {
        id: "d3",
        question:
          "A recipe uses 2 eggs for every 200 g of flour. What does it mean to call the eggs the limiting ingredient?",
        answer:
          "The number of eggs sets how many full recipes you can make. The flour may be left over. More flour cannot make another recipe once the eggs run out. The limiting quantity is used up first, in the ratio the recipe needs.",
        targets: ["proportion"],
      },
    ],
  },

  introduction: {
    hook:
      "You cannot count 6.02 × 10²³ particles one at a time. You can weigh a sample. The mole joins those two actions. It is a fixed number of particles. The mass of one mole in grams equals the relative formula mass of the substance. That mass is the molar mass, in grams per mole. So a chemist can turn a reading on a balance into a count of particles. Then the count turns back into a mass of product.",
    why:
      "Every chemistry calculation makes the same move. Get the amount in moles first. Then use a ratio. A mass, a solution volume and a balanced equation cannot be compared as they are. The mole gives them one common unit. It also decides what a reaction can make. The reactant that runs out first caps the product. That is true however much of the other reactant you add.",
  },

  explanation: [
    {
      heading: "A mole is a count that can be weighed",
      paragraphs: [
        "A mole is an amount of substance. It holds 6.02 × 10²³ particles. That number is Avogadro's constant. A mole is not a mass or a volume. It is a count. The unit is large because atoms are very small.",
        "The number is chosen for a reason. The mass of one mole in grams equals the relative formula mass. One mole of carbon-12 is 12 g. One mole of water is about 18 g. One mole of sodium hydroxide is 40 g. Each sample holds the same number of formula units. The masses differ.",
        "The relative formula mass is written Mr. Add the relative atomic masses of every atom in the formula. For NaOH, Mr = 23 + 16 + 1 = 40. For CO₂, Mr = 12 + 2 × 16 = 44. A subscript belongs to the atom just before it. So the 2 in CO₂ doubles oxygen only.",
        "Mr is a ratio. It has no unit. The molar mass is the mass of one mole. Its unit is g/mol. Its number equals Mr. The link is n = m ÷ M. Here n is moles, m is mass in grams and M is molar mass. Check the unit: grams ÷ grams per mole leaves moles. Writing Mr with a unit mixes a ratio with a mass.",
      ],
    },
    {
      heading: "Work in moles, then convert back to the unit asked for",
      paragraphs: [
        "Most questions give one quantity and ask for another. Change the given quantity into moles first. Then use the chemical link. Then change the answer into the unit asked for. This order keeps the arithmetic and the ratio apart.",
        "Take 8.0 g of sodium hydroxide. Mr = 40, so M = 40 g/mol. Then n = 8.0 ÷ 40 = 0.20 mol. Go back the other way: m = 0.20 × 40 = 8.0 g. The reverse step is the check. It must return the mass in the question.",
        "A solution question gives concentration and volume instead of mass. Concentration is the amount of solute in one cubic decimetre of solution. Its unit is mol/dm³. One cubic decimetre is 1000 cm³. So divide a volume in cm³ by 1000 first. Then use n = c × V, with V in dm³.",
        "Take 25.0 cm³ of 0.100 mol/dm³ sodium hydroxide. V = 25.0 ÷ 1000 = 0.0250 dm³. Then n = 0.100 × 0.0250 = 0.00250 mol. Using 25 instead of 0.0250 gives 2.5 mol. That is a thousand times too large for such a small volume.",
        "The same links work backwards. To find a concentration, use c = n ÷ V. To find a volume, use V = n ÷ c. Write the unit at each substitution. A number that is fine in one unit can be absurd in another.",
      ],
    },
    {
      heading: "The balanced equation gives a mole ratio",
      paragraphs: [
        "The coefficients of a balanced equation give the ratio in which particles react. Take 2H₂ + O₂ → 2H₂O. Two hydrogen molecules meet one oxygen molecule. They make two water molecules. Scale up and the ratio is the same. Two moles of hydrogen react with one mole of oxygen. They make two moles of water.",
        "The coefficients are not masses. Two moles of H₂ has a mass of about 4 g. One mole of O₂ has a mass of about 32 g. A ratio of 4 to 32 is a mass ratio. It is not the reacting ratio. Change each mass to moles first.",
        "Burning propane is a full example. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. The ratio is 1 mol propane to 5 mol oxygen. It gives 3 mol carbon dioxide and 4 mol water. Take 4.4 g of propane. Its molar mass is 44 g/mol. So n = 4.4 ÷ 44 = 0.10 mol. The ratio then gives 0.40 mol of water. Its mass is 0.40 × 18 = 7.2 g.",
        "The ratio belongs to the balanced equation. It does not belong to the sample. A different mass of propane changes the moles that react. It does not change the 1:4 ratio. Balance the equation first. An unbalanced equation gives no reliable ratio.",
      ],
    },
    {
      heading: "The limiting reactant runs out first",
      paragraphs: [
        "Reactants are often not supplied in the exact ratio. One of them is used up first. That reactant is the limiting reactant. It caps the amount of product. The other reactant is in excess. Some of it is left over. The limiting reactant is not always the one with the smaller mass. It is not always the one with fewer moles.",
        "Divide each reactant's amount by its coefficient. The smallest quotient marks the limiting reactant. Take 2H₂ + O₂ → 2H₂O with 4.0 mol H₂ and 1.0 mol O₂. Hydrogen gives 4.0 ÷ 2 = 2.0. Oxygen gives 1.0 ÷ 1 = 1.0. Oxygen has the smaller quotient. So oxygen limits the reaction. The product is 2.0 mol of water. Then 2.0 mol of hydrogen is left.",
        "A quick check in words gives the same answer. Two moles of hydrogen need one mole of oxygen. Four moles of hydrogen would need two moles of oxygen. Only one is there. So oxygen runs out first. That check is easier to say. The divided-by-coefficient comparison still works in every case.",
        "Once you have the limiting reactant, use its amount with the ratio. Do not add the products from both reactants. Do not use the excess amount as if all of it reacted. The reactant that runs out fixes the most product.",
      ],
    },
    {
      heading: "Check the unit, the magnitude and the reverse calculation",
      paragraphs: [
        "Three checks catch most mole errors. First, the unit. Grams ÷ molar mass gives moles. Concentration × volume in dm³ gives moles. Moles × molar mass gives grams. Second, the size. A few grams of a compound is usually a fraction of a mole. Third, the reverse. Multiply your answer back and see if the starting value returns.",
        "Keep the volume conversion outside the ratio. Changing 25.0 cm³ to 0.0250 dm³ is a measurement step. Applying the coefficients is a chemical step. One unlabelled line hides which step went wrong.",
        "Round only at the end. Give the unit the question asks for. 0.0025 mol is clear. 0.0025 alone could be a mass, a volume or a count. A concentration answer needs mol/dm³. A mass answer needs grams. An amount answer needs moles.",
        "Last, ask if the answer makes chemical sense. A reaction cannot make more product than the limiting reactant allows. A solution cannot hold more solute than you put in. A mass cannot appear from nowhere. The numbers and the chemistry should agree.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.formula",
      body:
        "g is grams; M is molar mass in g/mol; Mᵣ is relative formula mass, no unit; m is mass in g; n is moles. The formulas give moles = grams ÷ molar mass and grams = moles × molar mass.",
      notation: "n = m ÷ M        m = n × M        M in g/mol        Mᵣ is dimensionless",
      caption:
        "For sodium hydroxide, Mᵣ = 23 + 16 + 1 = 40, so M = 40 g/mol. Then 8.0 g ÷ 40 g/mol = 0.20 mol, and 0.20 mol × 40 g/mol = 8.0 g.",
    },
    {
      id: "r2",
      kind: "chemistry.formula",
      body:
        "c is concentration in mol/dm³; n is moles; V is volume in dm³, where the 3 means cubed. The equations say concentration equals moles ÷ volume, and moles equal concentration × volume.",
      notation: "c = n ÷ V        n = c × V        V in dm³        cm³ ÷ 1000 = dm³",
      caption:
        "25.0 cm³ = 0.0250 dm³, so 0.100 mol/dm³ × 0.0250 dm³ = 0.00250 mol. Using 25 dm³ would be a thousand times too large.",
    },
    {
      id: "r3",
      kind: "chemistry.equation",
      body:
        "C, H and O are carbon, hydrogen and oxygen. The equation shows propane and oxygen forming carbon dioxide and water; the numbers 1 : 5 : 3 : 4 give the mole ratio.",
      notation:
        "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O       1 mol : 5 mol : 3 mol : 4 mol",
      caption:
        "4.4 g of propane is 0.10 mol, because its molar mass is 44 g/mol. The 1 : 4 mole ratio gives 0.40 mol of water, which has mass 7.2 g.",
    },
    {
      id: "r4",
      kind: "chemistry.particle-model",
      body:
        "C, H and O are carbon, hydrogen and oxygen. The diagram shows one mole of water and one mole of carbon dioxide each containing 6.02 × 10²³ particles; the 10²³ is a power of ten, and water has mass about 18 g while carbon dioxide has mass about 44 g.",
      notation:
        "1 mol H₂O = 6.02 × 10²³ formula units ≈ 18 g   ·   1 mol CO₂ = 6.02 × 10²³ formula units ≈ 44 g",
      caption:
        "The particle count is the same for both; the mass differs because water and carbon dioxide molecules have different masses. A mole links a particle count to a weighable mass.",
    },
    {
      id: "r5",
      kind: "chemistry.calculation",
      body:
        "H and O are hydrogen and oxygen. The calculation shows the moles of each reactant divided by its coefficient: 4.0 ÷ 2 = 2.0 and 1.0 ÷ 1 = 1.0, so oxygen is limiting and 2.0 mol of water forms.",
      notation:
        "2H₂ + O₂ → 2H₂O   ·   4.0 mol H₂ ÷ 2 = 2.0   ·   1.0 mol O₂ ÷ 1 = 1.0   ·   O₂ is limiting   ·   2.0 mol H₂O forms",
      caption:
        "Oxygen runs out first, so the product stops at 2.0 mol even though hydrogen remains. The 2.0 mol of hydrogen left over is the excess.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Find the number of moles in 8.0 g of sodium hydroxide, NaOH. Use Na = 23, O = 16 and H = 1. Then find the mass of 0.20 mol of NaOH.",
      steps: [
        {
          move:
            "Add every atom in the formula to get the relative formula mass.",
          why:
            "NaOH has one sodium, one oxygen and one hydrogen. So 23 + 16 + 1 = 40. The relative formula mass is 40, with no unit. The molar mass is 40 g/mol. That is the mass of one mole.",
        },
        {
          move:
            "Divide the mass by the molar mass. Here n = m ÷ M = 8.0 ÷ 40.",
          why:
            "Check the unit: grams ÷ grams per mole = moles. Dividing by the molar mass turns a mass into a count of particles. You can weigh that mass on a balance.",
        },
        {
          move:
            "You get n = 0.20 mol. Then reverse the step for the second part.",
          why:
            "0.20 × 40 = 8.0 g. Getting the starting mass back shows the division and the molar mass agree.",
        },
      ],
      answer:
        "Mr(NaOH) = 23 + 16 + 1 = 40. So M = 40 g/mol. 8.0 g ÷ 40 g/mol = 0.20 mol. The mass of 0.20 mol is 0.20 mol × 40 g/mol = 8.0 g.",
    },
    {
      id: "w2",
      prompt:
        "A solution has a concentration of 0.100 mol/dm³. Find the amount of solute in 25.0 cm³ of the solution.",
      steps: [
        {
          move:
            "Change the volume from cubic centimetres to cubic decimetres.",
          why:
            "Concentration is in mol/dm³. So the volume must be in dm³. One dm³ is 1000 cm³. So 25.0 cm³ = 0.0250 dm³.",
        },
        {
          move:
            "Multiply concentration by volume: n = c × V.",
          why:
            "0.100 mol/dm³ × 0.0250 dm³ gives 0.00250 mol. The dm³ units cancel. Moles are left.",
        },
        {
          move:
            "Check the size and the reverse calculation.",
          why:
            "A small volume of a weak solution should hold a small amount. Divide 0.00250 by 0.0250 to get 0.100 mol/dm³. That is the concentration you started with.",
        },
      ],
      answer:
        "25.0 cm³ = 0.0250 dm³. n = 0.100 × 0.0250 = 0.00250 mol.",
    },
    {
      id: "w3",
      prompt:
        "The equation is 2H₂ + O₂ → 2H₂O. You mix 4.0 mol of hydrogen with 1.0 mol of oxygen. Find the limiting reactant. Work out the most water formed. How much hydrogen is left?",
      steps: [
        {
          move:
            "Divide each reactant's amount by its coefficient.",
          why:
            "Hydrogen: 4.0 ÷ 2 = 2.0. Oxygen: 1.0 ÷ 1 = 1.0. The smallest quotient marks the reactant that runs out first. That is oxygen.",
        },
        {
          move:
            "Use the limiting amount with the product ratio.",
          why:
            "One mole of O₂ makes two moles of H₂O. So 1.0 mol of O₂ makes 2.0 mol of H₂O. Oxygen caps the product, not the larger amount of hydrogen.",
        },
        {
          move:
            "Subtract the hydrogen that reacted from the hydrogen supplied.",
          why:
            "Two moles of H₂ react with one mole of O₂. So 2.0 mol of H₂ is used. From 4.0 mol, that leaves 2.0 mol of hydrogen in excess.",
        },
      ],
      answer:
        "Oxygen is limiting, because 1.0 ÷ 1 is smaller than 4.0 ÷ 2. The reaction makes 2.0 mol of water. 2.0 mol of hydrogen is left unreacted.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "A mole is a mass, so one mole of every substance has the same mass.",
      whyItFails:
        "A mole is a count of 6.02 × 10²³ particles. It is not a fixed mass. One mole of carbon-12 is 12 g. One mole of water is about 18 g. Their particles have different masses. The count is the same. The mass of each particle is not.",
      correction:
        "Keep the count and the mass apart. One mole always holds Avogadro's number of particles. Its mass in grams equals the relative formula mass of that substance.",
      contrast: {
        wrong:
          "one mole of any substance weighs the same because a mole is a mass",
        right:
          "one mole contains the same number of particles, but its mass equals that substance's relative formula mass in grams",
      },
    },
    {
      id: "m2",
      belief:
        "The coefficients in a balanced equation can be used directly as a ratio of masses.",
      whyItFails:
        "The coefficients count particles, not grams. Two moles of hydrogen is about 4 g. One mole of oxygen is about 32 g. So the mass ratio is not 2 to 1. Using masses as coefficients gives the wrong product.",
      correction:
        "Change every mass to moles first. Apply the coefficient ratio to the amounts. Then change the product back to the unit asked for.",
      contrast: {
        wrong:
          "2H₂ + O₂ → 2H₂O means 2 g of hydrogen reacts with 1 g of oxygen",
        right:
          "the equation means 2 mol of hydrogen reacts with 1 mol of oxygen; convert grams to moles before using that ratio",
      },
    },
    {
      id: "m3",
      belief:
        "The limiting reactant is the one with the smaller mass. Or it is the one with fewer moles.",
      whyItFails:
        "The limiting reactant runs out first. It runs out in the ratio the equation needs. A reactant with a smaller amount can still be in excess. That happens when the equation needs much less of it. Comparing raw amounts can name the wrong reactant.",
      correction:
        "Divide each amount by its coefficient. Compare the quotients. The smallest quotient is the limiting reactant. Use its amount to work out the product.",
      contrast: {
        wrong:
          "oxygen is limiting because 1 mol is a smaller number than 4 mol of hydrogen",
        right:
          "oxygen is limiting because 1.0 ÷ 1 is smaller than 4.0 ÷ 2 when the coefficients are included",
      },
    },
    {
      id: "m4",
      belief:
        "A volume in cubic centimetres can be substituted directly into n = c × V.",
      whyItFails:
        "Concentration is amount per cubic decimetre. It is not per cubic centimetre. Putting 25.0 cm³ in as 25 dm³ makes the answer 1000 times too large. The arithmetic is only valid when the units match.",
      correction:
        "Change the volume to dm³ first. Divide the cubic centimetres by 1000. Then multiply by the concentration in mol/dm³. The volume unit cancels.",
      contrast: {
        wrong:
          "25.0 cm³ of 0.100 mol/dm³ contains 0.100 × 25 = 2.5 mol",
        right:
          "25.0 cm³ = 0.0250 dm³, so the amount is 0.100 × 0.0250 = 0.00250 mol",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Calculate the relative formula mass of calcium carbonate, CaCO₃. Use Ca = 40, C = 12 and O = 16. Then calculate the amount in moles in 10.0 g of CaCO₃.",
      hint:
        "Add one calcium, one carbon and three oxygens. Then divide the mass by the total.",
      answer:
        "Mᵣ(CaCO₃) = 40 + 12 + 3 × 16 = 100, so M = 100 g/mol. n = 10.0 ÷ 100 = 0.10 mol.",
      feedback: {
        correct:
          "Correct. The three oxygens contribute 48, so the molar mass is 100 g/mol and 10.0 g is 0.10 mol.",
        incorrect:
          "Check the subscript on oxygen: CaCO₃ has three oxygen atoms, contributing 3 × 16 = 48. The molar mass is 40 + 12 + 48 = 100 g/mol, so divide 10.0 by 100.",
      },
    },
    {
      id: "p2",
      prompt:
        "A solution contains 0.0500 mol of solute in 250 cm³ of solution. Calculate its concentration in mol/dm³.",
      hint:
        "Convert 250 cm³ to dm³ before dividing the amount by the volume.",
      answer:
        "250 cm³ = 0.250 dm³. c = n ÷ V = 0.0500 ÷ 0.250 = 0.200 mol/dm³.",
      feedback: {
        correct:
          "Correct. The volume is 0.250 dm³, and dividing 0.0500 mol by it gives 0.200 mol/dm³.",
        incorrect:
          "Do not divide by 250. Convert the volume first: 250 cm³ = 0.250 dm³, then divide 0.0500 by 0.250.",
      },
    },
    {
      id: "p3",
      prompt:
        "For C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, 0.10 mol of propane burns completely. Calculate the amount of carbon dioxide formed and its mass. Use M(CO₂) = 44 g/mol.",
      hint:
        "The coefficient of CO₂ is 3, while propane's coefficient is 1. Apply that ratio before converting to mass.",
      answer:
        "The ratio of propane to carbon dioxide is 1:3, so 0.10 mol of propane gives 0.30 mol of CO₂. Its mass is 0.30 mol × 44 g/mol = 13.2 g.",
      feedback: {
        correct:
          "Correct. Multiply by 3 for the mole ratio, then by 44 for the mass.",
        incorrect:
          "The equation produces three moles of CO₂ for every one mole of propane. Use 0.10 × 3 = 0.30 mol, then multiply by 44 g/mol.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Find the amount in moles in 5.0 g of calcium carbonate, CaCO₃. Use M = 100 g/mol.",
      modelAnswer: "0.050 mol",
      marking: [
        "Uses n = mass ÷ molar mass.",
        "Substitutes 5.0 g and 100 g/mol; the unit g/mol belongs to the molar mass M.",
        "Gives 0.050 mol with the unit.",
      ],
      check: {
        accepted: ["0.050 mol", "0.05 mol", "0.050", "0.05"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Find the amount of solute in 40.0 cm³ of 0.250 mol/dm³ solution. Give the answer in moles and show the volume change.",
      modelAnswer: "0.0100 mol",
      marking: [
        "Converts 40.0 cm³ to 0.0400 dm³ by dividing by 1,000.",
        "Uses n = c × V = 0.250 × 0.0400.",
        "Gives 0.0100 mol with the unit.",
      ],
      check: {
        accepted: ["0.0100 mol", "0.01 mol", "0.0100", "0.01"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "The equation is 2H₂ + O₂ → 2H₂O. You mix 4.0 mol of hydrogen with 1.0 mol of oxygen. Find the limiting reactant. Work out the most water formed. Say why the other reactant is in excess.",
      modelAnswer:
        "Divide each amount by its coefficient. Hydrogen gives 4.0 ÷ 2 = 2.0. Oxygen gives 1.0 ÷ 1 = 1.0. Oxygen has the smaller quotient. So oxygen is limiting. One mole of oxygen makes two moles of water. So 2.0 mol of water forms. Two moles of hydrogen react with that one mole of oxygen. That leaves 2.0 mol of the original 4.0 mol of hydrogen unused. The hydrogen is in excess. More of it was supplied than the oxygen can use.",
      marking: [
        "Divides each reactant amount by its coefficient.",
        "Identifies oxygen as the limiting reactant.",
        "Uses the 1:2 oxygen-to-water ratio to obtain 2.0 mol of water.",
        "Explains that 2.0 mol of hydrogen remains because only that amount reacted.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "12.0 g of magnesium reacts completely with excess hydrochloric acid: Mg + 2HCl → MgCl₂ + H₂. Find the mass of hydrogen formed. Use M(Mg) = 24 g/mol and M(H₂) = 2 g/mol.",
      modelAnswer:
        "The amount of magnesium is n = m ÷ M = 12.0 g ÷ 24 g/mol = 0.50 mol. The equation gives one mole of H₂ for every mole of Mg. So 0.50 mol of H₂ forms. Its mass is m = n × M = 0.50 mol × 2 g/mol = 1.0 g. The acid is in excess. So magnesium is the limiting reactant.",
      marking: [
        "Converts 12.0 g of Mg to 0.50 mol using its molar mass.",
        "Applies the 1:1 Mg-to-H₂ mole ratio to obtain 0.50 mol of H₂.",
        "Converts 0.50 mol of H₂ to 1.0 g using M(H₂) = 2 g/mol.",
        "Identifies magnesium as limiting because the acid is in excess.",
      ],
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt: "What is the mass of 0.25 mol of carbon dioxide, CO₂? Use M(CO₂) = 44 g/mol.",
      modelAnswer: "11 g",
      marking: [
        "Uses m = n × M.",
        "Substitutes 0.25 mol and 44 g/mol to get 11 g with the unit.",
      ],
      check: { accepted: ["11 g", "11g", "11", "eleven grams"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A student has 10.0 g of calcium carbonate, CaCO₃, and excess hydrochloric acid. The reaction is CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O. Calculate the mass of carbon dioxide that can be produced. Use M(CaCO₃) = 100 g/mol and M(CO₂) = 44 g/mol.",
      whyItTransfers:
        "The lesson used propane combustion to join mass, moles and a balanced-equation ratio. Here the learner must apply the same chain to a different reaction with a 1:1 gas ratio and an excess reactant, rather than repeating the propane numbers.",
      answer:
        "10.0 g of CaCO₃ is 10.0 ÷ 100 = 0.10 mol. The equation gives one mole of CO₂ for every mole of CaCO₃, so 0.10 mol of CO₂ forms. Its mass is 0.10 × 44 = 4.4 g. The acid is in excess, so it does not limit the product; the calcium carbonate is the limiting reactant.",
      marking: [
        "Calculates the amount of CaCO₃ as 0.10 mol.",
        "Applies the 1:1 mole ratio to obtain 0.10 mol of CO₂.",
        "Converts 0.10 mol of CO₂ to 4.4 g.",
        "Identifies CaCO₃ as limiting because the acid is in excess.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "State what a mole is and explain why one mole of water and one mole of carbon dioxide have different masses.",
      answer:
        "A mole is 6.02 × 10²³ particles. One mole of water has a mass of about 18 g and one mole of carbon dioxide has a mass of 44 g because their particles have different relative formula masses, even though the number of particles is the same.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Calculate the amount of solute in 50.0 cm³ of 0.200 mol/dm³ solution.",
      answer:
        "50.0 cm³ = 0.0500 dm³. n = c × V = 0.200 × 0.0500 = 0.0100 mol.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "For N₂ + 3H₂ → 2NH₃, 2.0 mol of nitrogen is mixed with 3.0 mol of hydrogen. Identify the limiting reactant and calculate the amount of ammonia formed.",
      answer:
        "Nitrogen: 2.0 ÷ 1 = 2.0. Hydrogen: 3.0 ÷ 3 = 1.0. Hydrogen is limiting. The equation gives two moles of ammonia for every three moles of hydrogen, so 3.0 mol of hydrogen produces 2.0 mol of ammonia.",
      when: "month-later",
    },
  ],

  summary: [
    "A mole is 6.02 × 10²³ particles. One mole has a mass in grams equal to the relative formula mass. That mass is the molar mass, in g/mol.",
    "Change mass to moles with n = m ÷ M. Change a volume to dm³ before you use n = c × V.",
    "The coefficients of a balanced equation give a mole ratio. They do not give a mass ratio. Change every mass to moles first.",
    "The limiting reactant has the smallest amount divided by its coefficient. It caps the product. The other reactant is in excess.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Each formula is read with its units, and every substitution is followed by its unit check in words: grams divided by grams per mole gives moles.",
    },
    {
      need: "colour-vision",
      alternative:
        "The limiting reactant is identified by the numerical quotient and the word limiting, not by colour. The excess reactant is labelled in text and its remaining amount is stated.",
    },
    {
      need: "dyslexia",
      alternative:
        "Calculations follow a fixed four-line layout: formula, substitution, arithmetic, answer with unit. The same layout is used in all worked examples and assessments.",
    },
    {
      need: "motor",
      alternative:
        "All answers are typed. No equation has to be dragged or balanced by moving tiles, and a mole answer can be entered with ordinary digits such as 0.0025.",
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
        "All explanations, calculations, practice items, assessments and the calcium carbonate transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against published GCSE chemistry subject content for quantitative chemistry and the mole.",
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
