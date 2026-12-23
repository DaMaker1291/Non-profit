import type { AuthoredLesson } from "../../../lesson-contract";

// Batch 43 — version française provisoire de fraction-ops.
// Traduction fondée sur les programmes français (Éduscol) et les programmes
// francophones africains. Aucun enseignant francophone natif ne l'a encore lue.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "fraction-ops",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Programme de mathématiques, cycle 4 : fractions, opérations et nombres rationnels",
    level: "Cycle 3 à cycle 4",
    note: "Objectif rédigé d'après les contenus publiés ; aucun texte de programme n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Additionner et soustraire des fractions dont les dénominateurs sont différents. Les réécrire d'abord avec un dénominateur commun. Expliquer pourquoi les numérateurs ne peuvent pas être additionnés tant que les parts n'ont pas la même taille.",
      evidence:
        "L'élève réécrit un tiers et un quart en quatre douzièmes et trois douzièmes, donne sept douzièmes, et dit que les tailles devaient être identiques avant d'additionner les nombres de parts.",
    },
    {
      statement:
        "Multiplier deux fractions propres positives. Une fraction propre a un numérateur plus petit que son dénominateur. Lire la multiplication comme une fraction d'une quantité. Expliquer pourquoi le résultat est plus petit que chaque fraction. Puis expliquer pourquoi un facteur supérieur à un rend le résultat plus grand.",
      evidence:
        "L'élève calcule deux tiers de trois cinquièmes comme six quinzièmes, simplifie en deux cinquièmes, et explique qu'une partie d'une partie est plus petite. Il calcule aussi trois demis fois huit tiers comme quatre et explique que le facteur supérieur à un rend le produit plus grand que huit tiers.",
    },
    {
      statement:
        "Diviser par une fraction. Demander combien de fois le diviseur tient dans le dividende. S'en servir pour expliquer pourquoi on inverse la deuxième fraction et on multiplie.",
      evidence:
        "L'élève répond que deux tiers divisés par un sixième font 4, en disant que quatre sixièmes tiennent dans deux tiers, et le vérifie avec deux tiers multipliés par six sur un.",
    },
    {
      statement:
        "Transformer un nombre fractionnaire en fraction impropre. Un nombre fractionnaire est un entier et une fraction. Une fraction impropre a un numérateur au moins aussi grand que son dénominateur. Transformer les nombres fractionnaires avant d'additionner, de soustraire, de multiplier ou de diviser.",
      evidence:
        "L'élève convertit 2 3/4 en 11/4, ajoute 1 1/2 sous la forme 6/4 pour obtenir 17/4 = 4 1/4, et explique pourquoi les parties entières ne peuvent pas être combinées séparément avec une partie fractionnaire impropre.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["fractions"],
    check: [
      {
        id: "f1",
        question: "Que t'apprend le 4 dans trois quarts ?",
        answer: "Que l'unité est coupée en quatre parts égales, et que chaque part est un quart.",
        targets: ["fractions"],
      },
      {
        id: "f2",
        question: "Un demi et trois sixièmes représentent-ils la même quantité ?",
        answer: "Oui, parce que multiplier le numérateur et le dénominateur par trois change l'écriture, pas la valeur.",
        targets: ["fractions"],
      },
    ],
  },

  introduction: {
    hook:
      "Une recette demande deux tiers de tasse. Le verre doseur est gradué en douzièmes. Ce n'est pas un problème : deux tiers ne deviennent pas une autre quantité quand on les compte en douzièmes. C'est la même quantité, avec des parts plus petites. La plupart des erreurs sur les fractions portent sur la taille des parts, pas sur l'arithmétique.",
    why:
      "Le dénominateur indique la taille d'une part. Le numérateur compte combien de parts tu as. Tu peux additionner des nombres de parts seulement quand les tailles sont identiques. Trois mètres plus quatre mètres font sept mètres. Trois mètres plus quatre centimètres ne font ni sept mètres ni sept centimètres tant que tu n'as pas converti l'un des deux. Les fractions fonctionnent de la même façon. Une fois que tu vois cela, les quatre opérations suivent. Elles cessent d'être des règles à mémoriser.",
  },

  explanation: [
    {
      heading: "Un dénominateur est une taille",
      paragraphs: [
        "Une fraction porte deux informations. Le nombre du bas, appelé dénominateur, indique la taille d'une part. Les quarts sont plus grands que les sixièmes, parce que la même unité est coupée en moins de parts. Le nombre du haut, appelé numérateur, compte combien de parts tu as. Trois quarts plus un quart est facile. Les deux nombres de parts utilisent la même taille, donc quatre quarts font une unité. Un tiers plus un quart n'est pas ce genre de somme. Les parts comptées n'ont pas la même taille.",
        "La mesure fonctionne de la même façon. Trois mètres plus quatre mètres font sept mètres. Trois mètres plus quatre centimètres ne font ni sept mètres ni sept centimètres tant que tu n'as pas converti l'un des deux. Une somme comme un tiers plus un quart doit d'abord être réécrite. Avant cela, les nombres de parts ne veulent pas dire la même chose. Voir que les tailles diffèrent est la partie difficile. L'arithmétique qui suit est un simple comptage.",
      ],
    },
    {
      heading: "Un dénominateur commun change les noms, pas les quantités",
      paragraphs: [
        "Multiplie le numérateur et le dénominateur par le même nombre. La taille et le nombre de parts changent ensemble. La valeur ne change pas. Un tiers devient quatre douzièmes quand tu multiplies les deux nombres par quatre. Les parts sont quatre fois plus petites. Il y en a quatre fois plus. Un quart devient trois douzièmes quand tu multiplies les deux nombres par trois. Maintenant, les deux fractions comptent des douzièmes. Ce dénominateur partagé s'appelle un dénominateur commun.",
        "N'importe quel multiple commun convient. Le plus petit multiple commun garde des nombres petits. C'est le plus petit nombre dans lequel les deux dénominateurs se divisent. Douze convient pour les tiers et les quarts. Vingt-quatre convient aussi, mais il faut simplifier à la fin. La soustraction demande la même réécriture. Retirer un nombre de parts exige que les parts aient la même taille. N'additionne jamais les dénominateurs. Deux tailles additionnées donnent une taille qui n'appartient à aucune des deux fractions.",
      ],
    },
    {
      heading: "Multiplier signifie « de ». Diviser signifie « combien de fois cela tient ».",
      paragraphs: [
        "Deux tiers de trois cinquièmes signifient une partie d'une partie. Les deux sont des fractions propres, donc le résultat doit être plus petit que chacune d'elles. Multiplie les numérateurs, et multiplie les dénominateurs. Six quinzièmes se simplifient en deux cinquièmes. L'image est un rectangle coupé en cinq colonnes et trois lignes. Deux colonnes et trois lignes sont coloriées. Le recouvrement représente six quinzièmes. Le lire comme « de » montre pourquoi le résultat peut être petit. La moitié d'une moitié est un quart, pas un. La règle a une condition. Si l'un des facteurs est supérieur à un, le produit est plus grand que l'autre facteur. Trois demis fois huit tiers font quatre. Quatre est plus grand que huit tiers. Trois demis signifient une copie et demie, pas une partie.",
        "La division pose une autre question. Combien de fois le diviseur tient-il dans le dividende ? Deux tiers divisés par un sixième demandent combien de sixièmes tiennent dans deux tiers. La réponse est quatre, parce que deux tiers font quatre sixièmes. C'est pourquoi inverser la deuxième fraction et multiplier donne le même nombre. Inverser s'appelle multiplier par l'inverse. Multiplier par six sur un compte directement les sixièmes. Diviser par une fraction inférieure à un donne un résultat plus grand que le dividende. Vérifie-le avant de faire confiance au calcul.",
      ],
    },
    {
      heading: "Un nombre fractionnaire et une fraction impropre nomment la même quantité",
      paragraphs: [
        "Deux et trois quarts signifient deux unités plus trois quarts. C'est un nombre fractionnaire. Chaque unité vaut quatre quarts. Deux unités valent huit quarts. Huit quarts plus trois quarts font onze quarts. C'est une fraction impropre. Le numérateur est plus grand que le dénominateur. La forme fractionnaire montre la taille d'un coup d'œil. La forme impropre donne un seul nombre de parts d'une seule taille. Les quatre opérations en ont besoin. Aucune forme n'est plus correcte. Passer de l'une à l'autre ne change pas le nombre.",
        "Ajoute deux et trois quarts à un et demi. Transforme d'abord les deux. Deux et trois quarts font onze quarts. Un et demi font trois demis, soit six quarts. La somme est dix-sept quarts. Seize quarts font quatre unités. Il reste un quart. La réponse est donc quatre et un quart. Additionner les entiers et les fractions séparément donne trois et cinq quarts. C'est aussi quatre et un quart, mais seulement après avoir transformé les cinq quarts. S'arrêter à trois et cinq quarts laisse une fraction impropre dans un nombre fractionnaire.",
        "La multiplication et la division partent aussi de la forme impropre. Un et demi fois deux et deux tiers font trois demis fois huit tiers. Cela fait vingt-quatre sixièmes, ou quatre. Multiplier les entiers et les fractions séparément donne deux et un tiers. Ce n'est pas quatre. Un nombre fractionnaire est un seul nombre. On ne peut pas multiplier ses parties séparément.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "Les deux fractions sont réécrites en douzièmes, sans unité. La notation montre que 1/3 + 1/4 = 4/12 + 3/12 = 7/12.",
      notation: "1/3 + 1/4 = 4/12 + 3/12 = 7/12",
      caption:
        "Chaque numérateur et chaque dénominateur ont été multipliés par le même nombre. Les valeurs n'ont pas changé. Seule la taille des parts a changé.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Le rectangle coupé en 5 colonnes et 3 lignes montre un recouvrement de 6 cases sur 15, sans unité. La notation dit que 2/3 × 3/5 = 6/15 = 2/5.",
      notation: "2/3 × 3/5 = 6/15 = 2/5",
      caption:
        "Le recouvrement est la partie d'une partie. La grille montre pourquoi les numérateurs se multiplient. Ce sont deux des trois lignes, à l'intérieur de trois des cinq colonnes.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body: "La droite montre deux tiers marqués en sixièmes, sans unité. La notation dit que 2/3 ÷ 1/6 = 4, car chaque tiers vaut deux sixièmes.",
      notation: "2/3 ÷ 1/6 = 4",
      caption:
        "Compte les sixièmes jusqu'à deux tiers. Il y en a quatre. On répond à la division en comptant combien de parts tiennent dans le tout. Tu n'as pas besoin d'inverser quoi que ce soit.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 1,
          ticks: [
            { value: 0, label: "0" },
            { value: 1 / 6, label: "1/6" },
            { value: 2 / 6, label: "2/6" },
            { value: 3 / 6, label: "3/6" },
            { value: 4 / 6, label: "4/6" },
            { value: 5 / 6, label: "5/6" },
            { value: 1, label: "1" },
          ],
          marks: [{ value: 2 / 3, label: "2/3" }],
          jump: { from: 0, to: 2 / 3, label: "quatre sixièmes" },
        },
        caption:
          "La flèche compte les sixièmes de 0 à 2/3. Quatre d'entre eux tiennent exactement. Le repère à 2/3 tombe sur la quatrième graduation. Le comptage répond donc à 2/3 ÷ 1/6. Tu mesures la distance. Tu n'inverses rien.",
      },
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Calcule 1/3 + 1/4.",
      steps: [
        {
          move: "Les tailles des parts diffèrent. Les tiers et les quarts ne peuvent pas être comptés ensemble.",
          why:
            "Les nombres de parts ne veulent dire quelque chose que si les tailles sont identiques. Réécris la somme avant d'additionner.",
        },
        {
          move: "Réécris les deux en douzièmes. 1/3 = 4/12, après avoir multiplié le haut et le bas par 4. 1/4 = 3/12, après avoir multiplié par 3.",
          why:
            "Le même facteur change la taille et le nombre de parts ensemble. La valeur ne change pas.",
        },
        {
          move: "Additionne les nombres de douzièmes. 4/12 + 3/12 = 7/12. Vérifie que le résultat se situe entre un tiers et un demi.",
          why:
            "Les douzièmes ont maintenant la même taille, donc c'est une addition ordinaire. L'estimation confirme la taille du résultat.",
        },
      ],
      answer: "7/12",
    },
    {
      id: "w2",
      prompt: "Calcule 2/3 ÷ 1/6, et explique pourquoi le résultat est plus grand que 2/3.",
      steps: [
        {
          move: "Lis la division comme une question. Combien de sixièmes tiennent dans deux tiers ?",
          why:
            "La lecture en termes de contenance transforme une règle en comptage. Elle montre ce que le résultat mesure avant de déplacer des symboles.",
        },
        {
          move: "Réécris deux tiers en sixièmes. 2/3 = 4/6, parce que chaque tiers vaut deux sixièmes.",
          why:
            "Un dénominateur commun rend les nombres de parts comparables. Il fait le même travail que pour l'addition.",
        },
        {
          move: "Compte-les. Quatre sixièmes tiennent, donc la réponse est 4. Vérifie avec 2/3 × 6/1 = 12/3 = 4.",
          why:
            "Inverser le diviseur revient à multiplier par le nombre de sixièmes contenus dans une unité. C'est le même comptage, obtenu directement.",
        },
      ],
      answer: "4",
    },
    {
      id: "w3",
      prompt: "Calcule 3 1/3 + 2 1/2.",
      steps: [
        {
          move: "Transforme les deux nombres fractionnaires en fractions impropres. 3 1/3 = 10/3 et 2 1/2 = 5/2.",
          why:
            "Chaque unité ajoute le même dénominateur que la partie fractionnaire. Trois unités valent neuf tiers. Deux unités valent quatre demis. Un seul comptage par taille de part rend l'addition possible.",
        },
        {
          move: "Utilise un dénominateur commun de six. 10/3 = 20/6 et 5/2 = 15/6. La somme est 35/6.",
          why:
            "Les tiers et les demis ont des tailles différentes. Tu ne peux additionner que des parts de même taille. Six est le plus petit nombre dans lequel les deux dénominateurs se divisent.",
        },
        {
          move: "Retransforme 35/6 en nombre fractionnaire. 35 ÷ 6 = 5 reste 5. La réponse est 5 5/6.",
          why:
            "Six sixièmes font une unité. Trente-six sixièmes feraient six unités. Trente-cinq sixièmes font cinq unités et cinq sixièmes. C'est la même quantité, dans la forme utilisée par la question.",
        },
      ],
      answer: "5 5/6",
    },
    {
      id: "w4",
      prompt:
        "Compare deux produits : 2/3 × 3/5 et 3/2 × 8/3. Dis lequel est le plus grand avant de calculer. Puis calcule les deux et explique la différence.",
      steps: [
        {
          move:
            "Regarde d'abord les facteurs. Dans 2/3 × 3/5, les deux sont des fractions propres inférieures à un. Dans 3/2 × 8/3, le facteur 3/2 est supérieur à un.",
          why:
            "La règle de taille dépend des facteurs, pas du mot multiplication. Une fraction propre prend une partie. Un facteur supérieur à un prend plus d'une copie entière.",
        },
        {
          move:
            "Pour 2/3 × 3/5, multiplie les numérateurs et les dénominateurs. 2 × 3 sur 3 × 5 donne 6/15. Cela se simplifie en 2/5. C'est plus petit que 2/3 et que 3/5.",
          why:
            "Deux tiers de trois cinquièmes, c'est une partie de trois cinquièmes. Cette partie est aussi plus petite que deux tiers, parce que trois cinquièmes sont plus petits que 1. Les deux comparaisons sont vraies quand les deux facteurs sont inférieurs à 1.",
        },
        {
          move:
            "Pour 3/2 × 8/3, multiplie. 3 × 8 sur 2 × 3 donne 24/6, soit 4. C'est plus grand que 8/3, pas plus petit.",
          why:
            "Trois demis font un et demi. Une copie et demie de huit tiers doit être plus grande que huit tiers. Le produit n'est pas une partie d'une partie ici.",
        },
        {
          move:
            "Énonce la règle avec sa condition. Deux fractions propres positives ont un produit plus petit que chaque facteur. Un facteur supérieur à 1 peut rendre le produit plus grand.",
          why:
            "La condition fait partie de la règle. Dire que la multiplication rend toujours les fractions plus petites contredirait le deuxième produit. L'élève ne saurait alors plus quel résultat croire.",
        },
      ],
      answer: "2/3 × 3/5 = 2/5, plus petit que les deux facteurs ; 3/2 × 8/3 = 4, plus grand que 8/3",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "On additionne les numérateurs et les dénominateurs : un tiers plus un quart font deux septièmes.",
      whyItFails:
        "Le dénominateur indique la taille d'une part. Additionner les dénominateurs invente une taille, un septième, plus petite que les deux parts. La somme de deux fractions positives doit être plus grande que chacune d'elles. Deux septièmes sont plus petits qu'un tiers. La réponse ne peut donc pas être juste. Les nombres de parts ont été additionnés alors que les tailles étaient différentes. Le comptage ne le permet pas.",
      correction:
        "Réécris d'abord les deux fractions avec un dénominateur commun. Additionne ensuite seulement les numérateurs. Un tiers et un quart deviennent quatre douzièmes et trois douzièmes. Leur somme est sept douzièmes.",
      contrast: {
        wrong: "1/3 + 1/4 = 2/7, en additionnant les numérateurs et les dénominateurs",
        right: "1/3 + 1/4 = 4/12 + 3/12 = 7/12, en comptant des douzièmes",
      },
    },
    {
      id: "m2",
      belief:
        "On divise aussi les numérateurs et les dénominateurs. Deux tiers divisés par un sixième font deux dix-huitièmes.",
      whyItFails:
        "Ce calcul répond à une autre question. Il prend deux dix-huitièmes de la première fraction. Il ne compte pas combien de sixièmes tiennent dedans. Deux tiers contiennent quatre sixièmes. La réponse doit être plus grande que deux tiers, parce que le diviseur est inférieur à un. Deux dix-huitièmes sont plus petits que les deux nombres de la question. C'est le signe que l'opération a été mal lue.",
      correction:
        "Lis la division comme « combien de fois le diviseur tient ». Compte-les avec un dénominateur commun. Ou inverse le diviseur et multiplie. Deux tiers fois six sur un donnent quatre.",
      contrast: {
        wrong: "2/3 ÷ 1/6 = 2/18, en divisant les numérateurs et les dénominateurs",
        right: "2/3 ÷ 1/6 = 4, parce que quatre sixièmes tiennent dans deux tiers",
      },
    },
    {
      id: "m3",
      belief: "On multiplie les parties entières, puis les parties fractionnaires. Donc 1 1/2 × 2 2/3 = 2 1/3.",
      whyItFails:
        "Un nombre fractionnaire est un seul nombre. Ce n'est pas un entier plus une fraction séparée que l'on pourrait multiplier à part. Un et demi font trois demis. Deux et deux tiers font huit tiers. Leur produit est vingt-quatre sixièmes, soit quatre. Multiplier un par deux, et un demi par deux tiers, donne deux et un tiers. C'est beaucoup plus petit, parce que la plus grande partie de chaque facteur a été oubliée.",
      correction:
        "Transforme chaque nombre fractionnaire en fraction impropre avant de multiplier. Multiplie ensuite les numérateurs et les dénominateurs. Simplifie. Ne reviens à la forme fractionnaire que si la question le demande.",
      contrast: {
        wrong: "1 1/2 × 2 2/3 = 2 1/3, en multipliant les entiers et les fractions séparément",
        right: "1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Calcule 1/2 + 1/5.",
      hint: "Les demis et les cinquièmes n'ont pas la même taille ; trouve une taille dans laquelle écrire les deux.",
      answer: "7/10, parce qu'un demi vaut cinq dixièmes et un cinquième vaut deux dixièmes",
      feedback: {
        correct: "Les deux fractions ont été réécrites en dixièmes avant d'additionner les nombres de parts.",
        incorrect:
          "Dix convient pour les demis et les cinquièmes : un demi vaut cinq dixièmes et un cinquième vaut deux dixièmes, donc le total est sept dixièmes.",
      },
    },
    {
      id: "p2",
      prompt: "Calcule 2/3 × 3/4.",
      hint: "Lis-le comme deux tiers DE trois quarts, donc le résultat doit être plus petit que les deux.",
      answer: "1/2, parce que six douzièmes se simplifient en un demi",
      feedback: {
        correct: "Les numérateurs ont été multipliés, le résultat a été simplifié, et la taille a été comparée aux deux fractions.",
        incorrect:
          "Multiplier les numérateurs donne six douzièmes, qui se simplifient en un demi, et un demi est plus petit que les deux fractions.",
      },
    },
    {
      id: "p3",
      prompt: "Calcule 3/4 ÷ 1/8.",
      hint: "Demande combien de huitièmes tiennent dans trois quarts.",
      answer: "6, parce que trois quarts valent six huitièmes",
      feedback: {
        correct: "La division a été traitée comme un comptage de huitièmes : la règle n'était donc pas nécessaire.",
        incorrect:
          "Chaque quart contient deux huitièmes, donc trois quarts en contiennent six, et six huitièmes représentent la totalité de trois quarts.",
      },
    },
    {
      id: "p4",
      prompt: "Calcule 2 1/4 × 1 1/3.",
      hint: "Convertis les deux nombres fractionnaires en fractions impropres avant de multiplier. Deux et un quart font neuf quarts, et un et un tiers font quatre tiers.",
      answer: "3, parce que 9/4 × 4/3 = 36/12 = 3",
      feedback: {
        correct:
          "Les deux nombres fractionnaires ont d'abord été convertis, donc les parties entières n'ont pas pu être multipliées séparément par erreur.",
        incorrect:
          "Deux et un quart font 9/4 et un et un tiers font 4/3. La multiplication donne 36/12, qui se simplifie en 3 ; multiplier les entiers et les fractions séparément donne 2 1/12 et ce n'est pas le même nombre.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcule 2/5 + 1/2.",
      modelAnswer: "9/10",
      marking: [
        "Réécrit les deux fractions avec un dénominateur commun de dix au lieu d'additionner les numérateurs et les dénominateurs.",
        "Donne neuf dixièmes, qui est plus grand qu'un demi comme il se doit.",
      ],
      check: { accepted: ["9/10", "0.9", "0,9"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un élève écrit que un tiers plus un quart font deux septièmes et dit qu'il a additionné les numérateurs et les dénominateurs. Explique pourquoi cette réponse ne peut pas être juste, puis donne la somme correcte.",
      modelAnswer:
        "Additionner les dénominateurs additionne deux tailles de parts, ce qui produit une taille de un septième qui n'appartient à aucune des deux fractions. La somme de deux fractions positives doit être plus grande que chacun des termes, et deux septièmes sont plus petits qu'un tiers : elle échoue donc à un contrôle qui ne demande aucun calcul. Il faut d'abord écrire les fractions avec la même taille de part : un tiers vaut quatre douzièmes et un quart vaut trois douzièmes, dont la somme est sept douzièmes.",
      marking: [
        "Dit que les dénominateurs indiquent des tailles de parts et ne peuvent pas être additionnés.",
        "Utilise le contrôle de taille : la somme doit dépasser chacune des fractions.",
        "Réécrit les deux fractions en douzièmes et donne sept douzièmes.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Calcule 4 1/5 − 2 3/4. Donne la réponse sous forme de nombre fractionnaire.",
      modelAnswer: "1 9/20",
      marking: [
        "Convertit les deux nombres fractionnaires en fractions impropres : 21/5 et 11/4.",
        "Utilise un dénominateur commun de 20 et soustrait 55/20 de 84/20 pour obtenir 29/20.",
        "Retransforme 29/20 en 1 9/20.",
      ],
      check: { accepted: ["1 9/20", "29/20", "1.45", "1,45"] },
    },
    {
      id: "a4",
      kind: "structured",
      prompt:
        "Un boulanger a 3 3/4 kg de farine. Chaque fournée complète de gâteaux utilise 2/3 kg. Calcule le nombre de fournées complètes. Trouve la farine qui reste.",
      modelAnswer:
        "3 3/4 = 15/4. Diviser par 2/3 revient à multiplier par 3/2 : 15/4 × 3/2 = 45/8 = 5 5/8. On peut donc faire 5 fournées complètes. Cinq fournées utilisent 5 × 2/3 = 10/3 kg. La farine restante est 15/4 − 10/3 = 45/12 − 40/12 = 5/12 kg. Le 5/8 de 5 5/8 est cinq huitièmes de fournée, pas cinq huitièmes de kilogramme.",
      marking: [
        "Convertit 3 3/4 en fraction impropre 15/4 (M1).",
        "Remplace la division par 2/3 par une multiplication par son inverse 3/2, ou utilise une division équivalente avec un dénominateur commun (M1).",
        "Donne 45/8 ou 5 5/8 (A1).",
        "Interprète le quotient comme 5 fournées complètes (A1).",
        "Trouve la masse restante 5/12 kg, en la distinguant de la partie fractionnaire du nombre de fournées (A1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Écris 3 3/4 sous forme de fraction impropre.",
            marks: 1,
            answer: 3.75,
            accepted: ["15/4", "3.75", "3,75"],
            explanation:
              "Trois unités valent douze quarts, et les trois quarts supplémentaires donnent quinze quarts. Donc 3 3/4 = 15/4. Le dénominateur reste quatre parce que les parts sont toujours des quarts.",
          },
          {
            id: "b",
            prompt:
              "Calcule 3 3/4 ÷ 2/3. Montre ton travail et donne la réponse sous forme de nombre fractionnaire.",
            marks: 2,
            answer: 5.625,
            accepted: ["45/8", "5 5/8", "5.625", "5,625"],
            method: {
              id: "b:M1",
              marks: 1,
              prompt: "Montre que la division a été transformée en multiplication par l'inverse, ou une division équivalente avec un dénominateur commun.",
              accept: [
                "15/4 × 3/2",
                "15/4 * 3/2",
                "15/4 ÷ 2/3",
                "45/12 ÷ 8/12",
                "45/12 / 8/12",
                "45 ÷ 8",
                "3 3/4 ÷ 2/3",
              ],
              label: "une division correcte par 2/3 (multiplication par 3/2 ou division des douzièmes en huitièmes)",
            },
            explanation:
              "15/4 ÷ 2/3 demande combien de deux-tiers tiennent dans quinze quarts. Diviser par une fraction revient à multiplier par son inverse : 15/4 × 3/2 = 45/8. Quarante-cinq huitièmes font cinq unités et cinq huitièmes, donc 5 5/8. La méthode du dénominateur commun donne le même comptage : 45/12 ÷ 8/12 = 45 ÷ 8 = 5 5/8. L'inverse est 3/2, pas 2/3 : la question ne demande pas deux tiers de la farine.",
          },
          {
            id: "c",
            prompt: "Combien de fournées COMPLÈTES le boulanger peut-il faire ?",
            marks: 1,
            answer: 5,
            accepted: ["5", "5 fournées", "cinq"],
            explanation:
              "La division donne 5 5/8 fournées. Cinq fournées complètes utilisent 5 × 2/3 = 10/3 = 3 1/3 kg, et la farine restante ne suffit pas pour une autre fournée de 2/3 kg. Le boulanger peut donc faire 5 fournées complètes. La partie fractionnaire du quotient est une fraction de fournée, pas un nombre de kilogrammes.",
          },
          {
            id: "d",
            prompt: "Quelle quantité de farine reste-t-il ? Donne la réponse en kilogrammes.",
            marks: 1,
            answer: 5 / 12,
            tolerance: { abs: 0.0001 },
            accepted: ["5/12", "5/12 kg", "5/12kg", "0.4167", "0.417", "0,4167", "0,417"],
            unit: "kg",
            explanation:
              "Cinq fournées utilisent 5 × 2/3 = 10/3 kg. Soustrais cette quantité de la farine de départ : 15/4 − 10/3 = 45/12 − 40/12 = 5/12 kg. Le 5/8 de 5 5/8 est cinq huitièmes de fournée, pas cinq huitièmes de kilogramme. Une fournée pèse 2/3 kg, donc la partie restante vaut 5/8 × 2/3 = 5/12 kg, ce qui confirme la soustraction.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "structured",
      prompt:
        "Calcule 2 1/3 × 3/4. Montre ton travail. Donne la réponse sous forme de nombre fractionnaire irréductible.",
      modelAnswer:
        "2 1/3 = 7/3. En multipliant les numérateurs et les dénominateurs, on obtient 7/3 × 3/4 = 21/12. Le facteur commun 3 s'annule : 21/12 = 7/4, soit 1 3/4. La réponse est plus grande que 3/4, comme doit l'être une multiplication par un nombre supérieur à un, et plus petite que 2 1/3, comme doit l'être une multiplication par un nombre inférieur à un.",
      marking: [
        "Convertit 2 1/3 en fraction impropre 7/3 (M1).",
        "Multiplie les numérateurs et les dénominateurs, puis simplifie 21/12 en 7/4 ou 1 3/4 (A1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Écris 2 1/3 sous forme de fraction impropre.",
            marks: 1,
            answer: 7 / 3,
            tolerance: { abs: 0.0001 },
            accepted: ["7/3", "2.3333", "2.333", "2,3333", "2,333"],
            explanation:
              "Deux unités valent six tiers, parce que chaque unité contient trois tiers. Ajoute le tiers supplémentaire : six tiers plus un tiers font sept tiers, donc 2 1/3 = 7/3. Le dénominateur reste trois parce que les parts sont toujours des tiers.",
          },
          {
            id: "b",
            prompt:
              "Calcule 2 1/3 × 3/4. Donne la réponse sous forme de nombre fractionnaire irréductible.",
            marks: 1,
            answer: 1.75,
            accepted: ["7/4", "1 3/4", "1.75", "1,75"],
            explanation:
              "Utilise la fraction impropre : 7/3 × 3/4 = 21/12. 21 et 12 se divisent tous les deux par trois, donc 21/12 = 7/4. Sept quarts font une unité et trois quarts, soit 1 3/4. Le trois du numérateur et le trois du dénominateur s'annulent avant la multiplication, ce qui est la même simplification faite plus tôt.",
          },
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un boulanger a 4 tasses de farine et chaque pain demande 2/3 de tasse. Un élève calcule 4 × 2/3 = 8/3 et dit qu'il peut faire deux pains et un peu plus. Donne le nombre correct de pains. Explique quelle opération la question demandait.",
      whyItTransfers:
        "L'élève doit décider si la situation est une question de partie ou de contenance, puis choisir l'opération correspondante. L'arithmétique des deux lectures est facile ; la lecture est le concept, et elle est invisible dans un calcul nu.",
      answer:
        "Six pains, parce que 4 ÷ 2/3 = 4 × 3/2 = 12/2 = 6 : la question demande combien de deux-tiers tiennent dans quatre tasses, donc c'est une division. La multiplication donne la farine utilisée par deux pains et deux tiers, ce qui va dans le mauvais sens : elle répond à « combien de farine », pas à « combien de pains ».",
      marking: [
        "Donne 6 pains.",
        "Écrit la division 4 ÷ 2/3 et la calcule, ou compte les deux-tiers jusqu'à quatre.",
        "Explique que la multiplication donnerait la farine utilisée, pas le nombre de pains qui tiennent.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Calcule 1/4 + 1/8.",
      answer: "3/8, parce qu'un quart vaut deux huitièmes et qu'un huitième de plus fait trois.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Calcule 3/5 × 5/6.",
      answer: "1/2, parce que quinze trentièmes se simplifient en un demi.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Calcule 5/6 − 1/3, et explique pourquoi les sixièmes sont un dénominateur commun utile.",
      answer:
        "1/2. Un tiers vaut deux sixièmes, et cinq sixièmes moins deux sixièmes font trois sixièmes, qui se simplifient en un demi. Les sixièmes conviennent parce que le dénominateur existant est déjà un multiple de trois.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Convertis 3 2/5 en fraction impropre, puis multiplie-la par 5/17 et simplifie.",
      answer:
        "3 2/5 = 17/5. La multiplication par 5/17 donne 85/85, soit 1. La conversion a fait apparaître le facteur commun 17 et 5.",
      when: "month-later",
    },
  ],

  summary: [
    "Le dénominateur indique la taille d'une part. Le numérateur compte ces parts.",
    "Additionne ou soustrais seulement quand les tailles sont identiques. Réécris d'abord avec un dénominateur commun.",
    "Multiplier deux fractions propres trouve une partie d'une partie. Le produit est plus petit que chaque facteur. Un facteur supérieur à un peut le rendre plus grand.",
    "Diviser demande combien de fois le diviseur tient. C'est pourquoi inverser le diviseur et multiplier donne le même comptage.",
    "Un nombre fractionnaire est un entier plus une fraction. Transforme-le en fraction impropre avant d'additionner, de soustraire, de multiplier ou de diviser.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque fraction est lue comme un nombre de parts et une taille, en mots et en notation, pour qu'un dénominateur ne soit jamais entendu comme un second nombre à additionner.",
    },
    {
      need: "dyslexia",
      alternative:
        "L'étape du dénominateur commun est écrite sur deux lignes séparées avant la somme, pour que la réécriture et l'addition ne soient jamais sur une seule ligne chargée.",
    },
    {
      need: "motor",
      alternative:
        "La réponse peut être saisie séparément comme numérateur et dénominateur, sans avoir à dessiner une fraction empilée dans un seul champ.",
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
      attribution: "Périmètre cité d'après le contenu publié du programme de mathématiques sur les nombres.",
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
