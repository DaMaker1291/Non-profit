import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const FRENCH_TAUGHT_11: Record<string, TaughtLesson> = {
  "equations-stoich": {
    hook:
      "Une gazinière brûle le méthane avec une flamme bleue bien nette. Une chaudière défectueuse brûle le même méthane avec une flamme jaune. Cette flamme produit un gaz qui peut tuer des personnes pendant leur sommeil. Le combustible est le même. L'apport d'air n'est pas le même. La quantité de dioxygène qui atteint la flamme a changé le produit formé.",
    why:
      "La chimie repose sur une idée centrale à propos des atomes : une réaction ne les crée jamais et ne les détruit jamais, elle les réarrange seulement. Une équation doit en garder la trace. Quand cette trace est juste, l'équation dit aussi quelle quantité de chaque substance est nécessaire et produite.",
    sections: [
      {
        heading: "Une équation équilibrée enregistre la conservation des atomes",
        paragraphs: [
          "Une équation symbolique équilibrée montre le même nombre d'atomes de chaque élément avant et après la réaction. Les atomes sont seulement réarrangés. Pour la combustion du méthane, CH₄ + 2O₂ → CO₂ + 2H₂O comporte un atome de carbone, quatre atomes d'hydrogène et quatre atomes d'oxygène de chaque côté.",
          "Compte chaque élément séparément des deux côtés. Si un compte diffère, l'équation a inventé ou perdu de la matière. Aucune réaction réelle ne fait cela. Une équation équilibrée est donc une trace de la conservation, pas une description de la façon dont la réaction se déroule.",
          "Les coefficients servent aussi à prévoir un processus réel. Une gazinière brûle le méthane dans beaucoup d'air et donne une flamme bleue. Une chaudière défectueuse brûle le même méthane dans trop peu d'air et produit du monoxyde de carbone, qui peut tuer des personnes pendant leur sommeil.",
        ],
        keyTerms: ["équation symbolique équilibrée", "conservation"],
        question:
          "Le méthane brûle selon CH₄ + 2O₂ → CO₂ + 2H₂O. Combien d'atomes d'oxygène y a-t-il de chaque côté ?",
        choices: [
          c(
            "Quatre de chaque côté",
            true,
            "2O₂ donne quatre atomes d'oxygène, et CO₂ + 2H₂O en donne aussi quatre. L'équation conserve l'oxygène.",
          ),
          c(
            "Deux de chaque côté",
            false,
            "2O₂ signifie deux molécules d'oxygène, soit quatre atomes d'oxygène, et non deux.",
          ),
          c(
            "Trois de chaque côté",
            false,
            "Compte l'oxygène dans CO₂ puis dans 2H₂O : deux plus deux donnent quatre.",
          ),
          c(
            "Six de chaque côté",
            false,
            "Compte l'oxygène dans 2O₂ à gauche et dans CO₂ + 2H₂O à droite : quatre de chaque côté, pas six.",
          ),
        ],
        why:
          "2O₂ donne quatre atomes d'oxygène, et CO₂ + 2H₂O en donne aussi quatre. L'équation conserve l'oxygène.",
        rule:
          "Une équation équilibrée a le même nombre d'atomes de chaque élément des deux côtés, car une réaction ne fait que réarranger les atomes.",
        quickGo: q(
          "Le propane brûle selon C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Combien d'atomes d'oxygène y a-t-il à droite ?",
          [
            c(
              "Dix",
              true,
              "3CO₂ donne six atomes d'oxygène et 4H₂O en donne quatre, donc le membre de droite en compte dix. Les cinq O₂ de gauche en donnent aussi dix.",
            ),
            c(
              "Huit",
              false,
              "Compte l'oxygène dans 3CO₂ et 4H₂O : six plus quatre donnent dix, pas huit.",
            ),
            c(
              "Cinq",
              false,
              "Cinq est le nombre de molécules O₂ à gauche, pas le nombre d'atomes d'oxygène à droite.",
            ),
            c(
              "Treize",
              false,
              "Compte l'oxygène dans 3CO₂ et 4H₂O : six plus quatre donnent dix, pas treize.",
            ),
          ],
          "Chaque CO₂ apporte deux atomes d'oxygène et chaque H₂O en apporte un : 3 × 2 + 4 × 1 = 10.",
        ),
        formula: {
          notation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
          meaning:
            "CH₄ est le méthane, O₂ le dioxygène, CO₂ le dioxyde de carbone et H₂O l'eau. Les coefficients comptent les molécules, et chaque élément a le même nombre d'atomes des deux côtés.",
          example:
            "Un atome de carbone, quatre atomes d'hydrogène et quatre atomes d'oxygène apparaissent de chaque côté.",
        },
      },
      {
        heading: "Un coefficient change la quantité ; un indice change la substance",
        paragraphs: [
          "Un nombre placé devant une formule est un coefficient. Il multiplie toute l'espèce chimique. Deux O₂ signifient quatre atomes d'oxygène, et non deux. Un petit nombre écrit à l'intérieur d'une formule est un indice : il appartient à la substance elle-même.",
          "H₂O est l'eau, tandis que H₂O₂ est le peroxyde d'hydrogène, un agent blanchissant. Ce sont deux substances chimiques réelles : un indice ne t'appartient donc jamais. Transformer H₂O en H₂O₂ peut équilibrer les atomes, mais décrit une autre réaction.",
          "Le seul geste autorisé est de placer un coefficient devant une formule entière ou de modifier ce coefficient. Continue jusqu'à ce que chaque élément soit identique des deux côtés. Le plus petit ensemble de nombres entiers est la réponse attendue par un correcteur.",
        ],
        keyTerms: ["coefficient", "indice"],
        question:
          "Dans 2H₂ + O₂ → 2H₂O, que signifie le 2 placé devant H₂ ?",
        choices: [
          c(
            "Deux molécules de dihydrogène",
            true,
            "Un coefficient multiplie la formule entière. 2H₂ signifie deux molécules de dihydrogène, soit quatre atomes d'hydrogène.",
          ),
          c(
            "Deux atomes d'hydrogène dans chaque molécule",
            false,
            "Cela s'écrirait H₂, avec le 2 en indice. Le 2 placé devant compte des molécules entières.",
          ),
          c(
            "Le dihydrogène a une masse de 2",
            false,
            "Le coefficient compte des particules. Il ne donne pas une masse en grammes.",
          ),
          c(
            "Il y a deux atomes d'oxygène",
            false,
            "Le 2 est devant H₂ : il compte donc des molécules de dihydrogène, pas l'oxygène.",
          ),
        ],
        why:
          "Un coefficient multiplie la formule entière. 2H₂ signifie deux molécules de dihydrogène, soit quatre atomes d'hydrogène.",
        rule:
          "Un coefficient change le nombre de particules ; un indice fait partie de la formule de la substance et ne doit pas être modifié pour équilibrer.",
        quickGo: q(
          "Quelle modification équilibre H₂ + O₂ → H₂O sans changer de substance ?",
          [
            c(
              "2H₂ + O₂ → 2H₂O",
              true,
              "Placer un 2 devant H₂ et H₂O donne quatre atomes d'hydrogène et deux atomes d'oxygène de chaque côté. Remplacer H₂O par H₂O₂ changerait la substance.",
            ),
            c(
              "H₂ + O₂ → H₂O₂",
              false,
              "H₂O₂ est le peroxyde d'hydrogène, pas l'eau. Un indice change la substance.",
            ),
            c(
              "H₂ + O₂ → 2H₂O",
              false,
              "Cette équation donne quatre atomes d'hydrogène à droite mais seulement deux à gauche.",
            ),
            c(
              "H₂ + 2O₂ → H₂O",
              false,
              "Cette équation donne quatre atomes d'oxygène à gauche mais seulement un à droite.",
            ),
          ],
          "Vérifie chaque élément : 4 H et 2 O de chaque côté dans 2H₂ + O₂ → 2H₂O.",
        ),
        formula: {
          notation: "2H₂ + O₂ → 2H₂O",
          meaning:
            "Le coefficient 2 multiplie la formule entière. Deux molécules de dihydrogène et une molécule de dioxygène donnent deux molécules d'eau.",
          example:
            "Quatre atomes d'hydrogène et deux atomes d'oxygène apparaissent de chaque côté.",
        },
      },
      {
        heading: "Une équation équilibrée donne un rapport de moles, pas de masses",
        paragraphs: [
          "Les coefficients donnent le rapport selon lequel les particules réagissent. Deux molécules de H₂ réagissent avec une molécule de O₂ pour former deux molécules de H₂O. Si tu comptes en moles, le rapport est identique, car une mole est un nombre fixe de particules.",
          "Ce rapport est un rapport de quantités, jamais un rapport de masses. Une mole de molécules de dioxygène a une masse de 32 g, tandis qu'une mole de molécules de dihydrogène a une masse de 2 g. Le rapport des moles et le rapport des masses sont donc deux nombres différents.",
          "Le rapport suppose que les deux réactifs sont présents dans les bonnes quantités. Le réactif qui disparaît en premier est le réactif limitant : il décide de la quantité de produit qui peut se former. L'autre réactif est en excès, et il en reste.",
        ],
        keyTerms: ["mole", "réactif limitant", "excès"],
        question:
          "2H₂ + O₂ → 2H₂O. Si tu disposes de 2 mol de H₂ et de 1 mol de O₂, combien de moles de H₂O se forment ?",
        choices: [
          c(
            "2 mol",
            true,
            "L'équation donne deux moles d'eau pour deux moles de dihydrogène, donc 2 mol de H₂ forment 2 mol de H₂O.",
          ),
          c(
            "1 mol",
            false,
            "Une mole de O₂ réagit avec deux moles de H₂, et l'équation forme deux moles d'eau.",
          ),
          c(
            "3 mol",
            false,
            "On n'additionne les moles que si l'équation le dit. Ici, deux moles de H₂ donnent deux moles de H₂O.",
          ),
          c(
            "4 mol",
            false,
            "Le coefficient de H₂O est 2, pas 4. Le rapport est 2 : 1 : 2.",
          ),
        ],
        why:
          "L'équation donne deux moles d'eau pour deux moles de dihydrogène, donc 2 mol de H₂ forment 2 mol de H₂O.",
        rule:
          "Les coefficients d'une équation équilibrée donnent le rapport des moles, et le réactif limitant décide de la quantité de produit formé.",
        quickGo: q(
          "2H₂ + O₂ → 2H₂O. Quel réactif est limitant si tu mélanges 2 mol de H₂ avec 2 mol de O₂ ?",
          [
            c(
              "H₂",
              true,
              "2 mol de H₂ n'ont besoin que de 1 mol de O₂ : le H₂ disparaît donc en premier. Le dioxygène en trop est en excès.",
            ),
            c(
              "O₂",
              false,
              "Il y a plus de O₂ que ce dont H₂ a besoin : O₂ est donc en excès, pas limitant.",
            ),
            c(
              "Les deux sont limitants",
              false,
              "Un seul réactif disparaît en premier. Ici, H₂ n'a besoin que de 1 mol de O₂ alors que 2 mol sont présentes.",
            ),
            c(
              "Aucun n'est limitant",
              false,
              "Dans un rapport fixe, un réactif disparaît toujours en premier.",
            ),
          ],
          "Compare les quantités au rapport 2 : 1 : H₂ demande 1 mol de O₂ pour 2 mol, donc H₂ s'épuise avant O₂.",
        ),
        formula: {
          notation: "2H₂ + O₂ → 2H₂O",
          meaning:
            "Les coefficients 2, 1 et 2 sont le rapport des moles : 2 mol de H₂ réagissent avec 1 mol de O₂ pour donner 2 mol de H₂O.",
          example: "2 mol de H₂ et 1 mol de O₂ donnent 2 mol de H₂O.",
        },
      },
      {
        heading: "Masse et moles sont reliées par une division",
        paragraphs: [
          "Une mole contient le nombre d'Avogadro de particules, un nombre fixe et très grand. La masse d'une mole en grammes est la masse molaire relative. L'eau a une masse molaire relative de 18 : une mole d'eau pèse donc 18 g.",
          "Les moles s'obtiennent en divisant la masse par la masse molaire relative. Le rapport de l'équation permet ensuite de passer à l'autre substance, et une multiplication ramène aux grammes. Pour 4,4 g de propane, diviser par 44 donne 0,1 mol.",
          "L'équation donne quatre moles d'eau pour une mole de propane : 0,1 mol de propane forme donc 0,4 mol d'eau. Multiplie par 18 pour obtenir 7,2 g. Écris les trois étapes avant de remplacer par les nombres, pour que les unités restent justes.",
        ],
        keyTerms: ["nombre d'Avogadro", "masse molaire relative"],
        question:
          "Combien de moles y a-t-il dans 18 g d'eau ? (Mᵣ = 18)",
        choices: [
          c(
            "1 mol",
            true,
            "Moles = masse ÷ masse molaire relative = 18 ÷ 18 = 1 mol.",
          ),
          c(
            "18 mol",
            false,
            "Divise la masse par la masse molaire relative : 18 ÷ 18 = 1, pas 18.",
          ),
          c(
            "0,5 mol",
            false,
            "0,5 mol correspondrait à 9 g d'eau, pas à 18 g.",
          ),
          c(
            "324 mol",
            false,
            "Cela multiplie la masse par Mᵣ. La règle est de diviser la masse par Mᵣ.",
          ),
        ],
        why:
          "Moles = masse ÷ masse molaire relative = 18 ÷ 18 = 1 mol.",
        rule:
          "Pour aller d'une masse à une autre, convertis la masse en moles, applique le rapport des moles, puis reconvertis les moles en masse.",
        quickGo: q(
          "4,4 g de propane (Mᵣ = 44) brûlent pour donner de l'eau. Combien de moles de propane cela représente-t-il ?",
          [
            c(
              "0,1 mol",
              true,
              "Moles = masse ÷ Mᵣ = 4,4 ÷ 44 = 0,1 mol.",
            ),
            c(
              "4,4 mol",
              false,
              "Divise la masse par Mᵣ : 4,4 ÷ 44 donne 0,1, pas 4,4.",
            ),
            c(
              "44 mol",
              false,
              "44 est la masse molaire relative, pas le nombre de moles.",
            ),
            c(
              "0,01 mol",
              false,
              "4,4 ÷ 44 = 0,1. Vérifie la position de la virgule.",
            ),
          ],
          "La masse divisée par la masse molaire donne les moles : 4,4 ÷ 44 = 0,1 mol.",
        ),
        formula: {
          notation: "n = m / Mᵣ",
          meaning:
            "n est la quantité en moles, m la masse en grammes et Mᵣ la masse molaire relative, qui n'a pas d'unité.",
          example:
            "4,4 g de propane avec Mᵣ = 44 donnent n = 4,4 / 44 = 0,1 mol.",
        },
      },
    ],
    summary: [
      "Sais-tu expliquer pourquoi une équation équilibrée a les mêmes atomes des deux côtés ?",
      "Sais-tu distinguer un coefficient d'un indice ?",
      "Sais-tu utiliser une équation équilibrée pour trouver un rapport de moles entre deux substances ?",
      "Sais-tu convertir une masse en moles, appliquer le rapport puis revenir à la masse ?",
    ],
  },

  "energy-changes": {
    hook:
      "Ouvre un chauffe-mains et il devient chaud. Casse une poche de froid et elle devient froide. Les deux sont des réactions chimiques. Aucune n'est branchée. La différence est le sens de l'énergie. Dans le chauffe-mains, les produits contiennent moins d'enthalpie que les réactifs : l'énergie en trop part sous forme de chaleur. Dans la poche de froid, les produits en contiennent davantage : cette énergie supplémentaire vient de ta main.",
    why:
      "Les changements d'énergie expliquent comment la chimie produit ou consomme de l'énergie. Un combustible est utile parce que sa combustion libère de l'énergie. Une poche de froid est utile parce que la dissolution d'un sel absorbe de l'énergie. Le même bilan explique le profil d'une réaction et pourquoi un catalyseur rend une réaction plus rapide sans changer l'énergie libérée.",
    sections: [
      {
        heading: "Le signe de ΔH indique dans quel sens l'énergie est allée",
        paragraphs: [
          "L'enthalpie est l'énergie qu'un système contient à pression constante. Une réaction peut modifier ce contenu. Les produits peuvent se situer plus bas ou plus haut que les réactifs. ΔH est la différence : l'enthalpie des produits moins celle des réactifs.",
          "Quand les produits contiennent moins d'enthalpie, ΔH est négatif. La réaction est exothermique : l'énergie qui quitte le système réchauffe le milieu extérieur. Quand les produits en contiennent davantage, ΔH est positif. La réaction est endothermique : elle prend de l'énergie au milieu extérieur, qui se refroidit.",
          "Le thermomètre mesure le milieu extérieur, pas le système. C'est pourquoi le signe peut sembler inversé. Une réaction exothermique a un ΔH négatif mais rend la solution plus chaude. Une réaction endothermique a un ΔH positif et rend la solution plus froide.",
        ],
        keyTerms: ["enthalpie", "exothermique", "endothermique", "ΔH"],
        question:
          "Une réaction a ΔH = −120 kJ/mol. Que signifie cette valeur ?",
        choices: [
          c(
            "Elle est exothermique et libère de l'énergie vers le milieu extérieur",
            true,
            "ΔH est l'enthalpie des produits moins celle des réactifs. Une valeur négative signifie que les produits en contiennent moins : l'énergie quitte le système et réchauffe le milieu extérieur.",
          ),
          c(
            "Elle est endothermique et absorbe de l'énergie",
            false,
            "Une réaction endothermique a un ΔH positif. Un ΔH négatif signifie exothermique.",
          ),
          c(
            "Elle refroidit le milieu extérieur",
            false,
            "Une réaction exothermique réchauffe le milieu extérieur. Un ΔH négatif ne le refroidit pas.",
          ),
          c(
            "Elle ne produit aucun changement d'énergie",
            false,
            "ΔH = −120 kJ/mol n'est pas nul. De l'énergie est libérée.",
          ),
        ],
        why:
          "ΔH est l'enthalpie des produits moins celle des réactifs. Une valeur négative signifie que les produits en contiennent moins : l'énergie quitte le système et réchauffe le milieu extérieur.",
        rule:
          "ΔH est l'enthalpie des produits moins celle des réactifs ; négatif signifie exothermique et positif signifie endothermique.",
        quickGo: q(
          "Quel signe a ΔH pour une réaction endothermique ?",
          [
            c(
              "Positif",
              true,
              "Dans une réaction endothermique, les produits contiennent plus d'enthalpie que les réactifs, donc ΔH est positif.",
            ),
            c(
              "Négatif",
              false,
              "Un ΔH négatif est exothermique. Une réaction endothermique a un ΔH positif.",
            ),
            c(
              "Nul",
              false,
              "Zéro signifierait qu'il n'y a aucun changement d'enthalpie. Endothermique signifie que de l'énergie est absorbée.",
            ),
            c(
              "Il n'a pas de signe",
              false,
              "ΔH a toujours un signe qui indique le sens du transfert d'énergie.",
            ),
          ],
          "Endothermique veut dire que le système gagne de l'enthalpie : ΔH est positif.",
        ),
      },
      {
        heading: "Rompre des liaisons coûte de l'énergie ; en former en rend",
        paragraphs: [
          "Une liaison covalente est un arrangement stable d'électrons partagés. Séparer les atomes demande de l'énergie : chaque liaison rompue dans les réactifs est un coût. Former une nouvelle liaison libère de l'énergie : chaque liaison formée dans les produits est un paiement.",
          "Une réaction est exothermique quand les paiements dépassent les coûts, et endothermique quand les coûts dépassent les paiements. Rompre une liaison ne libère pas d'énergie ; le bilan global a simplement plus d'énergie reçue que d'énergie fournie.",
          "Les énergies de liaison sont des moyennes mesurées pour des liaisons à l'état gazeux : le total est donc une estimation, pas une valeur exacte. La méthode prévoit bien le signe et l'ordre de grandeur, mais une calorimétrie est nécessaire pour une valeur précise.",
        ],
        keyTerms: ["énergies de liaison", "exothermique", "endothermique"],
        question: "Pourquoi rompre une liaison demande-t-elle de l'énergie ?",
        choices: [
          c(
            "Une liaison est un arrangement stable : séparer les atomes coûte de l'énergie",
            true,
            "Une liaison covalente est un arrangement stable d'électrons partagés. Séparer les atomes demande de l'énergie ; former une nouvelle liaison en libère.",
          ),
          c(
            "Rompre une liaison libère de l'énergie",
            false,
            "Rompre une liaison absorbe de l'énergie. C'est la formation d'une nouvelle liaison qui en libère.",
          ),
          c(
            "Les liaisons sont faibles",
            false,
            "Les liaisons sont des arrangements stables. Les rompre demande de l'énergie, qu'elles soient fortes ou non.",
          ),
          c(
            "Rompre une liaison refroidit le milieu extérieur",
            false,
            "Le milieu extérieur ne se refroidit que si la réaction globale est endothermique. Rompre une liaison coûte toujours de l'énergie.",
          ),
        ],
        why:
          "Une liaison covalente est un arrangement stable d'électrons partagés. Séparer les atomes demande de l'énergie ; former une nouvelle liaison en libère.",
        rule:
          "Rompre des liaisons coûte de l'énergie et en former libère ; ΔH est l'énergie des liaisons rompues moins celle des liaisons formées.",
        quickGo: q(
          "Dans une réaction exothermique, que peut-on dire des liaisons ?",
          [
            c(
              "Former des liaisons libère plus d'énergie que rompre les anciennes n'en coûte",
              true,
              "Exothermique signifie que l'énergie libérée par la formation des nouvelles liaisons dépasse l'énergie nécessaire pour rompre les anciennes.",
            ),
            c(
              "Rompre des liaisons absorbe plus d'énergie que former des liaisons n'en libère",
              false,
              "Ce serait une réaction endothermique. Exothermique signifie que former des liaisons rapporte plus que rompre n'en coûte.",
            ),
            c(
              "Aucune liaison n'est rompue",
              false,
              "Des liaisons sont rompues dans les réactifs dans toute réaction. Exothermique signifie seulement que former des liaisons libère davantage d'énergie.",
            ),
            c(
              "Rompre des liaisons libère de l'énergie",
              false,
              "Rompre des liaisons absorbe de l'énergie. La chaleur vient de la formation des nouvelles liaisons.",
            ),
          ],
          "Exothermique : paiements (liaisons formées) supérieurs aux coûts (liaisons rompues).",
        ),
        formula: {
          notation: "ΔH = Σ(liaisons rompues) − Σ(liaisons formées)",
          meaning:
            "ΔH est la variation d'enthalpie en kJ/mol ; Σ désigne la somme des énergies de liaison. Rompre des liaisons est un coût, en former est un paiement.",
          example:
            "Si les liaisons rompues coûtent 2 000 kJ/mol et que les liaisons formées libèrent 2 400 kJ/mol, ΔH = 2 000 − 2 400 = −400 kJ/mol.",
        },
      },
      {
        heading: "La calorimétrie mesure la chaleur, puis la mole la divise",
        paragraphs: [
          "Une expérience de calorimétrie laisse la réaction chauffer ou refroidir une masse d'eau connue. La chaleur échangée est q = m × c × ΔT. Ici, m est la masse d'eau en grammes, c la capacité thermique massique, environ 4,18 J/g°C pour l'eau, et ΔT la variation de température.",
          "Le résultat q est la chaleur échangée pour la quantité qui a réagi dans cette expérience. Ce n'est pas la chaleur pour une mole entière. Pour donner ΔH par mole, divise q par le nombre de moles qui ont réagi.",
          "Convertis les joules en kilojoules avant de donner des kilojoules par mole. Choisis ensuite le signe d'après la variation de température. Si l'eau s'est réchauffée, la réaction a libéré de la chaleur : ΔH est donc négatif.",
        ],
        keyTerms: ["calorimétrie", "capacité thermique massique", "ΔH"],
        question:
          "Une réaction réchauffe 100 g d'eau de 5,0 °C. Quelle est la valeur de q ? Utilise c = 4,18 J/g°C.",
        choices: [
          c(
            "2 090 J",
            true,
            "q = m × c × ΔT = 100 × 4,18 × 5,0 = 2 090 J.",
          ),
          c(
            "418 J",
            false,
            "Cela divise par 5 au lieu de multiplier. q = 100 × 4,18 × 5,0 = 2 090 J.",
          ),
          c(
            "20 900 J",
            false,
            "C'est dix fois trop grand. Vérifie la multiplication : 100 × 4,18 × 5,0 = 2 090 J.",
          ),
          c(
            "0,0209 J",
            false,
            "Cela divise par les nombres au lieu de multiplier. q = 2 090 J.",
          ),
        ],
        why: "q = m × c × ΔT = 100 × 4,18 × 5,0 = 2 090 J.",
        rule:
          "La calorimétrie donne q = m × c × ΔT pour la quantité qui a réagi ; divise par les moles et convertis en kJ/mol pour obtenir ΔH.",
        quickGo: q(
          "Pourquoi faut-il diviser q par le nombre de moles ?",
          [
            c(
              "Pour trouver la variation d'enthalpie par mole et non la chaleur totale de cette expérience",
              true,
              "q est la chaleur totale pour la quantité qui a réagi. Diviser par les moles donne l'énergie par mole, ce que rapporte ΔH.",
            ),
            c(
              "Pour convertir les joules en kilojoules",
              false,
              "Diviser par les moles ne convertit pas les unités. Pour passer des joules aux kilojoules, on divise par 1 000.",
            ),
            c(
              "Pour rendre le signe négatif",
              false,
              "Le signe vient de la variation de température, pas de la division par les moles.",
            ),
            c(
              "Pour mesurer la variation de température",
              false,
              "La variation de température se mesure avant le calcul. Diviser par les moles donne l'énergie par mole.",
            ),
          ],
          "q est une énergie totale ; ΔH rapporte l'énergie à une mole, donc il faut diviser par la quantité de matière.",
        ),
        formula: {
          notation: "q = m × c × ΔT",
          meaning:
            "q est la chaleur en joules ; m la masse d'eau en grammes ; c la capacité thermique massique en J/g°C ; ΔT la variation de température en °C.",
          example: "100 g × 4,18 J/g°C × 5,0 °C = 2 090 J.",
        },
      },
      {
        heading: "Un profil montre une barrière et une différence",
        paragraphs: [
          "Un profil de réaction représente l'énergie en fonction de l'avancement de la réaction. Les réactifs se situent à un niveau et les produits à un autre. Entre les deux se trouve un sommet. La montée des réactifs vers le sommet est l'énergie d'activation.",
          "La différence entre les deux niveaux est ΔH. Ce sont deux hauteurs différentes. Les confondre est l'erreur que le diagramme révèle le mieux.",
          "Un catalyseur ouvre une autre voie. Il abaisse le sommet, donc davantage de collisions disposent d'assez d'énergie et la vitesse augmente. Le catalyseur ne déplace pas les niveaux des réactifs ou des produits : ΔH ne change donc pas.",
        ],
        keyTerms: ["énergie d'activation", "catalyseur", "ΔH"],
        question:
          "Sur un profil de réaction, que représente la hauteur entre les réactifs et le sommet ?",
        choices: [
          c(
            "L'énergie d'activation",
            true,
            "La montée des réactifs vers le sommet est l'énergie d'activation. ΔH est la différence entre les niveaux des réactifs et des produits.",
          ),
          c(
            "La variation d'enthalpie",
            false,
            "ΔH est la différence entre les niveaux des réactifs et des produits. La montée jusqu'au sommet est l'énergie d'activation.",
          ),
          c(
            "La quantité de produit",
            false,
            "Le profil est un schéma de l'énergie, pas de la quantité de produit.",
          ),
          c(
            "La vitesse de réaction",
            false,
            "Le profil montre des barrières d'énergie, pas directement la vitesse.",
          ),
        ],
        why:
          "La montée des réactifs vers le sommet est l'énergie d'activation. ΔH est la différence entre les niveaux des réactifs et des produits.",
        rule:
          "Sur un profil, l'énergie d'activation est la montée jusqu'au sommet et ΔH la différence entre les niveaux des réactifs et des produits ; un catalyseur abaisse seulement le sommet.",
        quickGo: q(
          "Qu'est-ce qu'un catalyseur change sur un profil de réaction ?",
          [
            c(
              "Il abaisse le sommet de l'énergie d'activation mais laisse ΔH inchangé",
              true,
              "Un catalyseur fournit une voie de plus faible énergie, donc le sommet baisse. Les niveaux des réactifs et des produits ne changent pas, donc ΔH reste le même.",
            ),
            c(
              "Il déplace les niveaux des réactifs et des produits",
              false,
              "Un catalyseur ne change pas l'énergie des réactifs ni celle des produits.",
            ),
            c(
              "Il rend ΔH plus négatif",
              false,
              "Un catalyseur laisse ΔH inchangé. Il abaisse seulement l'énergie d'activation.",
            ),
            c(
              "Il supprime complètement l'énergie d'activation",
              false,
              "Un catalyseur abaisse l'énergie d'activation mais ne la supprime pas.",
            ),
          ],
          "Le catalyseur abaisse la barrière cinétique (le sommet) sans déplacer les niveaux énergétiques, donc ΔH est inchangé.",
        ),
      },
    ],
    summary: [
      "Sais-tu expliquer ce que signifie un ΔH négatif ?",
      "Sais-tu expliquer pourquoi rompre des liaisons coûte de l'énergie ?",
      "Sais-tu utiliser q = m × c × ΔT puis diviser par les moles ?",
      "Sais-tu lire l'énergie d'activation et ΔH sur un profil de réaction ?",
    ],
  },
};
