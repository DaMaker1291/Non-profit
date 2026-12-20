import type { FrameFigure } from "./lesson-frame-figures";

/** French frame drawings for the 24 French lessons. Labels and
 *  screen-reader descriptions are machine translations; geometry, weights and
 *  numbers match the English frame exactly. Labels stay short so they fit
 *  inside a 320 px frame. No native French teacher has checked them. */
export const FRENCH_FRAME_FIGURES: Record<string, FrameFigure> = {
  "percentages": {
    "spec": {
      "kind": "price-cards",
      "cards": [
        {
          "price": "£40",
          "reduced": "£34"
        },
        {
          "price": "£400",
          "reduced": "£340"
        }
      ]
    },
    "description": "Deux prix côte à côte. 40 £ deviennent 34 £ et 400 £ deviennent 340 £. La réduction est la même part de chaque prix. Les prix de départ ne sont pas les mêmes."
  },
  "algebra-expressions": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "3x",
        "4"
      ],
      "weights": [
        3,
        1
      ],
      "total": "3x + 4"
    },
    "description": "Une barre coupée en deux parties, 3x et 4. La barre entière fait 3x + 4, donc le 4 fait partie de la longueur et ne peut pas être laissé tomber."
  },
  "sound-acoustics": {
    "spec": {
      "kind": "frame-wave",
      "traces": [
        {
          "label": "ton grave",
          "cycles": 2
        },
        {
          "label": "ton aigu",
          "cycles": 6
        }
      ]
    },
    "description": "Deux traces de même largeur. Celui du haut peut contenir deux vagues, celui du bas en contient six. Plus d'ondes dans le même espace correspondent à une fréquence plus élevée et à une hauteur plus élevée."
  },
  "gravity-fields": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 rayon",
          "value": "9.8 N",
          "weight": 1
        },
        {
          "label": "2 rayons",
          "value": "2.5 N",
          "weight": 0.25
        }
      ]
    },
    "description": "Le poids d'un kilogramme à deux distances du centre de la Terre. À 1 rayon, c'est 9,8 newtons. À 2 rayons, c'est environ 2,5 newtons, soit un quart de moins. Les barres montrent les deux poids à mettre à l'échelle."
  },
  "astrophysics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 pièce",
          "value": "100×",
          "weight": 1
        },
        {
          "label": "10 pièces",
          "value": "1×",
          "weight": 0.01
        }
      ]
    },
    "description": "Une étoile à 1 pc est 100 fois plus brillante que la même étoile à 10 pc. La distance la plus proche donne 100 fois la luminosité ; à 10 pc, la luminosité est de 1 ×, car la luminosité diminue avec le carré de la distance."
  },
  "momentum": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "avant",
          "value": "6 kg m/s",
          "weight": 1
        },
        {
          "label": "après",
          "value": "6 kg m/s",
          "weight": 1
        }
      ]
    },
    "description": "Momentum avant et après une collision. Les deux barres affichent 6 kg m/s, elles ont donc la même longueur : dans un système fermé, la quantité de mouvement totale ne change pas."
  },
  "photosynthesis": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "pénombre",
          "value": "lent",
          "weight": 0.3
        },
        {
          "label": "plus lumineux",
          "value": "plus rapide",
          "weight": 0.7
        },
        {
          "label": "très lumineux",
          "value": "aucun changement",
          "weight": 0.7
        }
      ]
    },
    "description": "Le taux de photosynthèse à mesure que la lumière devient plus brillante. Elle augmente d'abord, puis cesse d'augmenter : quelque chose d'autre, comme le dioxyde de carbone ou la température, est désormais le facteur limitant."
  },
  "enzymes": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "10 °C",
          "value": "lent",
          "weight": 0.25
        },
        {
          "label": "37 °C",
          "value": "le plus rapide",
          "weight": 1
        },
        {
          "label": "80 °C",
          "value": "aucun",
          "weight": 0.02
        }
      ]
    },
    "description": "Vitesse d'une réaction enzymatique à 10 °C, 37 °C et 80 °C. Il est lent à froid, plus rapide à 37 °C proche de la température corporelle, et nul à 80 °C car le site actif est dénaturé par la chaleur."
  },
  "diffusion": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "chemin court",
          "value": "rapide",
          "weight": 1
        },
        {
          "label": "long chemin",
          "value": "lent",
          "weight": 0.2
        }
      ]
    },
    "description": "La même substance diffusant sur une courte et une longue distance. Plus la distance est courte, plus le mouvement du filet est rapide."
  },
  "respiration": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "avec de l'oxygène",
          "value": "30 ATP",
          "weight": 1
        },
        {
          "label": "pas d'oxygène",
          "value": "2 ATP",
          "weight": 0.07
        }
      ]
    },
    "description": "Énergie captée par une molécule de glucose. La respiration aérobie produit environ 30 ATP. Sans oxygène, il produit 2 ATP, car la dégradation s'arrête tôt. Les barres montrent les deux montants à l'échelle."
  },
  "circle-geometry-adv": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "au centre",
          "value": "80°",
          "weight": 1
        },
        {
          "label": "au bord",
          "value": "40°",
          "weight": 0.5
        }
      ]
    },
    "description": "Deux angles sur le même arc. L'angle au centre est de 80 degrés. L'angle au bord est de 40 degrés, exactement la moitié."
  },
  "proportional-graphs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "4 stylos",
          "value": "£6",
          "weight": 0.5
        },
        {
          "label": "8 stylos",
          "value": "£12",
          "weight": 1
        }
      ]
    },
    "description": "Deux fois plus de stylos coûtent deux fois plus cher. 4 stylos coûtent 6 £ et 8 stylos coûtent 12 £. Le taux reste le même, ce qui correspond à la proportion directe."
  },
  "mixture-problems": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "acide",
          "value": "2 parties",
          "weight": 0.4
        },
        {
          "label": "eau",
          "value": "3 parties",
          "weight": 0.6
        }
      ]
    },
    "description": "Un mélange de 2 parties d'acide et 3 parties d'eau. Le tout est composé de 5 parties, donc l’acide représente les deux cinquièmes et l’eau les trois cinquièmes. Les barres montrent les 2 parties et les 3 parties à l'échelle."
  },
  "circle-area-arc": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 90,
      "angleLabel": "90°",
      "noteLabel": "quart de cercle"
    },
    "description": "Un cercle dont un quart est marqué. Une tranche de 90 degrés équivaut à un quart de 360, donc son arc est un quart de la circonférence et son aire est un quart de l'aire du cercle."
  },
  "equations-stoich": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "H₂",
          "value": "2 moles",
          "weight": 0.66
        },
        {
          "label": "O₂",
          "value": "1 mole",
          "weight": 0.33
        },
        {
          "label": "H₂O",
          "value": "2 moles",
          "weight": 0.66
        }
      ]
    },
    "description": "Le rapport en 2H₂ + O₂ donne 2H₂O. 2 moles d’hydrogène ont besoin de 1 mole d’oxygène et produisent 2 moles d’eau. Les coefficients sont le rapport des montants."
  },
  "algorithms-sort": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "8 articles",
          "value": "28 compare",
          "weight": 0.23
        },
        {
          "label": "16 articles",
          "value": "120 compare",
          "weight": 1
        }
      ]
    },
    "description": "Comparaisons effectuées par un tri à bulles à mesure que la liste s'allonge. 8 éléments nécessitent 28 comparaisons. 16 éléments en prennent 120. Doubler la liste quadruple grossièrement le travail."
  },
  "statistics-data": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "médian",
          "value": "12",
          "weight": 0.57
        },
        {
          "label": "signifier",
          "value": "21",
          "weight": 1
        }
      ]
    },
    "description": "Un ensemble de lectures avec une seule valeur aberrante élevée. La médiane reste à 12, au milieu du groupe. La moyenne s'élève à 21, tirée vers le haut par la valeur aberrante."
  },
  "magnetism": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "2 A",
          "value": "F",
          "weight": 0.5
        },
        {
          "label": "4 A",
          "value": "2F",
          "weight": 1
        }
      ]
    },
    "description": "La force exercée sur un fil dans un champ magnétique double lorsque le courant double. 2 A donne la force F, et 4 A donne 2F, car la force est proportionnelle au courant."
  },
  "thermal-physics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "aluminium",
          "value": "900",
          "weight": 0.22
        },
        {
          "label": "eau",
          "value": "4200",
          "weight": 1
        }
      ]
    },
    "description": "Capacité thermique spécifique en joules par kilogramme et par degré. L'aluminium met 900 joules pour réchauffer un kilogramme d'un degré. L'eau prend 4200, donc l'eau se réchauffe lentement."
  },
  "pressure-fluids": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 m de profondeur",
          "value": "10 kPa",
          "weight": 0.33
        },
        {
          "label": "3 m de profondeur",
          "value": "30 kPa",
          "weight": 1
        }
      ]
    },
    "description": "La pression dans l'eau augmente avec la profondeur. À un mètre, l'eau ajoute environ 10 kilopascals. À trois mètres, cela en ajoute environ 30, car il y a trois fois plus d'eau au-dessus."
  },
  "work-power": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "20 N",
          "value": "60 J",
          "weight": 0.5
        },
        {
          "label": "40 N",
          "value": "120 J",
          "weight": 1
        }
      ]
    },
    "description": "La même poussée sur 3 mètres. Une force de 20 N fait 60 J de travail. 40 N sur la même distance fait deux fois le travail, 120 J. Les barres montrent les deux valeurs de travail à l'échelle."
  },
  "light-optics": {
    "spec": {
      "kind": "optics-ray",
      "incidentDegrees": 30,
      "refractedDegrees": 22,
      "topLabel": "air",
      "bottomLabel": "eau"
    },
    "description": "Un rayon dans l'air rencontre la surface de l'eau à 30 degrés par rapport à la normale. Elle se courbe vers la normale dans l'eau, jusqu'à environ 22 degrés, car la lumière se déplace plus lentement dans l'eau que dans l'air."
  },
  "newton-laws": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "2kg",
          "value": "4 N",
          "weight": 0.5
        },
        {
          "label": "4 kg",
          "value": "8 N",
          "weight": 1
        }
      ]
    },
    "description": "La même accélération, 2 m/s², pour deux masses. 2 kg nécessitent 4 N. 4 kg nécessitent 8 N, car la force est proportionnelle à la masse. Les barres montrent les forces de 2 kg et 4 kg à mettre à l'échelle."
  },
  "energy-conservation": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "au sommet",
          "value": "490 J",
          "weight": 1
        },
        {
          "label": "au sol",
          "value": "490 J",
          "weight": 1
        }
      ]
    },
    "description": "Une boîte de dix kilogrammes maintenue à cinq mètres de hauteur possède environ 490 joules d’énergie potentielle gravitationnelle. Sans résistance de l’air, cela devient 490 joules d’énergie cinétique juste avant son atterrissage."
  },
  "waves-basics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 Hz",
          "value": "6 m",
          "weight": 1
        },
        {
          "label": "2 Hz",
          "value": "3 m",
          "weight": 0.5
        }
      ]
    },
    "description": "Les vagues dans un même milieu gardent la même vitesse. A 6 m/s, une onde de 1 Hz a une longueur d'onde de 6 m. Une onde de 2 Hz a une longueur d'onde de 3 m. Chaque fréquence est affichée par rapport à sa longueur d'onde."
  },
  "atoms-nucleus": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "protons",
          "value": "6",
          "weight": 0.75
        },
        {
          "label": "neutrons",
          "value": "8",
          "weight": 1
        }
      ]
    },
    "description": "Un noyau de carbone 14. 6 protons donnent l'élément, le carbone. 8 neutrons ajoutent de la masse, donc le nombre de masse est 14. Les longueurs des barres montrent les 6 protons et 8 neutrons dans le même noyau."
  },
  "em-induction": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "primaire",
          "value": "12 V",
          "weight": 0.5
        },
        {
          "label": "secondaire",
          "value": "24 V",
          "weight": 1
        }
      ]
    },
    "description": "Un transformateur idéal avec deux fois plus de tours sur la bobine secondaire. 12 V au primaire donnent 24 V au secondaire. Dans un transformateur idéal, la tension suit le rapport de transformation. Les barres montrent les deux tensions à l'échelle."
  },
  "cybersecurity": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "4 chiffres",
          "value": "10 000",
          "weight": 0.01
        },
        {
          "label": "6 chiffres",
          "value": "1 000 000",
          "weight": 1
        }
      ]
    },
    "description": "Le nombre de codes PIN à 4 et 6 chiffres qu'une attaque par force brute pourrait tenter. 4 chiffres donnent 10 000 combinaisons. 6 chiffres donnent 1 000 000, soit cent fois plus, donc les barres diffèrent énormément en longueur."
  },
  "what-is-code": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "2",
        "3"
      ],
      "weights": [
        0.4,
        0.6
      ],
      "total": "5"
    },
    "description": "Un programme prend deux entrées, 2 et 3, les additionne et renvoie 5. La barre montre les 2 et 3 joints, et le 5 au-dessus est la sortie."
  },
  "recursion": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "n = 3",
          "value": "3 appels",
          "weight": 0.6
        },
        {
          "label": "n = 5",
          "value": "5 appels",
          "weight": 1
        }
      ]
    },
    "description": "Une factorielle récursive s’appelle une fois pour chaque étape jusqu’au cas de base. Pour n = 3, il effectue trois appels. Pour n = 5, cela fait cinq. Chaque appel attend sur la pile d'appels jusqu'au retour du cas de base."
  },
  "databases-sql": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "toutes les lignes",
          "value": "100",
          "weight": 1
        },
        {
          "label": "assorti",
          "value": "12",
          "weight": 0.12
        }
      ]
    },
    "description": "Une requête SELECT sur une table de 100 enregistrements. La clause WHERE conserve uniquement les 12 lignes correspondant à son test. La requête renvoie ces 12 lignes, pas la table entière. Les barres montrent 100 lignes et 12 correspondant."
  },
  "ai-basics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "entraînement",
          "value": "80",
          "weight": 0.8
        },
        {
          "label": "test",
          "value": "20",
          "weight": 0.2
        }
      ]
    },
    "description": "Une répartition commune de 100 exemples étiquetés. 80 vont à la formation du modèle. 20 sont retenus pour le tester sur des exemples qu'il n'a jamais vus. Les barres montrent les 80 et les 20 à l'échelle."
  },
  "networks": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "en-tête",
        "données"
      ],
      "weights": [
        0.4,
        0.6
      ],
      "total": "paquet"
    },
    "description": "Un paquet de données envoyé sur un réseau. L'en-tête contient l'adresse source, l'adresse de destination et le numéro de séquence. Les données constituent la partie du message transporté."
  },
  "loops": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 à 4",
          "value": "4 tours",
          "weight": 0.5
        },
        {
          "label": "1 à 8",
          "value": "8 tours",
          "weight": 1
        }
      ]
    },
    "description": "Une boucle for allant de 1 à 4 fait 4 itérations. Courir de 1 à 8 fait 8 tours. Chaque tour correspond à un passage dans le corps de la boucle. Les barres montrent les 4 et 8 tours à l'échelle."
  },
  "web-stack": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "HTML",
        "CSS",
        "JS"
      ],
      "weights": [
        0.5,
        0.25,
        0.25
      ],
      "total": "page"
    },
    "description": "Une page Web composée de trois parties. HTML donne la structure. CSS donne le look. JavaScript donne le comportement, afin que la page puisse répondre à l'utilisateur."
  },
  "functions-code": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "carré 3",
          "value": "9",
          "weight": 0.36
        },
        {
          "label": "carré 5",
          "value": "25",
          "weight": 1
        }
      ]
    },
    "description": "La même fonction carrée appelée deux fois. Un appel prend 3 et renvoie 9. Un autre prend 5 et renvoie 25. La fonction écrit les étapes une fois et fonctionne pour chaque argument."
  },
  "variables": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "3",
        "2"
      ],
      "weights": [
        0.6,
        0.4
      ],
      "total": "5"
    },
    "description": "Une variable nommée score commence à 3. L'instruction score = score + 2 ajoute 2, donc la variable contient désormais 5. La barre joint l'ancienne valeur et le montant ajouté."
  },
  "place-value": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "des centaines",
          "value": "400",
          "weight": 1
        },
        {
          "label": "dizaines",
          "value": "50",
          "weight": 0.125
        },
        {
          "label": "ceux",
          "value": "2",
          "weight": 0.04
        }
      ]
    },
    "description": "Le nombre 452 divisé par valeur de position, dessiné à l'échelle. La colonne des centaines contient 400, la colonne des dizaines en contient 50 et celle des unités en contient 2. Chaque colonne a dix fois la valeur de la colonne à sa droite, donc les parties se rejoignent pour former 452."
  },
  "multiplication": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "3 × 4",
          "value": "12",
          "weight": 0.6
        },
        {
          "label": "5 × 4",
          "value": "20",
          "weight": 1
        }
      ]
    },
    "description": "Deux tableaux qui utilisent tous deux des lignes de 4. 3 lignes de 4 font 12. 5 lignes de 4 font 20. Chaque ligne supplémentaire ajoute 4 au produit."
  },
  "rounding": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "43",
          "value": "40",
          "weight": 0.8
        },
        {
          "label": "47",
          "value": "50",
          "weight": 1
        }
      ]
    },
    "description": "Arrondir deux nombres à la dizaine la plus proche. Le nombre 43 est à trois de 40, il est donc arrondi à 40. Le nombre 47 est à trois de 50, il est donc arrondi à 50."
  },
  "subtraction": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "52 − 19",
          "value": "33",
          "weight": 0.6
        },
        {
          "label": "52 − 29",
          "value": "23",
          "weight": 0.42
        }
      ]
    },
    "description": "Le même départ avec deux montants différents retirés. Prenez 19 sur 52 et la différence est de 33. Prenez 29 sur 52 et la différence est de 23. En retirer dix de plus en laisse dix de moins."
  },
  "division": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "12 ÷ 4",
          "value": "3",
          "weight": 0.75
        },
        {
          "label": "12 ÷ 3",
          "value": "4",
          "weight": 1
        }
      ]
    },
    "description": "Les mêmes 12 partageaient deux manières. Partager 12 en 4 groupes égaux donne 3 chacun. Partager 12 en 3 groupes égaux donne 4 chacun. Un diviseur plus grand donne une part plus petite."
  },
  "addition": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "20 + 30",
          "value": "50",
          "weight": 0.83
        },
        {
          "label": "20 + 40",
          "value": "60",
          "weight": 1
        }
      ]
    },
    "description": "Maintenir un addend fixe pendant que l'autre grandit. 20 + 30 font 50. 20 + 40 font 60. Ajouter 10 de plus à un addend ajoute 10 à la somme."
  },
  "quadratic-graphs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "première racine",
          "value": "1",
          "weight": 0.33
        },
        {
          "label": "deuxième racine",
          "value": "3",
          "weight": 1
        }
      ]
    },
    "description": "Le graphique de y = x au carré moins 4x plus 3 croise l'axe des x à deux racines. Une racine est en x = 1. L'autre est en x = 3. La courbe est symétrique par rapport à la droite x = 2, où son point le plus bas est (2, moins 1)."
  },
  "bearings": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 60,
      "angleLabel": "060°",
      "noteLabel": "dans le sens des aiguilles d'une montre depuis le nord"
    },
    "description": "Un relèvement mesuré à partir de la ligne nord. Tournez dans le sens des aiguilles d'une montre depuis le nord sur soixante degrés et vous faites face au relèvement 060. Un relèvement est toujours écrit avec trois chiffres et est toujours inférieur à 360."
  },
  "loci-constructions": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "de A",
          "value": "5 cm",
          "weight": 1
        },
        {
          "label": "de B",
          "value": "5 cm",
          "weight": 1
        }
      ]
    },
    "description": "Un point sur la médiatrice de deux points A et B. Il est à la même distance de chacun, ici 5 cm. Chaque point de la bissectrice est équidistant de A et B. Les barres indiquent les 5 cm de chaque point."
  },
  "iteration": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x1",
          "value": "3",
          "weight": 0.6
        },
        {
          "label": "x2",
          "value": "4",
          "weight": 0.8
        },
        {
          "label": "x3",
          "value": "4.5",
          "weight": 0.9
        }
      ]
    },
    "description": "Valeurs successives d'une itération, dessinées à l'échelle par rapport à une limite de cinq. Commencez à x0 = 1 avec x next = (x + 5) / 2. Les trois premières valeurs sont 3, 4 et 4,5. Ils se rapprochent de 5 à chaque fois."
  },
  "proof": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "4 + 5",
          "value": "9",
          "weight": 0.6
        },
        {
          "label": "7 + 8",
          "value": "15",
          "weight": 1
        }
      ]
    },
    "description": "Deux exemples d'une affirmation : la somme de deux nombres entiers consécutifs est toujours impaire. 4 + 5 font 9. 7 + 8 font 15. L'algèbre le montre pour chaque cas : n + (n + 1) = 2n + 1, ce qui est impair."
  },
  "growth-decay": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "année 0",
          "value": "2000",
          "weight": 1
        },
        {
          "label": "année 4",
          "value": "1312",
          "weight": 0.656
        }
      ]
    },
    "description": "Une population de 2 000 habitants diminue de dix pour cent chaque année, selon l'échelle. Multipliez par 0,9 quatre fois et vous obtenez environ 1312. Les barres indiquent l'année 0 à 2000 et l'année 4 à 1312."
  },
  "trig-rule": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "30°",
          "value": "12 cm²",
          "weight": 0.5
        },
        {
          "label": "90°",
          "value": "24 cm²",
          "weight": 1
        }
      ]
    },
    "description": "L'aire d'un triangle de côtés 6 et 8 autour de l'angle donné, en utilisant un demi a b sinus C. À 30°, l'aire est de 12 cm². A 90° elle fait 24 cm², soit deux fois plus."
  },
  "binomial": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "terme x²",
          "value": "6",
          "weight": 0.5
        },
        {
          "label": "x terme",
          "value": "12",
          "weight": 1
        }
      ]
    },
    "description": "L'expansion de (x + 2) au cube donne x au cube plus 6 x au carré plus 12 x plus 8. Les barres comparent deux coefficients, 6 et 12, dessinés à l'échelle. Ils proviennent de la troisième rangée du triangle de Pascal, 1 3 3 1, multiplié par les puissances de 2."
  },
  "proportion": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x = 2",
          "value": "5",
          "weight": 0.5
        },
        {
          "label": "x = 4",
          "value": "10",
          "weight": 1
        }
      ]
    },
    "description": "Proportion directe avec constante de proportionnalité 2.5. Lorsque x vaut 2, y vaut 5. Lorsque x vaut 4, y vaut 10. Doubler x double y, donc les barres sont dessinées à l'échelle."
  },
  "bounds": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "superficie minimale",
          "value": "15.75",
          "weight": 0.636
        },
        {
          "label": "superficie maximale",
          "value": "24.75",
          "weight": 1
        }
      ]
    },
    "description": "La surface la plus petite et la plus grande possible d'un rectangle mesure 5 cm sur 4 cm, arrondie au centimètre le plus proche. Les limites inférieures donnent 4,5 fois 3,5, soit 15,75 centimètres carrés. Les bornes supérieures donnent 5,5 fois 4,5, soit 24,75."
  },
  "algebraic-fractions": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x = 6",
          "value": "2",
          "weight": 0.667
        },
        {
          "label": "x = 9",
          "value": "3",
          "weight": 1
        }
      ]
    },
    "description": "La fraction algébrique x sur x moins 2, divisée par 3 sur x moins 2, se simplifie en x sur 3. Mettez x = 6 et la valeur est 2. Mettez x = 9 et la valeur est 3. La valeur x = 2 est exclue, car cela rendrait le dénominateur nul."
  },
  "ratio": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "3 parties",
          "value": "£30",
          "weight": 0.6
        },
        {
          "label": "5 parties",
          "value": "£50",
          "weight": 1
        }
      ]
    },
    "description": "Quatre-vingts livres partagées dans un rapport de 3 à 5. Il y a 8 parties au total, donc chaque partie coûte 10 £. 3 parties font 30 £ et 5 parties font 50 £. Les barres montrent les deux partages à l'échelle."
  },
  "matrices-intro": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "matrice A",
          "value": "6",
          "weight": 0.75
        },
        {
          "label": "matrice B",
          "value": "8",
          "weight": 1
        }
      ]
    },
    "description": "Les déterminants de deux matrices deux par deux. La matrice A est constituée des lignes 2, 1 et 0, 3, donc son déterminant est 2 fois 3 moins 1 fois 0, soit 6. La matrice B conserve la ligne supérieure 2, 1 et a la ligne inférieure 0, 4, donc son déterminant est 2 fois 4 moins 0, soit 8. Les barres comparent les deux valeurs à l'échelle."
  },
  "calculus-diff": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x = 2",
          "value": "4",
          "weight": 0.5
        },
        {
          "label": "x = 4",
          "value": "8",
          "weight": 1
        }
      ]
    },
    "description": "Le gradient de y = x au carré en deux points. La dérivée est 2x. À x = 2, le dégradé est de 4. À x = 4, le dégradé est de 8. Les barres montrent les deux dégradés à l'échelle."
  },
  "logs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "log₂ 8",
          "value": "3",
          "weight": 0.75
        },
        {
          "label": "log₂ 16",
          "value": "4",
          "weight": 1
        }
      ]
    },
    "description": "Un logarithme demande quelle puissance de la base donne le nombre. Base deux : deux au cube valent 8, donc le log de base deux de 8 vaut 3. Deux puissance 4 vaut 16, donc le log de base deux de 16 vaut 4."
  },
  "financial-maths": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "simple",
          "value": "£900",
          "weight": 0.8215
        },
        {
          "label": "composé",
          "value": "£1095.56",
          "weight": 1
        }
      ]
    },
    "description": "Cinq cents livres à quatre pour cent pendant vingt ans. Les intérêts simples ajoutent vingt livres chaque année, ce qui donne un total de 900 livres. Les intérêts composés sont multipliés par 1,04 chaque année, ce qui donne 1 095,56 livres après vingt ans."
  },
  "calculus-int": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "exact",
          "value": "2.67",
          "weight": 0.89
        },
        {
          "label": "trapèze",
          "value": "3",
          "weight": 1
        }
      ]
    },
    "description": "L'aire sous y = x au carré de 0 à 2. L'intégrale exacte est 8 divisé par 3, soit environ 2,67. La règle du trapèze à deux bandes de largeur 1 donne 0,5 pour la première bande et 2,5 pour la seconde, soit un total de 3, ce qui surestime la courbe."
  },
  "logic-maths": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "OU vrai",
          "value": "3",
          "weight": 0.75
        },
        {
          "label": "PAS P vrai",
          "value": "2",
          "weight": 0.5
        }
      ]
    },
    "description": "Une table de vérité pour deux entrées comporte 4 lignes. P OR Q est vrai dans 3 d'entre eux, chaque ligne où au moins une entrée est vraie. NOT P est vrai dans 2 d'entre eux, les lignes où P est faux. Les barres montrent 3 et 2 sur 4 à l'échelle."
  },
  "fractions": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "3/4",
          "value": "9/12",
          "weight": 0.75
        },
        {
          "label": "2/3",
          "value": "8/12",
          "weight": 0.6666666666666666
        }
      ]
    },
    "description": "En comparant 3/4 avec 2/3 en douzièmes. 3/4 est 9/12. 2/3 est 8/12. 9/12 est plus grand que 8/12, donc 3/4 est la plus grande fraction."
  },
  "kinematics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "t = 3 s",
          "value": "6 m/s",
          "weight": 0.6
        },
        {
          "label": "t = 5 s",
          "value": "10 m/s",
          "weight": 1
        }
      ]
    },
    "description": "Une voiture démarre au repos et accélère à 2 mètres par seconde carrée. La vitesse suit v = u + at. Après 3 secondes, la vitesse est de 6 mètres par seconde. Après 5 secondes, c'est 10 mètres par seconde."
  },
  "number-bases": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1011",
          "value": "11",
          "weight": 0.7333333333333333
        },
        {
          "label": "1111",
          "value": "15",
          "weight": 1
        }
      ]
    },
    "description": "Deux nombres binaires convertis en deniers. Chaque colonne est une puissance de deux, doublant de droite à gauche. 1011 est 8 plus 0 plus 2 plus 1, soit 11. 1111 est 8 plus 4 plus 2 plus 1, soit 15."
  },
  "sets-venn": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "les deux",
          "value": "5",
          "weight": 0.7142857142857143
        },
        {
          "label": "thé seulement",
          "value": "7",
          "weight": 1
        },
        {
          "label": "café seulement",
          "value": "4",
          "weight": 0.5714285714285714
        }
      ]
    },
    "description": "Un diagramme de Venn avec vingt élèves. Douze comme le thé, neuf comme le café et cinq comme les deux. Le thé seulement vaut 12 moins 5, soit 7. Le café seulement vaut 9 moins 5, soit 4. Le syndicat a 16 ans et quatre élèves n'aiment ni l'un ni l'autre. Les barres montrent les trois régions à l'échelle."
  },
  "cells": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "cube de 1 cm",
          "value": "6 à 1",
          "weight": 1
        },
        {
          "label": "cube de 2 cm",
          "value": "3 à 1",
          "weight": 0.5
        }
      ]
    },
    "description": "Deux cubes et leur rapport surface/volume. Un cube de côté 1 cm a une surface de 6 cm² et un volume de 1 cm³, soit un rapport de 6 pour 1. Un cube de côté 2 cm a une surface de 24 cm² et un volume de 8 cm³, un rapport de 3 pour 1. Le plus grand cube a moins de surface pour chaque unité de volume."
  },
  "energy-changes": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "cassé",
          "value": "679",
          "weight": 0.7858796296296297
        },
        {
          "label": "formé",
          "value": "864",
          "weight": 1
        }
      ]
    },
    "description": "Énergies de liaison pour H₂ + Cl₂ → 2HCl, en kJ par mole. Liaisons rompues : 436 + 243 = 679. Liaisons formées : 2 × 432 = 864. Plus d'énergie est libérée que absorbée, donc ΔH = 679 − 864 = −185 kJ par mole."
  },
  "coordinates": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x = 3",
          "value": "3",
          "weight": 0.75
        },
        {
          "label": "y = 4",
          "value": "4",
          "weight": 1
        }
      ]
    },
    "description": "Le point (3, 4). La coordonnée x est 3, donc déplacez-vous de 3 places vers la droite. La coordonnée y est 4, donc déplacez-vous de 4 places vers le haut. L'échange des nombres donne (4, 3) : 4 à droite et 3 en haut. C'est un autre point."
  },
  "linear-equations": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "3x",
        "5"
      ],
      "weights": [
        15,
        5
      ],
      "total": "20"
    },
    "description": "Une barre pour l'équation 3x + 5 = 20. La barre entière vaut 20. Une partie est le 5, donc le reste, 3x, vaut 20 moins 5, soit 15. Divisez 15 par 3 pour obtenir x = 5."
  },
  "quadratics": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "2x",
        "3x"
      ],
      "weights": [
        2,
        3
      ],
      "total": "5x"
    },
    "description": "Le moyen terme de (x + 2)(x + 3) est 5x. Cela vient de x fois 3, ce qui fait 3x, et de 2 fois x, ce qui fait 2x. La barre divise 5x en 2x et 3x, et 2 + 3 vaut 5. La constante 6 vaut 2 fois 3."
  },
  "straight-lines": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "changer oui",
          "value": "8",
          "weight": 1
        },
        {
          "label": "changer x",
          "value": "4",
          "weight": 0.5
        }
      ]
    },
    "description": "Une droite passe par (2, 5) et (6, 13). La montée est de 13 moins 5, soit 8. La course est de 6 moins 2, soit 4. La pente est la montée sur la course : 8 divisé par 4, soit 2."
  },
  "surds": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "√36",
          "value": "6",
          "weight": 0.7071067811865476
        },
        {
          "label": "√72",
          "value": "6√2",
          "weight": 1
        }
      ]
    },
    "description": "Deux surds. La racine carrée de 36 est 6. La racine carrée de 72 est 6 fois la racine carrée de 2, car 72 vaut 36 fois 2. √72 vaut environ 8,49, donc sa barre est plus longue. Six divisé par 8,49 donne environ 0,707, soit un sur √2."
  },
  "electricity-circuits": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "12 V",
          "value": "3 A",
          "weight": 1
        },
        {
          "label": "6 V",
          "value": "1.5 A",
          "weight": 0.5
        }
      ]
    },
    "description": "Une résistance de 4 ohms. Avec une alimentation de 12 volts, le courant est de 12 divisé par 4, soit 3 ampères. Avec une alimentation de 6 volts, le courant est de 6 divisé par 4, soit 1,5 ampères. Réduire de moitié la tension réduit de moitié le courant."
  },
  "angles-lines": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "52°",
        "63°",
        "65°"
      ],
      "weights": [
        52,
        63,
        65
      ],
      "total": "180°"
    },
    "description": "Un triangle a trois angles. La barre représente les 180 degrés dans un triangle, divisé en 52 degrés, 63 degrés et 65 degrés. 52 plus 63 plus 65 égale 180, donc le troisième angle est 180 moins 52 moins 63, soit 65 degrés."
  },
  "circle-theorems": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 130,
      "angleLabel": "130°",
      "noteLabel": "angle au centre"
    },
    "description": "Un angle au centre d'un cercle est de 130 degrés. L'angle à la circonférence sur le même arc est la moitié de celui-ci. La moitié de 130 degrés équivaut à 65 degrés."
  },
  "transformations": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "avant",
          "value": "3 cm",
          "weight": 0.5
        },
        {
          "label": "après",
          "value": "6 cm",
          "weight": 1
        }
      ]
    },
    "description": "Agrandissement avec un facteur d'échelle de 2. Un côté de 3 cm devient 6 cm, donc sa barre double. L'aire est multipliée par 4, car 2 fois 2 font 4."
  },
  "vectors": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "vecteur un",
          "value": "3.61",
          "weight": 0.8744746321952062
        },
        {
          "label": "vecteur b",
          "value": "4.12",
          "weight": 1
        }
      ]
    },
    "description": "Deux vecteurs. Le vecteur a est (3, −2), donc sa longueur est la racine carrée de 9 plus 4, soit √13, environ 3,61. Le vecteur b est (−1, 4), donc sa longueur est la racine carrée de 1 plus 16, soit √17, environ 4,12. Les barres indiquent les longueurs à mettre à l'échelle."
  },
  "volume": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "cuboïde",
          "value": "60 cm³",
          "weight": 0.48
        },
        {
          "label": "cube",
          "value": "125 cm³",
          "weight": 1
        }
      ]
    },
    "description": "Deux volumes en centimètres cubes. Le cuboïde mesure 3 cm sur 4 cm sur 5 cm. Son volume est de 3 fois 4 fois 5, soit 60 cm³. Le cube a des bords de 5 cm. Son volume est de 5 fois 5 fois 5, soit 125 cm³."
  },
  "pythagoras": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "jambe courte",
          "value": "3 cm",
          "weight": 0.6
        },
        {
          "label": "longue jambe",
          "value": "4 cm",
          "weight": 0.8
        },
        {
          "label": "hypoténuse",
          "value": "5 cm",
          "weight": 1
        }
      ]
    },
    "description": "Un triangle rectangle avec une jambe courte de 3 cm, une jambe longue de 4 cm et une hypoténuse de 5 cm. Trois au carré vaut 9 et quatre au carré vaut 16. 9 plus 16 font 25 et la racine carrée de 25 vaut 5. Les barres montrent les trois côtés à l'échelle."
  },
  "trig-ratios": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "opposé",
          "value": "6,88 cm",
          "weight": 0.573576436351046
        },
        {
          "label": "hypoténuse",
          "value": "12 cm",
          "weight": 1
        }
      ]
    },
    "description": "Un triangle rectangle avec un angle de 35 degrés et une hypoténuse de 12 cm. Le sinus de 35 degrés est le côté opposé à l’hypoténuse. Le côté opposé est 12 fois le sinus de 35 degrés. Le sinus de 35 degrés est d’environ 0,574, donc le côté opposé mesure environ 6,88 cm."
  },
  "area-perimeter": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "rectangle",
          "value": "24 cm²",
          "weight": 0.96
        },
        {
          "label": "carré",
          "value": "25 cm²",
          "weight": 1
        }
      ]
    },
    "description": "Deux formes de même périmètre de 20 cm. Un rectangle de 6 cm sur 4 cm a une aire de 6 fois 4, soit 24 cm². Un carré de côté 5 cm a une aire 5 fois 5, soit 25 cm². Leurs périmètres correspondent et leurs superficies sont presque les mêmes."
  },
  "completing-square": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "3x",
        "3x"
      ],
      "weights": [
        3,
        3
      ],
      "total": "6x"
    },
    "description": "Le moyen terme de (x + 3) au carré est 6x. Il se divise en 3x et 3x, un de chaque tranche. 3x plus 3x font 6x. La constante est 3 fois 3, soit 9, donc (x + 3) au carré vaut x² + 6x + 9."
  },
  "algebra-expand": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "8x − 20",
          "value": "20",
          "weight": 0.5714285714285714
        },
        {
          "label": "8x − 5",
          "value": "35",
          "weight": 1
        }
      ]
    },
    "description": "Vérifiez le développement de 4(2x − 5) en x = 5. Le développement correct est 8x − 20, ce qui donne 40 − 20 = 20. Le développement incorrect, 8x − 5, donne 40 − 5 = 35. Seul 8x − 20 correspond à quatre fois cinq, soit 20."
  },
  "simultaneous": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x",
          "value": "3",
          "weight": 1
        },
        {
          "label": "y",
          "value": "2",
          "weight": 0.6666666666666666
        }
      ]
    },
    "description": "Ajoutez les équations simultanées 2x + 3y = 12 et 4x − 3y = 6. Le plus 3y et le moins 3y s'annulent, laissant 6x = 18, donc x = 3. Mettez x = 3 dans la première équation. 6 + 3y = 12, donc 3y = 6 et y = 2. Les barres montrent x = 3 et y = 2 à l'échelle."
  },
  "indices-intro": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "2⁹",
          "value": "512",
          "weight": 0.5
        },
        {
          "label": "2¹⁰",
          "value": "1024",
          "weight": 1
        }
      ]
    },
    "description": "Deux puissances de deux. Deux puissance neuvième égale 512. Deux puissance dix égale 1024. Chaque incrément dans l'index double la valeur, car 2 fois 512 égale 1024. L'index compte les copies de la base, donc 2 puissance dix signifie dix fois deux multipliés."
  },
  "biodiversity": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "quadrat 1",
          "value": "14",
          "weight": 0.7777777777777778
        },
        {
          "label": "quadrat 2",
          "value": "16",
          "weight": 0.8888888888888888
        },
        {
          "label": "quadrat 3",
          "value": "12",
          "weight": 0.6666666666666666
        },
        {
          "label": "quadrat 4",
          "value": "18",
          "weight": 1
        }
      ]
    },
    "description": "Un élève compte les marguerites en quatre quadrats, chacun d'un demi-mètre carré. Les quatre comptes sont 14, 16, 12 et 18. Leur moyenne est de 15 par quadrat. Quinze divisé par 0,5 fait 30, donc l'estimation est de 30 marguerites par mètre carré."
  },
  "breathing-gas": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "inhaler",
          "value": "21% O₂",
          "weight": 1
        },
        {
          "label": "exhaler",
          "value": "16% O₂",
          "weight": 0.7619047619047619
        }
      ]
    },
    "description": "L'air respiré contient environ 21 pour cent d'oxygène. L’air expiré contient environ 16 pour cent d’oxygène. Les poumons absorbent l'oxygène dans le sang, de sorte que la part de l'air expiré diminue."
  },
  "circulation": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "70 battements par minute",
          "value": "4.9 L",
          "weight": 0.5
        },
        {
          "label": "140 battements par minute",
          "value": "9.8 L",
          "weight": 1
        }
      ]
    },
    "description": "Le débit cardiaque est égal au volume systolique multiplié par la fréquence cardiaque. Avec un volume systolique de 70 millilitres et une fréquence cardiaque de 70 battements par minute, le débit est de 4 900 millilitres par minute, soit 4,9 litres. Si le volume systolique reste à 70 millilitres et que la fréquence cardiaque double à 140, le débit double pour atteindre 9,8 litres par minute."
  },
  "digestion": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "estomac",
          "value": "pH 3.5",
          "weight": 0.5147058823529412
        },
        {
          "label": "salive",
          "value": "pH 6.8",
          "weight": 1
        }
      ]
    },
    "description": "L'estomac est acide, avec un pH d'environ 1,5 à 3,5. The bar shows the top of that range, pH 3.5. Saliva is near neutral, with a pH of about 6.8. Le pH est une échelle logarithmique, donc chaque unité représente un changement de dix fois dans la concentration en ions hydrogène."
  },
  "ecosystems": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 36,
      "angleLabel": "10%",
      "noteLabel": "l'énergie au prochain niveau"
    },
    "description": "Seulement environ 10 pour cent de l’énergie disponible à un niveau trophique est transmise au suivant. Le secteur marqué représente 10 pour cent du cercle. Pour les producteurs détenant 25 000 kilojoules, les consommateurs primaires reçoivent 2 500 kilojoules et les consommateurs secondaires reçoivent 250 kilojoules."
  },
  "evolution": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 144,
      "angleLabel": "40%",
      "noteLabel": "Fréquence de l'allèle R"
    },
    "description": "Dans une population d'insectes, 400 allèles sur 4 000 sont l'allèle de résistance R à une maladie. Cela représente 0,10, ou 10 pour cent. Parmi les survivants, 1 200 des 3 000 allèles sont R, soit 0,40. Le secteur marqué représente 40 pour cent du cercle, la fréquence de R après sélection."
  },
  "genetics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "cellule du corps",
          "value": "46",
          "weight": 1
        },
        {
          "label": "gamète",
          "value": "23",
          "weight": 0.5
        }
      ]
    },
    "description": "Une cellule du corps humain possède 46 chromosomes, disposés en 23 paires. Un gamète possède 23 chromosomes, un de chaque paire. Lorsque deux gamètes se rejoignent lors de la fécondation, la nouvelle cellule possède à nouveau 46 chromosomes."
  },
  "hormones": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "avant",
          "value": "5.0",
          "weight": 0.6410256410256411
        },
        {
          "label": "après le repas",
          "value": "7.8",
          "weight": 1
        }
      ]
    },
    "description": "La glycémie est de 5,0 millimoles par litre avant un repas. Après le repas, elle monte à 7,8 millimoles par litre. L'insuline est libérée pour la ramener vers le point de consigne."
  },
  "immune-health": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 270,
      "angleLabel": "75%",
      "noteLabel": "cas évités"
    },
    "description": "Lors d’un essai vaccinal, 20 personnes non vaccinées sur 1 000 ont contracté la maladie. Parmi les 1 000 personnes vaccinées, 5 l’ont attrapé. Cela représente 15 cas évités sur 20, soit 75 pour cent. Le secteur marqué représente 75 pour cent du cercle."
  },
  "microscopy": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "×1000",
          "value": "20 millimètres",
          "weight": 0.5
        },
        {
          "label": "×2000",
          "value": "40 millimètres",
          "weight": 1
        }
      ]
    },
    "description": "Une cellule mesure 20 micromètres de diamètre. À un grossissement de 1 000, l’image mesure 20 micromètres multipliés par 1 000, soit 20 000 micromètres, ou 20 millimètres. Avec un grossissement de 2 000, l'image mesure 40 000 micromètres, soit 40 millimètres. La taille de l’image correspond au grossissement multiplié par la taille réelle."
  },
  "nervous-system": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "20 cm",
          "value": "0.20 s",
          "weight": 0.5
        },
        {
          "label": "80 cm",
          "value": "0.40 s",
          "weight": 1
        }
      ]
    },
    "description": "Lors d'un test de chute d'une règle, une règle qui tombe se déplace sur une distance d donnée par d = ½ g t², avec g environ 9,8 mètres par seconde au carré. Une chute de 20 cm prend environ 0,20 seconde. Une chute de 80 cm prend environ 0,40 seconde. Quatre fois la distance prend deux fois plus de temps."
  },
  "binary-data": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 peu",
          "value": "2",
          "weight": 0.5
        },
        {
          "label": "2 morceaux",
          "value": "4",
          "weight": 1
        }
      ]
    },
    "description": "Un bit contient 2 modèles, 0 et 1. 2 bits contiennent 4 modèles : 00, 01, 10 et 11. Chaque bit supplémentaire double le nombre de modèles, donc 8 bits contiennent 256, car 2 à la puissance 8 vaut 256."
  },
  "conditionals": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "essai 1",
          "value": "20",
          "weight": 0.5714285714285714
        },
        {
          "label": "essai 2",
          "value": "30",
          "weight": 0.8571428571428571
        },
        {
          "label": "temp.",
          "value": "35",
          "weight": 1
        }
      ]
    },
    "description": "Une chaîne conditionnelle vérifie la température par rapport à 20 premières et 30 secondes. La température est de 35. Elle correspond au test 1, elle imprime donc l'étiquette chaude et n'atteint jamais la chaleur. Faites d'abord le test le plus extrême pour réparer la chaîne. Les barres montrent les deux seuils et 35 à l'échelle."
  },
  "dictionaries": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "Ada",
          "value": "8",
          "weight": 0.8
        },
        {
          "label": "Lin",
          "value": "10",
          "weight": 1
        },
        {
          "label": "Sam",
          "value": "7",
          "weight": 0.7
        }
      ]
    },
    "description": "Un dictionnaire mappe les clés aux valeurs. Dans scores = {\"Ada\": 8, \"Lin\": 10, \"Sam\": 7}, la clé Ada contient 8, Lin en détient 10 et Sam en détient 7. scores[\"Lin\"] renvoie 10. L'instruction scores[\"Ada\"] = 9 change la valeur d'Ada en 9."
  },
  "complexity": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "binaire",
          "value": "2",
          "weight": 0.5
        },
        {
          "label": "linéaire",
          "value": "4",
          "weight": 1
        }
      ]
    },
    "description": "Avec 4 éléments, une recherche binaire nécessite au plus 2 comparaisons et une recherche linéaire en nécessite jusqu'à 4. Avec 8 éléments, les comptes sont 3 et 8. Doubler la liste double le travail linéaire, qui est O(n), mais n'ajoute qu'une seule comparaison à la recherche binaire, qui est O(log n)."
  },
  "lists-arrays": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "scores[0]",
          "value": "72",
          "weight": 0.8
        },
        {
          "label": "partitions[1]",
          "value": "85",
          "weight": 0.9444444444444444
        },
        {
          "label": "partitions[2]",
          "value": "64",
          "weight": 0.7111111111111111
        },
        {
          "label": "partitions[3]",
          "value": "90",
          "weight": 1
        }
      ]
    },
    "description": "Une liste Python appelée scores commence par quatre valeurs : 72, 85, 64 et 90. En comptant à partir de zéro, 72 se trouve à la position 0, 85 à 1, 64 à 2 et 90 à 3. Ainsi, scores[1] lit la deuxième valeur, 85. Une liste de quatre éléments se termine à la position 3."
  },
  "algorithms-search": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1024 articles",
          "value": "10",
          "weight": 0.5
        },
        {
          "label": "1 millions",
          "value": "20",
          "weight": 1
        }
      ]
    },
    "description": "Une recherche binaire réduit de moitié la partie de la liste qui mérite encore d'être vérifiée à chaque comparaison. Pour 1 024 éléments, il faut au plus 10 comparaisons, car 2 puissance 10 équivaut à 1 024. Pour 1 000 000 d’éléments, il en faut au plus 20, car 2 puissance 20 équivaut à 1 048 576. Les barres montrent les deux pires décomptes."
  },
  "electron-shells": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "2",
        "8",
        "1"
      ],
      "weights": [
        2,
        8,
        1
      ],
      "total": "11 électrons"
    },
    "description": "Un atome de sodium possède 11 électrons disposés en trois couches. La barre les divise en 2, 8 et 1. La première couche contient 2 électrons, la seconde en contient 8 et la troisième contient 1 électron externe. Le sodium appartient au groupe 1 à cause de cet électron externe unique."
  },
  "moles-calcs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "8.0 g",
          "value": "0,20 mole",
          "weight": 0.8
        },
        {
          "label": "10.0 g",
          "value": "0,25 mole",
          "weight": 1
        }
      ]
    },
    "description": "La masse relative de la formule de l'hydroxyde de sodium, NaOH, est de 40. Une mole de NaOH a une masse de 40 g. Donc 8,0 g équivaut à 8,0 divisé par 40, soit 0,20 mole. 10,0 g équivaut à 10,0 divisé par 40, soit 0,25 mole. Les barres montrent les deux masses à l'échelle."
  },
  "rates-reaction": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "72 cm³",
          "value": "0,40 cm³/s",
          "weight": 1
        },
        {
          "label": "48 cm³",
          "value": "0,40 cm³/s",
          "weight": 1
        }
      ]
    },
    "description": "Deux expériences produisent du gaz au même débit moyen. 72 centimètres cubes collectés en 3,0 minutes correspondent à 72 divisé par 180, soit 0,40 centimètres cubes par seconde. 48 centimètres cubes collectés en 2,0 minutes équivaut à 48 divisé par 120, ce qui équivaut également à 0,40 centimètre cube par seconde. Les barres sont égales parce que les tarifs sont égaux, même si les volumes diffèrent."
  },
  "acids-bases": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "avant",
          "value": "pH 3",
          "weight": 0.75
        },
        {
          "label": "après",
          "value": "pH 4",
          "weight": 1
        }
      ]
    },
    "description": "Diluer un acide fort par dix augmente son pH d'une unité, de pH 3 à pH 4. La concentration en ions hydrogène chute de 10 à moins 3 à 10 à moins 4 moles par décimètre cube, soit un facteur dix. Le pH est une échelle logarithmique, donc une unité correspond à un changement décuplé."
  },
  "organic-intro": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "méthane",
          "value": "4 H",
          "weight": 0.5
        },
        {
          "label": "éthane",
          "value": "6 H",
          "weight": 0.75
        },
        {
          "label": "propane",
          "value": "8 H",
          "weight": 1
        }
      ]
    },
    "description": "Trois alcanes dans l'ordre. Le méthane est CH₄, avec 4 atomes d'hydrogène. L'éthane est C₂H₆, avec 6. Le propane est C₃H₈, avec 8. Chaque alcane ajoute un carbone et deux hydrogènes, donc les barres grandissent du même pas."
  },
  "atoms-elements": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "carbone",
          "value": "6",
          "weight": 0.8571428571428571
        },
        {
          "label": "azote",
          "value": "7",
          "weight": 1
        }
      ]
    },
    "description": "Le nombre de protons définit l'élément. Un atome avec 6 protons est du carbone. Un atome avec 7 protons est de l'azote. Un atome neutre a le même nombre d’électrons que les protons, donc le carbone a 6 électrons et l’azote en a 7. Les barres montrent le nombre de protons à l’échelle."
  },
  "covalent-bonding": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "2",
        "6"
      ],
      "weights": [
        2,
        6
      ],
      "total": "8 électrons"
    },
    "description": "Un atome d'oxygène possède 8 électrons. La barre les divise en 2 et 6 : deux dans la première coque et six dans la deuxième coque. Deux électrons supplémentaires complètent la deuxième couche, donc un atome d'oxygène forme deux liaisons covalentes."
  },
  "periodic-table": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "2",
        "8",
        "7"
      ],
      "weights": [
        2,
        8,
        7
      ],
      "total": "17 électrons"
    },
    "description": "Un atome de chlore possède 17 électrons. Ses coquilles contiennent 2, 8 et 7. Trois coquilles occupées mettent le chlore en période 3. Sept électrons externes le placent dans le groupe 7. La barre divise les 17 électrons par coquille."
  },
  "analysis-tests": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "Cu²⁺",
          "value": "2 OH⁻",
          "weight": 0.6666666666666666
        },
        {
          "label": "Fe³⁺",
          "value": "3 OH⁻",
          "weight": 1
        }
      ]
    },
    "description": "L'ajout d'ions hydroxyde à une solution de cuivre (II) donne un précipité bleu. L'équation est Cu²⁺ + 2OH⁻ → Cu(OH)₂(s), donc chaque ion Cu²⁺ prend deux ions OH⁻. Pour le fer (III), le précipité est brun et l'équation est Fe³⁺ + 3OH⁻ → Fe(OH)₃(s). Les barres indiquent le nombre d’ions hydroxyde dont chaque ion positif a besoin."
  },
  "compounds-mixtures": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "2 H",
        "1 O"
      ],
      "weights": [
        2,
        1
      ],
      "total": "eau"
    },
    "description": "L'eau est composée de deux éléments réunis dans un rapport fixe. Deux atomes d'hydrogène se lient à un atome d'oxygène, sa formule est donc H₂O. La barre divise l'eau en 2 H et 1 O. Le chlorure de sodium, NaCl, est un composé ionique avec Na⁺ et Cl⁻ dans un rapport de 1 pour 1."
  },
  "electrolysis": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "Na⁺",
          "value": "1 e⁻",
          "weight": 0.5
        },
        {
          "label": "Pb²⁺",
          "value": "2 e⁻",
          "weight": 1
        }
      ]
    },
    "description": "Un ion sodium gagne 1 électron à la cathode : Na⁺ + e⁻ → Na. Un ion plomb(II) gagne 2 électrons : Pb²⁺ + 2e⁻ → Pb. Les barres montrent les électrons que chaque ion gagne. A l'anode, 2 ions chlorure perdent chacun 1 électron pour former une molécule de chlore : 2Cl⁻ → Cl₂ + 2e⁻."
  },
  "equilibria": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "N₂ + 3H₂",
          "value": "4",
          "weight": 1
        },
        {
          "label": "2NH₃",
          "value": "2",
          "weight": 0.5
        }
      ]
    },
    "description": "Pour l'équilibre Haber N₂ + 3H₂ ⇌ 2NH₃, comptez les molécules de gaz. Il y en a 4 à gauche et 2 à droite. Une pression plus élevée pousse la balance vers le plus petit nombre de molécules de gaz, c'est-à-dire vers l'ammoniac. Les barres montrent 4 et 2 à l'échelle."
  },
  "ionic-bonding": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "Na⁺",
          "value": "10 e⁻",
          "weight": 0.5555555555555556
        },
        {
          "label": "Cl⁻",
          "value": "18 e⁻",
          "weight": 1
        }
      ]
    },
    "description": "Un atome de sodium est 2, 8, 1. Il perd son électron externe pour former Na⁺, qui a 10 électrons dans la configuration 2, 8. Un atome de chlore est 2, 8, 7. Il gagne un électron pour former Cl⁻, qui a 18 électrons dans la configuration 2, 8, 8. Les barres montrent le nombre d'électrons des deux ions."
  },
  "metallic-bonding": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "Mg²⁺",
          "value": "2 e⁻",
          "weight": 0.6666666666666666
        },
        {
          "label": "Al³⁺",
          "value": "3 e⁻",
          "weight": 1
        }
      ]
    },
    "description": "Dans un réseau métallique, chaque atome apporte ses électrons externes à un pool partagé. Un atome de magnésium donne 2 électrons externes et un atome d'aluminium en donne 3. Le sodium en donne 1. Les électrons sont délocalisés, ils ne sont donc pas transférés vers un anion. Les barres montrent les électrons externes du magnésium et de l'aluminium."
  },
  "decimals": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "d'abord",
          "value": "0.45",
          "weight": 0.9
        },
        {
          "label": "deuxième",
          "value": "0.50",
          "weight": 1
        }
      ]
    },
    "description": "Comparez 0,45 avec 0,5. Écrivez 0,5 sous la forme 0,50 pour que les deux valeurs aient deux décimales. 0,45 équivaut à 4 dixièmes et 5 centièmes. 0,50 équivaut à 5 dixièmes et 0 centième. Puisque 50 dépasse 45 à la place des centièmes, 0,5 est le plus grand nombre. Les barres montrent les deux valeurs à mettre à l'échelle."
  },
  "fraction-ops": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "1/6",
        "1/6",
        "1/6",
        "1/6"
      ],
      "weights": [
        1,
        1,
        1,
        1
      ],
      "total": "2/3"
    },
    "description": "Deux tiers divisés par un sixième demande combien de sixièmes correspondent à deux tiers. La barre divise les deux tiers en quatre parties égales d'un sixième. Quatre sixièmes font deux tiers, car 4 fois 1/6 font 4/6, ce qui se simplifie en 2/3. La réponse est donc 4."
  },
  "factors-primes": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "24",
          "value": "8",
          "weight": 0.8888888888888888
        },
        {
          "label": "36",
          "value": "9",
          "weight": 1
        }
      ]
    },
    "description": "Les barres comptent les facteurs de 24 et 36. Il existe 8 facteurs de 24 et 9 facteurs de 36. Leurs factorisations premières diffèrent : 24 vaut 2³ × 3 et 36 vaut 2² × 3². Le facteur commun le plus élevé est 2² × 3, soit 12, et le multiple commun le plus petit est 2³ × 3², soit 72."
  },
  "negatives": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "commencer",
          "value": "5",
          "weight": 0.625
        },
        {
          "label": "résultat",
          "value": "8",
          "weight": 1
        }
      ]
    },
    "description": "Le calcul 5 − (−3) demande le déplacement de 5 trois places vers la droite. Cela atterrit sur 8. Supprimer un négatif revient à ajouter sa taille : 5 + 3 = 8. Les barres montrent la valeur de départ et le résultat à l'échelle."
  },
  "order-ops": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "comme écrit",
          "value": "14",
          "weight": 0.7
        },
        {
          "label": "entre parenthèses",
          "value": "20",
          "weight": 1
        }
      ]
    },
    "description": "En 2 + 3 × 4, la multiplication s'exécute avant l'addition. Ainsi, 3 × 4 vaut 12 et 2 + 12 vaut 14. Les parenthèses modifient l'ordre : (2 + 3) × 4 vaut 5 × 4, soit 20. Les barres montrent les deux résultats à l'échelle."
  },
  "averages": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "médian",
          "value": "140",
          "weight": 0.4666666666666667
        },
        {
          "label": "signifier",
          "value": "300",
          "weight": 1
        }
      ]
    },
    "description": "Les ventes quotidiennes sont de 120 £, 140 £, 140 £, 160 £ et 940 £. Le total est de 1 500 £, donc la moyenne est de 1 500 £ divisé par 5, soit 300 £. La médiane est la valeur moyenne dans l'ordre, soit 140 £. Le montant de 940 £ est une valeur aberrante, donc la médiane décrit mieux une journée typique. Les barres montrent les deux moyennes à l'échelle."
  },
  "probability-basics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "même",
          "value": "3",
          "weight": 1
        },
        {
          "label": "1 ou 2",
          "value": "2",
          "weight": 0.6666666666666666
        }
      ]
    },
    "description": "Un dé équitable a six résultats : 1, 2, 3, 4, 5 et 6. Les résultats pairs sont 2, 4 et 6, soit trois des six, donc la probabilité est de 3/6 ou 1/2. Les résultats 1 et 2 sont deux des six, donc la probabilité est de 2/6, ou 1/3. Les barres montrent les deux comptes à l'échelle."
  },
  "tree-diagrams": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "même",
          "value": "5/9",
          "weight": 1
        },
        {
          "label": "différent",
          "value": "4/9",
          "weight": 0.7999999999999999
        }
      ]
    },
    "description": "Une roulette atterrit sur le rouge avec une probabilité de 1/3 et sur le bleu avec une probabilité de 2/3. Deux tours donnent quatre chemins. Le rouge puis le rouge vaut 1/9 et le bleu puis le bleu vaut 4/9, donc la même couleur deux fois vaut 5/9. Le rouge puis le bleu valent 2/9 et le bleu puis le rouge valent 2/9, donc les différentes couleurs valent 4/9. Les barres montrent les deux totaux à l'échelle."
  },
  "scatter-correlation": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x = 2",
          "value": "58",
          "weight": 0.7435897435897436
        },
        {
          "label": "x = 4.5",
          "value": "70.5",
          "weight": 0.9038461538461539
        },
        {
          "label": "x = 6",
          "value": "78",
          "weight": 1
        }
      ]
    },
    "description": "Une ligne de tendance passe par (2, 58) et (6, 78). Son gradient est de 78 moins 58, soit 20, divisé par 6 moins 2, soit 4. Cela donne 5. Utiliser y = 5x + c en (2, 58) donne c = 48. À x = 4,5, la droite prédit y = 5 fois 4,5 plus 48, soit 70,5. Les barres montrent les trois valeurs à mettre à l'échelle."
  },
  "data-charts": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "l'année dernière",
          "value": "32",
          "weight": 0.8888888888888888
        },
        {
          "label": "cette année",
          "value": "36",
          "weight": 1
        }
      ]
    },
    "description": "Le nombre de déplacements à vélo est passé de 32 l'année dernière à 36 cette année. La véritable augmentation est de 4, soit 12,5 pour cent de 32. Les barres partent de zéro et affichent 32 et 36 à l'échelle, de sorte que l'augmentation semble faible. Un graphique dont l'axe commence à 30 dessine des barres de 2 et 6, ce qui donne l'impression que la hausse est trois fois plus haute."
  },
  "sequences": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "rangée 1",
          "value": "20",
          "weight": 0.6896551724137931
        },
        {
          "label": "rangée 2",
          "value": "23",
          "weight": 0.7931034482758621
        },
        {
          "label": "rangée 3",
          "value": "26",
          "weight": 0.896551724137931
        },
        {
          "label": "rangée 4",
          "value": "29",
          "weight": 1
        }
      ]
    },
    "description": "Un théâtre dispose de 20 sièges dans la rangée 1, et chaque rangée compte 3 sièges de plus que la rangée précédente. La rangée 2 en a 23, la rangée 3 en a 26 et la rangée 4 en a 29. La règle est sièges = 3n + 17. Pour la rangée 30, 3 fois 30 plus 17 donne 107 sièges. Les barres montrent les quatre premières lignes à mettre à l'échelle."
  },
  "inequalities": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x = 5",
          "value": "5",
          "weight": 0.8333333333333334
        },
        {
          "label": "x = 6",
          "value": "6",
          "weight": 1
        }
      ]
    },
    "description": "Résolvez 4x − 3 ≤ 17. Ajoutez 3 aux deux côtés : 4x ≤ 20. Divisez par 4 : x ≤ 5. À x = 5, 4 fois 5 moins 3 égale 17, ce qui satisfait l'inégalité. À x = 6, 4 fois 6 moins 3 égale 21, ce qui n'est pas le cas. Les barres montrent les deux valeurs de test à l'échelle."
  },
  "functions": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "f(2)",
          "value": "7",
          "weight": 0.6363636363636364
        },
        {
          "label": "f(4)",
          "value": "11",
          "weight": 1
        }
      ]
    },
    "description": "La fonction f(x) = 2x + 3 double l'entrée et ajoute 3. Pour x = 2, 2 fois 2 plus 3 vaut 7, donc f(2) = 7. Pour x = 4, 2 fois 4 plus 3 vaut 11, donc f(4) = 11. Les barres montrent les deux sorties à l'échelle."
  },
  "polynomials": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "P(5)",
          "value": "56",
          "weight": 0.4666666666666667
        },
        {
          "label": "P(6)",
          "value": "120",
          "weight": 1
        }
      ]
    },
    "description": "Pour P(x) = x³ − 2x² − 5x + 6, remplacez chaque x par l'entrée. À x = 5, 125 − 50 − 25 + 6 vaut 56. À x = 6, 216 − 72 − 30 + 6 vaut 120. Les barres montrent les deux valeurs à mettre à l'échelle. P(1) vaut 0, donc x − 1 est un facteur."
  },
  "sim-equations-quad": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "doubler",
          "value": "5",
          "weight": 1
        },
        {
          "label": "courbe",
          "value": "5",
          "weight": 1
        }
      ]
    },
    "description": "La droite y = x + 3 et la courbe y = x² + 1 se rejoignent là où toutes deux donnent le même y. Les mettre égaux donne x + 3 = x² + 1, donc x² − x − 2 = 0, ce qui se factorise comme (x − 2)(x + 1). Les racines sont x = 2 et x = −1. À x = 2, les deux donnent y = 5, donc (2, 5) se situe sur les deux. Les barres montrent les deux valeurs y à x = 2."
  },
  "standard-form": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "produit",
          "value": "12 000",
          "weight": 0.6
        },
        {
          "label": "quotient",
          "value": "20 000",
          "weight": 1
        }
      ]
    },
    "description": "En multipliant 3 × 10⁵ par 4 × 10⁻², on multiplie les coefficients, 3 fois 4 = 12, et on ajoute les indices, 5 plus −2 = 3. Cela donne 12 × 10³, soit 1,2 × 10⁴, soit 12 000. Diviser 6 × 10⁷ par 3 × 10³ divise les coefficients, 6 par 3 fait 2 et soustrait les indices, 7 moins 3 fait 4. Cela donne 2 × 10⁴, soit 20 000. Les barres montrent les deux résultats à l'échelle."
  },
  "trig-identity": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "péché θ",
          "value": "3/5",
          "weight": 0.7499999999999999
        },
        {
          "label": "cos θ",
          "value": "4/5",
          "weight": 1
        },
        {
          "label": "bronzage θ",
          "value": "3/4",
          "weight": 0.9375
        }
      ]
    },
    "description": "Pour un angle aigu avec sin θ = 3/5, utilisez sin²θ + cos²θ = 1. Neuf vingt-cinquièmes plus cos²θ valent 1, donc cos²θ vaut 16/25 et cos θ vaut 4/5. Alors tan θ est sin θ divisé par cos θ, qui est 3/5 divisé par 4/5, ce qui donne 3/4. Les barres montrent les trois ratios à mettre à l'échelle."
  },
  "forces-basics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "résultant",
          "value": "4.0 N",
          "weight": 0.6666666666666666
        },
        {
          "label": "avant",
          "value": "6.0 N",
          "weight": 1
        }
      ]
    },
    "description": "Un chariot de 2,0 kilogrammes a 6,0 newtons qui le poussent vers l'avant et 2,0 newtons de friction contre lui. Les forces pointent dans des directions opposées, donc soustrayez : 6,0 moins 2,0 donne une résultante de 4,0 newtons vers l'avant. L'accélération est la force divisée par la masse : 4,0 divisé par 2,0 correspond à 2,0 mètres par seconde au carré. Les barres montrent la résultante et la force vers l'avant à l'échelle."
  },
  "radioactivity": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "commencer",
          "value": "80 g",
          "weight": 1
        },
        {
          "label": "5 jours",
          "value": "40 g",
          "weight": 0.5
        }
      ]
    },
    "description": "Un échantillon contient 80 grammes d'un isotope radioactif avec une demi-vie de 5 jours. Après une demi-vie de 5 jours, la moitié s'est décomposée et il reste 40 grammes. Après 10 jours, il reste 20 grammes. Après 15 jours, il reste 10 grammes, car 80 fois un demi-cube fait 10. Les barres indiquent la masse de départ et la masse après 5 jours à l'échelle."
  },
  "motion-graphs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "2 s",
          "value": "4 m/s",
          "weight": 0.5
        },
        {
          "label": "4 s",
          "value": "8 m/s",
          "weight": 1
        }
      ]
    },
    "description": "Un cycliste part du repos et accélère régulièrement jusqu'à 8 mètres par seconde en 4 secondes. Le gradient du graphique vitesse-temps est l’accélération : 8 divisé par 4 fait 2 mètres par seconde au carré. Après 2 secondes, la vitesse est de 4 mètres par seconde, et après 4 secondes, elle est de 8. L'aire sous le graphique est un triangle, et la moitié de 4 multipliée par 8 fait 16 mètres. Les barres montrent les deux vitesses à mettre à l'échelle."
  }
};
