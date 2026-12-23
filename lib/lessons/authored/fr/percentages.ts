import type { AuthoredLesson } from "../../../lesson-contract";

// Version française provisoire — Batch 43. Aucun enseignant francophone natif
// n'a encore relu cette leçon.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "percentages",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Mathématiques GCSE, nombre : pourcentages, variation en pourcentage et pourcentages inverses",
    level: "Étape clé 2 à étape clé 4",
    note: "Objectif rédigé d'après le contenu officiel publié ; aucun texte de programme n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Passer d'une fraction à un nombre décimal et à un pourcentage, et inversement. Dire pourquoi un pourcentage est une part sur cent.",
      evidence:
        "L'élève explique que 85 %, 0,85 et 85/100 sont la même valeur écrite de trois façons, et dit que le dénominateur est fixé à 100 pour que deux quantités puissent être comparées.",
    },
    {
      statement: "Calculer un pourcentage d'une quantité. Utiliser des parts de dix pour cent ou un seul multiplicateur.",
      evidence:
        "L'élève calcule 15 % de 40 et trouve 6, soit en ajoutant 10 % et 5 % de 40, soit en multipliant 40 par 0,15, et sait vérifier le résultat avec un ordre de grandeur de dix pour cent.",
    },
    {
      statement:
        "Utiliser un multiplicateur pour appliquer une variation en pourcentage, et pour l'inverser. Dire pourquoi une hausse et une baisse égales ne s'annulent pas.",
      evidence:
        "L'élève retrouve le prix initial à partir de 48 € après une remise de 20 % en divisant par 0,8, et dit qu'une hausse de 20 % suivie d'une baisse de 20 % multiplie par 1,2 puis 0,8 pour donner 0,96 du départ.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["fractions", "decimals"],
    check: [
      {
        id: "pc1",
        question: "Que t'apprend le 4 dans trois quarts ?",
        answer: "Que le tout est découpé en quatre parts égales et que chaque part est un quart.",
        targets: ["fractions"],
      },
      {
        id: "pc2",
        question: "Écris 0,25 sous forme de fraction irréductible.",
        answer: "Un quart, parce que 25 centièmes se simplifient en un quart.",
        targets: ["decimals"],
      },
    ],
  },

  introduction: {
    hook:
      "Deux magasins annoncent tous les deux 15 % de remise. L'un l'applique à un article de 40 €. L'autre à un article de 400 €. Le pourcentage est le même. L'économie ne l'est pas. Un pourcentage n'est pas une quantité. C'est une part d'un tout, comptée en centièmes.",
    why:
      "C'est ce qui rend les pourcentages utiles. La moitié d'une petite classe et la moitié d'une grande classe sont deux nombres différents. C'est la même part. Pour comparer des parts, il faut une unité commune. Un pourcentage est cette unité : un centième du tout. Lis-le comme une part, pas comme un nombre isolé. Alors trois tâches deviennent une seule compétence. Changer de forme, calculer un pourcentage et appliquer une variation utilisent tous des multiplicateurs.",
  },

  explanation: [
    {
      heading: "Un pourcentage est une part comptée en centièmes",
      paragraphs: [
        "Les mots pour cent signifient sur cent. Un pourcentage écrit une part avec un dénominateur fixé à cent. Donc 15 % nomme quinze centièmes du tout. Cela correspond à la fraction 15/100 et au nombre décimal 0,15. Trois façons d'écrire une valeur restent une seule valeur. Comme le nombre du bas ne bouge jamais, deux pourcentages se comparent équitablement. Une remise et une note de test comptent toutes deux des centièmes de leur propre tout. Le centième est l'unité commune qui rend cette comparaison juste. Deux fractions avec des dénominateurs différents sont difficiles à comparer. Les écrire toutes les deux sur 100 les met sur le même pied.",
        "Une part peut aussi être plus grande qu'un tout. Un prix peut augmenter de 120 %, soit 1,2 fois l'ancien prix. Une part d'une classe ne peut pas dépasser 100 %, en revanche. Un pourcentage inférieur à 1 est petit, pas nul. Un demi pour cent de 400 vaut 2, parce que 0,005 × 400 = 2. Les fractions se changent en pourcentages de la même façon. Ramène la fraction à un dénominateur de 100, ou multiplie par 100. Trois quarts font soixante-quinze centièmes, donc 75 %. Une note de 80 % signifie 80 points sur 100 possibles. Rappelle-toi qu'un pourcentage agit toujours sur son propre tout. La même part de deux touts différents donne deux quantités différentes.",
      ],
    },
    {
      heading: "Un pourcentage d'une quantité est une multiplication",
      paragraphs: [
        "Pour calculer un pourcentage d'une quantité, transforme le pourcentage en nombre décimal et multiplie. Quinze pour cent de quarante font 40 × 0,15, ce qui donne 6. Découper le pourcentage marche aussi, et ne demande pas de calculatrice. Dix pour cent de quarante font 4. La part de 5 % est la moitié de 4, donc 2. Ajoute 4 et 2 pour obtenir 6. Le découpage marche parce que 15 % est 10 % plus 5 %. Ce découpage suppose que les parts se rajoutent au pourcentage entier. Le multiplicateur 0,15 est quinze centièmes, il fait donc le même travail.",
        "Une part de dix pour cent donne une vérification rapide de l'ordre de grandeur. Dix pour cent, c'est un dixième de la quantité. Donc 15 % de 40 doit se situer un peu au-dessus de 4. Six passe cette vérification, soixante ne la passe pas. La vérification montre aussi pourquoi deux pourcentages peuvent tromper. Quinze pour cent d'une grande quantité peut dépasser 40 % d'une petite. Arrondis d'abord les nombres, puis vérifie que la réponse exacte paraît raisonnable. La multiplication tranche la comparaison. Compare les multiplicateurs plutôt que les deux pourcentages, et le plus grand résultat devient clair.",
      ],
    },
    {
      heading: "Une variation est un multiplicateur : inverse-la en divisant",
      paragraphs: [
        "Une hausse de vingt pour cent multiplie par 1,2. Une baisse de vingt pour cent multiplie par 0,8. Deux variations de suite signifient deux multiplicateurs, et on les multiplie. Une hausse puis une baisse égale donnent 1,2 × 0,8 = 0,96. La quantité finale est quatre-vingt-seize centièmes du départ, pas le départ lui-même. Essaie avec quarante euros. Le prix monte à 48 €, puis descend à 38,40 €. Multiplier deux multiplicateurs suppose que chaque pourcentage agit sur la nouvelle quantité. Le second pourcentage agit sur le prix augmenté. Les deux variations ne s'annulent donc pas. Les questions d'intérêts et de taxes utilisent la même idée de multiplicateur.",
        "Les questions de pourcentage inverse font le chemin à l'envers. Cela suppose que la remise a été calculée à partir du prix avant son application. Un manteau coûte 48 € après une remise de vingt pour cent. Les 48 € sont quatre-vingts pour cent du prix avant la vente. Divise donc 48 € par 0,8, ce qui donne 60 €. Ajouter vingt pour cent à 48 € est une erreur fréquente. Cela donne 57,60 €, et vingt pour cent de remise sur ce prix donne 46,08 €. Garde le multiplicateur et divise par lui pour revenir en arrière. Puis multiplie par 1,2 pour rajouter vingt pour cent.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.area-model",
      body:
        "La grille de 100 carrés montre 15 carrés coloriés, soit 15 % du tout. La notation dit que 15 % de 40 vaut 6, sans unité.",
      notation: "15 % de 40 = 6",
      caption:
        "Quinze carrés sur cent, c'est quinze centièmes. Appliqué à quarante, chaque carré vaut 0,4. Quinze carrés font 6.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 40,
          ticks: [
            { value: 0, label: "0" },
            { value: 10, label: "10" },
            { value: 20, label: "20" },
            { value: 30, label: "30" },
            { value: 40, label: "40" },
          ],
          marks: [{ value: 6, label: "6 = 15 % de 40" }],
        },
        caption:
          "Six est quinze centièmes du chemin de 0 à 40. Donc 6 est 15 % de 40. Les graduations coupent le tout en quatre parts de dix. Six se trouve entre 0 et 10, un peu après la moitié. La grille de cent carrés colore la même part.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body: "On découpe 15 % en 10 % et 5 %, sans unité. La notation montre que 10 % de 40 vaut 4, 5 % vaut 2, et le total vaut 6.",
      notation: "15 % de 40 = 10 % + 5 % = 4 + 2 = 6",
      caption:
        "Dix pour cent, c'est un dixième de la quantité. Cinq pour cent en est la moitié. Le découpage et le multiplicateur 0,15 sont d'accord.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body: "Une hausse de 20 % puis une baisse de 20 % sont deux multiplicateurs, sans unité. La notation montre que 40 × 1,2 × 0,8 = 38,40 : le résultat n'est pas 40.",
      notation: "40 × 1,2 × 0,8 = 38,40",
      caption:
        "Le second multiplicateur agit sur le prix augmenté, pas sur le départ. Ensemble, ils donnent 0,96 du départ, pas 1.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Calcule 15 % de 40.",
      steps: [
        {
          move: "Lis le pourcentage comme une part. 15 %, c'est quinze centièmes, ou 0,15.",
          why:
            "Un pourcentage est une fraction. Son dénominateur est fixé à 100. Divise par 100 pour écrire le nombre décimal.",
        },
        {
          move: "Multiplie la quantité par cette part. 40 × 0,15 = 6.",
          why:
            "Un pourcentage d'une quantité est cette part de la quantité. L'opération est une multiplication, pas une règle séparée.",
        },
        {
          move: "Vérifie avec le découpage. 10 % de 40 font 4. 5 % font 2. Donc 4 + 2 = 6.",
          why:
            "Deux chemins sont d'accord. La réponse est aussi proche d'un dixième par dix pour cent. Cela la rend fiable.",
        },
      ],
      answer: "6",
    },
    {
      id: "w2",
      prompt: "Un manteau coûte 48 € après une remise de 20 %. Calcule son prix avant la remise.",
      steps: [
        {
          move: "Nomme ce que représentent 48 €. Après 20 % de remise, c'est 80 % du prix initial.",
          why:
            "Une remise de vingt pour cent laisse quatre-vingts pour cent. Le prix affiché est donc une part du prix initial, pas le prix initial.",
        },
        {
          move: "Écris le lien comme un multiplicateur. Prix initial × 0,8 = 48.",
          why:
            "Une baisse en pourcentage est une multiplication. Cela rend le lien réversible par une division.",
        },
        {
          move: "Divise pour inverser. 48 ÷ 0,8 = 60. Vérifie que 60 × 0,8 = 48.",
          why:
            "Diviser par le multiplicateur redonne la quantité d'où partait la remise. La vérification confirme le prix de 60 €.",
        },
      ],
      answer: "60 €",
    },
    {
      id: "w3",
      prompt: "Écris 85 % en nombre décimal. Écris-le en fraction irréductible. Explique pourquoi les trois noms décrivent la même quantité.",
      steps: [
        {
          move: "Écris le pourcentage sur cent. 85 % = 85/100.",
          why:
            "Pour cent signifie sur cent. Le dénominateur est 100 avant toute simplification.",
        },
        {
          move: "Divise par 100 pour écrire le nombre décimal. 85/100 = 0,85.",
          why:
            "Diviser par 100 déplace chaque chiffre de deux colonnes vers la droite. 85 unités deviennent 8 dixièmes et 5 centièmes.",
        },
        {
          move: "Simplifie en divisant le haut et le bas par 5. 85/100 = 17/20.",
          why:
            "La valeur reste la même. Le compte et la taille des parts sont tous deux divisés par 5. 17/20 est la même part avec des morceaux plus grands.",
        },
      ],
      answer: "85 % = 0,85 = 17/20",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Pour retrouver le prix avant une remise de 20 %, il faut ajouter 20 % du prix remisé. Alors 48 € deviennent 57,60 €.",
      whyItFails:
        "Vingt pour cent du prix remisé vient d'une quantité plus petite. L'ajouter ne peut pas restaurer le prix initial. La remise a été enlevée au prix initial. 48 € sont quatre-vingts pour cent de ce prix initial. Ajouter un cinquième de 48 € donne un prix qui, après remise, vaudrait 46,08 €, pas 48 €. Le pourcentage a été appliqué au mauvais tout.",
      correction:
        "Décide quelle quantité est le tout. Puis choisis l'opération. Aller vers l'avant multiplie par le multiplicateur. Revenir en arrière divise par le même multiplicateur. 48 € ÷ 0,8 = 60 €.",
      contrast: {
        wrong: "48 + 20 % de 48 = 57,60 €",
        right: "48 ÷ 0,8 = 60 €, parce que 48 € sont 80 % du prix initial",
      },
    },
    {
      id: "m2",
      belief: "Une hausse de 20 % suivie d'une baisse de 20 % ramène le prix à son point de départ.",
      whyItFails:
        "Les deux pourcentages viennent de quantités différentes. La hausse est vingt pour cent du prix initial. La baisse est vingt pour cent du prix augmenté. Ce prix est plus grand, donc la baisse enlève plus que la hausse n'a ajouté. En multiplicateurs, 1,2 × 0,8 = 0,96. Il reste quatre-vingt-seize pour cent du départ. 40 € deviennent 48 €, puis 38,40 €.",
      correction:
        "Multiplie les multiplicateurs. N'ajoute pas et ne soustrais pas les pourcentages. Seule une paire dont le produit vaut 1 ramène au départ. 1,2 × 0,8 = 0,96.",
      contrast: {
        wrong: "40 → +20 % → 48 → −20 % → 40",
        right: "40 × 1,2 × 0,8 = 38,40, parce que la baisse est prise sur 48 €",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Calcule 30 % de 80.",
      hint: "Trente pour cent, c'est trois parts de dix pour cent, et dix pour cent, c'est un dixième.",
      answer: "24, parce qu'un dixième de 80 fait 8 et trois de ces parts font 24",
      feedback: {
        correct: "Le pourcentage a été construit à partir de dixièmes, ce qui ne demande pas de calculatrice et se vérifie facilement.",
        incorrect:
          "Dix pour cent de 80 font 8, et trente pour cent font trois de ces parts, donc la réponse est vingt-quatre.",
      },
    },
    {
      id: "p2",
      prompt: "Augmente 250 de 12 %.",
      hint: "Une hausse garde le tout et ajoute la part, donc le multiplicateur est supérieur à un.",
      answer: "280, parce que 250 × 1,12 = 280",
      feedback: {
        correct: "La hausse a été écrite comme un multiplicateur supérieur à un, donc la quantité initiale a été conservée.",
        incorrect:
          "Douze pour cent de 250 font 30, et les ajouter à 250 donne 280 ; le multiplicateur 1,12 fait les deux étapes à la fois.",
      },
    },
    {
      id: "p3",
      prompt: "Après une remise de 25 %, une veste coûte 36 €. Calcule son prix avant la remise.",
      hint: "Décide quelle part du prix initial représentent les 36 € avant de diviser.",
      answer: "48 €, parce que 36 € sont 75 % du prix initial et 36 ÷ 0,75 = 48",
      feedback: {
        correct: "Le prix remisé a été traité comme une part du prix initial, donc la division a inversé la variation.",
        incorrect:
          "Un quart de remise laisse trois quarts, donc 36 € sont soixante-quinze pour cent du prix initial et 36 divisé par 0,75 donne 48.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcule 18 % de 50.",
      modelAnswer: "9",
      marking: [
        "Multiplie par 0,18 ou construit la quantité à partir de 10 % et de 8 % au lieu d'ajouter le pourcentage à la quantité.",
        "Donne le résultat 9.",
      ],
      check: { accepted: ["9"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un élève dit qu'un article de 40 € augmenté de 20 % puis réduit de 20 % revient à 40 €. Explique ce qui se passe réellement, et pourquoi les deux pourcentages ne s'annulent pas.",
      modelAnswer:
        "La hausse porte le prix à 48 €, parce que 40 × 1,2 = 48. La baisse est vingt pour cent de 48 €, pas de 40 €, donc elle enlève 9,60 € et laisse 38,40 €. Écrites en multiplicateurs, les deux variations sont 1,2 et 0,8, dont le produit vaut 0,96 : quatre-vingt-seize pour cent du prix de départ, pas cent pour cent. Les pourcentages sont égaux mais ils sont pris sur des touts différents, c'est pourquoi seul leur produit permet de connaître le résultat.",
      marking: [
        "Donne 38,40 € avec le prix intermédiaire de 48 €.",
        "Dit que la baisse est prise sur le prix augmenté.",
        "Utilise les multiplicateurs 1,2 et 0,8 et leur produit 0,96.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Écris 85 % en nombre décimal et en fraction irréductible. Explique pourquoi les trois formes ont la même valeur.",
      modelAnswer:
        "85 % = 85/100 = 0,85 = 17/20. La forme pourcentage compte des centièmes, le nombre décimal note les mêmes centièmes dans la valeur positionnelle, et 17/20 est la même part avec le compte et la taille des parts divisés par cinq. Aucune des trois ne change la quantité.",
      marking: [
        "Donne 0,85.",
        "Simplifie 85/100 en 17/20 en divisant les deux parties par 5.",
        "Explique que les formes diffèrent par l'écriture, pas par la valeur.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Après une remise de 15 %, un vélo coûte 68 €. Calcule son prix avant la remise.",
      modelAnswer: "80 €",
      marking: [
        "Reconnaît que 68 € sont 85 % du prix initial, et non 100 % moins 68 €.",
        "Divise par 0,85 : 68 ÷ 0,85 = 80.",
        "Vérifie que 80 × 0,85 = 68.",
      ],
      check: { accepted: ["80",
      "80 €",
      "80€",
      "80 euros",
      "£80",
      "80 pounds"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Le magasin A propose 15 % de remise puis 10 % de remise supplémentaire sur le prix réduit. Le magasin B propose une seule remise de 25 %. Un élève dit que les deux magasins sont identiques parce que 15 + 10 = 25. Décide lequel est le moins cher et explique avec les multiplicateurs.",
      whyItTransfers:
        "L'élève doit reconnaître que des remises successives se multiplient au lieu de s'additionner, puis comparer deux multiplicateurs totaux sur un prix qui n'est jamais nommé. Rien dans le calcul ne montre si cette lecture a été faite, ce qui en fait précisément une tâche de transfert.",
      answer:
        "Le magasin B est le moins cher. Le magasin A multiplie par 0,85 puis par 0,9, ce qui donne 0,765, soit une remise de 23,5 % ; le magasin B multiplie par 0,75, soit une remise de 25 %. La seconde remise du magasin A est prise sur le prix déjà réduit, donc les dix pour cent enlèvent moins de dix pour cent du prix initial, et les deux remises ne peuvent pas s'additionner.",
      marking: [
        "Multiplie les remises successives, 0,85 × 0,9 = 0,765.",
        "Compare 0,765 et 0,75 et nomme le magasin B comme le moins cher.",
        "Explique que la seconde remise s'applique à une quantité plus petite, donc les pourcentages de variation ne s'additionnent pas.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Écris 45 % en nombre décimal et en fraction irréductible.",
      answer: "0,45 et neuf vingtièmes, parce que 45 centièmes se simplifient par cinq.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Calcule 12,5 % de 80.",
      answer: "10, parce que 12,5 % est un huitième et qu'un huitième de 80 fait 10.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Augmente 80 de 15 %, et explique le multiplicateur utilisé.",
      answer:
        "92 : une hausse de 15 % laisse 115 % du prix initial, donc le multiplicateur est 1,15 ; 80 fois 1,15 font 92. Ajouter 15 % de 80, soit 12, donne le même résultat.",
      when: "month-later",
    },
  ],

  summary: [
    "Un pourcentage est une part. La taille de la part est fixée à un centième du tout. Le dénominateur est toujours 100.",
    "Un pourcentage d'une quantité est une multiplication par cette part. Les parts de dix pour cent donnent une vérification sans calculatrice.",
    "Une variation en pourcentage est un multiplicateur. 1,2 pour une hausse de 20 %. 0,8 pour une baisse de 20 %.",
    "Pour inverser une variation, divise par le multiplicateur. Les variations successives se multiplient. Elles ne s'additionnent pas.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque pourcentage est lu comme une part d'un tout nommé, pour que la quantité et le tout soient entendus ensemble plutôt que comme un nombre nu suivi d'un signe.",
    },
    {
      need: "dyslexia",
      alternative:
        "Le multiplicateur de chaque variation est écrit sur sa propre ligne avant le calcul, pour que le pourcentage et la multiplication ne soient jamais entassés dans une seule expression.",
    },
    {
      need: "motor",
      alternative:
        "Les réponses se saisissent comme une seule valeur, les unités étant déjà fournies, pour qu'aucun symbole monétaire ni signe de pourcentage n'ait à être tapé.",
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
      author: "Équipe pédagogique OpenMind",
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
