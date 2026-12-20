import type { FrameFigure } from "./lesson-frame-figures";

/** Portuguese frame drawings for the 24 Portuguese lessons. Labels and
 *  screen-reader descriptions are machine translations; geometry, weights and
 *  numbers match the English frame exactly. Labels stay short so they fit
 *  inside a 320 px frame. No native Portuguese teacher has checked them. */
export const PORTUGUESE_FRAME_FIGURES: Record<string, FrameFigure> = {
  "percentages": {
    "spec": {
      "kind": "price-cards",
      "cards": [
        {
          "price": "£40",
          "reduced": "£34"
        },
        {
          "price": "£400",
          "reduced": "£340"
        }
      ]
    },
    "description": "Dois preços lado a lado. £ 40 tornam-se £ 34 e £ 400 tornam-se £ 340. O corte é a mesma parcela de cada preço. Os preços iniciais não são os mesmos."
  },
  "algebra-expressions": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "3x",
        "4"
      ],
      "weights": [
        3,
        1
      ],
      "total": "3x + 4"
    },
    "description": "Uma barra cortada em duas partes, 3x e 4. A barra inteira é 3x + 4, então o 4 faz parte do comprimento e não pode ser descartado."
  },
  "sound-acoustics": {
    "spec": {
      "kind": "frame-wave",
      "traces": [
        {
          "label": "tom baixo",
          "cycles": 2
        },
        {
          "label": "tom alto",
          "cycles": 6
        }
      ]
    },
    "description": "Dois traços da mesma largura. A de cima cabe duas ondas, a de baixo cabe seis. Mais ondas no mesmo espaço representam uma frequência mais alta e um tom mais alto."
  },
  "gravity-fields": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 raio",
          "value": "9.8 N",
          "weight": 1
        },
        {
          "label": "2 raios",
          "value": "2.5 N",
          "weight": 0.25
        }
      ]
    },
    "description": "O peso de um quilograma a duas distâncias do centro da Terra. Em 1 raio são 9,8 newtons. Em 2 raios é cerca de 2,5 newtons, um quarto disso. As barras mostram os dois pesos em escala."
  },
  "astrophysics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 unidade",
          "value": "100×",
          "weight": 1
        },
        {
          "label": "10 peças",
          "value": "1×",
          "weight": 0.01
        }
      ]
    },
    "description": "Uma estrela com 1 pc é 100 vezes mais brilhante que a mesma estrela com 10 pc. A distância mais próxima dá 100× o brilho; em 10 pc o brilho é 1×, porque o brilho cai com o quadrado da distância."
  },
  "momentum": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "antes",
          "value": "6 kg m/s",
          "weight": 1
        },
        {
          "label": "depois",
          "value": "6 kg m/s",
          "weight": 1
        }
      ]
    },
    "description": "Momentum antes e depois de uma colisão. Ambas as barras mostram 6 kg m/s, portanto têm o mesmo comprimento: num sistema fechado o momento total não muda."
  },
  "photosynthesis": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "luz fraca",
          "value": "lento",
          "weight": 0.3
        },
        {
          "label": "mais brilhante",
          "value": "mais rápido",
          "weight": 0.7
        },
        {
          "label": "muito brilhante",
          "value": "nenhuma mudança",
          "weight": 0.7
        }
      ]
    },
    "description": "A taxa de fotossíntese à medida que a luz fica mais brilhante. Ele aumenta inicialmente, depois para de aumentar: outra coisa, como o dióxido de carbono ou a temperatura, é agora o fator limitante."
  },
  "enzymes": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "10 °C",
          "value": "lento",
          "weight": 0.25
        },
        {
          "label": "37 °C",
          "value": "mais rápido",
          "weight": 1
        },
        {
          "label": "80 °C",
          "value": "nenhum",
          "weight": 0.02
        }
      ]
    },
    "description": "A taxa de uma reação enzimática a 10 °C, 37 °C e 80 °C. É lento quando frio, mais rápido a 37 °C próximo à temperatura corporal e nenhum a 80 °C porque o sítio ativo é desnaturado pelo calor."
  },
  "diffusion": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "caminho curto",
          "value": "rápido",
          "weight": 1
        },
        {
          "label": "longo caminho",
          "value": "lento",
          "weight": 0.2
        }
      ]
    },
    "description": "A mesma substância se difundindo por uma distância curta e longa. Quanto menor a distância, mais rápido será o movimento da rede."
  },
  "respiration": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "com oxigênio",
          "value": "30 ATP",
          "weight": 1
        },
        {
          "label": "sem oxigênio",
          "value": "2 ATP",
          "weight": 0.07
        }
      ]
    },
    "description": "Energia capturada de uma molécula de glicose. A respiração aeróbica produz cerca de 30 ATP. Sem oxigênio, produz 2 ATP, porque a degradação para precocemente. As barras mostram ambos os valores em escala."
  },
  "circle-geometry-adv": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "no centro",
          "value": "80°",
          "weight": 1
        },
        {
          "label": "na borda",
          "value": "40°",
          "weight": 0.5
        }
      ]
    },
    "description": "Dois ângulos no mesmo arco. O ângulo no centro é de 80 graus. O ângulo na borda é de 40 graus, exatamente a metade."
  },
  "proportional-graphs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "4 canetas",
          "value": "£6",
          "weight": 0.5
        },
        {
          "label": "8 canetas",
          "value": "£12",
          "weight": 1
        }
      ]
    },
    "description": "O dobro de canetas custa o dobro. 4 canetas custam £ 6 e 8 canetas custam £ 12. A taxa permanece a mesma, que é o que significa proporção direta."
  },
  "mixture-problems": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "ácido",
          "value": "2 partes",
          "weight": 0.4
        },
        {
          "label": "água",
          "value": "3 partes",
          "weight": 0.6
        }
      ]
    },
    "description": "Uma mistura de 2 partes de ácido e 3 partes de água. O todo tem 5 partes, então o ácido tem dois quintos e a água tem três quintos. As barras mostram as 2 partes e as 3 partes em escala."
  },
  "circle-area-arc": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 90,
      "angleLabel": "90°",
      "noteLabel": "quarto do círculo"
    },
    "description": "Um círculo com um quarto marcado. Uma fatia de 90 graus é um quarto de 360, então seu arco é um quarto da circunferência e sua área é um quarto da área do círculo."
  },
  "equations-stoich": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "H₂",
          "value": "2 mol",
          "weight": 0.66
        },
        {
          "label": "O₂",
          "value": "1 mol",
          "weight": 0.33
        },
        {
          "label": "H₂O",
          "value": "2 mol",
          "weight": 0.66
        }
      ]
    },
    "description": "A proporção em 2H₂ + O₂ dá 2H₂O. 2 mol de hidrogênio precisam de 1 mol de oxigênio e produzem 2 mol de água. Os coeficientes são a proporção dos valores."
  },
  "algorithms-sort": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "8 itens",
          "value": "28 compara",
          "weight": 0.23
        },
        {
          "label": "16 itens",
          "value": "120 compara",
          "weight": 1
        }
      ]
    },
    "description": "Comparações que um tipo de bolha faz à medida que a lista cresce. 8 itens levam 28 comparações. 16 itens levam 120. Dobrar a lista aproximadamente quadruplica o trabalho."
  },
  "statistics-data": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "mediana",
          "value": "12",
          "weight": 0.57
        },
        {
          "label": "significar",
          "value": "21",
          "weight": 1
        }
      ]
    },
    "description": "Um conjunto de leituras com um único valor discrepante alto. A mediana fica em 12, no meio do grupo. A média sobe para 21, puxada pelo outlier."
  },
  "magnetism": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "2 A",
          "value": "F",
          "weight": 0.5
        },
        {
          "label": "4 A",
          "value": "2F",
          "weight": 1
        }
      ]
    },
    "description": "A força sobre um fio num campo magnético duplica quando a corrente duplica. 2 A dá força F e 4 A dá 2F, porque a força é proporcional à corrente."
  },
  "thermal-physics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "alumínio",
          "value": "900",
          "weight": 0.22
        },
        {
          "label": "água",
          "value": "4200",
          "weight": 1
        }
      ]
    },
    "description": "Capacidade de calor específico em joules por quilograma por grau. O alumínio leva 900 joules para aquecer um quilograma em um grau. A água leva 4.200, então a água aquece lentamente."
  },
  "pressure-fluids": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 m de profundidade",
          "value": "10 kPa",
          "weight": 0.33
        },
        {
          "label": "3 m de profundidade",
          "value": "30 kPa",
          "weight": 1
        }
      ]
    },
    "description": "A pressão na água aumenta com a profundidade. A um metro a água adiciona cerca de 10 quilopascais. A três metros soma cerca de 30, porque há três vezes mais água acima."
  },
  "work-power": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "20 N",
          "value": "60 J",
          "weight": 0.5
        },
        {
          "label": "40 N",
          "value": "120 J",
          "weight": 1
        }
      ]
    },
    "description": "O mesmo empurrão de mais de 3 metros. Uma força de 20 N realiza 60 J de trabalho. 40 N na mesma distância realizam o dobro do trabalho, 120 J. As barras mostram os dois valores de trabalho em escala."
  },
  "light-optics": {
    "spec": {
      "kind": "optics-ray",
      "incidentDegrees": 30,
      "refractedDegrees": 22,
      "topLabel": "ar",
      "bottomLabel": "água"
    },
    "description": "Um raio no ar encontra a superfície da água a 30 graus da normal. Ela se curva em direção ao normal na água, cerca de 22 graus, porque a luz viaja mais lentamente na água do que no ar."
  },
  "newton-laws": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "2kg",
          "value": "4 N",
          "weight": 0.5
        },
        {
          "label": "4kg",
          "value": "8 N",
          "weight": 1
        }
      ]
    },
    "description": "A mesma aceleração, 2 m/s², para duas massas. 2 kg precisam de 4 N. 4 kg precisam de 8 N, porque a força é proporcional à massa. As barras mostram as forças de 2 kg e 4 kg na escala."
  },
  "energy-conservation": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "no topo",
          "value": "490 J",
          "weight": 1
        },
        {
          "label": "no chão",
          "value": "490 J",
          "weight": 1
        }
      ]
    },
    "description": "Uma caixa de dez quilogramas mantida a cinco metros de altura tem cerca de 490 joules de energia potencial gravitacional. Sem resistência do ar, isso se torna 490 joules de energia cinética pouco antes de pousar."
  },
  "waves-basics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 Hz",
          "value": "6 m",
          "weight": 1
        },
        {
          "label": "2 Hz",
          "value": "3 m",
          "weight": 0.5
        }
      ]
    },
    "description": "Ondas no mesmo meio mantêm a mesma velocidade. A 6 m/s, uma onda de 1 Hz tem comprimento de onda de 6 m. Uma onda de 2 Hz tem comprimento de onda de 3 m. Cada frequência é mostrada em relação ao seu comprimento de onda."
  },
  "atoms-nucleus": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "prótons",
          "value": "6",
          "weight": 0.75
        },
        {
          "label": "nêutrons",
          "value": "8",
          "weight": 1
        }
      ]
    },
    "description": "Um núcleo de carbono-14. 6 prótons dão o elemento carbono. 8 nêutrons adicionam massa, então o número de massa é 14. Os comprimentos das barras mostram os 6 prótons e 8 nêutrons no mesmo núcleo."
  },
  "em-induction": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "primário",
          "value": "12 V",
          "weight": 0.5
        },
        {
          "label": "secundário",
          "value": "24 V",
          "weight": 1
        }
      ]
    },
    "description": "Um transformador ideal com o dobro de voltas na bobina secundária. 12 V no primário fornecem 24 V no secundário. Num transformador ideal a tensão segue a relação de espiras. As barras mostram as duas tensões em escala."
  },
  "cybersecurity": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "4 dígitos",
          "value": "10 000",
          "weight": 0.01
        },
        {
          "label": "6 dígitos",
          "value": "1 000 000",
          "weight": 1
        }
      ]
    },
    "description": "O número de PINs de 4 e 6 dígitos que um ataque de força bruta poderia tentar. 4 dígitos fornecem 10.000 combinações. 6 dígitos dão 1.000.000, o que é cem vezes mais, então as barras diferem enormemente em comprimento."
  },
  "what-is-code": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "2",
        "3"
      ],
      "weights": [
        0.4,
        0.6
      ],
      "total": "5"
    },
    "description": "Um programa pega duas entradas, 2 e 3, soma-as e retorna 5. A barra mostra o 2 e o 3 unidos, e o 5 acima é a saída."
  },
  "recursion": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "n = 3",
          "value": "3 chamadas",
          "weight": 0.6
        },
        {
          "label": "n = 5",
          "value": "5 chamadas",
          "weight": 1
        }
      ]
    },
    "description": "Um fatorial recursivo chama a si mesmo uma vez para cada degrau até o caso base. Para n = 3 faz três chamadas. Para n = 5 são cinco. Cada chamada espera na pilha de chamadas até que o caso base retorne."
  },
  "databases-sql": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "todas as linhas",
          "value": "100",
          "weight": 1
        },
        {
          "label": "combinado",
          "value": "12",
          "weight": 0.12
        }
      ]
    },
    "description": "Uma consulta SELECT em uma tabela de 100 registros. A cláusula WHERE mantém apenas as 12 linhas que correspondem ao seu teste. A consulta retorna essas 12 linhas, não a tabela inteira. As barras mostram 100 linhas e 12 correspondentes."
  },
  "ai-basics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "treinamento",
          "value": "80",
          "weight": 0.8
        },
        {
          "label": "teste",
          "value": "20",
          "weight": 0.2
        }
      ]
    },
    "description": "Uma divisão comum de 100 exemplos rotulados. 80 vão para treinar o modelo. 20 são retidos para testá-lo em exemplos que nunca viram. As barras mostram o 80 e o 20 em escala."
  },
  "networks": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "cabeçalho",
        "dados"
      ],
      "weights": [
        0.4,
        0.6
      ],
      "total": "pacote"
    },
    "description": "Um pacote de dados enviado através de uma rede. O cabeçalho contém o endereço de origem, o endereço de destino e o número de sequência. Os dados são a parte da mensagem que está sendo transportada."
  },
  "loops": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 a 4",
          "value": "4 voltas",
          "weight": 0.5
        },
        {
          "label": "1 a 8",
          "value": "8 voltas",
          "weight": 1
        }
      ]
    },
    "description": "Um loop for executado de 1 a 4 faz 4 iterações. Correr de 1 a 8 dá 8 voltas. Cada volta é uma passagem pelo corpo do loop. As barras mostram as 4 e as 8 voltas à escala."
  },
  "web-stack": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "HTML",
        "CSS",
        "JS"
      ],
      "weights": [
        0.5,
        0.25,
        0.25
      ],
      "total": "página"
    },
    "description": "Uma página da web construída em três partes. HTML fornece a estrutura. CSS dá a aparência. JavaScript fornece o comportamento, para que a página possa responder ao usuário."
  },
  "functions-code": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "quadrado 3",
          "value": "9",
          "weight": 0.36
        },
        {
          "label": "quadrado 5",
          "value": "25",
          "weight": 1
        }
      ]
    },
    "description": "A mesma função quadrada chamada duas vezes. Uma chamada leva 3 e retorna 9. Outra leva 5 e retorna 25. A função grava as etapas uma vez e funciona para cada argumento."
  },
  "variables": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "3",
        "2"
      ],
      "weights": [
        0.6,
        0.4
      ],
      "total": "5"
    },
    "description": "Uma variável chamada pontuação começa em 3. A instrução pontuação = pontuação + 2 soma 2, então a variável agora contém 5. A barra une o valor antigo e o valor adicionado."
  },
  "place-value": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "centenas",
          "value": "400",
          "weight": 1
        },
        {
          "label": "dezenas",
          "value": "50",
          "weight": 0.125
        },
        {
          "label": "uns",
          "value": "2",
          "weight": 0.04
        }
      ]
    },
    "description": "O número 452 dividido por valor posicional, desenhado em escala. A coluna das centenas contém 400, a coluna das dezenas contém 50 e a coluna das unidades contém 2. Cada coluna é dez vezes o valor da coluna à sua direita, então as partes se unem para formar 452."
  },
  "multiplication": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "3 × 4",
          "value": "12",
          "weight": 0.6
        },
        {
          "label": "5 × 4",
          "value": "20",
          "weight": 1
        }
      ]
    },
    "description": "Duas matrizes que usam linhas de 4. 3 linhas de 4 perfazem 12. 5 linhas de 4 perfazem 20. Cada linha extra adiciona 4 ao produto."
  },
  "rounding": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "43",
          "value": "40",
          "weight": 0.8
        },
        {
          "label": "47",
          "value": "50",
          "weight": 1
        }
      ]
    },
    "description": "Arredondando dois números para a dezena mais próxima. O número 43 está a três de 40, então é arredondado para 40. O número 47 está a três de 50, então é arredondado para 50."
  },
  "subtraction": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "52 − 19",
          "value": "33",
          "weight": 0.6
        },
        {
          "label": "52 − 29",
          "value": "23",
          "weight": 0.42
        }
      ]
    },
    "description": "O mesmo começa com duas quantias diferentes retiradas. Tire 19 de 52 e a diferença será 33. Retire 29 de 52 e a diferença será 23. Tirar mais dez deixa dez a menos."
  },
  "division": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "12 ÷ 4",
          "value": "3",
          "weight": 0.75
        },
        {
          "label": "12 ÷ 3",
          "value": "4",
          "weight": 1
        }
      ]
    },
    "description": "Os mesmos 12 compartilharam dois caminhos. Compartilhar 12 em 4 grupos iguais dá 3 em cada. Dividir 12 em 3 grupos iguais dá 4 em cada. Um divisor maior gera uma parcela menor."
  },
  "addition": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "20 + 30",
          "value": "50",
          "weight": 0.83
        },
        {
          "label": "20 + 40",
          "value": "60",
          "weight": 1
        }
      ]
    },
    "description": "Manter um adendo fixo enquanto o outro cresce. 20 + 30 é 50. 20 + 40 é 60. Adicionar mais 10 a uma parcela adiciona 10 à soma."
  },
  "quadratic-graphs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "primeira raiz",
          "value": "1",
          "weight": 0.33
        },
        {
          "label": "segunda raiz",
          "value": "3",
          "weight": 1
        }
      ]
    },
    "description": "O gráfico de y = x ao quadrado menos 4x mais 3 cruza o eixo x em duas raízes. Uma raiz está em x = 1. A outra está em x = 3. A curva é simétrica em relação à reta x = 2, onde seu ponto mais baixo é (2, menos 1)."
  },
  "bearings": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 60,
      "angleLabel": "060°",
      "noteLabel": "sentido horário do norte"
    },
    "description": "Um rumo medido a partir da linha norte. Gire no sentido horário do norte em sessenta graus e você ficará de frente para o rumo 060. Um rumo é sempre escrito com três algarismos e está sempre abaixo de 360."
  },
  "loci-constructions": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "de A",
          "value": "5 centímetros",
          "weight": 1
        },
        {
          "label": "de B",
          "value": "5 centímetros",
          "weight": 1
        }
      ]
    },
    "description": "Um ponto na bissetriz perpendicular de dois pontos A e B. Está à mesma distância de cada um, 5 cm aqui. Cada ponto da bissetriz é equidistante de A e B. As barras mostram os 5 cm de cada ponto."
  },
  "iteration": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x1",
          "value": "3",
          "weight": 0.6
        },
        {
          "label": "x2",
          "value": "4",
          "weight": 0.8
        },
        {
          "label": "x3",
          "value": "4.5",
          "weight": 0.9
        }
      ]
    },
    "description": "Valores sucessivos de uma iteração, desenhados em escala contra um limite de cinco. Comece em x0 = 1 com x próximo = (x + 5) / 2. Os três primeiros valores são 3, 4 e 4,5. Eles se aproximam de 5 a cada vez."
  },
  "proof": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "4 + 5",
          "value": "9",
          "weight": 0.6
        },
        {
          "label": "7 + 8",
          "value": "15",
          "weight": 1
        }
      ]
    },
    "description": "Dois exemplos de uma afirmação: a soma de dois números inteiros consecutivos é sempre ímpar. 4 + 5 é 9. 7 + 8 é 15. A álgebra mostra isso para todos os casos: n + (n + 1) = 2n + 1, o que é ímpar."
  },
  "growth-decay": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "ano 0",
          "value": "2000",
          "weight": 1
        },
        {
          "label": "ano 4",
          "value": "1312",
          "weight": 0.656
        }
      ]
    },
    "description": "Uma população de 2.000 habitantes cai dez por cento a cada ano, desenhada em escala. Multiplique por 0,9 quatro vezes e você obterá cerca de 1312. As barras mostram o ano 0 em 2000 e o ano 4 em 1312."
  },
  "trig-rule": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "30°",
          "value": "12cm²",
          "weight": 0.5
        },
        {
          "label": "90°",
          "value": "24cm²",
          "weight": 1
        }
      ]
    },
    "description": "A área de um triângulo com lados 6 e 8 em torno de um determinado ângulo, usando metade de um seno C. A 30° a área é de 12 cm². A 90° são 24 cm², o dobro."
  },
  "binomial": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "termo x²",
          "value": "6",
          "weight": 0.5
        },
        {
          "label": "termo x",
          "value": "12",
          "weight": 1
        }
      ]
    },
    "description": "Expandir (x + 2) ao cubo dá x ao cubo mais 6 x ao quadrado mais 12 x mais 8. As barras comparam dois coeficientes, 6 e 12, desenhados em escala. Eles vêm da terceira linha do triângulo de Pascal, 1 3 3 1, vezes as potências de 2."
  },
  "proportion": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x = 2",
          "value": "5",
          "weight": 0.5
        },
        {
          "label": "x = 4",
          "value": "10",
          "weight": 1
        }
      ]
    },
    "description": "Proporção direta com constante de proporcionalidade 2.5. Quando x é 2, y é 5. Quando x é 4, y é 10. Duplicar x duplica y, então as barras são desenhadas em escala."
  },
  "bounds": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "área mínima",
          "value": "15.75",
          "weight": 0.636
        },
        {
          "label": "área máxima",
          "value": "24.75",
          "weight": 1
        }
      ]
    },
    "description": "A menor e maior área possível de um retângulo medindo 5 cm por 4 cm, arredondada para o centímetro mais próximo. Os limites inferiores são 4,5 vezes 3,5, o que equivale a 15,75 centímetros quadrados. Os limites superiores dão 5,5 vezes 4,5, que é 24,75."
  },
  "algebraic-fractions": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x = 6",
          "value": "2",
          "weight": 0.667
        },
        {
          "label": "x = 9",
          "value": "3",
          "weight": 1
        }
      ]
    },
    "description": "A fração algébrica x sobre x menos 2, dividida por 3 sobre x menos 2, simplifica para x sobre 3. Coloque x = 6 e o ​​valor é 2. Coloque x = 9 e o valor é 3. O valor x = 2 é excluído, porque tornaria o denominador zero."
  },
  "ratio": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "3 partes",
          "value": "£30",
          "weight": 0.6
        },
        {
          "label": "5 partes",
          "value": "£50",
          "weight": 1
        }
      ]
    },
    "description": "Oitenta libras divididas na proporção de 3 para 5. Há 8 partes no total, então cada parte custa £ 10. 3 peças rendem £ 30 e 5 peças custam £ 50. As barras mostram as duas ações em escala."
  },
  "matrices-intro": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "matriz A",
          "value": "6",
          "weight": 0.75
        },
        {
          "label": "matriz B",
          "value": "8",
          "weight": 1
        }
      ]
    },
    "description": "Os determinantes de duas matrizes dois por dois. A matriz A contém as linhas 2, 1 e 0, 3, então seu determinante é 2 vezes 3 menos 1 vezes 0, que é 6. A matriz B mantém a linha superior 2, 1 e tem a linha inferior 0, 4, então seu determinante é 2 vezes 4 menos 0, que é 8. As barras comparam os dois valores em escala."
  },
  "calculus-diff": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x = 2",
          "value": "4",
          "weight": 0.5
        },
        {
          "label": "x = 4",
          "value": "8",
          "weight": 1
        }
      ]
    },
    "description": "O gradiente de y = x ao quadrado em dois pontos. A derivada é 2x. Em x = 2 o gradiente é 4. Em x = 4 o gradiente é 8. As barras mostram os dois gradientes em escala."
  },
  "logs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "registro₂ 8",
          "value": "3",
          "weight": 0.75
        },
        {
          "label": "registro₂ 16",
          "value": "4",
          "weight": 1
        }
      ]
    },
    "description": "Um logaritmo pergunta qual potência da base dá ao número. Base dois: dois ao cubo é 8, então log de base dois de 8 é 3. Dois elevado a quatro é 16, então log de base dois de 16 é 4."
  },
  "financial-maths": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "simples",
          "value": "£900",
          "weight": 0.8215
        },
        {
          "label": "composto",
          "value": "£1095.56",
          "weight": 1
        }
      ]
    },
    "description": "Quinhentas libras a quatro por cento durante vinte anos. Os juros simples acrescentam vinte libras a cada ano, totalizando 900 libras. Os juros compostos multiplicam-se por 1,04 a cada ano, resultando em 1.095,56 libras após vinte anos."
  },
  "calculus-int": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "exato",
          "value": "2.67",
          "weight": 0.89
        },
        {
          "label": "trapézio",
          "value": "3",
          "weight": 1
        }
      ]
    },
    "description": "A área sob y = x ao quadrado de 0 a 2. A integral exata é 8 dividido por 3, cerca de 2,67. A regra do trapézio com duas tiras de largura 1 dá 0,5 para a primeira tira e 2,5 para a segunda, num total de 3, o que superestima a curva."
  },
  "logic-maths": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "OU verdadeiro",
          "value": "3",
          "weight": 0.75
        },
        {
          "label": "NÃO P verdadeiro",
          "value": "2",
          "weight": 0.5
        }
      ]
    },
    "description": "Uma tabela verdade para duas entradas possui 4 linhas. P OR Q é verdadeiro em 3 deles, em cada linha onde pelo menos uma entrada é verdadeira. NOT P é verdadeiro em 2 deles, as linhas onde P é falso. As barras mostram 3 e 2 de 4 em escala."
  },
  "fractions": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "3/4",
          "value": "9/12",
          "weight": 0.75
        },
        {
          "label": "2/3",
          "value": "8/12",
          "weight": 0.6666666666666666
        }
      ]
    },
    "description": "Comparando 3/4 com 2/3 em duodécimos. 3/4 é 9/12. 2/3 é 8/12. 9/12 é maior que 8/12, então 3/4 é a fração maior."
  },
  "kinematics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "t = 3 s",
          "value": "6 m/s",
          "weight": 0.6
        },
        {
          "label": "t = 5 s",
          "value": "10 m/s",
          "weight": 1
        }
      ]
    },
    "description": "Um carro parte do repouso e acelera a 2 metros por segundo ao quadrado. A velocidade segue v = u + no. Após 3 segundos a velocidade é de 6 metros por segundo. Após 5 segundos são 10 metros por segundo."
  },
  "number-bases": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1011",
          "value": "11",
          "weight": 0.7333333333333333
        },
        {
          "label": "1111",
          "value": "15",
          "weight": 1
        }
      ]
    },
    "description": "Dois números binários convertidos em denário. Cada coluna é uma potência de dois, duplicando da direita para a esquerda. 1011 é 8 mais 0 mais 2 mais 1, que é 11. 1111 é 8 mais 4 mais 2 mais 1, que é 15."
  },
  "sets-venn": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "ambos",
          "value": "5",
          "weight": 0.7142857142857143
        },
        {
          "label": "apenas chá",
          "value": "7",
          "weight": 1
        },
        {
          "label": "só café",
          "value": "4",
          "weight": 0.5714285714285714
        }
      ]
    },
    "description": "Um diagrama de Venn com vinte alunos. Doze como chá, nove como café e cinco como ambos. Só o chá é 12 menos 5, que é 7. Só o café é 9 menos 5, que é 4. A união é 16 e quatro alunos não gostam de nenhum dos dois. As barras mostram as três regiões em escala."
  },
  "cells": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "Cubo de 1cm",
          "value": "6 a 1",
          "weight": 1
        },
        {
          "label": "Cubo de 2 cm",
          "value": "3 a 1",
          "weight": 0.5
        }
      ]
    },
    "description": "Dois cubos e sua relação entre área de superfície e volume. Um cubo de lado 1 cm tem área superficial 6 cm² e volume 1 cm³, uma proporção de 6 para 1. Um cubo de lado 2 cm tem área superficial 24 cm² e volume 8 cm³, uma proporção de 3 para 1. O cubo maior tem menos superfície para cada unidade de volume."
  },
  "energy-changes": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "quebrado",
          "value": "679",
          "weight": 0.7858796296296297
        },
        {
          "label": "formado",
          "value": "864",
          "weight": 1
        }
      ]
    },
    "description": "Energias de ligação para H₂ + Cl₂ → 2HCl, em kJ por mol. Ligações quebradas: 436 + 243 = 679. Ligações formadas: 2 × 432 = 864. Mais energia é liberada do que absorvida, então ΔH = 679 − 864 = −185 kJ por mol."
  },
  "coordinates": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x = 3",
          "value": "3",
          "weight": 0.75
        },
        {
          "label": "y = 4",
          "value": "4",
          "weight": 1
        }
      ]
    },
    "description": "O ponto (3, 4). A coordenada x é 3, então mova 3 casas para a direita. A coordenada y é 4, então mova 4 casas para cima. Trocar os números dá (4, 3): 4 para a direita e 3 para cima. Esse é um ponto diferente."
  },
  "linear-equations": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "3x",
        "5"
      ],
      "weights": [
        15,
        5
      ],
      "total": "20"
    },
    "description": "Uma barra para a equação 3x + 5 = 20. A barra inteira é 20. Uma parte é 5, então o resto, 3x, é 20 menos 5, que é 15. Divida 15 por 3 para obter x = 5."
  },
  "quadratics": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "2x",
        "3x"
      ],
      "weights": [
        2,
        3
      ],
      "total": "5x"
    },
    "description": "O termo médio de (x + 2)(x + 3) é 5x. Vem de x vezes 3, que é 3x, e 2 vezes x, que é 2x. A barra divide 5x em 2x e 3x, e 2 + 3 é 5. A constante 6 é 2 vezes 3."
  },
  "straight-lines": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "mude você",
          "value": "8",
          "weight": 1
        },
        {
          "label": "mudar x",
          "value": "4",
          "weight": 0.5
        }
      ]
    },
    "description": "Uma linha passa por (2, 5) e (6, 13). O aumento é 13 menos 5, que é 8. O percurso é 6 menos 2, que é 4. O gradiente é o aumento ao longo do percurso: 8 dividido por 4, que é 2."
  },
  "surds": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "√36",
          "value": "6",
          "weight": 0.7071067811865476
        },
        {
          "label": "√72",
          "value": "6√2",
          "weight": 1
        }
      ]
    },
    "description": "Duas surdas. A raiz quadrada de 36 é 6. A raiz quadrada de 72 é 6 vezes a raiz quadrada de 2, porque 72 é 36 vezes 2. √72 é cerca de 8,49, então sua barra é mais longa. Seis dividido por 8,49 é cerca de 0,707, que é um sobre √2."
  },
  "electricity-circuits": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "12 V",
          "value": "3 A",
          "weight": 1
        },
        {
          "label": "6 V",
          "value": "1.5 A",
          "weight": 0.5
        }
      ]
    },
    "description": "Um resistor de 4 ohms. Com uma fonte de 12 volts, a corrente é 12 dividido por 4, o que equivale a 3 amperes. Com uma fonte de 6 volts, a corrente é 6 dividido por 4, o que equivale a 1,5 amperes. Reduzir pela metade a tensão reduz pela metade a corrente."
  },
  "angles-lines": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "52°",
        "63°",
        "65°"
      ],
      "weights": [
        52,
        63,
        65
      ],
      "total": "180°"
    },
    "description": "Um triângulo tem três ângulos. A barra são os 180 graus de um triângulo, divididos em 52 graus, 63 graus e 65 graus. 52 mais 63 mais 65 é 180, então o terceiro ângulo é 180 menos 52 menos 63, que é 65 graus."
  },
  "circle-theorems": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 130,
      "angleLabel": "130°",
      "noteLabel": "ângulo no centro"
    },
    "description": "Um ângulo no centro de um círculo é de 130 graus. O ângulo na circunferência no mesmo arco é a metade dele. Metade de 130 graus equivale a 65 graus."
  },
  "transformations": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "antes",
          "value": "3 cm",
          "weight": 0.5
        },
        {
          "label": "depois",
          "value": "6 centímetros",
          "weight": 1
        }
      ]
    },
    "description": "Ampliação com fator de escala 2. Um lado de 3 cm passa a 6 cm, então sua barra dobra. A área é multiplicada por 4, porque 2 vezes 2 é 4."
  },
  "vectors": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "vetor um",
          "value": "3.61",
          "weight": 0.8744746321952062
        },
        {
          "label": "vetor b",
          "value": "4.12",
          "weight": 1
        }
      ]
    },
    "description": "Dois vetores. O vetor a é (3, −2), então seu comprimento é a raiz quadrada de 9 mais 4, que é √13, cerca de 3,61. O vetor b é (−1, 4), então seu comprimento é a raiz quadrada de 1 mais 16, que é √17, cerca de 4,12. As barras mostram os comprimentos em escala."
  },
  "volume": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "cubóide",
          "value": "60cm³",
          "weight": 0.48
        },
        {
          "label": "cubo",
          "value": "125cm³",
          "weight": 1
        }
      ]
    },
    "description": "Dois volumes em centímetros cúbicos. O cubóide mede 3 cm por 4 cm por 5 cm. Seu volume é 3 vezes 4 vezes 5, que dá 60 cm³. O cubo tem arestas de 5 cm. Seu volume é 5 vezes 5 vezes 5, que dá 125 cm³."
  },
  "pythagoras": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "perna curta",
          "value": "3 cm",
          "weight": 0.6
        },
        {
          "label": "perna longa",
          "value": "4 centímetros",
          "weight": 0.8
        },
        {
          "label": "hipotenusa",
          "value": "5 centímetros",
          "weight": 1
        }
      ]
    },
    "description": "Um triângulo retângulo com cateto curto de 3 cm, cateto longo de 4 cm e hipotenusa de 5 cm. Três ao quadrado é 9 e quatro ao quadrado é 16. 9 mais 16 é 25 e a raiz quadrada de 25 é 5. As barras mostram os três lados em escala."
  },
  "trig-ratios": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "oposto",
          "value": "6,88 centímetros",
          "weight": 0.573576436351046
        },
        {
          "label": "hipotenusa",
          "value": "12 cm",
          "weight": 1
        }
      ]
    },
    "description": "Um triângulo retângulo com ângulo de 35 graus e hipotenusa de 12 cm. O seno de 35 graus é o lado oposto da hipotenusa. O lado oposto é 12 vezes o seno de 35 graus. O seno de 35 graus é cerca de 0,574, então o lado oposto tem cerca de 6,88 cm."
  },
  "area-perimeter": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "retângulo",
          "value": "24cm²",
          "weight": 0.96
        },
        {
          "label": "quadrado",
          "value": "25cm²",
          "weight": 1
        }
      ]
    },
    "description": "Duas formas com o mesmo perímetro de 20 cm. Um retângulo de 6 cm por 4 cm tem área 6 vezes 4, que é 24 cm². Um quadrado de lado 5 cm tem área 5 vezes 5, que é 25 cm². Seus perímetros coincidem e suas áreas são quase iguais."
  },
  "completing-square": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "3x",
        "3x"
      ],
      "weights": [
        3,
        3
      ],
      "total": "6x"
    },
    "description": "O termo médio de (x + 3) ao quadrado é 6x. Ele se divide em 3x e 3x, um de cada colchete. 3x mais 3x é 6x. A constante é 3 vezes 3, que é 9, então (x + 3) ao quadrado é x² + 6x + 9."
  },
  "algebra-expand": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "8x − 20",
          "value": "20",
          "weight": 0.5714285714285714
        },
        {
          "label": "8x − 5",
          "value": "35",
          "weight": 1
        }
      ]
    },
    "description": "Verifique a expansão de 4(2x − 5) em x = 5. A expansão correta é 8x − 20, o que dá 40 − 20 = 20. A expansão errada, 8x − 5, dá 40 − 5 = 35. Apenas 8x − 20 corresponde a quatro vezes cinco, que é 20."
  },
  "simultaneous": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x",
          "value": "3",
          "weight": 1
        },
        {
          "label": "y",
          "value": "2",
          "weight": 0.6666666666666666
        }
      ]
    },
    "description": "Adicione as equações simultâneas 2x + 3y = 12 e 4x − 3y = 6. O mais 3y e o menos 3y se cancelam, deixando 6x = 18, então x = 3. Coloque x = 3 na primeira equação. 6 + 3y = 12, então 3y = 6 e y = 2. As barras mostram x = 3 e y = 2 em escala."
  },
  "indices-intro": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "2⁹",
          "value": "512",
          "weight": 0.5
        },
        {
          "label": "2¹⁰",
          "value": "1024",
          "weight": 1
        }
      ]
    },
    "description": "Duas potências de dois. Dois elevado a nove é 512. Dois elevado a décimo é 1024. Cada passo acima no índice dobra o valor, porque 2 vezes 512 é 1024. O índice conta cópias da base, então 2 elevado a décimo significa dez dois multiplicados."
  },
  "biodiversity": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "quadrante 1",
          "value": "14",
          "weight": 0.7777777777777778
        },
        {
          "label": "quadrante 2",
          "value": "16",
          "weight": 0.8888888888888888
        },
        {
          "label": "quadrante 3",
          "value": "12",
          "weight": 0.6666666666666666
        },
        {
          "label": "quadrante 4",
          "value": "18",
          "weight": 1
        }
      ]
    },
    "description": "Um aluno conta margaridas em quatro quadrantes, cada um com meio metro quadrado. As quatro contagens são 14, 16, 12 e 18. Sua média é 15 por quadrante. Quinze dividido por 0,5 dá 30, então a estimativa é de 30 margaridas por metro quadrado."
  },
  "breathing-gas": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "inalar",
          "value": "21% O₂",
          "weight": 1
        },
        {
          "label": "expire",
          "value": "16% O₂",
          "weight": 0.7619047619047619
        }
      ]
    },
    "description": "O ar inspirado contém cerca de 21% de oxigênio. O ar expirado contém cerca de 16% de oxigênio. Os pulmões levam oxigênio para o sangue, então a parcela do ar exalado cai."
  },
  "circulation": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "70 bpm",
          "value": "4.9 L",
          "weight": 0.5
        },
        {
          "label": "140 bpm",
          "value": "9.8 L",
          "weight": 1
        }
      ]
    },
    "description": "O débito cardíaco é o volume sistólico multiplicado pela frequência cardíaca. Com um volume sistólico de 70 mililitros e uma frequência cardíaca de 70 batimentos por minuto, a produção é de 4.900 mililitros por minuto, o que equivale a 4,9 litros. Se o volume sistólico permanecer em 70 mililitros e a frequência cardíaca dobrar para 140, a produção dobra para 9,8 litros por minuto."
  },
  "digestion": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "estômago",
          "value": "pH 3.5",
          "weight": 0.5147058823529412
        },
        {
          "label": "saliva",
          "value": "pH 6.8",
          "weight": 1
        }
      ]
    },
    "description": "O estômago é ácido, com pH em torno de 1,5 a 3,5. A barra mostra o topo dessa faixa, pH 3,5. A saliva é quase neutra, com um pH de cerca de 6,8. O pH é uma escala logarítmica, então cada unidade representa uma mudança de dez vezes na concentração de íons hidrogênio."
  },
  "ecosystems": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 36,
      "angleLabel": "10%",
      "noteLabel": "energia para o próximo nível"
    },
    "description": "Apenas cerca de 10% da energia disponível num nível trófico é passada para o seguinte. O setor marcado corresponde a 10% do círculo. Para os produtores que detêm 25.000 quilojoules, os consumidores primários recebem 2.500 quilojoules e os consumidores secundários recebem 250 quilojoules."
  },
  "evolution": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 144,
      "angleLabel": "40%",
      "noteLabel": "Frequência do alelo R"
    },
    "description": "Numa população de insetos, 400 dos 4.000 alelos são o alelo de resistência R antes de uma doença. Isso é 0,10, ou 10 por cento. Entre os sobreviventes, 1.200 dos 3.000 alelos são R, que é 0,40. O setor marcado é 40% do círculo, a frequência de R após a seleção."
  },
  "genetics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "célula do corpo",
          "value": "46",
          "weight": 1
        },
        {
          "label": "gameta",
          "value": "23",
          "weight": 0.5
        }
      ]
    },
    "description": "Uma célula do corpo humano possui 46 cromossomos, organizados em 23 pares. Um gameta possui 23 cromossomos, um de cada par. Quando dois gametas se unem na fertilização, a nova célula volta a ter 46 cromossomos."
  },
  "hormones": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "antes",
          "value": "5.0",
          "weight": 0.6410256410256411
        },
        {
          "label": "depois da refeição",
          "value": "7.8",
          "weight": 1
        }
      ]
    },
    "description": "A glicose no sangue é de 5,0 milimoles por litro antes das refeições. Após a refeição, aumenta para 7,8 milimoles por litro. A insulina é liberada para trazê-la de volta ao ponto definido."
  },
  "immune-health": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 270,
      "angleLabel": "75%",
      "noteLabel": "casos evitados"
    },
    "description": "Num ensaio de vacina, 20 em cada 1.000 pessoas não vacinadas contraíram a doença. Entre as 1.000 pessoas vacinadas, 5 contraíram-se. São 15 casos evitados em 20, o que representa 75 por cento. O setor marcado corresponde a 75% do círculo."
  },
  "microscopy": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "×1000",
          "value": "20mm",
          "weight": 0.5
        },
        {
          "label": "×2000",
          "value": "40mm",
          "weight": 1
        }
      ]
    },
    "description": "Uma célula tem 20 micrômetros de diâmetro. Com uma ampliação de 1.000, a imagem tem 20 micrômetros vezes 1.000, o que equivale a 20.000 micrômetros, ou 20 milímetros. Com uma ampliação de 2.000, a imagem tem 40.000 micrômetros, ou 40 milímetros. O tamanho da imagem é a ampliação multiplicada pelo tamanho real."
  },
  "nervous-system": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "20 cm",
          "value": "0.20 s",
          "weight": 0.5
        },
        {
          "label": "80 centímetros",
          "value": "0.40 s",
          "weight": 1
        }
      ]
    },
    "description": "Em um teste de queda de régua, uma régua em queda move-se uma distância d dada por d = ½ g t², com g cerca de 9,8 metros por segundo ao quadrado. Uma queda de 20 cm leva cerca de 0,20 segundos. Uma queda de 80 cm leva cerca de 0,40 segundos. Quatro vezes a distância leva o dobro do tempo."
  },
  "binary-data": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 bit",
          "value": "2",
          "weight": 0.5
        },
        {
          "label": "2 bits",
          "value": "4",
          "weight": 1
        }
      ]
    },
    "description": "Um bit contém 2 padrões, 0 e 1. 2 bits contêm 4 padrões: 00, 01, 10 e 11. Cada bit extra duplica a contagem de padrões, então 8 bits contêm 256, porque 2 elevado a 8 é 256."
  },
  "conditionals": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "teste 1",
          "value": "20",
          "weight": 0.5714285714285714
        },
        {
          "label": "teste 2",
          "value": "30",
          "weight": 0.8571428571428571
        },
        {
          "label": "temperatura",
          "value": "35",
          "weight": 1
        }
      ]
    },
    "description": "Uma cadeia condicional verifica a temperatura em 20 primeiros e 30 segundos. A temperatura é 35. Corresponde ao teste 1, por isso imprime a etiqueta quente e nunca chega a quente. Faça primeiro o teste mais extremo para consertar a corrente. As barras mostram os dois limites e 35 em escala."
  },
  "dictionaries": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "Ada",
          "value": "8",
          "weight": 0.8
        },
        {
          "label": "Lin",
          "value": "10",
          "weight": 1
        },
        {
          "label": "Sam",
          "value": "7",
          "weight": 0.7
        }
      ]
    },
    "description": "Um dicionário mapeia chaves para valores. Em pontuações = {\"Ada\": 8, \"Lin\": 10, \"Sam\": 7}, a chave Ada contém 8, Lin contém 10 e Sam contém 7. pontuações[\"Lin\"] retorna 10. A instrução pontuações[\"Ada\"] = 9 altera o valor de Ada para 9."
  },
  "complexity": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "binário",
          "value": "2",
          "weight": 0.5
        },
        {
          "label": "linear",
          "value": "4",
          "weight": 1
        }
      ]
    },
    "description": "Com 4 itens, uma pesquisa binária precisa de no máximo 2 comparações e uma pesquisa linear precisa de até 4. Com 8 itens as contagens são 3 e 8. Duplicar a lista duplica o trabalho linear, que é O(n), mas adiciona apenas uma comparação à pesquisa binária, que é O(log n)."
  },
  "lists-arrays": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "pontuações[0]",
          "value": "72",
          "weight": 0.8
        },
        {
          "label": "pontuações[1]",
          "value": "85",
          "weight": 0.9444444444444444
        },
        {
          "label": "pontuações[2]",
          "value": "64",
          "weight": 0.7111111111111111
        },
        {
          "label": "pontuações[3]",
          "value": "90",
          "weight": 1
        }
      ]
    },
    "description": "Uma lista Python chamada pontuações começa com quatro valores: 72, 85, 64 e 90. Contando a partir de zero, 72 fica na posição 0, 85 na posição 1, 64 na 2 e 90 na 3. Portanto, pontuações[1] lê o segundo valor, 85. Uma lista de quatro itens termina na posição 3."
  },
  "algorithms-search": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1024 itens",
          "value": "10",
          "weight": 0.5
        },
        {
          "label": "1 milhão",
          "value": "20",
          "weight": 1
        }
      ]
    },
    "description": "Uma pesquisa binária divide pela metade a parte da lista que ainda vale a pena verificar em cada comparação. Para 1.024 itens são necessárias no máximo 10 comparações, porque 2 elevado a 10 é 1.024. Para 1.000.000 de itens são necessários no máximo 20, porque 2 elevado a 20 é 1.048.576. As barras mostram as duas contagens do pior caso."
  },
  "electron-shells": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "2",
        "8",
        "1"
      ],
      "weights": [
        2,
        8,
        1
      ],
      "total": "11 elétrons"
    },
    "description": "Um átomo de sódio possui 11 elétrons dispostos em três camadas. A barra os divide em 2, 8 e 1. A primeira camada contém 2 elétrons, a segunda contém 8 e a terceira contém 1 elétron externo. O sódio está no grupo 1 por causa daquele único elétron externo."
  },
  "moles-calcs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "8.0 g",
          "value": "0,20 mol",
          "weight": 0.8
        },
        {
          "label": "10.0 g",
          "value": "0,25 mol",
          "weight": 1
        }
      ]
    },
    "description": "A massa relativa da fórmula do hidróxido de sódio, NaOH, é 40. Um mol de NaOH tem massa de 40 g. Portanto, 8,0 g é 8,0 dividido por 40, que é 0,20 moles. 10,0 g é 10,0 dividido por 40, que é 0,25 moles. As barras mostram as duas massas em escala."
  },
  "rates-reaction": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "72cm³",
          "value": "0,40cm³/s",
          "weight": 1
        },
        {
          "label": "48cm³",
          "value": "0,40cm³/s",
          "weight": 1
        }
      ]
    },
    "description": "Dois experimentos produzem gás na mesma taxa média. 72 centímetros cúbicos coletados em 3,0 minutos são 72 dividido por 180, o que equivale a 0,40 centímetros cúbicos por segundo. 48 centímetros cúbicos coletados em 2,0 minutos são 48 dividido por 120, o que também equivale a 0,40 centímetros cúbicos por segundo. As barras são iguais porque as taxas são iguais, embora os volumes sejam diferentes."
  },
  "acids-bases": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "antes",
          "value": "pH 3",
          "weight": 0.75
        },
        {
          "label": "depois",
          "value": "pH 4",
          "weight": 1
        }
      ]
    },
    "description": "A diluição de um ácido forte aumenta dez vezes seu pH em uma unidade, de pH 3 para pH 4. A concentração de íons hidrogênio cai de 10 para menos 3 para 10 para menos 4 moles por decímetro cúbico, um fator de dez. O pH é uma escala logarítmica, então uma unidade representa uma variação dez vezes maior."
  },
  "organic-intro": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "metano",
          "value": "4 H",
          "weight": 0.5
        },
        {
          "label": "etano",
          "value": "6 H",
          "weight": 0.75
        },
        {
          "label": "propano",
          "value": "8 H",
          "weight": 1
        }
      ]
    },
    "description": "Três alcanos em ordem. O metano é CH₄, com 4 átomos de hidrogênio. Etano é C₂H₆, com 6. Propano é C₃H₈, com 8. Cada alcano adiciona um carbono e dois hidrogênios, então as barras crescem na mesma etapa."
  },
  "atoms-elements": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "carbono",
          "value": "6",
          "weight": 0.8571428571428571
        },
        {
          "label": "azoto",
          "value": "7",
          "weight": 1
        }
      ]
    },
    "description": "A contagem de prótons define o elemento. Um átomo com 6 prótons é carbono. Um átomo com 7 prótons é o nitrogênio. Um átomo neutro tem o mesmo número de elétrons que prótons, então o carbono tem 6 elétrons e o nitrogênio tem 7. As barras mostram a contagem de prótons em escala."
  },
  "covalent-bonding": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "2",
        "6"
      ],
      "weights": [
        2,
        6
      ],
      "total": "8 elétrons"
    },
    "description": "Um átomo de oxigênio tem 8 elétrons. A barra os divide em 2 e 6: dois na primeira camada e seis na segunda camada. Mais dois elétrons completam a segunda camada, então um átomo de oxigênio forma duas ligações covalentes."
  },
  "periodic-table": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "2",
        "8",
        "7"
      ],
      "weights": [
        2,
        8,
        7
      ],
      "total": "17 elétrons"
    },
    "description": "Um átomo de cloro tem 17 elétrons. Suas camadas contêm 2, 8 e 7. Três camadas ocupadas colocam o cloro no período 3. Sete elétrons externos o colocam no grupo 7. A barra divide os 17 elétrons por camada."
  },
  "analysis-tests": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "Cu²⁺",
          "value": "2 OH⁻",
          "weight": 0.6666666666666666
        },
        {
          "label": "Fe³⁺",
          "value": "3 OH⁻",
          "weight": 1
        }
      ]
    },
    "description": "A adição de íons hidróxido à solução de cobre (II) produz um precipitado azul. A equação é Cu²⁺ + 2OH⁻ → Cu(OH)₂(s), então cada íon Cu²⁺ leva dois íons OH⁻. Para o ferro (III) o precipitado é marrom e a equação é Fe³⁺ + 3OH⁻ → Fe(OH)₃(s). As barras mostram quantos íons hidróxido cada íon positivo precisa."
  },
  "compounds-mixtures": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "2 H",
        "1 O"
      ],
      "weights": [
        2,
        1
      ],
      "total": "água"
    },
    "description": "A água é composta por dois elementos unidos numa proporção fixa. Dois átomos de hidrogênio se ligam a um átomo de oxigênio, então sua fórmula é H₂O. A barra divide a água em 2 H e 1 O. O cloreto de sódio, NaCl, é um composto iônico com Na⁺ e Cl⁻ na proporção de 1 para 1."
  },
  "electrolysis": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "Na⁺",
          "value": "1 e⁻",
          "weight": 0.5
        },
        {
          "label": "Pb²⁺",
          "value": "2 e⁻",
          "weight": 1
        }
      ]
    },
    "description": "Um íon sódio ganha 1 elétron no cátodo: Na⁺ + e⁻ → Na. Um íon chumbo (II) ganha 2 elétrons: Pb²⁺ + 2e⁻ → Pb. As barras mostram os elétrons que cada íon ganha. No ânodo, 2 íons cloreto perdem 1 elétron cada para formar uma molécula de cloro: 2Cl⁻ → Cl₂ + 2e⁻."
  },
  "equilibria": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "N₂ + 3H₂",
          "value": "4",
          "weight": 1
        },
        {
          "label": "2NH₃",
          "value": "2",
          "weight": 0.5
        }
      ]
    },
    "description": "Para o equilíbrio de Haber N₂ + 3H₂ ⇌ 2NH₃, conte as moléculas de gás. Existem 4 à esquerda e 2 à direita. Uma pressão mais alta empurra a balança para o menor número de moléculas de gás, o que significa para a amônia. As barras mostram 4 e 2 em escala."
  },
  "ionic-bonding": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "Na⁺",
          "value": "10 e⁻",
          "weight": 0.5555555555555556
        },
        {
          "label": "Cl⁻",
          "value": "18 e⁻",
          "weight": 1
        }
      ]
    },
    "description": "Um átomo de sódio é 2, 8, 1. Ele perde seu elétron externo para formar Na⁺, que tem 10 elétrons na configuração 2, 8. Um átomo de cloro é 2, 8, 7. Ele ganha um elétron para formar Cl⁻, que tem 18 elétrons na configuração 2, 8, 8. As barras mostram a contagem de elétrons dos dois íons."
  },
  "metallic-bonding": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "Mg²⁺",
          "value": "2 e⁻",
          "weight": 0.6666666666666666
        },
        {
          "label": "Al³⁺",
          "value": "3 e⁻",
          "weight": 1
        }
      ]
    },
    "description": "Em uma rede metálica, cada átomo contribui com seus elétrons externos para um pool compartilhado. Um átomo de magnésio fornece 2 elétrons externos e um átomo de alumínio fornece 3. O sódio fornece 1. Os elétrons são deslocalizados, portanto não são transferidos para um ânion. As barras mostram os elétrons externos do magnésio e do alumínio."
  },
  "decimals": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "primeiro",
          "value": "0.45",
          "weight": 0.9
        },
        {
          "label": "segundo",
          "value": "0.50",
          "weight": 1
        }
      ]
    },
    "description": "Compare 0,45 com 0,5. Escreva 0,5 como 0,50 para que ambos os valores tenham duas casas decimais. 0,45 são 4 décimos e 5 centésimos. 0,50 é 5 décimos e 0 centésimos. Como 50 excede 45 na centésima casa, 0,5 é o número maior. As barras mostram os dois valores em escala."
  },
  "fraction-ops": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "1/6",
        "1/6",
        "1/6",
        "1/6"
      ],
      "weights": [
        1,
        1,
        1,
        1
      ],
      "total": "2/3"
    },
    "description": "Dois terços divididos por um sexto pergunta quantos sextos cabem em dois terços. A barra divide dois terços em quatro partes iguais de um sexto. Quatro sextos são dois terços, porque 4 vezes 1/6 é 4/6, o que simplifica para 2/3. Então a resposta é 4."
  },
  "factors-primes": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "24",
          "value": "8",
          "weight": 0.8888888888888888
        },
        {
          "label": "36",
          "value": "9",
          "weight": 1
        }
      ]
    },
    "description": "As barras contam os fatores de 24 e 36. Existem 8 fatores de 24 e 9 fatores de 36. Suas fatorações primárias diferem: 24 é 2³ × 3 e 36 é 2² × 3². O maior fator comum é 2² × 3, que é 12, e o menor múltiplo comum é 2³ × 3², que é 72."
  },
  "negatives": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "começar",
          "value": "5",
          "weight": 0.625
        },
        {
          "label": "resultado",
          "value": "8",
          "weight": 1
        }
      ]
    },
    "description": "O cálculo 5 − (−3) pede o movimento de 5 três casas para a direita. Isso resulta em 8. Retirar um negativo é o mesmo que somar seu tamanho: 5 + 3 = 8. As barras mostram o valor inicial e o resultado em escala."
  },
  "order-ops": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "como está escrito",
          "value": "14",
          "weight": 0.7
        },
        {
          "label": "entre colchetes",
          "value": "20",
          "weight": 1
        }
      ]
    },
    "description": "Em 2 + 3 × 4, a multiplicação é executada antes da adição. Portanto, 3 × 4 é 12 e 2 + 12 é 14. Os colchetes mudam a ordem: (2 + 3) × 4 é 5 × 4, que é 20. As barras mostram os dois resultados em escala."
  },
  "averages": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "mediana",
          "value": "140",
          "weight": 0.4666666666666667
        },
        {
          "label": "significar",
          "value": "300",
          "weight": 1
        }
      ]
    },
    "description": "As vendas diárias são £ 120, £ 140, £ 140, £ 160 e £ 940. O total é £1.500, então a média é £1.500 dividido por 5, que é £300. A mediana é o valor médio da ordem, que é £140. Os £ 940 são atípicos, então a mediana descreve melhor um dia típico. As barras mostram as duas médias em escala."
  },
  "probability-basics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "até",
          "value": "3",
          "weight": 1
        },
        {
          "label": "1 ou 2",
          "value": "2",
          "weight": 0.6666666666666666
        }
      ]
    },
    "description": "Um dado justo tem seis resultados: 1, 2, 3, 4, 5 e 6. Os resultados pares são 2, 4 e 6, que são três de seis, então a probabilidade é 3/6 ou 1/2. Os resultados 1 e 2 são dois de seis, então a probabilidade é 2/6 ou 1/3. As barras mostram as duas contagens em escala."
  },
  "tree-diagrams": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "mesmo",
          "value": "5/9",
          "weight": 1
        },
        {
          "label": "diferente",
          "value": "4/9",
          "weight": 0.7999999999999999
        }
      ]
    },
    "description": "Uma roleta pousa no vermelho com probabilidade 1/3 e no azul com probabilidade 2/3. Dois giros dão quatro caminhos. Vermelho e depois vermelho é 1/9 e azul e azul é 4/9, então a mesma cor duas vezes é 5/9. Vermelho e azul são 2/9 e azul e vermelho são 2/9, então cores diferentes são 4/9. As barras mostram os dois totais em escala."
  },
  "scatter-correlation": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x = 2",
          "value": "58",
          "weight": 0.7435897435897436
        },
        {
          "label": "x = 4.5",
          "value": "70.5",
          "weight": 0.9038461538461539
        },
        {
          "label": "x = 6",
          "value": "78",
          "weight": 1
        }
      ]
    },
    "description": "Uma linha de tendência passa por (2, 58) e (6, 78). Seu gradiente é 78 menos 58, que é 20, dividido por 6 menos 2, que é 4. Isso dá 5. Usar y = 5x + c em (2, 58) dá c = 48. Em x = 4,5 a reta prevê y = 5 vezes 4,5 mais 48, que é 70,5. As barras mostram os três valores em escala."
  },
  "data-charts": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "ano passado",
          "value": "32",
          "weight": 0.8888888888888888
        },
        {
          "label": "este ano",
          "value": "36",
          "weight": 1
        }
      ]
    },
    "description": "O ciclismo aumentou de 32 viagens no ano passado para 36 este ano. O verdadeiro aumento é 4, que é 12,5% de 32. As barras começam em zero e mostram 32 e 36 em escala, portanto o aumento parece pequeno. Um gráfico cujo eixo começa em 30 desenha barras de 2 e 6, fazendo com que a subida pareça três vezes maior."
  },
  "sequences": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "linha 1",
          "value": "20",
          "weight": 0.6896551724137931
        },
        {
          "label": "linha 2",
          "value": "23",
          "weight": 0.7931034482758621
        },
        {
          "label": "linha 3",
          "value": "26",
          "weight": 0.896551724137931
        },
        {
          "label": "linha 4",
          "value": "29",
          "weight": 1
        }
      ]
    },
    "description": "Um teatro tem 20 assentos na primeira fila e cada fila tem 3 assentos a mais que a fila anterior. A fila 2 tem 23, a fila 3 tem 26 e a fila 4 tem 29. A regra é lugares = 3n + 17. Para a fila 30, 3 vezes 30 mais 17 dá 107 lugares. As barras mostram as primeiras quatro linhas em escala."
  },
  "inequalities": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x = 5",
          "value": "5",
          "weight": 0.8333333333333334
        },
        {
          "label": "x = 6",
          "value": "6",
          "weight": 1
        }
      ]
    },
    "description": "Resolva 4x − 3 ≤ 17. Adicione 3 a ambos os lados: 4x ≤ 20. Divida por 4: x ≤ 5. Em x = 5, 4 vezes 5 menos 3 é 17, o que satisfaz a desigualdade. Em x = 6, 4 vezes 6 menos 3 é 21, o que não acontece. As barras mostram os dois valores de teste em escala."
  },
  "functions": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "f(2)",
          "value": "7",
          "weight": 0.6363636363636364
        },
        {
          "label": "f(4)",
          "value": "11",
          "weight": 1
        }
      ]
    },
    "description": "A função f(x) = 2x + 3 dobra a entrada e adiciona 3. Para x = 2, 2 vezes 2 mais 3 é 7, então f(2) = 7. Para x = 4, 2 vezes 4 mais 3 é 11, então f(4) = 11. As barras mostram as duas saídas em escala."
  },
  "polynomials": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "P(5)",
          "value": "56",
          "weight": 0.4666666666666667
        },
        {
          "label": "P(6)",
          "value": "120",
          "weight": 1
        }
      ]
    },
    "description": "Para P(x) = x³ − 2x² − 5x + 6, substitua cada x pela entrada. Em x = 5, 125 − 50 − 25 + 6 é 56. Em x = 6, 216 − 72 − 30 + 6 é 120. As barras mostram os dois valores em escala. P(1) é 0, então x − 1 é um fator."
  },
  "sim-equations-quad": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "linha",
          "value": "5",
          "weight": 1
        },
        {
          "label": "curva",
          "value": "5",
          "weight": 1
        }
      ]
    },
    "description": "A reta y = x + 3 e a curva y = x² + 1 se encontram onde ambas dão o mesmo y. Igualá-los dá x + 3 = x² + 1, então x² − x − 2 = 0, que é fatorado como (x − 2)(x + 1). As raízes são x = 2 e x = −1. Em x = 2 ambos dão y = 5, então (2, 5) está em ambos. As barras mostram os dois valores de y em x = 2."
  },
  "standard-form": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "produto",
          "value": "12 000",
          "weight": 0.6
        },
        {
          "label": "quociente",
          "value": "20 000",
          "weight": 1
        }
      ]
    },
    "description": "Multiplicar 3 × 10⁵ por 4 × 10⁻² multiplica os coeficientes, 3 vezes 4 é 12, e soma os índices, 5 mais -2 é 3. Isso dá 12 × 10³, que é 1,2 × 10⁴, ou 12.000. Dividir 6 × 10⁷ por 3 × 10³ divide os coeficientes, 6 por 3 é 2, e subtrai os índices, 7 menos 3 é 4. Isso dá 2 × 10⁴, ou 20.000. As barras mostram os dois resultados em escala."
  },
  "trig-identity": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "pecado θ",
          "value": "3/5",
          "weight": 0.7499999999999999
        },
        {
          "label": "cosθ",
          "value": "4/5",
          "weight": 1
        },
        {
          "label": "bronzeadoθ",
          "value": "3/4",
          "weight": 0.9375
        }
      ]
    },
    "description": "Para um ângulo agudo com sen θ = 3/5, use sin²θ + cos²θ = 1. Nove vigésimo quintos mais cos²θ é 1, então cos²θ é 16/25 e cos θ é 4/5. Então tan θ é sen θ dividido por cos θ, que é 3/5 dividido por 4/5, dando 3/4. As barras mostram as três proporções em escala."
  },
  "forces-basics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "resultante",
          "value": "4.0 N",
          "weight": 0.6666666666666666
        },
        {
          "label": "avançar",
          "value": "6.0 N",
          "weight": 1
        }
      ]
    },
    "description": "Um carrinho de 2,0 kg tem 6,0 newtons empurrando-o para frente e 2,0 newtons de atrito contra ele. As forças apontam em direções opostas, então subtraia: 6,0 menos 2,0 dá uma resultante de 4,0 newtons para a frente. A aceleração é a força dividida pela massa: 4,0 dividido por 2,0 é 2,0 metros por segundo ao quadrado. As barras mostram a força resultante e a força direta em escala."
  },
  "radioactivity": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "começar",
          "value": "80 g",
          "weight": 1
        },
        {
          "label": "5 dias",
          "value": "40 g",
          "weight": 0.5
        }
      ]
    },
    "description": "Uma amostra contém 80 gramas de um isótopo radioativo com meia-vida de 5 dias. Após uma meia-vida, 5 dias, metade se deteriorou e restam 40 gramas. Após 10 dias, restam 20 gramas. Após 15 dias, restam 10 gramas, porque 80 vezes meio ao cubo é 10. As barras mostram a massa inicial e a massa após 5 dias em escala."
  },
  "motion-graphs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "2 s",
          "value": "4 m/s",
          "weight": 0.5
        },
        {
          "label": "4 s",
          "value": "8 m/s",
          "weight": 1
        }
      ]
    },
    "description": "Um ciclista parte do repouso e acelera continuamente até 8 metros por segundo em 4 segundos. O gradiente do gráfico velocidade-tempo é a aceleração: 8 dividido por 4 é 2 metros por segundo ao quadrado. Após 2 segundos a velocidade é de 4 metros por segundo e após 4 segundos é de 8. A área sob o gráfico é um triângulo e metade de 4 multiplicado por 8 é de 16 metros. As barras mostram as duas velocidades em escala."
  }
};
