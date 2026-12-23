/** Round-14 French item feedback, batch 1: number, fractions, algebra and graph items. */
export type FrenchFeedbackPair = [correct: string, incorrect: string];

export const FR_ASSESSMENT_FEEDBACK_1: Record<string, FrenchFeedbackPair> = {
  "place-value:a1": [
    "3 040 a le 3 aux milliers, le 4 aux dizaines et un 0 aux centaines, donc on écrit 3040.",
    "Le 4 est dans la colonne des dizaines, pas des centaines : il y a un zéro entre le 3 et le 4. Si tu l'oublies et écris 340, le 4 passe aux centaines et le nombre change.",
  ],
  "multiplication:a1": [
    "36 × 17 = 36 × 10 + 36 × 7 = 360 + 252 = 612.",
    "Quand tu multiplies par le chiffre des dizaines, le 1 de 17 vaut 10 : 36 × 10 = 360, pas 36. Additionne 360 + 252 = 612. Si tu écris 36 dans la colonne des unités, tu obtiens 288.",
  ],
  "multiplication:a4": [
    "43 = 40 + 3, donc 27 × 40 = 1 080 et 27 × 3 = 81. Total : 1 161.",
    "Le 4 de 43 vaut 40, pas 4. Calcule 27 × 40 = 1 080 et 27 × 3 = 81 ; si tu n'ajoutes que 27 × 4 = 108, tu obtiens 189, bien trop petit.",
  ],
  "negatives:a1": [
    "Depuis −6, avance de 9 places vers la droite : −6 + 9 = 3.",
    "N'additionne pas les grandeurs sans regarder le signe : 6 et 9 ont des signes contraires. Fais 9 − 6 = 3 et garde le signe du plus grand, positif. 6 + 9 = 15 revient à traiter −6 comme +6.",
  ],
  "negatives:a6": [
    "Sur la droite graduée, −9 est à gauche de −4, et les deux à gauche de 0 : −9, −4, 0, 2.",
    "Pour les négatifs l'ordre s'inverse : −9 est plus petit que −4 même si 9 est plus grand que 4. Écrire −4, −9, 0, 2 regarde la taille du nombre et non sa position. Les négatifs viennent d'abord, du plus éloigné de zéro au plus proche.",
  ],
  "fractions:a4": [
    "Multiplie le numérateur et le dénominateur par 4 : (2 × 4)/(3 × 4) = 8/12.",
    "Pour passer de 3 à 12, tu multiplies le dénominateur par 4 ; il faut donc aussi multiplier le numérateur par 4 : 2 × 4 = 8. Ajouter 4 à chaque terme (6/7) change la valeur ; multiplier seulement le dénominateur ne donne pas une fraction égale.",
  ],
  "fraction-ops:a1": [
    "Dénominateur commun 10 : 2/5 = 4/10 et 1/2 = 5/10. Donc 4/10 + 5/10 = 9/10.",
    "Additionner numérateurs et dénominateurs (2/5 + 1/2 = 3/7) est l'erreur classique : les parts n'ont pas la même taille. Mets sur 10, convertis en 4/10 et 5/10, puis additionne seulement les numérateurs : 9/10.",
  ],
  "fraction-ops:a3": [
    "Convertis en fractions impropres : 21/5 et 11/4. Sur 20 : 84/20 − 55/20 = 29/20 = 1 9/20.",
    "Passe chaque nombre mixte en fraction impropre (21/5 et 11/4) avant de soustraire ; si tu soustrais parties et entiers séparément, 1/5 − 3/4 devient négatif et l'emprunt est perdu. Sur 20 : 84/20 − 55/20 = 29/20 = 1 9/20.",
  ],
  "factors-primes:a1": [
    "36 = 2 × 18 = 2 × 2 × 9 = 2 × 2 × 3 × 3. Les quatre facteurs sont premiers et leur produit est 36.",
    "Le produit ne doit contenir que des facteurs premiers : s'il reste un 4, un 6 ou un 9, ce facteur est composé et il faut continuer. 36 = 2 × 2 × 3 × 3 ; s'arrêter à 2 × 2 × 9 est incomplet.",
  ],
  "factors-primes:a2": [
    "36 = 2 × 2 × 3 × 3 = 2² × 3².",
    "Regroupe les répétitions avec des exposants : deux 2 s'écrivent 2² et deux 3 s'écrivent 3². Écrire 2×2×3×3 n'utilise pas la forme puissance demandée ; 6² ne convient pas non plus car la base doit être première.",
  ],
  "factors-primes:a4": [
    "Les diviseurs de 9 sont 1, 3 et 9 ; ceux de 12 sont 1, 2, 3, 4, 6 et 12. Les communs sont 1 et 3.",
    "Un diviseur commun doit diviser 9 et 12 à la fois. 9 divise 9 mais pas 12, et 2 divise 12 mais pas 9 : on ne les compte pas. Il reste 1 et 3.",
  ],
  "decimals:a1": [
    "Multiplie les chiffres : 3 × 2 = 6. Chaque facteur a un chiffre après la virgule, donc le résultat en a deux : 0,06.",
    "Le produit de 0,3 par 0,2 est plus petit que chaque facteur : 3 × 2 = 6 avec deux décimales donne 0,06. Écrire 0,6 ou 6 place mal la virgule ; on additionne les décimales des deux facteurs.",
  ],
  "percentages:a1": [
    "18 % de 50 = 0,18 × 50 = 9. (Ou : 10 % font 5 et 8 % font 4 ; 5 + 4 = 9.)",
    "Le pourcentage est une part de 50, pas une quantité qu'on ajoute : 18 % de 50 font 9, pas 68. Multiplie 50 par 0,18 ou additionne 10 % (5) et 8 % (4) ; le résultat est plus petit que 50.",
  ],
  "percentages:a4": [
    "£68 représente 85 % du prix de départ, car on a enlevé 15 %. Prix de départ = 68 ÷ 0,85 = £80. Vérification : 80 × 0,85 = 68.",
    "Le prix remisé n'est pas 100 % : c'est 85 % de l'original. Ajouter 15 % de £68 (£10,20) donne £78,20, trop peu, car la remise portait sur £80. Divise 68 par 0,85 pour trouver £80.",
  ],
  "order-ops:a1": [
    "La division passe avant l'addition : 6 ÷ 2 = 3, puis 4 + 3 = 7.",
    "Le résultat 5 vient de 4 + 6 d'abord : la division est prioritaire sur l'addition. Fais d'abord 6 ÷ 2 = 3, puis 4 + 3 = 7.",
  ],
  "order-ops:a3": [
    "D'abord la puissance : 2² = 4. Ensuite la multiplication : 3 × 4 = 12. Enfin l'addition : 5 + 12 = 17.",
    "Le carré porte sur le 2 seulement, pas sur le 3 : 2² = 4. Si tu additionnes avant de multiplier, ou si tu calcules 3², tu changes le résultat. L'ordre est puissance, multiplication, addition : 5 + 12 = 17.",
  ],
  "indices-intro:a2": [
    "Multiplie les coefficients (4 × 3 = 12) et additionne les exposants de même base (2 + 5 = 7) : 12x⁷.",
    "Dans un produit, les puissances de même base s'additionnent : x² × x⁵ = x⁷, pas x¹⁰. Les coefficients se multiplient (4 × 3 = 12), ils ne s'additionnent pas. Résultat : 12x⁷.",
  ],
  "indices-intro:a3": [
    "27^(2/3) veut dire racine cubique puis carré : 27^(1/3) = 3 et 3² = 9.",
    "Le dénominateur 3 est la racine cubique et le numérateur 2 le carré : d'abord 27^(1/3) = 3, puis 3² = 9. Multiplier 27 par 2/3 ou calculer 27² = 729 n'applique pas la définition de l'exposant fractionnaire.",
  ],
  "algebra-expressions:a2": [
    "Regroupe par familles : 8x − 3x = 5x et 5 + 2 = 7. Résultat : 5x + 7.",
    "Les termes en x vont ensemble, les nombres aussi : 8x − 3x = 5x et 5 + 2 = 7. Écrire 11x + 7 revient à additionner 8 et 3 au lieu de soustraire ; 5x + 5 + 2 n'est pas simplifié.",
  ],
  "algebra-expressions:a3": [
    "Multiplie 4 par chaque terme : 4 × 2x = 8x et 4 × (−3) = −12. Résultat : 8x − 12.",
    "Le 4 multiplie les deux termes : 4 × 2x = 8x et 4 × (−3) = −12. Écrire 8x − 3 oublie de multiplier le −3 ; 8x + 12 perd le signe négatif.",
  ],
  "algebra-expand:a1": [
    "Multiplie tous les termes : x² − 3x + 7x − 21 = x² + 4x − 21.",
    "Multiplie chaque terme du premier crochet par chaque terme du second : x² − 3x + 7x − 21. Les termes croisés donnent +4x. x² − 21 oublie les termes en x ; x² + 21 a le mauvais signe pour 7 × (−3).",
  ],
  "algebra-expand:a3": [
    "25x² − 49 est une différence de carrés : (5x)² − 7² = (5x + 7)(5x − 7).",
    "Les deux termes sont des carrés : (5x)² et 7². Une différence de carrés se factorise en somme fois différence : (5x + 7)(5x − 7). (5x − 7)² ne convient pas car son développement fait apparaître −70x.",
  ],
  "linear-equations:a2": [
    "Ajoute 5 des deux côtés : 6x = 30. Divise par 6 : x = 5.",
    "Pour annuler le −5, ajoute 5 des deux côtés : 6x = 30. Si tu soustrais 5, tu obtiens 6x = 20 et x ≈ 3,33. Puis divise par 6 : x = 5.",
  ],
  "linear-equations:a3": [
    "Retire 2x des deux côtés : 2x + 7 = 19. Retire 7 : 2x = 12. Divise par 2 : x = 6.",
    "Rassemble les x d'un côté : 4x − 2x = 2x, et les nombres de l'autre : 19 − 7 = 12. Alors 2x = 12 et x = 6. Si tu changes de côté sans changer le signe, tu obtiens 6x = 26 ou x = 1,5.",
  ],
  "coordinates:a2": [
    "D'abord le déplacement horizontal (3), puis le vertical (4 vers le bas = −4) : (3, −4).",
    "Les coordonnées donnent d'abord l'horizontale, puis la verticale : 3 à droite donne x = 3, 4 vers le bas donne y = −4. (−4, 3) échange les axes ; (3, 4) oublie le signe du bas.",
  ],
  "coordinates:a3": [
    "La droite x = −2 est verticale et l'axe des x a y = 0, donc le point d'intersection est (−2, 0).",
    "La droite x = −2 coupe l'axe des x là où y = 0 : le point est (−2, 0). Mettre 0 en premier, (0, −2), cherche le croisement avec l'axe des y.",
  ],
  "straight-lines:a1": [
    "Pente = variation de y ÷ variation de x = (12 − 4) ÷ (3 − (−1)) = 8 ÷ 4 = 2.",
    "Soustrais dans le même ordre : Δy = 12 − 4 = 8 et Δx = 3 − (−1) = 4, donc la pente est 8 ÷ 4 = 2. Diviser à l'envers donne 0,5 ; oublier le double signe de 3 − (−1) fausse le dénominateur.",
  ],
  "straight-lines:a3": [
    "Les droites parallèles ont la même pente, −2. Remplace par (1, 1) : 1 = −2(1) + c, donc c = 3 et y = −2x + 3.",
    "Parallèle veut dire même pente −2. Avec (1, 1) : 1 = −2 + c, d'où c = 3, et l'équation est y = −2x + 3. Copier le +5 de l'autre droite ou inverser la pente donne une droite qui ne passe pas par (1, 1).",
  ],
  "quadratics:a2": [
    "Factorise : (x − 2)(x − 5) = 0. Chaque facteur peut être nul : x = 2 ou x = 5.",
    "Cherche deux nombres dont le produit est 10 et la somme −7 : −2 et −5. Alors (x − 2)(x − 5) = 0 et x = 2 ou x = 5. Donner −2 et −5 confond les facteurs avec les racines ; donner 7 et 10 utilise les coefficients tels quels.",
  ],
  "quadratics:a3": [
    "Le discriminant vaut b² − 4ac = (−4)² − 4 × 1 × 5 = 16 − 20 = −4. Négatif, donc il n'y a pas de racine réelle.",
    "Remplace a = 1, b = −4 et c = 5 : 16 − 20 = −4. Un discriminant négatif signifie qu'il n'y a pas de solution réelle, car on ne peut pas prendre la racine carrée d'un nombre négatif. Dire deux racines confond le signe du discriminant.",
  ],
  "surds:a1": [
    "98 = 49 × 2 et √49 = 7, donc √98 = 7√2.",
    "Cherche le plus grand facteur carré : 98 = 49 × 2, donc √98 = √49 × √2 = 7√2. Laisser √49 non simplifié est incomplet ; 98 n'est pas un carré parfait.",
  ],
  "surds:a3": [
    "Multiplie en haut et en bas par √5 : (10√5)/(√5 × √5) = 10√5/5 = 2√5.",
    "Pour enlever la racine du dénominateur, multiplie numérateur et dénominateur par √5 : 10√5/5 = 2√5. Élever 10 au carré ou laisser la racine en bas ne rationalise pas l'expression.",
  ],
  "completing-square:a1": [
    "Divise le coefficient 12 par 2 pour obtenir 6, puis élève 6 au carré : 36.",
    "Le nombre qui complète le carré est la moitié du coefficient de x, élevée au carré : (12 ÷ 2)² = 6² = 36. Élever 12 au carré (144) ou prendre 6 oublie la dernière étape.",
  ],
  "completing-square:a2": [
    "Complète le carré : (x − 5)² − 25 + 27 = (x − 5)² + 2. Le minimum est 2.",
    "Prends la moitié de −10 (−5), élève au carré (25) et ajuste : (x − 5)² − 25 + 27 = (x − 5)² + 2. Le minimum est la constante qui reste après le carré, 2 ; répondre 27 ou −25 revient à lire un nombre avant d'avoir complété le carré.",
  ],
};
