import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (fr). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const FRENCH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "sim-equations-quad",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Mathématiques GCSE, algèbre : équations simultanées avec une équation linéaire et une équation du second degré ; intersection droite-courbe",
    "level": "Key Stage 4 à GCSE Higher",
    "note": "Portée comparée au contenu de mathématiques GCSE publié. Toutes les explications, exemples, entraînements, évaluations et le transfert de seuil de rentabilité sont originaux. Aucune spécification, aucun manuel ni texte d'examen n'est reproduit."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Résoudre un système linéaire-quadratique en substituant l'expression linéaire dans l'équation du second degré pour obtenir une équation du second degré à une seule inconnue.",
      "evidence": "L'apprenant transforme y = x + 3 et y = x² + 1 en x + 3 = x² + 1, réarrange en x² − x − 2 = 0, factorise et obtient les deux valeurs de x."
    },
    {
      "statement": "Transformer chaque valeur de x en un couple de coordonnées en effectuant la substitution dans la droite, et vérifier les deux couples dans les deux équations d'origine.",
      "evidence": "L'apprenant indique (2, 5) et (−1, 2) pour ce système, substitue chaque point dans les deux équations et ne s'arrête pas à x = 2 et x = −1."
    },
    {
      "statement": "Utiliser le discriminant ou le graphique pour distinguer deux intersections, une intersection tangente et aucune intersection réelle.",
      "evidence": "L'apprenant explique qu'un discriminant positif donne deux points, un discriminant nul donne un point double et un discriminant négatif ne donne aucun point réel."
    },
    {
      "statement": "Éviter de perdre une racine lorsque l'équation substituée possède un facteur commun, et éviter d'associer une valeur de x à la mauvaise valeur de y.",
      "evidence": "L'apprenant factorise x² − x = 0 sous la forme x(x − 1) = 0 plutôt que de diviser par x, et associe chaque x au y issu de la même droite."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "quadratics",
      "simultaneous"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Résoudre x² − 5x + 6 = 0 par factorisation.",
        "answer": "x² − 5x + 6 = (x − 2)(x − 3), donc x = 2 ou x = 3. Un produit est nul lorsqu'au moins l'un des facteurs est nul.",
        "targets": [
          "quadratics"
        ]
      },
      {
        "id": "d2",
        "question": "Résoudre le système d'équations y = x + 3 et y = 2x − 1.",
        "answer": "Les deux expressions sont égales à y, donc x + 3 = 2x − 1. On obtient 4 = x, et y = 7. La solution est (4, 7).",
        "targets": [
          "simultaneous"
        ]
      },
      {
        "id": "d3",
        "question": "Que nous apprend le discriminant b² − 4ac sur une équation du second degré ?",
        "answer": "Il indique le nombre de racines réelles : un discriminant positif en donne deux, un discriminant nul en donne une double, et un négatif n'en donne aucune réelle.",
        "targets": [
          "quadratics"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Une rampe rectiligne est définie par y = x + 3 et un talus incurvé par y = x² + 1. Où les deux graphiques se croisent-ils ?",
    "why": "Une droite et une courbe du second degré se coupent au maximum deux fois. Substituer la droite dans l'équation du second degré donne une équation en x dont le discriminant et les racines déterminent s'il y a deux points, un point de tangence ou aucun."
  },
  "explanation": [
    {
      "heading": "La substitution transforme deux équations en une équation du second degré",
      "paragraphs": [
        "Réorganisez l'équation de la droite, car elle ne contient pas de terme au carré. Si la droite est y = x + 3, remplacez y par x + 3. On obtient alors x + 3 = x² + 1. L'inconnue y a disparu. Il ne reste qu'une équation du second degré en x.",
        "Regroupez tous les termes d'un côté avant de résoudre. x + 3 = x² + 1 devient x² − x − 2 = 0. Une équation du second degré doit être égale à zéro avant d'être factorisée. Soustrayez x et 3 des deux côtés. Chaque terme est modifié, pas seulement le premier.",
        "La factorisation donne (x − 2)(x + 1) = 0. Donc x = 2 ou x = −1. Ce sont les abscisses des points d'intersection. Ce n'est pas la réponse finale. Un point sur un graphique possède deux coordonnées."
      ],
      "taught": {
        "paragraphs": [
          "Réorganisez la droite, car elle ne contient pas de terme au carré, et substituez-la à y dans l'équation quadratique. Pour y = x + 3 et y = x² + 1, remplacer y donne x + 3 = x² + 1, de sorte que y a disparu et qu'il ne reste qu'une équation en x. Rassemblez tous les termes d'un même côté avant de résoudre : soustraire x et 3 des deux côtés donne x² − x − 2 = 0.",
          "La factorisation donne (x − 2)(x + 1) = 0, donc les racines sont x = 2 ou x = −1. Ces racines sont les abscisses des intersections, et non la réponse finale, car un point sur un graphique a deux coordonnées."
        ],
        "keyTerms": [
          "substituez",
          "quadratique",
          "racines"
        ],
        "question": "Quelles sont les abscisses des intersections de y = x + 3 et y = x² + 1 ?",
        "choices": [
          {
            "text": "x = 2 ou x = −1",
            "correct": true,
            "why": "La substitution donne x² − x − 2 = 0, qui se factorise en (x − 2)(x + 1) = 0, donc x = 2 ou x = −1."
          },
          {
            "text": "x = −2 ou x = 1",
            "correct": false,
            "why": "Ceux-ci ont les mauvais signes : (x − 2)(x + 1) donne x = 2 et x = −1, et non −2 et 1."
          },
          {
            "text": "x = 2 ou x = 1",
            "correct": false,
            "why": "Vérifiez x = 1 dans x² − x − 2 : 1 − 1 − 2 = −2, et non 0. La deuxième racine est x = −1."
          },
          {
            "text": "x = 3 ou x = 1",
            "correct": false,
            "why": "3 et 1 sont les coefficients des équations, et non les racines. Résoudre x² − x − 2 = 0 donne x = 2 ou x = −1."
          }
        ],
        "why": "Substituer x + 3 à y donne x² − x − 2 = 0, ce qui se factorise en (x − 2)(x + 1) = 0.",
        "rule": "Substituez l'expression linéaire dans l'équation quadratique, rassemblez tous les termes d'un même côté et résolvez l'équation quadratique obtenue pour x.",
        "formula": {
          "notation": "y = x + 3 et y = x² + 1\nx + 3 = x² + 1\nx² − x − 2 = 0\n(x − 2)(x + 1) = 0 → x = 2 ou x = −1",
          "meaning": "Les deux expressions sont égales à y, donc elles sont égales entre elles. Une équation quadratique doit être égale à zéro avant d'être factorisée, déplacez donc chaque terme du même côté.",
          "example": "Dans x² − x − 2 = 0, soustraire x et 3 des deux côtés modifie chaque terme. Les deux racines sont seulement les abscisses des intersections, et non les points."
        },
        "quickGo": {
          "prompt": "Quelle équation quadratique provient de y = x + 6 et y = x² ?",
          "choices": [
            {
              "text": "x² − x − 6 = 0",
              "correct": true,
              "why": "Poser x + 6 = x² et tout regrouper du même côté donne x² − x − 6 = 0."
            },
            {
              "text": "x² + x − 6 = 0",
              "correct": false,
              "why": "Cela déplace x du mauvais côté. x + 6 = x² devient x² − x − 6 = 0."
            },
            {
              "text": "x² − x + 6 = 0",
              "correct": false,
              "why": "Soustraire 6 des deux côtés donne −6, et non +6. L'équation est x² − x − 6 = 0."
            },
            {
              "text": "x² − 6 = 0",
              "correct": false,
              "why": "Cela omet le terme −x. Poser x + 6 = x² donne x² − x − 6 = 0."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Chaque x devient un point sur la droite",
      "paragraphs": [
        "Remplacez chaque x dans l'équation la plus simple, qui est celle de la droite. Pour x = 2, y = 2 + 3 = 5. Cela donne (2, 5). Pour x = −1, y = −1 + 3 = 2. Cela donne (−1, 2).",
        "Associez chaque valeur à son propre x. (2, 5) utilise la racine x = 2. Ce n'est pas (2, 2) ou (−1, 5). Écrivez x = 2 → y = 5 et x = −1 → y = 2. Cela permet de garder chaque paire ensemble.",
        "Vérifiez chaque point dans les deux équations d'origine. Pour (2, 5) : 5 = 2 + 3 et 5 = 2² + 1 = 5. Pour (−1, 2) : 2 = −1 + 3 et 2 = (−1)² + 1 = 2. La vérification permet de repérer une erreur de signe ou une racine perdue. Un point sur la droite seule n'est pas une intersection."
      ],
      "taught": {
        "paragraphs": [
          "Substituez chaque valeur de x dans l'équation la plus simple, celle de la droite, pour obtenir les coordonnées de chaque intersection. Pour x = 2, y = 2 + 3 = 5 donne (2, 5) ; pour x = −1, y = −1 + 3 = 2 donne (−1, 2). Gardez chaque x avec son propre y : (2, 5) utilise la racine x = 2, et ce n'est pas (2, 2) ou (−1, 5).",
          "Vérifiez chaque point dans les deux équations originales. Pour (2, 5) : 5 = 2 + 3 et 5 = 2² + 1 ; pour (−1, 2) : 2 = −1 + 3 et 2 = (−1)² + 1. La vérification permet de détecter une erreur de signe ou une racine perdue, car un point sur la droite seule n'est pas nécessairement un point de croisement."
        ],
        "keyTerms": [
          "coordonnées",
          "intersection",
          "substituez"
        ],
        "question": "Trouvez les deux points d'intersection de y = x + 3 et y = x² + 1.",
        "choices": [
          {
            "text": "(2, 5) et (−1, 2)",
            "correct": true,
            "why": "Les racines x = 2 et x = −1 donnent y = 5 et y = 2 avec y = x + 3, donc les points sont (2, 5) et (−1, 2)."
          },
          {
            "text": "(2, 2) et (−1, 5)",
            "correct": false,
            "why": "Les valeurs de y sont associées au mauvais x. y = x + 3 donne 5 pour x = 2 et 2 pour x = −1."
          },
          {
            "text": "(2, 5) et (1, 2)",
            "correct": false,
            "why": "La deuxième racine est x = −1, pas 1. En substituant x = −1 dans y = x + 3 on obtient y = 2."
          },
          {
            "text": "(5, 2) et (2, −1)",
            "correct": false,
            "why": "Celles-ci inversent x et y. Les racines sont x = 2 et x = −1, ce qui donne les points (2, 5) et (−1, 2)."
          }
        ],
        "why": "Substituez x = 2 et x = −1 dans y = x + 3 pour obtenir y = 5 et y = 2, donnant (2, 5) et (−1, 2).",
        "rule": "Pour convertir chaque racine x en un point d'intersection, substituez-la dans la droite pour trouver sa propre ordonnée correspondante.",
        "formula": {
          "notation": "x = 2 → y = 2 + 3 = 5 → (2, 5)\nx = −1 → y = −1 + 3 = 2 → (−1, 2)\nvérification (2, 5) : 2 + 3 = 5 et 2² + 1 = 5 ✓\nvérification (−1, 2) : −1 + 3 = 2 et (−1)² + 1 = 2 ✓",
          "meaning": "Chaque racine donne une abscisse, et la droite donne son ordonnée correspondante. Le couple n'est une solution que s'il satisfait les deux équations originales.",
          "example": "Utiliser la droite est plus facile que d'élever à nouveau chaque racine au carré. Écrire x = −1 → y = 2 permet de garder le couple clair et d'éviter de mélanger les valeurs de y."
        },
        "quickGo": {
          "prompt": "Quels sont les points d'intersection de y = x + 2 et y = x² ?",
          "choices": [
            {
              "text": "(2, 4) et (−1, 1)",
              "correct": true,
              "why": "x + 2 = x² donne x² − x − 2 = 0, donc x = 2 ou x = −1. La droite donne y = 4 et y = 1."
            },
            {
              "text": "(2, 1) et (−1, 4)",
              "correct": false,
              "why": "Les valeurs de y sont associées au mauvais x. x = 2 donne y = 4 et x = −1 donne y = 1."
            },
            {
              "text": "(2, 4) et (1, 1)",
              "correct": false,
              "why": "La deuxième racine est x = −1, pas 1. Les points sont (2, 4) et (−1, 1)."
            },
            {
              "text": "(−2, 0) et (1, 3)",
              "correct": false,
              "why": "Vérification dans y = x² : (−2)² = 4, pas 0, et 1² = 1, pas 3. Aucun de ces points n'est sur la parabole."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Le discriminant compte les points d'intersection",
      "paragraphs": [
        "Une droite et une parabole peuvent se couper deux fois, se toucher une fois ou ne jamais se rencontrer. Après substitution, le discriminant b² − 4ac indique quel cas se produit. Dans x² − x − 2 = 0, il vaut (−1)² − 4(1)(−2) = 9. Une valeur positive signifie deux racines distinctes, donc deux points d'intersection.",
        "Si le discriminant est nul, l'équation du second degré possède une racine double. La droite touche alors la courbe en un seul point. La droite est tangente. Pour y = 2x − 3 et y = x² − 4x + 6, on obtient x² − 6x + 9 = 0. Le discriminant vaut 36 − 36 = 0. La racine est x = 3, donc le seul point est (3, 3).",
        "Si le discriminant est négatif, il n'y a pas de racine réelle. La droite ne rencontre jamais la courbe. Pour y = x + 1 et y = x² + 2, on obtient x² − x + 1 = 0. Le discriminant vaut 1 − 4 = −3. La droite se situe en dessous de la parabole avec un espace entre les deux. L'algèbre et le graphique sont en accord."
      ],
      "taught": {
        "paragraphs": [
          "Une droite et une parabole se coupent deux fois, se touchent une fois ou ne se croisent pas. Après substitution, le discriminant b² − 4ac indique le cas réel. Pour x² − x − 2 = 0, il vaut (−1)² − 4(1)(−2) = 9, ce qui est positif, il y a donc deux points d'intersection distincts.",
          "Lorsque le discriminant est nul, l'équation du second degré admet une racine double et la droite est tangente : y = 2x − 3 et y = x² − 4x + 6 donnent x² − 6x + 9 = 0 avec un discriminant de 36 − 36 = 0 et une racine x = 3, ce qui donne le point unique (3, 3). Lorsque le discriminant est négatif, il n'y a pas de racine réelle : y = x + 1 et y = x² + 2 donnent x² − x + 1 = 0 avec un discriminant de 1 − 4 = −3, donc la droite ne coupe pas la parabole."
        ],
        "keyTerms": [
          "discriminant",
          "tangente",
          "racine double"
        ],
        "question": "Combien de points d'intersection réels ont y = 2x − 3 et y = x² − 4x + 6 ?",
        "choices": [
          {
            "text": "Un point de tangence.",
            "correct": true,
            "why": "La substitution donne x² − 6x + 9 = 0 avec un discriminant de 36 − 36 = 0, il y a donc une racine double et un point de tangence."
          },
          {
            "text": "Deux points distincts.",
            "correct": false,
            "why": "Le discriminant est 36 − 36 = 0, il n'est pas positif. Cela donne une racine double et un seul point de tangence."
          },
          {
            "text": "Aucun point réel.",
            "correct": false,
            "why": "Le discriminant est 0, ce qui donne un point de tangence. Aucun point réel nécessiterait un discriminant négatif."
          },
          {
            "text": "Une infinité.",
            "correct": false,
            "why": "Une droite et une parabole ne peuvent pas coïncider en une infinité de points ; ici le discriminant est 0, ce qui donne un point."
          }
        ],
        "why": "La substitution donne x² − 6x + 9 = 0, dont le discriminant est 36 − 36 = 0, de sorte que la droite touche la courbe en un point.",
        "rule": "Pour l'équation du second degré obtenue après substitution, un discriminant positif donne deux points d'intersection, un discriminant nul donne un point de tangence, et un discriminant négatif n'en donne aucun.",
        "formula": {
          "notation": "x² − x − 2 = 0 : b² − 4ac = (−1)² − 4(1)(−2) = 9 > 0 → deux points\nx² − 6x + 9 = 0 : 36 − 36 = 0 → un point de tangence\nx² − x + 1 = 0 : 1 − 4 = −3 < 0 → aucun point réel",
          "meaning": "Le discriminant b² − 4ac indique le nombre de racines réelles de l'équation du second degré substituée, et par conséquent le nombre d'intersections réelles des graphiques, avant de résoudre.",
          "example": "Le cas de la tangente x² − 6x + 9 = (x − 3)² a x = 3 comme racine double. La droite donne y = 2(3) − 3 = 3, donc le point unique est (3, 3)."
        },
        "quickGo": {
          "prompt": "Combien de points d'intersection réels ont y = x et y = x² + 4 ?",
          "choices": [
            {
              "text": "Aucun point d'intersection réel.",
              "correct": true,
              "why": "La substitution donne x² − x + 4 = 0 avec un discriminant de 1 − 16 = −15, qui est négatif, il n'y a donc pas de racines réelles."
            },
            {
              "text": "Un point de tangence.",
              "correct": false,
              "why": "Un point de tangence nécessite un discriminant nul. Ici le discriminant est −15, donc la droite ne touche pas la parabole."
            },
            {
              "text": "Deux points d'intersection distincts.",
              "correct": false,
              "why": "Le discriminant est négatif, non positif, il n'y a donc pas d'intersections réelles."
            },
            {
              "text": "Une infinité de points d'intersection.",
              "correct": false,
              "why": "La droite et la parabole sont des courbes différentes et le discriminant est négatif, il n'y a donc pas d'intersections réelles."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Ne pas perdre une solution en divisant",
      "paragraphs": [
        "Certaines substitutions donnent une équation du second degré sans terme constant. Pour y = x et y = x², on obtient x = x², soit x² − x = 0. Factorisez : x(x − 1) = 0. Donc x = 0 ou x = 1. Les points sont (0, 0) et (1, 1).",
        "Diviser les deux deux côtés par x ne laisse que x = 1. Cela supprime l'intersection en (0, 0). Diviser par une variable n'est sûr que lorsqu'elle ne peut pas être nulle. Ici, x = 0 est l'une des réponses. Déplacez tous les termes du même côté et factorisez.",
        "Une racine double n'est pas une solution perdue. (x − 3)² = 0 a deux solutions égales, x = 3 et x = 3. Celles-ci décrivent un seul point. Compter deux solutions et s'attendre à deux points confond le compte avec le graphique."
      ],
      "taught": {
        "paragraphs": [
          "Certains remplacements donnent une équation du second degré sans terme constant. Pour y = x et y = x², le remplacement donne x = x², d'où x² − x = 0. En factorisant, on obtient x(x − 1) = 0, soit x = 0 ou x = 1, ce qui donne les points (0, 0) et (1, 1).",
          "Diviser les deux côtés de x = x² par x ne laisse que x = 1 et supprime l'intersection en (0, 0). Diviser par une variable n'est sûr que lorsqu'elle ne peut pas être nulle, il faut donc regrouper tous les termes du même côté et factoriser. Une racine double n'est pas une racine perdue : (x − 3)² = 0 a deux racines égales, x = 3 et x = 3, décrivant un seul point."
        ],
        "keyTerms": [
          "factoriser",
          "racine",
          "racine double"
        ],
        "question": "Combien de points résolvent y = x et y = x² ?",
        "choices": [
          {
            "text": "Deux : (0, 0) et (1, 1).",
            "correct": true,
            "why": "x = x² devient x² − x = x(x − 1) = 0, ce qui donne x = 0 ou x = 1 et les points (0, 0) et (1, 1)."
          },
          {
            "text": "Un : (1, 1).",
            "correct": false,
            "why": "Cela fait perdre l'origine en divisant par x. Factoriser x² − x = x(x − 1) conserve aussi x = 0."
          },
          {
            "text": "Un : (0, 0).",
            "correct": false,
            "why": "(1, 1) satisfait également les deux équations. Les deux points sont (0, 0) et (1, 1)."
          },
          {
            "text": "Aucun.",
            "correct": false,
            "why": "(0, 0) et (1, 1) satisfont tous deux y = x et y = x², il y a donc deux solutions."
          }
        ],
        "why": "x² − x = x(x − 1) = 0 donne x = 0 et x = 1, de sorte que (0, 0) et (1, 1) sont tous deux des solutions.",
        "rule": "Ne divisez jamais les deux côtés d'une équation par une variable qui pourrait être nulle ; déplacez tous les termes du même côté et factorisez pour conserver chaque racine.",
        "formula": {
          "notation": "y = x et y = x² → x = x² → x² − x = 0 → x(x − 1) = 0\nx = 0 → y = 0 → (0, 0)\nx = 1 → y = 1 → (1, 1)\n(x − 3)² = 0 → racine double x = 3 → un point",
          "meaning": "La factorisation conserve toutes les racines, y compris x = 0. Diviser par x suppose que x est non nul et peut supprimer un point d'intersection valide.",
          "example": "Diviser x = x² par x donne seulement x = 1, faisant perdre (0, 0). Déplacer les termes pour obtenir x(x − 1) = 0 conserve les deux racines."
        },
        "quickGo": {
          "prompt": "Combien de points d'intersection y = 2x et y = x² ont-ils ?",
          "choices": [
            {
              "text": "Deux : (0, 0) et (2, 4).",
              "correct": true,
              "why": "2x = x² donne x² − 2x = x(x − 2) = 0, donc x = 0 ou x = 2 et les points sont (0, 0) et (2, 4)."
            },
            {
              "text": "Un : (2, 4).",
              "correct": false,
              "why": "Cela fait perdre (0, 0) en divisant par x. Factoriser x(x − 2) = 0 conserve les deux racines."
            },
            {
              "text": "Un : (0, 0).",
              "correct": false,
              "why": "(2, 4) satisfait également y = 2x et y = x². Il y a deux points d'intersection."
            },
            {
              "text": "Aucun.",
              "correct": false,
              "why": "(0, 0) et (2, 4) satisfont tous deux 2x = x², il y a donc deux intersections."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Interpréter la réponse comme une affirmation sur le graphique",
      "paragraphs": [
        "Chaque solution est un point situé sur les deux graphiques. Deux points signifient que la droite coupe la parabole deux fois. Un point signifie qu'elle est tangente. Aucun point réel signifie que la droite ne rencontre pas la parabole. Le discriminant indique ce nombre avant même de résoudre.",
        "Une droite ne peut pas couper une parabole trois fois. La substitution donne une équation du second degré, et une équation du second degré possède au plus deux racines réelles. C'est un raisonnement issu de l'équation, et non du dessin. Cela explique également pourquoi une courbe plus élevée peut produire davantage d'intersections.",
        "Dans un problème de modélisation, les coordonnées doivent avoir un sens. Supposons que x représente le temps et y la hauteur. Une valeur négative de x peut se situer hors de la situation concrète. Rejetez cette racine en motivant votre choix. Rejeter une racine ne revient pas à en perdre une. L'algèbre l'a trouvée, et le contexte l'a éliminée."
      ],
      "taught": {
        "paragraphs": [
          "Chaque intersection est une solution qui appartient aux deux graphiques. Deux points signifient que la droite coupe la parabole deux fois, un point signifie qu'elle est tangente et aucun point réel signifie que la droite la manque. Le discriminant indique le nombre de solutions avant de résoudre. Une droite ne peut pas couper une parabole trois fois : la substitution donne une équation du second degré, et une équation du second degré a au plus deux racines réelles.",
          "Dans une question de modélisation, les coordonnées doivent avoir un sens. Si x est le temps et y est la hauteur, un x négatif peut être en dehors de la situation réelle ; rejetez cette racine avec une justification. Rejeter une racine n'est pas la même chose que d'en perdre une : l'algèbre l'a trouvée, et le contexte l'a écartée."
        ],
        "keyTerms": [
          "tangente",
          "discriminant",
          "intersection"
        ],
        "question": "Combien de fois une droite peut-elle rencontrer une parabole ?",
        "choices": [
          {
            "text": "Au plus deux fois.",
            "correct": true,
            "why": "La substitution donne une équation du second degré en x, qui possède au plus deux racines réelles, de sorte que les graphiques se rencontrent au plus deux fois."
          },
          {
            "text": "Exactement deux fois.",
            "correct": false,
            "why": "La droite peut également toucher en un point de tangence ou ne pas croiser du tout. Deux est le maximum, pas une garantie."
          },
          {
            "text": "Au plus trois fois.",
            "correct": false,
            "why": "La substitution donne une équation du second degré, et non du troisième degré. Une équation du second degré possède au plus deux racines réelles, donc au plus deux points de rencontre."
          },
          {
            "text": "Exactement une fois.",
            "correct": false,
            "why": "Une droite peut couper une parabole en deux points, la toucher en un point ou la manquer. Ce n'est pas toujours une fois."
          }
        ],
        "why": "En substituant l'équation de la droite dans celle de la parabole, on obtient une équation du second degré ayant au plus deux racines réelles, soit au plus deux points d'intersection.",
        "rule": "Une droite et une parabole se rencontrent au plus deux fois, car la substitution donne une équation du second degré avec au plus deux racines réelles ; le discriminant indique quel cas s'applique.",
        "formula": {
          "notation": "discriminant > 0 → 2 racines distinctes → la droite coupe la courbe deux fois\ndiscriminant = 0 → 1 racine double → tangente, un point\ndiscriminant < 0 → pas de racine réelle → pas d'intersection réelle\nl'équation du second degré a au plus 2 racines réelles → la droite rencontre la parabole au plus deux fois",
          "meaning": "Le nombre de racines réelles de l'équation du second degré obtenue par substitution est égal au nombre de points d'intersection réels. Une racine double compte pour un seul point, et non deux.",
          "example": "L'exemple de la tangente x² − 6x + 9 = 0 possède une racine double x = 3 et un seul point (3, 3). Dans un modèle, une racine située en dehors de la situation est rejetée avec une explication, et non oubliée."
        },
        "quickGo": {
          "prompt": "La droite y = 5 rencontre y = x² + 1 en deux points. Combien de racines réelles l'équation du second degré obtenue par substitution possède-t-elle ?",
          "choices": [
            {
              "text": "Deux racines réelles distinctes.",
              "correct": true,
              "why": "5 = x² + 1 donne x² − 4 = 0, donc x = 2 ou x = −2 : deux racines réelles distinctes et deux points."
            },
            {
              "text": "Une racine réelle double.",
              "correct": false,
              "why": "x² − 4 = 0 a deux racines différentes, 2 et −2, et non une racine double. Une racine double correspondrait à une tangente."
            },
            {
              "text": "Aucune racine réelle.",
              "correct": false,
              "why": "x² − 4 = 0 se résout en x = 2 ou x = −2, il y a donc deux racines réelles."
            },
            {
              "text": "Trois racines réelles.",
              "correct": false,
              "why": "L'équation obtenue x² − 4 = 0 est du second degré, elle a donc au plus deux racines réelles."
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
      "body": "x et y sont des coordonnées (sans unité). Les équations indiquent que la droite et la courbe se rencontrent en x = 2 ou x = −1 ; le carré signifie multiplié par lui-même.",
      "notation": "y = x + 3 et y = x² + 1  →  x + 3 = x² + 1  →  x² − x − 2 = 0  →  (x − 2)(x + 1) = 0  →  x = 2 ou x = −1",
      "caption": "La droite est y = x + 3 et la courbe est y = x² + 1. Ensemble, elles donnent x² − x − 2 = 0. Les points sont (2, 5) et (−1, 2), et chaque couple satisfait les deux équations."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "a, b et c sont des coefficients (sans unité) ; le discriminant est b² − 4ac, où b² est b au carré, soit b multiplié par lui-même. La règle indique deux points, un point de tangence ou aucun.",
      "notation": "b² − 4ac > 0 : deux points   ·   b² − 4ac = 0 : un point de tangence   ·   b² − 4ac < 0 : aucun point réel",
      "caption": "Pour y = x + 3 et y = x² + 1, l'équation du second degré réarrangée a pour discriminant 9. Une valeur positive donne deux points. Zéro donne un point de tangence, et une valeur négative ne donne aucun point réel."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x est la coordonnée inconnue, sans unité. Les équations indiquent que y = x et y = x² se rencontrent en x = 0 ou x = 1 ; le carré signifie multiplié par lui-même.",
      "notation": "x = x²  →  x² − x = 0  →  x(x − 1) = 0  →  x = 0 ou x = 1  →  (0, 0) et (1, 1)",
      "caption": "Pour y = x et y = x², la substitution donne x² − x = 0. La factorisation donne x(x − 1) = 0, donc x = 0 ou x = 1. Les points sont (0, 0) et (1, 1), et diviser par x supprime l'origine."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "x est la coordonnée inconnue, sans unité. Le schéma montre que substituer une droite dans une expression du second degré donne une équation du second degré en x avec au plus deux racines réelles, donc une droite et une parabole se rencontrent au plus deux fois.",
      "notation": "droite dans équation du second degré  →  équation du second degré en x  →  au plus deux racines réelles  →  au plus deux points d'intersection",
      "caption": "Une droite dans une équation du second degré donne une équation du second degré en x. Elle a au plus deux racines réelles. Donc, une droite et une parabole ne peuvent pas se rencontrer trois fois. L'équation explique la limite, et l'image ne fait que la montrer."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Résoudre y = x + 3 et y = x² + 1.",
      "steps": [
        {
          "move": "Substituer x + 3 à y dans la courbe : x + 3 = x² + 1.",
          "why": "Les deux expressions sont égales à y, donc elles sont égales entre elles. Cela élimine y et laisse une seule inconnue."
        },
        {
          "move": "Regrouper tous les termes d'un côté : x² − x − 2 = 0.",
          "why": "Une équation du second degré doit être égale à zéro avant de factoriser. Soustraire x et 3 des deux côtés."
        },
        {
          "move": "Factoriser : (x − 2)(x + 1) = 0, donc x = 2 ou x = −1.",
          "why": "Un produit est nul seulement si un des facteurs est nul. Chaque facteur donne une valeur possible de x."
        },
        {
          "move": "Mettre chaque x dans la droite. x = 2 donne y = 5. x = −1 donne y = 2.",
          "why": "Un croisement est un point, pas une valeur de x. La droite donne son y avec moins de travail."
        },
        {
          "move": "Vérifier les deux points dans les deux équations : (2, 5) et (−1, 2) conviennent.",
          "why": "La vérification détecte une erreur de couplage ou de signe. Les deux équations doivent être vraies pour chaque point."
        }
      ],
      "answer": "(2, 5) et (−1, 2)"
    },
    {
      "id": "w2",
      "prompt": "Résoudre y = 2x − 3 et y = x² − 4x + 6. Expliquer pourquoi il n'y a qu'une intersection.",
      "steps": [
        {
          "move": "Substituer 2x − 3 à y : 2x − 3 = x² − 4x + 6.",
          "why": "La droite est déjà sous la forme y = ... . Elle peut remplacer y dans la courbe directement."
        },
        {
          "move": "Réarranger : x² − 6x + 9 = 0.",
          "why": "Soustraire 2x et ajouter 3 des deux côtés. Puis combiner les termes semblables."
        },
        {
          "move": "Factoriser : (x − 3)² = 0, donc x = 3 est une racine double.",
          "why": "Une racine double compte une valeur de x deux fois. Elle ne donne pas deux points différents."
        },
        {
          "move": "La droite donne y = 2(3) − 3 = 3, donc le seul point est (3, 3).",
          "why": "Le discriminant est nul, donc la droite touche la courbe. La vérification est 3 = 2(3) − 3 et 3 = 3² − 4(3) + 6."
        }
      ],
      "answer": "(3, 3), un point de tangence avec une racine double"
    },
    {
      "id": "w3",
      "prompt": "Résoudre y = x + 1 et y = x² + 2. Que vous indique le résultat sur les graphiques ?",
      "steps": [
        {
          "move": "Substituer : x + 1 = x² + 2.",
          "why": "L'expression du premier degré remplace y dans la courbe. Une seule inconnue reste."
        },
        {
          "move": "Réarranger : x² − x + 1 = 0.",
          "why": "Soustraire x et 1 des deux côtés, pour que l'équation du second degré soit égale à zéro."
        },
        {
          "move": "Trouver le discriminant : (−1)² − 4(1)(1) = 1 − 4 = −3.",
          "why": "Un discriminant négatif signifie qu'il n'y a pas de racines réelles. Il n'y a pas de x réel à associer à un y."
        },
        {
          "move": "Il n'y a pas de croisement réel : le discriminant est −3, donc les graphiques ne se rencontrent jamais.",
          "why": "Aucune racine réelle est une réponse géométrique. Ce n'est pas un échec de résolution."
        }
      ],
      "answer": "Aucune intersection réelle ; le discriminant est −3"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Les valeurs de x sont la réponse finale, et les valeurs de y sont optionnelles.",
      "whyItFails": "Un croisement est un point, et un point a deux coordonnées. x = 2 et x = −1 seuls décrivent des droites verticales. Ce ne sont pas les croisements de y = x + 3 et y = x² + 1. Les points sont (2, 5) et (−1, 2).",
      "correction": "Après chaque x, placez-le dans la droite pour obtenir son y. Écrivez le couple ensemble. Puis vérifiez le couple dans les deux équations.",
      "contrast": {
        "wrong": "x = 2 ou x = −1",
        "right": "(2, 5) et (−1, 2)"
      }
    },
    {
      "id": "m2",
      "belief": "Une équation du second degré a toujours deux croisements avec une droite.",
      "whyItFails": "Une équation du second degré peut avoir deux racines, une racine double, ou aucune. Prenez y = 2x − 3 et y = x² − 4x + 6. Elles donnent (x − 3)² = 0, donc il y a un point de tangence. Prenez y = x + 1 et y = x² + 2. Elles donnent un discriminant négatif, donc il n'y a pas de point réel. Deux est le maximum, pas une promesse.",
      "correction": "Utilisez le discriminant ou le graphique pour compter les croisements. Positif donne deux, zéro en donne un, et négatif n'en donne aucun.",
      "contrast": {
        "wrong": "chaque paire droite-courbe du second degré a deux solutions",
        "right": "deux, un point de tangence, ou aucun, selon le discriminant"
      }
    },
    {
      "id": "m3",
      "belief": "Diviser les deux côtés par x est une simplification inoffensive.",
      "whyItFails": "Pour y = x et y = x², la substitution donne x = x². Diviser par x suppose que x n'est pas zéro. Mais x = 0 donne le croisement (0, 0). La division supprime cette racine et ne laisse que (1, 1).",
      "correction": "Déplacer chaque terme d'un côté et factoriser : x² − x = x(x − 1) = 0. Alors x = 0 ou x = 1. Ne jamais diviser par une variable qui pourrait être nulle.",
      "contrast": {
        "wrong": "x = x², diviser par x, donc x = 1",
        "right": "x² − x = x(x − 1) = 0, donc x = 0 ou x = 1"
      }
    },
    {
      "id": "m4",
      "belief": "Les deux valeurs de x peuvent être associées aux deux valeurs de y dans n'importe quel ordre.",
      "whyItFails": "Chaque y appartient à un x via la droite. Pour y = x + 3, x = 2 donne y = 5 et x = −1 donne y = 2. Donc (2, 2) n'est sur aucun graphique. Les valeurs de y ne sont pas interchangeables.",
      "correction": "Placez chaque x séparément. Écrivez la flèche de ce x vers son y. Puis vérifiez chaque couple final dans les deux équations.",
      "contrast": {
        "wrong": "x = 2 ou −1. Donc les points sont (2, 2) et (−1, 5)",
        "right": "(2, 5) et (−1, 2), chaque y produit par son propre x"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Résoudre y = x + 2 et y = x².",
      "hint": "Substituer x + 2 à y. Réarranger en x² − x − 2 = 0, factoriser, puis utiliser la droite pour chaque y.",
      "answer": "(2, 4) et (−1, 1)",
      "feedback": {
        "correct": "x + 2 = x² donne x² − x − 2 = 0. Ses facteurs sont (x − 2)(x + 1), donc x = 2 ou x = −1. La droite donne y = 4 et y = 1. Les deux points conviennent à y = x².",
        "incorrect": "Déplacer chaque terme d'un côté : x² − x − 2 = 0. Les facteurs sont (x − 2)(x + 1). Puis mettez chaque x dans la droite pour trouver son y."
      }
    },
    {
      "id": "p2",
      "prompt": "Résoudre y = 2x et y = x² + 1. Combien y a-t-il d'intersections ?",
      "hint": "Substituer 2x à y. Réarranger en x² − 2x + 1 = 0 et repérer le carré parfait.",
      "answer": "Une intersection en (1, 2), car (x − 1)² = 0 a une racine double.",
      "feedback": {
        "correct": "2x = x² + 1 donne x² − 2x + 1 = 0. C'est (x − 1)², donc x = 1 et y = 2. Le discriminant est nul, donc la droite touche en un point.",
        "incorrect": "L'équation du second degré est x² − 2x + 1 = 0, qui est (x − 1)². Une racine double donne un point, pas deux : (1, 2)."
      }
    },
    {
      "id": "p3",
      "prompt": "Résoudre y = x + 4 et y = x² + 2.",
      "hint": "Substituer x + 4 à y. Réarranger, puis factoriser l'équation du second degré que vous obtenez.",
      "answer": "(2, 6) et (−1, 3)",
      "feedback": {
        "correct": "x + 4 = x² + 2 donne x² − x − 2 = 0, donc x = 2 ou x = −1. La droite donne y = 6 et y = 3. Les deux couples conviennent à la courbe.",
        "incorrect": "Regrouper d'un côté : x² − x − 2 = 0. Les facteurs sont (x − 2)(x + 1). Mettez chaque x dans y = x + 4 pour obtenir son y."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Résoudre y = x + 6 et y = x².",
      "modelAnswer": "(3, 9) et (−2, 4)",
      "marking": [
        "Substitue x + 6 à y et se ramène à x² − x − 6 = 0.",
        "Factorise en (x − 3)(x + 2) = 0 et obtient x = 3 ou x = −2.",
        "Utilise la droite pour obtenir y = 9 et y = 4, et vérifie les deux points dans la courbe."
      ],
      "check": {
        "accepted": [
          "(3, 9) et (−2, 4)",
          "(3,9),(-2,4)",
          "x = 3, y = 9; x = −2, y = 4",
          "(3, 9) and (−2, 4)"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un élève résout y = 2x − 1 et y = x² − 2x + 3 et obtient (x − 2)² = 0. Expliquer ce que cela indique concernant les représentations graphiques. Préciser le point d'intersection. Expliquer pourquoi « une seule racine » ne signifie pas qu'une solution a été perdue.",
      "modelAnswer": "L'équation (x − 2)² = 0 admet une racine double en x = 2, son discriminant est donc nul et la droite est tangente à la parabole. La droite donne y = 2(2) − 1 = 3, l'unique intersection est donc (2, 3). Le polynôme du second degré a deux racines égales, x = 2 et x = 2, qui décrivent le même point ; aucun second point distinct n'existe, rien n'a donc été perdu. Un discriminant positif donnerait deux valeurs de x distinctes et deux points, tandis qu'aucun point réel ne serait obtenu avec un discriminant négatif.",
      "marking": [
        "Interprète la racine double comme un cas de tangente ou de discriminant nul.",
        "Obtient le point (2, 3) en substituant x = 2 dans la droite.",
        "Explique que les deux racines égales coïncident, de sorte qu'un point constitue la réponse complète.",
        "Met cela en contraste avec les cas de discriminant positif et négatif."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Un élève trouve x = 1 et x = 4 pour y = x + 1 et y = x² − 4x + 5, puis écrit les solutions sous la forme (1, 1) et (4, 4). Corriger les paires et expliquer l'erreur.",
      "modelAnswer": "(1, 2) et (4, 5). Les valeurs de y doivent provenir de la substitution de chaque x dans la même droite : 1 + 1 = 2 et 4 + 1 = 5. L'élève a utilisé chaque x comme sa propre valeur de y, ce qui ne correspond pas à la règle de la droite.",
      "marking": [
        "Corrige les deux points en (1, 2) et (4, 5).",
        "Explique que la coordonnée y s'obtient à partir de la droite pour ce x, et n'est pas recopiée à partir de x."
      ],
      "check": {
        "accepted": [
          "(1, 2) et (4, 5). Les valeurs de y doivent provenir de la substitution de chaque x dans la même droite : 1 + 1 = 2 et 4 + 1 = 5. L'élève a utilisé chaque x comme sa propre valeur de y, ce qui ne correspond pas à la règle de la droite.",
          "(1, 2) et (4, 5)",
          "(1,2),(4,5)",
          "x = 1, y = 2; x = 4, y = 5",
          "(1, 2) and (4, 5). The y-values must come from substituting each x into the same line: 1 + 1 = 2 and 4 + 1 = 5. The learner used each x as its own y, which is not the line's rule.",
          "(1, 2) and (4, 5)"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Le chiffre d'affaires d'un petit atelier issu de la vente de n articles est R = 12n − n² livres sterling, et son coût de production est C = 2n + 9 livres sterling. Trouver les valeurs de seuil de rentabilité de n en résolvant R = C. Expliquer la signification des deux solutions. Indiquer où l'atelier dégage un bénéfice.",
      "whyItTransfers": "L'apprenant doit reconnaître que le seuil de rentabilité signifie que les deux expressions sont égales, substituer l'une dans l'autre, résoudre une équation du second degré en contexte, puis interpréter les deux racines au lieu de les accepter automatiquement. L'intervalle de bénéfice nécessite d'étudier le signe du polynôme du second degré entre ses racines, ce qui est une question différente de la simple recherche des racines. Le contexte donne également tout son sens au cas des deux intersections : un seul point d'intersection correspondrait à une tangente, et l'absence de point réel signifierait que l'atelier ne couvre jamais ses frais.",
      "answer": "Poser 12n − n² = 2n + 9. En réorganisant, on obtient n² − 10n + 9 = 0, soit (n − 1)(n − 9) = 0 et n = 1 ou n = 9. Pour n = 1, R = 11 et C = 11 ; pour n = 9, R = 27 et C = 27. L'atelier atteint son seuil de rentabilité pour 1 article et pour 9 articles. Entre ces valeurs, pour 1 < n < 9, le chiffre d'affaires est supérieur au coût, l'atelier réalise donc un bénéfice ; en dehors de cet intervalle, il subit une perte. Les deux racines sont acceptables car un nombre entier d'articles peut être égal à 1 ou 9.",
      "marking": [
        "Égale les expressions du chiffre d'affaires et du coût et se ramène à n² − 10n + 9 = 0.",
        "Factorise ou résout l'équation du second degré pour obtenir n = 1 et n = 9.",
        "Vérifie les deux valeurs de seuil de rentabilité dans R et C.",
        "Explique que le bénéfice se produit entre les racines et non aux racines, et indique 1 < n < 9."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Résoudre y = x et y = x².",
      "answer": "x = x² donne x² − x = x(x − 1) = 0, d'où x = 0 ou x = 1. Les points sont (0, 0) et (1, 1). Diviser par x aurait fait perdre l'origine.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Sans résoudre, combien de points d'intersection réels possèdent y = x + 5 et y = x² + 1 ? Expliquer en utilisant le discriminant.",
      "answer": "La substitution donne x² − x − 4 = 0. Son discriminant est 1 + 16 = 17, qui est positif, il y a donc deux intersections réelles distinctes.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Expliquer pourquoi une droite et une courbe du second degré ne peuvent pas avoir trois points d'intersection.",
      "answer": "Substituer l'équation de la droite dans celle du second degré conduit à une équation du second degré à une seule inconnue. Un polynôme du second degré admet au plus deux racines réelles, et chaque intersection fournit l'une de ces racines, de sorte qu'il peut y avoir au plus deux points d'intersection.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Savez-vous substituer une droite dans une équation du second degré et vous ramener à une équation du second degré en x ?",
    "Savez-vous trouver les deux racines de l'équation obtenue sans en perdre une ?",
    "Savez-vous transformer chaque valeur de x en son propre couple de coordonnées en utilisant la droite ?",
    "Savez-vous vérifier chaque point d'intersection dans les deux équations initiales ?",
    "Savez-vous utiliser le discriminant pour déterminer s'il y a deux, une ou aucune intersection ?",
    "Savez-vous interpréter les intersections et les racines rejetées dans le contexte d'un graphique ou d'un modèle ?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Chaque équation est lue comme une phrase distincte, la substitution est annoncée comme « remplacer y par x plus trois », et chaque intersection est lue comme un couple de coordonnées avec le nom de ses deux valeurs."
    },
    {
      "need": "dyslexia",
      "alternative": "La réorganisation est présentée à raison d'une opération par ligne, l'opération étant nommée entre les lignes, de sorte que le regroupement des termes et la factorisation ne sont pas cachés au sein d'un bloc dense de symboles."
    },
    {
      "need": "colour-vision",
      "alternative": "La droite et la courbe du graphique se distinguent par leurs équations et leurs étiquettes ainsi que par leur couleur, et le nombre d'intersections est indiqué en texte à côté du dessin."
    },
    {
      "need": "motor",
      "alternative": "Toutes les réponses sont saisies au clavier. Aucun glissement de ligne, clic sur une intersection ou manipulation de graphique n'est requis."
    },
    {
      "need": "cognitive",
      "alternative": "Les trois cas sont présentés selon une structure répétée : substituer, réorganiser, discriminer, résoudre, associer, vérifier. Les six mêmes étapes sont utilisées dans chaque exemple traité."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Rédigé pour OpenMind.",
      "reproduction": "none",
      "note": "Tous les textes pédagogiques, exemples, exercices, évaluations et l'exercice de transfert sur le seuil de rentabilité de l'atelier sont originaux et conçus pour OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Portée citée par rapport au contenu officiel du programme de mathématiques GCSE pour les systèmes d'équations avec une équation linéaire et une équation du second degré.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Équipe pédagogique OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-11",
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

export const FRENCH_TITLE = "Systèmes d'équations du second degré";
