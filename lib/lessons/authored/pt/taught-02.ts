import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const PORTUGUESE_TAUGHT_02: Record<string, TaughtLesson> = {
  negatives: {
    hook:
      "Um estacionamento subterrâneo numera os andares menos um, menos dois e menos três. Menos dois não significa tirar dois carros. É um andar, dois níveis abaixo da rua. Um número negativo é uma posição, não uma ordem de subtração.",
    why:
      "Temperaturas abaixo de zero, dívidas, profundidades e pontos abaixo de um eixo usam números negativos. O sinal mostra de que lado de zero o valor está. Os algarismos mostram a que distância de zero ele fica. Ordenar, somar, subtrair e multiplicar negativos decorre dessa imagem na reta numérica, e as frações seguem as mesmas regras.",
    sections: [
      {
        heading: "Abaixo de zero ainda é uma posição",
        paragraphs: [
          "Um número negativo é uma posição na reta numérica, à esquerda de zero. O sinal diz de que lado de zero o número está, e os algarismos dizem a que distância de zero ele fica. Menos sete e sete positivo estão a sete passos de zero, em lados opostos. Menos dois está a dois passos à esquerda de zero.",
          "Ordenar negativos surpreende quem compara algarismos. Sete é maior que dois, mas menos sete fica mais à esquerda que menos dois, então menos sete é menor. Leia a reta numérica da esquerda para a direita para ir do menor ao maior. Uma temperatura de menos sete graus é mais fria que menos dois graus, o que confirma a comparação.",
        ],
        keyTerms: ["número negativo", "reta numérica", "posição"],
        question: "Qual número é menor, −7 ou −2?",
        choices: [
          c("−7", true, "−7 está mais à esquerda na reta numérica, então é o número menor."),
          c("−2", false, "−2 está mais perto de zero e à direita de −7, então é o maior dos dois."),
          c("São iguais", false, "Os dois são negativos, mas ocupam posições diferentes. −7 está cinco passos mais à esquerda."),
          c("Não é possível decidir", false, "Coloque os dois na reta numérica: mais à esquerda é menor, então −7 é menor."),
        ],
        why: "Em uma reta numérica, os valores mais à esquerda são menores, e −7 está à esquerda de −2.",
        rule: "Um número negativo é uma posição à esquerda de zero, e o valor mais à esquerda na reta numérica é menor.",
        formula: {
          notation:
            "−7 < −2 < 0 < 2\n−7 está a 7 passos à esquerda de 0\n−2 está a 2 passos à esquerda de 0\nandares: −3 < −2 < −1 < 0",
          meaning:
            "O sinal dá o lado de zero e os algarismos dão a distância até zero. Ler da esquerda para a direita ordena os valores do menor ao maior.",
          example:
            "Um andar com rótulo −3 fica abaixo de um andar com rótulo −1. Uma temperatura de −5 °C é mais fria que −2 °C porque −5 está mais à esquerda.",
        },
        quickGo: q("Ordene −4, 3, −9 e 0 do menor para o maior.", [
          c("−9, −4, 0, 3", true, "Leia da esquerda para a direita na reta numérica: −9 está mais à esquerda, depois −4, depois 0 e depois 3."),
          c("−4, −9, 0, 3", false, "−9 está mais à esquerda que −4, então −9 deve vir primeiro."),
          c("0, 3, −4, −9", false, "Isso começa pelos valores não negativos. Os valores negativos ficam à esquerda de zero e são menores."),
          c("3, 0, −4, −9", false, "Isso vai do maior para o menor, o oposto do que foi pedido."),
        ]),
      },
      {
        heading: "Somar move para a direita, subtrair move para a esquerda",
        paragraphs: [
          "Somar um número positivo move para a direita na reta numérica, e somar um número negativo move para a esquerda. Subtrair um número positivo move para a esquerda. Subtrair um número negativo desfaz um movimento para a esquerda, então move para a direita. A operação nomeia o movimento, e o sinal nomeia a direção.",
          "Por isso 5 − (−3) = 8. Comece em 5 e retire um movimento de três para a esquerda, o que leva três passos para a direita. Escreva a subtração de um negativo como a soma do seu tamanho positivo: 5 + 3 = 8. Confira voltando com 8 + (−3) = 5.",
        ],
        keyTerms: ["reta numérica", "direção", "subtrair"],
        question: "Quanto é 5 − (−3)?",
        choices: [
          c("8", true, "Subtrair −3 move três passos para a direita a partir de 5, então a resposta é 8."),
          c("2", false, "Isso subtrai o tamanho 3 em vez de inverter a direção. Subtrair um negativo move para a direita."),
          c("−8", false, "Isso move para a esquerda a partir de 5 e dá o sinal errado. Retirar um movimento para a esquerda envia para a direita."),
          c("−2", false, "Isso subtrai o tamanho e inverte na direção errada. Comece em 5 e ande 3 para a direita."),
        ],
        why: "Subtrair um negativo é somar o seu tamanho positivo, então 5 − (−3) = 5 + 3 = 8.",
        rule: "Na reta numérica, somar move para a direita, subtrair move para a esquerda, e subtrair um negativo move para a direita.",
        formula: {
          notation:
            "5 − (−3) = 5 + 3 = 8\nconferência: 8 + (−3) = 5\n3 − (−6) = 3 + 6 = 9\n−4 + 7 = 3",
          meaning:
            "Retirar um movimento para a esquerda o transforma em movimento para a direita. Reescrever o sinal duplo como soma esclarece a direção.",
          example:
            "Começar em 5 e desfazer um movimento de 3 para a esquerda deixa em 8. Somar o negativo de volta dá 8 + (−3) = 5, de volta ao início.",
        },
        quickGo: q("Calcule 3 − 8.", [
          c("−5", true, "Comece em 3 e ande 8 lugares para a esquerda. O movimento passa por zero e termina em −5."),
          c("5", false, "Isso subtrai o número menor do maior. Comece em 3 e ande para a esquerda, então a resposta é negativa."),
          c("−11", false, "Isso soma os tamanhos e mantém um sinal negativo. A subtração move para a esquerda a partir de 3, cinco lugares até −5."),
          c("11", false, "Isso soma 3 e 8. A subtração move para a esquerda a partir de 3 e dá −5."),
        ]),
      },
      {
        heading: "Dois negativos dão um positivo",
        paragraphs: [
          "Cada fator negativo muda o sinal de um produto. Uma mudança torna o produto negativo, e duas mudanças se cancelam e o tornam positivo. Assim, (−2) × (−3) = 6. A divisão segue a mesma regra, porque a divisão pergunta qual número multiplicado pelo divisor dá o resultado. Um positivo dividido por um negativo é negativo, e um negativo dividido por um negativo é positivo.",
          "Um padrão mostra por que a regra de sinais é obrigatória. Mantenha o segundo fator em −3 e diminua o primeiro de um em um: 3 × (−3) = −9, 2 × (−3) = −6, 1 × (−3) = −3, 0 × (−3) = 0. O produto sobe 3 em cada passo. Continuando, obtemos (−1) × (−3) = 3 e (−2) × (−3) = 6.",
        ],
        keyTerms: ["fator", "produto", "negativo"],
        question: "Quanto é (−2) × (−3)?",
        choices: [
          c("6", true, "Os dois fatores são negativos. Duas mudanças de sinal dão um produto positivo, e 2 × 3 = 6."),
          c("−6", false, "Um fator negativo daria −6. Com dois fatores negativos os sinais se cancelam."),
          c("−5", false, "Isso subtrai os tamanhos. A multiplicação usa os tamanhos 2 e 3, que multiplicados dão 6, e dois negativos dão positivo."),
          c("1", false, "Isso soma os números em vez de multiplicá-los. O produto é 2 × 3 com sinal positivo."),
        ],
        why: "Dois fatores negativos mudam o sinal duas vezes, voltam ao positivo, e os tamanhos se multiplicam para dar seis.",
        rule: "Cada fator negativo muda o sinal, então dois fatores negativos dão um produto ou quociente positivo.",
        formula: {
          notation:
            "3 × (−3) = −9\n2 × (−3) = −6\n1 × (−3) = −3\n0 × (−3) = 0\n(−1) × (−3) = 3\n(−2) × (−3) = 6",
          meaning:
            "Manter um fator fixo e diminuir o outro de um em um faz o produto subir o tamanho do fator fixo. O padrão obriga que negativo por negativo seja positivo.",
          example:
            "Dois fatores negativos dão um produto positivo: (−2) × (−3) = 6. Com um fator negativo, (−5) × 3 = −15.",
        },
        quickGo: q("Calcule (−4) × 5.", [
          c("−20", true, "Há um fator negativo, então o produto é negativo. Quatro por cinco é 20, o que dá −20."),
          c("20", false, "Isso ignora o sinal negativo. Um fator negativo torna o produto negativo."),
          c("−9", false, "Isso soma os tamanhos com sinal negativo. A multiplicação multiplica 4 por 5, não soma 4 e 5."),
          c("9", false, "Isso soma 4 e 5. A operação é uma multiplicação, e um fator é negativo."),
        ]),
      },
      {
        heading: "Uma fração também pode ficar abaixo de zero",
        paragraphs: [
          "Uma fração negativa fica à esquerda de zero na mesma reta numérica. Menos três quartos e menos dois terços são ambos negativos, então reescreva-os com um denominador comum para comparar: −3/4 = −9/12 e −2/3 = −8/12. Como −9/12 está mais à esquerda, −3/4 é menor.",
          "As quatro operações usam as mesmas regras de sinais que os inteiros. Some ou subtraia frações só depois de encontrar um denominador comum. Decida o sinal de uma multiplicação ou divisão antes de trabalhar com os tamanhos, e divida por uma fração multiplicando pelo seu inverso. Em (−2/3) × (−1/2), os dois negativos dão um produto positivo, e o numerador e o denominador se multiplicam para dar 1/3.",
        ],
        keyTerms: ["denominador comum", "inverso", "numerador"],
        question: "Qual é menor, −3/4 ou −2/3?",
        choices: [
          c("−3/4", true, "Em doze avos, −3/4 = −9/12 e −2/3 = −8/12. −9/12 está mais à esquerda, então −3/4 é menor."),
          c("−2/3", false, "−2/3 está mais perto de zero que −3/4. No lado negativo, estar mais perto de zero significa ser maior."),
          c("São iguais", false, "Seus tamanhos diferem: 3/4 = 9/12 é maior que 8/12 = 2/3, e os dois são negativos."),
          c("Não é possível decidir", false, "Use um denominador comum de 12: −9/12 é menor que −8/12."),
        ],
        why: "Com um denominador comum, −9/12 está mais à esquerda que −8/12, então −3/4 é menor.",
        rule: "As frações negativas seguem a mesma ordem na reta numérica e as mesmas regras de sinais que os inteiros; encontre um denominador comum antes de comparar ou somar.",
        formula: {
          notation:
            "−3/4 = −9/12, −2/3 = −8/12\n−9/12 < −8/12, então −3/4 < −2/3\n−2/3 + 1/4 = −8/12 + 3/12 = −5/12\n−3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8",
          meaning:
            "Um denominador comum iguala os tamanhos das partes. Para multiplicar e dividir, decida o sinal primeiro e depois trabalhe com os tamanhos e o inverso.",
          example:
            "−3/4 dividido por 2/5 tem valor negativo, então a resposta é negativa. Multiplicar pelo inverso 5/2 dá 15/8, então a resposta é −15/8.",
        },
        quickGo: q("Calcule −1/2 + 3/4.", [
          c("1/4", true, "Reescreva −1/2 como −2/4. Então −2/4 + 3/4 = 1/4."),
          c("−1/4", false, "Revise os sinais: −2 + 3 = 1, então a soma é positiva, não negativa."),
          c("1/2", false, "Isso muda −1/2 para −1/4 antes de somar, o que altera seu valor. Use −2/4."),
          c("5/4", false, "Isso soma os tamanhos em vez dos numeradores com sinal. Os numeradores são −2 e 3, que somam 1."),
        ]),
      },
    ],
    summary: [
      "Você consegue ordenar números negativos em uma reta numérica?",
      "Você consegue somar um número positivo e um negativo cruzando zero?",
      "Você consegue subtrair um negativo e explicar por que isso move para a direita?",
      "Você consegue aplicar as regras de sinais a produtos?",
      "Você consegue aplicar as regras de sinais a quocientes?",
      "Você consegue comparar e calcular com frações negativas?",
    ],
  },

  fractions: {
    hook:
      "Dois amigos pedem uma pizza do mesmo tamanho. Um corta a sua em quatro fatias iguais e come uma. O outro corta a sua em oito fatias iguais e come uma. Os dois comeram uma fatia. Eles comeram a mesma quantidade de pizza?",
    why:
      "Uma fração reúne dois trabalhos diferentes em dois números. O número de baixo fixa o tamanho de cada parte. O número de cima conta quantas partes você tem. Trocar esses trabalhos causa a maioria dos erros com frações. Ver as frações como pontos em uma reta numérica também as liga a decimais e porcentagens.",
    sections: [
      {
        heading: "Uma fração conta partes de um mesmo tamanho",
        paragraphs: [
          "Uma fração é escrita como dois números inteiros com uma linha entre eles. O denominador é o número de baixo. Ele diz em quantas partes iguais um inteiro foi cortado. O numerador é o número de cima. Ele conta quantas dessas partes você toma. Em 3/8, o inteiro é cortado em oito partes iguais e você toma três delas.",
          "Uma fração unitária tem numerador 1, como 1/5 ou 1/8. O denominador fixa o tamanho de uma parte, então um denominador maior torna cada parte menor. Cortar um bolo em cinco partes dá partes maiores que cortá-lo em oito. Cada parte é menor quando o mesmo inteiro é repartido em mais partes.",
        ],
        keyTerms: ["numerador", "denominador", "fração unitária"],
        question: "Uma pizza é cortada em 8 fatias iguais e você come 3. Que fração da pizza você comeu?",
        choices: [
          c("3/8", true, "O denominador 8 conta as fatias iguais do inteiro, e o numerador 3 conta as fatias que você comeu."),
          c("8/3", false, "Isso inverte os trabalhos. Oito é o número de fatias iguais do inteiro, não o número que você comeu."),
          c("3/5", false, "O número de baixo deve contar as 8 fatias iguais, não as 5 fatias que sobraram."),
          c("5/8", false, "Isso conta as 5 fatias que você não comeu. O numerador deve contar as 3 fatias que você comeu."),
        ],
        why: "O denominador conta todas as fatias iguais do inteiro e o numerador conta as fatias tomadas.",
        rule: "Uma fração nomeia uma conta de partes iguais: o denominador fixa o tamanho da parte e o numerador conta as partes.",
        formula: {
          notation:
            "3/8: numerador 3, denominador 8\n1/8 é uma fração unitária\n1/5 > 1/8",
          meaning:
            "O inteiro é cortado em 8 oitavos iguais e são tomados 3. Um quinto é maior que um oitavo porque quintos são partes maiores.",
          example:
            "1/5 é uma parte de um inteiro cortado em 5 partes. 1/8 é uma parte do mesmo inteiro cortado em 8 partes, então 1/5 é maior.",
        },
        quickGo: q("Qual é maior: um quarto ou um sexto?", [
          c("Um quarto", true, "Quartos são partes maiores que sextos porque o mesmo inteiro é cortado em menos partes."),
          c("Um sexto", false, "O denominador 6 é maior, então cada sexto é menor que um quarto. Um denominador maior torna as partes menores."),
          c("São iguais", false, "Um quarto é 3/12 e um sexto é 2/12, então não são iguais."),
          c("Não é possível decidir", false, "Os dois são frações unitárias, então comparar os denominadores decide: 4 < 6 significa que os quartos são maiores."),
        ]),
      },
      {
        heading: "Uma quantidade, muitos nomes",
        paragraphs: [
          "Multiplicar o numerador e o denominador pelo mesmo número diferente de zero forma uma fração equivalente. As partes ficam menores e há mais delas, então a quantidade total continua igual. Multiplicar 2/3 em cima e embaixo por 5 dá 10/15. Você renomeou as partes sem mudar o valor.",
          "Para comparar frações com denominadores diferentes, reescreva-as com um denominador comum. Terços e quartos viram doze avos: 2/3 = 8/12 e 3/4 = 9/12, então 3/4 é maior. Para simplificar uma fração, divida em cima e embaixo por um fator comum até não restar nenhum fator maior que 1. Dividir 12/18 por 6 dá 2/3.",
        ],
        keyTerms: ["fração equivalente", "denominador comum", "simplificar", "fator comum"],
        question: "Que fração é equivalente a 2/3?",
        choices: [
          c("4/6", true, "Multiplicar o numerador 2 e o denominador 3 por 2 dá 4/6, que é a mesma quantidade."),
          c("4/5", false, "O numerador dobrou, mas o denominador aumentou 2 em vez de dobrar."),
          c("2/6", false, "Só o denominador foi multiplicado por 2, então essa fração é metade de 2/3."),
          c("3/4", false, "3/4 é maior que 2/3. Não é igual: 2/3 = 8/12 e 3/4 = 9/12."),
        ],
        why: "Multiplicar em cima e embaixo pelo mesmo número mantém a fração equivalente.",
        rule: "Multiplicar ou dividir o numerador e o denominador pelo mesmo número diferente de zero renomeia uma fração sem mudar seu valor.",
        formula: {
          notation:
            "2/3 = (2 × 5)/(3 × 5) = 10/15\n3/4 = 9/12 e 2/3 = 8/12\nentão 3/4 > 2/3\n12/18 = (12 ÷ 6)/(18 ÷ 6) = 2/3",
          meaning:
            "A primeira linha forma uma fração equivalente. As linhas do meio usam um denominador comum de 12 para comparar. A última linha simplifica por um fator comum de 6.",
          example:
            "Partes iguais tornam as contas comparáveis. Nove doze avos é um doze avos mais que oito doze avos, então três quartos é maior que dois terços.",
        },
        quickGo: q("Qual é maior, 3/5 ou 5/8?", [
          c("5/8", true, "Em quarenta avos, 3/5 = 24/40 e 5/8 = 25/40. Vinte e cinco quarenta avos é maior."),
          c("3/5", false, "Isso só parece maior porque o denominador 5 é menor. Em quarenta avos é 24/40 contra 25/40."),
          c("São iguais", false, "As frações diferem em 1/40: 5/8 = 25/40 e 3/5 = 24/40."),
          c("Nenhuma pode ser comparada", false, "Duas frações quaisquer podem ser comparadas depois de reescritas com um denominador comum."),
        ]),
      },
      {
        heading: "Uma fração é um número na reta",
        paragraphs: [
          "Cada fração ocupa um ponto na reta numérica. O ponto 3/4 fica entre 0 e 1, mais perto de 1. Uma fração com numerador maior que o denominador é uma fração imprópria. Sete quartos é imprópria e fica além de 1. Escrevê-la como um inteiro e três quartos dá um número misto.",
          "Para comparar uma fração com um meio, dobre o numerador e compare o resultado com o denominador. Para 3/8, dobrar 3 dá 6, que é menor que 8, então 3/8 fica abaixo de um meio. Isso funciona quando o denominador é positivo e dá uma verificação rápida antes de converter frações para comparar.",
        ],
        keyTerms: ["fração imprópria", "número misto", "reta numérica"],
        question: "Que número misto é igual a 7/4?",
        choices: [
          c("1 3/4", true, "7/4 é 4/4 e 3/4, então é um inteiro e três quartos."),
          c("3 1/4", false, "Isso seria 13/4. Inverte o inteiro e a parte fracionária."),
          c("7 1/4", false, "Isso seria 29/4. Sete é o numerador da fração imprópria, não o número de inteiros."),
          c("4 3/4", false, "Isso seria 19/4. Quatro é o denominador, que diz que cada parte é um quarto."),
        ],
        why: "Sete quartos se agrupam em um grupo de quatro quartos e três quartos que sobram.",
        rule: "Uma fração imprópria e um número misto nomeiam o mesmo ponto da reta numérica, e uma fração fica abaixo de um meio quando o dobro do seu numerador é menor que o denominador.",
        formula: {
          notation:
            "7/4 = 4/4 + 3/4 = 1 3/4\n3/8: 2 × 3 = 6 < 8, então 3/8 < 1/2\n5/8: 2 × 5 = 10 > 8, então 5/8 > 1/2",
          meaning:
            "Agrupar quartos converte a fração imprópria em um número misto. Dobrar o numerador dá uma comparação rápida com um meio.",
          example:
            "Sete quartos é um inteiro completo de quatro quartos mais três quartos, um inteiro e três quartos na reta numérica.",
        },
        quickGo: q("5/12 é maior ou menor que um meio?", [
          c("Menor que um meio", true, "Dobre o numerador: 2 × 5 = 10, que é menor que 12, então 5/12 fica abaixo de um meio."),
          c("Maior que um meio", false, "Isso exigiria que o dobro de 5 fosse maior que 12. Dez é menor que doze."),
          c("Igual a um meio", false, "Um meio de 12 é 6, e 5/12 é um doze avos menor que 6/12."),
          c("Não é possível comparar com um meio", false, "Dobrar o numerador compara qualquer fração positiva com um meio diretamente."),
        ]),
      },
      {
        heading: "Decimais e porcentagens nomeiam o mesmo número",
        paragraphs: [
          "Uma fração, um decimal e uma porcentagem são três notações para um mesmo valor. Três quartos, 0,75 e 75% ficam no mesmo ponto. A vírgula decimal separa a coluna das unidades da coluna dos décimos. Converter uma fração em decimal divide o numerador pelo denominador.",
          "Uma porcentagem é uma parte de cada 100, então converter um decimal em porcentagem multiplica por 100. Mudar a notação nunca muda a quantidade. Ver o mesmo valor nas três formas facilita as questões de porcentagem, porque o decimal costuma ser a forma mais rápida de calcular.",
        ],
        keyTerms: ["decimal", "porcentagem", "vírgula decimal"],
        question: "Que par mostra o mesmo valor que 3/4?",
        choices: [
          c("0,75 e 75%", true, "Três dividido por quatro é 0,75, e multiplicar 0,75 por 100 dá 75%."),
          c("0,34 e 34%", false, "Isso trata os algarismos 3 e 4 como um decimal. Divida 3 por 4 para obter 0,75."),
          c("0,75 e 34%", false, "0,75 está correto, mas 0,75 em porcentagem é 75%, não 34%."),
          c("7,5 e 75%", false, "A vírgula está um lugar à direita demais. Três quartos é menos que um."),
        ],
        why: "Divida o numerador pelo denominador para o decimal e depois multiplique por 100 para a porcentagem.",
        rule: "Uma fração, um decimal e uma porcentagem podem nomear o mesmo número: divida para o decimal e multiplique por 100 para a porcentagem.",
        formula: {
          notation:
            "3/4 = 3 ÷ 4 = 0,75\n0,75 × 100 = 75%\n1/5 = 0,20 = 20%",
          meaning:
            "Dividir o numerador pelo denominador dá o decimal. Uma porcentagem é esse decimal multiplicado por 100.",
          example:
            "Três quartos é zero vírgula setenta e cinco. Multiplique por 100 e é setenta e cinco por cento. O valor não mudou.",
        },
        quickGo: q("Escreva 0,6 como porcentagem.", [
          c("60%", true, "Multiplique 0,6 por 100 para obter 60%. Uma porcentagem conta centésimos, então 0,6 são sessenta centésimos."),
          c("6%", false, "Isso multiplicou por 10 em vez de 100. Seis por cento é 0,06, dez vezes menor."),
          c("0,6%", false, "Isso é 0,006 como decimal. Passar de decimal para porcentagem multiplica por 100."),
          c("600%", false, "Isso multiplicou por 1000. Seiscentos por cento é 6, não 0,6."),
        ]),
      },
    ],
    summary: [
      "Você consegue nomear o numerador e o denominador e dizer o que cada um conta?",
      "Você consegue formar uma fração equivalente e comparar duas frações com um denominador comum?",
      "Você consegue passar de uma fração imprópria para um número misto e para um ponto da reta numérica?",
      "Você consegue escrever um mesmo valor como fração, decimal e porcentagem?",
    ],
  },
};
