import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const FRENCH_TAUGHT_12: Record<string, TaughtLesson> = {
  cells: {
    hook:
      "Blesse la surface de ta peau. La coupure se referme en quelques jours. Rien n'est ajouté depuis l'extérieur. Les cellules au bord de la plaie se divisent et comblent l'espace. Une cellule peut faire cela parce qu'elle est un atelier capable de se copier. Une coupure sur la tige d'une plante cicatrise de la même façon.",
    why:
      "Une cellule est la plus petite unité capable d'accomplir tous les processus de la vie. Elle absorbe de la matière. Elle libère de l'énergie. Elle construit des molécules. Elle copie ses propres instructions. Presque toutes les questions de biologie demandent ce que fait une cellule. C'est pourquoi les parties qu'elle contient importent.",
    sections: [
      {
        heading: "Une cellule est une frontière autour d'un atelier chimique",
        paragraphs: [
          "Chaque cellule est entourée d'une membrane. La membrane est une fine couche qui sépare l'intérieur de l'extérieur et contrôle ce qui passe. Sans ce contrôle, la cellule ne pourrait ni absorber le glucose et le dioxygène, ni éliminer ses déchets.",
          "À l'intérieur de la membrane se trouve le cytoplasme, une solution aqueuse où se déroulent la plupart des réactions de la cellule. Le cytoplasme contient aussi le matériel génétique, qui porte les instructions pour construire et faire fonctionner la cellule.",
          "Chaque partie d'une cellule qui a son propre rôle s'appelle un organite. Les cellules animales gardent leur matériel génétique dans un noyau et contiennent des mitochondries, où l'énergie est libérée à partir du glucose pendant la respiration.",
        ],
        keyTerms: ["membrane", "cytoplasme", "organite", "noyau", "mitochondries"],
        question: "Quel est le rôle de la membrane cellulaire ?",
        choices: [
          c(
            "Elle contrôle ce qui entre dans la cellule et ce qui en sort",
            true,
            "La membrane est une fine frontière qui contrôle ce qui la traverse. Elle laisse entrer le glucose et le dioxygène et laisse sortir les déchets.",
          ),
          c(
            "Elle libère l'énergie du glucose",
            false,
            "Ce sont les mitochondries qui libèrent l'énergie du glucose. La membrane contrôle ce qui entre et ce qui sort.",
          ),
          c(
            "Elle contient le matériel génétique",
            false,
            "C'est le noyau qui contient le matériel génétique. La membrane contrôle ce qui entre et ce qui sort.",
          ),
          c(
            "Elle fabrique les protéines",
            false,
            "Ce sont les ribosomes qui fabriquent les protéines. La membrane contrôle ce qui entre et ce qui sort.",
          ),
        ],
        why:
          "La membrane est une fine frontière qui contrôle ce qui la traverse. Elle laisse entrer le glucose et le dioxygène et laisse sortir les déchets.",
        rule:
          "Une cellule est une unité délimitée par une membrane où se déroulent les réactions de la vie ; chaque organite a un rôle.",
        quickGo: q(
          "Où l'énergie est-elle libérée à partir du glucose dans une cellule animale ?",
          [
            c(
              "Dans les mitochondries",
              true,
              "Les mitochondries sont les organites où la respiration libère l'énergie du glucose.",
            ),
            c(
              "Dans le noyau",
              false,
              "Le noyau contient les instructions génétiques. Ce sont les mitochondries qui libèrent l'énergie du glucose.",
            ),
            c(
              "Dans la membrane cellulaire",
              false,
              "La membrane contrôle ce qui entre et ce qui sort. Ce sont les mitochondries qui libèrent l'énergie du glucose.",
            ),
            c(
              "Dans le cytoplasme uniquement",
              false,
              "Une partie de la respiration se déroule dans le cytoplasme, mais les mitochondries sont les principaux lieux où l'énergie est libérée à partir du glucose.",
            ),
          ],
          "Les mitochondries sont les centrales énergétiques de la cellule : elles libèrent l'énergie du glucose par la respiration.",
        ),
      },
      {
        heading: "Les cellules végétales ajoutent trois structures, chacune pour une raison",
        paragraphs: [
          "Une cellule végétale possède une paroi cellulaire à l'extérieur de sa membrane. La paroi est faite de cellulose, une matière solide qui permet à la plante de se tenir debout sans os. La membrane est toujours présente, à l'intérieur de la paroi, et contrôle toujours ce qui entre.",
          "Quand une cellule végétale absorbe de l'eau, la vacuole gonfle. Elle pousse la membrane contre la paroi. Cette pression garde une tige souple ferme au lieu de la laisser s'affaisser.",
          "Les chloroplastes contiennent la chlorophylle, le pigment vert qui capte la lumière pour la photosynthèse. Une cellule de racine n'a pas de chloroplastes car aucune lumière ne l'atteint sous terre. La vacuole permanente stocke de l'eau et des substances dissoutes.",
        ],
        keyTerms: ["paroi cellulaire", "cellulose", "vacuole", "chloroplaste", "chlorophylle"],
        question: "Pourquoi une cellule végétale possède-t-elle une paroi cellulaire ?",
        choices: [
          c(
            "Elle est faite de cellulose et donne à la cellule force et soutien",
            true,
            "La paroi cellulaire est une solide couche extérieure de cellulose. Elle soutient la cellule et permet à la plante de tenir debout. La membrane située à l'intérieur contrôle ce qui entre.",
          ),
          c(
            "Elle contrôle ce qui entre dans la cellule et ce qui en sort",
            false,
            "C'est la membrane qui contrôle ce qui entre et ce qui sort. La paroi cellulaire donne force et soutien.",
          ),
          c(
            "Elle contient le matériel génétique",
            false,
            "C'est le noyau qui contient le matériel génétique. La paroi cellulaire donne force et soutien.",
          ),
          c(
            "Elle absorbe la lumière pour la photosynthèse",
            false,
            "Ce sont les chloroplastes qui absorbent la lumière. La paroi cellulaire donne force et soutien.",
          ),
        ],
        why:
          "La paroi cellulaire est une solide couche extérieure de cellulose. Elle soutient la cellule et permet à la plante de tenir debout. La membrane située à l'intérieur contrôle ce qui entre.",
        rule:
          "Les cellules végétales ajoutent une paroi cellulosique, des chloroplastes et une vacuole permanente, chacune répondant à un problème rencontré par la plante.",
        quickGo: q(
          "Pourquoi une cellule de racine n'a-t-elle pas de chloroplastes ?",
          [
            c(
              "Aucune lumière ne l'atteint sous terre : elle ne peut pas faire la photosynthèse",
              true,
              "Les chloroplastes absorbent la lumière pour la photosynthèse. Sous terre, il n'y a pas de lumière : une cellule de racine n'en a donc pas et dépend du sucre fabriqué dans les feuilles.",
            ),
            c(
              "Les racines n'ont pas besoin d'énergie",
              false,
              "Les cellules de racine respirent quand même et ont besoin d'énergie. Elles reçoivent le sucre venu des feuilles.",
            ),
            c(
              "Les racines n'ont pas de noyau",
              false,
              "Les cellules de racine ont un noyau. Elles n'ont pas de chloroplastes parce qu'il n'y a pas de lumière sous terre.",
            ),
            c(
              "Les racines sont des cellules animales",
              false,
              "Les racines sont des cellules végétales. Elles n'ont pas de chloroplastes parce qu'il n'y a pas de lumière sous terre.",
            ),
          ],
          "Sans lumière, la photosynthèse est impossible : les cellules de racine n'ont donc pas de chloroplastes et utilisent le sucre des feuilles.",
        ),
      },
      {
        heading: "La spécialisation, c'est une forme au service d'une fonction",
        paragraphs: [
          "La plupart des cellules d'un grand organisme sont spécialisées. Cela signifie que leur forme et leurs parties conviennent à une tâche précise. Un globule rouge a un creux de chaque côté : cette forme biconcave lui donne une grande surface pour son volume, afin que le dioxygène puisse être absorbé et libéré rapidement.",
          "Un globule rouge perd aussi son noyau en mûrissant, ce qui laisse davantage de place à l'hémoglobine, le pigment qui transporte le dioxygène. Sans noyau, il ne peut ni se diviser ni se réparer : il vit donc environ quatre mois.",
          "Une cellule pilifère possède un long prolongement fin dans le sol, qui augmente sa surface afin que l'eau et les ions minéraux traversent la membrane plus vite. Un spermatozoïde possède un flagelle et de nombreuses mitochondries pour se déplacer. Une cellule nerveuse est longue afin qu'une seule cellule puisse transporter un signal très loin.",
        ],
        keyTerms: ["spécialisée", "biconcave", "hémoglobine", "surface"],
        question: "Pourquoi un globule rouge perd-il son noyau ?",
        choices: [
          c(
            "Pour laisser plus de place à l'hémoglobine",
            true,
            "Perdre son noyau laisse davantage d'espace à l'hémoglobine, qui transporte le dioxygène. En échange, la cellule ne peut ni se diviser ni se réparer.",
          ),
          c(
            "Pour l'aider à se diviser plus vite",
            false,
            "Sans noyau, la cellule ne peut pas se diviser du tout. Elle perd son noyau pour faire de la place à l'hémoglobine.",
          ),
          c(
            "Pour le rendre plus grand",
            false,
            "Perdre son noyau ne rend pas la cellule plus grande. Cela libère de la place pour davantage d'hémoglobine.",
          ),
          c(
            "Pour l'aider à faire la photosynthèse",
            false,
            "Les globules rouges sont des cellules animales et ne font pas la photosynthèse.",
          ),
        ],
        why:
          "Perdre son noyau laisse davantage d'espace à l'hémoglobine, qui transporte le dioxygène. En échange, la cellule ne peut ni se diviser ni se réparer.",
        rule:
          "Une cellule spécialisée est façonnée pour une fonction ; sa forme est une preuve de cette fonction.",
        quickGo: q(
          "Comment le long prolongement d'une cellule pilifère l'aide-t-elle ?",
          [
            c(
              "Il augmente la surface pour absorber l'eau et les ions plus vite",
              true,
              "Le long prolongement fin offre une grande surface au contact du sol. L'eau et les ions minéraux traversent la membrane plus vite.",
            ),
            c(
              "Il aide la cellule à se déplacer dans le sol",
              false,
              "Les cellules pilifères ne se déplacent pas. Le prolongement ajoute de la surface pour l'absorption.",
            ),
            c(
              "Il stocke de l'amidon pour la plante",
              false,
              "Le prolongement sert à l'absorption. L'amidon est stocké ailleurs dans la plante.",
            ),
            c(
              "Il transporte le dioxygène dans toute la plante",
              false,
              "Les cellules pilifères absorbent l'eau et les ions. Elles ne transportent pas le dioxygène.",
            ),
          ],
          "La forme allongée augmente la surface d'échange avec le sol, donc l'absorption d'eau et d'ions est plus rapide.",
        ),
      },
      {
        heading: "Pourquoi les cellules restent petites",
        paragraphs: [
          "Quand une cellule grandit, son volume augmente beaucoup plus vite que sa surface. Le volume varie selon le cube d'une longueur, tandis que la surface varie selon le carré d'une longueur. Une cellule dont la largeur double a huit fois son volume mais seulement quatre fois sa membrane.",
          "Le dioxygène et le glucose entrent par la membrane, et les déchets sortent par le même chemin. Une grande cellule ne peut pas approvisionner son intérieur assez vite. Une meilleure membrane n'y remédierait pas.",
          "Un grand organisme est donc construit à partir de nombreuses petites cellules. Les cellules qui ont besoin d'échanges rapides sont façonnées pour ajouter de la surface : aplaties, allongées ou plissées. Une cellule pilifère gagne de la surface sans gagner beaucoup de volume, et la paroi de l'intestin grêle possède des projections en forme de doigts.",
        ],
        keyTerms: ["surface", "volume", "échanges"],
        question: "Pourquoi le volume d'une cellule augmente-t-il plus vite que sa surface ?",
        choices: [
          c(
            "Le volume varie selon le cube d'une longueur et la surface selon le carré",
            true,
            "Si une cellule double de largeur, son volume est multiplié par 2 × 2 × 2 = 8, tandis que sa surface est multipliée par 2 × 2 = 4.",
          ),
          c(
            "Le volume varie selon le carré et la surface selon le cube",
            false,
            "C'est l'inverse. Le volume varie selon le cube et la surface selon le carré.",
          ),
          c(
            "Ils augmentent au même rythme",
            false,
            "Ils n'augmentent pas au même rythme. Le volume varie selon le cube d'une longueur et la surface selon le carré : le volume augmente donc plus vite.",
          ),
          c(
            "La surface n'augmente que lorsque la cellule se divise",
            false,
            "La surface augmente quand la cellule grandit. Elle augmente simplement plus lentement que le volume.",
          ),
        ],
        why:
          "Si une cellule double de largeur, son volume est multiplié par 2 × 2 × 2 = 8, tandis que sa surface est multipliée par 2 × 2 = 4.",
        rule:
          "Les cellules restent petites parce que la surface augmente plus lentement que le volume, ce qui limite les échanges.",
        quickGo: q(
          "Pourquoi la paroi de l'intestin grêle est-elle plissée en projections en forme de doigts ?",
          [
            c(
              "Pour augmenter la surface et absorber plus vite",
              true,
              "Les projections ajoutent de la surface sans ajouter beaucoup de volume. Les nutriments sont donc absorbés plus vite.",
            ),
            c(
              "Pour rendre l'intestin plus petit",
              false,
              "Les projections augmentent la surface ; elles ne réduisent pas la taille de l'intestin.",
            ),
            c(
              "Pour stocker davantage d'eau",
              false,
              "Les projections servent à l'absorption des nutriments, pas au stockage de l'eau.",
            ),
            c(
              "Pour réduire le nombre de cellules",
              false,
              "Les projections sont faites de cellules et augmentent la surface disponible pour l'absorption.",
            ),
          ],
          "Les projections augmentent la surface sans augmenter beaucoup le volume, ce qui accélère l'absorption des nutriments.",
        ),
      },
    ],
    summary: [
      "Sais-tu décrire les parties d'une cellule animale et leurs rôles ?",
      "Sais-tu expliquer les structures supplémentaires d'une cellule végétale ?",
      "Sais-tu expliquer comment la forme d'une cellule spécialisée convient à sa fonction ?",
      "Sais-tu expliquer pourquoi les cellules restent petites ?",
    ],
  },

  photosynthesis: {
    hook:
      "Une pomme de terre reste un mois dans un placard sombre. Elle pousse un germe pâle et fin. La même pomme de terre sur un rebord de fenêtre pousse un germe court et vert. Elle disposait de la même énergie stockée dans les deux cas. Dans le placard, elle n'avait aucune lumière.",
    why:
      "La photosynthèse transforme l'énergie lumineuse en énergie chimique dans le glucose. Tout ce qu'une plante construit commence là. Toute chaîne alimentaire commence là aussi. Mais une plante n'est pas un panneau solaire qui fonctionne seulement à la lumière : elle respire aussi, tout le temps, dans chaque cellule. L'équilibre entre ces deux débits explique les échanges gazeux de la feuille.",
    sections: [
      {
        heading: "La réaction, et son lieu",
        paragraphs: [
          "La photosynthèse absorbe du dioxyde de carbone et de l'eau. Elle utilise l'énergie de la lumière. Elle fabrique du glucose et libère du dioxygène. L'équation en toutes lettres dit tout cela en une ligne : dioxyde de carbone plus eau donne glucose plus dioxygène.",
          "L'équation symbolique équilibrée s'écrit avec six de chaque : 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. La réaction se déroule dans les chloroplastes. Un chloroplaste contient la chlorophylle, le pigment vert qui absorbe la lumière.",
          "Une cellule de racine n'a pas de chloroplastes : une racine ne peut donc pas fabriquer son propre sucre. Les racines dépendent des feuilles situées au-dessus d'elles. Le dioxygène quitte la plante sous forme de gaz, et il provient de la décomposition de l'eau, pas du dioxyde de carbone.",
        ],
        keyTerms: ["photosynthèse", "chloroplaste", "chlorophylle", "glucose"],
        question: "Où se déroule la photosynthèse ?",
        choices: [
          c(
            "Dans les chloroplastes",
            true,
            "Les chloroplastes contiennent la chlorophylle, le pigment vert qui absorbe la lumière. Les réactions de la photosynthèse s'y déroulent.",
          ),
          c(
            "Dans les mitochondries",
            false,
            "Les mitochondries libèrent l'énergie du glucose pendant la respiration. La photosynthèse se déroule dans les chloroplastes.",
          ),
          c(
            "Dans le noyau",
            false,
            "Le noyau contient les instructions génétiques. La photosynthèse se déroule dans les chloroplastes.",
          ),
          c(
            "Dans la paroi cellulaire",
            false,
            "La paroi cellulaire donne sa solidité à la cellule. La photosynthèse se déroule dans les chloroplastes.",
          ),
        ],
        why:
          "Les chloroplastes contiennent la chlorophylle, le pigment vert qui absorbe la lumière. Les réactions de la photosynthèse s'y déroulent.",
        rule:
          "La photosynthèse utilise l'énergie lumineuse pour fabriquer du glucose à partir de dioxyde de carbone et d'eau dans les chloroplastes, en libérant du dioxygène.",
        quickGo: q(
          "Une cellule de racine n'a pas de chloroplastes. Qu'est-ce que cela implique ?",
          [
            c(
              "La racine ne peut pas fabriquer son propre sucre",
              true,
              "Sans chloroplastes, une cellule de racine ne peut pas faire la photosynthèse. Elle dépend du sucre fabriqué dans les feuilles puis transporté jusqu'à elle.",
            ),
            c(
              "La racine ne peut pas respirer",
              false,
              "Les cellules de racine respirent quand même. Elles utilisent le sucre fabriqué dans les feuilles.",
            ),
            c(
              "La racine ne peut pas absorber d'eau",
              false,
              "Les cellules pilifères absorbent l'eau par osmose. Elles n'ont pas besoin de chloroplastes pour cela.",
            ),
            c(
              "La racine ne peut pas stocker d'amidon",
              false,
              "Les racines peuvent stocker de l'amidon fabriqué à partir du sucre transporté depuis les feuilles.",
            ),
          ],
          "Sans chloroplaste, pas de photosynthèse : la racine dépend donc du sucre produit par les feuilles.",
        ),
        formula: {
          notation: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
          meaning:
            "Le dioxyde de carbone et l'eau réagissent grâce à l'énergie lumineuse pour former du glucose et du dioxygène. C est le carbone, H l'hydrogène et O l'oxygène.",
          example:
            "Six molécules de dioxyde de carbone et six molécules d'eau donnent une molécule de glucose et six molécules de dioxygène.",
        },
      },
      {
        heading: "Le facteur le plus lent fixe le débit",
        paragraphs: [
          "Davantage de lumière augmente généralement le débit de la photosynthèse. La hausse ne continue pas indéfiniment. Sur un graphique du débit en fonction de l'intensité lumineuse, la courbe monte tant que la lumière est limitante, puis s'aplatit.",
          "Sur la partie plate, la lumière n'est plus limitante. La concentration en dioxyde de carbone ou la température a pris le relais. Le facteur disponible en plus faible quantité est le facteur limitant, et lui seul peut encore augmenter le débit.",
          "Le dioxyde de carbone agit à peu près comme la lumière : l'augmenter fait monter le débit jusqu'à ce que la courbe se stabilise. La température se comporte autrement. La chaleur accélère les réactions enzymatiques, mais au-delà d'un optimum les enzymes se dénaturent : c'est la dénaturation, et le débit chute fortement.",
        ],
        keyTerms: ["facteur limitant", "dénaturation", "optimum"],
        question:
          "Le graphique du débit en fonction de l'intensité lumineuse s'aplatit. Que signifie ce plateau ?",
        choices: [
          c(
            "Un autre facteur limite maintenant le débit",
            true,
            "Un plateau est un débit qui a cessé de monter, pas un débit nul. Autre chose, comme le dioxyde de carbone ou la température, fixe maintenant le débit.",
          ),
          c(
            "La photosynthèse s'est arrêtée",
            false,
            "Un plateau est un débit qui a cessé de monter, pas un débit nul. La photosynthèse continue.",
          ),
          c(
            "La lumière est toujours le facteur limitant",
            false,
            "Si la lumière était encore limitante, davantage de lumière augmenterait encore le débit. Sur le plateau, un autre facteur a pris le relais.",
          ),
          c(
            "La plante n'a plus de chlorophylle",
            false,
            "La plante contient toujours de la chlorophylle. Le plateau signifie qu'un autre facteur limite le débit.",
          ),
        ],
        why:
          "Un plateau est un débit qui a cessé de monter, pas un débit nul. Autre chose, comme le dioxyde de carbone ou la température, fixe maintenant le débit.",
        rule:
          "Le facteur disponible en plus faible quantité limite le débit ; un plateau signifie qu'un autre facteur a pris le relais.",
        quickGo: q(
          "Pourquoi le débit de la photosynthèse chute-t-il fortement au-dessus de la température optimale ?",
          [
            c(
              "Les enzymes se dénaturent et perdent leur forme",
              true,
              "Au-dessus de l'optimum, la chaleur supplémentaire casse les liaisons faibles qui maintiennent la forme de l'enzyme. Le site actif se déforme et l'enzyme cesse de fonctionner.",
            ),
            c(
              "La plante manque de lumière",
              false,
              "La lumière n'est pas la cause. La chute est provoquée par la chaleur qui endommage les enzymes.",
            ),
            c(
              "Les chloroplastes disparaissent",
              false,
              "Les chloroplastes sont toujours là, mais les enzymes qu'ils contiennent ont perdu leur forme.",
            ),
            c(
              "Le dioxyde de carbone cesse de diffuser",
              false,
              "Le dioxyde de carbone diffuse toujours. Les enzymes ne peuvent plus l'utiliser car elles se sont dénaturées.",
            ),
          ],
          "Au-delà de l'optimum, la chaleur dénature les enzymes : leur site actif est détruit et la réaction s'arrête.",
        ),
      },
      {
        heading: "Les plantes respirent aussi, tout le temps",
        paragraphs: [
          "La respiration libère l'énergie du glucose. Elle se déroule dans chaque cellule vivante, à l'obscurité comme à la lumière. La photosynthèse a besoin de chlorophylle et de lumière : une feuille exposée au jour exécute donc les deux processus en même temps.",
          "La nuit, la feuille respire seulement. Les deux processus utilisent les deux mêmes gaz, dans des sens opposés. Le sens des échanges gazeux découle des deux débits.",
          "Dans l'obscurité, le dioxygène entre et le dioxyde de carbone sort. En pleine lumière, la photosynthèse est généralement plus rapide : le dioxyde de carbone entre alors et le dioxygène sort. Au point de compensation, les deux débits sont égaux et il n'y a aucun échange net de gaz.",
        ],
        keyTerms: ["respiration", "point de compensation", "échange net"],
        question: "Pourquoi une feuille absorbe-t-elle du dioxygène la nuit ?",
        choices: [
          c(
            "Elle respire et ne fait pas la photosynthèse",
            true,
            "La nuit, il n'y a pas de lumière : la photosynthèse s'arrête. La respiration continue dans chaque cellule vivante, en utilisant du dioxygène et en libérant du dioxyde de carbone.",
          ),
          c(
            "Elle fait la photosynthèse plus vite qu'elle ne respire",
            false,
            "La nuit, il n'y a pas de lumière : la photosynthèse ne peut pas se dérouler.",
          ),
          c(
            "Elle a arrêté de respirer",
            false,
            "La respiration ne s'arrête jamais dans une cellule vivante. Elle continue de jour comme de nuit.",
          ),
          c(
            "Elle fabrique du glucose à partir du dioxygène",
            false,
            "La photosynthèse fabrique du glucose à partir du dioxyde de carbone et de l'eau, pas à partir du dioxygène.",
          ),
        ],
        why:
          "La nuit, il n'y a pas de lumière : la photosynthèse s'arrête. La respiration continue dans chaque cellule vivante, en utilisant du dioxygène et en libérant du dioxyde de carbone.",
        rule:
          "Les plantes respirent tout le temps ; les échanges gazeux sont le résultat net de la photosynthèse et de la respiration.",
        quickGo: q(
          "Au point de compensation, qu'est-ce qui est vrai ?",
          [
            c(
              "La photosynthèse et la respiration sont égales, donc il n'y a aucun échange net de gaz",
              true,
              "Au point de compensation, les deux débits sont égaux. Les gaz produits par un processus sont utilisés par l'autre, donc il n'y a aucun échange net.",
            ),
            c(
              "La photosynthèse s'est arrêtée",
              false,
              "La photosynthèse continue. Elle est égale à la respiration, elle ne s'est pas arrêtée.",
            ),
            c(
              "La respiration s'est arrêtée",
              false,
              "La respiration ne s'arrête jamais dans une cellule vivante. Elle est égale à la photosynthèse en ce point.",
            ),
            c(
              "La plante n'est pas vivante",
              false,
              "La plante est vivante. Les deux processus sont équilibrés.",
            ),
          ],
          "Au point de compensation, photosynthèse et respiration ont le même débit : les gaz se compensent exactement.",
        ),
      },
      {
        heading: "Tester l'affirmation, ne pas seulement l'énoncer",
        paragraphs: [
          "Une élodée placée dans l'eau libère des bulles de dioxygène. Éloigne la lampe et il y a moins de bulles. Trace le débit en fonction de la distance : la courbe descend.",
          "Les bulles ne sont qu'une mesure indirecte du débit. Elles comptent un produit de la photosynthèse. Ce comptage n'a de sens que si rien d'autre ne change. La température, le dioxyde de carbone et la santé de la plante doivent rester constants.",
          "Répète chaque comptage et laisse la plante se reposer entre les mesures. Une affirmation sur un facteur limitant est une affirmation sur un test équitable : change un facteur, garde les autres constants et trouve où le débit cesse de répondre. Sans ce contrôle, un changement de débit pourrait avoir une mauvaise cause.",
        ],
        keyTerms: ["test équitable", "contrôle"],
        question:
          "Pourquoi faut-il garder la température constante quand on teste l'intensité lumineuse ?",
        choices: [
          c(
            "Pour que la température n'influence pas le débit et ne fausse pas le résultat",
            true,
            "La température influence aussi le débit. Si elle change en même temps que la lumière, tu ne peux pas savoir quel facteur a causé le changement. C'est pourquoi elle doit être contrôlée.",
          ),
          c(
            "Parce que la température arrête la photosynthèse",
            false,
            "La température n'arrête pas la photosynthèse à température ambiante normale. Elle influence le débit, c'est pourquoi elle doit être contrôlée.",
          ),
          c(
            "Parce que les bulles sont faites de chaleur",
            false,
            "Les bulles sont du gaz dioxygène, pas de la chaleur.",
          ),
          c(
            "Parce que la lumière ne peut pas briller dans une eau chaude",
            false,
            "La lumière traverse l'eau chaude. On contrôle la température pour garder un test équitable.",
          ),
        ],
        why:
          "La température influence aussi le débit. Si elle change en même temps que la lumière, tu ne peux pas savoir quel facteur a causé le changement. C'est pourquoi elle doit être contrôlée.",
        rule:
          "Un test équitable modifie un seul facteur et garde les autres constants, afin que le résultat puisse être attribué au facteur modifié.",
        quickGo: q(
          "Pourquoi compter les bulles de dioxygène donne-t-il une mesure indirecte du débit de la photosynthèse ?",
          [
            c(
              "Le dioxygène est un produit : plus de bulles par minute signifie un débit plus rapide",
              true,
              "Le dioxygène est libéré par la photosynthèse. Compter les bulles par minute donne une mesure de la vitesse de la réaction, à condition que les autres facteurs soient contrôlés.",
            ),
            c(
              "Les bulles montrent que la plante respire",
              false,
              "La respiration utilise du dioxygène. Les bulles sont du dioxygène libéré par la photosynthèse.",
            ),
            c(
              "Les bulles mesurent l'intensité lumineuse",
              false,
              "Les bulles mesurent le débit de la photosynthèse, pas directement l'intensité lumineuse.",
            ),
            c(
              "Les bulles sont faites de dioxyde de carbone",
              false,
              "Les bulles sont du dioxygène, un produit de la photosynthèse.",
            ),
          ],
          "Le dioxygène est un produit de la photosynthèse : son débit de bulles reflète donc la vitesse du processus.",
        ),
      },
    ],
    summary: [
      "Sais-tu décrire la réaction de la photosynthèse et où elle se déroule ?",
      "Sais-tu expliquer ce qu'est un facteur limitant ?",
      "Sais-tu expliquer pourquoi les plantes respirent tout le temps ?",
      "Sais-tu décrire un test équitable pour le débit de la photosynthèse ?",
    ],
  },
};
