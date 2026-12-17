import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SPANISH_TAUGHT_08: Record<string, TaughtLesson> = {
  "straight-lines": {
    hook:
      "Un taxi cobra £3 de bajada y £2 por cada kilómetro. La tarifa por d kilómetros es 3 + 2d. ¿Qué te dice el 3 sobre la gráfica y qué te dice el 2?",
    why:
      "Una ecuación de recta y = mx + c registra dos hechos: m es la pendiente, la tasa constante de cambio, y c es la ordenada en el origen, el valor inicial. Mantenerlos separados explica por qué una recta se inclina, dónde cruza los ejes y dónde se encuentran dos rectas.",
    sections: [
      {
        heading: "La pendiente es una tasa, no una inclinación adivinada a ojo",
        paragraphs: [
          "La pendiente mide cuánto se inclina una recta: es el cambio en y dividido por el cambio en x, también llamado subida entre avance. Para los puntos (2, 5) y (6, 13), el cambio en y es 13 − 5 = 8 y el cambio en x es 6 − 2 = 4, así que la pendiente es 8 ÷ 4 = 2. La recta sube dos unidades por cada una que avanza a la derecha.",
          "Resta en el mismo orden en las dos diferencias, o el signo cambia. Una recta que baja de izquierda a derecha tiene pendiente negativa, una recta plana tiene pendiente cero, y una recta vertical tiene avance cero, así que su pendiente no está definida y no se puede escribir como y = mx + c. La pendiente es una tasa, así que sus unidades vienen de los ejes: metros por segundo en una gráfica de distancia–tiempo, o libras por artículo en una gráfica de coste.",
        ],
        keyTerms: ["pendiente", "subida entre avance", "tasa"],
        question: "Halla la pendiente de la recta que pasa por (2, 5) y (6, 13).",
        choices: [
          c("2", true, "El cambio en y es 13 − 5 = 8 y el cambio en x es 6 − 2 = 4, así que la pendiente es 8 ÷ 4 = 2."),
          c("1/2", false, "Esto divide avance entre subida, 4 ÷ 8. La pendiente es cambio en y ÷ cambio en x = 8 ÷ 4 = 2."),
          c("4", false, "4 es el cambio en x. La pendiente divide el cambio en y, 8, entre el cambio en x, 4, lo que da 2."),
          c("8", false, "8 es solo el cambio en y. Divídelo entre el cambio en x, 4, para obtener la pendiente 2."),
        ],
        why: "Resta en el mismo orden: (13 − 5) ÷ (6 − 2) = 8 ÷ 4 = 2.",
        rule: "La pendiente de una recta es el cambio en y dividido por el cambio en x, así que mide la tasa de cambio y lleva las unidades de los ejes.",
        formula: {
          notation:
            "(2, 5) → (6, 13)\ncambio en y: 13 − 5 = 8\ncambio en x: 6 − 2 = 4\npendiente = 8 ÷ 4 = 2",
          meaning:
            "La pendiente dice cuánto cambia y por cada unidad de x. Una pendiente positiva sube, una negativa baja y una recta horizontal tiene pendiente cero.",
          example:
            "Entre (2, 5) y (6, 13) la recta sube 8 mientras avanza 4 a la derecha, así que sube 2 por cada 1 a la derecha. Invertir las dos restas da (−8) ÷ (−4) = 2, la misma respuesta.",
        },
        quickGo: q("Halla la pendiente de la recta que pasa por (2, 1) y (5, 10).", [
          c("3", true, "El cambio en y es 10 − 1 = 9 y el cambio en x es 5 − 2 = 3, así que la pendiente es 9 ÷ 3 = 3."),
          c("1/3", false, "Esto divide avance entre subida, 3 ÷ 9. La pendiente es cambio en y ÷ cambio en x = 9 ÷ 3 = 3."),
          c("9", false, "9 es solo el cambio en y. Divide entre el cambio en x, 3, para obtener la pendiente 3."),
          c("6", false, "Esto resta las coordenadas de otra forma. Usa el mismo orden: (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3."),
        ]),
      },
      {
        heading: "La constante c dice dónde empieza la recta, no dónde cruza el otro eje",
        paragraphs: [
          "Poner x = 0 en y = mx + c da y = c, así que la recta cruza el eje vertical en (0, c). Para y = 3x − 4, la intersección con el eje y es −4. La intersección con el eje x es donde y = 0: resolver 3x − 4 = 0 da x = 4/3, un punto distinto. Llamar c a las dos intersecciones mezcla dos preguntas diferentes.",
          "Aquí m es la pendiente, el número delante de x: sumar 1 a x cambia y en m. Una m positiva sube, una m negativa baja. Cambiar c mueve toda la recta arriba o abajo sin cambiar su inclinación, así que las rectas con la misma pendiente y distintas ordenadas en el origen son paralelas; si coinciden m y c, las rectas coinciden. Una recta plana tiene ecuación y = c con pendiente cero, mientras que una recta vertical x = a tiene pendiente no definida.",
        ],
        keyTerms: ["intersección con el eje y", "intersección con el eje x", "paralelas"],
        question: "Para y = 3x − 4, ¿cuáles son la pendiente y la intersección con el eje y?",
        choices: [
          c("Pendiente 3, intersección con el eje y −4", true, "En y = mx + c, el coeficiente de x es la pendiente 3 y la constante es la intersección con el eje y −4."),
          c("Pendiente −4, intersección con el eje y 3", false, "Están cambiadas. El coeficiente de x es la pendiente, 3, y la constante es la intersección con el eje y, −4."),
          c("Pendiente 3, intersección con el eje y 4", false, "La constante es −4, incluido su signo menos, así que la intersección con el eje y es −4."),
          c("Pendiente −3, intersección con el eje y −4", false, "El coeficiente de x es +3, así que la recta sube con pendiente 3, no −3."),
        ],
        why: "Compara con y = mx + c: m = 3 es la pendiente y c = −4 es la intersección con el eje y.",
        rule: "En y = mx + c, m es la pendiente y c es la intersección con el eje y, el valor de y cuando x = 0.",
        formula: {
          notation:
            "y = mx + c\ny = 3x − 4\nm = 3 (pendiente); c = −4 → cruza el eje vertical en (0, −4)\nintersección con el eje x: 3x − 4 = 0 → x = 4/3 → (4/3, 0)",
          meaning:
            "La intersección con el eje y es el valor en x = 0 y se lee en c. La intersección con el eje x se halla aparte poniendo y = 0 y resolviendo.",
          example:
            "Para y = 3x − 4, x = 0 da −4. Poner y = 0 da 3x − 4 = 0, así que x = 4/3. Las dos intersecciones son números distintos en ejes distintos.",
        },
        quickGo: q("Indica la pendiente y la intersección con el eje y de y = −4x + 7.", [
          c("Pendiente −4, intersección con el eje y 7", true, "El coeficiente de x es −4 y la constante es 7, así que la pendiente es −4 y la intersección con el eje y es 7."),
          c("Pendiente 4, intersección con el eje y 7", false, "El signo pertenece a la pendiente. El coeficiente de x es −4, así que la recta baja con pendiente −4."),
          c("Pendiente 7, intersección con el eje y −4", false, "Están cambiadas. La pendiente es el número que multiplica a x, −4, y la intersección con el eje y es 7."),
          c("Pendiente −4, intersección con el eje y −7", false, "La constante es +7, no −7, así que la intersección con el eje y es 7."),
        ]),
      },
      {
        heading: "Dos puntos fijan la recta, y un punto más una pendiente también",
        paragraphs: [
          "Para hallar la ecuación a partir de dos puntos, halla primero la pendiente y después sustituye un punto en y = mx + c. Para (1, 3) y (4, 9), la pendiente es (9 − 3) ÷ (4 − 1) = 2. Sustituir x = 1 e y = 3 da 3 = 2 + c, así que c = 1 y la ecuación es y = 2x + 1. Comprobar (4, 9) da 2 × 4 + 1 = 9.",
          "Con un punto y una pendiente, solo se desconoce la ordenada en el origen: una recta con pendiente −3 que pasa por (2, 7) cumple 7 = −3 × 2 + c, así que c = 13 y y = −3x + 13. Las rectas paralelas comparten pendiente. Las pendientes perpendiculares multiplican −1, así que una recta perpendicular a y = 2x + 1 tiene pendiente −1/2: el recíproco cambia el ángulo y el signo menos convierte una subida en una bajada.",
        ],
        keyTerms: ["pendiente", "ordenada en el origen", "perpendicular"],
        question: "Halla la ecuación de la recta que pasa por (1, 3) y (4, 9).",
        choices: [
          c("y = 2x + 1", true, "La pendiente es (9 − 3) ÷ (4 − 1) = 2. Usando (1, 3): 3 = 2 + c da c = 1, así que y = 2x + 1."),
          c("y = 2x + 3", false, "Esto usa la coordenada y 3 como ordenada en el origen. Sustituir (1, 3) da 3 = 2(1) + c, así que c = 1."),
          c("y = 3x + 1", false, "La pendiente es 6 ÷ 3 = 2, no 3. El cambio en y es 6 y el cambio en x es 3."),
          c("y = 2x − 1", false, "Sustituir (1, 3) da 3 = 2 + c, así que c = +1, lo que da y = 2x + 1."),
        ],
        why: "La pendiente es (9 − 3) ÷ (4 − 1) = 2, y sustituir (1, 3) da c = 1.",
        rule: "Para hallar la ecuación de una recta a partir de dos puntos, halla primero la pendiente y después sustituye un punto en y = mx + c para hallar c.",
        formula: {
          notation:
            "(1, 3), (4, 9): m = (9 − 3) ÷ (4 − 1) = 2\ny = 2x + c; 3 = 2(1) + c → c = 1\ny = 2x + 1; comprobación (4, 9): 2(4) + 1 = 9\npendiente perpendicular: 2 × (−1/2) = −1",
          meaning:
            "La pendiente fija la inclinación y después un punto fija la ordenada en el origen. Una pendiente perpendicular es el recíproco negativo de la pendiente original.",
          example:
            "Por (1, 3) y (4, 9) la recta sube 6 con un avance de 3, así que m = 2. El punto no usado (4, 9) sirve de comprobación de que la ecuación encaja con los dos puntos.",
        },
        quickGo: q("Halla la ecuación de la recta que pasa por (2, 11) con pendiente 3.", [
          c("y = 3x + 5", true, "Sustituye x = 2 e y = 11 en y = 3x + c: 11 = 6 + c, así que c = 5 y y = 3x + 5."),
          c("y = 3x + 11", false, "Esto usa 11 como ordenada en el origen. Sustituir (2, 11) da 11 = 6 + c, así que c = 5."),
          c("y = 3x + 2", false, "Esto usa la coordenada x como ordenada en el origen. Sustituir da 11 = 6 + c, así que c = 5."),
          c("y = 3x − 5", false, "11 = 6 + c da c = +5, no −5. Comprobación: 3(2) + 5 = 11."),
        ]),
      },
      {
        heading: "Una gráfica es una comparación que puedes leer",
        paragraphs: [
          "Dos rectas se pueden comparar a través de sus ecuaciones. Para las tarifas 5 + 0.2d y 2 + 0.5d, igualarlas da 5 + 0.2d = 2 + 0.5d, así que 3 = 0.3d y d = 10. A 10 km las dos cuestan lo mismo; por debajo de 10 km la segunda es más barata, y por encima de 10 km la primera es más barata. La intersección responde a una pregunta real.",
          "Las gráficas de ciencias usan las mismas ideas: en una gráfica de distancia–tiempo la pendiente es la velocidad y un tramo plano significa que el objeto está parado; en una gráfica de velocidad–tiempo la pendiente es la aceleración y el área bajo la recta es el desplazamiento. Lee los ejes con cuidado, porque una escala vertical aplastada puede hacer que una pendiente pequeña parezca empinada, mientras que una escala horizontal estirada puede hacer que una pendiente grande parezca plana. Confía en la ecuación cuando el dibujo no coincida.",
        ],
        keyTerms: ["intersección", "desplazamiento", "pendiente"],
        question: "Dos tarifas son 5 + 0.2d y 2 + 0.5d. ¿A qué distancia cuestan lo mismo?",
        choices: [
          c("10 km", true, "Iguala 5 + 0.2d = 2 + 0.5d: entonces 3 = 0.3d, así que d = 10 km."),
          c("3 km", false, "3 es la diferencia entre las bajadas. Divide 3 entre 0.3 para obtener d = 10 km."),
          c("30 km", false, "Esto coloca mal la coma decimal en 3 ÷ 0.3. Como 0.3 × 10 = 3, la distancia es 10 km."),
          c("0.3 km", false, "0.3 es la diferencia de pendientes, no la distancia. Resolver 3 = 0.3d da d = 10 km."),
        ],
        why: "Iguala los costes: 5 + 0.2d = 2 + 0.5d da 3 = 0.3d, así que d = 10 km.",
        rule: "Dos modelos lineales se comparan resolviendo sus ecuaciones simultáneamente: el cruce da el valor donde los dos dan el mismo resultado.",
        formula: {
          notation:
            "5 + 0.2d = 2 + 0.5d\n3 = 0.3d\nd = 3 ÷ 0.3 = 10\ncomprobación d = 10: 5 + 2 = 7 y 2 + 5 = 7\npor encima de 10 km: 5 + 0.2d es más barata",
          meaning:
            "La intersección es donde los dos modelos dan la misma salida. De un lado un modelo es mayor, y del otro lado el otro es mayor.",
          example:
            "A 10 km las dos tarifas cuestan £7. A 5 km la segunda cuesta £4.50 y la primera £6, así que la segunda es más barata por debajo del cruce.",
        },
        quickGo: q("Un contrato de móvil cuesta 12 + 0.10g y otro cuesta 20. ¿A cuántos gigabytes cuestan lo mismo?", [
          c("80", true, "Iguala 12 + 0.10g = 20: entonces 0.10g = 8 y g = 80."),
          c("8", false, "8 es el coste restante después de restar la cuota mensual. Divide 8 entre 0.10 para obtener g = 80."),
          c("200", false, "Esto divide 20 entre 0.10 e ignora la cuota mensual de £12. Resolver 12 + 0.10g = 20 da 80."),
          c("20", false, "20 es el coste del segundo contrato. El primero lo iguala cuando 12 + 0.10g = 20, lo que da g = 80."),
        ]),
      },
    ],
    summary: [
      "¿Puedes hallar una pendiente a partir de dos puntos y explicarla como una tasa con unidades?",
      "¿Puedes nombrar la pendiente y la ordenada en el origen de y = mx + c y mantener separadas las dos intersecciones?",
      "¿Puedes hallar la ecuación de una recta a partir de dos puntos o de un punto y una pendiente?",
      "¿Puedes usar pendientes paralelas y perpendiculares y resolver dónde se cruzan dos rectas?",
      "¿Puedes leer la pendiente y la ordenada en el origen de una gráfica real con sus significados?",
    ],
  },

  quadratics: {
    hook:
      "Un jardín rectangular mide cinco metros más de largo que de ancho y tiene área 24 metros cuadrados. Si el ancho es x, el área es x(x + 5) = 24. Desarrollar da una ecuación de segundo grado, y resolverla da el único ancho que funciona.",
    why:
      "Una ecuación de segundo grado relaciona dos cantidades cuando una depende del cuadrado de la otra, así que su gráfica es una curva en lugar de una recta. Sus raíces son los puntos donde la curva corta el eje x, y puede haber dos, una o ninguna. La factorización, completar el cuadrado y el discriminante leen cada uno una característica distinta de la misma curva.",
    sections: [
      {
        heading: "Una ecuación de segundo grado describe una curva. Las raíces son los puntos en que la curva encuentra el eje",
        paragraphs: [
          "Una expresión de segundo grado tiene un término x² como potencia más alta, como x² + 5x + 6. Su gráfica es una parábola, una forma suave en U que se abre hacia arriba cuando el coeficiente de x² es positivo y hacia abajo cuando es negativo. Las soluciones de la ecuación son los valores de x donde la curva cruza el eje x, donde la expresión vale cero. Esos valores se llaman raíces, o intersecciones con el eje x.",
          "Una parábola puede cruzar el eje dos veces, tocarlo una vez o no tocarlo, así que una ecuación de segundo grado puede tener dos, una o ninguna raíz real. El discriminante es b² − 4ac para una ecuación de segundo grado en la forma ax² + bx + c = 0. Un discriminante positivo da dos raíces, cero da una raíz repetida y un discriminante negativo no da raíces reales. La gráfica y el álgebra deben coincidir, así que una discrepancia señala un error.",
        ],
        keyTerms: ["ecuación de segundo grado", "parábola", "raíz", "discriminante"],
        question: "¿Cuántas raíces reales tiene una ecuación de segundo grado si su discriminante es negativo?",
        choices: [
          c("Ninguna", true, "Un valor negativo bajo la raíz cuadrada no tiene raíz cuadrada real, así que la parábola no corta el eje x."),
          c("Dos", false, "Dos raíces reales necesitan un discriminante positivo. Un valor negativo no tiene raíz cuadrada real."),
          c("Una raíz repetida", false, "Una raíz repetida ocurre cuando el discriminante es cero, no negativo."),
          c("Cuatro", false, "Una ecuación de segundo grado tiene grado dos, así que puede tener como máximo dos raíces reales."),
        ],
        why: "Un discriminante negativo pone un número negativo bajo la raíz cuadrada, así que no hay raíces reales.",
        rule: "Las raíces reales de una ecuación de segundo grado son las intersecciones de su parábola con el eje x, y el signo del discriminante dice si hay dos, una o ninguna.",
        formula: {
          notation:
            "y = ax² + bx + c\nΔ = b² − 4ac\nΔ > 0: dos raíces reales\nΔ = 0: una raíz repetida\nΔ < 0: ninguna raíz real",
          meaning:
            "El discriminante es la parte bajo la raíz cuadrada en la fórmula general. Su signo decide cuántas veces la parábola corta el eje x.",
          example:
            "Para x² − 6x + 10 = 0, Δ = (−6)² − 4(1)(10) = −4. La parábola nunca corta el eje; su cuadrado completado es (x − 3)² + 1.",
        },
        quickGo: q("¿Cuál es el discriminante de x² + 2x + 5 = 0?", [
          c("−16", true, "a = 1, b = 2 y c = 5, así que Δ = 2² − 4 × 1 × 5 = 4 − 20 = −16."),
          c("16", false, "Esto resta al revés: 20 − 4 = 16. La fórmula es b² − 4ac, que da −16."),
          c("24", false, "Esto suma 4 y 20. La fórmula resta 4ac, lo que da 4 − 20 = −16."),
          c("−24", false, "Esto calcula −4 − 20. El primer término b² es 4 positivo, así que Δ = 4 − 20 = −16."),
        ]),
      },
      {
        heading: "La factorización funciona porque un producto solo es cero cuando un factor es cero",
        paragraphs: [
          "La propiedad del producto nulo dice que si dos factores multiplican cero, al menos un factor debe ser cero. Así que si (x + 2)(x + 3) = 0, entonces x + 2 = 0 o x + 3 = 0, lo que da x = −2 o x = −3. Resolver cada paréntesis es una ecuación de primer grado porque x tiene potencia 1. La propiedad convierte una ecuación de segundo grado en dos ecuaciones de primer grado fáciles.",
          "Factorizar invierte el desarrollo de un par de paréntesis. Desarrollar (x + 2)(x + 3) da x² + 2x + 3x + 6 = x² + 5x + 6. La constante 6 es el producto de 2 y 3, y el coeficiente central 5 es su suma. Desarrollar los factores de vuelta es una comprobación fiable. La propiedad del producto nulo solo se aplica cuando el producto es igual a cero, así que reordena primero la ecuación a cero.",
        ],
        keyTerms: ["propiedad del producto nulo", "factorizar", "ecuación de primer grado", "constante"],
        question: "Resuelve (x + 2)(x + 3) = 0.",
        choices: [
          c("x = −2 o x = −3", true, "Iguala cada paréntesis a cero: x + 2 = 0 da −2, y x + 3 = 0 da −3."),
          c("x = 2 o x = 3", false, "Estos son los números de los paréntesis con el signo equivocado. Una raíz hace cero el paréntesis, así que x = −2 o −3."),
          c("Solo x = −2", false, "La propiedad del producto nulo permite que cualquiera de los dos factores sea cero, así que las dos raíces son soluciones."),
          c("x = 5 o x = 6", false, "Cinco y seis vienen de los coeficientes desarrollados. Iguala cada paréntesis a cero en su lugar."),
        ],
        why: "Un producto es cero solo cuando un factor es cero, así que cada paréntesis se iguala a cero.",
        rule: "Si un producto de factores es cero, al menos un factor es cero, así que iguala cada paréntesis a cero y resuelve.",
        formula: {
          notation:
            "(x + 2)(x + 3) = 0\nx + 2 = 0 o x + 3 = 0\nx = −2 o x = −3\ndesarrollar: (x + 2)(x + 3) = x² + 5x + 6",
          meaning:
            "La constante 6 es 2 × 3 y el coeficiente central 5 es 2 + 3. Cada paréntesis igualado a cero da una raíz.",
          example:
            "Para x² + 7x + 12 = 0, la pareja 3 y 4 multiplica 12 y suma 7, así que (x + 3)(x + 4) = 0 y x = −3 o −4.",
        },
        quickGo: q("Resuelve x² − 5x + 6 = 0.", [
          c("x = 2 o x = 3", true, "Factoriza como (x − 2)(x − 3) = 0. Los paréntesis son cero en x = 2 y x = 3."),
          c("x = −2 o x = −3", false, "Esto invierte los signos de las raíces. Los factores son (x − 2)(x − 3), así que las raíces son positivas."),
          c("x = 1 o x = 6", false, "Uno y seis multiplican seis pero suman siete, no cinco. La pareja también debe sumar −5."),
          c("x = 5 o x = 6", false, "Estos son coeficientes de la ecuación, no raíces. Iguala los paréntesis a cero en su lugar."),
        ]),
      },
      {
        heading: "Completar el cuadrado y el discriminante responden a preguntas distintas",
        paragraphs: [
          "Completar el cuadrado reescribe una ecuación de segundo grado como (x + p)² + q, lo que muestra su punto de giro. El vértice es el punto de giro de la parábola, y la recta vertical que pasa por él es el eje de simetría. Para y = (x + 3)² − 4, el paréntesis es cero en x = −3, donde y alcanza su mínimo de −4, así que el punto de giro es (−3, −4).",
          "El discriminante responde a otra pregunta: cuántas raíces reales existen. No da el punto de giro. Un discriminante positivo significa dos raíces, cero significa una raíz repetida y un discriminante negativo significa ninguna raíz real. Si se resta un cuadrado, como en 5 − (x − 2)², el punto de giro es un máximo: el valor 5 en x = 2. Elige completar el cuadrado para preguntas de punto de giro y el discriminante para contar raíces.",
        ],
        keyTerms: ["completar el cuadrado", "punto de giro", "vértice", "eje de simetría", "discriminante"],
        question: "¿Cuál es el punto de giro de y = (x + 3)² − 4?",
        choices: [
          c("(−3, −4)", true, "El paréntesis es cero en x = −3, y entonces y = −4. Es el punto más bajo de la parábola que se abre hacia arriba."),
          c("(3, −4)", false, "El paréntesis x + 3 es cero en x = −3, no en 3. La coordenada x tiene el signo opuesto al del paréntesis."),
          c("(−3, 4)", false, "La constante fuera del paréntesis es −4, así que la coordenada y es −4, no 4."),
          c("(4, −3)", false, "Esto cambia las coordenadas y los signos. El vértice es (−3, −4)."),
        ],
        why: "El cuadrado es más pequeño en cero, lo que ocurre en x = −3, y el valor mínimo es −4.",
        rule: "Un cuadrado completado (x + p)² + q tiene su punto de giro en (−p, q), mientras que el discriminante cuenta las raíces reales.",
        formula: {
          notation:
            "x² + 6x + 5 = (x + 3)² − 4\nvértice (−3, −4), un mínimo\neje de simetría: x = −3\nΔ = b² − 4ac\n5 − (x − 2)² tiene máximo 5 en x = 2",
          meaning:
            "El paréntesis es cero en x = −p, y q es el valor mínimo o máximo según si el cuadrado se suma o se resta.",
          example:
            "x² − 6x + 10 = (x − 3)² + 1 tiene punto de giro (3, 1). Su discriminante es 36 − 40 = −4, así que no tiene raíces reales.",
        },
        quickGo: q("¿Cuál es el punto de giro de y = (x − 5)² + 3?", [
          c("(5, 3)", true, "El paréntesis es cero en x = 5, y el valor es entonces 3. Como el cuadrado se suma, es un mínimo."),
          c("(−5, 3)", false, "El paréntesis x − 5 es cero en x = 5, no en −5. La coordenada x tiene el signo opuesto al del paréntesis."),
          c("(5, −3)", false, "La constante fuera del paréntesis es +3, así que la coordenada y es 3."),
          c("(−5, −3)", false, "Los dos signos están mal. El vértice es (5, 3)."),
        ]),
      },
    ],
    summary: [
      "¿Puedes relacionar las raíces de una ecuación de segundo grado con las intersecciones de su parábola con el eje x?",
      "¿Puedes resolver una ecuación de segundo grado factorizando y usando la propiedad del producto nulo?",
      "¿Puedes usar completar el cuadrado para hallar el punto de giro?",
      "¿Puedes usar el discriminante para decir cuántas raíces reales tiene una ecuación de segundo grado?",
    ],
  },
};
