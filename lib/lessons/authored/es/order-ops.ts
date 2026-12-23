import type { AuthoredLesson } from "../../../lesson-contract";

// Spanish draft, Batch 45 — order of operations.
// All numbers, symbols, IDs and answer keys are unchanged from the English lesson.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "order-ops",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Matemáticas, número: jerarquía de las operaciones, paréntesis y potencias",
    level: "Educación Primaria a Educación Secundaria Obligatoria",
    note: "Objetivo redactado a partir del contenido curricular publicado; no se reproduce texto de programa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Calcular una expresión con varias operaciones. Explicar por qué la multiplicación va antes que la suma.",
      evidence:
        "El alumno calcula 2 + 3 × 4 como 14 y dice que el producto es una sola cantidad de doce a la que se añade el dos, en lugar de leer el tres como un número separado que se suma.",
    },
    {
      statement:
        "Usar la jerarquía de las operaciones, incluidos los paréntesis. La multiplicación y la división tienen el mismo rango, así que se trabaja de izquierda a derecha.",
      evidence:
        "El alumno calcula 12 ÷ 3 × 2 como 8, no como 2, y dice que la división va primero porque está a la izquierda dentro del mismo rango.",
    },
    {
      statement: "Añadir paréntesis a una expresión para que tome un valor pedido.",
      evidence:
        "El alumno pone paréntesis en 3 + 4 × 5 como (3 + 4) × 5 para obtener 35, y sabe explicar por qué la forma sin paréntesis da 23.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "multiplication"],
    check: [
      {
        id: "o1",
        question: "¿Cuánto es 3 × 4, y cuántos grupos de tres es?",
        answer: "Doce, formado por cuatro grupos de tres.",
        targets: ["multiplication"],
      },
      {
        id: "o2",
        question: "En 156, ¿cuánto vale el 5?",
        answer: "Cincuenta, porque está en la columna de las decenas.",
        targets: ["place-value"],
      },
    ],
  },

  introduction: {
    hook:
      "Dos personas leen los mismos tres números. Una obtiene veinte. La otra obtiene catorce. Ninguna se equivocó en la cuenta. No están de acuerdo en qué operación va primero. Una expresión escrita no tiene tono de voz que lo decida.",
    why:
      "Por eso usamos un orden acordado. Se llama jerarquía de las operaciones (en México, jerarquía de operaciones). Está publicada y todo el mundo la comparte. Su tarea es hacer que una expresión signifique una sola cosa. El orden no es arbitrario. La multiplicación sigue siendo una sola cantidad porque eso es lo que ya describe. Los paréntesis permiten que un problema diga qué cantidad quiere decir. Aprende las razones y la regla necesitará menos memoria.",
  },

  explanation: [
    {
      heading: "Una expresión debe significar una sola cosa",
      paragraphs: [
        "Una expresión puede contener más de una operación. Para calcularla, todos deben leerla del mismo modo. Por eso el orden es una regla acordada. Es una convención, no una elección personal. Sin ella, dos personas pueden discrepar con razón. Una lee dos más tres por cuatro de izquierda a derecha y obtiene veinte. La otra multiplica primero y obtiene catorce. Un orden acordado elimina esa duda. Todas las calculadoras y hojas de cálculo obedecen el mismo orden.",
        "La multiplicación tiene más fuerza por una razón. Tres por cuatro es una sola cantidad. Es doce, formado por cuatro grupos de tres. El dos que está delante se añade a esa cantidad una vez. Leer de izquierda a derecha trata el tres como algo que se suma. Entonces la suma cuenta más de lo que debería. La convención protege el agrupamiento que la multiplicación ya significa.",
      ],
    },
    {
      heading: "Paréntesis, luego potencias, luego multiplicar y dividir",
      paragraphs: [
        "Este es el orden. Primero los paréntesis. Después las potencias, también llamadas exponentes. Después la multiplicación y la división. Después la suma y la resta. Trabaja primero dentro de los paréntesis más internos. Un paréntesis existe para decir que esa parte es una sola cantidad. Las potencias vienen después, porque una potencia es una forma breve de escribir factores iguales. La multiplicación y la división comparten el mismo rango. La suma y la resta comparten el rango inferior. Cuando dos operaciones comparten rango, se trabaja de izquierda a derecha.",
        "Una potencia es una forma breve de escribir una multiplicación repetida. Dos al cubo significa dos por dos por dos. Eso es ocho. La potencia es una sola cantidad, así que se calcula antes de la multiplicación que la rodea. En tres más dos al cubo por dos, la potencia da ocho. Después ocho por dos es dieciséis. Después suma el tres una vez y obtienes diecinueve. La potencia se aplica solo al número que está justo debajo. Ese número se llama base. El exponente se aplica solo a la base, no a toda la expresión.",
        "Compartir rango importa más de lo que parece. Doce dividido por tres por dos es ocho. No es dos. La división va primero y después la multiplicación. El dos no está dentro del signo de división. La resta funciona del mismo modo. Diez menos tres menos dos es cinco. La primera resta deja siete. La segunda quita dos de eso. Lee la expresión como una serie de pasos en cada rango. No la leas como una lista de símbolos.",
      ],
    },
    {
      heading: "Puedes añadir paréntesis, no solo obedecerlos",
      paragraphs: [
        "Los paréntesis no están solo para obedecerlos. Puedes escribirlos. Dos, tres y cuatro dan catorce cuando la multiplicación va primero. Dan veinte cuando pones la suma entre paréntesis. Así que los mismos números pueden tener valores distintos. Escribir un paréntesis es la forma en que un problema dice qué cantidad quiere decir. Vuelve a sustituir los números después de poner los paréntesis. Sustituir es volver a poner los números. Así compruebas que no cambiaste el valor.",
        "Así que los paréntesis son una herramienta para resolver, no una regla para sobrevivir. Puedes partir de un valor objetivo. Después preguntar qué agrupamiento lo produce. Supón que tres más cuatro por cinco debe ser igual a treinta y cinco. Entonces la suma debe ir entre paréntesis. Solo la forma con paréntesis suma primero. Trabajar hacia atrás desde el objetivo es el razonamiento que necesita una pregunta de paréntesis. También es el paso que más se salta.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "Sin paréntesis, la multiplicación se hace antes que la suma. La ecuación dice que 3 × 4 = 12 y que 2 + 12 = 14.",
      notation: "2 + 3 × 4 = 14",
      caption:
        "El producto 3 × 4 es una sola cantidad, doce. Por eso el 2 se suma una vez a doce y no al 3.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body: "El paréntesis agrupa 2 + 3 como una sola cantidad, cinco. La ecuación dice que 5 × 4 = 20.",
      notation: "(2 + 3) × 4 = 20",
      caption:
        "El paréntesis cambia qué se agrupa primero. Ambas formas son correctas, pero responden a expresiones distintas.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body: "La división y la multiplicación tienen el mismo rango y se resuelven de izquierda a derecha. La ecuación dice que 12 ÷ 3 = 4 y 4 × 2 = 8.",
      notation: "12 ÷ 3 × 2 = 8",
      caption:
        "Primero se divide y después se multiplica el resultado. Leer el 2 como parte del divisor daría 2, que es incorrecto.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Calcula 2 + 3 × 4.",
      steps: [
        {
          move: "Encuentra primero la multiplicación: 3 × 4 = 12. Es una sola cantidad agrupada.",
          why:
            "La multiplicación tiene más fuerza que la suma. Así que el producto es una sola cantidad. No son dos números tratados por turnos.",
        },
        {
          move: "Suma el 2 a esa cantidad: 2 + 12 = 14.",
          why:
            "Solo queda una suma. Se aplica a todo el producto. No se aplica al tres por separado.",
        },
        {
          move: "Prueba la otra lectura: (2 + 3) × 4 = 20. Hay que escribir un paréntesis cuando se quiere ese valor. Sin paréntesis, el valor es 14.",
          why:
            "Ver los dos valores muestra qué hace un paréntesis. Es una afirmación sobre el agrupamiento. No es un adorno para que quede más limpio.",
        },
      ],
      answer: "14",
    },
    {
      id: "w2",
      prompt: "Calcula 36 ÷ (2 + 4) × 3.",
      steps: [
        {
          move: "Calcula primero el paréntesis: 2 + 4 = 6.",
          why:
            "El paréntesis dice que la suma es una sola cantidad. Esa cantidad es la que se divide.",
        },
        {
          move: "Divide: 36 ÷ 6 = 6.",
          why:
            "La división y la multiplicación comparten rango. La división de la izquierda va antes que la multiplicación de la derecha.",
        },
        {
          move: "Multiplica el resultado por 3: 6 × 3 = 18. Comprueba al revés: 18 ÷ 3 × 6 = 36.",
          why:
            "El camino inverso devuelve el número inicial. Eso confirma juntos el orden de rango y el paréntesis.",
        },
      ],
      answer: "18",
    },
    {
      id: "w3",
      prompt: "Calcula 3 + 2³ × 2.",
      steps: [
        {
          move: "Calcula primero la potencia: 2³ = 2 × 2 × 2 = 8.",
          why:
            "Una potencia es una multiplicación compacta. Así que es una sola cantidad y tiene más fuerza que las operaciones que la rodean.",
        },
        {
          move: "Multiplica el 8 por 2: 8 × 2 = 16.",
          why:
            "La multiplicación tiene más fuerza que la suma. Así que termina el producto antes de sumar el 3.",
        },
        {
          move: "Suma el 3 al producto: 3 + 16 = 19.",
          why:
            "El 3 está fuera del producto. Se suma una vez a toda la cantidad, no a la base de la potencia.",
        },
      ],
      answer: "19",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Trabajar de izquierda a derecha en cualquier expresión, así que 2 + 3 × 4 = 20.",
      whyItFails:
        "De izquierda a derecha resuelve un empate. Solo se aplica a operaciones del mismo rango. La multiplicación tiene más fuerza que la suma, porque el producto ya es un grupo de doce. El dos se suma a eso una vez. Usar el desempate demasiado pronto suma el dos al tres. Esa es una expresión distinta de la escrita.",
      correction:
        "Busca primero el rango más alto de la expresión. Primero los paréntesis. Después las potencias. Después la multiplicación y la división. Usa de izquierda a derecha solo cuando dos operaciones comparten ese rango.",
      contrast: {
        wrong: "2 + 3 × 4 = 20, sumando primero porque el dos está a la izquierda",
        right: "2 + 3 × 4 = 14, porque 3 × 4 es una sola cantidad de doce",
      },
    },
    {
      id: "m2",
      belief: "La división tiene más fuerza que la multiplicación, así que 12 ÷ 3 × 2 = 2.",
      whyItFails:
        "La división y la multiplicación comparten el mismo rango. Ninguna es más fuerte. Doce dividido por tres es cuatro. Multiplicar ese cuatro por dos da ocho. Leer el dos como parte del divisor convierte la expresión en doce dividido por seis. Esa es otra pregunta, con otra respuesta.",
      correction:
        "Trata la multiplicación y la división como un solo rango. Dentro de ese rango, trabaja de izquierda a derecha. Un signo de división se aplica solo al número que va justo después. Nunca se lleva una multiplicación siguiente.",
      contrast: {
        wrong: "12 ÷ 3 × 2 = 2, multiplicando primero el divisor por dos",
        right: "12 ÷ 3 × 2 = 8, dividiendo primero porque la división está a la izquierda",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Calcula 5 + 2 × 6.",
      hint: "Encuentra el rango más alto de la expresión antes de hacer ninguna cuenta.",
      answer: "17, porque 2 × 6 es doce y cinco más da diecisiete",
      feedback: {
        correct: "La multiplicación se trató como una sola cantidad y se sumó una vez.",
        incorrect:
          "Dos por seis es doce, y el cinco se suma a ese doce, no al dos.",
      },
    },
    {
      id: "p2",
      prompt: "Calcula (8 − 3) × 4.",
      hint: "El paréntesis dice qué parte es una sola cantidad.",
      answer: "20, porque el paréntesis forma cinco y cinco por cuatro es veinte",
      feedback: {
        correct: "El paréntesis se calculó primero, así que la multiplicación se aplicó a toda la diferencia.",
        incorrect:
          "Ocho menos tres es cinco, y el paréntesis convierte esa diferencia en la cantidad que se multiplica.",
      },
    },
    {
      id: "p3",
      prompt: "Coloca paréntesis para que 3 + 4 × 5 sea igual a 35.",
      hint: "Trabaja hacia atrás desde el objetivo: ¿qué cantidad debe multiplicarse por cinco?",
      answer: "(3 + 4) × 5 = 35",
      feedback: {
        correct: "El paréntesis convirtió la suma en la cantidad multiplicada, que es lo que pedía el objetivo.",
        incorrect:
          "Para que la respuesta sea treinta y cinco, siete debe multiplicarse por cinco, así que la suma debe ir entre paréntesis.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcula 4 + 6 ÷ 2.",
      modelAnswer: "7",
      marking: [
        "Hace la división antes que la suma, porque la división tiene más fuerza que la suma.",
        "Da el resultado como 7.",
      ],
      check: { accepted: ["7"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un alumno escribe 3 + 4 × 5 = 35 y dice que sumó primero porque la suma aparece primero en la expresión. Explica qué está mal. Da el valor correcto. Di qué haría correcto 35.",
      modelAnswer:
        "La suma no tiene más fuerza que la multiplicación; la posición de un símbolo en la expresión no decide su rango. Cuatro por cinco es una sola cantidad de veinte, y sumar tres da 23. Para que el valor sea 35, siete tendría que multiplicarse por cinco, lo que exige poner la suma entre paréntesis: (3 + 4) × 5 = 35. El alumno usó el orden de izquierda a derecha donde no se aplica.",
      marking: [
        "Afirma que la multiplicación tiene más fuerza que la suma independientemente de la posición.",
        "Da el valor correcto, 23.",
        "Escribe la forma con paréntesis (3 + 4) × 5 y explica que cambia qué cantidad se multiplica.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Calcula 5 + 3 × 2².",
      modelAnswer: "17",
      marking: [
        "Calcula la potencia 2² como 4 antes de multiplicar.",
        "Multiplica 3 × 4 = 12 y después suma 5 al producto para obtener 17.",
      ],
      check: { accepted: ["17"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un taxi cobra £3 fijos más £2 por cada kilómetro recorrido. Un alumno calcula la tarifa de siete kilómetros como (3 + 2) × 7 = 35 y dice que el paréntesis no cambia nada. Da la tarifa correcta y explica qué cantidad ha cambiado el paréntesis.",
      whyItTransfers:
        "El alumno tiene que leer una regla escrita, decidir qué cantidad es fija y cuál es por kilómetro, y expresar esa decisión con la jerarquía de las operaciones. Ninguna cuenta de la página muestra si hizo esa lectura.",
      answer:
        "La tarifa es £17, porque 3 + 2 × 7 multiplica el dos por siete kilómetros y después suma el tres fijo. El paréntesis convierte cinco en una tarifa por kilómetro, cobrando la cantidad fija siete veces; el £3 fijo se cobra una vez, así que debe quedarse fuera de la multiplicación.",
      marking: [
        "Da £17.",
        "Explica que solo el £2 se multiplica por los siete kilómetros.",
        "Nombra qué cambió el paréntesis: hizo que el cargo fijo formara parte de la tarifa.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Calcula 24 ÷ 4 + 2.",
      answer: "8, porque la división da seis y dos más da ocho.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Calcula 2 × (7 − 3) + 5.",
      answer: "13, porque el paréntesis da cuatro, dos por cuatro es ocho y cinco más es trece.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Calcula 5 + 3 × (8 − 2), nombrando el orden en que calculaste cada parte.",
      answer:
        "23. El paréntesis da seis, la multiplicación da dieciocho y la suma da veintitrés; la multiplicación ocurre antes que la suma fuera del paréntesis.",
      when: "month-later",
    },
  ],

  summary: [
    "Una expresión tiene una lectura acordada. Todos los que la calculan obtienen el mismo valor.",
    "Primero los paréntesis. Después las potencias, también llamadas exponentes. Después la multiplicación y la división. Después la suma y la resta.",
    "La multiplicación y la división comparten rango. La suma y la resta también. Dentro de un rango, se trabaja de izquierda a derecha.",
    "Puedes añadir paréntesis para decir qué cantidad quieres. Trabajar hacia atrás desde un objetivo muestra dónde van.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada paso se anuncia con la operación nombrada y la cantidad que produjo, así que el rango se oye como una decisión y no como un orden de símbolos.",
    },
    {
      need: "dyslexia",
      alternative:
        "Los paréntesis se describen con palabras junto a la expresión, y cada ejemplo resuelto dice qué cantidad se está tratando antes de que aparezca la cuenta.",
    },
    {
      need: "motor",
      alternative:
        "Las respuestas se escriben de un valor en cada momento, así que una expresión se calcula paso a paso en lugar de en una sola caja que exige toda la cadena.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Escrito para OpenMind.",
      reproduction: "none",
      note: "Todas las explicaciones, ejemplos, prácticas y evaluaciones de esta lección son originales de OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Alcance citado a partir del contenido curricular publicado de Matemáticas para número.",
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
