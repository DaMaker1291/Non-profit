import type { AuthoredLesson } from "../../../lesson-contract";

// Version française provisoire — Batch 43. Aucun enseignant francophone natif
// n'a encore relu cette leçon.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "indices-intro",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Mathématiques GCSE, nombre : exposants entiers et fractionnaires, racines et lois des exposants pour multiplier et diviser des puissances",
    level: "Key Stage 3 à GCSE Foundation et Higher",
    note:
      "Périmètre cité d'après le contenu officiel publié de mathématiques GCSE pour le domaine des nombres. La leçon démontre les lois au lieu de demander de les mémoriser, et garde explicite la condition de même base. Aucun texte de programme, de manuel ou de leçon commerciale n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Expliquer qu'un exposant compte des facteurs répétés. Calculer une puissance sans traiter l'exposant comme un multiplicateur.",
      evidence:
        "L'élève dit que 3⁴ vaut 3 × 3 × 3 × 3 = 81 et non 12, explique pourquoi 2¹⁰ vaut 1024 et non 20, et lit 2x³ comme 2 × x³ et non (2x)³.",
    },
    {
      statement:
        "Utiliser les lois de multiplication, de division et de puissance sur des expressions de même base. Dire pourquoi chaque loi est vraie.",
      evidence:
        "L'élève simplifie 3a² × 4a³ en 12a⁵, 8x⁵ ÷ 2x² en 4x³ et (2x³)² × x⁴ en 4x¹⁰, en déduisant l'arithmétique des exposants à partir des copies écrites, et refuse de réunir 2³ × 3² en une seule puissance.",
    },
    {
      statement:
        "Expliquer et calculer les exposants zéro, négatifs et fractionnaires. Les déduire de la loi de division et de l'inverse de la multiplication.",
      evidence:
        "L'élève déduit a⁰ = 1 de aⁿ ÷ aⁿ, calcule 2⁻³ = 1/8, et calcule 27²⁄³ = 9 en prenant la racine cubique avant d'élever au carré, en disant quel nombre est la racine et quel nombre est la puissance.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["order-ops"],
    check: [
      {
        id: "d1",
        question: "Calcule 2 + 3 × 4.",
        answer:
          "14. La multiplication se fait avant l'addition ici. Donc 3 × 4 = 12, puis 2 + 12 = 14. Lire de gauche à droite donnerait 20. C'est la réponse à la question suivante.",
        targets: ["order-ops"],
      },
      {
        id: "d2",
        question: "Calcule (2 + 3) × 4.",
        answer:
          "20. La parenthèse se calcule d'abord. 2 + 3 = 5, puis 5 × 4 = 20. Une parenthèse change l'opération qui agit d'abord. Dans cette leçon, une parenthèse change aussi la base d'une puissance.",
        targets: ["order-ops"],
      },
    ],
  },

  introduction: {
    hook:
      "Une feuille de papier fait environ 0,1 mm d'épaisseur. Plie-la en deux dix fois. La pile ferait 0,1 × 2¹⁰ = 102,4 mm d'épaisseur. C'est à peu près la largeur de ta main. La pile a 1024 couches. Elle n'a pas 10 × 2 = 20 couches. Le petit nombre écrit en haut s'appelle l'exposant. L'exposant compte combien de copies on multiplie. Un doublement répété grandit donc beaucoup plus vite qu'une addition répétée. La même écriture courte montre pourquoi 2⁵ × 2³ = 2⁸. Mais 2⁵ + 2³ vaut 40. La loi de multiplication réunit des copies. L'addition ne le fait pas.",
    why:
      "Un exposant n'est pas une nouvelle opération. C'est une écriture courte d'une multiplication répétée. C'est pourquoi les lois sont simples. Prends a² × a³. En écrivant, on obtient cinq copies de a, donc les comptes s'additionnent. Diviser a⁵ par a² en annule deux. (a²)³, c'est trois groupes de deux copies. Les lois ne valent que si la base est la même. Des copies de nombres différents ne peuvent pas être comptées ensemble. Les exposants zéro, négatifs et fractionnaires ne sont pas trois exceptions séparées. La puissance a⁰ vient de diviser une puissance par elle-même. La puissance a⁻² vient de continuer la soustraction sous zéro. La puissance a¹⁄² vient de demander quel nombre, multiplié par lui-même, donne a. La leçon finit par une vérification pour toute affirmation douteuse. Remplace par un petit nombre. Calcule les deux côtés.",
  },

  explanation: [
    {
      heading: "L'exposant compte des copies. Il ne multiplie pas.",
      paragraphs: [
        "Le symbole aⁿ signifie n copies de a multipliées ensemble. Donc a⁵ = a × a × a × a × a. Le a est la base. La base est le nombre que l'on multiplie. Le 5 est l'exposant. L'exposant compte des copies. Ce n'est pas un multiplicateur. 3⁴ = 3 × 3 × 3 × 3 = 81. Ce n'est pas 3 × 4 = 12. De même, 2¹⁰ = 1024, pas 20. Calculer une puissance, c'est trouver sa valeur. C'est pourquoi les puissances grandissent si vite. Doubler l'exposant élève la valeur au carré, parce que a²ⁿ = (aⁿ)². Doubler un multiplicateur double seulement le résultat.",
        "La notation est déjà présente dans les unités d'aire et de volume. Un carré de côté 5 cm a une aire de 5² = 25 cm². C'est 5 × 5 carrés de 1 cm². Un cube de côté 5 cm a un volume de 5³ = 125 cm³. En algèbre, la même écriture courte garde les expressions brèves. Le produit x · x · x est x³. La puissance n'appartient qu'au nombre sur lequel elle est écrite. Donc 2x³ signifie 2 × x³. Le 2 est le coefficient. Un coefficient est le nombre qui multiplie la partie littérale. Une parenthèse change la base. (2x)³ = 8x³, tandis que 2x³ = 2 × x³.",
      ],
    },
    {
      heading: "Multiplier additionne les comptes. Diviser les soustrait.",
      paragraphs: [
        "Commence par a² × a³ = (a × a)(a × a × a) = a⁵. Les deux groupes de copies sont écrits l'un après l'autre. Leurs comptes s'additionnent donc. En général, aᵐ × aⁿ = aᵐ⁺ⁿ. Cela ne vaut que si la base est la même. Cette condition n'est pas décorative. 2³ × 2² = 2⁵. Mais 2³ × 3² ne peut pas s'écrire comme une seule puissance. Les copies portent sur des nombres différents. Sa valeur est 8 × 9 = 72, pas 6⁵.",
        "La division annule des copies. Divise maintenant a⁵ par a². Deux copies s'annulent, et il en reste trois. Donc aᵐ ÷ aⁿ = aᵐ⁻ⁿ, à condition que a ne soit pas nul. Les coefficients se traitent à part des puissances. Un coefficient n'est pas une puissance de la base. 3a² × 4a³ = (3 × 4)(a² × a³) = 12a⁵. De même, 8x⁵ ÷ 2x² = 4x³. Une puissance élevée à une puissance multiplie les exposants. (a²)³ signifie trois copies de a². Cela fait six copies de a. Donc (aᵐ)ⁿ = aᵐⁿ. C'est une loi différente de la multiplication. Confondre les deux est l'erreur la plus fréquente sur les exposants.",
      ],
    },
    {
      heading: "Les exposants zéro et négatifs continuent le schéma.",
      paragraphs: [
        "La règle est a⁰ = 1 pour toute base non nulle. Ce n'est pas une définition inventée pour combler un trou. Divise aⁿ par aⁿ. Cela donne aⁿ⁻ⁿ = a⁰. Par exemple, 5³ ÷ 5³ = 125 ÷ 125 = 1. Donc 5⁰ = 1. La base ne doit pas être nulle. 0ⁿ ÷ 0ⁿ diviserait par zéro. 0⁰ n'est pas défini. Une valeur n'est pas définie quand la règle ne donne aucune réponse. Zéro à une puissance négative n'est pas défini pour la même raison.",
        "Un exposant négatif signifie un inverse. L'inverse d'un nombre est 1 divisé par ce nombre. Un exposant négatif n'est pas une valeur négative. La loi de soustraction continue sous zéro. 2² ÷ 2⁵ = 2⁻³. La même division vaut 4 ÷ 32 = 1/8. Donc 2⁻³ = 1/8. En général, a⁻ⁿ = 1/aⁿ, à condition que a ne soit pas nul. Le résultat est positif quand a est positif. Les puissances décroissantes de 2 montrent le schéma sans algèbre. 32, 16, 8, 4, 2, 1, 1/2, 1/4. Chaque terme est la moitié du précédent. Un exposant négatif fait passer la puissance sous la barre de fraction. Il ne change pas le signe du résultat.",
      ],
    },
    {
      heading: "Un exposant fractionnaire est une racine. Deux pièges restent.",
      paragraphs: [
        "Un exposant fractionnaire signifie une racine. Une racine est un nombre qui, multiplié par lui-même, donne la base. La racine carrée de a, élevée au carré, donne a. La racine cubique de a, élevée au cube, donne a. La racine quatrième de a donne a quand on l'utilise quatre fois. Si a¹⁄² × a¹⁄² = a¹, alors a¹⁄² multiplié par lui-même donne a. Donc a¹⁄² = √a, pour a ≥ 0. Le dénominateur de la fraction est la racine. Le numérateur est la puissance. Donc aᵐ⁄ⁿ = (ⁿ√a)ᵐ. Alors 16³⁄⁴ = (⁴√16)³ = 2³ = 8. La racine quatrième de 16 est 2. Puis 2 au cube fait 8. De même, 27²⁄³ = (³√27)² = 3² = 9. Un exposant fractionnaire ne signifie pas multiplier par la fraction. 16³⁄⁴ vaut 8, pas 12.",
        "Deux pièges survivent à toutes les règles ci-dessus. Le premier concerne l'endroit où va la puissance. 2x³ signifie 2 × x³. Mais (2x)³ signifie (2x)(2x)(2x) = 8x³. Avec x = 2, le premier vaut 16 et le second 64. Une parenthèse manquante n'est pas une petite différence. Le second piège est d'utiliser une loi sur la mauvaise opération. Multiplier donne a² × a³ = a⁵. Mais a² + a³ n'est pas a⁵. Avec a = 2, cela fait 4 + 8 = 12, tandis que a⁵ vaut 32. Quand une loi est douteuse, remplace par un petit nombre. Substituer, c'est mettre un nombre à la place de la lettre. Puis calcule les deux côtés. Une règle qui échoue pour a = 2 n'est pas une règle.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Chaque loi est visible quand on écrit les copies. La loi de multiplication réunit deux groupes de copies. La loi de division annule des copies. La loi de puissance compte des groupes de copies.",
      notation:
        "a² × a³ = (a·a)(a·a·a) = a⁵   ·   a⁵ ÷ a² = a³   ·   (a²)³ = a⁶   ·   3a² × 4a³ = 12a⁵",
      caption:
        "La première ligne a deux copies, puis trois copies. Cela fait cinq en tout, donc les exposants s'additionnent. La deuxième ligne annule deux des cinq copies. Il en reste trois, donc les exposants se soustraient. La troisième ligne est trois groupes de deux copies. Cela fait six en tout, donc les exposants se multiplient. Le coefficient 3 × 4 est séparé. Il compte des termes entiers, pas des copies de a.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "Une liste décroissante de puissances montre les exposants zéro et négatifs. Ils continuent le même schéma. Ce ne sont pas de nouvelles définitions.",
      notation:
        "2⁵ 32 · 2⁴ 16 · 2³ 8 · 2² 4 · 2¹ 2 · 2⁰ 1 · 2⁻¹ 1/2 · 2⁻² 1/4   ·   chaque terme est le précédent divisé par 2",
      caption:
        "Chaque étape divise par 2. Dépasser 2¹ force 2⁰ = 1. Puis 2⁻¹ = 1/2 et 2⁻² = 1/4. Les valeurs restent positives. Seul l'exposant devient négatif. Un exposant négatif note une division, pas un nombre négatif.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Un exposant fractionnaire se lit en deux parties. Le dénominateur prend la racine. Puis le numérateur élève le résultat à une puissance.",
      notation:
        "16³⁄⁴ = (⁴√16)³ = 2³ = 8   ·   27²⁄³ = (³√27)² = 3² = 9   ·   aᵐ⁄ⁿ = (ⁿ√a)ᵐ",
      caption:
        "L'ordre est un choix, pas une règle. On peut prendre la racine avant ou après la puissance. Prendre la racine d'abord garde les nombres petits. La racine quatrième de 16 est 2, puis 2³ fait 8. Élever d'abord donnerait la racine quatrième de 4096. C'est le même 8, mais plus difficile à voir.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Simplifie 3a² × 4a³. Vérifie le résultat avec a = 2.",
      steps: [
        {
          move: "Multiplie les coefficients : 3 × 4 = 12.",
          why:
            "Le coefficient compte des copies entières de a² et de a³. Ce n'est pas une puissance de a, donc la loi des exposants ne le touche pas. Il se multiplie à part.",
        },
        {
          move: "Additionne les exposants de même base : a² × a³ = a²⁺³ = a⁵.",
          why:
            "Écris les copies. (a × a)(a × a × a) fait cinq copies de a. Le signe de multiplication a déjà réuni les groupes. Les comptes s'additionnent donc, ils ne se multiplient pas.",
        },
        {
          move: "Réunis les deux parties : 3a² × 4a³ = 12a⁵.",
          why:
            "L'expression est un nombre fois une puissance. Le coefficient et la puissance se multiplient, ils ne s'additionnent pas. Écrire 12a⁵ garde le coefficient en dehors de la puissance. C'est ce que signifiait l'expression de départ.",
        },
        {
          move: "Vérifie avec a = 2. L'expression de départ vaut 3 × 4 × 4 × 8 = 384. Et 12a⁵ vaut 12 × 32 = 384.",
          why:
            "Une substitution calcule séparément l'expression de départ et la réponse. Un mauvais coefficient ou un mauvais exposant donnerait deux nombres différents. Un calcul bien présenté ne peut pas le cacher, parce que le 12 et le 5 doivent tous les deux survivre.",
        },
      ],
      answer: "12a⁵",
    },
    {
      id: "w2",
      prompt: "Simplifie (2x³)² × x⁴. Vérifie le résultat avec x = 2.",
      steps: [
        {
          move: "Élève le coefficient au carré. Double l'exposant à l'intérieur de la parenthèse. (2x³)² = 2² × x⁶ = 4x⁶.",
          why:
            "La parenthèse fait de 2x³ la base. La puissance s'applique donc aux deux parties : (2x³)(2x³). Le coefficient est élevé au carré. L'exposant est multiplié, parce que trois copies au carré font six copies.",
        },
        {
          move: "Multiplie par x⁴ : 4x⁶ × x⁴ = 4x⁶⁺⁴ = 4x¹⁰.",
          why:
            "Les deux bases sont maintenant x. La loi de multiplication additionne donc les comptes. Six copies et quatre copies font dix. Le coefficient 4 reste tel quel. La puissance x⁴ n'a pas d'autre coefficient que 1.",
        },
        {
          move: "Vérifie avec x = 2. (2 × 8)² = 256, puis 256 × 16 = 4096. Et 4 × 2¹⁰ = 4 × 1024 = 4096.",
          why:
            "La vérification refait les opérations de départ dans leur ordre. Elle inclut la parenthèse. Elle attrape donc une puissance appliquée à la mauvaise base. Elle attrape aussi un exposant additionné au lieu d'être multiplié.",
        },
      ],
      answer: "4x¹⁰",
    },
    {
      id: "w3",
      prompt: "Calcule 27²⁄³ sans calculatrice.",
      steps: [
        {
          move: "Lis le dénominateur comme une racine. 27¹⁄³ = ∛27 = 3, parce que 3³ = 27.",
          why:
            "Le dénominateur 3 demande quel nombre, élevé au cube, donne 27. C'est la racine cubique. La trouver d'abord garde les nombres petits.",
        },
        {
          move: "Lis le numérateur comme une puissance. Élève la racine à la puissance 2, donc 3² = 9.",
          why:
            "Le numérateur compte combien de copies de la racine on multiplie. Racine d'abord, puis carré, donne le même résultat. Le calcul est plus simple ainsi.",
        },
        {
          move: "Vérifie en retournant l'exposant. 9³⁄² = (√9)³ = 3³ = 27. On retrouve la base, donc 27²⁄³ = 9 est cohérent.",
          why:
            "Les exposants 2/3 et 3/2 ont pour produit 1. L'un défait donc l'autre, et la base doit revenir. Une mauvaise racine ou une mauvaise puissance ne redonnerait pas 27.",
        },
        {
          move: "Énonce le résultat : 27²⁄³ = 9. Le dénominateur 3 a donné la racine 3. Le numérateur 2 a donné le carré 9.",
          why:
            "Dire quelle partie de l'exposant a donné quel nombre rend la méthode réutilisable. Le 9 n'est pas un hasard de 27. C'est la racine cubique élevée au carré.",
        },
      ],
      answer: "9",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "a² × a³ = a⁶, parce qu'on multiplie les exposants quand on multiplie des puissances.",
      whyItFails:
        "Le signe de multiplication a déjà réuni les deux groupes de copies. Les comptes s'additionnent donc. (a × a)(a × a × a) fait cinq copies, pas six. Multiplier les exposants est la règle pour une puissance de puissance. (a²)³ = a⁶ est une autre expression. Essaie a = 2. Alors a² × a³ vaut 4 × 8 = 32. C'est 2⁵, pas 2⁶ = 64.",
      correction:
        "Additionne les exposants quand tu multiplies des puissances de même base. Soustrais-les quand tu divises. Multiplie-les seulement pour une puissance de puissance. Si les trois règles se mélangent, vérifie avec une petite base.",
      contrast: {
        wrong: "a² × a³ = a⁶, donc 2² × 2³ = 64",
        right: "a² × a³ = a⁵, donc 2² × 2³ = 32",
      },
    },
    {
      id: "m2",
      belief:
        "a⁻² est un nombre négatif, parce que l'exposant est négatif.",
      whyItFails:
        "Le signe de l'exposant note une division. Il ne fixe pas le signe de la valeur. Continue les puissances décroissantes de 2. 2⁰ = 1, 2⁻¹ = 1/2 et 2⁻² = 1/4. Toutes sont positives. Un exposant négatif fait passer la puissance sous la barre de fraction. Donc a⁻² = 1/a². Pour une base positive, c'est positif.",
      correction:
        "Réécris un exposant négatif comme un inverse avant de calculer. La règle est a⁻ⁿ = 1/aⁿ. Prends ensuite le signe de la base, pas celui de l'exposant. Une base négative élevée à une puissance paire est positive. C'est une règle séparée, qui concerne la base.",
      contrast: {
        wrong: "2⁻² = −4, parce que l'exposant est négatif",
        right: "2⁻² = 1/2² = 1/4, qui est positif",
      },
    },
    {
      id: "m3",
      belief:
        "2a³ = (2a)³, parce que la puissance s'applique à tout le terme.",
      whyItFails:
        "Une puissance n'appartient qu'au nombre sur lequel elle est écrite. Dans 2a³, la base est a. Le coefficient 2 est en dehors de la puissance. Dans (2a)³, la parenthèse fait de 2a la base. Le 2 est donc aussi élevé au cube. Avec a = 2, 2a³ vaut 2 × 8 = 16. Et (2a)³ vaut 4³ = 64.",
      correction:
        "Écris la parenthèse chaque fois que le coefficient est dans la puissance. Lis 2a³ comme 2 × a³. Lis (2a)³ comme 2³ × a³ = 8a³. Remplacer par une valeur montre la différence tout de suite.",
      contrast: {
        wrong: "2a³ = (2a)³ = 8a³",
        right: "2a³ = 2 × a³, tandis que (2a)³ = 8a³",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Écris 5⁴ × 5³ comme une seule puissance.",
      hint:
        "La base est la même dans les deux facteurs. Compte les copies de 5 : quatre dans la première puissance et trois dans la seconde.",
      answer:
        "5⁷. Les copies sont 5 × 5 × 5 × 5 et 5 × 5 × 5, sept en tout, donc les exposants s'additionnent : 4 + 3 = 7. La valeur est 78 125, qui est 5⁷.",
      feedback: {
        correct:
          "Tu as additionné les comptes parce que les bases étaient les mêmes, ce que dit exactement la loi de multiplication.",
        incorrect:
          "Additionne les exposants au lieu de les multiplier : 5⁴ × 5³ = 5⁴⁺³ = 5⁷. Quatre copies et trois copies font sept copies, tandis que 5¹² serait quatre groupes de trois copies, une autre expression.",
      },
    },
    {
      id: "p2",
      prompt: "Simplifie 8x⁵ ÷ 2x².",
      hint:
        "Divise les coefficients séparément des puissances de x, puis soustrais les exposants parce que l'opération est une division.",
      answer:
        "4x³. Les coefficients donnent 8 ÷ 2 = 4, et les puissances donnent x⁵⁻² = x³. Vérifie avec x = 2 : 8 × 32 = 256 et 2 × 4 = 8, donc le quotient est 32, qui est 4 × 8 = 4x³.",
      feedback: {
        correct:
          "Tu as séparé le coefficient de la puissance, soustrait les exposants, puis vérifié le résultat numériquement.",
        incorrect:
          "Divise les coefficients et soustrais les exposants : 8 ÷ 2 = 4 et 5 − 2 = 3, donc la réponse est 4x³. Multiplier les exposants traiterait la division comme une puissance de puissance, ce qu'elle n'est pas.",
      },
    },
    {
      id: "p3",
      prompt: "Calcule 2⁻³ et 16¹⁄².",
      hint:
        "Un exposant négatif signifie un inverse, donc écris 2⁻³ comme 1/2³ avant de calculer. Un exposant un demi signifie la racine carrée.",
      answer:
        "2⁻³ = 1/2³ = 1/8, soit 0,125. 16¹⁄² = √16 = 4, parce que 4 × 4 = 16. Aucune des deux réponses n'est négative : l'exposant négatif notait une division, et l'exposant fractionnaire notait une racine.",
      feedback: {
        correct:
          "Tu as réécrit l'exposant négatif comme un inverse et l'exposant fractionnaire comme une racine avant de calculer.",
        incorrect:
          "Réécris d'abord : 2⁻³ = 1/2³ = 1/8, pas −8, et 16¹⁄² = √16 = 4. Le signe de l'exposant et sa taille font deux travaux différents.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explique pourquoi a⁰ = 1, pour a ≠ 0. Explique pourquoi a⁻² = 1/a². Utilise la loi de division et un exemple numérique dans chaque cas.",
      modelAnswer:
        "Pars de la loi de division, aᵐ ÷ aⁿ = aᵐ⁻ⁿ. Elle vaut pour a ≠ 0, parce que diviser par zéro n'est pas défini. Si m et n sont égaux, la loi donne aⁿ ÷ aⁿ = aⁿ⁻ⁿ = a⁰. Écris cette division. C'est un nombre divisé par lui-même, ce qui fait 1. Donc a⁰ doit valoir 1. Par exemple, 5³ ÷ 5³ = 125 ÷ 125 = 1. La loi donne 5³⁻³ = 5⁰. Donc 5⁰ = 1. Divise maintenant une puissance plus petite par une plus grande. a² ÷ a⁴ = a²⁻⁴ = a⁻². En écrivant, la division annule deux copies et laisse 1/a². Donc a⁻² = 1/a². Par exemple, 3² ÷ 3⁴ = 9 ÷ 81 = 1/9. La loi donne 3⁻², donc 3⁻² = 1/9. Un exposant négatif vient de la soustraction d'un exposant plus grand à un plus petit. Il note un inverse. Ce n'est pas une valeur négative.",
      marking: [
        "Énonce la loi de division et la condition a ≠ 0.",
        "Déduit a⁰ de aⁿ ÷ aⁿ et donne un exemple numérique comme 5³ ÷ 5³ = 1.",
        "Déduit a⁻² d'une puissance plus petite divisée par une plus grande, ou en continuant le schéma sous zéro.",
        "Donne un exemple numérique comme 3⁻² = 1/9 et dit que la valeur est positive, pas négative.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Simplifie 4x² × 3x⁵.",
      modelAnswer: "12x⁷",
      marking: [
        "Multiplie les coefficients : 4 × 3 = 12.",
        "Additionne les exposants de même base : 2 + 5 = 7, ce qui donne 12x⁷.",
      ],
      check: { accepted: ["12x^7", "12x⁷", "12 x^7", "12x7"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Calcule 27²⁄³.",
      modelAnswer: "9",
      marking: [
        "Prend la racine cubique d'abord : 27¹⁄³ = 3.",
        "Élève la racine au carré : 3² = 9.",
      ],
      check: { accepted: ["9"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Une rumeur commence avec une personne. À chaque heure, chaque personne qui l'a entendue à l'heure précédente la raconte à trois nouvelles personnes. Écris le nombre de personnes qui l'entendent à l'heure n sous forme de puissance. Combien l'entendent à l'heure 4, et combien de personnes en tout l'ont entendue jusque-là, en comptant la première ? Après combien d'heures le nombre de personnes qui l'entendent en une heure dépasse-t-il 100 pour la première fois ? Explique pourquoi la réponse n'est pas 3n. Explique pourquoi le total n'est pas 3⁵.",
      whyItTransfers:
        "La leçon calcule des puissances seules et simplifie des expressions algébriques. Ici, l'élève doit modéliser un processus par une puissance, calculer une heure et un total cumulé, trouver la première heure qui dépasse un seuil, et expliquer deux erreurs différentes : traiter la croissance comme linéaire et traiter le total cumulé comme la puissance suivante. Les lois des exposants sont connues ; construire l'expression et séparer le compte horaire du total courant sont nouveaux.",
      answer:
        "L'heure 0 a 1 = 3⁰ personne, l'heure 1 a 3 = 3¹, l'heure 2 a 9 = 3², donc l'heure n a 3ⁿ nouveaux auditeurs. L'heure 4 a 3⁴ = 81. Le total jusqu'à l'heure 4 est 1 + 3 + 9 + 27 + 81 = 121, soit (3⁵ − 1)/2. L'heure 4 donne 81, moins de 100, et l'heure 5 donne 3⁵ = 243, plus de 100, donc le nombre horaire dépasse 100 pour la première fois à l'heure 5. La réponse n'est pas 3n : à l'heure 4, cela donnerait 12, parce qu'on ajoute trois chaque heure au lieu de multiplier par trois les auditeurs de l'heure précédente. Le total n'est pas 3⁵ = 243 : c'est le nombre de personnes qui l'entendent à l'heure 5 seule, tandis que le total compte toutes les heures, y compris la première, donc il vaut 121.",
      marking: [
        "Écrit le nombre horaire comme 3ⁿ, en identifiant 3 comme multiplicateur et n comme nombre d'heures.",
        "Calcule 3⁴ = 81 pour l'heure 4.",
        "Additionne les heures pour obtenir 121, ou utilise (3⁵ − 1)/2, et distingue le total courant du compte horaire.",
        "Trouve l'heure 5 comme première heure au-dessus de 100 (243) et explique pourquoi 3n et 3⁵ sont deux réponses fausses à deux questions différentes.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Écris a⁵ ÷ a² comme une seule puissance, et dis quelle opération subissent les exposants.",
      answer:
        "a³, parce que cinq copies de a divisées par deux copies en annulent deux et en laissent trois. Les exposants se soustraient : 5 − 2 = 3.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Combien vaut 7⁰, et pourquoi n'est-ce pas 0 ?",
      answer:
        "7⁰ = 1. Diviser 7ⁿ par 7ⁿ donne 7ⁿ⁻ⁿ = 7⁰, et un nombre non nul divisé par lui-même vaut 1. La valeur n'est pas 0 parce que l'exposant compte des copies ; zéro copie d'un facteur laisse l'élément neutre de la multiplication, 1, pas rien.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Calcule 25¹⁄² et 8¹⁄³.",
      answer:
        "25¹⁄² = √25 = 5, parce que 5² = 25. 8¹⁄³ = ∛8 = 2, parce que 2³ = 8. Le dénominateur de l'exposant fractionnaire est la racine.",
      when: "month-later",
    },
  ],

  summary: [
    "aⁿ signifie n copies de a multipliées ensemble. L'exposant compte des copies. Ce n'est pas un multiplicateur, donc 3⁴ = 81, pas 12.",
    "Multiplier des puissances de même base additionne les exposants. Diviser les soustrait. Une puissance de puissance les multiplie. Des bases différentes ne peuvent pas être réunies.",
    "a⁰ = 1 pour a ≠ 0, parce que aⁿ ÷ aⁿ = 1. Et a⁻ⁿ = 1/aⁿ. Un exposant négatif signifie donc un inverse. Il ne signifie pas une valeur négative.",
    "aᵐ⁄ⁿ = (ⁿ√a)ᵐ. Le dénominateur est la racine. Le numérateur est la puissance. Donc 27²⁄³ = 9.",
    "Une puissance n'appartient qu'à sa base. 2x³ = 2 × x³, tandis que (2x)³ = 8x³. Si une loi est douteuse, remplace par un petit nombre. Puis calcule les deux côtés.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque puissance est aussi écrite en mots dans la phrase qui l'entoure (a puissance 5, racine cubique de 27), et chaque développement est donné comme une liste de facteurs, pour qu'aucune réponse ne dépende de la lecture d'un exposant en position haute.",
    },
    {
      need: "low-vision",
      alternative:
        "Les puissances et les racines sont composées dans le texte à la taille choisie par l'élève, et les trois lois sont répétées sous forme de liste simple, pas seulement dans un schéma ou une petite étiquette.",
    },
    {
      need: "dyslexia",
      alternative:
        "Chaque loi est énoncée sur sa propre ligne avec la condition de même base à côté, et la vérification numérique est une routine en deux étapes : remplacer par une petite valeur, calculer les deux côtés, comparer.",
    },
    {
      need: "motor",
      alternative:
        "Toutes les réponses d'exercice et d'évaluation se tapent. Aucun glisser-déposer, dessin ou choix d'exposant n'est nécessaire pour montrer la méthode.",
    },
    {
      need: "no-audio",
      alternative:
        "L'enseignement de la leçon est entièrement écrit. La vidéo facultative du plan n'est nécessaire pour aucun objectif, et son statut de sous-titrage est marqué inconnu plutôt que présenté comme sous-titré.",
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
        "Toutes les explications, exemples, exercices, évaluations et l'exercice de transfert sur la rumeur sont originaux et appartiennent à OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Périmètre cité d'après le contenu officiel publié de mathématiques GCSE pour le domaine des nombres : exposants entiers et fractionnaires.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-09",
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
