import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const FRENCH_TAUGHT_02: Record<string, TaughtLesson> = {
  negatives: {
    hook:
      "Un parking souterrain numérote ses niveaux moins un, moins deux et moins trois. Moins deux ne signifie pas qu'on retire deux voitures. C'est un niveau, deux étages sous la rue. Un nombre négatif est une position, pas un ordre de soustraction.",
    why:
      "Les températures sous zéro, les dettes, les profondeurs et les points sous un axe utilisent des nombres négatifs. Le signe indique de quel côté de zéro se trouve une valeur ; les chiffres indiquent sa distance à zéro. L'ordre, l'addition, la soustraction et la multiplication des négatifs découlent de cette image sur la droite graduée, et les fractions suivent les mêmes règles.",
    sections: [
      {
        heading: "Sous zéro, c'est encore une position",
        paragraphs: [
          "Un nombre négatif est une position sur la droite graduée, à gauche de zéro. Les nombres positifs et négatifs forment les nombres relatifs. Le signe indique de quel côté de zéro il se trouve, et les chiffres indiquent à quelle distance de zéro il est placé. Moins sept et plus sept sont tous deux à sept pas de zéro, de part et d'autre. Moins deux est à deux pas à gauche de zéro.",
          "Le classement des nombres négatifs surprend ceux qui comparent les chiffres. Sept est plus grand que deux, mais moins sept est plus à gauche que moins deux : moins sept est donc plus petit. Lis la droite graduée de gauche à droite pour aller du plus petit au plus grand. Une température de moins sept degrés est plus froide que moins deux degrés, ce qui confirme la comparaison.",
        ],
        keyTerms: ["nombres relatifs", "droite graduée", "position"],
        question: "Quel nombre est le plus petit : −7 ou −2 ?",
        choices: [
          c("−7", true, "−7 est plus à gauche sur la droite graduée : c'est le plus petit nombre."),
          c("−2", false, "−2 est plus proche de zéro et se trouve à droite de −7 : c'est le plus grand des deux."),
          c("Ils sont égaux", false, "Les deux sont négatifs, mais ils occupent des positions différentes : −7 est cinq pas plus à gauche."),
          c("On ne peut pas décider", false, "Place les deux sur la droite graduée : plus à gauche est plus petit, donc −7 est plus petit."),
        ],
        why: "Sur une droite graduée, les valeurs les plus à gauche sont les plus petites, et −7 se trouve à gauche de −2.",
        rule: "Un nombre négatif est une position à gauche de zéro, et la valeur la plus à gauche sur la droite graduée est la plus petite.",
        formula: {
          notation:
            "−7 < −2 < 0 < 2\n−7 est à 7 pas à gauche de 0\n−2 est à 2 pas à gauche de 0\nniveaux : −3 < −2 < −1 < 0",
          meaning:
            "Le signe donne le côté de zéro et les chiffres donnent la distance à zéro. Lire de gauche à droite range les valeurs de la plus petite à la plus grande.",
          example:
            "Un niveau étiqueté −3 est sous un niveau étiqueté −1. Une température de −5 °C est plus froide qu'une température de −2 °C, car −5 est plus à gauche.",
        },
        quickGo: q("Range −4, 3, −9 et 0 du plus petit au plus grand.", [
          c("−9, −4, 0, 3", true, "Lis de gauche à droite sur la droite graduée : −9 est le plus à gauche, puis −4, puis 0, puis 3."),
          c("−4, −9, 0, 3", false, "−9 est plus à gauche que −4 : −9 doit venir en premier."),
          c("0, 3, −4, −9", false, "Cela commence par les valeurs positives ou nulles. Les nombres négatifs sont à gauche de zéro et sont plus petits."),
          c("3, 0, −4, −9", false, "C'est du plus grand au plus petit, l'inverse de ce qui est demandé."),
        ]),
      },
      {
        heading: "Additionner va à droite, soustraire va à gauche",
        paragraphs: [
          "Ajouter un nombre positif déplace vers la droite sur la droite graduée, et ajouter un nombre négatif déplace vers la gauche. Soustraire un nombre positif déplace vers la gauche. Soustraire un nombre, c'est ajouter son opposé. Soustraire un nombre négatif annule un déplacement vers la gauche : cela déplace donc vers la droite. L'opération nomme le déplacement et le signe nomme le sens.",
          "C'est pourquoi 5 − (−3) = 8. Pars de 5 et retire un déplacement de trois vers la gauche : cela t'envoie trois pas vers la droite. Écris la soustraction d'un négatif comme l'addition de sa taille positive : 5 + 3 = 8. Vérifie en revenant en arrière avec 8 + (−3) = 5.",
        ],
        keyTerms: ["droite graduée", "sens", "opposé"],
        question: "Combien font 5 − (−3) ?",
        choices: [
          c("8", true, "Soustraire −3 déplace de trois pas vers la droite depuis 5 : la réponse est 8."),
          c("2", false, "Ce résultat soustrait la taille 3 au lieu d'inverser son sens. Soustraire un négatif déplace vers la droite."),
          c("−8", false, "Ce résultat part vers la gauche depuis 5 et donne le mauvais signe. Retirer un déplacement vers la gauche envoie vers la droite."),
          c("−2", false, "Ce résultat soustrait la taille et inverse dans le mauvais sens. Pars de 5 et avance de 3 vers la droite."),
        ],
        why: "Soustraire un négatif, c'est ajouter sa taille positive : 5 − (−3) = 5 + 3 = 8.",
        rule: "Sur la droite graduée, additionner déplace vers la droite, soustraire déplace vers la gauche et soustraire un négatif déplace vers la droite.",
        formula: {
          notation:
            "5 − (−3) = 5 + 3 = 8\nvérification : 8 + (−3) = 5\n3 − (−6) = 3 + 6 = 9\n−4 + 7 = 3",
          meaning:
            "Retirer un déplacement vers la gauche l'inverse en déplacement vers la droite. Réécrire le double signe comme une addition rend le sens clair.",
          example:
            "Partir de 5 et annuler un déplacement de 3 vers la gauche mène à 8. Ajouter le négatif redonne 8 + (−3) = 5, le point de départ.",
        },
        quickGo: q("Calcule 3 − 8.", [
          c("−5", true, "Pars de 3 et déplace-toi de 8 places vers la gauche. Le trajet passe par zéro et arrive à −5."),
          c("5", false, "Ce résultat soustrait le petit du grand. Pars de 3 et va vers la gauche : la réponse est négative."),
          c("−11", false, "Ce résultat additionne les tailles en gardant un signe négatif. La soustraction déplace de 5 places vers la gauche depuis 3 jusqu'à −5."),
          c("11", false, "Ce résultat additionne 3 et 8. La soustraction déplace vers la gauche depuis 3 et donne −5."),
        ]),
      },
      {
        heading: "Deux négatifs donnent un positif",
        paragraphs: [
          "Chaque facteur négatif inverse le signe d'un produit. Un inversement rend le produit négatif, et deux inversements s'annulent pour donner un positif. Ainsi (−2) × (−3) = 6. La division suit la même règle, car diviser revient à chercher quel nombre multiplié par le diviseur donne le résultat. Un positif divisé par un négatif est négatif, et un négatif divisé par un négatif est positif.",
          "Une régularité montre pourquoi la règle des signes s'impose. Garde le deuxième facteur à −3 et baisse le premier facteur de 1 à chaque étape : 3 × (−3) = −9, 2 × (−3) = −6, 1 × (−3) = −3, 0 × (−3) = 0. Le produit augmente de 3 à chaque pas. En continuant, on obtient (−1) × (−3) = 3 et (−2) × (−3) = 6.",
        ],
        keyTerms: ["facteur", "produit", "règle des signes"],
        question: "Combien font (−2) × (−3) ?",
        choices: [
          c("6", true, "Les deux facteurs sont négatifs. Deux inversements de signe donnent un produit positif, et 2 × 3 = 6."),
          c("−6", false, "Un seul facteur négatif donnerait −6. Avec deux facteurs négatifs, les signes s'annulent."),
          c("−5", false, "Ce résultat soustrait les tailles. La multiplication utilise 2 et 3, dont le produit est 6, et deux négatifs donnent un positif."),
          c("1", false, "Ce résultat additionne les nombres au lieu de les multiplier. Le produit est 2 × 3 avec un signe positif."),
        ],
        why: "Deux facteurs négatifs inversent le signe deux fois, ce qui ramène au positif, et les tailles 2 et 3 donnent six.",
        rule: "Chaque facteur négatif inverse le signe : deux facteurs négatifs donnent donc un produit ou un quotient positif.",
        formula: {
          notation:
            "3 × (−3) = −9\n2 × (−3) = −6\n1 × (−3) = −3\n0 × (−3) = 0\n(−1) × (−3) = 3\n(−2) × (−3) = 6",
          meaning:
            "En gardant un facteur fixe et en baissant l'autre de 1, le produit augmente de la taille du facteur fixe. La régularité impose qu'un négatif fois un négatif donne un positif.",
          example:
            "Deux facteurs négatifs donnent un produit positif : (−2) × (−3) = 6. Avec un seul facteur négatif, (−5) × 3 = −15.",
        },
        quickGo: q("Calcule (−4) × 5.", [
          c("−20", true, "Il y a un seul facteur négatif : le produit est négatif. Quatre fois cinq font 20, donc −20."),
          c("20", false, "Ce résultat ignore le signe négatif. Un seul facteur négatif rend le produit négatif."),
          c("−9", false, "Ce résultat additionne les tailles avec un signe négatif. La multiplication multiplie 4 par 5 ; elle n'additionne pas 4 et 5."),
          c("9", false, "Ce résultat additionne 4 et 5. L'opération est une multiplication et un facteur est négatif."),
        ]),
      },
      {
        heading: "Une fraction peut aussi se trouver sous zéro",
        paragraphs: [
          "Une fraction négative se place à gauche de zéro sur la même droite graduée. Moins trois quarts et moins deux tiers sont tous deux négatifs : réécris-les avec un dénominateur commun pour comparer : −3/4 = −9/12 et −2/3 = −8/12. Comme −9/12 est plus à gauche, −3/4 est plus petit.",
          "Les quatre opérations suivent les mêmes règles de signe que pour les entiers. Pour additionner ou soustraire des fractions, cherche d'abord un dénominateur commun. Décide du signe d'une multiplication ou d'une division avant de travailler avec les tailles, et divise par une fraction en multipliant par son inverse. Dans (−2/3) × (−1/2), les deux négatifs donnent un produit positif, et les numérateurs et dénominateurs se multiplient pour donner 1/3.",
        ],
        keyTerms: ["dénominateur commun", "inverse", "numérateur"],
        question: "Quel nombre est le plus petit : −3/4 ou −2/3 ?",
        choices: [
          c("−3/4", true, "En douzièmes, −3/4 = −9/12 et −2/3 = −8/12. −9/12 est plus à gauche : −3/4 est donc plus petit."),
          c("−2/3", false, "−2/3 est plus proche de zéro que −3/4. Du côté négatif, être plus proche de zéro signifie être plus grand."),
          c("Ils sont égaux", false, "Leurs tailles diffèrent : 3/4 = 9/12 est plus grand que 8/12 = 2/3, et les deux sont négatifs."),
          c("On ne peut pas décider", false, "Utilise un dénominateur commun de 12 : −9/12 est plus petit que −8/12."),
        ],
        why: "Avec un dénominateur commun, −9/12 se trouve plus à gauche que −8/12 : −3/4 est donc plus petit.",
        rule: "Les fractions négatives suivent le même ordre sur la droite graduée et les mêmes règles de signe que les entiers ; cherche un dénominateur commun avant de comparer ou d'additionner.",
        formula: {
          notation:
            "−3/4 = −9/12, −2/3 = −8/12\n−9/12 < −8/12, donc −3/4 < −2/3\n−2/3 + 1/4 = −8/12 + 3/12 = −5/12\n−3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8",
          meaning:
            "Un dénominateur commun donne des morceaux de même taille. Pour multiplier et diviser, décide d'abord du signe, puis travaille avec les tailles et l'inverse.",
          example:
            "−3/4 divisé par 2/5 comporte une seule valeur négative : la réponse est donc négative. Multiplier par l'inverse 5/2 donne 15/8, donc la réponse est −15/8.",
        },
        quickGo: q("Calcule −1/2 + 3/4.", [
          c("1/4", true, "Réécris −1/2 en −2/4. Alors −2/4 + 3/4 = 1/4."),
          c("−1/4", false, "Vérifie les signes : −2 + 3 = 1, la somme est donc positive et non négative."),
          c("1/2", false, "Ce résultat remplace −1/2 par −1/4 avant d'additionner, ce qui change sa valeur. Utilise −2/4."),
          c("5/4", false, "Ce résultat additionne les tailles au lieu des numérateurs signés. Les numérateurs sont −2 et 3, dont la somme vaut 1."),
        ]),
      },
    ],
    summary: [
      "Sais-tu ranger des nombres négatifs sur une droite graduée ?",
      "Sais-tu additionner un nombre positif et un nombre négatif en traversant zéro ?",
      "Sais-tu soustraire un négatif et expliquer pourquoi cela déplace vers la droite ?",
      "Sais-tu appliquer les règles de signe aux produits ?",
      "Sais-tu appliquer les règles de signe aux quotients ?",
      "Sais-tu comparer et calculer avec des fractions négatives ?",
    ],
  },
  fractions: {
    hook:
      "Deux amis commandent une pizza de même taille. L'un la coupe en quatre parts égales et en mange une. L'autre la coupe en huit parts égales et en mange une. Tous deux ont mangé une part. Ont-ils mangé la même quantité de pizza ?",
    why:
      "Une fraction remplit deux rôles avec deux nombres. Le nombre du bas fixe la taille de chaque morceau ; le nombre du haut compte combien de morceaux tu as. Échanger ces rôles cause la plupart des erreurs sur les fractions. Voir aussi les fractions comme des points sur une droite graduée les relie aux décimaux et aux pourcentages.",
    sections: [
      {
        heading: "Une fraction compte des morceaux de même taille",
        paragraphs: [
          "Une fraction s'écrit avec deux nombres entiers séparés par une barre. Le dénominateur est le nombre du bas : il indique en combien de morceaux égaux un tout a été coupé. Le numérateur est le nombre du haut : il compte combien de ces morceaux tu prends. Dans 3/8, le tout est coupé en huit morceaux égaux et tu en prends trois.",
          "Une fraction unitaire a un numérateur égal à 1, comme 1/5 ou 1/8. Le dénominateur fixe la taille d'un morceau : un dénominateur plus grand rend chaque morceau plus petit. Couper un gâteau en cinq parts donne des parts plus grandes que le couper en huit. Chaque part diminue quand le même tout est partagé en plus de morceaux.",
        ],
        keyTerms: ["numérateur", "dénominateur", "fraction unitaire"],
        question: "Une pizza est coupée en 8 parts égales et tu en manges 3. Quelle fraction de la pizza as-tu mangée ?",
        choices: [
          c("3/8", true, "Le dénominateur 8 compte les parts égales du tout, et le numérateur 3 compte les parts mangées."),
          c("8/3", false, "Cela inverse les rôles : huit est le nombre de parts égales du tout, pas le nombre mangé."),
          c("3/5", false, "Le bas doit compter les 8 parts égales, pas les 5 parts restantes."),
          c("5/8", false, "Cela compte les 5 parts que tu n'as pas mangées. Le numérateur doit compter les 3 parts mangées."),
        ],
        why: "Le dénominateur compte toutes les parts égales du tout et le numérateur compte les parts prises.",
        rule: "Une fraction nomme un nombre de morceaux égaux : le dénominateur fixe la taille du morceau et le numérateur compte les morceaux.",
        formula: {
          notation: "3/8 : numérateur 3, dénominateur 8\n1/8 est une fraction unitaire\n1/5 > 1/8",
          meaning:
            "Le tout est coupé en huit huitièmes égaux et on en prend trois. Un cinquième est plus grand qu'un huitième, car les cinquièmes sont des morceaux plus grands.",
          example:
            "1/5 est un morceau d'un tout coupé en 5 parts. 1/8 est un morceau du même tout coupé en 8 parts : 1/5 est donc plus grand.",
        },
        quickGo: q("Quel morceau est le plus grand : un quart ou un sixième ?", [
          c("Un quart", true, "Les quarts sont de plus grands morceaux que les sixièmes, car le même tout est coupé en moins de parts."),
          c("Un sixième", false, "Le dénominateur 6 est plus grand : chaque sixième est donc plus petit qu'un quart. Un dénominateur plus grand donne des morceaux plus petits."),
          c("Ils sont égaux", false, "Un quart vaut 3/12 et un sixième vaut 2/12 : ils ne sont pas égaux."),
          c("On ne peut pas décider", false, "Les deux sont des fractions unitaires : comparer les dénominateurs suffit. 4 < 6 signifie que les quarts sont plus grands."),
        ]),
      },
      {
        heading: "Une même quantité, plusieurs noms",
        paragraphs: [
          "Multiplier le numérateur et le dénominateur par le même nombre non nul donne une fraction égale. Les morceaux deviennent plus petits et plus nombreux, donc la quantité totale reste la même. Multiplier 2/3 en haut et en bas par 5 donne 10/15 : tu as renommé les morceaux sans changer la valeur.",
          "Pour comparer des fractions de dénominateurs différents, réécris-les avec un dénominateur commun. Les tiers et les quarts deviennent tous deux des douzièmes : 2/3 = 8/12 et 3/4 = 9/12, donc 3/4 est plus grand. Pour simplifier une fraction, divise le haut et le bas par un facteur commun jusqu'à ce qu'aucun facteur supérieur à 1 ne reste. Diviser 12/18 par 6 donne 2/3. Quand aucun facteur commun supérieur à 1 ne reste, on dit que c'est une fraction irréductible.",
        ],
        keyTerms: ["fraction égale", "dénominateur commun", "simplifier", "fraction irréductible"],
        question: "Quelle fraction est égale à 2/3 ?",
        choices: [
          c("4/6", true, "Multiplier le numérateur 2 et le dénominateur 3 par 2 donne 4/6, la même quantité."),
          c("4/5", false, "Le numérateur a été doublé, mais le dénominateur a augmenté de 2 au lieu d'être doublé."),
          c("2/6", false, "Seul le dénominateur a été multiplié par 2 : cette fraction vaut la moitié de 2/3."),
          c("3/4", false, "3/4 est plus grand que 2/3. Ce n'est pas égal : 2/3 = 8/12 et 3/4 = 9/12."),
        ],
        why: "Multiplier le haut et le bas par le même nombre garde la fraction égale.",
        rule: "Multiplier ou diviser le numérateur et le dénominateur par le même nombre non nul renomme une fraction sans changer sa valeur.",
        formula: {
          notation:
            "2/3 = (2 × 5)/(3 × 5) = 10/15\n3/4 = 9/12 et 2/3 = 8/12\ndonc 3/4 > 2/3\n12/18 = (12 ÷ 6)/(18 ÷ 6) = 2/3",
          meaning:
            "La première ligne fabrique une fraction égale. Les lignes suivantes utilisent un dénominateur commun de 12 pour comparer. La dernière simplifie par le facteur commun 6.",
          example:
            "Des morceaux égaux rendent les comptes comparables. Neuf douzièmes dépasse huit douzièmes d'un douzième : trois quarts est donc plus grand que deux tiers.",
        },
        quickGo: q("Quel nombre est le plus grand : 3/5 ou 5/8 ?", [
          c("5/8", true, "En quarantièmes, 3/5 = 24/40 et 5/8 = 25/40. Vingt-cinq quarantièmes est le plus grand."),
          c("3/5", false, "Il paraît plus grand seulement parce que son dénominateur 5 est plus petit. En quarantièmes, il vaut 24/40 contre 25/40."),
          c("Ils sont égaux", false, "Les fractions diffèrent de 1/40 : 5/8 = 25/40 et 3/5 = 24/40."),
          c("On ne peut pas comparer", false, "Deux fractions quelconques se comparent après les avoir réécrites avec un dénominateur commun."),
        ]),
      },
      {
        heading: "Une fraction est un seul nombre sur une droite",
        paragraphs: [
          "Chaque fraction occupe un point sur la droite graduée. Le point 3/4 se situe entre 0 et 1, plus près de 1. Une fraction dont le numérateur est supérieur au dénominateur est une fraction impropre. Sept quarts est impropre et se place au-delà de 1. L'écrire comme un tout et trois quarts donne un nombre fractionnaire.",
          "Pour tester une fraction par rapport à un demi, double le numérateur et compare le résultat au dénominateur. Pour 3/8, le double de 3 vaut 6, inférieur à 8 : 3/8 est donc sous un demi. Cela marche quand le dénominateur est positif et donne une vérification rapide avant de convertir des fractions pour les comparer.",
        ],
        keyTerms: ["fraction impropre", "nombre fractionnaire", "droite graduée"],
        question: "Quel nombre fractionnaire est égal à 7/4 ?",
        choices: [
          c("1 3/4", true, "7/4, c'est 4/4 et 3/4 : un tout et trois quarts."),
          c("3 1/4", false, "Cela vaudrait 13/4. Le tout et la partie fractionnaire sont inversés."),
          c("7 1/4", false, "Cela vaudrait 29/4. Sept est le numérateur de la fraction impropre, pas le nombre de touts."),
          c("4 3/4", false, "Cela vaudrait 19/4. Quatre est le dénominateur : chaque morceau est un quart."),
        ],
        why: "Sept quarts se regroupent en un groupe de quatre quarts et trois quarts restants.",
        rule: "Une fraction impropre et un nombre fractionnaire nomment le même point sur la droite graduée, et une fraction est sous un demi quand le double de son numérateur est inférieur à son dénominateur.",
        formula: {
          notation:
            "7/4 = 4/4 + 3/4 = 1 3/4\n3/8 : 2 × 3 = 6 < 8, donc 3/8 < 1/2\n5/8 : 2 × 5 = 10 > 8, donc 5/8 > 1/2",
          meaning:
            "Regrouper les quarts transforme la fraction impropre en nombre fractionnaire. Doubler le numérateur donne une comparaison rapide avec un demi.",
          example:
            "Sept quarts, c'est un tout complet de quatre quarts plus trois quarts : un et trois quarts sur la droite graduée.",
        },
        quickGo: q("5/12 est-il plus grand ou plus petit qu'un demi ?", [
          c("Plus petit qu'un demi", true, "Double le numérateur : 2 × 5 = 10, inférieur à 12, donc 5/12 est sous un demi."),
          c("Plus grand qu'un demi", false, "Il faudrait que le double de 5 dépasse 12. Dix est inférieur à douze."),
          c("Égal à un demi", false, "La moitié de 12 vaut 6, et 5/12 vaut un douzième de moins que 6/12."),
          c("On ne peut pas le comparer à un demi", false, "Doubler le numérateur compare directement toute fraction positive à un demi."),
        ]),
      },
      {
        heading: "Décimaux et pourcentages nomment le même nombre",
        paragraphs: [
          "Une fraction, un décimal et un pourcentage sont trois écritures d'une même valeur. Trois quarts, 0,75 et 75 % occupent le même point. La virgule sépare la colonne des unités de celle des dixièmes. Convertir une fraction en décimal revient à diviser le numérateur par le dénominateur.",
          "Un pourcentage est une part pour 100 : convertir un décimal en pourcentage multiplie donc par 100. Changer l'écriture ne change jamais la quantité. Voir la même valeur sous les trois formes facilite les questions de pourcentage, car le décimal est souvent le plus rapide à calculer.",
        ],
        keyTerms: ["décimal", "pourcentage", "virgule"],
        question: "Quel couple montre la même valeur que 3/4 ?",
        choices: [
          c("0,75 et 75 %", true, "Trois divisé par quatre donne 0,75, et multiplier 0,75 par 100 donne 75 %."),
          c("0,34 et 34 %", false, "Cela traite les chiffres de 3 et 4 comme un décimal. Divise 3 par 4 pour obtenir 0,75."),
          c("0,75 et 34 %", false, "0,75 est juste, mais 0,75 en pourcentage vaut 75 %, pas 34 %."),
          c("7,5 et 75 %", false, "La virgule est une place trop à droite. Trois quarts est inférieur à un."),
        ],
        why: "Divise le numérateur par le dénominateur pour le décimal, puis multiplie par 100 pour le pourcentage.",
        rule: "Une fraction, un décimal et un pourcentage peuvent nommer le même nombre : divise pour le décimal et multiplie par 100 pour le pourcentage.",
        formula: {
          notation: "3/4 = 3 ÷ 4 = 0,75\n0,75 × 100 = 75 %\n1/5 = 0,20 = 20 %",
          meaning:
            "Diviser le numérateur par le dénominateur donne le décimal. Un pourcentage est ce décimal multiplié par 100.",
          example:
            "Trois quarts s'écrit 0,75. Multiplie par 100 et tu obtiens soixante-quinze pour cent. La valeur n'a pas changé.",
        },
        quickGo: q("Écris 0,6 en pourcentage.", [
          c("60 %", true, "Multiplie 0,6 par 100 pour obtenir 60 %. Un pourcentage compte les centièmes : 0,6 vaut soixante centièmes."),
          c("6 %", false, "Ce résultat a multiplié par 10 au lieu de 100. Six pour cent vaut 0,06, dix fois moins."),
          c("0,6 %", false, "Cela vaut 0,006 en décimal. Passer d'un décimal à un pourcentage multiplie par 100."),
          c("600 %", false, "Ce résultat a multiplié par 1 000. Six cents pour cent vaut 6, pas 0,6."),
        ]),
      },
    ],
    summary: [
      "Sais-tu nommer le numérateur et le dénominateur et dire ce que chacun compte ?",
      "Sais-tu fabriquer une fraction égale et comparer deux fractions avec un dénominateur commun ?",
      "Sais-tu passer d'une fraction impropre à un nombre fractionnaire et à un point de la droite graduée ?",
      "Sais-tu écrire une même valeur comme fraction, décimal et pourcentage ?",
    ],
  },
};
