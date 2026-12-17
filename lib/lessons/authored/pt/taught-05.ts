import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const PORTUGUESE_TAUGHT_05: Record<string, TaughtLesson> = {
  "order-ops": {
    hook:
      "Duas pessoas leem a mesma expressão: 2 + 3 × 4. Uma obtém 20 e a outra, 14. Nenhuma das duas errou a conta. Elas discordam sobre qual operação vem primeiro, e uma expressão escrita não tem tom de voz para resolver isso.",
    why:
      "Uma ordem das operações combinada faz com que todo leitor chegue ao mesmo valor. A multiplicação vem antes da adição porque um produto já é uma única quantidade. Os parênteses permitem que o problema diga qual quantidade ele quer. Conhecer a ordem e o motivo ajuda a ler, calcular e montar expressões com segurança.",
    sections: [
      {
        heading: "Uma expressão deve significar uma única coisa",
        paragraphs: [
          "Uma expressão com mais de uma operação precisa de uma leitura combinada. A ordem das operações é esse acordo. Sem ela, 2 + 3 × 4 poderia ser lido da esquerda para a direita como 5 × 4 = 20, ou com o produto primeiro como 2 + 12 = 14. Calculadoras e planilhas seguem a mesma ordem combinada.",
          "A multiplicação se liga mais fortemente porque um produto é uma única quantidade. Três vezes quatro é doze, formado por quatro grupos de três. O 2 da frente é somado a essa quantidade inteira uma vez. Ler da esquerda para a direita trata o 3 como algo para somar antes de multiplicar, o que muda a expressão.",
        ],
        keyTerms: ["ordem das operações", "operação", "produto"],
        question: "Qual é o valor de 2 + 3 × 4?",
        choices: [
          c("14", true, "Multiplique primeiro: 3 × 4 = 12, depois some 2 para obter 14."),
          c("20", false, "Isso soma 2 + 3 primeiro. A multiplicação vem antes da adição, então 3 × 4 deve ser feita primeiro."),
          c("24", false, "Isso multiplica todos os números. Apenas 3 e 4 são multiplicados, e depois o 2 é somado."),
          c("9", false, "Isso soma 2 + 3 e depois soma 4. A expressão tem um sinal de multiplicação."),
        ],
        why: "O produto 3 × 4 é uma única quantidade de 12, e o 2 é somado a ela uma vez.",
        rule:
          "Uma expressão tem um único valor combinado: faça a multiplicação antes da adição porque um produto é uma única quantidade.",
        formula: {
          notation: "2 + 3 × 4\n= 2 + 12\n= 14\n(2 + 3) × 4 = 20",
          meaning:
            "A multiplicação é resolvida primeiro. Um parêntese mudaria qual parte é tratada como uma única quantidade.",
          example:
            "Em 4 + 3 × 5, multiplique 3 × 5 = 15 e some 4 para obter 19. Com parênteses, (4 + 3) × 5 = 35.",
        },
        quickGo: q("Quanto é 5 + 2 × 6?", [
          c("17", true, "Multiplique 2 × 6 = 12 primeiro e depois some 5 para obter 17."),
          c("42", false, "Isso soma 5 + 2 = 7 primeiro e depois multiplica por 6. A multiplicação deve vir primeiro."),
          c("30", false, "Isso multiplica 5 × 6 e ignora o 2. O produto é 2 × 6 = 12, depois some 5."),
          c("12", false, "Isso calcula 2 × 6 mas esquece de somar o 5."),
        ]),
      },
      {
        heading: "Parênteses, depois potências, depois multiplicar e dividir",
        paragraphs: [
          "A ordem é: primeiro parênteses, depois potências, depois multiplicação e divisão, e por fim adição e subtração. Resolva primeiro o que está dentro dos parênteses mais internos. Multiplicação e divisão têm a mesma prioridade, então, quando as duas aparecem, resolva da esquerda para a direita. Adição e subtração também têm a mesma prioridade e seguem da esquerda para a direita.",
          "Uma potência é uma forma curta de escrever uma multiplicação repetida. Em 2³, a base é 2 e o expoente 3 significa 2 × 2 × 2 = 8. Resolva a potência antes de multiplicar o resultado pelo que está ao redor. Divisão e multiplicação têm a mesma prioridade, então 12 ÷ 3 × 2 = 4 × 2 = 8, e não 2; a divisão se aplica somente ao número logo depois dela.",
        ],
        keyTerms: ["parênteses", "potência", "base", "da esquerda para a direita"],
        question: "Quanto é 3 + 2³ × 2?",
        choices: [
          c("19", true, "A potência 2³ = 8. Depois 8 × 2 = 16, e 3 + 16 = 19."),
          c("22", false, "Isso soma 3 + 8 = 11 primeiro e depois dobra. A multiplicação vem antes da adição."),
          c("16", false, "Isso calcula 2³ × 2 = 16 mas deixa o 3 de fora."),
          c("11", false, "Isso calcula 3 + 2³ = 11 mas não multiplica pelo 2 no final."),
        ],
        why: "Faça a potência primeiro, depois a multiplicação e depois a adição.",
        rule:
          "Resolva parênteses, potências, multiplicação e divisão, e depois adição e subtração, usando a esquerda para a direita apenas entre operações de mesma prioridade.",
        formula: {
          notation:
            "3 + 2³ × 2\n= 3 + 8 × 2\n= 3 + 16\n= 19\n36 ÷ (2 + 4) × 3 = 36 ÷ 6 × 3 = 6 × 3 = 18",
          meaning:
            "A potência é resolvida antes da multiplicação, e o parêntese antes da divisão. Operações de mesma prioridade são feitas da esquerda para a direita.",
          example: "Em 36 ÷ (2 + 4) × 3, o parêntese dá 6. Depois 36 ÷ 6 = 6 e 6 × 3 = 18.",
        },
        quickGo: q("Calcule 20 ÷ 5 × 2.", [
          c("8", true, "Divisão e multiplicação têm a mesma prioridade, então resolva da esquerda para a direita: 20 ÷ 5 = 4, depois 4 × 2 = 8."),
          c("2", false, "Isso multiplica 5 × 2 primeiro. Divisão e multiplicação têm a mesma prioridade, então divida primeiro a partir da esquerda."),
          c("4", false, "Isso divide 20 por 5 e para. A expressão ainda tem um × 2 para aplicar."),
          c("40", false, "Isso multiplica por 2 antes de dividir por 5. Da esquerda para a direita, a divisão vem primeiro."),
        ]),
      },
      {
        heading: "Você pode acrescentar parênteses, não só obedecê-los",
        paragraphs: [
          "Os parênteses podem ser acrescentados para dizer qual parte de uma expressão é uma única quantidade. Os mesmos números podem dar valores diferentes com agrupamentos diferentes: 3 + 4 × 5 = 23, enquanto (3 + 4) × 5 = 35. Os parênteses são uma ferramenta para expressar o agrupamento que você quer, não apenas uma regra para obedecer.",
          "Para escolher onde colocar os parênteses, trabalhe de trás para frente a partir do valor desejado. Em 8 + 2 × 5, o valor sem parênteses é 18. Para chegar a 50, a adição deve ser agrupada primeiro: (8 + 2) × 5. Depois de escrever um parêntese, você pode substituir os números de volta para conferir se o valor é o que você queria.",
        ],
        keyTerms: ["parênteses", "substituir", "agrupamento"],
        question: "Onde devem ficar os parênteses para que 3 + 4 × 5 seja igual a 35?",
        choices: [
          c("(3 + 4) × 5", true, "O parêntese dá 7, e 7 × 5 = 35."),
          c("3 + (4 × 5)", false, "Isso coloca parênteses na multiplicação, que já acontece primeiro, então o valor continua 23."),
          c("(3 + 4 × 5)", false, "Colocar parênteses em toda a expressão não cria um novo agrupamento. A multiplicação continua vindo primeiro e o valor é 23."),
          c("Não precisa de parênteses", false, "Sem parênteses, 4 × 5 vem primeiro e o valor é 23, não 35."),
        ],
        why: "Agrupar 3 + 4 primeiro dá 7, e multiplicar por 5 dá o alvo 35.",
        rule:
          "Os parênteses definem qual parte de uma expressão é uma única quantidade, e trabalhar de trás para frente a partir de um alvo mostra onde eles devem ficar.",
        formula: {
          notation:
            "3 + 4 × 5 = 23\n(3 + 4) × 5 = 7 × 5 = 35\n6 + 2 × 3 = 12\n(6 + 2) × 3 = 8 × 3 = 24",
          meaning:
            "Mudar um parêntese de lugar altera o agrupamento sem mudar os números. A parte agrupada é resolvida primeiro.",
          example:
            "Os números 6, 2 e 3 dão 12 sem parênteses e 24 com parênteses em volta da adição. Os números não mudaram; o agrupamento mudou.",
        },
        quickGo: q("Insira parênteses para que 8 + 2 × 5 seja igual a 50.", [
          c("(8 + 2) × 5", true, "O parêntese dá 10, e 10 × 5 = 50."),
          c("8 + (2 × 5)", false, "Isso coloca parênteses na multiplicação, que já acontece primeiro. O valor continua 18."),
          c("(8 + 2 × 5)", false, "Colocar parênteses em toda a expressão não muda nada. A multiplicação continua vindo primeiro, dando 18."),
          c("Não precisa de parênteses", false, "Sem parênteses o valor é 8 + 10 = 18, não 50."),
        ]),
      },
    ],
    summary: [
      "Você consegue explicar por que a multiplicação vem antes da adição?",
      "Você consegue seguir parênteses, potências, multiplicação e divisão, e depois adição e subtração?",
      "Você consegue resolver da esquerda para a direita dentro da mesma prioridade?",
      "Você consegue acrescentar parênteses para chegar a um valor desejado e conferir o resultado?",
    ],
  },

  "indices-intro": {
    hook:
      "Uma folha de papel tem cerca de 0,1 mm de espessura. Dobre-a ao meio dez vezes. A pilha ficaria com 10 × 2 = 20 camadas de espessura, ou com muito mais?",
    why:
      "Um expoente é uma forma abreviada de escrever uma multiplicação repetida, não uma operação nova. As propriedades das potências vêm da contagem de cópias da mesma base e valem também para expoentes zero, negativos e fracionários.",
    sections: [
      {
        heading: "O expoente conta cópias. Ele não multiplica.",
        paragraphs: [
          "O símbolo aⁿ significa n cópias de a multiplicadas entre si. Em a⁵ = a × a × a × a × a, a é a base, o número que está sendo multiplicado, e 5 é o expoente. O expoente conta cópias; não é um multiplicador, então 3⁴ = 3 × 3 × 3 × 3 = 81, e não 3 × 4 = 12.",
          "As potências crescem rápido: 2¹⁰ = 1024, não 20, e dobrar o expoente eleva o valor ao quadrado. A notação aparece em unidades como 5² = 25 cm² para área e 5³ = 125 cm³ para volume. Em álgebra, x · x · x = x³. Um coeficiente é o número que multiplica a parte da letra, então 2x³ significa 2 × x³, enquanto (2x)³ = 8x³ porque o parêntese inclui o 2 na potência.",
        ],
        keyTerms: ["base", "expoente", "coeficiente"],
        question: "Quanto é 3⁴?",
        choices: [
          c("81", true, "3⁴ = 3 × 3 × 3 × 3 = 81. O expoente conta quatro cópias da base 3."),
          c("12", false, "Isso multiplica a base pelo expoente: 3 × 4. O expoente conta cópias, então a resposta é 81."),
          c("64", false, "64 é 4³, não 3⁴. A base é 3 e o expoente é 4."),
          c("27", false, "27 é 3³, uma cópia a menos de 3. 3⁴ precisa de quatro cópias, dando 81."),
        ],
        why: "3⁴ significa quatro cópias de 3 multiplicadas, e 3 × 3 × 3 × 3 = 81.",
        rule: "Um expoente conta quantas cópias da base são multiplicadas entre si, não por quanto a base é multiplicada.",
        formula: {
          notation: "3⁴ = 3 × 3 × 3 × 3 = 81\n2x³ = 2 × x³\n(2x)³ = 2³ × x³ = 8x³\n5² = 25 cm² e 5³ = 125 cm³",
          meaning:
            "O número elevado conta cópias da base. Um coeficiente fora da potência multiplica a potência; um parêntese coloca o coeficiente dentro da potência.",
          example: "Com x = 2, 2x³ = 2 × 8 = 16, enquanto (2x)³ = 4³ = 64. O parêntese muda qual número é elevado ao cubo.",
        },
        quickGo: q("Quanto é 2⁵?", [
          c("32", true, "2⁵ = 2 × 2 × 2 × 2 × 2 = 32, cinco cópias de 2 multiplicadas."),
          c("10", false, "Isso multiplica 2 por 5. O expoente conta cinco cópias de 2, dando 32."),
          c("25", false, "25 é 5², não 2⁵. A base é 2 e ela é multiplicada cinco vezes."),
          c("64", false, "64 é 2⁶, seis cópias de 2. 2⁵ tem cinco cópias, dando 32."),
        ]),
      },
      {
        heading: "Multiplicar soma as contagens. Dividir subtrai.",
        paragraphs: [
          "Escrever a² × a³ como (a × a)(a × a × a) mostra cinco cópias de a, então a² × a³ = a⁵. Essa propriedade da multiplicação soma os expoentes e só funciona com potências de mesma base: 2³ × 2² = 2⁵, mas 2³ × 3² não pode virar uma única potência porque as cópias são de números diferentes.",
          "A divisão cancela cópias: a⁵ ÷ a² = a³, então aᵐ ÷ aⁿ = aᵐ⁻ⁿ para uma base diferente de zero. Os coeficientes são tratados separadamente das potências: 3a² × 4a³ = 12a⁵ e 8x⁵ ÷ 2x² = 4x³. Uma potência de potência é outra propriedade: (a²)³ significa três grupos de duas cópias, então (aᵐ)ⁿ = aᵐⁿ.",
        ],
        keyTerms: ["propriedade da multiplicação", "potência", "mesma base"],
        question: "Quanto é a² × a³?",
        choices: [
          c("a⁵", true, "Multiplicar potências de mesma base soma os expoentes: 2 + 3 = 5."),
          c("a⁶", false, "Isso multiplica os expoentes. Essa é a regra de potência de potência, não de multiplicação."),
          c("a¹", false, "Isso subtrai os expoentes, que é a regra da divisão, não da multiplicação."),
          c("2a⁵", false, "Não aparece coeficiente no produto. a² × a³ é simplesmente a⁵."),
        ],
        why: "Escreva as cópias: duas cópias seguidas de três cópias formam cinco cópias, então os expoentes se somam.",
        rule:
          "Multiplique potências de mesma base somando os expoentes, divida subtraindo e eleve uma potência a outra potência multiplicando os expoentes.",
        formula: {
          notation:
            "a² × a³ = (a × a)(a × a × a) = a⁵\na⁵ ÷ a² = a³\n(a²)³ = a⁶\n3a² × 4a³ = 12a⁵\n8x⁵ ÷ 2x² = 4x³",
          meaning:
            "A multiplicação junta grupos de cópias, então as contagens se somam. A divisão cancela cópias, então as contagens se subtraem. Uma potência de potência forma vários grupos, então as contagens se multiplicam.",
          example:
            "Com a = 2, a² × a³ = 4 × 8 = 32 = 2⁵, não 2⁶ = 64. A substituição mostra que somar os expoentes está correto para a multiplicação.",
        },
        quickGo: q("Simplifique 5⁴ × 5³ como uma única potência.", [
          c("5⁷", true, "A base 5 é a mesma, então some os expoentes: 4 + 3 = 7."),
          c("5¹²", false, "Isso multiplica os expoentes. A multiplicação soma as contagens de cópias, dando 5⁷."),
          c("5¹", false, "Isso subtrai os expoentes, a regra da divisão. A multiplicação dá 5⁷."),
          c("10⁷", false, "A base continua 5 ao multiplicar potências de 5. Só o expoente muda."),
        ]),
      },
      {
        heading: "Expoentes zero e negativos continuam o padrão.",
        paragraphs: [
          "Para qualquer base diferente de zero, a⁰ = 1. Divida aⁿ por aⁿ: a propriedade da divisão dá a⁰, enquanto o valor é o mesmo número dividido por ele mesmo, que é 1. Por exemplo 5³ ÷ 5³ = 125 ÷ 125 = 1, então 5⁰ = 1. Zero elevado a zero é indefinido, porque dividir por zero não tem sentido.",
          "Um expoente negativo significa um recíproco: a⁻ⁿ = 1/aⁿ para uma base diferente de zero. A propriedade da divisão dá 2² ÷ 2⁵ = 2⁻³, e a mesma divisão é 4 ÷ 32 = 1/8, então 2⁻³ = 1/8. As potências decrescentes 32, 16, 8, 4, 2, 1, 1/2, 1/4 mostram que cada termo é metade do anterior. Um expoente negativo move a potência para baixo do traço da fração; ele não torna o valor negativo.",
        ],
        keyTerms: ["indefinido", "recíproco", "expoente negativo"],
        question: "Quanto é 2⁻³?",
        choices: [
          c("1/8", true, "Um expoente negativo significa o recíproco: 2⁻³ = 1/2³ = 1/8."),
          c("−8", false, "O expoente negativo indica uma divisão, não um sinal negativo. 2⁻³ = 1/8."),
          c("−6", false, "Isso multiplica 2 por −3. Um expoente negativo significa recíproco, então a resposta é 1/8."),
          c("6", false, "Isso multiplica 2 por 3 e ignora o expoente negativo. 2⁻³ = 1/8."),
        ],
        why: "Um expoente negativo significa 1 sobre a potência positiva: 1/2³ = 1/8.",
        rule:
          "Para qualquer base diferente de zero, a⁰ = 1 e a⁻ⁿ = 1/aⁿ, então um expoente negativo significa um recíproco e não um valor negativo.",
        formula: {
          notation:
            "aⁿ ÷ aⁿ = a⁰ = 1\n5³ ÷ 5³ = 125 ÷ 125 = 1\n2² ÷ 2⁵ = 2⁻³ = 4 ÷ 32 = 1/8\n2⁻³ = 1/2³ = 1/8",
          meaning:
            "Dividir potências iguais dá expoente zero, que deve valer 1. Continuar a subtração abaixo de zero dá um expoente negativo, que significa um recíproco.",
          example:
            "As potências de 2 descem: 32, 16, 8, 4, 2, 1, 1/2, 1/4. Cada passo divide por 2, então 2⁻¹ = 1/2 e 2⁻² = 1/4; os valores continuam positivos.",
        },
        quickGo: q("Quanto é 4⁻²?", [
          c("1/16", true, "4⁻² = 1/4² = 1/16. O expoente negativo toma o recíproco do quadrado."),
          c("−16", false, "O expoente é negativo, mas o valor é positivo: 1/4² = 1/16."),
          c("−8", false, "Isso multiplica 4 por −2. Um expoente negativo significa recíproco, não multiplicação."),
          c("1/8", false, "8 é 2³, não 4². 4² = 16, então 4⁻² = 1/16."),
        ]),
      },
      {
        heading: "Um expoente fracionário é uma raiz. Restam duas armadilhas.",
        paragraphs: [
          "Um expoente fracionário significa uma raiz. Se a¹⁄² × a¹⁄² = a¹, então a¹⁄² multiplicado por ele mesmo dá a, logo a¹⁄² = √a para a ≥ 0. Em geral aᵐ⁄ⁿ = (ⁿ√a)ᵐ: o denominador do expoente fracionário dá a raiz e o numerador dá a potência. Por exemplo 16³⁄⁴ = (⁴√16)³ = 2³ = 8 e 27²⁄³ = (³√27)² = 3² = 9. Um expoente fracionário não significa multiplicar pela fração.",
          "Restam duas armadilhas. Primeira, uma potência pertence só à sua base: 2x³ significa 2 × x³, enquanto (2x)³ = 8x³. Segunda, não use uma propriedade de multiplicação com uma adição: a² × a³ = a⁵, mas a² + a³ não é a⁵. Substituir significa colocar um número pequeno no lugar da letra e calcular os dois lados; uma regra que falha em a = 2 não é regra.",
        ],
        keyTerms: ["raiz", "expoente fracionário", "substituir"],
        question: "Quanto é 16¹⁄²?",
        choices: [
          c("4", true, "Um expoente de um meio significa a raiz quadrada, e √16 = 4 porque 4 × 4 = 16."),
          c("8", false, "Isso divide 16 pela metade. Um expoente de um meio significa a raiz quadrada, não metade do número."),
          c("256", false, "Isso eleva 16 ao quadrado. Elevar à potência 2 é diferente do expoente 1/2; √16 = 4."),
          c("32", false, "Isso dobra 16. O expoente 1/2 pede a raiz quadrada, que é 4."),
        ],
        why: "O expoente 1/2 significa a raiz quadrada, e 4 × 4 = 16, então 16¹⁄² = 4.",
        rule:
          "Um expoente fracionário tira uma raiz (o denominador) e aplica uma potência (o numerador), e substituir um número pequeno confere qualquer afirmação sobre expoentes.",
        formula: {
          notation:
            "a¹⁄² = √a\naᵐ⁄ⁿ = (ⁿ√a)ᵐ\n16³⁄⁴ = (⁴√16)³ = 2³ = 8\n27²⁄³ = (³√27)² = 3² = 9",
          meaning:
            "O denominador do expoente fracionário diz qual raiz tomar, e o numerador diz qual potência aplicar. Tirar a raiz primeiro mantém os números pequenos.",
          example:
            "16³⁄⁴ é 8, não 16 × 3/4 = 12. Tire a raiz quarta de 16 para obter 2 e depois eleve 2 ao cubo para obter 8.",
        },
        quickGo: q("Quanto é 81¹⁄²?", [
          c("9", true, "Um expoente de um meio significa a raiz quadrada, e 9 × 9 = 81, então 81¹⁄² = 9."),
          c("40.5", false, "Isso divide 81 pela metade. Um expoente fracionário significa uma raiz, não multiplicar pela fração."),
          c("162", false, "Isso dobra 81. O expoente 1/2 pede a raiz quadrada, que é 9."),
          c("6.561", false, "Isso eleva 81 ao quadrado. O expoente 1/2 tira a raiz quadrada, dando 9."),
        ]),
      },
    ],
    summary: [
      "Você consegue explicar um expoente como contagem de fatores repetidos e calcular uma potência?",
      "Você consegue usar as propriedades de multiplicação, divisão e potência de potência para a mesma base e dizer por que funcionam?",
      "Você consegue explicar por que a⁰ = 1 e por que um expoente negativo dá um recíproco?",
      "Você consegue calcular um expoente fracionário como raiz e potência?",
      "Você consegue perceber uma potência mal colocada ou uma propriedade usada na operação errada e conferir por substituição?",
    ],
  },
};
