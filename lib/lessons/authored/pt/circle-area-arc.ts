import type { AuthoredLesson } from "../../../lesson-contract";

export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "circle-area-arc",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Matemática do GCSE, geometria e medidas: arcos, setores e círculos",
    level: "Key Stage 4 (ensino secundário)",
    note:
      "O escopo cita o conteúdo curricular publicado de Matemática do GCSE para círculos, arcos e setores. Os exemplos são originais.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Encontrar a área de um setor. Encontrar o comprimento do seu arco. Fazer as duas coisas como uma fração do círculo inteiro.",
      evidence:
        "Para um setor de raio 6 cm e ângulo de 60°, o aluno calcula a área como 6π cm² e o comprimento do arco como 2π cm.",
    },
    {
      statement:
        "Encontrar o perímetro de um setor. Somar os dois raios ao arco.",
      evidence:
        "O aluno calcula o perímetro do setor de 60° como 12 + 2π cm, e não apenas 2π.",
    },
    {
      statement:
        "Explicar por que a fração θ/360 funciona para a área e para o comprimento da circunferência. Usá-la para conferir cada resposta com o círculo inteiro.",
      evidence:
        "O aluno afirma que um setor é a mesma fração da área e do contorno do círculo e verifica que cada resposta do setor é menor que o círculo inteiro.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["area-perimeter"],
    check: [
      {
        id: "d1",
        question: "Qual é a área de um círculo? O raio é r.",
        answer:
          "πr². O raio é elevado ao quadrado, não dobrado. O raio é o segmento que vai do centro até a borda.",
        targets: ["area-perimeter"],
      },
      {
        id: "d2",
        question: "Qual é o comprimento da circunferência de um círculo de raio r?",
        answer:
          "2πr. Também é πd. A circunferência é a distância ao redor do círculo inteiro. O diâmetro é o dobro do raio.",
        targets: ["area-perimeter"],
      },
    ],
  },

  introduction: {
    hook:
      "Uma pizza é cortada em seis fatias iguais. Cada fatia é um sexto da pizza, então tem um sexto da área e um sexto da borda. O ângulo no centro é 60°. Como essa única fração dá tanto a área da fatia quanto o comprimento da sua borda?",
    why:
      "As duas fórmulas do setor se parecem, então os alunos trocam qual delas usa o raio ao quadrado. A ideia de fração elimina essa necessidade. Um setor é uma fatia do mesmo círculo, então a mesma fração vale para a sua área e para o seu contorno. A lição também separa o comprimento do arco do perímetro.",
  },

  explanation: [
    {
      heading: "O ângulo no centro dá a fração",
      paragraphs: [
        "Uma volta completa tem 360 graus. Um setor é uma fatia cortada por dois raios. O ângulo no centro diz o tamanho da fatia. Divida esse ângulo por 360. O resultado é a fração do círculo que o setor ocupa. Em 60° a fração é um sexto. Em 90° é um quarto. Em 180° é metade. Uma fatia de 30° é um doze avos. Uma fatia de 120° é um terço. A fração compara dois ângulos, então não tem unidade. Ela vale para qualquer parte do mesmo círculo.",
        "O arco é a parte curva da borda. Seu comprimento é essa fração da circunferência. A circunferência de um círculo é 2πr, então o arco é (θ/360) × 2πr. A área do setor é a mesma fração da área do círculo. A área de um círculo é πr², então a área do setor é (θ/360) × πr². As duas fórmulas se parecem. Só o inteiro de que elas tomam uma fração é diferente. O π vale aproximadamente 3,14 para qualquer círculo.",
      ],
      taught: {
        paragraphs: [
          "Uma volta completa tem 360 graus. Um setor é uma fatia cortada por dois raios, e o ângulo no centro diz o tamanho da fatia. Divida esse ângulo por 360 e o resultado é a fração do círculo que o setor ocupa: em 60° a fração é um sexto, em 90° um quarto, em 180° metade. A fração compara dois ângulos, então não tem unidade.",
          "O arco é a parte curva da borda, e seu comprimento é essa fração da circunferência: arco = (θ/360) × 2πr. A área do setor é a mesma fração da área do círculo: área = (θ/360) × πr². As duas fórmulas se parecem; só o inteiro de que elas tomam uma fração é diferente. O π vale aproximadamente 3,14 para qualquer círculo.",
        ],
        keyTerms: ["setor", "raios", "arco", "circunferência"],
        question:
          "Que fração de um círculo inteiro é um setor com ângulo central de 120°?",
        choices: [
          {
            text: "1/3",
            correct: true,
            why: "A fração é θ ÷ 360 = 120 ÷ 360 = 1/3.",
          },
          {
            text: "1/6",
            correct: false,
            why: "Isso é 60 ÷ 360. Para 120°, a fração é 120 ÷ 360 = 1/3.",
          },
          {
            text: "1/2",
            correct: false,
            why: "Isso é 180 ÷ 360. Para 120°, a fração é 1/3.",
          },
          {
            text: "1/4",
            correct: false,
            why: "Isso é 90 ÷ 360. Para 120°, a fração é 1/3.",
          },
        ],
        why: "A fração é θ ÷ 360 = 120 ÷ 360 = 1/3.",
        rule:
          "Um setor ocupa θ/360 do círculo inteiro, então sua área é θ/360 de πr² e seu arco é θ/360 de 2πr.",
        formula: {
          notation:
            "fração = θ/360\ncomprimento do arco = (θ/360) × 2πr\nárea do setor = (θ/360) × πr²\nθ = 60°, r = 6: fração 1/6, arco (1/6) × 12π = 2π, área (1/6) × 36π = 6π",
          meaning:
            "A fração do ângulo multiplica a circunferência inteira para dar o arco, e multiplica a área inteira para dar a área do setor.",
          example:
            "Para um setor de 90° e raio 8: fração 1/4, arco 1/4 × 16π = 4π cm, área 1/4 × 64π = 16π cm².",
        },
        quickGo: {
          prompt:
            "Um círculo tem raio 10 cm. Qual é a área de um setor de 90°?",
          choices: [
            {
              text: "25π cm²",
              correct: true,
              why: "Fração 90/360 = 1/4, e 1/4 × π × 10² = 25π cm².",
            },
            {
              text: "100π cm²",
              correct: false,
              why: "Essa é a área do círculo inteiro, πr². Um setor de 90° é um quarto dela: 25π cm².",
            },
            {
              text: "50π cm²",
              correct: false,
              why: "Essa é metade do círculo. Um setor de 90° é um quarto, o que dá 25π cm².",
            },
            {
              text: "5π cm²",
              correct: false,
              why: "Aqui se usou r em vez de r². A área é 1/4 × π × 100 = 25π cm².",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "Perímetro não é a mesma coisa que comprimento do arco",
      paragraphs: [
        "A borda de um setor tem três partes. Uma parte é o arco. As outras duas são os raios que vêm do centro. Cada raio vai do centro até a ponta do arco. Então o perímetro é o arco mais 2r. Um setor de 60° com raio 6 cm tem arco de 2π cm. Seu perímetro é 2π + 12 cm. O aluno que escreve 2π cm mediu só a curva. Os lados retos ainda fazem parte da distância ao redor. Pense numa fatia de pizza. A borda é o arco. As duas bordas do corte são os raios.",
        "Um semicírculo é uma boa conferência da regra. Seu ângulo é 180°, então sua fração é metade. Seu arco é metade da circunferência, que é πr. Seu lado reto é o diâmetro, que é 2r. Então seu perímetro é πr + 2r. Um círculo inteiro não tem raios retos na borda. Por isso seu perímetro é apenas 2πr. A regra da fração continua valendo em todos os casos. O que muda é o que fecha as pontas.",
      ],
      taught: {
        paragraphs: [
          "A borda de um setor tem três partes: um arco e dois raios que vão do centro até as pontas do arco. O comprimento do arco é só a parte curva; o perímetro é o arco mais 2r. Um setor de 60° com raio 6 cm tem arco de (1/6) × 2π × 6 = 2π cm, então seu perímetro é 2π + 12 cm. O aluno que escreve 2π cm mediu só a curva; os lados retos ainda fazem parte da distância ao redor.",
          "Um semicírculo é uma boa conferência. Seu ângulo é 180°, então sua fração é metade; seu arco é metade da circunferência, πr, e seu lado reto é o diâmetro, 2r, o que dá perímetro πr + 2r. Um círculo inteiro não tem raios retos na borda, então seu perímetro é apenas 2πr. A regra da fração vale em todos os casos; só muda o que fecha as pontas.",
        ],
        keyTerms: ["perímetro", "comprimento do arco", "semicírculo", "diâmetro"],
        question:
          "Um setor tem raio 5 cm e comprimento de arco 4 cm. Qual é o seu perímetro?",
        choices: [
          {
            text: "14 cm",
            correct: true,
            why: "Perímetro = arco + 2r = 4 + 2 × 5 = 14 cm.",
          },
          {
            text: "4 cm",
            correct: false,
            why: "4 cm é só o arco. O perímetro soma os dois raios: 4 + 5 + 5 = 14 cm.",
          },
          {
            text: "9 cm",
            correct: false,
            why: "Aqui se somou um raio ao arco. Um setor tem dois raios retos, então 4 + 2 × 5 = 14 cm.",
          },
          {
            text: "10 cm",
            correct: false,
            why: "Isso é só 2r e deixa o arco de fora. Perímetro = 4 + 10 = 14 cm.",
          },
        ],
        why: "Perímetro = arco + 2r = 4 + 2 × 5 = 14 cm.",
        rule:
          "O perímetro de um setor é o comprimento do arco mais os dois raios, e não o arco sozinho.",
        formula: {
          notation:
            "perímetro do setor = arco + 2r\narco para θ = 60°, r = 6: (1/6) × 12π = 2π cm\nperímetro = 2π + 12 cm ≈ 18,28 cm\nsemicírculo: arco πr + diâmetro 2r\ncírculo inteiro: apenas 2πr",
          meaning:
            "Os dois raios retos fecham a fatia, então fazem parte do seu perímetro. Um círculo inteiro não tem esses lados retos.",
          example:
            "Um setor de 90° com raio 10 tem arco 1/4 × 20π = 5π cm e perímetro 5π + 20 cm, enquanto sua área é 1/4 × 100π = 25π cm².",
        },
        quickGo: {
          prompt:
            "Um setor tem raio 4 cm e ângulo central de 90°. Qual é o seu perímetro?",
          choices: [
            {
              text: "2π + 8 cm",
              correct: true,
              why: "Arco = 1/4 × 8π = 2π, e somando os dois raios temos 2π + 8 cm.",
            },
            {
              text: "2π cm",
              correct: false,
              why: "Isso é só o arco. O perímetro também inclui os dois raios retos, o que acrescenta 8 cm: 2π + 8 cm.",
            },
            {
              text: "8π + 8 cm",
              correct: false,
              why: "Aqui se usou a circunferência inteira, 8π. Um arco de 90° é um quarto, 2π, então o perímetro é 2π + 8 cm.",
            },
            {
              text: "π + 8 cm",
              correct: false,
              why: "Aqui o arco foi dividido por dois: 1/4 × 8π = 2π, e não π. Perímetro = 2π + 8 cm.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "Confira cada setor com o círculo inteiro",
      paragraphs: [
        "Toda resposta de setor precisa ser menor que o círculo inteiro. A área é menor que πr². O arco é mais curto que 2πr. Isso vale para qualquer ângulo abaixo de 360°. Uma área maior que πr² não pode estar certa. Um arco maior que a circunferência também não pode estar certo. Uma resposta igual ao círculo inteiro significa que a fração deu 1. Confira o ângulo que você usou. Um sexto de 36π é 6π. Isso fica bem abaixo de 36π, então passa. Uma fatia de 300° é grande, mas sua área continua abaixo de πr².",
        "As unidades acompanham a matemática. A área multiplica dois comprimentos, então usa unidades quadradas. O comprimento do arco e o perímetro são comprimentos, então usam a unidade do raio. Um raio de 6 cm dá uma área em cm². Dá um arco e um perímetro em cm. Fique atento às unidades ao conferir uma resposta. Uma área de setor em cm significa que 2πr foi usado por engano. Se a pergunta pede cm², ela quer a área, não o arco. Combine a unidade da pergunta com a unidade da sua resposta.",
      ],
      taught: {
        paragraphs: [
          "Toda resposta de setor precisa ser menor que o círculo inteiro: sua área é menor que πr² e seu arco é mais curto que 2πr. Um sexto de 36π é 6π, bem abaixo de 36π, então passa; uma fatia de 300° é grande, mas sua área continua abaixo de πr². Uma resposta igual ao círculo inteiro significa que a fração deu 1, então confira o ângulo que você usou.",
          "As unidades acompanham a matemática. A área multiplica dois comprimentos, então usa unidades quadradas; o comprimento do arco e o perímetro são comprimentos, então usam a unidade do raio. Um raio de 6 cm dá uma área em cm² e um arco e um perímetro em cm. Se a pergunta pede cm², ela quer a área, não o arco. Combine a unidade da pergunta com a unidade da sua resposta.",
        ],
        keyTerms: ["unidades quadradas", "fração", "raio"],
        question:
          "Um aluno encontra a área de um setor como 2π cm para um círculo de raio 6 cm. Qual é o erro provável?",
        choices: [
          {
            text: "Ele usou 2πr, a circunferência, em vez de πr².",
            correct: true,
            why: "A área precisa de cm², então um resultado em cm mostra que a fórmula de comprimento 2πr foi usada em vez de πr².",
          },
          {
            text: "Ele usou a fração do ângulo errada.",
            correct: false,
            why: "Uma fração errada mudaria o número, mas não a unidade. cm (e não cm²) mostra que foi usada uma fórmula de comprimento, 2πr, em vez de πr².",
          },
          {
            text: "Ele esqueceu de somar os dois raios.",
            correct: false,
            why: "Somar os dois raios é para o perímetro, não para a área. A unidade cm mostra o erro: a circunferência 2πr foi usada em vez de πr².",
          },
          {
            text: "Ele elevou o raio ao quadrado duas vezes.",
            correct: false,
            why: "Elevar duas vezes manteria unidades quadradas, não cm. A unidade cm mostra que foi usada uma fórmula de comprimento, 2πr.",
          },
        ],
        why:
          "A área precisa estar em cm² e usar πr²; um resultado em cm vindo de 2πr é um comprimento de arco.",
        rule:
          "Confira se a área do setor é menor que πr², se o arco é menor que 2πr e se as unidades da resposta correspondem a área (unidades quadradas) ou a comprimento.",
        formula: {
          notation:
            "conferência: área do setor < πr², arco < 2πr\nr = 6, θ = 60°: arco 2π cm, área 6π cm²\nunidades de área: cm²\nunidades de arco e perímetro: cm\nárea do setor de 300° = (5/6)πr² < πr²",
          meaning:
            "Um setor é sempre parte do seu círculo, então tanto sua área quanto seu arco precisam ser menores que o inteiro. As unidades mostram se a resposta é uma área ou um comprimento.",
          example:
            "Para r = 6 e θ = 60°, a área inteira é 36π cm² e a área do setor é 6π cm², um sexto dela. O arco é 2π cm, um sexto da circunferência de 12π cm.",
        },
        quickGo: {
          prompt:
            "Um setor tem raio 8 cm e ângulo de 45°. Qual é a área correta do setor, com unidades?",
          choices: [
            {
              text: "8π cm²",
              correct: true,
              why: "(45/360) × π × 8² = 1/8 × 64π = 8π cm².",
            },
            {
              text: "2π cm²",
              correct: false,
              why: "2π é o comprimento do arco, em cm, não a área. Área = 1/8 × 64π = 8π cm².",
            },
            {
              text: "8π cm",
              correct: false,
              why: "Aqui há unidades de comprimento, mas a área precisa de unidades quadradas. O número 8π está certo para a área: 8π cm².",
            },
            {
              text: "64π cm²",
              correct: false,
              why: "Essa é a área do círculo inteiro. Um setor de 45° é um oitavo: 8π cm².",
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
      kind: "maths.expression",
      body:
        "r é o raio em cm; θ é o ângulo do setor em graus; π é o pi, a razão do círculo, sem unidade. As fórmulas dão θ/360 de πr² (r ao quadrado, r × r) para a área e 2πr para o comprimento do arco.",
      notation:
        "Área do setor = (θ/360) × πr²\nComprimento do arco = (θ/360) × 2πr",
      caption:
        "Aqui θ = 60° e r = 6. A fração é um sexto. A área é 6π cm². O arco é 2π cm. Cada um é um sexto da medida inteira.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "r é o raio em cm; θ é o ângulo do setor em graus; π é o pi, a razão do círculo, sem unidade. A fórmula diz que o perímetro soma o arco (θ/360 × 2πr) aos dois raios.",
      notation:
        "Perímetro do setor = comprimento do arco + 2r = (θ/360) × 2πr + 2r",
      caption:
        "O setor de 60° com raio 6 tem perímetro 2π + 12 cm. O 12 vem dos dois lados retos. Ele não vem do arco.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "O ângulo de um setor é uma fração de uma volta completa. Essa fração liga o ângulo ao comprimento e à área.",
      notation: "60° / 360° = 1/6; 90° / 360° = 1/4; 180° / 360° = 1/2",
      caption:
        "A fração não tem unidade. Ela multiplica o comprimento ou a área do círculo inteiro sem mudar o seu valor. Por isso uma única ideia cobre as duas fórmulas.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Encontre a área de um setor com raio 6 cm e ângulo central de 60°. Dê a resposta em termos de π.",
      steps: [
        {
          move: "Escreva a fração: 60/360 = 1/6.",
          why: "O ângulo é um sexto de uma volta completa. Então a área é um sexto da área do círculo.",
        },
        {
          move: "Calcule a área do círculo inteiro: π × 6² = 36π cm².",
          why: "O raio é elevado ao quadrado, não dobrado. A área inteira é o que a fração reduz.",
        },
        {
          move: "Multiplique: (1/6) × 36π = 6π cm².",
          why: "A resposta é menor que 36π, como um setor precisa ser. A unidade é centímetro quadrado, porque é uma área.",
        },
      ],
      answer: "6π cm², aproximadamente 18,85 cm².",
    },
    {
      id: "w2",
      prompt:
        "Encontre o perímetro do mesmo setor. O raio é 6 cm e o ângulo é 60°.",
      steps: [
        {
          move: "Encontre o comprimento do arco: (1/6) × 2π × 6 = 2π cm.",
          why: "O arco é a mesma fração da circunferência. A circunferência é 12π, então um sexto é 2π.",
        },
        {
          move: "Some os dois raios: 2π + 6 + 6.",
          why: "A borda inclui os dois lados retos que saem do centro. Não é só a parte curva.",
        },
        {
          move: "O perímetro é 12 + 2π cm. Isso dá aproximadamente 18,28 cm.",
          why: "Os lados retos dão 12 cm. O arco dá cerca de 6,28 cm. O total é maior que qualquer uma das partes.",
        },
      ],
      answer: "12 + 2π cm, aproximadamente 18,28 cm.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "A área de um setor é (θ/360) × 2πr.",
      whyItFails:
        "2πr é a circunferência. Isso é um comprimento. Uma fração de um comprimento continua sendo um comprimento, não uma área. Área precisa de dois fatores de comprimento. Por isso a fórmula da área usa πr². As duas fórmulas se parecem porque ambas usam a mesma fração. Os inteiros de que elas tomam a fração são diferentes.",
      correction:
        "Decida o que a pergunta pede. Ela pede uma distância ao redor da borda ou uma superfície dentro da figura. Use 2πr para o arco e πr² para a área. Depois coloque as unidades certas.",
      contrast: {
        wrong: "Área do setor = (60/360) × 2π × 6 = 2π cm",
        right: "Área do setor = (60/360) × π × 6² = 6π cm²",
      },
    },
    {
      id: "m2",
      belief: "O perímetro de um setor é só o comprimento do seu arco.",
      whyItFails:
        "O arco é apenas a parte curva da borda. O setor também tem dois raios retos. Eles vão do centro até as pontas do arco. Dar só o arco conta menos do que a distância ao redor da figura.",
      correction:
        "Some o arco a 2r. Um setor de 60° com raio 6 tem perímetro 2π + 12 cm. Não é 2π cm.",
      contrast: {
        wrong: "Perímetro = 2π cm",
        right: "Perímetro = 2π + 12 cm",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Um setor tem raio 4 cm e ângulo de 90°. Encontre sua área.",
      hint: "Um quarto da área do círculo, πr².",
      answer: "Um quarto de 16π é 4π cm².",
      feedback: {
        correct: "Você usou a fração de um quarto e a fórmula da área.",
        incorrect:
          "90° é um quarto de 360°, e a área inteira é 16π. A área do setor é 4π cm².",
      },
    },
    {
      id: "p2",
      prompt:
        "Um setor tem raio 10 cm e ângulo de 36°. Encontre o comprimento do seu arco.",
      hint: "36° é um décimo de uma volta completa; a circunferência é 20π.",
      answer: "Um décimo de 20π é 2π cm.",
      feedback: {
        correct:
          "Você aplicou a fração à circunferência, e não à área.",
        incorrect:
          "A circunferência é 2π × 10 = 20π. Um décimo disso é 2π cm, um comprimento.",
      },
    },
    {
      id: "p3",
      prompt:
        "Um setor tem raio 5 cm e ângulo de 180°. Qual é o seu perímetro?",
      hint: "A borda de um semicírculo é o arco mais o diâmetro.",
      answer: "Arco = 5π cm; perímetro = 5π + 10 cm.",
      feedback: {
        correct: "Você somou o diâmetro, que são os dois raios juntos.",
        incorrect:
          "O arco é metade da circunferência, 5π. O lado reto é o diâmetro, 10 cm, então o perímetro é 5π + 10 cm.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Encontre a área de um setor com raio 6 cm. Seu ângulo é 60°. Dê a resposta em termos de π.",
      modelAnswer: "6π",
      marking: [
        "Usa a fração 60/360 = 1/6.",
        "Multiplica por πr² = 36π para chegar a 6π.",
      ],
      check: {
        accepted: ["6π", "6 pi", "6π cm²", "6 pi cm²"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Encontre o comprimento do arco do mesmo setor. Seu raio é 6 cm e seu ângulo é 60°. Dê a resposta em termos de π.",
      modelAnswer: "2π",
      marking: [
        "Usa a mesma fração 1/6 sobre a circunferência.",
        "Multiplica 1/6 por 12π para chegar a 2π.",
      ],
      check: {
        accepted: ["2π", "2 pi", "2π cm", "2 pi cm"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explique por que a fração θ/360 funciona para a área e para o comprimento do arco. Explique por que o perímetro de um setor não é só o comprimento do seu arco.",
      modelAnswer:
        "Um setor é a parte do círculo varrida por um ângulo θ. Então ele é θ/360 do círculo inteiro. Essa fração se aplica à área πr². Ela também se aplica à circunferência 2πr. As duas são propriedades do mesmo inteiro. O arco é só a parte curva da borda. O perímetro também inclui os dois raios. Eles vão do centro até as pontas do arco. Então o perímetro é o arco mais 2r.",
      marking: [
        "Explica o setor como a mesma fração do círculo inteiro nas duas medidas.",
        "Nomeia πr² e 2πr como os dois inteiros que a fração multiplica.",
        "Distingue o arco dos dois raios retos no perímetro.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Uma pista de corrida tem dois trechos retos de 80 m e duas pontas semicirculares de raio 30 m. Calcule o comprimento total de uma volta. Encontre a área cercada. Diga quais partes usam as fórmulas do círculo e quais não usam.",
      whyItTransfers:
        "A lição trata de um único setor. A pista combina trechos retos e curvos e pede tanto o contorno quanto a área, então o aluno precisa decompor a figura e evitar aplicar uma fórmula de setor ao retângulo.",
      answer:
        "Os dois semicírculos formam um círculo inteiro de raio 30: circunferência 60π m, área 900π m². Os dois trechos retos acrescentam 160 m ao contorno. O retângulo entre eles mede 80 m por 60 m, com área 4800 m². Volta total = 160 + 60π m; área total = 4800 + 900π m².",
      marking: [
        "Junta os dois semicírculos em um círculo e usa a circunferência e a área corretas.",
        "Soma os dois trechos retos ao contorno.",
        "Separa a área retangular da área circular.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Que fração de um círculo é um setor de 90°?",
      answer: "Um quarto, porque 90/360 = 1/4.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Qual é a fórmula do comprimento do arco de um setor?",
      answer: "(θ/360) × 2πr, a mesma fração da circunferência.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Quais duas partes formam o perímetro de um setor?",
      answer: "O arco e os dois raios, então perímetro = arco + 2r.",
      when: "month-later",
    },
  ],

  summary: [
    "Você consegue usar θ/360 para encontrar a fração do círculo ocupada por um setor?",
    "Você consegue calcular o comprimento do arco com θ/360 × 2πr e a área do setor com θ/360 × πr²?",
    "Você consegue encontrar o perímetro de um setor somando o seu arco aos dois raios?",
    "Você consegue conferir a resposta de um setor com o círculo inteiro e usar as unidades corretas?",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Toda expressão, tabela e traçado também é dito em palavras, então quem não vê o layout ainda ouve o que cada parte representa.",
    },
    {
      need: "motor",
      alternative:
        "As respostas são digitadas em campos comuns ou escolhidas com botões padrão; não é preciso arrastar, desenhar nem mover o ponteiro com tempo marcado.",
    },
    {
      need: "dyslexia",
      alternative:
        "O cálculo é dividido em linhas curtas e rotuladas, e um termo novo é definido onde aparece pela primeira vez, e não num glossário separado.",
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
        "Escopo citado a partir do currículo publicado de Matemática do GCSE, geometria e medidas: arcos, setores e círculos.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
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

export const PORTUGUESE_TITLE = "Arcos, setores e círculos";
