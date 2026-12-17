import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const PORTUGUESE_TAUGHT_03: Record<string, TaughtLesson> = {
  "fraction-ops": {
    hook:
      "Uma receita pede dois terços de xícara. A jarra está marcada em doze avos. Dois terços não é outra quantidade em doze avos: é a mesma quantidade contada em partes menores. A maioria dos erros com frações vem de misturar tamanhos de parte, não da aritmética.",
    why:
      "O denominador indica o tamanho de uma parte e o numerador conta as partes. Só é possível somar contagens quando os tamanhos são iguais. Multiplicar encontra uma parte de uma parte, dividir conta quantas cabem, e os números mistos precisam virar frações impróprias antes de fazer contas com eles.",
    sections: [
      {
        heading: "O denominador é um tamanho",
        paragraphs: [
          "Uma fração traz duas informações. O denominador é o número de baixo e indica o tamanho de uma parte. Quartos são maiores que sextos, porque o mesmo todo é cortado em menos pedaços. O numerador é o número de cima e conta quantas partes você tem. Três quartos mais um quarto funciona direto, porque as duas frações contam quartos: quatro quartos formam um inteiro.",
          "Um terço mais um quarto não pode ser somado somando os de cima e os de baixo. As partes contadas têm tamanhos diferentes, terços e quartos. É como somar três metros com quatro centímetros: primeiro é preciso converter para uma mesma unidade. Um denominador comum é o tamanho compartilhado que torna as contagens comparáveis.",
        ],
        keyTerms: ["denominador", "numerador", "denominador comum"],
        question: "Por que você não pode somar 1/3 + 1/4 somando os de cima e os de baixo?",
        choices: [
          c("Terços e quartos são tamanhos de parte diferentes", true, "As contagens se referem a pedaços de tamanhos diferentes, então é preciso reescrevê-las com um denominador comum antes de somar."),
          c("Porque os dois denominadores são ímpares", false, "Denominadores pares ou ímpares não decidem o método. O problema é que os tamanhos das partes são diferentes."),
          c("Porque a resposta precisa ser maior que 1", false, "1/3 + 1/4 é menor que um. O problema são os tamanhos diferentes das partes, não o tamanho da resposta."),
          c("Você pode somar os de cima e os de baixo", false, "Somar os de cima e os de baixo dá 2/7, que é menor que 1/3. A soma de frações positivas precisa ser maior que cada parcela."),
        ],
        why: "Só é possível somar contagens de pedaços do mesmo tamanho, então as frações precisam primeiro de um denominador comum.",
        rule: "O denominador indica o tamanho de uma parte, então frações só podem ser somadas ou subtraídas quando os denominadores são iguais.",
        formula: {
          notation: "1/3 + 1/4 ≠ 2/7\n3/4 + 1/4 = 4/4 = 1\n2/5 + 1/5 = 3/5",
          meaning: "Quando os denominadores são iguais, some os numeradores e mantenha o denominador. Quando são diferentes, reescreva primeiro.",
          example: "Três quartos e um quarto são quatro quartos, que é um inteiro. Dois quintos e um quinto são três quintos.",
        },
        quickGo: q("Qual soma pode ser feita diretamente, sem converter as frações antes?", [
          c("2/7 + 3/7", true, "As duas frações contam sétimos, então os numeradores se somam diretamente: 2/7 + 3/7 = 5/7."),
          c("1/2 + 1/3", false, "Meios e terços são tamanhos diferentes. Reescreva como sextos antes de somar."),
          c("3/4 + 2/5", false, "Quartos e quintos são tamanhos diferentes. É preciso um denominador comum de 20."),
          c("1/6 + 1/8", false, "Sextos e oitavos são tamanhos diferentes. Reescreva as duas com um denominador comum primeiro."),
        ]),
      },
      {
        heading: "Um denominador comum muda os nomes, não as quantidades",
        paragraphs: [
          "Multiplicar o numerador e o denominador de uma fração pelo mesmo número forma uma fração equivalente. Um terço vira 4/12 quando os dois números são multiplicados por 4. Um quarto vira 3/12 quando os dois são multiplicados por 3. As partes ficam menores e há mais delas, então cada fração mantém o valor.",
          "Um denominador compartilhado é um denominador comum. O mínimo múltiplo comum dos denominadores mantém os números pequenos, mas qualquer múltiplo comum serve e pode precisar de simplificação no final. As subtrações precisam da mesma reescrita. Nunca some os denominadores: dois tamanhos somados descrevem um tamanho de parte novo que não pertence a nenhuma das duas frações.",
        ],
        keyTerms: ["fração equivalente", "mínimo múltiplo comum", "denominador comum"],
        question: "Como se escreve 1/3 em doze avos?",
        choices: [
          c("4/12", true, "Multiplique o numerador e o denominador de 1/3 por 4 para obter 4/12, o mesmo valor em partes menores."),
          c("3/12", false, "Isso multiplica só o denominador por 4. O numerador precisa ser multiplicado pelo mesmo fator."),
          c("1/12", false, "Isso muda o denominador sem multiplicar o numerador, então a fração fica muito menor."),
          c("4/9", false, "Isso soma 3 aos dois números em vez de multiplicar pelo mesmo fator."),
        ],
        why: "Terços viram doze avos multiplicando em cima e embaixo por 4, o que dá 4/12.",
        rule: "Multiplicar o numerador e o denominador pelo mesmo número forma uma fração equivalente com partes do mesmo tamanho.",
        formula: {
          notation: "1/3 + 1/4\n= (1 × 4)/(3 × 4) + (1 × 3)/(4 × 3)\n= 4/12 + 3/12\n= 7/12\n5/6 − 1/4 = 10/12 − 3/12 = 7/12",
          meaning: "Cada fração é renomeada com o denominador comum 12. Depois só os numeradores são somados ou subtraídos.",
          example: "Para 1/3 + 1/4, o mínimo múltiplo comum de 3 e 4 é 12. Quatro doze avos mais três doze avos são sete doze avos.",
        },
        quickGo: q("Calcule 1/2 + 1/5.", [
          c("7/10", true, "Reescreva 1/2 como 5/10 e 1/5 como 2/10. Depois, 5/10 + 2/10 = 7/10."),
          c("2/7", false, "Isso soma os numeradores e os denominadores. Primeiro os denominadores precisam ficar iguais."),
          c("3/10", false, "Isso converte 1/5 em 2/10, mas deixa 1/2 como um décimo. Um meio são cinco décimos."),
          c("1/7", false, "Isso não é a soma das duas frações. Use décimos: 5/10 + 2/10 = 7/10."),
        ]),
      },
      {
        heading: "Multiplicar significa parte de. Dividir significa quantos cabem.",
        paragraphs: [
          "A multiplicação de frações encontra uma parte de uma parte. Dois terços de três quintos são obtidos multiplicando os numeradores e multiplicando os denominadores: (2 × 3)/(3 × 5) = 6/15 = 2/5. Quando as duas frações são frações próprias menores que 1, o produto é menor que cada fator. Um fator maior que 1 pode deixar o produto maior, como em 3/2 × 8/3 = 4.",
          "A divisão pergunta quantas vezes o divisor cabe no dividendo. Dois terços divididos por um sexto perguntam quantos sextos cabem em dois terços. Como dois terços são quatro sextos, a resposta é 4. Dividir por uma fração é o mesmo que multiplicar pelo seu recíproco: vire a segunda fração e multiplique. O divisor é menor que 1, então o quociente é maior que o dividendo, como a leitura de quantos cabem prevê.",
        ],
        keyTerms: ["recíproco", "frações próprias", "dividendo"],
        question: "Quanto é 2/3 × 3/5 na forma mais simples?",
        choices: [
          c("2/5", true, "Multiplique numeradores e denominadores: (2 × 3)/(3 × 5) = 6/15, que simplifica para 2/5."),
          c("5/8", false, "Isso soma numeradores e denominadores em vez de multiplicar."),
          c("6/8", false, "O numerador 6 está certo, mas o denominador deve ser 3 × 5 = 15, não 3 + 5 = 8."),
          c("2/15", false, "Isso multiplica os numeradores errado. Dois vezes três é seis, então o produto é 6/15 = 2/5."),
        ],
        why: "Multiplique numeradores e denominadores para obter 6/15 e depois divida em cima e embaixo por 3 para obter 2/5.",
        rule: "Multiplique frações numerador por numerador e denominador por denominador para achar uma parte de uma parte, e divida por uma fração multiplicando pelo recíproco.",
        formula: {
          notation: "2/3 × 3/5 = (2 × 3)/(3 × 5) = 6/15 = 2/5\n2/3 ÷ 1/6 = 2/3 × 6/1 = 12/3 = 4\n3/2 × 8/3 = 24/6 = 4",
          meaning: "A multiplicação multiplica contagens e tamanhos. A divisão multiplica pelo recíproco do divisor porque conta quantos divisores cabem.",
          example: "Três meios vezes oito terços é quatro, que é maior que oito terços. Um fator maior que um toma mais de uma cópia.",
        },
        quickGo: q("Calcule 3/4 ÷ 1/8.", [
          c("6", true, "Três quartos são seis oitavos, então seis oitavos cabem em três quartos. Também 3/4 × 8/1 = 24/4 = 6."),
          c("3/32", false, "Isso multiplica 3/4 por 1/8 em vez de dividir. Dividir por 1/8 usa o recíproco 8/1."),
          c("1/6", false, "Isso vira o dividendo em vez do divisor. Mantenha 3/4 e multiplique por 8/1."),
          c("2", false, "Confira quantos cabem: três quartos são seis oitavos, não dois oitavos."),
        ]),
      },
      {
        heading: "Um número misto e uma fração imprópria nomeiam a mesma quantidade",
        paragraphs: [
          "Um número misto como 2 3/4 são dois inteiros mais três quartos. Cada inteiro tem 4/4, então dois inteiros são 8/4. Somar 3/4 dá a fração imprópria 11/4. Para converter qualquer número misto, multiplique o inteiro pelo denominador e some o numerador, mantendo o mesmo denominador.",
          "Some, subtraia, multiplique ou divida só depois de transformar os números mistos em frações impróprias. A multiplicação não pode multiplicar as partes inteiras e as partes fracionárias separadamente: 1 1/2 × 2 2/3 é 3/2 × 8/3 = 24/6 = 4, não 2 1/3. Depois de calcular, volte para número misto só se a pergunta pedir.",
        ],
        keyTerms: ["número misto", "fração imprópria"],
        question: "Quanto é 2 3/4 como fração imprópria?",
        choices: [
          c("11/4", true, "Dois inteiros são 8/4, e somar 3/4 dá 11/4."),
          c("23/4", false, "Isso escreve os algarismos 2 e 3 um ao lado do outro. O inteiro 2 precisa ser multiplicado por 4 primeiro."),
          c("5/4", false, "Isso soma 2 + 3 no numerador mas deixa o denominador 4. Cada inteiro é 4/4, então dois inteiros contribuem com 8/4."),
          c("9/4", false, "Isso é 2 1/4. Dois inteiros contribuem com 8/4, e há mais 3 quartos, o que dá 11/4."),
        ],
        why: "Dois inteiros formam oito quartos, e somar mais três quartos forma onze quartos.",
        rule: "Um número misto é um inteiro mais uma fração; converta-o em fração imprópria antes de calcular.",
        formula: {
          notation: "2 3/4 = (2 × 4 + 3)/4 = 11/4\n3 1/3 + 2 1/2 = 10/3 + 5/2 = 20/6 + 15/6 = 35/6 = 5 5/6\n1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4",
          meaning: "Multiplique o inteiro pelo denominador e some o numerador. Depois use as frações impróprias no cálculo.",
          example: "Para 3 1/3 + 2 1/2, transforme em 10/3 e 5/2 e depois em 20/6 e 15/6. A soma é 35/6, que é 5 5/6.",
        },
        quickGo: q("Calcule 2 1/4 × 1 1/3.", [
          c("3", true, "Transforme em frações impróprias: 9/4 × 4/3 = 36/12 = 3."),
          c("2 1/12", false, "Isso multiplica as partes inteiras e as fracionárias separadamente. Um número misto é um só número e precisa ser convertido primeiro."),
          c("9/4", false, "Essa é só a primeira fração imprópria. Os dois fatores precisam ser multiplicados."),
          c("4", false, "Confira a conta: 9/4 × 4/3 = 36/12 = 3, não 4."),
        ]),
      },
    ],
    summary: [
      "Você consegue explicar por que as frações precisam ter partes do mesmo tamanho antes de somar ou subtrair?",
      "Você consegue reescrever frações com um denominador comum?",
      "Você consegue multiplicar frações e explicar por que a resposta fica menor que cada fator?",
      "Você consegue dividir frações multiplicando pelo recíproco?",
      "Você consegue converter um número misto em fração imprópria antes de calcular?",
    ],
  },

  "factors-primes": {
    hook:
      "Um azulejista tem 36 azulejos quadrados e quer montar um retângulo sem buracos. Ele pode fazer 1 fileira de 36, 2 fileiras de 18, 3 fileiras de 12, 4 fileiras de 9 ou 6 fileiras de 6. Os mesmos 36 azulejos formam retângulos diferentes, e cada um é um par de fatores.",
    why:
      "Fatores e múltiplos são duas direções de uma mesma conta de multiplicação: 6 × 6 = 36 faz 6 ser fator de 36 e 36 ser múltiplo de 6. A fatoração em primos separa um número em seus blocos de construção. O máximo divisor comum e o mínimo múltiplo comum saem dos primos compartilhados e das maiores potências, e o enunciado do problema diz qual dos dois é pedido.",
    sections: [
      {
        heading: "Um fator divide; um múltiplo é feito multiplicando",
        paragraphs: [
          "Um fator de um número inteiro o divide exatamente, sem resto. Os fatores de 36 são 1, 2, 3, 4, 6, 9, 12, 18 e 36. Eles formam pares de fatores como 4 × 9 = 36. Um múltiplo de 6 é 6 vezes um número inteiro: 6, 12, 18, 24, 30 e assim por diante. Então 9 é fator de 36, e 36 é múltiplo de 9.",
          "Um número primo tem exatamente dois fatores diferentes, 1 e ele mesmo. Os primos começam em 2, 3, 5, 7, 11 e 13. O número 1 tem só um fator, então não é primo. Um número composto tem mais de dois fatores, como 4 = 2 × 2 ou 9 = 3 × 3. O número 2 é o único primo par, porque todo outro número par é divisível por 2.",
        ],
        keyTerms: ["fator", "múltiplo", "número primo", "composto"],
        question: "Qual afirmação é verdadeira?",
        choices: [
          c("9 é fator de 36 e 36 é múltiplo de 9", true, "9 × 4 = 36, então 9 divide 36 exatamente e 36 é 9 vezes um número inteiro."),
          c("9 é múltiplo de 36", false, "Um múltiplo de 36 é pelo menos 36. Nove é menor, então não pode ser múltiplo positivo de 36."),
          c("36 é fator de 9", false, "36 é maior que 9 e não o divide exatamente. A relação vai no outro sentido."),
          c("9 é ao mesmo tempo fator e múltiplo de 36", false, "9 é fator de 36, mas não é múltiplo. Um número só é múltiplo de 36 se for 36 vezes um número inteiro."),
        ],
        why: "9 divide 36 exatamente, o que faz 9 ser fator de 36 e 36 ser múltiplo de 9.",
        rule: "Um fator divide um número exatamente, um múltiplo é o número vezes um inteiro, e um primo tem exatamente dois fatores diferentes.",
        formula: {
          notation: "9 × 4 = 36\n9 é fator de 36\n36 é múltiplo de 9\n36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6\nprimos: 2, 3, 5, 7, 11, 13, ...",
          meaning: "Cada conta de multiplicação liga um par de fatores a um múltiplo. Um primo não tem outro par de fatores além de 1 e ele mesmo.",
          example: "Os pares de fatores de 36 param em 6 × 6, porque o próximo fator repetiria um par. O número 1 não é primo, enquanto 2 é o único primo par.",
        },
        quickGo: q("Qual número é primo?", [
          c("7", true, "Os únicos fatores positivos de 7 são 1 e 7, então ele tem exatamente dois fatores e é primo."),
          c("9", false, "9 = 3 × 3 tem um terceiro fator, 3, então é composto."),
          c("1", false, "1 tem só um fator, ele mesmo. Um primo precisa de exatamente dois fatores diferentes."),
          c("15", false, "15 = 3 × 5 tem os fatores 3 e 5 além de 1 e 15, então é composto."),
        ]),
      },
      {
        heading: "A fatoração em primos divide um número em primos",
        paragraphs: [
          "Uma árvore de fatores separa um número em pares de fatores até que cada ramo termine em um primo. Para 36, separe em 4 × 9, depois 4 em 2 × 2 e 9 em 3 × 3. As folhas primas são 2, 2, 3 e 3, então a fatoração em primos é 2 × 2 × 3 × 3. Outra separação inicial dá os mesmos primos em outra ordem.",
          "A notação de potência conta fatores repetidos. Então 2 × 2 × 3 × 3 = 2² × 3². Uma fatoração só termina quando todo fator é primo; 2 × 2 × 9 não terminou porque 9 é composto. A fatoração única em primos significa que todo número inteiro maior que 1 tem exatamente um produto de primos, a menos da ordem, o que faz da árvore de fatores uma ferramenta confiável.",
        ],
        keyTerms: ["fatoração em primos", "árvore de fatores", "notação de potência"],
        question: "Quanto é 36 como produto de fatores primos?",
        choices: [
          c("2² × 3²", true, "As folhas primas são 2, 2, 3 e 3, então 36 = 2 × 2 × 3 × 3 = 2² × 3²."),
          c("4 × 9", false, "Esse é um par de fatores de 36, mas 4 e 9 são compostos. Continue separando até todo fator ser primo."),
          c("2 × 18", false, "Isso tem 18 como fator composto. Separe mais em 2 × 3 × 3."),
          c("2 × 3 × 6", false, "Isso ainda tem 6 = 2 × 3, que é composto. O produto terminado tem quatro fatores primos."),
        ],
        why: "Separar 36 até o fim dá dois 2 e dois 3, escritos em notação de potência como 2² × 3².",
        rule: "A fatoração em primos separa um número em primos, e a notação de potência registra fatores primos repetidos.",
        formula: {
          notation: "36 = 4 × 9\n4 = 2 × 2, 9 = 3 × 3\n36 = 2 × 2 × 3 × 3 = 2² × 3²\n60 = 6 × 10 = 2 × 3 × 2 × 5 = 2² × 3 × 5",
          meaning: "Continue separando os ramos compostos até que toda folha seja prima. Primos iguais repetidos são reunidos com um expoente.",
          example: "Para 60, separe em 6 × 10, depois 6 = 2 × 3 e 10 = 2 × 5. Os primos são 2, 2, 3 e 5, o que dá 2² × 3 × 5.",
        },
        quickGo: q("Escreva 72 como produto de fatores primos em forma de potência.", [
          c("2³ × 3²", true, "72 = 8 × 9 = (2 × 2 × 2) × (3 × 3) = 2³ × 3²."),
          c("8 × 9", false, "8 e 9 são compostos. Uma fatoração em primos só pode conter fatores primos."),
          c("2² × 3³", false, "Isso é 4 × 27 = 108. As potências precisam ser 2³ e 3² para dar 72."),
          c("2 × 36", false, "O 36 é composto e precisa ser separado em 2 × 2 × 3 × 3."),
        ]),
      },
      {
        heading: "O MDC pega primos compartilhados; o MMC pega as maiores potências",
        paragraphs: [
          "Use a fatoração em primos dos dois números. Para 24 = 2³ × 3 e 36 = 2² × 3², o máximo divisor comum (MDC) é o maior número que divide os dois. Um divisor comum só pode usar primos presentes nas duas listas e não pode usar mais cópias que a menor potência, então MDC = 2² × 3 = 12.",
          "O mínimo múltiplo comum (MMC) é o menor número que 24 e 36 dividem. Ele precisa de primos suficientes para formar cada número, então pegue cada primo na maior potência: MMC = 2³ × 3² = 72. Para dois números, MDC × MMC é igual ao produto dos números, o que dá uma verificação útil: 12 × 72 = 864 = 24 × 36.",
        ],
        keyTerms: ["máximo divisor comum", "mínimo múltiplo comum", "fatoração em primos"],
        question: "Qual é o máximo divisor comum de 24 e 36?",
        choices: [
          c("12", true, "24 = 2³ × 3 e 36 = 2² × 3². Os primos compartilhados nas menores potências dão 2² × 3 = 12."),
          c("6", false, "Seis é um divisor comum, mas não é o maior. Doze também divide os dois números."),
          c("72", false, "72 é o mínimo múltiplo comum, não um divisor comum. É maior que os dois números."),
          c("864", false, "Esse é o produto 24 × 36. Um divisor comum precisa dividir os dois números exatamente e não pode ser maior que o menor deles."),
        ],
        why: "Os primos compartilhados são 2² e 3, e o produto deles é 12.",
        rule: "O máximo divisor comum usa os primos compartilhados nas menores potências, e o mínimo múltiplo comum usa cada primo na maior potência.",
        formula: {
          notation: "24 = 2³ × 3\n36 = 2² × 3²\nMDC = 2² × 3 = 12\nMMC = 2³ × 3² = 72\nverificação: 12 × 72 = 864 = 24 × 36",
          meaning: "Fatores compartilhados pegam a menor potência de cada primo comum. Múltiplos comuns pegam a maior potência de cada primo presente.",
          example: "Para 18 = 2 × 3² e 30 = 2 × 3 × 5, o MDC é 2 × 3 = 6 e o MMC é 2 × 3² × 5 = 90.",
        },
        quickGo: q("Encontre o mínimo múltiplo comum de 12 e 18.", [
          c("36", true, "12 = 2² × 3 e 18 = 2 × 3². Pegando as maiores potências, temos 2² × 3² = 36."),
          c("6", false, "Seis é o máximo divisor comum, não o mínimo múltiplo comum."),
          c("216", false, "Esse é o produto 12 × 18. É um múltiplo comum, mas não é o menor."),
          c("54", false, "54 é múltiplo de 18 mas não de 12, então não é múltiplo comum."),
        ]),
      },
      {
        heading: "O contexto diz se a pergunta é sobre fator ou múltiplo",
        paragraphs: [
          "O enunciado de um problema diz se você deve usar o MDC ou o MMC. Dividir duas quantidades em pacotes ou grupos iguais sem sobra pede um divisor comum; maior ou máximo indica o máximo divisor comum, MDC. Eventos que se repetem em intervalos diferentes e se encontram de novo pedem um múltiplo comum; próximo ou menor indica o mínimo múltiplo comum, MMC.",
          "Sempre confira a resposta com o significado. O MDC precisa dividir os dois números e não pode ser maior que nenhum deles. O MMC precisa ser múltiplo dos dois e pelo menos tão grande quanto os dois. Um divisor comum que não é o maior, ou um múltiplo comum que não é o menor, responde a uma pergunta mais fraca e ainda não está terminado.",
        ],
        keyTerms: ["MDC", "MMC", "divisor comum", "múltiplo comum"],
        question: "Dois sinos tocam juntos às 09:00. Um toca a cada 18 minutos e o outro a cada 24 minutos. Quando eles tocam juntos de novo?",
        choices: [
          c("10:12", true, "O próximo encontro acontece MMC(18, 24) = 72 minutos depois das 09:00, que é 10:12."),
          c("10:00", false, "Isso é 60 minutos depois das 09:00, que não é múltiplo de 18 nem de 24 minutos."),
          c("09:42", false, "Isso é 42 minutos depois das 09:00, que não é múltiplo comum de 18 e 24."),
          c("10:24", false, "Isso é 84 minutos depois das 09:00. O mínimo múltiplo comum é 72 minutos, então eles se encontram antes disso."),
        ],
        why: "Os sinos se encontram de novo depois do mínimo múltiplo comum de 18 e 24, que é 72 minutos.",
        rule: "Pacotes idênticos pedem o MDC, enquanto eventos que se repetem e tornam a coincidir pedem o MMC, e a resposta precisa atender à condição mais forte.",
        formula: {
          notation: "18 = 2 × 3²\n24 = 2³ × 3\nMMC = 2³ × 3² = 72 minutos\n09:00 + 72 min = 10:12",
          meaning: "O horário de encontro precisa ser múltiplo dos dois intervalos. O mínimo múltiplo comum dá o primeiro encontro depois do início.",
          example: "Para 24 réguas e 36 lápis em pacotes iguais, o maior número por pacote é MDC(24, 36) = 12, o que dá 2 pacotes de réguas e 3 pacotes de lápis.",
        },
        quickGo: q("Uma professora tem 40 fichas vermelhas e 60 fichas azuis e monta pacotes iguais usando uma cor por pacote. Qual é o maior número de fichas em cada pacote?", [
          c("20", true, "O maior tamanho de pacote precisa dividir 40 e 60. MDC(40, 60) = 20."),
          c("10", false, "Dez é um divisor comum, mas não é o maior. Vinte também divide os dois números."),
          c("120", false, "120 é o mínimo múltiplo comum. Um tamanho de pacote precisa dividir as duas quantidades, então não pode passar de 40."),
          c("2.400", false, "Esse é o produto 40 × 60. Um divisor comum precisa dividir as duas contagens exatamente e caber em cada pacote."),
        ]),
      },
    ],
    summary: [
      "Você consegue distinguir um fator de um múltiplo?",
      "Você consegue dizer se um número é primo ou composto?",
      "Você consegue montar uma árvore de fatores e escrever o resultado em notação de potência?",
      "Você consegue encontrar o MDC e o MMC a partir das fatorações em primos?",
      "Você consegue usar o enunciado de um problema para escolher entre MDC e MMC?",
    ],
  },
};
