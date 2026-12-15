import type { AuthoredLesson } from "../../../lesson-contract";

// Batch 43 — version française provisoire de linear-equations.
// Traduction fondée sur les programmes français (Éduscol) et les programmes
// francophones africains. Aucun enseignant francophone natif ne l'a encore lue.
export const FRENCH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "linear-equations",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Programme de mathématiques, algèbre : résolution d'équations du premier degré",
    "level": "Cycle 4 à la classe de troisième",
    "note": "Périmètre cité d'après le contenu publié du programme de mathématiques. Aucun texte de programme ni de manuel n'est reproduit."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Résous une équation qui demande deux étapes. Défais les étapes dans l'ordre inverse. Explique pourquoi chaque étape s'applique aux deux membres de l'égalité.",
      "evidence": "Pour 4x − 7 = 17, l'élève ajoute 7 aux deux membres, puis divise les deux membres par 4, obtient x = 6 et le vérifie par substitution."
    },
    {
      "statement": "Résous une équation avec x dans les deux membres. Regroupe les termes en x d'un côté. Regroupe les nombres de l'autre côté.",
      "evidence": "Pour 5x + 3 = 2x + 18, l'élève soustrait 2x puis 3, obtient 3x = 15, et explique pourquoi l'équation reste équilibrée."
    },
    {
      "statement": "Construis une équation à partir d'une situation. Résous-la. Dis ce que la réponse signifie dans la situation.",
      "evidence": "Pour un contrat de téléphone avec un abonnement fixe et un tarif par minute, l'élève forme une équation, la résout et donne le nombre de minutes avec son unité."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "algebra-expressions"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Simplifie 3x + 2x − 4.",
        "answer": "5x − 4. Les termes semblables 3x et 2x donnent 5x. La constante −4 ne peut pas rejoindre un terme en x, donc elle reste. Une constante est un nombre sans lettre.",
        "targets": [
          "algebra-expressions"
        ]
      },
      {
        "id": "d2",
        "question": "Développe 3(x + 2).",
        "answer": "3x + 6. Le 3 multiplie les deux termes de la parenthèse. Il ne multiplie pas seulement le x.",
        "targets": [
          "algebra-expressions"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Maya achète trois cahiers et un stylo pour 5 £. Elle paie 20 £ en tout. Combien coûte un cahier ? Essaie des prix si tu veux. L'algèbre est une route plus rapide. Appelons x le prix d'un cahier. La lettre x est l'inconnue. C'est la valeur que tu n'as pas encore trouvée. Alors 3x + 5 = 20. Défais les deux étapes qui ont construit le membre de gauche. Soustrais 5. Divise par 3. Un cahier coûte 5 £. Les deux mêmes gestes résolvent toutes les équations de cette forme.",
    "why": "Une équation est une affirmation. Elle dit que deux membres ont la même valeur. Le signe égal est une balance. Si tu changes un seul membre, l'affirmation n'est plus celle du départ. Résoudre, c'est isoler l'inconnue. Fais la même opération aux deux membres à chaque étape. Défais les étapes dans l'ordre inverse. L'expression a été construite dans un ordre. x a été multiplié par 3, puis 5 a été ajouté. L'addition se défait donc en premier.  Cette leçon traite aussi des inconnues dans les deux membres, des parenthèses et de la vérification par substitution."
  },
  "explanation": [
    {
      "heading": "Une équation est une balance, et chaque geste doit la garder équilibrée",
      "paragraphs": [
        "3x + 5 est une expression. Une expression n'a pas de signe égal. Elle est construite à partir de x en deux gestes. D'abord multiplier x par 3. Puis ajouter 5. L'équation 3x + 5 = 20 dit que le résultat est 20. Pour trouver x, reviens sur tes pas. L'opération qui en défait une autre est son inverse. Retire le 5 qui a été ajouté. Puis défais la multiplication par 3. Chaque geste porte sur un membre entier. Ce n'est pas un symbole qui saute par-dessus le signe égal. Si tu soustrais 5 seulement à gauche, ce membre change de valeur. L'équation est cassée.",
        "Une équation dit que deux expressions sont égales. La même opération s'applique donc aux deux membres. Ajoute 7 aux deux membres de 4x − 7 = 17. Tu obtiens 4x = 24. Les membres restent égaux, parce que tous deux ont augmenté de la même quantité. Divise les deux membres par 4. Tu obtiens x = 6. Ce n'est pas un ensemble de règles. C'est le comportement d'une balance. Cela vaut pour l'addition et la soustraction. Cela vaut aussi pour la multiplication et la division. Le nombre par lequel tu divises ne doit pas être zéro."
      ]
    },
    {
      "heading": "Défais les opérations dans l'ordre inverse",
      "paragraphs": [
        "L'ordre compte. Dans 2x + 9 = 21, x a été multiplié par 2. Puis 9 a été ajouté. L'addition est venue en dernier, donc elle se défait en premier. Soustrais 9 aux deux membres. Tu obtiens 2x = 12. Divise par 2. Tu obtiens x = 6. Si tu divises d'abord par 2, tu obtiens x + 4,5 = 10,5. C'est encore vrai. Mais x n'est pas seul. Tu dois ensuite soustraire 4,5, et les nombres sont plus difficiles.",
        "Le même raisonnement s'applique à un signe moins et à un coefficient négatif. Un coefficient est le nombre devant x. Dans 5 − 2x = 11, le terme en x est soustrait. Ajoute 2x aux deux membres. C'est souvent le premier geste le plus propre. Tu obtiens 5 = 11 + 2x. Soustrais 11. Divise par 2. Tu obtiens x = −3. Plusieurs routes peuvent fonctionner. Chaque route doit garder la balance. Chaque route doit finir avec l'inconnue seule. Une route qui laisse x dans la réponse n'est pas terminée."
      ]
    },
    {
      "heading": "Inconnues dans les deux membres : regroupe d'abord les termes en x",
      "paragraphs": [
        "Quand x apparaît dans les deux membres, regroupe les termes en x d'un côté. Regroupe les nombres de l'autre. Prends 5x + 3 = 2x + 18. Soustrais 2x aux deux membres. Tu obtiens 3x + 3 = 18. Soustrais 3. Tu obtiens 3x = 15. Divise par 3. Tu obtiens x = 5. Pourquoi soustraire 2x et non 5x ? Les deux sont permis. Soustraire le plus petit terme en x laisse un terme en x positif. C'est généralement plus facile. Chaque choix est juste si l'arithmétique est juste.",
        "Une parenthèse regroupe des termes en une seule quantité. Elle ajoute une étape, pas une nouvelle règle. Prends 3(x + 2) = 15. Tu peux d'abord développer. Cela donne 3x + 6 = 15, puis tu résous. Ou tu peux d'abord diviser les deux membres par 3. Cela donne x + 2 = 5. Les deux routes sont correctes. Développe quand la parenthèse est compliquée, ou quand les deux membres ont des parenthèses. Divise d'abord quand le facteur divise exactement l'autre membre. Choisis en regardant les nombres. N'applique pas une seule routine à chaque fois."
      ]
    },
    {
      "heading": "Remplace à la fin : la vérification fait partie de la solution",
      "paragraphs": [
        "Une solution est une valeur qui rend vraie l'équation de départ. Tu as trouvé x = 5 pour 3x + 5 = 20. Remplace x par 5 dans le membre de gauche de l'équation de départ. Remplacer la lettre par un nombre s'appelle substituer. 3 × 5 + 5 = 15 + 5 = 20. Cela correspond au membre de droite. La vérification prend quelques secondes. Elle attrape une erreur de signe, une erreur de calcul et une erreur de regroupement. Elle compte surtout quand l'équation vient d'une situation. L'algèbre peut être juste alors que l'équation décrit la mauvaise chose.",
        "La vérification montre aussi pourquoi « fais-le passer de l'autre côté en changeant son signe » ne suffit pas. Ce conseil fonctionne pour un terme ajouté ou soustrait. Soustraire un terme des deux membres ressemble à un déplacement. Mais cela ne décrit ni une multiplication ni une division. Cela ne donne aucune raison au geste. Nomme l'opération. Dis pourquoi elle s'applique aux deux membres. Tu pourras alors résoudre des équations pour lesquelles le raccourci n'a jamais été conçu."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Commence avec trois sacs et cinq poids sur un plateau. Vingt poids sont sur l'autre plateau. Retire cinq poids de chaque plateau. Partage les quinze poids restants entre les trois sacs.",
      "notation": "3x + 5 = 20  →  3x = 15  →  x = 5",
      "caption": "Chaque flèche est une opération appliquée aux deux membres. La balance reste équilibrée à chaque étape. La dernière équation décrit donc le même x que la première."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Quand x est dans les deux membres, soustrais d'abord le plus petit terme en x. Les termes en x se retrouvent d'un côté. Les nombres se retrouvent de l'autre.",
      "notation": "5x + 3 = 2x + 18  →  3x + 3 = 18  →  3x = 15  →  x = 5",
      "caption": "Soustrais 2x aux deux membres. Le terme en x quitte le membre de droite, et l'égalité reste vraie. Il reste une équation à deux étapes."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Une parenthèse peut être développée ou divisée. Les deux routes donnent la même valeur. Les deux appliquent une opération valide à toute l'équation.",
      "notation": "3(x + 2) = 15  →  3x + 6 = 15  →  x = 3   ·   or   x + 2 = 5  →  x = 3",
      "caption": "Les deux routes semblent différentes, mais toutes deux utilisent la balance. La route la plus courte est un choix sur les nombres. Ce n'est pas une autre règle."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Résous 4x − 7 = 17.",
      "steps": [
        {
          "move": "Ajoute 7 aux deux membres : 4x = 24.",
          "why": "L'expression a été construite en multipliant par 4, puis en soustrayant 7. Ajouter 7 défait la soustraction. Le faire aux deux membres garde la balance."
        },
        {
          "move": "Divise les deux membres par 4 : x = 6.",
          "why": "Diviser par 4 défait la multiplication par 4. L'inconnue est seule maintenant, donc sa valeur est 6."
        },
        {
          "move": "Vérifie par substitution : 4 × 6 − 7 = 24 − 7 = 17.",
          "why": "C'est le membre de droite de l'équation de départ. La valeur satisfait donc l'équation. Une vérification qui reconstruit l'autre membre prouve la réponse. Elle fait plus que répéter le calcul."
        }
      ],
      "answer": "x = 6"
    },
    {
      "id": "w2",
      "prompt": "Résous 5x + 3 = 2x + 18.",
      "steps": [
        {
          "move": "Soustrais 2x aux deux membres : 3x + 3 = 18.",
          "why": "Regrouper les termes en x d'un côté donne la forme à deux étapes que tu sais déjà résoudre. Soustraire 2x est une seule opération sur tout chaque membre."
        },
        {
          "move": "Soustrais 3 aux deux membres : 3x = 15.",
          "why": "Le 3 est maintenant la seule étape qui reste sur le terme en x. Le soustraire laisse 3x seul."
        },
        {
          "move": "Divise les deux membres par 3 : x = 5.",
          "why": "Le coefficient est le nombre devant x. Diviser par ce nombre laisse x seul. La solution est 5."
        },
        {
          "move": "Vérification : 5 × 5 + 3 = 28 et 2 × 5 + 18 = 28.",
          "why": "Les deux membres de l'équation de départ donnent 28. Donc x = 5 satisfait l'équation, et le calcul est cohérent."
        }
      ],
      "answer": "x = 5"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Tu peux soustraire un nombre d'un seul membre, puis faire la même chose plus tard.",
      "whyItFails": "Le signe égal dit que les deux membres ont la même valeur à chaque étape. Si tu changes un seul membre, c'est faux. L'équation que tu résous ensuite est une autre équation. La réponse peut sembler propre. Elle ne satisfait pas l'équation de départ.",
      "correction": "Fais chaque opération sur tout chaque membre. Écris-la sur les deux membres dans ton calcul. Une vérification par substitution révèle tout de suite un geste fait d'un seul côté.",
      "contrast": {
        "wrong": "3x + 5 = 20, donc 3x = 20 et x = 20/3",
        "right": "3x + 5 = 20, donc 3x = 15 et x = 5"
      }
    },
    {
      "id": "m2",
      "belief": "Quand un terme passe de l'autre côté du signe égal, il change toujours de signe. C'est la règle.",
      "whyItFails": "Changer de côté n'est pas une opération. La règle est que la même opération s'applique aux deux membres. Prends un terme ajouté. Le soustraire des deux membres ressemble à un déplacement avec changement de signe. C'est pourquoi le raccourci tient. Il n'explique ni la division, ni la multiplication, ni les parenthèses. Il ne donne aucune raison de vérifier.",
      "correction": "Nomme l'opération inverse. Applique-la aux deux membres. « Soustrais 5 aux deux membres » est une raison. « Fais passer le 5 de l'autre côté » ne décrit que le résultat.",
      "contrast": {
        "wrong": "fais passer 2x de l'autre côté en changeant son signe, donc 5x + 2x = 18 + 3",
        "right": "soustrais 2x aux deux membres, donc 3x + 3 = 18"
      }
    },
    {
      "id": "m3",
      "belief": "3(x + 2) signifie 3x + 2, parce que le 3 ne multiplie que le x.",
      "whyItFails": "La parenthèse regroupe x + 2 en une seule quantité. Le 3 multiplie toute cette quantité. En développant, on obtient 3x + 6. Si le 6 disparaît, l'équation change. La réponse échoue alors à la vérification.",
      "correction": "Multiplie chaque terme de la parenthèse par le facteur extérieur. Essaie x = 1 pour voir l'écart. 3(1 + 2) = 9. Mais 3 × 1 + 2 = 5.",
      "contrast": {
        "wrong": "3(x + 2) = 3x + 2",
        "right": "3(x + 2) = 3x + 6"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Résous 2x + 9 = 21.",
      "hint": "Le 9 a été ajouté en dernier, donc défais-le d'abord. Soustrais 9 aux deux membres, puis divise par 2.",
      "answer": "2x = 12, donc x = 6. Vérification : 2 × 6 + 9 = 21.",
      "feedback": {
        "correct": "Tu as défait l'addition avant la multiplication et vérifié la valeur dans l'équation de départ.",
        "incorrect": "Soustrais d'abord 9 aux deux membres. Diviser avant de retirer le 9 laisse une fraction et n'isole pas x."
      }
    },
    {
      "id": "p2",
      "prompt": "Résous 7x − 4 = 3x + 12.",
      "hint": "Soustrais 3x aux deux membres pour regrouper les termes en x, puis occupe-toi de la constante.",
      "answer": "Soustrais 3x : 4x − 4 = 12. Ajoute 4 : 4x = 16. Divise par 4 : x = 4. Vérification : 7 × 4 − 4 = 24 et 3 × 4 + 12 = 24.",
      "feedback": {
        "correct": "Tu as d'abord regroupé les termes inconnus et tu as gardé l'équation équilibrée pendant les deux opérations.",
        "incorrect": "Soustrais d'abord 3x aux deux membres, ce qui donne 4x − 4 = 12. Ajoute ensuite 4 et divise par 4."
      }
    },
    {
      "id": "p3",
      "prompt": "Résous 2(x + 3) = 14.",
      "hint": "Tu peux d'abord diviser les deux membres par 2, ou développer la parenthèse. Choisis une route et vérifie le résultat.",
      "answer": "Diviser par 2 donne x + 3 = 7, donc x = 4. Autrement, développer donne 2x + 6 = 14, puis 2x = 8 et x = 4. Vérification : 2(4 + 3) = 14.",
      "feedback": {
        "correct": "Tu as utilisé une route valide et vérifié la valeur dans la parenthèse de départ.",
        "incorrect": "Si tu développes, multiplie les deux termes par 2 : 2x + 6, et non 2x + 3. Diviser d'abord les deux membres par 2 évite cette erreur."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Explique pourquoi on retire 5 des deux membres avant de diviser par 3. Explique pourquoi la réponse doit être vérifiée par substitution.",
      "modelAnswer": "L'expression 3x + 5 a été construite en deux étapes. D'abord x a été multiplié par 3. Puis 5 a été ajouté. Pour défaire la construction, inverse d'abord la dernière étape. Soustrais 5 aux deux membres. On obtient 3x = 15. Puis divise les deux membres par 3. On obtient x = 5. Soustraire seulement à gauche casserait la balance. La même opération s'applique donc aux deux membres. Remplace x par 5 dans l'équation de départ. 3 × 5 + 5 = 20. Cela prouve que la valeur satisfait l'équation.  Cela fait plus que convenir à l'équation réarrangée.",
      "marking": [
        "Explique que les opérations sont défaites dans l'ordre inverse à cause de l'ordre dans lequel l'expression a été construite.",
        "Dit que la même opération est appliquée aux deux membres pour conserver l'égalité.",
        "Obtient x = 5 et montre l'équation intermédiaire 3x = 15.",
        "Vérifie en substituant dans l'équation de départ et montre que les deux membres valent 20."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Résous 6x − 5 = 25.",
      "modelAnswer": "x = 5",
      "marking": [
        "Ajoute 5 aux deux membres pour obtenir 6x = 30.",
        "Divise les deux membres par 6 pour obtenir x = 5."
      ],
      "check": {
        "accepted": [
          "x = 5",
          "x=5",
          "5"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Résous 4x + 7 = 2x + 19.",
      "modelAnswer": "x = 6",
      "marking": [
        "Soustrait 2x aux deux membres pour obtenir 2x + 7 = 19.",
        "Soustrait 7 et divise par 2 pour obtenir x = 6."
      ],
      "check": {
        "accepted": [
          "x = 6",
          "x=6",
          "6"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Un contrat de téléphone coûte 25 £ par mois plus 0,10 £ par minute d'appel. Un second contrat coûte 40 £ par mois plus 0,05 £ par minute. Après combien de minutes les deux contrats coûtent-ils la même chose, et quel est ce coût ?",
      "whyItTransfers": "La leçon résout des équations à coefficients numériques. Ici, l'élève doit former les deux expressions à partir d'un tarif, les rendre égales, résoudre l'équation obtenue avec des décimaux dans un membre, puis interpréter la solution comme un nombre de minutes et un coût. La structure est la même, mais l'équation et le sens de la réponse ne sont pas donnés.",
      "answer": "Soit m le nombre de minutes. Le premier contrat coûte 25 + 0,10m et le second 40 + 0,05m. Rends-les égaux : 25 + 0,10m = 40 + 0,05m. Soustrais 0,05m : 25 + 0,05m = 40. Soustrais 25 : 0,05m = 15. Divise par 0,05 : m = 300. Le coût est 25 + 0,10 × 300 = 55 £, et le second contrat donne 40 + 0,05 × 300 = 55 £, donc les deux contrats coïncident à 300 minutes et 55 £.",
      "marking": [
        "Forme correctement les deux expressions, avec l'abonnement fixe et le tarif multiplié par le nombre de minutes.",
        "Rend les expressions égales et regroupe les termes variables d'un côté.",
        "Résout correctement jusqu'à 300 minutes, en traitant le coefficient décimal.",
        "Interprète la solution avec les unités et vérifie le coût dans les deux contrats."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Résous 2x + 7 = 19.",
      "answer": "2x = 12, donc x = 6.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Résous 5x − 3 = 2x + 9.",
      "answer": "Soustrais 2x : 3x − 3 = 9. Ajoute 3 : 3x = 12. Divise par 3 : x = 4.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Pourquoi la même opération doit-elle être appliquée aux deux membres d'une équation ?",
      "answer": "Parce que l'équation affirme que les deux membres sont égaux ; changer un seul membre détruit cette égalité et produit une autre équation.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Une équation est une balance. Chaque opération porte sur tout chaque membre.",
    "Défais les étapes dans l'ordre inverse. Pour 3x + 5 = 20, soustrais 5 avant de diviser par 3.",
    "Quand x est dans les deux membres, regroupe les termes en x d'un côté. Regroupe les nombres de l'autre. Puis résous l'équation à deux étapes.",
    "Remets la réponse dans l'équation de départ. La vérification fait partie de la résolution, ce n'est pas un supplément."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Chaque équation est lue à voix haute comme une opération, en mots et en symboles, et chaque étape est écrite sur sa propre ligne pour que la suite ne se perde pas dans un paragraphe dense."
    },
    {
      "need": "low-vision",
      "alternative": "La balance est décrite en mots et les équations sont placées dans un grand bloc à fort contraste ; aucun sens ne dépend d'un petit exposant ou d'une couleur."
    },
    {
      "need": "dyslexia",
      "alternative": "La leçon utilise un exemple résolu par idée et garde l'opération à gauche de chaque ligne, avec la raison énoncée séparément plutôt qu'intégrée à l'équation."
    },
    {
      "need": "motor",
      "alternative": "Tous les exercices se font au clavier ou par sélection ; aucun déplacement de termes sur une balance n'est demandé."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Écrit pour OpenMind.",
      "reproduction": "none",
      "note": "Toutes les explications, tous les exemples, tous les exercices et toutes les évaluations sont originaux et appartiennent à OpenMind."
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
      "authoredAt": "2026-11-08",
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
