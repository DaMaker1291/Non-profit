import type { AuthoredLesson } from "../../../lesson-contract";

// UN RADICAL EST UNE RACINE EXACTE, PAS UN DÉCIMAL QUI ATTEND D'ÊTRE ARRONDI.
//
// La leçon part de la différence entre une approximation et le nombre lui-même :
// 1,414 est proche de la racine carrée de deux, mais son carré ne donne pas
// exactement deux. C'est cette différence qui rend les radicaux utiles. La
// simplification utilise la règle du produit des racines, démontrée en élevant
// les deux membres au carré plutôt qu'affirmée. Rendre rationnel un dénominateur
// est ensuite une multiplication par une forme de 1, choisie pour faire
// disparaître la partie irrationnelle : on multiplie par le radical pour un
// dénominateur à un terme, et par l'expression conjuguée pour un dénominateur à
// deux termes.
//
// La leçon garde trois opérations séparées — simplifier, additionner, rendre
// rationnel — parce que chacune a une raison différente et que les élèves
// appliquent souvent la règle du produit là où elle n'a pas sa place. Le
// transfert utilise une aire exacte pour montrer pourquoi la forme est utile en
// géométrie : la réponse est 3, pas une valeur arrondie qui ressemble à 3.
export const FRENCH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "surds",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Programme de mathématiques, cycle 4 et seconde : racines carrées, simplification de radicaux, somme et produit de radicaux, dénominateur à rendre rationnel",
    level: "Cycle 4 à seconde",
    note:
      "Programme cité d'après les contenus officiels de mathématiques. Toutes les explications, exemples, évaluations et la tâche sur l'aire exacte sont originales. Aucun texte de programme, manuel ou examen n'est reproduit.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Dire ce qu'est un radical. Dire pourquoi une racine exacte peut être plus utile qu'une approximation décimale.",
      evidence:
        "L'élève dit que √2 est irrationnel, que 1,414 n'est qu'une approximation, et que le carré de 1,414 ne redonne pas exactement 2.",
    },
    {
      statement:
        "Simplifier une racine carrée. Sortir le plus grand facteur carré, en utilisant la règle du produit des racines.",
      evidence:
        "L'élève simplifie √72 en 6√2 en écrivant 72 = 36 × 2 et en utilisant √36 = 6, puis simplifie √50 en 5√2.",
    },
    {
      statement:
        "Additionner ou multiplier des radicaux seulement quand la règle le permet. Réunir les radicaux semblables.",
      evidence:
        "L'élève simplifie √18 + √8 en 5√2, tout en rejetant √2 + √3 = √5 et en expliquant pourquoi la somme ne peut pas être réunie.",
    },
    {
      statement:
        "Rendre rationnel un dénominateur qui contient une racine. Utiliser l'expression conjuguée quand le dénominateur a deux termes.",
      evidence:
        "L'élève rend rationnel 6/√3 en 2√3 et 1/(3 + √2) en (3 − √2)/7, en montrant le multiplicateur qui rend le dénominateur rationnel.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["indices-intro"],
    check: [
      {
        id: "d1",
        question: "Que signifie élever un nombre au carré ? Quelle est la racine carrée de 49 ?",
        answer:
          "Élever au carré signifie multiplier un nombre par lui-même. Sept au carré vaut 49. La racine carrée de 49 est 7, car 7 × 7 = 49. Une racine carrée demande quel nombre a été élevé au carré pour donner cette valeur.",
        targets: ["indices-intro"],
      },
      {
        id: "d2",
        question: "Combien vaut 36 × 2 ? Pourquoi est-il utile de décomposer 72 en ces deux facteurs ?",
        answer:
          "36 × 2 = 72. Le facteur 36 est un carré parfait. Sa racine carrée est un nombre entier. Décomposer un nombre en un facteur carré et un reste rend la racine plus simple.",
        targets: ["indices-intro"],
      },
      {
        id: "d3",
        question: "Quelle est la différence entre 2√5 et √10 ?",
        answer:
          "2√5 signifie deux copies de la racine carrée de cinq. √10 est la racine carrée de dix. Ce sont deux nombres différents. 2√5 vaut environ 4,47 et √10 environ 3,16. Un nombre devant un radical le multiplie. On ne l'ajoute pas au nombre sous la racine.",
        targets: ["indices-intro"],
      },
    ],
  },

  introduction: {
    hook:
      "Un carré a une aire de 2 mètres carrés. Son côté mesure la racine carrée de 2 mètres. Aucune fraction n'écrit exactement cette longueur. Le décimal 1,414 continue sans fin et ne se répète jamais. Suppose qu'un artisan arrondisse le côté à 1,4. L'aire devient 1,96 mètre carré. L'erreur grandit quand on multiplie plusieurs longueurs de ce type. Garde le côté sous la forme √2 : le lien reste exact. Un radical est le nombre lui-même, écrit pour rester exact.",
    why:
      "Les radicaux apparaissent chaque fois qu'un calcul défait un carré. Cela arrive dans le théorème de Pythagore, la formule des équations du second degré, la trigonométrie et les aires exactes. Arrondir trop tôt transforme une simplification exacte en petite erreur. Cela cache aussi la structure de la réponse. Simplifier rend les radicaux comparables. √50 et 5√2 sont le même nombre. Le voir permet d'additionner ou de simplifier correctement. Les règles ne sont pas une algèbre séparée. Elles viennent du carré et de la règle du produit.",
  },

  explanation: [
    {
      heading: "Une racine exacte est un nombre, pas un décimal",
      paragraphs: [
        "La racine carrée d'un nombre est la valeur qui donne ce nombre quand on l'élève au carré. Neuf est le carré de trois, donc la racine carrée de 9 est 3. La racine carrée de 2 est le nombre positif dont le carré vaut 2. Aucune fraction n'a pour carré exactement 2. Un tel nombre est dit irrationnel. Son écriture décimale ne s'arrête jamais et ne se répète jamais. √2 garde donc la valeur exacte. La valeur exacte est le nombre lui-même, pas une copie arrondie. Le décimal 1,414 ne garde que quatre décimales. C'est une approximation. Il est proche, mais ce n'est pas le même nombre. Une racine laissée sous le signe racine s'appelle un radical. Un radical garde la valeur exacte.",
        "Élève le côté au carré pour voir pourquoi cela compte. Un côté de √2 donne une aire de exactement 2. Arrondis le côté à 1,414 et l'aire devient 1,999396. La réponse devrait être un nombre entier. Elle est maintenant légèrement trop petite. Un petit écart peut grandir. Multiplie plusieurs longueurs arrondies et les écarts se multiplient aussi. Garde plutôt la forme exacte. Arrondis une seule fois, à la fin. Tu choisis alors où l'arrondi se produit.",
        "Un radical peut être simplifié sans être approximé. 72 vaut 36 × 2, et √36 vaut 6. Donc √72 = 6√2. La valeur n'a pas changé. Seule l'écriture a changé. La forme plus simple montre la structure. Elle rend aussi deux radicaux plus faciles à comparer.",
      ],
    },
    {
      heading: "La règle du produit sort un facteur carré",
      paragraphs: [
        "La règle du produit dit √(a × b) = √a × √b. Elle fonctionne quand a et b sont positifs ou nuls. Ce n'est pas une devinette. Élève le membre de droite au carré pour le voir. √a × √b × √a × √b donne a × b. Les deux membres sont positifs ou nuls. Le même carré signifie le même nombre. La règle est donc vraie. C'est ainsi qu'un facteur carré sort d'une racine. Un nombre carré, aussi appelé carré parfait, est un entier multiplié par lui-même.",
        "Pour √72, cherche le plus grand facteur carré. Les facteurs d'un nombre sont les entiers qui le donnent par multiplication. 36 et 2 sont des facteurs, et 36 est un carré. Donc √72 = √36 × √2 = 6√2. Choisir 9 × 8 donne 3√8. C'est juste mais inachevé, car 8 contient encore le carré 4. Le plus grand facteur carré donne la forme la plus simple. Vérifie toujours qu'aucun facteur carré ne reste.",
        "La règle fonctionne aussi dans l'autre sens, pour multiplier. √3 × √12 = √36 = 6. √5 × √5 = 5, car deux racines égales donnent le nombre lui-même. Un nombre devant se multiplie séparément. Ce nombre s'appelle le coefficient. 2√3 × 4√5 = 8√15. Les coefficients se multiplient entre eux. Les nombres sous les racines se multiplient entre eux. Ils ne se croisent pas.",
      ],
    },
    {
      heading: "On ne peut additionner que des radicaux semblables",
      paragraphs: [
        "L'addition fonctionne comme la réduction de termes semblables. 3√2 + 4√2 = 7√2, car il y a sept copies d'un même radical. √2 + √3 est différent. Les deux racines sont des nombres différents. Leur somme n'est pas la racine de la somme. Vérifie avec des décimaux. √2 + √3 vaut environ 3,146. √5 vaut environ 2,236. Les deux sont très éloignés : la règle est fausse. Des radicaux qui ont le même nombre sous la racine sont des radicaux semblables.",
        "Deux radicaux qui semblent différents peuvent devenir semblables. √18 = 3√2 et √8 = 2√2. Donc √18 + √8 = 5√2. Simplifie chaque racine d'abord, à chaque fois. Le radical commun peut être caché dans un plus grand nombre. Un changement de coefficient ne change pas le radical. Seul le nombre sous la racine le fait.",
        "√2 + √8 peut être simplifié, car le second terme contient √2. √2 + √3 ne peut pas l'être. Le test porte sur la partie sous la racine, une fois tous les facteurs carrés sortis. Si ces parties sont identiques, réunis les coefficients. Sinon, laisse la somme telle quelle. Une somme exacte non réunie est une réponse finie. Ce n'est pas une erreur.",
      ],
    },
    {
      heading: "Rendre rationnel ne change pas la valeur",
      paragraphs: [
        "Une racine au dénominateur d'une fraction est autorisée. Le nombre du bas d'une fraction s'appelle le dénominateur. Ces fractions sont difficiles à comparer ou à additionner. Rendre rationnel un dénominateur, c'est le réécrire avec un nombre entier en bas. Multiplie le haut et le bas par la même chose. C'est une multiplication par 1 : la valeur ne change pas. Pour 6/√3, multiplie les deux par √3. Le haut devient 6√3 et le bas devient 3. La réponse est 2√3.",
        "Un dénominateur comme 3 + √2 demande un autre multiplicateur. √2 seul ne suffit pas, car le bas est une somme. L'expression conjuguée est la même somme avec le signe du milieu changé. Ici, c'est 3 − √2. Multiplie les deux : 9 − 2 = 7, un nombre entier. Les termes croisés s'annulent. C'est la différence de deux carrés. La formule est (a + b)(a − b) = a² − b². Les deux carrés restent, les termes croisés disparaissent. Multiplie le haut par la même expression conjuguée. Donc 1/(3 + √2) = (3 − √2)/7.",
        "Trouve l'expression conjuguée en changeant le signe entre les termes. Ne change pas le signe de tout le dénominateur. Pour 5 − √3, l'expression conjuguée est 5 + √3. Leur produit vaut 25 − 3 = 22. Un mauvais signe laisse un radical en bas. Il change aussi généralement la valeur. Vérifie avec un décimal avant et après. Une mise au même dénominateur correcte donne le même décimal, sous une nouvelle forme.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Un facteur carré peut sortir d'une racine. La racine d'un produit est le produit des racines. C'est la règle du produit. Le plus grand facteur carré donne le radical le plus simple.",
      notation: "√72 = √(36 × 2) = √36 × √2 = 6√2",
      caption:
        "Le facteur 36 est un carré parfait. Sa racine est l'entier 6. Le facteur 2 n'a pas d'autre facteur carré que 1. 6√2 est donc entièrement simplifié.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "Des radicaux semblables s'additionnent en réunissant les coefficients. Des radicaux différents restent séparés. Simplifie d'abord : un radical commun peut apparaître.",
      notation: "√18 + √8 = 3√2 + 2√2 = 5√2   ·   √2 + √3 ne peut pas être réuni",
      caption:
        "La première somme contient cinq copies d'un même radical. La seconde contient deux radicaux différents. Leur somme n'est pas la racine de la somme.",
    },
    {
      id: "r3",
      kind: "maths.proof",
      body:
        "Rendre rationnel, c'est multiplier par une forme de 1. Avec deux termes en bas, l'expression conjuguée fait disparaître les termes croisés.",
      notation: "1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7",
      caption:
        "Le bas devient 7, car les termes en racine s'annulent. Le haut change aussi. La valeur de la fraction ne change pas, car elle a été multipliée par 1.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "Élever au carré permet de comparer deux expressions avec des radicaux. Une expression est une somme ou un produit sans signe égal. Deux expressions positives qui ont des carrés différents sont des nombres différents.",
      notation: "(√2 + √3)² = 5 + 2√6 ≈ 9,899   ·   (√5)² = 5",
      caption:
        "Le carré de √2 + √3 est bien au-dessus de 5. Donc √2 + √3 n'est pas √5. Le terme croisé 2√6 en est la raison.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Simplifie √72.",
      steps: [
        {
          move: "Cherche le plus grand facteur carré de 72. 36 × 2 = 72, et 36 est un carré.",
          why:
            "Un facteur carré transforme une partie de la racine en nombre entier. Le plus grand donne la réponse la plus simple.",
        },
        {
          move: "Utilise la règle du produit. √72 = √36 × √2.",
          why:
            "La racine d'un produit est le produit des racines. Le facteur carré peut donc sortir de la racine.",
        },
        {
          move: "√36 vaut 6, donc la réponse est 6√2.",
          why:
            "Six est exact. La racine de 2 reste, car 2 n'a pas de facteur carré.",
        },
        {
          move: "Vérifie que 2 n'a pas de facteur carré supérieur à 1. 6√2 est alors entièrement simplifié.",
          why:
            "Un facteur carré resté à l'intérieur signifierait qu'il reste du travail. La vérification montre que la forme est complète.",
        },
      ],
      answer: "6√2",
    },
    {
      id: "w2",
      prompt: "Simplifie √18 + √8.",
      steps: [
        {
          move: "Simplifie chaque racine. √18 = √(9 × 2) = 3√2, et √8 = √(4 × 2) = 2√2.",
          why:
            "Simplifier d'abord montre le radical commun. Sans cela, les deux termes semblent différents.",
        },
        {
          move: "Les deux termes contiennent √2. Réunis les coefficients : 3 + 2 = 5, donc la somme est 5√2.",
          why:
            "Le coefficient compte les copies d'un même radical. C'est la même chose que réduire des termes semblables.",
        },
        {
          move: "Vérifie avec des décimaux : 4,243 + 2,828 = 7,071, et 5√2 vaut 7,071.",
          why:
            "Une vérification décimale montre que la forme réunie a la même valeur que la somme.",
        },
      ],
      answer: "5√2",
    },
    {
      id: "w3",
      prompt: "Rends rationnel le dénominateur de 1/(3 + √2).",
      steps: [
        {
          move: "Multiplie le haut et le bas par l'expression conjuguée, 3 − √2.",
          why:
            "Ce choix fait s'annuler les termes en racine. Le bas devient alors un nombre entier.",
        },
        {
          move: "Développe le bas : (3 + √2)(3 − √2) = 9 − 2 = 7.",
          why:
            "Les deux parenthèses forment une différence de deux carrés. Les termes croisés s'annulent.",
        },
        {
          move: "Le haut devient 3 − √2, donc la fraction est (3 − √2)/7.",
          why:
            "Le haut doit recevoir le même multiplicateur. Cela garde la même valeur.",
        },
        {
          move: "Vérifie : 1/(3 + 1,414) vaut environ 0,2265, et (3 − 1,414)/7 vaut environ 0,2265.",
          why:
            "Le décimal ne change pas. Rendre rationnel a changé la forme, pas la valeur.",
        },
      ],
      answer: "(3 − √2)/7",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "La racine carrée d'une somme est la somme des racines carrées. Donc √2 + √3 = √5.",
      whyItFails:
        "Élève les deux membres au carré pour voir l'erreur. Le carré de √5 vaut 5. Le carré de √2 + √3 vaut 5 + 2√6, soit environ 9,899. Le terme croisé manque dans la règle proposée. Les deux membres ne sont donc pas égaux. Les décimaux le confirment : √2 + √3 vaut environ 3,146 et √5 environ 2,236.",
      correction:
        "La règle du produit sert à multiplier, pas à additionner. Additionne des radicaux seulement quand ils sont semblables. Laisse les sommes différentes sous forme exacte. N'invente pas une racine réunie.",
      contrast: {
        wrong: "√2 + √3 = √5",
        right: "√2 + √3 reste tel quel ; √2 × √3 = √6 car la règle du produit s'applique",
      },
    },
    {
      id: "m2",
      belief: "Un coefficient devant un radical peut entrer à l'intérieur. Il suffit de l'ajouter au nombre sous la racine.",
      whyItFails:
        "2√5 signifie 2 × √5. Cela ne signifie pas √(5 + 2). Pour faire entrer le 2, élève-le d'abord au carré. 2√5 = √(4 × 5) = √20. L'ajouter donne √7, un nombre bien plus petit. Pour sortir un facteur carré, prends sa racine carrée. √20 = √(4 × 5) = 2√5. Le coefficient multiplie. Seuls le carré et la racine carrée gardent la valeur.",
      correction:
        "Élève un nombre au carré avant de le faire entrer sous une racine. Prends une racine carrée pour sortir un facteur carré. L'ajouter, le soustraire ou le diviser change la valeur.",
      contrast: {
        wrong: "2√5 = √7",
        right: "2√5 = √20, car le carré de 2 vaut 4 et 4 × 5 = 20",
      },
    },
    {
      id: "m3",
      belief: "Pour rendre rationnel un dénominateur, il suffit de multiplier par le radical, même quand le bas a deux termes.",
      whyItFails:
        "Prends 3 + √2 et multiplie par √2. Tu obtiens 3√2 + 2, et un radical est encore là. Le bas est une somme : un seul facteur ne peut pas l'effacer. Il faut l'expression conjuguée, 3 − √2. Les termes croisés s'annulent alors, grâce à la différence de deux carrés.",
      correction:
        "Utilise le radical lui-même pour un dénominateur à un terme, comme √3. Utilise l'expression conjuguée pour un dénominateur à deux termes, comme 3 + √2. Multiplie le haut et le bas par la même chose.",
      contrast: {
        wrong: "1/(3 + √2) se rend rationnel en multipliant par √2",
        right: "1/(3 + √2) se rend rationnel en multipliant par (3 − √2)/(3 − √2)",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Simplifie √50.",
      hint: "Cherche le plus grand facteur carré de 50. Les carrés sont 1, 4, 9, 16, 25, 36 et 49.",
      answer: "5√2, car 50 = 25 × 2 et √25 = 5.",
      feedback: {
        correct:
          "Tu as sorti le plus grand facteur carré et laissé la racine irréductible de 2 : le radical est entièrement simplifié.",
        incorrect:
          "Le plus grand facteur carré de 50 est 25, pas 5. √50 = √25 × √2 = 5√2, et 2 n'a plus de facteur carré.",
      },
    },
    {
      id: "p2",
      prompt: "Simplifie √75 + √12.",
      hint: "Simplifie chaque racine séparément. Cherche le plus grand facteur carré de 75 et de 12, puis regarde si les radicaux restants sont identiques.",
      answer: "7√3, car √75 = 5√3 et √12 = 2√3.",
      feedback: {
        correct:
          "Les deux racines contiennent √3 après simplification : les coefficients 5 et 2 donnent 7.",
        incorrect:
          "√75 = √(25 × 3) = 5√3 et √12 = √(4 × 3) = 2√3. La somme est 7√3, pas √87 ; contrairement à la règle du produit, l'addition ne réunit pas les nombres sous les racines.",
      },
    },
    {
      id: "p3",
      prompt: "Rends rationnel 8/√2.",
      hint: "Multiplie le numérateur et le dénominateur par √2. Le dénominateur devient 2, puis la fraction peut être simplifiée.",
      answer: "4√2",
      feedback: {
        correct:
          "Multiplier par √2/√2 donne 8√2/2, qui se simplifie en 4√2.",
        incorrect:
          "Le dénominateur devient 2, pas 1 : le numérateur 8√2 est divisé par 2. La réponse est 4√2, pas 8√2 ni 4.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Simplifie √98.",
      modelAnswer: "7√2",
      marking: [
        "Trouve le plus grand facteur carré 49 et écrit √98 = √49 × √2.",
        "Remplace √49 par 7 et laisse √2 dans la réponse.",
      ],
      check: { accepted: ["7√2", "7 sqrt 2", "7sqrt2"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un élève écrit √2 + √8 = √10. Explique pourquoi c'est faux. Donne la bonne somme simplifiée. Décris un test qui permettrait de repérer l'erreur.",
      modelAnswer:
        "L'élève a additionné les nombres sous les racines. Mais la racine carrée d'une somme n'est pas la somme des racines carrées. Simplifie d'abord √8 : √8 = √(4 × 2) = 2√2. Alors √2 + 2√2 = 3√2. La proposition √10 vaut environ 3,162. 3√2 vaut environ 4,243. Les valeurs diffèrent. Élève les deux membres au carré, ou compare les décimaux, pour repérer l'erreur. Le carré de √2 + √8 contient un terme croisé. √10 n'en a pas.",
      marking: [
        "Dit que les racines ne s'additionnent pas en additionnant les radicandes.",
        "Simplifie √8 en 2√2 et réunit les radicaux semblables pour obtenir 3√2.",
        "Utilise un contrôle décimal ou un carré pour montrer que √10 et 3√2 sont différents.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Rends rationnel le dénominateur de 10/√5.",
      modelAnswer: "2√5",
      marking: [
        "Multiplie le numérateur et le dénominateur par √5.",
        "Simplifie 10√5/5 en 2√5.",
      ],
      check: { accepted: ["2√5", "2 sqrt 5", "2sqrt5"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Rends rationnel le dénominateur de 5/(2 + √3). Montre l'expression conjuguée. Développe le dénominateur. Vérifie le résultat avec des décimaux.",
      modelAnswer:
        "Multiplie le haut et le bas par l'expression conjuguée, 2 − √3. Cela donne 5(2 − √3)/((2 + √3)(2 − √3)). Le bas vaut 4 − 3 = 1. Le résultat est donc 5(2 − √3) = 10 − 5√3. Vérifie avec des décimaux. 5/(2 + 1,732) vaut environ 1,340. 10 − 5(1,732) vaut aussi environ 1,340. La valeur est donc inchangée.",
      marking: [
        "Choisit l'expression conjuguée 2 − √3, pas seulement √3.",
        "Développe le dénominateur comme une différence de carrés pour obtenir 1.",
        "Multiplie le numérateur par la même expression conjuguée et donne 10 − 5√3.",
        "Vérifie le résultat numériquement ou par substitution.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un rectangle a pour côtés √7 + 2 mètres et √7 − 2 mètres. Calcule son aire exactement. Montre que le résultat est un nombre entier. Explique pourquoi les deux côtés ne peuvent pas être rationnels.",
      whyItTransfers:
        "L'élève doit multiplier deux radicaux conjugués, reconnaître la différence de deux carrés et interpréter le résultat exact dans un contexte géométrique. Les côtés sont irrationnels séparément, mais leur produit est rationnel : c'est une propriété des expressions conjuguées, pas une coïncidence. La tâche demande aussi une raison, pas seulement un nombre.",
      answer:
        "Aire = (√7 + 2)(√7 − 2) = 7 − 4 = 3 mètres carrés. Les termes croisés +2√7 et −2√7 s'annulent car les parenthèses sont conjuguées : il reste la différence des carrés. Une aire entière ne rend pas chaque côté rationnel : √7 est irrationnel, et ajouter ou soustraire 2 ne supprime pas cette partie irrationnelle. Le produit est rationnel parce que les parties irrationnelles sont égales et opposées.",
      marking: [
        "Multiplie les deux binômes et annule correctement les termes croisés.",
        "Obtient l'aire exacte 3 mètres carrés.",
        "Explique que chaque côté contient √7 et est donc irrationnel, tandis que leur produit est rationnel car les parenthèses sont conjuguées.",
        "Donne le résultat avec l'unité d'aire.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Simplifie √45.",
      answer: "3√5, car 45 = 9 × 5 et √9 = 3.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Simplifie √12 + √27.",
      answer:
        "√12 = 2√3 et √27 = 3√3, donc la somme est 5√3. Les racines deviennent semblables après simplification.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Rends rationnel 3/(2 − √3).",
      answer:
        "Multiplie par (2 + √3)/(2 + √3). Le dénominateur devient 4 − 3 = 1, donc le résultat est 3(2 + √3) = 6 + 3√3.",
      when: "month-later",
    },
  ],

  summary: [
    "Un radical est une racine exacte. Un décimal n'est qu'une approximation, même avec beaucoup de décimales.",
    "Simplifie une racine en sortant le plus grand facteur carré. √72 = 6√2 et √50 = 5√2.",
    "Additionne seulement des radicaux semblables. Simplifie d'abord, et n'additionne jamais les nombres sous les racines.",
    "Multiplie avec la règle du produit. Les coefficients restent devant et les racines restent à l'intérieur.",
    "Rends rationnel un dénominateur à un terme avec le radical. Rends rationnel un dénominateur à deux termes avec son expression conjuguée. Les deux sont des multiplications par 1.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Chaque radical est lu comme la racine carrée d'un nombre, et chaque coefficient est dit comme un multiplicateur, pour que « deux racine de cinq » ne soit pas confondu avec la racine de vingt-cinq.",
    },
    {
      need: "dyslexia",
      alternative:
        "La simplification est présentée en trois lignes courtes — factoriser, séparer la racine, calculer la racine carrée — plutôt qu'en une seule chaîne dense de symboles.",
    },
    {
      need: "low-vision",
      alternative:
        "Le signe radical et le radicande sont écrits dans le même texte agrandi que la prose, et la notation est disponible comme formule lue plutôt que comme un petit glyphe.",
    },
    {
      need: "motor",
      alternative:
        "Toutes les réponses se saisissent au clavier ; aucun déplacement de facteurs hors d'une racine ni simplification interactive n'est nécessaire.",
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
        "Tous les textes d'enseignement, exemples, évaluations et la tâche sur le rectangle conjugué sont originaux.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Programme cité d'après les contenus officiels de mathématiques pour les radicaux.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-11",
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
