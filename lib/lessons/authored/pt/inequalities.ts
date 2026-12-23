import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (pt). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "inequalities",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemática do GCSE, álgebra: inequações lineares, conjuntos-solução na reta numérica, inequações compostas e soluções inteiras",
    "level": "Do Key Stage 3 ao GCSE",
    "note": "Escopo citado com base no conteúdo publicado da disciplina de matemática do GCSE. Todas as explicações, exemplos, práticas, avaliações e a transferência para a van de entregas são originais. Nenhum texto de especificação, livro didático ou exame é reproduzido."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Resolver uma inequação linear e representar seu conjunto-solução na reta numérica.",
      "evidence": "O estudante resolve 4x − 3 ≤ 17 como x ≤ 5, desenha um círculo preenchido em 5 com a seta para a esquerda e verifica que 5 satisfaz a inequação enquanto 6 não satisfaz."
    },
    {
      "statement": "Explicar por que multiplicar ou dividir por um número negativo inverte a inequação e aplicar a regra corretamente.",
      "evidence": "O estudante resolve −3x + 2 > 11 como x < −3, afirma que dividir por −3 inverte a ordem e verifica um valor de cada lado de −3."
    },
    {
      "statement": "Resolver uma inequação composta e listar suas soluções inteiras.",
      "evidence": "O estudante resolve −2 ≤ 2x + 4 < 10 como −3 ≤ x < 3 e lista −3, −2, −1, 0, 1 e 2, excluindo 3 porque o limite superior é estrito."
    },
    {
      "statement": "Transformar uma restrição em palavras em uma inequação e interpretar o resultado no contexto.",
      "evidence": "O estudante modela um orçamento de £20 com uma entrada de £5 e ingressos de £3 como 3n + 5 ≤ 20, resolve n ≤ 5 e afirma que podem ser comprados no máximo cinco ingressos."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Resolva 5x + 4 = 19, mostrando cada operação inversa.",
        "answer": "Subtraia 4 dos dois membros para obter 5x = 15 e depois divida os dois membros por 5 para obter x = 3. A mesma operação é aplicada aos dois membros para manter a equação equilibrada.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d2",
        "question": "Na reta numérica, qual é maior, −2 ou −5?",
        "answer": "−2 é maior porque está à direita de −5. Maior significa mais à direita, então um número negativo mais próximo de zero é maior que um mais distante de zero.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "O que significa ≤ e qual é a diferença em relação a <?",
        "answer": "≤ significa menor ou igual a, então o limite está incluído. < significa estritamente menor que, então o limite não está incluído. Essa diferença decide se o círculo é preenchido ou aberto.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Um elevador pode carregar no máximo 400 kg. Cada caixote pesa 25 kg e o carregador pesa 80 kg. Se o carregador também subir, quantos caixotes inteiros o elevador pode carregar?",
    "why": "Uma equação pede um único valor, enquanto uma inequação pede um intervalo de valores que satisfazem um limite. A resolução funciona como a de uma equação, exceto ao multiplicar ou dividir por um número negativo, o que inverte a ordem e reflete a reta numérica."
  },
  "explanation": [
    {
      "heading": "A solução é um intervalo, não um único número",
      "paragraphs": [
        "Uma inequação compara duas expressões em vez de afirmar que elas são iguais. x > 3 é verdadeira para todo número maior que 3. Portanto, a solução é um conjunto inteiro de números. Na reta numérica, desenhe um círculo aberto em 3. O círculo indica que 3 não está incluído. Uma seta para a direita mostra quais valores satisfazem a condição. Para x ≥ 3, preencha o círculo, pois 3 está incluído. O ponto de fronteira e a direção são dois fatos distintos. Mostre os dois.",
        "Resolva uma inequação com os mesmos passos de uma equação. Considere 4x − 3 ≤ 17. Some 3 aos dois lados: 4x ≤ 20. Divida por 4: x ≤ 5. Somar ou subtrair a mesma quantidade altera os dois lados igualmente. A ordem não muda. Multiplicar ou dividir por um número positivo multiplica os dois lados pelo mesmo fator. Isso também mantém a ordem. Esses passos são seguros pelo mesmo motivo que são seguros em uma equação.",
        "Confira a resposta substituindo valores. Não se limite a reler seus cálculos. Para x ≤ 5, teste 5 e 6. Em x = 5, o lado esquerdo é 17, que é ≤ 17. Em x = 6, é 21, o que não satisfaz. Um valor dentro e um fora testam a fronteira e a seta. Uma resposta que só passa no teste da fronteira pode indicar a direção errada."
      ],
      "taught": {
        "paragraphs": [
          "Uma desigualdade compara duas expressões em vez de dizer que elas são iguais. A afirmação x > 3 é verdadeira para todo número maior que 3, portanto seu conjunto solução é um intervalo inteiro. Na reta numérica, um círculo aberto em 3 marca que a fronteira não está incluída, enquanto uma seta para a direita mostra quais valores satisfazem a desigualdade. Para x ≥ 3, o círculo é preenchido porque 3 está incluído.",
          "Resolva uma desigualdade com os mesmos passos de uma equação: 4x − 3 ≤ 17 torna-se 4x ≤ 20 e, depois, x ≤ 5. Somar ou subtrair a mesma quantidade desloca os dois lados igualmente, e multiplicar ou dividir por um número positivo amplia ou reduz os dois lados na mesma proporção, por isso a ordem se mantém. Confira com valores em vez de reler: x = 5 dá 17 ≤ 17, que é verdadeiro, enquanto x = 6 dá 21, que não é."
        ],
        "keyTerms": [
          "desigualdade",
          "conjunto solução",
          "fronteira"
        ],
        "question": "Resolva 4x − 3 ≤ 17.",
        "choices": [
          {
            "text": "x ≤ 5",
            "correct": true,
            "why": "Some 3 para obter 4x ≤ 20 e depois divida por 4 para obter x ≤ 5."
          },
          {
            "text": "x ≥ 5",
            "correct": false,
            "why": "A desigualdade aponta para o outro lado. Dividir por 4 positivo mantém x ≤ 5; teste x = 0: −3 ≤ 17 é verdadeiro."
          },
          {
            "text": "x ≤ 20",
            "correct": false,
            "why": "Isso interrompe o cálculo antes de dividir por 4. A partir de 4x ≤ 20, divida ambos os lados por 4 para obter x ≤ 5."
          },
          {
            "text": "x ≥ 20",
            "correct": false,
            "why": "É preciso dividir 20 por 4 e a direção se mantém. A solução é x ≤ 5."
          }
        ],
        "why": "Some 3 aos dois lados: 4x ≤ 20. Divida por 4: x ≤ 5.",
        "rule": "Somar ou subtrair a mesma quantidade, ou multiplicar ou dividir por um número positivo, mantém a direção de uma desigualdade; por isso, resolva como uma equação.",
        "formula": {
          "notation": "4x − 3 ≤ 17\n+3: 4x ≤ 20\n÷4: x ≤ 5\nconferir x = 5: 4(5) − 3 = 17 ✓\nconferir x = 6: 4(6) − 3 = 21 ✗",
          "meaning": "A solução é todo valor de um lado da fronteira. Um círculo preenchido em 5 com uma seta para a esquerda mostra x ≤ 5, enquanto um círculo aberto mostra que a fronteira está excluída.",
          "example": "Em x = 5, o lado esquerdo é igual a 17, portanto a fronteira funciona. Em x = 6, ele vale 21, que é maior que 17, portanto valores acima de 5 não satisfazem a desigualdade."
        },
        "quickGo": {
          "prompt": "Resolva 7x + 2 < 30.",
          "choices": [
            {
              "text": "x < 4",
              "correct": true,
              "why": "Subtraia 2 para obter 7x < 28 e depois divida por 7 para obter x < 4."
            },
            {
              "text": "x > 4",
              "correct": false,
              "why": "Dividir por 7 positivo mantém a direção. Teste x = 0: 2 < 30 é verdadeiro, então a seta aponta para a esquerda: x < 4."
            },
            {
              "text": "x < 28",
              "correct": false,
              "why": "Isso interrompe o cálculo antes de dividir por 7. A partir de 7x < 28, divida ambos os lados por 7 para obter x < 4."
            },
            {
              "text": "x ≤ 4",
              "correct": false,
              "why": "O sinal é estrito, então 4 não está incluído. A solução é x < 4, com um círculo aberto em 4."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Multiplicar por um negativo reflete a reta numérica",
      "paragraphs": [
        "A ordem de dois números inverte-se quando multiplicamos ambos por um negativo. Na reta numérica, 2 fica à direita de 1. Mas -2 fica à esquerda de -1. Cada ponto reflete-se em relação ao zero, por isso a reta inteira dá a volta. É por isso que -3x > 9 se torna x < -3. Dividir por -3 inverte a ordem. Multiplicar por -1 faz a mesma coisa.",
        "A regra aplica-se à multiplicação e divisão por um negativo. Não se aplica à adição ou subtração. Adicionar -5 a ambos os lados faz a reta deslizar. Não a inverte. Considere -3x + 2 > 11. Subtraia 2 para obter -3x > 9. Divida por -3 e inverta: x < -3. O primeiro passo mantém a ordem. O segundo passo inverte-a. Ambos os passos devem estar corretos para que o sentido do sinal esteja correto.",
        "Um erro de sinal é fácil de cometer e difícil de ver. Por isso, teste valores de ambos os lados. Tente x = -4, que deve funcionar para x < -3. O lado esquerdo é 12 + 2 = 14, e 14 > 11 é verdadeiro. Tente x = 0, que deve falhar. O lado esquerdo é 2, e 2 > 11 é falso. Uma resposta errada de x > -3 falha imediatamente no teste com -4."
      ],
      "taught": {
        "paragraphs": [
          "Multiplicar ou dividir ambos os lados de uma desigualdade por um número negativo causa uma reflexão: a ordem inverte porque cada ponto reflete em torno do zero. Numa reta numérica, o 2 fica à direita do 1, mas o −2 fica à esquerda do −1, então toda a linha se inverte e você deve inverter o sinal da desigualdade. É por isso que −3x > 9 se torna x < −3 após dividir por −3.",
          "A inversão aplica-se apenas à multiplicação ou divisão por um número negativo, nunca à adição ou subtração. Para −3x + 2 > 11, subtrair 2 mantém a ordem e dá −3x > 9; dividir por −3 inverte-o depois para x < −3. Teste x = −4: −3(−4) + 2 = 14 > 11 é verdade, enquanto x = 0 dá 2 > 11, o que é falso."
        ],
        "keyTerms": [
          "inverter o sinal da desigualdade",
          "reflexão",
          "número negativo"
        ],
        "question": "Resolva −3x + 2 > 11.",
        "choices": [
          {
            "text": "x < −3",
            "correct": true,
            "why": "Subtraia 2: −3x > 9. Divida por −3 e inverte: x < −3."
          },
          {
            "text": "x > −3",
            "correct": false,
            "why": "Dividir por −3 deve inverter o sinal. A solução é x < −3; teste x = −4 dá 14 > 11, o que funciona."
          },
          {
            "text": "x < 3",
            "correct": false,
            "why": "9 ÷ (−3) = −3, não 3. O limite é −3, e o sinal inverte para x < −3."
          },
          {
            "text": "x > 3",
            "correct": false,
            "why": "A divisão dá −3 e o sinal inverte. A solução é x < −3."
          }
        ],
        "why": "Subtraia 2 para obter −3x > 9, depois divida por −3 e inverte o sinal para obter x < −3.",
        "rule": "Multiplique ou divida ambos os lados de uma desigualdade por um número negativo apenas após inverter o sinal da desigualdade; adicionar ou subtrair nunca o inverte.",
        "formula": {
          "notation": "−3x + 2 > 11\n−2: −3x > 9   (a ordem permanece)\n÷ (−3): x < −3   (a ordem inverte)\nverificação x = −4: −3(−4) + 2 = 14 > 11 ✓\nreflexão: 1 < 2 → ×(−1) → −1 > −2",
          "meaning": "Dividir ou multiplicar por um negativo reflete todos os valores em torno do zero, de modo que os lados maior e menor se trocam. Adicionar ou subtrair apenas desloca a reta numérica.",
          "example": "Em −3x + 2 > 11, o primeiro passo subtrai 2 e mantém o sinal; o segundo divide por −3 e o inverte. Testar x = −4 confirma que o lado verdadeiro está abaixo de −3."
        },
        "quickGo": {
          "prompt": "Resolva −2x ≥ 10.",
          "choices": [
            {
              "text": "x ≤ −5",
              "correct": true,
              "why": "Divida por −2 e inverte o sinal: x ≤ −5."
            },
            {
              "text": "x ≥ −5",
              "correct": false,
              "why": "Dividir por −2 inverte o sinal. Teste x = −6: −2(−6) = 12 ≥ 10 é verdade, logo x ≤ −5."
            },
            {
              "text": "x ≤ 5",
              "correct": false,
              "why": "10 ÷ (−2) = −5, não 5. A solução é x ≤ −5."
            },
            {
              "text": "x ≥ 5",
              "correct": false,
              "why": "A divisão dá −5 e o sinal inverte. A solução é x ≤ −5."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Uma inequação composta é um intervalo com dois limites",
      "paragraphs": [
        "Considere −2 ≤ 2x + 4 < 10. Isso diz que a parte central é pelo menos −2 e menor que 10. É um intervalo único, não dois problemas. Aplique cada passo às três partes. Subtraia 4: −6 ≤ 2x < 6. Divida por 2: −3 ≤ x < 3. O limite inferior está incluído e o superior não está. Portanto, os números inteiros param em 2, não em 3.",
        "As duas extremidades podem seguir regras diferentes. Essa diferença é parte da resposta. Preencha o círculo em −3 e deixe-o aberto em 3. Isso corresponde aos símbolos. Suponha que a pergunta dissesse −2 < 2x + 4 ≤ 10. Então −3 estaria fora e 3 estaria dentro. Leia os símbolos com cuidado. Eles mudam quais valores contam.",
        "Quando a variável está no meio, altere todas as três partes. Se você dividir por um número negativo, ambos os sinais se invertem. Então −6 ≤ −2x < 4 torna-se 3 ≥ x > −2. Escreva isso como −2 < x ≤ 3. O intervalo é o mesmo. Cada limite e cada seta mudaram de direção."
      ],
      "taught": {
        "paragraphs": [
          "Uma inequação simultânea, como −2 ≤ 2x + 4 < 10, descreve um intervalo com dois limites. Aplique todas as operações às três partes: subtraia 4 para obter −6 ≤ 2x < 6 e, em seguida, divida por 2 para obter −3 ≤ x < 3. O limite inferior está incluído e o superior não, portanto, as soluções inteiras param em 2.",
          "As duas extremidades podem seguir regras diferentes: −2 < 2x + 4 ≤ 10 resulta em −3 < x ≤ 3, deixando −3 de fora e 3 incluído. Se você dividir por um número negativo, inverta ambos os sinais; por exemplo, −6 ≤ −2x < 4 torna-se 3 ≥ x > −2, que é −2 < x ≤ 3. Cada limite é invertido em conjunto."
        ],
        "keyTerms": [
          "inequação simultânea",
          "intervalo",
          "soluções inteiras"
        ],
        "question": "Resolva −2 ≤ 2x + 4 < 10.",
        "choices": [
          {
            "text": "−3 ≤ x < 3",
            "correct": true,
            "why": "Subtraia 4 das três partes: −6 ≤ 2x < 6. Divida por 2: −3 ≤ x < 3."
          },
          {
            "text": "−3 < x ≤ 3",
            "correct": false,
            "why": "Isso inverte qual extremidade está incluída. Os sinais originais fornecem ≤ em −3 e < em 3."
          },
          {
            "text": "−3 ≤ x ≤ 3",
            "correct": false,
            "why": "O sinal superior é estrito <, portanto, 3 não está incluído. A solução é −3 ≤ x < 3."
          },
          {
            "text": "−3 ≤ x < 6",
            "correct": false,
            "why": "Isso divide apenas a parte do meio e a direita por 2. Divida as três: −3 ≤ x < 3."
          }
        ],
        "why": "Subtraia 4 das três partes e, em seguida, divida as três por 2: −3 ≤ x < 3.",
        "rule": "Aplique todas as operações às três partes de uma inequação simultânea e inverta ambos os sinais de desigualdade se você multiplicar ou dividir por um número negativo.",
        "formula": {
          "notation": "−2 ≤ 2x + 4 < 10\n−4: −6 ≤ 2x < 6\n÷2: −3 ≤ x < 3\ninteiros: −3, −2, −1, 0, 1, 2\naberto em 3, preenchido em −3",
          "meaning": "Todas as três partes mudam juntas, mantendo a expressão do meio entre as duas extremidades. Cada extremidade é incluída apenas se o seu sinal permitir a igualdade.",
          "example": "Para −3 ≤ x < 3, o inteiro −3 funciona por causa de ≤, e o 3 não por causa de <. Os inteiros são −3, −2, −1, 0, 1 e 2."
        },
        "quickGo": {
          "prompt": "Resolva 1 < 3x − 5 ≤ 13 e liste as soluções inteiras.",
          "choices": [
            {
              "text": "2 < x ≤ 6, portanto 3, 4, 5, 6",
              "correct": true,
              "why": "Some 5 a todas as três: 6 < 3x ≤ 18. Divida por 3: 2 < x ≤ 6, portanto os inteiros são 3, 4, 5 e 6."
            },
            {
              "text": "2 ≤ x < 6, portanto 2, 3, 4, 5",
              "correct": false,
              "why": "Os sinais das extremidades estão trocados. O original fornece < em 2 e ≤ em 6, portanto 2 está fora e 6 está dentro."
            },
            {
              "text": "2 < x ≤ 6, portanto 3, 4, 5",
              "correct": false,
              "why": "O 6 está incluído por causa de ≤, portanto a lista de inteiros é 3, 4, 5 e 6."
            },
            {
              "text": "6 < x ≤ 18, portanto 7 a 18",
              "correct": false,
              "why": "Isso para antes de dividir por 3. Dividir as três partes por 3 resulta em 2 < x ≤ 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "A situação decide quais valores fazem sentido",
      "paragraphs": [
        "Uma inequação fornece um intervalo matemático. Um problema real pode permitir apenas parte dele. Ingressos devem ser números inteiros. Um comprimento deve ser positivo. Um tempo não pode ser negativo. O elevador resulta em c ≤ 12.8. Caixas são unidades inteiras, portanto o máximo é 12. A álgebra encontra o limite. A situação diz como interpretá-lo.",
        "Uma boa resposta realiza três tarefas. Escreve a inequação. Resolve-a. Diz o que a resposta significa. 'c ≤ 12.8' sozinho deixa o leitor decidir sobre 0.8 de uma caixa. 'No máximo 12 caixas' responde à pergunta. Termine nomeando a quantidade e a direção do limite.",
        "Observe o limite em si. Atingir o limite exatamente pode contar ou não. 'Não mais que 400 kg' inclui 400. 'Menos que 400 kg' não inclui. Corresponda o símbolo às palavras antes de resolver. Um cálculo correto a partir da inequação errada ainda é uma resposta errada."
      ],
      "taught": {
        "paragraphs": [
          "Uma inequação fornece um intervalo matemático, mas uma situação real pode permitir apenas parte dele: uma restrição como ingressos serem números inteiros, comprimentos positivos ou tempos não negativos limita o intervalo. Para o elevador, 25c + 80 ≤ 400 resulta em c ≤ 12.8; as caixas são um número inteiro, então o máximo é 12 e 13 seriam pesadas demais. A álgebra encontra o limite e a situação diz como interpretá-lo.",
          "Uma resposta completa escreve a inequação, resolve-a e declara o que ela significa, como 'no máximo 12 caixas' em vez de 'c ≤ 12.8'. Observe as palavras de limite: 'não mais que 400 kg' inclui 400, enquanto 'menos que 400 kg' não inclui. Combine o símbolo com as palavras antes de resolver, porque um cálculo correto a partir da inequação errada ainda está errado."
        ],
        "keyTerms": [
          "restrição",
          "número inteiro",
          "limite"
        ],
        "question": "Um elevador pode transportar no máximo 400 kg. As caixas pesam 25 kg e o carregador pesa 80 kg. Qual é o maior número inteiro de caixas?",
        "choices": [
          {
            "text": "12",
            "correct": true,
            "why": "25c + 80 ≤ 400 resulta em c ≤ 12.8, e caixas são inteiras, então o máximo é 12."
          },
          {
            "text": "13",
            "correct": false,
            "why": "13 caixas pesam 325 + 80 = 405 kg, acima do limite de 400 kg. O máximo é 12."
          },
          {
            "text": "12.8",
            "correct": false,
            "why": "12.8 é o limite algébrico, não um número inteiro de caixas. O máximo de caixas inteiras é 12."
          },
          {
            "text": "16",
            "correct": false,
            "why": "16 vem de 400 ÷ 25 e ignora os 80 kg do carregador. Incluindo o carregador resulta em c ≤ 12.8, então 12 caixas."
          }
        ],
        "why": "Resolva 25c + 80 ≤ 400 para obter c ≤ 12.8, então tome o maior número inteiro, 12.",
        "rule": "Uma inequação fornece o intervalo matemático, então a situação real decide quais valores fazem sentido, como números inteiros ou uma quantidade não negativa.",
        "formula": {
          "notation": "25c + 80 ≤ 400\n−80: 25c ≤ 320\n÷25: c ≤ 12.8\ncaixas inteiras: c ≤ 12\nverificar c = 12: 25(12) + 80 = 380 ≤ 400\nverificar c = 13: 25(13) + 80 = 405 > 400",
          "meaning": "A inequação resolvida fornece um intervalo, e o contexto pode reduzi-lo ainda mais, por exemplo, exigindo um número inteiro. Verifique o valor limite na situação original.",
          "example": "No máximo 400 kg inclui 400 kg, então ≤ está correto. A resposta c ≤ 12.8 arredonda para baixo para 12 porque 13 caixas excederiam o limite."
        },
        "quickGo": {
          "prompt": "A entrada para uma excursão escolar custa £5 por aluno e o ônibus custa £40. O orçamento é £160. Qual é o maior número de alunos?",
          "choices": [
            {
              "text": "24",
              "correct": true,
              "why": "Resolva 5n + 40 ≤ 160: então 5n ≤ 120 e n ≤ 24, logo no máximo 24 alunos."
            },
            {
              "text": "32",
              "correct": false,
              "why": "32 vem de 160 ÷ 5 e ignora o ônibus de £40. Subtrair o ônibus resulta em 5n ≤ 120, então n ≤ 24."
            },
            {
              "text": "25",
              "correct": false,
              "why": "25 alunos custam 125 + 40 = 165, acima do orçamento de £160. O maior número é 24."
            },
            {
              "text": "120",
              "correct": false,
              "why": "120 é o dinheiro que sobra para entradas após o ônibus. Divida 120 por 5 para obter 24 alunos."
            }
          ],
          "why": ""
        }
      }
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.number-line",
      "body": "x é o número desconhecido, sem unidade. Um círculo preenchido em 5 com uma seta para a esquerda mostra x ≤ 5; um círculo vazio em 3 com uma seta para a direita mostra x > 3.",
      "notation": "x ≤ 5: círculo preenchido em 5, seta para a esquerda   ·   x > 3: círculo vazio em 3, seta para a direita",
      "caption": "O círculo e a seta são duas afirmações separadas. Um círculo preenchido com a seta apontando para o lado errado descreve um conjunto diferente. Leia ambos a partir dos símbolos."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "x é o número desconhecido, sem unidade. Resolver −3x + 2 > 11 resulta em x < −3: subtrair 2 mantém o sinal, e dividir por −3 inverte-o.",
      "notation": "−3x + 2 > 11   →   −3x > 9   →   x < −3",
      "caption": "Subtrair 2 mantém a direção. Dividir por −3 inverte-a, porque cada ponto atravessa para o outro lado do zero."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x é o número desconhecido, sem unidade. A inequação composta −2 ≤ 2x + 4 < 10 resulta em −3 ≤ x < 3: subtraia 4 de todas as três partes, depois divida por 2.",
      "notation": "−2 ≤ 2x + 4 < 10   →   −6 ≤ 2x < 6   →   −3 ≤ x < 3",
      "caption": "Os números inteiros são −3, −2, −1, 0, 1 e 2. Três é deixado de fora porque o sinal superior é estrito. −3 é incluído porque o sinal inferior permite a igualdade."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "A reta numérica mostra a regra de inversão: multiplicar 1 < 2 por −1 reflete ambos os números em relação ao zero e resulta em −1 > −2.",
      "notation": "1 < 2   ·   multiplicar por −1   ·   −1 > −2",
      "caption": "O número menor torna-se o maior após a reflexão. Cada par de valores reflete da mesma maneira. É por isso que o sinal inverte quando multiplica ou divide por um negativo."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Resolva 4x − 3 ≤ 17 e descreva a solução numa reta numérica.",
      "steps": [
        {
          "move": "Adicione 3 a ambos os lados: 4x ≤ 20.",
          "why": "Adicionar a mesma quantidade a ambos os lados move-os igualmente. A ordem não muda."
        },
        {
          "move": "Divida ambos os lados por 4: x ≤ 5.",
          "why": "Dividir por um número positivo mantém a direção. Ambos os lados diminuem pelo mesmo fator."
        },
        {
          "move": "Desenhe um círculo preenchido em 5 com uma seta apontando para a esquerda.",
          "why": "O círculo preenchido diz que 5 funciona. A seta mostra que valores menores também funcionam."
        },
        {
          "move": "Verifique 5 e 6. 4 × 5 − 3 = 17 funciona. 4 × 6 − 3 = 21 não funciona.",
          "why": "Um valor dentro e um fora testam a fronteira e a seta."
        }
      ],
      "answer": "x ≤ 5"
    },
    {
      "id": "w2",
      "prompt": "Resolva −3x + 2 > 11.",
      "steps": [
        {
          "move": "Subtraia 2 de ambos os lados: −3x > 9.",
          "why": "Subtração é adicionar um negativo. Não inverte a ordem, portanto o sinal permanece."
        },
        {
          "move": "Divida ambos os lados por −3 e inverta o sinal: x < −3.",
          "why": "Dividir por um negativo reflete cada ponto. Por isso, a comparação também deve inverter."
        },
        {
          "move": "Verifique x = −4: 12 + 2 = 14. E 14 > 11 é verdade. Verifique x = 0: 2 > 11 é falso. A fronteira é x = −3, e o lado verdadeiro está abaixo dela.",
          "why": "Um valor em cada lado da fronteira confirma a direção e a posição."
        }
      ],
      "answer": "x < −3"
    },
    {
      "id": "w3",
      "prompt": "Uma viagem escolar custa £5 por aluno para entrada. O autocarro custa £40. O orçamento total é £160. Escreva uma inequação para o número de alunos n. Resolva-a. Indique o maior número possível de alunos.",
      "steps": [
        {
          "move": "Escreva o custo total como 5n + 40 e exija que seja no máximo 160: 5n + 40 ≤ 160.",
          "why": "O custo de entrada cresce com os alunos. O custo do autocarro é fixo. O orçamento define o limite superior."
        },
        {
          "move": "Subtraia 40 de ambos os lados: 5n ≤ 120.",
          "why": "Isto retira a cobrança fixa. O que sobra paga os bilhetes dos alunos. A subtração mantém o sinal."
        },
        {
          "move": "Divida por 5: n ≤ 24.",
          "why": "Dividir por um número positivo mantém a direção. A resposta é o máximo de bilhetes de aluno."
        },
        {
          "move": "O maior número inteiro de alunos é 24, com custo total 5 × 24 + 40 = 160.",
          "why": "Os alunos vêm em números inteiros. Uma verificação na fronteira mostra que o orçamento é usado exatamente."
        }
      ],
      "answer": "5n + 40 ≤ 160, então n ≤ 24; no máximo 24 alunos."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "O sinal inverte apenas quando a variável é negativa.",
      "whyItFails": "O sinal inverte quando multiplica ou divide por um número negativo. Não importa se a variável é negativa. Dividir 4x ≤ 20 por 4 positivo mantém a direção. Dividir −4x ≤ 20 por −4 inverte para x ≥ −5. Olhe para o número pelo qual divide. Não para a resposta.",
      "correction": "Olhe para o número pelo qual multiplica ou divide. Um negativo inverte o sinal. Um positivo deixa-o. Adição e subtração nunca o invertem.",
      "contrast": {
        "wrong": "−4x ≤ 20 torna-se x ≤ −5 porque a resposta é negativa",
        "right": "−4x ≤ 20 torna-se x ≥ −5 porque ambos os lados são divididos por −4"
      }
    },
    {
      "id": "m2",
      "belief": "O círculo é sempre vazio, porque a afirmação é uma inequação.",
      "whyItFails": "O círculo mostra se a própria fronteira conta. Não mostra que a afirmação é uma inequação. Para x ≤ 5, a fronteira 5 satisfaz a inequação, portanto o círculo é preenchido. Para x < 5 não satisfaz, portanto o círculo é vazio. Um círculo vazio excluiria o 5 quando o 5 pertence.",
      "correction": "Combine o círculo com o símbolo. Preencha-o para ≤ ou ≥. Deixe-o vazio para < ou >. Depois teste o valor da fronteira no original.",
      "contrast": {
        "wrong": "x ≤ 5 é desenhado com um círculo vazio em 5",
        "right": "x ≤ 5 é desenhado com um círculo preenchido em 5 e uma seta para a esquerda"
      }
    },
    {
      "id": "m3",
      "belief": "Uma inequação composta pode ser resolvida alterando apenas o meio.",
      "whyItFails": "As duas comparações ligam a parte do meio a ambas as partes externas. Alterar apenas o meio quebra essa ligação. As inequações passam então a descrever um intervalo diferente. Subtrair 4 apenas de 2x em −2 ≤ 2x + 4 < 10 compara as coisas erradas.",
      "correction": "Aplique cada passo a todas as três partes. Se dividir por um negativo, inverta ambos os sinais. Ambas as comparações foram refletidas.",
      "contrast": {
        "wrong": "−2 ≤ 2x + 4 < 10 é resolvido subtraindo 4 apenas de 2x",
        "right": "−2 ≤ 2x + 4 < 10 torna-se −6 ≤ 2x < 6, depois −3 ≤ x < 3"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Resolva 7x + 2 < 30.",
      "hint": "Subtraia 2 de ambos os lados. Depois divida pelo 7 positivo. A direção não deve mudar.",
      "answer": "x < 4",
      "feedback": {
        "correct": "Subtraia 2: 7x < 28. Divida por 7: x < 4. A fronteira 4 é vazia porque o sinal é estrito.",
        "incorrect": "Os passos dão 7x < 28, depois x < 4. Dividir por 7 positivo não inverte o sinal. O círculo em 4 é vazio porque o sinal é <, não ≤."
      }
    },
    {
      "id": "p2",
      "prompt": "Resolva −2x ≥ 10.",
      "hint": "Divida ambos os lados por −2. Decida a direção antes de escrever a resposta.",
      "answer": "x ≤ −5",
      "feedback": {
        "correct": "Dividir por um negativo inverte a ordem. Portanto −2x ≥ 10 torna-se x ≤ −5. Verifique x = −6. −2 × −6 = 12, e 12 ≥ 10 é verdade.",
        "incorrect": "Dividir por −2 inverte o sinal. A resposta é x ≤ −5, não x ≥ −5. A verificação em x = −6 funciona. A verificação em x = 0 falha."
      }
    },
    {
      "id": "p3",
      "prompt": "Resolva 1 < 3x − 5 ≤ 13. Liste as soluções inteiras.",
      "hint": "Adicione 5 a todas as três partes. Depois divida todas as três por 3. Note quais extremidades são incluídas.",
      "answer": "2 < x ≤ 6, então as soluções inteiras são 3, 4, 5 e 6.",
      "feedback": {
        "correct": "Adicionar 5 resulta em 6 < 3x ≤ 18. Dividir por 3 resulta em 2 < x ≤ 6. A extremidade inferior está fora e a superior está dentro.",
        "incorrect": "Todas as partes devem mudar. 1 + 5 < 3x ≤ 13 + 5 resulta em 6 < 3x ≤ 18. Depois 2 < x ≤ 6. Os inteiros começam em 3, porque 2 está fora. Incluem 6, porque ≤ inclui-o."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Resolva −5x ≥ 20.",
      "modelAnswer": "x ≤ −4",
      "marking": [
        "Divide ambos os lados por −5 e inverte o sinal da desigualdade.",
        "Indica a solução como x ≤ −4 e preserva o limite negativo."
      ],
      "check": {
        "accepted": [
          "x ≤ −4",
          "x<=-4",
          "x ≤ -4"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Um aluno resolve −4x + 3 < 19 e escreve x < −4. Explique o erro. Dê a solução correta. Use um valor de teste para justificar a direção.",
      "modelAnswer": "O aluno subtraiu 3 corretamente para obter −4x < 16, mas depois dividiu por −4 sem inverter a desigualdade. A solução correta é x > −4. Testar x = 0 dá 3 < 19, o que é verdade, e 0 é maior que −4. Testar x = −5 dá 23 < 19, o que é falso, e −5 é menor que −4. A direção deve, portanto, ser maior que, e não menor que.",
      "marking": [
        "Identifica a ausência de inversão ao dividir por −4.",
        "Dê a solução correta x > −4.",
        "Usa um valor de teste dentro e fora do intervalo para justificar a direção."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Quantos valores inteiros satisfazem −1 ≤ 2x + 3 < 9?",
      "modelAnswer": "5",
      "marking": [
        "Resolve a desigualdade composta para obter −2 ≤ x < 3.",
        "Conta os inteiros −2, −1, 0, 1 e 2, dando 5 valores após excluir 3."
      ],
      "check": {
        "accepted": [
          "5",
          "cinco",
          "five"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Uma van de entrega pode carregar no máximo 900 kg. Ela já carrega um motorista de 150 kg e equipamentos. Cada caixa tem massa de 32 kg. Escreva e resolva uma inequação para b. Indique o maior número que pode ser carregado. Em seguida, explique como a resposta muda com caixas de 35 kg.",
      "whyItTransfers": "O aluno deve montar a inequação a partir de uma restrição de capacidade, resolvê-la com um coeficiente positivo e arredondar para baixo porque as caixas são inteiras. A segunda parte altera um parâmetro e pede uma comparação, testando se o aluno entende o limite em vez de memorizar a primeira resposta.",
      "answer": "A carga é 150 + 32b, então 150 + 32b ≤ 900. Subtraia 150: 32b ≤ 750. Divida por 32: b ≤ 23.4375, logo no máximo 23 caixas. Com caixas de 35 kg, 150 + 35b ≤ 900 dá 35b ≤ 750 e b ≤ 21.428..., logo no máximo 21 caixas. As caixas mais pesadas reduzem o máximo em duas unidades, pois cada uma usa mais da mesma capacidade restante.",
      "marking": [
        "Escreve 150 + 32b ≤ 900 e resolve corretamente.",
        "Arredonda para baixo para 23 caixas inteiras e explica por que uma fração de caixa não é permitida.",
        "Repete o cálculo para 35 kg e obtém 21 caixas.",
        "Compara as duas respostas e explica a mudança em termos de capacidade por caixa."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Resolva 2x + 7 > 15.",
      "answer": "x > 4, porque subtrair 7 dá 2x > 8 e dividir por 2 preserva a direção.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Quando a direção de uma desigualdade se inverte?",
      "answer": "Quando ambos os lados são multiplicados ou divididos por um número negativo. Adicionar ou subtrair um negativo não a inverte, e multiplicar ou dividir por um número positivo também não a inverte.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Resolva −3 ≤ x + 2 < 5 e liste as soluções inteiras.",
      "answer": "Subtraia 2 de todas as partes para obter −5 ≤ x < 3. Os inteiros são −5, −4, −3, −2, −1, 0, 1 e 2; o 3 é excluído.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Você consegue resolver uma inequação linear e mostrar seu conjunto solução em uma reta numérica?",
    "Você consegue explicar por que multiplicar ou dividir por um número negativo inverte a desigualdade?",
    "Você consegue resolver uma inequação composta e listar suas soluções inteiras?",
    "Você consegue verificar a solução de uma inequação com valores dentro e fora do intervalo?",
    "Você consegue transformar uma restrição real em uma inequação e interpretar a resposta no contexto?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Cada solução na reta numérica também é declarada em palavras, como todos os valores menores ou iguais a cinco, e cada símbolo de desigualdade é lido pelo nome em vez de como um caractere."
    },
    {
      "need": "colour-vision",
      "alternative": "Os limites incluídos e excluídos são distinguidos por círculos preenchidos versus abertos e pelas palavras na legenda, e não apenas pela cor."
    },
    {
      "need": "dyslexia",
      "alternative": "A regra de inversão de sinal é mostrada como uma linha de antes e depois com a operação nomeada entre elas, de modo que a inversão não fica oculta em um parágrafo."
    },
    {
      "need": "motor",
      "alternative": "As soluções são digitadas; não é necessário arrastar um ponto ao longo de uma reta numérica."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All teaching prose, examples, practice, assessments and the delivery-van transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for inequalities.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Equipe de currículo OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-11",
      "method": "ai-assisted-then-edited"
    }
  ],
  "reviews": [],
  "learnerTesting": [],
  "translations": [
    {
      "language": "pt",
      "status": "machine",
      "translator": "OpenMind machine draft; awaiting native Portuguese teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const PORTUGUESE_TITLE = "Inequações";
