import type { AuthoredLesson } from "../../../lesson-contract";

// LE COUPLE EST UNE ADRESSE, PAS DEUX NOMBRES QUI SE TROUVENT CÔTE À CÔTE.
//
// L'échec signalé n'est pas « je ne sais pas placer un point ». C'est que
// (2 ; 5) et (5 ; 2) sont traités comme le même endroit, qu'un zéro est lu comme
// « sur l'axe qu'il nomme », et qu'une équation est prise pour l'étiquette d'une
// image plutôt que pour une règle que tout point de la droite doit respecter.
// Cette leçon fait du couple un trajet — d'abord horizontalement, puis
// verticalement —, fait de la substitution le test d'appartenance, et fait de
// « quelle coordonnée est fixée ? » la question qui distingue une droite
// horizontale d'une droite verticale. Le plan voisin dessine déjà y = 2x + 1 ;
// cette leçon enseigne ce que ce dessin signifie et comment vérifier un point.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "coordinates",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Programme de mathématiques, cycle 4 : repérage dans le plan, coordonnées dans les quatre quadrants, droites et intersection de deux droites",
    level: "Cycle 4 à seconde",
    note:
      "Programme cité d'après les contenus officiels de mathématiques. Aucun texte de programme, manuel ou leçon commerciale n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Placer et lire un couple de coordonnées dans l'un des quatre quadrants, y compris avec des coordonnées négatives. Expliquer pourquoi l'ordre des deux nombres fait partie de l'adresse.",
      evidence:
        "L'élève place (3 ; -2) trois cases à droite et deux vers le bas, le distingue de (-3 ; 2) et de (2 ; 3), nomme le quadrant, et dit qu'une coordonnée nulle signifie aucun déplacement sur cet axe.",
    },
    {
      statement:
        "Utiliser une équation comme une règle. Construire un tableau de valeurs. Placer les points et les relier. Décider par substitution si un point donné appartient à la droite.",
      evidence:
        "Pour y = 2x + 1, l'élève produit les couples (-1 ; -1), (0 ; 1), (1 ; 3) et (2 ; 5), et rejette (2 ; 4) parce que 2(2) + 1 = 5 et non 4.",
    },
    {
      statement:
        "Distinguer une droite horizontale d'une droite verticale. Demander quelle coordonnée son équation fixe. Lire le point où deux droites se coupent.",
      evidence:
        "L'élève décrit y = 3 comme horizontale à la hauteur 3 et x = -2 comme verticale en -2, donne leur intersection (-2 ; 3), et explique que le croisement est le couple qui vérifie les deux équations.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["negatives"],
    check: [
      {
        id: "d1",
        question: "Calcule -3 + 5.",
        answer:
          "2. Pars de trois places à gauche de zéro. Avance de cinq places vers la droite. Tu arrives deux places à droite de zéro. Placer une coordonnée négative est le même déplacement le long d'un axe.",
        targets: ["negatives"],
      },
      {
        id: "d2",
        question: "Calcule 2 × (-3) + 1.",
        answer:
          "-5. Doubler trois vers la gauche donne six vers la gauche. Ajouter un déplace d'une place vers zéro. C'est exactement ainsi qu'un x négatif entre dans y = 2x + 1.",
        targets: ["negatives"],
      },
    ],
  },

  introduction: {
    hook:
      "Une ville est dessinée sur une grille. La gare est au centre. Un ami t'écrit : « retrouve-moi à (3 ; 2) ». Trois rues vers l'est et deux vers le nord, c'est un café. Deux rues vers l'est et trois vers le nord, c'est le canal. Les deux mêmes nombres nomment deux endroits différents. Les coordonnées sont une adresse. L'ordre est ce qui dit dans quelle rue tu tournes d'abord.",
    why:
      "Une grille transforme un couple de nombres en un endroit. Elle transforme une équation en un ensemble d'endroits. C'est pour cela que les graphiques sont utiles. L'image n'est pas une décoration. Elle contient tous les couples qui obéissent à une règle. Trois questions rendent tout graphique lisible. Quel nombre est horizontal, et quel nombre est vertical ? Que signifie une coordonnée nulle ? Quelle quantité l'équation fixe-t-elle ? Un élève qui répond à ces trois questions peut placer un point, tester si un point est sur une droite, distinguer une droite horizontale d'une verticale, et lire l'endroit où deux droites se coupent. Ce croisement est la même chose que résoudre deux équations en même temps.",
  },

  explanation: [
    {
      heading: "Un couple est un trajet : d'abord horizontalement, puis verticalement",
      paragraphs: [
        "Le premier nombre de (x ; y) est la coordonnée horizontale. Le second est la coordonnée verticale. Pars de l'origine (0 ; 0). (3 ; -2) signifie donc avancer de trois places vers la droite et descendre de deux places. L'ordre suit l'alphabet : x avant y. Il suit aussi la façon de lire une carte : l'est avant le nord. Le couloir avant l'escalier. Les deux axes partagent le plan en quatre quadrants. En haut à droite, les deux coordonnées sont positives. En haut à gauche, x est négatif et y positif. En bas à gauche, les deux sont négatifs. En bas à droite, x est positif et y négatif.",
        "Une coordonnée nulle est une information, pas un nombre manquant. (0 ; 3) signifie aucun déplacement horizontal. Le point est donc sur l'axe vertical, trois cases plus haut. (4 ; 0) signifie aucun déplacement vertical : le point est sur l'axe horizontal, quatre cases à droite. C'est pourquoi les axes sont les droites x = 0 et y = 0. Échanger les deux nombres réfléchit le point par rapport à la droite y = x. (2 ; 5) est deux à droite et cinq en haut. (5 ; 2) est cinq à droite et deux en haut. Ce sont deux endroits différents, sauf si les deux nombres sont égaux. Un coefficient directeur ou une distance lus sur le mauvais nombre seront faux eux aussi.",
      ],
    },
    {
      heading: "Une équation est une règle qui dit quels points appartiennent",
      paragraphs: [
        "y = 2x + 1 ne nomme pas une image. Cette équation énonce une relation. Choisis un x, double-le, ajoute un. Le résultat est le y qui va avec. Choisis x = -1, 0, 1 et 2. Alors y = -1, 1, 3 et 5. Les quatre couples vérifient donc la règle : (-1 ; -1), (0 ; 1), (1 ; 3) et (2 ; 5). Place ces couples et relie-les. Tu obtiens une droite. La rectitude est un fait de la règle. Chaque pas de 1 en x ajoute 2 à y. Une courbe passant par les points d'une règle linéaire révèle une erreur de calcul dans le tableau. Ce n'est pas une découverte sur la règle.",
        "Un point est sur la droite exactement quand ses deux coordonnées vérifient l'équation. Teste (2 ; 4). Remplace x par 2 : 2(2) + 1 = 5. Le y du point est 4. (2 ; 4) n'est donc pas sur la droite. Il est une unité sous (2 ; 5). Le test n'est pas facultatif. Un graphique lu à l'œil peut se tromper d'une case. Un tableau peut contenir une erreur, et l'image la dessine fidèlement. L'ordonnée à l'origine est le point où x = 0. Ici, c'est (0 ; 1). La droite coupe l'axe horizontal là où y = 0. Trouve-le en résolvant 2x + 1 = 0. Ne le lis pas seulement sur le tableau.",
      ],
    },
    {
      heading: "Les droites horizontales et verticales fixent une coordonnée",
      paragraphs: [
        "Une droite dont l'équation ne contient que y fixe la hauteur. Tout point de y = 3 a y = 3, quel que soit son x. (0 ; 3), (2 ; 3) et (-1 ; 3) sont donc tous sur cette droite. Elle est horizontale. Une droite dont l'équation ne contient que x fixe la position horizontale. Tout point de x = -2 a x = -2. (-2 ; 0), (-2 ; 3) et (-2 ; -1) sont donc sur cette droite. Elle est verticale. La lettre présente dans l'équation indique quelle coordonnée est fixée. La coordonnée fixée décide de la direction. Un y fixé donne une droite horizontale. Un x fixé donne une droite verticale.",
        "C'est aussi pourquoi les axes ont ces équations. L'axe horizontal est y = 0. L'axe vertical est x = 0. Ce ne sont pas deux droites de plus à mémoriser. Les axes sont les droites où une coordonnée vaut toujours zéro. Une droite comme y = 2x passe par l'origine. Remplacer x par 0 donne y = 0. Une droite comme y = 2x + 1 ne passe pas par l'origine. Son ordonnée à l'origine est 1. Lire une ordonnée à l'origine sur un graphique est une substitution déguisée. La vérifier ainsi te protège d'un axe mal étiqueté et d'une échelle irrégulière.",
      ],
    },
    {
      heading: "Un croisement est un couple qui vérifie les deux règles",
      paragraphs: [
        "Là où deux droites se coupent, le même point appartient aux deux. Ses coordonnées vérifient donc les deux équations en même temps. Supposons que y = x + 3 et y = 2x + 1 se rencontrent. Au croisement, x + 3 = 2x + 1. Cela donne x = 2, puis y = 5. Le point (2 ; 5) vérifie la première règle, car 5 = 2 + 3. Il vérifie la seconde, car 5 = 2(2) + 1. C'est ce que signifie résoudre un système de deux équations. Le graphique est une image de la réponse. Ce n'est pas une méthode différente.",
        "Un graphique n'est honnête que si ses axes le sont. Supposons que les échelles horizontale et verticale diffèrent. Une droite de coefficient directeur 1 peut alors paraître plus raide qu'une droite de coefficient directeur 2. Les angles lus sur l'image ne sont pas fiables. Les coordonnées lues sur les graduations le restent. Nomme toujours les axes. Vérifie l'échelle avant de décrire une forme. Le test arithmétique tranche une affirmation sur un point, une droite ou un croisement. Remplace et compare. Cela fonctionne quoi que montre l'image.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Un couple est un trajet depuis l'origine. Le premier nombre déplace horizontalement. Le second déplace verticalement. Les signes indiquent le sens.",
      notation:
        "(3 ; -2) = 3 à droite, 2 en bas   ·   (-3 ; 2) = 3 à gauche, 2 en haut   ·   (0 ; -4) = aucun déplacement horizontal, 4 en bas",
      caption:
        "Échanger les nombres échange le trajet. (3 ; -2) est en bas à droite et (-3 ; 2) en haut à gauche. Un zéro signifie aucun déplacement sur cet axe. C'est pourquoi (0 ; -4) est sur l'axe vertical, pas dans un quadrant.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "Une équation donne un y pour chaque x. Un tableau transforme la règle en points. Un point appartient seulement si son couple vérifie la règle.",
      notation:
        "y = 2x + 1   ·   x = -1, 0, 1, 2   ·   y = -1, 1, 3, 5   ·   test (2 ; 4) : 2(2) + 1 = 5, pas 4",
      caption:
        "Le point (2 ; 5) est sur la droite. La règle produit 5 à partir de x = 2. (2 ; 4) est une unité en dessous et échoue au même test. L'ordonnée à l'origine (0 ; 1) est la ligne du tableau où x = 0.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Une droite dont l'équation ne contient que y fixe la hauteur. Elle est donc horizontale. Une droite dont l'équation ne contient que x fixe la position horizontale. Elle est donc verticale.",
      notation:
        "y = 3 : (0 ; 3), (2 ; 3), (-1 ; 3)   ·   x = -2 : (-2 ; 0), (-2 ; 3), (-2 ; -1)   ·   intersection (-2 ; 3)",
      caption:
        "Tout point de y = 3 a pour hauteur 3, quel que soit son x. C'est une droite horizontale. Tout point de x = -2 a x = -2, quelle que soit sa hauteur. Les deux droites se rencontrent une fois, en (-2 ; 3). C'est le seul couple qui vérifie les deux équations.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Place A(3 ; -2), B(-3 ; 2) et C(0 ; -4) sur une même grille. Décris le trajet vers chaque point. Nomme l'endroit où chacun se trouve.",
      steps: [
        {
          move: "Pour A(3 ; -2), avance de 3 vers la droite depuis l'origine. Descends ensuite de 2. A est dans le quadrant en bas à droite.",
          why:
            "Le premier nombre est horizontal et le second vertical. Le moins devant 2 fait descendre le déplacement vertical. Il ne le fait pas aller à gauche.",
        },
        {
          move: "Pour B(-3 ; 2), avance de 3 vers la gauche, puis monte de 2. B est dans le quadrant en haut à gauche.",
          why:
            "Le moins appartient à la coordonnée x. Il inverse donc seulement le déplacement horizontal. B n'est pas A avec les signes changés.",
        },
        {
          move: "Pour C(0 ; -4), ne fais aucun déplacement horizontal. Descends de 4. C est sur l'axe vertical, pas dans un quadrant.",
          why:
            "Une coordonnée nulle signifie que le point ne quitte pas cet axe. C est sur l'axe des ordonnées parce que x = 0. Il serait sur l'axe des abscisses seulement si son y valait 0.",
        },
        {
          move: "Vérifie l'ordre. A est (3 ; -2), pas (-2 ; 3). Lire le couple à l'envers placerait A en haut à gauche, là où est B.",
          why:
            "Inverser le couple n'est pas une petite erreur. Cela déplace le point dans un autre quadrant. Dis le trajet à voix haute pour vérifier : « trois à droite, deux en bas ».",
        },
      ],
      answer:
        "A est à 3 à droite et 2 en bas, en bas à droite. B est à 3 à gauche et 2 en haut, en haut à gauche. C est à 4 en bas, sur l'axe vertical.",
    },
    {
      id: "w2",
      prompt:
        "Complète un tableau pour y = 2x - 1 avec x = -1, 0, 1 et 2. Place les points et relie-les. Décide ensuite si (3 ; 4) est sur la droite.",
      steps: [
        {
          move: "Remplace chaque x. 2(-1) - 1 = -3. 2(0) - 1 = -1. 2(1) - 1 = 1. 2(2) - 1 = 3.",
          why:
            "Le tableau est la règle appliquée quatre fois. Traite d'abord le x négatif. Doubler -1 donne -2, pas +2, et cela garde la première ligne juste.",
        },
        {
          move: "Les couples sont (-1 ; -3), (0 ; -1), (1 ; 1) et (2 ; 3). Place-les. Relie-les par une droite.",
          why:
            "Chaque couple est (x ; y), dans cet ordre. Les points sont alignés parce que chaque pas de 1 en x ajoute 2 à y. Une déviation signifierait qu'une ligne est fausse.",
        },
        {
          move: "La droite coupe l'axe vertical en (0 ; -1). C'est la valeur de y quand x = 0.",
          why:
            "L'ordonnée à l'origine est une entrée du tableau, pas un fait séparé. L'équation et le tableau doivent donner le même point.",
        },
        {
          move: "Teste (3 ; 4). Remplace x par 3 dans la règle : 2(3) - 1 = 5. Le y du point est 4. (3 ; 4) n'est donc pas sur la droite. (3 ; 5) l'est.",
          why:
            "Un point appartient seulement si ses deux coordonnées vérifient l'équation. La substitution est le test. Un graphique lu à l'œil peut facilement se tromper d'une case.",
        },
      ],
      answer:
        "Tableau : -3, -1, 1, 3 pour x = -1, 0, 1, 2. Ordonnée à l'origine (0 ; -1). (3 ; 4) n'est pas sur la droite. La règle donne 5 pour x = 3.",
    },
    {
      id: "w3",
      prompt:
        "Sur une même grille, décris les droites y = 3 et x = -2. Donne le point où elles se rencontrent.",
      steps: [
        {
          move: "y = 3 fixe la hauteur à 3. Des points comme (0 ; 3), (2 ; 3) et (-1 ; 3) la vérifient. La droite est donc horizontale.",
          why:
            "L'équation ne contient que y, donc x est libre. Une coordonnée horizontale libre avec une hauteur fixe donne une droite de gauche à droite.",
        },
        {
          move: "x = -2 fixe la position horizontale à -2. Des points comme (-2 ; 0), (-2 ; 3) et (-2 ; -1) la vérifient. La droite est donc verticale.",
          why:
            "Ici, y est libre et x est fixé. La lettre de l'équation est la coordonnée qui ne peut pas changer. C'est elle qui décide de la direction.",
        },
        {
          move: "Le croisement doit vérifier les deux. Son x est -2 et son y est 3. C'est donc (-2 ; 3).",
          why:
            "Un point sur les deux droites doit obéir aux deux équations en même temps. Lis le croisement sur l'image. Vérifie-le ensuite par substitution. Les deux méthodes donnent la même réponse.",
        },
      ],
      answer: "y = 3 est horizontale à la hauteur 3. x = -2 est verticale en -2. Elles se rencontrent en (-2 ; 3).",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "(2 ; 5) et (5 ; 2) nomment le même point. Les deux utilisent les nombres 2 et 5.",
      whyItFails:
        "L'ordre est l'adresse. (2 ; 5) est deux à droite et cinq en haut. (5 ; 2) est cinq à droite et deux en haut. Échanger le couple réfléchit le point par rapport à la droite y = x. Les deux points sont donc différents, sauf si les nombres sont égaux. Toute lecture ultérieure d'un coefficient directeur ou d'une intersection hérite de l'erreur.",
      correction:
        "Dis le trajet à voix haute avant de placer : « deux à droite, cinq en haut ». Écris x avant y à chaque fois. Sur une carte, utilise l'est avant le nord. Si un point paraît faux, vérifie d'abord son ordre. Vérifie ensuite le calcul.",
      contrast: {
        wrong: "(2 ; 5) et (5 ; 2) sont le même endroit",
        right: "(2 ; 5) est 2 à droite et 5 en haut ; (5 ; 2) est 5 à droite et 2 en haut",
      },
    },
    {
      id: "m2",
      belief: "(0 ; 3) est sur l'axe des abscisses, parce que la première coordonnée est 0.",
      whyItFails:
        "Un x nul signifie aucun déplacement horizontal. Le point ne quitte donc pas l'axe vertical. Il est trois cases plus haut, sur l'axe des ordonnées. L'axe des abscisses est l'ensemble des points dont y = 0, comme (4 ; 0). Ce n'est pas l'ensemble des points dont x = 0.",
      correction:
        "Demande quelle coordonnée vaut zéro. Nomme ensuite l'autre axe. L'axe vertical est x = 0. L'axe horizontal est y = 0. Place le point et regarde sur quel axe il se trouve. Ne raisonne pas à partir de la position du nombre dans le couple.",
      contrast: {
        wrong: "(0 ; 3) est sur l'axe des abscisses",
        right: "(0 ; 3) est sur l'axe des ordonnées ; (3 ; 0) est sur l'axe des abscisses",
      },
    },
    {
      id: "m3",
      belief: "y = 3 est une droite verticale, parce que l'équation commence par y.",
      whyItFails:
        "L'équation fixe y, c'est-à-dire la hauteur, pour tous les points. x est libre. Une hauteur fixe avec une position horizontale libre dessine une droite horizontale. La droite x = 3 fait le contraire. Elle fixe la position horizontale, donc elle est verticale.",
      correction:
        "Choisis deux points qui vérifient l'équation. S'ils ont le même y et des x différents, la droite est horizontale. S'ils ont le même x et des y différents, elle est verticale. La lettre présente est la coordonnée fixée. La coordonnée fixée décide de la direction.",
      contrast: {
        wrong: "y = 3 est verticale",
        right: "y = 3 est horizontale à la hauteur 3 ; x = 3 est verticale en 3",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Un point est à 4 places à gauche et 3 places en bas de l'origine. Écris ses coordonnées et nomme le quadrant où il se trouve.",
      hint:
        "La gauche est le sens horizontal négatif et le bas le sens vertical négatif. Écris d'abord le déplacement horizontal.",
      answer:
        "Le point est (-4 ; -3). Les deux coordonnées sont négatives : il est dans le quadrant en bas à gauche, le troisième quadrant.",
      feedback: {
        correct:
          "Tu as gardé le déplacement horizontal en premier et donné un sens aux deux signes, au lieu de les traiter comme une décoration.",
        incorrect:
          "La gauche rend x négatif et le bas rend y négatif : le couple est (-4 ; -3) dans cet ordre. Écrire (-3 ; -4) donnerait 3 à gauche et 4 en bas, un autre point.",
      },
    },
    {
      id: "p2",
      prompt:
        "Complète le tableau de valeurs pour x = 0, 1 et 2 avec y = 3x - 2. Décide ensuite si (2 ; 5) est sur la droite.",
      hint:
        "Remplace chaque x dans la règle. Pour la dernière question, compare le y produit par la règle au y du couple, pas seulement le x.",
      answer:
        "Le tableau donne y = -2, 1 et 4 pour x = 0, 1 et 2. Pour x = 2, la règle donne 3(2) - 2 = 4, mais le point a y = 5 : (2 ; 5) n'est pas sur la droite ; (2 ; 4) l'est.",
      feedback: {
        correct:
          "Tu as utilisé la règle pour construire le tableau, puis de nouveau pour tester le point : c'est la même opération dans deux sens.",
        incorrect:
          "La règle donne 4 quand x = 2, pas 5 : (2 ; 5) est une unité au-dessus de la droite. Un point est sur la droite seulement si la règle produit son y à partir de son x.",
      },
    },
    {
      id: "p3",
      prompt: "Décris les droites y = -1 et x = 4. Donne le point où elles se rencontrent.",
      hint:
        "Demande quelle coordonnée chaque équation fixe. Un y fixé donne une droite horizontale ; un x fixé donne une droite verticale.",
      answer:
        "y = -1 est horizontale à la hauteur -1 ; x = 4 est verticale en 4. Elles se rencontrent en (4 ; -1), le seul couple dont x vaut 4 et y vaut -1.",
      feedback: {
        correct:
          "Tu as nommé la direction à partir de la coordonnée fixée par chaque équation, puis combiné les deux valeurs fixes pour trouver le croisement.",
        incorrect:
          "y = -1 fixe la hauteur, donc la droite est horizontale ; x = 4 fixe la position horizontale, donc elle est verticale. Le croisement est (4 ; -1), pas (-1 ; 4).",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Un point P est à 2 places à gauche et 5 places en haut de l'origine. Écris les coordonnées de P. Nomme son quadrant. Explique pourquoi (2 ; 5) est un autre point. Un élève dit que (0 ; 3) est sur l'axe des abscisses. Corrige-le. Teste (4 ; 7) par substitution dans y = 2x - 1.",
      modelAnswer:
        "P est (-2 ; 5), dans le quadrant en haut à gauche. (2 ; 5) est 2 à droite et 5 en haut. (-2 ; 5) est 2 à gauche et 5 en haut. Le signe de la coordonnée x déplace le point de l'autre côté de l'axe vertical. Les deux points sont donc différents. (0 ; 3) n'a aucun déplacement horizontal : il est sur l'axe des ordonnées, trois cases plus haut. Un point de l'axe des abscisses a y = 0, comme (3 ; 0). Testons (4 ; 7). Remplace x par 4 dans y = 2x - 1 : 2(4) - 1 = 7. Cela vaut le y du point. (4 ; 7) est donc sur la droite. La substitution vérifie les deux coordonnées en même temps. Une lecture sur un graphique pourrait se tromper d'une case.",
      marking: [
        "Écrit P = (-2 ; 5) et nomme le quadrant en haut à gauche, le deuxième.",
        "Explique que le signe de la coordonnée x, et pas seulement sa valeur, distingue (2 ; 5) de (-2 ; 5).",
        "Corrige (0 ; 3) en l'axe des ordonnées et donne un exemple de point de l'axe des abscisses avec y = 0.",
        "Remplace x par 4 dans la règle, obtient 7, et conclut que (4 ; 7) est sur la droite.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Un point est à 3 places à droite et 4 places en bas de l'origine. Écris ses coordonnées.",
      modelAnswer: "(3 ; -4)",
      marking: [
        "Écrit d'abord le déplacement horizontal : 3.",
        "Utilise un signe négatif pour le déplacement vers le bas : -4, ce qui donne (3 ; -4).",
      ],
      check: { accepted: ["(3 ; -4)", "(3;-4)", "3 ; -4", "3,-4", "(3, -4)", "(3,-4)"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Où la droite x = -2 coupe-t-elle l'axe des abscisses ? Donne les coordonnées du point d'intersection.",
      modelAnswer: "(-2 ; 0)",
      marking: [
        "Utilise x = -2 pour la droite verticale.",
        "Prend y = 0 sur l'axe des abscisses, ce qui donne (-2 ; 0).",
      ],
      check: { accepted: ["(-2 ; 0)", "(-2;0)", "-2 ; 0", "-2,0", "(-2, 0)", "(-2,0)"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Un tableau donne y = 2x − 1. Les valeurs de x sont −1, 0, 1 et 2. Complète le tableau. Place les points et relie-les. Lis la valeur de y quand x = 1,5. Explique pourquoi le point (2 ; 3) est sur la droite.",
      modelAnswer:
        "Les valeurs de y sont −3, −1, 1 et 3. Placés et reliés, les points forment une droite. Pour x = 1,5, la droite est à mi-chemin entre y = 1 et y = 3. Donc y = 2. Le point (2 ; 3) est sur la droite. En remplaçant x par 2, on obtient 2 × 2 − 1 = 3. Cela correspond à sa coordonnée y.",
      marking: [
        "Complète le tableau avec −3, −1, 1 et 3.",
        "Place et relie les points, et lit y = 2 pour x = 1,5.",
        "Remplace x par 2 dans y = 2x − 1 et montre que le résultat vaut 3, donc (2 ; 3) appartient à la droite.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Une application de marche affiche deux chemins rectilignes dans un parc : le chemin A est y = x + 3 et le chemin B est y = 2x + 1. Deux points de contrôle sont marqués en (-2 ; 1) et (2 ; 5). Montre que les deux points sont sur le chemin A. Décide lequel est aussi sur le chemin B. Trouve où les chemins se croisent sans les dessiner. Explique ce que signifie ce croisement. Dis pourquoi une image pourrait tromper sur la pente.",
      whyItTransfers:
        "La leçon place un tableau, teste un point contre une règle et lit un croisement. Ici, l'élève doit tester deux points contre deux règles, utiliser le point commun comme croisement, résoudre le système sans grille, puis raisonner sur ce que signifie une solution commune et sur ce qu'une échelle déformée peut ou ne peut pas montrer. Le calcul est familier ; la décision sur les faits à comparer est nouvelle.",
      answer:
        "Pour le chemin A, (-2 ; 1) donne -2 + 3 = 1 et (2 ; 5) donne 2 + 3 = 5 : les deux points sont sur A. Pour le chemin B, (-2 ; 1) donne 2(-2) + 1 = -3, pas 1 : il n'est pas sur B ; (2 ; 5) donne 2(2) + 1 = 5 : il est sur B. Le croisement est le point qui vérifie les deux règles : x + 3 = 2x + 1, donc x = 2, puis y = 5, soit (2 ; 5), le point commun aux deux chemins. Ce croisement est la solution du système : c'est le seul couple de valeurs qui rend les deux égalités vraies en même temps. Comparer les pentes à l'œil est peu fiable quand les axes ont des échelles différentes, car un même pas sur les deux axes ne représente alors pas la même distance sur la page ; les coordonnées lues sur les graduations restent correctes, mais l'angle apparent ne l'est pas.",
      marking: [
        "Remplace les deux points dans y = x + 3 et montre qu'ils vérifient l'équation.",
        "Teste les deux points dans y = 2x + 1 et identifie (2 ; 5) comme le point commun aux deux chemins.",
        "Résout x + 3 = 2x + 1 pour obtenir x = 2, puis y = 5, et nomme (2 ; 5) comme croisement.",
        "Explique que le croisement est le couple qui vérifie les deux équations, et que des échelles différentes rendent la pente visuelle peu fiable.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Écris les coordonnées du point situé à 5 places à gauche et 2 places en haut de l'origine.",
      answer: "(-5 ; 2) : le déplacement horizontal est négatif et vient en premier, le déplacement vertical est positif et vient en second.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Décide si (3 ; 8) est sur la droite y = 3x - 1, en montrant la substitution.",
      answer:
        "En remplaçant x par 3, on obtient 3(3) - 1 = 8, ce qui vaut le y du point : (3 ; 8) est sur la droite.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Décris les droites y = -2 et x = 4, et donne le point où elles se rencontrent.",
      answer:
        "y = -2 fixe la hauteur, donc elle est horizontale à -2 ; x = 4 fixe la position horizontale, donc elle est verticale en 4. Elles se rencontrent en (4 ; -2).",
      when: "month-later",
    },
  ],

  summary: [
    "Un couple est (x ; y). On se déplace d'abord horizontalement, puis verticalement. L'ordre est l'adresse : échanger les nombres déplace le point.",
    "Une coordonnée nulle signifie aucun déplacement sur cet axe. L'axe vertical est x = 0. L'axe horizontal est y = 0.",
    "Une équation est une règle qui dit quels points appartiennent. Construis un tableau pour tracer la droite. Remplace pour décider si un point donné est dessus.",
    "Un y fixé donne une droite horizontale. Un x fixé donne une droite verticale. La coordonnée fixée décide de la direction.",
    "Là où deux droites se coupent, les coordonnées vérifient les deux équations en même temps. C'est ce que signifie résoudre un système.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque point est décrit par une direction et une distance en mots, en plus du couple de nombres, et chaque tableau est écrit comme une liste de couples (x ; y) dans l'ordre : aucune réponse ne dépend de la vue de la grille.",
    },
    {
      need: "low-vision",
      alternative:
        "Les coordonnées et les équations sont écrites dans le texte à la taille choisie par l'élève. Le dessin du plan est décrit par sa légende, et les réponses de cette leçon nomment le point en mots autant qu'en symboles.",
    },
    {
      need: "dyslexia",
      alternative:
        "Le déplacement horizontal est toujours énoncé avant le vertical, et la règle est appliquée en quatre étapes courtes et numérotées plutôt que dans un tableau dense, pour qu'on puisse suivre une opération à la fois.",
    },
    {
      need: "colour-vision",
      alternative:
        "Les quadrants et les droites sont nommés par leurs coordonnées et par des mots de direction — en haut à gauche, horizontale à la hauteur 3 — jamais par la couleur. Rien dans la leçon ne demande de distinguer des droites par la teinte.",
    },
    {
      need: "motor",
      alternative:
        "Toutes les réponses d'exercice et d'évaluation se saisissent au clavier. Aucun déplacement de points, tracé de droites ou clic sur une grille n'est nécessaire pour montrer la méthode.",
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
        "Toutes les explications, exemples, évaluations et la tâche de transfert sur les deux chemins du parc sont originales.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Programme cité d'après les contenus officiels de mathématiques pour l'algèbre et les graphiques.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-09",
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
      lessonVersion: "1.0.0",
    },
  ],
};
