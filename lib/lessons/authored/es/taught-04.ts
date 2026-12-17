import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SPANISH_TAUGHT_04: Record<string, TaughtLesson> = {
  decimals: {
    hook:
      "Los tiempos de dos corredores aparecen como 10.9 segundos y 10.45 segundos. ¿Qué tiempo es más rápido? El que tiene más cifras no es automáticamente el número mayor o menor.",
    why:
      "Un decimal es la misma fila de columnas que ya usas, llevada más allá de las unidades. La coma decimal marca dónde termina la columna de las unidades. Cuando ves eso, comparar decimales es comparar columnas, multiplicarlos es contar cifras decimales, y los decimales periódicos se pueden convertir de nuevo en fracciones.",
    sections: [
      {
        heading: "El punto marca dónde terminan las unidades",
        paragraphs: [
          "A la izquierda de la coma decimal las columnas cuentan unidades, decenas y centenas. A la derecha cuentan décimas, centésimas y milésimas. Cada columna vale una décima parte de la columna que tiene a su izquierda. La coma decimal simplemente separa la columna de las unidades de la columna de las décimas.",
          "Por eso 0.27 son dos décimas y siete centésimas, que es 27/100. Un decimal es una fila de columnas, no dos números unidos por un punto. Para comparar decimales, da a los dos el mismo número de cifras decimales y compara desde la izquierda. Para 0.1 y 0.09, escribe 0.10 y 0.09: la columna de las décimas marca 1 frente a 0, así que 0.1 es mayor.",
        ],
        keyTerms: ["coma decimal", "décimas", "centésimas", "cifras decimales"],
        question: "¿Qué significa el 7 en 0.27?",
        choices: [
          c("7 centésimas", true, "El 7 está en la segunda columna después de la coma decimal, que cuenta centésimas."),
          c("7 décimas", false, "La columna de las décimas es el primer lugar después de la coma y contiene el 2."),
          c("7 unidades", false, "La columna de las unidades está a la izquierda de la coma decimal y contiene el 0."),
          c("7 decenas", false, "La columna de las decenas está dos lugares a la izquierda de la coma. Ninguna cifra ocupa ese lugar."),
        ],
        why: "El lugar de la cifra después de la coma decimal da su valor: primero décimas, después centésimas.",
        rule: "Las columnas a la derecha de la coma decimal cuentan décimas, centésimas y así sucesivamente, cada una una décima parte de la columna anterior.",
        formula: {
          notation:
            "0.27 = 2 décimas + 7 centésimas = 27/100\n0.3 = 3/10 = 0.30\n0.1 = 0.10 > 0.09\n0.05 = 5/100",
          meaning:
            "La columna de la última cifra fija el denominador. Dar a los dos números el mismo número de cifras decimales alinea sus columnas para comparar.",
          example:
            "Al comparar 0.1 con 0.09 como 0.10 y 0.09, la columna de las décimas tiene 1 frente a 0, así que 0.1 es mayor.",
        },
        quickGo: q("¿Qué es mayor, 0.4 o 0.38?", [
          c("0.4", true, "Escribe 0.4 como 0.40. La columna de las décimas tiene 4 frente a 3, así que 0.4 es mayor."),
          c("0.38", false, "Treinta y ocho parece mayor que cuatro, pero las cifras están en columnas distintas. La columna de las décimas decide."),
          c("Son iguales", false, "0.4 = 0.40, que es dos centésimas mayor que 0.38."),
          c("Ninguno se puede comparar", false, "Alinea las cifras decimales y después compara desde la izquierda."),
        ]),
      },
      {
        heading: "Un cero al final no altera el valor",
        paragraphs: [
          "Un cero al final de un decimal cuenta cero de una columna y no cambia nada. Así que 2.7, 2.70 y 2.700 son el mismo número. Los ceros extra son útiles cuando necesitas que dos números muestren el mismo número de cifras decimales, como antes de sumar o restar.",
          "Un cero justo después de la coma decimal es distinto. Es un marcador de posición que mantiene abierta una columna. En 0.05 el cero llena la columna de las décimas y el 5 cuenta centésimas, así que 0.05 son cinco centésimas. En 0.5 el 5 cuenta décimas, que es diez veces mayor.",
        ],
        keyTerms: ["cero al final", "marcador de posición", "cifras decimales"],
        question: "¿Qué número tiene el mismo valor que 2.7?",
        choices: [
          c("2.70", true, "El cero extra está en la columna de las centésimas y cuenta cero centésimas, así que el valor no cambia."),
          c("2.07", false, "Aquí el cero está en la columna de las décimas. Es un marcador de posición, así que el 7 cuenta centésimas y el valor es mucho menor."),
          c("27.0", false, "Esto mueve la coma decimal un lugar a la derecha y hace que el número sea diez veces mayor."),
          c("0.27", false, "Esto son veintisiete centésimas, mucho menor que 2.7."),
        ],
        why: "Un cero al final de un decimal no añade valor; un cero justo después de la coma mantiene abierta una columna vacía.",
        rule: "Un cero al final de un decimal no cambia su valor, mientras que un cero justo después de la coma decimal mantiene abierta una columna.",
        formula: {
          notation: "2.7 = 2.70 = 2.700\n0.05 = 5/100\n0.5 = 5/10 = 10 × 0.05\n4.2 = 4.20",
          meaning:
            "Los ceros al final muestran lugares vacíos y se pueden añadir o quitar libremente. Un cero interior no se puede quitar porque fija el valor de la cifra siguiente.",
          example:
            "Escribir 4.2 como 4.20 alinea la columna de las centésimas antes de restar 1.65, así las columnas coinciden.",
        },
        quickGo: q("¿Qué es mayor, 0.08 o 0.8?", [
          c("0.8", true, "Escríbelos como 0.80 y 0.08. La columna de las décimas tiene 8 frente a 0, así que 0.8 es mayor."),
          c("0.08", false, "Ocho centésimas es menor que ocho décimas. El cero extra no hace mayor a 0.08."),
          c("Son iguales", false, "0.8 = 0.80 = 80/100, mientras que 0.08 = 8/100. Difieren en un factor de diez."),
          c("Ninguno se puede comparar", false, "Da a los dos dos cifras decimales y después compara primero la columna de las décimas."),
        ]),
      },
      {
        heading: "Multiplica las cifras y después cuenta las columnas",
        paragraphs: [
          "Para multiplicar dos decimales, primero multiplica las cifras como si las comas no estuvieran. Después cuenta el número total de cifras decimales de los dos factores. El producto tiene ese número de cifras decimales. Una décima por una décima da una centésima, así que dos décimas por tres décimas son seis centésimas, 0.06.",
          "Comprueba el tamaño del producto además de las cifras. Multiplicar por un número menor que 1 toma una parte de la cantidad, así que el producto es menor que el otro factor. Multiplicar por un número mayor que 1 lo hace mayor. Esta comprobación de tamaño detecta una coma decimal colocada en la columna equivocada.",
        ],
        keyTerms: ["cifras decimales", "producto", "factor"],
        question: "¿Cuánto es 0.3 × 0.2?",
        choices: [
          c("0.06", true, "3 × 2 = 6. Los dos factores tienen una cifra decimal, así que la respuesta tiene dos: 0.06."),
          c("0.6", false, "Esto tiene solo una cifra decimal. Décimas por décimas da centésimas, así que hacen falta dos lugares."),
          c("6", false, "Esto ignora por completo las cifras decimales. Los dos factores son menores que uno, así que el producto es menor que uno."),
          c("0.006", false, "Esto tiene tres cifras decimales. En los factores solo hay dos cifras decimales en total."),
        ],
        why: "Multiplica las cifras y después suma las cifras decimales de los dos factores.",
        rule: "Para multiplicar decimales, multiplica las cifras y coloca la coma decimal de modo que el producto tenga el número total de cifras decimales de los dos factores.",
        formula: {
          notation:
            "0.4 × 0.3:\n4 × 3 = 12\n1 + 1 = 2 cifras decimales\n0.4 × 0.3 = 0.12\n0.5 × 0.6 = 0.30 = 0.3",
          meaning:
            "Las cifras se multiplican como números enteros. Las cifras decimales de los factores se suman para dar las cifras decimales del producto.",
          example:
            "Cero coma cuatro por cero coma tres es 0.12. Es menor que 0.4, como debe ser al tomar tres décimas de una cantidad.",
        },
        quickGo: q("¿Cuánto es 0.2 × 0.4?", [
          c("0.08", true, "2 × 4 = 8, y hay dos cifras decimales en total, así que la respuesta es 0.08."),
          c("0.8", false, "Esto tiene solo una cifra decimal. Dos factores con una cifra cada uno dan dos cifras en el producto."),
          c("0.008", false, "Esto tiene tres cifras decimales, una demasiado."),
          c("8", false, "Los dos factores son menores que uno, así que su producto debe ser menor que cualquiera de ellos."),
        ]),
      },
      {
        heading: "Algunas fracciones no dan un decimal finito",
        paragraphs: [
          "Un decimal que termina es finito. Por ejemplo, 3/8 = 0.375 es finito. Divide 1 entre 3 y el resto es 1 en cada paso, así que la cifra 3 se repite para siempre: 1/3 = 0.333... Un decimal periódico repite un bloque para siempre. Un sexto es 0.1666... y un séptimo es 0.142857142857..., donde se repite el bloque 142857.",
          "Que una fracción sea finita depende de su denominador después de simplificar. Un decimal finito se puede escribir sobre 10, 100 o 1000, y esos números se construyen solo con los factores primos 2 y 5. Así que una fracción en su forma más simple es finita solo cuando su denominador no tiene ningún factor primo distinto de 2 o 5. El denominador 12 tiene un factor 3, así que 5/12 es periódico.",
        ],
        keyTerms: ["decimal finito", "decimal periódico", "factor primo", "denominador"],
        question: "¿Qué fracción tiene un decimal finito?",
        choices: [
          c("3/8", true, "8 = 2 × 2 × 2 solo tiene el factor primo 2, así que 3/8 es finito: es 0.375."),
          c("1/3", false, "El denominador 3 no se construye con doses y cincos. Un tercio es 0.333... y es periódico."),
          c("5/12", false, "12 = 2 × 2 × 3 contiene un factor 3, así que la división nunca llega a resto cero."),
          c("2/7", false, "El denominador 7 no es ni 2 ni 5, así que su decimal repite el bloque 285714."),
        ],
        why: "Una fracción en su forma más simple es finita solo si su denominador no tiene factores primos distintos de 2 y 5.",
        rule: "Una fracción da un decimal finito solo cuando su denominador simplificado no contiene ningún factor primo distinto de 2 y 5; si no, es periódica.",
        formula: {
          notation: "3/8 = 0.375  (8 = 2^3)\n5/12 = 0.41666...  (12 = 2^2 × 3)\n1/7 = 0.142857142857...",
          meaning:
            "Los factores primos del denominador deciden si el decimal termina. Un factor distinto de 2 o 5 obliga a que las cifras se repitan en ciclo.",
          example:
            "Ocho se construye solo con doses, así que 3/8 termina después de tres cifras decimales. Doce tiene un factor 3, así que 5/12 repite la cifra 6.",
        },
        quickGo: q("¿Qué fracción es periódica como decimal?", [
          c("2/9", true, "9 = 3 × 3 tiene un factor primo distinto de 2 o 5, así que el decimal se repite: 0.222..."),
          c("1/4", false, "4 = 2 × 2, así que 1/4 termina en 0.25."),
          c("7/20", false, "20 = 2 × 2 × 5, así que 7/20 termina en 0.35."),
          c("3/16", false, "16 = 2 × 2 × 2 × 2, así que 3/16 termina en 0.1875."),
        ]),
      },
      {
        heading: "Un decimal periódico puede convertirse en fracción",
        paragraphs: [
          "Un decimal periódico sigue siendo un número racional, lo que significa que se puede escribir como un entero dividido por otro. Sea x = 0.272727... El bloque que se repite tiene dos cifras, así que multiplica por 100 para mover la coma más allá de un bloque: 100x = 27.272727... Restar x elimina la cola repetida: 99x = 27, así que x = 27/99 = 3/11.",
          "El multiplicador es 10 elevado a la longitud del bloque que se repite. Cuando solo se repite una parte del decimal, desplaza por la longitud del bloque y por la parte no repetida, y después resta. Para 0.41666..., 100x − 10x = 90x = 37.5, así que la fracción tiene numerador 375 y denominador 900, que se simplifica a 5/12. El mismo argumento muestra que 0.999... es exactamente 1.",
        ],
        keyTerms: ["decimal periódico", "racional", "numerador"],
        question: "¿Cuánto es 0.444... como fracción en su forma más simple?",
        choices: [
          c("4/9", true, "Sea x = 0.444... Entonces 10x − x = 9x = 4, así que x = 4/9."),
          c("4/10", false, "4/10 = 0.4 termina después de una cifra. No incluye los cuatros infinitos."),
          c("44/100", false, "44/100 = 0.44 también termina. El decimal periódico nunca termina."),
          c("4/99", false, "Esto viene de 99x = 4, que usa 100x. Un bloque de una cifra se elimina multiplicando por 10, así que el denominador es 9."),
        ],
        why: "Multiplicar por 10 alinea la cola repetida, así que restar la elimina y deja 9x = 4.",
        rule: "Multiplica un decimal periódico por 10 elevado a la longitud del bloque que se repite, resta el original y despeja la fracción.",
        formula: {
          notation:
            "x = 0.272727...\n100x = 27.272727...\n99x = 27\nx = 27/99 = 3/11\n0.999...: 10x − x = 9x = 9, así que x = 1",
          meaning:
            "Las dos copias tienen la misma cola repetida después de la coma decimal, así que la resta la elimina. La longitud del bloque fija la potencia de diez.",
          example:
            "Para 0.41666..., 100x − 10x = 90x = 37.5, así que x = 375/900 = 5/12. Es menor que uno y está cerca de 0.4.",
        },
        quickGo: q("Escribe 0.181818... como fracción en su forma más simple.", [
          c("2/11", true, "El bloque 18 tiene dos cifras, así que 100x − x = 99x = 18. Por tanto x = 18/99 = 2/11."),
          c("18/100", false, "Esto es 0.18 y termina. El decimal periódico necesita denominador 99."),
          c("9/50", false, "Esto equivale a 18/100 = 0.18, que termina y no es el valor periódico."),
          c("18/999", false, "Esto tiene tres nueves, que encajarían con un bloque de tres cifras. Aquí el bloque tiene dos cifras, así que el denominador es 99."),
        ]),
      },
    ],
    summary: [
      "¿Puedes leer y comparar columnas decimales a los dos lados de la coma?",
      "¿Puedes explicar por qué un cero al final no cambia nada pero un cero interior sí?",
      "¿Puedes multiplicar decimales y comprobar el tamaño de la respuesta?",
      "¿Puedes decir si una fracción es finita a partir de su denominador?",
      "¿Puedes explicar qué hace que un decimal sea periódico?",
      "¿Puedes convertir un decimal periódico en fracción?",
    ],
  },

  percentages: {
    hook:
      "Dos tiendas anuncian un 15% de descuento. Una lo aplica a un artículo de £40 y la otra a uno de £400. El porcentaje es el mismo, pero el ahorro no. ¿Por qué puede el mismo porcentaje dar dos cantidades distintas?",
    why:
      "Un porcentaje es una unidad fija: una centésima del todo. Esa unidad compartida hace comparables los porcentajes aunque los todos sean distintos. Convertir entre fracciones, decimales y porcentajes usa el mismo valor en otra notación. Hallar un porcentaje de una cantidad y deshacer una variación porcentual usan un multiplicador.",
    sections: [
      {
        heading: "Un porcentaje es una parte contada en centésimas",
        paragraphs: [
          "Las palabras por ciento significan de cada cien. Un porcentaje escribe una parte con denominador 100, así que 15% significa quince centésimas. Es igual a la fracción 15/100 y al decimal 0.15. El todo es aquello sobre lo que actúa el porcentaje: una clase, un precio o un total de examen. El mismo porcentaje de todos distintos da cantidades distintas.",
          "Las fracciones se convierten en porcentajes escalando a un denominador de 100 o multiplicando por 100. Tres cuartos son setenta y cinco centésimas, así que 75%. Una parte de un grupo no puede superar 100%, pero una cantidad puede crecer más de 100%: un precio que sube a 120% de su valor anterior es 1.2 veces el precio anterior. Un porcentaje menor que 1 es pequeño, no cero; 0.5% de 400 es 2, porque 0.005 × 400 = 2.",
        ],
        keyTerms: ["porcentaje", "por ciento", "denominador", "todo"],
        question: "¿Cuánto es 15% como decimal?",
        choices: [
          c("0.15", true, "Quince por ciento son quince centésimas, y dividir 15 entre 100 da 0.15."),
          c("0.015", false, "Esto divide por 1000. Por ciento significa centésimas, así que divide por 100."),
          c("1.5", false, "Esto divide por 10. Quince centésimas es menor que uno."),
          c("150", false, "Esto multiplica 15 por 10 en lugar de dividir por 100. Quince por ciento es 0.15."),
        ],
        why: "Por ciento significa de cada cien, así que 15% es 15/100 = 0.15.",
        rule: "Un porcentaje es una parte de cada 100, así que se convierte en una fracción sobre 100 o en un decimal dividido por 100.",
        formula: {
          notation: "15% = 15/100 = 0.15\n85% = 85/100 = 17/20 = 0.85\n3/4 = 75%\n0.5% = 0.005; 0.005 × 400 = 2",
          meaning:
            "El denominador 100 es fijo para un porcentaje. Simplificar 85/100 dividiendo por 5 da 17/20 sin cambiar la parte.",
          example:
            "Ochenta y cinco por ciento son ochenta y cinco centésimas, que se simplifican a diecisiete veinteavos y equivalen a 0.85 como decimal.",
        },
        quickGo: q("Escribe 0.32 como porcentaje.", [
          c("32%", true, "Multiplica 0.32 por 100 para obtener 32%. Treinta y dos centésimas son treinta y dos por ciento."),
          c("3.2%", false, "Esto multiplicó por 10 en lugar de 100. Tres coma dos por ciento es 0.032."),
          c("320%", false, "Esto multiplicó por 1000. Trescientos veinte por ciento es 3.2, no 0.32."),
          c("0.32%", false, "Esto deja el decimal sin cambiar. Un decimal se convierte en porcentaje después de multiplicar por 100."),
        ]),
      },
      {
        heading: "Un porcentaje de una cantidad es una multiplicación",
        paragraphs: [
          "Para hallar un porcentaje de una cantidad, convierte el porcentaje en decimal y multiplica. Quince por ciento de cuarenta es 0.15 × 40 = 6. El multiplicador 0.15 son quince centésimas, así que el cálculo toma esa parte de la cantidad. Una parte de diez por ciento es una décima, lo que da una estimación rápida antes o después del cálculo.",
          "Los porcentajes también se pueden separar en partes fáciles. Para 15% de 40, halla 10% = 4 y 5% = 2, y después suma 4 + 2 = 6. La separación funciona porque 15% es 10% más 5%. Al comparar porcentajes de todos distintos, convierte cada uno en una cantidad usando su propia base; un porcentaje menor de un todo mayor puede ser más.",
        ],
        keyTerms: ["porcentaje", "decimal", "multiplicador"],
        question: "¿Cuánto es 15% de 40?",
        choices: [
          c("6", true, "0.15 × 40 = 6. También 10% de 40 es 4 y 5% es 2, lo que da 4 + 2 = 6."),
          c("60", false, "Esto es diez veces demasiado grande, como si 15% fuera 1.5. Quince centésimas de 40 son 6."),
          c("0.6", false, "Esto dividió por 100 en lugar de multiplicar por 0.15. Comprueba con la separación: 4 + 2 = 6."),
          c("4", false, "Esto es solo 10% de 40. El 5% restante añade otros 2, lo que da 6."),
        ],
        why: "Quince centésimas de 40 es 0.15 × 40 = 6, y la comprobación por separación 4 + 2 también da 6.",
        rule: "Un porcentaje de una cantidad se halla multiplicando la cantidad por el porcentaje escrito como decimal.",
        formula: {
          notation:
            "15% de 40 = 0.15 × 40 = 6\n10% de 40 = 4; 5% de 40 = 2\n4 + 2 = 6\n30% de 80 = 3 × 8 = 24",
          meaning:
            "El multiplicador decimal hace la parte en un paso. Separar el porcentaje en 10% y 5% da una comprobación sin calculadora.",
          example:
            "Para 30% de 80, diez por ciento es 8 y tres de esas partes forman 24. El multiplicador decimal 0.3 × 80 da el mismo 24.",
        },
        quickGo: q("¿Cuánto es 35% de 60?", [
          c("21", true, "10% de 60 es 6, 30% es 18 y 5% es 3, así que 18 + 3 = 21. También 0.35 × 60 = 21."),
          c("24", false, "Esto es 40% de 60. Treinta y cinco por ciento necesita 18 + 3 = 21."),
          c("19", false, "Revisa la separación: 30% es 18 y 5% es 3, así que el total es 21, no 19."),
          c("3.5", false, "Esto mueve mal la coma decimal. Sesenta por 0.35 es 21."),
        ]),
      },
      {
        heading: "Una variación es un multiplicador, así que deshazla dividiendo",
        paragraphs: [
          "Una subida de 20% multiplica por 1.2. Una bajada de 20% multiplica por 0.8. Las variaciones sucesivas multiplican sus multiplicadores, así que una subida de 20% seguida de una bajada de 20% da 1.2 × 0.8 = 0.96. La cantidad final es 96% del inicio, no igual al inicio, porque el segundo porcentaje actúa sobre la nueva cantidad.",
          "Una pregunta de porcentaje inverso va hacia atrás. Si un abrigo cuesta £48 después de un 20% de descuento, los £48 son 80% del precio original, así que original × 0.8 = 48 y original = 48 ÷ 0.8 = 60. Sumar 20% a £48 da £57.60, que está mal porque el descuento se tomó del original, no del precio de rebaja.",
        ],
        keyTerms: ["multiplicador", "porcentaje inverso", "variaciones sucesivas"],
        question: "Un precio sube un 20% y después baja un 20%. ¿Cuál es el precio final comparado con el inicio?",
        choices: [
          c("96% del inicio", true, "Los multiplicadores son 1.2 y 0.8, y 1.2 × 0.8 = 0.96, así que el precio final es 96% del inicio."),
          c("Igual que el inicio", false, "Las variaciones no se cancelan porque la bajada se toma del precio subido. Los multiplicadores dan 0.96, no 1."),
          c("104% del inicio", false, "Esto suma las variaciones de 20% y 20%. Las variaciones sucesivas se multiplican: 1.2 × 0.8 = 0.96."),
          c("40% del inicio", false, "Esto resta 80% de 100% como si las variaciones se sumaran. Multiplica los multiplicadores."),
        ],
        why: "Los dos multiplicadores sucesivos son 1.2 y 0.8, y su producto es 0.96.",
        rule: "Una variación porcentual es un multiplicador, las variaciones sucesivas se multiplican y deshacer una variación divide por su multiplicador.",
        formula: {
          notation:
            "subida 20%: × 1.20\nbajada 20%: × 0.80\n1.20 × 0.80 = 0.96 → 96% del inicio\n40 → 48 → 38.40\ninverso: original = 48 ÷ 0.8 = 60",
          meaning:
            "Cada variación porcentual se aplica a la cantidad de ese momento, así que los multiplicadores se multiplican. Dividir por el multiplicador deshace una variación.",
          example:
            "£40 sube un 20% hasta £48 y después baja un 20% hasta £38.40. Para deshacer un 20% de descuento desde £48, divide por 0.8 para obtener £60.",
        },
        quickGo: q("Después de un 20% de descuento, un abrigo cuesta £64. ¿Cuál era el precio original?", [
          c("£80", true, "£64 es 80% del original. Divide 64 entre 0.8 para obtener 80, y comprueba 80 × 0.8 = 64."),
          c("£76.80", false, "Esto suma 20% de £64 a £64. El descuento se tomó del original, así que divide por 0.8."),
          c("£84", false, "Esto suma £20 en lugar de deshacer el porcentaje. Hay que dividir por el multiplicador."),
          c("£51.20", false, "Esto multiplica £64 por 0.8 en lugar de dividir. El precio de rebaja ya es 80% del original."),
        ]),
      },
    ],
    summary: [
      "¿Puedes explicar de qué es una parte un porcentaje?",
      "¿Puedes convertir un porcentaje en decimal o en multiplicador?",
      "¿Puedes hallar un porcentaje de una cantidad usando un multiplicador y una comprobación por separación?",
      "¿Puedes combinar variaciones porcentuales y deshacer una variación porcentual?",
    ],
  },
};
