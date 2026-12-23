import type { AuthoredLesson } from "../../../lesson-contract";

// Portuguese draft of the photosynthesis lesson. The structure, IDs, figures,
// numbers and original accepted answers are unchanged.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "photosynthesis",
  version: "1.0.0",
  subject: "biology",
  curriculum: {
    reference: "Biologia do ensino fundamental e médio, bioenergética: fotossíntese e fatores limitantes",
    level: "Anos finais do ensino fundamental ao ensino médio",
    note: "Escopo citado a partir do conteúdo curricular publicado; nenhum texto de currículo é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Dizer o que a fotossíntese absorve, o que produz e onde acontece. Dizer o que a planta faz com cada produto.",
      evidence:
        "O aluno nomeia dióxido de carbono e água como reagentes, glicose e oxigênio como produtos, situa o processo no cloroplasto e diz que a glicose é usada para crescimento, armazenamento como amido ou respiração, enquanto o oxigênio sai da folha.",
    },
    {
      statement:
        "Ler um gráfico de taxa em função da luz. Dizer qual fator limita a taxa em um ponto.",
      evidence:
        "Na parte íngreme da curva, o aluno nomeia a intensidade da luz como fator limitante; no patamar, diz que outro fator, como a concentração de dióxido de carbono ou a temperatura, passou a limitar, e propõe como testar isso.",
    },
    {
      statement:
        "Explicar por que uma planta tanto produz alimento quanto respira. Dizer por que a troca de gases de uma folha se inverte.",
      evidence:
        "O aluno afirma que a respiração acontece o tempo todo em toda célula viva, enquanto a fotossíntese acontece só na luz; assim, no escuro a folha absorve oxigênio e libera dióxido de carbono, e na luz forte acontece o contrário no líquido.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["enzymes"],
    check: [
      {
        id: "d1",
        question: "O que uma enzima faz e o que acontece com ela quando fica quente demais?",
        answer:
          "Ela catalisa uma reação segurando seu substrato em um sítio ativo. Se ficar quente demais, o sítio ativo muda de forma, então a enzima se desnatura e a velocidade cai.",
        targets: ["enzymes"],
      },
      {
        id: "d2",
        question:
          "Por que a velocidade de uma reação dentro de uma célula para de aumentar quando a enzima está saturada?",
        answer:
          "Todos os sítios ativos estão ocupados, então adicionar mais substrato não pode aumentar a velocidade. Outra coisa além da concentração de substrato passou a ser limitante.",
        targets: ["enzymes"],
      },
    ],
  },

  introduction: {
    hook:
      "Uma batata fica em um armário escuro por um mês. Ela produz um broto pálido e fino. A mesma batata em uma janela ensolarada produz um broto curto e verde. A batata tinha a mesma energia armazenada nos dois lugares. No armário, ela não tinha luz.",
    why:
      "A fotossíntese transforma energia luminosa em energia química na glicose. Tudo o que uma planta constrói começa ali. Toda cadeia alimentar também começa ali. Mas uma planta não é um painel solar que funciona só na luz. Ela também respira, o tempo todo, em todas as células. O equilíbrio entre essas duas velocidades explica a troca de gases da folha. Ela absorve um gás de dia e o outro à noite.",
  },

  explanation: [
    {
      heading: "A reação, e onde ela acontece",
      paragraphs: [
        "A fotossíntese absorve dióxido de carbono e água. Usa energia da luz. Constrói glicose e libera oxigênio. A equação em palavras diz tudo isso em uma linha. Dióxido de carbono mais água formam glicose mais oxigênio. A equação balanceada usa seis de cada. Seis moléculas de dióxido de carbono mais seis moléculas de água formam uma molécula de glicose e seis moléculas de oxigênio. A reação acontece dentro dos cloroplastos. Um cloroplasto contém clorofila. A clorofila é o pigmento verde que absorve luz. Uma célula de raiz não tem cloroplastos. Então uma raiz não pode produzir seu próprio açúcar. As raízes dependem das folhas acima delas.",
        "A glicose não é apenas combustível. Parte da glicose é usada imediatamente na respiração. Parte é transformada em amido e armazenada. O amido é como uma planta guarda açúcar para a noite. Parte vira celulose para as paredes celulares. Parte se une ao nitrogênio para formar aminoácidos. O oxigênio sai da planta como gás. O oxigênio vem da quebra da água. Não vem do dióxido de carbono. Esse detalhe aparece em muitas provas. O oxigênio sai da folha por difusão. A concentração dentro da folha é maior que fora. A difusão leva o oxigênio a favor desse gradiente.",
      ],
    },
    {
      heading: "O fator mais lento define a velocidade",
      paragraphs: [
        "Mais luz geralmente aumenta a velocidade da fotossíntese. O aumento não continua para sempre. Em um gráfico de velocidade em função da intensidade da luz, a linha sobe. A parte que sobe significa que a luz está limitando. A luz está em menor oferta, então mais luz acrescenta mais fotossíntese. Depois a linha fica plana. No trecho plano, a luz não limita mais. A concentração de dióxido de carbono ou a temperatura assumiu o limite. O fator em menor oferta é o limitante. Só esse fator pode aumentar a velocidade agora. As enzimas mostram o mesmo padrão de saturação.",
        "O dióxido de carbono funciona quase como a luz. Aumente a concentração de dióxido de carbono e a velocidade sobe. Depois a linha se nivela de novo. Uma estufa acrescenta dióxido de carbono exatamente por isso. A temperatura se comporta de outro jeito. O calor acelera as reações enzimáticas dentro do cloroplasto. Por um tempo a velocidade sobe com a temperatura. Depois de um ponto ótimo, as enzimas se desnaturam. Sua forma é destruída e elas param de funcionar. A velocidade então cai bruscamente, e a luz não consegue salvar. Uma planta quente demais tem um problema maior que pouca luz.",
      ],
    },
    {
      heading: "As plantas também respiram, o tempo todo",
      paragraphs: [
        "A respiração libera energia da glicose. Acontece em toda célula viva. Acontece no escuro e na luz. A fotossíntese precisa de clorofila e luz. Então uma folha na luz do dia realiza os dois processos ao mesmo tempo. À noite a folha só respira. Os dois processos usam os mesmos dois gases, em direções opostas. A direção da troca de gases resulta dessas duas velocidades. No escuro, o oxigênio entra e o dióxido de carbono sai. Na luz forte, a fotossíntese geralmente é mais rápida. Então o dióxido de carbono entra e o oxigênio sai. No ponto de compensação, as duas velocidades são iguais. Não há troca líquida de gás.",
      ],
    },
    {
      heading: "Teste a afirmação, não apenas a declare",
      paragraphs: [
        "A elódea na água libera bolhas de oxigênio. Afaste a lâmpada e menos bolhas aparecem. Faça um gráfico da velocidade em função da distância e a curva cai. As bolhas são só uma medida indireta da velocidade. Elas contam um produto da fotossíntese. Essa contagem só significa algo se nada mais mudar. Temperatura, dióxido de carbono e saúde da planta devem permanecer constantes. Repita cada contagem e deixe a planta descansar entre as leituras. Uma afirmação sobre um fator limitante é uma afirmação sobre um teste justo. Mude um fator, mantenha os outros e descubra onde a velocidade para de responder. Sem esse controle, uma mudança de velocidade pode ter a causa errada. Essa é a fraqueza mais comum em respostas de prova.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "biology.process",
      body:
        "C representa carbono; H representa hidrogênio; O representa oxigênio, sem unidade. A equação mostra que 6 CO₂ e 6 H₂O, com luz e clorofila, formam C₆H₁₂O₆ e 6 O₂.",
      notation: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
      caption:
        "A energia luminosa movimenta a seta. Tire a luz e o processo para. Todos os reagentes continuam ali.",
    },
    {
      id: "r2",
      kind: "biology.structure-function",
      body:
        "As células do mesofilo paliçádico ficam no topo da folha e estão cheias de cloroplastos. O diagrama mostra que essa posição capta a maior parte da luz primeiro.",
      notation: "mesofilo paliçádico: rico em cloroplastos, camada superior",
      caption:
        "A estrutura serve à função. Cloroplastos na parte de baixo captariam muito menos luz. Construir a folha custaria o mesmo.",
    },
    {
      id: "r3",
      kind: "biology.structure-function",
      body:
        "Os estômatos ficam na face inferior da folha, e os espaços de ar do mesofilo dão aos gases um caminho curto e úmido. O diagrama mostra que essa estrutura mantém o gradiente e a difusão rápida.",
      notation: "estômato + espaço de ar: caminho curto de difusão, grande área de superfície",
      caption:
        "A difusão precisa de um gradiente e de um caminho curto. A estrutura da folha oferece os dois. Uma folha grossa e seca faria fotossíntese mal, mesmo sob sol forte.",
    },
    {
      id: "r4",
      kind: "biology.experiment",
      body:
        "A elódea fica a 10, 20, 30 e 40 cm de uma lâmpada, e conta-se o oxigênio por minuto em cada distância, controlando temperatura e dióxido de carbono. O esquema mostra que a distância é a variável alterada.",
      notation: "distância 10, 20, 30, 40 cm · bolhas por minuto registradas · outros fatores controlados",
      caption:
        "A contagem de bolhas representa a velocidade. As variáveis controladas são o que permite atribuir a causa à distância. Sem elas, o calor ou o dióxido de carbono poderiam ser a causa.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Um estudante mede a velocidade da fotossíntese de uma elódea. A intensidade da luz aumenta. A velocidade sobe e depois fica constante. Explique o que acontece em cada parte do gráfico. Diga como o estudante poderia testar a explicação.",
      steps: [
        {
          move:
            "Na parte que sobe, nomeie a luz como fator limitante. Mais luz dá mais velocidade.",
          why:
            "Um fator é limitante quando mudá-lo muda a velocidade. A subida é evidência direta. A luz está em menor oferta nesses pontos.",
        },
        {
          move:
            "No patamar, a luz não limita mais. Outro fator assumiu. O dióxido de carbono ou a temperatura é o provável.",
          why:
            "A velocidade parou de responder à mudança que você fez. Isso só acontece quando outro fator se tornou o gargalo.",
        },
        {
          move:
            "Teste. Repita o experimento com mais dióxido de carbono. Mantenha a luz, a temperatura e a planta iguais. Veja se o patamar sobe.",
          why:
            "A afirmação é que o dióxido de carbono agora limita a velocidade. Um teste justo muda só esse fator. Se o patamar subir, a afirmação se sustenta. Se não subir, a temperatura é a melhor resposta.",
        },
      ],
      answer:
        "A luz limita o trecho que sobe. O dióxido de carbono ou a temperatura limita o patamar. Aumente o dióxido de carbono e mantenha todo o resto. Se ele for o fator limitante, o patamar sobe.",
    },
    {
      id: "w2",
      prompt:
        "Uma folha está selada em uma câmara transparente. Na luz forte, a concentração de dióxido de carbono na câmara cai; no escuro, sobe. Explique as duas observações usando os dois processos que acontecem na folha.",
      steps: [
        {
          move:
            "A fotossíntese absorve dióxido de carbono. A respiração libera dióxido de carbono. Os dois acontecem na folha.",
          why:
            "Um processo sozinho não explica a observação. Os dois estão sempre ali. A luz muda a velocidade da fotossíntese.",
        },
        {
          move:
            "Na luz forte, a fotossíntese é mais rápida que a respiração. O efeito líquido é o dióxido de carbono entrando.",
          why:
            "A troca líquida é a diferença entre duas velocidades. Não é um interruptor. A fotossíntese usa dióxido de carbono mais rápido do que a respiração o produz.",
        },
        {
          move:
            "No escuro, a fotossíntese parou. A respiração continua. O efeito líquido é o dióxido de carbono saindo.",
          why:
            "A respiração não precisa de luz. Com a fotossíntese em zero, só a respiração movimenta o dióxido de carbono. Ela o libera.",
        },
      ],
      answer:
        "Na luz, a fotossíntese supera a respiração. A folha absorve dióxido de carbono. No escuro, a fotossíntese para e a respiração continua. A folha libera dióxido de carbono.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "As plantas fazem fotossíntese em vez de respirar, então só absorvem dióxido de carbono.",
      whyItFails:
        "A respiração acontece em toda célula viva, o tempo todo. Isso inclui as plantas, e inclui a luz do dia. A respiração é uma série controlada de reações, em etapas. A fotossíntese é um processo extra. Ela não substitui a respiração. Sem respiração, uma planta não poderia liberar a energia da glicose que acabou de produzir.",
      correction:
        "Os dois acontecem de dia. Só a respiração acontece à noite. O que você mede é o líquido das duas velocidades. É por isso que a direção pode se inverter.",
      contrast: {
        wrong: "plantas absorvem dióxido de carbono e liberam oxigênio, ponto final",
        right: "plantas respiram sempre e fazem fotossíntese na luz; a troca líquida de gases depende de qual velocidade é maior",
      },
    },
    {
      id: "m2",
      belief: "A parte plana de um gráfico de intensidade luminosa significa que a fotossíntese parou.",
      whyItFails:
        "Um patamar é uma velocidade que parou de subir. Não é uma velocidade zero. A fotossíntese continua no patamar. Muitas vezes é mais rápida ali do que em qualquer ponto anterior. O que parou foi a resposta à luz.",
      correction:
        "Leia o patamar como uma mudança de fator limitante. Outra coisa define a velocidade agora. Mais luz não vai ajudar.",
      contrast: {
        wrong: "a velocidade é zero, então a fotossíntese parou",
        right: "a velocidade é constante e alta, então outro fator se tornou limitante",
      },
    },
    {
      id: "m3",
      belief: "Uma planta obtém seu alimento do solo.",
      whyItFails:
        "O solo dá água e minerais. Não dá energia. A maior parte da massa de uma árvore vem do dióxido de carbono do ar. A fotossíntese fixa esse carbono em glicose. Uma planta com água, ar e luz consegue crescer. Uma planta em solo sem luz não consegue.",
      correction:
        "Separe matérias-primas de energia. As raízes absorvem água e minerais. A luz e o ar dão a energia e o carbono. A glicose é o alimento da planta, e a planta o produz.",
      contrast: {
        wrong: "a planta come nutrientes do solo",
        right: "a planta produz glicose com dióxido de carbono e água usando luz, e absorve minerais do solo",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Uma estufa está quente e bem iluminada, mas as plantas ainda crescem devagar. Sugira uma mudança que poderia aumentar a velocidade da fotossíntese. Explique seu raciocínio.",
      hint: "Quente e bem iluminada significa que dois fatores já estão fornecidos. Qual reagente não foi mencionado?",
      answer:
        "Aumentar a concentração de dióxido de carbono, por exemplo com um queimador de parafina ou um sistema de enriquecimento com CO₂, porque luz e temperatura já estão adequadas, então o dióxido de carbono é o provável fator limitante.",
      feedback: {
        correct:
          "Você identificou o fator que não tinha sido fornecido e usou a ideia de fator limitante para justificar a mudança.",
        incorrect:
          "Adicionar mais luz ou calor não vai ajudar se eles já estão adequados. Procure o reagente ou a condição que o enunciado não mencionou.",
      },
    },
    {
      id: "p2",
      prompt:
        "As duas folhas têm o mesmo tamanho. Uma folha variegada tem bordas brancas. Explique por que ela faz menos fotossíntese que uma folha toda verde.",
      hint: "O que a parte branca não tem, e para que serve essa substância?",
      answer:
        "As áreas brancas não contêm clorofila, então não conseguem absorver energia luminosa nem realizar fotossíntese, deixando uma área efetiva menor para o mesmo tamanho de folha.",
      feedback: {
        correct:
          "Você ligou o pigmento ausente à função ausente, que é o raciocínio de estrutura para função que este tema exige.",
        incorrect:
          "A folha não está com falta de água ou dióxido de carbono. Verifique o que a região branca não contém.",
      },
    },
    {
      id: "p3",
      prompt:
        "Descobre-se que uma folha na luz forte tem concentração de oxigênio maior dentro do que fora. Explique por que o oxigênio sai da folha.",
      hint: "A difusão move partículas de onde há mais para onde há menos.",
      answer:
        "A fotossíntese está produzindo oxigênio mais rápido do que a respiração o usa, então a concentração dentro da folha é maior que fora e o oxigênio se difunde para fora a favor do gradiente.",
      feedback: {
        correct:
          "Você combinou as duas velocidades com a direção da difusão, que é a explicação completa.",
        incorrect:
          "A folha não está empurrando o oxigênio para fora. Nomeie o processo que o move e o gradiente que o impulsiona.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt: "Explique por que a troca líquida de gases de uma folha muda entre o dia e a noite.",
      modelAnswer:
        "A respiração acontece continuamente em todas as células vivas e libera dióxido de carbono enquanto absorve oxigênio. A fotossíntese acontece só na luz e absorve dióxido de carbono enquanto libera oxigênio. Durante o dia a fotossíntese geralmente é mais rápida que a respiração, então a troca líquida é absorção de dióxido de carbono e liberação de oxigênio. À noite a fotossíntese para enquanto a respiração continua, então a troca líquida se inverte.",
      marking: [
        "Afirma que a respiração acontece o tempo todo e a fotossíntese só na luz.",
        "Afirma corretamente as direções dos gases em cada processo.",
        "Explica a troca líquida como a diferença entre duas velocidades, não como um interruptor entre processos.",
        "Aplica o raciocínio aos casos do dia e da noite.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Um estudante afirma que uma planta colocada em um recipiente selado e iluminado vai parar de fazer fotossíntese porque usa todo o dióxido de carbono. Explique o que realmente acontece. Diga por que a afirmação está só em parte certa.",
      modelAnswer:
        "A fotossíntese vai desacelerar conforme a concentração de dióxido de carbono cai, porque o dióxido de carbono se torna o fator limitante. A planta também respira e libera dióxido de carbono, então uma pequena concentração permanece no recipiente selado. A fotossíntese então continua na mesma velocidade que a respiração, que é o ponto de compensação, e não há troca líquida de dióxido de carbono nem de oxigênio. A afirmação está certa ao dizer que o dióxido de carbono se torna limitante, mas errada ao dizer que a fotossíntese para completamente.",
      marking: [
        "Identifica o dióxido de carbono como o fator que se torna limitante.",
        "Afirma que a respiração continua e libera dióxido de carbono.",
        "Conclui que a velocidade cai para um valor baixo em vez de parar de repente.",
      ],
    },
    {
      id: "a3",
      kind: "gap-fill",
      prompt:
        "Complete o resumo da fotossíntese. Cada lacuna vale como uma resposta inteira, e o banco de palavras tem mais palavras que lacunas.",
      modelAnswer:
        "O dióxido de carbono entra pelos estômatos e a água chega pelo xilema. No cloroplasto, a clorofila absorve energia luminosa. Os produtos são a glicose, que a planta usa para respirar ou armazena como amido, e o oxigênio, que sai da folha por difusão.",
      marking: [
        "Nomeia o dióxido de carbono como o gás absorvido.",
        "Nomeia a água como o outro reagente.",
        "Nomeia o cloroplasto como a organela.",
        "Nomeia a glicose como o produto carboidrato.",
        "Nomeia o oxigênio como o gás liberado.",
      ],
      gaps: {
        template:
          "A fotossíntese absorve [[g1]] do ar e [[g2]] do solo. Ela acontece no [[g3]], onde a clorofila absorve luz. A planta produz [[g4]] e libera [[g5]].",
        wordBank: ["dióxido de carbono", "água", "cloroplasto", "glicose", "oxigênio", "nitrogênio", "mitocôndria"],
        gaps: [
          { id: "g1", label: "Gás absorvido do ar", accepted: ["carbon dioxide", "CO2", "carbon dioxide gas", "dióxido de carbono", "CO2", "gás carbônico"] },
          { id: "g2", label: "Reagente absorvido do solo", accepted: ["water", "H2O", "água", "H2O"] },
          { id: "g3", label: "Organela onde acontece a fotossíntese", accepted: ["chloroplast", "chloroplasts", "cloroplasto", "cloroplastos"] },
          { id: "g4", label: "Produto carboidrato", accepted: ["glucose", "sugar", "glicose", "açúcar"] },
          { id: "g5", label: "Gás liberado", accepted: ["oxygen", "O2", "oxygen gas", "oxigênio", "O2", "gás oxigênio"] },
        ],
      },
    },
    {
      id: "a4",
      kind: "matching",
      prompt:
        "Associe cada estrutura ou substância ao trabalho que ela faz na fotossíntese.",
      modelAnswer:
        "A clorofila absorve energia luminosa; os estômatos deixam o dióxido de carbono entrar; o cloroplasto é a organela que contém clorofila; o xilema transporta água até a folha; e a glicose é o produto carboidrato usado na respiração ou armazenado como amido.",
      marking: [
        "Associa a clorofila à absorção de luz.",
        "Associa os estômatos à troca de gases.",
        "Associa o cloroplasto ao local da fotossíntese.",
        "Associa o xilema ao transporte de água.",
        "Associa a glicose ao produto carboidrato.",
      ],
      matching: {
        leftHeading: "Estrutura ou substância",
        rightHeading: "Trabalho na fotossíntese",
        left: [
          { id: "m1", text: "Clorofila" },
          { id: "m2", text: "Estômatos" },
          { id: "m3", text: "Cloroplasto" },
          { id: "m4", text: "Xilema" },
          { id: "m5", text: "Glicose" },
        ],
        right: [
          { id: "r1", text: "Absorve energia luminosa" },
          { id: "r2", text: "Deixa o dióxido de carbono entrar na folha" },
          { id: "r3", text: "A organela onde acontece a fotossíntese" },
          { id: "r4", text: "Transporta água até a folha" },
          { id: "r5", text: "O produto carboidrato usado na respiração ou armazenado como amido" },
        ],
        pairs: { m1: "r1", m2: "r2", m3: "r3", m4: "r4", m5: "r5" },
      },
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "Um gráfico de velocidade em função da intensidade luminosa sobe muito com pouca luz e depois fica plano em 12 mm³ de oxigênio por minuto acima de 20 unidades arbitrárias de luz. Diga qual fator limita a velocidade acima de 20 unidades. Explique por que mais luz não a aumenta.",
      modelAnswer:
        "Acima de 20 unidades, a luz não é mais o fator limitante; o patamar é definido por outro fator, como a concentração de dióxido de carbono ou a temperatura. As reações de captura de luz já fornecem o máximo que as reações que usam seus produtos conseguem acompanhar, então luz extra não pode aumentar a velocidade total. O gráfico é lido observando o trecho plano: a variável do eixo horizontal deixou de ser o gargalo.",
      marking: [
        "Lê o patamar como a luz deixando de limitar a velocidade.",
        "Nomeia outro fator limitante, como a concentração de dióxido de carbono ou a temperatura.",
        "Explica que o outro fator está saturado ou em pouca oferta, então mais luz não pode aumentar a velocidade.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Um lago ficou turvo por causa do crescimento de algas perto da superfície. Plantas que vivem no fundo do lago, vários metros abaixo, estão morrendo. Use fatores limitantes para explicar por que as plantas morrem. Sugira por que adicionar nutrientes pode piorar.",
      whyItTransfers:
        "O cenário é um ecossistema e não uma folha, e a cadeia causal passa pela penetração da luz, pela fotossíntese no fundo do lago e pela competição na superfície. O aluno precisa aplicar o mesmo raciocínio de fatores limitantes sem um gráfico ou diagrama identificado.",
      answer:
        "As algas absorvem luz perto da superfície, então menos luz chega ao fundo e a luz se torna o fator limitante para as plantas submersas, que fazem fotossíntese devagar demais para sobreviver. Adicionar nutrientes alimenta mais as algas, deixando a água mais turva e reduzindo ainda mais a penetração de luz.",
      marking: [
        "Identifica a luz como o fator limitante para as plantas submersas.",
        "Liga a luz reduzida a uma velocidade menor de fotossíntese e à morte das plantas.",
        "Explica que nutrientes extras aumentam o crescimento das algas e reduzem ainda mais a penetração de luz.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Nomeie os reagentes e produtos da fotossíntese e a organela onde ela acontece.",
      answer:
        "Reagentes: dióxido de carbono e água; produtos: glicose e oxigênio; no cloroplasto.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Por que aumentar a temperatura de uma planta que faz fotossíntese aumenta a velocidade até certo ponto e depois a diminui bruscamente?",
      answer:
        "Condições mais quentes aumentam a velocidade das reações controladas por enzimas até um ótimo; acima disso as enzimas se desnaturam e a velocidade cai.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Uma planta fica no escuro por dois dias. Explique por que suas folhas continuam produzindo dióxido de carbono.",
      answer:
        "A respiração continua em todas as células vivas, independentemente da luz, liberando dióxido de carbono, enquanto a fotossíntese parou.",
      when: "month-later",
    },
  ],

  summary: [
    "A fotossíntese usa energia luminosa. Produz glicose a partir de dióxido de carbono e água no cloroplasto.",
    "O fator mais lento define a velocidade. Um patamar significa que outro fator está limitando.",
    "As plantas respiram o tempo todo. A troca de gases é o líquido de duas velocidades.",
    "A estrutura serve à função. Cloroplastos, estômatos e espaços de ar tornam o processo eficiente.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "O diagrama do processo é descrito como uma lista ordenada de etapas, com o agente de cada etapa nomeado, e o gráfico é dado como uma tabela de valores ao lado de sua descrição.",
    },
    {
      need: "colour-vision",
      alternative:
        "Os casos de luz e escuro no gráfico são distinguidos por estilo de linha e rótulos, não apenas por cor.",
    },
    {
      need: "dyslexia",
      alternative:
        "Os dois processos são organizados em uma comparação de duas colunas, para que os casos de dia e noite sejam lidos lado a lado em vez de extraídos do texto corrido.",
    },
    {
      need: "low-vision",
      alternative:
        "Todos os diagramas podem ser ampliados, e cada rótulo está disponível como texto no mesmo tamanho do corpo do texto.",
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
        "Todas as explicações, exemplos, exercícios e avaliações desta lição são originais da OpenMind.",
    },
    {
      sourceId: "gcse-biology-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Escopo citado a partir do conteúdo curricular publicado de biologia do GCSE sobre bioenergética.",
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
