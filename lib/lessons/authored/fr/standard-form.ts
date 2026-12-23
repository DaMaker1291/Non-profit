import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (fr). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const FRENCH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "standard-form",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Mathématiques GCSE, nombre : notation scientifique, conversion entre écriture décimale et notation scientifique, comparaison des ordres de grandeur et calcul avec des nombres en notation scientifique",
    "level": "Cycle 4 à GCSE",
    "note": "Portée citée selon le contenu publié des mathématiques du GCSE. Toutes les explications, exemples, exercices d'entraînement, évaluations et la tâche de transfert de données sont originaux. Aucun texte de spécification, extrait de manuel ou question d'examen n'est reproduit."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Écrire un nombre très grand ou très petit en notation scientifique et expliquer le signe de l'exposant en fonction de la direction dans laquelle la virgule s'est déplacée.",
      "evidence": "L'apprenant écrit 3 600 000 sous la forme 3,6 × 10⁶ et 0,00042 sous la forme 4,2 × 10⁻⁴, en précisant que le déplacement de six rangs vers la gauche donne un exposant positif et de quatre rangs vers la droite donne un exposant négatif."
    },
    {
      "statement": "Convertir un nombre de la notation scientifique vers l'écriture décimale sans perdre ni inventer de zéros.",
      "evidence": "L'apprenant écrit 5,08 × 10³ sous la forme 5 080 et 2,7 × 10⁻² sous la forme 0,027, en plaçant les chiffres du coefficient plutôt qu'en comptant les zéros au hasard."
    },
    {
      "statement": "Multiplier et diviser des nombres en notation scientifique en combinant les coefficients et en appliquant les règles de calcul des puissances de dix.",
      "evidence": "L'apprenant calcule (3 × 10⁵) × (4 × 10⁻²) comme étant 1,2 × 10⁴ et (6 × 10⁷) ÷ (3 × 10³) comme étant 2 × 10⁴, en ajustant le coefficient lorsqu'il sort de l'intervalle compris entre 1 et 10."
    },
    {
      "statement": "Comparer deux nombres en notation scientifique par leur ordre de grandeur, et utiliser cette comparaison pour juger une affirmation concernant l'échelle.",
      "evidence": "L'apprenant affirme que 3,4 × 10⁴ est dix fois plus grand que 3,4 × 10³ car les exposants diffèrent d'une unité, sans avoir besoin de développer aucun des deux nombres."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "indices-intro",
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Dans le nombre 4 072, que représente le 4, et que représente le 7 ?",
        "answer": "Le 4 représente quatre milliers, car il est situé quatre rangs à gauche des unités. Le 7 représente sept dizaines, car il est situé un rang à gauche des unités. Décaler un chiffre d'un rang vers la gauche multiplie sa valeur par dix.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Combien vaut 10³ × 10², et que deviennent les exposants lorsque l'on multiplie des puissances de même base ?",
        "answer": "10³ × 10² = 10⁵. Les exposants s'additionnent car le premier facteur contribue pour trois dizaines et le second pour deux dizaines supplémentaires, soit au total cinq dizaines multipliées ensemble.",
        "targets": [
          "indices-intro"
        ]
      },
      {
        "id": "d3",
        "question": "Quelle fraction représente 10⁻², et pourquoi un exposant négatif produit-il une fraction plutôt qu'un nombre négatif ?",
        "answer": "10⁻² = 1 ÷ 10² = 1/100. Un exposant négatif enregistre une division par ce nombre de facteurs dix, et non une valeur négative ; le résultat est positif et plus petit que un.",
        "targets": [
          "indices-intro"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Le Soleil est à environ 150 000 000 km de la Terre. Un cheveu humain mesure environ 0,00007 m de large. Comment pouvez-vous écrire ces deux valeurs avec un coefficient court et une puissance de dix ?",
    "why": "La science utilise des dimensions qui diffèrent par de nombreuses puissances de dix, où un seul zéro manquant change le résultat d'un facteur dix. La notation scientifique conserve les chiffres dans un coefficient et enregistre l'ordre de grandeur sous forme de puissance de dix."
  },
  "explanation": [
    {
      "heading": "Le coefficient contient les chiffres ; la puissance indique l'échelle",
      "paragraphs": [
        "Un nombre est en écriture scientifique lorsqu'il s'écrit sous la forme A × 10ⁿ. A est compris entre 1 inclus et 10 exclus. n est un entier relatif. A porte les chiffres et 10ⁿ indique l'ordre de grandeur. Les chiffres de 3 600 000 sont 3 et 6, donc A vaut 3,6. Dans 3,6 la virgule est après le 6. Dans 3 600 000 elle est située six rangs plus à droite. Décalez-la de six rangs vers la gauche pour obtenir 3,6. Ainsi, 3 600 000 est égal à 3,6 × 10⁶. L'exposant est positif car le nombre est plus grand que 3,6.",
        "Pour un nombre plus petit que un, on effectue le mouvement inverse. Le premier chiffre non nul de 0,00042 est 4. La virgule doit se décaler de quatre rangs vers la droite pour se placer juste après, ce qui donne 4,2. Le coefficient est maintenant plus grand que le nombre de départ. La puissance de dix doit le réduire à nouveau : 4,2 × 10⁻⁴. Un exposant négatif ne signifie pas que la valeur est négative. Il indique une division par quatre puissances de dix. Ainsi, 4,2 × 10⁻⁴ est positif, alors que −4,2 × 10⁴ est négatif.",
        "L'intervalle 1 ≤ A < 10 rend l'écriture unique. Sans cette règle, 36 × 10⁵ et 0,36 × 10⁷ conviendraient tous les deux. Une même quantité aurait deux écritures différentes. Fixer A entre 1 et 10 donne à chaque nombre non nul une seule écriture scientifique. Zéro est l'exception. Comme il n'a aucun chiffre significatif, il s'écrit tout simplement 0."
      ],
      "taught": {
        "paragraphs": [
          "Un nombre est en notation scientifique lorsqu'il est écrit sous la forme A × 10ⁿ, où A est au moins égal à 1 et strictement inférieur à 10, et n est un nombre entier relatif. Le coefficient A contient les chiffres et 10ⁿ donne l'ordre de grandeur. Les chiffres de 3 600 000 sont 3 et 6, donc A vaut 3,6 ; la virgule se déplace de six rangs vers la gauche, ce qui donne 3,6 × 10⁶. L'exposant est positif car le nombre est supérieur à 3,6.",
          "Pour un nombre inférieur à un, la virgule se déplace dans l'autre sens. Dans 0,00042, le premier chiffre non nul est 4, et la virgule se déplace de quatre rangs vers la droite pour donner 4,2, donc le nombre est 4,2 × 10⁻⁴. Un exposant négatif indique une division par des puissances de dix ; il ne rend pas la valeur du nombre négative. L'intervalle 1 ≤ A < 10 rend l'écriture unique, et zéro est l'exception, écrit 0."
        ],
        "keyTerms": [
          "notation scientifique",
          "coefficient",
          "exposant"
        ],
        "question": "Quel nombre est écrit en notation scientifique ?",
        "choices": [
          {
            "text": "3,6 × 10⁶",
            "correct": true,
            "why": "Le coefficient 3,6 est compris entre 1 et 10 et l'exposant 6 est un nombre entier, il s'agit donc d'une notation scientifique."
          },
          {
            "text": "36 × 10⁵",
            "correct": false,
            "why": "36 n'est pas inférieur à 10. Diviser le coefficient par 10 et ajouter 1 à l'exposant donne 3,6 × 10⁶."
          },
          {
            "text": "0,36 × 10⁷",
            "correct": false,
            "why": "0,36 est inférieur à 1. Le multiplier par 10 et réduire l'exposant de 1 donne 3,6 × 10⁶."
          },
          {
            "text": "10 × 10⁶",
            "correct": false,
            "why": "10 n'est pas inférieur à 10. Le coefficient doit satisfaire 1 ≤ A < 10, donc on écrit 1 × 10⁷."
          }
        ],
        "why": "La notation scientifique nécessite un coefficient compris entre 1 inclus et 10 exclus, donc seul 3,6 × 10⁶ convient.",
        "rule": "Un nombre est en notation scientifique lorsqu'il est écrit sous la forme A × 10ⁿ avec 1 ≤ A < 10 et n un nombre entier relatif.",
        "formula": {
          "notation": "3 600 000 = 3,6 × 10⁶\n0,00042 = 4,2 × 10⁻⁴\nintervalle : 1 ≤ A < 10\n−4,2 × 10⁴ est négatif, tandis que 4,2 × 10⁻⁴ est positif",
          "meaning": "Le coefficient conserve les chiffres entre 1 et 10. Un exposant positif agrandit le nombre ; un exposant négatif le rend plus petit que le coefficient.",
          "example": "Déplacer la virgule vers la gauche de 3 600 000 à 3,6 demande six rangs, donc l'exposant est +6. La déplacer vers la droite de 0,00042 à 4,2 demande quatre rangs, donc l'exposant est −4."
        },
        "quickGo": {
          "prompt": "Écrire 0,00063 en notation scientifique.",
          "choices": [
            {
              "text": "6,3 × 10⁻⁴",
              "correct": true,
              "why": "Placer la virgule après le premier chiffre non nul, 6, donne 6,3. Elle se déplace de quatre rangs vers la droite, donc l'exposant est −4."
            },
            {
              "text": "6,3 × 10⁻³",
              "correct": false,
              "why": "La virgule se déplace de quatre rangs de 0,00063 à 6,3, pas trois. L'exposant est −4."
            },
            {
              "text": "63 × 10⁻⁵",
              "correct": false,
              "why": "63 n'est pas inférieur à 10, ce n'est donc pas la notation scientifique. Cela équivaut à 6,3 × 10⁻⁴."
            },
            {
              "text": "6,3 × 10⁴",
              "correct": false,
              "why": "Le nombre d'origine est inférieur à 1, donc l'exposant doit être négatif : 6,3 × 10⁻⁴."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La conversion consiste à placer les chiffres, pas à compter les zéros",
      "paragraphs": [
        "Convertissez 5,08 × 10³ en nombre décimal. Déplacez la virgule de trois rangs vers la droite : 5,08, 50,8, 508, puis 5080. Les chiffres 5, 0 et 8 conservent leur ordre. Seule la virgule se déplace. La réponse est 5080, et non 508 000 ni 5008. Compter les zéros à vue d'œil est source d'erreurs. Le coefficient peut déjà contenir un zéro. Placez plutôt les chiffres du coefficient.",
        "Un exposant négatif déplace la virgule vers la gauche. Pour 2,7 × 10⁻², déplacez-la de deux rangs vers la gauche : 0,27, puis 0,027. Le zéro avant la virgule n'est pas un chiffre significatif. Il indique la position de la virgule. La règle est la même pour chaque coefficient. L'exposant donne le nombre de rangs. Son signe donne la direction. Écrivez l'étape intermédiaire une fois pour éviter de déplacer la virgule trop loin.",
        "Vérifiez la taille du résultat par rapport à l'exposant. Un exposant positif donne un nombre au moins aussi grand que le coefficient. Un exposant négatif donne un nombre inférieur à un. Si 2,7 × 10⁻² donnait 270, la direction était mauvaise. Les chiffres pourraient être corrects malgré tout. Cette vérification ne prend qu'une seconde et permet d'éviter les erreurs qu'une page remplie de zéros dissimule."
      ],
      "taught": {
        "paragraphs": [
          "Pour convertir 5,08 × 10³ en un nombre ordinaire, déplacez la virgule de trois rangs vers la droite : 5,08, 50,8, 508, puis 5 080. Les chiffres 5, 0 et 8 conservent leur ordre ; seule la virgule se déplace. Le coefficient peut contenir un zéro, donc placez les chiffres plutôt que de compter les zéros.",
          "Un exposant négatif déplace la virgule vers la gauche : 2,7 × 10⁻² devient 0,027 après deux rangs vers la gauche. Le zéro avant la virgule marque la valeur positionnelle, et non un chiffre significatif. Vérifiez la taille par rapport à l'exposant : un exposant positif donne un nombre au moins aussi grand que le coefficient, tandis qu'un exposant négatif donne un nombre inférieur à un."
        ],
        "keyTerms": [
          "virgule",
          "nombre ordinaire",
          "valeur positionnelle"
        ],
        "question": "Écrivez 5,08 × 10³ comme un nombre ordinaire.",
        "choices": [
          {
            "text": "5,080",
            "correct": true,
            "why": "Déplacez la virgule de trois rangs vers la droite : 5,08 → 50,8 → 508 → 5 080."
          },
          {
            "text": "5,008",
            "correct": false,
            "why": "Cela traite le zéro dans 5,08 comme un emplacement à décaler. Déplacer de trois rangs donne 5 080."
          },
          {
            "text": "508",
            "correct": false,
            "why": "Cela déplace la virgule de seulement deux rangs. Trois rangs vers la droite à partir de 5,08 donne 5 080."
          },
          {
            "text": "50,800",
            "correct": false,
            "why": "Cela déplace la virgule de quatre rangs. L'exposant est 3, donc la réponse est 5 080."
          }
        ],
        "why": "L'exposant 3 déplace la virgule de trois rangs vers la droite, transformant 5,08 en 5 080.",
        "rule": "Pour convertir depuis l'écriture scientifique, déplacez la virgule du nombre de rangs indiqué par l'exposant : vers la droite pour un positif et vers la gauche pour un négatif.",
        "formula": {
          "notation": "5,08 × 10³ : déplacer 3 vers la droite → 5 080\n2,7 × 10⁻² : déplacer 2 vers la gauche → 0,027\n4,07 × 10³ : déplacer 3 vers la droite → 4 070",
          "meaning": "L'exposant indique de combien de rangs déplacer la virgule, et son signe indique la direction. Gardez les chiffres du coefficient dans l'ordre pendant que vous la déplacez.",
          "example": "Dans 5,08 × 10³ le zéro se situe entre le 5 et le 8, donc la réponse est 5 080, pas 5 008. La vérification consiste à déplacer la virgule de trois rangs en arrière pour retrouver 5,08."
        },
        "quickGo": {
          "prompt": "Écrivez 3,4 × 10⁻³ comme un nombre ordinaire.",
          "choices": [
            {
              "text": "0.0034",
              "correct": true,
              "why": "Déplacez la virgule de trois rangs vers la gauche à partir de 3,4 : 0,34, 0,034, 0,0034."
            },
            {
              "text": "0.034",
              "correct": false,
              "why": "Cela déplace la virgule de deux rangs vers la gauche. L'exposant est −3, donc déplacez de trois rangs vers 0,0034."
            },
            {
              "text": "3,400",
              "correct": false,
              "why": "Cela déplace la virgule dans le mauvais sens. Un exposant négatif rend le nombre inférieur à 1, donnant 0,0034."
            },
            {
              "text": "0.00034",
              "correct": false,
              "why": "Cela déplace la virgule de quatre rangs vers la gauche. L'exposant est −3, donnant 0,0034."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La multiplication et la division séparent les chiffres des puissances",
      "paragraphs": [
        "La multiplication peut être réorganisée. (3 × 10⁵) × (4 × 10⁻²) devient (3 × 4) × (10⁵ × 10⁻²). Les coefficients donnent 12. Les puissances donnent 10³. Le résultat est 12 × 10³, ce qui n'est pas la notation scientifique. 12 n'est pas inférieur à 10. Écrivez 12 comme 1.2 × 10¹ et ajoutez les puissances : 1.2 × 10⁴. Cet ajustement n'est pas un simple rangement. Il rétablit l'unique plage autorisée.",
        "La division soustrait les exposants. Divisez le travail en coefficients et en puissances : (6 ÷ 3) × (10⁷ ÷ 10³). Cela donne 2 × 10⁴. Un coefficient inférieur à 1 nécessite qu'un facteur dix soit déplacé. (2 × 10³) ÷ (8 × 10⁵) donne 0.25 × 10⁻². Déplacez un dix de la puissance pour obtenir 2.5 × 10⁻³. L'exposant diminue de un car le coefficient a été multiplié par dix.",
        "L'addition et la soustraction nécessitent d'abord des puissances identiques. 4.2 × 10⁵ + 3.5 × 10⁴ ne fait pas 7.7 × 10⁹. Faites correspondre la puissance la plus petite : 3.5 × 10⁴ = 0.35 × 10⁵. Ensuite, ajoutez 4.2 + 0.35 = 4.55, donc le résultat est 4.55 × 10⁵. L'exposant reste à l'échelle la plus grande. Le coefficient peut avoir besoin d'être réécrit ensuite. Gardez les trois méthodes séparées."
      ],
      "taught": {
        "paragraphs": [
          "Pour multiplier en notation scientifique, réorganisez les termes : (3 × 10⁵) × (4 × 10⁻²) = (3 × 4) × (10⁵ × 10⁻²) = 12 × 10³. Le coefficient 12 n'est pas inférieur à 10, alors écrivez 12 = 1.2 × 10¹ et ajoutez la puissance pour obtenir 1.2 × 10⁴. Les règles de calcul sur les puissances combinent les puissances de dix tandis que les coefficients se multiplient.",
          "Pour la division, divisez les coefficients et soustrayez les exposants : (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴. Si le coefficient devient inférieur à 1, déplacez un facteur dix : (2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³. Pour l'addition ou la soustraction, réécrivez d'abord les deux nombres avec la même puissance de dix : 4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵."
        ],
        "keyTerms": [
          "règles de calcul sur les puissances",
          "puissance de dix",
          "notation scientifique"
        ],
        "question": "Calculez (3 × 10⁵) × (4 × 10⁻²) en notation scientifique.",
        "choices": [
          {
            "text": "1.2 × 10⁴",
            "correct": true,
            "why": "Multipliez les coefficients : 3 × 4 = 12. Ajoutez les exposants : 5 + (−2) = 3, ce qui donne 12 × 10³ = 1.2 × 10⁴."
          },
          {
            "text": "12 × 10³",
            "correct": false,
            "why": "Ceci est égal en valeur mais n'est pas en notation scientifique, car 12 n'est pas inférieur à 10. Cela devient 1.2 × 10⁴."
          },
          {
            "text": "1.2 × 10³",
            "correct": false,
            "why": "Ajuster 12 à 1.2 retire un facteur dix du coefficient, donc l'exposant doit augmenter à 10⁴."
          },
          {
            "text": "1.2 × 10⁷",
            "correct": false,
            "why": "L'exposant 5 + (−2) est 3, pas 7. Ajouter 5 et 2 ignore le signe négatif sur −2."
          }
        ],
        "why": "Multipliez 3 et 4 pour obtenir 12, ajoutez les exposants pour obtenir 10³, puis écrivez 12 × 10³ comme 1.2 × 10⁴.",
        "rule": "Pour multiplier ou diviser des nombres en notation scientifique, combinez les coefficients et appliquez les règles de calcul sur les puissances aux puissances de dix, puis ajustez le coefficient pour qu'il soit compris entre 1 et 10.",
        "formula": {
          "notation": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴\n(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴\n(2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³\n4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵",
          "meaning": "Les coefficients se multiplient ou se divisent comme des nombres ordinaires. Les puissances de dix suivent les règles de calcul sur les puissances, et le coefficient est ajusté s'il sort de l'intervalle 1 à 10.",
          "example": "Diviser 2 par 8 donne 0.25, ce qui est inférieur à 1. Écrire 0.25 comme 2.5 × 10⁻¹ ajoute un à l'exposant, ce qui donne 2.5 × 10⁻³."
        },
        "quickGo": {
          "prompt": "Calculez (8 × 10⁶) ÷ (2 × 10²) en notation scientifique.",
          "choices": [
            {
              "text": "4 × 10⁴",
              "correct": true,
              "why": "Divisez les coefficients : 8 ÷ 2 = 4. Soustrayez les exposants : 6 − 2 = 4, donc la réponse est 4 × 10⁴."
            },
            {
              "text": "4 × 10⁸",
              "correct": false,
              "why": "Ceci ajoute les exposants au lieu de les soustraire. La division soustrait : 6 − 2 = 4."
            },
            {
              "text": "4 × 10³",
              "correct": false,
              "why": "Soustraire les exposants donne 6 − 2 = 4, pas 3. La réponse est 4 × 10⁴."
            },
            {
              "text": "16 × 10⁴",
              "correct": false,
              "why": "Ceci multiplie 8 par 2 au lieu de diviser. Le coefficient est 8 ÷ 2 = 4."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "L'exposant est une étiquette d'ordre de grandeur",
      "paragraphs": [
        "Comparez les exposants avant les coefficients. 3.4 × 10⁴ et 3.4 × 10³ partagent le même coefficient. Le premier est dix fois plus grand que le second car son exposant est supérieur de un. 9 × 10³ est plus petit que 1.1 × 10⁴, bien que 9 soit supérieur à 1.1. L'exposant l'emporte, car il multiplie par dix de plus. Des exposants égaux laissent les coefficients décider.",
        "C'est le langage des ordres de grandeur. Un pas dans l'exposant représente un facteur dix. Trois pas représentent un facteur mille. Dire qu'une quantité est deux ordres de grandeur plus grande est une affirmation sur les exposants. Cela ne dit rien sur les coefficients exacts. L'affirmation est volontairement approximative. Cela convient aux mesures n'ayant qu'un ou deux chiffres significatifs.",
        "L'étiquette révèle aussi une fausse précision. Écrire 150 000 000 km suggère que chaque zéro a été mesuré. Ce n'est pas le cas. Écrire 1.5 × 10⁸ km indique deux chiffres significatifs et une échelle. Le nombre de chiffres dans le coefficient est une affirmation sur la précision. L'écriture scientifique rend cette affirmation visible. Un apprenant qui lit l'exposant voit à la fois la taille et l'honnêteté."
      ],
      "taught": {
        "paragraphs": [
          "Comparez les exposants avant les coefficients. 3.4 × 10⁴ est dix fois plus grand que 3.4 × 10³ car son exposant est supérieur de un. 9 × 10³ est plus petit que 1.1 × 10⁴ même si 9 est plus grand que 1.1, car l'exposant multiplie par dix supplémentaire. Lorsque les exposants correspondent, les coefficients décident.",
          "Une étape dans l'exposant est un facteur de dix, et trois étapes sont un facteur de mille, donc un ordre de grandeur est une comparaison approximative d'échelle. L'écriture scientifique rend également les chiffres significatifs visibles : écrire 150 000 000 km suggère que chaque zéro a été mesuré, tandis que 1.5 × 10⁸ km indique deux chiffres significatifs et une échelle."
        ],
        "keyTerms": [
          "ordre de grandeur",
          "exposant",
          "chiffres significatifs"
        ],
        "question": "Quel nombre est le plus grand : 9 × 10³ ou 1.1 × 10⁴ ?",
        "choices": [
          {
            "text": "1.1 × 10⁴, car son exposant est plus grand.",
            "correct": true,
            "why": "9 × 10³ = 9 000 et 1.1 × 10⁴ = 11 000. L'exposant plus grand l'emporte sur le coefficient plus petit."
          },
          {
            "text": "9 × 10³, car 9 est supérieur à 1.1.",
            "correct": false,
            "why": "Les coefficients ne peuvent pas être comparés directement lorsque les exposants diffèrent. 9 × 10³ vaut 9 000, tandis que 1.1 × 10⁴ vaut 11 000."
          },
          {
            "text": "Ils sont égaux.",
            "correct": false,
            "why": "9 × 10³ vaut 9 000 et 1.1 × 10⁴ vaut 11 000, ils ne sont donc pas égaux."
          },
          {
            "text": "9 × 10³, car 10³ a trois zéros.",
            "correct": false,
            "why": "1.1 × 10⁴ a la plus grande puissance de dix, 10 000, c'est donc le plus grand nombre."
          }
        ],
        "why": "L'exposant décide en premier : 10⁴ est dix fois plus grand que 10³, donc 1.1 × 10⁴ = 11 000 est plus grand que 9 × 10³ = 9 000.",
        "rule": "Comparez les nombres en écriture scientifique d'abord par leurs exposants, car une étape dans l'exposant est un facteur de dix ; seuls les exposants égaux nécessitent une comparaison des coefficients.",
        "formula": {
          "notation": "9 × 10³ = 9 000\n1.1 × 10⁴ = 11 000\ndonc 1.1 × 10⁴ > 9 × 10³\nexposant supérieur de un = ×10\n3.4 × 10⁴ = 34 000 ; 3.4 × 10³ = 3 400",
          "meaning": "Un exposant plus grand rend toujours le nombre plus grand, quels que soient les coefficients, car chaque étape d'exposant multiplie par dix. Les exposants égaux sont comparés par leurs coefficients.",
          "example": "Un saut de 10² à 10³ est un facteur de dix, tout comme de 10⁰ à 10¹. C'est pourquoi une étape d'exposant en écriture scientifique éclipse un petit changement de coefficient."
        },
        "quickGo": {
          "prompt": "Lequel est le plus grand : 4.8 × 10⁵ ou 8.1 × 10⁴ ?",
          "choices": [
            {
              "text": "4.8 × 10⁵, car son exposant est plus grand.",
              "correct": true,
              "why": "Comparez les exposants en premier : 10⁵ est dix fois plus grand que 10⁴, donc 4.8 × 10⁵ = 480 000 est plus grand que 8.1 × 10⁴ = 81 000."
            },
            {
              "text": "8.1 × 10⁴, car 8.1 est supérieur à 4.8.",
              "correct": false,
              "why": "Lorsque les exposants diffèrent, l'exposant décide en premier. 8.1 × 10⁴ vaut 81 000, tandis que 4.8 × 10⁵ vaut 480 000."
            },
            {
              "text": "Ils sont égaux.",
              "correct": false,
              "why": "480 000 et 81 000 ne sont pas égaux. L'exposant plus grand donne le nombre plus grand."
            },
            {
              "text": "8.1 × 10⁴, car 10⁴ est une plus grande puissance que 10⁵.",
              "correct": false,
              "why": "10⁵ est plus grand que 10⁴, pas plus petit. L'exposant plus grand appartient à 4.8 × 10⁵."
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
      "body": "L'écriture scientifique d'un nombre s'écrit comme un coefficient compris entre 1 et 10 multiplié par une puissance de 10. Les équations montrent 3 600 000 = 3,6 × 10⁶ et 0,00042 = 4,2 × 10⁻⁴.",
      "notation": "3 600 000 = 3,6 × 10⁶   ·   0,00042 = 4,2 × 10⁻⁴",
      "caption": "Pour 3 600 000, la virgule se déplace de six rangs vers la gauche, l'exposant est donc positif. Pour 0,00042, elle se déplace de quatre rangs vers la droite, l'exposant est donc négatif. Les chiffres ne changent jamais. Seule l'échelle est notée."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Pour multiplier en écriture scientifique, multipliez les coefficients et additionnez les puissances de 10. Le calcul montre (3 × 10⁵) × (4 × 10⁻²) = 12 × 10³, puis 12 = 1,2 × 10¹ donne 1,2 × 10⁴.",
      "notation": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1,2 × 10⁴",
      "caption": "Les coefficients donnent 12 et les puissances donnent 10³. Écrivez 12 sous la forme 1,2 × 10¹, ce qui ajoute un à l'exposant. Le résultat est 1,2 × 10⁴, et non 12 × 10³."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Pour diviser en écriture scientifique, divisez les coefficients et soustrayez les puissances de 10. Le calcul montre (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴ et (2 × 10³) ÷ (8 × 10⁵) = 2,5 × 10⁻³.",
      "notation": "(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴   ·   (2 × 10³) ÷ (8 × 10⁵) = 0,25 × 10⁻² = 2,5 × 10⁻³",
      "caption": "La première division donne un coefficient déjà dans l'intervalle. La seconde donne 0,25. Multipliez-le par dix et diminuez l'exposant de un. La valeur ne change pas."
    },
    {
      "id": "r4",
      "kind": "maths.number-line",
      "body": "Sur une échelle logarithmique, chaque puissance de dix se situe à la même distance de la suivante, car des distances égales signifient des facteurs égaux. La droite montre que 10⁰ à 10¹ est un facteur dix, tout comme 10² à 10³.",
      "notation": "10⁰ —— 10¹ —— 10² —— 10³   ·   chaque pas est ×10",
      "caption": "Un saut de 10² à 10³ est un facteur dix. Il en est de même pour un saut de 10⁰ à 10¹. C'est pourquoi comparer les exposants revient à comparer les ordres de grandeur. Cela explique aussi pourquoi un seul pas d'exposant domine un petit changement de coefficient."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Écrivez 0,000072 en écriture scientifique et expliquez le signe de l'exposant.",
      "steps": [
        {
          "move": "Trouvez le premier chiffre non nul, qui est 7. Placez la virgule juste après pour obtenir 7,2.",
          "why": "Le coefficient doit être compris entre 1 et 10. La virgule se place donc après le premier chiffre non nul, et non après un zéro."
        },
        {
          "move": "Comptez le nombre de rangs dont la virgule s'est déplacée de 0,000072 à 7,2. Elle se déplace de cinq rangs vers la droite.",
          "why": "Chaque rang représente un facteur dix. Le nombre de rangs devient la valeur de l'exposant."
        },
        {
          "move": "Le nombre d'origine est inférieur à un, l'exposant est donc négatif : 7,2 × 10⁻⁵.",
          "why": "Déplacer la virgule vers la droite a augmenté le coefficient. La puissance de dix doit diviser par cinq dizaines pour rétablir la valeur."
        },
        {
          "move": "Vérifiez en déplaçant la virgule de cinq rangs vers la gauche à partir de 7,2. Cela redonne 0,000072.",
          "why": "Le déplacement inverse doit redonner le nombre de départ. Si ce n'est pas le cas, l'exposant ou son signe est faux."
        }
      ],
      "answer": "7,2 × 10⁻⁵"
    },
    {
      "id": "w2",
      "prompt": "Calculez (3 × 10⁵) × (4 × 10⁻²), en donnant le résultat en écriture scientifique.",
      "steps": [
        {
          "move": "Multipliez les coefficients : 3 × 4 = 12.",
          "why": "Les coefficients sont des nombres ordinaires. Ils se multiplient entre eux, indépendamment des puissances de dix."
        },
        {
          "move": "Additionnez les exposants : 10⁵ × 10⁻² = 10³, car 5 + (−2) = 3.",
          "why": "Multiplier des puissances de même base revient à additionner les exposants. Un exposant négatif réduit la valeur."
        },
        {
          "move": "Combinez pour obtenir 12 × 10³, puis écrivez 12 sous la forme 1,2 × 10¹.",
          "why": "12 est hors de l'intervalle autorisé. Le coefficient doit être compris entre 1 et 10. Le reste forme une puissance de dix."
        },
        {
          "move": "Ajoutez la puissance supplémentaire : 1,2 × 10¹ × 10³ = 1,2 × 10⁴.",
          "why": "La puissance de dix extraite du coefficient s'ajoute à l'exposant. La valeur reste inchangée."
        }
      ],
      "answer": "1,2 × 10⁴"
    },
    {
      "id": "w3",
      "prompt": "Une bactérie a une masse d'environ 9,5 × 10⁻¹³ kg. Un grain de sable a une masse d'environ 2,5 × 10⁻⁵ kg. Combien de fois le grain de sable est-il plus lourd ?",
      "steps": [
        {
          "move": "Divisez les deux masses : (2,5 × 10⁻⁵) ÷ (9,5 × 10⁻¹³).",
          "why": "Un rapport entre deux masses indique combien de fois l'une contient l'autre. La division est l'opération qui compare les tailles."
        },
        {
          "move": "Divisez les coefficients : 2,5 ÷ 9,5 ≈ 0,263.",
          "why": "Les nombres sont traités indépendamment de l'échelle. Chaque partie peut alors être vérifiée."
        },
        {
          "move": "Soustrayez les exposants : −5 − (−13) = 8, la puissance est donc 10⁸.",
          "why": "Diviser des puissances revient à soustraire les exposants. Retirer un exposant négatif ajoute sa valeur, ce qui donne une grande puissance positive."
        },
        {
          "move": "Le rapport est environ 0,263 × 10⁸, ce qui donne 2,63 × 10⁷ après un déplacement.",
          "why": "Le coefficient doit être au moins égal à 1. Multipliez-le par dix et diminuez l'exposant de un. La taille reste la même."
        }
      ],
      "answer": "environ 2,6 × 10⁷ fois plus lourd"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Un exposant négatif rend le nombre entier négatif.",
      "whyItFails": "L'exposant indique une division par une puissance de dix. Il n'indique rien sur le signe du coefficient. 4,2 × 10⁻⁴ signifie 4,2 divisé par 10 000. Cela donne 0,00042 qui est positif. Un signe moins devant, comme dans −4,2 × 10⁴, est une indication différente. Confondre les deux transforme une mesure positive minuscule en un nombre négatif.",
      "correction": "Lisez l'exposant comme une instruction de déplacement. Positif signifie que le nombre ordinaire est plus grand que le coefficient. Négatif signifie qu'il est plus petit. Le coefficient porte le signe de la valeur, pas l'exposant.",
      "contrast": {
        "wrong": "4,2 × 10⁻⁴ est un nombre négatif car l'exposant est négatif",
        "right": "4,2 × 10⁻⁴ est positif et égal à 0,00042 ; l'exposant négatif indique une division par dix mille"
      }
    },
    {
      "id": "m2",
      "belief": "Pour convertir à nouveau, comptez le nombre de zéros affichés et écrivez autant de chiffres.",
      "whyItFails": "L'exposant compte les rangs déplacés. Il ne compte pas les zéros affichés dans le coefficient. 5,08 × 10³ contient un zéro dans son coefficient. L'exposant est trois et la forme ordinaire est 5 080. Compter les zéros pourrait donner 5 008 ou 500 800. Placez les chiffres du coefficient et déplacez la virgule.",
      "correction": "Déplacez la virgule d'un rang pour chaque unité de l'exposant. Écrivez les chiffres dans l'ordre. L'exposant compte les déplacements, pas les zéros.",
      "contrast": {
        "wrong": "5,08 × 10³ a un zéro, c'est donc 5 008",
        "right": "5,08 × 10³ déplace la virgule de trois rangs, donnant 5 080"
      }
    },
    {
      "id": "m3",
      "belief": "La multiplication en écriture scientifique multiplie aussi les puissances de dix.",
      "whyItFails": "Multiplier 10⁵ par 10⁻² donne 10³, pas 10⁻¹⁰. Les exposants s'additionnent. Multiplier les puissances confond deux règles sur les exposants. Une règle additionne les exposants et l'autre multiplie la puissance. Les coefficients se multiplient, mais les puissances se combinent par addition.",
      "correction": "Utilisez deux lignes. Multipliez les coefficients, puis additionnez les exposants. Vérifiez la taille. Un produit de 10⁵ et 10⁻² devrait être proche de 10³.",
      "contrast": {
        "wrong": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10⁻¹⁰",
        "right": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1,2 × 10⁴"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Écrivez 0,00063 en écriture scientifique.",
      "hint": "Trouvez le premier chiffre non nul et placez la virgule après. Comptez les rangs dont la virgule s'est déplacée. Le nombre est inférieur à un, le signe en découle donc.",
      "answer": "6,3 × 10⁻⁴. La virgule se déplace de quatre rangs vers la droite et le nombre est inférieur à un.",
      "feedback": {
        "correct": "Le coefficient est compris entre 1 et 10. L'exposant compte quatre rangs. Le signe moins indique que la valeur d'origine est inférieure à un.",
        "incorrect": "Le premier chiffre non nul est 6, le coefficient est donc 6,3. La virgule se déplace de quatre rangs de 0,00063 à 6,3. Le nombre d'origine est inférieur à un, l'exposant est donc moins quatre."
      }
    },
    {
      "id": "p2",
      "prompt": "Écrivez 4,07 × 10³ sous forme de nombre ordinaire.",
      "hint": "Déplacez la virgule de trois rangs vers la droite. Gardez les chiffres 4, 0 et 7 dans l'ordre. Ne comptez pas les zéros du coefficient.",
      "answer": "4,070",
      "feedback": {
        "correct": "Vous avez déplacé la virgule de trois rangs et conservé le zéro à l'intérieur du coefficient. Le nombre ordinaire est 4 070, et non 4 007.",
        "incorrect": "L'exposant 3 signifie trois rangs vers la droite : 4,07, puis 40,7, puis 407, puis 4 070. Le zéro appartient entre le 4 et le 7. Il fait partie du coefficient."
      }
    },
    {
      "id": "p3",
      "prompt": "Calculez (5 × 10⁶) ÷ (2 × 10²). Donnez le résultat en écriture scientifique.",
      "hint": "Divisez les coefficients et soustrayez les exposants. Si le coefficient est compris entre 1 et 10, arrêtez-vous là.",
      "answer": "2,5 × 10⁴",
      "feedback": {
        "correct": "La division des coefficients donne 2,5 et la soustraction des exposants donne 10⁴. Le résultat est déjà en écriture scientifique.",
        "incorrect": "Divisez 5 par 2 pour obtenir 2,5. Puis soustrayez les exposants : 6 − 2 = 4. Le résultat est 2,5 × 10⁴, et non 2,5 × 10³ ou 2,5 × 10⁸."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Écrivez 0.00000082 en notation scientifique.",
      "modelAnswer": "8.2 × 10⁻⁷",
      "marking": [
        "Place la virgule après le premier chiffre non nul pour obtenir un coefficient compris entre 1 et 10.",
        "Compte sept rangs de déplacement et utilise un exposant négatif car le nombre initial est inférieur à un."
      ],
      "check": {
        "accepted": [
          "8.2 × 10⁻⁷",
          "8.2 x 10^-7",
          "8.2*10^-7"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un apprenant écrit 0.00036 sous la forme 36 × 10⁻⁵. Expliquez pourquoi ce n'est pas une notation scientifique. Donnez la réponse correcte en notation scientifique.",
      "modelAnswer": "Le coefficient 36 n'est pas compris entre 1 et 10, donc la représentation n'est pas en notation scientifique même si sa valeur est correcte. Réécrivez 36 comme 3.6 × 10¹ et combinez les puissances : 3.6 × 10¹ × 10⁻⁵ = 3.6 × 10⁻⁴. La valeur est inchangée, mais le coefficient est maintenant dans l'intervalle requis. Cela montre aussi pourquoi 36 × 10⁻⁵ et 3.6 × 10⁻⁴ sont le même nombre écrit de deux manières.",
      "marking": [
        "Indique que le coefficient doit être au moins 1 et inférieur à 10, donc 36 est hors de l'intervalle autorisé.",
        "Réécrit 36 comme 3.6 × 10¹ et combine correctement les puissances.",
        "Donne 3.6 × 10⁻⁴ et explique que la valeur n'a pas changé."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Calculez (2.4 × 10³) × (5 × 10⁴). Donnez la réponse en notation scientifique.",
      "modelAnswer": "1.2 × 10⁸",
      "marking": [
        "Multiplie les coefficients pour obtenir 12 et ajoute les exposants pour obtenir 10⁷.",
        "Réécrit 12 × 10⁷ comme 1.2 × 10⁸ afin que le coefficient soit compris entre 1 et 10."
      ],
      "check": {
        "accepted": [
          "1.2 × 10⁸",
          "1.2 x 10^8",
          "1.2*10^8"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Une société de stockage annonce un centre de données contenant 8.4 × 10¹⁵ octets. Un smartphone contient 1.28 × 10¹¹ octets. La société affirme que le centre de données contient environ 10 000 fois plus de données que le téléphone. Testez l'affirmation en utilisant la notation scientifique. Donnez le rapport avec deux chiffres significatifs.",
      "whyItTransfers": "L'apprenant doit choisir la division plutôt que la multiplication, soustraire correctement une paire d'exposants sans signe négatif, puis interpréter le résultat comme une affirmation d'ordre de grandeur. La situation est nouvelle, mais la structure est la même comparaison utilisée dans la leçon : divisez les coefficients, soustrayez les exposants et lisez le facteur de dix restant comme une échelle.",
      "answer": "Le rapport est (8.4 × 10¹⁵) ÷ (1.28 × 10¹¹). Les coefficients donnent 8.4 ÷ 1.28 = 6.5625, et les exposants donnent 10⁴, donc le rapport est 6.5625 × 10⁴, ou environ 6.6 × 10⁴. Cela fait environ 66 000 fois, pas 10 000 fois. L'affirmation de la société est trop faible d'un facteur d'environ 6.6 ; en ordres de grandeur, c'est plus proche de cinq ordres de grandeur que de quatre.",
      "marking": [
        "Met en place une division des deux quantités en notation scientifique.",
        "Divise les coefficients et soustrait les exposants correctement pour obtenir 6.5625 × 10⁴.",
        "Convertit le résultat à environ 66 000 et le compare aux 10 000 annoncés, en notant que l'affirmation est trop faible.",
        "Donne le rapport avec deux chiffres significatifs sous la forme 6.6 × 10⁴."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Écrivez 7 200 000 en notation scientifique.",
      "answer": "7.2 × 10⁶, car la virgule se déplace de six rangs vers la gauche depuis 7 200 000 jusqu'à 7.2.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Quel est le plus grand entre 9.1 × 10³ ou 1.2 × 10⁴ ? Expliquez sans développer aucun des nombres.",
      "answer": "1.2 × 10⁴ est plus grand. Son exposant est supérieur de un, il est donc multiplié par un facteur de dix supplémentaire ; 1.2 × 10⁴ = 12 000, alors que 9.1 × 10³ = 9 100. L'exposant décide avant le coefficient.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Calculez (8 × 10⁻³) ÷ (4 × 10⁻⁶) et donnez la réponse en notation scientifique.",
      "answer": "Divisez les coefficients pour obtenir 2 et soustrayez les exposants : −3 − (−6) = 3. La réponse est 2 × 10³, ce qui fait 2 000.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Pouvez-vous écrire des nombres grands et petits en notation scientifique et expliquer le signe de l'exposant ?",
    "Pouvez-vous convertir un nombre de la notation scientifique à l'écriture décimale sans perdre de zéros ?",
    "Pouvez-vous multiplier et diviser des nombres en notation scientifique et ajuster le coefficient ?",
    "Pouvez-vous additionner ou soustraire des nombres en notation scientifique en égalisant les puissances de dix ?",
    "Pouvez-vous comparer des nombres en notation scientifique par leur exposant et expliquer les ordres de grandeur ?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Chaque puissance de dix est lue comme une phrase, comme trois virgule six fois dix puissance six, et chaque mouvement est décrit comme des rangs vers la gauche ou la droite plutôt que comme un déplacement visuel d'une virgule."
    },
    {
      "need": "low-vision",
      "alternative": "La notation est définie dans la même police agrandie que le texte, et l'exposant est énoncé dans le nom accessible en plus d'être dessiné en exposant pour ne pas dépendre d'une petite typographie surélevée."
    },
    {
      "need": "dyslexia",
      "alternative": "La méthode de conversion est présentée comme trois actions numérotées — trouver le premier chiffre, déplacer la virgule, compter les rangs — avec une ligne par action plutôt qu'un paragraphe dense."
    },
    {
      "need": "motor",
      "alternative": "Toutes les réponses sont saisies au clavier ; aucun glisser-déposer de virgule ni curseur interactif n'est requis."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Écrit pour OpenMind.",
      "reproduction": "none",
      "note": "Toutes les explications, exemples, exercices de pratique, consignes d'évaluation et le transfert sur le centre de données sont originaux pour OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Portée citée par rapport au contenu disciplinaire GCSE publié pour la notation scientifique.",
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

export const FRENCH_TITLE = "Notation scientifique";
