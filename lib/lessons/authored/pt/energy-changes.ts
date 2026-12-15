import type { AuthoredLesson } from "../../../lesson-contract";

// Portuguese draft of the chemistry energy changes lesson. The structure, IDs,
// equations, numbers, figures and original accepted answers are unchanged.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "energy-changes",
  version: "1.1.0",
  subject: "chemistry",
  curriculum: {
    reference:
      "Química do ensino fundamental e médio, mudanças de energia: reações exotérmicas e endotérmicas, energias de ligação, perfis de reação e calorimetria",
    level: "Anos finais do ensino fundamental ao ensino médio",
    note:
      "Escopo citado a partir do conteúdo curricular publicado sobre mudanças de energia. Todas as explicações, exemplos, exercícios e avaliações são originais; nenhum texto de currículo, questão de exame ou critério de correção é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Classificar uma reação como exotérmica ou endotérmica. Usar a variação de temperatura e o sinal de ΔH. Dizer o que o sinal descreve.",
      evidence:
        "Para um aquecedor de mãos, uma bolsa de gelo e a combustão do metano, o aluno afirma se o ambiente aquece ou esfria, dá o sinal de ΔH e explica que o sinal descreve o sistema, não o termômetro.",
    },
    {
      statement:
        "Calcular ΔH a partir das energias de ligação. Dizer por que a resposta é apenas uma estimativa.",
      evidence:
        "Para H₂ + Cl₂ → 2HCl, o aluno soma as ligações quebradas (436 + 243 = 679), soma as ligações formadas (2 × 432 = 864), informa ΔH = −185 kJ/mol e diz que as energias médias de ligação tornam o resultado aproximado.",
    },
    {
      statement:
        "Usar q = m c ΔT para encontrar o calor trocado. Dividir pela quantidade em mols para obter ΔH por mol.",
      evidence:
        "O aluno calcula q para uma massa e uma variação de temperatura dadas, converte joules em quilojoules, divide pela quantidade que reagiu e atribui o sinal conforme a água tenha aquecido ou esfriado.",
    },
    {
      statement:
        "Distinguir a energia de ativação de ΔH em um perfil de reação. Dizer o que um catalisador muda.",
      evidence:
        "O aluno marca Eₐ como a subida dos reagentes até o pico e ΔH como a diferença entre os níveis dos reagentes e dos produtos, e afirma que um catalisador baixa Eₐ sem mover nenhum dos dois níveis.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["rates-reaction", "energy-conservation"],
    check: [
      {
        id: "d1",
        question:
          "Hidrogênio e oxigênio não reagem à temperatura ambiente. A reação libera muita energia. Por que ela não acontece?",
        answer:
          "As moléculas precisam colidir primeiro. Uma colisão precisa ter energia suficiente para romper as ligações. Depois novas ligações podem se formar. À temperatura ambiente, muito poucas colisões têm essa energia. Então a reação é muito lenta. Ela ainda libera energia no total. Só é lenta demais para ser vista.",
        targets: ["rates-reaction"],
      },
      {
        id: "d2",
        question:
          "Uma bola cai, bate no chão e para. A energia dela foi destruída? Diga para onde foi.",
        answer:
          "Não. A energia cinética da bola se esvaziou. A energia foi para a energia térmica da bola, do chão e do ar. Parte virou som. A energia total do sistema maior continua a mesma.",
        targets: ["energy-conservation"],
      },
    ],
  },

  introduction: {
    hook:
      "Abra um aquecedor de mãos e ele fica quente. Quebre uma bolsa de gelo e ela fica fria. As duas são reações químicas. Nenhuma está ligada na tomada. A diferença é a direção da energia. No aquecedor de mãos, os produtos retêm menos entalpia que os reagentes. A energia que sobra sai como calor. Na bolsa de gelo, os produtos retêm mais. Essa energia extra vem da sua mão.",
    why:
      "As mudanças de energia são como a química se paga. Um combustível é útil porque queimá-lo libera energia. Uma bolsa de gelo é útil porque dissolver um sal absorve energia. A mesma contabilidade explica um perfil de reação. Explica por que o perfil tem uma colina. Explica por que um catalisador acelera uma reação. Ele não faz a reação liberar mais energia. Também explica um resultado de calorimetria. Uma variação de temperatura precisa ser dividida pela quantidade que reagiu. Uma única definição de exotérmico não responde a essas perguntas.",
  },

  explanation: [
    {
      heading: "O sinal de ΔH diz para que lado a energia foi",
      paragraphs: [
        "Entalpia é a energia que um sistema retém a pressão constante. Uma reação pode mudar essa retenção. Os produtos podem ficar abaixo dos reagentes. Podem ficar acima. ΔH é a diferença. É produtos menos reagentes. Quando os produtos retêm menos, ΔH é negativo. Essa reação é exotérmica. A energia que saiu do sistema aquece o ambiente. Quando os produtos retêm mais, ΔH é positivo. Essa reação é endotérmica. Ela tira energia do ambiente, então o ambiente esfria.",
        "O termômetro lê o ambiente, não o sistema. É por isso que o sinal pode parecer invertido. Uma reação exotérmica tem ΔH negativo. Mesmo assim ela aquece a solução. Uma reação endotérmica tem ΔH positivo. Ela esfria a solução. Uma reação que não parece quente nem fria ainda pode mudar de energia. A mudança pode ser pequena. A reação também pode ser lenta. O calor então sai tão rápido quanto entra.",
      ],
    },
    {
      heading: "Quebrar ligações custa energia; formar ligações devolve",
      paragraphs: [
        "Uma ligação covalente é uma organização estável de elétrons compartilhados. Separar os átomos custa energia. Então toda ligação quebrada nos reagentes é um custo. Formar uma nova ligação libera energia. Então toda ligação formada nos produtos é um pagamento. Uma reação é exotérmica quando os pagamentos são maiores que os custos. Quebrar uma ligação não libera energia. A contabilidade total simplesmente tem mais entradas que saídas.",
        "As entalpias de ligação são médias. Cada uma é medida para uma ligação no estado gasoso. Então o total é uma estimativa, não um valor exato. A mesma ligação O–H tem entalpias ligeiramente diferentes na água e em um álcool. A tabela dá uma média de muitos compostos. O método prevê bem o sinal. Também prevê bem o tamanho aproximado. Não substitui um calorímetro quando é preciso um valor exato. O cálculo também supõe que toda ligação listada se rompe. Isso é verdade para os átomos. O mecanismo pode quebrar ligações diferentes.",
      ],
    },
    {
      heading: "A calorimetria mede o calor; depois o mol divide",
      paragraphs: [
        "O recipiente que contém a água é chamado de calorímetro. Um experimento de calorimetria deixa a reação aquecer ou esfriar uma massa conhecida de água. A energia trocada é a massa da água vezes sua capacidade térmica específica. Multiplique isso pela variação de temperatura. Capacidade térmica específica é a energia necessária para elevar um grama em um grau Celsius. Para a água, é cerca de 4,18 joules por grama por grau. O resultado, q, é o calor da quantidade que reagiu naquele experimento. Não é o calor de um mol inteiro.",
        "Para informar ΔH por mol, divida q pelo número de mols que reagiram. Converta joules em quilojoules antes de informar quilojoules por mol. Depois escolha o sinal pela variação de temperatura. Se a água aqueceu, a reação liberou calor. Então ΔH é negativo. A divisão é onde muitas respostas erram. q é uma energia total. Não tem significado por mol até ser dividido pela quantidade.",
      ],
    },
    {
      heading: "Um perfil mostra uma barreira e uma diferença",
      paragraphs: [
        "Um perfil de reação coloca a energia em função do progresso da reação. Os reagentes ficam em um nível. Os produtos ficam em outro. Entre eles há um pico. A subida dos reagentes até o pico é a energia de ativação. É a menor energia que as partículas que colidem precisam para iniciar a reação. A diferença entre os dois níveis é ΔH. Essas são duas alturas diferentes. Confundi-las é o erro que o diagrama melhor expõe.",
        "Um catalisador abre outro caminho. Ele baixa o pico, para que mais colisões tenham energia suficiente. A velocidade então aumenta. O catalisador não move os níveis dos reagentes nem dos produtos. Então ΔH não muda. Para uma reação exotérmica, os produtos ficam abaixo dos reagentes. Para uma reação endotérmica, ficam acima. O perfil é um esboço. Mostra a barreira e a diferença. Não mostra cada etapa de um mecanismo real.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.equation",
      body:
        "A equação balanceada fixa quantas ligações se quebram e quantas se formam. Uma molécula de hidrogênio e uma de cloro quebram três ligações no total. Duas moléculas de cloreto de hidrogênio formam então duas novas ligações.",
      notation: "H₂ + Cl₂ → 2HCl",
      caption:
        "A equação está balanceada. Cada lado tem dois átomos de hidrogênio e dois de cloro. Use H–H 436, Cl–Cl 243 e H–Cl 432 kJ/mol. Então ΔH = 679 − 864 = −185 kJ/mol.",
    },
    {
      id: "r2",
      kind: "chemistry.calculation",
      body:
        "A equação da calorimetria conta o calor ganho pela água. A massa precisa estar em gramas. A capacidade térmica específica precisa estar em joules por grama por grau. A variação de temperatura precisa estar em graus Celsius. O resultado está em joules.",
      notation: "q = m × c × ΔT",
      caption:
        "A água tem massa de 100 g e aquece 6,8 °C. Então q = 100 × 4,18 × 6,8 = 2842,4 J. Esse é o calor da quantidade que reagiu. Ainda não é uma variação de entalpia por mol.",
    },
    {
      id: "r3",
      kind: "chemistry.particle-model",
      body:
        "No pico, as partículas que colidem têm energia suficiente para começar a quebrar as ligações antigas. O pico é um estado de transição. Não é um produto estável. Partículas que não o alcançam ricocheteiam sem mudar. É por isso que uma reação favorável ainda pode ser lenta.",
      notation: "reagentes → estado de transição → produtos",
      caption:
        "A barreira é a energia de ativação. A diferença entre os níveis dos reagentes e dos produtos é ΔH. Um catalisador baixa a barreira. Não muda a diferença.",
    },
    {
      id: "r4",
      kind: "chemistry.formula",
      body:
        "A contabilidade das ligações é uma subtração, e a ordem importa. Some todas as ligações quebradas nos reagentes. Some todas as ligações formadas nos produtos. Depois subtraia o segundo total do primeiro. Um resultado negativo significa que as ligações formadas liberaram mais do que as ligações quebradas absorveram.",
      notation: "ΔH = Σ(ligações quebradas) − Σ(ligações formadas)",
      caption:
        "Para H₂ + Cl₂ → 2HCl: 679 − 864 = −185 kJ/mol. A resposta é uma estimativa. As entalpias de ligação são médias, não valores desta reação.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Calcule ΔH para H₂ + Cl₂ → 2HCl. Use H–H 436, Cl–Cl 243 e H–Cl 432 kJ/mol. Diga se a reação é exotérmica ou endotérmica.",
      steps: [
        {
          move: "Liste as ligações quebradas nos reagentes: uma H–H e uma Cl–Cl.",
          why:
            "Quebrar ligações é o custo de energia. Conte toda ligação dos reagentes que se quebra antes de olhar para qualquer ligação dos produtos.",
        },
        {
          move: "Some as entalpias de ligação: 436 + 243 = 679 kJ/mol absorvidos.",
          why:
            "Essas são médias para ligações gasosas. O total estima a energia necessária para separar os reagentes em átomos.",
        },
        {
          move: "Liste e some as ligações formadas: duas ligações H–Cl. Isso é 2 × 432 = 864 kJ/mol liberados.",
          why:
            "Duas ligações H–Cl se formam. A equação balanceada forma duas moléculas de cloreto de hidrogênio, não uma.",
        },
        {
          move: "Subtraia a energia liberada da energia absorvida. ΔH = 679 − 864 = −185 kJ/mol.",
          why:
            "Um resultado negativo significa que formar ligações liberou mais do que quebrar ligações absorveu. Então a reação é exotérmica.",
        },
      ],
      answer: "ΔH = −185 kJ/mol, então a reação é exotérmica.",
    },
    {
      id: "w2",
      prompt:
        "Uma reação eleva a temperatura de 100 g de água em 6,8 °C. A quantidade que reage é 0,0500 mol. Considere c = 4,18 J/g °C. Calcule ΔH por mol.",
      steps: [
        {
          move: "Calcule o calor ganho pela água: q = 100 × 4,18 × 6,8 = 2842,4 J.",
          why:
            "A massa da água, sua capacidade térmica específica e sua variação de temperatura são os dados. Juntos, dão a energia que ela absorveu. A unidade é joule.",
        },
        {
          move: "Converta o calor em quilojoules: 2842,4 ÷ 1000 = 2,8424 kJ.",
          why:
            "ΔH por mol costuma ser informado em quilojoules por mol. Então converta os joules primeiro.",
        },
        {
          move: "Divida pela quantidade que reage: 2,8424 ÷ 0,0500 = 56,848 kJ/mol.",
          why:
            "O experimento mediu o calor de 0,0500 mol. Não mediu um mol inteiro, então escale para um.",
        },
        {
          move: "Escolha o sinal. A água aqueceu, então a reação liberou calor. Isso dá ΔH = −56,8 kJ/mol.",
          why:
            "O termômetro mede o ambiente. Um aumento de temperatura significa que o sistema perdeu entalpia para o ambiente.",
        },
      ],
      answer: "ΔH = −56,8 kJ/mol, então a reação é exotérmica.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Quebrar ligações libera energia, e por isso um combustível que queima dá calor.",
      whyItFails:
        "Quebrar qualquer ligação consome energia. Uma ligação é uma organização estável. Separá-la custa. Um combustível queima de forma exotérmica por outro motivo. As novas ligações no dióxido de carbono e na água liberam mais energia. As ligações quebradas no combustível e no oxigênio absorveram menos. O calor é a diferença. Não vem da quebra.",
      correction:
        "Escreva a contabilidade em duas linhas. Ligações quebradas são custo. Ligações formadas são pagamento. O sinal de ΔH é pagamentos menos custos.",
      contrast: {
        wrong: "as ligações do combustível se quebram e liberam o calor",
        right:
          "quebrar as ligações do combustível custa energia; formar dióxido de carbono e água libera mais, então a diferença sai como calor",
      },
    },
    {
      id: "m2",
      belief: "Uma reação exotérmica tem ΔH positivo, porque a temperatura sobe.",
      whyItFails:
        "ΔH descreve o sistema. A temperatura descreve o ambiente. Em uma reação exotérmica, o sistema perde entalpia para o ambiente. Então ΔH é negativo, mesmo que o termômetro suba. Uma reação endotérmica tem ΔH positivo. Ela esfria o ambiente.",
      correction:
        "Decida o sinal pela direção da transferência de energia. Não leia o sinal no termômetro. Exotérmico significa que a energia sai do sistema, então ΔH é negativo.",
      contrast: {
        wrong: "a mistura ficou mais quente, então ΔH deve ser positivo",
        right:
          "a mistura ficou mais quente porque o sistema liberou entalpia, então ΔH é negativo",
      },
    },
    {
      id: "m3",
      belief: "O q de m c ΔT já é a variação de entalpia por mol.",
      whyItFails:
        "q é o calor trocado pela quantidade que reagiu naquele experimento. Sua unidade é joule. Entalpia por mol precisa de q dividido pelos mols. Depois converta para quilojoules por mol. Escolha o sinal pela variação de temperatura. Informar só q dá uma energia total. Esse total depende de quanto você usou.",
      correction:
        "Carregue as unidades. q está em joules. n está em mols. q ÷ n está em joules por mol. Converta para quilojoules por mol só depois da divisão.",
      contrast: {
        wrong: "q = 2842,4 J, então ΔH = 2842,4 kJ/mol",
        right:
          "q = 2842,4 J para 0,0500 mol, então ΔH = −2,8424 ÷ 0,0500 = −56,8 kJ/mol",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Use as energias de ligação para calcular ΔH de N₂ + 3H₂ → 2NH₃. N≡N 945, H–H 436 e N–H 391 kJ/mol.",
      hint:
        "Conte três ligações H–H quebradas e seis ligações N–H formadas; os coeficientes da equação balanceada decidem as duas contagens.",
      answer:
        "Ligações quebradas = 945 + 3 × 436 = 2253 kJ/mol. Ligações formadas = 6 × 391 = 2346 kJ/mol. ΔH = 2253 − 2346 = −93 kJ/mol, então a reação é exotérmica.",
      feedback: {
        correct:
          "Correto. As seis ligações N–H vêm de duas moléculas de NH₃, cada uma com três ligações N–H; o sinal negativo significa que as ligações formadas liberaram mais do que as ligações quebradas absorveram.",
        incorrect:
          "Confira as contagens: três ligações H–H se quebram, e duas moléculas de NH₃ formam seis ligações N–H. Depois subtraia as ligações formadas das ligações quebradas.",
      },
    },
    {
      id: "p2",
      prompt:
        "25,0 cm³ de ácido clorídrico 1,00 mol/dm³ são neutralizados por hidróxido de sódio em excesso. A temperatura sobe 6,5 °C. Calcule q e depois ΔH por mol de água formada. Suponha que a solução tenha a densidade e a capacidade térmica específica da água.",
      hint:
        "25,0 cm³ de solução são cerca de 25,0 g. Converta o volume para dm³ antes de encontrar os mols: 25,0 cm³ = 0,0250 dm³.",
      answer:
        "q = 25,0 × 4,18 × 6,5 = 679,25 J = 0,679 kJ. Mols de ácido = 1,00 × 0,0250 = 0,0250 mol, e cada mol de ácido forma um mol de água. ΔH = −0,679 ÷ 0,0250 = −27,2 kJ/mol.",
      feedback: {
        correct:
          "Correto. O sinal é negativo porque a temperatura subiu, e a divisão por 0,0250 mol é o que transforma o calor medido em variação de entalpia molar.",
        incorrect:
          "Duas conferências: 25,0 cm³ são 0,0250 dm³, não 25 dm³; e q precisa ser dividido pelos mols antes de ser chamado de ΔH por mol.",
      },
    },
    {
      id: "p3",
      prompt:
        "Uma reação exotérmica tem reagentes a 120 kJ/mol e produtos a 50 kJ/mol. O pico do perfil está a 270 kJ/mol. Informe a energia de ativação e ΔH. Explique o que um catalisador muda e o que não muda.",
      hint:
        "Eₐ é a subida dos reagentes até o pico; ΔH é o nível dos produtos menos o nível dos reagentes.",
      answer:
        "Eₐ = 270 − 120 = 150 kJ/mol. ΔH = 50 − 120 = −70 kJ/mol. Um catalisador baixa o pico, então Eₐ diminui, mas não move os níveis dos reagentes nem dos produtos, então ΔH continua em −70 kJ/mol.",
      feedback: {
        correct:
          "Correto. A barreira é medida a partir dos reagentes, enquanto ΔH é medida entre os dois níveis, e é por isso que um catalisador pode mudar um sem mudar o outro.",
        incorrect:
          "Eₐ é a subida dos reagentes até o pico (150 kJ/mol), não a altura do pico acima de zero; ΔH é produtos menos reagentes, então 50 − 120 = −70 kJ/mol.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Calcule ΔH para H₂ + Br₂ → 2HBr. Use H–H 436, Br–Br 193 e H–Br 366 kJ/mol.",
      modelAnswer: "ΔH = −103 kJ/mol",
      marking: [
        "Soma as ligações quebradas: 436 + 193 = 629 kJ/mol.",
        "Soma as ligações formadas: 2 × 366 = 732 kJ/mol, depois informa 629 − 732 = −103 kJ/mol.",
      ],
      check: {
        accepted: [
          "−103 kJ/mol",
          "-103 kJ/mol",
          "ΔH = −103 kJ/mol",
          "ΔH = -103 kJ/mol",
          "−103",
          "-103",
        ],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Uma reação eleva a temperatura de 50,0 g de água em 4,0 °C. Calcule o calor ganho pela água. Considere c = 4,18 J/g °C.",
      modelAnswer: "836 J",
      marking: [
        "Usa q = m c ΔT com a massa em gramas e a variação de temperatura em graus.",
        "Informa 50,0 × 4,18 × 4,0 = 836 J com a unidade.",
      ],
      check: {
        accepted: ["836 J", "836", "0.836 kJ"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Um catalisador torna uma reação mais rápida. A variação de entalpia com e sem o catalisador é a mesma. Explique por que as duas afirmações são verdadeiras.",
      modelAnswer:
        "Um catalisador abre outro caminho. Esse caminho tem menor energia de ativação. Então mais colisões têm energia suficiente para reagir. A velocidade aumenta. O catalisador não muda a energia dos reagentes nem dos produtos. ΔH é a diferença entre esses dois níveis. Então ΔH não muda. O catalisador baixa a barreira entre os níveis. Não move os níveis. O catalisador também não é consumido. Então pode repetir o mesmo caminho muitas vezes.",
      marking: [
        "Explica que um catalisador baixa a energia de ativação ao oferecer um caminho alternativo.",
        "Liga a barreira mais baixa a uma fração maior de colisões bem-sucedidas e, portanto, a uma velocidade maior.",
        "Afirma que os níveis de energia dos reagentes e dos produtos, e portanto ΔH, não mudam.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Um aluno planeja um experimento de calorimetria. Zinco reage com solução de sulfato de cobre(II). Descreva as medidas necessárias. Explique como encontrar o calor trocado. Depois explique como encontrar ΔH por mol. Indique uma mudança que reduziria a perda de calor.",
      modelAnswer:
        "Meça um volume conhecido de solução de sulfato de cobre(II). Suponha que sua densidade seja a da água, para obter a massa. Registre a temperatura inicial. Adicione uma quantidade conhecida de zinco em excesso. Agite. Registre a temperatura máxima atingida. Calcule o calor ganho pela solução com q = m c ΔT, usando c = 4,18 J/g °C. Encontre os mols de sulfato de cobre(II) que reagiram. Use a concentração e o volume. Converta q em quilojoules. Divida por esses mols. A reação é exotérmica, então a solução aquece e ΔH é negativo: ΔH = −q/n. Use um copo isolado ou uma tampa. Isso reduz a perda de calor para o ambiente. Adicione o zinco depressa, para não perder a temperatura máxima.",
      marking: [
        "Mede o volume ou a massa da solução, a temperatura inicial e a temperatura máxima depois de adicionar o zinco.",
        "Usa q = m c ΔT com a massa da solução e a variação de temperatura, e converte joules em quilojoules.",
        "Divide q pelos mols de sulfato de cobre(II) que reagiram e dá sinal negativo a ΔH porque a solução aqueceu.",
        "Indica uma melhoria real, como um recipiente isolado ou uma tampa, que reduz a perda de calor para o ambiente.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Uma bolsa de gelo contém nitrato de amônio sólido separado da água por um lacre. Quando o lacre é rompido, o sal se dissolve e a bolsa fica fria. Explique por que a bolsa esfria, usando ΔH e o ambiente. Preveja o sinal de ΔH para a dissolução.",
      whyItTransfers:
        "A lição usou uma reação entre dois produtos químicos. Aqui o processo é uma dissolução, e o aluno precisa transferir a mesma contabilidade entre sistema e ambiente para uma mudança física, em vez de uma reação, e depois escolher o sinal pela direção da transferência de energia.",
      answer:
        "A dissolução do nitrato de amônio é endotérmica: o processo absorve mais energia do que libera. O sistema (o sal e a água) ganha entalpia, então ΔH é positivo. Essa energia vem do ambiente, incluindo a água e a bolsa, então a energia térmica deles diminui e a bolsa fica fria. A energia não foi destruída; passou do ambiente para o sistema. A bolsa é útil porque a sensação de frio dura enquanto o sal continua se dissolvendo.",
      marking: [
        "Identifica o processo como endotérmico e dá sinal positivo a ΔH.",
        "Explica que a energia é retirada do ambiente, baixando sua temperatura.",
        "Usa a conservação de energia, em vez de dizer que o frio é criado ou que a energia desaparece.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Explique a relação entre quebrar ligações, formar ligações e o sinal de ΔH.",
      answer:
        "Quebrar ligações absorve energia e formar ligações libera energia. ΔH é a energia absorvida menos a energia liberada; um ΔH negativo significa que se liberou mais do que se absorveu, então a reação é exotérmica.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Uma reação eleva a temperatura de 150 g de água em 10,0 °C. Considerando c = 4,18 J/g °C, calcule o calor ganho pela água.",
      answer: "q = 150 × 4,18 × 10,0 = 6270 J, ou 6,27 kJ.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Explique por que a energia de ativação em um perfil de reação não é a mesma grandeza que ΔH.",
      answer:
        "A energia de ativação é a altura dos reagentes até o pico, a barreira que uma colisão precisa superar. ΔH é a diferença entre os níveis dos reagentes e dos produtos. Um catalisador pode baixar a barreira sem mudar ΔH.",
      when: "month-later",
    },
  ],

  summary: [
    "ΔH é a entalpia dos produtos menos a entalpia dos reagentes. É negativa em reações exotérmicas e positiva em endotérmicas.",
    "Quebrar ligações custa energia. Formar ligações libera energia. Então ΔH = ligações quebradas − ligações formadas. As entalpias médias de ligação tornam o resultado uma estimativa.",
    "A calorimetria dá q = m c ΔT para a quantidade que reagiu. Divida pelos mols. Depois converta para quilojoules por mol.",
    "Em um perfil, Eₐ é a subida dos reagentes até o pico. ΔH é a diferença entre os dois níveis. Um catalisador muda apenas a subida.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Toda equação e todo cálculo também são ditos em palavras, e o perfil de reação é descrito como uma lista ordenada de níveis e alturas, em vez de uma curva colorida.",
    },
    {
      need: "colour-vision",
      alternative:
        "Exotérmico e endotérmico são identificados com palavras e sinais, não apenas por cores; o pico e os níveis do perfil têm rótulos de texto.",
    },
    {
      need: "dyslexia",
      alternative:
        "Cada cálculo segue o mesmo padrão de quatro linhas: a relação, a substituição com unidades, o resultado em quilojoules e o sinal com seu motivo.",
    },
    {
      need: "motor",
      alternative:
        "Todas as respostas são digitadas ou selecionadas; nenhum diagrama precisa ser arrastado, desenhado ou redimensionado para completar a lição.",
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
        "Todas as explicações, exemplos, exercícios, avaliações e a descrição do perfil de reação são originais da OpenMind.",
    },
    {
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Escopo citado a partir do conteúdo curricular publicado de química do GCSE sobre mudanças de energia.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-10",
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
      lessonVersion: "1.1.0",
    },
  ],
};
