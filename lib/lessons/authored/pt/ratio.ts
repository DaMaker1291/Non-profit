import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (pt). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "ratio",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemática GCSE, razão, proporção e taxas de variação: notação de razão, simplificação e razões equivalentes, divisão de uma quantidade numa dada razão, e razões em contexto",
    "level": "Da etapa-chave 3 ao GCSE Foundation",
    "note": "Âmbito citado de acordo com o conteúdo programático publicado. A lição mantém a distinção entre parte-para-parte e parte-para-todo, e trata uma razão como uma comparação, em vez de uma fração. Não é reproduzido qualquer texto de especificação ou livro escolar."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Interpretar uma razão como uma comparação de partes e identificar o todo quando as partes são combinadas.",
      "evidence": "Para uma razão de 3 : 2, o aluno identifica três partes de um tipo e duas de outro, afirma que há cinco partes no total, e escreve as duas quotas como 3/5 e 2/5 do todo, em vez de 3/2 e 2/3."
    },
    {
      "statement": "Simplificar uma razão e formar uma razão equivalente multiplicando ou dividindo todas as partes pelo mesmo número não nulo.",
      "evidence": "O aluno simplifica 18 : 24 para 3 : 4 dividindo ambas as partes por 6, e explica porque é que adicionar 1 a ambas as partes de 3 : 2 resulta em 4 : 3, o que não é equivalente."
    },
    {
      "statement": "Dividir uma quantidade numa dada razão, incluindo uma razão cujas partes têm unidades diferentes, e verificar se as partes reconstituem o todo.",
      "evidence": "O aluno divide £84 na razão 5 : 2 em £60 e £24, e converte 1.5 m : 50 cm para 150 : 50 antes de a simplificar para 3 : 1."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "fractions",
      "division",
      "multiplication"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Uma turma tem 12 raparigas e 18 rapazes. Que fração da turma são raparigas?",
        "answer": "12/30, que simplifica para 2/5. O denominador é a turma toda, 12 + 18 = 30, não o número de rapazes.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d2",
        "question": "Simplifique 15/20 e diga por quanto dividiu ambas as partes.",
        "answer": "3/4, após dividir o numerador e o denominador por 5. O valor mantém-se inalterado porque ambas as partes foram divididas pelo mesmo número.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d3",
        "question": "Quanto é 84 a dividir por 7?",
        "answer": "12. A partilha numa razão divide a quantidade pelo número total de partes, por isso esta divisão é assumida. Se não estiver consolidada, use a lição de divisão para reconstruir o método do valor posicional antes de continuar.",
        "targets": [
          "division"
        ]
      },
      {
        "id": "d4",
        "question": "Quanto é 5 multiplicado por 12?",
        "answer": "60. Cada parte é o valor de uma quota multiplicado pelo seu número de partes. Se não estiver consolidado, divida 12 em 10 e 2 e multiplique cada parte por 5.",
        "targets": [
          "multiplication"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Uma garrafa de sumo diz: uma parte de sumo para quatro partes de água. Se ler isso como um quarto de sumo, a bebida ficaria mais forte ou mais fraca do que o pretendido?",
    "why": "Uma razão compara uma parte com outra parte, enquanto uma fração compara uma parte com o todo. Somar as partes primeiro mostra o todo, e o mesmo modelo simplifica, partilha e converte unidades."
  },
  "explanation": [
    {
      "heading": "Uma razão compara partes com partes",
      "paragraphs": [
        "Uma razão coloca duas quantidades lado a lado, como 3 : 2. Isso indica que existem três partes de um tipo e duas partes de outro tipo. O sinal de dois-pontos simplesmente informa que as quantidades estão sendo comparadas. Não significa divisão nem significa uma fração. Uma razão conta quantas partes de cada tipo existem. Ela nunca indica o tamanho de cada parte. Portanto, 3 : 2, 6 : 4 e 30 : 20 representam a mesma mistura. Cada versão possui o mesmo padrão de três para dois. Uma garrafa de suco concentrado pode indicar uma parte de suco para quatro partes de água. Isso é uma razão, e não significa um quarto de suco. O suco divide a bebida com quatro partes de água.",
        "Quando você quiser uma parte do todo, some primeiro as partes. Uma mistura 3 : 2 tem cinco partes no total. A primeira quantidade é 3/5 da mistura. A segunda é 2/5 dela. Escrever 3/2 compara uma parte com a outra parte. Isso não é uma parte do todo. Coloque cada parte sobre o número total de partes. As duas frações devem somar um, porque juntas elas formam o todo. Verifique: 3/5 + 2/5 = 5/5 = 1. Some as partes de cada razão antes de escrever uma fração. Este passo é onde a maioria dos erros de razão começa. Os alunos frequentemente colocam uma parte sobre a outra parte. Usar o todo errado altera toda a parte que se segue."
      ],
      "taught": {
        "paragraphs": [
          "Uma razão coloca duas quantidades lado a lado, como 3 : 2. Isso significa três partes de um tipo e duas partes de outro. Os dois pontos comparam as quantidades; não significam divisão nem representam uma fração. Portanto, 3 : 2, 6 : 4 e 30 : 20 descrevem a mesma mistura.",
          "Para escrever uma parte do todo, some as partes primeiro. Uma mistura 3 : 2 tem cinco partes no total, então a primeira quantidade é 3/5 do todo e a segunda é 2/5. Escrever 3/2 compara uma parte com a outra, não com o todo. As duas partes somadas devem resultar em 1."
        ],
        "keyTerms": [
          "razão",
          "parte",
          "todo"
        ],
        "question": "Uma bebida é misturada na razão 1 : 4 (suco : água). Qual fração da bebida é suco?",
        "choices": [
          {
            "text": "1/5",
            "correct": true,
            "why": "A razão tem 1 + 4 = 5 partes no total, então o suco corresponde a 1 dessas 5 partes: 1/5."
          },
          {
            "text": "1/4",
            "correct": false,
            "why": "Isto compara o suco apenas com a água. A bebida completa inclui as duas partes, totalizando 1/5 de suco."
          },
          {
            "text": "4/5",
            "correct": false,
            "why": "Esta é a parte da água. O suco é 1 parte de 5, logo, 1/5."
          },
          {
            "text": "1/2",
            "correct": false,
            "why": "As duas quantidades estão na razão 1 : 4, não são iguais. O suco é 1/5 da bebida."
          }
        ],
        "why": "Some as partes: 1 + 4 = 5. O suco é uma parte de cinco, então sua fração é 1/5.",
        "rule": "Uma razão compara partes com partes, por isso some as partes para encontrar o todo antes de escrever uma cota como fração.",
        "formula": {
          "notation": "1 : 4 suco : água\npartes = 1 + 4 = 5\ncota de suco = 1/5\ncota de água = 4/5\nverificação: 1/5 + 4/5 = 1",
          "meaning": "A razão conta as partes, portanto o todo é a soma das partes. Cada cota é sua contagem de partes sobre o número total de partes.",
          "example": "Uma mistura 3 : 2 tem cinco partes, então suas cotas são 3/5 e 2/5, não 3/2 e 2/3. Essas frações somam 1."
        },
        "quickGo": {
          "prompt": "Uma mistura de tinta usa vermelho e branco na razão 3 : 5. Qual fração da mistura é vermelha?",
          "choices": [
            {
              "text": "3/8",
              "correct": true,
              "why": "A mistura tem 3 + 5 = 8 partes, e 3 delas são vermelhas, portanto o vermelho é 3/8."
            },
            {
              "text": "3/5",
              "correct": false,
              "why": "Isto compara o vermelho apenas com o branco. O todo da mistura tem 8 partes, logo o vermelho é 3/8."
            },
            {
              "text": "5/8",
              "correct": false,
              "why": "Esta é a cota do branco. O vermelho é 3 das 8 partes, logo 3/8."
            },
            {
              "text": "5/3",
              "correct": false,
              "why": "Isto compara o branco com o vermelho e é maior que um inteiro. O vermelho é 3/8 da mistura."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Razões equivalentes são formadas ao escalar cada parte",
      "paragraphs": [
        "Multiplique cada parte pelo mesmo número e a comparação permanece válida. Começando de 3 : 2, multiplicar ambas as partes por quatro resulta em 12 : 8. O lote é maior, mas a mistura é idêntica. Para simplificar uma razão, divida cada parte por um fator comum. Pegue 18 : 24. Ambas as partes são divisíveis por 6, portanto a forma mais simples é 3 : 4. Da mesma forma, 6 : 9 reduz-se para 2 : 3 após dividir por 3. Uma razão em sua forma mais simples não possui número inteiro que divida todas as partes. Esta regra assume que cada parte é escalada pelo mesmo fator. Escalar ambas as partes deixa a comparação inalterada.",
        "Adicionar a mesma quantidade a cada parte não é escalar. De 3 : 2, adicionar um a ambas as partes resulta em 4 : 3. Essa é uma mistura diferente. Três partes contra duas não é o mesmo que quatro contra três. Uma receita dobrada apenas adicionando uma xícara a cada ingrediente teria um gosto errado. Apenas multiplicar ou dividir cada parte pelo mesmo número mantém a comparação. Subtrair a mesma quantidade também falha, pelo mesmo motivo. Pegue 6 : 4. Subtraia 2 de cada parte. Isso resulta em 4 : 2, que é 2 : 1. A proporção mudou, portanto a razão mudou."
      ],
      "taught": {
        "paragraphs": [
          "Multiplicar todas as partes de uma razão pelo mesmo número mantém a comparação. Começando de 3 : 2, multiplicar ambas as partes por 4 dá 12 : 8: o lote é maior, mas a mistura é a mesma. Para simplificar uma razão, divida todas as partes por um fator comum, como 18 : 24 dividindo por 6 para dar 3 : 4. Uma razão na sua forma mais simples não tem nenhum número inteiro acima de 1 dividindo todas as partes.",
          "Adicionar ou subtrair a mesma quantidade de cada parte não mantém a razão. De 3 : 2, adicionar 1 a ambas as partes dá 4 : 3, uma mistura diferente; de 6 : 4, subtrair 2 de cada uma dá 4 : 2 = 2 : 1, também diferente. Apenas multiplicar ou dividir todas as partes pelo mesmo número diferente de zero resulta numa razão equivalente."
        ],
        "keyTerms": [
          "razão equivalente",
          "simplificar",
          "forma mais simples"
        ],
        "question": "Qual razão é equivalente a 3 : 2?",
        "choices": [
          {
            "text": "12 : 8",
            "correct": true,
            "why": "Multiplicar 3 e 2 por 4 dá 12 : 8, que é a mesma comparação de 3 para 2."
          },
          {
            "text": "4 : 3",
            "correct": false,
            "why": "Isto adiciona 1 a cada parte. Adicionar altera a comparação; 3 : 2 escalonado por 4 é 12 : 8."
          },
          {
            "text": "9 : 4",
            "correct": false,
            "why": "Isto eleva ao quadrado cada parte. Elevar ao quadrado não é escalonar pelo mesmo fator: 3 : 2 torna-se 9 : 6 se multiplicado por 3."
          },
          {
            "text": "6 : 5",
            "correct": false,
            "why": "Isto adiciona 3 a cada parte. Apenas multiplicar ou dividir todas as partes mantém a razão equivalente."
          }
        ],
        "why": "Multiplicar ambas as partes de 3 : 2 por 4 dá 12 : 8, logo a comparação permanece a mesma.",
        "rule": "Multiplicar ou dividir todas as partes de uma razão pelo mesmo número diferente de zero resulta numa razão equivalente, mas adicionar ou subtrair a mesma quantidade altera-a.",
        "formula": {
          "notation": "3 : 2 × 4 = 12 : 8\n18 : 24 ÷ 6 = 3 : 4\n3 : 2 adicionar 1 a cada parte = 4 : 3   (mistura diferente)\n6 : 4 subtrair 2 = 4 : 2 = 2 : 1   (mistura diferente)",
          "meaning": "Escalonar todas as partes pelo mesmo fator mantém a mesma comparação. Adicionar ou subtrair altera os tamanhos relativos, logo a mistura muda.",
          "example": "18 : 24 simplifica-se para 3 : 4 dividindo ambas as partes por 6. A forma mais simples não tem nenhum fator comum inteiro restante."
        },
        "quickGo": {
          "prompt": "Qual é a forma mais simples de 24 : 36?",
          "choices": [
            {
              "text": "2 : 3",
              "correct": true,
              "why": "Divida ambas as partes pelo seu máximo divisor comum, 12: 24 ÷ 12 = 2 e 36 ÷ 12 = 3."
            },
            {
              "text": "4 : 6",
              "correct": false,
              "why": "Ambas as partes ainda são divisíveis por 2, logo esta não é a forma mais simples. Dividir por 12 dá 2 : 3."
            },
            {
              "text": "3 : 2",
              "correct": false,
              "why": "Isto inverte a ordem da comparação. 24 : 36 simplifica-se para 2 : 3."
            },
            {
              "text": "12 : 18",
              "correct": false,
              "why": "Ambas as partes ainda são divisíveis por 6, logo esta não é a forma mais simples. Dividir por 12 dá 2 : 3."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Partilhar uma quantidade significa dar a cada parte o seu valor",
      "paragraphs": [
        "Para partilhar um valor, primeiro some as partes da razão. Para 3 : 5, o total é oito partes. Divida o valor por oito para encontrar uma parte. Depois, multiplique pela contagem de cada parte. Vamos partilhar £80 na razão 3 : 5. Uma parte é £80 ÷ 8 = £10. A primeira parte é 3 × £10 = £30. A segunda é 5 × £10 = £50. Verificação: £30 + £50 = £80. A verificação é importante porque deteta uma contagem de partes incorreta. Se as partes não perfizerem o valor total, verifique novamente o total de partes.",
        "Um modelo de barras mostra o mesmo raciocínio com caixas. Desenhe oito caixas iguais, três para a primeira parte e cinco para a segunda. Marque uma caixa com o seu valor. Se dividisse por três ou cinco em vez de oito, sobrariam caixas. O número de caixas é sempre a soma das partes. Converta as unidades antes de partilhar ou comparar. Um metro e meio equivale a 150 centímetros. Portanto, 1.5 m : 50 cm torna-se 150 : 50. Isso simplifica para 3 : 1. Deixar metros em comparação com centímetros significaria comparar grandezas diferentes. Este método pressupõe que cada parte tem o mesmo valor."
      ],
      "taught": {
        "paragraphs": [
          "Para repartir um montante numa razão, soma as partes para encontrar o número total de partes, divide o montante por esse total para obter o valor de uma parte e, depois, multiplica pelo número de cada parte. Para 3 : 5, o total é de 8 partes; ao repartir £80, uma parte corresponde a £10, resultando em £30 e £50. Verifica se a soma das partes perfaz os £80.",
          "Um modelo de barras mostra o mesmo raciocínio com caixas iguais, desenhando o total de caixas e sombreando as correspondentes a cada parte. Converte as unidades antes de comparar ou repartir: 1,5 m : 50 cm torna-se 150 cm : 50 cm, dando 150 : 50 = 3 : 1. Deixar metros com centímetros compara unidades diferentes. O método assume que cada parte tem o mesmo valor unitário."
        ],
        "keyTerms": [
          "repartir",
          "modelo de barras",
          "unidade"
        ],
        "question": "Reparte £80 na razão 3 : 5. Quais são as partes?",
        "choices": [
          {
            "text": "£30 e £50",
            "correct": true,
            "why": "Existem 3 + 5 = 8 partes, logo, uma parte é £80 ÷ 8 = £10. As partes são 3 × £10 = £30 e 5 × £10 = £50."
          },
          {
            "text": "£50 e £30",
            "correct": false,
            "why": "Isto inverte as partes. As 3 partes vêm primeiro: £30, seguidas das 5 partes: £50."
          },
          {
            "text": "£3 e £5",
            "correct": false,
            "why": "Estes são os números das partes, não os valores monetários. Uma parte é £10, resultando em £30 e £50."
          },
          {
            "text": "£15 e £25",
            "correct": false,
            "why": "Estes valores usam uma parte de £5. As oito partes repartem £80, logo uma parte é £10."
          }
        ],
        "why": "Existem 8 partes no total, logo uma parte é £80 ÷ 8 = £10, dando 3 partes = £30 e 5 partes = £50.",
        "rule": "Para repartir um montante, soma as partes, divide o montante pelo número total de partes e, depois, multiplica por cada parte.",
        "formula": {
          "notation": "£80 em 3 : 5\npartes = 3 + 5 = 8\numa parte = £80 ÷ 8 = £10\npartes = 3 × £10 = £30 e 5 × £10 = £50\nverificação: £30 + £50 = £80\n1,5 m : 50 cm = 150 : 50 = 3 : 1",
          "meaning": "O montante é repartido igualmente pelo número total de partes. Cada parte é calculada a partir da sua contagem.",
          "example": "Um modelo de barras com oito caixas iguais mostra três caixas para £30 e cinco caixas para £50. Cada caixa vale £10."
        },
        "quickGo": {
          "prompt": "Reparte 45 na razão 4 : 5.",
          "choices": [
            {
              "text": "20 e 25",
              "correct": true,
              "why": "Existem 4 + 5 = 9 partes, logo uma parte é 45 ÷ 9 = 5. As partes são 4 × 5 = 20 e 5 × 5 = 25."
            },
            {
              "text": "25 e 20",
              "correct": false,
              "why": "Isto inverte as partes. As 4 partes vêm primeiro: 20, seguidas das 5 partes: 25."
            },
            {
              "text": "4 e 5",
              "correct": false,
              "why": "Estes são os números das partes, não as partes da repartição. Uma parte vale 5, resultando em 20 e 25."
            },
            {
              "text": "22 e 23",
              "correct": false,
              "why": "Isto divide 45 quase igualmente e ignora a razão 4 : 5. Uma parte é 5, resultando em 20 e 25."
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
      "body": "A razão 3 : 2 mostra três partes para duas partes, cinco partes iguais no total. As fatias são 3/5 e 2/5 do todo, não 3/2 ou 2/3.",
      "notation": "3 : 2   →   3 partes para 2 partes   →   3 + 2 = 5 partes no total   →   3/5 e 2/5 do todo",
      "caption": "A razão 3 : 2 tem cinco partes ao todo. A primeira parte é três dessas cinco. A segunda parte é dois. As frações do todo são 3/5 e 2/5. Elas não são 3/2 e 2/3."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "A barra é dividida em cinco caixas iguais: três caixas sombreadas para 3 e duas caixas simples para 2. O diagrama mostra a razão 3 : 2 como três partes e duas partes de um todo.",
      "notation": "3 : 2   →   [ ][ ][ ] | [ ][ ]   →   cinco partes iguais",
      "caption": "A barra tem cinco caixas porque 3 + 2 = 5. Três caixas sombreadas são três quintos da barra. As duas caixas simples são dois quintos. Apenas três caixas estariam incorretas, pois a segunda parte precisa de duas.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "3 partes",
              "units": 3,
              "shade": true
            },
            {
              "label": "2 partes",
              "units": 2
            }
          ],
          "totalLabel": "5 partes iguais"
        },
        "caption": "Uma barra dividida em cinco caixas iguais: três sombreadas e duas simples. O todo é cinco partes. A parte sombreada é 3/5. A parte simples é 2/5."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "O cálculo mostra 1.5 m : 50 cm convertidos para a mesma unidade: 150 cm : 50 cm, então 150 : 50, que simplifica para 3 : 1.",
      "notation": "1.5 m : 50 cm   →   150 cm : 50 cm   →   150 : 50   →   3 : 1",
      "caption": "Um metro e meio são 150 centímetros. A comparação é de 150 para 50. Isso simplifica para 3 : 1. Escrever 1.5 : 50 compara metros com centímetros. Isso resulta em uma razão sem sentido."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Simplifique 18 : 24 e escreva cada parte como uma fração do todo.",
      "steps": [
        {
          "move": "Encontre um número que divida ambas as partes. Seis divide 18 e 24, então divida ambos por 6.",
          "why": "Dividir cada parte pelo mesmo número mantém a comparação igual. As partes são organizadas em grupos maiores. A mistura não muda."
        },
        {
          "move": "A razão simplificada é 3 : 4. Some as partes para encontrar o todo: 3 + 4 = 7.",
          "why": "O todo é a soma das partes. A razão simplificada tem sete partes iguais no total. Combinar as duas partes forma um todo."
        },
        {
          "move": "A primeira parte é 3 das 7 partes. A segunda é 4 das 7. As frações são 3/7 e 4/7. Verifique se 3/7 + 4/7 = 1.",
          "why": "Uma fração do todo usa o total como denominador. As duas partes devem somar um. Juntas, elas são o todo. Portanto, 3 : 4 significa 3/7 e 4/7, não 3/4 e 4/3."
        }
      ],
      "answer": "3 : 4; as partes são 3/7 e 4/7 do todo"
    },
    {
      "id": "w2",
      "prompt": "Divida £84 na razão 5 : 2.",
      "steps": [
        {
          "move": "Some as partes: 5 + 2 = 7 partes iguais ao todo.",
          "why": "A razão diz quantas partes cada quinhão recebe. Ela não diz quanto vale uma parte. Somar as partes dá o número de caixas iguais."
        },
        {
          "move": "Divida £84 por 7 para encontrar o valor de uma parte. 84 ÷ 7 = £12.",
          "why": "Sete partes iguais formam £84. Então, uma parte é £84 dividido por sete. Cada quinhão é construído a partir deste valor unitário."
        },
        {
          "move": "Multiplique cada parte da razão por £12. 5 × 12 = £60 e 2 × 12 = £24. Verifique se £60 + £24 = £84.",
          "why": "A primeira parte recebe cinco das sete partes. A segunda recebe duas. Então, os quinhões são cinco e duas vezes o valor unitário. A verificação mostra que os quinhões recompõem £84 sem perda."
        }
      ],
      "answer": "£60 e £24"
    },
    {
      "id": "w3",
      "prompt": "Escreva a razão 1.5 m : 50 cm na sua forma mais simples.",
      "steps": [
        {
          "move": "Converta ambas as quantidades para a mesma unidade. 1.5 m são 150 cm, então a razão torna-se 150 cm : 50 cm.",
          "why": "Uma razão compara quantidades do mesmo tipo. Metros e centímetros são unidades de tamanhos diferentes. Converter primeiro coloca ambos os números na mesma unidade. É isso que a comparação precisa."
        },
        {
          "move": "Remova a unidade comum. Divida ambas as partes por 50. 150 ÷ 50 = 3 e 50 ÷ 50 = 1.",
          "why": "Ambas as quantidades estão em centímetros agora. A unidade comum pode ser deixada de fora da razão. Dividir ambos os números pelo mesmo fator simplifica a comparação."
        },
        {
          "move": "A forma mais simples é 3 : 1. O primeiro comprimento é três vezes o segundo.",
          "why": "A razão simplificada diz que 150 cm é três vezes 50 cm. O 3 e o 1 são a comparação. Eles não são as medidas originais. Verifique: 3 × 50 = 150."
        }
      ],
      "answer": "3 : 1"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Uma razão de 3 : 2 significa que a primeira parte é 3/2 do todo.",
      "whyItFails": "A fração 3/2 compara a primeira parte com a segunda parte. Ela não compara uma parte com o todo. O todo contém ambas as partes, então ele tem 3 + 2 = 5 partes. A primeira parte é 3/5. A segunda é 2/5. Uma parte de 3/2 seria maior que um todo. O segundo ingrediente não teria espaço.",
      "correction": "Some as partes primeiro para encontrar o todo. Então coloque cada parte sobre esse total. Para 3 : 2, as partes são 3/5 e 2/5. Essas duas frações somam 1.",
      "contrast": {
        "wrong": "3 : 2 significa que 3/2 da mistura é o primeiro ingrediente",
        "right": "3 : 2 divide a mistura em cinco partes. A primeira é 3/5 e a segunda é 2/5"
      }
    },
    {
      "id": "m2",
      "belief": "Adicionar a mesma quantidade a ambas as partes mantém uma razão equivalente.",
      "whyItFails": "Adicionar muda o tamanho das partes. Não escala ambas juntas. De 3 : 2, adicionar um resulta em 4 : 3. Quatro para três é uma comparação diferente de três para dois. A primeira parte cresce de três quintos para quatro sétimos. Somente multiplicar ou dividir cada parte mantém a comparação.",
      "correction": "Escale por multiplicação ou divisão, não por adição. Multiplique ambas as partes pelo mesmo fator para um lote maior. Divida ambas por um fator comum para simplificar. Adicionar um número muda a razão.",
      "contrast": {
        "wrong": "Adicionar 1 a ambas as partes mantém a mistura igual. 3 : 2 torna-se 4 : 3",
        "right": "Multiplicar ambas as partes por 2 dá 6 : 4, que ainda é três para dois"
      }
    },
    {
      "id": "m3",
      "belief": "Uma razão pode ser simplificada sem converter unidades diferentes primeiro.",
      "whyItFails": "Uma razão só compara quantidades na mesma unidade. A razão 1.5 m : 50 cm não é 1.5 : 50. O primeiro número conta metros. O segundo conta centímetros. Dividi-los compara um metro com um centímetro. A resposta sai cem vezes menor do que deveria.",
      "correction": "Converta ambas as quantidades para uma unidade comum antes de simplificar. 1.5 m torna-se 150 cm. Então a razão é 150 : 50, que simplifica para 3 : 1.",
      "contrast": {
        "wrong": "1.5 m : 50 cm simplifica para 1.5 : 50",
        "right": "1.5 m : 50 cm é 150 cm : 50 cm. Isso simplifica para 3 : 1"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Simplifique a razão 24 : 36.",
      "hint": "Encontre o maior número que divide ambas as partes. Ambas são múltiplos de doze. Divida cada parte por doze.",
      "answer": "2 : 3. Ambas as partes dividem por 12. 24 ÷ 12 = 2 e 36 ÷ 12 = 3",
      "feedback": {
        "correct": "Ambas as partes foram divididas pelo mesmo fator. A comparação é inalterada. A razão está na sua forma mais simples.",
        "incorrect": "O maior fator comum é 12. 24 dividido por 12 é 2 e 36 dividido por 12 é 3. Portanto, a forma mais simples é 2 : 3. Dividir apenas uma parte mudaria a comparação."
      }
    },
    {
      "id": "p2",
      "prompt": "Divida 45 na razão 4 : 5.",
      "hint": "Some as partes primeiro. Quatro partes mais cinco partes fazem nove partes iguais. Uma parte é 45 dividido por nove.",
      "answer": "20 e 25. 4 + 5 = 9, então uma parte é 45 ÷ 9 = 5. Então 4 × 5 = 20 e 5 × 5 = 25",
      "feedback": {
        "correct": "As partes foram somadas para encontrar o todo. Uma parte foi valorada. Ambos os quinhões foram verificados contra 45.",
        "incorrect": "Existem nove partes iguais, então uma parte é 5. As partes são quatro e cinco: 20 e 25. Dividir 45 por quatro ou cinco usaria uma parte como o todo."
      }
    },
    {
      "id": "p3",
      "prompt": "Farinha e açúcar são misturados na razão 5 : 2. A receita usa 300 g de farinha. Quanto açúcar é necessário? Qual é a massa total?",
      "hint": "Cinco partes de farinha equivalem a 300 g. Encontre a massa de uma parte primeiro. Então use duas partes para o açúcar.",
      "answer": "120 g de açúcar, e 420 g no total. Uma parte é 300 ÷ 5 = 60 g. Então o açúcar é 2 × 60 = 120 g. O total é 300 + 120 = 420 g.",
      "feedback": {
        "correct": "Você valorou uma parte a partir da farinha. Você a usou para o açúcar e para o total. A razão foi aplicada da mesma forma cada vez.",
        "incorrect": "Cinco partes de farinha são 300 g, então uma parte é 60 g. O açúcar são duas partes, 120 g. O total é 300 + 120 = 420 g. Dividir 300 por 2 inverteria a razão."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Simplifique a razão 45 : 60.",
      "modelAnswer": "3 : 4",
      "marking": [
        "Divide ambas as partes pelo mesmo fator comum, aqui 15.",
        "Dá a razão na sua forma mais simples como 3 : 4."
      ],
      "check": {
        "accepted": [
          "3 : 4",
          "3:4",
          "3 to 4"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Um aluno diz que 3 : 2 significa que a primeira parte é 3/2 do todo. Explique o que está errado. Escreva as duas partes como frações do todo.",
      "modelAnswer": "A razão 3 : 2 compara a primeira parte com a segunda parte, e não com o todo. O todo contém ambas as partes, logo tem 3 + 2 = 5 partes iguais. A primeira parte é portanto 3/5 do todo e a segunda é 2/5. A fração 3/2 compara a primeira parte com a segunda parte, e é maior do que um todo porque a primeira parte é maior do que a segunda; não pode ser uma parte do todo quando a segunda parte também tem de caber dentro dele. A verificação é que 3/5 + 2/5 = 1, pelo que as duas partes representam a mistura inteira.",
      "marking": [
        "Identifica que a razão compara parte com parte, enquanto uma fração do todo compara uma parte com o total.",
        "Soma as partes para obter um todo de cinco partes.",
        "Dá 3/5 e 2/5 e verifica que a sua soma é um."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Divida 72 na razão 5 : 4.",
      "modelAnswer": "40 e 32",
      "marking": [
        "Soma as partes para obter nove partes iguais e divide 72 por 9.",
        "Multiplica 5 e 4 pelo valor de uma parte, 8."
      ],
      "check": {
        "accepted": [
          "40 and 32",
          "40:32",
          "40,32",
          "40 and 32 pounds"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Simplifique a razão 1,5 m : 50 cm. Explique porque é que as unidades devem ser convertidas antes de a razão ser simplificada.",
      "modelAnswer": "1,5 m é 150 cm, logo a razão é 150 cm : 50 cm. As unidades são agora iguais, pelo que ambas as partes podem ser divididas por 50 para dar 3 : 1. Sem converter, 1,5 : 50 compararia metros com centímetros, e os dois números estariam a contar unidades de tamanhos diferentes; a razão não descreveria a mesma comparação.",
      "marking": [
        "Converte 1,5 m para 150 cm.",
        "Simplifica 150 : 50 para 3 : 1.",
        "Explica que uma razão compara contagens da mesma unidade, pelo que as unidades devem coincidir primeiro."
      ]
    },
    {
      "id": "a5",
      "kind": "constructed-response",
      "prompt": "Uma mistura de tinta usa azul e branco na razão 2 : 5. Um decorador tem 1,2 litros de azul e 4 litros de branco. Se todo o azul for usado, quanto branco é necessário e quanto sobra? Se todo o branco for usado em vez disso, quanto azul é necessário? Que cor limita a mistura?",
      "modelAnswer": "Para cada 2 litros de azul, a mistura precisa de 5 litros de branco, logo 1,2 litros de azul precisam de 1,2 × 5/2 = 3 litros de branco. Isso deixa 4 − 3 = 1 litro de branco. Usar todos os 4 litros de branco exigiria 4 × 2/5 = 1,6 litros de azul, o que é 0,4 litros a mais do que o decorador tem. O azul é portanto a cor limitante: o stock de branco é mais do que suficiente para todo o azul, mas o azul não é suficiente para todo o branco.",
      "marking": [
        "Ajusta a proporção de 2 partes de azul para 1,2 litros, em vez de somar a mesma quantidade a ambos os lados.",
        "Encontra 3 litros de branco necessários e 1 litro restante.",
        "Encontra 1,6 litros de azul necessários para todo o branco e identifica o azul como limitante."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Uma mistura de betão usa cimento e areia na razão 1 : 4 em massa. Um construtor tem 150 kg de cimento e 750 kg de areia. Se o construtor usar todos os 150 kg de cimento, quanta areia é necessária, quanta areia sobra, e o que seria necessário para usar todos os 750 kg de areia em vez disso?",
      "whyItTransfers": "O aluno deve escolher o todo a partir de um stock real em vez de partilhar um total que já foi dado. A razão permanece inalterada, mas a questão pergunta qual ingrediente limita a mistura, pelo que a aritmética tem de estar ligada a uma decisão. Essa é uma tarefa diferente de dividir uma quantidade indicada, mesmo que utilize as mesmas partes.",
      "answer": "Com 150 kg de cimento, a razão 1 : 4 requer 4 × 150 = 600 kg de areia, pelo que restam 750 − 600 = 150 kg de areia. Para usar todos os 750 kg de areia na mesma razão, o cimento necessário é 750 ÷ 4 = 187,5 kg, o que é 37,5 kg a mais do que o construtor tem. O cimento é portanto o ingrediente limitante; usar toda a areia exigiria mais cimento, e não uma razão diferente.",
      "marking": [
        "Usa a razão para calcular 600 kg de areia para 150 kg de cimento.",
        "Subtrai para encontrar 150 kg de areia restantes.",
        "Divide 750 por 4 para encontrar 187,5 kg de cimento e afirma que faltam 37,5 kg ao construtor.",
        "Explica que a razão se mantém 1 : 4; apenas as quantidades disponíveis decidem qual ingrediente limita o lote."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Simplifique 16 : 24.",
      "answer": "2 : 3, porque ambas as partes dividem por 8. A comparação permanece inalterada; as partes foram simplesmente agrupadas em unidades maiores.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Divida 35 na razão 2 : 5.",
      "answer": "10 e 25. Há sete partes, uma parte é 5, e as partes são 2 × 5 e 5 × 5.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Uma razão é 4 : 5 e o todo é 63. Quais são as duas partes?",
      "answer": "28 e 35. Há nove partes, 63 ÷ 9 = 7, e 4 × 7 = 28 enquanto 5 × 7 = 35.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Consegue explicar uma razão como uma comparação de partes e encontrar o todo?",
    "Consegue escrever cada parte como uma fração do todo?",
    "Consegue simplificar uma razão e criar uma razão equivalente por escala?",
    "Consegue dividir uma quantidade numa dada razão e verificar as partes?",
    "Consegue converter unidades antes de simplificar uma razão como 1,5 m : 50 cm?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Cada razão é lida em palavras — três para dois — e o modelo de barras é descrito como três caixas sombreadas de um total de cinco caixas iguais, para que os dois pontos nunca sejam a única pista."
    },
    {
      "need": "dyslexia",
      "alternative": "As partes são listadas em linhas separadas antes de a notação de razão aparecer, e cada exemplo de partilha repete os mesmos três passos: somar as partes, calcular o valor de uma parte, multiplicar cada parte."
    },
    {
      "need": "motor",
      "alternative": "Todas as respostas são escritas como números ou frases curtas; não é necessário arrastar ou colorir para demonstrar o método da razão."
    },
    {
      "need": "colour-vision",
      "alternative": "O modelo de barras rotula cada grupo com a contagem das suas partes e a sua quota, para que os dois grupos não dependam de uma diferença de cor."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Escrito para a OpenMind.",
      "reproduction": "none",
      "note": "Todas as explicações, exemplos, exercícios, avaliações e a transferência de misturas concretas são originais da OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Âmbito citado de acordo com o conteúdo publicado de matemática do GCSE para razão, proporção e taxas de variação.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Equipa curricular OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-09",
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

export const PORTUGUESE_TITLE = "Razão";
