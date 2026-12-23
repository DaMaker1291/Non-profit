import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (pt). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "simultaneous",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemática GCSE, álgebra: equações lineares simultâneas, eliminação, substituição e interpretação gráfica",
    "level": "Key Stage 3 ao GCSE",
    "note": "Âmbito citado em relação ao conteúdo da matéria de matemática do GCSE publicado. Todas as explicações, exemplos, prática, avaliação e a transferência de preço do bilhete são originais. Nenhuma especificação, livro didático ou texto de exame foi reproduzido."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Explicar por que uma equação linear com duas incógnitas não determina um único par de valores.",
      "evidence": "O aluno afirma que x + y = 10 tem infinitos pares, dá pelo menos dois exemplos e explica que é necessária uma segunda equação independente para fixar um par."
    },
    {
      "statement": "Resolver um par de equações simultâneas por eliminação, inclusive quando é necessário um multiplicador primeiro.",
      "evidence": "O aluno resolve 2x + 3y = 12 e 4x − 3y = 6 somando para eliminar y, obtém x = 3 e y = 2, e verifica ambas as equações originais."
    },
    {
      "statement": "Resolver um par de equações simultâneas por substituição quando uma equação já está na forma y = ... .",
      "evidence": "O aluno substitui y = 2x + 1 em 3x + 2y = 16, resolve 7x + 2 = 16 para obter x = 2, e substitui de volta para obter y = 5."
    },
    {
      "statement": "Interpretar a solução graficamente e distinguir uma solução de nenhuma solução ou de infinitas soluções.",
      "evidence": "O aluno explica que a solução é a interseção de duas retas, que retas paralelas dão nenhuma solução e que duas cópias da mesma reta dão infinitas soluções."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Resolva 2x + 5 = 17, mostrando cada operação inversa.",
        "answer": "Subtraia 5 de ambos os lados para obter 2x = 12, depois divida por 2 para obter x = 6. A mesma operação é aplicada a ambos os lados, portanto, a equação permanece equilibrada.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d2",
        "question": "Se y = 3x + 2 e x = 4, qual é o valor de y?",
        "answer": "Substitua x por 4: y = 3 × 4 + 2 = 14. A expressão dá y diretamente assim que x é conhecido.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "O que significa para duas equações serem independentes?",
        "answer": "Significa que nenhuma equação pode ser obtida da outra através de rearranjo ou multiplicação. Duas equações independentes fornecem informações diferentes, e é por isso que juntas elas podem fixar duas incógnitas.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Um cinema vende bilhetes de adulto a £9 e bilhetes de criança a £5. Numa noite, foram vendidos 40 bilhetes e o total foi de £260. Quantos bilhetes de adulto e de criança foram vendidos?",
    "why": "Duas condições restringem frequentemente as mesmas duas quantidades. Uma equação linear com duas incógnitas tem muitos pares, mas duas equações independentes podem fixar um único par: os seus gráficos cruzam-se na solução, e a eliminação ou substituição encontra-a algebricamente."
  },
  "explanation": [
    {
      "heading": "Uma equação é uma relação, e não um valor",
      "paragraphs": [
        "Uma equação como x + y = 10 é verdadeira para muitos pares. (1, 9), (4, 6) e (10, 0) funcionam. Ela fixa uma relação, e não apenas um par. Uma segunda equação adiciona outra relação. Com x − y = 4, apenas (7, 3) satisfaz ambas. As equações são independentes quando uma não pode ser rearranjada para se tornar a outra. Se a segunda fosse 2x + 2y = 20, ela repetiria a primeira.",
        "O gráfico mostra quantas soluções existem. Cada equação linear é uma reta. Cada ponto sobre essa reta é um par que a satisfaz. Uma solução está situada em ambas as retas, sendo, portanto, o ponto de cruzamento delas. Duas retas que não são paralelas cruzam-se uma vez. Retas paralelas nunca se cruzam. A mesma reta duas vezes cruza-se em todos os pontos. A álgebra e o gráfico devem concordar. Quando não concordam, um deles está incorreto.",
        "Uma solução é um par de valores, e não duas respostas separadas. Um par só está completo quando ambos os valores satisfazem ambas as equações. Verificar apenas uma equação não é suficiente. Um par pode satisfazer uma reta e errar a outra. Substitua ambos os valores em ambas as equações originais. Ambas devem ser verdadeiras."
      ],
      "taught": {
        "paragraphs": [
          "Uma equação como x + y = 10 é verdadeira para muitos pares: (1, 9), (4, 6) e (10, 0) funcionam. Ela estabelece uma relação, não apenas um par. Uma segunda equação adiciona outra relação: com x − y = 4, apenas (7, 3) satisfaz ambas. Duas equações que devem ser verdadeiras ao mesmo tempo são equações simultâneas; elas são independentes quando uma não pode ser rearranjada para se tornar a outra, enquanto 2x + 2y = 20 simplesmente repetiria a primeira.",
          "Em um gráfico, cada equação linear é uma reta, e cada ponto nela é um par que se ajusta. Uma solução está situada sobre ambas as retas, portanto é o ponto de cruzamento delas. Duas retas não paralelas se cruzam uma vez, retas paralelas nunca se cruzam, e a mesma reta se cruza em todos os pontos. Uma solução é um par de valores, portanto ambos os valores devem ser conferidos em ambas as equações originais."
        ],
        "keyTerms": [
          "equações simultâneas",
          "independentes",
          "solução"
        ],
        "question": "Quantas soluções tem x + y = 10 isoladamente?",
        "choices": [
          {
            "text": "Infinitos pares.",
            "correct": true,
            "why": "Qualquer par que somado resulte em 10 funciona, como (1, 9), (4, 6) e (10, 0), portanto existem infinitos pares."
          },
          {
            "text": "Exatamente um par.",
            "correct": false,
            "why": "Muitos pares somam 10, por exemplo (1, 9) e (4, 6). Uma equação sozinha não fixa um único par."
          },
          {
            "text": "Nenhuma.",
            "correct": false,
            "why": "Pares como (1, 9) e (4, 6) satisfazem x + y = 10, logo, existem soluções."
          },
          {
            "text": "Exatamente dois pares.",
            "correct": false,
            "why": "Existem muito mais do que dois. Por exemplo (0, 10), (5, 5) e (10, 0) todos funcionam."
          }
        ],
        "why": "Muitos pares somam 10, como (1, 9), (4, 6) e (10, 0), portanto uma equação linear tem infinitas soluções.",
        "rule": "Uma equação linear com duas incógnitas tem infinitos pares; duas equações lineares independentes podem determinar um único par.",
        "formula": {
          "notation": "x + y = 10: (1, 9), (4, 6), (10, 0) todos funcionam\nadicionar x − y = 4:\nsomar: 2x = 14 → x = 7\n7 + y = 10 → y = 3\nconferir: 7 − 3 = 4 ✓",
          "meaning": "Cada equação linear é uma reta de pares. Adicionar uma segunda equação independente seleciona o único ponto onde as duas retas se encontram.",
          "example": "As equações x + y = 10 e x − y = 4 resultam em (7, 3). Confira ambas: 7 + 3 = 10 e 7 − 3 = 4, portanto o par se ajusta a ambas as relações."
        },
        "quickGo": {
          "prompt": "Quantas soluções tem 2x + 2y = 20 isoladamente?",
          "choices": [
            {
              "text": "Infinitos pares.",
              "correct": true,
              "why": "Dividir por 2 resulta em x + y = 10, portanto qualquer par que somado resulte em 10 funciona, como (0, 10) ou (5, 5)."
            },
            {
              "text": "Exatamente um par.",
              "correct": false,
              "why": "Muitos pares funcionam, por exemplo (0, 10) e (5, 5). Uma equação fornece uma relação, não um único par."
            },
            {
              "text": "Nenhuma.",
              "correct": false,
              "why": "Pares como (0, 10) satisfazem 2x + 2y = 20, logo, existem soluções."
            },
            {
              "text": "Exatamente dois pares.",
              "correct": false,
              "why": "Existem infinitos pares, porque 2x + 2y = 20 é o mesmo que x + y = 10."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "A eliminação remove uma incógnita combinando as equações",
      "paragraphs": [
        "Adicionar quantidades iguais a ambos os lados mantém uma equação verdadeira. Duas equações verdadeiras podem ser somadas membro a membro. O resultado é outra equação verdadeira. Quando uma incógnita tem coeficientes iguais e opostos, ela se cancela. Considere 2x + 3y = 12 e 4x − 3y = 6. A soma resulta em 6x = 18, logo x = 3. Os termos com y desapareceram porque +3y e −3y resultam em zero.",
        "Uma vez conhecida uma incógnita, substitua-a em qualquer uma das equações. Coloque x = 3 em 2x + 3y = 12. Você obtém 6 + 3y = 12. Portanto, 3y = 6 e y = 2. Verifique na outra equação: 12 − 6 = 6, o que é verdadeiro. O par (3, 2) satisfaz ambas, sendo, portanto, a solução.",
        "Se os coeficientes não coincidirem, multiplique uma ou ambas as equações. Considere 3x + 2y = 16 e x + y = 6. Multiplicar a segunda por 2 resulta em 2x + 2y = 12. Subtrair isso da primeira resulta em x = 4. A substituição retroativa fornece então y = 2. Multiplique a equação inteira, não apenas um termo."
      ],
      "taught": {
        "paragraphs": [
          "Adicionar quantidades iguais a ambos os lados mantém uma equação verdadeira, e duas equações verdadeiras podem ser adicionadas lado a lado. Quando uma incógnita tem coeficientes iguais e opostos, ela é eliminada: 2x + 3y = 12 mais 4x − 3y = 6 resulta em 6x = 18, logo x = 3. Substitua x = 3 em qualquer uma das equações: 6 + 3y = 12 resulta em 3y = 6 e y = 2. Verifique (3, 2) na segunda equação: 12 − 6 = 6.",
          "Se os coeficientes não coincidirem, utilize a eliminação após multiplicar uma ou ambas as equações. Para 3x + 2y = 16 e x + y = 6, dobrar a segunda resulta em 2x + 2y = 12; subtrair da primeira resulta em x = 4, então a substituição de volta resulta em y = 2. Multiplique a equação inteira, não apenas um termo."
        ],
        "keyTerms": [
          "eliminação",
          "coeficiente",
          "substituir"
        ],
        "question": "Resolva 2x + 3y = 12 e 4x − 3y = 6.",
        "choices": [
          {
            "text": "x = 3, y = 2",
            "correct": true,
            "why": "Adicionar resulta em 6x = 18, logo x = 3. Substituir resulta em 6 + 3y = 12, logo y = 2."
          },
          {
            "text": "x = 2, y = 3",
            "correct": false,
            "why": "Estes estão trocados. Adicionar resulta em 6x = 18, logo x = 3, e então y = 2."
          },
          {
            "text": "x = 3, y = 6",
            "correct": false,
            "why": "Isto esquece de dividir 6 por 3. De 6 + 3y = 12, 3y = 6 resulta em y = 2."
          },
          {
            "text": "x = 2, y = 2",
            "correct": false,
            "why": "Adicionar resulta em 6x = 18, não 12, logo x = 3. Então y = 2, resultando em (3, 2)."
          }
        ],
        "why": "Adicionar as equações elimina 3y: 6x = 18, logo x = 3. Então 6 + 3y = 12 resulta em y = 2.",
        "rule": "Para eliminar uma incógnita, adicione as equações quando seus coeficientes forem iguais e opostos, subtraia quando forem iguais, e ajuste a escala de uma equação primeiro quando eles diferirem.",
        "formula": {
          "notation": "2x + 3y = 12\n4x − 3y = 6\nadicionar: 6x = 18 → x = 3\nsubstituir: 6 + 3y = 12 → 3y = 6 → y = 2\nverificar: 4(3) − 3(2) = 6 ✓",
          "meaning": "Adicionar ou subtrair as duas equações remove uma incógnita. A substituição de volta em uma equação original então encontra o outro valor.",
          "example": "Para 3x + 2y = 16 e x + y = 6, dobrar a segunda resulta em 2x + 2y = 12. Subtrair da primeira deixa x = 4, então 4 + y = 6 resulta em y = 2."
        },
        "quickGo": {
          "prompt": "Resolva 2x + 3y = 19 e 4x − 3y = 11.",
          "choices": [
            {
              "text": "x = 5, y = 3",
              "correct": true,
              "why": "Adicionar elimina 3y: 6x = 30, logo x = 5. Então 10 + 3y = 19 resulta em 3y = 9, logo y = 3."
            },
            {
              "text": "x = 3, y = 5",
              "correct": false,
              "why": "Verifique ambas as equações: 2(3) + 3(5) = 21, não 19. Adicionar resulta em x = 5, então y = 3."
            },
            {
              "text": "x = 5, y = 2",
              "correct": false,
              "why": "Com x = 5, 10 + 3y = 19 resulta em 3y = 9, logo y = 3, não 2."
            },
            {
              "text": "x = 6, y = 3",
              "correct": false,
              "why": "Adicionar resulta em 6x = 30, logo x = 5, não 6. Então y = 3."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "A substituição usa uma equação para nomear uma incógnita",
      "paragraphs": [
        "Quando uma equação diz y = ..., a substituição costuma ser mais rápida. Considere y = 2x + 1 e 3x + 2y = 16. Substitua y na segunda equação por 2x + 1. Isso dá 3x + 2(2x + 1) = 16. Desenvolva: 3x + 4x + 2 = 16. Logo, 7x = 14 e x = 2. Em seguida, y = 2 × 2 + 1 = 5. O par (2, 5) satisfaz ambas.",
        "Trate a expressão substituída como uma única quantidade. Escrever 2(2x + 1) como 4x + 1 perde o 1 × 2. Isso altera a equação e a resposta. Os parênteses mantêm a expressão unida enquanto ela se move. Desenvolva com cuidado após a substituição. Essa etapa protege a solução.",
        "A substituição também funciona quando nenhuma equação começa como y = .... Isole x ou y em uma das equações. Isso é o mesmo trabalho que resolver uma equação a uma variável. Escolha a incógnita com coeficiente 1 ou −1 se puder. Assim, você evita frações. O método tem a mesma ideia que a eliminação. Cada um reduz o par a uma única incógnita."
      ],
      "taught": {
        "paragraphs": [
          "Quando uma equação diz y = ..., a substituição costuma ser mais rápida. Para y = 2x + 1 e 3x + 2y = 16, substitua y na segunda equação por 2x + 1: 3x + 2(2x + 1) = 16. Desenvolver resulta em 3x + 4x + 2 = 16, logo 7x = 14 e x = 2; então y = 2 × 2 + 1 = 5, obtendo o par (2, 5).",
          "Trate a expressão substituída como uma única quantidade e mantenha os parênteses, pois escrever 2(2x + 1) como 4x + 1 perde a duplicação do 1. A substituição também funciona quando nenhuma equação começa como y = ...: reorganice uma equação para isolar x ou y, escolhendo um coeficiente igual a 1 ou −1 para evitar frações. Cada método reduz o par a uma equação com uma incógnita."
        ],
        "keyTerms": [
          "substituição",
          "expressão",
          "incógnita"
        ],
        "question": "Resolva y = 2x + 1 e 3x + 2y = 16.",
        "choices": [
          {
            "text": "x = 2, y = 5",
            "correct": true,
            "why": "Substitua: 3x + 2(2x + 1) = 16 resulta em 7x + 2 = 16, logo x = 2 e y = 2(2) + 1 = 5."
          },
          {
            "text": "x = 5, y = 2",
            "correct": false,
            "why": "Estes valores estão trocados. A substituição resulta em x = 2, e então y = 2(2) + 1 = 5."
          },
          {
            "text": "x = 2, y = 1",
            "correct": false,
            "why": "Isto usa apenas o +1 em y = 2x + 1 e esquece o 2x. Com x = 2, y = 4 + 1 = 5."
          },
          {
            "text": "x = 3, y = 7",
            "correct": false,
            "why": "Verifique em 3x + 2y = 16: 9 + 14 = 23, não 16. A substituição resulta em x = 2 e y = 5."
          }
        ],
        "why": "Substituir y resulta em 3x + 2(2x + 1) = 16, logo 7x = 14, x = 2 e y = 5.",
        "rule": "A substituição substitui uma incógnita por uma expressão da outra equação, reduzindo o par a uma equação de uma única variável.",
        "formula": {
          "notation": "y = 2x + 1 e 3x + 2y = 16\n3x + 2(2x + 1) = 16\n3x + 4x + 2 = 16 → 7x = 14 → x = 2\ny = 2(2) + 1 = 5\nverificação: 3(2) + 2(5) = 16 ✓",
          "meaning": "Os parênteses mantêm toda a expressão junta enquanto substituem y. Desenvolver resulta então numa equação com uma variável, e a expressão linear fornece y.",
          "example": "Em 3x + 2(2x + 1) o 2 multiplica ambos os termos, resultando em 4x + 2 em vez de 4x + 1. A verificação na segunda equação confirma o par (2, 5)."
        },
        "quickGo": {
          "prompt": "Resolva 3x + y = 11 e y = x + 3.",
          "choices": [
            {
              "text": "x = 2, y = 5",
              "correct": true,
              "why": "Substitua y: 3x + (x + 3) = 11, logo 4x = 8 e x = 2. Então y = 2 + 3 = 5."
            },
            {
              "text": "x = 5, y = 2",
              "correct": false,
              "why": "Estes valores estão trocados. A substituição resulta em x = 2, depois y = 2 + 3 = 5."
            },
            {
              "text": "x = 2, y = 3",
              "correct": false,
              "why": "Isto copia o +3 mas omite o x em y = x + 3. Com x = 2, y = 2 + 3 = 5."
            },
            {
              "text": "x = 4, y = 7",
              "correct": false,
              "why": "Verifique 3x + y = 11: 12 + 7 = 19, não 11. A substituição resulta em x = 2 e y = 5."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Sem solução e infinitas soluções são respostas reais",
      "paragraphs": [
        "Duas retas com o mesmo coeficiente angular, mas coeficientes lineares diferentes, nunca se encontram. O par não tem solução. A álgebra mostra isso com uma afirmação falsa, como 0 = 5. Isso não é um erro de aritmética. As equações indicam que nenhum par satisfaz ambas. Não force um valor para x nesse ponto.",
        "Duas equações para a mesma reta têm infinitas soluções. Multiplicar x + y = 4 por 2 resulta em 2x + 2y = 8. Trata-se da mesma relação. A eliminação resulta então em 0 = 0, o que é verdadeiro para todos os pontos. A resposta é a reta inteira, e não apenas um par. Identificar esse caso evita que o aluno invente uma resposta.",
        "Em um problema real, o número de soluções tem significado. Um cruzamento significa um ponto de equilíbrio financeiro. A ausência de cruzamento significa que dois modelos de custo nunca se encontram. Infinitas soluções significam que as duas descrições são iguais. Traduza a álgebra de volta para a situação. Uma resposta simples de “sem solução” pode parecer um erro quando na verdade é a resposta correta."
      ],
      "taught": {
        "paragraphs": [
          "Duas retas paralelas com o mesmo coeficiente angular, mas coeficientes lineares diferentes, nunca se cruzam, por isso o par não tem solução. A eliminação mostra isso como um enunciado falso, como 0 = 5, o que não é um erro aritmético: as equações indicam que nenhum par satisfaz ambas. Não force um valor para x nesse ponto.",
          "Duas equações coincidentes para a mesma reta têm infinitas soluções: multiplicar x + y = 4 por 2 resulta em 2x + 2y = 8, a mesma relação, e a eliminação resulta em 0 = 0, verdadeiro para todos os pontos da reta. No contexto, um cruzamento é um único ponto de equilíbrio, nenhum cruzamento significa que dois modelos de custo nunca se encontram, e infinitas soluções significam que as duas descrições são iguais."
        ],
        "keyTerms": [
          "retas paralelas",
          "infinitas soluções",
          "coincidentes"
        ],
        "question": "O que acontece ao resolver x + y = 4 e 2x + 2y = 8?",
        "choices": [
          {
            "text": "Infinitas soluções, pois as equações descrevem a mesma reta.",
            "correct": true,
            "why": "Dividir 2x + 2y = 8 por 2 resulta em x + y = 4, logo todos os pontos dessa reta satisfazem ambas as equações."
          },
          {
            "text": "Nenhuma solução, pois as retas são paralelas.",
            "correct": false,
            "why": "As equações são equivalentes, não paralelas. Multiplicar x + y = 4 por 2 resulta exatamente em 2x + 2y = 8."
          },
          {
            "text": "Uma solução (0, 4).",
            "correct": false,
            "why": "(0, 4) funciona, mas qualquer outro ponto em x + y = 4 também, portanto existem infinitas soluções."
          },
          {
            "text": "Uma solução (1, 3).",
            "correct": false,
            "why": "(1, 3) funciona, mas não é a única. As duas equações descrevem a mesma reta, então todos os pontos funcionam."
          }
        ],
        "why": "A segunda equação é apenas a primeira multiplicada por 2, então a eliminação resulta em 0 = 0 e todos os pontos na reta são uma solução.",
        "rule": "Retas paralelas não dão solução, a mesma reta duas vezes dá infinitas soluções, e retas que se cruzam uma vez dão exatamente uma solução.",
        "formula": {
          "notation": "paralelas, coeficientes lineares diferentes → nenhuma solução; eliminação resulta em 0 = 5 (falso)\nx + y = 4 e 2x + 2y = 8 → eliminação resulta em 0 = 0 (sempre verdadeiro) → infinitas soluções\npar que se cruza 2x + 3y = 12 e 4x − 3y = 6 → um par (3, 2)",
          "meaning": "O resultado da eliminação indica quantas soluções existem: uma equação falsa significa nenhuma, uma identidade significa infinitas, e um valor definido para uma incógnita significa um par.",
          "example": "Como 2(x + y = 4) é 2x + 2y = 8, a segunda equação não adiciona nenhuma condição nova. Todos os pontos em x + y = 4 são uma solução."
        },
        "quickGo": {
          "prompt": "Quantas soluções têm y = 2x + 1 e y = 2x + 4?",
          "choices": [
            {
              "text": "Nenhuma, pois as retas são paralelas.",
              "correct": true,
              "why": "Ambas as retas têm coeficiente angular 2, mas coeficientes lineares diferentes, por isso nunca se cruzam e não há solução."
            },
            {
              "text": "Uma, pois elas se cruzam.",
              "correct": false,
              "why": "Coeficientes angulares iguais tornam as retas paralelas, por isso nunca se cruzam. Não há solução."
            },
            {
              "text": "Infinitas, pois os coeficientes angulares coincidem.",
              "correct": false,
              "why": "Apenas coeficientes angulares iguais tornam as retas paralelas. Seus coeficientes lineares diferentes significam que nunca se cruzam."
            },
            {
              "text": "Duas, pois são retas.",
              "correct": false,
              "why": "Duas retas se cruzam no máximo uma vez; estas são paralelas e nunca se cruzam, portanto não há solução."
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
      "kind": "maths.expression",
      "body": "x e y são os dois números desconhecidos, sem unidade. Somar 2x + 3y = 12 e 4x − 3y = 6 elimina y, resulta em 6x = 18, logo x = 3 e y = 2.",
      "notation": "2x + 3y = 12   ·   4x − 3y = 6   ·   soma: 6x = 18   ·   x = 3, y = 2",
      "caption": "Os termos em y são +3y e −3y, então eles se cancelam. A nova equação fornece x, e a substituição inversa fornece y."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "x e y são coordenadas, sem unidade. O gráfico mostra cada equação como uma reta; x + y = 10 e x − y = 4 cruzam-se em (7, 3), onde ambas as equações são verdadeiras.",
      "notation": "x + y = 10 e x − y = 4   ·   interseção (7, 3)",
      "caption": "O ponto (7, 3) está em ambas as retas. Verificação: 7 + 3 = 10 e 7 − 3 = 4. Retas paralelas não compartilham nenhum ponto. Retas idênticas compartilham todos os pontos."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x e y são os dois números desconhecidos, sem unidade. Substituir y = 2x + 1 em 3x + 2y = 16 resulta em 7x + 2 = 16, logo x = 2 e y = 5.",
      "notation": "y = 2x + 1 em 3x + 2y = 16   →   3x + 2(2x + 1) = 16   →   7x + 2 = 16   →   x = 2, y = 5",
      "caption": "Os parênteses mantêm 2x + 1 juntos enquanto é substituído. Expandir primeiro resulta em uma equação em x."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "A, B, C e D são quantidades, sem unidade. Se A = B e C = D, então A + C = B + D: somar quantidades iguais a quantidades iguais mantém a equação verdadeira.",
      "notation": "se A = B e C = D, então A + C = B + D",
      "caption": "Este é o mesmo equilíbrio usado em uma equação. Quantidades iguais são somadas a quantidades iguais, então o resultado permanece verdadeiro."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Resolva o sistema de equações 2x + 3y = 12 e 4x − 3y = 6.",
      "steps": [
        {
          "move": "Some as duas equações. 2x + 4x = 6x, e 3y + (−3y) = 0. Os lados direitos dão 12 + 6 = 18. Então 6x = 18.",
          "why": "Os coeficientes de y são iguais e opostos. Somar faz com que os termos em y se cancelem e deixa uma equação em x."
        },
        {
          "move": "Divida por 6: x = 3.",
          "why": "A nova equação contém apenas x. Dividir pelo seu coeficiente dá x."
        },
        {
          "move": "Substitua x = 3 em 2x + 3y = 12. 6 + 3y = 12, então 3y = 6 e y = 2.",
          "why": "Assim que uma incógnita é conhecida, qualquer equação torna-se uma equação de uma variável."
        },
        {
          "move": "Verifique (3, 2) em ambas: 2 × 3 + 3 × 2 = 12 e 4 × 3 − 3 × 2 = 6.",
          "why": "Uma solução deve satisfazer ambas as equações originais, não apenas a usada para substituição."
        }
      ],
      "answer": "x = 3, y = 2"
    },
    {
      "id": "w2",
      "prompt": "Resolva y = 2x + 1 e 3x + 2y = 16 por substituição.",
      "steps": [
        {
          "move": "Substitua y em 3x + 2y = 16 por 2x + 1. Isso dá 3x + 2(2x + 1) = 16.",
          "why": "A primeira equação expressa y em termos de x. Isso deixa uma incógnita na segunda."
        },
        {
          "move": "Expanda os parênteses. 3x + 4x + 2 = 16, então 7x + 2 = 16.",
          "why": "Todo termo dentro dos parênteses é multiplicado por 2. Esquecer o +2 altera a equação."
        },
        {
          "move": "Subtraia 2 e divida por 7: 7x = 14, então x = 2. Então y = 2 × 2 + 1 = 5.",
          "why": "A equação de uma variável fornece x. A expressão para y fornece então o seu valor."
        },
        {
          "move": "Verifique (2, 5) em 3x + 2y = 16: 6 + 10 = 16.",
          "why": "A segunda equação foi usada para substituição. Verificá-la detecta um erro nos parênteses."
        }
      ],
      "answer": "x = 2, y = 5"
    },
    {
      "id": "w3",
      "prompt": "Um teatro vende 40 bilhetes. Bilhetes de adulto custam £9 e bilhetes de criança custam £5. O total arrecadado é £260. Encontre o número de bilhetes de adulto e de criança.",
      "steps": [
        {
          "move": "Seja a o número de bilhetes de adulto e c o de criança. Escreva a + c = 40 e 9a + 5c = 260.",
          "why": "Uma equação conta os bilhetes. A outra conta o dinheiro. São fatos independentes sobre as mesmas duas quantidades."
        },
        {
          "move": "Multiplique a primeira equação por 5: 5a + 5c = 200. Subtraia-a da equação do dinheiro: 4a = 60.",
          "why": "Coeficientes iguais de c permitem que a subtração remova c. O que resta é a diferença de custo por bilhete de adulto."
        },
        {
          "move": "Divida por 4: a = 15. Então c = 40 − 15 = 25.",
          "why": "A contagem de adultos é encontrada primeiro. A equação de contagem de bilhetes fornece então os bilhetes de criança."
        },
        {
          "move": "Verifique o dinheiro: 15 × 9 + 25 × 5. Isso é 135 + 125 = 260.",
          "why": "O total confirma que a contagem e os preços foram ambos usados corretamente."
        }
      ],
      "answer": "15 bilhetes de adulto e 25 bilhetes de criança"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Somar as equações sempre remove uma incógnita.",
      "whyItFails": "Somar só remove uma incógnita quando seus coeficientes são iguais e opostos. Tome 2x + 3y = 12 e 4x + 3y = 18. Somar dá 6x + 6y = 30, que ainda contém ambas as incógnitas. Subtrair removeria y, porque os coeficientes são iguais e têm o mesmo sinal. Escolha a operação a partir dos coeficientes.",
      "correction": "Compare os coeficientes de uma incógnita. Sinais opostos significam somar. Sinais iguais significam subtrair. Se nenhum, multiplique primeiro para torná-los correspondentes.",
      "contrast": {
        "wrong": "somar sempre as equações para eliminar uma variável",
        "right": "somar quando os coeficientes são opostos, subtrair quando são iguais; caso contrário, escale primeiro"
      }
    },
    {
      "id": "m2",
      "belief": "Uma vez que x é encontrado, qualquer y serve.",
      "whyItFails": "A resposta é um par, e ambos os valores devem ajustar-se a ambas as equações. Coloque x = 3 em 2x + 3y = 12. Então 6 + 3y = 12, então y deve ser 2. Escolher y = 0 dá 6, não 12. Um par é uma solução apenas quando ambos os valores estão corretos.",
      "correction": "Coloque o valor conhecido de volta em uma equação original. Resolva para a outra incógnita. Então verifique o par na outra equação.",
      "contrast": {
        "wrong": "x = 3, então qualquer y funciona",
        "right": "x = 3 força y = 2 em 2x + 3y = 12"
      }
    },
    {
      "id": "m3",
      "belief": "Duas equações sempre têm exatamente uma solução.",
      "whyItFails": "Duas retas podem ser paralelas. Então elas nunca se encontram e não há solução. Elas também podem ser a mesma reta. Então todos os pontos nela são uma solução. x + y = 4 e 2x + 2y = 8 são um relacionamento. Então existem infinitos pares. A contagem pertence ao par de equações.",
      "correction": "Compare os coeficientes angulares e lineares, ou leia o resultado da eliminação. Uma declaração falsa significa nenhuma. Uma declaração sempre verdadeira significa infinitas.",
      "contrast": {
        "wrong": "todo par de equações lineares tem uma solução",
        "right": "retas paralelas não dão nenhuma, retas idênticas dão infinitas, e retas que se cruzam dão uma"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Resolva x + y = 10 e x − y = 4.",
      "hint": "Some as equações. Os termos em y são opostos, então eles se cancelam. Então substitua o valor de x em qualquer equação.",
      "answer": "x = 7, y = 3",
      "feedback": {
        "correct": "Somar dá 2x = 14, então x = 7. Substituir dá y = 3. O par satisfaz ambas as equações.",
        "incorrect": "Somar remove y porque +y e −y se cancelam. 2x = 14, então x = 7. Então 7 + y = 10 dá y = 3."
      }
    },
    {
      "id": "p2",
      "prompt": "Resolva 3x + y = 11 e y = x + 3.",
      "hint": "Substitua x + 3 por y na primeira equação. Expanda cuidadosamente, então resolva para x.",
      "answer": "x = 2, y = 5",
      "feedback": {
        "correct": "Substituição dá 3x + x + 3 = 11, então 4x = 8 e x = 2. Então y = 2 + 3 = 5. 6 + 5 = 11 confirma a primeira equação.",
        "incorrect": "Substitua y por toda a expressão x + 3. 3x + (x + 3) = 11, então 4x + 3 = 11 e x = 2. Então y = 5."
      }
    },
    {
      "id": "p3",
      "prompt": "Resolva 2x + 3y = 16 e x + y = 6.",
      "hint": "Multiplique a segunda equação por 2 para que os coeficientes de x correspondam. Então subtraia.",
      "answer": "x = 2, y = 4",
      "feedback": {
        "correct": "Multiplicar x + y = 6 por 2 dá 2x + 2y = 12. Subtrair de 2x + 3y = 16 deixa y = 4. Então x + 4 = 6, então x = 2. Verificação: 4 + 12 = 16.",
        "incorrect": "Escalando toda a segunda equação: 2x + 2y = 12. Subtrair de 2x + 3y = 16 dá y = 4, então x = 2. O par é (2, 4), não (4, 2)."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Resolva x + y = 12 e x − y = 2.",
      "modelAnswer": "x = 7, y = 5",
      "marking": [
        "Soma as equações para eliminar y e obtém 2x = 14.",
        "Substitui x = 7 de volta para obter y = 5 e confere ambas as equações."
      ],
      "check": {
        "accepted": [
          "x = 7, y = 5",
          "x=7,y=5",
          "7,5"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Um aluno resolvendo 2x + 3y = 12 e 4x + 3y = 18 soma as equações e obtém 6x + 6y = 30. Explique por que a adição não ajudou. Indique qual operação eliminaria y. Resolva o sistema.",
      "modelAnswer": "A adição não eliminou y porque ambas as equações têm +3y, então os termos de y somam +6y em vez de se cancelarem. Subtrair a primeira equação da segunda elimina y porque 3y − 3y = 0. Isso resulta em 2x = 6, logo x = 3. Substituir em 2x + 3y = 12 dá 6 + 3y = 12, logo y = 2. A solução é x = 3, y = 2, e ela satisfaz ambas as equações. A adição só é a operação correta quando os coeficientes da incógnita escolhida são opostos.",
      "marking": [
        "Explica que somar coeficientes de sinal igual produz 6y em vez de eliminar y.",
        "Escolhe a subtração e obtém 2x = 6, logo x = 3.",
        "Substitui de volta para obter y = 2 e confere ambas as equações."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Resolva y = x + 2 e 2x + y = 11.",
      "modelAnswer": "x = 3, y = 5",
      "marking": [
        "Substitui x + 2 por y para obter 3x + 2 = 11.",
        "Resolve x = 3 e encontra y = 5, conferindo o par."
      ],
      "check": {
        "accepted": [
          "x = 3, y = 5",
          "x=3,y=5",
          "3,5"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Os gráficos de y = x + 2 e y = 2x − 1 se intersectam no ponto (3, 5). Explique o que a interseção representa. Confira que (3, 5) satisfaz ambas as equações. Explique por que duas retas não paralelas têm exatamente uma interseção.",
      "modelAnswer": "A interseção é o par de valores que satisfaz ambas as equações ao mesmo tempo: x = 3 e y = 5 resolvem o sistema simultâneo. Conferência: 3 + 2 = 5 na primeira equação, e 2 × 3 − 1 = 5 na segunda. As retas têm coeficientes angulares diferentes, 1 e 2, portanto não são paralelas e devem se cruzar exatamente uma vez; após esse cruzamento, seu afastamento aumenta e elas nunca mais se encontram.",
      "marking": [
        "Explica a interseção como a solução simultânea, e não apenas um ponto em uma reta.",
        "Substitui (3, 5) em ambas as equações e mostra 5 = 5 em cada uma.",
        "Explica que coeficientes angulares diferentes significam retas não paralelas, que se cruzam exatamente uma vez."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Um centro de lazer vende 120 visitas em um mês. Uma visita de adulto custa £6 e uma visita de criança custa £3.50. A renda total é £570. Encontre o número de visitas de adultos e de crianças. Em seguida, explique o que a solução significaria se a renda total fosse £600, e resolva esse caso se ele tiver solução.",
      "whyItTransfers": "O aluno deve formar uma equação de contagem e uma equação de dinheiro, escolher um multiplicador que elimine uma incógnita e interpretar o resultado. O segundo total altera o lado direito da equação de dinheiro, de modo que o aluno precisa resolver um novo sistema e compará-lo, em vez de reaproveitar a primeira resposta. A tarefa também pergunta se o novo par é fisicamente possível, o que conecta a álgebra ao contexto.",
      "answer": "Seja a o número de visitas de adultos e c o número de visitas de crianças. Então a + c = 120 e 6a + 3.5c = 570. Multiplique a primeira equação por 3.5: 3.5a + 3.5c = 420. Subtraia da equação de dinheiro: 2.5a = 150, logo a = 60. Então c = 60. Conferência: 60 × 6 + 60 × 3.5 = 360 + 210 = 570. Para £600, 6a + 3.5c = 600 com a + c = 120 dá 2.5a = 180, logo a = 72 e c = 48. Ambas as contagens são inteiras e não negativas, portanto o caso de £600 é possível; os £30 extras vêm de substituir 12 visitas de crianças por 12 visitas de adultos, cada uma valendo £2.50 a mais.",
      "marking": [
        "Escreve ambas as equações e dimensiona a equação de contagem corretamente.",
        "Elimina uma incógnita para obter 60 visitas de adultos e 60 de crianças por £570.",
        "Repete o método para £600 e obtém 72 visitas de adultos e 48 de crianças.",
        "Confere os totais e explica a alteração como a substituição de visitas de crianças por visitas de adultos."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Resolva x + y = 9 e x − y = 3.",
      "answer": "x = 6, y = 3, porque a adição dá 2x = 12 e a substituição dá y = 3.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Por que um par de retas paralelas não tem solução simultânea?",
      "answer": "Uma solução é um ponto em ambas as retas. Retas paralelas nunca se encontram, portanto nenhum ponto pertence a ambas, e as equações não têm um par comum de valores.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Resolva 2x + y = 10 e y = x + 1.",
      "answer": "Substitua x + 1 por y: 2x + x + 1 = 10, logo 3x = 9, x = 3 e y = 4. Conferência: 6 + 4 = 10.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Você consegue explicar por que uma equação linear com duas incógnitas não define um único par?",
    "Você consegue resolver equações simultâneas por eliminação, escalando uma equação quando necessário?",
    "Você consegue resolver equações simultâneas por substituição quando y é dado como uma expressão?",
    "Você consegue interpretar uma solução como a interseção de duas retas?",
    "Você consegue distinguir uma solução única de nenhuma solução ou de infinitas soluções e conferir o par em ambas as equações?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "As duas equações são lidas como frases separadas com suas operações nomeadas, e a solução é lida como um par de valores em vez de uma string de coordenadas."
    },
    {
      "need": "dyslexia",
      "alternative": "A eliminação é disposta com uma operação por linha, com a operação nomeada entre as equações, para que o cancelamento fique visível sem acompanhar um bloco denso de símbolos."
    },
    {
      "need": "colour-vision",
      "alternative": "As duas retas na representação gráfica são distinguidas por suas equações e rótulos, bem como pelo estilo visual, e a interseção é nomeada na legenda."
    },
    {
      "need": "motor",
      "alternative": "Ambos os valores são digitados; não é necessário arrastar retas nem clicar em um ponto de interseção."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All teaching prose, examples, practice, assessments and the leisure-centre transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for simultaneous equations.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Equipe de currículo do OpenMind",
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

export const PORTUGUESE_TITLE = "Equações simultâneas";
