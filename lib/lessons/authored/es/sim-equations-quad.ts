import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (es). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SPANISH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "sim-equations-quad",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemáticas GCSE, álgebra: ecuaciones simultáneas con una ecuación lineal y una cuadrática; intersección entre línea y curva",
    "level": "Key Stage 4 a GCSE Superior",
    "note": "Alcance citado según el contenido publicado de la asignatura de matemáticas GCSE. Todas las explicaciones, ejemplos, prácticas, evaluaciones y la transferencia del punto de equilibrio son originales. No se reproduce ningún texto de especificaciones, libros de texto ni exámenes."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Resolver un par lineal-cuadrático sustituyendo la expresión lineal en la cuadrática y formando una cuadrática con una incógnita.",
      "evidence": "El alumno convierte y = x + 3 y y = x² + 1 en x + 3 = x² + 1, reordena a x² − x − 2 = 0, la factoriza y obtiene ambos valores de x."
    },
    {
      "statement": "Convertir cada valor de x en un par de coordenadas sustituyendo en la recta, y comprobar ambos pares en ambas ecuaciones originales.",
      "evidence": "El alumno reporta (2, 5) y (−1, 2) para ese par, sustituye cada punto en ambas ecuaciones y no se detiene en x = 2 y x = −1."
    },
    {
      "statement": "Usar el discriminante o la gráfica para distinguir dos intersecciones, una intersección tangente y ninguna intersección real.",
      "evidence": "El alumno explica que un discriminante positivo da dos puntos, cero da un punto repetido y un discriminante negativo no da puntos reales."
    },
    {
      "statement": "Evitar perder una raíz cuando la ecuación sustituida tiene un factor común, y evitar emparejar un valor de x con el valor de y incorrecto.",
      "evidence": "El alumno factoriza x² − x = 0 como x(x − 1) = 0 en lugar de dividir por x, y empareja cada x con la y de la misma recta."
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
        "question": "Resuelve x² − 5x + 6 = 0 factorizando.",
        "answer": "x² − 5x + 6 = (x − 2)(x − 3), por lo tanto x = 2 o x = 3. Un producto es cero cuando cualquiera de los factores es cero.",
        "targets": [
          "quadratics"
        ]
      },
      {
        "id": "d2",
        "question": "Resuelve las ecuaciones simultáneas y = x + 3 y y = 2x − 1.",
        "answer": "Ambas expresiones son iguales a y, así que x + 3 = 2x − 1. Entonces 4 = x, y y = 7. La solución es (4, 7).",
        "targets": [
          "simultaneous"
        ]
      },
      {
        "id": "d3",
        "question": "¿Qué te indica el discriminante b² − 4ac sobre una ecuación cuadrática?",
        "answer": "Te indica cuántas raíces reales existen: positivo da dos, cero da una raíz repetida y negativo da ninguna raíz real.",
        "targets": [
          "quadratics"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Una rampa recta es y = x + 3 y una curva es y = x² + 1. ¿Dónde se encuentran las dos gráficas?",
    "why": "Una recta y una cuadrática se encuentran como máximo dos veces. Sustituir la recta en la cuadrática da una cuadrática en x cuyo discriminante y raíces deciden si hay dos puntos, un punto tangente o ninguno."
  },
  "explanation": [
    {
      "heading": "La sustitución convierte dos ecuaciones en una cuadrática",
      "paragraphs": [
        "Reordena la ecuación de la recta, ya que no tiene ningún término al cuadrado. Si la recta es y = x + 3, sustituye y por x + 3. Entonces x + 3 = x² + 1. La y ha desaparecido. Lo que queda es una ecuación cuadrática en x.",
        "Agrupa todos los términos en un mismo lado antes de resolver. x + 3 = x² + 1 se convierte en x² − x − 2 = 0. Una ecuación cuadrática debe estar igualada a cero antes de factorizarla. Resta x y 3 a ambos lados. Todos los términos cambian, no solo el primero.",
        "Al factorizar obtenemos (x − 2)(x + 1) = 0. Por tanto, x = 2 o x = −1. Estas son las coordenadas x de los puntos de intersección. No son la respuesta final. Un punto en una gráfica tiene dos coordenadas."
      ],
      "taught": {
        "paragraphs": [
          "Reordena la ecuación de la recta, ya que no tiene término al cuadrado, y sustitúyela por y en la cuadrática. Para y = x + 3 y y = x² + 1, al reemplazar y obtenemos x + 3 = x² + 1, por lo que y desaparece y queda una ecuación en x. Agrupa todos los términos en un lado antes de resolver: al restar x y 3 de ambos lados obtenemos x² − x − 2 = 0.",
          "Al factorizar obtenemos (x − 2)(x + 1) = 0, por lo que las raíces son x = 2 o x = −1. Estas raíces son las coordenadas x de los puntos de intersección, no la respuesta final, ya que un punto en una gráfica tiene dos coordenadas."
        ],
        "keyTerms": [
          "sustitúyela",
          "cuadrática",
          "raíces"
        ],
        "question": "¿Cuáles son las coordenadas x de las intersecciones de y = x + 3 y y = x² + 1?",
        "choices": [
          {
            "text": "x = 2 o x = −1",
            "correct": true,
            "why": "Al sustituir obtenemos x² − x − 2 = 0, que se factoriza como (x − 2)(x + 1) = 0, por lo que x = 2 o x = −1."
          },
          {
            "text": "x = −2 o x = 1",
            "correct": false,
            "why": "Estos tienen los signos equivocados: (x − 2)(x + 1) da x = 2 y x = −1, no −2 y 1."
          },
          {
            "text": "x = 2 o x = 1",
            "correct": false,
            "why": "Comprueba x = 1 en x² − x − 2: 1 − 1 − 2 = −2, no 0. La segunda raíz es x = −1."
          },
          {
            "text": "x = 3 o x = 1",
            "correct": false,
            "why": "3 y 1 son los coeficientes de las ecuaciones, no las raíces. Resolver x² − x − 2 = 0 da x = 2 o x = −1."
          }
        ],
        "why": "Al sustituir x + 3 por y obtenemos x² − x − 2 = 0, que se factoriza como (x − 2)(x + 1) = 0.",
        "rule": "Sustituye la expresión lineal en la cuadrática, agrupa todos los términos en un lado y resuelve la ecuación cuadrática resultante para x.",
        "formula": {
          "notation": "y = x + 3 y y = x² + 1\nx + 3 = x² + 1\nx² − x − 2 = 0\n(x − 2)(x + 1) = 0 → x = 2 o x = −1",
          "meaning": "Ambas expresiones son iguales a y, por lo tanto son iguales entre sí. Una ecuación cuadrática debe estar igualada a cero antes de factorizar, así que mueve todos los términos a un lado.",
          "example": "En x² − x − 2 = 0, restar x y 3 de ambos lados cambia cada término. Las dos raíces son solo las coordenadas x de los puntos de intersección, no los puntos."
        },
        "quickGo": {
          "prompt": "¿Qué ecuación cuadrática proviene de y = x + 6 y y = x²?",
          "choices": [
            {
              "text": "x² − x − 6 = 0",
              "correct": true,
              "why": "Igualar x + 6 = x² y agrupar en un lado da x² − x − 6 = 0."
            },
            {
              "text": "x² + x − 6 = 0",
              "correct": false,
              "why": "Esto mueve x al lado equivocado. x + 6 = x² se convierte en x² − x − 6 = 0."
            },
            {
              "text": "x² − x + 6 = 0",
              "correct": false,
              "why": "Restar 6 de ambos lados da −6, no +6. La ecuación es x² − x − 6 = 0."
            },
            {
              "text": "x² − 6 = 0",
              "correct": false,
              "why": "Esto elimina el término −x. Igualar x + 6 = x² da x² − x − 6 = 0."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Cada x se convierte en un punto de la línea",
      "paragraphs": [
        "Sustituye cada x en la ecuación más simple, que es la línea. Para x = 2, y = 2 + 3 = 5. Eso nos da (2, 5). Para x = −1, y = −1 + 3 = 2. Eso nos da (−1, 2).",
        "Empareja cada valor con su propia x. (2, 5) utiliza la raíz x = 2. No es (2, 2) ni (−1, 5). Escribe x = 2 → y = 5 y x = −1 → y = 2. Esto mantiene cada par unido.",
        "Comprueba cada punto en ambas ecuaciones originales. Para (2, 5): 5 = 2 + 3 y 5 = 2² + 1 = 5. Para (−1, 2): 2 = −1 + 3 y 2 = (−1)² + 1 = 2. La comprobación detecta un error de signo o una raíz perdida. Un punto que solo está en la línea no es un punto de intersección."
      ],
      "taught": {
        "paragraphs": [
          "Sustituye cada valor de x en la ecuación más simple, que es la recta, para obtener las coordenadas de cada intersección. Para x = 2, y = 2 + 3 = 5 da (2, 5); para x = −1, y = −1 + 3 = 2 da (−1, 2). Mantén cada x con su propia y: (2, 5) usa la raíz x = 2, y no es (2, 2) ni (−1, 5).",
          "Comprueba cada punto en ambas ecuaciones originales. Para (2, 5): 5 = 2 + 3 y 5 = 2² + 1; para (−1, 2): 2 = −1 + 3 y 2 = (−1)² + 1. La comprobación detecta un error de signo o una raíz perdida, porque un punto solo en la recta no es un cruce."
        ],
        "keyTerms": [
          "coordenadas",
          "intersección",
          "sustituye"
        ],
        "question": "Encuentra los dos puntos de intersección de y = x + 3 y y = x² + 1.",
        "choices": [
          {
            "text": "(2, 5) y (−1, 2)",
            "correct": true,
            "why": "Las raíces x = 2 y x = −1 dan y = 5 y y = 2 a través de y = x + 3, por lo que los puntos son (2, 5) y (−1, 2)."
          },
          {
            "text": "(2, 2) y (−1, 5)",
            "correct": false,
            "why": "Los valores de y están emparejados con la x incorrecta. y = x + 3 da 5 para x = 2 y 2 para x = −1."
          },
          {
            "text": "(2, 5) y (1, 2)",
            "correct": false,
            "why": "La segunda raíz es x = −1, no 1. Sustituir x = −1 en y = x + 3 da y = 2."
          },
          {
            "text": "(5, 2) y (2, −1)",
            "correct": false,
            "why": "Estos intercambian x e y. Las raíces son x = 2 y x = −1, dando los puntos (2, 5) y (−1, 2)."
          }
        ],
        "why": "Sustituye x = 2 y x = −1 en y = x + 3 para obtener y = 5 y y = 2, dando (2, 5) y (−1, 2).",
        "rule": "Para convertir cada raíz x en un punto de intersección, sustitúyela en la recta para encontrar su propia coordenada y correspondiente.",
        "formula": {
          "notation": "x = 2 → y = 2 + 3 = 5 → (2, 5)\nx = −1 → y = −1 + 3 = 2 → (−1, 2)\ncomprobar (2, 5): 2 + 3 = 5 y 2² + 1 = 5 ✓\ncomprobar (−1, 2): −1 + 3 = 2 y (−1)² + 1 = 2 ✓",
          "meaning": "Cada raíz da una coordenada x, y la recta da su y correspondiente. El par es solución solo si satisface ambas ecuaciones originales.",
          "example": "Usar la recta es más fácil que elevar al cuadrado cada raíz de nuevo. Escribir x = −1 → y = 2 mantiene el emparejamiento claro y evita mezclar los valores de y."
        },
        "quickGo": {
          "prompt": "¿Cuáles son los puntos de intersección de y = x + 2 y y = x²?",
          "choices": [
            {
              "text": "(2, 4) y (−1, 1)",
              "correct": true,
              "why": "x + 2 = x² da x² − x − 2 = 0, por lo que x = 2 o x = −1. La recta da y = 4 y y = 1."
            },
            {
              "text": "(2, 1) y (−1, 4)",
              "correct": false,
              "why": "Los valores de y están emparejados con la x incorrecta. x = 2 da y = 4 y x = −1 da y = 1."
            },
            {
              "text": "(2, 4) y (1, 1)",
              "correct": false,
              "why": "La segunda raíz es x = −1, no 1. Los puntos son (2, 4) y (−1, 1)."
            },
            {
              "text": "(−2, 0) y (1, 3)",
              "correct": false,
              "why": "Comprobar en y = x²: (−2)² = 4, no 0, y 1² = 1, no 3. Ningún punto está en la parábola."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "El discriminante cuenta los puntos de intersección",
      "paragraphs": [
        "Una recta y una curva cuadrática se cortan dos veces, se tocan una vez o no se encuentran. Tras la sustitución, el discriminante b² − 4ac indica cuál es el caso real. En x² − x − 2 = 0, es (−1)² − 4(1)(−2) = 9. Un valor positivo significa dos raíces distintas, por tanto, dos puntos de intersección.",
        "Si el discriminante es cero, la cuadrática tiene una raíz repetida. La recta entonces toca a la curva en un solo punto. La recta es tangente. Para y = 2x − 3 y y = x² − 4x + 6, se obtiene x² − 6x + 9 = 0. El discriminante es 36 − 36 = 0. La raíz es x = 3, así que el único punto es (3, 3).",
        "Si el discriminante es negativo, no hay raíces reales. La recta nunca toca a la curva. Para y = x + 1 y y = x² + 2, se obtiene x² − x + 1 = 0. El discriminante es 1 − 4 = −3. La recta queda por debajo de la parábola con un espacio entre ambas. El álgebra y el gráfico coinciden."
      ],
      "taught": {
        "paragraphs": [
          "Una recta y una parábola pueden cortarse en dos puntos, tocarse en uno o no tocarse nunca. Tras sustituir, el discriminante b² − 4ac nos indica qué caso se da. Para x² − x − 2 = 0, el discriminante es (−1)² − 4(1)(−2) = 9, que es positivo, por lo que existen dos puntos de corte distintos.",
          "Cuando el discriminante es cero, la ecuación cuadrática tiene una raíz repetida y la recta es tangente: y = 2x − 3 e y = x² − 4x + 6 dan x² − 6x + 9 = 0 con discriminante 36 − 36 = 0 y raíz x = 3, lo que resulta en el punto único (3, 3). Cuando el discriminante es negativo, no hay raíces reales: y = x + 1 e y = x² + 2 dan x² − x + 1 = 0 con discriminante 1 − 4 = −3, por lo que la recta no toca la parábola."
        ],
        "keyTerms": [
          "discriminante",
          "tangente",
          "raíz repetida"
        ],
        "question": "¿Cuántos puntos de intersección reales tienen y = 2x − 3 e y = x² − 4x + 6?",
        "choices": [
          {
            "text": "Un punto tangente.",
            "correct": true,
            "why": "Al sustituir obtenemos x² − 6x + 9 = 0 con discriminante 36 − 36 = 0, por lo que hay una raíz repetida y un punto tangente."
          },
          {
            "text": "Dos puntos distintos.",
            "correct": false,
            "why": "El discriminante es 36 − 36 = 0, no positivo. Eso da una raíz repetida y un único punto tangente."
          },
          {
            "text": "Ningún punto real.",
            "correct": false,
            "why": "El discriminante es 0, lo que da un punto tangente. Para que no hubiera puntos reales, el discriminante tendría que ser negativo."
          },
          {
            "text": "Infinitos.",
            "correct": false,
            "why": "Una recta y una parábola no pueden coincidir en infinitos puntos; en este caso el discriminante es 0, lo que da un solo punto."
          }
        ],
        "why": "Al sustituir obtenemos x² − 6x + 9 = 0, cuyo discriminante es 36 − 36 = 0, por lo que la recta toca la curva en un solo punto.",
        "rule": "Para la ecuación cuadrática formada tras la sustitución, un discriminante positivo indica dos puntos de intersección, cero indica un punto tangente y un discriminante negativo indica que no hay puntos de intersección.",
        "formula": {
          "notation": "x² − x − 2 = 0: b² − 4ac = (−1)² − 4(1)(−2) = 9 > 0 → dos puntos\nx² − 6x + 9 = 0: 36 − 36 = 0 → un punto tangente\nx² − x + 1 = 0: 1 − 4 = −3 < 0 → sin puntos reales",
          "meaning": "El discriminante b² − 4ac te dice cuántas raíces reales tiene la ecuación cuadrática resultante y, por tanto, cuántos puntos de corte tienen las gráficas, antes de resolverla.",
          "example": "En el caso de la tangente x² − 6x + 9 = (x − 3)² tenemos x = 3 como raíz repetida. La recta da y = 2(3) − 3 = 3, por lo que el punto único es (3, 3)."
        },
        "quickGo": {
          "prompt": "¿Cuántos puntos de intersección reales tienen y = x e y = x² + 4?",
          "choices": [
            {
              "text": "Ningún punto de intersección real.",
              "correct": true,
              "why": "Al sustituir obtenemos x² − x + 4 = 0 con discriminante 1 − 16 = −15, que es negativo, por lo que no hay raíces reales."
            },
            {
              "text": "Un punto tangente.",
              "correct": false,
              "why": "Un punto tangente requiere un discriminante de 0. Aquí el discriminante es −15, por lo que la recta no toca la parábola."
            },
            {
              "text": "Dos puntos de intersección distintos.",
              "correct": false,
              "why": "El discriminante es negativo, no positivo, por lo que no hay intersecciones reales."
            },
            {
              "text": "Infinitos puntos de intersección.",
              "correct": false,
              "why": "La recta y la parábola son curvas diferentes y el discriminante es negativo, por lo que no hay intersecciones reales."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "No pierdas una raíz dividiendo",
      "paragraphs": [
        "Algunas sustituciones dan lugar a una ecuación de segundo grado sin término independiente. Para y = x e y = x², obtienes x = x², así que x² − x = 0. Factoriza: x(x − 1) = 0. Por tanto, x = 0 o x = 1. Los puntos son (0, 0) y (1, 1).",
        "Dividir ambos lados por x deja solo x = 1. Eso elimina el punto de intersección en (0, 0). Dividir por una variable solo es seguro cuando esta no puede ser cero. Aquí, x = 0 es una de las soluciones. Traslada todos los términos a un lado y factoriza.",
        "Una raíz repetida no es una raíz perdida. (x − 3)² = 0 tiene dos raíces iguales, x = 3 y x = 3. Esas describen un único punto. Contar dos raíces y esperar dos puntos confunde la cuenta con la representación gráfica."
      ],
      "taught": {
        "paragraphs": [
          "Algunas sustituciones dan lugar a una ecuación de segundo grado sin término independiente. Para y = x e y = x², al sustituir tenemos x = x², por lo que x² − x = 0. Al factorizar obtenemos x(x − 1) = 0, así que x = 0 o x = 1, lo que nos da los puntos (0, 0) y (1, 1).",
          "Dividir ambos lados de x = x² por x deja solo x = 1 y elimina el punto de intersección en (0, 0). Dividir por una variable solo es seguro cuando esta no puede ser cero; por lo tanto, pasa todos los términos a un lado y factoriza. Una raíz repetida no es una raíz perdida: (x − 3)² = 0 tiene dos raíces iguales, x = 3 y x = 3, que describen un único punto."
        ],
        "keyTerms": [
          "factorizar",
          "raíz",
          "raíz repetida"
        ],
        "question": "¿Cuántos puntos son solución de y = x e y = x²?",
        "choices": [
          {
            "text": "Dos: (0, 0) y (1, 1).",
            "correct": true,
            "why": "x = x² se convierte en x² − x = x(x − 1) = 0, lo que da x = 0 o x = 1 y los puntos (0, 0) y (1, 1)."
          },
          {
            "text": "Uno: (1, 1).",
            "correct": false,
            "why": "Esto pierde el origen al dividir por x. Factorizar x² − x = x(x − 1) mantiene también x = 0."
          },
          {
            "text": "Uno: (0, 0).",
            "correct": false,
            "why": "(1, 1) también satisface ambas ecuaciones. Los dos puntos son (0, 0) y (1, 1)."
          },
          {
            "text": "Ninguno.",
            "correct": false,
            "why": "Tanto (0, 0) como (1, 1) satisfacen y = x e y = x², por lo que hay dos soluciones."
          }
        ],
        "why": "x² − x = x(x − 1) = 0 da x = 0 y x = 1, por lo que tanto (0, 0) como (1, 1) son soluciones.",
        "rule": "Nunca dividas ambos lados de una ecuación por una variable que podría ser cero; mueve todos los términos a un lado y factoriza para conservar todas las raíces.",
        "formula": {
          "notation": "y = x e y = x² → x = x² → x² − x = 0 → x(x − 1) = 0\nx = 0 → y = 0 → (0, 0)\nx = 1 → y = 1 → (1, 1)\n(x − 3)² = 0 → raíz repetida x = 3 → un punto",
          "meaning": "Factorizar conserva todas las raíces, incluyendo x = 0. Dividir por x asume que x es distinto de cero y puede eliminar un punto de intersección válido.",
          "example": "Dividir x = x² por x solo da x = 1, perdiendo (0, 0). Mover términos para obtener x(x − 1) = 0 conserva ambas raíces."
        },
        "quickGo": {
          "prompt": "¿Cuántos puntos de intersección tienen y = 2x e y = x²?",
          "choices": [
            {
              "text": "Dos: (0, 0) y (2, 4).",
              "correct": true,
              "why": "2x = x² da x² − 2x = x(x − 2) = 0, así que x = 0 o x = 2 y los puntos son (0, 0) y (2, 4)."
            },
            {
              "text": "Uno: (2, 4).",
              "correct": false,
              "why": "Esto pierde (0, 0) al dividir por x. Factorizar x(x − 2) = 0 conserva ambas raíces."
            },
            {
              "text": "Uno: (0, 0).",
              "correct": false,
              "why": "(2, 4) también satisface y = 2x e y = x². Hay dos puntos de intersección."
            },
            {
              "text": "Ninguno.",
              "correct": false,
              "why": "(0, 0) y (2, 4) satisfacen 2x = x², así que hay dos intersecciones."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Lee la respuesta como una afirmación sobre la gráfica",
      "paragraphs": [
        "Cada solución es un punto que pertenece a las dos gráficas. Dos puntos significan que la recta corta la parábola dos veces. Un punto significa que es tangente. Ningún punto real significa que la recta no la toca. El discriminante te indica cuántas soluciones hay antes de resolver.",
        "Una recta no puede cortar una parábola tres veces. Al sustituir se obtiene una ecuación de segundo grado, y una ecuación de segundo grado tiene como máximo dos raíces reales. Ese es un argumento basado en la ecuación, no en el dibujo. También explica por qué una curva más alta puede dar más cruces.",
        "En una pregunta de modelización, las coordenadas deben tener significado. Supón que x es el tiempo e y es la altura. Una x negativa puede quedar fuera de la situación real. Rechaza esa raíz con un motivo. Rechazar una raíz no es lo mismo que perderla. El álgebra la encontró y el contexto la descartó."
      ],
      "taught": {
        "paragraphs": [
          "Cada intersección es una solución que se encuentra en ambas gráficas. Dos puntos significan que la recta corta a la parábola dos veces, un punto significa que es tangente y ningún punto real significa que la recta no se corta con la curva. El discriminante te indica la cantidad antes de resolver. Una recta no puede cortar a una parábola tres veces: la sustitución da una ecuación cuadrática, y una ecuación cuadrática tiene como máximo dos raíces reales.",
          "En un problema de modelado, las coordenadas necesitan un significado. Si x es el tiempo e y es la altura, una x negativa podría estar fuera de la situación real; rechaza esa raíz con una razón. Rechazar una raíz no es lo mismo que perder una: el álgebra la encontró y el contexto la descartó."
        ],
        "keyTerms": [
          "tangente",
          "discriminante",
          "intersección"
        ],
        "question": "¿Cuántas veces puede una recta encontrarse con una parábola?",
        "choices": [
          {
            "text": "Como máximo dos veces.",
            "correct": true,
            "why": "La sustitución da una ecuación cuadrática en x, que tiene como máximo dos raíces reales, por lo que las gráficas se encuentran como máximo dos veces."
          },
          {
            "text": "Exactamente dos veces.",
            "correct": false,
            "why": "La recta también puede tocar en un punto tangente o no cortarse en absoluto. Dos es el máximo, no una garantía."
          },
          {
            "text": "Como máximo tres veces.",
            "correct": false,
            "why": "La sustitución da una ecuación cuadrática, no una cúbica. Una ecuación cuadrática tiene como máximo dos raíces reales, por lo tanto, hay como máximo dos encuentros."
          },
          {
            "text": "Exactamente una vez.",
            "correct": false,
            "why": "Una recta puede cortar una parábola en dos puntos, tocarla en uno o no cortarla. No siempre es una vez."
          }
        ],
        "why": "Sustituir la recta en la parábola da una ecuación cuadrática con como máximo dos raíces reales, por lo que hay como máximo dos puntos de intersección.",
        "rule": "Una recta y una parábola se encuentran como máximo dos veces, porque la sustitución da una ecuación cuadrática con como máximo dos raíces reales; el discriminante indica qué caso se aplica.",
        "formula": {
          "notation": "discriminante > 0 → 2 raíces distintas → la recta corta la curva dos veces\ndiscriminante = 0 → 1 raíz repetida → tangente, un punto\ndiscriminante < 0 → sin raíces reales → ninguna intersección real\nla ecuación cuadrática tiene como máximo 2 raíces reales → la recta se encuentra con la parábola como máximo dos veces",
          "meaning": "La cantidad de raíces reales de la ecuación cuadrática sustituida es igual a la cantidad de puntos de intersección reales. Una raíz repetida cuenta como un punto, no dos.",
          "example": "El ejemplo de la tangente x² − 6x + 9 = 0 tiene una raíz repetida x = 3 y solo un punto (3, 3). En un modelo, una raíz fuera de la situación se rechaza con una razón, no se olvida."
        },
        "quickGo": {
          "prompt": "La recta y = 5 se encuentra con y = x² + 1 en dos puntos. ¿Cuántas raíces reales tiene la ecuación cuadrática sustituida?",
          "choices": [
            {
              "text": "Dos raíces reales distintas.",
              "correct": true,
              "why": "5 = x² + 1 da x² − 4 = 0, por lo que x = 2 o x = −2: dos raíces reales distintas y dos puntos."
            },
            {
              "text": "Una raíz real repetida.",
              "correct": false,
              "why": "x² − 4 = 0 tiene dos raíces diferentes, 2 y −2, no una raíz repetida. Una raíz repetida sería una tangente."
            },
            {
              "text": "Sin raíces reales.",
              "correct": false,
              "why": "x² − 4 = 0 se resuelve como x = 2 o x = −2, por lo que hay dos raíces reales."
            },
            {
              "text": "Tres raíces reales.",
              "correct": false,
              "why": "La ecuación sustituida x² − 4 = 0 es cuadrática, por lo que tiene como máximo dos raíces reales."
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
      "body": "x e y son coordenadas (sin unidad). Las ecuaciones indican que la recta y la curva se cruzan en x = 2 o x = −1; al cuadrado significa multiplicado por sí mismo.",
      "notation": "y = x + 3 y y = x² + 1  →  x + 3 = x² + 1  →  x² − x − 2 = 0  →  (x − 2)(x + 1) = 0  →  x = 2 o x = −1",
      "caption": "La recta es y = x + 3 y la curva es y = x² + 1. Juntas dan x² − x − 2 = 0. Los puntos son (2, 5) y (−1, 2), y cada par cumple ambas ecuaciones."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "a, b y c son coeficientes (sin unidad); el discriminante es b² − 4ac, donde b² significa b multiplicado por sí mismo (al cuadrado). La regla indica si hay dos puntos, un punto tangente o ninguno.",
      "notation": "b² − 4ac > 0: dos puntos   ·   b² − 4ac = 0: un punto tangente   ·   b² − 4ac < 0: ningún punto real",
      "caption": "Para y = x + 3 y y = x² + 1, la cuadrática reordenada tiene un discriminante de 9. Un valor positivo da dos puntos. Cero da un punto tangente y un valor negativo no da ningún punto real."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x es la coordenada desconocida, sin unidad. Las ecuaciones indican que y = x y y = x² se cruzan en x = 0 o x = 1; al cuadrado significa multiplicado por sí mismo.",
      "notation": "x = x²  →  x² − x = 0  →  x(x − 1) = 0  →  x = 0 o x = 1  →  (0, 0) y (1, 1)",
      "caption": "Para y = x y y = x², la sustitución da x² − x = 0. Al factorizar se obtiene x(x − 1) = 0, por lo que x = 0 o x = 1. Los puntos son (0, 0) y (1, 1), y dividir por x elimina el origen."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "x es la coordenada desconocida, sin unidad. El diagrama muestra que sustituir una recta en una ecuación cuadrática da una cuadrática en x con como máximo dos raíces reales, por lo que una recta y una parábola se intersecan como máximo dos veces.",
      "notation": "recta en cuadrática  →  cuadrática en x  →  como máximo dos raíces reales  →  como máximo dos puntos de intersección",
      "caption": "Sustituir una recta en una cuadrática da una cuadrática en x. Tiene como máximo dos raíces reales. Por lo tanto, una recta y una parábola no pueden cruzarse tres veces. La ecuación explica el límite y el dibujo solo lo ilustra."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Resuelve y = x + 3 y y = x² + 1.",
      "steps": [
        {
          "move": "Sustituye x + 3 por y en la curva: x + 3 = x² + 1.",
          "why": "Ambas expresiones son iguales a y, por lo tanto son iguales entre sí. Esto elimina la y y deja una sola incógnita."
        },
        {
          "move": "Agrupa todos los términos en un lado: x² − x − 2 = 0.",
          "why": "Una ecuación cuadrática debe estar igualada a cero antes de factorizar. Resta x y 3 en ambos lados."
        },
        {
          "move": "Factoriza: (x − 2)(x + 1) = 0, por lo que x = 2 o x = −1.",
          "why": "Un producto es cero solo cuando uno de sus factores es cero. Cada factor da un valor posible de x."
        },
        {
          "move": "Sustituye cada valor de x en la recta. x = 2 da y = 5. x = −1 da y = 2.",
          "why": "Un punto de corte es un par de coordenadas, no solo un valor de x. La recta da su valor de y con menos trabajo."
        },
        {
          "move": "Comprueba ambos puntos en las dos ecuaciones: (2, 5) y (−1, 2) satisfacen ambas.",
          "why": "La comprobación detecta errores de emparejamiento o de signos. Ambas ecuaciones deben cumplirse para cada punto."
        }
      ],
      "answer": "(2, 5) y (−1, 2)"
    },
    {
      "id": "w2",
      "prompt": "Resuelve y = 2x − 3 y y = x² − 4x + 6. Explica por qué hay una sola intersección.",
      "steps": [
        {
          "move": "Sustituye 2x − 3 por y: 2x − 3 = x² − 4x + 6.",
          "why": "La recta ya está en la forma y = ... Puede reemplazar directamente a y en la curva."
        },
        {
          "move": "Reordena: x² − 6x + 9 = 0.",
          "why": "Resta 2x y suma 3 en ambos lados. Luego combina los términos semejantes."
        },
        {
          "move": "Factoriza: (x − 3)² = 0, por lo que x = 3 es una raíz repetida.",
          "why": "Una raíz repetida cuenta un valor de x dos veces. No genera dos puntos diferentes."
        },
        {
          "move": "La recta da y = 2(3) − 3 = 3, por lo que el único punto es (3, 3).",
          "why": "El discriminante es cero, por lo que la recta toca a la curva. La comprobación es 3 = 2(3) − 3 y 3 = 3² − 4(3) + 6."
        }
      ],
      "answer": "(3, 3), un punto tangente con una raíz repetida"
    },
    {
      "id": "w3",
      "prompt": "Resuelve y = x + 1 y y = x² + 2. ¿Qué te dice el resultado sobre las gráficas?",
      "steps": [
        {
          "move": "Sustituye: x + 1 = x² + 2.",
          "why": "La expresión lineal reemplaza a y en la curva. Queda una sola incógnita."
        },
        {
          "move": "Reordena: x² − x + 1 = 0.",
          "why": "Resta x y 1 en ambos lados para que la cuadrática quede igualada a cero."
        },
        {
          "move": "Calcula el discriminante: (−1)² − 4(1)(1) = 1 − 4 = −3.",
          "why": "Un discriminante negativo significa que no hay raíces reales. No existe un valor real de x que se pueda emparejar con y."
        },
        {
          "move": "No hay ningún punto de corte real: el discriminante es −3, por lo que las gráficas nunca se cruzan.",
          "why": "La ausencia de raíces reales es una respuesta geométrica. No significa que el proceso esté incompleto."
        }
      ],
      "answer": "Sin intersección real; el discriminante es −3"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Los valores de x son la respuesta final y los valores de y son opcionales.",
      "whyItFails": "Un punto de corte es un par de coordenadas y un punto tiene dos valores. Decir solo x = 2 y x = −1 describe líneas verticales. No son los puntos de intersección de y = x + 3 y y = x² + 1. Los puntos son (2, 5) y (−1, 2).",
      "correction": "Después de hallar cada x, sustitúyela en la recta para obtener su valor de y. Escribe el par completo. Luego comprueba el par en ambas ecuaciones.",
      "contrast": {
        "wrong": "x = 2 o x = −1",
        "right": "(2, 5) y (−1, 2)"
      }
    },
    {
      "id": "m2",
      "belief": "Una ecuación cuadrática siempre tiene dos puntos de corte con una recta.",
      "whyItFails": "Una ecuación cuadrática puede tener dos raíces, una raíz repetida o ninguna. Toma y = 2x − 3 y y = x² − 4x + 6. Dan (x − 3)² = 0, por lo que hay un solo punto tangente. Toma y = x + 1 y y = x² + 2. Dan un discriminante negativo, por lo que no hay ningún punto real. Dos es el máximo, no una regla fija.",
      "correction": "Usa el discriminante o la gráfica para contar los puntos de corte. Un valor positivo da dos, cero da uno y negativo no da ninguno.",
      "contrast": {
        "wrong": "cada par de recta y cuadrática tiene dos soluciones",
        "right": "dos, un punto tangente o ninguno, según el discriminante"
      }
    },
    {
      "id": "m3",
      "belief": "Dividir ambos lados por x es una simplificación inofensiva.",
      "whyItFails": "Para y = x y y = x², la sustitución da x = x². Dividir por x asume que x no es cero. Pero x = 0 da el punto de corte (0, 0). La división elimina esa raíz y solo deja (1, 1).",
      "correction": "Pasa todos los términos a un lado y factoriza: x² − x = x(x − 1) = 0. Luego x = 0 o x = 1. Nunca dividas por una variable que pueda valer cero.",
      "contrast": {
        "wrong": "x = x², divide por x, entonces x = 1",
        "right": "x² − x = x(x − 1) = 0, por lo tanto x = 0 o x = 1"
      }
    },
    {
      "id": "m4",
      "belief": "Los dos valores de x se pueden combinar con los dos valores de y en cualquier orden.",
      "whyItFails": "Cada y corresponde a un único valor de x a través de la ecuación de la recta. Para y = x + 3, x = 2 da y = 5 y x = −1 da y = 2. Por lo tanto, el punto (2, 2) no pertenece a ninguna de las dos gráficas. Los valores de y no son intercambiables.",
      "correction": "Sustituye cada x por separado. Traza la flecha desde ese valor de x hasta su y correspondiente. Luego comprueba cada par terminado en ambas ecuaciones.",
      "contrast": {
        "wrong": "x = 2 o −1. Por tanto, los puntos son (2, 2) y (−1, 5)",
        "right": "(2, 5) y (−1, 2), donde cada y se obtiene de su propio x"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Resuelve y = x + 2 y y = x².",
      "hint": "Sustituye x + 2 por y. Reordénalo a x² − x − 2 = 0, factorízalo y luego usa la recta para hallar cada y.",
      "answer": "(2, 4) y (−1, 1)",
      "feedback": {
        "correct": "x + 2 = x² da x² − x − 2 = 0. Sus factores son (x − 2)(x + 1), por lo que x = 2 o x = −1. La recta da y = 4 y y = 1. Ambos puntos satisfacen y = x².",
        "incorrect": "Pasa todos los términos a un lado: x² − x − 2 = 0. Los factores son (x − 2)(x + 1). Luego sustituye cada x en la ecuación de la recta para hallar su valor de y."
      }
    },
    {
      "id": "p2",
      "prompt": "Resuelve y = 2x y y = x² + 1. ¿Cuántas intersecciones hay?",
      "hint": "Sustituye 2x por y. Reordénalo a x² − 2x + 1 = 0 e identifica el trinomio cuadrado perfecto.",
      "answer": "Una intersección en (1, 2), porque (x − 1)² = 0 tiene una raíz repetida.",
      "feedback": {
        "correct": "2x = x² + 1 da x² − 2x + 1 = 0. Esto es (x − 1)², por lo que x = 1 y y = 2. El discriminante es cero, por lo que la recta toca a la curva en un solo punto.",
        "incorrect": "La ecuación cuadrática es x² − 2x + 1 = 0, que equivale a (x − 1)². Una raíz repetida da un solo punto, no dos: (1, 2)."
      }
    },
    {
      "id": "p3",
      "prompt": "Resuelve y = x + 4 y y = x² + 2.",
      "hint": "Sustituye x + 4 por y. Reordena los términos y luego factoriza la ecuación cuadrática resultante.",
      "answer": "(2, 6) y (−1, 3)",
      "feedback": {
        "correct": "x + 4 = x² + 2 da x² − x − 2 = 0, por lo que x = 2 o x = −1. La recta da y = 6 y y = 3. Ambos pares cumplen con la curva.",
        "incorrect": "Agrupa todos los términos en un lado: x² − x − 2 = 0. Los factores son (x − 2)(x + 1). Sustituye cada x en y = x + 4 para obtener su valor de y."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Resuelve y = x + 6 e y = x².",
      "modelAnswer": "(3, 9) y (−2, 4)",
      "marking": [
        "Sustituye x + 6 por y y reordena a x² − x − 6 = 0.",
        "Factoriza a (x − 3)(x + 2) = 0 y obtiene x = 3 o x = −2.",
        "Usa la recta para obtener y = 9 e y = 4, y comprueba ambos puntos en la curva."
      ],
      "check": {
        "accepted": [
          "(3, 9) y (−2, 4)",
          "(3,9),(-2,4)",
          "(3, 9), (−2, 4)",
          "x = 3, y = 9; x = −2, y = 4",
          "(3, 9) and (−2, 4)",
          "x = 3 e y = 9; x = −2 e y = 4"
        ]
      },
      "feedback": {
        "correct": "Al igualar x + 6 = x² se obtiene x² − x − 6 = 0, que factoriza como (x − 3)(x + 2) = 0; la recta da (3, 9) y (−2, 4).",
        "incorrect": "Iguala x + 6 con x² y lleva todo a un lado: x² − x − 6 = 0. Factoriza (x − 3)(x + 2) = 0 para obtener x = 3 y x = −2, y sustituye cada x en y = x + 6 para hallar los puntos (3, 9) y (−2, 4)."
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un alumno resuelve y = 2x − 1 e y = x² − 2x + 3 y obtiene (x − 2)² = 0. Explica qué le dice esto sobre las gráficas. Indica el punto de intersección. Di por qué «una única raíz» no significa que se haya perdido una respuesta.",
      "modelAnswer": "La ecuación (x − 2)² = 0 tiene una raíz repetida en x = 2, por lo que su discriminante es cero y la recta es tangente a la parábola. La recta da y = 2(2) − 1 = 3, de modo que la única intersección es (2, 3). La ecuación de segundo grado tiene dos raíces iguales, x = 2 y x = 2, que describen el mismo punto; no existe un segundo punto distinto, por lo que no se ha perdido nada. Un discriminante positivo daría dos valores de x distintos y dos puntos, mientras que un discriminante negativo no daría ningún punto real.",
      "marking": [
        "Interpreta la raíz repetida como un caso de tangente o de discriminante cero.",
        "Obtiene el punto (2, 3) sustituyendo x = 2 en la recta.",
        "Explica que las dos raíces iguales coinciden, por lo que un punto es la respuesta completa.",
        "Contrasta esto con los casos de discriminante positivo y negativo."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Un alumno halla x = 1 y x = 4 para y = x + 1 e y = x² − 4x + 5, y luego escribe las soluciones como (1, 1) y (4, 4). Corrige las parejas y explica el error.",
      "modelAnswer": "(1, 2) y (4, 5). Los valores de y deben obtenerse sustituyendo cada x en la misma recta: 1 + 1 = 2 y 4 + 1 = 5. El alumno usó cada x como su propia y, lo cual no es la regla de la recta.",
      "marking": [
        "Corrige ambos puntos a (1, 2) y (4, 5).",
        "Explica que la coordenada y se obtiene de la recta para esa x, no se copia de x."
      ],
      "check": {
        "accepted": [
          "(1, 2) y (4, 5)",
          "(1,2),(4,5)",
          "(1, 2), (4, 5)",
          "x = 1, y = 2; x = 4, y = 5",
          "corrige a (1, 2) y (4, 5)",
          "las parejas correctas son (1, 2) y (4, 5)",
          "(1, 2) and (4, 5). The y-values must come from substituting each x into the same line: 1 + 1 = 2 and 4 + 1 = 5. The learner used each x as its own y, which is not the line's rule.",
          "(1, 2) and (4, 5)"
        ]
      },
      "feedback": {
        "correct": "Sustituiste cada x en la recta: 1 + 1 = 2 y 4 + 1 = 5, así que las parejas son (1, 2) y (4, 5).",
        "incorrect": "La y no se copia de la x: usa y = x + 1. Para x = 1, y = 2; para x = 4, y = 5. Las parejas correctas son (1, 2) y (4, 5), no (1, 1) y (4, 4)."
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Los ingresos de un pequeño taller por vender n artículos son R = 12n − n² libras, y su coste es C = 2n + 9 libras. Halla los valores de equilibrio de n resolviendo R = C. Explica qué significan las dos soluciones. Indica dónde obtiene beneficios el taller.",
      "whyItTransfers": "El alumno debe reconocer que el punto de equilibrio significa que las dos expresiones son iguales, sustituir una en la otra, resolver una ecuación de segundo grado en contexto e interpretar ambas raíces en lugar de aceptarlas automáticamente. El intervalo de beneficios requiere leer el signo de la ecuación de segundo grado entre sus raíces, lo cual es una pregunta distinta a hallar las raíces. El contexto también dota de significado al caso de dos intersecciones: un solo punto de equilibrio sería una tangente, y la ausencia de puntos reales significaría que el taller nunca cubre sus costes.",
      "answer": "Iguala 12n − n² = 2n + 9. Al reordenar queda n² − 10n + 9 = 0, por lo que (n − 1)(n − 9) = 0 y n = 1 o n = 9. En n = 1, R = 11 y C = 11; en n = 9, R = 27 y C = 27. El taller está en equilibrio con 1 artículo y con 9 artículos. Entre ellos, para 1 < n < 9, los ingresos son mayores que el coste, por lo que obtiene beneficios; fuera de ese intervalo tiene pérdidas. Ambas raíces son admisibles porque un número entero de artículos puede ser 1 o 9.",
      "marking": [
        "Iguala las expresiones de ingresos y costes y reordena a n² − 10n + 9 = 0.",
        "Factoriza o resuelve la ecuación de segundo grado para obtener n = 1 y n = 9.",
        "Comprueba ambos valores de equilibrio en R y C.",
        "Explica que los beneficios ocurren entre las raíces, no en ellas, y señala 1 < n < 9."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Resuelve y = x e y = x².",
      "answer": "x = x² da como resultado x² − x = x(x − 1) = 0, por lo que x = 0 o x = 1. Los puntos son (0, 0) y (1, 1). Dividir por x habría hecho perder el origen.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Sin resolver, ¿cuántas intersecciones reales tienen y = x + 5 e y = x² + 1? Explícalo usando el discriminante.",
      "answer": "La sustitución da x² − x − 4 = 0. Su discriminante es 1 + 16 = 17, que es positivo, por lo que hay dos intersecciones reales distintas.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Explica por qué una recta y una curva de segundo grado no pueden tener tres puntos de intersección.",
      "answer": "Sustituir la recta en la ecuación cuadrática produce una ecuación de segundo grado con una incógnita. Una ecuación de segundo grado tiene como máximo dos raíces reales, y cada intersección aporta una de esas raíces, por lo que puede haber como máximo dos puntos de intersección.",
      "when": "month-later"
    }
  ],
  "summary": [
    "¿Puedes sustituir una recta en una ecuación cuadrática y reordenarla para obtener una ecuación de segundo grado en x?",
    "¿Puedes hallar ambas raíces de la ecuación resultante sin perder ninguna?",
    "¿Puedes convertir cada valor de x en su propia pareja de coordenadas usando la recta?",
    "¿Puedes comprobar cada punto de intersección en ambas ecuaciones originales?",
    "¿Puedes usar el discriminante para decidir si hay dos, una o ninguna intersección?",
    "¿Puedes interpretar las intersecciones y las raíces rechazadas en el contexto de una gráfica o modelo?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Cada ecuación se lee como una frase independiente, la sustitución se anuncia como «reemplaza y por x más tres», y cada intersección se lee como una pareja de coordenadas nombrando sus dos valores."
    },
    {
      "need": "dyslexia",
      "alternative": "La reordenación se presenta con una operación por línea, nombrando la operación entre las líneas, para que la agrupación de términos y la factorización no queden ocultas dentro de un bloque denso de símbolos."
    },
    {
      "need": "colour-vision",
      "alternative": "La recta y la curva de la gráfica se distinguen por sus ecuaciones y etiquetas además de por el color, y el número de intersecciones se indica mediante texto junto al dibujo."
    },
    {
      "need": "motor",
      "alternative": "Todas las respuestas se escriben con el teclado. No se requiere arrastrar ninguna línea, hacer clic en una intersección ni manipular gráficas."
    },
    {
      "need": "cognitive",
      "alternative": "Los tres casos se presentan con una estructura repetida: sustituir, reordenar, discriminar, resolver, asociar, comprobar. Se siguen los mismos seis pasos en cada ejemplo resuelto."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "Toda la prosa didáctica, los ejemplos, la práctica, la evaluación y el problema de transferencia del taller son originales de OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Alcance citado en relación con el contenido de la asignatura de matemáticas del GCSE publicado para sistemas de ecuaciones con una lineal y otra cuadrática.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Equipo curricular de OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-11",
      "method": "ai-assisted-then-edited"
    }
  ],
  "reviews": [],
  "learnerTesting": [],
  "translations": [
    {
      "language": "es",
      "status": "machine",
      "translator": "OpenMind machine draft; awaiting native Spanish teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const SPANISH_TITLE = "Simultáneas con cuadráticas";
