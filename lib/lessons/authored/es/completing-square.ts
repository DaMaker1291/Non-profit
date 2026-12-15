import type { AuthoredLesson } from "../../../lesson-contract";

// Borrador en español de España — Batch 45. Ningún profesor nativo de español
// ha revisado esta versión.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "completing-square",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, álgebra: completar el cuadrado, puntos de giro y resolución de ecuaciones de segundo grado",
    level: "Key Stage 4, Higher",
    note:
      "Alcance citado según el contenido publicado de matemáticas del GCSE. El modelo del patio, los ejemplos, la práctica, la evaluación, la transferencia y el repaso son originales de OpenMind. No se reproduce texto de especificación, libro de texto ni examen.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Completar el cuadrado en una expresión como x² + bx + c. Escribirla como (x + p)² + q. Explicar por qué el valor no cambia.",
      evidence:
        "Dado x² + 6x + 5, el alumno escribe (x + 3)² − 4, muestra que 9 se sumó dentro del paréntesis y se restó fuera, y comprueba que las dos formas dan 5 cuando x es cero.",
    },
    {
      statement:
        "Leer el punto de giro y el mínimo o máximo a partir del cuadrado completado. Hacerlo incluso cuando el signo del paréntesis es negativo.",
      evidence:
        "Para (x − 4)² − 5, el alumno afirma que el mínimo es −5 y que ocurre en x = 4, y explica que el cuadrado no puede ser negativo.",
    },
    {
      statement:
        "Resolver una ecuación de segundo grado formando un cuadrado perfecto. Tomar las dos raíces cuadradas. Comprobar la respuesta por sustitución.",
      evidence:
        "Para x² + 4x + 1 = 0, el alumno llega a (x + 2)² = 3, escribe x = −2 + √3 o x = −2 − √3, y sustituye una raíz en la ecuación original.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["quadratics", "algebra-expand"],
    check: [
      {
        id: "d1",
        question: "Desarrolla (x + 3)². Conserva el término central.",
        answer:
          "(x + 3)(x + 3) = x² + 3x + 3x + 9. Eso es x² + 6x + 9. Los dos términos 3x son los productos cruzados. Agrúpalos. No los elimines.",
        targets: ["algebra-expand"],
      },
      {
        id: "d2",
        question:
          "Resuelve x² − 5x + 6 = 0 por factorización. Eso significa escribirlo como dos paréntesis. Explica qué significan las dos respuestas en una gráfica.",
        answer:
          "Los factores son (x − 2)(x − 3). Así que x = 2 o x = 3. Esos son los dos puntos donde la curva en U, la parábola, corta el eje x.",
        targets: ["quadratics"],
      },
    ],
  },

  introduction: {
    hook:
      "Un patio es un cuadrado de x metros por x metros. Dos tiras recorren dos de sus lados. Cada tira mide 3 metros de ancho. La nueva forma es casi un cuadrado. Pero falta un trozo cuadrado en la esquina. Las tiras no se encuentran allí. La esquina que falta mide 3 metros por 3 metros. Hasta aquí el área es x² + 3x + 3x. Eso es x² + 6x. La esquina que falta es el 9 que completaría el cuadrado.",
    why:
      "Muchas lecciones presentan completar el cuadrado como una lista de pasos. Divide el coeficiente por dos. Elévalo al cuadrado. Súmalo. Réstalo. Un alumno puede recitar la lista y aun así usar el número equivocado. El patio da a los pasos una tarea que se ve. La mitad de 6 es el ancho de cada tira. Elevar 3 al cuadrado da la esquina que falta. Sumar y restar el mismo 9 cambia la escritura, no el valor. Cuando la forma tiene sentido, el punto de giro y las raíces salen de ella.",
  },

  explanation: [
    {
      heading: "Un cuadrado y dos tiras iguales dejan una esquina vacía",
      paragraphs: [
        "x² + 6x no es un cuadrado perfecto. Un cuadrado perfecto es un paréntesis multiplicado por sí mismo. El x² es un cuadrado de lado x. El 6x son dos tiras iguales, cada una 3x. Una tira recorre cada uno de dos lados. Partir 6 en 3 + 3 no es un truco. Las tiras son iguales porque la primera figura es un cuadrado. Así que cada tira recibe la mitad del coeficiente de x. La forma es un cuadrado, dos tiras y una esquina que falta. Por eso un solo paréntesis todavía no puede describirla.",
        "La esquina que falta mide 3 metros por 3 metros. Su área es 9. Suma esa esquina y obtienes x² + 6x + 9. Eso es un cuadrado de lado x + 3. Desarrollar es multiplicar los paréntesis. Desarrolla (x + 3)² y obtienes x² + 3x + 3x + 9. Son las mismas cuatro piezas: el cuadrado, las dos tiras y la esquina. La figura y el desarrollo describen un solo objeto. Cada uno comprueba al otro. El 6 se dividió por dos porque hay dos tiras iguales. No porque 6 sea un número amigable.",
      ],
    },
    {
      heading: "Suma la esquina y luego réstala",
      paragraphs: [
        "A veces la constante ya está ahí. En x² + 6x + 5 la constante es 5, no 9. Una constante es un número sin x. Suma 9 para formar el cuadrado perfecto. Después resta 9 al momento. Así la escritura es (x² + 6x + 9) − 9 + 5. Los dos cambios se cancelan. El valor es el mismo para todo x. El paréntesis ahora es un cuadrado perfecto. Los números que sobran se pueden agrupar.",
        "La respuesta es (x + 3)² − 4. El paréntesis es el cuadrado completado. El −4 es lo que queda. El 9 sumado sale y el 5 entra. El coeficiente es el número delante de x. La regla cabe en una línea. Divide el coeficiente de x por dos. Eleva esa mitad al cuadrado. Coloca la mitad en el paréntesis. Resta el cuadrado de la constante. Para x² + 6x + 5 la mitad es 3. Su cuadrado es 9. Luego 5 − 9 = −4. La forma es (x + 3)² − 4.",
        "El signo de la mitad sigue el signo del término con x. Para x² − 6x la mitad es −3. Así que el paréntesis es (x − 3)². El cuadrado que restas sigue siendo 9. Escribir (x + 3)² para x² − 6x no es un pequeño descuido. Desarróllalo y el término central es +6x. El signo está mal, así que la expresión ha cambiado. Una línea de desarrollo detecta ese error. Por eso el método termina con una comprobación, no con una respuesta memorizada.",
      ],
    },
    {
      heading: "El cuadrado completado muestra el punto de giro",
      paragraphs: [
        "Un cuadrado nunca es negativo. (x + 3)² es cero en x = −3. Es positivo en todos los demás puntos. Así que (x + 3)² − 4 es al menos −4. Solo alcanza −4 cuando el paréntesis es cero. Eso ocurre en x = −3. Por tanto el punto de giro es (−3, −4). El punto de giro es el punto más bajo o más alto de la curva. La recta vertical que pasa por él es el eje de simetría. La curva se refleja a cada lado de esa recta. Este es un mínimo, y no necesitaste tabla ni dibujo. El número después del paréntesis es el valor mínimo. El número que hace cero el paréntesis es la coordenada x. Su signo es el opuesto al signo del paréntesis.",
        "Si el cuadrado se resta, la respuesta se invierte. 5 − (x − 2)² tiene un máximo de 5 en x = 2. El cuadrado es al menos cero, y lo quitas. Así que la parte superior de la curva es 5. El signo delante del paréntesis decide mínimo o máximo. El signo dentro del paréntesis decide la coordenada x. Mantén esos dos signos separados. Eso es la mayor parte de la habilidad.",
      ],
    },
    {
      heading: "El mismo movimiento resuelve ecuaciones",
      paragraphs: [
        "Completar el cuadrado también resuelve ecuaciones que no se factorizan. Empieza con x² + 4x + 1 = 0. Una ecuación tiene signo de igual e pide los valores de x. Escribe el lado izquierdo como (x + 2)² − 3. Pasa el −3 al otro lado: (x + 2)² = 3. Un cuadrado igual a 3 tiene dos raíces cuadradas. Una raíz cuadrada es el número que, elevado al cuadrado, da el valor. Las raíces son +√3 y −√3. Así que x + 2 = √3 o x + 2 = −√3. Eso da x = −2 + √3 o x = −2 − √3. Tomar solo la raíz positiva pierde una respuesta. Es la misma pérdida que quitar el ± de la fórmula general.",
        "La fórmula general es este proceso hecho una vez con letras. Una ecuación de segundo grado es una expresión con término x². Divide entre a. Completa el cuadrado en los coeficientes generales. La fórmula aparece con su ± porque un cuadrado tiene dos raíces. Por eso la fórmula no necesita otra demostración para creerla. Es este método con letras en lugar de números. La parte bajo la raíz decide las dos raíces. Pueden ser reales, repetidas o inexistentes. La gráfica muestra el mismo hecho.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.area-model",
      body:
        "El patio es un cuadrado de lado x, con dos tiras de 3 por x. La esquina es 3 por 3, así que su área es 9. La esquina marcada es la pieza que convierte la forma incompleta en un cuadrado.",
      notation: "x² + 6x + 9 = (x + 3)²",
      caption:
        "El cuadrado x² y las dos tiras 3x forman x² + 6x. El 9 marcado cierra la esquina. El cuadrado completado tiene lado x + 3 y área (x + 3)².",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          heightParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          emphasis: ["9"],
        },
        caption:
          "El cuadrado x² y las dos tiras 3x forman la figura incompleta. Solo falta la esquina 3 por 3. Está dibujada rellena. Sumar su 9 completa un cuadrado de lado x + 3.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "Cuando la expresión ya tiene una constante, suma la esquina que falta y réstala otra vez. Los dos cambios se cancelan. El valor no cambia y el paréntesis se vuelve un cuadrado perfecto.",
      notation: "x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4",
      caption:
        "El 9 entra dentro del cuadrado y sale enseguida. En x = 0 las dos formas dan 5. Esa es la comprobación de que el valor no cambió.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "El cuadrado completado es una copia desplazada de y = x². El paréntesis mueve la curva de lado. La constante la mueve hacia arriba o hacia abajo. Así puedes leer el punto de giro en los números.",
      notation: "y = (x + 3)² − 4   ·   punto de giro (−3, −4)",
      caption:
        "El cuadrado es cero en x = −3, así que el punto más bajo está allí. El −4 después del paréntesis baja toda la curva 4 unidades. Por eso −4 es el valor mínimo.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Escribe x² + 6x + 5 como (x + p)² + q. Indica el punto de giro.",
      steps: [
        {
          move:
            "Divide el coeficiente de x por dos. La mitad de 6 es 3. Así que el paréntesis es (x + 3).",
          why:
            "El 6x son dos tiras 3x. La mitad del coeficiente da la longitud sumada a x. El paréntesis usa esa mitad, no el 6 entero.",
        },
        {
          move:
            "Eleva la mitad al cuadrado: 3² = 9. Suma 9 dentro del cuadrado y resta 9 fuera.",
          why:
            "El 9 es la esquina que falta. Sumarlo completa el cuadrado. Restar el mismo 9 conserva el valor.",
        },
        {
          move:
            "Escribe (x + 3)² para x² + 6x + 9. Después agrupa las constantes. (x + 3)² − 9 + 5 = (x + 3)² − 4.",
          why:
            "El paréntesis ahora es un cuadrado perfecto. Los números que quedan son −9 y el 5 original. Se agrupan en −4.",
        },
        {
          move:
            "El paréntesis es cero en x = −3. Así que el mínimo es −4. El punto de giro es (−3, −4).",
          why:
            "Un cuadrado nunca es negativo. El menor valor es la constante después del paréntesis. La coordenada x hace cero el paréntesis.",
        },
      ],
      answer: "(x + 3)² − 4; punto de giro (−3, −4), un mínimo.",
    },
    {
      id: "w2",
      prompt:
        "Escribe x² − 8x + 11 en forma de cuadrado completado. Indica su valor mínimo.",
      steps: [
        {
          move: "Divide −8 por dos para obtener −4. Así que el paréntesis es (x − 4).",
          why:
            "El signo de la mitad sigue el signo del término con x. (x + 4) daría +8x en el término central. Ese signo está mal.",
        },
        {
          move: "Eleva −4 al cuadrado para obtener 16. Suma 16 y resta 16.",
          why:
            "El cuadrado de una mitad negativa es positivo. La esquina que falta tiene área 16. Sumar y restar el mismo número conserva el valor.",
        },
        {
          move: "Escribe (x − 4)² − 16 + 11. Eso es (x − 4)² − 5.",
          why:
            "Los tres primeros términos forman el cuadrado completado. Los dos números se agrupan en −5.",
        },
        {
          move:
            "El paréntesis es cero en x = 4. Así que el mínimo es −5, en el punto (4, −5).",
          why:
            "El cuadrado es cero en x = 4 y positivo en otros puntos. Eso hace que la expresión entera sea menor allí.",
        },
      ],
      answer: "(x − 4)² − 5; mínimo −5 en x = 4, punto de giro (4, −5).",
    },
    {
      id: "w3",
      prompt: "Resuelve x² + 4x + 1 = 0 completando el cuadrado.",
      steps: [
        {
          move: "La mitad de 4 es 2. Así que empieza con (x + 2)².",
          why:
            "El 4 se divide en dos tiras iguales 2x. Por eso el paréntesis usa 2, no 4.",
        },
        {
          move:
            "Suma 4 y resta 4. Así x² + 4x + 1 pasa a (x + 2)² − 4 + 1. Eso es (x + 2)² − 3.",
          why:
            "El 4 completa el cuadrado. El mismo 4 sale, y el 1 original entra en el −3.",
        },
        {
          move:
            "Iguala el cuadrado a cero: (x + 2)² − 3 = 0. Así que (x + 2)² = 3.",
          why:
            "Pasar el número aísla el cuadrado. Las dos raíces se pueden tomar de esa forma.",
        },
        {
          move:
            "Toma las dos raíces: x + 2 = √3 o x + 2 = −√3. Así que x = −2 + √3 o x = −2 − √3.",
          why:
            "Tanto √3 como −√3 tienen cuadrado 3. Tomar una raíz perdería una solución.",
        },
      ],
      answer: "x = −2 + √3 o x = −2 − √3.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "(x + 3)² es x² + 9, porque elevar el paréntesis al cuadrado eleva cada parte al cuadrado.",
      whyItFails:
        "Elevar un paréntesis al cuadrado es multiplicar el paréntesis entero por sí mismo. (x + 3)(x + 3) = x² + 3x + 3x + 9. Los dos términos 3x son las tiras del patio. Quitarlos elimina todo el término central. En x = 1 el cuadrado correcto es 16. x² + 9 da 10. Así que la regla ya falla en un valor que puedes comprobar.",
      correction:
        "Escribe el paréntesis dos veces. Multiplica cada término del primero por cada término del segundo. El resultado tiene término central salvo que los productos cruzados se cancelen. Solo se cancelan en una diferencia de dos cuadrados.",
      contrast: {
        wrong: "(x + 3)² = x² + 9",
        right: "(x + 3)² = x² + 6x + 9",
      },
    },
    {
      id: "m2",
      belief:
        "x² + 6x + 5 pasa a (x + 3)² − 9. La razón dada: el 9 es el número restado.",
      whyItFails:
        "La resta quita la esquina que se sumó. Pero el +5 original queda fuera. Así que la expresión ya no es igual a la inicial. Pon x = 0 en las dos. La original da 5. (x + 3)² − 9 da 0. El número que queda debe incluir el 5 y el 9 restado.",
      correction:
        "Después de completar el cuadrado, agrupa todos los números que quedan. Aquí −9 + 5 = −4. Así que la forma es (x + 3)² − 4. Pon x = 0: 9 − 4 = 5, como se espera.",
      contrast: {
        wrong: "x² + 6x + 5 = (x + 3)² − 9",
        right: "x² + 6x + 5 = (x + 3)² − 4",
      },
    },
    {
      id: "m3",
      belief:
        "El paréntesis para x² − 6x + 5 es (x + 3)². La razón dada: la mitad de 6 es 3.",
      whyItFails:
        "La mitad de −6 es −3, no +3. El signo pertenece al término con x, así que entra en el paréntesis. Desarrolla (x + 3)² y el término central es +6x. La original tiene −6x. Ese signo está mal. La comprobación por desarrollo encuentra esto antes de usar la forma equivocada.",
      correction:
        "Divide el coeficiente con signo por dos: −6 ÷ 2 = −3. Así que el paréntesis es (x − 3)². Desarrolla el candidato. El término central debe volver con su signo original.",
      contrast: {
        wrong: "x² − 6x + 5 = (x + 3)² − 4",
        right: "x² − 6x + 5 = (x − 3)² − 4",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Escribe x² + 10x + 7 en forma de cuadrado completado. Indica el valor mínimo.",
      hint:
        "La mitad de 10 es 5, así que empieza con (x + 5)². Eleva 5 al cuadrado y luego suma y resta ese valor antes de agrupar las constantes.",
      answer: "(x + 5)² − 18; el mínimo es −18 en x = −5.",
      feedback: {
        correct:
          "Dividiste 10 por dos, elevaste 5 al cuadrado para obtener 25, y agrupaste −25 + 7 para dejar −18. El paréntesis es cero en x = −5, así que −18 es el mínimo.",
        incorrect:
          "El paréntesis debe ser (x + 5)² y el cuadrado que se resta es 25. Agrupar −25 con el 7 original da −18, no 7 ni −25.",
      },
    },
    {
      id: "p2",
      prompt: "Escribe x² − 4x + 1 en forma de cuadrado completado. Indica su punto de giro.",
      hint:
        "La mitad de −4 es −2, así que el paréntesis usa signo menos. Eleva −2 al cuadrado para obtener 4, luego suma y resta 4.",
      answer: "(x − 2)² − 3; el punto de giro es (2, −3), un mínimo.",
      feedback: {
        correct:
          "El paréntesis es (x − 2)² y las constantes se agrupan en −3. El paréntesis es cero en x = 2, así que el mínimo es −3.",
        incorrect:
          "La mitad de −4 es −2, así que el paréntesis es (x − 2), no (x + 2). Después de restar 4 y sumar el 1 original, la constante es −3.",
      },
    },
    {
      id: "p3",
      prompt: "Resuelve x² + 6x + 2 = 0 completando el cuadrado.",
      hint:
        "La mitad de 6 es 3. Escribe (x + 3)², resta 9 e incluye el 2 original. Después aísla el cuadrado y toma las dos raíces.",
      answer: "(x + 3)² = 7, así que x = −3 + √7 o x = −3 − √7.",
      feedback: {
        correct:
          "Completar el cuadrado da (x + 3)² − 7 = 0. Tomar las dos raíces cuadradas da las dos soluciones exactas.",
        incorrect:
          "El cuadrado completado es (x + 3)² − 7, no (x + 3)² − 9. Después de pasar el 7, toma las raíces positiva y negativa; si no, se pierde una solución.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "¿Qué número sumas y restas para completar el cuadrado de x² + 12x?",
      modelAnswer: "36",
      marking: [
        "Divide el coeficiente 12 por dos para obtener 6.",
        "Eleva la mitad al cuadrado para obtener 36, que es la esquina que falta.",
      ],
      check: {
        accepted: ["36", "36.0"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "x² − 10x + 27 se escribe como (x − 5)² + q. ¿Cuál es el valor mínimo?",
      modelAnswer: "2",
      marking: [
        "Completa el cuadrado: (x − 5)² − 25 + 27 = (x − 5)² + 2.",
        "Lee el mínimo como la constante después del cuadrado, que es 2.",
      ],
      check: {
        accepted: ["2", "2.0"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Sumar 9 y luego restar 9 suma cero. Explica por qué x² + 6x + 5 no cambia. Explica por qué (x + 3)² no es x² + 9. Usa una sustitución para cada punto.",
      modelAnswer:
        "Sumar 9 y restar 9 es sumar cero. Así que el valor es el mismo para todo x: x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4. En x = 0 la original da 5. La forma completada da 9 − 4. Eso también es 5. Pero (x + 3)² significa (x + 3)(x + 3). Eso se desarrolla como x² + 3x + 3x + 9. Así que es x² + 6x + 9, no x² + 9. En x = 1 el paréntesis da 16. x² + 9 da 10. Los términos cruzados no son opcionales.",
      marking: [
        "Explica que sumar y restar el mismo número es sumar cero, así que el valor no cambia.",
        "Muestra la forma (x + 3)² − 4 y una sustitución que coincide con la original.",
        "Desarrolla (x + 3)² como x² + 6x + 9, nombrando los dos términos cruzados.",
        "Usa una sustitución numérica para mostrar que x² + 9 no es igual al cuadrado.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "La gráfica de y = (x + 3)² − 4 tiene un punto de giro. Indica sus coordenadas y su eje de simetría. Explica cómo el cuadrado completado muestra que −4 es el mínimo.",
      modelAnswer:
        "El punto de giro es (−3, −4). El eje de simetría es la recta vertical x = −3 que pasa por ese punto. Un cuadrado nunca es negativo. Así que (x + 3)² es al menos 0 para todo x. Suma −4, y y es al menos −4. El valor −4 se alcanza cuando x + 3 = 0. Eso es x = −3. Así que −4 es el mínimo, no solo un punto de la curva.",
      marking: [
        "Indica el punto de giro (−3, −4).",
        "Da el eje de simetría x = −3.",
        "Explica que (x + 3)² nunca es negativo, así que y es al menos −4 y alcanza ese valor en x = −3.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un teatro modela su beneficio mensual, en cientos de libras, como P = 80x − 2x² − 600, donde x es el precio de la entrada en libras. Completa el cuadrado para encontrar el precio que maximiza el beneficio. Indica el beneficio máximo. Explica por qué debe sacarse primero el factor −2.",
      whyItTransfers:
        "La ecuación tiene coeficiente principal −2 y describe un máximo, no un mínimo, así que el alumno debe factorizar antes de completar el cuadrado e interpretar correctamente el paréntesis negativo. El contexto también exige la respuesta en libras y como precio, no solo como punto algebraico.",
      answer:
        "P = −2(x² − 40x + 300) = −2((x − 20)² − 100) = −2(x − 20)² + 200. El paréntesis es cero en x = 20, y el coeficiente negativo hace que el punto de giro sea un máximo, así que el beneficio máximo es 200 cientos de libras, o £20,000, con una entrada de £20. El −2 se saca primero porque la regla de completar el cuadrado supone un coeficiente principal 1; dejarlo dentro haría que el paréntesis se desarrollara como −2x² en vez de x².",
      marking: [
        "Saca el factor −2 antes de completar el cuadrado.",
        "Obtiene P = −2(x − 20)² + 200.",
        "Lee el máximo como 200 cientos de libras, o £20,000.",
        "Indica que la entrada es £20 y explica por qué el coeficiente negativo convierte esto en un máximo.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Escribe x² + 8x + 7 en forma de cuadrado completado.",
      answer: "(x + 4)² − 9, porque la mitad de 8 es 4 y 7 − 16 = −9.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Resuelve (x − 2)² = 5, dando las dos raíces.",
      answer: "x = 2 + √5 o x = 2 − √5; hacen falta los dos signos porque ambos tienen cuadrado 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Escribe x² − 12x + 32 en forma de cuadrado completado e indica su punto de giro.",
      answer:
        "(x − 6)² − 4, así que el punto de giro es (6, −4) y es un mínimo.",
      when: "month-later",
    },
  ],

  summary: [
    "x² + bx es un cuadrado de lado x con dos tiras iguales. La mitad de b es el ancho de la tira. Elevar esa mitad al cuadrado da la esquina que falta.",
    "Para completar el cuadrado, suma la esquina dentro del paréntesis. Resta el mismo número fuera. Después agrupa las constantes.",
    "La forma (x + p)² + q tiene su punto de giro en (−p, q). Un cuadrado nunca es negativo. Así que q es un mínimo cuando el paréntesis se suma. Es un máximo cuando el paréntesis se resta.",
    "Resolver así forma un cuadrado perfecto y toma las dos raíces. Un número positivo tiene una raíz cuadrada positiva y una negativa.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Toda expresión de cuadrado completado se lee en palabras y símbolos: «x más tres, todo al cuadrado, menos cuatro», para que el paréntesis y la constante restada no se confundan con términos separados.",
    },
    {
      need: "dyslexia",
      alternative:
        "El método se presenta en cuatro pasos cortos y rotulados —mitad, cuadrado, ajuste, lectura— con una línea por paso en vez de un bloque denso de símbolos.",
    },
    {
      need: "colour-vision",
      alternative:
        "El modelo de área del plan rotula el 9 marcado con su valor y también lo sombrea, así que la esquina añadida se identifica sin depender del color.",
    },
    {
      need: "motor",
      alternative:
        "Todas las respuestas se escriben en cuadros de texto normales; la figura es de solo lectura y no exige arrastrar ni mover el puntero con precisión.",
    },
    {
      need: "low-vision",
      alternative:
        "La figura y su leyenda usan el mismo tamaño de texto que la explicación, y la leyenda dice el cuadrado completado en palabras para quien no puede leer el dibujo.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Escrito para OpenMind.",
      reproduction: "none",
      note:
        "Todo el texto didáctico, el modelo del patio, los ejemplos, la práctica, la evaluación, la transferencia y el repaso son originales de OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Alcance citado según el contenido publicado de matemáticas del GCSE para álgebra y ecuaciones de segundo grado.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-12",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "es",
      status: "machine",
      translator:
        "OpenMind research-based Spanish draft; awaiting native Spanish teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
