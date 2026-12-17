import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const FRENCH_TAUGHT_03: Record<string, TaughtLesson> = {
  "fraction-ops": {
    hook:
      "Une recette demande deux tiers de tasse. Le verre doseur est gradué en douzièmes. Ce n'est pas un problème : deux tiers ne deviennent pas une autre quantité quand on les compte en douzièmes. C'est la même quantité, avec des parts plus petites. La plupart des erreurs sur les fractions portent sur la taille des parts, pas sur l'arithmétique.",
    why:
      "Le dénominateur indique la taille d'une part et le numérateur compte les parts. On peut additionner des nombres de parts seulement quand les tailles sont identiques. Multiplier cherche une partie d'une partie, diviser compte combien de parts tiennent dans le tout, et il faut transformer les nombres fractionnaires en fractions impropres avant de calculer.",
    sections: [
      {
        heading: "Un dénominateur est une taille",
        paragraphs: [
          "Une fraction porte deux informations. Le nombre du bas, le dénominateur, indique la taille d'une part. Les quarts sont plus grands que les sixièmes, parce que la même unité est coupée en moins de parts. Le nombre du haut, le numérateur, compte combien de parts tu as. Trois quarts plus un quart se calcule directement : les deux nombres comptent des quarts, et quatre quarts font une unité.",
          "Un tiers plus un quart ne s'additionne pas en ajoutant les nombres du haut et du bas. Les parts comptées n'ont pas la même taille : ce sont des tiers et des quarts. C'est comme ajouter trois mètres et quatre centimètres : il faut d'abord convertir dans une même unité. Un dénominateur commun est la taille partagée qui rend les comptes comparables.",
        ],
        keyTerms: ["dénominateur", "numérateur", "dénominateur commun"],
        question: "Pourquoi ne peut-on pas calculer 1/3 + 1/4 en additionnant les numérateurs et les dénominateurs ?",
        choices: [
          c("Les tiers et les quarts n'ont pas la même taille", true, "Les nombres comptés désignent des parts de tailles différentes. Il faut d'abord les réécrire avec un dénominateur commun."),
          c("Parce que les deux dénominateurs sont impairs", false, "Que les dénominateurs soient pairs ou impairs ne décide pas de la méthode. Le problème vient de la taille différente des parts."),
          c("Parce que le résultat doit être plus grand que 1", false, "1/3 + 1/4 est inférieur à 1. Le problème vient de la taille des parts, pas de la taille du résultat."),
          c("On peut additionner les numérateurs et les dénominateurs", false, "Additionner en haut et en bas donne 2/7, qui est plus petit que 1/3. La somme de deux fractions positives doit être plus grande que chacune d'elles."),
        ],
        why: "On ne peut additionner que des parts de même taille. Il faut donc d'abord donner aux fractions un dénominateur commun.",
        rule: "Un dénominateur indique la taille d'une part : on additionne ou on soustrait des fractions seulement quand leurs dénominateurs sont égaux.",
        formula: {
          notation: "1/3 + 1/4 ≠ 2/7\n3/4 + 1/4 = 4/4 = 1\n2/5 + 1/5 = 3/5",
          meaning: "Quand les dénominateurs sont égaux, on additionne les numérateurs et on garde le dénominateur. Quand ils diffèrent, on réécrit d'abord les fractions.",
          example: "Trois quarts et un quart font quatre quarts, soit une unité. Deux cinquièmes et un cinquième font trois cinquièmes.",
        },
        quickGo: q("Quelle somme peut-on calculer directement, sans convertir les fractions ?", [
          c("2/7 + 3/7", true, "Les deux fractions comptent des septièmes : on additionne directement les numérateurs, 2/7 + 3/7 = 5/7."),
          c("1/2 + 1/3", false, "Les demis et les tiers n'ont pas la même taille. Il faut les écrire en sixièmes avant d'additionner."),
          c("3/4 + 2/5", false, "Les quarts et les cinquièmes n'ont pas la même taille. Il faut un dénominateur commun de 20."),
          c("1/6 + 1/8", false, "Les sixièmes et les huitièmes n'ont pas la même taille. Il faut d'abord un dénominateur commun."),
        ]),
      },
      {
        heading: "Un dénominateur commun change les noms, pas les quantités",
        paragraphs: [
          "Multiplier le numérateur et le dénominateur d'une fraction par le même nombre donne une fraction égale. Un tiers devient 4/12 quand on multiplie les deux nombres par 4. Un quart devient 3/12 quand on multiplie les deux nombres par 3. Les parts sont plus petites et il y en a plus, donc chaque fraction garde sa valeur.",
          "Un dénominateur partagé s'appelle un dénominateur commun. Le plus petit commun multiple des dénominateurs garde des nombres petits, mais n'importe quel multiple commun convient et peut demander une simplification à la fin. Les soustractions demandent la même réécriture. N'additionne jamais les dénominateurs : deux tailles ajoutées décrivent une nouvelle taille de part qui n'appartient à aucune des deux fractions.",
        ],
        keyTerms: ["fraction égale", "plus petit commun multiple", "dénominateur commun"],
        question: "Que vaut 1/3 écrit en douzièmes ?",
        choices: [
          c("4/12", true, "Multiplie le numérateur et le dénominateur de 1/3 par 4 pour obtenir 4/12 : la même valeur, avec des parts plus petites."),
          c("3/12", false, "Ici, seul le dénominateur est multiplié par 4. Il faut multiplier aussi le numérateur par le même nombre."),
          c("1/12", false, "Le dénominateur change sans que le numérateur soit multiplié : la fraction devient beaucoup plus petite."),
          c("4/9", false, "Ici, on ajoute 3 aux deux nombres au lieu de les multiplier par le même facteur."),
        ],
        why: "Un tiers devient quatre douzièmes quand on multiplie le haut et le bas par 4, ce qui donne 4/12.",
        rule: "Multiplier le numérateur et le dénominateur par le même nombre donne une fraction égale, avec des parts de même taille.",
        formula: {
          notation: "1/3 + 1/4\n= (1 × 4)/(3 × 4) + (1 × 3)/(4 × 3)\n= 4/12 + 3/12\n= 7/12\n5/6 − 1/4 = 10/12 − 3/12 = 7/12",
          meaning: "Chaque fraction est renommée avec le dénominateur commun 12. Ensuite, on additionne ou on soustrait seulement les numérateurs.",
          example: "Pour 1/3 + 1/4, le plus petit commun multiple de 3 et 4 est 12. Quatre douzièmes plus trois douzièmes font sept douzièmes.",
        },
        quickGo: q("Calcule 1/2 + 1/5.", [
          c("7/10", true, "Écris 1/2 sous la forme 5/10 et 1/5 sous la forme 2/10. Alors 5/10 + 2/10 = 7/10."),
          c("2/7", false, "Ici, on additionne les numérateurs et les dénominateurs. Il faut d'abord rendre les dénominateurs égaux."),
          c("3/10", false, "Ici, 1/5 est bien converti en 2/10, mais 1/2 reste compté comme un dixième. Un demi vaut cinq dixièmes."),
          c("1/7", false, "Ce n'est pas la somme des deux fractions. Passe par les dixièmes : 5/10 + 2/10 = 7/10."),
        ]),
      },
      {
        heading: "Multiplier signifie « de ». Diviser signifie « combien de fois cela tient ».",
        paragraphs: [
          "Multiplier deux fractions cherche une partie d'une partie. Deux tiers de trois cinquièmes se trouvent en multipliant les numérateurs et les dénominateurs : (2 × 3)/(3 × 5) = 6/15 = 2/5. Quand les deux fractions sont des fractions propres inférieures à 1, le produit est plus petit que chacune d'elles. Un facteur supérieur à 1 peut agrandir le produit, comme 3/2 × 8/3 = 4.",
          "La division pose une autre question : combien de fois le diviseur tient dans le dividende ? Deux tiers divisés par un sixième demandent combien de sixièmes tiennent dans deux tiers. Comme deux tiers valent quatre sixièmes, la réponse est 4. Diviser par une fraction revient à multiplier par son inverse : on retourne la deuxième fraction et on multiplie. Le diviseur est inférieur à 1, donc le quotient est plus grand que le dividende, comme le prévoit la lecture en parts.",
        ],
        keyTerms: ["inverse", "fractions propres", "dividende"],
        question: "Que vaut 2/3 × 3/5 sous forme irréductible ?",
        choices: [
          c("2/5", true, "Multiplie les numérateurs et les dénominateurs : (2 × 3)/(3 × 5) = 6/15, puis simplifie par 3 pour obtenir 2/5."),
          c("5/8", false, "Ici, on additionne les numérateurs et les dénominateurs au lieu de les multiplier."),
          c("6/8", false, "Le numérateur 6 est juste, mais le dénominateur doit être 3 × 5 = 15, pas 3 + 5 = 8."),
          c("2/15", false, "Le numérateur est faux : deux fois trois donnent six, donc le produit est 6/15 = 2/5."),
        ],
        why: "On multiplie droit au but pour obtenir 6/15, puis on divise le haut et le bas par 3 pour obtenir 2/5.",
        rule: "Pour multiplier des fractions, on multiplie les numérateurs et les dénominateurs ; pour diviser par une fraction, on multiplie par son inverse.",
        formula: {
          notation: "2/3 × 3/5 = (2 × 3)/(3 × 5) = 6/15 = 2/5\n2/3 ÷ 1/6 = 2/3 × 6/1 = 12/3 = 4\n3/2 × 8/3 = 24/6 = 4",
          meaning: "La multiplication multiplie les comptes et les tailles. La division multiplie par l'inverse du diviseur, car elle compte combien de diviseurs tiennent dans le dividende.",
          example: "Trois demis fois huit tiers font quatre, ce qui est plus grand que huit tiers. Un facteur supérieur à 1 prend plus d'une copie.",
        },
        quickGo: q("Calcule 3/4 ÷ 1/8.", [
          c("6", true, "Trois quarts valent six huitièmes, donc six huitièmes tiennent dans trois quarts. On obtient aussi 3/4 × 8/1 = 24/4 = 6."),
          c("3/32", false, "Ici, on multiplie 3/4 par 1/8 au lieu de diviser. Diviser par 1/8 revient à multiplier par l'inverse 8/1."),
          c("1/6", false, "On a retourné le dividende au lieu du diviseur. Garde 3/4 et multiplie par 8/1."),
          c("2", false, "Vérifie le comptage : trois quarts valent six huitièmes, pas deux."),
        ]),
      },
      {
        heading: "Un nombre fractionnaire et une fraction impropre nomment la même quantité",
        paragraphs: [
          "Un nombre fractionnaire comme 2 3/4 vaut deux unités et trois quarts. Chaque unité vaut 4/4, donc deux unités valent 8/4. En ajoutant 3/4, on obtient la fraction impropre 11/4. Pour transformer un nombre fractionnaire, multiplie l'entier par le dénominateur et ajoute le numérateur, en gardant le même dénominateur.",
          "Additionne, soustrais, multiplie ou divise seulement après avoir transformé les nombres fractionnaires en fractions impropres. On ne doit pas multiplier les parties entières et les parties fractionnaires séparément : 1 1/2 × 2 2/3 vaut 3/2 × 8/3 = 24/6 = 4, et non 2 1/3. Après le calcul, reviens au nombre fractionnaire seulement si la question le demande.",
        ],
        keyTerms: ["nombre fractionnaire", "fraction impropre"],
        question: "Que vaut 2 3/4 en fraction impropre ?",
        choices: [
          c("11/4", true, "Deux unités valent 8/4, et 8/4 + 3/4 = 11/4."),
          c("23/4", false, "Ici, on colle les chiffres 2 et 3 côte à côte. Il faut d'abord multiplier l'entier 2 par 4."),
          c("5/4", false, "Ici, on ajoute 2 + 3 au numérateur en gardant 4 au dénominateur. Chaque unité vaut 4/4, donc deux unités apportent 8/4."),
          c("9/4", false, "Cela vaut 2 1/4. Deux unités apportent 8/4, plus trois quarts donnent 11/4."),
        ],
        why: "Deux unités font huit quarts, et trois quarts de plus font onze quarts.",
        rule: "Un nombre fractionnaire est une unité plus une fraction : transforme-le en fraction impropre avant de calculer.",
        formula: {
          notation: "2 3/4 = (2 × 4 + 3)/4 = 11/4\n3 1/3 + 2 1/2 = 10/3 + 5/2 = 20/6 + 15/6 = 35/6 = 5 5/6\n1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4",
          meaning: "Multiplie l'entier par le dénominateur et ajoute le numérateur. Utilise ensuite les fractions impropres pour le calcul.",
          example: "Pour 3 1/3 + 2 1/2, transforme en 10/3 et 5/2, puis en 20/6 et 15/6. La somme est 35/6, soit 5 5/6.",
        },
        quickGo: q("Calcule 2 1/4 × 1 1/3.", [
          c("3", true, "Transforme en fractions impropres : 9/4 × 4/3 = 36/12 = 3."),
          c("2 1/12", false, "Ici, on multiplie les entiers et les fractions séparément. Un nombre fractionnaire est un seul nombre : il faut le transformer d'abord."),
          c("9/4", false, "Ce n'est que la première fraction impropre. Il faut multiplier les deux facteurs."),
          c("4", false, "Vérifie le calcul : 9/4 × 4/3 = 36/12 = 3, pas 4."),
        ]),
      },
    ],
    summary: [
      "Peux-tu expliquer pourquoi les fractions doivent avoir des parts de même taille avant de les additionner ou de les soustraire ?",
      "Peux-tu réécrire des fractions avec un dénominateur commun ?",
      "Peux-tu multiplier des fractions et expliquer pourquoi la réponse est plus petite que chaque facteur ?",
      "Peux-tu diviser des fractions en multipliant par l'inverse ?",
      "Peux-tu transformer un nombre fractionnaire en fraction impropre avant de calculer ?",
    ],
  },

  "factors-primes": {
    hook:
      "Une carreleuse dispose de 36 dalles carrées et veut former un rectangle sans espace vide. Elle peut faire 1 rangée de 36, 2 rangées de 18, 3 rangées de 12, 4 rangées de 9 ou 6 rangées de 6. Les mêmes 36 dalles donnent des rectangles différents, et chacun est un couple de diviseurs.",
    why:
      "Les diviseurs et les multiples sont les deux sens d'une multiplication : 6 × 6 = 36 fait de 6 un diviseur de 36 et de 36 un multiple de 6. La décomposition en facteurs premiers casse un nombre en ses briques de base. Le plus grand commun diviseur et le plus petit commun multiple viennent ensuite des nombres premiers communs et des plus grandes puissances, et l'énoncé du problème dit lequel des deux est demandé.",
    sections: [
      {
        heading: "Un diviseur divise, un multiple s'obtient par multiplication",
        paragraphs: [
          "Un diviseur d'un nombre entier le divise exactement, sans reste. Les diviseurs de 36 sont 1, 2, 3, 4, 6, 9, 12, 18 et 36. Ils forment des couples comme 4 × 9 = 36. Un multiple de 6 est 6 fois un nombre entier : 6, 12, 18, 24, 30, et ainsi de suite. Ainsi, 9 est un diviseur de 36, et 36 est un multiple de 9.",
          "Un nombre premier a exactement deux diviseurs différents : 1 et lui-même. Les nombres premiers commencent par 2, 3, 5, 7, 11 et 13. Le nombre 1 n'a qu'un seul diviseur, donc il n'est pas premier. Un nombre composé a plus de deux diviseurs, comme 4 = 2 × 2 ou 9 = 3 × 3. Le nombre 2 est le seul nombre premier pair, parce que tous les autres nombres pairs sont divisibles par 2.",
        ],
        keyTerms: ["diviseur", "multiple", "nombre premier", "nombre composé"],
        question: "Quelle affirmation est vraie ?",
        choices: [
          c("9 est un diviseur de 36 et 36 est un multiple de 9", true, "9 × 4 = 36, donc 9 divise 36 exactement et 36 est 9 fois un nombre entier."),
          c("9 est un multiple de 36", false, "Un multiple de 36 est au moins égal à 36. Neuf est plus petit, il ne peut donc pas être un multiple positif de 36."),
          c("36 est un diviseur de 9", false, "36 est plus grand que 9 et ne le divise pas exactement. Le lien va dans l'autre sens."),
          c("9 est à la fois un diviseur et un multiple de 36", false, "9 est un diviseur de 36, mais pas un multiple. Un nombre n'est un multiple de 36 que s'il vaut 36 fois un nombre entier."),
        ],
        why: "9 divise 36 exactement : 9 est donc un diviseur de 36 et 36 est un multiple de 9.",
        rule: "Un diviseur divise un nombre exactement, un multiple est ce nombre multiplié par un entier, et un nombre premier a exactement deux diviseurs différents.",
        formula: {
          notation: "9 × 4 = 36\n9 est un diviseur de 36\n36 est un multiple de 9\n36 : 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6\npremiers : 2, 3, 5, 7, 11, 13, ...",
          meaning: "Chaque multiplication relie un couple de diviseurs à un multiple. Un nombre premier n'a pas d'autre couple de diviseurs que 1 et lui-même.",
          example: "Les couples de diviseurs de 36 s'arrêtent à 6 × 6, car le diviseur suivant répéterait un couple déjà vu. Le nombre 1 n'est pas premier, tandis que 2 est le seul nombre premier pair.",
        },
        quickGo: q("Quel nombre est premier ?", [
          c("7", true, "Les seuls diviseurs positifs de 7 sont 1 et 7 : il a exactement deux diviseurs et il est premier."),
          c("9", false, "9 = 3 × 3 a un troisième diviseur, 3 : il est composé."),
          c("1", false, "1 n'a qu'un seul diviseur, lui-même. Un nombre premier a besoin d'exactement deux diviseurs différents."),
          c("15", false, "15 = 3 × 5 a les diviseurs 3 et 5 en plus de 1 et 15 : il est composé."),
        ]),
      },
      {
        heading: "La décomposition en facteurs premiers casse un nombre en nombres premiers",
        paragraphs: [
          "Un arbre de facteurs coupe un nombre en couples de facteurs jusqu'à ce que chaque branche se termine par un nombre premier. Pour 36, coupe en 4 × 9, puis 4 en 2 × 2 et 9 en 3 × 3. Les feuilles premières sont 2, 2, 3 et 3, donc la décomposition en facteurs premiers est 2 × 2 × 3 × 3. Un autre premier découpage donne les mêmes nombres premiers dans un autre ordre.",
          "La notation exponentielle compte les facteurs répétés. Ainsi, 2 × 2 × 3 × 3 = 2² × 3². Une décomposition est terminée seulement quand chaque facteur est premier ; 2 × 2 × 9 n'est pas terminée, car 9 est composé. L'unicité de la décomposition en facteurs premiers signifie que tout nombre entier supérieur à 1 a exactement un produit de nombres premiers, à l'ordre près. C'est ce qui fait de l'arbre de facteurs un outil fiable.",
        ],
        keyTerms: ["décomposition en facteurs premiers", "arbre de facteurs", "notation exponentielle"],
        question: "Quelle est la décomposition de 36 en produit de facteurs premiers ?",
        choices: [
          c("2² × 3²", true, "Les feuilles premières sont 2, 2, 3 et 3, donc 36 = 2 × 2 × 3 × 3 = 2² × 3²."),
          c("4 × 9", false, "C'est un couple de diviseurs de 36, mais 4 et 9 sont composés. Continue à décomposer jusqu'à ce que chaque facteur soit premier."),
          c("2 × 18", false, "Le facteur 18 est composé. Décompose-le encore en 2 × 3 × 3."),
          c("2 × 3 × 6", false, "Il reste 6 = 2 × 3, qui est composé. Le produit terminé contient quatre facteurs premiers."),
        ],
        why: "En décomposant 36 complètement, on obtient deux 2 et deux 3, soit 2² × 3² en notation exponentielle.",
        rule: "La décomposition en facteurs premiers casse un nombre en nombres premiers, et la notation exponentielle note les facteurs premiers répétés.",
        formula: {
          notation: "36 = 4 × 9\n4 = 2 × 2, 9 = 3 × 3\n36 = 2 × 2 × 3 × 3 = 2² × 3²\n60 = 6 × 10 = 2 × 3 × 2 × 5 = 2² × 3 × 5",
          meaning: "Continue à décomposer les branches composées jusqu'à ce que chaque feuille soit première. Les nombres premiers identiques répétés sont regroupés avec un exposant.",
          example: "Pour 60, coupe en 6 × 10, puis 6 = 2 × 3 et 10 = 2 × 5. Les nombres premiers sont 2, 2, 3 et 5, ce qui donne 2² × 3 × 5.",
        },
        quickGo: q("Écris 72 sous forme de produit de facteurs premiers avec des exposants.", [
          c("2³ × 3²", true, "72 = 8 × 9 = (2 × 2 × 2) × (3 × 3) = 2³ × 3²."),
          c("8 × 9", false, "8 et 9 sont tous les deux composés. Une décomposition en facteurs premiers ne peut contenir que des nombres premiers."),
          c("2² × 3³", false, "Cela vaut 4 × 27 = 108. Les puissances doivent être 2³ et 3² pour donner 72."),
          c("2 × 36", false, "Le nombre 36 est composé et doit être décomposé en 2 × 2 × 3 × 3."),
        ]),
      },
      {
        heading: "Le PGCD prend les facteurs premiers communs, le PPCM prend les puissances les plus élevées",
        paragraphs: [
          "Écris les deux nombres sous forme de produits de facteurs premiers. Pour 24 = 2³ × 3 et 36 = 2² × 3², le plus grand commun diviseur (PGCD) est le plus grand nombre qui divise les deux. Un diviseur commun ne peut utiliser que des nombres premiers présents dans les deux listes et pas plus de copies que la plus petite puissance, donc PGCD = 2² × 3 = 12.",
          "Le plus petit commun multiple (PPCM) est le plus petit nombre dans lequel 24 et 36 se divisent tous les deux. Il faut assez de nombres premiers pour construire chaque nombre : on prend donc chaque nombre premier à sa plus grande puissance, PPCM = 2³ × 3² = 72. Pour deux nombres, PGCD × PPCM est égal au produit des nombres, ce qui donne une vérification utile : 12 × 72 = 864 = 24 × 36.",
        ],
        keyTerms: ["plus grand commun diviseur", "plus petit commun multiple", "facteurs premiers"],
        question: "Quel est le plus grand commun diviseur de 24 et 36 ?",
        choices: [
          c("12", true, "24 = 2³ × 3 et 36 = 2² × 3². Les facteurs premiers communs aux plus petites puissances donnent 2² × 3 = 12."),
          c("6", false, "Six est un diviseur commun, mais ce n'est pas le plus grand : douze divise aussi les deux nombres."),
          c("72", false, "72 est le plus petit commun multiple, pas un diviseur commun. Il est plus grand que les deux nombres."),
          c("864", false, "C'est le produit 24 × 36. Un diviseur commun doit diviser exactement les deux nombres et ne pas dépasser le plus petit des deux."),
        ],
        why: "Les facteurs premiers communs sont 2² et 3, et leur produit vaut 12.",
        rule: "Le plus grand commun diviseur utilise les facteurs premiers communs aux plus petites puissances, et le plus petit commun multiple utilise chaque nombre premier à sa plus grande puissance.",
        formula: {
          notation: "24 = 2³ × 3\n36 = 2² × 3²\nPGCD = 2² × 3 = 12\nPPCM = 2³ × 3² = 72\nvérification : 12 × 72 = 864 = 24 × 36",
          meaning: "Pour un diviseur commun, on prend la plus petite puissance de chaque facteur premier commun. Pour un multiple commun, on prend la plus grande puissance de chaque facteur premier présent.",
          example: "Pour 18 = 2 × 3² et 30 = 2 × 3 × 5, le PGCD vaut 2 × 3 = 6 et le PPCM vaut 2 × 3² × 5 = 90.",
        },
        quickGo: q("Trouve le plus petit commun multiple de 12 et 18.", [
          c("36", true, "12 = 2² × 3 et 18 = 2 × 3². En prenant les plus grandes puissances, on obtient 2² × 3² = 36."),
          c("6", false, "Six est le plus grand commun diviseur, pas le plus petit commun multiple."),
          c("216", false, "C'est le produit 12 × 18. C'est un multiple commun, mais pas le plus petit."),
          c("54", false, "54 est un multiple de 18, mais pas de 12 : ce n'est donc pas un multiple commun."),
        ]),
      },
      {
        heading: "Le contexte dit s'il faut chercher un diviseur ou un multiple",
        paragraphs: [
          "L'énoncé du problème dit s'il faut utiliser le PGCD ou le PPCM. Partager deux quantités en paquets identiques ou en groupes identiques sans reste est une question de diviseurs ; « le plus grand » ou « le plus grand possible » indique le plus grand commun diviseur (PGCD). Des événements qui se répètent à des intervalles différents et se retrouvent ensemble pour la première fois forment une question de multiples ; « la prochaine fois » ou « le plus petit » indique le plus petit commun multiple (PPCM).",
          "Vérifie toujours la réponse par rapport au sens. Le PGCD doit diviser les deux nombres et ne pas être plus grand que chacun d'eux. Le PPCM doit être un multiple des deux et au moins aussi grand que les deux. Un diviseur commun qui n'est pas le plus grand, ou un multiple commun qui n'est pas le plus petit, répond à une question plus faible et le travail n'est pas terminé.",
        ],
        keyTerms: ["PGCD", "PPCM", "diviseur commun", "multiple commun"],
        question: "Deux cloches sonnent ensemble à 09 h 00. L'une sonne toutes les 18 minutes et l'autre toutes les 24 minutes. Quand sonnent-elles de nouveau ensemble ?",
        choices: [
          c("10 h 12", true, "La prochaine rencontre a lieu après PPCM(18, 24) = 72 minutes, soit à 10 h 12."),
          c("10 h 00", false, "Cela fait 60 minutes après 09 h 00, ce qui n'est un multiple ni de 18 ni de 24 minutes."),
          c("09 h 42", false, "Cela fait 42 minutes après 09 h 00, ce qui n'est pas un multiple commun de 18 et 24."),
          c("10 h 24", false, "Cela fait 84 minutes après 09 h 00. Le plus petit commun multiple est 72 minutes : elles se retrouvent donc plus tôt."),
        ],
        why: "Les cloches se retrouvent ensemble au prochain multiple commun de 18 et 24, c'est-à-dire après 72 minutes.",
        rule: "Des paquets identiques demandent le PGCD, tandis que des événements qui se répètent et se retrouvent ensemble demandent le PPCM ; la réponse doit remplir la condition la plus forte.",
        formula: {
          notation: "18 = 2 × 3²\n24 = 2³ × 3\nPPCM = 2³ × 3² = 72 minutes\n09 h 00 + 72 min = 10 h 12",
          meaning: "L'heure de rencontre doit être un multiple des deux intervalles. Le plus petit commun multiple donne la première rencontre après le départ.",
          example: "Pour ranger 24 règles et 36 crayons dans des paquets identiques, le plus grand nombre par paquet est PGCD(24, 36) = 12, soit 2 paquets de règles et 3 paquets de crayons.",
        },
        quickGo: q("Une professeure a 40 jetons rouges et 60 jetons bleus. Elle fait des paquets identiques avec une seule couleur par paquet. Quel est le plus grand nombre de jetons par paquet ?", [
          c("20", true, "Le plus grand nombre par paquet doit diviser 40 et 60. PGCD(40, 60) = 20."),
          c("10", false, "Dix est un diviseur commun, mais ce n'est pas le plus grand : vingt divise aussi les deux nombres."),
          c("120", false, "120 est le plus petit commun multiple. La taille d'un paquet doit diviser les deux quantités, elle ne peut donc pas dépasser 40."),
          c("2 400", false, "C'est le produit 40 × 60. Un diviseur commun doit diviser exactement les deux nombres et rester assez petit pour chaque paquet."),
        ]),
      },
    ],
    summary: [
      "Peux-tu distinguer un diviseur d'un multiple ?",
      "Peux-tu dire si un nombre est premier ou composé ?",
      "Peux-tu construire un arbre de facteurs et écrire le résultat avec des exposants ?",
      "Peux-tu trouver le PGCD et le PPCM à partir des décompositions en facteurs premiers ?",
      "Peux-tu utiliser l'énoncé pour choisir entre le PGCD et le PPCM ?",
    ],
  },
};
