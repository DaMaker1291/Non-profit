import type { AuthoredLesson } from "../../../lesson-contract";

// Version française provisoire — Batch 43. Aucun enseignant francophone natif
// n'a encore relu cette leçon. Les termes suivent les programmes français et
// les usages scolaires francophones ; les variantes sont signalées une fois.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "cells",
  version: "1.0.0",
  subject: "biology",
  curriculum: {
    reference: "Programme de biologie du GCSE, biologie cellulaire : structure de la cellule, cellules spécialisées et surface",
    level: "De la 3e au GCSE",
    note: "Périmètre cité d'après le contenu officiel publié ; aucun texte de programme n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Nommer les structures communes aux cellules animales. Dire ce que chacune fait pour la cellule. Ne pas se contenter de l'étiqueter.",
      evidence:
        "L'élève décrit la membrane comme la frontière qui contrôle les entrées et les sorties, le cytoplasme comme le lieu des réactions, le noyau comme le réservoir du matériel génétique et les mitochondries comme le lieu où l'énergie est libérée à partir du glucose.",
    },
    {
      statement:
        "Expliquer comment la forme d'une cellule spécialisée l'aide à remplir une fonction.",
      evidence:
        "Pour une cellule pilifère, l'élève relie le long prolongement à une plus grande surface, donc à une absorption plus rapide de l'eau et des ions minéraux.",
    },
    {
      statement:
        "Expliquer pourquoi la plupart des cellules sont petites. Utiliser le lien entre surface et volume.",
      evidence:
        "L'élève dit qu'en grandissant, le volume d'une cellule augmente plus vite que sa surface : la membrane ne peut alors plus fournir assez de dioxygène ni évacuer assez de déchets pour toute la cellule.",
    },
  ],

  priorKnowledge: {
    conceptIds: [],
    check: [
      {
        id: "d1",
        question: "Quelle est la plus petite unité dont un être vivant est fait ?",
        answer:
          "La cellule. Certains êtres vivants ne sont qu'une seule cellule. Tout être vivant plus grand est construit à partir de nombreuses cellules qui travaillent ensemble.",
        targets: ["cells"],
      },
      {
        id: "d2",
        question:
          "Une maison a des murs, des pièces et un système de chauffage. Quelle partie d'une cellule ressemble au mur ? Quelle partie ressemble au chauffage ?",
        answer:
          "La membrane plasmique ressemble au mur. Elle sépare l'intérieur de l'extérieur. Les mitochondries ressemblent au chauffage. Elles libèrent de l'énergie.",
        targets: ["cells"],
      },
    ],
  },

  introduction: {
    hook:
      "Casse la surface de ta peau. La coupure se referme en quelques jours. Rien n'est ajouté de l'extérieur. Les cellules au bord de la coupure se divisent et remplissent l'espace. Une cellule peut faire cela parce qu'elle est un atelier qui peut se copier. Une coupure sur une tige de plante guérit de la même façon. Une éraflure sur une écaille de poisson aussi, et une blessure dans une feuille.",
    why:
      "Une cellule est la plus petite unité capable d'accomplir tous les processus de la vie. Elle prélève de la matière. Elle libère de l'énergie. Elle construit des molécules. Elle copie ses propres instructions. Presque toutes les questions de biologie demandent ce que fait une cellule. C'est pourquoi les parties qu'elle contient comptent. Une liste de noms n'est pas une explication. Chaque partie existe à cause d'une fonction. La forme d'une cellule est la preuve de la fonction qu'elle remplit.",
  },

  explanation: [
    {
      heading: "Une cellule est une frontière autour d'un atelier chimique",
      paragraphs: [
        "Chaque cellule est entourée d'une membrane. Une membrane est une fine couche. Elle sépare l'intérieur de l'extérieur. Elle contrôle aussi ce qui la traverse. Ce contrôle est l'essentiel. Un simple mur ne laisserait rien entrer ni sortir. La cellule ne pourrait pas prélever de glucose ni de dioxygène. Elle ne pourrait pas évacuer les déchets qu'elle produit. À l'intérieur de la membrane se trouve le cytoplasme. C'est une solution aqueuse. La plupart des réactions de la cellule s'y déroulent. Le cytoplasme contient aussi le matériel génétique. Ce matériel porte les instructions pour construire et faire fonctionner la cellule. Chaque partie d'une cellule qui a sa propre fonction s'appelle un organite.",
        "Les cellules animales gardent leur matériel génétique dans un noyau. Elles contiennent aussi des mitochondries. Ce sont les lieux où l'énergie est libérée à partir du glucose. Cette libération se produit pendant la respiration. Les cellules végétales ont les mêmes parties de base. Elles en ajoutent trois. Chaque ajout répond à un problème que la plante rencontre. Un animal ne rencontre pas ce problème. Une plante ne peut pas se déplacer pour trouver la lumière ou l'eau. Elle ne peut pas utiliser un squelette pour se tenir debout.",
      ],
    },
    {
      heading: "Les cellules végétales ajoutent trois structures, chacune pour une raison",
      paragraphs: [
        "Une cellule végétale possède une paroi cellulaire à l'extérieur de sa membrane. La paroi est faite de cellulose. La cellulose est un matériau solide. Cette solidité permet à la plante de se tenir debout sans os. La membrane est toujours là, à l'intérieur de la paroi. Elle contrôle toujours les entrées. Une cellule végétale n'est donc pas simplement une boîte. Quand une cellule végétale absorbe de l'eau, la vacuole gonfle. Elle pousse la membrane contre la paroi. Cette pression garde une tige souple ferme au lieu de la laisser s'affaisser.",
        "Les chloroplastes contiennent de la chlorophylle. La chlorophylle est un pigment vert. Elle capte la lumière. La plante fabrique alors du glucose à partir du dioxyde de carbone et de l'eau. Une cellule de racine n'a pas de chloroplastes. Aucune lumière ne l'atteint sous terre. C'est pourquoi la plante dépend de ses feuilles pour le sucre. La vacuole permanente stocke l'eau et les substances dissoutes. Elle reste dans la cellule, contrairement à une petite goutte temporaire. Chacune de ces structures est la preuve de la façon dont une plante vit.",
      ],
    },
    {
      heading: "La spécialisation, c'est une forme au service d'une fonction",
      paragraphs: [
        "La plupart des cellules d'un grand organisme sont spécialisées. Cela signifie que leur forme et leurs parties conviennent à une tâche. Un globule rouge a un creux de chaque côté. Cette forme s'appelle biconcave. Elle donne à la cellule une grande surface pour son volume. La cellule peut donc absorber et libérer le dioxygène rapidement. La cellule perd aussi son noyau en mûrissant. Cela laisse plus de place à l'hémoglobine. L'hémoglobine est le pigment qui transporte le dioxygène. Sans noyau, la cellule ne peut ni se diviser ni se réparer. Elle vit environ quatre mois.",
        "Une cellule pilifère possède un long prolongement fin dans le sol. Ce prolongement augmente la surface de la cellule. L'eau et les ions minéraux peuvent alors traverser la membrane plus vite. Un spermatozoïde possède un flagelle pour se déplacer. Il possède aussi de nombreuses mitochondries. Ces mitochondries libèrent l'énergie nécessaire au mouvement. Une cellule nerveuse est longue. Une seule cellule peut transporter un signal très loin. Dans chaque cas, la forme n'est pas une décoration. C'est la forme physique de la fonction. Les ions minéraux peuvent aussi être absorbés par transport actif. Le transport actif est un déplacement qui utilise de l'énergie, et non la diffusion. Il peut pousser une substance contre un gradient. Un gradient est une différence de concentration.",
      ],
    },
    {
      heading: "Pourquoi les cellules restent petites",
      paragraphs: [
        "Quand une cellule grandit, son volume augmente beaucoup plus vite que sa surface. Le volume augmente avec le cube d'une longueur. La surface augmente avec le carré d'une longueur. Une cellule dont la largeur double a huit fois son volume. Elle n'a que quatre fois sa membrane. Le dioxygène et le glucose entrent par la membrane. Les déchets sortent par le même chemin. Une grande cellule ne peut pas approvisionner son intérieur assez vite. Une meilleure membrane n'y changerait rien.",
        "Un grand organisme est donc construit à partir de nombreuses petites cellules. Quelques cellules énormes ne fonctionneraient pas. Les cellules qui ont besoin d'un échange rapide sont façonnées pour ajouter de la surface. Elles sont aplaties, allongées ou plissées. Une cellule pilifère est petite, mais elle possède un long prolongement. Elle gagne de la surface sans gagner beaucoup de volume. La paroi de l'intestin grêle fonctionne de la même façon. Elle possède des projections en forme de doigts au lieu d'un tube lisse.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "biology.structure-function",
      body:
        "Une cellule animale possède une membrane qui contrôle les entrées et les sorties. Le cytoplasme est le lieu des réactions. Le noyau contient les instructions génétiques. Les mitochondries libèrent l'énergie du glucose. Les ribosomes assemblent les protéines. Chaque partie a une fonction plutôt qu'un simple nom, pour que la liste ait un sens.",
      notation: "membrane · cytoplasme · noyau · mitochondries · ribosomes",
      caption:
        "La membrane est la frontière. Ce n'est pas le mur d'une pièce, car elle choisit ce qui la traverse. Une cellule qui perdrait ce contrôle se remplirait de ce qui l'entoure. Elle perdrait aussi les substances dont elle a besoin.",
    },
    {
      id: "r2",
      kind: "biology.process",
      body:
        "Le dioxygène entre dans une cellule parce que sa concentration est plus élevée à l'extérieur qu'à l'intérieur. Il diffuse donc dans le sens du gradient. Le dioxyde de carbone sort pour la même raison, en sens inverse. La respiration le rend plus abondant qu'il n'est utilisé.",
      notation: "dioxygène : fort dehors → faible dedans · dioxyde de carbone : fort dedans → faible dehors",
      caption:
        "La diffusion a besoin d'une différence de concentration. Elle a aussi besoin d'un trajet court. Une cellule aplatie garde les deux. C'est pourquoi la forme d'un globule rouge fait partie de sa fonction. Ce n'est pas un hasard du dessin.",
    },
    {
      id: "r3",
      kind: "biology.structure-function",
      body:
        "Une cellule pilifère est longue et fine. Cette forme donne une grande surface en contact avec le sol. Cette grande surface permet à l'eau et aux ions minéraux de traverser plus vite. Une cellule courte et ronde du même volume ne pourrait pas y parvenir.",
      notation: "long prolongement → grande surface → absorption plus rapide",
      caption:
        "Le prolongement ajoute peu au volume de la cellule. Presque tout le gain est donc en surface. Un radiateur fait le même compromis. Il est construit avec des ailettes pour la même raison.",
    },
    {
      id: "r4",
      kind: "biology.structure-function",
      body:
        "Une cellule végétale possède une paroi de cellulose à l'extérieur de sa membrane. La paroi résiste à la tension. Cette solidité permet à la cellule de garder sa forme. Elle permet aussi à la plante de se tenir debout sans squelette. La vacuole presse la membrane contre la paroi, donc le tissu reste ferme.",
      notation: "paroi cellulaire : cellulose · vacuole : réserve d'eau et turgescence",
      caption:
        "Une plante qui a perdu de l'eau se flétrit. Ses vacuoles ont rétréci. La membrane n'est plus pressée contre la paroi. La paroi est toujours là. C'est pourquoi la plante ne s'effondre pas complètement.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Une cellule pilifère possède un long prolongement fin dans le sol. Explique comment cette forme aide la plante à absorber l'eau et les ions minéraux.",
      steps: [
        {
          move:
            "Nomme d'abord la fonction de la cellule. Elle absorbe l'eau et les ions minéraux du sol.",
          why:
            "La forme ne signifie rien sans la fonction. Sans la fonction, le prolongement n'est qu'un détail à mémoriser.",
        },
        {
          move:
            "Relie le prolongement à la surface. La forme longue et fine donne une grande surface de membrane en contact avec le sol.",
          why:
            "L'absorption se fait à travers la membrane. Le débit dépend donc de la quantité de membrane exposée. Un prolongement plus long expose plus de membrane pour presque le même volume.",
        },
        {
          move:
            "Relie la surface au débit. Plus de surface signifie plus d'eau et d'ions qui traversent chaque seconde.",
          why:
            "La diffusion et le transport actif dépendent tous deux de la surface disponible. La forme ne change ni le sol ni le besoin de la plante. Elle change la vitesse à laquelle la matière peut traverser.",
        },
      ],
      answer:
        "Le long prolongement donne à la cellule une grande surface en contact avec le sol. L'eau et les ions minéraux peuvent donc traverser la membrane plus vite. Une cellule courte et ronde ne pourrait pas le faire.",
    },
    {
      id: "w2",
      prompt:
        "Un globule rouge n'a pas de noyau. Un élève dit que cela signifie que ce n'est pas une cellule vivante. Évalue l'affirmation de l'élève.",
      steps: [
        {
          move:
            "Dis ce que fait normalement le noyau. Il contient les instructions génétiques et contrôle la cellule.",
          why:
            "L'affirmation dépend de la fonction du noyau. Une cellule qui n'en a pas a perdu quelque chose d'important. L'affirmation n'est donc pas absurde.",
        },
        {
          move:
            "Explique ce que la cellule gagne. Elle a plus de place pour l'hémoglobine, donc chaque cellule transporte plus de dioxygène.",
          why:
            "La perte est un compromis, pas un échec. Une cellule remplie d'hémoglobine transporte plus de dioxygène par cellule. C'est la fonction pour laquelle la cellule existe.",
        },
        {
          move:
            "Conclus que c'est toujours une cellule vivante, mais une cellule spécialisée qui ne peut pas se diviser.",
          why:
            "Elle continue la respiration et d'autres réactions. Elle est donc vivante selon le même critère que les autres cellules. Elle ne peut ni se réparer ni se diviser. C'est pourquoi le corps en fabrique de nouvelles à partir de cellules souches. Une cellule souche n'est pas spécialisée. Elle peut se diviser et devenir un autre type de cellule.",
        },
      ],
      answer:
        "L'affirmation est fausse. La cellule est vivante, car elle continue des réactions comme la respiration. Mais elle a perdu son noyau en échange de plus d'hémoglobine. Elle ne peut donc pas se diviser, et elle ne dure qu'environ quatre mois.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Une cellule végétale a une paroi cellulaire à la place d'une membrane.",
      whyItFails:
        "La paroi se trouve à l'extérieur de la membrane. Elle ne la remplace pas. La membrane est toujours là, et elle contrôle toujours les entrées et les sorties. Une cellule qui n'aurait qu'une paroi serait une boîte ouverte. La paroi donne la solidité. La membrane donne le contrôle.",
      correction:
        "Dessine la paroi comme une couche extérieure. Dessine la membrane comme une couche intérieure séparée. Demande ensuite ce que fait chacune. La solidité et la sélection sont deux fonctions différentes : une cellule végétale a besoin des deux.",
      contrast: {
        wrong: "la paroi est l'enveloppe extérieure, donc la membrane est inutile",
        right: "la paroi est à l'extérieur de la membrane ; la membrane contrôle toujours ce qui traverse",
      },
    },
    {
      id: "m2",
      belief: "Les globules rouges n'ont pas de noyau parce que ce sont des cellules simples.",
      whyItFails:
        "Ils commencent avec un noyau et le perdent en mûrissant. Cette perte est une spécialisation, car elle fait de la place à l'hémoglobine. Ce n'est pas le signe d'une cellule primitive. Une cellule qui n'aurait jamais eu de noyau ne pourrait pas conserver les instructions pour fabriquer l'hémoglobine.",
      correction:
        "Décris le développement de la cellule. Une cellule souche se divise et se remplit d'hémoglobine. Puis elle perd son noyau. La cellule mature est spécialisée, pas simple.",
      contrast: {
        wrong: "pas de noyau signifie une cellule simple et primitive",
        right: "le noyau est perdu pendant la maturation pour que la cellule transporte plus de dioxygène",
      },
    },
    {
      id: "m3",
      belief: "Une cellule plus grande est meilleure parce qu'elle a plus de place pour ses réactions.",
      whyItFails:
        "Une cellule plus grande a effectivement plus de volume. Mais sa surface augmente plus lentement que son volume. Le dioxygène et les déchets traversent la membrane. L'intérieur d'une grande cellule est donc approvisionné plus lentement, pas plus vite. La taille est un compromis entre la place et les échanges.",
      correction:
        "Compare la surface au volume quand la cellule grandit. Si l'échange est la limite, la cellule doit rester petite. Ou elle doit changer de forme pour ajouter de la surface, pas du volume.",
      contrast: {
        wrong: "cellule plus grande, plus de place, donc elle fonctionne mieux",
        right: "cellule plus grande, moins de surface par unité de volume, donc l'échange devient limitant",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Un spermatozoïde possède de nombreuses mitochondries dans la partie située juste derrière sa tête. Explique pourquoi c'est utile.",
      hint:
        "Que libère une mitochondrie, et de quoi le flagelle du spermatozoïde a-t-il besoin pour bouger ?",
      answer:
        "Les mitochondries libèrent l'énergie du glucose pendant la respiration, et le flagelle a besoin d'énergie pour déplacer le spermatozoïde vers l'ovule. De nombreuses mitochondries fournissent donc cette énergie près de l'endroit où elle est utilisée.",
      feedback: {
        correct:
          "Tu as relié la structure au besoin d'énergie du mouvement, ce qui est le raisonnement attendu par cette question.",
        incorrect:
          "Les mitochondries ne stockent pas le matériel génétique du spermatozoïde. Nomme le processus qui libère l'énergie et la partie de la cellule qui l'utilise.",
      },
    },
    {
      id: "p2",
      prompt:
        "Une cellule dans un étang mesure 1 mm de diamètre, beaucoup plus qu'une cellule typique. Explique un problème que cela crée pour la cellule.",
      hint:
        "Compare la surface de la cellule à son volume, et pense à la façon dont le dioxygène atteint l'intérieur.",
      answer:
        "Son volume est grand par rapport à sa surface. Le dioxygène qui diffuse par la membrane ne peut donc pas atteindre l'intérieur assez vite pour approvisionner toute la cellule, et les déchets ne peuvent pas sortir assez vite.",
      feedback: {
        correct:
          "Tu as utilisé la relation surface-volume au lieu de dire simplement que la cellule est trop grande.",
        incorrect:
          "Être grande n'est pas un problème en soi. Le problème est le rapport entre la surface et le volume, et son effet sur la diffusion.",
      },
    },
    {
      id: "p3",
      prompt:
        "Une plante est privée d'eau et sa tige s'affaisse. Explique ce qui s'est passé dans les cellules de la tige.",
      hint: "Qu'est-ce qui presse normalement la membrane contre la paroi cellulaire ?",
      answer:
        "Les vacuoles ont perdu de l'eau et ont rétréci. Elles ne pressent donc plus la membrane contre la paroi. Sans cette pression, les cellules perdent leur fermeté et la tige s'affaisse.",
      feedback: {
        correct:
          "Tu as relié la perte d'eau à la vacuole, à la pression sur la paroi et à la forme de la plante.",
        incorrect:
          "La paroi cellulaire n'a pas disparu. Pense à ce qui remplit la vacuole et à l'effet de cette pression interne sur la cellule.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explique pourquoi un spermatozoïde a besoin de nombreuses mitochondries et d'un flagelle. Explique ensuite pourquoi un globule rouge n'a besoin ni de l'un ni de l'autre.",
      modelAnswer:
        "Les deux cellules sont spécialisées pour une fonction différente, donc leurs structures diffèrent. Un spermatozoïde doit atteindre l'ovule. Il possède un flagelle pour se déplacer. Il possède aussi de nombreuses mitochondries pour libérer l'énergie nécessaire au mouvement. Un globule rouge doit transporter le dioxygène. Sa forme biconcave lui donne une grande surface. Il perd son noyau pour faire de la place à l'hémoglobine. Il n'a pas besoin de se déplacer ni de se diviser. Un flagelle et de nombreuses mitochondries prendraient donc de la place mieux utilisée par l'hémoglobine.",
      marking: [
        "Indique que les deux cellules sont spécialisées pour des fonctions différentes.",
        "Relie le flagelle du spermatozoïde au mouvement et ses mitochondries à la libération d'énergie.",
        "Relie la forme du globule rouge à la surface et l'absence de noyau à la capacité en hémoglobine.",
        "Explique la différence comme un compromis entre deux fonctions, et non comme la supériorité d'une cellule.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Une cellule de feuille et une cellule de racine viennent de la même plante. Explique une différence entre elles et dis pourquoi elle existe.",
      modelAnswer:
        "Une cellule de feuille contient des chloroplastes. Une cellule de racine n'en contient pas. La lumière atteint la feuille mais pas le sol. Seule la feuille peut donc faire la photosynthèse.",
      marking: [
        "Nomme une différence réelle, comme les chloroplastes ou l'absence de lumière sous terre.",
        "Explique la différence par la fonction de la cellule et son environnement.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Quel organite libère l'énergie du glucose dans une cellule animale ?",
      modelAnswer: "La mitochondrie.",
      marking: [
        "Nomme la mitochondrie.",
        "La distingue du noyau, qui stocke les instructions au lieu de libérer de l'énergie.",
      ],
      check: {
        accepted: [
          "mitochondrion", "mitochondria", "the mitochondrion", "the mitochondria",
          "mitochondrie", "les mitochondries", "la mitochondrie",
        ],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Une cellule sphérique double de diamètre. Sa surface devient quatre fois plus grande, mais son volume devient huit fois plus grand. Explique pourquoi la diffusion seule ne suffit alors plus pour le dioxygène et les déchets.",
      modelAnswer:
        "La diffusion fait entrer le dioxygène et sortir les déchets à travers la membrane. Le débit dépend donc de la surface disponible. Le besoin de dioxygène de la cellule dépend de son volume. Chaque partie du cytoplasme respire. Quand le diamètre double, la surface est multipliée par quatre. Le volume est multiplié par huit. Il y a donc seulement deux fois moins de membrane par unité de volume. La membrane ne peut plus fournir assez de dioxygène. Elle ne peut pas non plus évacuer les déchets assez vite. La diffusion seule ne suffit donc plus. La cellule doit rester petite, ou devenir aplatie ou plissée.",
      marking: [
        "Indique que la surface devient quatre fois plus grande tandis que le volume devient huit fois plus grand.",
        "Relie la surface au débit des échanges et le volume au besoin en dioxygène et à la production de déchets.",
        "Conclut que le rapport surface-volume est divisé par deux, donc que la diffusion seule ne peut pas servir toute la cellule.",
        "Utilise cette idée pour expliquer pourquoi la plupart des cellules restent petites ou ont une forme aplatie ou plissée.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un organisme unicellulaire vit dans un étang et est beaucoup plus grand qu'une cellule typique. Il a une forme aplatie, en plaque, et de nombreuses petites vacuoles contractiles qui pompent l'eau vers l'extérieur. Explique comment sa forme et ses vacuoles l'aident à survivre. Utilise la surface et le volume dans ta réponse.",
      whyItTransfers:
        "L'organisme n'est pas une cellule d'un schéma de manuel, et aucune structure n'est étiquetée pour l'élève. Le même raisonnement sur la surface doit être appliqué à une forme inconnue et à un problème, l'équilibre de l'eau, que la leçon n'a pas nommé.",
      answer:
        "Une forme aplatie donne une plus grande surface pour son volume. Le dioxygène peut donc entrer et les déchets sortir assez vite pour une grande cellule. Les vacuoles contractiles pompent l'excès d'eau qui entre par osmose, car un organisme d'eau douce absorbe de l'eau en continu et gonflerait puis éclaterait autrement.",
      marking: [
        "Relie la forme aplatie à un rapport surface-volume plus grand et à des échanges plus rapides.",
        "Explique que l'eau entre par osmose depuis l'étang.",
        "Explique que les vacuoles évacuent l'excès d'eau et empêchent la cellule d'éclater.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Nomme trois structures présentes dans une cellule végétale mais pas dans une cellule animale.",
      answer: "La paroi cellulaire, les chloroplastes et une vacuole permanente.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Pourquoi une cellule pilifère n'a-t-elle pas de chloroplastes ?",
      answer:
        "Les chloroplastes absorbent la lumière pour la photosynthèse, et aucune lumière n'atteint une racine sous terre. La cellule n'en a donc pas besoin.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Explique pourquoi une cellule qui devient trop grande ne peut pas compter sur la diffusion seule.",
      answer:
        "Son volume augmente plus vite que sa surface. La membrane ne peut donc pas fournir assez de dioxygène ni évacuer assez de déchets pour toute la cellule.",
      when: "month-later",
    },
  ],

  summary: [
    "Une cellule est une unité entourée d'une membrane. Les réactions de la vie s'y déroulent. Chaque structure existe à cause d'une fonction.",
    "Les cellules végétales ajoutent une paroi de cellulose, des chloroplastes et une vacuole permanente. Chacune répond à un problème que la plante rencontre.",
    "Une cellule spécialisée est façonnée pour une fonction. Sa forme est la preuve de cette fonction.",
    "Les cellules restent petites. La surface augmente plus lentement que le volume, ce qui limite les échanges.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque schéma de cellule est décrit comme une liste de structures avec leur fonction et leur position, pour que la description porte l'enseignement et pas seulement les étiquettes.",
    },
    {
      need: "colour-vision",
      alternative:
        "Les structures de chaque schéma sont étiquetées par leur nom en plus d'être colorées, donc aucune partie ne dépend de la couleur seule.",
    },
    {
      need: "dyslexia",
      alternative:
        "Chaque structure est présentée selon le même schéma en trois parties — nom, fonction, raison d'être — pour rendre la lecture prévisible.",
    },
    {
      need: "motor",
      alternative:
        "La leçon demande de saisir ou de sélectionner, pas de glisser ; les schémas sont lisibles sans interaction.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Écrit pour OpenMind.",
      reproduction: "none",
      note:
        "Toutes les explications, tous les exemples, tous les exercices et toutes les évaluations de cette leçon sont originaux et appartiennent à OpenMind.",
    },
    {
      sourceId: "gcse-biology-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Périmètre cité d'après le contenu officiel publié de biologie du GCSE pour la biologie cellulaire.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-07",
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
