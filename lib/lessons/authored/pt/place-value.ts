import type { AuthoredLesson } from "../../../lesson-contract";

// Foundation batch 3, concept 1 — the root of the mathematics chain.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "place-value",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Matemática, número: valor posicional e sistema de numeração decimal",
    level: "Anos finais do ensino fundamental",
    note: "Objetivo redigido em relação ao conteúdo oficial; nenhum texto de currículo é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Leia o valor de um algarismo pela sua coluna. Compare dois números pela coluna mais alta que difere, não pelo comprimento.",
      evidence:
        "Diante de 3.040 e 3.400, o aluno diz que 3.400 é maior porque o algarismo das centenas é 4 e não 0, e não compara 3040 com 3400 algarismo por algarismo da esquerda como se fossem independentes.",
    },
    {
      statement: "Escreva um número na forma decomposta. Reconstrua-o a partir das partes.",
      evidence:
        "O aluno escreve 3.040 como 3.000 + 40 e explica que o zero na coluna das centenas mantém essa coluna vazia, em vez de não acrescentar nada.",
    },
    {
      statement: "Explique por que mover um algarismo uma casa para a esquerda multiplica seu valor por dez.",
      evidence:
        "O aluno diz que cada coluna vale dez vezes a coluna à sua direita, então o mesmo algarismo na coluna seguinte vale dez vezes o que valia.",
    },
  ],

  priorKnowledge: {
    conceptIds: [],
    check: [
      {
        id: "d1",
        question: "Conte de 8 em diante, de um em um. O que vem depois do 9?",
        answer:
          "Dez: dez unidades são escritas como 1 na coluna seguinte. Se contar até dez ainda não estiver seguro, conte dez fichas em voz alta antes de começar a lição.",
        targets: [],
      },
      {
        id: "d2",
        question: "Qual é maior, 7 ou 2?",
        answer:
          "Sete. Se comparar quantidades de um algarismo ainda não estiver seguro, coloque sete fichas ao lado de duas e faça pares um a um; as cinco que sobram mostram que sete é maior.",
        targets: [],
      },
    ],
  },

  introduction: {
    hook:
      "Um vendedor lê uma etiqueta de preço em voz alta: quarenta e cinco, não quatro e cinco. Os dois algarismos têm a mesma forma no cartão. Só a posição deles os transformou em um preço.",
    why:
      "Números escritos não são uma lista de algarismos. Cada posição é uma coluna com um valor fixo. O algarismo nela diz quantos há daquela coluna. Essa única regra permite escrever qualquer número com dez símbolos. Também permite que o mesmo algarismo valha quatro ou quatrocentos. As duas perguntas iniciais não são uma prova. Se contar até dez ainda não estiver seguro, faça a ponte curta primeiro. Se comparar dois grupos pequenos ainda não estiver seguro, faça essa ponte primeiro. Depois volte à primeira explicação. Nada mais tarde depende de velocidade. Depende de contar um grupo e dizer qual grupo é maior.",
  },

  explanation: [
    {
      heading: "Cada coluna tem seu próprio valor",
      paragraphs: [
        "Pegue o número quatrocentos e cinquenta e dois. O algarismo 4 não vale quatro. Vale quatro centenas, porque essa é a sua coluna. O 5 vale cinco dezenas, ou seja, cinquenta. O 2 vale duas unidades, ou seja, dois. Some as três quantidades e você obtém o próprio número. É por isso que o mesmo algarismo muda de valor quando muda de lugar. Um algarismo escrito é uma contagem de alguma coisa. A coluna diz o que está sendo contado. As colunas são definidas antes de qualquer algarismo chegar. Nada no próprio algarismo decide isso. É por isso que dez símbolos podem escrever qualquer quantidade que você quiser. Um 7 colocado na casa das dezenas conta setenta. Essa mesma forma na casa dos milhares conta sete mil. Alunos que esquecem isso costumam ler um número algarismo por algarismo. Dizem quatro, cinco, dois em vez de quatrocentos e cinquenta e dois. Ler por coluna corrige esse hábito. Aponte para cada coluna e diga seu valor antes de dizer o número inteiro.",
        "Decompor um número é separá-lo nessas quantidades de coluna. Quatrocentos e cinco se decompõe em quatrocentos e cinco unidades. Escreva 400 + 5 e você mostrou o valor posicional. Reconstrua somando as partes de novo. Isso dá 405 outra vez. Uma coluna zero não acrescenta nada à soma, por isso as pessoas costumam deixá-la de fora ali. Deixá-la de fora do número escrito é outra coisa. A soma pode pular uma coluna vazia; o numeral não pode.",
      ],
    },
    {
      heading: "Cada coluna vale dez da coluna à sua direita",
      paragraphs: [
        "Junte dez unidades e você formou uma dezena. Junte dez dezenas e você tem uma centena. Junte dez centenas e você tem um milhar. Então cada coluna vale dez cópias da vizinha à direita. Mova um algarismo uma coluna para a esquerda e seu valor fica dez vezes maior. Mova-o uma coluna para a direita e seu valor é dividido por dez. O algarismo continua com a mesma forma o tempo todo. Só seu endereço muda. Essa regra é o que faz o transporte funcionar quando uma coluna passa de nove.",
        "À direita da vírgula decimal a regra se inverte. Cada nova coluna ali vale um décimo da anterior. Então um 5 logo depois da vírgula conta cinco décimos. Não conta cinco unidades. A vírgula é uma marca entre duas colunas vizinhas. Não é um muro entre dois números separados. Um número como 3,5 é uma só fileira de colunas. A parte inteira e a parte decimal pertencem ao mesmo número. É por isso que 3,50 e 3,5 nomeiam a mesma quantidade. O zero final não acrescenta valor ali, embora acrescente em outros lugares.",
      ],
    },
    {
      heading: "Um zero mantém uma coluna aberta",
      paragraphs: [
        "Agora veja três mil e quarenta. Um zero ocupa o lugar das centenas. Essa coluna não contém nada. O zero não é só uma ausência, porém. Ele mantém os outros algarismos nos lugares certos. Apague esse zero e todos os algarismos à sua esquerda deslizam para a direita. Três mil e quarenta viraria trezentos e quarenta. É uma quantidade muito diferente. Essa ideia supõe que você lê os algarismos da esquerda para a direita em colunas fixas. O zero é um marcador de posição e faz um trabalho importante. Um número sem ele é um número novo. Nunca é uma forma abreviada do antigo.",
        "Outra armadilha é acreditar que mais algarismos significa uma quantidade maior. Novecentos e noventa e nove têm três algarismos. Mil tem quatro, e é maior. Agora tente o contrário com um número mais curto. Noventa e nove é mais curto que cem e é menor. O comprimento sozinho nunca decide uma comparação. Encontre a coluna à esquerda que não está vazia. Compare os algarismos ali primeiro. Só se eles forem iguais você avança para a coluna seguinte. Essa única coluna vale mais que todas as colunas à sua direita juntas. Por isso ela resolve a maioria das comparações na hora.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "O número 452 mostra o valor de cada coluna: 400 + 50 + 2. Some as três partes e você obtém o número de volta.",
      notation: "452 = 400 + 50 + 2",
      caption:
        "O quatro vale quatro centenas. O cinco vale cinquenta. O dois vale dois. Some as três quantidades e você obtém o número de volta.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Quatro placas de cem, cinco barras de dez e dois cubos mostram 452 em blocos de base dez. A figura mostra a mesma soma escrita por valor de posição.",
      notation: "4 centenas + 5 dezenas + 2 unidades",
      caption:
        "Dez cubos de unidade formam uma barra. Dez barras formam uma placa. Então cada coluna vale dez da coluna à sua direita. É por isso que o transporte funciona.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body: "Os números 3.040 e 3.400 têm os mesmos algarismos, mas em posições diferentes. A reta mostra que 3.400 é maior, porque o 4 está na casa das centenas e vale mais.",
      notation: "3.040 — 3.400",
      caption:
        "Em 3.040 o algarismo das centenas é 0. Em 3.400 é 4. A coluna mais alta que difere decide. Aqui é a coluna das centenas.",
      figure: {
        spec: {
          kind: "number-line",
          min: 3000,
          max: 3500,
          ticks: [
            { value: 3000, label: "3.000" },
            { value: 3500, label: "3.500" },
          ],
          marks: [
            { value: 3040, label: "3.040" },
            { value: 3400, label: "3.400" },
          ],
        },
        caption:
          "3.040 fica logo depois de 3.000. 3.400 está quatrocentos à direita desse mesmo 3.000. Os dois números têm quatro algarismos. Contar algarismos não decide qual é maior. A coluna das centenas decide. Quarenta contra quatrocentos é a diferença que os coloca em lugares distintos.",
      },
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Qual é maior, 452 ou 425? Explique sua resposta.",
      steps: [
        {
          move: "Alinhe os dois números por coluna. Não siga a ordem dos algarismos.",
          why:
            "Comparar da esquerda para a direita só funciona quando as colunas estão alinhadas. Escreva um número embaixo do outro. Coloque as unidades embaixo das unidades. Então cada algarismo fica diante do algarismo da mesma coluna.",
        },
        {
          move: "Compare primeiro a coluna mais alta. Os dois têm 4 centenas. Então as centenas não decidem.",
          why:
            "A coluna mais alta que difere resolve a comparação. Ela vale mais que todas as colunas abaixo. Centenas iguais significam avançar uma coluna para a direita.",
        },
        {
          move: "Compare as dezenas. Cinco dezenas contra duas dezenas. Então 452 é maior.",
          why:
            "Cinquenta é mais que vinte. A coluna das unidades não pode compensar uma diferença de trinta. Então 452 vence 425, embora os algarismos seguintes sugiram o contrário.",
        },
      ],
      answer: "452 é maior, porque 5 dezenas é mais que 2 dezenas",
    },
    {
      id: "w2",
      prompt: "Escreva 3.040 na forma decomposta. Diga o que o zero está fazendo.",
      steps: [
        {
          move: "Leia cada coluna por vez. Há 3 milhares, 0 centenas, 4 dezenas e 0 unidades.",
          why:
            "A forma decomposta funciona coluna por coluna, da esquerda. Leia os algarismos em ordem. Isso impede que as colunas deslizem. O deslizamento é o erro que este passo evita.",
        },
        {
          move: "Escreva só as quantidades que não são zero: 3.000 + 40.",
          why:
            "Zero centenas não acrescenta nada à soma. Então deixe-as de fora da adição. Deixá-las de fora do número escrito é outro erro.",
        },
        {
          move: "Mantenha o zero no número original: 3.040. Ele mantém a coluna das centenas aberta entre o 3 e o 4.",
          why:
            "Sem esse zero os algarismos deslizam para a direita. O número passa a ser lido como trezentos e quarenta. O zero faz um trabalho importante. Não representa uma quantidade.",
        },
      ],
      answer: "3.040 = 3.000 + 40, e o zero mantém a coluna das centenas aberta",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "O número mais longo é sempre o maior.",
      whyItFails:
        "O comprimento conta colunas. Uma coluna pode estar vazia ou ser pequena. Novecentos e noventa e nove têm três algarismos. Mil tem quatro. Mesmo assim mil é maior. O comprimento ignora quanto vale cada coluna.",
      correction:
        "Compare a coluna mais à esquerda que não está vazia. Ela supera todas as colunas à sua direita. Então decide antes de você ler qualquer outro algarismo.",
      contrast: {
        wrong: "999 é maior que 1.000 porque tem mais algarismos preenchidos",
        right: "1.000 é maior porque sua coluna mais alta é a dos milhares",
      },
    },
    {
      id: "m2",
      belief: "Um zero não acrescenta nada, então pode ser retirado do número.",
      whyItFails:
        "O zero não tem valor próprio. Mas ele mantém uma coluna aberta. Retire-o e todos os algarismos à sua direita deslizam uma coluna para a esquerda. Então cada algarismo passa a valer outra coisa. Três mil e quarenta vira trezentos e quarenta.",
      correction:
        "Leia o zero como uma instrução sobre a coluna. Ele não é uma quantidade. Diz que esta coluna está vazia. Não diz que você pode apagar a coluna.",
      contrast: {
        wrong: "3.040 = 340",
        right: "3.040 = 3.000 + 40, com a coluna das centenas vazia",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Quanto vale o algarismo 7 em 5.720?",
      hint: "Diga o nome da coluna em que o 7 está antes de dizer seu valor.",
      answer: "Setecentos, porque está na coluna das centenas",
      feedback: {
        correct: "Você nomeou a coluna primeiro, e é isso que faz o valor aparecer.",
        incorrect: "O 7 não vale sete. Conte as colunas da direita: unidades, dezenas, centenas.",
      },
    },
    {
      id: "p2",
      prompt: "Escreva 6.005 na forma decomposta.",
      hint: "Há duas colunas vazias. Nomeie cada coluna antes de somar qualquer coisa.",
      answer: "6.000 + 5",
      feedback: {
        correct: "Seis milhares e cinco unidades, com as colunas das centenas e das dezenas vazias.",
        incorrect: "Confira as colunas: 6 nos milhares, 0 centenas, 0 dezenas, 5 unidades.",
      },
    },
    {
      id: "p3",
      prompt: "Qual é maior, 4.099 ou 4.100? Diga qual coluna decide.",
      hint: "Os milhares são iguais. Avance uma coluna para a direita e compare de novo.",
      answer: "4.100 é maior; a coluna das centenas decide",
      feedback: {
        correct: "Os dois números têm quatro milhares. 4.099 não tem centenas e 4.100 tem uma centena, então a coluna das centenas decide.",
        incorrect: "Compare coluna por coluna, da esquerda, não algarismo por algarismo dentro do número.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Escreva 3.040 como um número.",
      modelAnswer: "3040",
      marking: [
        "Escreve quatro algarismos, com as mesmas colunas que 3.040.",
        "Mantém o zero entre o 3 e o 4, para que o 4 fique na coluna das dezenas em vez de deslizar para as centenas.",
      ],
      check: { accepted: ["3040", "3,040", "3.040"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Um aluno diz que 999 é maior que 1.000 porque tem três algarismos preenchidos e 1.000 tem só um. Explique o que há de errado nesse raciocínio.",
      modelAnswer:
        "Contar algarismos preenchidos compara colunas como se todas valessem o mesmo. As colunas não são iguais: o 1 em 1.000 vale mil, que é mais que novecentos e noventa e nove. A coluna mais à esquerda que não está vazia decide a comparação.",
      marking: [
        "Afirma que as colunas têm valores diferentes, e não contam todas igual.",
        "Identifica a coluna dos milhares como maior que as centenas, dezenas e unidades juntas.",
        "Conclui que 1.000 é maior, de forma coerente com o raciocínio.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Em 452, o 5 é movido uma casa para a esquerda. Diga seu novo valor. Explique por que o valor mudou nessa mudança de coluna.",
      modelAnswer:
        "Passa a valer 500 em vez de 50. O 5 sai da coluna das dezenas para a coluna das centenas. Cada coluna vale dez vezes a coluna à sua direita, então o mesmo algarismo na coluna seguinte à esquerda vale dez vezes mais: cinco dezenas viram cinco centenas.",
      marking: [
        "Escreve 500, não 50 ou 5.",
        "Explica a mudança como passagem da coluna das dezenas para a das centenas.",
        "Afirma a relação de dez para um entre colunas vizinhas.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Qual é maior, 6.084 ou 6.408? Explique nomeando a coluna mais alta que difere, não contando algarismos.",
      modelAnswer:
        "6.408 é maior. Os dois números têm 6 milhares, então a coluna dos milhares não decide. Os algarismos das centenas diferem: 4 centenas contra 0 centenas, e 400 é mais que 80 + 4. A coluna mais alta que difere, portanto, torna 6.408 maior.",
      marking: [
        "Alinha os números por coluna e observa que os milhares são iguais.",
        "Identifica a coluna das centenas como a mais alta que difere.",
        "Conclui 6.408 e descarta a contagem de algarismos como razão.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Um caixa mostra 1.050 e um recibo imprime 1.500. Um cliente diz que o recibo deve estar errado porque os dois números têm quatro algarismos e os mesmos dois primeiros. Use valor posicional para dizer qual é maior. Explique por que os algarismos sozinhos não decidem.",
      whyItTransfers:
        "A situação é um recibo, não uma folha de exercícios, e os dois números diferem em uma coluna fácil de pular. O aluno precisa aplicar a regra das colunas a uma comparação real, não a um exercício escrito.",
      answer:
        "1.500 é maior, porque o algarismo das centenas é 5 e não 0. Os dois têm 1 milhar, então a decisão passa para a coluna das centenas.",
      marking: [
        "Alinha os números por coluna.",
        "Identifica a coluna das centenas como a que difere.",
        "Conclui que 1.500 é maior, referindo-se à coluna e não à contagem de algarismos.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Quanto vale o algarismo 8 em 2.806?",
      answer: "Oitocentos, porque está na coluna das centenas.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Escreva quatro mil e seis em algarismos.",
      answer: "4.006, com as colunas das centenas e das dezenas vazias.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Escreva trinta mil quatrocentos e sete em algarismos e diga o valor do seu 3.",
      answer:
        "30.407. O 3 está na coluna das dezenas de milhar, então vale trinta mil; o zero mantém a coluna dos milhares aberta e o 4 vale quatrocentos.",
      when: "month-later",
    },
  ],

  summary: [
    "O valor de um algarismo vem da sua coluna. As colunas vão para a esquerda e para a direita a partir das unidades.",
    "Cada coluna vale dez da coluna à sua direita. Um algarismo que se move para a esquerda vale dez vezes mais.",
    "Um zero mantém uma coluna aberta. Retire-o e os algarismos deslizam. Então o número muda.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Os títulos das colunas são anunciados antes dos algarismos abaixo deles, para que o algarismo e sua coluna sejam ouvidos juntos, não como uma sequência de símbolos.",
    },
    {
      need: "dyslexia",
      alternative:
        "Números longos são agrupados por coluna com espaçamento visível, e a forma decomposta é escrita uma coluna por linha.",
    },
    {
      need: "colour-vision",
      alternative:
        "Os blocos de base dez são distinguidos pela forma e por uma contagem impressa, nunca só pela cor.",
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
      author: "Equipa curricular OpenMind",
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
