import type { AuthoredLesson } from "../../../lesson-contract";

export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "algebra-expand",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, álgebra: desenvolver parênteses simples e duplos, reduzir termos semelhantes, fatorar expressões quadráticas e diferença de dois quadrados",
    level: "Key Stage 3 ao GCSE",
    note:
      "Escopo citado conforme o conteúdo publicado de matemática do GCSE. A aula deduz o desenvolvimento a partir de um modelo de área e escreve todos os exemplos, práticas, avaliações e tarefas de transferência. Nenhum texto de especificação, livro didático ou prova é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Desenvolver um parêntese simples. Multiplicar cada termo de dentro dele. Explicar por que o fator de fora não pode pular um termo.",
      evidence:
        "O aluno desenvolve 4(2x − 5) como 8x − 20, afirma que tanto 2x quanto −5 são multiplicados por 4 e confere o resultado em x = 3 calculando as duas formas.",
    },
    {
      statement:
        "Desenvolver um par de parênteses. Formar os quatro produtos. Reunir os termos cruzados. Mostrar de onde vem o coeficiente do termo médio.",
      evidence:
        "O aluno desenvolve (x + 3)(x + 2) como x² + 5x + 6, identifica x², 2x, 3x e 6 como quatro produtos separados e explica que o 5 é a soma dos dois coeficientes cruzados.",
    },
    {
      statement:
        "Fatorar uma expressão quadrática com coeficiente inicial 1. Encontrar dois números. Eles devem ter produto igual à constante. A soma deve ser igual ao coeficiente do termo médio.",
      evidence:
        "O aluno fatora x² + 7x + 12 como (x + 3)(x + 4), mostra que 3 × 4 = 12 e 3 + 4 = 7 e rejeita (x + 2)(x + 6) porque o termo médio seria 8x.",
    },
    {
      statement:
        "Reconhecer a diferença de dois quadrados. Usá-la quando o termo ao quadrado tem coeficiente.",
      evidence:
        "O aluno fatora x² − 25 como (x + 5)(x − 5) e 9x² − 16 como (3x + 4)(3x − 4), explicando que os termos cruzados se cancelam porque são iguais e opostos.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["algebra-expressions"],
    check: [
      {
        id: "d1",
        question: "Simplifique 5x + 3 − 2x + 8. Diga quais termos semelhantes você reuniu.",
        answer:
          "5x e −2x são termos semelhantes. Eles se juntam em 3x. As constantes 3 e 8 se juntam em 11. Então a expressão é 3x + 11. Só é possível reunir termos com a mesma parte literal.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d2",
        question: "Antes de desenvolver, o que significa 3(x + 4)?",
        answer:
          "Significa três cópias da quantidade inteira x + 4. Cada parte dessa quantidade é multiplicada por três. Então o resultado é 3x + 12. O 4 está dentro do parêntese. Ele não pode ficar sem ser multiplicado.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d3",
        question: "Se x = 4, quanto é x²? Por que não é 2x?",
        answer:
          "x² significa x multiplicado por x. Em x = 4, é 16. 2x significa duas cópias de x, que dá 8. O expoente conta fatores repetidos de x. O coeficiente conta cópias do termo.",
        targets: ["algebra-expressions"],
      },
    ],
  },

  introduction: {
    hook:
      "Um jardim tem x + 3 metros de comprimento e x + 2 metros de largura. A parte x fica marcada no mesmo lugar em cada lado. Linhas ligam essas marcas, e o jardim se divide em quatro retângulos menores. Um é um quadrado de área x². Dois são faixas de área 2x e 3x. Um é um canto de área 6. A área total é x² + 5x + 6. O 5x não é uma regra inventada por alguém. São as duas faixas lado a lado.",
    why:
      "Desenvolver parênteses costuma ser ensinado como uma lengalenga: primeiro, fora, dentro, último. A lengalenga pode dar os símbolos certos. Mas o aluno pode não saber por que o termo médio está ali. Por isso x² + 6 é uma resposta errada tão comum. O modelo de área mostra as peças que faltam. Fatorar passa a ser a busca pelos lados que formaram essas quatro áreas. A mesma figura ajuda com equações do 2.º grau. Ajuda a completar o quadrado. Ajuda com a diferença de dois quadrados. Então o esforço é pago várias vezes.",
  },

  explanation: [
    {
      heading: "Um parêntese é uma quantidade inteira. Cada parte é multiplicada.",
      paragraphs: [
        "Uma expressão como 4(2x − 5) significa quatro cópias do parêntese inteiro. O parêntese tem dois termos. Multiplicar o parêntese por quatro multiplica cada parte. Quatro cópias de 2x dão 8x. Quatro cópias de −5 dão −20. Então o desenvolvimento é 8x − 20. Se você escrever 8x − 5, o 4 chegou só ao primeiro termo. Isso muda o valor da expressão.",
        "A propriedade distributiva é o nome formal dessa regra. O modelo de área é a razão pela qual ela é verdadeira. Pegue um retângulo de largura 4 e comprimento 2x − 5. Divida-o em uma parte de área 8x e outra de área −20. Essa divisão só funciona se a parte negativa contar como parte do comprimento. O sinal de menos não é enfeite. Ele pertence ao termo. É multiplicado junto com o tamanho desse termo.",
        "Uma verificação por substituição faz a regra se corrigir sozinha. Em x = 3, o original 4(2x − 5) é 4 × 1 = 4. O desenvolvimento correto 8x − 20 dá 24 − 20 = 4. O errado 8x − 5 dá 24 − 5 = 19. Um valor de x basta para mostrar o erro. A verificação não pede que você confie no desenvolvimento que está testando.",
      ],
    },
    {
      heading: "Dois parênteses formam quatro produtos. Dois são peças cruzadas.",
      paragraphs: [
        "(x + 3)(x + 2) é a área de um retângulo. O comprimento e a largura são divididos em duas partes cada. Os quatro retângulos menores têm áreas x², 2x, 3x e 6. O primeiro vem de x vezes x. Os dois seguintes são produtos cruzados: x vezes 2 e 3 vezes x. O último é 3 vezes 2. Desenvolver significa escrever as quatro áreas. Depois reunir as duas que são termos semelhantes. 2x + 3x = 5x.",
        "Então o coeficiente 5 não é 3 + 2 escolhido ao acaso. É a soma dos dois números que multiplicam x uma vez cada. Em (x + 3)(x + 2), esses números são 3 e 2. Em (x + 7)(x + 1), são 7 e 1. O termo médio é 8x. A constante é sempre o produto dos dois números. O coeficiente do termo médio é sempre a soma deles. Ver as duas funções ao mesmo tempo torna a fatoração possível depois.",
        "Um sinal pertence ao termo imediatamente depois dele. Pegue (x − 3)(x + 2). O segundo parêntese dá +2x. O primeiro dá −3x e −6. Os termos cruzados são +2x e −3x, que somam −x. A constante é −6. Então o desenvolvimento é x² − x − 6. O menos antes do 3 não desaparece quando o termo encontra x. Ele muda o sinal de todo aquele produto.",
      ],
    },
    {
      heading: "Fatorar lê o mesmo retângulo a partir da área",
      paragraphs: [
        "Fatorar x² + 5x + 6 faz uma pergunta. Quais dois números poderiam ter formado a constante e o coeficiente do termo médio? A constante 6 é o produto dos dois números. O coeficiente 5 é a soma deles. O par 2 e 3 atende às duas condições. 2 × 3 = 6 e 2 + 3 = 5. Então a expressão é (x + 2)(x + 3). A ordem dos parênteses não importa. A multiplicação é comutativa. Mas os dois números precisam atender às duas condições.",
        "Um par que atende só a uma condição não é uma fatoração. O par 1 e 6 tem produto 6. A soma é 7, não 5. Então (x + 1)(x + 6) se desenvolve em x² + 7x + 6. Essa não é a expressão de onde partimos. O coeficiente do termo médio é o segundo teste. Também é o teste que mais se esquece. Desenvolver o candidato de volta é a verificação confiável. Se a expressão original voltar, os fatores estão certos.",
        "Os sinais reduzem a busca. Uma constante positiva significa que os dois números têm o mesmo sinal. A soma então leva esse mesmo sinal. Uma constante negativa significa que os dois números têm sinais opostos. O coeficiente do termo médio diz qual sinal tem maior valor absoluto. Pegue x² − x − 6. O produto é negativo e a soma é negativa. Então o número negativo tem maior valor absoluto. −3 e +2 dão −6 e −1. Logo, (x − 3)(x + 2).",
      ],
    },
    {
      heading: "Quando as peças cruzadas se cancelam, o termo médio some",
      paragraphs: [
        "(x + 5)(x − 5) tem termos cruzados +5x e −5x. Eles têm o mesmo tamanho e sinais opostos. A soma é zero. O que resta é x² − 25. Essa é a diferença de dois quadrados. Significa uma quantidade ao quadrado menos outra quantidade ao quadrado. O padrão não é uma exceção ao desenvolvimento. É o que o desenvolvimento sempre faz quando os parênteses diferem em apenas um sinal.",
        "O padrão continua valendo quando os termos ao quadrado têm coeficientes. 9x² − 16 é (3x)² − 4². Então se fatora como (3x + 4)(3x − 4). A raiz quadrada do primeiro termo dá a parte com x de cada parêntese. A raiz quadrada do segundo dá o número. Um erro comum é escrever (3x + 4)(3x + 4). Isso eleva o parêntese ao quadrado e deixa um termo médio. Não elimina nenhum.",
        "O padrão economiza tempo. A verificação por desenvolvimento continua valendo. Multiplique os fatores candidatos de volta. Confirme que os termos cruzados se cancelam. Se sobrar um termo médio, uma de duas coisas é verdadeira. O original não era uma diferença de dois quadrados. Ou os fatores foram escolhidos errado. A verificação impede que um atalho vire um palpite.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Um parêntese simples multiplica cada termo de dentro dele. O número de fora multiplica a quantidade inteira. Ele não é um rótulo do primeiro termo.",
      notation: "4(2x − 5) = 8x − 20   ·   3(x + 4) = 3x + 12",
      caption:
        "O 4 multiplica tanto 2x quanto −5. Confira em x = 3. O parêntese dá 4 × 1 = 4. O desenvolvimento dá 24 − 20 = 4. As duas formas concordam nesse valor, e é para isso que serve a verificação.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "O produto de dois parênteses é um retângulo. Ele se divide em quatro retângulos menores. Cada termo do primeiro parêntese encontra cada termo do segundo. Os dois retângulos cruzados se juntam no termo médio.",
      notation: "(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6",
      caption:
        "As quatro áreas são x², 2x, 3x e 6. O coeficiente 5 do termo médio é a soma dos dois coeficientes cruzados. Não é um número escolhido para a resposta parecer organizada.",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          heightParts: [
            { units: 1, label: "x" },
            { units: 2, label: "2" },
          ],
        },
        caption:
          "Largura x + 3 e altura x + 2. As quatro células são x², 3x, 2x e 6. Os dois termos cruzados têm tamanhos diferentes aqui. Somá-los produz o termo médio 5x.",
      },
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Fatorar percorre o modelo de área ao contrário. A constante dá o produto dos dois números. O coeficiente do termo médio dá a soma deles. As duas pistas precisam valer ao mesmo tempo.",
      notation: "x² + 7x + 12 = (x + 3)(x + 4)   porque 3 × 4 = 12 e 3 + 4 = 7",
      caption:
        "O par 2 e 6 também tem produto 12. A soma é 8, então (x + 2)(x + 6) é rejeitado. Desenvolver o candidato de volta é a verificação de que as duas condições foram atendidas.",
    },
    {
      id: "r4",
      kind: "maths.proof",
      body:
        "A diferença de dois quadrados é o caso em que os produtos cruzados são iguais. Eles também são opostos. O cancelamento vem do desenvolvimento. Não é uma regra separada.",
      notation: "(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25",
      caption:
        "O +5x e o −5x se cancelam. Têm o mesmo tamanho com sinais opostos. O que sobrevive é o quadrado do primeiro termo, menos o quadrado do segundo.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Desenvolva e simplifique (2x + 3)(x − 4).",
      steps: [
        {
          move: "Multiplique 2x por x e por −4. Isso dá 2x² e −8x.",
          why:
            "O primeiro termo do primeiro parêntese precisa encontrar os dois termos do segundo. Então forma dois produtos, não um.",
        },
        {
          move: "Multiplique 3 por x e por −4. Isso dá 3x e −12.",
          why:
            "O segundo termo também encontra os dois termos do segundo parêntese. Isso completa os quatro retângulos do modelo de área.",
        },
        {
          move: "Reúna os termos semelhantes: −8x + 3x = −5x.",
          why:
            "Os dois termos com x são as peças cruzadas. Eles têm a mesma parte literal, então os coeficientes se somam. O x² e a constante são de tipos diferentes. Eles ficam separados.",
        },
        {
          move: "O desenvolvimento é 2x² − 5x − 12. Confira em x = 1. Os parênteses dão 5 × (−3) = −15. O desenvolvimento dá 2 − 5 − 12 = −15.",
          why:
            "Uma substituição testa o desenvolvimento inteiro, inclusive os sinais. Não depende dos passos que o produziram.",
        },
      ],
      answer: "2x² − 5x − 12",
    },
    {
      id: "w2",
      prompt: "Fatore x² + 9x + 20.",
      steps: [
        {
          move: "Liste os pares de fatores de 20: 1 e 20, 2 e 10, 4 e 5.",
          why:
            "A constante é o produto dos dois números nos parênteses. Então só pares com produto 20 podem ser candidatos.",
        },
        {
          move: "Some cada par. 1 + 20 = 21, 2 + 10 = 12, 4 + 5 = 9.",
          why:
            "O coeficiente do termo médio é a soma dos mesmos dois números. O par também precisa dar 9.",
        },
        {
          move: "Escolha 4 e 5, obtendo (x + 4)(x + 5).",
          why:
            "É o único par que atende ao produto e à soma. Então é a fatoração, não um quase acerto.",
        },
        {
          move: "Desenvolva (x + 4)(x + 5) para conferir. Os produtos são x², 5x, 4x e 20. Eles se juntam em x² + 9x + 20.",
          why:
            "Desenvolver o candidato devolve a expressão original. Por isso os fatores estão certos para todo valor de x.",
        },
      ],
      answer: "(x + 4)(x + 5)",
    },
    {
      id: "w3",
      prompt: "Fatore 16x² − 25.",
      steps: [
        {
          move: "Veja 16x² como o quadrado de 4x. Veja 25 como o quadrado de 5.",
          why:
            "O padrão da diferença de dois quadrados precisa que os dois termos sejam quadrados perfeitos. Só então os fatores podem ser escritos.",
        },
        {
          move: "Escreva os fatores com os mesmos dois termos. Um parêntese recebe mais, o outro menos: (4x + 5)(4x − 5).",
          why:
            "Os sinais opostos fazem os produtos cruzados +20x e −20x. Eles se cancelam, então não sobra termo médio.",
        },
        {
          move: "Desenvolva (4x + 5)(4x − 5) para conferir. 16x² − 20x + 20x − 25 = 16x² − 25.",
          why:
            "Os termos cruzados cancelados são o ponto central do padrão. Vê-los cancelar confirma os fatores. Só bater o primeiro termo não bastaria.",
        },
      ],
      answer: "(4x + 5)(4x − 5)",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "(x + 3)(x + 2) se desenvolve em x² + 6. Os dois números são o único produto que importa.",
      whyItFails:
        "Os dois parênteses guardam quatro produtos, não um. Dois produtos são x vezes x e 3 vezes 2. Os outros dois são produtos cruzados: x vezes 2 e 3 vezes x. Eles somam 5x. Se você os descarta, o valor muda. Em x = 10, os parênteses dão 13 × 12 = 156. A resposta errada dá só 106. Os 50 que faltam são exatamente as duas peças cruzadas.",
      correction:
        "Escreva os quatro produtos antes de reunir qualquer coisa: x², 2x, 3x e 6. Depois junte os dois termos com x. O modelo de área é o lembrete. As peças cruzadas são retângulos de verdade, não extras opcionais.",
      contrast: {
        wrong: "(x + 3)(x + 2) = x² + 6",
        right: "(x + 3)(x + 2) = x² + 5x + 6",
      },
    },
    {
      id: "m2",
      belief: "Um sinal de menos antes de um parêntese só muda o primeiro termo de dentro dele.",
      whyItFails:
        "O menos pertence a cada termo depois dele dentro do parêntese. Em (x − 3)(x + 2), o −3 multiplica tanto x quanto +2. Isso dá −3x e −6. Se você aplica o menos só ao primeiro produto, a constante fica positiva. O valor do desenvolvimento muda. Uma substituição em x = 4 mostra a diferença na hora.",
      correction:
        "Trate o sinal como parte do termo. Escreva os quatro produtos com os sinais. Depois reúna. Se ajudar, reescreva a subtração como adição de um negativo antes de desenvolver.",
      contrast: {
        wrong: "(x − 3)(x + 2) = x² + 5x + 6",
        right: "(x − 3)(x + 2) = x² − x − 6",
      },
    },
    {
      id: "m3",
      belief: "Qualquer par de números com produto igual à constante é uma fatoração válida.",
      whyItFails:
        "A constante e o coeficiente do termo médio são duas pistas separadas. Pegue x² + 5x + 6. O par 1 e 6 tem produto 6, mas soma 7. Então (x + 1)(x + 6) se desenvolve em x² + 7x + 6. O candidato tem a constante certa e o termo médio errado. Isso o torna outra expressão. As duas condições precisam valer.",
      correction:
        "Confira a soma além do produto. Depois desenvolva o candidato de volta. Uma fatoração só está certa quando o desenvolvimento devolve exatamente a expressão original.",
      contrast: {
        wrong: "x² + 5x + 6 = (x + 1)(x + 6) porque 1 × 6 = 6",
        right: "x² + 5x + 6 = (x + 2)(x + 3) porque 2 × 3 = 6 e 2 + 3 = 5",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Desenvolva 3(2x + 7).",
      hint:
        "Multiplique os dois termos de dentro do parêntese por 3. Confira em x = 1 depois de responder.",
      answer: "6x + 21",
      feedback: {
        correct:
          "Os dois termos foram multiplicados: 3 × 2x = 6x e 3 × 7 = 21. A verificação em x = 1 dá 3 × 9 = 27 e 6 + 21 = 27.",
        incorrect:
          "O 3 precisa multiplicar o parêntese inteiro, não só 2x. O desenvolvimento correto é 6x + 21; 6x + 7 daria 13 em x = 1, enquanto o parêntese dá 27.",
      },
    },
    {
      id: "p2",
      prompt: "Desenvolva (x + 6)(x − 2).",
      hint:
        "Escreva os quatro produtos, mantendo o sinal de menos com o 2. Depois reúna os dois termos com x.",
      answer: "x² + 4x − 12",
      feedback: {
        correct:
          "Os quatro produtos são x², −2x, 6x e −12. Os termos cruzados se juntam em +4x, então o desenvolvimento é x² + 4x − 12.",
        incorrect:
          "Os termos cruzados são −2x e +6x, que somam +4x, não +8x nem −8x. A constante é −12 porque +6 vezes −2 é negativo.",
      },
    },
    {
      id: "p3",
      prompt: "Fatore x² − 2x − 15.",
      hint:
        "A constante é negativa, então os dois números têm sinais opostos. A soma é −2, então o número negativo deve ter maior valor absoluto.",
      answer: "(x − 5)(x + 3)",
      feedback: {
        correct:
          "−5 × 3 = −15 e −5 + 3 = −2, então as duas pistas são atendidas. Desenvolvendo: x² + 3x − 5x − 15 = x² − 2x − 15.",
        incorrect:
          "O par precisa ter produto −15 e soma −2. O par −5 e +3 atende aos dois, dando (x − 5)(x + 3); o par −3 e +5 soma +2.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Desenvolva e simplifique (x + 7)(x − 3).",
      modelAnswer: "x² + 4x − 21",
      marking: [
        "Forma os quatro produtos, incluindo os dois termos cruzados −3x e 7x.",
        "Reúne os termos cruzados em 4x e mantém a constante negativa.",
      ],
      check: { accepted: ["x² + 4x − 21", "x^2+4x-21", "x²+4x−21"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Um aluno diz que x² + 10x + 16 se fatora como (x + 2)(x + 8). O motivo dele: 2 × 8 = 16. O aluno está certo? Desenvolva para justificar sua resposta.",
      modelAnswer:
        "O aluno está certo. O produto 2 × 8 = 16 dá a constante, e a soma 2 + 8 = 10 dá o coeficiente do termo médio. Desenvolvendo (x + 2)(x + 8), obtemos x² + 8x + 2x + 16 = x² + 10x + 16, que é a expressão original. As duas pistas valem, então a fatoração é válida. Um par com produto 16 e soma diferente de 10, como 1 e 16, não funcionaria.",
      marking: [
        "Confere o produto 16 e a soma 10.",
        "Desenvolve o candidato para recuperar a expressão original.",
        "Conclui que a fatoração está correta e explica por que só conferir o produto não basta.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Fatore 25x² − 49.",
      modelAnswer: "(5x + 7)(5x − 7)",
      marking: [
        "Reconhece os dois termos como quadrados e usa sinais opostos nos dois parênteses.",
        "Confere que os termos cruzados se cancelam, sem deixar termo com x.",
      ],
      check: { accepted: ["(5x + 7)(5x − 7)", "(5x-7)(5x+7)", "(5x+7)(5x-7)"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Uma moldura retangular tem comprimento externo de x + 8 metros e largura externa de x + 3 metros. A moldura tem 2 metros de espessura em todos os lados, então o retângulo interno tem comprimento x + 4 e largura x − 1. Escreva expressões para as áreas externa e interna. Subtraia uma da outra para obter a área da moldura. Desenvolva o resultado. Confira a expressão em x = 5.",
      whyItTransfers:
        "O aluno precisa montar dois produtos a partir de um objeto físico descrito, subtrair uma área da outra e desenvolver uma diferença de dois produtos de parênteses. A álgebra é o mesmo desenvolvimento, mas a situação exige decidir quais dimensões multiplicar e interpretar uma largura interna negativa como condição sobre x. Essa tomada de decisão é a transferência, não uma repetição reescrita.",
      answer:
        "Área externa = (x + 8)(x + 3) = x² + 11x + 24. Área interna = (x + 4)(x − 1) = x² + 3x − 4. Área da moldura = (x² + 11x + 24) − (x² + 3x − 4) = 8x + 28. Em x = 5, o retângulo externo é 13 por 8, com área 104; o interno é 9 por 4, com área 36; e a moldura é 68. A expressão dá 8 × 5 + 28 = 68. A largura interna x − 1 é positiva só quando x > 1, então o modelo vale apenas para molduras com x maior que 1.",
      marking: [
        "Desenvolve corretamente as áreas externa e interna, incluindo os sinais no produto interno.",
        "Subtrai a área interna da externa e simplifica para 8x + 28.",
        "Confere a expressão em x = 5 com as dimensões.",
        "Afirma a condição x > 1 para que a largura interna seja positiva.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Desenvolva 5(3x − 4).",
      answer: "15x − 20, porque os dois termos de dentro do parêntese são multiplicados por 5.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Fatore x² + 8x + 15.",
      answer:
        "(x + 3)(x + 5). O par 3 e 5 tem produto 15 e soma 8, e desenvolver os fatores devolve a expressão original.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Desenvolva (x − 6)(x + 6) e explique por que não há termo com x.",
      answer:
        "x² − 36. Os produtos cruzados são −6x e +6x, iguais e opostos, então se cancelam. Essa é a diferença de dois quadrados.",
      when: "month-later",
    },
  ],

  summary: [
    "Um multiplicador fora do parêntese multiplica cada termo de dentro dele.",
    "Dois parênteses formam quatro produtos. O coeficiente do termo médio é a soma dos dois coeficientes cruzados.",
    "Para fatorar uma expressão quadrática com coeficiente inicial 1, encontre dois números. Eles têm produto igual à constante. Eles têm soma igual ao coeficiente do termo médio.",
    "Um sinal de menos pertence ao seu termo. Ele viaja para cada produto em que esse termo entra.",
    "A diferença de dois quadrados é o caso em que os produtos cruzados se cancelam. Confira qualquer fatoração desenvolvendo-a de volta.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "O desenvolvimento em quatro produtos é lido como uma lista de quatro áreas com seus sinais, e os termos ao quadrado são falados como x ao quadrado, não como um símbolo sobrescrito.",
    },
    {
      need: "dyslexia",
      alternative:
        "Cada desenvolvimento é disposto com um produto por linha antes da resposta reunida, para o aluno não precisar acompanhar vários termos em uma linha densa de símbolos.",
    },
    {
      need: "colour-vision",
      alternative:
        "Nenhuma parte do modelo de área depende de cor para distinguir as quatro regiões; cada região tem um rótulo de texto e a legenda nomeia as áreas em ordem.",
    },
    {
      need: "motor",
      alternative:
        "Todas as fatorações e desenvolvimentos são digitados; não há associação de fatores por arrastar e soltar.",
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
        "Todo o texto de ensino, exemplos, prática, avaliações e a transferência da moldura são originais da OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Escopo citado conforme o conteúdo publicado de matemática do GCSE para desenvolvimento algébrico e fatoração.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-11",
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
