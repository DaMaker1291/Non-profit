import type { AuthoredLesson } from "../../../lesson-contract";

// Rascunho em português brasileiro — Batch 44. Nenhum professor nativo de
// português revisou esta versão.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "moles-calcs",
  version: "1.0.0",
  subject: "chemistry",
  curriculum: {
    reference:
      "GCSE Chemistry, química quantitativa: mol, massa molar relativa, concentração, massas reagentes e reagente limitante",
    level: "Etapa-chave 4 / GCSE",
    note:
      "Escopo citado a partir do conteúdo publicado de química quantitativa do GCSE. Todo texto de explicação, exemplo, exercício e avaliação é original; nenhum texto de especificação, questão de exame ou critério de correção é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Explicar o mol como uma contagem fixa de partículas. Usar a massa molar relativa para transformar uma massa em quantidade de matéria.",
      evidence:
        "O aluno calcula a massa molar relativa do NaOH como 40, converte 8,0 g em 0,20 mol e faz o cálculo inverso para recuperar 8,0 g a partir de 0,20 mol.",
    },
    {
      statement:
        "Calcular a quantidade de soluto em uma solução. Usar sua concentração e seu volume. Converter centímetros cúbicos em decímetros cúbicos primeiro.",
      evidence:
        "O aluno calcula que 25,0 cm³ de solução 0,100 mol/dm³ contêm 0,00250 mol, e explica por que usar 25 em vez de 0,0250 seria um erro de mil vezes.",
    },
    {
      statement:
        "Usar os coeficientes de uma equação balanceada como proporção em mols. Calcular a quantidade de produto formada.",
      evidence:
        "Para C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, o aluno converte 4,4 g de propano em 0,10 mol, aplica a proporção 1:4 à água e obtém 0,40 mol ou 7,2 g de água.",
    },
    {
      statement:
        "Encontrar o reagente limitante. Dividir cada quantidade pelo seu coeficiente e comparar. Usá-lo para calcular a maior quantidade de produto.",
      evidence:
        "Dados 4,0 mol de H₂ e 1,0 mol de O₂ para 2H₂ + O₂ → 2H₂O, o aluno identifica o oxigênio como limitante e calcula 2,0 mol de água, restando 2,0 mol de hidrogênio em excesso.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["atoms-elements", "compounds-mixtures", "proportion"],
    check: [
      {
        id: "d1",
        question:
          "O que a fórmula CO₂ diz sobre os átomos em uma molécula?",
        answer:
          "Uma molécula de CO₂ tem um átomo de carbono e dois átomos de oxigênio. Um índice pertence ao símbolo imediatamente antes dele. Então o 2 dobra só o oxigênio. Não dobra a fórmula inteira.",
        targets: ["atoms-elements"],
      },
      {
        id: "d2",
        question:
          "Um composto tem fórmula fixa. Uma mistura pode variar. Por que isso importa ao contar partículas?",
        answer:
          "A fórmula de um composto fixa a proporção de seus átomos. Uma unidade de fórmula sempre contém a mesma quantidade de cada tipo de átomo. Uma mistura pode conter proporções diferentes de suas partes. Então uma única fórmula de partícula não descreve uma mistura.",
        targets: ["compounds-mixtures"],
      },
      {
        id: "d3",
        question:
          "Uma receita usa 2 ovos para cada 200 g de farinha. O que significa chamar os ovos de ingrediente limitante?",
        answer:
          "O número de ovos determina quantas receitas completas você pode fazer. A farinha pode sobrar. Mais farinha não faz outra receita quando os ovos acabam. A quantidade limitante é consumida primeiro, na proporção que a receita pede.",
        targets: ["proportion"],
      },
    ],
  },

  introduction: {
    hook:
      "Você não consegue contar 6,02 × 10²³ partículas uma por uma. Mas consegue pesar uma amostra. O mol liga essas duas ações. É uma contagem fixa de partículas. A massa de um mol em gramas é igual à massa molar relativa da substância. Essa massa por mol é a massa molar, em gramas por mol. Assim um químico transforma uma leitura na balança em uma contagem de partículas. Depois a contagem volta a ser massa de produto.",
    why:
      "Todo cálculo químico faz o mesmo movimento. Primeiro obtenha a quantidade em mols. Depois use uma proporção. Uma massa, um volume de solução e uma equação balanceada não podem ser comparados como estão. O mol dá a eles uma unidade comum. Ele também decide o que uma reação pode formar. O reagente que acaba primeiro limita o produto. Isso é verdade por mais que você acrescente do outro reagente.",
  },

  explanation: [
    {
      heading: "Um mol é uma contagem que pode ser pesada",
      paragraphs: [
        "Um mol é uma quantidade de matéria. Ele contém 6,02 × 10²³ partículas. Esse número é a constante de Avogadro. Um mol não é uma massa nem um volume. É uma contagem. A unidade é grande porque os átomos são muito pequenos.",
        "O número foi escolhido por uma razão. A massa de um mol em gramas é igual à massa molar relativa. Um mol de carbono-12 tem 12 g. Um mol de água tem cerca de 18 g. Um mol de hidróxido de sódio tem 40 g. Cada amostra contém o mesmo número de unidades de fórmula. As massas são diferentes.",
        "A massa molar relativa é escrita Mᵣ. Some as massas atômicas relativas de cada átomo da fórmula. Para NaOH, Mᵣ = 23 + 16 + 1 = 40. Para CO₂, Mᵣ = 12 + 2 × 16 = 44. Um índice pertence ao átomo imediatamente antes dele. Então o 2 em CO₂ dobra só o oxigênio.",
        "Mᵣ é uma grandeza relativa. Não tem unidade. A massa molar é a massa de um mol. Sua unidade é g/mol. Seu número é igual ao de Mᵣ. A ligação é n = m ÷ M. Aqui n é mols, m é massa em gramas e M é massa molar. Confira a unidade: gramas ÷ gramas por mol deixa mols. Escrever Mᵣ com unidade mistura uma grandeza relativa com uma massa.",
      ],
    },
    {
      heading: "Trabalhe em mols, depois converta de volta para a unidade pedida",
      paragraphs: [
        "A maioria das questões dá uma grandeza e pede outra. Transforme a grandeza dada em mols primeiro. Depois use a ligação química. Depois transforme a resposta na unidade pedida. Essa ordem mantém a aritmética e a proporção separadas.",
        "Considere 8,0 g de hidróxido de sódio. Mᵣ = 40, então M = 40 g/mol. Depois n = 8,0 ÷ 40 = 0,20 mol. Volte pelo outro caminho: m = 0,20 × 40 = 8,0 g. O passo inverso é a conferência. Ele deve devolver a massa da questão.",
        "Uma questão de solução dá concentração e volume em vez de massa. Concentração é a quantidade de soluto em um decímetro cúbico de solução. Sua unidade é mol/dm³. Um decímetro cúbico é 1000 cm³. Então divida um volume em cm³ por 1000 primeiro. Depois use n = c × V, com V em dm³.",
        "Considere 25,0 cm³ de hidróxido de sódio 0,100 mol/dm³. V = 25,0 ÷ 1000 = 0,0250 dm³. Depois n = 0,100 × 0,0250 = 0,00250 mol. Usar 25 em vez de 0,0250 dá 2,5 mol. Isso é mil vezes maior para um volume tão pequeno.",
        "As mesmas ligações funcionam ao contrário. Para encontrar uma concentração, use c = n ÷ V. Para encontrar um volume, use V = n ÷ c. Escreva a unidade em cada substituição. Um número que está bem em uma unidade pode ser absurdo em outra.",
      ],
    },
    {
      heading: "A equação balanceada dá uma proporção em mols",
      paragraphs: [
        "Os coeficientes de uma equação balanceada dão a proporção em que as partículas reagem. Considere 2H₂ + O₂ → 2H₂O. Duas moléculas de hidrogênio encontram uma molécula de oxigênio. Formam duas moléculas de água. Aumente a escala e a proporção é a mesma. Dois mols de hidrogênio reagem com um mol de oxigênio. Formam dois mols de água.",
        "Os coeficientes não são massas. Dois mols de H₂ têm massa de cerca de 4 g. Um mol de O₂ tem massa de cerca de 32 g. Uma proporção de 4 para 32 é uma proporção de massas. Não é a proporção de reação. Converta cada massa em mols primeiro.",
        "Queimar propano é um exemplo completo. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. A proporção é 1 mol de propano para 5 mol de oxigênio. Ela dá 3 mol de dióxido de carbono e 4 mol de água. Considere 4,4 g de propano. Sua massa molar é 44 g/mol. Então n = 4,4 ÷ 44 = 0,10 mol. A proporção dá 0,40 mol de água. Sua massa é 0,40 × 18 = 7,2 g.",
        "A proporção pertence à equação balanceada. Não pertence à amostra. Uma massa diferente de propano muda os mols que reagem. Não muda a proporção 1:4. Balanceie a equação primeiro. Uma equação desbalanceada não dá uma proporção confiável.",
      ],
    },
    {
      heading: "O reagente limitante acaba primeiro",
      paragraphs: [
        "Muitas vezes os reagentes não são fornecidos na proporção exata. Um deles é consumido primeiro. Esse reagente é o reagente limitante. Ele limita a quantidade de produto. O outro reagente está em excesso. Parte dele sobra. O reagente limitante não é sempre o de menor massa. Nem sempre o de menos mols.",
        "Divida a quantidade de cada reagente pelo seu coeficiente. O menor quociente marca o reagente limitante. Considere 2H₂ + O₂ → 2H₂O com 4,0 mol de H₂ e 1,0 mol de O₂. O hidrogênio dá 4,0 ÷ 2 = 2,0. O oxigênio dá 1,0 ÷ 1 = 1,0. O oxigênio tem o menor quociente. Então o oxigênio limita a reação. O produto é 2,0 mol de água. Depois sobram 2,0 mol de hidrogênio.",
        "Uma conferência rápida em palavras dá a mesma resposta. Dois mols de hidrogênio precisam de um mol de oxigênio. Quatro mols de hidrogênio precisariam de dois mols de oxigênio. Só há um. Então o oxigênio acaba primeiro. Essa conferência é mais fácil de dizer. A comparação dividida pelo coeficiente funciona em todos os casos.",
        "Quando você tiver o reagente limitante, use sua quantidade com a proporção. Não some os produtos dos dois reagentes. Não use a quantidade em excesso como se toda ela tivesse reagido. O reagente que acaba fixa o máximo de produto.",
      ],
    },
    {
      heading: "Confira a unidade, a ordem de grandeza e o cálculo inverso",
      paragraphs: [
        "Três conferências pegam a maioria dos erros com mols. Primeira, a unidade. Gramas ÷ massa molar dá mols. Concentração × volume em dm³ dá mols. Mols × massa molar dá gramas. Segunda, o tamanho. Alguns gramas de um composto geralmente são uma fração de mol. Terceira, o inverso. Multiplique sua resposta de volta e veja se o valor inicial retorna.",
        "Mantenha a conversão de volume fora da proporção. Mudar 25,0 cm³ para 0,0250 dm³ é um passo de medição. Aplicar os coeficientes é um passo químico. Uma linha sem rótulo esconde qual passo deu errado.",
        "Arredonde só no final. Dê a unidade que a questão pede. 0,0025 mol é claro. 0,0025 sozinho poderia ser massa, volume ou contagem. Uma resposta de concentração precisa de mol/dm³. Uma resposta de massa precisa de gramas. Uma resposta de quantidade precisa de mols.",
        "Por fim, pergunte se a resposta faz sentido químico. Uma reação não pode formar mais produto do que o reagente limitante permite. Uma solução não pode conter mais soluto do que você colocou. Uma massa não aparece do nada. Os números e a química devem concordar.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.formula",
      body:
        "n é quantidade em mol; m é massa em g; M é massa molar em g/mol; Mᵣ é massa molar relativa, sem unidade; g é grama. A fórmula mostra n = m ÷ M: quantidade é massa sobre massa molar.",
      notation: "n = m ÷ M        m = n × M        M em g/mol        Mᵣ é adimensional",
      caption:
        "Para o hidróxido de sódio, Mᵣ = 23 + 16 + 1 = 40; então M = 40 g/mol. Depois 8,0 g ÷ 40 g/mol = 0,20 mol e, voltando, 0,20 mol × 40 g/mol = 8,0 g.",
    },
    {
      id: "r2",
      kind: "chemistry.formula",
      body:
        "c representa a concentração em mol/dm³; n representa a quantidade em mol; V representa o volume em dm³ (decímetros ao cubo). A fórmula mostra que c = n ÷ V relaciona concentração, quantidade e volume.",
      notation: "c = n ÷ V        n = c × V        V em dm³        cm³ ÷ 1000 = dm³",
      caption:
        "25,0 cm³ = 0,0250 dm³. Então 0,100 mol/dm³ × 0,0250 dm³ = 0,00250 mol. Usar 25 dm³ seria mil vezes maior.",
    },
    {
      id: "r3",
      kind: "chemistry.equation",
      body:
        "C representa carbono; H representa hidrogênio; O representa oxigênio, sem unidade. A equação mostra que 1 mol de C₃H₈ reage com 5 mol de O₂ e produz 3 mol de CO₂ e 4 mol de H₂O.",
      notation:
        "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O       1 mol : 5 mol : 3 mol : 4 mol",
      caption:
        "4,4 g de propano são 0,10 mol, porque a massa molar do C₃H₈ é 44 g/mol. A proporção 1:4 dá 0,40 mol de água, que é 7,2 g.",
    },
    {
      id: "r4",
      kind: "chemistry.particle-model",
      body:
        "C, H e O representam carbono, hidrogênio e oxigênio, sem unidade. Um mol mostra 6,02 × 10²³ partículas: o fator 10²³ é uma potência de dez, mas cada substância tem massa molar diferente.",
      notation:
        "1 mol H₂O = 6,02 × 10²³ unidades de fórmula ≈ 18 g   ·   1 mol CO₂ = 6,02 × 10²³ unidades de fórmula ≈ 44 g",
      caption:
        "A contagem é a mesma. A massa de cada partícula não. Então um mol liga uma contagem de partículas a uma massa que se pode pesar. Não é uma massa fixa.",
    },
    {
      id: "r5",
      kind: "chemistry.calculation",
      body:
        "H representa hidrogênio; O representa oxigênio, elementos com massa atômica própria, sem unidade. A conta mostra que, dividindo cada quantidade pelo coeficiente, O₂ dá 1,0 e H₂ dá 2,0, então O₂ é o reagente limitante e formam-se 2,0 mol de H₂O.",
      notation:
        "2H₂ + O₂ → 2H₂O   ·   4,0 mol H₂ ÷ 2 = 2,0   ·   1,0 mol O₂ ÷ 1 = 1,0   ·   O₂ é limitante   ·   2,0 mol H₂O formam",
      caption:
        "O oxigênio acaba primeiro. Então o produto para em 2,0 mol, embora ainda haja hidrogênio. Os 2,0 mol de hidrogênio que sobram são o excesso.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Encontre o número de mols em 8,0 g de hidróxido de sódio, NaOH. Use Na = 23, O = 16 e H = 1. Depois encontre a massa de 0,20 mol de NaOH.",
      steps: [
        {
          move:
            "Some as massas atômicas relativas de cada átomo da fórmula para obter a massa molar relativa.",
          why:
            "NaOH tem um sódio, um oxigênio e um hidrogênio. Então 23 + 16 + 1 = 40. A massa molar relativa é 40, sem unidade. A massa molar é 40 g/mol. Essa é a massa de um mol.",
        },
        {
          move:
            "Divida a massa pela massa molar. Aqui n = m ÷ M = 8,0 ÷ 40.",
          why:
            "Confira a unidade: gramas ÷ gramas por mol = mols. Dividir pela massa molar transforma uma massa em contagem de partículas. Você pode pesar essa massa em uma balança.",
        },
        {
          move:
            "Você obtém n = 0,20 mol. Depois faça o passo inverso para a segunda parte.",
          why:
            "0,20 × 40 = 8,0 g. Recuperar a massa inicial mostra que a divisão e a massa molar concordam.",
        },
      ],
      answer:
        "Mᵣ(NaOH) = 23 + 16 + 1 = 40. Então M = 40 g/mol. 8,0 g ÷ 40 g/mol = 0,20 mol. A massa de 0,20 mol é 0,20 mol × 40 g/mol = 8,0 g.",
    },
    {
      id: "w2",
      prompt:
        "Uma solução tem concentração 0,100 mol/dm³. Encontre a quantidade de soluto em 25,0 cm³ da solução.",
      steps: [
        {
          move:
            "Mude o volume de centímetros cúbicos para decímetros cúbicos.",
          why:
            "A concentração está em mol/dm³. Então o volume deve estar em dm³. Um dm³ é 1000 cm³. Então 25,0 cm³ = 0,0250 dm³.",
        },
        {
          move:
            "Multiplique concentração por volume: n = c × V.",
          why:
            "0,100 mol/dm³ × 0,0250 dm³ dá 0,00250 mol. As unidades dm³ se cancelam. Sobram os mols.",
        },
        {
          move:
            "Confira o tamanho e o cálculo inverso.",
          why:
            "Um volume pequeno de uma solução fraca deve conter uma quantidade pequena. Divida 0,00250 por 0,0250 para obter 0,100 mol/dm³. É a concentração com que você começou.",
        },
      ],
      answer:
        "25,0 cm³ = 0,0250 dm³. n = 0,100 × 0,0250 = 0,00250 mol.",
    },
    {
      id: "w3",
      prompt:
        "A equação é 2H₂ + O₂ → 2H₂O. Você mistura 4,0 mol de hidrogênio com 1,0 mol de oxigênio. Encontre o reagente limitante. Calcule a maior quantidade de água formada. Quanto hidrogênio sobra?",
      steps: [
        {
          move:
            "Divida a quantidade de cada reagente pelo seu coeficiente.",
          why:
            "Hidrogênio: 4,0 ÷ 2 = 2,0. Oxigênio: 1,0 ÷ 1 = 1,0. O menor quociente marca o reagente que acaba primeiro. É o oxigênio.",
        },
        {
          move:
            "Use a quantidade limitante com a proporção do produto.",
          why:
            "Um mol de O₂ forma dois mols de H₂O. Então 1,0 mol de O₂ forma 2,0 mol de H₂O. O oxigênio limita o produto, não a maior quantidade de hidrogênio.",
        },
        {
          move:
            "Subtraia o hidrogênio que reagiu do hidrogênio fornecido.",
          why:
            "Dois mols de H₂ reagem com um mol de O₂. Então 2,0 mol de H₂ são usados. De 4,0 mol, sobram 2,0 mol de hidrogênio em excesso.",
        },
      ],
      answer:
        "O oxigênio é limitante, porque 1,0 ÷ 1 é menor que 4,0 ÷ 2. A reação forma 2,0 mol de água. Sobram 2,0 mol de hidrogênio sem reagir.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Um mol é uma massa, então um mol de toda substância tem a mesma massa.",
      whyItFails:
        "Um mol é uma contagem de 6,02 × 10²³ partículas. Não é uma massa fixa. Um mol de carbono-12 tem 12 g. Um mol de água tem cerca de 18 g. Suas partículas têm massas diferentes. A contagem é a mesma. A massa de cada partícula não.",
      correction:
        "Mantenha contagem e massa separadas. Um mol sempre contém o número de Avogadro de partículas. Sua massa em gramas é igual à massa molar relativa dessa substância.",
      contrast: {
        wrong:
          "um mol de qualquer substância pesa o mesmo porque um mol é uma massa",
        right:
          "um mol contém o mesmo número de partículas, mas sua massa é igual à massa molar relativa da substância em gramas",
      },
    },
    {
      id: "m2",
      belief:
        "Os coeficientes de uma equação balanceada podem ser usados diretamente como proporção de massas.",
      whyItFails:
        "Os coeficientes contam partículas, não gramas. Dois mols de hidrogênio têm cerca de 4 g. Um mol de oxigênio tem cerca de 32 g. Então a proporção de massas não é 2 para 1. Usar massas como coeficientes dá o produto errado.",
      correction:
        "Converta cada massa em mols primeiro. Aplique a proporção dos coeficientes às quantidades. Depois converta o produto de volta para a unidade pedida.",
      contrast: {
        wrong:
          "2H₂ + O₂ → 2H₂O significa que 2 g de hidrogênio reagem com 1 g de oxigênio",
        right:
          "a equação significa que 2 mol de hidrogênio reagem com 1 mol de oxigênio; converta gramas em mols antes de usar essa proporção",
      },
    },
    {
      id: "m3",
      belief:
        "O reagente limitante é o de menor massa. Ou é o de menos mols.",
      whyItFails:
        "O reagente limitante acaba primeiro. Ele acaba na proporção que a equação precisa. Um reagente com quantidade menor ainda pode estar em excesso. Isso acontece quando a equação precisa de muito menos dele. Comparar quantidades brutas pode nomear o reagente errado.",
      correction:
        "Divida cada quantidade pelo seu coeficiente. Compare os quocientes. O menor quociente é o reagente limitante. Use sua quantidade para calcular o produto.",
      contrast: {
        wrong:
          "o oxigênio é limitante porque 1 mol é um número menor que 4 mol de hidrogênio",
        right:
          "o oxigênio é limitante porque 1,0 ÷ 1 é menor que 4,0 ÷ 2 quando os coeficientes entram",
      },
    },
    {
      id: "m4",
      belief:
        "Um volume em centímetros cúbicos pode ser substituído diretamente em n = c × V.",
      whyItFails:
        "Concentração é quantidade por decímetro cúbico. Não é por centímetro cúbico. Colocar 25,0 cm³ como 25 dm³ torna a resposta 1000 vezes maior. A aritmética só vale quando as unidades combinam.",
      correction:
        "Mude o volume para dm³ primeiro. Divida os centímetros cúbicos por 1000. Depois multiplique pela concentração em mol/dm³. A unidade de volume se cancela.",
      contrast: {
        wrong:
          "25,0 cm³ de 0,100 mol/dm³ contêm 0,100 × 25 = 2,5 mol",
        right:
          "25,0 cm³ = 0,0250 dm³, então a quantidade é 0,100 × 0,0250 = 0,00250 mol",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Calcule a massa molar relativa do carbonato de cálcio, CaCO₃. Use Ca = 40, C = 12 e O = 16. Depois calcule a quantidade em mols em 10,0 g de CaCO₃.",
      hint:
        "Some um cálcio, um carbono e três oxigênios. Depois divida a massa pelo total.",
      answer:
        "Mᵣ(CaCO₃) = 40 + 12 + 3 × 16 = 100, então M = 100 g/mol. n = 10,0 ÷ 100 = 0,10 mol.",
      feedback: {
        correct:
          "Correto. Os três oxigênios contribuem com 48, então a massa molar é 100 g/mol e 10,0 g são 0,10 mol.",
        incorrect:
          "Confira o índice do oxigênio: CaCO₃ tem três átomos de oxigênio, contribuindo com 3 × 16 = 48. A massa molar é 40 + 12 + 48 = 100 g/mol, então divida 10,0 por 100.",
      },
    },
    {
      id: "p2",
      prompt:
        "Uma solução contém 0,0500 mol de soluto em 250 cm³ de solução. Calcule sua concentração em mol/dm³.",
      hint:
        "Converta 250 cm³ para dm³ antes de dividir a quantidade pelo volume.",
      answer:
        "250 cm³ = 0,250 dm³. c = n ÷ V = 0,0500 ÷ 0,250 = 0,200 mol/dm³.",
      feedback: {
        correct:
          "Correto. O volume é 0,250 dm³, e dividir 0,0500 mol por ele dá 0,200 mol/dm³.",
        incorrect:
          "Não divida por 250. Converta o volume primeiro: 250 cm³ = 0,250 dm³, depois divida 0,0500 por 0,250.",
      },
    },
    {
      id: "p3",
      prompt:
        "Para C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, 0,10 mol de propano queima completamente. Calcule a quantidade de dióxido de carbono formada e sua massa. Considere M(CO₂) = 44 g/mol.",
      hint:
        "O coeficiente do CO₂ é 3, enquanto o do propano é 1. Aplique essa proporção antes de converter em massa.",
      answer:
        "A proporção de propano para dióxido de carbono é 1:3, então 0,10 mol de propano dá 0,30 mol de CO₂. Sua massa é 0,30 mol × 44 g/mol = 13,2 g.",
      feedback: {
        correct:
          "Correto. Multiplique por 3 para a proporção em mols, depois por 44 para a massa.",
        incorrect:
          "A equação produz três mols de CO₂ para cada mol de propano. Use 0,10 × 3 = 0,30 mol, depois multiplique por 44 g/mol.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Encontre a quantidade em mols em 5,0 g de carbonato de cálcio, CaCO₃. Use M = 100 g/mol.",
      modelAnswer: "0,050 mol",
      marking: [
        "Usa n = massa ÷ massa molar.",
        "Substitui 5,0 g e 100 g/mol; a unidade g/mol pertence à massa molar M.",
        "Dá 0,050 mol com a unidade.",
      ],
      check: {
        accepted: ["0.050 mol", "0.05 mol", "0.050", "0.05", "0,050 mol", "0,05 mol", "0,050", "0,05"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Encontre a quantidade de soluto em 40,0 cm³ de solução 0,250 mol/dm³. Dê a resposta em mols e mostre a conversão do volume.",
      modelAnswer: "0,0100 mol",
      marking: [
        "Converte 40,0 cm³ em 0,0400 dm³ dividindo por 1000.",
        "Usa n = c × V = 0,250 × 0,0400.",
        "Dá 0,0100 mol com a unidade.",
      ],
      check: {
        accepted: ["0.0100 mol", "0.01 mol", "0.0100", "0.01", "0,0100 mol", "0,01 mol", "0,0100", "0,01"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "A equação é 2H₂ + O₂ → 2H₂O. Você mistura 4,0 mol de hidrogênio com 1,0 mol de oxigênio. Encontre o reagente limitante. Calcule a maior quantidade de água formada. Diga por que o outro reagente está em excesso.",
      modelAnswer:
        "Divida cada quantidade pelo seu coeficiente. O hidrogênio dá 4,0 ÷ 2 = 2,0. O oxigênio dá 1,0 ÷ 1 = 1,0. O oxigênio tem o menor quociente. Então o oxigênio é limitante. Um mol de oxigênio forma dois mols de água. Então formam-se 2,0 mol de água. Dois mols de hidrogênio reagem com esse um mol de oxigênio. Isso deixa 2,0 mol dos 4,0 mol iniciais de hidrogênio sem usar. O hidrogênio está em excesso. Foi fornecido mais dele do que o oxigênio consegue usar.",
      marking: [
        "Divide a quantidade de cada reagente pelo seu coeficiente.",
        "Identifica o oxigênio como reagente limitante.",
        "Usa a proporção 1:2 de oxigênio para água para obter 2,0 mol de água.",
        "Explica que sobram 2,0 mol de hidrogênio porque só essa quantidade reagiu.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "12,0 g de magnésio reagem completamente com ácido clorídrico em excesso: Mg + 2HCl → MgCl₂ + H₂. Encontre a massa de hidrogênio formada. Use M(Mg) = 24 g/mol e M(H₂) = 2 g/mol.",
      modelAnswer:
        "A quantidade de magnésio é n = m ÷ M = 12,0 g ÷ 24 g/mol = 0,50 mol. A equação dá um mol de H₂ para cada mol de Mg. Então formam-se 0,50 mol de H₂. Sua massa é m = n × M = 0,50 mol × 2 g/mol = 1,0 g. O ácido está em excesso. Então o magnésio é o reagente limitante.",
      marking: [
        "Converte 12,0 g de Mg em 0,50 mol usando sua massa molar.",
        "Aplica a proporção 1:1 de Mg para H₂ para obter 0,50 mol de H₂.",
        "Converte 0,50 mol de H₂ em 1,0 g usando M(H₂) = 2 g/mol.",
        "Identifica o magnésio como limitante porque o ácido está em excesso.",
      ],
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt: "Qual é a massa de 0,25 mol de dióxido de carbono, CO₂? Considere M(CO₂) = 44 g/mol.",
      modelAnswer: "11 g",
      marking: [
        "Usa m = n × M.",
        "Substitui 0,25 mol e 44 g/mol para obter 11 g com a unidade.",
      ],
      check: { accepted: ["11 g", "11g", "11", "eleven grams", "onze gramas"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Um aluno tem 10,0 g de carbonato de cálcio, CaCO₃, e ácido clorídrico em excesso. A reação é CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O. Calcule a massa de dióxido de carbono que pode ser produzida. Use M(CaCO₃) = 100 g/mol e M(CO₂) = 44 g/mol.",
      whyItTransfers:
        "A lição usou a combustão do propano para ligar massa, mols e uma proporção de equação balanceada. Aqui o aluno deve aplicar a mesma cadeia a outra reação, com proporção 1:1 de gás e um reagente em excesso, em vez de repetir os números do propano.",
      answer:
        "10,0 g de CaCO₃ são 10,0 ÷ 100 = 0,10 mol. A equação dá um mol de CO₂ para cada mol de CaCO₃, então formam-se 0,10 mol de CO₂. Sua massa é 0,10 × 44 = 4,4 g. O ácido está em excesso, então não limita o produto; o carbonato de cálcio é o reagente limitante.",
      marking: [
        "Calcula a quantidade de CaCO₃ como 0,10 mol.",
        "Aplica a proporção 1:1 em mols para obter 0,10 mol de CO₂.",
        "Converte 0,10 mol de CO₂ em 4,4 g.",
        "Identifica o CaCO₃ como limitante porque o ácido está em excesso.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "Diga o que é um mol e explique por que um mol de água e um mol de dióxido de carbono têm massas diferentes.",
      answer:
        "Um mol é 6,02 × 10²³ partículas. Um mol de água tem massa de cerca de 18 g e um mol de dióxido de carbono tem massa de 44 g porque suas partículas têm massas molares relativas diferentes, embora o número de partículas seja o mesmo.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Calcule a quantidade de soluto em 50,0 cm³ de solução 0,200 mol/dm³.",
      answer:
        "50,0 cm³ = 0,0500 dm³. n = c × V = 0,200 × 0,0500 = 0,0100 mol.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Para N₂ + 3H₂ → 2NH₃, 2,0 mol de nitrogênio são misturados com 3,0 mol de hidrogênio. Identifique o reagente limitante e calcule a quantidade de amônia formada.",
      answer:
        "Nitrogênio: 2,0 ÷ 1 = 2,0. Hidrogênio: 3,0 ÷ 3 = 1,0. O hidrogênio é limitante. A equação dá dois mols de amônia para cada três mols de hidrogênio, então 3,0 mol de hidrogênio produzem 2,0 mol de amônia.",
      when: "month-later",
    },
  ],

  summary: [
    "Um mol é 6,02 × 10²³ partículas. Um mol tem massa em gramas igual à massa molar relativa. Essa massa é a massa molar, em g/mol.",
    "Mude massa para mols com n = m ÷ M. Mude um volume para dm³ antes de usar n = c × V.",
    "Os coeficientes de uma equação balanceada dão uma proporção em mols. Não dão uma proporção de massas. Converta cada massa em mols primeiro.",
    "O reagente limitante tem a menor quantidade dividida pelo seu coeficiente. Ele limita o produto. O outro reagente está em excesso.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada fórmula é lida com suas unidades, e cada substituição é seguida pela conferência de unidade em palavras: gramas divididos por gramas por mol dão mols.",
    },
    {
      need: "colour-vision",
      alternative:
        "O reagente limitante é identificado pelo quociente numérico e pela palavra limitante, não por cor. O reagente em excesso é rotulado em texto e sua quantidade restante é informada.",
    },
    {
      need: "dyslexia",
      alternative:
        "Os cálculos seguem um layout fixo de quatro linhas: fórmula, substituição, aritmética, resposta com unidade. O mesmo layout é usado em todos os exemplos e avaliações.",
    },
    {
      need: "motor",
      alternative:
        "Todas as respostas são digitadas. Nenhuma equação precisa ser arrastada ou balanceada movendo peças, e uma resposta em mols pode ser digitada com algarismos comuns como 0,0025.",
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
        "Todas as explicações, cálculos, exercícios, avaliações e a transferência com carbonato de cálcio são originais da OpenMind.",
    },
    {
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Escopo citado a partir do conteúdo publicado de química do GCSE para química quantitativa e o mol.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Equipa curricular OpenMind",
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
      translator:
        "OpenMind research-based Portuguese draft; awaiting native Portuguese teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
