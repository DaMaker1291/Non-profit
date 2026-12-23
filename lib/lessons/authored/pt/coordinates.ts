import type { AuthoredLesson } from "../../../lesson-contract";

export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "coordinates",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Matemática GCSE, álgebra e gráficos: coordenadas nos quatro quadrantes, gráficos de retas e interseção de duas retas",
    level: "Etapa-chave 3 ao GCSE Foundation",
    note:
      "Escopo citado conforme o conteúdo publicado de matemática do GCSE. Nenhum texto de especificação, livro didático ou aula comercial é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Marcar e ler um par ordenado em qualquer um dos quatro quadrantes. Isso inclui coordenadas negativas. Explicar por que a ordem dos dois números faz parte do endereço.",
      evidence:
        "O aluno coloca (3, -2) três unidades à direita e duas para baixo, distingue de (-3, 2) e de (2, 3), nomeia o quadrante e diz que uma coordenada zero significa nenhum deslocamento naquele eixo.",
    },
    {
      statement:
        "Usar uma equação como regra. Montar uma tabela de valores. Marcar os pontos e uni-los. Decidir por substituição se um ponto dado pertence à reta.",
      evidence:
        "Para y = 2x + 1, o aluno produz os pares (-1, -1), (0, 1), (1, 3) e (2, 5), e rejeita (2, 4) porque 2(2) + 1 = 5, não 4.",
    },
    {
      statement:
        "Distinguir uma reta horizontal de uma vertical. Perguntar qual coordenada a equação fixa. Ler onde duas retas se encontram.",
      evidence:
        "O aluno descreve y = 3 como horizontal na altura 3 e x = -2 como vertical em -2, dá a interseção como (-2, 3) e explica que o cruzamento é o par que satisfaz as duas equações.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["negatives"],
    check: [
      {
        id: "d1",
        question: "Calcule -3 + 5.",
        answer:
          "2. Comece três casas à esquerda do zero. Ande cinco casas para a direita. Você termina duas casas à direita do zero. Marcar uma coordenada negativa é o mesmo movimento ao longo de um eixo.",
        targets: ["negatives"],
      },
      {
        id: "d2",
        question: "Calcule 2 × (-3) + 1.",
        answer:
          "-5. Dobrar três para a esquerda dá seis para a esquerda. Somar um volta uma casa em direção ao zero. É exatamente assim que um x negativo entra em y = 2x + 1.",
        targets: ["negatives"],
      },
    ],
  },

  introduction: {
    hook:
      "Uma cidade é organizada em uma grade. A estação de trem fica no centro. Um amigo manda uma mensagem: 'me encontre em (3, 2)'. Três quadras a leste e duas ao norte é uma cafeteria. Duas quadras a leste e três ao norte é o canal. Os mesmos dois números nomeiam dois lugares diferentes. Coordenadas são um endereço. A ordem é a parte que diz em qual rua você entra primeiro.",
    why:
      "Uma grade transforma um par de números em um lugar. Transforma uma equação em um conjunto de lugares. Por isso os gráficos são úteis. A figura não é enfeite. Ela guarda todos os pares que obedecem a uma regra. Três perguntas tornam qualquer gráfico posterior legível. Qual número é horizontal e qual é vertical? O que significa uma coordenada zero? Qual quantidade a equação fixa? Um aluno que responde a essas três sabe marcar um ponto. Sabe testar se um ponto pertence a uma reta. Sabe distinguir uma reta horizontal de uma vertical. E sabe ler onde duas retas se cruzam. O cruzamento é o mesmo que resolver duas equações ao mesmo tempo.",
  },

  explanation: [
    {
      heading: "Um par é um percurso: primeiro na horizontal, depois na vertical",
      paragraphs: [
        "O primeiro número em (x, y) é a coordenada horizontal. O segundo é a vertical. Comece na origem (0, 0). Então (3, -2) significa andar três casas para a direita e duas para baixo. A ordem segue o alfabeto: x antes de y. Também segue o modo como se lê uma referência de mapa. Leste vem antes de norte. Andar pelo corredor vem antes de subir a escada. Os dois eixos dividem o plano em quatro quadrantes. No canto superior direito, as duas coordenadas são positivas. No superior esquerdo, x é negativo e y é positivo. No inferior esquerdo, as duas são negativas. No inferior direito, x é positivo e y é negativo.",
        "Uma coordenada zero é informação, não um número que falta. (0, 3) significa nenhum movimento horizontal. Então o ponto fica no eixo vertical, três para cima. (4, 0) significa nenhum movimento vertical, então fica no eixo horizontal, quatro para a direita. Por isso os eixos são as retas x = 0 e y = 0. Trocar os dois números reflete o ponto na reta y = x. (2, 5) é dois para a direita e cinco para cima. (5, 2) é cinco para a direita e dois para cima. São lugares diferentes, a menos que os números sejam iguais. Um coeficiente angular ou uma distância lidos do ponto errado também ficarão errados.",
      ],
    },
    {
      heading: "Uma equação é uma regra que diz quais pontos pertencem",
      paragraphs: [
        "y = 2x + 1 não nomeia uma figura. Afirma uma relação. Escolha um x, dobre-o e some um. O resultado é o y que pertence a ele. Escolha x = -1, 0, 1 e 2. Então y = -1, 1, 3 e 5. Os quatro pares satisfazem a regra. São (-1, -1), (0, 1), (1, 3) e (2, 5). Marque esses pares e una-os. Você obtém uma reta. A retidão é um fato sobre a regra. Cada passo de 1 em x soma um 2 constante em y. Uma curva que passa pelos pontos de uma regra linear mostra um erro de conta na tabela. Não é uma descoberta sobre a regra.",
        "Um ponto pertence à reta exatamente quando suas duas coordenadas satisfazem a equação. Teste (2, 4). Substitua x = 2: 2(2) + 1 = 5. O y do ponto é 4. Então (2, 4) não pertence à reta. Fica uma unidade abaixo de (2, 5). O teste não é opcional. Um gráfico lido a olho pode errar por uma unidade da grade. Uma tabela pode conter um erro, e a figura então o desenha fielmente. A interseção com o eixo vertical é o ponto em que x = 0. Aqui é (0, 1). A reta cruza o eixo horizontal onde y = 0. Encontre isso resolvendo 2x + 1 = 0. Não leia da tabela.",
      ],
    },
    {
      heading: "Retas horizontais e verticais fixam uma coordenada",
      paragraphs: [
        "Uma reta cuja equação contém só y fixa a altura. Todo ponto de y = 3 tem y = 3, qualquer que seja seu x. Então (0, 3), (2, 3) e (-1, 3) pertencem a ela. A reta é horizontal. Uma reta cuja equação contém só x fixa a posição horizontal. Todo ponto de x = -2 tem x = -2. Então (-2, 0), (-2, 3) e (-2, -1) pertencem a ela. A reta é vertical. A letra da equação diz qual coordenada está presa. A coordenada presa decide a direção. Um y preso significa reta horizontal. Um x preso significa reta vertical.",
        "Também é por isso que os eixos têm essas equações. O eixo horizontal é y = 0. O eixo vertical é x = 0. Não são duas retas a mais para memorizar. Os eixos são as retas em que uma coordenada é sempre zero. Uma reta como y = 2x passa pela origem. Substituir x = 0 dá y = 0. Uma reta como y = 2x + 1 não passa. Sua interseção com o eixo vertical é 1. Ler uma interseção no gráfico é uma substituição disfarçada. Conferir desse modo protege de um eixo mal rotulado. Também protege de uma escala irregular.",
      ],
    },
    {
      heading: "Um cruzamento é um par que satisfaz as duas regras",
      paragraphs: [
        "Onde duas retas se cruzam, o mesmo ponto pertence às duas. Então suas coordenadas satisfazem as duas equações ao mesmo tempo. Suponha que y = x + 3 e y = 2x + 1 se encontrem. No cruzamento, x + 3 = 2x + 1. Isso dá x = 2 e depois y = 5. O ponto (2, 5) satisfaz a primeira regra, porque 5 = 2 + 3. Satisfaz a segunda, porque 5 = 2(2) + 1. É isso que significa resolver um sistema de duas equações. O gráfico é uma figura da resposta. Não é um método diferente.",
        "Um gráfico só é tão honesto quanto seus eixos. Suponha que as escalas horizontal e vertical sejam diferentes. Então uma reta de coeficiente angular 1 pode parecer mais inclinada que uma de coeficiente angular 2. Ângulos lidos da figura não são confiáveis. Coordenadas lidas nos rótulos continuam confiáveis. Nomeie sempre os eixos. Confira a escala antes de descrever uma forma. O teste aritmético resolve qualquer afirmação sobre um ponto, uma reta ou um cruzamento. Substitua e compare. Isso funciona qualquer que seja a aparência da figura.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Um par ordenado mostra um percurso a partir da origem: o primeiro número anda na horizontal e o segundo na vertical. A notação mostra que (3, −2) fica à direita e abaixo, enquanto (−3, 2) fica à esquerda e acima.",
      notation:
        "(3, -2) = 3 à direita, 2 para baixo   ·   (-3, 2) = 3 à esquerda, 2 para cima   ·   (0, -4) = sem movimento horizontal, 4 para baixo",
      caption:
        "Trocar os números troca o percurso. (3, -2) fica no canto inferior direito e (-3, 2) no superior esquerdo. Um zero significa nenhum movimento naquele eixo. Por isso (0, -4) fica no eixo vertical, não em um quadrante.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x e y são números, sem unidade. A regra mostra que y = 2x + 1 dá y = 5 em x = 2.",
      notation:
        "y = 2x + 1   ·   x = -1, 0, 1, 2   ·   y = -1, 1, 3, 5   ·   teste (2, 4): 2(2) + 1 = 5, não 4",
      caption:
        "O ponto (2, 5) pertence à reta. A regra produz 5 a partir de x = 2. (2, 4) fica uma unidade abaixo e falha no mesmo teste. A interseção (0, 1) é a linha da tabela em que x = 0.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x e y são números, sem unidade. A regra mostra que y = 3 é horizontal e x = −2 é vertical, com cruzamento em (−2, 3).",
      notation:
        "y = 3: (0, 3), (2, 3), (-1, 3)   ·   x = -2: (-2, 0), (-2, 3), (-2, -1)   ·   interseção (-2, 3)",
      caption:
        "Todo ponto de y = 3 tem altura 3, qualquer que seja x. Isso forma uma reta horizontal. Todo ponto de x = -2 tem x = -2, qualquer que seja a altura. Elas se encontram uma vez, em (-2, 3). Esse é o único par que satisfaz as duas.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Marque A(3, -2), B(-3, 2) e C(0, -4) em uma mesma grade. Descreva o percurso até cada ponto. Diga onde cada um fica.",
      steps: [
        {
          move: "Para A(3, -2), ande 3 para a direita a partir da origem. Depois ande 2 para baixo. A fica no quadrante inferior direito.",
          why:
            "O primeiro número é horizontal e o segundo é vertical. O menos no 2 manda o movimento vertical para baixo. Não manda para a esquerda.",
        },
        {
          move: "Para B(-3, 2), ande 3 para a esquerda e depois 2 para cima. B fica no quadrante superior esquerdo.",
          why:
            "O menos pertence à coordenada x. Então ele inverte só o movimento horizontal. B não é A com os sinais trocados.",
        },
        {
          move: "Para C(0, -4), não faça movimento horizontal. Vá 4 para baixo. C fica no eixo vertical, não em um quadrante.",
          why:
            "Uma coordenada zero significa que o ponto não sai daquele eixo. C está no eixo y porque x = 0. Estaria no eixo x só se seu y fosse 0.",
        },
        {
          move: "Confira a ordem. A é (3, -2), não (-2, 3). Ler o par ao contrário colocaria A no canto superior esquerdo, onde está B.",
          why:
            "Inverter o par não é um pequeno deslize. Move o ponto para outro quadrante. Diga o percurso em voz alta como verificação: 'três à direita, dois para baixo'.",
        },
      ],
      answer:
        "A fica 3 à direita e 2 para baixo, no quadrante inferior direito. B fica 3 à esquerda e 2 para cima, no superior esquerdo. C fica 4 para baixo, no eixo vertical.",
    },
    {
      id: "w2",
      prompt:
        "Complete uma tabela para y = 2x - 1. Use x = -1, 0, 1 e 2. Marque os pontos e una-os. Depois decida se (3, 4) pertence à reta.",
      steps: [
        {
          move: "Substitua cada x. 2(-1) - 1 = -3. 2(0) - 1 = -1. 2(1) - 1 = 1. 2(2) - 1 = 3.",
          why:
            "A tabela é a regra aplicada quatro vezes. Resolva o x negativo primeiro. Dobrar -1 dá -2, não +2, e isso mantém a primeira linha certa.",
        },
        {
          move: "Os pares são (-1, -3), (0, -1), (1, 1) e (2, 3). Marque-os. Una-os com uma reta.",
          why:
            "Cada par é (x, y), nessa ordem. Os pontos são colineares porque cada passo de 1 em x soma 2 em y. Um desvio significaria uma linha errada.",
        },
        {
          move: "A reta cruza o eixo vertical em (0, -1). Esse é o valor de y quando x = 0.",
          why:
            "A interseção é um dos itens da tabela, não um fato separado. A equação e a tabela devem dar o mesmo ponto.",
        },
        {
          move: "Teste (3, 4). Substitua x = 3 na regra: 2(3) - 1 = 5. O y do ponto é 4. Então (3, 4) não pertence à reta. (3, 5) pertence.",
          why:
            "Um ponto pertence só quando as duas coordenadas satisfazem a equação. A substituição é o teste. Um gráfico lido a olho pode errar por um quadrado com facilidade.",
        },
      ],
      answer:
        "Tabela: -3, -1, 1, 3 para x = -1, 0, 1, 2. Interseção (0, -1). (3, 4) não pertence à reta. A regra dá 5 em x = 3.",
    },
    {
      id: "w3",
      prompt:
        "Em uma mesma grade, descreva as retas y = 3 e x = -2. Dê o ponto onde elas se encontram.",
      steps: [
        {
          move: "y = 3 fixa a altura em 3. Pontos como (0, 3), (2, 3) e (-1, 3) satisfazem. Então a reta é horizontal.",
          why:
            "A equação contém só y, então x é livre. Uma coordenada horizontal livre com altura fixa dá uma reta da esquerda para a direita.",
        },
        {
          move: "x = -2 fixa a posição horizontal em -2. Pontos como (-2, 0), (-2, 3) e (-2, -1) satisfazem. Então a reta é vertical.",
          why:
            "Aqui y é livre e x está preso. A letra da equação é a coordenada que não pode mudar. Isso decide a direção.",
        },
        {
          move: "O cruzamento precisa satisfazer as duas. Seu x é -2 e seu y é 3. Então é (-2, 3).",
          why:
            "Um ponto nas duas retas precisa obedecer às duas equações ao mesmo tempo. Leia o cruzamento no gráfico. Depois confira por substituição. Os dois caminhos dão a mesma resposta.",
        },
      ],
      answer: "y = 3 é horizontal na altura 3. x = -2 é vertical em -2. Elas se encontram em (-2, 3).",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "(2, 5) e (5, 2) nomeiam o mesmo ponto. Os dois usam os números 2 e 5.",
      whyItFails:
        "A ordem é o endereço. (2, 5) é dois à direita e cinco para cima. (5, 2) é cinco à direita e dois para cima. Trocar o par reflete o ponto na reta y = x. Então são lugares diferentes, a menos que os números sejam iguais. Toda leitura posterior de coeficiente angular ou interseção herda o erro.",
      correction:
        "Diga o percurso em voz alta antes de marcar: 'dois à direita, cinco para cima'. Escreva x antes de y sempre. Em um mapa, use leste antes de norte. Se um ponto parecer errado, confira a ordem primeiro. Depois confira a conta.",
      contrast: {
        wrong: "(2, 5) e (5, 2) são o mesmo lugar",
        right: "(2, 5) é 2 à direita e 5 para cima; (5, 2) é 5 à direita e 2 para cima",
      },
    },
    {
      id: "m2",
      belief: "(0, 3) pertence ao eixo x, porque a primeira coordenada é 0.",
      whyItFails:
        "Um x zero significa nenhum movimento horizontal. Então o ponto nunca sai do eixo vertical. Ele fica 3 para cima, no eixo y. O eixo x é o conjunto de pontos com y = 0, como (4, 0). Não é o conjunto de pontos com x = 0.",
      correction:
        "Pergunte qual coordenada está fixada em zero. Depois nomeie o outro eixo. O eixo vertical é x = 0. O eixo horizontal é y = 0. Marque o ponto e veja em qual eixo ele está. Não raciocine pela posição do número no par.",
      contrast: {
        wrong: "(0, 3) está no eixo x",
        right: "(0, 3) está no eixo y; (3, 0) está no eixo x",
      },
    },
    {
      id: "m3",
      belief: "y = 3 é uma reta vertical, porque a equação começa com y.",
      whyItFails:
        "A equação fixa y, que é a altura, para todo ponto. x é livre. Uma altura fixa com posição horizontal livre desenha uma reta horizontal. A reta x = 3 faz o contrário. Fixa a posição horizontal, então é vertical.",
      correction:
        "Escolha dois pontos que satisfazem a equação. Se eles têm o mesmo y e x diferente, a reta é horizontal. Se têm o mesmo x e y diferente, é vertical. A letra presente é a coordenada presa. A coordenada presa decide a direção.",
      contrast: {
        wrong: "y = 3 é vertical",
        right: "y = 3 é horizontal na altura 3; x = 3 é vertical em 3",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Um ponto fica 4 lugares à esquerda e 3 lugares para baixo da origem. Escreva suas coordenadas e nomeie o quadrante em que ele está.",
      hint:
        "Esquerda é a direção horizontal negativa e baixo é a direção vertical negativa. Escreva o movimento horizontal primeiro.",
      answer:
        "O ponto é (-4, -3). As duas coordenadas são negativas, então ele fica no quadrante inferior esquerdo, o terceiro quadrante.",
      feedback: {
        correct:
          "Você manteve o movimento horizontal primeiro e deu aos dois negativos sua direção, em vez de tratar os sinais como enfeite.",
        incorrect:
          "Esquerda torna x negativo e baixo torna y negativo, então o par é (-4, -3) nessa ordem. Escrever (-3, -4) seria 3 à esquerda e 4 para baixo, outro ponto.",
      },
    },
    {
      id: "p2",
      prompt:
        "Complete a tabela de valores para x = 0, 1 e 2. Use y = 3x - 2. Depois decida se (2, 5) pertence à reta.",
      hint:
        "Substitua cada x na regra. Para a última parte, compare o y que a regra produz com o y do par, não só o x.",
      answer:
        "A tabela é y = -2, 1 e 4 para x = 0, 1 e 2. Em x = 2, a regra dá 3(2) - 2 = 4, mas o ponto tem y = 5, então (2, 5) não pertence à reta; (2, 4) pertence.",
      feedback: {
        correct:
          "Você usou a regra para gerar a tabela e usou de novo para testar o ponto, que é a mesma operação em duas direções.",
        incorrect:
          "A regra dá 4 quando x = 2, não 5, então (2, 5) fica uma unidade acima da reta. Um ponto pertence à reta só quando a regra produz seu y a partir de seu x.",
      },
    },
    {
      id: "p3",
      prompt: "Descreva as retas y = -1 e x = 4. Dê o ponto onde elas se encontram.",
      hint:
        "Pergunte qual coordenada cada equação fixa. Um y fixo dá reta horizontal; um x fixo dá reta vertical.",
      answer:
        "y = -1 é horizontal na altura -1; x = 4 é vertical em 4. Elas se encontram em (4, -1), o único par cujo x é 4 e cujo y é -1.",
      feedback: {
        correct:
          "Você nomeou a direção pela coordenada que cada equação fixa e depois combinou os dois valores fixos para achar o cruzamento.",
        incorrect:
          "y = -1 fixa a altura, então é horizontal; x = 4 fixa a posição horizontal, então é vertical. O cruzamento é (4, -1), não (-1, 4).",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Um ponto P fica 2 lugares à esquerda e 5 lugares para cima da origem. Escreva as coordenadas de P. Nomeie seu quadrante. Diga por que (2, 5) é outro ponto. Um aluno diz que (0, 3) pertence ao eixo x. Corrija-o. Teste (4, 7) por substituição em y = 2x - 1.",
      modelAnswer:
        "P é (-2, 5), no quadrante superior esquerdo. (2, 5) é 2 à direita e 5 para cima. (-2, 5) é 2 à esquerda e 5 para cima. O sinal da coordenada x move o ponto para o outro lado do eixo vertical. Então são lugares diferentes. (0, 3) não tem movimento horizontal. Então fica no eixo y, três para cima. Um ponto no eixo x tem y = 0, como (3, 0). Agora teste (4, 7). Substitua x = 4 em y = 2x - 1: 2(4) - 1 = 7. Isso é igual ao y do ponto. Então (4, 7) pertence à reta. A substituição confere as duas coordenadas ao mesmo tempo. Ler no gráfico poderia errar por um quadrado.",
      marking: [
        "Escreve P como (-2, 5) e nomeia o quadrante superior esquerdo, o segundo quadrante.",
        "Explica que o sinal da coordenada x, não apenas o tamanho, distingue (2, 5) de (-2, 5).",
        "Corrige (0, 3) para o eixo y e dá um exemplo de ponto no eixo x com y = 0.",
        "Substitui x = 4 na regra, obtém 7 e conclui que (4, 7) pertence à reta.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Um ponto fica 3 lugares à direita e 4 lugares para baixo da origem. Escreva suas coordenadas.",
      modelAnswer: "(3, -4)",
      marking: [
        "Escreve o movimento horizontal primeiro: 3.",
        "Usa um negativo para o movimento para baixo: -4, dando (3, -4).",
      ],
      check: { accepted: ["(3, -4)", "(3,-4)", "3, -4", "3,-4"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Onde a reta x = -2 cruza o eixo x? Dê as coordenadas do cruzamento.",
      modelAnswer: "(-2, 0)",
      marking: [
        "Usa x = -2 para a reta vertical.",
        "Define y = 0 no eixo x, dando (-2, 0).",
      ],
      check: { accepted: ["(-2, 0)", "(-2,0)", "-2, 0", "-2,0"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Uma tabela dá y = 2x − 1. Os valores de x são −1, 0, 1 e 2. Complete a tabela. Marque os pontos e una-os. Leia o valor de y quando x = 1,5. Explique por que o ponto (2, 3) pertence à reta.",
      modelAnswer:
        "Os valores de y são −3, −1, 1 e 3. Marcados e unidos, formam uma reta. Em x = 1,5 a reta fica no meio do caminho. Está entre y = 1 e y = 3. Então y = 2. O ponto (2, 3) pertence à reta. Substituir x = 2 dá 2 × 2 − 1 = 3. Isso coincide com sua coordenada y.",
      marking: [
        "Completa a tabela com −3, −1, 1 e 3.",
        "Marca e une os pontos e lê y = 2 em x = 1,5.",
        "Substitui x = 2 em y = 2x − 1 e mostra que o resultado é 3, então (2, 3) pertence.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Um aplicativo de caminhada mostra dois caminhos retos em um parque: o caminho A é y = x + 3 e o caminho B é y = 2x + 1. Dois pontos de controle estão marcados em (-2, 1) e (2, 5). Mostre que os dois pontos pertencem ao caminho A. Decida qual deles também pertence ao caminho B. Encontre onde os caminhos se cruzam sem desenhá-los. Explique o que o cruzamento significa. Diga por que uma figura poderia enganar sobre a inclinação.",
      whyItTransfers:
        "A aula marca uma tabela, testa um ponto contra uma regra e lê um cruzamento. Aqui o aluno precisa testar dois pontos contra duas regras, usar o ponto compartilhado como cruzamento, resolver o par algebricamente sem grade e depois raciocinar sobre o que uma solução comum significa e o que uma escala distorcida pode e não pode mostrar. A aritmética é familiar; a decisão sobre quais fatos estão sendo comparados é nova.",
      answer:
        "Para o caminho A, (-2, 1) dá -2 + 3 = 1 e (2, 5) dá 2 + 3 = 5, então os dois pontos pertencem a ele. Para o caminho B, (-2, 1) dá 2(-2) + 1 = -3, não 1, então não pertence a B; (2, 5) dá 2(2) + 1 = 5, então pertence. O cruzamento é o ponto que satisfaz as duas regras: x + 3 = 2x + 1, então x = 2 e depois y = 5, que é (2, 5), o ponto de controle compartilhado. Esse cruzamento é a solução do par de equações: é o único par de valores que torna as duas afirmações verdadeiras ao mesmo tempo. Comparar inclinação a olho não é confiável quando os eixos têm escalas diferentes, porque passos iguais nos dois eixos são distâncias diferentes no papel; coordenadas lidas nos rótulos continuam corretas, mas o ângulo aparente não.",
      marking: [
        "Substitui os dois pontos em y = x + 3 e mostra que ambos satisfazem.",
        "Testa os dois pontos em y = 2x + 1 e identifica (2, 5) como o que está nos dois caminhos.",
        "Resolve x + 3 = 2x + 1 para obter x = 2, depois y = 5, e nomeia (2, 5) como cruzamento.",
        "Explica que o cruzamento é o par que satisfaz as duas equações e que escalas diferentes tornam a inclinação visual uma comparação não confiável.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Escreva as coordenadas do ponto 5 lugares à esquerda e 2 lugares para cima da origem.",
      answer: "(-5, 2): o movimento horizontal é negativo e vem primeiro; o vertical é positivo e vem depois.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Decida se (3, 8) pertence à reta y = 3x - 1, mostrando a substituição.",
      answer:
        "Substituir x = 3 dá 3(3) - 1 = 8, que é igual ao y do ponto, então (3, 8) pertence à reta.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Descreva as retas y = -2 e x = 4, e dê o ponto onde elas se encontram.",
      answer:
        "y = -2 fixa a altura, então é horizontal em -2; x = 4 fixa a posição horizontal, então é vertical em 4. Elas se encontram em (4, -2).",
      when: "month-later",
    },
  ],

  summary: [
    "Um par é (x, y). Ande na horizontal primeiro, depois na vertical. A ordem é o endereço, e trocar os números move o ponto.",
    "Uma coordenada zero significa nenhum movimento naquele eixo. O eixo vertical é x = 0. O eixo horizontal é y = 0.",
    "Uma equação é uma regra que diz quais pontos pertencem. Monte uma tabela para marcar a reta. Substitua para decidir se um ponto pertence a ela.",
    "Um y fixo dá uma reta horizontal. Um x fixo dá uma reta vertical. A coordenada presa decide a direção.",
    "Onde duas retas se cruzam, as coordenadas satisfazem as duas equações ao mesmo tempo. É isso que significa resolvê-las simultaneamente.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Todo ponto é descrito como direção e distância em palavras, além do par de números, e toda tabela é escrita como lista de pares (x, y) em ordem, para nenhuma resposta depender de ver a grade.",
    },
    {
      need: "low-vision",
      alternative:
        "Coordenadas e equações são apresentadas no texto de leitura no tamanho escolhido pelo aluno. A figura da aula é descrita pela legenda, e as respostas nomeiam o ponto em palavras e símbolos.",
    },
    {
      need: "dyslexia",
      alternative:
        "O movimento horizontal é sempre dito antes do vertical, e a regra é aplicada em quatro passos curtos numerados, não em uma tabela densa, para o leitor acompanhar uma operação por vez.",
    },
    {
      need: "colour-vision",
      alternative:
        "Quadrantes e retas são nomeados por suas coordenadas e palavras de direção — superior esquerdo, horizontal na altura 3 — nunca por cor. Nada na aula pede que o aluno distinga retas por matiz.",
    },
    {
      need: "motor",
      alternative:
        "Todas as respostas de prática e avaliação são digitadas. Não é preciso arrastar pontos, desenhar retas ou clicar em uma grade para demonstrar o método.",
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
        "Todas as explicações, exemplos, práticas, avaliações e a transferência dos dois caminhos no parque são originais da OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Escopo citado conforme o conteúdo publicado de matemática do GCSE para álgebra e gráficos.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Equipa curricular OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-09",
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
