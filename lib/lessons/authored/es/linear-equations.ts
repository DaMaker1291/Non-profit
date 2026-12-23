import type { AuthoredLesson } from "../../../lesson-contract";
import { MATHS_LINEAR_EQUATIONS as EN } from "../maths-linear-equations";

// Batch 45 — borrador español de linear-equations.
// Variante: español de España (es-ES).
export const SPANISH_LESSON: AuthoredLesson = {
  ...EN,
  authors: [
    {
      author: "Equipo curricular de OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-04",
      method: "ai-assisted-then-edited",
    },
  ],
  curriculum: {
    reference: "Matemáticas GCSE y LOMLOE: ecuaciones de primer grado y resolución de ecuaciones",
    level: "Últimos cursos de primaria y secundaria obligatoria",
    note: "Alcance citado conforme al contenido publicado de matemáticas del GCSE. No se reproduce texto de currículo ni de libro de texto.",
  },
  objectives: [
    {
      statement:
        "Resolver una ecuación que necesita dos pasos. Deshacer los pasos en orden inverso. Explicar por qué cada paso se aplica a los dos lados del signo igual.",
      evidence:
        "Para 4x − 7 = 17, el alumno suma 7 a los dos lados y después divide los dos lados entre 4, obtiene x = 6 y lo comprueba por sustitución.",
    },
    {
      statement:
        "Resolver una ecuación con x en los dos lados. Reunir los términos con x en un lado. Reunir los números en el otro lado.",
      evidence:
        "Para 5x + 3 = 2x + 18, el alumno resta 2x y después 3, obtiene 3x = 15 y explica por qué la ecuación sigue en equilibrio.",
    },
    {
      statement:
        "Plantear una ecuación a partir de un relato. Resolverla. Decir qué significa la respuesta en el relato.",
      evidence:
        "Para un plan de móvil con una cuota fija y un precio por minuto, el alumno plantea una ecuación, la resuelve e indica el número de minutos con unidades.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["algebra-expressions"],
    check: [
      {
        id: "d1",
        question: "Simplifica 3x + 2x − 4.",
        answer:
          "5x − 4. Los términos semejantes 3x y 2x se combinan en 5x. La constante −4 no puede unirse a un término con x, así que se queda. Una constante es un número sin letra.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d2",
        question: "Desarrolla 3(x + 2).",
        answer:
          "3x + 6. El 3 multiplica los dos términos del paréntesis. No multiplica solo la x.",
        targets: ["algebra-expressions"],
      },
    ],
  },
  introduction: {
    hook:
      "Maya compra tres cuadernos y un bolígrafo de £5. Paga £20 en total. ¿Cuánto cuesta un cuaderno? Prueba con precios si quieres. El álgebra es un camino más rápido. Deja que el cuaderno cueste x. La letra x es la incógnita. Es el valor que todavía no has encontrado. Entonces 3x + 5 = 20. Deshaz los dos pasos que formaron el lado izquierdo. Resta el 5. Divide entre 3. Un cuaderno cuesta £5. Los mismos dos movimientos resuelven toda ecuación de esta forma.",
    why:
      "Una ecuación es una afirmación. Dice que los dos lados tienen el mismo valor. El signo igual es un equilibrio. Cambia un lado solo y la afirmación ya no es la misma con la que empezaste. Resolver es dejar la incógnita sola. Haz la misma operación en los dos lados en cada paso. Deshaz los pasos en orden inverso. La expresión se construyó en un orden. x se multiplicó por 3, y después se sumó 5. Por eso la suma se quita primero. Esta lección también trata incógnitas en los dos lados, paréntesis y la comprobación por sustitución.",
  },
  explanation: [
    {
      heading: "Una ecuación es un equilibrio, y todo movimiento debe mantenerlo",
      paragraphs: [
        "3x + 5 es una expresión. Una expresión no tiene signo igual. Se construye a partir de x en dos movimientos. Primero multiplica x por 3. Después suma 5. La ecuación 3x + 5 = 20 dice que el resultado es 20. Para encontrar x, vuelve por el camino que vino. La operación que deshace otra es su inversa. Quita el 5 que se sumó. Después deshaz la multiplicación por 3. Cada movimiento actúa sobre un lado entero. No es un símbolo que salta el signo igual. Resta 5 solo al lado izquierdo y ese lado cambia de valor. La ecuación se rompe.",
        "Una ecuación dice que dos expresiones son iguales. Por eso la misma operación va en los dos lados. Suma 7 a los dos lados de 4x − 7 = 17. Obtienes 4x = 24. Los lados siguen iguales, porque los dos crecieron en la misma cantidad. Divide los dos lados entre 4. Obtienes x = 6. Esto no es un conjunto de reglas. Es cómo se comporta un equilibrio. Vale para sumar y restar. Vale para multiplicar y dividir también. El número entre el que divides no puede ser cero.",
      ],
    },
    {
      heading: "Deshaz las operaciones en orden inverso",
      paragraphs: [
        "El orden importa. En 2x + 9 = 21, x se multiplicó por 2. Después se sumó 9. La suma vino al final, así que se quita primero. Resta 9 a los dos lados. Obtienes 2x = 12. Divide entre 2. Obtienes x = 6. Si divides entre 2 primero obtienes x + 4,5 = 10,5. Eso todavía es verdad. Pero x no está solo. Después restas 4,5 y los números se vuelven más difíciles.",
        "El mismo razonamiento sirve para un signo menos y para un coeficiente negativo. Un coeficiente es el número delante de x. En 5 − 2x = 11, el término con x se está restando. Suma 2x a los dos lados. Ese suele ser el primer movimiento limpio. Obtienes 5 = 11 + 2x. Resta 11. Divide entre 2. Obtienes x = −3. Más de un camino puede funcionar. Todo camino debe mantener el equilibrio. Todo camino debe terminar con la incógnita sola. Un camino que deja x en la respuesta no ha terminado.",
      ],
    },
    {
      heading: "Incógnitas en los dos lados: reúne primero los términos con x",
      paragraphs: [
        "Cuando x aparece en los dos lados, junta los términos con x en un lado. Junta los números en el otro. Toma 5x + 3 = 2x + 18. Resta 2x a los dos lados. Obtienes 3x + 3 = 18. Resta 3. Obtienes 3x = 15. Divide entre 3. Obtienes x = 5. ¿Por qué restar 2x y no 5x? Las dos opciones son válidas. Restar el término menor con x deja un término con x positivo. Eso suele ser más fácil. Cualquier elección es correcta si la aritmética es correcta.",
        "Un paréntesis agrupa términos en una cantidad. Añade un paso, no una regla nueva. Toma 3(x + 2) = 15. Puedes desarrollar primero. Eso da 3x + 6 = 15, y después resuelves. O divides los dos lados entre 3 primero. Eso da x + 2 = 5. Los dos caminos son correctos. Desarrolla cuando el paréntesis sea confuso, o cuando los dos lados tengan paréntesis. Divide primero cuando el factor divida exactamente el otro lado. Elige mirando los números. No ejecutes una rutina siempre.",
      ],
    },
    {
      heading: "Sustituye de vuelta: la comprobación forma parte de la solución",
      paragraphs: [
        "Una solución es un valor que hace verdadera la ecuación original. Encontraste x = 5 para 3x + 5 = 20. Pon 5 en el lado izquierdo de la original. Poner un número en el lugar de la letra se llama sustitución. 3 × 5 + 5 = 15 + 5 = 20. Eso coincide con el lado derecho. La comprobación tarda segundos. Atrapa un error de signo, un error de cuenta y un error al reunir términos. Importa más cuando la ecuación vino de un relato. El álgebra puede estar bien mientras la ecuación describe la cosa equivocada.",
        "La comprobación también muestra por qué 'pasar al otro lado y cambiar el signo' no basta. Ese consejo funciona para un término que se está sumando o restando. Restar un término a los dos lados parece un movimiento al otro lado. Pero no describe una multiplicación ni una división. No da motivo para el movimiento. Nombra la operación. Explica por qué va en los dos lados. Así resuelves ecuaciones para las que el atajo nunca se hizo.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x es el número de bolsas, sin unidad. La ecuación muestra que 3x + 5 = 20 se convierte en 3x = 15 y luego en x = 5 al quitar 5 y repartir 15 entre 3.",
      notation: "3x + 5 = 20  →  3x = 15  →  x = 5",
      caption:
        "Cada flecha aplica la misma operación a los dos lados. El equilibrio se mantiene, por eso la última ecuación describe la misma x.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x es un número sin unidad. La ecuación muestra que restando 2x a los dos lados, 5x + 3 = 2x + 18 pasa por 3x + 3 = 18 y 3x = 15 hasta x = 5.",
      notation: "5x + 3 = 2x + 18  →  3x + 3 = 18  →  3x = 15  →  x = 5",
      caption:
        "Restar 2x a los dos lados quita el término con x del lado derecho. Lo que queda es una ecuación de dos pasos que da x = 5.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x es el número buscado, sin unidad. La ecuación dice que 3(x + 2) = 15 lleva a x = 3 si se desarrolla o si se divide entre 3.",
      notation: "3(x + 2) = 15  →  3x + 6 = 15  →  x = 3   ·   o   x + 2 = 5  →  x = 3",
      caption:
        "Los dos caminos usan el equilibrio de la ecuación. Desarrollar o dividir entre 3 da el mismo valor, x = 3; solo cambia el número de pasos.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Resuelve 4x − 7 = 17.",
      steps: [
        {
          move: "Suma 7 a los dos lados: 4x = 24.",
          why:
            "La expresión se formó multiplicando por 4 y después restando 7. Sumar 7 deshace la resta. Hacerlo en los dos lados mantiene el equilibrio.",
        },
        {
          move: "Divide los dos lados entre 4: x = 6.",
          why:
            "Dividir entre 4 deshace la multiplicación por 4. La incógnita está sola ahora, así que su valor es 6.",
        },
        {
          move: "Comprueba por sustitución: 4 × 6 − 7 = 24 − 7 = 17.",
          why:
            "Ese es el lado derecho de la original. Por eso el valor satisface la ecuación. Una comprobación que rehace el otro lado prueba la respuesta. Hace más que repetir la cuenta.",
        },
      ],
      answer: "x = 6",
    },
    {
      id: "w2",
      prompt: "Resuelve 5x + 3 = 2x + 18.",
      steps: [
        {
          move: "Resta 2x a los dos lados: 3x + 3 = 18.",
          why:
            "Reunir los términos con x en un lado da la forma de dos pasos que ya sabes resolver. Restar 2x es una operación sobre cada lado entero.",
        },
        {
          move: "Resta 3 a los dos lados: 3x = 15.",
          why:
            "El 3 es ahora el único paso que queda en el término con x. Restarlo deja 3x solo.",
        },
        {
          move: "Divide los dos lados entre 3: x = 5.",
          why:
            "El coeficiente es el número delante de x. Dividir entre él deja x solo. La solución es 5.",
        },
        {
          move: "Comprueba: 5 × 5 + 3 = 28 y 2 × 5 + 18 = 28.",
          why:
            "Los dos lados de la original dan 28. Por eso x = 5 satisface la ecuación y la cuenta coincide.",
        },
      ],
      answer: "x = 5",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief:
        "Puedes restar un número de un lado y hacer lo mismo después en el otro.",
      whyItFails:
        "El signo igual dice que los dos lados tienen el mismo valor en cada paso. Cambia un lado solo y eso deja de ser verdad. La ecuación que resuelves después es otra ecuación. La respuesta puede parecer limpia. No satisface la original.",
      correction:
        "Haz cada operación en los dos lados enteros. Escríbela en los dos lados de tu cuenta. Una comprobación por sustitución muestra enseguida un movimiento de un solo lado.",
      contrast: {
        wrong: "3x + 5 = 20, entonces 3x = 20 y x = 20/3",
        right: "3x + 5 = 20, entonces 3x = 15 y x = 5",
      },
    },
    {
      id: "m2",
      belief:
        "Cuando un término pasa al otro lado del signo igual, siempre cambia de signo. Esa es la regla.",
      whyItFails:
        "Cambiar de lado no es una operación. La regla es que la misma operación va en los dos lados. Toma un término sumado. Restarlo a los dos lados parece un movimiento con cambio de signo. Por eso dura el atajo. No explica división, multiplicación ni paréntesis. No da motivo para comprobar.",
      correction:
        "Nombra la operación inversa. Aplícala a los dos lados. 'Resta 5 a los dos lados' es un motivo. 'Pasa el 5 al otro lado' solo describe el resultado.",
      contrast: {
        wrong: "pasa el 2x al otro lado y cambia el signo, entonces 5x + 2x = 18 + 3",
        right: "resta 2x a los dos lados, entonces 3x + 3 = 18",
      },
    },
    {
      id: "m3",
      belief: "3(x + 2) significa 3x + 2, porque el 3 solo multiplica la x.",
      whyItFails:
        "El paréntesis agrupa x + 2 como una cantidad. El 3 multiplica esa cantidad entera. Desarrollar da 3x + 6. Si pierdes el 6, la ecuación cambia. La respuesta falla entonces en la comprobación.",
      correction:
        "Multiplica cada término dentro del paréntesis por el factor de fuera. Prueba x = 1 para ver la diferencia. 3(1 + 2) = 9. Pero 3 × 1 + 2 = 5.",
      contrast: {
        wrong: "3(x + 2) = 3x + 2",
        right: "3(x + 2) = 3x + 6",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Resuelve 2x + 9 = 21.",
      hint:
        "El 9 se sumó al final, así que deshazlo primero. Resta 9 a los dos lados y después divide entre 2.",
      answer: "2x = 12, entonces x = 6. Comprueba: 2 × 6 + 9 = 21.",
      feedback: {
        correct:
          "Deshiciste la suma antes de la multiplicación y comprobaste el valor en la ecuación original.",
        incorrect:
          "Resta 9 a los dos lados primero. Dividir antes de quitar el 9 deja una fracción y no aísla la x.",
      },
    },
    {
      id: "p2",
      prompt: "Resuelve 7x − 4 = 3x + 12.",
      hint:
        "Resta 3x a los dos lados para reunir los términos con x, después ocúpate de la constante.",
      answer:
        "Resta 3x: 4x − 4 = 12. Suma 4: 4x = 16. Divide entre 4: x = 4. Comprueba: 7 × 4 − 4 = 24 y 3 × 4 + 12 = 24.",
      feedback: {
        correct:
          "Reuniste primero los términos con la incógnita y mantuviste la ecuación en equilibrio en las dos operaciones.",
        incorrect:
          "Resta 3x a los dos lados primero, obteniendo 4x − 4 = 12. Después suma 4 y divide entre 4.",
      },
    },
    {
      id: "p3",
      prompt: "Resuelve 2(x + 3) = 14.",
      hint:
        "Puedes dividir los dos lados entre 2 primero, o desarrollar el paréntesis. Elige un camino y comprueba el resultado.",
      answer:
        "Dividir entre 2 da x + 3 = 7, entonces x = 4. Otra forma, desarrollar da 2x + 6 = 14, después 2x = 8 y x = 4. Comprueba: 2(4 + 3) = 14.",
      feedback: {
        correct:
          "Usaste un camino válido y comprobaste el valor dentro del paréntesis original.",
        incorrect:
          "Si desarrollas, multiplica los dos términos por 2: 2x + 6, no 2x + 3. Dividir los dos lados entre 2 primero evita ese desliz.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explica por qué el 5 sale de los dos lados antes de dividir entre 3. Explica por qué la respuesta debe comprobarse por sustitución.",
      modelAnswer:
        "La expresión 3x + 5 se formó en dos pasos. Primero x se multiplicó por 3. Después se sumó 5. Para deshacer la construcción, invierte primero el último paso. Resta 5 a los dos lados. Eso da 3x = 15. Después divide los dos lados entre 3. Eso da x = 5. Restar solo al lado izquierdo rompería el equilibrio. Por eso la misma operación va en los dos lados. Sustituye x = 5 en la original. 3 × 5 + 5 = 20. Eso prueba que el valor satisface la ecuación. Hace más que encajar en la ecuación reorganizada.",
      marking: [
        "Explica que las operaciones se deshacen en orden inverso por el orden en que se formó la expresión.",
        "Dice que la misma operación se aplica a los dos lados para conservar la igualdad.",
        "Obtiene x = 5 y muestra la ecuación intermedia 3x = 15.",
        "Comprueba sustituyendo en la ecuación original y muestra que los dos lados dan 20.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Resuelve 6x − 5 = 25.",
      modelAnswer: "x = 5",
      marking: [
        "Suma 5 a los dos lados para obtener 6x = 30.",
        "Divide los dos lados entre 6 para obtener x = 5.",
      ],
      check: { accepted: ["x = 5", "x=5", "5"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Resuelve 4x + 7 = 2x + 19.",
      modelAnswer: "x = 6",
      marking: [
        "Resta 2x a los dos lados para obtener 2x + 7 = 19.",
        "Resta 7 y divide entre 2 para obtener x = 6.",
      ],
      check: { accepted: ["x = 6", "x=6", "6"] },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Un plan de móvil cuesta £25 al mes más £0,10 por minuto de llamada. Un segundo plan cuesta £40 al mes más £0,05 por minuto. ¿Después de cuántos minutos cuestan lo mismo los dos planes, y cuál es ese coste?",
      whyItTransfers:
        "La lección resuelve ecuaciones con coeficientes numéricos. Aquí el alumno debe plantear las dos expresiones a partir de una tarifa, igualarlas, resolver la ecuación resultante con decimales en un lado y después interpretar la solución como número de minutos y coste. La estructura es la misma, pero la ecuación y el significado de la respuesta no se dan.",
      answer:
        "Sea m el número de minutos. El primer plan cuesta 25 + 0,10m y el segundo cuesta 40 + 0,05m. Iguala: 25 + 0,10m = 40 + 0,05m. Resta 0,05m: 25 + 0,05m = 40. Resta 25: 0,05m = 15. Divide entre 0,05: m = 300. El coste es 25 + 0,10 × 300 = £55, y el segundo plan da 40 + 0,05 × 300 = £55, así que los dos coinciden en 300 minutos y £55.",
      marking: [
        "Plantea las dos expresiones correctamente, con la cuota fija y el precio por minuto multiplicado por el número de minutos.",
        "Iguala las expresiones y reúne los términos con la variable en un lado.",
        "Resuelve correctamente para 300 minutos, manejando el coeficiente decimal.",
        "Interpreta la solución con unidades y comprueba el coste en los dos planes.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Resuelve 2x + 7 = 19.",
      answer: "2x = 12, entonces x = 6.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Resuelve 5x − 3 = 2x + 9.",
      answer: "Resta 2x: 3x − 3 = 9. Suma 3: 3x = 12. Divide entre 3: x = 4.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "¿Por qué hay que aplicar la misma operación a los dos lados de una ecuación?",
      answer:
        "Porque la ecuación afirma que los dos lados son iguales; cambiar solo un lado destruye esa igualdad y produce otra ecuación.",
      when: "month-later",
    },
  ],
  summary: [
    "Una ecuación es un equilibrio. Toda operación se aplica a los dos lados enteros.",
    "Deshaz los pasos en orden inverso. Para 3x + 5 = 20, resta 5 antes de dividir entre 3.",
    "Con x en los dos lados, reúne los términos con x en un lado. Reúne los números en el otro. Después resuelve la ecuación de dos pasos.",
    "Pon la respuesta de vuelta en la ecuación original. La comprobación forma parte de la resolución, no es un extra.",
  ],
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada ecuación se lee en voz alta como una operación en palabras y en símbolos, y cada paso se escribe en su propia línea para que la secuencia no se pierda en un párrafo denso.",
    },
    {
      need: "low-vision",
      alternative:
        "El equilibrio se describe en palabras y las ecuaciones quedan en un bloque grande de alto contraste; ningún significado depende de un exponente pequeño ni del color.",
    },
    {
      need: "dyslexia",
      alternative:
        "La lección usa un ejemplo resuelto por idea y mantiene la operación a la izquierda de cada línea, con el motivo escrito por separado en vez de dentro de la ecuación.",
    },
    {
      need: "motor",
      alternative:
        "Toda la práctica se escribe o se selecciona; no se exige arrastrar términos por un equilibrio.",
    },
  ],
  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Escrito para OpenMind.",
      reproduction: "none",
      note: "Todas las explicaciones, ejemplos, prácticas y evaluaciones son originales de OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Alcance citado conforme al contenido publicado de matemáticas del GCSE para álgebra.",
      reproduction: "none",
    },
  ],
  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "es",
      status: "machine",
      translator: "OpenMind research-based Spanish draft; awaiting native Spanish teacher check",
      lessonVersion: EN.version,
    },
  ],
};
