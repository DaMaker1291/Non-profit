import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (fr). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const FRENCH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "subtraction",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Mathématiques GCSE, nombre : soustraction et méthodes écrites",
    "level": "De l'étape clé 2 à l'étape clé 3",
    "note": "Objectif rédigé d'après le contenu publié de la matière ; aucun texte de spécification n'est reproduit."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Soustraire un nombre entier d'un autre avec une méthode écrite, en échangeant une dizaine lorsqu'une colonne ne peut pas être réduite.",
      "evidence": "L'apprenant calcule 63 moins 28 comme étant 35 et montre la dizaine échangée dans la colonne des unités, au lieu d'inverser les chiffres pour éviter l'échange."
    },
    {
      "statement": "Dire ce que la soustraction permet de trouver, et choisir entre le retrait et le calcul de la différence.",
      "evidence": "L'apprenant répond à une question du type « combien reste-t-il » et à une question du type « quelle est la différence » avec le même calcul, et précise quelle lecture la question demandait."
    },
    {
      "statement": "Vérifier une soustraction en additionnant le résultat, et en faisant une estimation au préalable.",
      "evidence": "L'apprenant vérifie que 300 moins 47 donne 253 en additionnant 253 et 47, et rejette une réponse plus grande que le nombre de départ."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "addition"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Dans 63, que vaut le 6 et que vaut le 3 ?",
        "answer": "Le 6 vaut soixante et le 3 vaut trois, à cause de leurs colonnes.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Si vous décomposez une dizaine en unités, combien d'unités avez-vous formées ?",
        "answer": "Dix unités, car une dizaine est écrite comme dix unités dans un seul symbole.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "Combien font 35 plus 28 ?",
        "answer": "63. La vérification à la fin d'une soustraction consiste à additionner le résultat, ce fait doit donc être disponible. Si ce n'est pas le cas, additionnez les dizaines et les unités séparément avec des compteurs ou une somme écrite, puis revenez à la soustraction.",
        "targets": [
          "addition"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Un bocal contient 63 billes : 40 rouges et 23 bleues. Une question demande combien de billes ne sont pas bleues. Une autre demande combien il y a de billes rouges en plus par rapport aux billes bleues. Les deux questions utilisent la soustraction, mais ce que vous avez au départ et ce que la réponse signifie sont différents.",
    "why": "La soustraction inverse l'addition, donc additionner le résultat permet de vérifier le travail. La méthode écrite est la méthode en colonnes avec un nouveau mouvement : lorsqu'une colonne ne peut pas perdre son chiffre, échangez une unité de la colonne suivante contre dix unités. Nommer les deux quantités d'abord vous indique quelle lecture du calcul vous devez utiliser."
  },
  "explanation": [
    {
      "heading": "Deux questions, un calcul",
      "paragraphs": [
        "La soustraction répond à deux types de questions, et toutes deux utilisent le même signe moins. La première demande ce qu'il reste après qu'une partie est retirée. Dans un sac de 63 compteurs, en prendre 23 en laisse 40. La seconde demande l'écart entre deux quantités. Le score rouge est de 40 points et le bleu de 23. L'écart est de 17 points. Dans la première question, le nombre de départ est 63, le tout. Dans la seconde, le nombre de départ est 40, la plus grande partie. Décidez quelle question est posée avant de choisir les nombres. Les mots autour des nombres indiquent généralement de laquelle il s'agit.",
        "Deux autres exemples montrent les mêmes deux lectures. Un bus transporte 52 personnes et 19 descendent à l'arrêt. Cela donne 52 − 19 = 33 personnes encore à bord. Sam a économisé 52 livres et Tom a économisé 19 livres. Cela donne 52 − 19 = 33 livres de plus. Les nombres et le résultat correspondent, mais la question diffère. Une question de type « combien reste-t-il » retire une partie du tout. Une question de type « combien de plus » mesure la distance le long d'une ligne. Nommer les deux quantités d'abord empêche de manquer la seconde lecture."
      ],
      "taught": {
        "paragraphs": [
          "La soustraction répond à deux questions avec le même signe moins. Une question de type « retrait » commence avec un tout et retire une partie : 52 personnes dans un bus, 19 descendent, et il reste 52 − 19 = 33. Une question de type « différence » compare deux quantités et trouve l'écart : 52 livres économisées contre 19 livres économisées donne 52 − 19 = 33 livres de plus.",
          "Les nombres peuvent être les mêmes alors que le sens change. Dans une question de type « retrait », le nombre de départ est le tout. Dans une question de type « différence », le nombre de départ est la plus grande partie. Lisez les mots autour des nombres et nommez ce qui est retiré ou comparé avant de calculer."
        ],
        "keyTerms": [
          "soustraction",
          "différence",
          "tout"
        ],
        "question": "Un bus transporte 52 personnes et 19 descendent. Quel calcul permet de trouver combien il en reste ?",
        "choices": [
          {
            "text": "52 − 19",
            "correct": true,
            "why": "En partant du tout 52 et en retirant 19, il reste 33 personnes dans le bus."
          },
          {
            "text": "52 + 19",
            "correct": false,
            "why": "L'addition augmenterait le nombre de personnes. 19 sont descendues, elles doivent donc être retirées."
          },
          {
            "text": "19 − 52",
            "correct": false,
            "why": "Cela soustrait le tout de la partie et donne un nombre négatif. Le tout, 52, vient en premier."
          },
          {
            "text": "52 ÷ 19",
            "correct": false,
            "why": "La division partage ou groupe une quantité. Cette question retire une partie d'un tout."
          }
        ],
        "why": "Une question de type « retrait » soustrait la partie du tout ; une question d'écart soustrait la plus petite quantité de la plus grande.",
        "rule": "La soustraction permet de trouver ce qu'il reste après qu'une partie est retirée ou la différence entre deux quantités, et le libellé indique celle qui est recherchée.",
        "formula": {
          "notation": "retrait : 52 − 19 = 33 restant\ndifférence : 52 − 19 = 33 de plus\n52 personnes dans le bus, 19 descendent\nSam a 19 £, Tom a 52 £ : écart de 33 £",
          "meaning": "Une soustraction répond aux deux lectures. Dans la lecture par retrait, le tout vient en premier ; dans la lecture par différence, la plus grande quantité vient en premier.",
          "example": "Tom a économisé 52 £ et Sam 19 £. L'écart est de 52 £ − 19 £ = 33 £, donc Tom a 33 £ de plus."
        },
        "quickGo": {
          "prompt": "Un bocal contient 63 billes, 23 sont bleues. Quel calcul donne le nombre de billes qui ne sont pas bleues ?",
          "choices": [
            {
              "text": "63 − 23",
              "correct": true,
              "why": "Le tout est 63 et la partie bleue est 23, donc la partie qui n'est pas bleue est 63 − 23 = 40."
            },
            {
              "text": "23 − 63",
              "correct": false,
              "why": "Cela soustrait le tout de la partie. Le tout, 63, doit venir en premier."
            },
            {
              "text": "63 + 23",
              "correct": false,
              "why": "L'addition donne un total plus grand que le bocal. Les billes non bleues sont la partie restante, donc soustrayez."
            },
            {
              "text": "63 ÷ 23",
              "correct": false,
              "why": "Cela demande combien de groupes de 23 tiennent dans 63, pas combien de billes restent."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "L'échange est l'inverse de la retenue",
      "paragraphs": [
        "Pour les nombres plus grands, alignez les chiffres dans des colonnes selon leur valeur de position. Commencez par la colonne des unités à droite. Dans 63 − 28, le chiffre des unités est 3 et doit perdre 8. Vous ne pouvez pas prendre 8 unités dans 3 unités. Échangez une dizaine de la colonne des dizaines contre dix unités. La colonne des dizaines passe de 6 à 5. La colonne des unités passe de 3 à 13. Maintenant, effectuez la soustraction : 13 − 8 = 5. Ensuite, 5 − 2 = 3 dizaines. Donc 63 − 28 = 35. Vérifiez en additionnant : 35 + 28 = 63.",
        "Un échange modifie la forme d'un nombre, pas sa taille. Une dizaine et dix unités valent la même quantité. Donc 6 dizaines et 3 unités correspondent à 5 dizaines et 13 unités. Un petit 1 écrit à côté de la colonne des unités marque l'échange. Il montre au lecteur suivant d'où viennent les unités supplémentaires. La méthode en colonnes suppose que chaque chiffre reste dans sa propre colonne de valeur de position. Elle suppose aussi que chaque colonne ne porte une retenue qu'après avoir dépassé neuf. Lorsque la colonne des dizaines est zéro, regardez une place plus loin à gauche. Dans 300 − 47, il n'y a pas de dizaines à échanger. Transformez une centaine en dix dizaines, puis une dizaine en dix unités. La colonne des centaines contient alors 2 et les dizaines 9. Ensuite 10 − 7 = 3 dans les unités. Les dizaines donnent 9 − 4 = 5. Donc 300 − 47 = 253.",
        "Les décimaux utilisent les mêmes colonnes, avec les dixièmes et centièmes ajoutés à droite. Donnez d'abord aux deux nombres le même nombre de décimales. Écrivez 4.2 comme 4.20 avant de soustraire 1.65. La colonne des centièmes contient 0 et doit perdre 5. Échangez un dixième contre dix centièmes. La colonne des dixièmes passe de 2 à 1. Les centièmes deviennent 10. Ensuite, la colonne des dixièmes contient 1 et doit perdre 6. Échangez une unité contre dix dixièmes. Les unités passent de 4 à 3. Les dixièmes deviennent 11. Donc 10 − 5 = 5. Ensuite 11 − 6 = 5. Et 3 − 1 = 2. Donc 4.20 − 1.65 = 2.55. Alignez les virgules et la réponse conserve sa place."
      ],
      "taught": {
        "paragraphs": [
          "Écrivez les nombres plus grands dans des colonnes par valeur de position et commencez par les unités. Dans 63 − 28, la colonne des unités ne peut pas prendre 8 dans 3. Échangez une dizaine de la colonne des dizaines contre dix unités. La colonne des dizaines passe de 6 à 5 et la colonne des unités passe de 3 à 13. Maintenant, 13 − 8 = 5 unités et 5 − 2 = 3 dizaines, ce qui donne 35.",
          "Un échange conserve la valeur, car une dizaine égale dix unités. C'est l'inverse du mouvement de retenue utilisé dans l'addition. Lorsqu'une colonne est zéro, regardez une place plus loin à gauche : dans 300 − 47, transformez une centaine en dix dizaines, puis une dizaine en dix unités, ce qui donne 253. Les décimaux utilisent les mêmes colonnes après avoir aligné les virgules, donc 4.20 − 1.65 = 2.55."
        ],
        "keyTerms": [
          "échange",
          "inverse",
          "colonne"
        ],
        "question": "Dans 63 − 28, pourquoi devez-vous effectuer un échange avant de soustraire ?",
        "choices": [
          {
            "text": "La colonne des unités ne peut pas prendre 8 dans 3",
            "correct": true,
            "why": "Une dizaine est échangée contre dix unités, donc les unités deviennent 13 et 13 − 8 peut être effectué."
          },
          {
            "text": "Parce que le chiffre des dizaines est plus grand",
            "correct": false,
            "why": "Les dizaines vont bien. Le problème est dans la colonne des unités, où 3 est inférieur à 8."
          },
          {
            "text": "Pour rendre la réponse plus grande",
            "correct": false,
            "why": "L'échange ne change pas la valeur de 63. Il change seulement la forme écrite en 5 dizaines et 13 unités."
          },
          {
            "text": "Parce que la soustraction commence toujours par le chiffre le plus grand",
            "correct": false,
            "why": "Prendre le plus petit chiffre dans le plus grand donne la mauvaise réponse. Effectuez plutôt un échange à partir de la colonne suivante."
          }
        ],
        "why": "Lorsque le chiffre du haut est plus petit, échangez une unité de la colonne de gauche contre dix dans la colonne actuelle.",
        "rule": "Lorsqu'une colonne ne peut pas être soustraite, échangez une unité de la colonne suivante à gauche contre dix dans la colonne actuelle.",
        "formula": {
          "notation": "63 − 28 :\n6 dizaines 3 unités = 5 dizaines 13 unités\n13 − 8 = 5 unités\n5 − 2 = 3 dizaines\n63 − 28 = 35\nvérification : 35 + 28 = 63",
          "meaning": "Une dizaine devient dix unités, donc la quantité reste 63 alors que la colonne des unités a assez pour soustraire.",
          "example": "Pour 300 − 47, échangez une centaine contre dix dizaines, puis une dizaine contre dix unités : 10 − 7 = 3 unités et 9 − 4 = 5 dizaines, ce qui donne 253."
        },
        "quickGo": {
          "prompt": "Calculez 52 − 37.",
          "choices": [
            {
              "text": "15",
              "correct": true,
              "why": "Échangez une dizaine : 4 dizaines et 12 unités. Ensuite 12 − 7 = 5 unités et 4 − 3 = 1 dizaine, ce qui donne 15."
            },
            {
              "text": "25",
              "correct": false,
              "why": "Ceci a pris le plus petit chiffre dans le plus grand dans chaque colonne : 7 − 2 = 5 et 5 − 3 = 2. Soustrayez dans l'autre ordre après avoir échangé."
            },
            {
              "text": "115",
              "correct": false,
              "why": "L'échange transforme 52 en 4 dizaines et 12 unités, pas en 115. Ensuite 12 − 7 = 5 et 4 − 3 = 1."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Vérifiez les unités : 12 − 7 = 5, pas 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La réponse est vérifiable, car l'opération a un inverse",
      "paragraphs": [
        "Une droite numérique transforme la soustraction en un saut. Pour 40 − 23, commencez à 23 et sautez jusqu'à 40. Sautez 7 pour atteindre 30, puis 10 de plus pour atteindre 40. Les deux sauts forment 17, l'écart. Compter en avançant suppose que les deux nombres sont sur la même droite numérique. Cela fonctionne pour les écarts et pour la monnaie à rendre après un achat. Un magasin prend 23 livres sur un billet de 40 livres. Comptez à partir de 23 jusqu'à 40 et rendez 17 livres.",
        "La soustraction est l'inverse de l'addition. Additionner le résultat doit ramener au départ. Si 300 − 47 = 253, alors 253 + 47 = 300. Une vérification qui ne revient pas au point de départ montre une erreur dans une colonne. Une estimation fournit un second filet de sécurité. Arrondissez d'abord : 300 − 50 = 250. Une réponse proche de 250 a la bonne taille. Une réponse plus grande que le nombre de départ ne peut pas être correcte. C'est vrai lorsqu'une quantité positive est retirée. Retirer plus que ce que vous avez donne une réponse négative. Par exemple, 12 − 20 = −8. C'est autorisé, et cela signifie que le tout était trop petit. Lisez à nouveau la question avant de l'accepter. Vérifiez le signe aussi soigneusement que les chiffres."
      ],
      "taught": {
        "paragraphs": [
          "La soustraction est l'inverse de l'addition. Additionnez le résultat au nombre retiré et vous devez revenir au départ. Si 300 − 47 = 253, alors 253 + 47 = 300, donc le calcul est vérifié. Une droite numérique montre la même chose que le comptage à partir de la plus petite quantité vers la plus grande.",
          "Une estimation donne une seconde vérification de la taille. Pour 300 − 47, arrondissez à 300 − 50 = 250, donc une réponse proche de 250 est plausible. Lorsqu'une quantité positive est retirée d'un départ positif, la réponse doit être plus petite que le départ. Retirer plus que ce que vous avez donne un résultat négatif, comme 12 − 20 = −8, ce qui est autorisé et signifie que le tout était trop petit."
        ],
        "keyTerms": [
          "inverse",
          "estimation",
          "négatif"
        ],
        "question": "Quelle addition vérifie que 300 − 47 = 253 ?",
        "choices": [
          {
            "text": "253 + 47 = 300",
            "correct": true,
            "why": "Additionner la quantité retirée au résultat ramène au départ, donc la soustraction est correcte."
          },
          {
            "text": "300 + 47 = 347",
            "correct": false,
            "why": "Ceci ajoute 47 au départ au lieu de l'ajouter au résultat. Cela ne vérifie pas la soustraction."
          },
          {
            "text": "253 − 47 = 300",
            "correct": false,
            "why": "Ceci soustrait 47 à nouveau au lieu de l'additionner. 253 − 47 donne 206, pas 300."
          },
          {
            "text": "300 + 253 = 47",
            "correct": false,
            "why": "Ni l'opération ni les nombres ne sont disposés pour ramener au départ."
          }
        ],
        "why": "Additionner la quantité retirée au résultat doit ramener au nombre de départ.",
        "rule": "Additionnez le résultat à la quantité retirée pour vérifier une soustraction, et utilisez une estimation pour rejeter une réponse dont la taille est incorrecte.",
        "formula": {
          "notation": "300 − 47 = 253\nvérification : 253 + 47 = 300\nestimation : 300 − 50 = 250\n4.20 − 1.65 = 2.55\nvérification : 2.55 + 1.65 = 4.20",
          "meaning": "L'opération inverse ramène au départ. Arrondir aux nombres proches vérifie que la réponse est de la bonne taille.",
          "example": "Une réponse au-dessus de 300 pour 300 − 47 ne peut pas être juste, car une quantité positive a été retirée. L'estimation 250 indique une réponse proche de 253."
        },
        "quickGo": {
          "prompt": "Quelle addition prouve que 81 − 46 = 35 ?",
          "choices": [
            {
              "text": "35 + 46 = 81",
              "correct": true,
              "why": "Additionner la quantité retirée 46 au résultat 35 ramène au départ 81."
            },
            {
              "text": "35 + 81 = 46",
              "correct": false,
              "why": "Ceci ajoute le résultat au départ. Une vérification doit additionner le résultat à la quantité retirée."
            },
            {
              "text": "46 − 35 = 81",
              "correct": false,
              "why": "Soustraire le résultat n'annule pas la soustraction. Additionnez plutôt le résultat."
            },
            {
              "text": "81 + 46 = 127",
              "correct": false,
              "why": "Ceci additionne les deux nombres d'origine. Cela n'utilise pas le résultat pour vérifier la soustraction."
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
      "body": "La soustraction écrite échange une dizaine contre dix unités, donc 63 devient cinq dizaines et treize unités. L'équation montre que treize unités moins huit reste cinq, et cinq dizaines moins deux reste trois : trente-cinq.",
      "notation": "63 − 28 = 35",
      "caption": "Treize unités moins huit reste cinq. Cinq dizaines moins deux reste trois. La réponse est 35. L'échange d'une dizaine contre dix unités est le seul nouveau mouvement."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Les blocs de base dix montrent 63 comme cinq dizaines et treize unités après qu'une barre est cassée en dix cubes. L'image montre huit cubes retirés, laissant trois dizaines et cinq unités, ce qui fait trente-cinq.",
      "notation": "5 dizaines + 13 unités − 2 dizaines + 8 unités = 3 dizaines + 5 unités",
      "caption": "L'image montre l'échange. Une barre devient dix cubes. Le nombre de dizaines diminue de un et le nombre d'unités augmente de dix. Le total reste 63, et huit cubes peuvent maintenant être retirés."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "La droite numérique compte de 28 à 63 en deux sauts : d'abord jusqu'à 35, puis jusqu'à 63. Les sauts montrent que l'écart est 35, donc la soustraction mesure l'écart entre les deux nombres.",
      "notation": "28 → 35 → 63",
      "caption": "Comptez de 28 à 63 et l'écart est 35. Prenez 28 dans 63 et la réponse est aussi 35. La soustraction mesure l'écart entre les deux nombres. Les deux lectures concordent, donc la vérification est simple."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Calculez 300 moins 47.",
      "steps": [
        {
          "move": "Écrivez les nombres en colonnes : 3 centaines, 0 dizaines, 0 unités, moins 4 dizaines et 7 unités.",
          "why": "Les colonnes doivent être visibles en premier. Ce n'est qu'ensuite que vous pouvez voir que cette somme nécessite deux échanges."
        },
        {
          "move": "La colonne des unités ne peut pas perdre 7 et la colonne des dizaines est vide. Échangez d'abord une centaine contre dix dizaines.",
          "why": "Un échange nécessite une colonne avec quelque chose dedans. Corriger la colonne des dizaines vide rend le prochain échange possible."
        },
        {
          "move": "Échangez l'une de ces dizaines contre dix unités. Ensuite, 10 − 7 = 3.",
          "why": "La colonne des dizaines contient maintenant 10. En prendre une laisse 9 dizaines et 10 unités, et la quantité est toujours 300."
        },
        {
          "move": "Soustrayez les dizaines : 9 − 4 = 5. La réponse est 253.",
          "why": "Neuf dizaines moins quatre laisse cinq. La réponse est en dessous de 300, ce qui est la direction indiquée par l'estimation."
        }
      ],
      "answer": "253"
    },
    {
      "id": "w2",
      "prompt": "Calculez 63 moins 28, puis vérifiez la réponse.",
      "steps": [
        {
          "move": "Échangez une dizaine contre dix unités. La colonne des unités contient 13 et la colonne des dizaines contient 5.",
          "why": "Trois unités ne peuvent pas perdre huit. L'échange maintient le total à 63 et donne assez à la colonne des unités."
        },
        {
          "move": "Soustrayez : 13 − 8 = 5, et 5 − 2 = 3.",
          "why": "Les deux colonnes peuvent maintenant être réduites directement, donc aucun autre échange n'est nécessaire."
        },
        {
          "move": "Vérifiez en additionnant : 35 + 28 = 63, le nombre de départ.",
          "why": "La vérification ramène au départ, comme le promet l'inverse. Une mauvaise réponse échoue généralement à cette étape."
        }
      ],
      "answer": "35"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Dans chaque colonne, prenez le plus petit chiffre dans le plus grand.",
      "whyItFails": "Cette règle donne la même réponse quel que soit l'ordre. Alors 63 − 28 et 28 − 63 seraient identiques. La soustraction n'est pas commutative : l'ordre nomme ce qui est retiré. L'inverser change la réponse et sa signification.",
      "correction": "Lorsqu'une colonne ne peut pas être réduite, échangez une unité de la colonne de gauche. N'échangez pas les chiffres. 13 − 8 = 5, et cinq dizaines restent.",
      "contrast": {
        "wrong": "63 − 28 = 45, en prenant 3 dans 8 dans la colonne des unités",
        "right": "63 − 28 = 35, en échangeant une dizaine contre dix unités"
      }
    },
    {
      "id": "m2",
      "belief": "Compter en avançant peut rendre la réponse plus grande que le départ.",
      "whyItFails": "Compter en avançant trouve l'écart. Cela n'ajoute pas une seconde quantité. Un écart ne peut pas être plus grand que le nombre le plus grand. Donc une réponse au-dessus du départ est impossible, ce n'est pas une approximation.",
      "correction": "Estimez d'abord. 300 moins environ 50 font environ 250. La réponse doit se situer en dessous de 300. Une réponse au-dessus du départ signifie que les colonnes ont été additionnées.",
      "contrast": {
        "wrong": "300 − 47 = 347, car 300 et 47 ont été combinés",
        "right": "300 − 47 = 253, ce qui est en dessous de 300, comme la soustraction doit l'être"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Calculez 52 moins 37.",
      "hint": "La colonne des unités ne peut pas perdre 7. Décidez quoi échanger avant de soustraire.",
      "answer": "15, car une dizaine est échangée pour faire douze unités",
      "feedback": {
        "correct": "Vous avez échangé d'abord, donc les deux colonnes pouvaient être soustraites.",
        "incorrect": "12 − 7 = 5 et 4 − 3 = 1. La réponse est 15, vérifiez où l'échange a eu lieu."
      }
    },
    {
      "id": "p2",
      "prompt": "Un magasin a 250 boîtes et en vend 76. Environ combien en reste-t-il, et 326 est-il une réponse possible ?",
      "hint": "Arrondissez les deux nombres d'abord. Puis dites dans quelle direction la réponse doit aller.",
      "answer": "Environ 170, donc 326 est impossible : vendre des boîtes ne peut pas en laisser plus que ce que vous aviez",
      "feedback": {
        "correct": "L'estimation a exclu une réponse que la soustraction ne peut pas produire.",
        "incorrect": "250 moins environ 80 laisse environ 170. Cela ne peut pas être 326, car vendre ne peut pas laisser plus que ce que vous aviez."
      }
    },
    {
      "id": "p3",
      "prompt": "Vérifiez si 81 moins 46 est égal à 35 en additionnant.",
      "hint": "Additionnez la réponse au nombre en cours de soustraction.",
      "answer": "Oui : 35 plus 46 font 81, donc la soustraction est correcte",
      "feedback": {
        "correct": "L'addition a ramené au départ, ce à quoi sert la vérification.",
        "incorrect": "35 + 46 = 81, donc la soustraction est juste. Vérifiez à nouveau votre colonne des dizaines."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Calculez 400 moins 86.",
      "modelAnswer": "314",
      "marking": [
        "Échange une centaine contre dix dizaines, puis une dizaine contre dix unités, avant de réduire la colonne des unités.",
        "Donne une réponse en dessous de quatre cents, comme la soustraction doit le faire."
      ],
      "check": {
        "accepted": [
          "314"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un apprenant calcule 63 moins 28 et écrit 45, expliquant qu'il a pris 3 dans 8 dans la colonne des unités. Expliquez ce qui ne va pas et donnez la réponse correcte. Référez-vous aux quantités, pas à une règle.",
      "modelAnswer": "Prendre 3 dans 8 a inversé la soustraction dans cette colonne, ce qui rend la réponse identique quel que soit le nombre qui est en haut, donc cela ne peut pas être juste. Trois unités ne peuvent pas perdre huit, donc l'une des six dizaines est échangée contre dix unités : la colonne des dizaines passe à cinq et la colonne des unités devient treize. Treize moins huit font cinq, cinq dizaines moins deux dizaines font trois dizaines, et la réponse est 35. Additionner 35 et 28 ramène à 63, ce qui vérifie le résultat.",
      "marking": [
        "Identifie que l'inversion des chiffres dans une colonne change la quantité qui est soustraite.",
        "Décrit l'échange d'une dizaine contre dix unités, avec le nombre de dizaines diminuant de un.",
        "Donne 35 et le soutient avec une vérification par addition."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Un bocal contient 74 compteurs rouges et 58 compteurs bleus. (a) Écrivez la soustraction qui répond à « combien de rouges en plus par rapport aux bleus ? » (b) Résolvez-la.",
      "modelAnswer": "(a) 74 moins 58. La comparaison commence à partir du groupe rouge, pas à partir du tout. (b) 16 compteurs rouges de plus. Échangez une dizaine contre dix unités : 14 moins 8 font 6, et 6 dizaines moins 5 dizaines font 1 dizaine, donnant 16.",
      "marking": [
        "Choisit 74 moins 58, pas 74 moins 16 ou 132 moins 74.",
        "Explique que la comparaison utilise les deux groupes, pas le tout et un groupe.",
        "Donne 16 et le vérifie en additionnant 16 et 58 pour obtenir 74."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Un apprenant dit que 402 moins 158 font 444. Expliquez pourquoi la réponse est impossible, puis donnez la réponse correcte.",
      "modelAnswer": "Retirer 158 de 402 doit laisser moins que 402, car une quantité est retirée. 444 est plus grand que le nombre de départ, donc cela ne peut pas être un résultat de soustraction ici. La réponse correcte est 244 : échangez une centaine contre dix dizaines et une dizaine contre dix unités, puis soustrayez.",
      "marking": [
        "Déclare que la soustraction doit réduire la quantité de départ lorsqu'une quantité positive est retirée.",
        "Rejette 444 car il est plus grand que 402.",
        "Donne 244 et le soutient en additionnant 244 et 158 pour obtenir 402."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Deux villes sont séparées de 147 km. Un conducteur a parcouru 89 km. Calculez la distance restante. Expliquez pourquoi compter à partir de 89 correspond à 147 moins 89.",
      "whyItTransfers": "La question est formulée comme une distance restante plutôt que comme une soustraction, et elle demande à l'apprenant de justifier la méthode plutôt que de seulement produire le nombre. Choisir la lecture de l'opération est l'acte transférable.",
      "answer": "Il reste 58 km. Compter à partir de 89 jusqu'à 147 passe par 100, puis 47 de plus, donc l'écart est de 58 ; prendre 89 dans 147 retire la même distance, donc les deux méthodes mesurent le même écart.",
      "marking": [
        "Donne 58 km.",
        "Explique que les deux méthodes mesurent l'écart entre les deux quantités.",
        "Montre les étapes du comptage ou la soustraction écrite de manière cohérente."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Calculez 74 moins 38.",
      "answer": "36, car échanger une dizaine fait quatorze unités et quatorze moins huit font six.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Que faut-il ajouter à 47 pour faire 100 ?",
      "answer": "53, car 47 plus 53 font 100.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Calculez 500 moins 268, et décrivez les échanges dont vous avez eu besoin.",
      "answer": "232. Échangez une centaine contre dix dizaines, puis une dizaine contre dix unités, donc la colonne des unités peut soustraire huit ; la réponse se vérifie car 232 plus 268 font 500.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Pouvez-vous distinguer une question de retrait d'une question de différence ?",
    "Pouvez-vous échanger une dizaine contre dix unités lorsqu'une colonne ne peut pas être soustraite ?",
    "Pouvez-vous vérifier une soustraction en additionnant et en estimant ?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "La colonne échangée est annoncée avec ses valeurs avant et après, de sorte que le changement de forme est entendu plutôt que déduit d'une figure flottante."
    },
    {
      "need": "dyslexia",
      "alternative": "Les colonnes sont tracées et étiquetées, et l'échange est montré comme un dix barré avec dix unités écrites dans la colonne à côté."
    },
    {
      "need": "colour-vision",
      "alternative": "Les quantités échangées sont marquées par une forme et une étiquette, jamais uniquement par un changement de couleur."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Écrit pour OpenMind.",
      "reproduction": "none",
      "note": "Toutes les explications, les exemples, les exercices et les évaluations de cette leçon sont une création originale d'OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Programme cité d'après le contenu publié de mathématiques du GCSE pour les nombres.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Équipe pédagogique OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-04",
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

export const FRENCH_TITLE = "Soustraction";
