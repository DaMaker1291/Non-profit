import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const FRENCH_TAUGHT_10: Record<string, TaughtLesson> = {
  "electricity-circuits": {
    hook:
      "Deux lampes identiques. Une seule pile. Branche-les l'une après l'autre : les deux paraissent faibles. Branche-les maintenant côte à côte, chacune sur son propre chemin de retour vers la pile : les deux brillent autant qu'une seule lampe.",
    why:
      "Les lampes n'ont pas changé. La pile n'a pas changé. La différence vient donc de ce que chaque lampe reçoit. Un circuit est une histoire d'énergie racontée avec deux monnaies. La charge circule et ne s'épuise jamais. L'énergie par charge est cédée et consommée. Garde ces deux idées séparées et ce sujet devient simple.",
    sections: [
      {
        heading: "L'intensité est un débit de charge, pas une charge consommée",
        paragraphs: [
          "Un circuit est un chemin fermé pour la charge. L'intensité est le débit auquel la charge passe en un point. Elle se mesure en ampères : un ampère correspond à un coulomb par seconde.",
          "Un coulomb est une grande quantité de charge. La charge n'est jamais créée ni perdue. Dans une boucle, la même charge passe donc par tous les points : l'intensité est la même avant et après la lampe. Une lampe ne consomme pas d'intensité ; elle prend de l'énergie à la charge qui la traverse. C'est pourquoi un ampèremètre indique la même valeur partout dans une boucle en série. Les deux mesures de part et d'autre d'un composant ne marquent pas un avant et un après : si l'intensité était consommée, la charge s'accumulerait dans la lampe, ce que la physique interdit.",
        ],
        keyTerms: ["intensité", "charge", "ampère", "ampèremètre"],
        question: "Une lampe est placée dans une boucle en série. Comment se compare l'intensité après la lampe à l'intensité avant la lampe ?",
        choices: [
          c("Elle est la même", true, "La charge est conservée : la même charge passe par tous les points d'une boucle en série."),
          c("Elle est plus faible, car la lampe en consomme une partie", false, "La lampe transfère de l'énergie, pas de la charge. L'intensité ne s'épuise pas."),
          c("Elle est plus grande, car la lampe ajoute de la charge", false, "Une lampe ne crée pas de charge : la charge est conservée."),
          c("Elle est nulle après la lampe", false, "La boucle est fermée : l'intensité continue après la lampe."),
        ],
        why: "La charge est conservée : l'intensité est la même tout autour d'une boucle en série.",
        rule: "L'intensité est le débit de charge, et la charge ne s'épuise jamais dans un circuit.",
        quickGo: q("Que prend une lampe à la charge qui la traverse ?", [
          c("De l'énergie", true, "La lampe transfère de l'énergie de la charge vers la lumière et la chaleur."),
          c("De la charge", false, "La charge ne s'épuise pas : la même charge continue dans la boucle."),
          c("De l'intensité", false, "L'intensité est le débit de charge et reste la même en série."),
          c("De la résistance", false, "La résistance est une propriété de la lampe, pas quelque chose que la charge abandonne."),
        ]),
      },
      {
        heading: "La tension est une énergie par charge, et c'est elle qui se partage",
        paragraphs: [
          "La pile donne à chaque coulomb une certaine quantité d'énergie. Quand la charge traverse un composant, une partie de l'énergie part sous forme de lumière et de chaleur. La tension aux bornes de ce composant compte cette énergie.",
          "C'est l'énergie transférée pour chaque coulomb qui passe. Son unité est le volt : un volt correspond à un joule par coulomb. Le nombre et son unité font donc tous deux partie de la réponse. Dans une boucle en série, la charge traverse chaque composant l'un après l'autre : l'énergie par coulomb est distribuée par étapes, donc les tensions s'additionnent pour donner la tension d'alimentation. Dans un circuit en dérivation, chaque branche est branchée directement aux bornes de l'alimentation : chaque branche reçoit toute l'énergie par coulomb, donc toute la tension d'alimentation. L'intensité se partage alors, car la charge a plusieurs chemins. Un voltmètre mesure la tension ; il se branche aux bornes d'un composant, pas en série avec lui.",
        ],
        keyTerms: ["tension", "volt", "voltmètre"],
        question: "Deux lampes identiques sont en série aux bornes d'une alimentation de 12 V. Quelle est la tension aux bornes de chaque lampe ?",
        choices: [
          c("6 V", true, "La tension d'alimentation se partage également : chaque lampe reçoit 12 ÷ 2 = 6 V."),
          c("12 V", false, "En série, la tension se partage : chaque lampe ne reçoit pas toute l'alimentation."),
          c("24 V", false, "Les tensions s'additionnent pour donner celle de l'alimentation ; chacune est donc inférieure à 12 V, pas supérieure."),
          c("0 V", false, "Les deux lampes sont branchées aux bornes de l'alimentation et chacune reçoit une partie de la tension."),
        ],
        why: "En série, les tensions s'additionnent pour donner la tension d'alimentation.",
        rule: "La tension est une énergie par coulomb ; en série elle se partage, et en dérivation chaque branche reçoit toute la tension d'alimentation.",
        quickGo: q("Deux lampes sont en dérivation aux bornes d'une alimentation de 6 V. Quelle est la tension aux bornes de chaque lampe ?", [
          c("6 V", true, "Chaque branche en dérivation est branchée directement aux bornes de l'alimentation : chacune reçoit les 6 V entiers."),
          c("3 V", false, "Ce serait le cas en série avec des lampes identiques, pas en dérivation."),
          c("12 V", false, "Les branches en dérivation n'additionnent pas leurs tensions : chacune reçoit la tension d'alimentation."),
          c("0 V", false, "Chaque branche est reliée aux bornes de l'alimentation."),
        ]),
      },
      {
        heading: "La résistance est l'opposition qui fixe l'intensité",
        paragraphs: [
          "La résistance mesure à quel point un composant s'oppose au passage de l'intensité. Son unité est l'ohm. Pour un composant à température constante, l'intensité est proportionnelle à la tension.",
          "Proportionnelle signifie que l'une double quand l'autre double. La constante de cette relation est la résistance. La tension est donc égale à l'intensité multipliée par la résistance. Réorganiser la relation est un geste courant : la résistance vaut la tension divisée par l'intensité, et l'intensité vaut la tension divisée par la résistance. Cette règle suppose que la température reste constante. Une lampe à filament chauffe quand elle brille : sa résistance augmente en chauffant, donc la courbe de l'intensité en fonction de la tension se courbe et n'est pas une droite. Nommer l'hypothèse fait partie d'un usage honnête de l'équation. Certains composants la violent volontairement : une thermistance change de résistance avec la température, et une diode ne laisse passer l'intensité que dans un sens.",
        ],
        keyTerms: ["résistance", "ohm", "thermistance", "diode"],
        question: "Une alimentation de 12 V fait passer une intensité de 3 A dans une résistance. Quelle est sa résistance ?",
        choices: [
          c("4 Ω", true, "R = V ÷ I = 12 V ÷ 3 A = 4 Ω."),
          c("36 Ω", false, "On multiplie seulement pour trouver la tension à partir de l'intensité et de la résistance ; ici il faut diviser."),
          c("0.25 Ω", false, "Cela divise l'intensité par la tension, dans l'autre sens."),
          c("4 V", false, "La résistance se mesure en ohms, pas en volts."),
        ],
        why: "Réorganise V = I R pour obtenir R = V ÷ I.",
        rule: "V = I R s'applique à un composant à température constante, et la résistance se mesure en ohms.",
        quickGo: q("Pourquoi la courbe intensité–tension d'une lampe à filament se courbe-t-elle ?", [
          c("Sa résistance augmente lorsqu'elle chauffe", true, "Le filament chauffe : sa résistance augmente et la courbe n'est pas une droite."),
          c("Sa résistance reste constante", false, "Une résistance constante donnerait une droite passant par l'origine."),
          c("Sa tension est toujours nulle", false, "La lampe est soumise à une tension ; la courbe s'explique par l'échauffement."),
          c("Elle cesse de respecter la conservation de la charge", false, "La charge reste conservée ; seule l'hypothèse de température constante ne tient plus."),
        ]),
        formula: {
          notation: "V = I R",
          meaning: "V est la tension en volts, I l'intensité en ampères et R la résistance en ohms.",
          example: "Une alimentation de 12 V qui fait passer 3 A dans une résistance donne R = 12 ÷ 3 = 4 Ω.",
        },
      },
      {
        heading: "Série et dérivation sont des conséquences, pas des conventions",
        paragraphs: [
          "En série, il n'y a qu'un seul chemin. L'intensité ne peut aller nulle part ailleurs : elle est donc la même tout autour de la boucle. Les résistances s'additionnent, car la charge est poussée à travers chaque obstacle l'un après l'autre.",
          "En dérivation, il y a plusieurs chemins. L'intensité se partage entre eux et la résistance totale diminue. Un chemin de plus facilite le passage de la charge : un circuit en dérivation demande donc plus d'intensité à la même alimentation. Les deux règles viennent des mêmes deux faits : la charge est conservée à un nœud et l'énergie par coulomb est conservée autour d'une boucle. Un élève qui sait démontrer les règles peut aborder une question nouvelle, même inconnue. Un élève qui a seulement mémorisé « en série, on additionne » n'a rien pour s'en sortir. Un circuit mixte demande les deux règles à la fois.",
        ],
        keyTerms: ["série", "dérivation", "résistance totale"],
        question: "Deux résistances de 6 Ω sont en série aux bornes d'une alimentation de 12 V. Quelle est l'intensité ?",
        choices: [
          c("1 A", true, "Résistance totale = 6 + 6 = 12 Ω ; I = V ÷ R = 12 ÷ 12 = 1 A."),
          c("2 A", false, "Cela utilise une seule résistance de 6 Ω au lieu de la résistance totale de 12 Ω."),
          c("0.5 A", false, "Cela utilise 24 Ω, mais des résistances en série s'additionnent pour donner 12 Ω."),
          c("12 A", false, "Divise 12 V par 12 Ω ; ne laisse pas la tension tenir lieu d'intensité."),
        ],
        why: "En série, les résistances s'additionnent ; utilise ensuite I = V ÷ R.",
        rule: "En série, l'intensité est la même et les résistances s'additionnent ; en dérivation, la tension est la même et les intensités s'additionnent.",
        quickGo: q("Deux lampes de 3 Ω sont en dérivation aux bornes d'une alimentation de 6 V. Quelle est l'intensité totale fournie par l'alimentation ?", [
          c("4 A", true, "Chaque branche demande 6 ÷ 3 = 2 A, donc le total vaut 2 + 2 = 4 A."),
          c("1 A", false, "Cela utilise une résistance totale de 6 Ω, mais la résistance en dérivation est plus petite."),
          c("2 A", false, "C'est l'intensité d'une seule branche, pas le total."),
          c("12 A", false, "Divise la tension de chaque branche par sa résistance avant d'additionner."),
        ]),
      },
    ],
    summary: [
      "Sais-tu expliquer pourquoi l'intensité ne s'épuise pas dans une lampe ?",
      "Sais-tu expliquer ce que mesure la tension ?",
      "Sais-tu utiliser V = I R et nommer son hypothèse ?",
      "Sais-tu calculer les intensités et les tensions en série et en dérivation ?",
    ],
  },

  "moles-calcs": {
    hook:
      "On ne peut pas compter 6.02 × 10²³ particules une par une. On peut peser un échantillon. La mole relie ces deux actions. C'est un nombre fixe de particules. La masse d'une mole en grammes est égale à la masse molaire relative de la substance. Cette masse, exprimée en grammes par mole, s'appelle la masse molaire. Un chimiste peut ainsi transformer une lecture de balance en un nombre de particules, puis reconvertir ce nombre en masse de produit.",
    why:
      "Tout calcul de chimie fait le même mouvement. Obtiens d'abord la quantité de matière en moles. Utilise ensuite une proportion. Une masse, un volume de solution et une équation équilibrée ne peuvent pas être comparés tels quels. La mole leur donne une unité commune. Elle décide aussi de ce qu'une réaction peut produire : le réactif qui s'épuise en premier limite le produit.",
    sections: [
      {
        heading: "Une mole est un compte que l'on peut peser",
        paragraphs: [
          "Une mole est une quantité de matière. Elle contient 6.02 × 10²³ particules. Ce nombre est la constante d'Avogadro. Une mole n'est ni une masse ni un volume : c'est un compte.",
          "La masse d'une mole en grammes est égale à la masse molaire relative. Une mole de carbone-12 pèse 12 g, une mole d'eau environ 18 g et une mole d'hydroxyde de sodium 40 g. Chaque échantillon contient le même nombre d'unités de formule. La masse molaire relative, Mᵣ, s'obtient en additionnant les masses atomiques relatives de chaque atome de la formule. Pour NaOH, Mᵣ = 23 + 16 + 1 = 40. Pour CO₂, Mᵣ = 12 + 2 × 16 = 44. La masse molaire M est la masse d'une mole en g/mol, et n = m ÷ M.",
        ],
        keyTerms: ["mole", "constante d'Avogadro", "masse molaire relative", "masse molaire"],
        question: "Quelle est la masse molaire de CO₂ ? (C = 12, O = 16)",
        choices: [
          c("44 g/mol", true, "Mᵣ = 12 + 2 × 16 = 44. La masse molaire a la même valeur numérique, avec l'unité g/mol."),
          c("12 g/mol", false, "12 correspond seulement au carbone. Additionne les deux atomes d'oxygène : 12 + 32 = 44."),
          c("32 g/mol", false, "32 correspond seulement aux deux atomes d'oxygène. Additionne le carbone : 12 + 32 = 44."),
          c("28 g/mol", false, "28 est la masse molaire du monoxyde de carbone, CO. Le dioxyde de carbone contient deux oxygènes : 44."),
        ],
        why: "Mᵣ = 12 + 2 × 16 = 44. La masse molaire a la même valeur numérique, avec l'unité g/mol.",
        rule: "Une mole contient 6.02 × 10²³ particules, et sa masse en grammes est égale à la masse molaire relative ; n = m ÷ M.",
        quickGo: q("Combien de moles y a-t-il dans 10.0 g de CaCO₃ ? (M = 100 g/mol)", [
          c("0.100 mol", true, "n = m ÷ M = 10.0 ÷ 100 = 0.100 mol."),
          c("0.0100 mol", false, "Cela divise par 1000 au lieu de 100. n = 10.0 ÷ 100 = 0.100 mol."),
          c("1.00 mol", false, "Une mole de CaCO₃ pèse 100 g. 10.0 g en est un dixième, soit 0.100 mol."),
          c("10.0 mol", false, "Cela prend les grammes pour des moles. Divise par la masse molaire 100 g/mol : 0.100 mol."),
        ]),
        formula: {
          notation: "n = m ÷ M",
          meaning: "n est la quantité en moles, m la masse en grammes et M la masse molaire en g/mol. La masse molaire relative Mᵣ n'a pas d'unité ; M s'exprime en g/mol.",
          example: "NaOH : 8.0 g ÷ 40 g/mol = 0.20 mol. Vérification : 0.20 mol × 40 g/mol = 8.0 g.",
        },
      },
      {
        heading: "Travailler en moles, puis revenir à l'unité demandée",
        paragraphs: [
          "La plupart des questions donnent une grandeur et en demandent une autre. Convertis d'abord la grandeur donnée en moles. Utilise ensuite le lien chimique. Convertis enfin la réponse dans l'unité demandée.",
          "Prends 8.0 g d'hydroxyde de sodium. Mᵣ = 40, donc sa masse molaire M = 40 g/mol. Alors n = 8.0 ÷ 40 = 0.20 mol. Dans l'autre sens : m = 0.20 × 40 = 8.0 g. L'étape inverse sert de vérification. Une question de solution donne une concentration et un volume plutôt qu'une masse. La concentration est la quantité de soluté dans un décimètre cube de solution, en mol/dm³. Un décimètre cube vaut 1000 cm³ : divise d'abord un volume en cm³ par 1000, puis utilise n = c × V.",
        ],
        keyTerms: ["concentration", "décimètre cube", "masse molaire"],
        question: "Quelle est la quantité de matière dans 25.0 cm³ d'hydroxyde de sodium à 0.100 mol/dm³ ?",
        choices: [
          c("0.00250 mol", true, "V = 25.0 ÷ 1000 = 0.0250 dm³. Alors n = c × V = 0.100 × 0.0250 = 0.00250 mol."),
          c("2.50 mol", false, "Cela utilise 25 dm³ au lieu de 0.0250 dm³. Divise d'abord les cm³ par 1000 : n = 0.00250 mol."),
          c("0.250 mol", false, "Cela divise par 100 au lieu de 1000. 25.0 cm³ valent 0.0250 dm³, donc n = 0.00250 mol."),
          c("0.0250 mol", false, "0.0250 est le volume en dm³, pas la quantité. Multiplie par 0.100 mol/dm³ pour obtenir 0.00250 mol."),
        ],
        why: "V = 25.0 ÷ 1000 = 0.0250 dm³. Alors n = c × V = 0.100 × 0.0250 = 0.00250 mol.",
        rule: "Convertis d'abord la grandeur donnée en moles, applique ensuite le lien chimique, puis convertis dans l'unité demandée.",
        quickGo: q("Quelle est la masse de 0.250 mol de CaCO₃ ? (M = 100 g/mol)", [
          c("25.0 g", true, "m = n × M = 0.250 × 100 = 25.0 g."),
          c("0.00250 g", false, "Cela divise par 100 au lieu de multiplier. m = 0.250 × 100 = 25.0 g."),
          c("250 g", false, "C'est dix fois trop grand. m = 0.250 × 100 = 25.0 g."),
          c("100 g", false, "100 g correspond à une mole. 0.250 mol en est un quart, soit 25.0 g."),
        ]),
        formula: {
          notation: "n = c × V",
          meaning: "n est la quantité en moles, c la concentration en mol/dm³ et V le volume en dm³. On convertit les cm³ en dm³ en divisant par 1000.",
          example: "25.0 cm³ = 0.0250 dm³. 0.100 mol/dm³ × 0.0250 dm³ = 0.00250 mol.",
        },
      },
      {
        heading: "L'équation équilibrée donne un rapport de quantités de matière",
        paragraphs: [
          "Les coefficients d'une équation équilibrée donnent le rapport de quantités de matière selon lequel les particules réagissent. Dans 2H₂ + O₂ → 2H₂O, deux moles de dihydrogène réagissent avec une mole de dioxygène pour former deux moles d'eau.",
          "Les coefficients ne sont pas des masses. Deux moles de H₂ pèsent environ 4 g, et une mole de O₂ pèse environ 32 g. Convertis d'abord chaque masse en moles. La combustion du propane en est un exemple complet : C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Prends 4.4 g de propane, avec M = 44 g/mol. Alors n = 4.4 ÷ 44 = 0.10 mol. Le rapport donne 0.40 mol d'eau, dont la masse vaut 0.40 × 18 = 7.2 g.",
        ],
        keyTerms: ["rapport de quantités de matière", "coefficient", "équation équilibrée"],
        question: "Dans C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, combien de moles d'eau se forment à partir de 0.10 mol de propane ?",
        choices: [
          c("0.40 mol", true, "Le rapport est de 1 propane pour 4 eau. 0.10 mol × 4 = 0.40 mol d'eau."),
          c("0.10 mol", false, "C'est la quantité de propane. L'équation donne 4 molécules d'eau pour 1 de propane, donc 0.40 mol."),
          c("0.30 mol", false, "Le coefficient de l'eau vaut 4, pas 3. 0.10 × 4 = 0.40 mol."),
          c("0.020 mol", false, "Cela divise par le rapport au lieu de multiplier. 0.10 × 4 = 0.40 mol."),
        ],
        why: "Le rapport est de 1 propane pour 4 eau. 0.10 mol × 4 = 0.40 mol d'eau.",
        rule: "Utilise les coefficients de l'équation équilibrée comme rapport de quantités de matière, jamais comme rapport de masses.",
        quickGo: q("Quelle masse de dioxyde de carbone se forme à partir de 0.30 mol ? (M = 44 g/mol)", [
          c("13.2 g", true, "m = n × M = 0.30 × 44 = 13.2 g."),
          c("0.0068 g", false, "Cela divise par 44 au lieu de multiplier. m = 0.30 × 44 = 13.2 g."),
          c("1.32 g", false, "Cela multiplie par 4.4 au lieu de 44. m = 0.30 × 44 = 13.2 g."),
          c("44 g", false, "44 g correspond à une mole. 0.30 mol est moins d'une mole : la masse vaut 13.2 g."),
        ]),
        formula: {
          notation: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
          meaning: "Les coefficients donnent le rapport de quantités de matière : 1 mol de propane : 5 mol de dioxygène : 3 mol de dioxyde de carbone : 4 mol d'eau.",
          example: "4.4 g C₃H₈ ÷ 44 g/mol = 0.10 mol. 0.10 × 4 = 0.40 mol H₂O. 0.40 × 18 = 7.2 g.",
        },
      },
      {
        heading: "Le réactif limitant s'épuise en premier",
        paragraphs: [
          "Les réactifs ne sont pas toujours fournis dans le rapport exact. L'un d'eux s'épuise le premier : c'est le réactif limitant. Il limite la quantité de produit. L'autre réactif est en excès.",
          "Divise la quantité de chaque réactif par son coefficient. Le plus petit quotient désigne le réactif limitant. Pour 2H₂ + O₂ → 2H₂O avec 4.0 mol de H₂ et 1.0 mol de O₂, le dihydrogène donne 4.0 ÷ 2 = 2.0 et le dioxygène donne 1.0 ÷ 1 = 1.0. Le dioxygène a le plus petit quotient : il limite donc la réaction. Le produit est 2.0 mol d'eau, et il reste 2.0 mol de dihydrogène. Une fois le réactif limitant trouvé, utilise sa quantité avec le rapport ; n'utilise pas la quantité en excès comme si elle avait entièrement réagi.",
        ],
        keyTerms: ["réactif limitant", "excès", "quotient"],
        question: "Dans 2H₂ + O₂ → 2H₂O avec 4.0 mol de H₂ et 1.0 mol de O₂, quel réactif est limitant ?",
        choices: [
          c("Le dioxygène", true, "Divise chaque quantité par son coefficient : H₂ donne 4.0 ÷ 2 = 2.0 et O₂ donne 1.0 ÷ 1 = 1.0. Le plus petit quotient est celui du dioxygène : il limite la réaction."),
          c("Le dihydrogène", false, "Le dihydrogène donne 4.0 ÷ 2 = 2.0 et le dioxygène donne 1.0 ÷ 1 = 1.0. Le dioxygène a le plus petit quotient, donc c'est lui le réactif limitant."),
          c("L'eau", false, "L'eau est un produit, pas un réactif. Le réactif limitant est le dioxygène."),
          c("Aucun n'est limitant", false, "Les quantités ne sont pas dans le rapport 2:1. Le dioxygène s'épuise le premier : c'est le réactif limitant."),
        ],
        why: "Divise chaque quantité par son coefficient : H₂ donne 4.0 ÷ 2 = 2.0 et O₂ donne 1.0 ÷ 1 = 1.0. Le plus petit quotient est celui du dioxygène, qui limite la réaction.",
        rule: "Le réactif limitant est celui qui donne le plus petit quotient quantité ÷ coefficient ; il limite la quantité de produit.",
        quickGo: q("Combien de moles d'eau se forment à partir de 2.0 mol de H₂ et 2.0 mol de O₂ ?", [
          c("2.0 mol", true, "H₂ donne 2.0 ÷ 2 = 1.0 et O₂ donne 2.0 ÷ 1 = 2.0. Le dihydrogène est limitant : 2.0 ÷ 2 × 2 = 2.0 mol d'eau."),
          c("4.0 mol", false, "Cela suppose que tout le dioxygène réagit. Le dihydrogène est limitant : 2.0 mol de H₂ forment 2.0 mol de H₂O."),
          c("1.0 mol", false, "Cela ne compte qu'un H₂ par eau. L'équation demande deux H₂ pour un O₂, ce qui donne 2.0 mol d'eau."),
          c("3.0 mol", false, "Cela additionne les réactifs au lieu d'utiliser le réactif limitant. 2.0 mol de H₂ donnent 2.0 mol d'eau."),
        ]),
        formula: {
          notation: "limitant = plus petit quotient (moles ÷ coefficient)",
          meaning: "Divise la quantité de chaque réactif par son coefficient dans l'équation équilibrée. Le plus petit quotient désigne le réactif limitant.",
          example: "H₂ : 4.0 ÷ 2 = 2.0 ; O₂ : 1.0 ÷ 1 = 1.0. Le dioxygène est limitant.",
        },
      },
      {
        heading: "Vérifier l'unité, l'ordre de grandeur et le calcul inverse",
        paragraphs: [
          "Trois vérifications repèrent la plupart des erreurs avec les moles. D'abord l'unité : des grammes divisés par la masse molaire donnent des moles, la concentration multipliée par le volume en dm³ donne des moles, et les moles multipliées par la masse molaire donnent des grammes. Ensuite l'ordre de grandeur : quelques grammes d'un composé correspondent souvent à une fraction de mole. Enfin le calcul inverse : remultiplie ta réponse pour voir si tu retrouves la valeur de départ.",
          "Garde la conversion de volume en dehors du rapport. Passer de 25.0 cm³ à 0.0250 dm³ est une étape de mesure ; appliquer les coefficients est une étape chimique. Arrondis seulement à la fin et donne l'unité demandée : une concentration en mol/dm³, une masse en grammes, une quantité en moles. Demande enfin si la réponse a un sens chimique : une réaction ne peut pas produire plus de produit que le réactif limitant ne le permet.",
        ],
        keyTerms: ["masse molaire", "concentration", "réactif limitant"],
        question: "Un élève calcule 0.0025 pour une quantité en moles mais n'écrit aucune unité. Pourquoi l'unité est-elle nécessaire ?",
        choices: [
          c("Sans unité, le nombre pourrait désigner une masse, un volume ou une quantité", true, "L'unité dit ce que mesure le nombre. 0.0025 mol est une quantité, alors que 0.0025 g est une masse et 0.0025 dm³ un volume."),
          c("Les unités n'ont pas d'importance en chimie", false, "Les unités sont importantes : elles indiquent quelle grandeur a été mesurée. Sans elles, le nombre reste ambigu."),
          c("L'unité change le nombre", false, "L'unité ne change pas le nombre ; elle indique ce qu'il mesure."),
          c("Une unité transforme la réponse en rapport", false, "Un rapport n'a pas d'unité. Les moles, les grammes et les dm³ sont des unités de quantité, de masse et de volume."),
        ],
        why: "L'unité dit ce que mesure le nombre. 0.0025 mol est une quantité, alors que 0.0025 g est une masse et 0.0025 dm³ un volume.",
        rule: "Vérifie l'unité, l'ordre de grandeur et le calcul inverse, et arrondis seulement à la fin.",
        quickGo: q("Quel calcul donne des moles à partir d'une masse ?", [
          c("Des grammes divisés par la masse molaire", true, "n = m ÷ M. Des grammes divisés par des grammes par mole donnent des moles."),
          c("Des grammes multipliés par la masse molaire", false, "Multiplier donnerait des grammes au carré par mole, pas des moles. Divise la masse par la masse molaire."),
          c("Des moles multipliées par la masse molaire", false, "Cela donne une masse en grammes. Pour obtenir des moles à partir d'une masse, divise par la masse molaire."),
          c("La concentration divisée par le volume", false, "Cela donne des mol/dm⁶, pas des moles. Les moles valent concentration × volume."),
        ]),
      },
    ],
    summary: [
      "Sais-tu convertir une masse en moles et revenir à la masse ?",
      "Sais-tu convertir une concentration et un volume en moles ?",
      "Sais-tu utiliser une équation équilibrée comme rapport de quantités de matière et montrer le calcul ?",
      "Sais-tu identifier le réactif limitant ?",
    ],
  },
};
