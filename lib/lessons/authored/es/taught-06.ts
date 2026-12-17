import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SPANISH_TAUGHT_06: Record<string, TaughtLesson> = {
  "algebra-expressions": {
    hook:
      "Una escuela guarda rotuladores de pizarra en cajas idénticas. Cada caja contiene el mismo número desconocido de rotuladores. Una estantería con tres cajas y cuatro rotuladores sueltos contiene 3x + 4 rotuladores. La expresión es una descripción corta de una cantidad, no un código que aprender.",
    why:
      "El álgebra empieza cuando un número todavía no se conoce pero hay que contarlo y combinarlo. Una letra nombra ese número, y un coeficiente cuenta cuántas copias tienes. De esa idea salen agrupar términos semejantes, desarrollar paréntesis y sustituir valores para comprobar que una expresión sigue significando lo mismo.",
    sections: [
      {
        heading: "Una letra es un número con nombre",
        paragraphs: [
          "En 5x, el 5 es el coeficiente y x es la incógnita. La expresión significa cinco copias de x sumadas. Si x es 4, el valor es 5 × 4 = 20. No significa cinco seguido de cuatro ni cinco más cuatro. El coeficiente dice cuántas copias de la letra hay.",
          "Una letra puede ser una variable, que es un número que cambia de un caso a otro. También puede ser una incógnita, que es un valor que espera ser encontrado. Si un cuaderno cuesta £3, el coste de n cuadernos es 3n, donde n es una variable. Con tres cajas y cuatro rotuladores sueltos y 22 rotuladores en total, x es una incógnita. Pon un valor en la expresión y se convierte en un número.",
        ],
        keyTerms: ["coeficiente", "variable", "incógnita", "expresión"],
        question: "Si x = 4, ¿cuál es el valor de 5x?",
        choices: [
          c("20", true, "5x significa 5 × x, así que sustituir x por 4 da 5 × 4 = 20."),
          c("9", false, "Nueve viene de sumar 5 + 4. El coeficiente 5 significa cinco copias multiplicadas, no sumadas."),
          c("54", false, "Esto escribe la cifra 5 junto a 4. En 5x el 5 multiplica a x."),
          c("1", false, "Esto resta 4 de 5. La multiplicación da 20."),
        ],
        why: "El coeficiente 5 cuenta cinco copias de x, así que 5x es 5 × 4 cuando x = 4.",
        rule: "Un coeficiente cuenta copias de una incógnita, así que 5x significa 5 multiplicado por x.",
        formula: {
          notation:
            "5x significa 5 × x\nx = 4 → 5 × 4 = 20\n3x + 4: tres cajas y cuatro rotuladores sueltos\nn cuadernos a £3 cada uno: 3n",
          meaning:
            "El coeficiente dice cuántas copias de la letra hay. Un término constante cuenta una cantidad separada que no tiene letra.",
          example:
            "Si un cuaderno cuesta £3 y compras n cuadernos, el coste es 3n. Cuando n = 5, el coste es 3 × 5 = £15.",
        },
        quickGo: q("Si y = 6, ¿cuánto es 3y + 5?", [
          c("23", true, "3y significa 3 × 6 = 18, y después suma 5 para obtener 23."),
          c("18", false, "Esto calcula 3y pero olvida sumar el 5."),
          c("14", false, "Esto suma 3 + 6 + 5. El 3 multiplica a y en lugar de sumarse."),
          c("9", false, "Esto suma 3 + 6 y olvida tanto la multiplicación como el 5."),
        ]),
      },
      {
        heading: "Solo los términos semejantes se pueden contar juntos",
        paragraphs: [
          "Los términos son las partes de una expresión separadas por sumas y restas. En 7x + 4 − 3x + 9 hay cuatro términos: dos términos con x y dos constantes. Los términos semejantes tienen exactamente la misma parte literal, así que 7x y −3x son términos semejantes y 4 y 9 son términos semejantes. Agrúpalos para simplificar: 7x − 3x = 4x y 4 + 9 = 13, lo que da 4x + 13.",
          "Los términos con letras distintas no se pueden juntar. La expresión 3x + 2y cuenta tres de una cosa y dos de otra, así que se queda como está; escribir 5xy inventa un producto que nunca estuvo ahí. Del mismo modo, 3x y 2x² se mantienen separados porque x y x² son cantidades distintas. Sustituir números en el original y en la simplificación propuesta muestra el error de inmediato.",
        ],
        keyTerms: ["término", "términos semejantes", "simplificar", "constante"],
        question: "Simplifica 7x + 4 − 3x + 9.",
        choices: [
          c("4x + 13", true, "Agrupa los términos con x: 7x − 3x = 4x. Agrupa las constantes: 4 + 9 = 13."),
          c("4x + 9", false, "Esto resta los términos con x pero pierde la constante 4."),
          c("10x + 13", false, "Esto suma 7x + 3x en lugar de restar 3x. El signo pertenece al término, así que 7x − 3x = 4x."),
          c("13x", false, "Esto junta las constantes con los términos con x. Las constantes se mantienen separadas de las copias de x."),
        ],
        why: "Los términos con x se agrupan en 4x y las constantes se agrupan en 13, y se mantienen separados.",
        rule: "Solo se pueden agrupar los términos semejantes con la misma parte literal, y las constantes forman su propia familia.",
        formula: {
          notation:
            "7x + 4 − 3x + 9\n= (7x − 3x) + (4 + 9)\n= 4x + 13\n5x + 8 − 2x + 3 = 3x + 11",
          meaning:
            "Agrupa los términos con la misma parte literal y agrupa las constantes. Suma o resta sus coeficientes manteniendo la parte literal sin cambios.",
          example:
            "Para 5x + 8 − 2x + 3, los términos con x dan 5x − 2x = 3x y las constantes dan 8 + 3 = 11, así que el resultado es 3x + 11.",
        },
        quickGo: q("Simplifica 9a + 5 − 4a + 2.", [
          c("5a + 7", true, "9a − 4a = 5a, y 5 + 2 = 7, así que la expresión simplificada es 5a + 7."),
          c("5a + 5", false, "Esto agrupa los términos con a pero olvida sumar la constante 2."),
          c("13a + 7", false, "Esto suma 9a + 4a en lugar de restar 4a."),
          c("9a + 7", false, "Esto combina las constantes pero deja los términos con a sin agrupar."),
        ]),
      },
      {
        heading: "Desarrollar multiplica el paréntesis entero",
        paragraphs: [
          "Un paréntesis agrupa términos en una cantidad. En 3(x + 4), toda la cantidad x + 4 se multiplica por 3, así que los dos términos de dentro se multiplican por 3. Para desarrollar, escribe 3 × x + 3 × 4 = 3x + 12. El modelo de área muestra un rectángulo de 3 unidades de alto y ancho x + 4, formado por una celda de 3x y una celda de 12.",
          "La misma regla funciona con restas y factores negativos: 4(2x − 3) = 8x − 12, y −2(x + 5) = −2x − 10 porque el factor −2 multiplica los dos términos. Comprueba sustituyendo un valor en el paréntesis y en el desarrollo. Para 4(2x − 3) en x = 1, el paréntesis da 4 × (−1) = −4 y 8x − 12 da −4, así que coinciden.",
        ],
        keyTerms: ["desarrollar", "paréntesis", "factor"],
        question: "Desarrolla 3(x + 4).",
        choices: [
          c("3x + 12", true, "Multiplica los dos términos del paréntesis por 3: 3 × x = 3x y 3 × 4 = 12."),
          c("3x + 4", false, "Esto multiplica solo la x. El factor 3 también debe multiplicar el 4."),
          c("x + 12", false, "Esto multiplica 4 por 3 pero pierde el factor en la x."),
          c("3x + 7", false, "Esto suma 3 + 4 en lugar de multiplicar. El factor 3 multiplica todo el paréntesis."),
        ],
        why: "El factor 3 multiplica x y 4 por separado, lo que da 3x + 12.",
        rule: "Desarrollar un paréntesis multiplica cada término de dentro por el factor de fuera.",
        formula: {
          notation:
            "3(x + 4) = 3 × x + 3 × 4 = 3x + 12\n4(2x − 3) = 8x − 12\n−2(x + 5) = −2x − 10\n2(3x + 4) = 6x + 8",
          meaning:
            "Cada término de dentro del paréntesis se multiplica por el factor de fuera. Un factor negativo cambia el signo de cada término de dentro.",
          example:
            "Para 2(3x + 4), duplica los dos términos para obtener 6x + 8. En x = 1, el paréntesis da 2 × 7 = 14 y 6 + 8 = 14.",
        },
        quickGo: q("Desarrolla 5(2x − 3).", [
          c("10x − 15", true, "Multiplica 2x por 5 para obtener 10x y −3 por 5 para obtener −15."),
          c("10x − 3", false, "Esto multiplica solo 2x y deja −3 en su tamaño anterior."),
          c("2x − 15", false, "Esto multiplica −3 por 5 pero olvida multiplicar 2x por 5."),
          c("10x + 15", false, "El signo de −3 sigue siendo negativo al multiplicarlo por un 5 positivo, así que la constante es −15."),
        ]),
      },
      {
        heading: "La sustitución muestra que la expresión sigue significando lo mismo",
        paragraphs: [
          "Sustituir significa reemplazar cada copia de la letra por un número y después evaluar el resultado calculando su valor. La expresión original y su forma simplificada deben dar el mismo valor para cualquier número permitido. Para 7x + 4 − 3x + 9 en x = 2, el original da 14 + 4 − 6 + 9 = 21 y la simplificación 4x + 13 da 8 + 13 = 21.",
          "La sustitución también convierte una expresión de nuevo en la cantidad que describe. Un rectángulo de ancho x centímetros y largo 2x + 5 tiene perímetro 2x + 2(2x + 5) = 2x + 4x + 10 = 6x + 10. Cuando x = 8, el perímetro es 6 × 8 + 10 = 58 cm. Si aparece una discrepancia, la simplificación ha perdido un término o un signo.",
        ],
        keyTerms: ["sustituir", "evaluar", "perímetro"],
        question: "Comprueba 7x + 4 − 3x + 9 = 4x + 13 en x = 2. ¿Qué valor dan los dos lados?",
        choices: [
          c("21 en los dos", true, "El original es 14 + 4 − 6 + 9 = 21, y 4x + 13 es 8 + 13 = 21."),
          c("17 en los dos", false, "Diecisiete es el valor de 4x + 9 en x = 2, que pierde la constante 4."),
          c("21 y 17", false, "Una simplificación correcta da el mismo valor en las dos formas. Diecisiete viene de una simplificación equivocada."),
          c("8 y 21", false, "Ocho es solo 4x, no 4x + 13. La expresión simplificada da 21."),
        ],
        why: "Sustituir x = 2 en cada forma da el mismo valor, 21.",
        rule: "La sustitución reemplaza la letra por un número y comprueba que las expresiones original y simplificada dan el mismo valor.",
        formula: {
          notation:
            "7x + 4 − 3x + 9 en x = 2\n= 14 + 4 − 6 + 9 = 21\n4x + 13 = 4(2) + 13 = 21\n3(2x − 5) + 4x = 10x − 15; en x = 2 los dos dan 5",
          meaning:
            "Cada copia de x se reemplaza por el mismo número. Los valores coincidentes confirman que las dos expresiones son equivalentes.",
          example:
            "Para 3(2x − 5) + 4x, la simplificación es 10x − 15. En x = 2 el original da 3(−1) + 8 = 5 y la respuesta da 20 − 15 = 5.",
        },
        quickGo: q("Evalúa 4x − 3 cuando x = −2.", [
          c("−11", true, "4 × (−2) − 3 = −8 − 3 = −11."),
          c("−5", false, "Esto suma −2 y −3 sin multiplicar por 4. El primer término es 4 × (−2) = −8."),
          c("5", false, "Esto usa x = 2 en lugar de x = −2: 4 × 2 − 3 = 5."),
          c("11", false, "Revisa el signo: 4 × (−2) es −8, y restar 3 lo convierte en −11, no en positivo."),
        ]),
      },
    ],
    summary: [
      "¿Puedes explicar qué significan un coeficiente y una variable?",
      "¿Puedes agrupar términos semejantes y decir qué términos no se pueden juntar?",
      "¿Puedes desarrollar un paréntesis con un factor positivo o negativo?",
      "¿Puedes sustituir un valor para comprobar una expresión?",
    ],
  },

  "algebra-expand": {
    hook:
      "Un jardín mide x + 3 metros de largo y x + 2 metros de ancho. Las marcas lo dividen en cuatro rectángulos. ¿Qué cuatro áreas forman el área total?",
    why:
      "Desarrollar paréntesis se sigue del modelo de área: cada parte de un paréntesis multiplica a cada parte del otro. Factorizar invierte ese proceso y se convierte en la búsqueda de dos números con un producto y una suma fijos.",
    sections: [
      {
        heading: "Un paréntesis es una cantidad. Cada parte se multiplica.",
        paragraphs: [
          "Una expresión como 4(2x − 5) significa cuatro copias de todo el paréntesis. El paréntesis contiene dos términos, así que para desarrollarlo multiplicas cada parte por 4: 4 × 2x = 8x y 4 × −5 = −20, lo que da 8x − 20. Escribir 8x − 5 deja que el 4 llegue solo al primer término y cambia el valor.",
          "La propiedad distributiva es el nombre formal de esta regla, y el modelo de área es la razón por la que se cumple. El signo menos pertenece a su término: −5 se multiplica junto con su signo. Una sustitución comprueba el desarrollo: en x = 3, 4(2x − 5) = 4 × 1 = 4, y 8x − 20 = 24 − 20 = 4, mientras que 8x − 5 da 19.",
        ],
        keyTerms: ["propiedad distributiva", "desarrollar", "término"],
        question: "Desarrolla 4(2x − 5).",
        choices: [
          c("8x − 20", true, "Multiplica los dos términos por 4: 4 × 2x = 8x y 4 × (−5) = −20."),
          c("8x − 5", false, "El 4 multiplicó solo 2x. También debe multiplicar −5, lo que da −20 y el desarrollo 8x − 20."),
          c("8x + 20", false, "El signo de −5 sigue siendo negativo al multiplicarlo por 4. La constante es −20."),
          c("2x − 20", false, "El 4 debe multiplicar 2x y también −5. Cuatro copias de 2x dan 8x."),
        ],
        why: "Multiplica cada término de dentro por 4: 4 × 2x = 8x y 4 × (−5) = −20.",
        rule: "Un multiplicador fuera de un paréntesis multiplica cada término de dentro.",
        formula: {
          notation:
            "4(2x − 5) = 4(2x) + 4(−5) = 8x − 20\ncomprobación x = 3: 4(2×3 − 5) = 4 × 1 = 4\n8×3 − 20 = 4",
          meaning:
            "El multiplicador de fuera llega a cada término de dentro, incluido su signo. Una sustitución debe dar el mismo valor para la forma original y la desarrollada.",
          example:
            "En x = 3 el paréntesis es 4(6 − 5) = 4, y el desarrollo es 24 − 20 = 4. El desarrollo equivocado 8x − 5 da 19, así que la sustitución lo descubre.",
        },
        quickGo: q("Desarrolla 3(2x + 7).", [
          c("6x + 21", true, "Multiplica los dos términos por 3: 3 × 2x = 6x y 3 × 7 = 21."),
          c("6x + 7", false, "El 3 multiplicó solo 2x. También debe multiplicar 7, lo que da 21 y el desarrollo 6x + 21."),
          c("6x + 10", false, "3 × 7 = 21, no 10. El desarrollo es 6x + 21."),
          c("2x + 21", false, "El 3 debe multiplicar 2x y también 7. Tres copias de 2x dan 6x."),
        ]),
      },
      {
        heading: "Dos paréntesis forman cuatro productos. Dos son piezas cruzadas.",
        paragraphs: [
          "(x + 3)(x + 2) es el área de un rectángulo con cada lado dividido en dos partes. Los cuatro rectángulos pequeños tienen áreas x², 2x, 3x y 6: el primero viene de x × x, los dos siguientes son términos cruzados y el último es 3 × 2. Agrupar términos semejantes da 2x + 3x = 5x, así que el desarrollo es x² + 5x + 6. El coeficiente central 5 es la suma de 3 y 2, mientras que la constante 6 es su producto.",
          "Un signo pertenece al término que le sigue. Para (x − 3)(x + 2), los cuatro productos son x², +2x, −3x y −6. Los términos cruzados suman −x, lo que da x² − x − 6; el menos delante de 3 no desaparece cuando el término se encuentra con x.",
        ],
        keyTerms: ["términos cruzados", "coeficiente", "términos semejantes"],
        question: "Desarrolla (x + 3)(x + 2).",
        choices: [
          c("x² + 5x + 6", true, "Los cuatro productos son x², 2x, 3x y 6. Agrupar términos semejantes da x² + 5x + 6."),
          c("x² + 6", false, "Esto conserva solo x² y 3 × 2 y pierde los términos cruzados 2x y 3x. La parte que falta es 5x."),
          c("x² + 6x + 6", false, "Los términos cruzados son 2x y 3x, que suman 5x, no 6x."),
          c("x² + 5x + 5", false, "La constante es el producto 3 × 2 = 6, no 5. El coeficiente central es la suma, 5."),
        ],
        why: "Escribe los cuatro productos x², 2x, 3x y 6, y después agrupa 2x + 3x para obtener x² + 5x + 6.",
        rule: "Desarrollar dos paréntesis forma cuatro productos: el coeficiente central es la suma de los dos términos constantes, y el término constante es su producto.",
        formula: {
          notation:
            "(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6\n(x − 3)(x + 2) = x² + 2x − 3x − 6 = x² − x − 6\ncomprobación x = 10: (13)(12) = 156 = 100 + 50 + 6",
          meaning:
            "Cada término del primer paréntesis multiplica a cada término del segundo, lo que da cuatro productos. Después se agrupan los términos semejantes.",
          example:
            "En x = 10 los paréntesis dan 13 × 12 = 156, y x² + 5x + 6 da 100 + 50 + 6 = 156. Los dos términos cruzados aportan el 50 que falta.",
        },
        quickGo: q("Desarrolla (x + 6)(x − 2).", [
          c("x² + 4x − 12", true, "Los cuatro productos son x², −2x, 6x y −12. Los términos cruzados dan 4x, así que el desarrollo es x² + 4x − 12."),
          c("x² + 8x − 12", false, "Los términos cruzados son −2x y +6x, que suman +4x, no +8x."),
          c("x² + 4x + 12", false, "La constante es +6 × (−2) = −12, no +12."),
          c("x² − 4x − 12", false, "−2x + 6x = +4x, no −4x. El término central es positivo."),
        ]),
      },
      {
        heading: "Factorizar lee el mismo rectángulo desde su área",
        paragraphs: [
          "Para factorizar x² + 5x + 6, pregunta qué dos números formaron la constante y el coeficiente central. La constante 6 es su producto y el coeficiente central 5 es su suma. La pareja 2 y 3 cumple las dos condiciones, así que x² + 5x + 6 = (x + 2)(x + 3). El orden de los paréntesis no importa, pero se deben cumplir las dos condiciones.",
          "Una pareja que solo cumple una condición no es una factorización: 1 y 6 multiplican 6 pero suman 7, así que (x + 1)(x + 6) se desarrolla como x² + 7x + 6. Los signos reducen la búsqueda. Una constante positiva significa que los números comparten signo; una constante negativa significa signos opuestos, y el coeficiente central dice cuál es mayor en tamaño. Para x² − x − 6, el número negativo es mayor, así que la pareja es −3 y +2, lo que da (x − 3)(x + 2).",
        ],
        keyTerms: ["factorizar", "producto", "suma"],
        question: "Factoriza x² + 9x + 20.",
        choices: [
          c("(x + 4)(x + 5)", true, "4 × 5 = 20 y 4 + 5 = 9, así que los factores son (x + 4)(x + 5)."),
          c("(x + 2)(x + 10)", false, "2 × 10 = 20, pero 2 + 10 = 12, no 9. El coeficiente central está mal."),
          c("(x + 1)(x + 20)", false, "1 × 20 = 20, pero 1 + 20 = 21, no 9. Esto se desarrolla como x² + 21x + 20."),
          c("(x + 4)(x − 5)", false, "El producto de 4 y −5 es −20, no +20. Los dos signos deben ser positivos."),
        ],
        why: "Busca dos números con producto 20 y suma 9: 4 y 5. Así que los factores son (x + 4)(x + 5).",
        rule: "Para factorizar x² + bx + c, busca dos números que multiplicados den c y sumados den b.",
        formula: {
          notation:
            "x² + 9x + 20\nprueba 4 y 5: 4 × 5 = 20, 4 + 5 = 9\n= (x + 4)(x + 5)\ncomprobación: x² + 5x + 4x + 20 = x² + 9x + 20\nx² − x − 6: −3 × 2 = −6, −3 + 2 = −1 → (x − 3)(x + 2)",
          meaning:
            "La constante da el producto y el coeficiente central da la suma de los dos números de los paréntesis. Desarrollar el candidato comprueba las dos cosas a la vez.",
          example:
            "Para x² + 7x + 12, la pareja 3 y 4 multiplica 12 y suma 7, lo que da (x + 3)(x + 4). La pareja 2 y 6 falla la prueba de la suma porque 2 + 6 = 8.",
        },
        quickGo: q("Factoriza x² − 2x − 15.", [
          c("(x − 5)(x + 3)", true, "−5 × 3 = −15 y −5 + 3 = −2, así que coinciden el producto y la suma."),
          c("(x + 5)(x − 3)", false, "5 × (−3) = −15, pero 5 + (−3) = +2, no −2. Cambia los signos."),
          c("(x − 3)(x − 5)", false, "(−3) × (−5) = +15, no −15. La constante necesita signos opuestos."),
          c("(x − 15)(x + 1)", false, "−15 × 1 = −15, pero −15 + 1 = −14, no −2. Los números deben ser 5 y 3."),
        ]),
      },
      {
        heading: "Cuando las piezas cruzadas se cancelan, desaparece el término central",
        paragraphs: [
          "Para factorizar una diferencia de dos cuadrados como (x + 5)(x − 5), observa que los términos cruzados +5x y −5x se cancelan y queda x² − 25. Una cantidad al cuadrado se resta de otra cantidad al cuadrado. El patrón no es una excepción al desarrollo; es lo que ocurre cuando los dos paréntesis solo difieren en un signo.",
          "El patrón sigue funcionando cuando los términos al cuadrado llevan coeficientes: 9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4). La raíz cuadrada del primer término da la parte con x de cada paréntesis y la raíz cuadrada del segundo da el número. Escribir (3x + 4)(3x + 4) eleva el paréntesis al cuadrado y deja un término central, así que desarrollar de vuelta es la comprobación.",
        ],
        keyTerms: ["diferencia de dos cuadrados", "términos cruzados", "factorizar"],
        question: "Factoriza x² − 25.",
        choices: [
          c("(x + 5)(x − 5)", true, "Los términos cruzados +5x y −5x se cancelan y queda x² − 25."),
          c("(x − 5)(x − 5)", false, "Esto se desarrolla como x² − 10x + 25, dejando un término central y una constante positiva."),
          c("(x + 5)(x + 5)", false, "Esto se desarrolla como x² + 10x + 25, no x² − 25."),
          c("(x − 25)(x + 1)", false, "Esto se desarrolla como x² − 24x − 25. Las raíces cuadradas de x² y 25 son x y 5."),
        ],
        why: "Los factores deben tener signos opuestos para que los términos cruzados se cancelen: (x + 5)(x − 5) = x² − 25.",
        rule: "Una diferencia de dos cuadrados a² − b² se factoriza como (a + b)(a − b) porque los términos cruzados se cancelan.",
        formula: {
          notation:
            "(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25\n9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4)\ncomprobación: (3x + 4)(3x − 4) = 9x² − 12x + 12x − 16",
          meaning:
            "Los dos paréntesis son idénticos salvo por un signo, así que los términos cruzados son iguales y opuestos y se cancelan. Solo queda la diferencia de los cuadrados.",
          example:
            "Para factorizar 16x² − 25, toma las raíces cuadradas 4x y 5 y usa signos opuestos: (4x + 5)(4x − 5). Desarrollar confirma que los términos centrales se cancelan.",
        },
        quickGo: q("Factoriza 16x² − 25.", [
          c("(4x + 5)(4x − 5)", true, "16x² = (4x)² y 25 = 5², así que la diferencia de dos cuadrados es (4x + 5)(4x − 5)."),
          c("(4x − 5)(4x − 5)", false, "Esto se desarrolla como 16x² − 40x + 25, dejando un término central. Los signos deben ser opuestos."),
          c("(4x + 5)(4x + 5)", false, "Esto se desarrolla como 16x² + 40x + 25, no 16x² − 25."),
          c("(16x + 5)(x − 5)", false, "Esto se desarrolla como 16x² − 75x − 25. La raíz cuadrada de 16x² es 4x, no 16x."),
        ]),
      },
    ],
    summary: [
      "¿Puedes desarrollar un paréntesis multiplicando cada término?",
      "¿Puedes desarrollar dos paréntesis y agrupar los términos cruzados?",
      "¿Puedes factorizar x² + bx + c comprobando el producto y la suma?",
      "¿Puedes manejar bien los signos al desarrollar y factorizar?",
      "¿Puedes reconocer y factorizar una diferencia de dos cuadrados y comprobarlo desarrollando?",
    ],
  },
};
