import type { AuthoredLesson } from "../../../lesson-contract";

// Portuguese draft, Batch 44 — percentages.
// All numbers, symbols, IDs and answer keys are unchanged from the English lesson.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "percentages",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Matemática, números: porcentagens, variação percentual e porcentagem inversa",
    level: "Ensino Fundamental I ao Ensino Médio",
    note: "Objetivo redigido a partir do conteúdo curricular publicado; nenhum texto de programa é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Transformar uma fração, um decimal e uma porcentagem um no outro. Dizer por que uma porcentagem é uma parte de cem.",
      evidence:
        "O aluno explica que 85% e 0.85 e 85/100 são o mesmo valor escrito de três formas, e diz que o denominador é fixo em 100 para que duas quantidades possam ser comparadas.",
    },
    {
      statement: "Calcular uma porcentagem de uma quantidade. Usar partes de dez por cento ou um único multiplicador.",
      evidence:
        "O aluno calcula 15% de 40 como 6, somando 10% e 5% de 40 ou multiplicando 40 por 0.15, e consegue conferir a resposta com uma estimativa de dez por cento.",
    },
    {
      statement:
        "Usar um multiplicador para aplicar uma variação percentual e para desfazê-la. Dizer por que um aumento e uma redução iguais não se cancelam.",
      evidence:
        "O aluno encontra o preço original de £48 depois de 20% de desconto como £60 dividindo por 0.8, e diz que um aumento de 20% seguido de uma queda de 20% multiplica por 1.2 e 0.8, dando 0.96 do início.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["fractions", "decimals"],
    check: [
      {
        id: "pc1",
        question: "O que o 4 em três quartos diz a você?",
        answer: "Que o todo foi cortado em quatro partes iguais e cada parte é um quarto.",
        targets: ["fractions"],
      },
      {
        id: "pc2",
        question: "Escreva 0.25 como fração irredutível.",
        answer: "Um quarto, porque 25 centésimos simplificam para um quarto.",
        targets: ["decimals"],
      },
    ],
  },

  introduction: {
    hook:
      "Duas lojas dizem 15% de desconto. Uma aplica o desconto em um produto de £40. A outra aplica em um produto de £400. A porcentagem é a mesma. A economia não é. Uma porcentagem não é uma quantidade. É uma parte de um todo, contada em centésimos.",
    why:
      "É isso que torna as porcentagens úteis. Metade de uma turma pequena e metade de uma turma grande são números diferentes. São a mesma parte. Para comparar partes, você precisa de uma unidade comum. Uma porcentagem é essa unidade: um centésimo do todo. Leia-a como parte, não como número isolado. Então três tarefas viram uma única habilidade. Mudar de forma, calcular uma porcentagem e aplicar uma variação usam multiplicadores.",
  },

  explanation: [
    {
      heading: "Uma porcentagem é uma parte contada em centésimos",
      paragraphs: [
        "A expressão por cento significa em cada cem. Uma porcentagem escreve uma parte com denominador fixo de cem. Então 15% nomeia quinze centésimos do todo. Corresponde à fração 15/100 e ao decimal 0.15. Três formas de escrever um valor continuam sendo um valor. Como o número de baixo nunca muda, duas porcentagens comparam com justiça. Um desconto e uma nota de prova contam centésimos do próprio todo. Cem é a unidade comum que torna essa comparação justa. Duas frações com denominadores diferentes são difíceis de comparar. Escrever as duas sobre 100 coloca ambas no mesmo patamar.",
        "Uma parte também pode ser maior que um todo. Um preço pode subir 120%, o que é 1.2 vez o preço antigo. A parte de uma turma, porém, não pode passar de 100%. Uma porcentagem abaixo de 1 é pequena, não zero. Meio por cento de 400 é 2, porque 0.005 × 400 = 2. Frações viram porcentagens do mesmo jeito. Ajuste a fração para que o denominador vire 100, ou multiplique por 100. Três quartos são 75 centésimos, então são 75%. Uma nota de 80% significa 80 pontos em cada 100 possíveis. Lembre que uma porcentagem sempre age sobre o próprio todo. A mesma parte de dois todos diferentes dá duas quantidades diferentes.",
      ],
    },
    {
      heading: "Uma porcentagem de uma quantidade é uma multiplicação",
      paragraphs: [
        "Para calcular uma porcentagem de uma quantidade, transforme a porcentagem em decimal e multiplique. Quinze por cento de quarenta é 40 × 0.15, que dá 6. Separar a porcentagem também funciona e não precisa de calculadora. Dez por cento de quarenta é 4. A parte de 5% é metade de 4, então 2. Some 4 e 2 para obter 6. A separação funciona porque 15% é 10% mais 5%. Essa separação supõe que as partes somam a porcentagem inteira. O multiplicador 0.15 é quinze centésimos, então faz o mesmo trabalho.",
        "Uma parte de dez por cento dá uma conferência rápida de tamanho. Dez por cento é um décimo da quantidade. Então 15% de 40 deve ficar um pouco acima de 4. Seis passa nessa conferência, e 60 falha. A conferência também mostra por que duas porcentagens podem enganar. Quinze por cento de uma quantidade grande pode vencer 40% de uma pequena. Arredonde os números primeiro e depois veja se a resposta exata parece razoável. A multiplicação resolve a comparação. Compare os multiplicadores em vez das duas porcentagens, e o resultado maior fica claro.",
      ],
    },
    {
      heading: "Uma variação é um multiplicador, então desfaça dividindo",
      paragraphs: [
        "Um aumento de vinte por cento multiplica por 1.2. Uma queda de vinte por cento multiplica por 0.8. Duas variações seguidas significam dois multiplicadores, e você os multiplica. Um aumento seguido de uma queda igual dá 1.2 × 0.8 = 0.96. A quantidade final é noventa e seis centésimos do início, não o próprio início. Tente quarenta libras. Sobe para £48 e depois cai para £38.40. Multiplicar dois multiplicadores supõe que cada porcentagem age sobre a nova quantidade. A segunda porcentagem age sobre o preço aumentado. Então as duas variações não se cancelam. Questões de juros e impostos usam a mesma ideia de multiplicador.",
        "Questões de porcentagem inversa percorrem a variação ao contrário. Isso supõe que o desconto foi calculado sobre o preço antes de ser aplicado. Um casaco custa £48 depois de vinte por cento de desconto. Os £48 são oitenta por cento do preço antes da liquidação. Então divida £48 por 0.8, o que dá £60. Somar vinte por cento a £48 é um erro comum. Dá £57.60, e vinte por cento de desconto sobre isso dá £46.08. Guarde o multiplicador e divida por ele para voltar. Depois multiplique por 1.2 para acrescentar vinte por cento de volta.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.area-model",
      body:
        "Uma malha de cem quadrados tem 15 quadrados sombreados, e cada quadrado é um por cento do todo. A figura mostra que 15% de 40 é 15 centésimos de 40, que dá 6.",
      notation: "15% de 40 = 6",
      caption:
        "Quinze quadrados em cem são quinze centésimos. Aplicados a quarenta, cada quadrado vale 0.4. Quinze deles fazem 6.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 40,
          ticks: [
            { value: 0, label: "0" },
            { value: 10, label: "10" },
            { value: 20, label: "20" },
            { value: 30, label: "30" },
            { value: 40, label: "40" },
          ],
          marks: [{ value: 6, label: "6 = 15% de 40" }],
        },
        caption:
          "Seis é quinze centésimos do caminho de 0 a 40. Então 6 é 15% de 40. As marcas cortam o todo em quatro partes de dez. Seis fica entre 0 e 10, um pouco depois da metade. A malha de cem quadrados sombreia a mesma parte.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body: "Separar 15% em 10% e 5% facilita a conta sem calculadora. A conta mostra que 10% de 40 é 4 e 5% é 2, então 4 + 2 = 6.",
      notation: "15% de 40 = 10% + 5% = 4 + 2 = 6",
      caption:
        "Dez por cento é um décimo da quantidade. Cinco por cento é metade disso. O caminho da separação e o multiplicador 0.15 concordam.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body: "Um aumento de 20% e uma queda de 20% são dois multiplicadores: 1.2 e 0.8. A conta mostra que 40 × 1.2 × 0.8 = 38.40, porque o segundo multiplicador age sobre o preço já aumentado.",
      notation: "40 × 1.2 × 0.8 = 38.40",
      caption:
        "O segundo multiplicador age sobre o preço aumentado, não sobre o início. Juntos dão 0.96 do início, não 1.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Calcule 15% de 40.",
      steps: [
        {
          move: "Leia a porcentagem como parte. 15% é quinze centésimos, ou 0.15.",
          why:
            "Uma porcentagem é uma fração. O denominador é fixo em 100. Divida por 100 para escrever o decimal.",
        },
        {
          move: "Multiplique a quantidade por essa parte. 40 × 0.15 = 6.",
          why:
            "Uma porcentagem de uma quantidade é essa parte dela. A operação é multiplicação, não uma regra separada.",
        },
        {
          move: "Confira pelo caminho da separação. 10% de 40 é 4. 5% é 2. Então 4 + 2 = 6.",
          why:
            "Dois caminhos concordam. A resposta também fica perto de um décimo por dez por cento. Isso a torna confiável.",
        },
      ],
      answer: "6",
    },
    {
      id: "w2",
      prompt: "Um casaco custa £48 depois de um desconto de 20%. Calcule o preço antes do desconto.",
      steps: [
        {
          move: "Diga o que £48 é. Depois de 20% de desconto, é 80% do preço original.",
          why:
            "Um desconto de vinte por cento deixa oitenta por cento. Então o preço da etiqueta é uma parte do original, não o original.",
        },
        {
          move: "Escreva a relação como multiplicador. Original × 0.8 = 48.",
          why:
            "Uma redução percentual é uma multiplicação. Isso torna a relação reversível por divisão.",
        },
        {
          move: "Divida para desfazer. 48 ÷ 0.8 = 60. Confira que 60 × 0.8 = 48.",
          why:
            "Dividir pelo multiplicador devolve a quantidade de onde o desconto partiu. A conferência confirma o preço de £60.",
        },
      ],
      answer: "£60",
    },
    {
      id: "w3",
      prompt: "Escreva 85% como decimal. Escreva como fração irredutível. Explique por que os três nomes descrevem a mesma quantidade.",
      steps: [
        {
          move: "Escreva a porcentagem sobre cem. 85% = 85/100.",
          why:
            "Por cento significa por cem. O denominador é 100 antes de qualquer simplificação.",
        },
        {
          move: "Divida por 100 para escrever o decimal. 85/100 = 0.85.",
          why:
            "Dividir por 100 move cada algarismo duas colunas para a direita. 85 unidades viram 8 décimos e 5 centésimos.",
        },
        {
          move: "Simplifique dividindo numerador e denominador por 5. 85/100 = 17/20.",
          why:
            "O valor continua o mesmo. A contagem e o tamanho da parte são divididos por 5. 17/20 é a mesma parte com pedaços maiores.",
        },
      ],
      answer: "85% = 0.85 = 17/20",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Para encontrar o preço antes de um desconto de 20%, some 20% do preço com desconto. Então £48 vira £57.60.",
      whyItFails:
        "Vinte por cento do preço com desconto vêm de uma quantidade menor. Somá-los não pode restaurar o original. O desconto saiu do original. £48 é oitenta por cento desse original. Somar um quinto de £48 dá um preço que, com desconto, daria £46.08, não £48. A porcentagem foi aplicada ao todo errado.",
      correction:
        "Decida qual quantidade é o todo. Depois escolha a operação. Para ir adiante, multiplique pelo multiplicador. Para voltar, divida pelo mesmo multiplicador. £48 ÷ 0.8 = £60.",
      contrast: {
        wrong: "48 + 20% de 48 = £57.60",
        right: "48 ÷ 0.8 = £60, porque £48 é 80% do original",
      },
    },
    {
      id: "m2",
      belief: "Um aumento de 20% seguido de uma queda de 20% devolve o preço ao ponto de partida.",
      whyItFails:
        "As duas porcentagens vêm de quantidades diferentes. O aumento é vinte por cento do original. A queda é vinte por cento do preço aumentado. Esse preço é maior, então a queda tira mais do que o aumento acrescentou. Como multiplicadores, 1.2 × 0.8 = 0.96. Isso deixa noventa e seis por cento do início. £40 vira £48, depois £38.40.",
      correction:
        "Multiplique os multiplicadores. Não some nem subtraia as porcentagens. Só um par cujo produto é 1 devolve o início. 1.2 × 0.8 é 0.96.",
      contrast: {
        wrong: "40 → +20% → 48 → −20% → 40",
        right: "40 × 1.2 × 0.8 = 38.40, porque a queda é tirada de £48",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Calcule 30% de 80.",
      hint: "Trinta por cento são três partes de dez por cento, e dez por cento é um décimo.",
      answer: "24, porque um décimo de 80 é 8 e três desses fazem 24",
      feedback: {
        correct: "A porcentagem foi construída a partir de décimos, o que não precisa de calculadora e é fácil de conferir.",
        incorrect:
          "Dez por cento de 80 é 8, e trinta por cento são três desses, então a resposta é vinte e quatro.",
      },
    },
    {
      id: "p2",
      prompt: "Aumente 250 em 12%.",
      hint: "Um aumento mantém o todo e soma a parte, então o multiplicador é maior que um.",
      answer: "280, porque 250 × 1.12 = 280",
      feedback: {
        correct: "O aumento foi escrito como multiplicador acima de um, então a quantidade original foi mantida.",
        incorrect:
          "Doze por cento de 250 é 30, e somar a 250 dá 280; o multiplicador 1.12 faz os dois passos de uma vez.",
      },
    },
    {
      id: "p3",
      prompt: "Depois de um desconto de 25%, uma jaqueta custa £36. Calcule o preço antes do desconto.",
      hint: "Decida que parte do original £36 representa antes de dividir.",
      answer: "£48, porque £36 é 75% do original e 36 ÷ 0.75 = 48",
      feedback: {
        correct: "O preço com desconto foi tratado como parte do original, então a divisão desfez a variação.",
        incorrect:
          "Um quarto de desconto deixa três quartos, então £36 é setenta e cinco por cento do original e 36 dividido por 0.75 é 48.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcule 18% de 50.",
      modelAnswer: "9",
      marking: [
        "Multiplica por 0.18 ou constrói a quantidade a partir de 10% e 8%, em vez de somar a porcentagem à quantidade.",
        "Dá o resultado como 9.",
      ],
      check: { accepted: ["9"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Um aluno diz que um produto de £40 aumentado em 20% e depois reduzido em 20% volta a £40. Explique o que acontece de verdade e por que as duas porcentagens não se cancelam.",
      modelAnswer:
        "O aumento leva o preço a £48, porque 40 × 1.2 = 48. A queda é vinte por cento de £48, não de £40, então tira £9.60 e deixa £38.40. Escritas como multiplicadores, as duas variações são 1.2 e 0.8, cujo produto é 0.96: noventa e seis por cento do preço inicial, não cem. As porcentagens são iguais, mas são tiradas de todos diferentes, e por isso só o produto delas diz o resultado.",
      marking: [
        "Dá £38.40 com o valor intermediário £48.",
        "Diz que a queda é tirada do preço aumentado.",
        "Usa os multiplicadores 1.2 e 0.8 e o produto 0.96.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Escreva 85% como decimal e como fração irredutível. Explique por que as três formas são o mesmo valor.",
      modelAnswer:
        "85% = 85/100 = 0.85 = 17/20. A forma percentual conta centésimos, o decimal registra os mesmos centésimos no valor posicional, e 17/20 é a mesma parte com contagem e tamanho da parte divididos por cinco. Nenhuma das três muda a quantidade.",
      marking: [
        "Dá 0.85.",
        "Simplifica 85/100 para 17/20 dividindo as duas partes por 5.",
        "Explica que as formas diferem na notação, não no valor.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Depois de um desconto de 15%, uma bicicleta custa £68. Calcule o preço antes do desconto.",
      modelAnswer: "£80",
      marking: [
        "Reconhece £68 como 85% do original, não 100% menos £68.",
        "Divide por 0.85: 68 ÷ 0.85 = 80.",
        "Confere que 80 × 0.85 = 68.",
      ],
      check: { accepted: ["80", "£80", "80 pounds", "80 libras"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A Loja A oferece 15% de desconto e depois mais 10% sobre o preço reduzido. A Loja B oferece um único desconto de 25%. Um aluno diz que as duas lojas são iguais porque 15 + 10 = 25. Decida qual é mais barata e explique usando os multiplicadores.",
      whyItTransfers:
        "O aluno precisa reconhecer que descontos sucessivos se multiplicam em vez de se somar, e depois comparar dois multiplicadores totais sobre um preço que nunca é nomeado. Nada na conta mostra se a leitura foi feita, que é exatamente o que faz disso uma tarefa de transferência.",
      answer:
        "A Loja B é mais barata. A Loja A multiplica por 0.85 e depois por 0.9, dando 0.765, que é um desconto de 23.5%; a Loja B multiplica por 0.75, um desconto de 25%. O segundo desconto da Loja A é tirado do preço já reduzido, então os dez por cento tiram menos que dez por cento do original, e as duas reduções não podem ser somadas.",
      marking: [
        "Multiplica os descontos sucessivos, 0.85 × 0.9 = 0.765.",
        "Compara 0.765 com 0.75 e nomeia a Loja B como mais barata.",
        "Explica que o segundo desconto se aplica a uma quantidade menor, então porcentagens de variação não se somam.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Escreva 45% como decimal e como fração irredutível.",
      answer: "0.45 e nove vinte avos, porque 45 centésimos simplificam por cinco.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Calcule 12.5% de 80.",
      answer: "10, porque 12.5% é um oitavo e um oitavo de 80 é 10.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Aumente 80 em 15% e explique o multiplicador que você usou.",
      answer:
        "92. Um aumento de 15% deixa 115% do original, então o multiplicador é 1.15; 80 vezes 1.15 é 92. Somar 15% de 80, que é 12, dá o mesmo resultado.",
      when: "month-later",
    },
  ],

  summary: [
    "Uma porcentagem é uma parte. O tamanho da parte é fixo em um centésimo do todo. O denominador é sempre 100.",
    "Uma porcentagem de uma quantidade é uma multiplicação por essa parte. Partes de dez por cento dão uma conferência sem calculadora.",
    "Uma variação percentual é um multiplicador. 1.2 para um aumento de 20%. 0.8 para uma redução de 20%.",
    "Para desfazer uma variação, divida pelo multiplicador. Variações sucessivas se multiplicam. Não se somam.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Toda porcentagem é lida como parte de um todo nomeado, para que a quantidade e o todo sejam ouvidos juntos, em vez de um número solto com um sinal depois.",
    },
    {
      need: "dyslexia",
      alternative:
        "O multiplicador de cada variação é escrito em sua própria linha antes do cálculo, para que a porcentagem e a multiplicação nunca fiquem apertadas em uma única expressão.",
    },
    {
      need: "motor",
      alternative:
        "As respostas são digitadas como um único valor com as unidades já fornecidas, então nenhum símbolo de moeda ou sinal de porcentagem precisa ser digitado.",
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
