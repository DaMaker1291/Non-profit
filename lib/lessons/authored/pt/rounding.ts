import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (pt). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "rounding",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemática GCSE, números: arredondamento, estimativa e aproximação",
    "level": "Ciclo 2 ao Ciclo 3",
    "note": "Objetivo formulado com base no conteúdo programático publicado; nenhum texto de especificação é reproduzido."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Arredondar um número inteiro para a dezena, centena ou milhar mais próximos, e um decimal para um dado número de casas decimais.",
      "evidence": "O aluno arredonda 47 para 50 e 43 para 40, arredonda 396 para 400 à centena mais próxima e arredonda 0,649 para 0,65 a duas casas decimais, nomeando em cada caso a coluna que determinou o resultado."
    },
    {
      "statement": "Escolher uma precisão que torne uma estimativa útil para a questão colocada.",
      "evidence": "Questionado se 198 multiplicado por 41 poderia ser 81.180, o aluno estima com 200 e 40 para obter 8.000 e rejeita a resposta com base na ordem de grandeza, em vez de recalcular."
    },
    {
      "statement": "Explicar por que o arredondamento pode alterar o valor de um cálculo posterior, bem como de um único número.",
      "evidence": "O aluno afirma que arredondar ambos os fatores antes de multiplicar pode afastar a estimativa do produto exato, de modo que uma estimativa verifica a ordem de grandeza e não substitui o cálculo."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Em 4.782, em que coluna está o 7 e qual é o seu valor?",
        "answer": "Na coluna das centenas, pelo que o 7 vale setecentos.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Qual coluna vale mais, as dezenas ou as centenas?",
        "answer": "As centenas, porque cada coluna vale dez vezes a coluna à sua direita.",
        "targets": [
          "place-value"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Um estádio anuncia cerca de quarenta e oito mil pessoas. As catracas contaram 47.832. Ninguém está a mentir e ninguém ganhou 168 pessoas. O número exato foi substituído por um número redondo próximo, com uma ordem de grandeza escolhida para o anúncio.",
    "why": "O arredondamento substitui um número pelo número mais próximo com uma precisão escolhida. A precisão é o valor posicional para o qual arredonda, pelo que é definida antes de ler qualquer dígito. Um dígito à direita dessa posição indica a distância, e exatamente a meio existe uma convenção que tem de ser acordada."
  },
  "explanation": [
    {
      "heading": "O lugar para o qual você arredonda decide qual algarismo relata a distância",
      "paragraphs": [
        "Arredondar para a dezena mais próxima significa que a resposta deve ser um múltiplo de dez. O algarismo das unidades, portanto, desaparece. O número fica entre as duas dezenas de cada lado. O quarenta e três está a três do quarenta e a sete do cinquenta. O quarenta é o mais próximo, então 43 torna-se 40. O algarismo das unidades, 3, está abaixo do ponto médio em 5.",
        "O raciocínio repete-se em qualquer precisão. Arredondar para a centena mais próxima mantém a coluna das centenas e limpa o resto. Agora, o algarismo das dezenas diz quão longe o número está de cada centena vizinha. Arredondar para duas casas decimais mantém os centésimos e limpa as colunas a seguir. A terceira casa decimal mede então a distância. Exatamente um algarismo decide a resposta. Todos os algarismos abaixo dele são descartados sem leitura.",
        "A regra familiar 'cinco ou mais arredonda para cima' repousa sobre um pressuposto. Assume-se que o número está exatamente a meio quando o algarismo decisivo é 5. Cinquenta e cinco fica igualmente próximo de cinquenta e de sessenta. A regra assume que subimos perante um empate como este. Veja também o que se segue ao algarismo decisivo. Com 4.749, o algarismo decisivo é 4, pelo que a resposta é 4.700. Com 4.751, o algarismo decisivo é 5, pelo que a resposta é 4.800.",
        "A escolha da precisão antecede a leitura de qualquer algarismo. A pergunta decide qual precisão é útil. Uma multidão num estádio fica bem arredondada para o milhar mais próximo. Um extrato bancário precisa do cêntimo exato. Uma vez escolhida a precisão, um algarismo relata a distância. É assim que a precisão controla a resposta."
      ],
      "taught": {
        "paragraphs": [
          "A precisão é o valor posicional para o qual você arredonda. Arredondar 4,782 para a centena mais próxima significa que a resposta deve ser o múltiplo de 100 mais próximo, portanto a coluna das centenas é a última coluna mantida. O número está entre 4,700 e 4,800. Apenas o algarismo imediatamente à direita da precisão mede qual vizinho está mais perto: aqui o algarismo das dezenas é 8.",
          "Um algarismo decisivo de 5 ou mais arredonda o algarismo mantido para cima; de 0 a 4 deixa-o como está. Todos os algarismos mais à direita são descartados sem afetar a escolha. Isto funciona em qualquer precisão: para duas casas decimais, leia a terceira casa decimal; para a dezena mais próxima, leia o algarismo das unidades."
        ],
        "keyTerms": [
          "precisão",
          "mais próximo",
          "valor posicional"
        ],
        "question": "Arredonde 4,782 para a centena mais próxima.",
        "choices": [
          {
            "text": "4,800",
            "correct": true,
            "why": "O algarismo das centenas é 7 e o algarismo das dezenas é 8. Como 8 é 5 ou mais, arredonde para cima para 4,800."
          },
          {
            "text": "4,700",
            "correct": false,
            "why": "Isto lê o algarismo errado. O algarismo das dezenas 8 decide, e não o algarismo das unidades 2."
          },
          {
            "text": "5,000",
            "correct": false,
            "why": "Isto arredonda para o milhar mais próximo, e não para a centena mais próxima. O algarismo das dezenas 8 arredonda apenas as centenas para cima."
          },
          {
            "text": "4,780",
            "correct": false,
            "why": "Isto arredonda para a dezena mais próxima. Para a centena mais próxima, a resposta termina em dois zeros."
          }
        ],
        "why": "O algarismo das dezenas fica imediatamente à direita da casa das centenas, e 8 arredonda o algarismo das centenas para cima.",
        "rule": "Nomeie a coluna para a qual está a arredondar, leia o único algarismo à sua direita e arredonde para cima quando esse algarismo for 5 ou mais.",
        "formula": {
          "notation": "4,782 para a centena 100:\nmanter centenas: 7, ler próximo algarismo: 8\n8 ≥ 5 → arredondar para cima\n4,782 → 4,800\n4,749 para a centena 100 → 4,700",
          "meaning": "A precisão nomeia a última coluna mantida. O próximo algarismo mede qual valor vizinho está mais próximo.",
          "example": "4,782 está a uma distância de 18 de 4,800 e a 82 de 4,700, logo 4,800 está mais próximo. O algarismo das dezenas 8 é o relatório dessa distância."
        },
        "quickGo": {
          "prompt": "Arredonde 3,951 para a centena mais próxima.",
          "choices": [
            {
              "text": "4,000",
              "correct": true,
              "why": "O algarismo das dezenas é 5, portanto o algarismo das centenas 9 arredonda para cima. Dez centenas fazem um milhar, transportando para dar 4,000."
            },
            {
              "text": "3,900",
              "correct": false,
              "why": "Isto ignora o algarismo das dezenas 5 e trunca. Como 5 arredonda para cima, o algarismo das centenas aumenta."
            },
            {
              "text": "3,950",
              "correct": false,
              "why": "Isto arredonda para a dezena mais próxima, e não para a centena mais próxima."
            },
            {
              "text": "3,000",
              "correct": false,
              "why": "Isto arredonda para baixo para o milhar mais próximo em vez de para cima na coluna das centenas."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "O ponto médio é uma escolha, logo requer um acordo",
      "paragraphs": [
        "Alguns números situam-se exatamente a meio caminho entre dois candidatos. Nenhum dos candidatos está mais próximo, pelo que um teste de distância não permite decidir. As pessoas estabelecem então uma regra. Na matemática escolar, um empate arredonda para cima. Quarenta e cinco para a dezena mais próxima passa a cinquenta. Como outro exemplo, 0,65 para uma casa decimal passa a ser 0,7. Trata-se de uma convenção e não de um facto sobre os números. Existem outras convenções, e as calculadoras podem utilizar uma delas.",
        "Um empate foi resolvido por acordo, pelo que qualquer resposta deve indicar qual a regra aplicada. Isto também explica porque é que arredondar uma lista antes de somar pode dar um total diferente. Cada decisão de empate empurra o total acumulado numa direção. Vários empurrões na mesma direção tornam-se visíveis. Uma resposta cuidadosa indica a regra utilizada, permitindo assim ao leitor acompanhar o resultado."
      ],
      "taught": {
        "paragraphs": [
          "Um número exatamente no meio do caminho entre dois candidatos está igualmente próximo de ambos, portanto a distância por si só não permite escolher. 0.65 está no meio do caminho entre 0.6 e 0.7. Na matemática escolar, a convenção é que um empate arredonda para cima, então 0.65 com uma casa decimal torna-se 0.7. Quarenta e cinco para a dezena mais próxima torna-se 50.",
          "Esta é uma convenção, não um fato sobre números, e outros sistemas às vezes usam regras de empate diferentes. Indique qual regra você utilizou. Arredondar uma lista antes de somar também pode alterar o total, porque cada empate empurra o total acumulado na direção acordada."
        ],
        "keyTerms": [
          "meio do caminho",
          "convenção",
          "empate"
        ],
        "question": "Qual é o valor de 0.65 arredondado para uma casa decimal segundo a regra escolar usual?",
        "choices": [
          {
            "text": "0.7",
            "correct": true,
            "why": "0.65 está no meio do caminho entre 0.6 e 0.7, e a convenção escolar arredonda um empate para cima."
          },
          {
            "text": "0.6",
            "correct": false,
            "why": "Isso arredonda o empate para baixo. A convenção escolar arredonda casos no meio do caminho para cima."
          },
          {
            "text": "0.65",
            "correct": false,
            "why": "A pergunta pede uma casa decimal, então apenas um dígito pode permanecer após o ponto."
          },
          {
            "text": "1.0",
            "correct": false,
            "why": "Este não é o valor mais próximo de 0.65. Ele está muito mais longe do que 0.6 ou 0.7."
          }
        ],
        "why": "Um valor no meio do caminho precisa de uma regra de empate, e a convenção escolar arredonda para cima.",
        "rule": "Um número exatamente no meio do caminho entre dois valores arredondados é arredondado para cima pela convenção escolar, e a regra utilizada deve ser declarada.",
        "formula": {
          "notation": "0.65 está no meio do caminho entre 0.6 e 0.7\nconvenção escolar: empate arredonda para cima\n0.65 → 0.7\n45 para a dezena mais próxima → 50\n2.34 → 2.3; 2.35 → 2.4",
          "meaning": "Quando as duas distâncias são iguais, a regra de empate acordada decide. Empates arredondam para cima por convenção.",
          "example": "2.35 para uma casa decimal está exatamente no meio do caminho, então arredonda para cima para 2.4. O número 2.34 está abaixo da metade do caminho, então permanece 2.3."
        },
        "quickGo": {
          "prompt": "Qual é o valor de 3.45 arredondado para uma casa decimal usando a regra de empate para cima?",
          "choices": [
            {
              "text": "3.5",
              "correct": true,
              "why": "3.45 está no meio do caminho entre 3.4 e 3.5, então a regra de empate arredonda para cima para 3.5."
            },
            {
              "text": "3.4",
              "correct": false,
              "why": "Isso arredonda o empate para baixo. Sob a convenção escolar, o valor no meio do caminho arredonda para cima."
            },
            {
              "text": "3.46",
              "correct": false,
              "why": "Isto tem duas casas decimais, não uma, e não está arredondado."
            },
            {
              "text": "4.0",
              "correct": false,
              "why": "Isto arredonda para o número inteiro mais próximo, não para uma casa decimal."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Arredondamentos em cascata, e estimativas não são respostas",
      "paragraphs": [
        "Um algarismo arredondado pode forçar todos os algarismos acima dele a mudar. Veja 9.96 arredondado para uma casa decimal. O algarismo dos centésimos, 6, empurra a coluna dos décimos de nove para dez. Um dez na coluna dos décimos vai para a coluna das unidades. Portanto, a resposta é 10.0, não 9.10. O transporte comporta-se exatamente como uma adição em coluna. É por isso que uma resposta pode ganhar mais um algarismo.",
        "Uma estimativa feita a partir de valores arredondados dá apenas uma ordem de grandeza. Nunca substitui o valor exato. Duzentos vezes quarenta é oito mil. Um resultado como 81,180 tem a ordem de grandeza errada, por isso ocorreu um erro algures. Contudo, um resultado como 8,118 também se enquadra na mesma ordem de grandeza. Apenas a multiplicação exata pode decidir entre eles. Uma estimativa pode rejeitar uma resposta. Não pode confirmar uma.",
        "O mesmo procedimento funciona para uma diferença ou um quociente. Arredonde ambos os números para um tamanho fácil, depois faça a aritmética simples. Uma loja usa isto para detetar um total errado na caixa registadora num segundo. Lembre-se de que a estimativa apenas indica a ordem de grandeza. Escreva o resultado exato como resposta."
      ],
      "taught": {
        "paragraphs": [
          "Arredondar um dígito para cima pode acarretar um transporte para a coluna à sua esquerda. Em 9.96 para uma casa decimal, o dígito 6 dos centésimos arredonda o dígito 9 dos décimos para cima até 10. Os dez décimos transportam-se para a coluna das unidades, logo a resposta é 10.0, não 9.10. Mantenha as casas decimais declaradas, pois o zero mostra a precisão que foi solicitada.",
          "Uma estimativa substitui os números por outros arredondados, por isso reporta apenas a grandeza. Pode rejeitar uma resposta com a ordem de grandeza errada, mas não pode confirmar os dígitos exatos. Para 412 × 19, 400 × 20 = 8.000 exclui 81.200, contudo 7.940 também tem a grandeza correta. Apenas o cálculo exato decide entre respostas plausíveis."
        ],
        "keyTerms": [
          "transporte",
          "estimativa"
        ],
        "question": "Qual é o valor de 9.96 arredondado para uma casa decimal?",
        "choices": [
          {
            "text": "10.0",
            "correct": true,
            "why": "O dígito 6 dos centésimos arredonda o 9 dos décimos para cima. Isto transporta um inteiro, por isso 9.96 torna-se 10.0."
          },
          {
            "text": "9.10",
            "correct": false,
            "why": "Uma única coluna decimal não pode conter 10. Os dez décimos transportam-se para a coluna das unidades para fazer 10.0."
          },
          {
            "text": "9.9",
            "correct": false,
            "why": "Isto arredonda para baixo. O dígito dos centésimos é 6, que é 5 ou mais, logo o dígito dos décimos arredonda para cima."
          },
          {
            "text": "10.96",
            "correct": false,
            "why": "Isto arredonda para um número inteiro, mas deixa os antigos dígitos decimais. Uma casa decimal deixa apenas a coluna dos décimos."
          }
        ],
        "why": "Dez décimos transportam-se para a coluna das unidades, e a casa dos décimos é mostrada como 0 para manter uma casa decimal.",
        "rule": "Quando arredondar para cima faz um dígito ser 10, transporte para a próxima coluna à esquerda e mantenha o zero na casa arredondada.",
        "formula": {
          "notation": "9.96 para 1 c.d.\ndígito 6 dos centésimos arredonda 9 para cima\n9.9 + 0.1 = 10.0\nestimativa: 412 × 19 ≈ 400 × 20 = 8.000",
          "meaning": "O dígito arredondado atinge dez e transporta para a esquerda. A estimativa dá a grandeza mas não os dígitos exatos.",
          "example": "O produto exato 412 × 19 é 7.828, que se ajusta à estimativa 8.000. Uma resposta de 78.280 é dez vezes demasiado grande e é rejeitada."
        },
        "quickGo": {
          "prompt": "Uma estimativa dá 298 × 41 ≈ 300 × 40 = 12.000. Qual resultado é impossível?",
          "choices": [
            {
              "text": "121,770",
              "correct": true,
              "why": "Este valor é cerca de dez vezes 12.000, por isso a sua grandeza está muito além do que a estimativa permite."
            },
            {
              "text": "12,177",
              "correct": false,
              "why": "Este valor está próximo de 12.000, por isso tem uma grandeza plausível. A estimativa não pode rejeitá-lo."
            },
            {
              "text": "11,800",
              "correct": false,
              "why": "Este valor está perto de 12.000 e tem a grandeza correta. Uma estimativa não pode provar ou rejeitar pela grandeza apenas."
            },
            {
              "text": "12,500",
              "correct": false,
              "why": "Este valor está um pouco acima de 12.000, o que é uma grandeza plausível para o produto."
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
      "body": "A lista mostra 47 arredondado para 50, 396 arredondado para 400, e 0.649 arredondado para 0.65 com duas casas decimais, cada um para a ordem de grandeza especificada.",
      "notation": "47 → 50 (dezena mais próxima) · 396 → 400 (centena mais próxima) · 0.649 → 0.65 (2 casas decimais)",
      "caption": "A precisão é escolhida primeiro. Ela decide qual dígito mede a distância para os dois valores mais próximos. Arredonde 47 para a dezena mais próxima e o dígito das unidades decide. Arredonde 0.649 para duas casas decimais e a terceira casa decide."
    },
    {
      "id": "r2",
      "kind": "maths.number-line",
      "body": "A reta numérica mostra 47 entre 40 e 50. Ele está mais perto de 50, portanto arredondar para a dezena mais próxima resulta em 50.",
      "notation": "40 — 45 — 47 — 50",
      "caption": "Quarenta e sete está a três unidades de cinquenta e sete de quarenta. A dezena mais próxima é cinquenta, então arredonda-se para cima. O ponto médio em quarenta e cinco é a fronteira que a regra do 5 define. Um número à esquerda dessa marca arredonda para baixo.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 40,
          "max": 50,
          "ticks": [
            {
              "value": 45,
              "label": "45 ponto médio"
            }
          ],
          "marks": [
            {
              "value": 40,
              "label": "40",
              "tone": "muted"
            },
            {
              "value": 47,
              "label": "47"
            },
            {
              "value": 50,
              "label": "50",
              "tone": "muted"
            }
          ]
        },
        "caption": "47 situa-se a três passos de 50 e sete de 40, e a marca em 45 define a fronteira do ponto médio que a regra estabelece. Como 47 fica à direita dessa fronteira, arredonda-se para cima para 50, e não para baixo para 40; as distâncias para cada extremidade determinam a escolha."
      }
    },
    {
      "id": "r3",
      "kind": "maths.area-model",
      "body": "A imagem mostra 4 dezenas e 7 unidades soltas. Sete está mais próximo de completar uma linha de dez, portanto arredondar para a dezena mais próxima resulta em 5 dezenas.",
      "notation": "4 dezenas + 7 unidades → 5 dezenas",
      "caption": "Sete unidades soltas estão mais próximas de completar uma linha de dez. Elas estão mais longe de uma linha vazia. Esse é o teste de distância desenhado como uma imagem. Unidades soltas de 5 ou mais completam a próxima linha, e 4 ou menos permanecem para trás."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Arredonde 4.782 para a centena mais próxima.",
      "steps": [
        {
          "move": "Identifique a coluna que está sendo arredondada. Essa é a coluna das centenas, onde o 7 se encontra.",
          "why": "A precisão nomeia a última coluna que permanece. Toda coluna à sua direita é descartada. Então identifique as colunas antes de decidir."
        },
        {
          "move": "Leia o dígito logo à direita dela. Esse é o dígito das dezenas, que é 8.",
          "why": "Esse dígito indica a distância para as duas centenas vizinhas. É o único dígito que pode mudar a resposta."
        },
        {
          "move": "O 8 é cinco ou mais, então as centenas aumentam e o restante é zerado. A resposta é 4.800.",
          "why": "4.782 está a dezoito de 4.800 e a oitenta e dois de 4.700. O 8 é o que diz que 4.800 está mais próximo."
        }
      ],
      "answer": "4,800"
    },
    {
      "id": "w2",
      "prompt": "Arredonde 0.649 para duas casas decimais, e explique por que a resposta não precisa de uma terceira casa.",
      "steps": [
        {
          "move": "Mantenha duas colunas após a vírgula. O dígito dos centésimos é o último mantido.",
          "why": "Duas casas decimais significam décimos e centésimos. Nomear a coluna que sobrevive evita que o arredondamento pare no dígito errado."
        },
        {
          "move": "Leia a terceira casa decimal, que é 9. Isso é cinco ou mais, então os centésimos aumentam em um.",
          "why": "O 9 mede a distância para os centésimos vizinhos. O número está mais próximo de 0.65 do que de 0.64."
        },
        {
          "move": "Escreva 0.65, com duas casas decimais e nenhum dígito extra.",
          "why": "Uma terceira casa afirmaria uma precisão que o arredondamento acabou de remover. A resposta fornece apenas a precisão solicitada."
        }
      ],
      "answer": "0.65"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "O último dígito do número decide se deve arredondar para cima.",
      "whyItFails": "O último dígito apenas mede a distância para a coluna à sua esquerda. Arredonde 4.782 para a centena mais próxima lendo o 2 e você obtém 4.700. Isso está a oitenta e dois de distância. O 4.800 está a apenas dezoito de distância. O dígito que importa fica logo à direita da ordem de grandeza. O último dígito nunca é esse.",
      "correction": "Identifique primeiro a coluna para a qual você está arredondando. Depois leia apenas o dígito à sua direita. Qualquer dígito mais à direita é descartado sem ser analisado. Nenhum deles pode mudar qual vizinho está mais próximo.",
      "contrast": {
        "wrong": "4.782 para a centena mais próxima é 4.700, decidido pelo 2 final",
        "right": "4.782 para a centena mais próxima é 4.800, decidido pelo 8 na coluna das dezenas"
      }
    },
    {
      "id": "m2",
      "belief": "Uma estimativa próxima da sua resposta prova que a resposta está certa.",
      "whyItFails": "O arredondamento altera os números antes do cálculo. Portanto, uma estimativa indica um tamanho, não uma verificação de dígitos. Duzentos vezes quarenta é oito mil. Tanto 8.118 quanto 7.940 se encaixam nesse tamanho, e no máximo um deles é o produto. Uma estimativa pode rejeitar um tamanho errado. Ela não pode confirmar um certo.",
      "correction": "Use a estimativa para rejeitar respostas com o tamanho errado. Depois faça o cálculo exato. Verifique de outra maneira, por um segundo método ou trabalhando de trás para frente. A concordância no tamanho é necessária, mas não é suficiente.",
      "contrast": {
        "wrong": "198 × 41 ≈ 8.000, então 8.118 deve estar correto",
        "right": "198 × 41 ≈ 8.000, o que descarta 81.180 mas deixa os dígitos para o cálculo exato"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Arredonde 3.951 para a centena mais próxima.",
      "hint": "Encontre primeiro o dígito das centenas. Depois leia apenas o dígito à sua direita.",
      "answer": "4.000, porque o dígito 5 das dezenas arredonda as centenas para cima e o transporte atinge os milhares",
      "feedback": {
        "correct": "Você seguiu o transporte corretamente. É onde esse tipo de item geralmente dá errado.",
        "incorrect": "O dígito das centenas é 9. Arredondá-lo para cima torna dez centenas, e isso transporta para os milhares."
      }
    },
    {
      "id": "p2",
      "prompt": "Arredonde 6.487 para duas casas decimais.",
      "hint": "Identifique a coluna que sobrevive. Depois leia o dígito logo após ela.",
      "answer": "6.49, porque a terceira casa decimal é 7",
      "feedback": {
        "correct": "Duas casas são mantidas, e a terceira decidiu a resposta.",
        "incorrect": "O dígito dos centésimos é 8 e o próximo dígito é 7. Portanto, os centésimos aumentam para 9."
      }
    },
    {
      "id": "p3",
      "prompt": "Estime 397 × 21. Diga se 8.337 é plausível.",
      "hint": "Arredonde 397 para 400 e 21 para 20. Multiplique esses em vez disso.",
      "answer": "Cerca de 8.000, então 8.337 é plausível, mas a estimativa não pode confirmar isso",
      "feedback": {
        "correct": "Você usou a estimativa para o que ela serve, e nada mais.",
        "incorrect": "Quatrocentos vezes vinte é oito mil. Uma resposta próxima de oito mil é plausível, e não está provada."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Arredonde 0.649 para duas casas decimais.",
      "modelAnswer": "0.65",
      "marking": [
        "Mantém exatamente duas casas decimais na resposta.",
        "Arredonda os centésimos para cima porque o terceiro dígito decimal é 9.",
        "Rejeita 0.650 como resposta de três casas decimais, mesmo tendo o mesmo valor que 0.65, porque não mostra a precisão solicitada."
      ],
      "check": {
        "accepted": [
          "0.65",
          ".65"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Um aluno arredonda 4.782 para a centena mais próxima e escreve 4.700, explicando que o último dígito é 2, então o número arredonda para baixo. Explique o que deu errado.",
      "modelAnswer": "Ele olhou para o último dígito em vez de olhar para o dígito imediatamente à direita da coluna das centenas. Arredondar para a centena mais próxima mantém as centenas e limpa as dezenas e unidades, então o dígito das dezenas, que é 8, decide: 4.782 está a dezoito de 4.800 e a oitenta e dois de 4.700, logo 4.800 está mais próximo. O 2 é descartado e nunca consultado.",
      "marking": [
        "Identifica que o dígito errado foi usado para decidir.",
        "Nomeia o dígito das dezenas como o que indica a distância.",
        "Fornece 4.800 e justifica com as distâncias para cada centena vizinha."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Um aluno quer uma estimativa rápida de 48 × 21. O aluno deve arredondar ambos os números para a dezena mais próxima ou para a centena mais próxima? Explique qual escolha fornece uma estimativa mais útil e por quê.",
      "modelAnswer": "Arredonde ambos para a dezena mais próxima: 48 torna-se 50 e 21 torna-se 20, resultando em 50 × 20 = 1.000. Isso é próximo do valor exato 1.008 e mantém a ordem de grandeza de ambos os fatores. Arredondar para a centena mais próxima daria 0 × 0 = 0 para 48 e 21, o que destrói a estimativa. A precisão deve corresponder ao tamanho dos números e ao propósito da estimativa.",
      "marking": [
        "Escolhe a dezena mais próxima em vez da centena mais próxima.",
        "Fornece a estimativa 50 × 20 = 1.000 (ou um equivalente correto).",
        "Explica que arredondar esses números para centenas perde sua ordem de grandeza e torna a estimativa inútil."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Um aluno arredonda 2.49 para 2.5 e depois multiplica por 4, obtendo 10. O produto exato é 9.96. Explique por que o cálculo arredondado é maior. Informe se a estimativa ainda é útil.",
      "modelAnswer": "2.49 foi arredondado para cima para 2.5, então o fator arredondado é maior que o fator exato. Multiplicar por 4 mantém esse aumento, dando 10 em vez de 9.96. A diferença é 0.04, que é pequena, portanto a estimativa é útil para verificar a ordem de grandeza do resultado, mas não deve ser relatada como o produto exato. O arredondamento altera o valor do cálculo posterior, não apenas a aparência do número.",
      "marking": [
        "Identifica que 2.49 foi arredondado para cima, então o fator arredondado é maior.",
        "Explica que o aumento é carregado para o produto, dando 10 em vez de 9.96.",
        "Afirma que a estimativa é útil para uma verificação de ordem de grandeza, mas não é a resposta exata."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Uma instituição de caridade relata que 12.847 pessoas compareceram a um evento, e um jornal imprime 'cerca de 13.000'. Um segundo jornal imprime 'cerca de 12.800'. Ambos foram arredondados a partir da mesma contagem. Explique qual precisão cada jornal escolheu. Diga qual é mais útil para um leitor conferindo um estádio de 13.000 lugares.",
      "whyItTransfers": "O aluno precisa escolher uma precisão para um propósito, e não apenas para um número, e justificar um arredondamento como mais útil do que outro. Esse julgamento é a habilidade, e não é visível em um exercício de arredondamento.",
      "answer": "O primeiro jornal arredondou para o milhar mais próximo e o segundo para a centena mais próxima. Para a questão do estádio, o milhar mais próximo é mais útil, porque a comparação é contra uma capacidade de cerca de treze mil e 13.000 responde diretamente.",
      "marking": [
        "Nomeia a precisão que cada jornal usou.",
        "Conecta a escolha da precisão à pergunta que o leitor está fazendo.",
        "Justifica uma escolha em vez de declarar ambas igualmente boas."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Arredonde 47 para a dezena mais próxima.",
      "answer": "50, porque está a três de cinquenta e a sete de quarenta.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Arredonde 9.96 para uma casa decimal.",
      "answer": "10.0, porque arredondar os décimos para cima transporta para as unidades.",
      "when": "month-later"
    },
    {
      "id": "x3",
      "prompt": "Arredonde 3.847 para a centena mais próxima e para a dezena mais próxima. Explique por que as respostas diferem.",
      "answer": "Para a centena mais próxima é 3.800, porque o dígito das dezenas é 4. Para a dezena mais próxima é 3.850, porque o dígito das unidades é 7. A precisão muda qual dígito decide.",
      "when": "week-later"
    }
  ],
  "summary": [
    "Você consegue escolher a precisão e ler apenas o dígito decisivo?",
    "Você consegue explicar por que valores intermediários precisam de uma convenção acordada?",
    "Você consegue lidar com um transporte no arredondamento e usar uma estimativa para rejeitar tamanhos errados?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "A coluna arredondada e o dígito decisivo são anunciados pelo nome, então a decisão está disponível sem precisar ver qual dígito está adjacente."
    },
    {
      "need": "dyslexia",
      "alternative": "Os números são mostrados com cabeçalhos de coluna e o dígito decisivo está em uma caixa, então a posição que está sendo lida é visível em vez de inferida."
    },
    {
      "need": "colour-vision",
      "alternative": "O dígito decisivo é marcado com uma caixa e um rótulo, nunca apenas por cor."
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

export const PORTUGUESE_TITLE = "Arredondamento e estimativa";
