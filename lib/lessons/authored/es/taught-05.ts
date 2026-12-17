import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SPANISH_TAUGHT_05: Record<string, TaughtLesson> = {
  "order-ops": {
    hook:
      "Dos personas leen la misma expresión: 2 + 3 × 4. Una obtiene 20 y la otra 14. Ninguna cometió un error aritmético. No están de acuerdo sobre qué operación se hace primero, y una expresión escrita no tiene tono de voz que lo aclare.",
    why:
      "Una jerarquía de las operaciones acordada permite que todos los lectores obtengan el mismo valor. La multiplicación va antes que la suma porque un producto ya es una cantidad. Los paréntesis permiten que un problema diga qué cantidad quiere decir. Conocer la jerarquía y el motivo permite leer, evaluar y construir expresiones con seguridad.",
    sections: [
      {
        heading: "Una expresión debe significar una sola cosa",
        paragraphs: [
          "Una expresión con más de una operación necesita una lectura acordada. La jerarquía de las operaciones es ese acuerdo. Sin ella, 2 + 3 × 4 se podría leer de izquierda a derecha como 5 × 4 = 20, o con el producto primero como 2 + 12 = 14. Las calculadoras y las hojas de cálculo siguen la misma jerarquía acordada.",
          "La multiplicación se une con más fuerza porque un producto es una cantidad. Tres por cuatro es doce, formado por cuatro grupos de tres. El 2 de delante se suma a esa cantidad entera una vez. Leer de izquierda a derecha trata el 3 como algo que sumar antes de multiplicar, lo que cambia la expresión.",
        ],
        keyTerms: ["jerarquía de las operaciones", "operación", "producto"],
        question: "¿Cuál es el valor de 2 + 3 × 4?",
        choices: [
          c("14", true, "Multiplica primero: 3 × 4 = 12, y después suma 2 para obtener 14."),
          c("20", false, "Esto suma 2 + 3 primero. La multiplicación va antes que la suma, así que 3 × 4 debe hacerse primero."),
          c("24", false, "Esto multiplica todos los números. Solo se multiplican 3 y 4, y después se suma 2."),
          c("9", false, "Esto suma 2 + 3 y después suma 4. La expresión contiene un signo de multiplicación."),
        ],
        why: "El producto 3 × 4 es una cantidad de 12, y el 2 se le suma una vez.",
        rule: "Una expresión tiene un solo valor acordado: haz la multiplicación antes que la suma porque un producto es una sola cantidad.",
        formula: {
          notation: "2 + 3 × 4\n= 2 + 12\n= 14\n(2 + 3) × 4 = 20",
          meaning:
            "La multiplicación se calcula primero. Un paréntesis cambiaría qué parte se trata como una sola cantidad.",
          example:
            "Para 4 + 3 × 5, multiplica 3 × 5 = 15 y suma 4 para obtener 19. Con paréntesis, (4 + 3) × 5 = 35.",
        },
        quickGo: q("¿Cuánto es 5 + 2 × 6?", [
          c("17", true, "Multiplica 2 × 6 = 12 primero y después suma 5 para obtener 17."),
          c("42", false, "Esto suma 5 + 2 = 7 primero y después multiplica por 6. La multiplicación debe ir primero."),
          c("30", false, "Esto multiplica 5 × 6 e ignora el 2. El producto es 2 × 6 = 12, y después se suma 5."),
          c("12", false, "Esto calcula 2 × 6 pero olvida sumar el 5."),
        ]),
      },
      {
        heading: "Paréntesis, luego potencias, luego multiplicar y dividir",
        paragraphs: [
          "La jerarquía es: primero paréntesis, después potencias (también llamadas índices), después multiplicación y división, y después suma y resta. Trabaja dentro de los paréntesis más internos primero. La multiplicación y la división comparten el mismo rango, así que cuando aparecen las dos, trabaja de izquierda a derecha. La suma y la resta también comparten rango y se hacen de izquierda a derecha.",
          "Una potencia es una forma corta de escribir una multiplicación repetida. En 2³, la base es 2 y el exponente 3 significa 2 × 2 × 2 = 8. Calcula la potencia antes de multiplicar el resultado por lo que la rodea. La división y la multiplicación comparten rango, así que 12 ÷ 3 × 2 = 4 × 2 = 8, no 2; la división se aplica solo al número que está justo después.",
        ],
        keyTerms: ["paréntesis", "potencia", "base", "de izquierda a derecha"],
        question: "¿Cuánto es 3 + 2³ × 2?",
        choices: [
          c("19", true, "La potencia 2³ = 8. Después 8 × 2 = 16, y 3 + 16 = 19."),
          c("22", false, "Esto suma 3 + 8 = 11 primero y después lo duplica. La multiplicación va antes que la suma."),
          c("16", false, "Esto calcula 2³ × 2 = 16 pero deja fuera el 3."),
          c("11", false, "Esto calcula 3 + 2³ = 11 pero no multiplica por el 2 del final."),
        ],
        why: "Haz la potencia primero, después la multiplicación y después la suma.",
        rule: "Trabaja por paréntesis, potencias, multiplicación y división, y después suma y resta, usando de izquierda a derecha solo para operaciones del mismo rango.",
        formula: {
          notation:
            "3 + 2³ × 2\n= 3 + 8 × 2\n= 3 + 16\n= 19\n36 ÷ (2 + 4) × 3 = 36 ÷ 6 × 3 = 6 × 3 = 18",
          meaning:
            "La potencia se evalúa antes que la multiplicación, y el paréntesis antes que la división. Las operaciones del mismo rango se hacen de izquierda a derecha.",
          example:
            "Dentro de 36 ÷ (2 + 4) × 3, el paréntesis da 6. Después 36 ÷ 6 = 6 y 6 × 3 = 18.",
        },
        quickGo: q("Calcula 20 ÷ 5 × 2.", [
          c("8", true, "La división y la multiplicación tienen el mismo rango, así que trabaja de izquierda a derecha: 20 ÷ 5 = 4, y después 4 × 2 = 8."),
          c("2", false, "Esto multiplica 5 × 2 primero. La división y la multiplicación comparten rango, así que divide primero desde la izquierda."),
          c("4", false, "Esto divide 20 entre 5 y se detiene. La expresión todavía tiene un × 2 que aplicar."),
          c("40", false, "Esto multiplica por 2 antes de dividir entre 5. De izquierda a derecha, la división va primero."),
        ]),
      },
      {
        heading: "Puedes añadir paréntesis, no solo obedecerlos",
        paragraphs: [
          "Se pueden añadir paréntesis para decir qué parte de una expresión es una cantidad. Los mismos números pueden dar valores distintos con distinta agrupación: 3 + 4 × 5 = 23, mientras que (3 + 4) × 5 = 35. Los paréntesis son una herramienta para expresar la agrupación que quieres, no solo una regla que obedecer.",
          "Para elegir dónde van los paréntesis, trabaja hacia atrás desde el valor objetivo. En 8 + 2 × 5, el valor sin paréntesis es 18. Para llegar a 50, la suma debe agruparse primero: (8 + 2) × 5. Después de escribir un paréntesis, puedes sustituir los números de vuelta para comprobar que el valor es el que querías.",
        ],
        keyTerms: ["paréntesis", "sustituir", "agrupación"],
        question: "¿Dónde deben ir los paréntesis para que 3 + 4 × 5 sea igual a 35?",
        choices: [
          c("(3 + 4) × 5", true, "El paréntesis da 7, y 7 × 5 = 35."),
          c("3 + (4 × 5)", false, "Esto pone paréntesis en la multiplicación, que ya se hace primero, así que el valor sigue siendo 23."),
          c("(3 + 4 × 5)", false, "Envolver toda la expresión no añade una agrupación nueva. La multiplicación sigue yendo primero y el valor es 23."),
          c("No hacen falta paréntesis", false, "Sin paréntesis, 4 × 5 va primero y el valor es 23, no 35."),
        ],
        why: "Agrupar 3 + 4 primero da 7, y multiplicar por 5 da el objetivo 35.",
        rule: "Los paréntesis fijan qué parte de una expresión es una cantidad, y trabajar hacia atrás desde un objetivo muestra dónde van.",
        formula: {
          notation:
            "3 + 4 × 5 = 23\n(3 + 4) × 5 = 7 × 5 = 35\n6 + 2 × 3 = 12\n(6 + 2) × 3 = 8 × 3 = 24",
          meaning:
            "Mover un paréntesis cambia la agrupación sin cambiar los números. La parte agrupada se evalúa primero.",
          example:
            "Los números 6, 2 y 3 dan 12 sin paréntesis y 24 con paréntesis alrededor de la suma. Los números no cambiaron; la agrupación sí.",
        },
        quickGo: q("Inserta paréntesis para que 8 + 2 × 5 sea igual a 50.", [
          c("(8 + 2) × 5", true, "El paréntesis da 10, y 10 × 5 = 50."),
          c("8 + (2 × 5)", false, "Esto pone paréntesis en la multiplicación, que ya se hace primero. El valor sigue siendo 18."),
          c("(8 + 2 × 5)", false, "Poner paréntesis a toda la expresión no cambia nada. La multiplicación sigue yendo primero, lo que da 18."),
          c("No hacen falta paréntesis", false, "Sin paréntesis el valor es 8 + 10 = 18, no 50."),
        ]),
      },
    ],
    summary: [
      "¿Puedes explicar por qué la multiplicación va antes que la suma?",
      "¿Puedes seguir paréntesis, potencias, multiplicación y división, y después suma y resta?",
      "¿Puedes trabajar de izquierda a derecha dentro de un mismo rango?",
      "¿Puedes añadir paréntesis para llegar a un valor objetivo y comprobar el resultado?",
    ],
  },

  "indices-intro": {
    hook:
      "Una hoja de papel tiene unos 0.1 mm de grosor. Dóblala por la mitad diez veces. ¿Tendría la pila 10 × 2 = 20 capas de grosor, o mucho más?",
    why:
      "Un índice es una forma abreviada de escribir una multiplicación repetida, no una operación nueva. Las leyes de los índices salen de contar copias de la misma base, y se extienden al índice cero, a los negativos y a los fraccionarios.",
    sections: [
      {
        heading: "El índice cuenta copias. No multiplica.",
        paragraphs: [
          "El símbolo aⁿ significa n copias de a multiplicadas entre sí. En a⁵ = a × a × a × a × a, a es la base, el número que se multiplica, y 5 es el índice, también llamado exponente. El índice cuenta copias; no es un multiplicador, así que 3⁴ = 3 × 3 × 3 × 3 = 81, no 3 × 4 = 12.",
          "Las potencias crecen rápido: 2¹⁰ = 1024, no 20, y duplicar el índice eleva al cuadrado el valor. La notación aparece en unidades como 5² = 25 cm² para el área y 5³ = 125 cm³ para el volumen. En álgebra, x · x · x = x³. Un coeficiente es el número que multiplica la parte literal, así que 2x³ significa 2 × x³, mientras que (2x)³ = 8x³ porque el paréntesis incluye el 2 en la potencia.",
        ],
        keyTerms: ["base", "índice", "coeficiente"],
        question: "¿Cuánto es 3⁴?",
        choices: [
          c("81", true, "3⁴ = 3 × 3 × 3 × 3 = 81. El índice cuenta cuatro copias de la base 3."),
          c("12", false, "Esto multiplica la base por el índice: 3 × 4. El índice cuenta copias, así que la respuesta es 81."),
          c("64", false, "64 es 4³, no 3⁴. La base es 3 y el índice es 4."),
          c("27", false, "27 es 3³, una copia menos de 3. 3⁴ necesita cuatro copias, lo que da 81."),
        ],
        why: "3⁴ significa cuatro copias de 3 multiplicadas, y 3 × 3 × 3 × 3 = 81.",
        rule: "Un índice cuenta cuántas copias de la base se multiplican entre sí, no por cuánto se multiplica la base.",
        formula: {
          notation:
            "3⁴ = 3 × 3 × 3 × 3 = 81\n2x³ = 2 × x³\n(2x)³ = 2³ × x³ = 8x³\n5² = 25 cm² y 5³ = 125 cm³",
          meaning:
            "El número elevado cuenta copias de la base. Un coeficiente fuera de la potencia multiplica la potencia; un paréntesis mete el coeficiente dentro de la potencia.",
          example:
            "Con x = 2, 2x³ = 2 × 8 = 16, mientras que (2x)³ = 4³ = 64. El paréntesis cambia qué número se eleva al cubo.",
        },
        quickGo: q("¿Cuánto es 2⁵?", [
          c("32", true, "2⁵ = 2 × 2 × 2 × 2 × 2 = 32, cinco copias de 2 multiplicadas."),
          c("10", false, "Esto multiplica 2 por 5. El índice cuenta cinco copias de 2, lo que da 32."),
          c("25", false, "25 es 5², no 2⁵. La base es 2 y se multiplica cinco veces."),
          c("64", false, "64 es 2⁶, seis copias de 2. 2⁵ tiene cinco copias, lo que da 32."),
        ]),
      },
      {
        heading: "Multiplicar suma las cuentas. Dividir las resta.",
        paragraphs: [
          "Escribir a² × a³ como (a × a)(a × a × a) muestra cinco copias de a, así que a² × a³ = a⁵. Esta ley de los índices para la multiplicación suma los índices y solo funciona con potencias de la misma base: 2³ × 2² = 2⁵, pero 2³ × 3² no puede convertirse en una sola potencia porque las copias son de números distintos.",
          "La división cancela copias: a⁵ ÷ a² = a³, así que aᵐ ÷ aⁿ = aᵐ⁻ⁿ para una base distinta de cero. Los coeficientes se manejan aparte de las potencias: 3a² × 4a³ = 12a⁵ y 8x⁵ ÷ 2x² = 4x³. Una potencia de una potencia es otra ley: (a²)³ significa tres grupos de dos copias, así que (aᵐ)ⁿ = aᵐⁿ.",
        ],
        keyTerms: ["ley de los índices", "potencia", "misma base"],
        question: "¿Cuánto es a² × a³?",
        choices: [
          c("a⁵", true, "Multiplicar potencias de la misma base suma los índices: 2 + 3 = 5."),
          c("a⁶", false, "Esto multiplica los índices. Esa es la regla de una potencia de una potencia, no de una multiplicación."),
          c("a¹", false, "Esto resta los índices, que es la ley de la división, no de la multiplicación."),
          c("2a⁵", false, "No aparece ningún coeficiente en el producto. a² × a³ es simplemente a⁵."),
        ],
        why: "Escribe las copias: dos copias seguidas de tres copias forman cinco copias, así que los índices se suman.",
        rule: "Multiplica potencias de la misma base sumando los índices, divide restándolos y eleva una potencia a otra potencia multiplicando los índices.",
        formula: {
          notation:
            "a² × a³ = (a × a)(a × a × a) = a⁵\na⁵ ÷ a² = a³\n(a²)³ = a⁶\n3a² × 4a³ = 12a⁵\n8x⁵ ÷ 2x² = 4x³",
          meaning:
            "La multiplicación junta grupos de copias, así que las cuentas se suman. La división cancela copias, así que las cuentas se restan. Una potencia de una potencia forma varios grupos, así que las cuentas se multiplican.",
          example:
            "Con a = 2, a² × a³ = 4 × 8 = 32 = 2⁵, no 2⁶ = 64. Sustituir muestra que sumar los índices es correcto para la multiplicación.",
        },
        quickGo: q("Simplifica 5⁴ × 5³ como una sola potencia.", [
          c("5⁷", true, "La base 5 es la misma, así que suma los índices: 4 + 3 = 7."),
          c("5¹²", false, "Esto multiplica los índices. La multiplicación suma las cuentas de copias, lo que da 5⁷."),
          c("5¹", false, "Esto resta los índices, la regla de la división. La multiplicación da 5⁷."),
          c("10⁷", false, "La base sigue siendo 5 al multiplicar potencias de 5. Solo cambia el índice."),
        ]),
      },
      {
        heading: "Los índices cero y negativos siguen el patrón.",
        paragraphs: [
          "Para cualquier base distinta de cero, a⁰ = 1. Divide aⁿ entre aⁿ: la ley de la división da a⁰, mientras que el valor es el mismo número dividido por sí mismo, que es 1. Por ejemplo 5³ ÷ 5³ = 125 ÷ 125 = 1, así que 5⁰ = 1. Cero elevado a cero no está definido, porque dividir entre cero no tiene sentido.",
          "Un índice negativo significa un recíproco: a⁻ⁿ = 1/aⁿ para una base distinta de cero. La ley de la división da 2² ÷ 2⁵ = 2⁻³, y la misma división es 4 ÷ 32 = 1/8, así que 2⁻³ = 1/8. Las potencias descendentes 32, 16, 8, 4, 2, 1, 1/2, 1/4 muestran que cada término se divide por la mitad. Un índice negativo mueve la potencia debajo de la barra de fracción; no hace negativo el valor.",
        ],
        keyTerms: ["no está definido", "recíproco", "índice negativo"],
        question: "¿Cuánto es 2⁻³?",
        choices: [
          c("1/8", true, "Un índice negativo significa el recíproco: 2⁻³ = 1/2³ = 1/8."),
          c("−8", false, "El índice negativo indica una división, no un signo negativo. 2⁻³ = 1/8."),
          c("−6", false, "Esto multiplica 2 por −3. Un índice negativo significa recíproco, así que la respuesta es 1/8."),
          c("6", false, "Esto multiplica 2 por 3 e ignora el índice negativo. 2⁻³ = 1/8."),
        ],
        why: "Un índice negativo significa 1 sobre la potencia positiva: 1/2³ = 1/8.",
        rule: "Para cualquier base distinta de cero, a⁰ = 1 y a⁻ⁿ = 1/aⁿ, así que un índice negativo significa un recíproco y no un valor negativo.",
        formula: {
          notation:
            "aⁿ ÷ aⁿ = a⁰ = 1\n5³ ÷ 5³ = 125 ÷ 125 = 1\n2² ÷ 2⁵ = 2⁻³ = 4 ÷ 32 = 1/8\n2⁻³ = 1/2³ = 1/8",
          meaning:
            "Dividir potencias iguales da índice cero, que debe valer 1. Continuar la resta por debajo de cero da un índice negativo, que significa un recíproco.",
          example:
            "Las potencias de 2 descienden: 32, 16, 8, 4, 2, 1, 1/2, 1/4. Cada paso divide por 2, así que 2⁻¹ = 1/2 y 2⁻² = 1/4; los valores siguen siendo positivos.",
        },
        quickGo: q("¿Cuánto es 4⁻²?", [
          c("1/16", true, "4⁻² = 1/4² = 1/16. El índice negativo toma el recíproco del cuadrado."),
          c("−16", false, "El índice es negativo, pero el valor es positivo: 1/4² = 1/16."),
          c("−8", false, "Esto multiplica 4 por −2. Un índice negativo significa recíproco, no multiplicación."),
          c("1/8", false, "8 es 2³, no 4². 4² = 16, así que 4⁻² = 1/16."),
        ]),
      },
      {
        heading: "Un índice fraccionario es una raíz. Quedan dos trampas.",
        paragraphs: [
          "Un índice fraccionario significa una raíz. Si a¹⁄² × a¹⁄² = a¹, entonces a¹⁄² multiplicado por sí mismo da a, así que a¹⁄² = √a para a ≥ 0. En general aᵐ⁄ⁿ = (ⁿ√a)ᵐ: el denominador del índice fraccionario da la raíz y el numerador da la potencia. Por ejemplo 16³⁄⁴ = (⁴√16)³ = 2³ = 8 y 27²⁄³ = (³√27)² = 3² = 9. Un índice fraccionario no significa multiplicar por la fracción.",
          "Quedan dos trampas. Primera, una potencia pertenece solo a su base: 2x³ significa 2 × x³, mientras que (2x)³ = 8x³. Segunda, no uses una ley de multiplicación con una suma: a² × a³ = a⁵, pero a² + a³ no es a⁵. Sustituir significa poner un número pequeño en lugar de la letra y calcular los dos lados; una regla que falla en a = 2 no es una regla.",
        ],
        keyTerms: ["raíz", "índice fraccionario", "sustituir"],
        question: "¿Cuánto es 16¹⁄²?",
        choices: [
          c("4", true, "Un índice de un medio significa la raíz cuadrada, y √16 = 4 porque 4 × 4 = 16."),
          c("8", false, "Esto divide 16 por la mitad. Un índice de un medio significa la raíz cuadrada, no la mitad del número."),
          c("256", false, "Esto eleva 16 al cuadrado. Elevar a la potencia 2 es distinto del índice 1/2; √16 = 4."),
          c("32", false, "Esto duplica 16. El índice 1/2 pide la raíz cuadrada, que es 4."),
        ],
        why: "El índice 1/2 significa la raíz cuadrada, y 4 × 4 = 16, así que 16¹⁄² = 4.",
        rule: "Un índice fraccionario toma una raíz (el denominador) y una potencia (el numerador), y sustituir un número pequeño comprueba cualquier afirmación sobre índices.",
        formula: {
          notation:
            "a¹⁄² = √a\naᵐ⁄ⁿ = (ⁿ√a)ᵐ\n16³⁄⁴ = (⁴√16)³ = 2³ = 8\n27²⁄³ = (³√27)² = 3² = 9",
          meaning:
            "El denominador del índice fraccionario dice qué raíz hay que tomar, y el numerador dice qué potencia aplicar. Tomar la raíz primero mantiene pequeños los números.",
          example:
            "16³⁄⁴ es 8, no 16 × 3/4 = 12. Toma la raíz cuarta de 16 para obtener 2 y después eleva 2 al cubo para obtener 8.",
        },
        quickGo: q("¿Cuánto es 81¹⁄²?", [
          c("9", true, "Un índice de un medio significa la raíz cuadrada, y 9 × 9 = 81, así que 81¹⁄² = 9."),
          c("40.5", false, "Esto divide 81 por la mitad. Un índice fraccionario significa una raíz, no multiplicar por la fracción."),
          c("162", false, "Esto duplica 81. El índice 1/2 pide la raíz cuadrada, que es 9."),
          c("6,561", false, "Esto eleva 81 al cuadrado. El índice 1/2 toma la raíz cuadrada, lo que da 9."),
        ]),
      },
    ],
    summary: [
      "¿Puedes explicar un índice como una cuenta de factores repetidos y evaluar una potencia?",
      "¿Puedes usar las leyes de multiplicación, división y potencia para la misma base y decir por qué funcionan?",
      "¿Puedes explicar por qué a⁰ = 1 y por qué un índice negativo da un recíproco?",
      "¿Puedes calcular un índice fraccionario como una raíz y una potencia?",
      "¿Puedes detectar una potencia mal colocada o una ley mal aplicada y comprobarlo sustituyendo?",
    ],
  },
};
