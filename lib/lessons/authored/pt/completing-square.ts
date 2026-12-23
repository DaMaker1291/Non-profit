import type { AuthoredLesson } from "../../../lesson-contract";

// Rascunho em português brasileiro — Batch 44. Nenhum professor nativo de
// português revisou esta versão.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "completing-square",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Matemática GCSE, álgebra: completar o quadrado, pontos de virada e resolução de equações do 2.º grau",
    level: "Etapa-chave 4, nível superior",
    note:
      "Escopo citado a partir do conteúdo publicado de matemática do GCSE. O modelo do pátio, os exemplos, os exercícios, a avaliação, a transferência e a retomada são originais da OpenMind. Nenhum texto de especificação, livro didático ou exame é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Completar o quadrado em uma expressão como x² + bx + c. Escrevê-la como (x + p)² + q. Dizer por que o valor não muda.",
      evidence:
        "Dado x² + 6x + 5, o aluno escreve (x + 3)² − 4, mostra que 9 foi somado dentro do parêntese e subtraído fora, e confere que as duas formas dão 5 quando x é zero.",
    },
    {
      statement:
        "Ler o ponto de virada e o mínimo ou máximo a partir do quadrado completado. Fazer isso mesmo quando o sinal do parêntese é negativo.",
      evidence:
        "Para (x − 4)² − 5, o aluno afirma que o mínimo é −5 e ocorre em x = 4, e explica que o quadrado não pode ser negativo.",
    },
    {
      statement:
        "Resolver uma equação do 2.º grau formando um quadrado perfeito. Tomar as duas raízes quadradas. Conferir a resposta por substituição.",
      evidence:
        "Para x² + 4x + 1 = 0, o aluno chega a (x + 2)² = 3, escreve x = −2 + √3 ou x = −2 − √3, e substitui uma raiz na equação original.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["quadratics", "algebra-expand"],
    check: [
      {
        id: "d1",
        question: "Desenvolva (x + 3)². Mantenha o termo do meio.",
        answer:
          "(x + 3)(x + 3) = x² + 3x + 3x + 9. Isso é x² + 6x + 9. Os dois termos 3x são os produtos cruzados. Junte-os. Não os descarte.",
        targets: ["algebra-expand"],
      },
      {
        id: "d2",
        question:
          "Resolva x² − 5x + 6 = 0 por fatoração. Isso significa escrever como dois parênteses. Diga o que as duas respostas significam no gráfico.",
        answer:
          "Os fatores são (x − 2)(x − 3). Então x = 2 ou x = 3. Esses são os dois pontos em que a curva em U, a parábola, cruza o eixo x.",
        targets: ["quadratics"],
      },
    ],
  },

  introduction: {
    hook:
      "Um pátio é um quadrado de x metros por x metros. Duas faixas correm ao longo de dois lados. Cada faixa tem 3 m de largura. A nova forma é quase um quadrado. Mas há um canto quadrado faltando. As faixas não se encontram ali. O canto faltante mede 3 m por 3 m. Até aqui a área é x² + 3x + 3x. Isso é x² + 6x. O canto faltante é o 9 que completaria o quadrado.",
    why:
      "Muitas lições apresentam completar o quadrado como uma lista de passos. Pegue metade do coeficiente. Eleve ao quadrado. Some. Subtraia. Um aluno pode recitar a lista e ainda usar o número errado. O pátio dá aos passos uma função que você vê. Metade de 6 é a largura de cada faixa. Elevar 3 ao quadrado dá o canto que falta. Somar e subtrair o mesmo 9 muda a escrita, não o valor. Quando a forma faz sentido, o ponto de virada e as raízes vêm dela.",
  },

  explanation: [
    {
      heading: "Um quadrado e duas faixas iguais deixam um canto faltando",
      paragraphs: [
        "x² + 6x não é um quadrado perfeito. Um quadrado perfeito é um parêntese multiplicado por ele mesmo. O x² é um quadrado de lado x. O 6x são duas faixas iguais, cada uma 3x. Uma faixa corre ao longo de cada um de dois lados. Dividir 6 em 3 + 3 não é um truque. As faixas são iguais porque a primeira figura é um quadrado. Então cada faixa recebe metade do coeficiente de x. A forma é um quadrado, duas faixas e um canto faltando. Por isso um único parêntese ainda não pode descrevê-la.",
        "O canto que falta mede 3 m por 3 m. Sua área é 9. Some esse canto e você obtém x² + 6x + 9. Isso é um quadrado de lado x + 3. Desenvolver é multiplicar os parênteses. Desenvolva (x + 3)² e você obtém x² + 3x + 3x + 9. São as mesmas quatro peças: o quadrado, as duas faixas e o canto. A figura e o desenvolvimento descrevem um só objeto. Um confere o outro. O 6 foi dividido por dois porque há duas faixas iguais. Não foi porque 6 é um número amigável.",
      ],
    },
    {
      heading: "Some o canto e depois tire-o de volta",
      paragraphs: [
        "Às vezes a constante já está lá. Em x² + 6x + 5 a constante é 5, não 9. Uma constante é um número sem x. Some 9 para formar o quadrado perfeito. Depois subtraia 9 na mesma hora. Então a escrita é (x² + 6x + 9) − 9 + 5. As duas mudanças se cancelam. O valor é o mesmo para todo x. O parêntese agora é um quadrado perfeito. Os números que sobram podem ser juntados.",
        "A resposta é (x + 3)² − 4. O parêntese é o quadrado completado. O −4 é o que sobrou. O 9 somado é subtraído, e o 5 original entra na conta. O coeficiente é o número na frente de x. A regra cabe em uma linha. Pegue metade do coeficiente de x. Eleve essa metade ao quadrado. Coloque a metade no parêntese. Subtraia o quadrado da constante. Para x² + 6x + 5 a metade é 3. Seu quadrado é 9. Depois 5 − 9 = −4. A forma é (x + 3)² − 4.",
        "O sinal da metade segue o sinal do termo com x. Para x² − 6x a metade é −3. Então o parêntese é (x − 3)². O quadrado que você subtrai ainda é 9. Escrever (x + 3)² para x² − 6x não é um pequeno deslize. Desenvolva e o termo do meio é +6x. O sinal está errado, então a expressão mudou. Uma linha de desenvolvimento pega esse erro. Por isso o método termina com uma conferência, não com uma resposta decorada.",
      ],
    },
    {
      heading: "O quadrado completado mostra o ponto de virada",
      paragraphs: [
        "Um quadrado nunca é negativo. (x + 3)² é zero em x = −3. É positivo em todos os outros pontos. Então (x + 3)² − 4 é pelo menos −4. Ele atinge −4 só quando o parêntese é zero. Isso acontece em x = −3. Então o ponto de virada é (−3, −4). O ponto de virada é o ponto mais baixo ou mais alto da curva. A reta vertical que passa por ele é o eixo de simetria. A curva se espelha dos dois lados dessa reta. Este é um mínimo, e você não precisou de tabela nem de desenho. Quando o quadrado é somado, o número depois do parêntese é o valor mínimo. O número que zera o parêntese é a coordenada x. Seu sinal é o oposto do sinal do parêntese.",
        "Se o quadrado é subtraído, a resposta vira. 5 − (x − 2)² tem máximo 5 em x = 2. O quadrado é pelo menos zero, e você o tira. Então o topo da curva é 5. O sinal na frente do parêntese decide mínimo ou máximo. O sinal dentro do parêntese decide a coordenada x. Mantenha esses dois sinais separados. Essa é a maior parte da habilidade.",
      ],
    },
    {
      heading: "O mesmo movimento resolve equações",
      paragraphs: [
        "Completar o quadrado também resolve equações que não fatoram. Comece com x² + 4x + 1 = 0. Uma equação tem sinal de igual e pede os valores de x que a tornam verdadeira. Escreva o lado esquerdo como (x + 2)² − 3. Passe o −3 para o outro lado: (x + 2)² = 3. Um quadrado igual a 3 tem duas raízes quadradas. Uma raiz quadrada é o número que, elevado ao quadrado, dá o valor. As raízes são +√3 e −√3. Então x + 2 = √3 ou x + 2 = −√3. Isso dá x = −2 + √3 ou x = −2 − √3. Tomar só a raiz positiva perde uma resposta. É a mesma perda de tirar o ± da fórmula resolutiva.",
        "A fórmula resolutiva é este processo feito uma vez com letras. Uma equação do 2.º grau é uma expressão com termo x². Divida por a. Complete o quadrado nos coeficientes gerais. A fórmula aparece com seu ± porque um quadrado tem duas raízes. Por isso a fórmula não precisa de outra prova para ser aceita. É este método com letras em vez de números. O discriminante, a parte sob a raiz, decide se há duas raízes reais distintas, uma raiz real repetida ou nenhuma raiz real. O gráfico mostra o mesmo fato.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.area-model",
      body:
        "x representa o lado do quadrado maior, sem unidade. A figura mostra que x² + 6x + 9 é o quadrado completo de lado x + 3, e (x + 3)² é x + 3 ao quadrado.",
      notation: "x² + 6x + 9 = (x + 3)²",
      caption:
        "O quadrado x² e as duas faixas 3x formam x² + 6x. O 9 marcado fecha o canto. O quadrado completado tem lado x + 3 e área (x + 3)².",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          heightParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          emphasis: ["9"],
        },
        caption:
          "O quadrado x² e as duas faixas 3x formam a figura com falha. Só falta o canto 3 por 3. Ele está desenhado preenchido. Somar seu 9 completa um quadrado de lado x + 3.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x representa um número, sem unidade. A regra mostra que somar e subtrair 9 transforma x² + 6x + 5 em (x + 3)² − 4, um quadrado completo sem mudar o valor.",
      notation: "x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4",
      caption:
        "O 9 entra dentro do quadrado e sai logo em seguida. Em x = 0 as duas formas dão 5. Essa é a conferência de que o valor não mudou.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "x e y representam as coordenadas de um ponto, sem unidade. A figura mostra que y = (x + 3)² − 4 é uma parábola com ponto de virada em (−3, −4), porque o quadrado zera em x = −3.",
      notation: "y = (x + 3)² − 4   ·   ponto de virada (−3, −4)",
      caption:
        "O quadrado é zero em x = −3, então o ponto mais baixo fica ali. O −4 depois do parêntese move a curva inteira 4 unidades para baixo. Então −4 é o valor mínimo.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Escreva x² + 6x + 5 como (x + p)² + q. Diga o ponto de virada.",
      steps: [
        {
          move:
            "Pegue metade do coeficiente de x. Metade de 6 é 3. Então o parêntese é (x + 3).",
          why:
            "O 6x são duas faixas 3x. Metade do coeficiente dá o comprimento somado a x. O parêntese usa essa metade, não o 6 inteiro.",
        },
        {
          move:
            "Eleve a metade ao quadrado: 3² = 9. Some 9 dentro do quadrado e subtraia 9 fora.",
          why:
            "O 9 é o canto que falta. Somá-lo completa o quadrado. Subtrair o mesmo 9 conserva o valor.",
        },
        {
          move:
            "Escreva (x + 3)² para x² + 6x + 9. Depois junte as constantes. (x + 3)² − 9 + 5 = (x + 3)² − 4.",
          why:
            "O parêntese agora é um quadrado perfeito. Os números que sobraram são −9 e o 5 original. Eles se juntam em −4.",
        },
        {
          move:
            "O parêntese é zero em x = −3. Então o mínimo é −4. O ponto de virada é (−3, −4).",
          why:
            "Um quadrado nunca é negativo. O menor valor é a constante depois do parêntese. A coordenada x zera o parêntese.",
        },
      ],
      answer: "(x + 3)² − 4; ponto de virada (−3, −4), um mínimo.",
    },
    {
      id: "w2",
      prompt:
        "Escreva x² − 8x + 11 na forma de quadrado completado. Diga seu valor mínimo.",
      steps: [
        {
          move: "Pegue metade de −8 para obter −4. Então o parêntese é (x − 4).",
          why:
            "O sinal da metade segue o sinal do termo com x. (x + 4) daria +8x no termo do meio. Esse sinal está errado.",
        },
        {
          move: "Eleve −4 ao quadrado para obter 16. Some 16 e subtraia 16.",
          why:
            "O quadrado de uma metade negativa é positivo. O canto que falta tem área 16. Somar e subtrair o mesmo número conserva o valor.",
        },
        {
          move: "Escreva (x − 4)² − 16 + 11. Isso é (x − 4)² − 5.",
          why:
            "Os três primeiros termos formam o quadrado completado. Os dois números se juntam em −5.",
        },
        {
          move:
            "O parêntese é zero em x = 4. Então o mínimo é −5, no ponto (4, −5).",
          why:
            "O quadrado é zero em x = 4 e positivo nos outros pontos. Isso torna a expressão inteira menor ali.",
        },
      ],
      answer: "(x − 4)² − 5; mínimo −5 em x = 4, ponto de virada (4, −5).",
    },
    {
      id: "w3",
      prompt: "Resolva x² + 4x + 1 = 0 completando o quadrado.",
      steps: [
        {
          move: "Metade de 4 é 2. Então comece com (x + 2)².",
          why:
            "O 4 se divide em duas faixas iguais 2x. Por isso o parêntese usa 2, não 4.",
        },
        {
          move:
            "Some 4 e subtraia 4. Então x² + 4x + 1 vira (x + 2)² − 4 + 1. Isso é (x + 2)² − 3.",
          why:
            "O 4 completa o quadrado. O mesmo 4 sai, e o 1 original entra no −3.",
        },
        {
          move:
            "Iguale o quadrado a zero: (x + 2)² − 3 = 0. Então (x + 2)² = 3.",
          why:
            "Passar o número isola o quadrado. As duas raízes podem ser tiradas dessa forma.",
        },
        {
          move:
            "Tome as duas raízes: x + 2 = √3 ou x + 2 = −√3. Então x = −2 + √3 ou x = −2 − √3.",
          why:
            "Tanto √3 quanto −√3 têm quadrado 3. Tomar uma raiz perderia uma solução.",
        },
      ],
      answer: "x = −2 + √3 ou x = −2 − √3.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "(x + 3)² é x² + 9, porque elevar o parêntese ao quadrado eleva cada parte ao quadrado.",
      whyItFails:
        "Elevar um parêntese ao quadrado é multiplicar o parêntese inteiro por ele mesmo. (x + 3)(x + 3) = x² + 3x + 3x + 9. Os dois termos 3x são as faixas do pátio. Descartá-los remove todo o termo do meio. Em x = 1 o quadrado correto é 16. x² + 9 dá 10. Então a regra já falha em um valor que você pode conferir.",
      correction:
        "Escreva o parêntese duas vezes. Multiplique cada termo do primeiro por cada termo do segundo. O resultado tem termo do meio a menos que os produtos cruzados se cancelem. Eles só se cancelam em uma diferença de dois quadrados.",
      contrast: {
        wrong: "(x + 3)² = x² + 9",
        right: "(x + 3)² = x² + 6x + 9",
      },
    },
    {
      id: "m2",
      belief:
        "x² + 6x + 5 vira (x + 3)² − 9. A razão dada: o 9 é o número subtraído.",
      whyItFails:
        "A subtração remove o canto que foi somado. Mas o +5 original fica de fora. Então a expressão não é mais igual à que você começou. Coloque x = 0 nas duas. A original dá 5. (x + 3)² − 9 dá 0. O número que sobra deve incluir o 5 e o 9 subtraído.",
      correction:
        "Depois de completar o quadrado, junte todos os números que sobraram. Aqui −9 + 5 = −4. Então a forma é (x + 3)² − 4. Coloque x = 0: 9 − 4 = 5, como esperado.",
      contrast: {
        wrong: "x² + 6x + 5 = (x + 3)² − 9",
        right: "x² + 6x + 5 = (x + 3)² − 4",
      },
    },
    {
      id: "m3",
      belief:
        "O parêntese para x² − 6x + 5 é (x + 3)². A razão dada: metade de 6 é 3.",
      whyItFails:
        "Metade de −6 é −3, não +3. O sinal pertence ao termo com x, então entra no parêntese. Desenvolva (x + 3)² e o termo do meio é +6x. A original tem −6x. Esse sinal está errado. A conferência por desenvolvimento encontra isso antes de usar a forma errada.",
      correction:
        "Pegue metade do coeficiente com sinal: −6 ÷ 2 = −3. Então o parêntese é (x − 3)². Desenvolva o candidato. O termo do meio deve voltar com o sinal original.",
      contrast: {
        wrong: "x² − 6x + 5 = (x + 3)² − 4",
        right: "x² − 6x + 5 = (x − 3)² − 4",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Escreva x² + 10x + 7 na forma de quadrado completado. Diga o valor mínimo.",
      hint:
        "Metade de 10 é 5, então comece com (x + 5)². Eleve 5 ao quadrado, depois some e subtraia esse valor antes de juntar as constantes.",
      answer: "(x + 5)² − 18; o mínimo é −18 em x = −5.",
      feedback: {
        correct:
          "Você dividiu 10 por dois, elevou 5 ao quadrado para obter 25, e juntou −25 + 7 para deixar −18. O parêntese é zero em x = −5, então −18 é o mínimo.",
        incorrect:
          "O parêntese deve ser (x + 5)² e o quadrado subtraído é 25. Juntar −25 com o 7 original dá −18, não 7 nem −25.",
      },
    },
    {
      id: "p2",
      prompt: "Escreva x² − 4x + 1 na forma de quadrado completado. Diga seu ponto de virada.",
      hint:
        "Metade de −4 é −2, então o parêntese usa sinal de menos. Eleve −2 ao quadrado para obter 4, depois some e subtraia 4.",
      answer: "(x − 2)² − 3; o ponto de virada é (2, −3), um mínimo.",
      feedback: {
        correct:
          "O parêntese é (x − 2)² e as constantes se juntam em −3. O parêntese é zero em x = 2, então o mínimo é −3.",
        incorrect:
          "Metade de −4 é −2, então o parêntese é (x − 2), não (x + 2). Depois de subtrair 4 e somar o 1 original, a constante é −3.",
      },
    },
    {
      id: "p3",
      prompt: "Resolva x² + 6x + 2 = 0 completando o quadrado.",
      hint:
        "Metade de 6 é 3. Escreva (x + 3)², subtraia 9 e inclua o 2 original. Depois isole o quadrado e tome as duas raízes.",
      answer: "(x + 3)² = 7, logo x = −3 + √7 ou x = −3 − √7.",
      feedback: {
        correct:
          "Completar o quadrado dá (x + 3)² − 7 = 0. Tomar as duas raízes quadradas dá as duas soluções exatas.",
        incorrect:
          "O quadrado completado é (x + 3)² − 7, não (x + 3)² − 9. Depois de passar o 7, tome as raízes positiva e negativa; senão uma solução se perde.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Que número você soma e subtrai para completar o quadrado de x² + 12x?",
      modelAnswer: "36",
      marking: [
        "Pega metade do coeficiente 12 para obter 6.",
        "Eleva a metade ao quadrado para obter 36, que é o canto que falta.",
      ],
      check: {
        accepted: ["36", "36.0", "36,0"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "x² − 10x + 27 é escrito como (x − 5)² + q. Qual é o valor mínimo?",
      modelAnswer: "2",
      marking: [
        "Completa o quadrado: (x − 5)² − 25 + 27 = (x − 5)² + 2.",
        "Lê o mínimo como a constante depois do quadrado, que é 2.",
      ],
      check: {
        accepted: ["2", "2.0"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Somar 9 e depois subtrair 9 soma zero. Explique por que x² + 6x + 5 não muda. Diga por que (x + 3)² não é x² + 9. Use uma substituição para cada ponto.",
      modelAnswer:
        "Somar 9 e subtrair 9 é somar zero. Então o valor é o mesmo para todo x: x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4. Em x = 0 a original dá 5. A forma completada dá 9 − 4. Isso também é 5. Mas (x + 3)² significa (x + 3)(x + 3). Isso desenvolve para x² + 3x + 3x + 9. Então é x² + 6x + 9, não x² + 9. Em x = 1 o parêntese dá 16. x² + 9 dá 10. Os termos cruzados não são opcionais.",
      marking: [
        "Explica que somar e subtrair o mesmo número é somar zero, então o valor não muda.",
        "Mostra a forma (x + 3)² − 4 e uma substituição que concorda com a original.",
        "Desenvolve (x + 3)² para x² + 6x + 9, nomeando os dois termos cruzados.",
        "Usa uma substituição numérica para mostrar que x² + 9 não é igual ao quadrado.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "O gráfico de y = (x + 3)² − 4 tem um ponto de virada. Diga suas coordenadas e seu eixo de simetria. Explique como o quadrado completado mostra que −4 é o mínimo.",
      modelAnswer:
        "O ponto de virada é (−3, −4). O eixo de simetria é a reta vertical x = −3 que passa por esse ponto. Um quadrado nunca é negativo. Então (x + 3)² é pelo menos 0 para todo x. Some −4, e y é pelo menos −4. O valor −4 é atingido quando x + 3 = 0. Isso é x = −3. Então −4 é o mínimo, não apenas um ponto da curva.",
      marking: [
        "Afirma o ponto de virada (−3, −4).",
        "Dá o eixo de simetria x = −3.",
        "Explica que (x + 3)² nunca é negativo, então y é pelo menos −4 e atinge esse valor em x = −3.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Um teatro modela seu lucro mensal, em centenas de libras, como P = 80x − 2x² − 600, onde x é o preço do ingresso em libras. Complete o quadrado para encontrar o preço que maximiza o lucro. Diga o lucro máximo. Explique por que −2 deve ser colocado em evidência primeiro.",
      whyItTransfers:
        "A equação tem coeficiente principal −2 e descreve um máximo, não um mínimo, então o aluno deve fatorar antes de completar o quadrado e interpretar o parêntese negativo corretamente. O contexto também exige a resposta em libras e como preço, não apenas como ponto algébrico.",
      answer:
        "P = −2(x² − 40x + 300) = −2((x − 20)² − 100) = −2(x − 20)² + 200. O parêntese é zero em x = 20, e o coeficiente negativo faz do ponto de virada um máximo, então o lucro máximo é 200 centenas de libras, ou £20.000, com ingresso de £20. O −2 é colocado em evidência primeiro porque a regra de completar o quadrado supõe coeficiente principal 1; deixá-lo dentro faria o parêntese desenvolver para −2x² em vez de x².",
      marking: [
        "Coloca −2 em evidência antes de completar o quadrado.",
        "Obtém P = −2(x − 20)² + 200.",
        "Lê o máximo como 200 centenas de libras, ou £20.000.",
        "Diz que o ingresso é £20 e explica por que o coeficiente negativo torna isso um máximo.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Escreva x² + 8x + 7 na forma de quadrado completado.",
      answer: "(x + 4)² − 9, porque metade de 8 é 4 e 7 − 16 = −9.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Resolva (x − 2)² = 5, dando as duas raízes.",
      answer: "x = 2 + √5 ou x = 2 − √5; os dois sinais são necessários porque ambos têm quadrado 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Escreva x² − 12x + 32 na forma de quadrado completado e diga seu ponto de virada.",
      answer:
        "(x − 6)² − 4, então o ponto de virada é (6, −4) e é um mínimo.",
      when: "month-later",
    },
  ],

  summary: [
    "x² + bx é um quadrado de lado x com duas faixas iguais. Metade de b é a largura da faixa. Elevar essa metade ao quadrado dá o canto que falta.",
    "Para completar o quadrado, some o canto dentro do parêntese. Subtraia o mesmo número fora. Depois junte as constantes.",
    "A forma (x + p)² + q tem ponto de virada em (−p, q). Um quadrado nunca é negativo. Então q é um mínimo quando o parêntese é somado. É um máximo quando o parêntese é subtraído.",
    "Resolver assim forma um quadrado perfeito e toma as duas raízes. Um número positivo tem uma raiz quadrada positiva e uma negativa.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Toda expressão de quadrado completado é lida em palavras e símbolos: “x mais três, tudo ao quadrado, menos quatro”, para que o parêntese e a constante subtraída não sejam confundidos com termos separados.",
    },
    {
      need: "dyslexia",
      alternative:
        "O método é apresentado em quatro passos curtos e rotulados — metade, quadrado, ajuste, leitura — com uma linha por passo em vez de um bloco denso de símbolos.",
    },
    {
      need: "colour-vision",
      alternative:
        "O modelo de área do plano rotula o 9 marcado com seu valor e também o sombreia, então o canto somado é identificável sem depender de cor.",
    },
    {
      need: "motor",
      alternative:
        "Todas as respostas são digitadas em caixas de texto comuns; a figura é somente leitura e não exige arrastar nem movimento preciso do ponteiro.",
    },
    {
      need: "low-vision",
      alternative:
        "A figura e sua legenda usam o mesmo tamanho de texto da explicação, e a legenda informa o quadrado completado em palavras para quem não consegue ler o desenho.",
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
        "Todo o texto de ensino, o modelo do pátio, os exemplos, os exercícios, a avaliação, a transferência e a retomada são originais da OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Escopo citado a partir do conteúdo publicado de matemática do GCSE para álgebra e equações do 2.º grau.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Equipa curricular OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-12",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "pt",
      status: "machine",
      translator:
        "OpenMind research-based Portuguese draft; awaiting native Portuguese teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
