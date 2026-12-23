import type { AuthoredLesson } from "../../../lesson-contract";

export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "surds",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Matemática GCSE, números: radicais, simplificação de raízes quadradas, adição e multiplicação de radicais e racionalização de denominadores",
    level: "Etapa-chave 4 ao GCSE Higher",
    note:
      "Escopo citado conforme o conteúdo publicado de matemática do GCSE. Todas as explicações, exemplos, práticas, avaliações e a transferência com área exata são originais. Nenhum texto de especificação, livro didático ou prova é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Dizer o que é um radical. Dizer por que uma raiz exata pode ser mais útil que uma aproximação decimal.",
      evidence:
        "O aluno afirma que √2 é irracional, que 1,414 é só uma aproximação e que elevar 1,414 ao quadrado não devolve exatamente 2.",
    },
    {
      statement:
        "Simplificar uma raiz quadrada. Retirar o maior fator quadrado, usando a regra do produto para raízes.",
      evidence:
        "O aluno simplifica √72 como 6√2 escrevendo 72 como 36 × 2 e usando √36 = 6, e simplifica √50 como 5√2.",
    },
    {
      statement:
        "Somar ou multiplicar radicais só quando a regra permite. Reunir radicais semelhantes.",
      evidence:
        "O aluno simplifica √18 + √8 como 5√2, mas rejeita √2 + √3 = √5 e explica por que a soma não pode ser combinada.",
    },
    {
      statement:
        "Racionalizar um denominador que tem uma raiz. Usar o conjugado quando o denominador tem dois termos.",
      evidence:
        "O aluno racionaliza 6/√3 como 2√3 e 1/(3 + √2) como (3 − √2)/7, mostrando o multiplicador que torna o denominador racional.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["indices-intro"],
    check: [
      {
        id: "d1",
        question: "O que significa elevar um número ao quadrado? Qual é a raiz quadrada de 49?",
        answer:
          "Elevar ao quadrado significa multiplicar um número por ele mesmo. Sete ao quadrado é 49. A raiz quadrada de 49 é 7, porque 7 × 7 = 49. A raiz quadrada pergunta qual número foi elevado ao quadrado para dar esse valor.",
        targets: ["indices-intro"],
      },
      {
        id: "d2",
        question: "Quanto é 36 × 2? Por que é útil dividir 72 nesses dois fatores?",
        answer:
          "36 × 2 = 72. O fator 36 é um quadrado perfeito. Sua raiz quadrada é um número inteiro. Dividir um número em um fator quadrado e um resto torna a raiz mais simples.",
        targets: ["indices-intro"],
      },
      {
        id: "d3",
        question: "Qual é a diferença entre 2√5 e √10?",
        answer:
          "2√5 significa duas cópias da raiz quadrada de cinco. √10 é a raiz quadrada de dez. São números diferentes. 2√5 é cerca de 4,47 e √10 é cerca de 3,16. Um número fora do radical multiplica o radical. Você não o soma ao número de dentro.",
        targets: ["indices-intro"],
      },
    ],
  },

  introduction: {
    hook:
      "Um quadrado tem área de 2 metros quadrados. Seu lado é a raiz quadrada de 2 metros. Nenhuma fração escreve esse comprimento exatamente. O decimal de √2 continua para sempre e nunca se repete. Suponha que um pedreiro arredonde o lado para 1,4. A área passa a 1,96 metro quadrado. O erro cresce quando vários comprimentos assim são multiplicados. Mantenha o lado como √2 e a ligação continua exata. Um radical é o número em si, escrito para ficar exato.",
    why:
      "Radicais aparecem sempre que um cálculo desfaz um quadrado. Isso acontece em Pitágoras, na fórmula resolutiva, em trigonometria e em áreas exatas. Arredondar cedo transforma um cancelamento exato em um pequeno erro. Também esconde a estrutura da resposta. Simplificar torna os radicais comparáveis. √50 e 5√2 são o mesmo número. Ver isso permite somar ou cancelar termos corretamente. As regras não são uma álgebra separada. Elas vêm de elevar ao quadrado e da regra do produto.",
  },

  explanation: [
    {
      heading: "Uma raiz exata é um número, não um decimal",
      paragraphs: [
        "A raiz quadrada de um número é o valor que, elevado ao quadrado, dá esse número. Nove é três ao quadrado, então a raiz quadrada de 9 é 3. A raiz quadrada de 2 é o número positivo que, ao quadrado, dá 2. Nenhuma fração ao quadrado dá exatamente 2. Um número assim é chamado irracional. Seu decimal nunca para e nunca se repete. Então √2 guarda o valor exato. O valor exato é o número em si, não uma cópia arredondada. A aproximação 1,414 guarda só três casas decimais. Isso é uma aproximação. É próximo, mas não é o mesmo número. Uma raiz deixada na forma de raiz é chamada radical. Um radical guarda o valor exato.",
        "Eleve o lado ao quadrado para ver por que isso importa. Um lado de √2 dá área exatamente 2. Arredonde o lado para 1,414 e a área passa a 1,999396. A resposta deveria ser um número inteiro. Agora é um pouco pequena. Uma pequena diferença pode crescer. Multiplique vários comprimentos arredondados e as diferenças também se multiplicam. Mantenha a forma exata em vez disso. Arredonde uma vez, no final. Assim você escolhe onde o arredondamento acontece.",
        "Um radical pode ser simplificado sem ser aproximado. 72 é 36 × 2, e √36 é 6. Então √72 = 6√2. O valor não mudou. Só mudou a forma de escrever. A forma mais simples mostra a estrutura. Também torna dois radicais mais fáceis de comparar.",
      ],
    },
    {
      heading: "A regra do produto tira um fator quadrado",
      paragraphs: [
        "A regra do produto diz √(a × b) = √a × √b. Funciona quando a e b são zero ou mais. A regra não é um palpite. Eleve o lado direito ao quadrado para ver: √a × √b × √a × √b dá a × b. Os dois lados são maiores ou iguais a zero, e dois números não negativos com o mesmo quadrado são iguais. Então a regra é verdadeira. É assim que um fator quadrado sai de uma raiz. Um número quadrado, também chamado quadrado perfeito, é um número inteiro vezes ele mesmo.",
        "Para √72, procure o maior fator quadrado. Os fatores de um número são inteiros que se multiplicam para dar esse número. 36 e 2 são fatores, e 36 é um quadrado. Então √72 = √36 × √2 = 6√2. Escolher 9 × 8 dá 3√8. Isso está correto mas incompleto, porque 8 ainda guarda o quadrado 4. O maior fator quadrado dá a forma mais simples. Sempre confira se não sobrou nenhum fator quadrado.",
        "A regra também funciona ao contrário, para multiplicar. √3 × √12 = √36 = 6. √5 × √5 = 5, porque duas raízes iguais formam o próprio número. Um número na frente multiplica por conta própria. O número na frente é chamado coeficiente. 2√3 × 4√5 = 8√15. Os coeficientes se multiplicam entre si. Os números dentro das raízes se multiplicam entre si. Eles não se cruzam.",
      ],
    },
    {
      heading: "Só radicais semelhantes podem ser somados",
      paragraphs: [
        "A adição funciona como reunir termos semelhantes. 3√2 + 4√2 = 7√2, porque há sete cópias de √2. √2 + √3 é diferente. As duas raízes são números diferentes, e a soma delas não é a raiz da soma. Confira com decimais: √2 + √3 é cerca de 3,146, enquanto √5 é cerca de 2,236. Os dois valores são bem diferentes, então a regra de somar os radicandos falha. Radicais com o mesmo número sob a raiz são radicais semelhantes.",
        "Dois radicais que parecem diferentes podem se tornar semelhantes. √18 = 3√2 e √8 = 2√2. Então √18 + √8 = 5√2. Simplifique cada raiz primeiro, sempre. O radical compartilhado pode estar escondido dentro de um número maior. Uma mudança no coeficiente não muda o radical. Só o número sob a raiz muda.",
        "√2 + √8 pode ser simplificado, porque o segundo termo guarda √2. √2 + √3 não pode. O teste é a parte sob a raiz, depois de retirar todo fator quadrado. Se essas partes coincidem, reúna os coeficientes. Se não coincidem, deixe a soma como está. Uma soma exata não combinada é uma resposta final. Não é um erro.",
      ],
    },
    {
      heading: "Racionalizar mantém o valor",
      paragraphs: [
        "Uma raiz no denominador de uma fração é permitida. O número de baixo de uma fração é chamado denominador. Frações assim são difíceis de comparar ou somar. Racionalizar um denominador é reescrevê-lo com um número inteiro embaixo. Multiplique o de cima e o de baixo pela mesma coisa. Isso é uma multiplicação por 1, então o valor fica igual. Para 6/√3, multiplique os dois por √3. O de cima vira 6√3 e o de baixo vira 3. Assim, 6√3/3 = 2√3.",
        "Um denominador como 3 + √2 precisa de outro multiplicador. √2 sozinho não resolve, porque o denominador é uma soma. O conjugado é a mesma expressão com o sinal do meio trocado. Aqui é 3 − √2. Multiplique os dois parênteses: (3 + √2)(3 − √2) = 9 − 2 = 7, um número inteiro. Os termos cruzados se cancelam pela diferença de dois quadrados, (a + b)(a − b) = a² − b². Os quadrados dos dois termos ficam, e os termos cruzados somem. Multiplique o de cima pelo mesmo conjugado. Então 1/(3 + √2) = (3 − √2)/7.",
        "Procure o conjugado trocando o sinal entre os termos. Não troque o sinal do denominador inteiro. Para 5 − √3, o conjugado é 5 + √3. O produto é 25 − 3 = 22. O sinal errado deixa um radical no denominador e também costuma mudar o valor. Confira com um decimal antes e depois. Uma racionalização correta dá o mesmo decimal, em outra forma.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Um fator quadrado pode sair de uma raiz quadrada, porque a raiz de um produto é o produto das raízes. A regra mostra que √72 = √(36 × 2) = 6√2, usando o maior fator quadrado 36.",
      notation: "√72 = √(36 × 2) = √36 × √2 = 6√2",
      caption:
        "O fator 36 é um quadrado perfeito. Sua raiz é o inteiro 6. O fator 2 não tem fator quadrado além de 1. Então 6√2 está totalmente simplificado.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "A regra mostra que √18 + √8 = 5√2, pois cada raiz quadrada simplifica para 3√2 e 2√2, mas √2 + √3 não se combina.",
      notation: "√18 + √8 = 3√2 + 2√2 = 5√2   ·   √2 + √3 não pode ser combinado",
      caption:
        "A primeira soma tem cinco cópias de um radical. A segunda tem dois radicais diferentes. A soma deles não é a raiz da soma.",
    },
    {
      id: "r3",
      kind: "maths.proof",
      body:
        "Multiplicar por (3 − √2)/(3 − √2), uma forma de 1, racionaliza o denominador com raiz quadrada. A conta mostra que (3 − √2)/(9 − 2) = (3 − √2)/7, porque os termos cruzados se cancelam.",
      notation: "1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7",
      caption:
        "O denominador vira 7, porque os termos com raiz se cancelam. O numerador também muda. O valor da fração não, porque foi multiplicada por 1.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "Elevar √2 + √3 ao quadrado dá 5 + 2√6, cerca de 9,899; a raiz quadrada de 5 ao quadrado dá 5. A conta mostra que √2 + √3 não é √5, por causa do termo cruzado 2√6.",
      notation: "(√2 + √3)² = 5 + 2√6 ≈ 9,899   ·   (√5)² = 5",
      caption:
        "O quadrado de √2 + √3 é bem maior que 5. Então √2 + √3 não é √5. O termo cruzado 2√6 é a razão.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Simplifique √72.",
      steps: [
        {
          move: "Procure o maior fator quadrado de 72. 36 × 2 = 72, e 36 é um quadrado.",
          why:
            "Um fator quadrado transforma parte da raiz em número inteiro. O maior dá a resposta mais simples.",
        },
        {
          move: "Use a regra do produto. √72 = √36 × √2.",
          why:
            "A raiz de um produto é o produto das raízes. Então o fator quadrado pode sair da raiz.",
        },
        {
          move: "√36 é 6, então a resposta é 6√2.",
          why:
            "Seis é exato. A raiz de 2 fica, porque 2 não tem fator quadrado.",
        },
        {
          move: "Confira que 2 não tem fator quadrado maior que 1. Então 6√2 está totalmente simplificado.",
          why:
            "Um fator quadrado deixado dentro exigiria mais trabalho. A verificação mostra que a forma está completa.",
        },
      ],
      answer: "6√2",
    },
    {
      id: "w2",
      prompt: "Simplifique √18 + √8.",
      steps: [
        {
          move: "Simplifique cada raiz. √18 = √(9 × 2) = 3√2, e √8 = √(4 × 2) = 2√2.",
          why:
            "Simplificar primeiro mostra o radical comum. Sem isso, os dois termos parecem diferentes.",
        },
        {
          move: "Os dois termos guardam √2. Reúna os coeficientes: 3 + 2 = 5, então a soma é 5√2.",
          why:
            "O coeficiente conta cópias de um radical. É o mesmo que reunir termos semelhantes.",
        },
        {
          move: "Confira com decimais: 4,243 + 2,828 = 7,071, e 5√2 é 7,071.",
          why:
            "Uma verificação decimal mostra que a forma combinada tem o mesmo valor da soma.",
        },
      ],
      answer: "5√2",
    },
    {
      id: "w3",
      prompt: "Racionalize o denominador de 1/(3 + √2).",
      steps: [
        {
          move: "Multiplique o de cima e o de baixo pelo conjugado, 3 − √2.",
          why:
            "Essa escolha faz os termos com raiz se cancelarem. O denominador então vira um número inteiro.",
        },
        {
          move: "Desenvolva o denominador: (3 + √2)(3 − √2) = 9 − 2 = 7.",
          why:
            "Os dois parênteses são uma diferença de dois quadrados. Os termos cruzados se cancelam.",
        },
        {
          move: "O numerador vira 3 − √2, então a fração é (3 − √2)/7.",
          why:
            "O numerador precisa receber o mesmo multiplicador. Isso mantém o valor igual.",
        },
        {
          move: "Confira: 1/(3 + 1,414) é cerca de 0,2265, e (3 − 1,414)/7 é cerca de 0,2265.",
          why:
            "O decimal não mudou. Racionalizar mudou só a forma, não o valor.",
        },
      ],
      answer: "(3 − √2)/7",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "A raiz quadrada de uma soma é a soma das raízes quadradas. Logo √2 + √3 = √5.",
      whyItFails:
        "Eleve os dois lados ao quadrado para ver o erro. O quadrado de √5 é 5. O quadrado de √2 + √3 é 5 + 2√6. Isso é cerca de 9,899. O termo cruzado falta na regra proposta. Então os dois lados não são iguais. Os decimais concordam: √2 + √3 é cerca de 3,146, e √5 é cerca de 2,236.",
      correction:
        "A regra do produto é para multiplicar, não para somar. Some radicais só quando são semelhantes. Deixe somas diferentes na forma exata. Não invente uma raiz combinada.",
      contrast: {
        wrong: "√2 + √3 = √5",
        right: "√2 + √3 fica como está; √2 × √3 = √6 porque a regra do produto se aplica",
      },
    },
    {
      id: "m2",
      belief: "Um coeficiente fora do radical pode entrar. Basta somá-lo ao número sob a raiz.",
      whyItFails:
        "2√5 significa 2 × √5. Não significa √(5 + 2). Para colocar o 2 dentro, eleve-o ao quadrado primeiro. 2√5 = √(4 × 5) = √20. Somar dá √7, um número muito menor. Para retirar um fator quadrado, tire sua raiz quadrada. √20 = √(4 × 5) = 2√5. O coeficiente multiplica. Só elevar ao quadrado e extrair raiz mantém o valor.",
      correction:
        "Eleve um número ao quadrado antes de movê-lo para dentro de uma raiz. Tire a raiz quadrada para retirar um fator quadrado. Somar, subtrair ou dividir muda o valor.",
      contrast: {
        wrong: "2√5 = √7",
        right: "2√5 = √20, porque 2 ao quadrado é 4 e 4 × 5 = 20",
      },
    },
    {
      id: "m3",
      belief: "Racionalizar um denominador só precisa do radical, mesmo quando o denominador tem dois termos.",
      whyItFails:
        "Pegue 3 + √2 e multiplique por √2. Você obtém 3√2 + 2, e ainda há um radical. O denominador é uma soma, então um fator não consegue eliminá-la. Você precisa do conjugado, 3 − √2. Então os termos cruzados se cancelam, pela diferença de dois quadrados.",
      correction:
        "Use o próprio radical para denominador de um termo, como √3. Use o conjugado para denominador de dois termos, como 3 + √2. Multiplique o de cima e o de baixo pela mesma coisa.",
      contrast: {
        wrong: "1/(3 + √2) é racionalizado multiplicando por √2",
        right: "1/(3 + √2) é racionalizado multiplicando por (3 − √2)/(3 − √2)",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Simplifique √50.",
      hint: "Encontre o maior fator quadrado de 50. Os quadrados são 1, 4, 9, 16, 25, 36 e 49.",
      answer: "5√2, porque 50 = 25 × 2 e √25 = 5.",
      feedback: {
        correct:
          "Você retirou o maior fator quadrado e deixou a raiz de 2 irredutível, então o radical está totalmente simplificado.",
        incorrect:
          "O maior fator quadrado de 50 é 25, não 5. √50 = √25 × √2 = 5√2, e 2 não tem fator quadrado restante.",
      },
    },
    {
      id: "p2",
      prompt: "Simplifique √75 + √12.",
      hint: "Simplifique cada raiz separadamente. Procure o maior fator quadrado em 75 e em 12, depois veja se os radicais restantes coincidem.",
      answer: "7√3, porque √75 = 5√3 e √12 = 2√3.",
      feedback: {
        correct:
          "As duas raízes contêm √3 depois de simplificar, então os coeficientes 5 e 2 somam 7.",
        incorrect:
          "√75 = √(25 × 3) = 5√3 e √12 = √(4 × 3) = 2√3. A soma é 7√3, não √87; diferente da regra do produto, a adição não combina os números sob as raízes.",
      },
    },
    {
      id: "p3",
      prompt: "Racionalize 8/√2.",
      hint: "Multiplique o numerador e o denominador por √2. O denominador vira 2, então a fração pode ser simplificada.",
      answer: "4√2",
      feedback: {
        correct:
          "Multiplicar por √2/√2 dá 8√2/2, que simplifica para 4√2.",
        incorrect:
          "O denominador vira 2, não 1, então o numerador 8√2 é dividido por 2. A resposta é 4√2, não 8√2 nem 4.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Simplifique √98.",
      modelAnswer: "7√2",
      marking: [
        "Encontra o maior fator quadrado 49 e escreve √98 = √49 × √2.",
        "Substitui √49 por 7 e deixa √2 na resposta.",
      ],
      check: { accepted: ["7√2", "7 sqrt 2", "7sqrt2"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Um aluno escreve √2 + √8 = √10. Explique por que está errado. Dê a soma simplificada correta. Descreva um teste que pegaria o erro.",
      modelAnswer:
        "O aluno somou os números sob as raízes. Mas a raiz quadrada de uma soma não é a soma das raízes quadradas. Simplifique √8 primeiro: √8 = √(4 × 2) = 2√2. Depois √2 + 2√2 = 3√2. O √10 proposto é cerca de 3,162. 3√2 é cerca de 4,243. Então os valores diferem. Eleve os dois lados ao quadrado ou confira os decimais para pegar o erro. O quadrado de √2 + √8 tem um termo cruzado. √10 não tem.",
      marking: [
        "Afirma que raízes não podem ser somadas somando os radicandos.",
        "Simplifica √8 como 2√2 e reúne radicais semelhantes para obter 3√2.",
        "Usa uma verificação decimal ou de quadrado para mostrar que √10 e 3√2 são diferentes.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Racionalize o denominador de 10/√5.",
      modelAnswer: "2√5",
      marking: [
        "Multiplica o numerador e o denominador por √5.",
        "Simplifica 10√5/5 para 2√5.",
      ],
      check: { accepted: ["2√5", "2 sqrt 5", "2sqrt5"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Racionalize o denominador de 5/(2 + √3). Mostre o conjugado. Desenvolva o denominador. Confira o resultado com decimais.",
      modelAnswer:
        "Multiplique o de cima e o de baixo pelo conjugado, 2 − √3. Isso dá 5(2 − √3)/((2 + √3)(2 − √3)). O denominador é 4 − 3 = 1. Então o resultado é 5(2 − √3) = 10 − 5√3. Confira com decimais. 5/(2 + 1,732) é cerca de 1,340. 10 − 5(1,732) também é cerca de 1,340. Então o valor não mudou.",
      marking: [
        "Escolhe o conjugado 2 − √3, não só √3.",
        "Desenvolve o denominador como diferença de quadrados para obter 1.",
        "Multiplica o numerador pelo mesmo conjugado e afirma 10 − 5√3.",
        "Confere o resultado numericamente ou por substituição.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Um retângulo tem lados de comprimento √7 + 2 metros e √7 − 2 metros. Calcule sua área exatamente. Mostre que o resultado é um número inteiro. Explique por que os dois lados não podem ser racionais.",
      whyItTransfers:
        "O aluno precisa multiplicar um par de radicais conjugados, reconhecer a diferença de dois quadrados e interpretar o resultado exato em um contexto geométrico. Os lados são irracionais individualmente, mas o produto é racional, o que é uma propriedade dos conjugados e não uma coincidência. A tarefa também pede uma razão, não só um número.",
      answer:
        "Área = (√7 + 2)(√7 − 2) = 7 − 4 = 3 metros quadrados. Os termos cruzados +2√7 e −2√7 se cancelam porque os parênteses são conjugados, deixando a diferença dos quadrados. Uma área inteira não torna nenhum dos lados racional: √7 é irracional, e somar ou subtrair 2 não remove essa parte irracional. O produto é racional porque as partes irracionais são iguais e opostas.",
      marking: [
        "Multiplica os dois binômios e cancela os termos cruzados corretamente.",
        "Obtém a área exata 3 metros quadrados.",
        "Explica que cada lado contém √7 e é irracional, enquanto o produto é racional porque os parênteses são conjugados.",
        "Afirma o resultado com unidades quadradas.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Simplifique √45.",
      answer: "3√5, porque 45 = 9 × 5 e √9 = 3.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Simplifique √12 + √27.",
      answer:
        "√12 = 2√3 e √27 = 3√3, então a soma é 5√3. As raízes se tornam semelhantes depois de simplificar.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Racionalize 3/(2 − √3).",
      answer:
        "Multiplique por (2 + √3)/(2 + √3). O denominador vira 4 − 3 = 1, então o resultado é 3(2 + √3) = 6 + 3√3.",
      when: "month-later",
    },
  ],

  summary: [
    "Um radical é uma raiz exata. Um decimal é só uma aproximação, mesmo com muitas casas.",
    "Simplifique uma raiz retirando o maior fator quadrado. √72 = 6√2 e √50 = 5√2.",
    "Some só radicais semelhantes. Simplifique primeiro e nunca some os números sob as raízes.",
    "Multiplique com a regra do produto. Os coeficientes ficam fora e as raízes ficam dentro.",
    "Racionalize um denominador de um termo com o radical. Racionalize um denominador de dois termos com seu conjugado. Os dois são multiplicações por 1.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Todo radical é lido como a raiz quadrada de um número, e todo coeficiente é falado como multiplicador, para dois raiz de cinco não ser confundido com a raiz de vinte e cinco.",
    },
    {
      need: "dyslexia",
      alternative:
        "A simplificação é disposta em três linhas curtas — fator, separar a raiz, calcular a raiz quadrada — em vez de uma cadeia densa de símbolos.",
    },
    {
      need: "low-vision",
      alternative:
        "O sinal de radical e o radicando são apresentados no mesmo texto ampliado da prosa, e a notação está disponível como fórmula falada, não só como um glifo pequeno.",
    },
    {
      need: "motor",
      alternative:
        "Todas as respostas são digitadas; não é preciso arrastar fatores para fora de uma raiz nem usar simplificação interativa.",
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
        "Todo o texto de ensino, exemplos, práticas, avaliações e a transferência do retângulo conjugado são originais da OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Escopo citado conforme o conteúdo publicado de matemática do GCSE para radicais.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Equipa curricular OpenMind",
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
