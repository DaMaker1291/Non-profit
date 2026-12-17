import type { AuthoredLesson } from "../../../lesson-contract";

// Batch 5 — the concept the whole secondary graph rests on.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "negatives",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Matemática, número: números negativos, ordenação e as quatro operações",
    level: "Ensino fundamental II ao 9.º ano",
    note: "Objetivo redigido em relação ao conteúdo oficial; nenhum texto de currículo é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Coloque números negativos em uma reta numérica. Ordene um conjunto misto. Diga por que um algarismo maior abaixo de zero forma um número menor.",
      evidence:
        "O aluno ordena menos nove, menos quatro, zero e dois corretamente e diz que menos nove está mais à esquerda, então é menor, embora nove seja o algarismo maior.",
    },
    {
      statement:
        "Subtraia um número negativo. Leia isso como desfazer um movimento para a esquerda. Mostre a direção em uma reta numérica.",
      evidence:
        "O aluno calcula 5 menos menos três como 8 e explica que remover uma dívida de três o deixa três melhor, em vez de subtrair os tamanhos para obter 2.",
    },
    {
      statement:
        "Decida o sinal de um produto ou quociente antes de calcular. Confira uma divisão com sua multiplicação.",
      evidence:
        "O aluno diz que menos dois vezes menos três deve ser positivo porque a direção se inverte duas vezes, dá 6, e confere com 6 dividido por menos três igual a menos dois.",
    },
    {
      statement:
        "Use as mesmas quatro operações com frações negativas. Ordene-as pela posição. Encontre um denominador comum antes de somar ou subtrair.",
      evidence:
        "O aluno calcula menos dois terços mais um quarto como menos cinco doze avos, e menos três quartos dividido por dois quintos como menos quinze oitavos, decidindo o sinal antes de calcular.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "fractions", "fraction-ops"],
    check: [
      {
        id: "n1",
        question: "Em 156, quanto vale o 5?",
        answer: "Cinquenta, porque está na coluna das dezenas.",
        targets: ["place-value"],
      },
      {
        id: "n2",
        question: "Qual número está mais longe de zero: 7 ou 2?",
        answer: "Sete, por cinco passos.",
        targets: ["place-value"],
      },
      {
        id: "n3",
        question: "Qual é maior, três quartos ou dois terços?",
        answer:
          "Três quartos: em doze avos são nove doze avos e oito doze avos. Os dois últimos objetivos comparam e calculam com frações negativas, então essa comparação positiva precisa estar segura. Se não estiver, leia a lição de frações antes de continuar.",
        targets: ["fractions"],
      },
      {
        id: "n4",
        question: "Calcule dois terços mais um quarto.",
        answer:
          "Onze doze avos: oito doze avos mais três doze avos. Os objetivos de frações usam o mesmo método de denominador comum com sinais. Se não estiver seguro, use a lição de operações com frações para reconstruir antes da seção final.",
        targets: ["fraction-ops"],
      },
    ],
  },

  introduction: {
    hook:
      "Um estacionamento subterrâneo numera os andares menos um, menos dois e menos três. Menos dois não significa tirar dois carros. É um andar, dois níveis abaixo da rua. Um número negativo é uma posição. Quando você vê isso, toda pergunta sobre negativos passa a ser sobre lugar e movimento.",
    why:
      "Uma temperatura abaixo de zero e uma dívida usam a mesma imagem. Uma profundidade sob o mar também. Um ponto abaixo do eixo x também. O sinal diz de que lado de zero o valor está. Os algarismos dizem a que distância de zero ele chega. Toda regra desta lição vem dessa imagem. Um aluno que esquece uma regra pode reconstruí-la. Planeje dois encontros. Faça primeiro a reta dos inteiros, a ordenação, a subtração e as regras de sinal. Faça a seção de frações negativas em segundo. Essa seção precisa de denominadores comuns e multiplicação de frações. A terceira e a quarta perguntas iniciais verificam essa base primeiro.",
  },

  explanation: [
    {
      heading: "Abaixo de zero ainda é uma posição",
      paragraphs: [
        "Um número negativo é uma posição na reta numérica. Não é um sinal de menos grudado em uma quantidade. Temperaturas abaixo de zero, andares abaixo do chão, profundidades sob a água e dívidas vão todas para o mesmo lado. Esse lado é para baixo, ou para a esquerda, ou abaixo da linha onde zero fica. Dois são dois passos à direita de zero. Menos dois são dois passos à esquerda. Os dois estão a dois passos de zero, em lados opostos.",
        "Distância de zero e posição são duas coisas diferentes. É por isso que ordenar negativos surpreende as pessoas. Sete é maior que dois. Mas menos sete está mais à esquerda que menos dois. Então menos sete é o número menor. Os algarismos dizem a que distância de zero o valor fica. O sinal diz de que lado. Ler da esquerda para a direita dá do menor para o maior. Então menos sete vem antes de menos dois.",
      ],
    },
    {
      heading: "Somar move para a direita, subtrair move para a esquerda",
      paragraphs: [
        "Somar move você ao longo da reta. Subtrair move você no sentido contrário. O sinal do número diz para que lado o movimento vai. Somar quatro move para a direita quatro passos. Somar menos quatro move para a esquerda quatro passos. Subtrair três move para a esquerda três. Subtrair menos três desfaz um movimento para a esquerda. Então envia você para a direita três. A operação nomeia o movimento. O sinal nomeia a direção.",
        "Então cinco menos menos três é oito, não dois. Uma dívida de três é cancelada. Você não deve mais três, então está três melhor. Sua posição sobe de cinco para oito. Leia como uma viagem. Comece em cinco. Remova um movimento de três para a esquerda. Você chega em oito. Confira a resposta na reta. Isso pega o erro comum de subtrair os tamanhos. Os sinais decidem a resposta, não os tamanhos.",
      ],
    },
    {
      heading: "Dois negativos dão um positivo",
      paragraphs: [
        "Multiplicar por um número negativo inverte a direção. Dois negativos invertem duas vezes. Isso traz você de volta ao ponto de partida. Seis vezes menos um é menos seis. Aplique menos um de novo e você obtém seis. É por isso que dois negativos dão um positivo. Cada fator negativo vira o sinal. Duas viradas se cancelam. A divisão segue a mesma regra. Uma divisão pergunta que número vezes o divisor dá o resultado.",
        "Um padrão mostra a regra sem declará-la. Mantenha o segundo fator em menos três. Três vezes menos três é menos nove. Dois vezes menos três é menos seis. Um vezes menos três é menos três. Zero vezes menos três é zero. Cada vez que o primeiro fator cai um, o produto sobe três. Continue o padrão. Menos um vezes menos três é três. Menos dois vezes menos três é seis. Os mesmos passos funcionam para qualquer fator negativo fixo. Então a regra de sinal não é um caso especial.",
      ],
    },
    {
      heading: "Uma fração também pode ficar abaixo de zero",
      paragraphs: [
        "Uma fração é um número, então tem um lugar na mesma reta. Menos dois terços é dois terços de um passo à esquerda de zero. Menos três quartos é três quartos de um passo à esquerda. Para ordená-las, use um denominador comum. Menos dois terços é menos oito doze avos. Menos três quartos é menos nove doze avos. Menos nove doze avos está mais à esquerda. Então menos três quartos é o número menor. O sinal não muda como as frações se comparam. Muda de que lado de zero elas estão.",
        "As quatro operações usam as mesmas regras de sinal, com a aritmética de frações que você já conhece. Some ou subtraia só depois que os denominadores coincidirem. Menos dois terços mais um quarto é menos oito doze avos mais três doze avos. Isso é menos cinco doze avos. O termo negativo é maior em tamanho, então a resposta continua negativa. Para multiplicação e divisão, decida o sinal primeiro. Depois trabalhe com os tamanhos. Menos dois terços vezes menos um meio é positivo um terço. Menos três quartos dividido por dois quintos é menos três quartos vezes cinco meios. Isso é menos quinze oitavos. Uma fração negativa não é um novo tipo de número. É a mesma aritmética com uma direção.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.number-line",
      body:
        "Comece em 5 na reta e subtraia −3, que é um movimento de 3 para a esquerda. Tirar esse movimento vira a flecha para a direita e termina em 8; a figura mostra que a resposta cresce.",
      notation: "5 − (−3) = 8",
      caption:
        "A flecha vira. Não fica mais curta. Remova um movimento para a esquerda e a posição vai para a direita. É por isso que a resposta cresce.",
      figure: {
        spec: {
          kind: "number-line",
          min: -2,
          max: 9,
          ticks: [
            { value: 0, label: "0" },
            { value: 2, label: "2" },
            { value: 4, label: "4" },
            { value: 6, label: "6" },
            { value: 8, label: "8" },
          ],
          marks: [
            { value: 5, label: "5" },
            { value: 8, label: "8" },
          ],
          jump: { from: 5, to: 8, label: "+3" },
        },
        caption:
          "A flecha mostra o resultado de 5 − (−3). Três lugares à direita de 5 chegam a 8. Subtrair um negativo dá a mesma resposta que somar seu tamanho. As marcas mostram essa direção. Então a regra é um movimento ao longo da reta. Não é um sinal para memorizar.",
      },
    },
    {
      id: "r2",
      kind: "maths.number-line",
      body:
        "Quatro valores aparecem na reta: menos nove, menos quatro, zero e dois. A reta mostra a ordem do menor ao maior, da esquerda para a direita.",
      notation: "−9 < −4 < 0 < 2",
      caption:
        "Da esquerda para a direita é do menor para o maior. Menos nove está mais à esquerda, então é o menor. Mesmo assim nove é o maior algarismo da reta.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "O sinal de cada fator negativo vira o sinal do produto uma vez. A conta mostra que duas viradas deixam o sinal positivo e que 2 × 3 = 6; os sinais não mudam o tamanho.",
      notation: "(−2) × (−3) = 6",
      caption:
        "Duas viradas trazem o sinal positivo de volta. O tamanho é seis. Vem de multiplicar os dois tamanhos. Os sinais não mudam o tamanho.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body: "Reescrever as duas frações em doze avos mostra que −8/12 e −9/12 estão à esquerda de zero. A reta mostra que −9/12 fica mais à esquerda, então −3/4 é o número menor.",
      notation: "−2/3 = −8/12   −3/4 = −9/12   so −3/4 < −2/3",
      caption:
        "Os dois valores estão à esquerda de zero. Menos nove doze avos está mais à esquerda que menos oito doze avos. Então é o número menor.",
    },
    {
      id: "r5",
      kind: "maths.expression",
      body: "O sinal negativo do primeiro valor torna o quociente negativo. A conta mostra que dividir por 2/5 é multiplicar por 5/2, então 3/4 × 5/2 dá 15/8.",
      notation: "−3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8",
      caption:
        "Um valor negativo torna o quociente negativo. Dividir por dois quintos é o mesmo que multiplicar por cinco meios. Então o tamanho é quinze oitavos.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Calcule 5 − (−3).",
      steps: [
        {
          move: "Comece em 5. Você desfaz um movimento de 3 para a esquerda.",
          why:
            "Subtrair um negativo desfaz um movimento para a esquerda. A viagem vira. Não continua.",
        },
        {
          move: "Desfazer três para a esquerda significa três para a direita. Vá de 5 a 8.",
          why:
            "O tamanho do movimento não muda. Só sua direção se inverte. É o que o sinal duplo faz.",
        },
        {
          move: "Escreva a resposta como 8. Depois confira somando: 8 + (−3) = 5.",
          why:
            "Somar o negativo de volta retorna ao valor inicial. Isso mostra que você inverteu a direção.",
        },
      ],
      answer: "8",
    },
    {
      id: "w2",
      prompt: "Calcule (−2) × (−3) continuando um padrão e confira o sinal.",
      steps: [
        {
          move:
            "Mantenha o segundo fator em menos três. Baixe o primeiro fator um passo por vez. 3 × (−3) = −9. 2 × (−3) = −6. 1 × (−3) = −3. 0 × (−3) = 0.",
          why:
            "Cada linha é uma cópia a menos da mesma quantidade negativa. A aritmética força o padrão. Manter o segundo fator fixo torna a última linha o produto que você precisa.",
        },
        {
          move: "O produto sobe 3 cada vez que o primeiro fator cai 1.",
          why:
            "O tamanho do passo é o tamanho do segundo fator. Uma cópia a menos remove essa quantidade de um total negativo.",
        },
        {
          move:
            "Continue mais duas linhas. (−1) × (−3) = 3. Depois (−2) × (−3) = 6. Confira com 6 ÷ (−3) = −2.",
          why:
            "O produto agora segue a mesma regra em duas linhas seguidas. Você não trocou para outro segundo fator. A divisão retorna o primeiro fator e confirma o sinal. Um positivo dividido por um negativo é negativo.",
        },
      ],
      answer: "6",
    },
    {
      id: "w3",
      prompt: "Calcule −2/3 + 1/4.",
      steps: [
        {
          move: "Escreva as duas frações sobre o denominador comum 12. −2/3 = −8/12 e 1/4 = 3/12.",
          why:
            "Doze avos são uma unidade comum. Agora você pode somar os numeradores. Cada fração mantém seu valor. Você multiplicou o de cima e o de baixo pelo mesmo número.",
        },
        {
          move: "Some os numeradores com sinal. −8 + 3 = −5. Então a soma é −5/12.",
          why:
            "O termo negativo é maior em tamanho, então o resultado continua negativo. Somar três doze avos a menos oito doze avos move para a direita. Não chega a zero.",
        },
        {
          move: "Confira na reta. −2/3 é cerca de −0,67. Some 0,25 e você move para a direita até cerca de −0,42. Isso é −5/12.",
          why:
            "A resposta deve ficar entre −2/3 e 0. Você só somou um quarto positivo. Menos cinco doze avos é cerca de −0,42, o que se encaixa.",
        },
      ],
      answer: "−5/12",
    },
    {
      id: "w4",
      prompt: "Calcule −3/4 ÷ 2/5.",
      steps: [
        {
          move: "Decida o sinal primeiro. Há um valor negativo, então o quociente é negativo.",
          why:
            "A divisão segue a mesma regra de sinal que a multiplicação. Um fator negativo vira o sinal uma vez.",
        },
        {
          move: "Troque a divisão por 2/5 por multiplicação pelo seu inverso. O inverso é 5/2. Então calcule 3/4 × 5/2.",
          why:
            "Dividir por uma fração pergunta quantas dela cabem. Multiplicar pelo inverso dá a mesma contagem. Três quartos dividido por dois quintos é três quartos vezes cinco meios.",
        },
        {
          move: "Multiplique os tamanhos. 3 × 5 = 15 e 4 × 2 = 8. Então o tamanho é 15/8. Aplique o sinal e você obtém −15/8, ou −1 7/8.",
          why:
            "A resposta é maior em tamanho que três quartos. Dividir por um número menor que um aumenta a contagem. Confira: −15/8 × 2/5 = −30/40 = −3/4.",
        },
      ],
      answer: "−15/8 (ou −1 7/8)",
    },
    {
      id: "w5",
      prompt: "Qual é menor, −3/4 ou −2/3?",
      steps: [
        {
          move: "Escreva as duas frações com denominador 12. −3/4 = −9/12 e −2/3 = −8/12.",
          why:
            "Um denominador comum torna todas as partes do mesmo tamanho. Os numeradores então são contagens da mesma unidade. Você pode compará-los diretamente.",
        },
        {
          move: "Compare as posições. −9/12 está um doze avos mais à esquerda que −8/12.",
          why:
            "Na reta numérica, mais à esquerda significa menor. Os sinais negativos não invertem isso. Eles colocam os dois valores à esquerda de zero.",
        },
        {
          move: "Então −3/4 é menor. Confira com decimais: −0,75 é menos que −0,666... .",
          why:
            "A verificação decimal concorda com a comparação de frações. A conclusão não depende de uma notação.",
        },
      ],
      answer: "−3/4",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Menos sete é maior que menos dois, porque sete é maior que dois.",
      whyItFails:
        "A ordem na reta numérica é sobre posição, não distância. Menos sete fica mais à esquerda que menos dois. Mais à esquerda é menor. Então comparar os algarismos dá a resposta oposta. Uma temperatura de menos sete é mais fria que menos dois. Você pode conferir.",
      correction:
        "Compare posições, não algarismos. Coloque os dois números na reta e leia da esquerda para a direita. Quando os sinais diferem, o negativo é sempre o menor. Quando os dois são negativos, algarismos maiores formam um número menor.",
      contrast: {
        wrong: "−7 > −2, porque 7 é maior que 2",
        right: "−7 < −2, porque −7 está mais à esquerda e sete graus mais frio",
      },
    },
    {
      id: "m2",
      belief: "5 − (−3) = 2, porque subtrair sempre torna um número menor.",
      whyItFails:
        "A subtração torna um número menor só quando você subtrai uma quantidade positiva. Subtrair um negativo remove uma dívida. Então o total sobe pelo tamanho dessa dívida. Cancele três de dívida e o devedor fica três melhor. A posição sobe para 8, não desce para 2.",
      correction:
        "Reescreva toda subtração de um negativo como adição. 5 − (−3) vira 5 + 3. Então a direção fica clara. A reta numérica concorda com a resposta.",
      contrast: {
        wrong: "5 − (−3) = 2, porque subtrair torna menor",
        right: "5 − (−3) = 8, porque remover uma dívida de 3 deixa 3 a mais que antes",
      },
    },
    {
      id: "m3",
      belief: "−2/3 + 1/4 = −1/7, porque você soma os de cima e os de baixo.",
      whyItFails:
        "Os denominadores nomeiam o tamanho das partes. Terços e quartos têm tamanhos diferentes. Somá-los como se fossem contagens de uma mesma parte é errado. O denominador que você obtém não é uma unidade comum. Essa resposta não descreve nenhuma quantidade real. Reescreva primeiro as duas sobre 12. −8/12 + 3/12 = −5/12.",
      correction:
        "Encontre um denominador comum primeiro. Depois some só os numeradores. O sinal viaja com cada numerador. Então o termo negativo soma −8 doze avos, não +8 doze avos.",
      contrast: {
        wrong: "−2/3 + 1/4 = −1/7",
        right: "−2/3 + 1/4 = −5/12",
      },
    },
    {
      id: "m4",
      belief: "−3/4 ÷ 2/5 = −3/4 × 2/5, porque dividir por uma fração é só multiplicar.",
      whyItFails:
        "Dividir por dois quintos pergunta quantos dois quintos cabem em menos três quartos. Esse resultado é maior que multiplicar por dois quintos. O inverso é cinco meios, não dois quintos. Multiplicar pela mesma fração torna a resposta menor. Também inverte a operação.",
      correction:
        "Mantenha a primeira fração. Troque a divisão por multiplicação. Vire a segunda fração. −3/4 × 5/2 = −15/8. Decida o sinal primeiro, depois multiplique os tamanhos.",
      contrast: {
        wrong: "−3/4 ÷ 2/5 = −6/20",
        right: "−3/4 ÷ 2/5 = −15/8",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Coloque em ordem, do menor para o maior: −4, 2, −9, 0.",
      hint: "Encontre onde cada valor fica em relação a zero antes de comparar dois deles.",
      answer: "−9, −4, 0, 2",
      feedback: {
        correct: "Ordenar pela posição na reta, e não pelo tamanho do algarismo, dá isso direto.",
        incorrect:
          "Menos nove está mais à esquerda, então vem primeiro; os algarismos só dizem a que distância de zero cada valor fica.",
      },
    },
    {
      id: "p2",
      prompt: "Calcule 3 − (−6).",
      hint: "Subtrair um negativo desfaz um movimento para a esquerda, então a posição viaja para a direita.",
      answer: "9, porque desfazer um movimento de 6 para a esquerda a partir de 3 chega a 9",
      feedback: {
        correct: "O sinal duplo inverteu a direção e a resposta cresceu, o que confirma que funcionou.",
        incorrect:
          "Três com um movimento de seis para a esquerda removido viaja seis para a direita, chegando a nove.",
      },
    },
    {
      id: "p3",
      prompt: "Calcule (−4) × 5 e decida o sinal antes de multiplicar.",
      hint: "Um fator negativo vira o sinal uma vez; o tamanho é 4 multiplicado por 5.",
      answer: "−20, porque um fator negativo torna o produto negativo",
      feedback: {
        correct: "O sinal foi decidido pelo número de fatores negativos, não pelos algarismos.",
        incorrect:
          "Quatro vezes cinco é vinte, e um fator negativo torna esse produto negativo, então a resposta é menos vinte.",
      },
    },
    {
      id: "p4",
      prompt: "Coloque em ordem, do menor para o maior: −3/4, −1/2, −7/8.",
      hint: "Escreva as três com denominador 8 antes de comparar.",
      answer: "−7/8, −3/4, −1/2, porque em oitavos são −7/8, −6/8 e −4/8",
      feedback: {
        correct: "Um denominador comum transformou uma comparação de frações em uma comparação de posições.",
        incorrect:
          "Em oitavos os valores são −7/8, −6/8 e −4/8. O mais negativo está mais à esquerda, então vem primeiro.",
      },
    },
    {
      id: "p5",
      prompt: "Calcule −1/2 + 3/4.",
      hint: "Escreva as duas frações sobre 4, depois some os numeradores com sinal.",
      answer: "1/4, porque −2/4 + 3/4 = 1/4",
      feedback: {
        correct: "O denominador comum permitiu combinar os numeradores com sinal diretamente.",
        incorrect:
          "Menos um meio é menos dois quartos. Somar três quartos dá um quarto, que ainda é positivo mas menor que três quartos.",
      },
    },
    {
      id: "p6",
      prompt: "Calcule (−2/3) × (−3/5).",
      hint: "Decida o sinal pelo número de fatores negativos antes de multiplicar os tamanhos.",
      answer: "2/5, porque dois fatores negativos dão um produto positivo e 6/15 simplifica para 2/5",
      feedback: {
        correct: "Você decidiu o sinal primeiro e depois simplificou o tamanho.",
        incorrect:
          "Dois fatores negativos tornam o produto positivo. Multiplique os tamanhos para obter 6/15, depois divida de cima e de baixo por 3 para obter 2/5.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcule −6 + 9.",
      modelAnswer: "3",
      marking: [
        "Move nove lugares para a direita a partir de menos seis, em vez de somar os tamanhos ignorando o sinal.",
        "Dá o resultado 3.",
      ],
      check: { accepted: ["3", "+3"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Um aluno escreve (−2) × (−3) = −6 e diz que dois negativos sempre dão um negativo. Explique o que está errado e dê o produto correto.",
      modelAnswer:
        "Cada fator negativo inverte a direção, então dois fatores negativos invertem duas vezes e o produto é positivo. O tamanho é dois vezes três, que é seis, então o produto é 6 e não menos seis. Conferir com divisão confirma: seis dividido por menos três é menos dois, o que retorna o fator que foi multiplicado. O aluno aplicou a regra de um fator negativo a um produto que tem dois.",
      marking: [
        "Afirma que cada fator negativo vira o sinal, então duas viradas se cancelam.",
        "Dá o produto 6 com o tamanho dois vezes três.",
        "Confere a resposta dividindo e nomeia a regra que o aluno aplicou em excesso.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt: "Calcule −2/3 + 1/4. Mostre o denominador comum.",
      modelAnswer:
        "−2/3 = −8/12 e 1/4 = 3/12, então −2/3 + 1/4 = −8/12 + 3/12 = −5/12.",
      marking: [
        "Parte (a): escreve −2/3 como −8/12 (1 ponto).",
        "Parte (b): soma os numeradores com sinal para obter −5 (1 ponto).",
        "Parte (b): escreve a resposta como −5/12 (1 ponto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Qual é o numerador quando −2/3 é escrito com denominador 12?",
            marks: 1,
            answer: -8,
            explanation:
              "Multiplicar o numerador e o denominador de −2/3 por 4 dá −8/12. O numerador é −8; o sinal negativo pertence à fração inteira.",
          },
          {
            id: "b",
            prompt: "Assim, calcule −2/3 + 1/4. Dê a resposta como fração.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "−5/12",
                accept: ["-5/12", "−5/12"],
              },
            ],
            explanation:
              "−8/12 + 3/12 = −5/12. O termo negativo é maior em tamanho, então o resultado continua negativo.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "structured",
      prompt: "Calcule −3/4 ÷ 2/5. Dê a resposta como fração ou número misto.",
      modelAnswer:
        "−3/4 ÷ 2/5 = −3/4 × 5/2 = −15/8 = −1 7/8.",
      marking: [
        "Parte (a): identifica o inverso 5/2 (1 ponto).",
        "Parte (b): multiplica 3/4 por 5/2 para obter 15/8 (1 ponto).",
        "Parte (b): aplica o sinal negativo, dando −15/8 ou −1 7/8 (1 ponto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Qual é o inverso de 2/5?",
            marks: 1,
            response: "short",
            short: [
              {
                id: "a1",
                marks: 1,
                label: "5/2",
                accept: ["5/2", "5 / 2"],
              },
            ],
            explanation:
              "O inverso de uma fração troca seu numerador e denominador: o inverso de 2/5 é 5/2.",
          },
          {
            id: "b",
            prompt: "Assim, calcule −3/4 ÷ 2/5.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "−15/8",
                accept: ["-15/8", "−15/8", "-1 7/8", "−1 7/8"],
              },
            ],
            explanation:
              "−3/4 × 5/2 = −15/8. O quociente é negativo porque há um valor negativo, e seu tamanho é maior que 3/4 porque foi dividido por um número menor que 1.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt: "Qual é menor, −3/4 ou −2/3? Explique usando um denominador comum.",
      modelAnswer:
        "−3/4 = −9/12 e −2/3 = −8/12. Os dois estão à esquerda de zero, e −9/12 está mais à esquerda que −8/12, então −3/4 é menor. Escrever os dois sobre 12 torna a comparação uma comparação de contagens da mesma parte: −9 é menos que −8. Os decimais concordam: −0,75 é menos que −0,666... .",
      marking: [
        "Escreve as duas frações com denominador 12, ou outro denominador comum (1 ponto).",
        "Conclui que −3/4 é menor porque está mais à esquerda (1 ponto).",
      ],
    },
    {
      id: "a6",
      kind: "short-answer",
      prompt: "Ordene −4, 2, −9 e 0 do menor para o maior.",
      modelAnswer: "−9, −4, 0, 2",
      marking: [
        "Coloca os números negativos à esquerda de zero e os ordena pela posição, então −9 é menor que −4 embora 9 seja maior que 4.",
        "Dá a ordem completa −9, −4, 0, 2.",
      ],
      check: { accepted: ["-9, -4, 0, 2", "−9, −4, 0, 2", "-9,-4,0,2", "−9,−4,0,2"] },
    },
    {
      id: "a7",
      kind: "constructed-response",
      prompt: "Calcule 3 − (−6). Explique por que a resposta é maior que 3. Confira somando.",
      modelAnswer:
        "3 − (−6) = 3 + 6 = 9. Subtrair um movimento de seis para a esquerda remove esse movimento para a esquerda, o que é o mesmo que mover seis para a direita. A resposta é maior que 3 porque o ponto de partida se move na direção positiva. A verificação é 9 + (−6) = 3, que retorna o número com que começamos.",
      marking: [
        "Reescreve a subtração como adição do oposto, 3 + 6 (1 ponto).",
        "Dá a resposta 9 (1 ponto).",
        "Explica a mudança de direção: remover um movimento para a esquerda move o resultado para a direita (1 ponto).",
        "Confere com 9 + (−6) = 3 (1 ponto).",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "No cume de uma montanha a temperatura é −7 °C e no nível do mar é 3 °C. Um aluno diz que a diferença é 4 °C, porque 7 − 3 = 4. Dê a diferença correta e explique o que a subtração representa.",
      whyItTransfers:
        "O aluno precisa escolher uma diferença com sinal em vez de uma diferença de tamanhos, e depois interpretar o número como um percurso na reta. Essa escolha é o conceito, e nenhum cálculo isolado na página mostra se ela foi feita.",
      answer:
        "A diferença é 10 °C, porque 3 − (−7) = 10: do cume ao nível do mar a temperatura sobe dez graus, cruzando zero no caminho. Subtrair 3 de 7 mede a distância entre os dois algarismos e ignora de que lado de zero o cume está.",
      marking: [
        "Dá 10 °C.",
        "Escreve a subtração com sinal, 3 − (−7), em vez de 7 − 3.",
        "Explica que o percurso cruza zero e que o aluno comparou tamanhos em vez de posições.",
      ],
    },
    {
      id: "t2",
      prompt:
        "Um submarino está a −3/4 km em relação ao nível do mar e desce mais 2/5 km. Qual é sua nova posição? Explique por que a resposta é mais negativa que qualquer um dos valores iniciais.",
      whyItTransfers:
        "As duas quantidades são frações negativas, e a operação é uma adição de dois movimentos para a esquerda. O aluno precisa encontrar um denominador comum e manter a direção, em vez de subtrair os tamanhos porque um valor já é negativo.",
      answer:
        "A nova posição é −23/20 km, ou −1 3/20 km: −3/4 − 2/5 = −15/20 − 8/20 = −23/20. Os dois movimentos são para baixo, então a posição vai mais para a esquerda e o resultado é mais negativo que qualquer um dos valores iniciais.",
      marking: [
        "Escreve as duas frações sobre 20 (ou outro denominador comum).",
        "Soma os numeradores com sinal para obter −23/20, ou −1 3/20 km.",
        "Explica que dois movimentos para baixo tornam a posição mais negativa.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Calcule 4 − (−6).",
      answer: "10, porque remover um movimento de seis para a esquerda a partir de quatro chega a dez.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Calcule (−3) × (−4) e diga quantas viradas de sinal há.",
      answer: "12, porque dois fatores negativos viram o sinal duas vezes.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "A temperatura sobe de −8 °C para 3 °C. Calcule a subida e escreva a subtração que a mostra.",
      answer:
        "11 °C. A variação é 3 − (−8) = 11: subtrair um movimento negativo o desfaz, então a temperatura cruza zero e sobe onze graus no total.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Calcule −1/2 + 3/4.",
      answer: "1/4, porque −2/4 + 3/4 = 1/4.",
      when: "week-later",
    },
    {
      id: "x5",
      prompt: "Calcule (−2/3) × (−3/5).",
      answer: "2/5, porque dois fatores negativos dão um produto positivo e 6/15 simplifica para 2/5.",
      when: "month-later",
    },
  ],

  summary: [
    "Um número negativo é uma posição à esquerda de zero. O sinal diz de que lado. Os algarismos dizem a distância.",
    "Da esquerda para a direita na reta é do menor para o maior. Então menos sete é menor que menos dois.",
    "Subtrair um negativo desfaz um movimento para a esquerda. É por isso que 5 − (−3) = 8.",
    "Cada fator negativo vira o sinal uma vez. Então dois negativos dão um produto positivo.",
    "Frações negativas seguem as mesmas regras. Ordene-as pela posição depois de um denominador comum. Decida o sinal antes de multiplicar ou dividir.",
    "Para dividir por uma fração, multiplique pelo seu inverso. O sinal é decidido separadamente do tamanho.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada viagem é anunciada como um começo, uma direção e um fim, então um movimento para a esquerda é ouvido como direção, não como sinal de menos antes de um número. Uma fração negativa é anunciada como 'menos dois terços', mantendo o sinal ligado à fração inteira.",
    },
    {
      need: "dyslexia",
      alternative:
        "O sinal e o tamanho de cada número são rotulados separadamente nos exemplos resolvidos, então um sinal de menos nunca é lido como travessão entre duas quantidades.",
    },
    {
      need: "motor",
      alternative:
        "As respostas são digitadas como números com sinal, então ordenar e subtrair negativos nunca exige arrastar marcadores ao longo de uma reta.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Escrito para a OpenMind.",
      reproduction: "none",
      note: "Todas as explicações, exemplos, práticas e avaliações desta lição são originais da OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Escopo citado em relação ao conteúdo oficial de matemática para número.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-04",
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
