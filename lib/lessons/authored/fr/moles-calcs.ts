import type { AuthoredLesson } from "../../../lesson-contract";

// Version française provisoire — Batch 43. Aucun enseignant francophone natif
// n'a encore relu cette leçon. Les termes scolaires suivent les programmes
// français et les programmes africains francophones documentés dans
// reports/FRENCH_SOURCES.md.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "moles-calcs",
  version: "1.0.0",
  subject: "chemistry",
  curriculum: {
    reference:
      "Chimie GCSE, chimie quantitative : mole, masse molaire, concentration, masses réagissantes et réactif limitant",
    level: "Key Stage 4 / GCSE",
    note:
      "Programme cité d'après le contenu officiel de chimie GCSE pour la chimie quantitative. Chaque explication, exemple, exercice et évaluation est original ; aucun texte de programme, question d'examen ou barème n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Expliquer que la mole est un nombre fixe de particules. Utiliser la masse molaire pour transformer une masse en quantité de matière.",
      evidence:
        "L'élève calcule la masse molaire de NaOH égale à 40, convertit 8.0 g en 0.20 mol, puis inverse le calcul pour retrouver 8.0 g à partir de 0.20 mol.",
    },
    {
      statement:
        "Calculer la quantité de soluté dans une solution. Utiliser sa concentration et son volume. Convertir d'abord les centimètres cubes en décimètres cubes.",
      evidence:
        "L'élève calcule que 25.0 cm³ d'une solution à 0.100 mol/dm³ contiennent 0.00250 mol, et explique pourquoi utiliser 25 au lieu de 0.0250 serait une erreur d'un facteur 1000.",
    },
    {
      statement:
        "Utiliser les coefficients d'une équation équilibrée comme rapport des quantités de matière. Calculer la quantité de produit formé.",
      evidence:
        "Pour C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, l'élève convertit 4.4 g de propane en 0.10 mol, applique le rapport 1:4 à l'eau et obtient 0.40 mol ou 7.2 g d'eau.",
    },
    {
      statement:
        "Trouver le réactif limitant. Diviser chaque quantité par son coefficient et comparer. L'utiliser pour calculer la quantité maximale de produit.",
      evidence:
        "Avec 4.0 mol de H₂ et 1.0 mol de O₂ pour 2H₂ + O₂ → 2H₂O, l'élève identifie l'oxygène comme réactif limitant, calcule 2.0 mol d'eau et laisse 2.0 mol d'hydrogène en excès.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["atoms-elements", "compounds-mixtures", "proportion"],
    check: [
      {
        id: "d1",
        question:
          "Que t'apprend la formule CO₂ sur les atomes d'une molécule ?",
        answer:
          "Une molécule de CO₂ contient un atome de carbone et deux atomes d'oxygène. Un indice appartient au symbole qui le précède. Le 2 double donc seulement l'oxygène. Il ne double pas toute la formule.",
        targets: ["atoms-elements"],
      },
      {
        id: "d2",
        question:
          "Un composé a une formule fixe. Un mélange peut varier. Pourquoi cela compte-t-il quand on compte les particules ?",
        answer:
          "La formule d'un composé fixe le rapport de ses atomes. Une unité de formule contient toujours le même nombre de chaque type d'atome. Un mélange peut contenir des proportions différentes de ses constituants. Une seule formule de particules ne peut donc pas décrire un mélange.",
        targets: ["compounds-mixtures"],
      },
      {
        id: "d3",
        question:
          "Une recette utilise 2 œufs pour 200 g de farine. Que signifie appeler les œufs l'ingrédient limitant ?",
        answer:
          "Le nombre d'œufs fixe le nombre de recettes complètes que l'on peut faire. La farine peut rester. Plus de farine ne permet pas une autre recette quand les œufs sont épuisés. La quantité limitante est utilisée en premier, dans le rapport demandé par la recette.",
        targets: ["proportion"],
      },
    ],
  },

  introduction: {
    hook:
      "On ne peut pas compter 6.02 × 10²³ particules une par une. On peut peser un échantillon. La mole relie ces deux actions. C'est un nombre fixe de particules. La masse d'une mole en grammes est égale à la masse molaire de la substance. Cette masse est la masse molaire, en grammes par mole. Un chimiste peut donc transformer une lecture de balance en un nombre de particules. Puis ce nombre redevient une masse de produit.",
    why:
      "Chaque calcul de chimie fait le même mouvement. Obtenir d'abord la quantité de matière en moles. Puis utiliser un rapport. Une masse, un volume de solution et une équation équilibrée ne peuvent pas être comparés tels quels. La mole leur donne une unité commune. Elle décide aussi de ce qu'une réaction peut produire. Le réactif qui s'épuise en premier plafonne le produit. C'est vrai quelle que soit la quantité ajoutée de l'autre réactif.",
  },

  explanation: [
    {
      heading: "Une mole est un compte que l'on peut peser",
      paragraphs: [
        "Une mole est une quantité de matière. Elle contient 6.02 × 10²³ particules. Ce nombre est la constante d'Avogadro. Une mole n'est ni une masse ni un volume. C'est un compte. L'unité est grande parce que les atomes sont très petits.",
        "Le nombre est choisi pour une raison. La masse d'une mole en grammes est égale à la masse molaire. Une mole de carbone-12 pèse 12 g. Une mole d'eau pèse environ 18 g. Une mole d'hydroxyde de sodium pèse 40 g. Chaque échantillon contient le même nombre d'unités de formule. Les masses diffèrent.",
        "La masse molaire est notée Mr. On additionne les masses atomiques relatives de chaque atome de la formule. Pour NaOH, Mr = 23 + 16 + 1 = 40. Pour CO₂, Mr = 12 + 2 × 16 = 44. Un indice appartient à l'atome qui le précède. Le 2 de CO₂ double donc seulement l'oxygène.",
        "Mr est un rapport. Il n'a pas d'unité. La masse molaire est la masse d'une mole. Son unité est g/mol. Son nombre est égal à Mr. La relation est n = m ÷ M. Ici, n est la quantité de matière, m la masse en grammes et M la masse molaire. Vérifier l'unité : des grammes divisés par des grammes par mole donnent des moles. Écrire Mr avec une unité mélange un rapport et une masse.",
      ],
    },
    {
      heading:
        "Travailler en moles, puis revenir à l'unité demandée",
      paragraphs: [
        "La plupart des questions donnent une grandeur et en demandent une autre. Convertir d'abord la grandeur donnée en moles. Puis utiliser le lien chimique. Puis convertir la réponse dans l'unité demandée. Cet ordre sépare l'arithmétique du rapport.",
        "Prenons 8.0 g d'hydroxyde de sodium. Mr = 40, donc M = 40 g/mol. Alors n = 8.0 ÷ 40 = 0.20 mol. Dans l'autre sens : m = 0.20 × 40 = 8.0 g. L'étape inverse est la vérification. Elle doit redonner la masse de la question.",
        "Une question de solution donne une concentration et un volume au lieu d'une masse. La concentration est la quantité de soluté dans un décimètre cube de solution. Son unité est mol/dm³. Un décimètre cube vaut 1000 cm³. Diviser d'abord un volume en cm³ par 1000. Puis utiliser n = c × V, avec V en dm³.",
        "Prenons 25.0 cm³ d'hydroxyde de sodium à 0.100 mol/dm³. V = 25.0 ÷ 1000 = 0.0250 dm³. Alors n = 0.100 × 0.0250 = 0.00250 mol. Utiliser 25 au lieu de 0.0250 donne 2.5 mol. C'est mille fois trop grand pour un si petit volume.",
        "Les mêmes liens fonctionnent dans l'autre sens. Pour trouver une concentration, utiliser c = n ÷ V. Pour trouver un volume, utiliser V = n ÷ c. Écrire l'unité à chaque remplacement. Un nombre correct dans une unité peut être absurde dans une autre.",
      ],
    },
    {
      heading:
        "L'équation équilibrée donne un rapport de quantités de matière",
      paragraphs: [
        "Les coefficients d'une équation équilibrée donnent le rapport dans lequel les particules réagissent. Prenons 2H₂ + O₂ → 2H₂O. Deux molécules d'hydrogène rencontrent une molécule d'oxygène. Elles forment deux molécules d'eau. En multipliant, le rapport reste le même. Deux moles d'hydrogène réagissent avec une mole d'oxygène. Elles forment deux moles d'eau.",
        "Les coefficients ne sont pas des masses. Deux moles de H₂ ont une masse d'environ 4 g. Une mole de O₂ a une masse d'environ 32 g. Un rapport de 4 à 32 est un rapport de masses. Ce n'est pas le rapport de réaction. Convertir d'abord chaque masse en moles.",
        "La combustion du propane est un exemple complet. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Le rapport est 1 mol de propane pour 5 mol d'oxygène. Il donne 3 mol de dioxyde de carbone et 4 mol d'eau. Prenons 4.4 g de propane. Sa masse molaire vaut 44 g/mol. Donc n = 4.4 ÷ 44 = 0.10 mol. Le rapport donne ensuite 0.40 mol d'eau. Sa masse vaut 0.40 × 18 = 7.2 g.",
        "Le rapport appartient à l'équation équilibrée. Il n'appartient pas à l'échantillon. Une autre masse de propane change les moles qui réagissent. Elle ne change pas le rapport 1:4. Équilibrer d'abord l'équation. Une équation non équilibrée ne donne aucun rapport fiable.",
      ],
    },
    {
      heading: "Le réactif limitant s'épuise en premier",
      paragraphs: [
        "Les réactifs ne sont souvent pas fournis dans le rapport exact. L'un d'eux s'épuise en premier. Ce réactif est le réactif limitant. Il plafonne la quantité de produit. L'autre réactif est en excès. Il en reste une partie. Le réactif limitant n'est pas toujours celui qui a la plus petite masse. Ce n'est pas toujours celui qui a le moins de moles.",
        "Diviser la quantité de chaque réactif par son coefficient. Le plus petit quotient désigne le réactif limitant. Prenons 2H₂ + O₂ → 2H₂O avec 4.0 mol de H₂ et 1.0 mol de O₂. L'hydrogène donne 4.0 ÷ 2 = 2.0. L'oxygène donne 1.0 ÷ 1 = 1.0. L'oxygène a le plus petit quotient. L'oxygène limite donc la réaction. Le produit est 2.0 mol d'eau. Il reste alors 2.0 mol d'hydrogène.",
        "Une vérification rapide en mots donne le même résultat. Deux moles d'hydrogène ont besoin d'une mole d'oxygène. Quatre moles d'hydrogène auraient besoin de deux moles d'oxygène. Il n'y en a qu'une. L'oxygène s'épuise donc en premier. Cette vérification est plus facile à dire. La comparaison par division par le coefficient fonctionne dans tous les cas.",
        "Une fois le réactif limitant trouvé, utiliser sa quantité avec le rapport. Ne pas additionner les produits des deux réactifs. Ne pas utiliser la quantité en excès comme si tout avait réagi. Le réactif qui s'épuise fixe la quantité maximale de produit.",
      ],
    },
    {
      heading:
        "Vérifier l'unité, l'ordre de grandeur et le calcul inverse",
      paragraphs: [
        "Trois vérifications repèrent la plupart des erreurs de moles. D'abord l'unité. Des grammes divisés par la masse molaire donnent des moles. Concentration × volume en dm³ donne des moles. Moles × masse molaire donne des grammes. Ensuite l'ordre de grandeur. Quelques grammes d'un composé représentent souvent une fraction de mole. Enfin l'inverse. Multiplier la réponse dans l'autre sens et voir si la valeur de départ revient.",
        "Garder la conversion de volume en dehors du rapport. Passer de 25.0 cm³ à 0.0250 dm³ est une étape de mesure. Appliquer les coefficients est une étape chimique. Une ligne non étiquetée cache l'étape qui a échoué.",
        "Arrondir seulement à la fin. Donner l'unité demandée par la question. 0.0025 mol est clair. 0.0025 seul pourrait être une masse, un volume ou un compte. Une réponse de concentration demande mol/dm³. Une réponse de masse demande des grammes. Une réponse de quantité demande des moles.",
        "Enfin, demander si la réponse a un sens chimique. Une réaction ne peut pas produire plus de produit que le réactif limitant ne le permet. Une solution ne peut pas contenir plus de soluté que l'on en a mis. Une masse ne peut pas apparaître de nulle part. Les nombres et la chimie doivent concorder.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.formula",
      body:
        "Ce lien transforme une masse mesurée en quantité de matière. La masse molaire est la masse d'une mole. Elle convertit les grammes en moles. Son nombre est égal à la masse molaire, qui n'a pas d'unité.",
      notation: "n = m ÷ M        m = n × M        M en g/mol        Mᵣ est sans dimension",
      caption:
        "Pour l'hydroxyde de sodium, Mr = 23 + 16 + 1 = 40. Donc M = 40 g/mol. Alors 8.0 g ÷ 40 g/mol = 0.20 mol. Dans l'autre sens : 0.20 mol × 40 g/mol = 8.0 g.",
    },
    {
      id: "r2",
      kind: "chemistry.formula",
      body:
        "La concentration est une quantité par volume de solution. Convertir le volume en décimètres cubes avant de remplacer. Un dm³ vaut 1000 cm³.",
      notation: "c = n ÷ V        n = c × V        V en dm³        cm³ ÷ 1000 = dm³",
      caption:
        "25.0 cm³ = 0.0250 dm³. Donc 0.100 mol/dm³ × 0.0250 dm³ = 0.00250 mol. Utiliser 25 dm³ serait mille fois trop grand.",
    },
    {
      id: "r3",
      kind: "chemistry.equation",
      body:
        "Les coefficients sont le rapport des quantités de matière. Ce ne sont pas un rapport de masses. Convertir chaque masse en moles avant de l'utiliser.",
      notation:
        "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O       1 mol : 5 mol : 3 mol : 4 mol",
      caption:
        "4.4 g de propane représentent 0.10 mol, car Mr(C₃H₈) = 44. Sa masse molaire M vaut donc 44 g/mol. Le rapport 1:4 donne ensuite 0.40 mol d'eau. Cette masse vaut 7.2 g.",
    },
    {
      id: "r4",
      kind: "chemistry.particle-model",
      body:
        "Une mole de n'importe quelle substance contient le même nombre de particules. Les particules elles-mêmes ont des masses différentes. Une mole d'eau contient 6.02 × 10²³ unités de formule. Une mole de dioxyde de carbone aussi. Leurs masses diffèrent car H₂O et CO₂ ont des masses molaires différentes.",
      notation:
        "1 mol H₂O = 6.02 × 10²³ unités de formule ≈ 18 g   ·   1 mol CO₂ = 6.02 × 10²³ unités de formule ≈ 44 g",
      caption:
        "Le compte est le même. La masse de chaque particule ne l'est pas. Une mole relie donc un nombre de particules à une masse pesable. Ce n'est pas une masse fixe en soi.",
    },
    {
      id: "r5",
      kind: "chemistry.calculation",
      body:
        "Les réactifs ne sont souvent pas dans le rapport exact. Diviser chaque quantité par son coefficient. Le plus petit quotient appartient au réactif limitant. Ce réactif contrôle le produit.",
      notation:
        "2H₂ + O₂ → 2H₂O   ·   4.0 mol H₂ ÷ 2 = 2.0   ·   1.0 mol O₂ ÷ 1 = 1.0   ·   O₂ est limitant   ·   2.0 mol H₂O se forment",
      caption:
        "L'oxygène s'épuise en premier. Le produit s'arrête donc à 2.0 mol, alors qu'il reste de l'hydrogène. Les 2.0 mol d'hydrogène restants sont l'excès.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Trouver le nombre de moles dans 8.0 g d'hydroxyde de sodium, NaOH. Utiliser Na = 23, O = 16 et H = 1. Puis trouver la masse de 0.20 mol de NaOH.",
      steps: [
        {
          move:
            "Additionner chaque atome de la formule pour obtenir la masse molaire.",
          why:
            "NaOH contient un sodium, un oxygène et un hydrogène. Donc 23 + 16 + 1 = 40. La masse molaire vaut 40, sans unité. La masse molaire est 40 g/mol. C'est la masse d'une mole.",
        },
        {
          move:
            "Diviser la masse par la masse molaire. Ici n = m ÷ M = 8.0 ÷ 40.",
          why:
            "Vérifier l'unité : des grammes divisés par des grammes par mole donnent des moles. Diviser par la masse molaire transforme une masse en nombre de particules. Cette masse peut être pesée sur une balance.",
        },
        {
          move:
            "On obtient n = 0.20 mol. Puis inverser l'étape pour la deuxième partie.",
          why:
            "0.20 × 40 = 8.0 g. Retrouver la masse de départ montre que la division et la masse molaire concordent.",
        },
      ],
      answer:
        "Mr(NaOH) = 23 + 16 + 1 = 40. Donc M = 40 g/mol. 8.0 g ÷ 40 g/mol = 0.20 mol. La masse de 0.20 mol vaut 0.20 mol × 40 g/mol = 8.0 g.",
    },
    {
      id: "w2",
      prompt:
        "Une solution a une concentration de 0.100 mol/dm³. Trouver la quantité de soluté dans 25.0 cm³ de cette solution.",
      steps: [
        {
          move:
            "Convertir le volume de centimètres cubes en décimètres cubes.",
          why:
            "La concentration est en mol/dm³. Le volume doit donc être en dm³. Un dm³ vaut 1000 cm³. Donc 25.0 cm³ = 0.0250 dm³.",
        },
        {
          move:
            "Multiplier la concentration par le volume : n = c × V.",
          why:
            "0.100 mol/dm³ × 0.0250 dm³ donne 0.00250 mol. Les unités dm³ s'annulent. Il reste des moles.",
        },
        {
          move:
            "Vérifier l'ordre de grandeur et le calcul inverse.",
          why:
            "Un petit volume d'une solution faible doit contenir une petite quantité. Diviser 0.00250 par 0.0250 donne 0.100 mol/dm³. C'est la concentration de départ.",
        },
      ],
      answer:
        "25.0 cm³ = 0.0250 dm³. n = 0.100 × 0.0250 = 0.00250 mol.",
    },
    {
      id: "w3",
      prompt:
        "L'équation est 2H₂ + O₂ → 2H₂O. On mélange 4.0 mol d'hydrogène avec 1.0 mol d'oxygène. Trouver le réactif limitant. Calculer la quantité maximale d'eau formée. Combien d'hydrogène reste-t-il ?",
      steps: [
        {
          move:
            "Diviser la quantité de chaque réactif par son coefficient.",
          why:
            "Hydrogène : 4.0 ÷ 2 = 2.0. Oxygène : 1.0 ÷ 1 = 1.0. Le plus petit quotient désigne le réactif qui s'épuise en premier. C'est l'oxygène.",
        },
        {
          move:
            "Utiliser la quantité limitante avec le rapport du produit.",
          why:
            "Une mole de O₂ forme deux moles de H₂O. Donc 1.0 mol de O₂ forme 2.0 mol de H₂O. L'oxygène plafonne le produit, pas la plus grande quantité d'hydrogène.",
        },
        {
          move:
            "Soustraire l'hydrogène qui a réagi de l'hydrogène fourni.",
          why:
            "Deux moles de H₂ réagissent avec une mole de O₂. Donc 2.0 mol de H₂ sont utilisées. Sur 4.0 mol, il reste 2.0 mol d'hydrogène en excès.",
        },
      ],
      answer:
        "L'oxygène est limitant, car 1.0 ÷ 1 est plus petit que 4.0 ÷ 2. La réaction forme 2.0 mol d'eau. Il reste 2.0 mol d'hydrogène non réagi.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Une mole est une masse, donc une mole de chaque substance a la même masse.",
      whyItFails:
        "Une mole est un compte de 6.02 × 10²³ particules. Ce n'est pas une masse fixe. Une mole de carbone-12 pèse 12 g. Une mole d'eau pèse environ 18 g. Leurs particules ont des masses différentes. Le compte est le même. La masse de chaque particule ne l'est pas.",
      correction:
        "Garder le compte et la masse séparés. Une mole contient toujours le nombre d'Avogadro de particules. Sa masse en grammes est égale à la masse molaire de cette substance.",
      contrast: {
        wrong:
          "une mole de n'importe quelle substance pèse pareil parce qu'une mole est une masse",
        right:
          "une mole contient le même nombre de particules, mais sa masse en grammes est égale à la masse molaire de cette substance",
      },
    },
    {
      id: "m2",
      belief:
        "Les coefficients d'une équation équilibrée peuvent servir directement de rapport de masses.",
      whyItFails:
        "Les coefficients comptent des particules, pas des grammes. Deux moles d'hydrogène pèsent environ 4 g. Une mole d'oxygène pèse environ 32 g. Le rapport de masses n'est donc pas 2 pour 1. Utiliser les masses comme coefficients donne un mauvais produit.",
      correction:
        "Convertir d'abord chaque masse en moles. Appliquer le rapport des coefficients aux quantités. Puis reconvertir le produit dans l'unité demandée.",
      contrast: {
        wrong:
          "2H₂ + O₂ → 2H₂O signifie que 2 g d'hydrogène réagissent avec 1 g d'oxygène",
        right:
          "l'équation signifie que 2 mol d'hydrogène réagissent avec 1 mol d'oxygène ; convertir les grammes en moles avant d'utiliser ce rapport",
      },
    },
    {
      id: "m3",
      belief:
        "Le réactif limitant est celui qui a la plus petite masse. Ou celui qui a le moins de moles.",
      whyItFails:
        "Le réactif limitant s'épuise en premier. Il s'épuise dans le rapport demandé par l'équation. Un réactif présent en plus petite quantité peut quand même être en excès. Cela arrive quand l'équation en demande beaucoup moins. Comparer les quantités brutes peut désigner le mauvais réactif.",
      correction:
        "Diviser chaque quantité par son coefficient. Comparer les quotients. Le plus petit quotient est le réactif limitant. Utiliser sa quantité pour calculer le produit.",
      contrast: {
        wrong:
          "l'oxygène est limitant parce que 1 mol est un nombre plus petit que 4 mol d'hydrogène",
        right:
          "l'oxygène est limitant parce que 1.0 ÷ 1 est plus petit que 4.0 ÷ 2 quand on tient compte des coefficients",
      },
    },
    {
      id: "m4",
      belief:
        "Un volume en centimètres cubes peut être remplacé directement dans n = c × V.",
      whyItFails:
        "La concentration est une quantité par décimètre cube. Elle n'est pas par centimètre cube. Mettre 25.0 cm³ comme 25 dm³ rend la réponse 1000 fois trop grande. L'arithmétique n'est valable que si les unités concordent.",
      correction:
        "Convertir d'abord le volume en dm³. Diviser les centimètres cubes par 1000. Puis multiplier par la concentration en mol/dm³. L'unité de volume s'annule.",
      contrast: {
        wrong:
          "25.0 cm³ de 0.100 mol/dm³ contiennent 0.100 × 25 = 2.5 mol",
        right:
          "25.0 cm³ = 0.0250 dm³, donc la quantité vaut 0.100 × 0.0250 = 0.00250 mol",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Calculer la masse molaire du carbonate de calcium, CaCO₃. Utiliser Ca = 40, C = 12 et O = 16. Puis calculer la quantité de matière dans 10.0 g de CaCO₃.",
      hint:
        "Additionner un calcium, un carbone et trois oxygènes. Puis diviser la masse par le total.",
      answer:
        "Mᵣ(CaCO₃) = 40 + 12 + 3 × 16 = 100, donc M = 100 g/mol. n = 10.0 ÷ 100 = 0.10 mol.",
      feedback: {
        correct:
          "Correct. Les trois oxygènes apportent 48, donc la masse molaire vaut 100 g/mol et 10.0 g représentent 0.10 mol.",
        incorrect:
          "Vérifier l'indice de l'oxygène : CaCO₃ contient trois atomes d'oxygène, soit 3 × 16 = 48. La masse molaire vaut 40 + 12 + 48 = 100 g/mol, donc diviser 10.0 par 100.",
      },
    },
    {
      id: "p2",
      prompt:
        "Une solution contient 0.0500 mol de soluté dans 250 cm³ de solution. Calculer sa concentration en mol/dm³.",
      hint:
        "Convertir 250 cm³ en dm³ avant de diviser la quantité par le volume.",
      answer:
        "250 cm³ = 0.250 dm³. c = n ÷ V = 0.0500 ÷ 0.250 = 0.200 mol/dm³.",
      feedback: {
        correct:
          "Correct. Le volume vaut 0.250 dm³, et diviser 0.0500 mol par ce volume donne 0.200 mol/dm³.",
        incorrect:
          "Ne pas diviser par 250. Convertir d'abord le volume : 250 cm³ = 0.250 dm³, puis diviser 0.0500 par 0.250.",
      },
    },
    {
      id: "p3",
      prompt:
        "Pour C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, 0.10 mol de propane brûlent complètement. Calculer la quantité de dioxyde de carbone formée et sa masse. Utiliser M(CO₂) = 44 g/mol.",
      hint:
        "Le coefficient de CO₂ vaut 3, tandis que celui du propane vaut 1. Appliquer ce rapport avant de convertir en masse.",
      answer:
        "Le rapport propane / dioxyde de carbone est 1:3, donc 0.10 mol de propane donnent 0.30 mol de CO₂. Sa masse vaut 0.30 mol × 44 g/mol = 13.2 g.",
      feedback: {
        correct:
          "Correct. Multiplier par 3 pour le rapport des quantités, puis par 44 pour la masse.",
        incorrect:
          "L'équation produit trois moles de CO₂ pour chaque mole de propane. Utiliser 0.10 × 3 = 0.30 mol, puis multiplier par 44 g/mol.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Trouver la quantité de matière dans 5.0 g de carbonate de calcium, CaCO₃. Utiliser M = 100 g/mol.",
      modelAnswer: "0.050 mol",
      marking: [
        "Utilise n = masse ÷ masse molaire.",
        "Remplace 5.0 g et 100 g/mol ; l'unité g/mol appartient à la masse molaire M.",
        "Donne 0.050 mol avec l'unité.",
      ],
      check: {
        accepted: ["0.050 mol", "0.05 mol", "0.050", "0.05"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Trouver la quantité de soluté dans 40.0 cm³ d'une solution à 0.250 mol/dm³. Donner la réponse en moles et montrer la conversion du volume.",
      modelAnswer: "0.0100 mol",
      marking: [
        "Convertit 40.0 cm³ en 0.0400 dm³ en divisant par 1 000.",
        "Utilise n = c × V = 0.250 × 0.0400.",
        "Donne 0.0100 mol avec l'unité.",
      ],
      check: {
        accepted: ["0.0100 mol", "0.01 mol", "0.0100", "0.01"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "L'équation est 2H₂ + O₂ → 2H₂O. On mélange 4.0 mol d'hydrogène avec 1.0 mol d'oxygène. Trouver le réactif limitant. Calculer la quantité maximale d'eau formée. Dire pourquoi l'autre réactif est en excès.",
      modelAnswer:
        "Diviser chaque quantité par son coefficient. L'hydrogène donne 4.0 ÷ 2 = 2.0. L'oxygène donne 1.0 ÷ 1 = 1.0. L'oxygène a le plus petit quotient. L'oxygène est donc limitant. Une mole d'oxygène forme deux moles d'eau. Donc 2.0 mol d'eau se forment. Deux moles d'hydrogène réagissent avec cette mole d'oxygène. Il reste 2.0 mol des 4.0 mol d'hydrogène de départ. L'hydrogène est en excès. On en a fourni plus que l'oxygène ne peut en utiliser.",
      marking: [
        "Divise la quantité de chaque réactif par son coefficient.",
        "Identifie l'oxygène comme réactif limitant.",
        "Utilise le rapport 1:2 entre l'oxygène et l'eau pour obtenir 2.0 mol d'eau.",
        "Explique qu'il reste 2.0 mol d'hydrogène car seule cette quantité a réagi.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "12.0 g de magnésium réagissent complètement avec un excès d'acide chlorhydrique : Mg + 2HCl → MgCl₂ + H₂. Trouver la masse d'hydrogène formée. Utiliser M(Mg) = 24 g/mol et M(H₂) = 2 g/mol.",
      modelAnswer:
        "La quantité de magnésium vaut n = m ÷ M = 12.0 g ÷ 24 g/mol = 0.50 mol. L'équation donne une mole de H₂ pour chaque mole de Mg. Donc 0.50 mol de H₂ se forment. Sa masse vaut m = n × M = 0.50 mol × 2 g/mol = 1.0 g. L'acide est en excès. Le magnésium est donc le réactif limitant.",
      marking: [
        "Convertit 12.0 g de Mg en 0.50 mol avec sa masse molaire.",
        "Applique le rapport 1:1 entre Mg et H₂ pour obtenir 0.50 mol de H₂.",
        "Convertit 0.50 mol de H₂ en 1.0 g avec M(H₂) = 2 g/mol.",
        "Identifie le magnésium comme limitant car l'acide est en excès.",
      ],
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "Quelle est la masse de 0.25 mol de dioxyde de carbone, CO₂ ? Utiliser M(CO₂) = 44 g/mol.",
      modelAnswer: "11 g",
      marking: [
        "Utilise m = n × M.",
        "Remplace 0.25 mol et 44 g/mol pour obtenir 11 g avec l'unité.",
      ],
      check: {
        accepted: ["11 g", "11g", "11", "eleven grams", "onze grammes"],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un élève dispose de 10.0 g de carbonate de calcium, CaCO₃, et d'un excès d'acide chlorhydrique. La réaction est CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O. Calculer la masse de dioxyde de carbone qui peut être produite. Utiliser M(CaCO₃) = 100 g/mol et M(CO₂) = 44 g/mol.",
      whyItTransfers:
        "La leçon a utilisé la combustion du propane pour relier masse, moles et rapport d'une équation équilibrée. Ici, l'élève doit appliquer la même chaîne à une autre réaction, avec un rapport 1:1 pour le gaz et un réactif en excès, au lieu de répéter les nombres du propane.",
      answer:
        "10.0 g de CaCO₃ représentent 10.0 ÷ 100 = 0.10 mol. L'équation donne une mole de CO₂ pour chaque mole de CaCO₃, donc 0.10 mol de CO₂ se forment. Sa masse vaut 0.10 × 44 = 4.4 g. L'acide est en excès, il ne limite donc pas le produit ; le carbonate de calcium est le réactif limitant.",
      marking: [
        "Calcule la quantité de CaCO₃ égale à 0.10 mol.",
        "Applique le rapport 1:1 pour obtenir 0.10 mol de CO₂.",
        "Convertit 0.10 mol de CO₂ en 4.4 g.",
        "Identifie CaCO₃ comme limitant car l'acide est en excès.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "Dire ce qu'est une mole et expliquer pourquoi une mole d'eau et une mole de dioxyde de carbone ont des masses différentes.",
      answer:
        "Une mole contient 6.02 × 10²³ particules. Une mole d'eau a une masse d'environ 18 g et une mole de dioxyde de carbone une masse de 44 g, car leurs particules ont des masses molaires différentes, même si le nombre de particules est le même.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Calculer la quantité de soluté dans 50.0 cm³ d'une solution à 0.200 mol/dm³.",
      answer:
        "50.0 cm³ = 0.0500 dm³. n = c × V = 0.200 × 0.0500 = 0.0100 mol.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Pour N₂ + 3H₂ → 2NH₃, 2.0 mol d'azote sont mélangées avec 3.0 mol d'hydrogène. Identifier le réactif limitant et calculer la quantité d'ammoniac formée.",
      answer:
        "Azote : 2.0 ÷ 1 = 2.0. Hydrogène : 3.0 ÷ 3 = 1.0. L'hydrogène est limitant. L'équation donne deux moles d'ammoniac pour trois moles d'hydrogène, donc 3.0 mol d'hydrogène produisent 2.0 mol d'ammoniac.",
      when: "month-later",
    },
  ],

  summary: [
    "Une mole contient 6.02 × 10²³ particules. Une mole a une masse en grammes égale à la masse molaire. Cette masse est la masse molaire, en g/mol.",
    "Convertir une masse en moles avec n = m ÷ M. Convertir un volume en dm³ avant d'utiliser n = c × V.",
    "Les coefficients d'une équation équilibrée donnent un rapport de quantités de matière. Ils ne donnent pas un rapport de masses. Convertir d'abord chaque masse en moles.",
    "Le réactif limitant a la plus petite quantité divisée par son coefficient. Il plafonne le produit. L'autre réactif est en excès.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque formule est lue avec ses unités, et chaque remplacement est suivi de sa vérification d'unité en mots : des grammes divisés par des grammes par mole donnent des moles.",
    },
    {
      need: "colour-vision",
      alternative:
        "Le réactif limitant est identifié par le quotient numérique et le mot limitant, pas par la couleur. Le réactif en excès est étiqueté en texte et sa quantité restante est indiquée.",
    },
    {
      need: "dyslexia",
      alternative:
        "Les calculs suivent une mise en page fixe en quatre lignes : formule, remplacement, arithmétique, réponse avec unité. La même mise en page est utilisée dans tous les exemples et toutes les évaluations.",
    },
    {
      need: "motor",
      alternative:
        "Toutes les réponses se tapent. Aucune équation ne doit être glissée ni équilibrée en déplaçant des tuiles, et une réponse en moles peut être saisie avec des chiffres ordinaires comme 0.0025.",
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
        "Toutes les explications, tous les calculs, tous les exercices, toutes les évaluations et le transfert sur le carbonate de calcium sont originaux et appartiennent à OpenMind.",
    },
    {
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Programme cité d'après le contenu officiel de chimie GCSE pour la chimie quantitative et la mole.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-10",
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
