import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (fr). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const FRENCH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "addition",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Mathématiques GCSE, nombre : addition et méthodes écrites",
    "level": "De l'étape clé 2 à l'étape clé 3",
    "note": "Objectif formulé par rapport au contenu disciplinaire publié ; aucun texte de spécification n'est reproduit."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Additionner deux nombres entiers avec une méthode écrite qui aligne les valeurs de position, en ajoutant une retenue dans la colonne suivante.",
      "evidence": "L'élève calcule 47 plus 25 et trouve 72 ; il montre l'échange des dix unités contre une dizaine, au lieu d'écrire un total à deux chiffres dans une seule colonne."
    },
    {
      "statement": "Expliquer pourquoi l'addition donne le même total quel que soit l'ordre, et utiliser cette propriété pour choisir un ordre plus simple.",
      "evidence": "L'élève réorganise 198 plus 203 comme 200 plus 201, ou ajoute 2 à un nombre et en retire 2 à l'autre, et affirme que le total reste inchangé."
    },
    {
      "statement": "Vérifier une addition en estimant d'abord, puis en refaisant le calcul.",
      "evidence": "L'élève estime 47 plus 25 à environ 75, rejette une réponse de 612 comme impossible, et vérifie une soustraction en additionnant les parties."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Dans 47, quelle est la valeur du 4, et quelle est la valeur du 7 ?",
        "answer": "Le 4 vaut quarante et le 7 vaut sept, à cause de la colonne où ils se trouvent.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Combien d'unités font une dizaine ?",
        "answer": "Dix unités font une dizaine, c'est pourquoi une colonne qui atteint dix peut être échangée.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "Combien font 7 plus 5, et 8 plus 7 ?",
        "answer": "7 plus 5 font 12 ; 8 plus 7 font 15. Ces faits numériques sur les chiffres uniques sont supposés acquis, non enseignés ici. Si l'un n'est pas sûr, construisez-le avec des jetons ou un cadre à dix : remplissez dix, puis comptez le reste. Revenez à l'addition en colonne une fois que le fait peut être rappelé sans compter chaque jeton.",
        "targets": []
      }
    ]
  },
  "introduction": {
    "hook": "Un tourniquet de stade compte 47 personnes passant par une porte et 25 par une autre. Les files d'attente sont comptées comme des quantités : quarante-sept et vingt-cinq. Additionner les chiffres 4, 7, 2 et 5 à la suite ne décrirait aucune des files. Comment faut-il combiner les deux quantités ?",
    "why": "L'addition combine deux quantités de même nature. La méthode écrite sépare les natures : unités avec unités, dizaines avec dizaines. Lorsqu'une colonne atteint dix, dix de ses éléments sont échangés contre un élément dans la colonne suivante. Voir la retenue comme un échange rend la méthode fiable et facile à vérifier."
  },
  "explanation": [
    {
      "heading": "On ne peut additionner que des choses de même nature",
      "paragraphs": [
        "Imaginez réunir deux tas de pièces sur une table. Un tas contient quarante-sept pièces et l'autre vingt-cinq. Le travail consiste à compter l'ensemble une seule fois. Groupez les pièces avant de les compter. Les dizaines avec les dizaines, et les unités isolées avec les unités isolées. L'addition écrite fait exactement ce travail. Chaque colonne collecte des quantités identiques, de sorte que la réponse décrit une seule quantité réelle.",
        "C'est pourquoi vous empilez les nombres verticalement avant d'additionner. Les chiffres des unités doivent être directement l'un au-dessus de l'autre. Supposons qu'un 7 et un 5 atterrissent dans des colonnes séparées. La somme joindrait des choses différentes. Le résultat décrirait une quantité qui n'existe pas. Aligner les colonnes n'est pas une question de propreté pour le plaisir. C'est l'étape qui rend la méthode correcte.",
        "Lire à travers les colonnes de gauche à droite suppose que chaque chiffre garde sa valeur de position tout au long. Le titre de la colonne ne change pas lorsqu'un chiffre se déplace. Seule sa position change. Ainsi, une colonne d'unités ne devient jamais une colonne de dizaines par elle-même. Tout changement de taille doit provenir d'un échange que vous effectuez volontairement."
      ],
      "taught": {
        "paragraphs": [
          "Additionner consiste à combiner des comptes de même taille. Les unités doivent être ajoutées aux unités, les dizaines aux dizaines, et les centaines aux centaines. C'est pourquoi les sommes écrites s'alignent par valeur de position, avec les chiffres dans les colonnes correspondantes. Le chiffre transporte sa valeur avec lui, de sorte qu'une colonne ne change jamais ce qu'elle compte par elle-même.",
          "Aligner les colonnes n'est pas une question de propreté. C'est la règle qui fait que la réponse décrit une quantité réelle. Si un chiffre des unités est ajouté à un chiffre des dizaines, la somme joint des quantités différentes. Additionner 52 et 31 signifie cinq dizaines plus trois dizaines et deux unités plus une unité, donnant huit dizaines et trois unités."
        ],
        "keyTerms": [
          "valeur de position",
          "colonne",
          "chiffre"
        ],
        "question": "Pourquoi 47 + 25 doit-il être écrit avec les chiffres des unités l'un sous l'autre ?",
        "choices": [
          {
            "text": "Pour que les unités soient ajoutées aux unités et les dizaines aux dizaines",
            "correct": true,
            "why": "Chaque colonne contient une valeur de position, donc les colonnes correspondantes ajoutent des comptes de même taille."
          },
          {
            "text": "Uniquement pour garder la page propre",
            "correct": false,
            "why": "L'alignement n'est pas une décoration. Des colonnes mal alignées ajoutent des chiffres de valeurs de position différentes ensemble."
          },
          {
            "text": "Parce que le plus grand nombre doit être en haut",
            "correct": false,
            "why": "Quel que soit l'ordre, le total est le même. L'important est que les colonnes de valeur de position soient alignées."
          },
          {
            "text": "Parce que la retenue nécessite une ligne vide au-dessus",
            "correct": false,
            "why": "La retenue marque un échange à l'intérieur des colonnes. Elle ne décide pas de la façon dont les chiffres sont alignés."
          }
        ],
        "why": "Les colonnes sont des comptes de même taille, les chiffres doivent donc être placés sous des chiffres ayant la même valeur de position.",
        "rule": "Seules des quantités de même valeur de position peuvent être additionnées, donc alignez les colonnes avant d'additionner.",
        "formula": {
          "notation": "47 + 25\n= (4 dizaines + 7 unités) + (2 dizaines + 5 unités)\n= 6 dizaines + 12 unités\n= 72",
          "meaning": "Aligner les dizaines avec les dizaines et les unités avec les unités fait de chaque colonne un compte d'une seule taille. Douze unités sont ensuite échangées contre une dizaine et deux unités.",
          "example": "53 + 24 ajoute 50 + 20 = 70 et 3 + 4 = 7 pour obtenir 77. Aucun échange n'est nécessaire car le total des unités est inférieur à dix."
        },
        "quickGo": {
          "prompt": "Combien font 52 + 31 ?",
          "choices": [
            {
              "text": "83",
              "correct": true,
              "why": "5 dizaines + 3 dizaines = 8 dizaines et 2 unités + 1 unité = 3 unités, donnant 83."
            },
            {
              "text": "82",
              "correct": false,
              "why": "Les dizaines sont justes mais les unités sont fausses : 2 + 1 = 3, pas 2."
            },
            {
              "text": "93",
              "correct": false,
              "why": "Ceci contient une dizaine supplémentaire. Cinq dizaines plus trois dizaines font huit dizaines, donnant 83."
            },
            {
              "text": "73",
              "correct": false,
              "why": "Ceci utilise 50 + 20 pour les dizaines au lieu de 50 + 30. Le total des dizaines est 80, donnant 83."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La retenue est un échange, pas une astuce",
      "paragraphs": [
        "Maintenant, calculez 47 plus 25. Dans la colonne des unités, 7 et 5 donnent 12. Douze unités isolées ne resteront pas dans une seule colonne. Dix d'entre elles sont échangées contre une dizaine dans la colonne suivante. Cela laisse 2 unités dans leur propre colonne. Un petit 1 écrit au-dessus de la colonne des dizaines enregistre l'échange. Il marque une dizaine arrivée de la droite.",
        "Parce qu'il s'agit d'un échange, la quantité reste la même. Seule la forme écrite change. Dix unités plus les deux restantes égalent une dizaine et deux unités. Un élève qui voit cela peut effectuer une retenue dans n'importe quelle colonne avec confiance. Il peut aussi expliquer pourquoi un total de colonne inférieur à dix ne nécessite aucune retenue. Il n'y a tout simplement rien à échanger encore. L'idée fonctionne aussi pour les colonnes des centaines et des milliers.",
        "La retenue est facile à oublier une fois les dizaines ajoutées. Un élève qui écrit le petit 1 mais l'ignore perd exactement dix. La méthode semble toujours finie, c'est pourquoi l'erreur se cache. Ajoutez toujours la dizaine de la retenue dans la colonne des dizaines. Ensuite, vérifiez la réponse par une estimation approximative. Une estimation ne peut pas prouver un total, mais elle peut détecter immédiatement une dizaine manquante."
      ],
      "taught": {
        "paragraphs": [
          "Dans une colonne qui atteint dix ou plus, on fait un échange : dix unités contre une unité dans la colonne suivante à gauche. Dans 47 + 25, les unités s'additionnent à 12. Douze unités font une dizaine et deux unités, donc écrivez 2 dans la colonne des unités et portez la dizaine dans la colonne des dizaines. La quantité n'a pas changé ; seule sa forme écrite a changé.",
          "La retenue doit ensuite être ajoutée avec les autres dizaines. L'omettre fait perdre exactement dix alors que le travail semble toujours fini. Une estimation rapide détecte ce genre d'erreur : 47 + 25 vaut environ 50 + 30 = 80, donc 72 a la bonne taille alors qu'une réponse avec une dizaine manquante ne l'a pas."
        ],
        "keyTerms": [
          "retenue",
          "échange",
          "estimation"
        ],
        "question": "Lorsque 7 + 5 unités font 12 dans la colonne des unités, que faites-vous ?",
        "choices": [
          {
            "text": "Écrire 2 unités et porter 1 dizaine",
            "correct": true,
            "why": "Dix des douze unités sont échangées contre une dizaine, laissant deux unités dans la colonne des unités."
          },
          {
            "text": "Écrire 12 dans la colonne des unités",
            "correct": false,
            "why": "Une colonne contient un seul chiffre. Écrire 12 là affirmerait douze unités et aucune dizaine."
          },
          {
            "text": "Écrire 1 unité et porter 2 dizaines",
            "correct": false,
            "why": "L'échange est de dix unités pour une dizaine, non d'une unité pour deux dizaines. Douze unités font une dizaine et deux unités."
          },
          {
            "text": "Porter les 12 unités dans la colonne des dizaines",
            "correct": false,
            "why": "Seul le groupe complet de dix est échangé. Deux unités restent dans la colonne des unités."
          }
        ],
        "why": "Dix unités font une dizaine, donc douze unités valent deux unités plus une dizaine portée.",
        "rule": "Lorsqu'une colonne atteint dix ou plus, gardez le chiffre des unités là et portez chaque groupe de dix dans la colonne suivante à gauche.",
        "formula": {
          "notation": "47 + 25 :\nunités : 7 + 5 = 12 = 1 dizaine + 2 unités\nécrire 2, porter 1 dizaine\ndizaines : 4 + 2 + 1 = 7\n47 + 25 = 72",
          "meaning": "L'échange de dix unités contre une dizaine garde le total inchangé. La dizaine portée rejoint la colonne des dizaines.",
          "example": "Pour 68 + 27, les unités font 15 : écrivez 5 et portez 1 dizaine. Puis 6 + 2 + 1 = 9 dizaines, donnant 95."
        },
        "quickGo": {
          "prompt": "Calculez 58 + 36.",
          "choices": [
            {
              "text": "94",
              "correct": true,
              "why": "8 + 6 = 14, donc écrivez 4 et portez 1 dizaine. Puis 5 + 3 + 1 = 9 dizaines, donnant 94."
            },
            {
              "text": "84",
              "correct": false,
              "why": "Ceci oublie la dizaine portée. Les dizaines sont 5 + 3 + 1 = 9, pas 8."
            },
            {
              "text": "814",
              "correct": false,
              "why": "Ceci écrit les deux totaux de colonne côte à côte sans échanger la dizaine."
            },
            {
              "text": "96",
              "correct": false,
              "why": "Vérifiez les unités : 8 + 6 = 14, donc le chiffre des unités est 4, pas 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "L'ordre ne change pas le total, et c'est utile",
      "paragraphs": [
        "Réunir les deux tas dans l'ordre inverse donne la même collection. L'addition est donc commutative. Quarante-sept plus vingt-cinq et vingt-cinq plus quarante-sept font tous deux soixante-douze. Grouper trois nombres d'une manière différente laisse aussi le total intact. Cette propriété est appelée associative. Une longue liste peut donc être additionnée dans l'ordre qui semble le plus facile.",
        "Cette liberté est un outil, pas seulement une règle à citer. Deux cent trois plus cent quatre-vingt-dix-huit est maladroit en colonnes. Vu autrement, c'est deux cents plus deux cent un. Cela donne quatre cent un en une seule étape. Repérer un nombre proche d'un nombre rond est payant. Ajustez-le, puis ajoutez les parties rondes.",
        "L'estimation travaille cette même liberté à l'envers. Arrondissez chaque nombre, additionnez la paire arrondie, puis jugez votre réponse écrite par rapport à celle-ci. Un total de colonne éloigné de l'estimation cache une erreur. Ce raccourci suppose que les nombres arrondis restent proches des originaux. Quand c'est le cas, une réponse fausse est difficile à manquer. C'est un test approximatif, pas une preuve. Travaillez à nouveau les colonnes avant de vous fier au chiffre."
      ],
      "taught": {
        "paragraphs": [
          "L'addition est commutative : 47 + 25 et 25 + 47 donnent le même total. Elle est aussi associative, ce qui signifie que grouper trois nombres différemment laisse le total intact. Ces propriétés vous permettent de réorganiser une somme dans un ordre plus facile sans changer la réponse.",
          "Une stratégie utile consiste à ajuster les nombres proches d'une valeur ronde. Remplacez 198 par 200 − 2 et 203 par 200 + 3, ajoutez les parties rondes, puis combinez les petits ajustements. Une estimation fonctionne de la même manière : arrondissez d'abord, additionnez, et utilisez le résultat pour juger la taille de la réponse exacte."
        ],
        "keyTerms": [
          "commutative",
          "associative",
          "estimation"
        ],
        "question": "Quel calcul ajusté résout 198 + 203 le plus facilement ?",
        "choices": [
          {
            "text": "(200 − 2) + (200 + 3)",
            "correct": true,
            "why": "Les deux nombres sont proches de 200, donc l'ajustement ne nécessite que −2 + 3 = 1."
          },
          {
            "text": "(190 − 2) + (200 + 3)",
            "correct": false,
            "why": "190 n'est pas aussi proche de 198 que 200, donc l'ajustement est plus grand et plus difficile."
          },
          {
            "text": "(200 − 2) + (200 − 3)",
            "correct": false,
            "why": "203 est 3 de plus que 200, pas 3 de moins, donc le signe de l'ajustement est faux."
          },
          {
            "text": "400 + 2 + 3",
            "correct": false,
            "why": "Ceci ajoute les ajustements sans garder le −2. Le total serait supérieur de cinq."
          }
        ],
        "why": "Arrondir chaque nombre à 200 laisse des ajustements faciles à combiner de tête.",
        "rule": "L'addition peut être réordonnée ou regroupée sans changer le total, et les nombres proches d'une valeur ronde peuvent être ajustés avant d'additionner.",
        "formula": {
          "notation": "198 + 203\n= (200 − 2) + (200 + 3)\n= 400 + 1\n= 401\n47 + 25 = 25 + 47 = 72",
          "meaning": "Les propriétés commutative et associative permettent un regroupement plus simple. Ajuster près d'un nombre rond garde l'arithmétique petite.",
          "example": "Pour 203 + 198, les ajustements +3 et −2 se combinent en +1, donc 400 + 1 = 401."
        },
        "quickGo": {
          "prompt": "Calculez 297 + 305 en ajustant à 300.",
          "choices": [
            {
              "text": "602",
              "correct": true,
              "why": "297 = 300 − 3 et 305 = 300 + 5. Puis 600 − 3 + 5 = 602."
            },
            {
              "text": "592",
              "correct": false,
              "why": "Ceci soustrait les deux ajustements. Le second nombre est 5 au-dessus de 300, donc son ajustement est +5."
            },
            {
              "text": "612",
              "correct": false,
              "why": "Ceci ajoute les deux ajustements comme positifs. Le premier nombre est 3 en dessous de 300, donc son ajustement est −3."
            },
            {
              "text": "605",
              "correct": false,
              "why": "Ceci garde le +5 mais oublie l'ajustement de −3."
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
      "body": "La somme écrite montre quarante-sept plus vingt-cinq. Les unités s'additionnent à douze, donc deux unités restent et une dizaine est portée dans la colonne des dizaines.",
      "notation": "47 + 25 = 72",
      "caption": "Sept unités et cinq unités font douze unités. Deux unités restent dans la colonne des unités. Une dizaine est portée dans la colonne des dizaines. Les colonnes gardent les natures séparées, donc les dizaines ne se mélangent jamais avec les unités."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Quatre dizaines et sept unités plus deux dizaines et cinq unités font sept dizaines et deux unités. L'image montre dix unités s'échangeant contre une tige, donc le total reste le même.",
      "notation": "4 dizaines + 7 unités  +  2 dizaines + 5 unités  =  7 dizaines + 2 unités",
      "caption": "Dix cubes unités deviennent une tige, donc l'image est un échange. Le un porté appartient à la colonne des dizaines. C'est une dizaine, pas une unité seule, donc elle rejoint les autres dizaines."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "La droite numérique ajoute vingt-cinq en deux sauts : d'abord quarante-sept plus vingt fait soixante-sept, puis plus cinq fait soixante-douze. Les sauts montrent l'addition comme un mouvement sur la droite.",
      "notation": "47 → 67 → 72",
      "caption": "Quarante-sept plus vingt font soixante-sept. Puis cinq de plus font soixante-douze. Les sauts sur la droite montrent l'addition comme un mouvement et comme une méthode mentale écrite."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Calculez 68 plus 27 en utilisant une méthode écrite.",
      "steps": [
        {
          "move": "Écrivez les nombres l'un au-dessus de l'autre, avec les unités sous les unités.",
          "why": "La méthode n'additionne le semblable avec le semblable que si les colonnes sont alignées. Aligner par colonne transforme deux nombres en deux collections de mêmes natures."
        },
        {
          "move": "Additionnez les unités : 8 et 7 font 15, donc écrivez 5 et portez une dizaine.",
          "why": "Quinze unités font une dizaine et cinq unités. Seul cinq peut rester dans la colonne des unités. La dizaine est échangée dans la colonne où les dizaines sont comptées."
        },
        {
          "move": "Additionnez les dizaines, y compris la dizaine portée : 6, 2 et 1 font 9.",
          "why": "La dizaine portée est une dizaine, donc elle appartient avec les autres dizaines. L'oublier est l'erreur la plus courante. Elle fait perdre dix à la réponse."
        },
        {
          "move": "Lisez le total comme 95, et vérifiez-le par une estimation approximative.",
          "why": "Soixante-dix plus trente fait environ cent, donc quatre-vingt-quinze a la bonne taille. Une estimation ne peut pas prouver la réponse. Elle peut rejeter une réponse totalement fausse."
        }
      ],
      "answer": "95"
    },
    {
      "id": "w2",
      "prompt": "Calculez 198 plus 203 sans méthode écrite en colonne.",
      "steps": [
        {
          "move": "Remarquez que les deux nombres sont proches d'un nombre rond.",
          "why": "Un nombre à deux unités de deux cents est facile à ajuster de tête. Le travail en colonne serait plus lent. Choisir la méthode fait partie de la réalisation de la somme."
        },
        {
          "move": "Écrivez 198 comme 200 moins 2, et 203 comme 200 plus 3.",
          "why": "Les deux formes décrivent les mêmes quantités. Cette façon met les parties rondes ensemble. Il ne reste qu'un petit ajustement."
        },
        {
          "move": "Ajoutez 200 et 200 pour obtenir 400, puis enlevez 2 et ajoutez 3, donnant 401.",
          "why": "Les ajustements sont opposés, donc ils s'annulent partiellement. Faites-les après les parties rondes. L'arithmétique reste assez petite pour être fiable."
        }
      ],
      "answer": "401"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Additionner chaque colonne et écrire le total entier à deux chiffres dans cette colonne. Donc 47 plus 25 devient 612.",
      "whyItFails": "Écrire 12 dans la colonne des unités met une dizaine là où les unités sont comptées. La réponse affirme alors douze unités et aucune dizaine. Le total 612 est une quantité différente, pas juste mal rangée. Chaque colonne contient un chiffre. Le reste doit être échangé.",
      "correction": "Lorsqu'une colonne atteint dix ou plus, gardez un chiffre là. Échangez chaque dizaine contre une dans la colonne suivante à gauche. Douze unités deviennent deux unités et une dizaine. La dizaine est ajoutée avec les dizaines.",
      "contrast": {
        "wrong": "47 + 25 = 612, avec 12 écrit dans la colonne des unités",
        "right": "47 + 25 = 72, avec 12 unités échangées contre une dizaine et deux unités"
      }
    },
    {
      "id": "m2",
      "belief": "La dizaine portée est séparée des autres dizaines. Elle peut être écrite à côté de la réponse au lieu d'être ajoutée.",
      "whyItFails": "La retenue est une dizaine qui a rejoint la colonne des dizaines. Elle fait donc partie du total de cette colonne. L'enregistrer séparément la perd de la somme. 68 plus 27 lirait 85 plutôt que 95. La dizaine manquante est exactement le groupe échangé.",
      "correction": "Ajoutez la dizaine portée dans la même étape que les autres dizaines. Le petit chiffre au-dessus de la colonne est un rappel. Ce n'est pas un endroit pour laisser la dizaine.",
      "contrast": {
        "wrong": "68 + 27 = 85, avec le un porté noté mais non ajouté",
        "right": "68 + 27 = 95, avec 6 et 2 et le 1 porté faisant 9 dizaines"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Calculez 36 plus 48.",
      "hint": "Commencez par la colonne des unités, puis décidez si quelque chose doit être échangé.",
      "answer": "84, parce que 6 et 8 font 14, donnant 4 unités et une dizaine portée",
      "feedback": {
        "correct": "L'échange a été fait avant que les dizaines soient ajoutées. C'est l'ordre qui fonctionne.",
        "incorrect": "Vérifiez les unités : 6 plus 8 fait 14. Donc 4 reste et une dizaine est portée dans la colonne des dizaines."
      }
    },
    {
      "id": "p2",
      "prompt": "Estimez 397 plus 205. Dites si 6 020 est plausible.",
      "hint": "Arrondissez les deux nombres à la centaine la plus proche avant de décider.",
      "answer": "Environ 600, donc 6 020 est dix fois trop grand",
      "feedback": {
        "correct": "Une estimation suffit pour rejeter une réponse de la mauvaise taille.",
        "incorrect": "Quatre cents plus deux cents font six cents. Ce n'est pas six mille."
      }
    },
    {
      "id": "p3",
      "prompt": "Calculez 199 plus 201 en ajustant un nombre rond.",
      "hint": "Un nombre est un en dessous de deux cents et l'autre est un au-dessus.",
      "answer": "400, parce que les deux ajustements s'annulent",
      "feedback": {
        "correct": "Les ajustements se sont annulés, donc le total rond est resté exact.",
        "incorrect": "Essayez 200 plus 200, puis enlevez un et ajoutez un. Le total est inchangé."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Calculez 76 plus 48.",
      "modelAnswer": "124",
      "marking": [
        "Additionne les unités (6 + 8 = 14) et échange dix d'entre elles contre une dizaine.",
        "Ajoute la dizaine portée avec les autres dizaines, donnant douze dizaines et donc cent vingt-quatre."
      ],
      "check": {
        "accepted": [
          "124"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un élève calcule 47 plus 25 et écrit 612 comme réponse. Expliquez ce qu'il a fait et la réponse correcte. Dites pourquoi la retenue existe.",
      "modelAnswer": "Il a additionné chaque colonne et écrit le total entier dans la colonne, donc douze unités ont été écrites comme 12 dans une colonne qui ne peut contenir qu'un seul chiffre. Douze unités font une dizaine et deux unités, donc le deux reste dans la colonne des unités et la dizaine est échangée dans la colonne des dizaines, où elle est ajoutée à 4 et 2 pour donner 7 dizaines. La réponse est 72, et la retenue est l'enregistrement de cet échange.",
      "marking": [
        "Identifie que le total de la colonne des unités a été écrit comme deux chiffres dans une seule colonne.",
        "Explique l'échange de dix unités contre une dizaine, plutôt que de décrire une règle à mémoriser.",
        "Donne 72 et montre la dizaine portée ajoutée à la colonne des dizaines."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Calculez 198 plus 205 en ajustant un nombre rond. Montrez l'ajustement et dites pourquoi le total est inchangé.",
      "modelAnswer": "200 plus 205 fait 405. Mais 198 est 2 de moins que 200, donc le vrai total est 2 de moins : 403. L'ajustement est légitime car déplacer 2 d'un nombre à l'autre, ou soustraire les 2 supplémentaires après l'arrondi, ne change pas la quantité combinée.",
      "marking": [
        "Utilise un nombre rond comme 200 plutôt qu'une somme en colonne.",
        "Tient compte de l'ajustement dans la bonne direction : 405 moins 2, pas 405 plus 2.",
        "Donne 403 et explique pourquoi le total est inchangé."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Un élève dit que 397 plus 205 fait 5 092. Utilisez une estimation pour montrer pourquoi 5 092 est impossible. Puis donnez le total correct.",
      "modelAnswer": "397 est environ 400 et 205 est environ 200, donc le total est environ 600. 5 092 est plus de huit fois cette estimation et ne peut pas venir de l'addition de deux nombres de ces tailles. Le total correct est 602.",
      "marking": [
        "Estime les deux nombres à la centaine la plus proche.",
        "Compare l'estimation d'environ 600 avec 5 092 et rejette la réponse car la taille est fausse.",
        "Donne 602, cohérent avec l'estimation."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Les trois collections d'un club contiennent 198, 205 et 197 badges. Calculez le total sans écrire de somme en colonne. Expliquez l'ajustement que vous avez fait.",
      "whyItTransfers": "Les nombres sont choisis de sorte que trois quantités se situent de part et d'autre d'un nombre rond, et l'élève doit décider d'une méthode avant de calculer. Reconnaître quand ne pas utiliser la méthode écrite est la compétence testée.",
      "answer": "600 badges. Arrondissez les deux quantités extrêmes à 200 : 200 + 205 + 200 = 605. Mais 198 est 2 en dessous de 200 et 197 est 3 en dessous de 200, donc le total est 2 + 3 = 5 trop élevé. Soustrayez 5 : 605 - 5 = 600.",
      "marking": [
        "Utilise un nombre rond et ajuste, plutôt que d'additionner chiffre par chiffre.",
        "Tient compte de chaque ajustement effectué, dans la bonne direction.",
        "Donne 600 avec le raisonnement suffisamment visible pour être vérifié."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Calculez 58 plus 36.",
      "answer": "94, parce que 8 et 6 font 14 et la dizaine portée fait 9 dizaines.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Combien font 199 plus 205 ?",
      "answer": "404, parce que 200 plus 205 fait 405 et enlever un laisse 404.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Calculez 276 plus 158, et dites quelles colonnes ont nécessité un échange.",
      "answer": "434. Les unités font quatorze, donc dix unités deviennent une dizaine ; les dizaines font alors treize, donc dix dizaines deviennent une centaine. La colonne des centaines contient la nouvelle centaine.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Pouvez-vous expliquer pourquoi les chiffres doivent être alignés par valeur de position avant d'additionner ?",
    "Pouvez-vous porter une dizaine comme un échange et montrer où elle va ?",
    "Pouvez-vous utiliser un ordre facile ou un ajustement sur un nombre rond pour additionner mentalement ?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Une somme écrite est annoncée colonne par colonne, avec le chiffre porté nommé comme faisant partie de la colonne des dizaines plutôt que comme un nombre séparé."
    },
    {
      "need": "dyslexia",
      "alternative": "Les colonnes sont tracées et étiquetées (centaines, dizaines, unités), et le chiffre porté est placé dans une case marquée au-dessus de sa colonne au lieu de flotter."
    },
    {
      "need": "motor",
      "alternative": "L'échange peut être enregistré en sélectionnant un bouton de retenue plutôt qu'en écrivant un petit chiffre au-dessus de la colonne."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Écrit pour OpenMind.",
      "reproduction": "none",
      "note": "Toutes les explications, exemples, exercices et évaluations de cette leçon sont originaux et appartiennent à OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Périmètre cité par rapport au contenu disciplinaire GCSE de mathématiques pour le nombre.",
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

export const FRENCH_TITLE = "Addition";
