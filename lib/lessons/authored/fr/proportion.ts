import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (fr). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const FRENCH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "proportion",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Mathématiques GCSE, ratio, proportion et taux de variation : proportionnalité directe et inverse, constante de proportionnalité et représentations graphiques des relations proportionnelles",
    "level": "De l'étape clé 3 au GCSE Foundation et Higher",
    "note": "Programme cité d'après le contenu publié de la matière. La leçon déduit les relations directes et inverses à partir de leurs invariants, utilise un tableau et un graphique, et ne traite pas toute droite comme proportionnelle. Aucun texte de spécification ou de manuel n'est reproduit."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Déterminer si deux grandeurs sont directement proportionnelles en vérifiant si leur quotient est constant, et trouver le coefficient de proportionnalité.",
      "evidence": "Étant donné un tableau dans lequel chaque y divisé par x vaut 3.5, l'apprenant identifie la proportionnalité directe, écrit y = 3.5x, et explique pourquoi un tableau dont les différences sont constantes mais dont les quotients ne le sont pas n'est pas proportionnel."
    },
    {
      "statement": "Utiliser une proportionnalité directe pour mettre à l'échelle une quantité, y compris une quantité qui ne figure pas dans le tableau, et vérifier le résultat par rapport au taux unitaire.",
      "evidence": "L'apprenant trouve que 5 kg coûtent 12,50 £, calcule le taux unitaire de 2,50 £ par kg, et l'utilise pour trouver le coût de 8 kg à 20 £ au lieu d'ajouter 12,50 £ et 7,50 £ par approximation."
    },
    {
      "statement": "Reconnaître la proportionnalité inverse à partir d'un produit constant, utiliser y = k/x, et la distinguer d'une relation qui décroît simplement.",
      "evidence": "L'apprenant montre que six ouvriers prennent huit jours et quatre ouvriers en prennent douze parce que les deux donnent 48 jours-ouvriers, et rejette y = 10 − x en tant que proportionnalité inverse parce que son produit n'est pas constant."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "ratio"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Une recette utilise 2 parts de farine pour 3 parts de lait. Quelle fraction du mélange représente la farine ?",
        "answer": "2/5. Le tout comporte 2 + 3 = 5 parts, donc la farine représente deux de ces cinq parts ; 2/3 comparerait la farine au lait plutôt qu'au tout.",
        "targets": [
          "ratio"
        ]
      },
      {
        "id": "d2",
        "question": "Simplifier le rapport 18 : 24.",
        "answer": "3 : 4, après avoir divisé les deux parties par 6. La comparaison reste inchangée car les deux quantités ont été divisées par le même nombre.",
        "targets": [
          "ratio"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Un magasin vend des pommes à 2,50 £ le kilogramme. Un autre facture 5 £ de livraison plus 2 £ le kilogramme. Les deux prix augmentent avec le poids, mais un seul est proportionnel. Lequel, et comment le savoir ?",
    "why": "La proportionnalité est les mathématiques d'un taux fixe. La proportionnalité directe maintient un quotient constant, tandis que la proportionnalité inverse maintient un produit constant. Testez l'invariant avant d'écrire toute équation."
  },
  "explanation": [
    {
      "heading": "La proportionnalité directe a un quotient constant",
      "paragraphs": [
        "Deux grandeurs sont en proportionnalité directe lorsque l'une est un multiple fixe de l'autre. Écrit sous forme d'équation, $y = kx$, où $k$ est le coefficient de proportionnalité. Divisez $y$ par $x$ pour n'importe quelle paire correspondante et vous obtenez $k$. Ce quotient est à la fois le test et la réponse en une seule étape. Un étal de marché facture 2,50 £ pour chaque kilogramme de pommes. Chaque poids donne le même quotient, 2,50. Multipliez le poids par deux et le prix double également. Plus le taux est élevé, plus la droite est pentue. Les points se trouvent sur une droite qui passe par (0, 0).",
        "Une droite seule ne prouve pas la proportionnalité directe. Un taxi facture 3 £ de prise en charge plus 2 £ par kilomètre. Son coût est $2d + 3$, ce qui est une droite mais n'est pas proportionnel. Pour $d = 4$, le quotient est 2,75. Pour $d = 9$, le quotient est 2,33. Les frais de prise en charge sont payés une seule fois, ils ne grandissent donc jamais avec la distance. C'est pourquoi la droite doit passer par l'origine. Le test du quotient décèle immédiatement un frais fixe caché."
      ],
      "taught": {
        "paragraphs": [
          "Deux grandeurs sont en proportionnalité directe lorsque l'une est un multiple constant de l'autre ; on écrit y = kx, où k est le coefficient de proportionnalité. Pour toute paire de valeurs correspondantes, on divise y par x pour obtenir k. À £2.50 le kilogramme, chaque masse donne le quotient 2.50 ; quand la masse double, le coût double. Les points sont alignés sur une droite qui passe par l'origine.",
          "Une droite seule ne prouve pas la proportionnalité directe. Un taxi facture £3 au départ, plus £2 par kilomètre, donc C = 2d + 3 ; pour d = 4, le quotient vaut 11/4 = 2.75, et pour d = 9, il vaut 21/9 ≈ 2.33. Les frais de départ fixes n'augmentent pas avec la distance : le quotient change et la droite ne passe pas par l'origine."
        ],
        "keyTerms": [
          "proportionnalité directe",
          "coefficient de proportionnalité",
          "origine"
        ],
        "question": "Le tableau indique : masse 2 kg → £5, 4 kg → £10 et 6 kg → £15. Le coût est-il directement proportionnel à la masse ?",
        "choices": [
          {
            "text": "Oui, car chaque paire donne 2.5 lorsqu'on divise le coût par la masse.",
            "correct": true,
            "why": "5 ÷ 2 = 2.5, 10 ÷ 4 = 2.5 et 15 ÷ 6 = 2.5. Le quotient est constant, donc le coût et la masse sont en proportionnalité directe."
          },
          {
            "text": "Non, car le coût augmente avec la masse.",
            "correct": false,
            "why": "En proportionnalité directe, la grandeur augmente bien lorsque l'autre augmente. Ce qu'il faut vérifier, c'est que le quotient est constant ; ici, il vaut 2.5."
          },
          {
            "text": "Oui, car toute droite traduit une proportionnalité.",
            "correct": false,
            "why": "Une droite qui comporte des frais fixes ne traduit pas une proportionnalité. La droite doit passer par l'origine ; ici, le quotient constant vaut 2.5."
          },
          {
            "text": "Non, car 2, 4 et 6 ne sont pas en proportion.",
            "correct": false,
            "why": "Les masses sont dans le rapport 1 : 2 : 3, et les coûts sont dans le même rapport. Le quotient vaut 2.5 à chaque fois."
          }
        ],
        "why": "On divise chaque coût par sa masse : 5/2 = 10/4 = 15/6 = 2.5 ; le quotient est donc constant et la relation est une proportionnalité directe.",
        "rule": "Deux grandeurs sont directement proportionnelles lorsque leur quotient est constant : on a alors y = kx et la représentation graphique passe par l'origine.",
        "formula": {
          "notation": "y = kx, k = y ÷ x\n2 kg → £5 : k = 5 ÷ 2 = 2.5\n4 kg → £10 : k = 10 ÷ 4 = 2.5\n6 kg → £15 : k = 15 ÷ 6 = 2.5\ntaxi : £11 ÷ 4 = 2.75, £21 ÷ 9 ≈ 2.33   (non constant)",
          "meaning": "Un quotient constant est le critère de la proportionnalité directe. Un frais fixe ajouté à un tarif fait varier le quotient : la relation est alors affine, mais elle n'est pas proportionnelle.",
          "example": "À £2.50 le kilogramme, 5 kg coûtent £12.50 et 8 kg coûtent £20. Les deux quotients valent 2.50 et la représentation graphique est une droite qui passe par (0, 0)."
        },
        "quickGo": {
          "prompt": "Cinq kilogrammes de pommes coûtent £16 et huit kilogrammes coûtent £25.60. Cela montre-t-il une proportionnalité directe, et quelle est la valeur de k ?",
          "choices": [
            {
              "text": "Oui, k = £3.20 par kg.",
              "correct": true,
              "why": "16 ÷ 5 = 3.20 et 25.60 ÷ 8 = 3.20. Le quotient est constant, donc le coût est directement proportionnel à la masse, avec k = 3.20."
            },
            {
              "text": "Non, car le prix total change avec la masse.",
              "correct": false,
              "why": "La proportionnalité directe permet au total de changer. Ce qu'il faut vérifier, c'est si le quotient reste constant ; ici, les deux divisions donnent 3.20."
            },
            {
              "text": "Oui, k = £16 par kg.",
              "correct": false,
              "why": "£16 est le coût total pour 5 kg. Le coefficient de proportionnalité est le coût de 1 kg : 16 ÷ 5 = £3.20."
            },
            {
              "text": "Non, car le quotient change.",
              "correct": false,
              "why": "16 ÷ 5 = 3.20 et 25.60 ÷ 8 = 3.20, donc le quotient est le même."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Trouver la constante, puis l'utiliser",
      "paragraphs": [
        "La constante est la valeur pour une unité. Supposons que 3 stylos coûtent 1,20 £. Divisez 1,20 par 3 pour obtenir 0,40 £ par stylo. Ainsi, k = 0,4 et l'équation du coût est C = 0,4n. Dès lors, le prix de n'importe quel nombre de stylos se calcule rapidement. Sept stylos coûtent 7 × 0,40 = 2,80 £. Douze stylos coûtent 12 × 0,40 = 4,80 £. Une recette fonctionne de la même manière. Quatre cents grammes de farine conviennent pour cinq personnes. Quatre-vingts grammes par personne permettent ensuite de servir sept personnes avec 560 grammes. Cette méthode fonctionne lorsque la nouvelle quantité n'est pas un simple double. Le double et la moitié échouent sur des nombres comme sept.",
        "Un tableau de valeurs illustre la même idée en colonnes. Calculez le quotient de chaque ligne à côté des nombres. Lorsque chaque quotient correspond, les paires sont en proportionnalité directe. Cette valeur partagée est k. Conservez l'unité avec la constante pour que le sens reste clair. Un total qui ne cesse d'augmenter ne tranche pas la question. Le tarif du taxi a augmenté, pourtant ses quotients ne correspondaient pas. Un taux tel que les miles par heure est également un quotient constant. Il indique la vitesse pour chaque heure d'un trajet régulier."
      ],
      "taught": {
        "paragraphs": [
          "La constante est la valeur pour une seule unité. Si 3 stylos coûtent 1,20 £, divisez 1,20 par 3 pour obtenir 0,40 £ par stylo, de sorte que k = 0,4 et C = 0,4n. Ensuite, 7 stylos coûtent 7 × 0,40 = 2,80 £ et 12 stylos coûtent 12 × 0,40 = 4,80 £. Une recette fonctionne de la même manière : 400 g de farine pour cinq personnes représentent 80 g par personne, donc sept personnes ont besoin de 560 g.",
          "Dans un tableau, divisez chaque valeur de sortie par son entrée correspondante et notez le quotient à côté de la ligne. Lorsque tous les quotients concordent, les paires sont directement proportionnelles et cette valeur commune est la constante. Conservez l'unité avec la constante et vérifiez la nouvelle paire en divisant à nouveau. Un taux unitaire constant, tel que les miles par heure, est également un quotient constant."
        ],
        "keyTerms": [
          "constante",
          "taux unitaire",
          "quotient"
        ],
        "question": "Trois stylos coûtent 1,20 £. Quel est le coût de sept stylos au même tarif ?",
        "choices": [
          {
            "text": "£2.80",
            "correct": true,
            "why": "Un stylo coûte 1,20 £ ÷ 3 = 0,40 £, donc sept stylos coûtent 7 × 0,40 £ = 2,80 £."
          },
          {
            "text": "£1.20",
            "correct": false,
            "why": "C'est le prix de trois stylos, pas de sept. Un stylo coûte 0,40 £, donc sept coûtent 2,80 £."
          },
          {
            "text": "£8.40",
            "correct": false,
            "why": "Cela multiplie 1,20 £ par 7, en considérant 1,20 £ comme le coût d'un seul stylo. Le prix unitaire est de 0,40 £."
          },
          {
            "text": "£1.60",
            "correct": false,
            "why": "1,60 £ est le coût de quatre stylos à 0,40 £ chacun. Sept stylos coûtent 2,80 £."
          }
        ],
        "why": "Trouvez le prix d'un stylo : 1,20 £ ÷ 3 = 0,40 £. Multipliez ensuite par 7 pour obtenir 2,80 £.",
        "rule": "Trouvez la constante en divisant une quantité par sa quantité correspondante, puis multipliez la nouvelle quantité par cette constante.",
        "formula": {
          "notation": "3 stylos coûtent 1,20 £\nun stylo = 1,20 £ ÷ 3 = 0,40 £\nC = 0,4n\n7 stylos : 7 × 0,40 = 2,80 £\n12 stylos : 12 × 0,40 = 4,80 £",
          "meaning": "Diviser par l'effectif donne la valeur pour une unité, qui est la constante. Multiplier par un nouvel effectif applique le même taux.",
          "example": "Si 400 g de farine conviennent à 5 personnes, une personne a besoin de 80 g. Sept personnes ont besoin de 7 × 80 = 560 g, ce qui fonctionne même lorsque le nouveau nombre n'est pas un simple double."
        },
        "quickGo": {
          "prompt": "Quatre stylos coûtent 6 £. Au même tarif, combien coûtent dix stylos ?",
          "choices": [
            {
              "text": "£15",
              "correct": true,
              "why": "Un stylo coûte 6 £ ÷ 4 = 1,50 £, donc dix stylos coûtent 10 × 1,50 £ = 15 £."
            },
            {
              "text": "£12",
              "correct": false,
              "why": "12 £ est le coût de huit stylos à 1,50 £ chacun. Dix stylos coûtent 15 £."
            },
            {
              "text": "£10",
              "correct": false,
              "why": "Cela suppose 1 £ par stylo. Le taux unitaire est de 6 £ ÷ 4 = 1,50 £, ce qui donne 15 £ pour dix stylos."
            },
            {
              "text": "£24",
              "correct": false,
              "why": "Cela multiplie 6 £ par 4 au lieu d'adapter à dix stylos. Dix stylos coûtent 15 £."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La proportionnalité inverse a un produit constant",
      "paragraphs": [
        "Deux grandeurs sont inversement proportionnelles lorsque leur produit reste constant. On a donc xy = k, ce qui équivaut à y = k/x. Quatre ouvriers mettent 6 jours pour terminer un travail. Le travail total est de 4 × 6 = 24 ouvriers-jours. Avec 3 ouvriers, on divise 24 par 3 pour obtenir 8 jours. Si l'on double le nombre d'ouvriers, le temps est divisé par deux, car la quantité totale de travail est fixe. Ici, k = 24 et l'équation est d = 24/w. Un tirage d'impression fonctionne également de manière inverse. Six machines ont besoin de 10 minutes, donc douze machines ont besoin de 5 minutes.",
        "Un graphique qui descend ne prouve pas une proportionnalité inverse. Une baignoire contient 100 litres et se vide à raison de 2 litres par minute. L'eau restante est de 100 − 2t litres. À t = 5, le produit est de 5 × 90 = 450. À t = 10, le produit est de 10 × 80 = 800. Les produits diffèrent, la paire n'est donc pas inversement proportionnelle. Tracez les axes à partir de zéro lorsque vous représentez la paire. Le test du produit distingue un total fixe réparti d'une quantité qui diminue. Toute règle de ce type suppose que le taux reste constant sur toute l'étendue. Vérifiez cette hypothèse avant de faire confiance à la formule."
      ],
      "taught": {
        "paragraphs": [
          "Deux grandeurs sont inversement proportionnelles lorsqu'elles ont un produit constant : xy = k et y = k/x. Quatre ouvriers mettant 6 jours représentent 4 × 6 = 24 ouvriers-jours ; trois ouvriers mettent 24 ÷ 3 = 8 jours. Doubler le nombre d'ouvriers divise le temps par deux lorsque la quantité de travail totale est fixe. Six machines prenant 10 minutes représentent 60 machine-minutes, de sorte que douze machines prennent 5 minutes.",
          "Un graphique dont la pente est descendante ne prouve pas une proportionnalité inverse. Une baignoire contient 100 litres et se vide à raison de 2 litres par minute, ce qui laisse 100 − 2t litres. À t = 5, le produit est 5 × 90 = 450, et à t = 10, il est de 10 × 80 = 800 ; les produits diffèrent, il ne s'agit donc pas d'une proportionnalité inverse. Multiplier la paire pour tester la constance du produit, et vérifier que le débit reste constant sur l'intervalle."
        ],
        "keyTerms": [
          "proportionnalité inverse",
          "produit constant",
          "ouvriers-jours"
        ],
        "question": "Quatre ouvriers mettent 6 jours pour terminer un travail. Combien de temps mettraient trois ouvriers au même rythme ?",
        "choices": [
          {
            "text": "8 jours",
            "correct": true,
            "why": "Le travail total fixe est de 4 × 6 = 24 ouvriers-jours. Trois ouvriers mettent 24 ÷ 3 = 8 jours."
          },
          {
            "text": "4,5 jours",
            "correct": false,
            "why": "Ceci réduit 6 jours de 3/4 comme une situation de proportionnalité directe. Moins d'ouvriers prennent plus de temps, la réponse est donc 8 jours."
          },
          {
            "text": "7 jours",
            "correct": false,
            "why": "Ceci ajoute un jour pour un ouvrier en moins. Le travail total fixe est de 24 ouvriers-jours, trois ouvriers ont donc besoin de 8 jours."
          },
          {
            "text": "24 jours",
            "correct": false,
            "why": "24 est le nombre total d'ouvriers-jours, et non le nombre de jours pour trois ouvriers. Diviser par 3 pour obtenir 8 jours."
          }
        ],
        "why": "Le travail total est de 4 × 6 = 24 ouvriers-jours, donc trois ouvriers ont besoin de 24 ÷ 3 = 8 jours.",
        "rule": "Deux quantités sont inversement proportionnelles lorsque leur produit est constant, de sorte que y = k/x et que l'augmentation de l'une entraîne la diminution de l'autre lorsque le total reste fixe.",
        "formula": {
          "notation": "xy = k, y = k/x\n4 ouvriers × 6 jours = 24 ouvriers-jours\n3 ouvriers : 24 ÷ 3 = 8 jours\nvérification : 3 × 8 = 24\n8 machines × 3 heures = 24 machine-heures\n6 machines : 24 ÷ 6 = 4 heures",
          "meaning": "Le travail total est le produit constant. Le diviser par le nouveau nombre d'ouvriers ou de machines donne le nouveau temps.",
          "example": "Une baignoire qui se vide à débit constant présente un volume qui diminue, mais le produit temps × volume change : 5 × 90 = 450 et 10 × 80 = 800. La simple diminution ne suffit pas à caractériser la proportionnalité inverse."
        },
        "quickGo": {
          "prompt": "Cinq machines mettent 12 heures pour terminer un travail. Combien de temps mettent six machines au même rythme ?",
          "choices": [
            {
              "text": "10 heures",
              "correct": true,
              "why": "Le travail total fixe est de 5 × 12 = 60 machine-heures. Six machines prennent 60 ÷ 6 = 10 heures."
            },
            {
              "text": "14,4 heures",
              "correct": false,
              "why": "Ceci utilise la proportionnalité directe, 12 × 6/5 = 14,4. Davantage de machines terminent plus tôt, le produit 60 est donc fixe et le temps est de 10 heures."
            },
            {
              "text": "13 heures",
              "correct": false,
              "why": "Plus de machines réduisent le temps, et ne l'augmentent pas. 60 machine-heures ÷ 6 = 10 heures."
            },
            {
              "text": "2 heures",
              "correct": false,
              "why": "Ceci divise directement 12 par 6 au lieu d'utiliser le total fixe de 60 machine-heures. 60 ÷ 6 = 10 heures."
            }
          ],
          "why": ""
        }
      }
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "x et y sont des montants, k est un taux, tous sans unité ; m est une masse en kg ; C est un coût en £. Les formules indiquent y = kx et C = 2.50m.",
      "notation": "y = kx   ·   k = y/x   ·   C = 2.50m   ·   5 kg → £12.50, donc k = 2.50",
      "caption": "Le quotient sert à la fois de test et de constante. Cinq kilogrammes à £2.50 le kilogramme coûtent £12.50. Huit kilogrammes coûtent £20, car chaque kilogramme ajoute le même montant."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "x et y sont les deux grandeurs du tableau, sans unité. Le tableau et la droite montrent que y = 3.5x, car en divisant y par x on obtient 3.5 à chaque fois.",
      "notation": "x : 2, 4, 6   ·   y : 7, 14, 21   ·   y/x = 3.5 à chaque fois   ·   y = 3.5x",
      "caption": "Le quotient vaut 3.5 pour chaque couple. C'est la preuve d'une proportionnalité directe. La droite monte régulièrement et passe par l'origine. Une droite avec un montant fixe au départ monte mais ne passe pas par l'origine.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "kilogrammes",
          "yLabel": "coût (£)",
          "xMin": 0,
          "xMax": 7,
          "yMin": 0,
          "yMax": 24,
          "points": [
            {
              "x": 2,
              "y": 7
            },
            {
              "x": 4,
              "y": 14
            },
            {
              "x": 6,
              "y": 21
            }
          ],
          "line": {
            "gradient": 3.5,
            "intercept": 0
          }
        },
        "caption": "Les trois couples sont alignés sur une droite qui passe par l'origine. 2 kg coûtent £7, 4 kg coûtent £14 et 6 kg coûtent £21. Son coefficient directeur est 3.5, le même quotient que donne chaque ligne du tableau. C'est le passage par l'origine qui rend la situation proportionnelle."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x et y sont les deux grandeurs qui varient, k est leur produit constant, tous sans unité. Les équations indiquent xy = k et y = k/x : ici 6 × 8 = 48 jours de travail.",
      "notation": "xy = k   ·   y = k/x   ·   6 ouvriers × 8 jours = 48 jours de travail   ·   4 ouvriers → 48 ÷ 4 = 12 jours",
      "caption": "Six ouvriers pendant huit jours et quatre ouvriers pendant douze jours donnent dans les deux cas 48 jours de travail. Le travail total est fixe, donc le produit des deux grandeurs est l'invariant. Ce produit n'est ni le nombre d'ouvriers seul, ni le nombre de jours seul."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Cinq kilogrammes de pommes de terre coûtent £12.50 à un prix fixe au kilogramme. Calculer le prix de huit kilogrammes.",
      "steps": [
        {
          "move": "Vérifier que le coût est directement proportionnel à la masse. Calculer le coût d'un kilogramme : 12.50 ÷ 5 = £2.50.",
          "why": "Un prix fixe au kilogramme signifie que le quotient est constant. On divise le coût par la masse pour l'obtenir. Diviser par cinq donne le prix unitaire, qui est le coefficient de proportionnalité."
        },
        {
          "move": "Écrire la relation sous la forme C = 2.50m. C est le coût en livres et m la masse en kilogrammes.",
          "why": "L'équation note la constante une seule fois et permet de la réutiliser. Ce n'est pas une nouvelle méthode. C'est le prix unitaire écrit pour une masse quelconque."
        },
        {
          "move": "Remplacer m par 8 : C = 2.50 × 8 = 20. Huit kilogrammes coûtent £20. Vérification : 20 ÷ 8 = 2.50, soit le même prix unitaire.",
          "why": "La substitution applique la constante à la nouvelle masse. La vérification montre que le nouveau couple a le même quotient que le premier. La réponse est £20, et non £12.50 plus une supposition."
        }
      ],
      "answer": "£20"
    },
    {
      "id": "w2",
      "prompt": "Six ouvriers peuvent terminer un travail en huit jours. En supposant qu'ils travaillent au même rythme, combien de temps faudra-t-il à quatre ouvriers ?",
      "steps": [
        {
          "move": "Calculer la quantité de travail fixe. Multiplier le nombre d'ouvriers par le nombre de jours : 6 × 8 = 48 jours de travail.",
          "why": "Le travail à accomplir représente la même quantité totale. Donc le produit du nombre d'ouvriers par le nombre de jours est constant. C'est l'invariant de la proportionnalité inverse."
        },
        {
          "move": "Écrire 4 × d = 48. Quatre ouvriers doivent toujours fournir la même quantité de travail, soit 48 jours de travail.",
          "why": "Il y a moins d'ouvriers, mais chacun travaille au même rythme. Le travail total ne change pas. Le produit reste 48, donc le nombre de jours doit augmenter."
        },
        {
          "move": "Diviser les deux membres par 4 : d = 48 ÷ 4 = 12. Quatre ouvriers mettent douze jours. Vérification : 4 × 12 = 48.",
          "why": "La division isole la nouvelle durée. La vérification montre que le produit correspond au premier couple. La réponse est douze jours, et non huit plus deux."
        }
      ],
      "answer": "12 jours"
    },
    {
      "id": "w3",
      "prompt": "Le tableau donne x = 2, 5, 8 et y = 7, 17.5, 28. Déterminer si y est directement proportionnel à x, puis écrire la relation.",
      "steps": [
        {
          "move": "Diviser chaque y par son x. 7 ÷ 2 = 3.5. 17.5 ÷ 5 = 3.5. 28 ÷ 8 = 3.5.",
          "why": "La proportionnalité directe exige le même quotient pour chaque couple. Un seul quotient différent signifie que le lien n'est pas direct, même si les valeurs de y augmentent."
        },
        {
          "move": "Le quotient vaut toujours 3.5. La relation est donc une proportionnalité directe et k = 3.5.",
          "why": "Un quotient constant, c'est ce que signifie la proportionnalité directe. La constante multiplie chaque x pour donner son y. Ce n'est pas l'écart entre deux valeurs successives de y."
        },
        {
          "move": "Écrire y = 3.5x. Vérifier avec le troisième couple : 3.5 × 8 = 28, ce qui correspond au tableau.",
          "why": "L'équation permet de retrouver chaque couple. On remplace x par une valeur de départ et on retrouve la valeur de y correspondante. C'est la vérification que la constante est bien appliquée."
        }
      ],
      "answer": "Oui, y = 3.5x"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Toute relation dont le graphique est une droite est une proportionnalité directe.",
      "whyItFails": "Une proportionnalité directe exige un quotient constant et une droite qui passe par l'origine. La représentation graphique de y = 3x + 2 est une droite, mais son quotient change. Pour x = 1, le quotient vaut 5. Pour x = 2, il vaut 4. Le +2 est un montant fixe qui ne varie pas avec x. Doubler x ne double donc pas y.",
      "correction": "Tester le quotient, pas l'allure de la droite. Diviser y par x pour au moins deux couples. Des résultats différents signifient que la relation est affine mais pas proportionnelle. La droite doit aussi passer par l'origine.",
      "contrast": {
        "wrong": "y = 3x + 2 est proportionnel parce que son graphique est une droite",
        "right": "y = 3x est proportionnel. y = 3x + 2 comporte un montant fixe, donc son quotient change"
      }
    },
    {
      "id": "m2",
      "belief": "Si une grandeur augmente pendant que l'autre diminue, la relation est une proportionnalité inverse.",
      "whyItFails": "Une relation décroissante peut suivre n'importe quelle règle. La quantité y = 100 − 2x diminue quand x augmente. Son produit par x n'est pas constant. Pour x = 5, le produit vaut 450. Pour x = 10, il vaut 800. La proportionnalité inverse exige que le produit reste le même. Le même total est alors partagé entre un nombre variable.",
      "correction": "Multiplier les deux valeurs du couple. Ne pas juger uniquement d'après le sens de variation. Un produit xy constant signifie une proportionnalité inverse. Un produit qui change signifie que la baisse vient d'autre chose.",
      "contrast": {
        "wrong": "le réservoir se vide, donc le temps et le volume sont inversement proportionnels",
        "right": "le volume diminue, mais seul un produit constant rendrait la relation inversement proportionnelle"
      }
    },
    {
      "id": "m3",
      "belief": "Le coefficient de proportionnalité est le montant ajouté à chaque fois. Ainsi, un tableau avec des écarts égaux est proportionnel.",
      "whyItFails": "Des écarts égaux signifient une différence constante, pas un quotient constant. Prenons la suite 3, 6, 9, 12. Ses écarts sont égaux. Son quotient vaut 3 à chaque fois : 3/1 = 6/2 = 9/3 = 12/4 = 3. Elle est donc proportionnelle. Prenons maintenant 5, 8, 11, 14. Ses écarts sont aussi égaux. Mais les quotients valent 5, 4, 3.67 et 3.5. Elle n'est donc pas proportionnelle. Le seul écart égal ne permet pas de décider. C'est le test du quotient qui décide.",
      "correction": "Trouver k en divisant une valeur de sortie par la valeur d'entrée correspondante. Tester ensuite le même quotient sur un autre couple. Une différence constante n'est pas un rapport constant.",
      "contrast": {
        "wrong": "5, 8, 11, 14 a un écart constant de 3, donc c'est proportionnel",
        "right": "5/1, 8/2, 11/3 et 14/4 ne sont pas égaux, donc la relation n'est pas proportionnelle"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Quatre stylos coûtent £6. Au même tarif, combien coûtent dix stylos ?",
      "hint": "Calculer d'abord le prix d'un stylo. Diviser £6 par quatre. Multiplier ensuite ce prix unitaire par dix.",
      "answer": "£15, car un stylo coûte £1.50 et 10 × 1.50 = 15",
      "feedback": {
        "correct": "Tu as trouvé le prix unitaire et tu l'as utilisé pour dix stylos. Le même quotient s'applique aux deux couples.",
        "incorrect": "Quatre stylos coûtent £6, donc un stylo coûte £1.50. Dix stylos coûtent dix fois ce prix, soit £15. Additionner £6 et £9 ne fonctionnerait que par hasard."
      }
    },
    {
      "id": "p2",
      "prompt": "Cinq machines mettent douze heures pour terminer un travail. Combien de temps six machines mettraient-elles au même rythme ?",
      "hint": "Le travail total est constant. Multiplier le nombre de machines par le nombre d'heures pour obtenir des heures-machine. Diviser ensuite par six.",
      "answer": "10 heures, car 5 × 12 = 60 heures-machine et 60 ÷ 6 = 10",
      "feedback": {
        "correct": "Tu as utilisé le produit constant, et non une différence constante. La machine supplémentaire a donc raccourci le travail de la bonne durée.",
        "incorrect": "Le travail fixe est 5 × 12 = 60 heures-machine. Six machines mettent 60 ÷ 6 = 10 heures, et non douze moins une. C'est le produit qui reste constant."
      }
    },
    {
      "id": "p3",
      "prompt": "y est inversement proportionnel à x. Quand x = 5, y = 8. Trouver y quand x = 10.",
      "hint": "La proportionnalité inverse a un produit constant. Multiplier 5 par 8 pour trouver la constante. Diviser ensuite par la nouvelle valeur de x.",
      "answer": "4, car 5 × 8 = 40 et 40 ÷ 10 = 4",
      "feedback": {
        "correct": "Tu as utilisé le produit constant et tu as aussi vérifié que 10 × 4 = 40. La relation de proportionnalité inverse est bien vérifiée.",
        "incorrect": "La constante est 5 × 8 = 40. La nouvelle valeur est 40 ÷ 10 = 4, et non 8 ÷ 2 au hasard. Doubler x divise y par deux uniquement parce que le produit reste 40."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "y est directement proportionnel à x. Lorsque x = 6, y = 18. Trouve y lorsque x = 10.",
      "modelAnswer": "30",
      "marking": [
        "Trouve la constante à partir de 18 ÷ 6 = 3.",
        "Multiplie la constante par 10 pour obtenir 30."
      ],
      "check": {
        "accepted": [
          "30"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un élève affirme que y = 3x + 2 est une proportionnalité directe car doubler x double la partie 3x. Explique pourquoi cette relation n'est pas directement proportionnelle.",
      "modelAnswer": "La proportionnalité directe exige que le quotient y/x soit constant et que le graphique passe par l'origine. Pour y = 3x + 2, lorsque x = 1, y = 5 et y/x = 5 ; lorsque x = 2, y = 8 et y/x = 4. Le quotient a changé, donc la relation n'est pas directe. Doubler x double 3x, mais le 2 fixe est toujours payé une fois ; 2(3x + 2) = 6x + 4, tandis que le remplacement de 2x dans la règle donne 6x + 2, de sorte que les résultats ne sont pas dans le même rapport. La droite est rectiligne mais son ordonnée à l'origine est 2, et non 0.",
      "marking": [
        "Indique que la proportionnalité directe exige un quotient constant et un graphique passant par l'origine.",
        "Calcule deux quotients, tels que 5/1 et 8/2, et montre qu'ils diffèrent.",
        "Explique que le 2 fixe ne varie pas proportionnellement avec x, de sorte que doubler x ne double pas y."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "y est inversement proportionnel à x. Lorsque x = 3, y = 4. Trouve y lorsque x = 6.",
      "modelAnswer": "2",
      "marking": [
        "Trouve le produit constant 3 × 4 = 12.",
        "Divise 12 par le nouveau x pour obtenir 2."
      ],
      "check": {
        "accepted": [
          "2"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Le temps de trajet d'un cycliste est inversement proportionnel à sa vitesse moyenne pour un parcours fixe. À 15 km/h, le trajet prend 40 minutes. Combien de temps cela prend-il à 20 km/h, et quelle vitesse moyenne ferait durer le trajet 30 minutes ?",
      "whyItTransfers": "L'élève doit choisir la proportionnalité inverse à partir d'une situation réelle, trouver la constante à partir d'un temps et d'une vitesse plutôt qu'à partir d'un nombre d'ouvriers, puis utiliser cette même constante dans les deux sens. Les unités sont différentes des exemples de la leçon, ce qui oblige à comprendre l'invariant plutôt qu'à l'identifier dans un tableau mémorisé.",
      "answer": "La constante est 15 × 40 = 600 vitesse-minutes. À 20 km/h, le temps est de 600 ÷ 20 = 30 minutes. Pour un trajet de 30 minutes, la vitesse est de 600 ÷ 30 = 20 km/h, ce qui concorde avec le premier résultat. Le produit reste 600 car le parcours est le même ; doubler la vitesse divise le temps par deux, mais uniquement parce que la distance est fixe.",
      "marking": [
        "Multiplie 15 par 40 pour trouver la constante 600.",
        "Divise 600 par 20 pour obtenir 30 minutes.",
        "Divise 600 par 30 pour obtenir 20 km/h.",
        "Explique que la distance fixe rend le produit constant, de sorte que la relation est inverse."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Si y est directement proportionnel à x et y = 12 lorsque x = 4, trouve y lorsque x = 7.",
      "answer": "21. La constante est 12 ÷ 4 = 3, donc y = 3 × 7 = 21 ; le quotient est 3 pour les deux paires.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Si y est inversement proportionnel à x et y = 5 lorsque x = 6, trouve y lorsque x = 15.",
      "answer": "2. Le produit est 30, donc y = 30 ÷ 15 = 2 ; le produit est 30 pour les deux paires.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Un tableau donne x = 1, 2, 3 et y = 4, 7, 10. y est-il directement proportionnel à x ? Explique en une phrase.",
      "answer": "Non : les quotients sont 4, 3,5 et 3,33, ils ne sont donc pas constants. Les différences égales de 3 montrent une relation linéaire, et non proportionnelle.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Sais-tu tester la proportionnalité directe en vérifiant un quotient constant et l'origine ?",
    "Sais-tu trouver le coefficient de proportionnalité et l'utiliser pour mettre une quantité à l'échelle ?",
    "Sais-tu reconnaître la proportionnalité inverse à partir d'un produit constant et utiliser y = k/x ?",
    "Sais-tu distinguer les relations proportionnelles des droites qui montent ou descendent simplement ?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Chaque relation est lue comme une phrase — y est égal à k fois x, ou x fois y est égal à k — et chaque tableau est décrit par ses paires plutôt que par la seule position de ses colonnes."
    },
    {
      "need": "dyslexia",
      "alternative": "Le test est écrit sur sa propre ligne avant le calcul algébrique : diviser pour la proportionnalité directe, multiplier pour la proportionnalité inverse, puis écrire l'équation."
    },
    {
      "need": "motor",
      "alternative": "Les réponses sont saisies sous forme de valeur ou d'équation courte ; aucun tracé de graphique ni glisser-déposer n'est requis pour démontrer la relation."
    },
    {
      "need": "colour-vision",
      "alternative": "Le graphique est décrit par son ordonnée à l'origine et son quotient constant, de sorte qu'une différence de couleur entre les lignes n'est jamais la seule preuve."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Rédigé pour OpenMind.",
      "reproduction": "none",
      "note": "Toutes les explications, tous les tableaux, exemples résolus, exercices pratiques et le transfert cyclique sont originaux d'OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Portée citée par rapport au contenu disciplinaire des mathématiques du GCSE publié pour les rapports, proportions et taux de variation.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Équipe pédagogique OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-09",
      "method": "ai-assisted-then-edited"
    }
  ],
  "reviews": [],
  "learnerTesting": [],
  "translations": [
    {
      "language": "fr",
      "status": "machine",
      "translator": "OpenMind machine draft; awaiting native French teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const FRENCH_TITLE = "Proportionnalité";
