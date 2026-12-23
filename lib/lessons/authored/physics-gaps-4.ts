import { defineGapLesson } from "./_gap-lesson";

// PHYSICS GAP BATCH 4 — the nucleus, radioactivity, gravity and astrophysics.

export const PHYSICS_ATOMS_NUCLEUS = defineGapLesson({
  conceptId: "atoms-nucleus",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, atomic structure: the nuclear model, atomic number, mass number and isotopes",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE physics subject content for atomic structure. The carbon and uranium examples are original.",
  },
  objectives: [
    {
      statement:
        "Describe the nuclear model of the atom and the charges and relative masses of protons, neutrons and electrons.",
      evidence:
        "The learner states that the nucleus contains protons and neutrons, that electrons occupy shells, and that the atom is mostly empty space.",
    },
    {
      statement:
        "Use atomic number and mass number to find the numbers of protons, neutrons and electrons.",
      evidence:
        "For carbon-14, the learner identifies 6 protons, 8 neutrons and 6 electrons.",
    },
    {
      statement:
        "Explain what isotopes are and why they have the same chemical properties but different masses.",
      evidence:
        "The learner describes isotopes as atoms of the same element with different neutron numbers and gives an example.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["electricity-circuits"],
    check: [
      {
        id: "d1",
        question: "What is electric current?",
        answer: "The rate of flow of electric charge, measured in amperes.",
        targets: ["electricity-circuits"],
      },
      {
        id: "d2",
        question: "What is the unit of electric charge, and what does a current of 2 A mean?",
        answer:
          "Charge is measured in coulombs; 2 A means 2 coulombs of charge pass a point each second.",
        targets: ["electricity-circuits"],
      },
    ],
  },
  introduction: {
    hook:
      "Most of an atom is empty space. A tiny core holds almost all its mass. That core is the nucleus. Its protons decide which element the atom is. Its neutrons can vary in number. A different neutron count gives a different isotope of the same element.",
    why:
      "The nuclear model came from evidence, not from guesswork. Rutherford fired alpha particles at thin gold foil. Most passed straight through, and a few bounced back. That pattern points to a small, dense, positive centre. Atomic number and mass number track the particles in that centre. Isotopes show how the neutron count can change while the element stays the same.",
  },
  explanation: [
    {
      heading: "The nucleus and the shells",
      paragraphs: [
        "Every atom holds a small, heavy core called the nucleus. Protons and neutrons sit inside it. A proton carries a charge of +1, and a neutron carries no charge. Electrons carry a charge of −1, and they move in shells around the nucleus. In a neutral atom the counts of protons and electrons match. That balance keeps the whole atom uncharged.",
        "The nucleus packs almost all the mass into a tiny space. It is roughly a hundred thousand times narrower than the whole atom. Electrons fill the rest of the atom, and they weigh very little. Because of this, most of the atom is empty space. The positive protons in the core pull the negative electrons inward. This hold is why the shells stay around the nucleus.",
        "Rutherford's gold-foil experiment changed the model of the atom. Alpha particles were aimed at very thin gold foil. Most went straight through with no bend. A few were pushed off course, and some came back. A spread-out charge could not turn a heavy particle around. So the evidence pointed to a small, dense, positive core. This picture replaced older models, such as Thomson's plum pudding. The picture is a model, not a photograph. It assumes the nucleus acts as one cluster of nucleons. It also ignores what sits inside each proton and neutron.",
      ],
    },
    {
      heading: "Atomic number and mass number",
      paragraphs: [
        "Two numbers describe the nucleus of an element. The atomic number, Z, counts the protons. It names the element: six protons always means carbon. The mass number, A, counts protons and neutrons together. The neutron count is the difference, A − Z. Take carbon-14. Here Z = 6 and A = 14. It has 6 protons and 8 neutrons. In a neutral atom it also has 6 electrons. The mass number is a count of nucleons, so it has no unit. A nuclide symbol shows A at the top and Z at the bottom. Carbon-14 is written as 14 over 6 beside C.",
        "The mass number is an integer count for one atom. It is not the same as the relative atomic mass in the periodic table. A periodic-table value averages the isotopes in a natural sample. That average is a weighted mean, so it is rarely a whole number. Chlorine is a familiar case, with an average near 35.5. The average calculation assumes the sample is a plain mix of its isotopes. It also assumes each isotope has the same chemistry, which is nearly true. A single atom, by contrast, has one exact mass number.",
      ],
    },
    {
      heading: "Isotopes and why they matter",
      paragraphs: [
        "Isotopes are atoms of one element with different neutron counts. Hydrogen has three isotopes, and each keeps one proton. Adding neutrons changes the mass and the stability of the nucleus. It does not change the charge or the electron shells. Chemical reactions depend on the electrons. So isotopes of an element behave in the same way. Carbon gives a clear example. Carbon-12 has six protons and six neutrons. Carbon-14 has six protons and eight neutrons. Both atoms form the same bonds with oxygen and hydrogen. Only the heavier one decays over time, so it can act as a clock. That is why carbon dating uses carbon-14 in old material. Calculations with mass numbers assume the nucleus holds together as one unit. They also assume the stated isotope is pure in the problem.",
        "Numbers of particles inside an atom follow simple rules. The proton count is the atomic number, and the mass number adds the neutrons. Nucleon is the word for either kind of particle in the core. Nuclear charge comes from the protons alone, so each proton adds +e. An ion forms when electrons are gained or lost. The proton count stays the same. That is why ions of one element still have the same atomic number. These steps assume a single isolated atom. For a sample, you must name the isotope you mean.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "A, Z and N are mass number, atomic number and neutron number, all counts with no unit. The equations say mass number equals atomic number plus neutron number, and neutron number equals mass number minus atomic number.",
      notation: "A = Z + N; N = A − Z",
      caption:
        "For carbon-14, Z = 6 and A = 14, so N = 8. The atom has 6 protons, 8 neutrons and 6 electrons when neutral.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "Z is atomic number, a count with no unit; e is the elementary charge in coulombs. The rule says a nucleus has charge +Ze, and a neutral atom has Z electrons.",
      notation: "nuclear charge = +Ze; neutral atom: electrons = Z",
      caption:
        "Carbon has Z = 6, so its nucleus has charge +6e and a neutral carbon atom has 6 electrons.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "Z, N and A are proton, neutron and mass numbers, all counts with no unit. The key shows atomic mass in atomic mass units (u) or kg and charge in coulombs (C).",
      notation: "Z, N, A: counts · mass: u or kg · charge: C",
      caption:
        "A count has no unit. The mass number 14 means 14 nucleons, not 14 kilograms or 14 atomic mass units exactly, because binding energy changes the mass slightly.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "A neutral carbon-14 atom has atomic number 6 and mass number 14. Find its numbers of protons, neutrons and electrons.",
      steps: [
        {
          move: "The atomic number gives the protons: Z = 6.",
          why:
            "The atomic number is defined as the number of protons, and it fixes the element as carbon.",
        },
        {
          move: "Neutrons = A − Z = 14 − 6 = 8.",
          why:
            "The mass number counts protons plus neutrons, so subtracting the protons leaves the neutrons.",
        },
        {
          move: "A neutral atom has electrons equal to protons, so 6 electrons.",
          why:
            "The positive and negative charges must balance for the atom to be neutral. An ion would have a different electron count.",
        },
      ],
      answer: "Carbon-14 has 6 protons, 8 neutrons and 6 electrons.",
    },
    {
      id: "w2",
      prompt:
        "A uranium-238 nucleus has atomic number 92 and mass number 238. Find its proton and neutron numbers.",
      steps: [
        {
          move: "Protons = atomic number = 92.",
          why:
            "The atomic number identifies uranium and counts its protons.",
        },
        {
          move: "Neutrons = mass number − atomic number = 238 − 92 = 146.",
          why:
            "The mass number includes both protons and neutrons. Subtracting the protons isolates the neutrons.",
        },
        {
          move: "The nucleus has 92 protons and 146 neutrons, for 238 nucleons in total.",
          why:
            "The total nucleon count matches the mass number, which is a check on the subtraction.",
        },
      ],
      answer: "Uranium-238 has 92 protons and 146 neutrons.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "The mass number is the same as the relative atomic mass on the periodic table.",
      whyItFails:
        "The mass number is an integer count of nucleons in one atom. The relative atomic mass is a weighted average of the isotopes in a natural sample and is often not a whole number. For chlorine, the mass number of an atom may be 35 or 37, while the relative atomic mass is about 35.5.",
      correction:
        "Distinguish a single atom from a sample. Use the mass number for one nuclide; use the weighted average for an element's natural abundance.",
      contrast: {
        wrong: "Chlorine's mass number is 35.5.",
        right: "A chlorine-35 atom has mass number 35; the relative atomic mass of the mixture is about 35.5.",
      },
    },
    {
      id: "m2",
      belief: "Isotopes have different chemical properties because they have different masses.",
      whyItFails:
        "Chemical properties are determined mainly by the electron arrangement, which is the same for isotopes of the same element because the proton number is the same. The mass difference affects physical properties and nuclear stability, but not the basic bonding behaviour.",
      correction:
        "Compare the electron configurations. Isotopes of an element have the same number of electrons in the same shells, so they form the same compounds.",
      contrast: {
        wrong: "Carbon-14 behaves chemically like a different element.",
        right: "Carbon-14 has the same chemistry as carbon-12 but a different mass and nuclear stability.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "An atom has 11 protons and 12 neutrons. What is its mass number?",
      hint: "Add the proton and neutron counts.",
      answer: "A = 11 + 12 = 23.",
      feedback: {
        correct: "You added the nucleon counts to get the mass number.",
        incorrect:
          "The mass number counts both protons and neutrons, so it is 23, not 11 or 12.",
      },
    },
    {
      id: "p2",
      prompt:
        "An atom has atomic number 17 and mass number 35. How many neutrons does it have?",
      hint: "Subtract the atomic number from the mass number.",
      answer: "35 − 17 = 18 neutrons.",
      feedback: {
        correct: "You subtracted the protons from the total nucleons.",
        incorrect:
          "Neutrons = 35 − 17 = 18. Adding would give the nucleon total, not the neutron count.",
      },
    },
    {
      id: "p3",
      prompt: "Why are atoms mostly empty space?",
      hint: "Compare the size of the nucleus with the size of the whole atom.",
      answer:
        "The nucleus is tiny compared with the atom, and the electrons occupy the much larger region outside it.",
      feedback: {
        correct: "You used the relative sizes of the nucleus and the atom.",
        incorrect:
          "The nucleus is about a hundred thousand times smaller than the atom, so most of the atom's volume contains no nucleus.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "A nitrogen-15 atom has atomic number 7 and mass number 15. How many protons does it have?",
      modelAnswer: "7 protons",
      marking: [
        "Uses the atomic number, not the mass number.",
        "States 7 protons.",
      ],
      check: { accepted: ["7", "7 protons", "seven"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A nitrogen-15 atom has atomic number 7 and mass number 15. How many neutrons does it have?",
      modelAnswer: "8 neutrons",
      marking: [
        "Subtracts the atomic number 7 from the mass number 15.",
        "States 8 neutrons.",
      ],
      check: { accepted: ["8", "8 neutrons", "eight"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain how the gold-foil experiment supports the nuclear model. Explain why isotopes share chemical properties.",
      modelAnswer:
        "Most alpha particles passed straight through the gold foil, some were deflected and a few bounced back. This is consistent with a tiny, dense, positively charged nucleus and mostly empty space. Isotopes have the same number of protons and therefore the same electron arrangement, so their chemical properties are the same; they differ in neutron number, which changes mass and nuclear stability but not the basic bonding.",
      marking: [
        "Describes the scattering pattern of most, some and few alpha particles.",
        "Connects the pattern to a small dense positive nucleus.",
        "Explains that isotopes share an electron arrangement and differ in neutrons.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A sample of chlorine is 75% chlorine-35 and 25% chlorine-37. Calculate its relative atomic mass.",
      modelAnswer: "35.5",
      marking: [
        "Multiplies each isotope mass by its fractional abundance: 0.75 × 35 and 0.25 × 37.",
        "Adds the contributions to get 35.5.",
      ],
      check: { accepted: ["35.5", "35.5 u", "35.5 amu"] },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A sample of magnesium contains 79% magnesium-24, 10% magnesium-25 and 11% magnesium-26. Calculate its relative atomic mass. Explain why the answer is not a whole number. State an assumption.",
      whyItTransfers:
        "The lesson counts nucleons in a single atom. The sample calculation moves from one atom to a weighted mixture, so the learner must use abundances and interpret an average rather than a count.",
      answer:
        "Relative atomic mass = 0.79 × 24 + 0.10 × 25 + 0.11 × 26 = 18.96 + 2.50 + 2.86 = 24.32. The answer is not a whole number because it is a weighted average over atoms with different mass numbers. The calculation assumes the quoted percentages are accurate and that no other isotopes contribute significantly.",
      marking: [
        "Multiplies each mass number by its fractional abundance.",
        "Adds the contributions to get about 24.3.",
        "Explains the average and states an assumption about the abundances.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What does the atomic number represent?",
      answer: "The number of protons in the nucleus; it identifies the element.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What does the mass number represent?",
      answer: "The total number of protons and neutrons in the nucleus.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "What are isotopes?",
      answer:
        "Atoms of the same element with the same proton number but different neutron numbers.",
      when: "month-later",
    },
  ],
  summary: [
    "The nucleus contains protons and neutrons and is tiny compared with the atom.",
    "Atomic number counts protons; mass number counts protons plus neutrons.",
    "A neutral atom has electrons equal to its protons.",
    "Isotopes differ in neutrons, so they have different masses but the same chemistry.",
  ],
});

export const PHYSICS_RADIOACTIVITY = defineGapLesson({
  conceptId: "radioactivity",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, atomic structure: radioactive decay, nuclear radiation and half-life",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE physics subject content for radioactivity. The half-life examples are original.",
  },
  objectives: [
    {
      statement:
        "Describe alpha, beta and gamma radiation in terms of what they are and how they penetrate matter.",
      evidence:
        "The learner states that alpha is stopped by paper, beta by a few millimetres of aluminium and gamma is reduced by thick lead.",
    },
    {
      statement:
        "Use half-life to find the mass or activity remaining after a number of half-lives.",
      evidence:
        "For 80 g with a 5-day half-life, the learner finds 10 g remains after 15 days.",
    },
    {
      statement:
        "Explain why radioactive decay is random and why a large sample still shows a predictable pattern.",
      evidence:
        "The learner distinguishes the unpredictable decay of one nucleus from the statistical regularity of a large population.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["atoms-nucleus", "growth-decay"],
    check: [
      {
        id: "d1",
        question: "What is an isotope?",
        answer:
          "An atom of the same element with a different number of neutrons.",
        targets: ["atoms-nucleus"],
      },
      {
        id: "d2",
        question: "What does exponential decay mean?",
        answer:
          "A quantity falls by a constant factor in each equal time interval.",
        targets: ["growth-decay"],
      },
    ],
  },
  introduction: {
    hook:
      "A radioactive source cannot be switched off. No one can say when a given nucleus will decay. Yet a sample of thousands of nuclei follows a reliable pattern. After one half-life, half of them have decayed. One event is random. A large sample is predictable. Half-life links the two.",
    why:
      "Radioactivity is often taught as three radiations and a formula. The deeper idea is that unstable nuclei decay at random. They release energy and become different nuclei. Alpha and beta decay change the number of protons, so the element changes. Gamma decay changes only the energy. Half-life turns a random process into a clock. That is why dating, medicine and safety all use it.",
  },
  explanation: [
    {
      heading: "Three radiations with different penetration",
      paragraphs: [
        "An alpha particle is two protons and two neutrons. That is the same as a helium nucleus. It is heavy and it has a double positive charge. It pulls electrons off the atoms it passes, so it loses energy fast. A sheet of paper stops it. So does a few centimetres of air. That short range is why alpha is safe outside the body and harmful inside it.",
        "A beta particle is a fast electron. A neutron in the nucleus turns into a proton and gives off that electron. Beta is much lighter than alpha. It knocks electrons off atoms far less often, so it keeps going for longer. A few millimetres of aluminium stop it. A thick block of plastic also works.",
        "Gamma radiation is a high-energy electromagnetic wave. It has no charge and no mass. It passes through most matter and weakly ionises what it meets. Thick lead or concrete reduces it. A thin sheet of paper or aluminium does almost nothing to it. The intensity falls as the beam spreads and as the material absorbs it.",
      ],
    },
    {
      heading: "Decay changes the nucleus",
      paragraphs: [
        "Alpha decay removes two protons and two neutrons from the nucleus. The mass number falls by 4. The atomic number falls by 2. The atom becomes a different element. Beta decay keeps the mass number the same and raises the atomic number by 1. Gamma emission changes neither number. It only removes extra energy from an excited nucleus.",
        "Charge and nucleon number are conserved in every decay. In beta decay the electron carries away a negative charge. The nucleus is left with one more positive charge. The total charge before and after is the same. A neutrino also leaves in beta decay. GCSE courses often leave that particle out, so this picture is simplified rather than complete.",
      ],
    },
    {
      heading: "Half-life and the statistics of large samples",
      paragraphs: [
        "Half-life is the time for half the nuclei in a sample to decay. After one half-life, half remain. After two, one quarter remain. After three, one eighth remain. Take 80 g with a half-life of 5 days. Fifteen days is three half-lives. The mass goes 80 g, then 40 g, then 20 g, then 10 g. Activity in becquerels halves in the same way.",
        "A single decay cannot be predicted. A nucleus does not age. It is not more likely to decay tomorrow than today. The half-life describes a large group of nuclei, not one of them. With only a few atoms the count jumps about. The smooth halving curve appears only when many nuclei are present. The pattern also assumes no new source and nothing lost.",
      ],
    },
    {
      heading: "Measuring activity and staying safe",
      paragraphs: [
        "Activity is measured in becquerels. One becquerel is one decay each second. A detector reading always includes background radiation. Background comes from rocks, cosmic rays, food and radon gas. That is why a reading is compared with a background count first. Absorbed dose is measured in grays. It says how much energy the body takes in.",
        "Distance, shielding and time are the three controls. Hold a source with tongs. Keep it away from the body. Put lead or concrete between you and it. Do not stay near it longer than the task needs. A weak source is safe if it is shielded. Hold it only for a short time. A source that cannot be switched off is still safe. Use it with care.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "n is the number of half-lives, a count with no unit; remaining and initial are amounts in grams. The formula says remaining equals initial times (1/2) raised to the power n, which halves the amount n times.",
      notation: "remaining = initial × (1/2)ⁿ",
      caption:
        "For 80 g and three half-lives, remaining = 80 × (1/2)³ = 10 g. The exponent counts half-lives, not days.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "A is activity in becquerels; A₀ is the starting activity in becquerels; n is the number of half-lives, a count with no unit. The formula says A equals A₀ times (1/2) raised to the power n.",
      notation: "A = A₀ × (1/2)ⁿ",
      caption:
        "A source of 800 Bq after three half-lives has activity 100 Bq. The becquerel is one decay per second.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "A is activity in becquerels (Bq); t is time in seconds (s); absorbed dose is in grays (Gy). The key shows the units used in half-life calculations.",
      notation: "A: Bq · t: s · dose: Gy",
      caption:
        "A becquerel is one nuclear decay per second. The half-life may be quoted in seconds, days or years; convert the elapsed time to the same unit before counting half-lives.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "A sample contains 80 g of a radioactive isotope with a half-life of 5 days. How much remains after 15 days?",
      steps: [
        {
          move: "Find the number of half-lives: 15 days / 5 days = 3.",
          why:
            "The elapsed time must be divided by the half-life to count how many halvings have occurred.",
        },
        {
          move: "Halve the mass three times: 80 g → 40 g → 20 g → 10 g.",
          why:
            "Each half-life leaves half of the previous amount. Three halvings multiply the original by one eighth.",
        },
        {
          move: "The remaining mass is 10 g.",
          why:
            "This is the undecayed material. The rest has transformed into other nuclei and radiation.",
        },
      ],
      answer: "10 g remains after 15 days.",
    },
    {
      id: "w2",
      prompt:
        "A source has an activity of 800 Bq and a half-life of 2 hours. What is its activity after 6 hours?",
      steps: [
        {
          move: "Number of half-lives = 6 h / 2 h = 3.",
          why:
            "The elapsed time is three times the half-life, so the activity halves three times.",
        },
        {
          move: "Halve three times: 800 Bq → 400 Bq → 200 Bq → 100 Bq.",
          why:
            "Activity is proportional to the number of undecayed nuclei, so it follows the same halving pattern.",
        },
        {
          move: "The activity is 100 Bq.",
          why:
            "One becquerel is one decay per second, so the source now decays 100 times per second.",
        },
      ],
      answer: "The activity is 100 Bq after 6 hours.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "After two half-lives, all the radioactive material has gone.",
      whyItFails:
        "Each half-life removes half of what remains, not half of the original total. After two half-lives, one quarter remains; after three, one eighth. The amount approaches zero but never reaches it in a finite number of half-lives.",
      correction:
        "Halve the remaining amount at each step. Do not subtract half the original each time.",
      contrast: {
        wrong: "Two half-lives leave 0 g.",
        right: "Two half-lives leave one quarter of the original mass.",
      },
    },
    {
      id: "m2",
      belief: "A radioactive nucleus becomes more likely to decay as it gets older.",
      whyItFails:
        "Decay is random and it has no memory. A nucleus does not age. Its chance of decaying in the next second is the same however long it has existed. The half-life describes the population, not the individual.",
      correction:
        "Separate the individual from the sample. Any one nucleus may decay at any time; the half-life is the time for half of a large sample to decay.",
      contrast: {
        wrong: "An old nucleus is due to decay.",
        right: "Each nucleus has the same probability per unit time; the sample follows a half-life.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A 40 g sample has a half-life of 3 years. How much remains after 9 years?",
      hint: "Count how many half-lives fit into 9 years, then halve that many times.",
      answer: "Three half-lives, so 40 → 20 → 10 → 5 g.",
      feedback: {
        correct: "You counted three half-lives and halved three times.",
        incorrect:
          "9 years is three half-lives, so 5 g remains. Subtracting 20 g per half-life would be wrong.",
      },
    },
    {
      id: "p2",
      prompt: "Which radiation is stopped by a sheet of paper?",
      hint: "Think about which radiation is the most strongly ionising.",
      answer: "Alpha radiation.",
      feedback: {
        correct: "You linked strong ionisation to a short range.",
        incorrect:
          "Alpha particles are the most ionising and are stopped by paper; beta needs aluminium and gamma needs thick lead.",
      },
    },
    {
      id: "p3",
      prompt:
        "Why can the decay of a single nucleus not be predicted, even though the half-life is known?",
      hint: "The half-life describes a large sample, not one nucleus.",
      answer:
        "Decay is random for each nucleus; the half-life is a statistical property of a large population.",
      feedback: {
        correct: "You separated the random individual event from the statistical sample.",
        incorrect:
          "The half-life does not schedule a particular nucleus. It describes the fraction of a large sample that decays in a given time.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "A 120 g sample has a half-life of 8 days. How much remains after 32 days?",
      modelAnswer: "7.5 g",
      marking: [
        "Counts 32/8 = 4 half-lives.",
        "Halves 120 g four times to get 7.5 g.",
      ],
      check: { accepted: ["7.5 g", "7.5g", "7.5"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A source has an activity of 2,400 Bq and a half-life of 3 hours. What is its activity after 12 hours?",
      modelAnswer: "150 Bq",
      marking: [
        "Counts 12/3 = 4 half-lives.",
        "Halves 2,400 Bq four times to get 150 Bq.",
      ],
      check: { accepted: ["150 Bq", "150Bq", "150"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why alpha is more ionising but less penetrating than gamma. Explain why a half-life can date a sample.",
      modelAnswer:
        "Alpha particles are heavy and carry a double positive charge, so they interact strongly with matter and lose energy quickly, giving high ionisation and a short range. Gamma rays are electromagnetic waves with no charge and interact weakly, so they penetrate farther but ionise less. A half-life is a fixed time for half of a sample to decay, so measuring the remaining fraction gives the elapsed time.",
      marking: [
        "Links alpha's charge and mass to strong ionisation and short range.",
        "Contrasts gamma's weak interaction with its greater penetration.",
        "Explains that the remaining fraction encodes the number of half-lives elapsed.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A source starts with an activity of 640 Bq and has a half-life of 6 hours. How long does it take for the activity to fall to 40 Bq?",
      modelAnswer: "24 hours",
      marking: [
        "Counts the halvings: 640 → 320 → 160 → 80 → 40, which is four half-lives.",
        "Multiplies 4 by 6 hours to get 24 hours.",
      ],
      check: { accepted: ["24 hours", "24 h", "24h", "24"] },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A bone sample contains 12 g of carbon-14 when a living organism dies. The half-life of carbon-14 is 5,700 years. After how many years will 1.5 g remain, and why is the method unreliable for a sample older than about 50,000 years? State an assumption.",
      whyItTransfers:
        "The lesson halves a mass over a known number of half-lives. The dating problem asks for the time rather than the remaining mass, and the reliability question requires reasoning about measurable amounts.",
      answer:
        "1.5 g is one eighth of 12 g, so three half-lives have passed. The time is 3 × 5,700 = 17,100 years. After about 50,000 years, roughly nine half-lives have passed and the remaining carbon-14 is a tiny fraction of the original, so contamination and measurement uncertainty dominate. The calculation assumes the initial amount is known, the half-life is constant, and no carbon has entered or left the sample.",
      marking: [
        "Recognises 1.5 g as one eighth and counts three half-lives.",
        "Multiplies by 5,700 to get 17,100 years.",
        "Explains the small remaining fraction and states an assumption about contamination or closure.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What are alpha, beta and gamma radiation?",
      answer:
        "Alpha is a helium nucleus, beta is a fast electron, and gamma is a high-energy electromagnetic wave.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is half-life?",
      answer:
        "The time for half the nuclei in a sample to decay, or for the activity to halve.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why is radioactive decay described as random?",
      answer:
        "The time at which an individual nucleus decays cannot be predicted; only the behaviour of a large sample is statistical.",
      when: "month-later",
    },
  ],
  summary: [
    "Alpha, beta and gamma differ in charge, mass, ionisation and penetration.",
    "Alpha decay lowers the mass number by 4 and the atomic number by 2. Beta decay raises the atomic number by 1.",
    "Half-life is the time for half a sample to decay. Each half-life leaves half of what remains.",
    "One decay is random. A large sample follows a predictable pattern.",
  ],
});

export const PHYSICS_GRAVITY_FIELDS = defineGapLesson({
  conceptId: "gravity-fields",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, forces: gravitational fields, weight and the inverse-square law",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE physics subject content for gravity and gravitational fields. The Earth and orbit examples are original.",
  },
  objectives: [
    {
      statement:
        "Calculate the gravitational force between two masses using Newton's law of gravitation.",
      evidence:
        "The learner uses F = Gm₁m₂/r² and reports the force with its unit.",
    },
    {
      statement:
        "Explain the inverse-square relationship between distance and gravitational field strength.",
      evidence:
        "The learner states that doubling the distance quarters the field strength and applies it to a weight calculation.",
    },
    {
      statement:
        "Explain why an orbiting satellite is falling around Earth rather than escaping it.",
      evidence:
        "The learner describes gravity as the centripetal force that continuously changes the satellite's direction.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["newton-laws", "proportion"],
    check: [
      {
        id: "d1",
        question: "State Newton's second law and explain what a resultant force does to a moving object.",
        answer:
          "F = ma: a resultant force changes the object's velocity, giving an acceleration in the direction of the force. A perpendicular resultant force changes direction without changing speed.",
        targets: ["newton-laws"],
      },
      {
        id: "d2",
        question: "What happens to y when x is doubled in an inverse-square relationship?",
        answer: "y becomes one quarter of its original value.",
        targets: ["proportion"],
      },
    ],
  },
  introduction: {
    hook:
      "The Moon does not fall into the Earth. The Space Station does not float free of gravity. Both are falling all the time. They move sideways fast enough to keep missing the ground. Gravity is the force that holds them in orbit. Its strength falls with the square of the distance.",
    why:
      "Gravity is the first force a learner meets that acts at a distance. Nothing touches. The inverse-square law explains why weight changes with height. It also explains why distant planets move more slowly. The orbit part corrects a common belief. Astronauts are not weightless because gravity has gone. This lesson connects the force law to field strength, then to circular motion.",
  },
  explanation: [
    {
      heading: "Every mass attracts every other mass",
      paragraphs: [
        "Every mass pulls on every other mass. Newton's law of gravitation gives the size of that pull. The force is proportional to both masses. It is inversely proportional to the square of the distance. The constant G is the gravitational constant. The pull always attracts, and it acts along the line between the centres.",
        "Weight and mass are not the same thing. Mass is the amount of matter, in kilograms. Weight is the pull of gravity on that mass, in newtons. Your mass would not change on the Moon. Your weight would be about one sixth as large. Each kilogram there is pulled by a weaker field.",
        "A uniform sphere behaves as if all its mass sat at the centre. That is why we can treat the Earth as a point mass. Satellite sums use the distance from the centre, not the surface. The model assumes point masses or uniform spheres. It ignores the Earth's spin. The spin makes weight slightly less at the equator than at the poles.",
      ],
    },
    {
      heading: "Field strength is force per unit mass",
      paragraphs: [
        "Gravitational field strength g is the force on each kilogram. Near the Earth's surface it is about 9.8 N/kg. A 1 kg mass therefore weighs 9.8 N. The field is weaker far from Earth. For a spherical mass, g = GM/r². That is the force law divided by the test mass.",
        "The inverse-square law is a ratio you can use. Double the distance from the centre and the field falls to one quarter. At twice the Earth's radius, g is about 2.45 N/kg. A 100 kg astronaut weighs 245 N there, not 980 N. The mass is still 100 kg. Only the weight changes. Distance is always measured from the centre.",
        "A field diagram shows the pull with arrows. The arrows point towards the mass that makes the field. They sit closer together where the field is stronger. Near the surface the arrows are almost parallel. That is why g is nearly constant across a classroom. Across a whole planet the arrows spread out.",
      ],
    },
    {
      heading: "Orbits are continuous free fall",
      paragraphs: [
        "A satellite moves sideways very fast. The Earth's surface curves away beneath it. Gravity pulls it down by about the same amount each second. So the satellite keeps missing the ground. Gravity supplies the centripetal force. It changes the direction of the velocity, not its size. This is free fall, and it is why objects seem to float.",
        "A geostationary satellite takes 24 hours for one orbit. It sits above the equator and moves with the Earth's spin. So it stays above one point on the ground. A lower orbit sits in a stronger field. It needs a higher speed, and its period is shorter. The model assumes a circular orbit and a spherical Earth. Real orbits are slightly elliptical.",
        "An orbit can also be elliptical. Then the distance from the centre keeps changing. The satellite moves fastest when it is closest. It moves slowest when it is farthest away. Energy is conserved along the path. A launch needs a high enough sideways speed, or the payload falls back.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "F is gravitational force in newtons; G is the gravitational constant in N m²/kg²; m₁ and m₂ are masses in kilograms; r is distance in metres. The formula says F equals G times m₁ times m₂ divided by r squared.",
      notation: "F = Gm₁m₂/r²",
      caption:
        "Doubling either mass doubles the gravitational force. Doubling the separation r makes the force one quarter as large.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "g is field strength in N/kg; F is force (N); m and M are small and planet masses (kg); G is the gravitational constant (N m²/kg²); r is distance in m. The formula gives g = F/m = GM/r squared.",
      notation: "g = F/m = GM/r²",
      caption:
        "At Earth's surface, g is about 9.8 N/kg. At twice the radius, the field strength is one quarter as large.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "F is force in N; m is mass in kg; r is distance in m; g is field strength in N/kg; G is the gravitational constant in N m²/kg². The key shows the units; m² means metres squared.",
      notation: "F: N · m: kg · r: m · g: N/kg · G: N m²/kg²",
      caption:
        "The units of G make the gravitational formula give newtons. Field strength in N/kg is numerically the same as acceleration in m/s².",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Calculate the weight of a 100 kg astronaut at Earth's surface. Take g = 9.8 N/kg.",
      steps: [
        {
          move: "Use W = mg.",
          why:
            "Weight is the gravitational force on the mass. The field strength g tells you the force per kilogram.",
        },
        {
          move: "Substitute W = 100 kg × 9.8 N/kg.",
          why:
            "The kilograms cancel, leaving newtons. The mass is 100 kg, but the weight depends on the field strength.",
        },
        {
          move: "W = 980 N.",
          why:
            "This is the gravitational force at the surface. At a higher altitude, g would be smaller and the weight would be less.",
        },
      ],
      answer: "The astronaut weighs 980 N at Earth's surface.",
    },
    {
      id: "w2",
      prompt:
        "At twice Earth's radius from the centre, what is the gravitational field strength? Take the surface value as 9.8 N/kg.",
      steps: [
        {
          move: "The field strength follows an inverse-square law, so g ∝ 1/r².",
          why:
            "Doubling the distance from the centre increases r² by a factor of four, so g falls by a factor of four.",
        },
        {
          move: "Calculate g = 9.8 N/kg / 4.",
          why:
            "The surface value is at one Earth radius; at twice that distance, the field is one quarter as strong.",
        },
        {
          move: "g = 2.45 N/kg.",
          why:
            "A 100 kg astronaut would weigh 245 N there. The mass is unchanged; only the gravitational force is smaller.",
        },
      ],
      answer: "The field strength is 2.45 N/kg.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Astronauts on the International Space Station are weightless because there is no gravity there.",
      whyItFails:
        "The station is only a few hundred kilometres above the surface, where Earth's gravity is still almost as strong as at the ground. The astronauts and the station are both falling around Earth at the same rate, so they appear to float relative to the station. This is free fall, not the absence of gravity.",
      correction:
        "Distinguish apparent weightlessness from zero gravity. Gravity provides the centripetal force for the orbit, and everything inside the station is in the same free fall.",
      contrast: {
        wrong: "There is no gravity in orbit, so astronauts float.",
        right: "Gravity is still strong; astronauts float because they and the station are falling together.",
      },
    },
    {
      id: "m2",
      belief: "Doubling the distance between two masses halves the gravitational force.",
      whyItFails:
        "The force follows an inverse-square law, so doubling the distance reduces the force to one quarter, not one half. The square applies to the distance, not to the force.",
      correction:
        "Square the distance factor before taking the reciprocal. A factor of 2 in distance gives a factor of 4 in the denominator.",
      contrast: {
        wrong: "Double the distance, halve the force.",
        right: "Double the distance, quarter the force.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "What is the weight of a 60 kg person where g = 9.8 N/kg?",
      hint: "Multiply the mass by the gravitational field strength.",
      answer: "W = 60 × 9.8 = 588 N.",
      feedback: {
        correct: "You multiplied mass by field strength and kept the force unit.",
        incorrect:
          "Weight is 60 × 9.8 = 588 N. The mass is 60 kg, but weight is a force.",
      },
    },
    {
      id: "p2",
      prompt:
        "If the distance between two masses is tripled, what happens to the gravitational force?",
      hint: "The force is inversely proportional to the square of the distance.",
      answer: "It becomes one ninth of its original value.",
      feedback: {
        correct: "You squared the distance factor and took the reciprocal.",
        incorrect:
          "Tripling the distance makes the denominator nine times larger, so the force is one ninth, not one third.",
      },
    },
    {
      id: "p3",
      prompt: "Why does a satellite not fall straight down?",
      hint: "It has a sideways velocity as well as a downward acceleration.",
      answer:
        "Its sideways velocity carries it around Earth as it falls, so it continuously misses the surface.",
      feedback: {
        correct: "You described the orbit as continuous free fall with a tangential velocity.",
        incorrect:
          "Gravity does pull the satellite down, but its sideways motion makes it curve around Earth instead of hitting it.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Calculate the gravitational force between Earth and the Moon. Earth is 6.0 × 10²⁴ kg, the Moon is 7.4 × 10²² kg,\nand their centres are 3.8 × 10⁸ m apart. Take G = 6.67 × 10⁻¹¹ N m²/kg². Give your answer to two significant figures.",
      modelAnswer: "2.1 × 10²⁰ N",
      marking: [
        "Uses F = Gm₁m₂/r² and squares the separation.",
        "Computes about 2.05 × 10²⁰ N, reported as 2.1 × 10²⁰ N.",
      ],
      check: { accepted: ["2.1 × 10²⁰ N", "2.1 x 10^20 N", "2.05 × 10²⁰ N", "2.05 x 10^20 N"] },
      feedback: {
        correct:
          "Substituting into F = Gm₁m₂/r² with r = 3.8 × 10⁸ m squared gives about 2.05 × 10²⁰ N, which is 2.1 × 10²⁰ N to two significant figures.",
        incorrect:
          "Use F = Gm₁m₂/r² and square the separation: (3.8 × 10⁸)² = 1.444 × 10¹⁷. The result is about 2.05 × 10²⁰ N, so 2.1 × 10²⁰ N to two significant figures. Forgetting to square r, or dropping the 10²⁴ and 10²² powers, changes the answer by many orders of magnitude.",
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "At three Earth radii from the centre, what is the gravitational field strength? Take the surface value as 9.8 N/kg.",
      modelAnswer: "1.1 N/kg",
      marking: [
        "Uses the inverse-square law: tripling r makes r² nine times larger.",
        "Divides 9.8 by 9 to get about 1.09 N/kg, reported as 1.1 N/kg.",
      ],
      check: { accepted: ["1.1 N/kg", "1.09 N/kg", "1.1 N kg^-1", "1.1"] },
      feedback: {
        correct:
          "Field strength obeys an inverse-square law: at three radii, g = 9.8 ÷ 3² = 9.8 ÷ 9 ≈ 1.09 N/kg, or 1.1 N/kg.",
        incorrect:
          "The field falls with the square of the distance, not the distance itself. Three radii give g = 9.8 ÷ 9 ≈ 1.1 N/kg, not 9.8 ÷ 3 = 3.3 N/kg.",
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why field strength falls with distance. Explain why an orbiting astronaut seems weightless. Explain why a geostationary satellite stays overhead.",
      modelAnswer:
        "The field strength is the force per unit mass, and the force is inversely proportional to the square of the distance from the centre, so g decreases as distance increases. An astronaut in orbit is in free fall with the spacecraft, so both accelerate together and the astronaut appears to float; gravity is still acting. A geostationary satellite has a 24-hour period, orbits above the equator and moves in the same direction as Earth's rotation, so it stays above the same point.",
      marking: [
        "Connects the inverse-square force law to the decrease in g.",
        "Explains apparent weightlessness as free fall, not zero gravity.",
        "States the 24-hour period and equatorial, same-direction orbit for geostationary.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A 500 kg satellite orbits Earth at a distance of 7.0 × 10⁶ m from the centre. Use g = GM/r² with GM = 3.98 × 10¹⁴ m³/s². Find the field strength and the gravitational force. Explain why the force does not change the satellite's speed. The orbit is circular. State an assumption.",
      whyItTransfers:
        "The lesson calculates surface weight and a field-strength ratio. The satellite problem uses the field strength at a non-surface distance and connects the force to circular motion, so the learner must reason beyond a simple weight calculation.",
      answer:
        "g = GM/r² = 3.98 × 10¹⁴ / (7.0 × 10⁶)² ≈ 8.1 N/kg. The force is F = mg = 500 × 8.1 ≈ 4,050 N. In a circular orbit the force is perpendicular to the velocity, so it changes the direction of motion but not the speed. The calculation assumes a circular orbit and a spherically symmetric Earth.",
      marking: [
        "Squares the distance and divides GM by it to get about 8.1 N/kg.",
        "Multiplies by 500 kg to get about 4,050 N.",
        "Explains that a perpendicular force changes direction, not speed, and states an assumption.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "State Newton's law of gravitation.",
      answer:
        "The force between two masses is proportional to their product and inversely proportional to the square of their separation: F = Gm₁m₂/r².",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What happens to gravitational field strength when distance is doubled?",
      answer: "It becomes one quarter as strong, because g is inversely proportional to r².",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why does a satellite stay in orbit instead of falling straight down?",
      answer:
        "It has a sideways velocity, so it continuously falls around Earth rather than into it.",
      when: "month-later",
    },
  ],
  summary: [
    "Every mass attracts every other mass with F = Gm₁m₂/r².",
    "Gravitational field strength is force per unit mass and follows an inverse-square law.",
    "Orbiting objects are in continuous free fall; gravity provides the centripetal force.",
    "A geostationary satellite has a 24-hour period above the equator and stays over one point.",
  ],
});

export const PHYSICS_ASTROPHYSICS = defineGapLesson({
  conceptId: "astrophysics",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, space physics: orbits, stellar life cycles, redshift and the expanding universe",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE physics subject content for astrophysics. The orbital and redshift examples are original.",
  },
  objectives: [
    {
      statement:
        "Explain how gravity keeps planets and satellites in orbit and why orbital speed depends on radius.",
      evidence:
        "The learner describes gravity as the centripetal force and explains that a smaller orbit requires a faster speed.",
    },
    {
      statement:
        "Describe the life cycle of a star and how the outcome depends on its mass.",
      evidence:
        "The learner distinguishes a Sun-like star's white dwarf end from a massive star's neutron star or black hole.",
    },
    {
      statement:
        "Use Hubble's law to relate redshift to distance and explain why it supports an expanding universe.",
      evidence:
        "For H₀ = 70 km/s/Mpc and a galaxy 100 Mpc away, the learner finds a recession speed of about 7,000 km/s.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["gravity-fields", "waves-basics"],
    check: [
      {
        id: "d1",
        question: "What force keeps a satellite in orbit?",
        answer:
          "Gravity, acting as the centripetal force toward the body being orbited.",
        targets: ["gravity-fields"],
      },
      {
        id: "d2",
        question: "What happens to the wavelength of a wave moving away from an observer?",
        answer:
          "It increases, which is a redshift for light.",
        targets: ["waves-basics"],
      },
    ],
  },
  introduction: {
    hook:
      "Light from far galaxies is shifted towards the red end. The farther the galaxy, the bigger the shift. That pattern is Hubble's law. It is the main evidence that the universe is expanding. The same gravity that holds a satellite in orbit also builds stars. It decides whether a star ends as a white dwarf, a neutron star or a black hole.",
    why:
      "Astrophysics uses familiar physics on a huge scale. Orbits use gravity and circular motion. Stars use gravity, pressure and nuclear fusion. Redshift uses wave properties. These topics look separate, but they share one question: how do we know? The evidence for expansion is a link between distance and speed. It is not a picture of the Big Bang. This lesson keeps the evidence and the model apart.",
  },
  explanation: [
    {
      heading: "Orbits are governed by gravity",
      paragraphs: [
        "A planet orbits a star because gravity pulls it inward. That pull is the centripetal force. It changes the planet's direction, not its speed. A smaller orbit needs a faster speed for the same star. That is why Mercury orbits faster than Neptune.",
        "The orbital period is the time for one complete orbit. In a circular orbit, speed is the circumference divided by the period. The model assumes a circular orbit. It also assumes the star is much heavier than the planet. An elliptical orbit has a speed that changes along the path.",
        "The same rule explains a satellite around the Earth. Gravity supplies the inward force. A higher orbit is farther from the mass. The pull there is weaker, so the orbit is slower. That is why the Space Station circles the Earth in about 90 minutes. The Moon takes about 27 days.",
      ],
    },
    {
      heading: "Stars form, fuse and die",
      paragraphs: [
        "Stars form from clouds of gas and dust. Gravity pulls the cloud inward. The core heats up as it compresses. Hydrogen nuclei then fuse into helium. The energy released pushes outward and balances gravity. A star spends most of its life fusing hydrogen in its core. That long stage is the main sequence.",
        "When the core runs out of hydrogen, it contracts. The outer layers expand, and a Sun-like star becomes a red giant. It later sheds those layers and leaves a white dwarf. A much heavier star can fuse heavier elements. It may explode as a supernova. What is left can be a neutron star or a black hole. Mass decides the ending.",
        "The colour of a star tells us its surface temperature. Blue-white stars are hotter than orange stars. A star's mass sets its temperature and its brightness. Heavier stars burn their fuel much faster. They live for a few million years. A star like the Sun lasts about ten billion years.",
      ],
    },
    {
      heading: "Redshift and the expanding universe",
      paragraphs: [
        "Light from a source moving away has a longer wavelength. The spectrum shifts towards the red end. We call this redshift. For speeds well below light speed, the size of the shift gives the recession speed. Hubble found a simple pattern. Recession speed is proportional to distance, so v = H₀d. At 100 Mpc with H₀ = 70 km/s/Mpc, v is 7,000 km/s.",
        "This relation is evidence that the universe is expanding. The farther a galaxy is, the faster it moves away. It does not mean Earth is at the centre. The same pattern would be seen from any galaxy. The model assumes H₀ is the same everywhere. It also assumes each galaxy's own motion is small. At very large distances, the straight-line law needs correction.",
        "The shift is measured with dark lines in the spectrum. Each line sits at a known wavelength in the laboratory. In a galaxy's light, the same lines sit at longer wavelengths. The ratio of the change to the rest wavelength gives the redshift. That is how recession speed is found without visiting the galaxy.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "v is orbital speed in metres per second; r is orbit radius in metres; T is orbital period in seconds; π is pi, the circle number. The formula says speed equals circumference 2πr divided by period T.",
      notation: "v = 2πr/T",
      caption:
        "A geostationary orbit with r = 4.22 × 10⁷ m and T = 86,400 s has v ≈ 3.1 × 10³ m/s.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "v is recession speed in kilometres per second; d is galaxy distance in megaparsecs, a length unit; H₀ is the Hubble constant in km/s per megaparsec. The formula v = H₀d says recession speed equals the Hubble constant times distance.",
      notation: "v = H₀d",
      caption:
        "With H₀ = 70 km/s/Mpc and d = 100 Mpc, v = 7,000 km/s. The units cancel to leave a speed.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "s is seconds; v is speed in m/s; T is period in s; r is radius in m; d is distance in megaparsecs, a length unit; H₀ is the Hubble constant in km/s/Mpc. The key shows the units.",
      notation: "v: m/s or km/s · T: s · r: m · d: Mpc · H₀: km/s/Mpc",
      caption:
        "The Hubble constant's unit is speed divided by distance, which is one divided by time. The megaparsec is a distance unit used for galaxies.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "A satellite orbits at a radius of 4.22 × 10⁷ m with a period of 86,400 s. Calculate its orbital speed.",
      steps: [
        {
          move: "Find the circumference: 2πr = 2π × 4.22 × 10⁷ m ≈ 2.65 × 10⁸ m.",
          why:
            "The satellite travels one circumference in one period, so the circumference is the distance covered.",
        },
        {
          move: "Use v = 2πr/T.",
          why:
            "Speed is distance divided by time. The period is the time for one complete orbit.",
        },
        {
          move: "Substitute v ≈ 2.65 × 10⁸ m / 86,400 s ≈ 3.1 × 10³ m/s.",
          why:
            "The result is about 3.1 km/s. A geostationary satellite must travel this fast to stay above the same point.",
        },
      ],
      answer: "The orbital speed is about 3.1 × 10³ m/s.",
    },
    {
      id: "w2",
      prompt:
        "A galaxy is 100 Mpc away. Using H₀ = 70 km/s/Mpc, calculate its recession speed.",
      steps: [
        {
          move: "Use Hubble's law v = H₀d.",
          why:
            "The recession speed is proportional to distance, with the Hubble constant as the constant of proportionality.",
        },
        {
          move: "Substitute v = 70 km/s/Mpc × 100 Mpc.",
          why:
            "The megaparsec units cancel, leaving kilometres per second.",
        },
        {
          move: "v = 7,000 km/s.",
          why:
            "The galaxy is receding at about 7,000 km/s. A galaxy twice as far would recede twice as fast.",
        },
      ],
      answer: "The recession speed is 7,000 km/s.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "The universe is expanding into empty space from a centre where the Big Bang happened.",
      whyItFails:
        "The expansion is a stretching of space between galaxies, not galaxies flying outward through a pre-existing space from a central point. Every observer sees distant galaxies receding, so no galaxy is at a privileged centre. The Big Bang happened everywhere at once, not at a single location.",
      correction:
        "Describe expansion as increasing separation between galaxies, with no centre. The redshift–distance relation is the evidence, not a map of a blast.",
      contrast: {
        wrong: "Galaxies fly away from a central explosion point.",
        right: "Space expands between galaxies; the pattern looks the same from any galaxy.",
      },
    },
    {
      id: "m2",
      belief: "All stars end as black holes if they are old enough.",
      whyItFails:
        "The end state depends on mass. A Sun-like star leaves a white dwarf; a more massive star can leave a neutron star or, above a higher mass threshold, a black hole. Age alone does not determine the outcome.",
      correction:
        "Compare the star's mass with the thresholds for white dwarf, neutron star and black hole formation. The life cycle branches by mass.",
      contrast: {
        wrong: "Every old star becomes a black hole.",
        right: "Sun-like stars become white dwarfs; only the most massive stars can become black holes.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A satellite orbits at 8,000 m/s with a period of 5,000 s. What is the orbital radius?",
      hint: "Rearrange v = 2πr/T to make r the subject.",
      answer: "r = vT/(2π) = 8,000 × 5,000/(2π) ≈ 6.37 × 10⁶ m.",
      feedback: {
        correct: "You rearranged the orbital-speed relationship and kept the units.",
        incorrect:
          "Multiply speed by period to get the circumference, then divide by 2π: about 6.37 × 10⁶ m.",
      },
    },
    {
      id: "p2",
      prompt:
        "A galaxy at 50 Mpc recedes at 3,500 km/s. What is the Hubble constant?",
      hint: "Rearrange v = H₀d to make H₀ the subject.",
      answer: "H₀ = 3,500/50 = 70 km/s/Mpc.",
      feedback: {
        correct: "You divided the speed by the distance.",
        incorrect:
          "The Hubble constant is speed divided by distance: 3,500/50 = 70 km/s/Mpc.",
      },
    },
    {
      id: "p3",
      prompt: "What happens to a Sun-like star after its main-sequence stage?",
      hint: "It expands, sheds layers and leaves a dense core.",
      answer:
        "It becomes a red giant, sheds its outer layers and leaves a white dwarf.",
      feedback: {
        correct: "You described the red giant and white dwarf stages.",
        incorrect:
          "A Sun-like star becomes a red giant, then a planetary nebula and a white dwarf; it does not become a black hole.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "A satellite orbits at 7.0 × 10⁶ m with a period of 5,800 s. Calculate its orbital speed to two significant figures.",
      modelAnswer: "7.6 × 10³ m/s",
      marking: [
        "Uses v = 2πr/T with the radius, not the diameter.",
        "Computes about 7,583 m/s, reported as 7.6 × 10³ m/s.",
      ],
      check: { accepted: ["7.6 × 10³ m/s", "7.6 x 10^3 m/s", "7,600 m/s", "7600 m/s"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A galaxy is 180 Mpc away. Using H₀ = 70 km/s/Mpc, what is its recession speed?",
      modelAnswer: "12,600 km/s",
      marking: [
        "Uses v = H₀d.",
        "Multiplies 70 by 180 to get 12,600 km/s.",
      ],
      check: { accepted: ["12,600 km/s", "12600 km/s", "12600"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain how redshift provides evidence for an expanding universe. Explain why expansion does not put Earth at the centre.",
      modelAnswer:
        "Light from distant galaxies is shifted towards longer wavelengths, and the shift increases with distance. Hubble's law relates the recession speed to distance, which is consistent with space expanding between galaxies. The same relationship would be observed from any galaxy, so no observer is at a privileged centre; the expansion is not a movement away from a single point.",
      marking: [
        "Links redshift to increasing wavelength and recession.",
        "States Hubble's law and the distance–speed relationship.",
        "Explains that the pattern is the same from any galaxy, so there is no centre.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A galaxy is observed with a recession speed of 9,800 km/s. Using H₀ = 70 km/s/Mpc, estimate its distance.",
      modelAnswer: "140 Mpc",
      marking: [
        "Rearranges Hubble's law to d = v/H₀.",
        "Divides 9,800 by 70 to get 140 Mpc.",
      ],
      check: { accepted: ["140 Mpc", "140Mpc", "140"] },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Explain the end states of a Sun-like star. Explain the end state of a star twenty times heavier. Why does mass decide the outcome?",
      modelAnswer:
        "A Sun-like star becomes a red giant, sheds its outer layers and leaves a white dwarf. A star about twenty times the Sun's mass can fuse heavier elements, explode as a supernova and leave a neutron star or, if enough mass remains, a black hole. A more massive star has stronger gravitational compression and can reach the temperatures needed for further fusion, so it does not simply cool as a white dwarf. Mass decides how far fusion proceeds and how much of the core survives.",
      marking: [
        "Describes the Sun-like path: red giant, outer layers shed, white dwarf.",
        "Describes the massive-star path: heavier fusion, supernova, neutron star or black hole.",
        "Explains that greater mass gives stronger compression and allows further fusion, so the end state branches by mass.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A galaxy is observed with a recession speed of 14,000 km/s. Use H₀ = 70 km/s/Mpc. Estimate its distance.\nExplain why this estimate is uncertain for very distant galaxies. State an assumption.",
      whyItTransfers:
        "The lesson uses Hubble's law to find speed from distance. The transfer reverses the calculation and asks about the limits of the model, so the learner must rearrange the law and reason about its assumptions.",
      answer:
        "d = v/H₀ = 14,000/70 = 200 Mpc. For very distant galaxies, the simple linear law is uncertain because the Hubble constant may not have been constant over the light's travel time, peculiar velocities and measurement errors matter, and the expansion history affects the distance. The estimate assumes H₀ = 70 km/s/Mpc and that the galaxy's motion is dominated by cosmic expansion.",
      marking: [
        "Rearranges Hubble's law to d = v/H₀.",
        "Calculates 200 Mpc.",
        "Explains a limitation for distant galaxies and states an assumption.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What force keeps a planet in orbit?",
      answer: "Gravity, acting as the centripetal force towards the star.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is Hubble's law?",
      answer: "Recession speed is proportional to distance: v = H₀d.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "What determines whether a star ends as a white dwarf, neutron star or black hole?",
      answer: "Its mass, with more massive stars leaving neutron stars or black holes.",
      when: "month-later",
    },
  ],
  summary: [
    "Gravity provides the centripetal force for orbits, and smaller orbits require faster speeds.",
    "Stars form from collapsing gas, fuse hydrogen, and end according to their mass.",
    "Redshift increases with distance and supports an expanding universe.",
    "Hubble's law v = H₀d relates recession speed to distance, with no galaxy at a privileged centre.",
  ],
});
