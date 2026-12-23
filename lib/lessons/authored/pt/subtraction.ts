import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (pt). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "subtraction",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemática GCSE, número: subtração e métodos escritos",
    "level": "Da etapa-chave 2 à etapa-chave 3",
    "note": "Objetivo formulado a partir do conteúdo oficial da disciplina; não se reproduz texto da especificação."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Subtrair um número inteiro de outro usando um método escrito, trocando uma dezena quando uma coluna não puder ser reduzida.",
      "evidence": "O aluno calcula 63 menos 28 como 35 e mostra a dezena trocada na coluna das unidades, em vez de inverter os dígitos para evitar a troca."
    },
    {
      "statement": "Dizer o que as respostas de subtração representam e escolher entre subtrair (tirar) e encontrar a diferença.",
      "evidence": "O aluno responde a uma pergunta de 'quanto sobra' e a uma pergunta de 'qual a diferença' com o mesmo cálculo, e identifica qual leitura a questão exigia."
    },
    {
      "statement": "Verificar uma subtração adicionando a resposta de volta e estimando primeiro.",
      "evidence": "O aluno verifica 300 menos 47 como 253 adicionando 253 e 47, e rejeita uma resposta maior que o valor inicial."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "addition"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Em 63, quanto vale o 6 e quanto vale o 3?",
        "answer": "O 6 vale sessenta e o 3 vale três, por causa de suas colunas.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Se você separar uma dezena em unidades, quantas unidades você terá?",
        "answer": "Dez unidades, porque uma dezena são dez unidades escritas em um símbolo.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "Quanto é 35 mais 28?",
        "answer": "63. A verificação no final de uma subtração adiciona a resposta de volta, então esse fato deve estar disponível. Se não estiver, adicione as dezenas e unidades separadamente com contadores ou uma soma escrita, depois retorne à subtração.",
        "targets": [
          "addition"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Um pote contém 63 bolas de gude: 40 vermelhas e 23 azuis. Uma pergunta pede quantas bolas de gude não são azuis. Outra pergunta pede quantas bolas de gude vermelhas existem a mais do que azuis. Ambas as perguntas usam subtração, mas o que você começa e o que a resposta significa são diferentes.",
    "why": "A subtração inverte a adição, portanto, adicionar a resposta de volta verifica o trabalho. O método escrito é o método das colunas com um movimento novo: quando uma coluna não pode perder seu dígito, troque uma unidade da próxima coluna por dez unidades. Nomear as duas quantidades primeiro informa qual leitura do cálculo você precisa."
  },
  "explanation": [
    {
      "heading": "Duas perguntas, um cálculo",
      "paragraphs": [
        "A subtração responde a dois tipos de pergunta, e ambas usam o mesmo sinal de menos. A primeira pergunta o que resta após uma parte ser removida. De uma sacola de 63 contadores, tirar 23 deixa 40. A segunda pergunta a lacuna entre duas quantidades. O vermelho marca 40 pontos e o azul marca 23. A lacuna é de 17 pontos. Na primeira pergunta, o número inicial é 63, o todo. Na segunda, o número inicial é 40, a parte maior. Decida qual pergunta está sendo feita antes de escolher os números. As palavras ao redor dos números geralmente indicam qual delas é.",
        "Mais dois exemplos mostram as mesmas duas leituras. Um ônibus transporta 52 pessoas e 19 descem na parada. Isso é 52 − 19 = 33 pessoas ainda a bordo. Sam economizou 52 libras e Tom economizou 19 libras. Isso é 52 − 19 = 33 libras a mais. Os números e a resposta coincidem, mas a pergunta difere. Uma pergunta de 'quanto resta' remove uma parte do todo. Uma pergunta de 'quanto a mais' mede a distância ao longo de uma linha. Nomear as duas quantidades primeiro evita que a segunda leitura seja perdida."
      ],
      "taught": {
        "paragraphs": [
          "A subtração responde a duas perguntas com o mesmo sinal de menos. Uma pergunta de subtração (tirar) começa com um todo e remove uma parte: 52 pessoas no ônibus, 19 descem, e restam 52 − 19 = 33. Uma pergunta de diferença compara duas quantidades e encontra a lacuna: 52 libras economizadas contra 19 libras economizadas resulta em 52 − 19 = 33 libras a mais.",
          "Os números podem ser os mesmos enquanto o significado muda. Na pergunta de subtração, o número inicial é o todo. Na pergunta de diferença, o número inicial é a parte maior. Leia as palavras ao redor dos números e nomeie o que está sendo removido ou comparado antes de calcular."
        ],
        "keyTerms": [
          "subtração",
          "diferença",
          "todo"
        ],
        "question": "Um ônibus transporta 52 pessoas e 19 descem. Qual cálculo encontra quantas restam?",
        "choices": [
          {
            "text": "52 − 19",
            "correct": true,
            "why": "Começar com o todo 52 e remover 19 deixa 33 pessoas no ônibus."
          },
          {
            "text": "52 + 19",
            "correct": false,
            "why": "Adicionar aumentaria o número de pessoas. As 19 desceram, então elas devem ser removidas."
          },
          {
            "text": "19 − 52",
            "correct": false,
            "why": "Isso subtrai o todo da parte e dá um número negativo. O todo 52 vem primeiro."
          },
          {
            "text": "52 ÷ 19",
            "correct": false,
            "why": "A divisão compartilha ou agrupa uma quantidade. Esta pergunta remove uma parte de um todo."
          }
        ],
        "why": "Uma pergunta de tirar subtrai a parte do todo; uma pergunta de lacuna subtrai a menor quantidade da maior.",
        "rule": "A subtração encontra o que resta após uma parte ser removida ou a diferença entre duas quantidades, e a redação indica qual delas é necessária.",
        "formula": {
          "notation": "subtrair (tirar): 52 − 19 = 33 restantes\ndiferença: 52 − 19 = 33 a mais\n52 pessoas no ônibus, 19 descem\nSam tem £19, Tom tem £52: lacuna de £33",
          "meaning": "Uma subtração atende a ambas as leituras. Na leitura de subtrair, o todo vem primeiro; na leitura de diferença, a maior quantidade vem primeiro.",
          "example": "Tom economizou £52 e Sam £19. A lacuna é £52 − £19 = £33, então Tom tem £33 a mais."
        },
        "quickGo": {
          "prompt": "Um pote tem 63 bolas de gude, 23 delas azuis. Qual cálculo fornece quantas não são azuis?",
          "choices": [
            {
              "text": "63 − 23",
              "correct": true,
              "why": "O todo é 63 e a parte azul é 23, então a parte que não é azul é 63 − 23 = 40."
            },
            {
              "text": "23 − 63",
              "correct": false,
              "why": "Isso subtrai o todo da parte. O todo 63 deve vir primeiro."
            },
            {
              "text": "63 + 23",
              "correct": false,
              "why": "Adicionar dá um total maior que o pote. As bolas de gude não azuis são a parte restante, então subtraia."
            },
            {
              "text": "63 ÷ 23",
              "correct": false,
              "why": "Isso pergunta quantos grupos de 23 cabem em 63, não quantas bolas de gude restam."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Trocar é o inverso de levar",
      "paragraphs": [
        "Para números maiores, alinhe os dígitos em colunas por valor posicional. Comece com a coluna das unidades à direita. Em 63 − 28, o dígito das unidades é 3 e deve perder 8. Você não pode tirar 8 unidades de 3 unidades. Troque uma dezena da coluna das dezenas por dez unidades. A coluna das dezenas cai de 6 para 5. A coluna das unidades sobe de 3 para 13. Agora subtraia: 13 − 8 = 5. Depois 5 − 2 = 3 dezenas. Portanto, 63 − 28 = 35. Verifique adicionando de volta: 35 + 28 = 63.",
        "Uma troca altera a forma de um número, não seu tamanho. Uma dezena e dez unidades valem a mesma quantidade. Portanto, 6 dezenas e 3 unidades correspondem a 5 dezenas e 13 unidades. Um pequeno 1 escrito ao lado da coluna das unidades marca a troca. Ele mostra ao próximo leitor de onde vieram as unidades extras. O método das colunas assume que cada dígito permanece em sua própria coluna de valor posicional. Também assume que cada coluna carrega apenas depois de passar de nove. Quando a coluna das dezenas é zero, olhe um lugar mais à esquerda. Em 300 − 47, não há dezenas para trocar. Transforme uma centena em dez dezenas, depois uma dezena em dez unidades. A coluna das centenas então retém 2 e as dezenas retêm 9. Então 10 − 7 = 3 nas unidades. As dezenas dão 9 − 4 = 5. Portanto, 300 − 47 = 253.",
        "Os decimais usam as mesmas colunas, com décimos e centésimos adicionados à direita. Dê a ambos os números o mesmo número de casas primeiro. Escreva 4.2 como 4.20 antes de subtrair 1.65. A coluna dos centésimos retém 0 e deve perder 5. Troque um décimo por dez centésimos. A coluna dos décimos cai de 2 para 1. Os centésimos tornam-se 10. Em seguida, a coluna dos décimos retém 1 e deve perder 6. Troque uma unidade por dez décimos. As unidades caem de 4 para 3. Os décimos tornam-se 11. Portanto, 10 − 5 = 5. Depois 11 − 6 = 5. E 3 − 1 = 2. Portanto, 4.20 − 1.65 = 2.55. Alinhe os pontos decimais e a resposta mantém seu lugar."
      ],
      "taught": {
        "paragraphs": [
          "Escreva números maiores em colunas por valor posicional e comece pelas unidades. Em 63 − 28, a coluna das unidades não pode tirar 8 de 3. Troque uma dezena da coluna das dezenas por dez unidades. A coluna das dezenas cai de 6 para 5 e a coluna das unidades sobe de 3 para 13. Agora 13 − 8 = 5 unidades e 5 − 2 = 3 dezenas, resultando em 35.",
          "Uma troca mantém o valor igual porque uma dezena é igual a dez unidades. É o inverso do movimento de levar (vai-um) usado na adição. Quando uma coluna é zero, olhe um lugar mais à esquerda: em 300 − 47, transforme uma centena em dez dezenas, depois uma dezena em dez unidades, resultando em 253. Os decimais usam as mesmas colunas após alinhar os pontos decimais, portanto 4.20 − 1.65 = 2.55."
        ],
        "keyTerms": [
          "troca",
          "inverso",
          "coluna"
        ],
        "question": "Em 63 − 28, por que você deve trocar antes de subtrair?",
        "choices": [
          {
            "text": "A coluna das unidades não pode tirar 8 de 3",
            "correct": true,
            "why": "Uma dezena é trocada por dez unidades, então as unidades tornam-se 13 e 13 − 8 pode ser feito."
          },
          {
            "text": "Porque o dígito das dezenas é maior",
            "correct": false,
            "why": "As dezenas estão bem. O problema está na coluna das unidades, onde 3 é menor que 8."
          },
          {
            "text": "Para tornar a resposta maior",
            "correct": false,
            "why": "A troca não altera o valor de 63. Ela apenas altera a forma escrita para 5 dezenas e 13 unidades."
          },
          {
            "text": "Porque a subtração sempre começa com o dígito maior",
            "correct": false,
            "why": "Tirar o dígito menor do maior dá a resposta errada. Troque da próxima coluna em vez disso."
          }
        ],
        "why": "Quando o dígito superior é menor, troque uma unidade da coluna à esquerda por dez na coluna atual.",
        "rule": "Quando uma coluna não puder ser subtraída, troque uma da próxima coluna à esquerda por dez da coluna atual.",
        "formula": {
          "notation": "63 − 28:\n6 dezenas 3 unidades = 5 dezenas 13 unidades\n13 − 8 = 5 unidades\n5 − 2 = 3 dezenas\n63 − 28 = 35\nverificação: 35 + 28 = 63",
          "meaning": "Uma dezena torna-se dez unidades, então a quantidade permanece 63 enquanto a coluna das unidades tem o suficiente para subtrair.",
          "example": "Para 300 − 47, troque uma centena por dez dezenas, depois uma dezena por dez unidades: 10 − 7 = 3 unidades e 9 − 4 = 5 dezenas, resultando em 253."
        },
        "quickGo": {
          "prompt": "Calcule 52 − 37.",
          "choices": [
            {
              "text": "15",
              "correct": true,
              "why": "Troque uma dezena: 4 dezenas e 12 unidades. Então 12 − 7 = 5 unidades e 4 − 3 = 1 dezena, resultando em 15."
            },
            {
              "text": "25",
              "correct": false,
              "why": "Isso tirou o dígito menor do maior em cada coluna: 7 − 2 = 5 e 5 − 3 = 2. Subtraia na outra ordem após trocar."
            },
            {
              "text": "115",
              "correct": false,
              "why": "A troca altera 52 para 4 dezenas e 12 unidades, não para 115. Então 12 − 7 = 5 e 4 − 3 = 1."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Verifique as unidades: 12 − 7 = 5, não 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "A resposta é verificável, porque a operação tem um inverso",
      "paragraphs": [
        "Uma linha numérica transforma a subtração em um salto. Para 40 − 23, comece em 23 e pule até 40. Salte 7 para chegar a 30, depois 10 mais para chegar a 40. Os dois saltos fazem 17, a lacuna. Contar para cima assume que ambos os números ficam na mesma linha numérica. Funciona para lacunas e para troco de uma compra. Uma loja tira 23 libras de uma nota de 40 libras. Conte de 23 até 40 e devolva 17 libras.",
        "A subtração é o inverso da adição. Adicionar a resposta de volta deve chegar ao início. Se 300 − 47 = 253, então 253 + 47 = 300. Uma verificação que erra o início mostra um deslize em uma coluna. Uma estimativa fornece uma segunda rede de segurança. Arredonde primeiro: 300 − 50 = 250. Uma resposta próxima de 250 tem o tamanho certo. Uma resposta maior que o início não pode estar correta. Isso é verdade quando uma quantidade positiva é retirada. Tirar mais do que você começa dá uma resposta negativa. Por exemplo, 12 − 20 = −8. Isso é permitido, e significa que o todo era muito pequeno. Leia a pergunta novamente antes de aceitá-la. Verifique o sinal tão cuidadosamente quanto os dígitos."
      ],
      "taught": {
        "paragraphs": [
          "A subtração é o inverso da adição. Adicione a resposta de volta ao número removido e você deve retornar ao início. Se 300 − 47 = 253, então 253 + 47 = 300, portanto o cálculo verifica. Uma linha numérica mostra a mesma coisa que contar para cima a partir da menor quantidade até a maior.",
          "Uma estimativa fornece uma segunda verificação de tamanho. Para 300 − 47, arredonde para 300 − 50 = 250, portanto uma resposta próxima de 250 é plausível. Quando uma quantidade positiva é retirada de um início positivo, a resposta deve ser menor que o início. Tirar mais do que você tem dá um resultado negativo, como 12 − 20 = −8, o que é permitido e significa que o todo era muito pequeno."
        ],
        "keyTerms": [
          "inverso",
          "estimativa",
          "negativo"
        ],
        "question": "Qual adição verifica 300 − 47 = 253?",
        "choices": [
          {
            "text": "253 + 47 = 300",
            "correct": true,
            "why": "Adicionar a quantidade removida de volta à resposta retorna o início, portanto a subtração está correta."
          },
          {
            "text": "300 + 47 = 347",
            "correct": false,
            "why": "Isso adiciona 47 ao início em vez de à resposta. Não verifica a subtração."
          },
          {
            "text": "253 − 47 = 300",
            "correct": false,
            "why": "Isso subtrai 47 novamente em vez de adicioná-lo de volta. 253 − 47 é 206, não 300."
          },
          {
            "text": "300 + 253 = 47",
            "correct": false,
            "why": "Nem a operação nem os números estão dispostos para retornar o início."
          }
        ],
        "why": "Adicionar a quantidade removida à resposta deve retornar o número inicial.",
        "rule": "Adicione a resposta de volta à quantidade removida para verificar uma subtração, e use uma estimativa para rejeitar uma resposta de tamanho errado.",
        "formula": {
          "notation": "300 − 47 = 253\nverificação: 253 + 47 = 300\nestimativa: 300 − 50 = 250\n4.20 − 1.65 = 2.55\nverificação: 2.55 + 1.65 = 4.20",
          "meaning": "A operação inversa retorna o início. Arredondar para números próximos verifica se a resposta é do tamanho certo.",
          "example": "Uma resposta acima de 300 para 300 − 47 não pode estar certa, porque uma quantidade positiva foi removida. A estimativa 250 aponta para uma resposta próxima de 253."
        },
        "quickGo": {
          "prompt": "Qual adição prova que 81 − 46 = 35?",
          "choices": [
            {
              "text": "35 + 46 = 81",
              "correct": true,
              "why": "Adicionar a quantidade removida 46 à resposta 35 retorna o início 81."
            },
            {
              "text": "35 + 81 = 46",
              "correct": false,
              "why": "Isso adiciona a resposta ao início. Uma verificação deve adicionar a resposta à quantidade removida."
            },
            {
              "text": "46 − 35 = 81",
              "correct": false,
              "why": "Subtrair a resposta não desfaz a subtração. Adicione a resposta de volta em vez disso."
            },
            {
              "text": "81 + 46 = 127",
              "correct": false,
              "why": "Isso adiciona os dois números originais. Não usa a resposta para verificar a subtração."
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
      "body": "A subtração escrita troca uma dezena por dez unidades, então 63 torna-se cinco dezenas e treze unidades. A equação mostra que treze unidades tirando oito deixa cinco, e cinco dezenas tirando dois deixa três: trinta e cinco.",
      "notation": "63 − 28 = 35",
      "caption": "Treze unidades tirando oito deixa cinco. Cinco dezenas tirando dois deixa três. A resposta é 35. A troca de uma dezena por dez unidades é o único movimento novo."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Os blocos de base dez mostram 63 como cinco dezenas e treze unidades após uma barra ser quebrada em dez cubos. A imagem mostra oito cubos removidos, deixando três dezenas e cinco unidades, o que é trinta e cinco.",
      "notation": "5 dezenas + 13 unidades  −  2 dezenas + 8 unidades  =  3 dezenas + 5 unidades",
      "caption": "A imagem mostra a troca. Uma barra torna-se dez cubos. A contagem de dezenas cai em um e a contagem de unidades sobe em dez. O total permanece 63, e oito cubos agora podem ser retirados."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "A linha numérica conta de 28 a 63 em dois saltos: primeiro para 35, depois para 63. Os saltos mostram que a lacuna é 35, portanto a subtração mede a lacuna entre os dois números.",
      "notation": "28 → 35 → 63",
      "caption": "Conte de 28 a 63 e a lacuna é 35. Tire 28 de 63 e a resposta também é 35. A subtração mede a lacuna entre os dois números. Ambas as leituras concordam, então a verificação é simples."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Calcule 300 menos 47.",
      "steps": [
        {
          "move": "Escreva os números em colunas: 3 centenas, 0 dezenas, 0 unidades, menos 4 dezenas e 7 unidades.",
          "why": "As colunas devem estar visíveis primeiro. Só então você pode ver que esta soma precisa de duas trocas."
        },
        {
          "move": "A coluna das unidades não pode perder 7 e a coluna das dezenas está vazia. Troque uma centena por dez dezenas primeiro.",
          "why": "Uma troca precisa de uma coluna com algo nela. Consertar a coluna das dezenas vazia primeiro torna a próxima troca possível."
        },
        {
          "move": "Troque uma dessas dezenas por dez unidades. Então 10 − 7 = 3.",
          "why": "A coluna das dezenas agora retém 10. Tirar uma deixa 9 dezenas e 10 unidades, e a quantidade ainda é 300."
        },
        {
          "move": "Subtraia as dezenas: 9 − 4 = 5. A resposta é 253.",
          "why": "Nove dezenas tirando quatro deixa cinco. A resposta está abaixo de 300, que é a direção que a estimativa forneceu."
        }
      ],
      "answer": "253"
    },
    {
      "id": "w2",
      "prompt": "Calcule 63 menos 28, depois verifique a resposta.",
      "steps": [
        {
          "move": "Troque uma dezena por dez unidades. A coluna das unidades retém 13 e a coluna das dezenas retém 5.",
          "why": "Três unidades não podem perder oito. A troca mantém o total em 63 e dá o suficiente para a coluna das unidades."
        },
        {
          "move": "Subtraia: 13 − 8 = 5, e 5 − 2 = 3.",
          "why": "Ambas as colunas agora podem ser reduzidas diretamente, então nenhuma troca adicional é necessária."
        },
        {
          "move": "Verifique adicionando: 35 + 28 = 63, o número com o qual você começou.",
          "why": "A verificação retorna o início, como o inverso promete. Uma resposta errada geralmente falha nesta etapa."
        }
      ],
      "answer": "35"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Em cada coluna, tire o dígito menor do maior.",
      "whyItFails": "Essa regra dá a mesma resposta de qualquer maneira. Então 63 − 28 e 28 − 63 coincidiriam. A subtração não é comutativa: a ordem nomeia o que é removido. Invertê-la altera a resposta e seu significado.",
      "correction": "Quando uma coluna não pode ser reduzida, troque uma da coluna à esquerda. Não troque os dígitos. 13 − 8 = 5, e restam cinco dezenas.",
      "contrast": {
        "wrong": "63 − 28 = 45, tirando 3 de 8 na coluna das unidades",
        "right": "63 − 28 = 35, trocando uma dezena por dez unidades"
      }
    },
    {
      "id": "m2",
      "belief": "Contar para cima pode tornar a resposta maior que o início.",
      "whyItFails": "Contar para cima encontra a lacuna. Não adiciona uma segunda quantidade. Uma lacuna não pode ser maior que o número maior. Portanto, uma resposta acima do início é impossível, não um quase acerto.",
      "correction": "Estime primeiro. 300 tirando cerca de 50 é cerca de 250. A resposta deve ficar abaixo de 300. Uma resposta acima do início significa que as colunas foram adicionadas.",
      "contrast": {
        "wrong": "300 − 47 = 347, porque 300 e 47 foram combinados",
        "right": "300 − 47 = 253, que está abaixo de 300 como tirar deve ser"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Calcule 52 menos 37.",
      "hint": "A coluna das unidades não pode perder 7. Decida o que trocar antes de subtrair.",
      "answer": "15, porque uma dezena é trocada para fazer doze unidades",
      "feedback": {
        "correct": "Você trocou primeiro, então ambas as colunas puderam ser subtraídas.",
        "incorrect": "12 − 7 = 5 e 4 − 3 = 1. A resposta é 15, então verifique onde a troca foi feita."
      }
    },
    {
      "id": "p2",
      "prompt": "Uma loja tem 250 caixas e vende 76. Aproximadamente quantas restam, e 326 é uma resposta possível?",
      "hint": "Arredonde ambos os números primeiro. Depois diga para qual lado a resposta deve ir.",
      "answer": "Cerca de 170, então 326 é impossível: vender caixas não pode deixar mais do que você tinha",
      "feedback": {
        "correct": "A estimativa excluiu uma resposta que a subtração não pode produzir.",
        "incorrect": "250 tirando cerca de 80 deixa cerca de 170. Não pode ser 326, porque vender não pode deixar mais do que você tinha."
      }
    },
    {
      "id": "p3",
      "prompt": "Verifique se 81 menos 46 é igual a 35 adicionando de volta.",
      "hint": "Adicione a resposta ao número que está sendo subtraído.",
      "answer": "Sim: 35 mais 46 é 81, então a subtração está correta",
      "feedback": {
        "correct": "Adicionar de volta retornou o início, que é para o que a verificação serve.",
        "incorrect": "35 + 46 = 81, então a subtração está certa. Verifique sua coluna das dezenas novamente."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Calcule 400 menos 86.",
      "modelAnswer": "314",
      "marking": [
        "Troca uma centena por dez dezenas, depois uma dezena por dez unidades, antes de reduzir a coluna das unidades.",
        "Fornece uma resposta abaixo de quatrocentos, como subtrair deve."
      ],
      "check": {
        "accepted": [
          "314"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Um aluno calcula 63 menos 28 e escreve 45, explicando que tirou 3 de 8 na coluna das unidades. Explique o que deu errado e a resposta correta. Refira-se às quantidades, não a uma regra.",
      "modelAnswer": "Tirar 3 de 8 inverteu a subtração naquela coluna, o que torna a resposta a mesma qualquer que seja o número no topo, então não pode estar certo. Três unidades não podem perder oito, então uma das seis dezenas é trocada por dez unidades: a coluna das dezenas cai para cinco e a coluna das unidades torna-se treze. Treze menos oito é cinco, cinco dezenas menos duas dezenas são três dezenas, e a resposta é 35. Adicionar 35 e 28 retorna 63, o que a verifica.",
      "marking": [
        "Identifica que inverter os dígitos em uma coluna altera qual quantidade está sendo subtraída.",
        "Descreve a troca de uma dezena por dez unidades, com a contagem de dezenas caindo em um.",
        "Fornece 35 e a apoia com uma verificação de adição."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Um pote tem 74 contadores vermelhos e 58 contadores azuis. (a) Escreva a subtração que responde 'quantos vermelhos a mais do que azuis?'. (b) Resolva-a.",
      "modelAnswer": "(a) 74 menos 58. A comparação começa do grupo vermelho, não do todo. (b) 16 contadores vermelhos a mais. Troque uma dezena por dez unidades: 14 menos 8 é 6, e 6 dezenas menos 5 dezenas é 1 dezena, resultando em 16.",
      "marking": [
        "Escolhe 74 menos 58, não 74 menos 16 ou 132 menos 74.",
        "Explica que a comparação usa os dois grupos, não o todo e um grupo.",
        "Fornece 16 e a verifica adicionando 16 e 58 para obter 74."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Um aluno diz que 402 menos 158 é 444. Explique por que a resposta é impossível, depois forneça a resposta correta.",
      "modelAnswer": "Tirar 158 de 402 deve deixar menos que 402, porque uma quantidade está sendo removida. 444 é maior que o número inicial, então não pode ser um resultado de subtração aqui. A resposta correta é 244: troque uma centena por dez dezenas e uma dezena por dez unidades, depois subtraia.",
      "marking": [
        "Afirma que a subtração deve reduzir a quantidade inicial quando uma quantidade positiva é removida.",
        "Rejeita 444 porque é maior que 402.",
        "Fornece 244 e a apoia adicionando 244 e 158 para obter 402."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Duas cidades estão a 147 km de distância. Um motorista percorreu 89 km. Calcule a distância restante. Explique por que contar para cima a partir de 89 coincide com 147 menos 89.",
      "whyItTransfers": "A pergunta é formulada como distância restante em vez de subtração, e pede ao aluno que justifique o método em vez de apenas produzir o número. Escolher a leitura da operação é o ato transferível.",
      "answer": "Restam 58 km. Contar para cima a partir de 89 até 147 passa por 100 e depois mais 47, portanto a lacuna é 58; tirar 89 de 147 remove a mesma distância, então ambos os métodos medem a mesma lacuna.",
      "marking": [
        "Fornece 58 km.",
        "Explica que ambos os métodos medem a lacuna entre as duas quantidades.",
        "Mostra os passos de contar para cima ou a subtração escrita consistentemente."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Calcule 74 menos 38.",
      "answer": "36, porque trocar uma dezena faz quatorze unidades e quatorze menos oito é seis.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "O que deve ser adicionado a 47 para fazer 100?",
      "answer": "53, porque 47 mais 53 é 100.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Calcule 500 menos 268, e descreva as trocas que você precisou.",
      "answer": "232. Troque uma centena por dez dezenas, depois uma dezena por dez unidades, para que a coluna das unidades possa subtrair oito; a resposta verifica porque 232 mais 268 é 500.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Você consegue distinguir uma pergunta de tirar (subtrair) de uma pergunta de diferença?",
    "Você consegue trocar uma dezena por dez unidades quando uma coluna não pode ser subtraída?",
    "Você consegue verificar uma subtração adicionando de volta e estimando?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "A coluna trocada é anunciada com seus valores antes e depois, portanto a mudança de forma é ouvida em vez de inferida de um número flutuante."
    },
    {
      "need": "dyslexia",
      "alternative": "As colunas são regradas e rotuladas, e a troca é mostrada como uma dezena riscada com dez unidades escritas na coluna ao lado."
    },
    {
      "need": "colour-vision",
      "alternative": "As quantidades trocadas são marcadas por forma e rótulo, nunca apenas por uma mudança de cor."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Escrito para a OpenMind.",
      "reproduction": "none",
      "note": "Todas as explicações, exemplos, exercícios e avaliações desta lição são originais da OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Âmbito citado de acordo com o conteúdo publicado de matemática do GCSE para números.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Equipe curricular OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-04",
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

export const PORTUGUESE_TITLE = "Subtração";
