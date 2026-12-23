import type { FrenchFeedbackPair } from "./assessment-feedback-1";

/** Round-14 French item feedback, batch 3: proportion, bounds, algebra, functions, trigonometry and ecology. */
export const FR_ASSESSMENT_FEEDBACK_3: Record<string, FrenchFeedbackPair> = {
  "proportion:a1": [
    "En proportionnalité directe, le rapport est constant : k = 18 ÷ 6 = 3. Pour x = 10, y = 3 × 10 = 30.",
    "Trouve le multiplicateur avec le couple donné : 18 ÷ 6 = 3. Alors y = 3x, et pour x = 10, y = 30. Ajouter la différence (10 − 6 = 4) à 18 donne 22, ce qui suppose une somme fixe au lieu d'un rapport fixe.",
  ],
  "proportion:a3": [
    "En proportionnalité inverse, le produit est constant : k = 3 × 4 = 12. Pour x = 6, y = 12 ÷ 6 = 2.",
    "En proportionnalité inverse, x × y ne change pas : 3 × 4 = 12, donc pour x = 6, y = 12 ÷ 6 = 2. Traiter comme une proportionnalité directe et doubler y jusqu'à 8 oublie que quand x augmente, y doit diminuer.",
  ],
  "rounding:a1": [
    "À deux décimales, 0,649 s'arrondit au-dessus car la troisième décimale est 9 : 0,65.",
    "La troisième décimale est 9, plus grand que 5, donc les centièmes montent : 0,65. Écrire 0,6 ne garde qu'une décimale ; 0,64 lit mal la troisième ; 0,650 a trois décimales.",
  ],
  "standard-form:a1": [
    "Déplace la virgule de sept rangs pour obtenir 8,2 : 0,00000082 = 8,2 × 10⁻⁷.",
    "Le premier chiffre significatif est 8,2 et la virgule se déplace de 7 rangs, donc l'exposant est −7. Un exposant positif indiquerait un grand nombre ; compter 8 rangs donne une mauvaise puissance.",
  ],
  "standard-form:a3": [
    "Multiplie les coefficients (2,4 × 5 = 12) et additionne les exposants (10³ × 10⁴ = 10⁷). Puis 12 × 10⁷ = 1,2 × 10⁸.",
    "Multiplie les nombres (12) et additionne les puissances (10⁷). Comme le coefficient doit être entre 1 et 10, réécris 12 × 10⁷ en 1,2 × 10⁸. Laisser 12 × 10⁷ n'est pas la notation scientifique ; multiplier les exposants au lieu de les additionner donne 10¹².",
  ],
  "inequalities:a1": [
    "Divise les deux membres par −5 et change le sens : −5x ≥ 20 devient x ≤ −4.",
    "Quand on divise une inégalité par un nombre négatif, le signe change : −5x ≥ 20 donne x ≤ −4. Garder ≥ donne x ≥ −4, mais teste x = −5 : 25 ≥ 20 est vrai, donc la solution doit contenir les nombres plus petits que −4.",
  ],
  "inequalities:a3": [
    "Résous l'encadrement : retire 3 (−4 ≤ 2x < 6), divise par 2 (−2 ≤ x < 3). Les entiers −2, −1, 0, 1 et 2 donnent 5 valeurs.",
    "Opère sur les trois membres : −1 − 3 = −4 et 9 − 3 = 6, donc −4 ≤ 2x < 6 puis −2 ≤ x < 3. Compte les entiers de −2 jusqu'à 3 exclu : 5 valeurs. Inclure 3 ou commencer à −1 donne un mauvais compte.",
  ],
  "simultaneous:a1": [
    "Additionne les équations : y et −y s'annulent, il reste 2x = 14, donc x = 7. Avec x + y = 12, y = 5. Vérification : 7 + 5 = 12 et 7 − 5 = 2.",
    "Additionner élimine y car +y et −y se compensent : 2x = 14 et x = 7. Substitué, on trouve y = 5. Soustraire élimine x (2y = 10, y = 5) et il faut encore substituer ; les erreurs de signe en éliminant sont l'erreur habituelle.",
  ],
  "simultaneous:a3": [
    "Remplace y par x + 2 dans 2x + y = 11 : 3x + 2 = 11, donc 3x = 9, x = 3 et y = 5.",
    "Change y pour x + 2 dans la seconde équation : 2x + x + 2 = 11, donc 3x = 9 et x = 3. Puis y = 3 + 2 = 5. Substituer dans la mauvaise équation ou oublier d'ajouter 2 donne un autre x.",
  ],
  "sequences:a1": [
    "Remplace n par 12 dans 5n − 2 : 5 × 12 − 2 = 60 − 2 = 58.",
    "Le 12e terme utilise n = 12, pas n = 10 : 5 × 12 − 2 = 58. Faire 5 × 10 − 2 donne 48, le 10e terme.",
  ],
  "sequences:a3": [
    "Chaque terme est la moitié du précédent : rapport 1/2, donc 10 × 1/2 = 5.",
    "La suite est géométrique de rapport 1/2, pas arithmétique : 80 → 40 → 20 → 10 se divise par 2 à chaque fois, donc le terme suivant est 10 ÷ 2 = 5, pas 0 (qui viendrait de retirer 10).",
  ],
  "sim-equations-quad:a1": [
    "Remplace y par x + 6 : x² − x − 6 = 0, soit (x − 3)(x + 2) = 0. x = 3 ou −2 ; la droite donne y = 9 et 4 : (3, 9) et (−2, 4).",
    "À un point d'intersection, les deux expressions donnent le même y : x + 6 = x², donc x² − x − 6 = 0. Factorise en (x − 3)(x + 2) pour x = 3 et −2, puis utilise y = x + 6. Oublier d'associer chaque x à son y de la droite est l'erreur classique.",
  ],
  "sim-equations-quad:a3": [
    "Les y se trouvent sur la droite y = x + 1 : x = 1 donne y = 2 et x = 4 donne y = 5, donc (1, 2) et (4, 5).",
    "L'élève a recopié x dans y. Remplace chaque x dans y = x + 1 : 1 + 1 = 2 et 4 + 1 = 5, d'où (1, 2) et (4, 5). Vérifie aussi les points sur la courbe ; (1, 1) n'est pas sur la droite.",
  ],
  "functions:a1": [
    "Remplace x par chaque valeur : f(3) = 4 × 3 − 1 = 11 et f(−1) = 4 × (−1) − 1 = −5.",
    "Remplace x par la valeur demandée : 4 × 3 − 1 = 11 et 4 × (−1) − 1 = −5. Oublier que 4 × (−1) est négatif ou élever l'entrée au carré donne un résultat faux pour f(−1).",
  ],
  "functions:a3": [
    "(a) Le dénominateur ne peut pas être nul, donc x ≠ 5. (b) La racine exige une expression positive ou nulle : x + 3 ≥ 0, soit x ≥ −3.",
    "Pour (a), résous x − 5 = 0 pour trouver la valeur exclue x = 5. Pour (b), l'intérieur de la racine doit être au moins nul : x + 3 ≥ 0, donc x ≥ −3. Écrire x ≤ −3 inverse l'inégalité ; ignorer la restriction laisse le domaine incomplet.",
  ],
  "trig-ratios:a1": [
    "Avec l'hypoténuse 20 cm : opposé = 20 × sin 28° ≈ 9,39 cm et adjacent = 20 × cos 28° ≈ 17,66 cm.",
    "Utilise SOH et CAH avec l'hypoténuse : opposé = 20 sin 28° ≈ 9,39 cm, adjacent = 20 cos 28° ≈ 17,66 cm. Échanger sinus et cosinus ou utiliser la tangente sans l'hypoténuse donne de mauvais côtés ; l'opposé est le plus court ici.",
  ],
  "trig-ratios:a3": [
    "tan θ = opposé ÷ adjacent = 9/40 = 0,225. Pour l'angle, utilise la tangente inverse en degrés : θ ≈ 12,68°.",
    "TOA donne tan θ = 9/40 = 0,225. La tangente inverse (tan⁻¹) en mode degrés transforme ce nombre en angle : θ ≈ 12,68°. Diviser 40 par 9 donne 79,7° et oublier l'inverse laisse 0,225, qui n'est pas un angle.",
  ],
  "trig-identity:a1": [
    "cos²θ = 1 − sin²θ = 1 − 49/625 = 576/625, donc cos θ = 24/25 (positif car θ est aigu). Puis tan θ = sin θ ÷ cos θ = (7/25) ÷ (24/25) = 7/24.",
    "Utilise sin²θ + cos²θ = 1 : cos²θ = 1 − 49/625 = 576/625, donc cos θ = 24/25 pour un angle aigu. Puis tan θ = sin θ ÷ cos θ = 7/24. Un cosinus négatif ou tan θ = 24/7 vient d'un mauvais quadrant ou de diviser cosinus par sinus.",
  ],
  "trig-identity:a3": [
    "L'angle de référence est 60°. Le cosinus est négatif aux deuxième et troisième quadrants : θ = 180° − 60° = 120° ou θ = 180° + 60° = 240°.",
    "Trouve l'angle de référence avec cos 60° = 1/2. Le cosinus est négatif aux deuxième et troisième quadrants, donc θ = 180° − 60° = 120° et θ = 180° + 60° = 240°. Donner seulement 60° ou 300° utilise le mauvais signe ; donner seulement 120° oublie la seconde solution.",
  ],
  "circle-theorems:a1": [
    "L'angle au centre vaut le double de l'angle inscrit qui intercepte le même arc : 146° = 2 × ∠ACB, donc ∠ACB = 73°.",
    "∠AOB (centre) = 2 × ∠ACB (cercle), donc divise 146° par 2 pour obtenir 73°. Doubler jusqu'à 292° applique le théorème à l'envers ; l'angle inscrit est le plus petit.",
  ],
  "circle-theorems:a3": [
    "Les angles opposés d'un quadrilatère inscrit font 180° : 4x + 2x + 30 = 180, donc 6x = 150 et x = 25. Les angles sont 4 × 25 = 100° et 2 × 25 + 30 = 80°.",
    "Les angles opposés d'un quadrilatère inscrit font 180 : 4x + (2x + 30) = 180. Résous 6x = 150, x = 25, puis remplace : 100° et 80°, qui font 180°. Mettre la somme à 360 ou oublier le +30 donne un mauvais x.",
  ],
  "biodiversity:a2": [
    "Divise le comptage par l'aire du quadrat : 18 ÷ 0,25 = 72 pâquerettes par mètre carré.",
    "Le quadrat couvre 0,25 m², donc divise le comptage par cette aire : 18 ÷ 0,25 = 72 par m². Multiplier 18 par 0,25 donne 4,5, plus petit que les 18 fleurs comptées, ce qui ne peut pas être la densité.",
  ],
  "biodiversity:a3": [
    "Les deux bois ont la même richesse (six espèces). Le bois X est plus diversifié car ses individus sont répartis plus également ; le bois Y est dominé par une espèce.",
    "La richesse est égale (six espèces chacun), donc la réponse dépend de l'équité. Le bois X a des effectifs proches pour chaque espèce, il est donc plus diversifié ; le bois Y est dominé par une espèce. Choisir Y ou citer la richesse donne un mauvais raisonnement.",
  ],
};
