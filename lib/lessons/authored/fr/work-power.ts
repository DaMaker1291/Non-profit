import type { AuthoredLesson } from "../../../lesson-contract";

export const FRENCH_LESSON: AuthoredLesson = {
  conceptId: "work-power",
  subject: "physics",
  curriculum: {
    reference:
      "Programme de physique du GCSE, énergie : travail, puissance et rendement",
    level: "Étape clé 4",
    note:
      "Le périmètre renvoie au contenu officiel de physique du GCSE pour le travail, la puissance et le rendement. Les exemples de levage et de machines sont originaux.",
  },
  objectives: [
    {
      statement:
        "Calculer le travail accompli lorsqu'une force déplace un objet sur une distance dans sa propre direction.",
      evidence:
        "Pour une masse de 2 kg soulevée de 1.5 m, l'élève calcule que le travail accompli contre la pesanteur vaut 29.4 J.",
    },
    {
      statement:
        "Calculer la puissance comme le travail accompli divisé par la durée et donner son unité.",
      evidence:
        "L'élève trouve qu'accomplir un travail de 29.4 J en 0.5 s demande une puissance de 58.8 W.",
    },
    {
      statement:
        "Calculer le rendement comme le quotient de la sortie utile par l'entrée totale et expliquer où va le reste de l'énergie.",
      evidence:
        "L'élève trouve un rendement de 0.75 pour un moteur qui consomme 200 J pour fournir 150 J de travail utile, et explique le transfert des 50 J vers le milieu environnant.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["energy-conservation"],
    check: [
      {
        id: "d1",
        question: "Quel est le principe de conservation de l'énergie ?",
        answer:
          "L'énergie ne peut être ni créée ni détruite ; elle est transférée entre réservoirs, et le total reste constant.",
        targets: ["energy-conservation"],
      },
      {
        id: "d2",
        question:
          "Qu'est-ce que l'énergie potentielle de pesanteur, et comment la calcule-t-on ?",
        answer:
          "C'est l'énergie stockée par un objet placé plus haut dans un champ de pesanteur ; près de la Terre, elle vaut mgh.",
        targets: ["energy-conservation"],
      },
    ],
  },
  introduction: {
    hook:
      "Monter un carton sur une étagère et le porter en haut d'une échelle peuvent demander le même travail contre la pesanteur, mais grimper l'échelle prend plus de temps. Le travail mesure l'énergie transférée par la force ; la puissance mesure la vitesse de ce transfert. Une lampe de 60 W transfère 60 J chaque seconde, tandis qu'une bouilloire de 1,200 W transfère ces mêmes 60 J en un vingtième de seconde.",
    why:
      "On confond souvent travail et puissance avec l'effort fourni, ce qui masque la physique. Le travail est la force multipliée par le déplacement dans la direction de la force : porter un carton à l'horizontale n'accomplit donc aucun travail contre la pesanteur, même si c'est fatigant. La puissance est le rythme de transfert de l'énergie, et le rendement compare la sortie utile à l'entrée totale.",
  },
  explanation: [
    {
      heading:
        "Le travail est le produit de la force par le déplacement dans la direction de la force",
      paragraphs: [
        "Une force accomplit un travail lorsqu'elle déplace un objet le long de sa propre ligne d'action. L'équation est W = Fs. F est la force en newtons et s le déplacement en mètres. Le déplacement doit être mesuré dans la direction de la force. L'unité est le joule, c'est-à-dire un newton mètre. Soulève une masse de 2 kg de 1.5 m. Le poids vaut 2 × 9.8 = 19.6 N. Le travail vaut alors 19.6 × 1.5 = 29.4 J. Ce travail correspond à de l'énergie transférée vers le réservoir d'énergie potentielle de pesanteur. Abaisse la masse de la même distance : le réservoir restitue l'énergie.",
        "Pour que toute la distance compte, la force et le déplacement doivent avoir le même sens. Un carton porté à plat dans une pièce ne gagne aucune hauteur. Son poids tire verticalement vers le bas et le mouvement est horizontal. Les deux sont perpendiculaires : le poids n'accomplit donc aucun travail. La formule suppose que la force reste constante. Elle suppose aussi que la force est dirigée dans le sens du mouvement. Ce n'est pas le cas ? On ne garde alors que la part de la force située sur cette ligne. Un chariot poussé sur un sol plat est le cas simple. La poussée agit dans le sens du mouvement : toute la poussée compte. Le frottement agit en sens inverse : il accomplit un travail négatif. La personne qui porte le carton se fatigue pourtant. Les fibres musculaires accomplissent un travail interne, et cette force-là est différente.",
      ],
      taught: {
        paragraphs: [
          "Une force accomplit un travail lorsqu'elle déplace un objet le long de sa propre ligne d'action. L'équation est W = Fs. F est la force en newtons et s le déplacement en mètres. Le déplacement doit être mesuré dans la direction de la force. L'unité est le joule, c'est-à-dire un newton mètre.",
          "Soulève une masse de 2 kg de 1.5 m. Le poids vaut 2 × 9.8 = 19.6 N. Le travail vaut alors 19.6 × 1.5 = 29.4 J. Ce travail correspond à de l'énergie transférée vers le réservoir d'énergie potentielle de pesanteur. Abaisse la masse de la même distance : le réservoir restitue l'énergie.",
          "Pour que toute la distance compte, la force et le déplacement doivent avoir le même sens. Un carton porté à plat dans une pièce ne gagne aucune hauteur. Son poids tire verticalement vers le bas et le mouvement est horizontal. Les deux sont perpendiculaires : le poids n'accomplit donc aucun travail.",
          "La formule suppose que la force reste constante. Elle suppose aussi que la force est dirigée dans le sens du mouvement. Ce n'est pas le cas ? On ne garde alors que la part de la force située sur cette ligne. Un chariot poussé sur un sol plat est le cas simple. La poussée agit dans le sens du mouvement : toute la poussée compte. Le frottement agit en sens inverse : il accomplit un travail négatif.",
          "La personne qui porte le carton se fatigue pourtant. Les fibres musculaires accomplissent un travail interne, et cette force-là est différente.",
        ],
        keyTerms: ["travail", "déplacement", "joule"],
        question:
          "Une force de 50 N déplace une caisse de 4 m dans la direction de la force. Quel travail est accompli ?",
        choices: [
          {
            text: "200 J",
            correct: true,
            why: "W = F s = 50 N × 4 m = 200 J.",
          },
          {
            text: "54 J",
            correct: false,
            why: "Multiplie la force par la distance ; ne les additionne pas.",
          },
          {
            text: "12.5 J",
            correct: false,
            why: "Cela divise la force par la distance au lieu de les multiplier.",
          },
          {
            text: "200 N",
            correct: false,
            why: "Le travail se mesure en joules, pas en newtons.",
          },
        ],
        why: "Le travail est le produit de la force par le déplacement dans la direction de la force.",
        rule:
          "Le travail est W = Fs, il se mesure en joules, et seul le déplacement dans la direction de la force compte.",
        quickGo: {
          prompt:
            "Un carton est porté à l'horizontale dans une pièce, à hauteur constante. Quel travail la pesanteur accomplit-elle sur lui ?",
          choices: [
            {
              text: "Zéro, car la pesanteur est perpendiculaire au mouvement",
              correct: true,
              why: "Le poids est dirigé vers le bas et le mouvement est horizontal : il n'y a aucun déplacement dans la direction de la force.",
            },
            {
              text: "m g h, car le carton a un poids",
              correct: false,
              why: "La hauteur ne change pas : le déplacement vertical est nul.",
            },
            {
              text: "Un travail égal à la force multipliée par la longueur de la pièce",
              correct: false,
              why: "La force et le déplacement sont perpendiculaires : leur produit dans la direction de la force est nul.",
            },
            {
              text: "Un travail négatif",
              correct: false,
              why: "La pesanteur n'accomplit ici aucun travail, et non un travail négatif.",
            },
          ],
          why: "",
        },
        formula: {
          notation: "W = Fs",
          meaning:
            "W est le travail en joules, F la force en newtons et s le déplacement en mètres dans la direction de la force.",
          example:
            "Un poids de 19.6 N soulevé de 1.5 m donne W = 19.6 × 1.5 = 29.4 J.",
        },
      },
    },
    {
      heading: "La puissance est le rythme auquel le travail s'accomplit",
      paragraphs: [
        "La puissance est P = W/t et se mesure en watts. Un watt est un joule par seconde. Pour accomplir un travail de 29.4 J en 0.5 s, il faut une puissance de 58.8 W. Le même travail en 2 s ne demande que 14.7 W. L'énergie transférée est la même. Seul le rythme change. Une lampe de 60 W transfère 60 J chaque seconde. Une bouilloire de 1,200 W transfère 60 J en un vingtième de seconde. Une machine plus puissante ne fait pas toujours plus de travail. Elle fait le même travail plus vite. Le travail total est la puissance multipliée par la durée, donc W = Pt.",
        "Cette idée vaut pour tout réservoir ou tout transfert. La puissance électrique est P = VI. La puissance mécanique pour une force constante est P = Fv. L'idée commune est l'énergie par seconde. Ce calcul suppose que le rythme reste constant. Un ascenseur qui monte à vitesse constante a une puissance constante. Un ascenseur qui démarre à l'arrêt, non. Quand le rythme varie, on utilise la puissance moyenne. On peut aussi calculer l'énergie de chaque étape et les additionner.",
      ],
      taught: {
        paragraphs: [
          "La puissance est P = W/t et se mesure en watts. Un watt est un joule par seconde. Pour accomplir un travail de 29.4 J en 0.5 s, il faut une puissance de 58.8 W. Le même travail en 2 s ne demande que 14.7 W.",
          "L'énergie transférée est la même. Seul le rythme change. Une lampe de 60 W transfère 60 J chaque seconde. Une bouilloire de 1,200 W transfère 60 J en un vingtième de seconde. Une machine plus puissante ne fait pas toujours plus de travail. Elle fait le même travail plus vite.",
          "Le travail total est la puissance multipliée par la durée, donc W = Pt. Cette idée vaut pour tout réservoir ou tout transfert. La puissance électrique est P = VI. La puissance mécanique pour une force constante est P = Fv. L'idée commune est l'énergie par seconde.",
          "Ce calcul suppose que le rythme reste constant. Un ascenseur qui monte à vitesse constante a une puissance constante. Un ascenseur qui démarre à l'arrêt, non. Quand le rythme varie, on utilise la puissance moyenne. On peut aussi calculer l'énergie de chaque étape et les additionner.",
        ],
        keyTerms: ["puissance", "watt", "puissance moyenne"],
        question:
          "Une machine accomplit un travail de 600 J en 3 s. Quelle est sa puissance ?",
        choices: [
          {
            text: "200 W",
            correct: true,
            why: "P = W ÷ t = 600 J ÷ 3 s = 200 W.",
          },
          {
            text: "1,800 W",
            correct: false,
            why: "On multiplie le travail par la durée seulement pour passer de la puissance à l'énergie ; ici, il faut diviser.",
          },
          {
            text: "600 W",
            correct: false,
            why: "Il faut diviser par 3 s, et pas seulement reprendre les 600 J.",
          },
          {
            text: "200 J",
            correct: false,
            why: "La puissance se mesure en watts, pas en joules.",
          },
        ],
        why: "La puissance est le travail divisé par la durée.",
        rule:
          "La puissance est P = W/t, elle se mesure en watts, et elle mesure le rythme de transfert de l'énergie.",
        quickGo: {
          prompt:
            "Un moteur de 2,000 W tourne pendant 1 s. Un moteur de 100 W tourne pendant 100 s. Lequel accomplit le plus de travail ?",
          choices: [
            {
              text: "Le moteur de 100 W, avec 10,000 J",
              correct: true,
              why: "W = P t : 2,000 × 1 = 2,000 J, tandis que 100 × 100 = 10,000 J.",
            },
            {
              text: "Le moteur de 2,000 W, parce qu'il est plus puissant",
              correct: false,
              why: "La puissance est un rythme. Le travail total dépend aussi de la durée de fonctionnement.",
            },
            {
              text: "Ils accomplissent le même travail",
              correct: false,
              why: "2,000 J et 10,000 J ne sont pas égaux.",
            },
            {
              text: "Aucun des deux n'accomplit de travail",
              correct: false,
              why: "Les deux transfèrent de l'énergie : ils accomplissent donc tous les deux un travail.",
            },
          ],
          why: "",
        },
        formula: {
          notation: "P = W/t",
          meaning:
            "P est la puissance en watts, W le travail en joules et t la durée en secondes.",
          example: "29.4 J transférés en 0.5 s donnent 58.8 W.",
        },
      },
    },
    {
      heading: "Le rendement compare la sortie utile à l'entrée totale",
      paragraphs: [
        "Le rendement compare la sortie utile à l'entrée totale. Divise l'énergie utile par l'énergie fournie. Un moteur consomme 200 J et fournit 150 J de travail utile. Son rendement vaut 150/200 = 0.75. Multiplie par 100 pour écrire 75 %. Les 50 J restants ne sont pas perdus. Ils sont transférés au milieu environnant, surtout sous forme de chaleur et de son. Une machine réelle ne peut pas faire mieux qu'un rendement de 1.",
        "Le modèle suppose que l'entrée et la sortie correspondent à la même durée. Il suppose aussi que nous avons compté tous les réservoirs. On recharge un téléphone et le chargeur chauffe. La part utile de l'entrée est donc inférieure à 1. L'énergie peut aussi rester un moment stockée dans une machine. Une mesure courte peut alors sembler donner un rendement supérieur à 1, ce qui paraît impossible. La loi n'est pas brisée pour autant. L'énergie manquante se trouve dans un réservoir que nous avons oublié. Si on mesure sur une durée suffisamment longue, la somme s'équilibre de nouveau.",
      ],
      taught: {
        paragraphs: [
          "Le rendement compare la sortie utile à l'entrée totale. Divise l'énergie utile par l'énergie fournie. Un moteur consomme 200 J et fournit 150 J de travail utile. Son rendement vaut 150/200 = 0.75. Multiplie par 100 pour écrire 75 %.",
          "Les 50 J restants ne sont pas perdus. Ils sont transférés au milieu environnant, surtout sous forme de chaleur et de son. Une machine réelle ne peut pas faire mieux qu'un rendement de 1.",
          "Le modèle suppose que l'entrée et la sortie correspondent à la même durée. Il suppose aussi que nous avons compté tous les réservoirs. On recharge un téléphone et le chargeur chauffe. La part utile de l'entrée est donc inférieure à 1.",
          "L'énergie peut aussi rester un moment stockée dans une machine. Une mesure courte peut alors sembler donner un rendement supérieur à 1, ce qui paraît impossible. La loi n'est pas brisée pour autant. L'énergie manquante se trouve dans un réservoir que nous avons oublié. Si on mesure sur une durée suffisamment longue, la somme s'équilibre de nouveau.",
        ],
        keyTerms: ["rendement", "sortie utile", "entrée totale"],
        question:
          "Un moteur consomme 200 J et fournit 150 J de travail utile. Quel est son rendement ?",
        choices: [
          {
            text: "75%",
            correct: true,
            why: "Rendement = 150 ÷ 200 = 0.75, soit 75 %.",
          },
          {
            text: "50%",
            correct: false,
            why: "Cela utilise les 50 J dissipés, et non les 150 J de sortie utile.",
          },
          {
            text: "133%",
            correct: false,
            why: "Le rendement ne peut pas dépasser 100 % : il faut diviser l'utile par l'entrée totale.",
          },
          {
            text: "150%",
            correct: false,
            why: "Il faut diviser par l'entrée totale de 200 J, et non prendre la sortie utile comme pourcentage.",
          },
        ],
        why: "Le rendement est la sortie utile divisée par l'entrée totale.",
        rule:
          "Le rendement compare la sortie utile à l'entrée totale et ne peut pas dépasser 1.",
        quickGo: {
          prompt:
            "Une lampe consomme 100 J d'énergie électrique et produit 20 J de lumière utile. Quel est son rendement ?",
          choices: [
            {
              text: "20%",
              correct: true,
              why: "20 ÷ 100 = 0.2, soit 20 %.",
            },
            {
              text: "80%",
              correct: false,
              why: "80 % est la part transférée au milieu environnant, et non la part utile.",
            },
            {
              text: "5%",
              correct: false,
              why: "Cela divise l'entrée totale par la sortie utile : c'est l'inverse qu'il faut faire.",
            },
            {
              text: "100%",
              correct: false,
              why: "Seuls 20 J des 100 J deviennent de la lumière utile.",
            },
          ],
          why: "",
        },
      },
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "W est le travail en joules ; F est la force en newtons ; s est la distance en mètres. L'équation W = Fs dit que le travail est la force multipliée par la distance.",
      notation: "W = Fs",
      caption:
        "Un poids de 19.6 N soulevé de 1.5 m donne W = 19.6 × 1.5 = 29.4 J. Le déplacement doit être dans la direction de la force.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "P est la puissance en watts ; W est le travail en joules ; t est la durée en secondes. L'équation P = W/t dit que la puissance est le travail divisé par la durée.",
      notation: "P = W/t",
      caption:
        "29.4 J transférés en 0.5 s donnent 58.8 W. Le même travail en 2 s donne 14.7 W, car le rythme est plus faible.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "W est le travail en J ; P est la puissance en W ; F est la force en N ; s est la distance en m ; t est la durée en s. Le tableau montre les unités.",
      notation: "W: J · P: W · F: N · s: m · t: s",
      caption:
        "Un joule est un newton mètre, et un watt est un joule par seconde. Diviser des joules par des secondes donne des watts ; multiplier des newtons par des mètres donne des joules.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Une masse de 2 kg est soulevée verticalement de 1.5 m. Calcule le travail accompli contre la pesanteur en prenant g = 9.8 N/kg.",
      steps: [
        {
          move: "Calcule le poids : W = mg = 2 kg × 9.8 N/kg = 19.6 N.",
          why: "Pour élever la masse à vitesse constante, la force de levage doit équilibrer le poids : la force nécessaire est donc égale au poids.",
        },
        {
          move: "Utilise travail = force × distance : W = 19.6 N × 1.5 m.",
          why: "Le déplacement est vertical, dans le même sens que la force de levage : toute la distance compte donc.",
        },
        {
          move: "Remplace : W = 29.4 J.",
          why: "Le joule est l'unité de l'énergie transférée. Le travail est stocké sous forme d'énergie potentielle de pesanteur.",
        },
      ],
      answer: "Le travail accompli contre la pesanteur vaut 29.4 J.",
    },
    {
      id: "w2",
      prompt:
        "Un moteur consomme 200 J d'énergie électrique et fournit 150 J de travail mécanique utile. Calcule son rendement et l'énergie dissipée.",
      steps: [
        {
          move: "Utilise rendement = sortie utile / entrée totale = 150 J / 200 J.",
          why: "Le rendement compare l'énergie utile à l'énergie totale fournie. Les deux grandeurs doivent être exprimées dans la même unité.",
        },
        {
          move: "Divise : rendement = 0.75, soit 75 %.",
          why: "Le rapport n'a pas d'unité. Le multiplier par 100 l'exprime en pourcentage.",
        },
        {
          move: "Énergie dissipée = 200 J − 150 J = 50 J.",
          why: "D'après la conservation de l'énergie, l'énergie manquante est transférée au milieu environnant, généralement sous forme de chaleur et de son, et non détruite.",
        },
      ],
      answer:
        "Le rendement est de 0.75 et 50 J sont transférés au milieu environnant.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief:
        "Porter un carton à l'horizontale accomplit un travail contre la pesanteur parce que la personne se fatigue.",
      whyItFails:
        "Le poids agit vers le bas tandis que le déplacement est horizontal : la force et le déplacement sont perpendiculaires et le travail accompli contre la pesanteur est nul. La fatigue vient du travail interne des muscles et du fait d'accélérer et de soutenir le carton, pas du fait de le soulever.",
      correction:
        "Utilise uniquement la composante de la force dirigée dans le sens du déplacement. Pour un transport horizontal à hauteur constante, le poids vertical ne rencontre aucun déplacement dans sa direction.",
      contrast: {
        wrong: "Porter un carton dans une pièce accomplit un travail mgh.",
        right:
          "Le porter à hauteur constante n'accomplit aucun travail contre la pesanteur ; le soulever en accomplit un.",
      },
    },
    {
      id: "m2",
      belief: "Une machine plus puissante accomplit toujours plus de travail.",
      whyItFails:
        "La puissance est le rythme du travail, pas le travail total. Un moteur de 2,000 W qui tourne pendant 1 s accomplit 2,000 J, tandis qu'un moteur de 100 W qui tourne pendant 100 s accomplit 10,000 J. La machine plus puissante peut travailler plus vite, mais le total dépend aussi de la durée.",
      correction:
        "Multiplie la puissance par la durée pour comparer les travaux totaux. Utilise P = W/t et transforme-la en W = Pt quand le rythme et la durée sont connus.",
      contrast: {
        wrong:
          "Le moteur de 2,000 W accomplit plus de travail parce que sa puissance est plus élevée.",
        right:
          "Le travail total dépend de la puissance et de la durée ; le moteur de 100 W qui tourne plus longtemps peut en accomplir davantage.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Une force de 50 N déplace une caisse de 4 m dans la direction de la force. Calcule le travail accompli.",
      hint: "Multiplie la force en newtons par la distance en mètres.",
      answer: "W = 50 N × 4 m = 200 J.",
      feedback: {
        correct:
          "Tu as multiplié la force par le déplacement et donné l'énergie en joules.",
        incorrect:
          "Le travail vaut 50 × 4 = 200 J. Diviser par la distance donnerait une force, pas un travail.",
      },
    },
    {
      id: "p2",
      prompt:
        "Une machine accomplit un travail de 600 J en 3 s. Calcule sa puissance.",
      hint: "Divise le travail en joules par la durée en secondes.",
      answer: "P = 600 J / 3 s = 200 W.",
      feedback: {
        correct:
          "Tu as divisé le travail par la durée et conservé l'unité watt.",
        incorrect:
          "La puissance vaut 600/3 = 200 W. Multiplier donnerait 1,800 J s, ce qui n'est pas une puissance.",
      },
    },
    {
      id: "p3",
      prompt:
        "Une lampe consomme 100 J d'énergie électrique et produit 20 J de lumière utile. Quel est son rendement ?",
      hint: "Divise la sortie utile par l'entrée totale, puis multiplie par 100 si tu veux un pourcentage.",
      answer: "20/100 = 0.2, soit 20 %.",
      feedback: {
        correct: "Tu as comparé la sortie utile à l'entrée totale.",
        incorrect:
          "Le rendement vaut 20 J / 100 J = 0.2. Les 80 J restants sont transférés sous forme de chaleur.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Calcule le travail accompli pour soulever 5 kg de 2.0 m. Prends g = 9.8 N/kg. Donne l'unité.",
      modelAnswer: "98 J",
      marking: [
        "Calcule le poids : 5 × 9.8 = 49 N.",
        "Multiplie par 2.0 m pour obtenir 98 J avec l'unité.",
      ],
      check: {
        accepted: ["98 J", "98J"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Une machine transfère 900 J d'énergie en 6.0 s. Calcule sa puissance en précisant l'unité.",
      modelAnswer: "150 W",
      marking: [
        "Utilise P = W/t.",
        "Divise 900 par 6.0 pour obtenir 150 W avec l'unité.",
      ],
      check: {
        accepted: ["150 W", "150W"],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Un moteur consomme 500 J d'énergie électrique et fournit 375 J de travail mécanique utile. Calcule son rendement sous forme de fraction et indique s'il est inférieur à 1.",
      modelAnswer: "0.75, ce qui est inférieur à 1",
      marking: [
        "Utilise rendement = sortie utile / entrée totale.",
        "Divise 375 par 500 pour obtenir 0.75 et indique que 0.75 < 1.",
      ],
      check: {
        accepted: [
          "0.75, ce qui est inférieur à 1",
          "0.75 (inférieur à 1)",
          "75 %, inférieur à 1",
          "0.75, which is below 1",
          "0.75 (below 1)",
          "75%, below 1",
          "0.75",
          "75%",
          "0.75 (75%)",
        ],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explique pourquoi porter un carton à plat n'accomplit aucun travail contre la pesanteur. Explique pourquoi un rendement ne peut pas dépasser 1.",
      modelAnswer:
        "Le poids agit verticalement tandis que le déplacement est horizontal : la force n'a donc aucune composante dans la direction du déplacement et le travail contre la pesanteur est nul. Le rendement est la sortie utile divisée par l'entrée totale. L'énergie se conserve, donc la sortie utile ne peut pas dépasser l'entrée totale ; toute différence est transférée au milieu environnant, et un rendement supérieur à 1 signifierait que de l'énergie a été créée.",
      marking: [
        "Explique que la force et le déplacement sont perpendiculaires lors d'un transport horizontal.",
        "Définit le rendement comme la sortie utile divisée par l'entrée totale.",
        "Utilise la conservation de l'énergie pour exclure un rendement supérieur à 1.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Une pompe soulève 30 kg d'eau sur une hauteur de 5 m toutes les 10 s. Calcule le travail accompli chaque seconde et la puissance utile de la pompe. Trouve le rendement si elle consomme 200 W. Indique une hypothèse.",
      whyItTransfers:
        "La leçon calcule le travail et la puissance pour un seul levage. La pompe répète le levage en continu : l'élève doit donc associer mgh à un rythme, puis comparer la puissance utile à la puissance absorbée.",
      answer:
        "Travail par levage = mgh = 30 × 9.8 × 5 = 1,470 J. En répétant ce levage toutes les 10 s, la puissance utile vaut 147 W. Rendement = 147/200 = 0.735, soit 73.5 %. Le calcul suppose que l'eau est soulevée à un rythme constant, que toute l'eau soulevée atteint la même hauteur et que les pertes autres que l'écart entre l'entrée et la sortie sont négligées.",
      marking: [
        "Calcule le travail par levage : 1,470 J.",
        "Divise par 10 s pour obtenir 147 W.",
        "Divise la puissance utile par la puissance absorbée pour obtenir environ 73.5 % et indique une hypothèse.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Qu'est-ce que le travail, et quelle est son unité ?",
      answer:
        "Le travail est la force multipliée par le déplacement dans la direction de la force ; il se mesure en joules.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Qu'est-ce que la puissance, et comment la calcule-t-on ?",
      answer:
        "La puissance est le rythme de transfert de l'énergie, P = W/t ; elle se mesure en watts.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Comment calcule-t-on le rendement ?",
      answer:
        "On divise l'énergie de sortie utile par l'énergie d'entrée totale ; le résultat est souvent exprimé en pourcentage.",
      when: "month-later",
    },
  ],
  summary: [
    "Sais-tu calculer un travail avec W = Fs et expliquer pourquoi porter un carton à l'horizontale n'accomplit aucun travail contre la pesanteur ?",
    "Sais-tu calculer une puissance avec P = W/t ?",
    "Sais-tu expliquer pourquoi une machine plus puissante n'accomplit pas toujours plus de travail ?",
    "Sais-tu calculer un rendement et dire où va l'énergie dissipée ?",
  ],
  contract: "openmind.lesson/1.0",
  version: "1.0.0",
  declaredStatus: "draft",
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque expression, chaque tableau et chaque tracé est aussi décrit avec des mots : un lecteur qui ne voit pas la disposition entend donc ce que représente chaque élément.",
    },
    {
      need: "motor",
      alternative:
        "Les réponses se saisissent dans des champs ordinaires ou se sélectionnent avec des boutons standard ; aucun glisser-déposer, tracé ou déplacement chronométré du pointeur n'est demandé.",
    },
    {
      need: "dyslexia",
      alternative:
        "Le raisonnement est découpé en lignes courtes et étiquetées, et chaque nouveau terme est défini là où il apparaît plutôt que dans un glossaire séparé.",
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
        "L'explication, les exemples, les exercices, l'évaluation, la tâche de transfert et les questions de réactivation sont originaux et propres à OpenMind.",
    },
    {
      sourceId: "curriculum-citation",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Périmètre cité d'après le programme officiel de physique du GCSE, énergie : travail, puissance et rendement.",
      reproduction: "none",
    },
  ],
  authors: [
    {
      author: "Équipe pédagogique OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-12",
      method: "ai-assisted-then-edited",
    },
  ],
  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "fr",
      status: "machine",
      translator: "OpenMind machine draft; awaiting native French teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};

export const FRENCH_TITLE = "Le travail, la puissance et le rendement";
