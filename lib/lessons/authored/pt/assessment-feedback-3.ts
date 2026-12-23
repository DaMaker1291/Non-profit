import type { PortugueseFeedbackPair } from "./assessment-feedback-1";

/** Round-14 Portuguese item feedback, batch 3: proportion, rounding, algebra, functions, trigonometry and ecology. */
export const PT_ASSESSMENT_FEEDBACK_3: Record<string, PortugueseFeedbackPair> = {
  "proportion:a1": [
    "Em proporcionalidade direta a razão é constante: k = 18 ÷ 6 = 3. Para x = 10, y = 3 × 10 = 30.",
    "Encontra o multiplicador com o par dado: 18 ÷ 6 = 3. Então y = 3x, e para x = 10, y = 30. Somar a diferença (10 − 6 = 4) a 18 dá 22, o que supõe uma soma fixa em vez de uma razão fixa.",
  ],
  "proportion:a3": [
    "Em proporcionalidade inversa o produto é constante: k = 3 × 4 = 12. Para x = 6, y = 12 ÷ 6 = 2.",
    "Em proporcionalidade inversa x × y não muda: 3 × 4 = 12, por isso para x = 6, y = 12 ÷ 6 = 2. Tratar como proporcionalidade direta e duplicar y até 8 esquece que, quando x aumenta, y tem de diminuir.",
  ],
  "rounding:a1": [
    "Com duas casas decimais, 0,649 arredonda para cima porque a terceira casa é 9: 0,65.",
    "A terceira casa decimal é 9, maior que 5, por isso as centésimas sobem: 0,65. Escrever 0,6 deixa só uma casa; 0,64 lê mal a terceira; 0,650 tem três casas.",
  ],
  "standard-form:a1": [
    "Desloca a vírgula sete casas para obter 8,2: 0,00000082 = 8,2 × 10⁻⁷.",
    "O primeiro algarismo significativo é 8,2 e a vírgula desloca-se 7 casas, por isso o expoente é −7. Um expoente positivo indicaria um número grande; contar 8 casas dá a potência errada.",
  ],
  "standard-form:a3": [
    "Multiplica os coeficientes (2,4 × 5 = 12) e soma os expoentes (10³ × 10⁴ = 10⁷). Depois 12 × 10⁷ = 1,2 × 10⁸.",
    "Multiplica os números (12) e soma as potências (10⁷). Como o coeficiente tem de estar entre 1 e 10, reescreve 12 × 10⁷ como 1,2 × 10⁸. Deixar 12 × 10⁷ não é notação científica; multiplicar os expoentes em vez de os somar dá 10¹².",
  ],
  "inequalities:a1": [
    "Divide os dois membros por −5 e inverte o sinal: −5x ≥ 20 passa a x ≤ −4.",
    "Ao dividir uma desigualdade por um número negativo, o sinal inverte-se: −5x ≥ 20 dá x ≤ −4. Manter ≥ dá x ≥ −4, mas testa x = −5: 25 ≥ 20 é verdade, por isso a solução inclui os números menores que −4.",
  ],
  "inequalities:a3": [
    "Resolve a cadeia: subtrai 3 (−4 ≤ 2x < 6), divide por 2 (−2 ≤ x < 3). Os inteiros −2, −1, 0, 1 e 2 dão 5 valores.",
    "Trabalha nas três partes: −1 − 3 = −4 e 9 − 3 = 6, logo −4 ≤ 2x < 6 e depois −2 ≤ x < 3. Conta os inteiros de −2 até 3, sem o incluir: 5 valores. Incluir o 3 ou começar em −1 dá uma contagem errada.",
  ],
  "simultaneous:a1": [
    "Soma as equações: y e −y anulam-se e fica 2x = 14, logo x = 7. Em x + y = 12, y = 5. Verificação: 7 + 5 = 12 e 7 − 5 = 2.",
    "Somar elimina o y porque +y e −y se cancelam: 2x = 14 e x = 7. Substituindo, y = 5. Subtrair elimina o x (2y = 10, y = 5) e ainda é preciso substituir; erros de sinal ao eliminar são a falha comum.",
  ],
  "simultaneous:a3": [
    "Substitui y por x + 2 em 2x + y = 11: 3x + 2 = 11, logo 3x = 9, x = 3 e y = 5.",
    "Troca o y por x + 2 na segunda equação: 2x + x + 2 = 11, por isso 3x = 9 e x = 3. Depois y = 3 + 2 = 5. Substituir na equação errada ou esquecer o 2 dá outro x.",
  ],
  "sequences:a1": [
    "Substitui n por 12 em 5n − 2: 5 × 12 − 2 = 60 − 2 = 58.",
    "O 12.º termo usa n = 12, não n = 10: 5 × 12 − 2 = 58. Fazer 5 × 10 − 2 dá 48, que é o 10.º termo.",
  ],
  "sequences:a3": [
    "Cada termo é metade do anterior: razão 1/2, por isso 10 × 1/2 = 5.",
    "A sequência é geométrica de razão 1/2, não aritmética: 80 → 40 → 20 → 10 divide-se por 2 de cada vez, por isso o termo seguinte é 10 ÷ 2 = 5, não 0 (que viria de tirar 10).",
  ],
  "sim-equations-quad:a1": [
    "Substitui y por x + 6: x² − x − 6 = 0, ou (x − 3)(x + 2) = 0. x = 3 ou −2; a reta dá y = 9 e 4: (3, 9) e (−2, 4).",
    "Num ponto de interseção as duas expressões dão o mesmo y: x + 6 = x², logo x² − x − 6 = 0. Fatoriza em (x − 3)(x + 2) para x = 3 e −2, e depois usa y = x + 6. Esquecer de associar cada x ao seu y da reta é o erro típico.",
  ],
  "sim-equations-quad:a3": [
    "Os y obtêm-se na reta y = x + 1: x = 1 dá y = 2 e x = 4 dá y = 5, logo (1, 2) e (4, 5).",
    "O aluno copiou o x para o y. Substitui cada x em y = x + 1: 1 + 1 = 2 e 4 + 1 = 5, dando (1, 2) e (4, 5). Confirma também os pontos na curva; (1, 1) não está na reta.",
  ],
  "functions:a1": [
    "Substitui o x por cada valor: f(3) = 4 × 3 − 1 = 11 e f(−1) = 4 × (−1) − 1 = −5.",
    "Troca o x pelo valor pedido: 4 × 3 − 1 = 11 e 4 × (−1) − 1 = −5. Esquecer que 4 × (−1) é negativo ou elevar a entrada ao quadrado dá um valor errado para f(−1).",
  ],
  "functions:a3": [
    "(a) O denominador não pode ser zero, por isso x ≠ 5. (b) A raiz exige uma expressão não negativa: x + 3 ≥ 0, ou seja, x ≥ −3.",
    "Em (a), resolve x − 5 = 0 para achar o valor excluído x = 5. Em (b), o que está dentro da raiz tem de ser pelo menos zero: x + 3 ≥ 0, logo x ≥ −3. Escrever x ≤ −3 inverte a desigualdade; ignorar a restrição deixa o domínio incompleto.",
  ],
  "trig-ratios:a1": [
    "Com hipotenusa 20 cm: oposto = 20 × sen 28° ≈ 9,39 cm e adjacente = 20 × cos 28° ≈ 17,66 cm.",
    "Usa SOH e CAH com a hipotenusa: oposto = 20 sen 28° ≈ 9,39 cm e adjacente = 20 cos 28° ≈ 17,66 cm. Trocar seno e cosseno ou usar a tangente sem a hipotenusa dá lados errados; aqui o oposto é o lado mais curto.",
  ],
  "trig-ratios:a3": [
    "tan θ = oposto ÷ adjacente = 9/40 = 0,225. Para o ângulo, usa a tangente inversa em graus: θ ≈ 12,68°.",
    "TOA dá tan θ = 9/40 = 0,225. A tangente inversa (tan⁻¹) em modo graus transforma esse número em ângulo: θ ≈ 12,68°. Dividir 40 por 9 dá 79,7° e esquecer a inversa deixa 0,225, que não é um ângulo.",
  ],
  "trig-identity:a1": [
    "cos²θ = 1 − sen²θ = 1 − 49/625 = 576/625, por isso cos θ = 24/25 (positivo porque θ é agudo). Depois tan θ = sen θ ÷ cos θ = (7/25) ÷ (24/25) = 7/24.",
    "Usa sen²θ + cos²θ = 1: cos²θ = 1 − 49/625 = 576/625, logo cos θ = 24/25 para um ângulo agudo. Depois tan θ = sen θ ÷ cos θ = 7/24. Um cosseno negativo ou tan θ = 24/7 vem do quadrante errado ou de dividir cosseno por seno.",
  ],
  "trig-identity:a3": [
    "O ângulo de referência é 60°. O cosseno é negativo no segundo e terceiro quadrantes: θ = 180° − 60° = 120° ou θ = 180° + 60° = 240°.",
    "Acha o ângulo de referência com cos 60° = 1/2. O cosseno é negativo no segundo e terceiro quadrantes, por isso θ = 180° − 60° = 120° e θ = 180° + 60° = 240°. Dar só 60° ou 300° usa o sinal errado; dar só 120° esquece a segunda solução.",
  ],
  "circle-theorems:a1": [
    "O ângulo ao centro é o dobro do ângulo na circunferência do mesmo arco: 146° = 2 × ∠ACB, logo ∠ACB = 73°.",
    "∠AOB (centro) = 2 × ∠ACB (circunferência), por isso divide 146° por 2 para obter 73°. Duplicar para 292° aplica o teorema ao contrário; o ângulo na circunferência é o menor.",
  ],
  "circle-theorems:a3": [
    "Os ângulos opostos de um quadrilátero inscrito somam 180°: 4x + 2x + 30 = 180, logo 6x = 150 e x = 25. Os ângulos são 4 × 25 = 100° e 2 × 25 + 30 = 80°.",
    "Os ângulos opostos de um quadrilátero inscrito somam 180: 4x + (2x + 30) = 180. Resolve 6x = 150, x = 25, e substitui: 100° e 80°, que somam 180°. Igualar a soma a 360 ou esquecer o +30 dá um x errado.",
  ],
  "biodiversity:a2": [
    "Divide a contagem pela área do quadrado: 18 ÷ 0,25 = 72 margaridas por metro quadrado.",
    "O quadrado de amostragem cobre 0,25 m², por isso divide a contagem por essa área: 18 ÷ 0,25 = 72 por m². Multiplicar 18 por 0,25 dá 4,5, menor que as 18 flores contadas, o que não pode ser a densidade.",
  ],
  "biodiversity:a3": [
    "Os dois bosques têm a mesma riqueza (seis espécies). O bosque X é mais diverso porque os indivíduos estão distribuídos de forma mais uniforme; o bosque Y é dominado por uma espécie.",
    "A riqueza é igual (seis espécies cada), por isso a resposta depende da equitabilidade. O bosque X tem números semelhantes de cada espécie, logo é mais diverso; o bosque Y é dominado por uma espécie. Escolher Y ou citar a riqueza é um raciocínio errado.",
  ],
};
