import type { AuthoredLesson } from "../../../lesson-contract";

// French draft of the fractions lesson. Machine draft; no native French teacher
// has reviewed it. Terms follow the French programme: fraction, numérateur,
// dénominateur, fraction égale, fraction irréductible.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "fractions",
  version: "1.1.1",
  subject: "maths",
  curriculum: {
    reference: "Programme de mathématiques, nombre : fractions",
    level: "Cycle 3 à cycle 4",
    note: "Objectif rédigé à partir du contenu officiel de la discipline ; aucun texte du programme n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Décider laquelle de deux fractions est la plus grande. Dire pourquoi, en utilisant la taille des morceaux.",
      evidence:
        "Devant trois huitièmes et deux cinquièmes, l'élève écrit que trois huitièmes est plus petit parce que quinze quarantièmes est inférieur à seize quarantièmes — ou compare chaque fraction à un demi — et non parce que huit est plus grand que quatre.",
    },
    {
      statement: "Écrire une fraction égale. Dire pourquoi sa valeur ne change pas.",
      evidence:
        "L'élève obtient quinze vingtièmes pour trois quarts et dit que multiplier le haut et le bas par le même nombre renomme les morceaux sans changer la quantité.",
    },
    {
      statement:
        "Placer une fraction sur une droite graduée de zéro à un. Lire sa place comme sa taille.",
      evidence:
        "L'élève place cinq huitièmes à droite d'un demi et à gauche de un, et explique pourquoi elle est plus proche d'un demi que de un.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["division", "multiplication"],
    check: [
      {
        id: "d1",
        question:
          "Une tablette de chocolat est coupée en quatre morceaux égaux et tu en manges un. Une deuxième tablette identique est coupée en huit morceaux égaux et tu en manges un. Quel morceau était le plus gros, et pourquoi ?",
        answer:
          "Le quart. Couper la même tablette en plus de morceaux rend chaque morceau plus petit : un huitième est la moitié d'un quart.",
        targets: ["division"],
      },
      {
        id: "d2",
        question: "Que signifie douze divisé par trois, en mots ?",
        answer:
          "Soit combien de groupes de trois tiennent dans douze, soit la taille de chaque part quand on partage douze en trois parts égales. Les deux réponses sont quatre.",
        targets: ["division"],
      },
      {
        id: "d3",
        question: "Combien font 3 × 4, et combien font 2 × 4 ?",
        answer:
          "12 et 8. Multiplier le numérateur et le dénominateur par le même nombre est la façon de fabriquer une fraction égale. Si ces faits ne sont pas solides, construis-les avec des groupes égaux avant de continuer.",
        targets: ["multiplication"],
      },
    ],
  },

  introduction: {
    hook:
      "Deux amis commandent une pizza de même taille. L'un la coupe en quatre parts et en mange une. L'autre la coupe en huit parts et en mange une. Tous les deux disent avoir mangé une part. Pourtant l'un a mangé deux fois plus de pizza.",
    why:
      "Les deux peuvent être vrais en même temps. Une fraction, c'est deux nombres avec deux rôles différents. Le nombre du bas donne la taille de chaque morceau : il dit en combien de morceaux le tout a été coupé. Le nombre du haut compte les morceaux que tu prends. La plupart des erreurs sur les fractions viennent de l'échange de ces deux rôles. Cette leçon utilise aussi la multiplication pour fabriquer des fractions égales. Si la multiplication n'est pas solide, construis-la avec des groupes égaux d'abord.",
  },

  explanation: [
    {
      heading: "Une fraction compte des morceaux d'une même taille",
      paragraphs: [
        "Écris une fraction comme deux nombres entiers l'un au-dessus de l'autre, séparés par une barre. Dans cinq huitièmes, le nombre du bas s'appelle le dénominateur. Il indique en combien de morceaux égaux le tout a été coupé. Le nombre du haut s'appelle le numérateur. Il compte combien de ces morceaux tu prends. Ici, chaque morceau est un huitième : cinq morceaux font donc cinq huitièmes. La barre signifie « sur », pas une soustraction. Lis la fraction comme cinq morceaux, chacun valant un huitième.",
        "Une fraction unitaire a un numérateur égal à un. Un cinquième est une fraction unitaire, un huitième aussi. Un dénominateur plus grand donne un morceau plus petit. Coupe un gâteau en cinq parts égales : chaque part est un cinquième. Coupe le même gâteau en huit parts : chaque part est plus petite. Chaque part doit diminuer quand on partage le tout en plus de morceaux. Le gâteau, lui, n'a pas grandi. Donc un huitième est plus petit qu'un cinquième, même si huit est plus grand que cinq. Le nombre du bas donne la taille d'un morceau. Il ne dit jamais combien de morceaux tu as.",
      ],
    },
    {
      heading: "Une même quantité, plusieurs noms",
      paragraphs: [
        "Multiplier le numérateur et le dénominateur par le même nombre donne une fraction égale. Prends un demi et multiplie les deux nombres par trois. Tu obtiens trois sixièmes. Les morceaux sont plus petits et il y en a plus. La quantité totale reste exactement la même. C'est pourquoi un signe égal convient entre les deux fractions : tu as changé le nom, pas la valeur. Deux tiers devient quatre sixièmes, puis six neuvièmes, puis huit douzièmes. Chaque étape garde la même valeur. La règle suppose que tu multiplies les deux nombres par la même valeur non nulle.",
        "Pour comparer deux fractions, donne-leur le même dénominateur. Trois quarts et deux tiers ne se comparent pas par leurs numérateurs seuls. Réécris trois quarts en neuf douzièmes. Réécris deux tiers en huit douzièmes. Les morceaux ont maintenant la même taille : les numérateurs décident. Neuf est plus grand que huit, donc trois quarts est plus grand. La même idée simplifie une fraction. Cherche un facteur commun aux deux nombres. Douze sur dix-huit se divise en haut et en bas par six, ce qui donne deux tiers. Arrête-toi quand aucun facteur supérieur à un ne reste. La simplification suppose que le facteur retiré n'est pas nul.",
      ],
    },
    {
      heading: "Une fraction est un seul nombre sur une droite",
      paragraphs: [
        "Chaque fraction est un point unique sur la droite graduée. Trois quarts se place entre zéro et un, plus près de un que de zéro. Quand tu vois la fraction comme un point, comparer et additionner deviennent plus simples : tu compares des positions au lieu de jongler avec des règles. Une fraction impropre comme sept quarts est aussi un point. Sept quarts est plus grand que un. Écris-la comme un tout et trois quarts, ce qu'on appelle un nombre fractionnaire (ou nombre mixte). Sept quarts divisé par quatre donne un, avec trois quarts restants. Un nombre fractionnaire montre simplement les touts à côté de la partie restante.",
        "La droite graduée donne un test rapide contre un demi. Double le numérateur et compare-le au dénominateur. Si le double est plus petit, la fraction est sous un demi. Trois huitièmes donne six, inférieur à huit : trois huitièmes est donc sous un demi. Deux cinquièmes donne quatre, inférieur à cinq : deux cinquièmes est aussi sous un demi. Pour choisir entre les deux, réécris-les avec un dénominateur commun. Ce test suppose encore que le dénominateur est positif.",
      ],
    },
    {
      heading: "Décimaux et pourcentages nomment le même nombre",
      paragraphs: [
        "Trois quarts peut s'écrire zéro virgule sept cinq. La même quantité vaut aussi soixante-quinze pour cent. Changer l'écriture ne change jamais la taille du nombre. Une fraction, un décimal et un pourcentage sont trois façons d'écrire une même valeur. Voir clairement trois quarts rend les deux sujets suivants plus simples. Sans cette image, les pourcentages peuvent ressembler à un ensemble de recettes. Le problème se situerait en réalité dans l'idée de fraction. Garde la même image mentale dans les trois écritures.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "La même quantité, écrite de trois façons. Chaque ligne est un seul nombre. Aucune n'est une somme.",
      notation: "3/4 = 0,75 = 75 %",
      caption:
        "Trois quarts, zéro virgule sept cinq et soixante-quinze pour cent. Les trois se placent au même point de la droite. Les signes égaux sont vrais. Seul le nom change.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Deux barres de même taille. La barre du haut a quatre parts, dont trois sont colorées. La barre du bas a huit parts, dont six sont colorées. Les deux barres montrent la même quantité colorée. C'est ce que signifie trois quarts égale six huitièmes.",
      notation: "3/4 = 6/8",
      caption:
        "Coupe chaque quart en deux. Tu obtiens deux fois plus de morceaux, chacun deux fois plus petit. La quantité colorée ne bouge pas. C'est pourquoi multiplier les deux nombres garde la valeur.",
      figure: {
        spec: {
          kind: "bar",
          rows: [
            {
              parts: [
                { label: "1/4", units: 1, shade: true },
                { label: "1/4", units: 1, shade: true },
                { label: "1/4", units: 1, shade: true },
                { label: "1/4", units: 1 },
              ],
              totalLabel: "4 parts · 3 colorées = 3/4",
            },
            {
              parts: [
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1 },
                { label: "", units: 1 },
              ],
              totalLabel: "8 parts · 6 colorées = 6/8",
            },
          ],
        },
        caption:
          "La barre du haut a trois de ses quatre quarts colorés. Couper chaque quart en deux donne la barre du bas : six morceaux égaux sur huit sont colorés, la même quantité en deux fois plus de morceaux.",
      },
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body:
        "Une droite de zéro à un. Elle marque les demis, puis les quarts, puis les huitièmes. Trois quarts se place aux trois quarts du chemin. Cinq huitièmes se place juste après le milieu.",
      caption:
        "La position est la taille. Cinq huitièmes dépasse un demi : cinq est plus que la moitié de huit. On le voit sans dénominateur commun.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 1,
          ticks: [
            { value: 0, label: "0" },
            { value: 0.125, label: "1/8" },
            { value: 0.25, label: "1/4" },
            { value: 0.375, label: "3/8" },
            { value: 0.5, label: "1/2" },
            { value: 0.625, label: "5/8" },
            { value: 0.75, label: "3/4" },
            { value: 0.875, label: "7/8" },
            { value: 1, label: "1" },
          ],
          marks: [{ value: 0.75, label: "3/4 = 6/8", tone: "accent" }],
        },
        caption:
          "Trois quarts et six huitièmes tombent sur le même point, parce que couper chaque quart en deux double le compte sans changer la quantité. Cinq huitièmes est à gauche de ce point et à droite d'un demi.",
      },
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Quelle fraction est la plus grande : trois huitièmes ou deux cinquièmes ? Montre comment tu décides.",
      steps: [
        {
          move:
            "Regarde d'abord la taille des morceaux. Une fraction compte des huitièmes, l'autre des cinquièmes. Tu ne peux pas encore comparer les numérateurs.",
          why:
            "Trois et deux ne se comparent que si les deux comptes utilisent des morceaux de même taille. Ici, ce n'est pas le cas.",
        },
        {
          move:
            "Réécris les deux fractions avec quarante au dénominateur. Trois huitièmes devient quinze quarantièmes. Deux cinquièmes devient seize quarantièmes.",
          why:
            "Quarante est le plus petit nombre que huit et cinq divisent tous les deux. Multiplier le haut et le bas par le même nombre garde la valeur.",
        },
        {
          move:
            "Compare les numérateurs en quarantièmes. Quinze est inférieur à seize. Donc trois huitièmes est la plus petite fraction.",
          why:
            "Quand les morceaux ont la même taille, le numérateur est un simple compte. Quinze morceaux d'une taille sont moins que seize morceaux de la même taille.",
        },
      ],
      answer: "trois huitièmes est plus petit que deux cinquièmes (15/40 contre 16/40, donc 3/8 < 2/5)",
    },
    {
      id: "w2",
      prompt:
        "Une recette utilise trois quarts d'un paquet de farine. Une autre utilise cinq sixièmes. Laquelle en utilise plus, et de combien ?",
      steps: [
        {
          move: "Cherche un dénominateur commun pour les quarts et les sixièmes. Douze convient.",
          why:
            "Les morceaux n'ont pas la même taille. On ne peut ni les comparer ni les soustraire avant de les aligner. Douze est le plus petit nombre que quatre et six divisent tous les deux.",
        },
        {
          move: "Convertis les deux fractions. Trois quarts font neuf douzièmes. Cinq sixièmes font dix douzièmes.",
          why:
            "Chaque étape multiplie le haut et le bas par le même nombre. La quantité de farine ne change pas. Seul le compte change.",
        },
        {
          move: "Compare dix douzièmes et neuf douzièmes. Dix moins neuf donne un douzième.",
          why:
            "Avec des morceaux égaux, on soustrait directement les numérateurs. La réponse est un douzième de paquet, pas un douzième de recette.",
        },
      ],
      answer: "cinq sixièmes est plus grand, de 1/12 de paquet",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Un huitième est plus grand qu'un quart, parce que huit est plus grand que quatre.",
      whyItFails:
        "Le nombre du bas compte les morceaux. Un plus grand dénominateur signifie des morceaux plus petits. Coupe une barre en huit, pas en quatre : chaque morceau fait la moitié de sa taille précédente. Les nombres du bas décrivent la découpe, pas la quantité.",
      correction:
        "Lis le bas comme une taille et le haut comme un compte. Une barre coupée en huit a des morceaux plus petits que la même barre coupée en quatre. Plus de morceaux partagent le même tout.",
      contrast: {
        wrong: "1/8 > 1/4 parce que 8 > 4",
        right: "1/8 < 1/4 parce que les huitièmes font la moitié des quarts",
      },
    },
    {
      id: "m2",
      belief:
        "Deux fractions qui n'ont pas le même dénominateur se comparent en regardant leurs numérateurs.",
      whyItFails:
        "Le numérateur compte des morceaux. Un grand morceau et un petit morceau ne sont pas la même chose. Deux grandes parts et trois petites parts ne se comptent pas ensemble. Il faut d'abord donner aux morceaux la même taille. Comparer les numérateurs seuls répond à une autre question.",
      correction:
        "Donne d'abord aux morceaux la même taille. Cherche un dénominateur commun, puis compare les numérateurs. Ou compare chaque fraction à un demi : cela ne demande aucune conversion.",
      contrast: {
        wrong: "3/8 > 2/5 parce que 3 > 2",
        right: "3/8 < 2/5 parce que 15/40 < 16/40",
      },
    },
    {
      id: "m3",
      belief: "Additionner deux fractions, c'est additionner les hauts et additionner les bas.",
      whyItFails:
        "Additionner les bas change la taille de chaque morceau du résultat. La somme n'est alors plus faite des morceaux de départ. Un demi plus un demi deviendrait deux quarts. Or deux demis font un tout. La somme décrit une autre opération.",
      correction:
        "Additionne des comptes de morceaux déjà de même taille. Si les bas sont égaux, additionne seulement les hauts. S'ils sont différents, convertis d'abord, puis additionne les hauts.",
      contrast: {
        wrong: "1/2 + 1/2 = 2/4",
        right: "1/2 + 1/2 = 2/2 = 1",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Quelle fraction est la plus grande : deux tiers ou trois cinquièmes ? Montre le dénominateur commun utilisé.",
      hint:
        "Le plus petit nombre que trois et cinq divisent tous les deux est quinze. Convertis les deux fractions en quinzièmes avant de comparer.",
      answer: "deux tiers est plus grand : 2/3 = 10/15 et 3/5 = 9/15",
      feedback: {
        correct:
          "Tu as converti les deux fractions en quinzièmes et comparé dix à neuf. Le dénominateur commun a rendu la comparaison possible.",
        incorrect:
          "Vérifie le nombre choisi. Si tu as comparé les numérateurs directement, les morceaux n'avaient pas la même taille : convertis d'abord les deux fractions en quinzièmes.",
      },
    },
    {
      id: "p2",
      prompt: "Écris une fraction égale à trois quarts avec le dénominateur vingt.",
      hint: "Demande par combien quatre a été multiplié pour atteindre vingt, puis multiplie le haut par le même nombre.",
      answer: "quinze vingtièmes",
      feedback: {
        correct:
          "Quatre fois cinq font vingt, donc trois fois cinq font quinze. Multiplier les deux parties par cinq a renommé les morceaux sans changer la quantité.",
        incorrect:
          "Si tu as écrit trois vingtièmes, seul le bas a changé : la fraction est devenue cinq fois plus petite. Multiplie aussi le haut par le même nombre.",
      },
    },
    {
      id: "p3",
      prompt: "Range cinq huitièmes, un demi et neuf seizièmes du plus petit au plus grand.",
      hint: "Les seizièmes sont un dénominateur commun aux trois. Convertis chaque fraction avant de ranger.",
      answer: "un demi, puis neuf seizièmes, puis cinq huitièmes",
      feedback: {
        correct:
          "En seizièmes, les trois valent huit, neuf et dix : l'ordre est un demi, neuf seizièmes, cinq huitièmes.",
        incorrect:
          "Vérifie la conversion de cinq huitièmes : huit fois deux font seize, donc le haut doit aussi doubler pour donner dix. Ranger par les numérateurs seuls placerait cinq huitièmes en premier au lieu de dernier.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explique pourquoi un huitième est plus petit qu'un quart. Dis pourquoi le fait que huit soit plus grand que quatre ne décide pas.",
      modelAnswer:
        "Le nombre du bas indique en combien de morceaux égaux le tout a été coupé : il décrit la taille de chaque morceau, pas la quantité prise. Couper le même tout en huit morceaux au lieu de quatre rend chaque morceau deux fois plus petit, donc un huitième est la moitié d'un quart.",
      marking: [
        "Dit que le dénominateur décrit le nombre (ou la taille) des morceaux, pas la quantité prise.",
        "Utilise le même tout coupé en plus de morceaux, donc chaque morceau est plus petit.",
        "Conclut qu'un huitième est plus petit qu'un quart, en cohérence avec le raisonnement.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Sam écrit un demi plus un demi égale deux quarts. Explique l'erreur et donne le bon résultat.",
      modelAnswer:
        "Sam a additionné les dénominateurs, ce qui change la taille des morceaux du résultat. Un demi et un demi ont déjà la même taille : il faut seulement additionner les numérateurs. Un plus un font deux demis, soit un tout. Le résultat est un, pas deux quarts.",
      marking: [
        "Identifie que l'addition des dénominateurs a changé la taille des morceaux.",
        "Dit que des fractions de même dénominateur s'additionnent en additionnant seulement les numérateurs.",
        "Donne le bon résultat : un tout.",
      ],
    },
    {
      id: "a3",
      kind: "diagram",
      prompt:
        "La barre est partagée en quatre parts égales et trois sont colorées. Associe chaque description à la position du dessin qu'elle décrit.",
      modelAnswer:
        "Chacune des quatre sections égales est un quart. Trois sont colorées, donc la fraction colorée est trois quarts. Le dénominateur est quatre parce que le tout a été coupé en quatre parts égales ; le numérateur est trois parce que trois de ces parts sont colorées.",
      marking: [
        "Reconnaît une section égale comme un quart du tout.",
        "Reconnaît la section non colorée comme le quart restant.",
        "Relie trois quarts colorés à la fraction trois quarts.",
        "Relie le dénominateur quatre au nombre de parts égales du tout.",
      ],
      diagram: {
        width: 360,
        height: 150,
        caption:
          "Un rectangle divisé en quatre sections verticales égales. Les trois sections de gauche sont colorées, celle de droite ne l'est pas. La position 1 marque une seule part colorée (un quart de la barre). La position 2 marque la part non colorée (le dernier quart). La position 3 marque sous la barre (le tout coupé en quatre parts égales, le dénominateur). La position 4 marque au-dessus de la barre (les parts colorées comptées, trois, le numérateur).",
        shapes: [
          { kind: "rect", x: 20, y: 30, width: 80, height: 70, filled: true },
          { kind: "rect", x: 100, y: 30, width: 80, height: 70, filled: true },
          { kind: "rect", x: 180, y: 30, width: 80, height: 70, filled: true },
          { kind: "rect", x: 260, y: 30, width: 80, height: 70 },
        ],
        targets: [
          { id: "t1", x: 60, y: 65 },
          { id: "t2", x: 300, y: 65 },
          { id: "t3", x: 180, y: 125 },
          { id: "t4", x: 140, y: 18 },
        ],
        labels: [
          { id: "l1", text: "Une seule part colorée : un quart de la barre", targetId: "t1" },
          { id: "l2", text: "La part non colorée : le dernier quart", targetId: "t2" },
          { id: "l3", text: "Sous la barre : le tout coupé en quatre parts égales, le dénominateur", targetId: "t3" },
          { id: "l4", text: "Au-dessus de la barre : les parts colorées comptées, trois, le numérateur", targetId: "t4" },
        ],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Écris une fraction égale à deux tiers avec le dénominateur douze.",
      modelAnswer: "8/12",
      marking: [
        "Multiplie le dénominateur par quatre pour atteindre douze.",
        "Multiplie le numérateur par le même facteur, quatre, pour obtenir huit.",
        "Dit que la valeur ne change pas parce que les deux parties ont été multipliées par le même nombre.",
      ],
      check: {
        accepted: ["8/12", "eight twelfths", "eight-twelfths", "huit douzièmes", "huit-douzièmes"],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Place cinq huitièmes sur une droite graduée entre zéro et un. Est-ce plus proche d'un demi ou de un ? Explique avec la position, pas avec un décimal.",
      modelAnswer:
        "Cinq huitièmes dépasse un demi, parce que cinq est plus que la moitié de huit. Un demi vaut quatre huitièmes, donc cinq huitièmes est un huitième au-dessus d'un demi. Il est à trois huitièmes sous un. Un huitième est une distance plus petite que trois huitièmes : cinq huitièmes est donc plus proche d'un demi que de un.",
      marking: [
        "Place cinq huitièmes entre un demi et un, pas sous un demi.",
        "Utilise les huitièmes comme unité commune : un demi vaut quatre huitièmes.",
        "Compare les distances un huitième et trois huitièmes et conclut qu'il est plus proche d'un demi.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Deux classes de même effectif passent le même contrôle. Trois cinquièmes de la classe A réussissent et cinq huitièmes de la classe B réussissent. Quelle classe a la plus grande proportion de réussite ? Décide sans utiliser de pourcentage. Dis comment tu le sais.",
      whyItTransfers:
        "La comparaison est la même que dans l'exemple résolu, mais le modèle de barre familier a disparu et les quantités sont décrites comme des parts d'un groupe, pas comme des parties d'une figure. L'élève doit choisir la méthode au lieu de suivre un dessin.",
      answer:
        "La classe B : cinq huitièmes est plus grand que trois cinquièmes, parce qu'en quarantièmes ils valent vingt-cinq quarantièmes contre vingt-quatre quarantièmes.",
      marking: [
        "Choisit une méthode de comparaison valable (dénominateur commun ou comparaison à un demi).",
        "Montre les valeurs converties ou le raisonnement qui établit l'ordre.",
        "Nomme la classe B et relie la conclusion à la comparaison.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Sans calculatrice, dis quelle fraction est la plus grande : sept douzièmes ou quatre septièmes.",
      answer:
        "Sept douzièmes : en quatre-vingt-quatrièmes, elles valent quarante-neuf quatre-vingt-quatrièmes contre quarante-huit quatre-vingt-quatrièmes. Sept douzièmes est plus grande d'un quatre-vingt-quatrième ; le dénominateur commun tranche malgré le petit écart.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Écris zéro virgule six sous forme de fraction irréductible, et explique le lien avec les dixièmes.",
      answer: "Trois cinquièmes, parce que zéro virgule six vaut six dixièmes et que les deux parties se divisent par deux.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Un élève dit qu'un neuvième est plus grand qu'un dixième parce que neuf est plus grand que dix. Que lui dirais-tu ?",
      answer:
        "Le nombre du bas est le nombre de morceaux dans lesquels le tout a été coupé : un neuvième est donc un morceau plus grand qu'un dixième. Ici, l'élève a le bon ordre par hasard mais la mauvaise raison, ce qui échouera à la question suivante.",
      when: "month-later",
    },
  ],

  summary: [
    "Le nombre du bas donne la taille de chaque morceau. C'est le dénominateur. Le nombre du haut compte les morceaux : c'est le numérateur.",
    "Plus de morceaux signifie des morceaux plus petits. Un plus grand dénominateur donne une plus petite fraction.",
    "Multiplie le haut et le bas par le même nombre : tu renommes les morceaux, la quantité reste la même.",
    "Une fraction est un seul nombre, à une seule place sur la droite. Les décimaux et les pourcentages sont la même place dans une autre écriture.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque fraction est annoncée en mots — trois huitièmes — et le modèle de barre est décrit comme le nombre de parts colorées sur le nombre de parts égales.",
    },
    {
      need: "dyslexia",
      alternative:
        "Les paragraphes sont courts et chaque exemple résolu répète les trois mêmes étapes dans le même ordre : la structure reste prévisible même quand les nombres changent.",
    },
    {
      need: "motor",
      alternative:
        "Rien dans la leçon ne demande de faire glisser un élément. Les réponses sont saisies ou choisies, et la droite graduée se lit sans interaction.",
    },
    {
      need: "colour-vision",
      alternative:
        "Les parts colorées du modèle de barre se distinguent par un motif et par un compte écrit, jamais par la couleur seule.",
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
      attribution:
        "Objectif rédigé d'après le contenu officiel de mathématiques du GCSE pour le nombre.",
      reproduction: "none",
      note: "Cité pour le périmètre seulement. Aucun texte de programme ou de manuel n'est reproduit, et aucune question n'est copiée.",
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
      lessonVersion: "1.1.1",
    },
  ],
};
