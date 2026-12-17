import type { AuthoredLesson } from "../../../lesson-contract";

// Version française provisoire — Batch 43. Aucun enseignant francophone natif
// n'a encore relu cette leçon. Les termes scolaires suivent les programmes
// français et les programmes africains francophones documentés dans
// reports/FRENCH_SOURCES.md.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "decimals",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Mathématiques GCSE, nombre : nombres décimaux et valeur positionnelle",
    level: "Key Stage 3 à GCSE niveau supérieur",
    note: "Objectif rédigé d'après le contenu officiel publié ; aucun texte de programme n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Dire ce que vaut un chiffre après la virgule. Comparer deux nombres décimaux par leur première colonne différente, pas par le nombre de chiffres.",
      evidence:
        "Devant 0,45 et 0,5, l'élève dit que 0,5 est plus grand parce que la colonne des dixièmes contient 5 contre 4, et ne raisonne pas à partir de 45 supérieur à 5.",
    },
    {
      statement: "Écrire un nombre décimal comme une fraction sur dix, cent ou mille. Reconvertir cette fraction en nombre décimal.",
      evidence:
        "L'élève écrit 0,07 comme sept centièmes et écrit trois dixièmes comme 0,3, en nommant le dénominateur à partir de la colonne du chiffre.",
    },
    {
      statement: "Multiplier deux nombres décimaux. Placer la virgule en réfléchissant à l'ordre de grandeur du résultat.",
      evidence:
        "L'élève calcule 0,3 multiplié par 0,2 et trouve 0,06, puis dit que le résultat est plus petit que les deux facteurs, parce que deux dixièmes de trois dixièmes font six centièmes.",
    },
    {
      statement:
        "Transformer un nombre décimal périodique en fraction. Utiliser le dénominateur pour dire si une fraction donne un décimal fini ou périodique.",
      evidence:
        "L'élève convertit 0,272727... en 3/11 en soustrayant une copie décalée, et dit que 5/12 doit être périodique parce que 12 a un facteur premier 3 en plus de 2.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "fractions", "division"],
    check: [
      {
        id: "d1",
        question: "Dans le nombre 452, que vaut le 4, et pourquoi ?",
        answer:
          "Quatre cents, parce qu'il occupe la colonne des centaines : un chiffre vaut sa valeur faciale multipliée par la colonne qu'il occupe.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "Que devient la valeur d'un chiffre quand il se déplace d'une colonne vers la gauche ?",
        answer:
          "Elle devient dix fois plus grande, parce que chaque colonne vaut dix fois la colonne située à sa droite.",
        targets: ["place-value"],
      },
      {
        id: "d3",
        question: "Qu'est-ce que trois dixièmes écrit en fraction, et qu'est-ce qu'un quart écrit en nombre décimal ?",
        answer:
          "Trois dixièmes s'écrivent 3/10 et un quart s'écrit 0,25. La leçon convertit sans arrêt entre fractions et nombres décimaux. Si l'une des deux conversions n'est pas sûre, relis les sections sur les fractions et les nombres décimaux des leçons prérequises avant de continuer.",
        targets: ["fractions"],
      },
      {
        id: "d4",
        question: "Combien font 5 divisé par 12, en nombre décimal ?",
        answer:
          "0,41666..., avec le 6 qui se répète. La leçon dérive cette division puis la renverse. Si la division posée n'est pas sûre, fais 5 ÷ 12 chiffre par chiffre, en reportant chaque reste, avant la section sur les décimaux périodiques.",
        targets: ["division"],
      },
    ],
  },

  introduction: {
    hook:
      "On affiche les temps de deux coureurs. L'un est 10,9 secondes. L'autre est 10,45 secondes. Le temps qui a le plus de chiffres, 10,45, est le plus rapide. Quarante-cinq centièmes est plus petit que neuf dixièmes. Compter les chiffres donne la réponse inverse.",
    why:
      "Un nombre décimal n'est pas un nombre entier avec un point à la fin. C'est la même rangée de colonnes que tu connais déjà. Elle continue après les unités. La virgule marque seulement l'endroit où s'arrêtent les unités. Une fois que tu vois cela, comparer des décimaux revient à comparer des colonnes. Les multiplier revient à compter des colonnes. Cette leçon utilise aussi les fractions et la division. Les deux dernières questions de départ vérifient ces bases. Si l'une manque, utilise d'abord la leçon sur les fractions ou sur la division.",
  },

  explanation: [
    {
      heading: "La virgule marque la fin des unités",
      paragraphs: [
        "Les colonnes à gauche de la virgule comptent les entiers : unités, dizaines, centaines. Chaque colonne vaut dix fois celle de sa droite. Les colonnes à droite continuent le même schéma. C'est la valeur positionnelle, prolongée après la virgule. Le point est la virgule décimale. Il sépare la colonne des unités de celle des dixièmes. La première colonne compte les dixièmes. La suivante compte les centièmes. Chacune vaut un dixième de la colonne de gauche. Un nombre décimal est donc une seule rangée de colonnes. Ce n'est pas deux nombres reliés par une virgule.",
        "C'est pourquoi 0,3 se lit trois dixièmes. Ce n'est pas seulement zéro virgule trois. Le nom doit dire dans quelle colonne se trouve le chiffre. Le 3 est dans la colonne des dixièmes. Il compte donc trois dixièmes. Trois dixièmes, c'est la même quantité que la fraction trois sur dix. Le chiffre n'a pas changé de sens. Il compte toujours. Ce qui a changé, c'est la taille de ce qui est compté. Le nombre du haut d'une fraction est le numérateur. Le nombre du bas est le dénominateur.",
      ],
    },
    {
      heading: "Un zéro à la fin ne change rien",
      paragraphs: [
        "Un zéro à la fin d'un nombre décimal ne change rien. Il compte zéro centième ou zéro millième. Donc 0,50 et 0,5 sont le même nombre. 2,700 est 2,7. Le zéro supplémentaire peut aider quand les deux nombres doivent montrer les mêmes colonnes. Il est utile pour additionner. Il ne change jamais la valeur.",
        "Un zéro entre la virgule et un chiffre fait le travail inverse. Dans 0,05, le zéro remplit la colonne des dixièmes. Cette colonne est vide. Le 5 compte les centièmes, c'est donc cinq centièmes. Enlève ce zéro et tu obtiens 0,5. C'est cinq dixièmes, dix fois plus grand. Le zéro intérieur garde une colonne ouverte. Le zéro de 3 040 fait la même chose.",
      ],
    },
    {
      heading: "Multiplie les chiffres, puis compte les colonnes",
      paragraphs: [
        "Pour multiplier deux nombres décimaux, multiplie les chiffres comme des nombres entiers. Puis décide où placer la virgule. Trois dixièmes fois deux dixièmes demande deux dixièmes de trois dixièmes. Trois fois deux font six. Un dixième d'un dixième est un centième. Le résultat est donc six centièmes, 0,06. Le résultat a autant de décimales que les deux facteurs réunis.",
        "Le résultat est plus petit que les deux facteurs. Cela surprend les élèves qui attendent d'une multiplication qu'elle agrandisse un nombre. Une multiplication agrandit un nombre seulement quand le multiplicateur est supérieur à un. Un multiplicateur inférieur à un prend une partie de la quantité. La moitié d'une moitié est un quart. Deux dixièmes de trois dixièmes, c'est moins que trois dixièmes. Vérifie ce sens pour repérer une virgule mal placée.",
      ],
    },
    {
      heading: "Certaines fractions ne s'arrêtent pas",
      paragraphs: [
        "Divise 1 par 3. Le reste est 1 à chaque fois. Dix divisé par 3 donne 3, reste 1. Puis la même division recommence. Le 3 se répète donc sans fin. On écrit 0,333... ou on met un point au-dessus du 3. Un décimal qui s'arrête est fini. Un décimal qui se répète sans fin est périodique. Les points ne sont pas le signe d'une réponse approchée. Ils montrent qu'un bloc se répète sans fin. De même, 1/6 = 0,1666..., où le 6 se répète. Et 1/7 = 0,142857142857..., où les six chiffres 142857 tournent.",
        "Qu'une fraction s'arrête ou non dépend de son dénominateur. Le dénominateur est le nombre du bas. Un décimal fini peut s'écrire avec un dénominateur de 10, 100 ou 1000. Ces nombres ne sont construits qu'avec les nombres premiers 2 et 5. Une fraction irréductible s'arrête donc dans un seul cas. Son dénominateur ne doit avoir aucun facteur premier autre que 2 et 5. Prends 3/8. 8 est 2 au cube, donc 3/8 = 0,375, et le décimal s'arrête. Prends 5/12. 12 = 2² × 3. Le petit 2 est un exposant. Il signifie 2 multiplié par lui-même. Aucune puissance de dix n'est divisible par 3. Donc 5/12 est périodique. Le facteur 3 force la division à tourner.",
      ],
    },
    {
      heading: "Un décimal périodique peut devenir une fraction",
      paragraphs: [
        "La queue qui se répète rend la conversion possible. Prends x = 0,272727... Multiplie par 100. Cela déplace la virgule après un bloc entier : 100x = 27,272727... Les deux nombres ont les mêmes chiffres après la virgule. Soustraire x enlève donc la queue. 99x = 27, et x = 27/99 = 3/11. Le multiplicateur est 10 à la puissance de la longueur du bloc. Un bloc de deux chiffres demande 100. Un bloc d'un chiffre demande 10.",
        "Parfois seule une partie du décimal se répète. Il faut alors d'abord décaler de la longueur de toute la section répétée. Prends x = 0,41666... . Alors 100x = 41,666... et 10x = 4,1666... . En soustrayant, on obtient 90x = 37,5. Donc x = 37,5/90 = 375/900 = 5/12. Le même raisonnement règle 0,999... . 10x = 9,999..., donc 9x = 9 et x = 1. Un décimal qui se répète reste un nombre rationnel. Rationnel signifie un entier divisé par un autre. Continuer sans fin ne veut pas dire ne pas avoir de fraction. Cela veut dire que le même bloc revient encore et encore.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "La notation montre la même quantité en décimal et en fraction : 0,3 = 3/10, 0,07 = 7/100 et 0,25 = 25/100, sans unité. La colonne choisit le dénominateur.",
      notation: "0,3 = 3/10   0,07 = 7/100   0,25 = 25/100",
      caption:
        "Une décimale signifie des dixièmes. Deux signifient des centièmes. Le dénominateur est choisi par la colonne, pas par le chiffre.",
    },
    {
      id: "r2",
      kind: "maths.number-line",
      body: "La droite montre 0,09 à gauche de 0,10, sans unité. La colonne des dixièmes décide : 0 contre 1.",
      notation: "0,09 — 0,10",
      caption:
        "Neuf centièmes est à gauche de dix centièmes. Les chiffres 9 et 1 trompent. La colonne des dixièmes décide : 0 contre 1.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0.08,
          max: 0.11,
          ticks: [
            { value: 0.08, label: "0,08" },
            { value: 0.11, label: "0,11" },
          ],
          marks: [
            { value: 0.09, label: "0,09" },
            { value: 0.10, label: "0,10" },
          ],
        },
        caption:
          "Neuf centièmes se trouve un centième à gauche de dix centièmes. L'échelle montre la petitesse de l'écart. Pourtant 9 et 1 semblent éloignés. La colonne des dixièmes décide, pas les chiffres.",
      },
    },
    {
      id: "r3",
      kind: "maths.area-model",
      body:
        "Le carré coupé en 100 cellules montre 0,3 × 0,2 : trois dixièmes puis deux dixièmes de cette bande, soit six cellules sur cent. La notation dit que 0,3 × 0,2 = 0,06.",
      notation: "0,3 × 0,2 = 0,06",
      caption:
        "Six cellules sur cent, c'est six centièmes. L'image montre pourquoi des dixièmes fois des dixièmes tombent dans la colonne des centièmes.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body: "Les trois divisions n'atteignent jamais un reste nul, sans unité. La notation montre les blocs répétés de 1/3, 1/6 et 1/7.",
      notation: "1/3 = 0,333...   1/6 = 0,1666...   1/7 = 0,142857142857...",
      caption:
        "Les points ou les points de suspension marquent le bloc qui se répète. La longueur du bloc décide par quoi multiplier. C'est ainsi qu'on revient à une fraction.",
    },
    {
      id: "r5",
      kind: "maths.expression",
      body: "x est le nombre décimal, sans unité. La notation montre qu'en multipliant x par 100 puis en soustrayant x, 99x = 27, donc x = 27/99 = 3/11.",
      notation: "x = 0,272727...   100x = 27,272727...   99x = 27   x = 27/99 = 3/11",
      caption:
        "Multiplier par 100 aligne deux copies du bloc répété. La soustraction laisse une équation entière sans queue décimale.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Quel est le plus grand, 0,09 ou 0,1 ? Explique ta réponse.",
      steps: [
        {
          move: "Écris les deux nombres avec le même nombre de décimales. Les colonnes sont alors alignées.",
          why:
            "La comparaison se fait colonne par colonne. Les colonnes ne s'alignent que si les deux nombres montrent les mêmes colonnes. Écrire 0,1 comme 0,10 place un chiffre dans la colonne des centièmes.",
        },
        {
          move: "Compare d'abord la colonne des dixièmes : 0 contre 1.",
          why:
            "La colonne la plus haute qui diffère tranche la comparaison. Un dixième vaut plus que n'importe quel nombre de centièmes en dessous. Ici, elle décide tout de suite.",
        },
        {
          move: "Donc 0,1 est plus grand. Vérifie avec une quantité que tu connais.",
          why:
            "Dix centièmes, c'est un dixième, soit dix centimes contre les neuf centimes de 0,09. La vérification avec l'argent est d'accord avec les colonnes. La conclusion est donc fiable.",
        },
      ],
      answer: "0,1 est plus grand, parce que sa colonne des dixièmes contient 1 contre 0",
    },
    {
      id: "w2",
      prompt: "Calcule 0,4 multiplié par 0,3.",
      steps: [
        {
          move: "Multiplie les chiffres comme si les virgules n'existaient pas. Quatre fois trois font douze.",
          why:
            "Les chiffres se comportent comme dans une multiplication de nombres entiers. Seule la virgule est en question. Fais les chiffres d'abord, puis place la virgule.",
        },
        {
          move: "Compte les décimales. Une dans 0,4 et une dans 0,3, donc le résultat en demande deux.",
          why:
            "Un dixième fois un dixième donne un centième. Chaque décimale d'un facteur ajoute une décimale au résultat. Deux décimales en tout ici.",
        },
        {
          move: "Place la virgule pour obtenir 0,12. Puis vérifie l'ordre de grandeur par rapport aux facteurs.",
          why:
            "Trois dixièmes de quatre dixièmes doivent être une petite partie de 0,4. 0,12 en est un peu moins de la moitié. Une virgule mal placée donne 1,2, qui est plus grand que les deux facteurs. C'est impossible.",
        },
      ],
      answer: "0,12",
    },
    {
      id: "w3",
      prompt: "Écris 0,41666... sous forme de fraction irréductible.",
      steps: [
        {
          move: "Soit x = 0,41666... et multiplie par 100. Donc 100x = 41,666... .",
          why:
            "Le bloc qui se répète est le chiffre 6 seul. Le premier chiffre après la virgule, 4, ne se répète pas. Multiplier par 100 déplace la virgule après le 4 et le premier 6. Dans 100x, la queue répétée commence tout de suite.",
        },
        {
          move: "Multiplie aussi par 10 : 10x = 4,1666... .",
          why:
            "Les deux copies décalées doivent avoir la même queue répétée. En soustrayant l'une de l'autre, on l'annule. 10x est décalé d'un rang, ce qui aligne les queues.",
        },
        {
          move: "Soustrais : 90x = 37,5. Donc x = 37,5/90 = 375/900 = 5/12.",
          why:
            "41,666... moins 4,1666... font 37,5. Multiplie le haut et le bas par 10 pour enlever la virgule. Divise les deux par 75 pour simplifier. Le résultat est inférieur à 1 et proche de 0,4, ce qui correspond.",
        },
      ],
      answer: "5/12",
    },
    {
      id: "w4",
      prompt: "Écris 5/12 en nombre décimal, et dis s'il est fini ou périodique.",
      steps: [
        {
          move: "Divise 5 par 12 en division posée. Garde les restes.",
          why:
            "Un décimal est le résultat d'une division. La division posée montre pourquoi un décimal s'arrête ou tourne. 50 divisé par 12 donne 4, reste 2. Abaisse un zéro pour faire 20. 20 divisé par 12 donne 1, reste 8.",
        },
        {
          move: "Continue. 80 divisé par 12 donne 6, reste 8. Le reste 8 est déjà apparu.",
          why:
            "Dès qu'un reste se répète, tous les chiffres suivants doivent se répéter. La même division recommence. Le décimal ne s'arrête pas. Il tourne : 0,41666... .",
        },
        {
          move: "Donc 5/12 = 0,41666..., qui est périodique. Vérifie le dénominateur. 12 = 2² × 3.",
          why:
            "Un décimal fini a besoin d'un dénominateur construit uniquement avec des 2 et des 5. Ce sont les seuls nombres premiers de 10, 100 et 1000. Le facteur 3 n'en fait pas partie. Aucune puissance de dix n'est un multiple de 12. La fraction ne peut donc pas s'arrêter.",
        },
      ],
      answer: "0,41666..., qui est périodique",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "0,45 est plus grand que 0,5, parce que 45 est plus grand que 5.",
      whyItFails:
        "Les chiffres sont lus comme des nombres entiers. Cela revient à les traiter comme s'ils occupaient la même colonne. Ce n'est pas le cas. 0,45, c'est quarante-cinq centièmes. 0,5, c'est cinquante centièmes. Cinquante est le plus grand compte. Comparer des suites de chiffres ignore les colonnes qui donnent à chaque chiffre sa taille.",
      correction:
        "Donne aux deux nombres le même nombre de décimales. Puis compare colonne par colonne, de gauche à droite. Sous la forme 0,45 et 0,50, la colonne des dixièmes donne 4 contre 5. La question est réglée avant d'arriver aux centièmes.",
      contrast: {
        wrong: "0,45 est plus grand que 0,5 parce que 45 est plus grand que 5",
        right: "0,5 est plus grand que 0,45, parce que cinq dixièmes font cinquante centièmes",
      },
    },
    {
      id: "m2",
      belief: "Multiplier agrandit toujours un nombre. Donc 0,3 fois 0,2 doit être plus grand que 0,3.",
      whyItFails:
        "Une multiplication agrandit un nombre seulement quand le multiplicateur est supérieur à un. Un multiplicateur inférieur à un prend une partie de la quantité. Le résultat doit donc être plus petit que le nombre de départ. Si tu attends un agrandissement, une virgule mal placée te paraît raisonnable.",
      correction:
        "Lis la multiplication comme une fraction d'une quantité : deux dixièmes de trois dixièmes. Un dixième de trois dixièmes fait trois centièmes. Deux de ces dixièmes font six centièmes, ce qui est plus petit que trois dixièmes. L'estimation donne l'ordre de grandeur avant de placer la virgule.",
      contrast: {
        wrong: "0,3 × 0,2 = 0,6, parce que trois fois deux font six",
        right: "0,3 × 0,2 = 0,06, parce que des dixièmes fois des dixièmes donnent des centièmes",
      },
    },
    {
      id: "m3",
      belief: "0,999... est plus petit que 1, parce qu'il commence par 0 et n'atteint jamais 1.",
      whyItFails:
        "La notation ne décrit pas un processus qui s'arrête juste avant 1. Elle nomme le nombre unique vers lequel tend la suite 0,9 ; 0,99 ; 0,999 ; ... . Soit x = 0,999... . Alors 10x = 9,999... . En soustrayant, 9x = 9, donc x = 1. Il n'existe aucun nombre entre 0,999... et 1. Ce sont donc le même nombre, écrit de deux façons.",
      correction:
        "Traite le décimal périodique comme un nombre, pas comme une somme inachevée. Utilise le raisonnement par soustraction. Si les deux nombres étaient différents, leur différence serait positive. Chaque copie tronquée s'écarte de 1 d'une quantité qui devient plus petite que toute borne. Il ne reste donc aucune différence positive. L'algèbre rend l'égalité exacte, pas approchée.",
      contrast: {
        wrong: "0,999... est juste en dessous de 1",
        right: "0,999... est égal à 1",
      },
    },
    {
      id: "m4",
      belief: "Un décimal qui continue sans fin ne peut pas être une fraction. Il doit donc être irrationnel.",
      whyItFails:
        "Continuer sans fin n'est pas la même chose que ne pas avoir de motif. Un décimal périodique répète un bloc fixe. La méthode de soustraction transforme ce bloc en fraction : 0,272727... = 3/11. Les nombres irrationnels, comme la racine carrée de 2, ne s'arrêtent pas et ne se répètent pas. Un décimal périodique est rationnel par construction.",
      correction:
        "Cherche le bloc qui se répète. S'il y en a un, multiplie par 10 à la puissance de la longueur du bloc. Soustraye le nombre de départ et résous. Le résultat est un entier divisé par un autre. Cela le rend rationnel. Seul un décimal sans bloc répété peut être irrationnel.",
      contrast: {
        wrong: "0,333... est irrationnel parce qu'il ne finit jamais",
        right: "0,333... est égal à 1/3, donc il est rationnel",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Que vaut le chiffre 7 dans 0,27 ?",
      hint: "Compte les colonnes à droite de la virgule : d'abord les dixièmes, puis les centièmes.",
      answer: "Sept centièmes, parce qu'il est dans la deuxième colonne après la virgule",
      feedback: {
        correct: "Tu as nommé la colonne d'abord, et la valeur en découle.",
        incorrect: "Le 7 ne vaut pas sept dixièmes. La colonne des dixièmes contient le 2 ; le 7 est une colonne plus à droite.",
      },
    },
    {
      id: "p2",
      prompt: "Quel est le plus grand, 0,6 ou 0,58 ?",
      hint: "Écris les deux avec deux décimales avant de comparer quoi que ce soit.",
      answer: "0,6 est plus grand, parce que 0,60 a six dixièmes contre cinq dixièmes",
      feedback: {
        correct: "Égaliser les décimales a transformé une comparaison de chiffres en comparaison de colonnes.",
        incorrect: "Compare la colonne des dixièmes, pas les chiffres : 6 contre 5 tranche avant que les centièmes comptent.",
      },
    },
    {
      id: "p3",
      prompt: "Calcule 0,5 multiplié par 0,6. Dis si le résultat doit être plus petit que 0,5.",
      hint: "Multiplie cinq par six d'abord, puis décide combien de décimales le résultat demande.",
      answer: "0,30, qui est plus petit que 0,5 parce que six dixièmes de 0,5 en sont une partie",
      feedback: {
        correct: "Deux décimales, et la vérification de l'ordre de grandeur est d'accord avec les chiffres.",
        incorrect: "Cinq fois six font trente, et deux décimales donnent 0,30 : un résultat de 3 ou de 0,3 a la virgule au mauvais endroit.",
      },
    },
    {
      id: "p4",
      prompt: "Écris 1/6 en nombre décimal, et dis quel chiffre se répète.",
      hint: "Divise 1 par 6 et observe le reste après le premier chiffre.",
      answer: "0,1666..., donc le 6 se répète",
      feedback: {
        correct: "Tu as suivi le reste, ce qui rend visible le chiffre qui se répète.",
        incorrect: "Un divisé par six ne fait pas 0,16. Après le premier chiffre, le reste est 4, et abaisser un zéro donne 40 divisé par 6, soit 6 reste 4 ; le 6 se répète.",
      },
    },
    {
      id: "p5",
      prompt: "Écris 0,444... sous forme de fraction irréductible.",
      hint: "Soit x = 0,444..., puis multiplie par 10 et soustrais x.",
      answer: "4/9, parce que 10x moins x font 9x, et 9x = 4",
      feedback: {
        correct: "La soustraction a enlevé la queue répétée et laissé une équation entière.",
        incorrect: "Multiplier par 10 donne 4,444..., pas 4. Soustrais aussi le x de départ : 10x moins x font 9x, et les queues s'annulent pour laisser 4.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcule 0,3 multiplié par 0,2 et donne un résultat décimal.",
      modelAnswer: "0,06",
      marking: [
        "Multiplie les chiffres pour obtenir six.",
        "Donne le résultat avec deux décimales, parce que chaque facteur en a une.",
      ],
      check: { accepted: ["0.06", ".06", "0.060", "0,06", "0,060"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un élève dit que 0,45 doit être plus grand que 0,5 parce que 45 est plus grand que 5. Explique ce qui ne va pas dans ce raisonnement. Montre la comparaison qui tranche.",
      modelAnswer:
        "Le raisonnement compare les chiffres comme s'ils étaient des nombres entiers dans la même colonne, mais ce n'est pas le cas : 0,45, c'est quarante-cinq centièmes, et 0,5, c'est cinq dixièmes, soit cinquante centièmes. Écrits avec le même nombre de décimales, 0,45 et 0,50, la colonne des dixièmes donne 4 contre 5, donc 0,5 est le plus grand. Le nombre de chiffres n'a pas d'importance ; c'est la colonne qui donne sa valeur au chiffre.",
      marking: [
        "Dit que les chiffres des deux nombres n'occupent pas les mêmes colonnes.",
        "Convertit les deux en centièmes, ou complète 0,5 en 0,50, pour comparer ce qui est comparable.",
        "Conclut que 0,5 est plus grand, en accord avec la comparaison des colonnes.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt:
        "Écris 0,272727... sous forme de fraction irréductible. Montre la soustraction qui enlève la partie répétée.",
      modelAnswer:
        "Soit x = 0,272727... . Alors 100x = 27,272727..., parce que multiplier par 100 déplace la virgule après un bloc entier de deux chiffres. En soustrayant x de 100x, on obtient 99x = 27, donc x = 27/99 = 3/11. La queue répétée s'annule parce que les deux nombres ont les mêmes chiffres après la virgule.",
      marking: [
        "Partie (a) : 100x − x = 27 (1 point).",
        "Partie (b) : écrit la fraction 27/99 (1 point).",
        "Partie (b) : simplifie 27/99 en 3/11 (1 point).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Soit x = 0,272727... . Combien vaut 100x − x ?",
            marks: 1,
            answer: 27,
            explanation:
              "100x = 27,272727... et x = 0,272727..., donc la soustraction donne exactement 27. La queue répétée est identique dans les deux nombres et s'annule.",
          },
          {
            id: "b",
            prompt: "Déduis-en x sous forme de fraction irréductible.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "3/11",
                accept: ["3/11", "3 / 11"],
              },
            ],
            explanation:
              "La soustraction donne 99x = 27, donc x = 27/99. Les deux nombres se divisent par 9, ce qui donne 3/11. Le résultat est inférieur à 1 et proche de 0,27, ce qui correspond au décimal de départ.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "structured",
      prompt:
        "Écris 5/12 en nombre décimal. Utilise des points ou des points de suspension pour montrer la partie répétée.",
      modelAnswer:
        "0,41666..., où le 6 se répète. Avec la notation par points, le point se place au-dessus du 6.",
      marking: [
        "Partie (a) : écrit 0,41666... et montre le 6 qui se répète (1 point).",
        "Partie (b) : identifie 6 comme chiffre répété (1 point).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Écris 5/12 en nombre décimal, en continuant jusqu'à ce qu'un chiffre se répète.",
            marks: 1,
            response: "short",
            short: [
              {
                id: "a1",
                marks: 1,
                label: "0,41666... avec le 6 qui se répète",
                accept: ["0.41666...", "0.4166...", "0.416 recurring", "0.41 6 recurring", "0,41666...", "0,4166..."],
              },
            ],
            explanation:
              "Diviser 5 par 12 donne 0,4 avec un reste de 2, puis 0,41 avec un reste de 8, puis 0,416 avec de nouveau un reste de 8. Le reste 8 se répète, donc le chiffre 6 se répète sans fin : 0,41666... .",
          },
          {
            id: "b",
            prompt: "Quel chiffre se répète ?",
            marks: 1,
            answer: 6,
            explanation:
              "Après les chiffres 4 et 1, le reste 8 revient sans cesse, donc chaque chiffre suivant est 6. La partie répétée est le chiffre 6 seul.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Explique pourquoi 5/12 est périodique et non fini. Utilise les facteurs premiers de 12 dans ta réponse.",
      modelAnswer:
        "12 = 2 × 2 × 3. Une fraction irréductible a un décimal fini seulement si son dénominateur peut s'écrire avec des puissances de 2 et de 5, parce que ce sont les seuls facteurs premiers de 10, 100, 1000 et des autres dénominateurs qui donnent des décimaux finis. Le facteur 3 de 12 ne peut pas être simplifié parce que 5 et 12 n'ont aucun facteur commun, donc aucune puissance de dix n'est un multiple de 12. La division n'atteint donc jamais un reste nul et le décimal est périodique : 5/12 = 0,41666... .",
      marking: [
        "Écrit 12 = 2 au carré fois 3, ou liste les nombres premiers 2, 2 et 3 (1 point).",
        "Dit qu'un décimal fini exige un dénominateur construit uniquement avec des 2 et des 5 (1 point).",
        "Conclut que le facteur 3 rend le décimal périodique, en notant que 5/12 est déjà irréductible (1 point).",
      ],
    },
    {
      id: "a6",
      kind: "constructed-response",
      prompt:
        "Un élève dit que 0,999... doit être plus petit que 1 parce qu'il commence par 0. Explique, avec l'algèbre, pourquoi 0,999... = 1.",
      modelAnswer:
        "Soit x = 0,999... . Alors 10x = 9,999... . En soustrayant x de 10x, on obtient 9x = 9, donc x = 1. La soustraction est exacte : les queues infinies sont identiques et s'annulent. Il n'existe aucun nombre entre 0,999... et 1, donc les deux notations nomment le même nombre. Le 0 avant la virgule décrit le premier chiffre, pas une valeur qui s'arrête avant 1.",
      marking: [
        "Pose x = 0,999... et multiplie par 10 (1 point).",
        "Soustrait pour obtenir 9x = 9 (1 point).",
        "Conclut x = 1 et explique que les queues répétées s'annulent exactement, sans être arrondies (1 point).",
      ],
    },
    {
      id: "a7",
      kind: "structured",
      prompt:
        "Écris 0,41666... sous forme de fraction irréductible. Montre les deux multiplications que tu soustrais.",
      modelAnswer:
        "Soit x = 0,41666... . Alors 100x = 41,666... et 10x = 4,1666... . En soustrayant, on obtient 90x = 37,5, donc x = 37,5/90 = 375/900 = 5/12.",
      marking: [
        "Partie (a) : 100x − 10x = 37,5 (1 point).",
        "Partie (b) : écrit 375/900 (1 point).",
        "Partie (b) : simplifie 375/900 en 5/12 (1 point).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Soit x = 0,41666... . Combien vaut 100x − 10x ?",
            marks: 1,
            answer: 37.5,
            explanation:
              "100x = 41,666... et 10x = 4,1666..., donc la soustraction donne 37,5. La queue de 6 répétés est la même dans les deux nombres et s'annule.",
          },
          {
            id: "b",
            prompt: "Déduis-en x sous forme de fraction irréductible.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "5/12",
                accept: ["5/12", "5 / 12"],
              },
            ],
            explanation:
              "La soustraction donne 90x = 37,5, donc x = 37,5/90. En multipliant le numérateur et le dénominateur par 10, on obtient 375/900, et en divisant les deux par 75, on obtient 5/12.",
          },
        ],
      },
    },
    {
      id: "a8",
      kind: "constructed-response",
      prompt:
        "Écris 0,07 sous forme de fraction irréductible. Écris 3/10 en nombre décimal. Explique ce que les colonnes t'apprennent dans chaque sens.",
      modelAnswer:
        "0,07, c'est 7 centièmes, ou 7/100 ; le 0 de la colonne des dixièmes dit que cette colonne est vide et le 7 compte les centièmes. 3/10 = 0,3, parce que le 3 occupe la colonne des dixièmes, la première colonne après la virgule. La virgule marque la fin des unités ; les colonnes qui suivent comptent les dixièmes et les centièmes, donc un dénominateur de 10 ou de 100 correspond directement à ces colonnes.",
      marking: [
        "Donne 7/100 pour 0,07, pas 7/10.",
        "Donne 0,3 pour 3/10.",
        "Explique les colonnes des dixièmes et des centièmes et le rôle du zéro intérieur.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Une étiquette de pharmacie indique 0,5 mg et une seconde indique 0,45 mg. Un patient dit que la seconde étiquette doit être la plus grande dose parce qu'elle a plus de chiffres. Quelle dose est la plus grande, et que dirais-tu pour corriger le raisonnement sans simplement répéter la règle ?",
      whyItTransfers:
        "Le cadre est une étiquette de médicament, pas un exercice, et une erreur a une conséquence. L'élève doit utiliser la comparaison des colonnes pour corriger une croyance, pas pour calculer une réponse.",
      answer:
        "La dose de 0,5 mg est la plus grande : cinq dixièmes font cinquante centièmes contre quarante-cinq centièmes. Plus de chiffres signifie plus de précision dans l'impression, pas une quantité plus grande.",
      marking: [
        "Identifie 0,5 mg comme la plus grande dose.",
        "Explique la comparaison en centièmes, ou en complétant 0,5 en 0,50.",
        "Sépare le nombre de chiffres de la taille de la quantité.",
      ],
    },
    {
      id: "t2",
      prompt:
        "Une caisse partage 1 € également entre trois personnes. Elle affiche chaque part à 0,33 €, et un client dit que la caisse a perdu un centime. Explique quelle est la part exacte. Dis pourquoi l'affichage est arrondi. Dis si un centime a été perdu.",
      whyItTransfers:
        "L'élève doit distinguer une valeur périodique exacte d'un affichage arrondi, et réfléchir à l'endroit où se trouve la fraction de centime manquante au lieu de prendre l'affichage pour la réponse.",
      answer:
        "Chaque part exacte est 1/3 = 0,333... €, qui est périodique. La caisse affiche 0,33 € parce qu'elle montre l'argent au centime près. Trois affichages de 0,33 € font 0,99 €, mais le centime n'est pas perdu : les parts exactes font 1 €, et un paiement en espèces demanderait une décision d'arrondi. Le décimal périodique est la valeur exacte, pas une approximation.",
      marking: [
        "Donne la part exacte comme 1/3 ou 0,333... € (1 point).",
        "Explique que 0,33 € est un affichage arrondi au centime près (1 point).",
        "Explique le centime apparent sans prétendre que les parts exactes font 0,99 € (1 point).",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Quel est le plus grand, 0,7 ou 0,65 ?",
      answer: "0,7, parce que sept dixièmes font soixante-dix centièmes contre soixante-cinq.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Calcule 0,5 multiplié par 0,4.",
      answer: "0,2, parce que cinq fois quatre font vingt et deux décimales donnent vingt centièmes.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Quel est le plus grand, 0,305 ou 0,35 ? Explique en nommant la colonne qui décide.",
      answer:
        "0,35 est plus grand. Compare d'abord les dixièmes : les deux ont trois dixièmes, puis 0,305 n'a pas de centièmes tandis que 0,35 a cinq centièmes, donc la colonne des centièmes décide.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Écris 0,363636... sous forme de fraction irréductible.",
      answer: "4/11, parce que 100x − x = 99x = 36, et 36/99 se simplifie en 4/11.",
      when: "week-later",
    },
    {
      id: "x5",
      prompt: "Laquelle de 7/8 et de 5/6 a un décimal fini ? Explique avec le dénominateur.",
      answer:
        "7/8 est fini, parce que 8 = 2 au cube et que le dénominateur n'utilise que le nombre premier 2. 5/6 est périodique, parce que 6 = 2 × 3 et que le facteur 3 n'est ni 2 ni 5.",
      when: "month-later",
    },
  ],

  summary: [
    "Les colonnes continuent après la virgule : dixièmes, centièmes, millièmes. Chacune vaut un dixième de la précédente.",
    "Compare les décimaux colonne par colonne. Donne d'abord aux deux le même nombre de décimales.",
    "Un zéro à la fin ne change rien. Un zéro juste après la virgule garde une colonne ouverte.",
    "Pour multiplier des décimaux, multiplie les chiffres. Ajoute les décimales. Puis vérifie l'ordre de grandeur du résultat.",
    "Une fraction irréductible est finie dans un seul cas. Son dénominateur ne doit avoir aucun facteur premier autre que 2 et 5. Sinon, son décimal est périodique.",
    "Pour transformer un décimal périodique en fraction, multiplie pour aligner un bloc. Puis soustrais et résous.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque décimal est annoncé colonne par colonne, la virgule étant nommée comme la frontière entre les unités et les dixièmes, afin que le chiffre et sa colonne soient entendus ensemble. Un décimal périodique est annoncé « zéro virgule trois, période trois », ou avec le bloc répété nommé, pour que le point ne soit pas lu comme un nombre inachevé.",
    },
    {
      need: "dyslexia",
      alternative:
        "Les décimaux sont affichés avec les colonnes espacées et étiquetées au-dessus des chiffres, et les comparaisons sont écrites l'une au-dessus de l'autre pour que les colonnes s'alignent visiblement.",
    },
    {
      need: "motor",
      alternative:
        "Les réponses peuvent être données avec la virgule déjà placée et seulement les chiffres à taper, pour que la réponse ne dépende pas d'une petite touche.",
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
