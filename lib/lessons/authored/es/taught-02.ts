import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SPANISH_TAUGHT_02: Record<string, TaughtLesson> = {
  negatives: {
    hook:
      "Un aparcamiento subterráneo numera sus plantas menos uno, menos dos y menos tres. Menos dos no significa que quites dos coches. Es una planta, dos niveles por debajo de la calle. Un número negativo es una posición, no una orden de resta.",
    why:
      "Las temperaturas bajo cero, las deudas, las profundidades y los puntos por debajo de un eje usan números negativos. El signo muestra a qué lado de cero está un valor. Las cifras muestran a qué distancia de cero está. Ordenar, sumar, restar y multiplicar negativos se sigue de esa imagen en la recta numérica, y las fracciones siguen las mismas reglas.",
    sections: [
      {
        heading: "Por debajo de cero sigue siendo una posición",
        paragraphs: [
          "Un número negativo es una posición en la recta numérica, a la izquierda de cero. El signo dice a qué lado de cero está el número, y las cifras dicen a qué distancia de cero se encuentra. Menos siete y siete positivo están a siete pasos de cero, en lados opuestos. Menos dos está a dos pasos a la izquierda de cero.",
          "Ordenar negativos sorprende a quien compara cifras. Siete es mayor que dos, pero menos siete está más a la izquierda que menos dos, así que menos siete es menor. Lee la recta numérica de izquierda a derecha para ir del menor al mayor. Una temperatura de menos siete es más fría que menos dos, lo que confirma la comparación.",
        ],
        keyTerms: ["número negativo", "recta numérica", "posición"],
        question: "¿Qué número es menor, −7 o −2?",
        choices: [
          c("−7", true, "−7 está más a la izquierda en la recta numérica, así que es el número menor."),
          c("−2", false, "−2 está más cerca de cero y a la derecha de −7, así que es el mayor de los dos."),
          c("Son iguales", false, "Los dos son negativos, pero ocupan posiciones distintas. −7 está cinco pasos más a la izquierda."),
          c("No se puede decidir", false, "Pon los dos en la recta numérica: más a la izquierda es menor, así que −7 es menor."),
        ],
        why: "En una recta numérica, los valores más a la izquierda son menores, y −7 está a la izquierda de −2.",
        rule: "Un número negativo es una posición a la izquierda de cero, y el valor más a la izquierda en la recta numérica es menor.",
        formula: {
          notation:
            "−7 < −2 < 0 < 2\n−7 está a 7 pasos a la izquierda de 0\n−2 está a 2 pasos a la izquierda de 0\nplantas: −3 < −2 < −1 < 0",
          meaning:
            "El signo da el lado de cero y las cifras dan la distancia a cero. Leer de izquierda a derecha ordena los valores de menor a mayor.",
          example:
            "Una planta etiquetada −3 está por debajo de una planta etiquetada −1. Una temperatura de −5°C es más fría que −2°C porque −5 está más a la izquierda.",
        },
        quickGo: q("Ordena −4, 3, −9 y 0 de menor a mayor.", [
          c("−9, −4, 0, 3", true, "Lee de izquierda a derecha en la recta numérica: −9 está más a la izquierda, después −4, después 0 y después 3."),
          c("−4, −9, 0, 3", false, "−9 está más a la izquierda que −4, así que −9 debe ir primero."),
          c("0, 3, −4, −9", false, "Esto empieza por los valores no negativos. Los valores negativos están a la izquierda de cero y son menores."),
          c("3, 0, −4, −9", false, "Esto va de mayor a menor, lo contrario de lo que se pedía."),
        ]),
      },
      {
        heading: "Sumar mueve a la derecha, restar mueve a la izquierda",
        paragraphs: [
          "Sumar un número positivo mueve a la derecha en la recta numérica, y sumar un número negativo mueve a la izquierda. Restar un número positivo mueve a la izquierda. Restar un número negativo deshace un movimiento a la izquierda, así que mueve a la derecha. La operación nombra el movimiento y el signo nombra la dirección.",
          "Por eso 5 − (−3) = 8. Empieza en 5 y quita un movimiento de tres a la izquierda, lo que te lleva tres pasos a la derecha. Escribe la resta de un negativo como la suma de su tamaño positivo: 5 + 3 = 8. Comprueba restando hacia atrás con 8 + (−3) = 5.",
        ],
        keyTerms: ["recta numérica", "dirección", "restar"],
        question: "¿Cuánto es 5 − (−3)?",
        choices: [
          c("8", true, "Restar −3 mueve tres pasos a la derecha desde 5, así que la respuesta es 8."),
          c("2", false, "Esto resta el tamaño 3 en lugar de invertir su dirección. Restar un negativo mueve a la derecha."),
          c("−8", false, "Esto mueve a la izquierda desde 5 y da el signo equivocado. Quitar un movimiento a la izquierda te envía a la derecha."),
          c("−2", false, "Esto resta el tamaño e invierte en la dirección equivocada. Empieza en 5 y muévete 3 a la derecha."),
        ],
        why: "Restar un negativo es sumar su tamaño positivo, así que 5 − (−3) = 5 + 3 = 8.",
        rule: "En la recta numérica, sumar mueve a la derecha, restar mueve a la izquierda y restar un negativo mueve a la derecha.",
        formula: {
          notation:
            "5 − (−3) = 5 + 3 = 8\ncomprobación: 8 + (−3) = 5\n3 − (−6) = 3 + 6 = 9\n−4 + 7 = 3",
          meaning:
            "Quitar un movimiento a la izquierda lo convierte en un movimiento a la derecha. Reescribir el doble signo como suma aclara la dirección.",
          example:
            "Empezar en 5 y deshacer un movimiento de 3 a la izquierda te deja en 8. Sumar el negativo de vuelta da 8 + (−3) = 5, de regreso al inicio.",
        },
        quickGo: q("Calcula 3 − 8.", [
          c("−5", true, "Empieza en 3 y muévete 8 lugares a la izquierda. El movimiento pasa por cero y termina en −5."),
          c("5", false, "Esto resta el número menor del mayor. Empieza en 3 y muévete a la izquierda, así que la respuesta es negativa."),
          c("−11", false, "Esto suma los tamaños y mantiene un signo negativo. La resta mueve a la izquierda desde 3, cinco lugares hasta −5."),
          c("11", false, "Esto suma 3 y 8. La resta mueve a la izquierda desde 3 y da −5."),
        ]),
      },
      {
        heading: "Dos negativos dan un positivo",
        paragraphs: [
          "Cada factor negativo cambia el signo de un producto. Un cambio hace negativo el producto, y dos cambios se cancelan y lo hacen positivo. Así que (−2) × (−3) = 6. La división sigue la misma regla porque la división pregunta qué número multiplicado por el divisor da el resultado. Un positivo dividido por un negativo es negativo, y un negativo dividido por un negativo es positivo.",
          "Un patrón muestra por qué la regla de signos es obligatoria. Mantén el segundo factor en −3 y baja el primer factor de uno en uno: 3 × (−3) = −9, 2 × (−3) = −6, 1 × (−3) = −3, 0 × (−3) = 0. El producto sube 3 en cada paso. Al continuar se obtiene (−1) × (−3) = 3 y (−2) × (−3) = 6.",
        ],
        keyTerms: ["factor", "producto", "negativo"],
        question: "¿Cuánto es (−2) × (−3)?",
        choices: [
          c("6", true, "Los dos factores son negativos. Dos cambios de signo dan un producto positivo, y 2 × 3 = 6."),
          c("−6", false, "Un factor negativo daría −6. Con dos factores negativos los signos se cancelan."),
          c("−5", false, "Esto resta los tamaños. La multiplicación usa los tamaños 2 y 3, que multiplicados dan 6, y dos negativos dan positivo."),
          c("1", false, "Esto suma los números en lugar de multiplicarlos. El producto es 2 × 3 con signo positivo."),
        ],
        why: "Dos factores negativos cambian el signo dos veces, vuelven al positivo, y los tamaños se multiplican para dar seis.",
        rule: "Cada factor negativo cambia el signo, así que dos factores negativos dan un producto o cociente positivo.",
        formula: {
          notation:
            "3 × (−3) = −9\n2 × (−3) = −6\n1 × (−3) = −3\n0 × (−3) = 0\n(−1) × (−3) = 3\n(−2) × (−3) = 6",
          meaning:
            "Mantener un factor fijo y bajar el otro de uno en uno hace que el producto suba el tamaño del factor fijo. El patrón obliga a que negativo por negativo sea positivo.",
          example:
            "Dos factores negativos dan un producto positivo: (−2) × (−3) = 6. Con un factor negativo, (−5) × 3 = −15.",
        },
        quickGo: q("Calcula (−4) × 5.", [
          c("−20", true, "Hay un factor negativo, así que el producto es negativo. Cuatro por cinco es 20, lo que da −20."),
          c("20", false, "Esto ignora el signo negativo. Un factor negativo hace negativo el producto."),
          c("−9", false, "Esto suma los tamaños con signo negativo. La multiplicación multiplica 4 por 5, no suma 4 y 5."),
          c("9", false, "Esto suma 4 y 5. La operación es una multiplicación, y un factor es negativo."),
        ]),
      },
      {
        heading: "Una fracción también puede estar por debajo de cero",
        paragraphs: [
          "Una fracción negativa está a la izquierda de cero en la misma recta numérica. Menos tres cuartos y menos dos tercios son ambos negativos, así que reescríbelos con un denominador común para comparar: −3/4 = −9/12 y −2/3 = −8/12. Como −9/12 está más a la izquierda, −3/4 es menor.",
          "Las cuatro operaciones usan las mismas reglas de signos que los enteros. Suma o resta fracciones solo después de encontrar un denominador común. Decide el signo de una multiplicación o división antes de trabajar con los tamaños, y divide por una fracción multiplicando por su recíproco. En (−2/3) × (−1/2), los dos negativos dan un producto positivo, y el numerador y el denominador se multiplican para dar 1/3.",
        ],
        keyTerms: ["denominador común", "recíproco", "numerador"],
        question: "¿Qué es menor, −3/4 o −2/3?",
        choices: [
          c("−3/4", true, "En doceavos, −3/4 = −9/12 y −2/3 = −8/12. −9/12 está más a la izquierda, así que −3/4 es menor."),
          c("−2/3", false, "−2/3 está más cerca de cero que −3/4. En el lado negativo, estar más cerca de cero significa ser mayor."),
          c("Son iguales", false, "Sus tamaños difieren: 3/4 = 9/12 es mayor que 8/12 = 2/3, y los dos son negativos."),
          c("No se puede decidir", false, "Usa un denominador común de 12: −9/12 es menor que −8/12."),
        ],
        why: "Con un denominador común, −9/12 está más a la izquierda que −8/12, así que −3/4 es menor.",
        rule: "Las fracciones negativas siguen el mismo orden en la recta numérica y las mismas reglas de signos que los números enteros; encuentra un denominador común antes de comparar o sumar.",
        formula: {
          notation:
            "−3/4 = −9/12, −2/3 = −8/12\n−9/12 < −8/12, así que −3/4 < −2/3\n−2/3 + 1/4 = −8/12 + 3/12 = −5/12\n−3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8",
          meaning:
            "Un denominador común iguala los tamaños de los trozos. Para multiplicar y dividir, decide primero el signo y después trabaja con los tamaños y el recíproco.",
          example:
            "−3/4 dividido por 2/5 tiene un valor negativo, así que la respuesta es negativa. Multiplicar por el recíproco 5/2 da 15/8, así que la respuesta es −15/8.",
        },
        quickGo: q("Calcula −1/2 + 3/4.", [
          c("1/4", true, "Reescribe −1/2 como −2/4. Entonces −2/4 + 3/4 = 1/4."),
          c("−1/4", false, "Revisa los signos: −2 + 3 = 1, así que la suma es positiva, no negativa."),
          c("1/2", false, "Esto cambia −1/2 a −1/4 antes de sumar, lo que cambia su valor. Usa −2/4."),
          c("5/4", false, "Esto suma los tamaños en lugar de los numeradores con signo. Los numeradores son −2 y 3, que suman 1."),
        ]),
      },
    ],
    summary: [
      "¿Puedes ordenar números negativos en una recta numérica?",
      "¿Puedes sumar un número positivo y uno negativo cruzando cero?",
      "¿Puedes restar un negativo y explicar por qué mueve a la derecha?",
      "¿Puedes aplicar las reglas de signos a productos?",
      "¿Puedes aplicar las reglas de signos a cocientes?",
      "¿Puedes comparar y calcular con fracciones negativas?",
    ],
  },

  fractions: {
    hook:
      "Dos amigos piden una pizza del mismo tamaño. Uno corta la suya en cuatro trozos iguales y se come uno. El otro corta la suya en ocho trozos iguales y se come uno. Los dos comieron un trozo. ¿Comieron la misma cantidad de pizza?",
    why:
      "Una fracción lleva dos trabajos separados en dos números. El número de abajo fija el tamaño de cada trozo. El número de arriba cuenta cuántos trozos tienes. Cambiar esos trabajos causa la mayoría de los errores con fracciones. Ver las fracciones como puntos en una recta numérica también las conecta con decimales y porcentajes.",
    sections: [
      {
        heading: "Una fracción cuenta piezas de un mismo tamaño",
        paragraphs: [
          "Una fracción se escribe como dos números enteros con una línea entre ellos. El denominador es el número de abajo. Dice en cuántos trozos iguales se cortó un todo. El numerador es el número de arriba. Cuenta cuántos de esos trozos tomas. En 3/8 el todo se corta en ocho trozos iguales y tomas tres de ellos.",
          "Una fracción unitaria tiene numerador 1, como 1/5 o 1/8. El denominador fija el tamaño de un trozo, así que un denominador mayor hace menor cada trozo. Cortar un pastel en cinco partes da trozos más grandes que cortarlo en ocho. Cada trozo es menor cuando el mismo todo se reparte entre más partes.",
        ],
        keyTerms: ["numerador", "denominador", "fracción unitaria"],
        question: "Una pizza se corta en 8 trozos iguales y te comes 3. ¿Qué fracción de la pizza comiste?",
        choices: [
          c("3/8", true, "El denominador 8 cuenta los trozos iguales del todo, y el numerador 3 cuenta los trozos que comiste."),
          c("8/3", false, "Esto invierte los trabajos. Ocho es el número de trozos iguales del todo, no el número que comiste."),
          c("3/5", false, "El número de abajo debe contar los 8 trozos iguales, no los 5 trozos que quedan."),
          c("5/8", false, "Esto cuenta los 5 trozos que no comiste. El numerador debe contar los 3 trozos que comiste."),
        ],
        why: "El denominador cuenta todos los trozos iguales del todo y el numerador cuenta los trozos tomados.",
        rule: "Una fracción nombra una cuenta de trozos iguales: el denominador fija el tamaño del trozo y el numerador cuenta los trozos.",
        formula: {
          notation: "3/8: numerador 3, denominador 8\n1/8 es una fracción unitaria\n1/5 > 1/8",
          meaning:
            "El todo se corta en 8 octavos iguales y se toman 3. Un quinto es mayor que un octavo porque los quintos son trozos más grandes.",
          example:
            "1/5 es un trozo de un todo cortado en 5 partes. 1/8 es un trozo del mismo todo cortado en 8 partes, así que 1/5 es mayor.",
        },
        quickGo: q("¿Qué es mayor: un cuarto o un sexto?", [
          c("Un cuarto", true, "Los cuartos son trozos más grandes que los sextos porque el mismo todo se corta en menos partes."),
          c("Un sexto", false, "El denominador 6 es mayor, así que cada sexto es menor que un cuarto. Un denominador mayor hace trozos menores."),
          c("Son iguales", false, "Un cuarto es 3/12 y un sexto es 2/12, así que no son iguales."),
          c("No se puede decidir", false, "Los dos son fracciones unitarias, así que comparar los denominadores lo decide: 4 < 6 significa que los cuartos son mayores."),
        ]),
      },
      {
        heading: "Una cantidad, muchos nombres",
        paragraphs: [
          "Multiplicar el numerador y el denominador por el mismo número distinto de cero forma una fracción equivalente. Los trozos se hacen menores y hay más, así que la cantidad total sigue igual. Multiplicar 2/3 arriba y abajo por 5 da 10/15. Renombraste los trozos sin cambiar el valor.",
          "Para comparar fracciones con denominadores distintos, reescríbelas con un denominador común. Los tercios y los cuartos se convierten en doceavos: 2/3 = 8/12 y 3/4 = 9/12, así que 3/4 es mayor. Para simplificar una fracción, divide arriba y abajo por un factor común hasta que no quede ningún factor mayor que 1. Dividir 12/18 por 6 da 2/3.",
        ],
        keyTerms: ["fracción equivalente", "denominador común", "simplificar", "factor común"],
        question: "¿Qué fracción es equivalente a 2/3?",
        choices: [
          c("4/6", true, "Multiplicar el numerador 2 y el denominador 3 por 2 da 4/6, que es la misma cantidad."),
          c("4/5", false, "El numerador se duplicó, pero el denominador aumentó en 2 en lugar de duplicarse."),
          c("2/6", false, "Solo se multiplicó el denominador por 2, así que esta fracción es la mitad de grande que 2/3."),
          c("3/4", false, "3/4 es mayor que 2/3. No es igual: 2/3 = 8/12 y 3/4 = 9/12."),
        ],
        why: "Multiplicar arriba y abajo por el mismo número mantiene la fracción equivalente.",
        rule: "Multiplicar o dividir el numerador y el denominador por el mismo número distinto de cero renombra una fracción sin cambiar su valor.",
        formula: {
          notation:
            "2/3 = (2 × 5)/(3 × 5) = 10/15\n3/4 = 9/12 y 2/3 = 8/12\nasí que 3/4 > 2/3\n12/18 = (12 ÷ 6)/(18 ÷ 6) = 2/3",
          meaning:
            "La primera línea forma una fracción equivalente. Las líneas centrales usan un denominador común de 12 para comparar. La última línea simplifica por un factor común de 6.",
          example:
            "Los trozos iguales hacen comparables las cuentas. Nueve doceavos es un doceavo más que ocho doceavos, así que tres cuartos es mayor que dos tercios.",
        },
        quickGo: q("¿Qué es mayor, 3/5 o 5/8?", [
          c("5/8", true, "En cuarentavos, 3/5 = 24/40 y 5/8 = 25/40. Veinticinco cuarentavos es mayor."),
          c("3/5", false, "Esto solo parece mayor porque su denominador 5 es menor. En cuarentavos es 24/40 frente a 25/40."),
          c("Son iguales", false, "Las fracciones difieren en 1/40: 5/8 = 25/40 y 3/5 = 24/40."),
          c("Ninguna se puede comparar", false, "Dos fracciones cualesquiera se pueden comparar después de reescribirlas con un denominador común."),
        ]),
      },
      {
        heading: "Una fracción es un número en una recta",
        paragraphs: [
          "Cada fracción ocupa un punto en la recta numérica. El punto 3/4 está entre 0 y 1, más cerca de 1. Una fracción con numerador mayor que su denominador es una fracción impropia. Siete cuartos es impropia y está más allá de 1. Escribirla como un todo y tres cuartos da un número mixto.",
          "Para comparar una fracción con un medio, duplica el numerador y compara el resultado con el denominador. Para 3/8, duplicar 3 da 6, que es menor que 8, así que 3/8 está por debajo de un medio. Esto funciona cuando el denominador es positivo y da una comprobación rápida antes de convertir fracciones para compararlas.",
        ],
        keyTerms: ["fracción impropia", "número mixto", "recta numérica"],
        question: "¿Qué número mixto es igual a 7/4?",
        choices: [
          c("1 3/4", true, "7/4 es 4/4 y 3/4, así que es un todo y tres cuartos."),
          c("3 1/4", false, "Esto sería 13/4. Invierte el todo y la parte fraccionaria."),
          c("7 1/4", false, "Esto sería 29/4. Siete es el numerador de la fracción impropia, no el número de todos."),
          c("4 3/4", false, "Esto sería 19/4. Cuatro es el denominador, que dice que cada trozo es un cuarto."),
        ],
        why: "Siete cuartos se agrupan en un grupo de cuatro cuartos y tres cuartos sobrantes.",
        rule: "Una fracción impropia y un número mixto nombran el mismo punto de la recta numérica, y una fracción está por debajo de un medio cuando su numerador duplicado es menor que su denominador.",
        formula: {
          notation:
            "7/4 = 4/4 + 3/4 = 1 3/4\n3/8: 2 × 3 = 6 < 8, así que 3/8 < 1/2\n5/8: 2 × 5 = 10 > 8, así que 5/8 > 1/2",
          meaning:
            "Agrupar cuartos convierte la fracción impropia en un número mixto. Duplicar el numerador da una comparación rápida con un medio.",
          example:
            "Siete cuartos es un todo completo de cuatro cuartos más tres cuartos, uno y tres cuartos en la recta numérica.",
        },
        quickGo: q("¿5/12 es mayor o menor que un medio?", [
          c("Menor que un medio", true, "Duplica el numerador: 2 × 5 = 10, que es menor que 12, así que 5/12 está por debajo de un medio."),
          c("Mayor que un medio", false, "Esto necesitaría que el doble de 5 fuera más que 12. Diez es menor que doce."),
          c("Igual a un medio", false, "Un medio de 12 es 6, y 5/12 es un doceavo menor que 6/12."),
          c("No se puede comparar con un medio", false, "Duplicar el numerador compara cualquier fracción positiva con un medio directamente."),
        ]),
      },
      {
        heading: "Decimales y porcentajes nombran el mismo número",
        paragraphs: [
          "Una fracción, un decimal y un porcentaje son tres notaciones para un mismo valor. Tres cuartos, 0.75 y 75% están en el mismo punto. La coma decimal separa la columna de las unidades de la columna de las décimas. Convertir una fracción a decimal divide el numerador por el denominador.",
          "Un porcentaje es una parte de cada 100, así que convertir un decimal a porcentaje multiplica por 100. Cambiar la notación nunca cambia la cantidad. Ver el mismo valor en las tres formas facilita las preguntas de porcentaje porque el decimal suele ser la forma más rápida de calcular.",
        ],
        keyTerms: ["decimal", "porcentaje", "coma decimal"],
        question: "¿Qué pareja muestra el mismo valor que 3/4?",
        choices: [
          c("0.75 y 75%", true, "Tres dividido por cuatro es 0.75, y multiplicar 0.75 por 100 da 75%."),
          c("0.34 y 34%", false, "Esto trata las cifras de 3 y 4 como un decimal. Divide 3 por 4 para obtener 0.75."),
          c("0.75 y 34%", false, "0.75 es correcto, pero 0.75 como porcentaje es 75%, no 34%."),
          c("7.5 y 75%", false, "La coma decimal está un lugar demasiado a la derecha. Tres cuartos es menos que uno."),
        ],
        why: "Divide el numerador por el denominador para el decimal y después multiplica por 100 para el porcentaje.",
        rule: "Una fracción, un decimal y un porcentaje pueden nombrar el mismo número: divide para el decimal y multiplica por 100 para el porcentaje.",
        formula: {
          notation: "3/4 = 3 ÷ 4 = 0.75\n0.75 × 100 = 75%\n1/5 = 0.20 = 20%",
          meaning:
            "Dividir el numerador por el denominador da el decimal. Un porcentaje es ese decimal multiplicado por 100.",
          example:
            "Tres cuartos es cero coma setenta y cinco. Multiplica por 100 y es setenta y cinco por ciento. El valor no cambió.",
        },
        quickGo: q("Escribe 0.6 como porcentaje.", [
          c("60%", true, "Multiplica 0.6 por 100 para obtener 60%. Un porcentaje cuenta centésimas, así que 0.6 son sesenta centésimas."),
          c("6%", false, "Esto multiplicó por 10 en lugar de 100. Seis por ciento es 0.06, diez veces menor."),
          c("0.6%", false, "Esto es 0.006 como decimal. Pasar de decimal a porcentaje multiplica por 100."),
          c("600%", false, "Esto multiplicó por 1000. Seiscientos por ciento es 6, no 0.6."),
        ]),
      },
    ],
    summary: [
      "¿Puedes nombrar el numerador y el denominador y decir qué cuenta cada uno?",
      "¿Puedes formar una fracción equivalente y comparar dos fracciones con un denominador común?",
      "¿Puedes pasar de una fracción impropia a un número mixto y a un punto de la recta numérica?",
      "¿Puedes escribir un mismo valor como fracción, decimal y porcentaje?",
    ],
  },
};
