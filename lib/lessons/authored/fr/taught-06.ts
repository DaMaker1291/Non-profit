import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const FRENCH_TAUGHT_06: Record<string, TaughtLesson> = {
  "algebra-expressions": {
    hook:
      "Une école range ses feutres de tableau blanc dans des boîtes identiques. Chaque boîte contient le même nombre inconnu de feutres. Une étagère avec trois boîtes et quatre feutres isolés contient 3x + 4 feutres. L'expression décrit une quantité en peu de mots ; ce n'est pas un code à apprendre.",
    why:
      "L'algèbre commence quand un nombre n'est pas encore connu mais qu'il faut quand même le compter et le combiner. Une lettre nomme ce nombre, et un coefficient compte combien de copies tu en as. De cette idée découlent la réduction des termes semblables, le développement des parenthèses et la substitution, qui permet de vérifier qu'une expression garde le même sens.",
    sections: [
      {
        heading: "Une lettre est un nombre qui porte un nom",
        paragraphs: [
          "Dans 5x, le 5 est le coefficient et x l'inconnue. L'expression signifie cinq copies de x additionnées. Si x vaut 4, la valeur est 5 × 4 = 20. Cela ne signifie pas cinq suivi de quatre, ni cinq plus quatre. Le coefficient indique combien de copies de la lettre il y a.",
          "Une lettre peut être une variable, c'est-à-dire un nombre qui change d'un cas à l'autre. Elle peut aussi être une inconnue, une valeur qui attend d'être trouvée. Si un cahier coûte 3 £, le prix de n cahiers est 3n, où n est une variable. Avec trois boîtes, quatre feutres isolés et 22 feutres en tout, x est une inconnue. Remplace la lettre par une valeur et l'expression devient un nombre.",
        ],
        keyTerms: ["coefficient", "variable", "inconnue", "expression"],
        question: "Si x = 4, quelle est la valeur de 5x ?",
        choices: [
          c("20", true, "5x signifie 5 × x ; en remplaçant x par 4, on obtient 5 × 4 = 20."),
          c("9", false, "Neuf vient de 5 + 4. Le coefficient 5 signifie cinq copies multipliées, pas additionnées."),
          c("54", false, "Cela colle le chiffre 5 devant le 4. Dans 5x, le 5 multiplie x."),
          c("1", false, "Cela soustrait 4 de 5. La multiplication donne 20."),
        ],
        why: "Le coefficient 5 compte cinq copies de x, donc 5x vaut 5 × 4 quand x = 4.",
        rule: "Un coefficient compte les copies d'une inconnue : 5x signifie 5 multiplié par x.",
        formula: {
          notation:
            "5x signifie 5 × x\nx = 4 → 5 × 4 = 20\n3x + 4 : trois boîtes et quatre feutres isolés\nn cahiers à 3 £ chacun : 3n",
          meaning:
            "Le coefficient indique combien de copies de la lettre il y a. Un terme constant compte une quantité séparée, sans lettre.",
          example:
            "Si un cahier coûte 3 £ et que tu en achètes n, le prix est 3n. Pour n = 5, le prix est 3 × 5 = 15 £.",
        },
        quickGo: q(
          "Si y = 6, combien vaut 3y + 5 ?",
          [
            c("23", true, "3y signifie 3 × 6 = 18, puis on ajoute 5 pour obtenir 23."),
            c("18", false, "Cela calcule 3y mais oublie d'ajouter le 5."),
            c("14", false, "Cela additionne 3 + 6 + 5. Le 3 multiplie y au lieu d'être ajouté."),
            c("9", false, "Cela additionne 3 + 6 et oublie à la fois la multiplication et le 5."),
          ],
          "Le coefficient 3 multiplie y, puis on ajoute 5.",
        ),
      },
      {
        heading: "Seuls les termes semblables peuvent être comptés ensemble",
        paragraphs: [
          "Les termes sont les parties d'une expression séparées par l'addition et la soustraction. Dans 7x + 4 − 3x + 9, il y a quatre termes : deux termes en x et deux constantes. Les termes semblables ont exactement la même partie littérale : 7x et −3x sont semblables, et 4 et 9 aussi. Réunis-les : 7x − 3x = 4x et 4 + 9 = 13, ce qui donne 4x + 13.",
          "Des termes qui ont des lettres différentes ne peuvent pas être fusionnés. L'expression 3x + 2y compte trois d'une chose et deux d'une autre ; elle reste donc 3x + 2y, et écrire 5xy inventerait un produit absent. De même, 3x et 2x² restent séparés parce que x et x² sont des quantités différentes. Remplacer la lettre par des nombres dans l'expression de départ et dans la simplification proposée révèle immédiatement une erreur.",
        ],
        keyTerms: ["terme", "termes semblables", "simplification", "constante"],
        question: "Réduis 7x + 4 − 3x + 9.",
        choices: [
          c("4x + 13", true, "On regroupe les termes en x : 7x − 3x = 4x. On regroupe les constantes : 4 + 9 = 13."),
          c("4x + 9", false, "Cela soustrait les termes en x mais oublie la constante 4."),
          c("10x + 13", false, "Cela additionne 7x + 3x au lieu de soustraire 3x. Le signe appartient au terme : 7x − 3x = 4x."),
          c("13x", false, "Cela mélange les constantes avec les termes en x. Les constantes restent séparées des copies de x."),
        ],
        why: "Les termes en x donnent 4x et les constantes donnent 13 ; les deux familles restent séparées.",
        rule: "Seuls les termes qui ont la même partie littérale peuvent être regroupés ; les constantes forment leur propre famille.",
        formula: {
          notation:
            "7x + 4 − 3x + 9\n= (7x − 3x) + (4 + 9)\n= 4x + 13\n5x + 8 − 2x + 3 = 3x + 11",
          meaning:
            "Regroupe les termes qui ont la même partie littérale et regroupe les constantes. Additionne ou soustrais leurs coefficients en gardant la partie littérale inchangée.",
          example:
            "Pour 5x + 8 − 2x + 3, les termes en x donnent 5x − 2x = 3x et les constantes donnent 8 + 3 = 11 ; le résultat est 3x + 11.",
        },
        quickGo: q(
          "Réduis 9a + 5 − 4a + 2.",
          [
            c("5a + 7", true, "9a − 4a = 5a, et 5 + 2 = 7 ; l'expression réduite est 5a + 7."),
            c("5a + 5", false, "Cela regroupe les termes en a mais oublie d'ajouter la constante 2."),
            c("13a + 7", false, "Cela additionne 9a + 4a au lieu de soustraire 4a."),
            c("9a + 7", false, "Cela combine les constantes mais laisse les termes en a non regroupés."),
          ],
          "Regroupe séparément les termes en a et les constantes.",
        ),
      },
      {
        heading: "Développer multiplie toute la parenthèse",
        paragraphs: [
          "Une parenthèse regroupe des termes en une seule quantité. Dans 3(x + 4), toute la quantité x + 4 est multipliée par 3 : les deux termes intérieurs sont donc multipliés par 3. Pour développer, on écrit 3 × x + 3 × 4 = 3x + 12. Le modèle d'aire représente un rectangle de hauteur 3 et de largeur x + 4, formé d'une cellule d'aire 3x et d'une cellule d'aire 12.",
          "La même règle vaut pour une soustraction et pour un facteur négatif : 4(2x − 3) = 8x − 12, et −2(x + 5) = −2x − 10 parce que le facteur −2 multiplie les deux termes. Vérifie en remplaçant x par une valeur dans la parenthèse et dans le développement. Pour 4(2x − 3) avec x = 1, la parenthèse donne 4 × (−1) = −4 et 8x − 12 donne −4 : les deux formes concordent.",
        ],
        keyTerms: ["développer", "parenthèse", "facteur"],
        question: "Développe 3(x + 4).",
        choices: [
          c("3x + 12", true, "On multiplie les deux termes de la parenthèse par 3 : 3 × x = 3x et 3 × 4 = 12."),
          c("3x + 4", false, "Cela ne multiplie que le x. Le facteur 3 doit aussi multiplier le 4."),
          c("x + 12", false, "Cela multiplie 4 par 3 mais oublie le facteur devant x."),
          c("3x + 7", false, "Cela additionne 3 + 4 au lieu de multiplier. Le facteur 3 multiplie toute la parenthèse."),
        ],
        why: "Le facteur 3 multiplie séparément x et 4, ce qui donne 3x + 12.",
        rule: "Développer une parenthèse multiplie chaque terme intérieur par le facteur extérieur.",
        formula: {
          notation:
            "3(x + 4) = 3 × x + 3 × 4 = 3x + 12\n4(2x − 3) = 8x − 12\n−2(x + 5) = −2x − 10\n2(3x + 4) = 6x + 8",
          meaning:
            "Chaque terme de la parenthèse est multiplié par le facteur extérieur. Un facteur négatif change le signe de chaque terme intérieur.",
          example:
            "Pour 2(3x + 4), double les deux termes pour obtenir 6x + 8. Pour x = 1, la parenthèse donne 2 × 7 = 14 et 6 + 8 = 14.",
        },
        quickGo: q(
          "Développe 5(2x − 3).",
          [
            c("10x − 15", true, "On multiplie 2x par 5 pour obtenir 10x et −3 par 5 pour obtenir −15."),
            c("10x − 3", false, "Cela multiplie seulement 2x et laisse −3 à sa taille d'origine."),
            c("2x − 15", false, "Cela multiplie −3 par 5 mais oublie de multiplier 2x par 5."),
            c("10x + 15", false, "Le signe de −3 reste négatif quand on le multiplie par 5 positif : la constante est −15."),
          ],
          "Le facteur 5 multiplie les deux termes, signe compris.",
        ),
      },
      {
        heading: "La substitution montre que l'expression garde le même sens",
        paragraphs: [
          "Substituer signifie remplacer chaque copie de la lettre par un nombre, puis calculer la valeur du résultat. L'expression de départ et sa forme réduite doivent donner la même valeur pour tout nombre autorisé. Pour 7x + 4 − 3x + 9 avec x = 2, l'expression de départ donne 14 + 4 − 6 + 9 = 21 et la simplification 4x + 13 donne 8 + 13 = 21.",
          "La substitution transforme aussi une expression en outil pour décrire une quantité. Un rectangle de largeur x centimètres et de longueur 2x + 5 a pour périmètre 2x + 2(2x + 5) = 2x + 4x + 10 = 6x + 10. Pour x = 8, le périmètre vaut 6 × 8 + 10 = 58 cm. Si les deux valeurs ne concordent pas, la simplification a perdu un terme ou un signe.",
        ],
        keyTerms: ["substituer", "calculer", "périmètre"],
        question: "Vérifie 7x + 4 − 3x + 9 = 4x + 13 pour x = 2. Quelle valeur donnent les deux membres ?",
        choices: [
          c("21 dans les deux cas", true, "L'expression de départ vaut 14 + 4 − 6 + 9 = 21, et 4x + 13 vaut 8 + 13 = 21."),
          c("17 dans les deux cas", false, "Dix-sept est la valeur de 4x + 9 pour x = 2, ce qui oublie la constante 4."),
          c("21 et 17", false, "Une simplification correcte donne la même valeur avec les deux formes. Dix-sept vient d'une simplification fausse."),
          c("8 et 21", false, "Huit n'est que 4x, pas 4x + 13. L'expression simplifiée donne 21."),
        ],
        why: "En remplaçant x par 2 dans chaque forme, on obtient la même valeur, 21.",
        rule: "La substitution remplace la lettre par un nombre et vérifie que l'expression de départ et l'expression simplifiée donnent la même valeur.",
        formula: {
          notation:
            "7x + 4 − 3x + 9 pour x = 2\n= 14 + 4 − 6 + 9 = 21\n4x + 13 = 4(2) + 13 = 21\n3(2x − 5) + 4x = 10x − 15 ; pour x = 2, les deux valent 5",
          meaning:
            "Chaque copie de x est remplacée par le même nombre. Des valeurs égales confirment que les deux expressions sont équivalentes.",
          example:
            "Pour 3(2x − 5) + 4x, la simplification est 10x − 15. Pour x = 2, l'expression de départ donne 3(−1) + 8 = 5 et la réponse donne 20 − 15 = 5.",
        },
        quickGo: q(
          "Calcule 4x − 3 pour x = −2.",
          [
            c("−11", true, "4 × (−2) − 3 = −8 − 3 = −11."),
            c("−5", false, "Cela additionne −2 et −3 sans multiplier par 4. Le premier terme est 4 × (−2) = −8."),
            c("5", false, "Cela utilise x = 2 au lieu de x = −2 : 4 × 2 − 3 = 5."),
            c("11", false, "Vérifie le signe : 4 × (−2) vaut −8, et soustraire 3 donne −11, pas un nombre positif."),
          ],
          "Remplace x par −2 avec ses parenthèses, puis calcule.",
        ),
      },
    ],
    summary: [
      "Peux-tu expliquer ce que signifient un coefficient et une variable ?",
      "Peux-tu réduire des termes semblables et dire quels termes ne peuvent pas être fusionnés ?",
      "Peux-tu développer une parenthèse avec un facteur positif ou négatif ?",
      "Peux-tu substituer une valeur pour vérifier une expression ?",
    ],
  },

  "algebra-expand": {
    hook:
      "Un jardin mesure x + 3 mètres de long et x + 2 mètres de large. Des marques le partagent en quatre rectangles. Quelles quatre aires forment l'aire totale ?",
    why:
      "Développer des parenthèses découle du modèle d'aire : chaque partie d'une parenthèse multiplie chaque partie de l'autre. Factoriser fait le chemin inverse et revient à chercher deux nombres dont le produit et la somme sont fixés.",
    sections: [
      {
        heading: "Une parenthèse est une seule quantité. Chaque partie est multipliée.",
        paragraphs: [
          "Une expression comme 4(2x − 5) signifie quatre copies de la parenthèse entière. La parenthèse contient deux termes : pour la développer, on multiplie chaque terme par 4. Ainsi 4 × 2x = 8x et 4 × (−5) = −20, ce qui donne 8x − 20. Écrire 8x − 5 laisse le 4 n'atteindre que le premier terme et change la valeur.",
          "La distributivité est le nom formel de cette règle, et le modèle d'aire en montre la raison. Le signe moins appartient à son terme : −5 est multiplié avec son signe. Une substitution vérifie le développement : pour x = 3, 4(2x − 5) = 4 × 1 = 4, et 8x − 20 = 24 − 20 = 4, tandis que 8x − 5 donne 19.",
        ],
        keyTerms: ["distributivité", "développer", "terme"],
        question: "Développe 4(2x − 5).",
        choices: [
          c("8x − 20", true, "On multiplie les deux termes par 4 : 4 × 2x = 8x et 4 × (−5) = −20."),
          c("8x − 5", false, "Le 4 n'a multiplié que 2x. Il doit aussi multiplier −5, ce qui donne −20 et le développement 8x − 20."),
          c("8x + 20", false, "Le signe de −5 reste négatif quand on le multiplie par 4. La constante est −20."),
          c("2x − 20", false, "Le 4 doit multiplier 2x aussi bien que −5. Quatre copies de 2x donnent 8x."),
        ],
        why: "On multiplie chaque terme intérieur par 4 : 4 × 2x = 8x et 4 × (−5) = −20.",
        rule: "Un facteur placé devant une parenthèse multiplie chaque terme qu'elle contient.",
        formula: {
          notation:
            "4(2x − 5) = 4(2x) + 4(−5) = 8x − 20\nvérification x = 3 : 4(2×3 − 5) = 4 × 1 = 4\n8×3 − 20 = 4",
          meaning:
            "Le facteur extérieur atteint chaque terme intérieur, signe compris. Une substitution doit donner la même valeur pour la forme de départ et pour la forme développée.",
          example:
            "Pour x = 3, la parenthèse vaut 4(6 − 5) = 4 et le développement vaut 24 − 20 = 4. Le faux développement 8x − 5 donne 19 : la substitution révèle l'erreur.",
        },
        quickGo: q(
          "Développe 3(2x + 7).",
          [
            c("6x + 21", true, "On multiplie les deux termes par 3 : 3 × 2x = 6x et 3 × 7 = 21."),
            c("6x + 7", false, "Le 3 n'a multiplié que 2x. Il doit aussi multiplier 7, ce qui donne 21 et le développement 6x + 21."),
            c("6x + 10", false, "3 × 7 = 21, pas 10. Le développement est 6x + 21."),
            c("2x + 21", false, "Le 3 doit multiplier 2x aussi bien que 7. Trois copies de 2x donnent 6x."),
          ],
          "Le facteur 3 multiplie les deux termes de la parenthèse.",
        ),
      },
      {
        heading: "Deux parenthèses font quatre produits. Deux sont des morceaux croisés.",
        paragraphs: [
          "(x + 3)(x + 2) est l'aire d'un rectangle dont chaque côté est partagé en deux parties. Les quatre petits rectangles ont pour aires x², 2x, 3x et 6 : la première vient de x × x, les deux suivantes sont les produits croisés, et la dernière vient de 3 × 2. En regroupant les termes semblables, 2x + 3x = 5x, donc le développement est x² + 5x + 6. Le coefficient du milieu, 5, est la somme de 3 et 2, tandis que la constante 6 est leur produit.",
          "Un signe appartient au terme qui le suit. Pour (x − 3)(x + 2), les quatre produits sont x², +2x, −3x et −6. Les produits croisés donnent −x, donc x² − x − 6 ; le moins devant 3 ne disparaît pas quand le terme rencontre x.",
        ],
        keyTerms: ["produits croisés", "coefficient", "termes semblables"],
        question: "Développe (x + 3)(x + 2).",
        choices: [
          c("x² + 5x + 6", true, "Les quatre produits sont x², 2x, 3x et 6. En regroupant les termes semblables, on obtient x² + 5x + 6."),
          c("x² + 6", false, "Cela garde seulement x² et 3 × 2 et oublie les produits croisés 2x et 3x. Il manque 5x."),
          c("x² + 6x + 6", false, "Les produits croisés sont 2x et 3x, qui donnent 5x, pas 6x."),
          c("x² + 5x + 5", false, "La constante est le produit 3 × 2 = 6, pas 5. Le coefficient du milieu est la somme, 5."),
        ],
        why: "On écrit les quatre produits x², 2x, 3x et 6, puis on regroupe 2x + 3x pour obtenir x² + 5x + 6.",
        rule: "Développer deux parenthèses donne quatre produits : le coefficient du milieu est la somme des deux termes constants, et le terme constant est leur produit.",
        formula: {
          notation:
            "(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6\n(x − 3)(x + 2) = x² + 2x − 3x − 6 = x² − x − 6\nvérification x = 10 : (13)(12) = 156 = 100 + 50 + 6",
          meaning:
            "Chaque terme de la première parenthèse multiplie chaque terme de la seconde, ce qui donne quatre produits. On regroupe ensuite les termes semblables.",
          example:
            "Pour x = 10, les parenthèses donnent 13 × 12 = 156, et x² + 5x + 6 donne 100 + 50 + 6 = 156. Les deux produits croisés fournissent les 50 manquants.",
        },
        quickGo: q(
          "Développe (x + 6)(x − 2).",
          [
            c("x² + 4x − 12", true, "Les quatre produits sont x², −2x, 6x et −12. Les produits croisés donnent 4x, donc x² + 4x − 12."),
            c("x² + 8x − 12", false, "Les produits croisés sont −2x et +6x, qui donnent +4x, pas +8x."),
            c("x² + 4x + 12", false, "La constante est +6 × (−2) = −12, pas +12."),
            c("x² − 4x − 12", false, "−2x + 6x = +4x, pas −4x. Le terme du milieu est positif."),
          ],
          "Écris les quatre produits avec leurs signes avant de réduire.",
        ),
      },
      {
        heading: "Factoriser, c'est lire le même rectangle à partir de son aire",
        paragraphs: [
          "Pour factoriser x² + 5x + 6, demande-toi quels deux nombres ont produit la constante et le coefficient du milieu. La constante 6 est leur produit et le coefficient du milieu 5 est leur somme. Le couple 2 et 3 vérifie les deux conditions, donc x² + 5x + 6 = (x + 2)(x + 3). L'ordre des parenthèses n'importe pas, mais les deux conditions doivent être remplies.",
          "Un couple qui n'en remplit qu'une ne donne pas une factorisation : 1 et 6 ont pour produit 6 mais pour somme 7, donc (x + 1)(x + 6) se développe en x² + 7x + 6. Les signes réduisent la recherche. Une constante positive signifie que les deux nombres ont le même signe ; une constante négative signifie des signes opposés, et le coefficient du milieu indique lequel est le plus grand en valeur absolue. Pour x² − x − 6, le nombre négatif est plus grand en valeur absolue : le couple est −3 et +2, d'où (x − 3)(x + 2).",
        ],
        keyTerms: ["factoriser", "produit", "somme"],
        question: "Factorise x² + 9x + 20.",
        choices: [
          c("(x + 4)(x + 5)", true, "4 × 5 = 20 et 4 + 5 = 9, donc les facteurs sont (x + 4)(x + 5)."),
          c("(x + 2)(x + 10)", false, "2 × 10 = 20, mais 2 + 10 = 12, pas 9. Le coefficient du milieu est faux."),
          c("(x + 1)(x + 20)", false, "1 × 20 = 20, mais 1 + 20 = 21, pas 9. Ce produit donne x² + 21x + 20."),
          c("(x + 4)(x − 5)", false, "Le produit de 4 et −5 vaut −20, pas +20. Les deux signes doivent être positifs."),
        ],
        why: "Cherche deux nombres de produit 20 et de somme 9 : 4 et 5. Les facteurs sont donc (x + 4)(x + 5).",
        rule: "Pour factoriser x² + bx + c, trouve deux nombres dont le produit vaut c et la somme vaut b.",
        formula: {
          notation:
            "x² + 9x + 20\nessaie 4 et 5 : 4 × 5 = 20, 4 + 5 = 9\n= (x + 4)(x + 5)\nvérification : x² + 5x + 4x + 20 = x² + 9x + 20\nx² − x − 6 : −3 × 2 = −6, −3 + 2 = −1 → (x − 3)(x + 2)",
          meaning:
            "La constante donne le produit et le coefficient du milieu donne la somme des deux nombres des parenthèses. Développer le candidat vérifie les deux conditions à la fois.",
          example:
            "Pour x² + 7x + 12, le couple 3 et 4 donne 12 et 7, d'où (x + 3)(x + 4). Le couple 2 et 6 échoue à la somme car 2 + 6 = 8.",
        },
        quickGo: q(
          "Factorise x² − 2x − 15.",
          [
            c("(x − 5)(x + 3)", true, "−5 × 3 = −15 et −5 + 3 = −2 : le produit et la somme correspondent."),
            c("(x + 5)(x − 3)", false, "5 × (−3) = −15, mais 5 + (−3) = +2, pas −2. Il faut inverser les signes."),
            c("(x − 3)(x − 5)", false, "(−3) × (−5) = +15, pas −15. La constante demande des signes opposés."),
            c("(x − 15)(x + 1)", false, "−15 × 1 = −15, mais −15 + 1 = −14, pas −2. Les nombres doivent être 5 et 3."),
          ],
          "Cherche un couple de produit −15 et de somme −2.",
        ),
      },
      {
        heading: "Quand les morceaux croisés s'annulent, le terme du milieu disparaît",
        paragraphs: [
          "Pour factoriser une différence de deux carrés comme (x + 5)(x − 5), remarque que les produits croisés +5x et −5x s'annulent, ce qui laisse x² − 25. Un carré est retranché à un autre carré. Ce n'est pas une exception au développement : c'est ce qui se passe chaque fois que les deux parenthèses ne diffèrent que par un signe.",
          "Le schéma fonctionne encore quand les termes au carré portent des coefficients : 9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4). La racine carrée du premier terme donne la partie en x de chaque parenthèse et la racine carrée du second donne le nombre. Écrire (3x + 4)(3x + 4) élève la parenthèse au carré et laisse un terme du milieu ; développer à nouveau sert donc de vérification.",
        ],
        keyTerms: ["différence de deux carrés", "produits croisés", "factoriser"],
        question: "Factorise x² − 25.",
        choices: [
          c("(x + 5)(x − 5)", true, "Les produits croisés +5x et −5x s'annulent, ce qui laisse x² − 25."),
          c("(x − 5)(x − 5)", false, "Ce produit donne x² − 10x + 25, avec un terme du milieu et une constante positive."),
          c("(x + 5)(x + 5)", false, "Ce produit donne x² + 10x + 25, pas x² − 25."),
          c("(x − 25)(x + 1)", false, "Ce produit donne x² − 24x − 25. Les racines carrées de x² et de 25 sont x et 5."),
        ],
        why: "Les facteurs doivent avoir des signes opposés pour que les produits croisés s'annulent : (x + 5)(x − 5) = x² − 25.",
        rule: "Une différence de deux carrés a² − b² se factorise en (a + b)(a − b) parce que les produits croisés s'annulent.",
        formula: {
          notation:
            "(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25\n9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4)\nvérification : (3x + 4)(3x − 4) = 9x² − 12x + 12x − 16",
          meaning:
            "Les deux parenthèses sont identiques sauf pour un signe : les produits croisés sont égaux et opposés, donc ils s'annulent. Il ne reste que la différence des carrés.",
          example:
            "Pour factoriser 16x² − 25, prends les racines carrées 4x et 5 et utilise des signes opposés : (4x + 5)(4x − 5). Le développement confirme que les termes du milieu s'annulent.",
        },
        quickGo: q(
          "Factorise 16x² − 25.",
          [
            c("(4x + 5)(4x − 5)", true, "16x² = (4x)² et 25 = 5², donc la différence de deux carrés est (4x + 5)(4x − 5)."),
            c("(4x − 5)(4x − 5)", false, "Ce produit donne 16x² − 40x + 25, avec un terme du milieu. Les signes doivent être opposés."),
            c("(4x + 5)(4x + 5)", false, "Ce produit donne 16x² + 40x + 25, pas 16x² − 25."),
            c("(16x + 5)(x − 5)", false, "Ce produit donne 16x² − 75x − 25. La racine carrée de 16x² est 4x, pas 16x."),
          ],
          "Une différence de deux carrés se factorise avec des signes opposés.",
        ),
      },
    ],
    summary: [
      "Peux-tu développer une parenthèse en multipliant chaque terme ?",
      "Peux-tu développer deux parenthèses et regrouper les produits croisés ?",
      "Peux-tu factoriser x² + bx + c en vérifiant le produit et la somme ?",
      "Peux-tu gérer correctement les signes en développant et en factorisant ?",
      "Peux-tu reconnaître et factoriser une différence de deux carrés, puis vérifier en développant ?",
    ],
  },
};
