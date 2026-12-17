import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const PORTUGUESE_TAUGHT_08: Record<string, TaughtLesson> = {
  "straight-lines": {
    hook:
      "Um táxi cobra £3 para começar e £2 por quilômetro rodado. Para d quilômetros, a corrida custa 3 + 2d. O 3 mostra onde o custo começa no gráfico; o 2 mostra quanto o custo sobe a cada quilômetro.",
    why:
      "A equação de uma reta y = mx + c guarda dois fatos: m é o coeficiente angular, a taxa constante de variação, e c é a interseção com o eixo y, o valor inicial. Manter os dois separados explica por que a reta sobe ou desce, onde ela cruza os eixos e onde duas retas se encontram.",
    sections: [
      {
        heading: "O coeficiente angular é uma taxa, não uma inclinação chutada a olho",
        paragraphs: [
          "O coeficiente angular mede o quanto uma reta sobe: é a variação de y dividida pela variação de x, também chamada de subida sobre avanço. Para os pontos (2, 5) e (6, 13), a variação de y é 13 − 5 = 8 e a variação de x é 6 − 2 = 4, então o coeficiente angular é 8 ÷ 4 = 2. A reta sobe duas unidades para cada unidade à direita.",
          "Subtraia na mesma ordem nas duas diferenças, senão o sinal se inverte. Uma reta que desce da esquerda para a direita tem coeficiente angular negativo, uma reta horizontal tem coeficiente angular zero, e uma reta vertical tem avanço zero, então seu coeficiente angular é indefinido e ela não pode ser escrita como y = mx + c. O coeficiente angular é uma taxa, então suas unidades vêm dos eixos: metros por segundo em um gráfico distância–tempo ou libras por item em um gráfico de custo.",
        ],
        keyTerms: ["coeficiente angular", "subida sobre avanço", "taxa"],
        question: "Encontre o coeficiente angular da reta que passa por (2, 5) e (6, 13).",
        choices: [
          c("2", true, "A variação de y é 13 − 5 = 8 e a variação de x é 6 − 2 = 4, então o coeficiente angular é 8 ÷ 4 = 2."),
          c("1/2", false, "Isso divide avanço por subida, 4 ÷ 8. O coeficiente angular é variação de y ÷ variação de x = 8 ÷ 4 = 2."),
          c("4", false, "4 é a variação de x. O coeficiente angular divide a variação de y, 8, pela variação de x, 4, dando 2."),
          c("8", false, "8 é só a variação de y. Divida-a pela variação de x, 4, para obter o coeficiente angular 2."),
        ],
        why: "Subtraia na mesma ordem: (13 − 5) ÷ (6 − 2) = 8 ÷ 4 = 2.",
        rule:
          "O coeficiente angular de uma reta é a variação de y dividida pela variação de x, então mede a taxa de variação e carrega as unidades dos eixos.",
        formula: {
          notation:
            "(2, 5) → (6, 13)\nvariação de y: 13 − 5 = 8\nvariação de x: 6 − 2 = 4\ncoeficiente angular = 8 ÷ 4 = 2",
          meaning:
            "O coeficiente angular diz quanto y varia para cada unidade de x. Um coeficiente positivo sobe, um negativo desce, e uma reta horizontal tem coeficiente zero.",
          example:
            "Entre (2, 5) e (6, 13) a reta sobe 8 enquanto avança 4 para a direita, então sobe 2 para cada 1 à direita. Inverter as duas subtrações dá (−8) ÷ (−4) = 2, a mesma resposta.",
        },
        quickGo: q("Encontre o coeficiente angular da reta que passa por (2, 1) e (5, 10).", [
          c("3", true, "A variação de y é 10 − 1 = 9 e a variação de x é 5 − 2 = 3, então o coeficiente angular é 9 ÷ 3 = 3."),
          c("1/3", false, "Isso divide avanço por subida, 3 ÷ 9. O coeficiente angular é variação de y ÷ variação de x = 9 ÷ 3 = 3."),
          c("9", false, "9 é só a variação de y. Divida pela variação de x, 3, para obter o coeficiente angular 3."),
          c("6", false, "Isso subtrai as coordenadas de outro jeito. Use a mesma ordem: (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3."),
        ]),
      },
      {
        heading: "A interseção com o eixo y diz onde a reta começa, não onde cruza o outro eixo",
        paragraphs: [
          "Colocar x = 0 em y = mx + c dá y = c, então a reta cruza o eixo vertical em (0, c). Para y = 3x − 4, a interseção com o eixo y é −4. A interseção com o eixo x é onde y = 0: resolver 3x − 4 = 0 dá x = 4/3, um ponto diferente. Chamar as duas interseções de c mistura duas perguntas diferentes.",
          "Aqui m é o coeficiente angular, o número na frente de x: somar 1 a x varia y em m. Um m positivo sobe, um m negativo desce. Mudar c desloca a reta inteira para cima ou para baixo sem mudar a inclinação, então retas com o mesmo coeficiente angular e interseções diferentes são paralelas; se m e c também forem iguais, as retas coincidem. Uma reta horizontal tem equação y = c com coeficiente angular zero, enquanto uma reta vertical x = a tem coeficiente angular indefinido.",
        ],
        keyTerms: ["interseção com o eixo y", "interseção com o eixo x", "paralelas"],
        question: "Para y = 3x − 4, quais são o coeficiente angular e a interseção com o eixo y?",
        choices: [
          c("Coeficiente angular 3, interseção com o eixo y −4", true, "Em y = mx + c, o coeficiente de x é o coeficiente angular 3 e a constante é a interseção com o eixo y −4."),
          c("Coeficiente angular −4, interseção com o eixo y 3", false, "Isso troca os valores. O coeficiente de x é o coeficiente angular, 3, e a constante é a interseção com o eixo y, −4."),
          c("Coeficiente angular 3, interseção com o eixo y 4", false, "A constante é −4, com o sinal de menos, então a interseção com o eixo y é −4."),
          c("Coeficiente angular −3, interseção com o eixo y −4", false, "O coeficiente de x é +3, então a reta sobe com coeficiente angular 3, não −3."),
        ],
        why: "Compare com y = mx + c: m = 3 é o coeficiente angular e c = −4 é a interseção com o eixo y.",
        rule:
          "Em y = mx + c, m é o coeficiente angular e c é a interseção com o eixo y, o valor de y quando x = 0.",
        formula: {
          notation:
            "y = mx + c\ny = 3x − 4\nm = 3 (coeficiente angular); c = −4 → cruza o eixo vertical em (0, −4)\ninterseção com o eixo x: 3x − 4 = 0 → x = 4/3 → (4/3, 0)",
          meaning:
            "A interseção com o eixo y é o valor em x = 0 e pode ser lida em c. A interseção com o eixo x é encontrada separadamente, fazendo y = 0 e resolvendo.",
          example:
            "Para y = 3x − 4, x = 0 dá −4. Fazer y = 0 dá 3x − 4 = 0, então x = 4/3. As duas interseções são números diferentes em eixos diferentes.",
        },
        quickGo: q("Diga o coeficiente angular e a interseção com o eixo y de y = −4x + 7.", [
          c("Coeficiente angular −4, interseção com o eixo y 7", true, "O coeficiente de x é −4 e a constante é 7, então o coeficiente angular é −4 e a interseção com o eixo y é 7."),
          c("Coeficiente angular 4, interseção com o eixo y 7", false, "O sinal pertence ao coeficiente angular. O coeficiente de x é −4, então a reta desce com coeficiente angular −4."),
          c("Coeficiente angular 7, interseção com o eixo y −4", false, "Isso troca os valores. O coeficiente angular é o número que multiplica x, −4, e a interseção com o eixo y é 7."),
          c("Coeficiente angular −4, interseção com o eixo y −7", false, "A constante é +7, não −7, então a interseção com o eixo y é 7."),
        ]),
      },
      {
        heading: "Dois pontos determinam a reta, e um ponto mais o coeficiente angular também",
        paragraphs: [
          "Para encontrar a equação a partir de dois pontos, encontre primeiro o coeficiente angular e depois substitua um ponto em y = mx + c. Para (1, 3) e (4, 9), o coeficiente angular é (9 − 3) ÷ (4 − 1) = 2. Substituir x = 1 e y = 3 dá 3 = 2 + c, então c = 1 e a equação é y = 2x + 1. Conferir (4, 9) dá 2 × 4 + 1 = 9.",
          "Com um ponto e um coeficiente angular, só falta a interseção com o eixo y: uma reta com coeficiente angular −3 que passa por (2, 7) satisfaz 7 = −3 × 2 + c, então c = 13 e y = −3x + 13. Retas paralelas compartilham o coeficiente angular. Coeficientes angulares de retas perpendiculares multiplicam-se por −1, então uma reta perpendicular a y = 2x + 1 tem coeficiente angular −1/2: o recíproco gira o ângulo e o sinal de menos transforma uma subida em descida.",
        ],
        keyTerms: ["coeficiente angular", "interseção com o eixo y", "perpendicular"],
        question: "Encontre a equação da reta que passa por (1, 3) e (4, 9).",
        choices: [
          c("y = 2x + 1", true, "O coeficiente angular é (9 − 3) ÷ (4 − 1) = 2. Usando (1, 3): 3 = 2 + c dá c = 1, então y = 2x + 1."),
          c("y = 2x + 3", false, "Isso usa a coordenada y 3 como interseção. Substituir (1, 3) dá 3 = 2(1) + c, então c = 1."),
          c("y = 3x + 1", false, "O coeficiente angular é 6 ÷ 3 = 2, não 3. A variação de y é 6 e a variação de x é 3."),
          c("y = 2x − 1", false, "Substituir (1, 3) dá 3 = 2 + c, então c = +1, dando y = 2x + 1."),
        ],
        why: "O coeficiente angular é (9 − 3) ÷ (4 − 1) = 2, e substituir (1, 3) dá c = 1.",
        rule:
          "Para encontrar a equação de uma reta a partir de dois pontos, encontre primeiro o coeficiente angular e depois substitua um ponto em y = mx + c para encontrar c.",
        formula: {
          notation:
            "(1, 3), (4, 9): m = (9 − 3) ÷ (4 − 1) = 2\ny = 2x + c; 3 = 2(1) + c → c = 1\ny = 2x + 1; confira (4, 9): 2(4) + 1 = 9\ncoeficiente perpendicular: 2 × (−1/2) = −1",
          meaning:
            "O coeficiente angular fixa a inclinação e um ponto fixa a interseção. Um coeficiente perpendicular é o recíproco negativo do coeficiente original.",
          example:
            "Entre (1, 3) e (4, 9) a reta sobe 6 em um avanço de 3, então m = 2. O ponto não usado, (4, 9), confere que a equação serve para os dois pontos.",
        },
        quickGo: q("Encontre a equação da reta que passa por (2, 11) com coeficiente angular 3.", [
          c("y = 3x + 5", true, "Substitua x = 2 e y = 11 em y = 3x + c: 11 = 6 + c, então c = 5 e y = 3x + 5."),
          c("y = 3x + 11", false, "Isso usa 11 como interseção. Substituir (2, 11) dá 11 = 6 + c, então c = 5."),
          c("y = 3x + 2", false, "Isso usa a coordenada x como interseção. Substituir dá 11 = 6 + c, então c = 5."),
          c("y = 3x − 5", false, "11 = 6 + c dá c = +5, não −5. Confira: 3(2) + 5 = 11."),
        ]),
      },
      {
        heading: "Um gráfico é uma comparação que se pode ler",
        paragraphs: [
          "Duas retas podem ser comparadas pelas equações. Para as tarifas 5 + 0,2d e 2 + 0,5d, igualá-las dá 5 + 0,2d = 2 + 0,5d, então 3 = 0,3d e d = 10. Em 10 km as duas custam o mesmo; abaixo de 10 km a segunda é mais barata, e acima de 10 km a primeira é mais barata. A interseção responde a uma pergunta real.",
          "Gráficos de ciências usam as mesmas ideias: em um gráfico distância–tempo o coeficiente angular é a velocidade e um trecho horizontal significa que o objeto está parado; em um gráfico velocidade–tempo o coeficiente angular é a aceleração e a área sob a reta é o deslocamento. Leia os eixos com atenção, porque uma escala vertical comprimida pode fazer um coeficiente angular pequeno parecer grande, enquanto uma escala horizontal esticada pode fazer um coeficiente grande parecer pequeno. Confie na equação quando o desenho discordar.",
        ],
        keyTerms: ["interseção", "deslocamento", "coeficiente angular"],
        question: "Duas tarifas são 5 + 0,2d e 2 + 0,5d. Em que distância elas custam o mesmo?",
        choices: [
          c("10 km", true, "Iguale 5 + 0,2d = 2 + 0,5d: então 3 = 0,3d, logo d = 10 km."),
          c("3 km", false, "3 é a diferença entre as taxas iniciais. Divida 3 por 0,3 para obter d = 10 km."),
          c("30 km", false, "Isso erra a vírgula em 3 ÷ 0,3. Como 0,3 × 10 = 3, a distância é 10 km."),
          c("0,3 km", false, "0,3 é a diferença entre os coeficientes angulares, não a distância. Resolver 3 = 0,3d dá d = 10 km."),
        ],
        why:
          "Iguale os custos: 5 + 0,2d = 2 + 0,5d dá 3 = 0,3d, então d = 10 km.",
        rule:
          "Dois modelos lineares são comparados resolvendo suas equações ao mesmo tempo: o cruzamento dá o valor em que os dois produzem o mesmo resultado.",
        formula: {
          notation:
            "5 + 0,2d = 2 + 0,5d\n3 = 0,3d\nd = 3 ÷ 0,3 = 10\nconfira d = 10: 5 + 2 = 7 e 2 + 5 = 7\nacima de 10 km: 5 + 0,2d é mais barata",
          meaning:
            "A interseção é onde os dois modelos dão o mesmo resultado. De um lado um modelo é maior, e do outro o outro é maior.",
          example:
            "Em 10 km as duas tarifas custam £7. Em 5 km a segunda custa £4,50 e a primeira £6, então a segunda é mais barata abaixo do cruzamento.",
        },
        quickGo: q("Um plano de celular custa 12 + 0,10g e um segundo custa 20. Em quantos gigabytes eles custam o mesmo?", [
          c("80", true, "Iguale 12 + 0,10g = 20: então 0,10g = 8 e g = 80."),
          c("8", false, "8 é o custo restante depois de subtrair a mensalidade. Divida 8 por 0,10 para obter g = 80."),
          c("200", false, "Isso divide 20 por 0,10 e ignora a mensalidade de £12. Resolver 12 + 0,10g = 20 dá 80."),
          c("20", false, "20 é o custo do segundo plano. O primeiro plano o iguala quando 12 + 0,10g = 20, o que dá g = 80."),
        ]),
      },
    ],
    summary: [
      "Você consegue encontrar um coeficiente angular a partir de dois pontos e explicá-lo como uma taxa com unidades?",
      "Você consegue nomear o coeficiente angular e a interseção com o eixo y em y = mx + c e manter as duas interseções separadas?",
      "Você consegue encontrar a equação de uma reta a partir de dois pontos ou de um ponto e um coeficiente angular?",
      "Você consegue usar coeficientes de retas paralelas e perpendiculares e resolver onde duas retas se cruzam?",
      "Você consegue ler o coeficiente angular e a interseção de um gráfico real com seus significados?",
    ],
  },
  quadratics: {
    hook:
      "Um jardim retangular tem 5 m a mais de comprimento do que de largura e área de 24 m². Se a largura é x, a área é x(x + 5) = 24. Desenvolver dá uma equação do 2.º grau, e resolvê-la dá a única largura que funciona.",
    why:
      "Uma equação do 2.º grau liga duas quantidades quando uma depende do quadrado da outra, por isso seu gráfico é uma curva e não uma reta. Suas raízes são os pontos em que a curva encontra o eixo x, e podem ser duas, uma ou nenhuma. Fatoração, completar o quadrado e discriminante leem características diferentes da mesma curva.",
    sections: [
      {
        heading: "Uma equação do 2.º grau descreve uma curva. As raízes são onde a curva encontra o eixo",
        paragraphs: [
          "Uma expressão do 2.º grau tem um termo x² como maior potência, como x² + 5x + 6. Seu gráfico é uma parábola, uma curva suave em forma de U que abre para cima quando o coeficiente de x² é positivo e para baixo quando é negativo. As soluções da equação são os valores de x em que a curva cruza o eixo x, onde a expressão vale zero. Esses valores são chamados de raízes, ou interseções com o eixo x.",
          "Uma parábola pode cruzar o eixo duas vezes, tocar uma vez ou não tocar, então uma equação do 2.º grau pode ter duas, uma ou nenhuma raiz real. O discriminante é b² − 4ac para uma equação na forma ax² + bx + c = 0. Um discriminante positivo dá duas raízes, zero dá uma raiz repetida e um discriminante negativo dá nenhuma raiz real. O gráfico e a álgebra precisam concordar, então uma discordância aponta para um erro.",
        ],
        keyTerms: ["equação do 2.º grau", "parábola", "raiz", "discriminante"],
        question: "Quantas raízes reais uma equação do 2.º grau tem se o discriminante for negativo?",
        choices: [
          c("Nenhuma", true, "Um valor negativo sob a raiz quadrada não tem raiz quadrada real, então a parábola não encontra o eixo x."),
          c("Duas", false, "Duas raízes reais precisam de um discriminante positivo. Um valor negativo não tem raiz quadrada real."),
          c("Uma raiz repetida", false, "Uma raiz repetida ocorre quando o discriminante é zero, não negativo."),
          c("Quatro", false, "Uma equação do 2.º grau tem grau dois, então pode ter no máximo duas raízes reais."),
        ],
        why:
          "Um discriminante negativo coloca um número negativo sob a raiz quadrada, então não há raízes reais.",
        rule:
          "As raízes reais de uma equação do 2.º grau são as interseções de sua parábola com o eixo x, e o sinal do discriminante diz se há duas, uma ou nenhuma.",
        formula: {
          notation:
            "y = ax² + bx + c\nΔ = b² − 4ac\nΔ > 0: duas raízes reais\nΔ = 0: uma raiz repetida\nΔ < 0: nenhuma raiz real",
          meaning:
            "O discriminante é a parte sob a raiz quadrada na fórmula resolutiva. Seu sinal decide quantas vezes a parábola encontra o eixo x.",
          example:
            "Para x² − 6x + 10 = 0, Δ = (−6)² − 4(1)(10) = −4. A parábola nunca cruza o eixo; sua forma com quadrado completado é (x − 3)² + 1.",
        },
        quickGo: q("Qual é o discriminante de x² + 2x + 5 = 0?", [
          c("−16", true, "a = 1, b = 2 e c = 5, então Δ = 2² − 4 × 1 × 5 = 4 − 20 = −16."),
          c("16", false, "Isso subtrai ao contrário: 20 − 4 = 16. A fórmula é b² − 4ac, que dá −16."),
          c("24", false, "Isso soma 4 e 20. A fórmula subtrai 4ac, dando 4 − 20 = −16."),
          c("−24", false, "Isso calcula −4 − 20. O primeiro termo b² é 4 positivo, então Δ = 4 − 20 = −16."),
        ]),
      },
      {
        heading: "A fatoração funciona porque um produto só é zero quando um fator é zero",
        paragraphs: [
          "A propriedade do produto nulo diz que, se dois fatores multiplicados dão zero, pelo menos um fator precisa ser zero. Então, se (x + 2)(x + 3) = 0, temos x + 2 = 0 ou x + 3 = 0, dando x = −2 ou x = −3. Resolver cada parêntese é uma equação do 1.º grau, porque x tem potência 1. A propriedade transforma uma equação do 2.º grau em duas equações do 1.º grau fáceis.",
          "A fatoração desfaz o desenvolvimento de dois parênteses. Desenvolver (x + 2)(x + 3) dá x² + 2x + 3x + 6 = x² + 5x + 6. A constante 6 é o produto de 2 e 3, e o coeficiente do meio 5 é a soma deles. Desenvolver os fatores de volta é uma verificação confiável. A propriedade do produto nulo só vale quando o produto é igual a zero, então reorganize a equação para zero primeiro.",
        ],
        keyTerms: ["propriedade do produto nulo", "fatoração", "equação do 1.º grau", "constante"],
        question: "Resolva (x + 2)(x + 3) = 0.",
        choices: [
          c("x = −2 ou x = −3", true, "Faça cada parêntese igual a zero: x + 2 = 0 dá −2, e x + 3 = 0 dá −3."),
          c("x = 2 ou x = 3", false, "Estes são os números dos parênteses com o sinal errado. Uma raiz zera o parêntese, então x = −2 ou −3."),
          c("x = −2 apenas", false, "A propriedade do produto nulo permite que qualquer um dos fatores seja zero, então as duas raízes são soluções."),
          c("x = 5 ou x = 6", false, "Cinco e seis vêm dos coeficientes desenvolvidos. Iguale cada parêntese a zero, em vez disso."),
        ],
        why:
          "Um produto só é zero quando um fator é zero, então cada parêntese é igualado a zero.",
        rule:
          "Se um produto de fatores é zero, pelo menos um fator é zero, então iguale cada parêntese a zero e resolva.",
        formula: {
          notation:
            "(x + 2)(x + 3) = 0\nx + 2 = 0 ou x + 3 = 0\nx = −2 ou x = −3\ndesenvolva: (x + 2)(x + 3) = x² + 5x + 6",
          meaning:
            "A constante 6 é 2 × 3 e o coeficiente do meio 5 é 2 + 3. Cada parêntese igualado a zero dá uma raiz.",
          example:
            "Para x² + 7x + 12 = 0, o par 3 e 4 tem produto 12 e soma 7, então (x + 3)(x + 4) = 0 e x = −3 ou −4.",
        },
        quickGo: q("Resolva x² − 5x + 6 = 0.", [
          c("x = 2 ou x = 3", true, "Fatore como (x − 2)(x − 3) = 0. Os parênteses são zero em x = 2 e x = 3."),
          c("x = −2 ou x = −3", false, "Isso inverte os sinais das raízes. Os fatores são (x − 2)(x − 3), então as raízes são positivas."),
          c("x = 1 ou x = 6", false, "Um e seis têm produto seis mas soma sete, não cinco. O par também precisa somar −5."),
          c("x = 5 ou x = 6", false, "Estes são coeficientes da equação, não raízes. Iguale os parênteses a zero, em vez disso."),
        ]),
      },
      {
        heading: "Completar o quadrado e o discriminante respondem a perguntas diferentes",
        paragraphs: [
          "Completar o quadrado reescreve uma expressão do 2.º grau como (x + p)² + q, o que mostra seu ponto de virada. O vértice é o ponto de virada da parábola, e a reta vertical que passa por ele é o eixo de simetria. Para y = (x + 3)² − 4, o parêntese é zero em x = −3, onde y atinge seu mínimo de −4, então o ponto de virada é (−3, −4).",
          "O discriminante responde a outra pergunta: quantas raízes reais existem. Ele não dá o ponto de virada. Um discriminante positivo significa duas raízes, zero significa uma raiz repetida e um discriminante negativo significa nenhuma raiz real. Quando um quadrado é subtraído, como em 5 − (x − 2)², o ponto de virada é um máximo: o valor 5 em x = 2. Escolha completar o quadrado para perguntas sobre o ponto de virada e o discriminante para contar raízes.",
        ],
        keyTerms: ["completar o quadrado", "vértice", "eixo de simetria", "discriminante"],
        question: "Qual é o ponto de virada de y = (x + 3)² − 4?",
        choices: [
          c("(−3, −4)", true, "O parêntese é zero em x = −3, e então y = −4. Este é o ponto mais baixo da parábola voltada para cima."),
          c("(3, −4)", false, "O parêntese x + 3 é zero em x = −3, não 3. A coordenada x tem o sinal oposto ao do parêntese."),
          c("(−3, 4)", false, "A constante fora do parêntese é −4, então a coordenada y é −4, não 4."),
          c("(4, −3)", false, "Isso troca as coordenadas e muda os sinais. O vértice é (−3, −4)."),
        ],
        why:
          "O quadrado é menor em zero, o que acontece em x = −3, e o valor mínimo é −4.",
        rule:
          "Um quadrado completado (x + p)² + q tem ponto de virada em (−p, q), enquanto o discriminante conta as raízes reais.",
        formula: {
          notation:
            "x² + 6x + 5 = (x + 3)² − 4\nvértice (−3, −4), um mínimo\neixo de simetria: x = −3\nΔ = b² − 4ac\n5 − (x − 2)² tem máximo 5 em x = 2",
          meaning:
            "O parêntese é zero em x = −p, e q é o valor mínimo ou máximo conforme o quadrado seja somado ou subtraído.",
          example:
            "x² − 6x + 10 = (x − 3)² + 1 tem ponto de virada (3, 1). Seu discriminante é 36 − 40 = −4, então não tem raízes reais.",
        },
        quickGo: q("Qual é o ponto de virada de y = (x − 5)² + 3?", [
          c("(5, 3)", true, "O parêntese é zero em x = 5, e o valor passa a ser 3. Como o quadrado é somado, este é um mínimo."),
          c("(−5, 3)", false, "O parêntese x − 5 é zero em x = 5, não −5. A coordenada x tem o sinal oposto ao do parêntese."),
          c("(5, −3)", false, "A constante fora do parêntese é +3, então a coordenada y é 3."),
          c("(−5, −3)", false, "Os dois sinais estão errados. O vértice é (5, 3)."),
        ]),
      },
    ],
    summary: [
      "Você consegue ligar as raízes de uma equação do 2.º grau às interseções de sua parábola com o eixo x?",
      "Você consegue resolver uma equação do 2.º grau por fatoração e pela propriedade do produto nulo?",
      "Você consegue usar completar o quadrado para encontrar o ponto de virada?",
      "Você consegue usar o discriminante para dizer quantas raízes reais uma equação do 2.º grau tem?",
    ],
  },
};
