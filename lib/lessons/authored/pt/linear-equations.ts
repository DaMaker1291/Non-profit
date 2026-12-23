import type { AuthoredLesson } from "../../../lesson-contract";
import { MATHS_LINEAR_EQUATIONS as EN } from "../maths-linear-equations";

// Batch 44 — versão portuguesa provisória de linear-equations.
// Variante: português do Brasil (pt-BR).
export const PORTUGUESE_LESSON: AuthoredLesson = {
  ...EN,
  authors: [
    {
      author: "Equipa curricular OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-04",
      method: "ai-assisted-then-edited",
    },
  ],
  curriculum: {
    reference: "BNCC e Aprendizagens Essenciais: equações do 1.º grau e resolução de equações",
    level: "Anos finais do ensino fundamental ao início do ensino médio",
    note: "Escopo citado a partir do conteúdo publicado de matemática GCSE. Nenhum texto de currículo ou livro didático é reproduzido.",
  },
  objectives: [
    {
      statement:
        "Resolver uma equação que precisa de dois passos. Desfazer os passos na ordem inversa. Dizer por que cada passo vai nos dois lados do sinal de igual.",
      evidence:
        "Para 4x − 7 = 17, o aluno soma 7 aos dois lados e depois divide os dois lados por 4, obtendo x = 6 e verificando por substituição.",
    },
    {
      statement:
        "Resolver uma equação com x nos dois lados. Reunir os termos com x num lado. Reunir os números no outro lado.",
      evidence:
        "Para 5x + 3 = 2x + 18, o aluno subtrai 2x e depois 3, obtém 3x = 15 e explica por que a equação continua equilibrada.",
    },
    {
      statement:
        "Montar uma equação a partir de uma história. Resolvê-la. Dizer o que a resposta significa na história.",
      evidence:
        "Para um plano de celular com taxa fixa e valor por minuto, o aluno forma uma equação, resolve e indica o número de minutos com unidades.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["algebra-expressions"],
    check: [
      {
        id: "d1",
        question: "Simplifique 3x + 2x − 4.",
        answer:
          "5x − 4. Os termos semelhantes 3x e 2x se combinam em 5x. A constante −4 não pode se juntar a um termo com x, então fica. Uma constante é um número sem letra.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d2",
        question: "Desenvolva 3(x + 2).",
        answer:
          "3x + 6. O 3 multiplica os dois termos dentro do parêntese. Não multiplica o x sozinho.",
        targets: ["algebra-expressions"],
      },
    ],
  },
  introduction: {
    hook:
      "Maya compra três cadernos e uma caneta de £5 e paga £20 no total. Quanto custa cada caderno? Tente alguns preços se quiser; a álgebra chega mais rápido. Se cada caderno custa x libras, x é a incógnita: o valor que ainda falta descobrir. O total dá 3x + 5 = 20. Desfaça os dois passos que formaram o lado esquerdo: subtraia 5 e divida por 3. Cada caderno custa £5. Os mesmos dois movimentos resolvem toda equação desse formato.",
    why:
      "Uma equação afirma que dois lados têm o mesmo valor, como uma balança em equilíbrio. Se você mudar só um lado, a igualdade deixa de valer. Resolver é deixar a incógnita sozinha: faça a mesma operação nos dois lados em cada passo e desfaça os passos na ordem inversa. A expressão foi montada multiplicando x por 3 e depois somando 5, então a adição sai primeiro. Esta lição também cobre incógnitas nos dois lados, parênteses e a verificação por substituição.",
  },
  explanation: [
    {
      heading: "Uma equação é um equilíbrio, e todo movimento precisa mantê-lo",
      paragraphs: [
        "3x + 5 é uma expressão. Uma expressão não tem sinal de igual. Ela é formada a partir de x em dois movimentos. Primeiro multiplique x por 3. Depois some 5. A equação 3x + 5 = 20 diz que o resultado é 20. Para encontrar x, volte pelo caminho que veio. A operação que desfaz outra é sua inversa. Subtraia 5 dos dois lados para desfazer a adição. Depois divida os dois lados por 3 para desfazer a multiplicação. Cada movimento age sobre um lado inteiro. Não é um símbolo pulando o sinal de igual: se você subtrair 5 só do lado esquerdo, esse lado muda de valor e a equação quebra.",
        "Uma equação diz que duas expressões são iguais. Então a mesma operação vai nos dois lados. Some 7 aos dois lados de 4x − 7 = 17. Você obtém 4x = 24. Os lados continuam iguais, porque os dois cresceram na mesma quantidade. Divida os dois lados por 4. Você obtém x = 6. Isso não é um conjunto de regras. É como um equilíbrio se comporta. Vale para somar e subtrair. Vale para multiplicar e dividir também. O número pelo qual você divide não pode ser zero.",
      ],
    },
    {
      heading: "Desfaça as operações na ordem inversa",
      paragraphs: [
        "A ordem importa. Em 2x + 9 = 21, x foi multiplicado por 2. Depois 9 foi somado. A adição veio por último, então sai primeiro. Subtraia 9 dos dois lados. Você obtém 2x = 12. Divida por 2. Você obtém x = 6. Divida por 2 primeiro e você obtém x + 4,5 = 10,5. Isso ainda é verdade. Mas x não está sozinho. Você depois subtrai 4,5, e os números ficam mais difíceis.",
        "O mesmo raciocínio trata de um sinal de menos e de um coeficiente negativo. Um coeficiente é o número na frente de x. Em 5 − 2x = 11, o termo com x está sendo subtraído. Some 2x aos dois lados. Esse costuma ser o primeiro movimento limpo. Você obtém 5 = 11 + 2x. Subtraia 11 dos dois lados para obter −6 = 2x. Divida por 2 para obter x = −3. Mais de um caminho pode funcionar. Todo caminho precisa manter o equilíbrio. Todo caminho precisa terminar com a incógnita sozinha. Um caminho que deixa x na resposta não terminou.",
      ],
    },
    {
      heading: "Incógnitas nos dois lados: reúna primeiro os termos com x",
      paragraphs: [
        "Quando x aparece nos dois lados, junte os termos com x num lado. Junte os números no outro. Considere 5x + 3 = 2x + 18. Subtraia 2x dos dois lados. Você obtém 3x + 3 = 18. Subtraia 3. Você obtém 3x = 15. Divida por 3. Você obtém x = 5. Por que subtrair 2x e não 5x? Os dois são permitidos. Subtrair o termo menor com x deixa um termo com x positivo. Isso costuma ser mais fácil. Qualquer escolha está certa se a aritmética estiver certa.",
        "Um parêntese agrupa termos numa quantidade. Ele acrescenta um passo, não uma regra nova. Considere 3(x + 2) = 15. Você pode desenvolver primeiro. Isso dá 3x + 6 = 15, e depois resolve. Ou divida os dois lados por 3 primeiro. Isso dá x + 2 = 5. Os dois caminhos estão corretos. Desenvolva quando o parêntese estiver confuso, ou quando os dois lados tiverem parênteses. Divida primeiro quando o fator dividir o outro lado exatamente. Escolha olhando os números. Não execute uma rotina toda vez.",
      ],
    },
    {
      heading: "Substitua de volta: a verificação faz parte da solução",
      paragraphs: [
        "Uma solução é um valor que torna a equação original verdadeira. Você encontrou x = 5 para 3x + 5 = 20. Coloque 5 no lado esquerdo da original. Colocar um número no lugar da letra se chama substituição. 3 × 5 + 5 = 15 + 5 = 20. Isso confere com o lado direito. A verificação leva segundos e pega um erro de sinal, um erro de conta e um erro ao reunir termos. Importa mais quando a equação veio de uma história. A álgebra pode estar certa enquanto a equação descreve a coisa errada.",
        "A verificação também mostra por que 'passa para o outro lado e troca o sinal' não basta. Esse conselho funciona para um termo que está sendo somado ou subtraído. Subtrair um termo dos dois lados parece um movimento para o outro lado. Mas não descreve uma multiplicação nem uma divisão. Não dá motivo para o movimento. Nomeie a operação. Diga por que ela vai nos dois lados. Assim você resolve equações para as quais o atalho nunca foi feito.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x representa a massa de cada sacola, sem unidade. A notação mostra que tirar 5 dos dois pratos dá 3x = 15 e repartir por 3 dá x = 5.",
      notation: "3x + 5 = 20  →  3x = 15  →  x = 5",
      caption:
        "Cada seta é uma operação nos dois lados. O equilíbrio vale em cada passo. Então a última equação descreve o mesmo x que a primeira.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x representa a massa de cada sacola, sem unidade. A regra mostra que subtrair 2x e 3 dos dois lados deixa 3x = 15, então x = 5.",
      notation: "5x + 3 = 2x + 18  →  3x + 3 = 18  →  3x = 15  →  x = 5",
      caption:
        "Subtraia 2x dos dois lados. O termo com x sai do lado direito, e a igualdade continua. O que resta é uma equação de dois passos.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x representa a massa de cada sacola, sem unidade. A regra mostra que 3(x + 2) = 15 se resolve dividindo por 3, o que dá x + 2 = 5 e x = 3.",
      notation: "3(x + 2) = 15  →  3x + 6 = 15  →  x = 3   ·   ou   x + 2 = 5  →  x = 3",
      caption:
        "Os dois caminhos parecem diferentes, mas usam o equilíbrio. O caminho mais curto é uma escolha sobre os números. Não é uma regra diferente.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Resolva 4x − 7 = 17.",
      steps: [
        {
          move: "Some 7 aos dois lados: 4x = 24.",
          why:
            "A expressão foi formada multiplicando por 4 e depois subtraindo 7. Somar 7 desfaz a subtração. Fazer isso nos dois lados mantém o equilíbrio.",
        },
        {
          move: "Divida os dois lados por 4: x = 6.",
          why:
            "Dividir por 4 desfaz a multiplicação por 4. A incógnita está sozinha agora, então seu valor é 6.",
        },
        {
          move: "Verifique por substituição: 4 × 6 − 7 = 24 − 7 = 17.",
          why:
            "Esse é o lado direito da original. Então o valor satisfaz a equação. Uma verificação que refaz o outro lado prova a resposta. Faz mais do que repetir a conta.",
        },
      ],
      answer: "x = 6",
    },
    {
      id: "w2",
      prompt: "Resolva 5x + 3 = 2x + 18.",
      steps: [
        {
          move: "Subtraia 2x dos dois lados: 3x + 3 = 18.",
          why:
            "Reunir os termos com x num lado dá a forma de dois passos que você já sabe resolver. Subtrair 2x é uma operação sobre cada lado inteiro.",
        },
        {
          move: "Subtraia 3 dos dois lados: 3x = 15.",
          why:
            "O 3 agora é o único passo que resta no termo com x. Subtraí-lo deixa 3x sozinho.",
        },
        {
          move: "Divida os dois lados por 3: x = 5.",
          why:
            "O coeficiente é o número na frente de x. Dividir por ele deixa x sozinho. A solução é 5.",
        },
        {
          move: "Verifique: 5 × 5 + 3 = 28 e 2 × 5 + 18 = 28.",
          why:
            "Os dois lados da original dão 28. Então x = 5 satisfaz a equação, e a conta concorda.",
        },
      ],
      answer: "x = 5",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief:
        "Você pode subtrair um número de um lado e depois fazer a mesma coisa mais tarde.",
      whyItFails:
        "O sinal de igual diz que os dois lados têm o mesmo valor em cada passo. Mude um lado sozinho e isso fica falso. A equação que você resolve depois é outra equação. A resposta pode parecer limpa. Não satisfaz a original.",
      correction:
        "Faça cada operação nos dois lados inteiros. Escreva-a nos dois lados na sua conta. Uma verificação por substituição mostra logo um movimento de um lado só.",
      contrast: {
        wrong: "3x + 5 = 20, então 3x = 20 e x = 20/3",
        right: "3x + 5 = 20, então 3x = 15 e x = 5",
      },
    },
    {
      id: "m2",
      belief:
        "Quando um termo passa para o outro lado do sinal de igual, ele sempre troca de sinal. Essa é a regra.",
      whyItFails:
        "Mudar de lado não é uma operação. A regra é que a mesma operação vai nos dois lados. Pegue um termo somado. Subtraí-lo dos dois lados parece um movimento com troca de sinal. É por isso que o atalho dura. Não explica divisão, multiplicação ou parênteses. Não dá motivo para verificar.",
      correction:
        "Nomeie a operação inversa. Aplique-a aos dois lados. 'Subtraia 5 dos dois lados' é um motivo. 'Passe o 5 para o outro lado' só descreve o resultado.",
      contrast: {
        wrong: "passe o 2x para o outro lado e troque o sinal, então 5x + 2x = 18 + 3",
        right: "subtraia 2x dos dois lados, então 3x + 3 = 18",
      },
    },
    {
      id: "m3",
      belief: "3(x + 2) significa 3x + 2, porque o 3 só multiplica o x.",
      whyItFails:
        "O parêntese agrupa x + 2 como uma quantidade. O 3 multiplica essa quantidade inteira. Desenvolver dá 3x + 6. Se esquecer o 6, a equação muda. A resposta então falha na verificação.",
      correction:
        "Multiplique cada termo dentro do parêntese pelo fator de fora. Tente x = 1 para ver a diferença. 3(1 + 2) = 9. Mas 3 × 1 + 2 = 5.",
      contrast: {
        wrong: "3(x + 2) = 3x + 2",
        right: "3(x + 2) = 3x + 6",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Resolva 2x + 9 = 21.",
      hint:
        "O 9 foi somado por último, então desfaça primeiro. Subtraia 9 dos dois lados e depois divida por 2.",
      answer: "2x = 12, então x = 6. Verifique: 2 × 6 + 9 = 21.",
      feedback: {
        correct:
          "Você desfez a adição antes da multiplicação e verificou o valor na equação original.",
        incorrect:
          "Subtraia 9 dos dois lados primeiro. Dividir antes de remover o 9 deixa uma fração e não isola x.",
      },
    },
    {
      id: "p2",
      prompt: "Resolva 7x − 4 = 3x + 12.",
      hint:
        "Subtraia 3x dos dois lados para reunir os termos com x, depois cuide da constante.",
      answer:
        "Subtraia 3x: 4x − 4 = 12. Some 4: 4x = 16. Divida por 4: x = 4. Verifique: 7 × 4 − 4 = 24 e 3 × 4 + 12 = 24.",
      feedback: {
        correct:
          "Você reuniu primeiro os termos com a incógnita e manteve a equação equilibrada nas duas operações.",
        incorrect:
          "Subtraia 3x dos dois lados primeiro, obtendo 4x − 4 = 12. Depois some 4 e divida por 4.",
      },
    },
    {
      id: "p3",
      prompt: "Resolva 2(x + 3) = 14.",
      hint:
        "Você pode dividir os dois lados por 2 primeiro, ou desenvolver o parêntese. Escolha um caminho e verifique o resultado.",
      answer:
        "Dividir por 2 dá x + 3 = 7, então x = 4. Outra forma, desenvolver dá 2x + 6 = 14, depois 2x = 8 e x = 4. Verifique: 2(4 + 3) = 14.",
      feedback: {
        correct:
          "Você usou um caminho válido e verificou o valor dentro do parêntese original.",
        incorrect:
          "Se você desenvolver, multiplique os dois termos por 2: 2x + 6, não 2x + 3. Dividir os dois lados por 2 primeiro evita esse deslize.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Diga por que o 5 sai dos dois lados antes da divisão por 3. Diga por que a resposta precisa ser verificada por substituição.",
      modelAnswer:
        "A expressão 3x + 5 foi formada em dois passos. Primeiro x foi multiplicado por 3. Depois 5 foi somado. Para desfazer a construção, inverta primeiro o último passo. Subtraia 5 dos dois lados. Isso dá 3x = 15. Depois divida os dois lados por 3. Isso dá x = 5. Subtrair só do lado esquerdo quebraria o equilíbrio. Então a mesma operação vai nos dois lados. Substitua x = 5 na original. 3 × 5 + 5 = 20. Isso prova que o valor satisfaz a equação. Faz mais do que caber na equação reorganizada.",
      marking: [
        "Explica que as operações são desfeitas na ordem inversa por causa da ordem em que a expressão foi formada.",
        "Diz que a mesma operação é aplicada aos dois lados para preservar a igualdade.",
        "Obtém x = 5 e mostra a equação intermediária 3x = 15.",
        "Verifica substituindo na equação original e mostra que os dois lados dão 20.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Resolva 6x − 5 = 25.",
      modelAnswer: "x = 5",
      marking: [
        "Some 5 aos dois lados para obter 6x = 30.",
        "Divide os dois lados por 6 para obter x = 5.",
      ],
      check: { accepted: ["x = 5", "x=5", "5"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Resolva 4x + 7 = 2x + 19.",
      modelAnswer: "x = 6",
      marking: [
        "Subtrai 2x dos dois lados para obter 2x + 7 = 19.",
        "Subtrai 7 e divide por 2 para obter x = 6.",
      ],
      check: { accepted: ["x = 6", "x=6", "6"] },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Um plano de celular custa £25 por mês mais £0,10 por minuto de chamada. Um segundo plano custa £40 por mês mais £0,05 por minuto. Depois de quantos minutos os dois planos custam o mesmo, e qual é esse custo?",
      whyItTransfers:
        "A lição resolve equações com coeficientes numéricos. Aqui o aluno precisa formar as duas expressões a partir de uma tarifa, igualá-las, resolver a equação resultante com decimais num lado e depois interpretar a solução como número de minutos e custo. A estrutura é a mesma, mas a equação e o significado da resposta não são dados.",
      answer:
        "Seja m o número de minutos. O primeiro plano custa 25 + 0,10m e o segundo custa 40 + 0,05m. Iguale: 25 + 0,10m = 40 + 0,05m. Subtraia 0,05m: 25 + 0,05m = 40. Subtraia 25: 0,05m = 15. Divida por 0,05: m = 300. O custo é 25 + 0,10 × 300 = £55, e o segundo plano dá 40 + 0,05 × 300 = £55, então os dois concordam em 300 minutos e £55.",
      marking: [
        "Forma as duas expressões corretamente, com a taxa fixa e o valor por minuto multiplicado pelo número de minutos.",
        "Iguala as expressões e reúne os termos com a variável num lado.",
        "Resolve corretamente para 300 minutos, lidando com o coeficiente decimal.",
        "Interpreta a solução com unidades e verifica o custo nos dois planos.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Resolva 2x + 7 = 19.",
      answer: "2x = 12, então x = 6.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Resolva 5x − 3 = 2x + 9.",
      answer: "Subtraia 2x: 3x − 3 = 9. Some 3: 3x = 12. Divida por 3: x = 4.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Por que a mesma operação precisa ser aplicada aos dois lados de uma equação?",
      answer:
        "Porque a equação afirma que os dois lados são iguais; mudar só um lado destrói essa igualdade e produz outra equação.",
      when: "month-later",
    },
  ],
  summary: [
    "Uma equação é um equilíbrio. Toda operação vai sobre os dois lados inteiros.",
    "Desfaça os passos na ordem inversa. Para 3x + 5 = 20, subtraia 5 antes de dividir por 3.",
    "Com x nos dois lados, reúna os termos com x num lado. Reúna os números no outro. Depois resolva a equação de dois passos.",
    "Coloque a resposta de volta na equação original. A verificação faz parte da resolução, não é um extra.",
  ],
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada equação é lida em voz alta como uma operação em palavras e em símbolos, e cada passo é escrito em sua própria linha para a sequência não se perder num parágrafo denso.",
    },
    {
      need: "low-vision",
      alternative:
        "O equilíbrio é descrito em palavras e as equações ficam num bloco grande de alto contraste; nenhum significado depende de um expoente pequeno ou de cor.",
    },
    {
      need: "dyslexia",
      alternative:
        "A lição usa um exemplo resolvido por ideia e mantém a operação à esquerda de cada linha, com o motivo escrito separadamente em vez de dentro da equação.",
    },
    {
      need: "motor",
      alternative:
        "Toda a prática é digitada ou selecionada; nenhum arrastar de termos por um equilíbrio é exigido.",
    },
  ],
  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Escrito para a OpenMind.",
      reproduction: "none",
      note: "Todas as explicações, exemplos, práticas e avaliações são originais da OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Escopo citado a partir do conteúdo publicado de matemática GCSE para álgebra.",
      reproduction: "none",
    },
  ],
  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "pt",
      status: "machine",
      translator: "OpenMind research-based Portuguese draft; awaiting native Portuguese teacher check",
      lessonVersion: EN.version,
    },
  ],
};
