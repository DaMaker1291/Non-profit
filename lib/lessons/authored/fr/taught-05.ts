import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const FRENCH_TAUGHT_05: Record<string, TaughtLesson> = {
  "order-ops": {
    hook:
      "Deux personnes lisent la même expression : 2 + 3 × 4. L'une trouve 20 et l'autre 14. Aucune n'a fait d'erreur de calcul. Elles ne sont pas d'accord sur l'opération à faire d'abord, et une expression écrite n'a pas de ton de voix pour trancher.",
    why:
      "Un ordre des opérations convenu permet à chaque lecteur d'obtenir la même valeur. La multiplication passe avant l'addition parce qu'un produit est déjà une seule quantité. Les parenthèses permettent à un problème de dire quelle quantité il vise. Connaître l'ordre et la raison permet de lire, calculer et construire des expressions avec assurance.",
    sections: [
      {
        heading: "Une expression doit avoir un seul sens",
        paragraphs: [
          "Une expression qui contient plusieurs opérations a besoin d'une lecture convenue. Les priorités opératoires sont cet accord. Sans elles, 2 + 3 × 4 pourrait se lire de gauche à droite comme 5 × 4 = 20, ou en calculant d'abord le produit comme 2 + 12 = 14. Les calculatrices et les tableurs suivent le même ordre convenu.",
          "La multiplication se groupe plus fort parce qu'un produit est une seule quantité. Trois fois quatre font douze, soit quatre groupes de trois. Le 2 placé devant s'ajoute une fois à cette quantité entière. Lire de gauche à droite traite le 3 comme un nombre à additionner avant de multiplier, ce qui change l'expression.",
        ],
        keyTerms: ["priorités opératoires", "opération", "produit"],
        question: "Quelle est la valeur de 2 + 3 × 4 ?",
        choices: [
          c("14", true, "On multiplie d'abord : 3 × 4 = 12, puis on ajoute 2 pour obtenir 14."),
          c("20", false, "Cela additionne 2 + 3 d'abord. La multiplication passe avant l'addition : 3 × 4 doit donc être calculé en premier."),
          c("24", false, "Cela multiplie tous les nombres. Seuls 3 et 4 sont multipliés, puis on ajoute 2."),
          c("9", false, "Cela additionne 2 + 3 puis ajoute 4. L'expression contient un signe de multiplication."),
        ],
        why: "Le produit 3 × 4 est une quantité de 12, et le 2 s'y ajoute une fois.",
        rule: "Une expression a une seule valeur convenue : fais la multiplication avant l'addition parce qu'un produit est une seule quantité.",
        formula: {
          notation: "2 + 3 × 4\n= 2 + 12\n= 14\n(2 + 3) × 4 = 20",
          meaning: "La multiplication est calculée en premier. Une parenthèse changerait la partie traitée comme une seule quantité.",
          example: "Pour 4 + 3 × 5, calcule 3 × 5 = 15 puis ajoute 4 pour obtenir 19. Avec des parenthèses, (4 + 3) × 5 = 35.",
        },
        quickGo: q(
          "Combien font 5 + 2 × 6 ?",
          [
            c("17", true, "On multiplie 2 × 6 = 12 d'abord, puis on ajoute 5 pour obtenir 17."),
            c("42", false, "Cela additionne 5 + 2 = 7 d'abord puis multiplie par 6. La multiplication doit passer en premier."),
            c("30", false, "Cela multiplie 5 × 6 et ignore le 2. Le produit est 2 × 6 = 12, puis on ajoute 5."),
            c("12", false, "Cela calcule 2 × 6 mais oublie d'ajouter le 5."),
          ],
          "La multiplication 2 × 6 se fait avant l'addition.",
        ),
      },
      {
        heading: "Parenthèses, puis puissances, puis multiplications et divisions",
        paragraphs: [
          "L'ordre est le suivant : d'abord les parenthèses, puis les puissances, puis les multiplications et les divisions, puis les additions et les soustractions. On commence par les parenthèses les plus intérieures. La multiplication et la division ont le même rang : quand les deux apparaissent, on avance de gauche à droite. L'addition et la soustraction ont aussi le même rang et se font de gauche à droite.",
          "Une puissance est une écriture courte d'une multiplication répétée. Dans 2³, la base est 2 et l'exposant 3 signifie 2 × 2 × 2 = 8. On calcule la puissance avant de multiplier le résultat par ce qui l'entoure. La division et la multiplication ont le même rang : 12 ÷ 3 × 2 = 4 × 2 = 8, et non 2 ; la division ne s'applique qu'au nombre placé juste après elle.",
        ],
        keyTerms: ["parenthèses", "puissance", "base", "de gauche à droite"],
        question: "Combien font 3 + 2³ × 2 ?",
        choices: [
          c("19", true, "La puissance 2³ = 8. Ensuite 8 × 2 = 16, et 3 + 16 = 19."),
          c("22", false, "Cela additionne 3 + 8 = 11 d'abord puis double le résultat. La multiplication passe avant l'addition."),
          c("16", false, "Cela calcule 2³ × 2 = 16 mais laisse de côté le 3."),
          c("11", false, "Cela calcule 3 + 2³ = 11 mais ne multiplie pas par le 2 à la fin."),
        ],
        why: "On calcule la puissance d'abord, puis la multiplication, puis l'addition.",
        rule: "On avance dans l'ordre : parenthèses, puissances, multiplications et divisions, puis additions et soustractions ; on lit de gauche à droite seulement pour des opérations du même rang.",
        formula: {
          notation:
            "3 + 2³ × 2\n= 3 + 8 × 2\n= 3 + 16\n= 19\n36 ÷ (2 + 4) × 3 = 36 ÷ 6 × 3 = 6 × 3 = 18",
          meaning:
            "La puissance est calculée avant la multiplication, et la parenthèse avant la division. Les opérations du même rang se font de gauche à droite.",
          example:
            "Dans 36 ÷ (2 + 4) × 3, la parenthèse donne 6. Ensuite 36 ÷ 6 = 6 et 6 × 3 = 18.",
        },
        quickGo: q(
          "Calcule 20 ÷ 5 × 2.",
          [
            c("8", true, "La division et la multiplication ont le même rang : on avance de gauche à droite. 20 ÷ 5 = 4, puis 4 × 2 = 8."),
            c("2", false, "Cela multiplie 5 × 2 d'abord. La division et la multiplication ont le même rang : il faut diviser d'abord, depuis la gauche."),
            c("4", false, "Cela divise 20 par 5 puis s'arrête. Il reste un × 2 à appliquer."),
            c("40", false, "Cela multiplie par 2 avant de diviser par 5. De gauche à droite, la division passe en premier."),
          ],
          "La division et la multiplication ont le même rang ; on lit de gauche à droite.",
        ),
      },
      {
        heading: "Tu peux ajouter des parenthèses, pas seulement les respecter",
        paragraphs: [
          "On peut ajouter des parenthèses pour dire quelle partie d'une expression forme une seule quantité. Les mêmes nombres peuvent donner des valeurs différentes selon le groupement : 3 + 4 × 5 = 23, tandis que (3 + 4) × 5 = 35. Les parenthèses servent à exprimer le groupement voulu ; ce n'est pas seulement une règle à respecter.",
          "Pour choisir où placer les parenthèses, pars de la valeur visée et remonte le calcul. Dans 8 + 2 × 5, la valeur sans parenthèses est 18. Pour obtenir 50, l'addition doit être groupée d'abord : (8 + 2) × 5. Après avoir écrit une parenthèse, tu peux substituer les nombres pour vérifier que la valeur obtenue est bien celle que tu voulais.",
        ],
        keyTerms: ["parenthèses", "substituer", "groupement"],
        question: "Où faut-il placer les parenthèses pour que 3 + 4 × 5 soit égal à 35 ?",
        choices: [
          c("(3 + 4) × 5", true, "La parenthèse donne 7, et 7 × 5 = 35."),
          c("3 + (4 × 5)", false, "Cela entoure la multiplication, qui se fait déjà en premier : la valeur reste 23."),
          c("(3 + 4 × 5)", false, "Entourer toute l'expression n'ajoute aucun groupement nouveau. La multiplication passe toujours d'abord et la valeur est 23."),
          c("Aucune parenthèse", false, "Sans parenthèses, 4 × 5 se fait d'abord et la valeur est 23, pas 35."),
        ],
        why: "Grouper 3 + 4 d'abord donne 7, puis multiplier par 5 donne la cible 35.",
        rule: "Les parenthèses fixent la partie d'une expression qui forme une seule quantité ; partir de la cible montre où elles doivent aller.",
        formula: {
          notation:
            "3 + 4 × 5 = 23\n(3 + 4) × 5 = 7 × 5 = 35\n6 + 2 × 3 = 12\n(6 + 2) × 3 = 8 × 3 = 24",
          meaning:
            "Déplacer une parenthèse change le groupement sans changer les nombres. La partie groupée est calculée en premier.",
          example:
            "Les nombres 6, 2 et 3 donnent 12 sans parenthèses et 24 avec des parenthèses autour de l'addition. Les nombres n'ont pas changé ; le groupement, si.",
        },
        quickGo: q(
          "Place des parenthèses pour que 8 + 2 × 5 soit égal à 50.",
          [
            c("(8 + 2) × 5", true, "La parenthèse donne 10, et 10 × 5 = 50."),
            c("8 + (2 × 5)", false, "Cela entoure la multiplication, qui se fait déjà en premier. La valeur reste 18."),
            c("(8 + 2 × 5)", false, "Entourer toute l'expression ne change rien. La multiplication passe toujours d'abord, ce qui donne 18."),
            c("Aucune parenthèse", false, "Sans parenthèses, la valeur est 8 + 10 = 18, pas 50."),
          ],
          "Il faut grouper l'addition pour qu'elle se fasse avant la multiplication.",
        ),
      },
    ],
    summary: [
      "Peux-tu expliquer pourquoi la multiplication passe avant l'addition ?",
      "Peux-tu suivre l'ordre : parenthèses, puissances, multiplications et divisions, puis additions et soustractions ?",
      "Peux-tu avancer de gauche à droite à l'intérieur d'un même rang ?",
      "Peux-tu ajouter des parenthèses pour atteindre une valeur visée et vérifier le résultat ?",
    ],
  },

  "indices-intro": {
    hook:
      "Une feuille de papier fait environ 0,1 mm d'épaisseur. Plie-la en deux dix fois. La pile aurait-elle 10 × 2 = 20 couches, ou beaucoup plus ?",
    why:
      "Un exposant est une écriture courte d'une multiplication répétée, pas une nouvelle opération. Les lois des exposants viennent du comptage des copies de la même base et s'étendent au zéro, aux exposants négatifs et aux exposants fractionnaires.",
    sections: [
      {
        heading: "L'exposant compte des copies. Il ne multiplie pas.",
        paragraphs: [
          "Le symbole aⁿ signifie n copies de a multipliées ensemble. Dans a⁵ = a × a × a × a × a, a est la base, le nombre que l'on multiplie, et 5 est l'exposant. L'exposant compte des copies ; ce n'est pas un multiplicateur. Ainsi 3⁴ = 3 × 3 × 3 × 3 = 81, et non 3 × 4 = 12.",
          "Les puissances grandissent vite : 2¹⁰ = 1024, pas 20, et doubler l'exposant élève la valeur au carré. La notation apparaît dans les unités comme 5² = 25 cm² pour l'aire et 5³ = 125 cm³ pour le volume. En algèbre, x · x · x = x³. Un coefficient est le nombre qui multiplie la partie littérale : 2x³ signifie 2 × x³, tandis que (2x)³ = 8x³ parce que la parenthèse met le 2 dans la puissance.",
        ],
        keyTerms: ["base", "exposant", "coefficient"],
        question: "Combien vaut 3⁴ ?",
        choices: [
          c("81", true, "3⁴ = 3 × 3 × 3 × 3 = 81. L'exposant compte quatre copies de la base 3."),
          c("12", false, "Cela multiplie la base par l'exposant : 3 × 4. L'exposant compte des copies, donc la réponse est 81."),
          c("64", false, "64 vaut 4³, pas 3⁴. La base est 3 et l'exposant est 4."),
          c("27", false, "27 vaut 3³, avec une copie de 3 en moins. 3⁴ en demande quatre et donne 81."),
        ],
        why: "3⁴ signifie quatre copies de 3 multipliées, et 3 × 3 × 3 × 3 = 81.",
        rule: "Un exposant compte combien de copies de la base sont multipliées ensemble ; il ne dit pas par quoi multiplier la base.",
        formula: {
          notation:
            "3⁴ = 3 × 3 × 3 × 3 = 81\n2x³ = 2 × x³\n(2x)³ = 2³ × x³ = 8x³\n5² = 25 cm² et 5³ = 125 cm³",
          meaning:
            "Le nombre écrit en haut compte les copies de la base. Un coefficient placé hors de la puissance multiplie la puissance ; une parenthèse met le coefficient dans la puissance.",
          example:
            "Avec x = 2, 2x³ = 2 × 8 = 16, tandis que (2x)³ = 4³ = 64. La parenthèse change le nombre qui est élevé au cube.",
        },
        quickGo: q(
          "Combien vaut 2⁵ ?",
          [
            c("32", true, "2⁵ = 2 × 2 × 2 × 2 × 2 = 32, cinq copies de 2 multipliées."),
            c("10", false, "Cela multiplie 2 par 5. L'exposant compte cinq copies de 2, ce qui donne 32."),
            c("25", false, "25 vaut 5², pas 2⁵. La base est 2 et elle est multipliée cinq fois."),
            c("64", false, "64 vaut 2⁶, six copies de 2. 2⁵ en a cinq et donne 32."),
          ],
          "L'exposant 5 compte cinq copies de la base 2.",
        ),
      },
      {
        heading: "Multiplier additionne les comptes. Diviser les soustrait.",
        paragraphs: [
          "En écrivant a² × a³ = (a × a)(a × a × a), on voit cinq copies de a, donc a² × a³ = a⁵. Cette loi des exposants pour la multiplication additionne les exposants et ne vaut que pour des puissances de même base : 2³ × 2² = 2⁵, mais 2³ × 3² ne peut pas devenir une seule puissance parce que les copies portent sur des nombres différents.",
          "La division annule des copies : a⁵ ÷ a² = a³, donc aᵐ ÷ aⁿ = aᵐ⁻ⁿ pour une base non nulle. Les coefficients se traitent séparément des puissances : 3a² × 4a³ = 12a⁵ et 8x⁵ ÷ 2x² = 4x³. Une puissance élevée à une puissance est une autre loi : (a²)³ signifie trois groupes de deux copies, donc (aᵐ)ⁿ = aᵐⁿ.",
        ],
        keyTerms: ["loi des exposants", "puissance", "même base"],
        question: "Combien vaut a² × a³ ?",
        choices: [
          c("a⁵", true, "Multiplier des puissances de même base additionne les exposants : 2 + 3 = 5."),
          c("a⁶", false, "Cela multiplie les exposants. C'est la loi d'une puissance élevée à une puissance, pas celle d'une multiplication."),
          c("a¹", false, "Cela soustrait les exposants, ce qui est la loi de la division, pas de la multiplication."),
          c("2a⁵", false, "Aucun coefficient n'apparaît dans le produit. a² × a³ vaut simplement a⁵."),
        ],
        why: "En écrivant les copies, deux copies suivies de trois copies font cinq copies : les exposants s'additionnent.",
        rule: "Pour multiplier des puissances de même base, additionne les exposants ; pour les diviser, soustrais-les ; pour élever une puissance à une puissance, multiplie les exposants.",
        formula: {
          notation:
            "a² × a³ = (a × a)(a × a × a) = a⁵\na⁵ ÷ a² = a³\n(a²)³ = a⁶\n3a² × 4a³ = 12a⁵\n8x⁵ ÷ 2x² = 4x³",
          meaning:
            "La multiplication réunit des groupes de copies : les comptes s'additionnent. La division annule des copies : les comptes se soustraient. Une puissance élevée à une puissance forme plusieurs groupes : les comptes se multiplient.",
          example:
            "Avec a = 2, a² × a³ = 4 × 8 = 32 = 2⁵, et non 2⁶ = 64. La substitution montre que l'addition des exposants est correcte pour la multiplication.",
        },
        quickGo: q(
          "Écris 5⁴ × 5³ comme une seule puissance.",
          [
            c("5⁷", true, "La base 5 est la même, donc on additionne les exposants : 4 + 3 = 7."),
            c("5¹²", false, "Cela multiplie les exposants. La multiplication additionne les comptes de copies et donne 5⁷."),
            c("5¹", false, "Cela soustrait les exposants, la loi de la division. La multiplication donne 5⁷."),
            c("10⁷", false, "La base reste 5 quand on multiplie des puissances de 5. Seul l'exposant change."),
          ],
          "Même base : les exposants s'additionnent.",
        ),
      },
      {
        heading: "Les exposants zéro et négatifs continuent le schéma.",
        paragraphs: [
          "Pour toute base non nulle, a⁰ = 1. Divise aⁿ par aⁿ : la loi de division donne a⁰, tandis que la valeur est le même nombre divisé par lui-même, soit 1. Par exemple, 5³ ÷ 5³ = 125 ÷ 125 = 1, donc 5⁰ = 1. Zéro à la puissance zéro est un cas non défini, parce que diviser par zéro n'a pas de sens.",
          "Un exposant négatif signifie un inverse : a⁻ⁿ = 1/aⁿ pour une base non nulle. La loi de division donne 2² ÷ 2⁵ = 2⁻³, et cette même division vaut 4 ÷ 32 = 1/8, donc 2⁻³ = 1/8. Les puissances décroissantes 32, 16, 8, 4, 2, 1, 1/2, 1/4 montrent que chaque terme est la moitié du précédent. Un exposant négatif fait passer la puissance sous la barre de fraction ; il ne rend pas la valeur négative.",
        ],
        keyTerms: ["non défini", "inverse", "exposant négatif"],
        question: "Combien vaut 2⁻³ ?",
        choices: [
          c("1/8", true, "Un exposant négatif signifie l'inverse : 2⁻³ = 1/2³ = 1/8."),
          c("−8", false, "L'exposant négatif note une division, pas un signe moins. 2⁻³ = 1/8."),
          c("−6", false, "Cela multiplie 2 par −3. Un exposant négatif signifie l'inverse, donc la réponse est 1/8."),
          c("6", false, "Cela multiplie 2 par 3 et ignore l'exposant négatif. 2⁻³ = 1/8."),
        ],
        why: "Un exposant négatif signifie 1 sur la puissance positive : 1/2³ = 1/8.",
        rule: "Pour toute base non nulle, a⁰ = 1 et a⁻ⁿ = 1/aⁿ : un exposant négatif signifie un inverse, pas une valeur négative.",
        formula: {
          notation:
            "aⁿ ÷ aⁿ = a⁰ = 1\n5³ ÷ 5³ = 125 ÷ 125 = 1\n2² ÷ 2⁵ = 2⁻³ = 4 ÷ 32 = 1/8\n2⁻³ = 1/2³ = 1/8",
          meaning:
            "Diviser deux puissances égales donne l'exposant zéro, qui doit valoir 1. Continuer la soustraction sous zéro donne un exposant négatif, qui signifie un inverse.",
          example:
            "Les puissances de 2 descendent : 32, 16, 8, 4, 2, 1, 1/2, 1/4. Chaque étape divise par 2, donc 2⁻¹ = 1/2 et 2⁻² = 1/4 ; les valeurs restent positives.",
        },
        quickGo: q(
          "Combien vaut 4⁻² ?",
          [
            c("1/16", true, "4⁻² = 1/4² = 1/16. L'exposant négatif prend l'inverse du carré."),
            c("−16", false, "L'exposant est négatif, mais la valeur est positive : 1/4² = 1/16."),
            c("−8", false, "Cela multiplie 4 par −2. Un exposant négatif signifie l'inverse, pas une multiplication."),
            c("1/8", false, "8 vaut 2³, pas 4². 4² = 16, donc 4⁻² = 1/16."),
          ],
          "Exposant négatif : on prend l'inverse de la puissance positive.",
        ),
      },
      {
        heading: "Un exposant fractionnaire est une racine. Deux pièges restent.",
        paragraphs: [
          "Un exposant fractionnaire signifie une racine. Si a¹⁄² × a¹⁄² = a¹, alors a¹⁄² multiplié par lui-même donne a, donc a¹⁄² = √a pour a ≥ 0. En général, aᵐ⁄ⁿ = (ⁿ√a)ᵐ : le dénominateur de l'exposant fractionnaire donne la racine et le numérateur donne la puissance. Par exemple, 16³⁄⁴ = (⁴√16)³ = 2³ = 8 et 27²⁄³ = (³√27)² = 3² = 9. Un exposant fractionnaire ne signifie pas multiplier par la fraction.",
          "Deux pièges restent. D'abord, une puissance n'appartient qu'à sa base : 2x³ signifie 2 × x³, tandis que (2x)³ = 8x³. Ensuite, n'applique pas une loi de multiplication à une addition : a² × a³ = a⁵, mais a² + a³ n'est pas a⁵. Substituer signifie remplacer la lettre par un petit nombre et calculer les deux côtés ; une règle qui échoue pour a = 2 n'est pas une règle.",
        ],
        keyTerms: ["racine", "exposant fractionnaire", "substituer"],
        question: "Combien vaut 16¹⁄² ?",
        choices: [
          c("4", true, "Un exposant d'un demi signifie la racine carrée, et √16 = 4 parce que 4 × 4 = 16."),
          c("8", false, "Cela divise 16 par deux. Un exposant d'un demi signifie la racine carrée, pas la moitié du nombre."),
          c("256", false, "Cela élève 16 au carré. Élever à la puissance 2 diffère de l'exposant 1/2 ; √16 = 4."),
          c("32", false, "Cela double 16. L'exposant 1/2 demande la racine carrée, qui vaut 4."),
        ],
        why: "L'exposant 1/2 signifie la racine carrée, et 4 × 4 = 16, donc 16¹⁄² = 4.",
        rule: "Un exposant fractionnaire prend une racine (le dénominateur) et une puissance (le numérateur) ; substituer un petit nombre vérifie toute affirmation sur les exposants.",
        formula: {
          notation:
            "a¹⁄² = √a\naᵐ⁄ⁿ = (ⁿ√a)ᵐ\n16³⁄⁴ = (⁴√16)³ = 2³ = 8\n27²⁄³ = (³√27)² = 3² = 9",
          meaning:
            "Le dénominateur de l'exposant fractionnaire indique la racine à prendre, et le numérateur indique la puissance à appliquer. Prendre la racine d'abord garde les nombres petits.",
          example:
            "16³⁄⁴ vaut 8, pas 16 × 3/4 = 12. Prends la racine quatrième de 16 pour obtenir 2, puis élève 2 au cube pour obtenir 8.",
        },
        quickGo: q(
          "Combien vaut 81¹⁄² ?",
          [
            c("9", true, "Un exposant d'un demi signifie la racine carrée, et 9 × 9 = 81, donc 81¹⁄² = 9."),
            c("40,5", false, "Cela divise 81 par deux. Un exposant fractionnaire signifie une racine, pas une multiplication par la fraction."),
            c("162", false, "Cela double 81. L'exposant 1/2 demande la racine carrée, qui vaut 9."),
            c("6 561", false, "Cela élève 81 au carré. L'exposant 1/2 prend la racine carrée, ce qui donne 9."),
          ],
          "L'exposant 1/2 est la racine carrée.",
        ),
      },
    ],
    summary: [
      "Peux-tu expliquer qu'un exposant compte des facteurs répétés et calculer une puissance ?",
      "Peux-tu utiliser les lois de multiplication, de division et de puissance pour une même base et dire pourquoi elles fonctionnent ?",
      "Peux-tu expliquer pourquoi a⁰ = 1 et pourquoi un exposant négatif donne un inverse ?",
      "Peux-tu calculer un exposant fractionnaire comme une racine et une puissance ?",
      "Peux-tu repérer une puissance mal placée ou une loi mal appliquée et vérifier en substituant ?",
    ],
  },
};
