import type { AuthoredLesson } from "../../lesson-contract";

// CELLS IS THE FIRST BIOLOGY IDEA, AND THE ONE MOST OFTEN TAUGHT AS A LABEL
// LIST. A learner can name the nucleus, the cytoplasm and the membrane and still
// be unable to say why a red blood cell has no nucleus or why a root hair cell is
// long. This lesson teaches the two questions that make the list mean something:
// what does this structure DO, and what job is this cell shaped for?
export const BIOLOGY_CELLS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "cells",
  version: "1.0.0",
  subject: "biology",
  curriculum: {
    reference: "GCSE Biology, cell biology: cell structure, specialised cells and surface area",
    level: "Key Stage 3 to GCSE",
    note: "Scope cited against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Name the structures that animal cells share. Say what each one does for the cell. Do not only label it.",
      evidence:
        "The learner describes the membrane as the boundary that controls what enters and leaves, the cytoplasm as where the reactions happen, the nucleus as the store of genetic material, and the mitochondria as where energy is released from glucose.",
    },
    {
      statement:
        "Explain how the shape of a specialised cell helps it do one job.",
      evidence:
        "For a root hair cell, the learner links the long extension to a larger surface area, and therefore a faster rate of absorption of water and mineral ions.",
    },
    {
      statement:
        "Explain why most cells are small. Use the link between surface area and volume.",
      evidence:
        "The learner states that as a cell grows its volume increases faster than its surface area, so the membrane can no longer supply enough oxygen and remove enough waste for the whole cell.",
    },
  ],

  priorKnowledge: {
    conceptIds: [],
    check: [
      {
        id: "d1",
        question: "What is the smallest unit that a living thing is made of?",
        answer:
          "The cell. Some living things are a single cell. Every larger living thing is built from many cells that work together.",
        targets: ["cells"],
      },
      {
        id: "d2",
        question:
          "A house has walls, rooms and a heating system. Which part of a cell is like the wall? Which part is like the heating system?",
        answer:
          "The cell membrane is like the wall. It separates the inside from the outside. The mitochondria are like the heating system. They release energy.",
        targets: ["cells"],
      },
    ],
  },

  introduction: {
    hook:
      "Break the surface of your skin. The gap closes within days. Nothing is added from outside. The cells at the edge of the cut divide and fill the space. A cell can do this because it is a workshop that can copy itself. A cut on a plant stem heals in the same way. So does a scrape on a fish scale, and a wound in a leaf.",
    why:
      "A cell is the smallest unit that can carry out all the processes of life. It takes in material. It releases energy. It builds molecules. It copies its own instructions. Almost every question in biology asks what a cell is doing. That is why the parts inside it matter. A list of names is not an explanation. Each part exists because of a job. A cell's shape is evidence of the job it does.",
  },

  explanation: [
    {
      heading: "A cell is a boundary around a chemical workshop",
      paragraphs: [
        "Every cell is wrapped in a membrane. A membrane is a thin layer. It separates the inside from the outside. It also controls what passes through. That control is the important part. A plain wall would let nothing in and nothing out. The cell could not take in glucose or oxygen. It could not remove the waste it makes. Inside the membrane is the cytoplasm. That is a watery solution. Most of the cell's reactions happen there. The cytoplasm also holds the genetic material. That material carries the instructions for building and running the cell. Each part inside a cell with its own job is called an organelle.",
        "Animal cells keep their genetic material inside a nucleus. They also contain mitochondria. These are the places where energy is released from glucose. That release happens during respiration. Plant cells have the same basic parts. They add three more. Each addition answers a problem that a plant has. An animal does not have that problem. A plant cannot move to find light or water. It cannot use a skeleton to stand upright.",
      ],
    },
    {
      heading: "Plant cells add three structures, each for a reason",
      paragraphs: [
        "A plant cell has a cell wall outside its membrane. The wall is made of cellulose. Cellulose is a strong material. That strength lets a plant stand up without bones. The membrane is still there, inside the wall. It still controls what enters. So a plant cell is not simply a box. When a plant cell takes in water, the vacuole swells. It pushes the membrane against the wall. That pressure keeps a soft stem firm instead of floppy.",
        "Chloroplasts hold chlorophyll. Chlorophyll is a green pigment. It takes in light. The plant then makes glucose from carbon dioxide and water. A root cell has no chloroplasts. No light reaches it underground. That is why the plant depends on its leaves for sugar. The permanent vacuole stores water and dissolved substances. It stays in the cell, unlike a small temporary droplet. Each of these structures is evidence of the way a plant lives.",
      ],
    },
    {
      heading: "Specialisation is a shape doing a job",
      paragraphs: [
        "Most cells in a large organism are specialised. That means their shape and their parts suit one task. A red blood cell has a dent on each side. That shape is called biconcave. It gives the cell a large surface for its volume. So the cell can take up and release oxygen quickly. The cell also loses its nucleus as it matures. That leaves more room for haemoglobin. Haemoglobin is the pigment that carries oxygen. Without a nucleus the cell cannot divide or repair itself. It lives for about four months.",
        "A root hair cell has a long, thin extension into the soil. The extension raises the cell's surface area. Water and mineral ions can then cross the membrane faster. A sperm cell has a tail for movement. It also has many mitochondria. Those mitochondria release the energy that movement needs. A nerve cell is long. One cell can carry a signal a long way. In every case the shape is not decoration. It is the physical form of the job. Mineral ions can also be taken in by active transport. Active transport is movement that uses energy, not diffusion. It can push a substance against a gradient. A gradient is a difference in concentration.",
      ],
    },
    {
      heading: "Why cells stay small",
      paragraphs: [
        "As a cell grows, its volume rises much faster than its surface area. Volume grows with the cube of a length. Area grows with the square of a length. A cell that doubles in width has eight times the volume. It has only four times the membrane. Oxygen and glucose enter through the membrane. Waste leaves the same way. A large cell cannot supply its interior fast enough. A better membrane would not fix that.",
        "So a large organism is built from many small cells. A few enormous cells would not work. Cells that need a fast exchange are shaped to add surface. They are flattened, elongated or folded. A root hair cell is small, but it has a long extension. It gains surface without gaining much volume. The lining of the small intestine works the same way. It has finger-like projections instead of a smooth tube.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "biology.structure-function",
      body:
        "The cell membrane controls what enters and leaves; cytoplasm is where reactions happen; the nucleus holds genetic instructions; mitochondria release energy from glucose; ribosomes build proteins. The diagram shows how each part's job allows the cell to work.",
      notation: "membrane · cytoplasm · nucleus · mitochondria · ribosomes",
      caption:
        "The membrane is a selective boundary, not a solid wall. A cell that lost that control would take in harmful substances and lose what it needs.",
    },
    {
      id: "r2",
      kind: "biology.process",
      body:
        "Oxygen moves into a cell from higher concentration outside to lower inside; carbon dioxide moves out from higher inside to lower outside. The diagram shows both gases spreading down their concentration gradients, and respiration keeps making carbon dioxide.",
      notation: "oxygen: high outside → low inside · carbon dioxide: high inside → low outside",
      caption:
        "The difference in concentration drives the movement. A flat, thin cell keeps the distance short, so gas reaches the middle quickly.",
    },
    {
      id: "r3",
      kind: "biology.structure-function",
      body:
        "A root hair cell has a long, thin extension with a large surface area touching the soil. The diagram shows how that large surface allows water and mineral ions to cross the membrane faster than a short, round cell could.",
      notation: "long extension → large surface area → faster absorption",
      caption:
        "The extension adds much more surface than volume, so almost all the gain is in area for absorption. A radiator uses fins for the same reason.",
    },
    {
      id: "r4",
      kind: "biology.structure-function",
      body:
        "A plant cell has a strong cellulose wall outside its membrane, and a large vacuole stores water and presses the membrane against the wall, keeping the cell firm. The diagram shows how this support allows the plant to stand upright without a skeleton.",
      notation: "cell wall: cellulose · vacuole: water storage and turgor",
      caption:
        "When a plant loses water, its vacuoles shrink and the membrane stops pressing on the wall, so the plant wilts. The wall remains, which is why it does not collapse completely.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "A root hair cell has a long, thin extension into the soil. Explain how this shape helps the plant absorb water and mineral ions.",
      steps: [
        {
          move:
            "Name the job of the cell first. It absorbs water and mineral ions from the soil.",
          why:
            "The shape means nothing without the job. Without the job, the extension is only a feature to memorise.",
        },
        {
          move:
            "Link the extension to surface area. The long, thin shape gives a large membrane surface in contact with the soil.",
          why:
            "Absorption happens across the membrane. So the rate depends on how much membrane is exposed. A longer extension exposes more membrane for almost the same volume.",
        },
        {
          move:
            "Link surface area to rate. More surface means more water and ions cross each second.",
          why:
            "Diffusion and active transport both depend on the area available. The shape does not change the soil or the plant's need. It changes how fast material can cross.",
        },
      ],
      answer:
        "The long extension gives the cell a large surface area in contact with the soil. So water and mineral ions can cross the membrane faster. A short, round cell could not do this.",
    },
    {
      id: "w2",
      prompt:
        "A red blood cell has no nucleus. A student says this means it cannot be a living cell. Evaluate the student's claim.",
      steps: [
        {
          move:
            "Say what the nucleus normally does. It holds the genetic instructions and controls the cell.",
          why:
            "The claim depends on what a nucleus is for. A cell without one has lost something important. So the claim is not silly.",
        },
        {
          move:
            "Explain what the cell gains. It has more room for haemoglobin, so each cell carries more oxygen.",
          why:
            "The loss is a trade, not a failure. A cell packed with haemoglobin carries more oxygen per cell. That is the job the cell exists for.",
        },
        {
          move:
            "Conclude that it is still a living cell, but a specialised one that cannot divide.",
          why:
            "It still carries out respiration and other reactions. So it is alive by the same test as other cells. It cannot repair itself or divide. That is why the body keeps making new ones from stem cells. A stem cell is unspecialised. It can divide and become another cell type.",
        },
      ],
      answer:
        "The claim is wrong. The cell is alive, because it still carries out reactions such as respiration. But it lost its nucleus in exchange for more haemoglobin. So it cannot divide, and it lasts only about four months.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "A plant cell has a cell wall instead of a membrane.",
      whyItFails:
        "The wall sits outside the membrane. It does not replace it. The membrane is still there, and it still controls what enters and leaves. A cell with only a wall would be an open box. The wall gives strength. The membrane gives control.",
      correction:
        "Draw the wall as an outer layer. Draw the membrane as a separate inner layer. Then ask what each one does. Strength and selection are different jobs, so a plant cell needs both.",
      contrast: {
        wrong: "the wall is the outer covering, so the membrane is not needed",
        right: "the wall is outside the membrane; the membrane still controls what crosses",
      },
    },
    {
      id: "m2",
      belief: "Red blood cells have no nucleus because they are simple cells.",
      whyItFails:
        "They start with a nucleus and lose it as they mature. The loss is a specialisation, because it makes room for haemoglobin. It is not a sign that the cell is primitive. A cell that never had a nucleus could not hold the instructions to make haemoglobin.",
      correction:
        "Describe how the cell develops. A stem cell divides and fills with haemoglobin. Then it loses its nucleus. The mature cell is specialised, not simple.",
      contrast: {
        wrong: "no nucleus means a simple, early cell",
        right: "the nucleus is lost during maturation so the cell can carry more oxygen",
      },
    },
    {
      id: "m3",
      belief: "A larger cell is better because it has more room for the cell's reactions.",
      whyItFails:
        "A larger cell does have more volume. But its surface area grows more slowly than its volume. Oxygen and waste cross the membrane. So the inside of a large cell is supplied more slowly, not faster. Size is a trade between room and exchange.",
      correction:
        "Compare surface area with volume as a cell grows. If exchange is the limit, the cell must stay small. Or it must change shape to add surface, not volume.",
      contrast: {
        wrong: "bigger cell, more space, so it works better",
        right: "bigger cell, less surface per unit volume, so exchange becomes limiting",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A sperm cell has many mitochondria in the section of the cell just behind its head. Explain why this is useful.",
      hint:
        "What does a mitochondrion release, and what does the tail of a sperm cell need in order to move?",
      answer:
        "Mitochondria release energy from glucose during respiration, and the tail needs energy to move the sperm cell towards the egg, so many mitochondria supply that energy close to where it is used.",
      feedback: {
        correct:
          "You linked the structure to the energy demand of movement, which is the reasoning this question is testing.",
        incorrect:
          "The mitochondria do not store the sperm's genetic material. Name the process that releases energy and the part of the cell that uses it.",
      },
    },
    {
      id: "p2",
      prompt:
        "A cell in a pond is 1 mm across, much larger than a typical cell. Explain one problem this creates for the cell.",
      hint:
        "Compare the cell's surface area with its volume, and think about how oxygen reaches the inside.",
      answer:
        "Its volume is large compared with its surface area, so oxygen diffusing in through the membrane cannot reach the interior fast enough to supply the whole cell, and waste cannot diffuse out fast enough.",
      feedback: {
        correct:
          "You used the surface-area-to-volume relationship rather than simply saying the cell is too big.",
        incorrect:
          "Being big is not a problem by itself. The problem is the ratio of surface to volume and what that does to diffusion.",
      },
    },
    {
      id: "p3",
      prompt:
        "A plant is left without water and its stem droops. Explain what has happened inside the stem's cells.",
      hint: "What normally presses the membrane against the cell wall?",
      answer:
        "The vacuoles have lost water and shrunk, so they no longer press the membrane against the cell wall. Without that pressure the cells lose their firmness and the stem droops.",
      feedback: {
        correct:
          "You connected water loss to the vacuole, to pressure on the wall, and to the plant's shape.",
        incorrect:
          "The cell wall has not disappeared. Think about what fills the vacuole and what that does to the cell's internal pressure.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explain why a sperm cell needs many mitochondria and a tail. Then explain why a red blood cell needs neither.",
      modelAnswer:
        "Both cells are specialised for a particular job, so their structures differ. A sperm cell must travel to the egg. It has a tail for movement. It also has many mitochondria, to release the energy that movement requires. A red blood cell must carry oxygen. It has a biconcave shape for a large surface area. It loses its nucleus to make room for haemoglobin. It does not need to move itself or divide. So a tail and many mitochondria would take space that is better used for haemoglobin.",
      marking: [
        "States that both cells are specialised for different functions.",
        "Links the sperm cell's tail to movement and its mitochondria to energy release.",
        "Links the red blood cell's shape to surface area and its missing nucleus to haemoglobin capacity.",
        "Explains the difference as a trade between two jobs rather than as one cell being better.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A leaf cell and a root cell come from the same plant. Explain one difference between them, and say why it exists.",
      modelAnswer:
        "A leaf cell contains chloroplasts. A root cell does not. Light reaches the leaf but not the soil. So only the leaf can photosynthesise.",
      marking: [
        "Names a real difference, such as chloroplasts or the absence of light underground.",
        "Explains the difference in terms of the cell's function and its environment.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Which organelle releases energy from glucose in an animal cell?",
      modelAnswer: "The mitochondrion.",
      marking: [
        "Names the mitochondrion.",
        "Distinguishes it from the nucleus, which stores instructions rather than releasing energy.",
      ],
      check: {
        accepted: ["mitochondrion", "mitochondria", "the mitochondrion", "the mitochondria"],
      },
      feedback: {
        correct: "The mitochondrion carries out aerobic respiration, releasing energy from glucose.",
        incorrect:
          "The mitochondrion is the organelle that releases energy from glucose. The nucleus stores genetic instructions and the ribosome makes proteins, so neither releases energy from glucose.",
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "A spherical cell doubles in diameter. Its surface area becomes four times larger, but its volume becomes eight times larger. Explain why this makes diffusion alone insufficient for oxygen and waste.",
      modelAnswer:
        "Diffusion brings oxygen in and takes waste out across the membrane. So the rate depends on the surface area available. The cell's need for oxygen depends on its volume. Every part of the cytoplasm respires. When the diameter doubles, the surface area rises by a factor of four. The volume rises by a factor of eight. So there is only half as much membrane area for each unit of volume. The membrane can no longer supply enough oxygen. It cannot remove waste fast enough either. So diffusion alone is insufficient. The cell must stay small, or become flattened or folded.",
      marking: [
        "States that surface area becomes four times larger while volume becomes eight times larger.",
        "Links the surface area to the rate of exchange and the volume to the cell's oxygen demand and waste production.",
        "Concludes that the surface-area-to-volume ratio halves, so diffusion alone cannot serve the whole cell.",
        "Uses the idea to explain why most cells stay small or have a flattened or folded shape.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A single-celled organism lives in a pond and is much larger than a typical cell. It has a flattened, plate-like shape and many small contractile vacuoles that pump water out. Explain how its shape and vacuoles help it survive. Use surface area and volume in your answer.",
      whyItTransfers:
        "The organism is not a cell from a textbook diagram, and no structure is labelled for the learner. The same surface-area reasoning has to be applied to an unfamiliar shape and to a problem, water balance, that the lesson did not name.",
      answer:
        "A flattened shape gives a larger surface area for its volume, so oxygen can diffuse in and waste can diffuse out fast enough for a large cell. The contractile vacuoles pump out excess water that enters by osmosis, because a freshwater organism takes in water continuously and would otherwise swell and burst.",
      marking: [
        "Links the flattened shape to a larger surface-area-to-volume ratio and to faster exchange.",
        "Explains that water enters by osmosis from the pond.",
        "Explains that the vacuoles remove excess water and prevent the cell bursting.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Name three structures found in a plant cell but not in an animal cell.",
      answer: "Cell wall, chloroplasts and a permanent vacuole.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Why does a root hair cell have no chloroplasts?",
      answer:
        "Chloroplasts absorb light for photosynthesis, and no light reaches a root underground, so the cell does not need them.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Explain why a cell that grows too large cannot rely on diffusion alone.",
      answer:
        "Its volume increases faster than its surface area, so the membrane cannot supply enough oxygen or remove waste fast enough for the whole cell.",
      when: "month-later",
    },
  ],

  summary: [
    "A cell is a unit wrapped in a membrane. The reactions of life happen inside it. Each structure exists because of a job.",
    "Plant cells add a cellulose wall, chloroplasts and a permanent vacuole. Each answers a problem that a plant faces.",
    "A specialised cell is shaped for one job. The shape is evidence of that job.",
    "Cells stay small. Surface area grows more slowly than volume, and that limits exchange.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Each cell diagram is described as a list of structures with their function and position, so the description carries the teaching rather than only the labels.",
    },
    {
      need: "colour-vision",
      alternative:
        "Structures in every diagram are labelled with their names as well as shaded, so no part depends on colour alone.",
    },
    {
      need: "dyslexia",
      alternative:
        "Each structure is introduced in the same three-part pattern — name, job, why the job matters — so the reading load is predictable.",
    },
    {
      need: "motor",
      alternative:
        "The lesson needs typing or selecting, not dragging; diagrams are readable without interaction.",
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
        "All explanations, examples, practice and assessments in this lesson are original to OpenMind.",
    },
    {
      sourceId: "gcse-biology-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE biology subject content for cell biology.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-07",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
