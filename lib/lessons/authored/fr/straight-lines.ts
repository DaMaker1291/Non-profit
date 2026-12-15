import type { AuthoredLesson } from "../../../lesson-contract";

// UNE DROITE, C'EST UN TAUX CONSTANT AVEC UNE VALEUR DE DÉPART.
//
// y = mx + c est souvent appris comme deux lettres à placer sur un graphique.
// La leçon commence par un tarif, parce qu'un tarif est un nombre qu'on peut
// expliquer : une somme fixe au départ et un prix par unité parcourue. Le
// graphique devient alors la trace de cette situation, pas un sujet séparé. Le
// coefficient directeur est la variation de y divisée par la variation de x ; il
// se calcule à partir de deux points. L'ordonnée à l'origine est la valeur pour
// x = 0. La leçon garde ces deux questions séparées, car la pente et la hauteur
// de départ sont deux faits indépendants, et lire c comme l'intersection avec
// l'axe des abscisses est la façon la plus fréquente de les confondre.
//
// La leçon traite aussi le coefficient directeur comme un taux qui sort des
// mathématiques. La même division apparaît dans la vitesse, le coût par article
// et toute grandeur qui change d'une quantité fixe par unité. C'est pourquoi la
// tâche finale compare deux tarifs plutôt que de demander un croquis de plus.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "straight-lines",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Programme de mathématiques, cycle 4 : droites, coefficient directeur, ordonnée à l'origine, équations de droites, droites parallèles et perpendiculaires, taux de variation",
    level: "Cycle 4 à seconde",
    note:
      "Programme cité d'après les contenus officiels de mathématiques. Toutes les explications, exemples, évaluations et la comparaison de tarifs sont originales. Aucun texte de programme ni question d'examen n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Trouver le coefficient directeur d'une droite à partir de son équation ou de deux points. Dire ce que ce coefficient mesure.",
      evidence:
        "L'élève trouve le coefficient directeur de la droite passant par (2 ; 5) et (6 ; 13) : il obtient 2, montre la division de la variation de y par celle de x, et dit que y augmente de deux unités pour chaque unité horizontale.",
    },
    {
      statement:
        "Nommer le coefficient directeur et l'ordonnée à l'origine dans y = mx + c. Ne pas confondre l'ordonnée à l'origine avec l'intersection avec l'axe des abscisses.",
      evidence:
        "Pour y = 3x − 4, l'élève dit que le coefficient directeur est 3 et que la droite coupe l'axe vertical en −4, puis résout 3x − 4 = 0 pour trouver qu'elle coupe l'axe horizontal en 4/3.",
    },
    {
      statement:
        "Trouver l'équation d'une droite passant par deux points. La trouver à partir d'un point et d'un coefficient directeur donné.",
      evidence:
        "L'élève trouve l'équation de la droite passant par (1 ; 3) et (4 ; 9) : y = 2x + 1, et vérifie que les deux points la satisfont.",
    },
    {
      statement:
        "Reconnaître des coefficients directeurs parallèles ou perpendiculaires. Les utiliser pour résoudre un petit problème de géométrie ou de modélisation.",
      evidence:
        "L'élève dit qu'une droite perpendiculaire à y = 2x + 1 a pour coefficient directeur −1/2, et utilise deux équations de coût pour trouver à partir de quand un tarif devient moins cher.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["coordinates", "linear-equations"],
    check: [
      {
        id: "d1",
        question: "Que signifie le point (4 ; −2) sur une grille de coordonnées ?",
        answer:
          "Il est à quatre unités à droite de l'origine et à deux unités vers le bas. La première coordonnée est horizontale. La seconde est verticale. Le signe moins place le point sous l'axe horizontal.",
        targets: ["coordinates"],
      },
      {
        id: "d2",
        question: "Résous 3x − 5 = 10. Montre chaque opération inverse.",
        answer:
          "Ajoute 5 aux deux membres. On obtient 3x = 15. Divise les deux membres par 3. On obtient x = 5. Chaque étape garde les deux membres égaux.",
        targets: ["linear-equations"],
      },
      {
        id: "d3",
        question: "Quelle est la différence entre l'axe des abscisses et l'axe des ordonnées ?",
        answer:
          "L'axe des abscisses est la droite numérique horizontale. Tous ses points ont y = 0. L'axe des ordonnées est la droite numérique verticale. Tous ses points ont x = 0. Un point de l'axe des abscisses a une ordonnée nulle. Un point de l'axe des ordonnées a une abscisse nulle.",
        targets: ["coordinates"],
      },
    ],
  },

  introduction: {
    hook:
      "Un taxi facture 3 € au départ et 2 € par kilomètre. La course pour d kilomètres coûte 3 + 2d. Un kilomètre coûte 5 €. Deux kilomètres coûtent 7 €. Trois coûtent 9 €. Ces points sont sur une droite. Le 3 est l'endroit où la droite commence pour d = 0. Le 2 est ce qu'elle monte pour chaque kilomètre de plus. Toute équation de droite porte ces deux faits. La situation n'a pas besoin d'être un taxi.",
    why:
      "Un graphique est un résumé court d'une relation. L'équation est la règle qui l'a produite. Un élève qui sait seulement placer des points peut décrire la droite. Il ne peut pas dire pourquoi elle coupe là. Il ne peut pas dire où deux droites se rencontrent. Garde le coefficient directeur et l'ordonnée à l'origine séparés. Une droite a alors deux réglages. L'un change la pente. L'autre monte ou descend la droite sans l'incliner. Utilise cette séparation pour comparer un taux, modéliser un coût ou lire un graphique en sciences.",
  },

  explanation: [
    {
      heading: "Le coefficient directeur est un taux, pas une pente devinée à l'œil",
      paragraphs: [
        "Le coefficient directeur mesure la vitesse à laquelle la droite monte. C'est la variation de y divisée par la variation de x. On dit aussi « la montée sur la course ». Prends les points (2 ; 5) et (6 ; 13). La variation de y est 13 − 5 = 8. La variation de x est 6 − 2 = 4. Le coefficient directeur est donc 8 ÷ 4 = 2. La droite monte de deux unités pour chaque unité vers la droite.",
        "L'ordre des soustractions compte. Prends le premier point en premier dans les deux différences. Le résultat est le même qu'en prenant le second point en premier. Si tu inverses une seule différence, le signe change. Une droite qui descend de gauche à droite a un coefficient directeur négatif. Une droite horizontale a un coefficient directeur nul. La course d'une droite verticale est nulle : son coefficient directeur ne peut donc pas s'écrire. Une droite verticale n'est pas une fonction de x. On ne peut pas l'écrire sous la forme y = mx + c.",
        "Le coefficient directeur est un taux : son unité vient des axes. Un graphique distance–temps a des mètres sur un axe et des secondes sur l'autre. Son coefficient directeur s'exprime en mètres par seconde. Un graphique coût–quantité a un coefficient directeur en euros par article. Un coefficient directeur sans unité cache ce que la droite affirme sur la situation réelle.",
      ],
    },
    {
      heading: "L'ordonnée à l'origine dit où la droite commence, pas où elle coupe l'autre axe",
      paragraphs: [
        "Remplace x par 0 dans y = mx + c. La valeur obtenue est c. La droite coupe donc l'axe vertical en (0 ; c). Prends y = 3x − 4. La droite coupe l'axe vertical en −4. L'autre intersection est une autre question. C'est l'endroit où y = 0. Résous 3x − 4 = 0 et tu obtiens x = 4/3. Les deux intersections sont généralement des nombres différents. Les appeler toutes les deux c est une source d'erreur fiable.",
        "La valeur m est le coefficient directeur. C'est le nombre devant x. Ajoute 1 à x et y change de m. Un m positif fait monter la droite. Un m négatif la fait descendre. Change c et toute la droite monte ou descend. Sa pente ne change pas. Change m et la droite pivote autour de son ordonnée à l'origine. Deux droites qui ont le même m et un c différent sont parallèles. Elles montent au même rythme et ne se rencontrent jamais. Si m et c sont identiques, les deux équations décrivent une seule droite. Tous les points sont alors communs. Ce couple est confondu, pas parallèle.",
        "Une droite horizontale a pour équation y = c. C'est la même chose que y = 0x + c. Son coefficient directeur est nul, car y ne change pas. Une droite verticale a pour équation x = a. Elle n'a pas de coefficient directeur au sens de y = mx + c. Sa pente n'est pas définie, pas infinie. Garde ces deux cas particuliers séparés. Tu n'utiliseras alors pas une formule là où elle ne fonctionne pas.",
      ],
    },
    {
      heading: "Deux points fixent la droite, et un point plus un coefficient directeur aussi",
      paragraphs: [
        "Trouve d'abord le coefficient directeur. Place-le ensuite dans y = mx + c avec l'un des points. Placer un point, c'est le remplacer. Prends (1 ; 3) et (4 ; 9). Le coefficient directeur est (9 − 3) ÷ (4 − 1) = 2. Remplace x par 1 et y par 3 dans y = 2x + c. On obtient 3 = 2 + c, donc c = 1. L'équation est y = 2x + 1. Vérifie l'autre point : 2 × 4 + 1 = 9.",
        "Parfois, tu connais un point et le coefficient directeur. Seule l'ordonnée à l'origine est alors inconnue. Prends une droite de coefficient directeur −3 passant par (2 ; 7). Elle vérifie 7 = −3 × 2 + c. Donc c = 13 et l'équation est y = −3x + 13. L'autre point fonctionne de la même façon. Si deux points donnent deux valeurs de c, le coefficient directeur est faux.",
        "Des droites parallèles ont le même coefficient directeur. Elles montent au même rythme. Des droites perpendiculaires ont des coefficients directeurs dont le produit vaut −1. Une droite perpendiculaire à y = 2x + 1 a donc pour coefficient directeur −1/2. Le moins transforme la montée en descente. L'inverse retourne l'angle d'un quart de tour. La droite ne devient pas seulement moins raide. C'est un fait de géométrie, pas une règle à mémoriser seule.",
      ],
    },
    {
      heading: "Un graphique est une comparaison qu'on peut lire",
      paragraphs: [
        "On peut comparer deux droites par leurs équations. Un tarif est 5 + 0,2d. Un autre est 2 + 0,5d. Le premier coûte plus cher au départ et moins par kilomètre. Égalise-les : 5 + 0,2d = 2 + 0,5d. Alors 3 = 0,3d et d = 10. À 10 km, les deux tarifs coûtent la même chose. En dessous de 10 km, le second est moins cher. Au-dessus de 10 km, le premier est moins cher. Le point de croisement répond à une vraie question. Ce n'est pas seulement une coordonnée.",
        "On lit les graphiques scientifiques de la même façon. Sur un graphique distance–temps, le coefficient directeur est la vitesse. Une partie horizontale signifie que l'objet est immobile. Sur un graphique vitesse–temps, le coefficient directeur est l'accélération. L'aire sous la courbe est le déplacement. L'équation de droite relie l'image aux grandeurs. Lis donc le coefficient directeur et l'ordonnée à l'origine avec leurs unités et leur sens.",
        "Un graphique peut tromper si on ne lit pas les axes. Une droite qui paraît raide peut avoir un petit coefficient directeur : c'est le cas quand l'échelle verticale est écrasée. Une droite qui paraît plate peut avoir un grand coefficient directeur : c'est le cas quand l'échelle horizontale est étirée. Les nombres sur les axes font partie de la preuve. L'équation ne dépend pas du dessin. Fais donc confiance à l'équation quand les deux ne sont pas d'accord.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "L'équation nomme la valeur de départ et le taux. Le nombre devant x est le coefficient directeur. La constante est la valeur pour x = 0.",
      notation: "y = 2x + 1   ·   coefficient directeur 2   ·   ordonnée à l'origine 1   ·   passe par (0 ; 1)",
      caption:
        "La droite monte de deux unités pour chaque unité horizontale. Elle coupe l'axe vertical en 1. Trouve l'autre intersection séparément. Résous 2x + 1 = 0 et tu obtiens x = −1/2.",
    },
    {
      id: "r2",
      kind: "maths.graph",
      body:
        "Le triangle montée/course représente le coefficient directeur, dessiné sur la droite. Le côté vertical est la variation de y. Le côté horizontal est la variation de x.",
      notation: "points (1 ; 3) et (4 ; 9)   ·   montée 6   ·   course 3   ·   coefficient directeur 6 ÷ 3 = 2",
      caption:
        "Le triangle ne change pas la droite. Il rend la division visible. Six sur trois donne le même coefficient directeur que deux sur un.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Un coefficient directeur perpendiculaire est l'opposé de l'inverse. Multiplie les deux coefficients directeurs et tu obtiens −1. Ce produit est le signe d'un angle droit.",
      notation: "y = 2x + 1   ·   coefficient directeur perpendiculaire = −1/2   ·   2 × (−1/2) = −1",
      caption:
        "La droite perpendiculaire descend d'une demi-unité pour chaque unité horizontale. Il faut le signe moins et l'inverse. Change un seul des deux et l'angle n'est pas droit.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "Deux droites se rencontrent là où leurs valeurs de y sont égales. Résous cette équation et tu obtiens le x du croisement. L'une des équations de départ donne ensuite le y.",
      notation: "5 + 0,2d = 2 + 0,5d   →   3 = 0,3d   →   d = 10",
      caption:
        "À 10 km, les deux tarifs facturent la même somme. Chaque équation est une affirmation sur le coût. Le croisement est la distance où les deux affirmations s'accordent.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Trouve l'équation de la droite passant par (1 ; 3) et (4 ; 9).",
      steps: [
        {
          move: "Trouve le coefficient directeur : (9 − 3) ÷ (4 − 1) = 6 ÷ 3 = 2.",
          why:
            "Le coefficient directeur est la variation de y divisée par la variation de x. Utilise les points dans le même ordre dans les deux différences.",
        },
        {
          move: "Place le coefficient directeur et un point dans y = 2x + c. Prends (1 ; 3) : 3 = 2 × 1 + c, donc c = 1.",
          why:
            "Le point est sur la droite, donc ses coordonnées doivent vérifier l'équation. Remplace-les : seule l'ordonnée à l'origine reste inconnue.",
        },
        {
          move: "Écris y = 2x + 1. Vérifie l'autre point : 2 × 4 + 1 = 9.",
          why:
            "Tu n'as pas utilisé le second point pour trouver c. C'est donc une vérification indépendante que l'équation décrit la même droite.",
        },
      ],
      answer: "y = 2x + 1",
    },
    {
      id: "w2",
      prompt:
        "Pour la droite y = −3x + 12, donne le coefficient directeur et les deux intersections avec les axes. Dis où la droite coupe chaque axe.",
      steps: [
        {
          move: "Lis le coefficient directeur dans le nombre devant x. Le coefficient directeur est −3.",
          why:
            "Dans y = mx + c, le nombre qui multiplie x est le coefficient directeur. Le signe moins compte : la droite descend de gauche à droite.",
        },
        {
          move: "L'ordonnée à l'origine est 12. La droite coupe donc l'axe vertical en (0 ; 12).",
          why:
            "La constante est la valeur de y quand x vaut zéro. C'est exactement l'intersection avec l'axe vertical.",
        },
        {
          move: "Résous −3x + 12 = 0. Alors −3x = −12 et x = 4. La droite coupe l'axe horizontal en (4 ; 0).",
          why:
            "L'intersection avec l'axe horizontal est l'endroit où y vaut zéro. Il faut la calculer. On ne peut pas la lire dans la constante.",
        },
      ],
      answer: "coefficient directeur −3 ; ordonnée à l'origine (0 ; 12) ; intersection avec l'axe des abscisses (4 ; 0)",
    },
    {
      id: "w3",
      prompt:
        "Un forfait téléphonique coûte 12 € par mois plus 0,10 € par gigaoctet. Un second coûte 20 € par mois sans frais de données. Écris le coût mensuel pour g gigaoctets. Dis quand le premier forfait est moins cher.",
      steps: [
        {
          move: "Écris le premier coût 12 + 0,10g. Écris le second 20.",
          why:
            "L'abonnement mensuel est l'ordonnée à l'origine. Le prix par gigaoctet est le coefficient directeur. Le second forfait a un coefficient directeur nul : son coût ne change pas avec les données.",
        },
        {
          move: "Égalise-les : 12 + 0,10g = 20. Alors 0,10g = 8 et g = 80.",
          why:
            "Le point d'égalité est l'usage pour lequel les deux coûts sont identiques. C'est la frontière entre le moment où l'un est moins cher et celui où l'autre l'est.",
        },
        {
          move: "Teste 50, en dessous de 80. Le premier coûte 17 et le second 20. Le premier est donc moins cher en dessous de 80 gigaoctets. Au-dessus de 80, le premier coûte plus cher.",
          why:
            "Tester de chaque côté du croisement montre quel côté est moins cher. Tester seulement le croisement ne le dit pas.",
        },
      ],
      answer: "Premier : 12 + 0,10g. Second : 20. Le premier est moins cher pour g inférieur à 80 gigaoctets.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Le coefficient directeur est la course divisée par la montée.",
      whyItFails:
        "Inverser la division inverse tous les coefficients directeurs. Une droite raide est alors décrite comme peu raide. Une droite passant par (0 ; 0) et (2 ; 6) monte de six pour une course de deux. Son coefficient directeur est donc 3. Course divisée par montée donne 1/3. Cela décrit une droite bien moins raide. La variation verticale doit être au-dessus. Le coefficient directeur mesure la variation de y pour une unité de x.",
      correction:
        "Écris montée sur course. Remplace ensuite par les deux différences. Vérifie avec un pas. Avance d'une unité vers la droite. y doit changer du coefficient directeur. Une droite qui monte de six pour deux monte de trois pour un.",
      contrast: {
        wrong: "le coefficient directeur de la droite passant par (0 ; 0) et (2 ; 6) est 2 ÷ 6 = 1/3",
        right: "le coefficient directeur de la droite passant par (0 ; 0) et (2 ; 6) est 6 ÷ 2 = 3",
      },
    },
    {
      id: "m2",
      belief: "Le nombre c dans y = mx + c est l'intersection avec l'axe des abscisses.",
      whyItFails:
        "La constante c est la valeur de y quand x = 0. C'est donc l'intersection avec l'axe vertical. Prends y = 2x + 4. La droite coupe l'axe vertical en 4, pas l'axe horizontal. L'intersection avec l'axe horizontal est l'endroit où y = 0. Cela donne x = −2. Si tu échanges les deux, l'intersection est placée sur le mauvais axe. Tous les croquis sont alors faux.",
      correction:
        "Remplace x par 0 pour trouver l'ordonnée à l'origine. Remplace y par 0 pour trouver l'intersection avec l'axe des abscisses. Les deux questions donnent des équations différentes et, en général, des nombres différents.",
      contrast: {
        wrong: "y = 2x + 4 coupe l'axe horizontal en 4",
        right: "y = 2x + 4 coupe l'axe vertical en 4 et l'axe horizontal en −2",
      },
    },
    {
      id: "m3",
      belief: "Une droite perpendiculaire a le coefficient directeur inverse, et le signe reste le même.",
      whyItFails:
        "Un inverse seul garde la droite montante. Elle devrait descendre. L'angle n'est alors pas droit. Les coefficients directeurs de deux droites perpendiculaires ont un produit égal à −1. Il faut l'inverse et le changement de signe. Une droite perpendiculaire à y = 3x a pour coefficient directeur −1/3, pas 1/3.",
      correction:
        "Inverse le coefficient directeur et change son signe. Vérifie ensuite le produit : 3 × (−1/3) = −1. Si le produit ne vaut pas −1, les droites ne sont pas perpendiculaires.",
      contrast: {
        wrong: "une droite perpendiculaire à y = 3x a pour coefficient directeur 1/3",
        right: "une droite perpendiculaire à y = 3x a pour coefficient directeur −1/3, car 3 × (−1/3) = −1",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Trouve le coefficient directeur de la droite passant par (2 ; 1) et (5 ; 10).",
      hint: "Soustrais les ordonnées et les abscisses dans le même ordre, puis divise la variation de y par celle de x.",
      answer: "3, car (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3.",
      feedback: {
        correct:
          "La variation verticale est 9 et la variation horizontale est 3 : la droite monte de trois unités pour chaque unité horizontale.",
        incorrect:
          "La variation de y est 10 − 1 = 9, pas 5 − 2 = 3. Divise 9 par 3 pour obtenir 3 ; inverser la division donnerait 1/3.",
      },
    },
    {
      id: "p2",
      prompt: "Donne le coefficient directeur et l'ordonnée à l'origine de y = −4x + 7.",
      hint: "Compare l'équation à y = mx + c. Le signe appartient au coefficient de x.",
      answer: "coefficient directeur −4 ; ordonnée à l'origine 7",
      feedback: {
        correct:
          "Le coefficient de x est −4 : la droite descend de quatre unités pour chaque unité horizontale. La constante 7 est la valeur pour x = 0.",
        incorrect:
          "Le coefficient directeur est le coefficient entier −4, pas 4. L'ordonnée à l'origine est la constante 7, c'est-à-dire la valeur quand x = 0.",
      },
    },
    {
      id: "p3",
      prompt: "Trouve l'équation de la droite passant par (2 ; 11) avec un coefficient directeur de 3.",
      hint: "Remplace x par 2 et y par 11 dans y = 3x + c, puis résous pour c.",
      answer: "y = 3x + 5",
      feedback: {
        correct:
          "11 = 3 × 2 + c donne c = 5, et la vérification du point donne 3 × 2 + 5 = 11.",
        incorrect:
          "Le point doit vérifier l'équation : 11 = 6 + c, donc c = 5. L'équation est y = 3x + 5, pas y = 3x + 11.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Trouve le coefficient directeur de la droite passant par (−1 ; 4) et (3 ; 12).",
      modelAnswer: "2",
      marking: [
        "Soustrait les coordonnées dans un ordre constant : 12 − 4 = 8 et 3 − (−1) = 4.",
        "Divise la variation de y par celle de x pour obtenir 2.",
      ],
      check: { accepted: ["2", "2/1"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Une droite a pour équation y = 4x − 8. Un élève dit que son intersection avec l'axe des abscisses est −8. Explique pourquoi c'est faux. Trouve la bonne intersection avec l'axe des abscisses. Donne l'ordonnée à l'origine.",
      modelAnswer:
        "La constante −8 est l'ordonnée à l'origine. C'est la valeur de y quand x = 0. La droite coupe donc l'axe vertical en (0 ; −8). L'intersection avec l'axe des abscisses est l'endroit où y = 0. Résous 4x − 8 = 0. Alors 4x = 8 et x = 2. La droite coupe l'axe horizontal en (2 ; 0). L'élève a lu la constante comme la mauvaise intersection. Les deux intersections répondent à des questions différentes. Ce sont en général des points différents.",
      marking: [
        "Identifie −8 comme l'ordonnée à l'origine et explique que c'est la valeur pour x = 0.",
        "Résout correctement 4x − 8 = 0 pour obtenir x = 2.",
        "Donne les deux intersections sous forme de coordonnées ou distingue clairement les axes.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Une droite est parallèle à y = −2x + 5 et passe par (1 ; 1). Trouve son équation.",
      modelAnswer: "y = −2x + 3",
      marking: [
        "Utilise le même coefficient directeur −2, car des droites parallèles ont le même coefficient directeur.",
        "Remplace (1 ; 1) pour trouver l'ordonnée à l'origine 3 et vérifie le point.",
      ],
      check: { accepted: ["y = −2x + 3", "y=-2x+3", "y = -2x + 3"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Un graphique montre la droite y = 2x − 1. Donne son coefficient directeur et son ordonnée à l'origine. Trouve son intersection avec l'axe des abscisses. Dis ce que le coefficient directeur signifie pour chaque unité de x en plus.",
      modelAnswer:
        "L'équation est de la forme y = mx + c. Le coefficient directeur est donc 2 et l'ordonnée à l'origine est (0 ; −1). L'intersection avec l'axe des abscisses est l'endroit où y = 0. Alors 0 = 2x − 1 donne x = 0,5. La droite coupe l'axe en (0,5 ; 0). Un coefficient directeur de 2 signifie que y augmente de 2 quand x augmente de 1. La droite monte deux fois plus vite qu'elle avance vers la droite.",
      marking: [
        "Lit le coefficient directeur 2 et l'ordonnée à l'origine (0 ; −1).",
        "Résout 2x − 1 = 0 pour trouver l'intersection 0,5 avec l'axe des abscisses.",
        "Explique le coefficient directeur comme une variation de +2 en y pour chaque +1 en x.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "La distance d'un cycliste par rapport à chez lui après t heures est modélisée par d = 18t + 5. Un second cycliste part à 20 km de chez lui et roule vers chez lui à 12 km/h : sa distance est d = 20 − 12t. Trouve quand et où ils se rencontrent. Explique ce que signifient les coefficients directeurs ici.",
      whyItTransfers:
        "L'élève doit interpréter deux équations comme deux trajets, reconnaître qu'un coefficient directeur est positif et l'autre négatif, résoudre l'intersection, puis traduire les coordonnées en temps et en distance. L'algèbre est la même comparaison de deux droites, mais les signes et le sens physique demandent une décision qu'un croquis seul ne fournit pas.",
      answer:
        "Pose 18t + 5 = 20 − 12t. Alors 30t = 15, donc t = 0,5 heure, soit 30 minutes. Remplace pour trouver d = 18 × 0,5 + 5 = 14 km de chez lui. Le coefficient directeur +18 du premier cycliste signifie que sa distance à chez lui augmente de 18 km par heure. Le coefficient directeur −12 du second signifie que sa distance à chez lui diminue de 12 km par heure, car il roule vers chez lui. Les coefficients directeurs ont des signes opposés parce que les distances changent dans des sens opposés.",
      marking: [
        "Égalise les deux expressions de distance et résout pour t.",
        "Remplace le temps dans l'une des équations pour obtenir la distance de rencontre.",
        "Explique le coefficient directeur positif comme un éloignement et le négatif comme un rapprochement, avec l'unité km par heure.",
        "Donne l'heure de rencontre 0,5 heure ou 30 minutes et la distance 14 km.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Donne le coefficient directeur et l'ordonnée à l'origine de y = 5x − 2.",
      answer: "coefficient directeur 5 ; ordonnée à l'origine −2, au point (0 ; −2).",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Trouve le coefficient directeur de la droite passant par (0 ; 4) et (3 ; 10).",
      answer: "2, car (10 − 4) ÷ (3 − 0) = 6 ÷ 3 = 2.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Quel est le coefficient directeur d'une droite perpendiculaire à y = −1/2 x + 7 ?",
      answer: "2. L'opposé de l'inverse de −1/2 est 2, et leur produit vaut −1.",
      when: "month-later",
    },
  ],

  summary: [
    "Une droite est une valeur de départ plus un taux constant. C'est y = mx + c. Ici, m est le coefficient directeur et c l'ordonnée à l'origine.",
    "Le coefficient directeur est la variation de y divisée par la variation de x. C'est un taux : il porte les unités des axes.",
    "L'ordonnée à l'origine est la valeur pour x = 0. Trouve l'intersection avec l'axe des abscisses en résolvant y = 0. C'est en général un autre point.",
    "Deux points fixent une droite. Trouve d'abord le coefficient directeur. Remplace ensuite un point pour trouver l'ordonnée à l'origine.",
    "Des droites parallèles ont le même coefficient directeur. Les coefficients directeurs de droites perpendiculaires ont un produit égal à −1. Deux droites se coupent là où leurs équations donnent le même y.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque droite est décrite par son équation, son coefficient directeur et ses deux intersections en mots : le graphique n'est pas la seule source de la relation.",
    },
    {
      need: "low-vision",
      alternative:
        "La montée et la course sont données comme des différences numériques avant la division, et l'équation est écrite dans le même grand texte que la prose, pas dans une petite image.",
    },
    {
      need: "colour-vision",
      alternative:
        "Les deux droites d'une comparaison sont distinguées par leurs équations et leurs étiquettes autant que par un style visuel : le tarif moins cher peut être identifié sans la couleur.",
    },
    {
      need: "motor",
      alternative:
        "L'élève saisit les coefficients directeurs et les équations au clavier ; aucun déplacement de points ni tracé de droite n'est nécessaire.",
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
        "Tous les textes d'enseignement, exemples, évaluations et la tâche de transfert sur les deux cyclistes sont originaux.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Programme cité d'après les contenus officiels de mathématiques pour les droites.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-11",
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
