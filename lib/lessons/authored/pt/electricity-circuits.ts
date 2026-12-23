import type { AuthoredLesson } from "../../../lesson-contract";

// Rascunho em português brasileiro — Batch 44. Nenhum professor nativo de
// português revisou esta versão.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "electricity-circuits",
  version: "1.0.0",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, eletricidade: corrente, diferença de potencial e resistência",
    level: "Etapa-chave 3 até GCSE",
    note: "Escopo citado a partir do conteúdo publicado; nenhum texto de especificação é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Usar a relação entre diferença de potencial, corrente e resistência. Encontrar qualquer uma das três quando as outras duas são conhecidas.",
      evidence:
        "Dada uma fonte de 12 V que produz 3 A, o aluno reorganiza para resistência igual a tensão dividida pela corrente e responde 4 Ω, com a unidade.",
    },
    {
      statement:
        "Prever o que é compartilhado em um circuito em série e em um circuito em paralelo. Dizer se é a corrente ou a diferença de potencial. Justificar a previsão pela conservação.",
      evidence:
        "O aluno diz que a corrente é a mesma em todo ponto de um circuito em série porque a carga não se acumula, e que as diferenças de potencial se somam porque a energia por coulomb é transferida em etapas.",
    },
    {
      statement:
        "Explicar por que uma segunda lâmpada em paralelo continua com o mesmo brilho. Explicar por que uma segunda lâmpada em série apaga as duas.",
      evidence:
        "O aluno atribui o caso em paralelo ao fato de cada ramo receber a tensão total da fonte, e o caso em série ao fato de a tensão da fonte ser dividida entre duas resistências.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["energy-conservation"],
    check: [
      {
        id: "d1",
        question: "O que uma bateria faz com a carga que passa por ela?",
        answer:
          "Ela dá energia à carga. Cada coulomb sai com mais energia do que entrou. Essa energia por coulomb é a diferença de potencial.",
        targets: ["energy-conservation"],
      },
      {
        id: "d2",
        question:
          "Uma lanterna usa 20 J de energia em 4 s. Qual é sua potência, e o que o número significa?",
        answer:
          "5 W. Isso significa que 5 J de energia são transferidos a cada segundo.",
        targets: ["energy-conservation"],
      },
    ],
  },

  introduction: {
    hook:
      "Duas lâmpadas idênticas. Uma bateria. Ligue-as uma depois da outra. As duas ficam fracas. Agora ligue-as lado a lado. Dê a cada lâmpada seu próprio caminho de volta à bateria. As duas ficam tão brilhantes quanto uma lâmpada sozinha.",
    why:
      "As lâmpadas não mudaram. A bateria não mudou. Então a diferença deve estar no que cada lâmpada recebe. Um circuito é uma história de energia contada com duas grandezas: a carga e a energia. A carga flui e nunca é gasta. A energia por carga é transferida e consumida. Mantenha essas duas ideias separadas, e este assunto fica simples.",
  },

  explanation: [
    {
      heading: "Corrente é carga passando, não carga gasta",
      paragraphs: [
        "Um circuito é um caminho fechado para a carga. Corrente é a taxa com que a carga passa por um ponto. Medimos em ampères. Um ampère é um coulomb por segundo. Um coulomb é uma quantidade grande de carga. A carga nunca é criada nem perdida. Então, em um único laço, a mesma carga passa por todos os pontos. A corrente é a mesma antes e depois da lâmpada.",
        "Uma lâmpada não gasta corrente. Ela tira energia da carga que passa por ela. Por isso um amperímetro marca o mesmo em qualquer ponto de um circuito em série. Um amperímetro é o medidor que mede corrente. As duas leituras dos lados de um componente não são um antes e um depois. Se a corrente fosse gasta, a carga se acumularia dentro da lâmpada. Nada na física permite isso.",
      ],
    },
    {
      heading: "Diferença de potencial é energia por carga, e é o que se divide",
      paragraphs: [
        "A bateria dá a cada coulomb certa quantidade de energia. Quando a carga passa por um componente, parte da energia sai como luz e calor. A diferença de potencial nesse componente mede essa energia. É a energia transferida para cada coulomb que passa. Sua unidade é o volt. Um volt é um joule por coulomb. Então o número e sua unidade fazem parte da resposta.",
        "Em um circuito em série, a carga passa por cada componente por vez. A energia por coulomb é entregue em etapas. Então as diferenças de potencial se somam à tensão da fonte. Em um circuito em paralelo, cada ramo fica diretamente ligado à fonte. Cada ramo recebe toda a energia por coulomb. Então cada ramo recebe a tensão total da fonte. A corrente se divide, porque a carga tem mais de um caminho. Um voltímetro mede diferença de potencial. Ele é ligado entre os terminais do componente, não em série com ele.",
      ],
    },
    {
      heading: "Resistência é a oposição que determina a corrente",
      paragraphs: [
        "Resistência mede quanto um componente se opõe à corrente. Sua unidade é o ohm. Para um componente em temperatura constante, a corrente é proporcional à diferença de potencial. Proporcional significa que uma dobra quando a outra dobra. A constante nessa relação é a resistência. Então diferença de potencial é igual a corrente vezes resistência. Reorganizar a fórmula é uma habilidade cotidiana. Resistência é tensão dividida por corrente. Corrente é tensão dividida por resistência.",
        "Essa regra supõe que a temperatura permanece a mesma. Uma lâmpada de filamento esquenta enquanto brilha. Sua resistência aumenta conforme esquenta. Então seu gráfico de corrente por tensão é curvo. A linha não é reta. Explicitar a suposição faz parte de usar a equação com honestidade. Alguns componentes quebram a suposição de propósito. Um termistor muda a resistência com a temperatura. Um diodo deixa a corrente passar em um sentido só.",
      ],
    },
    {
      heading: "Série e paralelo são consequências, não convenções",
      paragraphs: [
        "Em série há um caminho. A corrente não tem para onde ir. Então é a mesma em todo o laço. As resistências se somam, porque a carga é empurrada por cada obstáculo por vez. Em paralelo há vários caminhos. A corrente se divide entre eles. A resistência total diminui. Um novo caminho facilita o fluxo da carga. Então um circuito em paralelo puxa mais corrente da mesma fonte.",
        "As duas regras vêm dos mesmos dois fatos. A carga se conserva em um nó. A energia por coulomb se conserva ao longo de um laço. Um aluno que consegue deduzir as regras consegue começar uma questão nova. Essa questão pode ser uma que ele nunca viu. Um aluno que decorou “série soma” não tem um princípio para recorrer. Um circuito misto precisa das duas regras ao mesmo tempo.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "V representa a diferença de potencial em volts; I representa a corrente em ampères; R representa a resistência em ohms. A equação mostra que V = I R: a tensão é igual à corrente vezes a resistência.",
      notation: "V = I R",
      caption:
        "V é a diferença de potencial em volts. I é a corrente em ampères. R é a resistência em ohms. A equação vale para um componente em temperatura constante.",
    },
    {
      id: "r2",
      kind: "physics.units",
      body:
        "V representa volts; I representa ampères (A); R representa ohms (Ω); P representa watts (W). A lista de unidades mostra o que cada símbolo mede, e Ω é o símbolo de ohm.",
      notation: "V em volts (V) · I em ampères (A) · R em ohms (Ω) · P em watts (W)",
      caption:
        "Uma resposta “4” não é uma resposta. 4 Ω é uma resposta. 4 V seria outra afirmação sobre o circuito.",
    },
    {
      id: "r3",
      kind: "physics.model",
      body:
        "Em série há um só caminho; em paralelo há dois ramos na mesma fonte. O desenho mostra que, em série, a corrente é igual e a tensão se divide; em paralelo, a tensão é igual e a corrente se divide.",
      notation: "série: um caminho · paralelo: dois ramos na mesma fonte",
      caption:
        "As setas importam. Em série a corrente tem uma rota. Em paralelo ela se divide no nó e volta a se juntar. O rótulo de tensão é escrito em cada ramo. Não é escrito no circuito inteiro.",
    },
    {
      id: "r4",
      kind: "physics.graph",
      body:
        "O gráfico mostra a corrente contra a tensão para um resistor fixo e para uma lâmpada. O resistor dá uma reta pela origem e a lâmpada dá uma curva que achata ao esquentar, porque a resistência sobe.",
      notation: "resistor: reta pela origem · lâmpada: curva que começa inclinada e depois achata",
      caption:
        "A inclinação da reta é um dividido pela resistência. Inclinação é o quanto a reta sobe. A curva não é um erro. A suposição de temperatura constante deixou de valer.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Uma fonte de 12 V produz uma corrente de 3 A por um resistor. Qual é sua resistência?",
      steps: [
        {
          move: "Escreva a equação. Reorganize para a grandeza pedida: R = V / I.",
          why:
            "A questão dá V e I. Ela pede R. Então R deve ficar sozinho antes de entrar com números. Substituir primeiro e reorganizar depois é onde os erros começam.",
        },
        {
          move: "Substitua os valores: R = 12 / 3.",
          why:
            "12 V e 3 A já estão nas unidades certas. Então não precisa converter. Escrever as unidades ao lado dos números mostra o que a divisão significa.",
        },
        {
          move: "Calcule e escreva a unidade: R = 4 Ω.",
          why:
            "Volts divididos por ampères dão ohms. Um 4 sozinho não diz a unidade. Poderia ser 4 Ω, 4 V ou 4 A.",
        },
      ],
      answer: "4 Ω",
    },
    {
      id: "w2",
      prompt:
        "Dois resistores de 6 Ω são ligados em série a uma fonte de 12 V. Encontre a corrente no circuito e a diferença de potencial em cada resistor.",
      steps: [
        {
          move: "Encontre a resistência total: R = 6 + 6 = 12 Ω.",
          why:
            "Em série a carga passa pelos dois resistores por vez. Então os dois obstáculos se somam. A mesma corrente passa por cada um.",
        },
        {
          move: "Reorganize V = I R para isolar a corrente. Depois I = V / R = 12 / 12.",
          why:
            "A tensão da fonte atua sobre toda a combinação em série. Então a resistência total é o divisor correto para a corrente total.",
        },
        {
          move: "Calcule: I = 1 A. Depois encontre cada diferença de potencial: V = I R = 1 × 6.",
          why:
            "A corrente é a mesma nos dois resistores. Então cada um recebe 1 A. Cada diferença de potencial é 6 V. As duas somam 12 V da fonte. Essa soma é a conferência do balanço de energia.",
        },
      ],
      answer: "1 A, com 6 V em cada resistor",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "A corrente é gasta enquanto circula pelo circuito. Então a lâmpada usa parte dela.",
      whyItFails:
        "A carga se conserva. Se uma lâmpada gastasse corrente, a carga teria de se acumular dentro dela. Nada na física permite isso. O que a lâmpada tira é energia, não carga. Então a corrente depois da lâmpada é igual à corrente antes dela.",
      correction:
        "Mantenha as duas grandezas separadas. A carga circula pelo laço e nunca é gasta. A energia por carga é entregue em cada componente. Um amperímetro marca o mesmo valor em todo o circuito em série. A leitura do voltímetro é a que muda.",
      contrast: {
        wrong: "a corrente depois da lâmpada é menor porque a lâmpada usou parte dela",
        right: "a corrente é a mesma; a lâmpada transferiu energia da carga que passou por ela",
      },
    },
    {
      id: "m2",
      belief: "A tensão é a mesma em todo lugar de um circuito em série.",
      whyItFails:
        "Diferença de potencial é energia transferida por coulomb. Em um circuito em série cada coulomb passa por cada componente por vez. Suponha que cada componente recebesse a tensão total da fonte. Então a carga ganharia energia que nunca recebeu. Por isso as diferenças de potencial devem somar a tensão da fonte.",
      correction:
        "Em série a corrente é a mesma em todo lugar. As diferenças de potencial se somam. Em paralelo a diferença de potencial é a mesma em cada ramo. As correntes se somam. As duas regras são imagens espelhadas uma da outra.",
      contrast: {
        wrong: "série: 12 V em cada uma de duas lâmpadas",
        right: "série: 6 V em cada uma de duas lâmpadas iguais, somando 12 V",
      },
    },
    {
      id: "m3",
      belief: "Acrescentar uma segunda lâmpada em paralelo torna mais difícil empurrar corrente. Então as duas ficam mais fracas.",
      whyItFails:
        "Um ramo em paralelo dá à carga outra rota. Isso facilita o fluxo, não dificulta. A resistência total diminui, então a fonte entrega mais corrente. Cada ramo ainda fica diretamente ligado à fonte. Então cada lâmpada mantém a tensão total e continua tão brilhante quanto antes.",
      correction:
        "Em série as resistências se somam. Cada componente divide a tensão, então as duas ficam mais fracas. Em paralelo cada ramo recebe a tensão total da fonte. O brilho não muda, e a bateria entrega mais corrente total.",
      contrast: {
        wrong: "paralelo: duas lâmpadas dividem 12 V, então cada uma recebe 6 V",
        right: "paralelo: cada ramo recebe 12 V e as correntes se somam",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Um resistor de 8 Ω é percorrido por uma corrente de 2 A. Qual é a diferença de potencial em seus terminais?",
      hint: "Você quer V, e a equação já tem V sozinho do lado esquerdo.",
      answer: "16 V",
      feedback: {
        correct:
          "Você substituiu em V = I R e manteve a unidade: 2 A vezes 8 Ω são 16 V.",
        incorrect:
          "Confira qual grandeza você calculou. Dividir em vez de multiplicar daria 1/4, uma resposta parecida com resistência para uma pergunta de tensão.",
      },
    },
    {
      id: "p2",
      prompt:
        "Três lâmpadas idênticas são ligadas em série a uma fonte de 12 V. Qual é a diferença de potencial em cada lâmpada, e qual corrente circula se cada uma tem resistência de 4 Ω?",
      hint:
        "A tensão da fonte se divide igualmente porque as lâmpadas são idênticas. Encontre primeiro a resistência total, depois a corrente.",
      answer: "4 V em cada lâmpada, e corrente de 1 A",
      feedback: {
        correct:
          "12 V divididos entre três lâmpadas idênticas dão 4 V cada, e 12 V sobre 12 Ω dão 1 A.",
        incorrect:
          "Se você deu 12 V a cada lâmpada, as diferenças de potencial somariam 36 V a partir de uma fonte de 12 V. Em série as tensões se dividem e a corrente é comum.",
      },
    },
    {
      id: "p3",
      prompt:
        "Duas lâmpadas são ligadas em paralelo a uma fonte de 6 V. Cada uma tem resistência de 3 Ω. Encontre a corrente em cada ramo. Depois encontre a corrente total da fonte.",
      hint:
        "Cada ramo fica diretamente ligado à fonte, então cada ramo recebe os 6 V completos. Calcule um ramo primeiro.",
      answer: "2 A em cada ramo, então 4 A no total",
      feedback: {
        correct:
          "Cada ramo recebeu os 6 V completos e puxou 2 A, e as correntes se somam no nó porque a carga se conserva.",
        incorrect:
          "Se você dividiu a tensão entre os ramos, tratou um circuito em paralelo como série. Cada ramo está ligado diretamente à fonte.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explique por que uma segunda lâmpada em paralelo não apaga a primeira. Explique por que uma segunda lâmpada em série apaga as duas.",
      modelAnswer:
        "Em paralelo, cada ramo fica diretamente ligado à fonte. Então cada lâmpada recebe a diferença de potencial total da fonte. Cada lâmpada transfere a mesma energia por coulomb que antes. A fonte entrega mais corrente total porque há duas rotas. Em série há uma rota. A carga passa pelas duas lâmpadas. A diferença de potencial da fonte se divide entre elas. Cada lâmpada transfere menos energia por coulomb. Então as duas ficam mais fracas.",
      marking: [
        "Afirma que cada ramo em paralelo recebe a diferença de potencial total da fonte.",
        "Afirma que em série a diferença de potencial se divide entre os componentes.",
        "Liga a diferença de potencial em uma lâmpada à energia transferida por coulomb, e portanto ao brilho.",
        "Explica a mudança na corrente total no caso paralelo como uma rota adicional, não como mudança em cada ramo.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Uma fonte de 12 V é ligada a uma combinação em série de um resistor de 4 Ω e um resistor de 8 Ω. Encontre a corrente e a diferença de potencial em cada resistor.",
      modelAnswer:
        "A resistência total é 12 Ω. Então a corrente é 1 A. O resistor de 4 Ω recebe 4 V. O resistor de 8 Ω recebe 8 V. 4 e 8 somam 12 V da fonte.",
      marking: [
        "Soma as resistências para uma combinação em série.",
        "Usa I = V / R com a resistência total para encontrar 1 A.",
        "Usa V = I R em cada resistor separadamente para obter 4 V e 8 V, e confere que somam a tensão da fonte.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt:
        "Uma fonte de 12 V é ligada a um resistor de 4 Ω. Responda às três partes, mostrando o cálculo de cada uma.",
      modelAnswer:
        "Parte (a): I = V ÷ R = 12 ÷ 4 = 3 A. Parte (b): V = I R = 0,50 × 4 = 2 V. Parte (c): Q = I t = 3 × 20 = 60 C.",
      marking: [
        "Usa corrente = tensão ÷ resistência na parte (a).",
        "Dá 3 A com a unidade ampère na parte (a).",
        "Usa tensão = corrente × resistência na parte (b).",
        "Dá 2 V com a unidade volt na parte (b).",
        "Usa carga = corrente × tempo na parte (c).",
        "Dá 60 C com a unidade coulomb na parte (c).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Calcule a corrente que passa pelo resistor. Dê a resposta em A.",
            marks: 2,
            answer: 3,
            unit: "A",
            unitRequired: true,
            accepted: ["3 A", "3A"],
            method: {
              id: "a:M1",
              marks: 1,
              prompt: "Mostre o cálculo que você usou",
              accept: ["12 / 4", "12 ÷ 4", "12/4", "12 ÷ 4 = 3"],
              label: "tensão ÷ resistência",
            },
            explanation:
              "Corrente é tensão dividida por resistência. Então 12 V ÷ 4 Ω = 3 A. A unidade ampère pertence à resposta. Corrente é a grandeza calculada, não a tensão.",
          },
          {
            id: "b",
            prompt: "A corrente muda para 0,50 A. Calcule a diferença de potencial no mesmo resistor. Dê a resposta em V.",
            marks: 2,
            answer: 2,
            unit: "V",
            unitRequired: true,
            accepted: ["2 V", "2V", "2.0 V"],
            method: {
              id: "b:M1",
              marks: 1,
              prompt: "Mostre o cálculo que você usou",
              accept: ["0.5 × 4", "0.50 × 4", "0.5*4", "0.50*4", "0.5 x 4", "0.50 x 4"],
              label: "corrente × resistência",
            },
            explanation:
              "Diferença de potencial é corrente multiplicada por resistência. Então 0,50 A × 4 Ω = 2 V. Uma corrente menor dá uma diferença de potencial menor no mesmo resistor. É a relação proporcional que a equação descreve.",
          },
          {
            id: "c",
            prompt: "A corrente de 3 A circula por 20 s. Calcule a carga transferida. Dê a resposta em C.",
            marks: 2,
            answer: 60,
            unit: "C",
            unitRequired: true,
            accepted: ["60 C", "60C"],
            method: {
              id: "c:M1",
              marks: 1,
              prompt: "Mostre o cálculo que você usou",
              accept: ["3 × 20", "3*20", "3 x 20", "3 × 20 = 60"],
              label: "corrente × tempo",
            },
            explanation:
              "Carga é corrente multiplicada por tempo. Então 3 A × 20 s = 60 C. Multiplicar pelo tempo soma a carga que passa a cada segundo. Então a resposta é carga total, não taxa.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "diagram",
      prompt:
        "Associe cada componente do circuito à sua posição no desenho.",
      modelAnswer:
        "A bateria é o par de linhas paralelas à esquerda. O resistor é o retângulo no fio de cima. O amperímetro é o círculo marcado A à direita. O fio de ligação é a linha que une os componentes.",
      marking: [
        "Reconhece o símbolo da bateria.",
        "Reconhece o símbolo do resistor.",
        "Reconhece o símbolo do amperímetro.",
        "Reconhece um fio de ligação.",
      ],
      diagram: {
        width: 380,
        height: 190,
        caption:
          "Um circuito retangular. A bateria está no fio da esquerda. O resistor está no fio de cima. O amperímetro, marcado A, está no fio da direita. A posição 1 marca a bateria no fio da esquerda. A posição 2 marca o resistor no fio de cima. A posição 3 marca o amperímetro, marcado A, no fio da direita. A posição 4 marca um fio de ligação no fio de cima.",
        shapes: [
          { kind: "line", x1: 40, y1: 40, x2: 340, y2: 40 },
          { kind: "line", x1: 340, y1: 40, x2: 340, y2: 140 },
          { kind: "line", x1: 340, y1: 140, x2: 40, y2: 140 },
          { kind: "line", x1: 40, y1: 140, x2: 40, y2: 40 },
          { kind: "line", x1: 28, y1: 78, x2: 52, y2: 78 },
          { kind: "line", x1: 32, y1: 92, x2: 48, y2: 92 },
          { kind: "rect", x: 160, y: 31, width: 60, height: 18 },
          { kind: "circle", cx: 340, cy: 90, r: 16 },
          { kind: "text", x: 335, y: 96, text: "A", size: 15 },
        ],
        targets: [
          { id: "battery", x: 16, y: 85 },
          { id: "resistor", x: 190, y: 22 },
          { id: "ammeter", x: 365, y: 120 },
          { id: "wire", x: 100, y: 40 },
        ],
        labels: [
          { id: "l1", text: "Bateria: o componente que fornece a diferença de potencial", targetId: "battery" },
          { id: "l2", text: "Resistor: o componente que se opõe à corrente", targetId: "resistor" },
          { id: "l3", text: "Amperímetro: o medidor que mede a corrente", targetId: "ammeter" },
          { id: "l4", text: "Fio de ligação: o caminho que leva a carga pelo circuito", targetId: "wire" },
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Um carro tem duas lâmpadas de farol idênticas. Com as duas ligadas, a bateria fornece mais corrente do que com uma. Um aluno diz que isso prova que a segunda lâmpada está usando energia extra que a primeira deixou de receber. Use as regras do paralelo para explicar o que acontece. Explique por que a primeira lâmpada não é afetada.",
      whyItTransfers:
        "O contexto é um veículo, não um circuito desenhado, e a explicação errada é plausível porque a corrente total realmente aumenta. O aluno precisa separar a grandeza do ramo da grandeza da fonte, que é o mesmo raciocínio em um contexto sem diagrama.",
      answer:
        "As lâmpadas estão em paralelo, então cada ramo recebe a tensão total da bateria e puxa a mesma corrente que puxava sozinho. A bateria fornece mais corrente total porque há dois ramos, não porque a primeira lâmpada perdeu algo. A energia por coulomb na primeira lâmpada não mudou, então seu brilho não mudou.",
      marking: [
        "Identifica a ligação em paralelo e afirma que cada ramo recebe a tensão total da fonte.",
        "Distingue a corrente total da corrente do ramo.",
        "Conclui que a diferença de potencial da primeira lâmpada, e portanto seu brilho, não mudou.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "Um resistor de 2 Ω e um de 6 Ω estão em paralelo a uma fonte de 12 V. Qual é a corrente em cada ramo?",
      answer: "6 A no ramo de 2 Ω e 2 A no ramo de 6 Ω.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Explique, em termos de energia por coulomb, o que significa uma leitura de 6 V no voltímetro ligado a uma lâmpada.",
      answer:
        "6 J de energia são transferidos da carga para o ambiente ao redor da lâmpada, por coulomb de carga que passa por ela — como luz e calor.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "O gráfico corrente-tensão de uma lâmpada de filamento é uma curva que sobe. O que isso diz sobre sua resistência enquanto esquenta, e qual suposição de V = I R deixou de valer?",
      answer:
        "A resistência aumenta conforme o filamento esquenta, então o gráfico não é uma reta. A suposição de temperatura constante deixou de valer.",
      when: "month-later",
    },
  ],

  summary: [
    "A carga se conserva e flui. A energia por carga é transferida. Corrente e diferença de potencial são essas duas ideias medidas.",
    "Em série a corrente é a mesma em todo lugar. As diferenças de potencial se somam. Em paralelo a diferença de potencial é a mesma em cada ramo. As correntes se somam.",
    "V = I R vale para um componente em temperatura constante. A unidade faz parte da resposta.",
    "O brilho segue a energia transferida por coulomb. Essa é a diferença de potencial na lâmpada.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Os circuitos são descritos como componentes ligados em ordem de leitura, com o rótulo de tensão de cada ramo anunciado antes dos componentes a que pertence.",
    },
    {
      need: "low-vision",
      alternative:
        "O modelo do circuito pode ser visto em escala grande com setas de alto contraste, e cada valor também é impresso como texto ao lado do diagrama.",
    },
    {
      need: "dyslexia",
      alternative:
        "As duas regras do circuito são dadas como um par de frases curtas, e os exemplos resolvidos seguem sempre a mesma sequência: reorganizar, substituir, unidade.",
    },
    {
      need: "motor",
      alternative:
        "Não é necessária interação: os casos em paralelo e em série são mostrados lado a lado, em vez de serem montados pelo aluno.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Escrito para a OpenMind.",
      reproduction: "none",
      note: "Todas as explicações, exemplos, exercícios e avaliações desta lição são originais da OpenMind.",
    },
    {
      sourceId: "gcse-physics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Escopo citado a partir do conteúdo publicado de física do GCSE para eletricidade.",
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
      translator:
        "OpenMind research-based Portuguese draft; awaiting native Portuguese teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
