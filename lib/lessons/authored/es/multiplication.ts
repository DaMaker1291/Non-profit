import type { AuthoredLesson } from "../../../lesson-contract";

// Draft Spanish translation of the English multiplication lesson.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "multiplication",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Matemáticas, número: multiplicación y métodos escritos",
    level: "De 2.º ciclo de Primaria a 2.º de ESO",
    note: "Objetivo redactado a partir del contenido oficial de la asignatura; no se reproduce texto de la especificación.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Multiplicar un número de dos cifras por un número de una cifra. Separarlo por valor posicional.",
      evidence:
        "El alumno calcula 23 multiplicado por 4 como 92 haciendo veinte por cuatro y tres por cuatro por separado, en lugar de contar veintitrés cuatro veces.",
    },
    {
      statement: "Multiplicar dos números de dos cifras. Empezar el segundo producto parcial una columna a la izquierda.",
      evidence:
        "El alumno calcula 23 multiplicado por 14 como 322 y explica por qué el segundo producto parcial es 230 y no 23.",
    },
    {
      statement: "Decir cuándo la multiplicación hace un número menor. Predecir el tamaño de un producto antes de calcularlo.",
      evidence:
        "El alumno dice que multiplicar por un número menor que uno toma una parte de la cantidad, así que 0.5 multiplicado por 0.5 es 0.25 y no 2.5.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "addition"],
    check: [
      {
        id: "d1",
        question: "En 23, ¿cuánto vale el 2?",
        answer: "Veinte, porque está en la columna de las decenas.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "Si mueves una cifra una columna a la izquierda, ¿qué pasa con su valor?",
        answer: "Se vuelve diez veces mayor, por eso un producto parcial se desplaza una columna.",
        targets: ["place-value"],
      },
      {
        id: "d3",
        question: "¿Cuánto es 7 multiplicado por 8, y cuánto es 230 más 92?",
        answer:
          "56 y 322. El método supone las tablas de multiplicar y la suma en columna, en lugar de enseñarlas otra vez. Si 7 por 8 no está seguro, constrúyelo como cinco por ocho más dos por ocho. Si 230 más 92 no está seguro, suma primero las decenas y las unidades por columnas; las dos rutas vuelven al mismo producto.",
        targets: [],
      },
      {
        id: "d4",
        question: "¿Cuánto es 20 más 3?",
        answer:
          "23. La separación de 23 en 20 y 3 es el paso que usa el método. Si no es evidente, muéstralo con dos decenas y tres unidades, y luego vuelve a unirlas.",
        targets: ["addition"],
      },
    ],
  },

  introduction: {
    hook:
      "Una sala tiene catorce filas de veintitrés sillas. Nadie cuenta todas las sillas. Los asientos forman un rectángulo. Puedes cortar el rectángulo en piezas fáciles de contar. Diez filas de veintitrés, y cuatro filas de veintitrés.",
    why:
      "La multiplicación une grupos iguales. Los métodos escritos cortan un rectángulo en piezas que ya conoces. Por eso importa aquí el valor posicional. Puedes separar la respuesta en una parte de decenas y una parte de unidades. Después sumas las partes. Esto también explica por qué multiplicar puede hacer un número menor. La lección necesita dos habilidades anteriores: las tablas de multiplicar y la suma en columnas. La tercera pregunta inicial las comprueba. Si falta alguna, nombra un camino de vuelta.",
  },

  explanation: [
    {
      heading: "La multiplicación une grupos iguales",
      paragraphs: [
        "La multiplicación es una forma rápida de combinar grupos iguales. Cuatro grupos de tres forman doce. Cada grupo tiene exactamente la misma cantidad. La suma repetida da aquí el mismo total. Tres más tres más tres más tres es doce. Siete respondería a cuatro más tres. Esa es otra pregunta. Un array es otra imagen de lo mismo. Imagina cuatro filas con tres fichas en cada fila. El producto es el número total de fichas. Aquí el producto es doce.",
        "Las tablas de multiplicar guardan estos hechos. Saber que seis por siete son cuarenta y dos ahorra tiempo después. Puedes factorizar, estimar y ver patrones rápido. No reconstruyes cada producto desde cero. Un hecho recordado libera tu atención para el método escrito. Los factores son los números que multiplicas juntos. En cuatro por tres, los factores son cuatro y tres. Cambiar su orden deja la respuesta igual. Eso se llama propiedad conmutativa.",
      ],
    },
    {
      heading: "Separar por valor posicional",
      paragraphs: [
        "Veintitrés por cuatro parece difícil al principio. Veintitrés no es un hecho que las tablas guarden. Así que descomponlo en veinte y tres. Descomponer significa separar por valor posicional. Cuatro grupos de veinte forman ochenta. Cuatro grupos de tres forman doce. Ochenta más doce forman noventa y dos. La separación es justa porque las partes vuelven a formar veintitrés. Cada parte recibe el mismo multiplicador, cuatro. La propiedad distributiva justifica este paso.",
        "El método de la cuadrícula dibuja la misma separación como un rectángulo. Imagina un rectángulo de veintitrés de largo y cuatro de ancho, cortado en dos. Un bloque es veinte por cuatro, que contiene ochenta. El otro es tres por cuatro, que contiene doce. Sumar los dos bloques da noventa y dos. La multiplicación corta escribe el mismo trabajo en columnas. Cuando cuatro por tres da doce, el doce desborda la columna de las unidades. Diez unidades se convierten en una decena, así que se lleva una. Después esa decena se suma a la columna de las decenas. Llevar funciona porque diez unidades equivalen a una decena. Es un intercambio, no una regla mágica. El método de la cuadrícula supone que cada cifra conserva su valor posicional. Esa suposición trata veinte como dos decenas, no como un dos.",
      ],
    },
    {
      heading: "El segundo producto parcial se mueve una columna a la izquierda",
      paragraphs: [
        "Ahora multiplica veintitrés por catorce. Imagina catorce filas de veintitrés sillas. Corta las catorce filas en diez filas y cuatro filas. Diez filas de veintitrés forman doscientas treinta. Cuatro filas forman noventa y dos, como antes. Suma las partes: doscientas treinta más noventa y dos es trescientas veintidós. Estas dos piezas son los productos parciales. El 1 de catorce vale diez, no uno. Por eso el segundo producto parcial se desplaza una columna a la izquierda. Escribir veintitrés sin el desplazamiento es el error clásico. Trata una decena como una unidad.",
        "Una cuadrícula completa para veintitrés por catorce muestra cuatro bloques. Son diez por veinte, diez por tres, cuatro por veinte y cuatro por tres. Sus valores son doscientos, treinta, ochenta y doce. El total es otra vez trescientos veintidós. El orden de los factores no cambia el producto. Ocho por cinco es igual a cinco por ocho, los dos cuarenta. El modelo de área supone que los lados conservan una longitud constante. También supone que los bloques encajan sin huecos ni solapes.",
      ],
    },
    {
      heading: "Predecir el tamaño antes de calcular",
      paragraphs: [
        "La multiplicación no siempre hace un número más grande. Multiplicar por un número menor que uno toma una fracción de la cantidad. La mitad de una mitad es un cuarto, así que 0.5 por 0.5 es 0.25. Eso es cuatro veces menor que 0.5 por 2. El método escrito sigue valiendo. Multiplica las cifras como números enteros y después coloca la coma decimal. Cuenta los lugares decimales de los dos factores para colocarla. Cinco décimas por cinco décimas tiene dos lugares decimales en su respuesta. Una estimación rápida detecta una coma mal colocada. Cuarenta por treinta es mil doscientos, así que una respuesta de cuatro cifras encaja. El mismo principio vale para la multiplicación larga con decimales.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "Un producto de dos cifras separado por valor posicional. La llevada queda escrita.",
      notation: "23 × 4 = (20 × 4) + (3 × 4) = 80 + 12 = 92",
      caption:
        "El rectángulo se separa en veinte por cuatro y tres por cuatro. El doce de las unidades forma una decena. Esa decena pasa a la columna de las decenas.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Un rectángulo de catorce de ancho y veintitrés de alto. Las decenas y las unidades de cada número lo cortan en cuatro bloques.",
      notation: "(10 + 4) × (20 + 3) = 200 + 30 + 80 + 12",
      caption:
        "Cuatro bloques, cuatro productos parciales. El bloque de 200 es el que representa la fila desplazada.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body:
        "Cuatro saltos de veintitrés. Agrúpalos como cuatro saltos de veinte y cuatro saltos de tres.",
      notation: "4 × 20 = 80; 4 × 3 = 12; 80 + 12 = 92",
      caption:
        "Los saltos no son cuatro saltos de 23 dibujados a escala. Son los mismos cuatro grupos, separados por valor posicional. Cuatro veintes llegan a ochenta. Cuatro treses añaden doce. Las partes se reúnen en noventa y dos.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Calcula 23 multiplicado por 4.",
      steps: [
        {
          move: "Separa 23 en 20 y 3 antes de multiplicar.",
          why:
            "Veintitrés no es un hecho que sepas de memoria. Veinte y tres sí. La separación convierte un producto difícil en dos fáciles.",
        },
        {
          move: "Multiplica cada parte por 4. Veinte por cuatro da 80. Tres por cuatro da 12.",
          why:
            "Las dos partes reciben el mismo 4. Juntas forman el número entero. Multiplicar solo una parte respondería a otra pregunta.",
        },
        {
          move: "Suma las partes: 92. Lleva la decena del 12 a la columna de las decenas.",
          why:
            "Ochenta y doce forman noventa y dos. La decena dentro del doce es la razón por la que el método anota una llevada. No escribe doce en la columna de las unidades.",
        },
      ],
      answer: "92",
    },
    {
      id: "w2",
      prompt: "Calcula 23 multiplicado por 14.",
      steps: [
        {
          move: "Separa 14 en 10 y 4. Multiplica 23 por cada parte.",
          why:
            "Catorce filas de veintitrés son diez filas más cuatro filas. La separación mantiene cada producto lo bastante pequeño para estar seguro.",
        },
        {
          move: "Cuatro filas dan 92. Diez filas dan 230. Multiplicar por diez mueve cada cifra una columna a la izquierda.",
          why:
            "El 1 de 14 está en la columna de las decenas. Multiplica por diez, no por uno. Ese desplazamiento es la razón por la que la segunda fila empieza una columna a la izquierda.",
        },
        {
          move: "Suma los dos productos parciales. 230 más 92 es 322.",
          why:
            "Las dos partes son las dos piezas de un rectángulo. Su total es el número de sillas. Escribir 23 en lugar de 230 pierde doscientas.",
        },
      ],
      answer: "322",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "La segunda línea del método escrito es el producto de las unidades escrito otra vez.",
      whyItFails:
        "La segunda fila se multiplica por la cifra de las decenas. Así que cada cifra de esa fila es diez veces mayor. Veintitrés por el 1 de catorce es doscientas treinta. No es veintitrés. Omitir el desplazamiento pierde doscientas. Entonces 23 por 14 da 115, aproximadamente un tercio de la respuesta verdadera.",
      correction:
        "Escribe un cero en la columna de las unidades de la segunda fila. O empieza la fila una columna a la izquierda. Di en voz alta que la fila cuenta decenas. La colocación es la matemática. No es una elección de maquetación.",
      contrast: {
        wrong: "23 × 14 = 23 + 92 = 115",
        right: "23 × 14 = 230 + 92 = 322",
      },
    },
    {
      id: "m2",
      belief: "Multiplicar siempre hace un número más grande. Así que un producto debe ser mayor que los dos factores.",
      whyItFails:
        "La multiplicación hace crecer una cantidad solo cuando el multiplicador es mayor que uno. La mitad de una mitad es un cuarto. Así que 0.5 por 0.5 es 0.25. Eso es menor que cualquiera de los dos factores. Un factor es uno de los números que multiplicas. Quien piensa lo contrario acepta una coma en el sitio equivocado. 2.5 encaja con la expectativa. 0.25 no.",
      correction:
        "Predice el tamaño antes de calcular. Dos décimas de tres décimas deben ser menos que tres décimas. Si las cifras dan una respuesta mayor, la coma está en el sitio equivocado. La predicción lo detecta.",
      contrast: {
        wrong: "0.5 × 0.5 = 2.5, porque multiplicar hace mayores los números",
        right: "0.5 × 0.5 = 0.25, porque la mitad de una mitad es un cuarto",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Calcula 68 multiplicado por 7.",
      hint: "Separa 68 en 60 y 8, después multiplica cada parte por 7.",
      answer: "476, porque 60 por 7 son 420 y 8 por 7 son 56",
      feedback: {
        correct: "Separar por valor posicional mantuvo los dos productos dentro de las tablas.",
        incorrect: "Sesenta por siete da 420 y ocho por siete da 56; sumarlos da 476.",
      },
    },
    {
      id: "p2",
      prompt: "Calcula 34 × 12. Di por qué la segunda fila empieza una columna a la izquierda.",
      hint: "Doce es diez y dos. Multiplica por cada parte y alinea los resultados por valor posicional.",
      answer: "408, porque 34 decenas son 340 y 34 doses son 68",
      feedback: {
        correct: "Colocaste el producto de las decenas donde corresponde su valor.",
        incorrect: "El 1 de 12 vale diez, así que 34 por él es 340, no 34.",
      },
    },
    {
      id: "p3",
      prompt: "Sin calcular, decide si 0.4 multiplicado por 0.6 es más o menos que 0.4.",
      hint: "El multiplicador es menor que uno, así que pregunta qué fracción de 0.4 estás tomando.",
      answer: "Menos, porque seis décimas de 0.4 son una parte de 0.4",
      feedback: {
        correct: "La predicción es la comprobación que detecta una coma mal colocada.",
        incorrect: "Estás tomando seis décimas de 0.4, que debe ser menor que 0.4.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcula 36 multiplicado por 17.",
      modelAnswer: "612",
      marking: [
        "Multiplica por la cifra de las decenas como decenas, desplazando el producto una columna a la izquierda: 36 decenas son 360, no 36.",
        "Suma los dos productos parciales: 360 más 252 es igual a 612.",
      ],
      check: { accepted: ["612"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un alumno calcula 23 multiplicado por 14 como 115: escribe 23 y después 92 en la línea siguiente y suma. Explica el error y da la respuesta correcta.",
      modelAnswer:
        "La segunda línea es el producto de 23 por el 1 de 14, y ese 1 vale diez, así que la línea debería ser 230 y no 23. Catorce filas de veintitrés son diez filas de veintitrés más cuatro filas, que es 230 más 92, y da 322. El 115 del alumno es la suma de cuatro filas y una fila, así que cuenta cinco filas en lugar de catorce.",
      marking: [
        "Identifica que el 1 de 14 multiplica como diez, no como uno.",
        "Muestra el segundo producto parcial como 230, o explica el desplazamiento de columna.",
        "Da 322 y lo relaciona con las dos partes del rectángulo.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Sin calcular el producto, decide si 0.6 multiplicado por 0.8 es mayor o menor que 0.6. Explica tu decisión.",
      modelAnswer:
        "Es menor. 0.8 es menor que uno, así que multiplicar por él toma ocho décimas de 0.6 en lugar de añadirlo. Una parte de una cantidad positiva es menor que la cantidad entera, así que el producto es 0.48, por debajo de 0.6.",
      marking: [
        "Afirma que 0.8 es menor que uno, así que la operación toma una parte de 0.6.",
        "Concluye que el producto es menor que 0.6, no mayor.",
        "Da 0.48 como valor coherente.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Calcula 27 multiplicado por 43.",
      modelAnswer: "1161",
      marking: [
        "Separa 43 en 40 y 3, conservando el valor de decenas del 4.",
        "Usa 27 × 40 = 1,080 y 27 × 3 = 81, y después los suma para obtener 1,161.",
      ],
      check: { accepted: ["1161", "1,161"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un alicatador cubre un suelo de doce baldosas de ancho y treinta y cuatro baldosas de largo, y tiene 400 baldosas en la furgoneta. Usa una multiplicación que puedas justificar. Decide si la furgoneta tiene suficientes. Explica cómo sabes que la respuesta tiene el tamaño correcto.",
      whyItTransfers:
        "Los números exigen el método de dos cifras, la pregunta pide una decisión y no un producto, y el alumno tiene que justificar el tamaño de la respuesta en una situación donde un error tiene un coste.",
      answer:
        "El suelo necesita 408 baldosas, porque 34 decenas son 340 y 34 doses son 68. La furgoneta tiene 400, así que faltan ocho; la estimación de unos 400 confirma el tamaño.",
      marking: [
        "Multiplica 34 por 12, separando 12 en diez y dos.",
        "Da 408 y lo compara con 400.",
        "Afirma la decisión, que faltan baldosas, de forma coherente con el producto.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Calcula 46 multiplicado por 3.",
      answer: "138, porque 40 por 3 son 120 y 6 por 3 son 18.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Sin calcular, ¿0.7 multiplicado por 0.8 es más o menos que 0.7?",
      answer: "Menos, porque ocho décimas de 0.7 son una parte de 0.7.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Un rectángulo mide 18 baldosas de ancho y 24 de largo. Calcula su área y explica los dos productos parciales.",
      answer:
        "432 baldosas. Separa 24 en 20 y 4: 18 por 20 es 360, y 18 por 4 es 72; los dos productos parciales suman 432.",
      when: "month-later",
    },
  ],

  summary: [
    "La multiplicación une grupos iguales. Un rectángulo es su imagen natural.",
    "Separar un número por valor posicional convierte un producto difícil en dos fáciles.",
    "La cifra de las decenas cuenta decenas. Así que su producto parcial se mueve una columna a la izquierda.",
    "Multiplicar por un número menor que uno toma una parte. Así que el producto es menor.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada producto parcial se anuncia con el multiplicador que lo produjo, así que el desplazamiento de columna se describe en lugar de verse.",
    },
    {
      need: "dyslexia",
      alternative:
        "El modelo de área se etiqueta con los cuatro productos parciales, y el método escrito se muestra al lado con etiquetas que coinciden.",
    },
    {
      need: "motor",
      alternative:
        "Los productos parciales pueden escribirse uno por línea con la alineación de columnas gestionada por la página, así que el método no se pierde por errores de espacio.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Escrito para OpenMind.",
      reproduction: "none",
      note: "Todas las explicaciones, los ejemplos, la práctica y las evaluaciones de esta lección son originales de OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Alcance citado según el contenido oficial de matemáticas del GCSE para número.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-04",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "es",
      status: "machine",
      translator: "OpenMind research-based Spanish draft; awaiting native Spanish teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
