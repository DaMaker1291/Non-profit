import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SPANISH_TAUGHT_01: Record<string, TaughtLesson> = {
  "place-value": {
    hook:
      "Una dependienta lee una etiqueta de precio como cuarenta y cinco, no como cuatro y cinco. Las dos cifras tienen la misma forma que el 4 y el 5 por separado. ¿Qué diferencia marca su posición?",
    why:
      "Un número escrito no es una lista de cifras. Cada columna tiene un valor fijo, y la cifra que está en ella dice cuántas hay de esa columna. Esta única regla permite escribir cualquier número con diez símbolos y explica por qué funcionan la llevada, los decimales y la comparación de números.",
    sections: [
      {
        heading: "Cada columna tiene su propio valor",
        paragraphs: [
          "Cada cifra de un número representa una cuenta de su columna. En 4,782, el 4 significa cuatro millares, el 7 significa siete centenas, el 8 significa ocho decenas y el 2 significa dos unidades. Suma esas cantidades y obtienes el número mismo. Mover una cifra a otra columna cambia su valor.",
          "Descomponer un número es separarlo en las cantidades de sus columnas. Por ejemplo, 4,782 = 4,000 + 700 + 80 + 2. Lee cada columna en voz alta antes de decir el número entero, para que el valor posicional de cada cifra quede claro.",
        ],
        keyTerms: ["valor posicional", "descomponer", "cifra", "columna"],
        question: "En el número 4,782, ¿cuánto vale el 7?",
        choices: [
          c("700", true, "El 7 está en la columna de las centenas, así que cuenta siete centenas."),
          c("7", false, "Siete es la cifra en sí. Su columna hace que valga siete centenas."),
          c("70", false, "Esa es la columna de las decenas, donde está el 8. El 7 está una columna más a la izquierda."),
          c("7,000", false, "Esa es la columna de los millares, donde está el 4."),
        ],
        why: "El valor de una cifra viene de su columna. El 8 son decenas, el 7 son centenas y el 4 son millares.",
        rule: "El valor de una cifra es la cifra multiplicada por el valor de su columna.",
        formula: {
          notation:
            "4,782 = 4,000 + 700 + 80 + 2\n605 = 600 + 5\n4 millares, 7 centenas, 8 decenas, 2 unidades",
          meaning:
            "La forma desarrollada escribe el valor de cada columna. Una columna con cero no suma nada, pero sigue manteniendo su lugar en el número escrito.",
          example:
            "En 4,782 el 7 cuenta 700 porque está en tercer lugar desde la derecha, en la columna de las centenas.",
        },
        quickGo: q("En 2,940, ¿cuánto vale el 9?", [
          c("900", true, "El 9 está en la columna de las centenas, así que su valor es nueve centenas."),
          c("90", false, "Esa sería la columna de las decenas, donde está el 4."),
          c("9", false, "La cifra 9 está a tres columnas de la derecha, así que vale mucho más que nueve unidades."),
          c("9,000", false, "Esa es la columna de los millares, donde está el 2."),
        ]),
      },
      {
        heading: "Cada columna vale diez de la que está a su derecha",
        paragraphs: [
          "Cada columna vale diez copias de la columna que tiene a su derecha. Diez unidades forman una decena, diez decenas forman una centena y diez centenas forman un millar. Mover una cifra una columna a la izquierda multiplica su valor por 10. Moverla una columna a la derecha divide su valor por 10.",
          "El patrón continúa a la derecha de la coma decimal. La primera columna después de la coma cuenta décimas, la siguiente cuenta centésimas, y cada una vale una décima parte de la columna que tiene a su izquierda. La coma decimal marca dónde termina la columna de las unidades. No es un muro entre dos números separados.",
        ],
        keyTerms: ["décimas", "centésimas", "coma decimal", "columna"],
        question: "¿Cuántas decenas hay en una centena?",
        choices: [
          c("10", true, "Una centena son diez grupos de diez unidades, así que diez decenas forman una centena."),
          c("100", false, "Ese es el número de unidades de una centena, no el número de decenas."),
          c("1", false, "Una decena solo vale 10. Una centena contiene diez de ellas."),
          c("1,000", false, "Un millar son diez centenas, que son cien decenas."),
        ],
        why: "Cada columna vale diez de la columna que tiene a su derecha, así que una centena son diez decenas.",
        rule: "Mover una columna a la izquierda multiplica el valor de una cifra por diez, y moverla a la derecha lo divide por diez.",
        formula: {
          notation:
            "1 centena = 10 decenas = 100 unidades\n3.5 = 3 unidades + 5 décimas = 3.50\n7.04 = 7 unidades + 0 décimas + 4 centésimas",
          meaning:
            "El valor posicional continúa más allá de la coma decimal: primero décimas y después centésimas. Un cero al final no añade valor.",
          example:
            "El 5 de 3.5 cuenta cinco décimas, porque está en la primera columna después de la coma decimal.",
        },
        quickGo: q("¿Cuál es el valor del 6 en 1.268?", [
          c("6 centésimas", true, "El 6 está en la segunda columna después de la coma decimal, así que cuenta seis centésimas, o 0.06."),
          c("6 décimas", false, "La columna de las décimas es la primera después de la coma y contiene el 2."),
          c("6 unidades", false, "La columna de las unidades está a la izquierda de la coma decimal y contiene el 1."),
          c("6 milésimas", false, "La columna de las milésimas está una posición más a la derecha y contiene el 8."),
        ]),
      },
      {
        heading: "Un cero mantiene abierta una columna",
        paragraphs: [
          "Un cero en medio de un número mantiene las demás cifras en su columna correcta. Es un marcador de posición, no una cantidad. En 3,040 el cero mantiene abierta la columna de las centenas. Si lo quitas, todas las cifras de su izquierda se desplazan a la derecha: 3,040 se convierte en 340, un número muy distinto.",
          "No decidas qué número es mayor contando cifras. Busca la columna más a la izquierda donde los números difieren y compara ahí. Esa columna vale más que todas las columnas de su derecha juntas. Solo si las cifras coinciden pasas una columna a la derecha.",
        ],
        keyTerms: ["marcador de posición", "columna", "cifra"],
        question: "¿Qué número es tres mil cuarenta?",
        choices: [
          c("3,040", true, "El 3 está en los millares, el 0 mantiene la columna de las centenas y el 4 está en las decenas."),
          c("340", false, "Este número no tiene columna de millares. Las cifras se desplazaron a la derecha al quitar el cero."),
          c("3,004", false, "Aquí el 0 está en las decenas y el 4 en las unidades, lo que se lee tres mil cuatro."),
          c("30,040", false, "Este número tiene un 3 en las decenas de millar, que es treinta mil cuarenta."),
        ],
        why: "El cero de la columna de las centenas mantiene el 3 en los millares y el 4 en las decenas.",
        rule: "Un cero mantiene abierta una columna, y la columna más a la izquierda que difiere decide qué número es mayor.",
        formula: {
          notation:
            "3,040 = 3,000 + 40\n3,400 = 3,000 + 400\nasí que 3,040 < 3,400\n4,099 < 4,100 (centenas: 0 < 1)",
          meaning:
            "La forma desarrollada muestra cómo el cero mantiene la columna de las centenas. Comparar desde la izquierda encuentra la primera diferencia que decide.",
          example:
            "Tanto 4,099 como 4,100 tienen cuatro millares. En la columna de las centenas hay 0 frente a 1, así que 4,100 es mayor.",
        },
        quickGo: q("¿Qué número es mayor: 5,099 o 5,100?", [
          c("5,100", true, "Los millares coinciden. En la columna de las centenas, 1 es más que 0, así que 5,100 es mayor."),
          c("5,099", false, "El 99 parece grande, pero son decenas y unidades. La columna de las centenas decide primero."),
          c("Son iguales", false, "Difieren en 1. La columna de las centenas es 0 en 5,099 y 1 en 5,100."),
          c("No se puede decidir", false, "Compara las columnas desde la izquierda. La primera diferencia está en las centenas."),
        ]),
      },
    ],
    summary: [
      "¿Puedes nombrar el valor de cualquier cifra a partir de su columna?",
      "¿Puedes explicar por qué mover una columna a la izquierda multiplica un valor por diez?",
      "¿Puedes usar un cero como marcador de posición y comparar números columna a columna?",
    ],
  },

  multiplication: {
    hook:
      "Una sala tiene catorce filas de veintitrés sillas. Nadie cuenta todas las sillas. Los asientos forman un rectángulo, y el rectángulo se puede cortar en piezas fáciles: diez filas de veintitrés y cuatro filas de veintitrés.",
    why:
      "La multiplicación une grupos iguales. Separar un número por valor posicional corta un producto difícil en productos fáciles y después suma las partes. El valor posicional también explica por qué la fila de las decenas de una multiplicación escrita se desplaza una columna a la izquierda, y por qué multiplicar por un número menor que uno hace menor el producto.",
    sections: [
      {
        heading: "La multiplicación une grupos iguales",
        paragraphs: [
          "La multiplicación combina grupos iguales. Cuatro grupos de tres forman doce, que también es 3 + 3 + 3 + 3. Una cuadrícula muestra los mismos grupos como filas y columnas, por ejemplo cuatro filas de tres fichas. Cada factor es uno de los números que se multiplican, y el producto es el total.",
          "Las tablas de multiplicar guardan estos productos para no tener que reconstruirlos cada vez. La multiplicación es conmutativa: cambiar los factores de orden deja el producto igual, así que 4 × 3 y 3 × 4 dan 12. Conocer los dos órdenes duplica los datos que puedes usar.",
        ],
        keyTerms: ["factor", "producto", "cuadrícula", "conmutativa"],
        question: "Una bandeja tiene 4 filas de 3 vasos. ¿Cuántos vasos hay?",
        choices: [
          c("12", true, "Cuatro grupos iguales de tres forman 4 × 3 = 12 vasos."),
          c("7", false, "Siete es 4 + 3, que suma una fila con un grupo. Hay cuatro grupos de tres."),
          c("4", false, "Cuatro es el número de filas, no el total de vasos."),
          c("3", false, "Tres es el número de vasos de una fila, no de las cuatro filas."),
        ],
        why: "Cuatro grupos iguales de tres se multiplican para dar doce; sumar 4 + 3 mezclaría mal los dos números.",
        rule: "La multiplicación cuenta un número de grupos iguales, y cambiar el orden de los dos factores deja el producto igual.",
        formula: {
          notation:
            "4 grupos de 3\n4 × 3 = 3 + 3 + 3 + 3 = 12\nfactor × factor = producto\n6 × 7 = 7 × 6 = 42",
          meaning:
            "Un factor cuenta los grupos y el otro factor cuenta el tamaño de cada grupo. El producto es el total.",
          example:
            "Seis filas de siete asientos forman 42 asientos. Siete filas de seis asientos también forman 42, porque el orden de los factores no importa.",
        },
        quickGo: q("¿Qué expresión muestra 5 grupos de 6?", [
          c("5 × 6", true, "Cinco grupos iguales con seis en cada grupo es el producto 5 × 6."),
          c("5 + 6", false, "La suma junta un grupo de cinco con un grupo de seis. Esta pregunta tiene cinco grupos de seis."),
          c("6 − 5", false, "La resta halla una diferencia. No cuenta grupos iguales."),
          c("6 ÷ 5", false, "La división reparte o agrupa una cantidad. Cinco grupos de seis es una multiplicación."),
        ]),
      },
      {
        heading: "Separar por valor posicional",
        paragraphs: [
          "Para multiplicar un número mayor, puedes descomponer por valor posicional y multiplicar cada parte por el mismo factor. Para 23 × 4, separa 23 en 20 y 3. Entonces 20 × 4 = 80 y 3 × 4 = 12, y 80 + 12 = 92. La propiedad distributiva justifica esto: el multiplicador llega a cada parte del número separado.",
          "El método de la cuadrícula dibuja la misma separación como un rectángulo cortado en dos bloques. La multiplicación abreviada lo escribe en columnas. Cuando 3 × 4 da 12, escribe las 2 unidades y lleva una decena a la columna de las decenas. La llevada es un cambio de diez unidades por una decena, así que las columnas conservan su valor posicional.",
        ],
        keyTerms: ["descomponer", "propiedad distributiva", "método de la cuadrícula", "llevada"],
        question: "¿Cuánto es 23 × 4?",
        choices: [
          c("92", true, "Separa 23 en 20 y 3. Entonces 20 × 4 = 80 y 3 × 4 = 12, y 80 + 12 = 92."),
          c("83", false, "Esto suma mal el 3 × 4 = 12 o pierde decenas. El producto completo es 80 + 12 = 92."),
          c("86", false, "Esto parece duplicar. Multiplica cada parte por 4: 80 + 12 = 92."),
          c("812", false, "Esto escribe los productos parciales uno al lado del otro sin sumarlos: 80 y 12 no pueden quedarse en columnas separadas así."),
        ],
        why: "Separa 23 en 20 y 3, multiplica las dos partes por 4 y después suma los productos parciales.",
        rule: "Para multiplicar por valor posicional, separa el número en las partes de sus columnas, multiplica cada parte por el mismo factor y suma los resultados.",
        formula: {
          notation:
            "23 × 4 = (20 + 3) × 4\n= 20 × 4 + 3 × 4\n= 80 + 12\n= 92\n34 × 6 = 30 × 6 + 4 × 6 = 180 + 24 = 204",
          meaning:
            "La propiedad distributiva multiplica cada parte del número separado por el factor. Sumar las dos partes devuelve el producto completo.",
          example:
            "Para 34 × 6, multiplica 30 por 6 para obtener 180 y 4 por 6 para obtener 24. Al sumar sale 204.",
        },
        quickGo: q("Calcula 47 × 3.", [
          c("141", true, "Separa 47 en 40 y 7. Entonces 40 × 3 = 120, 7 × 3 = 21 y 120 + 21 = 141."),
          c("121", false, "Esto suma 120 + 1. La parte de las unidades es 7 × 3 = 21, no 1."),
          c("147", false, "Esto trata 7 × 3 como 27. El producto correcto de las unidades es 21, y 120 + 21 = 141."),
          c("132", false, "Esto suma 12 en lugar de 21 para las unidades. 40 × 3 = 120 y 7 × 3 = 21."),
        ]),
      },
      {
        heading: "El segundo producto parcial se mueve una columna a la izquierda",
        paragraphs: [
          "Para 23 × 14, separa 14 en 10 y 4. Diez filas de 23 dan 230, y cuatro filas dan 92. Estos son los productos parciales. Su suma es 322. El 1 de 14 está en la columna de las decenas, así que cuenta diez, no uno. Por eso el segundo producto parcial tiene un desplazamiento de una columna a la izquierda en el método escrito.",
          "El modelo de área completo tiene cuatro bloques: diez por veinte, diez por tres, cuatro por veinte y cuatro por tres. Sus áreas son 200, 30, 80 y 12, que vuelven a sumar 322. Cada cifra se encuentra con cada cifra, así que los cuatro bloques cubren todo el rectángulo.",
        ],
        keyTerms: ["producto parcial", "desplazamiento", "modelo de área"],
        question: "¿Cuánto es 23 × 14?",
        choices: [
          c("322", true, "23 × 10 = 230 y 23 × 4 = 92, así que 230 + 92 = 322."),
          c("115", false, "Esto suma 23 y 92. El producto de las decenas es 230, no 23, porque el 1 de 14 vale diez."),
          c("230", false, "Este es solo el producto parcial de las decenas. Las cuatro unidades todavía tienen que sumar 92."),
          c("92", false, "Este es solo el producto parcial de las unidades. Deja fuera las diez filas de 23."),
        ],
        why: "El 1 de 14 cuenta diez, así que 23 × 10 = 230 es el primer producto parcial, y después 23 × 4 = 92.",
        rule: "Al multiplicar por un número de dos cifras, cada cifra multiplica todo el número de arriba y el producto parcial de las decenas se desplaza una columna a la izquierda.",
        formula: {
          notation:
            "23 × 14 = 23 × 10 + 23 × 4\n= 230 + 92\n= 322\n34 × 12 = 340 + 68 = 408",
          meaning:
            "Separar 14 en 10 y 4 da dos productos parciales. El producto de las decenas es diez veces mayor, así que se desplaza una columna a la izquierda.",
          example:
            "Para 34 × 12, diez grupos de 34 forman 340 y dos grupos forman 68. Al sumar sale 408.",
        },
        quickGo: q("Calcula 17 × 13.", [
          c("221", true, "17 × 10 = 170 y 17 × 3 = 51, así que 170 + 51 = 221."),
          c("68", false, "Esto suma 17 y 51. El producto de las decenas es 170, diez veces 17, no 17."),
          c("201", false, "Revisa la suma: 170 + 51 = 221, no 201."),
          c("191", false, "Esto suma 170 + 21. El producto de las unidades es 17 × 3 = 51, no 21."),
        ]),
      },
      {
        heading: "Predecir el tamaño antes de calcular",
        paragraphs: [
          "La multiplicación no siempre hace mayor un número. Cuando el multiplicador es menor que 1, el producto es menor que el otro factor, porque multiplicar por una fracción propia toma una parte de la cantidad. La mitad de una mitad es un cuarto, así que 0.5 × 0.5 = 0.25. Un multiplicador mayor que 1 hace mayor el producto.",
          "Con decimales, multiplica las cifras como números enteros y cuenta el total de cifras decimales de los factores para colocar la coma. Después comprueba el tamaño. En 0.4 × 0.6, cuatro por seis es 24 y dos cifras decimales dan 0.24, que es menor que 0.4 como se esperaba. Una estimación detecta una coma mal colocada antes de aceptarla.",
        ],
        keyTerms: ["multiplicador", "cifras decimales", "estimación"],
        question: "¿Qué producto tiene que ser menor que 0.4?",
        choices: [
          c("0.4 × 0.6", true, "El multiplicador 0.6 es menor que 1, así que tomar seis décimas de 0.4 da un producto menor que 0.4."),
          c("0.4 × 1.5", false, "El multiplicador 1.5 es mayor que 1, así que el producto es mayor que 0.4."),
          c("0.4 × 2", false, "Multiplicar por 2 duplica 0.4, así que el producto es mayor."),
          c("0.4 × 1.2", false, "El multiplicador 1.2 es mayor que 1, así que el producto es mayor que 0.4."),
        ],
        why: "Un multiplicador menor que 1 toma una parte del otro factor y hace menor el producto.",
        rule: "Multiplicar por un número menor que 1 hace que el producto sea menor que el otro factor, mientras que multiplicar por un número mayor que 1 lo hace mayor.",
        formula: {
          notation:
            "0.4 × 0.6:\n4 × 6 = 24\n1 + 1 = 2 cifras decimales\n0.4 × 0.6 = 0.24\n0.24 < 0.4 porque 0.6 < 1\n0.5 × 0.5 = 0.25",
          meaning:
            "Las cifras decimales de los factores se suman. La comprobación de tamaño usa el multiplicador: por debajo de 1 encoge el otro factor, por encima de 1 lo agranda.",
          example:
            "La mitad de una mitad es un cuarto, así que 0.5 × 0.5 = 0.25, que es menor que los dos factores. Multiplicar 0.5 por 2 da 1, que es mayor.",
        },
        quickGo: q("Sin calcular, ¿0.7 × 0.8 es más o menos que 0.7?", [
          c("Menos", true, "El multiplicador 0.8 es menor que 1, así que 0.7 × 0.8 toma ocho décimas de 0.7 y es menor que 0.7."),
          c("Más", false, "Un multiplicador menor que 1 toma una parte del número. No lo aumenta."),
          c("Igual", false, "Multiplicar por 0.8 cambia la cantidad salvo que el otro factor sea cero."),
          c("No se puede decidir sin calcular", false, "Compara el multiplicador con 1: 0.8 es menor que 1, lo que decide la dirección."),
        ]),
      },
    ],
    summary: [
      "¿Puedes describir la multiplicación como grupos iguales y nombrar los factores y el producto?",
      "¿Puedes separar un número por valor posicional para multiplicar?",
      "¿Puedes explicar por qué el producto parcial de las decenas se desplaza una columna a la izquierda?",
      "¿Puedes predecir si un producto será mayor o menor antes de calcular?",
    ],
  },
};
