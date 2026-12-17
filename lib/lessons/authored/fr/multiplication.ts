import type { AuthoredLesson } from "../../../lesson-contract";

// French draft of the multiplication lesson. Machine draft; no native French
// teacher has reviewed it. Terms follow the French programme: facteur, produit,
// valeur positionnelle, retenue, loi commutative, loi distributive.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "multiplication",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Programme de mathématiques, nombre : multiplication et méthodes écrites",
    level: "Cycle 3 à cycle 4",
    note: "Objectif rédigé à partir du contenu officiel de la discipline ; aucun texte du programme n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Multiplier un nombre à deux chiffres par un nombre à un chiffre. Le décomposer selon la valeur positionnelle.",
      evidence:
        "L'élève calcule 23 × 4 = 92 en faisant séparément 20 × 4 et 3 × 4, au lieu de compter 23 quatre fois.",
    },
    {
      statement:
        "Multiplier deux nombres à deux chiffres. Commencer le deuxième produit partiel une colonne à gauche.",
      evidence:
        "L'élève calcule 23 × 14 = 322 et explique pourquoi le deuxième produit partiel vaut 230 et non 23.",
    },
    {
      statement:
        "Dire quand une multiplication rend un nombre plus petit. Prévoir la taille d'un produit avant de le calculer.",
      evidence:
        "L'élève dit que multiplier par un nombre inférieur à un prend une partie de la quantité, donc 0,5 × 0,5 = 0,25 et non 2,5.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "addition"],
    check: [
      {
        id: "d1",
        question: "Dans 23, que vaut le chiffre 2 ?",
        answer: "Vingt, parce qu'il occupe la colonne des dizaines.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "Si on déplace un chiffre d'une colonne vers la gauche, que devient sa valeur ?",
        answer: "Elle devient dix fois plus grande ; c'est pourquoi un produit partiel se décale d'une colonne.",
        targets: ["place-value"],
      },
      {
        id: "d3",
        question: "Combien font 7 × 8, et combien font 230 + 92 ?",
        answer:
          "56 et 322. La méthode suppose que les tables et l'addition en colonnes sont connues ; elle ne les réenseigne pas. Si 7 × 8 n'est pas sûr, construis-le comme 5 × 8 plus 2 × 8. Si 230 + 92 n'est pas sûr, additionne d'abord les dizaines et les unités en colonnes ; les deux chemins donnent le même produit.",
        targets: [],
      },
      {
        id: "d4",
        question: "Combien font 20 + 3 ?",
        answer:
          "23. Le découpage de 23 en 20 et 3 est le geste que la méthode utilise. S'il n'est pas évident, montre-le avec deux dizaines et trois unités, puis réunis-les.",
        targets: ["addition"],
      },
    ],
  },

  introduction: {
    hook:
      "Une salle contient quatorze rangées de vingt-trois chaises. Personne ne compte chaque chaise. Les places forment un rectangle. On peut découper ce rectangle en morceaux faciles à compter : dix rangées de vingt-trois, puis quatre rangées de vingt-trois.",
    why:
      "La multiplication réunit des groupes égaux. Les méthodes écrites découpent un rectangle en morceaux que tu connais déjà. C'est pourquoi la valeur positionnelle compte ici. On peut séparer le résultat en une partie des dizaines et une partie des unités, puis réunir les parties. Cela explique aussi pourquoi une multiplication peut rendre un nombre plus petit. La leçon demande deux acquis : les tables et l'addition en colonnes. La troisième question de départ les vérifie. Si l'un manque, elle indique un chemin pour le reconstruire.",
  },

  explanation: [
    {
      heading: "La multiplication réunit des groupes égaux",
      paragraphs: [
        "La multiplication est un moyen rapide de réunir des groupes égaux. Quatre groupes de trois font douze. Chaque groupe contient exactement le même nombre. L'addition répétée donne ici le même total : 3 + 3 + 3 + 3 = 12. Sept répondrait à 4 + 3, ce qui est une autre question. Un tableau de points est une autre image de la même chose. Imagine quatre rangées de trois jetons. Le produit est le nombre total de jetons. Ici, le produit est douze.",
        "Les tables retiennent ces faits. Savoir que 6 × 7 = 42 fait gagner du temps ensuite : on peut factoriser, estimer et repérer des régularités sans reconstruire chaque produit. Un fait mémorisé libère l'attention pour la méthode écrite. Les facteurs sont les nombres que l'on multiplie. Dans 4 × 3, les facteurs sont 4 et 3. Échanger leur ordre ne change pas le résultat : c'est la loi commutative.",
      ],
    },
    {
      heading: "Décomposer selon la valeur positionnelle",
      paragraphs: [
        "23 × 4 paraît difficile au premier regard. 23 n'est pas un fait des tables. On le décompose donc en 20 et 3. Décomposer, c'est séparer selon la valeur positionnelle. Quatre groupes de 20 font 80. Quatre groupes de 3 font 12. 80 + 12 = 92. Le découpage est juste parce que les parties se réunissent pour redonner 23. Chaque partie reçoit le même multiplicateur, 4. La loi distributive justifie ce geste.",
        "La méthode de la grille dessine ce découpage sous forme de rectangle. Imagine un rectangle de 23 de long et 4 de large, coupé en deux. Un bloc mesure 20 × 4 et contient 80. L'autre mesure 3 × 4 et contient 12. La somme des deux blocs donne 92. La multiplication posée écrit le même travail en colonnes. Quand 4 × 3 = 12, le 12 dépasse la colonne des unités. Dix unités deviennent une dizaine : on retient 1. Cette dizaine s'ajoute ensuite à la colonne des dizaines. La retenue fonctionne parce que dix unités valent une dizaine. C'est un échange, pas une règle magique. La méthode de la grille suppose que chaque chiffre garde sa valeur positionnelle : 20 est deux dizaines, pas un 2.",
      ],
    },
    {
      heading: "Le deuxième produit partiel se décale d'une colonne",
      paragraphs: [
        "Multiplions maintenant 23 par 14. Imagine quatorze rangées de vingt-trois chaises. Coupe les quatorze rangées en dix rangées et quatre rangées. Dix rangées de 23 font 230. Quatre rangées font 92, comme avant. Additionne les parties : 230 + 92 = 322. Ces deux morceaux sont les produits partiels. Le 1 de 14 vaut dix, pas un. C'est pourquoi le deuxième produit partiel se décale d'une colonne vers la gauche. Écrire 23 sans ce décalage est l'erreur classique : on traite une dizaine comme une unité.",
        "Une grille complète pour 23 × 14 montre quatre blocs : 10 × 20, 10 × 3, 4 × 20 et 4 × 3. Leurs valeurs sont 200, 30, 80 et 12. Le total est encore 322. L'ordre des facteurs ne change pas le produit : 8 × 5 = 5 × 8 = 40. Le modèle d'aire suppose que les côtés gardent une longueur constante et que les blocs s'emboîtent sans trou ni chevauchement.",
      ],
    },
    {
      heading: "Prévoir la taille avant de calculer",
      paragraphs: [
        "Une multiplication ne rend pas toujours un nombre plus grand. Multiplier par un nombre inférieur à un prend une fraction de la quantité. La moitié d'une moitié est un quart, donc 0,5 × 0,5 = 0,25. C'est quatre fois plus petit que 0,5 × 2. La méthode écrite s'applique encore : multiplie les chiffres comme des entiers, puis place la virgule. Compte les décimales des deux facteurs pour la placer. Cinq dixièmes fois cinq dixièmes a deux décimales dans son résultat. Une estimation rapide repère une virgule mal placée. Quarante fois trente font mille deux cents, donc un résultat à quatre chiffres est plausible. Le même principe vaut pour la multiplication posée des décimaux.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "La notation montre 23 × 4 décomposé en (20 × 4) + (3 × 4), soit 80 + 12 = 92, sans unité. La retenue passe dans la colonne des dizaines.",
      notation: "23 × 4 = (20 × 4) + (3 × 4) = 80 + 12 = 92",
      caption:
        "Le rectangle se coupe en vingt fois quatre et trois fois quatre. Le douze des unités donne une dizaine. Cette dizaine passe dans la colonne des dizaines.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Le rectangle de 14 sur 23 est coupé en quatre blocs, sans unité. La notation montre que (10 + 4) × (20 + 3) donne 200 + 30 + 80 + 12.",
      notation: "(10 + 4) × (20 + 3) = 200 + 30 + 80 + 12",
      caption:
        "Quatre blocs, quatre produits partiels. Le bloc 200 est celui que représente la ligne décalée.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body:
        "La droite montre quatre sauts de 20 et quatre sauts de 3, sans unité. La notation dit que 4 × 20 = 80, 4 × 3 = 12 et 80 + 12 = 92.",
      notation: "4 × 20 = 80 ; 4 × 3 = 12 ; 80 + 12 = 92",
      caption:
        "Les sauts ne sont pas quatre sauts de 23 dessinés à l'échelle. Ce sont les mêmes quatre groupes, séparés selon la valeur positionnelle. Quatre fois vingt atteint quatre-vingts. Quatre fois trois ajoute douze. Les parties se rejoignent à quatre-vingt-douze.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Calcule 23 × 4.",
      steps: [
        {
          move: "Décompose 23 en 20 et 3 avant de multiplier.",
          why:
            "Vingt-trois n'est pas un fait que tu connais par cœur. Vingt et trois le sont. Le découpage transforme un produit difficile en deux produits faciles.",
        },
        {
          move: "Multiplie chaque partie par 4. 20 × 4 = 80. 3 × 4 = 12.",
          why:
            "Les deux parties reçoivent le même 4. Ensemble, elles forment le nombre entier. Multiplier une seule partie répondrait à une autre question.",
        },
        {
          move: "Additionne les parties : 92. La retenue de 1 vient du 12 et passe dans la colonne des dizaines.",
          why:
            "Quatre-vingts et douze font quatre-vingt-douze. La dizaine contenue dans le douze explique la retenue. On n'écrit pas douze dans la colonne des unités.",
        },
      ],
      answer: "92",
    },
    {
      id: "w2",
      prompt: "Calcule 23 × 14.",
      steps: [
        {
          move: "Décompose 14 en 10 et 4. Multiplie 23 par chaque partie.",
          why:
            "Quatorze rangées de vingt-trois, c'est dix rangées plus quatre rangées. Le découpage garde chaque produit assez petit pour être sûr.",
        },
        {
          move: "Quatre rangées donnent 92. Dix rangées donnent 230. Multiplier par dix décale chaque chiffre d'une colonne vers la gauche.",
          why:
            "Le 1 de 14 est dans la colonne des dizaines. Il multiplie par dix, pas par un. C'est ce décalage qui fait commencer la deuxième ligne une colonne à gauche.",
        },
        {
          move: "Additionne les deux produits partiels : 230 + 92 = 322.",
          why:
            "Les deux parties sont les deux morceaux d'un même rectangle. Leur total est le nombre de chaises. Écrire 23 au lieu de 230 perd deux cents.",
        },
      ],
      answer: "322",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "La deuxième ligne de la méthode écrite est le produit des unités écrit une deuxième fois.",
      whyItFails:
        "La deuxième ligne est multipliée par le chiffre des dizaines. Chaque chiffre y est donc dix fois plus grand. 23 × le 1 de 14 vaut 230, pas 23. Oublier le décalage perd deux cents. Alors 23 × 14 donnerait 115, environ un tiers du vrai résultat.",
      correction:
        "Écris un zéro dans la colonne des unités de la deuxième ligne, ou commence-la une colonne à gauche. Dis à voix haute que cette ligne compte des dizaines. Le placement fait partie du calcul ; ce n'est pas un choix de mise en page.",
      contrast: {
        wrong: "23 × 14 = 23 + 92 = 115",
        right: "23 × 14 = 230 + 92 = 322",
      },
    },
    {
      id: "m2",
      belief: "Multiplier rend toujours un nombre plus grand. Un produit doit donc être plus grand que les deux facteurs.",
      whyItFails:
        "Une multiplication augmente une quantité seulement quand le multiplicateur est supérieur à un. La moitié d'une moitié est un quart, donc 0,5 × 0,5 = 0,25, plus petit que chaque facteur. Un élève qui pense le contraire accepte une virgule au mauvais endroit : 2,5 correspond à son attente, 0,25 non.",
      correction:
        "Prévois la taille avant de calculer. Deux dixièmes de trois dixièmes doivent être inférieurs à trois dixièmes. Si les chiffres donnent un résultat plus grand, la virgule est mal placée. La prévision le repère.",
      contrast: {
        wrong: "0,5 × 0,5 = 2,5, parce que multiplier agrandit",
        right: "0,5 × 0,5 = 0,25, parce que la moitié d'une moitié est un quart",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Calcule 68 × 7.",
      hint: "Décompose 68 en 60 et 8, puis multiplie chaque partie par 7.",
      answer: "476, parce que 60 × 7 = 420 et 8 × 7 = 56",
      feedback: {
        correct: "Le découpage selon la valeur positionnelle a gardé les deux produits dans les tables.",
        incorrect: "Soixante fois sept font 420 et huit fois sept font 56 ; en les additionnant, on obtient 476.",
      },
    },
    {
      id: "p2",
      prompt: "Calcule 34 × 12. Dis pourquoi la deuxième ligne commence une colonne à gauche.",
      hint: "Douze, c'est dix et deux. Multiplie par chaque partie et aligne les résultats selon la valeur positionnelle.",
      answer: "408, parce que 34 × 10 = 340 et 34 × 2 = 68",
      feedback: {
        correct: "Tu as placé le produit des dizaines à la valeur qui lui correspond.",
        incorrect: "Le 1 de 12 vaut dix, donc 34 × 1 vaut 340, pas 34.",
      },
    },
    {
      id: "p3",
      prompt: "Sans calculer, décide si 0,4 × 0,6 est plus grand ou plus petit que 0,4.",
      hint: "Le multiplicateur est inférieur à un : demande quelle fraction de 0,4 tu prends.",
      answer: "Plus petit, parce que six dixièmes de 0,4 sont une partie de 0,4",
      feedback: {
        correct: "La prévision est le contrôle qui repère une virgule mal placée.",
        incorrect: "Tu prends six dixièmes de 0,4, ce qui doit être plus petit que 0,4.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcule 36 × 17.",
      modelAnswer: "612",
      marking: [
        "Multiplie par le chiffre des dizaines en le traitant comme des dizaines, avec un décalage d'une colonne : 36 × 10 = 360, pas 36.",
        "Additionne les deux produits partiels : 360 + 252 = 612.",
      ],
      check: { accepted: ["612"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un élève calcule 23 × 14 = 115 en écrivant 23 puis 92 à la ligne suivante, avant d'additionner. Explique l'erreur et donne le bon résultat.",
      modelAnswer:
        "La deuxième ligne est le produit de 23 par le 1 de 14, et ce 1 vaut dix : la ligne doit donc être 230 et non 23. Quatorze rangées de vingt-trois, c'est dix rangées de vingt-trois plus quatre rangées, soit 230 + 92 = 322. Le 115 de l'élève est la somme de quatre rangées et d'une rangée : il compte cinq rangées au lieu de quatorze.",
      marking: [
        "Identifie que le 1 de 14 multiplie comme dix, pas comme un.",
        "Écrit le deuxième produit partiel comme 230, ou explique le décalage de colonne.",
        "Donne 322 et le relie aux deux parties du rectangle.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Sans calculer le produit, décide si 0,6 × 0,8 est plus grand ou plus petit que 0,6. Explique ta décision.",
      modelAnswer:
        "C'est plus petit. 0,8 est inférieur à un, donc multiplier par 0,8 prend huit dixièmes de 0,6 au lieu de l'augmenter. Une partie d'une quantité positive est plus petite que la quantité entière : le produit vaut 0,48, sous 0,6.",
      marking: [
        "Dit que 0,8 est inférieur à un, donc l'opération prend une partie de 0,6.",
        "Conclut que le produit est plus petit que 0,6, pas plus grand.",
        "Donne 0,48 comme valeur cohérente.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Calcule 27 × 43.",
      modelAnswer: "1161",
      marking: [
        "Décompose 43 en 40 et 3, en gardant la valeur des dizaines du 4.",
        "Utilise 27 × 40 = 1 080 et 27 × 3 = 81, puis les additionne pour obtenir 1 161.",
      ],
      check: { accepted: ["1161", "1,161", "1 161"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un carreleur recouvre un sol de douze carreaux de large et trente-quatre carreaux de long. Il a 400 carreaux dans sa camionnette. Fais une multiplication que tu peux justifier. Décide si la camionnette en contient assez. Explique comment tu sais que le résultat est de la bonne taille.",
      whyItTransfers:
        "Les nombres demandent la méthode à deux chiffres, la question demande une décision plutôt qu'un produit, et l'élève doit justifier la taille du résultat dans une situation où une erreur coûte cher.",
      answer:
        "Le sol demande 408 carreaux, parce que 34 × 10 = 340 et 34 × 2 = 68. La camionnette en contient 400 : il en manque huit. L'estimation d'environ 400 confirme la taille.",
      marking: [
        "Multiplie 34 par 12 en décomposant 12 en dix et deux.",
        "Donne 408 et le compare à 400.",
        "Énonce la décision, que la camionnette en manque, en cohérence avec le produit.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Calcule 46 × 3.",
      answer: "138, parce que 40 × 3 = 120 et 6 × 3 = 18.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Sans calculer, 0,7 × 0,8 est-il plus grand ou plus petit que 0,7 ?",
      answer: "Plus petit, parce que huit dixièmes de 0,7 en sont une partie.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Un rectangle mesure 18 carreaux de large et 24 carreaux de long. Calcule son aire et explique les deux produits partiels.",
      answer:
        "432 carreaux. Décompose 24 en 20 et 4 : 18 × 20 = 360 et 18 × 4 = 72 ; les deux produits partiels donnent 432.",
      when: "month-later",
    },
  ],

  summary: [
    "La multiplication réunit des groupes égaux. Le rectangle en est l'image naturelle.",
    "Décomposer un nombre selon la valeur positionnelle transforme un produit difficile en deux produits faciles.",
    "Le chiffre des dizaines compte des dizaines. Son produit partiel se décale donc d'une colonne vers la gauche.",
    "Multiplier par un nombre inférieur à un prend une partie : le produit est plus petit.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque produit partiel est annoncé avec le multiplicateur qui l'a produit, de sorte que le décalage de colonne soit décrit et non seulement vu.",
    },
    {
      need: "dyslexia",
      alternative:
        "Le modèle d'aire porte les quatre produits partiels, et la méthode écrite est montrée à côté avec les mêmes étiquettes.",
    },
    {
      need: "motor",
      alternative:
        "Les produits partiels peuvent être saisis un par ligne, l'alignement des colonnes étant géré par la page : la méthode ne se perd pas dans des erreurs d'espacement.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Écrit pour OpenMind.",
      reproduction: "none",
      note: "Toutes les explications, exemples, exercices et évaluations de cette leçon sont originaux et appartiennent à OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Périmètre cité d'après le contenu officiel de mathématiques du GCSE pour le nombre.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-04",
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
