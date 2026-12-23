import type { AuthoredLesson } from "../../../lesson-contract";

// Portuguese draft, Batch 44 — numbers and decimals.
// All numbers, symbols, IDs and answer keys are unchanged from the English lesson.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "decimals",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Matemática, números: decimais e valor posicional",
    level: "Anos finais do Ensino Fundamental ao Ensino Médio",
    note: "Objetivo redigido a partir do conteúdo curricular publicado; nenhum texto de programa é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Dizer quanto vale um algarismo depois da vírgula. Comparar dois decimais pela primeira coluna diferente, e não pela quantidade de algarismos.",
      evidence:
        "Diante de 0.45 e 0.5, o aluno diz que 0.5 é maior porque a coluna dos décimos tem 5 contra 4, e não argumenta que 45 é maior que 5.",
    },
    {
      statement: "Escrever um decimal como fração de denominador dez, cem ou mil. Transformar essa fração de volta em decimal.",
      evidence:
        "O aluno escreve 0.07 como sete centésimos e escreve três décimos como 0.3, nomeando o denominador pela coluna em que o algarismo está.",
    },
    {
      statement: "Multiplicar dois decimais. Colocar a vírgula pensando no tamanho que a resposta deve ter.",
      evidence:
        "O aluno calcula 0.3 multiplicado por 0.2 como 0.06 e diz que a resposta é menor que os dois fatores, porque dois décimos de três décimos são seis centésimos.",
    },
    {
      statement:
        "Transformar uma dízima periódica em fração. Usar o denominador para dizer se uma fração gera dízima finita ou periódica.",
      evidence:
        "O aluno converte 0.272727... em 3/11 subtraindo uma cópia deslocada, e diz que 5/12 deve ser periódica porque 12 tem o fator primo 3 além do 2.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "fractions", "division"],
    check: [
      {
        id: "d1",
        question: "No número 452, quanto vale o 4 e por quê?",
        answer:
          "Quatrocentos, porque está na coluna das centenas: um algarismo vale seu valor de face vezes a coluna que ocupa.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "O que acontece com o valor de um algarismo quando ele anda uma coluna para a esquerda?",
        answer:
          "Ele passa a valer dez vezes mais, porque cada coluna vale dez vezes a coluna à sua direita.",
        targets: ["place-value"],
      },
      {
        id: "d3",
        question: "O que é três décimos escrito como fração, e o que é um quarto escrito como decimal?",
        answer:
          "Três décimos é 3/10 e um quarto é 0.25. A lição converte entre frações e decimais o tempo todo. Se alguma conversão ainda não estiver segura, leia as seções de frações e decimais nas lições prévias antes de continuar.",
        targets: ["fractions"],
      },
      {
        id: "d4",
        question: "Quanto é 5 dividido por 12, em decimal?",
        answer:
          "0.41666..., com o 6 repetindo. A lição obtém essa divisão e depois faz o caminho contrário. Se a divisão longa ainda não estiver segura, faça 5 ÷ 12 algarismo por algarismo, guardando cada resto, antes da seção de dízimas periódicas.",
        targets: ["division"],
      },
    ],
  },

  introduction: {
    hook:
      "Dois tempos de corrida aparecem na tela. Um é 10.9 segundos. O outro é 10.45 segundos. O tempo com mais algarismos, 10.45 segundos, é o mais rápido: 10.45 é menor que 10.9. Quarenta e cinco centésimos é menos que nove décimos. Contar os algarismos sugere o contrário.",
    why:
      "Um decimal não é um número inteiro com um ponto no fim. É a mesma fileira de colunas que você já conhece. Elas continuam depois das unidades. O ponto decimal só marca onde a coluna das unidades termina. Quando você vê isso, comparar decimais passa a ser comparar colunas. Multiplicar decimais passa a ser contar colunas. Esta lição também usa frações e divisão. As duas últimas perguntas iniciais verificam essa base. Se faltar alguma, estude primeiro a lição de frações ou a de divisão.",
  },

  explanation: [
    {
      heading: "O ponto marca onde as unidades terminam",
      paragraphs: [
        "As colunas à esquerda do ponto contam inteiros: unidades, dezenas, centenas. Cada coluna vale dez vezes a que está à sua direita. As colunas à direita seguem o mesmo padrão. Isso é valor posicional, levado para depois do ponto. O ponto é o ponto decimal. Ele separa a coluna das unidades da coluna dos décimos. A primeira coluna conta décimos. A seguinte conta centésimos. Cada uma vale um décimo da coluna à sua esquerda. Então um decimal é uma única fileira de colunas. Não são dois números unidos por um ponto.",
        "Por isso 0.3 se lê como três décimos. Não é apenas zero ponto três. O nome deve dizer em que coluna o algarismo está. O 3 está na coluna dos décimos. Então conta três décimos. Três décimos é a mesma quantidade que a fração três sobre dez. O algarismo não mudou de sentido. Continua sendo uma contagem. O que mudou foi o tamanho daquilo que se conta. O número de cima de uma fração é o numerador. O número de baixo é o denominador.",
      ],
    },
    {
      heading: "Um zero no fim não altera o valor",
      paragraphs: [
        "Um zero no fim de um decimal não muda nada. Ele conta zero centésimos ou zero milésimos. Então 0.50 e 0.5 são o mesmo número. 2.700 é 2.7. O zero extra pode ajudar quando os dois números precisam mostrar as mesmas colunas. É útil na adição. Nunca muda o valor.",
        "Um zero entre o ponto e um algarismo faz o trabalho oposto. Em 0.05 o zero preenche a coluna dos décimos. Essa coluna está vazia. O 5 conta centésimos, então são cinco centésimos. Tire esse zero e você tem 0.5. Isso é cinco décimos, dez vezes maior. O zero interno mantém uma coluna aberta. O zero em 3.040 faz o mesmo.",
      ],
    },
    {
      heading: "Multiplique os algarismos e depois conte as colunas",
      paragraphs: [
        "Para multiplicar dois decimais, multiplique os algarismos como números inteiros. Depois decida onde vai a vírgula. Três décimos vezes dois décimos pede dois décimos de três décimos. Três vezes dois é seis. Um décimo de um décimo é um centésimo. Então a resposta é seis centésimos, 0.06. A resposta tem tantas casas decimais quantas os dois fatores juntos.",
        "A resposta é menor que os dois fatores. Isso surpreende alunos que esperam que a multiplicação aumente um número. A multiplicação aumenta um número só quando o multiplicador é maior que um. Um multiplicador menor que um toma uma parte da quantidade. Metade de metade é um quarto. Dois décimos de três décimos é menos que três décimos. Verifique essa direção para pegar uma vírgula no lugar errado.",
      ],
    },
    {
      heading: "Algumas frações não geram dízima finita",
      paragraphs: [
        "Divida 1 por 3. O resto é 1 toda vez. Dez dividido por 3 é 3, com resto 1. Depois a mesma divisão acontece de novo. Então o 3 repete para sempre. Escrevemos 0.333... ou colocamos um ponto sobre o 3. Um decimal que termina é uma dízima finita. Um decimal que repete para sempre é uma dízima periódica. Os pontos não são sinal de resposta aproximada. Eles mostram que um bloco se repete sem fim. Do mesmo modo 1/6 = 0.1666..., em que o 6 repete. E 1/7 = 0.142857142857..., em que os seis algarismos 142857 se repetem.",
        "Se uma fração gera dízima finita depende do denominador. O denominador é o número de baixo. Uma dízima finita pode ser escrita com denominador 10, 100 ou 1000. Esses números são formados apenas pelos primos 2 e 5. Então uma fração em forma irredutível só gera dízima finita em um caso. O denominador não pode ter fatores primos além de 2 e 5. Pegue 3/8. 8 é 2 ao cubo, então 3/8 = 0.375, e termina. Pegue 5/12. 12 = 2² × 3. O 2 pequeno é um expoente. Significa 2 multiplicado por ele mesmo. Nenhuma potência de dez é divisível por 3. Então 5/12 é periódica. O fator 3 força a divisão a repetir.",
      ],
    },
    {
      heading: "Uma dízima periódica pode virar fração",
      paragraphs: [
        "A parte que repete torna a conversão possível. Tome x = 0.272727... Multiplique por 100. Isso move o ponto depois de um bloco inteiro: 100x = 27.272727... Os dois números têm os mesmos algarismos depois do ponto. Então subtrair x elimina a parte repetida. 99x = 27, e x = 27/99 = 3/11. O multiplicador é 10 elevado ao comprimento do bloco. Um bloco de dois algarismos precisa de 100. Um bloco de um algarismo precisa de 10.",
        "Às vezes só parte do decimal repete. Então desloque primeiro pelo comprimento de toda a parte que repete. Tome x = 0.41666... . Então 100x = 41.666... e 10x = 4.1666... . Subtraindo, 90x = 37.5. Então x = 37.5/90 = 375/900 = 5/12. O mesmo argumento resolve 0.999... . 10x = 9.999..., então 9x = 9 e x = 1. Um decimal que repete continua sendo um número racional. Racional significa um inteiro sobre outro. Continuar para sempre não significa não ter fração. Significa que o mesmo bloco volta de novo e de novo.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "A mesma quantidade aparece como decimal e como fração: 0.3 = 3/10, 0.07 = 7/100 e 0.25 = 25/100. A notação mostra que uma casa decimal significa décimos e duas casas significam centésimos.",
      notation: "0.3 = 3/10   0.07 = 7/100   0.25 = 25/100",
      caption:
        "Uma casa decimal significa décimos. Duas significam centésimos. O denominador é escolhido pela coluna, não pelo algarismo.",
    },
    {
      id: "r2",
      kind: "maths.number-line",
      body: "Os números 0.09 e 0.10 têm algarismos parecidos, mas ficam em lugares diferentes na reta. A reta mostra que 0.09 está à esquerda de 0.10, porque a coluna dos décimos decide: 0 contra 1.",
      notation: "0.09 — 0.10",
      caption:
        "Nove centésimos fica à esquerda de dez centésimos. Os algarismos 9 e 1 enganam. A coluna dos décimos decide: 0 contra 1.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0.08,
          max: 0.11,
          ticks: [
            { value: 0.08, label: "0.08" },
            { value: 0.11, label: "0.11" },
          ],
          marks: [
            { value: 0.09, label: "0.09" },
            { value: 0.10, label: "0.10" },
          ],
        },
        caption:
          "Nove centésimos fica um centésimo à esquerda de dez centésimos. A escala mostra como o intervalo é pequeno. Mesmo assim, 9 e 1 parecem distantes. A coluna dos décimos decide, não os algarismos.",
      },
    },
    {
      id: "r3",
      kind: "maths.area-model",
      body:
        "Um quadrado de cem células mostra 0.3 como uma faixa de trinta células e 0.2 como vinte centésimos dessa faixa. A figura mostra que 0.3 × 0.2 dá 0.06, ou seis células em cem.",
      notation: "0.3 × 0.2 = 0.06",
      caption:
        "Seis células em cem são seis centésimos. A imagem mostra por que décimos vezes décimos caem na coluna dos centésimos.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body: "As divisões 1/3, 1/6 e 1/7 nunca chegam a resto zero, e o bloco que repete aparece. A notação mostra que 1/3 = 0.333..., 1/6 = 0.1666... e 1/7 = 0.142857142857..., com reticências no bloco repetido.",
      notation: "1/3 = 0.333...   1/6 = 0.1666...   1/7 = 0.142857142857...",
      caption:
        "Os pontos ou reticências marcam o bloco que repete. O comprimento do bloco decide por quanto multiplicar. É assim que se volta para a fração.",
    },
    {
      id: "r5",
      kind: "maths.expression",
      body: "x representa o número decimal repetido 0.272727..., sem unidade. A conta mostra que 100x − x = 99x deixa 27 inteiros, então x = 27/99 = 3/11.",
      notation: "x = 0.272727...   100x = 27.272727...   99x = 27   x = 27/99 = 3/11",
      caption:
        "Multiplicar por 100 alinha duas cópias do bloco que repete. A subtração deixa uma equação de números inteiros, sem parte decimal.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Qual é maior, 0.09 ou 0.1? Explique sua resposta.",
      steps: [
        {
          move: "Escreva os dois números com o mesmo número de casas decimais. Agora as colunas ficam alinhadas.",
          why:
            "A comparação funciona coluna por coluna. As colunas só ficam alinhadas quando os dois números mostram as mesmas colunas. Escrever 0.1 como 0.10 coloca um algarismo na coluna dos centésimos.",
        },
        {
          move: "Compare primeiro a coluna dos décimos: 0 contra 1.",
          why:
            "A coluna mais alta que difere decide a comparação. Um décimo vale mais que qualquer quantidade de centésimos abaixo dele. Aqui ela decide a resposta na hora.",
        },
        {
          move: "Então 0.1 é maior. Confira com uma quantidade que você conhece.",
          why:
            "Dez centésimos é um décimo, que é dez centavos contra os nove centavos de 0.09. A conferência com dinheiro concorda com as colunas. Isso torna a conclusão confiável.",
        },
      ],
      answer: "0.1 é maior, porque sua coluna dos décimos tem um contra zero",
    },
    {
      id: "w2",
      prompt: "Calcule 0.4 multiplicado por 0.3.",
      steps: [
        {
          move: "Multiplique os algarismos como se os pontos não existissem. Quatro vezes três é doze.",
          why:
            "Os algarismos se comportam como na multiplicação de inteiros. Só o ponto está em questão. Faça os algarismos primeiro e depois coloque a vírgula.",
        },
        {
          move: "Conte as casas decimais. Uma em 0.4 e uma em 0.3, então a resposta precisa de duas.",
          why:
            "Um décimo vezes um décimo dá um centésimo. Cada casa decimal em um fator acrescenta uma casa à resposta. Duas casas no total aqui.",
        },
        {
          move: "Coloque a vírgula para formar 0.12. Depois confira o tamanho em relação aos fatores.",
          why:
            "Três décimos de quatro décimos devem ser uma parte pequena de 0.4. 0.12 é um pouco menos que a metade. Uma vírgula errada dá 1.2, que é maior que os dois fatores. Isso é impossível.",
        },
      ],
      answer: "0.12",
    },
    {
      id: "w3",
      prompt: "Escreva 0.41666... como fração irredutível.",
      steps: [
        {
          move: "Faça x = 0.41666... e multiplique por 100. Então 100x = 41.666... .",
          why:
            "O bloco que repete é o algarismo 6. O primeiro algarismo depois do ponto, 4, não repete. Multiplicar por 100 move o ponto depois do 4 e do primeiro 6. Em 100x a parte que repete começa na hora.",
        },
        {
          move: "Multiplique também por 10: 10x = 4.1666... .",
          why:
            "As duas cópias deslocadas precisam ter a mesma parte repetida. Assim, subtrair uma da outra cancela essa parte. 10x está deslocado uma casa, o que alinha as partes.",
        },
        {
          move: "Subtraia: 90x = 37.5. Então x = 37.5/90 = 375/900 = 5/12.",
          why:
            "41.666... menos 4.1666... é 37.5. Multiplique numerador e denominador por 10 para tirar o decimal. Divida os dois por 75 para simplificar. A resposta é menor que 1 e perto de 0.4, o que confere.",
        },
      ],
      answer: "5/12",
    },
    {
      id: "w4",
      prompt: "Escreva 5/12 como decimal e diga se é dízima finita ou periódica.",
      steps: [
        {
          move: "Divida 5 por 12 com divisão longa. Guarde os restos.",
          why:
            "Um decimal é o resultado de uma divisão. A divisão longa mostra por que um decimal termina ou repete. 50 dividido por 12 é 4 com resto 2. Abaixe um zero para formar 20. 20 dividido por 12 é 1 com resto 8.",
        },
        {
          move: "Continue. 80 dividido por 12 é 6 com resto 8. O resto 8 já apareceu antes.",
          why:
            "Quando um resto se repete, todo algarismo depois dele deve repetir. A mesma divisão está acontecendo de novo. O decimal não termina. Ele repete: 0.41666... .",
        },
        {
          move: "Então 5/12 = 0.41666..., que é periódica. Confira o denominador. 12 = 2² × 3.",
          why:
            "Uma dízima finita precisa de denominador formado só por 2 e 5. Esses são os únicos primos em 10, 100 e 1000. O fator 3 não é nem um nem outro. Nenhuma potência de dez é múltipla de 12. Então a fração não pode gerar dízima finita.",
        },
      ],
      answer: "0.41666..., que é periódica",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "0.45 é maior que 0.5, porque 45 é maior que 5.",
      whyItFails:
        "Os algarismos são lidos como números inteiros. Isso trata os dois como se estivessem na mesma coluna. Não estão. 0.45 é quarenta e cinco centésimos. 0.5 é cinquenta centésimos. Cinquenta é a contagem maior. Comparar sequências de algarismos ignora as colunas que dão tamanho a cada algarismo.",
      correction:
        "Dê aos dois números o mesmo número de casas decimais. Depois compare coluna por coluna a partir da esquerda. Como 0.45 e 0.50, a coluna dos décimos mostra 4 contra 5. A questão se resolve antes de chegar aos centésimos.",
      contrast: {
        wrong: "0.45 é maior que 0.5 porque 45 é maior que 5",
        right: "0.5 é maior que 0.45, porque cinco décimos são cinquenta centésimos",
      },
    },
    {
      id: "m2",
      belief: "Multiplicar sempre aumenta um número. Então 0.3 vezes 0.2 deve ser mais que 0.3.",
      whyItFails:
        "A multiplicação aumenta um número só quando o multiplicador é maior que um. Um multiplicador menor que um toma uma parte da quantidade. Então a resposta deve ser menor que o número inicial. Se você espera crescimento, uma vírgula no lugar errado parece razoável.",
      correction:
        "Leia a multiplicação como uma fração de uma quantidade: dois décimos de três décimos. Um décimo de três décimos é três centésimos. Dois deles são seis centésimos, que é menor que três décimos. A estimativa dá o tamanho antes de você colocar a vírgula.",
      contrast: {
        wrong: "0.3 × 0.2 = 0.6, porque três vezes dois é seis",
        right: "0.3 × 0.2 = 0.06, porque décimos vezes décimos são centésimos",
      },
    },
    {
      id: "m3",
      belief: "0.999... é menor que 1, porque começa com 0 e nunca chega a 1.",
      whyItFails:
        "A notação não descreve um processo que para um pouco antes de 1. Ela nomeia o único número para o qual a sequência 0.9, 0.99, 0.999, ... se aproxima. Faça x = 0.999... . Então 10x = 9.999... . Subtraindo, 9x = 9, então x = 1. Não existe número entre 0.999... e 1. Então são o mesmo número, escrito de duas formas.",
      correction:
        "Trate a dízima periódica como número, não como soma inacabada. Use o argumento da subtração. Se os dois números fossem diferentes, a diferença seria positiva. Toda cópia interrompida fica abaixo de 1 por uma quantidade que encolhe abaixo de qualquer limite. Então não sobra diferença positiva. A álgebra torna a igualdade exata, não aproximada.",
      contrast: {
        wrong: "0.999... é quase 1, mas menor",
        right: "0.999... é igual a 1",
      },
    },
    {
      id: "m4",
      belief: "Um decimal infinito não pode ser fração. Então deve ser irracional.",
      whyItFails:
        "Continuar para sempre não é o mesmo que não ter padrão. Uma dízima periódica repete um bloco fixo. O método da subtração transforma esse bloco em fração: 0.272727... = 3/11. Números irracionais, como a raiz quadrada de 2, não terminam nem repetem. Uma dízima periódica é racional por construção.",
      correction:
        "Procure o bloco que repete. Se houver um, multiplique por 10 elevado ao comprimento do bloco. Subtraia o número original e resolva. O resultado é um inteiro sobre outro. Isso o torna racional. Só um decimal sem bloco repetido pode ser irracional.",
      contrast: {
        wrong: "0.333... é irracional porque nunca termina",
        right: "0.333... é igual a 1/3, então é racional",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Quanto vale o algarismo 7 em 0.27?",
      hint: "Conte as colunas à direita do ponto: décimos primeiro, depois centésimos.",
      answer: "Sete centésimos, porque está na segunda coluna depois do ponto",
      feedback: {
        correct: "Você nomeou a coluna primeiro, e o valor veio dela.",
        incorrect: "O 7 não vale sete décimos. A coluna dos décimos tem o 2; o 7 está uma coluna mais à direita.",
      },
    },
    {
      id: "p2",
      prompt: "Qual é maior, 0.6 ou 0.58?",
      hint: "Escreva os dois com duas casas decimais antes de comparar.",
      answer: "0.6 é maior, porque 0.60 tem seis décimos contra cinco décimos",
      feedback: {
        correct: "Igualar as casas transformou uma comparação de algarismos em comparação de colunas.",
        incorrect: "Compare a coluna dos décimos, não os algarismos: 6 contra 5 decide antes de os centésimos importarem.",
      },
    },
    {
      id: "p3",
      prompt: "Calcule 0.5 multiplicado por 0.6. Diga se a resposta deve ser menor que 0.5.",
      hint: "Multiplique cinco por seis primeiro e depois decida quantas casas decimais a resposta precisa.",
      answer: "0.30, que é menor que 0.5 porque seis décimos dele são uma parte dele",
      feedback: {
        correct: "Duas casas decimais, e a conferência de tamanho concorda com os algarismos.",
        incorrect: "Cinco vezes seis é trinta, e duas casas decimais dão 0.30: uma resposta 3 ou 0.3 tem a vírgula no lugar errado.",
      },
    },
    {
      id: "p4",
      prompt: "Escreva 1/6 como decimal e diga qual algarismo repete.",
      hint: "Divida 1 por 6 e observe o resto depois do primeiro algarismo.",
      answer: "0.1666..., então o 6 repete",
      feedback: {
        correct: "Você acompanhou o resto, que é o que torna visível o algarismo que repete.",
        incorrect: "Um dividido por seis não é 0.16. Depois do primeiro algarismo o resto é 4, e abaixar zero dá 40 dividido por 6, que é 6 com resto 4; o 6 repete.",
      },
    },
    {
      id: "p5",
      prompt: "Escreva 0.444... como fração irredutível.",
      hint: "Faça x = 0.444..., multiplique por 10 e subtraia x.",
      answer: "4/9, porque 10x menos x é 9x, e 9x = 4",
      feedback: {
        correct: "A subtração eliminou a parte repetida e deixou uma equação de inteiros.",
        incorrect: "Multiplicar por 10 dá 4.444..., não 4. Subtraia também o x original: 10x menos x é 9x, e as partes repetidas se cancelam deixando 4.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcule 0.3 multiplicado por 0.2 e dê a resposta decimal.",
      modelAnswer: "0.06",
      marking: [
        "Multiplica os algarismos e obtém seis.",
        "Dá a resposta com duas casas decimais, porque cada fator tem uma.",
      ],
      check: { accepted: ["0.06", ".06", "0.060"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Um aluno diz que 0.45 deve ser maior que 0.5 porque 45 é maior que 5. Explique o que está errado no raciocínio. Mostre a comparação que resolve a questão.",
      modelAnswer:
        "O raciocínio compara os algarismos como se fossem inteiros na mesma coluna, mas não são: 0.45 é quarenta e cinco centésimos e 0.5 é cinco décimos, que são cinquenta centésimos. Escritos com o mesmo número de casas decimais, 0.45 e 0.50, a coluna dos décimos mostra 4 contra 5, então 0.5 é o número maior. A quantidade de algarismos não importa; a coluna é o que dá valor ao algarismo.",
      marking: [
        "Diz que os algarismos dos dois números ficam em colunas diferentes.",
        "Converte os dois para centésimos, ou completa 0.5 como 0.50, para comparar iguais com iguais.",
        "Conclui que 0.5 é maior, de acordo com a comparação das colunas.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt:
        "Escreva 0.272727... como fração irredutível. Mostre a subtração que elimina a parte repetida.",
      modelAnswer:
        "Faça x = 0.272727... . Então 100x = 27.272727..., porque multiplicar por 100 move o ponto depois de um bloco inteiro de dois algarismos. Subtrair x de 100x dá 99x = 27, então x = 27/99 = 3/11. A parte repetida se cancela porque os dois números têm os mesmos algarismos depois do ponto.",
      marking: [
        "Parte (a): 100x − x = 27 (1 ponto).",
        "Parte (b): escreve a fração 27/99 (1 ponto).",
        "Parte (b): simplifica 27/99 para 3/11 (1 ponto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Faça x = 0.272727... . Quanto é 100x − x?",
            marks: 1,
            answer: 27,
            explanation:
              "100x = 27.272727... e x = 0.272727..., então a subtração dá exatamente 27. A parte repetida é igual nos dois números e se cancela.",
          },
          {
            id: "b",
            prompt: "Assim, escreva x como fração irredutível.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "3/11",
                accept: ["3/11", "3 / 11"],
              },
            ],
            explanation:
              "A subtração dá 99x = 27, então x = 27/99. Os dois números dividem por 9, dando 3/11. A resposta é menor que 1 e perto de 0.27, o que confere com o decimal original.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "structured",
      prompt:
        "Escreva 5/12 como decimal. Use pontos ou reticências para mostrar a parte que repete.",
      modelAnswer:
        "0.41666..., em que o 6 repete. Na notação com ponto, o ponto fica sobre o 6.",
      marking: [
        "Parte (a): escreve 0.41666... e mostra o 6 repetindo (1 ponto).",
        "Parte (b): identifica 6 como o algarismo que repete (1 ponto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Escreva 5/12 como decimal, continuando até um algarismo repetir.",
            marks: 1,
            response: "short",
            short: [
              {
                id: "a1",
                marks: 1,
                label: "0.41666..., com o 6 repetindo",
                accept: ["0.41666...", "0.4166...", "0.416 recurring", "0.41 6 recurring"],
              },
            ],
            explanation:
              "Dividir 5 por 12 dá 0.4 com resto 2, depois 0.41 com resto 8, depois 0.416 com resto 8 de novo. O resto 8 repete, então o algarismo 6 repete para sempre: 0.41666... .",
          },
          {
            id: "b",
            prompt: "Qual algarismo repete?",
            marks: 1,
            answer: 6,
            explanation:
              "Depois dos algarismos 4 e 1, o resto 8 continua voltando, então todo algarismo seguinte é 6. A parte que repete é o único algarismo 6.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Explique por que 5/12 é dízima periódica e não finita. Use os fatores primos de 12 na resposta.",
      modelAnswer:
        "12 = 2 × 2 × 3. Uma fração irredutível só tem decimal finito quando o denominador pode ser escrito com potências de 2 e 5, porque esses são os únicos fatores primos de 10, 100, 1000 e dos outros denominadores que geram decimais finitos. O fator 3 em 12 não pode ser cancelado porque 5 e 12 não têm fator comum, então nenhuma potência de dez é múltipla de 12. A divisão portanto nunca chega a resto zero e o decimal repete: 5/12 = 0.41666... .",
      marking: [
        "Escreve 12 = 2 ao quadrado vezes 3, ou lista os primos 2, 2 e 3 (1 ponto).",
        "Diz que um decimal finito exige denominador formado só por 2 e 5 (1 ponto).",
        "Conclui que o fator 3 faz o decimal repetir, observando que 5/12 já está na forma irredutível (1 ponto).",
      ],
    },
    {
      id: "a6",
      kind: "constructed-response",
      prompt:
        "Um aluno diz que 0.999... deve ser menor que 1 porque começa com 0. Explique, usando álgebra, por que 0.999... = 1.",
      modelAnswer:
        "Faça x = 0.999... . Então 10x = 9.999... . Subtrair x de 10x dá 9x = 9, então x = 1. A subtração é exata: as partes infinitas são iguais e se cancelam. Não há número entre 0.999... e 1, então as duas notações nomeiam o mesmo número. O 0 antes do ponto descreve o primeiro algarismo, não um valor que para antes de 1.",
      marking: [
        "Faz x = 0.999... e multiplica por 10 (1 ponto).",
        "Subtrai para obter 9x = 9 (1 ponto).",
        "Conclui x = 1 e explica que as partes repetidas se cancelam exatamente, em vez de serem arredondadas (1 ponto).",
      ],
    },
    {
      id: "a7",
      kind: "structured",
      prompt:
        "Escreva 0.41666... como fração irredutível. Mostre as duas multiplicações que você subtrai.",
      modelAnswer:
        "Faça x = 0.41666... . Então 100x = 41.666... e 10x = 4.1666... . Subtraindo, 90x = 37.5, então x = 37.5/90 = 375/900 = 5/12.",
      marking: [
        "Parte (a): 100x − 10x = 37.5 (1 ponto).",
        "Parte (b): escreve 375/900 (1 ponto).",
        "Parte (b): simplifica 375/900 para 5/12 (1 ponto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Faça x = 0.41666... . Quanto é 100x − 10x?",
            marks: 1,
            answer: 37.5,
            explanation:
              "100x = 41.666... e 10x = 4.1666..., então a subtração dá 37.5. A parte repetida do 6 é igual nos dois números e se cancela.",
          },
          {
            id: "b",
            prompt: "Assim, escreva x como fração irredutível.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "5/12",
                accept: ["5/12", "5 / 12"],
              },
            ],
            explanation:
              "A subtração dá 90x = 37.5, então x = 37.5/90. Multiplicando numerador e denominador por 10 dá 375/900, e dividindo os dois por 75 dá 5/12.",
          },
        ],
      },
    },
    {
      id: "a8",
      kind: "constructed-response",
      prompt:
        "Escreva 0.07 como fração irredutível. Escreva 3/10 como decimal. Explique o que as colunas dizem em cada direção.",
      modelAnswer:
        "0.07 é 7 centésimos, ou 7/100; o 0 na coluna dos décimos diz que essa coluna está vazia e o 7 conta centésimos. 3/10 é 0.3, porque o 3 está na coluna dos décimos, a primeira coluna depois do ponto. O ponto marca onde as unidades terminam; as colunas depois dele contam décimos e centésimos, então um denominador 10 ou 100 se liga diretamente a essas colunas.",
      marking: [
        "Dá 7/100 para 0.07, não 7/10.",
        "Dá 0.3 para 3/10.",
        "Explica as colunas dos décimos e centésimos e o papel do zero interno.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Um rótulo de farmácia mostra 0.5 mg e um segundo mostra 0.45 mg. Um paciente diz que o segundo rótulo deve ser a dose maior porque tem mais algarismos. Qual dose é maior, e o que você diria para corrigir o raciocínio sem apenas repetir a regra?",
      whyItTransfers:
        "O contexto é um rótulo de medicamento, não uma lista de exercícios, e uma resposta errada tem consequência. O aluno precisa usar a comparação de colunas para corrigir uma crença, não para calcular uma resposta.",
      answer:
        "A dose de 0.5 mg é maior: cinco décimos são cinquenta centésimos contra quarenta e cinco centésimos. Mais algarismos significam mais precisão na impressão, não uma quantidade maior.",
      marking: [
        "Identifica 0.5 mg como a dose maior.",
        "Explica a comparação em centésimos, ou completando 0.5 como 0.50.",
        "Separa a quantidade de algarismos do tamanho da quantidade.",
      ],
    },
    {
      id: "t2",
      prompt:
        "Um caixa divide R$ 1 igualmente entre três pessoas. Ele mostra cada parte como R$ 0.33, e um cliente diz que o caixa perdeu um centavo. Explique qual é a parte exata. Diga por que o visor está arredondado. Diga se um centavo foi perdido.",
      whyItTransfers:
        "O aluno precisa distinguir um valor periódico exato de um visor arredondado, e raciocinar sobre onde foi parar a fração de centavo que falta, em vez de tratar o visor como resposta.",
      answer:
        "Cada parte exata é 1/3 = R$ 0.333..., que é periódica. O caixa mostra R$ 0.33 porque exibe dinheiro até o centavo mais próximo. Três visores de R$ 0.33 somam R$ 0.99, mas o centavo não foi perdido: as partes exatas somam R$ 1, e um pagamento em dinheiro precisaria de uma decisão de arredondamento. A dízima periódica é o valor exato, não uma aproximação.",
      marking: [
        "Dá a parte exata como 1/3 ou R$ 0.333... (1 ponto).",
        "Explica que R$ 0.33 é um visor arredondado ao centavo mais próximo (1 ponto).",
        "Explica o centavo aparente sem afirmar que as partes exatas somam R$ 0.99 (1 ponto).",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Qual é maior, 0.7 ou 0.65?",
      answer: "0.7, porque sete décimos são setenta centésimos contra sessenta e cinco.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Calcule 0.5 multiplicado por 0.4.",
      answer: "0.2, porque cinco vezes quatro é vinte e duas casas decimais dão vinte centésimos.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Qual é maior, 0.305 ou 0.35? Explique nomeando a coluna que decide.",
      answer:
        "0.35 é maior. Compare primeiro os décimos: os dois têm três décimos, depois 0.305 não tem centésimos enquanto 0.35 tem cinco centésimos, então a coluna dos centésimos decide.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Escreva 0.363636... como fração irredutível.",
      answer: "4/11, porque 100x − x = 99x = 36, e 36/99 simplifica para 4/11.",
      when: "week-later",
    },
    {
      id: "x5",
      prompt: "Qual de 7/8 e 5/6 tem decimal finito? Explique usando o denominador.",
      answer:
        "7/8 tem decimal finito, porque 8 = 2 ao cubo e o denominador usa só o primo 2. 5/6 é periódica, porque 6 = 2 × 3 e o fator 3 não é 2 nem 5.",
      when: "month-later",
    },
  ],

  summary: [
    "As colunas continuam depois do ponto: décimos, centésimos, milésimos. Cada uma vale um décimo da anterior.",
    "Compare decimais coluna por coluna. Primeiro dê aos dois o mesmo número de casas decimais.",
    "Um zero no fim não muda nada. Um zero logo depois do ponto mantém uma coluna aberta.",
    "Para multiplicar decimais, multiplique os algarismos. Some as casas decimais. Depois confira o tamanho da resposta.",
    "Uma fração irredutível só gera decimal finito em um caso. O denominador não pode ter fatores primos além de 2 e 5. Caso contrário, o decimal é periódico.",
    "Para transformar uma dízima periódica em fração, multiplique para alinhar um bloco. Depois subtraia e resolva.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada decimal é anunciado coluna por coluna, com o ponto nomeado como fronteira entre unidades e décimos, para que o algarismo e sua coluna sejam ouvidos juntos. Uma dízima periódica é anunciada como 'zero vírgula três, três repetindo', ou com o bloco repetido nomeado, para que o ponto não seja lido como número inacabado.",
    },
    {
      need: "dyslexia",
      alternative:
        "Os decimais aparecem com as colunas espaçadas e rotuladas acima dos algarismos, e as comparações são escritas um número sobre o outro para que as colunas fiquem visivelmente alinhadas.",
    },
    {
      need: "motor",
      alternative:
        "As respostas podem ser dadas com a vírgula já colocada e apenas os algarismos digitados, para que a resposta não dependa de encontrar uma tecla pequena.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Escrito para a OpenMind.",
      reproduction: "none",
      note: "Todas as explicações, exemplos, práticas e avaliações desta lição são originais da OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Escopo citado a partir do conteúdo curricular publicado de Matemática para números.",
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
