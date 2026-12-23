import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (es). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SPANISH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "rounding",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemáticas de GCSE, número: redondeo, estimación y aproximación",
    "level": "De la Etapa Clave 2 a la Etapa Clave 3",
    "note": "Objetivo redactado de acuerdo con el contenido de la asignatura publicado; no se reproduce ningún texto de la especificación."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Redondear un número entero a la decena, centena o millar más cercano, y un número decimal a un número dado de cifras decimales.",
      "evidence": "El alumno redondea 47 a 50 y 43 a 40, redondea 396 a 400 a la centena más cercana y redondea 0.649 a 0.65 a dos cifras decimales, nombrando en cada ocasión la columna que determinó el resultado."
    },
    {
      "statement": "Elegir una precisión que haga que una estimación sea útil para la pregunta planteada.",
      "evidence": "Al preguntársele si 198 multiplicado por 41 podría ser 81,180, el alumno hace una estimación con 200 y 40 para obtener 8,000 y rechaza la respuesta por su magnitud en lugar de volver a calcularla."
    },
    {
      "statement": "Explicar por qué el redondeo puede cambiar el valor de un cálculo posterior, así como el de un único número.",
      "evidence": "El alumno afirma que redondear ambos factores antes de multiplicar puede alejar la estimación del producto exacto, de modo que una estimación comprueba la magnitud y no sustituye al cálculo."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "En 4,782, ¿en qué columna se encuentra el 7 y cuál es su valor?",
        "answer": "En la columna de las centenas, por lo que el 7 vale setecientos.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "¿Qué columna vale más, la de las decenas o la de las centenas?",
        "answer": "Las centenas, porque cada columna vale diez veces la de su derecha.",
        "targets": [
          "place-value"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Un estadio anuncia una asistencia de unas cuarenta y ocho mil personas. Los torniquetes contaron 47,832. Nadie miente y nadie ganó 168 personas. El número exacto fue sustituido por un número redondo cercano de un tamaño elegido para el anuncio.",
    "why": "El redondeo sustituye un número por el número más cercano con una precisión elegida. La precisión es el valor posicional al que redondeas, por lo que se determina antes de leer cualquier dígito. Un dígito a la derecha de esa posición indica la distancia, y exactamente la mitad es una convención que debe acordarse."
  },
  "explanation": [
    {
      "heading": "La posición a la que redondeas decide qué cifra indica la distancia",
      "paragraphs": [
        "Redondear a la decena más próxima significa que el resultado debe ser múltiplo de diez. Por tanto, la cifra de las unidades desaparece. El número se encuentra entre las dos decenas que lo rodean. Cuarenta y tres está a tres de cuarenta y a siete de cincuenta. Cuarenta es la más cercana, por lo que 43 se convierte en 40. La cifra de las unidades, 3, está por debajo del punto medio situado en 5.",
        "El razonamiento se repite con cualquier nivel de precisión. Redondear a la centena más próxima conserva la columna de las centenas y anula el resto. Ahora la cifra de las decenas indica a qué distancia se encuentra el número de cada centena vecina. Redondear a dos cifras decimales conserva las centésimas y anula las columnas posteriores. La tercera cifra decimal mide entonces la distancia. Exactamente una cifra decide el resultado. Todas las cifras situadas por debajo se descartan sin leerlas.",
        "La regla habitual de «cinco o más redondea hacia arriba» se basa en un supuesto. Asume que el número está exactamente a mitad de camino cuando la cifra decisiva es 5. Cincuenta y cinco se encuentra a la misma distancia de cincuenta y de sesenta. La regla asume que aumentamos ante un empate de este tipo. Observa también lo que sigue a la cifra decisiva. En el caso de 4.749, la cifra decisiva es 4, por lo que el resultado es 4.700. En el caso de 4.751, la cifra decisiva es 5, por lo que el resultado es 4.800.",
        "Elegir la precisión precede a la lectura de cualquier cifra. La pregunta determina qué precisión es útil. La cifra de asistentes a un estadio se puede expresar con precisión de un millar. Un extracto bancario necesita el céntimo exacto. Una vez elegida la precisión, una sola cifra indica la distancia. Así es como la precisión controla el resultado."
      ],
      "taught": {
        "paragraphs": [
          "La precisión es el valor posicional al que se redondea. Redondear 4.782 a la centena más próxima significa que la respuesta debe ser el múltiplo de 100 más próximo, por lo que la columna de las centenas es la última que se conserva. El número se encuentra entre 4.700 y 4.800. Solo el dígito situado inmediatamente a la derecha de la precisión determina qué vecino está más cerca: aquí, el dígito de las decenas es 8.",
          "Un dígito decisivo de 5 o más redondea el dígito conservado hacia arriba; de 0 a 4 lo deja como está. Todos los dígitos situados más a la derecha se descartan sin afectar a la elección. Esto funciona con cualquier precisión: para dos cifras decimales, se lee la tercera cifra decimal; para la decena más próxima, se lee la cifra de las unidades."
        ],
        "keyTerms": [
          "precisión",
          "más próximo",
          "valor posicional"
        ],
        "question": "Redondea 4.782 a la centena más próxima.",
        "choices": [
          {
            "text": "4,800",
            "correct": true,
            "why": "La cifra de las centenas es 7 y la cifra de las decenas es 8. Como 8 es mayor o igual que 5, se redondea hacia arriba a 4.800."
          },
          {
            "text": "4,700",
            "correct": false,
            "why": "Esto lee el dígito incorrecto. El dígito de las decenas 8 es el que decide, no el dígito de las unidades 2."
          },
          {
            "text": "5,000",
            "correct": false,
            "why": "Esto redondea al millar más próximo, no a la centena más próxima. El dígito de las decenas 8 solo redondea hacia arriba las centenas."
          },
          {
            "text": "4,780",
            "correct": false,
            "why": "Esto redondea a la decena más próxima. Para la centena más próxima, la respuesta termina en dos ceros."
          }
        ],
        "why": "El dígito de las decenas se encuentra inmediatamente a la derecha del lugar de las centenas, y el 8 redondea hacia arriba el dígito de las centenas.",
        "rule": "Nombra la columna a la que vas a redondear, lee el único dígito a su derecha y redondea hacia arriba cuando ese dígito sea 5 o más.",
        "formula": {
          "notation": "4.782 a la centena más próxima:\nconservar centenas: 7, leer siguiente dígito: 8\n8 ≥ 5 → redondear hacia arriba\n4.782 → 4.800\n4.749 a la centena más próxima → 4.700",
          "meaning": "La precisión indica la última columna que se conserva. El dígito siguiente mide qué valor vecino está más cerca.",
          "example": "4.782 está a una distancia de 18 de 4.800 y a 82 de 4.700, por lo que 4.800 está más cerca. El dígito de las decenas 8 es el indicador de esa distancia."
        },
        "quickGo": {
          "prompt": "Redondea 3.951 a la centena más próxima.",
          "choices": [
            {
              "text": "4,000",
              "correct": true,
              "why": "El dígito de las decenas es 5, por lo que el dígito de las centenas 9 se redondea hacia arriba. Diez centenas forman un millar, lo que genera un acarreo para dar 4.000."
            },
            {
              "text": "3,900",
              "correct": false,
              "why": "Esto ignora el dígito de las decenas 5 y trunca. Como el 5 redondea hacia arriba, el dígito de las centenas aumenta."
            },
            {
              "text": "3,950",
              "correct": false,
              "why": "Esto redondea a la decena más próxima, no a la centena más próxima."
            },
            {
              "text": "3,000",
              "correct": false,
              "why": "Esto redondea hacia abajo al millar más próximo en lugar de hacia arriba en la columna de las centenas."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "El punto medio es una elección, por lo que debe acordarse",
      "paragraphs": [
        "Algunos números se sitúan exactamente a mitad de camino entre dos candidatos. Ningún candidato está más cerca, por lo que una prueba de distancia no puede decidir. Las personas entonces acuerdan una regla. En las matemáticas escolares, un empate se redondea hacia arriba. Cuarenta y cinco al diez más cercano se convierte en cincuenta. Como otro ejemplo, 0.65 a una cifra decimal se convierte en 0.7. Esto es una convención más que un hecho sobre los números. Existen otras convenciones, y las calculadoras pueden usar una de ellas.",
        "Un empate se resolvió por acuerdo, por lo que cualquier respuesta debe indicar qué regla se aplicó. Eso también explica por qué redondear una lista antes de sumar puede dar un total diferente. Cada decisión de empate empuja el total acumulado en una dirección. Muchos empujones en la misma dirección se vuelven visibles. Una respuesta cuidadosa indica la regla utilizada, y así el lector puede seguir el resultado."
      ],
      "taught": {
        "paragraphs": [
          "Un número situado exactamente en la mitad entre dos candidatos está a la misma distancia de ambos, por lo que la distancia por sí sola no permite elegir. 0,65 está en la mitad entre 0,6 y 0,7. En las matemáticas escolares la convención es que un empate redondea hacia arriba, por lo que 0,65 a una cifra decimal pasa a ser 0,7. Cuarenta y cinco a la decena más próxima pasa a ser 50.",
          "Esta es una convención, no un hecho sobre los números, y otros sistemas a veces utilizan reglas de empate diferentes. Indica qué regla has utilizado. Redondear una lista antes de sumar también puede cambiar el total, ya que cada empate desplaza el total acumulado en la dirección acordada."
        ],
        "keyTerms": [
          "mitad",
          "convención",
          "empate"
        ],
        "question": "¿Cuál es el valor de 0,65 redondeado a una cifra decimal según la regla escolar habitual?",
        "choices": [
          {
            "text": "0.7",
            "correct": true,
            "why": "0,65 está en la mitad entre 0,6 y 0,7, y la convención escolar redondea el empate hacia arriba."
          },
          {
            "text": "0.6",
            "correct": false,
            "why": "Esto redondea el empate hacia abajo. La convención escolar redondea hacia arriba los casos en la mitad."
          },
          {
            "text": "0.65",
            "correct": false,
            "why": "La pregunta pide una cifra decimal, por lo que solo puede quedar un dígito después de la coma."
          },
          {
            "text": "1.0",
            "correct": false,
            "why": "Este no es el valor más próximo a 0,65. Está mucho más lejos que 0,6 o 0,7."
          }
        ],
        "why": "Un valor situado exactamente en la mitad necesita una regla de empate, y la convención escolar lo redondea hacia arriba.",
        "rule": "Un número situado exactamente en la mitad entre dos valores redondeados se redondea hacia arriba según la convención escolar, y se debe indicar la regla utilizada.",
        "formula": {
          "notation": "0,65 está en la mitad entre 0,6 y 0,7\nconvención escolar: el empate redondea hacia arriba\n0,65 → 0,7\n45 a la decena más próxima → 50\n2,34 → 2,3; 2,35 → 2,4",
          "meaning": "Cuando las dos distancias son iguales, decide la regla de empate acordada. Los empates redondean hacia arriba por convención.",
          "example": "2,35 a una cifra decimal está exactamente en la mitad, por lo que se redondea hacia arriba a 2,4. El número 2,34 está por debajo de la mitad, por lo que se queda en 2,3."
        },
        "quickGo": {
          "prompt": "¿Cuál es el valor de 3,45 redondeado a una cifra decimal usando la regla de que el empate redondea hacia arriba?",
          "choices": [
            {
              "text": "3.5",
              "correct": true,
              "why": "3,45 está en la mitad entre 3,4 y 3,5, por lo que la regla de empate lo redondea hacia arriba a 3,5."
            },
            {
              "text": "3.4",
              "correct": false,
              "why": "Esto redondea el empate hacia abajo. Según la convención escolar, el valor en la mitad se redondea hacia arriba."
            },
            {
              "text": "3.46",
              "correct": false,
              "why": "Esto tiene dos cifras decimales, no una, y no está redondeado."
            },
            {
              "text": "4.0",
              "correct": false,
              "why": "Esto redondea al número entero más próximo, no a una cifra decimal."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Cascadas de redondeo y estimaciones que no son respuestas",
      "paragraphs": [
        "Un dígito redondeado puede obligar a cambiar a todos los dígitos superiores. Tomemos 9.96 redondeado a un decimal. El dígito de las centésimas, 6, hace que la columna de las décimas suba de nueve a diez. Un diez en la columna de las décimas se lleva a la columna de las unidades. Por tanto, el resultado es 10.0, y no 9.10. El acarreo se comporta exactamente igual que en la suma en columna. Por eso un resultado puede ganar un dígito más.",
        "Una estimación hecha a partir de valores redondeados solo da un orden de magnitud. Nunca sustituye al valor exacto. Doscientos por cuarenta es ocho mil. Un resultado como 81,180 tiene el tamaño incorrecto, por lo que se ha cometido un error en alguna parte. Sin embargo, un resultado como 8,118 también encaja en ese tamaño. Solo la multiplicación exacta puede decidir entre ambos. Una estimación puede descartar una respuesta, pero no confirmarla.",
        "La misma comprobación sirve para una diferencia o un cociente. Redondea ambos números a un tamaño manejable y haz el cálculo mental sencillo. Una tienda utiliza esto para detectar un error en el total de la caja en un segundo. Recuerda que la estimación solo indica la magnitud. Escribe el resultado exacto como respuesta."
      ],
      "taught": {
        "paragraphs": [
          "Redondear un dígito hacia arriba puede acarrear un acarreo a la columna de la izquierda. En 9.96 a un decimal, el dígito de las centésimas, 6, redondea el dígito de las décimas, 9, hacia arriba hasta 10. Las diez décimas se trasladan a la columna de las unidades, por lo que la respuesta es 10.0, no 9.10. Mantén las posiciones decimales indicadas porque el cero muestra la precisión que se solicitó.",
          "Una estimación reemplaza los números por otros redondeados, por lo que informa únicamente del tamaño. Puede descartar una respuesta con una magnitud incorrecta, pero no puede confirmar los dígitos exactos. Para 412 × 19, 400 × 20 = 8,000 descarta 81,200, aunque 7,940 también tiene el tamaño correcto. Solo el cálculo exacto decide entre respuestas plausibles."
        ],
        "keyTerms": [
          "acarreo",
          "estimación"
        ],
        "question": "¿Cuál es el resultado de redondear 9.96 a un decimal?",
        "choices": [
          {
            "text": "10.0",
            "correct": true,
            "why": "El dígito de las centésimas, 6, redondea el 9 de las décimas hacia arriba. Esto transporta una unidad completa, por lo que 9.96 se convierte en 10.0."
          },
          {
            "text": "9.10",
            "correct": false,
            "why": "Una sola columna decimal no puede contener 10. Las diez décimas pasan a la columna de las unidades para formar 10.0."
          },
          {
            "text": "9.9",
            "correct": false,
            "why": "Esto redondea hacia abajo. El dígito de las centésimas es 6, que es 5 o más, por lo que el dígito de las décimas se redondea hacia arriba."
          },
          {
            "text": "10.96",
            "correct": false,
            "why": "Esto se redondea a un número entero pero deja los dígitos decimales anteriores. Un lugar decimal deja solo la columna de las décimas."
          }
        ],
        "why": "Diez décimas pasan a la columna de las unidades, y el lugar de las décimas se muestra como 0 para mantener un lugar decimal.",
        "rule": "Cuando al redondear hacia arriba un dígito se convierte en 10, se pasa a la columna de la izquierda y se mantiene el cero en el lugar redondeado.",
        "formula": {
          "notation": "9.96 a 1 cifra decimal\nel dígito de las centésimas 6 redondea el 9 hacia arriba\n9.9 + 0.1 = 10.0\nestimación: 412 × 19 ≈ 400 × 20 = 8,000",
          "meaning": "El dígito redondeado llega a diez y se traslada a la izquierda. La estimación da el tamaño pero no los dígitos exactos.",
          "example": "El producto exacto de 412 × 19 es 7,828, que se ajusta a la estimación de 8,000. Una respuesta de 78,280 es diez veces mayor y se rechaza."
        },
        "quickGo": {
          "prompt": "Una estimación da 298 × 41 ≈ 300 × 40 = 12,000. ¿Qué resultado es imposible?",
          "choices": [
            {
              "text": "121,770",
              "correct": true,
              "why": "Esto es aproximadamente diez veces 12,000, por lo que su magnitud está muy por encima de lo que permite la estimación."
            },
            {
              "text": "12,177",
              "correct": false,
              "why": "Esto está cerca de 12,000, por lo que tiene un tamaño plausible. La estimación no puede rechazarlo."
            },
            {
              "text": "11,800",
              "correct": false,
              "why": "Esto está cerca de 12,000 y tiene el tamaño correcto. Una estimación no puede probarlo ni rechazarlo basándose únicamente en el tamaño."
            },
            {
              "text": "12,500",
              "correct": false,
              "why": "Esto está un poco por encima de 12,000, lo cual es un tamaño plausible para el producto."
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
      "body": "La lista muestra 47 redondeado a 50, 396 redondeado a 400 y 0.649 redondeado a 0.65 a dos cifras decimales, cada uno a la posición indicada más cercana.",
      "notation": "47 → 50 (a la decena más cercana) · 396 → 400 (a la centena más cercana) · 0.649 → 0.65 (2 cifras decimales)",
      "caption": "La precisión se elige primero. Decide qué cifra mide la distancia a los dos valores más cercanos. Redondea 47 a la decena más cercana y la cifra de las unidades decide. Redondea 0.649 a dos cifras decimales y la tercera posición decide."
    },
    {
      "id": "r2",
      "kind": "maths.number-line",
      "body": "La recta numérica muestra 47 entre 40 y 50. Está más cerca de 50, por lo que redondear a la decena más cercana da 50.",
      "notation": "40 — 45 — 47 — 50",
      "caption": "Cuarenta y siete está a tres de cincuenta y a siete de cuarenta. La decena más cercana es cincuenta, por lo que se redondea hacia arriba. La marca de la mitad en cuarenta y cinco es el límite que nombra la regla del 5. Un número a la izquierda de esa marca se redondea hacia abajo.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 40,
          "max": 50,
          "ticks": [
            {
              "value": 45,
              "label": "45 a la mitad"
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
        "caption": "47 está a tres pasos de 50 y a siete de 40, y la marca en 45 señala el límite de la mitad que nombra la regla. Como 47 se encuentra a la derecha de ese límite, se redondea hacia arriba a 50, no hacia abajo a 40; las distancias a cada extremo son las que determinan la elección."
      }
    },
    {
      "id": "r3",
      "kind": "maths.area-model",
      "body": "La imagen muestra 4 decenas y 7 fichas sueltas. Siete está más cerca de una fila completa de diez, por lo que redondear a la decena más cercana da 5 decenas.",
      "notation": "4 decenas + 7 sueltas → 5 decenas",
      "caption": "Siete fichas sueltas están más cerca de una fila completa de diez. Están más lejos de una fila vacía. Esa es la prueba de distancia representada como una imagen. Las fichas sueltas de 5 o más completan la siguiente fila, y 4 o menos se quedan atrás."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Redondea 4,782 a la centena más cercana.",
      "steps": [
        {
          "move": "Nombra la columna a la que se va a redondear. Es la columna de las centenas, donde se encuentra el 7.",
          "why": "La precisión indica la última columna que sobrevive. Todas las columnas a su derecha se eliminan. Así que nombra las columnas antes de decidir."
        },
        {
          "move": "Lee la cifra situada justo a su derecha. Es la cifra de las decenas, que es 8.",
          "why": "Esa cifra indica la distancia a las dos centenas vecinas. Es la única cifra que puede cambiar el resultado."
        },
        {
          "move": "El 8 es cinco o más, por lo que las centenas aumentan y el resto se limpia. El resultado es 4,800.",
          "why": "4,782 está a dieciocho de 4,800 y a ochenta y dos de 4,700. El 8 es el que indica que 4,800 está más cerca."
        }
      ],
      "answer": "4,800"
    },
    {
      "id": "w2",
      "prompt": "Redondea 0.649 a dos cifras decimales e indica por qué el resultado necesita una tercera posición.",
      "steps": [
        {
          "move": "Mantén dos columnas después del punto. La cifra de las centésimas es la última que se conserva.",
          "why": "Dos cifras decimales significa décimas y centésimas. Nombrar la columna superviviente evita que el redondeo caiga en la cifra incorrecta."
        },
        {
          "move": "Lee la tercera cifra decimal, que es 9. Es cinco o más, por lo que las centésimas aumentan en uno.",
          "why": "El 9 mide la distancia a las centésimas vecinas. El número está más cerca de 0.65 que de 0.64."
        },
        {
          "move": "Escribe 0.65, con dos cifras decimales y sin cifras adicionales.",
          "why": "Una tercera posición reclamaría una precisión que el redondeo acaba de eliminar. El resultado ofrece únicamente la precisión solicitada."
        }
      ],
      "answer": "0.65"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "La última cifra del número decide si se redondea hacia arriba.",
      "whyItFails": "La última cifra solo mide la distancia para la columna de su izquierda. Redondea 4,782 a la centena más cercana leyendo el 2 y obtendrás 4,700. Eso está a ochenta y dos de distancia. El 4,800 está a solo dieciocho de distancia. La cifra que importa se encuentra justo a la derecha de la precisión. La cifra final nunca lo es.",
      "correction": "Nombra primero la columna a la que estás redondeando. Luego lee la única cifra a su derecha. Todas las cifras más a la derecha se eliminan sin mirar. Ninguna de ellas puede cambiar qué vecino está más cerca.",
      "contrast": {
        "wrong": "4,782 a la centena más cercana es 4,700, decidido por el 2 final",
        "right": "4,782 a la centena más cercana es 4,800, decidido por el 8 en la columna de las decenas"
      }
    },
    {
      "id": "m2",
      "belief": "Una estimación cercana a tu resultado demuestra que el resultado es correcto.",
      "whyItFails": "El redondeo cambia los números antes del cálculo. Por lo tanto, una estimación indica un tamaño, no una comprobación de cifras. Doscientos por cuarenta es ocho mil. Tanto 8,118 como 7,940 se ajustan a ese tamaño, y como mucho uno es el producto. Una estimación puede rechazar un tamaño incorrecto. No puede confirmar uno correcto.",
      "correction": "Usa la estimación para descartar respuestas del tamaño incorrecto. Luego realiza el cálculo exacto. Compruébalo de otra manera, mediante un segundo método o trabajando hacia atrás. La coincidencia en el tamaño es necesaria, pero no suficiente.",
      "contrast": {
        "wrong": "198 × 41 ≈ 8,000, por lo que 8,118 debe ser correcto",
        "right": "198 × 41 ≈ 8,000, lo que descarta 81,180 pero deja las cifras para el cálculo exacto"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Redondea 3,951 a la centena más cercana.",
      "hint": "Encuentra primero la cifra de las centenas. Luego lee únicamente la cifra a su derecha.",
      "answer": "4,000, porque la cifra de las decenas 5 redondea las centenas hacia arriba y el acarreo llega a los millares",
      "feedback": {
        "correct": "Has seguido el acarreo hasta el final. Ahí es donde este tipo de ejercicio suele fallar.",
        "incorrect": "La cifra de las centenas es 9. Redondearla hacia arriba forma diez centenas, y eso se transporta a los millares."
      }
    },
    {
      "id": "p2",
      "prompt": "Redondea 6.487 a dos cifras decimales.",
      "hint": "Nombra la columna que sobrevive. Luego lee la cifra inmediatamente posterior.",
      "answer": "6.49, porque la tercera cifra decimal es 7",
      "feedback": {
        "correct": "Se conservan dos posiciones y la tercera decidió el resultado.",
        "incorrect": "La cifra de las centésimas es 8 y la siguiente cifra es 7. Por lo tanto, las centésimas suben a 9."
      }
    },
    {
      "id": "p3",
      "prompt": "Estima 397 × 21. Di si 8,337 es razonable.",
      "hint": "Redondea 397 a 400 y 21 a 20. Multiplica esos valores en su lugar.",
      "answer": "Alrededor de 8,000, por lo que 8,337 es razonable pero la estimación no puede confirmarlo",
      "feedback": {
        "correct": "Has usado la estimación para lo que sirve, y nada más.",
        "incorrect": "Cuatrocientos por veinte es ocho mil. Un resultado cercano a ocho mil es razonable, pero no está demostrado."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Redondea 0.649 a dos cifras decimales.",
      "modelAnswer": "0.65",
      "marking": [
        "Conserva exactamente dos cifras decimales en la respuesta.",
        "Redondea las centésimas hacia arriba porque la tercera cifra decimal es 9.",
        "Rechaza 0.650 como una respuesta de tres cifras decimales, aunque tenga el mismo valor que 0.65, porque no muestra la precisión solicitada."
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
      "prompt": "Un alumno redondea 4.782 a la centena más próxima y escribe 4.700, explicando que la última cifra es un 2, por lo que el número se redondea hacia abajo. Explica qué ha fallado.",
      "modelAnswer": "Observó la última cifra en lugar de la cifra situada inmediatamente a la derecha de la columna de las centenas. Redondear a la centena más próxima conserva las centenas y anula las decenas y unidades, por lo que la cifra de las decenas, que es 8, es la que decide: 4.782 está a dieciocho de 4.800 y a ochenta y dos de 4.700, por lo que 4.800 está más cerca. El 2 se descarta y nunca se consulta.",
      "marking": [
        "Identifica que se utilizó la cifra incorrecta para decidir.",
        "Nombra la cifra de las decenas como la que indica la distancia.",
        "Da 4.800 y lo justifica con las distancias a cada centena vecina."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Un alumno quiere una estimación rápida de 48 × 21. ¿Debe redondear ambos números a la decena más próxima o a la centena más próxima? Explica qué elección da una estimación más útil y por qué.",
      "modelAnswer": "Redondear ambos a la decena más próxima: 48 se convierte en 50 y 21 en 20, lo que da 50 × 20 = 1.000. Esto se acerca al valor exacto de 1.008 y conserva el tamaño de ambos factores. Redondear a la centena daría 0 × 0 = 0 para 48 y 21, lo que arruina la estimación. La precisión debe coincidir con el tamaño de los números y el propósito de la estimación.",
      "marking": [
        "Elige la decena más próxima en lugar de la centena más próxima.",
        "Da la estimación 50 × 20 = 1.000 (o un equivalente correcto).",
        "Explica que redondear estos números a centenas hace que pierdan su tamaño y vuelve inútil la estimación."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Un alumno redondea 2.49 a 2.5 y luego multiplica por 4, obteniendo 10. El producto exacto es 9.96. Explica por qué el cálculo redondeado es mayor. Indica si la estimación sigue siendo útil.",
      "modelAnswer": "2.49 se redondeó hacia arriba a 2.5, por lo que el factor redondeado es mayor que el factor exacto. Multiplicar por 4 mantiene ese incremento, dando 10 en lugar de 9.96. La diferencia es 0.04, que es pequeña, por lo que la estimación es útil para comprobar el tamaño de la respuesta, pero no debe presentarse como el producto exacto. El redondeo cambia el valor del cálculo posterior, no solo el aspecto del número.",
      "marking": [
        "Identifica que 2.49 se redondeó hacia arriba, por lo que el factor redondeado es mayor.",
        "Explica que el aumento se traslada al producto, dando 10 en lugar de 9.96.",
        "Indica que la estimación es útil para comprobar el tamaño, pero no es la respuesta exacta."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Una organización benéfica informa de que 12.847 personas asistieron a un evento, y un periódico publica «unos 13.000». Un segundo periódico publica «unos 12.800». Ambos están redondeados a partir del mismo recuento. Explica qué precisión eligió cada periódico. Indica cuál es más útil para un lector que comprueba el aforo de un estadio de 13.000 asientos.",
      "whyItTransfers": "El alumno tiene que elegir una precisión para un fin determinado en lugar de para un número, y justificar por qué un redondeo es más útil que otro. Ese criterio es la habilidad que se busca, y no resulta visible en un simple ejercicio de redondeo.",
      "answer": "El primer periódico redondeó al millar más próximo y el segundo a la centena más próxima. Para la pregunta del estadio, el millar más próximo es más útil, porque la comparación se realiza frente a una capacidad de unos trece mil y la cifra de 13.000 responde directamente a ello.",
      "marking": [
        "Nombra la precisión que utilizó cada periódico.",
        "Conecta la elección de la precisión con la pregunta que se hace el lector.",
        "Justifica una elección en lugar de declarar que ambas son igual de buenas."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Redondea 47 a la decena más próxima.",
      "answer": "50, porque está a tres de cincuenta y a siete de cuarenta.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Redondea 9.96 a una cifra decimal.",
      "answer": "10.0, porque redondear las décimas hacia arriba afecta a las unidades.",
      "when": "month-later"
    },
    {
      "id": "x3",
      "prompt": "Redondea 3.847 a la centena más próxima y a la decena más próxima. Explica por qué las respuestas difieren.",
      "answer": "A la centena más próxima es 3.800, porque la cifra de las decenas es 4. A la decena más próxima es 3.850, porque la cifra de las unidades es 7. La precisión cambia qué cifra es la que decide.",
      "when": "week-later"
    }
  ],
  "summary": [
    "¿Puedes elegir la precisión y leer únicamente la cifra que decide?",
    "¿Puedes explicar por qué los valores intermedios necesitan una convención acordada?",
    "¿Puedes gestionar el acarreo en un redondeo y usar una estimación para rechazar tamaños erróneos?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "La columna redondeada y la cifra que decide se anuncian por su nombre, por lo que la decisión está disponible sin necesidad de ver qué cifra hay al lado."
    },
    {
      "need": "dyslexia",
      "alternative": "Los números se muestran con encabezados de columna y la cifra que decide aparece en un recuadro, por lo que la posición que se lee se ve claramente en lugar de tener que deducirla."
    },
    {
      "need": "colour-vision",
      "alternative": "La cifra que decide se marca con un recuadro y una etiqueta, nunca únicamente mediante color."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Escrito para OpenMind.",
      "reproduction": "none",
      "note": "Todas las explicaciones, ejemplos, ejercicios y evaluaciones de esta lección son originales de OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Alcance citado conforme al contenido publicado de matemáticas del GCSE para número.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Equipo curricular de OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-04",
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

export const SPANISH_TITLE = "Redondeo y estimación";
