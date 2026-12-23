import type { AuthoredLesson } from "../../../lesson-contract";

// Portuguese draft, Batch 44 — powers and exponents.
// All numbers, symbols, IDs and answer keys are unchanged from the English lesson.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "indices-intro",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Matemática, números: potências com expoentes inteiros e fracionários, raízes e propriedades das potências",
    level: "Ensino Fundamental II ao Ensino Médio",
    note:
      "Escopo citado a partir do conteúdo curricular publicado de Matemática para números. A lição deduz as propriedades em vez de pedir memorização e mantém explícita a condição de mesma base. Nenhum texto de programa, livro didático ou lição comercial é reproduzido.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Explicar um expoente como contagem de fatores repetidos. Calcular uma potência sem tratar o expoente como multiplicador.",
      evidence:
        "O aluno diz que 3⁴ é 3 × 3 × 3 × 3 = 81, e não 12, explica por que 2¹⁰ é 1024 e não 20, e lê 2x³ como 2 × x³, e não (2x)³.",
    },
    {
      statement:
        "Usar as propriedades de multiplicação, divisão e potência de potência em expressões com a mesma base. Dizer por que cada propriedade é verdadeira.",
      evidence:
        "O aluno simplifica 3a² × 4a³ para 12a⁵, 8x⁵ ÷ 2x² para 4x³ e (2x³)² × x⁴ para 4x¹⁰, deduz a aritmética dos expoentes escrevendo as cópias e se recusa a juntar 2³ × 3² em uma única potência.",
    },
    {
      statement:
        "Explicar e calcular expoentes zero, negativos e fracionários. Deduzir cada um a partir da propriedade da divisão e do inverso da multiplicação.",
      evidence:
        "O aluno deduz a⁰ = 1 de aⁿ ÷ aⁿ, calcula 2⁻³ como 1/8 e calcula 27²⁄³ como 9 tirando primeiro a raiz cúbica e depois elevando ao quadrado, dizendo qual número é a raiz e qual é a potência.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["order-ops"],
    check: [
      {
        id: "d1",
        question: "Calcule 2 + 3 × 4.",
        answer:
          "14. A multiplicação vem antes da adição aqui. Então 3 × 4 = 12, depois 2 + 12 = 14. Ler da esquerda para a direita daria 20. Essa é a resposta da próxima verificação.",
        targets: ["order-ops"],
      },
      {
        id: "d2",
        question: "Calcule (2 + 3) × 4.",
        answer:
          "20. O parêntese é resolvido primeiro. 2 + 3 = 5, depois 5 × 4 = 20. Um parêntese muda qual operação age primeiro. Nesta lição um parêntese também muda a base de uma potência.",
        targets: ["order-ops"],
      },
    ],
  },

  introduction: {
    hook:
      "Uma folha de papel tem cerca de 0.1 mm de espessura. Dobre-a ao meio dez vezes. A pilha teria 0.1 × 2¹⁰ = 102.4 mm de espessura. Isso é mais ou menos a largura da sua mão. A pilha tem 1024 camadas. Não tem 10 × 2 = 20 camadas. O número 10 escrito em cima do 2 se chama expoente. O expoente conta quantas cópias você multiplica. Então uma duplicação repetida cresce muito mais rápido que uma adição repetida. A mesma notação mostra por que 2⁵ × 2³ = 2⁸. Mas 2⁵ + 2³ é 40. A propriedade da multiplicação junta cópias. A adição não.",
    why:
      "Um expoente não é uma operação nova. É uma forma curta de escrever multiplicação repetida. Por isso as propriedades são simples. Pegue a² × a³. Escrevendo, aparecem cinco cópias de a, então as contagens se somam. Dividir a⁵ por a² cancela duas delas. (a²)³ são três grupos de duas cópias. As propriedades valem só quando a base é a mesma. Cópias de números diferentes não podem ser contadas juntas. Expoentes zero, negativos e fracionários não são três exceções separadas. A potência a⁰ vem de dividir uma potência por ela mesma. A potência a⁻² vem de continuar a subtração abaixo de zero. A potência a¹⁄² vem de perguntar qual número multiplicado por ele mesmo dá a. A lição termina com uma verificação para qualquer afirmação duvidosa. Coloque um número pequeno. Calcule os dois lados.",
  },

  explanation: [
    {
      heading: "O expoente conta cópias. Ele não multiplica.",
      paragraphs: [
        "O símbolo aⁿ significa n cópias de a multiplicadas juntas. Então a⁵ = a × a × a × a × a. O a é a base. A base é o número que está sendo multiplicado. O 5 é o expoente. Outro nome para o expoente é índice, mas em português escolar costuma-se dizer expoente. O expoente conta cópias. Não é um multiplicador. 3⁴ = 3 × 3 × 3 × 3 = 81. Não é 3 × 4 = 12. Do mesmo modo 2¹⁰ = 1024, não 20. Calcular uma potência é obter seu valor. É por isso que as potências crescem tão rápido. Dobrar o expoente eleva o valor ao quadrado, porque a²ⁿ = (aⁿ)². Dobrar um multiplicador só dobra o resultado.",
        "A notação já aparece nas unidades de área e volume. Um quadrado de lado 5 cm tem área 5² = 25 cm². São 5 × 5 quadrados de 1 cm². Um cubo de lado 5 cm tem volume 5³ = 125 cm³. Em álgebra a mesma notação deixa as expressões curtas. O produto x · x · x é x³. A potência pertence só ao número sobre o qual está escrita. Então 2x³ significa 2 × x³. O 2 é o coeficiente. Um coeficiente é o número que multiplica a parte com letras. Um parêntese muda a base. (2x)³ = 8x³, enquanto 2x³ = 2 × x³.",
      ],
    },
    {
      heading: "Multiplicar soma as contagens. Dividir subtrai.",
      paragraphs: [
        "Comece com a² × a³ = (a × a)(a × a × a) = a⁵. Os dois grupos de cópias são escritos um depois do outro. Então suas contagens se somam. Em geral aᵐ × aⁿ = aᵐ⁺ⁿ. Isso vale só quando a base é a mesma. Essa condição não é enfeite. 2³ × 2² = 2⁵. Mas 2³ × 3² não pode ser escrito como uma única potência. As cópias são de números diferentes. Seu valor é 8 × 9 = 72, não 6⁵.",
        "A divisão cancela cópias. Agora divida a⁵ por a². Duas cópias se cancelam e sobram três. Então aᵐ ÷ aⁿ = aᵐ⁻ⁿ, desde que a não seja zero. Os coeficientes são tratados à parte das potências. Um coeficiente não é potência da base. 3a² × 4a³ = (3 × 4)(a² × a³) = 12a⁵. Também 8x⁵ ÷ 2x² = 4x³. Uma potência elevada a outra potência multiplica os expoentes. (a²)³ significa três cópias de a². São seis cópias de a. Então (aᵐ)ⁿ = aᵐⁿ. Essa é uma propriedade diferente da multiplicação. Trocar as duas é o erro mais comum com potências.",
      ],
    },
    {
      heading: "Expoentes zero e negativos continuam o padrão.",
      paragraphs: [
        "A regra é a⁰ = 1 para qualquer base diferente de zero. Não é uma definição inventada para preencher uma lacuna. Divida aⁿ por aⁿ. Isso dá aⁿ⁻ⁿ = a⁰. Por exemplo 5³ ÷ 5³ = 125 ÷ 125 = 1. Então 5⁰ = 1. A base não pode ser zero. 0ⁿ ÷ 0ⁿ dividiria por zero. 0⁰ é indefinido. Um valor é indefinido quando a regra não dá resposta nenhuma. Zero elevado a um expoente negativo é indefinido pela mesma razão.",
        "Um expoente negativo significa um recíproco. Um recíproco é 1 dividido pelo número. Um expoente negativo não é um valor negativo. A propriedade da subtração continua abaixo de zero. 2² ÷ 2⁵ = 2⁻³. A mesma divisão é 4 ÷ 32 = 1/8. Então 2⁻³ = 1/8. Em geral a⁻ⁿ = 1/aⁿ, desde que a não seja zero. O resultado é positivo sempre que a é positivo. As potências decrescentes de 2 mostram o padrão sem álgebra. 32, 16, 8, 4, 2, 1, 1/2, 1/4. Cada termo é metade do anterior. Um expoente negativo move a potência para baixo do traço da fração. Não muda o sinal da resposta.",
      ],
    },
    {
      heading: "Um expoente fracionário é uma raiz. Restam duas armadilhas.",
      paragraphs: [
        "Um expoente fracionário significa uma raiz. Uma raiz é um número que multiplicado por ele mesmo dá a base. A raiz quadrada de a, ao quadrado, dá a. A raiz cúbica de a, ao cubo, dá a. A raiz quarta de a dá a quando usada quatro vezes. Se a¹⁄² × a¹⁄² = a¹, então a¹⁄² vezes ele mesmo dá a. Então a¹⁄² = √a, para a ≥ 0. O denominador da fração é a raiz. O numerador é a potência. Então aᵐ⁄ⁿ = (ⁿ√a)ᵐ. Assim 16³⁄⁴ = (⁴√16)³ = 2³ = 8. A raiz quarta de 16 é 2. Depois 2 ao cubo é 8. Também 27²⁄³ = (³√27)² = 3² = 9. Um expoente fracionário não significa multiplicar pela fração. 16³⁄⁴ é 8, não 12.",
        "Duas armadilhas sobrevivem a todas as propriedades acima. A primeira é onde a potência pertence. 2x³ significa 2 × x³. Mas (2x)³ significa (2x)(2x)(2x) = 8x³. Com x = 2, o primeiro é 16 e o segundo é 64. Um parêntese que falta não é uma diferença pequena. A segunda armadilha é usar uma propriedade na operação errada. Multiplicar dá a² × a³ = a⁵. Mas a² + a³ não é a⁵. Com a = 2, é 4 + 8 = 12, enquanto a⁵ é 32. Quando uma propriedade estiver em dúvida, substitua um número pequeno. Substituir significa colocar um número no lugar da letra. Depois calcule os dois lados. Uma regra que falha em a = 2 não é regra.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "a representa um número, sem unidade; a² representa a ao quadrado, ou a × a. A regra mostra que multiplicar potências de mesma base soma os expoentes, dividir subtrai e uma potência de potência multiplica.",
      notation:
        "a² × a³ = (a·a)(a·a·a) = a⁵   ·   a⁵ ÷ a² = a³   ·   (a²)³ = a⁶   ·   3a² × 4a³ = 12a⁵",
      caption:
        "A primeira linha tem duas cópias e depois três cópias. São cinco no total, então os expoentes se somam. A segunda linha cancela duas das cinco cópias. Sobram três, então os expoentes se subtraem. A terceira linha são três grupos de duas cópias. São seis no total, então os expoentes se multiplicam. O coeficiente 3 × 4 fica separado. Ele conta termos inteiros, não cópias de a.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "A lista mostra potências de 2 decrescentes, com expoente zero igual a 1 e expoente negativo igual a uma divisão.",
      notation:
        "2⁵ 32 · 2⁴ 16 · 2³ 8 · 2² 4 · 2¹ 2 · 2⁰ 1 · 2⁻¹ 1/2 · 2⁻² 1/4   ·   cada termo é o anterior dividido por 2",
      caption:
        "Cada passo divide por 2. Passar de 2¹ força 2⁰ = 1. Depois 2⁻¹ = 1/2 e 2⁻² = 1/4. Os valores continuam positivos. Só o expoente fica negativo. Um expoente negativo registra uma divisão, não um número negativo.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "a representa um número, sem unidade. A regra mostra que um expoente fracionário tira a raiz indicada pelo denominador, como a raiz quadrada, e depois eleva o resultado à potência do numerador.",
      notation:
        "16³⁄⁴ = (⁴√16)³ = 2³ = 8   ·   27²⁄³ = (³√27)² = 3² = 9   ·   aᵐ⁄ⁿ = (ⁿ√a)ᵐ",
      caption:
        "A ordem é uma escolha, não uma regra. Você pode tirar a raiz antes ou depois da potência. Tirar a raiz primeiro mantém os números pequenos. A raiz quarta de 16 é 2, depois 2³ é 8. Elevar primeiro daria a raiz quarta de 4096. É o mesmo 8, mas mais difícil de ver.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Simplifique 3a² × 4a³. Confira o resultado com a = 2.",
      steps: [
        {
          move: "Multiplique os coeficientes: 3 × 4 = 12.",
          why:
            "O coeficiente conta cópias inteiras de a² e a³. Não é potência de a, então a propriedade dos expoentes não mexe nele. Ele se multiplica sozinho.",
        },
        {
          move: "Some os expoentes da mesma base: a² × a³ = a²⁺³ = a⁵.",
          why:
            "Escreva as cópias. (a × a)(a × a × a) são cinco cópias de a. O sinal de multiplicação já juntou os grupos. Então as contagens se somam, e não se multiplicam.",
        },
        {
          move: "Junte as duas partes: 3a² × 4a³ = 12a⁵.",
          why:
            "A expressão é um número vezes uma potência. O coeficiente e a potência se multiplicam, não se somam. Escrever 12a⁵ mantém o coeficiente fora da potência. Era isso que a expressão original significava.",
        },
        {
          move: "Confira com a = 2. O original é 3 × 4 × 4 × 8 = 384. E 12a⁵ é 12 × 32 = 384.",
          why:
            "Uma substituição calcula o original e a resposta separadamente. Um coeficiente errado ou um expoente errado daria dois números diferentes. Não há como esconder isso com uma conta bem feita, porque tanto o 12 quanto o 5 precisam continuar.",
        },
      ],
      answer: "12a⁵",
    },
    {
      id: "w2",
      prompt: "Simplifique (2x³)² × x⁴. Confira o resultado com x = 2.",
      steps: [
        {
          move: "Eleve o coeficiente ao quadrado. Dobre o expoente dentro do parêntese. (2x³)² = 2² × x⁶ = 4x⁶.",
          why:
            "O parêntese faz de 2x³ a base. Então a potência se aplica às duas partes: (2x³)(2x³). O coeficiente é elevado ao quadrado. O expoente é multiplicado, porque três cópias ao quadrado são seis cópias.",
        },
        {
          move: "Multiplique por x⁴: 4x⁶ × x⁴ = 4x⁶⁺⁴ = 4x¹⁰.",
          why:
            "As duas bases agora são x. Então a propriedade da multiplicação soma as contagens. Seis cópias e quatro cópias fazem dez. O coeficiente 4 fica como está. A potência x⁴ não tem coeficiente próprio além de 1.",
        },
        {
          move: "Confira com x = 2. (2 × 8)² = 256, depois 256 × 16 = 4096. E 4 × 2¹⁰ = 4 × 1024 = 4096.",
          why:
            "A confirmação executa as operações originais na ordem original. Isso inclui o parêntese. Então ela pega uma potência na base errada. Também pega um expoente somado em vez de multiplicado.",
        },
      ],
      answer: "4x¹⁰",
    },
    {
      id: "w3",
      prompt: "Calcule 27²⁄³ sem calculadora.",
      steps: [
        {
          move: "Leia o denominador como raiz. 27¹⁄³ = ∛27 = 3, porque 3³ = 27.",
          why:
            "O denominador 3 pergunta qual número ao cubo dá 27. Essa é a raiz cúbica. Encontrá-la primeiro mantém os números pequenos.",
        },
        {
          move: "Leia o numerador como potência. Eleve a raiz à potência 2, então 3² = 9.",
          why:
            "O numerador conta quantas cópias da raiz você multiplica. Raiz primeiro, depois quadrado, dá a mesma resposta. A conta é mais fácil assim.",
        },
        {
          move: "Confira invertendo o expoente. 9³⁄² = (√9)³ = 3³ = 27. Isso devolve a base, então 27²⁄³ = 9 é coerente.",
          why:
            "Os expoentes 2/3 e 3/2 multiplicam para 1. Então um desfaz o outro, e a base precisa voltar. Uma raiz errada ou uma potência errada não voltaria para 27.",
        },
        {
          move: "Diga o resultado: 27²⁄³ = 9. O denominador 3 deu a raiz 3. O numerador 2 deu o quadrado 9.",
          why:
            "Dizer qual parte do expoente deu cada número torna o método reutilizável. O 9 não é coincidência do 27. É a raiz cúbica elevada ao quadrado.",
        },
      ],
      answer: "9",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "a² × a³ = a⁶, porque você multiplica os expoentes quando multiplica potências.",
      whyItFails:
        "O sinal de multiplicação já juntou os dois grupos de cópias. Então as contagens se somam. (a × a)(a × a × a) são cinco cópias, não seis. Multiplicar os expoentes é a regra para potência de potência. (a²)³ = a⁶ é outra expressão. Teste a = 2. Então a² × a³ é 4 × 8 = 32. Isso é 2⁵, não 2⁶ = 64.",
      correction:
        "Some os expoentes quando multiplicar potências de mesma base. Subtraia quando dividir. Multiplique só para potência de potência. Se as três propriedades se misturarem, confira com uma base pequena.",
      contrast: {
        wrong: "a² × a³ = a⁶, então 2² × 2³ = 64",
        right: "a² × a³ = a⁵, então 2² × 2³ = 32",
      },
    },
    {
      id: "m2",
      belief:
        "a⁻² é um número negativo, porque o expoente é negativo.",
      whyItFails:
        "O sinal do expoente registra uma divisão. Não define o sinal do valor. Continue as potências decrescentes de 2. 2⁰ = 1, 2⁻¹ = 1/2 e 2⁻² = 1/4. Todas são positivas. Um expoente negativo move a potência para baixo do traço da fração. Então a⁻² = 1/a². Para uma base positiva, isso é positivo.",
      correction:
        "Reescreva um expoente negativo como recíproco antes de calcular. A regra é a⁻ⁿ = 1/aⁿ. Depois tire o sinal da base, não do expoente. Uma base negativa elevada a expoente par é positiva. Essa é uma regra separada sobre a base.",
      contrast: {
        wrong: "2⁻² = −4, porque o expoente é negativo",
        right: "2⁻² = 1/2² = 1/4, que é positivo",
      },
    },
    {
      id: "m3",
      belief:
        "2a³ = (2a)³, porque a potência se aplica ao termo inteiro.",
      whyItFails:
        "Uma potência pertence só ao número sobre o qual está escrita. Em 2a³ a base é a. O coeficiente 2 fica fora da potência. Em (2a)³ o parêntese faz de 2a a base. Então o 2 também é elevado ao cubo. Com a = 2, 2a³ é 2 × 8 = 16. E (2a)³ é 4³ = 64.",
      correction:
        "Escreva o parêntese sempre que o coeficiente estiver dentro da potência. Leia 2a³ como 2 × a³. Leia (2a)³ como 2³ × a³ = 8a³. Colocar um valor mostra a diferença na hora.",
      contrast: {
        wrong: "2a³ = (2a)³ = 8a³",
        right: "2a³ = 2 × a³, enquanto (2a)³ = 8a³",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Escreva 5⁴ × 5³ como uma única potência.",
      hint:
        "A base é a mesma nos dois fatores. Conte as cópias de 5: quatro na primeira potência e três na segunda.",
      answer:
        "5⁷. As cópias são 5 × 5 × 5 × 5 e 5 × 5 × 5, sete no total, então os expoentes se somam: 4 + 3 = 7. O valor é 78,125, que é 5⁷.",
      feedback: {
        correct:
          "Você somou as contagens porque as bases eram iguais, que é exatamente o que a propriedade da multiplicação diz.",
        incorrect:
          "Some os expoentes em vez de multiplicá-los: 5⁴ × 5³ = 5⁴⁺³ = 5⁷. Quatro cópias e três cópias fazem sete cópias, enquanto 5¹² seriam quatro grupos de três cópias, uma expressão diferente.",
      },
    },
    {
      id: "p2",
      prompt: "Simplifique 8x⁵ ÷ 2x².",
      hint:
        "Divida os coeficientes separadamente das potências de x e depois subtraia os expoentes, porque a operação é divisão.",
      answer:
        "4x³. Os coeficientes dão 8 ÷ 2 = 4, e as potências dão x⁵⁻² = x³. Confira com x = 2: 8 × 32 = 256 e 2 × 4 = 8, então o quociente é 32, que é 4 × 8 = 4x³.",
      feedback: {
        correct:
          "Você separou o coeficiente da potência e subtraiu os expoentes, depois confirmou o resultado numericamente.",
        incorrect:
          "Divida os coeficientes e subtraia os expoentes: 8 ÷ 2 = 4 e 5 − 2 = 3, então a resposta é 4x³. Multiplicar os expoentes trataria a divisão como potência de potência, o que ela não é.",
      },
    },
    {
      id: "p3",
      prompt: "Calcule 2⁻³ e 16¹⁄².",
      hint:
        "Um expoente negativo significa recíproco, então escreva 2⁻³ como 1/2³ antes de calcular. Um expoente meio significa raiz quadrada.",
      answer:
        "2⁻³ = 1/2³ = 1/8, que é 0.125. 16¹⁄² = √16 = 4, porque 4 × 4 = 16. Nenhuma das respostas é negativa: o expoente negativo registrou uma divisão, e o expoente fracionário registrou uma raiz.",
      feedback: {
        correct:
          "Você reescreveu o expoente negativo como recíproco e o expoente fracionário como raiz antes de fazer qualquer conta.",
        incorrect:
          "Reescreva primeiro: 2⁻³ = 1/2³ = 1/8, não −8, e 16¹⁄² = √16 = 4. O sinal do expoente e o tamanho do expoente fazem trabalhos diferentes.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explique por que a⁰ = 1, para a ≠ 0. Explique por que a⁻² = 1/a². Use a propriedade da divisão e um exemplo numérico em cada caso.",
      modelAnswer:
        "Comece com a propriedade da divisão, aᵐ ÷ aⁿ = aᵐ⁻ⁿ. Ela vale para a ≠ 0, porque dividir por zero é indefinido. Se m e n são iguais, a propriedade dá aⁿ ÷ aⁿ = aⁿ⁻ⁿ = a⁰. Escreva essa divisão. É um número dividido por ele mesmo, que é 1. Então a⁰ deve ser 1. Por exemplo 5³ ÷ 5³ = 125 ÷ 125 = 1. A propriedade dá 5³⁻³ = 5⁰. Então 5⁰ = 1. Agora divida uma potência menor por uma maior. a² ÷ a⁴ = a²⁻⁴ = a⁻². Escrita por extenso, a divisão cancela duas cópias e deixa 1/a². Então a⁻² = 1/a². Por exemplo 3² ÷ 3⁴ = 9 ÷ 81 = 1/9. A propriedade dá 3⁻², então 3⁻² = 1/9. Um expoente negativo vem de subtrair um expoente maior de um menor. Ele registra um recíproco. Não é um valor negativo.",
      marking: [
        "Diz a propriedade da divisão e a condição a ≠ 0.",
        "Deduz a⁰ de aⁿ ÷ aⁿ e dá um exemplo numérico como 5³ ÷ 5³ = 1.",
        "Deduz a⁻² de uma potência menor dividida por uma maior, ou continuando o padrão abaixo de zero.",
        "Dá um exemplo numérico como 3⁻² = 1/9 e diz que o valor é positivo, não negativo.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Simplifique 4x² × 3x⁵.",
      modelAnswer: "12x⁷",
      marking: [
        "Multiplica os coeficientes: 4 × 3 = 12.",
        "Soma os expoentes da mesma base: 2 + 5 = 7, dando 12x⁷.",
      ],
      check: { accepted: ["12x^7", "12x⁷", "12 x^7", "12x7"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Calcule 27²⁄³.",
      modelAnswer: "9",
      marking: [
        "Tira primeiro a raiz cúbica: 27¹⁄³ = 3.",
        "Eleva a raiz ao quadrado: 3² = 9.",
      ],
      check: { accepted: ["9"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Um boato começa com uma pessoa. A cada hora, cada pessoa que ouviu na hora anterior conta para três novas pessoas. Escreva o número de pessoas que ouvem na hora n como potência. Quantas ouvem na hora 4, e quantas pessoas no total já ouviram até então, incluindo a primeira? Depois de quantas horas o número que ouve em uma hora passa de 100 pela primeira vez? Explique por que a resposta não é 3n. Explique por que o total não é 3⁵.",
      whyItTransfers:
        "A lição calcula potências isoladas e simplifica expressões algébricas. Aqui o aluno precisa modelar um processo com potência, calcular uma hora e um total acumulado, encontrar a primeira hora que cruza um limite e explicar dois erros diferentes — tratar o crescimento como linear e tratar o total acumulado como a potência seguinte. As propriedades das potências são familiares; montar a expressão e separar a contagem por hora do total acumulado são novidades.",
      answer:
        "A hora 0 tem 1 = 3⁰ pessoa, a hora 1 tem 3 = 3¹, a hora 2 tem 9 = 3², então a hora n tem 3ⁿ novos ouvintes. A hora 4 tem 3⁴ = 81. O total até a hora 4 é 1 + 3 + 9 + 27 + 81 = 121, que é (3⁵ − 1)/2. A hora 4 dá 81, abaixo de 100, e a hora 5 dá 3⁵ = 243, acima de 100, então o número por hora passa de 100 na hora 5. A resposta não é 3n: na hora 4 isso seria 12, porque soma três a cada hora em vez de multiplicar por três os ouvintes da hora anterior. O total não é 3⁵ = 243: esse é o número que ouve só na hora 5, enquanto o total conta todas as horas incluindo a primeira, então é 121.",
      marking: [
        "Escreve o número por hora como 3ⁿ, identificando 3 como multiplicador e n como número de horas.",
        "Calcula 3⁴ = 81 para a hora 4.",
        "Soma as horas até 121, ou usa (3⁵ − 1)/2, e distingue o total acumulado da contagem por hora.",
        "Encontra a hora 5 como a primeira acima de 100 (243) e explica por que 3n e 3⁵ estão errados para perguntas diferentes.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Escreva a⁵ ÷ a² como uma única potência e diga qual operação os expoentes sofrem.",
      answer:
        "a³, porque cinco cópias de a divididas por duas cópias cancelam duas e deixam três. Os expoentes são subtraídos: 5 − 2 = 3.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Quanto é 7⁰, e por que não é 0?",
      answer:
        "7⁰ = 1. Dividir 7ⁿ por 7ⁿ dá 7ⁿ⁻ⁿ = 7⁰, e um número diferente de zero dividido por ele mesmo é 1. O valor não é 0 porque o expoente conta cópias; zero cópias de um fator deixam o elemento neutro da multiplicação, 1, e não nada.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Calcule 25¹⁄² e 8¹⁄³.",
      answer:
        "25¹⁄² = √25 = 5, porque 5² = 25. 8¹⁄³ = ∛8 = 2, porque 2³ = 8. O denominador do expoente fracionário é a raiz.",
      when: "month-later",
    },
  ],

  summary: [
    "aⁿ significa n cópias de a multiplicadas juntas. O expoente conta cópias. Não é um multiplicador, então 3⁴ = 81, não 12.",
    "Multiplicar potências de mesma base soma os expoentes. Dividir subtrai. Potência de potência multiplica. Bases diferentes não podem ser juntadas.",
    "a⁰ = 1 para a ≠ 0, porque aⁿ ÷ aⁿ = 1. E a⁻ⁿ = 1/aⁿ. Então um expoente negativo significa recíproco. Não significa valor negativo.",
    "aᵐ⁄ⁿ = (ⁿ√a)ᵐ. O denominador é a raiz. O numerador é a potência. Então 27²⁄³ = 9.",
    "Uma potência pertence só à sua base. 2x³ = 2 × x³, enquanto (2x)³ = 8x³. Se uma propriedade estiver em dúvida, coloque um número pequeno. Depois calcule os dois lados.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Toda potência também é escrita em palavras na frase ao redor (a elevado a 5, a raiz cúbica de 27), e cada expansão é dada como lista de fatores, para que nenhuma resposta dependa de ler a posição de um sobrescrito.",
    },
    {
      need: "low-vision",
      alternative:
        "Potências e raízes aparecem no texto de leitura no tamanho escolhido pelo aluno, e as três propriedades são repetidas como lista simples, não só dentro de um diagrama ou rótulo pequeno.",
    },
    {
      need: "dyslexia",
      alternative:
        "Cada propriedade é escrita em sua própria linha com a condição de mesma base ao lado, e a verificação numérica é uma rotina de dois passos: substituir um valor pequeno, calcular os dois lados, comparar.",
    },
    {
      need: "motor",
      alternative:
        "Todas as respostas de prática e avaliação são digitadas. Nenhum arrastar, desenhar ou selecionar sobrescrito é necessário para mostrar o método.",
    },
    {
      need: "no-audio",
      alternative:
        "O ensino da lição está totalmente em texto. O vídeo opcional do plano não é necessário para nenhum objetivo, e seu status de legenda é marcado como desconhecido em vez de descrito como legendado.",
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
        "Todas as explicações, exemplos, práticas, avaliações e a transferência sobre a propagação do boato são originais da OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Escopo citado a partir do conteúdo curricular publicado de Matemática para números: potências com expoentes inteiros e fracionários.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Equipa curricular OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-09",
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
