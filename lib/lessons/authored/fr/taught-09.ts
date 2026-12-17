import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const FRENCH_TAUGHT_09: Record<string, TaughtLesson> = {
  surds: {
    hook:
      "Un carré a une aire de 2 mètres carrés. Son côté mesure √2 mètre. Pourquoi vaut-il mieux garder √2 que 1,414 au milieu d'un calcul ?",
    why:
      "Les radicaux conservent des valeurs exactes lorsqu'un calcul défait un carré. On peut les simplifier, les additionner, les multiplier et rendre leur dénominateur rationnel grâce à la règle du produit et à la différence de deux carrés, puis arrondir une seule fois à la fin.",
    sections: [
      {
        heading: "Une racine exacte est un nombre, pas un décimal",
        paragraphs: [
          "La racine carrée d'un nombre est la valeur qui redonne ce nombre lorsqu'on l'élève au carré : √9 = 3, car 3² = 9. La racine carrée de 2 est le nombre positif dont le carré vaut 2. Aucune fraction n'a pour carré exactement 2 : √2 est donc irrationnel et son écriture décimale ne s'arrête ni ne se répète jamais. Une racine laissée sous le signe racine s'appelle un radical ; elle garde la valeur exacte, tandis que 1,414 n'est qu'une approximation à quatre décimales.",
          "Un côté de √2 mètre donne une aire d'exactement 2 mètres carrés. En arrondissant le côté à 1,414, l'aire devient 1,999396 et l'erreur grandit quand on multiplie des longueurs. On peut simplifier un radical sans l'approximer : 72 = 36 × 2 et √36 = 6, donc √72 = 6√2. La valeur n'a pas changé ; seule son écriture a changé.",
        ],
        keyTerms: ["radical", "irrationnel", "racine carrée"],
        question: "Quelle affirmation sur √2 est vraie ?",
        choices: [
          c("C'est un irrationnel : aucune fraction ne vaut exactement √2.", true, "Aucune fraction n'a pour carré 2. √2 est donc irrationnel et son écriture décimale ne s'arrête ni ne se répète jamais."),
          c("C'est exactement 1,414.", false, "1,414 est une approximation arrondie. Le carré de 1,414 vaut 1,999396, pas exactement 2."),
          c("C'est un rationnel, car son écriture décimale se répète.", false, "L'écriture décimale de √2 ne se répète jamais et ne s'arrête jamais : √2 est irrationnel."),
          c("Ce n'est pas un nombre.", false, "√2 est le nombre positif dont le carré vaut 2, soit environ 1,414. C'est un nombre réel, mais ce n'est pas une fraction."),
        ],
        why: "Aucune fraction n'a pour carré exactement 2 : √2 est irrationnel et son écriture décimale ne s'arrête ni ne se répète jamais ; 1,414 n'est qu'une approximation.",
        rule: "Un radical est une racine exacte laissée sous le signe racine, comme √2 ; son écriture décimale n'est qu'une approximation, car elle ne s'arrête ni ne se répète.",
        formula: {
          notation:
            "côté √2 m : aire = (√2)² = 2 m²\ncôté 1,414 m : aire = 1,414² = 1,999396 m²\n√72 = √(36 × 2) = 6√2",
          meaning:
            "Un radical nomme le nombre exact, tandis qu'un décimal l'arrondit. Simplifier une racine change la forme, pas la valeur.",
          example:
            "Arrondir √2 à 1,414 rend l'aire du carré légèrement trop petite. Garder 6√2 au lieu de √72 conserve la valeur exacte avec une racine plus petite.",
        },
        quickGo: q("Lequel de ces nombres est un radical ?", [
          c("√7", true, "7 n'a pas de facteur carré et aucune fraction n'a pour carré 7 : √7 est irrationnel et reste sous la forme d'un radical."),
          c("√9", false, "√9 = 3 exactement : c'est un entier, pas un radical."),
          c("√16", false, "√16 = 4 exactement : c'est un entier, pas un radical."),
          c("√25", false, "√25 = 5 exactement : c'est un entier, pas un radical."),
        ]),
      },
      {
        heading: "La règle du produit sort un facteur carré",
        paragraphs: [
          "La règle du produit dit que √(a × b) = √a × √b pour a et b positifs ou nuls. Elle est vraie parce que le carré du membre de droite vaut √a × √b × √a × √b = a × b, et que les deux membres sont positifs ou nuls. Un carré parfait est un entier multiplié par lui-même. Le plus grand facteur carré donne la forme la plus simple : √72 = √36 × √2 = 6√2. Choisir 9 × 8 donne 3√8, ce qui est juste mais inachevé, car 8 contient encore le carré 4.",
          "La règle marche aussi dans l'autre sens pour multiplier : √3 × √12 = √36 = 6, et √5 × √5 = 5. Un nombre placé devant s'appelle le coefficient et se multiplie à part : 2√3 × 4√5 = 8√15, en multipliant les coefficients entre eux et les nombres sous les racines entre eux.",
        ],
        keyTerms: ["règle du produit", "carré parfait", "facteur"],
        question: "Simplifie √72.",
        choices: [
          c("6√2", true, "Le plus grand facteur carré de 72 est 36 : √72 = √36 × √2 = 6√2."),
          c("3√8", false, "C'est juste, mais pas entièrement simplifié : 8 contient encore le carré 4. On obtient 6√2."),
          c("36√2", false, "√36 vaut 6, pas 36. La simplification correcte est 6√2."),
          c("8√3", false, "72 n'est pas 64 × 3 : 8√3 n'est donc pas équivalent. Utilise 36 × 2 pour obtenir 6√2."),
        ],
        why: "Écris 72 sous la forme 36 × 2, prends la racine de chaque facteur et obtiens 6√2.",
        rule: "√(a × b) = √a × √b pour a et b positifs ou nuls ; on simplifie donc une racine en sortant le plus grand facteur carré.",
        formula: {
          notation:
            "√(a × b) = √a × √b   (a, b ≥ 0)\n√72 = √36 × √2 = 6√2\n√3 × √12 = √36 = 6\n2√3 × 4√5 = 8√15",
          meaning:
            "Un facteur carré peut sortir de la racine sous la forme de sa racine entière. Les coefficients se multiplient séparément des nombres placés sous les racines.",
          example:
            "Le facteur 36 est un carré parfait de racine 6, ce qui laisse 2 sous la racine. La vérification consiste à voir que 2 n'a aucun facteur carré supérieur à 1.",
        },
        quickGo: q("Simplifie √50.", [
          c("5√2", true, "Le plus grand facteur carré de 50 est 25 : √50 = √25 × √2 = 5√2."),
          c("2√5", false, "Cela échange la racine et le coefficient. √50 = √25 × √2 = 5√2, et 2√5 vaut seulement environ 4,47."),
          c("25√2", false, "√25 vaut 5, pas 25. La simplification correcte est 5√2."),
          c("10√2", false, "Le carré de 10√2 vaut 200, pas 50. Utilise √25 × √2 = 5√2."),
        ]),
      },
      {
        heading: "On ne peut additionner que des radicaux semblables",
        paragraphs: [
          "L'addition fonctionne comme le regroupement de termes semblables : 3√2 + 4√2 = 7√2, car il y a sept copies de √2. En revanche, √2 + √3 n'est pas √5 : en décimal, √2 + √3 ≈ 3,146, alors que √5 ≈ 2,236. Des radicaux qui ont le même nombre sous la racine après simplification sont appelés radicaux semblables.",
          "Il faut simplifier chaque racine d'abord, car des radicaux communs peuvent être cachés : √18 = 3√2 et √8 = 2√2, donc √18 + √8 = 5√2. Si les nombres sous les racines sont identiques, additionne les coefficients ; s'ils diffèrent, laisse la somme exacte telle quelle.",
        ],
        keyTerms: ["radicaux semblables", "coefficient", "simplifier"],
        question: "Simplifie √18 + √8.",
        choices: [
          c("5√2", true, "√18 = 3√2 et √8 = 2√2, donc la somme vaut 5√2."),
          c("√26", false, "On n'additionne pas les nombres placés sous les racines. Simplifie d'abord : 3√2 + 2√2 = 5√2."),
          c("5√10", false, "Cela multiplie les nombres sous les racines au lieu de garder √2. La somme vaut 5√2."),
          c("6√2", false, "Simplifie chaque racine d'abord : √18 = 3√2 et √8 = 2√2. Ensuite 3 + 2 = 5, ce qui donne 5√2."),
        ],
        why: "Simplifie en 3√2 + 2√2, puis additionne les coefficients pour obtenir 5√2.",
        rule: "On additionne ou soustrait des radicaux seulement s'ils sont semblables : simplifie chaque racine d'abord, puis additionne les coefficients des racines identiques.",
        formula: {
          notation:
            "3√2 + 4√2 = 7√2\n√2 + √3 reste √2 + √3\n√18 + √8 = √(9 × 2) + √(4 × 2) = 3√2 + 2√2 = 5√2\nvérification : √18 ≈ 4,243, √8 ≈ 2,828, somme ≈ 7,071 = 5√2",
          meaning:
            "Les radicaux se comportent comme des termes algébriques : les racines identiques sont des termes semblables dont on additionne les coefficients. Des racines différentes ne se réunissent pas en une seule racine.",
          example:
            "Comme √18 ≈ 4,243 et √8 ≈ 2,828, la somme vaut environ 7,071, ce qui correspond à 5√2. La vérification décimale confirme la forme simplifiée.",
        },
        quickGo: q("Simplifie √75 + √12.", [
          c("7√3", true, "√75 = 5√3 et √12 = 2√3, donc la somme vaut 7√3."),
          c("√87", false, "On n'additionne pas les nombres placés sous les racines. Simplifie en 5√3 + 2√3 = 7√3."),
          c("7√15", false, "Cela combine mal les nombres sous les racines. Les deux se simplifient en multiples de √3, ce qui donne 7√3."),
          c("5√3", false, "Cela ne garde que √75. √12 se simplifie en 2√3, donc 5√3 + 2√3 = 7√3."),
        ]),
      },
      {
        heading: "Rendre rationnel ne change pas la valeur",
        paragraphs: [
          "Une racine au dénominateur d'une fraction est permise, mais ces fractions sont peu commodes à comparer ou à additionner. Rendre rationnel un dénominateur, c'est le réécrire avec un nombre entier en bas en multipliant le haut et le bas par la même quantité, ce qui revient à multiplier par 1. Pour 6/√3, multiplie le haut et le bas par √3 : on obtient 6√3/3 = 2√3.",
          "Un dénominateur à deux termes comme 3 + √2 demande son expression conjuguée, les deux mêmes termes avec le signe du milieu changé : 3 − √2. Leur produit vaut 9 − 2 = 7, car les termes croisés s'annulent dans la différence de deux carrés (a + b)(a − b) = a² − b². En multipliant le haut et le bas, 1/(3 + √2) = (3 − √2)/7 ; vérifie que la valeur décimale ne change pas.",
        ],
        keyTerms: ["rendre rationnel", "dénominateur", "conjugué"],
        question: "Rends rationnel le dénominateur de 1/(3 + √2).",
        choices: [
          c("(3 − √2)/7", true, "Multiplie le haut et le bas par 3 − √2. Le bas devient 9 − 2 = 7, ce qui laisse (3 − √2)/7."),
          c("(3 + √2)/7", false, "Le numérateur doit utiliser le conjugué 3 − √2, pas 3 + √2. La réponse est (3 − √2)/7."),
          c("(3 − √2)/9", false, "Le bas vaut (3 + √2)(3 − √2) = 9 − 2 = 7, pas 9. La réponse est (3 − √2)/7."),
          c("1/(3 − √2)", false, "Cela change la valeur sans multiplier le haut et le bas par le même conjugué. La forme rationnelle est (3 − √2)/7."),
        ],
        why: "Multiplie le haut et le bas par 3 − √2 pour que le bas devienne 9 − 2 = 7.",
        rule: "Pour rendre rationnel un dénominateur à deux termes, multiplie le numérateur et le dénominateur par l'expression conjuguée, qui change le signe entre les termes.",
        formula: {
          notation:
            "6/√3 × √3/√3 = 6√3/3 = 2√3\n1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7\n(5 − √3)(5 + √3) = 25 − 3 = 22",
          meaning:
            "Multiplier par une fraction égale à 1 change la forme sans changer la valeur. L'expression conjuguée fait disparaître la racine d'un dénominateur à deux termes.",
          example:
            "Le dénominateur (3 + √2)(3 − √2) est une différence de deux carrés : les termes avec radical s'annulent et il reste 9 − 2 = 7. La valeur décimale avant et après vaut environ 0,2265.",
        },
        quickGo: q("Rends rationnel 8/√2.", [
          c("4√2", true, "Multiplie le haut et le bas par √2 : 8√2/2 = 4√2."),
          c("8√2", false, "Le dénominateur devient 2 : 8√2 doit donc être divisé par 2 pour donner 4√2."),
          c("4", false, "Le numérateur contient encore √2. La bonne réponse est 4√2, pas 4."),
          c("2√2", false, "8 ÷ 2 = 4, donc la réponse est 4√2, pas 2√2."),
        ]),
      },
    ],
    summary: [
      "Sais-tu expliquer ce qu'est un radical et pourquoi une racine exacte peut être préférable à une approximation décimale ?",
      "Sais-tu simplifier une racine carrée en sortant le plus grand facteur carré ?",
      "Sais-tu additionner ou multiplier des radicaux correctement et réunir les radicaux semblables ?",
      "Sais-tu rendre rationnel un dénominateur à un terme en multipliant par le radical ?",
      "Sais-tu rendre rationnel un dénominateur à deux termes avec son expression conjuguée et vérifier la valeur ?",
    ],
  },

  "completing-square": {
    hook:
      "Une cour carrée mesure x mètres sur x mètres. Deux bandes de 3 mètres de large longent deux côtés. La nouvelle forme est presque un carré, mais il manque un coin carré. L'aire obtenue jusqu'ici vaut x² + 6x. Quel coin carré compléterait la forme en un carré entier ?",
    why:
      "La complétion du carré est souvent donnée comme une liste d'étapes sans explication. L'image de la cour montre pourquoi : la moitié du coefficient de x donne la largeur de chaque bande, et son carré est le coin manquant. Ajouter puis retrancher ce coin conserve la valeur. Une fois le carré complété compris, le sommet et les solutions viennent directement.",
    sections: [
      {
        heading: "Un carré et deux bandes égales laissent un coin manquant",
        paragraphs: [
          "x² + 6x n'est pas un carré parfait, car ce n'est pas une expression multipliée par elle-même. Le x² est un carré de côté x. Le 6x représente deux bandes égales, chacune de 3x, le long de deux côtés. Diviser 6 en 3 + 3 donne la largeur d'une bande : c'est la moitié du coefficient de x. La forme est donc un carré plus deux bandes, avec un coin carré manquant.",
          "Le coin manquant mesure 3 mètres sur 3 mètres, soit une aire de 9. L'ajouter donne x² + 6x + 9, qui est (x + 3)². En développant, on retrouve x² + 3x + 3x + 9 : les mêmes quatre morceaux. Trouver ce coin manquant est précisément ce que signifie compléter le carré. On divise 6 par deux parce que deux bandes égales le forment, puis on élève 3 au carré pour obtenir le coin manquant.",
        ],
        keyTerms: ["carré parfait", "compléter le carré", "coefficient"],
        question: "Quel nombre complète le carré pour x² + 6x ?",
        choices: [
          c("9", true, "La moitié de 6 vaut 3, et 3² = 9. Ajouter 9 donne (x + 3)²."),
          c("6", false, "Six est le coefficient de x. Le coin manquant est le carré de la moitié de ce coefficient : 3² = 9."),
          c("3", false, "Trois est la largeur de la bande, la moitié de 6. Le coin manquant a une aire de 3 × 3 = 9."),
          c("36", false, "Cela élève tout le coefficient 6 au carré. Divise d'abord par deux, puis élève au carré : 3² = 9."),
        ],
        why: "Le coin manquant a pour côté la moitié du coefficient de x, donc son aire vaut 3² = 9.",
        rule: "Pour compléter le carré de x² + bx, ajoute le carré de la moitié de b.",
        formula: {
          notation:
            "x² + 6x\nmoitié de 6 = 3\n(x + 3)² = x² + 6x + 9\ncoin manquant = 3² = 9\nx² + 10x + 25 = (x + 5)²",
          meaning:
            "Les deux bandes égales ont chacune une largeur égale à la moitié du coefficient de x. Le coin est un carré de cette largeur.",
          example:
            "x² + 10x demande la moitié de 10, soit 5, puis 5² = 25, ce qui donne (x + 5)². x² − 8x demande (−4)² = 16, ce qui donne (x − 4)².",
        },
        quickGo: q("Quel nombre complète le carré pour x² + 14x ?", [
          c("49", true, "La moitié de 14 vaut 7, et 7² = 49, ce qui donne (x + 7)²."),
          c("14", false, "Quatorze est le coefficient de x. Il faut le carré de sa moitié."),
          c("7", false, "Sept est la largeur de la bande. Le coin manquant a une aire de 7² = 49."),
          c("196", false, "Cela élève tout le coefficient 14 au carré. Divise d'abord par deux, puis élève au carré : 7² = 49."),
        ]),
      },
      {
        heading: "Ajouter le coin, puis le retirer",
        paragraphs: [
          "Quand une constante est déjà présente, ajoute le carré qui complète et retranche-le dans la même expression pour que la valeur ne change pas. Pour x² + 6x + 5, écris (x² + 6x + 9) − 9 + 5. La constante est le nombre sans x, ici 5. Le 9 ajouté et le 9 retranché s'annulent : la valeur reste la même pour tout x.",
          "La forme canonique est (x + 3)² − 4, car −9 + 5 = −4. Le signe de la moitié suit le signe du terme en x : x² − 6x utilise (x − 3)² et retranche 9. Tu peux développer pour vérifier : (x + 3)² − 4 = x² + 6x + 9 − 4 = x² + 6x + 5. Développe toujours pour contrôler les signes.",
        ],
        keyTerms: ["forme canonique", "constante", "développer"],
        question: "Écris x² + 6x + 5 sous la forme canonique.",
        choices: [
          c("(x + 3)² − 4", true, "Ajoute et retranche 9 : (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4."),
          c("(x + 3)² − 9", false, "Cela retranche 9 mais laisse de côté le +5 initial. Il faut aussi regrouper −9 + 5 = −4."),
          c("(x + 3)² + 5", false, "Cela garde le +5 sans retrancher le 9 ajouté. La valeur serait trop grande."),
          c("(x + 6)² − 31", false, "La parenthèse utilise tout le coefficient 6 au lieu de sa moitié. La moitié de 6 vaut 3."),
        ],
        why: "Ajoute 9 dans le carré et retranche 9 à l'extérieur, puis regroupe −9 + 5 = −4.",
        rule: "On complète le carré en ajoutant puis en retranchant le coin, puis en regroupant les constantes restantes.",
        formula: {
          notation:
            "x² + 6x + 5\n= (x² + 6x + 9) − 9 + 5\n= (x + 3)² − 4\nx² − 8x + 11 = (x − 4)² − 16 + 11 = (x − 4)² − 5",
          meaning:
            "Ajouter et retrancher le même carré conserve la valeur de l'expression. Le signe à l'intérieur de la parenthèse est celui du terme en x.",
          example:
            "Pour x² − 8x + 11, la moitié de −8 vaut −4, dont le carré vaut 16. La forme est (x − 4)² − 16 + 11 = (x − 4)² − 5.",
        },
        quickGo: q("Écris x² + 10x + 7 sous la forme canonique.", [
          c("(x + 5)² − 18", true, "La moitié de 10 vaut 5 et 5² = 25. Ensuite 7 − 25 = −18, ce qui donne (x + 5)² − 18."),
          c("(x + 5)² − 25", false, "Cela retranche 25 mais oublie le +7 initial. Regroupe 7 − 25 = −18."),
          c("(x + 5)² + 7", false, "Cela garde +7 et oublie de retrancher le 25 qui a complété le carré."),
          c("(x + 5)² − 7", false, "La constante extérieure vaut 7 − 25 = −18, pas −7."),
        ]),
      },
      {
        heading: "La forme canonique montre le sommet",
        paragraphs: [
          "Un carré n'est jamais négatif. Pour y = (x + 3)² − 4, la plus petite valeur de (x + 3)² est zéro, atteinte pour x = −3. L'expression entière a donc un minimum de −4 pour cette valeur de x, ce qui donne le sommet (−3, −4). La droite verticale qui passe par le sommet est l'axe de symétrie, ici x = −3, et la courbe se reflète de chaque côté.",
          "Si le carré est retranché, le sommet devient un maximum. Pour y = 5 − (x − 2)², le carré est au moins nul et on le retire : la plus grande valeur vaut 5 lorsque x = 2. Le signe devant la parenthèse décide du minimum ou du maximum, et le signe à l'intérieur de la parenthèse donne l'abscisse du sommet avec son signe opposé.",
        ],
        keyTerms: ["sommet", "minimum", "maximum", "axe de symétrie"],
        question: "Quelle est la valeur minimale de y = (x + 3)² − 4 ?",
        choices: [
          c("−4", true, "Le carré est minimal pour x = −3, où il vaut zéro ; y atteint donc son minimum −4."),
          c("3", false, "Trois est lié à l'abscisse, pas à la valeur minimale. L'abscisse vaut −3 et y vaut −4."),
          c("−3", false, "−3 est l'abscisse où le minimum est atteint, pas la valeur minimale elle-même."),
          c("4", false, "La constante vaut −4 : le minimum est donc −4, pas 4."),
        ],
        why: "La parenthèse vaut zéro pour x = −3 ; la plus petite valeur de y est donc −4.",
        rule: "Une forme canonique (x + p)² + q a pour sommet (−p, q), qui est un minimum quand le carré est ajouté et un maximum quand il est retranché.",
        formula: {
          notation:
            "y = (x + 3)² − 4\n(x + 3)² ≥ 0\nminimum −4 pour x = −3 → sommet (−3, −4)\naxe de symétrie : x = −3\ny = 5 − (x − 2)² a un maximum de 5 pour x = 2",
          meaning:
            "La parenthèse peut être nulle mais jamais négative. La constante après la parenthèse fixe la valeur minimale ou maximale.",
          example:
            "Pour y = (x − 4)² − 5, la parenthèse s'annule pour x = 4 : le minimum vaut −5 au sommet (4, −5).",
        },
        quickGo: q("Quelle est la valeur maximale de y = 7 − (x − 1)² ?", [
          c("7", true, "Le carré vaut zéro pour x = 1 ; retrancher zéro laisse la plus grande valeur possible, 7."),
          c("1", false, "Un est l'abscisse où le maximum est atteint, pas la valeur maximale."),
          c("−1", false, "Retrancher un carré ne peut pas faire dépasser 7 à y. Le maximum vaut 7."),
          c("6", false, "Six est la valeur pour x = 0, pas le maximum. Le carré s'annule pour x = 1, ce qui donne 7."),
        ]),
      },
      {
        heading: "Le même mouvement résout des équations",
        paragraphs: [
          "Compléter le carré permet aussi de résoudre des équations qui ne se factorisent pas. Pour x² + 4x + 1 = 0, écris le membre de gauche sous la forme (x + 2)² − 3 = 0, donc (x + 2)² = 3. Tout nombre positif a deux racines carrées, une positive et une négative : x + 2 = √3 ou x + 2 = −√3. On obtient x = −2 + √3 ou x = −2 − √3. Ne prendre que la racine positive fait perdre une solution.",
          "La formule générale est ce même procédé fait une fois avec les lettres a, b et c. Elle contient ± car une équation avec un carré a deux racines. La partie sous la racine carrée est le discriminant : son signe indique s'il y a deux racines réelles, une racine double ou aucune racine réelle. Une racine écrite avec un radical est une réponse exacte et peut rester sous cette forme.",
        ],
        keyTerms: ["racine carrée", "formule générale", "discriminant"],
        question: "Résous x² + 4x + 1 = 0 en complétant le carré.",
        choices: [
          c("x = −2 ± √3", true, "Compléter le carré donne (x + 2)² = 3, donc x + 2 = ±√3 et x = −2 ± √3."),
          c("x = −2 ± 3", false, "Le carré vaut 3 : il faut prendre la racine carrée de 3, pas 3."),
          c("x = 2 ± √3", false, "L'abscisse a le signe opposé à celui de la parenthèse : x + 2 = ±√3 donne x = −2 ± √3."),
          c("x = −4 ± √3", false, "La moitié de 4 vaut 2 : la parenthèse est (x + 2)², pas (x + 4)²."),
        ],
        why: "Complète le carré, isole le carré, puis prends les racines carrées positive et négative.",
        rule: "Pour résoudre en complétant le carré, isole un carré, prends les deux racines carrées, puis simplifie chaque racine.",
        formula: {
          notation:
            "x² + 4x + 1 = 0\n(x + 2)² − 3 = 0\n(x + 2)² = 3\nx + 2 = ±√3\nx = −2 ± √3",
          meaning:
            "Déplacer la constante isole le carré parfait. Prendre les deux racines carrées donne deux solutions, ce que note le signe ±.",
          example:
            "Pour x² + 6x + 2 = 0, compléter le carré donne (x + 3)² = 7, donc x = −3 + √7 ou x = −3 − √7.",
        },
        quickGo: q("Résous x² + 2x − 4 = 0 en complétant le carré.", [
          c("x = −1 ± √5", true, "La moitié de 2 vaut 1, donc (x + 1)² − 1 − 4 = 0 donne (x + 1)² = 5 et x = −1 ± √5."),
          c("x = 1 ± √5", false, "La parenthèse x + 1 = 0 donne x = −1 : le signe devant 1 est donc négatif."),
          c("x = −1 ± 5", false, "Le carré vaut 5 : il faut prendre la racine carrée de 5, pas 5."),
          c("x = −2 ± √5", false, "La moitié de 2 vaut 1 : la parenthèse est (x + 1)², pas (x + 2)²."),
        ]),
      },
    ],
    summary: [
      "Sais-tu expliquer pourquoi compléter le carré utilise la moitié du coefficient de x ?",
      "Sais-tu écrire une expression du second degré sous forme canonique en ajoutant puis en retranchant le coin ?",
      "Sais-tu lire le sommet et l'axe de symétrie à partir de la forme canonique ?",
      "Sais-tu résoudre une équation en complétant le carré et en prenant les deux racines ?",
    ],
  },
};
