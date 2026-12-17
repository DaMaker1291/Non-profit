import type { AuthoredLesson } from "../../../lesson-contract";

// Portuguese draft, Batch 44 — order of operations.
// All numbers, symbols, IDs and answer keys are unchanged from the English lesson.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "order-ops",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Matemática, números: ordem das operações, parênteses e potências",
    level: "Ensino Fundamental I ao Ensino Fundamental II",
    note: "Objetivo redigido a partir do conteúdo curricular publicado; nenhum texto de programa é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Calcular uma expressão com várias operações. Dizer por que a multiplicação vem antes da adição.",
      evidence:
        "O aluno calcula 2 + 3 × 4 como 14 e diz que o produto é uma única quantidade de doze à qual o dois é somado, em vez de ler o três como um número separado a somar.",
    },
    {
      statement:
        "Usar a ordem das operações, incluindo parênteses. Multiplicação e divisão têm a mesma prioridade, então se resolve da esquerda para a direita.",
      evidence:
        "O aluno calcula 12 ÷ 3 × 2 como 8, e não 2, e diz que a divisão vem primeiro porque está à esquerda na mesma prioridade.",
    },
    {
      statement: "Colocar parênteses em uma expressão para que ela tenha um valor pedido.",
      evidence:
        "O aluno coloca parênteses em 3 + 4 × 5 como (3 + 4) × 5 para obter 35, e sabe dizer por que a forma sem parênteses dá 23.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "multiplication"],
    check: [
      {
        id: "o1",
        question: "Quanto é 3 × 4, e quantos grupos de três isso representa?",
        answer: "Doze, formado por quatro grupos de três.",
        targets: ["multiplication"],
      },
      {
        id: "o2",
        question: "Em 156, quanto vale o 5?",
        answer: "Cinquenta, porque está na coluna das dezenas.",
        targets: ["place-value"],
      },
    ],
  },

  introduction: {
    hook:
      "Duas pessoas leem os mesmos três números. Uma obtém vinte. A outra obtém quatorze. Nenhuma cometeu erro de conta. Elas discordam sobre qual operação vem primeiro. Uma expressão escrita não tem tom de voz para resolver isso.",
    why:
      "Por isso usamos uma ordem combinada. Ela se chama ordem das operações. É publicada e todas as pessoas compartilham a mesma. Sua função é fazer uma expressão significar uma única coisa. A ordem não é arbitrária. A multiplicação permanece como uma quantidade porque é isso que ela já descreve. Os parênteses deixam um problema dizer qual quantidade ele quer. Aprenda as razões, e a regra precisa de menos memória.",
  },

  explanation: [
    {
      heading: "Uma expressão deve significar uma única coisa",
      paragraphs: [
        "Uma expressão pode conter mais de uma operação. Para calculá-la, todas as pessoas precisam lê-la do mesmo jeito. Então a ordem é uma regra combinada. É uma convenção, não uma escolha pessoal. Sem ela, duas pessoas podem discordar com razão. Uma lê dois mais três vezes quatro da esquerda para a direita e obtém vinte. A outra multiplica primeiro e obtém quatorze. Uma ordem combinada elimina essa dúvida. Toda calculadora e toda planilha obedece à mesma ordem.",
        "A multiplicação tem prioridade por uma razão. Três vezes quatro é uma quantidade. É doze, formado por quatro grupos de três. O dois que está na frente é somado a essa quantidade uma vez. Ler da esquerda para a direita trata o três como algo a somar. Então a soma conta mais do que deveria. A convenção protege o agrupamento que a multiplicação já significa.",
      ],
    },
    {
      heading: "Parênteses, depois potências, depois multiplicar e dividir",
      paragraphs: [
        "Aqui está a ordem. Parênteses vêm primeiro. Depois potências, também chamadas de exponenciação. Depois multiplicação e divisão. Depois adição e subtração. Resolva primeiro o que está dentro dos parênteses mais internos. Um parêntese existe para dizer que essa parte é uma única quantidade. Potências vêm em seguida, porque uma potência é um jeito curto de escrever fatores iguais. Multiplicação e divisão têm a mesma prioridade. Adição e subtração têm a prioridade seguinte. Quando duas operações têm a mesma prioridade, resolva da esquerda para a direita.",
        "Uma potência é um jeito curto de escrever uma multiplicação repetida. Dois ao cubo significa dois vezes dois vezes dois. Isso é oito. A potência é uma única quantidade, então calcule-a antes da multiplicação ao redor. Em três mais dois ao cubo vezes dois, a potência dá oito. Depois oito vezes dois é dezesseis. Depois some o três uma vez, e você obtém dezenove. A potência se aplica apenas ao número logo abaixo dela. Esse número se chama base. O expoente se aplica só à base, não à expressão inteira.",
        "Ter a mesma prioridade importa mais do que parece. Doze dividido por três vezes dois é oito. Não é dois. A divisão vem primeiro, depois a multiplicação. O dois não está dentro do sinal de divisão. A subtração funciona do mesmo jeito. Dez menos três menos dois é cinco. A primeira subtração deixa sete. A segunda tira dois disso. Leia a expressão como uma série de passos em cada prioridade. Não a leia como uma lista de símbolos.",
      ],
    },
    {
      heading: "Você pode acrescentar parênteses, não só obedecê-los",
      paragraphs: [
        "Os parênteses não estão ali só para serem obedecidos. Você pode escrevê-los. Dois, três e quatro dão quatorze quando a multiplicação vem primeiro. Dão vinte quando você coloca a adição entre parênteses. Então os mesmos números podem ter valores diferentes. Escrever um parêntese é o jeito de um problema dizer qual quantidade ele quer. Substitua os números de volta depois de colocar os parênteses. Substituir é colocar os números de volta. É assim que você confere que não mudou o valor.",
        "Então os parênteses são uma ferramenta para resolver, não uma regra para sobreviver. Você pode partir de um valor-alvo. Depois perguntar qual agrupamento o produz. Suponha que três mais quatro vezes cinco deva ser igual a trinta e cinco. Então a adição precisa estar entre parênteses. Só a forma com parênteses soma primeiro. Trabalhar de trás para frente a partir do alvo é o raciocínio que uma questão de parênteses pede. Também é o passo mais esquecido.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "Em 2 + 3 × 4, a multiplicação forma primeiro uma única quantidade de doze. A regra mostra que depois se soma o 2: 2 + 12 = 14.",
      notation: "2 + 3 × 4 = 14",
      caption:
        "O produto é uma única quantidade. Então o dois é somado uma vez a doze. Não é somado ao três.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body: "Com parênteses, 2 + 3 vira primeiro uma única quantidade, que é 5. A regra mostra que 5 × 4 = 20, porque o parêntese muda qual quantidade é um grupo.",
      notation: "(2 + 3) × 4 = 20",
      caption:
        "O parêntese muda qual quantidade é um grupo. O valor muda junto. Nenhuma das formas está errada. Elas respondem a perguntas diferentes.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body: "Divisão e multiplicação têm a mesma prioridade, então se resolve da esquerda para a direita. A regra mostra que 12 ÷ 3 = 4 e depois 4 × 2 = 8.",
      notation: "12 ÷ 3 × 2 = 8",
      caption:
        "Quatro vem da divisão. O dois multiplica esse quatro. Ler o dois como parte do divisor daria dois.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Calcule 2 + 3 × 4.",
      steps: [
        {
          move: "Encontre primeiro a multiplicação: 3 × 4 = 12. É uma única quantidade agrupada.",
          why:
            "A multiplicação tem prioridade sobre a adição. Então o produto é uma única quantidade. Não são dois números tratados em turnos.",
        },
        {
          move: "Some o 2 a essa quantidade: 2 + 12 = 14.",
          why:
            "Resta uma única adição. Ela se aplica ao produto inteiro. Não se aplica ao três sozinho.",
        },
        {
          move: "Tente a outra leitura: (2 + 3) × 4 = 20. Um parêntese precisa ser escrito quando esse valor é pretendido. Sem parênteses, o valor é 14.",
          why:
            "Ver os dois valores mostra o que um parêntese faz. É uma afirmação sobre agrupamento. Não é enfeite para deixar mais bonito.",
        },
      ],
      answer: "14",
    },
    {
      id: "w2",
      prompt: "Calcule 36 ÷ (2 + 4) × 3.",
      steps: [
        {
          move: "Resolva primeiro o parêntese: 2 + 4 = 6.",
          why:
            "O parêntese diz que a soma é uma única quantidade. É essa quantidade que será dividida.",
        },
        {
          move: "Divida: 36 ÷ 6 = 6.",
          why:
            "Divisão e multiplicação têm a mesma prioridade. A divisão à esquerda vem antes da multiplicação à direita.",
        },
        {
          move: "Multiplique o resultado por 3: 6 × 3 = 18. Confira fazendo o inverso: 18 ÷ 3 × 6 = 36.",
          why:
            "O inverso devolve o número inicial. Isso confirma a ordem de prioridade e o parêntese juntos.",
        },
      ],
      answer: "18",
    },
    {
      id: "w3",
      prompt: "Calcule 3 + 2³ × 2.",
      steps: [
        {
          move: "Resolva primeiro a potência: 2³ = 2 × 2 × 2 = 8.",
          why:
            "Uma potência é uma multiplicação compacta. Então é uma única quantidade e tem prioridade sobre as operações ao redor.",
        },
        {
          move: "Multiplique o 8 por 2: 8 × 2 = 16.",
          why:
            "A multiplicação tem prioridade sobre a adição. Então termine o produto antes de somar o 3.",
        },
        {
          move: "Some o 3 ao produto: 3 + 16 = 19.",
          why:
            "O 3 está fora do produto. É somado uma vez à quantidade inteira, não à base da potência.",
        },
      ],
      answer: "19",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Resolver qualquer expressão da esquerda para a direita, então 2 + 3 × 4 = 20.",
      whyItFails:
        "A esquerda para a direita resolve um empate. Ela só se aplica a operações da mesma prioridade. A multiplicação tem prioridade sobre a adição, porque o produto já é um grupo de doze. O dois é somado a isso uma vez. Usar o desempate cedo demais soma o dois ao três. Essa é uma expressão diferente da escrita.",
      correction:
        "Procure primeiro a maior prioridade na expressão. Parênteses vêm primeiro. Depois potências. Depois multiplicação e divisão. Use a esquerda para a direita só quando duas operações têm essa mesma prioridade.",
      contrast: {
        wrong: "2 + 3 × 4 = 20, somando primeiro porque o dois está à esquerda",
        right: "2 + 3 × 4 = 14, porque 3 × 4 é uma única quantidade de doze",
      },
    },
    {
      id: "m2",
      belief: "A divisão tem prioridade sobre a multiplicação, então 12 ÷ 3 × 2 = 2.",
      whyItFails:
        "Divisão e multiplicação têm a mesma prioridade. Nenhuma é mais forte. Doze dividido por três é quatro. Multiplicar esse quatro por dois dá oito. Ler o dois como parte do divisor transforma a expressão em doze dividido por seis. Essa é outra pergunta, com outra resposta.",
      correction:
        "Trate multiplicação e divisão como uma única prioridade. Dentro dela, resolva da esquerda para a direita. Um sinal de divisão se aplica só ao número logo depois dele. Nunca agarra uma multiplicação seguinte.",
      contrast: {
        wrong: "12 ÷ 3 × 2 = 2, multiplicando o divisor por dois primeiro",
        right: "12 ÷ 3 × 2 = 8, dividindo primeiro porque a divisão está à esquerda",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Calcule 5 + 2 × 6.",
      hint: "Encontre a maior prioridade da expressão antes de fazer qualquer conta.",
      answer: "17, porque 2 × 6 é doze e mais cinco dá dezessete",
      feedback: {
        correct: "A multiplicação foi tratada como uma única quantidade e somada uma vez.",
        incorrect:
          "Dois vezes seis é doze, e o cinco é somado a esse doze, não ao dois.",
      },
    },
    {
      id: "p2",
      prompt: "Calcule (8 − 3) × 4.",
      hint: "O parêntese diz qual parte é uma única quantidade.",
      answer: "20, porque o parêntese forma cinco e cinco vezes quatro é vinte",
      feedback: {
        correct: "O parêntese foi resolvido primeiro, então a multiplicação se aplicou à diferença inteira.",
        incorrect:
          "Oito menos três é cinco, e o parêntese transforma essa diferença na quantidade multiplicada.",
      },
    },
    {
      id: "p3",
      prompt: "Coloque parênteses para que 3 + 4 × 5 seja igual a 35.",
      hint: "Trabalhe de trás para frente a partir do alvo: qual quantidade precisa ser multiplicada por cinco?",
      answer: "(3 + 4) × 5 = 35",
      feedback: {
        correct: "O parêntese transformou a soma na quantidade multiplicada, que é o que o alvo pedia.",
        incorrect:
          "Para a resposta ser trinta e cinco, sete precisa ser multiplicado por cinco, então a adição precisa estar entre parênteses.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcule 4 + 6 ÷ 2.",
      modelAnswer: "7",
      marking: [
        "Faz a divisão antes da adição, porque a divisão tem prioridade sobre a adição.",
        "Dá o resultado como 7.",
      ],
      check: { accepted: ["7"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Um aluno escreve 3 + 4 × 5 = 35 e diz que somou primeiro porque a adição aparece primeiro na expressão. Explique o que está errado. Dê o valor correto. Diga o que tornaria 35 correto.",
      modelAnswer:
        "A adição não tem prioridade sobre a multiplicação; a posição de um símbolo na expressão não decide sua prioridade. Quatro vezes cinco é uma única quantidade de vinte, e somar três dá 23. Para o valor ser 35, sete teria que ser multiplicado por cinco, o que exige a adição entre parênteses: (3 + 4) × 5 = 35. O aluno usou a ordem da esquerda para a direita onde ela não se aplica.",
      marking: [
        "Diz que a multiplicação tem prioridade sobre a adição independentemente da posição.",
        "Dá o valor correto, 23.",
        "Escreve a forma com parênteses (3 + 4) × 5 e explica que ela muda qual quantidade é multiplicada.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Calcule 5 + 3 × 2².",
      modelAnswer: "17",
      marking: [
        "Calcula a potência 2² como 4 antes de multiplicar.",
        "Multiplica 3 × 4 = 12, depois soma 5 ao produto para obter 17.",
      ],
      check: { accepted: ["17"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Um táxi cobra £3 fixos mais £2 por quilômetro rodado. Um aluno calcula a corrida de sete quilômetros como (3 + 2) × 7 = 35 e diz que o parêntese não faz diferença. Dê o valor correto e explique qual quantidade o parêntese mudou.",
      whyItTransfers:
        "O aluno precisa ler uma regra escrita, decidir qual quantidade é fixa e qual é por quilômetro, e expressar essa decisão na ordem das operações. Nenhum cálculo na página mostra se essa leitura foi feita.",
      answer:
        "A corrida é £17, porque 3 + 2 × 7 multiplica o dois pelos sete quilômetros e depois soma o três fixo. O parêntese transforma cinco em uma tarifa por quilômetro, cobrando o valor fixo sete vezes; o £3 fixo é cobrado uma vez, então deve ficar fora da multiplicação.",
      marking: [
        "Dá £17.",
        "Explica que só o £2 é multiplicado pelos sete quilômetros.",
        "Nomeia o que o parêntese mudou: ele fez a taxa fixa parte da tarifa.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Calcule 24 ÷ 4 + 2.",
      answer: "8, porque a divisão dá seis e mais dois dá oito.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Calcule 2 × (7 − 3) + 5.",
      answer: "13, porque o parêntese dá quatro, duas vezes quatro é oito, e mais cinco é treze.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Calcule 5 + 3 × (8 − 2), nomeando a ordem em que você calculou cada parte.",
      answer:
        "23. O parêntese dá seis, a multiplicação dá dezoito e a adição dá vinte e três; a multiplicação acontece antes da adição fora do parêntese.",
      when: "month-later",
    },
  ],

  summary: [
    "Uma expressão tem uma leitura combinada. Todas as pessoas que a calculam obtêm o mesmo valor.",
    "Parênteses vêm primeiro. Depois potências, também chamadas de exponenciação. Depois multiplicação e divisão. Depois adição e subtração.",
    "Multiplicação e divisão têm a mesma prioridade. Adição e subtração também. Dentro de uma prioridade, resolva da esquerda para a direita.",
    "Você pode acrescentar parênteses para dizer qual quantidade quer. Trabalhar de trás para frente a partir de um alvo mostra onde eles ficam.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada passo é anunciado com a operação nomeada e a quantidade que ela produziu, para que a prioridade seja ouvida como uma decisão, não como uma ordem de símbolos.",
    },
    {
      need: "dyslexia",
      alternative:
        "Os parênteses são descritos em palavras ao lado da expressão, e cada exemplo resolvido diz qual quantidade está sendo tratada antes de a conta aparecer.",
    },
    {
      need: "motor",
      alternative:
        "As respostas são digitadas um valor por vez, para que uma expressão seja calculada passo a passo em vez de em uma única caixa que exige a cadeia inteira.",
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
      attribution: "Escopo citado a partir do conteúdo curricular publicado de Matemática para números.",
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
