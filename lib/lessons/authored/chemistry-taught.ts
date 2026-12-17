import type { TaughtChoice, TaughtQuickGo } from "../../lesson-contract";
import type { TaughtLesson } from "./physics-taught";

const c = (text: string, correct: boolean, why: string): TaughtChoice => ({ text, correct, why });
const q = (prompt: string, choices: readonly TaughtChoice[], why = ""): TaughtQuickGo => ({ prompt, choices, why });

export const CHEMISTRY_TAUGHT: Record<string, TaughtLesson> = {
  "equations-stoich": {
    hook:
      "A gas hob burns methane with a clean blue flame. A faulty boiler burns the same methane with a yellow flame. That flame makes a gas that can kill people in their sleep. The fuel is the same. The air supply is not. The amount of oxygen that reached the flame changed the product.",
    why:
      "Chemistry has one central claim about atoms. A reaction never creates them and never destroys them. It only rearranges them. An equation has to record that. Once the record is right, the equation also says how much of each substance is needed and made.",
    sections: [
      {
        heading: "A balanced equation records conservation of atoms",
        paragraphs: [
          "A balanced symbol equation shows the same number of atoms of each element before and after a reaction. The atoms are only rearranged. For methane burning, CH₄ + 2O₂ → CO₂ + 2H₂O has one carbon, four hydrogen and four oxygen atoms on each side.",
          "Count each element separately on both sides. If one count differs, the equation has invented or lost matter. No real reaction does that. This is why a balanced equation is a record of conservation, not a description of how the reaction happens.",
          "The coefficients also plan a real process. A gas hob burns methane in plenty of air and gives a blue flame. A faulty boiler burns the same methane in too little air and makes carbon monoxide, which can kill people in their sleep.",
        ],
        keyTerms: ["balanced symbol equation", "conservation"],
        question: "Methane burns as CH₄ + 2O₂ → CO₂ + 2H₂O. How many oxygen atoms are on each side?",
        choices: [
          c("Four on each side", true, "2O₂ gives four oxygen atoms, and CO₂ + 2H₂O also gives four. The equation conserves oxygen."),
          c("Two on each side", false, "2O₂ means two molecules of oxygen, which is four oxygen atoms, not two."),
          c("Three on each side", false, "Count the oxygen in CO₂ and in 2H₂O: two plus two gives four."),
          c("Six on each side", false, "Count the oxygen in 2O₂ on the left and in CO₂ + 2H₂O on the right: four on each side, not six."),
        ],
        why: "2O₂ gives four oxygen atoms, and CO₂ + 2H₂O also gives four. The equation conserves oxygen.",
        rule: "A balanced equation has the same number of atoms of each element on both sides, because a reaction only rearranges atoms.",
        quickGo: q("Propane burns as C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. How many oxygen atoms are on the right?", [
          c("Ten", true, "3CO₂ gives six oxygen atoms and 4H₂O gives four, so the right side has ten. The five O₂ on the left also give ten."),
          c("Eight", false, "Count the oxygen in 3CO₂ and 4H₂O: six plus four gives ten, not eight."),
          c("Five", false, "Five is the number of O₂ molecules on the left, not the number of oxygen atoms on the right."),
          c("Thirteen", false, "Count the oxygen in 3CO₂ and 4H₂O: six plus four gives ten, not thirteen."),
        ]),
        formula: {
          notation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
          meaning: "CH₄ is methane, O₂ is oxygen, CO₂ is carbon dioxide and H₂O is water. The coefficients count molecules, and each element has the same atom count on both sides.",
          example: "One carbon, four hydrogen and four oxygen atoms appear on each side.",
        },
      },
      {
        heading: "A coefficient changes the amount; a subscript changes the substance",
        paragraphs: [
          "A number in front of a formula is a coefficient. It multiplies the whole species. Two O₂ means four oxygen atoms, not two. A small number inside a formula is a subscript, and it belongs to the substance itself.",
          "H₂O is water, while H₂O₂ is hydrogen peroxide, a bleach. Both are real chemicals, so a subscript is never yours to change. Changing H₂O into H₂O₂ may balance the atoms, but it describes a different reaction.",
          "The only allowed move is to put a coefficient in front of a whole formula or change one. Keep going until every element matches on both sides. The smallest whole-number set is the answer an examiner expects.",
        ],
        keyTerms: ["coefficient", "subscript"],
        question: "In 2H₂ + O₂ → 2H₂O, what does the 2 in front of H₂ mean?",
        choices: [
          c("Two molecules of hydrogen", true, "A coefficient multiplies the whole formula. 2H₂ means two hydrogen molecules, which is four hydrogen atoms."),
          c("Two atoms of hydrogen in each molecule", false, "That would be written H₂, with the 2 as a subscript. The 2 in front counts whole molecules."),
          c("The hydrogen has a mass of 2", false, "The coefficient counts particles. It does not give a mass in grams."),
          c("There are two oxygen atoms", false, "The 2 is in front of H₂, so it counts hydrogen molecules, not oxygen."),
        ],
        why: "A coefficient multiplies the whole formula. 2H₂ means two hydrogen molecules, which is four hydrogen atoms.",
        rule: "A coefficient changes how many particles there are; a subscript is part of the substance's formula and must not be changed to balance.",
        quickGo: q("Which change balances H₂ + O₂ → H₂O without changing a substance?", [
          c("2H₂ + O₂ → 2H₂O", true, "Putting a 2 in front of H₂ and H₂O gives four hydrogen and two oxygen atoms on each side. Changing H₂O to H₂O₂ changes the substance."),
          c("H₂ + O₂ → H₂O₂", false, "H₂O₂ is hydrogen peroxide, not water. A subscript changes the substance."),
          c("H₂ + O₂ → 2H₂O", false, "This gives four hydrogen atoms on the right but only two on the left."),
          c("H₂ + 2O₂ → H₂O", false, "This gives four oxygen atoms on the left but only one on the right."),
        ]),
        formula: {
          notation: "2H₂ + O₂ → 2H₂O",
          meaning: "The coefficient 2 multiplies the whole formula. Two hydrogen molecules and one oxygen molecule make two water molecules.",
          example: "Four hydrogen atoms and two oxygen atoms appear on each side.",
        },
      },
      {
        heading: "A balanced equation gives a ratio of moles, not masses",
        paragraphs: [
          "The coefficients give the ratio in which particles react. Two H₂ molecules react with one O₂ molecule to make two H₂O molecules. Count in moles, and the ratio is identical, because a mole is a fixed number of particles.",
          "The ratio is a ratio of amounts, never a ratio of masses. One mole of oxygen molecules has a mass of 32 g, while one mole of hydrogen molecules has a mass of 2 g. The mole ratio and the mass ratio are different numbers.",
          "The ratio assumes both reactants are present in the right amounts. The reactant that runs out first is the limiting reactant, and it decides how much product can form. The other reactant is in excess and some of it is left over.",
        ],
        keyTerms: ["mole", "limiting reactant", "excess"],
        question: "2H₂ + O₂ → 2H₂O. If you have 2 mol of H₂ and 1 mol of O₂, how many moles of H₂O form?",
        choices: [
          c("2 mol", true, "The equation gives two moles of water for every two moles of hydrogen, so 2 mol of H₂ makes 2 mol of H₂O."),
          c("1 mol", false, "One mole of O₂ reacts with two moles of H₂, and the equation makes two moles of water."),
          c("3 mol", false, "Add the moles only if the equation says so. Here two moles of H₂ give two moles of H₂O."),
          c("4 mol", false, "The coefficient of H₂O is 2, not 4. The ratio is 2 : 1 : 2."),
        ],
        why: "The equation gives two moles of water for every two moles of hydrogen, so 2 mol of H₂ makes 2 mol of H₂O.",
        rule: "The coefficients of a balanced equation give the mole ratio, and the limiting reactant decides how much product forms.",
        quickGo: q("2H₂ + O₂ → 2H₂O. Which reactant is limiting if you mix 2 mol H₂ with 2 mol O₂?", [
          c("H₂", true, "2 mol of H₂ needs only 1 mol of O₂, so the H₂ runs out first. The extra O₂ is in excess."),
          c("O₂", false, "There is more O₂ than the H₂ needs, so O₂ is in excess, not limiting."),
          c("Both are limiting", false, "Only one reactant runs out first. Here H₂ needs 1 mol of O₂ and 2 mol are present."),
          c("Neither is limiting", false, "One reactant always runs out first in a fixed ratio."),
        ]),
        formula: {
          notation: "2H₂ + O₂ → 2H₂O",
          meaning: "The coefficients 2, 1 and 2 are the mole ratio: 2 mol H₂ react with 1 mol O₂ to make 2 mol H₂O.",
          example: "2 mol H₂ and 1 mol O₂ make 2 mol H₂O.",
        },
      },
      {
        heading: "Mass and moles are joined by one division",
        paragraphs: [
          "A mole holds Avogadro's number of particles, a fixed and very large number. The mass of one mole in grams is the relative formula mass. Water has a relative formula mass of 18, so one mole of water weighs 18 g.",
          "Moles equal mass divided by relative formula mass. The equation's ratio then takes you to the other substance, and one multiplication takes you back to grams. For 4.4 g of propane, divide by 44 to get 0.1 mol.",
          "The equation gives four moles of water for each mole of propane, so 0.1 mol of propane makes 0.4 mol of water. Multiply by 18 to get 7.2 g. Write the three steps down before you substitute numbers, so the units stay honest.",
        ],
        keyTerms: ["Avogadro's number", "relative formula mass"],
        question: "How many moles are in 18 g of water? (Mᵣ = 18)",
        choices: [
          c("1 mol", true, "Moles = mass ÷ relative formula mass = 18 ÷ 18 = 1 mol."),
          c("18 mol", false, "Divide the mass by the relative formula mass. 18 ÷ 18 = 1, not 18."),
          c("0.5 mol", false, "0.5 mol would be 9 g of water, not 18 g."),
          c("324 mol", false, "That multiplies mass by Mᵣ. The rule is mass divided by Mᵣ."),
        ],
        why: "Moles = mass ÷ relative formula mass = 18 ÷ 18 = 1 mol.",
        rule: "To go from mass to mass, change mass to moles, apply the mole ratio, then change moles back to mass.",
        quickGo: q("4.4 g of propane (Mᵣ = 44) burns to give water. How many moles of propane is that?", [
          c("0.1 mol", true, "Moles = mass ÷ Mᵣ = 4.4 ÷ 44 = 0.1 mol."),
          c("4.4 mol", false, "Divide the mass by Mᵣ. 4.4 ÷ 44 is 0.1, not 4.4."),
          c("44 mol", false, "44 is the relative formula mass, not the number of moles."),
          c("0.01 mol", false, "4.4 ÷ 44 = 0.1. Check the decimal place."),
        ]),
        formula: {
          notation: "n = m / Mᵣ",
          meaning: "n is amount in moles, m is mass in grams and Mᵣ is relative formula mass, which has no unit.",
          example: "4.4 g of propane with Mᵣ = 44 gives n = 4.4 / 44 = 0.1 mol.",
        },
      },
    ],
    summary: [
      "Can you explain why a balanced equation has the same atoms on both sides?",
      "Can you tell a coefficient from a subscript?",
      "Can you use a balanced equation to find a mole ratio between two substances?",
      "Can you change mass to moles, apply the ratio and change back to mass?",
    ],
  },

  "periodic-table": {
    hook:
      "Sodium and potassium sit one above the other in the same column, and both fizz when they hit water. Sodium skates around the surface; potassium catches fire and can explode. Their atoms differ by one shell, and that one shell is the whole difference between a demonstration and a hazard.",
    why:
      "The periodic table is not a list to memorise. It is a map of proton number, and the repeating pattern exists because outer electron arrangements repeat. Once you can read an element's position, you can predict how many electrons it will lose or gain, what formula its compound will have, and whether it will be more or less reactive than its neighbours.",
    sections: [
      {
        heading: "The table is ordered by proton number, not by mass",
        paragraphs: [
          "Elements are arranged in order of increasing proton number. The proton number is the number of protons in the nucleus, and it equals the number of electrons in a neutral atom.",
          "Mendeleev arranged his table by relative atomic mass and left gaps where the pattern demanded an element not yet found. The modern table keeps the pattern and orders by proton number, which is why a few pairs appear in the opposite order to their masses.",
          "Argon is placed before potassium even though argon atoms are slightly heavier. Argon has 18 protons and potassium has 19. Ordering by proton number puts each element where its chemistry belongs.",
        ],
        keyTerms: ["proton number", "relative atomic mass"],
        question: "Why does argon come before potassium in the modern periodic table?",
        choices: [
          c("Argon has fewer protons", true, "Argon has 18 protons and potassium has 19. The modern table orders by proton number, not by mass."),
          c("Argon is lighter", false, "Argon atoms are slightly heavier than potassium atoms. Mass is not the modern ordering rule."),
          c("Argon is a gas", false, "State does not decide the order. The table is ordered by proton number."),
          c("Argon was discovered first", false, "Discovery order is not the rule. The order follows proton number."),
        ],
        why: "Argon has 18 protons and potassium has 19. The modern table orders by proton number, not by mass.",
        rule: "The periodic table is ordered by increasing proton number, because proton number decides the element's chemistry.",
        quickGo: q("An atom has 19 protons. Which element is it?", [
          c("Potassium", true, "Proton number 19 is potassium. Argon has 18 and calcium has 20."),
          c("Argon", false, "Argon has 18 protons, one fewer than this atom."),
          c("Calcium", false, "Calcium has 20 protons, one more than this atom."),
          c("Sodium", false, "Sodium has 11 protons. This atom has 19."),
        ]),
      },
      {
        heading: "A group is a column with the same outer-shell count",
        paragraphs: [
          "For groups 1, 2, 6 and 7, the group number is the number of electrons in the outer shell. Group 1 elements have one outer electron and group 7 have seven. Group 0 is the exception: its atoms have a full outer shell.",
          "Elements in the same group behave similarly because the outer electrons are the ones involved in bonding. A group is a set of elements with the same bonding toolkit.",
          "The period number is the number of occupied shells. Sodium, with configuration 2,8,1, is in period 3 and group 1. Chlorine, with 2,8,7, is in period 3 and group 7.",
        ],
        keyTerms: ["group", "period", "outer shell"],
        question: "Sodium has the configuration 2,8,1. Which group and period is it in?",
        choices: [
          c("Group 1, period 3", true, "One outer electron puts sodium in group 1. Three occupied shells put it in period 3."),
          c("Group 3, period 1", false, "The group counts outer electrons, not shells. Sodium has one outer electron."),
          c("Group 1, period 1", false, "Sodium has three occupied shells, so its period is 3, not 1."),
          c("Group 3, period 3", false, "The period is 3, but the group is 1 because there is one outer electron."),
        ],
        why: "One outer electron puts sodium in group 1. Three occupied shells put it in period 3.",
        rule: "Group number gives the outer-shell electrons for groups 1, 2, 6 and 7; period number gives the number of occupied shells.",
        quickGo: q("Chlorine has the configuration 2,8,7. Which group is it in?", [
          c("Group 7", true, "Seven outer electrons put chlorine in group 7. The period is 3 because it has three occupied shells."),
          c("Group 2", false, "Group 2 elements have two outer electrons. Chlorine has seven."),
          c("Group 8", false, "Group 0 is the full-shell family. Chlorine has seven outer electrons, so it is group 7."),
          c("Group 17", false, "The older numbering is 17, but the modern group number is 7."),
        ]),
      },
      {
        heading: "Reactivity down a group depends on distance and shielding",
        paragraphs: [
          "Going down group 1, the atoms get larger and the outer electron sits further from the nucleus. The inner shells also provide shielding from the positive charge. Both effects weaken the attraction, so the outer electron is easier to remove and reactivity increases down the group.",
          "Going down group 7, the trend reverses because the process is the opposite. A halogen reacts by gaining an electron, so the question is how strongly the nucleus attracts an incoming electron. A larger atom has its outer shell further out and more shielded, so the attraction is weaker and the element is less reactive.",
          "Fluorine is the most reactive halogen and iodine the least. Potassium reacts more fiercely than sodium for the same reason lithium is calmer than both.",
        ],
        keyTerms: ["shielding", "reactivity", "halogen"],
        question: "Why does potassium react more vigorously than sodium?",
        choices: [
          c("Its outer electron is further from the nucleus and more shielded", true, "Potassium's outer electron is in a shell further from the nucleus and is shielded by more inner shells, so it is easier to lose."),
          c("It has more protons", false, "More protons would pull the outer electron more strongly. The outer shell is further out and shielded."),
          c("It has a smaller nucleus", false, "Potassium atoms are larger than sodium atoms, not smaller."),
          c("It gains an electron more easily", false, "Group 1 metals react by losing an electron, not gaining one."),
        ],
        why: "Potassium's outer electron is in a shell further from the nucleus and is shielded by more inner shells, so it is easier to lose.",
        rule: "Group 1 reactivity increases down the group because the outer electron is further from the nucleus and more shielded; group 7 reactivity decreases for the same reason.",
        quickGo: q("Which halogen is the most reactive?", [
          c("Fluorine", true, "Fluorine is at the top of group 7, so its outer shell is closest to the nucleus and least shielded. It attracts an incoming electron most strongly."),
          c("Chlorine", false, "Chlorine is below fluorine, so its outer shell is further out and more shielded."),
          c("Bromine", false, "Bromine is below chlorine, so it is less reactive than fluorine."),
          c("Iodine", false, "Iodine is near the bottom of group 7, so it is the least reactive of these four."),
        ]),
      },
      {
        heading: "Formulae follow from electron transfer",
        paragraphs: [
          "A metal in group 1 loses one electron and a metal in group 2 loses two, leaving a positive ion with a full outer shell. A non-metal in group 7 gains one electron and a non-metal in group 6 gains two, leaving a negative ion.",
          "The number of electrons lost must equal the number gained, because the compound is neutral overall. That balance is where a formula comes from.",
          "Magnesium loses two electrons and each chlorine atom gains one, so one magnesium ion combines with two chloride ions to give MgCl₂. Sodium loses one and chlorine gains one, so the formula is NaCl. Predicting the formula is counting the electrons that have to move.",
        ],
        keyTerms: ["ion", "formula"],
        question: "What is the formula of magnesium chloride?",
        choices: [
          c("MgCl₂", true, "Magnesium loses two electrons and each chlorine gains one, so two chloride ions are needed for each magnesium ion."),
          c("MgCl", false, "This balances one electron lost and one gained. Magnesium loses two electrons."),
          c("Mg₂Cl", false, "Two magnesium ions would lose four electrons, but one chloride gains only one."),
          c("Mg₂Cl₂", false, "This is the same ratio as MgCl, and it still does not balance magnesium's two electrons."),
        ],
        why: "Magnesium loses two electrons and each chlorine gains one, so two chloride ions are needed for each magnesium ion.",
        rule: "An ionic formula balances the electrons lost by the metal against the electrons gained by the non-metal, so the compound is neutral.",
        quickGo: q("Sodium is in group 1 and oxygen is in group 6. What is the formula of sodium oxide?", [
          c("Na₂O", true, "Each sodium loses one electron and oxygen gains two, so two sodium ions are needed for each oxide ion."),
          c("NaO", false, "One sodium loses one electron, but oxygen needs two electrons."),
          c("NaO₂", false, "Two oxygen ions would need four electrons, but one sodium loses only one."),
          c("Na₂O₂", false, "This is the same ratio as NaO, and it does not balance the charges."),
        ]),
      },
    ],
    summary: [
      "Can you explain why the table is ordered by proton number?",
      "Can you read the group and period from an electron configuration?",
      "Can you explain the reactivity trend down group 1 and group 7?",
      "Can you work out an ionic formula from electron transfer?",
    ],
  },

  "compounds-mixtures": {
    hook:
      "Sea water looks like one clear liquid, but drinking it does not give you the same particles as drinking pure water. If you leave it to evaporate, white salt remains. The water and the salt were not chemically joined; they were mixed. Heating water to steam and condensing it can recover the water, while filtering sea water cannot remove the dissolved salt.",
    why:
      "An element contains one type of atom. A compound contains two or more elements chemically bonded in a fixed ratio, so its particles are new substances with properties that need not resemble the elements that formed them. A mixture contains two or more substances that are not chemically bonded; its composition can vary, and its components keep their own properties.",
    sections: [
      {
        heading: "The particle model tells you which label applies",
        paragraphs: [
          "An element is made of one type of atom. A compound is made of two or more elements chemically bonded together in a fixed ratio. Water always has two hydrogen atoms for every oxygen atom, whether it came from a tap or a lake.",
          "A mixture contains two or more substances that are not chemically bonded. Its components can be present in any proportion, which is why air can vary slightly and still be air, and why a salt solution can be made weak or strong.",
          "A particle diagram makes the difference visible. In a pure compound, every particle has the same composition and ratio. In a mixture, different kinds of particle are present side by side, not joined into one new substance.",
        ],
        keyTerms: ["element", "compound", "mixture"],
        question: "Which statement describes a compound?",
        choices: [
          c("Two or more elements chemically bonded in a fixed ratio", true, "A compound has chemically bonded elements in a fixed ratio. A mixture has substances that are not chemically bonded and can vary in proportion."),
          c("Two or more substances mixed in any proportion", false, "That describes a mixture, where the substances are not chemically bonded."),
          c("One type of atom only", false, "That describes an element, not a compound."),
          c("A substance that can be separated by filtration", false, "A compound cannot be separated into its elements by a physical method such as filtration."),
        ],
        why: "A compound has chemically bonded elements in a fixed ratio. A mixture has substances that are not chemically bonded and can vary in proportion.",
        rule: "An element has one type of atom, a compound has chemically bonded elements in a fixed ratio, and a mixture has substances that are not chemically bonded.",
        quickGo: q("Air is mainly nitrogen and oxygen, not chemically joined. What is air?", [
          c("A mixture", true, "Nitrogen and oxygen are separate substances in air, not chemically bonded, and their proportions can vary slightly."),
          c("A compound", false, "A compound has chemically bonded elements in a fixed ratio. Air's gases are not bonded."),
          c("An element", false, "Air contains more than one type of atom, so it is not an element."),
          c("A pure substance", false, "A pure substance contains one element or one compound. Air contains several substances."),
        ]),
      },
      {
        heading: "Compounds have new properties; mixtures keep the properties of their parts",
        paragraphs: [
          "Hydrogen is a flammable gas and oxygen supports burning, but water is a liquid that extinguishes many flames. The properties of a compound are not a simple average of its elements, because the atoms have been rearranged into a new substance with new chemical bonds.",
          "In a mixture, the components keep their own properties. Iron filings mixed with sulfur can still be separated with a magnet, and the sulfur still behaves like sulfur.",
          "If the same iron and sulfur are heated until they react, they form iron sulfide, a compound with a fixed composition. It does not attract a magnet in the same way and cannot be separated by physical methods.",
        ],
        keyTerms: ["properties", "chemical bond", "iron sulfide"],
        question: "Iron filings and sulfur are mixed, then heated until they react. What is the difference between the mixture and the product?",
        choices: [
          c("The mixture can be separated with a magnet; the product is a compound that cannot", true, "In the mixture, iron keeps its magnetic property and can be removed. Heating makes iron sulfide, a compound with new properties and a fixed composition."),
          c("The mixture is a compound; the product is a mixture", false, "The mixture is not chemically bonded. Heating makes a new compound, iron sulfide."),
          c("Both are mixtures", false, "The heated product is iron sulfide, a compound with a fixed composition."),
          c("Both are compounds", false, "The unheated mixture is not chemically bonded, so it is a mixture."),
        ],
        why: "In the mixture, iron keeps its magnetic property and can be removed. Heating makes iron sulfide, a compound with new properties and a fixed composition.",
        rule: "A compound has new properties because its atoms are chemically bonded; a mixture keeps the properties of its components.",
        quickGo: q("Bronze is mainly copper with tin. Why is bronze a mixture?", [
          c("The metals are not chemically bonded in a fixed ratio", true, "The proportions of copper and tin can vary, and they are not chemically bonded in a fixed ratio. A uniform appearance does not make it a compound."),
          c("It is a liquid", false, "Bronze is a solid. State does not decide whether something is a mixture."),
          c("It contains only one element", false, "Bronze contains copper and tin, so it has more than one element."),
          c("It has a fixed formula", false, "A fixed formula belongs to a compound. Bronze's proportions can vary."),
        ]),
      },
      {
        heading: "Physical separation works because the components differ in a physical property",
        paragraphs: [
          "Filtration separates an insoluble solid from a liquid. The filter paper has pores that let the liquid and dissolved particles through but trap the larger insoluble particles. The solid left behind is the residue, and the liquid that passes through is the filtrate.",
          "Evaporation and crystallisation recover a dissolved solid from a solution. Evaporation removes the solvent, leaving the solute behind. Neither method breaks a chemical bond.",
          "Simple distillation separates a solvent from a solution by boiling the liquid and condensing the vapour. Fractional distillation separates liquids with different boiling points. Chromatography separates substances by how strongly they adsorb to a stationary phase and how readily they dissolve in a moving solvent.",
        ],
        keyTerms: ["filtration", "residue", "filtrate", "distillation", "chromatography"],
        question: "Why can filtration separate sand from water but not salt from water?",
        choices: [
          c("Sand particles are too large to pass through the filter paper; dissolved salt particles are small enough", true, "Filtration traps insoluble particles that are too large for the pores. Dissolved salt particles are small enough to pass through with the water."),
          c("Salt is chemically bonded to water", false, "Salt is dissolved, not chemically bonded to water. Its particles are simply small enough to pass through the filter."),
          c("Sand dissolves in water", false, "Sand is insoluble. It is trapped by the filter paper."),
          c("Filtration breaks chemical bonds", false, "Filtration is a physical method. It does not break chemical bonds."),
        ],
        why: "Filtration traps insoluble particles that are too large for the pores. Dissolved salt particles are small enough to pass through with the water.",
        rule: "A physical separation method works when the components differ in a physical property such as particle size, boiling point or solubility.",
        quickGo: q("Which method would you use to separate pure water from a salt solution?", [
          c("Simple distillation", true, "Simple distillation boils the water, condenses the vapour and collects pure water, leaving the salt behind."),
          c("Filtration", false, "Dissolved salt particles pass through filter paper with the water."),
          c("A magnet", false, "Salt and water are not magnetic. A magnet would not separate them."),
          c("Chromatography", false, "Chromatography separates substances by how they travel in a solvent. It is not used to collect pure water from a salt solution."),
        ]),
      },
      {
        heading: "Pure has a scientific meaning, and evidence can test it",
        paragraphs: [
          "In chemistry, a pure substance contains only one element or one compound. Pure water contains H₂O particles and nothing else. Pure orange juice is a mixture of water, sugars, acids, pigments and other substances, even though 'pure' is used loosely in advertising.",
          "A pure substance melts and boils at fixed temperatures under a given pressure. An impurity usually lowers the melting point and broadens the melting range, and it can raise the boiling point. A melting range is evidence of a mixture, not proof of a specific mixture.",
          "Chromatography gives a second line of evidence. A pure substance produces one spot in a given solvent, while a mixture can produce several spots. The spots are compared by their Rf values, the distance travelled by the substance divided by the distance travelled by the solvent.",
        ],
        keyTerms: ["pure substance", "melting range", "Rf value"],
        question: "A solid melts over a range of temperatures instead of at one sharp point. What does this suggest?",
        choices: [
          c("It is likely a mixture or impure", true, "A pure substance melts at a fixed temperature. A broad melting range suggests an impurity or a mixture."),
          c("It is definitely a pure compound", false, "A pure compound melts sharply at a fixed temperature. A broad range suggests the opposite."),
          c("It is an element", false, "Melting range does not identify an element. A broad range suggests a mixture or impurity."),
          c("It has no particles", false, "All matter has particles. The melting range is about composition, not the absence of particles."),
        ],
        why: "A pure substance melts at a fixed temperature. A broad melting range suggests an impurity or a mixture.",
        rule: "A pure substance contains only one element or compound and melts at a fixed temperature; a broad melting range or several chromatography spots is evidence of a mixture.",
        quickGo: q("A sample gives one spot in chromatography. What can you conclude?", [
          c("It is consistent with a pure substance, but not proof", true, "One spot is consistent with purity, but two substances with the same Rf value in that solvent would travel together. The evidence must be interpreted."),
          c("It is definitely pure", false, "Two substances with the same Rf value would travel together and give one spot."),
          c("It is definitely a mixture", false, "A mixture can give several spots, but one spot is consistent with a pure substance."),
          c("It contains no solvent", false, "Chromatography uses a solvent. The spot tells you about the sample, not the absence of solvent."),
        ]),
      },
    ],
    summary: [
      "Can you tell the difference between an element, a compound and a mixture?",
      "Can you explain why a compound has new properties?",
      "Can you choose a physical separation method from the components' properties?",
      "Can you use melting point and chromatography as evidence of purity?",
    ],
  },

  "atoms-elements": {
    hook:
      "A gold ring and a lump of charcoal look nothing alike, but both are elements. So is the oxygen you are breathing, and so is the chlorine in a swimming pool. There are only about 118 elements, yet they combine into millions of substances. The reason is that an element is not defined by its colour or its state; it is defined by one number, the count of protons in its atoms.",
    why:
      "Once the proton count is fixed, the rest of the atom follows: the electrons balance the charge, the shells explain the chemistry, and the neutrons explain why atoms of the same element can weigh different amounts. Chemical reactions rearrange atoms but do not change one element into another, which is why matter is conserved.",
    sections: [
      {
        heading: "The atom is mostly empty space around a tiny nucleus",
        paragraphs: [
          "An atom has a nucleus containing protons and neutrons, surrounded by electrons in shells. A proton carries a charge of +1, a neutron carries no charge, and an electron carries a charge of −1.",
          "The nucleus holds almost all of the atom's mass but occupies a tiny fraction of its volume. The electrons are spread through the much larger region around it.",
          "The number of protons is the atomic number, written Z. In a neutral atom the number of electrons equals the number of protons, so the charges cancel. The mass number, written A, is the number of protons plus the number of neutrons.",
        ],
        keyTerms: ["nucleus", "proton", "neutron", "electron", "atomic number", "mass number"],
        question: "An atom has 13 protons and 14 neutrons. What is its mass number?",
        choices: [
          c("27", true, "Mass number = protons + neutrons = 13 + 14 = 27."),
          c("13", false, "13 is the atomic number, the proton count. Mass number also includes neutrons."),
          c("14", false, "14 is the neutron count. Mass number is protons plus neutrons."),
          c("1", false, "1 is the difference between the counts, not the sum."),
        ],
        why: "Mass number = protons + neutrons = 13 + 14 = 27.",
        rule: "Atomic number is the proton count; mass number is the proton count plus the neutron count.",
        quickGo: q("A neutral atom has 11 protons. How many electrons does it have?", [
          c("11", true, "A neutral atom has equal numbers of protons and electrons, so 11 protons means 11 electrons."),
          c("12", false, "A neutral atom has equal numbers. 12 electrons would give a −1 charge."),
          c("10", false, "10 electrons would give a +1 charge, not a neutral atom."),
          c("23", false, "23 is the mass number if there are 12 neutrons, not the electron count."),
        ]),
        formula: {
          notation: "A = Z + N",
          meaning: "A is mass number, Z is atomic number (the proton count) and N is the number of neutrons.",
          example: "Aluminium has Z = 13 and N = 14, so A = 13 + 14 = 27.",
        },
      },
      {
        heading: "The proton count is the element's identity",
        paragraphs: [
          "Every atom of an element has the same number of protons. Change the proton count and you have a different element. An atom with 6 protons is carbon, and an atom with 7 protons is nitrogen.",
          "A chemical reaction can move electrons, break bonds and rearrange atoms, but it cannot change the number of protons in a nucleus. That is why elements are not transmuted by burning or dissolving.",
          "Electrons can be added or removed to make an ion without changing the element. A sodium atom that loses one electron becomes a sodium ion with a +1 charge, but it still has 11 protons and is still sodium.",
        ],
        keyTerms: ["element", "ion"],
        question: "A sodium atom loses one electron. What is the result?",
        choices: [
          c("A sodium ion with a +1 charge", true, "Losing one electron leaves 11 protons and 10 electrons, so the charge is +1. The proton count is unchanged, so it is still sodium."),
          c("A neon atom", false, "Neon has 10 protons. Sodium still has 11 protons after losing an electron."),
          c("A sodium atom with a −1 charge", false, "Losing an electron removes a negative charge, so the ion is positive."),
          c("A different element", false, "The proton count is unchanged, so the element is still sodium."),
        ],
        why: "Losing one electron leaves 11 protons and 10 electrons, so the charge is +1. The proton count is unchanged, so it is still sodium.",
        rule: "The proton count defines the element; changing electrons makes an ion, but changing protons makes a different element.",
        quickGo: q("An atom has 8 protons and 10 electrons. What is it?", [
          c("An oxide ion with a 2− charge", true, "8 protons make it oxygen. It has two extra electrons, so the charge is 2−."),
          c("A neutral oxygen atom", false, "A neutral oxygen atom has 8 electrons, not 10."),
          c("A neon atom", false, "Neon has 10 protons. This atom has 8 protons."),
          c("A fluoride ion", false, "Fluorine has 9 protons. This atom has 8 protons."),
        ]),
      },
      {
        heading: "Isotopes have the same proton count and different neutron counts",
        paragraphs: [
          "Atoms of the same element always have the same number of protons, but they can have different numbers of neutrons. These variants are called isotopes. Carbon-12 has 6 protons and 6 neutrons; carbon-14 has 6 protons and 8 neutrons.",
          "Both are carbon because both have 6 protons, but their mass numbers are 12 and 14. Isotopes have the same chemical properties because chemistry depends on electrons, and the electron arrangement is set by the proton count.",
          "Their physical properties can differ slightly because their masses differ. Some isotopes are unstable and decay radioactively, which is a nuclear change rather than a chemical one.",
        ],
        keyTerms: ["isotopes", "mass number"],
        question: "Carbon-12 and carbon-14 are both carbon. What is different between them?",
        choices: [
          c("The number of neutrons", true, "Both have 6 protons, so both are carbon. Carbon-14 has 8 neutrons while carbon-12 has 6."),
          c("The number of protons", false, "Both have 6 protons. A different proton count would make a different element."),
          c("The number of electrons in a neutral atom", false, "Both have 6 electrons when neutral, because both have 6 protons."),
          c("The element", false, "Both have 6 protons, so both are carbon."),
        ],
        why: "Both have 6 protons, so both are carbon. Carbon-14 has 8 neutrons while carbon-12 has 6.",
        rule: "Isotopes have the same number of protons but different numbers of neutrons, so they are the same element with different masses.",
        quickGo: q("An isotope has 17 protons and 18 neutrons. What is its mass number?", [
          c("35", true, "Mass number = protons + neutrons = 17 + 18 = 35."),
          c("17", false, "17 is the proton count. Mass number also includes neutrons."),
          c("18", false, "18 is the neutron count. Mass number is the sum of protons and neutrons."),
          c("1", false, "1 is the difference between the counts, not the sum."),
        ]),
      },
      {
        heading: "Relative atomic mass is a weighted average",
        paragraphs: [
          "A sample of an element usually contains a mixture of isotopes in fixed proportions. Chlorine on Earth is about 75% chlorine-35 and about 25% chlorine-37. No single chlorine atom has a mass of 35.5; that number is the relative atomic mass, the weighted average of the mixture.",
          "To calculate it, multiply each isotope's mass number by its abundance, add the results, and divide by the total abundance. With three chlorine-35 atoms to one chlorine-37 atom, the calculation is (3 × 35 + 1 × 37) ÷ 4 = 35.5.",
          "The answer lies between the two mass numbers, closer to the more abundant isotope. That is the check that catches an average taken the wrong way round.",
        ],
        keyTerms: ["relative atomic mass", "weighted average"],
        question: "Chlorine is 75% chlorine-35 and 25% chlorine-37. Why is its relative atomic mass 35.5?",
        choices: [
          c("It is the weighted average of the isotopes", true, "Relative atomic mass is the weighted average over the mixture of isotopes. No single atom has a mass of 35.5."),
          c("Every chlorine atom has mass 35.5", false, "Chlorine atoms are chlorine-35 or chlorine-37. 35.5 is the average, not one atom's mass."),
          c("It is the mass number of one isotope", false, "Mass number is a whole number for one isotope. 35.5 is an average over the sample."),
          c("It is the sum of 35 and 37", false, "The sum is 72. The average divides by the total abundance."),
        ],
        why: "Relative atomic mass is the weighted average over the mixture of isotopes. No single atom has a mass of 35.5.",
        rule: "Relative atomic mass is the weighted average of the isotope masses in a sample, so it need not be a whole number.",
        quickGo: q("An element is 3 parts isotope-35 to 1 part isotope-37. What is its relative atomic mass?", [
          c("35.5", true, "(3 × 35 + 1 × 37) ÷ 4 = 142 ÷ 4 = 35.5. The average is closer to the more abundant isotope."),
          c("36", false, "36 is the unweighted midpoint. The average must be closer to 35 because isotope-35 is more abundant."),
          c("35", false, "35 is the mass number of the more abundant isotope, not the weighted average."),
          c("37", false, "37 is the mass number of the less abundant isotope."),
        ]),
        formula: {
          notation: "Ar = (3 × 35 + 1 × 37) ÷ 4 = 35.5",
          meaning: "Ar is relative atomic mass, a weighted mean of the isotope mass numbers. It has no unit.",
          example: "Three chlorine-35 atoms and one chlorine-37 atom give (3 × 35 + 1 × 37) ÷ 4 = 35.5.",
        },
      },
    ],
    summary: [
      "Can you describe the particles in an atom and their charges?",
      "Can you explain why the proton count defines the element?",
      "Can you explain what isotopes are?",
      "Can you calculate a relative atomic mass from isotope abundances?",
    ],
  },

  "electron-shells": {
    hook:
      "Sodium reacts so violently with water that it skitters across the surface and sometimes catches fire. Argon, the gas in some light bulbs, reacts with almost nothing. Both atoms have the same filled inner shells. The difference is one electron in sodium's outer shell, and that single electron is the whole explanation for the difference in behaviour.",
    why:
      "Electrons occupy shells at increasing distance from the nucleus, and the arrangement is written as a sequence such as 2, 8, 1. The outer shell is where chemistry happens: a full outer shell is stable, while an atom with one or two electrons beyond a full shell tends to lose them, and an atom a few short tends to gain them.",
    sections: [
      {
        heading: "Shells fill in order, and the sequence is the configuration",
        paragraphs: [
          "Electrons occupy shells around the nucleus. For the first 20 elements the filling order is 2 electrons in the first shell, 8 in the second, 8 in the third, and the rest in the fourth.",
          "Sodium has 11 electrons, so its electron configuration is 2, 8, 1. Calcium has 20, so its electron configuration is 2, 8, 8, 2. The sequence is a map of where the atom's electrons are.",
          "The number of occupied shells tells you the period. Sodium's three shells place it in period 3, and calcium's four place it in period 4.",
        ],
        keyTerms: ["electron configuration", "shell"],
        question: "What is the electron configuration of an atom with 12 electrons?",
        choices: [
          c("2, 8, 2", true, "Fill the first shell with 2, the second with 8, and the remaining 2 go in the third shell: 2, 8, 2."),
          c("2, 8, 1", false, "That is 11 electrons. This atom has 12, so one more electron goes in the third shell."),
          c("2, 8, 3", false, "That is 13 electrons. This atom has 12."),
          c("2, 10", false, "The second shell holds 8 electrons before the third shell begins to fill."),
        ],
        why: "Fill the first shell with 2, the second with 8, and the remaining 2 go in the third shell: 2, 8, 2.",
        rule: "For the first 20 elements, electrons fill shells in the order 2, 8, 8, 2, and the configuration lists the electrons per shell.",
        quickGo: q("Calcium has 20 electrons. What is its electron configuration?", [
          c("2, 8, 8, 2", true, "Fill 2, then 8, then 8, then the remaining 2 go in the fourth shell: 2, 8, 8, 2."),
          c("2, 8, 9, 1", false, "The third shell holds 8 before the fourth begins to fill for the first 20 elements."),
          c("2, 8, 10", false, "The third shell holds 8 before the fourth begins to fill. Calcium has electrons in the fourth shell."),
          c("2, 8, 8, 1", false, "That is 19 electrons, which is potassium. Calcium has 20."),
        ]),
      },
      {
        heading: "The outer shell is the chemistry",
        paragraphs: [
          "Atoms with a full outer shell are stable and do not readily gain, lose or share electrons. The noble gases in group 0 have full outer shells: helium has 2, neon has 2 and 8, and argon has 2, 8 and 8. That is why they are unreactive.",
          "For every other element, the outer-shell electron count predicts the group. Group 1 elements have one outer electron, group 2 have two, group 7 have seven, and group 0 have eight or two for helium.",
          "Across a period the outer shell fills, so the elements change from metals that lose electrons to non-metals that gain them. Down a group the outer electron is further from the nucleus and less strongly held, so reactivity changes in a regular way.",
        ],
        keyTerms: ["outer shell", "noble gases", "group"],
        question: "Why are the noble gases unreactive?",
        choices: [
          c("They have a full outer shell", true, "A full outer shell has no low-energy gap for another electron and no loosely held electron to lose, so the atom does not form bonds under ordinary conditions."),
          c("They are rare", false, "Rarity has nothing to do with reactivity. Helium is abundant in the universe and still unreactive."),
          c("They are heavy", false, "Helium is the lightest noble gas and is still unreactive."),
          c("They have no electrons", false, "Noble gases have electrons in filled shells. The full outer shell is why they are stable."),
        ],
        why: "A full outer shell has no low-energy gap for another electron and no loosely held electron to lose, so the atom does not form bonds under ordinary conditions.",
        rule: "A full outer shell is stable, which is why noble gases are unreactive; other atoms gain, lose or share electrons to reach one.",
        quickGo: q("An atom has the configuration 2, 8, 7. Which group is it in?", [
          c("Group 7", true, "Seven outer electrons put the element in group 7. It needs one more electron to complete the outer shell."),
          c("Group 2", false, "Group 2 elements have two outer electrons. This atom has seven."),
          c("Group 8", false, "Group 0 is the full-shell family. This atom has seven outer electrons, so it is group 7."),
          c("Group 0", false, "Group 0 atoms have full outer shells. This atom has seven outer electrons."),
        ]),
      },
      {
        heading: "Ions form by gaining or losing electrons to complete a shell",
        paragraphs: [
          "A sodium atom with configuration 2, 8, 1 can lose its single outer electron to leave 2, 8, which is the configuration of neon. It then has 11 protons and 10 electrons, so its charge is +1 and it is written Na⁺.",
          "A chlorine atom with 2, 8, 7 can gain one electron to reach 2, 8, 8, the configuration of argon. It then has 17 protons and 18 electrons, so its charge is −1 and it is written Cl⁻.",
          "The number of electrons lost or gained is the shortest route to a full outer shell. Magnesium (2, 8, 2) forms Mg²⁺ and oxygen (2, 6) forms O²⁻. The proton count never changes, so the element stays the same.",
        ],
        keyTerms: ["ion", "charge"],
        question: "Magnesium has the configuration 2, 8, 2. What ion does it form?",
        choices: [
          c("Mg²⁺", true, "Magnesium loses its two outer electrons to reach 2, 8. Losing two negative charges leaves a 2+ charge."),
          c("Mg⁺", false, "Magnesium loses two electrons, not one, to reach a full outer shell."),
          c("Mg²⁻", false, "Magnesium loses electrons and becomes positive. A 2− ion would gain two electrons."),
          c("Mg⁻", false, "Magnesium loses electrons and becomes positive, not negative."),
        ],
        why: "Magnesium loses its two outer electrons to reach 2, 8. Losing two negative charges leaves a 2+ charge.",
        rule: "An atom forms an ion by losing or gaining the fewest electrons needed to reach a full outer shell; the proton count does not change.",
        quickGo: q("Oxygen has the configuration 2, 6. What ion does it form?", [
          c("O²⁻", true, "Oxygen gains two electrons to reach 2, 8. Two extra negative charges give a 2− charge."),
          c("O⁺", false, "Oxygen gains electrons and becomes negative, not positive."),
          c("O²⁺", false, "Oxygen gains electrons and becomes negative. A 2+ ion would lose two electrons."),
          c("O⁻", false, "Oxygen needs two electrons to reach 2, 8, so the charge is 2−, not 1−."),
        ]),
      },
      {
        heading: "Charge balance gives the formula",
        paragraphs: [
          "Ionic compounds contain positive and negative ions in the ratio that makes the total charge zero. Sodium ions are +1 and chloride ions are −1, so one of each gives NaCl.",
          "Magnesium ions are +2 and chloride ions are −1, so two chloride ions are needed for each magnesium ion, giving MgCl₂. Aluminium oxide uses Al³⁺ and O²⁻: two aluminium ions and three oxide ions give 2 × (+3) + 3 × (−2) = 0, so the formula is Al₂O₃.",
          "The formula is the smallest whole-number ratio that cancels the charges. Writing the charges above the symbols first is the habit that prevents a formula from being guessed.",
        ],
        keyTerms: ["ionic compound", "formula"],
        question: "What is the formula of aluminium oxide?",
        choices: [
          c("Al₂O₃", true, "Al³⁺ and O²⁻ need two aluminium ions and three oxide ions: 2 × (+3) + 3 × (−2) = 0."),
          c("AlO", false, "One Al³⁺ and one O²⁻ leave a charge of +1. The charges do not cancel."),
          c("Al₃O₂", false, "Three Al³⁺ and two O²⁻ give +9 and −4, which does not cancel."),
          c("Al₂O", false, "Two Al³⁺ and one O²⁻ give +6 and −2, which does not cancel."),
        ],
        why: "Al³⁺ and O²⁻ need two aluminium ions and three oxide ions: 2 × (+3) + 3 × (−2) = 0.",
        rule: "An ionic formula is the smallest whole-number ratio of ions that makes the total charge zero.",
        quickGo: q("Calcium ions are Ca²⁺ and chloride ions are Cl⁻. What is the formula of calcium chloride?", [
          c("CaCl₂", true, "One Ca²⁺ needs two Cl⁻ ions to cancel the +2 charge, so the formula is CaCl₂."),
          c("CaCl", false, "One Ca²⁺ and one Cl⁻ leave a charge of +1. The charges do not cancel."),
          c("Ca₂Cl", false, "Two Ca²⁺ and one Cl⁻ give +4 and −1, which does not cancel."),
          c("Ca₂Cl₂", false, "This is the same ratio as CaCl, and it still does not cancel the charges."),
        ]),
      },
    ],
    summary: [
      "Can you write the electron configuration of an atom from its electron count?",
      "Can you explain why a full outer shell makes an atom unreactive?",
      "Can you work out the ion an atom forms?",
      "Can you use charge balance to write an ionic formula?",
    ],
  },

  "acids-bases": {
    hook:
      "Lemon juice, vinegar and the acid in your stomach share a property that has nothing to do with how dangerous they look: they can donate a hydrogen ion. Soap and bleach feel slippery for a different reason: they are alkaline. A swimming pool can be clear and still sting your eyes because its pH is wrong, and a bottle labelled 'strong acid' can be less acidic than a concentrated weak acid if it is very dilute.",
    why:
      "Proton transfer explains why an antacid settles a stomach, why limestone raises the pH of a lake, and why a titration can find an unknown concentration. The pH scale compresses a huge range of H⁺ concentrations into small numbers, which is useful only if you remember that each step is a factor of ten.",
    sections: [
      {
        heading: "An acid donates a proton; a base accepts one",
        paragraphs: [
          "In aqueous solution, an acid releases hydrogen ions, H⁺. A hydrogen ion is a proton, so the modern definition is broader than 'contains H': an acid is a proton donor. Hydrogen chloride ionises completely in water, HCl → H⁺ + Cl⁻.",
          "A base is a proton acceptor. Hydroxide ions accept H⁺ to form water, OH⁻ + H⁺ → H₂O, which is why soluble hydroxides such as sodium hydroxide are alkaline. Ammonia is also a base: NH₃ + H⁺ → NH₄⁺, even though its formula contains no OH.",
          "An alkali is a base that dissolves in water. All alkalis are bases, but not all bases are alkalis: copper(II) oxide and calcium carbonate are bases that do not dissolve to give an alkaline solution.",
        ],
        keyTerms: ["acid", "base", "alkali", "proton donor"],
        question: "Which statement defines an acid?",
        choices: [
          c("A proton donor", true, "An acid donates a proton, H⁺. A base accepts a proton."),
          c("A proton acceptor", false, "That is the definition of a base, not an acid."),
          c("A substance that contains OH", false, "Many acids contain no OH group. The definition is about donating a proton."),
          c("A substance that always contains H₂O", false, "An acid can be pure, such as hydrogen chloride gas. Water is not part of the definition."),
        ],
        why: "An acid donates a proton, H⁺. A base accepts a proton.",
        rule: "An acid donates a proton; a base accepts one; an alkali is a base that dissolves in water.",
        quickGo: q("Ammonia, NH₃, has no OH group. Why is it a base?", [
          c("It accepts H⁺ to form NH₄⁺", true, "A base is defined by accepting protons. Ammonia accepts H⁺ to form ammonium, NH₄⁺, so it is a base even without OH in its formula."),
          c("It releases OH⁻ directly", false, "Ammonia does not contain OH. It accepts H⁺ from water to form NH₄⁺ and OH⁻."),
          c("It contains a metal", false, "Ammonia contains nitrogen and hydrogen, no metal."),
          c("It is an acid", false, "Ammonia accepts a proton, so it is a base, not an acid."),
        ]),
      },
      {
        heading: "pH is logarithmic, so one unit is a factor of ten",
        paragraphs: [
          "At 25 °C, a neutral aqueous solution has pH 7. Values below 7 are acidic and values above 7 are alkaline. The pH scale is logarithmic: pH is defined as −log₁₀[H⁺], where [H⁺] is the concentration of hydrogen ions in mol dm⁻³.",
          "A solution of pH 3 has 10⁻³ mol dm⁻³ of H⁺, and a solution of pH 5 has 10⁻⁵ mol dm⁻³. pH 3 is one hundred times more concentrated in H⁺ than pH 5, because the difference of two pH units corresponds to two factors of ten.",
          "pH 0 does not mean 'no acid' and pH 14 does not mean 'the most dangerous substance'. A dilute strong acid can have a higher pH than a concentrated weak acid, because pH measures the H⁺ that is actually free in solution.",
        ],
        keyTerms: ["pH", "logarithmic"],
        question: "How many times more concentrated in H⁺ is pH 2 than pH 4?",
        choices: [
          c("100 times", true, "pH 2 is 10⁻² mol dm⁻³ and pH 4 is 10⁻⁴ mol dm⁻³. The difference of two units is two factors of ten, which is 100 times."),
          c("2 times", false, "pH is logarithmic, not linear. Two units is two factors of ten, not a factor of two."),
          c("10 times", false, "One pH unit is a factor of ten. Two units is 10 × 10 = 100 times."),
          c("1,000 times", false, "Three pH units would be 1,000 times. Two units is 100 times."),
        ],
        why: "pH 2 is 10⁻² mol dm⁻³ and pH 4 is 10⁻⁴ mol dm⁻³. The difference of two units is two factors of ten, which is 100 times.",
        rule: "pH is logarithmic: one pH unit is a tenfold change in H⁺ concentration, and neutral is pH 7 at 25 °C.",
        quickGo: q("A solution has pH 5. What is its H⁺ concentration?", [
          c("10⁻⁵ mol dm⁻³", true, "pH = −log₁₀[H⁺], so pH 5 means [H⁺] = 10⁻⁵ mol dm⁻³."),
          c("10⁵ mol dm⁻³", false, "The sign is reversed. pH 5 means a small concentration, 10⁻⁵ mol dm⁻³."),
          c("5 mol dm⁻³", false, "pH is a logarithm, not the concentration itself. pH 5 means 10⁻⁵ mol dm⁻³."),
          c("10⁻⁵ g", false, "Concentration is in mol dm⁻³, not grams."),
        ]),
        formula: {
          notation: "pH = −log₁₀[H⁺]",
          meaning: "pH is a number with no unit; [H⁺] is the concentration of hydrogen ions in mol dm⁻³. The logarithm is the power of 10 that gives the concentration.",
          example: "If [H⁺] = 10⁻³ mol dm⁻³, then pH = 3.",
        },
      },
      {
        heading: "Neutralisation transfers a proton and leaves a salt",
        paragraphs: [
          "Neutralisation is the reaction of an acid with a base: acid + base → salt + water. The cation of the salt comes from the base and the anion comes from the acid.",
          "Hydrochloric acid gives chloride salts, sulfuric acid gives sulfates, nitric acid gives nitrates, and ethanoic acid gives ethanoates. The balanced equation must respect the charges as well as the atoms: sulfuric acid has two protons to donate, so it needs two hydroxide ions, as in H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O.",
          "The essential change is H⁺ + OH⁻ → H₂O. Sodium and sulfate ions are spectator ions: they are present before and after and do not change. Metal oxides and carbonates are also bases, but a carbonate also releases carbon dioxide, as in 2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂.",
        ],
        keyTerms: ["neutralisation", "salt", "spectator ions"],
        question: "Hydrochloric acid reacts with sodium hydroxide. What are the products?",
        choices: [
          c("Sodium chloride and water", true, "The acid gives chloride ions and the base gives sodium ions, so the salt is sodium chloride. The H⁺ and OH⁻ form water."),
          c("Sodium chloride and hydrogen", false, "Hydrogen gas is not made in this neutralisation. The H⁺ and OH⁻ form water."),
          c("Sodium oxide and water", false, "Sodium oxide is a base, not the salt formed with hydrochloric acid."),
          c("Chlorine and water", false, "Chlorine gas is not made here. The chloride ion stays in the salt."),
        ],
        why: "The acid gives chloride ions and the base gives sodium ions, so the salt is sodium chloride. The H⁺ and OH⁻ form water.",
        rule: "Neutralisation transfers a proton from an acid to a base, making a salt and water; the acid's anion names the salt.",
        quickGo: q("Sulfuric acid reacts with potassium hydroxide. What salt forms?", [
          c("Potassium sulfate", true, "Sulfuric acid gives sulfate ions, so the salt is potassium sulfate. The other product is water."),
          c("Potassium sulfide", false, "Sulfide comes from hydrogen sulfide, not sulfuric acid. Sulfuric acid gives sulfate."),
          c("Potassium sulfite", false, "Sulfite comes from sulfurous acid, not sulfuric acid."),
          c("Potassium hydrogen sulfate", false, "With a hydroxide base in the right ratio, the salt is potassium sulfate. Hydrogen sulfate would leave an acidic proton."),
        ]),
      },
      {
        heading: "Strong and concentrated are independent axes",
        paragraphs: [
          "Strong describes how completely an acid ionises in water. Hydrochloric and nitric acids are strong: essentially every molecule donates its proton. Ethanoic acid is weak: only a small fraction of its molecules ionise.",
          "Concentrated describes how much acid is dissolved per unit volume. It says nothing about the fraction that ionises. A solution can be strong and dilute, strong and concentrated, weak and dilute, or weak and concentrated.",
          "At the same concentration, the strong acid has more mobile ions, so its solution conducts electricity better and usually has a lower pH. A weak acid can be made more concentrated and become more acidic, but it is still weak.",
        ],
        keyTerms: ["strong acid", "weak acid", "concentrated"],
        question: "Which statement about a strong acid is correct?",
        choices: [
          c("It ionises completely in water", true, "Strength is the degree of ionisation. A strong acid ionises completely, but it can still be dilute."),
          c("It is always concentrated", false, "A strong acid can be dilute. Strength and concentration are independent."),
          c("It always has pH 0", false, "pH depends on concentration as well as strength. A dilute strong acid can have a higher pH."),
          c("It contains no H⁺ ions", false, "A strong acid releases H⁺ ions completely. It contains many H⁺ ions in solution."),
        ],
        why: "Strength is the degree of ionisation. A strong acid ionises completely, but it can still be dilute.",
        rule: "Strength is the degree of ionisation; concentration is the amount per litre. They are independent.",
        quickGo: q("A dilute solution of hydrochloric acid is compared with a concentrated solution of ethanoic acid. Which is true?", [
          c("The hydrochloric acid is strong but dilute; the ethanoic acid is weak but concentrated", true, "Hydrochloric acid ionises completely, so it is strong even when dilute. Ethanoic acid ionises only partly, so it is weak even when concentrated."),
          c("Both are strong", false, "Ethanoic acid is weak because only a small fraction of its molecules ionise."),
          c("Both are concentrated", false, "The hydrochloric acid solution is dilute. Concentration is about how much acid is dissolved per litre."),
          c("The ethanoic acid is strong", false, "Ethanoic acid is a weak acid. It ionises only partly in water."),
        ]),
      },
    ],
    summary: [
      "Can you explain why an acid is a proton donor and a base is a proton acceptor?",
      "Can you use the logarithmic pH scale to compare H⁺ concentrations?",
      "Can you name the salt formed when an acid reacts with a base?",
      "Can you explain why strong and concentrated are different?",
    ],
  },

  "covalent-bonding": {
    hook:
      "Two hydrogen atoms each have one electron. Separately, each is one electron short of a full first shell; together they share a pair, and each atom can count both electrons in that pair as its own. The result is H₂, a gas that boils at −253 °C even though the bond holding the two atoms together is extremely strong. The strength of the bond and the ease of boiling are not measuring the same thing.",
    why:
      "Covalent bonding is the main way non-metals combine: water, carbon dioxide, methane, ammonia, oxygen, nitrogen, plastics and the molecules of life are all held together by shared electron pairs. The model explains both what holds a molecule together and why many molecular substances melt easily or do not conduct.",
    sections: [
      {
        heading: "A covalent bond is a shared pair, not a transferred electron",
        paragraphs: [
          "A covalent bond forms when two atoms share a pair of electrons. The shared pair is attracted to both nuclei at once, and that attraction holds the atoms together. Neither atom loses an electron outright, so no positive and negative ions are produced.",
          "Hydrogen is the simplest case. Each hydrogen atom has one outer electron and needs two for a full first shell. If each atom contributes one electron to a shared pair, both atoms can count the pair as a full shell.",
          "The same counting rule is used across the second row of the periodic table: an atom shares enough pairs to reach eight outer electrons. Oxygen has six outer electrons and needs two; nitrogen has five and needs three; carbon has four and needs four; fluorine has seven and needs one.",
        ],
        keyTerms: ["covalent bond", "shared pair", "outer electron"],
        question: "What holds two hydrogen atoms together in H₂?",
        choices: [
          c("A shared pair of electrons attracted to both nuclei", true, "Each hydrogen contributes one electron to a shared pair. The pair is attracted to both nuclei, and neither atom becomes an ion."),
          c("A transfer of one electron from one atom to the other", false, "That is the ionic model. In H₂ the electrons are shared, not transferred."),
          c("A positive and a negative ion", false, "H₂ contains neutral atoms sharing electrons, not ions."),
          c("A magnetic force between the nuclei", false, "The attraction is electrostatic: the shared electrons are attracted to both positive nuclei."),
        ],
        why: "Each hydrogen contributes one electron to a shared pair. The pair is attracted to both nuclei, and neither atom becomes an ion.",
        rule: "A covalent bond is a shared pair of electrons attracted to both nuclei; it is not an electron transfer.",
        quickGo: q("How many covalent bonds does an oxygen atom usually form?", [
          c("Two", true, "Oxygen has six outer electrons and needs two more to reach eight, so it shares two pairs and forms two bonds."),
          c("One", false, "Oxygen needs two electrons to complete its outer shell, so it forms two bonds."),
          c("Three", false, "Nitrogen forms three bonds. Oxygen needs only two more electrons."),
          c("Four", false, "Carbon forms four bonds. Oxygen needs only two more electrons."),
        ]),
      },
      {
        heading: "Count the outer electrons to predict the bonds an atom forms",
        paragraphs: [
          "The number of covalent bonds an atom forms is usually the number of electrons it needs to complete its outer shell, not the number of electrons it already has. Carbon has four outer electrons and needs four more, so it forms four bonds. Nitrogen needs three, oxygen needs two, and fluorine needs one.",
          "In methane, CH₄, carbon forms four single bonds, one to each hydrogen. In ammonia, NH₃, nitrogen forms three single bonds and keeps one lone pair. In water, H₂O, oxygen forms two single bonds and keeps two lone pairs.",
          "In carbon dioxide, CO₂, carbon still forms four bonds in total, but they are arranged as two double bonds, one to each oxygen. In nitrogen, N₂, each nitrogen forms three bonds to the other, giving a triple bond.",
        ],
        keyTerms: ["single bond", "double bond", "triple bond", "lone pair"],
        question: "How many bonds does carbon form in carbon dioxide, CO₂?",
        choices: [
          c("Four bonds in total, as two double bonds", true, "Carbon needs four shared pairs. In CO₂ it shares two pairs with each oxygen, so there are two double bonds and four bonds in total."),
          c("Two bonds in total, as two single bonds", false, "Carbon needs four shared pairs. Two single bonds would give only two pairs."),
          c("Three bonds in total", false, "Carbon forms four bonds in total. In CO₂ they are two double bonds."),
          c("One double bond and one single bond", false, "Both C–O bonds in CO₂ are double bonds, so carbon has four bonds in total."),
        ],
        why: "Carbon needs four shared pairs. In CO₂ it shares two pairs with each oxygen, so there are two double bonds and four bonds in total.",
        rule: "An atom forms enough covalent bonds to complete its outer shell: carbon four, nitrogen three, oxygen two, hydrogen one.",
        quickGo: q("In ammonia, NH₃, how many bonds does nitrogen form?", [
          c("Three single bonds", true, "Nitrogen has five outer electrons and needs three more to reach eight, so it forms three single bonds and keeps one lone pair."),
          c("Two single bonds", false, "Nitrogen needs three more electrons to reach eight, so it forms three bonds."),
          c("Four single bonds", false, "Carbon forms four bonds. Nitrogen forms three and keeps a lone pair."),
          c("One triple bond", false, "A triple bond would use all three bonds with one atom. In NH₃ nitrogen bonds to three hydrogens."),
        ]),
      },
      {
        heading: "Bond order changes length and strength",
        paragraphs: [
          "A single bond is one shared pair, a double bond is two shared pairs, and a triple bond is three. The bond order counts the pairs, not the number of atoms joined. A double bond is one bond with order two, formed by two shared pairs between the same two atoms.",
          "For the same pair of atoms, increasing the bond order usually makes the bond shorter and stronger. The extra shared pairs add attraction between the nuclei and the electron density, so more energy is needed to break the bond.",
          "Nitrogen's N≡N bond is shorter and stronger than a typical N–N single bond, which is why nitrogen gas is so unreactive. Carbon dioxide's C=O bonds are shorter and stronger than a C–O single bond for the same reason.",
        ],
        keyTerms: ["bond order", "single bond", "double bond", "triple bond"],
        question: "Which bond is usually shortest and strongest between the same two atoms?",
        choices: [
          c("A triple bond", true, "More shared pairs pull the nuclei closer and need more energy to break, so a triple bond is shorter and stronger than a double or single bond."),
          c("A double bond", false, "A double bond is stronger than a single bond, but a triple bond has more shared pairs and is stronger still."),
          c("A single bond", false, "A single bond has the fewest shared pairs, so it is the longest and weakest of the three."),
          c("All three are the same length", false, "Bond order changes length and strength. More shared pairs make the bond shorter and stronger."),
        ],
        why: "More shared pairs pull the nuclei closer and need more energy to break, so a triple bond is shorter and stronger than a double or single bond.",
        rule: "For the same two atoms, a higher bond order means a shorter, stronger bond.",
        quickGo: q("Why is nitrogen gas, N₂, so unreactive?", [
          c("It has a strong triple bond", true, "N₂ has a triple bond, N≡N. The three shared pairs make the bond short and strong, so a lot of energy is needed to break it."),
          c("It has a weak single bond", false, "N₂ has a triple bond, not a single bond. The triple bond is strong."),
          c("It is a noble gas", false, "Nitrogen is in group 5, not group 0. It is unreactive because of its strong triple bond."),
          c("It has no covalent bonds", false, "N₂ has a covalent triple bond between its two nitrogen atoms."),
        ]),
      },
      {
        heading: "Simple molecular substances melt by overcoming forces between molecules",
        paragraphs: [
          "A simple molecular substance is made of discrete molecules. Inside each molecule, the atoms are held by strong covalent bonds. Between one molecule and the next, there are weaker attractions called intermolecular forces.",
          "When the substance melts or boils, the molecules gain enough energy to move past one another or escape from the liquid. The intermolecular forces are overcome, but the covalent bonds inside each molecule remain intact.",
          "This is why many simple molecular substances are gases or liquids at room temperature, and why solids such as iodine or sugar have relatively low melting points. Boiling water does not break the O–H covalent bonds; steam is still H₂O.",
        ],
        keyTerms: ["simple molecular substance", "intermolecular forces", "covalent bond"],
        question: "What is overcome when water boils?",
        choices: [
          c("The intermolecular forces between water molecules", true, "Boiling separates water molecules from one another. The O–H covalent bonds stay intact, so steam is still H₂O."),
          c("The O–H covalent bonds inside water molecules", false, "If the covalent bonds broke, steam would not be H₂O. Boiling only overcomes the forces between molecules."),
          c("The hydrogen atoms", false, "The hydrogen atoms stay bonded to oxygen in steam. The molecules separate from each other."),
          c("The oxygen atoms", false, "The oxygen atoms stay bonded to hydrogen in steam. The molecules separate from each other."),
        ],
        why: "Boiling separates water molecules from one another. The O–H covalent bonds stay intact, so steam is still H₂O.",
        rule: "Melting or boiling a simple molecular substance overcomes the weak intermolecular forces, not the strong covalent bonds inside the molecules.",
        quickGo: q("Why does a simple molecular substance not conduct electricity when solid or liquid?", [
          c("It has no free ions and no delocalised electrons", true, "The molecules are neutral, and the electrons are localised in covalent bonds and lone pairs. There are no mobile charge carriers."),
          c("It has no electrons", false, "It has electrons, but they are localised in covalent bonds and lone pairs, not free to move."),
          c("It has mobile ions", false, "Simple molecular substances contain neutral molecules, not mobile ions."),
          c("It has a giant lattice", false, "A simple molecular substance has separate molecules, not a giant lattice."),
        ]),
      },
      {
        heading: "Giant covalent structures are networks, not molecules",
        paragraphs: [
          "In a giant covalent structure, covalent bonds connect the atoms into a continuous network. There are no discrete molecules to separate. Diamond is the clearest example: each carbon atom is bonded to four others in a tetrahedral arrangement.",
          "Graphite is also a giant covalent structure, but each carbon is bonded to three others in a hexagonal layer, and the fourth outer electron is delocalised across the layer. The layers are held together by weak forces, so they can slide over one another. Diamond and graphite are allotropes of carbon: different structural forms of the same element.",
          "Diamond has no delocalised electrons and does not conduct electricity. Graphite conducts because its delocalised electrons can move along the layers. Silicon dioxide, SiO₂, is another giant covalent network with strong Si–O bonds throughout.",
        ],
        keyTerms: ["giant covalent structure", "delocalised electron", "allotropes"],
        question: "Why does graphite conduct electricity?",
        choices: [
          c("It has delocalised electrons that can move along the layers", true, "Each carbon in graphite uses three outer electrons in bonding, and the fourth is delocalised across the layer. Those electrons can move and carry charge."),
          c("It has mobile ions", false, "Graphite contains carbon atoms, not a lattice of carbon ions. Its charge carriers are delocalised electrons."),
          c("It has a giant ionic lattice", false, "Graphite is a giant covalent structure, not an ionic lattice."),
          c("It has no electrons", false, "Graphite has electrons, and one outer electron per carbon is delocalised and free to move."),
        ],
        why: "Each carbon in graphite uses three outer electrons in bonding, and the fourth is delocalised across the layer. Those electrons can move and carry charge.",
        rule: "Giant covalent structures are continuous networks; diamond is hard and non-conducting, while graphite is soft and conducts through delocalised electrons.",
        quickGo: q("Why is diamond so hard?", [
          c("Each carbon is bonded to four others in a rigid three-dimensional network", true, "Diamond is a giant covalent network. Every carbon is bonded to four others in three dimensions, so many strong covalent bonds must be broken to deform or melt it."),
          c("It has weak intermolecular forces", false, "Diamond has no separate molecules. It is a continuous network of strong covalent bonds."),
          c("It has mobile ions", false, "Diamond contains neutral carbon atoms in a covalent network, not mobile ions."),
          c("It is a simple molecule", false, "Diamond is a giant covalent network, not a simple molecule."),
        ]),
      },
    ],
    summary: [
      "Can you explain what a covalent bond is?",
      "Can you predict how many bonds carbon, nitrogen, oxygen and hydrogen form?",
      "Can you explain why a double bond is shorter and stronger than a single bond?",
      "Can you explain why simple molecular substances have low melting points?",
      "Can you compare diamond, graphite and silicon dioxide?",
    ],
  },

  "electrolysis": {
    hook:
      "A solid crystal of lead(II) bromide does not light a lamp in a circuit. Heat it until it melts, dip two carbon electrodes into the liquid, and the lamp lights while a silvery metal forms at one electrode and a brown vapour at the other. The power supply has not created charge; it has given mobile ions a direction to move in and a place to exchange electrons.",
    why:
      "Electrolysis is how aluminium is extracted, chlorine and sodium hydroxide are made from brine, metals are purified and objects are electroplated. It also exposes the difference between a charge carrier and a wire: electrons move through the metal circuit, but ions move through the electrolyte.",
    sections: [
      {
        heading: "Electrolysis is forced redox, and it needs mobile ions",
        paragraphs: [
          "Electrolysis is the decomposition of an ionic compound by passing a direct current through it. The compound must contain ions that can move. In a solid ionic lattice the ions vibrate but stay in place, so there is no flow of charge through the solid.",
          "When the compound is melted, the lattice breaks down and the ions become mobile. When it dissolves in water, the ions separate and are surrounded by water molecules, so the solution also contains mobile ions.",
          "The power supply does work on the ions. At one electrode, electrons are supplied to positive ions so that they are reduced; at the other, electrons are removed from negative ions so that they are oxidised. Reduction is gain of electrons and oxidation is loss of electrons.",
        ],
        keyTerms: ["electrolysis", "ionic compound", "mobile ions", "reduction", "oxidation"],
        question: "Why can a molten ionic compound be electrolysed but a solid one cannot?",
        choices: [
          c("Its ions are free to move when molten", true, "Electrolysis needs mobile charge carriers. In a solid lattice the ions are fixed in place; melting frees them to move to the electrodes."),
          c("It contains more ions when molten", false, "Melting does not create more ions. It frees the ions already present to move."),
          c("It has free electrons when molten", false, "The charge carriers in a molten ionic compound are ions, not free electrons."),
          c("It becomes covalent when molten", false, "Melting breaks the lattice but the compound remains ionic. The ions become mobile."),
        ],
        why: "Electrolysis needs mobile charge carriers. In a solid lattice the ions are fixed in place; melting frees them to move to the electrodes.",
        rule: "Electrolysis needs mobile ions; a solid ionic lattice cannot be electrolysed because its ions cannot move.",
        quickGo: q("Which substance can be electrolysed?", [
          c("Molten sodium chloride", true, "Molten sodium chloride contains mobile Na⁺ and Cl⁻ ions. Solid sodium chloride has ions fixed in a lattice, and pure water has too few ions to conduct well."),
          c("Solid sodium chloride", false, "In a solid ionic lattice the ions are fixed in place and cannot move to the electrodes."),
          c("Solid copper", false, "Copper is a metal. It conducts through delocalised electrons, not mobile ions, so it is not an electrolyte."),
          c("Pure water", false, "Pure water has very few ions, so it does not conduct enough for electrolysis."),
        ]),
      },
      {
        heading: "The electrode names are not the charge signs",
        paragraphs: [
          "In an electrolytic cell, the cathode is the negative electrode and the anode is the positive electrode. Positive ions (cations) are attracted to the negative cathode, where they gain electrons and are reduced.",
          "Negative ions (anions) are attracted to the positive anode, where they lose electrons and are oxidised. The names can mislead: a cation goes to the cathode, and an anion goes to the anode.",
          "A half-equation shows the electron transfer at one electrode. For molten sodium chloride, the cathode reaction is Na⁺ + e⁻ → Na and the anode reaction is 2Cl⁻ → Cl₂ + 2e⁻. The electrons gained at the cathode must equal the electrons lost at the anode.",
        ],
        keyTerms: ["cathode", "anode", "cation", "anion", "half-equation"],
        question: "At which electrode are positive ions reduced?",
        choices: [
          c("The cathode, which is negative", true, "Positive ions are attracted to the negative cathode. There they gain electrons and are reduced."),
          c("The anode, which is positive", false, "Positive ions are repelled by the positive anode. They go to the negative cathode."),
          c("The cathode, which is positive", false, "The cathode is the negative electrode in an electrolytic cell."),
          c("The anode, which is negative", false, "The anode is the positive electrode in an electrolytic cell."),
        ],
        why: "Positive ions are attracted to the negative cathode. There they gain electrons and are reduced.",
        rule: "The cathode is negative and reduces cations; the anode is positive and oxidises anions.",
        quickGo: q("In the electrolysis of molten sodium chloride, what forms at the anode?", [
          c("Chlorine gas", true, "Chloride ions are attracted to the positive anode, where they lose electrons: 2Cl⁻ → Cl₂ + 2e⁻. Chlorine gas forms."),
          c("Sodium metal", false, "Sodium ions are positive, so they go to the negative cathode. Sodium metal forms there."),
          c("Hydrogen gas", false, "There is no water in molten sodium chloride, so hydrogen does not form."),
          c("Oxygen gas", false, "There is no water or oxide in molten sodium chloride, so oxygen does not form."),
        ]),
      },
      {
        heading: "Molten compounds have only one source of ions",
        paragraphs: [
          "A molten binary compound contains only the cations and anions of that compound. There is no water to compete. Molten lead(II) bromide contains Pb²⁺ and Br⁻ ions.",
          "At the cathode, Pb²⁺ + 2e⁻ → Pb, so lead metal forms. At the anode, 2Br⁻ → Br₂ + 2e⁻, so bromine vapour forms. The observations match the equations: a silvery metal at the cathode and a brown vapour at the anode.",
          "Aluminium is extracted from molten aluminium oxide. Al₂O₃ contains Al³⁺ and O²⁻ ions. At the cathode, Al³⁺ + 3e⁻ → Al; at the anode, 2O²⁻ → O₂ + 4e⁻. The industrial cell dissolves the alumina in molten cryolite to lower the operating temperature.",
        ],
        keyTerms: ["molten", "cryolite"],
        question: "What forms at the cathode when molten lead(II) bromide is electrolysed?",
        choices: [
          c("Lead metal", true, "Pb²⁺ ions are attracted to the negative cathode, where they gain two electrons: Pb²⁺ + 2e⁻ → Pb. Lead metal forms."),
          c("Bromine vapour", false, "Bromide ions are negative, so they go to the positive anode. Bromine vapour forms there."),
          c("Hydrogen gas", false, "There is no water in molten lead(II) bromide, so hydrogen does not form."),
          c("Oxygen gas", false, "There is no water or oxide in molten lead(II) bromide, so oxygen does not form."),
        ],
        why: "Pb²⁺ ions are attracted to the negative cathode, where they gain two electrons: Pb²⁺ + 2e⁻ → Pb. Lead metal forms.",
        rule: "A molten binary compound gives the metal at the cathode and the non-metal at the anode, because there is no water to compete.",
        quickGo: q("What forms at the anode when molten aluminium oxide is electrolysed?", [
          c("Oxygen gas", true, "O²⁻ ions are attracted to the positive anode, where they lose electrons: 2O²⁻ → O₂ + 4e⁻. Oxygen gas forms."),
          c("Aluminium metal", false, "Aluminium ions are positive, so they go to the negative cathode. Aluminium metal forms there."),
          c("Hydrogen gas", false, "There is no water in molten aluminium oxide, so hydrogen does not form."),
          c("Chlorine gas", false, "There is no chloride in molten aluminium oxide, so chlorine does not form."),
        ]),
      },
      {
        heading: "In water, the products are a competition",
        paragraphs: [
          "Water supplies a small concentration of H⁺ and OH⁻ ions through self-ionisation. In an aqueous solution, those ions compete with the ions from the dissolved salt.",
          "At the cathode, a metal ion and H⁺ compete for electrons. A very reactive metal such as sodium, magnesium or aluminium remains in solution, and hydrogen is produced from water instead. A less reactive metal such as copper or silver is deposited as the metal. The order you need is the reactivity series.",
          "At the anode, halide ions compete with OH⁻ ions. In concentrated brine, chloride ions are discharged and chlorine forms. In dilute sodium chloride solution, the hydroxide ions are discharged instead and oxygen forms.",
        ],
        keyTerms: ["aqueous solution", "reactivity series", "brine"],
        question: "Why does aqueous sodium chloride give hydrogen at the cathode instead of sodium?",
        choices: [
          c("Sodium is very reactive, so H⁺ from water is reduced instead", true, "Sodium is high in the reactivity series, so its ions are not reduced from water. H⁺ from water gains electrons and hydrogen forms."),
          c("Sodium ions are not present", false, "Sodium ions are present in the solution. They are not discharged because sodium is very reactive."),
          c("Hydrogen is more reactive than sodium", false, "Sodium is above hydrogen in the reactivity series, so sodium is more reactive."),
          c("Water has no ions", false, "Water self-ionises to give a small concentration of H⁺ and OH⁻ ions."),
        ],
        why: "Sodium is high in the reactivity series, so its ions are not reduced from water. H⁺ from water gains electrons and hydrogen forms.",
        rule: "In aqueous solutions, water's H⁺ and OH⁻ ions compete with the salt's ions, so the products depend on reactivity and concentration.",
        quickGo: q("What forms at the anode when concentrated brine is electrolysed?", [
          c("Chlorine gas", true, "In concentrated brine, chloride ions are discharged at the anode: 2Cl⁻ → Cl₂ + 2e⁻. Chlorine gas forms."),
          c("Oxygen gas", false, "Oxygen forms from OH⁻ in dilute solution. In concentrated brine, chloride is discharged instead."),
          c("Hydrogen gas", false, "Hydrogen forms at the cathode, not the anode."),
          c("Sodium metal", false, "Sodium metal does not form in aqueous solution. Hydrogen forms at the cathode instead."),
        ]),
      },
      {
        heading: "Charge, current and the industrial cell",
        paragraphs: [
          "The amount of product depends on the charge that passes, not only on the current. Charge is current multiplied by time: Q = I × t, with current in amperes, time in seconds and charge in coulombs. A current of 2.0 A for 300 s passes 600 C.",
          "The charge alone does not give the mass directly, because different ions need different numbers of electrons. Copper(II) needs two electrons per atom, silver needs one and aluminium needs three. The same charge therefore deposits different amounts of different metals.",
          "Industrial cells separate the products so that they do not react back together. A membrane cell for brine keeps chlorine produced at the anode away from hydrogen and sodium hydroxide at the cathode.",
        ],
        keyTerms: ["charge", "current", "coulomb"],
        question: "A current of 2.0 A flows for 300 s. How much charge passes?",
        choices: [
          c("600 C", true, "Charge = current × time = 2.0 A × 300 s = 600 C."),
          c("150 C", false, "That divides 300 by 2.0. Charge is current multiplied by time."),
          c("302 C", false, "That adds the numbers. Charge is current multiplied by time."),
          c("0.0067 C", false, "That divides 2.0 by 300. Charge is current multiplied by time."),
        ],
        why: "Charge = current × time = 2.0 A × 300 s = 600 C.",
        rule: "Charge is current multiplied by time, and the amount of product depends on the charge and the number of electrons each ion needs.",
        quickGo: q("A current of 3.0 A flows for 200 s. How much charge passes?", [
          c("600 C", true, "Charge = current × time = 3.0 A × 200 s = 600 C."),
          c("203 C", false, "That adds the numbers. Charge is current multiplied by time."),
          c("66.7 C", false, "That divides 200 by 3.0. Charge is current multiplied by time."),
          c("0.015 C", false, "That divides 3.0 by 200. Charge is current multiplied by time."),
        ]),
        formula: {
          notation: "Q = I × t",
          meaning: "Q is charge in coulombs, I is current in amperes and t is time in seconds.",
          example: "2.0 A × 300 s = 600 C.",
        },
      },
    ],
    summary: [
      "Can you explain why electrolysis needs mobile ions?",
      "Can you name the cathode and anode and say which ions go to each?",
      "Can you predict the products of electrolysing a molten compound?",
      "Can you explain why water changes the products in aqueous electrolysis?",
      "Can you use Q = I × t to find the charge?",
    ],
  },
};
