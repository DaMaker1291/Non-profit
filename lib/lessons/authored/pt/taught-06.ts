import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const PORTUGUESE_TAUGHT_06: Record<string, TaughtLesson> = {
  "algebra-expressions": {
    hook:
      "Uma escola guarda marcadores de lousa em caixas iguais. Cada caixa tem o mesmo número desconhecido de marcadores. Uma prateleira com três caixas e quatro marcadores soltos tem 3x + 4 marcadores. A expressão é uma descrição curta de uma quantidade, não um código para decorar.",
    why:
      "A álgebra começa quando um número ainda não é conhecido, mas precisa ser contado e combinado. Uma letra nomeia esse número, e um coeficiente conta quantas cópias dele você tem. Dessa ideia vêm reunir termos semelhantes, desenvolver parênteses e substituir valores para conferir que uma expressão continua significando a mesma coisa.",
    sections: [
      {
        heading: "Uma letra é um número com nome",
        paragraphs: [
          "Em 5x, o 5 é o coeficiente e x é a incógnita. A expressão significa cinco cópias de x somadas. Se x é 4, o valor é 5 × 4 = 20. Não significa cinco seguido de quatro nem cinco mais quatro. O coeficiente diz quantas cópias da letra existem.",
          "Uma letra pode ser uma variável, que é um número que muda de caso para caso. Também pode ser uma incógnita, que é um valor à espera de ser descoberto. Se um caderno custa £3, o custo de n cadernos é 3n, em que n é uma variável. Com três caixas e quatro marcadores soltos e 22 marcadores no total, x é uma incógnita. Coloque um valor na expressão e ela vira um número.",
        ],
        keyTerms: ["coeficiente", "variável", "incógnita", "expressão"],
        question: "Se x = 4, qual é o valor de 5x?",
        choices: [
          c("20", true, "5x significa 5 × x, então substituir x por 4 dá 5 × 4 = 20."),
          c("9", false, "Nove vem de somar 5 + 4. O coeficiente 5 significa cinco cópias multiplicadas, não somadas."),
          c("54", false, "Isso escreve o algarismo 5 ao lado de 4. Em 5x o 5 multiplica x."),
          c("1", false, "Isso subtrai 4 de 5. A multiplicação dá 20."),
        ],
        why: "O coeficiente 5 conta cinco cópias de x, então 5x é 5 × 4 quando x = 4.",
        rule: "Um coeficiente conta cópias de uma incógnita, então 5x significa 5 multiplicado por x.",
        formula: {
          notation:
            "5x significa 5 × x\nx = 4 → 5 × 4 = 20\n3x + 4: três caixas e quatro marcadores soltos\nn cadernos a £3 cada: 3n",
          meaning:
            "O coeficiente diz quantas cópias da letra existem. Um termo constante conta uma quantidade separada que não tem letra.",
          example:
            "Se um caderno custa £3 e você compra n cadernos, o custo é 3n. Quando n = 5, o custo é 3 × 5 = £15.",
        },
        quickGo: q("Se y = 6, quanto vale 3y + 5?", [
          c("23", true, "3y significa 3 × 6 = 18, depois some 5 para obter 23."),
          c("18", false, "Isso calcula 3y mas esquece de somar o 5."),
          c("14", false, "Isso soma 3 + 6 + 5. O 3 multiplica y em vez de ser somado."),
          c("9", false, "Isso soma 3 + 6 e esquece tanto a multiplicação quanto o 5."),
        ]),
      },
      {
        heading: "Só termos semelhantes podem ser reunidos",
        paragraphs: [
          "Os termos são as partes de uma expressão separadas por adição e subtração. Em 7x + 4 − 3x + 9 há quatro termos: dois termos com x e duas constantes. Termos semelhantes têm exatamente a mesma parte literal, então 7x e −3x são termos semelhantes e 4 e 9 são termos semelhantes. Reúna-os para simplificar: 7x − 3x = 4x e 4 + 9 = 13, dando 4x + 13.",
          "Termos com letras diferentes não podem ser juntados. A expressão 3x + 2y conta três de uma coisa e dois de outra, então fica como está; escrever 5xy inventa um produto que nunca existiu. Do mesmo modo, 3x e 2x² ficam separados porque x e x² são quantidades diferentes. Substituir números na expressão original e na simplificação proposta mostra o erro na hora.",
        ],
        keyTerms: ["termo", "termos semelhantes", "simplificar", "constante"],
        question: "Simplifique 7x + 4 − 3x + 9.",
        choices: [
          c("4x + 13", true, "Reúna os termos com x: 7x − 3x = 4x. Reúna as constantes: 4 + 9 = 13."),
          c("4x + 9", false, "Isso subtrai os termos com x mas esquece a constante 4."),
          c("10x + 13", false, "Isso soma 7x + 3x em vez de subtrair 3x. O sinal pertence ao termo, então 7x − 3x = 4x."),
          c("13x", false, "Isso junta as constantes com os termos com x. Constantes ficam separadas das cópias de x."),
        ],
        why: "Os termos com x se reúnem em 4x e as constantes se reúnem em 13, e ficam separados.",
        rule: "Só termos semelhantes com a mesma parte literal podem ser reunidos, e as constantes formam uma família própria.",
        formula: {
          notation:
            "7x + 4 − 3x + 9\n= (7x − 3x) + (4 + 9)\n= 4x + 13\n5x + 8 − 2x + 3 = 3x + 11",
          meaning:
            "Agrupe os termos com a mesma parte literal e agrupe as constantes. Some ou subtraia os coeficientes, mantendo a parte literal igual.",
          example:
            "Para 5x + 8 − 2x + 3, os termos com x dão 5x − 2x = 3x e as constantes dão 8 + 3 = 11, então o resultado é 3x + 11.",
        },
        quickGo: q("Simplifique 9a + 5 − 4a + 2.", [
          c("5a + 7", true, "9a − 4a = 5a, e 5 + 2 = 7, então a expressão simplificada é 5a + 7."),
          c("5a + 5", false, "Isso reúne os termos com a mas esquece de somar a constante 2."),
          c("13a + 7", false, "Isso soma 9a + 4a em vez de subtrair 4a."),
          c("9a + 7", false, "Isso junta as constantes mas deixa os termos com a sem reunir."),
        ]),
      },
      {
        heading: "Desenvolver multiplica o parêntese inteiro",
        paragraphs: [
          "Um parêntese agrupa termos em uma única quantidade. Em 3(x + 4), a quantidade inteira x + 4 é multiplicada por 3, então os dois termos de dentro são multiplicados por 3. Para desenvolver, escreva 3 × x + 3 × 4 = 3x + 12. O modelo de área mostra um retângulo de 3 unidades de altura e largura x + 4, formado por uma célula de 3x e uma célula de 12.",
          "A mesma regra vale para subtração e fatores negativos: 4(2x − 3) = 8x − 12, e −2(x + 5) = −2x − 10 porque o fator −2 multiplica os dois termos. Confira substituindo um valor no parêntese e no desenvolvimento. Para 4(2x − 3) em x = 1, o parêntese dá 4 × (−1) = −4 e 8x − 12 dá −4, então os dois coincidem.",
        ],
        keyTerms: ["desenvolver", "parêntese", "fator"],
        question: "Desenvolva 3(x + 4).",
        choices: [
          c("3x + 12", true, "Multiplique os dois termos do parêntese por 3: 3 × x = 3x e 3 × 4 = 12."),
          c("3x + 4", false, "Isso multiplica só o x. O fator 3 também deve multiplicar o 4."),
          c("x + 12", false, "Isso multiplica 4 por 3 mas esquece o fator no x."),
          c("3x + 7", false, "Isso soma 3 + 4 em vez de multiplicar. O fator 3 multiplica o parêntese inteiro."),
        ],
        why: "O fator 3 multiplica x e 4 separadamente, dando 3x + 12.",
        rule: "Desenvolver um parêntese multiplica cada termo de dentro pelo fator de fora.",
        formula: {
          notation:
            "3(x + 4) = 3 × x + 3 × 4 = 3x + 12\n4(2x − 3) = 8x − 12\n−2(x + 5) = −2x − 10\n2(3x + 4) = 6x + 8",
          meaning:
            "Cada termo dentro do parêntese é multiplicado pelo fator de fora. Um fator negativo muda o sinal de cada termo de dentro.",
          example:
            "Para 2(3x + 4), dobre os dois termos para obter 6x + 8. Em x = 1, o parêntese dá 2 × 7 = 14 e 6 + 8 = 14.",
        },
        quickGo: q("Desenvolva 5(2x − 3).", [
          c("10x − 15", true, "Multiplique 2x por 5 para obter 10x e −3 por 5 para obter −15."),
          c("10x − 3", false, "Isso multiplica só 2x e deixa −3 do tamanho antigo."),
          c("2x − 15", false, "Isso multiplica −3 por 5 mas esquece de multiplicar 2x por 5."),
          c("10x + 15", false, "O sinal de −3 continua negativo ao ser multiplicado por 5 positivo, então a constante é −15."),
        ]),
      },
      {
        heading: "A substituição mostra que a expressão continua significando o mesmo",
        paragraphs: [
          "Substituir significa trocar cada cópia da letra por um número e depois calcular o valor do resultado. A expressão original e a forma simplificada devem dar o mesmo valor para todo número permitido. Para 7x + 4 − 3x + 9 em x = 2, o original dá 14 + 4 − 6 + 9 = 21 e a simplificação 4x + 13 dá 8 + 13 = 21.",
          "A substituição também transforma uma expressão de volta na quantidade que ela descreve. Um retângulo com largura x centímetros e comprimento 2x + 5 tem perímetro 2x + 2(2x + 5) = 2x + 4x + 10 = 6x + 10. Quando x = 8, o perímetro é 6 × 8 + 10 = 58 cm. Se aparece uma diferença, a simplificação perdeu um termo ou um sinal.",
        ],
        keyTerms: ["substituir", "calcular", "perímetro"],
        question: "Confira 7x + 4 − 3x + 9 = 4x + 13 em x = 2. Qual valor os dois lados dão?",
        choices: [
          c("21 nos dois", true, "O original é 14 + 4 − 6 + 9 = 21, e 4x + 13 é 8 + 13 = 21."),
          c("17 nos dois", false, "Dezessete é o valor de 4x + 9 em x = 2, que perde a constante 4."),
          c("21 e 17", false, "Uma simplificação correta dá o mesmo valor nas duas formas. Dezessete vem de uma simplificação errada."),
          c("8 e 21", false, "Oito é só 4x, não 4x + 13. A expressão simplificada dá 21."),
        ],
        why: "Substituir x = 2 em cada forma dá o mesmo valor, 21.",
        rule: "A substituição troca a letra por um número e confere se as expressões original e simplificada dão o mesmo valor.",
        formula: {
          notation:
            "7x + 4 − 3x + 9 em x = 2\n= 14 + 4 − 6 + 9 = 21\n4x + 13 = 4(2) + 13 = 21\n3(2x − 5) + 4x = 10x − 15; em x = 2 os dois dão 5",
          meaning:
            "Cada cópia de x é trocada pelo mesmo número. Valores iguais confirmam que as duas expressões são equivalentes.",
          example:
            "Para 3(2x − 5) + 4x, a simplificação é 10x − 15. Em x = 2 o original dá 3(−1) + 8 = 5 e a resposta dá 20 − 15 = 5.",
        },
        quickGo: q("Calcule 4x − 3 quando x = −2.", [
          c("−11", true, "4 × (−2) − 3 = −8 − 3 = −11."),
          c("−5", false, "Isso soma −2 e −3 sem multiplicar por 4. O primeiro termo é 4 × (−2) = −8."),
          c("5", false, "Isso usa x = 2 em vez de x = −2: 4 × 2 − 3 = 5."),
          c("11", false, "Confira o sinal: 4 × (−2) é −8, e subtrair 3 dá −11, não positivo."),
        ]),
      },
    ],
    summary: [
      "Você consegue explicar o que significam um coeficiente e uma variável?",
      "Você consegue reunir termos semelhantes e dizer quais termos não podem ser juntados?",
      "Você consegue desenvolver um parêntese com fator positivo ou negativo?",
      "Você consegue substituir um valor para conferir uma expressão?",
    ],
  },

  "algebra-expand": {
    hook:
      "Um jardim tem x + 3 metros de comprimento e x + 2 metros de largura. As marcas dividem o jardim em quatro retângulos. Quais quatro áreas formam a área total?",
    why:
      "Desenvolver parênteses decorre do modelo de área: cada parte de um parêntese multiplica cada parte do outro. Fatorar faz o caminho contrário e vira a busca de dois números com produto e soma fixos.",
    sections: [
      {
        heading: "Um parêntese é uma quantidade inteira. Cada parte é multiplicada.",
        paragraphs: [
          "Uma expressão como 4(2x − 5) significa quatro cópias do parêntese inteiro. O parêntese contém dois termos, então, para desenvolver, você multiplica cada parte por 4: 4 × 2x = 8x e 4 × (−5) = −20, dando 8x − 20. Escrever 8x − 5 deixa o 4 alcançar apenas o primeiro termo e muda o valor.",
          "A propriedade distributiva é o nome formal dessa regra, e o modelo de área é a razão pela qual ela vale. O sinal de menos pertence ao seu termo: −5 é multiplicado junto com o sinal. Uma substituição confere o desenvolvimento: em x = 3, 4(2x − 5) = 4 × 1 = 4, e 8x − 20 = 24 − 20 = 4, enquanto 8x − 5 dá 19.",
        ],
        keyTerms: ["propriedade distributiva", "desenvolver", "termo"],
        question: "Desenvolva 4(2x − 5).",
        choices: [
          c("8x − 20", true, "Multiplique os dois termos por 4: 4 × 2x = 8x e 4 × (−5) = −20."),
          c("8x − 5", false, "O 4 multiplicou só 2x. Ele também precisa multiplicar −5, dando −20 e o desenvolvimento 8x − 20."),
          c("8x + 20", false, "O sinal de −5 continua negativo ao ser multiplicado por 4. A constante é −20."),
          c("2x − 20", false, "O 4 precisa multiplicar 2x e também −5. Quatro cópias de 2x dão 8x."),
        ],
        why: "Multiplique cada termo de dentro por 4: 4 × 2x = 8x e 4 × (−5) = −20.",
        rule: "Um multiplicador fora do parêntese multiplica cada termo de dentro dele.",
        formula: {
          notation:
            "4(2x − 5) = 4(2x) + 4(−5) = 8x − 20\nconfira x = 3: 4(2×3 − 5) = 4 × 1 = 4\n8×3 − 20 = 4",
          meaning:
            "O multiplicador de fora alcança cada termo de dentro, inclusive o sinal. Uma substituição deve dar o mesmo valor para a forma original e para a desenvolvida.",
          example:
            "Em x = 3 o parêntese fica 4(6 − 5) = 4, e o desenvolvimento fica 24 − 20 = 4. O desenvolvimento errado 8x − 5 dá 19, então a substituição revela o erro.",
        },
        quickGo: q("Desenvolva 3(2x + 7).", [
          c("6x + 21", true, "Multiplique os dois termos por 3: 3 × 2x = 6x e 3 × 7 = 21."),
          c("6x + 7", false, "O 3 multiplicou só 2x. Ele também precisa multiplicar 7, dando 21 e o desenvolvimento 6x + 21."),
          c("6x + 10", false, "3 × 7 = 21, não 10. O desenvolvimento é 6x + 21."),
          c("2x + 21", false, "O 3 precisa multiplicar 2x e também 7. Três cópias de 2x dão 6x."),
        ]),
      },
      {
        heading: "Dois parênteses formam quatro produtos. Dois são termos cruzados.",
        paragraphs: [
          "(x + 3)(x + 2) é a área de um retângulo com cada lado dividido em duas partes. Os quatro retângulos menores têm áreas x², 2x, 3x e 6: o primeiro vem de x × x, os dois seguintes são termos cruzados, e o último é 3 × 2. Reunindo os termos semelhantes, 2x + 3x = 5x, então o desenvolvimento é x² + 5x + 6. O coeficiente do meio, 5, é a soma de 3 e 2, enquanto a constante 6 é o produto deles.",
          "Um sinal pertence ao termo depois dele. Para (x − 3)(x + 2), os quatro produtos são x², +2x, −3x e −6. Os termos cruzados somam −x, dando x² − x − 6; o menos antes do 3 não desaparece quando o termo encontra x.",
        ],
        keyTerms: ["termos cruzados", "coeficiente", "termos semelhantes"],
        question: "Desenvolva (x + 3)(x + 2).",
        choices: [
          c("x² + 5x + 6", true, "Os quatro produtos são x², 2x, 3x e 6. Reunindo os termos semelhantes, obtém-se x² + 5x + 6."),
          c("x² + 6", false, "Isso mantém só x² e 3 × 2 e deixa de fora os termos cruzados 2x e 3x. A parte que falta é 5x."),
          c("x² + 6x + 6", false, "Os termos cruzados são 2x e 3x, que somam 5x, não 6x."),
          c("x² + 5x + 5", false, "A constante é o produto 3 × 2 = 6, não 5. O coeficiente do meio é a soma, 5."),
        ],
        why: "Escreva os quatro produtos x², 2x, 3x e 6, depois reúna 2x + 3x para obter x² + 5x + 6.",
        rule:
          "Desenvolver dois parênteses forma quatro produtos: o coeficiente do meio é a soma dos dois termos constantes, e o termo constante é o produto deles.",
        formula: {
          notation:
            "(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6\n(x − 3)(x + 2) = x² + 2x − 3x − 6 = x² − x − 6\nconfira x = 10: (13)(12) = 156 = 100 + 50 + 6",
          meaning:
            "Cada termo do primeiro parêntese multiplica cada termo do segundo, dando quatro produtos. Depois, os termos semelhantes são reunidos.",
          example:
            "Em x = 10 os parênteses dão 13 × 12 = 156, e x² + 5x + 6 dá 100 + 50 + 6 = 156. Os dois termos cruzados fornecem os 50 que faltavam.",
        },
        quickGo: q("Desenvolva (x + 6)(x − 2).", [
          c("x² + 4x − 12", true, "Os quatro produtos são x², −2x, 6x e −12. Os termos cruzados dão 4x, então o desenvolvimento é x² + 4x − 12."),
          c("x² + 8x − 12", false, "Os termos cruzados são −2x e +6x, que somam +4x, não +8x."),
          c("x² + 4x + 12", false, "A constante é +6 × (−2) = −12, não +12."),
          c("x² − 4x − 12", false, "−2x + 6x = +4x, não −4x. O termo do meio é positivo."),
        ]),
      },
      {
        heading: "Fatorar lê o mesmo retângulo a partir da área",
        paragraphs: [
          "Para fatorar x² + 5x + 6, pergunte quais dois números formaram a constante e o coeficiente do meio. A constante 6 é o produto deles e o coeficiente 5 é a soma deles. O par 2 e 3 atende às duas condições, então x² + 5x + 6 = (x + 2)(x + 3). A ordem dos parênteses não importa, mas as duas condições precisam valer.",
          "Um par que atende a apenas uma condição não é uma fatoração: 1 e 6 têm produto 6 mas soma 7, então (x + 1)(x + 6) se desenvolve em x² + 7x + 6. Os sinais reduzem a busca. Uma constante positiva significa que os números têm o mesmo sinal; uma constante negativa significa sinais opostos, e o coeficiente do meio indica qual tem maior valor absoluto. Para x² − x − 6, o número negativo tem maior valor absoluto, então o par é −3 e +2, dando (x − 3)(x + 2).",
        ],
        keyTerms: ["fatorar", "produto", "soma"],
        question: "Fatore x² + 9x + 20.",
        choices: [
          c("(x + 4)(x + 5)", true, "4 × 5 = 20 e 4 + 5 = 9, então os fatores são (x + 4)(x + 5)."),
          c("(x + 2)(x + 10)", false, "2 × 10 = 20, mas 2 + 10 = 12, não 9. O coeficiente do meio está errado."),
          c("(x + 1)(x + 20)", false, "1 × 20 = 20, mas 1 + 20 = 21, não 9. Isso se desenvolve em x² + 21x + 20."),
          c("(x + 4)(x − 5)", false, "O produto de 4 e −5 é −20, não +20. Os dois sinais precisam ser positivos."),
        ],
        why: "Encontre dois números com produto 20 e soma 9: 4 e 5. Então os fatores são (x + 4)(x + 5).",
        rule: "Para fatorar x² + bx + c, encontre dois números que multiplicados dão c e somados dão b.",
        formula: {
          notation:
            "x² + 9x + 20\nteste 4 e 5: 4 × 5 = 20, 4 + 5 = 9\n= (x + 4)(x + 5)\nconfira: x² + 5x + 4x + 20 = x² + 9x + 20\nx² − x − 6: −3 × 2 = −6, −3 + 2 = −1 → (x − 3)(x + 2)",
          meaning:
            "A constante dá o produto e o coeficiente do meio dá a soma dos dois números dos parênteses. Desenvolver o candidato confere as duas condições de uma vez.",
          example:
            "Para x² + 7x + 12, o par 3 e 4 multiplica para 12 e soma 7, dando (x + 3)(x + 4). O par 2 e 6 falha no teste da soma porque 2 + 6 = 8.",
        },
        quickGo: q("Fatore x² − 2x − 15.", [
          c("(x − 5)(x + 3)", true, "−5 × 3 = −15 e −5 + 3 = −2, então o produto e a soma coincidem."),
          c("(x + 5)(x − 3)", false, "5 × (−3) = −15, mas 5 + (−3) = +2, não −2. Inverta os sinais."),
          c("(x − 3)(x − 5)", false, "(−3) × (−5) = +15, não −15. A constante precisa de sinais opostos."),
          c("(x − 15)(x + 1)", false, "−15 × 1 = −15, mas −15 + 1 = −14, não −2. Os números precisam ser 5 e 3."),
        ]),
      },
      {
        heading: "Quando os termos cruzados se cancelam, o termo do meio some",
        paragraphs: [
          "Para fatorar uma diferença de dois quadrados como (x + 5)(x − 5), note que os termos cruzados +5x e −5x se cancelam, deixando x² − 25. Uma quantidade ao quadrado é subtraída de outra quantidade ao quadrado. O padrão não é uma exceção ao desenvolvimento; é o que acontece quando os dois parênteses diferem em apenas um sinal.",
          "O padrão continua valendo quando os termos ao quadrado têm coeficientes: 9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4). A raiz quadrada do primeiro termo dá a parte com x de cada parêntese e a raiz quadrada do segundo dá o número. Escrever (3x + 4)(3x + 4) eleva o parêntese ao quadrado e deixa um termo do meio, então desenvolver de volta é a conferência.",
        ],
        keyTerms: ["diferença de dois quadrados", "termos cruzados", "fatorar"],
        question: "Fatore x² − 25.",
        choices: [
          c("(x + 5)(x − 5)", true, "Os termos cruzados +5x e −5x se cancelam, deixando x² − 25."),
          c("(x − 5)(x − 5)", false, "Isso se desenvolve em x² − 10x + 25, deixando um termo do meio e uma constante positiva."),
          c("(x + 5)(x + 5)", false, "Isso se desenvolve em x² + 10x + 25, não x² − 25."),
          c("(x − 25)(x + 1)", false, "Isso se desenvolve em x² − 24x − 25. As raízes quadradas de x² e 25 são x e 5."),
        ],
        why: "Os fatores precisam ter sinais opostos para os termos cruzados se cancelarem: (x + 5)(x − 5) = x² − 25.",
        rule: "Uma diferença de dois quadrados a² − b² se fatora como (a + b)(a − b) porque os termos cruzados se cancelam.",
        formula: {
          notation:
            "(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25\n9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4)\nconfira: (3x + 4)(3x − 4) = 9x² − 12x + 12x − 16",
          meaning:
            "Os dois parênteses são iguais, exceto por um sinal, então os termos cruzados são iguais e opostos e se cancelam. Resta apenas a diferença dos quadrados.",
          example:
            "Para fatorar 16x² − 25, tire as raízes quadradas 4x e 5 e use sinais opostos: (4x + 5)(4x − 5). Desenvolver confirma que os termos do meio se cancelam.",
        },
        quickGo: q("Fatore 16x² − 25.", [
          c("(4x + 5)(4x − 5)", true, "16x² = (4x)² e 25 = 5², então a diferença de dois quadrados é (4x + 5)(4x − 5)."),
          c("(4x − 5)(4x − 5)", false, "Isso se desenvolve em 16x² − 40x + 25, deixando um termo do meio. Os sinais precisam ser opostos."),
          c("(4x + 5)(4x + 5)", false, "Isso se desenvolve em 16x² + 40x + 25, não 16x² − 25."),
          c("(16x + 5)(x − 5)", false, "Isso se desenvolve em 16x² − 75x − 25. A raiz quadrada de 16x² é 4x, não 16x."),
        ]),
      },
    ],
    summary: [
      "Você consegue desenvolver um parêntese simples multiplicando cada termo?",
      "Você consegue desenvolver dois parênteses e reunir os termos cruzados?",
      "Você consegue fatorar x² + bx + c conferindo produto e soma?",
      "Você consegue tratar os sinais corretamente ao desenvolver e fatorar?",
      "Você consegue reconhecer e fatorar uma diferença de dois quadrados e conferir desenvolvendo?",
    ],
  },
};
