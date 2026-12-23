import type { AuthoredLesson } from "../../../lesson-contract";

export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "work-power",
  version: "1.0.0",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, energia: trabalho, potência e rendimento",
    level: "Etapa-chave 4 do currículo inglês (GCSE)",
    note: "O escopo cita o conteúdo publicado de Física do GCSE para trabalho, potência e rendimento. Os exemplos de levantamento e de máquinas são originais.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Calcular o trabalho realizado quando uma força desloca um objeto por uma distância na direção da força.",
      evidence:
        "Para uma massa de 2 kg levantada 1,5 m, o aluno calcula o trabalho realizado contra a gravidade como 29,4 J.",
    },
    {
      statement:
        "Calcular a potência como o trabalho realizado dividido pelo tempo e indicar a unidade.",
      evidence:
        "O aluno verifica que realizar 29,4 J de trabalho em 0,5 s exige 58,8 W.",
    },
    {
      statement:
        "Calcular o rendimento como a saída útil dividida pela entrada total e explicar para onde vai a energia restante.",
      evidence:
        "O aluno encontra um rendimento de 0,75 para um motor que usa 200 J para fornecer 150 J de trabalho útil e explica os 50 J transferidos para o ambiente.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["energy-conservation"],
    check: [
      {
        id: "d1",
        question: "Qual é o princípio da conservação da energia?",
        answer:
          "A energia não pode ser criada nem destruída; ela é transferida entre armazenamentos, e o total permanece constante.",
        targets: ["energy-conservation"],
      },
      {
        id: "d2",
        question: "O que é energia potencial gravitacional, e como ela é calculada?",
        answer:
          "É a energia armazenada por um objeto elevado em um campo gravitacional; perto da Terra, é mgh.",
        targets: ["energy-conservation"],
      },
    ],
  },

  introduction: {
    hook:
      "Levantar uma caixa até uma prateleira e carregá-la escada acima podem realizar o mesmo trabalho contra a gravidade, mas pela escada demora mais. O trabalho mede a energia transferida pela força; a potência mede a rapidez com que essa transferência acontece. Uma lâmpada de 60 W transfere 60 J a cada segundo, enquanto uma chaleira de 1.200 W transfere os mesmos 60 J em um vigésimo de segundo.",
    why:
      "Trabalho e potência costumam ser tratados como sinônimos de esforço, e isso esconde a física. O trabalho é força vezes deslocamento na direção da força, por isso carregar uma caixa na horizontal não realiza trabalho contra a gravidade, mesmo que canse. A potência é a taxa de transferência de energia, e o rendimento compara a saída útil com a entrada total.",
  },

  explanation: [
    {
      heading: "O trabalho é força vezes deslocamento na direção da força",
      paragraphs: [
        "Uma força realiza trabalho quando desloca algo ao longo da sua própria direção. A equação é W = Fs. F é a força em newtons, e s é o deslocamento em metros. O deslocamento precisa ser medido ao longo da força. A unidade é o joule, que é um newton metro. Levante uma massa de 2 kg em 1,5 m. O peso é 2 × 9,8 = 19,6 N. Então o trabalho é 19,6 × 1,5 = 29,4 J. Esse trabalho é energia que passou para o armazenamento gravitacional. Abaixe a massa a mesma distância e o armazenamento devolve a energia.",
        "A força e o deslocamento precisam apontar no mesmo sentido para que toda a distância conte. Uma caixa carregada na horizontal ao longo de uma sala não ganha altura. O peso puxa na vertical para baixo, e o movimento é lateral. Os dois são perpendiculares, então o peso não realiza trabalho. A fórmula supõe que a força permanece constante. Também supõe que a força aponta ao longo do movimento. Quando não aponta, use apenas a parte da força nessa direção. Um carrinho empurrado ao longo do chão é o caso simples. O empurrão atua ao longo do movimento, então conta por inteiro. O atrito atua no sentido oposto, então realiza trabalho negativo. Quem carrega a caixa ainda se cansa. As fibras musculares realizam trabalho interno, e essa é uma força diferente.",
      ],
      taught: {
        paragraphs: [
          "Uma força realiza trabalho quando desloca algo ao longo da sua própria direção. A equação é W = Fs. F é a força em newtons, e s é o deslocamento em metros. O deslocamento precisa ser medido ao longo da força. A unidade é o joule, que é um newton metro.",
          "Levante uma massa de 2 kg em 1,5 m. O peso é 2 × 9,8 = 19,6 N. Então o trabalho é 19,6 × 1,5 = 29,4 J. Esse trabalho é energia que passou para o armazenamento gravitacional. Abaixe a massa a mesma distância e o armazenamento devolve a energia.",
          "A força e o deslocamento precisam apontar no mesmo sentido para que toda a distância conte. Uma caixa carregada na horizontal ao longo de uma sala não ganha altura. O peso puxa na vertical para baixo, e o movimento é lateral. Os dois são perpendiculares, então o peso não realiza trabalho.",
          "A fórmula supõe que a força permanece constante. Também supõe que a força aponta ao longo do movimento. Quando não aponta, use apenas a parte da força nessa direção. Um carrinho empurrado ao longo do chão é o caso simples. O empurrão atua ao longo do movimento, então conta por inteiro. O atrito atua no sentido oposto, então realiza trabalho negativo.",
          "Quem carrega a caixa ainda se cansa. As fibras musculares realizam trabalho interno, e essa é uma força diferente.",
        ],
        keyTerms: ["trabalho", "deslocamento", "joule"],
        question:
          "Uma força de 50 N desloca uma caixa 4 m na direção da força. Quanto trabalho é realizado?",
        choices: [
          {
            text: "200 J",
            correct: true,
            why: "W = F s = 50 N × 4 m = 200 J.",
          },
          {
            text: "54 J",
            correct: false,
            why: "Multiplique a força pela distância; não as some.",
          },
          {
            text: "12,5 J",
            correct: false,
            why: "Isso divide a força pela distância em vez de multiplicar.",
          },
          {
            text: "200 N",
            correct: false,
            why: "O trabalho é medido em joules, não em newtons.",
          },
        ],
        why: "O trabalho é força vezes deslocamento ao longo da força.",
        rule:
          "O trabalho é W = Fs, medido em joules, e só conta o deslocamento ao longo da força.",
        quickGo: {
          prompt:
            "Uma caixa é carregada na horizontal ao longo de uma sala, com altura constante. Quanto trabalho a gravidade realiza sobre ela?",
          choices: [
            {
              text: "Zero, porque a gravidade é perpendicular ao movimento",
              correct: true,
              why: "O peso aponta para baixo e o movimento é lateral, então não há deslocamento ao longo da força.",
            },
            {
              text: "m g h, porque a caixa tem peso",
              correct: false,
              why: "A altura não muda, então o deslocamento vertical é zero.",
            },
            {
              text: "Igual à força vezes o comprimento da sala",
              correct: false,
              why: "A força e o deslocamento são perpendiculares, então o produto ao longo da força é zero.",
            },
            {
              text: "Trabalho negativo",
              correct: false,
              why: "A gravidade realiza aqui trabalho zero, não negativo.",
            },
          ],
          why: "",
        },
        formula: {
          notation: "W = Fs",
          meaning:
            "W é o trabalho em joules, F é a força em newtons, e s é o deslocamento em metros ao longo da força.",
          example: "Um peso de 19,6 N levantado 1,5 m dá W = 19,6 × 1,5 = 29,4 J.",
        },
      },
    },
    {
      heading: "A potência é a taxa de realização de trabalho",
      paragraphs: [
        "A potência é P = W/t, e é medida em watts. Um watt é um joule por segundo. Realize 29,4 J de trabalho em 0,5 s e você precisa de 58,8 W. Realize o mesmo trabalho em 2 s e precisa apenas de 14,7 W. A energia transferida é a mesma. Só a taxa mudou. Uma lâmpada de 60 W transfere 60 J a cada segundo. Uma chaleira de 1.200 W transfere 60 J em um vigésimo de segundo. Uma máquina mais potente não realiza sempre mais trabalho. Ela realiza o mesmo trabalho mais depressa. O trabalho total é potência vezes tempo, então W = Pt.",
        "A ideia vale para qualquer armazenamento ou transferência. A potência elétrica é P = VI. A potência mecânica de uma força constante é P = Fv. A ideia comum é energia por segundo. Este cálculo supõe que a taxa permanece constante. Um elevador que sobe com velocidade constante tem potência constante. Um elevador que parte do repouso não tem. Quando a taxa muda, use a potência média. Você também pode calcular a energia de cada parte e somá-las.",
      ],
      taught: {
        paragraphs: [
          "A potência é P = W/t, e é medida em watts. Um watt é um joule por segundo. Realize 29,4 J de trabalho em 0,5 s e você precisa de 58,8 W. Realize o mesmo trabalho em 2 s e precisa apenas de 14,7 W.",
          "A energia transferida é a mesma. Só a taxa mudou. Uma lâmpada de 60 W transfere 60 J a cada segundo. Uma chaleira de 1.200 W transfere 60 J em um vigésimo de segundo. Uma máquina mais potente não realiza sempre mais trabalho. Ela realiza o mesmo trabalho mais depressa.",
          "O trabalho total é potência vezes tempo, então W = Pt. A ideia vale para qualquer armazenamento ou transferência. A potência elétrica é P = VI. A potência mecânica de uma força constante é P = Fv. A ideia comum é energia por segundo.",
          "Este cálculo supõe que a taxa permanece constante. Um elevador que sobe com velocidade constante tem potência constante. Um elevador que parte do repouso não tem. Quando a taxa muda, use a potência média. Você também pode calcular a energia de cada parte e somá-las.",
        ],
        keyTerms: ["potência", "watt", "potência média"],
        question: "Uma máquina realiza 600 J de trabalho em 3 s. Qual é a sua potência?",
        choices: [
          {
            text: "200 W",
            correct: true,
            why: "P = W ÷ t = 600 J ÷ 3 s = 200 W.",
          },
          {
            text: "1.800 W",
            correct: false,
            why: "Multiplique o trabalho pelo tempo só quando quiser obter energia a partir da potência; aqui, divida.",
          },
          {
            text: "600 W",
            correct: false,
            why: "Divida também pelos 3 s, além de usar os 600 J.",
          },
          {
            text: "200 J",
            correct: false,
            why: "A potência é medida em watts, não em joules.",
          },
        ],
        why: "A potência é o trabalho dividido pelo tempo.",
        rule:
          "A potência é P = W/t, medida em watts, e mede a taxa de transferência de energia.",
        quickGo: {
          prompt:
            "Um motor de 2.000 W funciona por 1 s. Um motor de 100 W funciona por 100 s. Qual realiza mais trabalho?",
          choices: [
            {
              text: "O motor de 100 W, com 10.000 J",
              correct: true,
              why: "W = P t: 2.000 × 1 = 2.000 J, enquanto 100 × 100 = 10.000 J.",
            },
            {
              text: "O motor de 2.000 W, porque é mais potente",
              correct: false,
              why: "A potência é a taxa. O trabalho total também depende de quanto tempo o motor funciona.",
            },
            {
              text: "Os dois realizam o mesmo trabalho",
              correct: false,
              why: "2.000 J e 10.000 J não são iguais.",
            },
            {
              text: "Nenhum dos dois realiza trabalho",
              correct: false,
              why: "Os dois transferem energia, então os dois realizam trabalho.",
            },
          ],
          why: "",
        },
        formula: {
          notation: "P = W/t",
          meaning:
            "P é a potência em watts, W é o trabalho em joules, e t é o tempo em segundos.",
          example: "29,4 J transferidos em 0,5 s dão 58,8 W.",
        },
      },
    },
    {
      heading: "O rendimento compara a saída útil com a entrada total",
      paragraphs: [
        "O rendimento compara a saída útil com a entrada total. Divida a energia útil pela energia fornecida. Um motor consome 200 J e fornece 150 J de trabalho útil. Seu rendimento é 150/200 = 0,75. Multiplique por 100 para escrever 75%. Os outros 50 J não se perdem. Eles são transferidos para o ambiente, principalmente por aquecimento e som. Uma máquina real não pode ter rendimento maior que 1.",
        "O modelo supõe que a entrada e a saída cobrem o mesmo intervalo de tempo. Também supõe que contamos todos os armazenamentos. Carregue um celular e o carregador esquenta. Então a parte útil da entrada fica abaixo de 1. A energia também pode ficar dentro de uma máquina por um tempo. Nesse caso, uma medição curta pode parecer maior que 1, o que parece impossível. Não é uma lei quebrada. A energia que falta está em um armazenamento que deixamos de fora. Meça por tempo suficiente, e as contas voltam a fechar.",
      ],
      taught: {
        paragraphs: [
          "O rendimento compara a saída útil com a entrada total. Divida a energia útil pela energia fornecida. Um motor consome 200 J e fornece 150 J de trabalho útil. Seu rendimento é 150/200 = 0,75. Multiplique por 100 para escrever 75%.",
          "Os outros 50 J não se perdem. Eles são transferidos para o ambiente, principalmente por aquecimento e som. Uma máquina real não pode ter rendimento maior que 1.",
          "O modelo supõe que a entrada e a saída cobrem o mesmo intervalo de tempo. Também supõe que contamos todos os armazenamentos. Carregue um celular e o carregador esquenta. Então a parte útil da entrada fica abaixo de 1.",
          "A energia também pode ficar dentro de uma máquina por um tempo. Nesse caso, uma medição curta pode parecer maior que 1, o que parece impossível. Não é uma lei quebrada. A energia que falta está em um armazenamento que deixamos de fora. Meça por tempo suficiente, e as contas voltam a fechar.",
        ],
        keyTerms: ["rendimento", "saída útil", "entrada total"],
        question:
          "Um motor usa 200 J e fornece 150 J de trabalho útil. Qual é o seu rendimento?",
        choices: [
          {
            text: "75%",
            correct: true,
            why: "Rendimento = 150 ÷ 200 = 0,75, ou 75%.",
          },
          {
            text: "50%",
            correct: false,
            why: "Isso usa os 50 J desperdiçados, não os 150 J de saída útil.",
          },
          {
            text: "133%",
            correct: false,
            why: "O rendimento não pode passar de 100%; divida a parte útil pela entrada total.",
          },
          {
            text: "150%",
            correct: false,
            why: "Divida pela entrada total de 200 J, não deixe a saída útil como porcentagem.",
          },
        ],
        why: "O rendimento é a saída útil dividida pela entrada total.",
        rule:
          "O rendimento compara a saída útil com a entrada total e não pode passar de 1.",
        quickGo: {
          prompt:
            "Uma lâmpada usa 100 J de energia elétrica e produz 20 J de luz útil. Qual é o seu rendimento?",
          choices: [
            {
              text: "20%",
              correct: true,
              why: "20 ÷ 100 = 0,2, ou 20%.",
            },
            {
              text: "80%",
              correct: false,
              why: "80% é a parte transferida para o ambiente, não a parte útil.",
            },
            {
              text: "5%",
              correct: false,
              why: "Isso divide a entrada total pela saída útil, ao contrário do correto.",
            },
            {
              text: "100%",
              correct: false,
              why: "Apenas 20 J dos 100 J são luz útil.",
            },
          ],
          why: "",
        },
      },
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "W é o trabalho em joules; F é a força em newtons; s é a distância em metros. A equação W = Fs mostra que o trabalho é igual à força vezes a distância.",
      notation: "W = Fs",
      caption:
        "Um peso de 19,6 N levantado 1,5 m dá W = 19,6 × 1,5 = 29,4 J. O deslocamento precisa estar ao longo da força.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "P é a potência em watts; W é o trabalho em joules; t é o tempo em segundos. A equação P = W/t mostra que a potência é igual ao trabalho dividido pelo tempo.",
      notation: "P = W/t",
      caption:
        "29,4 J transferidos em 0,5 s dão 58,8 W. O mesmo trabalho em 2 s dá 14,7 W, porque a taxa é menor.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "W é o trabalho (J); P é a potência (W); F é a força (N); s é a distância (m); t é o tempo (s). A legenda mostra as unidades de W = Fs e P = W/t.",
      notation: "W: J · P: W · F: N · s: m · t: s",
      caption:
        "Um joule é um newton metro, e um watt é um joule por segundo. Dividir joules por segundos dá watts; multiplicar newtons por metros dá joules.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Uma massa de 2 kg é levantada verticalmente em 1,5 m. Calcule o trabalho realizado contra a gravidade, considerando g = 9,8 N/kg.",
      steps: [
        {
          move: "Calcule o peso: W = mg = 2 kg × 9,8 N/kg = 19,6 N.",
          why:
            "A força de levantamento precisa equilibrar o peso para elevar a massa a velocidade constante, então a força necessária é o peso.",
        },
        {
          move: "Use trabalho = força × distância: W = 19,6 N × 1,5 m.",
          why:
            "O deslocamento é vertical, no mesmo sentido da força de levantamento, então toda a distância conta.",
        },
        {
          move: "Substitua: W = 29,4 J.",
          why:
            "O joule é a unidade de energia transferida. O trabalho fica armazenado como energia potencial gravitacional.",
        },
      ],
      answer: "O trabalho realizado contra a gravidade é 29,4 J.",
    },
    {
      id: "w2",
      prompt:
        "Um motor usa 200 J de energia elétrica e fornece 150 J de trabalho mecânico útil. Calcule seu rendimento e a energia desperdiçada.",
      steps: [
        {
          move: "Use rendimento = saída útil / entrada total = 150 J / 200 J.",
          why:
            "O rendimento compara a energia útil com a energia total fornecida. As duas grandezas precisam estar na mesma unidade.",
        },
        {
          move: "Divida: rendimento = 0,75, ou 75%.",
          why:
            "A razão não tem unidade. Multiplicar por 100 a escreve como porcentagem.",
        },
        {
          move: "Energia desperdiçada = 200 J − 150 J = 50 J.",
          why:
            "A conservação da energia significa que a energia que falta é transferida para o ambiente, geralmente por aquecimento e som, e não destruída.",
        },
      ],
      answer: "O rendimento é 0,75, e 50 J são transferidos para o ambiente.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Carregar uma caixa na horizontal realiza trabalho contra a gravidade porque quem carrega se cansa.",
      whyItFails:
        "O peso atua para baixo enquanto o deslocamento é horizontal, então a força e o deslocamento são perpendiculares e o trabalho contra a gravidade é zero. O cansaço vem dos músculos realizando trabalho interno e de acelerar e sustentar a caixa, não de levantá-la.",
      correction:
        "Use apenas a componente da força ao longo do deslocamento. Ao carregar na horizontal, com altura constante, o peso vertical não tem deslocamento na sua direção.",
      contrast: {
        wrong: "Carregar uma caixa por uma sala realiza mgh de trabalho.",
        right:
          "Carregar na horizontal, com altura constante, não realiza trabalho contra a gravidade; levantar realiza.",
      },
    },
    {
      id: "m2",
      belief: "Uma máquina mais potente sempre realiza mais trabalho.",
      whyItFails:
        "A potência é a taxa de trabalho, não o total. Um motor de 2.000 W funcionando por 1 s realiza 2.000 J, enquanto um motor de 100 W funcionando por 100 s realiza 10.000 J. A máquina mais potente pode realizar trabalho mais rápido, mas o total também depende do tempo.",
      correction:
        "Multiplique a potência pelo tempo para comparar o trabalho total. Use P = W/t e reorganize para W = Pt quando a taxa e a duração são conhecidas.",
      contrast: {
        wrong: "O motor de 2.000 W realiza mais trabalho porque sua potência é maior.",
        right:
          "O trabalho total depende da potência e do tempo; o motor de 100 W funcionando por mais tempo pode realizar mais.",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Uma força de 50 N desloca uma caixa 4 m na direção da força. Calcule o trabalho realizado.",
      hint: "Multiplique a força em newtons pela distância em metros.",
      answer: "W = 50 N × 4 m = 200 J.",
      feedback: {
        correct:
          "Você multiplicou a força pelo deslocamento e deu a energia em joules.",
        incorrect:
          "O trabalho é 50 × 4 = 200 J. Dividir pela distância daria uma força, não trabalho.",
      },
    },
    {
      id: "p2",
      prompt: "Uma máquina realiza 600 J de trabalho em 3 s. Calcule sua potência.",
      hint: "Divida o trabalho em joules pelo tempo em segundos.",
      answer: "P = 600 J / 3 s = 200 W.",
      feedback: {
        correct:
          "Você dividiu o trabalho pelo tempo e manteve a unidade watt.",
        incorrect:
          "A potência é 600/3 = 200 W. Multiplicar daria 1.800 J s, o que não é uma potência.",
      },
    },
    {
      id: "p3",
      prompt:
        "Uma lâmpada usa 100 J de energia elétrica e produz 20 J de luz útil. Qual é o seu rendimento?",
      hint:
        "Divida a saída útil pela entrada total e depois multiplique por 100 se quiser uma porcentagem.",
      answer: "20/100 = 0,2, ou 20%.",
      feedback: {
        correct: "Você comparou a saída útil com a entrada total.",
        incorrect:
          "O rendimento é 20 J / 100 J = 0,2. Os 80 J restantes são transferidos por aquecimento.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Calcule o trabalho realizado ao levantar 5 kg em 2,0 m. Use g = 9,8 N/kg. Informe a unidade.",
      modelAnswer: "98 J",
      marking: [
        "Calcula o peso como 5 × 9,8 = 49 N.",
        "Multiplica por 2,0 m para obter 98 J com a unidade.",
      ],
      check: {
        accepted: ["98 J", "98J"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Uma máquina transfere 900 J de energia em 6,0 s. Calcule sua potência, indicando a unidade.",
      modelAnswer: "150 W",
      marking: [
        "Usa P = W/t.",
        "Divide 900 por 6,0 para obter 150 W com a unidade.",
      ],
      check: {
        accepted: ["150 W", "150W"],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Um motor usa 500 J de energia elétrica e fornece 375 J de trabalho mecânico útil. Calcule seu rendimento como fração e diga se ele é menor que 1.",
      modelAnswer: "0,75, que é menor que 1",
      marking: [
        "Usa rendimento = saída útil / entrada total.",
        "Divide 375 por 500 para obter 0,75 e afirma que 0,75 < 1.",
      ],
      check: {
        accepted: [
          "0,75, que é menor que 1",
          "0,75 (menor que 1)",
          "75%, menor que 1",
          "0,75",
          "75%",
          "0,75 (75%)",
          "0.75, which is below 1",
          "0.75 (below 1)",
          "75%, below 1",
          "0.75",
          "0.75 (75%)",
        ],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explique por que carregar uma caixa na horizontal não realiza trabalho contra a gravidade. Explique por que o rendimento não pode passar de 1.",
      modelAnswer:
        "O peso atua na vertical enquanto o deslocamento é horizontal, então a força não tem componente ao longo do deslocamento e o trabalho contra a gravidade é zero. O rendimento é a saída útil dividida pela entrada total. A energia se conserva, então a saída útil não pode passar da entrada total; qualquer diferença é transferida para o ambiente, e um rendimento acima de 1 significaria que energia foi criada.",
      marking: [
        "Explica que a força e o deslocamento são perpendiculares ao carregar na horizontal.",
        "Define o rendimento como a saída útil dividida pela entrada total.",
        "Usa a conservação da energia para descartar rendimento acima de 1.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Uma bomba eleva 30 kg de água a uma altura de 5 m a cada 10 s. Calcule o trabalho realizado a cada segundo e a potência útil da bomba. Encontre o rendimento se ela consome 200 W. Indique uma suposição.",
      whyItTransfers:
        "A lição calcula trabalho e potência para um único levantamento. A bomba repete o levantamento continuamente, então o aluno precisa combinar mgh com uma taxa e depois comparar a potência útil com a potência de entrada.",
      answer:
        "Trabalho por levantamento = mgh = 30 × 9,8 × 5 = 1.470 J. Fazer isso a cada 10 s dá uma potência útil de 147 W. Rendimento = 147/200 = 0,735, ou 73,5%. O cálculo supõe que a água é elevada a uma taxa constante, que toda a água elevada chega à mesma altura e que perdas além da diferença entre entrada e saída são desprezadas.",
      marking: [
        "Calcula o trabalho por levantamento como 1.470 J.",
        "Divide por 10 s para obter 147 W.",
        "Divide a potência útil pela potência de entrada para obter cerca de 73,5% e indica uma suposição.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "O que é trabalho, e qual é a sua unidade?",
      answer:
        "Trabalho é força vezes deslocamento na direção da força, medido em joules.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "O que é potência, e como ela é calculada?",
      answer:
        "Potência é a taxa de transferência de energia, P = W/t, medida em watts.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Como o rendimento é calculado?",
      answer:
        "Energia útil de saída dividida pela energia total de entrada, muitas vezes expressa em porcentagem.",
      when: "month-later",
    },
  ],

  summary: [
    "Você consegue calcular trabalho com W = Fs e explicar por que carregar na horizontal não realiza trabalho contra a gravidade?",
    "Você consegue calcular potência com P = W/t?",
    "Você consegue explicar por que uma máquina mais potente não realiza sempre mais trabalho?",
    "Você consegue calcular o rendimento e dizer para onde vai a energia desperdiçada?",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Toda expressão, tabela e traçado também é descrito em palavras, então um leitor que não consegue ver o layout ainda ouve o que cada parte representa.",
    },
    {
      need: "motor",
      alternative:
        "As respostas são digitadas em campos comuns ou selecionadas com botões padrão; não é preciso arrastar, desenhar nem mover o ponteiro com tempo marcado.",
    },
    {
      need: "dyslexia",
      alternative:
        "O raciocínio é dividido em linhas curtas e rotuladas, e cada termo novo é definido onde aparece pela primeira vez, em vez de em um glossário separado.",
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
        "A explicação, os exemplos, a prática, a avaliação, a tarefa de transferência e as perguntas de retomada são originais da OpenMind.",
    },
    {
      sourceId: "curriculum-citation",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Escopo citado a partir do currículo publicado de Física do GCSE, energia: trabalho, potência e rendimento.",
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
      translator: "OpenMind machine draft; awaiting native Portuguese teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};

export const PORTUGUESE_TITLE = "Trabalho, potência e rendimento";
