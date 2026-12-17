import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const PORTUGUESE_TAUGHT_07: Record<string, TaughtLesson> = {
  "linear-equations": {
    hook:
      "Maya compra três cadernos e uma caneta por £5 e paga £20 no total. Se cada caderno custa x libras, o total dá a equação 3x + 5 = 20. Resolver a equação é encontrar o valor de x que mantém os dois lados em equilíbrio. Que operações desfazem os dois passos que formaram o lado esquerdo?",
    why:
      "Uma equação afirma que dois lados têm o mesmo valor, como uma balança em equilíbrio. Mudar só um lado quebra essa afirmação. Para resolver, deixe a incógnita sozinha aplicando a mesma operação inversa aos dois lados, desfazendo os passos na ordem inversa. Substituir o resultado na equação original confere a resposta.",
    sections: [
      {
        heading: "Uma equação é um equilíbrio, e cada passo precisa mantê-lo",
        paragraphs: [
          "Uma expressão como 3x + 5 não tem sinal de igual. Ela é formada a partir de x multiplicando por 3 e depois somando 5. Uma equação como 3x + 5 = 20 afirma que o resultado é 20. Para resolver, desfaça os passos na ordem inversa usando a operação inversa: subtraia 5 dos dois lados e depois divida os dois lados por 3.",
          "Toda operação precisa agir sobre o lado inteiro dos dois lados para que o equilíbrio continue verdadeiro. Somar 7 aos dois lados de 4x − 7 = 17 dá 4x = 24, e dividir os dois lados por 4 dá x = 6. Dividir por zero nunca é permitido. Escrever a operação nos dois lados faz cada passo ser uma justificativa, e não um símbolo que salta o sinal de igual.",
        ],
        keyTerms: ["equação", "expressão", "operação inversa", "equilíbrio"],
        question: "Qual é o primeiro passo para resolver 3x + 5 = 20?",
        choices: [
          c("Subtrair 5 dos dois lados", true, "O 5 foi somado por último, então subtraia 5 dos dois lados para obter 3x = 15."),
          c("Dividir apenas o lado esquerdo por 3", false, "Dividir só um lado quebra o equilíbrio. A inversa de +5 é subtrair 5, aplicada aos dois lados."),
          c("Subtrair 3x dos dois lados", false, "Isso tira o termo com x que você quer manter. Desfaça o +5 e o ×3, em vez disso."),
          c("Somar 5 aos dois lados", false, "Somar 5 aumenta o lado esquerdo em vez de desfazer o +5 que já está ali."),
        ],
        why:
          "A adição aconteceu por último, então subtraia 5 dos dois lados antes de dividir por 3.",
        rule:
          "Uma equação é um equilíbrio: aplique a mesma operação inversa aos dois lados para manter os lados iguais.",
        formula: {
          notation:
            "3x + 5 = 20\nsubtraia 5: 3x = 15\ndivida por 3: x = 5\nverificação: 3(5) + 5 = 20\n4x − 7 = 17 → 4x = 24 → x = 6",
          meaning:
            "Cada passo aplica uma operação inversa aos dois lados. O sinal de igual continua verdadeiro em cada linha.",
          example:
            "Para 4x − 7 = 17, some 7 aos dois lados para obter 4x = 24 e depois divida os dois lados por 4 para obter x = 6.",
        },
        quickGo: q("Resolva 4x + 3 = 31.", [
          c("x = 7", true, "Subtraia 3 dos dois lados para obter 4x = 28 e depois divida por 4 para obter x = 7."),
          c("x = 28", false, "Isso para em 4x = 28. O x ainda tem coeficiente 4 e precisa ser dividido por 4."),
          c("x = 8", false, "Confira: 4 × 8 + 3 = 35, não 31. Subtrair 3 dá 28, e 28 ÷ 4 = 7."),
          c("x = 6", false, "Confira: 4 × 6 + 3 = 27, não 31. A solução correta é 7."),
        ]),
      },
      {
        heading: "Desfaça as operações na ordem inversa",
        paragraphs: [
          "A ordem importa ao desfazer operações. Em 2x + 9 = 21, x foi multiplicado por 2 e depois 9 foi somado. Para desfazer na ordem inversa, subtraia 9 primeiro, porque a adição veio por último: 2x = 12. Depois divida por 2 para obter x = 6. Dividir por 2 primeiro também mantém o equilíbrio, mas deixa x + 4,5 = 10,5 e exige mais um passo.",
          "Cada passo usa uma operação inversa. Um coeficiente é o número na frente de x. Em 5 − 2x = 11, o termo com x está sendo subtraído, então somar 2x aos dois lados é um primeiro movimento limpo: 5 = 11 + 2x. Subtraia 11 para obter −6 = 2x e depois divida por 2 para obter x = −3. Mais de um caminho pode funcionar, mas todo caminho precisa manter o equilíbrio e terminar com a incógnita sozinha.",
        ],
        keyTerms: ["coeficiente", "operação inversa", "ordem inversa"],
        question: "Resolva 5 − 2x = 11.",
        choices: [
          c("x = −3", true, "Some 2x aos dois lados: 5 = 11 + 2x. Subtraia 11: −6 = 2x. Divida por 2: x = −3."),
          c("x = 3", false, "Confira: 5 − 2 × 3 = −1, não 11. A solução é negativa."),
          c("x = −8", false, "Confira: 5 − 2 × (−8) = 21, não 11. O −8 veio de um erro de sinal."),
          c("x = 8", false, "Confira: 5 − 2 × 8 = −11. O sinal e o valor estão errados."),
        ],
        why:
          "Somar 2x isola o termo positivo com x; depois subtrair 11 e dividir por 2 dá x = −3.",
        rule: "Desfaça as operações na ordem inversa usando operações inversas nos dois lados.",
        formula: {
          notation:
            "5 − 2x = 11\nsome 2x: 5 = 11 + 2x\nsubtraia 11: −6 = 2x\ndivida por 2: x = −3\nverificação: 5 − 2(−3) = 11\n2x + 9 = 21 → 2x = 12 → x = 6",
          meaning:
            "Somar 2x aos dois lados torna o termo com x positivo. Depois as operações são desfeitas na ordem inversa.",
          example:
            "Para 2x + 9 = 21, subtraia 9 primeiro para obter 2x = 12 e depois divida por 2 para obter x = 6.",
        },
        quickGo: q("Resolva 7 − 3x = 4.", [
          c("x = 1", true, "Some 3x aos dois lados: 7 = 4 + 3x. Subtraia 4: 3 = 3x. Divida por 3: x = 1."),
          c("x = 3", false, "Isso para em 3 = 3x e lê x como 3. Divida os dois lados por 3 para obter x = 1."),
          c("x = −1", false, "Confira: 7 − 3(−1) = 10, não 4. A solução é positiva."),
          c("x = 11/3", false, "Isso soma 7 + 4 em vez de subtrair. O passo é 7 − 4 = 3, o que dá 3 = 3x e x = 1."),
        ]),
      },
      {
        heading: "Incógnitas nos dois lados: reúna primeiro os termos com x",
        paragraphs: [
          "Quando x aparece nos dois lados, o primeiro passo é reunir os termos com x em um lado e deixar os números no outro. Em 5x + 3 = 2x + 18, subtraia 2x dos dois lados para obter 3x + 3 = 18. Depois subtraia 3 para obter 3x = 15 e divida por 3 para obter x = 5. Subtrair o termo com x menor costuma deixar um coeficiente positivo, que é mais fácil de usar.",
          "Os parênteses acrescentam um passo, não uma regra nova. Em 3(x + 2) = 15, você pode desenvolver os parênteses para 3x + 6 = 15 e resolver, ou dividir os dois lados por 3 primeiro para obter x + 2 = 5. Os dois caminhos estão corretos. Escolha o caminho que deixa os números mais simples e depois substitua a resposta de volta para conferir.",
        ],
        keyTerms: ["reunir", "desenvolver", "parênteses"],
        question: "Resolva 5x + 3 = 2x + 18.",
        choices: [
          c("x = 5", true, "Subtraia 2x: 3x + 3 = 18. Subtraia 3: 3x = 15. Divida por 3: x = 5."),
          c("x = 15", false, "Isso para em 3x = 15. O x ainda tem coeficiente 3, então divida por 3 para obter 5."),
          c("x = 3", false, "Confira: 5 × 3 + 3 = 18 e 2 × 3 + 18 = 24. Os lados não combinam."),
          c("x = 7", false, "Confira: 5 × 7 + 3 = 38 e 2 × 7 + 18 = 32. Os lados não combinam."),
        ],
        why:
          "Subtrair 2x reúne os termos com x; depois subtrair 3 e dividir por 3 deixa x = 5.",
        rule:
          "Reúna os termos com x em um lado e os números no outro, depois desfaça as operações que restam.",
        formula: {
          notation:
            "5x + 3 = 2x + 18\nsubtraia 2x: 3x + 3 = 18\nsubtraia 3: 3x = 15\ndivida por 3: x = 5\nverificação: 5(5) + 3 = 2(5) + 18 = 28\n7x − 4 = 3x + 12 → 4x = 16 → x = 4",
          meaning:
            "Uma operação age sobre o lado inteiro, então subtrair 2x tira o termo da direita e deixa os termos com x reunidos no lado esquerdo.",
          example:
            "Para 7x − 4 = 3x + 12, subtraia 3x para obter 4x − 4 = 12, some 4 para obter 4x = 16 e divida por 4 para obter x = 4.",
        },
        quickGo: q("Resolva 8x + 1 = 3x + 31.", [
          c("x = 6", true, "Subtraia 3x: 5x + 1 = 31. Subtraia 1: 5x = 30. Divida por 5: x = 6."),
          c("x = 30", false, "Isso para em 5x = 30. Divida os dois lados por 5 para obter x = 6."),
          c("x = 5", false, "Confira: 8 × 5 + 1 = 41 e 3 × 5 + 31 = 46. Os lados não combinam."),
          c("x = 7", false, "Confira: 8 × 7 + 1 = 57 e 3 × 7 + 31 = 52. Os lados não combinam."),
        ]),
      },
      {
        heading: "Substitua de volta: a verificação faz parte da solução",
        paragraphs: [
          "Uma solução é um valor que torna a equação original verdadeira. Substituir significa colocar esse valor na equação original no lugar da letra. Para x = 5 em 3x + 5 = 20, o lado esquerdo fica 3 × 5 + 5 = 20, que combina com o lado direito. A verificação pega erros de sinal, erros de conta e erros ao reunir termos.",
          "A verificação também mostra por que «passa para o outro lado e troca o sinal» é incompleto. Esse atalho funciona para um termo somado ou subtraído, mas não explica multiplicação, divisão nem parênteses. Nomeie a operação inversa e aplique-a aos dois lados. Assim o mesmo raciocínio serve para toda equação, e a substituição final prova que a resposta satisfaz a original.",
        ],
        keyTerms: ["solução", "substituição", "operação inversa"],
        question: "Qual valor é solução de 3x + 5 = 20?",
        choices: [
          c("x = 5", true, "Substitua 5: 3 × 5 + 5 = 20, que combina com o lado direito."),
          c("x = 3", false, "Substitua 3: 3 × 3 + 5 = 14, não 20."),
          c("x = 15", false, "Quinze é 3x depois de subtrair 5, não x. Divida por 3 para obter 5."),
          c("x = 20", false, "Substitua 20: 3 × 20 + 5 = 65, não 20."),
        ],
        why:
          "Substituir x = 5 torna o lado esquerdo igual a 20, o lado direito da equação.",
        rule:
          "Uma solução torna a equação original verdadeira, então substitua-a de volta na equação original para conferir.",
        formula: {
          notation:
            "3x + 5 = 20\nx = 5 → 3(5) + 5 = 20 ✓\nx = 3 errado → 3(3) + 5 = 14 ✗\n7x − 2 = 19 → x = 3 confira: 7(3) − 2 = 19",
          meaning:
            "Substituir o valor candidato na equação original confere os dois lados. Um desencontro significa que o valor não é solução.",
          example:
            "Para 7x − 2 = 19, resolver dá x = 3, e a substituição dá 7 × 3 − 2 = 19, que combina.",
        },
        quickGo: q("Qual substituição mostra que x = 6 confere em 4x − 7 = 17?", [
          c("4(6) − 7 = 24 − 7 = 17", true, "Trocar x por 6 dá 24 − 7 = 17, que combina com o lado direito."),
          c("4(6) − 7 = 24", false, "Isso para depois de multiplicar e não subtrai 7. O lado esquerdo é 17."),
          c("6(4) + 7 = 31", false, "Isso soma 7 em vez de subtrair, então não calcula a equação como está escrita."),
          c("4 + 6 − 7 = 3", false, "Isso soma 4 e 6 em vez de multiplicar. 4x significa 4 × x."),
        ]),
      },
    ],
    summary: [
      "Você consegue explicar por que a mesma operação é feita nos dois lados de uma equação?",
      "Você consegue desfazer operações na ordem inversa para resolver uma equação?",
      "Você consegue reunir incógnitas nos dois lados e resolver parênteses?",
      "Você consegue substituir a resposta de volta para conferi-la?",
    ],
  },
  coordinates: {
    hook:
      "Uma cidade está organizada em uma grade. A estação fica no centro. Um amigo manda «encontro em (3, 2)» e outro manda (2, 3). É o mesmo lugar?",
    why:
      "Uma grade transforma um par de números em um lugar e transforma uma equação em um conjunto de lugares. As coordenadas permitem marcar pontos, testar se um ponto pertence a uma reta e ler onde duas retas se cruzam.",
    sections: [
      {
        heading: "Um par é um percurso: primeiro na horizontal, depois na vertical",
        paragraphs: [
          "Um par ordenado (x, y) é um percurso a partir da origem (0, 0). O primeiro número, x, anda na horizontal; o segundo, y, anda na vertical. Assim (3, −2) significa três casas à direita e duas para baixo, enquanto (−3, 2) significa três à esquerda e duas para cima.",
          "Os dois eixos dividem o plano em quatro quadrantes. O sinal dá a direção: x positivo é à direita, x negativo é à esquerda, y positivo é para cima e y negativo é para baixo. Uma coordenada zero significa nenhum movimento naquele eixo, então (0, 3) fica no eixo vertical e (4, 0) fica no eixo horizontal. Trocar os números de lugar reflete o ponto na reta y = x.",
        ],
        keyTerms: ["origem", "quadrante", "coordenada"],
        question: "Qual ponto fica 3 lugares à esquerda e 2 lugares para baixo da origem?",
        choices: [
          c("(−3, −2)", true, "Esquerda torna x negativo, −3. Para baixo torna y negativo, −2. O movimento horizontal vem primeiro."),
          c("(−2, −3)", false, "Isso troca os movimentos: 2 à esquerda e 3 para baixo. A coordenada horizontal deve vir primeiro."),
          c("(3, −2)", false, "Isso anda à direita, não à esquerda. Esquerda torna a coordenada x negativa."),
          c("(−3, 2)", false, "Isso anda para cima, não para baixo. Para baixo torna a coordenada y negativa."),
        ],
        why:
          "Esquerda significa x negativo e para baixo significa y negativo, com a coordenada horizontal escrita primeiro.",
        rule:
          "Um par ordenado (x, y) anda primeiro na horizontal e depois na vertical a partir da origem, então a ordem é o endereço.",
        formula: {
          notation:
            "(3, −2) = 3 à direita, 2 para baixo\n(−3, 2) = 3 à esquerda, 2 para cima\n(0, −4) = 0 na horizontal, 4 para baixo",
          meaning:
            "O sinal de cada coordenada dá a direção a partir da origem. Uma coordenada zero significa que o ponto fica no outro eixo.",
          example:
            "(3, −2) fica no quadrante inferior direito porque x é positivo e y é negativo. (0, −4) fica no eixo vertical porque não há movimento horizontal.",
        },
        quickGo: q("Qual ponto fica no eixo y?", [
          c("(0, 5)", true, "Com x = 0 não há movimento horizontal, então o ponto fica no eixo vertical y, cinco casas para cima."),
          c("(5, 0)", false, "Com y = 0 não há movimento vertical, então este ponto fica no eixo horizontal x."),
          c("(2, 5)", false, "As duas coordenadas são diferentes de zero, então o ponto fica no quadrante superior direito."),
          c("(−3, −5)", false, "As duas coordenadas são diferentes de zero, então o ponto fica no quadrante inferior esquerdo."),
        ]),
      },
      {
        heading: "Uma equação é uma regra para saber quais pontos pertencem",
        paragraphs: [
          "Uma equação como y = 2x + 1 é uma regra. Escolha um x, dobre-o e some um para obter o y correspondente. Uma tabela de valores registra os pares; marcar esses pares e uni-los dá uma reta, porque cada passo de 1 em x soma a mesma quantidade em y.",
          "Um ponto pertence à reta somente quando suas coordenadas satisfazem a equação. Substitua o valor de x e compare o resultado com o y do ponto. A interseção em que a reta cruza o eixo vertical é encontrada fazendo x = 0; o cruzamento com o eixo horizontal é encontrado resolvendo y = 0.",
        ],
        keyTerms: ["equação", "tabela de valores", "reta"],
        question: "Para y = 2x + 1, qual é o valor de y quando x = 2?",
        choices: [
          c("5", true, "Substitua x = 2: 2 × 2 + 1 = 4 + 1 = 5."),
          c("4", false, "Isso dobra 2 e esquece de somar 1. A regra é 2x + 1, que dá 5."),
          c("3", false, "Isso soma 2 e 1 sem dobrar 2. A regra diz 2 × 2 + 1 = 5."),
          c("6", false, "Isso soma 2 em vez de 1 depois de dobrar. 2 × 2 + 1 = 5."),
        ],
        why: "Substitua x = 2 em y = 2x + 1 para obter y = 4 + 1 = 5.",
        rule:
          "Uma equação é uma regra para os pontos de sua reta, e um ponto pertence à reta somente quando suas coordenadas satisfazem a equação.",
        formula: {
          notation:
            "y = 2x + 1\nx = −1, 0, 1, 2\ny = −1, 1, 3, 5\nteste (2, 4): 2(2) + 1 = 5 ≠ 4",
          meaning:
            "Substituir cada x dá o y correspondente e forma a tabela de valores. A mesma substituição testa se um ponto pertence à reta.",
          example:
            "(2, 5) pertence a y = 2x + 1 porque 2(2) + 1 = 5. O ponto (2, 4) fica uma unidade abaixo da reta, e a interseção com o eixo y é (0, 1).",
        },
        quickGo: q("O ponto (3, 4) pertence à reta y = 2x − 1?", [
          c("Não, porque 2(3) − 1 = 5, não 4.", true, "Substituir x = 3 dá y = 5, então o ponto (3, 4) fica uma unidade abaixo da reta."),
          c("Sim, porque 2(3) − 1 = 4.", false, "2 × 3 = 6 e 6 − 1 = 5, não 4. O ponto não satisfaz a equação."),
          c("Sim, porque x e y diferem em 1.", false, "A regra é y = 2x − 1, não y = x + 1. A substituição dá 5, não 4."),
          c("Não, porque a regra dá y = 3 quando x = 3.", false, "A regra dá 2(3) − 1 = 5. É verdade que (3, 4) não está na reta, mas pelo motivo errado."),
        ]),
      },
      {
        heading: "Retas horizontais e verticais fixam uma coordenada",
        paragraphs: [
          "Uma reta cuja equação contém só y fixa a altura. Todo ponto de y = 3 tem y = 3, qualquer que seja x, então a reta é uma reta horizontal. Uma reta cuja equação contém só x fixa a posição horizontal, então x = −2 é uma reta vertical.",
          "Os eixos são a mesma ideia: o eixo horizontal x é y = 0 e o eixo vertical y é x = 0, então cada eixo é onde uma coordenada é sempre zero. Uma reta como y = 2x passa pela origem porque x = 0 dá y = 0; y = 2x + 1 não passa, e sua interseção com o eixo y é 1.",
        ],
        keyTerms: ["reta horizontal", "reta vertical", "eixo"],
        question: "Qual reta é vertical?",
        choices: [
          c("x = 4", true, "Todo ponto de x = 4 tem posição horizontal 4, então a reta corre de cima para baixo."),
          c("y = 4", false, "Todo ponto de y = 4 tem altura 4, então esta reta corre da esquerda para a direita e é horizontal."),
          c("y = 2x", false, "Esta regra associa cada x ao dobro do seu valor, então desenha uma reta inclinada que passa pela origem."),
          c("x + y = 0", false, "Isso pode ser reescrito como y = −x, que é uma reta inclinada pela origem, não vertical."),
        ],
        why: "Uma reta com x fixo e y livre corre na vertical, então x = 4 é vertical.",
        rule:
          "Uma equação que fixa y dá uma reta horizontal, e uma equação que fixa x dá uma reta vertical.",
        formula: {
          notation:
            "y = 3: (0, 3), (2, 3), (−1, 3)   horizontal\nx = −2: (−2, 0), (−2, 3), (−2, −1)   vertical\ncruzamento: (−2, 3)",
          meaning:
            "A coordenada citada na equação fica fixa e a outra fica livre. Um y fixo dá uma reta horizontal; um x fixo dá uma reta vertical.",
          example:
            "A reta horizontal y = 3 e a reta vertical x = −2 se encontram em (−2, 3), o único ponto que tem os dois valores fixos.",
        },
        quickGo: q("Onde as retas y = −1 e x = 4 se encontram?", [
          c("(4, −1)", true, "Todo ponto do cruzamento tem x = 4 e y = −1, então o ponto é (4, −1)."),
          c("(−1, 4)", false, "Isso troca as coordenadas. x é 4 e y é −1, escritos (4, −1)."),
          c("(4, 1)", false, "Isso usa +1 em vez de −1 para y. A reta é y = −1."),
          c("(−4, 1)", false, "Isso troca o sinal das duas coordenadas. As equações fixam x = 4 e y = −1."),
        ]),
      },
      {
        heading: "Um cruzamento é um par que satisfaz as duas regras",
        paragraphs: [
          "Onde duas retas se cruzam, o mesmo ponto pertence às duas, então suas coordenadas satisfazem as duas equações ao mesmo tempo. Iguale as duas regras para encontrar a interseção. Para y = x + 3 e y = 2x + 1, x + 3 = 2x + 1 dá x = 2 e depois y = 5. Substituir de volta confirma que as duas regras dão o mesmo y.",
          "Esse cruzamento é a solução de duas equações simultâneas, e o gráfico é uma figura dessa resposta. Um gráfico só é tão confiável quanto seus eixos: se as escalas horizontal e vertical forem diferentes, a inclinação pode enganar. Nomeie os eixos, confira os intervalos e use a substituição para decidir qualquer afirmação.",
        ],
        keyTerms: ["interseção", "equações simultâneas", "eixos"],
        question: "Onde as retas y = x + 3 e y = 2x + 1 se cruzam?",
        choices: [
          c("(2, 5)", true, "No cruzamento, x + 3 = 2x + 1, então x = 2. As duas regras dão y = 5."),
          c("(5, 2)", false, "Isso troca as coordenadas. O cruzamento tem x = 2 e y = 5."),
          c("(1, 4)", false, "Em x = 1 a primeira regra dá 4, mas a segunda dá 3, então as retas ainda não se encontraram."),
          c("(2, 4)", false, "Em x = 2 a primeira regra dá 5 e a segunda dá 5, então o cruzamento é (2, 5), não (2, 4)."),
        ],
        why:
          "Iguale as duas regras para obter x + 3 = 2x + 1, que dá x = 2 e depois y = 5.",
        rule:
          "Na interseção de duas retas, as coordenadas satisfazem as duas equações ao mesmo tempo.",
        formula: {
          notation:
            "y = x + 3 e y = 2x + 1\nx + 3 = 2x + 1\nx = 2, y = 5\nverificação: 5 = 2 + 3 e 5 = 2(2) + 1",
          meaning:
            "Igualar as expressões encontra o x em que as duas retas têm o mesmo y. Substituir nas duas equações confere o cruzamento.",
          example:
            "As retas y = x + 3 e y = 2x + 1 se encontram em (2, 5). Escalas diferentes nos eixos podem fazer uma reta parecer mais inclinada, mas as coordenadas continuam obedecendo às equações.",
        },
        quickGo: q("Onde as retas y = x + 1 e y = 3x − 3 se cruzam?", [
          c("(2, 3)", true, "Iguale x + 1 = 3x − 3, o que dá 4 = 2x e x = 2. Depois y = 2 + 1 = 3."),
          c("(3, 2)", false, "Isso troca as coordenadas. Em x = 2 as duas regras dão y = 3, então o cruzamento é (2, 3)."),
          c("(1, 2)", false, "Em x = 1 a primeira regra dá 2 mas a segunda dá 0, então as retas não se encontraram ali."),
          c("(2, 1)", false, "Em x = 2 as duas regras dão 3, não 1. O cruzamento é (2, 3)."),
        ]),
      },
    ],
    summary: [
      "Você consegue marcar um par ordenado, nomear seu quadrante e explicar por que a ordem importa?",
      "Você consegue montar uma tabela a partir de uma equação e testar se um ponto pertence à sua reta?",
      "Você consegue distinguir uma reta horizontal de uma vertical pela equação?",
      "Você consegue encontrar onde duas retas se cruzam e conferir o ponto nas duas equações?",
      "Você consegue explicar por que escalas diferentes nos eixos podem enganar e como a substituição confere uma afirmação?",
    ],
  },
};
