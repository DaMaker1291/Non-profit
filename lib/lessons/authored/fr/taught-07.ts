import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const FRENCH_TAUGHT_07: Record<string, TaughtLesson> = {
  "linear-equations": {
    hook:
      "Maya achète trois cahiers et un stylo à 5 £ et paie 20 £ en tout. Appelons x le prix d'un cahier en livres. Le total donne l'équation 3x + 5 = 20. Résoudre une équation, c'est trouver la valeur de x qui garde les deux membres égaux. Quelles opérations défont les deux étapes qui ont construit le membre de gauche ?",
    why:
      "Une équation affirme que deux membres ont la même valeur, comme une balance équilibrée. Modifier un seul membre casse cette affirmation. Pour résoudre, isole l'inconnue en appliquant la même opération inverse aux deux membres, en défaisant les étapes dans l'ordre inverse. La substitution dans l'équation de départ vérifie le résultat.",
    sections: [
      {
        heading: "Une équation est une balance, et chaque geste doit la garder équilibrée",
        paragraphs: [
          "Une expression comme 3x + 5 n'a pas de signe égal. Elle est construite à partir de x en multipliant par 3 puis en ajoutant 5. Une équation comme 3x + 5 = 20 affirme que le résultat vaut 20. Pour résoudre, défais les étapes dans l'ordre inverse avec l'opération inverse. Soustrais 5 aux deux membres, puis divise les deux membres par 3.",
          "Chaque opération doit porter sur les deux membres entiers pour que l'égalité reste vraie. Ajouter 7 aux deux membres de 4x − 7 = 17 donne 4x = 24, puis diviser les deux membres par 4 donne x = 6. Diviser par zéro n'est jamais permis. Écrire l'opération sur les deux membres fait de chaque étape une raison qui garde l'équilibre, et non un symbole qui saute par-dessus le signe égal.",
        ],
        keyTerms: ["équation", "expression", "inverse", "équilibre"],
        question: "Quelle est la première étape pour résoudre 3x + 5 = 20 ?",
        choices: [
          c("Soustraire 5 aux deux membres", true, "Le 5 a été ajouté en dernier ; soustrais 5 aux deux membres pour obtenir 3x = 15."),
          c("Diviser seulement le membre de gauche par 3", false, "Diviser un seul membre casse l'équilibre. L'inverse de +5 est −5, appliqué aux deux membres."),
          c("Soustraire 3x aux deux membres", false, "Cela supprime le terme en x qu'il faut garder. Défais plutôt +5 puis ×3."),
          c("Ajouter 5 aux deux membres", false, "Ajouter 5 augmente le membre de gauche au lieu de défaire le +5 déjà présent."),
        ],
        why: "L'addition a eu lieu en dernier ; soustrais 5 aux deux membres avant de diviser par 3.",
        rule: "Une équation est une balance : applique la même opération inverse aux deux membres pour les garder égaux.",
        formula: {
          notation:
            "3x + 5 = 20\nsoustrais 5 : 3x = 15\ndivise par 3 : x = 5\nvérification : 3(5) + 5 = 20\n4x − 7 = 17 → 4x = 24 → x = 6",
          meaning:
            "Chaque étape applique une opération inverse aux deux membres. Le signe égal reste vrai à chaque ligne.",
          example:
            "Pour 4x − 7 = 17, ajoute 7 aux deux membres pour obtenir 4x = 24, puis divise les deux membres par 4 pour obtenir x = 6.",
        },
        quickGo: q("Résous 4x + 3 = 31.", [
          c("x = 7", true, "Soustrais 3 aux deux membres : 4x = 28. Divise par 4 : x = 7."),
          c("x = 28", false, "Tu t'arrêtes à 4x = 28. x a encore pour coefficient 4 ; divise par 4 pour obtenir 7."),
          c("x = 8", false, "Vérifie : 4 × 8 + 3 = 35, pas 31. 4x = 28 donne x = 7."),
          c("x = 6", false, "Vérifie : 4 × 6 + 3 = 27, pas 31. La solution est 7."),
        ], "Soustrais 3, puis divise par 4 : x = 7."),
      },
      {
        heading: "Défais les opérations dans l'ordre inverse",
        paragraphs: [
          "L'ordre compte quand on défait des opérations. Dans 2x + 9 = 21, x a été multiplié par 2 puis 9 a été ajouté. Pour défaire dans l'ordre inverse, soustrais 9 d'abord car l'addition est venue en dernier : 2x = 12. Divise ensuite par 2 pour obtenir x = 6. Diviser par 2 d'abord garde aussi l'équilibre, mais laisse x + 4,5 = 10,5 et demande une étape de plus.",
          "Chaque étape utilise une opération inverse et garde l'équilibre entre les deux membres. Un coefficient est le nombre devant x. Dans 5 − 2x = 11, le terme en x est soustrait ; ajouter 2x aux deux membres est donc un premier geste propre : 5 = 11 + 2x. Soustrais 11 pour obtenir −6 = 2x, puis divise par 2 pour obtenir x = −3. Plusieurs méthodes peuvent fonctionner, mais chacune doit garder l'équilibre et finir avec l'inconnue seule.",
        ],
        keyTerms: ["coefficient", "opération inverse", "ordre inverse"],
        question: "Résous 5 − 2x = 11.",
        choices: [
          c("x = −3", true, "Ajoute 2x aux deux membres : 5 = 11 + 2x. Soustrais 11 : −6 = 2x. Divise par 2 : x = −3."),
          c("x = 3", false, "Vérifie : 5 − 2 × 3 = −1, pas 11. La solution est négative."),
          c("x = −8", false, "Vérifie : 5 − 2 × (−8) = 21, pas 11. −8 vient d'une erreur de signe."),
          c("x = 8", false, "Vérifie : 5 − 2 × 8 = −11. Le signe et la valeur sont faux tous les deux."),
        ],
        why: "Ajouter 2x rend le terme en x positif ; soustraire 11 puis diviser par 2 donne x = −3.",
        rule: "Défais les opérations dans l'ordre inverse en appliquant des opérations inverses aux deux membres.",
        formula: {
          notation:
            "5 − 2x = 11\najoute 2x : 5 = 11 + 2x\nsoustrais 11 : −6 = 2x\ndivise par 2 : x = −3\nvérification : 5 − 2(−3) = 11\n2x + 9 = 21 → 2x = 12 → x = 6",
          meaning:
            "Ajouter 2x aux deux membres rend le terme en x positif. Les opérations se défont ensuite dans l'ordre inverse.",
          example:
            "Pour 2x + 9 = 21, soustrais d'abord 9 pour obtenir 2x = 12, puis divise par 2 pour obtenir x = 6.",
        },
        quickGo: q("Résous 7 − 3x = 4.", [
          c("x = 1", true, "Ajoute 3x : 7 = 4 + 3x. Soustrais 4 : 3 = 3x. Divise par 3 : x = 1."),
          c("x = 3", false, "Tu t'arrêtes à 3 = 3x et tu lis x = 3. Divise les deux membres par 3 pour obtenir x = 1."),
          c("x = −1", false, "Vérifie : 7 − 3(−1) = 10, pas 4. La solution est positive."),
          c("x = 11/3", false, "Cela ajoute 7 + 4 au lieu de soustraire. L'étape est 7 − 4 = 3, donc 3 = 3x et x = 1."),
        ], "Ajoute 3x, soustrais 4, puis divise par 3 : x = 1."),
      },
      {
        heading: "Inconnues dans les deux membres : regroupe d'abord les termes en x",
        paragraphs: [
          "Quand x apparaît dans les deux membres, il faut regrouper les termes en x d'un côté et les nombres de l'autre. Dans 5x + 3 = 2x + 18, soustrais 2x aux deux membres pour obtenir 3x + 3 = 18. Soustrais ensuite 3 pour obtenir 3x = 15, puis divise par 3 pour obtenir x = 5. Soustraire le plus petit terme en x laisse en général un coefficient positif, plus facile à manipuler.",
          "Une parenthèse ajoute une étape, pas une nouvelle règle. Dans 3(x + 2) = 15, tu peux développer en 3x + 6 = 15 puis résoudre, ou diviser d'abord les deux membres par 3 pour obtenir x + 2 = 5. Les deux méthodes sont correctes. Choisis celle qui simplifie les nombres, puis remplace la réponse dans l'équation de départ pour vérifier.",
        ],
        keyTerms: ["terme en x", "regrouper", "parenthèse"],
        question: "Résous 5x + 3 = 2x + 18.",
        choices: [
          c("x = 5", true, "Soustrais 2x : 3x + 3 = 18. Soustrais 3 : 3x = 15. Divise par 3 : x = 5."),
          c("x = 15", false, "Tu t'arrêtes à 3x = 15. x a encore pour coefficient 3 ; divise par 3 pour obtenir 5."),
          c("x = 3", false, "Vérifie : 5 × 3 + 3 = 18 et 2 × 3 + 18 = 24. Les deux membres ne sont pas égaux."),
          c("x = 7", false, "Vérifie : 5 × 7 + 3 = 38 et 2 × 7 + 18 = 32. Les deux membres ne sont pas égaux."),
        ],
        why: "Soustraire 2x regroupe les termes en x ; soustraire 3 puis diviser par 3 donne x = 5.",
        rule: "Regroupe les termes en x d'un côté et les nombres de l'autre, puis défais les opérations restantes.",
        formula: {
          notation:
            "5x + 3 = 2x + 18\nsoustrais 2x : 3x + 3 = 18\nsoustrais 3 : 3x = 15\ndivise par 3 : x = 5\nvérification : 5(5) + 3 = 2(5) + 18 = 28\n7x − 4 = 3x + 12 → 4x = 16 → x = 4",
          meaning:
            "Une opération porte sur tout le membre : soustraire 2x l'enlève à droite et regroupe les termes en x à gauche.",
          example:
            "Pour 7x − 4 = 3x + 12, soustrais 3x pour obtenir 4x − 4 = 12, ajoute 4 pour obtenir 4x = 16, puis divise par 4 pour obtenir x = 4.",
        },
        quickGo: q("Résous 8x + 1 = 3x + 31.", [
          c("x = 6", true, "Soustrais 3x : 5x + 1 = 31. Soustrais 1 : 5x = 30. Divise par 5 : x = 6."),
          c("x = 30", false, "Tu t'arrêtes à 5x = 30. Divise les deux membres par 5 pour obtenir x = 6."),
          c("x = 5", false, "Vérifie : 8 × 5 + 1 = 41 et 3 × 5 + 31 = 46. Les deux membres ne sont pas égaux."),
          c("x = 7", false, "Vérifie : 8 × 7 + 1 = 57 et 3 × 7 + 31 = 52. Les deux membres ne sont pas égaux."),
        ], "Soustrais 3x, puis 1, puis divise par 5 : x = 6."),
      },
      {
        heading: "Remplace la réponse : la vérification fait partie de la solution",
        paragraphs: [
          "Une solution est une valeur qui rend l'équation de départ vraie. Substituer signifie remettre cette valeur dans l'équation de départ à la place de la lettre. Pour x = 5 dans 3x + 5 = 20, le membre de gauche vaut 3 × 5 + 5 = 20, ce qui correspond au membre de droite. La vérification attrape les erreurs de signe, de calcul et de regroupement.",
          "La vérification explique aussi pourquoi « passe de l'autre côté et change de signe » est incomplet. Ce raccourci fonctionne pour un terme ajouté ou soustrait, mais il n'explique ni la multiplication, ni la division, ni les parenthèses. Nomme l'opération inverse et applique-la aux deux membres. Le même raisonnement vaut alors pour toutes les équations, et la substitution finale prouve que la réponse satisfait celle de départ.",
        ],
        keyTerms: ["solution", "substitution", "opération inverse"],
        question: "Quelle valeur est solution de 3x + 5 = 20 ?",
        choices: [
          c("x = 5", true, "Remplace : 3 × 5 + 5 = 20, ce qui correspond au membre de droite."),
          c("x = 3", false, "Remplace : 3 × 3 + 5 = 14, pas 20."),
          c("x = 15", false, "15 est 3x après avoir soustrait 5, pas x. Divise par 3 pour obtenir 5."),
          c("x = 20", false, "Remplace : 3 × 20 + 5 = 65, pas 20."),
        ],
        why: "En remplaçant x par 5, le membre de gauche vaut 20, comme le membre de droite.",
        rule: "Une solution rend l'équation de départ vraie ; remplace-la dans l'équation de départ pour vérifier.",
        formula: {
          notation:
            "3x + 5 = 20\nx = 5 → 3(5) + 5 = 20 ✓\nfaux x = 3 → 3(3) + 5 = 14 ✗\n7x − 2 = 19 → x = 3 vérification : 7(3) − 2 = 19",
          meaning:
            "Remplacer la valeur candidate dans l'équation de départ vérifie les deux membres. Un écart signifie que la valeur n'est pas solution.",
          example:
            "Pour 7x − 2 = 19, la résolution donne x = 3, et la substitution donne 7 × 3 − 2 = 19, ce qui correspond.",
        },
        quickGo: q("Quelle substitution montre que x = 6 vérifie 4x − 7 = 17 ?", [
          c("4(6) − 7 = 24 − 7 = 17", true, "Remplacer x par 6 donne 24 − 7 = 17, ce qui correspond au membre de droite."),
          c("4(6) − 7 = 24", false, "Tu t'arrêtes après la multiplication sans soustraire 7. Le membre de gauche vaut 17."),
          c("6(4) + 7 = 31", false, "Cela ajoute 7 au lieu de le soustraire ; ce n'est pas l'équation écrite."),
          c("4 + 6 − 7 = 3", false, "Cela ajoute 4 et 6 au lieu de les multiplier. 4x signifie 4 × x."),
        ], "Remplace x par 6 : 4 × 6 − 7 = 24 − 7 = 17."),
      },
    ],
    summary: [
      "Peux-tu expliquer pourquoi la même opération s'applique aux deux membres d'une équation ?",
      "Peux-tu défaire les opérations dans l'ordre inverse pour résoudre une équation ?",
      "Peux-tu regrouper les inconnues dans les deux membres et gérer les parenthèses ?",
      "Peux-tu remplacer la réponse pour la vérifier ?",
    ],
  },
  coordinates: {
    hook:
      "Une ville est dessinée sur une grille. La gare est au centre. Un ami t'envoie « rendez-vous en (3 ; 2) » et un autre envoie « (2 ; 3) ». Est-ce le même endroit ?",
    why:
      "Une grille transforme un couple de nombres en un lieu et une équation en un ensemble de lieux. Les coordonnées permettent de placer des points, de tester si un point appartient à une droite et de lire où deux droites se coupent.",
    sections: [
      {
        heading: "Un couple est un trajet : d'abord horizontalement, puis verticalement",
        paragraphs: [
          "Un couple de coordonnées (x ; y) est un trajet depuis l'origine (0 ; 0). Le premier nombre, x, donne le déplacement horizontal ; le second, y, donne le déplacement vertical. Ainsi, (3 ; −2) signifie trois places à droite et deux places en bas, tandis que (−3 ; 2) signifie trois places à gauche et deux en haut.",
          "Les deux axes partagent le plan en quatre quadrants. Les signes donnent la direction : x positif vers la droite, x négatif vers la gauche, y positif vers le haut et y négatif vers le bas. Une coordonnée nulle signifie aucun déplacement sur cet axe : (0 ; 3) est sur l'axe vertical et (4 ; 0) est sur l'axe horizontal. Échanger les deux nombres réfléchit le point par rapport à la droite y = x.",
        ],
        keyTerms: ["origine", "quadrant", "coordonnée"],
        question: "Quel point est à 3 places à gauche et 2 places en bas de l'origine ?",
        choices: [
          c("(−3 ; −2)", true, "À gauche, x est négatif : −3. En bas, y est négatif : −2. Le déplacement horizontal vient en premier."),
          c("(−2 ; −3)", false, "Cela échange les déplacements : 2 à gauche et 3 en bas. La coordonnée horizontale doit venir en premier."),
          c("(3 ; −2)", false, "Cela va vers la droite, pas vers la gauche. À gauche, x est négatif."),
          c("(−3 ; 2)", false, "Cela va vers le haut, pas vers le bas. En bas, y est négatif."),
        ],
        why: "À gauche, x est négatif ; en bas, y est négatif ; on écrit d'abord la coordonnée horizontale.",
        rule: "Un couple ordonné (x ; y) se déplace d'abord horizontalement puis verticalement depuis l'origine : l'ordre est l'adresse.",
        formula: {
          notation:
            "(3 ; −2) = 3 à droite, 2 en bas\n(−3 ; 2) = 3 à gauche, 2 en haut\n(0 ; −4) = 0 à l'horizontale, 4 en bas",
          meaning:
            "Le signe de chaque coordonnée donne sa direction depuis l'origine. Une coordonnée nulle signifie que le point reste sur l'autre axe.",
          example:
            "(3 ; −2) est dans le quadrant en bas à droite car x est positif et y négatif. (0 ; −4) est sur l'axe vertical car il n'y a aucun déplacement horizontal.",
        },
        quickGo: q("Quel point est sur l'axe des ordonnées ?", [
          c("(0 ; 5)", true, "Avec x = 0, il n'y a aucun déplacement horizontal : le point reste sur l'axe vertical des ordonnées, cinq places plus haut."),
          c("(5 ; 0)", false, "Avec y = 0, il n'y a aucun déplacement vertical : ce point est sur l'axe horizontal des abscisses."),
          c("(2 ; 5)", false, "Les deux coordonnées sont non nulles : ce point est dans le quadrant en haut à droite."),
          c("(−3 ; −5)", false, "Les deux coordonnées sont non nulles : ce point est dans le quadrant en bas à gauche."),
        ], "x = 0 signifie aucun déplacement horizontal ; le point est sur l'axe des ordonnées."),
      },
      {
        heading: "Une équation est une règle qui dit quels points appartiennent",
        paragraphs: [
          "Une équation comme y = 2x + 1 est une règle. Choisis un x, double-le et ajoute 1 pour obtenir le y correspondant. Un tableau de valeurs note les couples ; placer les points et les relier donne une droite car chaque pas de 1 en x ajoute la même quantité à y.",
          "Un point appartient à la droite seulement si ses coordonnées vérifient l'équation. Remplace le x par sa valeur et compare le résultat au y du point. L'intersection avec l'axe vertical s'obtient en posant x = 0 ; celle avec l'axe horizontal s'obtient en résolvant y = 0.",
        ],
        keyTerms: ["équation", "tableau de valeurs", "droite"],
        question: "Pour y = 2x + 1, que vaut y quand x = 2 ?",
        choices: [
          c("5", true, "Remplace x = 2 : 2 × 2 + 1 = 4 + 1 = 5."),
          c("4", false, "Cela double 2 et oublie d'ajouter 1. La règle est 2x + 1, ce qui donne 5."),
          c("3", false, "Cela ajoute 2 et 1 sans doubler 2. La règle dit 2 × 2 + 1 = 5."),
          c("6", false, "Cela ajoute 2 au lieu de 1 après avoir doublé. 2 × 2 + 1 = 5."),
        ],
        why: "Remplace x = 2 dans y = 2x + 1 pour obtenir y = 4 + 1 = 5.",
        rule: "Une équation est une règle pour les points de sa droite ; un point appartient seulement si ses coordonnées vérifient l'équation.",
        formula: {
          notation:
            "y = 2x + 1\nx = −1, 0, 1, 2\ny = −1, 1, 3, 5\ntest (2 ; 4) : 2(2) + 1 = 5 ≠ 4",
          meaning:
            "Remplacer chaque x donne le y associé et construit le tableau de valeurs. La même substitution teste si un point appartient à la droite.",
          example:
            "(2 ; 5) est sur y = 2x + 1 car 2(2) + 1 = 5. Le point (2 ; 4) est une unité sous la droite, et l'ordonnée à l'origine est (0 ; 1).",
        },
        quickGo: q("Est-ce que (3 ; 4) est sur la droite y = 2x − 1 ?", [
          c("Non, car 2(3) − 1 = 5, pas 4.", true, "Remplacer x = 3 donne y = 5 : le point (3 ; 4) est une unité sous la droite."),
          c("Oui, car 2(3) − 1 = 4.", false, "2 × 3 = 6 et 6 − 1 = 5, pas 4. Le point ne vérifie pas l'équation."),
          c("Oui, car x et y diffèrent de 1.", false, "La règle y = 2x − 1 n'est pas y = x + 1. La substitution donne 5, pas 4."),
          c("Non, car la règle donne y = 3 quand x = 3.", false, "La règle donne 2(3) − 1 = 5. (3 ; 4) n'est bien pas sur la droite, mais pas pour cette raison."),
        ], "Remplace x = 3 : 2(3) − 1 = 5, pas 4."),
      },
      {
        heading: "Les droites horizontales et verticales fixent une coordonnée",
        paragraphs: [
          "Une droite dont l'équation ne contient que y fixe la hauteur. Tout point de y = 3 a y = 3 quel que soit son x : c'est une droite horizontale. Une droite dont l'équation ne contient que x fixe la position horizontale : x = −2 est donc une droite verticale.",
          "Les axes suivent la même idée : l'axe horizontal des abscisses est y = 0 et l'axe vertical des ordonnées est x = 0 ; chaque axe est donc l'endroit où une coordonnée vaut toujours zéro. Une droite comme y = 2x passe par l'origine car x = 0 donne y = 0 ; y = 2x + 1 ne passe pas par l'origine et son ordonnée à l'origine est 1.",
        ],
        keyTerms: ["droite horizontale", "droite verticale", "axe"],
        question: "Quelle droite est verticale ?",
        choices: [
          c("x = 4", true, "Tout point de x = 4 a pour position horizontale 4 : la droite monte et descend droit."),
          c("y = 4", false, "Tout point de y = 4 a pour hauteur 4 : cette droite va de gauche à droite et elle est horizontale."),
          c("y = 2x", false, "Cette règle associe à chaque x son double : elle trace une droite inclinée qui passe par l'origine."),
          c("x + y = 0", false, "On peut la réécrire en y = −x : c'est une droite inclinée qui passe par l'origine, pas une droite verticale."),
        ],
        why: "Une droite avec x fixe et y libre est verticale : x = 4 est verticale.",
        rule: "Une équation qui fixe y donne une droite horizontale ; une équation qui fixe x donne une droite verticale.",
        formula: {
          notation:
            "y = 3 : (0 ; 3), (2 ; 3), (−1 ; 3)   horizontale\nx = −2 : (−2 ; 0), (−2 ; 3), (−2 ; −1)   verticale\ncroisement : (−2 ; 3)",
          meaning:
            "La coordonnée nommée dans l'équation est fixée et l'autre est libre. Un y fixé donne une droite horizontale ; un x fixé donne une droite verticale.",
          example:
            "La droite horizontale y = 3 et la droite verticale x = −2 se rencontrent en (−2 ; 3), le seul point qui a les deux valeurs fixées.",
        },
        quickGo: q("Où se rencontrent les droites y = −1 et x = 4 ?", [
          c("(4 ; −1)", true, "Tout point du croisement a x = 4 et y = −1 : le point est (4 ; −1)."),
          c("(−1 ; 4)", false, "Cela échange les coordonnées : x vaut 4 et y vaut −1, soit (4 ; −1)."),
          c("(4 ; 1)", false, "Cela utilise +1 au lieu de −1 pour y. La droite est y = −1."),
          c("(−4 ; 1)", false, "Cela change le signe des deux coordonnées. Les équations fixent x = 4 et y = −1."),
        ], "Le croisement vérifie x = 4 et y = −1 en même temps."),
      },
      {
        heading: "Un croisement est un couple qui vérifie les deux règles",
        paragraphs: [
          "Là où deux droites se coupent, le même point appartient aux deux : ses coordonnées vérifient les deux équations à la fois. Égalise les deux règles pour trouver l'intersection. Pour y = x + 3 et y = 2x + 1, x + 3 = 2x + 1 donne x = 2, puis y = 5. La substitution confirme que les deux règles donnent le même y.",
          "Ce croisement est la solution d'un système d'équations à deux inconnues, et le graphique est une image de cette réponse. Un graphique n'est honnête que si ses axes le sont : si les échelles horizontale et verticale diffèrent, la pente peut sembler trompeuse. Nomme les axes, vérifie les graduations et utilise la substitution pour trancher.",
        ],
        keyTerms: ["intersection", "système d'équations", "axes"],
        question: "Où se croisent les droites y = x + 3 et y = 2x + 1 ?",
        choices: [
          c("(2 ; 5)", true, "Au croisement, x + 3 = 2x + 1, donc x = 2. Les deux règles donnent alors y = 5."),
          c("(5 ; 2)", false, "Cela échange les coordonnées. Le croisement a x = 2 et y = 5."),
          c("(1 ; 4)", false, "Pour x = 1, la première règle donne 4 mais la seconde donne 3 : les droites ne se rencontrent pas."),
          c("(2 ; 4)", false, "Pour x = 2, les deux règles donnent 5 : le croisement est (2 ; 5), pas (2 ; 4)."),
        ],
        why: "Égalise les deux règles : x + 3 = 2x + 1 donne x = 2, puis y = 5.",
        rule: "Au point d'intersection de deux droites, les coordonnées vérifient les deux équations en même temps.",
        formula: {
          notation:
            "y = x + 3 et y = 2x + 1\nx + 3 = 2x + 1\nx = 2, y = 5\nvérification : 5 = 2 + 3 et 5 = 2(2) + 1",
          meaning:
            "Égaliser les expressions trouve le x pour lequel les deux droites partagent le même y. Remplacer dans les deux équations vérifie le croisement.",
          example:
            "Les droites y = x + 3 et y = 2x + 1 se rencontrent en (2 ; 5). Des échelles horizontale et verticale différentes peuvent faire paraître une droite plus raide, mais les coordonnées respectent les équations.",
        },
        quickGo: q("Où se croisent les droites y = x + 1 et y = 3x − 3 ?", [
          c("(2 ; 3)", true, "Égalise x + 1 = 3x − 3 : 4 = 2x, donc x = 2. Puis y = 2 + 1 = 3."),
          c("(3 ; 2)", false, "Cela échange les coordonnées. Pour x = 2, les deux règles donnent y = 3 : le croisement est (2 ; 3)."),
          c("(1 ; 2)", false, "Pour x = 1, la première règle donne 2 mais la seconde donne 0 : les droites ne se sont pas encore rencontrées."),
          c("(2 ; 1)", false, "Pour x = 2, les deux règles donnent 3, pas 1. Le croisement est (2 ; 3)."),
        ], "x + 1 = 3x − 3 donne x = 2 et y = 3."),
      },
    ],
    summary: [
      "Peux-tu placer un couple ordonné, nommer son quadrant et expliquer pourquoi l'ordre compte ?",
      "Peux-tu construire un tableau à partir d'une équation et tester si un point appartient à sa droite ?",
      "Peux-tu distinguer une droite horizontale d'une droite verticale à partir de son équation ?",
      "Peux-tu trouver où deux droites se coupent et vérifier le point dans les deux équations ?",
      "Peux-tu expliquer pourquoi des échelles différentes peuvent tromper et comment la substitution vérifie une affirmation ?",
    ],
  },
};
