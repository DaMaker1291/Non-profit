import type { AuthoredLesson } from "../../../lesson-contract";

// Draft Spanish translation of the English place-value lesson.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "place-value",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Matemáticas, número: valor posicional y sistema de numeración",
    level: "De 2.º ciclo de Primaria a 2.º de ESO",
    note: "Objetivo redactado a partir del contenido oficial de la asignatura; no se reproduce texto de la especificación.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Leer el valor de una cifra según su columna. Comparar dos números por la columna más alta que cambia, no por su longitud.",
      evidence:
        "Ante 3,040 y 3,400, el alumno dice que 3,400 es mayor porque la cifra de las centenas es 4 y no 0, y no compara 3040 con 3400 cifra por cifra desde la izquierda como si las cifras fueran independientes.",
    },
    {
      statement: "Escribir un número en forma desarrollada. Reconstruirlo a partir de sus partes.",
      evidence:
        "El alumno escribe 3,040 como 3,000 + 40 y explica que el cero de la columna de las centenas mantiene esa columna vacía en lugar de no aportar nada.",
    },
    {
      statement: "Explicar por qué mover una cifra una posición a la izquierda multiplica su valor por diez.",
      evidence:
        "El alumno dice que cada columna vale diez veces la de su derecha, así que la misma cifra en la columna siguiente a la izquierda vale diez veces más que antes.",
    },
  ],

  priorKnowledge: {
    conceptIds: [],
    check: [
      {
        id: "d1",
        question: "Cuenta desde 8 de uno en uno. ¿Qué viene después del 9?",
        answer:
          "Diez: diez unos se escriben como 1 en la columna siguiente. Si contar hasta diez no está seguro, cuenta diez fichas en voz alta antes de empezar la lección.",
        targets: [],
      },
      {
        id: "d2",
        question: "¿Qué es más, 7 o 2?",
        answer:
          "Siete. Si comparar cantidades de una cifra no está seguro, pon siete fichas junto a dos y empárelas una a una; las cinco que sobran muestran que siete es más.",
        targets: [],
      },
    ],
  },

  introduction: {
    hook:
      "Una dependienta lee en voz alta una etiqueta de precio: cuarenta y cinco, no cuatro y cinco. Las dos cifras son las mismas formas en la tarjeta. Solo su posición las convirtió en un precio.",
    why:
      "Los números escritos no son una lista de cifras. Cada posición es una columna con un valor fijo. La cifra que está en ella dice cuántas hay de esa columna. Esa única regla permite escribir cualquier número con diez símbolos. También permite que la misma cifra valga cuatro o cuatrocientos. Las dos comprobaciones iniciales no son un examen. Si contar hasta diez no está seguro, haz primero el puente corto. Si comparar dos grupos pequeños no está seguro, haz primero ese puente. Después vuelve a la primera explicación. Nada de lo que viene depende de la velocidad. Depende de contar un grupo y decir qué grupo es más grande.",
  },

  explanation: [
    {
      heading: "Cada columna tiene su propio valor",
      paragraphs: [
        "Toma el número cuatrocientos cincuenta y dos. La cifra 4 no representa cuatro. Representa cuatro centenas, porque esa es su columna. El 5 representa cinco decenas, que son cincuenta. El 2 representa dos unidades, que son dos. Suma las tres cantidades y obtienes el número mismo. Por eso la misma cifra cambia su valor cuando se mueve. Una cifra escrita es una cuenta de algo. La columna te dice qué se está contando. Las columnas están colocadas antes de que llegue cualquier cifra. Nada de la cifra en sí decide las columnas. Por eso diez marcas pueden escribir cualquier cantidad que quieras. Un 7 metido en el lugar de las decenas cuenta setenta. Esa misma forma en el lugar de los millares cuenta siete mil. Quienes olvidan esto a menudo leen un número cifra por cifra. Dicen cuatro, cinco, dos en lugar de cuatrocientos cincuenta y dos. Leer por columnas corrige ese hábito. Señala cada columna y nombra su valor antes de decir el número entero.",
        "Descomponer un número lo separa en esas cantidades de columna. Cuatrocientos cinco se separa en cuatro centenas y cinco unidades. Escríbelo como 400 + 5 y habrás mostrado el valor posicional. Reconstrúyelo sumando las partes. Eso da 405 otra vez. Una columna vacía no suma nada a la suma, así que muchas personas la omiten ahí. Omitirla en el número escrito es otra cosa. La suma puede saltarse una columna vacía; el número escrito no.",
      ],
    },
    {
      heading: "Cada columna vale diez de la que está a su derecha",
      paragraphs: [
        "Agrupa diez unidades y has formado una decena. Agrupa diez decenas y tienes una centena. Agrupa diez centenas y tienes un millar. Así que cada columna vale diez copias de su vecina de la derecha. Desplaza una cifra una columna a la izquierda y su valor se vuelve diez veces mayor. Desplázala una columna a la derecha y su valor se divide por diez. La cifra mantiene la misma forma todo el tiempo. Solo cambia su dirección. Esta regla es la que hace funcionar la llevada cuando una columna pasa de nueve.",
        "A la derecha de la coma decimal la regla se invierte. Cada nueva columna allí es una décima de la anterior. Así que un 5 justo después de la coma cuenta cinco décimas. No cuenta cinco unidades. La coma es una marca entre dos columnas vecinas. No es un muro entre dos números separados. Un número como 3.5 es una sola fila de columnas. La parte entera y la parte decimal pertenecen al mismo número. Por eso 3.50 y 3.5 nombran la misma cantidad. El cero final no añade valor ahí, aunque en otros sitios sí lo hace.",
      ],
    },
    {
      heading: "Un cero mantiene abierta una columna",
      paragraphs: [
        "Ahora mira tres mil cuarenta. Un cero está donde deberían estar las centenas. Esa columna no contiene nada. El cero no es solo una ausencia, sin embargo. Mantiene las otras cifras en su sitio. Borra ese cero y todas las cifras a su izquierda se desplazan a la derecha. Tres mil cuarenta se convertiría en trescientos cuatro. Es una cantidad muy distinta. Esta idea supone que lees las cifras de izquierda a derecha en columnas fijas. El cero es un marcador de posición y hace un trabajo real. Un número sin él es un número nuevo. Nunca es una forma abreviada del antiguo.",
        "Otra trampa es creer que más cifras significa una cantidad mayor. Novecientos noventa y nueve tiene tres cifras. Mil tiene cuatro, y es mayor. Ahora prueba al revés con un número más corto. Noventa y nueve es más corto que cien y es menor. La longitud sola nunca decide una comparación. Busca la columna de la izquierda que no está vacía. Compara primero las cifras de ahí. Solo si coinciden pasas a la derecha a la columna siguiente. Esa única columna vale más que todas las columnas de su derecha juntas. Así que decide la mayoría de las comparaciones de inmediato.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "El número 452 se separa en sus columnas: 4 centenas, 5 decenas y 2 unidades. La ecuación dice que 400 + 50 + 2 devuelve el mismo número.",
      notation: "452 = 400 + 50 + 2",
      caption:
        "El 4 vale cuatrocientos, el 5 vale cincuenta y el 2 vale dos. Sumar las tres partes reconstruye el número.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "El diagrama muestra 452 con bloques de base diez: cuatro placas de cien, cinco barras de diez y dos cubos de unidad. La suma es la misma que 400 + 50 + 2.",
      notation: "4 centenas + 5 decenas + 2 unidades",
      caption:
        "Diez cubos forman una barra y diez barras forman una placa. Por eso cada columna vale diez veces la de su derecha y funciona la llevada.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body: "La recta numérica muestra dos números con cuatro cifras, 3,040 y 3,400. La columna de las centenas decide: 0 centenas frente a 4 centenas.",
      notation: "3,040 — 3,400",
      caption:
        "3,400 es mayor porque tiene 4 centenas y 3,040 tiene 0 centenas. Contar cifras no decide la comparación.",
      figure: {
        spec: {
          kind: "number-line",
          min: 3000,
          max: 3500,
          ticks: [
            { value: 3000, label: "3,000" },
            { value: 3500, label: "3,500" },
          ],
          marks: [
            { value: 3040, label: "3,040" },
            { value: 3400, label: "3,400" },
          ],
        },
        caption:
          "3,040 está justo después de 3,000. 3,400 está cuatrocientos a la derecha de ese mismo 3,000. Los dos números tienen cuatro cifras. Contar cifras no puede decidir cuál es mayor. La columna de las centenas sí. Cuarenta frente a cuatrocientos es la diferencia que los coloca.",
      },
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "¿Cuál es mayor, 452 o 425? Explica tu respuesta.",
      steps: [
        {
          move: "Alinea los dos números por columnas. No sigas el orden de las cifras.",
          why:
            "Comparar de izquierda a derecha solo funciona cuando las columnas están alineadas. Escribe un número debajo del otro. Pon las unidades debajo de las unidades. Así cada cifra se enfrenta a la cifra de su misma columna.",
        },
        {
          move: "Compara primero la columna más alta. Los dos tienen 4 centenas. Así que las centenas no lo deciden.",
          why:
            "La columna más alta que cambia decide la comparación. Vale más que todas las columnas de abajo. Unas centenas iguales significan que avanzas una columna a la derecha.",
        },
        {
          move: "Compara las decenas. Cinco decenas frente a dos decenas. Así que 452 es mayor.",
          why:
            "Cincuenta es más que veinte. La columna de las unidades no puede compensar una diferencia de treinta. Así que 452 gana a 425, aunque las cifras siguientes sugieran lo contrario.",
        },
      ],
      answer: "452 es mayor, porque 5 decenas es más que 2 decenas",
    },
    {
      id: "w2",
      prompt: "Escribe 3,040 en forma desarrollada. Di qué hace el cero.",
      steps: [
        {
          move: "Lee cada columna por turno. Hay 3 millares, 0 centenas, 4 decenas y 0 unidades.",
          why:
            "La forma desarrollada funciona columna por columna desde la izquierda. Lee las cifras en orden. Eso evita que las columnas se deslicen. Deslizarse es el error que evita este paso.",
        },
        {
          move: "Escribe solo las cantidades que no son cero: 3,000 + 40.",
          why:
            "Cero centenas no suman nada a la suma. Así que déjalas fuera de la adición. Déjalas fuera del número escrito y cometes otro error distinto.",
        },
        {
          move: "Mantén el cero en el número original: 3,040. Mantiene abierta la columna de las centenas entre el 3 y el 4.",
          why:
            "Sin ese cero las cifras se desplazan a la derecha. El número se lee como trescientos cuatro. El cero hace un trabajo. No representa una cantidad.",
        },
      ],
      answer: "3,040 = 3,000 + 40, y el cero mantiene abierta la columna de las centenas",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "El número más largo siempre es el mayor.",
      whyItFails:
        "La longitud cuenta columnas. Una columna puede estar vacía o ser pequeña. Novecientos noventa y nueve tiene tres cifras. Mil tiene cuatro. Sin embargo, mil es mayor. La longitud ignora cuánto vale cada columna.",
      correction:
        "Compara la columna más a la izquierda que no está vacía. Vale más que todas las columnas de su derecha. Así que decide antes de que leas cualquier otra cifra.",
      contrast: {
        wrong: "999 es mayor que 1,000 porque tiene más cifras llenas",
        right: "1,000 es mayor porque su columna más alta es la de los millares",
      },
    },
    {
      id: "m2",
      belief: "Un cero no añade nada, así que se puede quitar de un número.",
      whyItFails:
        "El cero no tiene valor propio. Pero mantiene abierta una columna. Quítalo y todas las cifras de su derecha se deslizan una columna a la izquierda. Entonces cada cifra vale otra cosa. Tres mil cuarenta se convierte en trescientos cuatro.",
      correction:
        "Lee el cero como una instrucción sobre la columna. No es una cantidad. Dice que esta columna está vacía. No dice que puedas borrar la columna.",
      contrast: {
        wrong: "3,040 = 340",
        right: "3,040 = 3,000 + 40, con la columna de las centenas vacía",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "¿Cuánto vale la cifra 7 en 5,720?",
      hint: "Nombra la columna en la que está el 7 antes de decir su valor.",
      answer: "Setecientos, porque está en la columna de las centenas",
      feedback: {
        correct: "Nombra primero la columna, que es lo que hace que el valor se siga.",
        incorrect: "El 7 no vale siete. Cuenta las columnas desde la derecha: unidades, decenas, centenas.",
      },
    },
    {
      id: "p2",
      prompt: "Escribe 6,005 en forma desarrollada.",
      hint: "Hay dos columnas vacías. Nombra cada columna antes de sumar nada.",
      answer: "6,000 + 5",
      feedback: {
        correct: "Seis millares y cinco unidades, con las columnas de centenas y decenas vacías.",
        incorrect: "Revisa las columnas: 6 en millares, 0 centenas, 0 decenas, 5 unidades.",
      },
    },
    {
      id: "p3",
      prompt: "¿Cuál es mayor, 4,099 o 4,100? Di qué columna lo decide.",
      hint: "Los millares son iguales. Avanza una columna a la derecha y compara otra vez.",
      answer: "4,100 es mayor; lo decide la columna de las centenas",
      feedback: {
        correct: "Los dos números tienen cuatro millares. 4,099 no tiene centenas y 4,100 tiene una centena, así que decide la columna de las centenas.",
        incorrect: "Compara columna por columna desde la izquierda, no cifra por cifra dentro del número.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Escribe 3,040 como número.",
      modelAnswer: "3040",
      marking: [
        "Escribe cuatro cifras, con las mismas columnas que 3,040.",
        "Mantiene el cero entre el 3 y el 4, para que el 4 siga en la columna de las decenas en lugar de deslizarse a las centenas.",
      ],
      check: { accepted: ["3040", "3,040"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un alumno dice que 999 es mayor que 1,000 porque tiene tres cifras llenas y 1,000 solo tiene una. Explica qué está mal en ese razonamiento.",
      modelAnswer:
        "Contar cifras llenas compara las columnas como si todas valieran lo mismo. Las columnas no son iguales: el 1 de 1,000 vale mil, que es más que las nueve centenas, las nueve decenas y las nueve unidades de 999 sumadas. La columna no vacía más a la izquierda decide la comparación.",
      marking: [
        "Afirma que las columnas tienen valores distintos en lugar de contar todas igual.",
        "Identifica que la columna de los millares pesa más que las centenas, las decenas y las unidades juntas.",
        "Concluye que 1,000 es mayor, de forma coherente con el razonamiento.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "En 452, el 5 se mueve una posición a la izquierda. Indica su nuevo valor. Explica por qué el valor cambió por ese factor.",
      modelAnswer:
        "Pasa a ser 500 en lugar de 50. El 5 se mueve de la columna de las decenas a la columna de las centenas. Cada columna vale diez veces la de su derecha, así que la misma cifra en la columna siguiente a la izquierda vale diez veces más: cinco decenas se convierte en cinco centenas.",
      marking: [
        "Da 500, no 50 ni 5.",
        "Explica el cambio como un paso de la columna de las decenas a la de las centenas.",
        "Afirma la relación de diez a uno entre columnas vecinas.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "¿Cuál es mayor, 6,084 o 6,408? Explica nombrando la columna más alta que cambia, no contando cifras.",
      modelAnswer:
        "6,408 es mayor. Los dos números tienen 6 millares, así que la columna de los millares no lo decide. Las cifras de las centenas cambian: 4 centenas frente a 0 centenas, y 400 es más que 80 + 4. Por tanto, la columna más alta que cambia hace que 6,408 sea mayor.",
      marking: [
        "Alinea los números por columnas y señala que los millares son iguales.",
        "Identifica la columna de las centenas como la columna más alta que cambia.",
        "Concluye 6,408 y descarta contar cifras como razón.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Una caja registradora muestra 1,050 y un recibo imprime 1,500. Un cliente dice que el recibo debe estar mal porque los dos números tienen cuatro cifras y las dos primeras cifras son iguales. Usa el valor posicional para decir cuál es mayor. Explica por qué las cifras solas no lo deciden.",
      whyItTransfers:
        "La situación es un recibo y no una ficha, y los dos números difieren en una columna que es fácil saltar. El alumno tiene que aplicar la regla de las columnas a una comparación real en lugar de a un ejercicio escrito.",
      answer:
        "1,500 es mayor, porque la cifra de las centenas es 5 y no 0. Los dos tienen 1 millar, así que la decisión pasa a la columna de las centenas.",
      marking: [
        "Alinea los números por columnas.",
        "Identifica la columna de las centenas como la que cambia.",
        "Concluye que 1,500 es mayor, refiriéndose a la columna y no al número de cifras.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "¿Cuánto vale la cifra 8 en 2,806?",
      answer: "Ochocientos, porque está en la columna de las centenas.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Escribe cuatro mil seis en cifras.",
      answer: "4,006, con las columnas de centenas y decenas vacías.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Escribe treinta mil cuatrocientos siete en cifras y di cuánto vale su 3.",
      answer:
        "30,407. El 3 está en la columna de las decenas de millar, así que vale treinta mil; el cero mantiene abierta la columna de los millares y el 4 son cuatrocientos.",
      when: "month-later",
    },
  ],

  summary: [
    "El valor de una cifra viene de su columna. Las columnas avanzan a izquierda y derecha desde las unidades.",
    "Cada columna vale diez de la que está a su derecha. Una cifra que se mueve a la izquierda vale diez veces más.",
    "Un cero mantiene abierta una columna. Quítalo y las cifras se deslizan. Entonces el número cambia.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Los encabezados de columna se anuncian antes que las cifras de debajo, así que la cifra y su columna se oyen juntas en lugar de como una secuencia de símbolos.",
    },
    {
      need: "dyslexia",
      alternative:
        "Los números largos se agrupan por columnas con espacio visible, y la forma desarrollada se escribe con una columna por línea.",
    },
    {
      need: "colour-vision",
      alternative:
        "Los bloques de base diez se distinguen por su forma y por un número impreso, nunca solo por el color.",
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
      author: "Equipo curricular de OpenMind",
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
