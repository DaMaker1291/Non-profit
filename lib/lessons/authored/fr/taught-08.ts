import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const FRENCH_TAUGHT_08: Record<string, TaughtLesson> = {
  "straight-lines": {
    hook:
      "Un taxi facture 3 € au départ et 2 € par kilomètre. La course pour d kilomètres coûte 3 + 2d. Que te dit le 3 sur le graphique, et que te dit le 2 ?",
    why:
      "Une équation de droite y = mx + c enregistre deux faits : m est le coefficient directeur, le taux constant de variation, et c est l'ordonnée à l'origine, la valeur de départ. Les garder séparés explique pourquoi une droite monte, où elle coupe les axes et où deux droites se rencontrent.",
    sections: [
      {
        heading: "Le coefficient directeur est un taux, pas une pente devinée à l'œil",
        paragraphs: [
          "Le coefficient directeur mesure l'inclinaison d'une droite : c'est la variation de y divisée par la variation de x, aussi appelée montée sur course. Pour les points (2 ; 5) et (6 ; 13), la variation de y est 13 − 5 = 8 et celle de x est 6 − 2 = 4, donc le coefficient directeur vaut 8 ÷ 4 = 2. La droite monte de deux unités pour chaque unité vers la droite.",
          "Soustrais dans le même ordre pour les deux différences, sinon le signe change. Une droite qui descend de gauche à droite a un coefficient directeur négatif, une droite horizontale a un coefficient directeur nul, et une droite verticale a une course nulle : son coefficient directeur n'est pas défini et elle ne peut pas s'écrire y = mx + c. Le coefficient directeur est un taux : son unité vient des axes, comme des mètres par seconde sur un graphique distance–temps ou des euros par article sur un graphique de coût.",
        ],
        keyTerms: ["coefficient directeur", "montée sur course", "taux"],
        question: "Trouve le coefficient directeur de la droite passant par (2 ; 5) et (6 ; 13).",
        choices: [
          c("2", true, "La variation de y est 13 − 5 = 8 et celle de x est 6 − 2 = 4, donc le coefficient directeur vaut 8 ÷ 4 = 2."),
          c("1/2", false, "Cela divise la course par la montée, 4 ÷ 8. Le coefficient directeur est variation de y ÷ variation de x = 8 ÷ 4 = 2."),
          c("4", false, "4 est la variation de x. Le coefficient directeur divise la variation de y, 8, par celle de x, 4, ce qui donne 2."),
          c("8", false, "8 est seulement la variation de y. Divise-la par la variation de x, 4, pour obtenir 2."),
        ],
        why: "Soustrais dans le même ordre : (13 − 5) ÷ (6 − 2) = 8 ÷ 4 = 2.",
        rule: "Le coefficient directeur d'une droite est la variation de y divisée par la variation de x : il mesure le taux de variation et porte les unités des axes.",
        formula: {
          notation:
            "(2 ; 5) → (6 ; 13)\nvariation de y : 13 − 5 = 8\nvariation de x : 6 − 2 = 4\ncoefficient directeur = 8 ÷ 4 = 2",
          meaning:
            "Le coefficient directeur indique de combien y change pour chaque unité de x. Un coefficient positif monte, un négatif descend, et une droite horizontale a un coefficient nul.",
          example:
            "Entre (2 ; 5) et (6 ; 13), la droite monte de 8 pendant qu'elle avance de 4 vers la droite : elle monte de 2 pour chaque unité vers la droite. Inverser les deux soustractions donne (−8) ÷ (−4) = 2, le même résultat.",
        },
        quickGo: q("Trouve le coefficient directeur de la droite passant par (2 ; 1) et (5 ; 10).", [
          c("3", true, "La variation de y est 10 − 1 = 9 et celle de x est 5 − 2 = 3, donc le coefficient directeur vaut 9 ÷ 3 = 3."),
          c("1/3", false, "Cela divise la course par la montée, 3 ÷ 9. Le coefficient directeur est 9 ÷ 3 = 3."),
          c("9", false, "9 est seulement la variation de y. Divise par la variation de x, 3, pour obtenir 3."),
          c("6", false, "Cela soustrait les coordonnées autrement. Utilise le même ordre : (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3."),
        ], "(10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3."),
      },
      {
        heading: "L'ordonnée à l'origine dit où la droite commence, pas où elle coupe l'autre axe",
        paragraphs: [
          "En remplaçant x par 0 dans y = mx + c, on obtient y = c : la droite coupe l'axe vertical en (0 ; c). Pour y = 3x − 4, l'ordonnée à l'origine est −4. L'intersection avec l'axe des abscisses est l'endroit où y = 0 : résoudre 3x − 4 = 0 donne x = 4/3, un autre point. Appeler c les deux intersections mélange deux questions différentes.",
          "Ici, m est le coefficient directeur, le nombre devant x : ajouter 1 à x change y de m. Un m positif fait monter la droite, un m négatif la fait descendre. Changer c déplace toute la droite vers le haut ou le bas sans changer son inclinaison : deux droites avec le même coefficient directeur et des ordonnées à l'origine différentes sont parallèles ; si m et c coïncident, les droites sont confondues. Une droite horizontale a pour équation y = c avec un coefficient directeur nul, tandis qu'une droite verticale x = a a un coefficient directeur non défini.",
        ],
        keyTerms: ["ordonnée à l'origine", "intersection avec l'axe des abscisses", "parallèle"],
        question: "Pour y = 3x − 4, quels sont le coefficient directeur et l'ordonnée à l'origine ?",
        choices: [
          c("Coefficient directeur 3, ordonnée à l'origine −4", true, "Dans y = mx + c, le coefficient de x est le coefficient directeur 3 et la constante est l'ordonnée à l'origine −4."),
          c("Coefficient directeur −4, ordonnée à l'origine 3", false, "Les deux sont échangés. Le coefficient de x est le coefficient directeur 3, et la constante est l'ordonnée à l'origine −4."),
          c("Coefficient directeur 3, ordonnée à l'origine 4", false, "La constante est −4, signe moins compris : l'ordonnée à l'origine est −4."),
          c("Coefficient directeur −3, ordonnée à l'origine −4", false, "Le coefficient de x est +3 : la droite monte avec un coefficient directeur 3, pas −3."),
        ],
        why: "Compare à y = mx + c : m = 3 est le coefficient directeur et c = −4 est l'ordonnée à l'origine.",
        rule: "Dans y = mx + c, m est le coefficient directeur et c est l'ordonnée à l'origine, la valeur de y quand x = 0.",
        formula: {
          notation:
            "y = mx + c\ny = 3x − 4\nm = 3 (coefficient directeur) ; c = −4 → coupe l'axe vertical en (0 ; −4)\nintersection avec l'axe des abscisses : 3x − 4 = 0 → x = 4/3 → (4/3 ; 0)",
          meaning:
            "L'ordonnée à l'origine est la valeur pour x = 0 et se lit dans c. L'intersection avec l'axe des abscisses se trouve à part en posant y = 0 et en résolvant.",
          example:
            "Pour y = 3x − 4, x = 0 donne −4. Poser y = 0 donne 3x − 4 = 0, donc x = 4/3. Les deux intersections sont des nombres différents sur des axes différents.",
        },
        quickGo: q("Donne le coefficient directeur et l'ordonnée à l'origine de y = −4x + 7.", [
          c("Coefficient directeur −4, ordonnée à l'origine 7", true, "Le coefficient de x est −4 et la constante est 7 : le coefficient directeur vaut −4 et l'ordonnée à l'origine vaut 7."),
          c("Coefficient directeur 4, ordonnée à l'origine 7", false, "Le signe appartient au coefficient directeur. Le coefficient de x est −4 : la droite descend avec un coefficient directeur −4."),
          c("Coefficient directeur 7, ordonnée à l'origine −4", false, "Les deux sont échangés. Le coefficient directeur est le nombre qui multiplie x, −4, et l'ordonnée à l'origine est 7."),
          c("Coefficient directeur −4, ordonnée à l'origine −7", false, "La constante est +7, pas −7 : l'ordonnée à l'origine est 7."),
        ], "Le coefficient de x est −4 et la constante est 7."),
      },
      {
        heading: "Deux points fixent la droite, et un point plus un coefficient directeur aussi",
        paragraphs: [
          "Pour trouver l'équation d'une droite à partir de deux points, calcule d'abord le coefficient directeur, puis remplace un point dans y = mx + c. Pour (1 ; 3) et (4 ; 9), m = (9 − 3) ÷ (4 − 1) = 2. En remplaçant (1 ; 3) : 3 = 2 × 1 + c, donc c = 1. L'équation est y = 2x + 1. L'autre point sert de vérification : 2 × 4 + 1 = 9.",
          "Si tu connais un point et le coefficient directeur, seule l'ordonnée à l'origine est inconnue. Pour une droite de coefficient directeur 3 passant par (2 ; 11), 11 = 3 × 2 + c donne c = 5, donc y = 3x + 5. Deux droites sont parallèles quand elles ont le même coefficient directeur. Elles sont perpendiculaires quand le produit de leurs coefficients directeurs vaut −1 : le coefficient directeur perpendiculaire est l'opposé de l'inverse. Pour y = 2x + 1, il vaut −1/2.",
        ],
        keyTerms: ["équation d'une droite", "parallèle", "perpendiculaire"],
        question: "Trouve l'équation de la droite passant par (1 ; 3) et (4 ; 9).",
        choices: [
          c("y = 2x + 1", true, "Le coefficient directeur est (9 − 3) ÷ (4 − 1) = 2. Avec (1 ; 3) : 3 = 2 + c donne c = 1, donc y = 2x + 1."),
          c("y = 2x + 3", false, "Cela utilise l'ordonnée 3 comme ordonnée à l'origine. En remplaçant (1 ; 3), 3 = 2(1) + c donne c = 1."),
          c("y = 3x + 1", false, "Le coefficient directeur est 6 ÷ 3 = 2, pas 3. La variation de y vaut 6 et celle de x vaut 3."),
          c("y = 2x − 1", false, "En remplaçant (1 ; 3), 3 = 2 + c donne c = +1, donc y = 2x + 1."),
        ],
        why: "Le coefficient directeur vaut (9 − 3) ÷ (4 − 1) = 2, et (1 ; 3) donne c = 1.",
        rule: "Pour trouver l'équation d'une droite à partir de deux points, calcule d'abord le coefficient directeur, puis remplace un point dans y = mx + c pour trouver c.",
        formula: {
          notation:
            "(1 ; 3), (4 ; 9) : m = (9 − 3) ÷ (4 − 1) = 2\ny = 2x + c ; 3 = 2(1) + c → c = 1\ny = 2x + 1 ; vérification (4 ; 9) : 2(4) + 1 = 9\ncoefficient perpendiculaire : 2 × (−1/2) = −1",
          meaning:
            "Le coefficient directeur fixe l'inclinaison, puis un point fixe l'ordonnée à l'origine. Un coefficient directeur perpendiculaire est l'opposé de l'inverse du coefficient d'origine.",
          example:
            "Par (1 ; 3) et (4 ; 9), la droite monte de 6 pour une avancée de 3, donc m = 2. Le point non utilisé (4 ; 9) vérifie que l'équation convient aux deux points.",
        },
        quickGo: q("Trouve l'équation de la droite passant par (2 ; 11) avec un coefficient directeur de 3.", [
          c("y = 3x + 5", true, "Remplace x = 2 et y = 11 dans y = 3x + c : 11 = 6 + c, donc c = 5 et y = 3x + 5."),
          c("y = 3x + 11", false, "Cela utilise 11 comme ordonnée à l'origine. En remplaçant (2 ; 11), 11 = 6 + c donne c = 5."),
          c("y = 3x + 2", false, "Cela utilise l'abscisse comme ordonnée à l'origine. La substitution donne 11 = 6 + c, donc c = 5."),
          c("y = 3x − 5", false, "11 = 6 + c donne c = +5, pas −5. Vérification : 3(2) + 5 = 11."),
        ], "11 = 3 × 2 + c donne c = 5."),
      },
      {
        heading: "Un graphique est une comparaison que l'on peut lire",
        paragraphs: [
          "On peut comparer deux droites par leurs équations. Pour les tarifs 5 + 0,2d et 2 + 0,5d, les égaliser donne 5 + 0,2d = 2 + 0,5d, donc 3 = 0,3d et d = 10. À 10 km, les deux coûtent la même chose ; en dessous de 10 km, le second est moins cher, et au-dessus de 10 km, le premier est moins cher. L'intersection répond à une vraie question.",
          "Les graphiques scientifiques utilisent les mêmes idées : sur un graphique distance–temps, le coefficient directeur est la vitesse et une portion horizontale signifie que l'objet est immobile ; sur un graphique vitesse–temps, le coefficient directeur est l'accélération et l'aire sous la droite est le déplacement. Lis les axes avec soin, car une échelle verticale écrasée peut faire paraître raide un faible coefficient directeur, tandis qu'une échelle horizontale étirée peut faire paraître plat un grand coefficient directeur. Fais confiance à l'équation quand le dessin la contredit.",
        ],
        keyTerms: ["intersection", "déplacement", "coefficient directeur"],
        question: "Deux tarifs sont 5 + 0,2d et 2 + 0,5d. À quelle distance coûtent-ils le même prix ?",
        choices: [
          c("10 km", true, "Égalise 5 + 0,2d = 2 + 0,5d : 3 = 0,3d, donc d = 10 km."),
          c("3 km", false, "3 est la différence entre les prix de départ. Divise 3 par 0,3 pour obtenir d = 10 km."),
          c("30 km", false, "Cela place mal la décimale dans 3 ÷ 0,3. Puisque 0,3 × 10 = 3, la distance est 10 km."),
          c("0,3 km", false, "0,3 est la différence entre les coefficients directeurs, pas la distance. Résoudre 3 = 0,3d donne d = 10 km."),
        ],
        why: "Égalise les coûts : 5 + 0,2d = 2 + 0,5d donne 3 = 0,3d, donc d = 10 km.",
        rule: "On compare deux modèles linéaires en résolvant leurs équations simultanément : le croisement donne la valeur pour laquelle les deux donnent le même résultat.",
        formula: {
          notation:
            "5 + 0,2d = 2 + 0,5d\n3 = 0,3d\nd = 3 ÷ 0,3 = 10\nvérification d = 10 : 5 + 2 = 7 et 2 + 5 = 7\nau-dessus de 10 km : 5 + 0,2d est moins cher",
          meaning:
            "L'intersection est l'endroit où les deux modèles donnent le même résultat. D'un côté, un modèle est plus grand, et de l'autre, l'autre est plus grand.",
          example:
            "À 10 km, les deux tarifs coûtent 7 €. À 5 km, le second coûte 4,50 € et le premier 6 € : le second est donc moins cher sous le croisement.",
        },
        quickGo: q("Un forfait téléphonique coûte 12 + 0,10g et un second coûte 20. À combien de gigaoctets coûtent-ils le même prix ?", [
          c("80", true, "Égalise 12 + 0,10g = 20 : 0,10g = 8 et g = 80."),
          c("8", false, "8 est le coût restant après avoir soustrait l'abonnement. Divise 8 par 0,10 pour obtenir g = 80."),
          c("200", false, "Cela divise 20 par 0,10 sans l'abonnement de 12 €. Résoudre 12 + 0,10g = 20 donne 80."),
          c("20", false, "20 est le coût du second forfait. Le premier l'égale quand 12 + 0,10g = 20, soit g = 80."),
        ], "12 + 0,10g = 20 donne 0,10g = 8, donc g = 80."),
      },
    ],
    summary: [
      "Peux-tu trouver un coefficient directeur à partir de deux points et l'expliquer comme un taux avec unité ?",
      "Peux-tu nommer le coefficient directeur et l'ordonnée à l'origine dans y = mx + c et ne pas confondre les deux intersections ?",
      "Peux-tu trouver l'équation d'une droite à partir de deux points ou d'un point et d'un coefficient directeur ?",
      "Peux-tu utiliser les coefficients directeurs parallèles et perpendiculaires et résoudre où deux droites se coupent ?",
      "Peux-tu lire le coefficient directeur et l'ordonnée à l'origine d'un graphique réel avec leur signification ?",
    ],
  },
  quadratics: {
    hook:
      "Un jardin rectangulaire mesure cinq mètres de plus en longueur qu'en largeur et a une aire de 24 mètres carrés. Si la largeur est x, l'aire vaut x(x + 5) = 24. En développant, on obtient une équation du second degré ; la résoudre donne la seule largeur qui convient.",
    why:
      "Une équation du second degré relie deux grandeurs quand l'une dépend du carré de l'autre : sa courbe n'est donc pas une droite mais une parabole. Ses racines sont les points où la courbe rencontre l'axe des abscisses, et il peut y en avoir deux, une ou aucune. La factorisation, la forme canonique et le discriminant lisent chacun un aspect différent de la même courbe.",
    sections: [
      {
        heading: "Une équation du second degré décrit une courbe. Ses racines sont les points où la courbe rencontre l'axe des abscisses",
        paragraphs: [
          "Une expression du second degré a un terme en x² comme plus haute puissance, par exemple x² + 5x + 6. Sa courbe est une parabole, une courbe lisse en forme de U qui s'ouvre vers le haut quand le coefficient de x² est positif et vers le bas quand il est négatif. Les solutions de l'équation sont les valeurs de x pour lesquelles la courbe coupe l'axe des abscisses, c'est-à-dire les valeurs où l'expression vaut zéro. On les appelle les racines, ou intersections avec l'axe des abscisses.",
          "Une parabole peut couper l'axe deux fois, le toucher une fois ou ne pas le rencontrer : une équation du second degré peut donc avoir deux, une ou aucune racine réelle. Le discriminant d'une équation écrite ax² + bx + c = 0 vaut b² − 4ac. Un discriminant positif donne deux racines, zéro donne une racine double et un discriminant négatif ne donne aucune racine réelle. Le graphique et l'algèbre doivent être d'accord : un désaccord signale une erreur.",
        ],
        keyTerms: ["équation du second degré", "parabole", "racine", "discriminant"],
        question: "Combien de racines réelles une équation du second degré a-t-elle si son discriminant est négatif ?",
        choices: [
          c("Aucune", true, "Une valeur négative sous la racine carrée n'a pas de racine carrée réelle : la parabole ne coupe pas l'axe des abscisses."),
          c("Deux", false, "Deux racines réelles demandent un discriminant positif. Un nombre négatif n'a pas de racine carrée réelle."),
          c("Une racine double", false, "Une racine double apparaît quand le discriminant vaut zéro, pas quand il est négatif."),
          c("Quatre", false, "Une équation du second degré est de degré 2 : elle a au plus deux racines réelles."),
        ],
        why: "Un discriminant négatif place un nombre négatif sous la racine carrée : il n'y a aucune racine réelle.",
        rule: "Les racines réelles d'une équation du second degré sont les intersections de sa parabole avec l'axe des abscisses, et le signe du discriminant indique s'il y en a deux, une ou aucune.",
        formula: {
          notation:
            "y = ax² + bx + c\nΔ = b² − 4ac\nΔ > 0 : deux racines réelles\nΔ = 0 : une racine double\nΔ < 0 : aucune racine réelle",
          meaning:
            "Le discriminant est la partie sous la racine carrée dans la formule de résolution. Son signe décide combien de fois la parabole rencontre l'axe des abscisses.",
          example:
            "Pour x² − 6x + 10 = 0, Δ = (−6)² − 4(1)(10) = −4. La parabole ne coupe jamais l'axe ; sa forme canonique est (x − 3)² + 1.",
        },
        quickGo: q("Quel est le discriminant de x² + 2x + 5 = 0 ?", [
          c("−16", true, "a = 1, b = 2 et c = 5, donc Δ = 2² − 4 × 1 × 5 = 4 − 20 = −16."),
          c("16", false, "Cela soustrait dans l'autre sens : 20 − 4 = 16. La formule est b² − 4ac, qui donne −16."),
          c("24", false, "Cela additionne 4 et 20. La formule soustrait 4ac, ce qui donne 4 − 20 = −16."),
          c("−24", false, "Cela calcule −4 − 20. Le premier terme b² vaut +4, donc Δ = 4 − 20 = −16."),
        ], "b² − 4ac = 4 − 20 = −16."),
      },
      {
        heading: "La factorisation fonctionne parce qu'un produit est nul seulement si un facteur est nul",
        paragraphs: [
          "La propriété du produit nul dit que si deux facteurs ont pour produit zéro, au moins un facteur est nul. Ainsi, si (x + 2)(x + 3) = 0, alors x + 2 = 0 ou x + 3 = 0, ce qui donne x = −2 ou x = −3. Résoudre chaque parenthèse donne une équation du premier degré car x y est à la puissance 1. La propriété transforme une équation du second degré en deux équations simples du premier degré.",
          "Factoriser défait le développement d'une paire de parenthèses. Développer (x + 2)(x + 3) donne x² + 2x + 3x + 6 = x² + 5x + 6. La constante 6 est le produit de 2 et 3, et le coefficient central 5 est leur somme. Redévelopper les facteurs est une vérification fiable. La propriété du produit nul ne s'applique que si le produit vaut zéro : ramène d'abord l'équation à zéro.",
        ],
        keyTerms: ["propriété du produit nul", "factoriser", "équation du premier degré", "constante"],
        question: "Résous (x + 2)(x + 3) = 0.",
        choices: [
          c("x = −2 ou x = −3", true, "Pose chaque parenthèse égale à zéro : x + 2 = 0 donne −2, et x + 3 = 0 donne −3."),
          c("x = 2 ou x = 3", false, "Ce sont les nombres des parenthèses avec le mauvais signe. Une racine annule la parenthèse : x = −2 ou −3."),
          c("x = −2 seulement", false, "La propriété du produit nul autorise l'un ou l'autre facteur à être nul : les deux racines sont solutions."),
          c("x = 5 ou x = 6", false, "Cinq et six viennent des coefficients développés. Résous plutôt chaque parenthèse égale à zéro."),
        ],
        why: "Un produit est nul seulement si un facteur est nul : chaque parenthèse est posée égale à zéro.",
        rule: "Si un produit de facteurs est nul, au moins un facteur est nul : pose chaque parenthèse égale à zéro et résous.",
        formula: {
          notation:
            "(x + 2)(x + 3) = 0\nx + 2 = 0 ou x + 3 = 0\nx = −2 ou x = −3\ndéveloppement : (x + 2)(x + 3) = x² + 5x + 6",
          meaning:
            "La constante 6 est 2 × 3 et le coefficient central 5 est 2 + 3. Chaque parenthèse posée à zéro donne une racine.",
          example:
            "Pour x² + 7x + 12 = 0, la paire 3 et 4 a pour produit 12 et pour somme 7, donc (x + 3)(x + 4) = 0 et x = −3 ou −4.",
        },
        quickGo: q("Résous x² − 5x + 6 = 0.", [
          c("x = 2 ou x = 3", true, "Factorise en (x − 2)(x − 3) = 0. Les parenthèses s'annulent pour x = 2 et x = 3."),
          c("x = −2 ou x = −3", false, "Cela inverse les signes des racines. Les facteurs sont (x − 2)(x − 3), donc les racines sont positives."),
          c("x = 1 ou x = 6", false, "Un et six donnent le produit six mais la somme sept, pas cinq. La paire doit aussi avoir pour somme −5."),
          c("x = 5 ou x = 6", false, "Ce sont des coefficients de l'équation, pas des racines. Pose plutôt les parenthèses égales à zéro."),
        ], "(x − 2)(x − 3) = 0 donne x = 2 ou x = 3."),
      },
      {
        heading: "La forme canonique et le discriminant répondent à des questions différentes",
        paragraphs: [
          "Compléter le carré réécrit une expression du second degré sous la forme (x + p)² + q, ce qui montre son extremum. Le sommet est l'extremum de la parabole, et la droite verticale qui le traverse est l'axe de symétrie. Pour y = (x + 3)² − 4, la parenthèse s'annule en x = −3, où y atteint son minimum −4 : le sommet est donc (−3 ; −4).",
          "Le discriminant répond à une autre question : combien de racines réelles existent. Il ne donne pas le sommet. Un discriminant positif signifie deux racines, zéro une racine double et un discriminant négatif aucune racine réelle. Si un carré est soustrait, comme dans 5 − (x − 2)², le sommet est un maximum : la valeur 5 en x = 2. Choisis la forme canonique pour les questions de sommet et le discriminant pour compter les racines.",
        ],
        keyTerms: ["forme canonique", "extremum", "sommet", "axe de symétrie", "discriminant"],
        question: "Quel est le sommet de y = (x + 3)² − 4 ?",
        choices: [
          c("(−3 ; −4)", true, "La parenthèse s'annule en x = −3, et y vaut alors −4. C'est le point le plus bas de la parabole ouverte vers le haut."),
          c("(3 ; −4)", false, "La parenthèse x + 3 s'annule en x = −3, pas en 3. L'abscisse a le signe opposé à celui de la parenthèse."),
          c("(−3 ; 4)", false, "La constante à l'extérieur de la parenthèse est −4 : l'ordonnée vaut −4, pas 4."),
          c("(4 ; −3)", false, "Cela échange les coordonnées et change les signes. Le sommet est (−3 ; −4)."),
        ],
        why: "Le carré est minimal en zéro, ce qui arrive en x = −3, et la valeur minimale est −4.",
        rule: "Une forme canonique (x + p)² + q a son sommet en (−p ; q), tandis que le discriminant compte les racines réelles.",
        formula: {
          notation:
            "x² + 6x + 5 = (x + 3)² − 4\nsommet (−3 ; −4), un minimum\naxe de symétrie : x = −3\nΔ = b² − 4ac\n5 − (x − 2)² a un maximum 5 en x = 2",
          meaning:
            "La parenthèse s'annule en x = −p, et q est la valeur minimale ou maximale selon que le carré est ajouté ou soustrait.",
          example:
            "x² − 6x + 10 = (x − 3)² + 1 a pour sommet (3 ; 1). Son discriminant vaut 36 − 40 = −4 : il n'a aucune racine réelle.",
        },
        quickGo: q("Quel est le sommet de y = (x − 5)² + 3 ?", [
          c("(5 ; 3)", true, "La parenthèse s'annule en x = 5, et la valeur vaut alors 3. Comme le carré est ajouté, c'est un minimum."),
          c("(−5 ; 3)", false, "La parenthèse x − 5 s'annule en x = 5, pas en −5. L'abscisse a le signe opposé à celui de la parenthèse."),
          c("(5 ; −3)", false, "La constante à l'extérieur de la parenthèse est +3 : l'ordonnée vaut 3."),
          c("(−5 ; −3)", false, "Les deux signes sont faux. Le sommet est (5 ; 3)."),
        ], "La parenthèse s'annule en x = 5 et la valeur minimale est 3."),
      },
    ],
    summary: [
      "Peux-tu relier les racines d'une équation du second degré aux intersections de sa parabole avec l'axe des abscisses ?",
      "Peux-tu résoudre une équation du second degré par factorisation et avec la propriété du produit nul ?",
      "Peux-tu utiliser la forme canonique pour trouver le sommet ?",
      "Peux-tu utiliser le discriminant pour dire combien de racines réelles une équation du second degré possède ?",
    ],
  },
};
