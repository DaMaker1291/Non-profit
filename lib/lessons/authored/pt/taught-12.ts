import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const PORTUGUESE_TAUGHT_12: Record<string, TaughtLesson> = {
  cells: {
    hook:
      "Arranhe a superfície da sua pele. O corte se fecha em poucos dias. Nada é acrescentado de fora. As células na borda do corte se dividem e preenchem o espaço. Uma célula consegue fazer isso porque é uma oficina capaz de copiar a si mesma. Um corte no caule de uma planta cicatriza do mesmo jeito.",
    why:
      "A célula é a menor unidade capaz de realizar todos os processos da vida. Ela absorve material, libera energia, constrói moléculas e copia suas próprias instruções. Quase toda pergunta em biologia pergunta o que uma célula está fazendo. Por isso as partes dentro dela importam.",
    sections: [
      {
        heading: "Uma célula é uma fronteira em torno de uma oficina química",
        paragraphs: [
          "Toda célula está envolvida por uma membrana. A membrana é uma camada fina que separa o interior do exterior e controla o que passa. Sem esse controle, a célula não conseguiria absorver glicose ou oxigênio nem remover resíduos.",
          "Dentro da membrana está o citoplasma, uma solução aquosa onde acontecem a maior parte das reações da célula. O citoplasma também guarda o material genético, que traz as instruções para construir e operar a célula.",
          "Cada parte da célula com um trabalho próprio é chamada de organela. As células animais guardam o material genético dentro de um núcleo e contêm mitocôndrias, onde a energia é liberada da glicose durante a respiração celular.",
        ],
        keyTerms: ["membrana", "citoplasma", "organela", "núcleo", "mitocôndrias"],
        question: "Qual é o trabalho da membrana da célula?",
        choices: [
          c("Controla o que entra e sai da célula", true, "A membrana é uma fronteira fina que controla o que passa. Ela deixa entrar glicose e oxigênio e deixa sair resíduos."),
          c("Libera energia da glicose", false, "As mitocôndrias liberam energia da glicose. A membrana controla o que entra e sai."),
          c("Guarda o material genético", false, "O núcleo guarda o material genético. A membrana controla o que entra e sai."),
          c("Produz proteínas", false, "Os ribossomos produzem proteínas. A membrana controla o que entra e sai."),
        ],
        why: "A membrana é uma fronteira fina que controla o que passa. Ela deixa entrar glicose e oxigênio e deixa sair resíduos.",
        rule: "Uma célula é uma unidade limitada por membrana, onde acontecem as reações da vida; cada organela tem um trabalho.",
        quickGo: q("Onde a energia é liberada da glicose em uma célula animal?", [
          c("Nas mitocôndrias", true, "As mitocôndrias são as organelas onde a respiração libera energia da glicose."),
          c("No núcleo", false, "O núcleo guarda instruções genéticas. As mitocôndrias liberam energia da glicose."),
          c("Na membrana celular", false, "A membrana controla o que entra e sai. As mitocôndrias liberam energia da glicose."),
          c("Somente no citoplasma", false, "Algo da respiração acontece no citoplasma, mas as mitocôndrias são os principais lugares onde a energia é liberada da glicose."),
        ]),
      },
      {
        heading: "As células vegetais acrescentam três estruturas, cada uma por um motivo",
        paragraphs: [
          "Uma célula vegetal tem uma parede celular fora da membrana. A parede é feita de celulose, um material forte que permite à planta ficar em pé sem ossos. A membrana continua ali, dentro da parede, e continua controlando o que entra.",
          "Quando uma célula vegetal absorve água, o vacúolo aumenta e empurra a membrana contra a parede. Essa pressão mantém um caule mole firme em vez de murcho.",
          "Os cloroplastos contêm clorofila, o pigmento verde que absorve luz para a fotossíntese. Uma célula de raiz não tem cloroplastos porque nenhuma luz chega a ela no subsolo. O vacúolo permanente armazena água e substâncias dissolvidas.",
        ],
        keyTerms: ["parede celular", "celulose", "vacúolo", "cloroplasto", "clorofila"],
        question: "Por que uma célula vegetal tem parede celular?",
        choices: [
          c("É feita de celulose e dá força e sustentação à célula", true, "A parede celular é uma camada externa forte de celulose. Ela sustenta a célula e permite que a planta fique em pé. A membrana dentro dela controla o que entra."),
          c("Controla o que entra e sai da célula", false, "A membrana controla o que entra e sai. A parede celular dá força e sustentação."),
          c("Guarda o material genético", false, "O núcleo guarda o material genético. A parede celular dá força e sustentação."),
          c("Absorve luz para a fotossíntese", false, "Os cloroplastos absorvem luz. A parede celular dá força e sustentação."),
        ],
        why: "A parede celular é uma camada externa forte de celulose. Ela sustenta a célula e permite que a planta fique em pé. A membrana dentro dela controla o que entra.",
        rule: "As células vegetais acrescentam parede celular de celulose, cloroplastos e vacúolo permanente, cada um resolvendo um problema da planta.",
        quickGo: q("Por que uma célula de raiz não tem cloroplastos?", [
          c("Nenhuma luz chega a ela no subsolo, então não pode fazer fotossíntese", true, "Os cloroplastos absorvem luz para a fotossíntese. No subsolo não há luz, então uma célula de raiz não tem cloroplastos e depende do açúcar produzido nas folhas."),
          c("As raízes não precisam de energia", false, "As células da raiz continuam respirando e precisam de energia. Elas recebem açúcar das folhas."),
          c("As raízes não têm núcleo", false, "As células da raiz têm núcleo. Elas não têm cloroplastos porque não há luz no subsolo."),
          c("As raízes são células animais", false, "As raízes são células vegetais. Elas não têm cloroplastos porque não há luz no subsolo."),
        ]),
      },
      {
        heading: "Especialização é uma forma fazendo um trabalho",
        paragraphs: [
          "A maioria das células de um organismo grande é especializada: a forma e as partes dela servem a uma tarefa. Uma hemácia tem uma concavidade de cada lado, uma forma bicôncava que dá grande área de superfície para o volume, para que o oxigênio seja absorvido e liberado rápido.",
          "Uma hemácia também perde o núcleo quando amadurece, o que deixa mais espaço para a hemoglobina, o pigmento que transporta oxigênio. Sem núcleo, ela não pode se dividir nem se reparar, então vive cerca de quatro meses.",
          "Uma célula do pelo radicular tem uma extensão longa e fina para dentro do solo, que aumenta a área de superfície e permite que água e íons minerais atravessem a membrana mais rápido. Um espermatozoide tem cauda e muitas mitocôndrias para se mover. Uma célula nervosa é longa para levar um sinal por uma grande distância.",
        ],
        keyTerms: ["especializada", "bicôncava", "hemoglobina", "área de superfície"],
        question: "Por que uma hemácia perde o núcleo?",
        choices: [
          c("Para abrir mais espaço para a hemoglobina", true, "Perder o núcleo deixa mais espaço para a hemoglobina, que transporta oxigênio. A troca é que a célula não pode se dividir nem se reparar."),
          c("Para ajudar a célula a se dividir mais rápido", false, "Sem núcleo, a célula não pode se dividir. Ela perde o núcleo para abrir espaço para a hemoglobina."),
          c("Para ficar maior", false, "Perder o núcleo não aumenta o tamanho da célula. Abre espaço para mais hemoglobina."),
          c("Para ajudar na fotossíntese", false, "As hemácias são células animais e não fazem fotossíntese."),
        ],
        why: "Perder o núcleo deixa mais espaço para a hemoglobina, que transporta oxigênio. A troca é que a célula não pode se dividir nem se reparar.",
        rule: "Uma célula especializada tem forma para um trabalho; sua forma é evidência desse trabalho.",
        quickGo: q("Como a extensão longa de uma célula do pelo radicular ajuda?", [
          c("Aumenta a área de superfície para absorver água e íons mais rápido", true, "A extensão longa e fina dá grande área de superfície em contato com o solo. Água e íons minerais atravessam a membrana mais rápido."),
          c("Ajuda a célula a se mover pelo solo", false, "As células do pelo radicular não se movem. A extensão aumenta a área de superfície para absorção."),
          c("Armazena amido para a planta", false, "A extensão serve para absorção. O amido é armazenado em outras partes da planta."),
          c("Transporta oxigênio pela planta", false, "As células do pelo radicular absorvem água e íons. Elas não transportam oxigênio."),
        ]),
      },
      {
        heading: "Por que as células ficam pequenas",
        paragraphs: [
          "Quando uma célula cresce, o volume aumenta muito mais rápido que a área de superfície. O volume cresce com o cubo de um comprimento e a área cresce com o quadrado. Uma célula que dobra de largura tem oito vezes o volume, mas apenas quatro vezes a membrana.",
          "Oxigênio e glicose entram pela membrana, e os resíduos saem pelo mesmo caminho. Uma célula grande não consegue abastecer o interior rápido o suficiente. Uma membrana melhor não resolveria isso.",
          "Então um organismo grande é formado por muitas células pequenas. Células que precisam de troca rápida têm formas que acrescentam superfície: achatadas, alongadas ou dobradas. Uma célula do pelo radicular ganha superfície sem ganhar muito volume, e o revestimento do intestino delgado tem projeções em forma de dedo.",
        ],
        keyTerms: ["área de superfície", "volume", "troca"],
        question: "Por que o volume de uma célula cresce mais rápido que a área de superfície?",
        choices: [
          c("O volume cresce com o cubo de um comprimento, e a área com o quadrado", true, "Se uma célula dobra de largura, o volume é multiplicado por 2 × 2 × 2 = 8, enquanto a área de superfície é multiplicada por 2 × 2 = 4."),
          c("O volume cresce com o quadrado, e a área com o cubo", false, "É o contrário. O volume cresce com o cubo e a área com o quadrado."),
          c("Os dois crescem na mesma velocidade", false, "Não crescem. O volume cresce com o cubo de um comprimento e a área com o quadrado, então o volume aumenta mais rápido."),
          c("A área cresce só quando a célula se divide", false, "A área cresce conforme a célula cresce. Ela apenas cresce mais devagar que o volume."),
        ],
        why: "Se uma célula dobra de largura, o volume é multiplicado por 2 × 2 × 2 = 8, enquanto a área de superfície é multiplicada por 2 × 2 = 4.",
        rule: "As células ficam pequenas porque a área de superfície cresce mais devagar que o volume, e isso limita a troca.",
        quickGo: q("Por que o revestimento do intestino delgado é dobrado em projeções em forma de dedo?", [
          c("Para aumentar a área de superfície e absorver mais rápido", true, "As projeções aumentam a área de superfície sem acrescentar muito volume. Isso permite absorver nutrientes mais rápido."),
          c("Para deixar o intestino menor", false, "As projeções aumentam a área de superfície, não reduzem o tamanho do intestino."),
          c("Para armazenar mais água", false, "As projeções servem para absorver nutrientes, não para armazenar água."),
          c("Para reduzir o número de células", false, "As projeções são feitas de células e aumentam a área de superfície para absorção."),
        ]),
      },
    ],
    summary: [
      "Você consegue descrever as partes de uma célula animal e seus trabalhos?",
      "Você consegue explicar as estruturas extras de uma célula vegetal?",
      "Você consegue explicar como a forma de uma célula especializada combina com seu trabalho?",
      "Você consegue explicar por que as células ficam pequenas?",
    ],
  },

  photosynthesis: {
    hook:
      "Uma batata fica em um armário escuro por um mês. Ela produz um broto pálido e fino. A mesma batata em uma janela ensolarada produz um broto curto e verde. A batata tinha a mesma energia armazenada nos dois lugares. No armário, faltava luz.",
    why:
      "A fotossíntese transforma energia da luz em energia química na glicose. Tudo o que uma planta constrói começa ali, e toda cadeia alimentar também começa ali. Mas uma planta não é um painel solar que funciona só na luz: ela também respira o tempo todo, em todas as células. O equilíbrio entre essas duas velocidades explica a troca de gases da folha.",
    sections: [
      {
        heading: "A reação e onde ela acontece",
        paragraphs: [
          "A fotossíntese absorve dióxido de carbono e água, usa energia da luz, constrói glicose e libera oxigênio. A equação em palavras diz tudo em uma linha: dióxido de carbono mais água formam glicose mais oxigênio.",
          "A equação química balanceada usa seis de cada: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. A reação acontece dentro dos cloroplastos. Um cloroplasto contém clorofila, o pigmento verde que absorve luz.",
          "Uma célula de raiz não tem cloroplastos, então uma raiz não pode produzir seu próprio açúcar. As raízes dependem das folhas acima delas. O oxigênio sai da planta como gás, e vem da quebra da água, não do dióxido de carbono.",
        ],
        keyTerms: ["fotossíntese", "cloroplasto", "clorofila", "glicose"],
        question: "Onde acontece a fotossíntese?",
        choices: [
          c("Nos cloroplastos", true, "Os cloroplastos contêm clorofila, o pigmento verde que absorve luz. As reações da fotossíntese acontecem ali."),
          c("Nas mitocôndrias", false, "As mitocôndrias liberam energia da glicose durante a respiração. A fotossíntese acontece nos cloroplastos."),
          c("No núcleo", false, "O núcleo guarda instruções genéticas. A fotossíntese acontece nos cloroplastos."),
          c("Na parede celular", false, "A parede celular dá força à célula. A fotossíntese acontece nos cloroplastos."),
        ],
        why: "Os cloroplastos contêm clorofila, o pigmento verde que absorve luz. As reações da fotossíntese acontecem ali.",
        rule: "A fotossíntese usa energia da luz para construir glicose a partir de dióxido de carbono e água dentro dos cloroplastos, liberando oxigênio.",
        quickGo: q("Uma célula de raiz não tem cloroplastos. O que isso significa?", [
          c("A raiz não pode produzir seu próprio açúcar", true, "Sem cloroplastos, uma célula de raiz não pode fazer fotossíntese. Ela depende do açúcar produzido nas folhas e transportado para baixo."),
          c("A raiz não pode respirar", false, "As células da raiz continuam respirando. Elas usam açúcar produzido nas folhas."),
          c("A raiz não pode absorver água", false, "As células do pelo radicular absorvem água por osmose. Elas não precisam de cloroplastos para isso."),
          c("A raiz não pode armazenar amido", false, "As raízes podem armazenar amido feito a partir do açúcar transportado das folhas."),
        ]),
        formula: {
          notation: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
          meaning:
            "Dióxido de carbono e água reagem usando energia da luz para formar glicose e oxigênio. C é carbono, H é hidrogênio e O é oxigênio.",
          example: "Seis moléculas de dióxido de carbono e seis moléculas de água formam uma molécula de glicose e seis moléculas de oxigênio.",
        },
      },
      {
        heading: "O fator mais lento define a velocidade",
        paragraphs: [
          "Mais luz geralmente aumenta a velocidade da fotossíntese, mas o aumento não continua para sempre. Em um gráfico de velocidade por intensidade de luz, a linha sobe enquanto a luz é limitante e depois fica plana.",
          "No trecho plano, a luz não limita mais: a concentração de dióxido de carbono ou a temperatura assumiu o limite. O fator em menor oferta é o fator limitante, e só ele pode aumentar a velocidade agora.",
          "O dióxido de carbono funciona quase como a luz: aumentar a concentração eleva a velocidade até a linha se nivelar. A temperatura age de outro jeito. O calor acelera as reações enzimáticas, mas acima do ponto ótimo as enzimas sofrem desnaturação e a velocidade cai bruscamente.",
        ],
        keyTerms: ["fator limitante", "desnaturação", "ponto ótimo"],
        question: "Um gráfico de intensidade de luz fica plano. O que significa esse patamar?",
        choices: [
          c("Outro fator passou a limitar a velocidade", true, "Um patamar é uma velocidade que parou de subir, não uma velocidade zero. Outro fator, como dióxido de carbono ou temperatura, agora define a velocidade."),
          c("A fotossíntese parou", false, "Um patamar é uma velocidade que parou de subir, não uma velocidade zero. A fotossíntese continua acontecendo."),
          c("A luz ainda é o fator limitante", false, "Se a luz ainda limitasse, mais luz ainda aumentaria a velocidade. No patamar, outro fator assumiu o limite."),
          c("A planta ficou sem clorofila", false, "A planta continua com clorofila. O patamar significa que outro fator está limitando a velocidade."),
        ],
        why: "Um patamar é uma velocidade que parou de subir, não uma velocidade zero. Outro fator, como dióxido de carbono ou temperatura, agora define a velocidade.",
        rule: "O fator em menor oferta limita a velocidade; um patamar significa que outro fator assumiu o limite.",
        quickGo: q("Por que a velocidade da fotossíntese cai bruscamente acima da temperatura ótima?", [
          c("As enzimas sofrem desnaturação e perdem a forma", true, "Acima do ponto ótimo, o calor extra quebra as ligações fracas que mantêm a forma da enzima. O sítio ativo se deforma e a enzima para de funcionar."),
          c("A planta fica sem luz", false, "A luz não é a causa. A queda é causada pelo calor que danifica as enzimas."),
          c("Os cloroplastos desaparecem", false, "Os cloroplastos continuam ali, mas as enzimas dentro deles perderam a forma."),
          c("O dióxido de carbono para de difundir", false, "O dióxido de carbono continua difundindo. As enzimas não conseguem usá-lo porque sofreram desnaturação."),
        ]),
      },
      {
        heading: "As plantas também respiram o tempo todo",
        paragraphs: [
          "A respiração libera energia da glicose. Ela acontece em toda célula viva, no escuro e na luz. A fotossíntese precisa de clorofila e luz, então uma folha na luz do dia realiza os dois processos ao mesmo tempo.",
          "À noite, a folha só respira. Os dois processos usam os mesmos dois gases, em direções opostas. A direção da troca de gases depende das duas velocidades.",
          "No escuro, o oxigênio entra e o dióxido de carbono sai. Na luz forte, a fotossíntese geralmente é mais rápida, então o dióxido de carbono entra e o oxigênio sai. No ponto de compensação, as duas velocidades são iguais e não há troca líquida de gases.",
        ],
        keyTerms: ["respiração", "ponto de compensação", "troca líquida"],
        question: "Por que uma folha absorve oxigênio à noite?",
        choices: [
          c("Está respirando e não está fazendo fotossíntese", true, "À noite não há luz, então a fotossíntese para. A respiração continua em toda célula viva, usando oxigênio e liberando dióxido de carbono."),
          c("Está fazendo fotossíntese mais rápido que respira", false, "À noite não há luz, então a fotossíntese não pode acontecer."),
          c("Parou de respirar", false, "A respiração nunca para em uma célula viva. Ela continua dia e noite."),
          c("Está produzindo glicose a partir do oxigênio", false, "A fotossíntese produz glicose a partir de dióxido de carbono e água, não de oxigênio."),
        ],
        why: "À noite não há luz, então a fotossíntese para. A respiração continua em toda célula viva, usando oxigênio e liberando dióxido de carbono.",
        rule: "As plantas respiram o tempo todo; a troca de gases é o resultado líquido entre fotossíntese e respiração.",
        quickGo: q("No ponto de compensação, o que é verdade?", [
          c("Fotossíntese e respiração são iguais, então não há troca líquida de gases", true, "No ponto de compensação, as duas velocidades são iguais. Os gases produzidos por um processo são usados pelo outro, então não há troca líquida."),
          c("A fotossíntese parou", false, "A fotossíntese continua acontecendo. Ela está igual à respiração, não parada."),
          c("A respiração parou", false, "A respiração nunca para em uma célula viva. Nesse ponto ela está igual à fotossíntese."),
          c("A planta não está viva", false, "A planta está viva. Os dois processos estão equilibrados."),
        ]),
      },
      {
        heading: "Teste a afirmação, não apenas a declare",
        paragraphs: [
          "Uma elódea na água libera bolhas de oxigênio. Afaste a lâmpada e aparecem menos bolhas. Faça um gráfico da velocidade pela distância e a curva cai.",
          "As bolhas são apenas uma medida indireta da velocidade: contam um produto da fotossíntese. Essa contagem só significa algo se nada mais mudar. Temperatura, dióxido de carbono e saúde da planta devem ficar constantes.",
          "Repita cada contagem e deixe a planta descansar entre as leituras. Uma afirmação sobre um fator limitante é uma afirmação sobre um teste justo: mude um fator, mantenha os outros e descubra onde a velocidade para de responder. Sem esse controle, uma mudança de velocidade pode ter a causa errada.",
        ],
        keyTerms: ["teste justo", "controle", "medida indireta"],
        question: "Por que a temperatura deve ficar constante ao testar a intensidade da luz?",
        choices: [
          c("Para que a temperatura não afete a velocidade e confunda o resultado", true, "A temperatura também afeta a velocidade. Se ela mudar enquanto a luz muda, você não sabe qual fator causou a mudança. Por isso ela deve ser controlada."),
          c("Porque a temperatura impede a fotossíntese", false, "A temperatura não impede a fotossíntese em temperatura ambiente normal. Ela afeta a velocidade, e por isso deve ser controlada."),
          c("Porque as bolhas são feitas de calor", false, "As bolhas são gás oxigênio, não calor."),
          c("Porque a luz não atravessa água morna", false, "A luz atravessa água morna. A temperatura é controlada para manter o teste justo."),
        ],
        why: "A temperatura também afeta a velocidade. Se ela mudar enquanto a luz muda, você não sabe qual fator causou a mudança. Por isso ela deve ser controlada.",
        rule: "Um teste justo muda um fator e mantém os outros constantes, para que o resultado possa ser ligado ao fator mudado.",
        quickGo: q("Por que contar bolhas de oxigênio é uma medida indireta da velocidade da fotossíntese?", [
          c("O oxigênio é um produto, então mais bolhas por minuto significa velocidade maior", true, "O oxigênio é liberado pela fotossíntese. Contar bolhas por minuto dá uma medida de quão rápido a reação acontece, desde que outros fatores sejam controlados."),
          c("As bolhas mostram que a planta está respirando", false, "A respiração usa oxigênio. As bolhas são oxigênio liberado pela fotossíntese."),
          c("As bolhas medem a intensidade da luz", false, "As bolhas medem a velocidade da fotossíntese, não a intensidade da luz diretamente."),
          c("As bolhas são feitas de dióxido de carbono", false, "As bolhas são oxigênio, um produto da fotossíntese."),
        ]),
      },
    ],
    summary: [
      "Você consegue descrever a reação da fotossíntese e onde ela acontece?",
      "Você consegue explicar o que é um fator limitante?",
      "Você consegue explicar por que as plantas respiram o tempo todo?",
      "Você consegue descrever um teste justo para a velocidade da fotossíntese?",
    ],
  },
};
