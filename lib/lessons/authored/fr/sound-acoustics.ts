import type { AuthoredLesson } from "../../../lesson-contract";

// French draft of the sound-acoustics lesson. Machine draft; no native French
// teacher has reviewed it. Terms follow the French programme: onde longitudinale,
// compression, raréfaction, milieu, fréquence, hauteur, amplitude, écho,
// onde stationnaire, nœud, ventre.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "sound-acoustics",
  version: "1.0.0",
  subject: "physics",
  curriculum: {
    reference: "Physique du GCSE, ondes : son, échos, fréquence et résonance",
    level: "Niveau Key Stage 4",
    note: "Le programme s'appuie sur le contenu officiel de physique du GCSE pour les ondes sonores et les échos. Les exemples sur l'écho et le tuyau sont originaux.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Expliquer que le son est une onde longitudinale et qu'il a besoin d'un milieu pour se propager.",
      evidence:
        "L'élève explique que les particules vibrent parallèlement à la direction de propagation et que, sans particules, il n'y a pas de son.",
    },
    {
      statement:
        "Utiliser la relation de l'écho pour calculer une distance à partir d'une durée mesurée.",
      evidence:
        "Pour un écho de 0.6 s et une vitesse de 340 m/s, l'élève divise par deux et trouve que le mur est à 102 m.",
    },
    {
      statement:
        "Utiliser v = fλ pour relier la vitesse, la fréquence et la longueur d'onde d'un son.",
      evidence:
        "Pour un son de 170 Hz se propageant à 340 m/s, l'élève trouve une longueur d'onde de 2 m.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["waves-basics"],
    check: [
      {
        id: "d1",
        question:
          "Quelle est la différence entre une onde transversale et une onde longitudinale ?",
        answer:
          "Dans une onde transversale, l'oscillation est perpendiculaire à la direction de propagation. Dans une onde longitudinale, elle se fait dans le sens de la propagation.",
        targets: ["waves-basics"],
      },
      {
        id: "d2",
        question: "Que mesure la fréquence d'une onde ?",
        answer: "Le nombre d'oscillations complètes par seconde, en hertz.",
        targets: ["waves-basics"],
      },
    ],
  },

  introduction: {
    hook: "Le son d'une cloche placée dans un bocal en verre s'estompe à mesure qu'on pompe l'air. La cloche vibre toujours, mais rien ne transmet la vibration à votre oreille. Le son est une onde de pression qui se propage dans un milieu, et non une substance qui voyage toute seule. Dans l'air, il se propage à environ 340 m/s. L'écho d'un mur situé à 100 m revient en environ une demi-seconde.",
    why: "Parmi les thèmes sur les ondes, le son est celui où le milieu joue le rôle le plus important. La fréquence détermine la hauteur du son, l'amplitude détermine le niveau sonore et le milieu détermine la vitesse. L'écho transforme cette vitesse en une mesure de distance. Les ondes stationnaires dans les tuyaux et les cordes expliquent les notes de musique. Cette leçon relie le modèle particulaire aux mesures.",
  },

  explanation: [
    {
      heading: "Le son est une onde de pression longitudinale",
      paragraphs: [
        "Une source qui vibre pousse et tire sur l'air qui l'entoure. Les particules d'air font des allers-retours dans le même axe que la propagation du son. Les scientifiques appellent cela une onde longitudinale. Les particules se rapprochent en certains endroits et s'écartent en d'autres. Les zones où elles se serrent s'appellent des compressions. Les zones où elles s'écartent s'appellent des raréfactions. Les particules ne se déplacent pas de la cloche jusqu'à votre oreille. Elles transmettent la poussée à leurs voisines. C'est pourquoi le son traverse une pièce sans que l'air n'arrive à votre oreille.",
        "Un son a besoin d'une matière pour se propager. Cette matière s'appelle un milieu. Dans le vide, il n'y a aucune particule à comprimer. Une cloche placée dans un bocal vide ne produit donc aucun son. La cloche vibre toujours, mais rien ne transporte la vibration. La lumière, elle, peut traverser le vide : c'est pour cela que les films montrent des explosions silencieuses dans l'espace. Le modèle simple suppose que l'air est continu et que les variations de pression sont petites. Un gaz très raréfié ou un son très fort demanderait un modèle plus précis.",
      ],
      taught: {
        paragraphs: [
          "Une source qui vibre pousse et tire sur l'air qui l'entoure. Les particules d'air font des allers-retours dans le même axe que la propagation du son. Les scientifiques appellent cela une onde longitudinale.",
          "Les particules se rapprochent en certains endroits et s'écartent en d'autres. Les zones où elles se serrent s'appellent des compressions. Les zones où elles s'écartent s'appellent des raréfactions.",
          "Les particules ne se déplacent pas de la cloche jusqu'à votre oreille. Elles transmettent la poussée à leurs voisines. C'est pourquoi le son traverse une pièce sans que l'air n'arrive à votre oreille.",
          "Un son a besoin d'une matière pour se propager. Cette matière s'appelle un milieu. Dans le vide, il n'y a aucune particule à comprimer. Une cloche placée dans un bocal vide ne produit donc aucun son.",
          "La cloche vibre toujours, mais rien ne transporte la vibration. La lumière peut traverser le vide : c'est pour cela que les films montrent des explosions silencieuses dans l'espace. Le modèle simple suppose que l'air est continu et que les variations de pression sont petites. Un gaz très raréfié ou un son très fort demanderait un modèle plus précis.",
        ],
        keyTerms: [
          "onde longitudinale",
          "compression",
          "raréfaction",
          "milieu",
        ],
        question: "Pourquoi le son ne peut-il pas se propager dans le vide ?",
        choices: [
          {
            text: "Il n'y a pas de particules pour transporter la vibration",
            correct: true,
            why: "Le son est une onde mécanique ; dans le vide, il n'y a aucun milieu à comprimer pour transmettre la perturbation.",
          },
          {
            text: "Parce que le son n'est pas une onde",
            correct: false,
            why: "Le son est une onde de pression longitudinale.",
          },
          {
            text: "Parce que la lumière se déplace plus vite",
            correct: false,
            why: "La vitesse de la lumière n'a rien à voir : le son a besoin d'un milieu dans tous les cas.",
          },
          {
            text: "Parce que le vide est trop froid",
            correct: false,
            why: "Ce n'est pas une question de température : c'est l'absence de particules qui empêche le son de se propager.",
          },
        ],
        why: "Le son a besoin d'un milieu parce qu'il est transporté par les vibrations des particules.",
        rule: "Le son est une onde de pression longitudinale et il a besoin d'un milieu pour se propager.",
        quickGo: {
          prompt:
            "Dans une onde sonore dans l'air, comment se déplacent les particules d'air ?",
          choices: [
            {
              text: "D'avant en arrière, dans la direction de propagation",
              correct: true,
              why: "Le son est longitudinal : les particules oscillent le long de l'axe de propagation de l'onde.",
            },
            {
              text: "De haut en bas, perpendiculairement à la direction de propagation",
              correct: false,
              why: "Cela décrit une onde transversale, pas le son dans l'air.",
            },
            {
              text: "De la source jusqu'à votre oreille",
              correct: false,
              why: "Les particules transmettent la poussée : elles ne parcourent pas toute la distance.",
            },
            {
              text: "Elles ne bougent pas du tout",
              correct: false,
              why: "Les particules vibrent autour de leur position d'équilibre.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "La fréquence donne la hauteur du son, l'amplitude donne le niveau sonore",
      paragraphs: [
        "La fréquence correspond au nombre de vibrations de l'air par seconde. On la mesure en hertz, ce qui signifie « par seconde ». Une fréquence élevée est perçue comme un son aigu. Une fréquence basse est perçue comme un son grave. La plupart des personnes entendent d'environ 20 Hz à 20 kHz. La limite haute de cette plage diminue avec l'âge. Les infrasons se situent sous la plage audible. Les ultrasons se situent au-dessus. Ce sont tous les deux des ondes sonores, et on peut les mesurer.",
        "L'amplitude correspond à l'importance de la variation de pression. Plus l'amplitude est grande, plus le son est fort. Le niveau sonore se mesure en décibels, sur une échelle qui augmente rapidement. Une petite augmentation en décibels peut correspondre à une forte augmentation d'énergie. Doubler l'amplitude ne double pas la valeur en décibels. Le milieu et sa température déterminent la vitesse du son. Dans l'air à température ambiante, le son se propage à environ 340 m/s. Le son se propage plus vite dans l'eau, et encore plus vite dans l'acier.",
      ],
      taught: {
        paragraphs: [
          "La fréquence correspond au nombre de vibrations de l'air par seconde. On la mesure en hertz, ce qui signifie « par seconde ». Une fréquence élevée est perçue comme un son aigu. Une fréquence basse est perçue comme un son grave.",
          "La plupart des personnes entendent d'environ 20 Hz à 20 kHz. La limite haute de cette plage diminue avec l'âge. Les infrasons se situent sous la plage audible. Les ultrasons se situent au-dessus. Ce sont tous les deux des ondes sonores, et on peut les mesurer.",
          "L'amplitude correspond à l'importance de la variation de pression. Plus l'amplitude est grande, plus le son est fort. Le niveau sonore se mesure en décibels, sur une échelle qui augmente rapidement. Une petite augmentation en décibels peut correspondre à une forte augmentation d'énergie. Doubler l'amplitude ne double pas la valeur en décibels.",
          "Le milieu et sa température déterminent la vitesse du son. Dans l'air à température ambiante, le son se propage à environ 340 m/s. Le son se propage plus vite dans l'eau, et encore plus vite dans l'acier.",
        ],
        keyTerms: [
          "fréquence",
          "hauteur",
          "amplitude",
          "niveau sonore",
          "décibel",
        ],
        question:
          "Un son devient plus fort mais garde la même hauteur. Qu'est-ce qui a changé ?",
        choices: [
          {
            text: "L'amplitude a augmenté",
            correct: true,
            why: "Le niveau sonore dépend de l'amplitude : un son plus fort a une amplitude plus grande.",
          },
          {
            text: "La fréquence a augmenté",
            correct: false,
            why: "La fréquence détermine la hauteur du son. La hauteur n'a pas changé, donc la fréquence non plus.",
          },
          {
            text: "La vitesse du son a augmenté",
            correct: false,
            why: "C'est le milieu qui détermine la vitesse, pas le niveau sonore.",
          },
          {
            text: "La longueur d'onde a doublé",
            correct: false,
            why: "Un changement de niveau sonore correspond à un changement d'amplitude, pas de longueur d'onde.",
          },
        ],
        why: "Le niveau sonore dépend de l'amplitude, tandis que la hauteur du son dépend de la fréquence.",
        rule: "La fréquence détermine la hauteur du son, l'amplitude détermine le niveau sonore et le milieu détermine la vitesse.",
        quickGo: {
          prompt:
            "Une onde sonore a une fréquence de 170 Hz et se propage à 340 m/s. Quelle est sa longueur d'onde ?",
          choices: [
            {
              text: "2 m",
              correct: true,
              why: "λ = v ÷ f = 340 m/s ÷ 170 Hz = 2 m.",
            },
            {
              text: "170 m",
              correct: false,
              why: "Il faut diviser la vitesse par la fréquence, et non prendre la fréquence comme réponse.",
            },
            {
              text: "340 m",
              correct: false,
              why: "C'est la vitesse, pas la longueur d'onde.",
            },
            {
              text: "0.5 m",
              correct: false,
              why: "Cela revient à diviser la fréquence par la vitesse : c'est l'inverse qu'il faut faire.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "Les échos et les ondes stationnaires",
      paragraphs: [
        "Un écho est la réflexion du son sur une surface dure. Le son se déplace jusqu'au mur puis revient. Si l'aller-retour dure t secondes, le trajet total vaut vt mètres. Le mur se trouve donc à la moitié de cette distance : d = vt/2. Un claquement de mains dont l'écho revient après 0.6 s a parcouru 204 m. Le mur est à 102 m. L'erreur habituelle consiste à oublier le facteur deux : on double alors la réponse et on place le mur trop loin.",
        "Le son se réfléchit aux extrémités d'un tuyau ou d'une corde. Les ondes réfléchies peuvent se superposer pour former une onde stationnaire. Une onde stationnaire possède des points fixes appelés nœuds. Elle possède aussi des points qui vibrent le plus, appelés ventres. Un tuyau ouvert aux deux extrémités contient une demi-longueur d'onde pour sa note la plus grave. La longueur d'onde vaut donc le double de la longueur du tuyau, et f = v/(2L). Un tuyau fermé à une extrémité contient quant à lui un quart de longueur d'onde. Les instruments réels ne sont pas de simples tuyaux. Leur forme et leur ouverture décalent légèrement la note.",
      ],
      taught: {
        paragraphs: [
          "Un écho est la réflexion du son sur une surface dure. Le son se déplace jusqu'au mur puis revient. Si l'aller-retour dure t secondes, le trajet total vaut vt mètres. Le mur se trouve donc à la moitié de cette distance : d = vt/2.",
          "Un claquement de mains dont l'écho revient après 0.6 s a parcouru 204 m. Le mur est à 102 m. L'erreur habituelle consiste à oublier le facteur deux : on double alors la réponse et on place le mur trop loin.",
          "Le son se réfléchit aux extrémités d'un tuyau ou d'une corde. Les ondes réfléchies peuvent se superposer pour former une onde stationnaire. Une onde stationnaire possède des points fixes appelés nœuds. Elle possède aussi des points qui vibrent le plus, appelés ventres.",
          "Un tuyau ouvert aux deux extrémités contient une demi-longueur d'onde pour sa note la plus grave. La longueur d'onde vaut donc le double de la longueur du tuyau, et f = v/(2L). Un tuyau fermé à une extrémité contient quant à lui un quart de longueur d'onde. Les instruments réels ne sont pas de simples tuyaux. Leur forme et leur ouverture décalent légèrement la note.",
        ],
        keyTerms: [
          "écho",
          "onde stationnaire",
          "nœud",
          "ventre",
        ],
        question:
          "Un écho revient après 0.4 s. Si le son se propage à 340 m/s, à quelle distance se trouve le réflecteur ?",
        choices: [
          {
            text: "68 m",
            correct: true,
            why: "d = v t / 2 = 340 × 0.4 / 2 = 68 m.",
          },
          {
            text: "136 m",
            correct: false,
            why: "C'est la distance de l'aller-retour. Le réflecteur se trouve à la moitié de cette distance.",
          },
          {
            text: "340 m",
            correct: false,
            why: "Il faut multiplier la vitesse par la durée, puis diviser par deux.",
          },
          {
            text: "34 m",
            correct: false,
            why: "Cela revient à diviser par 4 au lieu de 2.",
          },
        ],
        why: "La durée de l'écho correspond à un aller-retour : la distance simple est donc la moitié du trajet total.",
        rule: "La distance d'un écho se calcule par d = vt/2, car le son va jusqu'au réflecteur puis revient.",
        quickGo: {
          prompt:
            "Un son a une fréquence de 500 Hz et une longueur d'onde de 0.68 m. Quelle est sa vitesse ?",
          choices: [
            {
              text: "340 m/s",
              correct: true,
              why: "v = f λ = 500 Hz × 0.68 m = 340 m/s.",
            },
            {
              text: "500 m/s",
              correct: false,
              why: "Il faut multiplier la fréquence par la longueur d'onde, et non prendre la fréquence comme vitesse.",
            },
            {
              text: "0.68 m/s",
              correct: false,
              why: "C'est la longueur d'onde, pas la vitesse.",
            },
            {
              text: "735 m/s",
              correct: false,
              why: "Cela revient à diviser la fréquence par la longueur d'onde au lieu de multiplier.",
            },
          ],
          why: "",
        },
        formula: {
          notation: "d = vt/2",
          meaning:
            "d est la distance aller de l'écho en mètres, v la vitesse du son en mètres par seconde et t la durée de l'aller-retour en secondes.",
          example:
            "À 340 m/s pour un aller-retour de 0.6 s, d = 340 × 0.6 ÷ 2 = 102 m.",
        },
      },
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body: "d est la distance aller de l'écho en mètres ; v est la vitesse du son en mètres par seconde ; t est la durée de l'aller-retour en secondes. La formule d = vt/2 signifie que la distance est égale à la vitesse multipliée par la durée totale, puis divisée par deux.",
      notation: "d = vt/2",
      caption:
        "À 340 m/s pour un aller-retour de 0.6 s, la distance totale est de 204 m : le réflecteur se trouve donc à 102 m.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body: "v est la vitesse de l'onde en mètres par seconde ; f est la fréquence en hertz ; λ est la longueur d'onde en mètres. La relation v = fλ indique que la vitesse est égale à la fréquence multipliée par la longueur d'onde, pour toute onde, y compris le son.",
      notation: "v = fλ",
      caption:
        "Un son de 170 Hz se propageant à 340 m/s a une longueur d'onde de 2 m. Si la vitesse ne change pas, doubler la fréquence divise la longueur d'onde par deux.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body: "v est la vitesse en mètres par seconde ; f est la fréquence en hertz ; λ et d sont la longueur d'onde et la distance en mètres ; t et s désignent la durée et les secondes ; m désigne les mètres. Le tableau rappelle les unités utilisées dans les formules.",
      notation: "v: m/s · f: Hz · λ: m · t: s · d: m",
      caption:
        "Le hertz correspond à « par seconde ». Multiplier des hertz par des mètres donne des mètres par seconde : les unités de la relation v = fλ sont donc cohérentes.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Un claquement de mains revient sous forme d'écho après 0.6 s. Si le son se propage à 340 m/s, à quelle distance se trouve le mur ?",
      steps: [
        {
          move: "Utiliser distance = vitesse × durée pour l'aller-retour : 340 m/s × 0.6 s = 204 m.",
          why: "Le son va jusqu'au mur et revient pendant la durée mesurée : le trajet total vaut donc la vitesse multipliée par la durée.",
        },
        {
          move: "Diviser la distance totale par deux : 204 m / 2 = 102 m.",
          why: "Le mur se trouve au point de rebroussement de l'aller-retour : la distance aller est donc la moitié du trajet total.",
        },
        {
          move: "Le mur se trouve à 102 m.",
          why: "Le résultat est une distance, exprimée en mètres. La durée mesurée correspond à l'aller-retour, pas à l'aller simple.",
        },
      ],
      answer: "Le mur se trouve à 102 m.",
    },
    {
      id: "w2",
      prompt:
        "Une onde sonore a une fréquence de 170 Hz et se propage à 340 m/s. Calculez sa longueur d'onde.",
      steps: [
        {
          move: "Réarranger v = fλ pour obtenir λ = v/f.",
          why: "La longueur d'onde est l'inconnue. Diviser la vitesse par la fréquence permet de l'isoler.",
        },
        {
          move: "Remplacer : λ = 340 m/s / 170 Hz.",
          why: "Le hertz correspond à « par seconde » : des mètres par seconde divisés par des « par seconde » donnent des mètres.",
        },
        {
          move: "λ = 2 m.",
          why: "La longueur d'onde est la distance entre deux compressions successives. À vitesse égale, une fréquence plus basse donnerait une longueur d'onde plus grande.",
        },
      ],
      answer: "La longueur d'onde est de 2 m.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Le son peut se propager dans le vide parce que c'est une onde.",
      whyItFails:
        "Le son est une onde mécanique transportée par les interactions entre particules. Dans le vide, il n'y a aucune particule à comprimer : il n'y a donc pas de milieu pour transporter la perturbation. Être une onde ne suffit pas ; tout dépend du type d'onde.",
      correction:
        "Demandez-vous si l'onde a besoin d'un milieu. Le son et les vagues à la surface de l'eau en ont besoin ; les ondes électromagnétiques comme la lumière non.",
      contrast: {
        wrong: "Le son est une onde, donc il se propage dans l'espace.",
        right:
          "Le son a besoin d'un milieu ; dans le vide, rien ne peut transporter la vibration.",
      },
    },
    {
      id: "m2",
      belief:
        "On peut multiplier directement la durée de l'écho par la vitesse pour obtenir la distance jusqu'au mur.",
      whyItFails:
        "La durée de l'écho correspond à un aller-retour : le son a donc parcouru deux fois la distance jusqu'au mur. Utiliser la durée complète donne une distance deux fois trop grande.",
      correction:
        "Divisez par deux la distance de l'aller-retour, ou divisez la durée par deux avant de multiplier. Écrivez d = vt/2 et gardez le facteur deux visible.",
      contrast: {
        wrong: "340 × 0.6 = 204 m jusqu'au mur",
        right: "340 × 0.6 / 2 = 102 m jusqu'au mur",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Pourquoi le son ne peut-il pas aller d'une cloche jusqu'à votre oreille en passant par le vide ?",
      hint: "Pensez à ce dont l'onde sonore a besoin pour transmettre de l'énergie.",
      answer:
        "Le son est transporté par les vibrations des particules, et dans le vide il n'y a aucune particule à faire vibrer.",
      feedback: {
        correct: "Vous avez relié le besoin d'un milieu au modèle particulaire.",
        incorrect:
          "Dans le vide, il n'y a aucune particule : aucun milieu ne peut donc transporter les compressions et les raréfactions d'une onde sonore.",
      },
    },
    {
      id: "p2",
      prompt:
        "Un écho revient après 0.4 s. Si le son se propage à 340 m/s, à quelle distance se trouve le réflecteur ?",
      hint: "Le son fait un aller-retour : divisez la distance totale par deux.",
      answer: "340 × 0.4 / 2 = 68 m.",
      feedback: {
        correct: "Vous avez divisé la distance de l'aller-retour par deux.",
        incorrect:
          "Le trajet total est de 136 m : le réflecteur se trouve donc à 68 m. Si on oublie de diviser par deux, la distance obtenue est deux fois trop grande.",
      },
    },
    {
      id: "p3",
      prompt:
        "Un son a une fréquence de 500 Hz et une longueur d'onde de 0.68 m. Quelle est sa vitesse ?",
      hint: "Réarrangez la relation v = fλ pour exprimer la vitesse comme la fréquence multipliée par la longueur d'onde, puis remplacez par les deux valeurs.",
      answer: "v = 500 Hz × 0.68 m = 340 m/s.",
      feedback: {
        correct: "Vous avez utilisé v = fλ en conservant les unités.",
        incorrect:
          "La vitesse est 500 × 0.68 = 340 m/s. Diviser donnerait une longueur d'onde ou une période, pas une vitesse.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Un écho revient après 0.8 s. Si le son se propage à 340 m/s, à quelle distance se trouve le mur ? Donnez l'unité.",
      modelAnswer: "136 m",
      marking: [
        "Calcule la distance de l'aller-retour : 340 × 0.8 = 272 m.",
        "Divise ce résultat par deux pour obtenir 136 m avec l'unité.",
      ],
      check: {
        accepted: ["136 m", "136m"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Un son de 250 Hz se propage à 340 m/s. Quelle est sa longueur d'onde ? Donnez l'unité.",
      modelAnswer: "1.36 m",
      marking: [
        "Réarrange v = fλ pour obtenir λ = v/f.",
        "Divise 340 par 250 pour obtenir 1.36 m avec l'unité.",
      ],
      check: {
        accepted: ["1.36 m", "1.36m"],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Une note devient plus forte sans que sa hauteur change. Indiquez quelle grandeur de l'onde a augmenté et laquelle est restée la même.\nDites ce qui arrive à la longueur d'onde. La vitesse dans l'air ne change pas.",
      modelAnswer:
        "L'amplitude a augmenté, ce qui rend le son plus fort. La fréquence est restée la même, donc la hauteur est inchangée. Comme la vitesse dans le même air ne change pas et que v = fλ, la longueur d'onde est elle aussi inchangée.",
      marking: [
        "Identifie l'amplitude comme la grandeur qui a augmenté.",
        "Indique que la fréquence est inchangée, donc que la hauteur l'est aussi.",
        "Indique que la longueur d'onde reste la même lorsque la fréquence et la vitesse ne changent pas.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Expliquez pourquoi le son ne peut pas se propager dans le vide. Expliquez comment un écho permet de mesurer une distance.\nDites pourquoi la durée mesurée doit être divisée par deux.",
      modelAnswer:
        "Le son est une onde longitudinale transportée par les vibrations des particules : il a donc besoin d'un milieu, or le vide ne contient aucune particule. Un écho est une réflexion, et la durée mesurée correspond à l'aller-retour du son jusqu'au réflecteur. La distance aller vaut donc la vitesse multipliée par la moitié de la durée : d = vt/2.",
      marking: [
        "Explique que le son a besoin d'un milieu constitué de particules.",
        "Décrit l'écho comme une onde sonore réfléchie.",
        "Utilise le raisonnement de l'aller-retour pour justifier la division de la durée par deux.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un tuyau ouvert aux deux extrémités mesure 0.5 m de long. La vitesse du son dans le tuyau est de 340 m/s. Trouvez la fréquence fondamentale. Expliquez pourquoi le tuyau produit une note sans corde. Énoncez une hypothèse.",
      whyItTransfers:
        "La leçon utilise la mesure du temps d'écho et la relation v = fλ. Le tuyau introduit une onde stationnaire avec une condition aux limites : l'élève doit donc relier la longueur d'onde à la longueur du tuyau avant d'utiliser v = fλ.",
      answer:
        "Pour un tuyau ouvert aux deux extrémités, la note la plus grave possède un ventre à chaque extrémité et un nœud au milieu. La longueur du tuyau vaut donc une demi-longueur d'onde. Ainsi λ = 2L = 1.0 m. Puis f = v/λ = 340/1.0 = 340 Hz. La colonne d'air entre en résonance parce que les réflexions aux extrémités ouvertes renforcent certaines fréquences. Le calcul suppose que la vitesse vaut 340 m/s dans tout le tuyau, que le tuyau est uniforme et que les corrections d'extrémité sont négligeables.",
      marking: [
        "Relie la longueur d'onde fondamentale au double de la longueur du tuyau.",
        "Utilise v = fλ pour obtenir 340 Hz.",
        "Explique la résonance et énonce une hypothèse sur le tuyau ou sur la vitesse.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Pourquoi le son a-t-il besoin d'un milieu ?",
      answer:
        "Il est transporté par les vibrations des particules : sans particules, rien ne peut transmettre la perturbation.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Que détermine la fréquence d'un son ?",
      answer:
        "Sa hauteur : une fréquence plus élevée est perçue comme une note plus aiguë.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Comment calcule-t-on la distance jusqu'à un réflecteur à partir de la durée d'un écho ?",
      answer: "On utilise d = vt/2, car le son fait l'aller-retour.",
      when: "month-later",
    },
  ],

  summary: [
    "Sais-tu expliquer pourquoi le son a besoin d'un milieu ?",
    "Sais-tu distinguer la hauteur du son et le niveau sonore à partir de la fréquence et de l'amplitude ?",
    "Sais-tu calculer la distance d'un écho avec d = vt/2 ?",
    "Sais-tu utiliser v = f λ pour trouver une longueur d'onde ou une vitesse ?",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque expression, chaque tableau et chaque tracé est aussi formulé en mots, afin qu'un lecteur qui ne voit pas la mise en page entende bien ce que représente chaque élément.",
    },
    {
      need: "motor",
      alternative:
        "Les réponses sont saisies dans des champs ordinaires ou sélectionnées avec des boutons standard ; aucun déplacement par glisser-déposer, aucun dessin ni mouvement chronométré du pointeur n'est nécessaire.",
    },
    {
      need: "dyslexia",
      alternative:
        "Le travail est présenté en lignes courtes et étiquetées, et chaque nouveau terme est défini là où il apparaît pour la première fois plutôt que dans un glossaire séparé.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Écrit pour OpenMind.",
      reproduction: "none",
      note: "L'explication, les exemples, les exercices, l'évaluation, la tâche de transfert et les questions de réactivation sont originaux et appartiennent à OpenMind.",
    },
    {
      sourceId: "curriculum-citation",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Périmètre cité d'après le programme publié de physique du GCSE, ondes : son, échos, fréquence et résonance.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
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

export const FRENCH_TITLE = "Les ondes sonores et l'acoustique";
