import type { FigureSpec } from "./types";

/** Portuguese versions of the plan figure shown beside the Portuguese lesson audio.
 *  Geometry and numbers match the English plan figure; labels and the caption
 *  are machine translations. No native Portuguese teacher has checked them. */
export const PORTUGUESE_PLAN_FIGURES: Record<string, { readonly spec: FigureSpec; readonly caption: string }> = {
  "multiplication": {
    "spec": {
      "kind": "rectangle",
      "widthParts": [
        {
          "units": 3,
          "label": "3"
        }
      ],
      "heightParts": [
        {
          "units": 4,
          "label": "4"
        }
      ],
      "emphasis": [
        "12"
      ]
    },
    "caption": "Quatro fileiras de três cadeiras, desenhadas em forma de retângulo. Sua área é 3 × 4 = 12, e virar o mesmo retângulo de lado dá 4 × 3 - as mesmas doze cadeiras, razão pela qual a ordem dos fatores não altera o produto."
  },
  "negatives": {
    "spec": {
      "kind": "number-line",
      "min": -6,
      "max": 10,
      "from": 5,
      "to": 8
    },
    "caption": "Comece em 5. Retirar -3 é remover um movimento para a esquerda, então a jornada vai para a DIREITA até 8 - a seta não gira porque o sinal gira."
  },
  "fractions": {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 270,
      "label": "3/4",
      "slices": 4
    },
    "caption": "Três quartos de um todo. O círculo é o 1. A parte sombreada são três de suas quatro fatias iguais. Um quarto é uma fatia. Três deles perfazem 3/4. Quatro deles preencheriam o círculo."
  },
  "fraction-ops": {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 240,
      "slices": 6,
      "label": "2/3 = 4/6",
      "showDegrees": false
    },
    "caption": "Dois terços, cortados em sextos: a mesma quantidade sombreada é quatro das seis fatias iguais, porque cortar cada terço ao meio dobra a contagem e reduz o tamanho pela metade. Portanto, 2/3 = 4/6 — e agora 5/6 pode ser adicionado diretamente, porque ambos são contados em sextos."
  },
  "factors-primes": {
    "spec": {
      "kind": "rectangle",
      "widthParts": [
        {
          "units": 6,
          "label": "6"
        }
      ],
      "heightParts": [
        {
          "units": 6,
          "label": "6"
        }
      ]
    },
    "caption": "Um retângulo 6 por 6 tem área 36: 6 × 6 = 36, então 6 é um fator de 36 duas vezes. Outros pares de fatores são 1 × 36, 2 × 18, 3 × 12 e 4 × 9; cada par se multiplica por 36, e a fatoração primária é 2² × 3²."
  },
  "order-ops": {
    "spec": {
      "kind": "flow",
      "nodes": [
        {
          "id": "expression",
          "label": "3 + 4 × 2²",
          "kind": "start"
        },
        {
          "id": "indices",
          "label": "índices primeiro",
          "detail": "2² = 4"
        },
        {
          "id": "multiply",
          "label": "então multiplique",
          "detail": "4 × 4 = 16"
        },
        {
          "id": "add",
          "label": "então adicione",
          "detail": "3 + 16 = 19",
          "kind": "end"
        }
      ],
      "edges": [
        {
          "from": "expression",
          "to": "indices"
        },
        {
          "from": "indices",
          "to": "multiply"
        },
        {
          "from": "multiply",
          "to": "add"
        }
      ]
    },
    "caption": "BIDMAS é uma ordem, não uma lista: a mesma expressão dá 19 quando o índice é avaliado primeiro, multiplicado em seguida e adicionado por último. Alterar essa ordem dá uma resposta diferente, e é por isso que a sequência é desenhada da esquerda para a direita na página."
  },
  "indices-intro": {
    "spec": {
      "kind": "rectangle",
      "widthParts": [
        {
          "units": 2,
          "label": "x"
        }
      ],
      "heightParts": [
        {
          "units": 2,
          "label": "x"
        }
      ]
    },
    "caption": "Um quadrado de lado x tem área x²: x × x = x². Multiplicar potências da mesma base soma os índices, enquanto uma potência de uma potência os multiplica."
  },
  "algebra-expressions": {
    "spec": {
      "kind": "rectangle",
      "widthParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 4,
          "label": "4"
        }
      ],
      "heightParts": [
        {
          "units": 3,
          "label": "3"
        }
      ]
    },
    "caption": "3(x + 4) como uma área: três linhas, cada uma contendo um x e um 4. As células lêem 3x e 12 – o 12 é o termo omitido quando alguém escreve 3x + 4."
  },
  "algebra-expand": {
    "spec": {
      "kind": "rectangle",
      "heightParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 3,
          "label": "3"
        }
      ],
      "widthParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 2,
          "label": "2"
        }
      ]
    },
    "caption": "(x + 3)(x + 2) desenhado como quatro leitos: x², 2x, 3x e 6. O termo médio da resposta são os dois leitos cruzados somados, e deixar um deles de fora é exatamente como x² + 6 aparece."
  },
  "linear-equations": {
    "spec": {
      "kind": "balance",
      "left": {
        "bags": 3,
        "units": 5
      },
      "right": {
        "bags": 0,
        "units": 20
      }
    },
    "caption": "3x + 5 = 20 como balança: três sacolas e cinco pesos contra vinte pesos. Retire os mesmos cinco de ambas as panelas e os três sacos ficam com quinze - então um saco equivale a 5."
  },
  "coordinates": {
    "spec": {
      "kind": "axes",
      "xMin": -1,
      "xMax": 4,
      "yMin": -1,
      "yMax": 6,
      "points": [
        {
          "at": [
            0,
            1
          ]
        },
        {
          "at": [
            1,
            3
          ]
        },
        {
          "at": [
            2,
            5
          ]
        }
      ],
      "lines": [
        {
          "from": [
            -1,
            -1
          ],
          "to": [
            2.5,
            6
          ]
        }
      ]
    },
    "caption": "y = 2x + 1 plotado: de (0, 1) cada passo de 1 vai 2 para cima, então os pontos ficam em uma linha reta. Uma oscilação na linha seria um deslize aritmético na tabela, não uma descoberta."
  },
  "straight-lines": {
    "spec": {
      "kind": "axes",
      "xMin": -1,
      "xMax": 4,
      "yMin": -3,
      "yMax": 6,
      "lines": [
        {
          "from": [
            -1,
            -3
          ],
          "to": [
            3,
            5
          ]
        }
      ],
      "points": [
        {
          "at": [
            0,
            -1
          ],
          "label": "c"
        }
      ],
      "gradient": {
        "from": [
          1,
          1
        ],
        "to": [
          3,
          5
        ]
      }
    },
    "caption": "y = 2x − 1 com o triângulo de subida/corrida desenhado nele: 2 transversalmente e 4 acima, então o gradiente é 4 ÷ 2 = 2. A linha encontra o eixo vertical em c, um passo abaixo de zero – esse é o número após o x, não o lugar onde ela cruza o outro eixo."
  },
  "quadratics": {
    "spec": {
      "kind": "axes",
      "xMin": -6,
      "xMax": 1,
      "yMin": -2,
      "yMax": 8,
      "curve": {
        "a": 1,
        "b": 5,
        "c": 6
      },
      "points": [
        {
          "at": [
            -2,
            0
          ]
        },
        {
          "at": [
            -3,
            0
          ]
        }
      ],
      "lines": [
        {
          "from": [
            -2.5,
            -2
          ],
          "to": [
            -2.5,
            8
          ],
          "dashed": true
        }
      ]
    },
    "caption": "y = x² + 5x + 6 extraído de seus próprios coeficientes: cruza o eixo horizontal em −2 e −3, as duas raízes fornecidas pela fatoração, e gira na linha tracejada exatamente no meio do caminho entre elas. Um par de respostas sem esse cruzamento é um par que a álgebra errou."
  },
  "surds": {
    "spec": {
      "kind": "surd-square",
      "total": 50,
      "parts": 25
    },
    "caption": "Um quadrado de área 50 cortado em 25 quadrados iguais: cada quadrado pequeno tem área 2, então seu lado é √2, e o quadrado grande tem cinco deles ao longo de cada aresta. É por isso que √50 = 5√2 — a raiz é a aresta do quadrado desenhado."
  },
  "completing-square": {
    "spec": {
      "kind": "rectangle",
      "heightParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 3,
          "label": "3"
        }
      ],
      "widthParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 3,
          "label": "3"
        }
      ],
      "emphasis": [
        "9"
      ]
    },
    "caption": "x² + 6x desenhado como uma forma: o quadrado x por x mais duas tiras 3 por x (3x cada), com um entalhe onde elas não se encontram. O 9 marcado é o canto que o fecha, então x² + 6x + 9 = (x + 3)²."
  },
  "electricity-circuits": {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 5,
      "yMin": 0,
      "yMax": 12,
      "lines": [
        {
          "from": [
            0,
            0
          ],
          "to": [
            4,
            8
          ]
        }
      ],
      "gradient": {
        "from": [
          0,
          0
        ],
        "to": [
          4,
          8
        ]
      }
    },
    "caption": "Um gráfico corrente-tensão para um resistor fixo: a linha passa pela origem e é reta, então V é proporcional a I. O gradiente desta linha é a resistência (8 V ÷ 4 A = 2 Ω)."
  },
  "moles-calcs": {
    "spec": {
      "kind": "chem",
      "variant": "mole"
    },
    "caption": "Um mol de água contém 6,02 × 10²³ moléculas e tem massa de 18 g. A toupeira é uma contagem de partículas, não uma massa; a massa molar é a ponte entre a contagem e o equilíbrio."
  },
  "equations-stoich": {
    "spec": {
      "kind": "particles",
      "left": [
        {
          "atoms": [
            "H",
            "H"
          ],
          "count": 2
        },
        {
          "atoms": [
            "O",
            "O"
          ],
          "count": 1
        }
      ],
      "right": [
        {
          "atoms": [
            "O",
            "H",
            "H"
          ],
          "count": 2
        }
      ]
    },
    "caption": "2H₂ + O₂ → 2H₂O como partículas. Esquerda: duas moléculas de hidrogênio (quatro átomos de H) e uma molécula de oxigênio (dois átomos de O). À direita: duas moléculas de água, cada uma com um O e dois H – quatro H e dois O novamente. Os átomos são reorganizados, não criados; o coeficiente 2 dobra a contagem de MOLÉCULAS e é por isso que a contagem de átomos permanece inalterada."
  },
  "energy-changes": {
    "spec": {
      "kind": "energy-profile",
      "reaction": "H₂ + Cl₂ → 2HCl",
      "activation": 150,
      "delta": -185
    },
    "caption": "Perfil de reação para H₂ + Cl₂ → 2HCl, esquemático e sem escala. O eixo vertical é a energia; R marca os reagentes e P os produtos. O pico é o estado de transição e Eₐ é a energia de ativação – a barreira que uma colisão deve eliminar. P está abaixo de R, então os produtos têm menos entalpia: ΔH é negativo e a reação é exotérmica. A barreira é desenhada para mostrar a ideia, não como um valor medido."
  },
  "cells": {
    "spec": {
      "kind": "cell",
      "variant": "plant"
    },
    "caption": "Uma célula vegetal, esquemática e fora de escala. 1 núcleo, contendo o DNA; 2 citoplasma, onde acontecem muitas reações; 3 grandes vacúolos permanentes, preenchidos com seiva celular; 4 cloroplasto, contendo clorofila; 5 mitocôndrias, onde a respiração aeróbica libera energia; 6 parede celular de celulose, fora da membrana. A parede dá forma e sustentação; a membrana logo no seu interior é a barreira seletivamente permeável que controla o que entra e o que sai."
  },
  "photosynthesis": {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 10,
      "yMin": 0,
      "yMax": 8,
      "xLabel": "intensidade de luz",
      "yLabel": "taxa de fotossíntese",
      "points": [
        {
          "at": [
            0,
            0
          ]
        },
        {
          "at": [
            2,
            3
          ]
        },
        {
          "at": [
            4,
            5
          ]
        },
        {
          "at": [
            6,
            6
          ]
        },
        {
          "at": [
            8,
            6
          ]
        },
        {
          "at": [
            10,
            6
          ]
        }
      ]
    },
    "caption": "Taxa de fotossíntese em relação à intensidade da luz. Os pontos sobem enquanto a luz é limitante, depois achatam-se num patamar: além desse ponto, outro factor, como o dióxido de carbono ou a temperatura, está a definir o limite máximo."
  },
  "circle-area-arc":   {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 90,
      "slices": 4,
      "label": "quarto",
      "showDegrees": false
    },
    "caption": "Um setor é uma fração do círculo inteiro. Um setor de 90° é um quarto da área e um quarto da circunferência: área = (90/360)πr², comprimento do arco = (90/360) × 2πr."
  },
  "work-power":   {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 5,
      "yMin": 0,
      "yMax": 12,
      "xLabel": "tempo (s)",
      "yLabel": "trabalho realizado (J)",
      "lines": [
        {
          "from": [
            0,
            0
          ],
          "to": [
            5,
            10
          ]
        }
      ]
    },
    "caption": "Potência é o trabalho realizado por segundo. Esta reta mostra 10 J transferidos em 5 s, então a potência é 2 W; a inclinação é a potência, e uma reta mais inclinada significaria o mesmo trabalho feito em menos tempo."
  },
  "sound-acoustics":   {
    "spec": {
      "kind": "wave",
      "cycles": 3,
      "amplitude": 42,
      "xLabel": "distância",
      "yLabel": "pressão",
      "markers": [
        {
          "at": 0.083,
          "label": "compressão"
        },
        {
          "at": 0.25,
          "label": "rarefação"
        }
      ]
    },
    "caption": "O som é uma onda de pressão: as partículas se aglomeram numa compressão e se afastam numa rarefação. A onda transporta energia pelo meio sem levar as partículas junto, por isso o padrão se move, mas o ar não."
  },
  "addition":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 7,
      "to": 12
    },
    "caption": "Comece em 7 e adicione 5. A seta move-se cinco lugares para a direita e aterra no 12. A adição é um movimento ao longo da linha, e o sinal do número define a direção."
  },
  "subtraction":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 12,
      "to": 7
    },
    "caption": "Comece em 12 e subtraia 5. A seta move-se cinco lugares para a esquerda e aterra em 7. Subtrair um número positivo é um movimento para a esquerda, e subtrair um número negativo inverte o sentido."
  },
  "division": {
    "spec": {"kind":"pie","sectorDegrees":120,"slices":3,"label":"12 ÷ 3 = 4","showDegrees":false},
    "caption": "O círculo inteiro vale 12, dividido em três partes iguais. Uma parte vale 4, logo 12 ÷ 3 = 4. A divisão pergunta quanto fica em cada grupo quando um todo é dividido igualmente."
  },
  "ratio": {
    "spec": {"kind":"pie","sectorDegrees":144,"slices":5,"label":"2 : 3","showDegrees":false},
    "caption": "O círculo é o todo, dividido em cinco partes iguais. Duas partes estão sombreadas e três não, portanto as partes sombreadas e não sombreadas estão na razão 2:3."
  },
  "rounding": {
    "spec": {"kind":"number-line","min":20,"max":30,"from":27,"to":30},
    "caption": "27 está a três unidades de 30 e a sete unidades de 20, por isso arredonda para 30. A dezena mais próxima é a extremidade do intervalo que está mais perto, não simplesmente o próximo número da sequência."
  },
  "standard-form": {
    "spec": {"kind":"flow","nodes":[{"id":"form","label":"3,2 × 10⁴","kind":"start"},{"id":"move","label":"mova a vírgula 4 casas","detail":"a potência de dez conta as casas"},{"id":"plain","label":"32,000","kind":"end"}],"edges":[{"from":"form","to":"move"},{"from":"move","to":"plain"}]},
    "caption": "Um número, duas formas. A potência de dez indica quanto a vírgula se desloca. Quatro casas positivas transformam 3,2 em 32.000. Uma potência negativa desloca a vírgula para a esquerda, o que resulta em um número pequeno."
  },
  "inequalities": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":1,"points":[{"at":[2,0.5],"label":"2","open":true}],"lines":[{"from":[2,0.5],"to":[6,0.5],"arrow":true,"label":"x > 2"}],"xLabel":"x"},
    "caption": "A seta marca todos os valores maiores que 2. O círculo aberto no 2 mostra que o próprio 2 não pertence ao conjunto. Um círculo preenchido incluiria esse valor."
  },
  "simultaneous": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,1],"to":[5,6],"label":"y = x + 1"},{"from":[0,5],"to":[5,0],"label":"y = -x + 5"}]},
    "caption": "Duas retas que se cruzam em (2, 3). Esse ponto pertence a ambas as retas, logo x = 2 e y = 3 resolvem as duas equações ao mesmo tempo. Nenhum outro ponto está em ambas as retas. Esse par é a única solução."
  },
  "sim-equations-quad": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":-1,"yMax":8,"xLabel":"x","yLabel":"y","curve":{"a":1,"b":-4,"c":3},"lines":[{"from":[0,-1],"to":[5,4],"label":"y = x - 1"}]},
    "caption": "A curva y = x² − 4x + 3 e a reta y = x − 1. Elas se encontram em dois pontos, (1, 0) e (4, 3). Ambos os pontos satisfazem as duas equações, portanto a resposta é o par de pares."
  },
  "functions": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":12,"xLabel":"x","yLabel":"f(x)","lines":[{"from":[0,1],"to":[5,11],"label":"f(x) = 2x + 1"}]},
    "caption": "O gráfico de f(x) = 2x + 1 desenhado contra x e f(x). Em x = 2 a saída é 5. Cada entrada tem exatamente um ponto na reta, que é o que torna a regra uma função."
  },
  "trig-ratios": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "Um triângulo retângulo com catetos 3 e 4 e hipotenusa 5. Estando no ângulo marcado, o lado oposto é 3 e o lado adjacente é 4. A tangente desse ângulo é 3/4."
  },
  "trig-identity": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,0],"to":[5,5],"label":"y = x"},{"from":[0,6],"to":[6,0],"label":"y = 6 − x"}]},
    "caption": "Dois gráficos do seno e cosseno do mesmo ângulo. Eles se cruzam onde sinθ = cosθ. Isso acontece a 45° no primeiro quadrante. O cruzamento é o ângulo onde ambos os valores são iguais. Há uma travessia em cada volta de 360°."
  },
  "circle-theorems": {
    "spec": {"kind":"circle","points":[{"angle":0,"label":"A"},{"angle":90,"label":"B"},{"angle":180,"label":"C"}],"chords":[[0,1],[1,2],[0,2]],"radii":[0,1],"angles":[{"at":"center","from":0,"to":1,"label":"2θ","radius":34},{"at":2,"from":0,"to":1,"label":"θ","radius":27}],"centerLabel":"O"},
    "caption": "Uma corda AB com os dois raios para A e B. O ângulo no centro O é marcado como 2θ. O ângulo em C, no mesmo arco, é marcado como θ. O ângulo central é o dobro do ângulo na borda."
  },
  "pythagoras": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "Os dois lados mais curtos são 3 e 4. A hipotenusa é o lado oposto ao ângulo reto e 3² + 4² = 5², então seu comprimento é 5. A imagem marca o lado desconhecido em vez de imprimir a resposta."
  },
  "angles-lines": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":5,"lines":[{"from":[0,2],"to":[5,2],"label":"paralelo"},{"from":[0,4],"to":[5,4]},{"from":[0.5,0.5],"to":[4.5,4.5],"label":"transversal"}],"points":[{"at":[2,2],"label":"45°"},{"at":[4,4],"label":"45°"}]},
    "caption": "Uma linha corta duas linhas paralelas. Os dois ângulos marcados ficam no mesmo canto em cada cruzamento, então ambos são 45°. Cantos iguais como este são a evidência de que as linhas permanecem paralelas."
  },
  "area-perimeter": {
    "spec": {"kind":"rectangle","widthParts":[{"units":5,"label":"5"}],"heightParts":[{"units":3,"label":"3"}]},
    "caption": "Um retângulo 5 por 3 tem área 15 unidades quadradas, encontradas pela multiplicação de suas linhas e colunas; seu perímetro é de 5 + 3 + 5 + 3 = 16 unidades. A área conta a superfície, o perímetro mede a borda e o desenho rotula ambos."
  },
  "volume": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":5,"lines":[{"from":[0,0],"to":[4,0],"label":"15 centímetros"},{"from":[4,0],"to":[4,3],"label":"15 centímetros"},{"from":[4,3],"to":[0,3]},{"from":[0,3],"to":[0,0]},{"from":[1,1],"to":[5,1],"label":"15 centímetros"},{"from":[5,1],"to":[5,4]},{"from":[5,4],"to":[1,4]},{"from":[1,4],"to":[1,1]},{"from":[0,0],"to":[1,1]},{"from":[4,0],"to":[5,1]},{"from":[4,3],"to":[5,4]},{"from":[0,3],"to":[1,4]}]},
    "caption": "Um cubóide com suas três arestas marcadas como 4 cm, 2 cm e 3 cm. Multiplicá-los dá 4 × 2 × 3 = 24 cm³, o número de cubos de 1 cm que o preenchem. Essa contagem é o espaço dentro da caixa."
  },
};

export function portuguesePlanFigure<T extends { readonly spec: FigureSpec; readonly caption: string }>(
  conceptId: string,
  figure: T | null | undefined,
): T | { readonly spec: FigureSpec; readonly caption: string } | null | undefined {
  if (!figure) return figure;
  return PORTUGUESE_PLAN_FIGURES[conceptId] ?? figure;
}
