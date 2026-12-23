import type { AuthoredLesson } from "../../../lesson-contract";

export const PORTUGUESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "division",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemática GCSE, número: divisão, restos e métodos escritos",
    "level": "Da etapa-chave 2 à etapa-chave 3",
    "note": "Objetivo formulado em relação ao conteúdo da matéria publicado; nenhum texto de especificação é reproduzido."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Dividir um número inteiro por um número de um dígito usando um método escrito, transportando o resto entre as colunas.",
      "evidence": "O aluno resolve 156 dividido por 4 como 39 e transporta o resto das centenas para as dezenas em vez de descartá-lo."
    },
    {
      "statement": "Distinguir partilha de agrupamento e dizer qual leitura um problema verbal está pedindo.",
      "evidence": "O aluno responde 'quantos grupos de 4 cabem em 156' e 'qual o tamanho de cada parte quando 156 é dividido em 4 partes' com a mesma divisão, e explica por que a leitura muda o significado do resto."
    },
    {
      "statement": "Dizer quando um quociente é maior que o número sendo dividido e verificar uma divisão multiplicando.",
      "evidence": "O aluno diz que dividir por meio dobra o número, então 47 dividido por 0.5 é 94, e verifica uma divisão multiplicando a resposta pelo divisor."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "multiplication",
      "subtraction"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Em 156, quanto vale o 5?",
        "answer": "Cinquenta, porque está na coluna das dezenas.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "O que significa trocar uma dezena por dez unidades?",
        "answer": "A quantidade permanece a mesma enquanto sua forma muda, então a dezena torna-se dez unidades.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "Quanto é 4 multiplicado por 39?",
        "answer": "156. A verificação da divisão multiplica o quociente pelo divisor, então este produto é assumido. Se não tiver certeza, divida 39 em 30 e 9: quatro trintas são 120 e quatro noves são 36, resultando em 156.",
        "targets": [
          "multiplication"
        ]
      },
      {
        "id": "d4",
        "question": "Quanto é 15 menos 12?",
        "answer": "3. O método escrito subtrai a parte compartilhada de cada coluna para encontrar o resto. Se não tiver certeza, tire doze contadores de quinze e conte o que resta antes de retornar.",
        "targets": [
          "subtraction"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Um treinador tem 156 jogadores e quatro micro-ônibus do mesmo tamanho. Uma pergunta quer saber quantos jogadores cabem em cada ônibus. Outra pergunta quer saber quantos grupos de quatro jogadores podem ser feitos. Ambos usam 156 ÷ 4, mas o que a resposta descreve?",
    "why": "A divisão desfaz a multiplicação, então multiplicar a resposta pelo divisor verifica o trabalho. Partilha e agrupamento são duas leituras do mesmo cálculo, e elas dão ao resto significados diferentes. O método escrito compartilha da esquerda e transporta cada resto para a próxima coluna como dez."
  },
  "explanation": [
    {
      "heading": "Duas leituras, um cálculo",
      "paragraphs": [
        "Partilha significa dividir uma quantidade em um número fixo de partes iguais. Você sabe quantas partes existem e quer saber o tamanho de cada uma. Agrupamento funciona do lado oposto. Você sabe o tamanho de cada grupo e quer saber o número de grupos. Ambos são divisão e ambos usam o mesmo cálculo. Ambas as leituras são ensinadas lado a lado por este motivo. Com 156 jogadores e 4 micro-ônibus, a partilha responde 39 jogadores por micro-ônibus. Agrupamento faz uma pergunta diferente: quantos grupos de 4 jogadores esses jogadores formariam? A soma é 156 ÷ 4 de qualquer maneira. O que a resposta descreve não é o mesmo.",
        "Um resto torna a diferença mais clara. Suponha que 13 doces vão para 4 crianças. Cada criança recebe 3 doces e 1 doce sobra. A partilha deixa um doce que não pode ser dividido justamente sem cortá-lo. Agora coloque os mesmos doces em pacotes de 4. Você enche 3 pacotes e 1 doce sobra. Aqui, o que sobra é um pacote que ainda não está cheio. Apenas a leitura lhe diz o que significa a sobra. A aritmética nunca muda entre esses dois casos. A pergunta decide se a sobra é uma quantidade utilizável ou um grupo inacabado."
      ],
      "taught": {
        "paragraphs": [
          "A partilha divide uma quantidade em um número conhecido de partes iguais e pede o tamanho de cada parte. O agrupamento conhece o tamanho de cada grupo e pede quantos grupos podem ser feitos. Ambos usam o mesmo cálculo. Treze doces compartilhados entre quatro crianças usa 13 ÷ 4, e embalá-los em grupos de quatro também usa 13 ÷ 4.",
          "Um resto significa algo diferente em cada leitura. Na partilha, 13 ÷ 4 = 3 resto 1 significa que cada criança recebe 3 doces e 1 doce não pode ser compartilhado sem cortá-lo. No agrupamento, significa que 3 grupos completos de quatro podem ser feitos e 1 doce sobra. O quociente é a resposta ao cálculo; as palavras ao redor dele lhe dizem o que o quociente conta."
        ],
        "keyTerms": [
          "partilha",
          "agrupamento",
          "resto",
          "quociente"
        ],
        "question": "13 doces são compartilhados igualmente entre 4 crianças. O que significa o resto 1?",
        "choices": [
          {
            "text": "Um doce sobra e não pode ser compartilhado justamente",
            "correct": true,
            "why": "A partilha dá a cada criança 3 doces com 1 sobrando, e esse doce não pode ser dividido sem cortá-lo."
          },
          {
            "text": "Cada criança recebe 1 doce",
            "correct": false,
            "why": "O quociente 3 diz que cada criança recebe 3 doces. O resto é o que sobra."
          },
          {
            "text": "Existe 1 criança a mais",
            "correct": false,
            "why": "O número de crianças é fixo em 4. O resto conta doces, não crianças."
          },
          {
            "text": "A resposta é 1",
            "correct": false,
            "why": "O quociente é 3 com resto 1. Um é a quantidade restante, não a parte que cada criança recebe."
          }
        ],
        "why": "Na partilha, o resto é a parte que sobra e que não pode formar outra parte igual.",
        "rule": "A partilha pede o tamanho de cada parte e o agrupamento pede o número de grupos; o resto tem um significado diferente em cada leitura.",
        "formula": {
          "notation": "13 ÷ 4 = 3 resto 1\npartilha: 3 cada, 1 doce sobra\nagrupar em 4s: 3 grupos completos, 1 sobra\n156 ÷ 4 = 39",
          "meaning": "A mesma divisão dá o mesmo quociente e resto. A leitura decide se o quociente conta um tamanho de parte ou um número de grupos.",
          "example": "156 jogadores em 4 micro-ônibus resulta em 39 jogadores por micro-ônibus. Agrupar 156 jogadores em grupos de 4 resulta em 39 grupos de 4."
        },
        "quickGo": {
          "prompt": "Um treinador tem 96 jogadores e enche ônibus com capacidade para 24 jogadores cada. Qual leitura é esta?",
          "choices": [
            {
              "text": "Agrupamento, porque o tamanho do grupo é conhecido",
              "correct": true,
              "why": "O tamanho de cada grupo é fixo em 24, e a pergunta pede quantos grupos ou ônibus são necessários."
            },
            {
              "text": "Partilha, porque a quantidade é dividida",
              "correct": false,
              "why": "A partilha tem um número conhecido de partes e pede o tamanho de cada parte. Aqui o tamanho da parte é conhecido."
            },
            {
              "text": "Subtração, porque os jogadores saem",
              "correct": false,
              "why": "A subtração repetida pode modelar o agrupamento, mas a leitura direta aqui é a divisão por um tamanho de grupo conhecido."
            },
            {
              "text": "Multiplicação, porque os grupos são iguais",
              "correct": false,
              "why": "A multiplicação contaria o total a partir de um número conhecido de grupos. Aqui o número de grupos é desconhecido."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "O método escrito compartilha por coluna e transporta o que sobra",
      "paragraphs": [
        "Trabalhe 156 ÷ 4 com um método escrito. Comece pela coluna das centenas. Uma centena não pode formar quatro centenas inteiras, então troque-a por dez dezenas. Agora você tem quinze dezenas para compartilhar. Quinze dezenas compartilhadas entre quatro dá três dezenas para cada. Três dezenas restam, então transporte-as para a coluna das unidades como trinta unidades. Uma dezena descartada faria a resposta ficar pequena demais. Adicione as seis unidades que já estão lá, e você terá trinta e seis unidades. Trinta e seis unidades compartilhadas entre quatro dá nove unidades para cada. Cada parte é trinta e nove.",
        "Cada etapa mantém o valor o mesmo enquanto muda sua forma. A adição e a subtração usam a mesma troca. Um resto de uma coluna nunca é jogado fora. Ele se torna dez da próxima coluna abaixo, como diz o valor posicional. Descartar esse dígito é o erro mais comum neste método. O método escrito assume que cada dígito permanece em sua própria coluna de valor posicional. Ele também assume que o resto é contado novamente na coluna abaixo. Verifique a resposta multiplicando-a pelo divisor. Se o produto retornar seu número inicial, o cálculo está correto."
      ],
      "taught": {
        "paragraphs": [
          "No método escrito, comece na coluna mais à esquerda. Para 156 ÷ 4, uma centena não pode formar quatro centenas inteiras, então troque-a por dez dezenas. Agora, 15 dezenas são compartilhadas em quatro grupos. Cada grupo recebe 3 dezenas, e 3 dezenas sobram. Faz o transporte do resto para a coluna das unidades como 30 unidades; adicione as 6 unidades que já estão lá para obter 36 unidades. Compartilhando 36 unidades em quatro dá 9 cada, então o quociente é 39.",
          "Cada etapa muda a forma do número sem mudar seu valor. O divisor é 4, o número de partes iguais. Descartar um resto tornaria a resposta pequena demais, porque a parte descartada ainda tem valor. Verifique multiplicando: 39 × 4 = 156. Se o produto retornar o dividendo 156, a divisão está correta."
        ],
        "keyTerms": [
          "método escrito",
          "resto",
          "transporte",
          "divisor"
        ],
        "question": "Em 156 ÷ 4, após compartilhar 15 dezenas e obter 3 dezenas com 3 dezenas sobrando, o que acontece com as 3 dezenas?",
        "choices": [
          {
            "text": "Elas se tornam 30 unidades e juntam-se às 6 unidades",
            "correct": true,
            "why": "Três dezenas são 30 unidades. Adicionar as 6 unidades dá 36 unidades, que divididas em quatro dá 9 para cada."
          },
          {
            "text": "Elas são descartadas como resto",
            "correct": false,
            "why": "Descartá-las perde 30 do valor e torna o quociente pequeno demais."
          },
          {
            "text": "Elas são escritas ao lado da resposta",
            "correct": false,
            "why": "Um resto de uma coluna deve ser transportado para a próxima coluna, não estacionado ao lado da resposta."
          },
          {
            "text": "Elas se tornam 3 unidades",
            "correct": false,
            "why": "Três dezenas equivalem a 30 unidades, não 3 unidades. O valor posicional faz cada dezena ser dez unidades."
          }
        ],
        "why": "Um resto de 3 dezenas equivale a 30 unidades, então ele se junta à coluna das unidades antes da próxima partilha.",
        "rule": "Na divisão escrita, transporte qualquer resto para a próxima coluna à direita como dez vezes seu valor e verifique multiplicando o quociente pelo divisor.",
        "formula": {
          "notation": "156 ÷ 4:\n1 centena = 10 dezenas; 10 + 5 = 15 dezenas\n15 dezenas ÷ 4 = 3 dezenas, resto 3 dezenas\n3 dezenas = 30 unidades; + 6 = 36 unidades\n36 ÷ 4 = 9\nquociente: 39\nverificação: 39 × 4 = 156",
          "meaning": "Cada coluna é compartilhada da esquerda, e cada resto é convertido em dez da próxima coluna abaixo antes de continuar.",
          "example": "Para 96 ÷ 8, 9 dezenas ÷ 8 dá 1 dezena com 1 dezena sobrando. Isso se torna 10 unidades, mais 6 faz 16 unidades, e 16 ÷ 8 = 2. O quociente é 12."
        },
        "quickGo": {
          "prompt": "Resolva 85 ÷ 5.",
          "choices": [
            {
              "text": "17",
              "correct": true,
              "why": "8 dezenas ÷ 5 = 1 dezena com 3 dezenas sobrando. Então 30 unidades + 5 unidades = 35 unidades, e 35 ÷ 5 = 7, resultando em 17."
            },
            {
              "text": "11",
              "correct": false,
              "why": "Isso divide cada dígito separadamente: 8 ÷ 5 e 5 ÷ 5. Ignora as 3 dezenas transportadas."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Verifique as unidades: 35 ÷ 5 = 7, não 6."
            },
            {
              "text": "15",
              "correct": false,
              "why": "Verifique a multiplicação: 15 × 5 = 75, não 85."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "A divisão nem sempre diminui",
      "paragraphs": [
        "Dividir por um número maior que um encolhe a quantidade. Dividir por um número abaixo de um a torna maior. Pergunte quantos meios cabem em 47. Cada inteiro contém dois meios, então 47 inteiros contêm 94 meios. O quociente 94 é maior que os 47 com os quais você começou, e isso está correto. Subtrair um número positivo, por contraste, sempre reduz um número positivo. A divisão depende do tamanho do divisor. Compare o divisor com um antes de decidir que tamanho esperar. Esse hábito transforma um palpite em uma previsão que você pode testar.",
        "O dinheiro mostra como o transporte continua em decimais. Compartilhe três libras entre quatro pessoas. Cada pessoa recebe setenta e cinco centavos, não três libras. As libras se tornam centésimos, e o método escrito continua após o ponto decimal. Lembre-se de que dividir por 0.5 não é o mesmo que calcular a metade. Calcular a metade de 47 dá 23.5, enquanto 47 ÷ 0.5 dá 94. Um quociente com um resto ainda não é um decimal. Para verificar qualquer divisão, multiplique o quociente pelo divisor. Adicione um resto se houver um. O resultado deve restaurar o número com o qual você começou."
      ],
      "taught": {
        "paragraphs": [
          "Dividir por um número maior que 1 torna a quantidade menor. Dividir por um número abaixo de 1 a torna maior, porque mais de um divisor cabe em cada inteiro. Em 47 ÷ 0.5, cada inteiro contém dois meios, então 47 contém 94 meios. O quociente é maior que o dividendo 47, e isso está correto.",
          "Compare o divisor com 1 antes de prever o tamanho. Um resto ainda não é um decimal: 13 ÷ 4 = 3 resto 1 equivale a 3.25 porque o 1 restante torna-se 10 décimos, que compartilhados em quatro dá 2 décimos, e os 2 décimos restantes tornam-se 20 centésimos, que compartilhados em quatro dá 5 centésimos. Verifique a divisão multiplicando o quociente pelo divisor (e adicionando o resto se houver um)."
        ],
        "keyTerms": [
          "quociente",
          "divisor",
          "dividendo",
          "resto"
        ],
        "question": "Quanto é 47 ÷ 0.5?",
        "choices": [
          {
            "text": "94",
            "correct": true,
            "why": "Cada inteiro contém dois meios, então 47 inteiros contêm 47 × 2 = 94 meios."
          },
          {
            "text": "23.5",
            "correct": false,
            "why": "Isso calcula a metade de 47. Dividir por 0.5 pergunta quantos meios cabem, o que é o oposto de calcular a metade."
          },
          {
            "text": "47.5",
            "correct": false,
            "why": "Isso adiciona 0.5 a 47. A divisão por 0.5 conta meios, não adiciona um meio."
          },
          {
            "text": "9.4",
            "correct": false,
            "why": "Isso divide por 5 em vez de 0.5. Dividir por 0.5 é multiplicar por 2, resultando em 94."
          }
        ],
        "why": "Dividir por 0.5 é o mesmo que multiplicar por 2, porque cada inteiro contém dois meios.",
        "rule": "Dividir por um número abaixo de 1 dá um quociente maior que o dividendo; compare o divisor com 1 antes de fazer uma previsão.",
        "formula": {
          "notation": "47 ÷ 0.5 = 47 ÷ 1/2 = 47 × 2 = 94\nverificação: 94 × 0.5 = 47\n13 ÷ 4 = 3 resto 1 = 3.25\n3 ÷ 4 = 0.75",
          "meaning": "Dividir por meio é multiplicar por seu recíproco 2. Um resto continua nas colunas decimais transportando dez da próxima coluna.",
          "example": "Três libras compartilhadas entre quatro pessoas resulta em setenta e cinco centavos cada, 0.75, não três libras. O resto transportado para décimos e centésimos."
        },
        "quickGo": {
          "prompt": "Sem calcular, 80 ÷ 0.4 é maior ou menor que 80?",
          "choices": [
            {
              "text": "Maior",
              "correct": true,
              "why": "O divisor 0.4 está abaixo de 1, então mais de um divisor cabe em cada inteiro. O quociente é maior que 80."
            },
            {
              "text": "Menor",
              "correct": false,
              "why": "A divisão encolhe uma quantidade apenas quando o divisor está acima de 1. Aqui 0.4 está abaixo de 1."
            },
            {
              "text": "Igual",
              "correct": false,
              "why": "Dividir por 0.4 muda a quantidade. Apenas dividir por 1 a deixa igual."
            },
            {
              "text": "Não pode ser decidido sem calcular",
              "correct": false,
              "why": "Compare o divisor 0.4 com 1: abaixo de 1 significa um quociente maior."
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
      "body": "O cálculo mostra 156 compartilhado em quatro grupos iguais, resultando em 39 em cada grupo sem resto; o método de coluna move o resto das centenas para as dezenas.",
      "notation": "156 ÷ 4 = 39",
      "caption": "Uma centena torna-se dez dezenas, o que dá quinze dezenas. Compartilhar quinze dezenas deixa três dezenas. Elas tornam-se trinta unidades e juntam-se às seis, dando trinta e seis unidades para compartilhar em quatro."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Um retângulo de 156 quadrados é cortado em quatro colunas iguais. Cada coluna mostra trinta e nove quadrados.",
      "notation": "4 × 39 = 156",
      "caption": "A imagem mostra o link inverso. Quatro colunas de trinta e nove formam o 156 com o qual a divisão começou. A divisão e a multiplicação descrevem o mesmo retângulo de duas direções."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "A reta numérica mostra quatro saltos iguais de 39 de 0 a 156; o divisor é 4 e cada salto é 39, então o quociente é 39.",
      "notation": "0 → 39 → 78 → 117 → 156",
      "caption": "Cada salto é um grupo de trinta e nove, e quatro saltos iguais alcançam 156. O número de saltos é o divisor 4, e o tamanho de cada salto é o quociente 39. A verificação 4 × 39 = 156 usa ambos."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Resolva 156 dividido por 4.",
      "steps": [
        {
          "move": "Comece pelas centenas. Uma centena não formará quatro centenas inteiras. Troque-a por dez dezenas.",
          "why": "A partilha vai de uma coluna por vez, da esquerda. Uma coluna que não pode ser compartilhada é trocada, não pulada. Pulá-la perderia silenciosamente uma centena."
        },
        {
          "move": "Compartilhe quinze dezenas em quatro. Cada parte recebe três dezenas. Três dezenas restam.",
          "why": "Três dezenas vezes quatro são doze dezenas. Três sobram. Esse resto são dezenas, então converta-o antes da coluna das unidades."
        },
        {
          "move": "Troque as três dezenas por trinta unidades. Adicione as seis unidades. Compartilhe trinta e seis em quatro, o que dá nove.",
          "why": "Trinta e seis unidades em quatro partes iguais dá nove em cada parte. Converter o resto mantém o último dígito correto, não três a menos."
        },
        {
          "move": "A resposta é 39. Verifique multiplicando 39 por 4, o que dá 156.",
          "why": "A verificação retorna ao início. É isso que o link inverso promete quando o cálculo está correto."
        }
      ],
      "answer": "39"
    },
    {
      "id": "w2",
      "prompt": "Resolva 47 dividido por 0.5 e explique por que a resposta é maior que 47.",
      "steps": [
        {
          "move": "Leia a divisão como agrupamento. Quantos meios cabem dentro de 47?",
          "why": "A leitura de agrupamento mostra o tamanho da resposta antes de qualquer soma. Dividir por meio não é cortar 47 ao meio."
        },
        {
          "move": "Cada inteiro contém dois meios. Então 47 inteiros contêm 47 lotes de dois meios.",
          "why": "O link entre um inteiro e seus meios é exato. Nenhum empréstimo é necessário. Multiplicar por dois é a mesma soma escrita de outra forma."
        },
        {
          "move": "A resposta é 94. Verifique multiplicando 94 por 0.5, o que dá 47.",
          "why": "A verificação retorna ao início. Também confirma a direção: um divisor abaixo de um dá uma resposta maior."
        }
      ],
      "answer": "94"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "A divisão sempre torna um número menor. Portanto, uma resposta maior que o início deve estar errada.",
      "whyItFails": "A divisão pergunta quantos do divisor cabem na quantidade. Quando o divisor está abaixo de um, mais de um cabe em cada inteiro. Então a resposta é maior que a quantidade. 47 dividido por 0.5 é 94, porque cada inteiro contém dois meios. Rejeitar essa resposta joga fora um resultado correto.",
      "correction": "Compare o divisor com um antes de prever. Acima de um, a resposta é menor. Abaixo de um, ela é maior. Igual a um, não muda. A previsão então verifica a soma em vez de lutar contra ela.",
      "contrast": {
        "wrong": "47 ÷ 0.5 deve ser menor que 47, então a resposta é 23.5",
        "right": "47 ÷ 0.5 = 94, porque cada inteiro contém dois meios"
      }
    },
    {
      "id": "m2",
      "belief": "Um resto pode ser descartado. Ou pode ir após um ponto, então 13 dividido por 4 é 3.1.",
      "whyItFails": "O resto conta unidades, não décimos. Um sobrando de treze compartilhado em quatro partes é um quarto. É um quarto do próximo inteiro. Então a resposta exata é 3.25, não 3.1. Descartá-lo perde um quarto da quantidade.",
      "correction": "Mude o resto para a próxima coluna abaixo. Um inteiro torna-se dez décimos. Compartilhado em quatro, isso dá dois décimos e dois décimos sobrando. Continue, e a resposta é 3.25.",
      "contrast": {
        "wrong": "13 ÷ 4 = 3.1, escrevendo o resto de 1 como um décimo",
        "right": "13 ÷ 4 = 3 resto 1 = 3.25, porque o resto é um inteiro"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Resolva 96 dividido por 8.",
      "hint": "Comece pelas dezenas. 9 dezenas podem ser compartilhadas em 8 partes iguais?",
      "answer": "12, porque 8 dezenas dão 1 dezena cada com 1 dezena sobrando, que se torna 16 unidades",
      "feedback": {
        "correct": "O resto da coluna das dezenas foi alterado, não descartado.",
        "incorrect": "Nove dezenas compartilhadas em oito dá uma dezena cada. Uma dezena sobra, que são dezesseis unidades."
      }
    },
    {
      "id": "p2",
      "prompt": "Treze doces são compartilhados entre quatro crianças. Quantos cada, e o que acontece com o que sobra?",
      "hint": "Decida se a pergunta é partilha ou agrupamento. Depois, lide com o resto.",
      "answer": "Três cada com um sobrando; o que sobra não pode ser compartilhado sem cortá-lo",
      "feedback": {
        "correct": "O resto foi lido, não apenas calculado.",
        "incorrect": "Quatro vezes três dão doze. Um doce sobra, e a pergunta é o que isso significa aqui."
      }
    },
    {
      "id": "p3",
      "prompt": "Sem calcular, 250 dividido por 5 é maior ou menor que 250?",
      "hint": "Compare o divisor com um antes de prever.",
      "answer": "Menor, porque o divisor é maior que um e a quantidade é cortada em cinco partes",
      "feedback": {
        "correct": "A previsão dá um tamanho para verificar a resposta contra.",
        "incorrect": "Dividir por cinco corta 250 em cinco partes. A resposta deve ser menor."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Resolva 252 dividido por 7.",
      "modelAnswer": "36",
      "marking": [
        "Troca as duas centenas por vinte dezenas, fazendo vinte e cinco dezenas para compartilhar.",
        "Converte o resto da coluna das dezenas em unidades em vez de descartá-lo."
      ],
      "check": {
        "accepted": [
          "36"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Um aluno diz que 36 dividido por 0.5 deve ser menor que 36, porque a divisão torna os números menores, e escreve 18. Explique o que está errado e dê a resposta correta.",
      "modelAnswer": "A divisão pergunta quantos do divisor cabem na quantidade, então o quociente é menor apenas quando o divisor é maior que um. Um meio cabe em cada inteiro duas vezes, então 36 inteiros contêm 72 meios e a resposta é 72. O aluno calculou a metade de 36 em vez de contar meios, e multiplicar 72 por 0.5 retorna 36, o que verifica a resposta correta.",
      "marking": [
        "Afirma que a divisão por um número abaixo de um dá um quociente maior.",
        "Explica a leitura de agrupamento: dois meios cabem em cada inteiro.",
        "Dá 72 e verifica multiplicando por 0.5."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Uma turma tem 96 lápis. Um aluno diz 'compartilhe-os em 8 potes iguais' e outro diz 'faça pacotes de 8'. Ambos obtêm 12. Explique o que cada pergunta significa. Diga como um resto é lido em cada caso.",
      "modelAnswer": "Compartilhar em 8 potes pergunta quantos lápis vão em cada pote: 12 por pote. Fazer pacotes de 8 pergunta quantos pacotes podem ser enchidos: 12 pacotes. Se houvesse 100 lápis, compartilhar em 8 potes daria 12 cada com 4 sobrando para distribuir, enquanto pacotes de 8 dariam 12 pacotes cheios com 4 lápis não sendo suficientes para outro pacote. O cálculo é o mesmo; o significado do resto não é.",
      "marking": [
        "Distingue partilha (número conhecido de partes) de agrupamento (tamanho conhecido de parte).",
        "Dá 12 em ambas as leituras.",
        "Interpreta um resto de forma diferente: uma quantidade que sobra versus um grupo incompleto."
      ]
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Resolva 263 dividido por 6, dando o quociente e o resto.",
      "modelAnswer": "43 resto 5",
      "marking": [
        "Compartilha as dezenas e converte o resto em unidades.",
        "Dá 43 com 5 sobrando, e verifica 43 × 6 + 5 = 263."
      ],
      "check": {
        "accepted": [
          "43 resto 5",
          "43 remainder 5",
          "43 r 5",
          "43r5"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Uma escola tem 1.250 folhas de papel e fotocopiadoras que usam 25 folhas por livreto. A equipe também quer dividir o papel igualmente entre cinco grupos de ano. Qual pergunta o papel não pode responder duas vezes, e o que o resto significa em cada caso?",
      "whyItTransfers": "O aluno precisa escolher entre as duas leituras de divisão para a mesma quantidade, e interpretar um resto de forma diferente em cada uma. Essa decisão é o conceito, e não é visível em um cálculo puro.",
      "answer": "O papel divide exatamente das duas maneiras: 1.250 dividido por 25 é 50 livretos, e 1.250 dividido por 5 é 250 folhas por grupo de ano. Se os números não dividissem exatamente, uma folha restante seria uma parte inutilizável de um livreto na primeira leitura e uma folha que ainda poderia ser distribuída na segunda.",
      "marking": [
        "Dá ambos os quocientes, 50 e 250.",
        "Nomeia a leitura usada em cada caso, agrupamento e partilha.",
        "Explica o que um resto significaria em cada leitura."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Resolva 84 dividido por 7.",
      "answer": "12, porque sete vezes doze são oitenta e quatro.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Quanto é 13 dividido por 4, como um decimal?",
      "answer": "3.25, porque o resto de um é um quarto do próximo inteiro.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "257 livros são embalados em caixas de 6. Resolva o número de caixas cheias e explique o que o resto significa aqui.",
      "answer": "42 caixas cheias com 5 livros sobrando: 42 vezes 6 é 252. O resto não pode formar outra caixa cheia, mas ainda são cinco livros reais que precisam de um lugar para ir.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Você consegue explicar partilha e agrupamento e interpretar um resto em cada um?",
    "Você consegue usar a divisão escrita e transportar cada resto para a próxima coluna?",
    "Você consegue prever se um quociente é maior ou menor a partir do divisor?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "A parte e o resto de cada coluna são anunciados juntos, então a quantidade transportada é ouvida como parte da próxima coluna em vez de um dígito perdido."
    },
    {
      "need": "dyslexia",
      "alternative": "O método escrito é organizado em colunas rotuladas com o resto convertido escrito na próxima coluna, combinando com o modelo de área ao lado."
    },
    {
      "need": "motor",
      "alternative": "A divisão pode ser respondida inserindo o quociente e o resto de cada coluna separadamente, então um layout de divisão longa única não é necessário."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Escrito para o OpenMind.",
      "reproduction": "none",
      "note": "Todas as explicações, exemplos, prática e avaliações nesta lição são originais do OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Escopo citado em relação ao conteúdo da matéria de matemática do GCSE publicado.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Equipe de currículo OpenMind",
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

export const PORTUGUESE_TITLE = "Divisão";
