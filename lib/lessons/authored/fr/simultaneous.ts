import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (fr). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const FRENCH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "simultaneous",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Mathématiques GCSE, algèbre : systèmes d'équations linéaires, élimination, substitution et interprétation graphique",
    "level": "Key Stage 3 à GCSE",
    "note": "Portée citée par rapport au contenu des matières mathématiques GCSE publiées. Toutes les explications, exemples, exercices, évaluations et le transfert de prix de billet sont originaux. Aucune spécification, aucun manuel ni aucun texte d'examen n'est reproduit."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Expliquer pourquoi une équation linéaire à deux inconnues ne détermine pas un seul couple de valeurs.",
      "evidence": "L'apprenant énonce que x + y = 10 a une infinité de couples, donne au moins deux exemples et explique qu'une seconde équation indépendante est nécessaire pour fixer un couple."
    },
    {
      "statement": "Résoudre un système d'équations simultanées par élimination, y compris lorsqu'un multiplicateur est nécessaire au préalable.",
      "evidence": "L'apprenant résout 2x + 3y = 12 et 4x − 3y = 6 en additionnant pour éliminer y, obtient x = 3 et y = 2, et vérifie les deux équations d'origine."
    },
    {
      "statement": "Résoudre un système d'équations simultanées par substitution lorsqu'une équation est déjà sous la forme y = ... .",
      "evidence": "L'apprenant substitue y = 2x + 1 dans 3x + 2y = 16, résout 7x + 2 = 16 pour obtenir x = 2, et effectue une substitution inverse pour obtenir y = 5."
    },
    {
      "statement": "Interpréter graphiquement la solution et distinguer une solution unique d'une absence de solution ou d'une infinité de solutions.",
      "evidence": "L'apprenant explique que la solution est l'intersection de deux droites, que des droites parallèles n'offrent aucune solution et que deux copies de la même droite offrent une infinité de solutions."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Résoudre 2x + 5 = 17, en montrant chaque opération inverse.",
        "answer": "Soustraire 5 des deux côtés pour obtenir 2x = 12, puis diviser par 2 pour obtenir x = 6. La même opération est appliquée des deux côtés, donc l'équation reste équilibrée.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d2",
        "question": "Si y = 3x + 2 et x = 4, quelle est la valeur de y ?",
        "answer": "Substituer x par 4 : y = 3 × 4 + 2 = 14. L'expression donne y directement une fois que x est connu.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "Que signifie le fait que deux équations soient indépendantes ?",
        "answer": "Cela signifie qu'aucune équation ne peut être obtenue à partir de l'autre par réarrangement ou multiplication. Deux équations indépendantes fournissent des informations différentes, c'est pourquoi, ensemble, elles peuvent fixer deux inconnues.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Un cinéma vend des billets pour adultes à 9 £ et des billets pour enfants à 5 £. Un soir, 40 billets sont vendus pour un total de 260 £. Combien de billets adultes et enfants ont été vendus ?",
    "why": "Deux conditions contraignent souvent les deux mêmes montants. Une équation linéaire à deux inconnues possède de nombreux couples de solutions, mais deux équations indépendantes peuvent en fixer un seul : leurs graphiques se croisent au point de solution, et l'élimination ou la substitution permet de la trouver algébriquement."
  },
  "explanation": [
    {
      "heading": "Une équation est une relation, pas une valeur",
      "paragraphs": [
        "Une équation telle que x + y = 10 est vérifiée par de nombreuses paires. (1, 9), (4, 6) et (10, 0) fonctionnent toutes. Elle fixe une relation, pas une unique paire. Une seconde équation ajoute une autre relation. Avec x − y = 4, seule la paire (7, 3) satisfait les deux. Les équations sont indépendantes lorsqu'on ne peut pas transformer l'une en l'autre. Si la seconde était 2x + 2y = 20, elle répéterait la première.",
        "Le graphique montre combien de solutions existent. Chaque équation du premier degré représente une droite. Chaque point de cette droite est une paire qui lui correspond. Une solution se situe sur les deux droites, c'est donc leur point d'intersection. Deux droites qui ne sont pas parallèles se croisent une fois. Les droites parallèles ne se croisent jamais. La même droite tracée deux fois se croise partout. L'algèbre et le schéma doivent concorder. S'ils ne concordent pas, l'un des deux est faux.",
        "Une solution est une paire de valeurs, pas deux réponses séparées. Une paire n'est complète que si les deux valeurs satisfont les deux équations. Vérifier une seule équation ne suffit pas. Une paire peut correspondre à une droite et manquer l'autre. Remplacez les deux valeurs dans les deux équations initiales. Les deux doivent être vraies."
      ],
      "taught": {
        "paragraphs": [
          "Une équation telle que x + y = 10 convient pour de nombreuses paires : (1, 9), (4, 6) et (10, 0) fonctionnent toutes. Elle fixe une relation, pas une seule paire. Une seconde équation ajoute une autre relation : avec x − y = 4, seule la paire (7, 3) satisfait les deux. Deux équations qui doivent être vérifiées ensemble sont des équations simultanées ; elles sont indépendantes lorsque l'une ne peut pas être transformée en l'autre, alors que 2x + 2y = 20 répéterait simplement la première.",
          "Sur un graphique, chaque équation linéaire est une ligne droite, et chaque point sur celle-ci est une paire qui convient. Une solution se situe sur les deux lignes, il s'agit donc de leur point d'intersection. Deux lignes non parallèles se croisent une fois, les lignes parallèles ne se croisent jamais, et la même ligne se croise deux fois partout. Une solution est une paire de valeurs, les deux valeurs doivent donc être vérifiées dans les deux équations d'origine."
        ],
        "keyTerms": [
          "équations simultanées",
          "indépendantes",
          "solution"
        ],
        "question": "Combien de solutions l'équation x + y = 10 possède-t-elle à elle seule ?",
        "choices": [
          {
            "text": "Une infinité de paires.",
            "correct": true,
            "why": "N'importe quelle paire dont la somme est 10 fonctionne, comme (1, 9), (4, 6) et (10, 0), il existe donc une infinité de paires."
          },
          {
            "text": "Exactement une paire.",
            "correct": false,
            "why": "De nombreuses paires ont pour somme 10, par exemple (1, 9) et (4, 6). Une seule équation ne fixe pas une paire unique."
          },
          {
            "text": "Aucune.",
            "correct": false,
            "why": "Des paires telles que (1, 9) et (4, 6) satisfont x + y = 10, il existe donc des solutions."
          },
          {
            "text": "Exactement deux paires.",
            "correct": false,
            "why": "Il y en a bien plus que deux. Par exemple (0, 10), (5, 5) et (10, 0) fonctionnent toutes."
          }
        ],
        "why": "De nombreuses paires ont pour somme 10, comme (1, 9), (4, 6) et (10, 0), une seule équation linéaire possède donc une infinité de solutions.",
        "rule": "Une équation linéaire à deux inconnues possède une infinité de paires ; deux équations linéaires indépendantes peuvent déterminer une seule paire.",
        "formula": {
          "notation": "x + y = 10 : (1, 9), (4, 6), (10, 0) fonctionnent toutes\najouter x − y = 4 :\najouter : 2x = 14 → x = 7\n7 + y = 10 → y = 3\nvérification : 7 − 3 = 4 ✓",
          "meaning": "Chaque équation linéaire est une ligne de paires. Ajouter une seconde équation indépendante sélectionne l'unique point où les deux lignes se rencontrent.",
          "example": "Les équations x + y = 10 et x − y = 4 donnent (7, 3). Vérifiez les deux : 7 + 3 = 10 et 7 − 3 = 4, la paire satisfait donc les deux relations."
        },
        "quickGo": {
          "prompt": "Combien de solutions l'équation 2x + 2y = 20 possède-t-elle à elle seule ?",
          "choices": [
            {
              "text": "Une infinité de paires.",
              "correct": true,
              "why": "Diviser par 2 donne x + y = 10, donc n'importe quelle paire dont la somme est 10 fonctionne, comme (0, 10) ou (5, 5)."
            },
            {
              "text": "Exactement une paire.",
              "correct": false,
              "why": "De nombreuses paires fonctionnent, par exemple (0, 10) et (5, 5). Une équation donne une relation, pas une seule paire."
            },
            {
              "text": "Aucune.",
              "correct": false,
              "why": "Des paires telles que (0, 10) satisfont 2x + 2y = 20, il existe donc des solutions."
            },
            {
              "text": "Exactement deux paires.",
              "correct": false,
              "why": "Il existe une infinité de paires, car 2x + 2y = 20 est la même chose que x + y = 10."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "L'élimination supprime une inconnue en combinant les équations",
      "paragraphs": [
        "Ajouter des quantités égales aux deux côtés maintient une équation vraie. Deux équations vraies peuvent être ajoutées membre à membre. Le résultat est une autre équation vraie. Lorsqu'une inconnue a des coefficients égaux et opposés, elle s'annule. Prenons 2x + 3y = 12 et 4x − 3y = 6. L'addition donne 6x = 18, donc x = 3. Les termes en y ont disparu parce que +3y et −3y donnent zéro.",
        "Une fois qu'une inconnue est connue, remplacez-la dans l'une ou l'autre équation. Mettez x = 3 dans 2x + 3y = 12. Vous obtenez 6 + 3y = 12. Donc 3y = 6 et y = 2. Vérifiez dans l'autre équation : 12 − 6 = 6, ce qui est vrai. Le couple (3, 2) satisfait les deux, c'est donc la solution.",
        "Si les coefficients ne correspondent pas, multipliez l'une ou les deux équations. Prenons 3x + 2y = 16 et x + y = 6. Multiplier la deuxième par 2 donne 2x + 2y = 12. Soustraire cela de la première donne x = 4. La substitution inverse donne ensuite y = 2. Multipliez toute l'équation, pas seulement un terme."
      ],
      "taught": {
        "paragraphs": [
          "Ajouter des quantités égales aux deux membres conserve l'égalité d'une équation, et deux équations vraies peuvent être additionnées membre à membre. Lorsqu'une inconnue a des coefficients opposés, elle s'annule : 2x + 3y = 12 plus 4x − 3y = 6 donne 6x = 18, donc x = 3. Substituer x = 3 dans l'une ou l'autre équation : 6 + 3y = 12 donne 3y = 6 et y = 2. Vérifier (3, 2) dans la seconde équation : 12 − 6 = 6.",
          "Si les coefficients ne correspondent pas, utilisez l'élimination après avoir multiplié une ou deux équations. Pour 3x + 2y = 16 et x + y = 6, doubler la seconde donne 2x + 2y = 12 ; soustraire de la première donne x = 4, puis la substitution inverse donne y = 2. Multipliez toute l'équation, pas seulement un terme."
        ],
        "keyTerms": [
          "élimination",
          "coefficient",
          "substituer"
        ],
        "question": "Résoudre 2x + 3y = 12 et 4x − 3y = 6.",
        "choices": [
          {
            "text": "x = 3, y = 2",
            "correct": true,
            "why": "L'addition donne 6x = 18, donc x = 3. La substitution donne 6 + 3y = 12, donc y = 2."
          },
          {
            "text": "x = 2, y = 3",
            "correct": false,
            "why": "Ces valeurs sont inversées. L'addition donne 6x = 18, donc x = 3, puis y = 2."
          },
          {
            "text": "x = 3, y = 6",
            "correct": false,
            "why": "Ceci oublie de diviser 6 par 3. Depuis 6 + 3y = 12, 3y = 6 donne y = 2."
          },
          {
            "text": "x = 2, y = 2",
            "correct": false,
            "why": "L'addition donne 6x = 18, pas 12, donc x = 3. Puis y = 2, donnant (3, 2)."
          }
        ],
        "why": "Additionner les équations annule 3y : 6x = 18, donc x = 3. Puis 6 + 3y = 12 donne y = 2.",
        "rule": "Pour éliminer une inconnue, additionnez les équations quand ses coefficients sont opposés, soustrayez quand ils sont égaux, et mettez une équation à l'échelle d'abord quand ils diffèrent.",
        "formula": {
          "notation": "2x + 3y = 12\n4x − 3y = 6\nadditionner : 6x = 18 → x = 3\nsubstituer : 6 + 3y = 12 → 3y = 6 → y = 2\nvérifier : 4(3) − 3(2) = 6 ✓",
          "meaning": "Additionner ou soustraire les deux équations supprime une inconnue. La substitution inverse dans une équation initiale trouve ensuite l'autre valeur.",
          "example": "Pour 3x + 2y = 16 et x + y = 6, doubler la seconde donne 2x + 2y = 12. Soustraire de la première laisse x = 4, puis 4 + y = 6 donne y = 2."
        },
        "quickGo": {
          "prompt": "Résoudre 2x + 3y = 19 et 4x − 3y = 11.",
          "choices": [
            {
              "text": "x = 5, y = 3",
              "correct": true,
              "why": "L'addition annule 3y : 6x = 30, donc x = 5. Puis 10 + 3y = 19 donne 3y = 9, donc y = 3."
            },
            {
              "text": "x = 3, y = 5",
              "correct": false,
              "why": "Vérifiez les deux équations : 2(3) + 3(5) = 21, pas 19. L'addition donne x = 5, puis y = 3."
            },
            {
              "text": "x = 5, y = 2",
              "correct": false,
              "why": "Avec x = 5, 10 + 3y = 19 donne 3y = 9, donc y = 3, pas 2."
            },
            {
              "text": "x = 6, y = 3",
              "correct": false,
              "why": "L'addition donne 6x = 30, donc x = 5, pas 6. Puis y = 3."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La substitution utilise une équation pour exprimer une inconnue",
      "paragraphs": [
        "Lorsqu'une équation indique y = ..., la substitution est souvent plus rapide. Prenons y = 2x + 1 et 3x + 2y = 16. Remplacez y dans la seconde équation par 2x + 1. Cela donne 3x + 2(2x + 1) = 16. Développez : 3x + 4x + 2 = 16. Ainsi 7x = 14 et x = 2. Ensuite y = 2 × 2 + 1 = 5. Le couple (2, 5) vérifie les deux.",
        "Traitez l'expression substituée comme une seule quantité. Écrire 2(2x + 1) sous la forme 4x + 1 omet le 1 × 2. Cela modifie l'équation et la solution. Les parenthèses maintiennent l'expression groupée lors du déplacement. Développez soigneusement après la substitution. Cette étape protège la solution.",
        "La substitution fonctionne également lorsqu'aucune équation ne commence par y = .... Isolez x ou y dans une équation. C'est le même travail que la résolution d'une équation à une inconnue. Choisissez l'inconnue avec un coefficient 1 ou −1 si possible. Vous évitez ainsi les fractions. La méthode repose sur la même idée que l'élimination. Chacune réduit le système à une seule inconnue."
      ],
      "taught": {
        "paragraphs": [
          "Lorsqu'une équation indique y = ..., la substitution est souvent plus rapide. Pour y = 2x + 1 et 3x + 2y = 16, remplacez y dans la seconde équation par 2x + 1 : 3x + 2(2x + 1) = 16. Le développement donne 3x + 4x + 2 = 16, donc 7x = 14 et x = 2 ; ensuite y = 2 × 2 + 1 = 5, ce qui donne le couple (2, 5).",
          "Considérez l'expression substituée comme une seule quantité et gardez les parenthèses, car écrire 2(2x + 1) sous la forme 4x + 1 fait perdre le doublement du 1. La substitution fonctionne aussi quand aucune équation ne commence par y = ... : réorganisez une équation pour isoler x ou y, en choisissant un coefficient de 1 ou −1 pour éviter les fractions. Chaque méthode ramène le système à une équation à une inconnue."
        ],
        "keyTerms": [
          "substitution",
          "expression",
          "inconnue"
        ],
        "question": "Résolvez y = 2x + 1 et 3x + 2y = 16.",
        "choices": [
          {
            "text": "x = 2, y = 5",
            "correct": true,
            "why": "En substituant : 3x + 2(2x + 1) = 16 donne 7x + 2 = 16, donc x = 2 et y = 2(2) + 1 = 5."
          },
          {
            "text": "x = 5, y = 2",
            "correct": false,
            "why": "Ils sont inversés. La substitution donne x = 2, puis y = 2(2) + 1 = 5."
          },
          {
            "text": "x = 2, y = 1",
            "correct": false,
            "why": "Ceci utilise seulement le +1 dans y = 2x + 1 et oublie le 2x. Avec x = 2, y = 4 + 1 = 5."
          },
          {
            "text": "x = 3, y = 7",
            "correct": false,
            "why": "Vérification dans 3x + 2y = 16 : 9 + 14 = 23, pas 16. La substitution donne x = 2 et y = 5."
          }
        ],
        "why": "Remplacer y donne 3x + 2(2x + 1) = 16, donc 7x = 14, x = 2 et y = 5.",
        "rule": "La substitution remplace une inconnue par une expression issue de l'autre équation, réduisant le système à une équation à une seule variable.",
        "formula": {
          "notation": "y = 2x + 1 et 3x + 2y = 16\n3x + 2(2x + 1) = 16\n3x + 4x + 2 = 16 → 7x = 14 → x = 2\ny = 2(2) + 1 = 5\nvérification : 3(2) + 2(5) = 16 ✓",
          "meaning": "La parenthèse garde l'expression entière groupée pendant qu'elle remplace y. Le développement donne alors une équation à une variable, et l'expression linéaire donne y.",
          "example": "Dans 3x + 2(2x + 1), le 2 multiplie les deux termes, donnant 4x + 2 plutôt que 4x + 1. La vérification dans la seconde équation confirme le couple (2, 5)."
        },
        "quickGo": {
          "prompt": "Résolvez 3x + y = 11 et y = x + 3.",
          "choices": [
            {
              "text": "x = 2, y = 5",
              "correct": true,
              "why": "Remplacez y : 3x + (x + 3) = 11, donc 4x = 8 et x = 2. Ensuite y = 2 + 3 = 5."
            },
            {
              "text": "x = 5, y = 2",
              "correct": false,
              "why": "Ils sont inversés. La substitution donne x = 2, puis y = 2 + 3 = 5."
            },
            {
              "text": "x = 2, y = 3",
              "correct": false,
              "why": "Ceci copie le +3 mais omet le x dans y = x + 3. Avec x = 2, y = 2 + 3 = 5."
            },
            {
              "text": "x = 4, y = 7",
              "correct": false,
              "why": "Vérifiez 3x + y = 11 : 12 + 7 = 19, pas 11. La substitution donne x = 2 et y = 5."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Pas de solution et une infinité de solutions sont des réponses réelles",
      "paragraphs": [
        "Deux droites de même coefficient directeur mais d'ordonnées à l'origine différentes ne se coupent jamais. Le système n'a alors aucune solution. L'algèbre le montre par une affirmation fausse, telle que 0 = 5. Ce n'est pas une erreur de calcul. Les équations indiquent qu'aucun couple ne satisfait les deux à la fois. Ne forcez pas une valeur pour x à ce stade.",
        "Deux équations représentant la même droite possèdent une infinité de solutions. En multipliant x + y = 4 par 2, on obtient 2x + 2y = 8. Il s'agit de la même relation. Par élimination, on obtient alors 0 = 0, ce qui est vrai pour tout point. La réponse est la droite entière, et non un seul couple. Repérer ce cas évite à l'élève d'inventer une réponse.",
        "Dans un problème concret, le nombre de solutions a un sens. Une intersection représente un seuil de rentabilité. L'absence d'intersection signifie que deux modèles de coûts ne se rencontrent jamais. Une infinité de solutions signifie que les deux descriptions sont identiques. Retraduisez l'algèbre dans la situation. Une simple mention « pas de solution » peut sembler être un échec alors qu'il s'agit de la bonne réponse."
      ],
      "taught": {
        "paragraphs": [
          "Deux droites parallèles de même coefficient directeur mais d'ordonnées à l'origine différentes ne se coupent jamais, le système n'a donc pas de solution. Par élimination, cela se traduit par une affirmation fausse telle que 0 = 5, ce qui n'est pas une erreur de calcul : les équations indiquent qu'aucun couple ne convient aux deux. Ne forcez pas la valeur de x à ce stade.",
          "Deux équations confondues représentant la même droite possèdent une infinité de solutions : multiplier x + y = 4 par 2 donne 2x + 2y = 8, ce qui représente la même relation, et l'élimination donne 0 = 0, ce qui est vrai pour tout point de la droite. Dans un contexte concret, une intersection correspond à un point mort unique, l'absence d'intersection signifie que deux modèles de coûts ne se rencontrent jamais, et une infinité de solutions indique que les deux descriptions sont identiques."
        ],
        "keyTerms": [
          "droites parallèles",
          "infinité de solutions",
          "confondues"
        ],
        "question": "Que se passe-t-il lorsque l'on résout x + y = 4 et 2x + 2y = 8 ?",
        "choices": [
          {
            "text": "Une infinité de solutions car les équations décrivent la même droite.",
            "correct": true,
            "why": "Diviser 2x + 2y = 8 par 2 donne x + y = 4, donc chaque point de cette droite vérifie les deux équations."
          },
          {
            "text": "Aucune solution car les droites sont parallèles.",
            "correct": false,
            "why": "Les équations sont équivalentes, et non parallèles. Multiplier x + y = 4 par 2 donne exactement 2x + 2y = 8."
          },
          {
            "text": "Une solution (0, 4).",
            "correct": false,
            "why": "(0, 4) convient, mais tous les autres points de x + y = 4 conviennent également, il y a donc une infinité de solutions."
          },
          {
            "text": "Une solution (1, 3).",
            "correct": false,
            "why": "(1, 3) convient, mais ce n'est pas la seule. Les deux équations décrivent la même droite, donc chaque point convient."
          }
        ],
        "why": "La seconde équation n'est que la première multipliée par 2, l'élimination donne donc 0 = 0 et tout point de la droite est solution.",
        "rule": "Des droites parallèles n'admettent aucune solution, la même droite prise deux fois admet une infinité de solutions, et des droites sécantes admettent exactement une solution.",
        "formula": {
          "notation": "parallèles, ordonnées différentes → aucune solution ; l'élimination donne 0 = 5 (faux)\nx + y = 4 et 2x + 2y = 8 → l'élimination donne 0 = 0 (toujours vrai) → infinité de couples\npaire sécante 2x + 3y = 12 et 4x − 3y = 6 → un couple (3, 2)",
          "meaning": "Le résultat de l'élimination indique le nombre de solutions : une équation fausse signifie aucune, une identité signifie une infinité, et une valeur déterminée pour une inconnue signifie un couple unique.",
          "example": "Puisque 2(x + y = 4) donne 2x + 2y = 8, la seconde équation n'apporte aucune nouvelle condition. Tout point de x + y = 4 est une solution."
        },
        "quickGo": {
          "prompt": "Combien de solutions possèdent y = 2x + 1 et y = 2x + 4 ?",
          "choices": [
            {
              "text": "Aucune, car les droites sont parallèles.",
              "correct": true,
              "why": "Les deux droites ont un coefficient directeur égal à 2 mais des ordonnées à l'origine différentes, elles ne se croisent donc jamais et il n'y a pas de solution."
            },
            {
              "text": "Une, car elles se coupent.",
              "correct": false,
              "why": "Des coefficients directeurs égaux rendent les droites parallèles, elles ne se croisent donc jamais. Il n'y a pas de solution."
            },
            {
              "text": "Une infinité, car les coefficients directeurs correspondent.",
              "correct": false,
              "why": "L'égalité des coefficients directeurs à elle seule rend les droites parallèles. Leurs ordonnées à l'origine différentes signifient qu'elles ne se rencontrent jamais."
            },
            {
              "text": "Deux, car ce sont des droites.",
              "correct": false,
              "why": "Deux droites se coupent au plus une fois ; celles-ci sont parallèles et ne se rencontrent jamais, il n'y a donc pas de solution."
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
      "body": "x et y sont les deux nombres inconnus, sans unité. Ajouter 2x + 3y = 12 et 4x − 3y = 6 élimine y, donne 6x = 18, donc x = 3 et y = 2.",
      "notation": "2x + 3y = 12   ·   4x − 3y = 6   ·   additionner : 6x = 18   ·   x = 3, y = 2",
      "caption": "Les termes en y sont +3y et −3y, donc ils s'annulent. La nouvelle équation donne x, et la substitution inverse donne y."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "x et y sont des coordonnées, sans unité. Le graphique montre chaque équation comme une droite ; x + y = 10 et x − y = 4 se croisent en (7, 3), où les deux équations sont vraies.",
      "notation": "x + y = 10 et x − y = 4   ·   intersection (7, 3)",
      "caption": "Le point (7, 3) appartient aux deux droites. Vérification : 7 + 3 = 10 et 7 − 4 = 4. Les droites parallèles ne partagent aucun point. Les droites identiques partagent chaque point."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x et y sont les deux nombres inconnus, sans unité. Substituer y = 2x + 1 dans 3x + 2y = 16 donne 7x + 2 = 16, donc x = 2 et y = 5.",
      "notation": "y = 2x + 1 dans 3x + 2y = 16   →   3x + 2(2x + 1) = 16   →   7x + 2 = 16   →   x = 2, y = 5",
      "caption": "La parenthèse maintient 2x + 1 ensemble pendant la substitution. Développer d'abord donne une équation en x."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "A, B, C et D sont des quantités, sans unité. Si A = B et C = D, alors A + C = B + D : ajouter des quantités égales à des quantités égales maintient l'équation vraie.",
      "notation": "si A = B et C = D, alors A + C = B + D",
      "caption": "C'est la même balance utilisée dans une équation. Des quantités égales sont ajoutées à des quantités égales, donc le résultat reste vrai."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Résoudre le système d'équations 2x + 3y = 12 et 4x − 3y = 6.",
      "steps": [
        {
          "move": "Additionner les deux équations. 2x + 4x = 6x, et 3y + (−3y) = 0. Les membres de droite donnent 12 + 6 = 18. Donc 6x = 18.",
          "why": "Les coefficients de y sont égaux et opposés. Additionner fait s'annuler les termes en y et laisse une équation en x."
        },
        {
          "move": "Diviser par 6 : x = 3.",
          "why": "La nouvelle équation ne contient que x. Diviser par son coefficient donne x."
        },
        {
          "move": "Substituer x = 3 dans 2x + 3y = 12. 6 + 3y = 12, donc 3y = 6 et y = 2.",
          "why": "Une fois une inconnue connue, n'importe quelle équation devient une équation à une variable."
        },
        {
          "move": "Vérifier (3, 2) dans les deux : 2 × 3 + 3 × 2 = 12 et 4 × 3 − 3 × 2 = 6.",
          "why": "Une solution doit satisfaire les deux équations originales, pas seulement celle utilisée pour la substitution."
        }
      ],
      "answer": "x = 3, y = 2"
    },
    {
      "id": "w2",
      "prompt": "Résoudre y = 2x + 1 et 3x + 2y = 16 par substitution.",
      "steps": [
        {
          "move": "Remplacer y dans 3x + 2y = 16 par 2x + 1. Cela donne 3x + 2(2x + 1) = 16.",
          "why": "La première équation exprime y en fonction de x. Cela laisse une inconnue dans la seconde."
        },
        {
          "move": "Développer la parenthèse. 3x + 4x + 2 = 16, donc 7x + 2 = 16.",
          "why": "Chaque terme dans la parenthèse est multiplié par 2. Oublier le +2 change l'équation."
        },
        {
          "move": "Soustraire 2 et diviser par 7 : 7x = 14, donc x = 2. Puis y = 2 × 2 + 1 = 5.",
          "why": "L'équation à une variable donne x. L'expression pour y donne ensuite sa valeur."
        },
        {
          "move": "Vérifier (2, 5) dans 3x + 2y = 16 : 6 + 10 = 16.",
          "why": "La seconde équation a été utilisée pour la substitution. La vérifier détecte une erreur de parenthèse."
        }
      ],
      "answer": "x = 2, y = 5"
    },
    {
      "id": "w3",
      "prompt": "Un théâtre vend 40 billets. Les billets adultes coûtent 9 £ et les billets enfant coûtent 5 £. Le total encaissé est de 260 £. Trouver le nombre de billets adultes et enfants.",
      "steps": [
        {
          "move": "Soient a le nombre de billets adultes et c le nombre de billets enfants. Écrire a + c = 40 et 9a + 5c = 260.",
          "why": "Une équation compte les billets. L'autre compte l'argent. Ce sont des faits indépendants sur les deux mêmes quantités."
        },
        {
          "move": "Multiplier la première équation par 5 : 5a + 5c = 200. La soustraire de l'équation monétaire : 4a = 60.",
          "why": "Des coefficients c égaux permettent à la soustraction d'éliminer c. Ce qu'il reste est la différence de coût par billet adulte."
        },
        {
          "move": "Diviser par 4 : a = 15. Puis c = 40 − 15 = 25.",
          "why": "Le nombre d'adultes est trouvé en premier. L'équation du compte de billets donne ensuite les billets enfants."
        },
        {
          "move": "Vérifier l'argent : 15 × 9 + 25 × 5. C'est 135 + 125 = 260.",
          "why": "Le total confirme que le compte et les prix ont été utilisés correctement."
        }
      ],
      "answer": "15 billets adultes et 25 billets enfants"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Additionner les équations élimine toujours une inconnue.",
      "whyItFails": "Additionner n'élimine une inconnue que si ses coefficients sont égaux et opposés. Prenons 2x + 3y = 12 et 4x + 3y = 18. Additionner donne 6x + 6y = 30, qui contient encore les deux inconnues. Soustraire éliminerait y, car les coefficients sont égaux et ont le même signe. Choisir l'opération à partir des coefficients.",
      "correction": "Comparer les coefficients d'une inconnue. Des signes opposés signifient additionner. Des signes égaux signifient soustraire. Si aucun des deux, multiplier d'abord pour les faire correspondre.",
      "contrast": {
        "wrong": "toujours additionner les équations pour éliminer une variable",
        "right": "additionner quand les coefficients sont opposés, soustraire quand ils sont égaux ; sinon mettre à l'échelle d'abord"
      }
    },
    {
      "id": "m2",
      "belief": "Une fois x trouvé, n'importe quel y fera l'affaire.",
      "whyItFails": "La réponse est une paire, et les deux valeurs doivent convenir aux deux équations. Mettre x = 3 dans 2x + 3y = 12. Alors 6 + 3y = 12, donc y doit être 2. Choisir y = 0 donne 6, pas 12. Une paire est une solution seulement quand les deux valeurs sont correctes.",
      "correction": "Remettre la valeur connue dans une équation originale. Résoudre pour l'autre inconnue. Puis vérifier la paire dans l'autre équation.",
      "contrast": {
        "wrong": "x = 3, donc n'importe quel y fonctionne",
        "right": "x = 3 impose y = 2 dans 2x + 3y = 12"
      }
    },
    {
      "id": "m3",
      "belief": "Deux équations ont toujours exactement une solution.",
      "whyItFails": "Deux droites peuvent être parallèles. Alors elles ne se rencontrent jamais et il n'y a pas de solution. Elles peuvent aussi être la même droite. Alors chaque point dessus est une solution. x + y = 4 et 2x + 2y = 8 sont une même relation. Donc il y a une infinité de paires. Le compte appartient à la paire d'équations.",
      "correction": "Comparer les coefficients directeurs et les ordonnées à l'origine, ou lire le résultat de l'élimination. Une affirmation fausse signifie aucune. Une affirmation toujours vraie signifie une infinité.",
      "contrast": {
        "wrong": "chaque paire d'équations linéaires a une solution",
        "right": "les droites parallèles n'en donnent aucune, les droites identiques une infinité, et les droites sécantes une"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Résoudre x + y = 10 et x − y = 4.",
      "hint": "Additionner les équations. Les termes en y sont opposés, donc ils s'annulent. Puis substituer la valeur de x dans l'une des équations.",
      "answer": "x = 7, y = 3",
      "feedback": {
        "correct": "Additionner donne 2x = 14, donc x = 7. Substituer donne y = 3. La paire satisfait les deux équations.",
        "incorrect": "Additionner élimine y car +y et −y s'annulent. 2x = 14, donc x = 7. Puis 7 + y = 10 donne y = 3."
      }
    },
    {
      "id": "p2",
      "prompt": "Résoudre 3x + y = 11 et y = x + 3.",
      "hint": "Substituer x + 3 à y dans la première équation. Développer soigneusement, puis résoudre pour x.",
      "answer": "x = 2, y = 5",
      "feedback": {
        "correct": "La substitution donne 3x + x + 3 = 11, donc 4x = 8 et x = 2. Puis y = 2 + 3 = 5. 6 + 5 = 11 confirme la première équation.",
        "incorrect": "Remplacer y par toute l'expression x + 3. 3x + (x + 3) = 11, donc 4x + 3 = 11 et x = 2. Puis y = 5."
      }
    },
    {
      "id": "p3",
      "prompt": "Résoudre 2x + 3y = 16 et x + y = 6.",
      "hint": "Multiplier la seconde équation par 2 pour que les coefficients de x correspondent. Puis soustraire.",
      "answer": "x = 2, y = 4",
      "feedback": {
        "correct": "Multiplier x + y = 6 par 2 donne 2x + 2y = 12. Soustraire de 2x + 3y = 16 laisse y = 4. Puis x + 4 = 6, donc x = 2. Vérification : 4 + 12 = 16.",
        "incorrect": "Mettre à l'échelle toute la seconde équation : 2x + 2y = 12. Soustraire de 2x + 3y = 16 donne y = 4, puis x = 2. La paire est (2, 4), pas (4, 2)."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Résoudre x + y = 12 et x − y = 2.",
      "modelAnswer": "x = 7, y = 5",
      "marking": [
        "Additionne les équations pour éliminer y et obtient 2x = 14.",
        "Remplace x par 7 pour obtenir y = 5 et vérifie les deux équations."
      ],
      "check": {
        "accepted": [
          "x = 7, y = 5",
          "x=7,y=5",
          "7,5"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un élève résolvant 2x + 3y = 12 et 4x + 3y = 18 additionne les équations et obtient 6x + 6y = 30. Expliquer pourquoi l'addition n'a pas aidé. Préciser quelle opération éliminerait y. Résoudre le système.",
      "modelAnswer": "L'addition n'a pas éliminé y car les deux équations ont +3y, donc les termes en y s'additionnent pour donner +6y au lieu de s'annuler. Soustraire la première équation de la seconde élimine y car 3y − 3y = 0. Cela donne 2x = 6, donc x = 3. En substituant dans 2x + 3y = 12, on obtient 6 + 3y = 12, donc y = 2. La solution est x = 3, y = 2, et elle satisfait les deux équations. L'addition n'est la bonne opération que lorsque les coefficients de l'inconnue choisie sont opposés.",
      "marking": [
        "Explique que l'addition de coefficients de même signe produit 6y au lieu d'éliminer y.",
        "Choisit la soustraction et obtient 2x = 6, donc x = 3.",
        "Remplace pour obtenir y = 2 et vérifie les deux équations."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Résoudre y = x + 2 et 2x + y = 11.",
      "modelAnswer": "x = 3, y = 5",
      "marking": [
        "Substitue x + 2 à y pour obtenir 3x + 2 = 11.",
        "Résout x = 3 et trouve y = 5, en vérifiant le couple."
      ],
      "check": {
        "accepted": [
          "x = 3, y = 5",
          "x=3,y=5",
          "3,5"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Les graphiques de y = x + 2 et y = 2x − 1 se coupent au point (3, 5). Expliquer ce que représente l'intersection. Vérifier que (3, 5) satisfait les deux équations. Expliquer pourquoi deux droites non parallèles ont exactement une intersection.",
      "modelAnswer": "L'intersection est le couple de valeurs qui satisfait les deux équations en même temps : x = 3 et y = 5 résolvent le système d'équations. Vérification : 3 + 2 = 5 dans la première équation, et 2 × 3 − 1 = 5 dans la seconde. Les droites ont des coefficients directeurs différents, 1 et 2, elles ne sont donc pas parallèles et doivent se croiser exactement une fois ; après ce croisement, leur écart augmente et elles ne se rencontrent plus jamais.",
      "marking": [
        "Explique l'intersection comme la solution simultanée, et non simplement comme un point sur une droite.",
        "Substitue (3, 5) dans les deux équations et montre que 5 = 5 pour chacune.",
        "Explique que des coefficients directeurs différents signifient des droites non parallèles, qui se croisent exactement une fois."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Un centre de loisirs vend 120 visites en un mois. Une visite adulte coûte 6 £ et une visite enfant coûte 3,50 £. Le revenu total est de 570 £. Trouver le nombre de visites adultes et de visites enfants. Expliquer ensuite ce que signifierait la solution si le revenu total était de 600 £ à la place, et résoudre ce cas s'il a une solution.",
      "whyItTransfers": "L'élève doit former une équation de comptage et une équation financière, choisir un multiplicateur qui élimine une inconnue, et interpréter le résultat. Le deuxième total modifie le membre de droite de l'équation financière, de sorte que l'élève doit résoudre un nouveau système et le comparer, plutôt que de réutiliser la première réponse. La tâche demande également si le nouveau système est physiquement possible, ce qui relie l'algèbre au contexte.",
      "answer": "Soit a le nombre de visites adultes et c le nombre de visites enfants. Alors a + c = 120 et 6a + 3,5c = 570. Multiplier la première équation par 3,5 : 3,5a + 3,5c = 420. Soustraire de l'équation financière : 2,5a = 150, donc a = 60. Alors c = 60. Vérification : 60 × 6 + 60 × 3,5 = 360 + 210 = 570. Pour 600 £, 6a + 3,5c = 600 avec a + c = 120 donne 2,5a = 180, donc a = 72 et c = 48. Les deux nombres sont entiers et positifs, le cas à 600 £ est donc possible ; les 30 £ supplémentaires proviennent du remplacement de 12 visites enfants par 12 visites adultes, chacune valant 2,50 £ de plus.",
      "marking": [
        "Écrit les deux équations et met à l'échelle l'équation de comptage correctement.",
        "Élimine une inconnue pour obtenir 60 visites adultes et 60 visites enfants pour 570 £.",
        "Répète la méthode pour 600 £ et obtient 72 visites adultes et 48 visites enfants.",
        "Vérifie les totaux et explique le changement comme le remplacement de visites enfants par des visites adultes."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Résoudre x + y = 9 et x − y = 3.",
      "answer": "x = 6, y = 3, car l'addition donne 2x = 12 et la substitution donne y = 3.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Pourquoi un système de droites parallèles n'a-t-il pas de solution simultanée ?",
      "answer": "Une solution est un point appartenant aux deux droites. Les droites parallèles ne se rencontrent jamais, donc aucun point n'appartient aux deux, et les équations n'ont aucun couple de valeurs en commun.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Résoudre 2x + y = 10 et y = x + 1.",
      "answer": "Substituer x + 1 à y : 2x + x + 1 = 10, donc 3x = 9, x = 3 et y = 4. Vérification : 6 + 4 = 10.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Pouvez-vous expliquer pourquoi une seule équation linéaire à deux inconnues ne détermine pas un unique couple ?",
    "Pouvez-vous résoudre des équations simultanées par élimination, en mettant une équation à l'échelle si nécessaire ?",
    "Pouvez-vous résoudre des équations simultanées par substitution lorsque y est donné sous forme d'expression ?",
    "Pouvez-vous interpréter une solution comme l'intersection de deux droites ?",
    "Pouvez-vous distinguer une solution unique, l'absence de solution ou une infinité de solutions, et vérifier le couple dans les deux équations ?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Les deux équations sont lues comme des phrases distinctes avec leurs opérations nommées, et la solution est lue comme un couple de valeurs plutôt que comme une chaîne de coordonnées."
    },
    {
      "need": "dyslexia",
      "alternative": "L'élimination est présentée à raison d'une opération par ligne, avec l'opération nommée entre les équations, de sorte que l'annulation est visible sans avoir à suivre un bloc dense de symboles."
    },
    {
      "need": "colour-vision",
      "alternative": "Les deux droites de la représentation graphique sont distinguées par leurs équations et leurs étiquettes ainsi que par leur style visuel, et l'intersection est nommée dans la légende."
    },
    {
      "need": "motor",
      "alternative": "Les deux valeurs sont saisies au clavier ; aucun glissement de droites ni clic sur un point d'intersection n'est requis."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Rédigé pour OpenMind.",
      "reproduction": "none",
      "note": "Toutes les explications pédagogiques, exemples, entraînements, évaluations et le transfert du centre de loisirs sont originaux d'OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Portée citée par rapport au contenu disciplinaire des mathématiques du GCSE pour les équations simultanées.",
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

export const FRENCH_TITLE = "Systèmes d'équations";
