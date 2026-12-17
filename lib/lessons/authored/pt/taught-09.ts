import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const PORTUGUESE_TAUGHT_09: Record<string, TaughtLesson> = {
  surds: {
    hook:
      "Um quadrado tem área de 2 metros quadrados. Seu lado mede √2 metro. Por que é melhor guardar √2 do que 1,414 no meio de um cálculo?",
    why:
      "Os radicais conservam valores exatos quando um cálculo desfaz um quadrado. Podemos simplificá-los, somá-los, multiplicá-los e racionalizar denominadores com a regra do produto e a diferença de dois quadrados, e arredondar só uma vez no final.",
    sections: [
      {
        heading: "Uma raiz exata é um número, não um decimal",
        paragraphs: [
          "A raiz quadrada de um número é o valor que, elevado ao quadrado, dá esse número: √9 = 3 porque 3² = 9. A raiz quadrada de 2 é o número positivo cujo quadrado é 2. Nenhuma fração ao quadrado dá exatamente 2, então √2 é irracional e seu decimal nunca termina nem se repete. Uma raiz deixada na forma de raiz é chamada de radical: ela conserva o valor exato, enquanto 1,414 é apenas uma aproximação com três casas decimais.",
          "Um lado de √2 metro dá uma área de exatamente 2 metros quadrados, mas arredondar para 1,414 dá 1,999396 e um erro que cresce quando multiplicamos comprimentos. Um radical pode ser simplificado sem ser aproximado: 72 = 36 × 2 e √36 = 6, logo √72 = 6√2. O valor não mudou; só mudou a forma de escrever.",
        ],
        keyTerms: ["radical", "irracional", "raiz quadrada"],
        question: "Qual afirmação sobre √2 é verdadeira?",
        choices: [
          c(
            "É irracional, então nenhuma fração é igual a ele exatamente.",
            true,
            "Nenhuma fração ao quadrado dá 2, então √2 é irracional e seu decimal nunca termina nem se repete.",
          ),
          c(
            "É exatamente 1,414.",
            false,
            "1,414 é uma aproximação arredondada. Elevar 1,414 ao quadrado dá 1,999396, não exatamente 2.",
          ),
          c(
            "É racional porque seu decimal se repete.",
            false,
            "O decimal de √2 nunca se repete e nunca termina; por isso √2 é irracional.",
          ),
          c(
            "Não é um número.",
            false,
            "√2 é o número positivo cujo quadrado é 2, aproximadamente 1,414. É um número real; só não é uma fração.",
          ),
        ],
        why:
          "Nenhuma fração ao quadrado dá exatamente 2, então √2 é irracional e seu decimal nunca termina nem se repete; 1,414 é apenas uma aproximação.",
        rule:
          "Um radical é uma raiz exata deixada na forma de raiz, como √2; seu decimal é apenas uma aproximação porque nunca termina nem se repete.",
        formula: {
          notation:
            "lado √2 m: área = (√2)² = 2 m²\nlado 1,414 m: área = 1,414² = 1,999396 m²\n√72 = √(36 × 2) = 6√2",
          meaning:
            "Um radical nomeia o número exato, enquanto um decimal o arredonda. Simplificar uma raiz muda a forma, não o valor.",
          example:
            "Arredondar √2 para 1,414 deixa a área do quadrado um pouco menor. Manter 6√2 em vez de √72 conserva o valor exato usando uma raiz menor.",
        },
        quickGo: q("Qual destes é um radical?", [
          c(
            "√7",
            true,
            "7 não tem fator quadrado e nenhuma fração ao quadrado dá 7, então √7 é irracional e permanece como radical.",
          ),
          c("√9", false, "√9 = 3 exatamente, então é um número inteiro, não um radical."),
          c("√16", false, "√16 = 4 exatamente, então é um número inteiro, não um radical."),
          c("√25", false, "√25 = 5 exatamente, então é um número inteiro, não um radical."),
        ]),
      },
      {
        heading: "A regra do produto retira um fator quadrado",
        paragraphs: [
          "A regra do produto diz que √(a × b) = √a × √b para a e b maiores ou iguais a zero. Ela é verdadeira porque elevar o lado direito ao quadrado dá √a × √b × √a × √b = a × b, e os dois lados não são negativos. Um quadrado perfeito é um número inteiro multiplicado por ele mesmo, e o maior fator quadrado dá a forma mais simples: √72 = √36 × √2 = 6√2. Usar 9 × 8 dá 3√8, que está correto, mas incompleto, porque 8 ainda contém o quadrado 4.",
          "A regra também funciona ao contrário para multiplicar: √3 × √12 = √36 = 6, e √5 × √5 = 5. Um número na frente é chamado de coeficiente e multiplica separadamente: 2√3 × 4√5 = 8√15, multiplicando os coeficientes entre si e os números dentro das raízes entre si.",
        ],
        keyTerms: ["regra do produto", "quadrado perfeito", "fator"],
        question: "Simplifique √72.",
        choices: [
          c("6√2", true, "O maior fator quadrado de 72 é 36: √72 = √36 × √2 = 6√2."),
          c(
            "3√8",
            false,
            "Está correto, mas não está totalmente simplificado, porque 8 ainda contém o quadrado 4. Isso vira 6√2.",
          ),
          c("36√2", false, "√36 é 6, não 36. A simplificação correta é 6√2."),
          c(
            "8√3",
            false,
            "72 não é 64 × 3, então 8√3 não é equivalente. Use 36 × 2 para obter 6√2.",
          ),
        ],
        why: "Escreva 72 como 36 × 2, tire a raiz de cada fator e chegue a 6√2.",
        rule:
          "√(a × b) = √a × √b para a e b não negativos; para simplificar uma raiz, retire o maior fator quadrado.",
        formula: {
          notation:
            "√(a × b) = √a × √b   (a, b ≥ 0)\n√72 = √36 × √2 = 6√2\n√3 × √12 = √36 = 6\n2√3 × 4√5 = 8√15",
          meaning:
            "Um fator quadrado pode sair da raiz como sua raiz inteira. Os coeficientes se multiplicam separadamente dos números dentro das raízes.",
          example:
            "O fator 36 é um quadrado perfeito com raiz 6, deixando 2 sob a raiz. A verificação é que 2 não tem fator quadrado maior que 1.",
        },
        quickGo: q("Simplifique √50.", [
          c("5√2", true, "O maior fator quadrado de 50 é 25: √50 = √25 × √2 = 5√2."),
          c(
            "2√5",
            false,
            "Isso troca a raiz e o coeficiente. √50 = √25 × √2 = 5√2, e 2√5 vale aproximadamente 4,47.",
          ),
          c("25√2", false, "√25 é 5, não 25. A simplificação correta é 5√2."),
          c("10√2", false, "10√2 ao quadrado dá 200, não 50. Use √25 × √2 = 5√2."),
        ]),
      },
      {
        heading: "Só radicais semelhantes podem ser somados",
        paragraphs: [
          "A adição funciona como juntar termos semelhantes: 3√2 + 4√2 = 7√2, porque há sete cópias de √2. Mas √2 + √3 não é √5: em decimais, √2 + √3 ≈ 3,146, enquanto √5 ≈ 2,236. Radicais que têm o mesmo número sob a raiz depois de simplificar são chamados de radicais semelhantes.",
          "Simplifique cada raiz primeiro, porque radicais iguais podem ficar escondidos: √18 = 3√2 e √8 = 2√2, logo √18 + √8 = 5√2. Se as partes sob as raízes coincidirem, reúna os coeficientes; se não coincidirem, deixe a soma exata como está.",
        ],
        keyTerms: ["radicais semelhantes", "coeficiente", "simplificar"],
        question: "Simplifique √18 + √8.",
        choices: [
          c("5√2", true, "√18 = 3√2 e √8 = 2√2, então a soma é 5√2."),
          c(
            "√26",
            false,
            "Não se podem somar os números sob as raízes. Simplifique primeiro: 3√2 + 2√2 = 5√2.",
          ),
          c(
            "5√10",
            false,
            "Isso multiplica os números sob as raízes em vez de manter √2. A soma é 5√2.",
          ),
          c(
            "6√2",
            false,
            "Simplifique cada raiz primeiro: √18 = 3√2 e √8 = 2√2. Depois 3 + 2 = 5, dando 5√2.",
          ),
        ],
        why: "Simplifique para 3√2 + 2√2 e reúna os coeficientes para obter 5√2.",
        rule:
          "Some ou subtraia radicais apenas quando eles forem semelhantes: simplifique cada raiz primeiro e depois reúna os coeficientes das raízes iguais.",
        formula: {
          notation:
            "3√2 + 4√2 = 7√2\n√2 + √3 fica como √2 + √3\n√18 + √8 = √(9×2) + √(4×2) = 3√2 + 2√2 = 5√2\nverificação: √18 ≈ 4,243, √8 ≈ 2,828, soma ≈ 7,071 = 5√2",
          meaning:
            "Radicais funcionam como termos algébricos: raízes iguais são termos semelhantes cujos coeficientes se somam. Raízes diferentes não podem ser reunidas em uma só raiz.",
          example:
            "Como √18 ≈ 4,243 e √8 ≈ 2,828, a soma é cerca de 7,071, que coincide com 5√2. A verificação decimal confirma a forma simplificada.",
        },
        quickGo: q("Simplifique √75 + √12.", [
          c("7√3", true, "√75 = 5√3 e √12 = 2√3, então a soma é 7√3."),
          c(
            "√87",
            false,
            "Não se podem somar os números sob as raízes. Simplifique para 5√3 + 2√3 = 7√3.",
          ),
          c(
            "7√15",
            false,
            "Isso combina os números dentro das raízes de forma errada. Ambos simplificam para múltiplos de √3, dando 7√3.",
          ),
          c(
            "5√3",
            false,
            "Isso mantém apenas √75. √12 simplifica para 2√3, então 5√3 + 2√3 = 7√3.",
          ),
        ]),
      },
      {
        heading: "Racionalizar mantém o valor",
        paragraphs: [
          "Uma raiz no denominador de uma fração é permitida, mas essas frações são difíceis de comparar ou somar. Racionalizar um denominador é reescrevê-lo com um número inteiro embaixo, multiplicando o de cima e o de baixo pela mesma quantidade, o que é multiplicar por 1. Para 6/√3, multiplique os dois por √3 e obtenha 6√3/3 = 2√3.",
          "Um denominador com dois termos, como 3 + √2, precisa de seu conjugado: os mesmos dois termos com o sinal do meio trocado, 3 − √2. O produto deles é 9 − 2 = 7, porque os termos cruzados se cancelam pela diferença de dois quadrados, (a + b)(a − b) = a² − b². Multiplicando o de cima e o de baixo, 1/(3 + √2) = (3 − √2)/7; confira que o valor decimal não mudou.",
        ],
        keyTerms: ["racionalizar", "denominador", "conjugado"],
        question: "Racionalize o denominador de 1/(3 + √2).",
        choices: [
          c(
            "(3 − √2)/7",
            true,
            "Multiplique o de cima e o de baixo por 3 − √2. O denominador vira 9 − 2 = 7, restando (3 − √2)/7.",
          ),
          c(
            "(3 + √2)/7",
            false,
            "O numerador deve usar o conjugado 3 − √2, não 3 + √2. A resposta é (3 − √2)/7.",
          ),
          c(
            "(3 − √2)/9",
            false,
            "O denominador é (3 + √2)(3 − √2) = 9 − 2 = 7, não 9. A resposta é (3 − √2)/7.",
          ),
          c(
            "1/(3 − √2)",
            false,
            "Isso muda o valor sem multiplicar o de cima e o de baixo pelo mesmo conjugado. Racionalizando, obtém-se (3 − √2)/7.",
          ),
        ],
        why:
          "Multiplique o de cima e o de baixo por 3 − √2 para que o denominador vire 9 − 2 = 7.",
        rule:
          "Para racionalizar um denominador com dois termos, multiplique o numerador e o denominador pelo conjugado, que troca o sinal entre os termos.",
        formula: {
          notation:
            "6/√3 × √3/√3 = 6√3/3 = 2√3\n1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7\n(5 − √3)(5 + √3) = 25 − 3 = 22",
          meaning:
            "Multiplicar por uma fração igual a 1 muda a forma sem mudar o valor. O conjugado elimina a raiz de um denominador com dois termos.",
          example:
            "O denominador (3 + √2)(3 − √2) é uma diferença de dois quadrados, então os termos com raiz se cancelam e resta apenas 9 − 2 = 7. O valor decimal antes e depois é cerca de 0,2265.",
        },
        quickGo: q("Racionalize 8/√2.", [
          c("4√2", true, "Multiplique o de cima e o de baixo por √2: 8√2/2 = 4√2."),
          c(
            "8√2",
            false,
            "O denominador vira 2, então 8√2 deve ser dividido por 2 para dar 4√2.",
          ),
          c("4", false, "O numerador ainda contém √2. A resposta correta é 4√2, não 4."),
          c("2√2", false, "8 ÷ 2 = 4, então a resposta é 4√2, não 2√2."),
        ]),
      },
    ],
  },
  "completing-square": {
    hook:
      "Um pátio é um quadrado de x metros por x metros. Duas faixas iguais, com 3 metros de largura, correm por dois lados. Falta preencher o canto de 3 por 3. Por que esse canto é a peça que completa o quadrado?",
    why:
      "Completar o quadrado não é decorar uma lista de passos. Metade do coeficiente de x é a largura de cada faixa, e elevá-la ao quadrado dá o canto que falta. Escrever a forma completada revela o ponto de virada e resolve equações do 2.º grau.",
    sections: [
      {
        heading: "Um quadrado e duas faixas iguais deixam um canto faltando",
        paragraphs: [
          "x² + 6x não é um quadrado perfeito, porque não é um parêntese multiplicado por ele mesmo. O x² é um quadrado de lado x. O 6x são duas faixas iguais, cada uma com 3x, ao longo de dois lados. Dividir 6 em 3 + 3 dá a largura da faixa como metade do coeficiente de x. A forma é um quadrado mais duas faixas, com um canto quadrado faltando.",
          "O canto que falta mede 3 metros por 3 metros, com área 9. Somá-lo dá x² + 6x + 9, que é (x + 3)². Desenvolver o parêntese dá x² + 3x + 3x + 9, as mesmas quatro peças. Encontrar esse canto que falta é o que significa completar o quadrado. O coeficiente 6 foi dividido ao meio porque duas faixas iguais o formam, e elevar 3 ao quadrado dá o canto que falta.",
        ],
        keyTerms: ["quadrado perfeito", "completar o quadrado", "coeficiente"],
        question: "Que número completa o quadrado de x² + 6x?",
        choices: [
          c("9", true, "Metade de 6 é 3, e 3² = 9. Somar 9 dá (x + 3)²."),
          c(
            "6",
            false,
            "Seis é o coeficiente de x. O canto que falta é o quadrado da metade desse coeficiente, 3² = 9.",
          ),
          c(
            "3",
            false,
            "Três é a largura da faixa, metade de 6. O canto que falta tem área 3 × 3 = 9.",
          ),
          c(
            "36",
            false,
            "Isso eleva o coeficiente inteiro 6 ao quadrado. Divida ao meio primeiro e depois eleve ao quadrado: 3² = 9.",
          ),
        ],
        why:
          "O canto que falta tem lado igual à metade do coeficiente de x, então sua área é 3² = 9.",
        rule: "Para completar o quadrado de x² + bx, some o quadrado da metade de b.",
        formula: {
          notation:
            "x² + 6x\nmetade de 6 = 3\n(x + 3)² = x² + 6x + 9\ncanto que falta = 3² = 9\nx² + 10x + 25 = (x + 5)²",
          meaning:
            "As duas faixas iguais têm largura igual à metade do coeficiente de x. O canto é um quadrado dessa metade.",
          example:
            "x² + 10x precisa da metade de 10, que é 5, e depois 5² = 25, dando (x + 5)². x² − 8x precisa de (−4)² = 16, dando (x − 4)².",
        },
        quickGo: q("Que número completa o quadrado de x² + 14x?", [
          c("49", true, "Metade de 14 é 7, e 7² = 49, dando (x + 7)²."),
          c("14", false, "Quatorze é o coeficiente de x. Você precisa do quadrado da metade dele."),
          c("7", false, "Sete é a largura da faixa. O canto que falta tem área 7² = 49."),
          c(
            "196",
            false,
            "Isso eleva o coeficiente inteiro 14 ao quadrado. Divida ao meio primeiro e depois eleve ao quadrado: 7² = 49.",
          ),
        ]),
      },
      {
        heading: "Some o canto e depois tire-o de volta",
        paragraphs: [
          "Quando já existe uma constante, some o quadrado que completa e subtraia o mesmo valor na mesma expressão, para que o valor não mude. Para x² + 6x + 5, reescreva como (x² + 6x + 9) − 9 + 5. A constante é o número sem x, aqui 5. O 9 somado e o 9 subtraído se cancelam, deixando o valor igual para todo x.",
          "O quadrado completado é (x + 3)² − 4, porque −9 + 5 = −4. O sinal da metade acompanha o sinal do termo com x: x² − 6x usa (x − 3)² e subtrai 9. Você pode conferir ao desenvolver de volta: (x + 3)² − 4 = x² + 6x + 9 − 4 = x² + 6x + 5. Sempre desenvolva para conferir os sinais.",
        ],
        keyTerms: ["quadrado completado", "constante", "desenvolver"],
        question: "Escreva x² + 6x + 5 na forma de quadrado completado.",
        choices: [
          c(
            "(x + 3)² − 4",
            true,
            "Some e subtraia 9: (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4.",
          ),
          c(
            "(x + 3)² − 9",
            false,
            "Isso subtrai o 9, mas deixa de fora o +5 original. Junte também −9 + 5 = −4.",
          ),
          c(
            "(x + 3)² + 5",
            false,
            "Isso mantém o +5 sem subtrair o 9 somado. O valor ficaria grande demais.",
          ),
          c(
            "(x + 6)² − 31",
            false,
            "O parêntese usa o coeficiente inteiro 6 em vez da metade. Metade de 6 é 3.",
          ),
        ],
        why: "Some 9 dentro do quadrado e subtraia 9 fora, depois junte −9 + 5 = −4.",
        rule:
          "Complete o quadrado somando e subtraindo o canto; depois junte as constantes restantes.",
        formula: {
          notation:
            "x² + 6x + 5\n= (x² + 6x + 9) − 9 + 5\n= (x + 3)² − 4\nx² − 8x + 11 = (x − 4)² − 16 + 11 = (x − 4)² − 5",
          meaning:
            "Somar e subtrair o mesmo quadrado mantém a expressão igual à original. O sinal dentro do parêntese coincide com o sinal do termo com x.",
          example:
            "Para x² − 8x + 11, metade de −8 é −4, cujo quadrado é 16. A forma é (x − 4)² − 16 + 11 = (x − 4)² − 5.",
        },
        quickGo: q("Escreva x² + 10x + 7 na forma de quadrado completado.", [
          c(
            "(x + 5)² − 18",
            true,
            "Metade de 10 é 5 e 5² = 25. Depois 7 − 25 = −18, dando (x + 5)² − 18.",
          ),
          c(
            "(x + 5)² − 25",
            false,
            "Isso subtrai 25, mas abandona o +7 original. Junte 7 − 25 = −18.",
          ),
          c(
            "(x + 5)² + 7",
            false,
            "Isso mantém +7 e esquece de subtrair o 25 que completou o quadrado.",
          ),
          c("(x + 5)² − 7", false, "A constante externa é 7 − 25 = −18, não −7."),
        ]),
      },
      {
        heading: "O quadrado completado mostra o ponto de virada",
        paragraphs: [
          "Um quadrado nunca é negativo. Para y = (x + 3)² − 4, o menor valor de (x + 3)² é zero, alcançado em x = −3. Assim, a expressão inteira tem um mínimo de −4 nesse valor de x, o que dá o ponto de virada ou vértice (−3, −4). A reta vertical que passa pelo vértice é o eixo de simetria, aqui x = −3, e a curva se espelha de cada lado.",
          "Se o quadrado é subtraído, o ponto de virada é um máximo. Para y = 5 − (x − 2)², o quadrado é pelo menos zero e é retirado, então o maior valor é 5 quando x = 2. O sinal na frente do parêntese decide se é mínimo ou máximo, e o sinal dentro do parêntese dá a coordenada x do vértice com o sinal invertido.",
        ],
        keyTerms: ["ponto de virada", "vértice", "mínimo", "máximo", "eixo de simetria"],
        question: "Qual é o valor mínimo de y = (x + 3)² − 4?",
        choices: [
          c(
            "−4",
            true,
            "O quadrado é menor em x = −3, onde vale zero, então y atinge o mínimo de −4.",
          ),
          c(
            "3",
            false,
            "Três está ligado à coordenada x, não ao valor mínimo. A coordenada x é −3 e y é −4.",
          ),
          c(
            "−3",
            false,
            "−3 é a coordenada x onde o mínimo ocorre, não o valor mínimo em si.",
          ),
          c("4", false, "A constante é −4, então o mínimo é −4, não 4."),
        ],
        why: "O parêntese vale zero em x = −3, então o menor valor de y é −4.",
        rule:
          "Um quadrado completado (x + p)² + q tem vértice (−p, q), que é mínimo quando o quadrado é somado e máximo quando é subtraído.",
        formula: {
          notation:
            "y = (x + 3)² − 4\n(x + 3)² ≥ 0\nmínimo −4 em x = −3 → vértice (−3, −4)\neixo de simetria: x = −3\ny = 5 − (x − 2)² tem máximo 5 em x = 2",
          meaning:
            "O parêntese pode valer zero, mas nunca ser negativo. A constante depois do parêntese define o valor mínimo ou máximo.",
          example:
            "Para y = (x − 4)² − 5, o parêntese vale zero em x = 4, então o mínimo é −5 no vértice (4, −5).",
        },
        quickGo: q("Qual é o valor máximo de y = 7 − (x − 1)²?", [
          c(
            "7",
            true,
            "O quadrado vale zero em x = 1, e subtrair zero deixa o maior valor possível, 7.",
          ),
          c("1", false, "Um é a coordenada x onde o máximo ocorre, não o valor máximo."),
          c("−1", false, "Subtrair o quadrado nunca faz y passar de 7. O máximo é 7."),
          c("6", false, "Seis é o valor em x = 0, não o máximo. O quadrado vale zero em x = 1, dando 7."),
        ]),
      },
      {
        heading: "O mesmo movimento resolve equações",
        paragraphs: [
          "Completar o quadrado também resolve equações que não fatoram. Para x² + 4x + 1 = 0, escreva o lado esquerdo como (x + 2)² − 3 = 0, logo (x + 2)² = 3. Todo número positivo tem duas raízes quadradas, uma positiva e uma negativa, então x + 2 = √3 ou x + 2 = −√3. Isso dá x = −2 + √3 ou x = −2 − √3. Tomar apenas a raiz positiva perde uma solução.",
          "A fórmula resolutiva é este mesmo processo feito uma vez com letras a, b e c. Ela inclui ± porque uma equação quadrática tem duas raízes. A parte sob a raiz quadrada é o discriminante, que decide se há duas raízes reais distintas, uma raiz real repetida ou nenhuma raiz real. Uma raiz escrita com radical é uma resposta exata e pode ser deixada nessa forma.",
        ],
        keyTerms: ["raiz quadrada", "fórmula resolutiva", "raiz"],
        question: "Resolva x² + 4x + 1 = 0 completando o quadrado.",
        choices: [
          c(
            "x = −2 ± √3",
            true,
            "Completar o quadrado dá (x + 2)² = 3, então x + 2 = ±√3 e x = −2 ± √3.",
          ),
          c(
            "x = −2 ± 3",
            false,
            "O quadrado é igual a 3, então tire a raiz quadrada de 3, não 3 em si.",
          ),
          c(
            "x = 2 ± √3",
            false,
            "A coordenada x tem sinal oposto ao do parêntese: x + 2 = ±√3 dá x = −2 ± √3.",
          ),
          c(
            "x = −4 ± √3",
            false,
            "Metade de 4 é 2, então o parêntese é (x + 2)², não (x + 4)².",
          ),
        ],
        why:
          "Complete o quadrado, isole o quadrado e tire as raízes quadradas positiva e negativa.",
        rule:
          "Para resolver completando o quadrado, isole um quadrado, tire as duas raízes quadradas e simplifique cada raiz.",
        formula: {
          notation:
            "x² + 4x + 1 = 0\n(x + 2)² − 3 = 0\n(x + 2)² = 3\nx + 2 = ±√3\nx = −2 ± √3",
          meaning:
            "Passar a constante para o outro lado isola o quadrado perfeito. Tirar as duas raízes quadradas dá duas soluções, registradas pelo sinal ±.",
          example:
            "Para x² + 6x + 2 = 0, completar o quadrado dá (x + 3)² = 7, então x = −3 + √7 ou x = −3 − √7.",
        },
        quickGo: q("Resolva x² + 2x − 4 = 0 completando o quadrado.", [
          c(
            "x = −1 ± √5",
            true,
            "Metade de 2 é 1, então (x + 1)² − 1 − 4 = 0 dá (x + 1)² = 5 e x = −1 ± √5.",
          ),
          c(
            "x = 1 ± √5",
            false,
            "O parêntese x + 1 = 0 dá x = −1, então o sinal antes de 1 é negativo.",
          ),
          c(
            "x = −1 ± 5",
            false,
            "O quadrado é igual a 5, então tire a raiz quadrada de 5, não 5 em si.",
          ),
          c(
            "x = −2 ± √5",
            false,
            "Metade de 2 é 1, então o parêntese é (x + 1)², não (x + 2)².",
          ),
        ]),
      },
    ],
  },
};
