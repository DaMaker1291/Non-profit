import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (fr). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const FRENCH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "division",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Mathématiques GCSE, nombre : division, restes et méthodes écrites",
    "level": "De l'étape clé 2 à l'étape clé 3",
    "note": "Objectif formulé selon le contenu publié des programmes ; aucun texte officiel n'est reproduit."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Diviser un nombre entier par un nombre à un chiffre avec une méthode écrite, en reportant le reste d'une colonne à l'autre.",
      "evidence": "L'apprenant calcule 156 divisé par 4 pour obtenir 39 et reporte le reste des centaines vers les dizaines au lieu de l'oublier."
    },
    {
      "statement": "Distinguer le partage du groupement, et dire quelle lecture un problème textuel demande.",
      "evidence": "L'apprenant répond « combien de groupes de 4 tiennent dans 156 » et « quelle est la taille de chaque part lorsque 156 est divisé en 4 parties » avec la même division, et explique pourquoi la lecture change le sens du reste."
    },
    {
      "statement": "Dire quand un quotient est supérieur au nombre divisé, et vérifier une division en multipliant.",
      "evidence": "L'apprenant indique que diviser par un demi double le nombre, donc que 47 divisé par 0,5 fait 94, et vérifie une division en multipliant le résultat par le diviseur."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "multiplication",
      "subtraction"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Dans 156, quelle est la valeur du 5 ?",
        "answer": "Cinquante, car il est dans la colonne des dizaines.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Que signifie échanger une dizaine contre dix unités ?",
        "answer": "La quantité reste la même tandis que sa forme change, de sorte que la dizaine devient dix unités.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "Combien font 4 multiplié par 39 ?",
        "answer": "156. La vérification de la division multiplie le quotient par le diviseur, ce produit est donc supposé acquis. Si ce n'est pas sûr, sépare 39 en 30 et 9 : quatre fois trente font 120 et quatre fois neuf font 36, ce qui donne 156.",
        "targets": [
          "multiplication"
        ]
      },
      {
        "id": "d4",
        "question": "Combien font 15 moins 12 ?",
        "answer": "3. La méthode écrite soustrait la part partagée de chaque colonne pour trouver le reste. Si ce n'est pas sûr, retire douze jetons de quinze et compte ce qu'il reste avant de recommencer.",
        "targets": [
          "subtraction"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Un entraîneur a 156 joueurs et quatre minibus de la même taille. Une question demande combien de joueurs tiennent dans chaque bus. Une autre demande combien de groupes de quatre joueurs peuvent être formés. Les deux utilisent 156 ÷ 4, mais que décrit le résultat ?",
    "why": "La division annule la multiplication, donc multiplier le résultat par le diviseur permet de vérifier le travail. Le partage et le groupement sont deux lectures du même calcul, et ils donnent des sens différents au reste. La méthode écrite partage à partir de la gauche et reporte chaque reste dans la colonne suivante sous forme de dizaine."
  },
  "explanation": [
    {
      "heading": "Deux lectures, un seul calcul",
      "paragraphs": [
        "Le partage consiste à répartir une quantité en un nombre déterminé de parts égales. Vous savez combien il y a de parts et vous cherchez la taille de chacune. Le groupement fonctionne dans l'autre sens. Vous connaissez la taille de chaque groupe et vous cherchez le nombre de groupes. Les deux relèvent de la division et utilisent le même calcul. C'est pourquoi ces deux interprétations sont enseignées conjointement. Avec 156 joueurs et 4 minibus, le partage donne 39 joueurs par minibus. Le groupement pose une question différente : combien de groupes de 4 joueurs ces joueurs formeraient-ils ? Le calcul est 156 ÷ 4 dans les deux cas. Ce que représente le résultat n'est pas le même.",
        "Un reste rend la distinction plus claire. Supponsons que 13 bonbons soient distribués à 4 enfants. Chaque enfant reçoit 3 bonbons et il reste 1 bonbon. Le partage laisse un bonbon qui ne peut être partagé équitablement sans le couper. Emballons maintenant ces mêmes bonbons en sachets de 4. Vous remplissez 3 sachets et il reste 1 bonbon. Ici, le reste correspond à un sachet qui n'est pas encore plein. Seule la lecture du problème indique ce que signifie ce reste. L'arithmétique, quant à elle, ne change jamais entre ces deux situations. C'est la nature de la question qui détermine si le reste constitue une quantité utilisable ou un groupe inachevé."
      ],
      "taught": {
        "paragraphs": [
          "Le partage répartit une quantité en un nombre connu de parts égales et demande la taille de chaque part. Le regroupement connaît la taille de chaque groupe et demande combien de groupes on peut former. Les deux utilisent le même calcul. Treize bonbons partagés entre quatre enfants, c'est 13 ÷ 4 ; les emballer par groupes de quatre, c'est aussi 13 ÷ 4.",
          "Le reste n'a pas le même sens selon la lecture. Dans le partage, 13 ÷ 4 = 3 reste 1 signifie que chaque enfant reçoit 3 bonbons et qu'il reste 1 bonbon qui ne peut pas être partagé sans être coupé. Dans le regroupement, cela signifie qu'on peut former 3 groupes complets de quatre et qu'il reste 1 bonbon. Le quotient est le résultat du calcul ; les mots autour indiquent ce que compte le quotient."
        ],
        "keyTerms": [
          "partage",
          "regroupement",
          "reste",
          "quotient"
        ],
        "question": "13 bonbons sont partagés équitablement entre 4 enfants. Que signifie le reste 1 ?",
        "choices": [
          {
            "text": "Il reste un bonbon qui ne peut pas être partagé équitablement",
            "correct": true,
            "why": "Le partage donne 3 bonbons à chaque enfant et il en reste 1, et ce bonbon ne peut pas être divisé sans être coupé."
          },
          {
            "text": "Chaque enfant reçoit 1 bonbon",
            "correct": false,
            "why": "Le quotient 3 indique que chaque enfant reçoit 3 bonbons. Le reste est ce qui reste."
          },
          {
            "text": "Il y a 1 enfant de plus",
            "correct": false,
            "why": "Le nombre d'enfants est fixé à 4. Le reste compte des bonbons, pas des enfants."
          },
          {
            "text": "La réponse est 1",
            "correct": false,
            "why": "Le quotient est 3 avec un reste de 1. Un est la quantité restante, pas la part de chaque enfant."
          }
        ],
        "why": "Dans le partage, le reste est la part qui ne permet pas de former une autre part égale.",
        "rule": "Le partage demande la taille de chaque part et le regroupement demande le nombre de groupes ; le reste n'a pas le même sens selon la lecture.",
        "formula": {
          "notation": "13 ÷ 4 = 3 reste 1\npartage : 3 chacun, 1 bonbon restant\nregroupement par 4 : 3 groupes complets, 1 bonbon restant\n156 ÷ 4 = 39",
          "meaning": "La même division donne le même quotient et le même reste. C'est la lecture qui décide si le quotient compte une taille de part ou un nombre de groupes.",
          "example": "156 joueurs dans 4 minibus donnent 39 joueurs par minibus. Regrouper 156 joueurs en groupes de 4 donne 39 groupes de 4."
        },
        "quickGo": {
          "prompt": "Un entraîneur a 96 joueurs et remplit des bus contenant 24 joueurs chacun. De quelle lecture s'agit-il ?",
          "choices": [
            {
              "text": "Un regroupement, car la taille des groupes est connue",
              "correct": true,
              "why": "La taille de chaque groupe est fixée à 24, et la question demande combien de groupes ou de bus sont nécessaires."
            },
            {
              "text": "Un partage, car la quantité est divisée",
              "correct": false,
              "why": "Le partage a un nombre connu de parts et demande la taille de chaque part. Ici, la taille des parts est connue."
            },
            {
              "text": "Une soustraction, car des joueurs partent",
              "correct": false,
              "why": "La soustraction répétée peut modéliser le regroupement, mais la lecture directe ici est une division par une taille de groupe connue."
            },
            {
              "text": "Une multiplication, car les groupes sont égaux",
              "correct": false,
              "why": "La multiplication compterait le total à partir d'un nombre connu de groupes. Ici, le nombre de groupes est inconnu."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La méthode posée partage colonne par colonne et reporte ce qui reste",
      "paragraphs": [
        "Effectue 156 ÷ 4 avec une méthode posée. Commence par la colonne des centaines. Une centaine ne permet pas de former quatre centaines entières : transforme-la donc en dix dizaines. Tu as maintenant quinze dizaines à partager. Quinze dizaines partagées entre quatre donnent trois dizaines chacune. Il reste trois dizaines : reporte-les dans la colonne des unités sous la forme de trente unités. Si l'on oublie une dizaine, le résultat devient bien trop petit. Ajoute les six unités déjà présentes et tu obtiens trente-six unités. Trente-six unités partagées entre quatre donnent neuf unités chacune. Chaque part vaut trente-neuf.",
        "Chaque étape conserve la même valeur tout en changeant sa forme. L'addition et la soustraction utilisent exactement le même échange. On ne jette jamais un reste d'une colonne. Il devient dix dans la colonne immédiatement inférieure, conformément à la numération de position. Oublier ce chiffre est l'erreur la plus fréquente dans cette méthode. La méthode posée suppose que chaque chiffre reste dans sa propre colonne. Elle suppose aussi que le reste est recompté dans la colonne du dessous. Vérifie le résultat en le multipliant par le diviseur. Si le produit redonne ton nombre de départ, le calcul est juste."
      ],
      "taught": {
        "paragraphs": [
          "Dans la méthode posée, on commence par la colonne la plus à gauche. Pour 156 ÷ 4, une centaine ne peut pas être répartie en quatre centaines entières : on l'échange contre dix dizaines. On répartit maintenant 15 dizaines en quatre groupes. Chaque groupe reçoit 3 dizaines, et il reste 3 dizaines. On reporte ce reste, la retenue, dans la colonne des unités sous la forme de 30 unités ; on ajoute les 6 unités déjà présentes pour obtenir 36 unités. En répartissant 36 unités en quatre, on obtient 9 chacune, donc le quotient est 39.",
          "Chaque étape change la forme du nombre sans changer sa valeur. Le diviseur est 4, le nombre de parts égales. Oublier un reste rendrait la réponse trop petite, car la partie oubliée a encore de la valeur. On vérifie en multipliant : 39 × 4 = 156. Si le produit redonne le dividende 156, la division est correcte."
        ],
        "keyTerms": [
          "méthode posée",
          "reste",
          "retenue",
          "diviseur"
        ],
        "question": "Dans 156 ÷ 4, après avoir partagé 15 dizaines et obtenu 3 dizaines avec 3 dizaines restantes, que deviennent les 3 dizaines ?",
        "choices": [
          {
            "text": "Elles deviennent 30 unités et rejoignent les 6 unités",
            "correct": true,
            "why": "Trois dizaines représentent 30 unités. En ajoutant les 6 unités, on obtient 36 unités, qui se répartissent en quatre pour donner 9 chacune."
          },
          {
            "text": "On les oublie comme reste",
            "correct": false,
            "why": "Les oublier fait perdre 30 à la valeur et rend le quotient trop petit."
          },
          {
            "text": "On les écrit à côté de la réponse",
            "correct": false,
            "why": "Un reste d'une colonne doit être reporté dans la colonne suivante, pas laissé à côté de la réponse."
          },
          {
            "text": "Elles deviennent 3 unités",
            "correct": false,
            "why": "Trois dizaines égalent 30 unités, pas 3 unités. La valeur de position fait que chaque dizaine vaut dix unités."
          }
        ],
        "why": "Un reste de 3 dizaines représente 30 unités : il rejoint donc la colonne des unités avant le partage suivant.",
        "rule": "Dans la division posée, on reporte tout reste dans la colonne suivante à droite en le multipliant par dix, puis on vérifie en multipliant le quotient par le diviseur.",
        "formula": {
          "notation": "156 ÷ 4 :\n1 centaine = 10 dizaines ; 10 + 5 = 15 dizaines\n15 dizaines ÷ 4 = 3 dizaines, reste 3 dizaines\n3 dizaines = 30 unités ; + 6 = 36 unités\n36 ÷ 4 = 9\nquotient : 39\nvérification : 39 × 4 = 156",
          "meaning": "On partage chaque colonne en partant de la gauche, et chaque reste est converti en dix de la colonne suivante avant de continuer.",
          "example": "Pour 96 ÷ 8, 9 dizaines ÷ 8 donne 1 dizaine avec 1 dizaine restante. Cela devient 10 unités ; en ajoutant les 6 unités, on obtient 16 unités, et 16 ÷ 8 = 2. Le quotient est 12."
        },
        "quickGo": {
          "prompt": "Calcule 85 ÷ 5.",
          "choices": [
            {
              "text": "17",
              "correct": true,
              "why": "8 dizaines ÷ 5 = 1 dizaine avec 3 dizaines restantes. Puis 30 unités + 5 unités = 35 unités, et 35 ÷ 5 = 7, ce qui donne 17."
            },
            {
              "text": "11",
              "correct": false,
              "why": "Cela divise chaque chiffre séparément : 8 ÷ 5 et 5 ÷ 5. On ignore les 3 dizaines reportées."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Vérifie les unités : 35 ÷ 5 = 7, pas 6."
            },
            {
              "text": "15",
              "correct": false,
              "why": "Vérifie la multiplication : 15 × 5 = 75, pas 85."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La division ne donne pas toujours un résultat plus petit",
      "paragraphs": [
        "Diviser par un nombre supérieur à un réduit la quantité. Diviser par un nombre inférieur à un l'augmente. Demandez-vous combien de moitiés entrent dans 47. Chaque unité contient deux moitiés, donc 47 unités contiennent 94 moitiés. Le quotient 94 est supérieur aux 47 de départ, ce qui est correct. Soustraire un nombre positif, en revanche, réduit toujours un nombre positif. La division dépend de la taille du diviseur. Comparez le diviseur à un avant de décider quelle taille attendre. Cette habitude transforme une estimation en une prédiction que vous pouvez tester.",
        "L'argent montre comment la retenue se poursuit dans les décimales. Partagez trois livres entre quatre personnes. Chaque personne reçoit soixante-quinze pence, et non trois livres. Les livres deviennent des centièmes, et la méthode posée se poursuit après la décimale. N'oubliez pas que diviser par 0,5 n'est pas la même chose que diviser par deux. Diviser 47 par deux donne 23,5, tandis que 47 ÷ 0,5 donne 94. Un quotient avec un reste n'est pas encore un décimal. Pour vérifier n'importe quelle division, multipliez le quotient par le diviseur. Ajoutez un reste s'il y en a un. Le résultat doit redonner le nombre de départ."
      ],
      "taught": {
        "paragraphs": [
          "Diviser par un nombre supérieur à 1 rend la quantité plus petite. Diviser par un nombre inférieur à 1 la rend plus grande, car plusieurs diviseurs tiennent dans chaque unité. Dans 47 ÷ 0,5, chaque unité contient deux moitiés, donc 47 contient 94 moitiés. Le quotient est supérieur au dividende 47, ce qui est correct.",
          "Comparez le diviseur à 1 avant de prédire la taille. Un reste n'est pas encore un décimal : 13 ÷ 4 = 3 reste 1 équivaut à 3,25 car le reste 1 devient 10 dixièmes, partagé en quatre donne 2 dixièmes, et les 2 dixièmes restants deviennent 20 centièmes, partagés en quatre donne 5 centièmes. Vérifiez la division en multipliant le quotient par le diviseur (et en ajoutant le reste s'il y en a un)."
        ],
        "keyTerms": [
          "quotient",
          "diviseur",
          "dividende",
          "reste"
        ],
        "question": "Que vaut 47 ÷ 0,5 ?",
        "choices": [
          {
            "text": "94",
            "correct": true,
            "why": "Chaque unité contient deux moitiés, donc 47 unités contiennent 47 × 2 = 94 moitiés."
          },
          {
            "text": "23.5",
            "correct": false,
            "why": "Cela divise 47 par deux. Diviser par 0,5 demande combien de moitiés tiennent dedans, ce qui est l'inverse de diviser par deux."
          },
          {
            "text": "47.5",
            "correct": false,
            "why": "Cela ajoute 0,5 à 47. La division par 0,5 compte les moitiés, elle n'ajoute pas une moitié."
          },
          {
            "text": "9.4",
            "correct": false,
            "why": "Cela divise par 5 au lieu de 0,5. Diviser par 0,5 revient à multiplier par 2, ce qui donne 94."
          }
        ],
        "why": "Diviser par 0,5 revient à multiplier par 2, car chaque unité contient deux moitiés.",
        "rule": "Diviser par un nombre inférieur à 1 donne un quotient supérieur au dividende ; comparez le diviseur à 1 avant de faire une prédiction.",
        "formula": {
          "notation": "47 ÷ 0,5 = 47 ÷ 1/2 = 47 × 2 = 94\nvérif : 94 × 0,5 = 47\n13 ÷ 4 = 3 reste 1 = 3,25\n3 ÷ 4 = 0,75",
          "meaning": "Diviser par un demi revient à multiplier par son inverse 2. Un reste se poursuit dans les colonnes décimales en reportant dix unités de la colonne suivante.",
          "example": "Trois livres partagées entre quatre personnes donnent soixante-quinze pence chacune, soit 0,75, et non trois livres. Le reste est reporté dans les dixièmes et les centièmes."
        },
        "quickGo": {
          "prompt": "Sans calculer, 80 ÷ 0,4 est-il supérieur ou inférieur à 80 ?",
          "choices": [
            {
              "text": "Supérieur",
              "correct": true,
              "why": "Le diviseur 0,4 est inférieur à 1, donc plus d'un diviseur tient dans chaque unité. Le quotient est supérieur à 80."
            },
            {
              "text": "Inférieur",
              "correct": false,
              "why": "La division réduit une quantité uniquement lorsque le diviseur est supérieur à 1. Ici, 0,4 est inférieur à 1."
            },
            {
              "text": "Égal",
              "correct": false,
              "why": "Diviser par 0,4 modifie la quantité. Seule la division par 1 la laisse inchangée."
            },
            {
              "text": "Impossible de décider sans calculer",
              "correct": false,
              "why": "Comparez le diviseur 0,4 à 1 : être inférieur à 1 signifie un quotient plus grand."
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
      "body": "Le calcul montre 156 partagé en quatre groupes égaux, ce qui donne 39 par groupe sans reste ; la méthode de la colonne déplace le reste des centaines vers les dizaines.",
      "notation": "156 ÷ 4 = 39",
      "caption": "Une centaine devient dix dizaines, ce qui donne quinze dizaines. Le partage de quinze dizaines laisse trois dizaines. Celles-ci deviennent trente unités et rejoignent le six, ce qui donne trente-six unités à partager en quatre."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Le dessin montre un rectangle de 156 carrés découpé en quatre colonnes égales. Chaque colonne contient trente-neuf carrés.",
      "notation": "4 × 39 = 156",
      "caption": "L'image montre le lien inverse. Quatre colonnes de trente-neuf forment les 156 de départ de la division. La division et la multiplication décrivent le même rectangle dans deux directions."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "La droite graduée montre quatre bonds égaux de 39 de 0 à 156 ; le diviseur est 4 et chaque bond est de 39, donc le quotient est 39.",
      "notation": "0 → 39 → 78 → 117 → 156",
      "caption": "Chaque bond représente un groupe de trente-neuf, et quatre bonds égaux atteignent 156. Le nombre de bonds est le diviseur 4, et la taille de chaque bond est le quotient 39. La vérification 4 × 39 = 156 utilise les deux."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Calcule 156 divisé par 4.",
      "steps": [
        {
          "move": "Commence par les centaines. Une centaine ne fera pas quatre centaines entières. Transforme-la en dix dizaines.",
          "why": "Le partage s'effectue une colonne à la fois, en partant de la gauche. Une colonne qui ne peut pas être partagée est convertie, et non sautée. La sauter ferait perdre discrètement une centaine."
        },
        {
          "move": "Partage quinze dizaines en quatre. Chaque part reçoit trois dizaines. Il reste trois dizaines.",
          "why": "Trois dizaines multipliées par quatre font douze dizaines. Il en reste trois. Ce reste est en dizaines, il faut donc le convertir avant la colonne des unités."
        },
        {
          "move": "Transforme les trois dizaines en trente unités. Ajoute les six unités. Partage trente-six en quatre, ce qui donne neuf.",
          "why": "Trente-six unités en quatre parts égales donnent neuf dans chaque part. La conversion du reste maintient le dernier chiffre exact, sans en manquer trois."
        },
        {
          "move": "Le résultat est 39. Vérifie-le en multipliant 39 par 4, ce qui donne 156.",
          "why": "La vérification ramène au départ. C'est ce que promet le lien inverse lorsque le calcul est correct."
        }
      ],
      "answer": "39"
    },
    {
      "id": "w2",
      "prompt": "Calcule 47 divisé par 0.5, et explique pourquoi le résultat est plus grand que 47.",
      "steps": [
        {
          "move": "Lis la division comme un groupement. Combien de moitiés tiennent dans 47 ?",
          "why": "La lecture par groupement indique la taille du résultat avant tout calcul. Diviser par un demi ne revient pas à couper 47 en deux."
        },
        {
          "move": "Chaque unité contient deux moitiés. Donc 47 unités contiennent 47 lots de deux moitiés.",
          "why": "Le lien entre une unité et ses moitiés est exact. Aucun emprunt n'est nécessaire. Multiplier par deux est la même opération écrite autrement."
        },
        {
          "move": "Le résultat est 94. Vérifie-le en multipliant 94 par 0.5, ce qui donne 47.",
          "why": "La vérification ramène au départ. Elle confirme également le sens : un diviseur inférieur à un donne un résultat plus grand."
        }
      ],
      "answer": "94"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "La division rend toujours un nombre plus petit. Un résultat plus grand que le départ doit donc être faux.",
      "whyItFails": "La division cherche combien de fois le diviseur tient dans le montant. Lorsque le diviseur est inférieur à un, plus d'un tient dans chaque unité. Le résultat est donc plus grand que le montant. 47 divisé par 0.5 donne 94, car chaque unité contient deux moitiés. Rejeter ce résultat élimine une solution correcte.",
      "correction": "Compare le diviseur à un avant de faire une prédiction. Au-dessus de un, le résultat est plus petit. En dessous de un, il est plus grand. Égal à un, il ne change pas. La prédiction permet alors de vérifier le calcul au lieu de le contester.",
      "contrast": {
        "wrong": "47 ÷ 0.5 doit être inférieur à 47, donc le résultat est 23.5",
        "right": "47 ÷ 0.5 = 94, car chaque unité contient deux moitiés"
      }
    },
    {
      "id": "m2",
      "belief": "Un reste peut être ignoré. Ou bien il peut être placé après une virgule, de sorte que 13 divisé par 4 donne 3.1.",
      "whyItFails": "Le reste compte des unités, et non des dixièmes. Un reste provenant de treize partagé en quatre parts est un quart. C'est un quart de l'unité suivante. Le résultat exact est donc 3.25, et non 3.1. L'ignorer fait perdre un quart du montant.",
      "correction": "Convertis le reste dans la colonne immédiatement inférieure. Une unité devient dix dixièmes. Partagé en quatre, cela donne deux dixièmes et un reste de deux dixièmes. Continue, et le résultat est 3.25.",
      "contrast": {
        "wrong": "13 ÷ 4 = 3.1, en écrivant le reste de 1 comme un dixième",
        "right": "13 ÷ 4 = 3 reste 1 = 3.25, car le reste correspond à une unité entière"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Calcule 96 divisé par 8.",
      "hint": "Commence par les dizaines. Peut-on partager 9 dizaines en 8 parts égales ?",
      "answer": "12, car 8 dizaines donnent 1 dizaine chacune avec un reste de 1 dizaine, qui devient 16 unités",
      "feedback": {
        "correct": "Le reste de la colonne des dizaines a été converti, et non ignoré.",
        "incorrect": "Neuf dizaines partagées en huit donnent une dizaine chacune. Il reste une dizaine, ce qui fait seize unités."
      }
    },
    {
      "id": "p2",
      "prompt": "Treize bonbons sont partagés entre quatre enfants. Combien chacun, et que se passe-t-il avec le reste ?",
      "hint": "Décide si la question relève du partage ou du groupement. Traite ensuite le reste.",
      "answer": "Trois chacun avec un reste de un ; le reste ne peut pas être partagé sans le couper",
      "feedback": {
        "correct": "Le reste a été interprété, et pas seulement calculé.",
        "incorrect": "Quatre fois trois font douze. Il reste un bonbon, et la question est de savoir ce qu'il représente ici."
      }
    },
    {
      "id": "p3",
      "prompt": "Sans calculer, 250 divisé par 5 est-il plus grand ou plus petit que 250 ?",
      "hint": "Compare le diviseur à un avant de faire une prédiction.",
      "answer": "Plus petit, car le diviseur est supérieur à un et le montant est coupé en cinq parties",
      "feedback": {
        "correct": "La prédiction fournit une grandeur pour vérifier le résultat.",
        "incorrect": "Diviser par cinq coupe 250 en cinq parties. Le résultat doit être plus petit."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Calculez 252 divisé par 7.",
      "modelAnswer": "36",
      "marking": [
        "Échange les deux centaines contre vingt dizaines, ce qui fait vingt-cinq dizaines à partager.",
        "Convertit le reste de la colonne des dizaines en unités au lieu de l'ignorer."
      ],
      "check": {
        "accepted": [
          "36"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un élève affirme que 36 divisé par 0,5 doit être plus petit que 36, car la division rend les nombres plus petits, et écrit 18. Expliquez l'erreur commise et donnez la bonne réponse.",
      "modelAnswer": "La division cherche combien de fois le diviseur rentre dans le nombre, le quotient n'est donc plus petit que lorsque le diviseur est supérieur à un. Un demi rentre deux fois dans chaque entier, donc 36 entiers contiennent 72 demis et la réponse est 72. L'élève a divisé 36 par deux au lieu de compter les demis, et multiplier 72 par 0,5 donne 36, ce qui vérifie la bonne réponse.",
      "marking": [
        "Indique qu'une division par un nombre inférieur à un donne un plus grand quotient.",
        "Explique la lecture par groupement : deux demis rentrent dans chaque entier.",
        "Donne 72 et le vérifie en multipliant par 0,5."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Une classe possède 96 crayons. Un élève dit « partagez-les en 8 pots égaux » et un autre dit « faites des paquets de 8 ». Tous deux obtiennent 12. Expliquez ce que signifie chaque question. Dites comment un reste est interprété dans chaque cas.",
      "modelAnswer": "Partager en 8 pots demande combien de crayons vont dans chaque pot : 12 par pot. Faire des paquets de 8 demande combien de paquets peuvent être remplis : 12 paquets. S'il y avait 100 crayons, le partage en 8 pots donnerait 12 chacun avec 4 à distribuer, tandis que les paquets de 8 donneraient 12 paquets pleins avec 4 crayons insuffisants pour un autre paquet. Le calcul est le même, la signification du reste ne l'est pas.",
      "marking": [
        "Distingue le partage (nombre de parts connu) du groupement (taille de part connue).",
        "Donne 12 dans les deux lectures.",
        "Interprète un reste différemment : un montant restant par rapport à un groupe non rempli."
      ]
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Calculez 263 divisé par 6, en donnant le quotient et le reste.",
      "modelAnswer": "43 reste 5",
      "marking": [
        "Partage les dizaines et convertit le reste en unités.",
        "Donne 43 avec 5 restants, et vérifie que 43 × 6 + 5 = 263."
      ],
      "check": {
        "accepted": [
          "43 reste 5",
          "43 r 5",
          "43r5",
          "43 remainder 5"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Une école dispose de 1 250 feuilles de papier et de photocopieurs qui utilisent 25 feuilles par livret. Le personnel souhaite également répartir le papier équitablement entre cinq groupes d'années. Pour quelle question le papier ne peut-il pas répondre deux fois, et que signifie le reste dans chaque cas ?",
      "whyItTransfers": "L'élève doit choisir entre les deux lectures de la division pour une même quantité, et interpréter un reste différemment dans chacune. Cette décision constitue le concept, et elle n'est pas visible dans un simple calcul.",
      "answer": "Le papier se divise exactement dans les deux sens : 1 250 divisé par 25 donne 50 livrets, et 1 250 divisé par 5 donne 250 feuilles par groupe d'années. Si les nombres ne se divisaient pas exactement, une feuille restante serait une partie inutilisable d'un livret dans la première lecture et une feuille pouvant encore être distribuée dans la seconde.",
      "marking": [
        "Donne les deux quotients, 50 et 250.",
        "Nomme la lecture utilisée dans chaque cas, groupement et partage.",
        "Explique ce que signifierait un reste dans chaque lecture."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Calculez 84 divisé par 7.",
      "answer": "12, car sept fois douze font quatre-vingt-quatre.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Combien font 13 divisé par 4, en écriture décimale ?",
      "answer": "3,25, car le reste de un est un quart de l'entier suivant.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "257 livres sont rangés dans des boîtes de 6. Calculez le nombre de boîtes pleines et expliquez ce que signifie le reste ici.",
      "answer": "42 boîtes pleines avec 5 livres restants : 42 fois 6 font 252. Le reste ne peut pas former une autre boîte pleine, mais ce sont toujours cinq vrais livres qui doivent trouver une place.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Pouvez-vous expliquer le partage et le groupement et interpréter un reste dans chacun d'eux ?",
    "Pouvez-vous utiliser la division posée et reporter chaque reste dans la colonne suivante ?",
    "Pouvez-vous prédire si un quotient est plus grand ou plus petit à partir du diviseur ?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "La part et le reste de chaque colonne sont annoncés ensemble, de sorte que la quantité retenue est entendue comme faisant partie de la colonne suivante plutôt que comme un chiffre perdu."
    },
    {
      "need": "dyslexia",
      "alternative": "La méthode écrite est présentée dans des colonnes étiquetées avec le reste converti écrit dans la colonne suivante, correspondant au modèle en aire à côté."
    },
    {
      "need": "motor",
      "alternative": "La division peut être résolue en entrant séparément le quotient et le reste de chaque colonne, ce qui évite d'avoir à utiliser une disposition de division longue unique."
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

export const FRENCH_TITLE = "Division";
