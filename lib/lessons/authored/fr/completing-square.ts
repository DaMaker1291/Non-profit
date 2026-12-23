import type { AuthoredLesson } from "../../../lesson-contract";

// Version française provisoire — Batch 43. Aucun enseignant francophone natif
// n'a encore relu cette leçon. Les termes scolaires suivent les programmes
// français et les programmes africains francophones documentés dans
// reports/FRENCH_SOURCES.md.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "completing-square",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Mathématiques GCSE, algèbre : complétion du carré, sommet et résolution d'équations du second degré",
    level: "Étape clé 4, niveau supérieur",
    note:
      "Programme cité d'après le contenu officiel de mathématiques GCSE. Le modèle de patio, les exemples, les exercices, l'évaluation, le transfert et le rappel sont originaux et appartiennent à OpenMind. Aucun texte de programme, de manuel ou d'examen n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Compléter le carré d'une expression comme x² + bx + c. L'écrire sous la forme (x + p)² + q. Dire pourquoi la valeur ne change pas.",
      evidence:
        "Devant x² + 6x + 5, l'élève écrit (x + 3)² − 4, montre que 9 a été ajouté dans le carré et retranché à l'extérieur, et vérifie que les deux formes donnent 5 quand x vaut zéro.",
    },
    {
      statement:
        "Lire le sommet et le minimum ou le maximum à partir de la forme canonique. Le faire même quand le signe dans le carré est négatif.",
      evidence:
        "Pour (x − 4)² − 5, l'élève affirme que le minimum vaut −5 et qu'il est atteint pour x = 4, et explique qu'un carré ne peut pas être négatif.",
    },
    {
      statement:
        "Résoudre une équation du second degré en formant un carré parfait. Prendre les deux racines carrées. Vérifier la réponse par remplacement.",
      evidence:
        "Pour x² + 4x + 1 = 0, l'élève arrive à (x + 2)² = 3, écrit x = −2 + √3 ou x = −2 − √3, et remplace une racine dans l'équation de départ.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["quadratics", "algebra-expand"],
    check: [
      {
        id: "d1",
        question: "Développer (x + 3)². Garder le terme du milieu.",
        answer:
          "(x + 3)(x + 3) = x² + 3x + 3x + 9. C'est x² + 6x + 9. Les deux termes 3x sont les produits croisés. Les regrouper. Ne pas les supprimer.",
        targets: ["algebra-expand"],
      },
      {
        id: "d2",
        question:
          "Résoudre x² − 5x + 6 = 0 par factorisation. Cela signifie l'écrire avec deux facteurs. Dire ce que les deux réponses représentent sur un graphique.",
        answer:
          "Les facteurs sont (x − 2)(x − 3). Donc x = 2 ou x = 3. Ce sont les deux points où la courbe en U, la parabole, coupe l'axe des abscisses.",
        targets: ["quadratics"],
      },
    ],
  },

  introduction: {
    hook:
      "Un patio est un carré de x mètres sur x mètres. Deux bandes longent deux côtés. Chaque bande mesure 3 mètres de large. La nouvelle forme est presque un carré. Mais il manque un carré à l'angle. Les bandes ne se rejoignent pas là. Le coin manquant mesure 3 mètres sur 3 mètres. Jusqu'ici, l'aire vaut x² + 3x + 3x. C'est x² + 6x. Le coin manquant est le 9 qui terminerait le carré.",
    why:
      "Beaucoup de leçons présentent la complétion du carré comme une liste d'étapes. Prendre la moitié du coefficient. L'élever au carré. L'ajouter. Le retrancher. Un élève peut réciter la liste et utiliser quand même le mauvais nombre. Le patio donne aux étapes un rôle visible. La moitié de 6 est la largeur de chaque bande. Élever 3 au carré donne le coin manquant. Ajouter et retrancher le même 9 change l'écriture, pas la valeur. Une fois la forme comprise, le sommet et les racines en découlent.",
  },

  explanation: [
    {
      heading: "Un carré et deux bandes égales laissent un coin manquant",
      paragraphs: [
        "x² + 6x n'est pas un carré parfait. Un carré parfait est le produit d'une expression par elle-même. Le x² est un carré de côté x. Le 6x est deux bandes égales, chacune de 3x. Une bande longe chacun de deux côtés. Séparer 6 en 3 + 3 n'est pas une astuce. Les bandes sont égales parce que la première forme est un carré. Chaque bande prend donc la moitié du coefficient de x. La forme est un carré, deux bandes et un coin manquant. C'est pourquoi une seule parenthèse ne peut pas encore la décrire.",
        "Le coin manquant mesure 3 mètres sur 3 mètres. Son aire vaut 9. Ajouter ce coin donne x² + 6x + 9. C'est un carré de côté x + 3. Développer, c'est multiplier les facteurs. Développons (x + 3)² : on obtient x² + 3x + 3x + 9. Ce sont les mêmes quatre morceaux : le carré, les deux bandes et le coin. L'image et le développement décrivent un seul objet. Chacun vérifie l'autre. Le 6 a été divisé par deux parce qu'il y a deux bandes égales. Ce n'est pas parce que 6 serait un nombre pratique.",
      ],
    },
    {
      heading: "Ajouter le coin, puis le retirer",
      paragraphs: [
        "Parfois, la constante est déjà présente. Dans x² + 6x + 5, la constante vaut 5, pas 9. Une constante est un nombre sans x. Ajouter 9 pour former le carré parfait. Puis retrancher 9 tout de suite. L'écriture devient (x² + 6x + 9) − 9 + 5. Les deux changements s'annulent. La valeur reste la même pour tout x. L'expression est maintenant un carré parfait. Les nombres restants peuvent être regroupés.",
        "La réponse est (x + 3)² − 4. La parenthèse est le carré complété. Le −4 est ce qui reste. On retire le 9 ajouté et on ajoute le 5 d'origine. Le coefficient est le nombre devant x. La règle tient en une ligne. Prendre la moitié du coefficient de x. Élever cette moitié au carré. Mettre la moitié dans la parenthèse. Retrancher le carré à la constante. Pour x² + 6x + 5, la moitié vaut 3. Son carré vaut 9. Puis 5 − 9 = −4. La forme est (x + 3)² − 4.",
        "Le signe de la moitié suit le signe du terme en x. Pour x² − 6x, la moitié vaut −3. La parenthèse est donc (x − 3)². Le carré retranché vaut toujours 9. Écrire (x + 3)² pour x² − 6x n'est pas une petite erreur. En développant, le terme du milieu vaut +6x. Le signe est faux, donc l'expression a changé. Une seule ligne de développement repère cette erreur. C'est pourquoi la méthode se termine par une vérification, pas par une réponse mémorisée.",
      ],
    },
    {
      heading: "La forme canonique montre le sommet",
      paragraphs: [
        "Un carré n'est jamais négatif. (x + 3)² vaut zéro pour x = −3. Il est positif partout ailleurs. Donc (x + 3)² − 4 vaut au moins −4. Il atteint −4 seulement quand le carré vaut zéro. Cela arrive pour x = −3. Le sommet est donc (−3, −4). Le sommet est le point le plus bas ou le plus haut de la courbe. La droite verticale qui le traverse est l'axe de symétrie. La courbe est symétrique de chaque côté de cette droite. Ici, c'est un minimum, sans tableau ni dessin. Le nombre après le carré est la valeur minimale. Le nombre qui annule le carré est l'abscisse du sommet. Son signe est l'opposé du signe dans le carré.",
        "Si le carré est retranché, la réponse s'inverse. 5 − (x − 2)² a un maximum de 5 pour x = 2. Le carré vaut au moins zéro, et on le retranche. Le haut de la courbe est donc 5. Le signe devant le carré décide du minimum ou du maximum. Le signe dans le carré décide de l'abscisse. Il faut garder ces deux signes séparés. C'est l'essentiel de la compétence.",
      ],
    },
    {
      heading: "Le même mouvement résout des équations",
      paragraphs: [
        "La complétion du carré résout aussi des équations qui ne se factorisent pas. Partons de x² + 4x + 1 = 0. Une équation a un signe égal et demande les valeurs de x. Écrivons le membre de gauche sous la forme (x + 2)² − 3. Déplaçons le −3 : (x + 2)² = 3. Un carré égal à 3 a deux racines carrées. Une racine carrée est le nombre qui, élevé au carré, donne la valeur. Les racines sont +√3 et −√3. Donc x + 2 = √3 ou x + 2 = −√3. On obtient x = −2 + √3 ou x = −2 − √3. Prendre seulement la racine positive perd une réponse. C'est la même perte que si l'on oublie le ± dans la formule de résolution.",
        "La formule de résolution est ce procédé répété une fois avec des lettres. Une expression du second degré contient un terme en x². Diviser par a. Compléter le carré avec les coefficients généraux. La formule apparaît avec son ± parce qu'un carré a deux racines. La formule générale n'est donc pas une règle à mémoriser à part : c'est cette méthode avec des lettres au lieu de nombres. La partie placée sous la racine est le discriminant : son signe indique deux racines réelles, une racine double ou aucune racine réelle. Le graphique montre le même fait.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.area-model",
      body:
        "x est le côté inconnu, sans unité ; le coin manquant mesure 3 sur 3, d'aire 9. La notation montre que x² + 6x + 9 = (x + 3)², avec x au carré.",
      notation: "x² + 6x + 9 = (x + 3)²",
      caption:
        "Le carré x² et les deux bandes 3x forment x² + 6x. Le 9 marqué ferme le coin. Le carré complété a pour côté x + 3 et pour aire (x + 3)².",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          heightParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          emphasis: ["9"],
        },
        caption:
          "Le carré x² et les deux bandes 3x forment la forme avec un coin manquant. Seul le coin 3 sur 3 manque. Il est dessiné rempli. Ajouter son 9 complète un carré de côté x + 3.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x est la longueur inconnue, sans unité ; on ajoute puis retranche 9 pour former un carré parfait. La notation montre que x² + 6x + 5 = (x + 3)² − 4.",
      notation: "x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4",
      caption:
        "Le 9 entre dans le carré et ressort aussitôt. Pour x = 0, les deux formes donnent 5. C'est la vérification que la valeur n'a pas changé.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "x est l'abscisse et y l'ordonnée, sans unité ; le sommet est le point le plus bas. La notation montre que la courbe y = (x + 3)² − 4 a pour sommet (−3, −4), avec x au carré.",
      notation: "y = (x + 3)² − 4   ·   sommet (−3, −4)",
      caption:
        "Le carré vaut zéro pour x = −3, donc le point le plus bas est là. Le −4 après le carré descend toute la courbe de 4. Le minimum vaut donc −4.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Écrire x² + 6x + 5 sous la forme (x + p)² + q. Donner le sommet.",
      steps: [
        {
          move:
            "Prendre la moitié du coefficient de x. La moitié de 6 vaut 3. La parenthèse est donc (x + 3).",
          why:
            "Le 6x représente deux bandes de 3x. La moitié du coefficient donne la longueur ajoutée à x. La parenthèse utilise cette moitié, pas le 6 entier.",
        },
        {
          move:
            "Élever la moitié au carré : 3² = 9. Ajouter 9 dans le carré et retrancher 9 à l'extérieur.",
          why:
            "Le 9 est le coin manquant. L'ajouter complète le carré. Retrancher le même 9 conserve la valeur.",
        },
        {
          move:
            "Écrire (x + 3)² pour x² + 6x + 9. Puis regrouper les constantes. (x + 3)² − 9 + 5 = (x + 3)² − 4.",
          why:
            "L'expression est maintenant un carré parfait. Les nombres restants sont −9 et le 5 d'origine. Ils se regroupent en −4.",
        },
        {
          move:
            "La parenthèse vaut zéro pour x = −3. Le minimum vaut donc −4. Le sommet est (−3, −4).",
          why:
            "Un carré n'est jamais négatif. La plus petite valeur est la constante après le carré. L'abscisse annule le carré.",
        },
      ],
      answer: "(x + 3)² − 4 ; sommet (−3, −4), un minimum.",
    },
    {
      id: "w2",
      prompt:
        "Écrire x² − 8x + 11 sous forme canonique. Donner sa valeur minimale.",
      steps: [
        {
          move: "Prendre la moitié de −8 : −4. La parenthèse est donc (x − 4).",
          why:
            "Le signe de la moitié suit le signe du terme en x. (x + 4) donnerait +8x au milieu. Ce signe serait faux.",
        },
        {
          move: "Élever −4 au carré : 16. Ajouter 16 et retrancher 16.",
          why:
            "Le carré d'une moitié négative est positif. Le coin manquant a une aire de 16. Ajouter et retrancher le même nombre conserve la valeur.",
        },
        {
          move: "Écrire (x − 4)² − 16 + 11. C'est (x − 4)² − 5.",
          why:
            "Les trois premiers termes forment le carré complété. Les deux nombres se regroupent en −5.",
        },
        {
          move:
            "La parenthèse vaut zéro pour x = 4. Le minimum vaut donc −5, au point (4, −5).",
          why:
            "Le carré vaut zéro pour x = 4 et il est positif ailleurs. L'expression entière est donc minimale en ce point.",
        },
      ],
      answer: "(x − 4)² − 5 ; minimum −5 pour x = 4, sommet (4, −5).",
    },
    {
      id: "w3",
      prompt: "Résoudre x² + 4x + 1 = 0 en complétant le carré.",
      steps: [
        {
          move: "La moitié de 4 vaut 2. Commencer par (x + 2)².",
          why:
            "Le 4 se sépare en deux bandes égales de 2x. C'est pourquoi la parenthèse utilise 2, pas 4.",
        },
        {
          move:
            "Ajouter 4 et retrancher 4. x² + 4x + 1 devient (x + 2)² − 4 + 1. C'est (x + 2)² − 3.",
          why:
            "Le 4 complète le carré. Le même 4 ressort, et le 1 d'origine est inclus dans le −3.",
        },
        {
          move:
            "Poser le carré égal à zéro : (x + 2)² − 3 = 0. Donc (x + 2)² = 3.",
          why:
            "Déplacer le nombre isole le carré. Les deux racines peuvent être prises à partir de cette forme.",
        },
        {
          move:
            "Prendre les deux racines : x + 2 = √3 ou x + 2 = −√3. Donc x = −2 + √3 ou x = −2 − √3.",
          why:
            "√3 et −√3 ont tous deux pour carré 3. Prendre une seule racine perdrait une solution.",
        },
      ],
      answer: "x = −2 + √3 ou x = −2 − √3.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "(x + 3)² vaut x² + 9, car élever le facteur au carré revient à élever chaque partie au carré.",
      whyItFails:
        "Élever un facteur au carré signifie le multiplier par lui-même. (x + 3)(x + 3) = x² + 3x + 3x + 9. Les deux termes 3x sont les bandes du patio. Les supprimer enlève tout le terme du milieu. Pour x = 1, le carré correct vaut 16. x² + 9 donne 10. La règle échoue donc déjà pour une valeur vérifiable.",
      correction:
        "Écrire le facteur deux fois. Multiplier chaque terme du premier par chaque terme du second. Le résultat a un terme du milieu, sauf si les produits croisés s'annulent. Ils ne s'annulent que dans une différence de deux carrés.",
      contrast: {
        wrong: "(x + 3)² = x² + 9",
        right: "(x + 3)² = x² + 6x + 9",
      },
    },
    {
      id: "m2",
      belief:
        "x² + 6x + 5 devient (x + 3)² − 9. Raison donnée : le 9 est le nombre retranché.",
      whyItFails:
        "La soustraction retire le coin qui a été ajouté. Mais le +5 d'origine est oublié. L'expression n'est donc plus égale à celle du départ. Remplaçons x par 0 dans les deux. L'original donne 5. (x + 3)² − 9 donne 0. Le nombre restant doit inclure le 5 ainsi que le 9 retranché.",
      correction:
        "Après avoir complété le carré, regrouper tous les nombres restants. Ici, −9 + 5 = −4. La forme est donc (x + 3)² − 4. Pour x = 0 : 9 − 4 = 5, comme attendu.",
      contrast: {
        wrong: "x² + 6x + 5 = (x + 3)² − 9",
        right: "x² + 6x + 5 = (x + 3)² − 4",
      },
    },
    {
      id: "m3",
      belief:
        "La parenthèse pour x² − 6x + 5 est (x + 3)². Raison donnée : la moitié de 6 vaut 3.",
      whyItFails:
        "La moitié de −6 vaut −3, pas +3. Le signe appartient au terme en x, donc il entre dans la parenthèse. Développons (x + 3)² : le terme du milieu vaut +6x. L'expression d'origine contient −6x. Ce signe est faux. La vérification par développement repère l'erreur avant que la mauvaise forme ne soit utilisée.",
      correction:
        "Prendre la moitié du coefficient signé : −6 ÷ 2 = −3. La parenthèse est donc (x − 3)². Développer la forme candidate. Le terme du milieu doit revenir avec son signe d'origine.",
      contrast: {
        wrong: "x² − 6x + 5 = (x + 3)² − 4",
        right: "x² − 6x + 5 = (x − 3)² − 4",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Écrire x² + 10x + 7 sous forme canonique. Donner la valeur minimale.",
      hint:
        "La moitié de 10 vaut 5, donc commencer par (x + 5)². Élever 5 au carré, puis l'ajouter et le retrancher avant de regrouper les constantes.",
      answer: "(x + 5)² − 18 ; le minimum vaut −18 pour x = −5.",
      feedback: {
        correct:
          "Tu as pris la moitié de 10, élevé 5 au carré pour obtenir 25, puis regroupé −25 + 7 pour laisser −18. La parenthèse vaut zéro pour x = −5, donc −18 est le minimum.",
        incorrect:
          "La parenthèse doit être (x + 5)² et le carré retranché vaut 25. Regrouper −25 avec le 7 d'origine donne −18, pas 7 ni −25.",
      },
    },
    {
      id: "p2",
      prompt:
        "Écrire x² − 4x + 1 sous forme canonique. Donner son sommet.",
      hint:
        "La moitié de −4 vaut −2, donc le facteur utilise un signe moins. Élever −2 au carré pour obtenir 4, puis ajouter et retrancher 4.",
      answer: "(x − 2)² − 3 ; le sommet est (2, −3), un minimum.",
      feedback: {
        correct:
          "La parenthèse est (x − 2)² et les constantes se regroupent en −3. Elle vaut zéro pour x = 2, donc le minimum vaut −3.",
        incorrect:
          "La moitié de −4 vaut −2, donc la parenthèse est (x − 2), pas (x + 2). Après avoir retranché 4 et ajouté le 1 d'origine, la constante vaut −3.",
      },
    },
    {
      id: "p3",
      prompt: "Résoudre x² + 6x + 2 = 0 en complétant le carré.",
      hint:
        "La moitié de 6 vaut 3. Écrire (x + 3)², retrancher 9 et inclure le 2 d'origine. Puis isoler le carré et prendre les deux racines.",
      answer: "(x + 3)² = 7, donc x = −3 + √7 ou x = −3 − √7.",
      feedback: {
        correct:
          "La complétion du carré donne (x + 3)² − 7 = 0. Prendre les deux racines carrées donne les deux solutions exactes.",
        incorrect:
          "Le carré complété est (x + 3)² − 7, pas (x + 3)² − 9. Après avoir déplacé 7, prendre la racine positive et la racine négative ; sinon une solution est perdue.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Quel nombre ajoute-t-on et retranche-t-on pour compléter le carré de x² + 12x ?",
      modelAnswer: "36",
      marking: [
        "Prend la moitié du coefficient 12 pour obtenir 6.",
        "Élève la moitié au carré pour obtenir 36, le coin manquant.",
      ],
      check: {
        accepted: ["36", "36.0"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "x² − 10x + 27 s'écrit (x − 5)² + q. Quelle est la valeur minimale ?",
      modelAnswer: "2",
      marking: [
        "Complète le carré : (x − 5)² − 25 + 27 = (x − 5)² + 2.",
        "Lit le minimum comme la constante après le carré, soit 2.",
      ],
      check: {
        accepted: ["2", "2.0"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Ajouter 9 puis retrancher 9 revient à ajouter zéro. Expliquer pourquoi x² + 6x + 5 ne change pas. Dire pourquoi (x + 3)² n'est pas x² + 9. Utiliser un remplacement pour chaque point.",
      modelAnswer:
        "Ajouter 9 et retrancher 9 revient à ajouter zéro. La valeur est donc la même pour tout x : x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4. Pour x = 0, l'expression d'origine donne 5. La forme complétée donne 9 − 4. Cela vaut aussi 5. Mais (x + 3)² signifie (x + 3)(x + 3). En développant, on obtient x² + 3x + 3x + 9. C'est donc x² + 6x + 9, pas x² + 9. Pour x = 1, le carré donne 16. x² + 9 donne 10. Les produits croisés ne sont pas facultatifs.",
      marking: [
        "Explique qu'ajouter et retrancher le même nombre revient à ajouter zéro, donc la valeur ne change pas.",
        "Montre la forme canonique (x + 3)² − 4 et un remplacement qui concorde avec l'expression d'origine.",
        "Développe (x + 3)² en x² + 6x + 9 en nommant les deux produits croisés.",
        "Utilise un remplacement numérique pour montrer que x² + 9 n'est pas égal au carré.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "La courbe de y = (x + 3)² − 4 a un sommet. Donner ses coordonnées et son axe de symétrie. Expliquer comment la forme canonique montre que −4 est le minimum.",
      modelAnswer:
        "Le sommet est (−3, −4). L'axe de symétrie est la droite verticale x = −3 qui passe par ce point. Un carré n'est jamais négatif. Donc (x + 3)² vaut au moins 0 pour tout x. En ajoutant −4, y vaut au moins −4. La valeur −4 est atteinte quand x + 3 = 0. C'est x = −3. Donc −4 est le minimum, pas seulement un point de la courbe.",
      marking: [
        "Donne le sommet (−3, −4).",
        "Donne l'axe de symétrie x = −3.",
        "Explique que (x + 3)² n'est jamais négatif, donc y vaut au moins −4 et atteint cette valeur pour x = −3.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un théâtre modélise son bénéfice mensuel, en centaines de livres, par P = 80x − 2x² − 600, où x est le prix du billet en livres. Compléter le carré pour trouver le prix qui maximise le bénéfice. Donner le bénéfice maximal. Expliquer pourquoi il faut d'abord factoriser par −2.",
      whyItTransfers:
        "L'expression du second degré a un coefficient dominant de −2 et décrit un maximum plutôt qu'un minimum. L'élève doit donc factoriser avant de compléter le carré et interpréter correctement le facteur négatif. Le contexte exige aussi une réponse en livres et sous forme de prix, pas seulement de point algébrique.",
      answer:
        "P = −2(x² − 40x + 300) = −2((x − 20)² − 100) = −2(x − 20)² + 200. Le facteur vaut zéro pour x = 20, et le coefficient négatif transforme le sommet en maximum. Le bénéfice maximal vaut donc 200 centaines de livres, soit 20 000 £, pour un billet à 20 £. On factorise d'abord par −2 parce que la règle de complétion du carré suppose un coefficient dominant de 1 ; le laisser à l'intérieur ferait développer le facteur en −2x² au lieu de x².",
      marking: [
        "Factorise par −2 avant de compléter le carré.",
        "Obtient P = −2(x − 20)² + 200.",
        "Lit le maximum comme 200 centaines de livres, soit 20 000 £.",
        "Donne le prix du billet à 20 £ et explique pourquoi le coefficient négatif en fait un maximum.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Écrire x² + 8x + 7 sous forme canonique.",
      answer: "(x + 4)² − 9, car la moitié de 8 vaut 4 et 7 − 16 = −9.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Résoudre (x − 2)² = 5 en donnant les deux racines.",
      answer:
        "x = 2 + √5 ou x = 2 − √5 ; les deux signes sont nécessaires car les deux ont pour carré 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Écrire x² − 12x + 32 sous forme canonique et donner son sommet.",
      answer:
        "(x − 6)² − 4, donc le sommet est (6, −4) et c'est un minimum.",
      when: "month-later",
    },
  ],

  summary: [
    "x² + bx est un carré de côté x avec deux bandes égales. La moitié de b est la largeur d'une bande. Élever cette moitié au carré donne le coin manquant.",
    "Pour compléter le carré, ajouter le coin dans le carré. Retrancher le même nombre à l'extérieur. Puis regrouper les constantes.",
    "La forme (x + p)² + q a son sommet en (−p, q). Un carré n'est jamais négatif. Donc q est un minimum quand le carré est ajouté. C'est un maximum quand le carré est retranché.",
    "Résoudre de cette façon forme un carré parfait et prend les deux racines. Un nombre positif a une racine carrée positive et une racine carrée négative.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque expression complétée est lue en mots et en symboles : « x plus trois, le tout au carré, moins quatre », pour que la parenthèse et la constante retranchée ne soient pas confondues avec des termes séparés.",
    },
    {
      need: "dyslexia",
      alternative:
        "La méthode est présentée en quatre courtes étapes nommées — moitié, carré, ajustement, lecture — avec une ligne par étape plutôt qu'un bloc dense de symboles.",
    },
    {
      need: "colour-vision",
      alternative:
        "Le modèle d'aire du plan écrit la valeur 9 sur le coin marqué en plus de l'ombrer, donc le coin ajouté est identifiable sans dépendre de la couleur.",
    },
    {
      need: "motor",
      alternative:
        "Toutes les réponses se tapent dans des champs de texte ordinaires ; la figure est en lecture seule et aucun glisser-déposer ni déplacement précis du pointeur n'est nécessaire.",
    },
    {
      need: "low-vision",
      alternative:
        "La figure et sa légende ont la même taille de texte que l'explication, et la légende décrit la forme canonique en mots pour un élève qui ne peut pas lire le dessin.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Rédigé pour OpenMind.",
      reproduction: "none",
      note:
        "Tout le texte pédagogique, le modèle de patio, les exemples, les exercices, l'évaluation, le transfert et le rappel sont originaux et appartiennent à OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Programme cité d'après le contenu officiel de mathématiques GCSE pour l'algèbre et les équations du second degré.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Équipe pédagogique OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-12",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "fr",
      status: "machine",
      translator:
        "OpenMind research-based French draft; awaiting native French teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
