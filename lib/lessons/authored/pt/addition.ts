import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (pt). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "addition",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemática GCSE, número: adição e métodos escritos",
    "level": "Da etapa-chave 2 à etapa-chave 3",
    "note": "Objetivo redigido face ao conteúdo publicado da disciplina; não é reproduzido qualquer texto da especificação."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Somar dois números inteiros com um método escrito que alinha os valores posicionais, transportando um grupo de dez para a coluna seguinte.",
      "evidence": "O aluno calcula 47 mais 25 como 72 e mostra as dez unidades trocadas por uma dezena, em vez de escrever um total de dois dígitos dentro de uma única coluna."
    },
    {
      "statement": "Dizer por que a adição dá o mesmo total em qualquer ordem, e usar isso para escolher uma ordem mais fácil.",
      "evidence": "O aluno reordena 198 mais 203 como 200 mais 201, ou adiciona 2 a um número e retira 2 do outro, e afirma que o total permanece inalterado."
    },
    {
      "statement": "Verificar uma adição estimando primeiro e fazendo a operação inversa.",
      "evidence": "O aluno estima 47 mais 25 como sendo cerca de 75, rejeita uma resposta de 612 como impossível e verifica uma subtração adicionando as partes."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Em 47, qual é o valor do 4 e qual é o valor do 7?",
        "answer": "O 4 vale quarenta e o 7 vale sete, devido às colunas em que se encontram.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Quantas unidades formam uma dezena?",
        "answer": "Dez unidades formam uma dezena, razão pela qual uma coluna que atinge dez pode ser trocada.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "Quanto é 7 mais 5, e quanto é 8 mais 7?",
        "answer": "7 mais 5 é 12; 8 mais 7 é 15. Estes factos de um só dígito são assumidos, não ensinados aqui. Se algum não for seguro, construa-o com contadores ou um quadro de dez: preencha dez, depois conte o resto. Regresse à soma por colunas assim que o facto puder ser recordado sem contar cada contador.",
        "targets": []
      }
    ]
  },
  "introduction": {
    "hook": "Um torniquete de um estádio conta 47 pessoas a passar por um portão e 25 por outro. As filas são contadas como quantidades: quarenta e sete e vinte e cinco. Adicionar os dígitos 4, 7, 2 e 5 seguidos não descreveria nenhuma das filas. Como devem ser combinadas as duas quantidades?",
    "why": "A adição combina duas quantidades do mesmo tipo. O método escrito mantém os tipos separados: unidades com unidades, dezenas com dezenas. Quando uma coluna atinge dez, dez delas são trocadas por uma na coluna seguinte. Ver o transporte como uma troca torna o método fiável e fácil de verificar."
  },
  "explanation": [
    {
      "heading": "Só se podem somar coisas do mesmo tipo",
      "paragraphs": [
        "Imagine juntar duas pilhas de moedas numa mesa. Uma pilha tem quarenta e sete moedas e a outra tem vinte e cinco. O trabalho consiste em contar toda a coleção de uma vez. Agrupe as moedas antes de as contar. As dezenas ficam com as dezenas e as unidades soltas com as unidades soltas. A adição escrita faz exatamente este trabalho. Cada coluna recolhe quantidades semelhantes, pelo que a resposta descreve uma quantidade real.",
        "É por isto que se empilham os números verticalmente antes de somar. Os dígitos das unidades devem ficar diretamente um por cima do outro. Suponha que um 7 e um 5 caíram em colunas separadas. A soma juntaria coisas diferentes. O resultado descreveria uma quantidade que não existe. Alinhar as colunas não é uma questão de arrumação. É a parte que torna o método correto.",
        "Ler as colunas da esquerda para a direita pressupõe que cada dígito mantém o seu valor posicional ao longo de todo o processo. O cabeçalho da coluna não muda quando um dígito se move. Apenas a sua posição muda. Por isso, uma coluna de unidades nunca se torna uma coluna de dezenas por si só. Qualquer mudança de dimensão tem de vir de uma troca que faz de propósito."
      ],
      "taught": {
        "paragraphs": [
          "A adição combina contagens do mesmo tamanho. As unidades devem ser somadas às unidades, as dezenas às dezenas e as centenas às centenas. É por isto que as somas escritas se alinham pelo valor posicional, com os dígitos em colunas correspondentes. O dígito transporta o seu valor consigo, pelo que uma coluna nunca muda o que conta por si só.",
          "Alinhar as colunas não é uma questão de arrumação. É a regra que faz com que a resposta descreva uma quantidade real. Se um dígito das unidades for somado a um dígito das dezenas, a soma junta quantidades diferentes. Somar 52 e 31 significa cinco dezenas mais três dezenas e duas unidades mais uma unidade, dando oito dezenas e três unidades."
        ],
        "keyTerms": [
          "valor posicional",
          "coluna",
          "dígito"
        ],
        "question": "Por que deve 47 + 25 ser escrito com os dígitos das unidades um por baixo do outro?",
        "choices": [
          {
            "text": "Para que as unidades sejam somadas às unidades e as dezenas às dezenas",
            "correct": true,
            "why": "Cada coluna contém um valor posicional, pelo que as colunas correspondentes somam contagens do mesmo tamanho."
          },
          {
            "text": "Apenas para manter a página arrumada",
            "correct": false,
            "why": "O alinhamento não é uma decoração. Colunas desalinhadas somam dígitos de valores posicionais diferentes."
          },
          {
            "text": "Porque o número maior tem de ficar em cima",
            "correct": false,
            "why": "Qualquer ordem dá o mesmo total. O importante é que as colunas de valor posicional estejam alinhadas."
          },
          {
            "text": "Porque o transporte precisa de uma linha vazia por cima",
            "correct": false,
            "why": "O transporte assinala uma troca dentro das colunas. Não decide como os dígitos são alinhados."
          }
        ],
        "why": "As colunas são contagens do mesmo tamanho, por isso os dígitos devem ficar por baixo dos dígitos com o mesmo valor posicional.",
        "rule": "Apenas quantidades do mesmo valor posicional podem ser somadas, por isso alinhe as colunas antes de somar.",
        "formula": {
          "notation": "47 + 25\n= (4 dezenas + 7 unidades) + (2 dezenas + 5 unidades)\n= 6 dezenas + 12 unidades\n= 72",
          "meaning": "Alinhar dezenas com dezenas e unidades com unidades mantém cada coluna como uma contagem de um tamanho. Doze unidades são então trocadas por uma dezena e duas unidades.",
          "example": "53 + 24 soma 50 + 20 = 70 e 3 + 4 = 7 para obter 77. Não é necessária qualquer troca porque o total das unidades é inferior a dez."
        },
        "quickGo": {
          "prompt": "Quanto é 52 + 31?",
          "choices": [
            {
              "text": "83",
              "correct": true,
              "why": "5 dezenas + 3 dezenas = 8 dezenas e 2 unidades + 1 unidade = 3 unidades, dando 83."
            },
            {
              "text": "82",
              "correct": false,
              "why": "Isto acerta nas dezenas mas falha nas unidades: 2 + 1 = 3, não 2."
            },
            {
              "text": "93",
              "correct": false,
              "why": "Isto tem uma dezena a mais. Cinco dezenas mais três dezenas são oito dezenas, dando 83."
            },
            {
              "text": "73",
              "correct": false,
              "why": "Isto usa 50 + 20 para as dezenas em vez de 50 + 30. As dezenas totalizam 80, dando 83."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "O transporte é uma troca, não um truque",
      "paragraphs": [
        "Agora faça a soma de 47 mais 25. Na coluna das unidades, 7 e 5 dão 12. Doze unidades soltas não cabem numa única coluna. Dez delas são trocadas por uma dezena na coluna seguinte. Isso deixa 2 unidades na sua própria posição. Um pequeno 1 escrito acima da coluna das dezenas regista a troca. Marca uma dezena que chegou da direita.",
        "Como se trata de uma troca, a quantidade permanece a mesma. Apenas a forma escrita muda. Dez unidades mais as duas que sobram equivalem a uma dezena e duas unidades. Um aluno que perceba isso pode transportar em qualquer coluna com confiança. Também pode dizer porque é que um total de coluna inferior a dez não precisa de transporte. Simplesmente não há nada para trocar ainda. A ideia funciona também nas colunas das centenas e milhares.",
        "O transporte é fácil de esquecer quando se somam as dezenas. Um aluno que escreve o pequeno 1 mas o ignora perde exatamente dez. O método continua a parecer terminado, razão pela qual o erro se esconde. Adicione sempre a dezena transportada à coluna das dezenas. Depois, verifique a resposta com uma estimativa rápida. Uma estimativa não pode provar um total, mas pode detetar imediatamente uma dezena em falta."
      ],
      "taught": {
        "paragraphs": [
          "Numa coluna que atinge dez ou mais, dez unidades são trocadas por uma unidade na coluna seguinte à esquerda. Em 47 + 25, as unidades somam 12. Doze unidades é uma dezena e duas unidades, por isso escreve-se 2 na coluna das unidades e transporta-se a dezena para a coluna das dezenas. A quantidade não mudou; apenas a sua forma escrita mudou.",
          "O transporte deve então ser somado com as outras dezenas. Deixá-lo de fora faz perder exatamente dez enquanto o trabalho continua a parecer acabado. Uma estimativa rápida deteta esse tipo de erro: 47 + 25 é cerca de 50 + 30 = 80, portanto 72 tem o tamanho correto enquanto uma resposta com uma dezena em falta não tem."
        ],
        "keyTerms": [
          "transporte",
          "troca",
          "estimativa"
        ],
        "question": "Quando 7 + 5 unidades perfazem 12 na coluna das unidades, o que faz?",
        "choices": [
          {
            "text": "Escreve 2 unidades e transporta 1 dezena",
            "correct": true,
            "why": "Dez das doze unidades são trocadas por uma dezena, deixando duas unidades na coluna das unidades."
          },
          {
            "text": "Escreve 12 na coluna das unidades",
            "correct": false,
            "why": "Uma coluna contém um dígito. Escrever 12 lá afirmaria doze unidades e nenhuma dezena."
          },
          {
            "text": "Escreve 1 unidade e transporta 2 dezenas",
            "correct": false,
            "why": "A troca é de dez unidades por uma dezena, não de uma unidade por duas dezenas. Doze unidades é uma dezena e duas unidades."
          },
          {
            "text": "Transporta todas as 12 unidades para a coluna das dezenas",
            "correct": false,
            "why": "Apenas o grupo completo de dez é trocado. Duas unidades ficam para trás na coluna das unidades."
          }
        ],
        "why": "Dez unidades formam uma dezena, por isso doze unidades são duas unidades mais uma dezena transportada.",
        "rule": "Quando uma coluna atinge dez ou mais, mantenha o dígito das unidades lá e transporte cada grupo de dez para a coluna seguinte à esquerda.",
        "formula": {
          "notation": "47 + 25:\nunidades: 7 + 5 = 12 = 1 dezena + 2 unidades\nescreve 2, transporta 1 dezena\ndezenas: 4 + 2 + 1 = 7\n47 + 25 = 72",
          "meaning": "A troca de dez unidades por uma dezena mantém o total inalterado. A dezena transportada junta-se à coluna das dezenas.",
          "example": "Para 68 + 27, as unidades perfazem 15: escreva 5 e transporte 1 dezena. Depois 6 + 2 + 1 = 9 dezenas, dando 95."
        },
        "quickGo": {
          "prompt": "Calcule 58 + 36.",
          "choices": [
            {
              "text": "94",
              "correct": true,
              "why": "8 + 6 = 14, por isso escreve-se 4 e transporta-se 1 dezena. Depois 5 + 3 + 1 = 9 dezenas, dando 94."
            },
            {
              "text": "84",
              "correct": false,
              "why": "Isto esquece a dezena transportada. As dezenas são 5 + 3 + 1 = 9, não 8."
            },
            {
              "text": "814",
              "correct": false,
              "why": "Isto escreve os dois totais das colunas lado a lado sem trocar a dezena."
            },
            {
              "text": "96",
              "correct": false,
              "why": "Verifique as unidades: 8 + 6 = 14, portanto o dígito das unidades é 4, não 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "A ordem não altera o total, e isso é útil",
      "paragraphs": [
        "Juntar as duas pilhas pela ordem inversa dá a mesma coleção. Portanto, a adição é comutativa. Quarenta e sete mais vinte e cinco e vinte e cinco mais quarenta e sete dão ambos setenta e dois. Agrupar três números de uma forma diferente também deixa o total inalterado. Essa propriedade chama-se associativa. Assim, uma lista longa pode ser somada pela ordem que parecer mais fácil.",
        "Essa liberdade é uma ferramenta, não apenas uma regra para citar. Duzentos e três mais cento e noventa e oito é desajeitado em colunas. Visto de outra forma, é duzentos mais duzentos e um. Isso dá quatrocentos e um num só passo. Detetar um número próximo de um número redondo compensa. Ajuste-o, depois adicione as partes redondas.",
        "A estimativa funciona com a mesma liberdade ao contrário. Arredonde cada número, some o par arredondado e depois julgue a sua resposta escrita em relação a ele. Um total de coluna longe da estimativa contém um erro. Este atalho assume que os números arredondados permanecem próximos dos originais. Quando o fazem, uma resposta errada é difícil de falhar. É um teste aproximado, não uma prova. Refaça as colunas antes de confiar no valor."
      ],
      "taught": {
        "paragraphs": [
          "A adição é comutativa: 47 + 25 e 25 + 47 dão o mesmo total. É também associativa, o que significa que agrupar três números de forma diferente deixa o total inalterado. Estas propriedades permitem-lhe reorganizar uma soma numa ordem mais fácil sem alterar a resposta.",
          "Uma estratégia útil é ajustar números próximos de um valor redondo. Substitua 198 por 200 − 2 e 203 por 200 + 3, some as partes redondas e depois combine os pequenos ajustes. Uma estimativa funciona da mesma forma: arredonde primeiro, some e utilize o resultado para julgar o tamanho da resposta exata."
        ],
        "keyTerms": [
          "comutativa",
          "associativa",
          "estimativa"
        ],
        "question": "Qual o cálculo ajustado que resolve 198 + 203 mais facilmente?",
        "choices": [
          {
            "text": "(200 − 2) + (200 + 3)",
            "correct": true,
            "why": "Ambos os números estão próximos de 200, pelo que o ajuste apenas precisa de −2 + 3 = 1."
          },
          {
            "text": "(190 − 2) + (200 + 3)",
            "correct": false,
            "why": "190 não está tão próximo de 198 como 200, por isso o ajuste é maior e mais difícil."
          },
          {
            "text": "(200 − 2) + (200 − 3)",
            "correct": false,
            "why": "203 é 3 a mais que 200, não 3 a menos, por isso o sinal do ajuste está errado."
          },
          {
            "text": "400 + 2 + 3",
            "correct": false,
            "why": "Isto soma os ajustes sem manter o −2. O total seria cinco a mais."
          }
        ],
        "why": "Arredondar cada número para 200 deixa ajustes que são fáceis de combinar mentalmente.",
        "rule": "A adição pode ser reordenada ou reagrupada sem alterar o total, e os números próximos de um valor redondo podem ser ajustados antes de somar.",
        "formula": {
          "notation": "198 + 203\n= (200 − 2) + (200 + 3)\n= 400 + 1\n= 401\n47 + 25 = 25 + 47 = 72",
          "meaning": "As propriedades comutativa e associativa permitem um agrupamento mais simples. Ajustar perto de um número redondo mantém a aritmética pequena.",
          "example": "Para 203 + 198, os ajustes +3 e −2 combinam-se para +1, portanto 400 + 1 = 401."
        },
        "quickGo": {
          "prompt": "Calcule 297 + 305 ajustando para 300.",
          "choices": [
            {
              "text": "602",
              "correct": true,
              "why": "297 = 300 − 3 e 305 = 300 + 5. Então 600 − 3 + 5 = 602."
            },
            {
              "text": "592",
              "correct": false,
              "why": "Isto subtrai ambos os ajustes. O segundo número está 5 acima de 300, por isso o seu ajuste é +5."
            },
            {
              "text": "612",
              "correct": false,
              "why": "Isto soma ambos os ajustes como positivos. O primeiro número está 3 abaixo de 300, por isso o seu ajuste é −3."
            },
            {
              "text": "605",
              "correct": false,
              "why": "Isto mantém o +5 mas deixa de fora o ajuste de −3."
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
      "body": "A soma escrita mostra quarenta e sete mais vinte e cinco. As unidades somam doze, por isso duas unidades ficam e uma dezena é transportada para a coluna das dezenas.",
      "notation": "47 + 25 = 72",
      "caption": "Sete unidades e cinco unidades perfazem doze unidades. Duas unidades ficam na coluna das unidades. Uma dezena é transportada para a coluna das dezenas. As colunas mantêm os tipos separados, por isso as dezenas nunca se misturam com as unidades."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Quatro dezenas e sete unidades mais duas dezenas e cinco unidades perfazem sete dezenas e duas unidades. A imagem mostra dez unidades a trocar por uma barra, pelo que o total se mantém.",
      "notation": "4 dezenas + 7 unidades + 2 dezenas + 5 unidades = 7 dezenas + 2 unidades",
      "caption": "Dez cubos de unidade tornam-se uma barra, por isso a imagem é uma troca. O um transportado pertence à coluna das dezenas. É uma dezena, não uma unidade, por isso junta-se às outras dezenas."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "A reta numérica adiciona vinte e cinco em dois saltos: primeiro quarenta e sete mais vinte faz sessenta e sete, depois mais cinco faz setenta e dois. Os saltos mostram a adição como movimento ao longo da linha.",
      "notation": "47 → 67 → 72",
      "caption": "Quarenta e sete mais vinte é sessenta e sete. Depois, mais cinco é setenta e dois. Os saltos na linha mostram a adição como movimento e como um método mental escrito."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Calcule 68 mais 27 usando um método escrito.",
      "steps": [
        {
          "move": "Escreva os números um por cima do outro, com as unidades por baixo das unidades.",
          "why": "O método só soma o que é igual se as colunas estiverem alinhadas. Alinhar por coluna transforma dois números em duas coleções dos mesmos tipos."
        },
        {
          "move": "Some as unidades: 8 e 7 perfazem 15, por isso escreva 5 e transporte uma dezena.",
          "why": "Quinze unidades é uma dezena e cinco unidades. Apenas cinco podem ficar na coluna das unidades. A dezena é trocada para a coluna onde as dezenas são contadas."
        },
        {
          "move": "Some as dezenas, incluindo a dezena transportada: 6 e 2 e 1 perfazem 9.",
          "why": "A dezena transportada é uma dezena, por isso pertence às outras dezenas. Deixá-la de fora é o erro mais comum. Faz perder dez da resposta."
        },
        {
          "move": "Leia o total como 95 e verifique-o com uma estimativa rápida.",
          "why": "Setenta mais trinta é cerca de cem, por isso noventa e cinco tem o tamanho certo. Uma estimativa não pode provar a resposta. Pode rejeitar uma que esteja completamente errada."
        }
      ],
      "answer": "95"
    },
    {
      "id": "w2",
      "prompt": "Calcule 198 mais 203 sem um método de coluna escrito.",
      "steps": [
        {
          "move": "Repare que ambos os números ficam próximos de um número redondo.",
          "why": "Um número a dois de duzentos é fácil de ajustar mentalmente. O trabalho de coluna seria mais lento. Escolher o método faz parte da realização da soma."
        },
        {
          "move": "Escreva 198 como 200 menos 2, e 203 como 200 mais 3.",
          "why": "Ambas as formas descrevem as mesmas quantidades. Desta forma, juntam-se as partes redondas. Apenas sobra um pequeno ajuste."
        },
        {
          "move": "Some 200 e 200 para obter 400, depois tire 2 e some 3, dando 401.",
          "why": "Os ajustes são opostos, pelo que se cancelam parcialmente. Faça-os depois das partes redondas. A aritmética mantém-se suficientemente pequena para ser confiável."
        }
      ],
      "answer": "401"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Some cada coluna e escreva o total de dois dígitos nessa coluna. Assim, 47 mais 25 torna-se 612.",
      "whyItFails": "Escrever 12 na coluna das unidades coloca uma dezena onde se contam as unidades. A resposta alega então doze unidades e nenhuma dezena. O total 612 é uma quantidade diferente, não apenas desarrumada. Cada coluna contém um dígito. O resto tem de ser trocado.",
      "correction": "Quando uma coluna atinge dez ou mais, mantenha um dígito lá. Troque cada dezena por uma na coluna seguinte à esquerda. Doze unidades tornam-se duas unidades e uma dezena. A dezena é somada com as dezenas.",
      "contrast": {
        "wrong": "47 + 25 = 612, com 12 escrito na coluna das unidades",
        "right": "47 + 25 = 72, com 12 unidades trocadas por uma dezena e duas unidades"
      }
    },
    {
      "id": "m2",
      "belief": "A dezena transportada é separada das outras dezenas. Pode ser escrita ao lado da resposta em vez de ser somada.",
      "whyItFails": "O transporte é uma dezena que se juntou à coluna das dezenas. Portanto, faz parte do total dessa coluna. Gravá-lo separadamente perde-o da soma. 68 mais 27 leria como 85 em vez de 95. A dezena em falta é exatamente o grupo trocado.",
      "correction": "Some a dezena transportada no mesmo passo que as outras dezenas. O pequeno algarismo acima da coluna é um lembrete. Não é um lugar para deixar a dezena.",
      "contrast": {
        "wrong": "68 + 27 = 85, com o um transportado anotado mas não somado",
        "right": "68 + 27 = 95, com 6 e 2 e o 1 transportado a perfazer 9 dezenas"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Calcule 36 mais 48.",
      "hint": "Comece pela coluna das unidades, depois decida se algo precisa de ser trocado.",
      "answer": "84, porque 6 e 8 perfazem 14, dando 4 unidades e uma dezena transportada",
      "feedback": {
        "correct": "A troca foi feita antes de as dezenas serem somadas. Essa é a ordem que funciona.",
        "incorrect": "Verifique as unidades: 6 mais 8 é 14. Portanto, 4 fica e uma dezena é transportada para a coluna das dezenas."
      }
    },
    {
      "id": "p2",
      "prompt": "Estime 397 mais 205. Diga se 6 020 é plausível.",
      "hint": "Arredonde ambos os números para a centena mais próxima antes de decidir.",
      "answer": "Cerca de 600, por isso 6 020 é dez vezes maior",
      "feedback": {
        "correct": "Uma estimativa é suficiente para rejeitar uma resposta de tamanho errado.",
        "incorrect": "Quatrocentos mais duzentos são seiscentos. Não são seis mil."
      }
    },
    {
      "id": "p3",
      "prompt": "Calcule 199 mais 201 ajustando um número redondo.",
      "hint": "Um número está um abaixo de duzentos e o outro está um acima.",
      "answer": "400, porque os dois ajustes cancelam-se",
      "feedback": {
        "correct": "Os ajustes cancelaram-se, por isso o total redondo manteve-se exato.",
        "incorrect": "Tente 200 mais 200, depois tire um e some um. O total não muda."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Calcule 76 mais 48.",
      "modelAnswer": "124",
      "marking": [
        "Soma as unidades (6 + 8 = 14) e troca dez delas por uma dezena.",
        "Soma a dezena transportada com as outras dezenas, dando doze dezenas e depois cento e vinte e quatro."
      ],
      "check": {
        "accepted": [
          "124"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Um aluno calcula 47 mais 25 e escreve 612 como resposta. Explique o que fez e a resposta correta. Diga porque existe o transporte.",
      "modelAnswer": "Somou cada coluna e escreveu o total inteiro na coluna, pelo que doze unidades foram escritas como 12 numa coluna que só pode conter um dígito. Doze unidades é uma dezena e duas unidades, portanto o dois fica na coluna das unidades e a dezena é trocada para a coluna das dezenas, onde é somada a 4 e 2 para dar 7 dezenas. A resposta é 72, e o transporte é o registo dessa troca.",
      "marking": [
        "Identifica que o total da coluna das unidades foi escrito como dois dígitos numa coluna.",
        "Explica a troca de dez unidades por uma dezena, em vez de descrever uma regra para memorizar.",
        "Dá 72 e mostra a dezena transportada somada à coluna das dezenas."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Calcule 198 mais 205 ajustando um número redondo. Mostre o ajuste e diga porque o total não muda.",
      "modelAnswer": "Duzentos mais 205 é 405. Mas 198 são 2 a menos que duzentos, por isso o total verdadeiro é 2 a menos: 403. O ajuste é legítimo porque mover 2 de um número para o outro, ou subtrair os 2 extras após arredondar, não altera a quantidade combinada.",
      "marking": [
        "Usa um número redondo como 200 em vez de uma soma de colunas.",
        "Considera o ajuste na direção correta: 405 menos 2, não 405 mais 2.",
        "Dá 403 e explica porque o total não muda."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Um aluno diz que 397 mais 205 é 5 092. Use uma estimativa para mostrar porque 5 092 é impossível. Depois dê o total correto.",
      "modelAnswer": "397 são cerca de 400 e 205 são cerca de 200, portanto o total é cerca de 600. 5 092 é mais de oito vezes essa estimativa e não pode resultar da soma de dois números destes tamanhos. O total correto é 602.",
      "marking": [
        "Estima ambos os números para a centena mais próxima.",
        "Compara a estimativa de cerca de 600 com 5 092 e rejeita a resposta como sendo do tamanho errado.",
        "Dá 602, consistente com a estimativa."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "As três coleções de um clube contêm 198, 205 e 197 crachás. Calcule o total sem escrever uma soma de colunas. Explique o ajuste que fez.",
      "whyItTransfers": "Os números são escolhidos de modo a que três quantidades fiquem de ambos os lados de um número redondo, e o aluno tem de decidir um método antes de calcular. Reconhecer quando não usar o método escrito é a competência que está a ser testada.",
      "answer": "600 crachás. Arredonde ambos os valores extremos para 200: 200 + 205 + 200 = 605. Mas 198 são 2 abaixo de 200 e 197 são 3 abaixo de 200, portanto o total é 2 + 3 = 5 a mais. Subtraia 5: 605 - 5 = 600.",
      "marking": [
        "Usa um número redondo e ajusta, em vez de somar dígito a dígito.",
        "Considera todos os ajustes feitos, na direção certa.",
        "Dá 600 com o raciocínio suficientemente visível para verificar."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Calcule 58 mais 36.",
      "answer": "94, porque 8 e 6 perfazem 14 e a dezena transportada perfaz 9 dezenas.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Quanto é 199 mais 205?",
      "answer": "404, porque 200 mais 205 é 405 e tirar um deixa 404.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Calcule 276 mais 158, e diga que colunas precisaram de uma troca.",
      "answer": "434. As unidades perfazem catorze, por isso dez unidades tornam-se uma dezena; as dezenas perfazem então treze, por isso dez dezenas tornam-se uma centena. A coluna das centenas contém a nova centena.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Consegue explicar porque os dígitos devem ser alinhados pelo valor posicional antes de somar?",
    "Consegue transportar uma dezena como troca e mostrar para onde vai?",
    "Consegue usar uma ordem fácil ou um ajuste de número redondo para somar mentalmente?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Uma soma escrita é anunciada coluna por coluna, com o algarismo transportado nomeado como parte da coluna das dezenas em vez de como um número separado."
    },
    {
      "need": "dyslexia",
      "alternative": "As colunas são regradas e rotuladas (centenas, dezenas, unidades), e o algarismo transportado é colocado numa caixa marcada acima da sua coluna em vez de flutuar."
    },
    {
      "need": "motor",
      "alternative": "A troca pode ser registada selecionando um botão de transporte em vez de escrever um pequeno algarismo acima da coluna."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Escrito para a OpenMind.",
      "reproduction": "none",
      "note": "Todas as explicações, exemplos, prática e avaliações nesta lição são originais da OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Âmbito citado contra o conteúdo publicado da disciplina de matemática GCSE para número.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Equipa curricular OpenMind",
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

export const PORTUGUESE_TITLE = "Adição";
