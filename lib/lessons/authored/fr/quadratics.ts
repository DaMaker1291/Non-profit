import type { AuthoredLesson } from "../../../lesson-contract";

// Version française provisoire — Batch 43. Aucun enseignant francophone natif
// n'a encore relu cette leçon. Les termes scolaires suivent les programmes
// français et les programmes africains francophones documentés dans
// reports/FRENCH_SOURCES.md.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "quadratics",
  version: "1.1.0",
  subject: "maths",
  curriculum: {
    reference: "Mathématiques GCSE, algèbre : équations du second degré et graphiques",
    level: "Étape clé 4, GCSE niveau supérieur",
    note:
      "Programme cité d'après le contenu officiel de mathématiques GCSE. Aucun texte de programme ou de manuel n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Résoudre une équation du second degré par factorisation. Expliquer pourquoi un produit égal à zéro se sépare en deux équations plus simples.",
      evidence:
        "Devant x² plus cinq x plus six égal zéro, l'élève écrit les deux facteurs, pose chaque facteur égal à zéro et explique qu'un produit ne peut être nul que si au moins un facteur est nul.",
    },
    {
      statement:
        "Décider si une équation du second degré a deux, une ou aucune solution réelle. Utiliser le discriminant pour décider. Relier ce nombre de solutions au graphique.",
      evidence:
        "Pour x² moins quatre x plus cinq égal zéro, l'élève calcule un discriminant égal à moins quatre, affirme qu'il n'y a pas de racine réelle et dit que la parabole ne coupe pas l'axe des abscisses.",
    },
    {
      statement:
        "Transformer une figure ou une situation réelle en équation du second degré. Rejeter une solution que la situation interdit.",
      evidence:
        "Pour un rectangle dont la longueur dépasse la largeur de cinq centimètres et dont l'aire vaut vingt-quatre centimètres carrés, l'élève pose x fois x plus cinq égal vingt-quatre, résout l'équation et rejette la racine négative car une longueur ne peut pas être négative.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["algebra-expand", "straight-lines"],
    check: [
      {
        id: "d1",
        question: "Développer (x + 2)(x + 3).",
        answer:
          "x² plus cinq x plus six. Chaque terme du premier facteur multiplie chaque terme du second. Les deux termes en x se regroupent ensuite.",
        targets: ["algebra-expand"],
      },
      {
        id: "d2",
        question:
          "À quoi ressemble la courbe de y égal x² ? Où coupe-t-elle l'axe des abscisses ?",
        answer:
          "C'est une courbe en forme de U, appelée parabole. Son point le plus bas est à l'origine. Elle touche l'axe des abscisses en x égal zéro. Elle ne le coupe nulle part ailleurs.",
        targets: ["straight-lines", "quadratics"],
      },
    ],
  },

  introduction: {
    hook:
      "Un jardin rectangulaire mesure cinq mètres de plus en longueur qu'en largeur. Son aire est de vingt-quatre mètres carrés. On pourrait deviner la largeur et vérifier encore et encore. Il existe une meilleure méthode. Appelons la largeur x. L'aire vaut x fois x plus cinq. On l'égale à vingt-quatre. L'équation obtenue est une équation du second degré. La résoudre donne la seule largeur qui convient.",
    why:
      "Une équation du second degré n'est pas une formule à mémoriser. C'est un lien entre deux grandeurs. L'une dépend du carré de l'autre. Sa courbe n'est donc pas une droite, mais une parabole. Elle peut couper l'axe des abscisses deux fois, une fois ou pas du tout. Ces intersections sont les solutions. La forme factorisée, la forme canonique et le discriminant décrivent la même courbe. Chacune répond à une question différente. Cette leçon montre ce que chacune nous dit. Ainsi, une méthode inconnue reste un problème que l'on peut commencer.",
  },

  explanation: [
    {
      heading:
        "Une équation du second degré décrit une courbe. Ses racines sont les points où la courbe rencontre l'axe des abscisses",
      paragraphs: [
        "Une expression du second degré a un terme en x² comme plus haute puissance. Un exemple est x² plus cinq x plus six. Sa courbe est une parabole. C'est une courbe lisse en forme de U. Elle s'ouvre vers le haut quand le coefficient de x² est positif. Elle s'ouvre vers le bas quand ce coefficient est négatif. Un coefficient est le nombre placé devant la lettre. Les solutions de l'équation sont les valeurs de x pour lesquelles la courbe coupe l'axe des abscisses. En ces points, l'expression vaut zéro. Ces valeurs sont aussi appelées racines. Une parabole peut couper l'axe deux fois, le toucher une fois ou ne pas le rencontrer. Une équation du second degré peut donc avoir deux, une ou aucune solution réelle. Une solution réelle est une valeur que l'on peut placer sur la droite numérique.",
        "Cette image vérifie chaque réponse algébrique. Si la factorisation donne deux racines, la parabole doit couper l'axe en ces deux valeurs. Le discriminant est un nombre construit à partir des coefficients. Il vaut b² moins quatre a c. Il indique combien de racines réelles existent. Un discriminant négatif signifie que la courbe reste au-dessus de l'axe ou en dessous. Une réponse qui contredit l'image n'est pas une petite erreur. L'une des deux descriptions est fausse. Ce désaccord est l'information dont on a besoin. Les intersections ont aussi un nom. Ce sont les intersections avec l'axe des abscisses.",
      ],
    },
    {
      heading:
        "La factorisation fonctionne parce qu'un produit n'est nul que si un facteur est nul",
      paragraphs: [
        "Ce fait s'appelle la propriété du produit nul. Si deux nombres ont un produit nul, au moins l'un des deux est nul. Supposons que x plus deux fois x plus trois égale zéro. Alors un des facteurs doit être nul. Soit x plus deux vaut zéro, soit x plus trois vaut zéro. On obtient x égal moins deux ou x égal moins trois. Ce n'est pas une astuce avec le signe égal. C'est un fait sur la multiplication. Il transforme une équation du second degré en deux équations du premier degré. Une équation du premier degré ne contient que x à la puissance un.",
        "Factoriser, c'est écrire une somme sous forme de produit. C'est l'inverse de développer, qui multiplie les facteurs. Développons x plus deux fois x plus trois. On obtient x² plus cinq x plus six. Une expression du second degré peut donc se réécrire sous forme de produit. Sa constante et son coefficient du milieu doivent venir de la même paire. Une constante est le nombre sans lettre. La paire doit avoir pour produit la constante. Elle doit aussi avoir pour somme le coefficient de x. Quand le coefficient de x² n'est pas un, la paire doit aussi en tenir compte. C'est pourquoi développer à nouveau les facteurs n'est pas facultatif. C'est ainsi que l'on sait qu'ils sont corrects.",
      ],
    },
    {
      heading:
        "La forme canonique et le discriminant répondent à des questions différentes",
      paragraphs: [
        "La forme canonique réécrit l'expression autour de son sommet. Le sommet est le point le plus bas ou le plus haut de la courbe. Prenons la moitié du coefficient de x. Élevons-la au carré. Ajoutons-la et retranchons-la, pour que la valeur ne change pas. Alors x² plus six x plus cinq devient x plus trois² moins quatre. Le carré montre la plus petite valeur. Elle vaut moins quatre, pour x égal moins trois. Ce point s'appelle le sommet. Un maximum est la plus grande valeur. Un minimum est la plus petite. On utilise cette forme quand la question demande un maximum ou un minimum. Elle répond aussi à une question sur le sommet. La droite verticale qui passe par le sommet est l'axe de symétrie. La courbe est symétrique de chaque côté.",
        "Le discriminant indique combien de racines réelles existent. Il n'est pas nécessaire de les trouver. Il vaut b² moins quatre a c, le même nombre que précédemment. La racine carrée d'un nombre est la valeur qui, élevée au carré, donne ce nombre. Une valeur positive donne deux racines. Zéro donne une racine double. Une racine double est une même valeur utilisée deux fois. Une valeur négative ne donne aucune racine réelle. C'est une vérification du graphique et de la factorisation. Ce n'est le remplacement ni de l'un ni de l'autre. Un élève qui connaît les trois formes peut choisir celle dont la question a besoin. Il n'est pas obligé d'utiliser la seule méthode dont il se souvient.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x est le nombre inconnu, sans unité ; le produit des deux nombres vaut 6 et leur somme vaut 5. La notation montre que x² + 5x + 6 = (x + 2)(x + 3), avec x au carré.",
      notation: "x² + 5x + 6 = (x + 2)(x + 3)",
      caption:
        "Développer le membre de droite redonne exactement le membre de gauche. Une racine est une valeur qui rend un facteur nul. Les racines sont donc moins deux et moins trois. Ce ne sont pas deux et trois.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x est le nombre inconnu, sans unité. La notation montre que (x + 2)(x + 3) = x² + 2x + 3x + 6 = x² + 5x + 6, en développant chaque terme, avec x au carré.",
      notation: "(x + 2)(x + 3) = x² + 2x + 3x + 6 = x² + 5x + 6",
      caption:
        "Chaque terme du premier facteur rencontre chaque terme du second. Les quatre produits sont x², deux x, trois x et six. Les deux termes en x sont des produits différents qui s'additionnent. C'est pourquoi le coefficient du milieu vaut cinq.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "a, b, c et x sont les coefficients et l'inconnue, sans unité ; Δ est le discriminant, sans unité, dont le signe indique un changement du nombre de racines. La formule montre x=(−b±√(b²−4ac))/2a, avec racine carrée et carré.",
      notation: "x = (−b ± √(b² − 4ac)) / 2a   ·   Δ = b² − 4ac",
      caption:
        "Un discriminant positif donne deux racines réelles, zéro une racine double, et un négatif aucune racine réelle. La racine carrée d'un nombre négatif n'est pas réelle.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Résoudre x² + 5x + 6 = 0 par factorisation.",
      steps: [
        {
          move:
            "Chercher deux nombres. Leur produit doit valoir six et leur somme cinq. Ici, ce sont deux et trois.",
          why:
            "La constante est le produit des deux nombres dans les facteurs. Le coefficient de x est leur somme. Vérifier les deux conditions avant d'écrire les facteurs. Cela évite une paire qui n'en respecte qu'une.",
        },
        {
          move: "Écrire l'équation sous la forme (x + 2)(x + 3) = 0.",
          why:
            "Développer redonne x² plus cinq x plus six. La forme factorisée est donc équivalente. L'équation n'a pas changé. Seule son écriture a changé.",
        },
        {
          move:
            "Utiliser la propriété du produit nul. Poser x + 2 = 0. Poser x + 3 = 0. Donc x = −2 ou x = −3.",
          why:
            "Un produit n'est nul que si un facteur est nul. Chaque facteur donne donc une équation du premier degré. Résoudre les deux donne les deux racines. Les racines sont négatives parce que chaque facteur est égalé à zéro.",
        },
      ],
      answer: "x = −2 ou x = −3",
    },
    {
      id: "w2",
      prompt:
        "Un rectangle mesure cinq centimètres de plus en longueur qu'en largeur. Son aire est de 24 centimètres carrés. Trouver sa largeur.",
      steps: [
        {
          move:
            "Appeler x la largeur. La longueur vaut x + 5. Écrire l'équation de l'aire : x(x + 5) = 24.",
          why:
            "L'aire est la largeur fois la longueur. On nomme d'abord la largeur. La longueur s'écrit ensuite avec la même variable. L'équation n'a donc qu'une inconnue, pas deux.",
        },
        {
          move:
            "Développer et réorganiser : x² + 5x − 24 = 0. Puis factoriser : (x + 8)(x − 3) = 0.",
          why:
            "L'équation doit d'abord être égale à zéro. C'est seulement ensuite que l'on peut utiliser la propriété du produit nul. Huit et moins trois ont pour produit moins vingt-quatre. Leur somme vaut aussi cinq.",
        },
        {
          move:
            "Résoudre les facteurs : x = −8 ou x = 3. Rejeter −8. Une largeur ne peut pas être négative. La largeur vaut donc 3 cm.",
          why:
            "Les deux valeurs résolvent l'algèbre. Une seule décrit ce rectangle. Vérifier la réponse dans la situation fait partie de la résolution d'un problème modélisé. Ce n'est pas un supplément facultatif.",
        },
      ],
      answer: "La largeur vaut 3 cm, donc la longueur vaut 8 cm.",
    },
    {
      id: "w3",
      prompt:
        "Pour x² − 6x + 10 = 0, utiliser le discriminant. Dire combien il y a de racines réelles. Expliquer ce que cela signifie sur le graphique.",
      steps: [
        {
          move:
            "Écrire a = 1, b = −6 et c = 10. Puis remplacer dans b² − 4ac.",
          why:
            "Le discriminant ne fonctionne que sous la forme ax² + bx + c = 0. Lire d'abord les coefficients avec leurs signes. Cela évite une erreur de signe dès le départ. Ici, b vaut moins six, pas six.",
        },
        {
          move: "Calculer Δ = (−6)² − 4(1)(10) = 36 − 40 = −4.",
          why:
            "Un discriminant négatif place un nombre négatif sous la racine carrée. Aucun nombre réel élevé au carré ne donne −4. La formule ne peut donc pas donner de racine réelle.",
        },
        {
          move:
            "Le discriminant vaut −4. Il n'y a donc aucune racine réelle. La parabole ne coupe pas l'axe des abscisses. Son sommet est au-dessus de l'axe.",
          why:
            "Le signe du discriminant compte les intersections. Positif donne deux. Zéro donne une. Négatif n'en donne aucune. La forme canonique rend le même fait visible. Cette forme est (x − 3)² + 1. Sa plus petite valeur vaut 1, pour x = 3.",
        },
      ],
      answer:
        "Il n'y a aucune racine réelle, car le discriminant vaut −4. La parabole ne coupe pas l'axe des abscisses.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Si (x + 2)(x + 3) = 6, alors x + 2 = 6. Ou x + 3 = 6.",
      whyItFails:
        "La propriété du produit nul exige un produit égal à zéro. Six a beaucoup de paires de facteurs. Un produit égal à six ne force donc aucun facteur à valoir six. Il faut d'abord réorganiser l'équation. Un membre doit être nul avant de séparer les facteurs.",
      correction:
        "Placer tous les termes d'un même côté. Développer et simplifier. Puis factoriser l'expression égale à zéro. C'est seulement ensuite que l'on pose chaque facteur égal à zéro.",
      contrast: {
        wrong: "(x + 2)(x + 3) = 6, donc x = 4 ou x = 3",
        right:
          "x² + 5x + 6 = 6 devient x² + 5x = 0, donc x(x + 5) = 0 et x = 0 ou x = −5",
      },
    },
    {
      id: "m2",
      belief:
        "Les racines de (x + 2)(x + 3) = 0 sont deux et trois.",
      whyItFails:
        "Une racine est la valeur qui rend un facteur nul. Le facteur x plus deux est nul quand x vaut moins deux. Il n'est pas nul quand x vaut plus deux. Lire les nombres dans les facteurs comme les racines inverse tous les signes.",
      correction:
        "Poser chaque facteur égal à zéro. Résoudre cette petite équation. La racine a le signe opposé au nombre dans le facteur.",
      contrast: {
        wrong: "les racines sont 2 et 3",
        right: "x + 2 = 0 donne x = −2, et x + 3 = 0 donne x = −3",
      },
    },
    {
      id: "m3",
      belief:
        "Une équation du second degré a toujours deux solutions. Une réponse avec une seule racine est donc incomplète.",
      whyItFails:
        "Une racine double reste une seule valeur. Un discriminant négatif ne donne aucune racine réelle. Le nombre de solutions réelles est une propriété de la courbe. Ce n'est pas une règle qui imposerait deux nombres différents à chaque équation.",
      correction:
        "Utiliser d'abord le discriminant ou le graphique. Décider combien de racines réelles existent. Si le discriminant est nul, dire qu'il y a une racine double. S'il est négatif, dire qu'il n'y a aucune racine réelle.",
      contrast: {
        wrong: "chaque équation du second degré a deux racines différentes",
        right: "x² − 4x + 4 = (x − 2)² a une racine double, x = 2",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Factoriser et résoudre x² + 7x + 12 = 0.",
      hint:
        "Chercher deux nombres dont le produit vaut douze et la somme sept. Écrire d'abord les facteurs, puis poser chaque facteur égal à zéro.",
      answer: "(x + 3)(x + 4) = 0, donc x = −3 ou x = −4.",
      feedback: {
        correct:
          "Trois et quatre ont pour produit douze et pour somme sept. En posant chaque facteur égal à zéro, on obtient les deux racines négatives.",
        incorrect:
          "Vérifier les deux conditions : la paire doit avoir pour produit douze et pour somme sept. Se souvenir ensuite qu'un facteur égal à zéro donne le signe opposé pour x.",
      },
    },
    {
      id: "p2",
      prompt: "Résoudre x² − 4x = 0.",
      hint:
        "Les deux termes ont un facteur commun x. Le mettre en facteur avant de chercher deux facteurs.",
      answer: "x(x − 4) = 0, donc x = 0 ou x = 4.",
      feedback: {
        correct:
          "Mettre x en facteur donne un produit égal à zéro. Une racine est donc zéro, et l'autre vient de x moins quatre égal zéro.",
        incorrect:
          "Ne pas diviser les deux membres par x : cela perd la solution x égal zéro. Factoriser plutôt, pour garder les deux facteurs visibles.",
      },
    },
    {
      id: "p3",
      prompt:
        "La hauteur d'une balle en mètres après t secondes est h = 12t − 5t². Quand retombe-t-elle au sol ?",
      hint:
        "Le sol correspond à h = 0. Mettre t en facteur dans le membre de droite, puis résoudre les deux facteurs.",
      answer: "t(12 − 5t) = 0, donc t = 0 ou t = 2.4 secondes.",
      feedback: {
        correct:
          "Les deux solutions sont l'instant du lancer et l'instant de l'atterrissage. La question demande le retour au sol : la solution non nulle est 2.4 secondes.",
        incorrect:
          "Les deux solutions sont mathématiquement valables, mais t égal zéro correspond au lancer. Le retour au sol est l'autre racine.",
      },
    },
    {
      id: "p4",
      prompt:
        "Utiliser le discriminant pour 2x² + 3x + 5 = 0. Combien y a-t-il de racines réelles ? Ne pas résoudre l'équation.",
      hint:
        "Identifier a = 2, b = 3 et c = 5. Calculer b² − 4ac et lire son signe ; ne pas prendre la racine carrée.",
      answer:
        "Δ = 3² − 4(2)(5) = 9 − 40 = −31. Le discriminant est négatif, donc il n'y a aucune racine réelle.",
      feedback: {
        correct:
          "Tu as utilisé le discriminant comme un compte de racines réelles : négatif signifie que la parabole ne coupe jamais l'axe des abscisses, donc aucune valeur réelle de x n'annule l'expression.",
        incorrect:
          "Vérifier le remplacement avant d'interpréter le signe : b² = 9 et 4ac = 4 × 2 × 5 = 40, donc Δ = −31. Un discriminant négatif signifie aucune racine réelle ; cela ne signifie pas que les racines sont négatives.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Zéro est un cas particulier. (x + 2)(x + 3) = 0 donne x = −2 ou x = −3. Or 6 n'est pas zéro : (x + 2)(x + 3) = 6 ne permet pas d'écrire x + 2 = 6 ou x + 3 = 6, ce qui donnerait x = 4 ou x = 3. Expliquer pourquoi chaque cas suit cette règle.",
      modelAnswer:
        "Zéro est particulier. Un produit de deux nombres est nul seulement si au moins un des nombres est nul. Chaque facteur peut donc être posé égal à zéro. On obtient x = −2 ou x = −3. Six n'est pas zéro. Beaucoup de paires de nombres ont pour produit six. Aucun facteur n'est donc forcé de valoir six. Il faut d'abord ramener l'équation à zéro. C'est seulement ensuite que l'on peut séparer ses facteurs.",
      marking: [
        "Énonce la propriété du produit nul : un produit est nul seulement si un facteur est nul.",
        "L'applique correctement à l'équation égale à zéro et obtient les deux racines négatives.",
        "Explique qu'un produit non nul ne force aucun facteur à valoir ce produit.",
        "Reconnaît que la seconde équation doit être ramenée à zéro avant la factorisation.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Résoudre x² − 7x + 10 = 0.",
      modelAnswer: "x = 2 ou x = 5",
      marking: [
        "Factorise sous la forme (x − 2)(x − 5) = 0.",
        "Pose chaque facteur égal à zéro et donne les deux racines.",
      ],
      check: {
        accepted: [
          "x = 2 or x = 5",
          "x=2 or x=5",
          "2 or 5",
          "2, 5",
          "x = 2 ou x = 5",
          "x=2 ou x=5",
          "2 ou 5",
          "2 et 5",
          "x = 2 et x = 5",
        ],
      },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "Combien de racines réelles x² − 4x + 5 = 0 a-t-elle ? Utiliser le discriminant.",
      modelAnswer: "aucune racine réelle",
      marking: [
        "Remplace a = 1, b = −4 et c = 5 dans b² − 4ac.",
        "Interprète le discriminant négatif comme une absence de racine réelle.",
      ],
      check: {
        accepted: [
          "no real roots",
          "0 real roots",
          "zero real roots",
          "aucune racine réelle",
          "0 racine réelle",
          "zéro racine réelle",
          "pas de racine réelle",
          "aucune solution réelle",
          "pas de solution réelle",
          "0 solution réelle",
        ],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "La courbe de y = x² − 5x + 6 est une parabole. Donner ses deux intersections avec l'axe des abscisses. Utiliser le discriminant pour confirmer qu'il y a deux racines réelles. Donner l'équation de son axe de symétrie.",
      modelAnswer:
        "La factorisation donne (x − 2)(x − 3). Les intersections avec l'axe des abscisses sont donc x = 2 et x = 3. Le discriminant vaut b² − 4ac = 25 − 24 = 1. Il est positif, donc il y a deux racines réelles distinctes. La parabole coupe l'axe des abscisses deux fois. L'axe de symétrie est à mi-chemin entre les racines. C'est x = (2 + 3) / 2 = 2.5.",
      marking: [
        "Factorise ou trouve autrement les deux intersections 2 et 3.",
        "Calcule le discriminant égal à 1 et lit une valeur positive comme deux racines réelles.",
        "Donne l'axe de symétrie x = 2.5, à mi-chemin entre les racines.",
      ],
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Une allée rectangulaire mesure 2 mètres de plus en longueur qu'en largeur. Son aire est de 35 mètres carrés. Former une équation du second degré et la résoudre. Donner la largeur. Expliquer pourquoi une solution est rejetée.",
      modelAnswer:
        "Appelons x la largeur en mètres. La longueur vaut alors x + 2 mètres. Donc x(x + 2) = 35, ce qui donne x² + 2x − 35 = 0. La factorisation donne (x + 7)(x − 5) = 0. Donc x = −7 ou x = 5. Une largeur ne peut pas être négative. La largeur vaut donc 5 m et la longueur 7 m. Vérification : 5 × 7 = 35 mètres carrés.",
      marking: [
        "Définit la largeur comme x, écrit la longueur x + 2, puis forme x(x + 2) = 35.",
        "Réorganise en x² + 2x − 35 = 0 et factorise correctement en (x + 7)(x − 5).",
        "Obtient les deux racines et rejette −7 avec une raison liée à une largeur physique.",
        "Donne la largeur 5 m et vérifie l'aire.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Une scène rectangulaire mesure trois mètres de plus en longueur qu'en largeur. Une règle de sécurité impose une aire d'au moins quarante mètres carrés. Trouver la plus petite largeur entière qui respecte la règle. Expliquer pourquoi la racine négative est rejetée.",
      whyItTransfers:
        "Le cadre est une contrainte de conception, pas une équation de manuel. L'inégalité change ce qui compte comme réponse acceptable. L'élève doit toujours former l'équation du second degré, la résoudre et interpréter les racines dans le contexte.",
      answer:
        "Appelons x la largeur ; x(x + 3) doit être au moins égal à 40. L'équation frontière x² + 3x − 40 = 0 se factorise en (x + 8)(x − 5) = 0, ce qui donne x = 5 ou x = −8. La plus petite largeur entière qui respecte la règle est 5 m ; la racine négative est rejetée car une largeur ne peut pas être négative.",
      marking: [
        "Forme l'expression de l'aire x(x + 3) et pose l'inégalité ou l'équation frontière.",
        "Résout correctement l'équation du second degré et obtient 5 et −8.",
        "Rejette −8 avec une raison liée à la largeur physique.",
        "Choisit 5 comme plus petite largeur entière respectant la règle d'aire.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Factoriser et résoudre x² + 8x + 15 = 0.",
      answer: "(x + 3)(x + 5) = 0, donc x = −3 ou x = −5.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Que t'apprend un discriminant négatif sur la courbe d'une expression du second degré ?",
      answer:
        "La parabole ne coupe pas l'axe des abscisses, donc l'équation n'a aucune racine réelle.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Un rectangle a pour largeur x et pour longueur x + 4. Son aire vaut 21. Former et résoudre l'équation, puis expliquer pourquoi une racine est rejetée.",
      answer:
        "x² + 4x − 21 = 0, donc (x + 7)(x − 3) = 0 et x = 3 ou x = −7. La largeur doit être positive, donc x = 3 et la longueur vaut 7.",
      when: "month-later",
    },
  ],

  summary: [
    "Les racines d'une équation du second degré sont les points où sa parabole rencontre l'axe des abscisses. Il peut y en avoir deux, une ou aucune.",
    "La factorisation transforme un produit égal à zéro en deux équations du premier degré. Un produit n'est nul que si un facteur est nul.",
    "La forme canonique montre le sommet. Le discriminant indique combien de racines réelles existent.",
    "Dans un problème modélisé, résoudre l'algèbre. Puis rejeter toute racine que la situation interdit.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque expression est annoncée en mots et en symboles, avec les parenthèses nommées, et les racines de la courbe sont décrites comme des valeurs sur l'axe des abscisses.",
    },
    {
      need: "dyslexia",
      alternative:
        "Chaque exemple résolu suit les mêmes trois étapes nommées — trouver la paire, écrire les facteurs, poser chaque facteur égal à zéro — pour que la structure reste prévisible quand les nombres changent.",
    },
    {
      need: "colour-vision",
      alternative:
        "Les régions du modèle d'aire portent leur expression écrite en plus de leur ombrage, donc aucune partie ne dépend de la couleur.",
    },
    {
      need: "motor",
      alternative:
        "La leçon demande de taper ou de choisir, pas de glisser ; le modèle d'aire et le graphique restent lisibles sans interaction.",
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
        "Toutes les explications, tous les exemples, tous les exercices et toutes les évaluations sont originaux et appartiennent à OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Programme cité d'après le contenu officiel de mathématiques GCSE pour l'algèbre.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Équipe pédagogique OpenMind",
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
      translator:
        "OpenMind research-based French draft; awaiting native French teacher check",
      lessonVersion: "1.1.0",
    },
  ],
};
