import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (pt). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "proportion",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemática do ensino secundário, razão, proporção e taxas de variação: proporção direta e inversa, constante de proporcionalidade e gráficos de relações proporcionais",
    "level": "Do Ensino Fundamental ao Ensino Médio",
    "note": "Âmbito citado em conformidade com o conteúdo programático publicado. A lição deduz relações diretas e inversas a partir dos seus invariantes, utiliza uma tabela e um gráfico, e não trata qualquer linha reta como proporcional. Nenhum texto de especificação ou manual é reproduzido."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Decidir se duas quantidades são diretamente proporcionais testando se o seu quociente é constante, e encontrar a constante de proporcionalidade.",
      "evidence": "Dada uma tabela em que cada y dividido por x é 3,5, o aluno identifica a proporção direta, escreve y = 3,5x e explica porque é que uma tabela cujas diferenças são constantes mas cujos quocientes não são, não é proporcional."
    },
    {
      "statement": "Utilizar uma proporção direta para dimensionar uma quantidade, incluindo uma quantidade que não se encontra na tabela, e verificar o resultado em relação à taxa unitária.",
      "evidence": "O aluno descobre que 5 kg custam £12,50, calcula a taxa unitária de £2,50 por kg e utiliza-a para encontrar o custo de 8 kg como sendo £20 em vez de adicionar £12,50 e £7,50 por estimativa."
    },
    {
      "statement": "Reconhecer a proporção inversa a partir de um produto constante, utilizar y = k/x e distingui-la de uma relação que apenas decresce.",
      "evidence": "O aluno mostra que seis trabalhadores demoram oito dias e quatro trabalhadores demoram doze porque ambos dão 48 dias-trabalho, e rejeita y = 10 − x como proporção inversa porque o seu produto não é constante."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "ratio"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Uma receita utiliza 2 partes de farinha para 3 partes de leite. Que fração da mistura é farinha?",
        "answer": "2/5. O total tem 2 + 3 = 5 partes, logo a farinha corresponde a duas dessas cinco partes; 2/3 compararia a farinha com o leite em vez de com o total.",
        "targets": [
          "ratio"
        ]
      },
      {
        "id": "d2",
        "question": "Simplifique a razão 18 : 24.",
        "answer": "3 : 4, após dividir ambas as partes por 6. A comparação mantém-se inalterada porque ambas as quantidades foram divididas pelo mesmo número.",
        "targets": [
          "ratio"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Uma loja vende batatas a £2,50 o quilograma. Outra cobra £5 de taxa de entrega mais £2 por quilograma. Ambas as tarifas aumentam com o peso, mas apenas uma é proporcional. Qual delas, e como é possível sabê-lo?",
    "why": "A proporção é a matemática de uma taxa fixa. A proporção direta mantém um quociente constante, enquanto a proporção inversa mantém um produto constante. Teste o invariante antes de escrever qualquer equação."
  },
  "explanation": [
    {
      "heading": "A proporção direta tem um quociente constante",
      "paragraphs": [
        "Duas grandezas estão em proporção direta quando cada uma é um múltiplo fixo da outra. Escrito como uma equação, y = kx, onde k é a constante de proporcionalidade. Divida y por x para qualquer par correspondente e você obtém k. Este quociente é o teste e a resposta em uma só etapa. Uma barraca de mercado cobra £2.50 por cada quilograma de maçãs. Cada peso dá o mesmo quociente, 2.50. Multiplique o peso por dois e o preço também dobra. Quanto maior a taxa, mais íngreme a linha se torna. Os pontos encontram-se em uma linha reta que passa por (0, 0).",
        "Uma linha reta por si só não prova a proporção direta. Um táxi cobra £3 para iniciar mais £2 por cada quilômetro. O custo dele é 2d + 3, que é reto, mas não proporcional. Para d = 4, o quociente é 2.75. Para d = 9, o quociente é 2.33. A taxa de partida é paga uma vez, por isso nunca cresce com a distância. É por isso que a linha deve passar pela origem. A verificação do quociente detecta uma taxa fixa oculta imediatamente."
      ],
      "taught": {
        "paragraphs": [
          "Duas grandezas são diretamente proporcionais quando cada uma é um múltiplo fixo da outra, escrito como y = kx, onde k é a constante de proporção. Divida y por x para qualquer par correspondente para obter k. A R$ 2,50 o quilograma, cada peso dá o quociente 2,50; dobrar o peso dobra o custo. Os pontos situam-se sobre uma reta que passa pela origem.",
          "Uma linha reta por si só não prova a proporção direta. Um táxi cobra R$ 3 de taxa fixa mais R$ 2 por quilômetro, de modo que C = 2d + 3; para d = 4, o quociente é 11/4 = 2,75, e para d = 9, é 21/9 ≈ 2,33. A taxa fixa inicial não cresce com a distância, portanto o quociente muda e a reta não passa pela origem."
        ],
        "keyTerms": [
          "proporção direta",
          "constante de proporção",
          "origem"
        ],
        "question": "A tabela mostra massa 2 kg → R$ 5, 4 kg → R$ 10 e 6 kg → R$ 15. O custo é diretamente proporcional à massa?",
        "choices": [
          {
            "text": "Sim, porque cada par dá 2,5 quando o custo é dividido pela massa.",
            "correct": true,
            "why": "5 ÷ 2 = 2,5, 10 ÷ 4 = 2,5 e 15 ÷ 6 = 2,5. O quociente é constante, logo o custo é diretamente proporcional."
          },
          {
            "text": "Não, porque o custo aumenta com a massa.",
            "correct": false,
            "why": "A proporção direta aumenta à medida que a outra quantidade aumenta. O teste é um quociente constante, e aqui ele é 2,5."
          },
          {
            "text": "Sim, porque qualquer linha reta é proporcional.",
            "correct": false,
            "why": "Uma linha reta com uma taxa fixa não é proporcional. A reta deve passar pela origem, e o quociente constante dá 2,5 aqui."
          },
          {
            "text": "Não, porque 2, 4 e 6 não estão em proporção.",
            "correct": false,
            "why": "As massas estão na razão 1 : 2 : 3, e os custos estão na mesma razão. O quociente é 2,5 todas as vezes."
          }
        ],
        "why": "Divida cada custo pela respectiva massa: 5/2 = 10/4 = 15/6 = 2,5, de modo que o quociente é constante e a relação é de proporção direta.",
        "rule": "Duas grandezas são diretamente proporcionais quando o seu quociente é constante, de modo que y = kx e o gráfico passa pela origem.",
        "formula": {
          "notation": "y = kx, k = y ÷ x\n2 kg → R$ 5: k = 5 ÷ 2 = 2,5\n4 kg → R$ 10: k = 10 ÷ 4 = 2,5\n6 kg → R$ 15: k = 15 ÷ 6 = 2,5\ntáxi: R$ 11 ÷ 4 = 2,75, R$ 21 ÷ 9 ≈ 2,33   (não constante)",
          "meaning": "Um quociente constante é o teste para a proporção direta. Uma taxa fixa somada a uma tarifa altera o quociente, portanto a relação é linear, mas não proporcional.",
          "example": "A R$ 2,50 o quilograma, 5 kg custam R$ 12,50 e 8 kg custam R$ 20. Ambos os quocientes são 2,50, e o gráfico é uma linha reta que passa por (0, 0)."
        },
        "quickGo": {
          "prompt": "Cinco quilogramas de maçãs custam R$ 16 e oito quilogramas custam R$ 25,60. Isso mostra proporção direta, e qual é o valor de k?",
          "choices": [
            {
              "text": "Sim, k = R$ 3,20 por kg.",
              "correct": true,
              "why": "16 ÷ 5 = 3,20 e 25,60 ÷ 8 = 3,20. O quociente é constante, logo o custo é diretamente proporcional à massa com k = 3,20."
            },
            {
              "text": "Não, porque o preço total muda com o peso.",
              "correct": false,
              "why": "A proporção direta permite que o total mude. O teste é se o quociente permanece constante, e ambos resultam em 3,20."
            },
            {
              "text": "Sim, k = R$ 16 por kg.",
              "correct": false,
              "why": "R$ 16 é o custo total para 5 kg. A constante é o custo de 1 kg: 16 ÷ 5 = R$ 3,20."
            },
            {
              "text": "Não, porque o quociente muda.",
              "correct": false,
              "why": "16 ÷ 5 = 3,20 e 25,60 ÷ 8 = 3,20, portanto o quociente é o mesmo."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Encontre a constante e depois use-a",
      "paragraphs": [
        "A constante é o valor correspondente a uma unidade. Suponha que 3 canetas custam £1,20. Divida 1,20 por 3 para obter £0,40 por caneta. Logo, k = 0,4 e a equação de custo é C = 0,4n. Assim, o preço de qualquer quantidade de canetas é calculado rapidamente. Sete canetas custam 7 × 0,40 = £2,80. Doze canetas custam 12 × 0,40 = £4,80. Uma receita funciona da mesma maneira. Quatrocentos gramas de farinha servem cinco pessoas. Oitenta gramas por pessoa servem então sete pessoas com 560 gramas. Esse método funciona quando a nova quantidade não é um simples dobro. Dobrar e reduzir à metade falham com números como sete.",
        "Uma tabela de valores mostra a mesma ideia em colunas. Calcule o quociente de cada linha ao lado dos números. Quando todos os quocientes coincidem, os pares estão em proporção direta. Esse valor compartilhado é k. Mantenha a unidade junto com a constante para que o significado continue claro. Um total que continua a subir não resolve a questão. A tarifa do táxi aumentou, mas os seus quocientes não coincidiam. Uma taxa como milhas por hora também é um quociente constante. Ela indica a velocidade para cada hora de uma viagem constante."
      ],
      "taught": {
        "paragraphs": [
          "A constante é o valor para uma unidade. Se 3 canetas custam £1,20, divida 1,20 por 3 para obter £0,40 por caneta, de modo que k = 0,4 e C = 0,4n. Então, 7 canetas custam 7 × 0,40 = £2,80 e 12 canetas custam 12 × 0,40 = £4,80. Uma receita funciona da mesma forma: 400 g de farinha servindo cinco pessoas equivalem a 80 g por pessoa, portanto sete pessoas precisam de 560 g.",
          "Em uma tabela, divida cada saída pela sua entrada correspondente e registre o quociente ao lado da linha. Quando todos os quocientes coincidem, os pares são diretamente proporcionais e esse valor compartilhado é a constante. Mantenha a unidade com a constante e verifique o novo par dividindo novamente. Uma taxa unitária constante, como milhas por hora, também é um quociente constante."
        ],
        "keyTerms": [
          "constante",
          "taxa unitária",
          "quociente"
        ],
        "question": "Três canetas custam £1,20. Qual é o custo de sete canetas à mesma taxa?",
        "choices": [
          {
            "text": "£2.80",
            "correct": true,
            "why": "Uma caneta custa £1,20 ÷ 3 = £0,40, portanto sete canetas custam 7 × £0,40 = £2,80."
          },
          {
            "text": "£1.20",
            "correct": false,
            "why": "Este é o preço de três canetas, não de sete. Uma caneta custa £0,40, então sete custam £2,80."
          },
          {
            "text": "£8.40",
            "correct": false,
            "why": "Isso multiplica £1,20 por 7, tratando £1,20 como o custo de uma caneta. O preço unitário é £0,40."
          },
          {
            "text": "£1.60",
            "correct": false,
            "why": "£1,60 é o custo de quatro pens a £0,40 cada. Setes canetas custam £2,80."
          }
        ],
        "why": "Encontre o preço de uma caneta: £1,20 ÷ 3 = £0,40. Em seguida, multiplique por 7 para obter £2,80.",
        "rule": "Encontre a constante dividindo uma quantidade pela sua quantidade correspondente e, em seguida, multiplique a nova quantidade por essa constante.",
        "formula": {
          "notation": "3 pens cost £1,20\none pen = £1,20 ÷ 3 = £0,40\nC = 0,4n\n7 pens: 7 × 0,40 = £2,80\n12 pens: 12 × 0,40 = £4,80",
          "meaning": "Dividir pela contagem fornece o valor de uma unidade, que é a constante. Multiplicar por uma nova contagem aplica a mesma taxa.",
          "example": "Se 400 g de farinha serve 5 pessoas, uma pessoa precisa de 80 g. Setes pessoas precisam de 7 × 80 = 560 g, o que funciona mesmo quando o novo número não é um dobro simples."
        },
        "quickGo": {
          "prompt": "Quatro canetas custam £6. À mesma taxa, quanto custam dez canetas?",
          "choices": [
            {
              "text": "£15",
              "correct": true,
              "why": "Uma caneta custa £6 ÷ 4 = £1,50, portanto dez canetas custam 10 × £1,50 = £15."
            },
            {
              "text": "£12",
              "correct": false,
              "why": "£12 é o custo de oito canetas a £1,50 cada. Dez canetas custam £15."
            },
            {
              "text": "£10",
              "correct": false,
              "why": "Isso assume £1 por caneta. A taxa unitária é £6 ÷ 4 = £1,50, resultando em £15 para dez canetas."
            },
            {
              "text": "£24",
              "correct": false,
              "why": "Isso multiplica £6 por 4 em vez de dimensionar para dez canetas. Dez canetas custam £15."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "A proporção inversa tem um produto constante",
      "paragraphs": [
        "Duas grandezas são inversamente proporcionais quando o seu produto permanece fixo. Assim, xy = k, o que se rearranja para y = k/x. Quatro trabalhadores levam 6 dias para terminar um trabalho. O trabalho total é 4 × 6 = 24 trabalhadores-dias. Com 3 trabalhadores, divide-se 24 por 3 para obter 8 dias. Dobre os trabalhadores e o tempo é reduzido à metade, porque o trabalho total é fixo. Aqui k = 24 e a equação é d = 24/w. Uma tiragem de impressão também é inversa. Seis máquinas precisam de 10 minutos, logo doze máquinas precisam de 5 minutos.",
        "Um gráfico que se inclina para baixo não prova a proporção inversa. Uma banheira contém 100 litros e esvazia a 2 litros por minuto. A água restante é 100 − 2t litros. Em t = 5, o produto é 5 × 90 = 450. Em t = 10, o produto é 10 × 80 = 800. Os produtos diferem, portanto o par não é inversamente proporcional. Desenhe os eixos a partir de zero quando traçar o gráfico do par. O teste do produto distingue um total fixo partilhado de uma quantidade decrescente. Qualquer regra deste tipo assume que a taxa permanece constante em todo o intervalo. Verifique essa premissa antes de confiar na fórmula."
      ],
      "taught": {
        "paragraphs": [
          "Duas grandezas são inversamente proporcionais quando têm produto constante, de modo que xy = k e y = k/x. Quatro trabalhadores que levam 6 dias realizam 4 × 6 = 24 dias-trabalho; três trabalhadores levam 24 ÷ 3 = 8 dias. Duplicar o número de trabalhadores reduz o tempo à metade quando o trabalho total é constante. Seis máquinas que levam 10 minutos utilizam 60 minutos-máquina, logo doze máquinas levam 5 minutos.",
          "Um gráfico descendente não comprova proporção inversa. Uma banheira contém 100 litros e esvazia a uma taxa de 2 litros por minuto, restando 100 − 2t litros. Para t = 5, o produto é 5 × 90 = 450, e para t = 10 é 10 × 80 = 800; os produtos são diferentes, portanto não se trata de proporção inversa. Multiplique o par para testar a constância do produto e verifique se a taxa se mantém constante ao longo do intervalo."
        ],
        "keyTerms": [
          "proporção inversa",
          "produto constante",
          "dias-trabalho"
        ],
        "question": "Quatro trabalhadores levam 6 dias para concluir um trabalho. Quanto tempo levam três trabalhadores ao mesmo ritmo?",
        "choices": [
          {
            "text": "8 dias",
            "correct": true,
            "why": "O trabalho fixo é 4 × 6 = 24 dias-trabalho. Três trabalhadores levam 24 ÷ 3 = 8 dias."
          },
          {
            "text": "4.5 dias",
            "correct": false,
            "why": "Isto reduz os 6 dias por 3/4 como proporção direta. Menos trabalhadores demoram mais tempo, logo a resposta é 8 dias."
          },
          {
            "text": "7 dias",
            "correct": false,
            "why": "Isto adiciona um dia por um trabalhador a menos. O trabalho fixo é 24 dias-trabalho, logo três trabalhadores precisam de 8 dias."
          },
          {
            "text": "24 dias",
            "correct": false,
            "why": "24 é o total de dias-trabalho, não o número de dias para três trabalhadores. Divida por 3 para obter 8 dias."
          }
        ],
        "why": "O trabalho é 4 × 6 = 24 dias-trabalho, logo três trabalhadores precisam de 24 ÷ 3 = 8 dias.",
        "rule": "Duas quantidades são inversamente proporcionais quando o seu produto é constante, de modo que y = k/x e aumentar uma diminui a outra quando o total permanece fixo.",
        "formula": {
          "notation": "xy = k, y = k/x\n4 trabalhadores × 6 dias = 24 dias-trabalho\n3 trabalhadores: 24 ÷ 3 = 8 dias\nverificação: 3 × 8 = 24\n8 máquinas × 3 horas = 24 horas-máquina\n6 máquinas: 24 ÷ 6 = 4 horas",
          "meaning": "O trabalho total é o produto constante. Dividi-lo pelo novo número de trabalhadores ou máquinas fornece o novo tempo.",
          "example": "Uma banheira que esvazia a um ritmo constante tem volume decrescente, mas o produto tempo × volume varia: 5 × 90 = 450 e 10 × 80 = 800. Decrescer isoladamente não é proporção inversa."
        },
        "quickGo": {
          "prompt": "Cinco máquinas levam 12 horas para concluir um trabalho. Quanto tempo levam seis máquinas ao mesmo ritmo?",
          "choices": [
            {
              "text": "10 horas",
              "correct": true,
              "why": "O trabalho fixo é 5 × 12 = 60 horas-máquina. Seis máquinas levam 60 ÷ 6 = 10 horas."
            },
            {
              "text": "14.4 horas",
              "correct": false,
              "why": "Isto utiliza proporção direta, 12 × 6/5 = 14.4. Mais máquinas terminam mais cedo, logo o produto 60 é fixo e o tempo é 10 horas."
            },
            {
              "text": "13 horas",
              "correct": false,
              "why": "Mais máquinas reduzem o tempo, não o aumentam. 60 horas-máquina ÷ 6 = 10 horas."
            },
            {
              "text": "2 horas",
              "correct": false,
              "why": "Isto divide 12 por 6 diretamente em vez de utilizar as 60 horas-máquina fixas. 60 ÷ 6 = 10 horas."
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
      "body": "x, y e k são quantidades e taxas sem unidade; m é a massa em kg; C é o custo em £. As fórmulas dizem y = kx e C = 2.50m: dividir y por x dá k = 2.50.",
      "notation": "y = kx   ·   k = y/x   ·   C = 2.50m   ·   5 kg → £12.50, logo k = 2.50",
      "caption": "O quociente é o teste e a constante. Cinco quilogramas a £2.50 o quilograma dão £12.50. Oito quilogramas dão £20, porque cada quilograma acrescenta a mesma quantidade."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "x e y são as duas quantidades na tabela, sem unidade. A tabela e a reta mostram y = 3.5x, porque dividir y por x dá sempre 3.5.",
      "notation": "x: 2, 4, 6   ·   y: 7, 14, 21   ·   y/x = 3.5 sempre   ·   y = 3.5x",
      "caption": "O quociente é 3.5 para cada par. Essa é a evidência da proporção direta. O gráfico sobe de forma constante e passa pela origem. Uma reta com uma taxa fixa inicial sobe, mas não passa pela origem.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "quilogramas",
          "yLabel": "custo (£)",
          "xMin": 0,
          "xMax": 7,
          "yMin": 0,
          "yMax": 24,
          "points": [
            {
              "x": 2,
              "y": 7
            },
            {
              "x": 4,
              "y": 14
            },
            {
              "x": 6,
              "y": 21
            }
          ],
          "line": {
            "gradient": 3.5,
            "intercept": 0
          }
        },
        "caption": "Os três pares situam-se sobre uma única reta que passa pela origem. 2 kg custam £7, 4 kg custam £14 e 6 kg custam £21. O coeficiente angular é 3.5, o mesmo quociente que cada linha da tabela fornece. Passar pela origem é o que torna a relação proporcional."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x, y e k são as duas quantidades que variam e o seu produto constante, todas sem unidade. As equações dizem xy = k e y = k/x: aqui 6 × 8 = 48 trabalhadores-dia.",
      "notation": "xy = k   ·   y = k/x   ·   6 trabalhadores × 8 dias = 48 trabalhadores-dia   ·   4 trabalhadores → 48 ÷ 4 = 12 dias",
      "caption": "Seis trabalhadores durante oito dias e quatro trabalhadores durante doze dias dão ambos 48 trabalhadores-dia. O trabalho total é fixo, logo multiplicar as duas quantidades é o invariante. O produto não é apenas o número de trabalhadores, nem apenas o número de dias."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Cinco quilogramas de batatas custam £12.50 a um preço fixo por quilograma. Determine o custo de oito quilogramas.",
      "steps": [
        {
          "move": "Verifique se o custo é diretamente proporcional à massa. Determine o custo de um quilograma: 12.50 ÷ 5 = £2.50.",
          "why": "Um preço fixo por quilograma significa que o quociente é constante. Divida o custo pela massa para obtê-lo. Dividir por cinco dá a taxa unitária, que é a constante de proporcionalidade."
        },
        {
          "move": "Escreva a relação como C = 2.50m. C é o custo em libras e m é a massa em quilogramas.",
          "why": "A equação regista a constante uma vez e torna-a reutilizável. Não é um novo método. É a taxa unitária escrita para qualquer massa."
        },
        {
          "move": "Substitua m = 8: C = 2.50 × 8 = 20. Oito quilogramas custam £20. Verifique: 20 ÷ 8 = 2.50, a mesma taxa unitária.",
          "why": "A substituição aplica a constante à nova massa. A verificação mostra que o novo par tem o mesmo quociente que o primeiro par. A resposta é £20, e não £12.50 mais um palpite."
        }
      ],
      "answer": "£20"
    },
    {
      "id": "w2",
      "prompt": "Seis trabalhadores conseguem concluir um trabalho em oito dias. Assumindo que trabalham ao mesmo ritmo, quanto tempo demorará quatro trabalhadores?",
      "steps": [
        {
          "move": "Determine a quantidade fixa de trabalho. Multiplique os trabalhadores pelos dias: 6 × 8 = 48 trabalhadores-dia.",
          "why": "O trabalho corresponde à mesma quantidade total de trabalho. Assim, o produto dos trabalhadores pelos dias é constante. Este é o invariante da proporção inversa."
        },
        {
          "move": "Escreva 4 × d = 48. Quatro trabalhadores ainda devem realizar os mesmos 48 trabalhadores-dia.",
          "why": "Menos trabalhadores, mas cada um trabalha ao mesmo ritmo. O trabalho total não muda. O produto permanece 48, logo os dias devem aumentar."
        },
        {
          "move": "Divida ambos os membros por 4: d = 48 ÷ 4 = 12. Quatro trabalhadores demoram doze dias. Verifique: 4 × 12 = 48.",
          "why": "A divisão isola o novo tempo. A verificação mostra que o produto coincide com o primeiro par. A resposta é doze dias, e não oito mais dois."
        }
      ],
      "answer": "12 dias"
    },
    {
      "id": "w3",
      "prompt": "A tabela mostra x = 2, 5, 8 e y = 7, 17.5, 28. Decida se y é diretamente proporcional a x e escreva a relação.",
      "steps": [
        {
          "move": "Divida cada y pelo seu x respetivo. 7 ÷ 2 = 3.5. 17.5 ÷ 5 = 3.5. 28 ÷ 8 = 3.5.",
          "why": "A proporção direta requer o mesmo quociente para cada par. Um único quociente diferente significa que a ligação não é direta, mesmo que os valores de saída aumentem."
        },
        {
          "move": "O quociente é sempre 3.5. Portanto, a relação é diretamente proporcional e k = 3.5.",
          "why": "Um quociente constante é o que significa proporção direta. A constante multiplica cada x para dar o respetivo y. Não se trata da diferença entre valores sucessivos de y."
        },
        {
          "move": "Escreva y = 3.5x. Verifique com o terceiro par: 3.5 × 8 = 28, o que coincide com a tabela.",
          "why": "A equação gera cada par. Introduza um dos valores de entrada originais e obtenha o valor de saída correspondente. Essa é a verificação de que a constante foi aplicada corretamente."
        }
      ],
      "answer": "Sim, y = 3.5x"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Todas as relações representadas por uma linha reta constituem uma proporção direta.",
      "whyItFails": "Uma proporção direta requer um quociente constante e um gráfico que passe pela origem. A reta y = 3x + 2 é reta, mas o seu quociente varia. Em x = 1, o quociente é 5. Em x = 2, é 4. O +2 é uma quantidade fixa que não varia proporcionalmente com x. Portanto, duplicar x não duplica y.",
      "correction": "Teste o quociente, e não a forma geométrica. Divida y por x para pelo menos dois pares. Resultados diferentes significam que a relação é linear, mas não proporcional. O gráfico também tem de passar pela origem.",
      "contrast": {
        "wrong": "y = 3x + 2 é proporcional porque o seu gráfico é uma linha reta",
        "right": "y = 3x é proporcional. y = 3x + 2 tem uma parcela fixa, logo o seu quociente varia"
      }
    },
    {
      "id": "m2",
      "belief": "Se uma quantidade aumenta enquanto a outra diminui, a relação é de proporção inversa.",
      "whyItFails": "Uma relação decrescente pode seguir qualquer regra. A quantidade y = 100 − 2x diminui à medida que x aumenta. O seu produto com x não é constante. Em x = 5, o produto é 450. Em x = 10, é 800. A proporção inversa exige que o produto permaneça constante. Nesse caso, o mesmo total é partilhado entre um número variável.",
      "correction": "Multiplique o par. Não julgue apenas pela direção. Um produto xy constante significa proporção inversa. Um produto variável significa que o decréscimo resulta de outro fator.",
      "contrast": {
        "wrong": "o depósito está a esvaziar-se, logo o tempo e o volume são inversamente proporcionais",
        "right": "o volume diminui, mas apenas um produto constante tornaria a relação inversa"
      }
    },
    {
      "id": "m3",
      "belief": "A constante de proporcionalidade é a quantidade adicionada em cada passo. Logo, uma tabela com saltos iguais é proporcional.",
      "whyItFails": "Saltos iguais significam uma diferença constante, e não um quociente constante. Considere a sequência 3, 6, 9, 12. Os seus saltos são iguais. O quociente é sempre 3: 3/1 = 6/2 = 9/3 = 12/4 = 3. Logo, é proporcional. Agora considere 5, 8, 11, 14. Os seus saltos também são iguais. No entanto, os quocientes são 5, 4, 3.67 e 3.5. Portanto, não é proporcional. O salto igual isoladamente não serve de critério. O teste do quociente é que decide.",
      "correction": "Encontre k dividindo uma saída pela respetiva entrada. A seguir, teste o mesmo quociente noutro par. Uma diferença constante não é uma razão constante.",
      "contrast": {
        "wrong": "5, 8, 11, 14 tem um passo constante de 3, logo é proporcional",
        "right": "5/1, 8/2, 11/3 e 14/4 não são iguais, logo a relação não é proporcional"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Quatro canetas custam £6. À mesma taxa, quanto custam dez canetas?",
      "hint": "Determine primeiro o custo de uma caneta. Divida £6 por quatro. Depois, multiplique essa taxa unitária por dez.",
      "answer": "£15, porque uma caneta custa £1.50 e 10 × 1.50 = 15",
      "feedback": {
        "correct": "Encontrou a taxa unitária e utilizou-a para dez canetas. O mesmo quociente aplica-se a ambos os pares.",
        "incorrect": "Quatro canetas custam £6, logo uma caneta custa £1.50. Dez canetas custam dez vezes esse valor, ou seja, £15. Somar £6 e £9 só funcionaria por mero acaso."
      }
    },
    {
      "id": "p2",
      "prompt": "Cinco máquinas demoram doze horas a concluir um trabalho. Quanto tempo demorariam seis máquinas à mesma taxa?",
      "hint": "O trabalho total é constante. Multiplique o número de máquinas pelas horas para obter máquinas-hora. Depois, divida por seis.",
      "answer": "10 horas, porque 5 × 12 = 60 máquinas-hora e 60 ÷ 6 = 10",
      "feedback": {
        "correct": "Utilizou o produto constante, e não uma diferença constante. Assim, a máquina adicional reduziu o tempo do trabalho na quantidade correta.",
        "incorrect": "O trabalho fixo é 5 × 12 = 60 máquinas-hora. Seis máquinas demoram 60 ÷ 6 = 10 horas, e não doze menos um. O que permanece constante é o produto."
      }
    },
    {
      "id": "p3",
      "prompt": "y é inversamente proporcional a x. Quando x = 5, y = 8. Determine y quando x = 10.",
      "hint": "A proporção inversa tem um produto constante. Multiplique 5 por 8 para encontrar a constante. Em seguida, divida pelo novo x.",
      "answer": "4, porque 5 × 8 = 40 e 40 ÷ 10 = 4",
      "feedback": {
        "correct": "Utilizou o produto constante e verificou também que 10 × 4 = 40. A relação inversa mantém-se.",
        "incorrect": "A constante é 5 × 8 = 40. O novo valor é 40 ÷ 10 = 4, e não 8 ÷ 2 por mera adivinhação. Duplicar x reduz y a metade apenas porque o produto se mantém em 40."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "y é diretamente proporcional a x. Quando x = 6, y = 18. Encontre y quando x = 10.",
      "modelAnswer": "30",
      "marking": [
        "Encontra a constante a partir de 18 ÷ 6 = 3.",
        "Multiplica a constante por 10 para obter 30."
      ],
      "check": {
        "accepted": [
          "30"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Um aluno diz que y = 3x + 2 é uma proporção direta porque duplicar x duplica a parte 3x. Explique por que a relação não é diretamente proporcional.",
      "modelAnswer": "A proporção direta exige que o quociente y/x seja constante e que o gráfico passe pela origem. Para y = 3x + 2, quando x = 1, y = 5 e y/x = 5; quando x = 2, y = 8 e y/x = 4. O quociente mudou, portanto a relação não é direta. Duplicar x duplica 3x, mas o 2 fixo ainda é somado uma vez; 2(3x + 2) = 6x + 4, enquanto substituir 2x na regra resulta em 6x + 2, logo as saídas não estão na mesma razão. A reta é linear, mas o seu coeficiente linear é 2, e não 0.",
      "marking": [
        "Afirma que a proporção direta exige um quociente constante e um gráfico que passa pela origem.",
        "Calcula dois quocientes, como 5/1 e 8/2, e mostra que eles diferem.",
        "Explica que o 2 fixo não varia proporcionalmente com x, portanto duplicar x não duplica y."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "y é inversamente proporcional a x. Quando x = 3, y = 4. Encontre y quando x = 6.",
      "modelAnswer": "2",
      "marking": [
        "Encontra o produto constante 3 × 4 = 12.",
        "Divide 12 pelo novo x para obter 2."
      ],
      "check": {
        "accepted": [
          "2"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "O tempo de viagem de um ciclista é inversamente proporcional à velocidade média para um percurso fixo. A 15 km/h, a viagem demora 40 minutos. Quanto tempo demora a 20 km/h e qual seria a velocidade média para que a viagem demorasse 30 minutos?",
      "whyItTransfers": "O aluno tem de identificar a proporção inversa a partir de uma situação real, encontrar a constante a partir do tempo e da velocidade em vez de uma contagem de trabalhadores, e depois usar a mesma constante em duas direções. As unidades são diferentes dos exemplos da lição, pelo que a invariante tem de ser compreendida em vez de comparada a uma tabela memorizada.",
      "answer": "A constante é 15 × 40 = 600 velocidade-minutos. A 20 km/h o tempo é 600 ÷ 20 = 30 minutos. Para uma viagem de 30 minutos, a velocidade é 600 ÷ 30 = 20 km/h, o que concorda com o primeiro resultado. O produto permanece 600 porque o percurso é o mesmo; duplicar a velocidade reduz o tempo à metade, mas apenas porque a distância é fixa.",
      "marking": [
        "Multiplica 15 por 40 para encontrar a constante 600.",
        "Divide 600 por 20 para obter 30 minutos.",
        "Divide 600 por 30 para obter 20 km/h.",
        "Explica que a distância fixa torna o produto constante, logo a relação é inversa."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Se y é diretamente proporcional a x e y = 12 quando x = 4, encontre y quando x = 7.",
      "answer": "21. A constante é 12 ÷ 4 = 3, logo y = 3 × 7 = 21; o quociente é 3 para ambos os pares.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Se y é inversamente proporcional a x e y = 5 quando x = 6, encontre y quando x = 15.",
      "answer": "2. O produto é 30, logo y = 30 ÷ 15 = 2; o produto é 30 para ambos os pares.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Uma tabela fornece x = 1, 2, 3 e y = 4, 7, 10. y é diretamente proporcional a x? Explique em uma frase.",
      "answer": "Não: os quocientes são 4, 3.5 e 3.33, portanto não são constantes. As diferenças iguais a 3 mostram uma relação linear, não proporcional.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Você consegue testar a proporção direta verificando um quociente constante e a origem?",
    "Você consegue encontrar a constante de proporcionalidade e usá-la para dimensionar uma quantidade?",
    "Você consegue reconhecer a proporção inversa a partir de um produto constante e usar y = k/x?",
    "Você consegue distinguir relações proporcionais de retas que apenas sobem ou descem?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Cada relação é lida como uma frase — y é igual a k vezes x, ou x vezes y é igual a k — e cada tabela é descrita pelos seus pares e não apenas pela posição na coluna."
    },
    {
      "need": "dyslexia",
      "alternative": "O teste é escrito na sua própria linha antes da álgebra: dividir para proporção direta, multiplicar para proporção inversa e, em seguida, escrever a equação."
    },
    {
      "need": "motor",
      "alternative": "As respostas são digitadas como um valor ou uma equação curta; não é necessário traçar gráficos ou arrastar elementos para demonstrar a relação."
    },
    {
      "need": "colour-vision",
      "alternative": "O gráfico é descrito pelo seu ponto de interseção e pelo seu quociente constante, de modo que uma diferença de cor entre as retas nunca é a única evidência."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Escrito para a OpenMind.",
      "reproduction": "none",
      "note": "Todas as explicações, tabelas, exemplos resolvidos, exercícios e a transferência do ciclismo são originais da OpenMind."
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
      "author": "Equipe de currículo da OpenMind",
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

export const PORTUGUESE_TITLE = "Proporção";
