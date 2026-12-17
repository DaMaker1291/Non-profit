import type { AuthoredLesson } from "../../../lesson-contract";

// Version française provisoire — Batch 43. Aucun enseignant francophone natif
// n'a encore relu cette leçon.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "order-ops",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Mathématiques GCSE, nombre : priorités opératoires, parenthèses et puissances",
    level: "Key Stage 2 à Key Stage 3",
    note: "Objectif rédigé d'après le contenu officiel publié ; aucun texte de programme n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Calculer une expression qui contient plusieurs opérations. Dire pourquoi la multiplication se fait avant l'addition.",
      evidence:
        "L'élève calcule 2 + 3 × 4 et trouve 14, puis dit que le produit est une quantité de douze à laquelle on ajoute le deux, au lieu de lire le trois comme un nombre séparé à additionner.",
    },
    {
      statement:
        "Utiliser les priorités opératoires, parenthèses comprises. La multiplication et la division ont le même rang : on avance de gauche à droite.",
      evidence:
        "L'élève calcule 12 ÷ 3 × 2 et trouve 8, pas 2, puis dit que la division se fait d'abord parce qu'elle est à gauche au même rang.",
    },
    {
      statement: "Ajouter des parenthèses à une expression pour qu'elle prenne une valeur demandée.",
      evidence:
        "L'élève met (3 + 4) × 5 entre parenthèses pour obtenir 35, et sait dire pourquoi la forme sans parenthèses donne 23.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "multiplication"],
    check: [
      {
        id: "o1",
        question: "Combien font 3 × 4, et combien de groupes de trois cela représente-t-il ?",
        answer: "Douze, soit quatre groupes de trois.",
        targets: ["multiplication"],
      },
      {
        id: "o2",
        question: "Dans 156, que vaut le 5 ?",
        answer: "Cinquante, parce qu'il occupe la colonne des dizaines.",
        targets: ["place-value"],
      },
    ],
  },

  introduction: {
    hook:
      "Deux personnes lisent les mêmes trois nombres. L'une obtient vingt. L'autre obtient quatorze. Aucune n'a fait d'erreur de calcul. Elles ne sont pas d'accord sur l'opération à faire d'abord. Une expression écrite n'a pas de ton de voix pour trancher.",
    why:
      "On utilise donc un ordre convenu. On l'appelle les priorités opératoires (ou l'organisation d'un calcul dans certains programmes africains). Cet ordre est publié et partagé par tous. Son rôle est de donner un seul sens à une expression. L'ordre n'est pas arbitraire. La multiplication reste une seule quantité parce que c'est déjà ce qu'elle décrit. Les parenthèses permettent à un problème de dire quelle quantité il vise. Apprends les raisons, et la règle demande moins de mémoire.",
  },

  explanation: [
    {
      heading: "Une expression doit avoir un seul sens",
      paragraphs: [
        "Une expression peut contenir plusieurs opérations. Pour la calculer, tout le monde doit la lire de la même façon. L'ordre est donc une règle convenue. C'est une convention, pas un choix personnel. Sans elle, deux personnes peuvent être honnêtement en désaccord. L'une lit deux plus trois fois quatre de gauche à droite et obtient vingt. L'autre multiplie d'abord et obtient quatorze. Un ordre convenu supprime ce doute. Toutes les calculatrices et tous les tableurs obéissent au même ordre.",
        "La multiplication lie plus fort, et pour une raison. Trois fois quatre est une seule quantité. C'est douze, soit quatre groupes de trois. Le deux devant s'ajoute une fois à cette quantité. Lire de gauche à droite traite le trois comme quelque chose à additionner. La somme compte alors plus que nécessaire. La convention protège le groupement que la multiplication signifie déjà.",
      ],
    },
    {
      heading: "Parenthèses, puis puissances, puis multiplications et divisions",
      paragraphs: [
        "Voici l'ordre. Les parenthèses d'abord. Puis les puissances, aussi appelées exposants. Puis les multiplications et les divisions. Puis les additions et les soustractions. Commence par les parenthèses les plus intérieures. Une parenthèse sert à dire que cette partie est une seule quantité. Les puissances viennent ensuite, parce qu'une puissance est une écriture courte de facteurs égaux. La multiplication et la division ont le même rang. L'addition et la soustraction ont le rang en dessous. Quand deux opérations ont le même rang, avance de gauche à droite.",
        "Une puissance est une écriture courte d'une multiplication répétée. Deux au cube signifie deux fois deux fois deux. Cela fait huit. La puissance est une seule quantité : calcule-la avant la multiplication autour. Dans trois plus deux au cube fois deux, la puissance donne huit. Puis huit fois deux font seize. Ajoute ensuite le trois une fois, et tu obtiens dix-neuf. La puissance ne s'applique qu'au nombre juste en dessous. Ce nombre s'appelle la base. L'exposant s'applique à la base seule, pas à toute l'expression.",
        "Le partage d'un rang compte plus qu'il n'y paraît. Douze divisé par trois fois deux font huit. Pas deux. La division se fait d'abord, puis la multiplication. Le deux n'est pas sous le signe de division. La soustraction fonctionne de la même façon. Dix moins trois moins deux font cinq. La première soustraction laisse sept. La seconde enlève deux à ce sept. Lis l'expression comme une suite d'étapes à chaque rang. Ne la lis pas comme une liste de symboles.",
      ],
    },
    {
      heading: "Tu peux ajouter des parenthèses, pas seulement les respecter",
      paragraphs: [
        "Les parenthèses ne servent pas seulement à être respectées. Tu peux en écrire. Deux, trois et quatre font quatorze quand la multiplication se fait d'abord. Ils font vingt quand tu mets l'addition entre parenthèses. Les mêmes nombres peuvent donc porter des valeurs différentes. Écrire une parenthèse est la façon dont un problème dit quelle quantité il vise. Remplace les nombres après avoir mis les parenthèses. Substituer, c'est remettre les nombres à leur place. C'est ainsi que tu vérifies que tu n'as pas changé la valeur.",
        "Les parenthèses sont donc un outil pour résoudre, pas une règle à subir. Tu peux partir d'une valeur cible. Puis demander quel groupement la produit. Suppose que trois plus quatre fois cinq doit être égal à trente-cinq. Alors l'addition doit être entre parenthèses. Seule la forme entre parenthèses additionne d'abord. Revenir de la cible est le raisonnement qu'une question sur les parenthèses demande. C'est aussi l'étape la plus souvent sautée.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "La multiplication est calculée avant l'addition, sans unité. La notation montre que 2 + 3 × 4 = 2 + 12 = 14.",
      notation: "2 + 3 × 4 = 14",
      caption:
        "Le produit est une seule quantité. Le deux s'ajoute donc une fois à douze. Il ne s'ajoute pas au trois.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body: "La parenthèse fait de 2 + 3 une seule quantité, sans unité. La notation montre que (2 + 3) × 4 = 5 × 4 = 20.",
      notation: "(2 + 3) × 4 = 20",
      caption:
        "La parenthèse change la quantité qui forme un groupe. La valeur change avec elle. Aucune des deux formes n'est fausse. Elles répondent à des questions différentes.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body: "Même rang, on lit de gauche à droite : division puis multiplication, sans unité. La notation montre que 12 ÷ 3 × 2 = 4 × 2 = 8.",
      notation: "12 ÷ 3 × 2 = 8",
      caption:
        "Quatre vient de la division. Le deux multiplie ce quatre. Lire le deux comme une partie du diviseur donnerait deux.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Calcule 2 + 3 × 4.",
      steps: [
        {
          move: "Cherche d'abord la multiplication : 3 × 4 = 12. C'est une quantité groupée.",
          why:
            "La multiplication lie plus fort que l'addition. Le produit est donc une seule quantité. Ce ne sont pas deux nombres traités l'un après l'autre.",
        },
        {
          move: "Ajoute le 2 à cette quantité : 2 + 12 = 14.",
          why:
            "Il ne reste qu'une addition. Elle s'applique au produit entier. Elle ne s'applique pas au trois seul.",
        },
        {
          move: "Essaie l'autre lecture : (2 + 3) × 4 = 20. Il faut écrire une parenthèse quand c'est cette valeur qu'on veut. Sans parenthèses, la valeur est 14.",
          why:
            "Voir les deux valeurs montre ce que fait une parenthèse. C'est une affirmation sur le groupement. Ce n'est pas une décoration pour faire propre.",
        },
      ],
      answer: "14",
    },
    {
      id: "w2",
      prompt: "Calcule 36 ÷ (2 + 4) × 3.",
      steps: [
        {
          move: "Calcule d'abord la parenthèse : 2 + 4 = 6.",
          why:
            "La parenthèse dit que la somme est une seule quantité. C'est cette quantité qui est divisée.",
        },
        {
          move: "Divise : 36 ÷ 6 = 6.",
          why:
            "La division et la multiplication ont le même rang. La division à gauche se fait avant la multiplication à droite.",
        },
        {
          move: "Multiplie le résultat par 3 : 6 × 3 = 18. Vérifie en inversant : 18 ÷ 3 × 6 = 36.",
          why:
            "L'inverse redonne le nombre de départ. Cela confirme ensemble l'ordre des rangs et la parenthèse.",
        },
      ],
      answer: "18",
    },
    {
      id: "w3",
      prompt: "Calcule 3 + 2³ × 2.",
      steps: [
        {
          move: "Calcule d'abord la puissance : 2³ = 2 × 2 × 2 = 8.",
          why:
            "Une puissance est une multiplication compacte. C'est donc une seule quantité, et elle passe avant les opérations autour.",
        },
        {
          move: "Multiplie le 8 par 2 : 8 × 2 = 16.",
          why:
            "La multiplication passe avant l'addition. Termine donc le produit avant d'ajouter le 3.",
        },
        {
          move: "Ajoute le 3 au produit : 3 + 16 = 19.",
          why:
            "Le 3 est en dehors du produit. Il s'ajoute une fois à la quantité entière, pas à la base de la puissance.",
        },
      ],
      answer: "19",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "On lit toute expression de gauche à droite, donc 2 + 3 × 4 = 20.",
      whyItFails:
        "La lecture de gauche à droite départage une égalité. Elle ne s'applique qu'aux opérations de même rang. La multiplication passe avant l'addition, parce que le produit est déjà un groupe de douze. Le deux s'ajoute une fois à ce groupe. Utiliser le départage trop tôt ajoute le deux au trois. Ce n'est plus la même expression que celle qui est écrite.",
      correction:
        "Repère d'abord le rang le plus élevé dans l'expression. Les parenthèses d'abord. Puis les puissances. Puis les multiplications et divisions. N'utilise la lecture de gauche à droite que lorsque deux opérations ont ce même rang.",
      contrast: {
        wrong: "2 + 3 × 4 = 20, en additionnant d'abord parce que le deux est à gauche",
        right: "2 + 3 × 4 = 14, parce que 3 × 4 est une quantité de douze",
      },
    },
    {
      id: "m2",
      belief: "La division passe avant la multiplication, donc 12 ÷ 3 × 2 = 2.",
      whyItFails:
        "La division et la multiplication ont le même rang. Aucune n'est plus forte. Douze divisé par trois font quatre. Multiplier ce quatre par deux donne huit. Lire le deux comme une partie du diviseur transforme l'expression en douze divisé par six. C'est une autre question, avec une autre réponse.",
      correction:
        "Traite la multiplication et la division comme un seul rang. Dans ce rang, avance de gauche à droite. Un signe de division ne s'applique qu'au nombre juste après lui. Il ne prend jamais une multiplication qui suit.",
      contrast: {
        wrong: "12 ÷ 3 × 2 = 2, en multipliant d'abord le diviseur par deux",
        right: "12 ÷ 3 × 2 = 8, en divisant d'abord parce que la division est à gauche",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Calcule 5 + 2 × 6.",
      hint: "Repère le rang le plus élevé dans l'expression avant de calculer.",
      answer: "17, parce que 2 × 6 font douze et cinq de plus font dix-sept",
      feedback: {
        correct: "La multiplication a été traitée comme une seule quantité, puis ajoutée une fois.",
        incorrect:
          "Deux fois six font douze, et le cinq s'ajoute à ce douze, pas au deux.",
      },
    },
    {
      id: "p2",
      prompt: "Calcule (8 − 3) × 4.",
      hint: "La parenthèse dit quelle partie forme une seule quantité.",
      answer: "20, parce que la parenthèse donne cinq et cinq fois quatre font vingt",
      feedback: {
        correct: "La parenthèse a été calculée d'abord, donc la multiplication s'applique à toute la différence.",
        incorrect:
          "Huit moins trois font cinq, et la parenthèse fait de cette différence la quantité multipliée.",
      },
    },
    {
      id: "p3",
      prompt: "Place des parenthèses pour que 3 + 4 × 5 soit égal à 35.",
      hint: "Pars de la cible : quelle quantité doit être multipliée par cinq ?",
      answer: "(3 + 4) × 5 = 35",
      feedback: {
        correct: "La parenthèse a fait de la somme la quantité multipliée, ce que la cible demandait.",
        incorrect:
          "Pour obtenir trente-cinq, il faut multiplier sept par cinq, donc l'addition doit être entre parenthèses.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcule 4 + 6 ÷ 2.",
      modelAnswer: "7",
      marking: [
        "Effectue la division avant l'addition, parce que la division passe avant l'addition.",
        "Donne le résultat 7.",
      ],
      check: { accepted: ["7"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un élève écrit 3 + 4 × 5 = 35 et dit qu'il a additionné d'abord parce que l'addition vient en premier dans l'expression. Explique ce qui ne va pas. Donne la valeur correcte. Dis ce qui rendrait 35 correct.",
      modelAnswer:
        "L'addition ne passe pas avant la multiplication ; la position d'un symbole dans l'expression ne décide pas de son rang. Quatre fois cinq est une seule quantité de vingt, et ajouter trois donne 23. Pour obtenir 35, il faudrait multiplier sept par cinq, ce qui demande de mettre l'addition entre parenthèses : (3 + 4) × 5 = 35. L'élève a utilisé l'ordre de gauche à droite là où il ne s'applique pas.",
      marking: [
        "Dit que la multiplication passe avant l'addition, quelle que soit sa position.",
        "Donne la valeur correcte, 23.",
        "Écrit la forme entre parenthèses (3 + 4) × 5 et explique qu'elle change la quantité multipliée.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Calcule 5 + 3 × 2².",
      modelAnswer: "17",
      marking: [
        "Calcule la puissance 2² comme 4 avant de multiplier.",
        "Multiplie 3 × 4 = 12, puis ajoute 5 au produit pour obtenir 17.",
      ],
      check: { accepted: ["17"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un taxi facture 3 € fixes plus 2 € par kilomètre parcouru. Un élève calcule la course de sept kilomètres comme (3 + 2) × 7 = 35 et dit que la parenthèse ne change rien. Donne le prix correct et explique quelle quantité la parenthèse a changée.",
      whyItTransfers:
        "L'élève doit lire une règle écrite, décider quelle quantité est fixe et quelle quantité est par kilomètre, puis exprimer cette décision dans l'ordre des opérations. Aucun calcul sur la page ne montre si cette lecture a été faite.",
      answer:
        "La course coûte 17 €, parce que 3 + 2 × 7 multiplie le deux par sept kilomètres puis ajoute les trois fixes. La parenthèse transforme cinq en tarif par kilomètre et facture le montant fixe sept fois ; les 3 € fixes ne sont facturés qu'une fois, donc ils doivent rester en dehors de la multiplication.",
      marking: [
        "Donne 17 €.",
        "Explique que seul le 2 € est multiplié par les sept kilomètres.",
        "Nomme ce que la parenthèse a changé : elle a mis la charge fixe dans le tarif.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Calcule 24 ÷ 4 + 2.",
      answer: "8, parce que la division donne six et deux de plus font huit.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Calcule 2 × (7 − 3) + 5.",
      answer: "13, parce que la parenthèse donne quatre, deux fois quatre font huit, et cinq de plus font treize.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Calcule 5 + 3 × (8 − 2), en nommant l'ordre dans lequel tu calcules chaque partie.",
      answer:
        "23. La parenthèse donne six, la multiplication donne dix-huit, et l'addition donne vingt-trois ; la multiplication se fait avant l'addition en dehors de la parenthèse.",
      when: "month-later",
    },
  ],

  summary: [
    "Une expression a une seule lecture convenue. Tous ceux qui la calculent obtiennent la même valeur.",
    "Les parenthèses d'abord. Puis les puissances, aussi appelées exposants. Puis les multiplications et divisions. Puis les additions et soustractions.",
    "La multiplication et la division ont le même rang. L'addition et la soustraction aussi. Dans un même rang, avance de gauche à droite.",
    "Tu peux ajouter des parenthèses pour dire quelle quantité tu vises. Revenir de la cible montre où elles vont.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque étape est annoncée avec l'opération nommée et la quantité qu'elle a produite, pour que le rang soit entendu comme une décision et non comme un ordre de symboles.",
    },
    {
      need: "dyslexia",
      alternative:
        "Les parenthèses sont décrites en mots à côté de l'expression, et chaque exemple indique quelle quantité est traitée avant que le calcul apparaisse.",
    },
    {
      need: "motor",
      alternative:
        "Les réponses se tapent une valeur à la fois, pour que l'expression soit calculée étape par étape au lieu d'une seule case qui demande toute la chaîne.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Rédigé pour OpenMind.",
      reproduction: "none",
      note: "Toutes les explications, exemples, exercices et évaluations de cette leçon sont originaux et appartiennent à OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Périmètre cité d'après le contenu officiel publié de mathématiques GCSE pour le domaine des nombres.",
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
