import type { AuthoredLesson } from "../../../lesson-contract";

// Version française provisoire — Batch 43. Aucun enseignant francophone natif
// n'a encore relu cette leçon. Les termes scolaires suivent les programmes
// français et, lorsqu'un usage africain diffère, le terme français est suivi
// une fois du terme entre parenthèses.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "equations-stoich",
  version: "1.0.0",
  subject: "chemistry",
  curriculum: {
    reference: "Programme de chimie du GCSE, chimie quantitative : équations chimiques et mole",
    level: "De la 3e au GCSE",
    note: "Périmètre cité d'après le contenu officiel publié ; aucun texte de programme n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Équilibrer une équation avec des symboles en changeant seulement les nombres placés devant. Expliquer pourquoi un petit nombre à l'intérieur d'une formule ne doit jamais changer.",
      evidence:
        "Devant la combustion du propane, l'élève écrit C₃H₈ + 5O₂ → 3CO₂ + 4H₂O et dit que remplacer H₂O par H₂O₂ aurait inventé une autre substance au lieu d'équilibrer la même réaction.",
    },
    {
      statement:
        "Lire une équation équilibrée comme un rapport de quantités en moles. Ce n'est pas une recette en grammes.",
      evidence:
        "L'élève dit que deux moles de dihydrogène produisent deux moles d'eau, et que le rapport est de deux à deux quelle que soit la masse utilisée.",
    },
    {
      statement:
        "Trouver la masse d'un produit à partir de la masse d'un réactif. Utiliser la masse molaire et le rapport des quantités.",
      evidence:
        "À partir de 4,4 g de propane, l'élève trouve 0,1 mol, applique le rapport pour obtenir 0,4 mol d'eau et répond 7,2 g au lieu de doubler 4,4 g.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["atoms-elements", "linear-equations"],
    check: [
      {
        id: "d1",
        question: "Dans une réaction chimique, que deviennent les atomes ?",
        answer:
          "Ils sont réarrangés en nouveaux groupes. Aucun atome n'est créé. Aucun atome n'est détruit. Chaque élément doit donc être présent en même quantité des deux côtés d'une équation.",
        targets: ["atoms-elements"],
      },
      {
        id: "d2",
        question: "Résous 3x = 12. Dis ce que tu as fait aux deux membres.",
        answer: "x = 4. On a divisé les deux membres par trois.",
        targets: ["linear-equations"],
      },
    ],
  },

  introduction: {
    hook:
      "Une gazinière brûle le méthane avec une flamme bleue propre. Une chaudière défectueuse brûle le même méthane avec une flamme jaune. Cette flamme produit un gaz qui peut tuer des personnes pendant leur sommeil. Le combustible est le même. L'air ne l'est pas. La quantité de dioxygène qui atteint la flamme change le produit.",
    why:
      "La chimie repose sur une idée centrale à propos des atomes. Une réaction ne les crée jamais. Elle ne les détruit jamais. Elle les réarrange seulement. Une équation doit en garder la trace. Quand cette trace est juste, l'équation dit davantage. Elle dit quelle quantité de chaque substance est nécessaire et produite. Une usine, une chaudière et un poumon en dépendent tous.",
  },

  explanation: [
    {
      heading: "Une équation enregistre la conservation. Ce n'est pas une description.",
      paragraphs: [
        "Une équation équilibrée avec des symboles montre les mêmes atomes avant et après la réaction. Le compte ne change pas. Seul l'arrangement des atomes change. La combustion du méthane s'écrit CH₄ + 2O₂ → CO₂ + 2H₂O. Compte le carbone : un atome de chaque côté. Compte l'hydrogène : quatre atomes de chaque côté. Compte l'oxygène : quatre atomes de chaque côté. L'équation enregistre donc une règle sur la matière. La matière n'est jamais créée dans une réaction. Elle n'est jamais détruite non plus. Tu peux donc vérifier une équation sans savoir comment la réaction se déroule. Compte chaque élément des deux côtés, un élément à la fois. Si un compte diffère, l'équation a inventé ou perdu de la matière. Aucune réaction réelle ne fait cela. Cette vérification est aussi la façon dont un correcteur note un exercice d'équilibrage. Le propane, C₃H₈, a besoin de cinq O₂ pour donner trois CO₂ et quatre H₂O. Le carbone est trois et trois. L'hydrogène est huit et huit. L'oxygène est dix et dix.",
        "Les nombres d'une équation sont aussi un plan pour un processus réel. Une gazinière brûle le méthane dans beaucoup d'air et donne une flamme bleue. Une chaudière défectueuse brûle le même méthane dans trop peu d'air. Cette flamme jaune produit du monoxyde de carbone, qui peut tuer des personnes pendant leur sommeil. Le combustible n'a pas changé. La quantité de dioxygène qui atteint la flamme a changé. Une équation équilibrée est la trace. Elle indique quel produit une quantité d'air donnée peut former.",
      ],
    },
    {
      heading: "Un nombre devant change la quantité. Un nombre à l'intérieur change la substance.",
      paragraphs: [
        "Le nombre placé devant une formule s'appelle un coefficient. Il multiplie toute l'espèce chimique. Deux O₂ signifient quatre atomes d'oxygène, pas deux. Le petit nombre à l'intérieur d'une formule est un indice. Ce nombre appartient à la substance elle-même. H₂O est l'eau. H₂O₂ est le peroxyde d'hydrogène, qui est un agent blanchissant. Les deux sont de vraies substances chimiques : un indice ne t'appartient donc jamais. Transforme H₂O en H₂O₂ et tu as équilibré une autre réaction. Le compte des atomes est juste et la chimie est fausse. Il ne reste qu'un seul geste autorisé, et un seul. Place un coefficient devant une formule entière, ou modifie-le. Continue jusqu'à ce que chaque élément soit identique des deux côtés. Pense à de l'algèbre avec des atomes. Tu cherches des multiplicateurs entiers. Le plus petit ensemble de nombres entiers est la réponse attendue par un correcteur. Un coefficient qui refuse de rester entier signifie souvent qu'il faut doubler l'équation. Remplace O₂ par O₃ et tu obtiens de l'ozone au lieu du dioxygène. Le compte peut être juste. Les substances sont fausses.",
      ],
    },
    {
      heading: "Une équation équilibrée est un rapport de quantités",
      paragraphs: [
        "Les coefficients donnent le rapport dans lequel les particules réagissent. Deux H₂ plus un O₂ donnent deux H₂O. Deux molécules rencontrent une molécule, et deux molécules d'eau sont formées. Compte en moles, et le rapport est identique. Une mole est un nombre fixe et très grand de particules. Le rapport est un rapport de quantités. Ce n'est jamais un rapport de masses. Une mole de molécules de dioxygène a une masse de 32 g. Une mole de molécules de dihydrogène a une masse de 2 g. Le rapport des moles et le rapport des masses sont donc des nombres entièrement différents. Les confondre est l'erreur la plus fréquente dans ce chapitre.",
        "Le rapport suppose aussi que les deux réactifs sont présents dans les bonnes quantités. Le réactif qui disparaît en premier est le réactif limitant. Il décide de la quantité de produit qui peut se former. L'autre réactif est en excès, et il en reste. Cherche cette expression dans l'énoncé avant de calculer. Un énoncé peut donner les quantités de deux réactifs. Calcule les moles de chacun. Puis compare chacune au rapport de l'équation.",
      ],
    },
    {
      heading: "Masse et moles sont reliées par une division",
      paragraphs: [
        "Une mole contient le nombre d'Avogadro de particules. Ce nombre est fixe et très grand. La masse d'une mole, en grammes, est la masse molaire. L'eau a une masse molaire de 18. Une mole d'eau pèse donc 18 g. Une division te fait passer d'une masse à une quantité. Les moles sont égales à la masse divisée par la masse molaire. Le rapport de l'équation te conduit ensuite à l'autre substance. Une multiplication te ramène aux grammes. Prends 4,4 g de propane. Divise par 44 et tu obtiens 0,1 mol. L'équation donne quatre moles d'eau pour chaque mole de propane. Tu obtiens donc 0,4 mol d'eau. Multiplie par 18 et la réponse est 7,2 g. Doubler 4,4 g serait faux, car le rapport compte des particules. Écris les trois étapes avant de remplacer par un nombre. Les unités restent alors honnêtes. Si tu n'as jamais divisé, tu tiens encore des grammes. Le rapport a besoin de moles.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.equation",
      body:
        "C est le carbone, H l'hydrogène et O l'oxygène. La notation montre que CH₄ + 2O₂ → CO₂ + 2H₂O conserve un carbone, quatre hydrogènes et quatre oxygènes de chaque côté.",
      notation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
      caption:
        "Les coefficients sont les quantités. Change le deux devant O₂ et l'oxygène n'est plus équilibré. Change l'indice dans H₂O et tu obtiens du peroxyde d'hydrogène, pas de l'eau.",
    },
    {
      id: "r2",
      kind: "chemistry.equation",
      body:
        "C est le carbone, H l'hydrogène et O l'oxygène. La notation montre que C₃H₈ + 5O₂ → 3CO₂ + 4H₂O équilibre trois carbones, huit hydrogènes et dix oxygènes.",
      notation: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
      caption:
        "Le carbone impose trois CO₂. L'hydrogène impose quatre H₂O. Il reste à compter l'oxygène. Trois fois deux plus quatre fois un font dix atomes d'oxygène. Cela fait cinq molécules O₂.",
    },
    {
      id: "r3",
      kind: "chemistry.particle-model",
      body:
        "C est le carbone, H l'hydrogène et O l'oxygène. La notation montre qu'une molécule de CH₄ et deux molécules de O₂ donnent une molécule de CO₂ et deux molécules de H₂O.",
      notation: "1 CH₄ + 2 O₂ → 1 CO₂ + 2 H₂O (nombre de particules)",
      caption:
        "Rien n'est créé. Rien ne disparaît. Les atomes sont réarrangés. L'équation avec des symboles compresse ce dessin en une ligne.",
    },
    {
      id: "r4",
      kind: "chemistry.calculation",
      body: "Mᵣ est la masse molaire relative sans unité, m la masse en g, n la quantité en mol. La notation montre que n = m / Mᵣ donne m = n × Mᵣ.",
      notation: "n = m / Mᵣ  →  rapport de l'équation équilibrée  →  m = n × Mᵣ",
      caption:
        "Divise par la masse molaire pour atteindre les moles. Applique le rapport de l'équation. Multiplie par l'autre masse molaire pour revenir aux grammes. Sauter la première étape est l'erreur que cette légende empêche.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Équilibre l'équation de la combustion du propane : C₃H₈ + O₂ → CO₂ + H₂O.",
      steps: [
        {
          move: "Équilibre d'abord le carbone. Trois carbones à gauche demandent trois CO₂ à droite.",
          why:
            "Le carbone n'apparaît que dans un produit. Son coefficient peut donc être fixé tout de suite. Commencer par un élément présent à plusieurs endroits rend chaque étape suivante provisoire.",
        },
        {
          move: "Équilibre ensuite l'hydrogène. Huit hydrogènes à gauche demandent quatre H₂O.",
          why:
            "Chaque molécule d'eau contient deux atomes d'hydrogène. Quatre molécules d'eau en contiennent huit. L'hydrogène n'apparaît, lui aussi, que dans un produit. Ce coefficient est donc fixé lui aussi.",
        },
        {
          move: "Compte l'oxygène en dernier. Trois CO₂ contiennent six atomes. Quatre H₂O en contiennent quatre de plus. Il en faut dix, donc cinq O₂.",
          why:
            "L'oxygène apparaît dans les deux produits. On ne peut donc le compter qu'après avoir fixé les autres. Cinq O₂ fournissent dix atomes. Cela correspond au membre de droite.",
        },
      ],
      answer: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
    },
    {
      id: "w2",
      prompt:
        "Quelle masse d'eau est produite quand 4,4 g de propane brûlent complètement ? La masse molaire du propane est 44 et celle de l'eau est 18.",
      steps: [
        {
          move: "Transforme la masse de propane en moles. 4,4 divisé par 44 donne 0,1 mol.",
          why:
            "Le rapport est un rapport de quantités, pas de grammes. Le premier travail consiste donc toujours à atteindre les moles. Diviser par la masse molaire est le seul chemin à partir des grammes.",
        },
        {
          move: "Utilise le rapport. Une mole de propane donne quatre moles d'eau. Donc 0,1 mol donne 0,4 mol.",
          why:
            "Le coefficient de l'eau est quatre. Celui du propane est un. Chaque mole de propane forme donc quatre moles d'eau. Le rapport ne dépend pas de la quantité de départ.",
        },
        {
          move: "Reviens à la masse. 0,4 mol fois 18 donne 7,2 g.",
          why:
            "Les moles multipliées par la masse molaire donnent des grammes. Multiplier 4,4 g par quatre serait faux. Quatre est un rapport de quantités. Les molécules d'eau sont plus légères que les molécules de propane.",
        },
      ],
      answer: "7,2 g d'eau",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "On équilibre une équation en changeant les petits nombres à l'intérieur des formules.",
      whyItFails:
        "Un indice fait partie de l'identité de la substance. H₂O transformé en H₂O₂ équilibre l'oxygène. Il cesse aussi de décrire l'eau. Le peroxyde d'hydrogène est un autre composé, avec d'autres propriétés. L'équation serait équilibrée et fausse.",
      correction:
        "Équilibre avec des coefficients devant des formules entières. La substance fixe sa formule. Tu choisis seulement combien tu en as.",
      contrast: {
        wrong: "CH₄ + O₂ → CO₂ + H₂O₂ (équilibré en modifiant un indice)",
        right: "CH₄ + 2O₂ → CO₂ + 2H₂O (équilibré avec des coefficients)",
      },
    },
    {
      id: "m2",
      belief:
        "L'équation est équilibrée si les deux membres ont le même nombre de molécules.",
      whyItFails:
        "Compter les molécules n'est pas compter les atomes. Un propane et cinq molécules de dioxygène donnent huit molécules de produits. Le compte des atomes reste équilibré. L'erreur inverse est tout aussi facile. Des nombres de molécules égaux peuvent cacher des nombres d'atomes différents. Les molécules n'ont pas toutes la même taille.",
      correction:
        "Compte chaque élément séparément des deux côtés. La vérification se fait par élément, jamais par espèce chimique.",
      contrast: {
        wrong: "une molécule de chaque côté, donc c'est équilibré",
        right: "un carbone, quatre hydrogènes et quatre oxygènes de chaque côté, donc c'est équilibré",
      },
    },
    {
      id: "m3",
      belief: "Les coefficients sont des masses. Donc 4,4 g de propane donnent quatre fois plus d'eau.",
      whyItFails:
        "Les coefficients comptent des particules. Des particules différentes ont des masses différentes. Quatre moles d'eau pèsent soixante-douze grammes. Une mole de propane pèse quarante-quatre grammes. Le rapport des masses n'est donc pas de quatre à un. Traiter un rapport de moles comme un rapport de masses donne la mauvaise taille et les mauvaises unités.",
      correction:
        "Passe d'abord aux moles. Applique le rapport. Reviens ensuite à la masse. Les trois étapes ne sont pas facultatives. Chacune change l'unité que tu tiens.",
      contrast: {
        wrong: "4,4 g × 4 = 17,6 g d'eau",
        right: "4,4 g → 0,1 mol → 0,4 mol → 7,2 g d'eau",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Équilibre : H₂ + O₂ → H₂O.",
      hint:
        "Compte d'abord les atomes d'oxygène à gauche : il y en a deux dans une molécule O₂, donc le membre de droite doit aussi en fournir deux.",
      answer: "2H₂ + O₂ → 2H₂O",
      feedback: {
        correct:
          "Deux molécules d'eau rendent compte des deux atomes d'oxygène, et les quatre atomes d'hydrogène à droite sont compensés par deux H₂ à gauche.",
        incorrect:
          "Si tu as écrit H₂ + O₂ → H₂O, il y a deux oxygènes à gauche et un à droite. Seuls les coefficients peuvent changer.",
      },
    },
    {
      id: "p2",
      prompt: "Combien de moles d'eau sont produites quand 4 mol de dihydrogène brûlent dans un excès de dioxygène ?",
      hint: "Utilise l'équation équilibrée 2H₂ + O₂ → 2H₂O et compare les coefficients du dihydrogène et de l'eau.",
      answer: "4 mol d'eau",
      feedback: {
        correct:
          "Les coefficients du dihydrogène et de l'eau valent tous les deux deux. Le rapport est donc de un à un, et quatre moles donnent quatre moles.",
        incorrect:
          "Si tu as répondu huit, tu as multiplié par le coefficient au lieu d'utiliser le rapport. Le coefficient donne la proportion, pas un multiplicateur à appliquer deux fois.",
      },
    },
    {
      id: "p3",
      prompt:
        "Quelle masse de dioxyde de carbone est produite quand 12 g de carbone brûlent complètement ? La masse molaire du dioxyde de carbone est 44.",
      hint:
        "Le carbone a une masse de 12 g par mole. Trouve les moles de carbone, puis utilise C + O₂ → CO₂ pour le rapport.",
      answer: "44 g de dioxyde de carbone",
      feedback: {
        correct:
          "Douze grammes de carbone font une mole, le rapport est de un à un, et une mole de dioxyde de carbone a une masse de quarante-quatre grammes.",
        incorrect:
          "Vérifie si tu as ajouté la masse du dioxygène à celle du carbone par erreur, puis multiplié aussi. Le chemin est : grammes vers moles, rapport, moles vers grammes.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Un élève équilibre la combustion du méthane ainsi : CH₄ + O₂ → CO₂ + H₂O₂. Les nombres d'atomes correspondent. Explique pourquoi l'équation est quand même fausse.",
      modelAnswer:
        "Le changement d'indice transforme l'eau en peroxyde d'hydrogène. C'est une autre substance. Équilibrer ne doit pas changer les substances présentes. La formule reste donc H₂O. C'est le coefficient devant elle qui passe à deux. L'équation corrigée est CH₄ + 2O₂ → CO₂ + 2H₂O.",
      marking: [
        "Indique qu'un indice fait partie de l'identité de la substance et que H₂O₂ est un autre composé.",
        "Indique que seuls les coefficients peuvent changer lors de l'équilibrage.",
        "Donne l'équation équilibrée correcte avec le coefficient deux devant H₂O et O₂.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "8,8 g de propane brûlent complètement. Quelle masse de dioxyde de carbone est produite ? La masse molaire du propane est 44. Celle du dioxyde de carbone est 44.",
      modelAnswer:
        "8,8 g de propane font 0,2 mol. L'équation C₃H₈ + 5O₂ → 3CO₂ + 4H₂O donne trois moles de dioxyde de carbone par mole de propane, donc 0,6 mol de dioxyde de carbone est produite. À 44 g par mole, cela fait 26,4 g.",
      marking: [
        "Convertit la masse de propane en moles en divisant par 44.",
        "Utilise le rapport de trois à un donné par l'équation équilibrée.",
        "Reconvertit les moles de dioxyde de carbone en masse et indique l'unité.",
      ],
      check: {
        accepted: [
          "26,4 g", "26,4g", "26,4", "26.4 g", "26.4g", "26.40 g", "26.40g",
          "8.8 g of propane is 0.2 mol. The equation C₃H₈ + 5O₂ → 3CO₂ + 4H₂O gives three moles of carbon dioxide per mole of propane, so 0.6 mol of carbon dioxide is produced. At 44 g per mole that is 26.4 g.",
          "8,8 g de propane font 0,2 mol. L'équation C₃H₈ + 5O₂ → 3CO₂ + 4H₂O donne trois moles de dioxyde de carbone par mole de propane, donc 0,6 mol de dioxyde de carbone est produite. À 44 g par mole, cela fait 26,4 g.",
        ],
      },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "32 g de méthane brûlent complètement. Quelle masse de dioxyde de carbone est produite ? La masse molaire du méthane est 16 et celle du dioxyde de carbone est 44.",
      modelAnswer:
        "32 g de méthane font 32 ÷ 16 = 2 mol. L'équation CH₄ + 2O₂ → CO₂ + 2H₂O donne une mole de dioxyde de carbone par mole de méthane, donc il se produit 2 mol de dioxyde de carbone. À 44 g par mole, cela fait 2 × 44 = 88 g.",
      marking: [
        "Convertit la masse de méthane en moles en divisant par 16 pour obtenir 2 mol.",
        "Utilise le rapport de 1 à 1 entre le méthane et le dioxyde de carbone donné par l'équation équilibrée.",
        "Reconvertit les moles en masse et indique 88 g.",
      ],
      check: {
        accepted: [
          "88 g", "88g", "88,0 g", "88,0g", "88.0 g", "88.0g", "88",
          "32 g of methane is 32 ÷ 16 = 2 mol. The equation CH₄ + 2O₂ → CO₂ + 2H₂O gives one mole of carbon dioxide for each mole of methane, so 2 mol of carbon dioxide is produced. At 44 g per mole that is 2 × 44 = 88 g.",
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Dans une pièce mal ventilée, un chauffage brûle du méthane avec une quantité limitée d'air et produit du monoxyde de carbone et de l'eau au lieu du dioxyde de carbone et de l'eau. Écris l'équation équilibrée de la combustion du méthane en monoxyde de carbone. Explique pourquoi un même combustible peut donner deux produits.",
      whyItTransfers:
        "L'élève doit construire l'équation d'une réaction qui n'est pas montrée dans la leçon et expliquer un changement de produit par une quantité de réactif qui change. C'est le même raisonnement de conservation appliqué à un cas inconnu, exactement ce que demande la sécurité des combustions.",
      answer:
        "2CH₄ + 3O₂ → 2CO + 4H₂O. Avec moins de dioxygène disponible, chaque carbone ne peut atteindre que le monoxyde de carbone au lieu du dioxyde de carbone. Les produits diffèrent donc, tandis que les atomes restent conservés.",
      marking: [
        "Donne une équation équilibrée avec le même nombre de chaque élément des deux côtés.",
        "Indique que les produits dépendent de la quantité de dioxygène disponible.",
        "Explique la différence par l'apport de dioxygène, et non par un changement de combustible.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Équilibre : Fe + O₂ → Fe₂O₃.",
      answer: "4Fe + 3O₂ → 2Fe₂O₃",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Explique pourquoi les coefficients d'une équation équilibrée ne peuvent pas servir de rapport de masses.",
      answer:
        "Ils comptent des particules ou des moles, et des particules différentes ont des masses différentes. Le rapport des masses diffère donc du rapport des moles, sauf si les substances ont par hasard la même masse molaire.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "24 g de magnésium brûlent dans le dioxygène. Quelle masse d'oxyde de magnésium se forme ? Le magnésium a une masse molaire de 24 et l'oxyde de magnésium de 40.",
      answer: "Une mole de magnésium donne une mole d'oxyde de magnésium, donc 40 g.",
      when: "month-later",
    },
  ],

  summary: [
    "Une équation équilibre les atomes, parce qu'une réaction les conserve.",
    "Un coefficient change la quantité. Un indice change la substance.",
    "Une équation équilibrée est un rapport de moles, pas un rapport de masses.",
    "Le travail quantitatif a trois étapes : masse vers moles, rapport, moles vers masse.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Les formules sont annoncées élément par élément, avec les indices lus comme des mots — C H quatre — et les coefficients annoncés comme « deux molécules de ».",
    },
    {
      need: "low-vision",
      alternative:
        "Les équations s'affichent en grand, avec les coefficients et les indices visuellement séparés, pour qu'un coefficient ne soit jamais pris pour un indice.",
    },
    {
      need: "dyslexia",
      alternative:
        "La méthode d'équilibrage suit un ordre fixe — carbone, puis hydrogène, puis oxygène — répété dans chaque exemple résolu.",
    },
    {
      need: "colour-vision",
      alternative:
        "Le modèle particulaire étiquette chaque atome avec son symbole au lieu de s'appuyer sur un code couleur.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Écrit pour OpenMind.",
      reproduction: "none",
      note: "Toutes les explications, tous les exemples, tous les exercices et toutes les évaluations de cette leçon sont originaux et appartiennent à OpenMind.",
    },
    {
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Périmètre cité d'après le contenu officiel publié de chimie du GCSE pour la chimie quantitative.",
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
