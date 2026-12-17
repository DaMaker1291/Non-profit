import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const PORTUGUESE_TAUGHT_01: Record<string, TaughtLesson> = {
  "place-value": {
    hook:
      "Uma vendedora lê uma etiqueta de preço como quarenta e cinco, e não como quatro e cinco. Os dois algarismos têm a mesma forma que o 4 e o 5 isolados. Que diferença a posição deles faz?",
    why:
      "Um número escrito não é uma lista de algarismos. Cada coluna tem um valor fixo, e o algarismo nela diz quantos há dessa coluna. Essa única regra permite escrever qualquer número com dez símbolos e explica por que funcionam o transporte, os decimais e a comparação de números.",
    sections: [
      {
        heading: "Cada coluna tem seu próprio valor",
        paragraphs: [
          "Cada algarismo de um número representa uma quantidade da sua coluna. Em 452, o 4 vale quatro centenas, o 5 vale cinco dezenas e o 2 vale duas unidades. Some essas quantidades e você obtém o próprio número. Mudar um algarismo de coluna muda o seu valor.",
          "Decompor um número é separá-lo pelas quantidades de cada coluna. Por exemplo, 452 = 400 + 50 + 2 e 3.040 = 3.000 + 40. Leia cada coluna em voz alta antes de dizer o número inteiro, para que o valor posicional de cada algarismo fique claro.",
        ],
        keyTerms: ["valor posicional", "decompor", "algarismo", "coluna"],
        question: "No número 452, quanto vale o 5?",
        choices: [
          c("50", true, "O 5 está na coluna das dezenas, então conta cinco dezenas, ou seja, 50."),
          c("5", false, "Cinco é o valor do algarismo isolado. A coluna dele faz com que valha cinco dezenas."),
          c("500", false, "Esse é o valor que o 5 teria na coluna das centenas. Em 452, as centenas são o 4."),
          c("5.000", false, "Esse é o valor na coluna dos milhares, onde não há algarismo em 452."),
        ],
        why: "O valor de um algarismo vem da sua coluna. Em 452, o 5 está nas dezenas e vale 50.",
        rule: "O valor de um algarismo é o algarismo multiplicado pelo valor da sua coluna.",
        formula: {
          notation:
            "452 = 400 + 50 + 2\n605 = 600 + 5\n4 centenas, 5 dezenas, 2 unidades",
          meaning:
            "A forma decomposta escreve o valor de cada coluna. Uma coluna com zero não acrescenta nada à soma, mas continua mantendo o lugar no número escrito.",
          example:
            "Em 452, o 5 vale 50 porque ocupa a coluna das dezenas, a segunda a partir da direita.",
        },
        quickGo: q("Em 3.040, quanto vale o 4?", [
          c("40", true, "O 4 está na coluna das dezenas: vale quatro dezenas, ou seja, 40."),
          c("4", false, "Quatro é o algarismo isolado. Sua coluna faz com que valha quatro dezenas."),
          c("400", false, "Essa é a coluna das centenas. Em 3.040, o algarismo das centenas é 0."),
          c("4.000", false, "Essa é a coluna dos milhares, onde está o 3."),
        ]),
      },
      {
        heading: "Cada coluna vale dez da coluna à sua direita",
        paragraphs: [
          "Cada coluna vale dez cópias da coluna à sua direita. Dez unidades formam uma dezena, dez dezenas formam uma centena e dez centenas formam um milhar. Mover um algarismo uma coluna para a esquerda multiplica seu valor por 10. Mover uma coluna para a direita divide seu valor por 10.",
          "O padrão continua à direita da vírgula decimal. A primeira coluna depois da vírgula conta décimos, e a seguinte conta centésimos; cada uma vale um décimo da coluna à sua esquerda. A vírgula decimal marca onde termina a coluna das unidades. Não é um muro entre dois números separados.",
        ],
        keyTerms: ["décimos", "centésimos", "vírgula decimal", "coluna"],
        question: "Quantas dezenas há em uma centena?",
        choices: [
          c("10", true, "Uma centena são dez grupos de dez unidades, então dez dezenas formam uma centena."),
          c("100", false, "Esse é o número de unidades de uma centena, não o número de dezenas."),
          c("1", false, "Uma dezena vale apenas 10. Uma centena contém dez delas."),
          c("1.000", false, "Um milhar são dez centenas, que são cem dezenas."),
        ],
        why: "Cada coluna vale dez da coluna à sua direita, então uma centena contém dez dezenas.",
        rule: "Mover uma coluna para a esquerda multiplica o valor de um algarismo por dez; mover para a direita divide por dez.",
        formula: {
          notation:
            "1 centena = 10 dezenas = 100 unidades\n3,5 = 3 unidades + 5 décimos = 3,50\n7,04 = 7 unidades + 0 décimo + 4 centésimos",
          meaning:
            "O valor posicional continua depois da vírgula decimal: primeiro décimos, depois centésimos. Um zero no final não acrescenta valor.",
          example:
            "O 5 de 3,5 conta cinco décimos, porque está na primeira coluna depois da vírgula decimal.",
        },
        quickGo: q("Qual é o valor do 5 em 3,5?", [
          c("5 décimos", true, "O 5 está na primeira coluna depois da vírgula, então conta cinco décimos, ou 0,5."),
          c("5 unidades", false, "A coluna das unidades fica à esquerda da vírgula e contém o 3."),
          c("5 centésimos", false, "A coluna dos centésimos é a segunda depois da vírgula e está vazia em 3,5."),
          c("5 dezenas", false, "As dezenas ficam duas colunas à esquerda da vírgula; em 3,5 não há algarismo nelas."),
        ]),
      },
      {
        heading: "Um zero mantém uma coluna aberta",
        paragraphs: [
          "Um zero no meio de um número mantém os outros algarismos na coluna certa. É um marcador de posição, não uma quantidade. Em 3.040, o zero mantém aberta a coluna das centenas. Se o retirarmos, todos os algarismos à sua esquerda deslizam para a direita: 3.040 vira 340, um número bem diferente.",
          "Não decida qual número é maior contando algarismos. Procure a coluna mais à esquerda onde os números diferem e compare ali. Essa coluna vale mais que todas as colunas à sua direita juntas. Só quando os algarismos são iguais você passa para a coluna seguinte.",
        ],
        keyTerms: ["marcador de posição", "coluna", "algarismo"],
        question: "Qual número se escreve três mil e quarenta?",
        choices: [
          c("3.040", true, "O 3 está nos milhares, o zero mantém a coluna das centenas e o 4 está nas dezenas."),
          c("340", false, "Esse número não tem milhares. Os algarismos deslizaram para a direita quando o zero foi retirado."),
          c("3.004", false, "Aqui o 0 está nas dezenas e o 4 nas unidades: isso é três mil e quatro."),
          c("30.040", false, "Esse número tem 3 nas dezenas de milhar: é trinta mil e quarenta."),
        ],
        why: "O zero da coluna das centenas mantém o 3 nos milhares e o 4 nas dezenas.",
        rule: "Um zero mantém uma coluna aberta, e a coluna mais à esquerda que difere decide qual número é maior.",
        formula: {
          notation:
            "3.040 = 3.000 + 40\n3.400 = 3.000 + 400\nlogo 3.040 < 3.400\n4.099 < 4.100 (centenas: 0 < 1)",
          meaning:
            "A forma decomposta mostra como o zero mantém a coluna das centenas. Comparar pela esquerda encontra a primeira diferença que decide.",
          example:
            "Tanto 4.099 como 4.100 têm 4 milhares. Na coluna das centenas há 0 contra 1, então 4.100 é maior.",
        },
        quickGo: q("Qual número é maior: 4.099 ou 4.100?", [
          c("4.100", true, "Os milhares são iguais. Na coluna das centenas, 1 é mais que 0, então 4.100 é maior."),
          c("4.099", false, "O 99 parece grande, mas são dezenas e unidades. A coluna das centenas decide primeiro."),
          c("São iguais", false, "Eles diferem em 1. A coluna das centenas é 0 em 4.099 e 1 em 4.100."),
          c("Não é possível decidir", false, "Compare as colunas pela esquerda. A primeira diferença está nas centenas."),
        ]),
      },
    ],
    summary: [
      "Você consegue dizer o valor de qualquer algarismo pela sua coluna?",
      "Você consegue explicar por que mover um algarismo uma coluna para a esquerda multiplica o valor por dez?",
      "Você consegue usar o zero como marcador de posição e comparar números coluna por coluna?",
    ],
  },

  multiplication: {
    hook:
      "Um salão tem catorze fileiras de vinte e três cadeiras. Ninguém conta cadeira por cadeira. Os lugares formam um retângulo, e o retângulo pode ser cortado em partes fáceis: dez fileiras de vinte e três e quatro fileiras de vinte e três.",
    why:
      "A multiplicação junta grupos iguais. Separar um número por valor posicional transforma um produto difícil em produtos fáceis e depois soma as partes. O valor posicional também explica por que a linha das dezenas de uma multiplicação escrita se desloca uma coluna para a esquerda, e por que multiplicar por um número menor que um diminui o produto.",
    sections: [
      {
        heading: "A multiplicação junta grupos iguais",
        paragraphs: [
          "A multiplicação combina grupos iguais. Quatro grupos de três formam doze, que também é 3 + 3 + 3 + 3. Um quadro mostra os mesmos grupos em fileiras e colunas, por exemplo quatro fileiras de três fichas. Cada fator é um dos números multiplicados, e o produto é o total.",
          "A tabuada guarda esses produtos para você não precisar reconstruí-los toda vez. A multiplicação é comutativa: trocar a ordem dos fatores não muda o produto, então 4 × 3 e 3 × 4 dão 12. Saber as duas ordens dobra os fatos que você pode usar.",
        ],
        keyTerms: ["fator", "produto", "quadro", "comutativa"],
        question: "Uma bandeja tem 4 fileiras de 3 copos. Quantos copos há?",
        choices: [
          c("12", true, "Quatro grupos iguais de três formam 4 × 3 = 12 copos."),
          c("7", false, "Sete é 4 + 3, que soma uma fileira com um grupo. Há quatro grupos de três."),
          c("4", false, "Quatro é o número de fileiras, não o total de copos."),
          c("3", false, "Três é o número de copos em uma fileira, não nas quatro fileiras."),
        ],
        why: "Quatro grupos iguais de três se multiplicam para dar doze; somar 4 + 3 misturaria os dois números.",
        rule: "A multiplicação conta uma quantidade de grupos iguais, e trocar a ordem dos dois fatores mantém o produto igual.",
        formula: {
          notation:
            "4 grupos de 3\n4 × 3 = 3 + 3 + 3 + 3 = 12\nfator × fator = produto\n6 × 7 = 7 × 6 = 42",
          meaning:
            "Um fator conta os grupos e o outro conta o tamanho de cada grupo. O produto é o total.",
          example:
            "Seis fileiras de sete cadeiras formam 42 lugares. Sete fileiras de seis cadeiras também formam 42, porque a ordem dos fatores não importa.",
        },
        quickGo: q("Qual expressão representa 5 grupos de 6?", [
          c("5 × 6", true, "Cinco grupos iguais com seis em cada um formam o produto 5 × 6."),
          c("5 + 6", false, "A soma junta um grupo de cinco com um grupo de seis. A pergunta pede cinco grupos de seis."),
          c("6 − 5", false, "A subtração calcula uma diferença. Não conta grupos iguais."),
          c("6 ÷ 5", false, "A divisão reparte ou agrupa uma quantidade. Cinco grupos de seis é uma multiplicação."),
        ]),
      },
      {
        heading: "Decomponha por valor posicional",
        paragraphs: [
          "Decompor um número maior é separá-lo por valor posicional e multiplicar cada parte pelo mesmo fator. Para 23 × 4, separe 23 em 20 e 3. Então 20 × 4 = 80 e 3 × 4 = 12, e 80 + 12 = 92. A propriedade distributiva justifica esse passo: o multiplicador chega a cada parte do número decomposto.",
          "O método da grade desenha a mesma separação como um retângulo cortado em dois blocos. A multiplicação armada escreve o mesmo cálculo em colunas. Quando 3 × 4 dá 12, escreva o 2 nas unidades e leve 1 dezena para a coluna das dezenas. O transporte troca dez unidades por uma dezena, então as colunas mantêm o valor posicional.",
        ],
        keyTerms: ["decompor", "propriedade distributiva", "método da grade", "transporte"],
        question: "Quanto é 23 × 4?",
        choices: [
          c("92", true, "Separe 23 em 20 e 3. Então 20 × 4 = 80 e 3 × 4 = 12, e 80 + 12 = 92."),
          c("83", false, "Isso soma errado 3 × 4 = 12 ou perde dezenas. O produto completo é 80 + 12 = 92."),
          c("86", false, "Isso parece dobrar. Multiplique cada parte por 4: 80 + 12 = 92."),
          c("812", false, "Isso escreve os produtos parciais um ao lado do outro sem somá-los: 80 e 12 não podem ficar em colunas separadas assim."),
        ],
        why: "Separe 23 em 20 e 3, multiplique as duas partes por 4 e depois some os produtos parciais.",
        rule: "Para multiplicar por valor posicional, separe o número nas partes das suas colunas, multiplique cada parte pelo mesmo fator e some os resultados.",
        formula: {
          notation:
            "23 × 4 = (20 + 3) × 4\n= 20 × 4 + 3 × 4\n= 80 + 12\n= 92\n34 × 6 = 30 × 6 + 4 × 6 = 180 + 24 = 204",
          meaning:
            "A propriedade distributiva multiplica cada parte do número decomposto pelo fator. Somar as duas partes devolve o produto completo.",
          example:
            "Para 34 × 6, multiplique 30 por 6 para obter 180 e 4 por 6 para obter 24. Somando, dá 204.",
        },
        quickGo: q("Calcule 47 × 3.", [
          c("141", true, "Separe 47 em 40 e 7. Então 40 × 3 = 120, 7 × 3 = 21 e 120 + 21 = 141."),
          c("121", false, "Isso soma 120 + 1. A parte das unidades é 7 × 3 = 21, não 1."),
          c("147", false, "Isso trata 7 × 3 como 27. O produto correto das unidades é 21, e 120 + 21 = 141."),
          c("132", false, "Isso soma 12 em vez de 21 nas unidades. 40 × 3 = 120 e 7 × 3 = 21."),
        ]),
      },
      {
        heading: "O segundo produto parcial se desloca uma coluna para a esquerda",
        paragraphs: [
          "Para 23 × 14, separe 14 em 10 e 4. Dez fileiras de 23 dão 230, e quatro fileiras dão 92. Esses são os produtos parciais, e a soma deles é 322. O 1 de 14 está na coluna das dezenas, então vale dez, não um. É por isso que o segundo produto parcial tem um deslocamento de uma coluna para a esquerda no método armado.",
          "O modelo de área completo tem quatro blocos: dez por vinte, dez por três, quatro por vinte e quatro por três. As áreas são 200, 30, 80 e 12, que somam 322 outra vez. Cada algarismo encontra cada algarismo, então os quatro blocos cobrem o retângulo inteiro.",
        ],
        keyTerms: ["produto parcial", "deslocamento", "modelo de área"],
        question: "Quanto é 23 × 14?",
        choices: [
          c("322", true, "23 × 10 = 230 e 23 × 4 = 92, então 230 + 92 = 322."),
          c("115", false, "Isso soma 23 e 92. O produto das dezenas é 230, não 23, porque o 1 de 14 vale dez."),
          c("230", false, "Esse é só o produto parcial das dezenas. As quatro unidades ainda precisam somar 92."),
          c("92", false, "Esse é só o produto parcial das unidades. Ficam de fora as dez fileiras de 23."),
        ],
        why: "O 1 de 14 conta dez, então 23 × 10 = 230 é o primeiro produto parcial, e depois vem 23 × 4 = 92.",
        rule: "Ao multiplicar por um número de dois algarismos, cada algarismo multiplica o número de cima inteiro, e o produto parcial das dezenas se desloca uma coluna para a esquerda.",
        formula: {
          notation:
            "23 × 14 = 23 × 10 + 23 × 4\n= 230 + 92\n= 322\n34 × 12 = 340 + 68 = 408",
          meaning:
            "Separar 14 em 10 e 4 dá dois produtos parciais. O produto das dezenas é dez vezes maior, então se desloca uma coluna para a esquerda.",
          example:
            "Para 34 × 12, dez grupos de 34 formam 340 e dois grupos formam 68. Somando, dá 408.",
        },
        quickGo: q("Calcule 17 × 13.", [
          c("221", true, "17 × 10 = 170 e 17 × 3 = 51, então 170 + 51 = 221."),
          c("68", false, "Isso soma 17 e 51. O produto das dezenas é 170, dez vezes 17, não 17."),
          c("201", false, "Revise a soma: 170 + 51 = 221, não 201."),
          c("191", false, "Isso soma 170 + 21. O produto das unidades é 17 × 3 = 51, não 21."),
        ]),
      },
      {
        heading: "Preveja o tamanho antes de calcular",
        paragraphs: [
          "A multiplicação nem sempre aumenta um número. Quando o multiplicador é menor que 1, o produto é menor que o outro fator, porque multiplicar por uma fração própria toma uma parte da quantidade. Metade de metade é um quarto, então 0,5 × 0,5 = 0,25. Um multiplicador maior que 1 aumenta o produto.",
          "Com decimais, multiplique os algarismos como números inteiros e conte o total de casas decimais dos fatores para colocar a vírgula. Depois confira o tamanho. Em 0,4 × 0,6, quatro por seis é 24 e duas casas decimais dão 0,24, que é menor que 0,4 como esperado. Uma estimativa pega uma vírgula mal colocada antes de você aceitar a resposta.",
        ],
        keyTerms: ["multiplicador", "casas decimais", "estimativa"],
        question: "Qual produto deve ser menor que 0,4?",
        choices: [
          c("0,4 × 0,6", true, "O multiplicador 0,6 é menor que 1, então tomar seis décimos de 0,4 dá um produto menor que 0,4."),
          c("0,4 × 1,5", false, "O multiplicador 1,5 é maior que 1, então o produto é maior que 0,4."),
          c("0,4 × 2", false, "Multiplicar por 2 dobra 0,4, então o produto é maior."),
          c("0,4 × 1,2", false, "O multiplicador 1,2 é maior que 1, então o produto é maior que 0,4."),
        ],
        why: "Um multiplicador menor que 1 toma uma parte do outro fator e torna o produto menor.",
        rule: "Multiplicar por um número menor que 1 torna o produto menor que o outro fator; multiplicar por um número maior que 1 o torna maior.",
        formula: {
          notation:
            "0,4 × 0,6:\n4 × 6 = 24\n1 + 1 = 2 casas decimais\n0,4 × 0,6 = 0,24\n0,24 < 0,4 porque 0,6 < 1\n0,5 × 0,5 = 0,25",
          meaning:
            "As casas decimais dos fatores se somam. A conferência de tamanho usa o multiplicador: abaixo de 1 ele reduz o outro fator, acima de 1 o aumenta.",
          example:
            "Metade de metade é um quarto, então 0,5 × 0,5 = 0,25, que é menor que os dois fatores. Multiplicar 0,5 por 2 dá 1, que é maior.",
        },
        quickGo: q("Sem calcular, 0,7 × 0,8 é mais ou menos que 0,7?", [
          c("Menos", true, "O multiplicador 0,8 é menor que 1, então 0,7 × 0,8 toma oito décimos de 0,7 e é menor que 0,7."),
          c("Mais", false, "Um multiplicador menor que 1 toma uma parte do número. Não o aumenta."),
          c("Igual", false, "Multiplicar por 0,8 muda a quantidade, a não ser que o outro fator seja zero."),
          c("Não é possível decidir sem calcular", false, "Compare o multiplicador com 1: 0,8 é menor que 1, e isso decide a direção."),
        ]),
      },
    ],
    summary: [
      "Você consegue descrever a multiplicação como grupos iguais e nomear os fatores e o produto?",
      "Você consegue separar um número por valor posicional para multiplicar?",
      "Você consegue explicar por que o produto parcial das dezenas se desloca uma coluna para a esquerda?",
      "Você consegue prever se um produto será maior ou menor antes de calcular?",
    ],
  },
};
