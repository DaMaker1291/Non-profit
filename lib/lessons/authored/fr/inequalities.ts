import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (fr). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const FRENCH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "inequalities",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Mathématiques GCSE, algèbre : inéquations du premier degré, ensembles de solutions sur une droite graduée, inéquations composées et solutions entières",
    "level": "Key Stage 3 à GCSE",
    "note": "Portée citée selon le contenu publié des mathématiques au GCSE. Toutes les explications, les exemples, les exercices, l'évaluation et le transfert vers le camion de livraison sont originaux. Aucune spécification, aucun manuel ou texte d'examen n'est reproduit."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Résoudre une inéquation du premier degré et représenter son ensemble de solutions sur une droite graduée.",
      "evidence": "L'apprenant résout 4x − 3 ≤ 17 sous la forme x ≤ 5, trace un cercle plein à 5 avec la flèche vers la gauche, et vérifie que 5 satisfait l'inéquation alors que 6 ne la satisfait pas."
    },
    {
      "statement": "Expliquer pourquoi multiplier ou diviser par un nombre négatif inverse le sens de l'inéquation, et appliquer la règle correctement.",
      "evidence": "L'apprenant résout −3x + 2 > 11 sous la forme x < −3, déclare que la division par −3 inverse l'ordre, et vérifie une valeur de chaque côté de −3."
    },
    {
      "statement": "Résoudre une inéquation composée et lister ses solutions entières.",
      "evidence": "L'apprenant résout −2 ≤ 2x + 4 < 10 sous la forme −3 ≤ x < 3 et liste −3, −2, −1, 0, 1 et 2, en excluant 3 car la borne supérieure est stricte."
    },
    {
      "statement": "Transformer une contrainte exprimée par des mots en une inéquation et interpréter le résultat dans son contexte.",
      "evidence": "L'apprenant modélise un budget de 20 £ avec des frais d'entrée de 5 £ et des billets à 3 £ par 3n + 5 ≤ 20, résout n ≤ 5, et indique qu'au maximum cinq billets peuvent être achetés."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Résoudre 5x + 4 = 19, en montrant chaque opération inverse.",
        "answer": "Soustraire 4 des deux côtés pour obtenir 5x = 15, puis diviser les deux côtés par 5 pour obtenir x = 3. La même opération est appliquée des deux côtés pour maintenir l'équation équilibrée.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d2",
        "question": "Sur une droite graduée, quel est le plus grand entre −2 et −5 ?",
        "answer": "−2 est plus grand car il se situe à droite de −5. Plus grand signifie plus à droite, donc un nombre négatif plus proche de zéro est plus grand qu'un nombre plus éloigné de zéro.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "Que signifie ≤, et en quoi est-ce différent de <?",
        "answer": "≤ signifie inférieur ou égal à, donc la borne est incluse. < signifie strictement inférieur à, donc la borne n'est pas incluse. Cette différence détermine si un cercle est plein ou vide.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Un ascenseur peut transporter au maximum 400 kg. Chaque caisse pèse 25 kg et le porteur pèse 80 kg. Si le porteur monte aussi, combien de caisses entières l'ascenseur peut-il transporter ?",
    "why": "Une équation demande une valeur, alors qu'une inéquation demande un intervalle de valeurs qui satisfont une borne. La résolution fonctionne comme pour une équation, sauf lors de la multiplication ou la division par un nombre négatif, ce qui inverse l'ordre et reflète la droite graduée."
  },
  "explanation": [
    {
      "heading": "La solution est un intervalle, pas un nombre unique",
      "paragraphs": [
        "Une inéquation compare deux expressions au lieu de dire qu'elles sont égales. x > 3 est vrai pour tous les nombres supérieurs à 3. La solution est donc tout un ensemble de nombres. Sur une droite graduée, trace un cercle vide en 3. Ce cercle indique que 3 n'est pas inclus. Une flèche vers la droite montre quelles valeurs conviennent. Pour x ≥ 3, colorie le cercle, car 3 est inclus. La borne et le sens sont deux informations distinctes. Il faut montrer les deux.",
        "Résous une inéquation avec les mêmes étapes que pour une équation. Prends 4x − 3 ≤ 17. Ajoute 3 aux deux membres : 4x ≤ 20. Divise par 4 : x ≤ 5. Ajouter ou retrancher la même quantité déplace les deux membres de la même façon. L'ordre ne change pas. Multiplier ou diviser par un nombre positif multiplie les deux membres par le même facteur. L'ordre est alors conservé lui aussi. Ces étapes sont sûres pour la même raison qu'elles le sont dans une équation.",
        "Vérifie la réponse en remplaçant par des valeurs. Ne te contente pas de relire ton travail. Pour x ≤ 5, essaie 5 et 6. Pour x = 5, le membre de gauche vaut 17, et 17 ≤ 17. Pour x = 6, il vaut 21, ce qui n'est pas le cas. Une valeur à l'intérieur et une valeur à l'extérieur testent la borne et la flèche. Une réponse qui ne réussit que le test de la borne peut indiquer le mauvais sens."
      ],
      "taught": {
        "paragraphs": [
          "Une inéquation compare deux expressions au lieu d'affirmer qu'elles sont égales. L'affirmation x > 3 est vraie pour tout nombre supérieur à 3 ; son ensemble des solutions est donc tout un intervalle. Sur une droite graduée, un cercle vide en 3 indique que la borne n'est pas incluse, tandis qu'une flèche vers la droite montre quelles valeurs conviennent. Pour x ≥ 3, le cercle est plein car 3 est inclus.",
          "On résout une inéquation avec les mêmes étapes qu'une équation : 4x − 3 ≤ 17 devient 4x ≤ 20, puis x ≤ 5. Ajouter ou soustraire un même nombre aux deux membres les déplace de la même façon, et multiplier ou diviser par un nombre positif les transforme dans la même proportion ; l'ordre est donc conservé. Vérifiez avec des valeurs plutôt qu'en relisant : x = 5 donne 17 ≤ 17, ce qui est vrai, tandis que x = 6 donne 21, ce qui est faux."
        ],
        "keyTerms": [
          "inéquation",
          "ensemble des solutions",
          "borne"
        ],
        "question": "Résolvez 4x − 3 ≤ 17.",
        "choices": [
          {
            "text": "x ≤ 5",
            "correct": true,
            "why": "Ajoutez 3 pour obtenir 4x ≤ 20, puis divisez par 4 pour obtenir x ≤ 5."
          },
          {
            "text": "x ≥ 5",
            "correct": false,
            "why": "L'inégalité est orientée dans l'autre sens. Diviser par 4 positif conserve x ≤ 5 ; testez x = 0 : −3 ≤ 17 est vrai."
          },
          {
            "text": "x ≤ 20",
            "correct": false,
            "why": "On s'arrête avant de diviser par 4. À partir de 4x ≤ 20, divisez les deux membres par 4 pour obtenir x ≤ 5."
          },
          {
            "text": "x ≥ 20",
            "correct": false,
            "why": "Il faut diviser 20 par 4 et le sens est conservé. La solution est x ≤ 5."
          }
        ],
        "why": "Ajoutez 3 aux deux membres : 4x ≤ 20. Divisez par 4 : x ≤ 5.",
        "rule": "Ajouter ou soustraire un même nombre, ou multiplier ou diviser par un nombre positif, conserve le sens d'une inéquation ; on résout donc comme une équation.",
        "formula": {
          "notation": "4x − 3 ≤ 17\n+3 : 4x ≤ 20\n÷4 : x ≤ 5\nvérification x = 5 : 4(5) − 3 = 17 ✓\nvérification x = 6 : 4(6) − 3 = 21 ✗",
          "meaning": "La solution est constituée de toutes les valeurs situées d'un côté de la borne. Un cercle plein en 5 avec une flèche vers la gauche représente x ≤ 5, tandis qu'un cercle vide indique que la borne est exclue.",
          "example": "Pour x = 5, le membre de gauche vaut 17, donc la borne convient. Pour x = 6, il vaut 21, ce qui est supérieur à 17 ; les valeurs supérieures à 5 ne conviennent donc pas."
        },
        "quickGo": {
          "prompt": "Résolvez 7x + 2 < 30.",
          "choices": [
            {
              "text": "x < 4",
              "correct": true,
              "why": "Soustrayez 2 pour obtenir 7x < 28, puis divisez par 7 pour obtenir x < 4."
            },
            {
              "text": "x > 4",
              "correct": false,
              "why": "Diviser par 7 positif conserve le sens. Testez x = 0 : 2 < 30 est vrai ; la flèche pointe donc vers la gauche : x < 4."
            },
            {
              "text": "x < 28",
              "correct": false,
              "why": "On s'arrête avant de diviser par 7. À partir de 7x < 28, divisez les deux membres par 7 pour obtenir x < 4."
            },
            {
              "text": "x ≤ 4",
              "correct": false,
              "why": "Le signe est strict, donc 4 n'est pas inclus. La solution est x < 4, avec un cercle vide en 4."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Multiplier par un nombre négatif inverse l'ordre sur la droite numérique",
      "paragraphs": [
        "L'ordre de deux nombres s'inverse quand on les multiplie tous les deux par un nombre négatif. Sur une droite numérique, 2 se trouve à droite de 1. Mais −2 se trouve à gauche de −1. Chaque point se reflète par rapport à zéro, si bien que toute la droite se retourne. C'est pour cela que −3x > 9 devient x < −3. Diviser par −3 inverse l'ordre. Multiplier par −1 fait la même chose.",
        "La règle s'applique à la multiplication et à la division par un nombre négatif. Elle ne s'applique pas à l'addition ni à la soustraction. Ajouter −5 aux deux membres fait glisser la droite. Cela ne l'inverse pas. Prenons −3x + 2 > 11. On soustrait 2 pour obtenir −3x > 9. On divise par −3 et on inverse : x < −3. La première étape conserve l'ordre. La deuxième étape l'inverse. Les deux étapes doivent être justes pour que la flèche le soit aussi.",
        "Une erreur de signe est facile à faire et difficile à repérer. Alors testez des valeurs de part et d'autre. Essayez x = −4, qui devrait convenir pour x < −3. Le membre de gauche vaut 12 + 2 = 14, et 14 > 11 est vrai. Essayez x = 0, qui devrait échouer. Le membre de gauche vaut 2, et 2 > 11 est faux. Une réponse fausse comme x > −3 échoue tout de suite au test avec −4."
      ],
      "taught": {
        "paragraphs": [
          "Multiplier les deux membres d'une inéquation par un nombre négatif revient à effectuer une symétrie par rapport à zéro : l'ordre s'inverse car chaque point est réfléchi par rapport à zéro. Sur une droite graduée, 2 se trouve à droite de 1, mais −2 se trouve à gauche de −1 ; toute la droite se retourne donc et il faut changer le sens de l'inégalité. C'est pourquoi −3x > 9 devient x < −3 après division par −3.",
          "Le changement de sens ne s'applique qu'à la multiplication ou à la division par un nombre négatif, jamais à l'addition ni à la soustraction. Pour −3x + 2 > 11, soustraire 2 conserve l'ordre et donne −3x > 9 ; diviser ensuite par −3 l'inverse pour obtenir x < −3. Vérifions avec x = −4 : −3(−4) + 2 = 14 > 11 est vrai, tandis que x = 0 donne 2 > 11, ce qui est faux."
        ],
        "keyTerms": [
          "changer le sens de l'inégalité",
          "symétrie par rapport à zéro",
          "nombre négatif"
        ],
        "question": "Résous −3x + 2 > 11.",
        "choices": [
          {
            "text": "x < −3",
            "correct": true,
            "why": "On soustrait 2 : −3x > 9. On divise par −3 et on change le sens : x < −3."
          },
          {
            "text": "x > −3",
            "correct": false,
            "why": "Diviser par −3 oblige à changer le sens. La solution est x < −3 ; en testant x = −4, on obtient 14 > 11, ce qui est vrai."
          },
          {
            "text": "x < 3",
            "correct": false,
            "why": "9 ÷ (−3) = −3 et non 3. La borne est −3, et le sens s'inverse pour donner x < −3."
          },
          {
            "text": "x > 3",
            "correct": false,
            "why": "La division donne −3 et le sens s'inverse. La solution est x < −3."
          }
        ],
        "why": "On soustrait 2 pour obtenir −3x > 9, puis on divise par −3 et on change le sens pour obtenir x < −3.",
        "rule": "Lorsqu'on multiplie ou qu'on divise les deux membres d'une inéquation par un nombre négatif, il faut changer le sens de l'inégalité ; l'addition et la soustraction ne le changent jamais.",
        "formula": {
          "notation": "−3x + 2 > 11\n−2 : −3x > 9   (l'ordre est conservé)\n÷ (−3) : x < −3   (l'ordre s'inverse)\nvérification avec x = −4 : −3(−4) + 2 = 14 > 11 ✓\nsymétrie par rapport à zéro : 1 < 2 → ×(−1) → −1 > −2",
          "meaning": "Diviser ou multiplier par un nombre négatif applique une symétrie par rapport à zéro à toutes les valeurs : le côté le plus grand et le côté le plus petit s'échangent. Ajouter ou soustraire ne fait que décaler la droite graduée.",
          "example": "Dans −3x + 2 > 11, la première étape retranche 2 et conserve le sens ; la deuxième divise par −3 et l'inverse. Tester x = −4 confirme que le côté qui vérifie l'inégalité correspond aux valeurs inférieures à −3."
        },
        "quickGo": {
          "prompt": "Résous −2x ≥ 10.",
          "choices": [
            {
              "text": "x ≤ −5",
              "correct": true,
              "why": "On divise par −2 et on change le sens : x ≤ −5."
            },
            {
              "text": "x ≥ −5",
              "correct": false,
              "why": "Diviser par −2 change le sens. En testant x = −6 : −2(−6) = 12 ≥ 10 est vrai, donc x ≤ −5."
            },
            {
              "text": "x ≤ 5",
              "correct": false,
              "why": "10 ÷ (−2) = −5 et non 5. La solution est x ≤ −5."
            },
            {
              "text": "x ≥ 5",
              "correct": false,
              "why": "La division donne −5 et le sens s'inverse. La solution est x ≤ −5."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Une inégalité composée est un intervalle avec deux bornes",
      "paragraphs": [
        "Considérons −2 ≤ 2x + 4 < 10. Cela signifie que la partie centrale est au moins égale à −2 et inférieure à 10. Il s'agit d'un seul intervalle, pas de deux problèmes distincts. Appliquez chaque étape aux trois parties. Soustrayez 4 : −6 ≤ 2x < 6. Divisez par 2 : −3 ≤ x < 3. La borne inférieure est incluse et la borne supérieure ne l'est pas. Les entiers s'arrêtent donc à 2, et non à 3.",
        "Les deux extrémités peuvent suivre des règles différentes. Cette différence fait partie de la réponse. Remplissez le cercle à −3 et laissez-le ouvert à 3. Cela correspond aux symboles. Supposons que la question ait été −2 < 2x + 4 ≤ 10. Alors −3 serait exclu et 3 serait inclus. Lisez les symboles avec attention. Ils modifient les valeurs prises en compte.",
        "Lorsque la variable se trouve au milieu, modifiez les trois parties. Si vous divisez par un nombre négatif, les deux signes s'inversent. Ainsi, −6 ≤ −2x < 4 devient 3 ≥ x > −2. Écrivez cela sous la forme −2 < x ≤ 3. L'intervalle est le même. Chaque borne et chaque flèche a été inversée."
      ],
      "taught": {
        "paragraphs": [
          "Une inégalité composée telle que −2 ≤ 2x + 4 < 10 décrit un intervalle avec deux bornes. Appliquez chaque opération aux trois parties : soustrayez 4 pour obtenir −6 ≤ 2x < 6, puis divisez par 2 pour obtenir −3 ≤ x < 3. La borne inférieure est incluse et la borne supérieure ne l'est pas, donc les solutions entières s'arrêtent à 2.",
          "Les deux extrémités peuvent suivre des règles différentes : −2 < 2x + 4 ≤ 10 donne −3 < x ≤ 3, excluant −3 et incluant 3. Si vous divisez par un nombre négatif, inversez les deux signes ; par exemple −6 ≤ −2x < 4 devient 3 ≥ x > −2, ce qui est −2 < x ≤ 3. Chaque borne change en même temps."
        ],
        "keyTerms": [
          "inégalité composée",
          "intervalle",
          "solutions entières"
        ],
        "question": "Résoudre −2 ≤ 2x + 4 < 10.",
        "choices": [
          {
            "text": "−3 ≤ x < 3",
            "correct": true,
            "why": "Soustrayez 4 des trois parties : −6 ≤ 2x < 6. Divisez par 2 : −3 ≤ x < 3."
          },
          {
            "text": "−3 < x ≤ 3",
            "correct": false,
            "why": "Ceci échange les bornes incluses. Les signes d'origine donnent ≤ à −3 et < à 3."
          },
          {
            "text": "−3 ≤ x ≤ 3",
            "correct": false,
            "why": "Le signe supérieur est strict <, donc 3 n'est pas inclus. La solution est −3 ≤ x < 3."
          },
          {
            "text": "−3 ≤ x < 6",
            "correct": false,
            "why": "Ceci divise seulement les parties centrale et droite par 2. Divisez les trois parties : −3 ≤ x < 3."
          }
        ],
        "why": "Soustrayez 4 des trois parties, puis divisez les trois parties par 2 : −3 ≤ x < 3.",
        "rule": "Appliquez chaque opération aux trois parties d'une inégalité composée, et inversez les deux signes d'inégalité si vous multipliez ou divisez par un nombre négatif.",
        "formula": {
          "notation": "−2 ≤ 2x + 4 < 10\n−4 : −6 ≤ 2x < 6\n÷2 : −3 ≤ x < 3\nentiers : −3, −2, −1, 0, 1, 2\nouvert à 3, fermé à −3",
          "meaning": "Les trois parties changent ensemble, en gardant l'expression du milieu entre les deux extrémités. Chaque borne est incluse seulement si son signe permet l'égalité.",
          "example": "Pour −3 ≤ x < 3, l'entier −3 fonctionne à cause de ≤, et 3 ne fonctionne pas à cause de <. Les entiers sont −3, −2, −1, 0, 1 et 2."
        },
        "quickGo": {
          "prompt": "Résoudre 1 < 3x − 5 ≤ 13 et lister les solutions entières.",
          "choices": [
            {
              "text": "2 < x ≤ 6, donc 3, 4, 5, 6",
              "correct": true,
              "why": "Ajoutez 5 aux trois parties : 6 < 3x ≤ 18. Divisez par 3 : 2 < x ≤ 6, donc les entiers sont 3, 4, 5 et 6."
            },
            {
              "text": "2 ≤ x < 6, donc 2, 3, 4, 5",
              "correct": false,
              "why": "Les signes aux extrémités sont échangés. L'inégalité d'origine donne < à 2 et ≤ à 6, donc 2 est exclu et 6 est inclus."
            },
            {
              "text": "2 < x ≤ 6, donc 3, 4, 5",
              "correct": false,
              "why": "6 est inclus à cause de ≤, donc la liste des entiers est 3, 4, 5 et 6."
            },
            {
              "text": "6 < x ≤ 18, donc 7 à 18",
              "correct": false,
              "why": "Ceci s'arrête avant de diviser par 3. Diviser les trois parties par 3 donne 2 < x ≤ 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La situation décide quelles valeurs ont du sens",
      "paragraphs": [
        "Une inéquation donne un intervalle mathématique. Un problème réel n'en autorise parfois qu'une partie. Les billets doivent être entiers. Une longueur doit être positive. Un temps ne peut pas être négatif. L'ascenseur donne c ≤ 12,8. Les caisses sont entières, donc le maximum est 12. L'algèbre trouve la frontière. La situation indique comment l'interpréter.",
        "Une bonne réponse remplit trois rôles. Elle écrit l'inéquation. Elle la résout. Elle indique ce que signifie le résultat. « c ≤ 12,8 » seul laisse le lecteur décider du sort de 0,8 caisse. « Au plus 12 caisses » répond à la question. Terminez en nommant la quantité et le sens de la borne.",
        "Surveillez la frontière elle-même. Atteindre la limite exacte peut être accepté ou non. « Pas plus de 400 kg » inclut 400. « Moins de 400 kg » ne l'inclut pas. Associez le symbole aux mots avant de résoudre. Un calcul correct à partir d'une inéquation erronée reste une mauvaise réponse."
      ],
      "taught": {
        "paragraphs": [
          "Une inégalité donne un intervalle mathématique, mais une situation réelle peut n'en autoriser qu'une partie : une contrainte, comme le fait que des billets doivent être des nombres entiers, que des longueurs soient positives ou que des durées ne soient pas négatives, restreint cet intervalle. Pour l'ascenseur, 25c + 80 ≤ 400 donne c ≤ 12.8 ; les caisses sont en nombre entier, donc le maximum est 12 et 13 serait trop lourd. L'algèbre trouve la limite, et la situation dicte comment l'interpréter.",
          "Une réponse complète écrit l'inéquation, la résout et énonce ce qu'elle signifie, par exemple 'au plus 12 caisses' plutôt que 'c ≤ 12.8'. Soyez attentif aux mots de limite : 'pas plus de 400 kg' inclut 400, alors que 'moins de 400 kg' ne l'inclut pas. Faites correspondre le symbole aux mots avant de résoudre, car un calcul correct à partir d'une mauvaise inéquation reste faux."
        ],
        "keyTerms": [
          "contrainte",
          "nombre entier",
          "limite"
        ],
        "question": "Un ascenseur peut porter au plus 400 kg. Les caisses pèsent 25 kg et le porteur pèse 80 kg. Quel est le nombre entier maximum de caisses ?",
        "choices": [
          {
            "text": "12",
            "correct": true,
            "why": "25c + 80 ≤ 400 donne c ≤ 12.8, et les caisses sont entières, donc le maximum est 12."
          },
          {
            "text": "13",
            "correct": false,
            "why": "13 caisses pèsent 325 + 80 = 405 kg, au-dessus de la limite de 400 kg. Le maximum est 12."
          },
          {
            "text": "12.8",
            "correct": false,
            "why": "12.8 est la limite algébrique, pas un nombre entier de caisses. Le nombre entier maximum de caisses est 12."
          },
          {
            "text": "16",
            "correct": false,
            "why": "16 vient de 400 ÷ 25 et ignore les 80 kg du porteur. Inclure le porteur donne c ≤ 12.8, donc 12 caisses."
          }
        ],
        "why": "Résolvez 25c + 80 ≤ 400 pour obtenir c ≤ 12.8, puis prenez le plus grand nombre entier, 12.",
        "rule": "Une inéquation donne l'intervalle mathématique, puis la situation réelle décide quelles valeurs ont du sens, comme les nombres entiers ou une quantité positive.",
        "formula": {
          "notation": "25c + 80 ≤ 400\n−80: 25c ≤ 320\n÷25: c ≤ 12.8\ncaisses entières : c ≤ 12\nvérification c = 12: 25(12) + 80 = 380 ≤ 400\nvérification c = 13: 25(13) + 80 = 405 > 400",
          "meaning": "L'inéquation résolue donne un intervalle, et le contexte peut le restreindre davantage, par exemple en exigeant un nombre entier. Vérifiez la valeur limite dans la situation initiale.",
          "example": "Au plus 400 kg inclut 400 kg, donc ≤ est correct. La réponse c ≤ 12.8 est arrondie à 12 car 13 caisses dépasseraient la limite."
        },
        "quickGo": {
          "prompt": "L'entrée d'une sortie scolaire coûte 5 £ par élève et le car coûte 40 £. Le budget est de 160 £. Quel est le plus grand nombre d'élèves ?",
          "choices": [
            {
              "text": "24",
              "correct": true,
              "why": "Résolvez 5n + 40 ≤ 160 : alors 5n ≤ 120 et n ≤ 24, donc au plus 24 élèves."
            },
            {
              "text": "32",
              "correct": false,
              "why": "32 vient de 160 ÷ 5 et ignore le car à 40 £. Soustraire le car donne 5n ≤ 120, donc n ≤ 24."
            },
            {
              "text": "25",
              "correct": false,
              "why": "25 élèves coûtent 125 + 40 = 165, au-dessus du budget de 160 £. Le plus grand nombre est 24."
            },
            {
              "text": "120",
              "correct": false,
              "why": "120 est l'argent restant pour les billets après le car. Divisez 120 par 5 pour obtenir 24 élèves."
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
      "kind": "maths.number-line",
      "body": "x est le nombre inconnu, sans unité. Un disque plein en 5 avec une flèche vers la gauche montre x ≤ 5 ; un disque vide en 3 avec une flèche vers la droite montre x > 3.",
      "notation": "x ≤ 5 : disque plein en 5, flèche à gauche   ·   x > 3 : disque vide en 3, flèche à droite",
      "caption": "Le cercle et la flèche sont deux affirmations distinctes. Un disque plein avec la flèche pointant dans la mauvaise direction décrit un ensemble différent. Lisez les deux à partir des symboles."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "x est le nombre inconnu, sans unité. Résoudre −3x + 2 > 11 donne x < −3 : soustraire 2 conserve le signe, et diviser par −3 l'inverse.",
      "notation": "−3x + 2 > 11   →   −3x > 9   →   x < −3",
      "caption": "Soustraire 2 conserve le sens. Diviser par −3 l'inverse, car chaque point passe de l'autre côté de zéro."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x est le nombre inconnu, sans unité. L'inéquation encadrée −2 ≤ 2x + 4 < 10 donne −3 ≤ x < 3 : soustraire 4 aux trois parties, puis diviser par 2.",
      "notation": "−2 ≤ 2x + 4 < 10   →   −6 ≤ 2x < 6   →   −3 ≤ x < 3",
      "caption": "Les entiers sont −3, −2, −1, 0, 1 et 2. Trois est exclu car le signe supérieur est strict. −3 est inclus car le signe inférieur permet l'égalité."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "La droite graduée montre la règle du changement de sens : multiplier 1 < 2 par −1 réfléchit les deux nombres par rapport à zéro et donne −1 > −2.",
      "notation": "1 < 2   ·   multiplier par −1   ·   −1 > −2",
      "caption": "Le plus petit nombre devient le plus grand après la réflexion. Chaque paire de valeurs se réfléchit de la même manière. C'est pourquoi le signe s'inverse lorsque vous multipliez ou divisez par un négatif."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Résoudre 4x − 3 ≤ 17 et décrire la solution sur une droite graduée.",
      "steps": [
        {
          "move": "Ajouter 3 aux deux membres : 4x ≤ 20.",
          "why": "Ajouter la même quantité aux deux membres les déplace également. L'ordre ne change pas."
        },
        {
          "move": "Diviser les deux membres par 4 : x ≤ 5.",
          "why": "Diviser par un nombre positif conserve le sens. Les deux membres diminuent du même facteur."
        },
        {
          "move": "Tracer un disque plein en 5 avec une flèche pointant vers la gauche.",
          "why": "Le disque plein indique que 5 convient. La flèche montre que les valeurs plus petites conviennent aussi."
        },
        {
          "move": "Vérifier 5 et 6. 4 × 5 − 3 = 17 fonctionne. 4 × 6 − 3 = 21 ne fonctionne pas.",
          "why": "Une valeur à l'intérieur et une à l'extérieur testent la frontière et la flèche."
        }
      ],
      "answer": "x ≤ 5"
    },
    {
      "id": "w2",
      "prompt": "Résoudre −3x + 2 > 11.",
      "steps": [
        {
          "move": "Soustraire 2 des deux membres : −3x > 9.",
          "why": "La soustraction revient à ajouter un nombre négatif. Elle n'inverse pas l'ordre, donc le signe reste."
        },
        {
          "move": "Diviser les deux membres par −3 et inverser le signe : x < −3.",
          "why": "Diviser par un négatif réfléchit chaque point. La comparaison doit donc aussi s'inverser."
        },
        {
          "move": "Vérifier x = −4 : 12 + 2 = 14. Et 14 > 11 est vrai. Vérifier x = 0 : 2 > 11 est faux. La frontière est x = −3, et le côté vrai est en dessous.",
          "why": "Une valeur de chaque côté de la frontière confirme la direction et la position."
        }
      ],
      "answer": "x < −3"
    },
    {
      "id": "w3",
      "prompt": "Une sortie scolaire coûte 5 £ par élève pour l'entrée. Le car coûte 40 £. Le budget total est de 160 £. Écrire une inéquation pour le nombre d'élèves n. La résoudre. Indiquer le plus grand nombre possible d'élèves.",
      "steps": [
        {
          "move": "Écrire le coût total sous la forme 5n + 40 et exiger qu'il soit au plus de 160 : 5n + 40 ≤ 160.",
          "why": "Le coût d'entrée augmente avec les élèves. Les frais de car sont fixes. Le budget fixe la limite supérieure."
        },
        {
          "move": "Soustraire 40 des deux membres : 5n ≤ 120.",
          "why": "Cela enlève les frais fixes. Ce qui reste paie les billets des élèves. La soustraction conserve le signe."
        },
        {
          "move": "Diviser par 5 : n ≤ 24.",
          "why": "Diviser par un nombre positif conserve le sens. La réponse est le nombre maximal de billets d'élèves."
        },
        {
          "move": "Le plus grand nombre entier d'élèves est 24, avec un coût total de 5 × 24 + 40 = 160.",
          "why": "Les élèves viennent en nombres entiers. Une vérification à la frontière montre que le budget est utilisé exactement."
        }
      ],
      "answer": "5n + 40 ≤ 160, donc n ≤ 24 ; au plus 24 élèves."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Le signe s'inverse uniquement lorsque la variable est négative.",
      "whyItFails": "Le signe s'inverse lorsque vous multipliez ou divisez par un nombre négatif. Peu importe que la variable soit négative. Diviser 4x ≤ 20 par 4 positif conserve le sens. Diviser −4x ≤ 20 par −4 l'inverse en x ≥ −5. Regardez le nombre par lequel vous divisez, et non la réponse.",
      "correction": "Regardez le nombre par lequel vous multipliez ou divisez. Un nombre négatif inverse le signe. Un positif le laisse inchangé. L'addition et la soustraction ne l'inversent jamais.",
      "contrast": {
        "wrong": "−4x ≤ 20 devient x ≤ −5 car la réponse est négative",
        "right": "−4x ≤ 20 devient x ≥ −5 car les deux membres sont divisés par −4"
      }
    },
    {
      "id": "m2",
      "belief": "Le cercle est toujours ouvert, car l'énoncé est une inéquation.",
      "whyItFails": "Le cercle montre si la frontière elle-même est comprise. Il n'indique pas que l'énoncé est une inéquation. Pour x ≤ 5, la frontière 5 satisfait l'inéquation, donc le disque est plein. Pour x < 5, ce n'est pas le cas, donc le disque est ouvert. Un cercle ouvert exclurait 5 alors que 5 appartient à l'ensemble.",
      "correction": "Associez le cercle au symbole. Remplissez-le pour ≤ ou ≥. Laissez-le ouvert pour < ou >. Testez ensuite la valeur de la frontière dans l'expression initiale.",
      "contrast": {
        "wrong": "x ≤ 5 est représenté avec un cercle ouvert en 5",
        "right": "x ≤ 5 est représenté avec un disque plein en 5 et une flèche vers la gauche"
      }
    },
    {
      "id": "m3",
      "belief": "Une inéquation encadrée peut être résolue en modifiant uniquement la partie centrale.",
      "whyItFails": "Les deux comparaisons lient la partie centrale aux deux parties extérieures. Ne modifier que le milieu rompt ce lien. Les inéquations décrivent alors un intervalle différent. Soustraire 4 de 2x seul dans −2 ≤ 2x + 4 < 10 compare les mauvaises choses.",
      "correction": "Appliquez chaque étape aux trois parties. Si vous divisez par un négatif, inversez les deux signes. Les deux comparaisons ont été réfléchies.",
      "contrast": {
        "wrong": "−2 ≤ 2x + 4 < 10 est résolu en soustrayant 4 uniquement à 2x",
        "right": "−2 ≤ 2x + 4 < 10 devient −6 ≤ 2x < 6, puis −3 ≤ x < 3"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Résoudre 7x + 2 < 30.",
      "hint": "Soustraire 2 des deux membres. Puis diviser par 7 positif. Le sens ne doit pas changer.",
      "answer": "x < 4",
      "feedback": {
        "correct": "Soustraire 2 : 7x < 28. Diviser par 7 : x < 4. La frontière 4 est ouverte car le signe est strict.",
        "incorrect": "Les étapes donnent 7x < 28, puis x < 4. Diviser par 7 positif n'inverse pas le signe. Le cercle en 4 est ouvert car le signe est <, et non ≤."
      }
    },
    {
      "id": "p2",
      "prompt": "Résoudre −2x ≥ 10.",
      "hint": "Diviser les deux membres par −2. Déterminez le sens avant d'écrire la réponse.",
      "answer": "x ≤ −5",
      "feedback": {
        "correct": "Diviser par un négatif inverse l'ordre. Donc −2x ≥ 10 devient x ≤ −5. Vérifier x = −6 : −2 × −6 = 12, et 12 ≥ 10 est vrai.",
        "incorrect": "Diviser par −2 inverse le signe. La réponse est x ≤ −5, et non x ≥ −5. La vérification pour x = −6 fonctionne. La vérification pour x = 0 échoue."
      }
    },
    {
      "id": "p3",
      "prompt": "Résoudre 1 < 3x − 5 ≤ 13. Énumérer les solutions entières.",
      "hint": "Ajouter 5 aux trois parties. Diviser ensuite les trois par 3. Notez quelles extrémités sont incluses.",
      "answer": "2 < x ≤ 6, donc les solutions entières sont 3, 4, 5 et 6.",
      "feedback": {
        "correct": "Ajouter 5 donne 6 < 3x ≤ 18. Diviser par 3 donne 2 < x ≤ 6. L'extrémité inférieure est exclue et l'extrémité supérieure est incluse.",
        "incorrect": "Chaque partie doit changer. 1 + 5 < 3x ≤ 13 + 5 donne 6 < 3x ≤ 18. Puis 2 < x ≤ 6. Les entiers commencent à 3, car 2 est exclu. Ils incluent 6, car ≤ l'inclut."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Résoudre −5x ≥ 20.",
      "modelAnswer": "x ≤ −4",
      "marking": [
        "Divise les deux côtés par −5 et inverse le sens de l'inégalité.",
        "Donne la solution x ≤ −4 et conserve la borne négative."
      ],
      "check": {
        "accepted": [
          "x ≤ −4",
          "x<=-4",
          "x ≤ -4"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un apprenant résout −4x + 3 < 19 et écrit x < −4. Expliquer l'erreur. Donner la solution correcte. Utiliser une valeur test pour justifier le sens.",
      "modelAnswer": "L'apprenant a correctement soustrait 3 pour obtenir −4x < 16, mais il a ensuite divisé par −4 sans inverser l'inégalité. La solution correcte est x > −4. Tester x = 0 donne 3 < 19, ce qui est vrai, et 0 est supérieur à −4. Tester x = −5 donne 23 < 19, ce qui est faux, et −5 est inférieur à −4. Le sens doit donc être supérieur à, et non inférieur à.",
      "marking": [
        "Identifie l'inversion manquante lors de la division par −4.",
        "Donne la solution correcte x > −4.",
        "Utilise une valeur test à l'intérieur et à l'extérieur de l'intervalle pour justifier le sens."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Combien de valeurs entières satisfont −1 ≤ 2x + 3 < 9 ?",
      "modelAnswer": "5",
      "marking": [
        "Résout l'inégalité composée pour obtenir −2 ≤ x < 3.",
        "Compte les entiers −2, −1, 0, 1 et 2, ce qui donne 5 valeurs après avoir exclu 3."
      ],
      "check": {
        "accepted": [
          "5",
          "five"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Une camionnette de livraison peut transporter au plus 900 kg. Elle transporte déjà un conducteur de 150 kg et de l'équipement. Chaque boîte a une masse de 32 kg. Écrire et résoudre une inégalité pour b. Indiquer le nombre maximal de boîtes pouvant être chargées. Puis expliquer comment la réponse change avec des boîtes de 35 kg.",
      "whyItTransfers": "L'apprenant doit construire l'inégalité à partir d'une contrainte de capacité, la résoudre avec un coefficient positif, et arrondir à l'entier inférieur car les boîtes sont entières. La deuxième partie modifie un paramètre et demande une comparaison, testant si l'apprenant comprend la borne plutôt que de mémoriser la première réponse.",
      "answer": "La charge est 150 + 32b, donc 150 + 32b ≤ 900. Soustraire 150 : 32b ≤ 750. Diviser par 32 : b ≤ 23.4375, donc au plus 23 boîtes. Avec des boîtes de 35 kg, 150 + 35b ≤ 900 donne 35b ≤ 750 et b ≤ 21.428..., donc au plus 21 boîtes. Les boîtes plus lourdes réduisent le maximum de deux car chacune utilise plus de la même capacité restante.",
      "marking": [
        "Écrit 150 + 32b ≤ 900 et la résout correctement.",
        "Arrondit à 23 boîtes entières et explique pourquoi une fraction de boîte n'est pas autorisée.",
        "Répète le calcul pour 35 kg et obtient 21 boîtes.",
        "Compare les deux réponses et explique le changement en termes de capacité par boîte."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Résoudre 2x + 7 > 15.",
      "answer": "x > 4, car soustraire 7 donne 2x > 8 et diviser par 2 préserve le sens.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Quand le sens d'une inégalité s'inverse-t-il ?",
      "answer": "Lorsque les deux côtés sont multipliés ou divisés par un nombre négatif. Ajouter ou soustraire un nombre négatif ne l'inverse pas, et multiplier ou diviser par un nombre positif ne l'inverse pas non plus.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Résoudre −3 ≤ x + 2 < 5 et lister les solutions entières.",
      "answer": "Soustraire 2 de toutes les parties pour obtenir −5 ≤ x < 3. Les entiers sont −5, −4, −3, −2, −1, 0, 1 et 2 ; 3 est exclu.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Savez-vous résoudre une inégalité du premier degré et représenter son ensemble de solutions sur une droite graduée ?",
    "Savez-vous expliquer pourquoi multiplier ou diviser par un nombre négatif inverse l'inégalité ?",
    "Savez-vous résoudre une inégalité composée et lister ses solutions entières ?",
    "Savez-vous vérifier une solution d'inégalité avec des valeurs à l'intérieur et à l'extérieur de l'intervalle ?",
    "Savez-vous transformer une contrainte réelle en inégalité et interpréter la réponse dans le contexte ?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Chaque solution sur droite graduée est également énoncée en toutes lettres, par exemple toutes les valeurs inférieures ou égales à cinq, et chaque symbole d'inégalité est lu par son nom plutôt que comme un caractère."
    },
    {
      "need": "colour-vision",
      "alternative": "Les bornes incluses et exclues sont distinguées par des cercles pleins ou vides et par les mots dans la légende, et non uniquement par la couleur."
    },
    {
      "need": "dyslexia",
      "alternative": "La règle de l'inversion du signe est présentée sous forme de ligne avant-après avec l'opération nommée entre les deux, afin que l'inversion ne soit pas noyée dans un paragraphe."
    },
    {
      "need": "motor",
      "alternative": "Les solutions sont saisies au clavier ; aucun déplacement de point le long d'une droite graduée n'est requis."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Écrit pour OpenMind.",
      "reproduction": "none",
      "note": "Tout le texte pédagogique, les exemples, les exercices, les évaluations et le transfert sur la camionnette sont originaux pour OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Portée citée par rapport au contenu disciplinaire officiel des mathématiques GCSE pour les inégalités.",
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

export const FRENCH_TITLE = "Inéquations";
