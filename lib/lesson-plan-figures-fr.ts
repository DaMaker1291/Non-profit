import type { FigureSpec } from "./types";

/** French versions of the plan figure shown beside the French lesson audio.
 *  Geometry and numbers match the English plan figure; labels and the caption
 *  are machine translations. No native French teacher has checked them. */
export const FRENCH_PLAN_FIGURES: Record<string, { readonly spec: FigureSpec; readonly caption: string }> = {
  "multiplication": {
    "spec": {
      "kind": "rectangle",
      "widthParts": [
        {
          "units": 3,
          "label": "3"
        }
      ],
      "heightParts": [
        {
          "units": 4,
          "label": "4"
        }
      ],
      "emphasis": [
        "12"
      ]
    },
    "caption": "Quatre rangées de trois chaises, dessinées sous forme de rectangle. Son aire est de 3 × 4 = 12, et tourner le même rectangle sur le côté donne 4 × 3 — les mêmes douze chaises, c'est pourquoi l'ordre des facteurs ne change pas le produit."
  },
  "negatives": {
    "spec": {
      "kind": "number-line",
      "min": -6,
      "max": 10,
      "from": 5,
      "to": 8
    },
    "caption": "Commencez à 5. Supprimer −3 revient à supprimer un mouvement vers la gauche, donc le voyage va à DROITE jusqu'à 8 — la flèche ne tourne pas parce que le panneau le fait."
  },
  "fractions": {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 270,
      "label": "3/4",
      "slices": 4
    },
    "caption": "Trois quarts d'un tout. Le cercle est le 1. La partie ombrée est constituée de trois de ses quatre tranches égales. Un quart est une tranche. Trois d’entre eux font 3/4. Quatre d’entre eux rempliraient le cercle."
  },
  "fraction-ops": {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 240,
      "slices": 6,
      "label": "2/3 = 4/6",
      "showDegrees": false
    },
    "caption": "Deux tiers, coupés en sixièmes : la même quantité ombrée correspond à quatre des six tranches égales, car couper chaque tiers en deux double le nombre et réduit de moitié la taille. Donc 2/3 = 4/6 — et maintenant 5/6 peut y être ajouté directement, car les deux sont comptés en sixièmes."
  },
  "factors-primes": {
    "spec": {
      "kind": "rectangle",
      "widthParts": [
        {
          "units": 6,
          "label": "6"
        }
      ],
      "heightParts": [
        {
          "units": 6,
          "label": "6"
        }
      ]
    },
    "caption": "Un rectangle de 6 x 6 a une aire de 36 : 6 × 6 = 36, donc 6 est un facteur de 36 deux fois. Les autres paires de facteurs sont 1 × 36, 2 × 18, 3 × 12 et 4 × 9 ; chaque paire se multiplie jusqu'à 36 et la factorisation première est 2² × 3²."
  },
  "order-ops": {
    "spec": {
      "kind": "flow",
      "nodes": [
        {
          "id": "expression",
          "label": "3 + 4 × 2²",
          "kind": "start"
        },
        {
          "id": "indices",
          "label": "les indices en premier",
          "detail": "2² = 4"
        },
        {
          "id": "multiply",
          "label": "puis multipliez",
          "detail": "4 × 4 = 16"
        },
        {
          "id": "add",
          "label": "puis ajoutez",
          "detail": "3 + 16 = 19",
          "kind": "end"
        }
      ],
      "edges": [
        {
          "from": "expression",
          "to": "indices"
        },
        {
          "from": "indices",
          "to": "multiply"
        },
        {
          "from": "multiply",
          "to": "add"
        }
      ]
    },
    "caption": "BIDMAS est un ordre, pas une liste : la même expression donne 19 lorsque l'index est évalué en premier, multiplié ensuite et ajouté en dernier. Changer cet ordre donne une réponse différente, c'est pourquoi la séquence est dessinée de gauche à droite en bas de la page."
  },
  "indices-intro": {
    "spec": {
      "kind": "rectangle",
      "widthParts": [
        {
          "units": 2,
          "label": "x"
        }
      ],
      "heightParts": [
        {
          "units": 2,
          "label": "x"
        }
      ]
    },
    "caption": "Un carré de côté x a une aire x² : x × x = x². Multiplier des puissances de même base ajoute les indices, tandis qu'une puissance d'une puissance les multiplie."
  },
  "algebra-expressions": {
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
    "caption": "3(x + 4) comme aire : trois lignes, chacune contenant un x et un 4. Les cellules indiquent 3x et 12 — le 12 est le terme laissé de côté lorsque quelqu'un écrit 3x + 4."
  },
  "algebra-expand": {
    "spec": {
      "kind": "rectangle",
      "heightParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 3,
          "label": "3"
        }
      ],
      "widthParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 2,
          "label": "2"
        }
      ]
    },
    "caption": "(x + 3)(x + 2) dessiné comme quatre lits : x², 2x, 3x et 6. Le terme moyen de la réponse est les deux lits croisés additionnés, et laisser l'un d'eux de côté est exactement la façon dont x² + 6 apparaît à la place."
  },
  "linear-equations": {
    "spec": {
      "kind": "balance",
      "left": {
        "bags": 3,
        "units": 5
      },
      "right": {
        "bags": 0,
        "units": 20
      }
    },
    "caption": "3x + 5 = 20 comme balance : trois sacs et cinq poids contre vingt poids. Retirez les mêmes cinq des deux casseroles, et les trois sacs en contiennent quinze – donc un sac vaut 5."
  },
  "coordinates": {
    "spec": {
      "kind": "axes",
      "xMin": -1,
      "xMax": 4,
      "yMin": -1,
      "yMax": 6,
      "points": [
        {
          "at": [
            0,
            1
          ]
        },
        {
          "at": [
            1,
            3
          ]
        },
        {
          "at": [
            2,
            5
          ]
        }
      ],
      "lines": [
        {
          "from": [
            -1,
            -1
          ],
          "to": [
            2.5,
            6
          ]
        }
      ]
    },
    "caption": "y = 2x + 1 tracé : à partir de (0, 1), chaque pas de 1 monte de 2, donc les points se trouvent sur une ligne droite. Une oscillation dans la ligne serait une erreur arithmétique dans le tableau, pas une découverte."
  },
  "straight-lines": {
    "spec": {
      "kind": "axes",
      "xMin": -1,
      "xMax": 4,
      "yMin": -3,
      "yMax": 6,
      "lines": [
        {
          "from": [
            -1,
            -3
          ],
          "to": [
            3,
            5
          ]
        }
      ],
      "points": [
        {
          "at": [
            0,
            -1
          ],
          "label": "c"
        }
      ],
      "gradient": {
        "from": [
          1,
          1
        ],
        "to": [
          3,
          5
        ]
      }
    },
    "caption": "y = 2x − 1 avec le triangle montée/course dessiné dessus : 2 en travers et 4 vers le haut, donc la pente est de 4 ÷ 2 = 2. La ligne rencontre l'axe vertical en c, un cran en dessous de zéro — c'est le nombre après le x, pas l'endroit où elle croise l'autre axe."
  },
  "quadratics": {
    "spec": {
      "kind": "axes",
      "xMin": -6,
      "xMax": 1,
      "yMin": -2,
      "yMax": 8,
      "curve": {
        "a": 1,
        "b": 5,
        "c": 6
      },
      "points": [
        {
          "at": [
            -2,
            0
          ]
        },
        {
          "at": [
            -3,
            0
          ]
        }
      ],
      "lines": [
        {
          "from": [
            -2.5,
            -2
          ],
          "to": [
            -2.5,
            8
          ],
          "dashed": true
        }
      ]
    },
    "caption": "y = x² + 5x + 6 tiré de ses propres coefficients : il croise l'axe horizontal en −2 et −3, les deux racines que donne la factorisation, et il tourne sur la ligne pointillée exactement à mi-chemin entre elles. Une paire de réponses sans un tel croisement est une paire sur laquelle l'algèbre s'est trompée."
  },
  "surds": {
    "spec": {
      "kind": "surd-square",
      "total": 50,
      "parts": 25
    },
    "caption": "Un carré d'aire 50 coupé en 25 carrés égaux : chaque petit carré a une aire de 2, donc son côté est √2, et le grand carré en compte cinq le long de chaque bord. C'est pourquoi √50 = 5√2 — la racine est le bord du carré dessiné."
  },
  "completing-square": {
    "spec": {
      "kind": "rectangle",
      "heightParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 3,
          "label": "3"
        }
      ],
      "widthParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 3,
          "label": "3"
        }
      ],
      "emphasis": [
        "9"
      ]
    },
    "caption": "x² + 6x dessinés comme une forme : le carré x par x plus deux bandes 3 par x (3x chacune), avec une encoche là où elles ne se rencontrent pas. Le 9 marqué est le coin qui le ferme, donc x² + 6x + 9 = (x + 3)²."
  },
  "electricity-circuits": {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 5,
      "yMin": 0,
      "yMax": 12,
      "lines": [
        {
          "from": [
            0,
            0
          ],
          "to": [
            4,
            8
          ]
        }
      ],
      "gradient": {
        "from": [
          0,
          0
        ],
        "to": [
          4,
          8
        ]
      }
    },
    "caption": "Un graphique courant-tension pour une résistance fixe : la ligne passe par l'origine et est droite, donc V est proportionnel à I. Le gradient de cette ligne est la résistance (8 V ÷ 4 A = 2 Ω)."
  },
  "moles-calcs": {
    "spec": {
      "kind": "chem",
      "variant": "mole"
    },
    "caption": "Une mole d'eau contient 6,02 × 10²³ molécules et a une masse de 18 g. La taupe est un nombre de particules, pas une masse ; la masse molaire est le pont entre le compte et la balance."
  },
  "equations-stoich": {
    "spec": {
      "kind": "particles",
      "left": [
        {
          "atoms": [
            "H",
            "H"
          ],
          "count": 2
        },
        {
          "atoms": [
            "O",
            "O"
          ],
          "count": 1
        }
      ],
      "right": [
        {
          "atoms": [
            "O",
            "H",
            "H"
          ],
          "count": 2
        }
      ]
    },
    "caption": "2H₂ + O₂ → 2H₂O sous forme de particules. À gauche : deux molécules d’hydrogène (quatre atomes d’H) et une molécule d’oxygène (deux atomes d’O). À droite : deux molécules d’eau, chacune avec un O et deux H – encore quatre H et deux O. Les atomes sont réarrangés, pas créés ; le coefficient 2 double le nombre de MOLÉCULES, et c'est pourquoi le nombre d'atomes reste inchangé."
  },
  "energy-changes": {
    "spec": {
      "kind": "energy-profile",
      "reaction": "H₂ + Cl₂ → 2HCl",
      "activation": 150,
      "delta": -185
    },
    "caption": "Profil de réaction pour H₂ + Cl₂ → 2HCl, schématique et non à l'échelle. L'axe vertical est l'énergie ; R marque les réactifs et P les produits. Le pic est l’état de transition et Eₐ est l’énergie d’activation – la barrière qu’une collision doit franchir. P est inférieur à R, donc les produits ont moins d'enthalpie : ΔH est négatif et la réaction est exothermique. La barrière est dessinée pour montrer l’idée, et non comme une valeur mesurée."
  },
  "cells": {
    "spec": {
      "kind": "cell",
      "variant": "plant"
    },
    "caption": "Une cellule végétale, schématique et non à l'échelle. 1 noyau, contenant l'ADN ; 2 cytoplasme, où se produisent de nombreuses réactions ; 3 grandes vacuoles permanentes, remplies de sève cellulaire ; 4 chloroplaste, contenant de la chlorophylle ; 5 mitochondries, où la respiration aérobie libère de l'énergie ; 6 parois cellulaires cellulosiques, à l'extérieur de la membrane. Le mur donne forme et support ; la membrane située juste à l’intérieur constitue la barrière sélectivement perméable qui contrôle ce qui entre et sort."
  },
  "photosynthesis": {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 10,
      "yMin": 0,
      "yMax": 8,
      "xLabel": "intensité lumineuse",
      "yLabel": "taux de photosynthèse",
      "points": [
        {
          "at": [
            0,
            0
          ]
        },
        {
          "at": [
            2,
            3
          ]
        },
        {
          "at": [
            4,
            5
          ]
        },
        {
          "at": [
            6,
            6
          ]
        },
        {
          "at": [
            8,
            6
          ]
        },
        {
          "at": [
            10,
            6
          ]
        }
      ]
    },
    "caption": "Taux de photosynthèse en fonction de l'intensité lumineuse. Les points s'élèvent lorsque la lumière est limitante, puis s'aplatissent jusqu'à atteindre un plateau : au-delà de ce point, un autre facteur, tel que le dioxyde de carbone ou la température, fixe le plafond."
  },
  "circle-area-arc":   {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 90,
      "slices": 4,
      "label": "quart",
      "showDegrees": false
    },
    "caption": "Un secteur est une fraction du cercle entier. Un secteur de 90° représente un quart de l'aire et un quart de la circonférence : aire = (90/360)πr², longueur de l'arc = (90/360) × 2πr."
  },
  "work-power":   {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 5,
      "yMin": 0,
      "yMax": 12,
      "xLabel": "temps (s)",
      "yLabel": "travail effectué (J)",
      "lines": [
        {
          "from": [
            0,
            0
          ],
          "to": [
            5,
            10
          ]
        }
      ]
    },
    "caption": "La puissance est le travail effectué par seconde. Cette droite montre 10 J transférés en 5 s, donc la puissance est de 2 W ; la pente est la puissance, et une droite plus pentue signifierait que le même travail est effectué en moins de temps."
  },
  "sound-acoustics":   {
    "spec": {
      "kind": "wave",
      "cycles": 3,
      "amplitude": 42,
      "xLabel": "distance",
      "yLabel": "pression",
      "markers": [
        {
          "at": 0.083,
          "label": "compression"
        },
        {
          "at": 0.25,
          "label": "raréfaction"
        }
      ]
    },
    "caption": "Le son est une onde de pression : les particules se rapprochent lors d'une compression et s'écartent lors d'une raréfaction. L'onde transporte de l'énergie à travers le milieu sans emporter les particules, c'est pourquoi le motif se déplace mais pas l'air."
  },
  "addition":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 7,
      "to": 12
    },
    "caption": "Commencez à 7 et ajoutez 5. La flèche se déplace de cinq places vers la droite et arrive sur 12. L'addition est un déplacement le long de la ligne, et le signe du nombre définit la direction."
  },
  "subtraction":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 12,
      "to": 7
    },
    "caption": "Commencez à 12 et soustrayez 5. La flèche se déplace de cinq places vers la gauche et atterrit sur 7. Soustraire un nombre positif est un déplacement vers la gauche, et soustraire un nombre négatif inverse la direction."
  },
  "division": {
    "spec": {"kind":"pie","sectorDegrees":120,"slices":3,"label":"12 ÷ 3 = 4","showDegrees":false},
    "caption": "Le cercle entier vaut 12, partagé en trois parts égales. Une part vaut 4, donc 12 ÷ 3 = 4. La division cherche combien vaut un groupe lorsque le tout est partagé équitablement."
  },
  "ratio": {
    "spec": {"kind":"pie","sectorDegrees":144,"slices":5,"label":"2 : 3","showDegrees":false},
    "caption": "Le cercle représente le tout, découpé en cinq parts égales. Deux parts sont grisées et trois ne le sont pas ; ainsi, le rapport entre la part grisée et la part non grisée est de 2:3."
  },
  "rounding": {
    "spec": {"kind":"number-line","min":20,"max":30,"from":27,"to":30},
    "caption": "27 est situé à trois unités de 30 et à sept unités de 20, il est donc arrondi à 30. La dizaine la plus proche est l'extrémité la plus proche de l'intervalle, et non simplement le nombre suivant."
  },
  "standard-form": {
    "spec": {"kind":"flow","nodes":[{"id":"form","label":"3,2 × 10⁴","kind":"start"},{"id":"move","label":"déplacer la virgule de 4 rangs","detail":"la puissance de dix indique le nombre de rangs"},{"id":"plain","label":"32,000","kind":"end"}],"edges":[{"from":"form","to":"move"},{"from":"move","to":"plain"}]},
    "caption": "Un nombre, deux écritures. La puissance de dix indique le déplacement de la virgule. Quatre rangs vers la droite transforment 3,2 en 32 000. Une puissance négative déplace la virgule vers la gauche, ce qui donne un nombre petit."
  },
  "inequalities": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":1,"points":[{"at":[2,0.5],"label":"2","open":true}],"lines":[{"from":[2,0.5],"to":[6,0.5],"arrow":true,"label":"x > 2"}],"xLabel":"x"},
    "caption": "La flèche indique toutes les valeurs supérieures à 2. Le cercle vide en 2 montre que 2 lui-même ne fait pas partie de l'ensemble. Un cercle plein l'inclurait."
  },
  "simultaneous": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,1],"to":[5,6],"label":"y = x + 1"},{"from":[0,5],"to":[5,0],"label":"y = -x + 5"}]},
    "caption": "Deux droites qui se coupent au point (2, 3). Ce point appartient aux deux droites, donc x = 2 et y = 3 sont la solution des deux équations en même temps. Aucun autre point n'est sur les deux droites. Ce couple est l'unique solution."
  },
  "sim-equations-quad": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":-1,"yMax":8,"xLabel":"x","yLabel":"y","curve":{"a":1,"b":-4,"c":3},"lines":[{"from":[0,-1],"to":[5,4],"label":"y = x - 1"}]},
    "caption": "La courbe y = x² − 4x + 3 et la droite y = x − 1. Elles se coupent en deux points, (1, 0) et (4, 3). Ces deux points satisfont les deux équations, donc la solution est l'ensemble de ces deux couples."
  },
  "functions": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":12,"xLabel":"x","yLabel":"f(x)","lines":[{"from":[0,1],"to":[5,11],"label":"f(x) = 2x + 1"}]},
    "caption": "Le graphique de f(x) = 2x + 1 tracé par rapport à x et f(x). À x = 2, la sortie est 5. Chaque entrée a exactement un point sur la ligne, ce qui fait de la règle une fonction."
  },
  "trig-ratios": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "Un triangle rectangle avec les pattes 3 et 4 et l'hypoténuse 5. Debout à l'angle marqué, le côté opposé est 3 et le côté adjacent est 4. La tangente de cet angle est 3/4."
  },
  "trig-identity": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,0],"to":[5,5],"label":"y = x"},{"from":[0,6],"to":[6,0],"label":"y = 6 − x"}]},
    "caption": "Deux graphiques du sinus et du cosinus du même angle. Ils se croisent où sinθ = cosθ. Cela se produit à 45° dans le premier quadrant. Le croisement est l'angle où les deux valeurs sont égales. Il y a un croisement dans chaque virage à 360°."
  },
  "circle-theorems": {
    "spec": {"kind":"circle","points":[{"angle":0,"label":"A"},{"angle":90,"label":"B"},{"angle":180,"label":"C"}],"chords":[[0,1],[1,2],[0,2]],"radii":[0,1],"angles":[{"at":"center","from":0,"to":1,"label":"2θ","radius":34},{"at":2,"from":0,"to":1,"label":"θ","radius":27}],"centerLabel":"O"},
    "caption": "Une corde AB avec les deux rayons vers A et B. L'angle au centre O est noté 2θ. L'angle en C, sur le même arc, est noté θ. L'angle au centre est le double de l'angle au bord."
  },
  "pythagoras": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "Les deux côtés les plus courts sont 3 et 4. L'hypoténuse est le côté opposé à l'angle droit, et 3² + 4² = 5², donc sa longueur est 5. L’image marque le côté inconnu plutôt que d’imprimer la réponse."
  },
  "angles-lines": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":5,"lines":[{"from":[0,2],"to":[5,2],"label":"parallèle"},{"from":[0,4],"to":[5,4]},{"from":[0.5,0.5],"to":[4.5,4.5],"label":"transversale"}],"points":[{"at":[2,2],"label":"45°"},{"at":[4,4],"label":"45°"}]},
    "caption": "Une droite coupe deux droites parallèles. Les deux angles marqués se trouvent dans le même coin à chaque croisement, donc les deux sont 45°. Des coins égaux comme celui-ci prouvent que les lignes restent parallèles."
  },
  "area-perimeter": {
    "spec": {"kind":"rectangle","widthParts":[{"units":5,"label":"5"}],"heightParts":[{"units":3,"label":"3"}]},
    "caption": "Un rectangle 5 par 3 a une aire de 15 unités carrées, trouvées en multipliant ses lignes et ses colonnes ; son périmètre est de 5 + 3 + 5 + 3 = 16 unités. La surface compte la surface, le périmètre mesure le bord et le dessin étiquette les deux."
  },
  "volume": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":5,"lines":[{"from":[0,0],"to":[4,0],"label":"15cm"},{"from":[4,0],"to":[4,3],"label":"15cm"},{"from":[4,3],"to":[0,3]},{"from":[0,3],"to":[0,0]},{"from":[1,1],"to":[5,1],"label":"15cm"},{"from":[5,1],"to":[5,4]},{"from":[5,4],"to":[1,4]},{"from":[1,4],"to":[1,1]},{"from":[0,0],"to":[1,1]},{"from":[4,0],"to":[5,1]},{"from":[4,3],"to":[5,4]},{"from":[0,3],"to":[1,4]}]},
    "caption": "Un cuboïde avec ses trois bords étiquetés 4 cm, 2 cm et 3 cm. Les multiplier donne 4 × 2 × 3 = 24 cm³, le nombre de cubes de 1 cm qui le remplissent. Ce nombre correspond à l'espace à l'intérieur de la boîte."
  },
};

export function frenchPlanFigure<T extends { readonly spec: FigureSpec; readonly caption: string }>(
  conceptId: string,
  figure: T | null | undefined,
): T | { readonly spec: FigureSpec; readonly caption: string } | null | undefined {
  if (!figure) return figure;
  return FRENCH_PLAN_FIGURES[conceptId] ?? figure;
}
