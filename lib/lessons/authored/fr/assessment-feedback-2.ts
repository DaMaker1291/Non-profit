import type { FrenchFeedbackPair } from "./assessment-feedback-1";

/** Round-14 French item feedback, batch 2: circuits, chemical calculations, energy, cells, sound and ratio. */
export const FR_ASSESSMENT_FEEDBACK_2: Record<string, FrenchFeedbackPair> = {
  "electricity-circuits:a2": [
    "En série, R total = 4 + 8 = 12 Ω. I = U / R = 12 / 12 = 1 A. Dans chaque résistance, U = RI : 4 Ω → 4 V et 8 Ω → 8 V ; 4 + 8 = 12 V.",
    "En série, les résistances s'additionnent (12 Ω) et le courant est le même partout : I = 12 ÷ 12 = 1 A. Puis U = RI donne 4 V et 8 V. Diviser 12 V par chaque résistance séparément applique toute la tension à chacune et les chutes ne font plus 12 V.",
  ],
  "moles-calcs:a1": [
    "n = masse ÷ masse molaire = 5,0 g ÷ 100 g/mol = 0,050 mol.",
    "Divise la masse par la masse molaire : 5,0 g ÷ 100 g/mol = 0,050 mol. Multiplier donnerait 500 ; l'unité mol indique qu'il faut diviser.",
  ],
  "moles-calcs:a2": [
    "40,0 cm³ = 0,0400 dm³. Puis n = c × V = 0,250 × 0,0400 = 0,0100 mol.",
    "Convertis d'abord le volume en dm³ : 40,0 ÷ 1 000 = 0,0400 dm³. Puis n = cV = 0,250 × 0,0400 = 0,0100 mol. Utiliser 40,0 directement rend le résultat 1 000 fois trop grand.",
  ],
  "moles-calcs:a5": [
    "m = n × M = 0,25 × 44 = 11 g.",
    "La masse est le nombre de moles multiplié par la masse molaire : 0,25 × 44 = 11 g. Diviser 0,25 par 44 donne un nombre minuscule avec la mauvaise unité.",
  ],
  "equations-stoich:a2": [
    "8,8 g de propane = 8,8 ÷ 44 = 0,2 mol. L'équation donne 3 mol de CO₂ par mol de propane : 0,2 × 3 = 0,6 mol. Avec M(CO₂) = 44 g/mol : 0,6 × 44 = 26,4 g.",
    "Convertis d'abord en moles : 8,8 ÷ 44 = 0,2 mol. Le rapport de l'équation est 3 mol de CO₂ pour 1 mol de propane, donc on obtient 0,6 mol, pas 0,2. Multiplie alors par 44 : 0,6 × 44 = 26,4 g.",
  ],
  "equations-stoich:a3": [
    "32 g de méthane = 32 ÷ 16 = 2 mol. L'équation donne 1 mol de CO₂ par mol de CH₄, donc 2 mol. Ensuite 2 × 44 = 88 g.",
    "Convertis le méthane en moles (32 ÷ 16 = 2 mol). Le rapport est 1:1, donc il se forme 2 mol de CO₂ ; multiplier par 44 donne 88 g. Multiplier encore par 2 (176 g) ou faire 32 × 44 oublie de convertir en moles et d'utiliser le rapport.",
  ],
  "energy-changes:a1": [
    "Liaisons rompues : 436 + 193 = 629 kJ/mol. Liaisons formées : 2 × 366 = 732 kJ/mol. ΔH = 629 − 732 = −103 kJ/mol (exothermique).",
    "Utilise ΔH = énergie des liaisons rompues − énergie des liaisons formées : (436 + 193) − (2 × 366) = 629 − 732 = −103 kJ/mol. Inverser la soustraction donne +103 ; le signe négatif indique que l'énergie est libérée. Oublier le 2 des deux H–Br fausse le résultat.",
  ],
  "energy-changes:a2": [
    "q = m c ΔT = 50,0 × 4,18 × 4,0 = 836 J.",
    "Multiplie la masse en grammes, la capacité thermique et l'écart de température : 50,0 × 4,18 × 4,0 = 836 J. Oublier le 4,0 ou convertir la masse en kg avant d'utiliser 4,18 J/g °C donne un résultat faux ; l'unité est le J, pas le kJ.",
  ],
  "cells:a3": [
    "La mitochondrie libère l'énergie du glucose par la respiration cellulaire.",
    "C'est dans la mitochondrie qu'a lieu la respiration cellulaire qui libère l'énergie du glucose. Le noyau garde les instructions et ne libère pas d'énergie ; nommer un autre organite change la fonction.",
  ],
  "photosynthesis:a5": [
    "Au-delà de 20 unités, la lumière ne limite plus : la vitesse ne monte plus. Un autre facteur, comme la concentration de CO₂ ou la température, fixe le plateau ; plus de lumière ne peut pas augmenter la vitesse globale.",
    "La partie plate signifie que la variable de l'axe (la lumière) n'est plus le facteur limitant. Nomme un autre facteur (CO₂ ou température) et explique qu'il est saturé ou rare. Dire que plus de lumière augmente la vitesse contredit le plateau du graphique.",
  ],
  "sound-acoustics:a1": [
    "Le son fait l'aller-retour : 340 × 0,8 = 272 m. La distance au mur est la moitié : 136 m.",
    "L'écho va jusqu'au mur et revient : 340 × 0,8 = 272 m est le trajet total. Divise par 2 pour avoir la distance au mur : 136 m. Donner 272 m oublie le retour.",
  ],
  "sound-acoustics:a2": [
    "De v = fλ, λ = v ÷ f = 340 ÷ 250 = 1,36 m.",
    "Réécris v = fλ en λ = v ÷ f : 340 ÷ 250 = 1,36 m. Multiplier 340 × 250 donne un nombre énorme ; la longueur d'onde est la distance parcourue en un cycle et doit être petite.",
  ],
  "circle-area-arc:a1": [
    "Le secteur vaut 60/360 = 1/6 du cercle entier : (1/6) × πr² = (1/6) × 36π = 6π cm².",
    "Utilise la fraction de l'angle : 60/360 = 1/6 de l'aire du cercle. (1/6) × 36π = 6π cm². Prendre la formule du périmètre (12π) ou oublier la fraction donne une aire fausse.",
  ],
  "circle-area-arc:a2": [
    "Longueur de l'arc = (60/360) × 2πr = (1/6) × 12π = 2π cm.",
    "La fraction reste 1/6, mais sur le périmètre 2πr = 12π : 12π ÷ 6 = 2π cm. Utiliser πr² (l'aire du secteur) au lieu du périmètre confond les deux formules.",
  ],
  "work-power:a1": [
    "Le poids est 5 × 9,8 = 49 N. Travail = force × distance = 49 × 2,0 = 98 J.",
    "Calcule d'abord le poids avec g : 5 × 9,8 = 49 N. Puis multiplie par la hauteur : 49 × 2,0 = 98 J. Prendre la masse 5 kg comme force oublie de multiplier par 9,8 ; l'unité du travail est le joule (J).",
  ],
  "work-power:a2": [
    "P = W ÷ t = 900 J ÷ 6,0 s = 150 W.",
    "La puissance est l'énergie transférée divisée par la durée : 900 ÷ 6,0 = 150 W. Multiplier 900 × 6 donne un nombre trop grand ; l'unité de puissance est le watt (W).",
  ],
  "work-power:a4": [
    "Rendement = sortie utile ÷ entrée totale = 375 ÷ 500 = 0,75 (ou 75 %), et 0,75 < 1 car une partie de l'énergie est perdue.",
    "Divise la sortie utile par l'entrée totale : 375 ÷ 500 = 0,75. Un rendement est toujours inférieur à 1 (ou 100 %) car l'énergie utile ne peut pas dépasser l'énergie reçue. Inverser la fraction (500/375) donne plus de 1, impossible.",
  ],
  "addition:a1": [
    "6 + 8 = 14 : écris 4 et retiens 1 dizaine. 7 + 4 + 1 = 12 dizaines. Résultat : 124.",
    "Pour les unités, 6 + 8 = 14 : écris 4 et reporte 1 aux dizaines. Puis 7 + 4 + 1 = 12 : le résultat est 124. Oublier la retenue donne 114 ; faire 76 + 8 = 84 oublie le 40.",
  ],
  "subtraction:a1": [
    "400 − 86 : emprunte une centaine (10 dizaines) puis une dizaine (10 unités). 10 − 6 = 4 ; 9 − 8 = 1 ; 3 − 0 = 3. Résultat : 314.",
    "Aux unités, 0 − 6 est impossible : tu empruntes, et 400 devient 3 centaines, 9 dizaines et 10 unités. Alors 10 − 6 = 4 et 9 − 8 = 1 ; il reste 314. Écrire 6 pour 0 − 6 ou oublier de retirer l'emprunt fausse le résultat.",
  ],
  "division:a1": [
    "252 ÷ 7 : 25 dizaines ÷ 7 = 3 dizaines et il reste 4 dizaines ; 42 unités ÷ 7 = 6. Résultat : 36.",
    "Partage les centaines et les dizaines : 252, c'est 25 dizaines. 25 ÷ 7 = 3 dizaines et il reste 4 dizaines, qui deviennent 40 unités : 42 ÷ 7 = 6. Résultat 36. Si tu laisses tomber le reste des dizaines au lieu de le convertir en unités, le résultat est faux.",
  ],
  "division:a4": [
    "263 ÷ 6 : 26 dizaines ÷ 6 = 4 dizaines (reste 2) ; 23 unités ÷ 6 = 3 et il reste 5. Quotient 43, reste 5. Vérification : 43 × 6 + 5 = 263.",
    "Partage les dizaines (26 ÷ 6 = 4, reste 2 dizaines qui donnent 23 unités) puis les unités (23 ÷ 6 = 3, reste 5). Quotient 43, reste 5. Le reste doit être plus petit que le diviseur 6 ; si tu obtiens 8, un 6 de plus tient encore.",
  ],
  "ratio:a1": [
    "Divise les deux termes par 15 : 45 ÷ 15 = 3 et 60 ÷ 15 = 4. Le rapport est 3 : 4.",
    "Pour simplifier, il faut diviser les deux termes par le même nombre, ici 15 : 45 : 60 = 3 : 4. Soustraire un terme de l'autre ou n'en diviser qu'un change la valeur du rapport.",
  ],
  "ratio:a3": [
    "5 + 4 = 9 parts égales. Une part vaut 72 ÷ 9 = 8. Alors 5 × 8 = 40 et 4 × 8 = 32.",
    "Additionne les termes du rapport (5 + 4 = 9), divise 72 par 9 pour trouver une part (8), puis multiplie : 40 et 32. Diviser 72 par 5 ou par 4 séparément donne des parts dont la somme n'est pas 72.",
  ],
};
