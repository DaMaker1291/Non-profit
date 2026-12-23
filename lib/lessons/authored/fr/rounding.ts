import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (fr). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const FRENCH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "rounding",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Mathématiques GCSE, nombres : arrondis, estimations et approximations",
    "level": "Cycle 3 au Cycle 4",
    "note": "Objectif formulé selon le contenu des programmes publiés ; aucun texte de spécification n'est reproduit."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Arrondir un nombre entier à la dizaine, à la centaine ou au millier le plus proche, et un nombre décimal à un nombre donné de décimales.",
      "evidence": "L'apprenant arrondit 47 à 50 et 43 à 40, arrondit 396 à 400 à la centaine près, et arrondit 0,649 à 0,65 à deux décimales près, en nommant à chaque fois la colonne qui a permis de trancher."
    },
    {
      "statement": "Choisir une précision qui rend une estimation utile pour la question posée.",
      "evidence": "À la question de savoir si 198 multiplié par 41 pourrait valoir 81 180, l'apprenant estime avec 200 et 40 pour obtenir 8 000 et rejette le résultat sur sa magnitude plutôt que par un nouveau calcul."
    },
    {
      "statement": "Expliquer pourquoi l'arrondi peut modifier la valeur d'un calcul ultérieur aussi bien que celle d'un nombre isolé.",
      "evidence": "L'apprenant indique que l'arrondi des deux facteurs avant la multiplication peut éloigner l'estimation du produit exact, de sorte qu'une estimation permet de vérifier l'ordre de grandeur mais ne remplace pas le calcul."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Dans 4 782, dans quelle colonne se trouve le 7 et quelle est sa valeur ?",
        "answer": "La colonne des centaines, le 7 vaut donc sept cents.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Quelle colonne a le plus de valeur, les dizaines ou les centaines ?",
        "answer": "Les centaines, car chaque colonne vaut dix fois celle située à sa droite.",
        "targets": [
          "place-value"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Un stade annonce environ quarante-huit mille personnes. Les tourniquets en ont compté 47 832. Personne ne ment et personne n'a gagné 168 personnes. Le nombre exact a été remplacé par un nombre rond proche, d'une magnitude choisie pour l'annonce.",
    "why": "L'arrondi remplace un nombre par le nombre le plus proche selon une précision choisie. La précision correspond à la valeur positionnelle à laquelle on arrondit, elle est donc fixée avant la lecture des chiffres. Un chiffre situé à droite de cette position indique la distance, et le cas exact du milieu fait l'objet d'une convention sur laquelle il faut s'entendre."
  },
  "explanation": [
    {
      "heading": "La position choisie pour l'arrondi détermine quel chiffre indique la distance",
      "paragraphs": [
        "Arrondir à la dizaine près signifie que le résultat doit être un multiple de dix. Le chiffre des unités disparaît donc. Le nombre se situe entre les deux dizaines qui l'encadrent. Quarante-trois est à trois de quarante et à sept de cinquante. Quarante est la plus proche, donc 43 devient 40. Le chiffre des unités, 3, est inférieur au milieu qui est 5.",
        "Le raisonnement se répète pour chaque précision. Arrondir à la centaine près conserve la colonne des centaines et efface le reste. Le chiffre des dizaines indique alors la distance du nombre par rapport à chaque centaine voisine. Arrondir à deux décimales conserve les centièmes et efface les colonnes suivantes. La troisième décimale mesure alors la distance. Un seul chiffre détermine le résultat. Tous les chiffres situés en dessous sont éliminés sans être lus.",
        "La règle familière « cinq ou plus arrondit à l'unité supérieure » repose sur une hypothèse. Elle suppose que le nombre est exactement à mi-chemin lorsque le chiffre décisif est 5. Cinquante-cinq se situe à égale distance de cinquante et de soixante. La règle suppose que l'on arrondit vers le haut en cas d'égalité. Regardez également ce qui suit le chiffre décisif. Avec 4 749, le chiffre décisif est 4, donc la réponse est 4 700. Avec 4 751, le chiffre décisif est 5, donc la réponse est 4 800.",
        "Le choix de la précision intervient avant la lecture de tout chiffre. La question détermine quelle précision est utile. L'affluence dans un stade peut être arrondie au millier près. Un relevé bancaire nécessite le centime exact. Une fois la précision choisie, un seul chiffre indique la distance. C'est ainsi que la précision contrôle le résultat."
      ],
      "taught": {
        "paragraphs": [
          "La précision est la valeur positionnelle à laquelle on arrondit. Arrondir 4,782 à la centaine près signifie que le résultat doit être un multiple de 100, de sorte que la colonne des centaines est la dernière colonne conservée. Le nombre se situe entre 4,700 et 4,800. Pour arrondir au plus près, seul le chiffre situé immédiatement à droite de la précision détermine quel voisin est le plus proche : ici, le chiffre des dizaines est 8.",
          "Un chiffre déterminant de 5 ou plus arrondit le chiffre conservé vers le haut ; de 0 à 4, il le laisse tel quel. Tous les chiffres plus à droite sont éliminés sans affecter le choix. Cela fonctionne à toutes les précisions : pour deux décimales, on lit la troisième décimale ; pour la dizaine près, on lit le chiffre des unités."
        ],
        "keyTerms": [
          "précision",
          "au plus près",
          "valeur positionnelle"
        ],
        "question": "Arrondir 4,782 à la centaine près.",
        "choices": [
          {
            "text": "4,800",
            "correct": true,
            "why": "Le chiffre des centaines est 7 et le chiffre des dizaines est 8. Puisque 8 est supérieur ou égal à 5, on arrondit vers le haut à 4,800."
          },
          {
            "text": "4,700",
            "correct": false,
            "why": "Ceci lit le mauvais chiffre. C'est le chiffre des dizaines 8 qui décide, et non le chiffre des unités 2."
          },
          {
            "text": "5,000",
            "correct": false,
            "why": "Ceci arrondit au millier près, et non à la centaine près. Le chiffre des dizaines 8 arrondit seulement les centaines vers le haut."
          },
          {
            "text": "4,780",
            "correct": false,
            "why": "Ceci arrondit à la dizaine près. À la centaine près, le résultat se termine par deux zéros."
          }
        ],
        "why": "Le chiffre des dizaines se trouve immédiatement à droite de la position des centaines, et 8 arrondit le chiffre des centaines vers le haut.",
        "rule": "Nommez la colonne à laquelle vous arrondissez, lisez le chiffre unique situé à sa droite, et arrondissez vers le haut lorsque ce chiffre est 5 ou plus.",
        "formula": {
          "notation": "4,782 à la centaine près :\nconserver les centaines : 7, lire le chiffre suivant : 8\n8 ≥ 5 → arrondir vers le haut\n4,782 → 4,800\n4,749 à la centaine près → 4,700",
          "meaning": "La précision nomme la dernière colonne conservée. Le chiffre suivant mesure quelle valeur voisine est la plus proche.",
          "example": "4,782 est à une distance de 18 de 4,800 et de 82 de 4,700, donc 4,800 est le plus proche. Le chiffre des dizaines 8 est le reflet de cette distance."
        },
        "quickGo": {
          "prompt": "Arrondir 3,951 à la centaine près.",
          "choices": [
            {
              "text": "4,000",
              "correct": true,
              "why": "Le chiffre des dizaines est 5, donc le chiffre des centaines 9 est arrondi vers le haut. Dix centaines font un millier, ce qui entraîne une retenue pour donner 4,000."
            },
            {
              "text": "3,900",
              "correct": false,
              "why": "Ceci ignore le chiffre des dizaines 5 et tronque. Puisque 5 arrondit vers le haut, le chiffre des centaines augmente."
            },
            {
              "text": "3,950",
              "correct": false,
              "why": "Ceci arrondit à la dizaine près, et non à la centaine près."
            },
            {
              "text": "3,000",
              "correct": false,
              "why": "Ceci arrondit vers le bas au millier près au lieu de monter à la colonne des centaines."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La moitié est un choix, il faut donc se mettre d'accord",
      "paragraphs": [
        "Certains nombres se situent exactement à mi-chemin entre deux candidats. Aucun candidat n'étant plus proche, un test de distance ne peut pas trancher. On adopte alors une règle conventionnelle. En mathématiques scolaires, un cas d'égalité est arrondi vers le haut. Quarante-cinq au dix près devient cinquante. De même, 0,65 à une décimale près devient 0,7. Il s'agit d'une convention plutôt que d'une propriété intrinsèque des nombres. D'autres conventions existent, et les calculatrices peuvent en utiliser une autre.",
        "Une situation d'égalité étant réglée par accord, toute réponse doit préciser la règle appliquée. Cela explique également pourquoi arrondir une liste avant d'additionner peut donner un total différent. Chaque décision d'arrondi dans les cas d'égalité décale le total cumulé dans un sens. De nombreux décalages dans la même direction deviennent visibles. Une réponse rigoureuse énonce la règle utilisée, permettant ainsi au lecteur de suivre le résultat."
      ],
      "taught": {
        "paragraphs": [
          "Un nombre situé exactement à mi-chemin entre deux candidats est à égale distance de chacun d'eux, de sorte que la distance seule ne suffit pas pour départager. 0,65 est à mi-chemin entre 0,6 et 0,7. En mathématiques scolaires, la convention est qu'un cas d'égalité est arrondi vers le haut, de sorte que 0,65 arrondi à une décimale devient 0,7. Quarante-cinq à la dizaine la plus proche devient 50.",
          "Il s'agit d'une convention et non d'une propriété intrinsèque des nombres, et d'autres systèmes utilisent parfois des règles d'arrondi différentes pour les cas d'égalité. Précisez la règle que vous avez utilisée. Arrondir une liste avant d'additionner peut également modifier le total, car chaque cas d'égalité pousse le total cumulé dans la direction convenue."
        ],
        "keyTerms": [
          "à mi-chemin",
          "convention",
          "égalité"
        ],
        "question": "Quel est le nombre 0,65 arrondi à une décimale selon la règle scolaire usuelle ?",
        "choices": [
          {
            "text": "0.7",
            "correct": true,
            "why": "0,65 est à mi-chemin entre 0,6 et 0,7, et la convention scolaire arrondit le cas d'égalité vers le haut."
          },
          {
            "text": "0.6",
            "correct": false,
            "why": "Cela arrondit le cas d'égalité vers le bas. La convention scolaire arrondit les cas à mi-chemin vers le haut."
          },
          {
            "text": "0.65",
            "correct": false,
            "why": "La question demande une décimale, il ne peut donc rester qu'un seul chiffre après la virgule."
          },
          {
            "text": "1.0",
            "correct": false,
            "why": "Ce n'est pas le plus proche de 0,65. C'est beaucoup plus éloigné que 0,6 ou 0,7."
          }
        ],
        "why": "Une valeur située à mi-chemin nécessite une règle pour les cas d'égalité, et la convention scolaire l'arrondit vers le haut.",
        "rule": "Un nombre situé exactement à mi-chemin entre deux valeurs arrondies est arrondi vers le haut selon la convention scolaire, et la règle utilisée doit être précisée.",
        "formula": {
          "notation": "0,65 est à mi-chemin entre 0,6 et 0,7\nconvention scolaire : l'égalité est arrondie vers le haut\n0,65 → 0,7\n45 à la dizaine la plus proche → 50\n2,34 → 2,3 ; 2,35 → 2,4",
          "meaning": "Lorsque les deux distances sont égales, la règle convenue pour les cas d'égalité tranche. Les cas d'égalité sont arrondis vers le haut par convention.",
          "example": "2,35 à une décimale est exactement à mi-chemin, il est donc arrondi vers le haut à 2,4. Le nombre 2,34 est inférieur au milieu, il reste donc 2,3."
        },
        "quickGo": {
          "prompt": "Quel est le nombre 3,45 arrondi à une décimale en arrondissant les cas d'égalité vers le haut ?",
          "choices": [
            {
              "text": "3.5",
              "correct": true,
              "why": "3,45 est à mi-chemin entre 3,4 et 3,5, la règle d'égalité l'arrondit donc vers le haut à 3,5."
            },
            {
              "text": "3.4",
              "correct": false,
              "why": "Cela arrondit le cas d'égalité vers le bas. Selon la convention scolaire, la valeur médiane est arrondie vers le haut."
            },
            {
              "text": "3.46",
              "correct": false,
              "why": "Celui-ci a deux décimales et non une, et n'est pas arrondi."
            },
            {
              "text": "4.0",
              "correct": false,
              "why": "Cela arrondit à l'unité la plus proche, et non à une décimale."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Les arrondis en cascade et l'estimation ne constituent pas le résultat exact",
      "paragraphs": [
        "Un chiffre arrondi peut provoquer la modification de tous les chiffres situés au-dessus de lui. Prenons 9,96 arrondi au dixième. Le chiffre des centièmes, 6, fait passer le nombre de dixièmes de neuf à dix. Une dizaine de dixièmes se reporte dans la colonne des unités. Le résultat est donc 10,0 et non 9,10. La retenue fonctionne exactement comme dans l'addition posée. C'est pourquoi un résultat peut comporter un chiffre supplémentaire.",
        "Une estimation obtenue à partir de valeurs arrondies donne seulement un ordre de grandeur. Elle ne remplace jamais la valeur exacte. Deux cents multiplié par quarante donne huit mille. Un résultat tel que 81 180 correspond au mauvais ordre de grandeur, ce qui indique qu'une erreur s'est produite quelque part. Pourtant, un résultat tel que 8 118 convient également à cet ordre de grandeur. Seul le calcul exact permet de départager ces valeurs. Une estimation peut rejeter un résultat, mais elle ne peut pas en confirmer un.",
        "La même vérification s'applique pour une différence ou un quotient. On arrondit les deux nombres à une valeur simple, puis on effectue le calcul mentalement. Un commerçant utilise cette méthode pour repérer immédiatement un montant de caisse erroné. N'oubliez pas que l'estimation indique seulement l'ordre de grandeur. Écrivez toujours le résultat exact comme réponse."
      ],
      "taught": {
        "paragraphs": [
          "L'arrondi d'un chiffre par excès peut entraîner une retenue dans la colonne située à sa gauche. Pour 9,96 arrondi au dixième, le chiffre des centièmes (6) arrondit le chiffre des dixièmes (9) à 10. Ces dix dixièmes constituent une retenue dans la colonne des unités, si bien que le résultat est 10,0 et non 9,10. Conservez le nombre de décimales demandé, car le zéro indique la précision requise.",
          "Une estimation remplace les nombres par des valeurs arrondies pour n'en donner que l'ordre de grandeur. Elle permet d'écarter un résultat dont l'ordre de grandeur est incorrect, mais ne peut pas confirmer les chiffres exacts. Pour 412 × 19, l'estimation 400 × 20 = 8 000 exclut 81 200, bien que 7 940 ait également le bon ordre de grandeur. Seul le calcul exact permet de départager des réponses plausibles."
        ],
        "keyTerms": [
          "retenue",
          "estimation"
        ],
        "question": "Quel est le résultat de 9,96 arrondi au dixième ?",
        "choices": [
          {
            "text": "10.0",
            "correct": true,
            "why": "Le chiffre des centièmes (6) arrondit les dixièmes (9) par excès. Cela ajoute une unité, de sorte que 9,96 devient 10,0."
          },
          {
            "text": "9.10",
            "correct": false,
            "why": "Une seule colonne de décimales ne peut contenir 10. Les dix dixièmes forment une retenue dans la colonne des unités pour donner 10,0."
          },
          {
            "text": "9.9",
            "correct": false,
            "why": "Il s'agit d'un arrondi par défaut. Le chiffre des centièmes est 6, ce qui est supérieur ou égal à 5, donc le chiffre des dixièmes doit être arrondi par excès."
          },
          {
            "text": "10.96",
            "correct": false,
            "why": "Ce nombre est arrondi à l'unité tout en conservant les anciens chiffres décimaux. Ne conserver qu'une seule décimale signifie ne garder que la colonne des dixièmes."
          }
        ],
        "why": "Dix dixièmes forment une retenue dans la colonne des unités, et la position des dixièmes est indiquée par 0 pour conserver une décimale.",
        "rule": "Lorsqu'un arrondi par excès transforme un chiffre en 10, reportez la retenue dans la colonne de gauche et conservez le zéro à la position arrondie.",
        "formula": {
          "notation": "9,96 au dixième près\nle chiffre des centièmes (6) arrondit 9 par excès\n9,9 + 0,1 = 10,0\nestimation : 412 × 19 ≈ 400 × 20 = 8 000",
          "meaning": "Le chiffre arrondi atteint dix et génère une retenue vers la gauche. L'estimation donne l'ordre de grandeur mais pas les chiffres exacts.",
          "example": "Le produit exact 412 × 19 est égal à 7 828, ce qui correspond à l'estimation de 8 000. Un résultat de 78 280 est dix fois trop grand et est rejeté."
        },
        "quickGo": {
          "prompt": "Une estimation donne 298 × 41 ≈ 300 × 40 = 12 000. Quel résultat est impossible ?",
          "choices": [
            {
              "text": "121,770",
              "correct": true,
              "why": "Ce résultat vaut environ dix fois 12 000, son ordre de grandeur est donc bien au-delà de ce que permet l'estimation."
            },
            {
              "text": "12,177",
              "correct": false,
              "why": "Ce nombre est proche de 12 000, il a donc un ordre de grandeur plausible. L'estimation ne peut pas l'écarter."
            },
            {
              "text": "11,800",
              "correct": false,
              "why": "Ce nombre est proche de 12 000 et présente le bon ordre de grandeur. Une estimation ne peut ni le confirmer ni le rejeter sur la seule base de sa taille."
            },
            {
              "text": "12,500",
              "correct": false,
              "why": "Ce nombre est légèrement supérieur à 12 000, ce qui constitue un ordre de grandeur plausible pour le produit."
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
      "body": "La liste montre 47 arrondi à 50, 396 arrondi à 400, et 0,649 arrondi à 0,65 à deux décimales près, chacun au rang nommé le plus proche.",
      "notation": "47 → 50 (au 10 près) · 396 → 400 (au 100 près) · 0,649 → 0,65 (à 2 décimales)",
      "caption": "La précision est choisie en premier. Elle décide quel chiffre mesure la distance aux deux valeurs les plus proches. Arrondir 47 au dizaine près et le chiffre des unités décide. Arrondir 0,649 à deux décimales et le troisième rang décide."
    },
    {
      "id": "r2",
      "kind": "maths.number-line",
      "body": "La droite graduée montre 47 entre 40 et 50. Il est plus près de 50, donc l'arrondi à la dizaine près donne 50.",
      "notation": "40 — 45 — 47 — 50",
      "caption": "Quarante-sept est à trois de cinquante et à sept de quarante. La dizaine la plus proche est cinquante, donc il s'arrondit par excès. Le repère médian à quarante-cinq est la limite que la règle du 5 nomme. Un nombre à gauche de ce repère s'arrondit par défaut à la place.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 40,
          "max": 50,
          "ticks": [
            {
              "value": 45,
              "label": "45 milieu"
            }
          ],
          "marks": [
            {
              "value": 40,
              "label": "40",
              "tone": "muted"
            },
            {
              "value": 47,
              "label": "47"
            },
            {
              "value": 50,
              "label": "50",
              "tone": "muted"
            }
          ]
        },
        "caption": "47 se situe à trois pas de 50 et à sept de 40, et le repère à 45 marque la limite médiane que la règle nomme. Parce que 47 se trouve à droite de cette limite, il s'arrondit par excès à 50, et non par défaut à 40 ; les distances à chaque extrémité font le choix."
      }
    },
    {
      "id": "r3",
      "kind": "maths.area-model",
      "body": "L'image montre 4 dizaines et 7 jetons isolés. Sept est plus proche d'une ligne complète de dix, donc l'arrondi à la dizaine près donne 5 dizaines.",
      "notation": "4 dizaines + 7 isolés → 5 dizaines",
      "caption": "Sept jetons isolés se trouvent plus près d'une ligne complète de dix. Ils sont plus loin d'une ligne vide. C'est le test de distance dessiné en image. Des jetons isolés de 5 ou plus complètent la ligne suivante, et 4 ou moins restent en arrière."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Arrondir 4 782 à la centaine près.",
      "steps": [
        {
          "move": "Nommer la colonne arrondie. C'est la colonne des centaines, où se trouve le 7.",
          "why": "La précision nomme la dernière colonne qui survit. Chaque colonne à sa droite est supprimée. Donc nommer les colonnes avant de décider."
        },
        {
          "move": "Lire le chiffre juste à sa droite. C'est le chiffre des dizaines, qui est 8.",
          "why": "Ce chiffre indique la distance aux deux centaines voisines. C'est le seul chiffre qui peut changer la réponse."
        },
        {
          "move": "Le 8 est supérieur ou égal à cinq, donc les centaines augmentent et le reste s'annule. La réponse est 4 800.",
          "why": "4 782 est à dix-huit de 4 800 et à quatre-vingt-dix-deux de 4 700. Le 8 indique que 4 800 est plus proche."
        }
      ],
      "answer": "4,800"
    },
    {
      "id": "w2",
      "prompt": "Arrondir 0,649 à deux décimales, et dire pourquoi la réponse a besoin d'une troisième position.",
      "steps": [
        {
          "move": "Conserver deux colonnes après la virgule. Le chiffre des centièmes est le dernier conservé.",
          "why": "Deux décimales signifient des dixièmes et des centièmes. Nommer la colonne survivante évite que l'arrondi n'atterrisse sur le mauvais chiffre."
        },
        {
          "move": "Lire la troisième décimale, qui est 9. C'est supérieur ou égal à cinq, donc les centièmes augmentent d'un.",
          "why": "Le 9 mesure la distance aux centièmes voisins. Le nombre est plus proche de 0,65 que de 0,64."
        },
        {
          "move": "Écrire 0,65, avec deux décimales et aucun chiffre supplémentaire.",
          "why": "Une troisième position revendiquerait une précision que l'arrondi vient de supprimer. La réponse donne seulement la précision demandée."
        }
      ],
      "answer": "0.65"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Le dernier chiffre du nombre décide s'il faut arrondir par excès.",
      "whyItFails": "Le dernier chiffre mesure seulement la distance pour la colonne à sa gauche. Arrondir 4 782 à la centaine près en lisant le 2 donne 4 700. C'est à quatre-vingt-dix-deux de distance. Le 4 800 n'est qu'à dix-huit de distance. Le chiffre qui compte se trouve juste à droite de la précision. Le chiffre de fin ne l'est jamais.",
      "correction": "Nommer d'abord la colonne à arrondir. Puis lire le seul chiffre à sa droite. Chaque chiffre plus à droite est supprimé sans être examiné. Aucun d'eux ne peut changer quel voisin est le plus proche.",
      "contrast": {
        "wrong": "4 782 à la centaine près vaut 4 700, décidé par le 2 final",
        "right": "4 782 à la centaine près vaut 4 800, décidé par le 8 dans la colonne des dizaines"
      }
    },
    {
      "id": "m2",
      "belief": "Une estimation proche de votre réponse prouve que la réponse est exacte.",
      "whyItFails": "L'arrondi modifie les nombres avant le calcul. Une estimation indique donc une taille, pas une vérification de chiffres. Deux cents fois quarante font huit mille. À la fois 8 118 et 7 940 correspondent à cette taille, et au plus un est le produit. Une estimation peut rejeter une mauvaise taille. Elle ne peut pas confirmer une bonne.",
      "correction": "Utiliser l'estimation pour rejeter les réponses de mauvaise taille. Ensuite, effectuer le calcul exact. Le vérifier d'une autre manière, par une seconde méthode ou en faisant un calcul inverse. L'accord sur la taille est nécessaire, et il ne suffit pas.",
      "contrast": {
        "wrong": "198 × 41 ≈ 8 000, donc 8 118 doit être correct",
        "right": "198 × 41 ≈ 8 000, ce qui élimine 81 180 mais laisse les chiffres au calcul exact"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Arrondir 3 951 à la centaine près.",
      "hint": "Trouver d'abord le chiffre des centaines. Puis lire uniquement le chiffre à sa droite.",
      "answer": "4 000, car le chiffre des dizaines 5 arrondit les centaines par excès et la retenue atteint les milliers",
      "feedback": {
        "correct": "Vous avez suivi la retenue. C'est là que ce genre de question échoue généralement.",
        "incorrect": "Le chiffre des centaines est 9. L'arrondir par excès fait dix centaines, ce qui se reporte dans les milliers."
      }
    },
    {
      "id": "p2",
      "prompt": "Arrondir 6,487 à deux décimales.",
      "hint": "Nommer la colonne qui survit. Puis lire le chiffre juste après.",
      "answer": "6,49, car la troisième décimale est 7",
      "feedback": {
        "correct": "Deux positions sont conservées, et la troisième a décidé de la réponse.",
        "incorrect": "Le chiffre des centièmes est 8 et le chiffre suivant est 7. Les centièmes augmentent donc à 9."
      }
    },
    {
      "id": "p3",
      "prompt": "Estimer 397 × 21. Dire si 8 337 est plausible.",
      "hint": "Arrondir 397 à 400 et 21 à 20. Multiplier ceux-ci à la place.",
      "answer": "Environ 8 000, donc 8 337 est plausible mais l'estimation ne peut pas le confirmer",
      "feedback": {
        "correct": "Vous avez utilisé l'estimation pour ce qu'elle peut faire, et rien de plus.",
        "incorrect": "Quatre cents fois vingt font huit mille. Une réponse proche de huit mille est plausible, et elle n'est pas prouvée."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Arrondir 0,649 à deux chiffres après la virgule.",
      "modelAnswer": "0.65",
      "marking": [
        "Conserve exactement deux chiffres après la virgule dans la réponse.",
        "Arrondit les centièmes vers le haut car le troisième chiffre après la virgule est 9.",
        "Rejette 0,650 comme réponse à trois chiffres après la virgule, bien qu'il ait la même valeur que 0,65, car il ne montre pas la précision demandée."
      ],
      "check": {
        "accepted": [
          "0.65",
          ".65"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un élève arrondit 4 782 à la centaine près et écrit 4 700, en expliquant que le dernier chiffre est un 2 donc le nombre est arrondi à l'inférieur. Expliquer ce qui n'a pas fonctionné.",
      "modelAnswer": "Il a regardé le dernier chiffre plutôt que le chiffre situé immédiatement à droite de la colonne des centaines. Arrondir à la centaine près conserve les centaines et efface les dizaines et les unités, c'est donc le chiffre des dizaines, qui est 8, qui décide : 4 782 est à dix-huit de 4 800 et à quatre-vingt-deux de 4 700, donc 4 800 est plus proche. Le 2 est écarté et n'est jamais consulté.",
      "marking": [
        "Identifie que le mauvais chiffre a été utilisé pour décider.",
        "Nomme le chiffre des dizaines comme celui qui indique la distance.",
        "Donne 4 800 et l'étaye avec les distances à chaque centaine voisine."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Un élève souhaite obtenir une estimation rapide de 48 × 21. L'élève doit-il arrondir les deux nombres à la dizaine près ou à la centaine près ? Expliquer quel choix donne une estimation plus utile et pourquoi.",
      "modelAnswer": "Arrondir les deux à la dizaine près : 48 devient 50 et 21 devient 20, ce qui donne 50 × 20 = 1 000. C'est proche du résultat exact de 1 008 et cela conserve l'ordre de grandeur des deux facteurs. Arrondir à la centaine près donnerait 0 × 0 = 0 pour 48 et 21, ce qui détruit l'estimation. La précision doit correspondre à la taille des nombres et à l'objectif de l'estimation.",
      "marking": [
        "Choisit la dizaine près plutôt que la centaine près.",
        "Donne l'estimation 50 × 20 = 1 000 (ou un équivalent correct).",
        "Explique que l'arrondi de ces nombres aux centaines fait perdre leur grandeur et rend l'estimation inutile."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Un élève arrondit 2,49 à 2,5 puis multiplie par 4, obtenant 10. Le produit exact est 9,96. Expliquer pourquoi le calcul arrondi est plus grand. Indiquer si l'estimation est toujours utile.",
      "modelAnswer": "2,49 a été arrondi à la hausse à 2,5, le facteur arrondi est donc plus grand que le facteur exact. Multiplier par 4 conserve cette augmentation, donnant 10 au lieu de 9,96. La différence est de 0,04, ce qui est petit, l'estimation est donc utile pour vérifier l'ordre de grandeur de la réponse, mais elle ne doit pas être rapportée comme le produit exact. L'arrondi modifie la valeur du calcul ultérieur, et pas seulement l'apparence du nombre.",
      "marking": [
        "Identifie que 2,49 a été arrondi à la hausse, de sorte que le facteur arrondi est plus grand.",
        "Explique que l'augmentation est reportée dans le produit, donnant 10 plutôt que 9,96.",
        "Indique que l'estimation est utile pour une vérification de la taille mais n'est pas la réponse exacte."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Une association indique que 12 847 personnes ont assisté à un événement, et un journal écrit « environ 13 000 ». Un deuxième journal écrit « environ 12 800 ». Les deux sont arrondis à partir du même décompte. Expliquer quelle précision chaque journal a choisie. Dire laquelle est la plus utile pour un lecteur vérifiant un stade de 13 000 places.",
      "whyItTransfers": "L'apprenant doit choisir une précision en fonction d'un objectif plutôt que d'un nombre, et justifier qu'un arrondi est plus utile qu'un autre. Ce jugement est la compétence, et il n'est pas visible dans un exercice d'arrondi.",
      "answer": "Le premier journal a arrondi au millier près et le second à la centaine près. Pour la question du stade, le millier près est le plus utile, car la comparaison se fait par rapport à une capacité d'environ treize mille et 13 000 y répond directement.",
      "marking": [
        "Nomme la précision que chaque journal a utilisée.",
        "Relie le choix de la précision à la question que se pose le lecteur.",
        "Justifie un choix plutôt de déclarer les deux équivalents."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Arrondir 47 à la dizaine près.",
      "answer": "50, car il est à trois de cinquante et à sept de quarante.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Arrondir 9,96 au dixième près.",
      "answer": "10,0, car arrondir les dixièmes vers le haut se reporte sur les unités.",
      "when": "month-later"
    },
    {
      "id": "x3",
      "prompt": "Arrondir 3 847 à la centaine près et à la dizaine près. Expliquer pourquoi les réponses diffèrent.",
      "answer": "À la centaine près, c'est 3 800, car le chiffre des dizaines est 4. À la dizaine près, c'est 3 850, car le chiffre des unités est 7. La précision modifie le chiffre qui décide.",
      "when": "week-later"
    }
  ],
  "summary": [
    "Savez-vous choisir la précision et lire uniquement le chiffre qui décide ?",
    "Savez-vous expliquer pourquoi les valeurs médianes nécessitent une convention acceptée ?",
    "Savez-vous gérer une retenue d'arrondi et utiliser une estimation pour rejeter des tailles erronées ?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "La colonne arrondie et le chiffre de décision sont annoncés par leur nom, de sorte que la décision est disponible sans voir quel chiffre est adjacent."
    },
    {
      "need": "dyslexia",
      "alternative": "Les nombres sont affichés avec des en-têtes de colonne et le chiffre de décision est encadré, de sorte que la position lue est visible plutôt que déduite."
    },
    {
      "need": "colour-vision",
      "alternative": "Le chiffre de décision est marqué par un encadré et une étiquette, jamais par la couleur seule."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Écrit pour OpenMind.",
      "reproduction": "none",
      "note": "Toutes les explications, exemples, entraînements et évaluations de cette leçon sont originaux d'OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Portée citée par rapport au contenu disciplinaire publié du GCSE de mathématiques pour le nombre.",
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

export const FRENCH_TITLE = "Arrondis et estimations";
