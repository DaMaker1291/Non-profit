import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SPANISH_TAUGHT_03: Record<string, TaughtLesson> = {
  "fraction-ops": {
    hook:
      "Una receta pide dos tercios de taza. La jarra está marcada en doceavos. Dos tercios no es una cantidad distinta en doceavos; es la misma cantidad contada en partes más pequeñas. La mayoría de los errores con fracciones vienen de mezclar tamaños de parte, no de la aritmética.",
    why:
      "El denominador nombra el tamaño de una parte y el numerador cuenta las partes. Las cuentas se pueden sumar solo cuando los tamaños coinciden. Multiplicar halla una parte de una parte, dividir cuenta cuántas caben, y los números mixtos deben convertirse en fracciones impropias antes de operar con ellos.",
    sections: [
      {
        heading: "El denominador es un tamaño",
        paragraphs: [
          "Una fracción lleva dos piezas de información. El denominador es el número de abajo y nombra el tamaño de una parte. Los cuartos son mayores que los sextos porque el mismo todo se corta en menos piezas. El numerador es el número de arriba y cuenta cuántas partes tienes. Tres cuartos más un cuarto funciona directamente porque los dos cuentan cuartos: cuatro cuartos forman un todo.",
          "Un tercio más un cuarto no se puede sumar contando arriba y abajo. Las partes que se cuentan tienen tamaños distintos, tercios y cuartos. Es como sumar tres metros a cuatro centímetros: primero hay que convertir a una misma unidad. Un denominador común es el tamaño compartido que hace comparables las cuentas.",
        ],
        keyTerms: ["denominador", "numerador", "denominador común"],
        question: "¿Por qué no se puede sumar 1/3 + 1/4 sumando los de arriba y los de abajo?",
        choices: [
          c("Los tercios y los cuartos son tamaños de parte distintos", true, "Las cuentas se refieren a piezas de tamaños distintos, así que hay que reescribirlas con un denominador común antes de sumar."),
          c("Porque los dos denominadores son impares", false, "Que los denominadores sean pares o impares no decide el método. El problema es que los tamaños de parte son distintos."),
          c("Porque la respuesta tiene que ser mayor que 1", false, "1/3 + 1/4 es menor que uno. El problema son los tamaños distintos de las piezas, no el tamaño de la respuesta."),
          c("Sí se pueden sumar los de arriba y los de abajo", false, "Sumar arriba y abajo da 2/7, que es menor que 1/3. La suma de fracciones positivas tiene que ser mayor que cualquiera de los sumandos."),
        ],
        why: "Solo se pueden sumar cuentas de piezas del mismo tamaño, así que las fracciones necesitan primero un denominador común.",
        rule: "El denominador nombra el tamaño de una parte, así que las fracciones se pueden sumar o restar solo cuando sus denominadores coinciden.",
        formula: {
          notation: "1/3 + 1/4 ≠ 2/7\n3/4 + 1/4 = 4/4 = 1\n2/5 + 1/5 = 3/5",
          meaning:
            "Cuando los denominadores coinciden, suma los numeradores y mantén el denominador. Cuando difieren, reescribe primero.",
          example:
            "Tres cuartos y un cuarto son cuatro cuartos, que es un todo. Dos quintos y un quinto son tres quintos.",
        },
        quickGo: q("¿Qué suma se puede hacer directamente sin convertir antes las fracciones?", [
          c("2/7 + 3/7", true, "Las dos fracciones cuentan séptimos, así que los numeradores se suman directamente: 2/7 + 3/7 = 5/7."),
          c("1/2 + 1/3", false, "Los medios y los tercios son tamaños distintos. Reescríbelos como sextos antes de sumar."),
          c("3/4 + 2/5", false, "Los cuartos y los quintos son tamaños distintos. Hace falta un denominador común de 20."),
          c("1/6 + 1/8", false, "Los sextos y los octavos son tamaños distintos. Reescribe los dos con un denominador común primero."),
        ]),
      },
      {
        heading: "Un denominador común cambia los nombres, no las cantidades",
        paragraphs: [
          "Multiplicar el numerador y el denominador de una fracción por el mismo número forma una fracción equivalente. Un tercio se convierte en 4/12 cuando los dos números se multiplican por 4. Un cuarto se convierte en 3/12 cuando los dos se multiplican por 3. Las piezas son menores y hay más, así que cada fracción conserva su valor.",
          "Un denominador compartido es un denominador común. El mínimo común múltiplo de los denominadores mantiene los números pequeños, pero cualquier múltiplo común sirve y puede necesitar simplificación al final. Las restas necesitan la misma reescritura. Nunca sumes los denominadores: dos tamaños sumados describen un tamaño de pieza nuevo que no pertenece a ninguna de las dos fracciones.",
        ],
        keyTerms: ["fracción equivalente", "mínimo común múltiplo", "denominador común"],
        question: "¿Cómo se escribe 1/3 en doceavos?",
        choices: [
          c("4/12", true, "Multiplica el numerador y el denominador de 1/3 por 4 para obtener 4/12, el mismo valor en piezas más pequeñas."),
          c("3/12", false, "Esto multiplica solo el denominador por 4. El numerador debe multiplicarse por el mismo factor."),
          c("1/12", false, "Esto cambia el denominador sin escalar el numerador, así que la fracción es mucho menor."),
          c("4/9", false, "Esto suma 3 a los dos números en lugar de multiplicar por el mismo factor."),
        ],
        why: "Los tercios se convierten en doceavos multiplicando arriba y abajo por 4, lo que da 4/12.",
        rule: "Multiplicar el numerador y el denominador por el mismo número forma una fracción equivalente con piezas del mismo tamaño.",
        formula: {
          notation:
            "1/3 + 1/4\n= (1 × 4)/(3 × 4) + (1 × 3)/(4 × 3)\n= 4/12 + 3/12\n= 7/12\n5/6 − 1/4 = 10/12 − 3/12 = 7/12",
          meaning:
            "Cada fracción se renombra con el denominador común 12. Después solo se suman o restan los numeradores.",
          example:
            "Para 1/3 + 1/4, el mínimo común múltiplo de 3 y 4 es 12. Cuatro doceavos más tres doceavos son siete doceavos.",
        },
        quickGo: q("Calcula 1/2 + 1/5.", [
          c("7/10", true, "Reescribe 1/2 como 5/10 y 1/5 como 2/10. Entonces 5/10 + 2/10 = 7/10."),
          c("2/7", false, "Esto suma los numeradores y los denominadores. Primero hay que igualar los denominadores."),
          c("3/10", false, "Esto convierte 1/5 en 2/10 pero deja 1/2 como una décima. Un medio son cinco décimas."),
          c("1/7", false, "Esto no es la suma de las dos fracciones. Usa décimas: 5/10 + 2/10 = 7/10."),
        ]),
      },
      {
        heading: "Multiplicar significa parte de. Dividir significa cuántos caben.",
        paragraphs: [
          "La multiplicación de fracciones halla una parte de una parte. Dos tercios de tres quintos se obtiene multiplicando los numeradores y multiplicando los denominadores: (2 × 3)/(3 × 5) = 6/15 = 2/5. Cuando las dos fracciones son fracciones propias menores que 1, el producto es menor que cualquiera de los factores. Un factor mayor que 1 puede hacer mayor el producto, como en 3/2 × 8/3 = 4.",
          "La división pregunta cuántas veces cabe el divisor en el dividendo. Dos tercios dividido por un sexto pregunta cuántos sextos caben en dos tercios. Como dos tercios son cuatro sextos, la respuesta es 4. Dividir por una fracción es lo mismo que multiplicar por su recíproco: dale la vuelta a la segunda fracción y multiplica. El divisor es menor que 1, así que el cociente es mayor que el dividendo, como predice la lectura de cuántos caben.",
        ],
        keyTerms: ["recíproco", "fracciones propias", "dividendo"],
        question: "¿Cuánto es 2/3 × 3/5 en su forma más simple?",
        choices: [
          c("2/5", true, "Multiplica numeradores y denominadores: (2 × 3)/(3 × 5) = 6/15, que se simplifica a 2/5."),
          c("5/8", false, "Esto suma numeradores y denominadores en lugar de multiplicarlos."),
          c("6/8", false, "El numerador 6 es correcto, pero el denominador debe ser 3 × 5 = 15, no 3 + 5 = 8."),
          c("2/15", false, "Esto multiplica mal los numeradores. Dos por tres es seis, así que el producto es 6/15 = 2/5."),
        ],
        why: "Multiplica en línea para obtener 6/15 y después divide arriba y abajo por 3 para obtener 2/5.",
        rule: "Multiplica las fracciones en línea para hallar una parte de una parte, y divide por una fracción multiplicando por su recíproco.",
        formula: {
          notation:
            "2/3 × 3/5 = (2 × 3)/(3 × 5) = 6/15 = 2/5\n2/3 ÷ 1/6 = 2/3 × 6/1 = 12/3 = 4\n3/2 × 8/3 = 24/6 = 4",
          meaning:
            "La multiplicación multiplica cuentas y tamaños. La división multiplica por el recíproco del divisor porque cuenta cuántos divisores caben.",
          example:
            "Tres medios por ocho tercios es cuatro, que es mayor que ocho tercios. Un factor mayor que uno toma más de una copia.",
        },
        quickGo: q("Calcula 3/4 ÷ 1/8.", [
          c("6", true, "Tres cuartos son seis octavos, así que seis octavos caben en tres cuartos. También 3/4 × 8/1 = 24/4 = 6."),
          c("3/32", false, "Esto multiplica 3/4 por 1/8 en lugar de dividir. Dividir por 1/8 usa el recíproco 8/1."),
          c("1/6", false, "Esto da la vuelta al dividendo en lugar de al divisor. Mantén 3/4 y multiplica por 8/1."),
          c("2", false, "Comprueba cuántos caben: tres cuartos son seis octavos, no dos octavos."),
        ]),
      },
      {
        heading: "Un número mixto y una fracción impropia nombran la misma cantidad",
        paragraphs: [
          "Un número mixto como 2 3/4 son dos todos más tres cuartos. Cada todo es 4/4, así que dos todos son 8/4. Sumar 3/4 da la fracción impropia 11/4. Para convertir cualquier número mixto, multiplica el número entero por el denominador y suma el numerador, manteniendo el mismo denominador.",
          "Suma, resta, multiplica o divide solo después de cambiar los números mixtos a fracciones impropias. La multiplicación no debe multiplicar las partes enteras y las partes fraccionarias por separado: 1 1/2 × 2 2/3 es 3/2 × 8/3 = 24/6 = 4, no 2 1/3. Después de calcular, vuelve a un número mixto solo si la pregunta lo pide.",
        ],
        keyTerms: ["número mixto", "fracción impropia"],
        question: "¿Cuánto es 2 3/4 como fracción impropia?",
        choices: [
          c("11/4", true, "Dos todos son 8/4, y sumar 3/4 da 11/4."),
          c("23/4", false, "Esto escribe las cifras 2 y 3 una al lado de la otra. Primero hay que multiplicar el número entero 2 por 4."),
          c("5/4", false, "Esto suma 2 + 3 para el numerador pero deja el denominador 4. Cada todo es 4/4, así que dos todos aportan 8/4."),
          c("9/4", false, "Esto es 2 1/4. Dos todos aportan 8/4, y hay 3 cuartos más, lo que da 11/4."),
        ],
        why: "Dos todos forman ocho cuartos, y sumar tres cuartos más forma once cuartos.",
        rule: "Un número mixto es un todo más una fracción; conviértelo a fracción impropia antes de calcular.",
        formula: {
          notation:
            "2 3/4 = (2 × 4 + 3)/4 = 11/4\n3 1/3 + 2 1/2 = 10/3 + 5/2 = 20/6 + 15/6 = 35/6 = 5 5/6\n1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4",
          meaning:
            "Multiplica el número entero por el denominador y suma el numerador. Después usa las fracciones impropias para el cálculo.",
          example:
            "Para 3 1/3 + 2 1/2, cambia a 10/3 y 5/2, después a 20/6 y 15/6. La suma es 35/6, que es 5 5/6.",
        },
        quickGo: q("Calcula 2 1/4 × 1 1/3.", [
          c("3", true, "Cambia a fracciones impropias: 9/4 × 4/3 = 36/12 = 3."),
          c("2 1/12", false, "Esto multiplica las partes enteras y las partes fraccionarias por separado. Un número mixto es un solo número y hay que convertirlo primero."),
          c("9/4", false, "Esta es solo la primera fracción impropia. Hay que multiplicar los dos factores."),
          c("4", false, "Revisa la aritmética: 9/4 × 4/3 = 36/12 = 3, no 4."),
        ]),
      },
    ],
    summary: [
      "¿Puedes explicar por qué las fracciones deben tener partes del mismo tamaño antes de sumar o restar?",
      "¿Puedes reescribir fracciones con un denominador común?",
      "¿Puedes multiplicar fracciones y explicar por qué la respuesta es menor que cualquiera de los factores?",
      "¿Puedes dividir fracciones multiplicando por el recíproco?",
      "¿Puedes convertir un número mixto a fracción impropia antes de calcular?",
    ],
  },

  "factors-primes": {
    hook:
      "Una alicatadora tiene 36 baldosas cuadradas y quiere formar un rectángulo sin huecos. Puede hacer 1 fila de 36, 2 filas de 18, 3 filas de 12, 4 filas de 9 o 6 filas de 6. Las mismas 36 baldosas dan rectángulos distintos, y cada uno es una pareja de factores.",
    why:
      "Los factores y los múltiplos son dos direcciones de un mismo hecho de multiplicación: 6 × 6 = 36 hace que 6 sea un factor de 36 y que 36 sea un múltiplo de 6. La factorización en primos descompone un número en sus bloques de construcción. El máximo común divisor y el mínimo común múltiplo salen después de los primos compartidos y de las potencias mayores, y el enunciado de un problema dice cuál se pide.",
    sections: [
      {
        heading: "Un factor divide; un múltiplo se forma multiplicando",
        paragraphs: [
          "Un factor de un número entero lo divide exactamente sin resto. Los factores de 36 son 1, 2, 3, 4, 6, 9, 12, 18 y 36. Forman parejas de factores como 4 × 9 = 36. Un múltiplo de 6 es 6 por un número entero: 6, 12, 18, 24, 30 y así sucesivamente. Así que 9 es un factor de 36, y 36 es un múltiplo de 9.",
          "Un número primo tiene exactamente dos factores distintos, 1 y él mismo. Los primos empiezan 2, 3, 5, 7, 11 y 13. El número 1 solo tiene un factor, así que no es primo. Un número compuesto tiene más de dos factores, como 4 = 2 × 2 o 9 = 3 × 3. El número 2 es el único primo par porque cualquier otro número par es divisible por 2.",
        ],
        keyTerms: ["factor", "múltiplo", "número primo", "compuesto"],
        question: "¿Qué afirmación es verdadera?",
        choices: [
          c("9 es un factor de 36 y 36 es un múltiplo de 9", true, "9 × 4 = 36, así que 9 divide 36 exactamente y 36 es 9 por un número entero."),
          c("9 es un múltiplo de 36", false, "Un múltiplo de 36 es al menos 36. Nueve es menor, así que no puede ser un múltiplo positivo de 36."),
          c("36 es un factor de 9", false, "36 es mayor que 9 y no lo divide exactamente. La relación va en el otro sentido."),
          c("9 es a la vez factor y múltiplo de 36", false, "9 es un factor de 36, pero no un múltiplo. Un número solo es múltiplo de 36 si es 36 por un número entero."),
        ],
        why: "9 divide 36 exactamente, lo que hace que 9 sea un factor de 36 y 36 un múltiplo de 9.",
        rule: "Un factor divide un número exactamente, un múltiplo es el número por un entero, y un primo tiene exactamente dos factores distintos.",
        formula: {
          notation:
            "9 × 4 = 36\n9 es un factor de 36\n36 es un múltiplo de 9\n36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6\nprimos: 2, 3, 5, 7, 11, 13, ...",
          meaning:
            "Cada hecho de multiplicación relaciona una pareja de factores con un múltiplo. Un primo no tiene otra pareja de factores que 1 y él mismo.",
          example:
            "Las parejas de factores de 36 se detienen en 6 × 6 porque el siguiente factor repetiría una pareja. El número 1 no es primo, mientras que 2 es el único primo par.",
        },
        quickGo: q("¿Qué número es primo?", [
          c("7", true, "Los únicos factores positivos de 7 son 1 y 7, así que tiene exactamente dos factores y es primo."),
          c("9", false, "9 = 3 × 3 tiene un tercer factor, 3, así que es compuesto."),
          c("1", false, "1 solo tiene un factor, él mismo. Un primo necesita exactamente dos factores distintos."),
          c("15", false, "15 = 3 × 5 tiene los factores 3 y 5 además de 1 y 15, así que es compuesto."),
        ]),
      },
      {
        heading: "La factorización en primos divide un número en primos",
        paragraphs: [
          "Un árbol de factores divide un número en parejas de factores hasta que cada rama termina en un primo. Para 36, divide en 4 × 9, después 4 en 2 × 2 y 9 en 3 × 3. Las hojas primas son 2, 2, 3 y 3, así que la factorización en primos es 2 × 2 × 3 × 3. Otra primera división da los mismos primos en otro orden.",
          "La notación de potencia cuenta factores repetidos. Así que 2 × 2 × 3 × 3 = 2² × 3². Una factorización solo termina cuando todos los factores son primos; 2 × 2 × 9 no está terminada porque 9 es compuesto. La factorización única en primos significa que cada número entero mayor que 1 tiene exactamente un producto de primos, salvo el orden, lo que hace del árbol de factores una herramienta fiable.",
        ],
        keyTerms: ["factorización en primos", "árbol de factores", "notación de potencia"],
        question: "¿Cuánto es 36 como producto de factores primos?",
        choices: [
          c("2² × 3²", true, "Las hojas primas son 2, 2, 3 y 3, así que 36 = 2 × 2 × 3 × 3 = 2² × 3²."),
          c("4 × 9", false, "Esta es una pareja de factores de 36, pero 4 y 9 son compuestos. Sigue dividiendo hasta que todos los factores sean primos."),
          c("2 × 18", false, "Esto tiene 18 como factor compuesto. Divídelo más en 2 × 3 × 3."),
          c("2 × 3 × 6", false, "Esto todavía contiene 6 = 2 × 3, que es compuesto. El producto terminado tiene cuatro factores primos."),
        ],
        why: "Dividir 36 por completo da dos doses y dos treses, escrito con notación de potencia como 2² × 3².",
        rule: "La factorización en primos divide un número en primos, y la notación de potencia registra los factores primos repetidos.",
        formula: {
          notation:
            "36 = 4 × 9\n4 = 2 × 2, 9 = 3 × 3\n36 = 2 × 2 × 3 × 3 = 2² × 3²\n60 = 6 × 10 = 2 × 3 × 2 × 5 = 2² × 3 × 5",
          meaning:
            "Sigue dividiendo las ramas compuestas hasta que cada hoja sea prima. Los primos idénticos repetidos se agrupan con un exponente.",
          example:
            "Para 60, divide en 6 × 10, después 6 = 2 × 3 y 10 = 2 × 5. Los primos son 2, 2, 3 y 5, lo que da 2² × 3 × 5.",
        },
        quickGo: q("Escribe 72 como producto de factores primos en forma de potencias.", [
          c("2³ × 3²", true, "72 = 8 × 9 = (2 × 2 × 2) × (3 × 3) = 2³ × 3²."),
          c("8 × 9", false, "8 y 9 son compuestos. Una factorización en primos solo puede contener factores primos."),
          c("2² × 3³", false, "Esto vale 4 × 27 = 108. Las potencias deben ser 2³ y 3² para dar 72."),
          c("2 × 36", false, "El 36 es compuesto y hay que dividirlo en 2 × 2 × 3 × 3."),
        ]),
      },
      {
        heading: "El MCD toma los primos compartidos; el mcm toma las potencias mayores",
        paragraphs: [
          "Escribe los dos números como factorizaciones en primos. Para 24 = 2³ × 3 y 36 = 2² × 3², el máximo común divisor (MCD) es el número más grande que divide a los dos. Un factor común solo puede usar primos presentes en las dos listas y no más copias que la potencia menor, así que MCD = 2² × 3 = 12.",
          "El mínimo común múltiplo (mcm) es el número más pequeño en el que tanto 24 como 36 dividen. Necesita suficientes primos para construir cada número, así que toma cada primo en su potencia mayor: mcm = 2³ × 3² = 72. Para dos números, MCD × mcm es igual al producto de los números, lo que da una comprobación útil: 12 × 72 = 864 = 24 × 36.",
        ],
        keyTerms: ["máximo común divisor", "mínimo común múltiplo", "factorizaciones en primos"],
        question: "¿Cuál es el máximo común divisor de 24 y 36?",
        choices: [
          c("12", true, "24 = 2³ × 3 y 36 = 2² × 3². Los primos compartidos en las potencias menores dan 2² × 3 = 12."),
          c("6", false, "Seis es un factor común, pero no es el mayor. Doce también divide los dos números."),
          c("72", false, "72 es el mínimo común múltiplo, no un factor común. Es mayor que los dos números."),
          c("864", false, "Este es el producto 24 × 36. Un factor común debe dividir exactamente los dos números y no ser mayor que el menor."),
        ],
        why: "Los primos compartidos son 2² y 3, y su producto es 12.",
        rule: "El máximo común divisor usa los primos compartidos en sus potencias menores, y el mínimo común múltiplo usa cada primo en su potencia mayor.",
        formula: {
          notation:
            "24 = 2³ × 3\n36 = 2² × 3²\nMCD = 2² × 3 = 12\nmcm = 2³ × 3² = 72\ncomprobación: 12 × 72 = 864 = 24 × 36",
          meaning:
            "Los factores comunes toman la potencia mínima de cada primo compartido. Los múltiplos comunes toman la potencia máxima de cada primo presente.",
          example:
            "Para 18 = 2 × 3² y 30 = 2 × 3 × 5, el MCD es 2 × 3 = 6 y el mcm es 2 × 3² × 5 = 90.",
        },
        quickGo: q("Halla el mínimo común múltiplo de 12 y 18.", [
          c("36", true, "12 = 2² × 3 y 18 = 2 × 3². Tomar las potencias mayores da 2² × 3² = 36."),
          c("6", false, "Seis es el máximo común divisor, no el mínimo común múltiplo."),
          c("216", false, "Este es el producto 12 × 18. Es un múltiplo común, pero no es el menor."),
          c("54", false, "54 es múltiplo de 18 pero no de 12, así que no es un múltiplo común."),
        ]),
      },
      {
        heading: "El contexto dice si la pregunta es de factor o de múltiplo",
        paragraphs: [
          "El enunciado de un problema te dice si usar el MCD o el mcm. Repartir dos cantidades en paquetes o grupos idénticos sin que sobre nada pide un factor común; mayor o más grande señala el máximo común divisor, MCD. Acontecimientos que se repiten a intervalos distintos y vuelven a coincidir piden un múltiplo común; siguiente o menor señala el mínimo común múltiplo, mcm.",
          "Comprueba siempre la respuesta contra el significado. El MCD debe dividir a los dos números y no ser mayor que ninguno. El mcm debe ser múltiplo de los dos y al menos tan grande como los dos. Un factor común que no es el mayor, o un múltiplo común que no es el menor, responde a una pregunta más débil y no está terminado.",
        ],
        keyTerms: ["MCD", "mcm", "factor común", "múltiplo común"],
        question: "Dos campanas suenan juntas a las 09:00. Una suena cada 18 minutos y la otra cada 24 minutos. ¿Cuándo vuelven a sonar juntas?",
        choices: [
          c("10:12", true, "El siguiente encuentro es a los mcm(18, 24) = 72 minutos de las 09:00, que son las 10:12."),
          c("10:00", false, "Esto es 60 minutos después de las 09:00, que no es múltiplo de 18 ni de 24 minutos."),
          c("09:42", false, "Esto es 42 minutos después de las 09:00, que no es un múltiplo común de 18 y 24."),
          c("10:24", false, "Esto es 84 minutos después de las 09:00. El mínimo común múltiplo es 72 minutos, así que se encuentran antes."),
        ],
        why: "Las campanas vuelven a coincidir después del mínimo común múltiplo de 18 y 24, que es 72 minutos.",
        rule: "Los paquetes idénticos piden el MCD, mientras que los acontecimientos que vuelven a coincidir piden el mcm, y la respuesta debe cumplir la condición más fuerte.",
        formula: {
          notation:
            "18 = 2 × 3²\n24 = 2³ × 3\nmcm = 2³ × 3² = 72 minutos\n09:00 + 72 min = 10:12",
          meaning:
            "La hora de encuentro debe ser múltiplo de los dos intervalos. El mínimo común múltiplo da el primer encuentro después del inicio.",
          example:
            "Para 24 reglas y 36 lápices repartidos en paquetes idénticos, el mayor número por paquete es MCD(24, 36) = 12, lo que da 2 paquetes de reglas y 3 paquetes de lápices.",
        },
        quickGo: q("Un profesor tiene 40 fichas rojas y 60 fichas azules y hace paquetes idénticos usando un color por paquete. ¿Cuál es el mayor número de fichas de cada paquete?", [
          c("20", true, "El mayor tamaño de paquete debe dividir 40 y 60. MCD(40, 60) = 20."),
          c("10", false, "Diez es un factor común, pero no es el mayor. Veinte también divide los dos números."),
          c("120", false, "120 es el mínimo común múltiplo. Un tamaño de paquete debe dividir las dos cantidades, así que no puede superar 40."),
          c("2,400", false, "Este es el producto 40 × 60. Un factor común debe dividir exactamente las dos cuentas y ser lo bastante pequeño para cada paquete."),
        ]),
      },
    ],
    summary: [
      "¿Puedes distinguir un factor de un múltiplo?",
      "¿Puedes decir si un número es primo o compuesto?",
      "¿Puedes construir un árbol de factores y escribir el resultado con notación de potencia?",
      "¿Puedes hallar el MCD y el mcm a partir de factorizaciones en primos?",
      "¿Puedes usar el enunciado de un problema para elegir entre MCD y mcm?",
    ],
  },
};
