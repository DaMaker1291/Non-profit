import type { AuthoredLesson } from "../../../lesson-contract";
import { MATHS_FACTORS_PRIMES as EN } from "../factors-primes";

// Batch 44 — versão portuguesa provisória de factors-primes.
// Variante: português do Brasil (pt-BR). Termos de Portugal e da África
// lusófona aparecem uma vez entre parênteses.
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
    reference: "BNCC e Aprendizagens Essenciais: números primos, divisores, múltiplos, MDC, MMC e fatoração em primos",
    level: "Anos finais do ensino fundamental ao início do ensino médio",
    note: "Objetivo redigido a partir dos conteúdos publicados; nenhum texto de currículo é reproduzido.",
  },
  objectives: [
    {
      statement:
        "Decidir se um número é fator ou múltiplo. Encontrar todos os pares de fatores de um número inteiro.",
      evidence:
        "O aluno lista 1 × 36, 2 × 18, 3 × 12, 4 × 9 e 6 × 6 para 36, e explica que 36 é múltiplo de 6 enquanto 6 é fator de 36.",
    },
    {
      statement:
        "Escrever um número inteiro como produto de fatores primos. Usar notação de potência para repetições.",
      evidence:
        "O aluno decompõe 36 em 2 × 2 × 3 × 3 e escreve o mesmo produto como 2² × 3², dizendo que todos os fatores que restam são primos.",
    },
    {
      statement:
        "Encontrar o máximo divisor comum (MDC; em Portugal, m.d.c.) e o mínimo múltiplo comum (MMC; em Portugal, m.m.c.) a partir dos fatores primos.",
      evidence:
        "O aluno usa 24 = 2³ × 3 e 36 = 2² × 3² para obter MDC = 2² × 3 = 12 e MMC = 2³ × 3² = 72, e explica quais potências são escolhidas em cada caso.",
    },
    {
      statement:
        "Explicar por que um número maior que 1 tem apenas uma fatoração em primos. A ordem pode mudar, e nada mais.",
      evidence:
        "O aluno diz que dividir um número composto em fatores menores precisa parar nos primos, e que dois produtos de primos diferentes para o mesmo número contradiriam o fato de um primo não poder ser formado por outros primos.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["multiplication", "division"],
    check: [
      {
        id: "f1",
        question: "O que significa 7 × 8, e qual é a resposta?",
        answer: "Sete grupos de oito, ou oito grupos de sete; os dois dão 56.",
        targets: ["multiplication"],
      },
      {
        id: "f2",
        question: "Que pergunta 56 ÷ 7 responde?",
        answer:
          "Quantos grupos de 7 cabem em 56, que é 8; também reparte 56 em 7 partes iguais de 8.",
        targets: ["division"],
      },
    ],
  },
  introduction: {
    hook:
      "Um azulejista tem 36 azulejos quadrados. Ele quer um retângulo sem buracos. Pode fazer 1 fileira de 36. Pode fazer 2 fileiras de 18. Também pode fazer 3 fileiras de 12. Ou 4 fileiras de 9. Ou 6 fileiras de 6. Os mesmos 36 azulejos formam retângulos diferentes. Cada um é um par de fatores. O número de azulejos nunca muda.",
    why:
      "Fatores e múltiplos são duas direções de um mesmo fato de multiplicação. 6 × 6 = 36. Então 6 é fator de 36. E 36 é múltiplo de 6. Quando você vê as duas direções, MDC e MMC deixam de ser regras novas. Eles perguntam quais fatores primos dois números compartilham. E quais primos são necessários para formar os dois.",
  },
  explanation: [
    {
      heading: "Um fator divide; um múltiplo é feito multiplicando",
      paragraphs: [
        "Um fator de um número inteiro o divide exatamente. Não sobra resto. Os fatores de 36 são 1, 2, 3, 4, 6, 9, 12, 18 e 36. Eles vêm em pares. Um fato de divisão e um fato de multiplicação descrevem a mesma ligação. 4 × 9 = 36, então 4 e 9 são fatores. Comece com 1 × 36. Depois 2 × 18. Depois 3 × 12, 4 × 9 e 6 × 6. O par 6 × 6 aparece uma vez. Os dois fatores são o mesmo número.",
        "Um múltiplo de 6 é 6 vezes um número inteiro. Os múltiplos são 6, 12, 18, 24, 30 e assim por diante, para sempre. 36 é múltiplo de 6, porque 6 × 6 = 36. E 6 é fator de 36. As duas palavras não são a mesma. Um número só é fator de 36 se divide 36 exatamente. Só é múltiplo de 6 se 6 o divide exatamente. Então '9 é múltiplo de 36?' é outra pergunta. A resposta a ela é falsa. '9 é fator de 36?' é verdadeira.",
        "Todo número inteiro maior que 1 tem pelo menos dois fatores. São 1 e o próprio número. Um número primo tem exatamente esses dois fatores. Não tem outros. 2, 3, 5, 7, 11 e 13 são primos. 1 não é primo, porque tem apenas um fator. 4 não é primo, porque 2 × 2 = 4 acrescenta um terceiro fator. 9 não é primo, porque 3 × 3 = 9. Um número com mais de dois fatores é composto. O número 2 é o único primo par. Todo outro número par é divisível por 2.",
      ],
    },
    {
      heading: "A fatoração em primos divide um número em primos",
      paragraphs: [
        "Uma árvore de fatores começa com o número. Você o separa em qualquer par de fatores. Depois separa cada fator composto de novo. Você para quando só restam primos. Para 36: separe em 4 × 9. Separe 4 em 2 × 2. Separe 9 em 3 × 3. As folhas são 2, 2, 3 e 3. Então 36 = 2 × 2 × 3 × 3. Outra primeira separação dá as mesmas folhas. Tente 6 × 6. 6 = 2 × 3. As duas cópias dão 2 × 3 × 2 × 3. A ordem muda. Os primos não.",
        "A notação de potência conta fatores repetidos. 2 × 2 × 3 × 3 = 2² × 3². Um expoente não é enfeite. Não é outro número. É uma forma curta de escrever uma multiplicação repetida. É a mesma ideia de 4³, que significa 4 × 4 × 4. Uma fatoração em primos só termina quando todo fator é primo. 2 × 2 × 9 não terminou, porque 9 é composto. 3 × 12 não terminou, porque 12 é composto.",
        "A unicidade é o motor silencioso deste tema. Suponha que 36 tivesse dois conjuntos realmente diferentes de primos. Divida os primos que os conjuntos compartilham. Você teria dois produtos diferentes iguais ao mesmo número. E nenhum primo em comum. Isso é impossível, porque um primo não pode ser dividido em outros primos. Então uma árvore de fatores pode começar de muitas formas. Sempre termina nos mesmos primos. É também por isso que você pode ler MDC e MMC das fatorações em primos de uma vez. Não precisa listar todos os fatores.",
      ],
    },
    {
      heading: "O MDC pega primos compartilhados; o MMC pega as maiores potências",
      paragraphs: [
        "Escreva os dois números como produtos de primos. Alinhe os primos. Pegue 24 e 36. Para 24: 2 × 2 × 2 × 3 = 2³ × 3. Para 36: 2 × 2 × 3 × 3 = 2² × 3². Um divisor comum só pode usar primos que estão nas duas listas. Não pode usar mais cópias que o número com menos cópias. Os primos compartilhados são dois 2 e um 3. Então o máximo divisor comum (MDC; em Portugal, m.d.c.) é 2² × 3 = 12. O MDC é o maior número que divide 24 e 36 exatamente.",
        "Um múltiplo comum precisa conter primos suficientes para formar cada número. Para formar 24 você precisa de três 2 e um 3. Para formar 36 você precisa de dois 2 e dois 3. Pegue a maior potência de cada primo. Isso dá 2³ × 3² = 8 × 9 = 72. Esse é o mínimo múltiplo comum (MMC; em Portugal, m.m.c.). O MMC é o menor número que 24 e 36 dividem. O produto 24 × 36 = 864 também é múltiplo comum. Mas tem cópias extras dos primos compartilhados. Então não é o mínimo.",
        "Para dois números, MDC × MMC = produto dos números. Aqui 12 × 72 = 864 = 24 × 36. Essa identidade é uma verificação. Não é um método para decorar. Funciona porque o MDC guarda os primos compartilhados. O MMC guarda cada primo na maior potência. Entre os dois, cada primo é contado quantas vezes aparece. A identidade não funciona para três números. É por isso que o método dos fatores primos é o confiável.",
      ],
    },
    {
      heading: "O contexto diz se a pergunta é sobre fator ou múltiplo",
      paragraphs: [
        "Empacotar caixas iguais a partir de duas quantidades é uma pergunta de fator. O número em cada caixa precisa dividir as duas quantidades. 'Maior possível' pede o MDC. Dois eventos que se repetem e se encontram de novo é uma pergunta de múltiplo. A espera precisa ser múltiplo dos dois intervalos. 'Próximo encontro' pede o MMC. A aritmética pode ser a mesma. A decisão é o conceito.",
        "A verificação é sempre a mesma. Uma resposta de MDC precisa dividir os dois números. Não pode ser maior que nenhum deles. Uma resposta de MMC precisa ser pelo menos tão grande quanto os dois. E os dois números precisam dividi-la. Um aluno escreve 864 para o MMC de 24 e 36. É um múltiplo comum, não o mínimo. Outro escreve 6 para o MDC. É um divisor comum, não o máximo. As palavras 'máximo' e 'mínimo' fazem trabalho de verdade. Uma resposta que atende só à condição mais fraca não está terminada.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Os pares de fatores de 36 vão de 1 × 36 até 6 × 6, e todos dividem 36 sem resto. A lista mostra que os pares param em 6 × 6, porque o próximo repetiria um par.",
      notation: "1 × 36 = 36\n2 × 18 = 36\n3 × 12 = 36\n4 × 9 = 36\n6 × 6 = 36",
      caption:
        "Os pares param em 6 × 6. O próximo fator depois de 6 repetiria um par. 6 é a raiz quadrada de 36. É por isso que o par quadrado aparece uma vez.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Um retângulo de 4 por 9 azulejos tem 36 azulejos; virado, fica 9 por 4. A figura mostra que cada par de fatores de 36 é um retângulo com esses lados.",
      notation: "4 × 9 = 36",
      caption:
        "A área é o produto dos dois lados. Cada par de fatores de 36 é um retângulo com esses lados. Então 'par de fatores' tem a ver com forma e com aritmética.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Separe 36 em 4 × 9, depois 4 em 2 × 2 e 9 em 3 × 3. A árvore mostra 36 = 2² × 3², com 2 e 3 ao quadrado, e as folhas primas 2, 2, 3, 3.",
      notation: "36 = 4 × 9\n4 = 2 × 2\n9 = 3 × 3\n36 = 2 × 2 × 3 × 3 = 2² × 3²",
      caption:
        "A árvore de fatores termina quando toda folha é prima. Comece com 6 × 6 em vez disso. As quatro folhas primas são as mesmas. 6 = 2 × 3.",
    },
    {
      id: "r4",
      kind: "maths.number-line",
      body:
        "MMC significa mínimo múltiplo comum, sem unidade. O esquema mostra que os múltiplos de 6 e de 8 se encontram primeiro em 24, o menor múltiplo comum.",
      notation: "6: 6, 12, 18, 24, 30, ...\n8: 8, 16, 24, 32, ...\nMMC(6, 8) = 24",
      caption:
        "Um múltiplo comum é um número que as duas listas alcançam. O menor é o primeiro ponto de encontro. O produto 48 também é comum, mas não é o menor.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Escreva 36 como produto de fatores primos e depois em forma de potência.",
      steps: [
        {
          move: "Separe 36 em um par de fatores: 4 × 9.",
          why: "Qualquer par de fatores serve para começar. O método não precisa da separação mais esperta.",
        },
        {
          move: "Separe 4 em 2 × 2. Separe 9 em 3 × 3.",
          why: "4 e 9 são compostos. Cada um precisa ser dividido mais. 2 e 3 são primos, então não podem ser separados.",
        },
        {
          move: "Junte as folhas primas: 2 × 2 × 3 × 3. Então 36 = 2² × 3².",
          why: "O expoente conta quantas vezes cada primo aparece. Há dois 2 e dois 3. Então os dois expoentes são 2.",
        },
      ],
      answer: "36 = 2 × 2 × 3 × 3 = 2² × 3²",
    },
    {
      id: "w2",
      prompt: "Encontre o MDC e o MMC de 24 e 36.",
      steps: [
        {
          move: "Escreva os dois como produtos de primos. 24 = 2³ × 3. E 36 = 2² × 3².",
          why: "A fatoração em primos é uma linguagem comum. Nela, os dois números podem ser comparados.",
        },
        {
          move: "Para o MDC, pegue os primos compartilhados na menor potência. Isso dá 2² × 3 = 12.",
          why: "Um divisor comum não pode usar um primo que falta em um dos números. Não pode usar mais cópias que o número com menos cópias. A menor potência é a maior quantidade compartilhada.",
        },
        {
          move: "Para o MMC, pegue cada primo na maior potência. Isso dá 2³ × 3² = 8 × 9 = 72.",
          why: "Um múltiplo comum precisa conter primos suficientes para formar cada número. A maior potência de cada primo é exatamente o necessário.",
        },
        {
          move: "Verifique: 12 × 72 = 864 = 24 × 36.",
          why: "Para dois números, MDC vezes MMC é igual ao produto. A verificação pega uma potência errada antes de você usar a resposta.",
        },
      ],
      answer: "MDC = 12; MMC = 72",
    },
    {
      id: "w3",
      prompt:
        "Às 09:00 dois sinos tocam juntos. Um toca a cada 18 minutos e o outro a cada 24 minutos. Quando eles tocam juntos de novo?",
      steps: [
        {
          move: "A espera precisa ser múltiplo de 18 e de 24.",
          why: "O primeiro sino toca em múltiplos de 18 minutos depois das nove. O segundo toca em múltiplos de 24. Eles só se encontram num número que as duas listas alcançam.",
        },
        {
          move: "Encontre MMC(18, 24). 18 = 2 × 3² e 24 = 2³ × 3. Então o MMC é 2³ × 3² = 72.",
          why: "A maior potência de 2 é 2³. A maior potência de 3 é 3². Potências menores não formariam um dos números.",
        },
        {
          move: "Some 72 minutos a 09:00. O próximo horário é 10:12.",
          why: "O MMC é uma espera em minutos. Não é um horário. Sessenta minutos levam o relógio a 10:00. Os outros 12 minutos levam a 10:12.",
        },
      ],
      answer: "10:12",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "1 é um número primo, porque não tem outros fatores além de 1 e dele mesmo.",
      whyItFails:
        "Um primo tem exatamente dois fatores diferentes. São 1 e o próprio número. Para 1, esses são o mesmo fator. Então 1 tem um fator, não dois. Tratar 1 como primo também quebra a unicidade. 36 poderia ser 2² × 3². Ou 1 × 2² × 3². Ou 1 × 1 × 2² × 3². A fatoração deixaria de ser única.",
      correction:
        "Os primos começam em 2. Um primo tem exatamente dois fatores diferentes, 1 e ele mesmo. 1 não é primo nem composto. É a unidade.",
      contrast: {
        wrong: "1 é primo porque nada mais o divide",
        right: "2, 3, 5, 7, 11, ... são primos; 1 não é primo",
      },
    },
    {
      id: "m2",
      belief: "9 é múltiplo de 36 porque 36 é maior que 9.",
      whyItFails:
        "Ser menor não faz um número ser múltiplo. Um múltiplo de 36 é 36 vezes um número inteiro. São 36, 72, 108 e assim por diante. Todos são pelo menos 36. 9 é fator de 36, porque 9 × 4 = 36. A ligação tem direção. Invertê-la transforma um fato verdadeiro de fator em um fato falso de múltiplo.",
      correction:
        "Pergunte qual número está sendo multiplicado. 9 × 4 = 36 faz 9 fator de 36. E 36 múltiplo de 9. Um múltiplo de 36 precisa ser 36 vezes um número inteiro.",
      contrast: {
        wrong: "9 é múltiplo de 36",
        right: "9 é fator de 36; 36 é múltiplo de 9",
      },
    },
    {
      id: "m3",
      belief: "O MDC de 24 e 36 é 6 porque 6 é um divisor comum.",
      whyItFails:
        "6 divide os dois números. Então é um divisor comum. Mas a pergunta pede o máximo divisor comum. 12 também divide os dois: 24 ÷ 12 = 2 e 36 ÷ 12 = 3. E 12 é maior que 6. Então 6 não pode ser o máximo. Parar no primeiro divisor comum é uma busca que não terminou.",
      correction:
        "Use as fatorações em primos: 24 = 2³ × 3 e 36 = 2² × 3². Pegue os primos compartilhados nas menores potências. Isso dá 2² × 3 = 12. Verifique que 12 divide os dois. E verifique que não existe divisor comum maior.",
      contrast: {
        wrong: "MDC(24, 36) = 6 porque os dois são pares e divisíveis por 6",
        right: "MDC(24, 36) = 12 = 2² × 3",
      },
    },
    {
      id: "m4",
      belief: "O MMC de 24 e 36 é 864 porque 24 × 36 = 864.",
      whyItFails:
        "864 é um múltiplo comum. 24 e 36 o dividem. Mas não é o mínimo. O produto sempre tem cópias extras dos primos compartilhados. Aqui 24 × 36 conta o 2² × 3 compartilhado duas vezes. O MMC precisa de cada primo só na maior potência.",
      correction:
        "Pegue a maior potência de cada primo presente: 2³ × 3² = 72. Verifique que 72 ÷ 24 = 3 e 72 ÷ 36 = 2. O produto é um limite superior. Não é a resposta de 'mínimo'.",
      contrast: {
        wrong: "MMC(24, 36) = 24 × 36 = 864",
        right: "MMC(24, 36) = 2³ × 3² = 72",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Liste todos os pares de fatores de 40.",
      hint:
        "Comece com 1 × 40 e suba. Pare quando o fator testado for repetir um par que você já tem.",
      answer:
        "1 × 40, 2 × 20, 4 × 10 e 5 × 8. O próximo candidato é 8, que repetiria 5 × 8.",
      feedback: {
        correct:
          "Os pares estão completos e a busca parou na fronteira da raiz quadrada, onde os pares começam a se repetir.",
        incorrect:
          "Teste cada número inteiro a partir de 1: 1 × 40, 2 × 20, 3 não divide 40, 4 × 10, 5 × 8, e 6, 7 não dividem 40. O par 8 × 5 repete 5 × 8, então a lista está completa.",
      },
    },
    {
      id: "p2",
      prompt: "Escreva 60 como produto de fatores primos em forma de potência.",
      hint: "Comece com 6 × 10 e depois separe os dois fatores em primos.",
      answer: "60 = 2 × 2 × 3 × 5 = 2² × 3 × 5",
      feedback: {
        correct:
          "Todo fator que resta é primo, e o 2 repetido está escrito com expoente.",
        incorrect:
          "6 × 10 = (2 × 3) × (2 × 5) = 2 × 2 × 3 × 5. Dois 2 formam 2², e o 3 e o 5 aparecem uma vez cada, então 60 = 2² × 3 × 5.",
      },
    },
    {
      id: "p3",
      prompt: "Encontre o MDC e o MMC de 18 e 30.",
      hint:
        "18 = 2 × 3² e 30 = 2 × 3 × 5. Para o MDC pegue os primos compartilhados na menor potência; para o MMC pegue cada primo na maior potência.",
      answer: "MDC = 6; MMC = 90",
      feedback: {
        correct:
          "O MDC usa 2 × 3, e o MMC usa 2 × 3² × 5; as duas verificações dividem corretamente.",
        incorrect:
          "Os primos compartilhados são um 2 e um 3, então MDC = 6. O MMC precisa da maior potência de cada primo presente: 2 × 3² × 5 = 90. Verifique 90 ÷ 18 = 5 e 90 ÷ 30 = 3.",
      },
    },
    {
      id: "p4",
      prompt:
        "Uma professora tem 24 réguas e 36 lápis. Eles são separados em pacotes iguais, sem sobras, cada pacote com apenas um tipo de item e todos os pacotes com a mesma quantidade de itens. Qual é o maior número de itens em cada pacote?",
      hint:
        "O número em cada pacote precisa dividir 24 e 36. 'Maior' significa o MDC.",
      answer:
        "12 itens por pacote, porque MDC(24, 36) = 12; isso dá 2 pacotes de réguas e 3 pacotes de lápis.",
      feedback: {
        correct:
          "O contexto foi lido como uma pergunta de divisor comum e o MAIOR divisor foi escolhido, não apenas um divisor comum.",
        incorrect:
          "O tamanho do pacote precisa dividir 24 e 36, então é um divisor comum. O máximo divisor comum é 12: 24 ÷ 12 = 2 e 36 ÷ 12 = 3, sem resto. 6 é um divisor comum, mas não o máximo, então não usa o maior pacote possível.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Escreva 36 como produto de fatores primos. Não use notação de potência.",
      modelAnswer: "2 × 2 × 3 × 3",
      marking: [
        "Todos os quatro fatores são primos; nenhum fator composto resta.",
        "Os quatro fatores multiplicam para 36. As duas condições são necessárias para o único ponto.",
      ],
      check: {
        accepted: ["2 × 2 × 3 × 3", "2*2*3*3", "2 x 2 x 3 x 3", "2x2x3x3", "2, 2, 3, 3"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Escreva 36 como produto de fatores primos. Use forma de potência, com expoente para repetições.",
      modelAnswer: "2² × 3²",
      marking: [
        "Escreve os dois 2 repetidos e os dois 3 repetidos usando expoentes, não como quatro fatores separados.",
        "A expressão é exatamente 2² × 3² e ainda é igual a 36. As duas condições são necessárias para o único ponto.",
      ],
      check: {
        accepted: [
          "2^2 × 3^2",
          "2^2*3^2",
          "2^2 x 3^2",
          "2^2x3^2",
          "2² × 3²",
          "2²*3²",
          "2²x3²",
        ],
      },
    },
    {
      id: "a3",
      kind: "structured",
      prompt: "Complete a tabela com uma resposta correta em cada linha.",
      modelAnswer:
        "Um fator de 36 maior que 10: 12 (18 e 36 também estão corretos). Um múltiplo de 7 entre 20 e 30: 21 (28 também está correto).",
      marking: [
        "Escolhe um número que divide 36 exatamente e é maior que 10 (1 ponto).",
        "Escolhe um número que é 7 vezes um número inteiro e fica entre 20 e 30 (1 ponto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Escreva um fator de 36 que seja maior que 10.",
            marks: 1,
            answer: 0,
            response: "table",
            table: {
              columns: ["Sua resposta"],
              rows: [
                {
                  label: "Um fator de 36 maior que 10",
                  cells: [{ answer: 12, accepted: ["18", "36"] }],
                },
              ],
            },
            explanation:
              "Um fator de 36 precisa dividi-lo exatamente: 12 × 3 = 36, 18 × 2 = 36 e 36 × 1 = 36, então 12, 18 ou 36 servem. 9 é menor que 10, e 8 não divide 36 exatamente porque 36 ÷ 8 deixa resto 4.",
          },
          {
            id: "b",
            prompt: "Escreva um múltiplo de 7 que fique entre 20 e 30.",
            marks: 1,
            answer: 0,
            response: "table",
            table: {
              columns: ["Sua resposta"],
              rows: [
                {
                  label: "Um múltiplo de 7 entre 20 e 30",
                  cells: [{ answer: 21, accepted: ["28"] }],
                },
              ],
            },
            explanation:
              "Um múltiplo de 7 é 7 vezes um número inteiro: 7, 14, 21, 28, 35, ... Entre 20 e 30 os únicos múltiplos são 21 (7 × 3) e 28 (7 × 4). 24 não é múltiplo de 7, e 14 é menor que 20.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Escreva todos os divisores comuns de 9 e 12.",
      modelAnswer: "1 e 3",
      marking: [
        "Dá 1 e 3.",
        "Não inclui nenhum número que não divida 9 ou 12; as duas condições são necessárias para o único ponto.",
      ],
      check: {
        accepted: ["1 and 3", "1, 3", "1,3", "3 and 1", "1 and 3 only", "1 e 3", "1, 3", "1 e 3 apenas"],
      },
    },
    {
      id: "a5",
      kind: "structured",
      prompt: "Para os números 9 e 12, calcule o MDC e o MMC.",
      modelAnswer:
        "MDC = 3 e MMC = 36, porque 3 é o maior divisor compartilhado e 36 é o primeiro múltiplo compartilhado.",
      marking: [
        "O MDC é o maior número que divide 9 e 12 (1 ponto).",
        "O MMC é o menor número que 9 e 12 dividem (1 ponto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Calcule o máximo divisor comum (MDC) de 9 e 12.",
            marks: 1,
            answer: 3,
            explanation:
              "Os divisores de 9 são 1, 3 e 9; os divisores de 12 são 1, 2, 3, 4, 6 e 12. Os divisores compartilhados são 1 e 3, e o maior é 3. Então MDC(9, 12) = 3.",
          },
          {
            id: "b",
            prompt: "Calcule o mínimo múltiplo comum (MMC) de 9 e 12.",
            marks: 1,
            answer: 36,
            explanation:
              "Múltiplos de 9 são 9, 18, 27, 36, ... e múltiplos de 12 são 12, 24, 36, ... O primeiro número nas duas listas é 36, então MMC(9, 12) = 36. O produto 9 × 12 = 108 também é múltiplo comum, mas não é o mínimo.",
          },
        ],
      },
    },
    {
      id: "a6",
      kind: "structured",
      prompt: "Encontre o MDC e o MMC de 24 e 36. Use fatorações em primos.",
      modelAnswer: "24 = 2³ × 3 e 36 = 2² × 3²; MDC = 2² × 3 = 12; MMC = 2³ × 3² = 72.",
      marking: [
        "O MDC é o produto dos primos compartilhados nas menores potências (1 ponto).",
        "O MMC é o produto de cada primo na maior potência (1 ponto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Calcule o MDC de 24 e 36.",
            marks: 1,
            answer: 12,
            explanation:
              "24 = 2 × 2 × 2 × 3 e 36 = 2 × 2 × 3 × 3. Os primos compartilhados são dois 2 e um 3, então o MDC é 2 × 2 × 3 = 12. Verifique: 24 ÷ 12 = 2 e 36 ÷ 12 = 3.",
          },
          {
            id: "b",
            prompt: "Calcule o MMC de 24 e 36.",
            marks: 1,
            answer: 72,
            explanation:
              "Pegue cada primo na maior potência: 2³ × 3² = 8 × 9 = 72. Verifique: 72 ÷ 24 = 3 e 72 ÷ 36 = 2. O produto 24 × 36 = 864 é múltiplo comum, mas não é o mínimo porque conta os primos compartilhados duas vezes.",
          },
        ],
      },
    },
    {
      id: "a7",
      kind: "constructed-response",
      prompt:
        "Explique por que um número inteiro maior que 1 tem apenas uma fatoração em primos. Diga por que a ordem dos fatores não conta. Use 36 = 2² × 3² como exemplo.",
      modelAnswer:
        "Um número composto pode ser separado em fatores menores até que todo fator seja primo; o processo precisa parar porque os fatores ficam menores e não podem ficar abaixo de 2. Se 36 tivesse outra fatoração em primos, dividir os primos que os dois produtos compartilham deixaria dois produtos diferentes de primos iguais ao mesmo número e sem fator primo comum. Isso é impossível: um primo não pode ser formado multiplicando outros primos, então os produtos restantes teriam de ser iguais. Os primos em 2² × 3² são, portanto, os únicos primos que multiplicam para 36; mudar a ordem deles não muda nada no produto.",
      marking: [
        "Explica que a fatoração repetida precisa terminar em primos (1 ponto).",
        "Explica por que dois produtos diferentes de primos não podem representar o mesmo número, ou usa o argumento dos primos compartilhados para 36 (1 ponto).",
      ],
    },
    {
      id: "a8",
      kind: "constructed-response",
      prompt:
        "Dois eventos se repetem a cada 15 minutos e a cada 20 minutos, começando juntos às 08:00. Um aluno diz que o próximo encontro é às 08:35 porque 15 + 20 = 35. Explique por que 35 não é um múltiplo comum. Dê os três primeiros múltiplos comuns de 15 e 20.",
      modelAnswer:
        "Um múltiplo comum precisa aparecer nas duas programações. A programação de 15 minutos tem 15, 30, 45, 60, 75, 90; a de 20 minutos tem 20, 40, 60, 80, 100. 35 não aparece em nenhuma, então não pode ser um horário em que os dois eventos acontecem. Os três primeiros múltiplos comuns são 60, 120 e 180 minutos, que são 09:00, 10:00 e 11:00.",
      marking: [
        "Diz que um múltiplo comum precisa ser múltiplo dos dois números, e 35 não é.",
        "Lista as programações ou os múltiplos para mostrar que 35 está ausente.",
        "Dá 60, 120 e 180 como os três primeiros múltiplos comuns.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Uma escola compra 48 canetas vermelhas e 60 canetas azuis. As canetas são embaladas em caixas iguais. Cada caixa contém canetas de apenas uma cor, todas as caixas têm a mesma quantidade de canetas e não sobram canetas. Qual é o maior número de canetas que cada caixa pode conter, e quantas caixas são necessárias?",
      whyItTransfers:
        "O aluno precisa decidir que o tamanho da caixa é um divisor comum de 48 e 60, escolher o maior e depois dividir as duas quantidades para obter o número de caixas. A decisão vem primeiro; a aritmética é a parte fácil.",
      answer:
        "12 canetas por caixa. 48 ÷ 12 = 4 caixas de canetas vermelhas e 60 ÷ 12 = 5 caixas de canetas azuis, então 9 caixas no total. O MDC é 12; 6 é um divisor comum, mas não o máximo, então precisaria de mais caixas que o necessário.",
      marking: [
        "Reconhece o tamanho da caixa como um divisor comum e escolhe o MDC.",
        "Dá 12 canetas por caixa.",
        "Divide as duas quantidades por 12 e dá 9 caixas no total.",
      ],
    },
    {
      id: "t2",
      prompt:
        "Dois ônibus saem de uma estação a cada 15 minutos e a cada 20 minutos. Eles saem juntos às 08:00. Quando vão sair juntos de novo, e por que a resposta não é 35 minutos depois?",
      whyItTransfers:
        "A situação é uma pergunta de múltiplo comum, mas a jogada errada tentadora é somar os intervalos. O aluno precisa explicar por que a adição não modela duas programações repetidas independentes.",
      answer:
        "Às 09:00, porque MMC(15, 20) = 60 minutos. O primeiro ônibus sai às 08:15, 08:30, 08:45 e 09:00; o segundo às 08:20, 08:40 e 09:00. A primeira saída comum depois das 08:00 é 09:00. Somar 15 + 20 = 35 não descreve saída nenhuma: às 08:35 nenhum ônibus sai, e os ônibus fizeram duas e uma viagens respectivamente. 35 é a soma de um intervalo de cada programação, não um horário que aparece nas duas.",
      marking: [
        "Dá 09:00 ou 60 minutos depois das 08:00.",
        "Usa o MMC em vez da soma.",
        "Explica que 35 não é uma saída comum: às 08:35 nenhum ônibus sai, e as duas programações não se encontraram.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Liste os pares de fatores de 28.",
      answer: "1 × 28, 2 × 14 e 4 × 7.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Escreva 45 como produto de fatores primos em forma de potência.",
      answer: "45 = 3 × 3 × 5 = 3² × 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Encontre o MDC e o MMC de 16 e 24. Verifique com MDC × MMC = 16 × 24.",
      answer: "16 = 2⁴ e 24 = 2³ × 3, então MDC = 2³ = 8 e MMC = 2⁴ × 3 = 48. Verificação: 8 × 48 = 384 = 16 × 24.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt:
        "Uma loja tem 30 cadernos e 42 pastas. Eles são embalados em caixas iguais, sem sobras e com apenas um tipo de item em cada caixa. Qual é o maior número de itens por caixa?",
      answer:
        "6, porque MDC(30, 42) = 6. 30 ÷ 6 = 5 caixas e 42 ÷ 6 = 7 caixas, então 12 caixas no total.",
      when: "month-later",
    },
  ],
  summary: [
    "Um fator divide um número exatamente. Um múltiplo é esse número vezes um número inteiro.",
    "Um primo tem exatamente dois fatores diferentes, 1 e ele mesmo. 1 não é primo.",
    "A fatoração em primos divide um número até que todo fator seja primo. A notação de potência conta primos repetidos.",
    "O MDC usa os primos compartilhados nas menores potências. O MMC usa cada primo na maior potência.",
    "O contexto decide. Grupos idênticos usam o MDC. Eventos que se repetem e se encontram de novo usam o MMC.",
  ],
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Árvores de fatores são escritas como uma sequência de linhas de multiplicação, então a estrutura é lida em ordem em vez de inferida de um desenho. Potências são escritas com expoente e em palavras.",
    },
    {
      need: "dyslexia",
      alternative:
        "Os métodos de MDC e MMC são separados em dois blocos identificados, e os primos compartilhados são listados antes de qualquer multiplicação, então os dois procedimentos não se misturam num único parágrafo.",
    },
    {
      need: "motor",
      alternative:
        "Respostas de fator e múltiplo podem ser digitadas como algarismos ou como produto com espaços; as formas aceitas incluem × e *, então o teclado não decide a nota.",
    },
  ],
  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Escrito para a OpenMind.",
      reproduction: "none",
      note: "Todas as explicações, exemplos, práticas e itens de avaliação desta lição são originais da OpenMind.",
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
