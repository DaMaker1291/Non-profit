import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (pt). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "sim-equations-quad",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemática GCSE, álgebra: sistemas de equações com uma equação linear e uma quadrática; intersecção reta–curva",
    "level": "Key Stage 4 a GCSE Superior",
    "note": "Escopo citado de acordo com o conteúdo da disciplina de matemática do GCSE publicado. Todas as explicações, exemplos, prática, avaliação e a transferência de equilíbrio são originais. Nenhuma especificação, livro didático ou texto de exame foi reproduzido."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Resolver um par linear–quadrático substituindo a expressão linear na quadrática e formando uma equação do 2.º grau com uma incógnita.",
      "evidence": "O aluno transforma y = x + 3 e y = x² + 1 em x + 3 = x² + 1, reorganiza para x² − x − 2 = 0, fatoriza e obtém ambos os valores de x."
    },
    {
      "statement": "Transformar cada valor de x em um par de coordenadas substituindo na reta e verificar ambos os pares em ambas as equações originais.",
      "evidence": "O aluno indica (2, 5) e (−1, 2) para esse par, substitui cada ponto em ambas as equações e não para em x = 2 e x = −1."
    },
    {
      "statement": "Usar o discriminante ou o gráfico para distinguir entre duas intersecções, uma intersecção tangente e nenhuma intersecção real.",
      "evidence": "O aluno explica que um discriminante positivo resulta em dois pontos, zero resulta em um ponto repetido e um discriminante negativo resulta em nenhum ponto real."
    },
    {
      "statement": "Evitar perder uma raiz quando a equação substituída tem um fator comum e evitar emparelhar um valor de x com o valor de y incorreto.",
      "evidence": "O aluno fatoriza x² − x = 0 como x(x − 1) = 0 em vez de dividir por x, e emparelha cada x com o y da mesma reta."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "quadratics",
      "simultaneous"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Resolva x² − 5x + 6 = 0 fatorizando.",
        "answer": "x² − 5x + 6 = (x − 2)(x − 3), logo x = 2 ou x = 3. Um produto é zero quando qualquer um dos fatores é zero.",
        "targets": [
          "quadratics"
        ]
      },
      {
        "id": "d2",
        "question": "Resolva o sistema de equações y = x + 3 e y = 2x − 1.",
        "answer": "Ambas as expressões são iguais a y, logo x + 3 = 2x − 1. Então 4 = x, e y = 7. A solução é (4, 7).",
        "targets": [
          "simultaneous"
        ]
      },
      {
        "id": "d3",
        "question": "O que o discriminante b² − 4ac lhe diz sobre uma equação do 2.º grau?",
        "answer": "Ele indica quantas raízes reais existem: positivo resulta em duas, zero resulta em uma raiz repetida e negativo resulta em nenhuma raiz real.",
        "targets": [
          "quadratics"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Uma rampa reta é y = x + 3 e uma margem curva é y = x² + 1. Onde os dois gráficos se encontram?",
    "why": "Uma reta e uma curva quadrática se encontram no máximo duas vezes. Substituir a reta na quadrática resulta em uma equação do 2.º grau em x, cujo discriminante e raízes determinam se existem dois pontos, um ponto de tangência ou nenhum."
  },
  "explanation": [
    {
      "heading": "A substituição transforma duas equações em uma do 2.º grau",
      "paragraphs": [
        "Rearranje a reta, pois ela não tem um termo ao quadrado. Se a reta é y = x + 3, coloque x + 3 no lugar de y. Então, x + 3 = x² + 1. O y desapareceu. O que resta é uma equação do 2.º grau em x.",
        "Reúna todos os termos de um lado antes de resolver. x + 3 = x² + 1 torna-se x² − x − 2 = 0. Uma equação do 2.º grau deve ser igual a zero antes de você fatorá-la. Subtraia x e 3 de ambos os lados. Todo termo muda, não apenas o primeiro.",
        "A fatoração resulta em (x − 2)(x + 1) = 0. Portanto, x = 2 ou x = −1. Estas são as coordenadas x das intersecções. Elas não são a resposta final. Um ponto em um gráfico possui duas coordenadas."
      ],
      "taught": {
        "paragraphs": [
          "Reorganize a reta, pois ela não possui termo ao quadrado, e substitua-a por y na quadrática. Para y = x + 3 e y = x² + 1, substituir y resulta em x + 3 = x² + 1; assim, y desaparece e resta uma equação em x. Agrupe todos os termos de um lado antes de resolver: subtrair x e 3 de ambos os lados resulta em x² − x − 2 = 0.",
          "Fatorar resulta em (x − 2)(x + 1) = 0, logo as raízes são x = 2 ou x = −1. Essas raízes são as coordenadas x das interseções, e não a resposta final, pois um ponto em um gráfico possui duas coordenadas."
        ],
        "keyTerms": [
          "substituir",
          "quadrática",
          "raízes"
        ],
        "question": "Quais são as coordenadas x das interseções de y = x + 3 e y = x² + 1?",
        "choices": [
          {
            "text": "x = 2 ou x = −1",
            "correct": true,
            "why": "Substituir resulta em x² − x − 2 = 0, que se fatora como (x − 2)(x + 1) = 0, logo x = 2 ou x = −1."
          },
          {
            "text": "x = −2 ou x = 1",
            "correct": false,
            "why": "Estes têm os sinais invertidos: (x − 2)(x + 1) fornece x = 2 e x = −1, e não −2 e 1."
          },
          {
            "text": "x = 2 ou x = 1",
            "correct": false,
            "why": "Verifique x = 1 em x² − x − 2: 1 − 1 − 2 = −2, e não 0. A segunda raiz é x = −1."
          },
          {
            "text": "x = 3 ou x = 1",
            "correct": false,
            "why": "3 e 1 são os coeficientes das equações, e não as raízes. Resolver x² − x − 2 = 0 resulta em x = 2 ou x = −1."
          }
        ],
        "why": "Substituir x + 3 por y resulta em x² − x − 2 = 0, que se fatora em (x − 2)(x + 1) = 0.",
        "rule": "Substitua a expressão linear na quadrática, agrupe todos os termos de um lado e resolva a quadrática resultante para x.",
        "formula": {
          "notation": "y = x + 3 e y = x² + 1\nx + 3 = x² + 1\nx² − x − 2 = 0\n(x − 2)(x + 1) = 0 → x = 2 ou x = −1",
          "meaning": "Ambas as expressões são iguais a y, logo são iguais entre si. Uma quadrática deve ser igual a zero antes de ser fatorada, portanto mova todos os termos para um único lado.",
          "example": "Em x² − x − 2 = 0, subtrair x e 3 de ambos os lados altera cada termo. As duas raízes são apenas as coordenadas x das interseções, e não os pontos."
        },
        "quickGo": {
          "prompt": "Qual equação quadrática resulta de y = x + 6 e y = x²?",
          "choices": [
            {
              "text": "x² − x − 6 = 0",
              "correct": true,
              "why": "Igualar x + 6 = x² e agrupar de um lado resulta em x² − x − 6 = 0."
            },
            {
              "text": "x² + x − 6 = 0",
              "correct": false,
              "why": "Isso move x para o lado incorreto. x + 6 = x² torna-se x² − x − 6 = 0."
            },
            {
              "text": "x² − x + 6 = 0",
              "correct": false,
              "why": "Subtrair 6 de ambos os lados resulta em −6, e não em +6. A equação é x² − x − 6 = 0."
            },
            {
              "text": "x² − 6 = 0",
              "correct": false,
              "why": "Isso descarta o termo −x. Igualar x + 6 = x² resulta em x² − x − 6 = 0."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Cada x torna-se um ponto na reta",
      "paragraphs": [
        "Substitua cada x na equação mais simples, que é a reta. Para x = 2, y = 2 + 3 = 5. Isso resulta em (2, 5). Para x = −1, y = −1 + 3 = 2. Isso resulta em (−1, 2).",
        "Emparelhe cada valor com o seu próprio x. (2, 5) utiliza a raiz x = 2. Não é (2, 2) nem (−1, 5). Escreva x = 2 → y = 5 e x = −1 → y = 2. Isso mantém cada par unido.",
        "Verifique cada ponto nas duas equações originais. Para (2, 5): 5 = 2 + 3 e 5 = 2² + 1 = 5. Para (−1, 2): 2 = −1 + 3 e 2 = (−1)² + 1 = 2. A verificação deteta um erro de sinal ou uma raiz perdida. Um ponto apenas na reta não é uma intersecção."
      ],
      "taught": {
        "paragraphs": [
          "Substitua cada valor de x na equação mais simples, que é a reta, para obter as coordenadas de cada ponto de intersecção. Para x = 2, y = 2 + 3 = 5 resulta em (2, 5); para x = −1, y = −1 + 3 = 2 resulta em (−1, 2). Mantenha cada x com o seu próprio y: (2, 5) usa a raiz x = 2, e não é (2, 2) ou (−1, 5).",
          "Verifique cada ponto em ambas as equações originais. Para (2, 5): 5 = 2 + 3 e 5 = 2² + 1; para (−1, 2): 2 = −1 + 3 e 2 = (−1)² + 1. A verificação detecta um erro de sinal ou uma raiz perdida, porque um ponto apenas na reta não é um cruzamento."
        ],
        "keyTerms": [
          "coordenadas",
          "intersecção",
          "substitua"
        ],
        "question": "Encontre os dois pontos de intersecção de y = x + 3 e y = x² + 1.",
        "choices": [
          {
            "text": "(2, 5) e (−1, 2)",
            "correct": true,
            "why": "As raízes x = 2 e x = −1 fornecem y = 5 e y = 2 através de y = x + 3, logo os pontos são (2, 5) e (−1, 2)."
          },
          {
            "text": "(2, 2) e (−1, 5)",
            "correct": false,
            "why": "Os valores de y estão emparelhados com o x errado. y = x + 3 fornece 5 para x = 2 e 2 para x = −1."
          },
          {
            "text": "(2, 5) e (1, 2)",
            "correct": false,
            "why": "A segunda raiz é x = −1, não 1. Substituir x = −1 em y = x + 3 fornece y = 2."
          },
          {
            "text": "(5, 2) e (2, −1)",
            "correct": false,
            "why": "Estes trocam x e y. As raízes são x = 2 e x = −1, fornecendo os pontos (2, 5) e (−1, 2)."
          }
        ],
        "why": "Substitua x = 2 e x = −1 em y = x + 3 para obter y = 5 e y = 2, resultando em (2, 5) e (−1, 2).",
        "rule": "Para converter cada raiz x num ponto de intersecção, substitua-a na reta para encontrar a sua coordenada y correspondente.",
        "formula": {
          "notation": "x = 2 → y = 2 + 3 = 5 → (2, 5)\nx = −1 → y = −1 + 3 = 2 → (−1, 2)\nverificação (2, 5): 2 + 3 = 5 e 2² + 1 = 5 ✓\nverificação (−1, 2): −1 + 3 = 2 e (−1)² + 1 = 2 ✓",
          "meaning": "Cada raiz fornece uma coordenada x, e a reta fornece o y correspondente. O par é uma solução apenas se satisfizer ambas as equações originais.",
          "example": "Usar a reta é mais fácil do que elevar cada raiz ao quadrado novamente. Escrever x = −1 → y = 2 mantém o emparelhamento claro e evita trocar os valores de y."
        },
        "quickGo": {
          "prompt": "Quais são os pontos de intersecção de y = x + 2 e y = x²?",
          "choices": [
            {
              "text": "(2, 4) e (−1, 1)",
              "correct": true,
              "why": "x + 2 = x² resulta em x² − x − 2 = 0, logo x = 2 ou x = −1. A reta fornece y = 4 e y = 1."
            },
            {
              "text": "(2, 1) e (−1, 4)",
              "correct": false,
              "why": "Os valores de y estão emparelhados com o x errado. x = 2 fornece y = 4 e x = −1 fornece y = 1."
            },
            {
              "text": "(2, 4) e (1, 1)",
              "correct": false,
              "why": "A segunda raiz é x = −1, não 1. Os pontos são (2, 4) e (−1, 1)."
            },
            {
              "text": "(−2, 0) e (1, 3)",
              "correct": false,
              "why": "Verifique em y = x²: (−2)² = 4, não 0, e 1² = 1, não 3. Nenhum dos pontos pertence à parábola."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "O discriminante conta os cruzamentos",
      "paragraphs": [
        "Uma reta e uma curva do 2.º grau cruzam-se duas vezes, tocam-se uma vez ou não se cruzam. Após a substituição, o discriminante b² − 4ac indica qual é o caso real. Em x² − x − 2 = 0, temos (−1)² − 4(1)(−2) = 9. Um valor positivo significa duas raízes distintas, logo dois pontos de cruzamento.",
        "Se o discriminante for zero, a equação do 2.º grau tem uma raiz repetida. A reta toca então a curva num ponto. A reta é uma tangente. Para y = 2x − 3 e y = x² − 4x + 6, obtém-se x² − 6x + 9 = 0. O discriminante é 36 − 36 = 0. A raiz é x = 3, portanto o único ponto é (3, 3).",
        "Se o discriminante for negativo, não existem raízes reais. A reta nunca encontra a curva. Para y = x + 1 e y = x² + 2, obtém-se x² − x + 1 = 0. O discriminante é 1 − 4 = −3. A reta situa-se abaixo da parábola com um intervalo entre ambas. A álgebra e o gráfico concordam."
      ],
      "taught": {
        "paragraphs": [
          "Uma reta e uma parábola podem cruzar-se duas vezes, tocar-se uma vez ou não se cruzar. Após a substituição, o discriminante b² − 4ac indica qual é o caso real. Para x² − x − 2 = 0, temos (−1)² − 4(1)(−2) = 9, um valor positivo, logo existem dois pontos de interseção distintos.",
          "Quando o discriminante é zero, a equação do 2.º grau tem uma raiz repetida e a reta é tangente: y = 2x − 3 e y = x² − 4x + 6 resultam em x² − 6x + 9 = 0, com discriminante 36 − 36 = 0 e raiz x = 3, originando o único ponto (3, 3). Quando o discriminante é negativo, não existem raízes reais: y = x + 1 e y = x² + 2 resultam em x² − x + 1 = 0, com discriminante 1 − 4 = −3, logo a reta não interseta a parábola."
        ],
        "keyTerms": [
          "discriminante",
          "tangente",
          "raiz repetida"
        ],
        "question": "Quantos pontos de interseção reais têm as equações y = 2x − 3 e y = x² − 4x + 6?",
        "choices": [
          {
            "text": "Um ponto de tangência.",
            "correct": true,
            "why": "A substituição resulta em x² − 6x + 9 = 0 com discriminante 36 − 36 = 0, portanto existe uma raiz repetida e um ponto de tangência."
          },
          {
            "text": "Dois pontos distintos.",
            "correct": false,
            "why": "O discriminante é 36 − 36 = 0, e não positivo. Isso resulta numa raiz repetida e num único ponto de tangência."
          },
          {
            "text": "Nenhum ponto real.",
            "correct": false,
            "why": "O discriminante é 0, o que resulta num ponto de tangência. Para não haver pontos reais, o discriminante teria de ser negativo."
          },
          {
            "text": "Infinitos pontos.",
            "correct": false,
            "why": "Uma reta e uma parábola não podem coincidir em infinitos pontos; aqui o discriminante é 0, resultando num único ponto."
          }
        ],
        "why": "A substituição resulta em x² − 6x + 9 = 0, cujo discriminante é 36 − 36 = 0, portanto a reta toca a curva num ponto.",
        "rule": "Para a equação do 2.º grau formada após a substituição, um discriminante positivo dá dois pontos de interseção, zero dá um ponto de tangência e um discriminante negativo não dá nenhum.",
        "formula": {
          "notation": "x² − x − 2 = 0: b² − 4ac = (−1)² − 4(1)(−2) = 9 > 0 → dois pontos\nx² − 6x + 9 = 0: 36 − 36 = 0 → um ponto de tangência\nx² − x + 1 = 0: 1 − 4 = −3 < 0 → nenhum ponto real",
          "meaning": "O discriminante b² − 4ac indica quantas raízes reais a equação substituída possui e, consequentemente, quantos pontos de interseção reais os gráficos apresentam, antes de resolver.",
          "example": "O caso de tangência x² − 6x + 9 = (x − 3)² tem x = 3 como raiz repetida. A reta dá y = 2(3) − 3 = 3, logo o único ponto é (3, 3)."
        },
        "quickGo": {
          "prompt": "Quantos pontos de interseção reais têm as equações y = x e y = x² + 4?",
          "choices": [
            {
              "text": "Nenhum ponto de interseção real.",
              "correct": true,
              "why": "A substituição resulta em x² − x + 4 = 0 com discriminante 1 − 16 = −15, que é negativo, logo não existem raízes reais."
            },
            {
              "text": "Um ponto de tangência.",
              "correct": false,
              "why": "Um ponto de tangência requer discriminante 0. Aqui o discriminante é −15, logo a reta não interseta a parábola."
            },
            {
              "text": "Dois pontos de interseção distintos.",
              "correct": false,
              "why": "O discriminante é negativo, não positivo, logo não existem interseções reais."
            },
            {
              "text": "Infinitos pontos de interseção.",
              "correct": false,
              "why": "A reta e a parábola são curvas diferentes e o discriminante é negativo, logo não existem interseções reais."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Não perca uma raiz ao dividir",
      "paragraphs": [
        "Algumas substituições resultam em uma equação do 2.º grau sem termo constante. Para y = x e y = x², obtemos x = x², portanto x² − x = 0. Fatore: x(x − 1) = 0. Assim, x = 0 ou x = 1. Os pontos são (0, 0) e (1, 1).",
        "Dividir ambos os lados por x deixa apenas x = 1. Isso exclui o cruzamento em (0, 0). Dividir por uma variável só é seguro quando ela não pode ser zero. Aqui, x = 0 é uma das respostas. Mova todos os termos para um lado e fatore.",
        "Uma raiz repetida não é uma raiz perdida. (x − 3)² = 0 tem duas raízes iguais, x = 3 e x = 3. Elas descrevem um único ponto. Contar duas raízes e esperar dois pontos confunde a contagem com o gráfico."
      ],
      "taught": {
        "paragraphs": [
          "Algumas substituições resultam em uma equação do 2.º grau sem termo constante. Para y = x e y = x², a substituição resulta em x = x², portanto x² − x = 0. Fatorando, temos x(x − 1) = 0, logo x = 0 ou x = 1, o que nos dá os pontos (0, 0) e (1, 1).",
          "Dividir ambos os lados de x = x² por x deixa apenas x = 1 e apaga a intersecção em (0, 0). Dividir por uma variável só é seguro quando ela não pode ser zero, portanto mova todos os termos para um lado e fatore. Uma raiz repetida não é uma raiz perdida: (x − 3)² = 0 tem duas raízes iguais, x = 3 e x = 3, descrevendo um ponto."
        ],
        "keyTerms": [
          "fatorando",
          "raiz",
          "raiz repetida"
        ],
        "question": "Quantos pontos resolvem y = x e y = x²?",
        "choices": [
          {
            "text": "Dois: (0, 0) e (1, 1).",
            "correct": true,
            "why": "x = x² torna-se x² − x = x(x − 1) = 0, resultando em x = 0 ou x = 1 e nos pontos (0, 0) e (1, 1)."
          },
          {
            "text": "Um: (1, 1).",
            "correct": false,
            "why": "Isso perde a origem ao dividir por x. Fatorar x² − x = x(x − 1) mantém x = 0 também."
          },
          {
            "text": "Um: (0, 0).",
            "correct": false,
            "why": "(1, 1) também satisfaz ambas as equações. Os dois pontos são (0, 0) e (1, 1)."
          },
          {
            "text": "Nenhum.",
            "correct": false,
            "why": "Tanto (0, 0) quanto (1, 1) satisfazem y = x e y = x², portanto existem duas soluções."
          }
        ],
        "why": "x² − x = x(x − 1) = 0 resulta em x = 0 e x = 1, portanto ambos (0, 0) e (1, 1) são soluções.",
        "rule": "Nunca divida ambos os lados de uma equação por uma variável que poderia ser zero; mova todos os termos para um lado e fatore para manter todas as raízes.",
        "formula": {
          "notation": "y = x e y = x² → x = x² → x² − x = 0 → x(x − 1) = 0\nx = 0 → y = 0 → (0, 0)\nx = 1 → y = 1 → (1, 1)\n(x − 3)² = 0 → raiz repetida x = 3 → um ponto",
          "meaning": "Fatorar mantém todas as raízes, incluindo x = 0. Dividir por x assume que x não é zero e pode apagar um ponto de intersecção válido.",
          "example": "Dividir x = x² por x resulta apenas em x = 1, perdendo (0, 0). Mover os termos para obter x(x − 1) = 0 mantém ambas as raízes."
        },
        "quickGo": {
          "prompt": "Quantos pontos de intersecção têm y = 2x e y = x²?",
          "choices": [
            {
              "text": "Dois: (0, 0) e (2, 4).",
              "correct": true,
              "why": "2x = x² resulta em x² − 2x = x(x − 2) = 0, logo x = 0 ou x = 2 e os pontos são (0, 0) e (2, 4)."
            },
            {
              "text": "Um: (2, 4).",
              "correct": false,
              "why": "Isso perde (0, 0) ao dividir por x. Fatorar x(x − 2) = 0 mantém ambas as raízes."
            },
            {
              "text": "Um: (0, 0).",
              "correct": false,
              "why": "(2, 4) também satisfaz y = 2x e y = x². Existem dois pontos de intersecção."
            },
            {
              "text": "Nenhum.",
              "correct": false,
              "why": "(0, 0) e (2, 4) ambos satisfazem 2x = x², portanto existem duas intersecções."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Leia a resposta como uma afirmação sobre o gráfico",
      "paragraphs": [
        "Cada solução é um ponto em ambos os gráficos. Dois pontos significam que a reta corta a parábola duas vezes. Um ponto significa que ela é tangente. Nenhum ponto real significa que a reta não se cruzam. O discriminante indica a contagem antes de você resolver.",
        "Uma reta não pode cortar uma parábola três vezes. A substituição resulta em uma equação do 2.º grau, e uma equação do 2.º grau tem no máximo duas raízes reais. Esse é um argumento a partir da equação, e não da imagem. Ele também explica por que uma curva mais alta pode fornecer mais cruzamentos.",
        "Em uma questão de modelagem, as coordenadas precisam de significado. Suponha que x seja o tempo e y seja a altura. Um x negativo pode estar fora da situação real. Rejeite essa raiz com uma justificativa. Rejeitar uma raiz não é o mesmo que perdê-la. A álgebra a encontrou, e o contexto a descartou."
      ],
      "taught": {
        "paragraphs": [
          "Cada intersecção é uma solução que pertence a ambos os gráficos. Dois pontos significam que a reta interseta a parábola duas vezes, um ponto significa que é tangente e nenhum ponto real significa que a reta não se cruzam. O discriminante indica a contagem antes de resolver. Uma reta não pode intersetar uma parábola três vezes: a substituição resulta numa equação do 2.º grau, e uma equação do 2.º grau tem no máximo duas raízes reais.",
          "Numa questão de modelação, as coordenadas precisam de ter significado. Se x for o tempo e y for a altura, um x negativo pode estar fora da situação real; rejeite essa raiz com uma justificação. Rejeitar uma raiz não é o mesmo que perdê-la: a álgebra encontrou-a e o contexto excluiu-a."
        ],
        "keyTerms": [
          "tangente",
          "discriminante",
          "intersecção"
        ],
        "question": "Quantas vezes uma reta pode encontrar-se com uma parábola?",
        "choices": [
          {
            "text": "No máximo duas vezes.",
            "correct": true,
            "why": "A substituição resulta numa equação do 2.º grau em x, que tem no máximo duas raízes reais, pelo que os gráficos se encontram no máximo duas vezes."
          },
          {
            "text": "Exatamente duas vezes.",
            "correct": false,
            "why": "A reta também pode tocar num ponto de tangência ou não se intersetar de todo. Duas vezes é o máximo, e não uma garantia."
          },
          {
            "text": "No máximo três vezes.",
            "correct": false,
            "why": "A substituição resulta numa equação do 2.º grau, e não do 3.º grau. Uma equação do 2.º grau tem no máximo duas raízes reais, pelo que há no máximo dois pontos de encontro."
          },
          {
            "text": "Exatamente uma vez.",
            "correct": false,
            "why": "Uma reta pode intersetar uma parábola em dois pontos, tocar num ponto ou não se intersetar. Não é sempre exatamente uma vez."
          }
        ],
        "why": "A substituição da equação da reta na parábola resulta numa equação do 2.º grau com no máximo duas raízes reais, logo existem no máximo dois pontos de intersecção.",
        "rule": "Uma reta e uma parábola encontram-se no máximo duas vezes, porque a substituição resulta numa equação do 2.º grau com no máximo duas raízes reais; o discriminante indica qual o caso aplicável.",
        "formula": {
          "notation": "discriminante > 0 → 2 raízes distintas → reta interseta a curva duas vezes\ndiscriminante = 0 → 1 raiz repetida → tangente, um ponto\ndiscriminante < 0 → sem raízes reais → sem intersecção real\nequação do 2.º grau tem no máximo 2 raízes reais → reta encontra a parábola no máximo duas vezes",
          "meaning": "O número de raízes reais da equação do 2.º grau resultante da substituição é igual ao número de pontos de intersecção reais. Uma raiz repetida conta como um ponto, e não dois.",
          "example": "O exemplo da tangente x² − 6x + 9 = 0 tem uma raiz repetida x = 3 e apenas um ponto (3, 3). Num modelo, uma raiz fora da situação real é rejeitada com uma justificação, e não esquecida."
        },
        "quickGo": {
          "prompt": "A reta y = 5 interseta y = x² + 1 em dois pontos. Quantas raízes reais tem a equação do 2.º grau resultante da substituição?",
          "choices": [
            {
              "text": "Duas raízes reais distintas.",
              "correct": true,
              "why": "5 = x² + 1 resulta em x² − 4 = 0, logo x = 2 ou x = −2: duas raízes reais distintas e dois pontos."
            },
            {
              "text": "Uma raiz real repetida.",
              "correct": false,
              "why": "x² − 4 = 0 tem duas raízes diferentes, 2 e −2, e não uma raiz repetida. Uma raiz repetida corresponderia a uma reta tangente."
            },
            {
              "text": "Sem raízes reais.",
              "correct": false,
              "why": "x² − 4 = 0 resolve-se para x = 2 ou x = −2, logo existem duas raízes reais."
            },
            {
              "text": "Três raízes reais.",
              "correct": false,
              "why": "A equação substituída x² − 4 = 0 é do 2.º grau, pelo que tem no máximo duas raízes reais."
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
      "body": "x e y são coordenadas (sem unidade). As equações dizem que a reta e a curva se encontram em x = 2 ou x = −1; ao quadrado significa vezes ele mesmo.",
      "notation": "y = x + 3 e y = x² + 1  →  x + 3 = x² + 1  →  x² − x − 2 = 0  →  (x − 2)(x + 1) = 0  →  x = 2 ou x = −1",
      "caption": "A reta é y = x + 3 e a curva é y = x² + 1. Juntas, elas dão x² − x − 2 = 0. Os pontos são (2, 5) e (−1, 2), e cada par satisfaz ambas as equações."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "a, b e c são coeficientes (sem unidade); o discriminante é b² − 4ac, onde b² é b ao quadrado, ou b vezes ele mesmo. A regra dá dois pontos, um ponto tangente ou nenhum.",
      "notation": "b² − 4ac > 0: dois pontos   ·   b² − 4ac = 0: um ponto tangente   ·   b² − 4ac < 0: nenhum ponto real",
      "caption": "Para y = x + 3 e y = x² + 1, a quadrática rearranjada tem discriminante 9. Um valor positivo dá dois pontos. Zero dá um ponto tangente, e um valor negativo não dá nenhum ponto real."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x é a coordenada desconhecida, sem unidade. As equações dizem que y = x e y = x² se encontram onde x² − x = 0, logo x = 0 ou x = 1; ao quadrado significa vezes ele mesmo.",
      "notation": "x = x²  →  x² − x = 0  →  x(x − 1) = 0  →  x = 0 ou x = 1  →  (0, 0) e (1, 1)",
      "caption": "Para y = x e y = x², a substituição dá x² − x = 0. A fatoração dá x(x − 1) = 0, logo x = 0 ou x = 1. Os pontos são (0, 0) e (1, 1), e dividir por x exclui a origem."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "x é a coordenada desconhecida, sem unidade. O diagrama mostra que substituir uma reta em uma equação quadrática resulta em uma equação quadrática em x com no máximo duas raízes reais, portanto uma reta e uma parábola se encontram no máximo duas vezes.",
      "notation": "reta em quadrática  →  quadrática em x  →  no máximo duas raízes reais  →  no máximo dois pontos de intersecção",
      "caption": "Uma reta em uma quadrática dá uma quadrática em x. Ela tem no máximo duas raízes reais. Portanto, uma reta e uma parábola não podem se cruzar três vezes. A equação explica o limite, e a figura apenas o ilustra."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Resolva y = x + 3 e y = x² + 1.",
      "steps": [
        {
          "move": "Substitua x + 3 por y na curva: x + 3 = x² + 1.",
          "why": "Ambas as expressões são iguais a y, logo são iguais entre si. Isso remove y e deixa uma incógnita."
        },
        {
          "move": "Passe todos os termos para um lado: x² − x − 2 = 0.",
          "why": "Uma equação quadrática deve ser igual a zero antes de você fatorar. Subtraia x e 3 de ambos os lados."
        },
        {
          "move": "Fatore: (x − 2)(x + 1) = 0, logo x = 2 ou x = −1.",
          "why": "Um produto é zero apenas quando um dos fatores é zero. Cada fator fornece um x possível."
        },
        {
          "move": "Substitua cada x na reta. x = 2 dá y = 5. x = −1 dá y = 2.",
          "why": "Uma intersecção é um ponto, não apenas um valor de x. A reta fornece o y correspondente com menos trabalho."
        },
        {
          "move": "Verifique ambos os pontos em ambas as equações: (2, 5) e (−1, 2) satisfazem ambas.",
          "why": "A verificação detecta um erro de associação ou de sinal. Ambas as equações devem ser válidas para cada ponto."
        }
      ],
      "answer": "(2, 5) e (−1, 2)"
    },
    {
      "id": "w2",
      "prompt": "Resolva y = 2x − 3 e y = x² − 4x + 6. Explique por que há apenas uma intersecção.",
      "steps": [
        {
          "move": "Substitua 2x − 3 por y: 2x − 3 = x² − 4x + 6.",
          "why": "A reta já está na forma y = ... Ela pode substituir y na curva diretamente."
        },
        {
          "move": "Rearranje: x² − 6x + 9 = 0.",
          "why": "Subtraia 2x e some 3 em ambos os lados. Em seguida, combine os termos semelhantes."
        },
        {
          "move": "Fatore: (x − 3)² = 0, logo x = 3 é uma raiz dupla.",
          "why": "Uma raiz dupla conta um valor de x duas vezes. Ela não gera dois pontos diferentes."
        },
        {
          "move": "A reta resulta em y = 2(3) − 3 = 3, portanto o único ponto é (3, 3).",
          "why": "O discriminante é zero, logo a reta tangencia a curva. A verificação é 3 = 2(3) − 3 e 3 = 3² − 4(3) + 6."
        }
      ],
      "answer": "(3, 3), um ponto de tangência com uma raiz dupla"
    },
    {
      "id": "w3",
      "prompt": "Resolva y = x + 1 e y = x² + 2. O que o resultado diz sobre os gráficos?",
      "steps": [
        {
          "move": "Substitua: x + 1 = x² + 2.",
          "why": "A expressão linear substitui y na curva. Resta apenas uma incógnita."
        },
        {
          "move": "Rearranje: x² − x + 1 = 0.",
          "why": "Subtraia x e 1 de ambos os lados para que a quadrática seja igual a zero."
        },
        {
          "move": "Encontre o discriminante: (−1)² − 4(1)(1) = 1 − 4 = −3.",
          "why": "Um discriminante negativo significa que não há raízes reais. Não existe x real para associar a um y."
        },
        {
          "move": "Não há intersecção real: o discriminante é −3, logo os gráficos nunca se encontram.",
          "why": "A ausência de raiz real é uma resposta geométrica. Não indica falha ao concluir o cálculo."
        }
      ],
      "answer": "Nenhuma intersecção real; o discriminante é −3"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Os valores de x são a resposta final, e os valores de y são opcionais.",
      "whyItFails": "Uma intersecção é um ponto, e um ponto tem duas coordenadas. Apenas x = 2 e x = −1 descrevem retas verticais. Eles não são as intersecções de y = x + 3 e y = x² + 1. Os pontos são (2, 5) e (−1, 2).",
      "correction": "Após encontrar cada x, substitua-o na reta para obter seu y. Escreva o par junto. Em seguida, verifique o par em ambas as equações.",
      "contrast": {
        "wrong": "x = 2 ou x = −1",
        "right": "(2, 5) e (−1, 2)"
      }
    },
    {
      "id": "m2",
      "belief": "Uma equação quadrática sempre tem duas intersecções com uma reta.",
      "whyItFails": "Uma quadrática pode ter duas raízes, uma raiz dupla ou nenhuma. Veja y = 2x − 3 e y = x² − 4x + 6. Elas dão (x − 3)² = 0, portanto há um único ponto de tangência. Veja y = x + 1 e y = x² + 2. Elas dão um discriminante negativo, portanto não há nenhum ponto real. Dois é o limite máximo, não uma garantia.",
      "correction": "Use o discriminante ou o gráfico para contar as intersecções. Um valor positivo dá duas, zero dá uma, e negativo não dá nenhuma.",
      "contrast": {
        "wrong": "todo par de reta e quadrática possui duas soluções",
        "right": "duas, um ponto de tangência ou nenhuma, de acordo com o discriminante"
      }
    },
    {
      "id": "m3",
      "belief": "Dividir ambos os lados por x é uma simplificação inofensiva.",
      "whyItFails": "Para y = x e y = x², a substituição resulta em x = x². Dividir por x assume que x não é zero. No entanto, x = 0 produz a intersecção (0, 0). A divisão elimina essa raiz e deixa apenas (1, 1).",
      "correction": "Passe todos os termos para um lado e fatore: x² − x = x(x − 1) = 0. Então x = 0 ou x = 1. Nunca divida por uma variável que possa ser zero.",
      "contrast": {
        "wrong": "x = x², dividindo por x, logo x = 1",
        "right": "x² − x = x(x − 1) = 0, logo x = 0 ou x = 1"
      }
    },
    {
      "id": "m4",
      "belief": "Os dois valores de x podem ser associados aos dois valores de y em qualquer ordem.",
      "whyItFails": "Cada y pertence a um x específico através da reta. Para y = x + 3, x = 2 dá y = 5 e x = −1 dá y = 2. Portanto, o ponto (2, 2) não pertence a nenhum dos gráficos. Os valores de y não são intercambiáveis.",
      "correction": "Substitua cada x separadamente. Trace a seta daquele x para o seu y correspondente. Em seguida, verifique cada par final em ambas as equações.",
      "contrast": {
        "wrong": "x = 2 ou −1. Logo os pontos são (2, 2) e (−1, 5)",
        "right": "(2, 5) e (−1, 2), com cada y gerado pelo seu próprio x"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Resolva y = x + 2 e y = x².",
      "hint": "Substitua x + 2 por y. Rearranje para x² − x − 2 = 0, fatore e use a reta para encontrar cada y.",
      "answer": "(2, 4) e (−1, 1)",
      "feedback": {
        "correct": "x + 2 = x² resulta em x² − x − 2 = 0. Os fatores são (x − 2)(x + 1), logo x = 2 ou x = −1. A reta fornece y = 4 e y = 1. Ambos os pontos satisfazem y = x².",
        "incorrect": "Passe todos os termos para um lado: x² − x − 2 = 0. Os fatores são (x − 2)(x + 1). Em seguida, substitua cada x na reta para encontrar seu y."
      }
    },
    {
      "id": "p2",
      "prompt": "Resolva y = 2x e y = x² + 1. Quantas intersecções existem?",
      "hint": "Substitua 2x por y. Rearranje para x² − 2x + 1 = 0 e identifique o trinômio quadrado perfeito.",
      "answer": "Uma intersecção em (1, 2), pois (x − 1)² = 0 possui uma raiz dupla.",
      "feedback": {
        "correct": "2x = x² + 1 resulta em x² − 2x + 1 = 0. Isso equivale a (x − 1)², logo x = 1 e y = 2. O discriminante é zero, logo a reta toca a curva em um único ponto.",
        "incorrect": "A equação quadrática é x² − 2x + 1 = 0, que é igual a (x − 1)². Uma raiz dupla gera um ponto, e não dois: (1, 2)."
      }
    },
    {
      "id": "p3",
      "prompt": "Resolva y = x + 4 e y = x² + 2.",
      "hint": "Substitua x + 4 por y. Rearranje e fatore a equação quadrática obtida.",
      "answer": "(2, 6) e (−1, 3)",
      "feedback": {
        "correct": "x + 4 = x² + 2 resulta em x² − x − 2 = 0, logo x = 2 ou x = −1. A reta fornece y = 6 e y = 3. Ambos os pares satisfazem a curva.",
        "incorrect": "Colete os termos em um lado: x² − x − 2 = 0. Os fatores são (x − 2)(x + 1). Substitua cada x em y = x + 4 para obter seu y."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Resolva y = x + 6 e y = x².",
      "modelAnswer": "(3, 9) e (−2, 4)",
      "marking": [
        "Substitui x + 6 por y e reorganiza para x² − x − 6 = 0.",
        "Fatorar para (x − 3)(x + 2) = 0 e obtém x = 3 ou x = −2.",
        "Usa a reta para obter y = 9 e y = 4, e verifica ambos os pontos na curva."
      ],
      "check": {
        "accepted": [
          "(3, 9) e (−2, 4)",
          "(3,9),(-2,4)",
          "x = 3, y = 9; x = −2, y = 4",
          "(3, 9) and (−2, 4)"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Um aluno resolve y = 2x − 1 e y = x² − 2x + 3 e obtém (x − 2)² = 0. Explique o que isso indica sobre os gráficos. Diga qual é o ponto de intersecção. Explique por que “apenas uma raiz” não significa que uma resposta foi perdida.",
      "modelAnswer": "A equação (x − 2)² = 0 tem uma raiz dupla em x = 2, logo o seu discriminante é zero e a reta é tangente à parábola. A reta resulta em y = 2(2) − 1 = 3, então a única intersecção é (2, 3). A equação do 2.º grau tem duas raízes iguais, x = 2 e x = 2, que descrevem o mesmo ponto; não existe um segundo ponto distinto, logo nada foi perdido. Um discriminante positivo daria dois valores de x distintos e dois pontos, enquanto um discriminante negativo não daria nenhum ponto real.",
      "marking": [
        "Interpreta a raiz dupla como um caso de tangente ou de discriminante zero.",
        "Obtém o ponto (2, 3) substituindo x = 2 na reta.",
        "Explica que as duas raízes iguais coincidem, por isso um ponto é a resposta completa.",
        "Contrasta isto com os casos de discriminante positivo e negativo."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Um aluno encontra x = 1 e x = 4 para y = x + 1 e y = x² − 4x + 5, depois escreve as soluções como (1, 1) e (4, 4). Corrija os pares e explique o erro.",
      "modelAnswer": "(1, 2) e (4, 5). Os valores de y devem vir da substituição de cada x na mesma reta: 1 + 1 = 2 e 4 + 1 = 5. O aluno usou cada x como o seu próprio y, o que não é a regra da reta.",
      "marking": [
        "Corrige ambos os pontos para (1, 2) e (4, 5).",
        "Explica que a coordenada y é obtida a partir da reta para aquele x, não copiada do x."
      ],
      "check": {
        "accepted": [
          "(1, 2) e (4, 5). Os valores de y devem ser obtidos substituindo cada x na mesma reta: 1 + 1 = 2 e 4 + 1 = 5. O aluno usou cada x como o seu próprio y, o que não segue a regra da reta.",
          "(1, 2) e (4, 5)",
          "(1,2),(4,5)",
          "x = 1, y = 2; x = 4, y = 5",
          "(1, 2) and (4, 5). The y-values must come from substituting each x into the same line: 1 + 1 = 2 and 4 + 1 = 5. The learner used each x as its own y, which is not the line's rule.",
          "(1, 2) and (4, 5)"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "A receita de uma pequena oficina pela venda de n artigos é R = 12n − n² libras, e o seu custo é C = 2n + 9 libras. Encontre os valores de equilíbrio de n resolvendo R = C. Explique o que significam as duas soluções. Indique onde a oficina tem lucro.",
      "whyItTransfers": "O aluno deve reconhecer que o equilíbrio significa que as duas expressões são iguais, substituir uma na outra, resolver uma equação do 2.º grau no contexto e, em seguida, interpretar ambas as raízes em vez de aceitá-las automaticamente. O intervalo de lucro exige ler o sinal da equação do 2.º grau entre as suas raízes, o que é uma questão diferente de encontrar as raízes. O contexto também torna significativo o caso de duas intersecções: um ponto de equilíbrio seria uma tangente, e nenhum ponto real significaria que a oficina nunca cobre os seus custos.",
      "answer": "Iguale 12n − n² = 2n + 9. Reorganizando obtém-se n² − 10n + 9 = 0, logo (n − 1)(n − 9) = 0 e n = 1 ou n = 9. Em n = 1, R = 11 e C = 11; em n = 9, R = 27 e C = 27. A oficina atinge o equilíbrio com 1 artigo e com 9 artigos. Entre eles, para 1 < n < 9, a receita é maior que o custo, logo obtém lucro; fora desse intervalo, tem prejuízo. Ambas as raízes são admissíveis porque um número inteiro de artigos pode ser 1 ou 9.",
      "marking": [
        "Iguala as expressões de receita e custo e reorganiza para n² − 10n + 9 = 0.",
        "Fatora ou resolve a equação do 2.º grau para obter n = 1 e n = 9.",
        "Verifica ambos os valores de equilíbrio em R e C.",
        "Explica que o lucro ocorre entre as raízes, não nelas, e indica 1 < n < 9."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Resolva y = x e y = x².",
      "answer": "x = x² resulta em x² − x = x(x − 1) = 0, logo x = 0 ou x = 1. Os pontos são (0, 0) e (1, 1). Dividir por x teria feito perder a origem.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Sem resolver, quantas intersecções reais existem entre y = x + 5 e y = x² + 1? Explique usando o discriminante.",
      "answer": "A substituição resulta em x² − x − 4 = 0. O seu discriminante é 1 + 16 = 17, que é positivo, logo existem duas intersecções reais distintas.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Explique por que uma reta e uma parábola não podem ter três pontos de intersecção.",
      "answer": "Substituir a reta na equação do 2.º grau produz uma equação do 2.º grau com uma incógnita. Uma equação do 2.º grau tem no máximo duas raízes reais, e cada intersecção fornece uma dessas raízes, portanto pode haver no máximo dois pontos de intersecção.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Consegue substituir uma reta numa equação do 2.º grau e reorganizar para uma equação do 2.º grau em x?",
    "Consegue encontrar ambas as raízes da equação do 2.º grau resultante sem perder nenhuma?",
    "Consegue transformar cada valor de x no seu par de coordenadas usando a reta?",
    "Consegue verificar cada ponto de intersecção em ambas as equações originais?",
    "Consegue usar o discriminante para decidir se existem duas, uma ou nenhuma intersecção?",
    "Consegue interpretar intersecções e raízes rejeitadas no contexto de um gráfico ou modelo?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Cada equação é lida como uma frase separada, a substituição é anunciada como “substituir y por x mais três”, e cada intersecção é lida como um par de coordenadas com os seus dois valores nomeados."
    },
    {
      "need": "dyslexia",
      "alternative": "A reorganização é disposta com uma operação por linha, com a operação nomeada entre as linhas, para que a recolha de termos e a fatoração não fiquem escondidas dentro de um bloco denso de símbolos."
    },
    {
      "need": "colour-vision",
      "alternative": "A reta e a curva no gráfico são distinguidas pelas suas equações e etiquetas, bem como pela cor, e o número de intersecções é indicado em texto ao lado do desenho."
    },
    {
      "need": "motor",
      "alternative": "Todas as respostas são digitadas. Não é necessário arrastar uma linha, clicar numa intersecção ou manipular um gráfico."
    },
    {
      "need": "cognitive",
      "alternative": "Os três casos são apresentados como uma estrutura repetida: substituir, reorganizar, discriminar, resolver, formar pares, verificar. Os mesmos seis passos são usados em cada exemplo resolvido."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All teaching prose, examples, practice, assessment and the workshop break-even transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for simultaneous equations with one linear and one quadratic equation.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Equipa de currículo OpenMind",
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

export const PORTUGUESE_TITLE = "Sistemas com equações do 2.º grau";
