import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (fr). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const FRENCH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "ratio",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Mathématiques GCSE, ratio, proportion et taux de variation : notation du ratio, simplification et ratios équivalents, partage d'une quantité selon un ratio donné et ratios en contexte",
    "level": "De la Key Stage 3 au GCSE Foundation",
    "note": "Périmètre cité d'après le contenu publié du programme. La leçon distingue clairement le rapport partie-à-partie et le rapport partie-au-tout, et traite le ratio comme une comparaison plutôt que comme une fraction. Aucun texte de référentiel ou de manuel n'est reproduit."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Interpréter un ratio comme une comparaison de parts et dire ce que représente le tout lorsque les parts sont réunies.",
      "evidence": "Pour un ratio de 3 : 2, l'élève identifie trois parts d'un type et deux d'un autre, indique qu'il y a cinq parts en tout et écrit les deux parts comme 3/5 et 2/5 du tout plutôt que 3/2 et 2/3."
    },
    {
      "statement": "Simplifier un ratio et former un ratio équivalent en multipliant ou en divisant chaque part par le même nombre non nul.",
      "evidence": "L'élève simplifie 18 : 24 en 3 : 4 en divisant les deux parts par 6, et explique pourquoi l'ajout de 1 aux deux parts de 3 : 2 donne 4 : 3, qui n'est pas équivalent."
    },
    {
      "statement": "Partager une quantité selon un ratio donné, y compris un ratio dont les parts ont des unités différentes, et vérifier que les parts reconstituent le tout.",
      "evidence": "L'élève partage £84 selon le ratio 5 : 2 pour obtenir £60 et £24, et convertit 1.5 m : 50 cm en 150 : 50 avant de le simplifier en 3 : 1."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "fractions",
      "division",
      "multiplication"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Une classe compte 12 filles et 18 garçons. Quelle fraction de la classe représente les filles ?",
        "answer": "12/30, qui se simplifie en 2/5. Le dénominateur est la classe entière, 12 + 18 = 30, et non le nombre de garçons.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d2",
        "question": "Simplifie 15/20 et dis par quel nombre tu as divisé les deux termes.",
        "answer": "3/4, après avoir divisé le numérateur et le dénominateur par 5. La valeur ne change pas car les deux termes ont été divisés par le même nombre.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d3",
        "question": "Combien font 84 divisé par 7 ?",
        "answer": "12. Partager selon un ratio revient à diviser la quantité par le nombre total de parts ; cette division est donc supposée acquise. Si ce n'est pas solide, reprends la leçon sur la division pour revoir la méthode liée à la valeur de position avant de continuer.",
        "targets": [
          "division"
        ]
      },
      {
        "id": "d4",
        "question": "Combien font 5 multiplié par 12 ?",
        "answer": "60. Chaque part du partage est la valeur d'une part multipliée par son nombre de parts. Si ce n'est pas solide, décompose 12 en 10 et 2, puis multiplie chaque terme par 5.",
        "targets": [
          "multiplication"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Une bouteille de sirop indique une part de jus pour quatre parts d'eau. Si tu interprètes cela comme un quart de jus, la boisson sera-t-elle plus forte ou plus faible que prévu ?",
    "why": "Un ratio compare une part à une autre part, tandis qu'une fraction compare une part au tout. Additionner d'abord les parts fait apparaître le tout, et ce même modèle permet de simplifier, de partager et de convertir des unités."
  },
  "explanation": [
    {
      "heading": "Un rapport compare des parties entre elles",
      "paragraphs": [
        "Un rapport place deux quantités côte à côte, comme 3 : 2. Il indique qu'il y a trois parts d'une sorte et deux parts d'une autre. Le deux-points signifie simplement que les quantités sont comparées. Cela ne veut pas dire diviser, et ce n'est pas une fraction. Un rapport compte combien il y a de parts de chaque sorte. Il n'indique jamais la taille d'une part. Ainsi, 3 : 2, 6 : 4 et 30 : 20 représentent tous un seul mélange. Chaque version suit le même modèle de trois pour deux. Une bouteille de sirop peut indiquer une part de sirop pour quatre parts d'eau. C'est un rapport, et cela ne représente pas un quart de sirop. Le sirop partage la boisson avec quatre parts d'eau.",
        "Lorsque vous voulez obtenir une part du tout, additionnez d'abord les parts. Un mélange de 3 : 2 comporte cinq parts au total. La première quantité représente 3/5 du mélange. La seconde en représente 2/5. Écrire 3/2 compare une part avec l'autre part. Ce n'est pas une part du tout. Placez plutôt chaque part sur le nombre total de parts. Les deux fractions doivent s'additionner pour former un, car ensemble, elles constituent le tout. Vérification : 3/5 + 2/5 = 5/5 = 1. Additionnez les parts de chaque rapport avant d'écrire une fraction. C'est à cette étape que la plupart des erreurs de rapport commencent. Les apprenants placent souvent une part sur l'autre part. Utiliser le mauvais total change toutes les parts qui suivent."
      ],
      "taught": {
        "paragraphs": [
          "Un ratio place deux quantités côte à côte, par exemple 3 : 2. Cela signifie trois parts d'un type et deux parts de l'autre. Les deux-points comparent les quantités ; ils ne signifient pas une division ni une fraction. Ainsi, 3 : 2, 6 : 4 et 30 : 20 désignent tous le même mélange.",
          "Pour écrire une part du tout, additionnez d'abord les parts. Un mélange 3 : 2 a cinq parts au total, donc la première quantité représente 3/5 du tout et la seconde 2/5. Écrire 3/2 compare une part à l'autre part, et non au tout. Les deux parts doivent s'additionner pour faire 1."
        ],
        "keyTerms": [
          "ratio",
          "part",
          "tout"
        ],
        "question": "Une boisson est mélangée selon le ratio 1 : 4 (jus : eau). Quelle fraction de la boisson est composée de jus ?",
        "choices": [
          {
            "text": "1/5",
            "correct": true,
            "why": "Le ratio a 1 + 4 = 5 parts au total, donc le jus représente 1 de ces 5 parts : 1/5."
          },
          {
            "text": "1/4",
            "correct": false,
            "why": "Cela compare uniquement le jus à l'eau. La boisson entière comprend les deux parties, ce qui donne 1/5 de jus."
          },
          {
            "text": "4/5",
            "correct": false,
            "why": "Il s'agit de la part d'eau. Le jus représente 1 part sur 5, donc 1/5."
          },
          {
            "text": "1/2",
            "correct": false,
            "why": "Les deux quantités sont dans un ratio de 1 : 4, elles ne sont pas égales. Le jus représente 1/5 de la boisson."
          }
        ],
        "why": "Additionnez les parts : 1 + 4 = 5. Le jus représente une part sur cinq, sa fraction est donc 1/5.",
        "rule": "Un ratio compare des parts entre elles, donc additionnez les parts pour trouver le tout avant d'écrire une part sous forme de fraction.",
        "formula": {
          "notation": "1 : 4 jus : eau\nparts = 1 + 4 = 5\npart de jus = 1/5\npart d'eau = 4/5\nvérification : 1/5 + 4/5 = 1",
          "meaning": "Le ratio compte les parts, donc le tout est la somme des parts. Chaque part correspond à son nombre de parts divisé par le nombre total de parts.",
          "example": "Un mélange 3 : 2 a cinq parts, ses parts sont donc 3/5 et 2/5, et non 3/2 et 2/3. Ces fractions s'additionnent pour faire 1."
        },
        "quickGo": {
          "prompt": "Un mélange de peinture utilise du rouge et du blanc dans le ratio 3 : 5. Quelle fraction du mélange est rouge ?",
          "choices": [
            {
              "text": "3/8",
              "correct": true,
              "why": "Le mélange a 3 + 5 = 8 parts, et 3 d'entre elles sont rouges, donc le rouge représente 3/8."
            },
            {
              "text": "3/5",
              "correct": false,
              "why": "Cela compare uniquement le rouge au blanc. Le mélange entier a 8 parts, donc le rouge représente 3/8."
            },
            {
              "text": "5/8",
              "correct": false,
              "why": "Il s'agit de la part de blanc. Le rouge représente 3 des 8 parts, donc 3/8."
            },
            {
              "text": "5/3",
              "correct": false,
              "why": "Cela compare le blanc au rouge et est supérieur à un tout. Le rouge représente 3/8 du mélange."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Les rapports équivalents sont obtenus en mettant chaque partie à l'échelle",
      "paragraphs": [
        "Multipliez chaque partie par le même nombre et la comparaison reste valable. En partant de 3 : 2, multiplier les deux parties par quatre donne 12 : 8. Le lot est plus grand, mais le mélange est identique. Pour simplifier un rapport, divisez chaque partie par un facteur commun. Prenez 18 : 24. Les deux parties se divisent par 6, donc la forme la plus simple est 3 : 4. De même, 6 : 9 se réduit à 2 : 3 après division par 3. Un rapport sous sa forme la plus simple n'a aucun nombre entier qui divise toutes ses parties. Cette règle suppose que chaque partie est mise à l'échelle par le même facteur. Mettre les deux parties à l'échelle ne modifie pas la comparaison.",
        "Ajouter la même quantité à chaque partie ne constitue pas une mise à l'échelle. À partir de 3 : 2, ajouter un aux deux parties donne 4 : 3. C'est un mélange différent. Trois parts contre deux n'est pas la même chose que quatre contre trois. Une recette doublée en ajoutant une tasse à chaque ingrédient aurait un mauvais goût. Seule la multiplication ou la division de chaque partie par un même nombre préserve la comparaison. Soustraire la même quantité échoue également, pour la même raison. Prenez 6 : 4. Soustrayez 2 de chaque partie. Cela donne 4 : 2, ce qui fait 2 : 1. La proportion a changé, donc le rapport a changé."
      ],
      "taught": {
        "paragraphs": [
          "Multiplier chaque terme d'un ratio par le même nombre conserve la comparaison. En partant de 3 : 2, multiplier les deux termes par 4 donne 12 : 8 : le lot est plus grand mais le mélange reste identique. Pour simplifier un ratio, divisez chaque terme par un facteur commun, par exemple 18 : 24 divisé par 6 donne 3 : 4. Un ratio sous sa forme la plus simple n'a aucun entier supérieur à 1 divisant chaque terme.",
          "Ajouter ou soustraire la même quantité à chaque terme ne conserve pas le ratio. À partir de 3 : 2, ajouter 1 aux deux termes donne 4 : 3, un mélange différent ; à partir de 6 : 4, soustraire 2 à chaque terme donne 4 : 2 = 2 : 1, ce qui est également différent. Seule la multiplication ou la division de chaque terme par le même nombre non nul donne un ratio équivalent."
        ],
        "keyTerms": [
          "ratio équivalent",
          "simplifier",
          "forme la plus simple"
        ],
        "question": "Quel ratio est équivalent à 3 : 2 ?",
        "choices": [
          {
            "text": "12 : 8",
            "correct": true,
            "why": "Multiplier 3 et 2 par 4 donne 12 : 8, ce qui représente la même comparaison de 3 pour 2."
          },
          {
            "text": "4 : 3",
            "correct": false,
            "why": "Cela ajoute 1 à chaque terme. L'addition modifie la comparaison ; 3 : 2 mis à l'échelle par 4 donne 12 : 8."
          },
          {
            "text": "9 : 4",
            "correct": false,
            "why": "Cela élève chaque terme au carré. L'élévation au carré n'est pas une mise à l'échelle par le même facteur : 3 : 2 devient 9 : 6 si multiplié par 3."
          },
          {
            "text": "6 : 5",
            "correct": false,
            "why": "Cela ajoute 3 à chaque terme. Seule la multiplication ou la division de chaque terme conserve l'équivalence du ratio."
          }
        ],
        "why": "Multiplier les deux termes de 3 : 2 par 4 donne 12 : 8, la comparaison reste donc inchangée.",
        "rule": "Multiplier ou diviser chaque terme d'un ratio par le même nombre non nul donne un ratio équivalent, mais ajouter ou soustraire la même quantité le modifie.",
        "formula": {
          "notation": "3 : 2 × 4 = 12 : 8\n18 : 24 ÷ 6 = 3 : 4\n3 : 2 ajouter 1 à chaque terme = 4 : 3   (mélange différent)\n6 : 4 soustraire 2 = 4 : 2 = 2 : 1   (mélange différent)",
          "meaning": "Mettre chaque terme à l'échelle par le même facteur conserve la même comparaison. Ajouter ou soustraire modifie les tailles relatives, donc le mélange change.",
          "example": "18 : 24 se simplifie en 3 : 4 en divisant les deux termes par 6. La forme la plus simple n'a plus de facteur commun entier."
        },
        "quickGo": {
          "prompt": "Quelle est la forme la plus simple de 24 : 36 ?",
          "choices": [
            {
              "text": "2 : 3",
              "correct": true,
              "why": "Divisez les deux termes par leur plus grand commun diviseur, 12 : 24 ÷ 12 = 2 et 36 ÷ 12 = 3."
            },
            {
              "text": "4 : 6",
              "correct": false,
              "why": "Les deux termes sont encore divisibles par 2, ce n'est donc pas la forme la plus simple. Diviser par 12 donne 2 : 3."
            },
            {
              "text": "3 : 2",
              "correct": false,
              "why": "Cela inverse l'ordre de la comparaison. 24 : 36 se simplifie en 2 : 3."
            },
            {
              "text": "12 : 18",
              "correct": false,
              "why": "Les deux termes sont encore divisibles par 6, ce n'est donc pas la forme la plus simple. Diviser par 12 donne 2 : 3."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Partager une quantité signifie donner à chaque partie sa valeur",
      "paragraphs": [
        "Pour partager une quantité, commencez par additionner les parts du ratio. Pour 3 : 5, le total est de huit parts. Divisez la quantité par huit pour trouver la valeur d'une part. Puis multipliez par le nombre de parts correspondant. Partageons maintenant 80 £ selon le ratio 3 : 5. Une part vaut 80 £ ÷ 8 = 10 £. La première part est de 3 × 10 £ = 30 £. La seconde est de 5 × 10 £ = 50 £. Vérification : 30 £ + 50 £ = 80 £. La vérification est importante car elle permet de détecter une erreur dans le nombre de parts. Si les parts ne permettent pas de reconstituer le montant total, vérifiez à nouveau le nombre total de parts.",
        "Un modèle en barres illustre le même raisonnement avec des cases. Dessinez huit cases égales, trois pour la première part et cinq pour la seconde. Marquez une case avec sa valeur. Si vous divisiez par trois ou cinq au lieu de huit, il resterait des cases. Le nombre de cases est toujours égal à la somme des parts. Convertissez les unités avant de partager ou de comparer. Un mètre et demi équivaut à 150 centimètres. Ainsi, 1.5 m : 50 cm devient 150 : 50. Ce qui se simplifie en 3 : 1. Laisser des mètres face à des centimètres reviendrait à comparer des choses différentes. Cette méthode suppose que chaque part a la même valeur."
      ],
      "taught": {
        "paragraphs": [
          "Pour partager une quantité selon un ratio, additionnez les parts pour obtenir le nombre total de parts, divisez la quantité par ce total pour trouver la valeur d'une part, puis multipliez par le nombre de parts de chaque côté. Pour 3 : 5, le total est de 8 parts ; partager 80 £ donne 10 £ pour une part, puis 30 £ et 50 £. Vérifiez que la somme des parts redonne bien 80 £.",
          "Un modèle en barres illustre le même raisonnement avec des cases égales, en dessinant le nombre total de cases et en ombrant celles correspondant à chaque part. Convertissez les unités avant de comparer ou de partager : 1,5 m : 50 cm devient 150 cm : 50 cm, ce qui donne 150 : 50 = 3 : 1. Laisser des mètres face à des centimètres compare des unités différentes. La méthode suppose que chaque part a la même valeur unitaire."
        ],
        "keyTerms": [
          "partager",
          "modèle en barres",
          "unité"
        ],
        "question": "Partagez 80 £ selon le ratio 3 : 5. Quelles sont les parts ?",
        "choices": [
          {
            "text": "30 £ et 50 £",
            "correct": true,
            "why": "Il y a 3 + 5 = 8 parts, donc une part vaut 80 £ ÷ 8 = 10 £. Les parts sont 3 × 10 £ = 30 £ et 5 × 10 £ = 50 £."
          },
          {
            "text": "50 £ et 30 £",
            "correct": false,
            "why": "Cela inverse les parts. Les 3 parts viennent en premier : 30 £, puis les 5 parts : 50 £."
          },
          {
            "text": "3 £ et 5 £",
            "correct": false,
            "why": "Ce sont les nombres de parts, pas les valeurs monétaires. Une part vaut 10 £, ce qui donne 30 £ et 50 £."
          },
          {
            "text": "15 £ et 25 £",
            "correct": false,
            "why": "Cela utilise une valeur de part de 5 £. Les huit parts se partagent 80 £, donc une part vaut 10 £."
          }
        ],
        "why": "Il y a 8 parts au total, donc une part vaut 80 £ ÷ 8 = 10 £, ce qui donne 3 parts = 30 £ et 5 parts = 50 £.",
        "rule": "Pour partager une quantité, additionnez les parts, divisez la quantité par le nombre total de parts, puis multipliez par chaque part.",
        "formula": {
          "notation": "80 £ en 3 : 5\nparts = 3 + 5 = 8\nune part = 80 £ ÷ 8 = 10 £\nparts = 3 × 10 £ = 30 £ et 5 × 10 £ = 50 £\nvérification : 30 £ + 50 £ = 80 £\n1,5 m : 50 cm = 150 : 50 = 3 : 1",
          "meaning": "La quantité est partagée équitablement entre le nombre total de parts. Chaque part est construite à partir de son nombre de parts.",
          "example": "Un modèle en barres avec huit cases égales montre trois cases pour 30 £ et cinq cases pour 50 £. Chaque case vaut 10 £."
        },
        "quickGo": {
          "prompt": "Partagez 45 selon le ratio 4 : 5.",
          "choices": [
            {
              "text": "20 et 25",
              "correct": true,
              "why": "Il y a 4 + 5 = 9 parts, donc une part vaut 45 ÷ 9 = 5. Les parts sont 4 × 5 = 20 et 5 × 5 = 25."
            },
            {
              "text": "25 et 20",
              "correct": false,
              "why": "Cela inverse les parts. Les 4 parts viennent en premier : 20, puis les 5 parts : 25."
            },
            {
              "text": "4 et 5",
              "correct": false,
              "why": "Ce sont les nombres de parts, pas les parts. Une part vaut 5, ce qui donne 20 et 25."
            },
            {
              "text": "22 et 23",
              "correct": false,
              "why": "Cela divise 45 presque également et ignore le ratio 4 : 5. Une part vaut 5, ce qui donne 20 et 25."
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
      "body": "Le rapport 3 : 2 compare trois parts à deux parts, ce qui fait cinq parts égales au total. Les parts sont 3/5 et 2/5 du tout, et non 3/2 ou 2/3.",
      "notation": "3 : 2   →   3 parts à 2 parts   →   3 + 2 = 5 parts au total   →   3/5 et 2/5 du tout",
      "caption": "Le rapport 3 : 2 comporte cinq parts en tout. La première part représente trois de ces cinq parts. La deuxième part en représente deux. Les fractions du tout sont 3/5 et 2/5. Ce ne sont pas 3/2 et 2/3."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "La barre est divisée en cinq cases égales : trois cases ombrées pour 3 et deux cases unies pour 2. Le diagramme montre le rapport 3 : 2 sous forme de trois parts et de deux parts d'un tout unique.",
      "notation": "3 : 2   →   [ ][ ][ ] | [ ][ ]   →   cinq parts égales",
      "caption": "La barre comporte cinq cases car 3 + 2 = 5. Les trois cases ombrées représentent les trois cinquièmes de la barre. Les deux cases unies en représentent les deux cinquièmes. Trois cases seules seraient incorrectes, car la seconde part en exige deux.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "3 parts",
              "units": 3,
              "shade": true
            },
            {
              "label": "2 parts",
              "units": 2
            }
          ],
          "totalLabel": "5 parts égales"
        },
        "caption": "Une barre divisée en cinq cases égales : trois ombrées et deux unies. Le tout représente cinq parts. La part ombrée est 3/5. La part unie est 2/5."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Le calcul montre 1,5 m : 50 cm convertis dans la même unité : 150 cm : 50 cm, puis 150 : 50, ce qui se simplifie en 3 : 1.",
      "notation": "1,5 m : 50 cm   →   150 cm : 50 cm   →   150 : 50   →   3 : 1",
      "caption": "Un mètre et demi équivaut à 150 centimètres. La comparaison est de 150 à 50. Cela se simplifie en 3 : 1. Écrire 1,5 : 50 compare des mètres à des centimètres. Cela donne un rapport dénué de sens."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Simplifie 18 : 24 et exprime chaque part sous forme de fraction du tout.",
      "steps": [
        {
          "move": "Trouve un nombre qui divise les deux parts. Six divise 18 et 24, donc divise les deux par 6.",
          "why": "Diviser chaque part par le même nombre maintient la comparaison inchangée. Les parts sont regroupées en lots plus importants. Le mélange ne change pas."
        },
        {
          "move": "Le rapport simplifié est 3 : 4. Additionne les parts pour trouver le tout : 3 + 4 = 7.",
          "why": "Le tout est la somme des parts. Le rapport simplifié comporte sept parts égales au total. Combiner les deux parts en fait un tout unique."
        },
        {
          "move": "La première part est 3 des 7 parts. La seconde est 4 sur 7. Les fractions sont 3/7 et 4/7. Vérifie que 3/7 + 4/7 = 1.",
          "why": "Une fraction du tout utilise le total comme dénominateur. Les deux parts doivent s'additionner pour faire un. Ensemble, elles forment le tout. Ainsi, 3 : 4 signifie 3/7 et 4/7, et non 3/4 et 4/3."
        }
      ],
      "answer": "3 : 4 ; les parts sont 3/7 et 4/7 du tout"
    },
    {
      "id": "w2",
      "prompt": "Partage 84 £ dans le rapport 5 : 2.",
      "steps": [
        {
          "move": "Additionne les parts : 5 + 2 = 7 parts égales en tout.",
          "why": "Le rapport indique la part de chaque lot. Il n'indique pas la valeur d'une part. L'addition des parts donne le nombre de cases égales."
        },
        {
          "move": "Divise 84 £ par 7 pour trouver la valeur d'une part. 84 ÷ 7 = 12 £.",
          "why": "Sept parts égales font 84 £. Une part vaut donc 84 £ divisé par sept. Chaque part est construite à partir de cette valeur unitaire."
        },
        {
          "move": "Multiplie chaque partie du rapport par 12 £. 5 × 12 = 60 £ et 2 × 12 = 24 £. Vérifie que 60 £ + 24 £ = 84 £.",
          "why": "La première part reçoit cinq des sept parts. La seconde en reçoit deux. Les parts valent donc cinq et deux fois la valeur unitaire. La vérification montre que les parts reconstituent 84 £ sans perte."
        }
      ],
      "answer": "60 £ et 24 £"
    },
    {
      "id": "w3",
      "prompt": "Écris le rapport 1,5 m : 50 cm sous sa forme la plus simple.",
      "steps": [
        {
          "move": "Convertis les deux quantités dans la même unité. 1,5 m équivaut à 150 cm, le rapport devient donc 150 cm : 50 cm.",
          "why": "Un rapport compare des quantités de même nature. Les mètres et les centimètres sont des unités de taille différente. La conversion préalable exprime les deux nombres dans une seule unité. C'est ce que la comparaison requiert."
        },
        {
          "move": "Retire l'unité commune. Divise les deux parts par 50. 150 ÷ 50 = 3 et 50 ÷ 50 = 1.",
          "why": "Les deux quantités sont désormais en centimètres. L'unité commune peut être omise du rapport. Diviser les deux nombres par le même facteur simplifie la comparaison."
        },
        {
          "move": "La forme la plus simple est 3 : 1. La première longueur est trois fois supérieure à la seconde.",
          "why": "Le rapport simplifié indique que 150 cm vaut trois fois 50 cm. Le 3 et le 1 constituent la comparaison. Ils ne correspondent pas aux mesures initiales. Vérification : 3 × 50 = 150."
        }
      ],
      "answer": "3 : 1"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Un rapport de 3 : 2 signifie que la première part représente 3/2 du tout.",
      "whyItFails": "La fraction 3/2 compare la première part à la seconde. Elle ne compare pas une part au tout. Le tout englobe les deux parts, il comporte donc 3 + 2 = 5 parts. La première part est 3/5. La seconde est 2/5. Une part de 3/2 dépasserait un tout entier. Le second ingrédient n'aurait plus de place.",
      "correction": "Additionne d'abord les parts pour trouver le tout. Place ensuite chaque part sur ce total. Pour 3 : 2, les parts sont 3/5 et 2/5. La somme de ces deux fractions donne 1.",
      "contrast": {
        "wrong": "3 : 2 signifie que 3/2 du mélange correspond au premier ingrédient",
        "right": "3 : 2 divise le mélange en cinq parts. La première est 3/5 et la seconde est 2/5"
      }
    },
    {
      "id": "m2",
      "belief": "Ajouter la même quantité aux deux parts permet de conserver un rapport équivalent.",
      "whyItFails": "L'addition modifie la taille des parts. Elle ne les met pas à l'échelle ensemble. À partir de 3 : 2, ajouter un donne 4 : 3. Quatre contre trois est une comparaison différente de trois contre deux. La première part passe de trois cinquièmes à quatre septimaux. Seule la multiplication ou la division de chaque part préserve la comparaison.",
      "correction": "Applique une mise à l'échelle par multiplication ou division, et non par addition. Multiplie les deux parts par le même facteur pour un lot plus grand. Divise les deux par un facteur commun pour simplifier. Ajouter un nombre modifie le rapport.",
      "contrast": {
        "wrong": "Ajouter 1 aux deux parts maintient le mélange identique. 3 : 2 devient 4 : 3",
        "right": "Multiplier les deux parts par 2 donne 6 : 4, ce qui représente toujours trois pour deux"
      }
    },
    {
      "id": "m3",
      "belief": "Un rapport peut être simplifié sans convertir d'abord les différentes unités.",
      "whyItFails": "Un rapport ne compare que des quantités exprimées dans la même unité. Le rapport 1,5 m : 50 cm n'est pas 1,5 : 50. Le premier nombre compte des mètres. Le second compte des centimètres. Les diviser revient à comparer un mètre à un centimètre. Le résultat est cent fois trop petit.",
      "correction": "Convertis les deux quantités dans une unité commune avant de simplifier. 1,5 m devient 150 cm. Le rapport est donc 150 : 50, ce qui se simplifie en 3 : 1.",
      "contrast": {
        "wrong": "1,5 m : 50 cm se simplifie en 1,5 : 50",
        "right": "1,5 m : 50 cm équivaut à 150 cm : 50 cm. Cela se simplifie en 3 : 1"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Simplifie le rapport 24 : 36.",
      "hint": "Trouve le plus grand nombre qui divise les deux parts. Les deux sont des multiples de douze. Divise chaque part par douze.",
      "answer": "2 : 3. Les deux parts se divisent par 12. 24 ÷ 12 = 2 et 36 ÷ 12 = 3",
      "feedback": {
        "correct": "Les deux parts ont été divisées par le même facteur. La comparaison reste inchangée. Le rapport est sous sa forme la plus simple.",
        "incorrect": "Le plus grand facteur commun est 12. 24 divisé par 12 donne 2 et 36 divisé par 12 donne 3. La forme la plus simple est donc 2 : 3. Ne diviser qu'une seule part modifierait la comparaison."
      }
    },
    {
      "id": "p2",
      "prompt": "Partage 45 dans le rapport 4 : 5.",
      "hint": "Additionne d'abord les parts. Quatre parts plus cinq parts font neuf parts égales. Une part représente 45 divisé par neuf.",
      "answer": "20 et 25. 4 + 5 = 9, donc une part vaut 45 ÷ 9 = 5. Ensuite, 4 × 5 = 20 et 5 × 5 = 25",
      "feedback": {
        "correct": "Les parts ont été additionnées pour trouver le tout. La valeur d'une part a été déterminée. Les deux parts ont été vérifiées par rapport à 45.",
        "incorrect": "Il y a neuf parts égales, donc une part vaut 5. Les parts correspondent à quatre parts et cinq parts : 20 et 25. Diviser 45 par quatre ou cinq utiliserait une part comme s'il s'agissait du tout."
      }
    },
    {
      "id": "p3",
      "prompt": "De la farine et du sucre sont mélangés dans le rapport 5 : 2. La recette utilise 300 g de farine. Quelle quantité de sucre faut-il ? Quelle est la masse totale ?",
      "hint": "Cinq parts de farine représentent 300 g. Trouve d'abord la masse d'une part. Utilise ensuite deux parts pour le sucre.",
      "answer": "120 g de sucre et 420 g au total. Une part vaut 300 ÷ 5 = 60 g. Le sucre représente donc 2 × 60 = 120 g. Le total est 300 + 120 = 420 g.",
      "feedback": {
        "correct": "Tu as déterminé la valeur d'une part à partir de la farine. Tu l'as appliquée pour le sucre et le total. Le rapport a été appliqué de la même manière à chaque fois.",
        "incorrect": "Cinq parts de farine font 300 g, donc une part vaut 60 g. Le sucre représente deux parts, soit 120 g. Le total est 300 + 120 = 420 g. Diviser 300 par 2 inverserait le rapport."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Simplifiez le rapport 45 : 60.",
      "modelAnswer": "3 : 4",
      "marking": [
        "Divise les deux parties par le même facteur commun, ici 15.",
        "Donne le rapport sous sa forme la plus simple, soit 3 : 4."
      ],
      "check": {
        "accepted": [
          "3 : 4",
          "3:4",
          "3 to 4"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un apprenant affirme que 3 : 2 signifie que la première part représente 3/2 du tout. Expliquez pourquoi c'est incorrect. Écrivez les deux parts sous forme de fractions du tout.",
      "modelAnswer": "Le rapport 3 : 2 compare la première partie avec la deuxième partie, pas avec le tout. Le tout contient les deux parts, il comporte donc 3 + 2 = 5 parts égales. La première part représente donc 3/5 du tout et la deuxième 2/5. La fraction 3/2 compare la première partie avec la deuxième, et elle est supérieure à un tout car la première partie est plus grande que la deuxième ; cela ne peut pas être une part du tout alors que la deuxième partie doit aussi y tenir. La vérification est que 3/5 + 2/5 = 1, donc les deux parts constituent le mélange entier.",
      "marking": [
        "Identifie que le rapport compare une partie à une autre partie, tandis qu'une fraction du tout compare une partie au total.",
        "Additionne les parts pour obtenir un tout de cinq parts.",
        "Donne 3/5 et 2/5 et vérifie que leur somme est égale à un."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Partagez 72 selon le rapport 5 : 4.",
      "modelAnswer": "40 et 32",
      "marking": [
        "Additionne les parts pour obtenir neuf parts égales et divise 72 par 9.",
        "Multiplie 5 et 4 par la valeur d'une part, soit 8."
      ],
      "check": {
        "accepted": [
          "40 and 32",
          "40:32",
          "40,32",
          "40 and 32 pounds"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Simplifiez le rapport 1,5 m : 50 cm. Expliquez pourquoi les unités doivent être converties avant de simplifier le rapport.",
      "modelAnswer": "1,5 m équivaut à 150 cm, donc le rapport est 150 cm : 50 cm. Les unités sont maintenant les mêmes, donc les deux parties peuvent être divisées par 50 pour donner 3 : 1. Sans conversion, 1,5 : 50 comparerait des mètres avec des centimètres, et les deux nombres compteraient des unités de tailles différentes ; le rapport ne décrirait pas la même comparaison.",
      "marking": [
        "Convertit 1,5 m en 150 cm.",
        "Simplifie 150 : 50 en 3 : 1.",
        "Explique qu'un rapport compare des nombres d'une même unité, donc les unités doivent correspondre d'abord."
      ]
    },
    {
      "id": "a5",
      "kind": "constructed-response",
      "prompt": "Un mélange de peinture utilise du bleu et du blanc dans un rapport de 2 : 5. Un décorateur dispose de 1,2 litre de bleu et 4 litres de blanc. Si tout le bleu est utilisé, quelle quantité de blanc est nécessaire et combien en reste-t-il ? Si tout le blanc est utilisé à la place, quelle quantité de bleu est nécessaire ? Quelle couleur limite le mélange ?",
      "modelAnswer": "Pour chaque 2 litres de bleu, le mélange nécessite 5 litres de blanc, donc 1,2 litre de bleu nécessite 1,2 × 5/2 = 3 litres de blanc. Il reste donc 4 − 3 = 1 litre de blanc. Utiliser la totalité des 4 litres de blanc nécessiterait 4 × 2/5 = 1,6 litre de bleu, ce qui représente 0,4 litre de plus que ce dont dispose le décorateur. Le bleu est donc la couleur limitante : le stock de blanc est plus que suffisant pour tout le bleu, mais le bleu n'est pas suffisant pour tout le blanc.",
      "marking": [
        "Met le rapport à l'échelle à partir de 2 parts de bleu pour 1,2 litre, sans ajouter la même quantité des deux côtés.",
        "Trouve que 3 litres de blanc sont nécessaires et qu'il en reste 1 litre.",
        "Trouve que 1,6 litre de bleu est nécessaire pour tout le blanc et identifie le bleu comme limitant."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Un mélange de béton utilise du ciment et du sable dans un rapport de 1 : 4 en masse. Un constructeur possède 150 kg de ciment et 750 kg de sable. Si le constructeur utilise tous les 150 kg de ciment, quelle quantité de sable est nécessaire, quelle quantité de sable reste-t-il, et que faudrait-il pour utiliser tous les 750 kg de sable à la place ?",
      "whyItTransfers": "L'apprenant doit choisir le tout à partir d'un stock réel plutôt que de partager un total déjà donné. Le rapport est inchangé, mais la question demande quel ingrédient limite le mélange, donc le calcul doit être lié à une décision. C'est une tâche différente de la simple division d'une quantité donnée, même si elle utilise les mêmes parts.",
      "answer": "Avec 150 kg de ciment, le rapport 1 : 4 nécessite 4 × 150 = 600 kg de sable, il reste donc 750 − 600 = 150 kg de sable. Pour utiliser tous les 750 kg de sable avec le même rapport, le ciment nécessaire est de 750 ÷ 4 = 187,5 kg, ce qui représente 37,5 kg de plus que ce dont dispose le constructeur. Le ciment est donc l'ingrédient limitant ; utiliser tout le sable nécessiterait plus de ciment, pas un rapport différent.",
      "marking": [
        "Utilise le rapport pour calculer 600 kg de sable pour 150 kg de ciment.",
        "Soustrait pour trouver qu'il reste 150 kg de sable.",
        "Divise 750 par 4 pour trouver 187,5 kg de ciment et indique qu'il manque 37,5 kg au constructeur.",
        "Explique que le rapport reste 1 : 4 ; seules les quantités disponibles décident quel ingrédient limite le mélange."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Simplifiez 16 : 24.",
      "answer": "2 : 3, car les deux parties sont divisibles par 8. La comparaison reste inchangée ; les parties ont simplement été regroupées en unités plus grandes.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Partagez 35 selon le rapport 2 : 5.",
      "answer": "10 et 25. Il y a sept parts, une part vaut 5, et les parts sont 2 × 5 et 5 × 5.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Un rapport est de 4 : 5 et le tout est 63. Quelles sont les deux parts ?",
      "answer": "28 et 35. Il y a neuf parts, 63 ÷ 9 = 7, et 4 × 7 = 28 alors que 5 × 7 = 35.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Pouvez-vous expliquer un rapport comme une comparaison de parties et trouver le tout ?",
    "Pouvez-vous écrire chaque partie comme une fraction du tout ?",
    "Pouvez-vous simplifier un rapport et créer un rapport équivalent par mise à l'échelle ?",
    "Pouvez-vous partager une quantité selon un rapport donné et vérifier les parts ?",
    "Pouvez-vous convertir les unités avant de simplifier un rapport tel que 1,5 m : 50 cm ?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Chaque rapport est lu comme des mots — trois pour deux — et le modèle en barres est décrit comme trois cases ombrées sur cinq cases égales, ainsi le deux-points n'est jamais le seul repère."
    },
    {
      "need": "dyslexia",
      "alternative": "Les parties sont listées sur des lignes séparées avant que la notation du rapport n'apparaisse, et chaque exemple de partage répète les trois mêmes étapes : additionner les parts, donner la valeur d'une part, multiplier chaque part."
    },
    {
      "need": "motor",
      "alternative": "Toutes les réponses sont saisies sous forme de nombres ou de courtes phrases ; aucun glisser-déposer ou coloriage n'est requis pour démontrer la méthode des rapports."
    },
    {
      "need": "colour-vision",
      "alternative": "Le modèle en barres étiquette chaque groupe avec son compte de parts et sa part, ainsi les deux groupes ne dépendent pas d'une différence de couleur."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Écrit pour OpenMind.",
      "reproduction": "none",
      "note": "Toutes les explications, exemples, exercices, évaluations et le transfert sur le mélange de béton sont originaux à OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Portée citée par rapport au contenu du programme de mathématiques GCSE publié pour les rapports, proportions et taux de variation.",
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

export const FRENCH_TITLE = "Ratios";
