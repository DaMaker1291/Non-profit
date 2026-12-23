/** Round-14 Portuguese item feedback, batch 1: number, fractions, algebra and graphs. */
export type PortugueseFeedbackPair = [correct: string, incorrect: string];

export const PT_ASSESSMENT_FEEDBACK_1: Record<string, PortugueseFeedbackPair> = {
  "place-value:a1": [
    "3 040 tem o 3 nos milhares, o 4 nas dezenas e um 0 nas centenas, por isso escreve-se 3040.",
    "O 4 está na casa das dezenas, não das centenas: há um zero entre o 3 e o 4. Se o esqueceres e escreveres 340, o 4 passa para as centenas e o número muda.",
  ],
  "multiplication:a1": [
    "36 × 17 = 36 × 10 + 36 × 7 = 360 + 252 = 612.",
    "Ao multiplicar pelo algarismo das dezenas, o 1 de 17 vale 10: 36 × 10 = 360, não 36. Soma 360 + 252 = 612. Se escreveres 36 na coluna das unidades, obténs 288.",
  ],
  "multiplication:a4": [
    "43 = 40 + 3, por isso 27 × 40 = 1 080 e 27 × 3 = 81. Total: 1 161.",
    "O 4 de 43 vale 40, não 4. Faz 27 × 40 = 1 080 e 27 × 3 = 81; se só somares 27 × 4 = 108, obténs 189, demasiado pequeno.",
  ],
  "negatives:a1": [
    "A partir de −6, avança 9 lugares para a direita: −6 + 9 = 3.",
    "Não somes os valores sem olhar ao sinal: 6 e 9 têm sinais contrários. Faz 9 − 6 = 3 e mantém o sinal do maior, que é positivo. 6 + 9 = 15 trata −6 como se fosse +6.",
  ],
  "negatives:a6": [
    "Na reta numérica, −9 fica à esquerda de −4 e ambos à esquerda de 0: −9, −4, 0, 2.",
    "Nos negativos a ordem inverte-se: −9 é menor que −4 embora 9 seja maior que 4. Escrever −4, −9, 0, 2 olha ao tamanho do número e não à posição. Os negativos vêm primeiro, do mais afastado de zero ao mais próximo.",
  ],
  "fractions:a4": [
    "Multiplica o numerador e o denominador por 4: (2 × 4)/(3 × 4) = 8/12.",
    "Para passar de 3 a 12 multiplicas o denominador por 4, por isso tens de multiplicar também o numerador por 4: 2 × 4 = 8. Somar 4 a cada parte (6/7) muda o valor; multiplicar só o denominador também não dá uma fração equivalente.",
  ],
  "fraction-ops:a1": [
    "Denominador comum 10: 2/5 = 4/10 e 1/2 = 5/10. Logo 4/10 + 5/10 = 9/10.",
    "Somar numeradores e denominadores (2/5 + 1/2 = 3/7) é o erro típico: as partes não têm o mesmo tamanho. Põe no denominador 10, converte em 4/10 e 5/10 e soma só os numeradores: 9/10.",
  ],
  "fraction-ops:a3": [
    "Converte em frações impróprias: 21/5 e 11/4. Com denominador 20: 84/20 − 55/20 = 29/20 = 1 9/20.",
    "Passa cada número misto a fração imprópria (21/5 e 11/4) antes de subtrair; se subtraíres partes e inteiros em separado, 1/5 − 3/4 fica negativo e perde-se o empréstimo. Com denominador 20: 84/20 − 55/20 = 29/20, que volta a 1 9/20.",
  ],
  "factors-primes:a1": [
    "36 = 2 × 18 = 2 × 2 × 9 = 2 × 2 × 3 × 3. Os quatro fatores são primos e o produto é 36.",
    "O produto só pode ter fatores primos: se sobrar um 4, um 6 ou um 9, esse fator é composto e tens de continuar. 36 = 2 × 2 × 3 × 3; parar em 2 × 2 × 9 está incompleto.",
  ],
  "factors-primes:a2": [
    "36 = 2 × 2 × 3 × 3 = 2² × 3².",
    "Agrupa as repetições com expoentes: dois 2 escrevem-se 2² e dois 3 escrevem-se 3². Escrever 2×2×3×3 não usa a forma de potência pedida; 6² também não serve, porque a base tem de ser prima.",
  ],
  "factors-primes:a4": [
    "Os divisores de 9 são 1, 3 e 9; os de 12 são 1, 2, 3, 4, 6 e 12. Os comuns são 1 e 3.",
    "Um divisor comum tem de dividir 9 e 12 ao mesmo tempo. 9 divide 9 mas não 12, e 2 divide 12 mas não 9, por isso não entram. Ficam 1 e 3.",
  ],
  "decimals:a1": [
    "Multiplica os algarismos: 3 × 2 = 6. Cada fator tem uma casa decimal, por isso o resultado tem duas: 0,06.",
    "O produto de 0,3 por 0,2 é menor do que cada fator: 3 × 2 = 6 com duas casas decimais dá 0,06. Escrever 0,6 ou 6 coloca mal a vírgula; somam-se as casas decimais dos dois fatores.",
  ],
  "percentages:a1": [
    "18% de 50 = 0,18 × 50 = 9. (Ou: 10% é 5 e 8% é 4; 5 + 4 = 9.)",
    "A percentagem é uma parte de 50, não uma quantidade que se soma: 18% de 50 é 9, não 68. Multiplica 50 por 0,18 ou soma 10% (5) e 8% (4); o resultado é menor que 50.",
  ],
  "percentages:a4": [
    "£68 é 85% do preço original, porque se descontou 15%. Preço original = 68 ÷ 0,85 = £80. Verificação: 80 × 0,85 = 68.",
    "O preço com desconto não é 100%: é 85% do original. Somar 15% de £68 (£10,20) dá £78,20, demasiado pouco, porque o desconto foi calculado sobre £80. Divide 68 por 0,85 para obter £80.",
  ],
  "order-ops:a1": [
    "A divisão vem antes da soma: 6 ÷ 2 = 3, e 4 + 3 = 7.",
    "O resultado 5 vem de somar 4 + 6 primeiro: a divisão tem prioridade sobre a soma. Faz primeiro 6 ÷ 2 = 3 e depois 4 + 3 = 7.",
  ],
  "order-ops:a3": [
    "Primeiro a potência: 2² = 4. Depois a multiplicação: 3 × 4 = 12. Por fim a soma: 5 + 12 = 17.",
    "Eleva ao quadrado só o 2, não o 3: 2² = 4. Se somares antes de multiplicar ou fizeres 3², obténs outro número. A ordem é potência, multiplicação e soma: 5 + 12 = 17.",
  ],
  "indices-intro:a2": [
    "Multiplica os coeficientes (4 × 3 = 12) e soma os expoentes da mesma base (2 + 5 = 7): 12x⁷.",
    "Num produto, as potências da mesma base somam-se: x² × x⁵ = x⁷, não x¹⁰. Além disso, os coeficientes multiplicam-se (4 × 3 = 12), não se somam. O resultado é 12x⁷.",
  ],
  "indices-intro:a3": [
    "27^(2/3) significa raiz cúbica e depois quadrado: 27^(1/3) = 3 e 3² = 9.",
    "O denominador 3 é a raiz cúbica e o numerador 2 é o quadrado: primeiro 27^(1/3) = 3 e depois 3² = 9. Multiplicar 27 por 2/3 ou calcular 27² = 729 não aplica a definição do expoente fracionário.",
  ],
  "algebra-expressions:a2": [
    "Agrupa por famílias: 8x − 3x = 5x e 5 + 2 = 7. Resultado: 5x + 7.",
    "Os termos com x ficam juntos e os números também: 8x − 3x = 5x e 5 + 2 = 7. Escrever 11x + 7 soma 8 e 3 em vez de subtrair; 5x + 5 + 2 está por simplificar.",
  ],
  "algebra-expressions:a3": [
    "Multiplica o 4 por cada termo: 4 × 2x = 8x e 4 × (−3) = −12. Resultado: 8x − 12.",
    "O 4 multiplica os dois termos: 4 × 2x = 8x e 4 × (−3) = −12. Escrever 8x − 3 esquece multiplicar o −3; 8x + 12 perde o sinal negativo.",
  ],
  "algebra-expand:a1": [
    "Multiplica todos os termos: x² − 3x + 7x − 21 = x² + 4x − 21.",
    "Multiplica cada termo do primeiro parêntese por cada termo do segundo: x² − 3x + 7x − 21. Os termos cruzados dão +4x. x² − 21 esquece os termos com x; x² + 21 tem o sinal errado em 7 × (−3).",
  ],
  "algebra-expand:a3": [
    "25x² − 49 é uma diferença de quadrados: (5x)² − 7² = (5x + 7)(5x − 7).",
    "Os dois termos são quadrados: (5x)² e 7². Uma diferença de quadrados fatoriza-se em soma por diferença: (5x + 7)(5x − 7). (5x − 7)² não serve porque ao desenvolvê-lo aparece −70x.",
  ],
  "linear-equations:a2": [
    "Soma 5 aos dois lados: 6x = 30. Divide por 6: x = 5.",
    "Para anular o −5, soma 5 aos dois lados: 6x = 30. Se subtraíres 5, obténs 6x = 20 e x ≈ 3,33. Depois divide por 6: x = 5.",
  ],
  "linear-equations:a3": [
    "Subtrai 2x aos dois lados: 2x + 7 = 19. Subtrai 7: 2x = 12. Divide por 2: x = 6.",
    "Junta os x num lado: 4x − 2x = 2x, e os números no outro: 19 − 7 = 12. Então 2x = 12 e x = 6. Se trocares os termos de lado sem mudar o sinal, obténs 6x = 26 ou x = 1,5.",
  ],
  "coordinates:a2": [
    "Primeiro o deslocamento horizontal (3) e depois o vertical (4 para baixo = −4): (3, −4).",
    "As coordenadas dão primeiro o horizontal e depois o vertical: 3 para a direita é x = 3, 4 para baixo é y = −4. Escrever (−4, 3) troca os eixos; (3, 4) esquece o sinal de baixo.",
  ],
  "coordinates:a3": [
    "A reta x = −2 é vertical e o eixo x tem y = 0, por isso o cruzamento é (−2, 0).",
    "A reta x = −2 cruza o eixo x onde y = 0: o ponto é (−2, 0). Pôr o 0 primeiro, (0, −2), procura o cruzamento com o eixo y.",
  ],
  "straight-lines:a1": [
    "Declive = variação em y ÷ variação em x = (12 − 4) ÷ (3 − (−1)) = 8 ÷ 4 = 2.",
    "Subtrai pela mesma ordem: Δy = 12 − 4 = 8 e Δx = 3 − (−1) = 4, por isso o declive é 8 ÷ 4 = 2. Dividir ao contrário dá 0,5; esquecer o duplo sinal de 3 − (−1) erra o denominador.",
  ],
  "straight-lines:a3": [
    "Retas paralelas têm o mesmo declive, −2. Substitui (1, 1): 1 = −2(1) + c, logo c = 3 e y = −2x + 3.",
    "Paralela significa o mesmo declive −2. Com (1, 1): 1 = −2 + c, logo c = 3, e a equação é y = −2x + 3. Copiar o +5 da outra reta ou inverter o declive dá uma reta que não passa por (1, 1).",
  ],
  "quadratics:a2": [
    "Fatoriza: (x − 2)(x − 5) = 0. Cada fator pode ser zero: x = 2 ou x = 5.",
    "Procura dois números cujo produto é 10 e a soma é −7: −2 e −5. Assim (x − 2)(x − 5) = 0 e as soluções são x = 2 ou x = 5. Dar −2 e −5 confunde os fatores com as raízes; dar 7 e 10 usa os coeficientes diretamente.",
  ],
  "quadratics:a3": [
    "O discriminante é b² − 4ac = (−4)² − 4 × 1 × 5 = 16 − 20 = −4. Sendo negativo, não há raízes reais.",
    "Substitui a = 1, b = −4 e c = 5: 16 − 20 = −4. Um discriminante negativo significa que não há soluções reais, porque não se pode tirar a raiz quadrada de um número negativo. Dizer duas raízes confunde o sinal do discriminante.",
  ],
  "surds:a1": [
    "98 = 49 × 2 e √49 = 7, por isso √98 = 7√2.",
    "Procura o maior fator quadrado: 98 = 49 × 2, logo √98 = √49 × √2 = 7√2. Deixar √49 por simplificar está incompleto; 98 não é um quadrado perfeito.",
  ],
  "surds:a3": [
    "Multiplica em cima e em baixo por √5: (10√5)/(√5 × √5) = 10√5/5 = 2√5.",
    "Para tirar a raiz do denominador, multiplica numerador e denominador por √5: 10√5/5 = 2√5. Elevar 10 ao quadrado ou deixar a raiz em baixo não racionaliza a expressão.",
  ],
  "completing-square:a1": [
    "Divide o coeficiente 12 por 2 para obter 6 e eleva 6 ao quadrado: 36.",
    "O número que completa o quadrado é metade do coeficiente de x, elevada ao quadrado: (12 ÷ 2)² = 6² = 36. Elevar 12 ao quadrado (144) ou usar 6 sem o elevar esquece o último passo.",
  ],
  "completing-square:a2": [
    "Completa o quadrado: (x − 5)² − 25 + 27 = (x − 5)² + 2. O mínimo é 2.",
    "Toma metade de −10 (−5), eleva ao quadrado (25) e ajusta: (x − 5)² − 25 + 27 = (x − 5)² + 2. O mínimo é a constante que fica depois do quadrado, 2; responder 27 ou −25 lê um número antes de completar o quadrado.",
  ],
};
