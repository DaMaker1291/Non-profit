import type { AuthoredLesson } from "../../../lesson-contract";
import { MATHS_ALGEBRA_EXPRESSIONS as EN } from "../maths-algebra-expressions";

// Batch 44 — versão portuguesa provisória de algebra-expressions.
// Variante: português do Brasil (pt-BR).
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
    reference: "BNCC e Aprendizagens Essenciais: linguagem algébrica, termos semelhantes e desenvolvimento de parênteses",
    level: "Anos finais do ensino fundamental ao início do ensino médio",
    note: "Escopo citado a partir do conteúdo curricular publicado de Matemática (BNCC e Aprendizagens Essenciais). Nenhum texto de currículo ou livro didático é reproduzido.",
  },
  objectives: [
    {
      statement:
        "Ler 5x como uma contagem de x. Explicar como 5x, 5 + x e x vezes x são diferentes.",
      evidence:
        "Para x = 4, o aluno calcula 5x como 20, distingue de 5 + x = 9 e explica que x multiplicado por x é x², não 2x.",
    },
    {
      statement:
        "Simplificar uma expressão reunindo termos com a mesma letra. Dizer por que termos diferentes não podem ser juntados.",
      evidence:
        "O aluno simplifica 7x + 4 − 3x + 9 para 4x + 13, agrupa os termos com x separados das constantes e rejeita 3x + 2y = 5xy com uma substituição.",
    },
    {
      statement:
        "Desenvolver um parêntese multiplicando cada termo dentro dele. Verificar a resposta com um valor.",
      evidence:
        "O aluno desenvolve 3(x + 4) para 3x + 12, explica por que 3x + 4 é pequeno demais e confere as duas formas em x = 2 obtendo 18 em cada uma.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["order-ops"],
    check: [
      {
        id: "d1",
        question: "Calcule 3 + 4 × 2.",
        answer:
          "11. A multiplicação forma uma quantidade de oito. O três é somado a ela. Calcular da esquerda para a direita daria 14 por engano.",
        targets: ["order-ops"],
      },
      {
        id: "d2",
        question: "Calcule (3 + 4) × 2.",
        answer:
          "14. O parêntese faz de sete a quantidade que é dobrada. É um agrupamento diferente da primeira verificação.",
        targets: ["order-ops"],
      },
    ],
  },
  introduction: {
    hook:
      "Uma escola guarda seus marcadores de lousa em caixas iguais. Cada caixa contém o mesmo número desconhecido de marcadores. A prateleira tem três caixas e quatro marcadores soltos. Você pode escrever o total como 3x + 4. Isso é mais curto que desenhar cada caixa. Só é útil se você ainda consegue responder perguntas. Quantos marcadores há se uma caixa contém seis? O que acontece se outra professora acrescentar mais duas caixas? A expressão é uma descrição curta de uma quantidade. Não é um código para decorar.",
    why:
      "A álgebra começa quando um número ainda não é conhecido. Você ainda precisa contá-lo, combiná-lo e compará-lo. Uma letra é um nome para esse número. O número na frente da letra diz quantas cópias você tem. Um problema pode dar à letra valores diferentes. Dentro de uma expressão, a letra representa um único valor. Três movimentos seguem dessa ideia. Reúna os termos que descrevem o mesmo tipo de coisa. Desenvolva um parêntese que multiplica uma quantidade inteira. Coloque um valor para verificar que a expressão ainda significa a mesma coisa.",
  },
  explanation: [
    {
      heading: "Uma letra é um número com nome",
      paragraphs: [
        "Em 5x, o 5 é chamado coeficiente. O x é a incógnita. A expressão significa cinco cópias de x somadas. Se x é 4, o valor é 20. Não significa cinco seguido de quatro. Também não significa cinco mais quatro. O coeficiente diz quantas cópias da incógnita você tem. A letra diz qual incógnita está sendo contada. Então 5x e 5 + x são expressões diferentes. Elas têm os mesmos dois símbolos, mas não têm a mesma quantidade.",
        "Uma letra pode ser uma variável. Uma variável é um número que muda de caso para caso. Uma letra também pode ser uma incógnita. Uma incógnita é um número que você ainda não encontrou. Um caderno custa £3. O custo de n cadernos é 3n. Aqui n é uma variável, porque o número de cadernos pode mudar. Agora pegue três caixas e quatro marcadores soltos, com vinte e dois marcadores no total. Aqui x é uma incógnita, porque há um valor para encontrar. A álgebra funciona do mesmo jeito nos dois casos. Coloque um valor e a expressão vira um número. Mantenha esse significado em vista. Assim você não trata x como um objeto. E não lê x como uma forma curta de escrever o algarismo 1.",
      ],
    },
    {
      heading: "Só termos semelhantes podem ser contados juntos",
      paragraphs: [
        "Termos são as partes de uma expressão. A adição e a subtração os separam. Em 7x + 4 − 3x + 9 há quatro termos. Dois são termos com x. Dois são constantes. Os termos com x são semelhantes, porque a parte literal é exatamente a mesma. As constantes também são semelhantes, porque não têm parte literal. Reúna 7x e −3x para obter 4x. Reúna 4 e 9 para obter 13. A expressão simplifica para 4x + 13. A ordem dos termos não muda o valor. Agrupar as famílias torna a contagem fácil de ver.",
        "Termos com letras diferentes não podem ser juntados. Você não pode somar os coeficientes. Em 3x + 2y, x e y são incógnitas diferentes. A expressão conta três de uma coisa e dois de outra. Então fica 3x + 2y. Escrever 5xy inventa um produto que nunca estava na pergunta. A substituição mostra o erro rápido. Pegue x = 2 e y = 2. A expressão original é 10. A expressão 5xy é 20. A mesma regra mantém x e x² separados. Um x é um comprimento. x² é uma área. Então 3x + 2x² não vira 5x² nem 5x ao cubo. As partes literais nomeiam quantidades de tamanhos diferentes.",
      ],
    },
    {
      heading: "Desenvolver multiplica o parêntese inteiro",
      paragraphs: [
        "Um parêntese agrupa termos numa quantidade. Em 3(x + 4), a quantidade inteira x + 4 é triplicada. Então o x e o 4 são triplicados. Isso dá 3x + 12. O modelo de área mostra por quê. Desenhe um retângulo com três unidades de altura. Divida a largura numa parte chamada x e numa parte chamada 4. O retângulo grande tem área 3x. O retângulo estreito tem área 12. A área total é a soma dos dois. Desenvolver escreve as duas áreas separadamente. Nomear o retângulo inteiro de uma vez faz o mesmo trabalho num passo.",
        "A regra também funciona com uma subtração dentro do parêntese. Também funciona quando o fator é negativo. Em 4(2x − 3), o 4 multiplica 2x e −3. Isso dá 8x − 12. Em −2(x + 5), o sinal de menos pertence ao fator. Os dois produtos mudam de sinal, então a resposta é −2x − 10. Uma boa verificação é colocar um número depois de desenvolver. Pegue x = 1. Então 4(2x − 3) é 4 × (−1) = −4. E 8x − 12 é 8 − 12 = −4. Se os dois valores forem diferentes, você esqueceu um termo ou perdeu um sinal.",
      ],
    },
    {
      heading: "A substituição mostra que a expressão ainda significa o mesmo",
      paragraphs: [
        "Substituir significa colocar um número no lugar de cada cópia da letra. Depois você calcula o resultado. Calcular é encontrar o valor. É o teste mais direto de uma simplificação. A expressão original e a simplificada precisam dar o mesmo valor para todo número permitido. Pegue 7x + 4 − 3x + 9 e sua simplificação 4x + 13. Em x = 2 a original dá 21: 14 + 4 − 6 + 9. A expressão simplificada é 8 + 13 = 21. Suponha que um aluno escreveu 4x + 9. Então o valor seria 17. A verificação encontra a constante que falta de imediato.",
        "A substituição também transforma uma expressão numa ferramenta. Pegue um retângulo. A largura é x centímetros. O comprimento é o dobro da largura mais cinco centímetros. O perímetro é 2x + 2(2x + 5). Isso simplifica para 6x + 10. Em x = 8 o perímetro é 58 centímetros. A álgebra não mudou o retângulo. Tornou a relação curta o suficiente para calcular, comparar e usar de novo. A última substituição não é um extra. Ela liga a expressão de volta à quantidade que descreve.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x representa o número de marcadores dentro de cada caixa, sem unidade. A expressão mostra que 3x é três cópias de x e o 4 são quatro marcadores soltos, que não se juntam com x.",
      notation: "3x + 4",
      caption:
        "O 3 diz que há três caixas. O x nomeia o que há numa caixa. O 4 conta marcadores soltos, então é uma família separada. Não pode ser juntado com as caixas.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "x representa a largura desconhecida, sem unidade. A figura mostra que 3(x + 4) é a soma das áreas 3x e 12 dos dois retângulos.",
      notation: "3(x + 4) = 3 × x + 3 × 4 = 3x + 12",
      caption:
        "O modelo de área mostra por que cada termo do parêntese é multiplicado. O 12 não é um extra. É a área do segundo retângulo.",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 4, label: "4" },
          ],
          heightParts: [{ units: 3, label: "3" }],
        },
        caption:
          "Três linhas de altura 3 cobrem uma faixa de largura x e uma faixa de largura 4. As duas áreas são 3x e 12. O retângulo inteiro é 3x + 12. O parêntese descreve a mesma quantidade. Você pode ler o total na figura.",
      },
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x representa um número, sem unidade. A regra mostra que 7x − 3x dá 4x e 4 + 9 dá 13, então os termos semelhantes se reúnem em 4x + 13.",
      notation: "7x + 4 − 3x + 9 = (7x − 3x) + (4 + 9) = 4x + 13",
      caption:
        "Os termos com x se combinam em quatro cópias de x. As constantes se combinam em treze. Os dois resultados ficam separados, porque descrevem tipos diferentes de quantidade.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Simplifique 7x + 4 − 3x + 9.",
      steps: [
        {
          move: "Agrupe os termos com x. Agrupe as constantes. Isso dá 7x − 3x e 4 + 9.",
          why:
            "Só termos com a mesma parte literal podem ser contados juntos. Agrupar primeiro dificulta juntar um termo com x e uma constante por engano.",
        },
        {
          move: "Subtraia os coeficientes de x: 7 − 3 = 4. Os termos com x formam 4x.",
          why:
            "Os coeficientes contam cópias da mesma incógnita. As contagens se subtraem. A parte literal continua x.",
        },
        {
          move: "Some as constantes: 4 + 9 = 13. A expressão simplificada é 4x + 13.",
          why:
            "As constantes são uma família separada, então 13 continua constante. A resposta guarda o 4 dos termos com x e o 13 das constantes.",
        },
      ],
      answer: "4x + 13",
    },
    {
      id: "w2",
      prompt: "Desenvolva e simplifique 3(2x − 5) + 4x.",
      steps: [
        {
          move: "Multiplique os dois termos do parêntese por 3. 3 × 2x = 6x, e 3 × (−5) = −15.",
          why:
            "O parêntese é uma quantidade sendo triplicada. Todo termo dentro é triplicado. Multiplicar só o 2x deixaria o −5 no tamanho antigo.",
        },
        {
          move: "Escreva o desenvolvimento como 6x − 15 + 4x. Depois reúna os termos com x.",
          why:
            "O 6x e o 4x são semelhantes. O −15 é constante. Os termos semelhantes dão 6x + 4x = 10x.",
        },
        {
          move: "A expressão simplificada é 10x − 15. Verifique em x = 2. A original dá 3(−1) + 8 = 5. A resposta dá 20 − 15 = 5.",
          why:
            "As duas formas dão o mesmo valor. Isso confirma que o desenvolvimento e a reunião mantiveram a expressão. A resposta guarda o 10 dos termos com x e o 15 da constante.",
        },
      ],
      answer: "10x − 15",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "3x + 2y simplifica para 5xy, porque você soma os coeficientes e junta as letras.",
      whyItFails:
        "Somar conta quantas cópias de cada tipo você tem. As letras x e y são tipos diferentes, então suas contagens não podem ser juntadas. Juntar as letras também transforma uma soma num produto que nunca existiu. Pegue x = 2 e y = 2. A expressão original é 10. O produto 5xy é 20.",
      correction:
        "Mantenha separados os termos com letras diferentes. Deixe 3x + 2y como está. Depois coloque um valor na original e na simplificação proposta. Os valores vão ser diferentes.",
      contrast: {
        wrong: "3x + 2y = 5xy",
        right: "3x + 2y fica 3x + 2y, porque x e y são termos não semelhantes",
      },
    },
    {
      id: "m2",
      belief: "3(x + 4) desenvolve para 3x + 4, porque o 3 só multiplica o x.",
      whyItFails:
        "O parêntese agrupa x + 4 como uma quantidade. O 3 multiplica essa quantidade inteira. O 4 faz parte do grupo, então também é multiplicado. Em x = 2 o valor verdadeiro é 18. A expressão 3x + 4 dá 10.",
      correction:
        "Desenhe os dois retângulos do modelo de área. Ou escreva a multiplicação sobre os dois termos: 3 × x mais 3 × 4. Depois coloque um valor no parêntese e no desenvolvimento. Uma diferença significa que você esqueceu um termo.",
      contrast: {
        wrong: "3(x + 4) = 3x + 4",
        right: "3(x + 4) = 3x + 12",
      },
    },
    {
      id: "m3",
      belief: "x multiplicado por x é 2x, porque os dois termos com x somam seus coeficientes.",
      whyItFails:
        "Multiplicação e adição são operações diferentes. Duas cópias de x somadas formam 2x. Duas cópias multiplicadas formam x², porque a letra é usada como fator duas vezes. Em x = 3, 2x é 6. x² é 9.",
      correction:
        "Pergunte se a expressão conta cópias ou multiplica fatores. Use o modelo de área para um produto. Um quadrado de lado x tem área x², não duas vezes x. Escreva o coeficiente e a potência em lugares separados.",
      contrast: {
        wrong: "x × x = 2x",
        right: "x × x = x², enquanto x + x = 2x",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Simplifique 5x + 8 − 2x + 3.",
      hint:
        "Separe os termos com x das constantes antes de fazer qualquer conta. Só termos da mesma família podem ser combinados.",
      answer:
        "Os termos com x formam 5x − 2x = 3x, e as constantes formam 8 + 3 = 11, então a expressão é 3x + 11.",
      feedback: {
        correct:
          "Você reuniu cada família separadamente e impediu que o termo com x e a constante se juntassem.",
        incorrect:
          "Agrupe 5x e −2x, depois agrupe 8 e 3. Os dois resultados ficam separados: 3x + 11, não 14x.",
      },
    },
    {
      id: "p2",
      prompt: "Desenvolva 2(3x + 4).",
      hint:
        "O 2 multiplica o parêntese inteiro, então precisa alcançar o 3x e o 4.",
      answer:
        "2 × 3x = 6x e 2 × 4 = 8, então o desenvolvimento é 6x + 8. Verifique em x = 1: 2(7) = 14 e 6 + 8 = 14.",
      feedback: {
        correct:
          "Os dois termos do parêntese foram multiplicados, e a substituição dá o mesmo valor nas duas formas.",
        incorrect:
          "Multiplique o 4 também, não só o 3x. O parêntese é uma quantidade dobrada, então 2(3x + 4) é 6x + 8, não 6x + 4.",
      },
    },
    {
      id: "p3",
      prompt: "Calcule 4x − 3 quando x = −2.",
      hint:
        "Coloque o valor negativo entre parênteses antes de multiplicar, para o sinal acompanhar o número. A multiplicação é feita antes da subtração.",
      answer:
        "4 × (−2) − 3 = −8 − 3 = −11. O valor negativo torna o primeiro termo negativo, e subtrair três leva o resultado a −11.",
      feedback: {
        correct:
          "Você substituiu o valor negativo com o sinal e fez a multiplicação antes de subtrair.",
        incorrect:
          "Escreva 4 × (−2) primeiro, que é −8, depois subtraia 3: −8 − 3 = −11. Escrever 4 × −2 sem parênteses é como o sinal se perde.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explique por que 3x + 2y não pode virar 5xy. Muitos alunos desenvolvem 3(x + 4) para 3x + 4. Explique por que o desenvolvimento correto é 3x + 12. Use uma substituição em pelo menos uma resposta.",
      modelAnswer:
        "Os termos 3x e 2y têm letras diferentes. Eles descrevem tipos diferentes de quantidade, então suas contagens não podem ser somadas. Escrever 5xy transforma a soma num produto. Em x = 2 e y = 2 a original é 10. O produto 5xy é 20. Então a simplificação proposta mudou o valor. Em 3(x + 4) o parêntese agrupa x + 4 numa quantidade. O 3 multiplica o grupo inteiro, então os dois termos são triplicados. Isso dá 3x + 12. Em x = 2 o parêntese dá 18. A expressão 3x + 12 também dá 18. A expressão 3x + 4 dá apenas 10. O modelo de área mostra a mesma coisa. O 12 é a área do segundo retângulo, não um extra.",
      marking: [
        "Diz que x e y são termos não semelhantes, então seus coeficientes não podem ser somados.",
        "Explica que 5xy é um produto e não uma soma, e sustenta a distinção com uma substituição.",
        "Explica que o fator multiplica o parêntese inteiro, não só o primeiro termo.",
        "Desenvolve corretamente para 3x + 12 e usa uma substituição ou o modelo de área para confirmar o valor.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Simplifique 8x + 5 − 3x + 2.",
      modelAnswer: "5x + 7",
      marking: [
        "Reúne os termos com x: 8x − 3x = 5x.",
        "Reúne as constantes: 5 + 2 = 7, e mantém as duas famílias separadas.",
      ],
      check: { accepted: ["5x + 7", "5x+7"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Desenvolva 4(2x − 3).",
      modelAnswer: "8x − 12",
      marking: [
        "Multiplica 4 por 2x para obter 8x.",
        "Multiplica 4 por −3 para obter −12, mantendo o sinal negativo.",
      ],
      check: { accepted: ["8x - 12", "8x−12", "8x-12"] },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Um retângulo tem largura x centímetros e comprimento 2x + 5 centímetros. Escreva uma expressão para o perímetro e simplifique. Depois calcule o perímetro quando x = 8.",
      whyItTransfers:
        "A lição simplifica expressões e desenvolve um parêntese num exemplo resolvido. Aqui o aluno precisa escolher a estrutura do perímetro, formar duas cópias de cada dimensão, desenvolver o parêntese, reunir os termos resultantes e calcular a expressão simplificada na situação original. A álgebra é familiar; a quantidade e a ordem dos passos não são dadas.",
      answer:
        "O perímetro é 2x + 2(2x + 5). Desenvolver dá 2x + 4x + 10, que simplifica para 6x + 10. Quando x = 8, o perímetro é 6 × 8 + 10 = 48 + 10 = 58 centímetros. Uma verificação pelas dimensões dá largura 8 cm e comprimento 21 cm, então 2(8 + 21) = 58 cm.",
      marking: [
        "Forma o perímetro como duas vezes a largura mais duas vezes o comprimento, em vez de somar só uma de cada.",
        "Desenvolve 2(2x + 5) para 4x + 10 e reúne os termos com x para obter 6x + 10.",
        "Substitui x = 8 na expressão simplificada e obtém 58.",
        "Indica a unidade em centímetros e verifica o resultado pelas dimensões reais.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Simplifique 4x + 3x − 2.",
      answer:
        "Os termos com x se combinam em 7x, enquanto a constante fica separada, então a expressão é 7x − 2.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Desenvolva 5(x − 2).",
      answer:
        "O 5 multiplica os dois termos do parêntese: 5x − 10. Em x = 3 o parêntese é 5 e o desenvolvimento é 15 − 10 = 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Por que 3x + 2x² não é igual a 5x²?",
      answer:
        "As partes literais são diferentes: x e x² são quantidades de tamanhos diferentes, então seus coeficientes não podem ser somados. Em x = 2 a original é 6 + 8 = 14, enquanto 5x² é 20.",
      when: "month-later",
    },
  ],
  summary: [
    "Um coeficiente conta cópias de uma incógnita. 3x significa três cópias de x. Não significa três mais x.",
    "Só termos com a mesma parte literal podem ser reunidos. 3x + 2y e 3x + 2x² ficam separados.",
    "Desenvolver multiplica cada termo do parêntese. Então 3(x + 4) = 3x + 12.",
    "Coloque um valor na forma original e na simplificada. Os dois valores precisam concordar.",
  ],
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada expressão é lida como frase e como símbolos: 3x é descrito como três cópias de x, e cada passo resolvido nomeia a operação antes do resultado.",
    },
    {
      need: "low-vision",
      alternative:
        "O modelo de área é descrito em palavras, e as expressões ficam em blocos grandes de alto contraste, sem significado dependente só de cor ou de um expoente pequeno.",
    },
    {
      need: "dyslexia",
      alternative:
        "A lição separa a família que está sendo reunida do resultado aritmético em sua própria linha, então o leitor não precisa acompanhar dois tipos de termo num parágrafo denso.",
    },
    {
      need: "motor",
      alternative:
        "Toda a prática é digitada ou selecionada, e nenhum arrastar de termos é exigido.",
    },
  ],
  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Escrito para a OpenMind.",
      reproduction: "none",
      note: "As explicações, exemplos, práticas e avaliações são originais da OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Escopo citado a partir do conteúdo curricular publicado de Matemática para álgebra (BNCC e Aprendizagens Essenciais).",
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
