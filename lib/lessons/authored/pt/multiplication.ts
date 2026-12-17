import type { AuthoredLesson } from "../../../lesson-contract";

// Foundation batch 4, concept 5 — equal groups combined.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "multiplication",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Matemática, número: multiplicação e métodos escritos",
    level: "Anos finais do ensino fundamental",
    note: "Objetivo redigido em relação ao conteúdo oficial; nenhum texto de currículo é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Multiplique um número de dois algarismos por um de um algarismo. Decomponha-o por valor posicional.",
      evidence:
        "O aluno calcula 23 vezes 4 como 92 fazendo 20 vezes 4 e 3 vezes 4 separadamente, em vez de somar 23 quatro vezes.",
    },
    {
      statement: "Multiplique dois números de dois algarismos. Comece o segundo produto parcial uma coluna à esquerda.",
      evidence:
        "O aluno calcula 23 vezes 14 como 322 e explica por que o segundo produto parcial é 230 e não 23.",
    },
    {
      statement: "Diga quando a multiplicação torna um número menor. Preveja o tamanho de um produto antes de calculá-lo.",
      evidence:
        "O aluno diz que multiplicar por um número menor que um toma uma parte da quantidade, então 0,5 vezes 0,5 é 0,25 e não 2,5.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "addition"],
    check: [
      {
        id: "d1",
        question: "Em 23, quanto vale o 2?",
        answer: "Vinte, porque está na coluna das dezenas.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "Se você mover um algarismo uma coluna para a esquerda, o que acontece com seu valor?",
        answer: "Fica dez vezes maior, e é por isso que um produto parcial muda de coluna.",
        targets: ["place-value"],
      },
      {
        id: "d3",
        question: "Quanto é 7 vezes 8, e quanto é 230 mais 92?",
        answer:
          "56 e 322. O método supõe a tabuada e a adição em colunas, em vez de ensiná-las de novo. Se 7 vezes 8 ainda não estiver seguro, construa como cinco vezes 8 mais duas vezes 8. Se 230 mais 92 ainda não estiver seguro, some as dezenas e as unidades por coluna primeiro; os dois caminhos voltam ao mesmo produto.",
        targets: [],
      },
      {
        id: "d4",
        question: "Quanto é 20 mais 3?",
        answer:
          "23. A decomposição de 23 em 20 e 3 é o passo que o método usa. Se não estiver claro, mostre com duas dezenas e três unidades, depois junte de novo.",
        targets: ["addition"],
      },
    ],
  },

  introduction: {
    hook:
      "Um salão tem quatorze fileiras de vinte e três cadeiras. Ninguém conta cada cadeira. Os lugares formam um retângulo. Você pode cortar o retângulo em partes fáceis de contar. Dez fileiras de vinte e três, e quatro fileiras de vinte e três.",
    why:
      "A multiplicação junta grupos iguais. Os métodos escritos cortam um retângulo em partes que você já conhece. É por isso que o valor posicional importa aqui. Você pode separar a resposta em uma parte de dezenas e uma parte de unidades. Depois soma as partes de novo. Isso também explica por que multiplicar pode tornar um número menor. A lição precisa de duas habilidades anteriores: a tabuada e a adição em colunas. A terceira pergunta inicial as testa. Se alguma faltar, ela indica um caminho de volta.",
  },

  explanation: [
    {
      heading: "A multiplicação junta grupos iguais",
      paragraphs: [
        "A multiplicação é uma forma rápida de juntar grupos iguais. Quatro grupos de três formam doze. Cada grupo tem exatamente a mesma quantidade. A adição repetida dá o mesmo total aqui. Três mais três mais três mais três é doze. Sete responderia quatro mais três. Essa é outra pergunta. Um quadro é outra imagem da mesma coisa. Imagine quatro fileiras com três fichas em cada fileira. O produto é a contagem total de fichas. Aqui o produto é doze.",
        "A tabuada guarda esses fatos. Saber que seis vezes sete são quarenta e dois economiza tempo depois. Você pode fatorar, estimar e perceber padrões rapidamente. Você não reconstrói cada produto do zero. Um fato memorizado libera sua atenção para o método escrito. Os fatores são os números que você multiplica. Em quatro vezes três, os fatores são quatro e três. Trocar a ordem deles não altera a resposta. Isso se chama lei comutativa.",
      ],
    },
    {
      heading: "Decomponha por valor posicional",
      paragraphs: [
        "Vinte e três vezes quatro parece difícil no começo. Vinte e três não é um fato que a tabuada guarda. Então decomponha em vinte e três. Decompor significa separar por valor posicional. Quatro grupos de vinte formam oitenta. Quatro grupos de três formam doze. Oitenta mais doze formam noventa e dois. A separação é justa porque as partes voltam a formar vinte e três. Cada parte recebe o mesmo multiplicador, quatro. A lei distributiva justifica esse passo.",
        "O método da grade desenha a mesma separação como um retângulo. Imagine um retângulo com vinte e três de comprimento e quatro de largura, cortado em dois. Um bloco é vinte por quatro, que contém oitenta. O outro é três por quatro, que contém doze. Somar os dois blocos dá noventa e dois. A multiplicação curta escreve o mesmo cálculo em colunas. Quando quatro vezes três dá doze, o doze transborda da coluna das unidades. Dez unidades viram uma dezena, então o um é transportado. Depois essa dezena é somada à coluna das dezenas. O transporte funciona porque dez unidades são iguais a uma dezena. É uma troca, não uma regra mágica. O método da grade pressupõe que cada algarismo mantém seu valor posicional. Essa suposição trata vinte como duas dezenas, não como um dois.",
      ],
    },
    {
      heading: "O segundo produto parcial muda uma coluna para a esquerda",
      paragraphs: [
        "Agora multiplique vinte e três por quatorze. Imagine quatorze fileiras de vinte e três cadeiras. Corte as quatorze fileiras em dez fileiras e quatro fileiras. Dez fileiras de vinte e três formam duzentos e trinta. Quatro fileiras formam noventa e dois, como antes. Some as partes: duzentos e trinta mais noventa e dois é trezentos e vinte e dois. Essas duas partes são os produtos parciais. O 1 em quatorze vale dez, não um. É por isso que o segundo produto parcial se desloca uma coluna para a esquerda. Escrever vinte e três sem esse deslocamento é o erro clássico. Ele trata uma dezena como uma unidade.",
        "Uma grade completa para vinte e três por quatorze mostra quatro blocos. São dez por vinte, dez por três, quatro por vinte e quatro por três. Seus valores são duzentos, trinta, oitenta e doze. O total é trezentos e vinte e dois outra vez. A ordem dos fatores não muda o produto. Oito vezes cinco é igual a cinco vezes oito, ambos quarenta. O modelo de área supõe que os lados mantêm comprimento constante. Também supõe que os blocos se encaixam sem frestas nem sobreposições.",
      ],
    },
    {
      heading: "Preveja o tamanho antes de calcular",
      paragraphs: [
        "A multiplicação nem sempre torna um número maior. Multiplicar por um número menor que um toma uma fração da quantidade. Metade de metade é um quarto, então 0,5 vezes 0,5 é 0,25. Isso é quatro vezes menor que 0,5 vezes 2. O método escrito continua valendo. Multiplique os algarismos como números inteiros e depois coloque a vírgula. Conte as casas decimais dos dois fatores para colocá-la. Cinco décimos vezes cinco décimos tem duas casas decimais na resposta. Uma estimativa rápida pega uma vírgula fora do lugar. Quarenta vezes trinta é mil e duzentos, então uma resposta com quatro algarismos se encaixa. O mesmo princípio vale para a multiplicação longa com decimais.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "Vinte e três vezes quatro se separa em vinte vezes quatro mais três vezes quatro. A conta mostra que 80 + 12 dá 92, e o 12 das unidades forma uma dezena.",
      notation: "23 × 4 = (20 × 4) + (3 × 4) = 80 + 12 = 92",
      caption:
        "O retângulo se divide em vinte vezes quatro e três vezes quatro. O doze das unidades forma uma dezena. Essa dezena vai para a coluna das dezenas.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Catorze vezes vinte e três é um retângulo de largura 14 e altura 23, cortado em quatro blocos. A figura mostra os quatro produtos parciais, 200, 30, 80 e 12, que se somam.",
      notation: "(10 + 4) × (20 + 3) = 200 + 30 + 80 + 12",
      caption:
        "Quatro blocos, quatro produtos parciais. O bloco 200 é aquele que a linha deslocada representa.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body:
        "Quatro saltos de 23 podem ser separados em quatro saltos de 20 e quatro saltos de 3. O esquema mostra que 80 + 12 = 92, sem mudar o total.",
      notation: "4 × 20 = 80; 4 × 3 = 12; 80 + 12 = 92",
      caption:
        "Os saltos não são quatro saltos de 23 em escala. São os mesmos quatro grupos, separados por valor posicional. Quatro vezes vinte chegam a oitenta. Quatro vezes três acrescentam doze. As partes se juntam em noventa e dois.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Calcule 23 vezes 4.",
      steps: [
        {
          move: "Decomponha 23 em 20 e 3 antes de multiplicar.",
          why:
            "Vinte e três não é um fato que você sabe de cor. Vinte e três são. A decomposição transforma um produto difícil em dois fáceis.",
        },
        {
          move: "Multiplique cada parte por 4. Vinte vezes quatro dá 80. Três vezes quatro dá 12.",
          why:
            "As duas partes recebem o mesmo 4. Juntas elas formam o número inteiro. Multiplicar só uma parte responderia outra pergunta.",
        },
        {
          move: "Some as partes: 92. Transporte a dezena do 12 para a coluna das dezenas.",
          why:
            "Oitenta e doze formam noventa e dois. A dezena dentro do doze é por que o método registra um transporte. Ele não escreve doze na coluna das unidades.",
        },
      ],
      answer: "92",
    },
    {
      id: "w2",
      prompt: "Calcule 23 vezes 14.",
      steps: [
        {
          move: "Decomponha 14 em 10 e 4. Multiplique 23 por cada parte.",
          why:
            "Quatorze fileiras de vinte e três são dez fileiras mais quatro fileiras. A decomposição mantém cada produto pequeno o bastante para ter certeza.",
        },
        {
          move: "Quatro fileiras dão 92. Dez fileiras dão 230. Multiplicar por dez move cada algarismo uma coluna para a esquerda.",
          why:
            "O 1 em 14 está na coluna das dezenas. Ele multiplica por dez, não por um. Esse deslocamento é por que a segunda linha começa uma coluna à esquerda.",
        },
        {
          move: "Some os dois produtos parciais. 230 mais 92 é 322.",
          why:
            "As duas partes são os dois pedaços de um retângulo. O total é a contagem de cadeiras. Escrever 23 em vez de 230 perde duzentos.",
        },
      ],
      answer: "322",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "A segunda linha do método escrito é o produto das unidades escrito de novo.",
      whyItFails:
        "A segunda linha é multiplicada pelo algarismo das dezenas. Então cada algarismo nela é dez vezes maior. Vinte e três vezes o 1 em quatorze é duzentos e trinta. Não é vinte e três. Deixar o deslocamento de fora perde duzentos. Então 23 vezes 14 dá 115, cerca de um terço da resposta verdadeira.",
      correction:
        "Escreva um zero na coluna das unidades da segunda linha. Ou comece uma coluna à esquerda. Diga em voz alta que a linha conta dezenas. O posicionamento é a matemática. Não é uma escolha de layout.",
      contrast: {
        wrong: "23 × 14 = 23 + 92 = 115",
        right: "23 × 14 = 230 + 92 = 322",
      },
    },
    {
      id: "m2",
      belief: "Multiplicar sempre torna um número maior. Então um produto deve ser maior que os dois fatores.",
      whyItFails:
        "A multiplicação aumenta uma quantidade só quando o multiplicador é maior que um. Metade de metade é um quarto. Então 0,5 vezes 0,5 é 0,25. Isso é menor que qualquer um dos fatores. Um fator é um dos números que você multiplica. Um aluno que pensa o contrário aceita uma vírgula no lugar errado. 2,5 cabe na expectativa. 0,25 não.",
      correction:
        "Preveja o tamanho antes de calcular. Dois décimos de três décimos devem ser menor que três décimos. Se os algarismos dão uma resposta maior, a vírgula está no lugar errado. A previsão pega isso.",
      contrast: {
        wrong: "0,5 × 0,5 = 2,5, porque multiplicar torna os números maiores",
        right: "0,5 × 0,5 = 0,25, porque metade de metade é um quarto",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Calcule 68 vezes 7.",
      hint: "Decomponha 68 em 60 e 8, depois multiplique cada parte por 7.",
      answer: "476, porque 60 vezes 7 são 420 e 8 vezes 7 são 56",
      feedback: {
        correct: "Separar por valor posicional manteve os dois produtos dentro da tabuada.",
        incorrect: "Sessenta vezes sete dá 420 e oito vezes sete dá 56; somando, dá 476.",
      },
    },
    {
      id: "p2",
      prompt: "Calcule 34 × 12. Diga por que a segunda linha começa uma coluna à esquerda.",
      hint: "Doze é dez e dois. Multiplique por cada um e alinhe os resultados por valor posicional.",
      answer: "408, porque 34 dezenas são 340 e 34 vezes 2 são 68",
      feedback: {
        correct: "Você colocou o produto das dezenas onde seu valor pertence.",
        incorrect: "O 1 em 12 vale dez, então 34 vezes ele é 340, não 34.",
      },
    },
    {
      id: "p3",
      prompt: "Sem calcular, decida se 0,4 vezes 0,6 é mais ou menos que 0,4.",
      hint: "O multiplicador é menor que um, então pergunte que fração de 0,4 você está tomando.",
      answer: "Menos, porque seis décimos de 0,4 é uma parte de 0,4",
      feedback: {
        correct: "A previsão é a verificação que pega uma vírgula fora do lugar.",
        incorrect: "Você está tomando seis décimos de 0,4, o que deve ser menor que o próprio 0,4.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcule 36 vezes 17.",
      modelAnswer: "612",
      marking: [
        "Multiplica pelo algarismo das dezenas como dezenas, deslocando o produto uma coluna para a esquerda: 36 dezenas são 360, não 36.",
        "Soma os dois produtos parciais: 360 mais 252 é igual a 612.",
      ],
      check: { accepted: ["612"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Um aluno calcula 23 vezes 14 como 115, escrevendo 23 e depois 92 na linha seguinte e somando. Explique o erro e dê a resposta correta.",
      modelAnswer:
        "A segunda linha é o produto de 23 pelo 1 em 14, e esse 1 vale dez, então a linha deveria ser 230 e não 23. Quatorze fileiras de vinte e três são dez fileiras de vinte e três mais quatro fileiras, o que é 230 mais 92, dando 322. O 115 do aluno é a soma de quatro fileiras e uma fileira, então conta cinco fileiras em vez de quatorze.",
      marking: [
        "Identifica que o 1 em 14 multiplica como dez, não como um.",
        "Mostra o segundo produto parcial como 230, ou explica o deslocamento de coluna.",
        "Dá 322 e liga isso às duas partes do retângulo.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Sem calcular o produto, decida se 0,6 vezes 0,8 é maior ou menor que 0,6. Explique sua decisão.",
      modelAnswer:
        "É menor. 0,8 é menos que um, então multiplicar por ele toma oito décimos de 0,6 em vez de acrescentar a ele. Uma parte de uma quantidade positiva é menor que a quantidade inteira, então o produto é 0,48, abaixo de 0,6.",
      marking: [
        "Afirma que 0,8 é menor que um, então a operação toma uma parte de 0,6.",
        "Conclui que o produto é menor que 0,6, não maior.",
        "Dá 0,48 como valor coerente.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Calcule 27 vezes 43.",
      modelAnswer: "1161",
      marking: [
        "Decompõe 43 em 40 e 3, mantendo o valor de dezena do 4.",
        "Usa 27 × 40 = 1.080 e 27 × 3 = 81, depois soma para obter 1.161.",
      ],
      check: { accepted: ["1161", "1,161"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Um assentador está revestindo um piso com doze pisos de largura e trinta e quatro pisos de comprimento, e tem 400 pisos na van. Use uma multiplicação que você possa justificar. Decida se a van tem o suficiente. Explique como você sabe que a resposta tem o tamanho certo.",
      whyItTransfers:
        "Os números exigem o método de dois algarismos, a pergunta pede uma decisão e não um produto, e o aluno precisa justificar o tamanho da resposta em uma situação em que um erro tem custo.",
      answer:
        "O piso precisa de 408 pisos, porque 34 dezenas são 340 e 34 vezes 2 são 68. A van tem 400, então faltam oito; a estimativa de cerca de 400 confirma o tamanho.",
      marking: [
        "Multiplica 34 por 12, decompondo 12 em dez e dois.",
        "Dá 408 e compara com 400.",
        "Afirma a decisão de que faltam pisos na van, de forma coerente com o produto.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Calcule 46 vezes 3.",
      answer: "138, porque 40 vezes 3 são 120 e 6 vezes 3 são 18.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Sem calcular, 0,7 vezes 0,8 é mais ou menos que 0,7?",
      answer: "Menos, porque oito décimos de 0,7 é uma parte dele.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Um retângulo tem 18 pisos de largura e 24 pisos de comprimento. Calcule sua área e explique os dois produtos parciais.",
      answer:
        "432 pisos. Decomponha 24 em 20 e 4: 18 vezes 20 é 360, e 18 vezes 4 é 72; os dois produtos parciais somam 432.",
      when: "month-later",
    },
  ],

  summary: [
    "A multiplicação junta grupos iguais. Um retângulo é sua imagem natural.",
    "Separar um número por valor posicional transforma um produto difícil em dois fáceis.",
    "O algarismo das dezenas conta dezenas. Então seu produto parcial muda uma coluna para a esquerda.",
    "Multiplicar por um número menor que um toma uma parte. Então o produto é menor.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada produto parcial é anunciado com o multiplicador que o produziu, para que o deslocamento de coluna seja descrito em vez de visto.",
    },
    {
      need: "dyslexia",
      alternative:
        "O modelo de área é rotulado com todos os quatro produtos parciais, e o método escrito aparece ao lado com rótulos correspondentes.",
    },
    {
      need: "motor",
      alternative:
        "Os produtos parciais podem ser digitados um por linha, com o alinhamento de coluna cuidado pela página, para que o método não se perca por erros de espaçamento.",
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
