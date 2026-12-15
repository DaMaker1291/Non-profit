import type { AuthoredLesson } from "../../../lesson-contract";

// Version française provisoire — Batch 43. Aucun enseignant francophone natif
// n'a encore relu cette leçon. Les termes scolaires suivent les programmes
// français et les programmes africains francophones documentés dans
// reports/FRENCH_SOURCES.md.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "electricity-circuits",
  version: "1.0.0",
  subject: "physics",
  curriculum: {
    reference:
      "Physique GCSE, électricité : intensité, tension et résistance",
    level: "Key Stage 3 à GCSE",
    note:
      "Programme cité d'après le contenu officiel de la matière ; aucun texte de programme n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Utiliser la relation entre tension, intensité et résistance. Trouver l'une des trois grandeurs quand les deux autres sont connues.",
      evidence:
        "Avec une alimentation de douze volts qui fait passer trois ampères, l'élève réorganise la relation en résistance égale tension divisée par intensité et répond quatre ohms, avec l'unité.",
    },
    {
      statement:
        "Prévoir ce qui est commun dans un circuit en série et dans un circuit en dérivation. Dire si c'est l'intensité ou la tension. Justifier la prévision par la conservation.",
      evidence:
        "L'élève dit que l'intensité est la même en tout point d'une boucle en série car la charge ne peut pas s'accumuler, et que les tensions s'additionnent car l'énergie par coulomb est transférée par étapes.",
    },
    {
      statement:
        "Expliquer pourquoi une deuxième lampe en dérivation reste aussi lumineuse qu'avant. Expliquer pourquoi une deuxième lampe en série diminue l'éclat des deux.",
      evidence:
        "L'élève attribue le cas en dérivation au fait que chaque branche reçoit toute la tension d'alimentation, et le cas en série au partage de la tension d'alimentation entre deux résistances.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["energy-conservation"],
    check: [
      {
        id: "d1",
        question:
          "Que fait une pile à la charge qui la traverse ?",
        answer:
          "Elle donne de l'énergie à la charge. Chaque coulomb repart avec plus d'énergie qu'il n'en avait en arrivant. Cette énergie par coulomb est la tension.",
        targets: ["energy-conservation"],
      },
      {
        id: "d2",
        question:
          "Une lampe de poche utilise vingt joules d'énergie en quatre secondes. Quelle est sa puissance, et que signifie ce nombre ?",
        answer:
          "Cinq watts. Cela signifie que cinq joules d'énergie sont transférés chaque seconde.",
        targets: ["energy-conservation"],
      },
    ],
  },

  introduction: {
    hook:
      "Deux lampes identiques. Une seule pile. Branche-les l'une après l'autre. Les deux paraissent faibles. Branche-les maintenant côte à côte. Donne à chaque lampe son propre chemin de retour vers la pile. Les deux paraissent aussi lumineuses qu'une seule lampe.",
    why:
      "Les lampes n'ont pas changé. La pile n'a pas changé. La différence vient donc de ce que chaque lampe reçoit. Un circuit est une histoire d'énergie racontée avec deux monnaies. La charge circule et ne s'épuise jamais. L'énergie par charge est cédée et s'épuise. Garde ces deux idées séparées, et ce sujet devient simple.",
  },

  explanation: [
    {
      heading:
        "L'intensité est un débit de charge, pas une charge consommée",
      paragraphs: [
        "Un circuit est un chemin fermé pour la charge. L'intensité est le débit auquel la charge passe en un point. On la mesure en ampères. Un ampère correspond à un coulomb par seconde. Un coulomb est une grande quantité de charge. La charge n'est jamais créée ni perdue. Dans une boucle, la même charge passe donc en tout point. L'intensité est la même avant et après la lampe.",
        "Une lampe ne consomme pas d'intensité. Elle prend de l'énergie à la charge qui la traverse. C'est pourquoi un ampèremètre indique la même valeur partout dans une boucle en série. Un ampèremètre est l'appareil qui mesure l'intensité. Les deux lectures de part et d'autre d'un composant ne sont pas un avant et un après. Si l'intensité était consommée, la charge s'accumulerait dans la lampe. La physique ne le permet pas.",
      ],
    },
    {
      heading:
        "La tension est une énergie par charge, et c'est elle qui se partage",
      paragraphs: [
        "La pile donne à chaque coulomb une certaine quantité d'énergie. Quand la charge traverse un composant, une partie de l'énergie part sous forme de lumière et de chaleur. La tension aux bornes de ce composant compte cette énergie. C'est l'énergie transférée pour chaque coulomb qui passe. Son unité est le volt. Un volt correspond à un joule par coulomb. Le nombre et son unité font donc tous deux partie de la réponse.",
        "Dans une boucle en série, la charge traverse chaque composant l'un après l'autre. L'énergie par coulomb est distribuée par étapes. Les tensions s'additionnent donc pour donner la tension d'alimentation. Dans un circuit en dérivation, chaque branche est branchée directement aux bornes de l'alimentation. Chaque branche reçoit toute l'énergie par coulomb. Chaque branche a donc toute la tension d'alimentation. L'intensité se partage ensuite, car la charge a plusieurs chemins. Un voltmètre mesure la tension. Il se branche aux bornes d'un composant, pas en série avec lui.",
      ],
    },
    {
      heading:
        "La résistance est l'opposition qui fixe l'intensité",
      paragraphs: [
        "La résistance mesure l'opposition d'un composant au passage de l'intensité. Son unité est l'ohm. Pour un composant à température constante, l'intensité est proportionnelle à la tension. Proportionnelle signifie que l'une double quand l'autre double. La constante de cette relation est la résistance. La tension est donc égale à l'intensité fois la résistance. Réorganiser la relation est la compétence de tous les jours. La résistance est la tension divisée par l'intensité. L'intensité est la tension divisée par la résistance.",
        "Cette règle suppose que la température reste constante. Une lampe à filament chauffe quand elle brille. Sa résistance augmente quand elle devient plus chaude. Sa courbe d'intensité en fonction de la tension est donc courbe. La droite n'est pas droite. Nommer l'hypothèse fait partie d'un usage honnête de l'équation. Certains composants brisent volontairement cette hypothèse. Une thermistance change de résistance avec la température. Une diode ne laisse passer l'intensité que dans un sens.",
      ],
    },
    {
      heading:
        "Série et dérivation sont des conséquences, pas des conventions",
      paragraphs: [
        "En série, il n'y a qu'un chemin. L'intensité ne peut pas aller ailleurs. Elle est donc la même tout autour de la boucle. Les résistances s'additionnent, car la charge est poussée à travers chaque obstacle l'un après l'autre. En dérivation, il y a plusieurs chemins. L'intensité se partage entre eux. La résistance totale diminue. Un nouveau chemin rend le passage de la charge plus facile. Un circuit en dérivation appelle donc plus d'intensité à la même alimentation.",
        "Les deux règles viennent des deux mêmes faits. La charge est conservée à un nœud. L'énergie par coulomb est conservée autour d'une boucle. Un élève qui sait démontrer les règles peut commencer une question nouvelle. Cette question peut être inconnue. Un élève qui a mémorisé « en série, on additionne » n'a rien pour se rattraper. Un circuit mixte demande les deux règles à la fois.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "La relation entre tension, intensité et résistance. Réorganiser avant de remplacer. La grandeur cherchée est alors seule à gauche.",
      notation: "V = I R",
      caption:
        "V est la tension en volts. I est l'intensité en ampères. R est la résistance en ohms. L'équation vaut pour un composant à température constante.",
    },
    {
      id: "r2",
      kind: "physics.units",
      body:
        "Chaque symbole est une grandeur avec une unité. L'unité rend une réponse vérifiable.",
      notation: "V en volts (V) · I en ampères (A) · R en ohms (Ω) · P en watts (W)",
      caption:
        "Une réponse « quatre » n'est pas une réponse. Quatre ohms est une réponse. Quatre volts serait une autre affirmation sur le circuit.",
    },
    {
      id: "r3",
      kind: "physics.model",
      body:
        "Deux circuits côte à côte. Dans le circuit en série, un seul chemin traverse les deux lampes. La même intensité traverse chaque lampe. La tension d'alimentation se partage entre elles. Dans le circuit en dérivation, chaque lampe a sa propre branche. Chaque branche reçoit toute la tension d'alimentation. L'intensité se partage entre les branches.",
      notation: "série : un chemin · dérivation : deux branches aux bornes de la même alimentation",
      caption:
        "Les flèches comptent. En série, l'intensité n'a qu'un chemin. En dérivation, elle se sépare au nœud et se rejoint ensuite. La tension est écrite aux bornes de chaque branche. Elle n'est pas écrite aux bornes du circuit entier.",
    },
    {
      id: "r4",
      kind: "physics.graph",
      body:
        "Intensité en fonction de la tension, pour une résistance fixe et pour une lampe à filament. La résistance donne une droite qui passe par l'origine. La courbe de la lampe monte quand elle chauffe. Sa résistance augmente en même temps.",
      notation: "résistance : droite par l'origine · lampe : courbe qui monte puis s'aplatit",
      caption:
        "La pente de la droite vaut un divisé par la résistance. Pente signifie inclinaison. La courbe n'est pas une erreur. L'hypothèse de température constante n'est plus valable.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Une alimentation de douze volts fait passer une intensité de trois ampères dans une résistance. Trouver sa résistance.",
      steps: [
        {
          move:
            "Écrire l'équation. La réorganiser pour la grandeur demandée : R = V / I.",
          why:
            "La question donne V et I. Elle demande R. R doit donc être seul avant d'introduire les nombres. Remplacer d'abord et réorganiser ensuite est la source des erreurs.",
        },
        {
          move: "Remplacer les valeurs : R = 12 / 3.",
          why:
            "Douze volts et trois ampères sont déjà dans les bonnes unités. Aucune conversion n'est nécessaire. Écrire les unités à côté des nombres montre ce que signifie la division.",
        },
        {
          move: "Calculer et donner l'unité : R = 4 Ω.",
          why:
            "Des volts divisés par des ampères donnent des ohms. Un quatre seul ne dit pas l'unité. Ce pourrait être quatre ohms, quatre volts ou quatre ampères.",
        },
      ],
      answer: "4 Ω",
    },
    {
      id: "w2",
      prompt:
        "Deux résistances de six ohms sont branchées en série aux bornes d'une alimentation de douze volts. Trouver l'intensité dans le circuit et la tension aux bornes de chaque résistance.",
      steps: [
        {
          move: "Trouver la résistance totale : R = 6 + 6 = 12 Ω.",
          why:
            "En série, la charge traverse les deux résistances l'une après l'autre. Les deux obstacles s'additionnent. La même intensité traverse chacune.",
        },
        {
          move:
            "Réorganiser V = I R pour isoler l'intensité. Puis I = V / R = 12 / 12.",
          why:
            "La tension d'alimentation s'applique à l'ensemble de la combinaison en série. La résistance totale est donc le bon diviseur pour l'intensité totale.",
        },
        {
          move:
            "Calculer : I = 1 A. Puis trouver chaque tension : V = I R = 1 × 6.",
          why:
            "L'intensité est la même dans les deux résistances. Chacune reçoit donc un ampère. Chaque tension vaut six volts. Les deux font douze volts, la tension d'alimentation. Cette addition vérifie la comptabilité de l'énergie.",
        },
      ],
      answer: "1 A, avec 6 V aux bornes de chaque résistance",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "L'intensité est consommée quand elle fait le tour du circuit. La lampe en utilise donc une partie.",
      whyItFails:
        "La charge est conservée. Si une lampe consommait de l'intensité, la charge s'accumulerait à l'intérieur. La physique ne le permet pas. Ce que la lampe prend, c'est de l'énergie, pas de la charge. L'intensité après la lampe est donc égale à l'intensité avant.",
      correction:
        "Garder les deux monnaies séparées. La charge circule dans la boucle et n'est jamais consommée. L'énergie par charge est cédée à chaque composant. Un ampèremètre indique la même valeur tout autour d'une boucle en série. C'est la lecture du voltmètre qui change.",
      contrast: {
        wrong:
          "l'intensité après la lampe est plus faible parce que la lampe en a utilisé une partie",
        right:
          "l'intensité est la même ; la lampe a transféré de l'énergie à partir de la charge qui la traversait",
      },
    },
    {
      id: "m2",
      belief: "La tension est la même partout dans un circuit en série.",
      whyItFails:
        "La tension est l'énergie transférée par coulomb. Dans une boucle en série, chaque coulomb traverse chaque composant l'un après l'autre. Si chaque composant prenait toute la tension d'alimentation, la charge gagnerait une énergie qui ne lui a jamais été donnée. Les tensions doivent donc s'additionner pour donner la tension d'alimentation.",
      correction:
        "En série, l'intensité est la même partout. Les tensions s'additionnent. En dérivation, la tension est la même aux bornes de chaque branche. Les intensités s'additionnent. Les deux règles sont l'image l'une de l'autre.",
      contrast: {
        wrong: "série : 12 V aux bornes de chacune des deux lampes",
        right:
          "série : 6 V aux bornes de chacune des deux lampes égales, pour un total de 12 V",
      },
    },
    {
      id: "m3",
      belief:
        "Ajouter une deuxième lampe en dérivation rend le circuit plus difficile à traverser. Les deux lampes faiblissent donc.",
      whyItFails:
        "Une branche en dérivation donne un autre chemin à la charge. Cela rend le passage plus facile, pas plus difficile. La résistance totale diminue, donc l'alimentation fournit plus d'intensité. Chaque branche reste branchée directement aux bornes de l'alimentation. Chaque lampe garde donc toute la tension et reste aussi lumineuse qu'avant.",
      correction:
        "En série, les résistances s'additionnent. Chaque composant partage la tension, donc les deux faiblissent. En dérivation, chaque branche reçoit toute la tension d'alimentation. L'éclat ne change pas, et la pile fournit plus d'intensité totale.",
      contrast: {
        wrong:
          "dérivation : deux lampes partagent 12 V, donc chacune reçoit 6 V",
        right:
          "dérivation : chaque branche reçoit 12 V et les intensités s'additionnent",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Une résistance de huit ohms est traversée par une intensité de deux ampères. Quelle est la tension à ses bornes ?",
      hint:
        "On demande V, et l'équation a déjà V seul à gauche.",
      answer: "16 V",
      feedback: {
        correct:
          "Tu as remplacé dans V = I R et gardé l'unité : deux ampères fois huit ohms donnent seize volts.",
        incorrect:
          "Vérifie la grandeur calculée. Diviser au lieu de multiplier donnerait un quart, une réponse de type résistance à une question de tension.",
      },
    },
    {
      id: "p2",
      prompt:
        "Trois lampes identiques sont branchées en série aux bornes d'une alimentation de douze volts. Quelle est la tension aux bornes de chaque lampe, et quelle intensité circule si chacune a une résistance de quatre ohms ?",
      hint:
        "La tension d'alimentation se partage également car les lampes sont identiques. Trouver d'abord la résistance totale, puis l'intensité.",
      answer: "4 V aux bornes de chaque lampe, et une intensité de 1 A",
      feedback: {
        correct:
          "Douze volts partagés entre trois lampes identiques donnent quatre volts chacune, et douze volts aux bornes de douze ohms donnent un ampère.",
        incorrect:
          "Si tu as donné douze volts à chaque lampe, les tensions feraient trente-six volts à partir d'une alimentation de douze volts. En série, les tensions se partagent et l'intensité est commune.",
      },
    },
    {
      id: "p3",
      prompt:
        "Deux lampes sont branchées en dérivation aux bornes d'une alimentation de six volts. Chacune a une résistance de trois ohms. Trouver l'intensité dans chaque branche. Puis trouver l'intensité totale fournie par l'alimentation.",
      hint:
        "Chaque branche est branchée directement aux bornes de l'alimentation, donc chaque branche reçoit les six volts entiers. Calculer d'abord une branche.",
      answer: "2 A dans chaque branche, donc 4 A au total",
      feedback: {
        correct:
          "Chaque branche a reçu les six volts entiers et appelé deux ampères, et les intensités s'additionnent au nœud car la charge est conservée.",
        incorrect:
          "Si tu as divisé la tension entre les branches, tu as traité un circuit en dérivation comme un circuit en série. Chaque branche est branchée directement aux bornes de l'alimentation.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Expliquer pourquoi une deuxième lampe en dérivation ne diminue pas l'éclat de la première. Expliquer pourquoi une deuxième lampe en série le diminue.",
      modelAnswer:
        "En dérivation, chaque branche est branchée directement aux bornes de l'alimentation. Chaque lampe reçoit donc toute la tension d'alimentation. Chaque lampe transfère la même énergie par coulomb qu'avant. L'alimentation fournit plus d'intensité totale car il y a deux chemins. En série, il n'y a qu'un chemin. La charge traverse les deux lampes. La tension d'alimentation se partage entre elles. Chaque lampe transfère moins d'énergie par coulomb. Les deux sont donc plus faibles.",
      marking: [
        "Affirme que chaque branche en dérivation reçoit toute la tension d'alimentation.",
        "Affirme qu'en série la tension se partage entre les composants.",
        "Relie la tension aux bornes d'une lampe à l'énergie transférée par coulomb, donc à l'éclat.",
        "Explique le changement d'intensité totale en dérivation par un chemin supplémentaire, et non par une modification de chaque branche.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Une alimentation de douze volts est branchée aux bornes d'une combinaison en série d'une résistance de quatre ohms et d'une résistance de huit ohms. Trouver l'intensité et la tension aux bornes de chaque résistance.",
      modelAnswer:
        "La résistance totale vaut douze ohms. L'intensité vaut donc un ampère. La résistance de quatre ohms reçoit quatre volts. La résistance de huit ohms reçoit huit volts. Quatre et huit font douze volts, la tension d'alimentation.",
      marking: [
        "Additionne les résistances pour une combinaison en série.",
        "Utilise I = V / R avec la résistance totale pour trouver un ampère.",
        "Utilise V = I R sur chaque résistance séparément pour obtenir quatre volts et huit volts, et vérifie qu'ils font la tension d'alimentation.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt:
        "Une alimentation de 12 V est branchée aux bornes d'une résistance de 4 Ω. Répondre aux trois parties en montrant le calcul de chacune.",
      modelAnswer:
        "Partie (a) : I = V ÷ R = 12 ÷ 4 = 3 A. Partie (b) : V = I R = 0.50 × 4 = 2 V. Partie (c) : Q = I t = 3 × 20 = 60 C.",
      marking: [
        "Utilise intensité = tension ÷ résistance pour la partie (a).",
        "Donne 3 A avec l'unité ampère pour la partie (a).",
        "Utilise tension = intensité × résistance pour la partie (b).",
        "Donne 2 V avec l'unité volt pour la partie (b).",
        "Utilise charge = intensité × temps pour la partie (c).",
        "Donne 60 C avec l'unité coulomb pour la partie (c).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt:
              "Calculer l'intensité qui traverse la résistance. Donner la réponse en A.",
            marks: 2,
            answer: 3,
            unit: "A",
            unitRequired: true,
            accepted: ["3 A", "3A"],
            method: {
              id: "a:M1",
              marks: 1,
              prompt: "Montrer le calcul utilisé",
              accept: ["12 / 4", "12 ÷ 4", "12/4", "12 ÷ 4 = 3"],
              label: "tension ÷ résistance",
            },
            explanation:
              "L'intensité est la tension divisée par la résistance. Donc 12 V ÷ 4 Ω = 3 A. L'unité ampère fait partie de la réponse. L'intensité est la grandeur calculée, pas la tension.",
          },
          {
            id: "b",
            prompt:
              "L'intensité devient 0.50 A. Calculer la tension aux bornes de la même résistance. Donner la réponse en V.",
            marks: 2,
            answer: 2,
            unit: "V",
            unitRequired: true,
            accepted: ["2 V", "2V", "2.0 V"],
            method: {
              id: "b:M1",
              marks: 1,
              prompt: "Montrer le calcul utilisé",
              accept: ["0.5 × 4", "0.50 × 4", "0.5*4", "0.50*4", "0.5 x 4", "0.50 x 4"],
              label: "intensité × résistance",
            },
            explanation:
              "La tension est l'intensité multipliée par la résistance. Donc 0.50 A × 4 Ω = 2 V. Une intensité plus faible donne une tension plus faible aux bornes de la même résistance. C'est la relation proportionnelle décrite par l'équation.",
          },
          {
            id: "c",
            prompt:
              "L'intensité de 3 A circule pendant 20 s. Calculer la charge transférée. Donner la réponse en C.",
            marks: 2,
            answer: 60,
            unit: "C",
            unitRequired: true,
            accepted: ["60 C", "60C"],
            method: {
              id: "c:M1",
              marks: 1,
              prompt: "Montrer le calcul utilisé",
              accept: ["3 × 20", "3*20", "3 x 20", "3 × 20 = 60"],
              label: "intensité × temps",
            },
            explanation:
              "La charge est l'intensité multipliée par le temps. Donc 3 A × 20 s = 60 C. Multiplier par le temps additionne la charge qui passe chaque seconde. La réponse est donc une charge totale, pas un débit.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "diagram",
      prompt:
        "Associer chaque composant du circuit à sa position sur le dessin.",
      modelAnswer:
        "La pile est la paire de lignes parallèles à gauche. La résistance est le rectangle sur le fil du haut. L'ampèremètre est le cercle marqué A à droite. Le fil de connexion est la ligne qui relie les composants.",
      marking: [
        "Reconnaît le symbole de la pile.",
        "Reconnaît le symbole de la résistance.",
        "Reconnaît le symbole de l'ampèremètre.",
        "Reconnaît un fil de connexion.",
      ],
      diagram: {
        width: 380,
        height: 190,
        caption:
          "Un circuit rectangulaire. La pile est sur le fil de gauche. La résistance est sur le fil du haut. L'ampèremètre, marqué A, est sur le fil de droite. La position 1 marque la pile sur le fil de gauche. La position 2 marque la résistance sur le fil du haut. La position 3 marque l'ampèremètre, marqué A, sur le fil de droite. La position 4 marque un fil de connexion sur le fil du haut.",
        shapes: [
          { kind: "line", x1: 40, y1: 40, x2: 340, y2: 40 },
          { kind: "line", x1: 340, y1: 40, x2: 340, y2: 140 },
          { kind: "line", x1: 340, y1: 140, x2: 40, y2: 140 },
          { kind: "line", x1: 40, y1: 140, x2: 40, y2: 40 },
          { kind: "line", x1: 28, y1: 78, x2: 52, y2: 78 },
          { kind: "line", x1: 32, y1: 92, x2: 48, y2: 92 },
          { kind: "rect", x: 160, y: 31, width: 60, height: 18 },
          { kind: "circle", cx: 340, cy: 90, r: 16 },
          { kind: "text", x: 335, y: 96, text: "A", size: 15 },
        ],
        targets: [
          { id: "battery", x: 16, y: 85 },
          { id: "resistor", x: 190, y: 22 },
          { id: "ammeter", x: 365, y: 120 },
          { id: "wire", x: 100, y: 40 },
        ],
        labels: [
          {
            id: "l1",
            text: "Pile : le composant qui fournit la tension",
            targetId: "battery",
          },
          {
            id: "l2",
            text: "Résistance : le composant qui s'oppose à l'intensité",
            targetId: "resistor",
          },
          {
            id: "l3",
            text: "Ampèremètre : l'appareil qui mesure l'intensité",
            targetId: "ammeter",
          },
          {
            id: "l4",
            text: "Fil de connexion : le chemin qui transporte la charge dans le circuit",
            targetId: "wire",
          },
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Une voiture a deux lampes avant identiques. Quand les deux sont branchées, la batterie fournit plus d'intensité qu'avec une seule. Un élève dit que cela prouve que la deuxième lampe utilise une énergie supplémentaire que la première ne reçoit plus. Utiliser les règles de la dérivation pour expliquer ce qui se passe. Expliquer pourquoi la première lampe n'est pas affectée.",
      whyItTransfers:
        "Le cadre est un véhicule, pas un circuit dessiné, et l'explication fausse est plausible car l'intensité totale augmente vraiment. L'élève doit séparer la grandeur d'une branche de la grandeur fournie par l'alimentation, avec le même raisonnement dans un contexte sans schéma.",
      answer:
        "Les lampes sont en dérivation, donc chaque branche reçoit toute la tension de la batterie et appelle la même intensité qu'avec une seule lampe. La batterie fournit plus d'intensité totale car il y a deux branches, pas parce que la première lampe a perdu quelque chose. L'énergie par coulomb aux bornes de la première lampe ne change pas, donc son éclat ne change pas.",
      marking: [
        "Identifie le montage en dérivation et affirme que chaque branche reçoit toute la tension d'alimentation.",
        "Distingue l'intensité totale de l'intensité d'une branche.",
        "Conclut que la tension aux bornes de la première lampe, donc son éclat, ne change pas.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "Une résistance de deux ohms et une résistance de six ohms sont en dérivation aux bornes d'une alimentation de douze volts. Quelle est l'intensité dans chaque branche ?",
      answer:
        "Six ampères dans la branche de deux ohms et deux ampères dans la branche de six ohms.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Expliquer, en termes d'énergie par coulomb, ce que signifie une lecture de six volts aux bornes d'une lampe.",
      answer:
        "Six joules d'énergie sont transférés de la charge vers l'environnement de la lampe, par coulomb de charge qui la traverse — sous forme de lumière et de chaleur.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "La courbe d'intensité en fonction de la tension d'une lampe à filament monte. Que cela dit-il de sa résistance quand elle chauffe, et quelle hypothèse de V = I R n'est plus valable ?",
      answer:
        "La résistance augmente quand le filament chauffe, donc la courbe n'est pas une droite. L'hypothèse de température constante n'est plus valable.",
      when: "month-later",
    },
  ],

  summary: [
    "La charge est conservée et circule. L'énergie par charge est transférée. L'intensité et la tension sont ces deux idées mesurées.",
    "En série, l'intensité est la même partout. Les tensions s'additionnent. En dérivation, la tension est la même aux bornes de chaque branche. Les intensités s'additionnent.",
    "V = I R vaut pour un composant à température constante. L'unité fait partie de la réponse.",
    "L'éclat suit l'énergie transférée par coulomb. C'est la tension aux bornes de la lampe.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Les schémas de circuit sont décrits comme des composants reliés dans l'ordre de lecture, avec la tension de chaque branche annoncée avant les composants auxquels elle appartient.",
    },
    {
      need: "low-vision",
      alternative:
        "Le modèle de circuit peut être agrandi avec des flèches à fort contraste, et chaque valeur est aussi écrite en texte à côté du schéma.",
    },
    {
      need: "dyslexia",
      alternative:
        "Les deux règles des circuits sont données sous forme de deux courtes phrases associées, et les exemples résolus suivent toujours la même séquence : réorganiser, remplacer, donner l'unité.",
    },
    {
      need: "motor",
      alternative:
        "Aucune interaction n'est nécessaire : les cas en série et en dérivation sont montrés côte à côte plutôt que construits par l'élève.",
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
        "Toutes les explications, tous les exemples, tous les exercices et toutes les évaluations de cette leçon sont originaux et appartiennent à OpenMind.",
    },
    {
      sourceId: "gcse-physics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Programme cité d'après le contenu officiel de physique GCSE pour l'électricité.",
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
      translator:
        "OpenMind research-based French draft; awaiting native French teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
