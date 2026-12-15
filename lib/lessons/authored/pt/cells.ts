import type { AuthoredLesson } from "../../../lesson-contract";

// Portuguese draft of the cell biology lesson. The structure, IDs, figures,
// numbers and original accepted answers are unchanged.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "cells",
  version: "1.0.0",
  subject: "biology",
  curriculum: {
    reference: "Biologia do ensino fundamental e médio, biologia celular: estrutura da célula, células especializadas e área de superfície",
    level: "Anos finais do ensino fundamental ao ensino médio",
    note: "Escopo citado a partir do conteúdo curricular publicado; nenhum texto de currículo é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Nomear as estruturas que as células animais compartilham. Dizer o que cada uma faz pela célula. Não apenas dar o nome.",
      evidence:
        "O aluno descreve a membrana como a fronteira que controla o que entra e sai, o citoplasma como o lugar onde as reações acontecem, o núcleo como o depósito do material genético e as mitocôndrias como o lugar onde a energia é liberada da glicose.",
    },
    {
      statement:
        "Explicar como a forma de uma célula especializada a ajuda a fazer um trabalho.",
      evidence:
        "Para uma célula com pelo absorvente, o aluno liga a longa extensão a uma área de superfície maior e, portanto, a uma velocidade maior de absorção de água e íons minerais.",
    },
    {
      statement:
        "Explicar por que a maioria das células é pequena. Usar a relação entre área de superfície e volume.",
      evidence:
        "O aluno afirma que, quando uma célula cresce, seu volume aumenta mais rápido que sua área de superfície, então a membrana deixa de fornecer oxigênio suficiente e de remover resíduos suficientes para a célula inteira.",
    },
  ],

  priorKnowledge: {
    conceptIds: [],
    check: [
      {
        id: "d1",
        question: "Qual é a menor unidade da qual um ser vivo é feito?",
        answer:
          "A célula. Alguns seres vivos são uma única célula. Todo ser vivo maior é formado por muitas células que trabalham juntas.",
        targets: ["cells"],
      },
      {
        id: "d2",
        question:
          "Uma casa tem paredes, quartos e um sistema de aquecimento. Qual parte da célula é como a parede? Qual parte é como o sistema de aquecimento?",
        answer:
          "A membrana plasmática é como a parede. Ela separa o interior do exterior. As mitocôndrias são como o sistema de aquecimento. Elas liberam energia.",
        targets: ["cells"],
      },
    ],
  },

  introduction: {
    hook:
      "Raspe a superfície da sua pele. O corte se fecha em alguns dias. Nada é acrescentado de fora. As células na borda do corte se dividem e preenchem o espaço. Uma célula consegue fazer isso porque é uma oficina que pode copiar a si mesma. Um corte no caule de uma planta cicatriza do mesmo jeito. Também uma arranhadura na escama de um peixe e um ferimento em uma folha.",
    why:
      "A célula é a menor unidade capaz de realizar todos os processos da vida. Ela absorve material. Libera energia. Constrói moléculas. Copia suas próprias instruções. Quase toda pergunta em biologia pergunta o que uma célula está fazendo. É por isso que as partes dentro dela importam. Uma lista de nomes não é uma explicação. Cada parte existe por causa de um trabalho. A forma de uma célula é evidência do trabalho que ela faz.",
  },

  explanation: [
    {
      heading: "Uma célula é uma fronteira em torno de uma oficina química",
      paragraphs: [
        "Toda célula está envolta por uma membrana. Uma membrana é uma camada fina. Ela separa o interior do exterior. Também controla o que passa. Esse controle é a parte importante. Uma parede simples não deixaria nada entrar nem sair. A célula não conseguiria absorver glicose ou oxigênio. Não conseguiria remover os resíduos que produz. Dentro da membrana está o citoplasma. É uma solução aquosa. A maior parte das reações da célula acontece ali. O citoplasma também contém o material genético. Esse material carrega as instruções para construir e operar a célula. Cada parte dentro de uma célula com seu próprio trabalho é chamada de organela (em Portugal e na África lusófona, organelo).",
        "As células animais guardam seu material genético dentro de um núcleo. Também contêm mitocôndrias. Esses são os lugares onde a energia é liberada da glicose. Essa liberação acontece durante a respiração celular. As células vegetais têm as mesmas partes básicas. Elas acrescentam mais três. Cada acréscimo responde a um problema que uma planta tem. Um animal não tem esse problema. Uma planta não pode se mover para encontrar luz ou água. Não pode usar um esqueleto para ficar em pé.",
      ],
    },
    {
      heading: "As células vegetais acrescentam três estruturas, cada uma por um motivo",
      paragraphs: [
        "Uma célula vegetal tem uma parede celular fora da membrana. A parede é feita de celulose. A celulose é um material resistente. Essa resistência permite que a planta fique em pé sem ossos. A membrana continua ali, dentro da parede. Ela continua controlando o que entra. Então uma célula vegetal não é simplesmente uma caixa. Quando uma célula vegetal absorve água, o vacúolo aumenta. Ele empurra a membrana contra a parede. Essa pressão mantém um caule mole firme em vez de murcho.",
        "Os cloroplastos contêm clorofila. A clorofila é um pigmento verde. Ela absorve luz. A planta então produz glicose a partir de dióxido de carbono e água. Uma célula de raiz não tem cloroplastos. Nenhuma luz chega a ela debaixo da terra. É por isso que a planta depende de suas folhas para obter açúcar. O vacúolo permanente armazena água e substâncias dissolvidas. Ele fica na célula, ao contrário de uma pequena gota temporária. Cada uma dessas estruturas é evidência da maneira como uma planta vive.",
      ],
    },
    {
      heading: "Especialização é uma forma fazendo um trabalho",
      paragraphs: [
        "A maioria das células de um organismo grande é especializada. Isso significa que sua forma e suas partes servem a uma tarefa. Uma hemácia tem uma concavidade em cada lado. Essa forma é chamada de bicôncava. Ela dá à célula uma grande superfície para seu volume. Assim a célula pode absorver e liberar oxigênio rapidamente. A célula também perde seu núcleo quando amadurece. Isso deixa mais espaço para a hemoglobina. A hemoglobina é o pigmento que transporta oxigênio. Sem núcleo, a célula não pode se dividir nem se reparar. Ela vive cerca de quatro meses.",
        "Uma célula com pelo absorvente tem uma extensão longa e fina para dentro do solo. A extensão aumenta a área de superfície da célula. Água e íons minerais podem então atravessar a membrana mais rápido. Um espermatozoide tem uma cauda para se mover. Também tem muitas mitocôndrias. Essas mitocôndrias liberam a energia que o movimento precisa. Uma célula nervosa é longa. Uma célula pode levar um sinal por uma longa distância. Em todos os casos, a forma não é decoração. É a forma física do trabalho. Íons minerais também podem ser absorvidos por transporte ativo. Transporte ativo é o movimento que usa energia, não difusão. Ele pode empurrar uma substância contra um gradiente. Um gradiente é uma diferença de concentração.",
      ],
    },
    {
      heading: "Por que as células ficam pequenas",
      paragraphs: [
        "Quando uma célula cresce, seu volume aumenta muito mais rápido que sua área de superfície. O volume cresce com o cubo de um comprimento. A área cresce com o quadrado de um comprimento. Uma célula que dobra de largura tem oito vezes o volume. Tem apenas quatro vezes a membrana. Oxigênio e glicose entram pela membrana. Os resíduos saem pelo mesmo caminho. Uma célula grande não consegue abastecer seu interior rápido o suficiente. Uma membrana melhor não resolveria isso.",
        "Então um organismo grande é formado por muitas células pequenas. Algumas células enormes não funcionariam. Células que precisam de troca rápida têm formas que acrescentam superfície. Elas são achatadas, alongadas ou dobradas. Uma célula com pelo absorvente é pequena, mas tem uma longa extensão. Ela ganha superfície sem ganhar muito volume. O revestimento do intestino delgado funciona do mesmo jeito. Ele tem projeções em forma de dedo em vez de um tubo liso.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "biology.structure-function",
      body:
        "Uma célula animal tem uma membrana que controla o que entra e sai. O citoplasma é onde as reações acontecem. O núcleo guarda as instruções genéticas. As mitocôndrias liberam energia da glicose. Os ribossomos montam proteínas. Cada parte tem um trabalho, não apenas um nome, para que a lista faça sentido.",
      notation: "membrana · citoplasma · núcleo · mitocôndrias · ribossomos",
      caption:
        "A membrana é a fronteira. Não é a parede de um quarto, porque ela escolhe o que atravessa. Uma célula que perdesse esse controle se encheria com o que está ao redor. Também perderia as substâncias de que precisa.",
    },
    {
      id: "r2",
      kind: "biology.process",
      body:
        "O oxigênio entra na célula porque sua concentração fora é maior que dentro. Então ele se difunde a favor desse gradiente. O dióxido de carbono sai pelo mesmo motivo, ao contrário. A respiração o produz mais rápido do que ele é usado.",
      notation: "oxigênio: alto fora → baixo dentro · dióxido de carbono: alto dentro → baixo fora",
      caption:
        "A difusão precisa de uma diferença de concentração. Também precisa de um caminho curto. Uma célula achatada mantém os dois. É por isso que a forma de uma hemácia faz parte de sua função. Não é um acidente do desenho.",
    },
    {
      id: "r3",
      kind: "biology.structure-function",
      body:
        "Uma célula com pelo absorvente é longa e fina. Essa forma dá uma grande área de superfície em contato com o solo. Essa grande área permite que água e íons minerais atravessem mais rápido. Uma célula curta e redonda do mesmo volume não conseguiria isso.",
      notation: "longa extensão → grande área de superfície → absorção mais rápida",
      caption:
        "A extensão acrescenta pouco ao volume da célula. Então quase todo o ganho está na superfície. Um radiador faz a mesma troca. É construído com aletas pelo mesmo motivo.",
    },
    {
      id: "r4",
      kind: "biology.structure-function",
      body:
        "Uma célula vegetal tem uma parede de celulose fora de sua membrana. A parede é resistente à tração. Essa resistência permite que a célula mantenha sua forma. Também permite que a planta fique em pé sem esqueleto. O vacúolo pressiona a membrana contra a parede, então o tecido continua firme.",
      notation: "parede celular: celulose · vacúolo: armazenamento de água e turgescência",
      caption:
        "Uma planta que perdeu água murcha. Seus vacúolos encolheram. A membrana não está mais pressionada contra a parede. A parede continua ali. É por isso que a planta não desaba por completo.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Uma célula com pelo absorvente tem uma extensão longa e fina para dentro do solo. Explique como essa forma ajuda a planta a absorver água e íons minerais.",
      steps: [
        {
          move:
            "Diga primeiro o trabalho da célula. Ela absorve água e íons minerais do solo.",
          why:
            "A forma não significa nada sem o trabalho. Sem o trabalho, a extensão é só uma característica para memorizar.",
        },
        {
          move:
            "Ligue a extensão à área de superfície. A forma longa e fina dá uma grande superfície de membrana em contato com o solo.",
          why:
            "A absorção acontece através da membrana. Então a velocidade depende de quanta membrana está exposta. Uma extensão mais longa expõe mais membrana para quase o mesmo volume.",
        },
        {
          move:
            "Ligue a área de superfície à velocidade. Mais superfície significa mais água e íons atravessando a cada segundo.",
          why:
            "A difusão e o transporte ativo dependem da área disponível. A forma não muda o solo nem a necessidade da planta. Muda a velocidade com que o material atravessa.",
        },
      ],
      answer:
        "A longa extensão dá à célula uma grande área de superfície em contato com o solo. Então água e íons minerais podem atravessar a membrana mais rápido. Uma célula curta e redonda não conseguiria fazer isso.",
    },
    {
      id: "w2",
      prompt:
        "Uma hemácia não tem núcleo. Um estudante diz que isso significa que ela não pode ser uma célula viva. Avalie a afirmação do estudante.",
      steps: [
        {
          move:
            "Diga o que o núcleo normalmente faz. Ele guarda as instruções genéticas e controla a célula.",
          why:
            "A afirmação depende de para que serve o núcleo. Uma célula sem ele perdeu algo importante. Então a afirmação não é tola.",
        },
        {
          move:
            "Explique o que a célula ganha. Ela tem mais espaço para hemoglobina, então cada célula carrega mais oxigênio.",
          why:
            "A perda é uma troca, não uma falha. Uma célula cheia de hemoglobina carrega mais oxigênio por célula. Esse é o trabalho para o qual a célula existe.",
        },
        {
          move:
            "Conclua que ela continua sendo uma célula viva, mas especializada e incapaz de se dividir.",
          why:
            "Ela continua realizando a respiração e outras reações. Então está viva pelo mesmo teste que as outras células. Não pode se reparar nem se dividir. É por isso que o corpo continua produzindo novas células a partir de células-tronco. Uma célula-tronco não é especializada. Pode se dividir e se tornar outro tipo de célula.",
        },
      ],
      answer:
        "A afirmação está errada. A célula está viva, porque continua realizando reações como a respiração. Mas ela perdeu o núcleo em troca de mais hemoglobina. Então não pode se dividir e dura apenas cerca de quatro meses.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Uma célula vegetal tem uma parede celular em vez de uma membrana.",
      whyItFails:
        "A parede fica fora da membrana. Ela não a substitui. A membrana continua ali, e continua controlando o que entra e sai. Uma célula com apenas uma parede seria uma caixa aberta. A parede dá resistência. A membrana dá controle.",
      correction:
        "Desenhe a parede como uma camada externa. Desenhe a membrana como uma camada interna separada. Depois pergunte o que cada uma faz. Resistência e seleção são trabalhos diferentes, então uma célula vegetal precisa das duas.",
      contrast: {
        wrong: "a parede é a cobertura externa, então a membrana não é necessária",
        right: "a parede fica fora da membrana; a membrana continua controlando o que atravessa",
      },
    },
    {
      id: "m2",
      belief: "As hemácias não têm núcleo porque são células simples.",
      whyItFails:
        "Elas começam com um núcleo e o perdem quando amadurecem. A perda é uma especialização, porque abre espaço para a hemoglobina. Não é sinal de que a célula é primitiva. Uma célula que nunca teve núcleo não poderia guardar as instruções para produzir hemoglobina.",
      correction:
        "Descreva como a célula se desenvolve. Uma célula-tronco se divide e se enche de hemoglobina. Depois perde o núcleo. A célula madura é especializada, não simples.",
      contrast: {
        wrong: "sem núcleo significa uma célula simples e primitiva",
        right: "o núcleo é perdido durante a maturação para a célula carregar mais oxigênio",
      },
    },
    {
      id: "m3",
      belief: "Uma célula maior é melhor porque tem mais espaço para as reações da célula.",
      whyItFails:
        "Uma célula maior tem mais volume. Mas sua área de superfície cresce mais devagar que seu volume. Oxigênio e resíduos atravessam a membrana. Então o interior de uma célula grande é abastecido mais devagar, não mais rápido. O tamanho é uma troca entre espaço e troca com o meio.",
      correction:
        "Compare a área de superfície com o volume quando a célula cresce. Se a troca é o limite, a célula precisa ficar pequena. Ou precisa mudar de forma para ganhar superfície, não volume.",
      contrast: {
        wrong: "célula maior, mais espaço, então funciona melhor",
        right: "célula maior, menos superfície por unidade de volume, então a troca passa a ser limitante",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Um espermatozoide tem muitas mitocôndrias na parte da célula logo atrás da cabeça. Explique por que isso é útil.",
      hint:
        "O que uma mitocôndria libera, e do que a cauda de um espermatozoide precisa para se mover?",
      answer:
        "As mitocôndrias liberam energia da glicose durante a respiração, e a cauda precisa de energia para mover o espermatozoide em direção ao óvulo, então muitas mitocôndrias fornecem essa energia perto de onde é usada.",
      feedback: {
        correct:
          "Você ligou a estrutura à demanda de energia do movimento, que é o raciocínio que esta questão testa.",
        incorrect:
          "As mitocôndrias não guardam o material genético do espermatozoide. Diga o processo que libera energia e a parte da célula que a usa.",
      },
    },
    {
      id: "p2",
      prompt:
        "Uma célula em um lago tem 1 mm de diâmetro, muito maior que uma célula típica. Explique um problema que isso cria para a célula.",
      hint:
        "Compare a área de superfície da célula com seu volume e pense em como o oxigênio chega ao interior.",
      answer:
        "Seu volume é grande em comparação com sua área de superfície, então o oxigênio que se difunde pela membrana não consegue chegar ao interior rápido o suficiente para abastecer a célula inteira, e os resíduos não conseguem se difundir para fora rápido o suficiente.",
      feedback: {
        correct:
          "Você usou a relação entre área de superfície e volume em vez de apenas dizer que a célula é grande demais.",
        incorrect:
          "Ser grande não é um problema por si só. O problema é a razão entre superfície e volume e o que ela faz com a difusão.",
      },
    },
    {
      id: "p3",
      prompt:
        "Uma planta fica sem água e seu caule murcha. Explique o que aconteceu dentro das células do caule.",
      hint: "O que normalmente pressiona a membrana contra a parede celular?",
      answer:
        "Os vacúolos perderam água e encolheram, então não pressionam mais a membrana contra a parede celular. Sem essa pressão, as células perdem a firmeza e o caule murcha.",
      feedback: {
        correct:
          "Você ligou a perda de água ao vacúolo, à pressão sobre a parede e à forma da planta.",
        incorrect:
          "A parede celular não desapareceu. Pense no que enche o vacúolo e no que isso faz com a pressão interna da célula.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explique por que um espermatozoide precisa de muitas mitocôndrias e de uma cauda. Depois explique por que uma hemácia não precisa de nenhum dos dois.",
      modelAnswer:
        "As duas células são especializadas para um trabalho diferente, por isso suas estruturas diferem. Um espermatozoide precisa viajar até o óvulo. Tem uma cauda para o movimento. Também tem muitas mitocôndrias, para liberar a energia que o movimento exige. Uma hemácia precisa transportar oxigênio. Tem forma bicôncava para uma grande área de superfície. Perde o núcleo para abrir espaço para a hemoglobina. Não precisa se mover nem se dividir. Então uma cauda e muitas mitocôndrias ocupariam espaço que é melhor usado pela hemoglobina.",
      marking: [
        "Afirma que as duas células são especializadas para funções diferentes.",
        "Liga a cauda do espermatozoide ao movimento e suas mitocôndrias à liberação de energia.",
        "Liga a forma da hemácia à área de superfície e a falta de núcleo à capacidade de hemoglobina.",
        "Explica a diferença como uma troca entre dois trabalhos, não como uma célula ser melhor que a outra.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Uma célula de folha e uma célula de raiz vêm da mesma planta. Explique uma diferença entre elas e diga por que ela existe.",
      modelAnswer:
        "Uma célula de folha contém cloroplastos. Uma célula de raiz não contém. A luz chega à folha, mas não ao solo. Então só a folha pode fazer fotossíntese.",
      marking: [
        "Nomeia uma diferença real, como os cloroplastos ou a ausência de luz debaixo da terra.",
        "Explica a diferença em termos da função da célula e de seu ambiente.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Qual organela libera energia da glicose em uma célula animal?",
      modelAnswer: "A mitocôndria.",
      marking: [
        "Nomeia a mitocôndria.",
        "Distingue-a do núcleo, que guarda instruções em vez de liberar energia.",
      ],
      check: {
        accepted: [
          "mitochondrion", "mitochondria", "the mitochondrion", "the mitochondria",
          "mitocôndria", "mitocôndrias", "a mitocôndria", "as mitocôndrias",
        ],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Uma célula esférica dobra de diâmetro. Sua área de superfície fica quatro vezes maior, mas seu volume fica oito vezes maior. Explique por que isso torna a difusão sozinha insuficiente para o oxigênio e os resíduos.",
      modelAnswer:
        "A difusão traz oxigênio para dentro e leva resíduos para fora através da membrana. Então a velocidade depende da área de superfície disponível. A necessidade de oxigênio da célula depende do seu volume. Todo o citoplasma respira. Quando o diâmetro dobra, a área de superfície aumenta por um fator de quatro. O volume aumenta por um fator de oito. Então há apenas metade da área de membrana para cada unidade de volume. A membrana já não consegue fornecer oxigênio suficiente. Também não consegue remover resíduos rápido o suficiente. Então a difusão sozinha é insuficiente. A célula precisa ficar pequena, ou se tornar achatada ou dobrada.",
      marking: [
        "Afirma que a área de superfície fica quatro vezes maior enquanto o volume fica oito vezes maior.",
        "Liga a área de superfície à velocidade de troca e o volume à demanda de oxigênio e à produção de resíduos da célula.",
        "Conclui que a razão entre área de superfície e volume cai pela metade, então a difusão sozinha não serve a célula inteira.",
        "Usa a ideia para explicar por que a maioria das células fica pequena ou tem forma achatada ou dobrada.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Um organismo unicelular vive em um lago e é muito maior que uma célula típica. Tem forma achatada, como uma placa, e muitos vacúolos contráteis pequenos que bombeiam água para fora. Explique como sua forma e seus vacúolos o ajudam a sobreviver. Use área de superfície e volume na resposta.",
      whyItTransfers:
        "O organismo não é uma célula de diagrama de livro, e nenhuma estrutura está identificada para o aluno. O mesmo raciocínio de área de superfície precisa ser aplicado a uma forma desconhecida e a um problema, o equilíbrio de água, que a lição não nomeou.",
      answer:
        "Uma forma achatada dá uma área de superfície maior para seu volume, então o oxigênio pode se difundir para dentro e os resíduos para fora rápido o suficiente para uma célula grande. Os vacúolos contráteis bombeiam o excesso de água que entra por osmose, porque um organismo de água doce absorve água continuamente e, sem isso, incharia e arrebentaria.",
      marking: [
        "Liga a forma achatada a uma razão maior entre área de superfície e volume e a uma troca mais rápida.",
        "Explica que a água entra por osmose a partir do lago.",
        "Explica que os vacúolos removem o excesso de água e impedem que a célula arrebente.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Nomeie três estruturas encontradas em uma célula vegetal e não em uma célula animal.",
      answer: "Parede celular, cloroplastos e vacúolo permanente.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Por que uma célula com pelo absorvente não tem cloroplastos?",
      answer:
        "Os cloroplastos absorvem luz para a fotossíntese, e nenhuma luz chega a uma raiz debaixo da terra, então a célula não precisa deles.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Explique por que uma célula que cresce demais não pode depender apenas da difusão.",
      answer:
        "Seu volume aumenta mais rápido que sua área de superfície, então a membrana não consegue fornecer oxigênio suficiente nem remover resíduos rápido o suficiente para a célula inteira.",
      when: "month-later",
    },
  ],

  summary: [
    "Uma célula é uma unidade envolta por uma membrana. As reações da vida acontecem dentro dela. Cada estrutura existe por causa de um trabalho.",
    "As células vegetais acrescentam uma parede de celulose, cloroplastos e um vacúolo permanente. Cada um responde a um problema que uma planta enfrenta.",
    "Uma célula especializada tem forma para um trabalho. A forma é evidência desse trabalho.",
    "As células ficam pequenas. A área de superfície cresce mais devagar que o volume, e isso limita a troca.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada diagrama de célula é descrito como uma lista de estruturas com sua função e posição, então a descrição carrega o ensino, não apenas os rótulos.",
    },
    {
      need: "colour-vision",
      alternative:
        "As estruturas em cada diagrama são identificadas com seus nomes e também sombreadas, então nenhuma parte depende apenas de cor.",
    },
    {
      need: "dyslexia",
      alternative:
        "Cada estrutura é apresentada no mesmo padrão de três partes — nome, trabalho, por que o trabalho importa — para que a carga de leitura seja previsível.",
    },
    {
      need: "motor",
      alternative:
        "A lição precisa de digitação ou seleção, não de arrastar; os diagramas são legíveis sem interação.",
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
        "Escopo citado a partir do conteúdo curricular publicado de biologia do GCSE sobre biologia celular.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-07",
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
