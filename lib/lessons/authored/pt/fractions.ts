import type { AuthoredLesson } from "../../../lesson-contract";

// One representative Mathematics lesson, authored to openmind.lesson/1.0.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "fractions",
  version: "1.1.1",
  subject: "maths",
  curriculum: {
    reference: "Matemática, número: frações",
    level: "Ensino fundamental II ao 9.º ano",
    note: "Objetivo redigido em relação ao conteúdo oficial. Nenhum texto de currículo é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Decida qual de duas frações é maior. Diga por quê, usando o tamanho das partes.",
      evidence:
        "Diante de três oitavos e dois quintos, o aluno escreve que três oitavos é menor porque quinze quarenta avos é menos que dezesseis quarenta avos — ou compara cada uma com um meio — em vez de dizer que oito é maior que quatro.",
    },
    {
      statement:
        "Escreva uma fração equivalente. Diga por que seu valor continua o mesmo.",
      evidence:
        "O aluno produz quinze vinte avos para três quartos e diz que multiplicar o de cima e o de baixo pelo mesmo número renomeia as partes sem mudar a quantidade.",
    },
    {
      statement:
        "Coloque uma fração em uma reta numérica de zero a um. Leia seu lugar como seu tamanho.",
      evidence:
        "O aluno coloca cinco oitavos à direita de um meio e à esquerda de um, e diz por que está mais perto de um meio do que de um.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["division", "multiplication"],
    check: [
      {
        id: "d1",
        question:
          "Uma barra de chocolate é cortada em quatro partes iguais e você come uma. Uma segunda barra idêntica é cortada em oito partes iguais e você come uma delas. Qual pedaço era maior, e por quê?",
        answer:
          "O quarto. Cortar a mesma barra em mais partes torna cada parte menor, então um oitavo tem metade do tamanho de um quarto.",
        targets: ["division"],
      },
      {
        id: "d2",
        question: "O que significa doze dividido por três, em palavras?",
        answer:
          "Ou quantos grupos de três cabem em doze, ou qual é o tamanho de cada parte quando doze é dividido em três partes iguais. As duas respostas são quatro.",
        targets: ["division"],
      },
      {
        id: "d3",
        question: "Quanto é 3 vezes 4, e quanto é 2 vezes 4?",
        answer:
          "12 e 8. Multiplicar o numerador e o denominador pelo mesmo número é como se faz uma fração equivalente. Se esses fatos ainda não estiverem seguros, construa-os com grupos iguais antes de continuar.",
        targets: ["multiplication"],
      },
    ],
  },

  introduction: {
    hook:
      "Dois amigos pedem uma pizza do mesmo tamanho. Um corta a dele em quatro fatias e come uma. O outro corta a dele em oito fatias e come uma. Os dois dizem que comeram uma fatia. Um deles comeu o dobro de pizza.",
    why:
      "As duas coisas podem ser verdadeiras ao mesmo tempo. Uma fração são dois números com dois trabalhos diferentes. O número de baixo é o tamanho de cada parte. Ele diz em quantas partes o inteiro foi cortado. O número de cima conta as partes que você tem. A maioria dos erros com frações vem de trocar esses dois trabalhos. Esta lição também usa a multiplicação para fazer frações iguais. Se a multiplicação ainda não estiver segura, construa-a com grupos iguais primeiro.",
  },

  explanation: [
    {
      heading: "Uma fração conta partes de um mesmo tamanho",
      paragraphs: [
        "Escreva uma fração como dois números inteiros empilhados, com uma linha entre eles. Em cinco oitavos, o número de baixo se chama denominador. Ele registra em quantas partes iguais o inteiro foi cortado. O número de cima se chama numerador. Ele conta quantas dessas partes você toma. Cada parte é um oitavo aqui, então cinco delas formam cinco oitavos. A linha significa sobre, não subtração. Leia a fração como cinco partes, cada uma de um oitavo.",
        "Uma fração unitária tem numerador um. Um quinto é uma fração unitária, e um oitavo também. Um denominador maior significa uma parte menor. Corte um bolo em cinco partes iguais e cada parte é um quinto. Corte o mesmo bolo em oito partes e cada parte é menor. Toda parte deve encolher quando o inteiro é dividido em mais partes. O bolo em si não cresceu. Então um oitavo é menos que um quinto, embora oito seja mais que cinco. O número de baixo diz o tamanho de uma parte. Ele nunca diz quantas partes você tem.",
      ],
    },
    {
      heading: "Uma quantidade, muitos nomes",
      paragraphs: [
        "Multiplicar o numerador e o denominador pelo mesmo número produz uma fração equivalente. Pegue um meio e multiplique os dois números por três. Você obtém três sextos. As partes agora são menores e há mais delas. A quantidade total continua exatamente a mesma. É por isso que um sinal de igual cabe entre as duas frações. Você mudou o nome, não o valor. Dois terços se tornam quatro sextos, depois seis nonos, depois oito doze avos. Cada passo mantém o valor. A regra supõe que você multiplique os dois números pelo mesmo valor diferente de zero.",
        "Para comparar duas frações, dê a elas o mesmo denominador. Três quartos e dois terços não podem ser comparados só pelos números de cima. Reescreva três quartos como nove doze avos. Reescreva dois terços como oito doze avos. Agora as partes têm o mesmo tamanho, então as contagens decidem. Nove é mais que oito, então três quartos é maior. A mesma ideia simplifica uma fração. Procure um fator comum aos dois números. Doze sobre dezoito divide de cima e de baixo por seis, dando dois terços. Pare quando não sobrar nenhum fator acima de um. Cancelar supõe que o fator removido não é zero.",
      ],
    },
    {
      heading: "Uma fração é um número na reta",
      paragraphs: [
        "Toda fração é um único ponto na reta numérica. Três quartos fica entre zero e um. Está mais perto de um do que de zero. Quando você vê a fração como um ponto, comparar e somar fica mais fácil. Você compara posições, não malabarismos com regras. Uma fração imprópria como sete quartos também é um ponto. Sete quartos é mais que um. Escreva como um inteiro e três quartos, o que chamamos de um inteiro e três quartos. Sete quartos dividido por quatro dá um com três de resto. Um número misto mostra simplesmente os inteiros ao lado da parte restante.",
        "A reta numérica dá um teste rápido contra um meio. Dobra o numerador e compara com o denominador. Se o dobro for menor, a fração fica abaixo de um meio. Três oitavos dá seis, que é menos que oito. Então três oitavos fica abaixo de um meio. Dois quintos dá quatro, que é menos que cinco. Então dois quintos também fica abaixo de um meio. Para escolher entre eles, reescreva os dois com um denominador comum. Esse teste ainda supõe que o denominador é positivo.",
      ],
    },
    {
      heading: "Decimais e porcentagens nomeiam o mesmo número",
      paragraphs: [
        "Três quartos podem ser escritos como zero vírgula setenta e cinco. A mesma quantidade também é setenta e cinco por cento. Mudar a forma nunca muda o tamanho do número. Uma fração, um decimal e uma porcentagem são três formas de escrever um valor. Ver três quartos com clareza torna os dois temas seguintes mais simples. Sem essa imagem, as porcentagens podem parecer um conjunto de truques. A lacuna estaria na ideia de fração. Leve a mesma imagem mental para as três formas.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "A mesma quantidade, escrita de três formas. Cada linha é um número. Nenhuma delas é uma soma.",
      notation: "3/4 = 0,75 = 75%",
      caption:
        "Três quartos, zero vírgula setenta e cinco e setenta e cinco por cento. As três ficam no mesmo ponto da reta. Os sinais de igual são verdadeiros. Só o nome muda.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Duas barras do mesmo tamanho. A barra de cima tem quatro partes, e três estão pintadas. A barra de baixo tem oito partes, e seis estão pintadas. As duas barras mostram a mesma quantidade pintada. É isso que significa três quartos igual a seis oitavos.",
      notation: "3/4 = 6/8",
      caption:
        "Corte cada quarto ao meio. Você obtém duas vezes mais partes. Cada parte tem metade do tamanho. A quantidade pintada não muda. É por isso que multiplicar as duas partes mantém o valor.",
      figure: {
        spec: {
          kind: "bar",
          rows: [
            {
              parts: [
                { label: "1/4", units: 1, shade: true },
                { label: "1/4", units: 1, shade: true },
                { label: "1/4", units: 1, shade: true },
                { label: "1/4", units: 1 },
              ],
              totalLabel: "4 partes · 3 pintadas = 3/4",
            },
            {
              parts: [
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1 },
                { label: "", units: 1 },
              ],
              totalLabel: "8 partes · 6 pintadas = 6/8",
            },
          ],
        },
        caption:
          "A barra de cima tem três dos seus quatro quartos pintados. Cortar cada quarto ao meio dá a barra de baixo: seis de oito partes iguais pintadas, a mesma quantidade em duas vezes mais partes.",
      },
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body:
        "Uma reta de zero a um. Ela marca meios, depois quartos, depois oitavos. Três quartos fica a três quartos do caminho. Cinco oitavos fica logo depois do meio.",
      caption:
        "A posição é o tamanho. Cinco oitavos passa de um meio. Cinco é mais que a metade de oito. Você vê isso sem um denominador comum.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 1,
          ticks: [
            { value: 0, label: "0" },
            { value: 0.125, label: "1/8" },
            { value: 0.25, label: "1/4" },
            { value: 0.375, label: "3/8" },
            { value: 0.5, label: "1/2" },
            { value: 0.625, label: "5/8" },
            { value: 0.75, label: "3/4" },
            { value: 0.875, label: "7/8" },
            { value: 1, label: "1" },
          ],
          marks: [{ value: 0.75, label: "3/4 = 6/8", tone: "accent" }],
        },
        caption:
          "Três quartos e seis oitavos caem no mesmo ponto, porque cortar cada quarto ao meio dobra a contagem sem mudar a quantidade. Cinco oitavos fica à esquerda desse ponto e à direita de um meio.",
      },
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Qual é maior, três oitavos ou dois quintos? Mostre como você decide.",
      steps: [
        {
          move:
            "Olhe primeiro o tamanho das partes. Uma fração conta oitavos. A outra conta quintos. Você ainda não pode comparar os números de cima.",
          why:
            "Três e dois só são comparáveis quando as duas contagens usam partes do mesmo tamanho. Aqui não usam.",
        },
        {
          move:
            "Reescreva as duas frações com quarenta embaixo. Três oitavos se torna quinze quarenta avos. Dois quintos se torna dezesseis quarenta avos.",
          why:
            "Quarenta é o menor número que oito e cinco dividem. Multiplicar o de cima e o de baixo pelo mesmo número mantém o valor.",
        },
        {
          move:
            "Compare as contagens de quarenta avos. Quinze é menos que dezesseis. Então três oitavos é a fração menor.",
          why:
            "Quando as partes têm o mesmo tamanho, o número de cima é uma contagem simples. Quinze de um tamanho é menos que dezesseis do mesmo tamanho.",
        },
      ],
      answer: "três oitavos é menor que dois quintos (15/40 contra 16/40, então 3/8 < 2/5)",
    },
    {
      id: "w2",
      prompt:
        "Uma receita usa três quartos de um saco de farinha. Outra usa cinco sextos. Qual usa mais, e quanto a mais?",
      steps: [
        {
          move: "Encontre um denominador comum para quartos e sextos. Doze serve.",
          why:
            "As partes têm tamanhos diferentes agora. Você não pode compará-las nem subtraí-las até que fiquem iguais. Doze é o menor número que quatro e seis dividem.",
        },
        {
          move: "Converta as duas. Três quartos é nove doze avos. Cinco sextos é dez doze avos.",
          why:
            "Cada passo multiplica o de cima e o de baixo pelo mesmo número. A quantidade de farinha não muda. Só a contagem muda.",
        },
        {
          move: "Compare dez doze avos com nove doze avos. Dez menos nove é um doze avos.",
          why:
            "Partes iguais permitem subtrair as contagens diretamente. A resposta é um doze avos de um saco. Não é um doze avos de uma receita.",
        },
      ],
      answer: "cinco sextos é maior, por 1/12 de um saco",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Um oitavo é maior que um quarto, porque oito é maior que quatro.",
      whyItFails:
        "O número de baixo conta as partes. Um denominador maior significa que cada parte é menor. Corte uma barra em oito, não em quatro. Cada parte tem metade do tamanho que tinha. Os números de baixo descrevem o corte. Não descrevem a quantidade.",
      correction:
        "Leia o de baixo como tamanho e o de cima como contagem. Uma barra cortada em oito tem partes menores que a mesma barra cortada em quatro. Mais partes dividem o mesmo inteiro.",
      contrast: {
        wrong: "1/8 > 1/4 porque 8 > 4",
        right: "1/8 < 1/4 porque oitavos têm metade do tamanho de quartos",
      },
    },
    {
      id: "m2",
      belief:
        "Duas frações com denominadores diferentes podem ser comparadas olhando os numeradores.",
      whyItFails:
        "O número de cima conta partes. Uma parte grande e uma parte pequena não são a mesma coisa. Duas fatias grandes e três fatias pequenas não podem ser contadas uma contra a outra. Torne as fatias do mesmo tamanho primeiro. Comparar só os números de cima responde outra pergunta.",
      correction:
        "Torne as partes do mesmo tamanho primeiro. Encontre um denominador comum e compare as contagens. Ou compare cada fração com um meio. Isso não precisa de conversão.",
      contrast: {
        wrong: "3/8 > 2/5 porque 3 > 2",
        right: "3/8 < 2/5 porque 15/40 < 16/40",
      },
    },
    {
      id: "m3",
      belief: "Somar duas frações significa somar os números de cima e somar os de baixo.",
      whyItFails:
        "Somar os denominadores muda o tamanho de cada parte na resposta. Então a soma não é feita das partes com que você começou. Um meio mais um meio viraria dois quartos. Mas dois meios são um inteiro. A soma descreveu outra operação.",
      correction:
        "Some contagens de partes que já têm o mesmo tamanho. Se os denominadores são iguais, some só os numeradores. Se não são iguais, converta primeiro. Depois some os numeradores.",
      contrast: {
        wrong: "1/2 + 1/2 = 2/4",
        right: "1/2 + 1/2 = 2/2 = 1",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Qual é maior, dois terços ou três quintos? Mostre o denominador comum que você usou.",
      hint:
        "O menor número que três e cinco dividem é quinze. Converta as duas frações para quinze avos antes de comparar.",
      answer: "dois terços é maior: 2/3 = 10/15 e 3/5 = 9/15",
      feedback: {
        correct:
          "Você converteu as duas para quinze avos e comparou dez com nove. O denominador comum foi o que tornou a comparação possível.",
        incorrect:
          "Veja para qual número você converteu. Se comparou os numeradores diretamente, as partes ainda tinham tamanhos diferentes — converta as duas para quinze avos primeiro.",
      },
    },
    {
      id: "p2",
      prompt: "Escreva uma fração equivalente a três quartos com denominador vinte.",
      hint:
        "Pergunte por quanto quatro foi multiplicado para chegar a vinte, depois multiplique o de cima pelo mesmo número.",
      answer: "quinze vinte avos",
      feedback: {
        correct:
          "Quatro vezes cinco é vinte, então três vezes cinco é quinze. Multiplicar as duas partes por cinco renomeou as partes sem mudar a quantidade.",
        incorrect:
          "Se você escreveu três vinte avos, só o de baixo mudou — isso torna a fração cinco vezes menor. Multiplique o de cima pelo mesmo número que usou embaixo.",
      },
    },
    {
      id: "p3",
      prompt: "Coloque cinco oitavos, um meio e nove dezesseis avos em ordem, do menor para o maior.",
      hint:
        "Dezesseis avos é um denominador comum para os três. Converta cada fração antes de ordenar.",
      answer: "um meio, depois nove dezesseis avos, depois cinco oitavos",
      feedback: {
        correct:
          "Em dezesseis avos os três são oito, nove e dez, então a ordem é um meio, nove dezesseis avos, cinco oitavos.",
        incorrect:
          "Confira a conversão de cinco oitavos: oito vezes dois é dezesseis, então o de cima também deve dobrar para dez. Ordenar só pelos numeradores colocaria cinco oitavos em primeiro em vez de por último.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explique por que um oitavo é menor que um quarto. Diga por que oito ser maior que quatro não decide isso.",
      modelAnswer:
        "O número de baixo diz em quantas partes iguais o inteiro foi cortado, então descreve o tamanho de cada parte, não quantas você tem. Cortar o mesmo inteiro em oito partes em vez de quatro torna cada parte metade do tamanho, então um oitavo é metade de um quarto.",
      marking: [
        "Afirma que o denominador descreve o número (ou tamanho) das partes, não a quantidade tomada.",
        "Usa o mesmo inteiro cortado em mais partes, então cada parte deve ser menor.",
        "Conclui que um oitavo é menor que um quarto, de forma coerente com o raciocínio.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Sam escreve um meio mais um meio igual a dois quartos. Explique o que deu errado e dê a resposta correta.",
      modelAnswer:
        "Sam somou os denominadores, o que muda o tamanho das partes na resposta. Meios e meios já têm o mesmo tamanho, então só os numeradores deveriam ser somados: um mais um são dois meios, que são um inteiro. A resposta é um, não dois quartos.",
      marking: [
        "Identifica que somar os denominadores mudou o tamanho das partes.",
        "Afirma que frações com o mesmo denominador são somadas somando apenas os numeradores.",
        "Dá a resposta correta de um inteiro.",
      ],
    },
    {
      id: "a3",
      kind: "diagram",
      prompt:
        "A barra é dividida em quatro partes iguais e três delas estão pintadas. Associe cada descrição à posição do desenho que ela descreve.",
      modelAnswer:
        "Cada uma das quatro seções iguais é um quarto. Três delas estão pintadas, então a fração pintada é três quartos. O denominador é quatro porque o inteiro foi cortado em quatro partes iguais, enquanto o numerador é três porque três dessas partes estão pintadas.",
      marking: [
        "Reconhece uma seção igual como um quarto do inteiro.",
        "Reconhece a seção não pintada como o quarto restante.",
        "Liga três quartos pintados com a fração três quartos.",
        "Liga o denominador quatro com o número de partes iguais no inteiro.",
      ],
      diagram: {
        width: 360,
        height: 150,
        caption:
          "Um retângulo dividido em quatro seções verticais iguais. As três seções da esquerda estão pintadas e a seção da direita não está. A posição 1 marca uma única parte pintada (um quarto da barra). A posição 2 marca a parte não pintada (o quarto final). A posição 3 marca abaixo da barra (o inteiro cortado em quatro partes iguais, o denominador). A posição 4 marca acima da barra (as partes pintadas contadas, três, o numerador).",
        shapes: [
          { kind: "rect", x: 20, y: 30, width: 80, height: 70, filled: true },
          { kind: "rect", x: 100, y: 30, width: 80, height: 70, filled: true },
          { kind: "rect", x: 180, y: 30, width: 80, height: 70, filled: true },
          { kind: "rect", x: 260, y: 30, width: 80, height: 70 },
        ],
        targets: [
          { id: "t1", x: 60, y: 65 },
          { id: "t2", x: 300, y: 65 },
          { id: "t3", x: 180, y: 125 },
          { id: "t4", x: 140, y: 18 },
        ],
        labels: [
          { id: "l1", text: "Uma única parte pintada: um quarto da barra", targetId: "t1" },
          { id: "l2", text: "A parte não pintada: o quarto final", targetId: "t2" },
          { id: "l3", text: "Abaixo da barra: o inteiro cortado em quatro partes iguais, o denominador", targetId: "t3" },
          { id: "l4", text: "Acima da barra: as partes pintadas contadas, três, o numerador", targetId: "t4" },
        ],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Escreva uma fração equivalente a dois terços com denominador doze.",
      modelAnswer: "8/12",
      marking: [
        "Multiplica o denominador por quatro para chegar a doze.",
        "Multiplica o numerador pelo mesmo fator, quatro, para obter oito.",
        "Afirma que o valor não muda porque as duas partes foram multiplicadas pelo mesmo número.",
      ],
      check: {
        accepted: ["8/12", "eight twelfths", "eight-twelfths", "oito doze avos"],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Coloque cinco oitavos em uma reta numérica entre zero e um. Está mais perto de um meio ou de um? Explique usando a posição, não um decimal.",
      modelAnswer:
        "Cinco oitavos passa de um meio, porque cinco é mais que a metade de oito. Um meio é quatro oitavos, então cinco oitavos é um oitavo acima de um meio. Está a três oitavos abaixo de um. Um oitavo é uma distância menor que três oitavos, então cinco oitavos está mais perto de um meio do que de um.",
      marking: [
        "Localiza cinco oitavos entre um meio e um, não abaixo de um meio.",
        "Usa oitavos como unidade comum: um meio é quatro oitavos.",
        "Compara as distâncias um oitavo e três oitavos e conclui que está mais perto de um meio.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Duas turmas do mesmo tamanho fazem a mesma prova. Três quintos da turma A passam e cinco oitavos da turma B passam. Qual turma teve a maior proporção de aprovação? Decida sem usar porcentagem. Diga como você sabe.",
      whyItTransfers:
        "A comparação é a mesma que o exemplo resolvido fez, mas o modelo familiar de barra sumiu e as quantidades são descritas como partes de um grupo, não como partes de uma figura. O aluno precisa escolher o método em vez de seguir um desenho.",
      answer:
        "Turma B: cinco oitavos é maior que três quintos, porque em quarenta avos são vinte e cinco quarenta avos contra vinte e quatro quarenta avos.",
      marking: [
        "Escolhe um método válido de comparação (denominador comum ou comparação com um meio).",
        "Mostra os valores convertidos ou o raciocínio que estabelece a ordem.",
        "Nomeia a turma B e liga a conclusão à comparação.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Sem calculadora, diga qual é maior: sete doze avos ou quatro sétimos.",
      answer:
        "Sete doze avos: em oitenta e quatro avos são quarenta e nove oitenta e quatro avos contra quarenta e oito oitenta e quatro avos. Sete doze avos é um oitenta e quatro avos maior, então o denominador comum decide, embora a diferença seja pequena.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Escreva zero vírgula seis como fração na forma mais simples e explique a ligação com décimos.",
      answer: "Três quintos, porque zero vírgula seis é seis décimos e as duas partes dividem por dois.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Um aluno diz que um nono é maior que um décimo porque nove é maior que dez. O que você diria a ele?",
      answer:
        "O número de baixo é o número de partes em que o inteiro foi cortado, então um nono é uma parte maior que um décimo — aqui o aluno acertou a ordem por acidente e errou a razão, o que vai falhar na próxima pergunta.",
      when: "month-later",
    },
  ],

  summary: [
    "O número de baixo é o tamanho de cada parte. Chama-se denominador. O número de cima conta as partes e chama-se numerador.",
    "Mais partes significa partes menores. Um denominador maior é uma fração menor.",
    "Multiplique o de cima e o de baixo pelo mesmo número. Você renomeia as partes. A quantidade continua a mesma.",
    "Uma fração é um número em um lugar da reta. Decimais e porcentagens são o mesmo lugar em outra notação.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Toda fração é anunciada em palavras — três oitavos — e o modelo de barra é descrito como o número de partes pintadas de um total de partes iguais.",
    },
    {
      need: "dyslexia",
      alternative:
        "Os parágrafos são curtos e cada exemplo resolvido repete os mesmos três passos na mesma ordem, para que a estrutura seja previsível mesmo quando os números mudam.",
    },
    {
      need: "motor",
      alternative:
        "Nada na lição exige arrastar. As respostas são digitadas ou selecionadas, e a reta numérica é legível sem interação.",
    },
    {
      need: "colour-vision",
      alternative:
        "As partes pintadas do modelo de barra são distinguidas por padrão e por uma contagem escrita, não só pela cor.",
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
      attribution:
        "Objetivo redigido em relação ao conteúdo oficial de matemática para número.",
      reproduction: "none",
      note: "Citado apenas para escopo. Nenhum texto de currículo ou livro didático é reproduzido, e nenhuma questão é copiada.",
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
      lessonVersion: "1.1.1",
    },
  ],
};
