import type { AuthoredLesson } from "../../../lesson-contract";

// Version française provisoire — Batch 43. Aucun enseignant francophone natif
// n'a encore relu cette leçon. Les termes suivent les programmes français et
// les usages scolaires francophones ; les variantes sont signalées une fois.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "photosynthesis",
  version: "1.0.0",
  subject: "biology",
  curriculum: {
    reference: "Programme de biologie du GCSE, bioénergétique : photosynthèse et facteurs limitants",
    level: "De la 3e au GCSE",
    note: "Périmètre cité d'après le contenu officiel publié ; aucun texte de programme n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Nommer ce que la photosynthèse absorbe, ce qu'elle produit et où elle se déroule. Dire ce que la plante fait de chaque produit.",
      evidence:
        "L'élève nomme le dioxyde de carbone et l'eau comme réactifs, le glucose et le dioxygène comme produits, situe le processus dans le chloroplaste et dit que le glucose sert à la croissance, au stockage sous forme d'amidon ou à la respiration, tandis que le dioxygène quitte la feuille.",
    },
    {
      statement:
        "Lire un graphique du débit en fonction de la lumière. Dire quel facteur limite le débit à un point donné.",
      evidence:
        "Sur la partie ascendante de la courbe, l'élève nomme la lumière comme facteur limitant ; sur le plateau, il dit qu'un autre facteur, comme la concentration en dioxyde de carbone ou la température, a pris le relais et propose une façon de le tester.",
    },
    {
      statement:
        "Expliquer pourquoi une plante fabrique sa nourriture et respire en même temps. Dire pourquoi les échanges gazeux d'une feuille s'inversent.",
      evidence:
        "L'élève dit que la respiration se déroule tout le temps dans chaque cellule vivante, tandis que la photosynthèse ne se déroule qu'à la lumière : dans l'obscurité, une feuille absorbe du dioxygène et rejette du dioxyde de carbone, et en pleine lumière c'est l'inverse en bilan.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["enzymes"],
    check: [
      {
        id: "d1",
        question: "Que fait une enzyme, et que lui arrive-t-il quand elle devient trop chaude ?",
        answer:
          "Elle catalyse une réaction en maintenant son substrat dans un site actif. Si la température est trop élevée, le site actif change de forme : l'enzyme est dénaturée et le débit baisse.",
        targets: ["enzymes"],
      },
      {
        id: "d2",
        question: "Pourquoi le débit d'une réaction dans une cellule cesse-t-il d'augmenter quand l'enzyme est saturée ?",
        answer:
          "Tous les sites actifs sont occupés, donc ajouter du substrat ne peut plus augmenter le débit. Un autre facteur que la concentration en substrat est devenu limitant.",
        targets: ["enzymes"],
      },
    ],
  },

  introduction: {
    hook:
      "Une pomme de terre reste un mois dans un placard sombre. Elle produit une pousse pâle et fine. La même pomme de terre sur un rebord de fenêtre produit une pousse courte et verte. La pomme de terre avait la même énergie stockée dans les deux endroits. Dans le placard, elle n'avait pas de lumière.",
    why:
      "La photosynthèse transforme l'énergie lumineuse en énergie chimique dans le glucose. Tout ce qu'une plante construit commence là. Toute chaîne alimentaire commence là aussi. Mais une plante n'est pas un panneau solaire qui ne fonctionne qu'à la lumière. Elle respire aussi, tout le temps, dans chaque cellule. L'équilibre entre ces deux débits explique les échanges gazeux de la feuille. Elle absorbe un gaz le jour et l'autre la nuit.",
  },

  explanation: [
    {
      heading: "La réaction, et son lieu",
      paragraphs: [
        "La photosynthèse absorbe du dioxyde de carbone et de l'eau. Elle utilise l'énergie de la lumière. Elle fabrique du glucose et libère du dioxygène. L'équation en mots dit tout cela en une ligne. Dioxyde de carbone plus eau donne glucose plus dioxygène. L'équation équilibrée avec des symboles en utilise six de chaque. Six dioxyde de carbone plus six eau donnent un glucose et six dioxygène. La réaction se déroule dans les chloroplastes. Un chloroplaste contient de la chlorophylle. La chlorophylle est le pigment vert qui absorbe la lumière. Une cellule de racine n'a pas de chloroplastes. Une racine ne peut donc pas fabriquer son propre sucre. Les racines dépendent des feuilles situées au-dessus d'elles.",
        "Le glucose n'est pas seulement un carburant. Une partie du glucose est utilisée tout de suite dans la respiration. Une autre partie est transformée en amidon et stockée. L'amidon est la façon dont une plante met du sucre de côté pour la nuit. Une partie devient de la cellulose pour les parois cellulaires. Une partie s'unit à de l'azote pour former des acides aminés. Le dioxygène quitte la plante sous forme de gaz. Le dioxygène vient de la séparation de l'eau. Il ne vient pas du dioxyde de carbone. Ce détail rapporte des points à un examen. Le dioxygène quitte la feuille par diffusion. La concentration à l'intérieur de la feuille est plus élevée qu'à l'extérieur. La diffusion entraîne le dioxygène dans le sens de ce gradient.",
      ],
    },
    {
      heading: "Le facteur le plus lent fixe le débit",
      paragraphs: [
        "Plus de lumière augmente généralement le débit de la photosynthèse. L'augmentation ne continue pas indéfiniment. Sur un graphique du débit en fonction de l'intensité lumineuse, la courbe monte. La partie ascendante signifie que la lumière est limitante. La lumière est ce qui manque le plus, donc plus de lumière ajoute de la photosynthèse. Puis la courbe s'aplatit. Sur la partie plate, la lumière n'est plus limitante. La concentration en dioxyde de carbone ou la température a pris le relais. Le facteur qui manque le plus est le facteur limitant. Seul ce facteur peut maintenant augmenter le débit. Les enzymes montrent le même phénomène de saturation.",
        "Le dioxyde de carbone agit à peu près comme la lumière. Augmente sa concentration et le débit monte. Puis la courbe se stabilise de nouveau. Une serre ajoute du dioxyde de carbone exactement pour cette raison. La température se comporte différemment. La chaleur accélère les réactions enzymatiques dans le chloroplaste. Pendant un temps, le débit monte avec la température. Au-delà d'un optimum, les enzymes se dénaturent. Leur forme est détruite et elles cessent de fonctionner. Le débit chute alors fortement, et la lumière ne peut pas le sauver. Une plante trop chaude a un problème plus grave qu'une lumière faible.",
      ],
    },
    {
      heading: "Les plantes respirent aussi, tout le temps",
      paragraphs: [
        "La respiration libère l'énergie du glucose. Elle se déroule dans chaque cellule vivante. Elle se déroule dans l'obscurité et à la lumière. La photosynthèse a besoin de chlorophylle et de lumière. Une feuille exposée au jour exécute donc les deux processus en même temps. La nuit, la feuille respire seulement. Les deux processus utilisent les deux mêmes gaz, dans des sens opposés. Le sens des échanges gazeux découle de ces deux débits. Dans l'obscurité, le dioxygène entre et le dioxyde de carbone sort. En pleine lumière, la photosynthèse est généralement plus rapide. Le dioxyde de carbone entre alors et le dioxygène sort. Au point de compensation, les deux débits sont égaux. Il n'y a alors aucun échange net de gaz.",
      ],
    },
    {
      heading: "Tester l'affirmation, ne pas seulement l'énoncer",
      paragraphs: [
        "Une élodée placée dans l'eau libère des bulles de dioxygène. Éloigne la lampe et il y a moins de bulles. Trace le débit en fonction de la distance et la courbe descend. Les bulles ne sont qu'une mesure indirecte du débit. Elles comptent un produit de la photosynthèse. Ce compte n'a de sens que si rien d'autre ne change. La température, le dioxyde de carbone et la santé de la plante doivent rester constants. Répète chaque comptage et laisse la plante se reposer entre les mesures. Une affirmation sur un facteur limitant est une affirmation sur un test équitable. Change un facteur, garde les autres, et trouve où le débit cesse de répondre. Sans ce contrôle, un changement de débit pourrait avoir la mauvaise cause. C'est la faiblesse la plus fréquente dans les réponses d'examen.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "biology.process",
      body:
        "La chlorophylle du chloroplaste absorbe la lumière. L'énergie lumineuse permet deux tâches. Elle sépare l'eau et fixe le dioxyde de carbone dans le glucose. Le dioxygène quitte la feuille par diffusion. Sa concentration à l'intérieur de la feuille est plus élevée qu'à l'extérieur.",
      notation: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
      caption:
        "L'énergie lumineuse entraîne la flèche. Retire la lumière et le processus s'arrête. Tous les réactifs sont toujours là.",
    },
    {
      id: "r2",
      kind: "biology.structure-function",
      body:
        "Les cellules du parenchyme palissadique se trouvent près du haut de la feuille. Elles sont remplies de chloroplastes. Elles sont placées en hauteur pour capter le plus de lumière en premier.",
      notation: "parenchyme palissadique : riche en chloroplastes, couche supérieure",
      caption:
        "La structure sert la fonction. Des chloroplastes au fond capteraient beaucoup moins de lumière. Construire la feuille coûterait pourtant le même prix.",
    },
    {
      id: "r3",
      kind: "biology.structure-function",
      body:
        "Les stomates se trouvent sur la face inférieure de la feuille. Des espaces d'air se trouvent entre les cellules spongieuses, pour que le gaz ait un trajet court et humide.",
      notation: "stomate + espace d'air : trajet de diffusion court, grande surface",
      caption:
        "La diffusion a besoin d'un gradient et d'un trajet court. La structure de la feuille donne les deux. Une feuille épaisse et sèche ferait mal la photosynthèse, même en plein soleil.",
    },
    {
      id: "r4",
      kind: "biology.experiment",
      body:
        "Une élodée est placée à 10, 20, 30 et 40 cm d'une lampe. On compte les bulles de dioxygène pendant une minute à chaque distance. La température et le dioxyde de carbone sont maintenus constants. La plante se repose avant chaque comptage.",
      notation: "distance 10, 20, 30, 40 cm · bulles par minute notées · autres facteurs contrôlés",
      caption:
        "Le nombre de bulles représente le débit. Les variables contrôlées permettent d'attribuer la différence à la distance. Sans elles, la chaleur ou le dioxyde de carbone pourrait être la cause.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Un élève mesure le débit de la photosynthèse d'une élodée. L'intensité lumineuse augmente. Le débit monte, puis se stabilise. Explique ce qui se passe sur chaque partie du graphique. Dis comment l'élève pourrait tester l'explication.",
      steps: [
        {
          move:
            "Sur la partie ascendante, nomme la lumière comme facteur limitant. Plus de lumière donne plus de débit.",
          why:
            "Un facteur est limitant quand le changer change le débit. La montée en est la preuve directe. La lumière est ce qui manque le plus à ces points.",
        },
        {
          move:
            "Sur le plateau, la lumière n'est plus limitante. Un autre facteur a pris le relais. Le dioxyde de carbone ou la température est le candidat probable.",
          why:
            "Le débit a cessé de répondre au changement effectué. Cela n'arrive que lorsqu'un autre facteur est devenu le goulot d'étranglement.",
        },
        {
          move:
            "Teste-le. Refais l'expérience avec plus de dioxyde de carbone. Garde la lumière, la température et la plante identiques. Regarde si le plateau monte.",
          why:
            "L'affirmation est que le dioxyde de carbone limite maintenant le débit. Un test équitable ne change que ce facteur. Si le plateau monte, l'affirmation tient. Sinon, la température est la meilleure réponse.",
        },
      ],
      answer:
        "La lumière limite la partie ascendante. Le dioxyde de carbone ou la température limite le plateau. Augmente le dioxyde de carbone et garde tout le reste constant. Si c'est le facteur limitant, le plateau monte.",
    },
    {
      id: "w2",
      prompt:
        "Une feuille est enfermée dans une chambre transparente. En pleine lumière, la concentration en dioxyde de carbone dans la chambre baisse ; dans l'obscurité, elle monte. Explique les deux observations avec les deux processus qui se déroulent dans la feuille.",
      steps: [
        {
          move:
            "La photosynthèse absorbe du dioxyde de carbone. La respiration en rejette. Les deux se déroulent dans la feuille.",
          why:
            "Un seul processus ne peut pas expliquer l'observation. Les deux sont toujours présents. La lumière change le débit de la photosynthèse.",
        },
        {
          move:
            "En pleine lumière, la photosynthèse est plus rapide que la respiration. L'effet net est une entrée de dioxyde de carbone.",
          why:
            "L'échange net est la différence entre deux débits. Ce n'est pas un interrupteur. La photosynthèse utilise le dioxyde de carbone plus vite que la respiration ne le produit.",
        },
        {
          move:
            "Dans l'obscurité, la photosynthèse s'est arrêtée. La respiration continue. L'effet net est une sortie de dioxyde de carbone.",
          why:
            "La respiration n'a pas besoin de lumière. Avec une photosynthèse à zéro, seule la respiration déplace le dioxyde de carbone. Elle le libère.",
        },
      ],
      answer:
        "À la lumière, la photosynthèse dépasse la respiration. La feuille absorbe du dioxyde de carbone. Dans l'obscurité, la photosynthèse s'arrête et la respiration continue. La feuille libère du dioxyde de carbone.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Les plantes font la photosynthèse au lieu de respirer, donc elles absorbent seulement du dioxyde de carbone.",
      whyItFails:
        "La respiration se déroule dans chaque cellule vivante, tout le temps. Cela inclut les plantes, et cela inclut le jour. La respiration est une série contrôlée de réactions, par étapes. La photosynthèse est un processus supplémentaire. Elle ne remplace pas la respiration. Sans respiration, une plante ne pourrait pas libérer l'énergie du glucose qu'elle vient de fabriquer.",
      correction:
        "Les deux se déroulent le jour. Seule la respiration se déroule la nuit. Ce que tu mesures est le bilan des deux débits. C'est pourquoi le sens peut s'inverser.",
      contrast: {
        wrong: "les plantes absorbent du dioxyde de carbone et rejettent du dioxygène, point final",
        right: "les plantes respirent toujours et font la photosynthèse à la lumière ; l'échange net dépend du débit le plus grand",
      },
    },
    {
      id: "m2",
      belief: "La partie plate d'un graphique d'intensité lumineuse signifie que la photosynthèse s'est arrêtée.",
      whyItFails:
        "Un plateau est un débit qui a cessé d'augmenter. Ce n'est pas un débit nul. La photosynthèse continue sur le plateau. Elle y est souvent plus rapide qu'avant. Ce qui s'est arrêté, c'est la réponse à la lumière.",
      correction:
        "Lis le plateau comme un changement de facteur limitant. Un autre facteur fixe maintenant le débit. Plus de lumière n'aidera pas.",
      contrast: {
        wrong: "le débit est nul, donc la photosynthèse s'est arrêtée",
        right: "le débit est constant et élevé, donc un autre facteur est devenu limitant",
      },
    },
    {
      id: "m3",
      belief: "Une plante tire sa nourriture du sol.",
      whyItFails:
        "Le sol fournit de l'eau et des minéraux. Il ne fournit pas d'énergie. La majeure partie de la masse d'un arbre vient du dioxyde de carbone de l'air. La photosynthèse fixe ce carbone dans le glucose. Une plante dans l'eau, l'air et la lumière peut grandir. Une plante dans le sol sans lumière ne le peut pas.",
      correction:
        "Sépare les matières premières de l'énergie. Les racines prennent l'eau et les minéraux. La lumière et l'air fournissent l'énergie et le carbone. Le glucose est la nourriture de la plante, et c'est la plante qui le fabrique.",
      contrast: {
        wrong: "la plante mange les nutriments du sol",
        right: "la plante fabrique du glucose avec le dioxyde de carbone et l'eau grâce à la lumière, et prend les minéraux dans le sol",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Une serre est maintenue chaude et bien éclairée, mais les plantes poussent encore lentement. Propose un changement qui pourrait augmenter le débit de la photosynthèse. Explique ton raisonnement.",
      hint: "Chaud et bien éclairé signifie que deux facteurs sont déjà fournis. Quel réactif n'a pas été mentionné ?",
      answer:
        "Augmenter la concentration en dioxyde de carbone, par exemple avec un brûleur à paraffine ou un système d'enrichissement en CO₂, parce que la lumière et la température sont déjà suffisantes : le dioxyde de carbone est donc le facteur limitant probable.",
      feedback: {
        correct:
          "Tu as identifié le facteur qui n'était pas fourni et utilisé l'idée de facteur limitant pour justifier le changement.",
        incorrect:
          "Ajouter plus de lumière ou de chaleur n'aidera pas si ces facteurs sont déjà suffisants. Cherche le réactif ou la condition que l'énoncé n'a pas mentionné.",
      },
    },
    {
      id: "p2",
      prompt:
        "Les deux feuilles ont la même taille. Une feuille panachée a des bords blancs. Explique pourquoi elle fait moins de photosynthèse qu'une feuille entièrement verte.",
      hint: "Que manque-t-il à la partie blanche, et à quoi sert cette substance ?",
      answer:
        "Les zones blanches ne contiennent pas de chlorophylle. Elles ne peuvent donc pas absorber l'énergie lumineuse ni faire la photosynthèse, ce qui laisse une surface utile plus petite pour la même taille de feuille.",
      feedback: {
        correct:
          "Tu as relié le pigment manquant à la fonction manquante, ce qui est le raisonnement structure-fonction attendu dans ce chapitre.",
        incorrect:
          "La feuille ne manque ni d'eau ni de dioxyde de carbone. Vérifie ce que la zone blanche ne contient pas.",
      },
    },
    {
      id: "p3",
      prompt:
        "On constate qu'une feuille en pleine lumière a une concentration en dioxygène plus élevée à l'intérieur qu'à l'extérieur. Explique pourquoi le dioxygène quitte la feuille.",
      hint: "La diffusion déplace les particules de là où elles sont nombreuses vers là où elles sont moins nombreuses.",
      answer:
        "La photosynthèse produit du dioxygène plus vite que la respiration ne l'utilise. La concentration à l'intérieur de la feuille est donc plus élevée qu'à l'extérieur, et le dioxygène diffuse vers l'extérieur dans le sens du gradient.",
      feedback: {
        correct:
          "Tu as combiné les deux débits avec le sens de la diffusion, ce qui donne l'explication complète.",
        incorrect:
          "La feuille ne pousse pas le dioxygène vers l'extérieur. Nomme le processus qui le déplace et le gradient qui le guide.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explique pourquoi l'échange gazeux net d'une feuille change entre le jour et la nuit.",
      modelAnswer:
        "La respiration se déroule en continu dans toutes les cellules vivantes : elle libère du dioxyde de carbone et absorbe du dioxygène. La photosynthèse ne se déroule qu'à la lumière : elle absorbe du dioxyde de carbone et libère du dioxygène. Le jour, la photosynthèse est généralement plus rapide que la respiration, donc l'échange net est une absorption de dioxyde de carbone et un rejet de dioxygène. La nuit, la photosynthèse s'arrête tandis que la respiration continue, donc l'échange net s'inverse.",
      marking: [
        "Indique que la respiration se déroule tout le temps et la photosynthèse seulement à la lumière.",
        "Donne correctement le sens des gaz pour chaque processus.",
        "Explique l'échange net comme la différence entre deux débits, et non comme un interrupteur entre deux processus.",
        "Applique le raisonnement au jour et à la nuit.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un élève affirme qu'une plante placée dans un récipient fermé et éclairé finira par arrêter la photosynthèse parce qu'elle aura utilisé tout le dioxyde de carbone. Explique ce qui va réellement se passer. Dis pourquoi l'affirmation n'est que partiellement vraie.",
      modelAnswer:
        "La photosynthèse va ralentir à mesure que la concentration en dioxyde de carbone baisse, car le dioxyde de carbone devient le facteur limitant. La plante respire aussi et libère du dioxyde de carbone : une petite concentration reste donc dans le récipient fermé. La photosynthèse continue alors au même débit que la respiration, ce qui est le point de compensation, et il n'y a plus d'échange net de dioxyde de carbone ni de dioxygène. L'affirmation a raison de dire que le dioxyde de carbone devient limitant, mais tort de dire que la photosynthèse s'arrête complètement.",
      marking: [
        "Identifie le dioxyde de carbone comme le facteur qui devient limitant.",
        "Indique que la respiration continue et libère du dioxyde de carbone.",
        "Conclut que le débit baisse vers une valeur faible au lieu de s'arrêter brutalement.",
      ],
    },
    {
      id: "a3",
      kind: "gap-fill",
      prompt:
        "Complète le résumé de la photosynthèse. Chaque trou est noté comme une réponse entière, et la banque de mots contient plus de mots que de trous.",
      modelAnswer:
        "Le dioxyde de carbone entre par les stomates et l'eau arrive par le xylème. Dans le chloroplaste, la chlorophylle absorbe l'énergie lumineuse. Les produits sont le glucose, que la plante utilise pour la respiration ou stocke sous forme d'amidon, et le dioxygène, qui quitte la feuille par diffusion.",
      marking: [
        "Nomme le dioxyde de carbone comme gaz absorbé.",
        "Nomme l'eau comme autre réactif.",
        "Nomme le chloroplaste comme organite.",
        "Nomme le glucose comme produit glucidique.",
        "Nomme le dioxygène comme gaz libéré.",
      ],
      gaps: {
        template:
          "La photosynthèse absorbe [[g1]] de l'air et [[g2]] du sol. Elle se déroule dans le [[g3]], où la chlorophylle absorbe la lumière. La plante fabrique du [[g4]] et libère du [[g5]].",
        wordBank: ["dioxyde de carbone", "eau", "chloroplaste", "glucose", "dioxygène", "azote", "mitochondrie"],
        gaps: [
          { id: "g1", label: "Gaz absorbé dans l'air", accepted: ["carbon dioxide", "CO2", "carbon dioxide gas", "dioxyde de carbone", "CO₂", "gaz carbonique"] },
          { id: "g2", label: "Réactif absorbé dans le sol", accepted: ["water", "H2O", "eau", "H₂O"] },
          { id: "g3", label: "Organite où se déroule la photosynthèse", accepted: ["chloroplast", "chloroplasts", "chloroplaste", "chloroplastes"] },
          { id: "g4", label: "Produit glucidique", accepted: ["glucose", "sugar", "glucose", "sucre"] },
          { id: "g5", label: "Gaz libéré", accepted: ["oxygen", "O2", "oxygen gas", "dioxygène", "O₂", "oxygène"] },
        ],
      },
    },
    {
      id: "a4",
      kind: "matching",
      prompt:
        "Associe chaque structure ou substance à sa fonction dans la photosynthèse.",
      modelAnswer:
        "La chlorophylle absorbe l'énergie lumineuse ; les stomates laissent entrer le dioxyde de carbone ; le chloroplaste est l'organite qui contient la chlorophylle ; le xylème transporte l'eau vers la feuille ; et le glucose est le produit glucidique utilisé pour la respiration ou stocké sous forme d'amidon.",
      marking: [
        "Associe la chlorophylle à l'absorption de la lumière.",
        "Associe les stomates aux échanges gazeux.",
        "Associe le chloroplaste au lieu de la photosynthèse.",
        "Associe le xylème au transport de l'eau.",
        "Associe le glucose au produit glucidique.",
      ],
      matching: {
        leftHeading: "Structure ou substance",
        rightHeading: "Fonction dans la photosynthèse",
        left: [
          { id: "m1", text: "Chlorophylle" },
          { id: "m2", text: "Stomates" },
          { id: "m3", text: "Chloroplaste" },
          { id: "m4", text: "Xylème" },
          { id: "m5", text: "Glucose" },
        ],
        right: [
          { id: "r1", text: "Absorbe l'énergie lumineuse" },
          { id: "r2", text: "Laisse entrer le dioxyde de carbone dans la feuille" },
          { id: "r3", text: "L'organite où se déroule la photosynthèse" },
          { id: "r4", text: "Transporte l'eau vers la feuille" },
          { id: "r5", text: "Le produit glucidique utilisé pour la respiration ou stocké sous forme d'amidon" },
        ],
        pairs: { m1: "r1", m2: "r2", m3: "r3", m4: "r4", m5: "r5" },
      },
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "Un graphique du débit en fonction de l'intensité lumineuse monte fortement à faible lumière, puis devient plat à 12 mm³ de dioxygène par minute au-delà de 20 unités arbitraires de lumière. Indique quel facteur limite le débit au-delà de 20 unités. Explique pourquoi plus de lumière ne l'augmente pas.",
      modelAnswer:
        "Au-delà de 20 unités, la lumière n'est plus le facteur limitant ; le plateau est fixé par un autre facteur, comme la concentration en dioxyde de carbone ou la température. Les réactions qui captent la lumière fournissent déjà autant que les réactions qui utilisent leurs produits peuvent en traiter, donc une lumière supplémentaire ne peut pas augmenter le débit global. On lit le graphique en regardant la partie plate : la variable de l'axe horizontal a cessé d'être le goulot d'étranglement.",
      marking: [
        "Lit le plateau comme le moment où la lumière ne limite plus le débit.",
        "Nomme un autre facteur limitant, comme la concentration en dioxyde de carbone ou la température.",
        "Explique que l'autre facteur est saturé ou manque, donc que plus de lumière ne peut pas augmenter le débit.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un lac est devenu trouble à cause de la croissance d'algues près de la surface. Les plantes qui vivent au fond, plusieurs mètres plus bas, meurent. Utilise les facteurs limitants pour expliquer pourquoi les plantes meurent. Propose une raison pour laquelle ajouter des nutriments pourrait aggraver la situation.",
      whyItTransfers:
        "Le cadre est un écosystème et non une feuille, et la chaîne causale passe par la pénétration de la lumière, la photosynthèse au fond du lac et la concurrence à la surface. L'élève doit appliquer le même raisonnement sur les facteurs limitants sans graphique ni schéma étiqueté.",
      answer:
        "Les algues absorbent la lumière près de la surface, donc moins de lumière atteint le fond et la lumière devient le facteur limitant pour les plantes immergées, qui font trop peu de photosynthèse pour survivre. Ajouter des nutriments nourrit encore les algues, rend l'eau plus trouble et réduit encore la pénétration de la lumière.",
      marking: [
        "Identifie la lumière comme facteur limitant pour les plantes immergées.",
        "Relie la réduction de lumière à un débit de photosynthèse plus faible et à la mort des plantes.",
        "Explique que les nutriments supplémentaires augmentent la croissance des algues et réduisent encore la pénétration de la lumière.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Nomme les réactifs et les produits de la photosynthèse, ainsi que l'organite où elle se déroule.",
      answer:
        "Réactifs : dioxyde de carbone et eau ; produits : glucose et dioxygène ; dans le chloroplaste.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Pourquoi augmenter la température d'une plante qui fait la photosynthèse accroît-il le débit jusqu'à un certain point, puis le fait-il chuter fortement ?",
      answer:
        "Une température plus élevée accélère les réactions contrôlées par les enzymes jusqu'à un optimum ; au-delà, les enzymes se dénaturent et le débit chute.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Une plante est gardée dans l'obscurité pendant deux jours. Explique pourquoi ses feuilles produisent encore du dioxyde de carbone.",
      answer:
        "La respiration continue dans toutes les cellules vivantes, quelle que soit la lumière, et libère du dioxyde de carbone, tandis que la photosynthèse s'est arrêtée.",
      when: "month-later",
    },
  ],

  summary: [
    "La photosynthèse utilise l'énergie lumineuse. Elle fabrique du glucose à partir du dioxyde de carbone et de l'eau dans le chloroplaste.",
    "Le facteur le plus lent fixe le débit. Un plateau signifie qu'un autre facteur est limitant.",
    "Les plantes respirent tout le temps. Les échanges gazeux sont le bilan de deux débits.",
    "La structure sert la fonction. Les chloroplastes, les stomates et les espaces d'air rendent le processus efficace.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Le schéma du processus est décrit comme une liste ordonnée d'étapes avec le moteur de chaque étape, et le graphique est donné sous forme de tableau de valeurs à côté de sa description.",
    },
    {
      need: "colour-vision",
      alternative:
        "Les cas clair et sombre du graphique sont distingués par le style de trait et des étiquettes, pas par la couleur.",
    },
    {
      need: "dyslexia",
      alternative:
        "Les deux processus sont présentés dans un tableau à deux colonnes, pour que les cas du jour et de la nuit se lisent côte à côte au lieu d'être extraits d'un texte.",
    },
    {
      need: "low-vision",
      alternative:
        "Tous les schémas peuvent être agrandis, et chaque étiquette est disponible en texte à la même taille que le corps du texte.",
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
      sourceId: "gcse-biology-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Périmètre cité d'après le contenu officiel publié de biologie du GCSE pour la bioénergétique.",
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
