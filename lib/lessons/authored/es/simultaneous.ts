import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (es). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SPANISH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "simultaneous",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemáticas para GCSE, álgebra: ecuaciones lineales simultáneas, eliminación, sustitución e interpretación gráfica",
    "level": "Key Stage 3 a GCSE",
    "note": "Alcance basado en el contenido académico publicado de matemáticas para GCSE. Todas las explicaciones, ejemplos, prácticas, evaluaciones y el caso del precio de las entradas son originales. No se reproduce ninguna especificación, libro de texto ni examen."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Explicar por qué una ecuación lineal con dos incógnitas no determina un único par de valores.",
      "evidence": "El alumno afirma que x + y = 10 tiene infinitos pares, da al menos dos ejemplos y explica que se necesita una segunda ecuación independiente para fijar un par."
    },
    {
      "statement": "Resolver un par de ecuaciones simultáneas mediante eliminación, incluso cuando primero se necesita un multiplicador.",
      "evidence": "El alumno resuelve 2x + 3y = 12 y 4x − 3y = 6 sumando para eliminar y, obtiene x = 3 y y = 2, y comprueba ambas ecuaciones originales."
    },
    {
      "statement": "Resolver un par de ecuaciones simultáneas mediante sustitución cuando una ecuación ya tiene la forma y = ... .",
      "evidence": "El alumno sustituye y = 2x + 1 en 3x + 2y = 16, resuelve 7x + 2 = 16 para obtener x = 2, y sustituye de vuelta para obtener y = 5."
    },
    {
      "statement": "Interpretar la solución gráficamente y distinguir una solución de ninguna solución o de infinitas.",
      "evidence": "El alumno explica que la solución es la intersección de dos rectas, que las rectas paralelas no dan solución y que dos copias de la misma recta dan infinitas soluciones."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Resuelve 2x + 5 = 17, mostrando cada operación inversa.",
        "answer": "Resta 5 de ambos lados para obtener 2x = 12, luego divide entre 2 para obtener x = 6. Se aplica la misma operación a ambos lados para que la ecuación permanezca equilibrada.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d2",
        "question": "Si y = 3x + 2 y x = 4, ¿cuánto vale y?",
        "answer": "Sustituye 4 por x: y = 3 × 4 + 2 = 14. La expresión da y directamente una vez que se conoce x.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "¿Qué significa que dos ecuaciones sean independientes?",
        "answer": "Significa que ninguna ecuación puede obtenerse de la otra mediante reordenación o multiplicación. Dos ecuaciones independientes proporcionan información diferente, por lo que juntas pueden fijar dos incógnitas.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Un cine vende entradas para adultos a £9 y entradas para niños a £5. Una noche se venden 40 entradas y el total es de £260. ¿Cuántas entradas de adulto y de niño se vendieron?",
    "why": "Dos condiciones a menudo restringen las mismas dos cantidades. Una ecuación lineal con dos incógnitas tiene muchos pares, pero dos ecuaciones independientes pueden fijar un único par: sus gráficas se cruzan en la solución, y la eliminación o sustitución la encuentra algebraicamente."
  },
  "explanation": [
    {
      "heading": "Una ecuación es una relación, no un valor",
      "paragraphs": [
        "Una ecuación como x + y = 10 es válida para muchos pares. (1, 9), (4, 6) y (10, 0) funcionan. Establece una relación, no un único par. Una segunda ecuación añade otra relación. Con x − y = 4, solo (7, 3) satisface ambas. Las ecuaciones son independientes cuando una no puede transformarse en la otra. Si la segunda fuera 2x + 2y = 20, repetiría la primera.",
        "La gráfica muestra cuántas soluciones existen. Cada ecuación lineal es una línea recta. Cada punto de esa línea es un par que la cumple. Una solución se encuentra en ambas líneas, por lo que es su punto de intersección. Dos líneas que no son paralelas se cruzan una vez. Las líneas paralelas nunca se cruzan. La misma línea repetida se cruza en todas partes. El álgebra y la imagen deben coincidir. Cuando no lo hacen, una de ellas es incorrecta.",
        "Una solución es un par de valores, no dos respuestas separadas. Un par solo está completo cuando ambos valores cumplen ambas ecuaciones. Comprobar una ecuación no es suficiente. Un par puede ajustarse a una línea y no a la otra. Sustituye ambos valores en las dos ecuaciones originales. Ambas deben ser ciertas."
      ],
      "taught": {
        "paragraphs": [
          "Una ecuación como x + y = 10 se cumple para muchos pares: (1, 9), (4, 6) y (10, 0) funcionan todos. Establece una relación, no un único par. Una segunda ecuación añade otra relación: con x − y = 4, solo (7, 3) satisface ambas. Dos ecuaciones que deben cumplirse a la vez son ecuaciones simultáneas; son independientes cuando una no se puede transformar en la otra, mientras que 2x + 2y = 20 simplemente repetiría la primera.",
          "En una gráfica, cada ecuación lineal es una línea recta y cada punto en ella es un par que encaja. Una solución se encuentra en ambas líneas, por lo que es su punto de intersección. Dos líneas no paralelas se cruzan una vez, las líneas paralelas nunca se cruzan y la misma línea se cruza en todas partes. Una solución es un par de valores, así que ambos valores deben comprobarse en las dos ecuaciones originales."
        ],
        "keyTerms": [
          "ecuaciones simultáneas",
          "independiente",
          "solución"
        ],
        "question": "¿Cuántas soluciones tiene x + y = 10 por sí sola?",
        "choices": [
          {
            "text": "Infinitos pares.",
            "correct": true,
            "why": "Cualquier par que sume 10 funciona, como (1, 9), (4, 6) y (10, 0), así que hay infinitos pares."
          },
          {
            "text": "Exactamente un par.",
            "correct": false,
            "why": "Muchos pares suman 10, por ejemplo (1, 9) y (4, 6). Una sola ecuación no fija un único par."
          },
          {
            "text": "Ninguna.",
            "correct": false,
            "why": "Pares como (1, 9) y (4, 6) satisfacen x + y = 10, por lo que existen soluciones."
          },
          {
            "text": "Exactamente dos pares.",
            "correct": false,
            "why": "Hay muchos más que dos. Por ejemplo, (0, 10), (5, 5) y (10, 0) funcionan todos."
          }
        ],
        "why": "Muchos pares suman 10, tales como (1, 9), (4, 6) y (10, 0), por lo que una ecuación lineal tiene infinitas soluciones.",
        "rule": "Una ecuación lineal con dos incógnitas tiene infinitos pares; dos ecuaciones lineales independientes pueden determinar un único par.",
        "formula": {
          "notation": "x + y = 10: (1, 9), (4, 6), (10, 0) funcionan todos\nsumar x − y = 4:\nsuma: 2x = 14 → x = 7\n7 + y = 10 → y = 3\ncomprobar: 7 − 3 = 4 ✓",
          "meaning": "Cada ecuación lineal es una línea de pares. Añadir una segunda ecuación independiente selecciona el único punto donde las dos líneas se encuentran.",
          "example": "Las ecuaciones x + y = 10 y x − y = 4 dan (7, 3). Comprueba ambas: 7 + 3 = 10 y 7 − 3 = 4, por lo que el par encaja en ambas relaciones."
        },
        "quickGo": {
          "prompt": "¿Cuántas soluciones tiene 2x + 2y = 20 por sí sola?",
          "choices": [
            {
              "text": "Infinitos pares.",
              "correct": true,
              "why": "Dividir entre 2 da x + y = 10, así que cualquier par que sume 10 funciona, como (0, 10) o (5, 5)."
            },
            {
              "text": "Exactamente un par.",
              "correct": false,
              "why": "Muchos pares funcionan, por ejemplo (0, 10) y (5, 5). Una ecuación da una relación, no un único par."
            },
            {
              "text": "Ninguna.",
              "correct": false,
              "why": "Pares como (0, 10) satisfacen 2x + 2y = 20, por lo que existen soluciones."
            },
            {
              "text": "Exactamente dos pares.",
              "correct": false,
              "why": "Hay infinitos pares, porque 2x + 2y = 20 es lo mismo que x + y = 10."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La eliminación elimina una incógnita al combinar las ecuaciones",
      "paragraphs": [
        "Sumar cantidades iguales a ambos lados mantiene la igualdad de una ecuación. Dos ecuaciones verdaderas pueden sumarse lado a lado. El resultado es otra ecuación verdadera. Cuando una incógnita tiene coeficientes iguales y opuestos, se cancela. Tomemos 2x + 3y = 12 y 4x − 3y = 6. Al sumar obtenemos 6x = 18, por tanto x = 3. Los términos y desaparecieron porque +3y y −3y suman cero.",
        "Una vez que se conoce una incógnita, sustitúyala en cualquiera de las ecuaciones. Introduzca x = 3 en 2x + 3y = 12. Obtiene 6 + 3y = 12. Así que 3y = 6 e y = 2. Compruebe en la otra ecuación: 12 − 6 = 6, lo cual es cierto. El par (3, 2) satisface ambas, por lo que es la solución.",
        "Si los coeficientes no coinciden, multiplique una o ambas ecuaciones. Tomemos 3x + 2y = 16 y x + y = 6. Al multiplicar la segunda por 2 obtenemos 2x + 2y = 12. Restar eso de la primera da x = 4. La sustitución hacia atrás da entonces y = 2. Multiplique toda la ecuación, no un solo término."
      ],
      "taught": {
        "paragraphs": [
          "Sumar cantidades iguales a ambos lados mantiene una ecuación verdadera, y dos ecuaciones verdaderas se pueden sumar miembro a miembro. Cuando una incógnita tiene coeficientes iguales y opuestos, se cancela: 2x + 3y = 12 más 4x − 3y = 6 da 6x = 18, por lo que x = 3. Sustituye x = 3 en cualquiera de las ecuaciones: 6 + 3y = 12 da 3y = 6 e y = 2. Comprueba (3, 2) en la segunda ecuación: 12 − 6 = 6.",
          "Si los coeficientes no coinciden, utiliza la reducción después de multiplicar una o ambas ecuaciones. Para 3x + 2y = 16 y x + y = 6, duplicar la segunda da 2x + 2y = 12; restar de la primera da x = 4, y luego la sustitución inversa da y = 2. Multiplica la ecuación completa, no solo un término."
        ],
        "keyTerms": [
          "reducción",
          "coeficiente",
          "sustituye"
        ],
        "question": "Resuelve 2x + 3y = 12 y 4x − 3y = 6.",
        "choices": [
          {
            "text": "x = 3, y = 2",
            "correct": true,
            "why": "Sumar da 6x = 18, por lo que x = 3. Sustituir da 6 + 3y = 12, por lo que y = 2."
          },
          {
            "text": "x = 2, y = 3",
            "correct": false,
            "why": "Están intercambiados. Sumar da 6x = 18, por lo que x = 3, y luego y = 2."
          },
          {
            "text": "x = 3, y = 6",
            "correct": false,
            "why": "Esto olvida dividir 6 entre 3. De 6 + 3y = 12, 3y = 6 da y = 2."
          },
          {
            "text": "x = 2, y = 2",
            "correct": false,
            "why": "Sumar da 6x = 18, no 12, por lo que x = 3. Luego y = 2, dando (3, 2)."
          }
        ],
        "why": "Sumar las ecuaciones cancela 3y: 6x = 18, por lo que x = 3. Luego 6 + 3y = 12 da y = 2.",
        "rule": "Para eliminar una incógnita, suma las ecuaciones cuando sus coeficientes sean iguales y opuestos, réstalas cuando sean iguales, y escala una ecuación primero cuando difieran.",
        "formula": {
          "notation": "2x + 3y = 12\n4x − 3y = 6\nsumar: 6x = 18 → x = 3\nsustituir: 6 + 3y = 12 → 3y = 6 → y = 2\ncomprobar: 4(3) − 3(2) = 6 ✓",
          "meaning": "Sumar o restar las dos ecuaciones elimina una incógnita. La sustitución inversa en una ecuación original encuentra entonces el otro valor.",
          "example": "Para 3x + 2y = 16 y x + y = 6, duplicar la segunda da 2x + 2y = 12. Restar de la primera deja x = 4, luego 4 + y = 6 da y = 2."
        },
        "quickGo": {
          "prompt": "Resuelve 2x + 3y = 19 y 4x − 3y = 11.",
          "choices": [
            {
              "text": "x = 5, y = 3",
              "correct": true,
              "why": "Sumar cancela 3y: 6x = 30, por lo que x = 5. Luego 10 + 3y = 19 da 3y = 9, por lo que y = 3."
            },
            {
              "text": "x = 3, y = 5",
              "correct": false,
              "why": "Comprueba ambas ecuaciones: 2(3) + 3(5) = 21, no 19. Sumar da x = 5, luego y = 3."
            },
            {
              "text": "x = 5, y = 2",
              "correct": false,
              "why": "Con x = 5, 10 + 3y = 19 da 3y = 9, por lo que y = 3, no 2."
            },
            {
              "text": "x = 6, y = 3",
              "correct": false,
              "why": "Sumar da 6x = 30, por lo que x = 5, no 6. Luego y = 3."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La sustitución utiliza una ecuación para nombrar una incógnita",
      "paragraphs": [
        "Cuando una ecuación dice y = ..., la sustitución suele ser más rápida. Toma y = 2x + 1 y 3x + 2y = 16. Sustituye y en la segunda ecuación por 2x + 1. Eso da 3x + 2(2x + 1) = 16. Desarrolla: 3x + 4x + 2 = 16. Por tanto, 7x = 14 y x = 2. Luego y = 2 × 2 + 1 = 5. El par (2, 5) cumple ambas ecuaciones.",
        "Trata la expresión sustituida como una sola cantidad. Escribir 2(2x + 1) como 4x + 1 hace que se pierda el 1 × 2. Eso cambia la ecuación y la respuesta. Los paréntesis mantienen la expresión junta mientras se desplaza. Desarrolla con cuidado después de la sustitución. Ese paso protege la solución.",
        "La sustitución también funciona cuando ninguna ecuación empieza como y = .... Despeja una ecuación para aislar x o y. Ese es el mismo trabajo que resolver una ecuación con una sola incógnita. Elige la incógnita con coeficiente 1 o −1 si puedes. Así evitas las fracciones. El método se basa en la misma idea que la reducción. Cada uno reduce el sistema a una sola incógnita."
      ],
      "taught": {
        "paragraphs": [
          "Cuando una ecuación dice y = ..., la sustitución suele ser más rápida. Para y = 2x + 1 y 3x + 2y = 16, sustituye y en la segunda ecuación por 2x + 1: 3x + 2(2x + 1) = 16. Al desarrollar se obtiene 3x + 4x + 2 = 16, así que 7x = 14 y x = 2; después y = 2 × 2 + 1 = 5, lo que da la pareja (2, 5).",
          "Trata la expresión sustituida como una sola cantidad y conserva los paréntesis, porque escribir 2(2x + 1) como 4x + 1 pierde el doble del 1. La sustitución también funciona cuando ninguna ecuación empieza por y = ...: despeja x o y en una ecuación, eligiendo un coeficiente 1 o −1 para evitar fracciones. Cada método reduce la pareja a una ecuación con una sola incógnita."
        ],
        "keyTerms": [
          "sustitución",
          "expresión",
          "despeja"
        ],
        "question": "Resuelve y = 2x + 1 y 3x + 2y = 16.",
        "choices": [
          {
            "text": "x = 2, y = 5",
            "correct": true,
            "why": "Sustituye: 3x + 2(2x + 1) = 16 da 7x + 2 = 16; por tanto, x = 2 e y = 2(2) + 1 = 5."
          },
          {
            "text": "x = 5, y = 2",
            "correct": false,
            "why": "Están intercambiados. Al sustituir se obtiene x = 2 y luego y = 2(2) + 1 = 5."
          },
          {
            "text": "x = 2, y = 1",
            "correct": false,
            "why": "Esto usa solo el +1 de y = 2x + 1 y olvida el término 2x. Con x = 2, y = 4 + 1 = 5."
          },
          {
            "text": "x = 3, y = 7",
            "correct": false,
            "why": "Comprueba en 3x + 2y = 16: 9 + 14 = 23, no 16. Al sustituir se obtiene x = 2 e y = 5."
          }
        ],
        "why": "Al sustituir y se obtiene 3x + 2(2x + 1) = 16, así que 7x = 14, x = 2 e y = 5.",
        "rule": "La sustitución reemplaza una incógnita por una expresión de la otra ecuación y reduce la pareja a una ecuación con una sola incógnita.",
        "formula": {
          "notation": "y = 2x + 1 y 3x + 2y = 16\n3x + 2(2x + 1) = 16\n3x + 4x + 2 = 16 → 7x = 14 → x = 2\ny = 2(2) + 1 = 5\ncomprobación: 3(2) + 2(5) = 16 ✓",
          "meaning": "El paréntesis mantiene junta toda la expresión mientras sustituye a y. Al desarrollar se obtiene una ecuación con una sola incógnita, y la expresión lineal permite hallar y.",
          "example": "En 3x + 2(2x + 1), el 2 multiplica a ambos términos y da 4x + 2 en lugar de 4x + 1. La comprobación en la segunda ecuación confirma la pareja (2, 5)."
        },
        "quickGo": {
          "prompt": "Resuelve 3x + y = 11 e y = x + 3.",
          "choices": [
            {
              "text": "x = 2, y = 5",
              "correct": true,
              "why": "Sustituye y: 3x + (x + 3) = 11, así que 4x = 8 y x = 2. Luego y = 2 + 3 = 5."
            },
            {
              "text": "x = 5, y = 2",
              "correct": false,
              "why": "Están intercambiados. Al sustituir se obtiene x = 2 y luego y = 2 + 3 = 5."
            },
            {
              "text": "x = 2, y = 3",
              "correct": false,
              "why": "Esto copia el +3 pero omite la x en y = x + 3. Con x = 2, y = 2 + 3 = 5."
            },
            {
              "text": "x = 4, y = 7",
              "correct": false,
              "why": "Comprueba en 3x + y = 11: 12 + 7 = 19, no 11. Al sustituir se obtiene x = 2 e y = 5."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Sin solución y soluciones infinitas son respuestas reales",
      "paragraphs": [
        "Dos rectas con la misma pendiente pero diferentes ordenadas en el origen nunca se cortan. El sistema entonces no tiene solución. El álgebra lo muestra con una afirmación falsa, como 0 = 5. Eso no es un error en la aritmética. Las ecuaciones indican que ningún par cumple ambas condiciones. No forces un valor para x en ese punto.",
        "Dos ecuaciones que representan la misma recta tienen infinitas soluciones. Multiplicar x + y = 4 por 2 da 2x + 2y = 8. Se trata de la misma relación. La reducción da entonces 0 = 0, lo cual es verdadero para cualquier punto. La respuesta es toda la recta, no un único par. Detectar este caso evita que el alumno invente una respuesta.",
        "En un problema real, el número de soluciones tiene significado. Un cruce representa un punto de equilibrio. Ningún cruce significa que dos modelos de costes nunca coinciden. Infinitas soluciones indican que ambas descripciones son idénticas. Interpreta de nuevo el resultado algebraico en el contexto de la situación. Un simple «sin solución» puede parecer un error cuando en realidad es la respuesta correcta."
      ],
      "taught": {
        "paragraphs": [
          "Dos rectas paralelas con la misma pendiente pero diferentes ordenadas al origen nunca se cortan, por lo que el par no tiene solución. La eliminación muestra esto como una afirmación falsa, tal como 0 = 5, lo cual no es un error aritmético: las ecuaciones indican que ningún par satisface ambas. No fuerces un valor para x en ese punto.",
          "Dos ecuaciones coincidentes para la misma recta tienen infinitas soluciones: multiplicar x + y = 4 por 2 da 2x + 2y = 8, la misma relación, y la eliminación da 0 = 0, lo cual es verdadero para cada punto de la recta. En contexto, un cruce es un único punto de equilibrio, que no haya cruce significa que dos modelos de costos nunca se encuentran, y que haya infinitos significa que las dos descripciones son la misma."
        ],
        "keyTerms": [
          "rectas paralelas",
          "infinitas soluciones",
          "coincidentes"
        ],
        "question": "¿Qué sucede al resolver x + y = 4 y 2x + 2y = 8?",
        "choices": [
          {
            "text": "Infinitas soluciones porque las ecuaciones describen la misma recta.",
            "correct": true,
            "why": "Dividir 2x + 2y = 8 entre 2 da x + y = 4, por lo que cada punto en esa recta satisface ambas ecuaciones."
          },
          {
            "text": "Ninguna solución porque las rectas son paralelas.",
            "correct": false,
            "why": "Las ecuaciones son equivalentes, no paralelas. Multiplicar x + y = 4 por 2 da exactamente 2x + 2y = 8."
          },
          {
            "text": "Una solución (0, 4).",
            "correct": false,
            "why": "(0, 4) funciona, pero también lo hace cualquier otro punto en x + y = 4, así que hay infinitas soluciones."
          },
          {
            "text": "Una solución (1, 3).",
            "correct": false,
            "why": "(1, 3) funciona, pero no es la única. Las dos ecuaciones describen la misma recta, por lo que cualquier punto funciona."
          }
        ],
        "why": "La segunda ecuación es solo la primera multiplicada por 2, así que la eliminación da 0 = 0 y cada punto de la recta es una solución.",
        "rule": "Las rectas paralelas no dan ninguna solución, la misma recta dos veces da infinitas soluciones y las rectas que se cortan una vez dan exactamente una solución.",
        "formula": {
          "notation": "paralelas, ordenadas al origen distintas → ninguna solución; eliminación da 0 = 5 (falso)\nx + y = 4 y 2x + 2y = 8 → eliminación da 0 = 0 (siempre cierto) → infinitos pares\npar que se corta 2x + 3y = 12 y 4x − 3y = 6 → un par (3, 2)",
          "meaning": "El resultado de la eliminación indica cuántas soluciones hay: una ecuación falsa significa ninguna, una identidad significa infinitas, y un valor definido para una incógnita significa un par.",
          "example": "Como 2(x + y = 4) es 2x + 2y = 8, la segunda ecuación no añade ninguna condición nueva. Cada punto en x + y = 4 es una solución."
        },
        "quickGo": {
          "prompt": "¿Cuántas soluciones tienen y = 2x + 1 y y = 2x + 4?",
          "choices": [
            {
              "text": "Ninguna, porque las rectas son paralelas.",
              "correct": true,
              "why": "Ambas rectas tienen pendiente 2 pero diferentes ordenadas al origen, por lo que nunca se cortan y no hay solución."
            },
            {
              "text": "Una, porque se cortan.",
              "correct": false,
              "why": "Pendientes iguales hacen que las rectas sean paralelas, por lo que nunca se cortan. No hay solución."
            },
            {
              "text": "Infinitas, porque las pendientes coinciden.",
              "correct": false,
              "why": "Que las pendientes coincidan solo hace que las rectas sean paralelas. Sus ordenadas al origen distintas significan que nunca se encuentran."
            },
            {
              "text": "Dos, porque son rectas.",
              "correct": false,
              "why": "Dos rectas se cortan a lo sumo una vez; estas son paralelas y nunca se encuentran, así que no hay solución."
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
      "body": "x e y son números desconocidos, sin unidad. Al sumar 2x + 3y = 12 y 4x − 3y = 6 se cancela y y da 6x = 18, por lo que x = 3 e y = 2.",
      "notation": "2x + 3y = 12   ·   4x − 3y = 6   ·   sumar: 6x = 18   ·   x = 3, y = 2",
      "caption": "Los términos en y son +3y y −3y, por lo que se cancelan. La nueva ecuación da x, y la sustitución inversa da y."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "x e y son coordenadas, sin unidad. La gráfica muestra cada ecuación como una línea; x + y = 10 y x − y = 4 se cruzan en (7, 3), donde ambas ecuaciones son verdaderas.",
      "notation": "x + y = 10 y x − y = 4   ·   intersección (7, 3)",
      "caption": "El punto (7, 3) se encuentra en ambas rectas. Comprobación: 7 + 3 = 10 y 7 − 3 = 4. Las rectas paralelas no comparten ningún punto. Las rectas idénticas comparten todos los puntos."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x e y son los dos números desconocidos, sin unidad. Al sustituir y = 2x + 1 en 3x + 2y = 16 se obtiene 7x + 2 = 16, por lo que x = 2 e y = 5.",
      "notation": "y = 2x + 1 en 3x + 2y = 16   →   3x + 2(2x + 1) = 16   →   7x + 2 = 16   →   x = 2, y = 5",
      "caption": "El paréntesis mantiene unidas a 2x + 1 mientras se sustituye. Desarrollarlo primero da una ecuación con una sola incógnita en x."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "A, B, C y D son cantidades, sin unidad. Si A = B y C = D, entonces A + C = B + D: sumar cantidades iguales a cantidades iguales mantiene la ecuación verdadera.",
      "notation": "si A = B y C = D, entonces A + C = B + D",
      "caption": "Esta es la misma balanza utilizada en una ecuación. Se añaden cantidades iguales a cantidades iguales, por lo que el resultado sigue siendo verdadero."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Resuelve el sistema de ecuaciones 2x + 3y = 12 y 4x − 3y = 6.",
      "steps": [
        {
          "move": "Suma las dos ecuaciones. 2x + 4x = 6x, y 3y + (−3y) = 0. Los lados derechos dan 12 + 6 = 18. Por lo tanto, 6x = 18.",
          "why": "Los coeficientes de y son iguales y opuestos. Al sumar, los términos en y se cancelan y queda una ecuación con una sola incógnita en x."
        },
        {
          "move": "Divide entre 6: x = 3.",
          "why": "La nueva ecuación contiene solo a x. Dividir entre su coeficiente da x."
        },
        {
          "move": "Sustituye x = 3 en 2x + 3y = 12. 6 + 3y = 12, por lo que 3y = 6 e y = 2.",
          "why": "Una vez que se conoce una incógnita, cualquiera de las ecuaciones se convierte en una ecuación de una sola variable."
        },
        {
          "move": "Comprueba (3, 2) en ambas: 2 × 3 + 3 × 2 = 12 y 4 × 3 − 3 × 2 = 6.",
          "why": "Una solución debe satisfacer ambas ecuaciones originales, no solo la que se usó para la sustitución."
        }
      ],
      "answer": "x = 3, y = 2"
    },
    {
      "id": "w2",
      "prompt": "Resuelve y = 2x + 1 y 3x + 2y = 16 mediante sustitución.",
      "steps": [
        {
          "move": "Reemplaza y en 3x + 2y = 16 por 2x + 1. Eso da 3x + 2(2x + 1) = 16.",
          "why": "La primera ecuación expresa y en función de x. Eso deja una sola incógnita en la segunda."
        },
        {
          "move": "Desarrolla el paréntesis. 3x + 4x + 2 = 16, por lo que 7x + 2 = 16.",
          "why": "Cada término dentro del paréntesis se multiplica por 2. Omitir el +2 altera la ecuación."
        },
        {
          "move": "Resta 2 y divide entre 7: 7x = 14, por lo que x = 2. Luego y = 2 × 2 + 1 = 5.",
          "why": "La ecuación de una sola variable da x. La expresión para y da entonces su valor."
        },
        {
          "move": "Comprueba (2, 5) en 3x + 2y = 16: 6 + 10 = 16.",
          "why": "Se usó la segunda ecuación para la sustitución. Comprobarla detecta un error de paréntesis."
        }
      ],
      "answer": "x = 2, y = 5"
    },
    {
      "id": "w3",
      "prompt": "Un teatro vende 40 entradas. Las entradas de adulto cuestan 9 £ y las de niño cuestan 5 £. El total recaudado es de 260 £. Halla el número de entradas de adulto y de niño.",
      "steps": [
        {
          "move": "Sea a las entradas de adulto y c las de niño. Escribe a + c = 40 y 9a + 5c = 260.",
          "why": "Una ecuación cuenta las entradas. La otra cuenta el dinero. Son hechos independientes sobre las mismas dos cantidades."
        },
        {
          "move": "Multiplica la primera ecuación por 5: 5a + 5c = 200. Réstala de la ecuación del dinero: 4a = 60.",
          "why": "Unos coeficientes de c iguales permiten que la resta elimine c. Lo que queda es la diferencia de coste por entrada de adulto."
        },
        {
          "move": "Divide entre 4: a = 15. Luego c = 40 − 15 = 25.",
          "why": "El recuento de adultos se halla primero. La ecuación del recuento de entradas da entonces las entradas de niño."
        },
        {
          "move": "Comprueba el dinero: 15 × 9 + 25 × 5. Eso es 135 + 125 = 260.",
          "why": "El total confirma que tanto el recuento como los precios se utilizaron correctamente."
        }
      ],
      "answer": "15 entradas de adulto y 25 entradas de niño"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Sumar las ecuaciones siempre elimina una incógnita.",
      "whyItFails": "Sumar solo elimina una incógnita cuando sus coeficientes son iguales y opuestos. Toma 2x + 3y = 12 y 4x + 3y = 18. Al sumar se obtiene 6x + 6y = 30, que todavía contiene ambas incógnitas. Restar eliminaría y, porque los coeficientes son iguales y tienen el mismo signo. Elige la operación a partir de los coeficientes.",
      "correction": "Compara los coeficientes de una incógnita. Signos opuestos significan sumar. Signos iguales significan restar. Si no ocurre ninguna, multiplica primero para hacerlos coincidir.",
      "contrast": {
        "wrong": "sumar siempre las ecuaciones para eliminar una variable",
        "right": "sumar cuando los coeficientes sean opuestos, restar cuando sean iguales; de lo contrario, escalar primero"
      }
    },
    {
      "id": "m2",
      "belief": "Una vez hallada x, cualquier y sirve.",
      "whyItFails": "La respuesta es un par, y ambos valores deben encajar en ambas ecuaciones. Pon x = 3 en 2x + 3y = 12. Entonces 6 + 3y = 12, por lo que y debe ser 2. Elegir y = 0 da 6, no 12. Un par es solución solo cuando ambos valores son correctos.",
      "correction": "Vuelve a colocar el valor conocido en una ecuación original. Resuelve para la otra incógnita. Después comprueba el par en la otra ecuación.",
      "contrast": {
        "wrong": "x = 3, por lo que cualquier y funciona",
        "right": "x = 3 fuerza que y = 2 en 2x + 3y = 12"
      }
    },
    {
      "id": "m3",
      "belief": "Dos ecuaciones siempre tienen exactamente una solución.",
      "whyItFails": "Dos rectas pueden ser paralelas. En ese caso nunca se encuentran y no hay solución. También pueden ser la misma recta. Entonces cada punto de ella es una solución. x + y = 4 y 2x + 2y = 8 son una misma relación. Por lo tanto, hay infinitos pares. El recuento corresponde al par de ecuaciones.",
      "correction": "Compara las pendientes y las ordenadas en el origen, o lee el resultado de la eliminación. Una afirmación falsa significa ninguna. Una afirmación siempre verdadera significa infinitas.",
      "contrast": {
        "wrong": "cada par de ecuaciones lineales tiene una solución",
        "right": "las rectas paralelas no dan ninguna, las rectas idénticas dan infinitas y las que se cruzan dan una"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Resuelve x + y = 10 y x − y = 4.",
      "hint": "Suma las ecuaciones. Los términos en y son opuestos, por lo que se cancelan. Después sustituye el valor de x en cualquiera de las ecuaciones.",
      "answer": "x = 7, y = 3",
      "feedback": {
        "correct": "Sumar da 2x = 14, por lo que x = 7. Al sustituir se obtiene y = 3. El par satisface ambas ecuaciones.",
        "incorrect": "Sumar elimina y porque +y y −y se cancelan. 2x = 14, por lo que x = 7. Luego 7 + y = 10 da y = 3."
      }
    },
    {
      "id": "p2",
      "prompt": "Resuelve 3x + y = 11 e y = x + 3.",
      "hint": "Sustituye x + 3 por y en la primera ecuación. Desarrolla con cuidado y luego resuelve para x.",
      "answer": "x = 2, y = 5",
      "feedback": {
        "correct": "La sustitución da 3x + x + 3 = 11, por lo que 4x = 8 y x = 2. Luego y = 2 + 3 = 5. 6 + 5 = 11 confirma la primera ecuación.",
        "incorrect": "Reemplaza y por toda la expresión x + 3. 3x + (x + 3) = 11, por lo que 4x + 3 = 11 y x = 2. Luego y = 5."
      }
    },
    {
      "id": "p3",
      "prompt": "Resuelve 2x + 3y = 16 y x + y = 6.",
      "hint": "Multiplica la segunda ecuación por 2 para que los coeficientes de x coincidan. Después resta.",
      "answer": "x = 2, y = 4",
      "feedback": {
        "correct": "Multiplicar x + y = 6 por 2 da 2x + 2y = 12. Al restar de 2x + 3y = 16 queda y = 4. Luego x + 4 = 6, por lo que x = 2. Comprobación: 4 + 12 = 16.",
        "incorrect": "Escala toda la segunda ecuación: 2x + 2y = 12. Al restar de 2x + 3y = 16 se obtiene y = 4, luego x = 2. El par es (2, 4), no (4, 2)."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Resuelve x + y = 12 y x − y = 2.",
      "modelAnswer": "x = 7, y = 5",
      "marking": [
        "Suma las ecuaciones para eliminar y y obtiene 2x = 14.",
        "Sustituye x = 7 para obtener y = 5 y comprueba ambas ecuaciones."
      ],
      "check": {
        "accepted": [
          "x = 7, y = 5",
          "x=7,y=5",
          "7,5"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un alumno que resuelve 2x + 3y = 12 y 4x + 3y = 18 suma las ecuaciones y obtiene 6x + 6y = 30. Explica por qué sumar no ayudó. Indica qué operación eliminaría y. Resuelve el par.",
      "modelAnswer": "Sumar no eliminó y porque ambas ecuaciones tienen +3y, por lo que los términos con y se suman a +6y en lugar de cancelarse. Restar la primera ecuación de la segunda elimina y porque 3y − 3y = 0. Eso da 2x = 6, por lo que x = 3. Sustituyendo en 2x + 3y = 12 da 6 + 3y = 12, por lo que y = 2. La solución es x = 3, y = 2, y satisface ambas ecuaciones. Sumar es la operación correcta solo cuando los coeficientes de la incógnita elegida son opuestos.",
      "marking": [
        "Explica que sumar coeficientes con el mismo signo produce 6y en lugar de eliminar y.",
        "Elige la resta y obtiene 2x = 6, por lo que x = 3.",
        "Sustituye para obtener y = 2 y comprueba ambas ecuaciones."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Resuelve y = x + 2 y 2x + y = 11.",
      "modelAnswer": "x = 3, y = 5",
      "marking": [
        "Sustituye x + 2 por y para obtener 3x + 2 = 11.",
        "Resuelve x = 3 y encuentra y = 5, comprobando el par."
      ],
      "check": {
        "accepted": [
          "x = 3, y = 5",
          "x=3,y=5",
          "3,5"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Las gráficas de y = x + 2 e y = 2x − 1 se cortan en el punto (3, 5). Explica qué representa la intersección. Comprueba que (3, 5) satisface ambas ecuaciones. Explica por qué dos rectas no paralelas tienen exactamente una intersección.",
      "modelAnswer": "La intersección es el par de valores que satisface ambas ecuaciones a la vez: x = 3 e y = 5 resuelven el par simultáneo. Comprobación: 3 + 2 = 5 en la primera ecuación, y 2 × 3 − 1 = 5 en la segunda. Las rectas tienen diferentes pendientes, 1 y 2, por lo que no son paralelas y deben cruzarse exactamente una vez; después de ese cruce su separación aumenta y nunca vuelven a encontrarse.",
      "marking": [
        "Explica la intersección como la solución simultánea, no solo como un punto en una recta.",
        "Sustituye (3, 5) en ambas ecuaciones y muestra 5 = 5 en cada una.",
        "Explica que diferentes pendientes significan rectas no paralelas, que se cruzan exactamente una vez."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Un centro de ocio vende 120 entradas en un mes. Una entrada de adulto cuesta £6 y una entrada de niño cuesta £3.50. El ingreso total es de £570. Encuentra el número de entradas de adulto y de niño. Luego explica qué significaría la solución si el ingreso total fuera de £600, y resuelve ese caso si tiene solución.",
      "whyItTransfers": "El alumno debe formar una ecuación de conteo y una ecuación de dinero, elegir un multiplicador que elimine una incógnita e interpretar el resultado. El segundo total cambia el lado derecho de la ecuación de dinero, por lo que el alumno debe resolver un nuevo par y compararlo, en lugar de reutilizar la primera respuesta. La tarea también pregunta si el nuevo par es físicamente posible, lo que conecta el álgebra con el contexto.",
      "answer": "Sea a las entradas de adulto y c las de niño. Entonces a + c = 120 y 6a + 3.5c = 570. Multiplica la primera ecuación por 3.5: 3.5a + 3.5c = 420. Resta de la ecuación de dinero: 2.5a = 150, por lo que a = 60. Entonces c = 60. Comprobación: 60 × 6 + 60 × 3.5 = 360 + 210 = 570. Para £600, 6a + 3.5c = 600 con a + c = 120 da 2.5a = 180, por lo que a = 72 y c = 48. Ambos conteos son números enteros y no negativos, por lo que el caso de £600 es posible; las £30 adicionales provienen de reemplazar 12 entradas de niño por 12 entradas de adulto, cada una valiendo £2.50 más.",
      "marking": [
        "Escribe ambas ecuaciones y escala la ecuación de conteo correctamente.",
        "Elimina una incógnita para obtener 60 entradas de adulto y 60 de niño para £570.",
        "Repite el método para £600 y obtiene 72 entradas de adulto y 48 de niño.",
        "Comprueba los totales y explica el cambio como el reemplazo de entradas de niño por entradas de adulto."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Resuelve x + y = 9 y x − y = 3.",
      "answer": "x = 6, y = 3, porque sumar da 2x = 12 y sustituir da y = 3.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "¿Por qué un par de rectas paralelas no tiene solución simultánea?",
      "answer": "Una solución es un punto en ambas rectas. Las rectas paralelas nunca se encuentran, por lo que ningún punto está en ambas, y las ecuaciones no tienen un par de valores común.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Resuelve 2x + y = 10 e y = x + 1.",
      "answer": "Sustituye x + 1 por y: 2x + x + 1 = 10, por lo que 3x = 9, x = 3 e y = 4. Comprobación: 6 + 4 = 10.",
      "when": "month-later"
    }
  ],
  "summary": [
    "¿Puedes explicar por qué una ecuación lineal con dos incógnitas no fija un solo par?",
    "¿Puedes resolver ecuaciones simultáneas por eliminación, escalando una ecuación cuando sea necesario?",
    "¿Puedes resolver ecuaciones simultáneas por sustitución cuando y se da como una expresión?",
    "¿Puedes interpretar una solución como la intersección de dos rectas?",
    "¿Puedes distinguir una solución de ninguna solución o de infinitas y comprobar el par en ambas ecuaciones?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Las dos ecuaciones se leen como frases separadas con sus operaciones nombradas, y la solución se lee como un par de valores en lugar de como una cadena de coordenadas."
    },
    {
      "need": "dyslexia",
      "alternative": "La eliminación se presenta una operación por línea, con la operación nombrada entre las ecuaciones, de modo que la cancelación es visible sin tener que seguir un bloque denso de símbolos."
    },
    {
      "need": "colour-vision",
      "alternative": "Las dos rectas en la representación gráfica se distinguen por sus ecuaciones y etiquetas, así como por el estilo visual, y la intersección se nombra en la leyenda."
    },
    {
      "need": "motor",
      "alternative": "Ambos valores se escriben; no se requiere arrastrar rectas ni hacer clic en un punto de intersección."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Escrito para OpenMind.",
      "reproduction": "none",
      "note": "Toda la prosa de enseñanza, ejemplos, práctica, evaluaciones y la transferencia del centro de ocio son originales de OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Alcance citado contra el contenido de la asignatura de matemáticas GCSE publicado para ecuaciones simultáneas.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Equipo del plan de estudios de OpenMind",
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

export const SPANISH_TITLE = "Ecuaciones simultáneas";
