import type { AuthoredLesson } from "../../../lesson-contract";

// Portuguese draft of the chemistry equations lesson. The structure, IDs,
// equations, numbers, figures and original accepted answers are unchanged.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "equations-stoich",
  version: "1.0.0",
  subject: "chemistry",
  curriculum: {
    reference: "Química do ensino fundamental e médio, química quantitativa: equações químicas e mol",
    level: "Anos finais do ensino fundamental ao ensino médio",
    note: "Escopo citado a partir do conteúdo curricular publicado; nenhum texto de currículo é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Balancear uma equação química mudando apenas os números na frente. Explicar por que um número pequeno dentro de uma fórmula nunca pode mudar.",
      evidence:
        "Ao ver a queima do propano, o aluno escreve C₃H₈ + 5O₂ → 3CO₂ + 4H₂O e diz que trocar H₂O por H₂O₂ teria inventado outra substância, em vez de balancear a mesma reação.",
    },
    {
      statement:
        "Ler uma equação balanceada como uma razão de quantidades em mols. Ela não é uma receita em gramas.",
      evidence:
        "O aluno afirma que dois mols de hidrogênio produzem dois mols de água, e que a razão é de dois para dois, independentemente de quantos gramas forem usados.",
    },
    {
      statement:
        "Calcular a massa de um produto a partir da massa de um reagente. Usar a massa molar e a razão de quantidades.",
      evidence:
        "A partir de 4,4 g de propano, o aluno encontra 0,1 mol, usa a razão para chegar a 0,4 mol de água e responde 7,2 g, em vez de dobrar 4,4 g.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["atoms-elements", "linear-equations"],
    check: [
      {
        id: "d1",
        question: "Em uma reação química, o que acontece com os átomos?",
        answer:
          "Eles são reorganizados em novos grupos. Nenhum átomo é criado. Nenhum átomo é destruído. Por isso cada elemento precisa ter a mesma quantidade dos dois lados da equação.",
        targets: ["atoms-elements"],
      },
      {
        id: "d2",
        question: "Resolva 3x = 12 para x. Diga o que você fez dos dois lados.",
        answer: "x = 4. Os dois lados foram divididos por três.",
        targets: ["linear-equations"],
      },
    ],
  },

  introduction: {
    hook:
      "O fogão a gás queima metano com uma chama azul limpa. Uma caldeira com defeito queima o mesmo metano com uma chama amarela. Essa chama produz um gás que pode matar pessoas enquanto dormem. O combustível é o mesmo. O ar não é. A quantidade de oxigênio que chegou à chama mudou o produto.",
    why:
      "A química tem uma afirmação central sobre os átomos. Uma reação nunca os cria. Nunca os destrói. Apenas os reorganiza. Uma equação precisa registrar isso. Quando o registro está correto, a equação diz mais. Ela diz quanto de cada substância é necessário e quanto é produzido. Uma fábrica, uma caldeira e um pulmão dependem disso.",
  },

  explanation: [
    {
      heading: "Uma equação registra a conservação dos átomos",
      paragraphs: [
        "Uma equação química balanceada mostra os mesmos átomos antes e depois da reação. A contagem não muda. Só muda a organização dos átomos. A queima do metano é escrita como CH₄ + 2O₂ → CO₂ + 2H₂O. Conte o carbono: um átomo de cada lado. Conte o hidrogênio: quatro átomos de cada lado. Conte o oxigênio: quatro átomos de cada lado. Assim, a equação registra uma regra sobre a matéria. A matéria nunca é criada em uma reação. Também nunca é destruída. Por isso você pode conferir uma equação sem saber como a reação acontece. Conte cada elemento dos dois lados, um elemento por vez. Se uma contagem for diferente, a equação inventou ou perdeu matéria. Nenhuma reação real faz isso. Essa conferência também é como uma prova corrige uma resposta de balanceamento. O propano, C₃H₈, precisa de cinco O₂ para formar três CO₂ e quatro H₂O. O carbono é três e três. O hidrogênio é oito e oito. O oxigênio é dez e dez.",
        "Os números em uma equação também são um plano para um processo real. O fogão a gás queima metano com bastante ar e produz uma chama azul. Uma caldeira com defeito queima o mesmo metano com pouco ar. Essa chama amarela produz monóxido de carbono, que pode matar pessoas enquanto dormem. O combustível não mudou. A quantidade de oxigênio que chegou à chama mudou. Uma equação balanceada é o registro. Ela mostra qual produto uma dada quantidade de ar pode produzir.",
      ],
    },
    {
      heading: "Um número na frente muda a quantidade. Um número dentro muda a substância.",
      paragraphs: [
        "O número na frente de uma fórmula é chamado de coeficiente. Ele multiplica a espécie inteira. Dois O₂ significam quatro átomos de oxigênio, não dois. O número pequeno dentro de uma fórmula é um subscrito. Esse número pertence à própria substância. H₂O é água. H₂O₂ é peróxido de hidrogênio, a água oxigenada. Ambas são substâncias reais, então um subscrito nunca é algo que você pode mudar. Trocar H₂O por H₂O₂ significa balancear outra reação. A contagem de átomos coincide e a química é falsa. Isso deixa uma única mudança permitida, e só uma. Colocar um coeficiente na frente de uma fórmula inteira, ou mudar um coeficiente. Continue até que cada elemento coincida dos dois lados. Pense nisso como álgebra com átomos. Você está procurando multiplicadores inteiros. O menor conjunto de números inteiros é a resposta que uma prova costuma pedir. Um coeficiente que não fica inteiro geralmente significa que a equação precisa ser dobrada. Trocar O₂ por O₃ cria ozônio em vez de oxigênio. A contagem pode coincidir. As substâncias estão erradas.",
      ],
    },
    {
      heading: "Uma equação balanceada é uma razão de quantidades",
      paragraphs: [
        "Os coeficientes dão a razão em que as partículas reagem. Dois H₂ mais um O₂ formam dois H₂O. Duas moléculas de H₂ reagem com uma molécula de O₂ e formam duas moléculas de água. Se você contar em mols, a razão é idêntica. Um mol é um número fixo e muito grande de partículas. A razão é uma razão de quantidades. Nunca é uma razão de massas. Um mol de moléculas de oxigênio tem massa de 32 g. Um mol de moléculas de hidrogênio tem massa de 2 g. Então a razão em mols e a razão em massa são números totalmente diferentes. Misturá-las é o erro mais comum neste tema.",
        "A razão também supõe que os dois reagentes estejam presentes nas quantidades certas. O reagente que acaba primeiro é o reagente limitante. Ele decide quanto produto pode se formar. O outro reagente está em excesso, e parte dele sobra. Procure essa informação na questão antes de calcular. Uma questão pode dar as quantidades de dois reagentes. Calcule os mols de cada um. Depois compare cada um com a razão da equação.",
      ],
    },
    {
      heading: "Massa e mols são ligados por uma divisão",
      paragraphs: [
        "Um mol contém o número de Avogadro de partículas. Esse número é fixo e muito grande. A massa de um mol, em gramas, é a massa molar. A água tem massa molar de 18. Então um mol de água pesa 18 g. Uma divisão leva de uma massa a uma quantidade. Mols é igual a massa dividida pela massa molar. A razão da equação então leva você à outra substância. Uma multiplicação leva você de volta a gramas. Pegue 4,4 g de propano. Divida por 44 e você tem 0,1 mol. A equação dá quatro mols de água para cada mol de propano. Então você tem 0,4 mol de água. Multiplique por 18 e a resposta é 7,2 g. Dobrar 4,4 g estaria errado, porque a razão conta partículas. Escreva os três passos antes de substituir um número. Assim as unidades continuam corretas. Se você nunca dividiu, ainda tem gramas. A razão precisa de mols.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.equation",
      body:
        "C representa carbono; H representa hidrogênio; O representa oxigênio, sem unidade. A equação mostra que 1 CH₄ reage com 2 O₂ e forma 1 CO₂ e 2 H₂O, com os mesmos átomos dos dois lados.",
      notation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
      caption:
        "Os coeficientes são as quantidades: com 2 O₂ o oxigênio fica equilibrado. Se trocar o coeficiente ou o subscrito de uma fórmula, a equação deixa de representar a mesma reação.",
    },
    {
      id: "r2",
      kind: "chemistry.equation",
      body:
        "C representa carbono; H representa hidrogênio; O representa oxigênio, sem unidade. A equação mostra que 1 C₃H₈ reage com 5 O₂ e forma 3 CO₂ e 4 H₂O, com 10 átomos de oxigênio dos dois lados.",
      notation: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
      caption:
        "O carbono obriga três CO₂. O hidrogênio obriga quatro H₂O. O oxigênio fica para contar. Três vezes dois mais quatro vezes um dá dez átomos de oxigênio. Isso é cinco moléculas de O₂.",
    },
    {
      id: "r3",
      kind: "chemistry.particle-model",
      body:
        "C representa carbono; H representa hidrogênio; O representa oxigênio, sem unidade. A figura mostra 1 CH₄ e 2 O₂ à esquerda e 1 CO₂ e 2 H₂O à direita, com os átomos apenas reorganizados.",
      notation: "1 CH₄ + 2 O₂ → 1 CO₂ + 2 H₂O (contagem de partículas)",
      caption:
        "Nada é criado. Nada desaparece. Os átomos são reorganizados. A equação química comprime essa imagem em uma linha.",
    },
    {
      id: "r4",
      kind: "chemistry.calculation",
      body: "n representa a quantidade em mol; m representa a massa em g; Mᵣ representa a massa molar relativa, sem unidade. A sequência mostra os três passos: dividir a massa pela massa molar, aplicar a razão da equação e multiplicar pela outra massa molar.",
      notation: "n = m / Mᵣ  →  razão da equação balanceada  →  m = n × Mᵣ",
      caption:
        "Divida pela massa molar para chegar aos mols. Aplique a razão da equação. Multiplique pela outra massa molar para voltar aos gramas. Pular o primeiro passo é o erro que esta legenda evita.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Balanceie a equação da queima do propano: C₃H₈ + O₂ → CO₂ + H₂O.",
      steps: [
        {
          move: "Balanceie o carbono primeiro. Três carbonos à esquerda precisam de três CO₂ à direita.",
          why:
            "O carbono aparece em apenas um produto. Então seu coeficiente pode ser fixado de uma vez. Começar por um elemento que aparece em vários lugares deixa cada passo seguinte provisório.",
        },
        {
          move: "Balanceie o hidrogênio depois. Oito hidrogênios à esquerda precisam de quatro H₂O.",
          why:
            "Cada molécula de água contém dois átomos de hidrogênio. Quatro moléculas de água contêm oito. O hidrogênio também aparece em apenas um produto. Então esse coeficiente também fica fixo.",
        },
        {
          move: "Conte o oxigênio por último. Três CO₂ contêm seis átomos. Quatro H₂O contêm mais quatro. São necessários dez, então cinco O₂.",
          why:
            "O oxigênio aparece nos dois produtos. Então só pode ser contado depois que os outros estão definidos. Cinco O₂ fornecem dez átomos. Isso coincide com o lado direito.",
        },
      ],
      answer: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
    },
    {
      id: "w2",
      prompt:
        "Que massa de água é produzida quando 4,4 g de propano queimam completamente? A massa molar do propano é 44 e a da água é 18.",
      steps: [
        {
          move: "Transforme a massa de propano em mols. 4,4 dividido por 44 é 0,1 mol.",
          why:
            "A razão é de quantidades, não de gramas. Então o primeiro trabalho é sempre chegar aos mols. Dividir pela massa molar é o único caminho a partir dos gramas.",
        },
        {
          move: "Use a razão. Um mol de propano forma quatro mols de água. Então 0,1 mol forma 0,4 mol.",
          why:
            "O coeficiente da água é quatro. O do propano é um. Então cada mol de propano forma quatro mols de água. A razão não depende da quantidade inicial.",
        },
        {
          move: "Volte para a massa. 0,4 mol vezes 18 é 7,2 g.",
          why:
            "Mols vezes massa molar dão gramas. Multiplicar 4,4 g por quatro estaria errado. Quatro é uma razão de quantidades. Moléculas de água são mais leves que moléculas de propano.",
        },
      ],
      answer: "7,2 g de água",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Você balanceia uma equação mudando os números pequenos dentro das fórmulas.",
      whyItFails:
        "Um subscrito faz parte da identidade da substância. H₂O transformado em H₂O₂ equilibra o hidrogênio. Também deixa de descrever a água. O peróxido de hidrogênio é outro composto, com outras propriedades. A equação ficaria balanceada e falsa.",
      correction:
        "Balanceie com coeficientes na frente das fórmulas inteiras. A substância fixa sua fórmula. Você escolhe apenas quantas delas existem.",
      contrast: {
        wrong: "CH₄ + O₂ → CO₂ + H₂O₂ (balanceada editando um subscrito)",
        right: "CH₄ + 2O₂ → CO₂ + 2H₂O (balanceada com coeficientes)",
      },
    },
    {
      id: "m2",
      belief: "A equação está balanceada se os dois lados tiverem o mesmo número de moléculas.",
      whyItFails:
        "Contar moléculas não é contar átomos. Um propano e cinco moléculas de oxigênio formam oito moléculas de produto. As contagens de átomos continuam iguais. O erro inverso é igualmente fácil. Contagens iguais de moléculas podem esconder contagens diferentes de átomos. Moléculas têm tamanhos diferentes.",
      correction:
        "Conte cada elemento separadamente dos dois lados. A conferência é por elemento, nunca por espécie.",
      contrast: {
        wrong: "uma molécula de cada lado, então está balanceada",
        right: "um carbono, quatro hidrogênios e quatro oxigênios de cada lado, então está balanceada",
      },
    },
    {
      id: "m3",
      belief: "Os coeficientes são massas. Então 4,4 g de propano formam quatro vezes mais água.",
      whyItFails:
        "Os coeficientes contam partículas. Partículas diferentes têm massas diferentes. Quatro mols de água pesam 72 gramas. Um mol de propano pesa 44 gramas. Então a razão de massa não é de quatro para um. Tratar uma razão em mols como razão em massa dá o tamanho e as unidades errados.",
      correction:
        "Transforme em mols primeiro. Aplique a razão. Depois volte para massa. Os três passos não são opcionais. Cada um muda a unidade que você tem.",
      contrast: {
        wrong: "4,4 g × 4 = 17,6 g de água",
        right: "4,4 g → 0,1 mol → 0,4 mol → 7,2 g de água",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Balanceie: H₂ + O₂ → H₂O.",
      hint:
        "Conte os átomos de oxigênio à esquerda primeiro: há dois em uma molécula de O₂, então o lado direito também precisa fornecer dois.",
      answer: "2H₂ + O₂ → 2H₂O",
      feedback: {
        correct:
          "Duas moléculas de água respondem pelos dois átomos de oxigênio, e os quatro átomos de hidrogênio à direita são equilibrados por dois H₂ à esquerda.",
        incorrect:
          "Se você escreveu H₂ + O₂ → H₂O, a contagem de oxigênio é dois à esquerda e um à direita. Só os coeficientes podem mudar.",
      },
    },
    {
      id: "p2",
      prompt: "Quantos mols de água são produzidos quando 4 mols de hidrogênio queimam em oxigênio em excesso?",
      hint: "Use a equação balanceada 2H₂ + O₂ → 2H₂O e compare os coeficientes do hidrogênio e da água.",
      answer: "4 mols de água",
      feedback: {
        correct:
          "Os coeficientes do hidrogênio e da água são ambos dois, então a razão é de um para um e quatro mols formam quatro mols.",
        incorrect:
          "Se você respondeu oito, multiplicou pelo coeficiente em vez de usar a razão. O coeficiente dá a proporção, não um multiplicador para aplicar duas vezes.",
      },
    },
    {
      id: "p3",
      prompt:
        "Que massa de dióxido de carbono é produzida quando 12 g de carbono queimam completamente? A massa molar do dióxido de carbono é 44.",
      hint:
        "Carbono tem 12 g por mol. Encontre os mols de carbono e depois use C + O₂ → CO₂ para a razão.",
      answer: "44 g de dióxido de carbono",
      feedback: {
        correct:
          "Doze gramas de carbono são um mol, a razão é de um para um, e um mol de dióxido de carbono tem massa de quarenta e quatro gramas.",
        incorrect:
          "Verifique se você somou a massa de oxigênio à massa de carbono por acidente e depois multiplicou também. O caminho é gramas para mols, razão, mols para gramas.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Um aluno balanceia a queima do metano como CH₄ + O₂ → CO₂ + H₂O₂. As contagens de átomos coincidem. Explique por que a equação continua errada.",
      modelAnswer:
        "A troca do subscrito transforma água em peróxido de hidrogênio. Essa é outra substância. O balanceamento não pode mudar quais produtos químicos estão presentes. Então a fórmula continua H₂O. O coeficiente na frente dela sobe para dois. A equação corrigida é CH₄ + 2O₂ → CO₂ + 2H₂O.",
      marking: [
        "Afirma que um subscrito faz parte da identidade da substância e que H₂O₂ é outro composto.",
        "Afirma que apenas os coeficientes podem mudar no balanceamento.",
        "Dá a equação balanceada correta com o coeficiente dois na frente de H₂O e O₂.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "8,8 g de propano queimam completamente. Que massa de dióxido de carbono é produzida? A massa molar do propano é 44. A do dióxido de carbono é 44.",
      modelAnswer:
        "8,8 g de propano são 0,2 mol. A equação C₃H₈ + 5O₂ → 3CO₂ + 4H₂O dá três mols de dióxido de carbono por mol de propano, então 0,6 mol de dióxido de carbono é produzido. A 44 g por mol, isso é 26,4 g.",
      marking: [
        "Converte a massa de propano em mols dividindo por 44.",
        "Usa a razão de coeficientes de três para um da equação balanceada.",
        "Converte os mols de dióxido de carbono de volta em massa e indica a unidade.",
      ],
      check: {
        accepted: [
          "26.4 g", "26.4g", "26.40 g", "26.40g",
          "8.8 g of propane is 0.2 mol. The equation C₃H₈ + 5O₂ → 3CO₂ + 4H₂O gives three moles of carbon dioxide per mole of propane, so 0.6 mol of carbon dioxide is produced. At 44 g per mole that is 26.4 g.",
          "8,8 g de propano são 0,2 mol. A equação C₃H₈ + 5O₂ → 3CO₂ + 4H₂O dá três mols de dióxido de carbono por mol de propano, então 0,6 mol de dióxido de carbono é produzido. A 44 g por mol, isso é 26,4 g.",
        ],
      },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "32 g de metano queimam completamente. Que massa de dióxido de carbono é produzida? A massa molar do metano é 16 e a do dióxido de carbono é 44.",
      modelAnswer:
        "32 g de metano são 32 ÷ 16 = 2 mol. A equação CH₄ + 2O₂ → CO₂ + 2H₂O dá um mol de dióxido de carbono por mol de metano, então são produzidos 2 mol de dióxido de carbono. A 44 g por mol, isso é 2 × 44 = 88 g.",
      marking: [
        "Converte a massa de metano em mols dividindo por 16 para obter 2 mol.",
        "Usa a razão de 1 para 1 entre o metano e o dióxido de carbono da equação balanceada.",
        "Converte os mols em massa e indica 88 g.",
      ],
      check: {
        accepted: [
          "88 g", "88g", "88.0 g", "88.0g", "88",
          "32 g of methane is 32 ÷ 16 = 2 mol. The equation CH₄ + 2O₂ → CO₂ + 2H₂O gives one mole of carbon dioxide for each mole of methane, so 2 mol of carbon dioxide is produced. At 44 g per mole that is 2 × 44 = 88 g.",
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Em uma sala mal ventilada, um aquecedor queima metano com pouco ar, produzindo monóxido de carbono e água em vez de dióxido de carbono e água. Escreva a equação balanceada da queima do metano até monóxido de carbono. Explique por que um combustível pode dar dois produtos.",
      whyItTransfers:
        "O aluno precisa construir uma equação para uma reação que não foi mostrada na lição e explicar a mudança de produto em termos da quantidade de reagente. É o mesmo raciocínio de conservação aplicado a um caso desconhecido, que é exatamente o que a segurança com combustão exige.",
      answer:
        "2CH₄ + 3O₂ → 2CO + 4H₂O. Com menos oxigênio disponível, cada carbono só consegue chegar ao monóxido de carbono, e não ao dióxido de carbono, então os produtos mudam enquanto os átomos continuam conservados.",
      marking: [
        "Dá uma equação balanceada com o mesmo número de cada elemento dos dois lados.",
        "Afirma que os produtos dependem de quanto oxigênio está disponível.",
        "Explica a diferença pela quantidade de oxigênio, não pela mudança do combustível.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Balanceie: Fe + O₂ → Fe₂O₃.",
      answer: "4Fe + 3O₂ → 2Fe₂O₃",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Explique por que os coeficientes de uma equação balanceada não podem ser usados como razão de massa.",
      answer:
        "Eles contam partículas ou mols, e partículas diferentes têm massas diferentes, então a razão de massa é diferente da razão em mols, a menos que as substâncias tenham massa molar igual por acaso.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "24 g de magnésio queimam em oxigênio. Que massa de óxido de magnésio se forma? O magnésio é 24 e o óxido de magnésio é 40.",
      answer: "Um mol de magnésio forma um mol de óxido de magnésio, então 40 g.",
      when: "month-later",
    },
  ],

  summary: [
    "Uma equação balanceia os átomos, porque uma reação os conserva.",
    "Um coeficiente muda a quantidade. Um subscrito muda a substância.",
    "Uma equação balanceada é uma razão de mols, não uma razão de massas.",
    "O trabalho quantitativo tem três passos: massa para mols, razão, mols para massa.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "As fórmulas são anunciadas elemento por elemento, com os subscritos lidos como palavras — C H quatro — e os coeficientes são anunciados como 'duas moléculas de'.",
    },
    {
      need: "low-vision",
      alternative:
        "As equações aparecem em tamanho grande, com coeficientes e subscritos separados visualmente, para que um coeficiente nunca seja confundido com um subscrito.",
    },
    {
      need: "dyslexia",
      alternative:
        "O método de balanceamento é dado em uma ordem fixa — carbono, depois hidrogênio, depois oxigênio — repetida em todos os exemplos resolvidos.",
    },
    {
      need: "colour-vision",
      alternative:
        "O modelo de partículas identifica cada átomo com seu símbolo, em vez de depender apenas de cores.",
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
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Escopo citado a partir do conteúdo curricular publicado de química quantitativa do GCSE.",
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
