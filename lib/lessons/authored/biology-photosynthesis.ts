import type { AuthoredLesson } from "../../lesson-contract";

// One representative Biology lesson, authored to openmind.lesson/1.0.
//
// WHY THIS CONCEPT. Photosynthesis is the concept learners most often leave
// school able to recite and unable to use: the equation is memorised, the
// limiting-factor graph is not read, and the idea that a plant respires as well
// as photosynthesises is lost. The lesson is built so the graph is the point,
// not an illustration of it.
export const BIOLOGY_PHOTOSYNTHESIS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "photosynthesis",
  version: "1.0.0",
  subject: "biology",
  curriculum: {
    reference: "GCSE Biology, bioenergetics: photosynthesis and limiting factors",
    level: "Key Stage 3 to GCSE",
    note: "Scope cited against the published subject content; no specification text reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Name what photosynthesis takes in, what it makes and where it happens. Say what the plant does with each product.",
      evidence:
        "The learner names carbon dioxide and water as reactants, glucose and oxygen as products, places the process in the chloroplast, and says glucose is used for growth, storage as starch or respiration, while oxygen leaves the leaf.",
    },
    {
      statement:
        "Read a rate against light graph. Say which factor limits the rate at a point.",
      evidence:
        "At the steep part of the curve the learner names light intensity as limiting; at the plateau the learner says another factor, such as carbon dioxide concentration or temperature, has taken over and proposes how to test that.",
    },
    {
      statement:
        "Explain why a plant both makes food and respires. Say why a leaf's gas exchange turns around.",
      evidence:
        "The learner states that respiration runs all the time in every living cell, while photosynthesis runs only in the light, so in darkness a leaf takes in oxygen and releases carbon dioxide and in bright light the reverse is net.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["enzymes"],
    check: [
      {
        id: "d1",
        question: "What does an enzyme do, and what happens to it when it gets too hot?",
        answer:
          "It catalyses a reaction by holding its substrate in an active site. Too hot and the active site changes shape, so the enzyme is denatured and the rate falls.",
        targets: ["enzymes"],
      },
      {
        id: "d2",
        question: "Why does a reaction inside a cell stop rising in rate once the enzyme is saturated?",
        answer:
          "Every active site is occupied, so adding more substrate cannot increase the rate. Something other than substrate concentration has become limiting.",
        targets: ["enzymes"],
      },
    ],
  },

  introduction: {
    hook:
      "A potato sits in a dark cupboard for a month. It grows a pale, thin shoot. The same potato on a windowsill grows a short, green shoot. The potato had the same stored energy in both places. In the cupboard it had no light.",
    why:
      "Photosynthesis turns light energy into the chemical energy in glucose. Everything a plant builds starts there. Every food chain starts there too. But a plant is not a solar panel that runs only in light. It also respires, all the time, in every cell. The balance between those two rates explains the leaf's gas exchange. It takes in one gas by day and the other by night.",
  },

  explanation: [
    {
      heading: "The reaction, and where it happens",
      paragraphs: [
        "Photosynthesis takes in carbon dioxide and water. It uses energy from light. It builds glucose and releases oxygen. The word equation says all of this in one line. Carbon dioxide plus water gives glucose plus oxygen. The balanced symbol equation uses six of each. Six carbon dioxide plus six water give one glucose and six oxygen. The reaction happens inside chloroplasts. A chloroplast holds chlorophyll. Chlorophyll is the green pigment that absorbs light. A root cell has no chloroplasts. So a root cannot make its own sugar. Roots depend on the leaves above them.",
        "Glucose is not only fuel. Some glucose is used at once in respiration. Some is turned into starch and stored. Starch is how a plant saves sugar for the night. Some becomes cellulose for cell walls. Some is joined with nitrogen to make amino acids. Oxygen leaves the plant as a gas. The oxygen comes from splitting water. It does not come from carbon dioxide. That detail carries marks in an exam. Oxygen leaves the leaf by diffusion. The concentration inside the leaf is higher than outside. Diffusion carries oxygen down that gradient. Carbon dioxide enters a leaf through tiny openings called stomata. Water reaches the leaf from the roots through tubes called xylem.",
      ],
    },
    {
      heading: "The slowest factor sets the rate",
      paragraphs: [
        "More light usually raises the rate of photosynthesis. The rise does not continue forever. On a graph of rate against light intensity, the line climbs. The climbing part means light is limiting. Light is in shortest supply, so more light adds more photosynthesis. Then the line flattens out. On the flat part, light is no longer limiting. Carbon dioxide concentration or temperature has taken over. The factor in shortest supply is the limiting one. Only that factor can raise the rate now. Enzymes show the same pattern of saturation.",
        "Carbon dioxide works in much the same way as light. Raise the carbon dioxide concentration and the rate rises. Then the line levels off again. A greenhouse adds carbon dioxide for exactly this reason. Temperature behaves differently. Warmth speeds up the enzyme reactions inside the chloroplast. For a while the rate climbs with temperature. Past an optimum the enzymes denature. Their shape is destroyed and they stop working. The rate then falls sharply, and light cannot rescue it. A plant that is too hot has a bigger problem than dim light.",
      ],
    },
    {
      heading: "Plants respire too, all the time",
      paragraphs: [
        "Respiration releases energy from glucose. It happens in every living cell. It happens in the dark and in the light. Photosynthesis needs chlorophyll and light. So a leaf in daylight runs both processes at once. At night the leaf only respires. Both processes use the same two gases, in opposite directions. The direction of gas exchange follows from those two rates. In the dark, oxygen goes in and carbon dioxide goes out. In bright light, photosynthesis is usually faster. Then carbon dioxide goes in and oxygen goes out. At the compensation point the two rates are equal. There is no net exchange of gas at all.",
      ],
    },
    {
      heading: "Test the claim, do not just state it",
      paragraphs: [
        "Pondweed in water gives off oxygen bubbles. Move the lamp further away and fewer bubbles come. Plot rate against distance and the curve falls. Bubbles are only a proxy for the rate. They count one product of photosynthesis. That count means something only if nothing else changes. Temperature, carbon dioxide and plant health must stay constant. Repeat each count, and let the plant rest between readings. A claim about a limiting factor is a claim about a fair test. Change one factor, hold the rest, and find where the rate stops responding. Without that control, a change in rate could have the wrong cause. This is the most common weakness in exam answers.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "biology.process",
      body:
        "C is carbon; H is hydrogen; O is oxygen. The equation says light energy drives six carbon dioxide and six water molecules to make one glucose and six oxygen molecules.",
      notation: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
      caption:
        "Light energy powers the reaction. Without light the reaction stops, even if carbon dioxide and water are still there.",
    },
    {
      id: "r2",
      kind: "biology.structure-function",
      body:
        "Palisade cells are the leaf's upper layer, packed with chloroplasts (the green structures that absorb light). The diagram shows this layer sitting at the top so that it catches the most light first.",
      notation: "palisade mesophyll: chloroplast-dense, upper layer",
      caption:
        "Chloroplasts lower in the leaf would catch far less light. Putting the light-absorbing cells at the top makes the leaf better at photosynthesis.",
    },
    {
      id: "r3",
      kind: "biology.structure-function",
      body:
        "Stomata are tiny leaf openings, mostly underneath, which let gas spread quickly because air spaces give a short, moist path. The diagram shows a large surface and a short path for gas.",
      notation: "stoma + air space: short diffusion path, large surface area",
      caption:
        "Gas spreads easily through the leaf's short, moist air path. A thick, dry leaf would take in carbon dioxide much more slowly, even in full sun.",
    },
    {
      id: "r4",
      kind: "biology.experiment",
      body:
        "Pondweed sits 10, 20, 30 and 40 cm from a lamp while oxygen bubbles are counted for one minute at each distance. The results show the rate at each distance because temperature and carbon dioxide are held constant and the plant rests before each count.",
      notation: "distance 10, 20, 30, 40 cm · bubbles per minute recorded · other factors controlled",
      caption:
        "Counting bubbles measures the rate of photosynthesis. Keeping temperature and carbon dioxide the same means any change can be blamed on distance from the lamp.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "A student measures the rate of photosynthesis of pondweed. Light intensity goes up. The rate rises, then levels off. Explain what happens at each part of the graph. Say how the student could test the explanation.",
      steps: [
        {
          move:
            "On the rising part, name light as the limiting factor. More light gives more rate.",
          why:
            "A factor is limiting when changing it changes the rate. The rise is direct evidence. Light is in shortest supply at those points.",
        },
        {
          move:
            "At the plateau, light is no longer limiting. Another factor has taken over. Carbon dioxide or temperature is the likely one.",
          why:
            "The rate has stopped answering the change you made. That only happens when another factor has become the bottleneck.",
        },
        {
          move:
            "Test it. Run the experiment again with more carbon dioxide. Keep light, temperature and the plant the same. See if the plateau rises.",
          why:
            "The claim is that carbon dioxide now limits the rate. A fair test changes only that factor. If the plateau rises, the claim holds. If not, temperature is the better answer.",
        },
      ],
      answer:
        "Light limits the rising section. Carbon dioxide or temperature limits the plateau. Raise carbon dioxide and hold everything else. If it is the limiting factor, the plateau rises.",
    },
    {
      id: "w2",
      prompt:
        "A leaf is sealed in a transparent chamber. In bright light the carbon dioxide concentration in the chamber falls; in darkness it rises. Explain both observations using the two processes happening in the leaf.",
      steps: [
        {
          move:
            "Photosynthesis takes carbon dioxide in. Respiration gives it out. Both are happening in the leaf.",
          why:
            "One process alone cannot explain the observation. Both are always there. Light changes the rate of photosynthesis.",
        },
        {
          move:
            "In bright light, photosynthesis is faster than respiration. The net effect is carbon dioxide going in.",
          why:
            "Net exchange is a difference between two rates. It is not a switch. Photosynthesis uses carbon dioxide faster than respiration makes it.",
        },
        {
          move:
            "In the dark, photosynthesis has stopped. Respiration continues. The net effect is carbon dioxide going out.",
          why:
            "Respiration does not need light. With photosynthesis at zero, only respiration moves carbon dioxide. It releases it.",
        },
      ],
      answer:
        "In light, photosynthesis beats respiration. The leaf takes in carbon dioxide. In darkness, photosynthesis stops and respiration continues. The leaf releases carbon dioxide.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Plants photosynthesise instead of respiring, so they only take in carbon dioxide.",
      whyItFails:
        "Respiration happens in every living cell, all the time. That includes plants, and it includes daylight. Respiration is a controlled series of reactions, in steps. Photosynthesis is an extra process. It does not replace respiration. Without respiration, a plant could not release the energy in the glucose it just made.",
      correction:
        "Both run in the day. Only respiration runs at night. What you measure is the net of the two rates. That is why the direction can reverse.",
      contrast: {
        wrong: "plants take in carbon dioxide and give out oxygen, full stop",
        right: "plants respire always and photosynthesise in light; net gas exchange depends on which rate is greater",
      },
    },
    {
      id: "m2",
      belief: "The flat part of a light-intensity graph means photosynthesis has stopped.",
      whyItFails:
        "A plateau is a rate that stopped rising. It is not a rate at zero. Photosynthesis still happens at the plateau. Often it is faster there than anywhere earlier. What stopped is the response to light.",
      correction:
        "Read the plateau as a change of limiting factor. Something else sets the rate now. More light will not help.",
      contrast: {
        wrong: "the rate is zero, so photosynthesis has stopped",
        right: "the rate is constant and high, so another factor has become limiting",
      },
    },
    {
      id: "m3",
      belief: "A plant gets its food from the soil.",
      whyItFails:
        "Soil gives water and minerals. It does not give energy. Most of a tree's mass comes from carbon dioxide in the air. Photosynthesis fixes that carbon into glucose. A plant in water, air and light can grow. A plant in soil with no light cannot.",
      correction:
        "Keep raw materials apart from energy. Roots take water and minerals. Light and air give the energy and the carbon. Glucose is the plant's food, and the plant makes it.",
      contrast: {
        wrong: "the plant eats nutrients from the soil",
        right: "the plant builds glucose from carbon dioxide and water using light, and takes minerals from the soil",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A greenhouse is kept warm and well lit, but the plants still grow slowly. Suggest one change that could raise the rate of photosynthesis. Explain your reasoning.",
      hint: "Warm and well lit means two factors are already supplied. Which reactant has not been mentioned?",
      answer:
        "Raise the carbon dioxide concentration, for example with a paraffin burner or a CO₂ enrichment system, because light and temperature are already adequate so carbon dioxide is the likely limiting factor.",
      feedback: {
        correct:
          "You identified the factor that had not been supplied and used the limiting-factor idea to justify the change.",
        incorrect:
          "Adding more light or heat will not help if those are already adequate. Look for the reactant or condition the prompt has not mentioned.",
      },
    },
    {
      id: "p2",
      prompt:
        "Both leaves are the same size. A variegated leaf has white edges. Explain why it photosynthesises less than an all-green leaf.",
      hint: "What does the white part lack, and what is that substance for?",
      answer:
        "The white areas contain no chlorophyll, so they cannot absorb light energy and cannot carry out photosynthesis, leaving a smaller effective area for the same leaf size.",
      feedback: {
        correct:
          "You linked the missing pigment to the missing function, which is the structure-to-function reasoning this topic requires.",
        incorrect:
          "The leaf is not short of water or carbon dioxide. Check what the white region does not contain.",
      },
    },
    {
      id: "p3",
      prompt:
        "A leaf in bright light is found to have a higher oxygen concentration inside than outside. Explain why oxygen leaves the leaf.",
      hint: "Diffusion moves particles from where there are more to where there are fewer.",
      answer:
        "Photosynthesis is producing oxygen faster than respiration uses it, so the concentration inside the leaf is higher than outside and oxygen diffuses out down the gradient.",
      feedback: {
        correct:
          "You combined the two rates with the direction of diffusion, which is the full explanation.",
        incorrect:
          "The leaf is not pushing oxygen out. Name the process that moves it and the gradient that drives it.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explain why a leaf's net gas exchange changes between day and night.",
      modelAnswer:
        "Respiration occurs continuously in all living cells and releases carbon dioxide while taking in oxygen. Photosynthesis only occurs in the light, and takes in carbon dioxide while releasing oxygen. During the day photosynthesis is usually faster than respiration, so the net exchange is uptake of carbon dioxide and release of oxygen. At night photosynthesis stops while respiration continues, so the net exchange reverses.",
      marking: [
        "States that respiration occurs all the time and photosynthesis only in light.",
        "States the gas directions for each process correctly.",
        "Explains net exchange as the difference between two rates rather than as a switch between processes.",
        "Applies the reasoning to both the day and the night case.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A student claims that a plant placed in a sealed lit container will eventually stop photosynthesising because it uses up all the carbon dioxide. Explain what will actually happen. Say why the claim is only partly right.",
      modelAnswer:
        "Photosynthesis will slow as carbon dioxide concentration falls, because carbon dioxide becomes the limiting factor. The plant also respires and releases carbon dioxide, so a small concentration remains in the sealed container. Photosynthesis then continues at the same rate as respiration, which is the compensation point, and there is no net exchange of carbon dioxide or oxygen. The claim is right that carbon dioxide becomes limiting, but wrong that photosynthesis stops completely.",
      marking: [
        "Identifies carbon dioxide as the factor that becomes limiting.",
        "States that respiration continues and releases carbon dioxide.",
        "Concludes that the rate falls to a low value rather than stopping abruptly.",
      ],
    },
    {
      id: "a3",
      kind: "gap-fill",
      prompt:
        "Complete the summary of photosynthesis. Each gap is marked as a whole answer, and the word bank contains more words than gaps.",
      modelAnswer:
        "Carbon dioxide enters through the stomata and water arrives through the xylem. In the chloroplast, chlorophyll absorbs light energy. The products are glucose, which the plant uses for respiration or stores as starch, and oxygen, which leaves the leaf by diffusion.",
      marking: [
        "Names carbon dioxide as the gas taken in.",
        "Names water as the other reactant.",
        "Names the chloroplast as the organelle.",
        "Names glucose as the carbohydrate product.",
        "Names oxygen as the gas released.",
      ],
      gaps: {
        template:
          "Photosynthesis takes in [[g1]] from the air and [[g2]] from the soil. It happens in the [[g3]], where chlorophyll absorbs light. The plant makes [[g4]] and releases [[g5]].",
        wordBank: ["carbon dioxide", "water", "chloroplast", "glucose", "oxygen", "nitrogen", "mitochondrion"],
        gaps: [
          { id: "g1", label: "Gas taken in from the air", accepted: ["carbon dioxide", "CO2", "carbon dioxide gas"] },
          { id: "g2", label: "Reactant taken in from the soil", accepted: ["water", "H2O"] },
          { id: "g3", label: "Organelle where photosynthesis happens", accepted: ["chloroplast", "chloroplasts"] },
          { id: "g4", label: "Carbohydrate product", accepted: ["glucose", "sugar"] },
          { id: "g5", label: "Gas released", accepted: ["oxygen", "O2", "oxygen gas"] },
        ],
      },
    },
    {
      id: "a4",
      kind: "matching",
      prompt:
        "Match each structure or substance to the job it does in photosynthesis.",
      modelAnswer:
        "Chlorophyll absorbs light energy; stomata let carbon dioxide enter; the chloroplast is the organelle containing chlorophyll; xylem transports water to the leaf; and glucose is the carbohydrate product used for respiration or stored as starch.",
      marking: [
        "Matches chlorophyll with light absorption.",
        "Matches stomata with gas exchange.",
        "Matches the chloroplast with the site of photosynthesis.",
        "Matches xylem with water transport.",
        "Matches glucose with the carbohydrate product.",
      ],
      matching: {
        leftHeading: "Structure or substance",
        rightHeading: "Job in photosynthesis",
        left: [
          { id: "m1", text: "Chlorophyll" },
          { id: "m2", text: "Stomata" },
          { id: "m3", text: "Chloroplast" },
          { id: "m4", text: "Xylem" },
          { id: "m5", text: "Glucose" },
        ],
        right: [
          { id: "r1", text: "Absorbs light energy" },
          { id: "r2", text: "Lets carbon dioxide enter the leaf" },
          { id: "r3", text: "The organelle where photosynthesis takes place" },
          { id: "r4", text: "Transports water to the leaf" },
          { id: "r5", text: "The carbohydrate product used for respiration or stored as starch" },
        ],
        pairs: { m1: "r1", m2: "r2", m3: "r3", m4: "r4", m5: "r5" },
      },
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "A rate-versus-light-intensity graph rises steeply at low light and then becomes flat at 12 mm³ of oxygen per minute above 20 arbitrary units of light. State which factor limits the rate above 20 units. Explain why more light does not raise it.",
      modelAnswer:
        "Above 20 units, light is no longer the limiting factor; the plateau is set by another factor such as carbon dioxide concentration or temperature. The light-capturing reactions are already supplying as much as the reactions that use their products can handle, so extra light cannot raise the overall rate. The graph is read by looking at the flat section: the variable on the horizontal axis has stopped being the bottleneck.",
      marking: [
        "Reads the plateau as light no longer limiting the rate.",
        "Names another limiting factor, such as carbon dioxide concentration or temperature.",
        "Explains that the other factor is saturated or in short supply, so more light cannot increase the rate.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A lake has become cloudy because of algal growth near the surface. Plants living on the lake bed, several metres down, are dying. Use limiting factors to explain why the plants die. Suggest why adding nutrients could make it worse.",
      whyItTransfers:
        "The setting is an ecosystem rather than a leaf, and the causal chain runs through light penetration, photosynthesis on the lake bed and competition at the surface. The learner must apply the same limiting-factor reasoning without a graph or a labelled diagram.",
      answer:
        "The algae absorb light near the surface, so less light reaches the bottom and light becomes the limiting factor for the submerged plants, which photosynthesise too slowly to survive. Adding nutrients feeds the algae further, making the water cloudier and reducing light penetration even more.",
      marking: [
        "Identifies light as the limiting factor for the submerged plants.",
        "Connects reduced light to a lower rate of photosynthesis and to the plants' death.",
        "Explains that extra nutrients increase algal growth and further reduce light penetration.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Name the reactants and products of photosynthesis and the organelle where it happens.",
      answer:
        "Reactants carbon dioxide and water; products glucose and oxygen; in the chloroplast.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Why does raising the temperature of a photosynthesising plant increase the rate up to a point and then decrease it sharply?",
      answer:
        "Warmer conditions increase the rate of the enzyme-controlled reactions up to an optimum; beyond that the enzymes denature and the rate falls.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "A plant is kept in the dark for two days. Explain why its leaves still produce carbon dioxide.",
      answer:
        "Respiration continues in all living cells regardless of light, releasing carbon dioxide, while photosynthesis has stopped.",
      when: "month-later",
    },
  ],

  summary: [
    "Photosynthesis uses light energy. It builds glucose from carbon dioxide and water in the chloroplast.",
    "The slowest factor sets the rate. A plateau means a different factor is limiting.",
    "Plants respire all the time. Gas exchange is the net of two rates.",
    "Structure serves function. Chloroplasts, stomata and air spaces make the process efficient.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "The process diagram is described as an ordered list of steps with the driver of each step named, and the graph is given as a table of values alongside its description.",
    },
    {
      need: "colour-vision",
      alternative:
        "The light and dark cases in the graph are distinguished by line style and labels, not by colour.",
    },
    {
      need: "dyslexia",
      alternative:
        "The two processes are set out in a two-column comparison so the day and night cases can be read across rather than extracted from prose.",
    },
    {
      need: "low-vision",
      alternative:
        "All diagrams can be enlarged, and every label is available as text at the same size as body copy.",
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
      sourceId: "gcse-biology-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Scope cited against the published GCSE biology subject content for bioenergetics.",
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
