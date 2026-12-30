import type { FigureSpec } from "./types";

/** Spanish versions of the plan figure shown beside the Spanish lesson audio.
 *  Geometry and numbers match the English plan figure; labels and the caption
 *  are machine translations. No native Spanish teacher has checked them. */
export const SPANISH_PLAN_FIGURES: Record<string, { readonly spec: FigureSpec; readonly caption: string }> = {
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
    "caption": "Cuatro filas de tres sillas, dibujadas como un rectángulo. Su área es 3 × 4 = 12, y al girar el mismo rectángulo de lado se obtiene 4 × 3, las mismas doce sillas, razón por la cual el orden de los factores no cambia el producto."
  },
  "negatives": {
    "spec": {
      "kind": "number-line",
      "min": -6,
      "max": 10,
      "from": 5,
      "to": 8
    },
    "caption": "Empiece en 5. Quitar −3 es eliminar un movimiento hacia la izquierda, por lo que el viaje va hacia la DERECHA hasta 8; la flecha no gira porque la señal sí lo hace."
  },
  "fractions": {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 270,
      "label": "3/4",
      "slices": 4
    },
    "caption": "Tres cuartos de un entero. El círculo es el 1. La parte sombreada son tres de sus cuatro sectores iguales. Un cuarto es una rebanada. Tres de ellos forman 3/4. Cuatro de ellos llenarían el círculo."
  },
  "fraction-ops": {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 240,
      "slices": 6,
      "label": "2/3 = 4/6",
      "showDegrees": false
    },
    "caption": "Dos tercios, cortados en sextos: la misma cantidad sombreada son cuatro de las seis rebanadas iguales, porque al cortar cada tercio por la mitad se duplica la cantidad y se reduce a la mitad el tamaño. Entonces 2/3 = 4/6, y ahora se le puede sumar 5/6 directamente, porque ambos se cuentan en sextos."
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
    "caption": "Un rectángulo de 6 por 6 tiene área 36: 6 × 6 = 36, por lo que 6 es factor de 36 dos veces. Otros pares de factores son 1×36, 2×18, 3×12 y 4×9; cada par se multiplica hasta 36 y la factorización prima es 2² × 3²."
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
          "label": "índices primero",
          "detail": "2² = 4"
        },
        {
          "id": "multiply",
          "label": "luego multiplica",
          "detail": "4 × 4 = 16"
        },
        {
          "id": "add",
          "label": "luego agrega",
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
    "caption": "BIDMAS es un orden, no una lista: la misma expresión da 19 cuando el índice se evalúa primero, luego se multiplica y se suma al final. Cambiar ese orden da una respuesta diferente, razón por la cual la secuencia se dibuja de izquierda a derecha en la página."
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
    "caption": "Un cuadrado de lado x tiene área x²: x × x = x². Multiplicar potencias de la misma base suma los índices, mientras que una potencia de una potencia los multiplica."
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
    "caption": "3(x + 4) como área: tres filas, cada una con una x y un 4. Las celdas dicen 3x y 12; el 12 es el término que se omite cuando alguien escribe 3x + 4."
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
    "caption": "(x + 3)(x + 2) dibujado como cuatro lechos: x², 2x, 3x y 6. El término medio de la respuesta son los dos lechos cruzados sumados, y dejando uno de ellos fuera es exactamente como aparece x² + 6."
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
    "caption": "3x + 5 = 20 como balanza: tres bolsas y cinco pesas contra veinte pesas. Saque los mismos cinco de ambos recipientes y las tres bolsas quedarán con quince, por lo que una bolsa tiene cinco."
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
    "caption": "y = 2x + 1 trazado: desde (0, 1) cada paso de 1 va 2 hacia arriba, por lo que los puntos se ubican en una línea recta. Una oscilación en la línea sería un error aritmético en la tabla, no un descubrimiento."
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
    "caption": "y = 2x − 1 con el triángulo subida/corrida dibujado en él: 2 de ancho y 4 de arriba, por lo que el gradiente es 4 ÷ 2 = 2. La línea se encuentra con el eje vertical en c, un paso por debajo de cero; ese es el número después de la x, no el lugar donde cruza el otro eje."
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
    "caption": "y = x² + 5x + 6 extraído de sus propios coeficientes: cruza el eje horizontal en −2 y −3, las dos raíces que da la factorización, y gira sobre la línea discontinua exactamente a medio camino entre ellas. Un par de respuestas sin tal cruce es un par en el que el álgebra se equivocó."
  },
  "surds": {
    "spec": {
      "kind": "surd-square",
      "total": 50,
      "parts": 25
    },
    "caption": "Un cuadrado de área 50 cortado en 25 cuadrados iguales: cada cuadrado pequeño tiene área 2, por lo que su lado es √2, y el cuadrado grande tiene cinco de ellos en cada arista. Por eso √50 = 5√2 — la raíz es la arista del cuadrado dibujado."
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
    "caption": "x² + 6x dibujado como una forma: el cuadrado x por x más dos tiras de 3 por x (3x cada una), con una muesca donde no se juntan. El 9 marcado es la esquina que lo cierra, por lo que x² + 6x + 9 = (x + 3)²."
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
    "caption": "Una gráfica de corriente-voltaje para una resistencia fija: la línea pasa por el origen y es recta, por lo que V es proporcional a I. El gradiente de esta línea es la resistencia (8 V ÷ 4 A = 2 Ω)."
  },
  "moles-calcs": {
    "spec": {
      "kind": "chem",
      "variant": "mole"
    },
    "caption": "Un mol de agua contiene 6,02 × 10²³ moléculas y tiene una masa de 18 g. El mol es un recuento de partículas, no una masa; La masa molar es el puente entre el conteo y la balanza."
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
    "caption": "2H₂ + O₂ → 2H₂O como partículas. Izquierda: dos moléculas de hidrógeno (cuatro átomos de H) y una molécula de oxígeno (dos átomos de O). Derecha: dos moléculas de agua, cada una con un O y dos H, cuatro H y dos O nuevamente. Los átomos se reorganizan, no se crean; el coeficiente 2 duplica el recuento de MOLÉCULAS y es por eso que el recuento de átomos no cambia."
  },
  "energy-changes": {
    "spec": {
      "kind": "energy-profile",
      "reaction": "H₂ + Cl₂ → 2HCl",
      "activation": 150,
      "delta": -185
    },
    "caption": "Perfil de reacción para H₂ + Cl₂ → 2HCl, esquemático y no a escala. El eje vertical es la energía; R marca los reactivos y P los productos. El pico es el estado de transición y Eₐ es la energía de activación: la barrera que debe superar una colisión. P está por debajo de R, por lo que los productos tienen menos entalpía: ΔH es negativo y la reacción es exotérmica. La barrera se dibuja para mostrar la idea, no como un valor medido."
  },
  "cells": {
    "spec": {
      "kind": "cell",
      "variant": "plant"
    },
    "caption": "Una célula vegetal, esquemática y no a escala. 1 núcleo, que contiene el ADN; 2 citoplasma, donde ocurren muchas reacciones; 3 grandes vacuolas permanentes, llenas de savia celular; 4 cloroplasto, que contiene clorofila; 5 mitocondria, donde la respiración aeróbica libera energía; 6 pared celular de celulosa, fuera de la membrana. La pared da forma y soporte; la membrana que se encuentra justo dentro es la barrera selectivamente permeable que controla lo que entra y sale."
  },
  "photosynthesis": {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 10,
      "yMin": 0,
      "yMax": 8,
      "xLabel": "intensidad de la luz",
      "yLabel": "tasa de fotosíntesis",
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
    "caption": "Tasa de fotosíntesis frente a la intensidad de la luz. Los puntos se elevan mientras la luz es limitada, luego se aplanan hasta llegar a una meseta: más allá de ese punto, otro factor, como el dióxido de carbono o la temperatura, está fijando el techo."
  },
  "circle-area-arc":   {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 90,
      "slices": 4,
      "label": "cuarto",
      "showDegrees": false
    },
    "caption": "Un sector es una fracción del círculo completo. Un sector de 90° es un cuarto del área y un cuarto de la circunferencia: área = (90/360)πr², longitud de arco = (90/360) × 2πr."
  },
  "work-power":   {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 5,
      "yMin": 0,
      "yMax": 12,
      "xLabel": "tiempo (s)",
      "yLabel": "trabajo realizado (J)",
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
    "caption": "La potencia es el trabajo realizado por segundo. Esta recta muestra 10 J transferidos en 5 s, así que la potencia es 2 W; la pendiente es la potencia, y una recta más empinada significaría que el mismo trabajo se hace en menos tiempo."
  },
  "sound-acoustics":   {
    "spec": {
      "kind": "wave",
      "cycles": 3,
      "amplitude": 42,
      "xLabel": "distancia",
      "yLabel": "presión",
      "markers": [
        {
          "at": 0.083,
          "label": "compresión"
        },
        {
          "at": 0.25,
          "label": "rarefacción"
        }
      ]
    },
    "caption": "El sonido es una onda de presión: las partículas se juntan en una compresión y se separan en una rarefacción. La onda transporta energía por el medio sin llevarse las partículas, por eso el patrón se mueve pero el aire no."
  },
  "addition":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 7,
      "to": 12
    },
    "caption": "Empieza en 7 y suma 5. La flecha se mueve cinco lugares a la derecha y aterriza en 12. La suma es un movimiento a lo largo de la línea, y el signo del número establece la dirección."
  },
  "subtraction":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 12,
      "to": 7
    },
    "caption": "Empieza en 12 y resta 5. La flecha se mueve cinco lugares a la izquierda y aterriza en 7. Restar un número positivo es un movimiento hacia la izquierda, y restar un número negativo lo hace girar."
  },
  "division": {
    "spec": {"kind":"pie","sectorDegrees":120,"slices":3,"label":"12 ÷ 3 = 4","showDegrees":false},
    "caption": "El círculo completo es 12, cortado en tres rebanadas iguales. Una rebanada es 4, por lo que 12 ÷ 3 = 4. La división pregunta cuánto hay en un grupo cuando un todo se divide equitativamente."
  },
  "ratio": {
    "spec": {"kind":"pie","sectorDegrees":144,"slices":5,"label":"2 : 3","showDegrees":false},
    "caption": "El círculo es el todo, dividido en cinco partes iguales. Dos partes están sombreadas y tres no, por lo que la proporción entre las partes sombreadas y las no sombreadas es de 2:3."
  },
  "rounding": {
    "spec": {"kind":"number-line","min":20,"max":30,"from":27,"to":30},
    "caption": "27 se sitúa a tres lugares de 30 y a siete lugares de 20, por lo que se redondea a 30. La decena más cercana es el extremo más próximo del intervalo, no simplemente el siguiente número."
  },
  "standard-form": {
    "spec": {"kind":"flow","nodes":[{"id":"form","label":"3.2 × 10⁴","kind":"start"},{"id":"move","label":"mueve el punto 4 lugares","detail":"la potencia de diez cuenta los lugares"},{"id":"plain","label":"32,000","kind":"end"}],"edges":[{"from":"form","to":"move"},{"from":"move","to":"plain"}]},
    "caption": "Un número, dos formas. La potencia de diez indica cuánto se desplaza el punto. Cuatro lugares positivos convierten 3.2 en 32,000. Una potencia negativa desplaza el punto hacia la izquierda, lo que resulta en un número pequeño."
  },
  "inequalities": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":1,"points":[{"at":[2,0.5],"label":"2","open":true}],"lines":[{"from":[2,0.5],"to":[6,0.5],"arrow":true,"label":"x > 2"}],"xLabel":"x"},
    "caption": "La flecha marca todos los valores mayores que 2. El círculo abierto en 2 muestra que 2 no forma parte del conjunto. Un círculo relleno lo incluiría."
  },
  "simultaneous": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,1],"to":[5,6],"label":"y = x + 1"},{"from":[0,5],"to":[5,0],"label":"y = -x + 5"}]},
    "caption": "Dos rectas que se cruzan en (2, 3). Ese punto pertenece a ambas rectas, por lo que x = 2 y y = 3 resuelven ambas ecuaciones a la vez. Ningún otro punto está en ambas rectas. Este par es la única solución."
  },
  "sim-equations-quad": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":-1,"yMax":8,"xLabel":"x","yLabel":"y","curve":{"a":1,"b":-4,"c":3},"lines":[{"from":[0,-1],"to":[5,4],"label":"y = x - 1"}]},
    "caption": "La curva y = x² − 4x + 3 y la recta y = x − 1. Se cortan en dos puntos, (1, 0) y (4, 3). Ambos puntos satisfacen ambas ecuaciones, por lo que la solución es el par de puntos."
  },
  "functions": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":12,"xLabel":"x","yLabel":"f(x)","lines":[{"from":[0,1],"to":[5,11],"label":"f(x) = 2x + 1"}]},
    "caption": "La gráfica de f(x) = 2x + 1 dibujada contra x y f(x). En x = 2 la salida es 5. Cada entrada tiene exactamente un punto en la recta, que es lo que hace que la regla sea una función."
  },
  "trig-ratios": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "Un triángulo rectángulo con catetos 3 y 4 e hipotenusa 5. Parado en el ángulo marcado, el lado opuesto es 3 y el lado adyacente es 4. La tangente de ese ángulo es 3/4."
  },
  "trig-identity": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,0],"to":[5,5],"label":"y = x"},{"from":[0,6],"to":[6,0],"label":"y = 6 − x"}]},
    "caption": "Dos gráficas del seno y coseno del mismo ángulo. Se cruzan donde sinθ = cosθ. Eso sucede a 45° en el primer cuadrante. El cruce es el ángulo donde ambos valores son iguales. Hay un cruce en cada giro de 360°."
  },
  "circle-theorems": {
    "spec": {"kind":"circle","points":[{"angle":0,"label":"A"},{"angle":90,"label":"B"},{"angle":180,"label":"C"}],"chords":[[0,1],[1,2],[0,2]],"radii":[0,1],"angles":[{"at":"center","from":0,"to":1,"label":"2θ","radius":34},{"at":2,"from":0,"to":1,"label":"θ","radius":27}],"centerLabel":"O"},
    "caption": "Una cuerda AB con los dos radios hacia A y B. El ángulo en el centro O está marcado como 2θ. El ángulo en C, en el mismo arco, está marcado con θ. El ángulo central es el doble del ángulo en el borde."
  },
  "pythagoras": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "Los dos lados más cortos son 3 y 4. La hipotenusa es el lado opuesto al ángulo recto y 3² + 4² = 5², por lo que su longitud es 5. La imagen marca el lado desconocido en lugar de imprimir la respuesta."
  },
  "angles-lines": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":5,"lines":[{"from":[0,2],"to":[5,2],"label":"paralelo"},{"from":[0,4],"to":[5,4]},{"from":[0.5,0.5],"to":[4.5,4.5],"label":"transversal"}],"points":[{"at":[2,2],"label":"45°"},{"at":[4,4],"label":"45°"}]},
    "caption": "Una recta corta dos rectas paralelas. Los dos ángulos marcados se encuentran en la misma esquina en cada cruce, por lo que ambos son 45°. Esquinas iguales como esta son la evidencia de que las líneas permanecen paralelas."
  },
  "area-perimeter": {
    "spec": {"kind":"rectangle","widthParts":[{"units":5,"label":"5"}],"heightParts":[{"units":3,"label":"3"}]},
    "caption": "Un rectángulo 5 por 3 tiene un área de 15 unidades cuadradas, que se calcula multiplicando sus filas y columnas; su perímetro es de 5 + 3 + 5 + 3 = 16 unidades. El área cuenta la superficie, el perímetro mide el borde y el dibujo etiqueta ambos."
  },
  "volume": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":5,"lines":[{"from":[0,0],"to":[4,0],"label":"15cm"},{"from":[4,0],"to":[4,3],"label":"15cm"},{"from":[4,3],"to":[0,3]},{"from":[0,3],"to":[0,0]},{"from":[1,1],"to":[5,1],"label":"15cm"},{"from":[5,1],"to":[5,4]},{"from":[5,4],"to":[1,4]},{"from":[1,4],"to":[1,1]},{"from":[0,0],"to":[1,1]},{"from":[4,0],"to":[5,1]},{"from":[4,3],"to":[5,4]},{"from":[0,3],"to":[1,4]}]},
    "caption": "Un cuboide con sus tres aristas etiquetadas como 4 cm, 2 cm y 3 cm. Multiplicándolos da 4 × 2 × 3 = 24 cm³, la cantidad de cubos de 1 cm que lo llenan. Ese recuento es el espacio dentro de la caja."
  },
};

export function spanishPlanFigure<T extends { readonly spec: FigureSpec; readonly caption: string }>(
  conceptId: string,
  figure: T | null | undefined,
): T | { readonly spec: FigureSpec; readonly caption: string } | null | undefined {
  if (!figure) return figure;
  return SPANISH_PLAN_FIGURES[conceptId] ?? figure;
}
