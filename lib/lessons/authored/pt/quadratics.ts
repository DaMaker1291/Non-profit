import type { AuthoredLesson } from "../../../lesson-contract";

// Rascunho em português brasileiro — Batch 44. Nenhum professor nativo de
// português revisou esta versão. O registro de tradução diz isso, a página
// mostra o aviso bilíngue e reports/PORTUGUESE_REVIEW.md lista o que verificar.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "quadratics",
  version: "1.1.0",
  subject: "maths",
  curriculum: {
    reference: "Matemática GCSE, álgebra: equações do 2.º grau e gráficos",
    level: "Etapa-chave 4, GCSE Higher",
    note:
      "Escopo citado a partir do conteúdo publicado de matemática do GCSE. Nenhum texto de especificação ou livro didático é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Resolver uma equação do 2.º grau por fatoração. Explicar por que um produto igual a zero se separa em duas equações mais simples.",
      evidence:
        "Dado x² + 5x + 6 = 0, o aluno escreve os dois fatores, iguala cada fator a zero e explica que um produto só é zero quando pelo menos um fator é zero.",
    },
    {
      statement:
        "Decidir se uma equação do 2.º grau tem duas, uma ou nenhuma solução real. Usar o discriminante para decidir. Ligar essa contagem ao gráfico.",
      evidence:
        "Para x² − 4x + 5 = 0, o aluno calcula o discriminante como −4, afirma que não há raízes reais e diz que a parábola não cruza o eixo x.",
    },
    {
      statement:
        "Transformar uma figura ou uma situação real em uma equação do 2.º grau. Rejeitar uma solução que a situação não permite.",
      evidence:
        "Para um retângulo cujo comprimento tem 5 cm a mais que a largura e cuja área é 24 cm², o aluno monta x(x + 5) = 24, resolve e rejeita a raiz negativa porque um comprimento não pode ser negativo.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["algebra-expand", "straight-lines"],
    check: [
      {
        id: "d1",
        question: "Desenvolva (x + 2)(x + 3).",
        answer:
          "x² + 5x + 6. Cada termo do primeiro parêntese multiplica cada termo do segundo. Depois os dois termos com x se juntam.",
        targets: ["algebra-expand"],
      },
      {
        id: "d2",
        question:
          "Como é o gráfico de y = x²? Onde ele cruza o eixo x?",
        answer:
          "É uma curva em forma de U, chamada parábola. O ponto mais baixo fica na origem. Ela toca o eixo x em x = 0. Não cruza em nenhum outro ponto.",
        targets: ["straight-lines", "quadratics"],
      },
    ],
  },

  introduction: {
    hook:
      "Um jardim retangular tem 5 m a mais de comprimento do que de largura. Sua área é 24 m². Você poderia chutar a largura e testar. Há um caminho melhor. Chame a largura de x. A área é x(x + 5). Iguale isso a 24. A equação que aparece é do 2.º grau. Resolvê-la dá a única largura que funciona.",
    why:
      "Uma equação do 2.º grau não é uma fórmula para decorar. É uma ligação entre duas quantidades. Uma depende do quadrado da outra. Por isso seu gráfico é uma curva, não uma reta. A curva pode cruzar o eixo x duas vezes, uma vez ou nenhuma. Esses cruzamentos são as soluções. A forma fatorada, o quadrado completado e o discriminante leem a mesma curva. Cada um responde a uma pergunta diferente. Esta lição ensina o que cada um informa. Assim, um método novo ainda é um problema que você consegue começar.",
  },

  explanation: [
    {
      heading: "Uma equação do 2.º grau descreve uma curva. As raízes são os pontos em que a curva encontra o eixo",
      paragraphs: [
        "Uma expressão do 2.º grau tem um termo x² como maior potência. Um exemplo é x² + 5x + 6. Seu gráfico é uma parábola. É uma curva suave em forma de U. Ela abre para cima quando o coeficiente de x² é positivo. Abre para baixo quando esse coeficiente é negativo. Coeficiente é o número na frente da letra. As soluções da equação são os valores de x em que a curva cruza o eixo x. Nesses pontos a expressão vale zero. Esses valores também são chamados de raízes. Uma curva pode cruzar duas vezes, tocar uma vez ou não encontrar o eixo. Por isso uma equação do 2.º grau pode ter duas, uma ou nenhuma solução real. Uma solução real é um valor que você pode marcar na reta.",
        "Essa imagem confere toda resposta algébrica. Se a fatoração dá duas raízes, a parábola deve cruzar nesses dois valores. O discriminante é um número formado pelos coeficientes. Ele é b² − 4ac. Ele diz quantas raízes reais existem. Um discriminante negativo significa que a curva fica acima do eixo ou abaixo dele. Uma resposta que discorda do gráfico não é um pequeno deslize: uma das duas descrições está errada. Essa discordância é a informação de que você precisa. Os cruzamentos também têm nome. São as interseções com o eixo x.",
      ],
    },
    {
      heading: "A fatoração funciona porque um produto só é zero quando um fator é zero",
      paragraphs: [
        "Esse fato se chama propriedade do produto nulo. Se dois números multiplicados dão zero, pelo menos um deles deve ser zero. Suponha (x + 2)(x + 3) = 0. Então um parêntese deve ser zero. Ou x + 2 é zero, ou x + 3 é zero. Isso dá x = −2 ou x = −3. O passo não é um truque com o sinal de igual. É um fato da multiplicação. Ele transforma uma equação do 2.º grau em duas equações do 1.º grau. Uma equação do 1.º grau tem x apenas na primeira potência.",
        "Fatorar escreve uma soma como produto. É o inverso de desenvolver, que multiplica os parênteses. Desenvolva (x + 2)(x + 3). Você obtém x² + 5x + 6. Então uma expressão do 2.º grau pode ser escrita de volta como produto. O termo constante e o coeficiente do termo do meio devem vir do mesmo par. O termo constante é o número sem letra. O par deve ter produto igual à constante. Também deve ter soma igual ao coeficiente de x. Quando o coeficiente de x² não é 1, o par também precisa dar conta dele. Por isso desenvolver os fatores de volta é uma verificação necessária: é assim que você sabe se estão certos.",
      ],
    },
    {
      heading: "Completar o quadrado e o discriminante respondem a perguntas diferentes",
      paragraphs: [
        "Completar o quadrado reescreve a expressão em torno do seu ponto de virada. O ponto de virada é o ponto mais baixo ou mais alto da curva. Pegue metade do coeficiente de x. Eleve ao quadrado. Some e subtraia esse valor, para não mudar a expressão. Agora x² + 6x + 5 é (x + 3)² − 4. O parêntese mostra o menor valor: ele é −4, em x = −3. Esse ponto se chama vértice. Um máximo é o maior valor. Um mínimo é o menor. Use essa forma quando a pergunta pedir um máximo ou um mínimo. Ela também responde a uma pergunta sobre o ponto de virada. A reta vertical que passa pelo vértice é o eixo de simetria. A curva é uma imagem espelhada dos dois lados.",
        "O discriminante informa quantas raízes reais existem. Você não precisa encontrá-las. Ele é b² − 4ac, o mesmo número de antes. A raiz quadrada de um número é o valor que, elevado ao quadrado, dá esse número. Um valor positivo dá duas raízes. Zero dá uma raiz repetida. Uma raiz repetida é um valor usado duas vezes. Um valor negativo não dá raízes reais. Ele é uma conferência do gráfico e da fatoração. Não substitui nenhum dos dois. Um aluno que conhece as três formas pode escolher a que a pergunta pede. Não precisa usar o único método de que se lembra.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x representa um número, sem unidade. A igualdade mostra que x ao quadrado mais 5x mais 6 se fatora em (x + 2)(x + 3), e as raízes são −2 e −3.",
      notation: "x² + 5x + 6 = (x + 2)(x + 3)",
      caption:
        "Desenvolver o lado direito devolve exatamente o lado esquerdo. Uma raiz é um valor que zera um parêntese. Então as raízes são −2 e −3. Não são +2 e +3.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x representa um número, sem unidade. A regra mostra que (x + 2)(x + 3) dá x ao quadrado mais 5x mais 6, somando os quatro produtos x², 2x, 3x e 6.",
      notation: "(x + 2)(x + 3) = x² + 2x + 3x + 6 = x² + 5x + 6",
      caption:
        "Cada termo do primeiro parêntese encontra cada termo do segundo. Os quatro produtos são x², 2x, 3x e 6. Os dois termos com x são produtos diferentes que se somam. Por isso o coeficiente do meio é 5.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "a, b e c são os coeficientes, sem unidade; x representa a raiz, sem unidade. A fórmula mostra que x = (−b ± √(b² − 4ac)) / 2a usa a raiz quadrada e o discriminante Δ = b² − 4ac.",
      notation: "x = (−b ± √(b² − 4ac)) / 2a   ·   Δ = b² − 4ac",
      caption:
        "Um discriminante positivo dá duas raízes reais. Zero dá uma raiz repetida. Um discriminante negativo não dá raízes reais. A fórmula ainda funciona. Mas a raiz quadrada de um número negativo não é real.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Resolva x² + 5x + 6 = 0 por fatoração.",
      steps: [
        {
          move:
            "Procure dois números. Eles devem ter produto 6 e soma 5. Aqui são 2 e 3.",
          why:
            "A constante é o produto dos dois números dos parênteses. O coeficiente de x é a soma deles. Confira as duas condições antes de escrever os parênteses. Isso evita um par que só satisfaz uma delas.",
        },
        {
          move: "Escreva a equação como (x + 2)(x + 3) = 0.",
          why:
            "Desenvolver devolve x² + 5x + 6. Então a forma fatorada é equivalente. A equação não mudou. Só mudou a forma de escrever.",
        },
        {
          move:
            "Use a propriedade do produto nulo. Faça x + 2 = 0. Faça x + 3 = 0. Então x = −2 ou x = −3.",
          why:
            "Um produto só é zero quando um fator é zero. Então cada parêntese dá uma equação do 1.º grau. Resolver as duas dá as duas raízes. As raízes são negativas porque cada parêntese é igualado a zero.",
        },
      ],
      answer: "x = −2 ou x = −3",
    },
    {
      id: "w2",
      prompt:
        "Um retângulo tem 5 cm a mais de comprimento do que de largura. Sua área é 24 cm². Qual é a largura?",
      steps: [
        {
          move:
            "Seja a largura x. O comprimento é x + 5. Escreva a equação da área x(x + 5) = 24.",
          why:
            "A área é largura vezes comprimento. Nomeie a largura primeiro. Depois o comprimento pode ser escrito com a mesma variável. Assim a equação tem uma incógnita, não duas.",
        },
        {
          move:
            "Desenvolva e reorganize: x² + 5x − 24 = 0. Depois fatore como (x + 8)(x − 3) = 0.",
          why:
            "A equação precisa ser igual a zero primeiro. Só então você pode usar a propriedade do produto nulo. 8 e −3 têm produto −24. Também têm soma 5.",
        },
        {
          move:
            "Resolva os fatores: x = −8 ou x = 3. Rejeite −8. Uma largura não pode ser negativa. Então a largura é 3 cm.",
          why:
            "Os dois valores resolvem a álgebra. Só um descreve este retângulo. Conferir a resposta com a situação faz parte de resolver um problema modelado. Não é um extra opcional.",
        },
      ],
      answer: "A largura é 3 cm, então o comprimento é 8 cm.",
    },
    {
      id: "w3",
      prompt:
        "Para x² − 6x + 10 = 0, use o discriminante. Diga quantas raízes reais existem. Explique o que isso significa no gráfico.",
      steps: [
        {
          move: "Anote a = 1, b = −6 e c = 10. Depois substitua em b² − 4ac.",
          why:
            "O discriminante só funciona na forma ax² + bx + c = 0. Leia os coeficientes primeiro, com seus sinais. Isso evita um erro de sinal antes de começar. Aqui b é −6, não 6.",
        },
        {
          move: "Calcule Δ = (−6)² − 4(1)(10) = 36 − 40 = −4.",
          why:
            "Um discriminante negativo coloca um número negativo dentro da raiz. Nenhum número real ao quadrado dá −4. Então a fórmula não pode dar uma raiz real.",
        },
        {
          move:
            "O discriminante é −4. Então não há raízes reais. A parábola não cruza o eixo x. Seu vértice fica acima do eixo.",
          why:
            "O sinal do discriminante conta os cruzamentos. Positivo dá dois. Zero dá um. Negativo não dá nenhum. O quadrado completado mostra o mesmo fato. Essa forma é (x − 3)² + 1. Seu menor valor é 1, em x = 3.",
        },
      ],
      answer:
        "Não há raízes reais, porque o discriminante é −4. A parábola não cruza o eixo x.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Se (x + 2)(x + 3) = 6, então x + 2 = 6. Ou x + 3 = 6.",
      whyItFails:
        "A propriedade do produto nulo precisa de um produto igual a zero. Seis tem muitos pares de fatores. Então um produto igual a 6 não obriga nenhum parêntese a valer 6. Reorganize a equação primeiro. Um lado precisa ser zero antes de separar os fatores.",
      correction:
        "Passe todos os termos para um lado primeiro. Desenvolva e simplifique. Depois fatore a expressão que é igual a zero. Só então iguale cada fator a zero.",
      contrast: {
        wrong: "(x + 2)(x + 3) = 6, logo x = 4 ou x = 3",
        right: "x² + 5x + 6 = 6 vira x² + 5x = 0, logo x(x + 5) = 0 e x = 0 ou x = −5",
      },
    },
    {
      id: "m2",
      belief:
        "As raízes de (x + 2)(x + 3) = 0 são 2 e 3.",
      whyItFails:
        "Uma raiz é o valor que zera um parêntese. O parêntese x + 2 é zero quando x é −2. Não é zero quando x é +2. Ler os números dentro dos parênteses como raízes inverte todos os sinais.",
      correction:
        "Iguale cada parêntese a zero. Resolva essa pequena equação. A raiz tem o sinal oposto ao número do parêntese.",
      contrast: {
        wrong: "as raízes são 2 e 3",
        right: "x + 2 = 0 dá x = −2, e x + 3 = 0 dá x = −3",
      },
    },
    {
      id: "m3",
      belief:
        "Uma equação do 2.º grau sempre tem duas soluções. Então uma resposta com uma raiz deve estar incompleta.",
      whyItFails:
        "Uma raiz repetida ainda é um valor. Um discriminante negativo não dá nenhuma raiz real. O número de soluções reais é uma propriedade da curva. Não é uma regra de que toda equação do 2.º grau dá dois números diferentes.",
      correction:
        "Use o discriminante ou o gráfico primeiro. Decida quantas raízes reais existem. Se o discriminante for zero, diga que há uma raiz repetida. Se for negativo, diga que não há raízes reais.",
      contrast: {
        wrong: "toda equação do 2.º grau tem duas raízes diferentes",
        right: "x² − 4x + 4 = (x − 2)² tem uma raiz repetida, x = 2",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Fatore e resolva x² + 7x + 12 = 0.",
      hint:
        "Procure dois números com produto 12 e soma 7. Escreva os parênteses primeiro, depois iguale cada parêntese a zero.",
      answer: "(x + 3)(x + 4) = 0, logo x = −3 ou x = −4.",
      feedback: {
        correct:
          "3 e 4 têm produto 12 e soma 7, e igualar cada parêntese a zero dá as duas raízes negativas.",
        incorrect:
          "Confira as duas condições: o par deve ter produto 12 e soma 7. Lembre que um parêntese igual a zero dá o sinal oposto para x.",
      },
    },
    {
      id: "p2",
      prompt: "Resolva x² − 4x = 0.",
      hint:
        "Há um fator comum x nos dois termos. Coloque-o em evidência antes de procurar dois parênteses.",
      answer: "x(x − 4) = 0, logo x = 0 ou x = 4.",
      feedback: {
        correct:
          "Colocar o fator comum em evidência dá um produto igual a zero, então uma raiz é zero e a outra vem de x − 4 = 0.",
        incorrect:
          "Não divida os dois lados por x: isso perde a solução x = 0. Fatore, para que os dois fatores continuem visíveis.",
      },
    },
    {
      id: "p3",
      prompt:
        "A altura de uma bola, em metros, após t segundos é h = 12t − 5t². Quando ela volta ao chão?",
      hint:
        "O chão é h = 0. Fatore o lado direito colocando t em evidência e resolva os dois fatores.",
      answer: "t(12 − 5t) = 0, logo t = 0 ou t = 2,4 segundos.",
      feedback: {
        correct:
          "As duas soluções são o lançamento e a chegada ao chão. A pergunta pede quando ela volta, então a solução não nula é 2,4 segundos.",
        incorrect:
          "As duas soluções são matematicamente válidas, mas t = 0 é o lançamento. A volta ao chão é a outra raiz.",
      },
    },
    {
      id: "p4",
      prompt:
        "Use o discriminante em 2x² + 3x + 5 = 0. Quantas raízes reais existem? Não resolva a equação.",
      hint:
        "Identifique a = 2, b = 3 e c = 5. Calcule b² − 4ac e leia o sinal; não calcule a raiz quadrada.",
      answer:
        "Δ = 3² − 4(2)(5) = 9 − 40 = −31. Como o discriminante é negativo, não há raízes reais.",
      feedback: {
        correct:
          "Você usou o discriminante como contagem de raízes reais: negativo significa que a parábola nunca cruza o eixo x, então nenhum valor real de x zera a expressão.",
        incorrect:
          "Confira a substituição antes de interpretar o sinal: b² = 9 e 4ac = 4 × 2 × 5 = 40, logo Δ = −31. Um discriminante negativo significa nenhuma raiz real; não significa raízes negativas.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Por que (x + 2)(x + 3) = 0 se resolve igualando cada fator a zero, mas (x + 2)(x + 3) = 6 não? Explique o que torna o zero especial e o que é preciso fazer antes de fatorar a segunda equação.",
      modelAnswer:
        "Zero é especial porque um produto de dois números só é zero quando pelo menos um número é zero. Por isso cada parêntese pode ser igualado a zero, o que dá x = −2 ou x = −3. Seis não é zero: muitos pares de números têm produto 6, então nenhum parêntese é obrigado a valer 6. A equação com 6 precisa ser reorganizada até um lado ficar igual a zero. Só então os fatores podem ser separados.",
      marking: [
        "Afirma a propriedade do produto nulo: um produto só é zero se um fator for zero.",
        "Aplica-a corretamente à equação igual a zero e obtém as duas raízes negativas.",
        "Explica que um produto não nulo não obriga nenhum fator a ser igual a esse produto.",
        "Reconhece que a segunda equação precisa ser reorganizada até zero antes de fatorar.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Resolva x² − 7x + 10 = 0.",
      modelAnswer: "x = 2 ou x = 5",
      marking: [
        "Fatora como (x − 2)(x − 5) = 0.",
        "Iguala cada fator a zero e dá as duas raízes.",
      ],
      check: {
        accepted: ["x = 2 or x = 5", "x=2 or x=5", "2 or 5", "2, 5", "x = 2 ou x = 5", "x=2 ou x=5", "2 ou 5"],
      },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "Quantas raízes reais tem x² − 4x + 5 = 0? Use o discriminante.",
      modelAnswer: "nenhuma raiz real",
      marking: [
        "Substitui a = 1, b = −4 e c = 5 em b² − 4ac.",
        "Interpreta o discriminante negativo como nenhuma raiz real.",
      ],
      check: {
        accepted: ["no real roots", "0 real roots", "zero real roots", "nenhuma raiz real", "sem raízes reais", "0 raízes reais"],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "O gráfico de y = x² − 5x + 6 é uma parábola. Diga suas duas interseções com o eixo x. Use o discriminante para confirmar duas raízes reais. Dê a equação do eixo de simetria.",
      modelAnswer:
        "Fatorar dá (x − 2)(x − 3). Então as interseções com o eixo x são x = 2 e x = 3. O discriminante é b² − 4ac = 25 − 24 = 1. É positivo, então há duas raízes reais distintas. A parábola cruza o eixo x duas vezes. O eixo de simetria fica no meio das raízes. Isso é x = (2 + 3) / 2 = 2,5.",
      marking: [
        "Fatora ou encontra de outro modo as duas interseções 2 e 3.",
        "Calcula o discriminante como 1 e lê um valor positivo como duas raízes reais.",
        "Dá o eixo de simetria x = 2,5, no ponto médio entre as raízes.",
      ],
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Uma passagem retangular tem 2 m a mais de comprimento do que de largura. Sua área é 35 m². Monte uma equação do 2.º grau e resolva. Diga a largura. Explique por que uma solução é rejeitada.",
      modelAnswer:
        "Seja a largura x metros. Então o comprimento é x + 2 metros. Logo x(x + 2) = 35, que dá x² + 2x − 35 = 0. Fatorar dá (x + 7)(x − 5) = 0. Então x = −7 ou x = 5. Uma largura não pode ser negativa. Então a largura é 5 m e o comprimento é 7 m. Conferência: 5 × 7 = 35 m².",
      marking: [
        "Define a largura como x e escreve o comprimento como x + 2, depois monta x(x + 2) = 35.",
        "Reorganiza para x² + 2x − 35 = 0 e fatora corretamente como (x + 7)(x − 5).",
        "Obtém as duas raízes e rejeita −7 com uma razão sobre uma largura física.",
        "Diz que a largura é 5 m e confere a área.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Um palco retangular tem 3 m a mais de comprimento do que de largura. Uma norma de segurança diz que sua área deve ser de pelo menos 40 m². Encontre a menor largura inteira que satisfaz a norma. Explique por que a raiz negativa é rejeitada.",
      whyItTransfers:
        "O contexto é uma restrição de projeto, não uma equação de livro. A desigualdade muda o que conta como resposta aceitável. O aluno ainda precisa montar a equação do 2.º grau, resolvê-la e interpretar as raízes no contexto.",
      answer:
        "Seja a largura x, então x(x + 3) é pelo menos 40. A equação de fronteira x² + 3x − 40 = 0 fatora como (x + 8)(x − 5) = 0, dando x = 5 ou x = −8. A menor largura inteira que atende à norma é 5 m; a raiz negativa é rejeitada porque uma largura não pode ser negativa.",
      marking: [
        "Monta a expressão da área x(x + 3) e escreve a desigualdade ou a equação de fronteira.",
        "Resolve corretamente a equação do 2.º grau e obtém 5 e −8.",
        "Rejeita −8 com uma razão sobre a largura física.",
        "Escolhe 5 como a menor largura inteira que satisfaz a regra da área.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Fatore e resolva x² + 8x + 15 = 0.",
      answer: "(x + 3)(x + 5) = 0, logo x = −3 ou x = −5.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "O que um discriminante negativo diz sobre o gráfico de uma equação do 2.º grau?",
      answer:
        "A parábola não cruza o eixo x, então a equação não tem raízes reais.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Um retângulo tem largura x e comprimento x + 4. Sua área é 21. Monte e resolva a equação, e explique por que uma raiz é rejeitada.",
      answer:
        "x² + 4x − 21 = 0, logo (x + 7)(x − 3) = 0 e x = 3 ou x = −7. A largura deve ser positiva, então x = 3 e o comprimento é 7.",
      when: "month-later",
    },
  ],

  summary: [
    "As raízes de uma equação do 2.º grau são os pontos em que sua parábola encontra o eixo x. Podem ser duas, uma ou nenhuma.",
    "Fatorar transforma um produto igual a zero em duas equações do 1.º grau. Um produto só é zero quando um fator é zero.",
    "Completar o quadrado mostra o ponto de virada. O discriminante informa quantas raízes reais existem.",
    "Em um problema modelado, resolva a álgebra. Depois rejeite qualquer raiz que a situação não permita.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Toda expressão é anunciada em palavras e em símbolos, com os parênteses nomeados, e as raízes do gráfico são descritas como valores no eixo x.",
    },
    {
      need: "dyslexia",
      alternative:
        "Cada exemplo resolvido segue os mesmos três passos rotulados — encontrar o par, escrever os fatores, igualar cada fator a zero — para que a estrutura seja previsível enquanto os números mudam.",
    },
    {
      need: "colour-vision",
      alternative:
        "As regiões do modelo de área são rotuladas com suas expressões e também sombreadas, então nenhuma parte depende de cor.",
    },
    {
      need: "motor",
      alternative:
        "A lição exige digitar ou selecionar, não arrastar; o modelo de área e o gráfico podem ser lidos sem interação.",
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
        "Todas as explicações, exemplos, exercícios e avaliações são originais da OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Escopo citado a partir do conteúdo publicado de matemática do GCSE para álgebra.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Equipa curricular OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-07",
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
      lessonVersion: "1.1.0",
    },
  ],
};
