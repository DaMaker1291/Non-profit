import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const FRENCH_TAUGHT_01: Record<string, TaughtLesson> = {
  "place-value": {
    hook:
      "Une vendeuse lit une étiquette à voix haute « quarante-cinq », et non « quatre et cinq ». Les deux chiffres ont la même forme que le 4 et le 5 seuls. Quelle différence crée leur position ?",
    why:
      "Un nombre écrit n'est pas une liste de chiffres. Chaque colonne a une valeur fixe, et le chiffre qui l'occupe indique combien il y a de cette colonne. Cette règle permet d'écrire n'importe quel nombre avec dix symboles et explique la retenue, les décimaux et la comparaison des nombres.",
    sections: [
      {
        heading: "Chaque colonne a sa propre valeur",
        paragraphs: [
          "Chaque chiffre d'un nombre représente un compte de sa colonne. Dans 4 782, le 4 vaut quatre milliers, le 7 vaut sept centaines, le 8 vaut huit dizaines et le 2 vaut deux unités. Additionne ces quantités et tu obtiens le nombre lui-même. Déplacer un chiffre dans une autre colonne change sa valeur.",
          "Décomposer un nombre, c'est le séparer en quantités par colonne. Par exemple, 4 782 = 4 000 + 700 + 80 + 2. Lis chaque colonne à voix haute avant de dire le nombre entier, pour que la valeur de chaque chiffre reste claire.",
        ],
        keyTerms: ["valeur", "décomposer", "chiffre", "colonne"],
        question: "Dans le nombre 4 782, que vaut le chiffre 7 ?",
        choices: [
          c("700", true, "Le 7 occupe la colonne des centaines : il compte donc sept centaines."),
          c("7", false, "Sept est le chiffre lui-même. Sa colonne lui donne sa valeur de sept centaines."),
          c("70", false, "C'est la colonne des dizaines, où se trouve le 8. Le 7 est une colonne plus à gauche."),
          c("7 000", false, "C'est la colonne des milliers, où se trouve le 4."),
        ],
        why: "La valeur d'un chiffre dépend de sa colonne. Le 8 compte les dizaines, le 7 les centaines et le 4 les milliers.",
        rule: "La valeur d'un chiffre est le chiffre multiplié par la valeur de sa colonne.",
        formula: {
          notation:
            "4 782 = 4 000 + 700 + 80 + 2\n605 = 600 + 5\n4 milliers, 7 centaines, 8 dizaines, 2 unités",
          meaning:
            "La forme développée écrit la valeur de chaque colonne. Une colonne vide n'ajoute rien à la somme, mais elle garde sa place dans le nombre écrit.",
          example:
            "Dans 4 782, le 7 vaut 700 parce qu'il occupe la troisième position depuis la droite, dans la colonne des centaines.",
        },
        quickGo: q("Dans 2 940, que vaut le chiffre 9 ?", [
          c("900", true, "Le 9 occupe la colonne des centaines : sa valeur est neuf centaines."),
          c("90", false, "Ce serait la colonne des dizaines, où se trouve le 4."),
          c("9", false, "Le chiffre 9 est à trois colonnes de la droite ; il vaut bien plus que neuf unités."),
          c("9 000", false, "C'est la colonne des milliers, où se trouve le 2."),
        ]),
      },
      {
        heading: "Chaque colonne vaut dix fois celle de sa droite",
        paragraphs: [
          "Chaque colonne vaut dix fois la colonne située à sa droite. Dix unités font une dizaine, dix dizaines font une centaine et dix centaines font un millier. Déplacer un chiffre d'un rang vers la gauche multiplie sa valeur par 10 ; le déplacer vers la droite la divise par 10.",
          "Le système continue à droite de la virgule. La première colonne après la virgule compte les dixièmes, la suivante les centièmes, et chacune vaut un dixième de celle située à sa gauche. La virgule marque l'endroit où s'arrêtent les unités. Ce n'est pas un mur entre deux nombres séparés.",
        ],
        keyTerms: ["rang", "centièmes", "virgule", "colonne"],
        question: "Combien y a-t-il de dizaines dans une centaine ?",
        choices: [
          c("10", true, "Une centaine, c'est dix groupes de dix unités : dix dizaines font une centaine."),
          c("100", false, "C'est le nombre d'unités dans une centaine, pas le nombre de dizaines."),
          c("1", false, "Une dizaine vaut seulement 10. Une centaine en contient dix."),
          c("1 000", false, "Un millier, c'est dix centaines, soit cent dizaines."),
        ],
        why: "Chaque colonne vaut dix fois celle de sa droite ; une centaine contient donc dix dizaines.",
        rule: "Déplacer un chiffre d'une colonne vers la gauche multiplie sa valeur par dix ; le déplacer vers la droite la divise par dix.",
        formula: {
          notation:
            "1 centaine = 10 dizaines = 100 unités\n3,5 = 3 unités + 5 dixièmes = 3,50\n7,04 = 7 unités + 0 dixième + 4 centièmes",
          meaning:
            "La valeur positionnelle continue après la virgule : d'abord les dixièmes, puis les centièmes. Un zéro final n'ajoute pas de valeur.",
          example:
            "Le 5 de 3,5 compte cinq dixièmes, car il occupe la première colonne après la virgule.",
        },
        quickGo: q("Quelle est la valeur du chiffre 6 dans 1,268 ?", [
          c("6 centièmes", true, "Le 6 est dans la deuxième colonne après la virgule : il compte six centièmes, soit 0,06."),
          c("6 dixièmes", false, "La colonne des dixièmes est la première après la virgule et contient le 2."),
          c("6 unités", false, "La colonne des unités est à gauche de la virgule et contient le 1."),
          c("6 millièmes", false, "La colonne des millièmes est une place plus à droite et contient le 8."),
        ]),
      },
      {
        heading: "Un zéro maintient une colonne ouverte",
        paragraphs: [
          "Un zéro au milieu d'un nombre maintient les autres chiffres dans leur colonne. C'est un jeton de position, pas une quantité. Dans 3 040, le zéro maintient la colonne des centaines ouverte. Supprime-le et tous les chiffres à sa gauche glissent d'un rang vers la droite : 3 040 devient 340, un nombre très différent.",
          "Ne décide pas quel nombre est le plus grand en comptant les chiffres. Cherche la colonne la plus à gauche où les nombres diffèrent et compare là. Cette colonne vaut plus que toutes celles de sa droite réunies. Ce n'est que si les chiffres sont égaux que tu passes à la colonne suivante.",
        ],
        keyTerms: ["jeton de position", "colonne", "chiffre"],
        question: "Quel nombre s'écrit trois mille quarante ?",
        choices: [
          c("3 040", true, "Le 3 est dans les milliers, le 0 maintient la colonne des centaines et le 4 est dans les dizaines."),
          c("340", false, "Ce nombre n'a pas de milliers : les chiffres ont glissé vers la droite quand on a supprimé le zéro."),
          c("3 004", false, "Ici, le 0 est dans les dizaines et le 4 dans les unités : cela se lit trois mille quatre."),
          c("30 040", false, "Celui-ci a un 3 dans les dizaines de mille : c'est trente mille quarante."),
        ],
        why: "Le zéro de la colonne des centaines garde le 3 dans les milliers et le 4 dans les dizaines.",
        rule: "Un zéro maintient une colonne ouverte, et la colonne la plus à gauche où deux nombres diffèrent décide lequel est le plus grand.",
        formula: {
          notation:
            "3 040 = 3 000 + 40\n3 400 = 3 000 + 400\ndonc 3 040 < 3 400\n4 099 < 4 100 (centaines : 0 < 1)",
          meaning:
            "La forme développée montre comment le zéro maintient la colonne des centaines. Comparer depuis la gauche trouve la première différence qui tranche.",
          example:
            "4 099 et 4 100 ont tous deux quatre milliers. Aux centaines, 0 contre 1 : 4 100 est donc plus grand.",
        },
        quickGo: q("Quel nombre est le plus grand : 5 099 ou 5 100 ?", [
          c("5 100", true, "Les milliers sont égaux. Aux centaines, 1 est plus grand que 0 : 5 100 est donc plus grand."),
          c("5 099", false, "Le 99 impressionne, mais ce sont les dizaines et les unités. La colonne des centaines décide d'abord."),
          c("Ils sont égaux", false, "Ils diffèrent de 1 : il y a 0 centaine dans 5 099 et 1 centaine dans 5 100."),
          c("On ne peut pas décider", false, "Compare les colonnes depuis la gauche : la première différence est dans les centaines."),
        ]),
      },
    ],
    summary: [
      "Sais-tu nommer la valeur de n'importe quel chiffre d'après sa colonne ?",
      "Sais-tu expliquer pourquoi déplacer un chiffre d'une colonne vers la gauche multiplie sa valeur par dix ?",
      "Sais-tu utiliser un zéro comme jeton de position et comparer deux nombres colonne par colonne ?",
    ],
  },
  multiplication: {
    hook:
      "Une salle contient quatorze rangées de vingt-trois chaises. Personne ne compte chaque chaise. Les places forment un rectangle que l'on peut découper en morceaux faciles : dix rangées de vingt-trois et quatre rangées de vingt-trois.",
    why:
      "La multiplication réunit des groupes égaux. Décomposer un nombre selon sa valeur positionnelle transforme un produit difficile en produits faciles, puis on additionne les parties. La valeur positionnelle explique aussi pourquoi le produit partiel des dizaines se décale d'une colonne vers la gauche et pourquoi multiplier par un nombre inférieur à un rend le produit plus petit.",
    sections: [
      {
        heading: "La multiplication réunit des groupes égaux",
        paragraphs: [
          "La multiplication réunit des groupes égaux. Quatre groupes de trois font douze, ce qui s'écrit aussi 3 + 3 + 3 + 3. Un tableau de points montre ces groupes en rangées et en colonnes : par exemple quatre rangées de trois jetons. Chaque facteur est l'un des nombres que l'on multiplie, et le produit est le total.",
          "Les tables de multiplication mémorisent ces produits pour ne pas avoir à les reconstruire chaque fois. La multiplication suit la loi commutative : échanger les facteurs ne change pas le produit, donc 4 × 3 et 3 × 4 font tous deux 12. Connaître les deux ordres double les résultats utilisables.",
        ],
        keyTerms: ["facteur", "produit", "tableau de points", "loi commutative"],
        question: "Un plateau contient 4 rangées de 3 tasses. Combien y a-t-il de tasses ?",
        choices: [
          c("12", true, "Quatre groupes égaux de trois donnent 4 × 3 = 12 tasses."),
          c("7", false, "Sept, c'est 4 + 3 : on ajoute une rangée à un groupe. Il y a quatre groupes de trois."),
          c("4", false, "Quatre est le nombre de rangées, pas le nombre total de tasses."),
          c("3", false, "Trois est le nombre de tasses d'une rangée, pas des quatre rangées."),
        ],
        why: "Quatre groupes égaux de trois donnent douze ; additionner 4 + 3 mélangerait les deux nombres.",
        rule: "La multiplication compte des groupes égaux, et échanger les deux facteurs ne change pas le produit.",
        formula: {
          notation:
            "4 groupes de 3\n4 × 3 = 3 + 3 + 3 + 3 = 12\nfacteur × facteur = produit\n6 × 7 = 7 × 6 = 42",
          meaning:
            "Un facteur compte les groupes et l'autre la taille de chaque groupe. Le produit est le total.",
          example:
            "Six rangées de sept places font 42 places. Sept rangées de six places font aussi 42, car l'ordre des facteurs ne compte pas.",
        },
        quickGo: q("Quelle expression représente 5 groupes de 6 ?", [
          c("5 × 6", true, "Cinq groupes égaux de six donnent le produit 5 × 6."),
          c("5 + 6", false, "L'addition réunit un groupe de cinq et un groupe de six. Ici, il y a cinq groupes de six."),
          c("6 − 5", false, "La soustraction donne un écart ; elle ne compte pas des groupes égaux."),
          c("6 ÷ 5", false, "La division partage ou regroupe une quantité. Cinq groupes de six est une multiplication."),
        ]),
      },
      {
        heading: "Décomposer selon la valeur positionnelle",
        paragraphs: [
          "Pour multiplier un nombre plus grand, fais sa décomposition selon sa valeur positionnelle et multiplie chaque partie par le même facteur. Pour 23 × 4, sépare 23 en 20 et 3. Alors 20 × 4 = 80 et 3 × 4 = 12, et 80 + 12 = 92. La distributivité justifie ce découpage : le multiplicateur s'applique à chaque partie du nombre décomposé.",
          "La méthode de la grille dessine ce découpage par un rectangle coupé en deux blocs. La multiplication posée l'écrit en colonnes. Quand 3 × 4 donne 12, écris le 2 des unités et retiens une dizaine pour la colonne des dizaines. La retenue est un échange de dix unités contre une dizaine : chaque colonne garde donc sa valeur positionnelle.",
        ],
        keyTerms: ["décomposition", "distributivité", "méthode de la grille", "retenue"],
        question: "Combien font 23 × 4 ?",
        choices: [
          c("92", true, "Décompose 23 en 20 et 3. Alors 20 × 4 = 80 et 3 × 4 = 12, donc 80 + 12 = 92."),
          c("83", false, "Ce résultat additionne mal 3 × 4 = 12 ou oublie des dizaines. Le produit complet est 80 + 12 = 92."),
          c("86", false, "On dirait un doublement. Multiplie chaque partie par 4 : 80 + 12 = 92."),
          c("812", false, "Ce résultat juxtapose les produits partiels sans les additionner : 80 et 12 ne peuvent pas rester dans des colonnes séparées ainsi."),
        ],
        why: "Décompose 23 en 20 et 3, multiplie les deux parties par 4, puis additionne les produits partiels.",
        rule: "Pour multiplier selon la valeur positionnelle, décompose le nombre en parties par colonne, multiplie chaque partie par le même facteur, puis additionne les résultats.",
        formula: {
          notation:
            "23 × 4 = (20 + 3) × 4\n= 20 × 4 + 3 × 4\n= 80 + 12\n= 92\n34 × 6 = 30 × 6 + 4 × 6 = 180 + 24 = 204",
          meaning:
            "La distributivité multiplie chaque partie du nombre décomposé par le facteur. Additionner les deux parties redonne le produit complet.",
          example:
            "Pour 34 × 6, multiplie 30 par 6 pour obtenir 180 et 4 par 6 pour obtenir 24. La somme donne 204.",
        },
        quickGo: q("Calcule 47 × 3.", [
          c("141", true, "Décompose 47 en 40 et 7. Alors 40 × 3 = 120, 7 × 3 = 21 et 120 + 21 = 141."),
          c("121", false, "Ce résultat fait 120 + 1. La partie des unités est 7 × 3 = 21, pas 1."),
          c("147", false, "Ce résultat traite 7 × 3 comme 27. Le bon produit des unités est 21, et 120 + 21 = 141."),
          c("132", false, "Ce résultat ajoute 12 au lieu de 21 pour les unités. 40 × 3 = 120 et 7 × 3 = 21."),
        ]),
      },
      {
        heading: "Le deuxième produit partiel se décale d'une colonne vers la gauche",
        paragraphs: [
          "Pour 23 × 14, décompose 14 en 10 et 4. Dix rangées de 23 donnent 230 et quatre rangées donnent 92. Ce sont les produits partiels. Leur somme vaut 322. Le 1 de 14 occupe la colonne des dizaines : il compte dix, pas un. C'est pourquoi le deuxième produit partiel se décale d'une colonne vers la gauche dans la méthode posée.",
          "Le modèle d'aire complet comporte quatre blocs : dix par vingt, dix par trois, quatre par vingt et quatre par trois. Leurs aires valent 200, 30, 80 et 12, qui totalisent encore 322. Chaque chiffre rencontre chaque chiffre : les quatre blocs couvrent tout le rectangle.",
        ],
        keyTerms: ["produits partiels", "modèle d'aire", "méthode posée"],
        question: "Combien font 23 × 14 ?",
        choices: [
          c("322", true, "23 × 10 = 230 et 23 × 4 = 92, donc 230 + 92 = 322."),
          c("115", false, "Ce résultat additionne 23 et 92. Le produit des dizaines vaut 230, pas 23, car le 1 de 14 vaut dix."),
          c("230", false, "Ce n'est que le produit partiel des dizaines. Il reste à ajouter 92 pour les quatre unités."),
          c("92", false, "Ce n'est que le produit partiel des unités. Il manque les dix rangées de 23."),
        ],
        why: "Le 1 de 14 compte dix : 23 × 10 = 230 est donc le premier produit partiel, puis 23 × 4 = 92.",
        rule: "Quand on multiplie par un nombre à deux chiffres, chaque chiffre multiplie tout le nombre du haut et le produit partiel des dizaines se décale d'une colonne vers la gauche.",
        formula: {
          notation:
            "23 × 14 = 23 × 10 + 23 × 4\n= 230 + 92\n= 322\n34 × 12 = 340 + 68 = 408",
          meaning:
            "Décomposer 14 en 10 et 4 donne deux produits partiels. Le produit des dizaines est dix fois plus grand : il est donc décalé d'une colonne vers la gauche.",
          example:
            "Pour 34 × 12, dix fois 34 font 340 et deux fois 34 font 68. La somme donne 408.",
        },
        quickGo: q("Calcule 17 × 13.", [
          c("221", true, "17 × 10 = 170 et 17 × 3 = 51, donc 170 + 51 = 221."),
          c("68", false, "Ce résultat additionne 17 et 51. Le produit des dizaines vaut 170, soit dix fois 17, pas 17."),
          c("201", false, "Vérifie l'addition : 170 + 51 = 221, pas 201."),
          c("191", false, "Ce résultat ajoute 170 + 21. Le produit des unités est 17 × 3 = 51, pas 21."),
        ]),
      },
      {
        heading: "Prévoir la taille avant de calculer",
        paragraphs: [
          "Une multiplication ne rend pas toujours un nombre plus grand. Quand le multiplicateur est inférieur à 1, le produit est plus petit que l'autre facteur, car multiplier par une fraction propre prend une partie de la quantité. La moitié d'une moitié est un quart, donc 0,5 × 0,5 = 0,25. Un multiplicateur supérieur à 1 rend le produit plus grand.",
          "Pour les décimaux, multiplie les chiffres comme des nombres entiers et compte le nombre total de décimales des facteurs pour placer la virgule. Vérifie ensuite l'ordre de grandeur. Dans 0,4 × 0,6, quatre fois six font 24 et deux décimales donnent 0,24, bien inférieur à 0,4. Une estimation repère une virgule mal placée avant qu'on l'accepte.",
        ],
        keyTerms: ["multiplicateur", "décimales", "virgule"],
        question: "Quel produit doit être inférieur à 0,4 ?",
        choices: [
          c("0,4 × 0,6", true, "Le multiplicateur 0,6 est inférieur à 1 : prendre six dixièmes de 0,4 donne un produit plus petit que 0,4."),
          c("0,4 × 1,5", false, "Le multiplicateur 1,5 est supérieur à 1 : le produit est plus grand que 0,4."),
          c("0,4 × 2", false, "Multiplier par 2 double 0,4 : le produit est plus grand."),
          c("0,4 × 1,2", false, "Le multiplicateur 1,2 est supérieur à 1 : le produit est plus grand que 0,4."),
        ],
        why: "Un multiplicateur inférieur à 1 prend une partie de l'autre facteur et rend le produit plus petit.",
        rule: "Multiplier par un nombre inférieur à 1 rend le produit plus petit que l'autre facteur ; le multiplier par un nombre supérieur à 1 le rend plus grand.",
        formula: {
          notation:
            "0,4 × 0,6 :\n4 × 6 = 24\n1 + 1 = 2 décimales\n0,4 × 0,6 = 0,24\n0,24 < 0,4 car 0,6 < 1\n0,5 × 0,5 = 0,25",
          meaning:
            "Les nombres de décimales des facteurs s'additionnent. Le contrôle de taille utilise le multiplicateur : inférieur à 1, il diminue l'autre facteur ; supérieur à 1, il l'augmente.",
          example:
            "La moitié d'une moitié est un quart : 0,5 × 0,5 = 0,25, plus petit que les deux facteurs. Multiplier 0,5 par 2 donne 1, qui est plus grand.",
        },
        quickGo: q("Sans calculer, 0,7 × 0,8 est-il plus grand ou plus petit que 0,7 ?", [
          c("Plus petit", true, "Le multiplicateur 0,8 est inférieur à 1 : 0,7 × 0,8 prend huit dixièmes de 0,7 et donne moins que 0,7."),
          c("Plus grand", false, "Un multiplicateur inférieur à 1 prend une partie du nombre ; il ne l'augmente pas."),
          c("Égal", false, "Multiplier par 0,8 change la quantité, sauf si l'autre facteur est nul."),
          c("On ne peut pas décider sans calculer", false, "Compare le multiplicateur à 1 : 0,8 est inférieur à 1, ce qui fixe le sens."),
        ]),
      },
    ],
    summary: [
      "Sais-tu décrire la multiplication comme des groupes égaux et nommer les facteurs et le produit ?",
      "Sais-tu décomposer un nombre selon sa valeur positionnelle pour multiplier ?",
      "Sais-tu expliquer pourquoi le produit partiel des dizaines se décale d'une colonne vers la gauche ?",
      "Sais-tu prévoir si un produit sera plus grand ou plus petit avant de calculer ?",
    ],
  },
};
