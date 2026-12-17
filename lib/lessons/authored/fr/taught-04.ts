import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const FRENCH_TAUGHT_04: Record<string, TaughtLesson> = {
  decimals: {
    hook:
      "On affiche les temps de deux coureurs : 10,9 secondes et 10,45 secondes. Lequel est le plus rapide ? Celui qui a le plus de chiffres n'est pas forcément le plus grand ni le plus petit nombre.",
    why:
      "Un nombre décimal, c'est la même rangée de colonnes que tu utilises déjà, prolongée après les unités. La virgule marque l'endroit où s'arrête la colonne des unités. Quand tu vois cela, comparer des décimaux revient à comparer des colonnes, les multiplier revient à compter les décimales, et un décimal périodique peut redevenir une fraction.",
    sections: [
      {
        heading: "La virgule marque la fin des unités",
        paragraphs: [
          "À gauche de la virgule, les colonnes comptent les unités, les dizaines et les centaines. À droite, elles comptent les dixièmes, les centièmes et les millièmes. Chaque colonne vaut un dixième de celle située à sa gauche. La virgule sépare simplement la colonne des unités de celle des dixièmes.",
          "C'est pourquoi 0,27 représente deux dixièmes et sept centièmes, soit 27/100. Un décimal est une seule rangée de colonnes, pas deux nombres reliés par une virgule. Pour comparer deux décimaux, donne-leur le même nombre de décimales et compare à partir de la gauche. Pour 0,1 et 0,09, écris 0,10 et 0,09 : la colonne des dixièmes montre 1 contre 0, donc 0,1 est le plus grand.",
        ],
        keyTerms: ["virgule", "dixièmes", "centièmes", "décimales"],
        question: "Que vaut le 7 dans 0,27 ?",
        choices: [
          c("7 centièmes", true, "Le 7 est dans la deuxième colonne après la virgule, celle des centièmes."),
          c("7 dixièmes", false, "La colonne des dixièmes est la première après la virgule et contient le 2."),
          c("7 unités", false, "La colonne des unités est à gauche de la virgule et contient le 0."),
          c("7 dizaines", false, "La colonne des dizaines est deux rangs à gauche de la virgule. Aucun chiffre ne l'occupe ici."),
        ],
        why: "La position du chiffre après la virgule donne sa valeur : d'abord les dixièmes, puis les centièmes.",
        rule: "Les colonnes à droite de la virgule comptent les dixièmes, les centièmes, etc., chacune valant un dixième de la colonne précédente.",
        formula: {
          notation: "0,27 = 2 dixièmes + 7 centièmes = 27/100\n0,3 = 3/10 = 0,30\n0,1 = 0,10 > 0,09\n0,05 = 5/100",
          meaning: "La colonne du dernier chiffre fixe le dénominateur. Donner aux deux nombres le même nombre de décimales aligne leurs colonnes pour la comparaison.",
          example: "En comparant 0,1 et 0,09 sous la forme 0,10 et 0,09, la colonne des dixièmes montre 1 contre 0, donc 0,1 est le plus grand.",
        },
        quickGo: q("Lequel est le plus grand, 0,4 ou 0,38 ?", [
          c("0,4", true, "Écris 0,4 sous la forme 0,40. La colonne des dixièmes montre 4 contre 3, donc 0,4 est le plus grand."),
          c("0,38", false, "Trente-huit paraît plus grand que quatre, mais les chiffres n'occupent pas les mêmes colonnes. La colonne des dixièmes décide."),
          c("Ils sont égaux", false, "0,4 = 0,40, soit deux centièmes de plus que 0,38."),
          c("On ne peut pas les comparer", false, "Aligne les décimales, puis compare à partir de la gauche."),
        ]),
      },
      {
        heading: "Un zéro à la fin ne change rien",
        paragraphs: [
          "Un zéro à la fin d'un nombre décimal compte zéro dans une colonne et ne change rien. Ainsi, 2,7, 2,70 et 2,700 sont le même nombre. Les zéros supplémentaires sont utiles quand deux nombres doivent montrer le même nombre de décimales, par exemple avant une addition ou une soustraction.",
          "Un zéro juste après la virgule est différent. C'est un zéro de position qui garde une colonne ouverte. Dans 0,05, le zéro remplit la colonne des dixièmes et le 5 compte les centièmes : 0,05 vaut donc cinq centièmes. Dans 0,5, le 5 compte les dixièmes, ce qui est dix fois plus grand.",
        ],
        keyTerms: ["zéro à la fin", "zéro de position", "décimales"],
        question: "Quel nombre a la même valeur que 2,7 ?",
        choices: [
          c("2,70", true, "Le zéro supplémentaire est dans la colonne des centièmes et compte zéro centième : la valeur ne change pas."),
          c("2,07", false, "Ici, le zéro est dans la colonne des dixièmes. Il garde la place vide, donc le 7 compte les centièmes et le nombre est beaucoup plus petit."),
          c("27,0", false, "Cela déplace la virgule d'un rang vers la droite et rend le nombre dix fois plus grand."),
          c("0,27", false, "Cela vaut vingt-sept centièmes, bien moins que 2,7."),
        ],
        why: "Un zéro à la fin d'un décimal n'ajoute aucune valeur ; un zéro juste après la virgule garde une colonne vide.",
        rule: "Un zéro à la fin d'un nombre décimal ne change pas sa valeur, tandis qu'un zéro juste après la virgule garde une colonne ouverte.",
        formula: {
          notation: "2,7 = 2,70 = 2,700\n0,05 = 5/100\n0,5 = 5/10 = 10 × 0,05\n4,2 = 4,20",
          meaning: "Les zéros à la fin montrent des places vides et peuvent s'ajouter ou se retirer librement. Un zéro intérieur ne peut pas s'enlever, car il fixe la valeur du chiffre suivant.",
          example: "Écrire 4,2 sous la forme 4,20 aligne la colonne des centièmes avant de soustraire 1,65 : les colonnes correspondent.",
        },
        quickGo: q("Lequel est le plus grand, 0,08 ou 0,8 ?", [
          c("0,8", true, "Écris-les 0,80 et 0,08. La colonne des dixièmes montre 8 contre 0, donc 0,8 est le plus grand."),
          c("0,08", false, "Huit centièmes est plus petit que huit dixièmes. Le zéro supplémentaire ne rend pas 0,08 plus grand."),
          c("Ils sont égaux", false, "0,8 = 0,80 = 80/100, tandis que 0,08 = 8/100. Ils diffèrent d'un facteur dix."),
          c("On ne peut pas les comparer", false, "Donne-leur deux décimales, puis compare d'abord la colonne des dixièmes."),
        ]),
      },
      {
        heading: "Multiplie les chiffres, puis compte les décimales",
        paragraphs: [
          "Pour multiplier deux nombres décimaux, multiplie d'abord les chiffres comme s'il n'y avait pas de virgule. Compte ensuite le nombre total de décimales dans les deux facteurs. Le produit a ce nombre de décimales. Un dixième fois un dixième donne un centième : deux dixièmes fois trois dixièmes font donc six centièmes, soit 0,06.",
          "Vérifie aussi la taille du produit, pas seulement les chiffres. Multiplier par un nombre inférieur à 1 prend une partie de la quantité : le produit est plus petit que l'autre facteur. Multiplier par un nombre supérieur à 1 l'agrandit. Cette vérification de taille repère une virgule placée dans la mauvaise colonne.",
        ],
        keyTerms: ["décimales", "produit", "facteur"],
        question: "Combien vaut 0,3 × 0,2 ?",
        choices: [
          c("0,06", true, "3 × 2 = 6. Les deux facteurs ont une décimale chacun, donc le résultat en a deux : 0,06."),
          c("0,6", false, "Cela ne donne qu'une décimale. Des dixièmes fois des dixièmes donnent des centièmes : il faut deux décimales."),
          c("6", false, "Cela ignore complètement les décimales. Les deux facteurs sont inférieurs à 1, donc le produit est inférieur à 1."),
          c("0,006", false, "Cela donne trois décimales. Les deux facteurs n'en totalisent que deux."),
        ],
        why: "Multiplie les chiffres, puis additionne les décimales des deux facteurs.",
        rule: "Pour multiplier des décimaux, multiplie les chiffres et place la virgule pour que le produit ait le nombre total de décimales des deux facteurs.",
        formula: {
          notation: "0,4 × 0,3 :\n4 × 3 = 12\n1 + 1 = 2 décimales\n0,4 × 0,3 = 0,12\n0,5 × 0,6 = 0,30 = 0,3",
          meaning: "Les chiffres se multiplient comme des entiers. Les décimales des facteurs s'additionnent pour donner les décimales du produit.",
          example: "Quatre dixièmes fois trois dixièmes font 0,12. C'est plus petit que 0,4, comme doit l'être une partie de 0,4.",
        },
        quickGo: q("Combien vaut 0,2 × 0,4 ?", [
          c("0,08", true, "2 × 4 = 8, et il y a deux décimales en tout, donc le résultat est 0,08."),
          c("0,8", false, "Cela ne donne qu'une décimale. Deux facteurs qui ont chacun une décimale donnent deux décimales au produit."),
          c("0,008", false, "Cela donne trois décimales, une de trop."),
          c("8", false, "Les deux facteurs sont inférieurs à 1, donc leur produit doit être plus petit que chacun d'eux."),
        ]),
      },
      {
        heading: "Certaines fractions ne s'arrêtent pas",
        paragraphs: [
          "Un décimal qui s'arrête est fini. Par exemple, 3/8 = 0,375 s'arrête. Divise 1 par 3 : le reste vaut 1 à chaque étape, donc le chiffre 3 se répète sans fin : 1/3 = 0,333... Un décimal qui répète un bloc sans fin est périodique. Un sixième vaut 0,1666... et un septième vaut 0,142857142857..., où le bloc 142857 se répète.",
          "Qu'une fraction s'arrête ou non dépend de son dénominateur après simplification. Un décimal fini peut s'écrire avec un dénominateur de 10, 100 ou 1 000, et ces nombres ne sont construits qu'avec les facteurs premiers 2 et 5. Une fraction irréductible s'arrête donc seulement si son dénominateur n'a pas d'autre facteur premier que 2 ou 5. Le dénominateur 12 a un facteur 3, donc 5/12 est périodique.",
        ],
        keyTerms: ["décimal fini", "périodique", "facteur premier", "dénominateur"],
        question: "Quelle fraction donne un décimal fini ?",
        choices: [
          c("3/8", true, "8 = 2 × 2 × 2 n'a que le facteur premier 2, donc 3/8 s'arrête : 3/8 = 0,375."),
          c("1/3", false, "Le dénominateur 3 n'est pas construit avec des 2 et des 5. Un tiers vaut 0,333... et se répète."),
          c("5/12", false, "12 = 2 × 2 × 3 contient un facteur 3, donc la division n'atteint jamais un reste nul."),
          c("2/7", false, "Le dénominateur 7 n'est ni 2 ni 5, donc son décimal répète le bloc 285714."),
        ],
        why: "Une fraction irréductible s'arrête seulement si son dénominateur n'a pas d'autre facteur premier que 2 et 5.",
        rule: "Une fraction donne un décimal fini seulement si son dénominateur simplifié ne contient aucun facteur premier autre que 2 et 5 ; sinon, le décimal est périodique.",
        formula: {
          notation: "3/8 = 0,375  (8 = 2³)\n5/12 = 0,41666...  (12 = 2² × 3)\n1/7 = 0,142857142857...",
          meaning: "Les facteurs premiers du dénominateur décident si le décimal s'arrête. Un facteur autre que 2 ou 5 force les chiffres à tourner.",
          example: "Huit n'est construit qu'avec des 2, donc 3/8 s'arrête après trois décimales. Douze a un facteur 3, donc 5/12 répète le chiffre 6.",
        },
        quickGo: q("Quelle fraction donne un décimal périodique ?", [
          c("2/9", true, "9 = 3 × 3 a un facteur premier autre que 2 ou 5, donc le décimal se répète : 0,222..." ),
          c("1/4", false, "4 = 2 × 2, donc 1/4 s'arrête à 0,25."),
          c("7/20", false, "20 = 2 × 2 × 5, donc 7/20 s'arrête à 0,35."),
          c("3/16", false, "16 = 2 × 2 × 2 × 2, donc 3/16 s'arrête à 0,1875."),
        ]),
      },
      {
        heading: "Un décimal périodique peut devenir une fraction",
        paragraphs: [
          "Un décimal périodique reste un nombre rationnel, ce qui veut dire qu'il peut s'écrire comme un entier divisé par un autre. Pose x = 0,272727... Le bloc répété a deux chiffres : multiplie par 100 pour déplacer la virgule après un bloc, 100x = 27,272727... Soustraire x enlève la queue répétée : 99x = 27, donc x = 27/99 = 3/11.",
          "Le multiplicateur est 10 à la puissance de la longueur du bloc répété. Quand seule une partie du décimal se répète, décale selon la longueur du bloc et selon la partie non répétée, puis soustrais. Pour 0,41666..., 100x − 10x = 90x = 37,5 : la fraction a donc pour numérateur 375 et pour dénominateur 900, ce qui se simplifie en 5/12. Le même raisonnement montre que 0,999... est exactement égal à 1.",
        ],
        keyTerms: ["décimal périodique", "nombre rationnel", "numérateur"],
        question: "Que vaut 0,444... sous forme de fraction irréductible ?",
        choices: [
          c("4/9", true, "Pose x = 0,444... Alors 10x − x = 9x = 4, donc x = 4/9."),
          c("4/10", false, "4/10 = 0,4 s'arrête après un chiffre. Cela ne contient pas les 4 sans fin."),
          c("44/100", false, "44/100 = 0,44 s'arrête aussi. Le décimal périodique ne se termine jamais."),
          c("4/99", false, "Cela vient de 99x = 4, qui utiliserait 100x. Un bloc d'un chiffre s'enlève en multipliant par 10 : le dénominateur est donc 9."),
        ],
        why: "Multiplier par 10 aligne la queue répétée ; la soustraction l'enlève et laisse 9x = 4.",
        rule: "Multiplie un décimal périodique par 10 à la puissance de la longueur du bloc, soustrais le décimal de départ, puis résous pour obtenir la fraction.",
        formula: {
          notation: "x = 0,272727...\n100x = 27,272727...\n99x = 27\nx = 27/99 = 3/11\n0,999... : 10x − x = 9x = 9, donc x = 1",
          meaning: "Les deux copies ont la même queue répétée après la virgule, donc la soustraction l'enlève. La longueur du bloc fixe la puissance de dix.",
          example: "Pour 0,41666..., 100x − 10x = 90x = 37,5, donc x = 375/900 = 5/12. C'est inférieur à 1 et proche de 0,4.",
        },
        quickGo: q("Écris 0,181818... sous forme de fraction irréductible.", [
          c("2/11", true, "Le bloc 18 a deux chiffres, donc 100x − x = 99x = 18. Ainsi x = 18/99 = 2/11."),
          c("18/100", false, "Cela vaut 0,18 et s'arrête. Le décimal périodique demande le dénominateur 99."),
          c("9/50", false, "Cela vaut 18/100 = 0,18, qui s'arrête et ne donne pas la valeur périodique."),
          c("18/999", false, "Cela contient trois 9, ce qui correspondrait à un bloc de trois chiffres. Ici, le bloc a deux chiffres : le dénominateur est 99."),
        ]),
      },
    ],
    summary: [
      "Peux-tu lire et comparer les colonnes décimales de part et d'autre de la virgule ?",
      "Peux-tu expliquer pourquoi un zéro à la fin ne change rien, mais qu'un zéro intérieur compte ?",
      "Peux-tu multiplier des décimaux et vérifier la taille du résultat ?",
      "Peux-tu dire si une fraction s'arrête d'après son dénominateur ?",
      "Peux-tu expliquer ce qui rend un décimal périodique ?",
      "Peux-tu transformer un décimal périodique en fraction ?",
    ],
  },

  percentages: {
    hook:
      "Deux magasins annoncent tous les deux 15 % de remise. L'un l'applique à un article de 40 €, l'autre à un article de 400 €. Le pourcentage est le même, mais l'économie ne l'est pas. Pourquoi le même pourcentage donne-t-il deux montants différents ?",
    why:
      "Un pour cent est une unité fixe : un centième du tout. Cette unité partagée rend les pourcentages comparables même quand les touts sont différents. Passer d'une fraction à un décimal et à un pourcentage utilise la même valeur écrite autrement. Calculer un pourcentage d'une quantité et inverser une variation en pourcentage utilisent tous les deux un multiplicateur.",
    sections: [
      {
        heading: "Un pourcentage est une part comptée en centièmes",
        paragraphs: [
          "Les mots « pour cent » signifient « sur cent ». Un pourcentage écrit une part avec le dénominateur 100 : 15 % signifie donc quinze centièmes. Cela vaut la fraction 15/100 et le décimal 0,15. Le tout est ce sur quoi le pourcentage agit : une classe, un prix ou une note sur un total. Le même pourcentage de touts différents donne des montants différents.",
          "On transforme une fraction en pourcentage en la ramenant sur un dénominateur de 100 ou en la multipliant par 100. Trois quarts valent soixante-quinze centièmes, soit 75 %. Une part d'un groupe ne peut pas dépasser 100 %, mais une quantité peut augmenter de plus de 100 % : un prix qui monte à 120 % de son ancienne valeur vaut 1,2 fois l'ancien prix. Un pourcentage inférieur à 1 est petit, pas nul : 0,5 % de 400 vaut 2, car 0,005 × 400 = 2.",
        ],
        keyTerms: ["pourcentage", "pour cent", "dénominateur", "tout"],
        question: "Combien vaut 15 % en nombre décimal ?",
        choices: [
          c("0,15", true, "Quinze pour cent, ce sont quinze centièmes ; diviser 15 par 100 donne 0,15."),
          c("0,015", false, "Cela divise par 1 000. Pour cent signifie centièmes : il faut diviser par 100."),
          c("1,5", false, "Cela divise par 10. Quinze centièmes sont plus petits que 1."),
          c("150", false, "Cela multiplie 15 par 10 au lieu de diviser par 100. Quinze pour cent vaut 0,15."),
        ],
        why: "Pour cent signifie sur cent, donc 15 % = 15/100 = 0,15.",
        rule: "Un pourcentage est une part sur 100 : il se convertit en fraction sur 100 ou en décimal divisé par 100.",
        formula: {
          notation: "15 % = 15/100 = 0,15\n85 % = 85/100 = 17/20 = 0,85\n3/4 = 75 %\n0,5 % = 0,005 ; 0,005 × 400 = 2",
          meaning: "Le dénominateur 100 est fixe pour un pourcentage. Simplifier 85/100 en divisant par 5 donne 17/20 sans changer la part.",
          example: "Quatre-vingt-cinq pour cent, ce sont quatre-vingt-cinq centièmes, ce qui se simplifie en dix-sept vingtièmes et vaut 0,85 en décimal.",
        },
        quickGo: q("Écris 0,32 en pourcentage.", [
          c("32 %", true, "Multiplie 0,32 par 100 pour obtenir 32 %. Trente-deux centièmes, c'est trente-deux pour cent."),
          c("3,2 %", false, "Cela multiplie par 10 au lieu de 100. Trois virgule deux pour cent vaut 0,032."),
          c("320 %", false, "Cela multiplie par 1 000. Trois cent vingt pour cent vaut 3,2, pas 0,32."),
          c("0,32 %", false, "Cela laisse le décimal inchangé. Un décimal devient un pourcentage après multiplication par 100."),
        ]),
      },
      {
        heading: "Un pourcentage d'une quantité est une multiplication",
        paragraphs: [
          "Pour trouver un pourcentage d'une quantité, transforme le pourcentage en nombre décimal et multiplie. Quinze pour cent de quarante vaut 0,15 × 40 = 6. Le multiplicateur 0,15, ce sont quinze centièmes : le calcul prend donc cette part de la quantité. Une part de dix pour cent est un dixième, ce qui donne une estimation rapide avant ou après le calcul.",
          "On peut aussi découper un pourcentage en parts simples. Pour 15 % de 40, cherche 10 % = 4 et 5 % = 2, puis additionne 4 + 2 = 6. Le découpage fonctionne parce que 15 % vaut 10 % plus 5 %. Pour comparer des pourcentages de touts différents, convertis chacun en montant avec sa propre base : un plus petit pourcentage d'un plus grand tout peut être plus grand.",
        ],
        keyTerms: ["pourcentage", "nombre décimal", "multiplicateur"],
        question: "Combien font 15 % de 40 ?",
        choices: [
          c("6", true, "0,15 × 40 = 6. De plus, 10 % de 40 vaut 4 et 5 % vaut 2, ce qui donne 4 + 2 = 6."),
          c("60", false, "C'est dix fois trop grand, comme si 15 % valait 1,5. Quinze centièmes de 40 font 6."),
          c("0,6", false, "Ici, on a divisé par 100 au lieu de multiplier par 0,15. Vérifie avec le découpage : 4 + 2 = 6."),
          c("4", false, "Ce n'est que 10 % de 40. Les 5 % restants ajoutent 2, ce qui donne 6."),
        ],
        why: "Quinze centièmes de 40 valent 0,15 × 40 = 6, et le découpage 4 + 2 redonne 6.",
        rule: "On trouve un pourcentage d'une quantité en multipliant la quantité par le pourcentage écrit en décimal.",
        formula: {
          notation: "15 % de 40 = 0,15 × 40 = 6\n10 % de 40 = 4 ; 5 % de 40 = 2\n4 + 2 = 6\n30 % de 80 = 3 × 8 = 24",
          meaning: "Le multiplicateur décimal fait la part en une seule étape. Découper le pourcentage en 10 % et 5 % donne une vérification sans calculatrice.",
          example: "Pour 30 % de 80, dix pour cent valent 8 et trois de ces parts font 24. Le multiplicateur décimal 0,3 × 80 donne le même 24.",
        },
        quickGo: q("Combien font 35 % de 60 ?", [
          c("21", true, "10 % de 60 vaut 6, 30 % vaut 18 et 5 % vaut 3, donc 18 + 3 = 21. On obtient aussi 0,35 × 60 = 21."),
          c("24", false, "C'est 40 % de 60. Pour trente-cinq pour cent, il faut 18 + 3 = 21."),
          c("19", false, "Vérifie le découpage : 30 % vaut 18 et 5 % vaut 3, donc le total est 21, pas 19."),
          c("3,5", false, "La virgule est mal placée. Soixante fois 0,35 vaut 21."),
        ]),
      },
      {
        heading: "Une variation est un multiplicateur : inverse-la en divisant",
        paragraphs: [
          "Une hausse de 20 % multiplie par 1,2. Une baisse de 20 % multiplie par 0,8. Des variations successives multiplient leurs multiplicateurs : une hausse de 20 % suivie d'une baisse de 20 % donne 1,2 × 0,8 = 0,96. Le montant final vaut 96 % du départ, pas le départ lui-même, car le deuxième pourcentage agit sur le nouveau montant.",
          "Une question de pourcentage inverse travaille à reculons. Si un manteau coûte 48 € après une remise de 20 %, les 48 € représentent 80 % du prix initial : prix initial × 0,8 = 48, donc prix initial = 48 ÷ 0,8 = 60. Ajouter 20 % à 48 € donne 57,60 €, ce qui est faux, car la remise a été prise sur le prix initial, pas sur le prix soldé.",
        ],
        keyTerms: ["multiplicateur", "pourcentage inverse", "variations successives"],
        question: "Un prix augmente de 20 % puis baisse de 20 %. Qu'en est-il du prix final par rapport au départ ?",
        choices: [
          c("96 % du départ", true, "Les multiplicateurs sont 1,2 et 0,8, et 1,2 × 0,8 = 0,96 : le prix final vaut 96 % du départ."),
          c("Identique au départ", false, "Les variations ne s'annulent pas, car la baisse est prise sur le prix augmenté. Les multiplicateurs donnent 0,96, pas 1."),
          c("104 % du départ", false, "Ici, on additionne les variations de 20 % et 20 %. Les variations successives se multiplient : 1,2 × 0,8 = 0,96."),
          c("40 % du départ", false, "Ici, on retire 80 % de 100 % comme si les variations s'additionnaient. Multiplie plutôt les multiplicateurs."),
        ],
        why: "Les deux multiplicateurs successifs sont 1,2 et 0,8, et leur produit vaut 0,96.",
        rule: "Une variation en pourcentage est un multiplicateur ; des variations successives se multiplient, et pour inverser une variation on divise par son multiplicateur.",
        formula: {
          notation: "hausse de 20 % : × 1,20\nbaisse de 20 % : × 0,80\n1,20 × 0,80 = 0,96 → 96 % du départ\n40 → 48 → 38,40\ninverse : prix initial = 48 ÷ 0,8 = 60",
          meaning: "Chaque variation en pourcentage s'applique au montant du moment, donc les multiplicateurs se multiplient. Diviser par le multiplicateur inverse une variation.",
          example: "40 € augmentent de 20 % pour devenir 48 €, puis baissent de 20 % pour devenir 38,40 €. Pour annuler une remise de 20 % à partir de 48 €, divise par 0,8 pour retrouver 60 €.",
        },
        quickGo: q("Après une remise de 20 %, un manteau coûte 64 €. Quel était son prix initial ?", [
          c("80 €", true, "64 € représentent 80 % du prix initial. Divise 64 par 0,8 pour obtenir 80, et vérifie : 80 × 0,8 = 64."),
          c("76,80 €", false, "Ici, on ajoute 20 % de 64 € à 64 €. La remise a été enlevée au prix initial : il faut diviser par 0,8."),
          c("84 €", false, "Ici, on ajoute 20 € au lieu d'inverser le pourcentage. Il faut diviser par le multiplicateur."),
          c("51,20 €", false, "Ici, on multiplie 64 € par 0,8 au lieu de diviser. Le prix soldé représente déjà 80 % du prix initial."),
        ]),
      },
    ],
    summary: [
      "Peux-tu expliquer sur quoi porte un pourcentage ?",
      "Peux-tu transformer un pourcentage en décimal ou en multiplicateur ?",
      "Peux-tu calculer un pourcentage d'une quantité avec un multiplicateur et une vérification par découpage ?",
      "Peux-tu combiner des variations en pourcentage et inverser une variation en pourcentage ?",
    ],
  },
};
