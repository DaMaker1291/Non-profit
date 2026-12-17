import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SPANISH_TAUGHT_09: Record<string, TaughtLesson> = {
  surds: {
    hook:
      "Un cuadrado tiene área 2 metros cuadrados. Su lado mide √2 metros. ¿Por qué es mejor √2 que 1.414 en medio de un cálculo?",
    why:
      "Los radicales conservan valores exactos cuando un cálculo deshace un cuadrado. Puedes simplificarlos, sumarlos, multiplicarlos y racionalizarlos usando la regla del producto y la diferencia de dos cuadrados, y redondear solo una vez al final.",
    sections: [
      {
        heading: "Una raíz exacta es un número, no un decimal",
        paragraphs: [
          "La raíz cuadrada de un número es el valor que da ese número al elevarlo al cuadrado: √9 = 3 porque 3² = 9. La raíz cuadrada de 2 es el número positivo que al cuadrado da 2; ninguna fracción al cuadrado da exactamente 2, así que √2 es irracional y su decimal nunca termina ni se repite. Una raíz dejada en forma de signo de raíz se llama radical, y conserva el valor exacto, mientras que 1.414 es solo una aproximación a cuatro cifras.",
          "Un lado de √2 metros da un área de exactamente 2 metros cuadrados, pero redondear a 1.414 da 1.999396 y un error que crece cuando se multiplican longitudes. Un radical se puede simplificar sin aproximarlo: 72 = 36 × 2 y √36 = 6, así que √72 = 6√2. El valor no ha cambiado, solo la forma de escribirlo.",
        ],
        keyTerms: ["radical", "irracional", "raíz cuadrada"],
        question: "¿Qué afirmación sobre √2 es verdadera?",
        choices: [
          c("Es irracional, así que ninguna fracción es igual a él exactamente.", true, "Ninguna fracción al cuadrado da 2, así que √2 es irracional y su decimal nunca termina ni se repite."),
          c("Es exactamente 1.414.", false, "1.414 es una aproximación redondeada. Elevar 1.414 al cuadrado da 1.999396, no exactamente 2."),
          c("Es racional porque su decimal se repite.", false, "El decimal de √2 nunca se repite ni termina, así que √2 es irracional."),
          c("No es un número.", false, "√2 es el número positivo cuyo cuadrado es 2, aproximadamente 1.414. Es un número real, solo que no es una fracción."),
        ],
        why: "Ninguna fracción al cuadrado da exactamente 2, así que √2 es irracional y su decimal nunca termina ni se repite; 1.414 es solo una aproximación.",
        rule: "Un radical es una raíz exacta dejada en forma de raíz, como √2; su decimal es solo una aproximación porque nunca termina ni se repite.",
        formula: {
          notation:
            "lado √2 m: área = (√2)² = 2 m²\nlado 1.414 m: área = 1.414² = 1.999396 m²\n√72 = √(36 × 2) = 6√2",
          meaning:
            "Un radical nombra el número exacto, mientras que un decimal lo redondea. Simplificar una raíz cambia la forma pero no el valor.",
          example:
            "Redondear √2 a 1.414 hace que el área del cuadrado sea un poco demasiado pequeña. Mantener 6√2 en lugar de √72 conserva el valor exacto usando una raíz más pequeña.",
        },
        quickGo: q("¿Cuál de estos es un radical?", [
          c("√7", true, "7 no tiene factor cuadrado y ninguna fracción al cuadrado da 7, así que √7 es irracional y se queda como radical."),
          c("√9", false, "√9 = 3 exactamente, así que es un número entero, no un radical."),
          c("√16", false, "√16 = 4 exactamente, así que es un número entero, no un radical."),
          c("√25", false, "√25 = 5 exactamente, así que es un número entero, no un radical."),
        ]),
      },
      {
        heading: "La regla del producto saca un factor cuadrado",
        paragraphs: [
          "La regla del producto dice que √(a × b) = √a × √b para a y b cero o más. Es verdadera porque elevar al cuadrado el lado derecho da √a × √b × √a × √b = a × b, y los dos lados son no negativos. Un cuadrado perfecto es un número entero multiplicado por sí mismo, y el mayor factor cuadrado da la forma más simple: √72 = √36 × √2 = 6√2. Usar 9 × 8 da 3√8, que es correcto pero está sin terminar porque 8 todavía contiene el cuadrado 4.",
          "La regla también funciona al revés para multiplicar: √3 × √12 = √36 = 6, y √5 × √5 = 5. Un número delante se llama coeficiente y multiplica por su cuenta: 2√3 × 4√5 = 8√15, con los coeficientes multiplicados entre sí y los números de dentro de las raíces multiplicados entre sí.",
        ],
        keyTerms: ["regla del producto", "cuadrado perfecto", "factor"],
        question: "Simplifica √72.",
        choices: [
          c("6√2", true, "El mayor factor cuadrado de 72 es 36: √72 = √36 × √2 = 6√2."),
          c("3√8", false, "Esto es correcto pero no está totalmente simplificado, porque 8 todavía contiene el cuadrado 4. Se convierte en 6√2."),
          c("36√2", false, "√36 es 6, no 36. La simplificación correcta es 6√2."),
          c("8√3", false, "72 no es 64 × 3, así que 8√3 no es equivalente. Usa 36 × 2 para obtener 6√2."),
        ],
        why: "Escribe 72 como 36 × 2, toma la raíz de cada factor y obtén 6√2.",
        rule: "√(a × b) = √a × √b para a y b no negativos, así que simplifica una raíz sacando el mayor factor cuadrado.",
        formula: {
          notation:
            "√(a × b) = √a × √b   (a, b ≥ 0)\n√72 = √36 × √2 = 6√2\n√3 × √12 = √36 = 6\n2√3 × 4√5 = 8√15",
          meaning:
            "Un factor cuadrado puede salir de la raíz como su raíz entera. Los coeficientes se multiplican aparte de los números de dentro de las raíces.",
          example:
            "El factor 36 es un cuadrado perfecto con raíz 6, lo que deja 2 bajo la raíz. La comprobación es que 2 no tiene ningún factor cuadrado mayor que 1.",
        },
        quickGo: q("Simplifica √50.", [
          c("5√2", true, "El mayor factor cuadrado de 50 es 25: √50 = √25 × √2 = 5√2."),
          c("2√5", false, "Esto cambia la raíz y el coeficiente. √50 = √25 × √2 = 5√2, y 2√5 es solo aproximadamente 4.47."),
          c("25√2", false, "√25 es 5, no 25. La simplificación correcta es 5√2."),
          c("10√2", false, "10√2 tiene cuadrado 200, no 50. Usa √25 × √2 = 5√2."),
        ]),
      },
      {
        heading: "Solo se pueden sumar radicales semejantes",
        paragraphs: [
          "La suma funciona como agrupar términos semejantes: 3√2 + 4√2 = 7√2 porque hay siete copias de √2. Pero √2 + √3 no es √5: en decimales √2 + √3 ≈ 3.146, mientras que √5 ≈ 2.236. Los radicales con el mismo número bajo la raíz después de simplificar se llaman radicales semejantes.",
          "Simplifica cada raíz primero porque los radicales compartidos pueden estar escondidos: √18 = 3√2 y √8 = 2√2, así que √18 + √8 = 5√2. Si las partes bajo las raíces coinciden, agrupa los coeficientes; si no coinciden, deja la suma exacta tal como está.",
        ],
        keyTerms: ["radicales semejantes", "coeficiente", "simplificar"],
        question: "Simplifica √18 + √8.",
        choices: [
          c("5√2", true, "√18 = 3√2 y √8 = 2√2, así que la suma es 5√2."),
          c("√26", false, "No se pueden sumar los números de dentro de las raíces. Simplifica primero: 3√2 + 2√2 = 5√2."),
          c("5√10", false, "Esto multiplica los números de dentro de las raíces en lugar de dejar √2. La suma es 5√2."),
          c("6√2", false, "Simplifica cada raíz primero: √18 = 3√2 y √8 = 2√2. Después 3 + 2 = 5, lo que da 5√2."),
        ],
        why: "Simplifica a 3√2 + 2√2 y después agrupa los coeficientes para obtener 5√2.",
        rule: "Suma o resta radicales solo cuando son radicales semejantes: simplifica cada raíz primero y después agrupa los coeficientes de las raíces que coinciden.",
        formula: {
          notation:
            "3√2 + 4√2 = 7√2\n√2 + √3 se queda como √2 + √3\n√18 + √8 = √(9×2) + √(4×2) = 3√2 + 2√2 = 5√2\ncomprobación: √18 ≈ 4.243, √8 ≈ 2.828, suma ≈ 7.071 = 5√2",
          meaning:
            "Los radicales se comportan como términos algebraicos: las raíces que coinciden son términos semejantes cuyos coeficientes se suman. Las raíces distintas no se pueden combinar en una sola raíz.",
          example:
            "Como √18 ≈ 4.243 y √8 ≈ 2.828, la suma es aproximadamente 7.071, que coincide con 5√2. La comprobación decimal confirma la forma simplificada.",
        },
        quickGo: q("Simplifica √75 + √12.", [
          c("7√3", true, "√75 = 5√3 y √12 = 2√3, así que la suma es 7√3."),
          c("√87", false, "No se pueden sumar los números de dentro de las raíces. Simplifica a 5√3 + 2√3 = 7√3."),
          c("7√15", false, "Esto combina mal los números de dentro de las raíces. Los dos se simplifican a múltiplos de √3, lo que da 7√3."),
          c("5√3", false, "Esto conserva solo √75. √12 se simplifica a 2√3, así que 5√3 + 2√3 = 7√3."),
        ]),
      },
      {
        heading: "Racionalizar conserva el valor",
        paragraphs: [
          "Una raíz en la parte de abajo de una fracción está permitida, pero esas fracciones son incómodas de comparar o sumar. Racionalizar un denominador es reescribirlo con un número entero abajo multiplicando arriba y abajo por lo mismo, lo que es multiplicar por 1. Para 6/√3, multiplica los dos por √3 para obtener 6√3/3 = 2√3.",
          "Un denominador de dos términos como 3 + √2 necesita su conjugado, los mismos dos términos con el signo central cambiado: 3 − √2. Su producto es 9 − 2 = 7 porque los términos cruzados se cancelan por la diferencia de dos cuadrados, (a + b)(a − b) = a² − b². Multiplicar arriba y abajo da 1/(3 + √2) = (3 − √2)/7; comprueba que el valor decimal no cambia.",
        ],
        keyTerms: ["racionalizar", "denominador", "conjugado"],
        question: "Racionaliza el denominador de 1/(3 + √2).",
        choices: [
          c("(3 − √2)/7", true, "Multiplica arriba y abajo por 3 − √2. La parte de abajo queda 9 − 2 = 7, lo que deja (3 − √2)/7."),
          c("(3 + √2)/7", false, "El numerador debe usar el conjugado 3 − √2, no 3 + √2. La respuesta es (3 − √2)/7."),
          c("(3 − √2)/9", false, "La parte de abajo es (3 + √2)(3 − √2) = 9 − 2 = 7, no 9. La respuesta es (3 − √2)/7."),
          c("1/(3 − √2)", false, "Esto cambia el valor sin multiplicar arriba y abajo por el mismo conjugado. Racionalizar da (3 − √2)/7."),
        ],
        why: "Multiplica arriba y abajo por 3 − √2 para que la parte de abajo quede 9 − 2 = 7.",
        rule: "Para racionalizar un denominador de dos términos, multiplica el numerador y el denominador por el conjugado, que cambia el signo entre los términos.",
        formula: {
          notation:
            "6/√3 × √3/√3 = 6√3/3 = 2√3\n1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7\n(5 − √3)(5 + √3) = 25 − 3 = 22",
          meaning:
            "Multiplicar por una fracción igual a 1 cambia la forma sin cambiar el valor. El conjugado elimina la raíz de un denominador de dos términos.",
          example:
            "El denominador (3 + √2)(3 − √2) es una diferencia de dos cuadrados, así que los términos con radical se cancelan y solo queda 9 − 2 = 7. El valor decimal antes y después es aproximadamente 0.2265.",
        },
        quickGo: q("Racionaliza 8/√2.", [
          c("4√2", true, "Multiplica arriba y abajo por √2: 8√2/2 = 4√2."),
          c("8√2", false, "El denominador queda 2, así que 8√2 debe dividirse entre 2 para dar 4√2."),
          c("4", false, "El numerador todavía contiene √2. La respuesta correcta es 4√2, no 4."),
          c("2√2", false, "8 ÷ 2 = 4, así que la respuesta es 4√2, no 2√2."),
        ]),
      },
    ],
    summary: [
      "¿Puedes explicar qué es un radical y por qué una raíz exacta puede ser mejor que una aproximación decimal?",
      "¿Puedes simplificar una raíz cuadrada sacando el mayor factor cuadrado?",
      "¿Puedes sumar o multiplicar radicales correctamente y agrupar radicales semejantes?",
      "¿Puedes racionalizar un denominador de un término multiplicando por el radical?",
      "¿Puedes racionalizar un denominador de dos términos usando su conjugado y comprobar el valor?",
    ],
  },

  "completing-square": {
    hook:
      "Un patio cuadrado mide x metros por x metros. Dos tiras, cada una de 3 metros de ancho, recorren dos lados. La nueva forma es casi un cuadrado, pero falta una esquina cuadrada. El área hasta ahora es x² + 6x. ¿Qué esquina cuadrada completaría la forma en un cuadrado entero?",
    why:
      "Completar el cuadrado se suele dar como una lista de pasos sin motivo. La imagen del patio muestra por qué: la mitad del coeficiente de x es el ancho de la tira y su cuadrado es la esquina que falta. Sumar y restar esa esquina mantiene el valor sin cambios. Una vez claro el cuadrado completado, el punto de giro y las soluciones salen directamente.",
    sections: [
      {
        heading: "Un cuadrado y dos tiras iguales dejan una esquina vacía",
        paragraphs: [
          "x² + 6x no es un cuadrado perfecto, porque no es un paréntesis multiplicado por sí mismo. El x² es un cuadrado de lado x. El 6x son dos tiras iguales, cada una de 3x, a lo largo de dos lados. Dividir 6 en 3 + 3 da el ancho de la tira como la mitad del coeficiente de x. La forma es un cuadrado más dos tiras, con una esquina cuadrada que falta.",
          "La esquina que falta mide 3 metros por 3 metros, con área 9. Sumarla da x² + 6x + 9, que es (x + 3)². Desarrollar el paréntesis da x² + 3x + 3x + 9, las mismas cuatro piezas. Encontrar esa esquina que falta es lo que significa completar el cuadrado. El coeficiente 6 se dividió por la mitad porque dos tiras iguales lo forman, y elevar 3 al cuadrado da la esquina que falta.",
        ],
        keyTerms: ["cuadrado perfecto", "completar el cuadrado", "coeficiente"],
        question: "¿Qué número completa el cuadrado para x² + 6x?",
        choices: [
          c("9", true, "La mitad de 6 es 3, y 3² = 9. Sumar 9 da (x + 3)²."),
          c("6", false, "Seis es el coeficiente de x. La esquina que falta es el cuadrado de la mitad de ese coeficiente, 3² = 9."),
          c("3", false, "Tres es el ancho de la tira, la mitad de 6. La esquina que falta tiene área 3 × 3 = 9."),
          c("36", false, "Esto eleva al cuadrado todo el coeficiente 6. Divídelo por la mitad primero y después eleva al cuadrado: 3² = 9."),
        ],
        why: "La esquina que falta tiene de lado la mitad del coeficiente de x, así que su área es 3² = 9.",
        rule: "Para completar el cuadrado de x² + bx, suma el cuadrado de la mitad de b.",
        formula: {
          notation:
            "x² + 6x\nmitad de 6 = 3\n(x + 3)² = x² + 6x + 9\nesquina que falta = 3² = 9\nx² + 10x + 25 = (x + 5)²",
          meaning:
            "Las dos tiras iguales tienen cada una un ancho igual a la mitad del coeficiente de x. La esquina es un cuadrado de ese ancho mitad.",
          example:
            "x² + 10x necesita la mitad de 10, que es 5, y después 5² = 25, lo que da (x + 5)². x² − 8x necesita (−4)² = 16, lo que da (x − 4)².",
        },
        quickGo: q("¿Qué número completa el cuadrado para x² + 14x?", [
          c("49", true, "La mitad de 14 es 7, y 7² = 49, lo que da (x + 7)²."),
          c("14", false, "Catorce es el coeficiente de x. Necesitas el cuadrado de su mitad."),
          c("7", false, "Siete es el ancho de la tira. La esquina que falta tiene área 7² = 49."),
          c("196", false, "Esto eleva al cuadrado todo el coeficiente 14. Divídelo por la mitad primero y después eleva al cuadrado: 7² = 49."),
        ]),
      },
      {
        heading: "Suma la esquina y luego réstala",
        paragraphs: [
          "Cuando ya hay una constante, suma el cuadrado que completa y réstalo en la misma expresión para que el valor no cambie. Para x² + 6x + 5, reescribe como (x² + 6x + 9) − 9 + 5. La constante es el número sin x, aquí 5. El 9 sumado y el 9 restado se cancelan, dejando el valor sin cambios para cualquier x.",
          "El cuadrado completado es (x + 3)² − 4, porque −9 + 5 = −4. El signo de la mitad sigue el signo del término con x: x² − 6x usa (x − 3)² y resta 9. Puedes desarrollar de vuelta para comprobar: (x + 3)² − 4 = x² + 6x + 9 − 4 = x² + 6x + 5. Desarrolla siempre para comprobar los signos.",
        ],
        keyTerms: ["cuadrado completado", "constante", "desarrollar"],
        question: "Escribe x² + 6x + 5 en forma de cuadrado completado.",
        choices: [
          c("(x + 3)² − 4", true, "Suma y resta 9: (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4."),
          c("(x + 3)² − 9", false, "Esto resta el 9 pero deja fuera el +5 original. Combina también −9 + 5 = −4."),
          c("(x + 3)² + 5", false, "Esto conserva el +5 sin restar el 9 sumado. El valor sería demasiado grande."),
          c("(x + 6)² − 31", false, "El paréntesis usa todo el coeficiente 6 en lugar de su mitad. La mitad de 6 es 3."),
        ],
        why: "Suma 9 dentro del cuadrado y resta 9 fuera, y después combina −9 + 5 = −4.",
        rule: "Completa el cuadrado sumando y restando la esquina, y después combina las constantes restantes.",
        formula: {
          notation:
            "x² + 6x + 5\n= (x² + 6x + 9) − 9 + 5\n= (x + 3)² − 4\nx² − 8x + 11 = (x − 4)² − 16 + 11 = (x − 4)² − 5",
          meaning:
            "Sumar y restar el mismo cuadrado mantiene la expresión igual al original. El signo de dentro del paréntesis coincide con el signo del término con x.",
          example:
            "Para x² − 8x + 11, la mitad de −8 es −4, cuyo cuadrado es 16. La forma es (x − 4)² − 16 + 11 = (x − 4)² − 5.",
        },
        quickGo: q("Escribe x² + 10x + 7 en forma de cuadrado completado.", [
          c("(x + 5)² − 18", true, "La mitad de 10 es 5 y 5² = 25. Después 7 − 25 = −18, lo que da (x + 5)² − 18."),
          c("(x + 5)² − 25", false, "Esto resta 25 pero pierde el +7 original. Combina 7 − 25 = −18."),
          c("(x + 5)² + 7", false, "Esto conserva +7 y olvida restar el 25 que completó el cuadrado."),
          c("(x + 5)² − 7", false, "La constante exterior es 7 − 25 = −18, no −7."),
        ]),
      },
      {
        heading: "El cuadrado completado muestra el punto de giro",
        paragraphs: [
          "Un cuadrado nunca es negativo. Para y = (x + 3)² − 4, el valor más pequeño de (x + 3)² es cero, alcanzado en x = −3. Así que toda la expresión tiene un mínimo de −4 en esa x, lo que da el punto de giro o vértice (−3, −4). La recta vertical que pasa por el vértice es el eje de simetría, aquí x = −3, y la curva se refleja a cada lado.",
          "Si el cuadrado se resta, el punto de giro es un máximo. Para y = 5 − (x − 2)², el cuadrado es al menos cero y se quita, así que el valor más grande es 5 cuando x = 2. El signo delante del paréntesis decide mínimo o máximo, y el signo de dentro del paréntesis da la coordenada x del vértice, con su signo invertido.",
        ],
        keyTerms: ["punto de giro", "vértice", "mínimo", "máximo", "eje de simetría"],
        question: "¿Cuál es el valor mínimo de y = (x + 3)² − 4?",
        choices: [
          c("−4", true, "El cuadrado es más pequeño en x = −3, donde vale cero, así que y alcanza su mínimo de −4."),
          c("3", false, "Tres está relacionado con la coordenada x, no con el valor mínimo. La coordenada x es −3 e y es −4."),
          c("−3", false, "−3 es la coordenada x donde ocurre el mínimo, no el valor mínimo en sí."),
          c("4", false, "La constante es −4, así que el mínimo es −4, no 4."),
        ],
        why: "El paréntesis es cero en x = −3, así que el valor más pequeño de y es −4.",
        rule: "Un cuadrado completado (x + p)² + q tiene vértice (−p, q), que es un mínimo cuando el cuadrado se suma y un máximo cuando se resta.",
        formula: {
          notation:
            "y = (x + 3)² − 4\n(x + 3)² ≥ 0\nmínimo −4 en x = −3 → vértice (−3, −4)\neje de simetría: x = −3\ny = 5 − (x − 2)² tiene máximo 5 en x = 2",
          meaning:
            "El paréntesis puede ser cero pero nunca negativo. La constante después del paréntesis fija el valor mínimo o máximo.",
          example:
            "Para y = (x − 4)² − 5, el paréntesis es cero en x = 4, así que el mínimo es −5 en el vértice (4, −5).",
        },
        quickGo: q("¿Cuál es el valor máximo de y = 7 − (x − 1)²?", [
          c("7", true, "El cuadrado es cero en x = 1, y restar cero deja el valor más grande posible, 7."),
          c("1", false, "Uno es la coordenada x donde ocurre el máximo, no el valor máximo."),
          c("−1", false, "Restar el cuadrado nunca puede hacer que y supere 7. El máximo es 7."),
          c("6", false, "Seis es el valor en x = 0, no el máximo. El cuadrado es cero en x = 1, lo que da 7."),
        ]),
      },
      {
        heading: "El mismo movimiento resuelve ecuaciones",
        paragraphs: [
          "Completar el cuadrado también resuelve ecuaciones que no se factorizan. Para x² + 4x + 1 = 0, escribe el lado izquierdo como (x + 2)² − 3 = 0, así que (x + 2)² = 3. Todo número positivo tiene dos raíces cuadradas, una positiva y una negativa, así que x + 2 = √3 o x + 2 = −√3. Eso da x = −2 + √3 o x = −2 − √3. Tomar solo la raíz positiva pierde una solución.",
          "La fórmula general es este mismo proceso hecho una vez con letras a, b y c. Incluye ± porque una ecuación con cuadrado tiene dos raíces. La parte bajo la raíz cuadrada es el discriminante, que decide si hay dos raíces, una repetida o ninguna real. Una raíz escrita con un radical es una respuesta exacta y se puede dejar en esa forma.",
        ],
        keyTerms: ["raíz cuadrada", "fórmula general", "raíz"],
        question: "Resuelve x² + 4x + 1 = 0 completando el cuadrado.",
        choices: [
          c("x = −2 ± √3", true, "Completar el cuadrado da (x + 2)² = 3, así que x + 2 = ±√3 y x = −2 ± √3."),
          c("x = −2 ± 3", false, "El cuadrado es igual a 3, así que toma la raíz cuadrada de 3, no 3."),
          c("x = 2 ± √3", false, "La coordenada x tiene el signo opuesto al del paréntesis: x + 2 = ±√3 da x = −2 ± √3."),
          c("x = −4 ± √3", false, "La mitad de 4 es 2, así que el paréntesis es (x + 2)², no (x + 4)²."),
        ],
        why: "Completa el cuadrado, aísla el cuadrado y después toma las raíces cuadradas positiva y negativa.",
        rule: "Para resolver completando el cuadrado, aísla un cuadrado, toma las dos raíces cuadradas y simplifica cada raíz.",
        formula: {
          notation:
            "x² + 4x + 1 = 0\n(x + 2)² − 3 = 0\n(x + 2)² = 3\nx + 2 = ±√3\nx = −2 ± √3",
          meaning:
            "Mover la constante aísla el cuadrado perfecto. Tomar las dos raíces cuadradas da dos soluciones, como registra el signo ±.",
          example:
            "Para x² + 6x + 2 = 0, completar el cuadrado da (x + 3)² = 7, así que x = −3 + √7 o x = −3 − √7.",
        },
        quickGo: q("Resuelve x² + 2x − 4 = 0 completando el cuadrado.", [
          c("x = −1 ± √5", true, "La mitad de 2 es 1, así que (x + 1)² − 1 − 4 = 0 da (x + 1)² = 5 y x = −1 ± √5."),
          c("x = 1 ± √5", false, "El paréntesis x + 1 = 0 da x = −1, así que el signo delante de 1 es negativo."),
          c("x = −1 ± 5", false, "El cuadrado es igual a 5, así que toma la raíz cuadrada de 5, no 5."),
          c("x = −2 ± √5", false, "La mitad de 2 es 1, así que el paréntesis es (x + 1)², no (x + 2)²."),
        ]),
      },
    ],
    summary: [
      "¿Puedes explicar por qué completar el cuadrado usa la mitad del coeficiente de x?",
      "¿Puedes escribir una ecuación de segundo grado en forma de cuadrado completado sumando y restando la esquina?",
      "¿Puedes leer el punto de giro y el eje de simetría del cuadrado completado?",
      "¿Puedes resolver una ecuación completando el cuadrado y tomando las dos raíces?",
    ],
  },
};
