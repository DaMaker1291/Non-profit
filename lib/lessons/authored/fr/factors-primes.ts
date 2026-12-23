import type { AuthoredLesson } from "../../../lesson-contract";

// Batch 43 — version française provisoire de factors-primes.
// Traduction fondée sur les programmes français (Éduscol) et les programmes
// francophones africains. Aucun enseignant francophone natif ne l'a encore lue.
export const FRENCH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "factors-primes",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Mathématiques GCSE, nombres : nombres premiers, facteurs, multiples, facteurs communs, multiples communs, PGCD, PPCM et décomposition en facteurs premiers",
    "level": "Du cycle 2 au cycle 3",
    "note": "Objectif formulé par rapport au contenu thématique publié ; aucun texte de spécification n'est reproduit."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Déterminer si un nombre est un diviseur ou un multiple. Trouver toutes les paires de facteurs d'un nombre entier.",
      "evidence": "L'élève énumère 1 × 36, 2 × 18, 3 × 12, 4 × 9 et 6 × 6 pour 36, et explique que 36 est un multiple de 6 tandis que 6 est un facteur de 36."
    },
    {
      "statement": "Écrire un nombre entier sous la forme d'un produit de facteurs premiers. Utiliser la notation exponentielle pour les répétitions.",
      "evidence": "L'élève décompose 36 en 2 × 2 × 3 × 3 et écrit le même produit sous la forme 2² × 3², en précisant que chaque facteur restant est premier."
    },
    {
      "statement": "Trouver le plus grand commun diviseur (PGCD) et le plus petit commun multiple (PPCM) à partir des facteurs premiers.",
      "evidence": "L'élève utilise 24 = 2³ × 3 et 36 = 2² × 3² pour obtenir PGCD = 2² × 3 = 12 et PPCM = 2³ × 3² = 72, et explique quelles puissances sont choisies dans chaque cas."
    },
    {
      "statement": "Explique pourquoi un nombre supérieur à 1 n'a qu'une seule décomposition en produit de facteurs premiers. L'ordre des facteurs peut changer, et rien d'autre.",
      "evidence": "L'apprenant affirme que la décomposition d'un nombre composé en facteurs plus petits doit s'arrêter aux nombres premiers, et que deux produits de nombres premiers différents pour un même nombre contrediraient le fait qu'un nombre premier ne peut pas être construit à partir d'autres nombres premiers."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "multiplication",
      "division"
    ],
    "check": [
      {
        "id": "f1",
        "question": "Que signifie 7 × 8, et quelle est la réponse ?",
        "answer": "Sept groupes de huit, ou huit groupes de sept ; les deux donnent 56.",
        "targets": [
          "multiplication"
        ]
      },
      {
        "id": "f2",
        "question": "À quelle question répond 56 ÷ 7 ?",
        "answer": "Combien de groupes de 7 entrent dans 56 ? La réponse est 8 ; cela divise également 56 en 7 parties égales de 8.",
        "targets": [
          "division"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Un carreleur a 36 carreaux carrés. Elle veut former un rectangle sans espace vide. Elle peut faire 1 rangée de 36. Elle peut faire 2 rangées de 18. Elle peut aussi faire 3 rangées de 12. Ou 4 rangées de 9. Ou 6 rangées de 6. Les mêmes 36 dalles permettent de former différents rectangles. Chacun d'entre eux est une paire de facteurs. Le nombre de carreaux ne change jamais.",
    "why": "Les facteurs et les multiples sont les deux sens d'une opération de multiplication. 6 × 6 = 36, donc 6 est un facteur de 36 et 36 est un multiple de 6. Quand tu vois les deux sens, le PGCD et le PPCM ne sont pas de nouvelles règles. Ils demandent quels nombres premiers deux nombres ont en commun, et quels nombres premiers sont nécessaires pour construire les deux."
  },
  "explanation": [
    {
      "heading": "Un facteur divise, un multiple est obtenu par multiplication",
      "paragraphs": [
        "Un diviseur d'un entier le divise exactement. Il n'y a pas de reste. Les diviseurs de 36 sont 1, 2, 3, 4, 6, 9, 12, 18 et 36. Ils vont par paires. Une division et une multiplication décrivent le même lien. 4 × 9 = 36, donc 4 et 9 sont tous deux des diviseurs. Commence par 1 × 36. Puis 2 × 18. Puis 3 × 12, 4 × 9 et 6 × 6. La paire 6 × 6 n'apparaît qu'une fois. Les deux facteurs sont le même nombre.",
        "Un multiple de 6 est 6 fois un entier. Les multiples sont 6, 12, 18, 24, 30, etc., sans fin. 36 est un multiple de 6, parce que 6 × 6 = 36. Et 6 est un diviseur de 36. Les deux mots ne sont pas synonymes. Un nombre est un diviseur de 36 seulement s'il divise 36 exactement. Il est un multiple de 6 seulement si 6 le divise exactement. Donc « 9 est-il un multiple de 36 ? » est une autre question. La réponse est fausse. « 9 est-il un diviseur de 36 ? » est vrai.",
        "Tout entier supérieur à 1 a au moins deux diviseurs. Ce sont 1 et le nombre lui-même. Un nombre premier a exactement ces deux diviseurs. Il n'en a pas d'autres. 2, 3, 5, 7, 11 et 13 sont premiers. 1 n'est pas premier, parce qu'il n'a qu'un seul diviseur. 4 n'est pas premier, parce que 2 × 2 = 4 ajoute un troisième diviseur. 9 n'est pas premier, parce que 3 × 3 = 9. Un nombre qui a plus de deux diviseurs est composé. Le nombre 2 est le seul nombre premier pair. Tout autre nombre pair est divisible par 2."
      ]
    },
    {
      "heading": "La décomposition en facteurs premiers divise un nombre en nombres premiers",
      "paragraphs": [
        "Un arbre de facteurs commence par le nombre. On le coupe en une paire de facteurs. Puis on coupe chaque facteur composé. On s'arrête quand il ne reste que des nombres premiers. Pour 36 : coupe en 4 × 9. Coupe 4 en 2 × 2. Coupe 9 en 3 × 3. Les feuilles sont 2, 2, 3 et 3. Donc 36 = 2 × 2 × 3 × 3. Un autre premier découpage donne les mêmes feuilles. Essaie 6 × 6. 6 = 2 × 3. Les deux copies donnent 2 × 3 × 2 × 3. L'ordre change. Les nombres premiers ne changent pas.",
        "La notation avec exposants compte les facteurs répétés. 2 × 2 × 3 × 3 = 2² × 3². Un exposant n'est pas une décoration. Ce n'est pas un autre nombre. C'est une écriture courte d'une multiplication répétée. C'est la même idée que 4³, qui signifie 4 × 4 × 4. Une décomposition en produit de facteurs premiers est terminée seulement quand chaque facteur est premier. 2 × 2 × 9 n'est pas terminé, parce que 9 est composé. 3 × 12 n'est pas terminé, parce que 12 est composé.",
        "L'unicité est le moteur discret de ce chapitre. Suppose que 36 ait deux ensembles de facteurs premiers vraiment différents. Retire les nombres premiers que les deux ensembles ont en commun. Tu obtiendrais deux produits différents égaux au même nombre, sans aucun facteur premier commun. C'est impossible, car un nombre premier ne peut pas être décomposé en d'autres nombres premiers. Un arbre de facteurs peut donc commencer de plusieurs façons, mais il se termine toujours par les mêmes nombres premiers. C'est aussi pour cela qu'on peut lire le PGCD et le PPCM directement sur les décompositions en facteurs premiers, sans lister tous les diviseurs."
      ]
    },
    {
      "heading": "Le PGCD prend les facteurs premiers communs, le PPCM prend les puissances les plus élevées",
      "paragraphs": [
        "Écris les deux nombres sous forme de produits de facteurs premiers. Aligne les nombres premiers. Prends 24 et 36. Pour 24 : 2 × 2 × 2 × 3 = 2³ × 3. Pour 36 : 2 × 2 × 3 × 3 = 2² × 3². Un diviseur commun ne peut utiliser que des nombres premiers présents dans les deux listes. Il ne peut pas en prendre plus que le nombre qui en a le moins. Les nombres premiers communs sont deux 2 et un 3. Le plus grand commun diviseur (PGCD) est donc 2² × 3 = 12. Le PGCD est le plus grand nombre qui divise exactement 24 et 36.",
        "Un multiple commun doit contenir assez de nombres premiers pour construire chaque nombre. Pour construire 24, il faut trois 2 et un 3. Pour construire 36, il faut deux 2 et deux 3. Prends la plus grande puissance de chaque nombre premier. Cela donne 2³ × 3² = 8 × 9 = 72. C'est le plus petit commun multiple (PPCM). Le PPCM est le plus petit nombre dans lequel 24 et 36 se divisent tous les deux. Le produit 24 × 36 = 864 est aussi un multiple commun, mais il contient des copies en trop des nombres premiers communs. Ce n'est donc pas le plus petit.",
        "Pour deux nombres, PGCD × PPCM = le produit des deux nombres. Ici, 12 × 72 = 864 = 24 × 36. Cette égalité sert de vérification, ce n'est pas une méthode à mémoriser. Elle fonctionne parce que le PGCD garde les nombres premiers communs et que le PPCM garde chaque nombre premier à sa plus grande puissance. À eux deux, chaque nombre premier est compté autant de fois qu'il apparaît. L'égalité ne marche pas avec trois nombres. C'est pourquoi la méthode des facteurs premiers est la méthode fiable."
      ]
    },
    {
      "heading": "Le contexte dit s'il faut chercher un diviseur ou un multiple",
      "paragraphs": [
        "Répartir deux quantités dans des boîtes identiques est une question de diviseurs. Le nombre d'objets par boîte doit diviser les deux quantités. « Le plus grand possible » demande le PGCD. Deux événements qui se répètent et se retrouvent ensemble forment une question de multiples. L'attente doit être un multiple des deux intervalles. « La prochaine fois ensemble » demande le PPCM. Les calculs peuvent être les mêmes : ce qui compte, c'est de choisir la bonne question.",
        "La vérification est toujours la même. Une réponse pour le PGCD doit diviser les deux nombres et ne pas dépasser le plus petit des deux. Une réponse pour le PPCM doit être au moins aussi grande que les deux, et les deux nombres doivent la diviser. Un élève écrit 864 pour le PPCM de 24 et 36 : c'est un multiple commun, mais pas le plus petit. Un autre écrit 6 pour le PGCD : c'est un diviseur commun, mais pas le plus grand. Les mots « plus grand » et « plus petit » comptent vraiment. Une réponse qui ne remplit que la condition la plus faible n'est pas terminée."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "La notation montre les paires de facteurs de 36, sans unité. Chaque paire divise 36 sans reste et s'arrête à 6 × 6, la racine carrée.",
      "notation": "1 × 36 = 36\n2 × 18 = 36\n3 × 12 = 36\n4 × 9 = 36\n6 × 6 = 36",
      "caption": "Les paires s'arrêtent à 6 × 6. Le facteur suivant après 6 répéterait une paire. 6 est la racine carrée de 36. C'est pourquoi la paire carrée n'apparaît qu'une seule fois."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Le rectangle de 4 dalles sur 9 dalles montre 36 dalles, sans unité. Retourné, il donne 9 × 4 = 36 : c'est le même couple de facteurs.",
      "notation": "4 × 9 = 36",
      "caption": "L'aire est le produit des longueurs des deux côtés. Chaque paire de facteurs de 36 est un rectangle ayant ces côtés. Ainsi, le « couple de facteurs » concerne aussi bien la géométrie que l'arithmétique."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "L'arbre montre 36 = 4 × 9, puis 4 = 2 × 2 et 9 = 3 × 3, sans unité. La notation dit que 36 = 2² × 3², un produit de puissances.",
      "notation": "36 = 4 × 9\n4 = 2 × 2\n9 = 3 × 3\n36 = 2 × 2 × 3 × 3 = 2² × 3²",
      "caption": "L'arbre des facteurs est terminé lorsque chaque feuille est un nombre premier. Commence plutôt par 6 × 6. Les quatre feuilles premières sont les mêmes. 6 = 2 × 3."
    },
    {
      "id": "r4",
      "kind": "maths.number-line",
      "body": "La droite montre les multiples de 6 et de 8, sans unité. Le premier point commun est 24, donc PPCM(6, 8) = 24.",
      "notation": "6: 6, 12, 18, 24, 30, ...\n8: 8, 16, 24, 32, ...\nPPCM(6, 8) = 24",
      "caption": "Un multiple commun est un nombre que les deux listes atteignent. Le plus petit est le premier point de rencontre. Le produit 48 est également un multiple commun, mais ce n'est pas le plus petit."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Écris 36 sous la forme d'un produit de ses facteurs premiers, puis sous forme d'indice.",
      "steps": [
        {
          "move": "Décompose 36 en une paire de facteurs : 4 × 9.",
          "why": "N'importe quelle paire de facteurs constitue un point de départ valide. La méthode n'a pas besoin de la décomposition la plus astucieuse."
        },
        {
          "move": "Décompose 4 en 2 × 2. Décompose 9 en 3 × 3.",
          "why": "4 et 9 sont des nombres composés. Chacun d'entre eux doit être décomposé davantage. 2 et 3 sont des nombres premiers, ils ne peuvent donc pas être divisés."
        },
        {
          "move": "Rassemble les feuilles premières : 2 × 2 × 3 × 3. Donc, 36 = 2² × 3².",
          "why": "L'indice compte le nombre de fois que chaque nombre premier apparaît. Il y a deux 2 et deux 3. Les deux indices sont donc égaux à 2."
        }
      ],
      "answer": "36 = 2 × 2 × 3 × 3 = 2² × 3²"
    },
    {
      "id": "w2",
      "prompt": "Trouve le PGCD et le PPCM de 24 et 36.",
      "steps": [
        {
          "move": "Écris les deux nombres sous forme de produits de nombres premiers. 24 = 2³ × 3. Et 36 = 2² × 3².",
          "why": "La décomposition en facteurs premiers est un langage commun. Elle permet de comparer les deux nombres."
        },
        {
          "move": "Pour le PGCD, prends les nombres premiers communs à la puissance la plus faible. Cela donne 2² × 3 = 12.",
          "why": "Un facteur commun ne peut pas utiliser un nombre premier manquant dans l'un des nombres. Il ne peut pas utiliser plus de copies que le nombre qui en a le moins. La puissance la plus faible est la plus grande quantité commune."
        },
        {
          "move": "Pour le PPCM, prends chaque nombre premier à sa puissance la plus élevée. Cela donne 2³ × 3² = 8 × 9 = 72.",
          "why": "Un multiple commun doit contenir suffisamment de nombres premiers pour constituer chaque nombre. La plus grande puissance de chaque nombre premier est exactement ce qui est nécessaire."
        },
        {
          "move": "Vérification : 12 × 72 = 864 = 24 × 36.",
          "why": "Pour deux nombres, le PGCD multiplié par le PPCM est égal au produit. La vérification détecte une puissance incorrecte avant d'utiliser la réponse."
        }
      ],
      "answer": "PGCD = 12 ; PPCM = 72"
    },
    {
      "id": "w3",
      "prompt": "À 09 h 00, deux cloches sonnent ensemble. L'une sonne toutes les 18 minutes et l'autre toutes les 24 minutes. Quand sonneront-elles à nouveau en même temps ?",
      "steps": [
        {
          "move": "Le temps d’attente doit être un multiple de 18 et de 24.",
          "why": "La première sonnerie retentit à des multiples de 18 minutes après neuf heures. La deuxième sonne aux multiples de 24. Elles ne se rejoignent qu'à un nombre que les deux listes atteignent."
        },
        {
          "move": "Trouve le PPCM(18, 24). 18 = 2 × 3² et 24 = 2³ × 3. Le PPCM est donc 2³ × 3² = 72.",
          "why": "La plus grande puissance de 2 est 2³. La plus grande puissance de 3 est 3². Des puissances inférieures ne permettraient pas de former l'un des nombres."
        },
        {
          "move": "Ajoute 72 minutes à 09 h 00. L'heure suivante est 10 h 12.",
          "why": "Le PPCM est un temps d'attente en minutes. Ce n'est pas une heure. 60 minutes font passer l'horloge à 10 h 00. Les 12 minutes restantes l'amènent à 10 h 12."
        }
      ],
      "answer": "10 : 12"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "1 est un nombre premier, car il n'a pas d'autres diviseurs que 1 et lui-même.",
      "whyItFails": "Un nombre premier a exactement deux facteurs différents. Ce sont 1 et le nombre lui-même. Pour 1, ce sont les mêmes facteurs. Donc, 1 a un seul facteur, pas deux. Considérer 1 comme un nombre premier remet également en cause l'unicité. 36 pourrait alors être égal à 2² × 3². Ou 1 × 2² × 3². Ou 1 × 1 × 2² × 3². La factorisation ne serait plus unique.",
      "correction": "Les nombres premiers commencent à 2. Un nombre premier a exactement deux facteurs différents : 1 et lui-même. 1 n'est ni premier ni composé. C'est l'unité.",
      "contrast": {
        "wrong": "1 est un nombre premier car aucun autre nombre ne le divise",
        "right": "2, 3, 5, 7, 11, ... sont des nombres premiers ; 1 n'est pas un nombre premier"
      }
    },
    {
      "id": "m2",
      "belief": "9 est un multiple de 36 parce que 36 est plus grand que 9.",
      "whyItFails": "Le fait d'être plus petit ne fait pas d'un nombre un multiple. Un multiple de 36 est égal à 36 fois un nombre entier. Ce sont 36, 72, 108 et ainsi de suite. Tous ces nombres sont au moins égaux à 36. 9 est un diviseur de 36, car 9 × 4 = 36. Le lien a un sens. En l'inversant, on transforme une affirmation vraie concernant un facteur en une affirmation fausse concernant un multiple.",
      "correction": "Demande quel nombre est multiplié. 9 × 4 = 36 fait de 9 un facteur de 36. Et 36 est un multiple de 9. Un multiple de 36 doit être égal à 36 fois un nombre entier.",
      "contrast": {
        "wrong": "9 est un multiple de 36",
        "right": "9 est un diviseur de 36 ; 36 est un multiple de 9"
      }
    },
    {
      "id": "m3",
      "belief": "Le PGCD de 24 et 36 est 6, car 6 est un facteur commun.",
      "whyItFails": "6 divise bien les deux nombres. C'est donc un facteur commun. Mais la question demande le plus grand commun diviseur. 12 divise également les deux : 24 ÷ 12 = 2 et 36 ÷ 12 = 3. Et 12 est plus grand que 6. Donc, 6 ne peut pas être le plus grand. S'arrêter au premier facteur commun signifie que la recherche n'est pas terminée.",
      "correction": "Utilise les décompositions en facteurs premiers : 24 = 2³ × 3 et 36 = 2² × 3². Prends les nombres premiers communs à leurs puissances les plus faibles. Cela donne 2² × 3 = 12. Vérifie que 12 divise les deux nombres. Et vérifie qu'il n'existe pas de facteur commun plus grand.",
      "contrast": {
        "wrong": "PGCD(24, 36) = 6 car les deux nombres sont pairs et divisibles par 6",
        "right": "PGCD(24, 36) = 12 = 2² × 3"
      }
    },
    {
      "id": "m4",
      "belief": "Le PPCM de 24 et 36 est 864, car 24 × 36 = 864.",
      "whyItFails": "864 est un multiple commun. 24 et 36 le divisent tous les deux. Mais ce n'est pas le plus petit. Le produit contient toujours des copies supplémentaires des nombres premiers que les nombres ont en commun. Ici, 24 × 36 compte deux fois les facteurs premiers communs 2² × 3. Le PPCM n'a besoin de chaque nombre premier qu'à sa puissance la plus élevée.",
      "correction": "Prends la puissance la plus élevée de chaque nombre premier présent : 2³ × 3² = 72. Vérifie que 72 ÷ 24 = 3 et 72 ÷ 36 = 2. Le produit est une borne supérieure. Ce n'est pas la réponse au « plus petit ».",
      "contrast": {
        "wrong": "PPCM(24, 36) = 24 × 36 = 864",
        "right": "PPCM(24, 36) = 2³ × 3² = 72"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Énumère toutes les paires de facteurs de 40.",
      "hint": "Commence par 1 × 40 et augmente le premier facteur. Arrête-toi lorsque le facteur testé répéterait une paire déjà trouvée.",
      "answer": "1 × 40, 2 × 20, 4 × 10 et 5 × 8. Le prochain candidat est 8, ce qui répéterait 5 × 8.",
      "feedback": {
        "correct": "Les paires sont complètes et la recherche s’est arrêtée à la limite de la racine carrée, où les paires commencent à se répéter.",
        "incorrect": "Teste chaque nombre entier à partir de 1 : 1 × 40, 2 × 20, 3 ne divise pas 40, 4 × 10, 5 × 8, et 6, 7 ne divisent pas 40. La paire 8 × 5 répète 5 × 8, donc la liste est complète."
      }
    },
    {
      "id": "p2",
      "prompt": "Écris 60 sous la forme d'un produit de ses facteurs premiers sous forme d'indice.",
      "hint": "Commence par 6 × 10, puis décompose les deux facteurs en nombres premiers.",
      "answer": "60 = 2 × 2 × 3 × 5 = 2² × 3 × 5",
      "feedback": {
        "correct": "Chaque facteur restant est premier, et le 2 répété est écrit avec un indice.",
        "incorrect": "6 × 10 = (2 × 3) × (2 × 5) = 2 × 2 × 3 × 5. Deux 2 donnent 2², et les 3 et 5 apparaissent chacun une fois, donc 60 = 2² × 3 × 5."
      }
    },
    {
      "id": "p3",
      "prompt": "Trouve le PGCD et le PPCM de 18 et 30.",
      "hint": "18 = 2 × 3² et 30 = 2 × 3 × 5. Pour le PGCD, prends les nombres premiers communs à la puissance la plus faible ; pour le PPCM, prends chaque nombre premier à la puissance la plus élevée.",
      "answer": "PGCD = 6 ; PPCM = 90",
      "feedback": {
        "correct": "Le PGCD utilise 2 × 3, et le PPCM utilise 2 × 3² × 5 ; les deux vérifications se divisent correctement.",
        "incorrect": "Les nombres premiers communs sont un 2 et un 3, donc le PGCD = 6. Le PPCM nécessite la plus grande puissance de chaque nombre premier présent : 2 × 3² × 5 = 90. Vérifie : 90 ÷ 18 = 5 et 90 ÷ 30 = 3."
      }
    },
    {
      "id": "p4",
      "prompt": "Un enseignant a 24 règles et 36 crayons. Ils sont répartis en paquets identiques sans qu'il ne reste d'articles, chaque paquet ne contenant qu'un seul type d'article et chaque paquet comportant le même nombre d'articles. Quel est le plus grand nombre d'articles dans chaque lot ?",
      "hint": "Le nombre dans chaque paquet doit diviser à la fois 24 et 36. « Le plus grand » signifie le PGCD.",
      "answer": "12 articles par paquet, car PGCD(24, 36) = 12 ; cela fait 2 paquets de règles et 3 paquets de crayons.",
      "feedback": {
        "correct": "Le contexte a été interprété comme une question portant sur un facteur commun, et le FACTEUR LE PLUS ÉLEVÉ a été choisi, et non pas n'importe quel facteur commun.",
        "incorrect": "La taille du paquet doit diviser 24 et 36, il s'agit donc d'un facteur commun. Le plus grand commun diviseur est 12 : 24 ÷ 12 = 2 et 36 ÷ 12 = 3, sans reste. 6 est un facteur commun mais pas le plus grand, donc il n'utilise pas le plus grand paquet possible."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Écris 36 sous la forme d'un produit de ses facteurs premiers. N'utilise pas la notation exponentielle.",
      "modelAnswer": "2 × 2 × 3 × 3 ",
      "marking": [
        "Les quatre facteurs sont premiers ; aucun facteur composé ne reste.",
        "Les quatre facteurs donnent 36 par multiplication. Les deux conditions sont nécessaires pour l'unique point."
      ],
      "check": {
        "accepted": [
          "2 × 2 × 3 × 3 ",
          "2*2*3*3",
          "2 x 2 x 3 x 3",
          "2x2x3x3",
          "2, 2, 3, 3"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Écris 36 sous la forme d'un produit de ses facteurs premiers. Utilise la forme exponentielle, avec un exposant pour les répétitions.",
      "modelAnswer": "2² × 3²",
      "marking": [
        "Écrit les deux 2 répétés et les deux 3 répétés avec des exposants, et non comme quatre facteurs séparés.",
        "L'expression est exactement 2² × 3² et vaut toujours 36. Les deux conditions sont nécessaires pour l'unique point."
      ],
      "check": {
        "accepted": [
          "2^2 × 3^2",
          "2^2*3^2",
          "2^2 x 3^2",
          "2^2x3^2",
          "2² × 3²",
          "2²*3²",
          "2²x3²"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "structured",
      "prompt": "Complète le tableau en indiquant une réponse correcte dans chaque ligne.",
      "modelAnswer": "Un facteur de 36 supérieur à 10 : 12 (18 et 36 sont également corrects). Un multiple de 7 compris entre 20 et 30 : 21 (28 est également correct).",
      "marking": [
        "Choisit un nombre qui divise 36 exactement et qui est supérieur à 10 (1 point).",
        "Choisit un nombre qui est 7 fois un entier et qui se situe entre 20 et 30 (1 point)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Écris un facteur de 36 qui est supérieur à 10.",
            "marks": 1,
            "answer": 0,
            "response": "table",
            "table": {
              "columns": [
                "Ta réponse"
              ],
              "rows": [
                {
                  "label": "Un facteur de 36 supérieur à 10",
                  "cells": [
                    {
                      "answer": 12,
                      "accepted": [
                        "18",
                        "36"
                      ]
                    }
                  ]
                }
              ]
            },
            "explanation": "Un facteur de 36 doit le diviser exactement : 12 × 3 = 36, 18 × 2 = 36 et 36 × 1 = 36, donc 12, 18 ou 36 fonctionnent tous. 9 est inférieur à 10, et 8 ne divise pas 36 exactement, car 36 ÷ 8 donne un reste de 4."
          },
          {
            "id": "b",
            "prompt": "Écris un multiple de 7 compris entre 20 et 30.",
            "marks": 1,
            "answer": 0,
            "response": "table",
            "table": {
              "columns": [
                "Ta réponse"
              ],
              "rows": [
                {
                  "label": "Un multiple de 7 compris entre 20 et 30",
                  "cells": [
                    {
                      "answer": 21,
                      "accepted": [
                        "28"
                      ]
                    }
                  ]
                }
              ]
            },
            "explanation": "Un multiple de 7 est 7 fois un nombre entier : 7, 14, 21, 28, 35, ... Entre 20 et 30, les seuls multiples sont 21 (7 × 3) et 28 (7 × 4). 24 n'est pas un multiple de 7, et 14 est inférieur à 20."
          }
        ]
      }
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Écris tous les facteurs communs de 9 et 12.",
      "modelAnswer": "1 et 3",
      "marking": [
        "Donne à la fois 1 et 3.",
        "N'inclut aucun nombre qui ne divise pas 9 ou 12 ; les deux conditions sont nécessaires pour l'unique point."
      ],
      "check": {
        "accepted": [
          "1 et 3",
          "3 et 1",
          "1, 3",
          "1,3",
          "1 et 3 seulement",
          "seulement 1 et 3",
          "1 and 3",
          "3 and 1",
          "1 and 3 only"
        ]
      }
    },
    {
      "id": "a5",
      "kind": "structured",
      "prompt": "Pour les nombres 9 et 12, calcule le PGCD et le PPCM.",
      "modelAnswer": "PGCD = 3 et PPCM = 36, car 3 est le plus grand diviseur commun et 36 est le premier multiple commun.",
      "marking": [
        "Le PGCD est le plus grand nombre qui divise à la fois 9 et 12 (1 point).",
        "Le PPCM est le plus petit nombre dans lequel 9 et 12 se divisent (1 point)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Calcule le plus grand commun diviseur (PGCD) de 9 et 12.",
            "marks": 1,
            "answer": 3,
            "explanation": "Les diviseurs de 9 sont 1, 3 et 9 ; les diviseurs de 12 sont 1, 2, 3, 4, 6 et 12. Les diviseurs communs sont 1 et 3, et le plus grand est 3. Donc PGCD(9, 12) = 3."
          },
          {
            "id": "b",
            "prompt": "Calcule le plus petit commun multiple (PPCM) de 9 et 12.",
            "marks": 1,
            "answer": 36,
            "explanation": "Les multiples de 9 sont 9, 18, 27, 36, ... et les multiples de 12 sont 12, 24, 36, ... Le premier nombre commun aux deux listes est 36, donc PPCM(9, 12) = 36. Le produit 9 × 12 = 108 est également un multiple commun, mais ce n'est pas le plus petit."
          }
        ]
      }
    },
    {
      "id": "a6",
      "kind": "structured",
      "prompt": "Trouve le PGCD et le PPCM de 24 et 36. Utilise les décompositions en facteurs premiers.",
      "modelAnswer": "24 = 2³ × 3 et 36 = 2² × 3² ; PGCD = 2² × 3 = 12 ; PPCM = 2³ × 3² = 72.",
      "marking": [
        "Le PGCD est le produit des nombres premiers communs à leurs plus faibles puissances (1 point).",
        "Le PPCM est le produit de chaque nombre premier à sa plus grande puissance (1 point)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Calcule le PGCD de 24 et 36.",
            "marks": 1,
            "answer": 12,
            "explanation": "24 = 2 × 2 × 2 × 3 et 36 = 2 × 2 × 3 × 3. Les facteurs premiers communs sont deux 2 et un 3, donc le PGCD est 2 × 2 × 3 = 12. Vérification : 24 ÷ 12 = 2 et 36 ÷ 12 = 3."
          },
          {
            "id": "b",
            "prompt": "Calcule le PPCM de 24 et 36.",
            "marks": 1,
            "answer": 72,
            "explanation": "Prends chaque facteur premier à sa plus grande puissance : 2³ × 3² = 8 × 9 = 72. Vérification : 72 ÷ 24 = 3 et 72 ÷ 36 = 2. Le produit 24 × 36 = 864 est un multiple commun, mais ce n'est pas le plus petit, parce qu'il compte deux fois les facteurs premiers communs."
          }
        ]
      }
    },
    {
      "id": "a7",
      "kind": "constructed-response",
      "prompt": "Explique pourquoi un entier supérieur à 1 n'a qu'une seule décomposition en produit de facteurs premiers. Dis pourquoi l'ordre des facteurs ne compte pas. Utilise 36 = 2² × 3² comme exemple.",
      "modelAnswer": "Un nombre composé peut être décomposé en facteurs plus petits jusqu'à ce que chaque facteur soit premier ; le processus doit s'arrêter parce que les facteurs diminuent et ne peuvent pas descendre sous 2. Si 36 avait une autre décomposition en facteurs premiers, en divisant par les facteurs premiers communs aux deux produits, on obtiendrait deux produits de facteurs premiers différents égaux au même nombre, sans facteur premier commun.  C'est impossible : un nombre premier ne peut pas être construit en multipliant d'autres nombres premiers, donc les produits restants devraient être égaux. Les facteurs premiers de 2² × 3² sont donc les seuls qui donnent 36 ; changer leur ordre ne change rien au produit.",
      "marking": [
        "Explique que la décomposition répétée doit se terminer par des nombres premiers (1 point).",
        "Explique pourquoi deux produits de facteurs premiers différents ne peuvent pas représenter le même nombre, ou utilise l'argument des facteurs premiers communs pour 36 (1 point)."
      ]
    },
    {
      "id": "a8",
      "kind": "constructed-response",
      "prompt": "Deux événements se répètent toutes les 15 minutes et toutes les 20 minutes, et commencent ensemble à 08:00. Un élève dit que la prochaine coïncidence est à 08:35 parce que 15 + 20 = 35. Explique pourquoi 35 n'est pas un multiple commun. Donne les trois premiers multiples communs de 15 et 20.",
      "modelAnswer": "Un multiple commun doit apparaître dans les deux horaires. L'horaire de 15 minutes contient 15, 30, 45, 60, 75, 90 ; celui de 20 minutes contient 20, 40, 60, 80, 100. 35 n'apparaît dans aucun des deux, donc ce ne peut pas être un moment où les deux événements ont lieu. Les trois premiers multiples communs sont 60, 120 et 180 minutes, soit 09:00, 10:00 et 11:00.",
      "marking": [
        "Dit qu'un multiple commun doit être un multiple des deux nombres, et que 35 ne l'est pas.",
        "Liste les horaires ou les multiples pour montrer que 35 est absent.",
        "Donne 60, 120 et 180 comme trois premiers multiples communs."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Une école achète 48 stylos rouges et 60 stylos bleus. Les stylos sont rangés dans des boîtes identiques. Chaque boîte ne contient que des stylos d'une seule couleur, toutes les boîtes contiennent le même nombre de stylos, et aucun stylo ne reste. Quel est le plus grand nombre de stylos que chaque boîte peut contenir, et combien de boîtes faut-il ?",
      "whyItTransfers": "L'élève doit décider que la taille de la boîte est un diviseur commun de 48 et 60, choisir le plus grand, puis diviser les deux quantités pour obtenir le nombre de boîtes. La décision vient d'abord ; l'arithmétique est la partie facile.",
      "answer": "12 stylos par boîte. 48 ÷ 12 = 4 boîtes de stylos rouges et 60 ÷ 12 = 5 boîtes de stylos bleus, donc 9 boîtes en tout. Le PGCD est 12 ; 6 est un diviseur commun mais pas le plus grand, donc il faudrait plus de boîtes que nécessaire.",
      "marking": [
        "Reconnaît que la taille des boîtes est un diviseur commun et choisit le PGCD.",
        "Donne 12 stylos par boîte.",
        "Divise les deux quantités par 12 et donne 9 boîtes en tout."
      ]
    },
    {
      "id": "t2",
      "prompt": "Deux bus partent d'une gare toutes les 15 minutes et toutes les 20 minutes. Ils partent ensemble à 08:00. Quand repartiront-ils ensemble, et pourquoi la réponse n'est-elle pas 35 minutes plus tard ?",
      "whyItTransfers": "La situation est une question de multiple commun, mais l'erreur tentante est d'additionner les intervalles. L'élève doit expliquer pourquoi l'addition ne modélise pas deux horaires indépendants qui se répètent.",
      "answer": "À 09:00, parce que PPCM(15, 20) = 60 minutes. Le premier bus part à 08:15, 08:30, 08:45 et 09:00 ; le second à 08:20, 08:40 et 09:00. Le premier départ commun après 08:00 est 09:00. Additionner 15 + 20 = 35 ne décrit aucun départ : à 08:35 aucun des deux bus ne part, et les bus ont fait respectivement deux et un trajets. 35 est la somme d'un intervalle de chaque horaire, pas un moment qui apparaît dans les deux horaires.",
      "marking": [
        "Donne 09:00 ou 60 minutes après 08:00.",
        "Utilise le PPCM plutôt que la somme.",
        "Explique que 35 n'est pas un départ commun : à 08:35 aucun des deux bus ne part, et les deux horaires ne se sont pas rejoints."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Liste les paires de diviseurs de 28.",
      "answer": "1 × 28, 2 × 14 et 4 × 7.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Écris 45 comme produit de facteurs premiers, avec des exposants.",
      "answer": "45 = 3 × 3 × 5 = 3² × 5.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Trouve le PGCD et le PPCM de 16 et 24. Vérifie ta réponse avec PGCD × PPCM = 16 × 24.",
      "answer": "16 = 2⁴ et 24 = 2³ × 3, donc PGCD = 2³ = 8 et PPCM = 2⁴ × 3 = 48. Vérification : 8 × 48 = 384 = 16 × 24.",
      "when": "month-later"
    },
    {
      "id": "x4",
      "prompt": "Un magasin a 30 cahiers et 42 chemises. Ils sont rangés dans des boîtes identiques sans qu'il reste d'objet, et chaque boîte ne contient qu'un seul type d'objet. Quel est le plus grand nombre d'objets par boîte ?",
      "answer": "6, parce que PGCD(30, 42) = 6. 30 ÷ 6 = 5 boîtes et 42 ÷ 6 = 7 boîtes, donc 12 boîtes en tout.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Un diviseur divise un nombre exactement. Un multiple est ce nombre multiplié par un entier.",
    "Un nombre premier a exactement deux diviseurs différents, 1 et lui-même. 1 n'est pas premier.",
    "La décomposition en produit de facteurs premiers casse un nombre jusqu'à ce que chaque facteur soit premier. La notation avec exposants compte les facteurs premiers répétés.",
    "Le PGCD utilise les nombres premiers communs à leurs plus faibles puissances. Le PPCM utilise chaque nombre premier à sa plus grande puissance.",
    "Le contexte décide. Des groupes identiques demandent le PGCD. Des événements qui se retrouvent ensemble demandent le PPCM."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Les arbres de facteurs sont écrits comme une suite de lignes de multiplication, pour que la structure soit lue dans l'ordre plutôt que déduite d'un dessin. Les puissances sont écrites à la fois avec un exposant et en mots."
    },
    {
      "need": "dyslexia",
      "alternative": "Les méthodes du PGCD et du PPCM sont séparées en deux blocs étiquetés, et les facteurs premiers communs sont listés avant toute multiplication, pour que les deux procédures ne soient pas mélangées dans un même paragraphe."
    },
    {
      "need": "motor",
      "alternative": "Les réponses sur les diviseurs et les multiples peuvent être saisies en chiffres ou comme un produit avec des espaces ; les formes acceptées comprennent × et *, pour que le clavier ne décide pas de la note."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Écrit pour OpenMind.",
      "reproduction": "none",
      "note": "Toutes les explications, tous les exemples, tous les exercices et toutes les évaluations de cette leçon sont originaux et appartiennent à OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Périmètre cité d'après le contenu publié du programme de mathématiques sur les nombres.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Équipe pédagogique OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-26",
      "method": "ai-assisted-then-edited"
    }
  ],
  "reviews": [],
  "learnerTesting": [],
  "translations": [
    {
      "language": "fr",
      "status": "machine",
      "translator": "OpenMind research-based French draft; awaiting native French teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};
