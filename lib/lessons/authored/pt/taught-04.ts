import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const PORTUGUESE_TAUGHT_04: Record<string, TaughtLesson> = {
  decimals: {
    hook:
      "Dois tempos de corrida aparecem como 10.9 segundos e 10.45 segundos. Qual tempo é mais rápido? O número com mais algarismos não é automaticamente o maior nem o menor.",
    why:
      "Um decimal é a mesma fileira de colunas que você já usa, continuada depois das unidades. O ponto decimal marca onde a coluna das unidades termina. Quando você vê isso, comparar decimais passa a ser comparar colunas, multiplicar decimais passa a ser contar casas decimais, e dízimas periódicas podem voltar a ser frações.",
    sections: [
      {
        heading: "O ponto marca onde as unidades terminam",
        paragraphs: [
          "À esquerda do ponto decimal, as colunas contam unidades, dezenas e centenas. À direita, elas contam décimos, centésimos e milésimos. Cada coluna vale um décimo da coluna à sua esquerda. O ponto decimal separa a coluna das unidades da coluna dos décimos.",
          "Por isso 0.27 é dois décimos e sete centésimos, ou 27/100. Um decimal é uma só fileira de colunas, não dois números unidos por um ponto. Para comparar decimais, dê aos dois o mesmo número de casas decimais e compare pela esquerda. Para 0.1 e 0.09, escreva 0.10 e 0.09: a coluna dos décimos mostra 1 contra 0, então 0.1 é maior.",
        ],
        keyTerms: ["ponto decimal", "décimos", "centésimos", "casas decimais"],
        question: "O que o 7 representa em 0.27?",
        choices: [
          c("7 centésimos", true, "O 7 está na segunda coluna depois do ponto decimal, que conta centésimos."),
          c("7 décimos", false, "A coluna dos décimos é a primeira casa depois do ponto e contém o 2."),
          c("7 unidades", false, "A coluna das unidades fica à esquerda do ponto decimal e contém o 0."),
          c("7 dezenas", false, "A coluna das dezenas fica duas casas à esquerda do ponto. Não há algarismo ali."),
        ],
        why: "A posição do algarismo depois do ponto decimal dá seu valor: primeiro décimos, depois centésimos.",
        rule: "As colunas à direita do ponto decimal contam décimos, centésimos e assim por diante, cada uma valendo um décimo da coluna anterior.",
        formula: {
          notation: "0.27 = 2 décimos + 7 centésimos = 27/100\n0.3 = 3/10 = 0.30\n0.1 = 0.10 > 0.09\n0.05 = 5/100",
          meaning: "A coluna do último algarismo define o denominador. Dar aos dois números o mesmo número de casas decimais alinha as colunas para a comparação.",
          example: "Comparando 0.1 com 0.09 como 0.10 e 0.09, a coluna dos décimos tem 1 contra 0, então 0.1 é maior.",
        },
        quickGo: q("Qual é maior, 0.4 ou 0.38?", [
          c("0.4", true, "Escreva 0.4 como 0.40. A coluna dos décimos tem 4 contra 3, então 0.4 é maior."),
          c("0.38", false, "Trinta e oito parece maior que quatro, mas os algarismos estão em colunas diferentes. A coluna dos décimos decide."),
          c("São iguais", false, "0.4 = 0.40, que é dois centésimos maior que 0.38."),
          c("Não dá para comparar", false, "Iguale as casas decimais e depois compare pela esquerda."),
        ]),
      },
      {
        heading: "Um zero no fim não altera o valor",
        paragraphs: [
          "Um zero final no fim de um decimal conta zero de uma coluna e não muda nada. Então 2.7, 2.70 e 2.700 são o mesmo número. Os zeros extras são úteis quando você precisa que dois números mostrem o mesmo número de casas decimais, como antes de somar ou subtrair.",
          "Um zero logo depois do ponto decimal é diferente. Ele é um marcador de posição que mantém uma coluna aberta. Em 0.05, o zero preenche a coluna dos décimos e o 5 conta centésimos, então 0.05 é cinco centésimos. Em 0.5, o 5 conta décimos, o que é dez vezes maior.",
        ],
        keyTerms: ["zero final", "marcador de posição", "casas decimais"],
        question: "Qual número tem o mesmo valor que 2.7?",
        choices: [
          c("2.70", true, "O zero extra está na coluna dos centésimos e conta zero centésimos, então o valor não muda."),
          c("2.07", false, "Aqui o zero está na coluna dos décimos. Ele é um marcador de posição, então o 7 conta centésimos e o valor fica bem menor."),
          c("27.0", false, "Isso move o ponto decimal uma casa para a direita e deixa o número dez vezes maior."),
          c("0.27", false, "Isso é vinte e sete centésimos, bem menor que 2.7."),
        ],
        why: "Um zero no fim de um decimal não acrescenta valor; um zero logo depois do ponto mantém uma coluna vazia aberta.",
        rule: "Um zero no fim de um decimal não muda o valor, enquanto um zero logo depois do ponto decimal mantém uma coluna aberta.",
        formula: {
          notation: "2.7 = 2.70 = 2.700\n0.05 = 5/100\n0.5 = 5/10 = 10 × 0.05\n4.2 = 4.20",
          meaning: "Zeros finais mostram casas vazias e podem ser acrescentados ou retirados livremente. Um zero interno não pode ser retirado, porque ele define o valor do próximo algarismo.",
          example: "Escrever 4.2 como 4.20 alinha a coluna dos centésimos antes de subtrair 1.65, para que as colunas combinem.",
        },
        quickGo: q("Qual é maior, 0.08 ou 0.8?", [
          c("0.8", true, "Escreva como 0.80 e 0.08. A coluna dos décimos tem 8 contra 0, então 0.8 é maior."),
          c("0.08", false, "Oito centésimos é menor que oito décimos. O zero extra não deixa 0.08 maior."),
          c("São iguais", false, "0.8 = 0.80 = 80/100, enquanto 0.08 = 8/100. Eles diferem por um fator de dez."),
          c("Não dá para comparar", false, "Dê duas casas decimais aos dois e compare primeiro a coluna dos décimos."),
        ]),
      },
      {
        heading: "Multiplique os algarismos e depois conte as colunas",
        paragraphs: [
          "Para multiplicar dois decimais, primeiro multiplique os algarismos como se os pontos não existissem. Depois conte o total de casas decimais nos dois fatores. O produto tem esse número de casas decimais. Um décimo vezes um décimo dá um centésimo, então dois décimos vezes três décimos são seis centésimos, 0.06.",
          "Confira o tamanho do produto e também os algarismos. Multiplicar por um número menor que 1 toma uma parte da quantidade, então o produto é menor que o outro fator. Multiplicar por um número maior que 1 deixa o produto maior. Essa conferência de tamanho pega um ponto decimal colocado na coluna errada.",
        ],
        keyTerms: ["casas decimais", "produto", "fator"],
        question: "Quanto é 0.3 × 0.2?",
        choices: [
          c("0.06", true, "3 × 2 = 6. Os dois fatores têm uma casa decimal, então a resposta tem duas: 0.06."),
          c("0.6", false, "Isso tem só uma casa decimal. Décimos vezes décimos dão centésimos, então são necessárias duas casas."),
          c("6", false, "Isso ignora as casas decimais por completo. Os dois fatores são menores que um, então o produto é menor que um."),
          c("0.006", false, "Isso tem três casas decimais. Os fatores têm só duas casas decimais no total."),
        ],
        why: "Multiplique os algarismos e depois some as casas decimais dos dois fatores.",
        rule: "Para multiplicar decimais, multiplique os algarismos e coloque o ponto decimal de modo que o produto tenha o total de casas decimais dos dois fatores.",
        formula: {
          notation: "0.4 × 0.3:\n4 × 3 = 12\n1 + 1 = 2 casas decimais\n0.4 × 0.3 = 0.12\n0.5 × 0.6 = 0.30 = 0.3",
          meaning: "Os algarismos são multiplicados como inteiros. As casas decimais dos fatores se somam para dar as casas decimais do produto.",
          example: "Quatro décimos vezes três décimos é 0.12. É menor que 0.4, como deve ser ao tomar três décimos de uma quantidade.",
        },
        quickGo: q("Quanto é 0.2 × 0.4?", [
          c("0.08", true, "2 × 4 = 8, e há duas casas decimais no total, então a resposta é 0.08."),
          c("0.8", false, "Isso tem só uma casa decimal. Dois fatores com uma casa cada dão duas casas no produto."),
          c("0.008", false, "Isso tem três casas decimais, uma a mais."),
          c("8", false, "Os dois fatores são menores que um, então o produto precisa ser menor que cada um deles."),
        ]),
      },
      {
        heading: "Algumas frações não geram dízima finita",
        paragraphs: [
          "Um decimal que termina é uma dízima finita. Por exemplo, 3/8 = 0.375 termina. Divida 1 por 3 e o resto é 1 em cada passo, então o algarismo 3 se repete para sempre: 1/3 = 0.333... Um decimal que repete um bloco para sempre é uma dízima periódica. Um sexto é 0.1666... e um sétimo é 0.142857142857..., em que o bloco 142857 se repete.",
          "Se uma fração gera dízima finita depende do denominador depois de simplificar. Uma dízima finita pode ser escrita com denominador 10, 100 ou 1000, e esses números são formados só pelos primos 2 e 5. Então uma fração na forma mais simples termina como decimal só quando o denominador não tem nenhum fator primo além de 2 ou 5. O denominador 12 tem um fator 3, então 5/12 é periódica.",
        ],
        keyTerms: ["dízima finita", "dízima periódica", "fator primo", "denominador"],
        question: "Qual fração tem um decimal finito?",
        choices: [
          c("3/8", true, "8 = 2 × 2 × 2 tem só o fator primo 2, então 3/8 termina: é 0.375."),
          c("1/3", false, "O denominador 3 não é formado por 2 e 5. Um terço é 0.333... e repete."),
          c("5/12", false, "12 = 2 × 2 × 3 contém um fator 3, então a divisão nunca chega ao resto zero."),
          c("2/7", false, "O denominador 7 não é 2 nem 5, então o decimal repete o bloco 285714."),
        ],
        why: "Uma fração na forma mais simples termina só se o denominador não tem fatores primos além de 2 e 5.",
        rule: "Uma fração termina como decimal só quando o denominador simplificado não contém fator primo além de 2 e 5; caso contrário, é uma dízima periódica.",
        formula: {
          notation: "3/8 = 0.375  (8 = 2^3)\n5/12 = 0.41666...  (12 = 2^2 × 3)\n1/7 = 0.142857142857...",
          meaning: "Os fatores primos do denominador decidem se o decimal termina. Um fator diferente de 2 ou 5 força os algarismos a se repetir em ciclo.",
          example: "Oito é formado só por 2, então 3/8 termina depois de três casas decimais. Doze tem um fator 3, então 5/12 repete o algarismo 6.",
        },
        quickGo: q("Qual fração tem decimal periódico?", [
          c("2/9", true, "9 = 3 × 3 tem um fator primo diferente de 2 ou 5, então o decimal repete: 0.222..."),
          c("1/4", false, "4 = 2 × 2, então 1/4 termina em 0.25."),
          c("7/20", false, "20 = 2 × 2 × 5, então 7/20 termina em 0.35."),
          c("3/16", false, "16 = 2 × 2 × 2 × 2, então 3/16 termina em 0.1875."),
        ]),
      },
      {
        heading: "Uma dízima periódica pode virar fração",
        paragraphs: [
          "Uma dízima periódica continua sendo um número racional, o que significa que pode ser escrita como um inteiro dividido por outro. Faça x = 0.272727... O bloco que repete tem dois algarismos, então multiplique por 100 para passar o ponto por um bloco: 100x = 27.272727... Subtrair x elimina a parte repetida: 99x = 27, então x = 27/99 = 3/11.",
          "O multiplicador é 10 elevado ao comprimento do bloco que repete. Quando só parte do decimal repete, desloque pelo comprimento do bloco e pela parte que não repete, depois subtraia. Para 0.41666..., 100x − 10x = 90x = 37.5, então a fração tem numerador 375 e denominador 900, que simplifica para 5/12. O mesmo argumento mostra que 0.999... é igual a 1 exatamente.",
        ],
        keyTerms: ["dízima periódica", "racional", "numerador"],
        question: "Quanto é 0.444... como fração na forma mais simples?",
        choices: [
          c("4/9", true, "Faça x = 0.444... Então 10x − x = 9x = 4, logo x = 4/9."),
          c("4/10", false, "4/10 = 0.4 termina depois de um algarismo. Não inclui os 4 sem fim."),
          c("44/100", false, "44/100 = 0.44 também termina. A dízima periódica nunca termina."),
          c("4/99", false, "Isso vem de 99x = 4, que usa 100x. Um bloco de um algarismo é retirado multiplicando por 10, então o denominador é 9."),
        ],
        why: "Multiplicar por 10 alinha a parte que repete, então a subtração a elimina e deixa 9x = 4.",
        rule: "Multiplique uma dízima periódica por 10 elevado ao comprimento do bloco que repete, subtraia o número original e resolva para a fração.",
        formula: {
          notation: "x = 0.272727...\n100x = 27.272727...\n99x = 27\nx = 27/99 = 3/11\n0.999...: 10x − x = 9x = 9, logo x = 1",
          meaning: "As duas cópias têm a mesma parte repetida depois do ponto decimal, então a subtração a elimina. O comprimento do bloco define a potência de dez.",
          example: "Para 0.41666..., 100x − 10x = 90x = 37.5, então x = 375/900 = 5/12. É menor que um e perto de 0.4.",
        },
        quickGo: q("Escreva 0.181818... como fração na forma mais simples.", [
          c("2/11", true, "O bloco 18 tem dois algarismos, então 100x − x = 99x = 18. Assim, x = 18/99 = 2/11."),
          c("18/100", false, "Isso é 0.18 e termina. A dízima periódica precisa do denominador 99."),
          c("9/50", false, "Isso é igual a 18/100 = 0.18, que termina e não é o valor periódico."),
          c("18/999", false, "Isso tem três 9, o que serviria para um bloco de três algarismos. Aqui o bloco tem dois algarismos, então o denominador é 99."),
        ]),
      },
    ],
    summary: [
      "Você consegue ler e comparar colunas decimais dos dois lados do ponto?",
      "Você consegue explicar por que um zero no fim não muda o valor, mas um zero interno muda?",
      "Você consegue multiplicar decimais e conferir o tamanho da resposta?",
      "Você consegue dizer se uma fração termina pelo seu denominador?",
      "Você consegue explicar o que faz um decimal repetir?",
      "Você consegue transformar uma dízima periódica em fração?",
    ],
  },

  percentages: {
    hook:
      "Duas lojas anunciam 15% de desconto. Uma aplica o desconto em um produto de £40 e a outra em um produto de £400. A porcentagem é a mesma, mas a economia não é. Por que a mesma porcentagem pode dar duas quantidades diferentes?",
    why:
      "Uma porcentagem é uma unidade fixa: um centésimo do todo. Essa unidade compartilhada torna as porcentagens comparáveis mesmo quando os todos são diferentes. Converter entre fração, decimal e porcentagem usa o mesmo valor em outra notação. Calcular uma porcentagem de uma quantidade e desfazer uma variação percentual usam um multiplicador.",
    sections: [
      {
        heading: "Uma porcentagem é uma parte contada em centésimos",
        paragraphs: [
          "A expressão por cento significa em cada cem. Uma porcentagem escreve uma parte com denominador 100, então 15% significa quinze centésimos. Ela é igual à fração 15/100 e ao decimal 0.15. O todo é aquilo sobre o que a porcentagem age: uma turma, um preço ou o total de uma prova. A mesma porcentagem de todos diferentes dá quantidades diferentes.",
          "Frações viram porcentagens sendo transformadas para denominador 100 ou multiplicadas por 100. Três quartos são 75 centésimos, então 75%. Uma parte de um grupo não pode passar de 100%, mas uma quantidade pode crescer mais de 100%: um preço que sobe para 120% do valor antigo fica 1.2 vez o preço antigo. Uma porcentagem abaixo de 1 é pequena, não zero; 0.5% de 400 é 2, porque 0.005 × 400 = 2.",
        ],
        keyTerms: ["porcentagem", "por cento", "denominador", "todo"],
        question: "Quanto é 15% como decimal?",
        choices: [
          c("0.15", true, "Quinze por cento são quinze centésimos, e dividir 15 por 100 dá 0.15."),
          c("0.015", false, "Isso divide por 1000. Por cento significa centésimos, então divida por 100."),
          c("1.5", false, "Isso divide por 10. Quinze centésimos é menor que um."),
          c("150", false, "Isso multiplica 15 por 10 em vez de dividir por 100. Quinze por cento é 0.15."),
        ],
        why: "Por cento significa em cada cem, então 15% é 15/100 = 0.15.",
        rule: "Uma porcentagem é uma parte em cada 100, então ela vira uma fração com denominador 100 ou um decimal dividido por 100.",
        formula: {
          notation: "15% = 15/100 = 0.15\n85% = 85/100 = 17/20 = 0.85\n3/4 = 75%\n0.5% = 0.005; 0.005 × 400 = 2",
          meaning: "O denominador 100 é fixo para uma porcentagem. Simplificar 85/100 dividindo por 5 dá 17/20 sem mudar a parte.",
          example: "Oitenta e cinco por cento são oitenta e cinco centésimos, que simplificam para dezessete vinte avos e valem 0.85 como decimal.",
        },
        quickGo: q("Escreva 0.32 como porcentagem.", [
          c("32%", true, "Multiplique 0.32 por 100 para obter 32%. Trinta e dois centésimos são trinta e dois por cento."),
          c("3.2%", false, "Isso multiplicou por 10 em vez de 100. Três vírgula dois por cento é 0.032."),
          c("320%", false, "Isso multiplicou por 1000. Trezentos e vinte por cento é 3.2, não 0.32."),
          c("0.32%", false, "Isso deixa o decimal sem mudança. Um decimal vira porcentagem depois de multiplicar por 100."),
        ]),
      },
      {
        heading: "Uma porcentagem de uma quantidade é uma multiplicação",
        paragraphs: [
          "Para achar uma porcentagem de uma quantidade, transforme a porcentagem em decimal e multiplique. Quinze por cento de quarenta é 0.15 × 40 = 6. O multiplicador 0.15 é quinze centésimos, então o cálculo toma essa parte da quantidade. Uma parte de dez por cento é um décimo, o que dá uma estimativa rápida antes ou depois da conta.",
          "As porcentagens também podem ser separadas em partes fáceis. Para 15% de 40, ache 10% = 4 e 5% = 2, depois some 4 + 2 = 6. A separação funciona porque 15% é 10% mais 5%. Ao comparar porcentagens de todos diferentes, converta cada uma em quantidade usando a própria base; uma porcentagem menor de um todo maior pode valer mais.",
        ],
        keyTerms: ["porcentagem", "decimal", "multiplicador"],
        question: "Quanto é 15% de 40?",
        choices: [
          c("6", true, "0.15 × 40 = 6. Também 10% de 40 é 4 e 5% é 2, o que dá 4 + 2 = 6."),
          c("60", false, "Isso é dez vezes maior, como se 15% fosse 1.5. Quinze centésimos de 40 é 6."),
          c("0.6", false, "Isso dividiu por 100 em vez de multiplicar por 0.15. Confira pela separação: 4 + 2 = 6."),
          c("4", false, "Isso é só 10% de 40. Os 5% restantes acrescentam mais 2, o que dá 6."),
        ],
        why: "Quinze centésimos de 40 é 0.15 × 40 = 6, e a conferência pela separação 4 + 2 também dá 6.",
        rule: "Uma porcentagem de uma quantidade é encontrada multiplicando a quantidade pela porcentagem escrita como decimal.",
        formula: {
          notation: "15% de 40 = 0.15 × 40 = 6\n10% de 40 = 4; 5% de 40 = 2\n4 + 2 = 6\n30% de 80 = 3 × 8 = 24",
          meaning: "O multiplicador decimal faz a parte em um passo. Separar a porcentagem em 10% e 5% dá uma conferência sem calculadora.",
          example: "Para 30% de 80, dez por cento é 8 e três dessas partes dão 24. O multiplicador decimal 0.3 × 80 dá os mesmos 24.",
        },
        quickGo: q("Quanto é 35% de 60?", [
          c("21", true, "10% de 60 é 6, 30% é 18 e 5% é 3, então 18 + 3 = 21. Também 0.35 × 60 = 21."),
          c("24", false, "Isso é 40% de 60. Trinta e cinco por cento precisa de 18 + 3 = 21."),
          c("19", false, "Confira a separação: 30% é 18 e 5% é 3, então o total é 21, não 19."),
          c("3.5", false, "Isso move o ponto decimal errado. Sessenta vezes 0.35 é 21."),
        ]),
      },
      {
        heading: "Uma variação é um multiplicador, então desfaça dividindo",
        paragraphs: [
          "Um aumento de 20% multiplica por 1.2. Uma queda de 20% multiplica por 0.8. Em variações sucessivas, os multiplicadores se multiplicam, então um aumento de 20% seguido de uma queda de 20% dá 1.2 × 0.8 = 0.96. A quantidade final é 96% do início, não igual ao início, porque a segunda porcentagem age sobre a nova quantidade.",
          "Uma questão de porcentagem inversa trabalha ao contrário. Se um casaco custa £48 depois de um desconto de 20%, os £48 são 80% do preço original, então original × 0.8 = 48 e original = 48 ÷ 0.8 = 60. Somar 20% a £48 dá £57.60, o que está errado porque o desconto saiu do original, não do preço promocional.",
        ],
        keyTerms: ["multiplicador", "porcentagem inversa", "variações sucessivas"],
        question: "Um preço sobe 20% e depois cai 20%. Qual é o preço final em relação ao início?",
        choices: [
          c("96% do início", true, "Os multiplicadores são 1.2 e 0.8, e 1.2 × 0.8 = 0.96, então o preço final é 96% do início."),
          c("Igual ao início", false, "As variações não se anulam porque a queda é tirada do preço aumentado. Os multiplicadores dão 0.96, não 1."),
          c("104% do início", false, "Isso soma as variações de 20% e 20%. Variações sucessivas se multiplicam: 1.2 × 0.8 = 0.96."),
          c("40% do início", false, "Isso subtrai 80% de 100% como se as variações se somassem. Multiplique os multiplicadores."),
        ],
        why: "Os dois multiplicadores sucessivos são 1.2 e 0.8, e o produto deles é 0.96.",
        rule: "Uma variação percentual é um multiplicador, variações sucessivas se multiplicam, e desfazer uma variação é dividir pelo seu multiplicador.",
        formula: {
          notation: "aumento de 20%: × 1.20\nqueda de 20%: × 0.80\n1.20 × 0.80 = 0.96 → 96% do início\n40 → 48 → 38.40\ninverso: original = 48 ÷ 0.8 = 60",
          meaning: "Cada variação percentual é aplicada à quantidade daquele momento, então os multiplicadores se multiplicam. Dividir pelo multiplicador desfaz uma variação.",
          example: "£40 sobe 20% até £48, depois cai 20% até £38.40. Para desfazer um desconto de 20% a partir de £48, divida por 0.8 para obter £60.",
        },
        quickGo: q("Depois de um desconto de 20%, um casaco custa £64. Qual era o preço original?", [
          c("£80", true, "£64 é 80% do original. Divida 64 por 0.8 para obter 80, e confira 80 × 0.8 = 64."),
          c("£76.80", false, "Isso soma 20% de £64 a £64. O desconto saiu do original, então divida por 0.8."),
          c("£84", false, "Isso soma £20 em vez de desfazer a porcentagem. O multiplicador precisa ser dividido."),
          c("£51.20", false, "Isso multiplica £64 por 0.8 em vez de dividir. O preço promocional já é 80% do original."),
        ]),
      },
    ],
    summary: [
      "Você consegue explicar de que uma porcentagem é uma parte?",
      "Você consegue transformar uma porcentagem em decimal ou multiplicador?",
      "Você consegue calcular uma porcentagem de uma quantidade usando um multiplicador e uma conferência por separação?",
      "Você consegue combinar variações percentuais e desfazer uma variação percentual?",
    ],
  },
};
