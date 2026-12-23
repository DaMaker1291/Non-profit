import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (es). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SPANISH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "standard-form",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemáticas para GCSE, número: notación científica, conversión entre forma ordinaria y notación científica, comparación de magnitudes y cálculo con números en notación científica",
    "level": "Key Stage 3 a GCSE",
    "note": "Alcance basado en el contenido publicado de la asignatura de matemáticas para GCSE. Todas las explicaciones, ejemplos, elementos de práctica, evaluaciones y la tarea de transferencia de datos son originales. No se reproduce texto de especificaciones, extractos de libros de texto ni preguntas de examen."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Escribir un número grande o pequeño en notación científica y explicar el signo del exponente a partir de la dirección en la que se movió el punto decimal.",
      "evidence": "El alumno escribe 3,600,000 como 3.6 × 10⁶ y 0.00042 como 4.2 × 10⁻⁴, indicando que seis lugares a la izquierda dan un exponente positivo y cuatro lugares a la derecha dan un exponente negativo."
    },
    {
      "statement": "Convertir un número de notación científica a forma ordinaria sin perder ni inventar ceros.",
      "evidence": "El alumno escribe 5.08 × 10³ como 5,080 y 2.7 × 10⁻² como 0.027, colocando los dígitos del coeficiente en lugar de contar ceros por suposición."
    },
    {
      "statement": "Multiplicar y dividir números en notación científica combinando los coeficientes y aplicando las leyes de los exponentes a las potencias de diez.",
      "evidence": "El alumno calcula (3 × 10⁵) × (4 × 10⁻²) como 1.2 × 10⁴ y (6 × 10⁷) ÷ (3 × 10³) como 2 × 10⁴, ajustando el coeficiente cuando sale del rango de 1 a 10."
    },
    {
      "statement": "Comparar dos números en notación científica por su orden de magnitud y usar esa comparación para juzgar una afirmación sobre la escala.",
      "evidence": "El alumno afirma que 3.4 × 10⁴ es diez veces 3.4 × 10³ porque los exponentes difieren en uno, sin expandir ninguno de los dos números."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "indices-intro",
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "En el número 4072, ¿qué representa el 4 y qué representa el 7?",
        "answer": "El 4 representa cuatro unidades de millar, porque está cuatro lugares a la izquierda de las unidades. El 7 representa siete decenas, porque está un lugar a la izquierda de las unidades. Moverse un lugar a la izquierda multiplica el valor de un dígito por diez.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "¿Cuánto es 10³ × 10² y qué sucede con los exponentes cuando se multiplican potencias con la misma base?",
        "answer": "10³ × 10² = 10⁵. Los exponentes se suman porque el primer factor aporta tres dieces y el segundo aporta dos más, haciendo un total de cinco dieces multiplicados entre sí.",
        "targets": [
          "indices-intro"
        ]
      },
      {
        "id": "d3",
        "question": "¿Cuánto es 10⁻² como fracción y por qué un exponente negativo produce una fracción en lugar de un número negativo?",
        "answer": "10⁻² = 1 ÷ 10² = 1/100. Un exponente negativo registra la división por esa cantidad de factores de diez, no un valor negativo; el resultado es positivo y menor que uno.",
        "targets": [
          "indices-intro"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "El Sol está a unos 150,000,000 km de la Tierra. Un cabello humano mide unos 0.00007 m de ancho. ¿Cómo puedes escribir ambos con un coeficiente corto y una potencia de diez?",
    "why": "La ciencia utiliza tamaños que difieren por muchas potencias de diez, donde un cero faltante cambia la respuesta por un factor de diez. La notación científica mantiene los dígitos en un coeficiente y registra la escala como una potencia de diez."
  },
  "explanation": [
    {
      "heading": "El coeficiente contiene los dígitos; la potencia contiene la escala",
      "paragraphs": [
        "Un número está en notación científica cuando tiene la forma A × 10ⁿ. A es mayor o igual a 1 y menor que 10. n es un número entero. A contiene los dígitos y 10ⁿ contiene el tamaño. Los dígitos de 3 600 000 son 3 y 6, por lo que A es 3.6. En 3.6 la coma está después del 6. En 3 600 000 está seis posiciones a la derecha. Muévela seis posiciones a la izquierda y obtendrás 3.6. Por lo tanto, 3 600 000 es 3.6 × 10⁶. El exponente es positivo porque el número es mayor que 3.6.",
        "Un número menor que uno se mueve en sentido contrario. El primer dígito distinto de cero de 0.00042 es 4. La coma debe moverse cuatro posiciones a la derecha para situarse después de él, dando 4.2. El coeficiente ahora es mayor que el número original. La potencia de diez debe hacerlo pequeño de nuevo: 4.2 × 10⁻⁴. Un exponente negativo no es un valor negativo. Registra la división por cuatro dieces. Por tanto, 4.2 × 10⁻⁴ es positivo, mientras que −4.2 × 10⁴ es negativo.",
        "El rango 1 ≤ A < 10 hace que la forma sea única. Sin él, 36 × 10⁵ y 0.36 × 10⁷ encajarían ambos. Una misma cantidad tendría dos respuestas que parecen diferentes. Fijar A entre 1 y 10 le da a cada número distinto de cero una única notación científica. El cero es la excepción. No tiene un dígito principal distinto de cero, por lo que se escribe como 0."
      ],
      "taught": {
        "paragraphs": [
          "Un número está en notación científica cuando se escribe como A × 10ⁿ, donde A es al menos 1 y menor que 10, y n es un número entero. El coeficiente A contiene las cifras y 10ⁿ indica la magnitud. Las cifras de 3,600,000 son 3 y 6, por lo que A es 3.6; el punto se desplaza seis lugares a la izquierda, resultando en 3.6 × 10⁶. El exponente es positivo porque el número es mayor que 3.6.",
          "Un número menor que uno desplaza el punto en la dirección contraria. En 0.00042, la primera cifra distinta de cero es 4, y el punto se desplaza cuatro lugares a la derecha para obtener 4.2, por lo que el número es 4.2 × 10⁻⁴. Un exponente negativo registra una división por decenas; no hace que el valor sea negativo. El rango 1 ≤ A < 10 hace que la notación sea única, siendo el cero la excepción, escrito como 0."
        ],
        "keyTerms": [
          "notación científica",
          "coeficiente",
          "exponente"
        ],
        "question": "¿Qué número está escrito en notación científica?",
        "choices": [
          {
            "text": "3.6 × 10⁶",
            "correct": true,
            "why": "El coeficiente 3.6 está entre 1 y 10, y el exponente 6 es un número entero, por lo que está en notación científica."
          },
          {
            "text": "36 × 10⁵",
            "correct": false,
            "why": "36 no es menor que 10. Al dividir el coeficiente entre 10 y sumar 1 al exponente, se obtiene 3.6 × 10⁶."
          },
          {
            "text": "0.36 × 10⁷",
            "correct": false,
            "why": "0.36 es menor que 1. Al multiplicarlo por 10 y reducir el exponente en 1, se obtiene 3.6 × 10⁶."
          },
          {
            "text": "10 × 10⁶",
            "correct": false,
            "why": "10 no es menor que 10. El coeficiente debe cumplir 1 ≤ A < 10, por lo que se escribe 1 × 10⁷."
          }
        ],
        "why": "La notación científica requiere un coeficiente desde 1 hasta menos de 10, por lo que solo 3.6 × 10⁶ cumple los requisitos.",
        "rule": "Un número está en notación científica cuando se escribe como A × 10ⁿ con 1 ≤ A < 10 y n un número entero.",
        "formula": {
          "notation": "3,600,000 = 3.6 × 10⁶\n0.00042 = 4.2 × 10⁻⁴\nrango: 1 ≤ A < 10\n−4.2 × 10⁴ es negativo, mientras que 4.2 × 10⁻⁴ es positivo",
          "meaning": "El coeficiente mantiene las cifras entre 1 y 10. Un exponente positivo hace que el número sea más grande; un exponente negativo lo hace más pequeño que el coeficiente.",
          "example": "Desplazar el punto a la izquierda desde 3,600,000 hasta 3.6 requiere seis lugares, por lo que el exponente es +6. Desplazarlo a la derecha desde 0.00042 hasta 4.2 requiere cuatro lugares, por lo que el exponente es −4."
        },
        "quickGo": {
          "prompt": "Escribe 0.00063 en notación científica.",
          "choices": [
            {
              "text": "6.3 × 10⁻⁴",
              "correct": true,
              "why": "Coloca el punto después de la primera cifra distinta de cero, 6, obteniendo 6.3. Se desplaza cuatro lugares a la derecha, por lo que el exponente es −4."
            },
            {
              "text": "6.3 × 10⁻³",
              "correct": false,
              "why": "El punto se desplaza cuatro lugares desde 0.00063 hasta 6.3, no tres. El exponente es −4."
            },
            {
              "text": "63 × 10⁻⁵",
              "correct": false,
              "why": "63 no es menor que 10, por lo que no es notación científica. Es igual a 6.3 × 10⁻⁴."
            },
            {
              "text": "6.3 × 10⁴",
              "correct": false,
              "why": "El número original es menor que 1, por lo que el exponente debe ser negativo: 6.3 × 10⁻⁴."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Convertir de nuevo consiste en colocar dígitos, no en contar ceros",
      "paragraphs": [
        "Convierte 5.08 × 10³ de nuevo a un número ordinario. Mueve el punto tres lugares a la derecha: 5.08, 50.8, 508, luego 5080. Los dígitos 5, 0 y 8 mantienen su orden. Solo el punto se mueve. La respuesta es 5,080, no 508,000 y no 5,008. Contar ceros a simple vista es donde surgen los errores. El coeficiente puede contener ya un cero. Coloca los dígitos del coeficiente en su lugar.",
        "Un exponente negativo mueve el punto a la izquierda. Para 2.7 × 10⁻², mueve dos lugares a la izquierda: 0.27, luego 0.027. El cero antes del punto no es un dígito significativo. Marca dónde se sitúa el punto. La regla es la misma para cada coeficiente. El exponente da el número de lugares. Su signo da la dirección. Escribe el paso intermedio una vez para detectar si un punto se ha movido demasiado.",
        "Comprueba el tamaño de la respuesta respecto al exponente. Un exponente positivo da un número al menos tan grande como el coeficiente. Un exponente negativo da un número menor que uno. Si 2.7 × 10⁻² diera como resultado 270, la dirección sería incorrecta. Los dígitos aún podrían ser correctos. La comprobación toma un segundo y detecta lo que una página llena de ceros oculta."
      ],
      "taught": {
        "paragraphs": [
          "Para convertir 5.08 × 10³ a un número ordinario, mueve el punto decimal tres lugares a la derecha: 5.08, 50.8, 508, luego 5,080. Los dígitos 5, 0 y 8 mantienen su orden; solo se mueve el punto. El coeficiente puede contener un cero, así que coloca los dígitos en lugar de contar ceros.",
          "Un exponente negativo mueve el punto a la izquierda: 2.7 × 10⁻² se convierte en 0.027 después de dos lugares a la izquierda. El cero antes del punto marca el valor posicional, no es una cifra significativa. Comprueba el tamaño respecto al exponente: un exponente positivo da un número al menos tan grande como el coeficiente, mientras que un exponente negativo da un número menor que uno."
        ],
        "keyTerms": [
          "punto decimal",
          "número ordinario",
          "valor posicional"
        ],
        "question": "Escribe 5.08 × 10³ como un número ordinario.",
        "choices": [
          {
            "text": "5,080",
            "correct": true,
            "why": "Mueve el punto decimal tres lugares a la derecha: 5.08 → 50.8 → 508 → 5,080."
          },
          {
            "text": "5,008",
            "correct": false,
            "why": "Esto trata el cero en 5.08 como un lugar para desplazar. Mover tres lugares da 5,080."
          },
          {
            "text": "508",
            "correct": false,
            "why": "Esto mueve el punto solo dos lugares. Tres lugares a la derecha desde 5.08 da 5,080."
          },
          {
            "text": "50,800",
            "correct": false,
            "why": "Esto mueve el punto cuatro lugares. El exponente es 3, así que la respuesta es 5,080."
          }
        ],
        "why": "El exponente 3 mueve el punto tres lugares a la derecha, convirtiendo 5.08 en 5,080.",
        "rule": "Para convertir desde la notación científica, mueve el punto decimal el número de lugares indicado por el exponente: a la derecha para positivo y a la izquierda para negativo.",
        "formula": {
          "notation": "5.08 × 10³: mueve 3 a la derecha → 5,080\n2.7 × 10⁻²: mueve 2 a la izquierda → 0.027\n4.07 × 10³: mueve 3 a la derecha → 4,070",
          "meaning": "El exponente indica cuántos lugares mover el punto, y su signo indica la dirección. Mantén los dígitos del coeficiente en orden mientras lo mueves.",
          "example": "En 5.08 × 10³ el cero se sitúa entre el 5 y el 8, así que la respuesta es 5,080, no 5,008. La comprobación consiste en mover el punto atrás tres lugares para recuperar 5.08."
        },
        "quickGo": {
          "prompt": "Escribe 3.4 × 10⁻³ como un número ordinario.",
          "choices": [
            {
              "text": "0.0034",
              "correct": true,
              "why": "Mueve el punto decimal tres lugares a la izquierda desde 3.4: 0.34, 0.034, 0.0034."
            },
            {
              "text": "0.034",
              "correct": false,
              "why": "Esto mueve el punto dos lugares a la izquierda. El exponente es −3, así que mueve tres lugares hasta 0.0034."
            },
            {
              "text": "3,400",
              "correct": false,
              "why": "Esto mueve el punto en la dirección equivocada. Un exponente negativo hace que el número sea menor que 1, resultando en 0.0034."
            },
            {
              "text": "0.00034",
              "correct": false,
              "why": "Esto mueve el punto cuatro lugares a la izquierda. El exponente es −3, dando 0.0034."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La multiplicación y la división separan los dígitos de las potencias",
      "paragraphs": [
        "La multiplicación puede reorganizarse. (3 × 10⁵) × (4 × 10⁻²) es igual a (3 × 4) × (10⁵ × 10⁻²). Los coeficientes dan 12. Las potencias dan 10³. El resultado es 12 × 10³, que no está en notación científica. 12 no es menor que 10. Escribe 12 como 1.2 × 10¹ y suma las potencias: 1.2 × 10⁴. Ese ajuste no es solo ordenar. Restaura el rango permitido.",
        "La división resta los exponentes. Divide el trabajo en coeficientes y potencias: (6 ÷ 3) × (10⁷ ÷ 10³). Eso es 2 × 10⁴. Un coeficiente menor que 1 necesita que se mueva un factor de diez hacia atrás. (2 × 10³) ÷ (8 × 10⁵) da 0.25 × 10⁻². Mueve un diez de la potencia para obtener 2.5 × 10⁻³. El exponente disminuye en uno porque el coeficiente aumentó diez veces.",
        "La suma y la resta requieren primero igualar las potencias. 4.2 × 10⁵ + 3.5 × 10⁴ no es 7.7 × 10⁹. Haz que la potencia menor coincida: 3.5 × 10⁴ = 0.35 × 10⁵. Luego suma 4.2 + 0.35 = 4.55, por lo que la respuesta es 4.55 × 10⁵. El exponente permanece en la escala mayor. Es posible que el coeficiente necesite ser reescrito después. Mantén los tres métodos separados."
      ],
      "taught": {
        "paragraphs": [
          "Para la multiplicación en notación científica, reorganiza las partes: (3 × 10⁵) × (4 × 10⁻²) = (3 × 4) × (10⁵ × 10⁻²) = 12 × 10³. El coeficiente 12 no es menor que 10, así que escribe 12 = 1.2 × 10¹ y suma la potencia para obtener 1.2 × 10⁴. Las leyes de los exponentes combinan las potencias de diez mientras los coeficientes se multiplican.",
          "Para la división, divide los coeficientes y resta los exponentes: (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴. Si el coeficiente es menor que 1, mueve un factor de diez: (2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³. Para la suma o resta, primero reescribe ambos números con la misma potencia de diez: 4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵."
        ],
        "keyTerms": [
          "leyes de los exponentes",
          "potencia de diez",
          "notación científica"
        ],
        "question": "Calcula (3 × 10⁵) × (4 × 10⁻²) en notación científica.",
        "choices": [
          {
            "text": "1.2 × 10⁴",
            "correct": true,
            "why": "Multiplica los coeficientes: 3 × 4 = 12. Suma los exponentes: 5 + (−2) = 3, lo que da 12 × 10³ = 1.2 × 10⁴."
          },
          {
            "text": "12 × 10³",
            "correct": false,
            "why": "Esto es igual en valor pero no está en notación científica, porque 12 no es menor que 10. Se convierte en 1.2 × 10⁴."
          },
          {
            "text": "1.2 × 10³",
            "correct": false,
            "why": "Ajustar 12 a 1.2 elimina un factor de diez del coeficiente, por lo que el exponente debe aumentar a 10⁴."
          },
          {
            "text": "1.2 × 10⁷",
            "correct": false,
            "why": "El exponente 5 + (−2) es 3, no 7. Sumar 5 y 2 ignora el signo negativo en −2."
          }
        ],
        "why": "Multiplica 3 por 4 para obtener 12, suma los exponentes para obtener 10³, luego escribe 12 × 10³ como 1.2 × 10⁴.",
        "rule": "Para multiplicar o dividir números en notación científica, combina los coeficientes y aplica las leyes de los exponentes a las potencias de diez, luego ajusta el coeficiente de nuevo al rango de 1 a 10.",
        "formula": {
          "notation": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴\n(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴\n(2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³\n4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵",
          "meaning": "Los coeficientes se multiplican o dividen como números ordinarios. Las potencias de diez siguen las leyes de los exponentes, y el coeficiente se ajusta si sale del rango de 1 a 10.",
          "example": "Dividir 2 entre 8 da 0.25, que es menor que 1. Escribir 0.25 como 2.5 × 10⁻¹ suma uno al exponente, dando 2.5 × 10⁻³."
        },
        "quickGo": {
          "prompt": "Calcula (8 × 10⁶) ÷ (2 × 10²) en notación científica.",
          "choices": [
            {
              "text": "4 × 10⁴",
              "correct": true,
              "why": "Divide los coeficientes: 8 ÷ 2 = 4. Resta los exponentes: 6 − 2 = 4, así que la respuesta es 4 × 10⁴."
            },
            {
              "text": "4 × 10⁸",
              "correct": false,
              "why": "Esto suma los exponentes en lugar de restarlos. La división resta: 6 − 2 = 4."
            },
            {
              "text": "4 × 10³",
              "correct": false,
              "why": "Restar los exponentes da 6 − 2 = 4, no 3. La respuesta es 4 × 10⁴."
            },
            {
              "text": "16 × 10⁴",
              "correct": false,
              "why": "Esto multiplica 8 por 2 en lugar de dividir. El coeficiente es 8 ÷ 2 = 4."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "El exponente es una etiqueta de orden de magnitud",
      "paragraphs": [
        "Compara los exponentes antes que los coeficientes. 3.4 × 10⁴ y 3.4 × 10³ comparten un coeficiente. El primero es diez veces el segundo porque su exponente es una unidad mayor. 9 × 10³ es menor que 1.1 × 10⁴, aunque 9 es mayor que 1.1. El exponente gana, porque multiplica por otro diez. Los exponentes iguales dejan que los coeficientes decidan.",
        "Este es el lenguaje de los órdenes de magnitud. Un paso en el exponente es un factor de diez. Tres pasos son un factor de mil. Decir que una cantidad es dos órdenes mayor es una afirmación sobre los exponentes. No dice nada sobre los coeficientes exactos. La afirmación es aproximada a propósito. Eso se ajusta a mediciones con solo una o dos cifras significativas.",
        "La etiqueta también expone la falsa precisión. Escribir 150,000,000 km sugiere que cada cero fue medido. No fue así. Escribir 1.5 × 10⁸ km establece dos cifras significativas y una escala. El número de dígitos en el coeficiente es una afirmación sobre la precisión. La notación científica hace visible esa afirmación. Un alumno que lee el exponente ve tanto el tamaño como la honestidad."
      ],
      "taught": {
        "paragraphs": [
          "Compara primero los exponentes, no los coeficientes. 3.4 × 10⁴ es diez veces mayor que 3.4 × 10³ porque su exponente es una unidad más grande. 9 × 10³ es más pequeño que 1.1 × 10⁴, aunque 9 sea mayor que 1.1, porque el exponente multiplica por otro diez. Cuando los exponentes coinciden, los coeficientes deciden.",
          "Un paso en el exponente es un factor de diez, y tres pasos son un factor de mil, por lo que un orden de magnitud es una comparación aproximada de escala. La notación científica también hace visibles las cifras significativas: escribir 150,000,000 km sugiere que se midió cada cero, mientras que 1.5 × 10⁸ km indica dos cifras significativas y una escala."
        ],
        "keyTerms": [
          "orden de magnitud",
          "exponente",
          "cifras significativas"
        ],
        "question": "¿Qué número es mayor: 9 × 10³ o 1.1 × 10⁴?",
        "choices": [
          {
            "text": "1.1 × 10⁴, porque su exponente es mayor.",
            "correct": true,
            "why": "9 × 10³ = 9,000 y 1.1 × 10⁴ = 11,000. El exponente mayor tiene más peso que el coeficiente menor."
          },
          {
            "text": "9 × 10³, porque 9 es mayor que 1.1.",
            "correct": false,
            "why": "Los coeficientes no pueden compararse directamente cuando los exponentes difieren. 9 × 10³ es 9,000, mientras que 1.1 × 10⁴ es 11,000."
          },
          {
            "text": "Son iguales.",
            "correct": false,
            "why": "9 × 10³ es 9,000 y 1.1 × 10⁴ es 11,000, por lo que no son iguales."
          },
          {
            "text": "9 × 10³, porque 10³ tiene tres ceros.",
            "correct": false,
            "why": "1.1 × 10⁴ tiene la mayor potencia de diez, 10,000, por lo que es el número mayor."
          }
        ],
        "why": "El exponente decide primero: 10⁴ es diez veces 10³, así que 1.1 × 10⁴ = 11,000 es mayor que 9 × 10³ = 9,000.",
        "rule": "Compara números en notación científica primero por sus exponentes, porque un paso en el exponente es un factor de diez; solo si los exponentes son iguales se deben comparar los coeficientes.",
        "formula": {
          "notation": "9 × 10³ = 9,000\n1.1 × 10⁴ = 11,000\npor tanto 1.1 × 10⁴ > 9 × 10³\nexponente una unidad mayor = ×10\n3.4 × 10⁴ = 34,000; 3.4 × 10³ = 3,400",
          "meaning": "Un exponente mayor siempre hace que el número sea mayor, sin importar los coeficientes, porque cada paso del exponente multiplica por diez. Los exponentes iguales se comparan mediante sus coeficientes.",
          "example": "Un salto de 10² a 10³ es un factor de diez, igual que de 10⁰ a 10¹. Por eso un paso de exponente en notación científica eclipsa a un pequeño cambio de coeficiente."
        },
        "quickGo": {
          "prompt": "¿Qué es mayor: 4.8 × 10⁵ o 8.1 × 10⁴?",
          "choices": [
            {
              "text": "4.8 × 10⁵, porque su exponente es mayor.",
              "correct": true,
              "why": "Compara los exponentes primero: 10⁵ es diez veces 10⁴, así que 4.8 × 10⁵ = 480,000 es mayor que 8.1 × 10⁴ = 81,000."
            },
            {
              "text": "8.1 × 10⁴, porque 8.1 es mayor que 4.8.",
              "correct": false,
              "why": "Cuando los exponentes difieren, el exponente decide primero. 8.1 × 10⁴ es 81,000, mientras que 4.8 × 10⁵ es 480,000."
            },
            {
              "text": "Son iguales.",
              "correct": false,
              "why": "480,000 y 81,000 no son iguales. El exponente mayor da el número mayor."
            },
            {
              "text": "8.1 × 10⁴, porque 10⁴ es una potencia mayor que 10⁵.",
              "correct": false,
              "why": "10⁵ es mayor que 10⁴, no menor. El exponente mayor pertenece a 4.8 × 10⁵."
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
      "body": "La notación científica escribe un número como un coeficiente entre 1 y 10 multiplicado por una potencia de 10. Las ecuaciones muestran 3,600,000 = 3.6 × 10⁶ y 0.00042 = 4.2 × 10⁻⁴.",
      "notation": "3,600,000 = 3.6 × 10⁶   ·   0.00042 = 4.2 × 10⁻⁴",
      "caption": "Para 3,600,000 el punto se mueve seis lugares a la izquierda, así que el exponente es seis positivo. Para 0.00042 se mueve cuatro lugares a la derecha, así que el exponente es cuatro negativo. Los dígitos nunca cambian. Solo se registra la escala."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Para multiplicar en notación científica, multiplica los coeficientes y suma las potencias de 10. El cálculo muestra (3 × 10⁵) × (4 × 10⁻²) = 12 × 10³, luego 12 = 1.2 × 10¹ da 1.2 × 10⁴.",
      "notation": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴",
      "caption": "Los coeficientes dan 12 y las potencias dan 10³. Escribe 12 como 1.2 × 10¹, lo cual suma uno al exponente. La respuesta es 1.2 × 10⁴, no 12 × 10³."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Para dividir en notación científica, divide los coeficientes y resta las potencias de 10. El cálculo muestra (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴ y (2 × 10³) ÷ (8 × 10⁵) = 2.5 × 10⁻³.",
      "notation": "(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴   ·   (2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³",
      "caption": "La primera división da un coeficiente que ya está en el rango. La segunda da 0.25. Multiplícalo por diez y disminuye el exponente en uno. El valor no cambia."
    },
    {
      "id": "r4",
      "kind": "maths.number-line",
      "body": "En una escala logarítmica, cada potencia de diez se sitúa a la misma distancia de la siguiente, porque distancias iguales significan factores iguales. La línea muestra que de 10⁰ a 10¹ hay un factor de diez, igual que de 10² a 10³.",
      "notation": "10⁰ —— 10¹ —— 10² —— 10³   ·   cada paso es ×10",
      "caption": "Un salto de 10² a 10³ es un factor de diez. También lo es un salto de 10⁰ a 10¹. Por eso comparar exponentes compara órdenes de magnitud. También explica por qué un paso de exponente empequeñece un cambio pequeño en el coeficiente."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Escribe 0.000072 en notación científica y explica el signo del exponente.",
      "steps": [
        {
          "move": "Encuentra el primer dígito distinto de cero, que es 7. Pon el punto justo después de él para obtener 7.2.",
          "why": "El coeficiente debe estar entre 1 y 10. Por eso el punto va después del primer dígito distinto de cero, no después de un cero."
        },
        {
          "move": "Cuenta los lugares que el punto se movió de 0.000072 a 7.2. Se mueve cinco lugares a la derecha.",
          "why": "Cada lugar es un factor de diez. El número de lugares se convierte en el tamaño del exponente."
        },
        {
          "move": "El número original es menor que uno, así que el exponente es negativo: 7.2 × 10⁻⁵.",
          "why": "Mover el punto a la derecha hizo el coeficiente más grande. La potencia de diez debe dividir entre cinco dieces para devolver el tamaño."
        },
        {
          "move": "Comprueba moviendo el punto cinco lugares a la izquierda desde 7.2. Regresa a 0.000072.",
          "why": "El movimiento inverso debe dar el número con el que empezaste. Si no lo hace, el exponente o su signo es incorrecto."
        }
      ],
      "answer": "7.2 × 10⁻⁵"
    },
    {
      "id": "w2",
      "prompt": "Calcula (3 × 10⁵) × (4 × 10⁻²), dando la respuesta en notación científica.",
      "steps": [
        {
          "move": "Multiplica los coeficientes: 3 × 4 = 12.",
          "why": "Los coeficientes son números ordinarios. Se multiplican por su cuenta, aparte de las potencias de diez."
        },
        {
          "move": "Suma los índices: 10⁵ × 10⁻² = 10³, porque 5 + (−2) = 3.",
          "why": "Multiplicar potencias de la misma base suma los índices. Un índice negativo resta factores de diez."
        },
        {
          "move": "Combina para obtener 12 × 10³, luego escribe 12 como 1.2 × 10¹.",
          "why": "12 está fuera del rango permitido. El coeficiente debe estar de 1 hasta 10. El resto es una potencia de diez."
        },
        {
          "move": "Suma la potencia extra: 1.2 × 10¹ × 10³ = 1.2 × 10⁴.",
          "why": "El diez tomado del coeficiente vuelve al exponente. El valor permanece igual."
        }
      ],
      "answer": "1.2 × 10⁴"
    },
    {
      "id": "w3",
      "prompt": "Una bacteria tiene una masa de unos 9.5 × 10⁻¹³ kg. Un grano de arena tiene una masa de unos 2.5 × 10⁻⁵ kg. ¿Cuántas veces más pesado es el grano de arena?",
      "steps": [
        {
          "move": "Divide las dos masas: (2.5 × 10⁻⁵) ÷ (9.5 × 10⁻¹³).",
          "why": "Una razón de dos masas dice cuántas veces cabe una en la otra. La división es la operación que compara tamaños."
        },
        {
          "move": "Divide los coeficientes: 2.5 ÷ 9.5 ≈ 0.263.",
          "why": "Los números se manejan aparte de la escala. Cada parte puede comprobarse después."
        },
        {
          "move": "Resta los índices: −5 − (−13) = 8, así que la potencia es 10⁸.",
          "why": "Dividir potencias resta índices. Quitar un índice negativo suma su tamaño, lo cual da una potencia positiva grande."
        },
        {
          "move": "La razón es unos 0.263 × 10⁸, que es 2.63 × 10⁷ tras un movimiento.",
          "why": "El coeficiente debe ser al menos 1. Multiplícalo por diez y disminuye el exponente en uno. El tamaño permanece igual."
        }
      ],
      "answer": "unas 2.6 × 10⁷ veces más pesado"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Un exponente negativo hace que todo el número sea negativo.",
      "whyItFails": "El exponente registra la división por una potencia de diez. No dice nada sobre el signo del coeficiente. 4.2 × 10⁻⁴ significa 4.2 dividido entre 10,000. Eso es 0.00042 y es positivo. Un signo menos delante, como en −4.2 × 10⁴, es una declaración aparte. Confundir ambos convierte una medida positiva diminuta en una negativa.",
      "correction": "Lee el exponente como una instrucción de movimiento. Positivo significa que el número ordinario es mayor que el coeficiente. Negativo significa que es menor. El coeficiente lleva el signo del valor, no el exponente.",
      "contrast": {
        "wrong": "4.2 × 10⁻⁴ es un número negativo porque el exponente es negativo",
        "right": "4.2 × 10⁻⁴ es positivo e igual a 0.00042; el exponente negativo registra la división por diez mil"
      }
    },
    {
      "id": "m2",
      "belief": "Para convertir de vuelta, cuenta el número de ceros mostrados y escribe esa cantidad de dígitos.",
      "whyItFails": "El exponente cuenta los lugares movidos. No cuenta los ceros mostrados en el coeficiente. 5.08 × 10³ contiene un cero dentro de su coeficiente. El exponente es tres y la forma ordinaria es 5,080. Contar ceros podría dar 5,008 o 500,800. Coloca los dígitos del coeficiente y mueve el punto.",
      "correction": "Mueve el punto decimal un lugar por cada unidad del exponente. Escribe los dígitos en orden. El exponente cuenta movimientos, no ceros.",
      "contrast": {
        "wrong": "5.08 × 10³ tiene un cero, así que es 5,008",
        "right": "5.08 × 10³ mueve el punto tres lugares, dando 5,080"
      }
    },
    {
      "id": "m3",
      "belief": "La multiplicación en notación científica multiplica también las potencias de diez.",
      "whyItFails": "Multiplicar 10⁵ por 10⁻² da 10³, no 10⁻¹⁰. Los índices se suman. Multiplicar las potencias confunde dos leyes de los índices. Una ley suma índices y la otra multiplica la potencia. Los coeficientes se multiplican, pero las potencias se combinan sumando.",
      "correction": "Usa dos líneas. Multiplica los coeficientes, luego suma los índices. Comprueba el tamaño. Un producto de 10⁵ y 10⁻² debería estar cerca de 10³.",
      "contrast": {
        "wrong": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10⁻¹⁰",
        "right": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Escribe 0.00063 en notación científica.",
      "hint": "Encuentra el primer dígito distinto de cero y pon el punto después de él. Cuenta los lugares que se movió el punto. El número es menor que uno, así que el signo viene de eso.",
      "answer": "6.3 × 10⁻⁴. El punto se mueve cuatro lugares a la derecha y el número es menor que uno.",
      "feedback": {
        "correct": "El coeficiente está entre 1 y 10. El exponente cuenta cuatro lugares. El signo menos registra que el original es menor que uno.",
        "incorrect": "El primer dígito distinto de cero es 6, así que el coeficiente es 6.3. El punto se mueve cuatro lugares desde 0.00063 hasta 6.3. El original es menor que uno, así que el exponente es cuatro negativo."
      }
    },
    {
      "id": "p2",
      "prompt": "Escribe 4.07 × 10³ como un número ordinario.",
      "hint": "Mueve el punto tres lugares a la derecha. Mantén los dígitos 4, 0 y 7 en orden. No cuentes los ceros en el coeficiente.",
      "answer": "4,070",
      "feedback": {
        "correct": "Moviste el punto tres lugares y mantuviste el cero dentro del coeficiente. El número ordinario es 4,070, no 4,007.",
        "incorrect": "El exponente 3 significa tres lugares a la derecha: 4.07, luego 40.7, luego 407, luego 4,070. El cero pertenece entre el 4 y el 7. Es parte del coeficiente."
      }
    },
    {
      "id": "p3",
      "prompt": "Calcula (5 × 10⁶) ÷ (2 × 10²). Da la respuesta en notación científica.",
      "hint": "Divide los coeficientes y resta los índices. Si el coeficiente queda entre 1 y 10, para ahí.",
      "answer": "2.5 × 10⁴",
      "feedback": {
        "correct": "La división de coeficientes da 2.5 y la resta de índices da 10⁴. La respuesta ya está en notación científica.",
        "incorrect": "Divide 5 entre 2 para obtener 2.5. Luego resta los índices: 6 − 2 = 4. La respuesta es 2.5 × 10⁴, no 2.5 × 10³ o 2.5 × 10⁸."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Escribe 0.00000082 en notación científica.",
      "modelAnswer": "8.2 × 10⁻⁷",
      "marking": [
        "Coloca el punto decimal después del primer dígito distinto de cero para obtener un coeficiente entre 1 y 10.",
        "Cuenta siete lugares de movimiento y utiliza un exponente negativo porque el número original es menor que uno."
      ],
      "check": {
        "accepted": [
          "8.2 × 10⁻⁷",
          "8.2 x 10^-7",
          "8.2*10^-7"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un estudiante escribe 0.00036 como 36 × 10⁻⁵. Explica por qué esto no está en notación científica. Da la respuesta correcta en notación científica.",
      "modelAnswer": "El coeficiente 36 no está entre 1 y 10, por lo que la representación no está en notación científica aunque su valor sea correcto. Reescribe 36 como 3.6 × 10¹ y combina las potencias: 3.6 × 10¹ × 10⁻⁵ = 3.6 × 10⁻⁴. El valor no cambia, pero el coeficiente ahora está en el rango requerido. Esto también muestra por qué 36 × 10⁻⁵ y 3.6 × 10⁻⁴ son el mismo número escrito de dos formas.",
      "marking": [
        "Establece que el coeficiente debe ser al menos 1 y menor que 10, por lo que 36 está fuera del rango permitido.",
        "Reescribe 36 como 3.6 × 10¹ y combina las potencias correctamente.",
        "Da 3.6 × 10⁻⁴ y explica que el valor no ha cambiado."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Calcula (2.4 × 10³) × (5 × 10⁴). Da la respuesta en notación científica.",
      "modelAnswer": "1.2 × 10⁸",
      "marking": [
        "Multiplica los coeficientes para obtener 12 y suma los índices para obtener 10⁷.",
        "Reescribe 12 × 10⁷ como 1.2 × 10⁸ para que el coeficiente esté entre 1 y 10."
      ],
      "check": {
        "accepted": [
          "1.2 × 10⁸",
          "1.2 x 10^8",
          "1.2*10^8"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Una empresa de almacenamiento anuncia un centro de datos que contiene 8.4 × 10¹⁵ bytes. Un teléfono inteligente contiene 1.28 × 10¹¹ bytes. La empresa afirma que el centro de datos contiene unas 10,000 veces más datos que el teléfono. Comprueba la afirmación utilizando notación científica. Indica la razón con dos cifras significativas.",
      "whyItTransfers": "El alumno debe elegir la división en lugar de la multiplicación, restar correctamente un par de índices sin negativos y luego interpretar el resultado como una afirmación de orden de magnitud. La situación es nueva, pero la estructura es la misma comparación utilizada en la lección: dividir los coeficientes, restar los exponentes y leer el factor de diez restante como escala.",
      "answer": "La razón es (8.4 × 10¹⁵) ÷ (1.28 × 10¹¹). Los coeficientes dan 8.4 ÷ 1.28 = 6.5625, y los índices dan 10⁴, por lo que la razón es 6.5625 × 10⁴, o aproximadamente 6.6 × 10⁴. Eso es unas 66,000 veces, no 10,000 veces. La afirmación de la empresa es demasiado baja por un factor de aproximadamente 6.6; en órdenes de magnitud está más cerca de cinco órdenes de magnitud que de cuatro.",
      "marking": [
        "Plantea una división de las dos cantidades en notación científica.",
        "Divide los coeficientes y resta los índices correctamente para obtener 6.5625 × 10⁴.",
        "Convierte el resultado a aproximadamente 66,000 y lo compara con las 10,000 afirmadas, observando que la afirmación es demasiado baja.",
        "Indica la razón con dos cifras significativas como 6.6 × 10⁴."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Escribe 7,200,000 en notación científica.",
      "answer": "7.2 × 10⁶, porque el punto decimal se mueve seis lugares a la izquierda desde 7,200,000 hasta 7.2.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "¿Cuál es mayor, 9.1 × 10³ o 1.2 × 10⁴? Explica sin desarrollar ninguno de los números.",
      "answer": "1.2 × 10⁴ es mayor. Su exponente es uno más grande, por lo que se multiplica por un factor extra de diez; 1.2 × 10⁴ = 12,000, mientras que 9.1 × 10³ = 9,100. El exponente decide antes que el coeficiente.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Calcula (8 × 10⁻³) ÷ (4 × 10⁻⁶) y da la respuesta en notación científica.",
      "answer": "Divide los coeficientes para obtener 2 y resta los índices: −3 − (−6) = 3. La respuesta es 2 × 10³, que es 2,000.",
      "when": "month-later"
    }
  ],
  "summary": [
    "¿Puedes escribir números grandes y pequeños en notación científica y explicar el signo del exponente?",
    "¿Puedes convertir un número de notación científica a forma ordinaria sin perder ceros?",
    "¿Puedes multiplicar y dividir números en notación científica y ajustar el coeficiente?",
    "¿Puedes sumar o restar números en notación científica igualando las potencias de diez?",
    "¿Puedes comparar números en notación científica por exponente y explicar los órdenes de magnitud?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Cada potencia de diez se lee como una frase, por ejemplo tres punto seis por diez elevado a la potencia seis, y cada movimiento se describe como lugares a la izquierda o derecha en lugar de como un desplazamiento visual de un punto."
    },
    {
      "need": "low-vision",
      "alternative": "La notación está configurada en el mismo texto ampliado que la prosa, y el exponente se pronuncia en el nombre accesible además de dibujarse como superíndice para que no dependa de un tipo de letra pequeño elevado."
    },
    {
      "need": "dyslexia",
      "alternative": "El método de conversión se presenta como tres acciones numeradas — encontrar el primer dígito, mover el punto, contar los movimientos — con una línea por acción en lugar de un párrafo denso."
    },
    {
      "need": "motor",
      "alternative": "Todas las respuestas se escriben; no se requiere arrastrar un punto decimal ni un control deslizante interactivo."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Escrito para OpenMind.",
      "reproduction": "none",
      "note": "Todas las explicaciones, ejemplos, elementos de práctica, avisos de evaluación y la transferencia del centro de datos son originales de OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Alcance citado frente al contenido sujeto de matemáticas GCSE publicado para notación científica.",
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

export const SPANISH_TITLE = "Notación científica";
