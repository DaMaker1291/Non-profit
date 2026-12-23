import type { AuthoredLesson } from "../../../lesson-contract";

// French draft of the circle-area-arc lesson. Machine draft; no native French
// teacher has reviewed it. Terms follow the French programme: cercle, rayon,
// diamètre, circonférence, arc, secteur, angle au centre, périmètre, aire.
// The two sector formulas are built from one idea: the fraction θ/360 of the
// whole circle, applied once to the circumference and once to the area.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "circle-area-arc",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Mathématiques du GCSE, géométrie et mesures : arcs, secteurs et cercles",
    level: "Niveau étape clé 4",
    note:
      "Le programme s'appuie sur le contenu officiel de mathématiques du GCSE pour les cercles, les arcs et les secteurs. Les exemples sont originaux.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Calculer l'aire d'un secteur. Calculer la longueur de son arc. Faire les deux en prenant une fraction du cercle entier.",
      evidence:
        "Pour un secteur de rayon 6 cm et d'angle 60°, l'élève calcule l'aire : 6π cm², et la longueur de l'arc : 2π cm.",
    },
    {
      statement:
        "Calculer le périmètre d'un secteur. Ajouter les deux rayons à l'arc.",
      evidence:
        "L'élève calcule le périmètre du secteur de 60° : 12 + 2π cm, et non 2π seul.",
    },
    {
      statement:
        "Expliquer pourquoi la fraction θ/360 fonctionne pour l'aire et pour la circonférence. S'en servir pour vérifier chaque réponse par rapport au cercle entier.",
      evidence:
        "L'élève explique qu'un secteur représente la même fraction de l'aire et du contour du cercle, et vérifie que chaque réponse sur le secteur est plus petite que le cercle entier.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["area-perimeter"],
    check: [
      {
        id: "d1",
        question: "Quelle est l'aire d'un cercle de rayon r ?",
        answer:
          "πr². Le rayon est élevé au carré, pas doublé. Le rayon est le segment qui va du centre au bord du cercle.",
        targets: ["area-perimeter"],
      },
      {
        id: "d2",
        question: "Quelle est la circonférence d'un cercle de rayon r ?",
        answer:
          "2πr. C'est aussi πd. La circonférence est la distance parcourue sur tout le tour. Le diamètre vaut deux fois le rayon.",
        targets: ["area-perimeter"],
      },
    ],
  },

  introduction: {
    hook:
      "Une pizza est coupée en six parts égales. Chaque part représente un sixième de la pizza : elle a donc un sixième de l'aire et un sixième de la croûte. L'angle au centre mesure 60°. Comment cette seule fraction donne-t-elle à la fois l'aire de la part et la longueur de sa croûte ?",
    why:
      "Les deux formules du secteur se ressemblent, et les élèves confondent celle qui utilise le rayon au carré. L'idée de fraction supprime cette hésitation. Un secteur est une part du même cercle : la même fraction s'applique donc à son aire et à son bord. La leçon distingue aussi clairement la longueur de l'arc du périmètre.",
  },

  explanation: [
    {
      heading: "L'angle au centre donne la fraction",
      paragraphs: [
        "Un tour complet mesure 360 degrés. Un secteur est une part découpée par deux rayons. Son angle au centre indique la taille de la part. Divise cet angle par 360 : le résultat est la fraction du cercle occupée par le secteur. À 60°, la fraction est un sixième. À 90°, un quart. À 180°, une moitié. Une part de 30° est un douzième. Une part de 120° est un tiers. La fraction compare deux angles : elle n'a pas d'unité. Elle fonctionne pour toutes les parts d'un même cercle.",
        "L'arc est la partie courbe du bord. Sa longueur est cette fraction de la circonférence. La circonférence d'un cercle vaut 2πr, donc l'arc mesure (θ/360) × 2πr. L'aire du secteur est la même fraction de l'aire du cercle. L'aire d'un cercle vaut πr², donc celle du secteur est (θ/360) × πr². Les deux formules se ressemblent. Seul l'ensemble dont on prend une fraction change. π vaut environ 3.14 pour tous les cercles.",
      ],
      taught: {
        paragraphs: [
          "Un tour complet mesure 360 degrés. Un secteur est une part découpée par deux rayons, et son angle au centre indique la taille de la part. Divise cet angle par 360 : le résultat est la fraction du cercle occupée par le secteur. À 60°, la fraction est un sixième ; à 90°, un quart ; à 180°, une moitié. La fraction compare deux angles : elle n'a pas d'unité.",
          "L'arc est la partie courbe du bord, et sa longueur est cette fraction de la circonférence : arc = (θ/360) × 2πr. L'aire du secteur est la même fraction de l'aire du cercle : aire = (θ/360) × πr². Les deux formules se ressemblent ; seul l'ensemble dont on prend une fraction change. π vaut environ 3.14 pour tous les cercles.",
        ],
        keyTerms: ["secteur", "rayons", "arc", "circonférence"],
        question:
          "Quelle fraction d'un cercle entier représente un secteur dont l'angle au centre mesure 120° ?",
        choices: [
          {
            text: "1/3",
            correct: true,
            why: "La fraction vaut θ ÷ 360 = 120 ÷ 360 = 1/3.",
          },
          {
            text: "1/6",
            correct: false,
            why: "C'est 60 ÷ 360. Pour 120°, la fraction vaut 120 ÷ 360 = 1/3.",
          },
          {
            text: "1/2",
            correct: false,
            why: "C'est 180 ÷ 360. Pour 120°, la fraction vaut 1/3.",
          },
          {
            text: "1/4",
            correct: false,
            why: "C'est 90 ÷ 360. Pour 120°, la fraction vaut 1/3.",
          },
        ],
        why: "La fraction vaut θ ÷ 360 = 120 ÷ 360 = 1/3.",
        rule:
          "Un secteur occupe θ/360 du cercle entier : son aire vaut donc θ/360 de πr² et son arc θ/360 de 2πr.",
        formula: {
          notation:
            "fraction = θ/360\nlongueur de l'arc = (θ/360) × 2πr\naire du secteur = (θ/360) × πr²\nθ = 60°, r = 6 : fraction 1/6, arc (1/6) × 12π = 2π, aire (1/6) × 36π = 6π",
          meaning:
            "La fraction de l'angle multiplie la circonférence entière pour donner l'arc, et l'aire entière pour donner l'aire du secteur.",
          example:
            "Pour un secteur de 90° et de rayon 8 : fraction 1/4, arc 1/4 × 16π = 4π cm, aire 1/4 × 64π = 16π cm².",
        },
        quickGo: {
          prompt:
            "Un cercle a un rayon de 10 cm. Quelle est l'aire d'un secteur de 90° ?",
          choices: [
            {
              text: "25π cm²",
              correct: true,
              why: "La fraction vaut 90/360 = 1/4, et 1/4 × π × 10² = 25π cm².",
            },
            {
              text: "100π cm²",
              correct: false,
              why: "C'est l'aire du cercle entier, πr². Un secteur de 90° en est le quart : 25π cm².",
            },
            {
              text: "50π cm²",
              correct: false,
              why: "C'est la moitié du cercle. Un secteur de 90° en est le quart, soit 25π cm².",
            },
            {
              text: "5π cm²",
              correct: false,
              why: "Ce calcul utilise r au lieu de r². L'aire vaut 1/4 × π × 100 = 25π cm².",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "Le périmètre n'est pas la longueur de l'arc",
      paragraphs: [
        "Le bord d'un secteur comporte trois parties. Une partie est l'arc. Les deux autres sont les rayons issus du centre. Chaque rayon va du centre à l'extrémité de l'arc. Le périmètre vaut donc l'arc plus 2r. Un secteur de 60° et de rayon 6 cm a un arc de 2π cm. Son périmètre est 2π + 12 cm. Un élève qui écrit 2π cm n'a mesuré que la courbe. Les côtés droits font aussi partie de la distance parcourue autour de la figure. Pense à une part de pizza : la croûte est l'arc, les deux bords coupés sont les rayons.",
        "Un demi-cercle permet de vérifier la règle. Son angle mesure 180°, donc sa fraction est une moitié. Son arc est la moitié de la circonférence, soit πr. Son bord droit est le diamètre, soit 2r. Son périmètre vaut donc πr + 2r. Un cercle entier n'a aucun rayon droit sur son bord. C'est pourquoi son périmètre se réduit à 2πr. La règle des fractions reste vraie dans tous les cas. Seule la forme des extrémités change.",
      ],
      taught: {
        paragraphs: [
          "Le bord d'un secteur comporte trois parties : un arc et deux rayons qui vont du centre aux extrémités de l'arc. La longueur de l'arc ne compte que la partie courbe ; le périmètre est l'arc plus 2r. Un secteur de 60° et de rayon 6 cm a un arc de (1/6) × 2π × 6 = 2π cm, donc son périmètre est 2π + 12 cm. Un élève qui écrit 2π cm n'a mesuré que la courbe ; les côtés droits font aussi partie de la distance autour de la figure.",
          "Un demi-cercle permet de vérifier la règle. Son angle mesure 180°, donc sa fraction est une moitié ; son arc est la moitié de la circonférence, πr, et son bord droit est le diamètre, 2r, ce qui donne un périmètre de πr + 2r. Un cercle entier n'a aucun rayon droit sur son bord, donc son périmètre se réduit à 2πr. La règle des fractions reste vraie dans tous les cas ; seule la partie qui ferme les extrémités change.",
        ],
        keyTerms: ["périmètre", "longueur de l'arc", "demi-cercle", "diamètre"],
        question:
          "Un secteur a un rayon de 5 cm et un arc de 4 cm. Quel est son périmètre ?",
        choices: [
          {
            text: "14 cm",
            correct: true,
            why: "Périmètre = arc + 2r = 4 + 2 × 5 = 14 cm.",
          },
          {
            text: "4 cm",
            correct: false,
            why: "4 cm est seulement l'arc. Le périmètre ajoute les deux rayons : 4 + 5 + 5 = 14 cm.",
          },
          {
            text: "9 cm",
            correct: false,
            why: "Ce calcul ajoute un seul rayon à l'arc. Un secteur a deux rayons droits, donc 4 + 2 × 5 = 14 cm.",
          },
          {
            text: "10 cm",
            correct: false,
            why: "C'est seulement 2r, sans l'arc. Périmètre = 4 + 10 = 14 cm.",
          },
        ],
        why: "Périmètre = arc + 2r = 4 + 2 × 5 = 14 cm.",
        rule:
          "Le périmètre d'un secteur est la longueur de son arc plus les deux rayons, et non l'arc seul.",
        formula: {
          notation:
            "périmètre du secteur = arc + 2r\narc pour θ = 60°, r = 6 : (1/6) × 12π = 2π cm\npérimètre = 2π + 12 cm ≈ 18.28 cm\ndemi-cercle : arc πr + diamètre 2r\ncercle entier : 2πr seulement",
          meaning:
            "Les deux rayons droits ferment la part : ils font donc partie de son périmètre. Un cercle entier n'a pas de tels côtés droits.",
          example:
            "Un secteur de 90° et de rayon 10 a un arc de 1/4 × 20π = 5π cm et un périmètre de 5π + 20 cm, tandis que son aire vaut 1/4 × 100π = 25π cm².",
        },
        quickGo: {
          prompt:
            "Un secteur a un rayon de 4 cm et un angle au centre de 90°. Quel est son périmètre ?",
          choices: [
            {
              text: "2π + 8 cm",
              correct: true,
              why: "Arc = 1/4 × 8π = 2π, et en ajoutant les deux rayons on obtient 2π + 8 cm.",
            },
            {
              text: "2π cm",
              correct: false,
              why: "C'est seulement l'arc. Le périmètre comprend aussi les deux rayons droits, soit 8 cm de plus : 2π + 8 cm.",
            },
            {
              text: "8π + 8 cm",
              correct: false,
              why: "Ce calcul utilise la circonférence entière, 8π. Un arc de 90° en est le quart, 2π, donc le périmètre est 2π + 8 cm.",
            },
            {
              text: "π + 8 cm",
              correct: false,
              why: "Ce calcul divise l'arc par deux : 1/4 × 8π = 2π, et non π. Périmètre = 2π + 8 cm.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "Vérifier chaque secteur par rapport au cercle entier",
      paragraphs: [
        "Chaque réponse sur un secteur doit être plus petite que le cercle entier. Son aire est inférieure à πr². Son arc est plus court que 2πr. C'est vrai pour tout angle inférieur à 360°. Une aire plus grande que πr² ne peut pas être juste. Un arc plus long que la circonférence ne peut pas l'être non plus. Une réponse égale au cercle entier signifie que la fraction vaut 1. Vérifie l'angle utilisé. Un sixième de 36π vaut 6π. C'est bien moins que 36π : la réponse est plausible. Une part de 300° est grande, mais son aire reste inférieure à πr².",
        "Les unités suivent le calcul. Une aire multiplie deux longueurs : elle s'exprime en unités carrées. La longueur de l'arc et le périmètre sont des longueurs : ils prennent l'unité du rayon. Un rayon de 6 cm donne une aire en cm², un arc et un périmètre en cm. Surveille les unités quand tu vérifies une réponse. Une aire de secteur en cm signifie que 2πr a été utilisé par erreur. Si la question demande des cm², elle veut l'aire, pas l'arc. Fais correspondre l'unité de la question et celle de ta réponse.",
      ],
      taught: {
        paragraphs: [
          "Chaque réponse sur un secteur doit être plus petite que le cercle entier : son aire est inférieure à πr² et son arc plus court que 2πr. Un sixième de 36π vaut 6π, bien moins que 36π : la réponse est plausible ; une part de 300° est grande, mais son aire reste inférieure à πr². Une réponse égale au cercle entier signifie que la fraction vaut 1 : vérifie alors l'angle utilisé.",
          "Les unités suivent le calcul. Une aire multiplie deux longueurs : elle s'exprime en unités carrées ; la longueur de l'arc et le périmètre sont des longueurs, ils prennent l'unité du rayon. Un rayon de 6 cm donne une aire en cm², un arc et un périmètre en cm. Si la question demande des cm², elle veut l'aire, pas l'arc. Fais correspondre l'unité de la question et celle de ta réponse.",
        ],
        keyTerms: ["unités carrées", "fraction", "rayon"],
        question:
          "Un élève trouve une aire de secteur de 2π cm pour un cercle de rayon 6 cm. Quelle est l'erreur probable ?",
        choices: [
          {
            text: "Il a utilisé 2πr, la circonférence, au lieu de πr².",
            correct: true,
            why: "Une aire s'exprime en cm² : un résultat en cm montre que la formule de longueur 2πr a été utilisée au lieu de πr².",
          },
          {
            text: "Il a utilisé la mauvaise fraction d'angle.",
            correct: false,
            why: "Une mauvaise fraction changerait le nombre, pas l'unité. L'unité cm (et non cm²) montre qu'une formule de longueur, 2πr, a été utilisée au lieu de πr².",
          },
          {
            text: "Il a oublié d'ajouter les deux rayons.",
            correct: false,
            why: "Ajouter les deux rayons concerne le périmètre, pas l'aire. L'unité cm révèle l'erreur : la circonférence 2πr a été utilisée au lieu de πr².",
          },
          {
            text: "Il a élevé le rayon au carré deux fois.",
            correct: false,
            why: "Élever deux fois au carré conserverait des unités carrées, pas des cm. L'unité cm montre qu'une formule de longueur, 2πr, a été utilisée.",
          },
        ],
        why: "Une aire doit être en cm² et utiliser πr² ; un résultat en cm obtenu avec 2πr est une longueur d'arc.",
        rule:
          "Vérifie que l'aire du secteur est inférieure à πr², que son arc est inférieur à 2πr, et que les unités de la réponse correspondent à une aire (unités carrées) ou à une longueur.",
        formula: {
          notation:
            "vérification : aire du secteur < πr², arc < 2πr\nr = 6, θ = 60° : arc 2π cm, aire 6π cm²\nunités de l'aire : cm²\nunités de l'arc et du périmètre : cm\naire d'un secteur de 300° = (5/6)πr² < πr²",
          meaning:
            "Un secteur fait toujours partie de son cercle : son aire et son arc sont donc forcément plus petits que ceux du cercle entier. Les unités indiquent si une réponse est une aire ou une longueur.",
          example:
            "Pour r = 6 et θ = 60°, l'aire du cercle entier est 36π cm² et celle du secteur 6π cm², soit un sixième. L'arc mesure 2π cm, un sixième de la circonférence de 12π cm.",
        },
        quickGo: {
          prompt:
            "Un secteur a un rayon de 8 cm et un angle de 45°. Quelle est l'aire correcte du secteur, avec son unité ?",
          choices: [
            {
              text: "8π cm²",
              correct: true,
              why: "(45/360) × π × 8² = 1/8 × 64π = 8π cm².",
            },
            {
              text: "2π cm²",
              correct: false,
              why: "2π est la longueur de l'arc, en cm, et non l'aire. Aire = 1/8 × 64π = 8π cm².",
            },
            {
              text: "8π cm",
              correct: false,
              why: "Cette réponse a une unité de longueur, mais une aire demande des unités carrées. Le nombre 8π est correct pour l'aire : 8π cm².",
            },
            {
              text: "64π cm²",
              correct: false,
              why: "C'est l'aire du cercle entier. Un secteur de 45° en est un huitième : 8π cm².",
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
      kind: "maths.expression",
      body:
        "r est le rayon en cm ; θ est l'angle en degrés ; π est le rapport du cercle, sans unité. Les formules montrent θ/360 de πr² (r au carré) pour l'aire et 2πr pour la longueur de l'arc.",
      notation:
        "Aire du secteur = (θ/360) × πr²\nLongueur de l'arc = (θ/360) × 2πr",
      caption:
        "Ici θ = 60° et r = 6. La fraction est un sixième. L'aire vaut 6π cm². L'arc mesure 2π cm. Chacun représente un sixième de la mesure totale.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "r est le rayon en cm ; θ est l'angle du secteur en degrés ; π est pi, le rapport du cercle, sans unité. La formule indique que le périmètre ajoute l'arc (θ/360 × 2πr) aux deux rayons.",
      notation:
        "Périmètre du secteur = longueur de l'arc + 2r = (θ/360) × 2πr + 2r",
      caption:
        "Le secteur de 60° et de rayon 6 a un périmètre de 2π + 12 cm. Le 12 vient des deux côtés droits. Il ne vient pas de l'arc.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "L'angle d'un secteur est une fraction d'un tour complet. Cette fraction montre le lien entre l'angle, la longueur de l'arc et l'aire.",
      notation: "60° / 360° = 1/6 ; 90° / 360° = 1/4 ; 180° / 360° = 1/2",
      caption:
        "La fraction n'a pas d'unité. Elle multiplie la longueur ou l'aire du cercle entier sans changer sa valeur. C'est pourquoi une seule idée couvre les deux formules.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Calcule l'aire d'un secteur de rayon 6 cm et d'angle au centre 60°. Donne la réponse en fonction de π.",
      steps: [
        {
          move: "Écris la fraction : 60/360 = 1/6.",
          why:
            "L'angle est un sixième d'un tour complet. L'aire est donc un sixième de l'aire du cercle.",
        },
        {
          move: "Calcule l'aire du cercle entier : π × 6² = 36π cm².",
          why:
            "Le rayon est élevé au carré, pas doublé. L'aire entière est ce que la fraction réduit.",
        },
        {
          move: "Multiplie : (1/6) × 36π = 6π cm².",
          why:
            "La réponse est plus petite que 36π, comme doit l'être celle d'un secteur. L'unité est le centimètre carré, car c'est une aire.",
        },
      ],
      answer: "6π cm², soit environ 18.85 cm².",
    },
    {
      id: "w2",
      prompt:
        "Calcule le périmètre du même secteur. Le rayon est 6 cm et l'angle 60°.",
      steps: [
        {
          move: "Trouve la longueur de l'arc : (1/6) × 2π × 6 = 2π cm.",
          why:
            "L'arc est la même fraction de la circonférence. La circonférence vaut 12π, donc un sixième vaut 2π.",
        },
        {
          move: "Ajoute les deux rayons : 2π + 6 + 6.",
          why:
            "Le bord comprend les deux côtés droits issus du centre. Ce n'est pas seulement la partie courbe.",
        },
        {
          move: "Le périmètre est 12 + 2π cm. Cela fait environ 18.28 cm.",
          why:
            "Les côtés droits donnent 12 cm. L'arc donne environ 6.28 cm. Le total est plus grand que chacune des deux parties.",
        },
      ],
      answer: "12 + 2π cm, soit environ 18.28 cm.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "L'aire d'un secteur vaut (θ/360) × 2πr.",
      whyItFails:
        "2πr est la circonférence. C'est une longueur. Une fraction de longueur reste une longueur, pas une aire. Une aire demande deux facteurs de longueur. La formule de l'aire utilise donc πr². Les deux formules se ressemblent parce qu'elles utilisent la même fraction. Leurs ensembles de départ sont différents.",
      correction:
        "Décide d'abord ce que la question demande : une distance le long du bord ou une surface à l'intérieur. Utilise 2πr pour l'arc et πr² pour l'aire. Ajoute ensuite les bonnes unités.",
      contrast: {
        wrong: "Aire du secteur = (60/360) × 2π × 6 = 2π cm",
        right: "Aire du secteur = (60/360) × π × 6² = 6π cm²",
      },
    },
    {
      id: "m2",
      belief: "Le périmètre d'un secteur se réduit à la longueur de son arc.",
      whyItFails:
        "L'arc n'est que la partie courbe du bord. Le secteur a aussi deux rayons droits. Ils vont du centre aux extrémités de l'arc. Donner l'arc seul sous-estime la distance parcourue autour de la figure.",
      correction:
        "Ajoute l'arc à 2r. Un secteur de 60° et de rayon 6 a un périmètre de 2π + 12 cm. Ce n'est pas 2π cm.",
      contrast: {
        wrong: "Périmètre = 2π cm",
        right: "Périmètre = 2π + 12 cm",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Un secteur a un rayon de 4 cm et un angle de 90°. Calcule son aire.",
      hint: "Un quart de l'aire du cercle, πr².",
      answer: "Un quart de 16π vaut 4π cm².",
      feedback: {
        correct: "Tu as utilisé la fraction d'un quart et la formule de l'aire.",
        incorrect:
          "90° est un quart de 360°, et l'aire entière vaut 16π. L'aire du secteur est 4π cm².",
      },
    },
    {
      id: "p2",
      prompt:
        "Un secteur a un rayon de 10 cm et un angle de 36°. Calcule la longueur de son arc.",
      hint:
        "36° est un dixième d'un tour complet ; la circonférence vaut 20π.",
      answer: "Un dixième de 20π vaut 2π cm.",
      feedback: {
        correct:
          "Tu as appliqué la fraction à la circonférence et non à l'aire.",
        incorrect:
          "La circonférence vaut 2π × 10 = 20π. Un dixième de cette valeur fait 2π cm, une longueur.",
      },
    },
    {
      id: "p3",
      prompt:
        "Un secteur a un rayon de 5 cm et un angle de 180°. Quel est son périmètre ?",
      hint: "Le bord d'un demi-cercle est l'arc plus le diamètre.",
      answer: "Arc = 5π cm ; périmètre = 5π + 10 cm.",
      feedback: {
        correct:
          "Tu as ajouté le diamètre, c'est-à-dire les deux rayons mis bout à bout.",
        incorrect:
          "L'arc est la moitié de la circonférence, 5π. Le bord droit est le diamètre, 10 cm, donc le périmètre vaut 5π + 10 cm.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Calcule l'aire d'un secteur de rayon 6 cm dont l'angle mesure 60°. Donne la réponse en fonction de π.",
      modelAnswer: "6π",
      marking: [
        "Utilise la fraction 60/360 = 1/6.",
        "Multiplie par πr² = 36π pour obtenir 6π.",
      ],
      check: {
        accepted: ["6π", "6 pi", "6π cm²", "6 pi cm²"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Calcule la longueur de l'arc du même secteur. Son rayon est 6 cm et son angle 60°. Donne la réponse en fonction de π.",
      modelAnswer: "2π",
      marking: [
        "Utilise la même fraction 1/6 sur la circonférence.",
        "Multiplie 1/6 par 12π pour obtenir 2π.",
      ],
      check: {
        accepted: ["2π", "2 pi", "2π cm", "2 pi cm"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explique pourquoi la fraction θ/360 fonctionne pour l'aire et pour la longueur de l'arc. Explique aussi pourquoi le périmètre d'un secteur n'est pas seulement la longueur de son arc.",
      modelAnswer:
        "Un secteur est la partie du cercle balayée par un angle θ. Il représente donc θ/360 du cercle entier. Cette fraction s'applique à l'aire πr². Elle s'applique aussi à la circonférence 2πr. Les deux sont des grandeurs du même ensemble. L'arc n'est que la partie courbe du bord. Le périmètre comprend aussi les deux rayons. Ils vont du centre aux extrémités de l'arc. Le périmètre vaut donc l'arc plus 2r.",
      marking: [
        "Explique que le secteur représente la même fraction du cercle entier pour les deux mesures.",
        "Nomme πr² et 2πr comme les deux ensembles que la fraction multiplie.",
        "Distingue l'arc des deux rayons droits dans le périmètre.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Une piste d'athlétisme comporte deux lignes droites de 80 m et deux extrémités en demi-cercle de rayon 30 m. Calcule la longueur totale d'un tour. Calcule l'aire délimitée. Indique quelles parties utilisent les formules du cercle et lesquelles ne les utilisent pas.",
      whyItTransfers:
        "La leçon traite d'un seul secteur. La piste combine des parties droites et courbes et demande à la fois le contour et l'aire : l'élève doit donc décomposer la figure et éviter d'appliquer une formule de secteur au rectangle.",
      answer:
        "Les deux demi-cercles forment un cercle entier de rayon 30 : circonférence 60π m, aire 900π m². Les deux lignes droites ajoutent 160 m au contour. Le rectangle situé entre elles mesure 80 m sur 60 m, soit une aire de 4800 m². Longueur totale d'un tour = 160 + 60π m ; aire totale = 4800 + 900π m².",
      marking: [
        "Réunit les deux demi-cercles en un seul cercle et utilise la bonne circonférence et la bonne aire.",
        "Ajoute les deux lignes droites au contour.",
        "Sépare l'aire du rectangle de l'aire du cercle.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Quelle fraction d'un cercle représente un secteur de 90° ?",
      answer: "Un quart, car 90/360 = 1/4.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Quelle est la formule de la longueur de l'arc d'un secteur ?",
      answer: "(θ/360) × 2πr, la même fraction de la circonférence.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Quelles deux parties composent le périmètre d'un secteur ?",
      answer: "L'arc et les deux rayons, donc périmètre = arc + 2r.",
      when: "month-later",
    },
  ],

  summary: [
    "Sais-tu utiliser θ/360 pour trouver la fraction d'un cercle occupée par un secteur ?",
    "Sais-tu calculer la longueur d'un arc avec θ/360 × 2πr et l'aire d'un secteur avec θ/360 × πr² ?",
    "Sais-tu trouver le périmètre d'un secteur en ajoutant son arc aux deux rayons ?",
    "Sais-tu vérifier la réponse d'un secteur par rapport au cercle entier et utiliser les bonnes unités ?",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque expression, chaque tableau et chaque tracé est aussi énoncé en mots : un lecteur qui ne voit pas la mise en page entend quand même ce que représente chaque partie.",
    },
    {
      need: "motor",
      alternative:
        "Les réponses se saisissent dans des champs ordinaires ou se sélectionnent avec des boutons standard ; aucun glisser-déposer, aucun tracé et aucun déplacement du pointeur chronométré n'est demandé.",
    },
    {
      need: "dyslexia",
      alternative:
        "Le travail est découpé en lignes courtes et étiquetées, et chaque nouveau terme est défini à son premier emploi plutôt que dans un glossaire séparé.",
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
        "L'explication, les exemples, les exercices, l'évaluation, la tâche de transfert et les questions de récupération sont propres à OpenMind.",
    },
    {
      sourceId: "curriculum-citation",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Programme cité d'après les contenus officiels de mathématiques du GCSE, géométrie et mesures : arcs, secteurs et cercles.",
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

export const FRENCH_TITLE = "Arcs, secteurs et cercles";
