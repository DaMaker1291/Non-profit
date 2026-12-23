import type { AuthoredLesson } from "../../../lesson-contract";
import { MATHS_FRACTION_OPS as EN } from "../fraction-ops";

// Batch 44 — versão portuguesa provisória de fraction-ops.
// Variante: português do Brasil (pt-BR). Onde Portugal ou a África lusófona
// usa outro termo escolar, ele aparece uma vez entre parênteses.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  ...EN,
  authors: [
    {
      author: "Equipa curricular OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-04",
      method: "ai-assisted-then-edited",
    },
  ],
  curriculum: {
    reference: "BNCC e Aprendizagens Essenciais: frações, operações com frações e números racionais",
    level: "Anos finais do ensino fundamental ao início do ensino médio",
    note: "Objetivo redigido a partir dos conteúdos publicados; nenhum texto de currículo é reproduzido.",
  },
  objectives: [
    {
      statement:
        "Somar e subtrair frações com denominadores diferentes. Reescreva-as primeiro com um denominador comum. Diga por que os numeradores não podem ser somados antes que os tamanhos das partes sejam iguais.",
      evidence:
        "O aluno reescreve um terço e um quarto como quatro doze avos e três doze avos, obtém sete doze avos e diz que os tamanhos tinham de ser iguais antes de somar as quantidades de partes.",
    },
    {
      statement:
        "Multiplicar duas frações próprias positivas. Uma fração própria tem numerador menor que o denominador. Ler a multiplicação como uma parte de uma quantidade. Dizer por que a resposta é menor que cada fração. Depois dizer por que um fator maior que um torna o produto maior.",
      evidence:
        "O aluno calcula dois terços de três quintos como seis quinze avos, simplifica para dois quintos e explica que uma parte de uma parte é menor. Também calcula três meios vezes oito terços como quatro e explica que o fator maior que um torna o produto maior que oito terços.",
    },
    {
      statement:
        "Dividir por uma fração. Perguntar quantas vezes o divisor cabe no dividendo. Usar isso para explicar por que se inverte a segunda fração e se multiplica.",
      evidence:
        "O aluno responde que dois terços divididos por um sexto dão 4, dizendo que quatro sextos cabem em dois terços, e confirma com dois terços multiplicados por seis sobre um.",
    },
    {
      statement:
        "Transformar um número misto em fração imprópria. Um número misto é um inteiro e uma fração (em Portugal, número fracionário). Uma fração imprópria tem numerador pelo menos igual ao denominador. Transformar os números mistos antes de somar, subtrair, multiplicar ou dividir.",
      evidence:
        "O aluno converte 2 3/4 em 11/4, soma 1 1/2 como 6/4 para obter 17/4 = 4 1/4 e explica por que as partes inteiras não podem ser combinadas à parte com uma parte fracionária imprópria.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["fractions"],
    check: [
      {
        id: "f1",
        question: "O que o 4 em três quartos informa?",
        answer: "Que o inteiro foi cortado em quatro partes iguais, e cada parte é um quarto.",
        targets: ["fractions"],
      },
      {
        id: "f2",
        question: "Um meio e três sextos representam a mesma quantidade?",
        answer:
          "Sim, porque multiplicar o numerador e o denominador por três muda a escrita, não o valor.",
        targets: ["fractions"],
      },
    ],
  },
  introduction: {
    hook:
      "Uma receita pede dois terços de xícara. A jarra está marcada em doze avos. Não há nada errado. Dois terços não é outra quantidade em doze avos. É a mesma quantidade em partes de outro tamanho. A maioria dos erros com frações é sobre o tamanho da parte. Não é sobre a aritmética.",
    why:
      "O denominador indica o tamanho de uma parte. O numerador conta quantas partes você tem. Você só pode somar contagens quando os tamanhos são iguais. Três metros mais quatro metros são sete metros. Três metros mais quatro centímetros ainda não são sete de nada. As frações funcionam do mesmo jeito. Quando você vê isso, as quatro operações deixam de ser regras para decorar.",
  },
  explanation: [
    {
      heading: "O denominador é um tamanho",
      paragraphs: [
        "Uma fração traz duas informações. O número de baixo, chamado denominador, diz o tamanho de uma parte. Quartos são maiores que sextos, porque o mesmo inteiro é cortado em menos pedaços. O número de cima, chamado numerador, conta quantas partes você tem. Três quartos mais um quarto é fácil. As duas contagens usam o mesmo tamanho, então quatro quartos formam um inteiro. Um terço mais um quarto não é esse tipo de soma. As partes contadas têm tamanhos diferentes.",
        "A medida funciona do mesmo jeito. Três metros mais quatro metros são sete metros. Três metros mais quatro centímetros ainda não são sete de nada até você converter uma unidade. Uma soma como um terço mais um quarto precisa ser reescrita primeiro. Até lá, as contagens não significam a mesma coisa. Ver que os tamanhos são diferentes é a parte difícil. A aritmética depois disso é contagem comum.",
      ],
    },
    {
      heading: "Um denominador comum muda os nomes, não as quantidades",
      paragraphs: [
        "Multiplique o numerador e o denominador pelo mesmo número. O tamanho e a contagem mudam juntos. O valor não muda. Um terço vira quatro doze avos quando você multiplica os dois números por quatro. As partes ficam quatro vezes menores. Há quatro vezes mais partes. Um quarto vira três doze avos quando você multiplica os dois números por três. Agora as duas frações contam doze avos. Esse denominador compartilhado é chamado denominador comum.",
        "Qualquer múltiplo comum serve. O menor múltiplo comum mantém os números pequenos. É o menor número que os dois denominadores dividem. Doze serve para terços e quartos. Vinte e quatro também funciona, mas você precisa simplificar no final. A subtração precisa da mesma reescrita. Tirar uma contagem de partes exige que as partes tenham o mesmo tamanho. Nunca some os denominadores. Dois tamanhos somados geram um tamanho que não pertence a nenhuma das frações.",
      ],
    },
    {
      heading: "Multiplicar significa parte de. Dividir significa quantos cabem.",
      paragraphs: [
        "Dois terços de três quintos significa uma parte de uma parte. As duas são frações próprias, então a resposta deve ser menor que cada uma. Multiplique as contagens e multiplique os tamanhos. Seis quinze avos simplificam para dois quintos. A imagem é um retângulo cortado em cinco colunas e três linhas. Duas colunas e três linhas estão sombreadas. Essa sobreposição é seis quinze avos. Ler como parte de mostra por que a resposta pode ser pequena. Metade de um meio é um quarto, não um. A regra tem uma condição. Se um dos fatores for maior que um, o produto é maior que o outro fator. Três meios vezes oito terços é quatro. Quatro é maior que oito terços. Três meios significa uma cópia e meia, não uma parte.",
        "A divisão faz outra pergunta. Quantos do divisor cabem no dividendo? Dois terços divididos por um sexto pergunta quantos sextos cabem em dois terços. A resposta é quatro, porque dois terços são quatro sextos. É por isso que inverter a segunda fração e multiplicar dá a mesma contagem. Inverter é multiplicar pelo recíproco. Multiplicar por seis sobre um conta sextos diretamente. Dividir por uma fração menor que um dá uma resposta maior que o dividendo. Verifique isso antes de confiar na conta.",
      ],
    },
    {
      heading: "Um número misto e uma fração imprópria nomeiam a mesma quantidade",
      paragraphs: [
        "Dois e três quartos significa dois inteiros mais três quartos. Isso é um número misto. Cada inteiro tem quatro quartos. Dois inteiros têm oito quartos. Oito quartos mais três quartos são onze quartos. Isso é uma fração imprópria. O numerador é maior que o denominador. A forma mista mostra o tamanho de relance. A forma imprópria dá uma única contagem de um tamanho de parte. As quatro operações precisam disso. Nenhuma forma é mais correta. Mudar de uma para outra não muda o número.",
        "Some dois e três quartos com um e meio. Mude os dois primeiro. Dois e três quartos são onze quartos. Um e meio são três meios, que são seis quartos. A soma é dezessete quartos. Dezesseis quartos formam quatro inteiros. Sobra um quarto. Então a resposta é quatro e um quarto. Somar os inteiros e as frações separadamente dá três e cinco quartos. Isso também é quatro e um quarto, mas só depois de transformar os cinco quartos. Parar em três e cinco quartos deixa uma fração imprópria dentro de um número misto.",
        "A multiplicação e a divisão também começam pela forma imprópria. Um e meio vezes dois e dois terços é três meios vezes oito terços. Isso são vinte e quatro sextos, ou quatro. Multiplicar os inteiros e as frações separadamente dá dois e um terço. Isso não é quatro. Um número misto é um único número. Você não pode multiplicar suas partes isoladamente.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "As duas frações são reescritas em doze avos para terem partes do mesmo tamanho. A conta mostra que 4/12 + 3/12 dá 7/12, sem mudar o valor das frações.",
      notation: "1/3 + 1/4 = 4/12 + 3/12 = 7/12",
      caption:
        "O numerador e o denominador foram multiplicados pelo mesmo número. Os valores não mudaram. Só o tamanho das partes mudou.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Uma malha de 3 linhas por 5 colunas mostra duas das três linhas dentro de três das cinco colunas. A figura mostra que a sobreposição tem 6 células de 15, e 6/15 é igual a 2/5.",
      notation: "2/3 × 3/5 = 6/15 = 2/5",
      caption:
        "A sobreposição é a parte de uma parte. A malha mostra por que as contagens se multiplicam. São duas das três linhas, dentro de três das cinco colunas.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body: "Dois terços marcados em sextos dão quatro sextos, porque cada terço tem dois sextos. A reta mostra que há quatro sextos em 2/3, então 2/3 ÷ 1/6 = 4.",
      notation: "2/3 ÷ 1/6 = 4",
      caption:
        "Conte os sextos até dois terços. São quatro. Essa é a divisão respondida como pergunta de encaixe. Você não precisa inverter nada.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 1,
          ticks: [
            { value: 0, label: "0" },
            { value: 1 / 6, label: "1/6" },
            { value: 2 / 6, label: "2/6" },
            { value: 3 / 6, label: "3/6" },
            { value: 4 / 6, label: "4/6" },
            { value: 5 / 6, label: "5/6" },
            { value: 1, label: "1" },
          ],
          marks: [{ value: 2 / 3, label: "2/3" }],
          jump: { from: 0, to: 2 / 3, label: "quatro sextos" },
        },
        caption:
          "A seta conta sextos de 0 até 2/3. Quatro deles cabem exatamente. A marca em 2/3 cai no quarto traço. Então a contagem responde 2/3 ÷ 1/6. Você mede a distância. Não inverte nada.",
      },
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Calcule 1/3 + 1/4.",
      steps: [
        {
          move: "Os tamanhos das partes são diferentes. Terços e quartos não podem ser contados juntos.",
          why: "As contagens só significam algo quando os tamanhos são iguais. Reescreva a soma antes de somar.",
        },
        {
          move:
            "Reescreva as duas em doze avos. 1/3 = 4/12, depois de multiplicar o numerador e o denominador por 4. 1/4 = 3/12, depois de multiplicar por 3.",
          why: "O mesmo fator muda o tamanho e a contagem juntos. O valor não muda.",
        },
        {
          move:
            "Some as contagens de doze avos. 4/12 + 3/12 = 7/12. Verifique se a resposta é maior que um terço e menor que um inteiro, como deve ser ao somar duas frações positivas.",
          why: "Os doze avos agora têm o mesmo tamanho, então é uma soma comum. A estimativa confirma o tamanho do resultado.",
        },
      ],
      answer: "7/12",
    },
    {
      id: "w2",
      prompt: "Calcule 2/3 ÷ 1/6 e explique por que a resposta é maior que 2/3.",
      steps: [
        {
          move: "Leia a divisão como uma pergunta. Quantos sextos cabem em dois terços?",
          why: "A leitura de encaixe transforma uma regra em contagem. Mostra o que a resposta mede antes de mexer nos símbolos.",
        },
        {
          move: "Reescreva dois terços em sextos. 2/3 = 4/6, porque cada terço são dois sextos.",
          why: "Um denominador comum torna as contagens comparáveis. Faz o mesmo papel que na adição.",
        },
        {
          move: "Conte. Cabem quatro sextos, então a resposta é 4. Confirme com 2/3 × 6/1 = 12/3 = 4.",
          why: "Inverter o divisor multiplica pelo número de sextos em um inteiro. É a mesma contagem, obtida diretamente.",
        },
      ],
      answer: "4",
    },
    {
      id: "w3",
      prompt: "Calcule 3 1/3 + 2 1/2.",
      steps: [
        {
          move: "Mude os dois números mistos para frações impróprias. 3 1/3 = 10/3 e 2 1/2 = 5/2.",
          why: "Cada inteiro acrescenta o mesmo denominador da parte fracionária. Três inteiros são nove terços. Dois inteiros são quatro meios. Uma contagem de cada tamanho torna a adição possível.",
        },
        {
          move:
            "Use o denominador comum seis. 10/3 = 20/6 e 5/2 = 15/6. A soma é 35/6.",
          why: "Terços e meios têm tamanhos diferentes. Você só pode somar contagens do mesmo tamanho. Seis é o menor número que os dois denominadores dividem.",
        },
        {
          move:
            "Volte 35/6 para número misto. 35 ÷ 6 = 5 e sobram 5. A resposta é 5 5/6.",
          why: "Seis sextos formam um inteiro. Trinta e seis sextos seriam seis inteiros. Trinta e cinco sextos são cinco inteiros e cinco sextos. É a mesma quantidade na forma que a pergunta usou.",
        },
      ],
      answer: "5 5/6",
    },
    {
      id: "w4",
      prompt:
        "Compare dois produtos: 2/3 × 3/5 e 3/2 × 8/3. Diga qual é maior antes de calcular. Depois calcule os dois e explique a diferença.",
      steps: [
        {
          move:
            "Olhe os fatores primeiro. Em 2/3 × 3/5 os dois são frações próprias menores que um. Em 3/2 × 8/3 o fator 3/2 é maior que um.",
          why: "A regra do tamanho depende dos fatores, não da palavra multiplicação. Uma fração própria toma uma parte. Um fator maior que um toma mais de uma cópia inteira.",
        },
        {
          move:
            "Para 2/3 × 3/5, multiplique as contagens e os tamanhos. 2 × 3 sobre 3 × 5 dá 6/15. Isso simplifica para 2/5. Fica abaixo de 2/3 e de 3/5.",
          why: "Dois terços de três quintos é uma parte de três quintos. Essa parte também fica abaixo de dois terços, porque três quintos é menor que um. As duas comparações valem quando os dois fatores são menores que um.",
        },
        {
          move:
            "Para 3/2 × 8/3, multiplique. 3 × 8 sobre 2 × 3 dá 24/6, que é 4. Isso é maior que 8/3, não menor.",
          why: "Três meios é um inteiro e meio. Uma cópia e meia de oito terços tem de ser mais que oito terços. O produto não é uma parte de uma parte aqui.",
        },
        {
          move:
            "Enuncie a regra com sua condição. Duas frações próprias positivas têm produto menor que cada fator. Um fator maior que um pode tornar o produto maior.",
          why: "A condição faz parte da regra. Dizer que a multiplicação sempre diminui frações contradiria o segundo produto. Aí o aluno não saberia em qual resposta confiar.",
        },
      ],
      answer: "2/3 × 3/5 = 2/5, abaixo dos dois fatores; 3/2 × 8/3 = 4, acima de 8/3",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Somar os numeradores e os denominadores: um terço mais um quarto é dois sétimos.",
      whyItFails:
        "O denominador indica o tamanho de uma parte. Somar os denominadores inventa um tamanho, um sétimo, menor que as duas partes. A soma de duas frações positivas tem de ser maior que cada uma. Dois sétimos é menor que um terço. Então a resposta não pode estar certa. As contagens foram somadas com tamanhos diferentes. A contagem não permite isso.",
      correction:
        "Reescreva as duas frações com um denominador comum primeiro. Depois some só os numeradores. Um terço e um quarto viram quatro doze avos e três doze avos. Eles somam sete doze avos.",
      contrast: {
        wrong: "1/3 + 1/4 = 2/7, somando numeradores e denominadores",
        right: "1/3 + 1/4 = 4/12 + 3/12 = 7/12, contando doze avos",
      },
    },
    {
      id: "m2",
      belief:
        "Dividir os numeradores e os denominadores também. Dois terços divididos por um sexto são dois dezoito avos.",
      whyItFails:
        "Essa conta responde a outra pergunta. Ela toma dois dezoito avos da primeira fração. Não conta quantos sextos cabem nela. Dois terços contêm quatro sextos. A resposta deve ser maior que dois terços, porque o divisor é menor que um. Dois dezoito avos é menor que os dois números da pergunta. Esse é o sinal de que a operação foi lida errado.",
      correction:
        "Leia a divisão como quantos do divisor cabem. Conte com denominador comum. Ou inverta o divisor e multiplique. Dois terços vezes seis sobre um dá quatro.",
      contrast: {
        wrong: "2/3 ÷ 1/6 = 2/18, dividindo numeradores e denominadores",
        right: "2/3 ÷ 1/6 = 4, porque quatro sextos cabem em dois terços",
      },
    },
    {
      id: "m3",
      belief:
        "Multiplicar as partes inteiras e depois as partes fracionárias. Assim 1 1/2 × 2 2/3 = 2 1/3.",
      whyItFails:
        "Um número misto é um único número. Não é um inteiro mais uma fração separada para multiplicar isoladamente. Um e meio são três meios. Dois e dois terços são oito terços. O produto é vinte e quatro sextos, que é quatro. Multiplicar um por dois e um meio por dois terços dá dois e um terço. Isso é bem menor, porque a maior parte de cada fator ficou de fora.",
      correction:
        "Mude todo número misto para fração imprópria primeiro. Depois multiplique numeradores e denominadores. Simplifique. Volte para misto só se a pergunta pedir.",
      contrast: {
        wrong: "1 1/2 × 2 2/3 = 2 1/3, multiplicando inteiros e frações separadamente",
        right: "1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Calcule 1/2 + 1/5.",
      hint: "Meios e quintos têm tamanhos diferentes; encontre um tamanho em que os dois possam ser escritos.",
      answer: "7/10, porque um meio é cinco décimos e um quinto é dois décimos",
      feedback: {
        correct: "As duas frações foram reescritas em décimos antes de somar as contagens.",
        incorrect:
          "Dez serve para meios e quintos: um meio é cinco décimos e um quinto é dois décimos, então o total é sete décimos.",
      },
    },
    {
      id: "p2",
      prompt: "Calcule 2/3 × 3/4.",
      hint: "Leia como dois terços de três quartos, então a resposta deve ser menor que os dois.",
      answer: "1/2, porque seis doze avos simplificam para um meio",
      feedback: {
        correct: "As contagens foram multiplicadas, o resultado foi simplificado e o tamanho foi conferido com as duas frações.",
        incorrect:
          "Multiplicar as contagens dá seis doze avos, que simplificam para um meio, e um meio é menor que as duas frações.",
      },
    },
    {
      id: "p3",
      prompt: "Calcule 3/4 ÷ 1/8.",
      hint: "Pergunte quantos oitavos cabem em três quartos.",
      answer: "6, porque três quartos são seis oitavos",
      feedback: {
        correct: "A divisão foi respondida como contagem de oitavos, então a regra não foi necessária.",
        incorrect:
          "Cada quarto contém dois oitavos, então três quartos contêm seis, e seis oitavos são o inteiro de três quartos.",
      },
    },
    {
      id: "p4",
      prompt: "Calcule 2 1/4 × 1 1/3.",
      hint: "Converta os dois números mistos para frações impróprias antes de multiplicar. Dois e um quarto são nove quartos, e um e um terço são quatro terços.",
      answer: "3, porque 9/4 × 4/3 = 36/12 = 3",
      feedback: {
        correct:
          "Os dois números mistos foram convertidos primeiro, então as partes inteiras não foram multiplicadas separadamente por engano.",
        incorrect:
          "Dois e um quarto são 9/4 e um e um terço são 4/3. Multiplicar dá 36/12, que simplifica para 3; multiplicar inteiros e frações separadamente dá 2 1/12 e não é o mesmo número.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcule 2/5 + 1/2.",
      modelAnswer: "9/10",
      marking: [
        "Reescreve as duas frações com denominador comum dez, em vez de somar numeradores e denominadores.",
        "Dá nove décimos, que é maior que um meio, como deve ser.",
      ],
      check: { accepted: ["9/10", "0.9", "0,9"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Um aluno escreve um terço mais um quarto igual a dois sétimos e diz que somou os numeradores e os denominadores. Explique por que essa resposta não pode estar certa e depois dê a soma correta.",
      modelAnswer:
        "Somar os denominadores soma dois tamanhos de parte, o que produz um tamanho de um sétimo que não pertence a nenhuma das frações. A soma de duas frações positivas tem de ser maior que cada parcela, e dois sétimos é menor que um terço, então falha numa verificação que não precisa de conta. As frações primeiro precisam ser escritas no mesmo tamanho de parte: um terço é quatro doze avos e um quarto é três doze avos, que somam sete doze avos.",
      marking: [
        "Diz que os denominadores indicam tamanhos de parte e não podem ser somados.",
        "Usa a verificação de tamanho: a soma deve exceder cada fração.",
        "Reescreve as duas frações em doze avos e dá sete doze avos.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Calcule 4 1/5 − 2 3/4. Dê a resposta como número misto.",
      modelAnswer: "1 9/20",
      marking: [
        "Converte os dois números mistos para frações impróprias: 21/5 e 11/4.",
        "Usa o denominador comum 20 e subtrai 55/20 de 84/20 para obter 29/20.",
        "Converte 29/20 de volta para 1 9/20.",
      ],
      check: { accepted: ["1 9/20", "29/20", "1.45", "1,45"] },
    },
    {
      id: "a4",
      kind: "structured",
      prompt:
        "Um padeiro tem 3 3/4 kg de farinha. Cada fornada cheia de bolos usa 2/3 kg. Calcule o número de fornadas cheias. Encontre quanta farinha sobra.",
      modelAnswer:
        "3 3/4 = 15/4. Dividir por 2/3 é o mesmo que multiplicar por 3/2: 15/4 × 3/2 = 45/8 = 5 5/8. Então dá para fazer 5 fornadas cheias. Cinco fornadas usam 5 × 2/3 = 10/3 kg. A farinha que sobra é 15/4 − 10/3 = 45/12 − 40/12 = 5/12 kg. O 5/8 em 5 5/8 são cinco oitavos de uma fornada, não cinco oitavos de quilograma.",
      marking: [
        "Converte 3 3/4 na fração imprópria 15/4 (M1).",
        "Troca a divisão por 2/3 pela multiplicação pelo recíproco 3/2, ou usa uma divisão equivalente com denominador comum (M1).",
        "Dá 45/8 ou 5 5/8 (A1).",
        "Interpreta o quociente como 5 fornadas cheias (A1).",
        "Encontra a massa restante como 5/12 kg, distinguindo-a da parte fracionária da contagem de fornadas (A1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Escreva 3 3/4 como fração imprópria.",
            marks: 1,
            answer: 3.75,
            accepted: ["15/4", "3.75", "3,75"],
            explanation:
              "Três inteiros são doze quartos, e os três quartos extras fazem quinze quartos. Então 3 3/4 = 15/4. O denominador continua quatro porque os pedaços ainda são quartos.",
          },
          {
            id: "b",
            prompt:
              "Calcule 3 3/4 ÷ 2/3. Mostre o cálculo e dê a resposta como número misto.",
            marks: 2,
            answer: 5.625,
            accepted: ["45/8", "5 5/8", "5.625", "5,625"],
            method: {
              id: "b:M1",
              marks: 1,
              prompt:
                "Mostre a divisão transformada em multiplicação pelo recíproco, ou uma divisão equivalente com denominador comum.",
              accept: [
                "15/4 × 3/2",
                "15/4 * 3/2",
                "15/4 ÷ 2/3",
                "45/12 ÷ 8/12",
                "45/12 / 8/12",
                "45 ÷ 8",
                "3 3/4 ÷ 2/3",
              ],
              label: "uma divisão correta por 2/3 (multiplicar por 3/2 ou dividir oitavos em doze avos)",
            },
            explanation:
              "15/4 ÷ 2/3 significa quantos dois terços cabem em quinze quartos. Dividir por uma fração é multiplicar pelo seu recíproco: 15/4 × 3/2 = 45/8. Quarenta e cinco oitavos são cinco inteiros e cinco oitavos, então 5 5/8. Um método com denominador comum dá a mesma contagem: 45/12 ÷ 8/12 = 45 ÷ 8 = 5 5/8. O recíproco é 3/2, não 2/3: a pergunta não pede dois terços da farinha.",
          },
          {
            id: "c",
            prompt: "Quantas fornadas CHEIAS o padeiro pode fazer?",
            marks: 1,
            answer: 5,
            accepted: ["5", "5 fornadas", "cinco"],
            explanation:
              "A divisão dá 5 5/8 fornadas. Cinco fornadas cheias usam 5 × 2/3 = 10/3 = 3 1/3 kg, e a farinha restante não basta para outra fornada de 2/3 kg. Então o padeiro pode fazer 5 fornadas cheias. A parte fracionária do quociente é uma fração de fornada, não um número de quilogramas.",
          },
          {
            id: "d",
            prompt: "Quanta farinha sobra? Dê a resposta em quilogramas.",
            marks: 1,
            answer: 5 / 12,
            tolerance: { abs: 0.0001 },
            accepted: ["5/12", "5/12 kg", "5/12kg", "0.4167", "0.417", "0,4167", "0,417"],
            unit: "kg",
            explanation:
              "Cinco fornadas usam 5 × 2/3 = 10/3 kg. Subtraia isso da farinha inicial: 15/4 − 10/3 = 45/12 − 40/12 = 5/12 kg. O 5/8 em 5 5/8 são cinco oitavos de uma fornada, não cinco oitavos de quilograma. Uma fornada é 2/3 kg, então a parte restante é 5/8 × 2/3 = 5/12 kg, o que concorda com a subtração.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "structured",
      prompt:
        "Calcule 2 1/3 × 3/4. Mostre o cálculo. Dê a resposta como número misto na forma mais simples.",
      modelAnswer:
        "2 1/3 = 7/3. Multiplicar numeradores e denominadores dá 7/3 × 3/4 = 21/12. O fator comum 3 se cancela: 21/12 = 7/4, que é 1 3/4. A resposta é maior que 3/4, como deve ser ao multiplicar por um número maior que um, e menor que 2 1/3, como deve ser ao multiplicar por um número menor que um.",
      marking: [
        "Converte 2 1/3 na fração imprópria 7/3 (M1).",
        "Multiplica numeradores e denominadores e depois simplifica 21/12 para 7/4 ou 1 3/4 (A1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Escreva 2 1/3 como fração imprópria.",
            marks: 1,
            answer: 7 / 3,
            tolerance: { abs: 0.0001 },
            accepted: ["7/3", "2.3333", "2.333", "2,3333", "2,333"],
            explanation:
              "Dois inteiros são seis terços, porque cada inteiro contém três terços. Some o terço extra: seis terços mais um terço são sete terços, então 2 1/3 = 7/3. O denominador continua três porque os pedaços ainda são terços.",
          },
          {
            id: "b",
            prompt:
              "Calcule 2 1/3 × 3/4. Dê a resposta como número misto na forma mais simples.",
            marks: 1,
            answer: 1.75,
            accepted: ["7/4", "1 3/4", "1.75", "1,75"],
            explanation:
              "Use a fração imprópria: 7/3 × 3/4 = 21/12. Tanto 21 quanto 12 são divisíveis por três, então 21/12 = 7/4. Sete quartos são um inteiro e três quartos, escritos 1 3/4. O três do numerador e o três do denominador se cancelam antes de multiplicar, o que é a mesma simplificação feita antes.",
          },
        ],
      },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Um padeiro tem 4 xícaras de farinha e cada pão precisa de 2/3 de xícara. Um aluno calcula 4 × 2/3 = 8/3 e diz que consegue assar dois pães e um pouco. Dê o número correto de pães. Explique qual operação a pergunta pede.",
      whyItTransfers:
        "O aluno precisa decidir se a situação é uma pergunta de parte de ou de quantos cabem, e depois escolher a operação correspondente. A aritmética nas duas leituras é fácil; a leitura é o conceito, e ela fica invisível numa conta isolada.",
      answer:
        "Seis pães, porque 4 ÷ 2/3 = 4 × 3/2 = 12/2 = 6: a pergunta pede quantos dois terços cabem em quatro xícaras, então é uma divisão. Multiplicar dá a farinha usada por dois pães e dois terços, que é a direção errada — responde quanto, não quantos.",
      marking: [
        "Dá 6 pães.",
        "Escreve a divisão 4 ÷ 2/3 e calcula, ou conta dois terços até quatro.",
        "Explica que a multiplicação responderia quanta farinha é usada, não quantos pães cabem.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Calcule 1/4 + 1/8.",
      answer: "3/8, porque um quarto é dois oitavos e mais um oitavo dá três.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Calcule 3/5 × 5/6.",
      answer: "1/2, porque quinze trinta avos simplificam para um meio.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Calcule 5/6 − 1/3 e explique por que sextos são um denominador comum útil.",
      answer:
        "1/2. Um terço são dois sextos, e cinco sextos menos dois sextos são três sextos, que simplificam para um meio. Sextos funcionam porque o denominador existente já é múltiplo de três.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Converta 3 2/5 em fração imprópria, depois multiplique por 5/17 e simplifique.",
      answer:
        "3 2/5 = 17/5. Multiplicar por 5/17 dá 85/85, que é 1. Converter primeiro revelou o fator comum 17 e 5.",
      when: "month-later",
    },
  ],
  summary: [
    "O denominador indica o tamanho de uma parte. O numerador conta essas partes.",
    "Só some ou subtraia quando os tamanhos são iguais. Reescreva com denominador comum primeiro.",
    "Multiplicar duas frações próprias encontra uma parte de uma parte. O produto é menor que cada fator. Um fator maior que um pode torná-lo maior.",
    "Dividir pergunta quantos do divisor cabem. É por isso que inverter o divisor e multiplicar dá a mesma contagem.",
    "Um número misto é um inteiro mais uma fração. Mude para fração imprópria antes de somar, subtrair, multiplicar ou dividir.",
  ],
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada fração é lida como uma contagem e um tamanho em palavras e em notação, então um denominador nunca é ouvido como um segundo número a somar.",
    },
    {
      need: "dyslexia",
      alternative:
        "A etapa do denominador comum é escrita em duas linhas separadas antes da soma, então a reescrita e a adição nunca ficam numa linha cheia.",
    },
    {
      need: "motor",
      alternative:
        "A resposta pode ser inserida como numerador e denominador separados, então nenhuma fração empilhada precisa ser desenhada num único campo.",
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
      attribution: "Escopo citado a partir do conteúdo publicado de matemática GCSE para número.",
      reproduction: "none",
    },
  ],
  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "pt",
      status: "machine",
      translator: "OpenMind research-based Portuguese draft; awaiting native Portuguese teacher check",
      lessonVersion: EN.version,
    },
  ],
};
