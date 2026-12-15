import type { AuthoredLesson } from "../../../lesson-contract";

// Version française provisoire — Batch 43. Aucun enseignant francophone natif
// n'a encore relu cette leçon. Les termes suivent les programmes français et
// les usages scolaires francophones ; les variantes sont signalées une fois.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "energy-changes",
  version: "1.1.0",
  subject: "chemistry",
  curriculum: {
    reference:
      "Programme de chimie du GCSE, changements d'énergie : réactions exothermiques et endothermiques, énergies de liaison, profils de réaction et calorimétrie",
    level: "De la 3e au GCSE",
    note:
      "Périmètre cité d'après le contenu officiel publié sur les changements d'énergie. Toutes les explications, tous les exemples, tous les exercices et toutes les évaluations sont originaux ; aucun texte de programme, aucune question d'examen et aucun barème ne sont reproduits.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Classer une réaction comme exothermique ou endothermique. Utiliser la variation de température et le signe de ΔH. Dire ce que décrit ce signe.",
      evidence:
        "Pour un chauffe-mains, une poche de froid et la combustion du méthane, l'élève indique si le milieu extérieur se réchauffe ou se refroidit, donne le signe de ΔH et explique que ce signe décrit le système, pas le thermomètre.",
    },
    {
      statement:
        "Calculer ΔH à partir des énergies de liaison. Dire pourquoi le résultat n'est qu'une estimation.",
      evidence:
        "Pour H₂ + Cl₂ → 2HCl, l'élève additionne les liaisons rompues (436 + 243 = 679), additionne les liaisons formées (2 × 432 = 864), donne ΔH = −185 kJ/mol et dit que les énergies de liaison moyennes rendent le résultat approximatif.",
    },
    {
      statement:
        "Utiliser q = m c ΔT pour trouver la chaleur échangée. Diviser par les moles pour obtenir ΔH par mole.",
      evidence:
        "L'élève calcule q pour une masse et une hausse de température données, convertit les joules en kilojoules, divise par la quantité qui a réagi et choisit le signe selon que l'eau s'est réchauffée ou refroidie.",
    },
    {
      statement:
        "Distinguer l'énergie d'activation de ΔH sur un profil de réaction. Dire ce qu'un catalyseur change.",
      evidence:
        "L'élève marque Eₐ comme la montée des réactifs vers le sommet et ΔH comme la différence entre les niveaux des réactifs et des produits, puis dit qu'un catalyseur abaisse Eₐ sans déplacer aucun des deux niveaux.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["rates-reaction", "energy-conservation"],
    check: [
      {
        id: "d1",
        question:
          "Le dihydrogène et le dioxygène ne réagissent pas à température ambiante. La réaction libère beaucoup d'énergie. Pourquoi ne se produit-elle pas ?",
        answer:
          "Les molécules doivent d'abord entrer en collision. Une collision doit apporter assez d'énergie pour rompre les liaisons. De nouvelles liaisons peuvent alors se former. À température ambiante, très peu de collisions ont cette énergie. La réaction est donc très lente. Elle libère quand même de l'énergie au total. Elle est simplement trop lente pour être visible.",
        targets: ["rates-reaction"],
      },
      {
        id: "d2",
        question:
          "Une balle tombe, touche le sol et s'arrête. Son énergie a-t-elle été détruite ? Dis où elle est allée.",
        answer:
          "Non. Le réservoir d'énergie cinétique de la balle s'est vidé. L'énergie est passée dans le réservoir thermique de la balle, du sol et de l'air. Une partie est devenue du son. L'énergie totale du système plus large est la même.",
        targets: ["energy-conservation"],
      },
    ],
  },

  introduction: {
    hook:
      "Ouvre un chauffe-mains et il devient chaud. Casse une poche de froid et elle devient froide. Les deux sont des réactions chimiques. Aucune n'est branchée. La différence est le sens de l'énergie. Dans le chauffe-mains, les produits contiennent moins d'enthalpie que les réactifs. L'énergie restante part sous forme de chaleur. Dans la poche de froid, les produits en contiennent davantage. Cette énergie supplémentaire vient de ta main.",
    why:
      "Les changements d'énergie expliquent comment la chimie s'équilibre. Un combustible est utile parce que sa combustion libère de l'énergie. Une poche de froid est utile parce que la dissolution d'un sel absorbe de l'énergie. Le même bilan explique un profil de réaction. Il explique pourquoi le profil a une colline. Il explique pourquoi un catalyseur rend une réaction plus rapide. Il ne fait pas libérer plus d'énergie à la réaction. Il explique aussi un résultat de calorimétrie. Une hausse de température doit être divisée par la quantité qui a réagi. Une seule définition d'« exothermique » ne suffit pas à répondre à ces questions.",
  },

  explanation: [
    {
      heading: "Le signe de ΔH indique dans quel sens l'énergie est allée",
      paragraphs: [
        "L'enthalpie est l'énergie qu'un système contient à pression constante. Une réaction peut modifier ce contenu. Les produits peuvent se situer plus bas que les réactifs. Ils peuvent se situer plus haut. ΔH est la différence. C'est produits moins réactifs. Quand les produits contiennent moins, ΔH est négatif. La réaction est exothermique. L'énergie qui quitte le système réchauffe le milieu extérieur. Quand les produits contiennent davantage, ΔH est positif. La réaction est endothermique. Elle prend de l'énergie au milieu extérieur, qui se refroidit.",
        "Le thermomètre mesure le milieu extérieur, pas le système. C'est pourquoi le signe peut sembler inversé. Une réaction exothermique a un ΔH négatif. Elle réchauffe quand même la solution. Une réaction endothermique a un ΔH positif. Elle refroidit la solution. Une réaction qui ne semble ni chaude ni froide peut quand même changer d'énergie. Le changement peut être faible. La réaction peut aussi être lente. La chaleur part alors aussi vite qu'elle arrive.",
      ],
    },
    {
      heading: "Rompre des liaisons coûte de l'énergie ; en former en rend",
      paragraphs: [
        "Une liaison covalente est un arrangement stable d'électrons partagés. Séparer les atomes demande de l'énergie. Chaque liaison rompue dans les réactifs est donc un coût. Former une nouvelle liaison libère de l'énergie. Chaque liaison formée dans les produits est donc un paiement. Une réaction est exothermique quand les paiements dépassent les coûts. Rompre une liaison ne libère pas d'énergie. Le bilan global a simplement plus d'entrées que de sorties.",
        "Les énergies de liaison sont des moyennes. Chacune est mesurée pour une liaison à l'état gazeux. Le total est donc une estimation, pas une valeur exacte. La même liaison O–H a des énergies légèrement différentes dans l'eau et dans un alcool. Le tableau donne une moyenne sur de nombreux composés. La méthode prédit bien le signe. Elle prédit aussi bien l'ordre de grandeur. Elle ne remplace pas un calorimètre quand une valeur précise est nécessaire. Le calcul suppose aussi que toutes les liaisons indiquées se rompent. C'est vrai pour les atomes. Le mécanisme peut rompre d'autres liaisons.",
      ],
    },
    {
      heading: "La calorimétrie mesure la chaleur, puis la mole la divise",
      paragraphs: [
        "Le récipient qui contient l'eau s'appelle un calorimètre. Une expérience de calorimétrie laisse la réaction chauffer ou refroidir une masse d'eau connue. L'énergie échangée est la masse de l'eau multipliée par sa capacité thermique massique. Multiplie ensuite par la variation de température. La capacité thermique massique est l'énergie nécessaire pour élever un gramme d'un degré Celsius. Pour l'eau, elle vaut environ 4,18 joules par gramme et par degré. Le résultat, q, est la chaleur pour la quantité qui a réagi dans cette expérience. Ce n'est pas la chaleur pour une mole entière.",
        "Pour donner ΔH par mole, divise q par le nombre de moles qui ont réagi. Convertis les joules en kilojoules avant de donner des kilojoules par mole. Choisis ensuite le signe d'après la variation de température. Si l'eau s'est réchauffée, la réaction a libéré de la chaleur. ΔH est donc négatif. La division est l'étape où beaucoup de réponses se trompent. q est une énergie totale. Il n'a pas de sens par mole tant qu'il n'est pas divisé par la quantité.",
      ],
    },
    {
      heading: "Un profil montre une barrière et une différence",
      paragraphs: [
        "Un profil de réaction représente l'énergie en fonction de l'avancement de la réaction. Les réactifs occupent un niveau. Les produits en occupent un autre. Entre les deux se trouve un sommet. La montée des réactifs vers le sommet est l'énergie d'activation. C'est l'énergie minimale que des particules qui entrent en collision doivent posséder pour commencer la réaction. La différence entre les deux niveaux est ΔH. Ce sont deux hauteurs différentes. Les confondre est l'erreur que le diagramme révèle le mieux.",
        "Un catalyseur ouvre une autre voie. Il abaisse le sommet, donc davantage de collisions ont assez d'énergie. La vitesse augmente. Le catalyseur ne déplace pas les niveaux des réactifs ou des produits. ΔH ne change donc pas. Pour une réaction exothermique, les produits sont sous les réactifs. Pour une réaction endothermique, ils sont au-dessus. Le profil est un schéma. Il montre la barrière et la différence. Il ne montre pas toutes les étapes d'un mécanisme réel.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.equation",
      body:
        "L'équation équilibrée fixe combien de liaisons se rompent et combien se forment. Une molécule de dihydrogène et une molécule de dichlore rompent trois liaisons en tout. Deux molécules de chlorure d'hydrogène forment ensuite deux nouvelles liaisons.",
      notation: "H₂ + Cl₂ → 2HCl",
      caption:
        "L'équation est équilibrée. Chaque membre contient deux atomes d'hydrogène et deux atomes de chlore. Utilise H–H 436, Cl–Cl 243 et H–Cl 432 kJ/mol. Alors ΔH = 679 − 864 = −185 kJ/mol.",
    },
    {
      id: "r2",
      kind: "chemistry.calculation",
      body:
        "L'équation de calorimétrie compte la chaleur gagnée par l'eau. La masse doit être en grammes. La capacité thermique massique doit être en joules par gramme et par degré. La variation de température doit être en degrés Celsius. Le résultat est en joules.",
      notation: "q = m × c × ΔT",
      caption:
        "L'eau a une masse de 100 g et se réchauffe de 6,8 °C. Alors q = 100 × 4,18 × 6,8 = 2842,4 J. C'est la chaleur pour la quantité qui a réagi. Ce n'est pas encore un changement d'enthalpie par mole.",
    },
    {
      id: "r3",
      kind: "chemistry.particle-model",
      body:
        "Au sommet, les particules qui entrent en collision ont assez d'énergie pour commencer à rompre les anciennes liaisons. Le sommet est un état de transition. Ce n'est pas un produit stable. Les particules qui ne l'atteignent pas rebondissent sans changement. C'est pourquoi une réaction favorable peut rester lente.",
      notation: "réactifs → état de transition → produits",
      caption:
        "La barrière est l'énergie d'activation. La différence entre les niveaux des réactifs et des produits est ΔH. Un catalyseur abaisse la barrière. Il ne change pas la différence.",
    },
    {
      id: "r4",
      kind: "chemistry.formula",
      body:
        "Le bilan des liaisons est une soustraction, et l'ordre compte. Additionne toutes les liaisons rompues dans les réactifs. Additionne toutes les liaisons formées dans les produits. Soustrais ensuite le second total du premier. Un résultat négatif signifie que les liaisons formées ont libéré plus que les liaisons rompues n'ont absorbé.",
      notation: "ΔH = Σ(liaisons rompues) − Σ(liaisons formées)",
      caption:
        "Pour H₂ + Cl₂ → 2HCl : 679 − 864 = −185 kJ/mol. Le résultat est une estimation. Les énergies de liaison sont des moyennes, pas les valeurs de cette réaction précise.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Calcule ΔH pour H₂ + Cl₂ → 2HCl. Utilise H–H 436, Cl–Cl 243 et H–Cl 432 kJ/mol. Dis si la réaction est exothermique ou endothermique.",
      steps: [
        {
          move: "Liste les liaisons rompues dans les réactifs : une H–H et une Cl–Cl.",
          why:
            "Rompre une liaison est un coût énergétique. Compte toutes les liaisons des réactifs qui se rompent avant de regarder une liaison des produits.",
        },
        {
          move: "Additionne les énergies de liaison : 436 + 243 = 679 kJ/mol absorbés.",
          why:
            "Ce sont des moyennes pour des liaisons à l'état gazeux. Le total estime l'énergie nécessaire pour séparer les réactifs en atomes.",
        },
        {
          move: "Liste et additionne les liaisons formées : deux liaisons H–Cl. Cela fait 2 × 432 = 864 kJ/mol libérés.",
          why:
            "Deux liaisons H–Cl se forment. L'équation équilibrée produit deux molécules de chlorure d'hydrogène, pas une.",
        },
        {
          move: "Soustrais l'énergie libérée de l'énergie absorbée. ΔH = 679 − 864 = −185 kJ/mol.",
          why:
            "Un résultat négatif signifie que former des liaisons a libéré plus que rompre des liaisons n'a absorbé. La réaction est donc exothermique.",
        },
      ],
      answer: "ΔH = −185 kJ/mol, donc la réaction est exothermique.",
    },
    {
      id: "w2",
      prompt:
        "Une réaction élève la température de 100 g d'eau de 6,8 °C. La quantité qui réagit est 0,0500 mol. Prends c = 4,18 J/g °C. Calcule ΔH par mole.",
      steps: [
        {
          move: "Calcule la chaleur gagnée par l'eau : q = 100 × 4,18 × 6,8 = 2842,4 J.",
          why:
            "La masse de l'eau, sa capacité thermique massique et sa hausse de température sont les données. Ensemble, elles donnent l'énergie absorbée. L'unité est le joule.",
        },
        {
          move: "Convertis la chaleur en kilojoules : 2842,4 ÷ 1000 = 2,8424 kJ.",
          why:
            "ΔH par mole s'exprime généralement en kilojoules par mole. Convertis donc d'abord les joules.",
        },
        {
          move: "Divise par la quantité qui réagit : 2,8424 ÷ 0,0500 = 56,848 kJ/mol.",
          why:
            "L'expérience a mesuré la chaleur pour 0,0500 mol. Elle n'a pas mesuré une mole entière : ramène donc le résultat à une mole.",
        },
        {
          move: "Choisis le signe. L'eau s'est réchauffée, donc la réaction a libéré de la chaleur. Cela donne ΔH = −56,8 kJ/mol.",
          why:
            "Le thermomètre mesure le milieu extérieur. Une hausse de température signifie que le système lui a cédé de l'enthalpie.",
        },
      ],
      answer: "ΔH = −56,8 kJ/mol, donc la réaction est exothermique.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Rompre des liaisons libère de l'énergie, c'est pourquoi un combustible qui brûle donne de la chaleur.",
      whyItFails:
        "Rompre une liaison demande de l'énergie. Une liaison est un arrangement stable. La séparer coûte. Un combustible brûle de façon exothermique pour une autre raison. Les nouvelles liaisons dans le dioxyde de carbone et l'eau libèrent plus d'énergie. Les liaisons rompues dans le combustible et le dioxygène en ont absorbé moins. La chaleur est la différence. Elle ne vient pas de la rupture.",
      correction:
        "Écris le bilan sur deux lignes. Les liaisons rompues sont un coût. Les liaisons formées sont un paiement. Le signe de ΔH est paiements moins coûts.",
      contrast: {
        wrong: "les liaisons du combustible se rompent et libèrent la chaleur",
        right:
          "rompre les liaisons du combustible coûte de l'énergie ; former le dioxyde de carbone et l'eau en libère davantage, donc la différence part sous forme de chaleur",
      },
    },
    {
      id: "m2",
      belief: "Une réaction exothermique a un ΔH positif, parce que la température monte.",
      whyItFails:
        "ΔH décrit le système. La température décrit le milieu extérieur. Dans une réaction exothermique, le système cède de l'enthalpie au milieu extérieur. ΔH est donc négatif, même si le thermomètre monte. Une réaction endothermique a un ΔH positif. Elle refroidit le milieu extérieur.",
      correction:
        "Déduis le signe du sens du transfert d'énergie. Ne le lis pas sur le thermomètre. Exothermique signifie que l'énergie quitte le système, donc ΔH est négatif.",
      contrast: {
        wrong: "le mélange s'est réchauffé, donc ΔH doit être positif",
        right:
          "le mélange s'est réchauffé parce que le système a libéré de l'enthalpie, donc ΔH est négatif",
      },
    },
    {
      id: "m3",
      belief: "Le q de m c ΔT est déjà le changement d'enthalpie par mole.",
      whyItFails:
        "q est la chaleur échangée pour la quantité qui a réagi dans cette expérience. Son unité est le joule. L'enthalpie par mole demande q divisé par les moles. Convertis ensuite en kilojoules par mole. Prends le signe d'après la variation de température. Donner q seul revient à donner une énergie totale. Ce total dépend de la quantité utilisée.",
      correction:
        "Garde les unités. q est en joules. n est en moles. q ÷ n est en joules par mole. Convertis en kilojoules par mole seulement après la division.",
      contrast: {
        wrong: "q = 2842,4 J, donc ΔH = 2842,4 kJ/mol",
        right:
          "q = 2842,4 J pour 0,0500 mol, donc ΔH = −2,8424 ÷ 0,0500 = −56,8 kJ/mol",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Utilise les énergies de liaison pour calculer ΔH de N₂ + 3H₂ → 2NH₃. N≡N 945, H–H 436 et N–H 391 kJ/mol.",
      hint:
        "Compte trois liaisons H–H rompues et six liaisons N–H formées ; les coefficients de l'équation équilibrée fixent les deux nombres.",
      answer:
        "Liaisons rompues = 945 + 3 × 436 = 2253 kJ/mol. Liaisons formées = 6 × 391 = 2346 kJ/mol. ΔH = 2253 − 2346 = −93 kJ/mol, donc la réaction est exothermique.",
      feedback: {
        correct:
          "Correct. Les six liaisons N–H viennent de deux molécules NH₃, chacune avec trois liaisons N–H ; le signe négatif signifie que les liaisons formées ont libéré plus que les liaisons rompues n'ont absorbé.",
        incorrect:
          "Vérifie les comptes : trois liaisons H–H se rompent, et deux molécules NH₃ forment six liaisons N–H. Soustrais ensuite les liaisons formées des liaisons rompues.",
      },
    },
    {
      id: "p2",
      prompt:
        "25,0 cm³ d'acide chlorhydrique à 1,00 mol/dm³ sont neutralisés par un excès d'hydroxyde de sodium. La température monte de 6,5 °C. Calcule q, puis ΔH par mole d'eau formée. Suppose que la solution a la masse volumique et la capacité thermique massique de l'eau.",
      hint:
        "25,0 cm³ de solution pèsent environ 25,0 g. Convertis le volume en dm³ avant de trouver les moles : 25,0 cm³ = 0,0250 dm³.",
      answer:
        "q = 25,0 × 4,18 × 6,5 = 679,25 J = 0,679 kJ. Moles d'acide = 1,00 × 0,0250 = 0,0250 mol, et chaque mole d'acide forme une mole d'eau. ΔH = −0,679 ÷ 0,0250 = −27,2 kJ/mol.",
      feedback: {
        correct:
          "Correct. Le signe est négatif parce que la température a monté, et la division par 0,0250 mol transforme la chaleur mesurée en changement d'enthalpie molaire.",
        incorrect:
          "Deux vérifications : 25,0 cm³ font 0,0250 dm³, pas 25 dm³ ; et q doit être divisé par les moles avant d'être appelé ΔH par mole.",
      },
    },
    {
      id: "p3",
      prompt:
        "Une réaction exothermique a des réactifs à 120 kJ/mol et des produits à 50 kJ/mol. Le sommet de son profil est à 270 kJ/mol. Donne l'énergie d'activation et ΔH. Explique ce qu'un catalyseur change et ce qu'il ne change pas.",
      hint:
        "Eₐ est la montée des réactifs vers le sommet ; ΔH est le niveau des produits moins celui des réactifs.",
      answer:
        "Eₐ = 270 − 120 = 150 kJ/mol. ΔH = 50 − 120 = −70 kJ/mol. Un catalyseur abaisse le sommet, donc Eₐ diminue, mais il ne déplace pas les niveaux des réactifs ou des produits, donc ΔH reste à −70 kJ/mol.",
      feedback: {
        correct:
          "Correct. La barrière se mesure depuis les réactifs, tandis que ΔH se mesure entre les deux niveaux : c'est pourquoi un catalyseur peut changer l'une sans changer l'autre.",
        incorrect:
          "Eₐ est la montée des réactifs vers le sommet (150 kJ/mol), pas la hauteur du sommet au-dessus de zéro ; ΔH est produits moins réactifs, donc 50 − 120 = −70 kJ/mol.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Calcule ΔH pour H₂ + Br₂ → 2HBr. Utilise H–H 436, Br–Br 193 et H–Br 366 kJ/mol.",
      modelAnswer: "ΔH = −103 kJ/mol",
      marking: [
        "Additionne les liaisons rompues : 436 + 193 = 629 kJ/mol.",
        "Additionne les liaisons formées : 2 × 366 = 732 kJ/mol, puis donne 629 − 732 = −103 kJ/mol.",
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
        "Une réaction élève la température de 50,0 g d'eau de 4,0 °C. Calcule la chaleur gagnée par l'eau. Prends c = 4,18 J/g °C.",
      modelAnswer: "836 J",
      marking: [
        "Utilise q = m c ΔT avec la masse en grammes et la variation de température en degrés.",
        "Donne 50,0 × 4,18 × 4,0 = 836 J avec l'unité.",
      ],
      check: {
        accepted: ["836 J", "836", "0.836 kJ"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Un catalyseur rend une réaction plus rapide. Le changement d'enthalpie avec et sans catalyseur est le même. Explique pourquoi les deux affirmations sont vraies.",
      modelAnswer:
        "Un catalyseur ouvre une autre voie. Cette voie a une énergie d'activation plus faible. Davantage de collisions ont donc assez d'énergie pour réagir. La vitesse augmente. Le catalyseur ne change pas l'énergie des réactifs ni celle des produits. ΔH est la différence entre ces deux niveaux. ΔH ne change donc pas. Le catalyseur abaisse la barrière entre les niveaux. Il ne déplace pas les niveaux. Le catalyseur n'est pas consommé non plus. Il peut donc répéter la même voie de nombreuses fois.",
      marking: [
        "Explique qu'un catalyseur abaisse l'énergie d'activation en fournissant une autre voie.",
        "Relie la barrière plus basse à une plus grande proportion de collisions efficaces, donc à une vitesse plus grande.",
        "Indique que les niveaux d'énergie des réactifs et des produits, et donc ΔH, ne changent pas.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Un élève prépare une expérience de calorimétrie. Le zinc réagit avec une solution de sulfate de cuivre(II). Décris les mesures nécessaires. Explique comment trouver la chaleur échangée. Explique ensuite comment trouver ΔH par mole. Indique un changement qui réduirait la perte de chaleur.",
      modelAnswer:
        "Mesure un volume connu de solution de sulfate de cuivre(II). Suppose que sa masse volumique est celle de l'eau pour obtenir sa masse. Note la température de départ. Ajoute un excès connu de zinc. Agite. Note la température maximale atteinte. Calcule la chaleur gagnée par la solution avec q = m c ΔT, en prenant c = 4,18 J/g °C. Trouve les moles de sulfate de cuivre(II) qui ont réagi. Utilise sa concentration et son volume. Convertis q en kilojoules. Divise par ces moles. La réaction est exothermique, donc la solution se réchauffe et ΔH est négatif : ΔH = −q/n. Utilise un gobelet isolé ou un couvercle. Cela réduit la perte de chaleur vers le milieu extérieur. Ajoute le zinc rapidement, pour ne pas manquer la température maximale.",
      marking: [
        "Mesure le volume ou la masse de la solution, la température initiale et la température maximale après l'ajout de zinc.",
        "Utilise q = m c ΔT avec la masse de la solution et la hausse de température, et convertit les joules en kilojoules.",
        "Divise q par les moles de sulfate de cuivre(II) qui ont réagi et donne à ΔH un signe négatif parce que la solution s'est réchauffée.",
        "Cite une amélioration réelle, comme un récipient isolé ou un couvercle, qui réduit la perte de chaleur vers le milieu extérieur.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Une poche de froid contient du nitrate d'ammonium solide séparé de l'eau par un opercule. Quand l'opercule est cassé, le sel se dissout et la poche devient froide. Explique pourquoi la poche refroidit, en utilisant ΔH et le milieu extérieur. Prédis le signe de ΔH pour la dissolution.",
      whyItTransfers:
        "La leçon a utilisé une réaction entre deux substances chimiques. Ici, le processus est une dissolution : l'élève doit transférer le même bilan système/milieu extérieur à un changement physique plutôt qu'à une réaction, puis choisir le signe d'après le sens du transfert d'énergie.",
      answer:
        "La dissolution du nitrate d'ammonium est endothermique : le processus absorbe plus d'énergie qu'il n'en libère. Le système (le sel et l'eau) gagne de l'enthalpie, donc ΔH est positif. Cette énergie vient du milieu extérieur, notamment de l'eau et de la poche, dont l'énergie thermique diminue : la poche devient froide. L'énergie n'a pas été détruite ; elle est passée du milieu extérieur au système. La poche est utile parce que la sensation de froid dure tant que le sel continue de se dissoudre.",
      marking: [
        "Identifie le processus comme endothermique et donne à ΔH un signe positif.",
        "Explique que l'énergie est prise au milieu extérieur, ce qui abaisse sa température.",
        "Utilise la conservation de l'énergie au lieu de dire que le froid est créé ou que l'énergie disparaît.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Indique la relation entre la rupture des liaisons, la formation des liaisons et le signe de ΔH.",
      answer:
        "Rompre des liaisons absorbe de l'énergie et en former libère de l'énergie. ΔH est l'énergie absorbée moins l'énergie libérée ; un ΔH négatif signifie qu'il y a eu plus de libération que d'absorption, donc la réaction est exothermique.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Une réaction élève la température de 150 g d'eau de 10,0 °C. Avec c = 4,18 J/g °C, calcule la chaleur gagnée par l'eau.",
      answer: "q = 150 × 4,18 × 10,0 = 6270 J, soit 6,27 kJ.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Explique pourquoi l'énergie d'activation d'un profil de réaction n'est pas la même grandeur que ΔH.",
      answer:
        "L'énergie d'activation est la hauteur entre les réactifs et le sommet, la barrière qu'une collision doit franchir. ΔH est la différence entre les niveaux des réactifs et des produits. Un catalyseur peut abaisser la barrière sans changer ΔH.",
      when: "month-later",
    },
  ],

  summary: [
    "ΔH est l'enthalpie des produits moins celle des réactifs. Il est négatif pour une réaction exothermique et positif pour une réaction endothermique.",
    "Rompre des liaisons coûte de l'énergie. En former en libère. Donc ΔH = liaisons rompues − liaisons formées. Les énergies de liaison moyennes rendent ce résultat approximatif.",
    "La calorimétrie donne q = m c ΔT pour la quantité qui a réagi. Divise par les moles. Convertis ensuite en kilojoules par mole.",
    "Sur un profil, Eₐ est la montée des réactifs vers le sommet. ΔH est la différence entre les deux niveaux. Un catalyseur ne change que la montée.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque équation et chaque calcul sont aussi énoncés en mots, et le profil de réaction est décrit comme une liste ordonnée de niveaux et de hauteurs plutôt que comme une courbe colorée.",
    },
    {
      need: "colour-vision",
      alternative:
        "Exothermique et endothermique sont étiquetés par des mots et des signes, pas seulement par la couleur ; le sommet et les niveaux du profil portent des étiquettes textuelles.",
    },
    {
      need: "dyslexia",
      alternative:
        "Chaque calcul suit le même schéma en quatre lignes : la relation, la substitution avec les unités, le résultat en kilojoules, puis le signe avec sa raison.",
    },
    {
      need: "motor",
      alternative:
        "Toutes les réponses sont saisies ou sélectionnées ; aucun diagramme ne doit être déplacé, dessiné ou redimensionné pour terminer la leçon.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Écrit pour OpenMind.",
      reproduction: "none",
      note:
        "Toutes les explications, tous les exemples, tous les exercices, toutes les évaluations et la description du profil de réaction sont originaux et appartiennent à OpenMind.",
    },
    {
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Périmètre cité d'après le contenu officiel publié de chimie du GCSE sur les changements d'énergie.",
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
  translations: [
    {
      language: "fr",
      status: "machine",
      translator: "OpenMind research-based French draft; awaiting native French teacher check",
      lessonVersion: "1.1.0",
    },
  ],
};
