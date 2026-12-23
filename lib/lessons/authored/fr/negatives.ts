import type { AuthoredLesson } from "../../../lesson-contract";

// French draft of the negative-numbers lesson. Machine draft; no native French
// teacher has reviewed it. Terms follow the French programme: nombres relatifs,
// opposé, droite graduée, valeur absolue.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "negatives",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Programme de mathématiques, nombre : nombres relatifs, ordre et quatre opérations",
    level: "Cycle 4",
    note: "Objectif rédigé à partir du contenu officiel de la discipline ; aucun texte du programme n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Placer des nombres relatifs sur une droite graduée. Ranger un ensemble mixte. Dire pourquoi un plus grand chiffre sous zéro donne un plus petit nombre.",
      evidence:
        "L'élève range correctement −9, −4, 0 et 2 et dit que −9 est plus à gauche, donc plus petit, même si 9 est le plus grand chiffre.",
    },
    {
      statement:
        "Soustraire un nombre négatif. Le lire comme l'annulation d'un déplacement vers la gauche. Montrer le sens sur une droite graduée.",
      evidence:
        "L'élève calcule 5 − (−3) = 8 et explique qu'annuler une dette de trois laisse trois de mieux, au lieu de soustraire les tailles pour obtenir 2.",
    },
    {
      statement:
        "Décider du signe d'un produit ou d'un quotient avant de calculer. Vérifier une division par sa multiplication.",
      evidence:
        "L'élève dit que (−2) × (−3) doit être positif parce que le sens s'inverse deux fois, donne 6, et vérifie avec 6 ÷ (−3) = −2.",
    },
    {
      statement:
        "Utiliser les quatre opérations sur des fractions négatives. Les ranger par position. Chercher un dénominateur commun avant d'additionner ou de soustraire.",
      evidence:
        "L'élève calcule −2/3 + 1/4 = −5/12 et −3/4 ÷ 2/5 = −15/8, en décidant du signe avant de calculer.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "fractions", "fraction-ops"],
    check: [
      {
        id: "n1",
        question: "Dans 156, que vaut le chiffre 5 ?",
        answer: "Cinquante, parce qu'il occupe la colonne des dizaines.",
        targets: ["place-value"],
      },
      {
        id: "n2",
        question: "Quel nombre est le plus éloigné de zéro : 7 ou 2 ?",
        answer: "Sept, de cinq pas.",
        targets: ["place-value"],
      },
      {
        id: "n3",
        question: "Quel est le plus grand : trois quarts ou deux tiers ?",
        answer:
          "Trois quarts : en douzièmes, ils valent neuf douzièmes et huit douzièmes. Les deux derniers objectifs comparent et calculent avec des fractions négatives ; cette comparaison positive doit donc être solide. Sinon, lis la leçon sur les fractions avant de continuer.",
        targets: ["fractions"],
      },
      {
        id: "n4",
        question: "Calcule deux tiers plus un quart.",
        answer:
          "Onze douzièmes : huit douzièmes plus trois douzièmes. Les objectifs sur les fractions utilisent la même méthode du dénominateur commun, avec les signes. Si ce n'est pas solide, reprends la leçon sur les opérations sur les fractions avant la dernière partie.",
        targets: ["fraction-ops"],
      },
    ],
  },

  introduction: {
    hook:
      "Un parking souterrain numérote ses niveaux −1, −2 et −3. « Moins deux » ne veut pas dire qu'on enlève deux voitures. C'est un niveau, deux étages sous la rue. Un nombre négatif est une position. Une fois cela vu, toute question sur les négatifs parle de place et de déplacement.",
    why:
      "Une température sous zéro et une dette utilisent la même image. Une profondeur sous la mer aussi. Un point sous l'axe des abscisses également. Le signe dit de quel côté de zéro se trouve la valeur. Les chiffres disent à quelle distance de zéro elle va. Toutes les règles de cette leçon viennent de cette image. Un élève qui oublie une règle peut la reconstruire. Prévois deux séances. Fais d'abord la droite graduée, le rangement, la soustraction et les règles de signe. Fais la partie sur les fractions négatives ensuite : elle demande les dénominateurs communs et la multiplication des fractions. Les troisième et quatrième questions de départ vérifient d'abord ce socle.",
  },

  explanation: [
    {
      heading: "Sous zéro, c'est encore une position",
      paragraphs: [
        "Un nombre négatif est une position sur la droite graduée. Ce n'est pas un signe moins collé à une quantité. Les températures sous zéro, les étages sous le sol, les profondeurs sous l'eau et les dettes vont toutes dans le même sens : vers le bas, vers la gauche, ou sous la ligne où se trouve zéro. Deux est à deux pas à droite de zéro. Moins deux est à deux pas à gauche. Les deux sont à deux pas de zéro, de part et d'autre.",
        "La distance à zéro et la position sont deux choses différentes. C'est pourquoi le classement des nombres négatifs surprend. Sept est plus grand que deux. Mais −7 est plus à gauche que −2. Donc −7 est le plus petit nombre. Les chiffres disent à quelle distance de zéro la valeur se trouve. Le signe dit de quel côté. En lisant de gauche à droite, on va du plus petit au plus grand. Donc −7 vient avant −2.",
      ],
    },
    {
      heading: "Additionner va à droite, soustraire va à gauche",
      paragraphs: [
        "Additionner déplace le long de la droite. Soustraire déplace dans l'autre sens. Le signe du nombre dit dans quel sens va le déplacement. Ajouter 4 avance de quatre pas vers la droite. Ajouter −4 avance de quatre pas vers la gauche. Soustraire 3 recule de trois pas. Soustraire −3 annule un déplacement vers la gauche : cela fait donc avancer de trois pas vers la droite. L'opération nomme le déplacement. Le signe nomme le sens.",
        "Ainsi 5 − (−3) = 8, et non 2. Une dette de trois est annulée : tu as trois de plus. Ta position passe de cinq à huit. Lis cela comme un trajet. Pars de cinq. Retire un déplacement de trois vers la gauche. Tu arrives à huit. Vérifie sur la droite. Cela repère l'erreur fréquente qui consiste à soustraire les tailles. Ce sont les signes qui décident, pas les tailles.",
      ],
    },
    {
      heading: "Deux négatifs donnent un positif",
      paragraphs: [
        "Multiplier par un nombre négatif inverse le sens. Deux négatifs l'inversent deux fois. Cela ramène au point de départ. 6 × (−1) = −6. Applique encore −1 et tu obtiens 6. C'est pourquoi deux négatifs donnent un positif. Chaque facteur négatif change le signe une fois. Deux changements s'annulent. La division suit la même règle. Une division demande quel nombre, multiplié par le diviseur, donne le résultat.",
        "Une régularité montre la règle sans la réciter. Garde le deuxième facteur à −3. 3 × (−3) = −9. 2 × (−3) = −6. 1 × (−3) = −3. 0 × (−3) = 0. Chaque fois que le premier facteur baisse de 1, le produit augmente de 3. Continue la régularité. (−1) × (−3) = 3. (−2) × (−3) = 6. Le même raisonnement fonctionne pour n'importe quel facteur négatif fixé. La règle de signe n'est donc pas un cas particulier.",
      ],
    },
    {
      heading: "Une fraction peut aussi se trouver sous zéro",
      paragraphs: [
        "Une fraction est un nombre : elle a donc une place sur la même droite. −2/3 se trouve à deux tiers d'unité à gauche de zéro ; −3/4 se trouve à trois quarts d'unité à gauche. Pour les ranger, utilise un dénominateur commun. −2/3 = −8/12. −3/4 = −9/12. −9/12 est plus à gauche. Donc −3/4 est le plus petit nombre. Le signe ne change pas la façon de comparer les fractions. Il change le côté de zéro où elles se trouvent.",
        "Les quatre opérations utilisent les mêmes règles de signe, avec l'arithmétique des fractions que tu connais. Additionne ou soustrais seulement après avoir aligné les dénominateurs. −2/3 + 1/4 = −8/12 + 3/12 = −5/12. Le terme négatif est plus grand en valeur absolue, donc le résultat reste négatif. Pour multiplier et diviser, décide d'abord du signe, puis travaille avec les tailles. (−2/3) × (−1/2) = 1/3. −3/4 ÷ 2/5 = −3/4 × 5/2 = −15/8. Une fraction négative n'est pas une nouvelle sorte de nombre. C'est la même arithmétique, avec un sens.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.number-line",
      body:
        "La droite montre un départ de 5, puis le retrait de −3, un déplacement de trois vers la gauche qui s'annule : 5 − (−3) = 8.",
      notation: "5 − (−3) = 8",
      caption:
        "La flèche se retourne. Elle ne raccourcit pas. Annuler un déplacement vers la gauche fait aller la position vers la droite. C'est pourquoi le résultat augmente.",
      figure: {
        spec: {
          kind: "number-line",
          min: -2,
          max: 9,
          ticks: [
            { value: 0, label: "0" },
            { value: 2, label: "2" },
            { value: 4, label: "4" },
            { value: 6, label: "6" },
            { value: 8, label: "8" },
          ],
          marks: [
            { value: 5, label: "5" },
            { value: 8, label: "8" },
          ],
          jump: { from: 5, to: 8, label: "+3" },
        },
        caption:
          "La flèche montre le résultat de 5 − (−3). Trois places à droite de 5 donnent 8. Soustraire un négatif revient à ajouter sa taille. Les graduations montrent ce sens. La règle est donc un déplacement sur la droite, pas un signe à mémoriser.",
      },
    },
    {
      id: "r2",
      kind: "maths.number-line",
      body: "La droite montre −9, −4, 0 et 2 dans l'ordre croissant. Lire de gauche à droite va du plus petit au plus grand.",
      notation: "−9 < −4 < 0 < 2",
      caption:
        "De gauche à droite, on va du plus petit au plus grand. −9 est le plus à gauche, donc le plus petit. Pourtant 9 est le plus grand chiffre de la droite.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Le produit de deux nombres négatifs a un signe positif : (−2) × (−3) = 6. Ce calcul montre que la taille est le produit des deux tailles.",
      notation: "(−2) × (−3) = 6",
      caption:
        "Deux changements ramènent le signe positif. La taille est six : elle vient du produit des deux tailles. Les signes ne changent pas la taille.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body: "Un dénominateur commun, 12, transforme la comparaison de −2/3 et −3/4 en comparaison de positions. La notation montre que −3/4 = −9/12 est plus à gauche que −2/3 = −8/12.",
      notation: "−2/3 = −8/12   −3/4 = −9/12   donc −3/4 < −2/3",
      caption:
        "Les deux valeurs sont à gauche de zéro. −9/12 est plus à gauche que −8/12. C'est donc le plus petit nombre.",
    },
    {
      id: "r5",
      kind: "maths.expression",
      body: "La règle montre que le signe du quotient est négatif, puis on multiplie par la fraction renversée : −3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8.",
      notation: "−3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8",
      caption:
        "Une valeur négative rend le quotient négatif. Diviser par deux cinquièmes revient à multiplier par cinq demis. La taille est donc quinze huitièmes.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Calcule 5 − (−3).",
      steps: [
        {
          move: "Pars de 5. Tu annules un déplacement de 3 vers la gauche.",
          why:
            "Soustraire un négatif annule un déplacement vers la gauche. Le trajet se retourne ; il ne continue pas.",
        },
        {
          move: "Annuler trois pas à gauche revient à faire trois pas à droite. Va de 5 à 8.",
          why:
            "La taille du déplacement ne change pas. Seul son sens s'inverse. C'est ce que fait le double signe.",
        },
        {
          move: "Écris le résultat 8. Vérifie en ajoutant : 8 + (−3) = 5.",
          why:
            "Ajouter le négatif redonne la valeur de départ. Cela montre que tu as inversé le sens.",
        },
      ],
      answer: "8",
    },
    {
      id: "w2",
      prompt: "Calcule (−2) × (−3) en continuant une régularité, puis vérifie le signe.",
      steps: [
        {
          move:
            "Garde le deuxième facteur à −3. Baisse le premier facteur de un en un. 3 × (−3) = −9. 2 × (−3) = −6. 1 × (−3) = −3. 0 × (−3) = 0.",
          why:
            "Chaque ligne contient une copie de moins de la même quantité négative. L'arithmétique impose la régularité. Garder le deuxième facteur fixe fait de la dernière ligne le produit cherché.",
        },
        {
          move: "Le produit augmente de 3 chaque fois que le premier facteur baisse de 1.",
          why:
            "Le pas vaut la taille du deuxième facteur. Une copie de moins retire cette quantité d'un total négatif.",
        },
        {
          move:
            "Continue deux lignes. (−1) × (−3) = 3. Puis (−2) × (−3) = 6. Vérifie avec 6 ÷ (−3) = −2.",
          why:
            "Le produit suit maintenant la même règle sur deux lignes de suite. Tu n'as pas changé de deuxième facteur. La division redonne le premier facteur et confirme le signe : un positif divisé par un négatif est négatif.",
        },
      ],
      answer: "6",
    },
    {
      id: "w3",
      prompt: "Calcule −2/3 + 1/4.",
      steps: [
        {
          move: "Écris les deux fractions avec le dénominateur commun 12 : −2/3 = −8/12 et 1/4 = 3/12.",
          why:
            "Les douzièmes sont une unité commune. Tu peux maintenant additionner les numérateurs. Chaque fraction garde sa valeur : tu as multiplié le haut et le bas par le même nombre.",
        },
        {
          move: "Additionne les numérateurs signés : −8 + 3 = −5. La somme est −5/12.",
          why:
            "Le terme négatif est plus grand en valeur absolue, donc le résultat reste négatif. Ajouter trois douzièmes à moins huit douzièmes avance vers la droite sans atteindre zéro.",
        },
        {
          move: "Vérifie sur la droite. −2/3 vaut environ −0,67. Ajoute 0,25 et tu avances vers −0,42 environ. C'est −5/12.",
          why:
            "Le résultat doit se trouver entre −2/3 et 0 : tu n'as ajouté qu'un quart positif. −5/12 vaut environ −0,42, ce qui convient.",
        },
      ],
      answer: "−5/12",
    },
    {
      id: "w4",
      prompt: "Calcule −3/4 ÷ 2/5.",
      steps: [
        {
          move: "Décide d'abord du signe. Il y a une valeur négative, donc le quotient est négatif.",
          why:
            "La division suit la même règle de signe que la multiplication. Un facteur négatif change le signe une fois.",
        },
        {
          move: "Remplace la division par 2/5 par une multiplication par son inverse, 5/2. Calcule donc 3/4 × 5/2.",
          why:
            "Diviser par une fraction demande combien de fois elle tient. Multiplier par l'inverse donne le même compte. Trois quarts divisés par deux cinquièmes, c'est trois quarts fois cinq demis.",
        },
        {
          move: "Multiplie les tailles : 3 × 5 = 15 et 4 × 2 = 8. La taille est 15/8. Applique le signe : −15/8, ou −1 7/8.",
          why:
            "Le résultat est plus grand en taille que trois quarts : diviser par un nombre inférieur à un augmente le compte. Vérifie : −15/8 × 2/5 = −30/40 = −3/4.",
        },
      ],
      answer: "−15/8 (ou −1 7/8)",
    },
    {
      id: "w5",
      prompt: "Quel est le plus petit : −3/4 ou −2/3 ?",
      steps: [
        {
          move: "Écris les deux fractions avec le dénominateur 12 : −3/4 = −9/12 et −2/3 = −8/12.",
          why:
            "Un dénominateur commun donne à chaque morceau la même taille. Les numérateurs comptent alors une même unité : tu peux les comparer directement.",
        },
        {
          move: "Compare les positions. −9/12 est un douzième plus à gauche que −8/12.",
          why:
            "Sur la droite graduée, plus à gauche signifie plus petit. Les signes négatifs ne renversent pas cela : ils placent les deux valeurs à gauche de zéro.",
        },
        {
          move: "Donc −3/4 est plus petit. Vérifie avec les décimaux : −0,75 < −0,666…",
          why:
            "Le contrôle décimal confirme la comparaison des fractions. La conclusion ne repose pas sur une seule écriture.",
        },
      ],
      answer: "−3/4",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "−7 est plus grand que −2, parce que 7 est plus grand que 2.",
      whyItFails:
        "L'ordre sur la droite graduée parle de position, pas de distance. −7 est plus à gauche que −2. Plus à gauche signifie plus petit. Comparer les chiffres donne donc la réponse inverse. Une température de −7 °C est plus froide que −2 °C : tu peux le vérifier.",
      correction:
        "Compare les positions, pas les chiffres. Place les deux nombres sur la droite et lis de gauche à droite. Quand les signes diffèrent, le négatif est toujours le plus petit. Quand les deux sont négatifs, un plus grand chiffre donne un plus petit nombre.",
      contrast: {
        wrong: "−7 > −2, parce que 7 est plus grand que 2",
        right: "−7 < −2, parce que −7 est plus à gauche et qu'il fait sept degrés de moins",
      },
    },
    {
      id: "m2",
      belief: "5 − (−3) = 2, parce que soustraire rend toujours un nombre plus petit.",
      whyItFails:
        "Soustraire rend un nombre plus petit seulement quand on soustrait une quantité positive. Soustraire un négatif annule une dette : le total augmente de la taille de cette dette. Annule trois de dette et l'emprunteur a trois de plus. La position monte à 8, pas à 2.",
      correction:
        "Réécris toute soustraction d'un négatif comme une addition. 5 − (−3) devient 5 + 3. Le sens est alors clair. La droite graduée confirme le résultat.",
      contrast: {
        wrong: "5 − (−3) = 2, parce que soustraire rend plus petit",
        right: "5 − (−3) = 8, parce qu'annuler une dette de 3 laisse 3 de plus qu'avant",
      },
    },
    {
      id: "m3",
      belief: "−2/3 + 1/4 = −1/7, parce qu'on additionne les hauts et les bas.",
      whyItFails:
        "Les dénominateurs nomment la taille des morceaux. Des tiers et des quarts n'ont pas la même taille. Les additionner comme s'ils comptaient un même morceau est faux. Le bas obtenu n'est pas une unité commune, et le résultat ne décrit aucune quantité réelle. Réécris d'abord les deux fractions en douzièmes : −8/12 + 3/12 = −5/12.",
      correction:
        "Cherche d'abord un dénominateur commun, puis additionne seulement les numérateurs. Le signe s'applique à chaque numérateur : le terme négatif ajoute −8 douzièmes, pas +8 douzièmes.",
      contrast: {
        wrong: "−2/3 + 1/4 = −1/7",
        right: "−2/3 + 1/4 = −5/12",
      },
    },
    {
      id: "m4",
      belief: "−3/4 ÷ 2/5 = −3/4 × 2/5, parce que diviser par une fraction revient à multiplier.",
      whyItFails:
        "Diviser par deux cinquièmes demande combien de fois deux cinquièmes tiennent dans moins trois quarts. Ce résultat est plus grand que la multiplication par deux cinquièmes. L'inverse est cinq demis, pas deux cinquièmes. Multiplier par la même fraction rend le résultat plus petit et change l'opération.",
      correction:
        "Garde la première fraction, change la division en multiplication, retourne la deuxième fraction : −3/4 × 5/2 = −15/8. Décide du signe avant de multiplier les tailles.",
      contrast: {
        wrong: "−3/4 ÷ 2/5 = −6/20",
        right: "−3/4 ÷ 2/5 = −15/8",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Range dans l'ordre croissant : −4, 2, −9, 0.",
      hint: "Repère d'abord la position de chaque valeur par rapport à zéro avant d'en comparer deux.",
      answer: "−9, −4, 0, 2",
      feedback: {
        correct: "Ranger par position sur la droite, et non par taille des chiffres, donne directement ce résultat.",
        incorrect: "−9 est le plus à gauche, donc il vient en premier ; les chiffres disent seulement la distance à zéro.",
      },
    },
    {
      id: "p2",
      prompt: "Calcule 3 − (−6).",
      hint: "Soustraire un négatif annule un déplacement vers la gauche : la position avance vers la droite.",
      answer: "9, parce qu'annuler un déplacement de 6 vers la gauche depuis 3 mène à 9",
      feedback: {
        correct: "Le double signe a inversé le sens et le résultat a augmenté : c'est la vérification.",
        incorrect: "Trois, avec un déplacement de six vers la gauche annulé, avance de six vers la droite et arrive à neuf.",
      },
    },
    {
      id: "p3",
      prompt: "Calcule (−4) × 5, et décide du signe avant de multiplier.",
      hint: "Un facteur négatif change le signe une fois ; la taille est 4 × 5.",
      answer: "−20, parce qu'un facteur négatif rend le produit négatif",
      feedback: {
        correct: "Tu as décidé du signe d'après le nombre de facteurs négatifs, pas d'après les chiffres.",
        incorrect: "Quatre fois cinq font vingt, et un facteur négatif rend ce produit négatif : le résultat est −20.",
      },
    },
    {
      id: "p4",
      prompt: "Range dans l'ordre croissant : −3/4, −1/2, −7/8.",
      hint: "Écris les trois fractions avec le dénominateur 8 avant de les comparer.",
      answer: "−7/8, −3/4, −1/2, parce qu'en huitièmes elles valent −7/8, −6/8 et −4/8",
      feedback: {
        correct: "Un dénominateur commun a transformé la comparaison de fractions en comparaison de positions.",
        incorrect: "En huitièmes, les valeurs sont −7/8, −6/8 et −4/8. La plus négative est la plus à gauche, donc elle vient en premier.",
      },
    },
    {
      id: "p5",
      prompt: "Calcule −1/2 + 3/4.",
      hint: "Écris les deux fractions avec le dénominateur 4, puis additionne les numérateurs signés.",
      answer: "1/4, parce que −2/4 + 3/4 = 1/4",
      feedback: {
        correct: "Le dénominateur commun a permis de combiner directement les numérateurs signés.",
        incorrect: "−1/2 vaut −2/4. En ajoutant 3/4, on obtient 1/4 : le résultat reste positif mais plus petit que 3/4.",
      },
    },
    {
      id: "p6",
      prompt: "Calcule (−2/3) × (−3/5).",
      hint: "Décide du signe d'après le nombre de facteurs négatifs avant de multiplier les tailles.",
      answer: "2/5, parce que deux facteurs négatifs donnent un produit positif et que 6/15 se simplifie en 2/5",
      feedback: {
        correct: "Tu as décidé du signe d'abord, puis simplifié la taille.",
        incorrect: "Deux facteurs négatifs rendent le produit positif. Multiplie les tailles pour obtenir 6/15, puis divise le haut et le bas par 3 pour obtenir 2/5.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcule −6 + 9.",
      modelAnswer: "3",
      marking: [
        "Avance de neuf places vers la droite depuis −6, au lieu d'additionner les tailles sans tenir compte du signe.",
        "Donne le résultat 3.",
      ],
      check: { accepted: ["3", "+3"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un élève écrit (−2) × (−3) = −6 et dit que deux négatifs donnent toujours un négatif. Explique l'erreur et donne le bon produit.",
      modelAnswer:
        "Chaque facteur négatif inverse le sens, donc deux facteurs négatifs l'inversent deux fois et le produit est positif. La taille est deux fois trois, soit six : le produit vaut 6 et non −6. La division le confirme : 6 ÷ (−3) = −2, ce qui redonne le facteur multiplié. L'élève a appliqué la règle d'un seul facteur négatif à un produit qui en a deux.",
      marking: [
        "Dit que chaque facteur négatif change le signe, donc que deux changements s'annulent.",
        "Donne le produit 6, avec la taille 2 × 3.",
        "Vérifie par la division et nomme la règle que l'élève a appliquée à tort.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt: "Calcule −2/3 + 1/4. Montre le dénominateur commun.",
      modelAnswer: "−2/3 = −8/12 et 1/4 = 3/12, donc −2/3 + 1/4 = −8/12 + 3/12 = −5/12.",
      marking: [
        "Partie (a) : écrit −2/3 = −8/12 (1 point).",
        "Partie (b) : additionne les numérateurs signés pour obtenir −5 (1 point).",
        "Partie (b) : écrit le résultat −5/12 (1 point).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Quel est le numérateur quand −2/3 est écrit avec le dénominateur 12 ?",
            marks: 1,
            answer: -8,
            explanation:
              "En multipliant le numérateur et le dénominateur de −2/3 par 4, on obtient −8/12. Le numérateur est −8 ; le signe négatif appartient à la fraction entière.",
          },
          {
            id: "b",
            prompt: "Calcule alors −2/3 + 1/4. Donne le résultat sous forme de fraction.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "−5/12",
                accept: ["-5/12", "−5/12"],
              },
            ],
            explanation:
              "−8/12 + 3/12 = −5/12. Le terme négatif est plus grand en valeur absolue, donc le résultat reste négatif.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "structured",
      prompt: "Calcule −3/4 ÷ 2/5. Donne le résultat sous forme de fraction ou de nombre mixte.",
      modelAnswer: "−3/4 ÷ 2/5 = −3/4 × 5/2 = −15/8 = −1 7/8.",
      marking: [
        "Partie (a) : identifie l'inverse 5/2 (1 point).",
        "Partie (b) : multiplie 3/4 par 5/2 pour obtenir 15/8 (1 point).",
        "Partie (b) : applique le signe négatif, ce qui donne −15/8 ou −1 7/8 (1 point).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Quel est l'inverse de 2/5 ?",
            marks: 1,
            response: "short",
            short: [
              {
                id: "a1",
                marks: 1,
                label: "5/2",
                accept: ["5/2", "5 / 2"],
              },
            ],
            explanation:
              "L'inverse d'une fraction échange son numérateur et son dénominateur : l'inverse de 2/5 est 5/2.",
          },
          {
            id: "b",
            prompt: "Calcule alors −3/4 ÷ 2/5.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "−15/8",
                accept: ["-15/8", "−15/8", "-1 7/8", "−1 7/8"],
              },
            ],
            explanation:
              "−3/4 × 5/2 = −15/8. Le quotient est négatif parce qu'il y a une valeur négative, et sa taille est plus grande que 3/4 parce qu'on a divisé par un nombre inférieur à 1.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt: "Quel est le plus petit : −3/4 ou −2/3 ? Explique avec un dénominateur commun.",
      modelAnswer:
        "−3/4 = −9/12 et −2/3 = −8/12. Les deux sont à gauche de zéro, et −9/12 est plus à gauche que −8/12, donc −3/4 est plus petit. Écrire les deux en douzièmes transforme la comparaison en comparaison de numérateurs d'un même morceau : −9 < −8. Les décimaux confirment : −0,75 < −0,666…",
      marking: [
        "Écrit les deux fractions avec le dénominateur 12, ou un autre dénominateur commun (1 point).",
        "Conclut que −3/4 est plus petit parce qu'il est plus à gauche (1 point).",
      ],
    },
    {
      id: "a6",
      kind: "short-answer",
      prompt: "Range −4, 2, −9 et 0 du plus petit au plus grand.",
      modelAnswer: "−9, −4, 0, 2",
      marking: [
        "Place les nombres négatifs à gauche de zéro et les range par position : −9 est plus petit que −4 même si 9 est plus grand que 4.",
        "Donne l'ordre complet −9, −4, 0, 2.",
      ],
      check: { accepted: ["-9, -4, 0, 2", "−9, −4, 0, 2", "-9,-4,0,2", "−9,−4,0,2", "-9 ; -4 ; 0 ; 2", "−9 ; −4 ; 0 ; 2", "−9 −4 0 2"] },
    },
    {
      id: "a7",
      kind: "constructed-response",
      prompt: "Calcule 3 − (−6). Explique pourquoi le résultat est plus grand que 3. Vérifie en ajoutant.",
      modelAnswer:
        "3 − (−6) = 3 + 6 = 9. Soustraire un déplacement de six vers la gauche annule ce déplacement, ce qui revient à avancer de six vers la droite. Le résultat est plus grand que 3 parce que le point de départ avance dans le sens positif. La vérification est 9 + (−6) = 3, qui redonne le nombre de départ.",
      marking: [
        "Réécrit la soustraction comme l'addition de l'opposé, 3 + 6 (1 point).",
        "Donne le résultat 9 (1 point).",
        "Explique le changement de sens : annuler un déplacement vers la gauche fait avancer vers la droite (1 point).",
        "Vérifie avec 9 + (−6) = 3 (1 point).",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Au sommet d'une montagne, la température est de −7 °C ; au niveau de la mer, elle est de 3 °C. Un élève dit que l'écart est de 4 °C, parce que 7 − 3 = 4. Donne le bon écart et explique ce que représente la soustraction.",
      whyItTransfers:
        "L'élève doit choisir un écart signé plutôt qu'un écart de tailles, puis interpréter le nombre comme un trajet sur la droite. Ce choix est le concept, et aucun calcul nu sur la page ne montre s'il a été fait.",
      answer:
        "L'écart est de 10 °C, parce que 3 − (−7) = 10 : du sommet au niveau de la mer, la température monte de dix degrés en traversant zéro. Soustraire 3 de 7 mesure l'écart entre les deux chiffres et ignore de quel côté de zéro se trouve le sommet.",
      marking: [
        "Donne 10 °C.",
        "Écrit la soustraction signée 3 − (−7), et non 7 − 3.",
        "Explique que le trajet traverse zéro et que l'élève a comparé des tailles au lieu de positions.",
      ],
    },
    {
      id: "t2",
      prompt:
        "Un sous-marin est à −3/4 km par rapport au niveau de la mer et descend encore de 2/5 km. Quelle est sa nouvelle position ? Explique pourquoi le résultat est plus négatif que chacune des valeurs de départ.",
      whyItTransfers:
        "Les deux quantités sont des fractions négatives, et l'opération est l'addition de deux déplacements vers la gauche. L'élève doit trouver un dénominateur commun et garder le sens, au lieu de soustraire les tailles parce qu'une valeur est déjà négative.",
      answer:
        "La nouvelle position est −23/20 km, ou −1 3/20 km : −3/4 − 2/5 = −15/20 − 8/20 = −23/20. Les deux déplacements vont vers le bas, donc la position va plus à gauche et le résultat est plus négatif que chacune des valeurs de départ.",
      marking: [
        "Écrit les deux fractions avec le dénominateur 20 (ou un autre dénominateur commun).",
        "Additionne les numérateurs signés pour obtenir −23/20, ou −1 3/20 km.",
        "Explique que deux déplacements vers le bas rendent la position plus négative.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Calcule 4 − (−6).",
      answer: "10, parce qu'annuler un déplacement de six vers la gauche depuis quatre mène à dix.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Calcule (−3) × (−4), et dis combien il y a de changements de signe.",
      answer: "12, parce que deux facteurs négatifs changent le signe deux fois.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "La température passe de −8 °C à 3 °C. Calcule la hausse et écris la soustraction qui la montre.",
      answer:
        "11 °C. Le changement est 3 − (−8) = 11 : soustraire un déplacement négatif l'annule, donc la température traverse zéro et monte de onze degrés au total.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Calcule −1/2 + 3/4.",
      answer: "1/4, parce que −2/4 + 3/4 = 1/4.",
      when: "week-later",
    },
    {
      id: "x5",
      prompt: "Calcule (−2/3) × (−3/5).",
      answer: "2/5, parce que deux facteurs négatifs donnent un produit positif et que 6/15 se simplifie en 2/5.",
      when: "month-later",
    },
  ],

  summary: [
    "Un nombre négatif est une position à gauche de zéro. Le signe dit de quel côté. Les chiffres disent à quelle distance.",
    "De gauche à droite sur la droite graduée, on va du plus petit au plus grand. Donc −7 est plus petit que −2.",
    "Soustraire un négatif annule un déplacement vers la gauche. C'est pourquoi 5 − (−3) = 8.",
    "Chaque facteur négatif change le signe une fois. Deux négatifs donnent donc un produit positif.",
    "Les fractions négatives suivent les mêmes règles. Range-les par position après un dénominateur commun. Décide du signe avant de multiplier ou de diviser.",
    "Pour diviser par une fraction, multiplie par son inverse. Le signe se décide séparément de la taille.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque trajet est annoncé comme un départ, un sens et une arrivée : un déplacement vers la gauche s'entend comme un sens, et non comme un signe moins devant un nombre. Une fraction négative est annoncée « moins deux tiers », le signe restant attaché à la fraction entière.",
    },
    {
      need: "dyslexia",
      alternative:
        "Le signe et la taille de chaque nombre sont étiquetés séparément dans les exemples résolus, pour qu'un signe moins ne soit jamais lu comme un tiret entre deux quantités.",
    },
    {
      need: "motor",
      alternative:
        "Les réponses sont saisies comme des nombres signés : ranger et soustraire des négatifs ne demande jamais de faire glisser des repères sur une droite.",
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
