import type { AuthoredLesson } from "../../../lesson-contract";

// DÉVELOPPER, C'EST LE MODÈLE D'AIRE ; FACTORISER, C'EST LA MÊME IMAGE LUE À L'ENVERS.
//
// L'erreur habituelle n'est pas une règle oubliée, mais un rectangle manquant :
// un élève écrit (x + 3)(x + 2) = x² + 6 parce qu'aucune image ne donne de place
// aux deux morceaux croisés. Cette leçon part donc de quatre parterres dans un
// jardin et revient sans cesse au fait que le terme du milieu est la somme de
// deux aires, pas deux nombres ajoutés pour décorer. Factoriser devient ensuite
// une recherche guidée par deux indices indépendants : un couple qui donne le
// bon produit mais rate le coefficient du milieu est rejeté, pas accepté comme
// « presque bon ».
//
// Les signes ont leur propre traitement, car un moins appartient au terme qu'il
// précède et entre dans chaque produit que ce terme rejoint. La différence de
// deux carrés est déduite du cas où les produits croisés s'annulent ; elle n'est
// pas présentée comme une formule séparée à mémoriser. Tout développement peut
// être vérifié par substitution, et cette vérification est enseignée avant de
// servir d'évaluation.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "algebra-expand",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Programme de mathématiques, cycle 4 : développer une expression littérale, double distributivité, factorisation et différence de deux carrés",
    level: "Cycle 4 à seconde",
    note:
      "Programme cité d'après les contenus officiels de mathématiques. La leçon déduit le développement d'un modèle d'aire et écrit elle-même tous les exemples, exercices, évaluations et tâches de transfert. Aucun texte de programme, manuel ou examen n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Développer une expression avec un seul facteur devant une parenthèse. Multiplier chaque terme intérieur. Expliquer pourquoi le facteur extérieur ne peut pas en oublier un.",
      evidence:
        "L'élève développe 4(2x − 5) en 8x − 20, dit que 2x et −5 sont tous deux multipliés par 4, et vérifie le résultat pour x = 3 en calculant les deux formes.",
    },
    {
      statement:
        "Développer un produit de deux parenthèses. Former les quatre produits. Réunir les termes croisés. Montrer d'où vient le coefficient du milieu.",
      evidence:
        "L'élève développe (x + 3)(x + 2) en x² + 5x + 6, distingue x², 2x, 3x et 6 comme quatre produits séparés, et explique que 5 est la somme des deux coefficients croisés.",
    },
    {
      statement:
        "Factoriser un trinôme dont le coefficient de x² vaut 1. Trouver deux nombres. Leur produit doit donner la constante. Leur somme doit donner le coefficient du milieu.",
      evidence:
        "L'élève factorise x² + 7x + 12 en (x + 3)(x + 4), montre que 3 × 4 = 12 et 3 + 4 = 7, et rejette (x + 2)(x + 6) parce que son terme du milieu serait 8x.",
    },
    {
      statement:
        "Reconnaître la différence de deux carrés. L'utiliser quand le terme au carré porte un coefficient.",
      evidence:
        "L'élève factorise x² − 25 en (x + 5)(x − 5) et 9x² − 16 en (3x + 4)(3x − 4), en expliquant que les produits croisés s'annulent parce qu'ils sont égaux et opposés.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["algebra-expressions"],
    check: [
      {
        id: "d1",
        question: "Réduis 5x + 3 − 2x + 8. Nomme les termes semblables que tu as réunis.",
        answer:
          "5x et −2x sont des termes semblables. Ils donnent 3x. Les constantes 3 et 8 donnent 11. L'expression réduite est donc 3x + 11. On ne peut réunir que les termes qui ont la même partie littérale.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d2",
        question: "Avant tout développement, que signifie 3(x + 4) ?",
        answer:
          "Cela signifie trois copies de la quantité entière x + 4. Chaque partie de cette quantité est triplée. Le résultat est donc 3x + 12. Le 4 est à l'intérieur de la parenthèse : il ne peut pas rester sans être multiplié.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d3",
        question: "Si x = 4, combien vaut x² ? Pourquoi n'est-ce pas 2x ?",
        answer:
          "x² signifie x multiplié par x. Pour x = 4, cela vaut 16. 2x signifie deux copies de x, donc 8. L'exposant compte les facteurs x répétés. Le coefficient compte les copies du terme.",
        targets: ["algebra-expressions"],
      },
    ],
  },

  introduction: {
    hook:
      "Un jardin mesure x + 3 mètres de long et x + 2 mètres de large. La partie x est marquée au même endroit sur chaque côté. Des traits relient ces marques : le jardin se coupe en quatre petits rectangles. L'un est un carré d'aire x². Deux sont des bandes d'aire 2x et 3x. Le dernier est un coin d'aire 6. L'aire totale est x² + 5x + 6. Le 5x n'est pas une règle inventée : ce sont les deux bandes placées côte à côte.",
    why:
      "On enseigne souvent le développement comme une comptine : premier, extérieur, intérieur, dernier. La comptine peut donner les bons symboles, mais l'élève ne sait pas toujours pourquoi le terme du milieu existe. C'est pour cela que x² + 6 est une erreur si fréquente. Le modèle d'aire montre les morceaux manquants. Factoriser devient alors la recherche des longueurs de côté qui ont produit ces quatre aires. La même image aide pour les trinômes, pour la complétion du carré et pour la différence de deux carrés. L'effort est donc rentable plusieurs fois.",
  },

  explanation: [
    {
      heading: "Une parenthèse est une seule quantité. Chaque partie est multipliée.",
      paragraphs: [
        "Une expression comme 4(2x − 5) signifie quatre copies de la parenthèse entière. La parenthèse contient deux termes. Multiplier la parenthèse par quatre multiplie chaque partie. Quatre copies de 2x donnent 8x. Quatre copies de −5 donnent −20. Le développement est donc 8x − 20. Si tu écris 8x − 5, le 4 n'a atteint que le premier terme. La valeur de l'expression change.",
        "La distributivité est le nom formel de cette règle. Le modèle d'aire en est la raison. Prends un rectangle de largeur 4 et de longueur 2x − 5. Coupe-le en une partie d'aire 8x et une partie d'aire −20. Cette découpe ne fonctionne que si la partie négative compte dans la longueur. Le signe moins n'est pas une décoration. Il appartient au terme. Il est multiplié avec la taille de ce terme.",
        "Une vérification par substitution fait corriger la règle par elle-même. Pour x = 3, l'expression de départ 4(2x − 5) vaut 4 × 1 = 4. Le bon développement 8x − 20 donne 24 − 20 = 4. Le faux 8x − 5 donne 24 − 5 = 19. Une seule valeur de x suffit à montrer l'erreur. La vérification ne demande pas de faire confiance au développement que tu testes.",
      ],
    },
    {
      heading: "Deux parenthèses font quatre produits. Deux sont des morceaux croisés.",
      paragraphs: [
        "(x + 3)(x + 2) est l'aire d'un rectangle. Sa longueur et sa largeur sont chacune coupées en deux parties. Les quatre petits rectangles ont pour aires x², 2x, 3x et 6. La première vient de x fois x. Les deux suivantes sont les produits croisés : x fois 2, et 3 fois x. La dernière est 3 fois 2. Développer, c'est écrire les quatre aires. Ensuite, on réunit les deux termes semblables. 2x + 3x = 5x.",
        "Le coefficient 5 n'est donc pas 3 + 2 choisi au hasard. C'est la somme des deux nombres qui multiplient x une fois chacun. Dans (x + 3)(x + 2), ces nombres sont 3 et 2. Dans (x + 7)(x + 1), ce sont 7 et 1. Le terme du milieu est 8x. La constante est toujours le produit des deux nombres. Le coefficient du milieu est toujours leur somme. Voir les deux rôles en même temps rend la factorisation possible plus tard.",
        "Un signe appartient au terme qui le suit. Prends (x − 3)(x + 2). La deuxième parenthèse donne +2x. La première donne −3x et −6. Les termes croisés sont +2x et −3x, dont la somme est −x. La constante est −6. Le développement est donc x² − x − 6. Le moins devant 3 ne disparaît pas quand le terme rencontre x. Il change le signe de tout le produit.",
      ],
    },
    {
      heading: "Factoriser, c'est lire le même rectangle à partir de son aire",
      paragraphs: [
        "Factoriser x² + 5x + 6 pose une question. Quels deux nombres ont pu produire la constante et le coefficient du milieu ? La constante 6 est le produit des deux nombres. Le coefficient du milieu 5 est leur somme. Le couple 2 et 3 convient aux deux. 2 × 3 = 6 et 2 + 3 = 5. L'expression est donc (x + 2)(x + 3). L'ordre des parenthèses n'a pas d'importance : la multiplication est commutative. Mais les deux nombres doivent respecter les deux conditions.",
        "Un couple qui n'en respecte qu'une ne donne pas une factorisation. Le couple 1 et 6 a pour produit 6, mais pour somme 7, pas 5. (x + 1)(x + 6) se développe donc en x² + 7x + 6. Ce n'est pas l'expression de départ. Le coefficient du milieu est le second test. C'est aussi le test le plus souvent oublié. Développer le candidat est la vérification fiable. Si l'expression de départ revient, les facteurs sont bons.",
        "Les signes réduisent la recherche. Une constante positive signifie que les deux nombres ont le même signe. Leur somme porte alors ce signe. Une constante négative signifie que les deux nombres ont des signes opposés. Le coefficient du milieu indique ensuite lequel a la plus grande valeur absolue. Prends x² − x − 6. Le produit est négatif et la somme est négative. Le nombre négatif est donc le plus grand en valeur absolue. −3 et +2 donnent −6 et −1. D'où (x − 3)(x + 2).",
      ],
    },
    {
      heading: "Quand les morceaux croisés s'annulent, le terme du milieu disparaît",
      paragraphs: [
        "(x + 5)(x − 5) a pour produits croisés +5x et −5x. Ils ont la même taille et des signes opposés. Leur somme est nulle. Il reste x² − 25. C'est la différence de deux carrés. Elle signifie une quantité au carré moins une autre quantité au carré. Ce n'est pas une exception au développement. C'est ce que le développement fait toujours quand les parenthèses ne diffèrent que par un signe.",
        "La formule fonctionne encore quand les termes au carré portent des coefficients. 9x² − 16 est (3x)² − 4². Il se factorise donc en (3x + 4)(3x − 4). La racine carrée du premier terme donne la partie en x de chaque parenthèse. La racine carrée du second donne le nombre. Une erreur fréquente écrit (3x + 4)(3x + 4). Cela met la parenthèse au carré et laisse un terme du milieu. Cela n'en supprime pas un.",
        "La formule fait gagner du temps. La vérification par développement s'applique toujours. Multiplie les facteurs candidats. Vérifie que les produits croisés s'annulent. S'il reste un terme du milieu, l'une de deux choses est vraie : l'expression de départ n'était pas une différence de deux carrés, ou les facteurs ont été mal choisis. La vérification empêche un raccourci de devenir une devinette.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Un facteur devant une parenthèse multiplie chaque terme intérieur. Le nombre extérieur multiplie la quantité entière. Ce n'est pas une étiquette posée sur le premier terme.",
      notation: "4(2x − 5) = 8x − 20   ·   3(x + 4) = 3x + 12",
      caption:
        "Le 4 multiplie à la fois 2x et −5. Vérifie pour x = 3. La parenthèse donne 4 × 1 = 4. Le développement donne 24 − 20 = 4. Les deux formes donnent donc le même résultat pour cette valeur : c'est le but de la vérification.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Le produit de deux parenthèses est un rectangle. Il se coupe en quatre petits rectangles. Chaque terme de la première parenthèse rencontre chaque terme de la seconde. Les deux rectangles croisés se réunissent dans le terme du milieu.",
      notation: "(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6",
      caption:
        "Les quatre aires sont x², 2x, 3x et 6. Le coefficient 5 est la somme des deux coefficients croisés. Ce n'est pas un nombre choisi pour rendre la réponse plus jolie.",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          heightParts: [
            { units: 1, label: "x" },
            { units: 2, label: "2" },
          ],
        },
        caption:
          "Largeur x + 3 et hauteur x + 2. Les quatre cases sont x², 3x, 2x et 6. Les deux termes croisés n'ont pas la même taille ici. Leur somme donne le terme du milieu 5x.",
      },
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Factoriser parcourt le modèle d'aire à l'envers. La constante donne le produit des deux nombres. Le coefficient du milieu donne leur somme. Les deux indices doivent être vrais en même temps.",
      notation: "x² + 7x + 12 = (x + 3)(x + 4)   car 3 × 4 = 12 et 3 + 4 = 7",
      caption:
        "Le couple 2 et 6 a aussi pour produit 12. Sa somme vaut 8, donc (x + 2)(x + 6) est rejeté. Développer le candidat est la vérification que les deux conditions sont remplies.",
    },
    {
      id: "r4",
      kind: "maths.proof",
      body:
        "La différence de deux carrés est le cas où les produits croisés sont égaux et opposés. Leur annulation vient du développement. Ce n'est pas une règle séparée.",
      notation: "(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25",
      caption:
        "Les +5x et −5x s'annulent. Ils ont la même taille et des signes opposés. Il reste le carré du premier terme moins le carré du second.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Développe et réduis (2x + 3)(x − 4).",
      steps: [
        {
          move: "Multiplie 2x par x et par −4. Cela donne 2x² et −8x.",
          why:
            "Le premier terme de la première parenthèse doit rencontrer les deux termes de la seconde. Il produit donc deux résultats, pas un seul.",
        },
        {
          move: "Multiplie 3 par x et par −4. Cela donne 3x et −12.",
          why:
            "Le second terme rencontre aussi les deux termes de la seconde parenthèse. Cela complète les quatre rectangles du modèle d'aire.",
        },
        {
          move: "Réunis les termes semblables : −8x + 3x = −5x.",
          why:
            "Les deux termes en x sont les morceaux croisés. Ils ont la même partie littérale, donc leurs coefficients s'ajoutent. Le x² et la constante sont d'autres natures : ils restent séparés.",
        },
        {
          move: "Le développement est 2x² − 5x − 12. Vérifie pour x = 1. Les parenthèses donnent 5 × (−3) = −15. Le développement donne 2 − 5 − 12 = −15.",
          why:
            "Une substitution teste tout le développement, signes compris. Elle ne dépend pas des étapes qui l'ont produit.",
        },
      ],
      answer: "2x² − 5x − 12",
    },
    {
      id: "w2",
      prompt: "Factorise x² + 9x + 20.",
      steps: [
        {
          move: "Écris les couples de facteurs de 20 : 1 et 20, 2 et 10, 4 et 5.",
          why:
            "La constante est le produit des deux nombres entre parenthèses. Seuls les couples qui donnent 20 peuvent donc être candidats.",
        },
        {
          move: "Additionne chaque couple. 1 + 20 = 21, 2 + 10 = 12, 4 + 5 = 9.",
          why:
            "Le coefficient du milieu est la somme des mêmes deux nombres. Le couple doit aussi donner 9.",
        },
        {
          move: "Choisis 4 et 5, ce qui donne (x + 4)(x + 5).",
          why:
            "C'est le seul couple qui respecte à la fois le produit et la somme. C'est donc la factorisation, pas une approximation.",
        },
        {
          move: "Développe (x + 4)(x + 5) pour vérifier. Les produits sont x², 5x, 4x et 20. Ils donnent x² + 9x + 20.",
          why:
            "Développer le candidat redonne l'expression de départ. C'est pourquoi les facteurs sont bons pour toute valeur de x.",
        },
      ],
      answer: "(x + 4)(x + 5)",
    },
    {
      id: "w3",
      prompt: "Factorise 16x² − 25.",
      steps: [
        {
          move: "Vois 16x² comme le carré de 4x. Vois 25 comme le carré de 5.",
          why:
            "La différence de deux carrés exige que les deux termes soient des carrés parfaits. Alors seulement on peut écrire les facteurs.",
        },
        {
          move: "Écris les facteurs avec les mêmes deux termes. Une parenthèse prend un plus, l'autre un moins : (4x + 5)(4x − 5).",
          why:
            "Les signes opposés donnent les produits croisés +20x et −20x. Ils s'annulent, donc il ne reste aucun terme du milieu.",
        },
        {
          move: "Développe (4x + 5)(4x − 5) pour vérifier. 16x² − 20x + 20x − 25 = 16x² − 25.",
          why:
            "L'annulation des produits croisés est tout l'intérêt de la formule. Les voir s'annuler confirme les facteurs. Comparer seulement le premier terme ne suffirait pas.",
        },
      ],
      answer: "(4x + 5)(4x − 5)",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "(x + 3)(x + 2) se développe en x² + 6. Les deux nombres sont le seul produit qui compte.",
      whyItFails:
        "Les deux parenthèses contiennent quatre produits, pas un. Deux produits sont x fois x et 3 fois 2. Les deux autres sont croisés : x fois 2 et 3 fois x. Ils donnent 5x. Si on les oublie, la valeur change. Pour x = 10, les parenthèses donnent 13 × 12 = 156. La mauvaise réponse donne seulement 106. Les 50 manquants sont exactement les deux morceaux croisés.",
      correction:
        "Écris les quatre produits avant de réunir quoi que ce soit : x², 2x, 3x et 6. Réunis ensuite les deux termes en x. Le modèle d'aire le rappelle : les morceaux croisés sont de vrais rectangles, pas des suppléments facultatifs.",
      contrast: {
        wrong: "(x + 3)(x + 2) = x² + 6",
        right: "(x + 3)(x + 2) = x² + 5x + 6",
      },
    },
    {
      id: "m2",
      belief: "Un signe moins devant une parenthèse ne change que le premier terme intérieur.",
      whyItFails:
        "Le moins appartient à chaque terme qui le suit dans la parenthèse. Dans (x − 3)(x + 2), le −3 multiplie à la fois x et +2. Cela donne −3x et −6. Si on applique le moins seulement au premier produit, la constante reste positive. La valeur du développement change. Une substitution pour x = 4 montre la différence tout de suite.",
      correction:
        "Traite le signe comme une partie de son terme. Écris les quatre produits avec leurs signes. Réunis ensuite. Si cela aide, réécris la soustraction comme l'addition d'un négatif avant de développer.",
      contrast: {
        wrong: "(x − 3)(x + 2) = x² + 5x + 6",
        right: "(x − 3)(x + 2) = x² − x − 6",
      },
    },
    {
      id: "m3",
      belief: "Tout couple de nombres dont le produit donne la constante est une factorisation valable.",
      whyItFails:
        "La constante et le coefficient du milieu sont deux indices séparés. Prends x² + 5x + 6. Le couple 1 et 6 donne 6, mais sa somme vaut 7. (x + 1)(x + 6) se développe donc en x² + 7x + 6. Le candidat a la bonne constante et le mauvais terme du milieu. C'est une autre expression. Les deux conditions doivent être vraies.",
      correction:
        "Vérifie la somme autant que le produit. Développe ensuite le candidat. Une factorisation n'est juste que si le développement redonne exactement l'expression de départ.",
      contrast: {
        wrong: "x² + 5x + 6 = (x + 1)(x + 6) car 1 × 6 = 6",
        right: "x² + 5x + 6 = (x + 2)(x + 3) car 2 × 3 = 6 et 2 + 3 = 5",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Développe 3(2x + 7).",
      hint:
        "Multiplie les deux termes intérieurs par 3. Vérifie pour x = 1 quand tu as une réponse.",
      answer: "6x + 21",
      feedback: {
        correct:
          "Les deux termes ont été multipliés : 3 × 2x = 6x et 3 × 7 = 21. La vérification pour x = 1 donne 3 × 9 = 27 et 6 + 21 = 27.",
        incorrect:
          "Le 3 doit multiplier toute la parenthèse, pas seulement 2x. Le bon développement est 6x + 21 ; 6x + 7 donnerait 13 pour x = 1, alors que la parenthèse donne 27.",
      },
    },
    {
      id: "p2",
      prompt: "Développe (x + 6)(x − 2).",
      hint:
        "Écris les quatre produits en gardant le signe moins avec le 2. Réunis ensuite les deux termes en x.",
      answer: "x² + 4x − 12",
      feedback: {
        correct:
          "Les quatre produits sont x², −2x, 6x et −12. Les termes croisés donnent +4x, donc le développement est x² + 4x − 12.",
        incorrect:
          "Les termes croisés sont −2x et +6x, dont la somme est +4x, pas +8x ni −8x. La constante est −12 parce que +6 fois −2 est négatif.",
      },
    },
    {
      id: "p3",
      prompt: "Factorise x² − 2x − 15.",
      hint:
        "La constante est négative : les deux nombres ont des signes opposés. Leur somme vaut −2, donc le nombre négatif a la plus grande valeur absolue.",
      answer: "(x − 5)(x + 3)",
      feedback: {
        correct:
          "−5 × 3 = −15 et −5 + 3 = −2 : les deux indices sont satisfaits. Le développement donne x² + 3x − 5x − 15 = x² − 2x − 15.",
        incorrect:
          "Le couple doit donner −15 et −2. Le couple −5 et +3 fait les deux, d'où (x − 5)(x + 3) ; le couple −3 et +5 donne +2, pas −2.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Développe et réduis (x + 7)(x − 3).",
      modelAnswer: "x² + 4x − 21",
      marking: [
        "Forme les quatre produits, dont les deux termes croisés −3x et 7x.",
        "Réunit les termes croisés en 4x et garde la constante négative.",
      ],
      check: { accepted: ["x² + 4x − 21", "x^2+4x-21", "x²+4x−21"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un élève dit que x² + 10x + 16 se factorise en (x + 2)(x + 8). Sa raison : 2 × 8 = 16. A-t-il raison ? Développe pour justifier ta réponse.",
      modelAnswer:
        "L'élève a raison. Le produit 2 × 8 = 16 donne la constante, et la somme 2 + 8 = 10 donne le coefficient du milieu. Le développement de (x + 2)(x + 8) donne x² + 8x + 2x + 16 = x² + 10x + 16, qui est l'expression de départ. Les deux indices sont vérifiés, donc la factorisation est valable. Un couple qui donnerait 16 mais une somme différente de 10, comme 1 et 16, ne fonctionnerait pas.",
      marking: [
        "Vérifie le produit 16 et la somme 10.",
        "Développe le candidat pour retrouver l'expression de départ.",
        "Conclut que la factorisation est correcte et explique pourquoi un contrôle du seul produit ne suffit pas.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Factorise 25x² − 49.",
      modelAnswer: "(5x + 7)(5x − 7)",
      marking: [
        "Reconnaît que les deux termes sont des carrés et utilise des signes opposés dans les deux parenthèses.",
        "Vérifie que les produits croisés s'annulent et qu'il ne reste aucun terme en x.",
      ],
      check: { accepted: ["(5x + 7)(5x − 7)", "(5x-7)(5x+7)", "(5x+7)(5x-7)"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un cadre rectangulaire a une longueur extérieure de x + 8 mètres et une largeur extérieure de x + 3 mètres. Le cadre a 2 mètres d'épaisseur sur chaque côté : le rectangle intérieur a donc pour longueur x + 4 et pour largeur x − 1. Écris les expressions de l'aire extérieure et de l'aire intérieure. Soustrais-les pour obtenir l'aire du cadre. Développe le résultat. Vérifie l'expression pour x = 5.",
      whyItTransfers:
        "L'élève doit construire deux produits à partir d'un objet physique décrit, soustraire une aire d'une autre et développer une différence de deux produits de parenthèses. L'algèbre est la même, mais la situation oblige à choisir les dimensions à multiplier et à interpréter une largeur intérieure négative comme une condition sur x. Cette prise de décision est le transfert, pas un exercice de développement reformulé.",
      answer:
        "Aire extérieure = (x + 8)(x + 3) = x² + 11x + 24. Aire intérieure = (x + 4)(x − 1) = x² + 3x − 4. Aire du cadre = (x² + 11x + 24) − (x² + 3x − 4) = 8x + 28. Pour x = 5, le rectangle extérieur mesure 13 sur 8, d'aire 104 ; le rectangle intérieur mesure 9 sur 4, d'aire 36 ; le cadre a pour aire 68. L'expression donne 8 × 5 + 28 = 68. La largeur intérieure x − 1 n'est positive que si x > 1 : le modèle ne vaut donc que pour x supérieur à 1.",
      marking: [
        "Développe correctement l'aire extérieure et l'aire intérieure, signes compris dans le produit intérieur.",
        "Soustrait l'aire intérieure de l'aire extérieure et simplifie en 8x + 28.",
        "Vérifie l'expression pour x = 5 à partir des dimensions.",
        "Indique la condition x > 1 pour que la largeur intérieure soit positive.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Développe 5(3x − 4).",
      answer: "15x − 20, car les deux termes intérieurs sont multipliés par 5.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Factorise x² + 8x + 15.",
      answer:
        "(x + 3)(x + 5). Le couple 3 et 5 donne 15 et 8, et le développement des facteurs redonne l'expression de départ.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Développe (x − 6)(x + 6) et explique pourquoi il n'y a pas de terme en x.",
      answer:
        "x² − 36. Les produits croisés sont −6x et +6x, égaux et opposés : ils s'annulent. C'est la différence de deux carrés.",
      when: "month-later",
    },
  ],

  summary: [
    "Un facteur devant une parenthèse multiplie chaque terme intérieur.",
    "Deux parenthèses font quatre produits. Le coefficient du milieu est la somme des deux coefficients croisés.",
    "Pour factoriser un trinôme dont le coefficient de x² vaut 1, trouve deux nombres. Leur produit donne la constante. Leur somme donne le coefficient du milieu.",
    "Un signe moins appartient à son terme. Il entre dans chaque produit que ce terme rejoint.",
    "La différence de deux carrés est le cas où les produits croisés s'annulent. Vérifie toute factorisation en la développant.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Le développement en quatre produits est lu comme une liste de quatre aires avec leurs signes, et les termes au carré sont dits « x au carré » plutôt que lus comme un symbole en exposant.",
    },
    {
      need: "dyslexia",
      alternative:
        "Chaque développement est présenté avec un produit par ligne avant la réponse réduite, pour que l'élève n'ait pas à suivre plusieurs termes dans une seule ligne dense de symboles.",
    },
    {
      need: "colour-vision",
      alternative:
        "Aucune partie du modèle d'aire ne dépend de la couleur pour distinguer les quatre régions ; chaque région porte une étiquette écrite et la légende nomme les aires dans l'ordre.",
    },
    {
      need: "motor",
      alternative:
        "Toutes les factorisations et tous les développements se saisissent au clavier ; il n'y a pas d'appariement de facteurs par glisser-déposer.",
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
        "Tous les textes d'enseignement, exemples, exercices, évaluations et la tâche de transfert sur le cadre sont originaux.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Programme cité d'après les contenus officiels de mathématiques pour le développement et la factorisation.",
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
