import type { AuthoredLesson } from "../../../lesson-contract";

export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "straight-lines",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Matemática GCSE, álgebra e gráficos: gráficos de retas, coeficiente angular, interseção, equações de retas, retas paralelas e perpendiculares e taxas de variação",
    level: "Etapa-chave 3 ao GCSE",
    note:
      "Escopo citado conforme o conteúdo publicado de matemática do GCSE. Todas as explicações, exemplos, práticas, avaliações e a comparação de tarifas são originais. Nenhum texto de especificação ou questão de prova é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Encontrar o coeficiente angular de uma reta a partir de sua equação ou de dois pontos. Dizer o que o coeficiente angular mede.",
      evidence:
        "O aluno encontra o coeficiente angular pelos pontos (2, 5) e (6, 13) como 2, mostra a divisão da variação de y pela variação de x e afirma que y sobe duas unidades para cada uma unidade à direita.",
    },
    {
      statement:
        "Nomear o coeficiente angular e a interseção com o eixo y em y = mx + c. Manter a interseção com o eixo y separada da interseção com o eixo x.",
      evidence:
        "Para y = 3x − 4, o aluno afirma que o coeficiente angular é 3 e que a reta cruza o eixo vertical em −4, e resolve 3x − 4 = 0 para achar que cruza o eixo horizontal em 4/3.",
    },
    {
      statement:
        "Encontrar a equação de uma reta por dois pontos. Encontrá-la a partir de um ponto e de um coeficiente angular dado.",
      evidence:
        "O aluno encontra a equação pelos pontos (1, 3) e (4, 9) como y = 2x + 1 e confere que os dois pontos satisfazem a equação.",
    },
    {
      statement:
        "Reconhecer coeficientes angulares paralelos e perpendiculares. Usá-los para resolver um problema simples de geometria ou modelagem.",
      evidence:
        "O aluno afirma que uma reta perpendicular a y = 2x + 1 tem coeficiente angular −1/2 e usa duas equações de custo para achar quando uma tarifa fica mais barata.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["coordinates", "linear-equations"],
    check: [
      {
        id: "d1",
        question: "O que significa o ponto (4, −2) em uma grade de coordenadas?",
        answer:
          "É quatro unidades à direita da origem. É duas unidades para baixo. A primeira coordenada é na horizontal. A segunda é para cima e para baixo. O sinal de menos coloca o ponto abaixo do eixo horizontal.",
        targets: ["coordinates"],
      },
      {
        id: "d2",
        question: "Resolva 3x − 5 = 10. Mostre cada operação inversa.",
        answer:
          "Some 5 aos dois lados. Depois 3x = 15. Divida os dois lados por 3. Depois x = 5. Cada passo mantém os dois lados iguais.",
        targets: ["linear-equations"],
      },
      {
        id: "d3",
        question: "Como o eixo x é diferente do eixo y?",
        answer:
          "O eixo x é a reta numérica horizontal. Todo ponto dele tem y = 0. O eixo y é a reta numérica vertical. Todo ponto dele tem x = 0. Um ponto no eixo x tem coordenada y zero. Um ponto no eixo y tem coordenada x zero.",
        targets: ["coordinates"],
      },
    ],
  },

  introduction: {
    hook:
      "Um táxi cobra £3 para começar e £2 por quilômetro rodado. Para d quilômetros, a corrida custa 3 + 2d. Em d = 0 o custo é £3, e cada quilômetro extra aumenta a corrida em £2. Esses dois números aparecem no gráfico: um diz onde a reta começa e o outro diz quanto ela sobe. Toda equação de reta carrega esses dois fatos, e a situação não precisa ser um táxi.",
    why:
      "Um gráfico é um registro curto de uma relação. A equação é a regra que o produziu. Um aluno que só marca pontos consegue descrever a reta. Esse aluno não sabe dizer por que a reta cruza ali. Não sabe dizer onde duas retas se encontram. Mantenha o coeficiente angular e a interseção separados. Uma reta então tem dois controles. Um muda a inclinação. O outro levanta ou abaixa a reta sem incliná-la. Use essa separação para comparar uma taxa. Use-a para modelar um custo. Use-a para ler um gráfico em ciências.",
  },

  explanation: [
    {
      heading: "O coeficiente angular é uma taxa, não uma inclinação estimada a olho",
      paragraphs: [
        "O coeficiente angular mede a rapidez com que a reta sobe. É a variação de y dividida pela variação de x. Também se diz subida sobre avanço. Considere os pontos (2, 5) e (6, 13). A variação de y é 13 − 5 = 8. A variação de x é 6 − 2 = 4. Então o coeficiente angular é 8 ÷ 4 = 2. A reta sobe duas unidades para cada unidade à direita.",
        "A ordem da subtração importa. Use o primeiro ponto primeiro nas duas diferenças. Então a resposta coincide com a que usa o segundo ponto primeiro. Inverta só uma diferença e o sinal troca. Uma reta que cai da esquerda para a direita tem coeficiente angular negativo. Uma reta horizontal tem coeficiente angular zero. O avanço de uma reta vertical é zero, então seu coeficiente angular é indefinido. Uma reta vertical não é uma função de x e não pode ser escrita como y = mx + c.",
        "O coeficiente angular é uma taxa, então suas unidades vêm dos eixos. Um gráfico distância–tempo tem metros em um eixo e segundos no outro. Seu coeficiente angular é em metros por segundo. Um gráfico custo–quantidade tem coeficiente angular em libras por item. Um coeficiente angular sem unidades esconde o que a reta afirma sobre a situação real.",
      ],
    },
    {
      heading: "A constante c diz onde a reta começa, não onde ela cruza o outro eixo",
      paragraphs: [
        "Coloque x = 0 em y = mx + c. O valor que você obtém é c. Então a reta cruza o eixo vertical em (0, c). Considere y = 3x − 4. A reta cruza o eixo vertical em −4. O outro cruzamento é outra pergunta. É onde y = 0. Resolva 3x − 4 = 0 e você obtém x = 4/3. As duas interseções costumam ser números diferentes. Chamar as duas de c é uma fonte confiável de erro.",
        "O valor m é o coeficiente angular. É o número à frente de x. Some 1 a x e y varia por m. Um m positivo faz a reta subir. Um m negativo faz cair. Mudar c move a reta inteira para cima ou para baixo. A inclinação não muda. Mudar m inclina a reta em torno de sua interseção. Duas retas com o mesmo m e c diferente são paralelas. Sobem na mesma taxa e nunca se encontram. Se m e c forem iguais, as duas equações descrevem uma só reta. Então todo ponto é compartilhado. Esse par é coincidente, não paralelo.",
        "Uma reta horizontal tem equação y = c. Isso é o mesmo que y = 0x + c. Seu coeficiente angular é zero, porque y não muda. Uma reta vertical tem equação x = a. Não tem coeficiente angular no sentido de y = mx + c. Sua inclinação é indefinida, não infinita. Mantenha esses dois casos especiais separados. Assim você não usa uma fórmula onde ela não funciona.",
      ],
    },
    {
      heading: "Dois pontos fixam a reta, e um ponto mais um coeficiente angular também",
      paragraphs: [
        "Encontre o coeficiente angular primeiro. Depois coloque-o em y = mx + c com um dos pontos. Colocar um ponto é substituí-lo. Considere (1, 3) e (4, 9). O coeficiente angular é (9 − 3) ÷ (4 − 1) = 2. Coloque x = 1 e y = 3 em y = 2x + c. Então 3 = 2 + c, logo c = 1. A equação é y = 2x + 1. Confira o outro ponto: 2 × 4 + 1 = 9.",
        "Às vezes você conhece um ponto e o coeficiente angular. Então só a interseção é desconhecida. Considere uma reta de coeficiente angular −3 que passa por (2, 7). Ela satisfaz 7 = −3 × 2 + c. Então c = 13 e a equação é y = −3x + 13. Qualquer ponto funciona do mesmo modo. Se dois pontos dão dois valores de c, o coeficiente angular está errado.",
        "Retas paralelas compartilham o coeficiente angular. Sobem na mesma taxa. Retas perpendiculares têm coeficientes angulares que se multiplicam por −1. Então uma reta perpendicular a y = 2x + 1 tem coeficiente angular −1/2. O sinal de menos transforma a subida em queda, e o recíproco com o sinal trocado gira a reta em um ângulo reto. A reta perpendicular não fica apenas menos inclinada. Esse é um fato da geometria. Não é uma regra para decorar sozinha.",
      ],
    },
    {
      heading: "Um gráfico é uma comparação que você pode ler",
      paragraphs: [
        "Você pode comparar duas retas pelas equações. Uma tarifa é 5 + 0,2d. Outra é 2 + 0,5d. A primeira custa mais para começar e menos por quilômetro. Iguale-as: 5 + 0,2d = 2 + 0,5d. Então 3 = 0,3d e d = 10. Em 10 km as duas tarifas custam o mesmo. Abaixo de 10 km a segunda é mais barata. Acima de 10 km a primeira é mais barata. O ponto de cruzamento responde a uma pergunta real. Não é só uma coordenada.",
        "Você lê gráficos de ciências do mesmo modo. Em um gráfico distância–tempo, o coeficiente angular é a velocidade. Um trecho horizontal significa que o objeto está parado. Em um gráfico velocidade–tempo, o coeficiente angular é a aceleração. A área sob ele é o deslocamento. A equação da reta liga a figura às quantidades. Então leia o coeficiente angular e a interseção com suas unidades e seu significado.",
        "Um gráfico pode enganar se você não lê os eixos. Uma reta que parece inclinada pode ter coeficiente angular pequeno. Isso acontece quando a escala vertical está comprimida. Uma reta que parece horizontal pode ter coeficiente angular grande. Isso acontece quando a escala horizontal está esticada. Os números nos eixos fazem parte da evidência. A equação não depende do desenho. Então confie na equação quando os dois discordarem.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x e y são números, sem unidade. A equação mostra que y = 2x + 1 tem coeficiente angular 2 e cruza o eixo vertical em 1.",
      notation: "y = 2x + 1   ·   coeficiente angular 2   ·   interseção y 1   ·   passa por (0, 1)",
      caption:
        "A reta sobe duas unidades para cada unidade à direita. Cruza o eixo vertical em 1. Encontre o outro cruzamento separadamente. Resolva 2x + 1 = 0 e x = −1/2.",
    },
    {
      id: "r2",
      kind: "maths.graph",
      body:
        "O triângulo mostra que o coeficiente angular é a subida 6 dividida pelo avanço 3, que dá 2.",
      notation: "pontos (1, 3) e (4, 9)   ·   subida 6   ·   avanço 3   ·   coeficiente angular 6 ÷ 3 = 2",
      caption:
        "O triângulo não muda a reta. Torna a divisão fácil de ver. Seis sobre três é o mesmo coeficiente angular que dois sobre um.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x e y são números, sem unidade. A regra mostra que o coeficiente angular perpendicular é um dividido pelo coeficiente original com sinal trocado: 2 × (−1/2) = −1.",
      notation: "y = 2x + 1   ·   coeficiente perpendicular = −1/2   ·   2 × (−1/2) = −1",
      caption:
        "A reta perpendicular desce meia unidade para cada unidade à direita. Use o sinal de menos e um dividido pelo coeficiente original; mudar só um deles estraga o ângulo reto.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "d representa a distância em km, sem outra unidade. A equação mostra que as duas tarifas se igualam quando d = 10, pois 5 + 0,2d = 2 + 0,5d leva a 3 = 0,3d.",
      notation: "5 + 0,2d = 2 + 0,5d   →   3 = 0,3d   →   d = 10",
      caption:
        "Em 10 km as duas tarifas cobram o mesmo. Cada equação é uma afirmação sobre o custo. O cruzamento é a distância em que as duas afirmações concordam.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Encontre a equação da reta que passa por (1, 3) e (4, 9).",
      steps: [
        {
          move: "Encontre o coeficiente angular. Então (9 − 3) ÷ (4 − 1) = 6 ÷ 3 = 2.",
          why:
            "O coeficiente angular é a variação de y dividida pela variação de x. Use os pontos na mesma ordem nas duas diferenças.",
        },
        {
          move: "Coloque o coeficiente angular e um ponto em y = 2x + c. Use (1, 3): 3 = 2 × 1 + c, logo c = 1.",
          why:
            "O ponto pertence à reta, então suas coordenadas precisam caber na equação. Coloque-as e só a interseção fica desconhecida.",
        },
        {
          move: "Escreva y = 2x + 1. Confira o outro ponto: 2 × 4 + 1 = 9.",
          why:
            "Você não usou o segundo ponto para achar c. Então ele é uma verificação independente de que a equação descreve a mesma reta.",
        },
      ],
      answer: "y = 2x + 1",
    },
    {
      id: "w2",
      prompt:
        "Para a reta y = −3x + 12, diga o coeficiente angular e as duas interseções. Diga onde a reta cruza cada eixo.",
      steps: [
        {
          move: "Leia o coeficiente angular no número à frente de x. O coeficiente angular é −3.",
          why:
            "Em y = mx + c, o número que multiplica x é o coeficiente angular. O sinal de menos conta. Significa que a reta cai da esquerda para a direita.",
        },
        {
          move: "A interseção com o eixo y é 12. Então a reta cruza o eixo vertical em (0, 12).",
          why:
            "A constante é o valor de y quando x é zero. É exatamente o cruzamento no eixo vertical.",
        },
        {
          move: "Resolva −3x + 12 = 0. Então −3x = −12 e x = 4. A reta cruza o eixo horizontal em (4, 0).",
          why:
            "O cruzamento no eixo horizontal é onde y é zero. Você precisa resolver para achar. Não pode ler da constante.",
        },
      ],
      answer: "coeficiente angular −3; interseção y (0, 12); interseção x (4, 0)",
    },
    {
      id: "w3",
      prompt:
        "Um plano de celular custa £12 por mês mais £0,10 por gigabyte. Um segundo custa £20 por mês sem cobrança de dados. Escreva o custo mensal para g gigabytes. Diga quando o primeiro plano é mais barato.",
      steps: [
        {
          move: "Escreva o primeiro custo como 12 + 0,10g. Escreva o segundo como 20.",
          why:
            "A mensalidade é a interseção. A cobrança por gigabyte é o coeficiente angular. O segundo plano tem coeficiente angular zero. Seu custo não muda com os dados.",
        },
        {
          move: "Iguale-os: 12 + 0,10g = 20. Então 0,10g = 8 e g = 80.",
          why:
            "O ponto de igualdade é o uso em que os dois custos são iguais. É a fronteira entre um ser mais barato e o outro ser mais barato.",
        },
        {
          move: "Teste 50, abaixo de 80. O primeiro custa 17 e o segundo 20. Então o primeiro é mais barato abaixo de 80 gigabytes. Acima de 80 o primeiro custa mais.",
          why:
            "Testar um valor de cada lado do cruzamento mostra qual lado é mais barato. Testar só o cruzamento não diz isso.",
        },
      ],
      answer: "Primeiro: 12 + 0,10g. Segundo: 20. O primeiro é mais barato para g abaixo de 80 gigabytes.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "O coeficiente angular é avanço dividido por subida.",
      whyItFails:
        "Inverter a divisão troca todos os coeficientes angulares. Uma reta inclinada passa a ser relatada como suave. Uma reta por (0, 0) e (2, 6) sobe seis para um avanço de dois. Então seu coeficiente angular é 3. Avanço dividido por subida dá 1/3. Isso descreve uma reta muito mais suave. A variação vertical deve ficar em cima. O coeficiente angular mede a variação de y para uma unidade de x.",
      correction:
        "Escreva subida sobre avanço. Depois coloque as duas diferenças. Confira com um passo. Ande uma unidade à direita. y deve variar pelo coeficiente angular. Uma reta que sobe seis em dois sobe três em um.",
      contrast: {
        wrong: "o coeficiente angular por (0, 0) e (2, 6) é 2 ÷ 6 = 1/3",
        right: "o coeficiente angular por (0, 0) e (2, 6) é 6 ÷ 2 = 3",
      },
    },
    {
      id: "m2",
      belief: "O número c em y = mx + c é a interseção com o eixo x.",
      whyItFails:
        "A constante c é o valor de y quando x = 0. Então é o cruzamento no eixo vertical. Pegue y = 2x + 4. A reta cruza o eixo vertical em 4, não o eixo horizontal. O cruzamento com o eixo horizontal é onde y = 0. Isso resolve para x = −2. Trocar os dois coloca a interseção no eixo errado. Então todo esboço fica errado.",
      correction:
        "Coloque x = 0 para achar a interseção com o eixo y. Coloque y = 0 para achar a interseção com o eixo x. As duas perguntas dão equações diferentes e geralmente números diferentes.",
      contrast: {
        wrong: "y = 2x + 4 cruza o eixo horizontal em 4",
        right: "y = 2x + 4 cruza o eixo vertical em 4 e o eixo horizontal em −2",
      },
    },
    {
      id: "m3",
      belief: "Uma reta perpendicular tem o coeficiente angular recíproco, e o sinal fica igual.",
      whyItFails:
        "Só o recíproco mantém a reta subindo. Ela deveria cair. Então o ângulo não é reto. Os coeficientes angulares de retas perpendiculares se multiplicam por −1. Você precisa do recíproco e da troca de sinal. Uma reta perpendicular a y = 3x tem coeficiente angular −1/3, não 1/3.",
      correction:
        "Inverta o coeficiente angular e troque o sinal. Depois confira o produto: 3 × (−1/3) = −1. Se o produto não for −1, as retas não são perpendiculares.",
      contrast: {
        wrong: "uma reta perpendicular a y = 3x tem coeficiente angular 1/3",
        right: "uma reta perpendicular a y = 3x tem coeficiente angular −1/3, porque 3 × (−1/3) = −1",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Encontre o coeficiente angular da reta por (2, 1) e (5, 10).",
      hint: "Subtraia as coordenadas y e as coordenadas x na mesma ordem, depois divida a variação de y pela variação de x.",
      answer: "3, porque (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3.",
      feedback: {
        correct:
          "A variação vertical é 9 e a horizontal é 3, então a reta sobe três unidades para cada uma unidade à direita.",
        incorrect:
          "A variação de y é 10 − 1 = 9, não 5 − 2 = 3. Divida 9 por 3 para obter o coeficiente angular 3; inverter a divisão daria 1/3.",
      },
    },
    {
      id: "p2",
      prompt: "Diga o coeficiente angular e a interseção y de y = −4x + 7.",
      hint: "Compare a equação com y = mx + c. O sinal pertence ao coeficiente de x.",
      answer: "coeficiente angular −4; interseção y 7",
      feedback: {
        correct:
          "O coeficiente de x é −4, então a reta cai quatro unidades para cada unidade à direita, e a constante 7 é o valor em x = 0.",
        incorrect:
          "O coeficiente angular é o coeficiente inteiro −4, não 4. A interseção y é a constante 7, que é o valor quando x = 0.",
      },
    },
    {
      id: "p3",
      prompt: "Encontre a equação da reta por (2, 11) com coeficiente angular 3.",
      hint: "Substitua x = 2 e y = 11 em y = 3x + c, depois resolva para c.",
      answer: "y = 3x + 5",
      feedback: {
        correct:
          "11 = 3 × 2 + c dá c = 5, e conferir o ponto dá 3 × 2 + 5 = 11.",
        incorrect:
          "O ponto precisa satisfazer a equação: 11 = 6 + c, então c = 5. A equação é y = 3x + 5, não y = 3x + 11.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Encontre o coeficiente angular da reta por (−1, 4) e (3, 12).",
      modelAnswer: "2",
      marking: [
        "Subtrai as coordenadas em ordem consistente: 12 − 4 = 8 e 3 − (−1) = 4.",
        "Divide a variação de y pela variação de x para obter 2.",
      ],
      check: { accepted: ["2", "2/1"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Uma reta tem equação y = 4x − 8. Um aluno diz que sua interseção com o eixo x é −8. Explique por que está errado. Encontre a interseção correta com o eixo x. Diga a interseção com o eixo y.",
      modelAnswer:
        "A constante −8 é a interseção com o eixo y. É o valor de y quando x = 0. Então a reta cruza o eixo vertical em (0, −8). A interseção com o eixo x é onde y = 0. Resolva 4x − 8 = 0. Então 4x = 8 e x = 2. A reta cruza o eixo horizontal em (2, 0). O aluno leu a constante como a interseção errada. As duas interseções respondem a perguntas diferentes. Costumam ser pontos diferentes.",
      marking: [
        "Identifica −8 como interseção y e explica que é o valor em x = 0.",
        "Resolve 4x − 8 = 0 corretamente para obter x = 2.",
        "Afirma as duas interseções como coordenadas ou distingue claramente os eixos.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Uma reta é paralela a y = −2x + 5 e passa por (1, 1). Encontre sua equação.",
      modelAnswer: "y = −2x + 3",
      marking: [
        "Usa o mesmo coeficiente angular −2 porque retas paralelas compartilham o coeficiente angular.",
        "Substitui (1, 1) para achar a interseção 3 e confere o ponto.",
      ],
      check: { accepted: ["y = −2x + 3", "y=-2x+3", "y = -2x + 3"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Um gráfico mostra a reta y = 2x − 1. Diga seu coeficiente angular e sua interseção com o eixo y. Encontre sua interseção com o eixo x. Diga o que o coeficiente angular significa para cada 1 unidade extra de x.",
      modelAnswer:
        "A equação está na forma y = mx + c. Então o coeficiente angular é 2 e a interseção y é (0, −1). A interseção x é onde y = 0. Então 0 = 2x − 1 dá x = 0,5. A reta cruza em (0,5, 0). Um coeficiente angular 2 significa que y sobe 2 quando x sobe 1. A reta sobe 2 unidades para cada 1 unidade à direita.",
      marking: [
        "Lê o coeficiente angular como 2 e a interseção y como (0, −1).",
        "Resolve 2x − 1 = 0 para encontrar a interseção x 0,5.",
        "Explica o coeficiente angular como variação de +2 em y para cada +1 em x.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A distância de um ciclista em relação à casa após t horas é modelada por d = 18t + 5. Um segundo ciclista começa a 20 km de casa e pedala em direção a ela a 12 km por hora, então sua distância é d = 20 − 12t. Encontre quando e onde eles se encontram. Explique o que os coeficientes angulares significam aqui.",
      whyItTransfers:
        "O aluno precisa interpretar duas equações como percursos, reconhecer que um coeficiente angular é positivo e o outro negativo, resolver a interseção e depois traduzir as coordenadas de volta em tempo e distância. A álgebra é a mesma comparação de duas retas, mas os sinais e o significado físico exigem uma decisão que um esboço sozinho não fornece.",
      answer:
        "Iguale 18t + 5 = 20 − 12t. Então 30t = 15, logo t = 0,5 hora, ou 30 minutos. Substitua para achar d = 18 × 0,5 + 5 = 14 km de casa. O coeficiente angular +18 do primeiro ciclista significa que a distância de casa aumenta 18 km a cada hora. O coeficiente angular −12 do segundo significa que a distância de casa diminui 12 km a cada hora, porque o ciclista está indo para casa. Os coeficientes têm sinais opostos porque as distâncias mudam em direções opostas.",
      marking: [
        "Iguala as duas expressões de distância e resolve para t.",
        "Substitui o tempo de volta em uma das equações para obter a distância de encontro.",
        "Explica o coeficiente positivo como afastamento e o negativo como aproximação de casa, com unidades de km por hora.",
        "Afirma o tempo de encontro como 0,5 hora ou 30 minutos e a distância como 14 km.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Diga o coeficiente angular e a interseção y de y = 5x − 2.",
      answer: "coeficiente angular 5; interseção y −2, no ponto (0, −2).",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Encontre o coeficiente angular da reta por (0, 4) e (3, 10).",
      answer: "2, porque (10 − 4) ÷ (3 − 0) = 6 ÷ 3 = 2.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Qual é o coeficiente angular de uma reta perpendicular a y = −1/2 x + 7?",
      answer: "2. O recíproco negativo de −1/2 é 2, e o produto deles é −1.",
      when: "month-later",
    },
  ],

  summary: [
    "Uma reta é um valor inicial mais uma taxa constante. É y = mx + c. Aqui m é o coeficiente angular. c é a interseção com o eixo y.",
    "O coeficiente angular é a variação de y dividida pela variação de x. É uma taxa, então carrega as unidades dos eixos.",
    "A interseção y é o valor em x = 0. Encontre a interseção x resolvendo y = 0. Costuma ser outro ponto.",
    "Dois pontos fixam uma reta. Encontre o coeficiente angular primeiro. Depois coloque um ponto para achar a interseção.",
    "Retas paralelas compartilham o coeficiente angular. Coeficientes perpendiculares se multiplicam por −1. Duas retas se cruzam onde suas equações dão o mesmo y.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Toda reta é descrita por sua equação, seu coeficiente angular e suas duas interseções em palavras, então o gráfico não é a única fonte da relação.",
    },
    {
      need: "low-vision",
      alternative:
        "A subida e o avanço são ditos como diferenças numéricas antes da divisão, e a equação é apresentada no mesmo texto ampliado da prosa, não como uma imagem pequena.",
    },
    {
      need: "colour-vision",
      alternative:
        "As duas retas de uma comparação são distinguidas por suas equações e rótulos, além de qualquer estilo visual, então a tarifa mais barata pode ser identificada sem cor.",
    },
    {
      need: "motor",
      alternative:
        "O aluno digita coeficientes angulares e equações; não é preciso arrastar pontos nem desenhar retas.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Escrito para a OpenMind.",
      reproduction: "none",
      note:
        "Todos os textos de ensino, exemplos, práticas, avaliações e a transferência dos dois ciclistas são originais da OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Escopo citado conforme o conteúdo publicado de matemática do GCSE para gráficos de retas.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Equipa curricular OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-11",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "pt",
      status: "machine",
      translator: "OpenMind research-based Portuguese draft; awaiting native Portuguese teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
