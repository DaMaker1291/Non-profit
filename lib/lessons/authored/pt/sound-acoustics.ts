import type { AuthoredLesson } from "../../../lesson-contract";

export const PORTUGUESE_LESSON: AuthoredLesson = {
  conceptId: "sound-acoustics",
  subject: "physics",
  curriculum: {
    reference:
      "Física do GCSE, ondas: som, ecos, frequência e ressonância",
    level: "Key Stage 4 (ensino secundário)",
    note:
      "O âmbito cita o conteúdo publicado de Física do GCSE para ondas sonoras e ecos. Os exemplos do eco e do tubo são originais.",
  },
  objectives: [
    {
      statement:
        "Explicar que o som é uma onda longitudinal e precisa de um meio.",
      evidence:
        "O aluno explica que as partículas vibram paralelamente à direção de propagação e que, sem partículas, não há som.",
    },
    {
      statement:
        "Usar a relação do eco para encontrar uma distância a partir de um tempo medido.",
      evidence:
        "Para um atraso de eco de 0.6 s e uma velocidade de 340 m/s, o aluno divide por dois e encontra a parede a 102 m de distância.",
    },
    {
      statement:
        "Usar v = fλ para relacionar a velocidade, a frequência e o comprimento de onda de um som.",
      evidence:
        "Para um som de 170 Hz que viaja a 340 m/s, o aluno encontra um comprimento de onda de 2 m.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["waves-basics"],
    check: [
      {
        id: "d1",
        question:
          "Qual é a diferença entre uma onda transversal e uma onda longitudinal?",
        answer:
          "Na onda transversal, a oscilação é perpendicular à direção de propagação. Na onda longitudinal, ela é ao longo da propagação.",
        targets: ["waves-basics"],
      },
      {
        id: "d2",
        question: "O que mede a frequência de uma onda?",
        answer: "O número de oscilações completas por segundo, em hertz.",
        targets: ["waves-basics"],
      },
    ],
  },
  introduction: {
    hook:
      "Uma campainha a tocar dentro de um frasco de vidro vai ficando mais fraca à medida que se retira o ar. A campainha continua a mexer-se, mas já não há nada que leve a vibração até o seu ouvido. O som é uma onda de pressão num meio, não uma substância que viaja sozinha. No ar, desloca-se a cerca de 340 m/s. Um eco numa parede a 100 m de distância volta em cerca de meio segundo.",
    why:
      "O som é o tema das ondas em que o meio mais importa. A frequência define a altura, a amplitude define a intensidade e o meio define a velocidade. Um eco transforma essa velocidade numa medida de distância. As ondas estacionárias em tubos e cordas explicam as notas musicais. Esta lição liga o modelo de partículas às medições.",
  },
  explanation: [
    {
      heading: "O som é uma onda longitudinal de pressão",
      paragraphs: [
        "Uma fonte que vibra empurra e puxa o ar ao seu redor. As partículas do ar movem-se para a frente e para trás ao longo da mesma linha em que o som viaja. Os cientistas chamam a isso onda longitudinal. As partículas em movimento juntam-se em alguns lugares e espalham-se em outros. As zonas onde se juntam chamam-se compressões. As zonas onde se espalham chamam-se rarefações. As partículas não viajam da campainha até o seu ouvido. Elas passam o empurrão às partículas vizinhas. É por isso que o som atravessa uma sala sem que o ar chegue ao seu ouvido.",
        "Um som precisa de um material para se propagar. Esse material chama-se meio. No vácuo não há partículas para comprimir. Por isso, uma campainha num frasco vazio não produz som nenhum. A campainha continua a vibrar, mas nada leva a vibração embora. A luz pode atravessar o vácuo, e é por isso que os filmes mostram explosões silenciosas no espaço. O modelo simples supõe que o ar é contínuo e que as variações de pressão são pequenas. Um gás muito rarefeito ou um som muito forte exigiria um modelo mais cuidadoso.",
      ],
      taught: {
        paragraphs: [
          "Uma fonte que vibra empurra e puxa o ar ao seu redor. As partículas do ar movem-se para a frente e para trás ao longo da mesma linha em que o som viaja. Os cientistas chamam a isso onda longitudinal.",
          "As partículas em movimento juntam-se em alguns lugares e espalham-se em outros. As zonas onde se juntam chamam-se compressões. As zonas onde se espalham chamam-se rarefações.",
          "As partículas não viajam da campainha até o seu ouvido. Elas passam o empurrão às partículas vizinhas. É por isso que o som atravessa uma sala sem que o ar chegue ao seu ouvido.",
          "Um som precisa de um material para se propagar. Esse material chama-se meio. No vácuo não há partículas para comprimir. Por isso, uma campainha num frasco vazio não produz som nenhum.",
          "A campainha continua a vibrar, mas nada leva a vibração embora. A luz pode atravessar o vácuo, e é por isso que os filmes mostram explosões silenciosas no espaço. O modelo simples supõe que o ar é contínuo e que as variações de pressão são pequenas. Um gás muito rarefeito ou um som muito forte exigiria um modelo mais cuidadoso.",
        ],
        keyTerms: ["onda longitudinal", "compressão", "rarefação", "meio"],
        question: "Por que o som não pode viajar no vácuo?",
        choices: [
          {
            text: "Não há partículas para transportar a vibração",
            correct: true,
            why: "O som é uma onda mecânica; o vácuo não tem meio para comprimir e transmitir a perturbação.",
          },
          {
            text: "Porque o som não é uma onda",
            correct: false,
            why: "O som é uma onda longitudinal de pressão.",
          },
          {
            text: "Porque a luz viaja mais depressa",
            correct: false,
            why: "A velocidade da luz não é relevante; o som precisa de um meio de qualquer forma.",
          },
          {
            text: "Porque o vácuo é frio demais",
            correct: false,
            why: "A temperatura não é o motivo; a ausência de partículas é.",
          },
        ],
        why: "O som precisa de um meio porque é transportado por vibrações das partículas.",
        rule: "O som é uma onda longitudinal de pressão e precisa de um meio para se propagar.",
        quickGo: {
          prompt: "Numa onda sonora no ar, como se movem as partículas do ar?",
          choices: [
            {
              text: "Para a frente e para trás, ao longo da direção de propagação",
              correct: true,
              why: "O som é longitudinal, por isso as partículas oscilam ao longo da linha da onda.",
            },
            {
              text: "Para cima e para baixo, perpendicularmente à direção de propagação",
              correct: false,
              why: "Isso descreve uma onda transversal, não o som no ar.",
            },
            {
              text: "Da fonte até o seu ouvido, percorrendo todo o caminho",
              correct: false,
              why: "As partículas transmitem o empurrão; não percorrem toda a distância.",
            },
            {
              text: "Não se movem nada",
              correct: false,
              why: "As partículas vibram em torno das suas posições de repouso.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "A frequência é a altura, a amplitude é a intensidade",
      paragraphs: [
        "A frequência é o número de vezes que o ar vibra em cada segundo. Medimo-la em hertz, que significa vezes por segundo. Uma frequência alta ouve-se como um som agudo. Uma frequência baixa ouve-se como um som grave. A maioria das pessoas ouve entre cerca de 20 Hz e 20 kHz. O limite superior desce com a idade. O infrassom fica abaixo da faixa audível. O ultrassom fica acima dela. Ambos continuam a ser ondas sonoras e ambos podem ser medidos.",
        "A amplitude é o tamanho da variação de pressão. Uma amplitude maior ouve-se como um som mais forte. A intensidade sonora mede-se em decibéis, numa escala que cresce depressa. Uma pequena subida em decibéis pode significar um grande aumento de energia. Duplicar a amplitude não duplica o valor em decibéis. O meio e a sua temperatura determinam a velocidade do som. No ar à temperatura ambiente, o som viaja a cerca de 340 m/s. O som viaja mais depressa na água e ainda mais depressa no aço.",
      ],
      taught: {
        paragraphs: [
          "A frequência é o número de vezes que o ar vibra em cada segundo. Medimo-la em hertz, que significa vezes por segundo. Uma frequência alta ouve-se como um som agudo. Uma frequência baixa ouve-se como um som grave.",
          "A maioria das pessoas ouve entre cerca de 20 Hz e 20 kHz. O limite superior desce com a idade. O infrassom fica abaixo da faixa audível. O ultrassom fica acima dela. Ambos continuam a ser ondas sonoras e ambos podem ser medidos.",
          "A amplitude é o tamanho da variação de pressão. Uma amplitude maior ouve-se como um som mais forte. A intensidade sonora mede-se em decibéis, numa escala que cresce depressa. Uma pequena subida em decibéis pode significar um grande aumento de energia. Duplicar a amplitude não duplica o valor em decibéis.",
          "O meio e a sua temperatura determinam a velocidade do som. No ar à temperatura ambiente, o som viaja a cerca de 340 m/s. O som viaja mais depressa na água e ainda mais depressa no aço.",
        ],
        keyTerms: [
          "frequência",
          "altura",
          "amplitude",
          "intensidade sonora",
          "decibel",
        ],
        question:
          "Um som fica mais forte, mas mantém a mesma altura. O que mudou?",
        choices: [
          {
            text: "A amplitude aumentou",
            correct: true,
            why: "A intensidade é definida pela amplitude, por isso um som mais forte tem maior amplitude.",
          },
          {
            text: "A frequência aumentou",
            correct: false,
            why: "A frequência define a altura. A altura manteve-se, por isso a frequência não mudou.",
          },
          {
            text: "A velocidade do som aumentou",
            correct: false,
            why: "É o meio que define a velocidade, não a intensidade.",
          },
          {
            text: "O comprimento de onda duplicou",
            correct: false,
            why: "Uma mudança de intensidade é uma mudança de amplitude, não de comprimento de onda.",
          },
        ],
        why: "A intensidade é definida pela amplitude, enquanto a altura é definida pela frequência.",
        rule: "A frequência define a altura, a amplitude define a intensidade e o meio define a velocidade.",
        quickGo: {
          prompt:
            "Uma onda sonora tem frequência 170 Hz e viaja a 340 m/s. Qual é o seu comprimento de onda?",
          choices: [
            {
              text: "2 m",
              correct: true,
              why: "λ = v ÷ f = 340 m/s ÷ 170 Hz = 2 m.",
            },
            {
              text: "170 m",
              correct: false,
              why: "Divida a velocidade pela frequência, em vez de deixar a frequência como resposta.",
            },
            {
              text: "340 m",
              correct: false,
              why: "Isso é a velocidade, não o comprimento de onda.",
            },
            {
              text: "0.5 m",
              correct: false,
              why: "Isso divide a frequência pela velocidade, ao contrário.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "Ecos e ondas estacionárias",
      paragraphs: [
        "Um eco é a reflexão do som numa superfície dura. O som viaja até a parede e volta. Se a viagem de ida e volta demora t segundos, o percurso total é vt metros. A parede está a metade disso, por isso d = vt/2. Uma palma que volta ao fim de 0.6 s percorreu 204 m. A parede está a 102 m. Esquecer o fator dois é o erro habitual. Duplica a resposta e coloca a parede longe demais.",
        "O som reflete-se nas extremidades de um tubo ou de uma corda. As ondas refletidas podem somar-se e formar uma onda estacionária. Uma onda estacionária tem pontos que ficam parados, chamados nós. Também tem pontos que se movem mais, chamados ventres. Um tubo aberto nas duas extremidades cabe meia onda na nota mais baixa. Então o comprimento de onda é o dobro do comprimento do tubo, e f = v/(2L). Um tubo fechado numa extremidade cabe um quarto de onda. Os instrumentos reais não são tubos simples. A sua forma e a extremidade aberta deslocam um pouco a nota.",
      ],
      taught: {
        paragraphs: [
          "Um eco é a reflexão do som numa superfície dura. O som viaja até a parede e volta. Se a viagem de ida e volta demora t segundos, o percurso total é vt metros. A parede está a metade disso, por isso d = vt/2.",
          "Uma palma que volta ao fim de 0.6 s percorreu 204 m. A parede está a 102 m. Esquecer o fator dois é o erro habitual. Duplica a resposta e coloca a parede longe demais.",
          "O som reflete-se nas extremidades de um tubo ou de uma corda. As ondas refletidas podem somar-se e formar uma onda estacionária. Uma onda estacionária tem pontos que ficam parados, chamados nós. Também tem pontos que se movem mais, chamados ventres.",
          "Um tubo aberto nas duas extremidades cabe meia onda na nota mais baixa. Então o comprimento de onda é o dobro do comprimento do tubo, e f = v/(2L). Um tubo fechado numa extremidade cabe um quarto de onda. Os instrumentos reais não são tubos simples. A sua forma e a extremidade aberta deslocam um pouco a nota.",
        ],
        keyTerms: ["eco", "onda estacionária", "nó", "ventre"],
        question:
          "Um eco volta ao fim de 0.4 s. Se o som viaja a 340 m/s, a que distância está o refletor?",
        choices: [
          {
            text: "68 m",
            correct: true,
            why: "d = v t / 2 = 340 × 0.4 / 2 = 68 m.",
          },
          {
            text: "136 m",
            correct: false,
            why: "Essa é a distância de ida e volta. O refletor está a metade disso.",
          },
          {
            text: "340 m",
            correct: false,
            why: "Multiplique a velocidade pelo tempo e divida por dois.",
          },
          {
            text: "34 m",
            correct: false,
            why: "Isso divide por 4 em vez de 2.",
          },
        ],
        why: "O tempo do eco é de ida e volta, por isso a distância de ida é metade do percurso total.",
        rule: "A distância de um eco é d = vt/2, porque o som vai até o refletor e volta.",
        quickGo: {
          prompt:
            "Um som tem frequência 500 Hz e comprimento de onda 0.68 m. Qual é a sua velocidade?",
          choices: [
            {
              text: "340 m/s",
              correct: true,
              why: "v = f λ = 500 Hz × 0.68 m = 340 m/s.",
            },
            {
              text: "500 m/s",
              correct: false,
              why: "Multiplique a frequência pelo comprimento de onda; não deixe a frequência como velocidade.",
            },
            {
              text: "0.68 m/s",
              correct: false,
              why: "Isso é o comprimento de onda, não a velocidade.",
            },
            {
              text: "735 m/s",
              correct: false,
              why: "Divida a frequência pelo comprimento de onda, não multiplique.",
            },
          ],
          why: "",
        },
        formula: {
          notation: "d = vt/2",
          meaning:
            "d é a distância de ida até o eco, em metros, v é a velocidade do som em metros por segundo e t é o tempo de ida e volta em segundos.",
          example:
            "A 340 m/s, com uma viagem de ida e volta de 0.6 s, d = 340 × 0.6 ÷ 2 = 102 m.",
        },
      },
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "d é a distância de ida até o eco, em metros; v é a velocidade do som em metros por segundo; t é o tempo de ida e volta em segundos. A fórmula d = vt/2 diz que a distância é igual à velocidade vezes o tempo total dividido por dois.",
      notation: "d = vt/2",
      caption:
        "A 340 m/s, com uma viagem de ida e volta de 0.6 s, a distância total é 204 m, por isso o refletor está a 102 m.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "v é a velocidade da onda em metros por segundo; f é a frequência em hertz; λ é o comprimento de onda em metros. A equação da onda diz que a velocidade é igual à frequência vezes o comprimento de onda para qualquer onda, incluindo o som.",
      notation: "v = fλ",
      caption:
        "Um som de 170 Hz a 340 m/s tem comprimento de onda 2 m. Duplicar a frequência reduz o comprimento de onda para metade, se a velocidade não mudar.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "v é a velocidade em metros por segundo; f é a frequência em hertz; λ e d são o comprimento de onda e a distância em metros; t e s são o tempo e os segundos; m é metros. A chave mostra as unidades das fórmulas.",
      notation: "v: m/s · f: Hz · λ: m · t: s · d: m",
      caption:
        "Hertz significa por segundo. Multiplicar hertz por metros dá metros por segundo, por isso as unidades da equação da onda batem certo.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Uma palma volta como eco ao fim de 0.6 s. Se o som viaja a 340 m/s, a que distância está a parede?",
      steps: [
        {
          move:
            "Use distância = velocidade × tempo para a viagem de ida e volta: 340 m/s × 0.6 s = 204 m.",
          why: "O som vai até a parede e volta no tempo medido, por isso o percurso total é a velocidade vezes o tempo.",
        },
        {
          move: "Divida a distância total por dois: 204 m / 2 = 102 m.",
          why: "A parede está no ponto de retorno da viagem, por isso a distância de ida é metade do percurso total.",
        },
        {
          move: "A parede está a 102 m.",
          why: "O resultado é uma distância, por isso está em metros. O tempo medido foi o da viagem de ida e volta, não o de ida.",
        },
      ],
      answer: "A parede está a 102 m.",
    },
    {
      id: "w2",
      prompt:
        "Uma onda sonora tem frequência 170 Hz e viaja a 340 m/s. Calcule o seu comprimento de onda.",
      steps: [
        {
          move: "Rearranje v = fλ para λ = v/f.",
          why: "O comprimento de onda é a incógnita. Dividir a velocidade pela frequência isola-o.",
        },
        {
          move: "Substitua λ = 340 m/s / 170 Hz.",
          why: "Hertz é por segundo, por isso metros por segundo divididos por por segundo dão metros.",
        },
        {
          move: "λ = 2 m.",
          why: "O comprimento de onda é a distância entre compressões sucessivas. Uma frequência mais baixa daria um comprimento de onda maior à mesma velocidade.",
        },
      ],
      answer: "O comprimento de onda é 2 m.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "O som pode viajar no vácuo porque é uma onda.",
      whyItFails:
        "O som é uma onda mecânica transportada por interações entre partículas. O vácuo não tem partículas para comprimir, por isso não há meio para levar a perturbação. Ser uma onda não basta; o tipo de onda importa.",
      correction:
        "Pergunte se a onda precisa de um meio. O som e as ondas na água precisam; as ondas eletromagnéticas, como a luz, não.",
      contrast: {
        wrong: "O som é uma onda, por isso viaja no espaço.",
        right:
          "O som precisa de um meio; no vácuo não há nada que leve a vibração.",
      },
    },
    {
      id: "m2",
      belief:
        "O tempo do eco pode ser multiplicado diretamente pela velocidade para dar a distância até a parede.",
      whyItFails:
        "O tempo do eco é o da viagem de ida e volta, por isso o som percorreu o dobro da distância até a parede. Usar o tempo completo dá o dobro da distância correta.",
      correction:
        "Divida por dois a distância de ida e volta ou o tempo antes de multiplicar. Escreva d = vt/2 e mantenha o fator dois visível.",
      contrast: {
        wrong: "340 × 0.6 = 204 m até a parede",
        right: "340 × 0.6 / 2 = 102 m até a parede",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Por que o som não consegue ir de uma campainha até o seu ouvido através do vácuo?",
      hint: "Pense no que a onda sonora precisa para transmitir energia.",
      answer:
        "O som é transportado por vibrações de partículas, e o vácuo não tem partículas para vibrar.",
      feedback: {
        correct:
          "Você ligou a necessidade de um meio ao modelo de partículas.",
        incorrect:
          "O vácuo não tem partículas, por isso não há meio para transportar as compressões e rarefações de uma onda sonora.",
      },
    },
    {
      id: "p2",
      prompt:
        "Um eco volta ao fim de 0.4 s. Se o som viaja a 340 m/s, a que distância está o refletor?",
      hint: "O som faz uma viagem de ida e volta, por isso divida a distância total por dois.",
      answer: "340 × 0.4 / 2 = 68 m.",
      feedback: {
        correct: "Você dividiu por dois a distância de ida e volta.",
        incorrect:
          "O percurso total é 136 m, por isso o refletor está a 68 m. Esquecer de dividir por dois dá o dobro da distância.",
      },
    },
    {
      id: "p3",
      prompt:
        "Um som tem frequência 500 Hz e comprimento de onda 0.68 m. Qual é a sua velocidade?",
      hint: "Rearranje a equação da onda para que a velocidade seja a frequência multiplicada pelo comprimento de onda e substitua os dois valores.",
      answer: "v = 500 Hz × 0.68 m = 340 m/s.",
      feedback: {
        correct: "Você usou v = fλ e manteve as unidades.",
        incorrect:
          "A velocidade é 500 × 0.68 = 340 m/s. Dividir daria um comprimento de onda ou um período, não uma velocidade.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Um eco volta ao fim de 0.8 s. Se o som viaja a 340 m/s, a que distância está a parede? Indique a unidade.",
      modelAnswer: "136 m",
      marking: [
        "Calcula a distância de ida e volta como 340 × 0.8 = 272 m.",
        "Divide por dois e obtém 136 m com a unidade.",
      ],
      check: {
        accepted: ["136 m", "136m"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Um som de 250 Hz viaja a 340 m/s. Qual é o seu comprimento de onda? Indique a unidade.",
      modelAnswer: "1.36 m",
      marking: [
        "Rearranja v = fλ para λ = v/f.",
        "Divide 340 por 250 e obtém 1.36 m com a unidade.",
      ],
      check: {
        accepted: ["1.36 m", "1.36m"],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Uma nota fica mais forte sem mudar de altura. Diga que grandeza da onda aumentou e qual se manteve.\nDiga o que acontece ao comprimento de onda. A velocidade no ar não muda.",
      modelAnswer:
        "A amplitude aumentou, o que torna o som mais forte. A frequência manteve-se, por isso a altura não mudou. Como a velocidade no mesmo ar não muda e v = fλ, o comprimento de onda também não muda.",
      marking: [
        "Identifica a amplitude como a grandeza que aumentou.",
        "Identifica a frequência como inalterada, por isso a altura não muda.",
        "Afirma que o comprimento de onda se mantém quando a frequência e a velocidade não mudam.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explique por que o som não pode viajar no vácuo. Explique como um eco mede uma distância.\nDiga por que o tempo medido tem de ser dividido por dois.",
      modelAnswer:
        "O som é uma onda longitudinal transportada por vibrações de partículas, por isso precisa de um meio; o vácuo não tem partículas. Um eco é uma reflexão, e o tempo medido é o que o som leva a ir até o refletor e a voltar. A distância de ida é, portanto, a velocidade vezes metade do tempo, d = vt/2.",
      marking: [
        "Explica que o som precisa de um meio com partículas.",
        "Descreve o eco como uma onda sonora refletida.",
        "Usa o raciocínio de ida e volta para justificar a divisão do tempo por dois.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Um tubo aberto nas duas extremidades tem 0.5 m de comprimento. A velocidade do som no tubo é 340 m/s. Encontre a frequência fundamental. Explique por que o tubo produz uma nota sem corda. Indique uma suposição.",
      whyItTransfers:
        "A lição usa a medição do eco e a equação da onda. O tubo introduz uma onda estacionária com uma condição de fronteira, por isso o aluno tem de ligar o comprimento de onda ao comprimento do tubo antes de usar v = fλ.",
      answer:
        "Num tubo aberto nas duas extremidades, a nota mais baixa tem um ventre em cada extremidade. Tem um nó no meio. Então o comprimento do tubo é meio comprimento de onda. Assim, λ = 2L = 1.0 m. Depois f = v/λ = 340/1.0 = 340 Hz. A coluna de ar entra em ressonância porque as reflexões nas extremidades abertas reforçam certas frequências. O cálculo supõe que a velocidade é 340 m/s em todo o tubo, que o tubo é uniforme e que as correções de extremidade são desprezáveis.",
      marking: [
        "Relaciona o comprimento de onda fundamental com o dobro do comprimento do tubo.",
        "Usa v = fλ para obter 340 Hz.",
        "Explica a ressonância e indica uma suposição sobre o tubo ou a velocidade.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Por que o som precisa de um meio?",
      answer:
        "É transportado por vibrações de partículas, por isso sem partículas não há nada que leve a perturbação adiante.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "O que determina a frequência de um som?",
      answer:
        "A sua altura; uma frequência mais alta ouve-se como uma nota mais aguda.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Como se calcula a distância a um refletor a partir do tempo de um eco?",
      answer: "Usa-se d = vt/2, porque o som vai e volta.",
      when: "month-later",
    },
  ],
  summary: [
    "Consegue explicar por que o som precisa de um meio?",
    "Consegue distinguir altura de intensidade usando a frequência e a amplitude?",
    "Consegue calcular a distância de um eco com d = vt/2?",
    "Consegue usar v = f λ para encontrar um comprimento de onda ou uma velocidade?",
  ],
  contract: "openmind.lesson/1.0",
  version: "1.0.0",
  declaredStatus: "draft",
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada expressão, tabela e traço também é descrito em palavras, por isso um leitor que não vê o esquema continua a ouvir o que cada parte representa.",
    },
    {
      need: "motor",
      alternative:
        "As respostas são escritas em campos comuns ou escolhidas com botões normais; não é preciso arrastar, desenhar nem fazer movimentos cronometrados com o ponteiro.",
    },
    {
      need: "dyslexia",
      alternative:
        "O trabalho está dividido em linhas curtas com rótulos, e cada termo novo é definido onde aparece pela primeira vez, em vez de num glossário separado.",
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
        "A explicação, os exemplos, a prática, a avaliação, a tarefa de transferência e as perguntas de revisão são originais da OpenMind.",
    },
    {
      sourceId: "curriculum-citation",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Âmbito citado a partir do currículo publicado de Física do GCSE, ondas: som, ecos, frequência e ressonância.",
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

export const PORTUGUESE_TITLE = "Som";
