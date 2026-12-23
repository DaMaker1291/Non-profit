import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (es). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SPANISH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "inequalities",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemáticas GCSE, álgebra: inecuaciones lineales, conjuntos solución en una recta numérica, inecuaciones compuestas y soluciones enteras",
    "level": "De Key Stage 3 a GCSE",
    "note": "Alcance citado según el contenido publicado de la materia de Matemáticas GCSE. Todas las explicaciones, los ejemplos, la práctica, la evaluación y la tarea de transferencia de la furgoneta de reparto son originales. No se reproduce texto alguno de especificaciones, libros de texto ni exámenes."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Resolver una inecuación lineal y representar su conjunto solución en una recta numérica.",
      "evidence": "El alumno resuelve 4x − 3 ≤ 17 como x ≤ 5, dibuja un círculo relleno en el 5 con la flecha hacia la izquierda y comprueba que 5 satisface la inecuación mientras que 6 no."
    },
    {
      "statement": "Explicar por qué multiplicar o dividir por un número negativo invierte la desigualdad y aplicar la regla correctamente.",
      "evidence": "El alumno resuelve −3x + 2 > 11 como x < −3, indica que dividir entre −3 invierte el orden y comprueba un valor a cada lado de −3."
    },
    {
      "statement": "Resolver una inecuación compuesta y enumerar sus soluciones enteras.",
      "evidence": "El alumno resuelve −2 ≤ 2x + 4 < 10 como −3 ≤ x < 3 y enumera −3, −2, −1, 0, 1 y 2, excluyendo el 3 porque el límite superior es estricto."
    },
    {
      "statement": "Convertir una restricción expresada con palabras en una inecuación e interpretar el resultado en su contexto.",
      "evidence": "El alumno modela un presupuesto de £20 con una cuota de entrada de £5 y entradas a £3 como 3n + 5 ≤ 20, resuelve n ≤ 5 y afirma que como máximo se pueden comprar cinco entradas."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Resuelve 5x + 4 = 19, mostrando cada operación inversa.",
        "answer": "Resta 4 a ambos miembros para obtener 5x = 15 y luego divide ambos miembros entre 5 para obtener x = 3. Se aplica la misma operación a ambos miembros para mantener la ecuación equilibrada.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d2",
        "question": "En una recta numérica, ¿qué número es mayor, −2 o −5?",
        "answer": "−2 es mayor porque está a la derecha de −5. Ser mayor significa estar más a la derecha, así que un número negativo más cercano a cero es mayor que uno más alejado de cero.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "¿Qué significa ≤ y en qué se diferencia de <?",
        "answer": "≤ significa menor o igual que, por lo que se incluye el límite. < significa estrictamente menor que, por lo que no se incluye el límite. Esa diferencia determina si el círculo está relleno o abierto.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Un ascensor puede transportar como máximo 400 kg. Cada caja pesa 25 kg y el operario pesa 80 kg. Si el operario también sube, ¿cuántas cajas enteras puede transportar el ascensor?",
    "why": "Una ecuación pide un valor, mientras que una inecuación pide un rango de valores que cumplen una restricción. Se resuelve igual que una ecuación, excepto cuando se multiplica o se divide por un número negativo, lo que invierte el orden y refleja la recta numérica."
  },
  "explanation": [
    {
      "heading": "La solución es un intervalo, no un único número",
      "paragraphs": [
        "Una inecuación compara dos expresiones en lugar de decir que son iguales. x > 3 es verdadera para todo número mayor que 3. Por tanto, la solución es todo un conjunto de números. En una recta numérica, dibuja un círculo abierto en el 3. El círculo indica que el 3 no está incluido. Una flecha hacia la derecha muestra qué valores cumplen la desigualdad. Para x ≥ 3, rellena el círculo, porque el 3 sí está incluido. El límite y la dirección son dos datos distintos. Muestra ambos.",
        "Resuelve una inecuación con los mismos pasos que una ecuación. Toma 4x − 3 ≤ 17. Suma 3 a ambos lados: 4x ≤ 20. Divide entre 4: x ≤ 5. Sumar o restar la misma cantidad afecta a ambos lados por igual. El orden no cambia. Multiplicar o dividir por un número positivo aplica el mismo factor a ambos lados. Eso también conserva el orden. Estos pasos son seguros por la misma razón que en una ecuación.",
        "Comprueba la respuesta sustituyendo valores. No te limites a releer lo que has hecho. Para x ≤ 5, prueba con 5 y con 6. En x = 5, el lado izquierdo vale 17, que es ≤ 17. En x = 6 vale 21, que no cumple. Un valor dentro y otro fuera ponen a prueba el límite y la flecha. Una respuesta que solo supera la prueba del límite puede apuntar en la dirección equivocada."
      ],
      "taught": {
        "paragraphs": [
          "Una desigualdad compara dos expresiones en lugar de decir que son iguales. La afirmación x > 3 es cierta para todo número mayor que 3, así que su conjunto solución es todo un intervalo. En una recta numérica, un círculo abierto en 3 marca que la frontera no está incluida, mientras que una flecha hacia la derecha indica qué valores cumplen. Para x ≥ 3, el círculo está relleno porque 3 sí está incluido.",
          "Resuelve una desigualdad con los mismos pasos que una ecuación: 4x − 3 ≤ 17 se convierte en 4x ≤ 20 y después en x ≤ 5. Sumar o restar la misma cantidad mueve ambos lados por igual, y multiplicar o dividir por un número positivo escala ambos lados por igual, así que el orden se mantiene. Comprueba con valores en lugar de volver a leer: x = 5 da 17 ≤ 17, que es cierto, mientras que x = 6 da 21, que no lo es."
        ],
        "keyTerms": [
          "desigualdad",
          "conjunto solución",
          "frontera"
        ],
        "question": "Resuelve 4x − 3 ≤ 17.",
        "choices": [
          {
            "text": "x ≤ 5",
            "correct": true,
            "why": "Suma 3 para obtener 4x ≤ 20 y luego divide entre 4 para obtener x ≤ 5."
          },
          {
            "text": "x ≥ 5",
            "correct": false,
            "why": "La desigualdad apunta al otro lado. Al dividir entre 4 positivo se mantiene x ≤ 5; prueba con x = 0: −3 ≤ 17 es cierto."
          },
          {
            "text": "x ≤ 20",
            "correct": false,
            "why": "Esto se detiene antes de dividir entre 4. A partir de 4x ≤ 20, divide ambos lados entre 4 para obtener x ≤ 5."
          },
          {
            "text": "x ≥ 20",
            "correct": false,
            "why": "Se debe dividir 20 entre 4 y la dirección no cambia. La solución es x ≤ 5."
          }
        ],
        "why": "Suma 3 a ambos lados: 4x ≤ 20. Divide entre 4: x ≤ 5.",
        "rule": "Sumar o restar la misma cantidad, o multiplicar o dividir por un número positivo, mantiene la dirección de una desigualdad, así que se resuelve como una ecuación.",
        "formula": {
          "notation": "4x − 3 ≤ 17\n+3: 4x ≤ 20\n÷4: x ≤ 5\ncomprueba x = 5: 4(5) − 3 = 17 ✓\ncomprueba x = 6: 4(6) − 3 = 21 ✗",
          "meaning": "La solución es todo valor a un lado de la frontera. Un círculo relleno en 5 con una flecha hacia la izquierda representa x ≤ 5, mientras que un círculo abierto indica que la frontera no está incluida.",
          "example": "En x = 5, el lado izquierdo es igual a 17, así que la frontera cumple. En x = 6 es 21, que es mayor que 17, así que los valores mayores que 5 no cumplen."
        },
        "quickGo": {
          "prompt": "Resuelve 7x + 2 < 30.",
          "choices": [
            {
              "text": "x < 4",
              "correct": true,
              "why": "Resta 2 para obtener 7x < 28 y luego divide entre 7 para obtener x < 4."
            },
            {
              "text": "x > 4",
              "correct": false,
              "why": "Al dividir entre 7 positivo se mantiene la dirección. Prueba con x = 0: 2 < 30 es cierto, así que la flecha apunta a la izquierda: x < 4."
            },
            {
              "text": "x < 28",
              "correct": false,
              "why": "Esto se detiene antes de dividir entre 7. A partir de 7x < 28, divide ambos lados entre 7 para obtener x < 4."
            },
            {
              "text": "x ≤ 4",
              "correct": false,
              "why": "El signo es estricto, así que 4 no está incluido. La solución es x < 4 con un círculo abierto en 4."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Multiplicar por un número negativo refleja la recta numérica",
      "paragraphs": [
        "El orden de dos números se invierte al multiplicar ambos por un negativo. En una recta numérica, 2 está a la derecha de 1. Pero −2 está a la izquierda de −1. Cada punto se refleja respecto al cero, por lo que toda la línea gira. Por eso −3x > 9 se convierte en x < −3. Dividir entre −3 invierte el orden. Multiplicar por −1 hace lo mismo.",
        "La regla abarca la multiplicación y la división por un negativo. No abarca la suma ni la resta. Sumar −5 a ambos lados desplaza la recta. No la invierte. Toma −3x + 2 > 11. Resta 2 para obtener −3x > 9. Divide entre −3 e invierte: x < −3. El primer paso mantiene el orden. El segundo paso lo invierte. Ambos pasos deben ser correctos para que la desigualdad sea correcta.",
        "Un error de signo es fácil de cometer y difícil de ver. Así que prueba valores en ambos lados. Prueba x = −4, que debería funcionar para x < −3. El lado izquierdo es 12 + 2 = 14, y 14 > 11 es verdadero. Prueba x = 0, que debería fallar. El lado izquierdo es 2, y 2 > 11 es falso. Una respuesta incorrecta de x > −3 falla la prueba en −4 de inmediato."
      ],
      "taught": {
        "paragraphs": [
          "Multiplicar o dividir ambos miembros de una desigualdad por un número negativo provoca una reflexión: el orden se invierte porque cada punto se refleja respecto al cero. En una recta numérica, el 2 se encuentra a la derecha del 1, pero el −2 se encuentra a la izquierda del −1, de modo que toda la recta se invierte y debes cambiar el sentido del signo de desigualdad. Por esta razón, −3x > 9 se convierte en x < −3 después de dividir entre −3.",
          "Esta inversión se aplica únicamente al multiplicar o dividir por un número negativo, nunca al sumar o restar. Para −3x + 2 > 11, restar 2 mantiene el orden y da −3x > 9; a continuación, dividir entre −3 lo invierte a x < −3. Comprueba con x = −4: −3(−4) + 2 = 14 > 11 es verdadero, mientras que x = 0 da 2 > 11, lo cual es falso."
        ],
        "keyTerms": [
          "cambiar el sentido del signo de desigualdad",
          "reflexión",
          "número negativo"
        ],
        "question": "Resuelve −3x + 2 > 11.",
        "choices": [
          {
            "text": "x < −3",
            "correct": true,
            "why": "Resta 2: −3x > 9. Divide entre −3 e invierte: x < −3."
          },
          {
            "text": "x > −3",
            "correct": false,
            "why": "Dividir entre −3 debe invertir el signo. La solución es x < −3; al probar con x = −4 se obtiene 14 > 11, lo cual funciona."
          },
          {
            "text": "x < 3",
            "correct": false,
            "why": "9 ÷ (−3) = −3, no 3. El límite es −3 y el signo se invierte a x < −3."
          },
          {
            "text": "x > 3",
            "correct": false,
            "why": "La división da −3 y el signo se invierte. La solución es x < −3."
          }
        ],
        "why": "Resta 2 para obtener −3x > 9, luego divide entre −3 e invierte el signo para obtener x < −3.",
        "rule": "Multiplica o divide ambos miembros de una desigualdad por un número negativo solo después de invertir el signo de la desigualdad; sumar o restar nunca lo invierte.",
        "formula": {
          "notation": "−3x + 2 > 11\n−2: −3x > 9   (el orden se mantiene)\n÷ (−3): x < −3   (el orden se invierte)\ncomprobación x = −4: −3(−4) + 2 = 14 > 11 ✓\nreflexión: 1 < 2 → ×(−1) → −1 > −2",
          "meaning": "Dividir o multiplicar por un número negativo refleja todos los valores respecto al cero, por lo que el lado mayor y el menor se intercambian. Sumar o restar solo desplaza la recta numérica.",
          "example": "En −3x + 2 > 11, el primer paso resta 2 y mantiene el signo; el segundo divide entre −3 y lo invierte. Al probar x = −4 se confirma que el lado verdadero está por debajo de −3."
        },
        "quickGo": {
          "prompt": "Resuelve −2x ≥ 10.",
          "choices": [
            {
              "text": "x ≤ −5",
              "correct": true,
              "why": "Divide entre −2 e invierte el signo: x ≤ −5."
            },
            {
              "text": "x ≥ −5",
              "correct": false,
              "why": "Dividir entre −2 invierte el signo. Prueba x = −6: −2(−6) = 12 ≥ 10 es verdadero, por lo que x ≤ −5."
            },
            {
              "text": "x ≤ 5",
              "correct": false,
              "why": "10 ÷ (−2) = −5, no 5. La solución es x ≤ −5."
            },
            {
              "text": "x ≥ 5",
              "correct": false,
              "why": "La división da −5 y el signo se invierte. La solución es x ≤ −5."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Una desigualdad compuesta es un intervalo con dos límites",
      "paragraphs": [
        "Toma −2 ≤ 2x + 4 < 10. Esto indica que la parte central es al menos −2 y menor que 10. Es un solo rango, no dos problemas. Aplica cada paso a las tres partes. Resta 4: −6 ≤ 2x < 6. Divide entre 2: −3 ≤ x < 3. El límite inferior está incluido y el superior no. Por lo tanto, los números enteros terminan en 2, no en 3.",
        "Los dos extremos pueden seguir reglas diferentes. Esa diferencia forma parte de la respuesta. Rellena el círculo en −3 y déjalo abierto en 3. Eso coincide con los símbolos. Supongamos que la pregunta dijera −2 < 2x + 4 ≤ 10. Entonces −3 quedaría fuera y 3 dentro. Lee los símbolos con atención. Modifican qué valores cuentan.",
        "Cuando la variable se encuentra en el centro, modifica las tres partes. Si divides entre un número negativo, ambos signos se invierten. Por lo tanto, −6 ≤ −2x < 4 se convierte en 3 ≥ x > −2. Escríbelo como −2 < x ≤ 3. El rango es el mismo. Cada límite y cada flecha han cambiado de sentido."
      ],
      "taught": {
        "paragraphs": [
          "Una desigualdad compuesta como −2 ≤ 2x + 4 < 10 describe un intervalo con dos límites. Aplica cada operación a las tres partes: resta 4 para obtener −6 ≤ 2x < 6, luego divide entre 2 para obtener −3 ≤ x < 3. El extremo inferior está incluido y el superior no, por lo que las soluciones enteras terminan en 2.",
          "Los dos extremos pueden seguir reglas diferentes: −2 < 2x + 4 ≤ 10 da como resultado −3 < x ≤ 3, dejando fuera −3 e incluyendo 3. Si divides por un negativo, invierte ambos signos; por ejemplo, −6 ≤ −2x < 4 se convierte en 3 ≥ x > −2, lo que es −2 < x ≤ 3. Cada límite se invierte al mismo tiempo."
        ],
        "keyTerms": [
          "desigualdad compuesta",
          "intervalo",
          "soluciones enteras"
        ],
        "question": "Resuelve −2 ≤ 2x + 4 < 10.",
        "choices": [
          {
            "text": "−3 ≤ x < 3",
            "correct": true,
            "why": "Resta 4 a las tres partes: −6 ≤ 2x < 6. Divide entre 2: −3 ≤ x < 3."
          },
          {
            "text": "−3 < x ≤ 3",
            "correct": false,
            "why": "Esto intercambia qué extremo está incluido. Los signos originales dan ≤ en −3 y < en 3."
          },
          {
            "text": "−3 ≤ x ≤ 3",
            "correct": false,
            "why": "El signo superior es estricto <, por lo que 3 no está incluido. La solución es −3 ≤ x < 3."
          },
          {
            "text": "−3 ≤ x < 6",
            "correct": false,
            "why": "Esto divide solo las partes central y derecha entre 2. Divide las tres: −3 ≤ x < 3."
          }
        ],
        "why": "Resta 4 a las tres partes, luego divide las tres entre 2: −3 ≤ x < 3.",
        "rule": "Aplica cada operación a las tres partes de una desigualdad compuesta e invierte ambos signos de desigualdad si multiplicas o divides por un negativo.",
        "formula": {
          "notation": "−2 ≤ 2x + 4 < 10\n−4: −6 ≤ 2x < 6\n÷2: −3 ≤ x < 3\nenteros: −3, −2, −1, 0, 1, 2\nabierto en 3, cerrado en −3",
          "meaning": "Las tres partes cambian juntas, manteniendo la expresión central entre los dos extremos. Cada extremo se incluye solo si su signo permite la igualdad.",
          "example": "Para −3 ≤ x < 3, el entero −3 funciona debido a ≤, y 3 no funciona debido a <. Los enteros son −3, −2, −1, 0, 1 y 2."
        },
        "quickGo": {
          "prompt": "Resuelve 1 < 3x − 5 ≤ 13 y enumera las soluciones enteras.",
          "choices": [
            {
              "text": "2 < x ≤ 6, por lo que 3, 4, 5, 6",
              "correct": true,
              "why": "Suma 5 a las tres: 6 < 3x ≤ 18. Divide entre 3: 2 < x ≤ 6, por lo que los enteros son 3, 4, 5 y 6."
            },
            {
              "text": "2 ≤ x < 6, por lo que 2, 3, 4, 5",
              "correct": false,
              "why": "Los signos de los extremos están intercambiados. El original da < en 2 y ≤ en 6, por lo que 2 queda fuera y 6 se incluye."
            },
            {
              "text": "2 < x ≤ 6, por lo que 3, 4, 5",
              "correct": false,
              "why": "6 se incluye debido a ≤, por lo que la lista de enteros es 3, 4, 5 y 6."
            },
            {
              "text": "6 < x ≤ 18, por lo que 7 a 18",
              "correct": false,
              "why": "Esto se detiene antes de dividir entre 3. Dividir las tres partes entre 3 da 2 < x ≤ 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La situación decide qué valores tienen sentido",
      "paragraphs": [
        "Una desigualdad da un intervalo matemático. Un problema real puede permitir solo una parte de él. Los billetes deben ser enteros. Una longitud debe ser positiva. Un tiempo no puede ser negativo. El ascensor da c ≤ 12.8. Las cajas son enteras, por lo que el máximo es 12. El álgebra encuentra la frontera. La situación dice cómo leerla.",
        "Una buena respuesta hace tres tareas. Escribe la desigualdad. La resuelve. Dice qué significa la respuesta. 'c ≤ 12.8' por sí sola deja que el lector decida sobre el 0.8 de una caja. 'Como máximo 12 cajas' responde a la pregunta. Termina nombrando la cantidad y la dirección del límite.",
        "Presta atención a la frontera en sí. Alcanzar el límite exactamente puede contar o no. 'No más de 400 kg' incluye 400. 'Menos de 400 kg' no lo hace. Relaciona el símbolo con las palabras antes de resolver. Un cálculo correcto a partir de la desigualdad incorrecta sigue siendo una respuesta incorrecta."
      ],
      "taught": {
        "paragraphs": [
          "Una desigualdad proporciona un rango matemático, pero una situación real puede permitir solo una parte del mismo: una restricción, como que las entradas deban ser números enteros, las longitudes ser positivas o los tiempos no ser negativos, limita el rango. Para el ascensor, 25c + 80 ≤ 400 da c ≤ 12.8; las cajas son un número entero, por lo que el máximo es 12 y 13 sería demasiado pesado. El álgebra encuentra el límite y la situación indica cómo interpretarlo.",
          "Una respuesta completa escribe la desigualdad, la resuelve y establece qué significa, por ejemplo, 'como máximo 12 cajas' en lugar de 'c ≤ 12.8'. Ten cuidado con las palabras que indican límites: 'no más de 400 kg' incluye 400, mientras que 'menos de 400 kg' no. Haz coincidir el símbolo con las palabras antes de resolver, porque un cálculo correcto a partir de una desigualdad incorrecta sigue siendo incorrecto."
        ],
        "keyTerms": [
          "restricción",
          "número entero",
          "límite"
        ],
        "question": "Un ascensor puede transportar como máximo 400 kg. Las cajas pesan 25 kg y el operario pesa 80 kg. ¿Cuál es el número entero máximo de cajas?",
        "choices": [
          {
            "text": "12",
            "correct": true,
            "why": "25c + 80 ≤ 400 da c ≤ 12.8, y las cajas son un número entero, por lo que el máximo es 12."
          },
          {
            "text": "13",
            "correct": false,
            "why": "13 cajas pesan 325 + 80 = 405 kg, superando el límite de 400 kg. El máximo es 12."
          },
          {
            "text": "12.8",
            "correct": false,
            "why": "12.8 es el límite algebraico, no un número entero de cajas. El máximo de cajas enteras es 12."
          },
          {
            "text": "16",
            "correct": false,
            "why": "16 proviene de 400 ÷ 25 e ignora los 80 kg del operario. Incluyendo al operario da c ≤ 12.8, por lo que son 12 cajas."
          }
        ],
        "why": "Resuelve 25c + 80 ≤ 400 para obtener c ≤ 12.8, luego toma el número entero más grande, 12.",
        "rule": "Una desigualdad proporciona el rango matemático, luego la situación real decide qué valores tienen sentido, como números enteros o una cantidad no negativa.",
        "formula": {
          "notation": "25c + 80 ≤ 400\n−80: 25c ≤ 320\n÷25: c ≤ 12.8\ncajas enteras: c ≤ 12\ncomprobar c = 12: 25(12) + 80 = 380 ≤ 400\ncomprobar c = 13: 25(13) + 80 = 405 > 400",
          "meaning": "La desigualdad resuelta da un rango y el contexto puede reducirlo aún más, por ejemplo, al requerir un número entero. Comprueba el valor límite en la situación original.",
          "example": "Como máximo 400 kg incluye 400 kg, por lo que ≤ es correcto. La respuesta c ≤ 12.8 se redondea hacia abajo a 12 porque 13 cajas excederían el límite."
        },
        "quickGo": {
          "prompt": "La entrada a una excursión escolar cuesta £5 por alumno y el autocar cuesta £40. El presupuesto es de £160. ¿Cuál es el número máximo de alumnos?",
          "choices": [
            {
              "text": "24",
              "correct": true,
              "why": "Resuelve 5n + 40 ≤ 160: entonces 5n ≤ 120 y n ≤ 24, por lo que hay como máximo 24 alumnos."
            },
            {
              "text": "32",
              "correct": false,
              "why": "32 proviene de 160 ÷ 5 e ignora el autocar de £40. Restar el autocar da 5n ≤ 120, por lo que n ≤ 24."
            },
            {
              "text": "25",
              "correct": false,
              "why": "25 alumnos cuestan 125 + 40 = 165, superando el presupuesto de £160. El número máximo es 24."
            },
            {
              "text": "120",
              "correct": false,
              "why": "120 es el dinero restante para entradas después del autocar. Divide 120 entre 5 para obtener 24 alumnos."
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
      "kind": "maths.number-line",
      "body": "x es el número desconocido, sin unidad. Un círculo relleno en 5 con una flecha a la izquierda muestra x ≤ 5; un círculo abierto en 3 con una flecha a la derecha muestra x > 3.",
      "notation": "x ≤ 5: círculo relleno en 5, flecha a la izquierda   ·   x > 3: círculo abierto en 3, flecha a la derecha",
      "caption": "El círculo y la flecha son dos afirmaciones distintas. Un círculo relleno con la flecha apuntando en la dirección incorrecta describe un conjunto diferente. Lee ambos a partir de los símbolos."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "x es el número desconocido, sin unidad. Resolver −3x + 2 > 11 resulta en x < −3: restar 2 mantiene el signo, y dividir entre −3 lo invierte.",
      "notation": "−3x + 2 > 11   →   −3x > 9   →   x < −3",
      "caption": "Restar 2 mantiene la dirección. Dividir entre −3 la invierte, porque cada punto cruza al otro lado del cero."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x es el número desconocido, sin unidad. La desigualdad compuesta −2 ≤ 2x + 4 < 10 resulta en −3 ≤ x < 3: resta 4 de las tres partes, luego divide entre 2.",
      "notation": "−2 ≤ 2x + 4 < 10   →   −6 ≤ 2x < 6   →   −3 ≤ x < 3",
      "caption": "Los números enteros son −3, −2, −1, 0, 1 y 2. El tres queda fuera porque el signo superior es estricto. El −3 está incluido porque el signo inferior permite la igualdad."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "La recta numérica muestra la regla de inversión: multiplicar 1 < 2 por −1 refleja ambos números a través del cero y da −1 > −2.",
      "notation": "1 < 2   ·   multiplicar por −1   ·   −1 > −2",
      "caption": "El número más pequeño se convierte en el mayor tras la reflexión. Todo par de valores se refleja de la misma forma. Por eso el signo se invierte cuando multiplicas o divides por un número negativo."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Resuelve 4x − 3 ≤ 17 y describe la solución en una recta numérica.",
      "steps": [
        {
          "move": "Suma 3 a ambos lados: 4x ≤ 20.",
          "why": "Sumar la misma cantidad a ambos lados los desplaza por igual. El orden no cambia."
        },
        {
          "move": "Divide ambos lados entre 4: x ≤ 5.",
          "why": "Dividir entre un número positivo mantiene la dirección. Ambos lados se reducen en el mismo factor."
        },
        {
          "move": "Dibuja un círculo relleno en 5 con una flecha apuntando a la izquierda.",
          "why": "El círculo relleno indica que el 5 sirve. La flecha muestra que los valores menores también sirven."
        },
        {
          "move": "Comprueba 5 y 6. 4 × 5 − 3 = 17 funciona. 4 × 6 − 3 = 21 no funciona.",
          "why": "Un valor dentro y otro fuera prueba el límite y la flecha."
        }
      ],
      "answer": "x ≤ 5"
    },
    {
      "id": "w2",
      "prompt": "Resuelve −3x + 2 > 11.",
      "steps": [
        {
          "move": "Resta 2 a ambos lados: −3x > 9.",
          "why": "Restar es sumar un negativo. No invierte el orden, por lo que el signo se mantiene."
        },
        {
          "move": "Divide ambos lados entre −3 e invierte el signo: x < −3.",
          "why": "Dividir entre un negativo refleja cada punto. Por tanto, la comparación también debe invertirse."
        },
        {
          "move": "Comprueba x = −4: 12 + 2 = 14. Y 14 > 11 es cierto. Comprueba x = 0: 2 > 11 es falso. El límite es x = −3, y el lado verdadero está por debajo de él.",
          "why": "Un valor a cada lado del límite confirma la dirección y la posición."
        }
      ],
      "answer": "x < −3"
    },
    {
      "id": "w3",
      "prompt": "Un viaje escolar cuesta £5 por estudiante la entrada. El autobús cuesta £40. El presupuesto total es de £160. Escribe una desigualdad para el número de estudiantes n. Resuélvela. Indica el mayor número posible de estudiantes.",
      "steps": [
        {
          "move": "Escribe el coste total como 5n + 40 y exige que sea como máximo 160: 5n + 40 ≤ 160.",
          "why": "El coste de entrada aumenta con los estudiantes. El cargo del autobús es fijo. El presupuesto establece el límite superior."
        },
        {
          "move": "Resta 40 a ambos lados: 5n ≤ 120.",
          "why": "Esto elimina el cargo fijo. Lo que queda paga las entradas de los estudiantes. La resta mantiene el signo."
        },
        {
          "move": "Divide entre 5: n ≤ 24.",
          "why": "Dividir entre un número positivo mantiene la dirección. La respuesta es el máximo de entradas para estudiantes."
        },
        {
          "move": "El mayor número entero de estudiantes es 24, con un coste total de 5 × 24 + 40 = 160.",
          "why": "Los estudiantes vienen en números enteros. Una comprobación en el límite muestra que el presupuesto se utiliza exactamente."
        }
      ],
      "answer": "5n + 40 ≤ 160, por tanto n ≤ 24; como máximo 24 estudiantes."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "El signo solo se invierte cuando la variable es negativa.",
      "whyItFails": "El signo se invierte cuando multiplicas o divides por un número negativo. No importa si la variable es negativa. Dividir 4x ≤ 20 entre 4 positivo mantiene la dirección. Dividir −4x ≤ 20 entre −4 la invierte a x ≥ −5. Mira el número por el que divides. No la respuesta.",
      "correction": "Mira el número por el que multiplicas o divides. Un negativo invierte el signo. Un positivo lo deja igual. Sumar y restar nunca lo invierten.",
      "contrast": {
        "wrong": "−4x ≤ 20 se convierte en x ≤ −5 porque la respuesta es negativa",
        "right": "−4x ≤ 20 se convierte en x ≥ −5 porque ambos lados se dividen entre −4"
      }
    },
    {
      "id": "m2",
      "belief": "El círculo es siempre abierto, porque la afirmación es una desigualdad.",
      "whyItFails": "El círculo muestra si el límite mismo cuenta. No muestra que la afirmación sea una desigualdad. Para x ≤ 5, el límite 5 satisface la desigualdad, por lo que el círculo se rellena. Para x < 5 no lo hace, por eso el círculo es abierto. Un círculo abierto omitiría el 5 cuando el 5 pertenece.",
      "correction": "Haz coincidir el círculo con el símbolo. Rellénalo para ≤ o ≥. Déjalo abierto para < o >. Luego prueba el valor límite en la original.",
      "contrast": {
        "wrong": "x ≤ 5 se dibuja con un círculo abierto en 5",
        "right": "x ≤ 5 se dibuja con un círculo relleno en 5 y una flecha hacia la izquierda"
      }
    },
    {
      "id": "m3",
      "belief": "Una desigualdad compuesta se puede resolver cambiando solo el medio.",
      "whyItFails": "Las dos comparaciones atan la parte central a ambas partes exteriores. Cambiar solo el medio rompe ese vínculo. Las desigualdades describen entonces un rango diferente. Restar 4 solo a 2x en −2 ≤ 2x + 4 < 10 compara las cosas equivocadas.",
      "correction": "Aplica cada paso a las tres partes. Si divides por un negativo, invierte ambos signos. Ambas comparaciones se han reflejado.",
      "contrast": {
        "wrong": "−2 ≤ 2x + 4 < 10 se resuelve restando 4 solo a 2x",
        "right": "−2 ≤ 2x + 4 < 10 se convierte en −6 ≤ 2x < 6, luego −3 ≤ x < 3"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Resuelve 7x + 2 < 30.",
      "hint": "Resta 2 a ambos lados. Luego divide entre 7 positivo. La dirección no debería cambiar.",
      "answer": "x < 4",
      "feedback": {
        "correct": "Resta 2: 7x < 28. Divide entre 7: x < 4. El límite 4 es abierto porque el signo es estricto.",
        "incorrect": "Los pasos dan 7x < 28, luego x < 4. Dividir entre 7 positivo no invierte el signo. El círculo en 4 es abierto porque el signo es <, no ≤."
      }
    },
    {
      "id": "p2",
      "prompt": "Resuelve −2x ≥ 10.",
      "hint": "Divide ambos lados entre −2. Decide la dirección antes de escribir la respuesta.",
      "answer": "x ≤ −5",
      "feedback": {
        "correct": "Dividir entre un negativo invierte el orden. Por tanto, −2x ≥ 10 se convierte en x ≤ −5. Comprueba x = −6. −2 × −6 = 12, y 12 ≥ 10 es cierto.",
        "incorrect": "Dividir entre −2 invierte el signo. La respuesta es x ≤ −5, no x ≥ −5. La comprobación en x = −6 funciona. La comprobación en x = 0 falla."
      }
    },
    {
      "id": "p3",
      "prompt": "Resuelve 1 < 3x − 5 ≤ 13. Enumera las soluciones enteras.",
      "hint": "Suma 5 a las tres partes. Luego divide las tres entre 3. Observa qué extremos están incluidos.",
      "answer": "2 < x ≤ 6, por tanto las soluciones enteras son 3, 4, 5 y 6.",
      "feedback": {
        "correct": "Sumar 5 da 6 < 3x ≤ 18. Dividir entre 3 da 2 < x ≤ 6. El extremo inferior queda fuera y el superior entra.",
        "incorrect": "Cada parte debe cambiar. 1 + 5 < 3x ≤ 13 + 5 da 6 < 3x ≤ 18. Luego 2 < x ≤ 6. Los enteros empiezan en 3, porque 2 queda fuera. Incluyen el 6, porque ≤ lo incluye."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Resuelve −5x ≥ 20.",
      "modelAnswer": "x ≤ −4",
      "marking": [
        "Divide ambos miembros entre −5 y cambia el sentido del signo de la desigualdad.",
        "Indica la solución como x ≤ −4 y conserva el límite negativo."
      ],
      "check": {
        "accepted": [
          "x ≤ −4",
          "x<=-4",
          "x ≤ -4"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un alumno resuelve −4x + 3 < 19 y escribe x < −4. Explica cuál es el error. Da la solución correcta. Utiliza un valor de prueba para justificar el sentido.",
      "modelAnswer": "El alumno restó 3 correctamente para obtener −4x < 16, pero luego dividió entre −4 sin invertir la desigualdad. La solución correcta es x > −4. Al probar x = 0 se obtiene 3 < 19, lo cual es verdadero, y 0 es mayor que −4. Al probar x = −5 se obtiene 23 < 19, lo cual es falso, y −5 es menor que −4. Por lo tanto, el sentido debe ser mayor que, no menor que.",
      "marking": [
        "Identifica la falta de inversión al dividir entre −4.",
        "Da la solución correcta x > −4.",
        "Utiliza un valor de prueba dentro y fuera del intervalo para justificar el sentido."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "¿Cuántos valores enteros satisfacen −1 ≤ 2x + 3 < 9?",
      "modelAnswer": "5",
      "marking": [
        "Resuelve la desigualdad compuesta para obtener −2 ≤ x < 3.",
        "Cuenta los enteros −2, −1, 0, 1 y 2, lo que da 5 valores tras excluir el 3."
      ],
      "check": {
        "accepted": [
          "5",
          "cinco",
          "five"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Una furgoneta de reparto puede transportar como máximo 900 kg. Ya lleva un conductor de 150 kg y su equipo. Cada caja tiene una masa de 32 kg. Escribe y resuelve una desigualdad para b. Indica el mayor número de cajas que se pueden cargar. Después, explica cómo cambia la respuesta con cajas de 35 kg.",
      "whyItTransfers": "El alumno debe plantear la desigualdad a partir de una restricción de capacidad, resolverla con un coeficiente positivo y redondear hacia abajo porque las cajas son enteras. La segunda parte cambia un parámetro y pide una comparación, evaluando si el alumno comprende el límite en lugar de recordar la primera respuesta.",
      "answer": "La carga es 150 + 32b, por lo que 150 + 32b ≤ 900. Resta 150: 32b ≤ 750. Divide entre 32: b ≤ 23.4375, así que como máximo son 23 cajas. Con cajas de 35 kg, 150 + 35b ≤ 900 da 35b ≤ 750 y b ≤ 21.428..., por lo que como máximo son 21 cajas. Las cajas más pesadas reducen el máximo en dos porque cada una utiliza más parte de la misma capacidad restante.",
      "marking": [
        "Escribe 150 + 32b ≤ 900 y la resuelve correctamente.",
        "Redondea hacia abajo a 23 cajas enteras y explica por qué no se permite una fracción de caja.",
        "Repite el cálculo para 35 kg y obtiene 21 cajas.",
        "Compara ambas respuestas y explica el cambio en función de la capacidad por caja."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Resuelve 2x + 7 > 15.",
      "answer": "x > 4, porque al restar 7 se obtiene 2x > 8 y dividir entre 2 conserva el sentido.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "¿Cuándo se invierte el sentido de una desigualdad?",
      "answer": "Cuando ambos miembros se multiplican o dividen por un número negativo. Sumar o restar un número negativo no la invierte, y multiplicar o dividir por un número positivo tampoco la invierte.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Resuelve −3 ≤ x + 2 < 5 y enumera las soluciones enteras.",
      "answer": "Resta 2 a todas las partes para obtener −5 ≤ x < 3. Los enteros son −5, −4, −3, −2, −1, 0, 1 y 2; el 3 queda excluido.",
      "when": "month-later"
    }
  ],
  "summary": [
    "¿Puedes resolver una desigualdad lineal y representar su conjunto solución en una recta numérica?",
    "¿Puedes explicar por qué multiplicar o dividir por un número negativo invierte la desigualdad?",
    "¿Puedes resolver una desigualdad compuesta y enumerar sus soluciones enteras?",
    "¿Puedes comprobar la solución de una desigualdad con valores dentro y fuera del intervalo?",
    "¿Puedes convertir una restricción real en una desigualdad e interpretar la respuesta en su contexto?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Cada solución en la recta numérica también se expresa con palabras, como todos los valores menores o iguales que cinco, y cada símbolo de desigualdad se lee por su nombre en lugar de como un carácter."
    },
    {
      "need": "colour-vision",
      "alternative": "Los límites incluidos y excluidos se distinguen mediante círculos llenos frente a vacíos y mediante las palabras del texto de apoyo, no solo por el color."
    },
    {
      "need": "dyslexia",
      "alternative": "La regla de cambio de signo se muestra como una línea de antes y después con la operación nombrada entre ambas, de modo que la inversión no queda oculta en un párrafo."
    },
    {
      "need": "motor",
      "alternative": "Las soluciones se introducen por teclado; no se requiere arrastrar ningún punto a lo largo de una recta numérica."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Escrito para OpenMind.",
      "reproduction": "none",
      "note": "Todo el contenido didáctico, ejemplos, práctica, evaluaciones y el ejercicio de transferencia de la furgoneta de reparto son originales de OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Alcance citado en relación con los contenidos de matemáticas de GCSE publicados para las desigualdades.",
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

export const SPANISH_TITLE = "Inecuaciones";
