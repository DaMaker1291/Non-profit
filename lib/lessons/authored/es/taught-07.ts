import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SPANISH_TAUGHT_07: Record<string, TaughtLesson> = {
  "linear-equations": {
    hook:
      "Maya compra tres cuadernos y un bolígrafo por £5 y paga £20 en total. Sea x el precio de un cuaderno en libras. El total da la ecuación 3x + 5 = 20. Resolver una ecuación significa encontrar el valor de x que mantiene los dos lados equilibrados. ¿Qué operaciones deshacen los dos pasos que construyeron el lado izquierdo?",
    why:
      "Una ecuación afirma que dos lados tienen el mismo valor, como una balanza equilibrada. Cambiar solo un lado rompe la afirmación. Para resolver, deja la incógnita sola aplicando la misma operación inversa a los dos lados, deshaciendo los pasos en orden inverso. Sustituir de vuelta en la ecuación original comprueba el resultado.",
    sections: [
      {
        heading: "Una ecuación es un equilibrio, y todo movimiento debe mantenerlo",
        paragraphs: [
          "Una expresión como 3x + 5 no tiene signo igual. Se construye a partir de x multiplicando por 3 y después sumando 5. Una ecuación como 3x + 5 = 20 afirma que el resultado es 20. Para resolver, deshaz los pasos en orden inverso usando la operación inversa. Resta 5 a los dos lados y después divide los dos lados entre 3.",
          "Cada operación debe actuar sobre todo el lado de los dos lados para que el equilibrio siga siendo verdadero. Sumar 7 a los dos lados de 4x − 7 = 17 da 4x = 24, y dividir los dos lados entre 4 da x = 6. Dividir entre cero nunca está permitido. Escribir la operación en los dos lados hace que cada paso sea una razón, no un símbolo que salta al otro lado del signo igual.",
        ],
        keyTerms: ["ecuación", "expresión", "inversa", "equilibrio"],
        question: "¿Cuál es el primer paso para resolver 3x + 5 = 20?",
        choices: [
          c("Restar 5 a los dos lados", true, "El 5 se sumó al final, así que resta 5 a los dos lados para obtener 3x = 15."),
          c("Dividir solo el lado izquierdo entre 3", false, "Dividir solo un lado rompe el equilibrio. La inversa de +5 es restar 5, aplicado a los dos lados."),
          c("Restar 3x a los dos lados", false, "Esto quita el término con x que quieres conservar. Deshaz el +5 y el ×3 en su lugar."),
          c("Sumar 5 a los dos lados", false, "Sumar 5 aumenta el lado izquierdo en lugar de deshacer el +5 que ya está ahí."),
        ],
        why: "La suma ocurrió al final, así que resta 5 a los dos lados antes de dividir entre 3.",
        rule: "Una ecuación es un equilibrio: aplica la misma operación inversa a los dos lados para mantenerlos iguales.",
        formula: {
          notation:
            "3x + 5 = 20\nresta 5: 3x = 15\ndivide entre 3: x = 5\ncomprobación: 3(5) + 5 = 20\n4x − 7 = 17 → 4x = 24 → x = 6",
          meaning:
            "Cada paso aplica una operación inversa a los dos lados. El signo igual sigue siendo verdadero en cada línea.",
          example:
            "Para 4x − 7 = 17, suma 7 a los dos lados para obtener 4x = 24, y después divide los dos lados entre 4 para obtener x = 6.",
        },
        quickGo: q("Resuelve 4x + 3 = 31.", [
          c("x = 7", true, "Resta 3 a los dos lados para obtener 4x = 28, y después divide entre 4 para obtener x = 7."),
          c("x = 28", false, "Esto se detiene en 4x = 28. La x todavía tiene coeficiente 4 y hay que dividir entre 4."),
          c("x = 8", false, "Comprueba: 4 × 8 + 3 = 35, no 31. Restar 3 da 28, y 28 ÷ 4 = 7."),
          c("x = 6", false, "Comprueba: 4 × 6 + 3 = 27, no 31. La solución correcta es 7."),
        ]),
      },
      {
        heading: "Deshaz las operaciones en orden inverso",
        paragraphs: [
          "El orden importa al deshacer operaciones. En 2x + 9 = 21, x se multiplicó por 2 y después se sumó 9. Para deshacer las operaciones en orden inverso, resta 9 primero porque la suma ocurrió al final: 2x = 12. Después divide entre 2 para obtener x = 6. Dividir entre 2 primero también es equilibrado, pero deja x + 4.5 = 10.5 y necesita otro paso.",
          "Cada paso usa una operación inversa. Un coeficiente es el número delante de x. En 5 − 2x = 11, el término con x se resta, así que sumar 2x a los dos lados es un primer movimiento limpio: 5 = 11 + 2x. Resta 11 para obtener −6 = 2x, y después divide entre 2 para obtener x = −3. Más de una ruta puede funcionar, pero toda ruta debe mantener el equilibrio y terminar con la incógnita sola.",
        ],
        keyTerms: ["coeficiente", "operación inversa", "orden inverso"],
        question: "Resuelve 5 − 2x = 11.",
        choices: [
          c("x = −3", true, "Suma 2x a los dos lados: 5 = 11 + 2x. Resta 11: −6 = 2x. Divide entre 2: x = −3."),
          c("x = 3", false, "Comprueba: 5 − 2 × 3 = −1, no 11. La solución es negativa."),
          c("x = −8", false, "Comprueba: 5 − 2 × (−8) = 21, no 11. −8 vino de un error de signo."),
          c("x = 8", false, "Comprueba: 5 − 2 × 8 = −11. El signo y el valor están mal."),
        ],
        why: "Sumar 2x aísla el término positivo con x; después restar 11 y dividir entre 2 da x = −3.",
        rule: "Deshaz las operaciones en orden inverso usando operaciones inversas en los dos lados.",
        formula: {
          notation:
            "5 − 2x = 11\nsuma 2x: 5 = 11 + 2x\nresta 11: −6 = 2x\ndivide entre 2: x = −3\ncomprobación: 5 − 2(−3) = 11\n2x + 9 = 21 → 2x = 12 → x = 6",
          meaning:
            "Sumar 2x a los dos lados hace positivo el término con x. Después las operaciones se deshacen en orden inverso.",
          example:
            "Para 2x + 9 = 21, resta 9 primero para obtener 2x = 12, y después divide entre 2 para obtener x = 6.",
        },
        quickGo: q("Resuelve 7 − 3x = 4.", [
          c("x = 1", true, "Suma 3x a los dos lados: 7 = 4 + 3x. Resta 4: 3 = 3x. Divide entre 3: x = 1."),
          c("x = 3", false, "Esto se detiene en 3 = 3x y lee x como 3. Divide los dos lados entre 3 para obtener x = 1."),
          c("x = −1", false, "Comprueba: 7 − 3(−1) = 10, no 4. La solución es positiva."),
          c("x = 11/3", false, "Esto suma 7 + 4 en lugar de restar. El paso es 7 − 4 = 3, lo que da 3 = 3x y x = 1."),
        ]),
      },
      {
        heading: "Incógnitas en los dos lados: reúne primero los términos con x",
        paragraphs: [
          "Cuando x aparece en los dos lados, puedes reunir los términos con x en un lado y los números en el otro. En 5x + 3 = 2x + 18, resta 2x a los dos lados para obtener 3x + 3 = 18. Después resta 3 para obtener 3x = 15, y divide entre 3 para obtener x = 5. Restar el término con x más pequeño suele dejar un coeficiente positivo, que es más fácil de manejar.",
          "Un paréntesis añade un paso, no una regla nueva. En 3(x + 2) = 15, puedes desarrollar el paréntesis a 3x + 6 = 15 y resolver, o dividir los dos lados entre 3 primero para obtener x + 2 = 5. Las dos rutas son correctas. Elige la ruta que hace más simples los números y después sustituye la respuesta de vuelta para comprobar.",
        ],
        keyTerms: ["reunir", "desarrollar", "paréntesis"],
        question: "Resuelve 5x + 3 = 2x + 18.",
        choices: [
          c("x = 5", true, "Resta 2x: 3x + 3 = 18. Resta 3: 3x = 15. Divide entre 3: x = 5."),
          c("x = 15", false, "Esto se detiene en 3x = 15. La x todavía tiene coeficiente 3, así que divide entre 3 para obtener 5."),
          c("x = 3", false, "Comprueba: 5 × 3 + 3 = 18 y 2 × 3 + 18 = 24. Los lados no coinciden."),
          c("x = 7", false, "Comprueba: 5 × 7 + 3 = 38 y 2 × 7 + 18 = 32. Los lados no coinciden."),
        ],
        why: "Restar 2x reúne los términos con x; después restar 3 y dividir entre 3 deja x = 5.",
        rule: "Reúne los términos con x en un lado y los números en el otro, y después deshaz las operaciones restantes.",
        formula: {
          notation:
            "5x + 3 = 2x + 18\nresta 2x: 3x + 3 = 18\nresta 3: 3x = 15\ndivide entre 3: x = 5\ncomprobación: 5(5) + 3 = 2(5) + 18 = 28\n7x − 4 = 3x + 12 → 4x = 16 → x = 4",
          meaning:
            "Una operación actúa sobre todo el lado, así que restar 2x lo elimina de la derecha y deja los términos con x reunidos a la izquierda.",
          example:
            "Para 7x − 4 = 3x + 12, resta 3x para obtener 4x − 4 = 12, suma 4 para obtener 4x = 16 y divide entre 4 para obtener x = 4.",
        },
        quickGo: q("Resuelve 8x + 1 = 3x + 31.", [
          c("x = 6", true, "Resta 3x: 5x + 1 = 31. Resta 1: 5x = 30. Divide entre 5: x = 6."),
          c("x = 30", false, "Esto se detiene en 5x = 30. Divide los dos lados entre 5 para obtener x = 6."),
          c("x = 5", false, "Comprueba: 8 × 5 + 1 = 41 y 3 × 5 + 31 = 46. Los lados no coinciden."),
          c("x = 7", false, "Comprueba: 8 × 7 + 1 = 57 y 3 × 7 + 31 = 52. Los lados no coinciden."),
        ]),
      },
      {
        heading: "Sustituye de vuelta: la comprobación forma parte de la solución",
        paragraphs: [
          "Una solución es un valor que hace verdadera la ecuación original. Sustituir significa poner el valor de vuelta en la ecuación original en lugar de la letra. Para x = 5 en 3x + 5 = 20, el lado izquierdo es 3 × 5 + 5 = 20, que coincide con el lado derecho. La comprobación detecta errores de signo, errores aritméticos y errores al agrupar términos.",
          "La comprobación también explica por qué «pasa al otro lado y cambia el signo» es incompleto. Ese atajo funciona para un término sumado o restado, pero no explica la multiplicación, la división ni los paréntesis. Nombra la operación inversa y aplícala a los dos lados. Así el mismo razonamiento funciona para cualquier ecuación, y la sustitución final demuestra que la respuesta satisface la original.",
        ],
        keyTerms: ["solución", "sustitución", "operación inversa"],
        question: "¿Qué valor es una solución de 3x + 5 = 20?",
        choices: [
          c("x = 5", true, "Sustituye 5: 3 × 5 + 5 = 20, que coincide con el lado derecho."),
          c("x = 3", false, "Sustituye 3: 3 × 3 + 5 = 14, no 20."),
          c("x = 15", false, "Quince es 3x después de restar 5, no x. Divide entre 3 para obtener 5."),
          c("x = 20", false, "Sustituye 20: 3 × 20 + 5 = 65, no 20."),
        ],
        why: "Sustituir x = 5 hace que el lado izquierdo sea igual a 20, el lado derecho de la ecuación.",
        rule: "Una solución hace verdadera la ecuación original, así que sustitúyela de vuelta en la ecuación original para comprobar.",
        formula: {
          notation:
            "3x + 5 = 20\nx = 5 → 3(5) + 5 = 20 ✓\nx = 3 incorrecta → 3(3) + 5 = 14 ✗\n7x − 2 = 19 → x = 3 comprobación: 7(3) − 2 = 19",
          meaning:
            "Sustituir el valor candidato en la ecuación original comprueba los dos lados. Una discrepancia significa que el valor no es una solución.",
          example:
            "Para 7x − 2 = 19, resolver da x = 3, y la sustitución da 7 × 3 − 2 = 19, que coincide.",
        },
        quickGo: q("¿Qué sustitución muestra que x = 6 comprueba 4x − 7 = 17?", [
          c("4(6) − 7 = 24 − 7 = 17", true, "Reemplazar x por 6 da 24 − 7 = 17, que coincide con el lado derecho."),
          c("4(6) − 7 = 24", false, "Esto se detiene después de multiplicar y no resta 7. El lado izquierdo es 17."),
          c("6(4) + 7 = 31", false, "Esto suma 7 en lugar de restarlo, así que no evalúa la ecuación tal como está escrita."),
          c("4 + 6 − 7 = 3", false, "Esto suma 4 y 6 en lugar de multiplicarlos. 4x significa 4 × x."),
        ]),
      },
    ],
    summary: [
      "¿Puedes explicar por qué la misma operación se hace en los dos lados de una ecuación?",
      "¿Puedes deshacer operaciones en orden inverso para resolver una ecuación?",
      "¿Puedes reunir incógnitas en los dos lados y manejar paréntesis?",
      "¿Puedes sustituir la respuesta de vuelta para comprobarla?",
    ],
  },

  coordinates: {
    hook:
      "Una ciudad está trazada sobre una cuadrícula. La estación está en el centro. Un amigo escribe «nos vemos en (3, 2)» y otro envía (2, 3). ¿Es el mismo lugar?",
    why:
      "Una cuadrícula convierte un par de números en un lugar y convierte una ecuación en un conjunto de lugares. Las coordenadas permiten dibujar puntos, comprobar si un punto está en una recta y leer dónde se cruzan dos rectas.",
    sections: [
      {
        heading: "Un par es un recorrido: primero en horizontal, después en vertical",
        paragraphs: [
          "Un par de coordenadas (x, y) es un recorrido desde el origen (0, 0). El primer número, x, se mueve en horizontal; el segundo, y, se mueve en vertical. Así que (3, −2) significa tres lugares a la derecha y dos hacia abajo, mientras que (−3, 2) significa tres a la izquierda y dos hacia arriba.",
          "Los dos ejes dividen el plano en cuatro cuadrantes. Los signos dan la dirección: x positivo es derecha, x negativo es izquierda, y positivo es arriba e y negativo es abajo. Una coordenada cero significa que no hay movimiento a lo largo de ese eje, así que (0, 3) está en el eje vertical y (4, 0) está en el eje horizontal. Cambiar el orden del par refleja el punto en la recta y = x.",
        ],
        keyTerms: ["origen", "cuadrante", "coordenada"],
        question: "¿Qué punto está 3 lugares a la izquierda y 2 hacia abajo desde el origen?",
        choices: [
          c("(−3, −2)", true, "Izquierda hace negativa la x, −3. Abajo hace negativa la y, −2. El movimiento horizontal va primero."),
          c("(−2, −3)", false, "Esto cambia los movimientos: 2 a la izquierda y 3 hacia abajo. La coordenada horizontal debe ir primero."),
          c("(3, −2)", false, "Esto se mueve a la derecha, no a la izquierda. Izquierda hace negativa la coordenada x."),
          c("(−3, 2)", false, "Esto se mueve hacia arriba, no hacia abajo. Abajo hace negativa la coordenada y."),
        ],
        why: "Izquierda significa x negativa y abajo significa y negativa, con la coordenada horizontal escrita primero.",
        rule: "Un par ordenado (x, y) se mueve primero en horizontal y después en vertical desde el origen, así que el orden es la dirección.",
        formula: {
          notation:
            "(3, −2) = 3 a la derecha, 2 abajo\n(−3, 2) = 3 a la izquierda, 2 arriba\n(0, −4) = 0 en horizontal, 4 abajo",
          meaning:
            "El signo de cada coordenada da su dirección desde el origen. Una coordenada cero significa que el punto se queda en el otro eje.",
          example:
            "(3, −2) está en el cuadrante inferior derecho porque x es positiva e y es negativa. (0, −4) está en el eje vertical porque no hay movimiento horizontal.",
        },
        quickGo: q("¿Qué punto está en el eje y?", [
          c("(0, 5)", true, "Con x = 0 no hay movimiento horizontal, así que el punto se queda en el eje vertical y, cinco lugares arriba."),
          c("(5, 0)", false, "Con y = 0 no hay movimiento vertical, así que este punto está en el eje horizontal x."),
          c("(2, 5)", false, "Las dos coordenadas son distintas de cero, así que este punto está en el cuadrante superior derecho."),
          c("(−3, −5)", false, "Las dos coordenadas son distintas de cero, así que este punto está en el cuadrante inferior izquierdo."),
        ]),
      },
      {
        heading: "Una ecuación es una regla que dice qué puntos pertenecen",
        paragraphs: [
          "Una ecuación como y = 2x + 1 es una regla. Elige una x, duplícala y suma uno para obtener la y correspondiente. Una tabla de valores registra los pares; dibujarlos y unirlos da una recta porque cada paso de 1 en x añade la misma cantidad a y.",
          "Un punto está en la recta solo cuando sus coordenadas satisfacen la ecuación. Sustituye el valor de x y compara el resultado con la y del punto. El corte donde la recta cruza el eje vertical se halla poniendo x = 0; el cruce del eje horizontal se halla resolviendo y = 0.",
        ],
        keyTerms: ["ecuación", "tabla de valores", "recta"],
        question: "Para y = 2x + 1, ¿cuánto vale y cuando x = 2?",
        choices: [
          c("5", true, "Sustituye x = 2: 2 × 2 + 1 = 4 + 1 = 5."),
          c("4", false, "Esto duplica 2 y olvida sumar 1. La regla es 2x + 1, que da 5."),
          c("3", false, "Esto suma 2 y 1 sin duplicar 2. La regla dice 2 × 2 + 1 = 5."),
          c("6", false, "Esto suma 2 en lugar de 1 después de duplicar. 2 × 2 + 1 = 5."),
        ],
        why: "Sustituye x = 2 en y = 2x + 1 para obtener y = 4 + 1 = 5.",
        rule: "Una ecuación es una regla para los puntos de su recta, y un punto pertenece solo cuando sus coordenadas satisfacen la ecuación.",
        formula: {
          notation:
            "y = 2x + 1\nx = −1, 0, 1, 2\ny = −1, 1, 3, 5\nprueba (2, 4): 2(2) + 1 = 5 ≠ 4",
          meaning:
            "Sustituir cada x da su y correspondiente y construye la tabla de valores. La misma sustitución comprueba si un punto está en la recta.",
          example:
            "(2, 5) está en y = 2x + 1 porque 2(2) + 1 = 5. El punto (2, 4) está una unidad por debajo de la recta, y el corte es (0, 1).",
        },
        quickGo: q("¿Está (3, 4) en la recta y = 2x − 1?", [
          c("No, porque 2(3) − 1 = 5, no 4.", true, "Sustituir x = 3 da y = 5, así que el punto (3, 4) está una unidad por debajo de la recta."),
          c("Sí, porque 2(3) − 1 = 4.", false, "2 × 3 = 6 y 6 − 1 = 5, no 4. El punto no satisface la ecuación."),
          c("Sí, porque x e y difieren en 1.", false, "La regla y = 2x − 1 no es la regla y = x + 1. La sustitución da 5, no 4."),
          c("No, porque la regla da y = 3 cuando x = 3.", false, "La regla da 2(3) − 1 = 5. Sigue siendo verdad que (3, 4) no está en la recta, pero por una razón equivocada."),
        ]),
      },
      {
        heading: "Las rectas horizontales y verticales fijan una coordenada",
        paragraphs: [
          "Una recta cuya ecuación solo contiene y fija la altura. Todo punto de y = 3 tiene y = 3 sea cual sea su x, así que la recta es una recta horizontal. Una recta cuya ecuación solo contiene x fija la posición horizontal, así que x = −2 es una recta vertical.",
          "Los ejes son la misma idea: el eje horizontal x es y = 0 y el eje vertical y es x = 0, así que cada eje es donde una coordenada es siempre cero. Una recta como y = 2x pasa por el origen porque x = 0 da y = 0; y = 2x + 1 no pasa por el origen, y su corte es 1.",
        ],
        keyTerms: ["recta horizontal", "recta vertical", "eje"],
        question: "¿Qué recta es vertical?",
        choices: [
          c("x = 4", true, "Todo punto de x = 4 tiene posición horizontal 4, así que la recta va de arriba abajo."),
          c("y = 4", false, "Todo punto de y = 4 tiene altura 4, así que esta recta va de izquierda a derecha y es horizontal."),
          c("y = 2x", false, "Esta regla empareja cada x con el doble de su valor, así que dibuja una recta inclinada que pasa por el origen."),
          c("x + y = 0", false, "Esto se puede reordenar como y = −x, que es una recta inclinada que pasa por el origen, no vertical."),
        ],
        why: "Una recta con x fija e y libre va en vertical, así que x = 4 es vertical.",
        rule: "Una ecuación que fija y da una recta horizontal, y una ecuación que fija x da una recta vertical.",
        formula: {
          notation:
            "y = 3: (0, 3), (2, 3), (−1, 3)   horizontal\nx = −2: (−2, 0), (−2, 3), (−2, −1)   vertical\ncruce: (−2, 3)",
          meaning:
            "La coordenada nombrada en la ecuación está fijada y la otra es libre. Una y fijada da una recta horizontal; una x fijada da una recta vertical.",
          example:
            "La recta horizontal y = 3 y la recta vertical x = −2 se encuentran en (−2, 3), el único punto que tiene los dos valores fijados.",
        },
        quickGo: q("¿Dónde se encuentran las rectas y = −1 y x = 4?", [
          c("(4, −1)", true, "Todo punto del cruce tiene x = 4 e y = −1, así que el punto es (4, −1)."),
          c("(−1, 4)", false, "Esto cambia las coordenadas. x es 4 e y es −1, escrito (4, −1)."),
          c("(4, 1)", false, "Esto usa +1 en lugar de −1 para y. La recta es y = −1."),
          c("(−4, 1)", false, "Esto cambia el signo de las dos coordenadas. Las ecuaciones fijan x = 4 e y = −1."),
        ]),
      },
      {
        heading: "Un cruce es un par que satisface las dos reglas",
        paragraphs: [
          "Donde dos rectas se cruzan, el mismo punto está en las dos, así que sus coordenadas satisfacen las dos ecuaciones a la vez. Iguala las dos reglas para hallar la intersección. Para y = x + 3 y y = 2x + 1, x + 3 = 2x + 1 da x = 2, y después y = 5. Sustituir de vuelta confirma que las dos reglas dan la misma y.",
          "Este cruce es la solución de dos ecuaciones simultáneas, y la gráfica es una imagen de esa respuesta. Una gráfica es tan honesta como sus ejes: si las escalas horizontal y vertical son distintas, la inclinación puede parecer engañosa. Nombra los ejes, revisa los intervalos y usa la sustitución para resolver cualquier afirmación.",
        ],
        keyTerms: ["intersección", "ecuaciones simultáneas", "ejes"],
        question: "¿Dónde se cruzan las rectas y = x + 3 y y = 2x + 1?",
        choices: [
          c("(2, 5)", true, "En el cruce, x + 3 = 2x + 1, así que x = 2. Las dos reglas dan después y = 5."),
          c("(5, 2)", false, "Esto cambia las coordenadas. El cruce tiene x = 2 e y = 5."),
          c("(1, 4)", false, "En x = 1 la primera regla da 4 pero la segunda da 3, así que las rectas todavía no se han encontrado."),
          c("(2, 4)", false, "En x = 2 la primera regla da 5 y la segunda da 5, así que el cruce es (2, 5), no (2, 4)."),
        ],
        why: "Iguala las dos reglas para obtener x + 3 = 2x + 1, lo que da x = 2 y después y = 5.",
        rule: "En la intersección de dos rectas, las coordenadas satisfacen las dos ecuaciones al mismo tiempo.",
        formula: {
          notation:
            "y = x + 3 y y = 2x + 1\nx + 3 = 2x + 1\nx = 2, y = 5\ncomprobación: 5 = 2 + 3 y 5 = 2(2) + 1",
          meaning:
            "Igualar las expresiones halla la x donde las dos rectas comparten la misma y. Sustituir en las dos ecuaciones comprueba el cruce.",
          example:
            "Las rectas y = x + 3 y y = 2x + 1 se encuentran en (2, 5). Escalas horizontal y vertical distintas pueden hacer que una recta parezca más inclinada, pero las coordenadas siguen cumpliendo las ecuaciones.",
        },
        quickGo: q("¿Dónde se cruzan las rectas y = x + 1 y y = 3x − 3?", [
          c("(2, 3)", true, "Iguala x + 1 = 3x − 3, lo que da 4 = 2x y x = 2. Después y = 2 + 1 = 3."),
          c("(3, 2)", false, "Esto cambia las coordenadas. En x = 2 las dos reglas dan y = 3, así que el cruce es (2, 3)."),
          c("(1, 2)", false, "En x = 1 la primera regla da 2 pero la segunda da 0, así que las rectas no se han encontrado ahí."),
          c("(2, 1)", false, "En x = 2 las dos reglas dan 3, no 1. El cruce es (2, 3)."),
        ]),
      },
    ],
    summary: [
      "¿Puedes dibujar un par ordenado, nombrar su cuadrante y explicar por qué importa el orden?",
      "¿Puedes construir una tabla a partir de una ecuación y comprobar si un punto está en su recta?",
      "¿Puedes distinguir una recta horizontal de una vertical usando su ecuación?",
      "¿Puedes hallar dónde se cruzan dos rectas y comprobar el punto en las dos ecuaciones?",
      "¿Puedes explicar por qué escalas desiguales en los ejes pueden engañar y cómo la sustitución comprueba una afirmación?",
    ],
  },
};
