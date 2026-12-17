import type { TaughtChoice, TaughtQuickGo } from "../../lesson-contract";
import type { TaughtLesson } from "./physics-taught";

const c = (text: string, correct: boolean, why: string): TaughtChoice => ({ text, correct, why });
const q = (prompt: string, choices: readonly TaughtChoice[], why = ""): TaughtQuickGo => ({ prompt, choices, why });

export const BIOLOGY_TAUGHT: Record<string, TaughtLesson> = {
  photosynthesis: {
    hook:
      "A potato sits in a dark cupboard for a month. It grows a pale, thin shoot. The same potato on a windowsill grows a short, green shoot. The potato had the same stored energy in both places. In the cupboard it had no light.",
    why:
      "Photosynthesis turns light energy into the chemical energy in glucose. Everything a plant builds starts there. Every food chain starts there too. But a plant is not a solar panel that runs only in light. It also respires, all the time, in every cell. The balance between those two rates explains the leaf's gas exchange.",
    sections: [
      {
        heading: "The reaction, and where it happens",
        paragraphs: [
          "Photosynthesis takes in carbon dioxide and water. It uses energy from light. It builds glucose and releases oxygen. The word equation says all of this in one line: carbon dioxide plus water gives glucose plus oxygen.",
          "The balanced symbol equation uses six of each: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. The reaction happens inside chloroplasts. A chloroplast holds chlorophyll, the green pigment that absorbs light.",
          "A root cell has no chloroplasts, so a root cannot make its own sugar. Roots depend on the leaves above them. Oxygen leaves the plant as a gas, and the oxygen comes from splitting water, not from carbon dioxide.",
        ],
        keyTerms: ["photosynthesis", "chloroplast", "chlorophyll", "glucose"],
        question: "Where does photosynthesis happen?",
        choices: [
          c("In chloroplasts", true, "Chloroplasts hold chlorophyll, the green pigment that absorbs light. The reactions of photosynthesis happen there."),
          c("In mitochondria", false, "Mitochondria release energy from glucose during respiration. Photosynthesis happens in chloroplasts."),
          c("In the nucleus", false, "The nucleus holds genetic instructions. Photosynthesis happens in chloroplasts."),
          c("In the cell wall", false, "The cell wall gives the cell strength. Photosynthesis happens in chloroplasts."),
        ],
        why: "Chloroplasts hold chlorophyll, the green pigment that absorbs light. The reactions of photosynthesis happen there.",
        rule: "Photosynthesis uses light energy to build glucose from carbon dioxide and water inside chloroplasts, releasing oxygen.",
        quickGo: q("A root cell has no chloroplasts. What does that mean?", [
          c("The root cannot make its own sugar", true, "Without chloroplasts, a root cell cannot photosynthesise. It depends on sugar made in the leaves and transported down."),
          c("The root cannot respire", false, "Root cells still respire. They use sugar made in the leaves."),
          c("The root cannot absorb water", false, "Root hair cells absorb water by osmosis. They do not need chloroplasts for that."),
          c("The root cannot store starch", false, "Roots can store starch made from sugar transported from the leaves."),
        ]),
        formula: {
          notation: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
          meaning: "Carbon dioxide and water react using light energy to make glucose and oxygen. C is carbon, H is hydrogen and O is oxygen.",
          example: "Six carbon dioxide molecules and six water molecules give one glucose molecule and six oxygen molecules.",
        },
      },
      {
        heading: "The slowest factor sets the rate",
        paragraphs: [
          "More light usually raises the rate of photosynthesis. The rise does not continue forever. On a graph of rate against light intensity, the line climbs while light is limiting, then flattens out.",
          "On the flat part, light is no longer limiting. Carbon dioxide concentration or temperature has taken over. The factor in shortest supply is the limiting factor, and only that factor can raise the rate now.",
          "Carbon dioxide works in much the same way as light: raising it raises the rate until the line levels off. Temperature behaves differently. Warmth speeds up the enzyme reactions, but past an optimum the enzymes denature and the rate falls sharply.",
        ],
        keyTerms: ["limiting factor", "denature", "optimum"],
        question: "A light-intensity graph flattens out. What does the plateau mean?",
        choices: [
          c("Another factor is now limiting the rate", true, "A plateau is a rate that stopped rising, not a rate at zero. Something else, such as carbon dioxide or temperature, now sets the rate."),
          c("Photosynthesis has stopped", false, "A plateau is a rate that stopped rising, not a rate at zero. Photosynthesis still happens."),
          c("Light is still the limiting factor", false, "If light were still limiting, more light would still raise the rate. On the plateau, another factor has taken over."),
          c("The plant has run out of chlorophyll", false, "The plant still has chlorophyll. The plateau means another factor is limiting the rate."),
        ],
        why: "A plateau is a rate that stopped rising, not a rate at zero. Something else, such as carbon dioxide or temperature, now sets the rate.",
        rule: "The factor in shortest supply limits the rate; a plateau means a different factor has taken over.",
        quickGo: q("Why does the rate of photosynthesis fall sharply above the optimum temperature?", [
          c("The enzymes denature and lose their shape", true, "Above the optimum, the extra heat breaks the weak bonds holding the enzyme's shape. The active site warps and the enzyme stops working."),
          c("The plant runs out of light", false, "Light is not the cause. The fall is caused by heat damaging the enzymes."),
          c("The chloroplasts disappear", false, "The chloroplasts are still there, but the enzymes inside them have lost their shape."),
          c("Carbon dioxide stops diffusing", false, "Carbon dioxide still diffuses. The enzymes cannot use it because they have denatured."),
        ]),
      },
      {
        heading: "Plants respire too, all the time",
        paragraphs: [
          "Respiration releases energy from glucose. It happens in every living cell, in the dark and in the light. Photosynthesis needs chlorophyll and light, so a leaf in daylight runs both processes at once.",
          "At night the leaf only respires. Both processes use the same two gases, in opposite directions. The direction of gas exchange follows from the two rates.",
          "In the dark, oxygen goes in and carbon dioxide goes out. In bright light, photosynthesis is usually faster, so carbon dioxide goes in and oxygen goes out. At the compensation point the two rates are equal, and there is no net exchange of gas.",
        ],
        keyTerms: ["respiration", "compensation point", "net exchange"],
        question: "Why does a leaf take in oxygen at night?",
        choices: [
          c("It is respiring and not photosynthesising", true, "At night there is no light, so photosynthesis stops. Respiration continues in every living cell, using oxygen and releasing carbon dioxide."),
          c("It is photosynthesising faster than it respires", false, "At night there is no light, so photosynthesis cannot happen."),
          c("It has stopped respiring", false, "Respiration never stops in a living cell. It continues day and night."),
          c("It is making glucose from oxygen", false, "Photosynthesis makes glucose from carbon dioxide and water, not from oxygen."),
        ],
        why: "At night there is no light, so photosynthesis stops. Respiration continues in every living cell, using oxygen and releasing carbon dioxide.",
        rule: "Plants respire all the time; gas exchange is the net of photosynthesis and respiration.",
        quickGo: q("At the compensation point, what is true?", [
          c("Photosynthesis and respiration are equal, so there is no net gas exchange", true, "At the compensation point the two rates are equal. The gases produced by one process are used by the other, so there is no net exchange."),
          c("Photosynthesis has stopped", false, "Photosynthesis is still happening. It is equal to respiration, not stopped."),
          c("Respiration has stopped", false, "Respiration never stops in a living cell. It is equal to photosynthesis at this point."),
          c("The plant is not alive", false, "The plant is alive. The two processes are balanced."),
        ]),
      },
      {
        heading: "Test the claim, do not just state it",
        paragraphs: [
          "Pondweed in water gives off oxygen bubbles. Move the lamp further away and fewer bubbles come. Plot rate against distance and the curve falls.",
          "Bubbles are only a proxy for the rate. They count one product of photosynthesis. That count means something only if nothing else changes. Temperature, carbon dioxide and plant health must stay constant.",
          "Repeat each count, and let the plant rest between readings. A claim about a limiting factor is a claim about a fair test: change one factor, hold the rest, and find where the rate stops responding. Without that control, a change in rate could have the wrong cause.",
        ],
        keyTerms: ["fair test", "control"],
        question: "Why must temperature be kept constant when testing light intensity?",
        choices: [
          c("So temperature does not affect the rate and confuse the result", true, "Temperature also affects the rate. If it changes while light changes, you cannot tell which factor caused the change. That is why it must be controlled."),
          c("Because temperature stops photosynthesis", false, "Temperature does not stop photosynthesis at normal room temperature. It affects the rate, which is why it must be controlled."),
          c("Because bubbles are made of heat", false, "Bubbles are oxygen gas, not heat."),
          c("Because light cannot shine in warm water", false, "Light shines through warm water. Temperature is controlled to keep the test fair."),
        ],
        why: "Temperature also affects the rate. If it changes while light changes, you cannot tell which factor caused the change. That is why it must be controlled.",
        rule: "A fair test changes one factor and holds the others constant, so the result can be linked to the factor changed.",
        quickGo: q("Why is counting oxygen bubbles a proxy for the rate of photosynthesis?", [
          c("Oxygen is a product, so more bubbles per minute means a faster rate", true, "Oxygen is released by photosynthesis. Counting bubbles per minute gives a measure of how fast the reaction is happening, provided other factors are controlled."),
          c("Bubbles show the plant is respiring", false, "Respiration uses oxygen. The bubbles are oxygen released by photosynthesis."),
          c("Bubbles measure the light intensity", false, "Bubbles measure the rate of photosynthesis, not the light intensity directly."),
          c("Bubbles are made of carbon dioxide", false, "The bubbles are oxygen, a product of photosynthesis."),
        ]),
      },
    ],
    summary: [
      "Can you describe the photosynthesis reaction and where it happens?",
      "Can you explain what a limiting factor is?",
      "Can you explain why plants respire all the time?",
      "Can you describe a fair test for the rate of photosynthesis?",
    ],
  },

  cells: {
    hook:
      "Break the surface of your skin. The gap closes within days. Nothing is added from outside. The cells at the edge of the cut divide and fill the space. A cell can do this because it is a workshop that can copy itself. A cut on a plant stem heals in the same way.",
    why:
      "A cell is the smallest unit that can carry out all the processes of life. It takes in material. It releases energy. It builds molecules. It copies its own instructions. Almost every question in biology asks what a cell is doing. That is why the parts inside it matter.",
    sections: [
      {
        heading: "A cell is a boundary around a chemical workshop",
        paragraphs: [
          "Every cell is wrapped in a membrane. A membrane is a thin layer that separates the inside from the outside and controls what passes through. Without that control, the cell could not take in glucose or oxygen or remove waste.",
          "Inside the membrane is the cytoplasm, a watery solution where most of the cell's reactions happen. The cytoplasm also holds the genetic material, which carries the instructions for building and running the cell.",
          "Each part inside a cell with its own job is called an organelle. Animal cells keep their genetic material inside a nucleus and contain mitochondria, where energy is released from glucose during respiration.",
        ],
        keyTerms: ["membrane", "cytoplasm", "organelle", "nucleus", "mitochondria"],
        question: "What is the job of the cell membrane?",
        choices: [
          c("It controls what enters and leaves the cell", true, "The membrane is a thin boundary that controls what passes through. It lets in glucose and oxygen and lets out waste."),
          c("It releases energy from glucose", false, "Mitochondria release energy from glucose. The membrane controls what enters and leaves."),
          c("It holds the genetic material", false, "The nucleus holds the genetic material. The membrane controls what enters and leaves."),
          c("It makes proteins", false, "Ribosomes make proteins. The membrane controls what enters and leaves."),
        ],
        why: "The membrane is a thin boundary that controls what passes through. It lets in glucose and oxygen and lets out waste.",
        rule: "A cell is a membrane-bound unit where life's reactions happen; each organelle has a job.",
        quickGo: q("Where is energy released from glucose in an animal cell?", [
          c("In the mitochondria", true, "Mitochondria are the organelles where respiration releases energy from glucose."),
          c("In the nucleus", false, "The nucleus holds genetic instructions. Mitochondria release energy from glucose."),
          c("In the cell membrane", false, "The membrane controls what enters and leaves. Mitochondria release energy from glucose."),
          c("In the cytoplasm only", false, "Some respiration happens in the cytoplasm, but mitochondria are the main places where energy is released from glucose."),
        ]),
      },
      {
        heading: "Plant cells add three structures, each for a reason",
        paragraphs: [
          "A plant cell has a cell wall outside its membrane. The wall is made of cellulose, a strong material that lets a plant stand up without bones. The membrane is still there, inside the wall, and still controls what enters.",
          "When a plant cell takes in water, the vacuole swells. It pushes the membrane against the wall. That pressure keeps a soft stem firm instead of floppy.",
          "Chloroplasts hold chlorophyll, the green pigment that takes in light for photosynthesis. A root cell has no chloroplasts because no light reaches it underground. The permanent vacuole stores water and dissolved substances.",
        ],
        keyTerms: ["cell wall", "cellulose", "vacuole", "chloroplast", "chlorophyll"],
        question: "Why does a plant cell have a cell wall?",
        choices: [
          c("It is made of cellulose and gives the cell strength and support", true, "The cell wall is a strong outer layer of cellulose. It supports the cell and lets the plant stand upright. The membrane inside it controls what enters."),
          c("It controls what enters and leaves the cell", false, "The membrane controls what enters and leaves. The cell wall gives strength and support."),
          c("It holds the genetic material", false, "The nucleus holds the genetic material. The cell wall gives strength and support."),
          c("It absorbs light for photosynthesis", false, "Chloroplasts absorb light. The cell wall gives strength and support."),
        ],
        why: "The cell wall is a strong outer layer of cellulose. It supports the cell and lets the plant stand upright. The membrane inside it controls what enters.",
        rule: "Plant cells add a cellulose cell wall, chloroplasts and a permanent vacuole, each solving a problem a plant faces.",
        quickGo: q("Why does a root cell have no chloroplasts?", [
          c("No light reaches it underground, so it cannot photosynthesise", true, "Chloroplasts absorb light for photosynthesis. Underground there is no light, so a root cell has none and depends on sugar made in the leaves."),
          c("Roots do not need energy", false, "Root cells still respire and need energy. They get sugar from the leaves."),
          c("Roots have no nucleus", false, "Root cells have a nucleus. They lack chloroplasts because there is no light underground."),
          c("Roots are animal cells", false, "Roots are plant cells. They lack chloroplasts because there is no light underground."),
        ]),
      },
      {
        heading: "Specialisation is a shape doing a job",
        paragraphs: [
          "Most cells in a large organism are specialised. That means their shape and their parts suit one task. A red blood cell has a dent on each side, a biconcave shape that gives a large surface for its volume so oxygen can be taken up and released quickly.",
          "A red blood cell also loses its nucleus as it matures, leaving more room for haemoglobin, the pigment that carries oxygen. Without a nucleus it cannot divide or repair itself, so it lives for about four months.",
          "A root hair cell has a long, thin extension into the soil, which raises its surface area so water and mineral ions cross the membrane faster. A sperm cell has a tail and many mitochondria for movement. A nerve cell is long so one cell can carry a signal a long way.",
        ],
        keyTerms: ["specialised", "biconcave", "haemoglobin", "surface area"],
        question: "Why does a red blood cell lose its nucleus?",
        choices: [
          c("To make more room for haemoglobin", true, "Losing the nucleus leaves more space for haemoglobin, which carries oxygen. The trade-off is that the cell cannot divide or repair itself."),
          c("To help it divide faster", false, "Without a nucleus the cell cannot divide at all. It loses the nucleus to make room for haemoglobin."),
          c("To make it larger", false, "Losing the nucleus does not make the cell larger. It makes room for more haemoglobin."),
          c("To help it photosynthesise", false, "Red blood cells are animal cells and do not photosynthesise."),
        ],
        why: "Losing the nucleus leaves more space for haemoglobin, which carries oxygen. The trade-off is that the cell cannot divide or repair itself.",
        rule: "A specialised cell is shaped for one job; its shape is evidence of that job.",
        quickGo: q("How does a root hair cell's long extension help it?", [
          c("It increases surface area so water and ions are absorbed faster", true, "The long, thin extension gives a large surface area touching the soil. Water and mineral ions cross the membrane faster."),
          c("It helps the cell move through the soil", false, "Root hair cells do not move. The extension adds surface area for absorption."),
          c("It stores starch for the plant", false, "The extension is for absorption. Starch is stored elsewhere in the plant."),
          c("It carries oxygen around the plant", false, "Root hair cells absorb water and ions. They do not carry oxygen."),
        ]),
      },
      {
        heading: "Why cells stay small",
        paragraphs: [
          "As a cell grows, its volume rises much faster than its surface area. Volume grows with the cube of a length, while area grows with the square of a length. A cell that doubles in width has eight times the volume but only four times the membrane.",
          "Oxygen and glucose enter through the membrane, and waste leaves the same way. A large cell cannot supply its interior fast enough. A better membrane would not fix that.",
          "So a large organism is built from many small cells. Cells that need a fast exchange are shaped to add surface: flattened, elongated or folded. A root hair cell gains surface without gaining much volume, and the lining of the small intestine has finger-like projections.",
        ],
        keyTerms: ["surface area", "volume", "exchange"],
        question: "Why does a cell's volume grow faster than its surface area?",
        choices: [
          c("Volume grows with the cube of a length, area with the square", true, "If a cell doubles in width, its volume is multiplied by 2 × 2 × 2 = 8, while its surface area is multiplied by 2 × 2 = 4."),
          c("Volume grows with the square, area with the cube", false, "It is the other way round. Volume grows with the cube and area with the square."),
          c("They grow at the same rate", false, "They do not. Volume grows with the cube of a length and area with the square, so volume rises faster."),
          c("Area grows only when the cell divides", false, "Area grows as the cell grows. It just grows more slowly than volume."),
        ],
        why: "If a cell doubles in width, its volume is multiplied by 2 × 2 × 2 = 8, while its surface area is multiplied by 2 × 2 = 4.",
        rule: "Cells stay small because surface area grows more slowly than volume, which limits exchange.",
        quickGo: q("Why is the lining of the small intestine folded into finger-like projections?", [
          c("To increase surface area for faster absorption", true, "The projections add surface area without adding much volume. That lets nutrients be absorbed faster."),
          c("To make the intestine smaller", false, "The projections increase surface area, not reduce the size of the intestine."),
          c("To store more water", false, "The projections are for absorption of nutrients, not water storage."),
          c("To reduce the number of cells", false, "The projections are made of cells and increase the surface area for absorption."),
        ]),
      },
    ],
    summary: [
      "Can you describe the parts of an animal cell and their jobs?",
      "Can you explain the extra structures in a plant cell?",
      "Can you explain how a specialised cell's shape suits its job?",
      "Can you explain why cells stay small?",
    ],
  },

  enzymes: {
    hook:
      "Pour hydrogen peroxide on a cut and it fizzes; pour the same liquid on a table and almost nothing happens. The difference is not the liquid. Blood and potato cells contain catalase, an enzyme that breaks hydrogen peroxide into water and oxygen fast enough for the bubbles to be visible. The enzyme was already there before the liquid arrived.",
    why:
      "An enzyme is a protein whose folded shape includes a small pocket called the active site. The substrate fits that pocket, and holding it there makes the reaction happen far faster than it would in solution alone. The enzyme is not used up, so one molecule can catalyse many reactions. Almost every question about enzymes is really a question about shape.",
    sections: [
      {
        heading: "A catalyst lowers the hill without changing the destination",
        paragraphs: [
          "Cells need some reactions to happen fast. Without help, many of them would run far too slowly. An enzyme gives the reaction a lower activation energy. Activation energy is the energy barrier that molecules must pass before they react.",
          "The enzyme does not change the products. It does not make an impossible reaction happen. It makes a possible reaction happen quickly.",
          "The enzyme is unchanged at the end of the reaction. One molecule can therefore process a large amount of substrate. The enzyme binds the substrate for a short time, and when the products leave, the active site is free again.",
        ],
        keyTerms: ["enzyme", "activation energy", "substrate", "active site"],
        question: "What does an enzyme do to a reaction?",
        choices: [
          c("It lowers the activation energy", true, "An enzyme lowers the energy barrier, so the reaction happens faster. It does not change the products and is not used up."),
          c("It changes the products", false, "An enzyme does not change the products. It only makes the reaction happen faster."),
          c("It makes an impossible reaction happen", false, "An enzyme cannot make an impossible reaction happen. It speeds up a possible one."),
          c("It is used up in the reaction", false, "An enzyme is unchanged at the end of the reaction and can be used again."),
        ],
        why: "An enzyme lowers the energy barrier, so the reaction happens faster. It does not change the products and is not used up.",
        rule: "An enzyme is a protein catalyst that speeds up a reaction by lowering its activation energy without being used up.",
        quickGo: q("Why can one enzyme molecule catalyse many reactions?", [
          c("It is unchanged and its active site is free again after each reaction", true, "The enzyme is released unchanged after each reaction. Its active site is free to bind another substrate molecule."),
          c("It is used up and replaced each time", false, "The enzyme is not used up. It is released unchanged after each reaction."),
          c("It becomes a substrate", false, "The enzyme is not converted into substrate. It stays an enzyme."),
          c("It is a fuel that burns", false, "An enzyme is a catalyst, not a fuel. It is not consumed."),
        ]),
      },
      {
        heading: "The active site is a shape, not a slot",
        paragraphs: [
          "The active site is a small pocket on the enzyme's surface. Its shape and its charges match one substrate, or a few very similar ones. The substrate binds there and forms an enzyme-substrate complex.",
          "The reaction happens while the substrate is held. A molecule with a different shape cannot make the same contacts. It does not bind, so it is not converted. That is what enzyme specificity means.",
          "The fit is often called lock and key, but the lock is flexible. When the substrate binds, the active site adjusts a little around it. This is called induced fit. The shape is held by bonds between parts of the protein chain, and anything that breaks those bonds changes the active site.",
        ],
        keyTerms: ["active site", "enzyme-substrate complex", "specificity", "induced fit"],
        question: "Why does an enzyme usually act on only one substrate?",
        choices: [
          c("Its active site shape and charges match only that substrate", true, "The active site is complementary to one substrate. A different shape cannot make the same contacts, so it does not bind."),
          c("It runs out of energy", false, "Enzymes do not use up energy in this way. They are specific because of the active site's shape."),
          c("It is used up after one reaction", false, "The enzyme is not used up. It is specific because its active site matches only one substrate."),
          c("It has no active site", false, "An enzyme has an active site. Its shape and charges make the enzyme specific."),
        ],
        why: "The active site is complementary to one substrate. A different shape cannot make the same contacts, so it does not bind.",
        rule: "An enzyme is specific because its active site's shape and charges match only its substrate.",
        quickGo: q("What is induced fit?", [
          c("The active site adjusts slightly around the substrate when it binds", true, "The active site is flexible. When the substrate binds, the pocket adjusts a little around it, which helps the reaction happen."),
          c("The substrate changes into the enzyme", false, "The substrate is converted into products. The enzyme is not changed into substrate."),
          c("The enzyme is destroyed by the substrate", false, "The enzyme is not destroyed. It is released unchanged after the reaction."),
          c("The active site stays completely rigid", false, "The active site is flexible. It adjusts slightly around the substrate when it binds."),
        ]),
      },
      {
        heading: "Temperature raises collisions, then destroys the shape",
        paragraphs: [
          "At low temperatures, enzyme and substrate molecules move slowly. They collide rarely, so the rate is low. Warming the mixture gives the molecules more kinetic energy, so collisions become more frequent and more energetic, and the rate rises.",
          "For a human enzyme this continues up to about 37 °C. That is the optimum temperature, where the rate is highest. Above the optimum, the extra energy breaks the weak bonds that hold the protein's folded shape.",
          "The active site warps, so the substrate no longer fits, and the rate falls sharply. This is denaturation. The enzyme is not digested or used up; it has changed shape. For most enzymes that change is permanent, and cooling does not restore activity.",
        ],
        keyTerms: ["optimum temperature", "denaturation", "kinetic energy"],
        question: "Why does the rate of an enzyme reaction rise as temperature increases from 10 °C to 37 °C?",
        choices: [
          c("Molecules collide more often and with more energy", true, "Warmth gives molecules more kinetic energy. They move faster, collide more often and with more energy, so the rate rises."),
          c("The enzyme is denatured", false, "Denaturation happens above the optimum and lowers the rate. Between 10 °C and 37 °C, the rate rises because of more collisions."),
          c("The active site changes shape permanently", false, "That is denaturation, which happens above the optimum. Below the optimum, the shape is intact."),
          c("The substrate is used up", false, "The substrate is used up during the reaction, but that would lower the rate, not raise it. The rise is caused by more collisions."),
        ],
        why: "Warmth gives molecules more kinetic energy. They move faster, collide more often and with more energy, so the rate rises.",
        rule: "Temperature raises the rate by increasing collisions up to the optimum, then lowers it by denaturing the enzyme.",
        quickGo: q("Why does the rate fall sharply above the optimum temperature?", [
          c("The enzyme denatures and its active site loses shape", true, "Above the optimum, extra heat breaks the weak bonds holding the enzyme's shape. The active site warps, so the substrate cannot bind."),
          c("The substrate moves too slowly", false, "At higher temperature molecules move faster, not slower. The fall is caused by denaturation."),
          c("The enzyme is used up", false, "The enzyme is not used up. It has changed shape because of the heat."),
          c("There are too few collisions", false, "There are more collisions at higher temperature. The fall is caused by the active site losing its shape."),
        ]),
      },
      {
        heading: "pH and concentration set two different limits",
        paragraphs: [
          "pH measures the concentration of hydrogen ions. Those ions change the charges on the amino acids near the active site. Each enzyme has an optimum pH, where its shape and charge pattern work best.",
          "Pepsin in the stomach works best near pH 2. Amylase in the mouth works best close to neutral. Away from the optimum, the shape distorts and the rate falls. An extreme pH can denature the enzyme for good.",
          "Adding more substrate gives more molecules to collide with active sites. The rate rises at first, then levels off when every active site is busy. That plateau is called saturation. The enzyme concentration is now the limit, and adding more enzyme raises the plateau.",
        ],
        keyTerms: ["optimum pH", "saturation", "enzyme concentration"],
        question: "Why does the rate level off at high substrate concentration?",
        choices: [
          c("Every active site is busy, so adding more substrate cannot help", true, "At high substrate concentration, all active sites are occupied. The enzyme concentration is the limit, so the rate plateaus."),
          c("The substrate has been used up", false, "At high substrate concentration there is plenty of substrate. The limit is the number of active sites."),
          c("The enzyme has been denatured", false, "The enzyme is still working. The plateau happens because all active sites are occupied."),
          c("The temperature has fallen", false, "Temperature is not the cause. The plateau happens because all active sites are busy."),
        ],
        why: "At high substrate concentration, all active sites are occupied. The enzyme concentration is the limit, so the rate plateaus.",
        rule: "At high substrate concentration the rate plateaus because all active sites are busy; adding more enzyme raises the plateau.",
        quickGo: q("Why does pepsin work best at pH 2?", [
          c("It is adapted to the acidic stomach and its active site works best at that pH", true, "Pepsin is found in the stomach, where the pH is about 2. Its active site's shape and charges work best at that pH."),
          c("It works best in neutral conditions", false, "Pepsin works best at pH 2. Amylase in the mouth works best close to neutral."),
          c("It does not have an active site", false, "Pepsin has an active site. Its shape and charges work best at pH 2."),
          c("It is denatured at pH 2", false, "Pepsin is not denatured at pH 2. That is its optimum pH."),
        ]),
      },
    ],
    summary: [
      "Can you explain how an enzyme speeds up a reaction?",
      "Can you explain why enzymes are specific?",
      "Can you explain the effect of temperature on enzyme activity?",
      "Can you explain the effects of pH and substrate concentration?",
    ],
  },

  diffusion: {
    hook:
      "Open a window at one end of a room and someone opens a bottle of perfume at the other. Within a minute you can smell it, even though no air current carried it across. The perfume molecules have spread by moving randomly and colliding with air molecules. Nothing pushed them towards your nose; they simply ended up spread through the room because there were more of them at the bottle than anywhere else.",
    why:
      "Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration, caused by random motion. The word net is essential: individual particles move both ways, but more move from the crowded side, so the overall effect is a flow down the gradient. Osmosis is water diffusing through a partially permeable membrane, and active transport is the exception that uses energy to move substances the other way.",
    sections: [
      {
        heading: "Diffusion is a net movement produced by random motion",
        paragraphs: [
          "Particles in a gas or a liquid move all the time. Their paths are random, and they bump into each other. Choose a particle at random from the whole space: it is more likely to sit in the crowded region.",
          "So more particles cross from the crowded side than the other way. That imbalance is the net movement of diffusion. No force pulls the particles apart, and a particle does not know where it is going.",
          "As the two concentrations become equal, the two flows balance. Particles still cross the boundary in both directions, but there is no longer a net change. This balanced state is called dynamic equilibrium.",
        ],
        keyTerms: ["diffusion", "net movement", "dynamic equilibrium"],
        question: "Why is diffusion described as a net movement?",
        choices: [
          c("More particles move from high to low concentration than the other way", true, "Individual particles move both ways at random. Because there are more on the crowded side, more cross from high to low, giving a net movement."),
          c("Particles stop moving once they are spread out", false, "Particles keep moving at equilibrium. The net movement stops because the flows both ways are equal."),
          c("A force pushes particles apart", false, "No force pushes particles apart. The movement comes from random motion."),
          c("Particles move only in one direction", false, "Particles move in both directions. The net movement is from high to low because more cross that way."),
        ],
        why: "Individual particles move both ways at random. Because there are more on the crowded side, more cross from high to low, giving a net movement.",
        rule: "Diffusion is the net movement of particles from high to low concentration caused by random motion.",
        quickGo: q("What happens at dynamic equilibrium?", [
          c("Particles still move both ways, but the net change is zero", true, "At equilibrium the flows in both directions are equal. Particles keep moving, but there is no net change in concentration."),
          c("Particles stop moving", false, "Particles never stop moving at equilibrium. The flows both ways are equal."),
          c("All particles move to one side", false, "At equilibrium particles are spread evenly. They move both ways at equal rates."),
          c("Diffusion reverses direction", false, "Diffusion does not reverse. The net movement becomes zero at equilibrium."),
        ]),
      },
      {
        heading: "The gradient, the distance and the area set the rate",
        paragraphs: [
          "The rate of diffusion depends on the concentration gradient. A steep gradient gives a fast net movement, and a shallow gradient gives a slow one. Temperature matters too: warm particles carry more energy, so they move faster.",
          "Diffusion distance is the third factor. A short distance gives a faster rate, and a thick barrier slows the movement down. The wall of an alveolus is one cell thick for this reason.",
          "Surface area is the fourth factor. More membrane in contact with the gradient lets more particles cross each second. A root hair cell is long and thin to add surface area, and a villus in the small intestine is folded for the same reason.",
        ],
        keyTerms: ["concentration gradient", "surface area", "alveolus"],
        question: "Why is the wall of an alveolus only one cell thick?",
        choices: [
          c("To shorten the diffusion distance for gases", true, "A short diffusion distance gives a faster rate. A thin wall lets oxygen and carbon dioxide cross quickly."),
          c("To make the lungs heavier", false, "A thin wall does not make the lungs heavier. It shortens the diffusion distance."),
          c("To stop diffusion", false, "A thin wall speeds up diffusion by shortening the distance."),
          c("To increase the volume of the alveolus", false, "The thin wall is about distance, not volume. It lets gases cross quickly."),
        ],
        why: "A short diffusion distance gives a faster rate. A thin wall lets oxygen and carbon dioxide cross quickly.",
        rule: "Diffusion is faster with a steeper gradient, a shorter distance, a higher temperature and a larger surface area.",
        quickGo: q("How does a root hair cell's shape speed up diffusion?", [
          c("Its long extension gives a large surface area", true, "More membrane in contact with the soil lets more water and ions cross each second. The long extension adds surface area."),
          c("It makes the diffusion distance longer", false, "A longer distance would slow diffusion. The extension adds surface area."),
          c("It lowers the temperature", false, "Temperature is not changed by the cell's shape. The extension adds surface area."),
          c("It reduces the concentration gradient", false, "The extension adds surface area. It does not reduce the gradient."),
        ]),
      },
      {
        heading: "Osmosis is water diffusion through a partially permeable membrane",
        paragraphs: [
          "A partially permeable membrane lets water through but blocks larger solute molecules. On one side is a dilute solution, and on the other is a concentrated one. Water moves from the dilute side to the concentrated side.",
          "The solute cannot cross to even out the difference, so water movement is the only way the system can answer. This is osmosis. Osmosis is the diffusion of water, not a different process.",
          "In a plant cell, water enters the vacuole and pushes the membrane against the cell wall. The cell becomes turgid and the tissue feels firm. Water leaving the cell makes the vacuole shrink and the membrane pull away from the wall; this is plasmolysis, and the plant wilts.",
        ],
        keyTerms: ["osmosis", "partially permeable membrane", "turgid", "plasmolysis"],
        question: "What is osmosis?",
        choices: [
          c("Water diffusion through a partially permeable membrane from dilute to concentrated solution", true, "Osmosis is water moving down its own gradient across a partially permeable membrane. The solute cannot cross, so water moves to the concentrated side."),
          c("Movement of solute through any membrane", false, "Osmosis is about water, not solute. The membrane is partially permeable and blocks the solute."),
          c("Movement of water using energy from respiration", false, "That describes active transport. Osmosis is passive diffusion of water."),
          c("Diffusion of oxygen into a cell", false, "Osmosis is about water. Oxygen diffusion is a different process."),
        ],
        why: "Osmosis is water moving down its own gradient across a partially permeable membrane. The solute cannot cross, so water moves to the concentrated side.",
        rule: "Osmosis is the diffusion of water through a partially permeable membrane from a dilute to a concentrated solution.",
        quickGo: q("What happens to a plant cell placed in pure water?", [
          c("Water enters, the cell becomes turgid and the tissue feels firm", true, "Pure water is more dilute than the cell contents. Water enters by osmosis, the vacuole swells and pushes the membrane against the wall, making the cell turgid."),
          c("Water leaves and the cell plasmolyses", false, "Water leaves when the outside is more concentrated. Pure water is more dilute, so water enters."),
          c("The cell bursts immediately", false, "The cell wall stops the cell bursting. The cell becomes turgid."),
          c("Nothing happens because of the cell wall", false, "Water still enters by osmosis. The cell wall stops it bursting, but the cell becomes turgid."),
        ]),
      },
      {
        heading: "Active transport moves substances against the gradient",
        paragraphs: [
          "Sometimes a cell needs a substance that is already more concentrated inside. Diffusion would carry it out of the cell, so the cell cannot rely on diffusion here.",
          "Active transport uses carrier proteins in the membrane and energy released by respiration. Together they move the substance against its gradient. A root hair cell absorbs mineral ions this way, even when the soil solution is more dilute than the cell contents.",
          "Active transport differs from diffusion in three ways: it can move a substance from low to high concentration, it needs energy, and it can be saturated. Once every carrier protein is busy, more substance does not raise the rate.",
        ],
        keyTerms: ["active transport", "carrier proteins", "respiration"],
        question: "How does active transport differ from diffusion?",
        choices: [
          c("It moves substances against their gradient and needs energy", true, "Active transport uses carrier proteins and energy from respiration to move substances from low to high concentration, against the gradient."),
          c("It moves substances down their gradient without energy", false, "That describes diffusion. Active transport moves substances against the gradient and needs energy."),
          c("It only works in plants", false, "Active transport happens in plants and animals, for example in root hair cells and in the gut."),
          c("It does not use proteins", false, "Active transport uses carrier proteins in the membrane."),
        ],
        why: "Active transport uses carrier proteins and energy from respiration to move substances from low to high concentration, against the gradient.",
        rule: "Active transport uses carrier proteins and energy from respiration to move substances against their concentration gradient.",
        quickGo: q("Why does active transport stop when respiration stops?", [
          c("It needs energy from respiration", true, "Active transport requires energy released by respiration. Without that energy, the carrier proteins cannot move substances against the gradient."),
          c("The carrier proteins disappear", false, "The carrier proteins are still there. They cannot work without energy."),
          c("The concentration gradient disappears", false, "The gradient may still exist. Active transport stops because it has no energy."),
          c("Diffusion stops too", false, "Diffusion does not need energy, so it continues. Active transport stops."),
        ]),
      },
    ],
    summary: [
      "Can you explain diffusion as a net movement from random motion?",
      "Can you describe the factors that affect the rate of diffusion?",
      "Can you explain osmosis in plant and animal cells?",
      "Can you explain how active transport differs from diffusion?",
    ],
  },
};
