import type { FrameFigure } from "./lesson-frame-figures";

/** Spanish frame drawings for the 24 Spanish lessons. Labels and
 *  screen-reader descriptions are machine translations; geometry, weights and
 *  numbers match the English frame exactly. Labels stay short so they fit
 *  inside a 320 px frame. No native Spanish teacher has checked them. */
export const SPANISH_FRAME_FIGURES: Record<string, FrameFigure> = {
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
    "description": "Dos precios uno al lado del otro. £40 se convierten en £34 y £400 se convierten en £340. El recorte es la misma parte de cada precio. Los precios iniciales no son los mismos."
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
    "description": "Una barra cortada en dos partes, 3x y 4. La barra entera es 3x + 4, por lo que el 4 es parte de la longitud y no se puede soltar."
  },
  "sound-acoustics": {
    "spec": {
      "kind": "frame-wave",
      "traces": [
        {
          "label": "tono bajo",
          "cycles": 2
        },
        {
          "label": "tono alto",
          "cycles": 6
        }
      ]
    },
    "description": "Dos huellas del mismo ancho. En el de arriba caben dos ondas y en el de abajo seis. Más ondas en el mismo espacio significan una frecuencia más alta y un tono más alto."
  },
  "gravity-fields": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 radio",
          "value": "9.8 N",
          "weight": 1
        },
        {
          "label": "2 radios",
          "value": "2.5 N",
          "weight": 0.25
        }
      ]
    },
    "description": "El peso de un kilogramo a dos distancias del centro de la Tierra. En 1 radio son 9,8 newtons. En 2 radios son aproximadamente 2,5 newtons, una cuarta parte. Las barras muestran los dos pesos a escala."
  },
  "astrophysics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 pieza",
          "value": "100×",
          "weight": 1
        },
        {
          "label": "10 piezas",
          "value": "1×",
          "weight": 0.01
        }
      ]
    },
    "description": "Una estrella de 1 pc es 100 veces más brillante que la misma estrella de 10 pc. La distancia más cercana proporciona 100 veces el brillo; a 10 pc el brillo es 1×, porque el brillo cae con el cuadrado de la distancia."
  },
  "momentum": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "antes",
          "value": "6kgm/s",
          "weight": 1
        },
        {
          "label": "después",
          "value": "6kgm/s",
          "weight": 1
        }
      ]
    },
    "description": "Momento antes y después de una colisión. Ambas barras muestran 6 kg m/s, por lo que tienen la misma longitud: en un sistema cerrado el momento total no cambia."
  },
  "photosynthesis": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "luz tenue",
          "value": "lento",
          "weight": 0.3
        },
        {
          "label": "más brillante",
          "value": "más rápido",
          "weight": 0.7
        },
        {
          "label": "muy brillante",
          "value": "sin cambios",
          "weight": 0.7
        }
      ]
    },
    "description": "La tasa de fotosíntesis a medida que la luz se vuelve más brillante. Al principio sube, luego deja de subir: algo más, como el dióxido de carbono o la temperatura, es ahora el factor limitante."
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
          "value": "lo más rápido",
          "weight": 1
        },
        {
          "label": "80 °C",
          "value": "ninguno",
          "weight": 0.02
        }
      ]
    },
    "description": "La velocidad de una reacción enzimática a 10 °C, 37 °C y 80 °C. Es lento cuando hace frío, más rápido a 37 °C, cerca de la temperatura corporal, y ninguno a 80 °C porque el sitio activo se desnaturaliza con el calor."
  },
  "diffusion": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "camino corto",
          "value": "rápido",
          "weight": 1
        },
        {
          "label": "largo camino",
          "value": "lento",
          "weight": 0.2
        }
      ]
    },
    "description": "La misma sustancia difundiéndose en una distancia corta y larga. Cuanto más corta sea la distancia, más rápido será el movimiento neto."
  },
  "respiration": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "con oxigeno",
          "value": "30 ATP",
          "weight": 1
        },
        {
          "label": "sin oxigeno",
          "value": "2 ATP",
          "weight": 0.07
        }
      ]
    },
    "description": "Energía capturada de una molécula de glucosa. La respiración aeróbica produce alrededor de 30 ATP. Sin oxígeno produce 2 ATP, porque la degradación se detiene antes de tiempo. Las barras muestran ambas cantidades a escala."
  },
  "circle-geometry-adv": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "en el centro",
          "value": "80°",
          "weight": 1
        },
        {
          "label": "en el borde",
          "value": "40°",
          "weight": 0.5
        }
      ]
    },
    "description": "Dos ángulos en el mismo arco. El ángulo en el centro es de 80 grados. El ángulo en el borde es de 40 grados, exactamente la mitad."
  },
  "proportional-graphs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "4 bolígrafos",
          "value": "£6",
          "weight": 0.5
        },
        {
          "label": "8 bolígrafos",
          "value": "£12",
          "weight": 1
        }
      ]
    },
    "description": "El doble de bolígrafos cuesta el doble. 4 bolígrafos cuestan £6 y 8 bolígrafos cuestan £12. La tasa sigue siendo la misma, que es lo que significa proporción directa."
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
          "label": "agua",
          "value": "3 partes",
          "weight": 0.6
        }
      ]
    },
    "description": "Una mezcla de 2 partes de ácido y 3 partes de agua. El total son 5 partes, por lo que el ácido es dos quintos y el agua tres quintos. Las barras muestran las 2 partes y las 3 partes a escala."
  },
  "circle-area-arc": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 90,
      "angleLabel": "90°",
      "noteLabel": "cuarto del circulo"
    },
    "description": "Un círculo con una cuarta parte marcada. Un corte de 90 grados es un cuarto de 360, por lo que su arco es un cuarto de la circunferencia y su área es un cuarto del área del círculo."
  },
  "equations-stoich": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "H₂",
          "value": "2 moles",
          "weight": 0.66
        },
        {
          "label": "O₂",
          "value": "1mol",
          "weight": 0.33
        },
        {
          "label": "H₂O",
          "value": "2 moles",
          "weight": 0.66
        }
      ]
    },
    "description": "La relación en 2H₂ + O₂ da 2H₂O. 2 moles de hidrógeno necesitan 1 mol de oxígeno y se obtienen 2 moles de agua. Los coeficientes son la relación de cantidades."
  },
  "algorithms-sort": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "8 artículos",
          "value": "28 compara",
          "weight": 0.23
        },
        {
          "label": "16 artículos",
          "value": "120 compara",
          "weight": 1
        }
      ]
    },
    "description": "Comparaciones que realiza una clasificación de burbujas a medida que crece la lista. 8 artículos requieren 28 comparaciones. Para 16 elementos se necesitan 120. Duplicar la lista aproximadamente cuadriplica el trabajo."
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
    "description": "Un conjunto de lecturas con un único valor atípico alto. La mediana se queda en 12, en la mitad del grupo. La media aumenta a 21, impulsada por el valor atípico."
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
    "description": "La fuerza sobre un cable en un campo magnético se duplica cuando la corriente se duplica. 2 A da fuerza F y 4 A da 2F, porque la fuerza es proporcional a la corriente."
  },
  "thermal-physics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "aluminio",
          "value": "900",
          "weight": 0.22
        },
        {
          "label": "agua",
          "value": "4200",
          "weight": 1
        }
      ]
    },
    "description": "Capacidad calorífica específica en julios por kilogramo por grado. El aluminio necesita 900 julios para calentar un kilogramo un grado. El agua necesita 4200, por lo que el agua se calienta lentamente."
  },
  "pressure-fluids": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 m de profundidad",
          "value": "10 kPa",
          "weight": 0.33
        },
        {
          "label": "3 m de profundidad",
          "value": "30 kPa",
          "weight": 1
        }
      ]
    },
    "description": "La presión en el agua aumenta con la profundidad. A un metro el agua suma unos 10 kilopascales. A los tres metros suma unos 30, porque arriba hay tres veces más agua."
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
    "description": "El mismo empujón de más de 3 metros. Una fuerza de 20 N realiza 60 J de trabajo. 40 N sobre la misma distancia hacen el doble de trabajo, 120 J. Las barras muestran los dos valores de trabajo a escala."
  },
  "light-optics": {
    "spec": {
      "kind": "optics-ray",
      "incidentDegrees": 30,
      "refractedDegrees": 22,
      "topLabel": "aire",
      "bottomLabel": "agua"
    },
    "description": "Un rayo en el aire toca la superficie del agua a 30 grados de la normal. Se inclina hacia lo normal en el agua, unos 22 grados, porque la luz viaja más lentamente en el agua que en el aire."
  },
  "newton-laws": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "2 kilos",
          "value": "4 N",
          "weight": 0.5
        },
        {
          "label": "4 kilos",
          "value": "8 N",
          "weight": 1
        }
      ]
    },
    "description": "La misma aceleración, 2 m/s², para dos masas. 2 kg necesitan 4 N. 4 kg necesitan 8 N, porque la fuerza es proporcional a la masa. Las barras muestran las fuerzas de 2 kg y 4 kg a escala."
  },
  "energy-conservation": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "en la cima",
          "value": "490 J",
          "weight": 1
        },
        {
          "label": "en el suelo",
          "value": "490 J",
          "weight": 1
        }
      ]
    },
    "description": "Una caja de diez kilogramos sostenida a cinco metros de altura tiene aproximadamente 490 julios de energía potencial gravitacional. Sin resistencia del aire, eso se convierte en 490 julios de energía cinética justo antes de aterrizar."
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
    "description": "Las olas en el mismo medio mantienen la misma velocidad. A 6 m/s, una onda de 1 Hz tiene una longitud de onda de 6 m. Una onda de 2 Hz tiene una longitud de onda de 3 m. Cada frecuencia se muestra frente a su longitud de onda."
  },
  "atoms-nucleus": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "protones",
          "value": "6",
          "weight": 0.75
        },
        {
          "label": "neutrones",
          "value": "8",
          "weight": 1
        }
      ]
    },
    "description": "Un núcleo de carbono 14. 6 protones dan el elemento carbono. 8 neutrones suman masa, por lo que el número de masa es 14. Las longitudes de las barras muestran los 6 protones y los 8 neutrones en el mismo núcleo."
  },
  "em-induction": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "primario",
          "value": "12 V",
          "weight": 0.5
        },
        {
          "label": "secundario",
          "value": "24 V",
          "weight": 1
        }
      ]
    },
    "description": "Un transformador ideal con el doble de vueltas en la bobina secundaria. 12 V en el primario dan 24 V en el secundario. En un transformador ideal, el voltaje sigue la relación de vueltas. Las barras muestran los dos voltajes a escala."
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
    "description": "La cantidad de PIN de 4 y 6 dígitos que podría probar un ataque de fuerza bruta. 4 dígitos dan 10.000 combinaciones. Seis dígitos dan 1.000.000, que es cien veces más, por lo que las barras difieren enormemente en longitud."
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
    "description": "Un programa toma dos entradas, 2 y 3, las suma y devuelve 5. La barra muestra el 2 y el 3 unidos, y el 5 de arriba es la salida."
  },
  "recursion": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "n = 3",
          "value": "3 llamadas",
          "weight": 0.6
        },
        {
          "label": "n = 5",
          "value": "5 llamadas",
          "weight": 1
        }
      ]
    },
    "description": "Un factorial recursivo se llama a sí mismo una vez por cada paso hasta el caso base. Para n = 3 realiza tres llamadas. Para n = 5 son cinco. Cada llamada espera en la pila de llamadas hasta que regresa el caso base."
  },
  "databases-sql": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "todas las filas",
          "value": "100",
          "weight": 1
        },
        {
          "label": "emparejado",
          "value": "12",
          "weight": 0.12
        }
      ]
    },
    "description": "Una consulta SELECT sobre una tabla de 100 registros. La cláusula WHERE mantiene sólo las 12 filas que coinciden con su prueba. La consulta devuelve esas 12 filas, no la tabla completa. Las barras muestran 100 filas y 12 coincidentes."
  },
  "ai-basics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "capacitación",
          "value": "80",
          "weight": 0.8
        },
        {
          "label": "prueba",
          "value": "20",
          "weight": 0.2
        }
      ]
    },
    "description": "Una división común de 100 ejemplos etiquetados. 80 van a entrenar el modelo. 20 son retenidos para probarlo en ejemplos que nunca antes había visto. Las barras muestran el 80 y el 20 a escala."
  },
  "networks": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "encabezamiento",
        "datos"
      ],
      "weights": [
        0.4,
        0.6
      ],
      "total": "paquete"
    },
    "description": "Un paquete de datos enviado a través de una red. El encabezado lleva la dirección de origen, la dirección de destino y el número de secuencia. Los datos son la parte del mensaje que se transmite."
  },
  "loops": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 a 4",
          "value": "4 vueltas",
          "weight": 0.5
        },
        {
          "label": "1 a 8",
          "value": "8 vueltas",
          "weight": 1
        }
      ]
    },
    "description": "Un bucle for que va del 1 al 4 realiza 4 iteraciones. Correr del 1 al 8 da 8 vueltas. Cada vuelta es una pasada por el cuerpo del bucle. Las barras muestran los giros 4 y 8 a escala."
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
    "description": "Una página web construida a partir de tres partes. HTML da la estructura. CSS da la apariencia. JavaScript proporciona el comportamiento, para que la página pueda responder al usuario."
  },
  "functions-code": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "cuadrado 3",
          "value": "9",
          "weight": 0.36
        },
        {
          "label": "cuadrado 5",
          "value": "25",
          "weight": 1
        }
      ]
    },
    "description": "La misma función cuadrada llamada dos veces. Una llamada toma 3 y devuelve 9. Otra toma 5 y devuelve 25. La función escribe los pasos una vez y funciona para cada argumento."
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
    "description": "Una variable denominada puntaje comienza en 3. La declaración puntaje = puntaje + 2 suma 2, por lo que la variable ahora contiene 5. La barra une el valor anterior y la cantidad agregada."
  },
  "place-value": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "cientos",
          "value": "400",
          "weight": 1
        },
        {
          "label": "decenas",
          "value": "50",
          "weight": 0.125
        },
        {
          "label": "unos",
          "value": "2",
          "weight": 0.04
        }
      ]
    },
    "description": "El número 452 dividido por valor posicional, dibujado a escala. La columna de las centenas contiene 400, la columna de las decenas contiene 50 y la columna de las unidades contiene 2. Cada columna es diez veces el valor de la columna de su derecha, por lo que las partes se unen para formar 452."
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
    "description": "Dos matrices que usan filas de 4. 3 filas de 4 suman 12. 5 filas de 4 suman 20. Cada fila extra suma 4 al producto."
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
    "description": "Redondear dos números a la decena más cercana. El número 43 está a tres de 40, por lo que se redondea hacia abajo a 40. El número 47 está a tres de 50, por lo que se redondea a 50."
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
    "description": "El mismo comienza con dos cantidades diferentes quitadas. Toma 19 de 52 y la diferencia es 33. Toma 29 de 52 y la diferencia es 23. Quitando diez más, quedan diez menos."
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
    "description": "Los mismos 12 compartían dos caminos. Dividir 12 en 4 grupos iguales da 3 en cada uno. Dividir 12 en 3 grupos iguales da 4 en cada uno. Un divisor mayor genera una porción menor."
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
    "description": "Mantener un sumando fijo mientras el otro crece. 20 + 30 es 50. 20 + 40 es 60. Sumar 10 más a un sumando suma 10 a la suma."
  },
  "quadratic-graphs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "primera raíz",
          "value": "1",
          "weight": 0.33
        },
        {
          "label": "segunda raíz",
          "value": "3",
          "weight": 1
        }
      ]
    },
    "description": "La gráfica de y = x al cuadrado menos 4x más 3 cruza el eje x en dos raíces. Una raíz está en x = 1. La otra está en x = 3. La curva es simétrica con respecto a la recta x = 2, donde su punto más bajo es (2, menos 1)."
  },
  "bearings": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 60,
      "angleLabel": "060°",
      "noteLabel": "en el sentido de las agujas del reloj desde el norte"
    },
    "description": "Un rumbo medido desde la línea norte. Gire en el sentido de las agujas del reloj desde el norte sesenta grados y estará orientado hacia el rumbo 060. Un rumbo siempre se escribe con tres cifras y siempre está por debajo de 360."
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
    "description": "Un punto en la bisectriz perpendicular de dos puntos A y B. Está a la misma distancia de cada uno, aquí 5 cm. Cada punto de la bisectriz es equidistante de A y B. Las barras muestran los 5 cm hasta cada punto."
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
    "description": "Valores sucesivos de una iteración, dibujados a escala con un límite de cinco. Comience en x0 = 1 con x siguiente = (x + 5) / 2. Los primeros tres valores son 3, 4 y 4,5. Se acercan cada vez más a 5."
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
    "description": "Dos ejemplos de una afirmación: la suma de dos números enteros consecutivos siempre es impar. 4 + 5 es 9. 7 + 8 es 15. El álgebra lo muestra para cada caso: n + (n + 1) = 2n + 1, que es impar."
  },
  "growth-decay": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "año 0",
          "value": "2000",
          "weight": 1
        },
        {
          "label": "año 4",
          "value": "1312",
          "weight": 0.656
        }
      ]
    },
    "description": "Una población de 2.000 habitantes cae un diez por ciento cada año, considerada a escala. Multiplique por 0,9 cuatro veces y obtendrá aproximadamente 1312. Las barras muestran el año 0 en 2000 y el año 4 en 1312."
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
    "description": "El área de un triángulo con lados 6 y 8 alrededor del ángulo dado, usando la mitad de un seno C. A 30° el área es 12 cm². A 90° son 24 cm², el doble."
  },
  "binomial": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "término x²",
          "value": "6",
          "weight": 0.5
        },
        {
          "label": "término x",
          "value": "12",
          "weight": 1
        }
      ]
    },
    "description": "Desarrollar (x + 2) al cubo da x al cubo más 6 x al cuadrado más 12 x más 8. Las barras comparan dos coeficientes, 6 y 12, dibujados a escala. Provienen de la fila tres del triángulo de Pascal, 1 3 3 1, multiplicado por las potencias de 2."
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
    "description": "Proporción directa con constante de proporcionalidad 2.5. Cuando x es 2, y es 5. Cuando x es 4, y es 10. Al duplicar x se duplica y, por lo que las barras se dibujan a escala."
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
    "description": "El área más pequeña y más grande posible de un rectángulo mide 5 cm por 4 cm, redondeada al centímetro más cercano. Los límites inferiores dan 4,5 por 3,5, que son 15,75 centímetros cuadrados. Los límites superiores dan 5,5 por 4,5, que es 24,75."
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
    "description": "La fracción algebraica x sobre x menos 2, dividida por 3 sobre x menos 2, se simplifica a x sobre 3. Ponga x = 6 y el valor es 2. Ponga x = 9 y el valor es 3. El valor x = 2 se excluye, porque haría que el denominador fuera cero."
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
    "description": "Ochenta libras repartidas en una proporción de 3 a 5. Hay 8 partes en total, por lo que cada parte cuesta £10. 3 partes suman £30 y 5 partes suman £50. Las barras muestran las dos acciones a escala."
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
    "description": "Los determinantes de dos matrices de dos por dos. La matriz A tiene las filas 2, 1 y 0, 3, por lo que su determinante es 2 por 3 menos 1 por 0, que es 6. La matriz B mantiene la fila superior 2, 1 y tiene la fila inferior 0, 4, por lo que su determinante es 2 por 4 menos 0, que es 8. Las barras comparan los dos valores a escala."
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
    "description": "El gradiente de y = x al cuadrado en dos puntos. La derivada es 2x. En x = 2 el gradiente es 4. En x = 4 el gradiente es 8. Las barras muestran los dos gradientes a escala."
  },
  "logs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "log₂ 8",
          "value": "3",
          "weight": 0.75
        },
        {
          "label": "log₂ 16",
          "value": "4",
          "weight": 1
        }
      ]
    },
    "description": "Un logaritmo pregunta qué potencia de la base da el número. Base dos: dos al cubo es 8, por lo que log en base dos de 8 es 3. Dos elevado al cuarto es 16, por lo que log en base dos de 16 es 4."
  },
  "financial-maths": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "simple",
          "value": "£900",
          "weight": 0.8215
        },
        {
          "label": "compuesto",
          "value": "£1095.56",
          "weight": 1
        }
      ]
    },
    "description": "Quinientas libras al cuatro por ciento durante veinte años. El interés simple suma veinte libras cada año, lo que da un total de 900 libras. El interés compuesto se multiplica por 1,04 cada año, lo que da 1.095,56 libras después de veinte años."
  },
  "calculus-int": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "exacto",
          "value": "2.67",
          "weight": 0.89
        },
        {
          "label": "trapecio",
          "value": "3",
          "weight": 1
        }
      ]
    },
    "description": "El área bajo y = x al cuadrado de 0 a 2. La integral exacta es 8 dividido por 3, aproximadamente 2,67. La regla del trapecio con dos franjas de ancho 1 da 0,5 para la primera franja y 2,5 para la segunda, un total de 3, lo que sobreestima la curva."
  },
  "logic-maths": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "O verdadero",
          "value": "3",
          "weight": 0.75
        },
        {
          "label": "NO P verdadero",
          "value": "2",
          "weight": 0.5
        }
      ]
    },
    "description": "Una tabla de verdad para dos entradas tiene 4 filas. P O Q es verdadero en 3 de ellos, cada fila donde al menos una entrada es verdadera. NO P es verdadero en 2 de ellos, las filas donde P es falso. Las barras muestran 3 y 2 de 4 a escala."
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
    "description": "Comparando 3/4 con 2/3 en doceavos. 3/4 es 9/12. 2/3 es 8/12. 9/12 es mayor que 8/12, por lo que 3/4 es la fracción mayor."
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
    "description": "Un automóvil parte del reposo y acelera a 2 metros por segundo al cuadrado. La velocidad sigue v = u + at. Después de 3 segundos la velocidad es de 6 metros por segundo. Después de 5 segundos son 10 metros por segundo."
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
    "description": "Dos números binarios convertidos a denario. Cada columna es una potencia de dos, duplicándose de derecha a izquierda. 1011 es 8 más 0 más 2 más 1, que es 11. 1111 es 8 más 4 más 2 más 1, que es 15."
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
          "label": "solo te",
          "value": "7",
          "weight": 1
        },
        {
          "label": "solo cafe",
          "value": "4",
          "weight": 0.5714285714285714
        }
      ]
    },
    "description": "Un diagrama de Venn con veinte alumnos. A doce les gusta el té, a nueve les gusta el café y a cinco les gustan ambos. Sólo el té es 12 menos 5, que es 7. Sólo el café es 9 menos 5, que es 4. La unión es 16 y a cuatro alumnos no les gusta ninguno de los dos. Las barras muestran las tres regiones a escala."
  },
  "cells": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "cubo de 1cm",
          "value": "6 a 1",
          "weight": 1
        },
        {
          "label": "cubo de 2 cm",
          "value": "3 a 1",
          "weight": 0.5
        }
      ]
    },
    "description": "Dos cubos y su relación entre superficie y volumen. Un cubo de 1 cm de lado tiene un área de superficie de 6 cm² y un volumen de 1 cm³, una proporción de 6 a 1. Un cubo de 2 cm de lado tiene un área de superficie de 24 cm² y un volumen de 8 cm³, una proporción de 3 a 1. El cubo más grande tiene menos superficie por cada unidad de volumen."
  },
  "energy-changes": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "roto",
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
    "description": "Energías de enlace para H₂ + Cl₂ → 2HCl, en kJ por mol. Enlaces rotos: 436 + 243 = 679. Enlaces formados: 2 × 432 = 864. Se libera más energía de la que se absorbe, por lo que ΔH = 679 − 864 = −185 kJ por mol."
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
    "description": "El punto (3, 4). La coordenada x es 3, así que muévete 3 lugares a la derecha. La coordenada y es 4, así que sube 4 lugares. Al intercambiar los números se obtiene (4, 3): 4 hacia la derecha y 3 hacia arriba. Ese es un punto diferente."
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
    "description": "Una barra para la ecuación 3x + 5 = 20. La barra completa es 20. Una parte es el 5, por lo que el resto, 3x, es 20 menos 5, que es 15. Divide 15 entre 3 para obtener x = 5."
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
    "description": "El término medio de (x + 2)(x + 3) es 5x. Proviene de x multiplicado por 3, que es 3x, y 2 multiplicado por x, que es 2x. La barra divide 5x en 2x y 3x, y 2 + 3 es 5. La constante 6 es 2 por 3."
  },
  "straight-lines": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "cambiar y",
          "value": "8",
          "weight": 1
        },
        {
          "label": "cambiar x",
          "value": "4",
          "weight": 0.5
        }
      ]
    },
    "description": "Una recta pasa por (2, 5) y (6, 13). El ascenso es 13 menos 5, que es 8. El recorrido es 6 menos 2, que es 4. El gradiente es ascenso sobre recorrido: 8 dividido por 4, que es 2."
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
    "description": "Dos sobresaltos. La raíz cuadrada de 36 es 6. La raíz cuadrada de 72 es 6 por la raíz cuadrada de 2, porque 72 es 36 por 2. √72 es aproximadamente 8,49, por lo que su barra es más larga. Seis dividido por 8,49 es aproximadamente 0,707, que es uno partido por √2."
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
    "description": "Una resistencia de 4 ohmios. Con un suministro de 12 voltios, la corriente es 12 dividida por 4, que son 3 amperios. Con un suministro de 6 voltios, la corriente es 6 dividida por 4, lo que equivale a 1,5 amperios. Reducir a la mitad el voltaje reduce a la mitad la corriente."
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
    "description": "Un triángulo tiene tres ángulos. La barra son los 180 grados de un triángulo, divididos en 52 grados, 63 grados y 65 grados. 52 más 63 más 65 es 180, por lo que el tercer ángulo es 180 menos 52 menos 63, que es 65 grados."
  },
  "circle-theorems": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 130,
      "angleLabel": "130°",
      "noteLabel": "ángulo en el centro"
    },
    "description": "Un ángulo en el centro de un círculo mide 130 grados. El ángulo en la circunferencia del mismo arco es la mitad del mismo. La mitad de 130 grados son 65 grados."
  },
  "transformations": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "antes",
          "value": "3 centímetros",
          "weight": 0.5
        },
        {
          "label": "después",
          "value": "6cm",
          "weight": 1
        }
      ]
    },
    "description": "Ampliación con factor de escala 2. Un lado de 3 cm pasa a ser de 6 cm, por lo que su barra se duplica. El área se multiplica por 4, porque 2 por 2 es 4."
  },
  "vectors": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "vector un",
          "value": "3.61",
          "weight": 0.8744746321952062
        },
        {
          "label": "vector b",
          "value": "4.12",
          "weight": 1
        }
      ]
    },
    "description": "Dos vectores. El vector a es (3, −2), por lo que su longitud es la raíz cuadrada de 9 más 4, que es √13, aproximadamente 3,61. El vector b es (−1, 4), por lo que su longitud es la raíz cuadrada de 1 más 16, que es √17, aproximadamente 4,12. Las barras muestran las longitudes a escala."
  },
  "volume": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "cuboides",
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
    "description": "Dos volúmenes en centímetros cúbicos. El cuboide mide 3 cm por 4 cm por 5 cm. Su volumen es 3 por 4 por 5, que es 60 cm³. El cubo tiene aristas de 5 cm. Su volumen es 5 por 5 por 5, que es 125 cm³."
  },
  "pythagoras": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "pierna corta",
          "value": "3 centímetros",
          "weight": 0.6
        },
        {
          "label": "pierna larga",
          "value": "4cm",
          "weight": 0.8
        },
        {
          "label": "hipotenusa",
          "value": "5 centímetros",
          "weight": 1
        }
      ]
    },
    "description": "Un triángulo rectángulo con un cateto corto de 3 cm, un cateto largo de 4 cm y una hipotenusa de 5 cm. Tres al cuadrado es 9 y cuatro al cuadrado es 16. 9 más 16 es 25 y la raíz cuadrada de 25 es 5. Las barras muestran los tres lados a escala."
  },
  "trig-ratios": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "opuesto",
          "value": "6,88 centímetros",
          "weight": 0.573576436351046
        },
        {
          "label": "hipotenusa",
          "value": "12cm",
          "weight": 1
        }
      ]
    },
    "description": "Un triángulo rectángulo con un ángulo de 35 grados y una hipotenusa de 12 cm. El seno de 35 grados es el lado opuesto sobre la hipotenusa. El lado opuesto es 12 veces el seno de 35 grados. El seno de 35 grados es aproximadamente 0,574, por lo que el lado opuesto mide aproximadamente 6,88 cm."
  },
  "area-perimeter": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "rectángulo",
          "value": "24cm²",
          "weight": 0.96
        },
        {
          "label": "cuadrado",
          "value": "25 cm²",
          "weight": 1
        }
      ]
    },
    "description": "Dos formas con el mismo perímetro de 20 cm. Un rectángulo de 6 cm por 4 cm tiene un área de 6 por 4, que es 24 cm². Un cuadrado de 5 cm de lado tiene un área de 5 por 5, que es 25 cm². Sus perímetros coinciden y sus áreas son casi iguales."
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
    "description": "El término medio de (x + 3) al cuadrado es 6x. Se divide en 3x y 3x, uno de cada grupo. 3x más 3x es 6x. La constante es 3 por 3, que es 9, por lo que (x + 3) al cuadrado es x² + 6x + 9."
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
    "description": "Comprueba la expansión de 4(2x − 5) en x = 5. La expansión correcta es 8x − 20, lo que da 40 − 20 = 20. La expansión incorrecta, 8x − 5, da 40 − 5 = 35. Sólo 8x − 20 coincide con cuatro por cinco, que es 20."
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
    "description": "Suma las ecuaciones simultáneas 2x + 3y = 12 y 4x − 3y = 6. El más 3y y el menos 3y se cancelan, dejando 6x = 18, por lo que x = 3. Coloca x = 3 en la primera ecuación. 6 + 3y = 12, entonces 3y = 6 e y = 2. Las barras muestran x = 3 e y = 2 a escala."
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
    "description": "Dos potencias de dos. Dos elevado al noveno es 512. Dos elevado al décimo es 1024. Cada paso hacia arriba en el índice duplica el valor, porque 2 por 512 es 1024. El índice cuenta copias de la base, por lo que 2 elevado al décimo significa diez dos multiplicados."
  },
  "biodiversity": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "cuadrante 1",
          "value": "14",
          "weight": 0.7777777777777778
        },
        {
          "label": "cuadrante 2",
          "value": "16",
          "weight": 0.8888888888888888
        },
        {
          "label": "cuadrante 3",
          "value": "12",
          "weight": 0.6666666666666666
        },
        {
          "label": "cuadrante 4",
          "value": "18",
          "weight": 1
        }
      ]
    },
    "description": "Un estudiante cuenta margaritas en cuatro cuadrantes, cada uno de medio metro cuadrado. Los cuatro conteos son 14, 16, 12 y 18. Su media es 15 por cuadrante. Quince dividido por 0,5 es 30, por lo que la estimación es 30 margaritas por metro cuadrado."
  },
  "breathing-gas": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "inhalar",
          "value": "21% O₂",
          "weight": 1
        },
        {
          "label": "exhalar",
          "value": "16% O₂",
          "weight": 0.7619047619047619
        }
      ]
    },
    "description": "El aire que se respira contiene aproximadamente un 21 por ciento de oxígeno. El aire exhalado tiene aproximadamente un 16 por ciento de oxígeno. Los pulmones llevan oxígeno a la sangre, por lo que la proporción de aire exhalado disminuye."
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
          "label": "140 lpm",
          "value": "9.8 L",
          "weight": 1
        }
      ]
    },
    "description": "El gasto cardíaco es el volumen sistólico multiplicado por la frecuencia cardíaca. Con un volumen sistólico de 70 mililitros y una frecuencia cardíaca de 70 latidos por minuto, el rendimiento es de 4.900 mililitros por minuto, es decir, 4,9 litros. Si el volumen sistólico se mantiene en 70 mililitros y la frecuencia cardíaca se duplica a 140, el gasto se duplica a 9,8 litros por minuto."
  },
  "digestion": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "estómago",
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
    "description": "El estómago es ácido, con un pH de aproximadamente 1,5 a 3,5. La barra muestra el tope de ese rango, pH 3,5. La saliva es casi neutra, con un pH de aproximadamente 6,8. El pH es una escala logarítmica, por lo que cada unidad representa un cambio diez veces mayor en la concentración de iones de hidrógeno."
  },
  "ecosystems": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 36,
      "angleLabel": "10%",
      "noteLabel": "energía al siguiente nivel"
    },
    "description": "Sólo alrededor del 10 por ciento de la energía disponible en un nivel trófico pasa al siguiente. El sector marcado es el 10 por ciento del círculo. Para los productores que poseen 25.000 kilojulios, los consumidores primarios reciben 2.500 kilojulios y los consumidores secundarios reciben 250 kilojulios."
  },
  "evolution": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 144,
      "angleLabel": "40%",
      "noteLabel": "Frecuencia del alelo R"
    },
    "description": "En una población de insectos, 400 de 4.000 alelos son el alelo R de resistencia ante una enfermedad. Eso es 0,10 o 10 por ciento. Entre los supervivientes, 1.200 de 3.000 alelos son R, que es 0,40. El sector marcado es el 40 por ciento del círculo, la frecuencia de R después de la selección."
  },
  "genetics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "célula del cuerpo",
          "value": "46",
          "weight": 1
        },
        {
          "label": "gameto",
          "value": "23",
          "weight": 0.5
        }
      ]
    },
    "description": "Una célula del cuerpo humano tiene 46 cromosomas, dispuestos en 23 pares. Un gameto tiene 23 cromosomas, uno de cada par. Cuando dos gametos se unen en el momento de la fecundación, la nueva célula vuelve a tener 46 cromosomas."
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
          "label": "después de la comida",
          "value": "7.8",
          "weight": 1
        }
      ]
    },
    "description": "La glucosa en sangre es de 5,0 milimoles por litro antes de una comida. Después de la comida aumenta a 7,8 milimoles por litro. Se libera insulina para llevarla nuevamente al punto establecido."
  },
  "immune-health": {
    "spec": {
      "kind": "frame-circle",
      "sectorDegrees": 270,
      "angleLabel": "75%",
      "noteLabel": "casos prevenidos"
    },
    "description": "En un ensayo de vacuna, 20 de cada 1.000 personas no vacunadas contrajeron la enfermedad. Entre las 1.000 personas vacunadas, 5 se contagiaron. Es decir, se evitaron 15 casos de 20, es decir, el 75 por ciento. El sector marcado es el 75 por ciento del círculo."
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
    "description": "Una celda tiene 20 micrómetros de ancho. Con un aumento de 1.000, la imagen es de 20 micrómetros por 1.000, lo que equivale a 20.000 micrómetros, o 20 milímetros. Con un aumento de 2.000, la imagen es de 40.000 micrómetros o 40 milímetros. El tamaño de la imagen es una ampliación multiplicada por el tamaño real."
  },
  "nervous-system": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "20cm",
          "value": "0.20 s",
          "weight": 0.5
        },
        {
          "label": "80cm",
          "value": "0.40 s",
          "weight": 1
        }
      ]
    },
    "description": "En una prueba de caída de una regla, una regla que cae se mueve una distancia d dada por d = ½ g t², con g aproximadamente 9,8 metros por segundo al cuadrado. Una caída de 20 cm dura aproximadamente 0,20 segundos. Una caída de 80 cm dura aproximadamente 0,40 segundos. Cuatro veces la distancia requiere el doble de tiempo."
  },
  "binary-data": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 poco",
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
    "description": "Un bit contiene 2 patrones, 0 y 1. 2 bits contienen 4 patrones: 00, 01, 10 y 11. Cada bit adicional duplica el recuento de patrones, por lo que 8 bits contienen 256, porque 2 elevado a 8 es 256."
  },
  "conditionals": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "prueba 1",
          "value": "20",
          "weight": 0.5714285714285714
        },
        {
          "label": "prueba 2",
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
    "description": "Una cadena condicional verifica la temperatura con 20 primeros y 30 segundos. La temperatura es 35. Coincide con la prueba 1, por lo que imprime la etiqueta cálida y nunca llega a calentarse. Haz primero la prueba más extrema para arreglar la cadena. Las barras muestran los dos umbrales y 35 a escala."
  },
  "dictionaries": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "ada",
          "value": "8",
          "weight": 0.8
        },
        {
          "label": "lin",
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
    "description": "Un diccionario asigna claves a valores. En puntuaciones = {\"Ada\": 8, \"Lin\": 10, \"Sam\": 7}, la clave Ada tiene 8, Lin tiene 10 y Sam tiene 7. puntuaciones[\"Lin\"] devuelve 10. La declaración puntuaciones[\"Ada\"] = 9 cambia el valor de Ada a 9."
  },
  "complexity": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "binario",
          "value": "2",
          "weight": 0.5
        },
        {
          "label": "lineal",
          "value": "4",
          "weight": 1
        }
      ]
    },
    "description": "Con 4 elementos, una búsqueda binaria necesita como máximo 2 comparaciones y una búsqueda lineal necesita hasta 4. Con 8 elementos, los conteos son 3 y 8. Duplicar la lista duplica el trabajo lineal, que es O(n), pero agrega solo una comparación a la búsqueda binaria, que es O(log n)."
  },
  "lists-arrays": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "puntuaciones[0]",
          "value": "72",
          "weight": 0.8
        },
        {
          "label": "puntuaciones[1]",
          "value": "85",
          "weight": 0.9444444444444444
        },
        {
          "label": "puntuaciones[2]",
          "value": "64",
          "weight": 0.7111111111111111
        },
        {
          "label": "puntuaciones[3]",
          "value": "90",
          "weight": 1
        }
      ]
    },
    "description": "Una lista de Python llamada puntuaciones comienza con cuatro valores: 72, 85, 64 y 90. Contando desde cero, 72 se sitúa en la posición 0, 85 en la 1, 64 en la 2 y 90 en la 3. Entonces puntuaciones[1] lee el segundo valor, 85. Una lista de cuatro elementos termina en la posición 3."
  },
  "algorithms-search": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1024 artículos",
          "value": "10",
          "weight": 0.5
        },
        {
          "label": "1 millón",
          "value": "20",
          "weight": 1
        }
      ]
    },
    "description": "Una búsqueda binaria reduce a la mitad la parte de la lista que aún vale la pena comprobar en cada comparación. Para 1.024 elementos se necesitan como máximo 10 comparaciones, porque 2 elevado a 10 es 1.024. Para 1.000.000 de artículos se necesitan como máximo 20, porque 2 elevado a 20 es 1.048.576. Las barras muestran los dos peores casos."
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
      "total": "11 electrones"
    },
    "description": "Un átomo de sodio tiene 11 electrones dispuestos en tres capas. La barra los divide en 2, 8 y 1. La primera capa contiene 2 electrones, la segunda contiene 8 y la tercera contiene 1 electrón externo. El sodio está en el grupo 1 debido a ese único electrón externo."
  },
  "moles-calcs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "8.0 g",
          "value": "0,20 moles",
          "weight": 0.8
        },
        {
          "label": "10.0 g",
          "value": "0,25 moles",
          "weight": 1
        }
      ]
    },
    "description": "La masa fórmula relativa del hidróxido de sodio, NaOH, es 40. Un mol de NaOH tiene una masa de 40 g. Entonces, 8,0 g es 8,0 dividido por 40, que es 0,20 moles. 10,0 g son 10,0 divididos por 40, que son 0,25 moles. Las barras muestran las dos masas a escala."
  },
  "rates-reaction": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "72cm³",
          "value": "0,40 cm³/s",
          "weight": 1
        },
        {
          "label": "48cm³",
          "value": "0,40 cm³/s",
          "weight": 1
        }
      ]
    },
    "description": "Dos experimentos producen gas a la misma velocidad media. 72 centímetros cúbicos recolectados en 3,0 minutos son 72 divididos por 180, que son 0,40 centímetros cúbicos por segundo. 48 centímetros cúbicos recogidos en 2,0 minutos son 48 divididos por 120, que también son 0,40 centímetros cúbicos por segundo. Las barras son iguales porque las tasas son iguales, aunque los volúmenes difieran."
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
          "label": "después",
          "value": "pH 4",
          "weight": 1
        }
      ]
    },
    "description": "Diluir un ácido fuerte diez veces aumenta su pH en una unidad, de pH 3 a pH 4. La concentración de iones de hidrógeno cae de 10 a menos 3 a 10 a menos 4 moles por decímetro cúbico, un factor de diez. El pH es una escala logarítmica, por lo que una unidad es un cambio diez veces mayor."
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
    "description": "Tres alcanos en orden. El metano es CH₄, con 4 átomos de hidrógeno. El etano es C₂H₆, con 6. El propano es C₃H₈, con 8. Cada alcano añade un carbono y dos hidrógenos, por lo que las barras crecen en el mismo paso."
  },
  "atoms-elements": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "carbón",
          "value": "6",
          "weight": 0.8571428571428571
        },
        {
          "label": "nitrógeno",
          "value": "7",
          "weight": 1
        }
      ]
    },
    "description": "El recuento de protones define el elemento. Un átomo con 6 protones es carbono. Un átomo con 7 protones es nitrógeno. Un átomo neutro tiene la misma cantidad de electrones que protones, por lo que el carbono tiene 6 electrones y el nitrógeno tiene 7. Las barras muestran el conteo de protones a escala."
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
      "total": "8 electrones"
    },
    "description": "Un átomo de oxígeno tiene 8 electrones. La barra los divide en 2 y 6: dos en el primer nivel y seis en el segundo nivel. Dos electrones más completan la segunda capa, por lo que un átomo de oxígeno forma dos enlaces covalentes."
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
      "total": "17 electrones"
    },
    "description": "Un átomo de cloro tiene 17 electrones. Sus capas contienen 2, 8 y 7. Tres capas ocupadas colocan el cloro en el período 3. Siete electrones externos lo colocan en el grupo 7. La barra divide los 17 electrones por capa."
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
    "description": "La adición de iones hidróxido a una solución de cobre (II) produce un precipitado azul. La ecuación es Cu²⁺ + 2OH⁻ → Cu(OH)₂(s), por lo que cada ion Cu²⁺ toma dos iones OH⁻. Para el hierro (III), el precipitado es marrón y la ecuación es Fe³⁺ + 3OH⁻ → Fe(OH)₃(s). Las barras muestran cuántos iones de hidróxido necesita cada ion positivo."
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
      "total": "agua"
    },
    "description": "El agua está formada por dos elementos unidos en una proporción fija. Dos átomos de hidrógeno se unen a un átomo de oxígeno, por lo que su fórmula es H₂O. La barra divide el agua en 2 H y 1 O. El cloruro de sodio, NaCl, es un compuesto iónico con Na⁺ y Cl⁻ en una proporción de 1 a 1."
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
    "description": "Un ion sodio gana 1 electrón en el cátodo: Na⁺ + e⁻ → Na. Un ion plomo(II) gana 2 electrones: Pb²⁺ + 2e⁻ → Pb. Las barras muestran los electrones que gana cada ion. En el ánodo, 2 iones de cloruro pierden 1 electrón cada uno para formar una molécula de cloro: 2Cl⁻ → Cl₂ + 2e⁻."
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
    "description": "Para el equilibrio de Haber N₂ + 3H₂ ⇌ 2NH₃, cuente las moléculas de gas. Hay 4 a la izquierda y 2 a la derecha. Una presión más alta empuja la balanza hacia un menor número de moléculas de gas, es decir, hacia el amoníaco. Las barras muestran 4 y 2 a escala."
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
    "description": "Un átomo de sodio es 2, 8, 1. Pierde su electrón externo para formar Na⁺, que tiene 10 electrones en la configuración 2, 8. Un átomo de cloro es 2, 8, 7. Gana un electrón para formar Cl⁻, que tiene 18 electrones en la configuración 2, 8, 8. Las barras muestran el conteo de electrones de los dos iones."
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
    "description": "En una red metálica, cada átomo aporta sus electrones externos a un conjunto compartido. Un átomo de magnesio da 2 electrones externos y un átomo de aluminio da 3. El sodio da 1. Los electrones están deslocalizados, por lo que no se transfieren a un anión. Las barras muestran los electrones exteriores del magnesio y el aluminio."
  },
  "decimals": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "primero",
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
    "description": "Compara 0,45 con 0,5. Escribe 0,5 como 0,50 para que ambos valores tengan dos decimales. 0,45 son 4 décimas y 5 centésimas. 0,50 son 5 décimas y 0 centésimas. Dado que 50 supera a 45 en el lugar de las centésimas, 0,5 es el número mayor. Las barras muestran los dos valores a escala."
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
    "description": "Dos tercios divididos por un sexto pregunta cuántos sextos caben en dos tercios. La barra divide dos tercios en cuatro partes iguales de un sexto. Cuatro sextos forman dos tercios, porque 4 por 1/6 es 4/6, lo que se simplifica a 2/3. Entonces la respuesta es 4."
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
    "description": "Las barras cuentan los factores de 24 y 36. Hay 8 factores de 24 y 9 factores de 36. Sus factorizaciones primas difieren: 24 es 2³ × 3 y 36 es 2² × 3². El máximo común divisor es 2² × 3, que es 12, y el mínimo común múltiplo es 2³ × 3², que es 72."
  },
  "negatives": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "comenzar",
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
    "description": "El cálculo 5 − (−3) pide moverse desde 5 tres lugares hacia la derecha. Eso cae en 8. Quitar un negativo es lo mismo que sumar su tamaño: 5 + 3 = 8. Las barras muestran el valor inicial y el resultado a escala."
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
          "label": "entre corchetes",
          "value": "20",
          "weight": 1
        }
      ]
    },
    "description": "En 2 + 3 × 4, la multiplicación se realiza antes que la suma. Entonces, 3 × 4 es 12 y 2 + 12 es 14. Los paréntesis cambian el orden: (2 + 3) × 4 es 5 × 4, que es 20. Las barras muestran los dos resultados a escala."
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
    "description": "Las ventas diarias son £120, £140, £140, £160 y £940. El total es £1500, por lo que la media es £1500 dividida por 5, que es £300. La mediana es el valor medio en orden, que es £140. Las £940 son un valor atípico, por lo que la mediana describe mejor un día típico. Las barras muestran los dos promedios a escala."
  },
  "probability-basics": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "incluso",
          "value": "3",
          "weight": 1
        },
        {
          "label": "1 o 2",
          "value": "2",
          "weight": 0.6666666666666666
        }
      ]
    },
    "description": "Un dado justo tiene seis resultados: 1, 2, 3, 4, 5 y 6. Los resultados pares son 2, 4 y 6, que son tres de los seis, por lo que la probabilidad es 3/6 o 1/2. Los resultados 1 y 2 son dos de los seis, por lo que la probabilidad es 2/6 o 1/3. Las barras muestran los dos conteos a escala."
  },
  "tree-diagrams": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "mismo",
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
    "description": "Una ruleta cae en rojo con probabilidad de 1/3 y en azul con probabilidad de 2/3. Dos giros dan cuatro caminos. Rojo, luego rojo es 1/9 y azul y luego azul es 4/9, por lo que el mismo color dos veces es 5/9. Rojo y luego azul es 2/9 y azul y luego rojo es 2/9, por lo que los diferentes colores son 4/9. Las barras muestran los dos totales a escala."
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
    "description": "Una línea de tendencia pasa por (2, 58) y (6, 78). Su gradiente es 78 menos 58, que es 20, dividido por 6 menos 2, que es 4. Eso da 5. Usando y = 5x + c en (2, 58) da c = 48. En x = 4,5 la recta predice y = 5 por 4,5 más 48, que es 70,5. Las barras muestran los tres valores a escala."
  },
  "data-charts": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "el año pasado",
          "value": "32",
          "weight": 0.8888888888888888
        },
        {
          "label": "este año",
          "value": "36",
          "weight": 1
        }
      ]
    },
    "description": "En bicicleta se pasó de 32 viajes el año pasado a 36 este año. El verdadero aumento es 4, que es el 12,5 por ciento de 32. Las barras comienzan desde cero y muestran 32 y 36 a escala, por lo que el aumento parece pequeño. Un gráfico cuyo eje comienza en 30 dibuja barras de 2 y 6, lo que hace que el aumento parezca tres veces más alto."
  },
  "sequences": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "fila 1",
          "value": "20",
          "weight": 0.6896551724137931
        },
        {
          "label": "fila 2",
          "value": "23",
          "weight": 0.7931034482758621
        },
        {
          "label": "fila 3",
          "value": "26",
          "weight": 0.896551724137931
        },
        {
          "label": "fila 4",
          "value": "29",
          "weight": 1
        }
      ]
    },
    "description": "Un teatro tiene 20 asientos en la fila 1 y cada fila tiene 3 asientos más que la fila anterior. La fila 2 tiene 23, la fila 3 tiene 26 y la fila 4 tiene 29. La regla es asientos = 3n + 17. Para la fila 30, 3 por 30 más 17 da 107 asientos. Las barras muestran las primeras cuatro filas a escala."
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
    "description": "Resuelve 4x − 3 ≤ 17. Suma 3 a ambos lados: 4x ≤ 20. Divide por 4: x ≤ 5. En x = 5, 4 por 5 menos 3 es 17, lo que satisface la desigualdad. En x = 6, 4 por 6 menos 3 es 21, lo cual no es así. Las barras muestran los dos valores de prueba a escala."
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
    "description": "La función f(x) = 2x + 3 duplica la entrada y suma 3. Para x = 2, 2 por 2 más 3 es 7, por lo que f(2) = 7. Para x = 4, 2 por 4 más 3 es 11, por lo que f(4) = 11. Las barras muestran las dos salidas a escala."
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
    "description": "Para P(x) = x³ − 2x² − 5x + 6, reemplace cada x con la entrada. En x = 5, 125 − 50 − 25 + 6 es 56. En x = 6, 216 − 72 − 30 + 6 es 120. Las barras muestran los dos valores a escala. P(1) es 0, entonces x − 1 es un factor."
  },
  "sim-equations-quad": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "línea",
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
    "description": "La recta y = x + 3 y la curva y = x² + 1 se encuentran donde ambas dan la misma y. Igualarlos da x + 3 = x² + 1, entonces x² − x − 2 = 0, que se factoriza como (x − 2)(x + 1). Las raíces son x = 2 y x = −1. En x = 2 ambos dan y = 5, por lo que (2, 5) se encuentra en ambos. Las barras muestran los dos valores de y en x = 2."
  },
  "standard-form": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "producto",
          "value": "12 000",
          "weight": 0.6
        },
        {
          "label": "cociente",
          "value": "20 000",
          "weight": 1
        }
      ]
    },
    "description": "Multiplicar 3 × 10⁵ por 4 × 10⁻² multiplica los coeficientes, 3 por 4 es 12, y suma los índices, 5 más −2 es 3. Eso da 12 × 10³, que es 1,2 × 10⁴, o 12.000. Dividir 6 × 10⁷ por 3 × 10³ divide los coeficientes, 6 por 3 es 2, y resta los índices, 7 menos 3 es 4. Eso da 2 × 10⁴, o 20.000. Las barras muestran los dos resultados a escala."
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
          "label": "porque θ",
          "value": "4/5",
          "weight": 1
        },
        {
          "label": "bronceado θ",
          "value": "3/4",
          "weight": 0.9375
        }
      ]
    },
    "description": "Para un ángulo agudo con sen θ = 3/5, usa sen²θ + cos²θ = 1. Nueve veinticinco quintos más cos²θ es 1, por lo que cos²θ es 16/25 y cos θ es 4/5. Entonces tan θ es sin θ dividido por cos θ, que es 3/5 dividido por 4/5, lo que da 3/4. Las barras muestran las tres razones a escala."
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
          "label": "adelante",
          "value": "6.0 N",
          "weight": 1
        }
      ]
    },
    "description": "Un carro de 2,0 kilogramos tiene 6,0 newtons que lo empujan hacia adelante y 2,0 newtons de fricción contra él. Las fuerzas apuntan en direcciones opuestas, así que resta: 6,0 menos 2,0 da una resultante de 4,0 newtons hacia adelante. La aceleración es la fuerza dividida por la masa: 4,0 dividido por 2,0 es 2,0 metros por segundo al cuadrado. Las barras muestran la fuerza resultante y la fuerza de avance a escala."
  },
  "radioactivity": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "comenzar",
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
    "description": "Una muestra contiene 80 gramos de un isótopo radiactivo con una vida media de 5 días. Después de una vida media, 5 días, la mitad se ha descompuesto y quedan 40 gramos. Después de 10 días quedan 20 gramos. Después de 15 días, quedan 10 gramos, porque 80 por la mitad al cubo es 10. Las barras muestran la masa inicial y la masa después de 5 días a escala."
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
    "description": "Un ciclista parte del reposo y acelera constantemente hasta 8 metros por segundo en 4 segundos. El gradiente de la gráfica velocidad-tiempo es la aceleración: 8 dividido por 4 son 2 metros por segundo al cuadrado. Después de 2 segundos la velocidad es 4 metros por segundo y después de 4 segundos es 8. El área debajo de la gráfica es un triángulo y la mitad de 4 multiplicado por 8 son 16 metros. Las barras muestran las dos velocidades a escala."
  }
};
