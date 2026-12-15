import type { AuthoredLesson } from "../../../lesson-contract";

// Batch 43 — version française provisoire de algebra-expressions.
// Traduction fondée sur les programmes français (Éduscol) et les programmes
// francophones africains. Aucun enseignant francophone natif ne l'a encore lue.
export const FRENCH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "algebra-expressions",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Programme de mathématiques, algèbre : notation, réduction des termes semblables et développement de parenthèses",
    "level": "Cycle 4 à la classe de troisième",
    "note": "Périmètre cité d'après le contenu publié du programme de mathématiques. Aucun texte de programme ni de manuel n'est reproduit."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Lis 5x comme un nombre de x. Explique en quoi 5x, 5 + x et x fois x diffèrent.",
      "evidence": "Pour x = 4, l'élève calcule 5x = 20, le distingue de 5 + x = 9, et explique que x multiplié par x donne x² et non 2x."
    },
    {
      "statement": "Simplifie une expression en regroupant les termes qui ont la même lettre. Explique pourquoi des termes différents ne peuvent pas être fusionnés.",
      "evidence": "L'élève simplifie 7x + 4 − 3x + 9 en 4x + 13, regroupe les termes en x séparément des constantes, et rejette 3x + 2y = 5xy par une substitution."
    },
    {
      "statement": "Développe une parenthèse en multipliant chaque terme qu'elle contient. Vérifie la réponse avec une valeur.",
      "evidence": "L'élève développe 3(x + 4) en 3x + 12, explique pourquoi 3x + 4 est trop petit, et vérifie les deux formes pour x = 2 en obtenant 18 dans les deux cas."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "order-ops"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Calcule 3 + 4 × 2.",
        "answer": "11. La multiplication forme une quantité de huit. Le trois est ajouté à cette quantité. Calculer de gauche à droite donnerait 14, ce qui est faux.",
        "targets": [
          "order-ops"
        ]
      },
      {
        "id": "d2",
        "question": "Calcule (3 + 4) × 2.",
        "answer": "14. La parenthèse fait de sept la quantité doublée. C'est un regroupement différent du premier contrôle.",
        "targets": [
          "order-ops"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Une école range ses feutres de tableau blanc dans des boîtes identiques. Chaque boîte contient le même nombre inconnu de feutres. L'étagère porte trois boîtes et quatre feutres isolés. On peut écrire le total 3x + 4. C'est plus court que de dessiner chaque boîte. Cela n'est utile que si l'on peut encore répondre à des questions. Combien y a-t-il de feutres si une boîte en contient six ? Que se passe-t-il si un autre professeur ajoute deux boîtes ? L'expression est une description courte d'une quantité.  Ce n'est pas un code à apprendre.",
    "why": "L'algèbre commence quand un nombre n'est pas encore connu. Il faut quand même le compter, le combiner et le comparer. Une lettre est un nom pour ce nombre. Le nombre devant la lettre indique combien de copies on a. Un même problème peut donner à la lettre des valeurs différentes. Dans une expression, la lettre représente une seule valeur. Trois gestes découlent de cette idée. Regrouper les termes qui décrivent le même genre de chose. Développer une parenthèse qui multiplie une quantité entière.  Remplace la lettre par une valeur pour vérifier que l'expression garde le même sens."
  },
  "explanation": [
    {
      "heading": "Une lettre est un nombre qui porte un nom",
      "paragraphs": [
        "Dans 5x, le 5 s'appelle le coefficient. Le x est l'inconnue. L'expression signifie cinq copies de x additionnées. Si x vaut 4, la valeur est 20. Cela ne signifie pas cinq suivi de quatre. Cela ne signifie pas non plus cinq plus quatre. Le coefficient indique combien de copies de l'inconnue on a. La lettre indique quelle inconnue est comptée. Donc 5x et 5 + x sont des expressions différentes. Elles contiennent les deux mêmes symboles, mais pas la même quantité.",
        "Une lettre peut être une variable. Une variable est un nombre qui change selon le cas. Une lettre peut aussi être une inconnue. Une inconnue est un nombre que tu n'as pas encore trouvé. Un cahier coûte 3 £. Le prix de n cahiers est 3n. Ici n est une variable, parce que le nombre de cahiers peut changer. Prends maintenant trois boîtes et quatre stylos isolés, avec vingt-deux stylos en tout. Ici x est une inconnue, parce qu'il y a une seule valeur à trouver. L'algèbre fonctionne de la même façon dans les deux cas. Remplace par une valeur, et l'expression devient un nombre. Garde ce sens en vue. Tu ne traiteras pas x comme un objet. Tu ne liras pas x comme une façon courte d'écrire le chiffre 1."
      ]
    },
    {
      "heading": "Seuls les termes semblables peuvent être comptés ensemble",
      "paragraphs": [
        "Les termes sont les parties d'une expression. L'addition et la soustraction les séparent. Dans 7x + 4 − 3x + 9, il y a quatre termes. Deux sont des termes en x. Deux sont des constantes. Les termes en x sont semblables, parce que leur partie littérale est exactement la même. Les constantes sont aussi semblables, parce qu'elles n'ont pas de partie littérale. Regroupe 7x et −3x pour obtenir 4x. Regroupe 4 et 9 pour obtenir 13. L'expression se simplifie en 4x + 13. L'ordre des termes ne change pas la valeur. Regrouper les familles rend le comptage facile à voir.",
        "Des termes qui ont des lettres différentes ne peuvent pas être fusionnés. On ne peut pas additionner leurs coefficients. Dans 3x + 2y, x et y sont des inconnues différentes. L'expression compte trois d'une chose et deux d'une autre. Elle reste donc 3x + 2y. Écrire 5xy invente un produit qui n'était pas dans la question. La substitution montre vite l'erreur. Prends x = 2 et y = 2. L'expression de départ vaut 10. L'expression 5xy vaut 20. La même règle sépare x et x². Un x est une longueur. x² est une aire. Donc 3x + 2x² ne peut pas devenir 5x² ni 5x au cube. Les parties littérales nomment des quantités de tailles différentes."
      ]
    },
    {
      "heading": "Développer multiplie toute la parenthèse",
      "paragraphs": [
        "Une parenthèse regroupe des termes en une seule quantité. Dans 3(x + 4), toute la quantité x + 4 est triplée. Donc x et 4 sont tous deux triplés. Cela donne 3x + 12. Le modèle d'aire montre pourquoi. Dessine un rectangle de hauteur trois unités. Coupe sa largeur en une partie notée x et une partie notée 4. La grande cellule a pour aire 3x. La cellule étroite a pour aire 12. L'aire totale est la somme des deux cellules. Développer écrit séparément les aires des deux cellules. Nommer le rectangle entier en une fois fait le même travail en une étape.",
        "La règle fonctionne aussi avec une soustraction dans la parenthèse. Elle fonctionne aussi quand le facteur est négatif. Dans 4(2x − 3), le 4 multiplie 2x et −3. Cela donne 8x − 12. Dans −2(x + 5), le signe moins appartient au facteur. Les deux produits changent de signe, donc la réponse est −2x − 10. Une bonne vérification consiste à remplacer par un nombre après avoir développé. Prends x = 1. Alors 4(2x − 3) vaut 4 × (−1) = −4. Et 8x − 12 vaut 8 − 12 = −4. Si les deux valeurs diffèrent, un terme a été oublié ou un signe perdu."
      ]
    },
    {
      "heading": "La substitution montre que l'expression garde le même sens",
      "paragraphs": [
        "Substituer signifie remplacer chaque copie de la lettre par un nombre. Puis on calcule le résultat. Calculer, c'est trouver sa valeur. C'est le test le plus direct d'une simplification. L'expression de départ et l'expression simplifiée doivent donner la même valeur pour tout nombre autorisé. Prends 7x + 4 − 3x + 9 et sa simplification 4x + 13. Pour x = 2, l'expression de départ donne 21 : 14 + 4 − 6 + 9. L'expression simplifiée donne 8 + 13 = 21. Suppose qu'un élève ait écrit 4x + 9. La valeur serait alors 17. La vérification trouve tout de suite la constante manquante.",
        "La substitution transforme aussi une expression en outil. Prends un rectangle. Sa largeur est x centimètres. Sa longueur est le double de la largeur plus cinq centimètres. Le périmètre est 2x + 2(2x + 5). Cela se simplifie en 6x + 10. Pour x = 8, le périmètre est 58 centimètres. L'algèbre n'a pas changé le rectangle. Elle a rendu la relation assez courte pour être calculée, comparée et réutilisée. La dernière substitution n'est pas un supplément. Elle relie l'expression à la quantité qu'elle décrit."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Un coefficient compte les copies d'une même inconnue. Trois boîtes et quatre jetons isolés, c'est trois copies de x plus quatre. Ce ne sont pas les chiffres trois et quatre écrits côte à côte.",
      "notation": "3x + 4",
      "caption": "Le 3 dit qu'il y a trois boîtes. Le x nomme ce qu'il y a dans une boîte. Le 4 compte des jetons isolés : c'est une famille séparée. Il ne peut pas être fusionné avec les boîtes."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Un rectangle de hauteur trois unités a pour largeurs x et 4. Il se coupe en deux cellules. Les aires des cellules sont 3x et 12. L'aire totale est leur somme.",
      "notation": "3(x + 4) = 3 × x + 3 × 4 = 3x + 12",
      "caption": "Le modèle d'aire montre pourquoi chaque terme de la parenthèse est multiplié. Le 12 n'est pas un supplément. C'est l'aire de la deuxième cellule.",
      "figure": {
        "spec": {
          "kind": "rectangle",
          "widthParts": [
            {
              "units": 1,
              "label": "x"
            },
            {
              "units": 4,
              "label": "4"
            }
          ],
          "heightParts": [
            {
              "units": 3,
              "label": "3"
            }
          ]
        },
        "caption": "Trois lignes de hauteur 3 couvrent une bande de largeur x et une bande de largeur 4. Les deux aires sont 3x et 12. Le rectangle entier vaut 3x + 12. La parenthèse décrit la même quantité. On peut lire le total sur le dessin."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Pour réduire, on regroupe d'abord par partie littérale. Les termes en x et les constantes sont comptés dans des familles séparées. Ensuite, on les écrit ensemble.",
      "notation": "7x + 4 − 3x + 9 = (7x − 3x) + (4 + 9) = 4x + 13",
      "caption": "Les termes en x donnent quatre copies de x. Les constantes donnent treize. Les deux résultats restent séparés, parce qu'ils décrivent des genres de quantités différents."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Simplifie 7x + 4 − 3x + 9.",
      "steps": [
        {
          "move": "Regroupe les termes en x. Regroupe les constantes. On obtient 7x − 3x et 4 + 9.",
          "why": "Seuls les termes qui ont la même partie littérale peuvent être comptés ensemble. Regrouper d'abord rend plus difficile la fusion accidentelle d'un terme en x avec une constante."
        },
        {
          "move": "Soustrais les coefficients de x : 7 − 3 = 4. Les termes en x donnent 4x.",
          "why": "Les coefficients comptent des copies de la même inconnue. Leurs nombres se soustraient. La partie littérale reste x."
        },
        {
          "move": "Additionne les constantes : 4 + 9 = 13. L'expression simplifiée est 4x + 13.",
          "why": "Les constantes forment une famille séparée, donc 13 reste une constante. La réponse garde le 4 des termes en x et le 13 des constantes."
        }
      ],
      "answer": "4x + 13"
    },
    {
      "id": "w2",
      "prompt": "Développe et simplifie 3(2x − 5) + 4x.",
      "steps": [
        {
          "move": "Multiplie les deux termes de la parenthèse par 3. 3 × 2x = 6x, et 3 × (−5) = −15.",
          "why": "La parenthèse est une quantité que l'on triple. Chaque terme à l'intérieur est triplé. Multiplier seulement 2x laisserait −5 à sa taille d'origine."
        },
        {
          "move": "Écris le développement 6x − 15 + 4x. Puis regroupe les termes en x.",
          "why": "6x et 4x sont des termes semblables. −15 est une constante. Les termes semblables donnent 6x + 4x = 10x."
        },
        {
          "move": "L'expression simplifiée est 10x − 15. Vérifie pour x = 2. L'expression de départ donne 3(−1) + 8 = 5. La réponse donne 20 − 15 = 5.",
          "why": "Les deux formes donnent la même valeur. Cela confirme que le développement et la réduction ont conservé l'expression. La réponse garde le 10 des termes en x et le 15 de la constante."
        }
      ],
      "answer": "10x − 15"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "3x + 2y se simplifie en 5xy, parce qu'on additionne les coefficients et qu'on joint les lettres.",
      "whyItFails": "Additionner compte combien de copies de chaque genre on a. Les lettres x et y sont des genres différents, donc leurs nombres ne peuvent pas être fusionnés. Joindre les lettres transforme aussi une somme en un produit qui n'existait pas. Prends x = 2 et y = 2. L'expression de départ vaut 10. Le produit 5xy vaut 20.",
      "correction": "Garde séparés les termes qui ont des lettres différentes. Laisse 3x + 2y tel quel. Puis remplace par une valeur dans l'expression de départ et dans la simplification proposée. Les valeurs seront différentes.",
      "contrast": {
        "wrong": "3x + 2y = 5xy",
        "right": "3x + 2y reste 3x + 2y, parce que x et y sont des termes différents"
      }
    },
    {
      "id": "m2",
      "belief": "3(x + 4) se développe en 3x + 4, parce que le 3 ne multiplie que le x.",
      "whyItFails": "La parenthèse regroupe x + 4 en une seule quantité. Le 3 multiplie toute cette quantité. Le 4 fait partie du groupe, donc il est multiplié aussi. Pour x = 2, la vraie valeur est 18. L'expression 3x + 4 donne 10.",
      "correction": "Dessine les deux cellules du modèle d'aire. Ou écris la multiplication sur les deux termes : 3 × x plus 3 × 4. Puis remplace par une valeur dans la parenthèse et dans le développement. Un écart signifie qu'un terme a été oublié.",
      "contrast": {
        "wrong": "3(x + 4) = 3x + 4",
        "right": "3(x + 4) = 3x + 12"
      }
    },
    {
      "id": "m3",
      "belief": "x multiplié par x donne 2x, parce que les deux termes en x additionnent leurs coefficients.",
      "whyItFails": "La multiplication et l'addition sont deux opérations différentes. Deux copies de x additionnées donnent 2x. Deux copies multipliées donnent x², parce que la lettre est utilisée deux fois comme facteur. Pour x = 3, 2x vaut 6. x² vaut 9.",
      "correction": "Demande-toi si l'expression compte des copies ou multiplie des facteurs. Utilise le modèle d'aire pour un produit. Un carré de côté x a pour aire x², et non deux fois x. Écris le coefficient et la puissance à des places séparées.",
      "contrast": {
        "wrong": "x × x = 2x",
        "right": "x × x = x², tandis que x + x = 2x"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Simplifie 5x + 8 − 2x + 3.",
      "hint": "Sépare les termes en x des constantes avant tout calcul. Seuls les termes de la même famille peuvent être combinés.",
      "answer": "Les termes en x donnent 5x − 2x = 3x, et les constantes donnent 8 + 3 = 11, donc l'expression est 3x + 11.",
      "feedback": {
        "correct": "Tu as regroupé chaque famille séparément et tu as empêché le terme en x et la constante de fusionner.",
        "incorrect": "Regroupe 5x et −2x, puis regroupe 8 et 3. Les deux résultats restent séparés : 3x + 11, et non 14x."
      }
    },
    {
      "id": "p2",
      "prompt": "Développe 2(3x + 4).",
      "hint": "Le 2 multiplie toute la parenthèse, donc il doit atteindre 3x et 4.",
      "answer": "2 × 3x = 6x et 2 × 4 = 8, donc le développement est 6x + 8. Vérifie pour x = 1 : 2(7) = 14 et 6 + 8 = 14.",
      "feedback": {
        "correct": "Les deux termes de la parenthèse ont été multipliés, et la substitution donne la même valeur dans les deux formes.",
        "incorrect": "Multiplie aussi le 4, et pas seulement 3x. La parenthèse est une quantité doublée, donc 2(3x + 4) = 6x + 8, et non 6x + 4."
      }
    },
    {
      "id": "p3",
      "prompt": "Calcule 4x − 3 pour x = −2.",
      "hint": "Mets la valeur négative entre parenthèses avant de multiplier, pour que le signe suive le nombre. La multiplication se fait avant la soustraction.",
      "answer": "4 × (−2) − 3 = −8 − 3 = −11. La valeur négative rend le premier terme négatif, et soustraire encore trois donne −11.",
      "feedback": {
        "correct": "Tu as remplacé la valeur négative avec son signe et tu as terminé la multiplication avant de soustraire.",
        "incorrect": "Écris d'abord 4 × (−2), qui vaut −8, puis soustrais 3 : −8 − 3 = −11. Écrire 4 × −2 sans parenthèses fait perdre le signe."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Explique pourquoi 3x + 2y ne peut pas devenir 5xy. Beaucoup d'élèves développent 3(x + 4) en 3x + 4. Explique pourquoi le bon développement est 3x + 12. Utilise une substitution dans au moins une réponse.",
      "modelAnswer": "Les termes 3x et 2y ont des lettres différentes. Ils décrivent des genres de quantités différents, donc leurs nombres ne peuvent pas être additionnés. Écrire 5xy transforme leur somme en produit. Pour x = 2 et y = 2, l'expression de départ vaut 10. Le produit 5xy vaut 20. La simplification proposée a donc changé la valeur. Dans 3(x + 4), la parenthèse regroupe x + 4 en une seule quantité. Le 3 multiplie tout le groupe, donc les deux termes sont triplés. Cela donne 3x + 12. Pour x = 2, la parenthèse donne 18.  L'expression 3x + 12 donne aussi 18. L'expression 3x + 4 ne donne que 10. Le modèle d'aire montre la même chose. Le 12 est l'aire de la deuxième cellule, pas un supplément.",
      "marking": [
        "Dit que x et y sont des termes différents, donc leurs coefficients ne peuvent pas être additionnés.",
        "Explique que 5xy est un produit et non une somme, et justifie la distinction par une substitution.",
        "Explique que le facteur multiplie toute la parenthèse, et pas seulement son premier terme.",
        "Développe correctement en 3x + 12 et utilise une substitution ou un modèle d'aire pour confirmer la valeur."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Simplifie 8x + 5 − 3x + 2.",
      "modelAnswer": "5x + 7",
      "marking": [
        "Regroupe les termes en x : 8x − 3x = 5x.",
        "Regroupe les constantes : 5 + 2 = 7, et garde les deux familles séparées."
      ],
      "check": {
        "accepted": [
          "5x + 7",
          "5x+7"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Développe 4(2x − 3).",
      "modelAnswer": "8x − 12",
      "marking": [
        "Multiplie 4 par 2x pour obtenir 8x.",
        "Multiplie 4 par −3 pour obtenir −12, en gardant le signe négatif."
      ],
      "check": {
        "accepted": [
          "8x - 12",
          "8x−12",
          "8x-12"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Un rectangle a pour largeur x centimètres et pour longueur 2x + 5 centimètres. Écris une expression de son périmètre et simplifie-la. Puis calcule le périmètre pour x = 8.",
      "whyItTransfers": "La leçon simplifie des expressions et développe une parenthèse dans un exemple résolu. Ici, l'élève doit choisir la structure du périmètre, former deux copies de chaque dimension, développer la parenthèse, réduire les termes obtenus, puis calculer l'expression simplifiée dans la situation de départ. L'algèbre est familière ; la quantité et l'ordre des étapes ne sont pas donnés.",
      "answer": "Le périmètre est 2x + 2(2x + 5). En développant, on obtient 2x + 4x + 10, qui se simplifie en 6x + 10. Pour x = 8, le périmètre vaut 6 × 8 + 10 = 48 + 10 = 58 centimètres. Une vérification avec les dimensions donne une largeur de 8 cm et une longueur de 21 cm, donc 2(8 + 21) = 58 cm.",
      "marking": [
        "Forme le périmètre comme deux fois la largeur plus deux fois la longueur, au lieu d'additionner une seule fois chaque dimension.",
        "Développe 2(2x + 5) en 4x + 10 et regroupe les termes en x pour obtenir 6x + 10.",
        "Remplace x par 8 dans l'expression simplifiée et obtient 58.",
        "Indique l'unité en centimètres et vérifie le résultat à partir des dimensions réelles."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Simplifie 4x + 3x − 2.",
      "answer": "Les termes en x donnent 7x, tandis que la constante reste séparée, donc l'expression est 7x − 2.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Développe 5(x − 2).",
      "answer": "Le 5 multiplie les deux termes de la parenthèse : 5x − 10. Pour x = 3, la parenthèse vaut 5 et le développement vaut 15 − 10 = 5.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Pourquoi 3x + 2x² n'est-il pas égal à 5x² ?",
      "answer": "Les parties littérales sont différentes : x et x² sont des quantités de tailles différentes, donc leurs coefficients ne peuvent pas être additionnés. Pour x = 2, l'expression de départ vaut 6 + 8 = 14, tandis que 5x² vaut 20.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Un coefficient compte les copies d'une inconnue. 3x signifie trois copies de x. Cela ne signifie pas trois plus x.",
    "Seuls les termes qui ont la même partie littérale peuvent être regroupés. 3x + 2y et 3x + 2x² restent séparés.",
    "Développer multiplie chaque terme de la parenthèse. Donc 3(x + 4) = 3x + 12.",
    "Remplace par une valeur dans l'expression de départ et dans la forme simplifiée. Les deux valeurs doivent être égales."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Chaque expression est lue comme une phrase autant que comme des symboles : 3x est décrit comme trois copies de x, et chaque étape nomme l'opération avant le résultat."
    },
    {
      "need": "low-vision",
      "alternative": "Le modèle d'aire est décrit en mots, et les expressions sont placées dans de grands blocs à fort contraste, sans que le sens repose uniquement sur la couleur ou sur un petit exposant."
    },
    {
      "need": "dyslexia",
      "alternative": "La leçon sépare la famille regroupée du résultat arithmétique sur une ligne distincte, pour que le lecteur n'ait pas à suivre deux genres de termes dans un paragraphe dense."
    },
    {
      "need": "motor",
      "alternative": "Tous les exercices se font au clavier ou par sélection, sans déplacement de termes par glisser-déposer."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Écrit pour OpenMind.",
      "reproduction": "none",
      "note": "Les explications, les exemples, les exercices et l'évaluation sont originaux et appartiennent à OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Périmètre cité d'après le contenu publié du programme de mathématiques pour l'algèbre.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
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
      "translator": "OpenMind research-based French draft; awaiting native French teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};
