import type { AuthoredLesson } from "../../../lesson-contract";

// Draft Spanish translation of the English negatives lesson.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "negatives",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Matemáticas, número: números negativos, ordenación y las cuatro operaciones",
    level: "De 1.º a 4.º de ESO",
    note: "Objetivo redactado a partir del contenido oficial de la asignatura; no se reproduce texto de la especificación.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Colocar números negativos en una recta numérica (en México, recta de números con signo). Ordenar un conjunto mixto. Decir por qué una cifra mayor por debajo de cero da un número menor.",
      evidence:
        "El alumno ordena correctamente menos nueve, menos cuatro, cero y dos, y dice que menos nueve está más a la izquierda, así que es menor aunque nueve sea la cifra mayor.",
    },
    {
      statement:
        "Restar un número negativo. Leerlo como deshacer un movimiento a la izquierda. Mostrar la dirección en una recta numérica.",
      evidence:
        "El alumno calcula 5 menos menos tres como 8 y explica que eliminar una deuda de tres le deja tres mejor, en lugar de restar los tamaños para obtener 2.",
    },
    {
      statement:
        "Decidir el signo de un producto o de un cociente antes de calcular. Comprobar una división con su multiplicación.",
      evidence:
        "El alumno dice que menos dos por menos tres debe ser positivo porque la dirección se invierte dos veces, da 6 y lo comprueba con 6 dividido por menos tres igual a menos dos.",
    },
    {
      statement:
        "Usar las mismas cuatro operaciones con fracciones negativas. Ordenarlas por posición. Encontrar un denominador común antes de sumar o restar.",
      evidence:
        "El alumno calcula menos dos tercios más un cuarto como menos cinco doceavos, y menos tres cuartos dividido por dos quintos como menos quince octavos, decidiendo el signo antes de calcular.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "fractions", "fraction-ops"],
    check: [
      {
        id: "n1",
        question: "En 156, ¿cuánto vale el 5?",
        answer: "Cincuenta, porque está en la columna de las decenas.",
        targets: ["place-value"],
      },
      {
        id: "n2",
        question: "¿Qué número está más lejos de cero: 7 o 2?",
        answer: "Siete, por cinco pasos.",
        targets: ["place-value"],
      },
      {
        id: "n3",
        question: "¿Qué es mayor, tres cuartos o dos tercios?",
        answer:
          "Tres cuartos: en doceavos son nueve doceavos y ocho doceavos. Los dos últimos objetivos comparan y calculan con fracciones negativas, así que esta comparación positiva debe estar segura. Si no lo está, lee la lección de fracciones antes de continuar.",
        targets: ["fractions"],
      },
      {
        id: "n4",
        question: "Calcula dos tercios más un cuarto.",
        answer:
          "Once doceavos: ocho doceavos más tres doceavos. Los objetivos de fracciones usan el mismo método de denominador común con signos. Si no está seguro, usa la lección de operaciones con fracciones para reconstruirlo antes de la última sección.",
        targets: ["fraction-ops"],
      },
    ],
  },

  introduction: {
    hook:
      "Un aparcamiento subterráneo numera sus plantas menos uno, menos dos y menos tres. Menos dos no significa que quites dos coches. Es una planta, dos niveles por debajo de la calle. Un número negativo es una posición. Cuando lo ves así, todas las preguntas sobre negativos tratan de lugar y movimiento.",
    why:
      "Una temperatura bajo cero y una deuda usan la misma imagen. Una profundidad bajo el mar también. Un punto bajo el eje x también. El signo dice de qué lado de cero está el valor. Las cifras dicen a qué distancia de cero llega. Todas las reglas de esta lección vienen de esa imagen. Quien olvida una regla puede reconstruirla. Planifica dos sesiones. Haz primero la recta de números enteros, la ordenación, la resta y las reglas de signo. Haz la sección de fracciones negativas después. Esa sección necesita denominadores comunes y multiplicación de fracciones. Las preguntas iniciales tercera y cuarta comprueban primero ese terreno.",
  },

  explanation: [
    {
      heading: "Por debajo de cero sigue siendo una posición",
      paragraphs: [
        "Un número negativo es una posición en la recta numérica. No es un signo menos pegado a una cantidad. Las temperaturas bajo cero, las plantas bajo tierra, las profundidades bajo el agua y las deudas van en la misma dirección. Esa dirección es hacia abajo, hacia la izquierda o por debajo de la línea donde está el cero. Dos son dos pasos a la derecha de cero. Menos dos son dos pasos a la izquierda. Los dos están a dos pasos de cero, en lados opuestos.",
        "La distancia a cero y la posición son dos cosas distintas. Por eso ordenar negativos sorprende. Siete es mayor que dos. Pero menos siete está más a la izquierda que menos dos. Así que menos siete es el número menor. Las cifras dicen a qué distancia de cero está el valor. El signo dice de qué lado. Leer de izquierda a derecha da de menor a mayor. Así que menos siete va antes que menos dos.",
      ],
    },
    {
      heading: "Sumar mueve a la derecha, restar mueve a la izquierda",
      paragraphs: [
        "Sumar te mueve por la línea. Restar te mueve en la otra dirección. El signo del número dice hacia dónde va el movimiento. Sumar cuatro mueve cuatro pasos a la derecha. Sumar menos cuatro mueve cuatro pasos a la izquierda. Restar tres mueve tres a la izquierda. Restar menos tres deshace un movimiento a la izquierda. Así que te envía tres a la derecha. La operación nombra el movimiento. El signo nombra la dirección.",
        "Así que cinco menos menos tres es ocho, no dos. Una deuda de tres se cancela. Ya no debes tres, así que estás tres mejor. Tu posición sube de cinco a ocho. Léelo como un viaje. Empieza en cinco. Elimina un movimiento de tres a la izquierda. Aterrizas en ocho. Comprueba la respuesta en la línea. Eso detecta el error común de restar los tamaños. Los signos deciden la respuesta, no los tamaños.",
      ],
    },
    {
      heading: "Dos negativos dan un positivo",
      paragraphs: [
        "Multiplicar por un número negativo invierte la dirección. Dos negativos la invierten dos veces. Eso te devuelve a donde empezaste. Seis por menos uno es menos seis. Aplica menos uno otra vez y obtienes seis. Por eso dos negativos dan un positivo. Cada factor negativo cambia el signo una vez. Dos cambios se cancelan. La división sigue la misma regla. Una división pregunta qué número multiplicado por el divisor da el resultado.",
        "Un patrón muestra la regla sin enunciarla. Mantén el segundo factor en menos tres. Tres por menos tres es menos nueve. Dos por menos tres es menos seis. Uno por menos tres es menos tres. Cero por menos tres es cero. Cada vez que el primer factor baja uno, el producto sube tres. Continúa el patrón. Menos uno por menos tres es tres. Menos dos por menos tres es seis. Los mismos pasos valen para cualquier factor negativo fijo. Así que la regla de signos no es un caso especial.",
      ],
    },
    {
      heading: "Una fracción también puede estar por debajo de cero",
      paragraphs: [
        "Una fracción es un número, así que tiene un lugar en la misma recta. Menos dos tercios es dos tercios de paso a la izquierda de cero. Menos tres cuartos es tres cuartos de paso a la izquierda. Para ordenarlas, usa un denominador común. Menos dos tercios es menos ocho doceavos. Menos tres cuartos es menos nueve doceavos. Menos nueve doceavos está más a la izquierda. Así que menos tres cuartos es el número menor. El signo no cambia cómo se comparan las fracciones. Cambia de qué lado de cero están.",
        "Las cuatro operaciones usan las mismas reglas de signo, con la aritmética de fracciones que ya conoces. Suma o resta solo cuando los denominadores coinciden. Menos dos tercios más un cuarto es menos ocho doceavos más tres doceavos. Eso es menos cinco doceavos. El término negativo es mayor en tamaño, así que la respuesta sigue siendo negativa. Para multiplicar y dividir, decide primero el signo. Después trabaja con los tamaños. Menos dos tercios por menos un medio es un tercio positivo. Menos tres cuartos dividido por dos quintos es menos tres cuartos por cinco medios. Eso es menos quince octavos. Una fracción negativa no es un tipo nuevo de número. Es la misma aritmética con una dirección.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.number-line",
      body:
        "Empieza en cinco. Menos tres es un movimiento de tres a la izquierda. Restarlo elimina ese movimiento. Así que vas tres a la derecha en su lugar. Terminas en ocho.",
      notation: "5 − (−3) = 8",
      caption:
        "La flecha da la vuelta. No se acorta. Eliminar un movimiento a la izquierda hace que la posición vaya a la derecha. Por eso la respuesta crece.",
      figure: {
        spec: {
          kind: "number-line",
          min: -2,
          max: 9,
          ticks: [
            { value: 0, label: "0" },
            { value: 2, label: "2" },
            { value: 4, label: "4" },
            { value: 6, label: "6" },
            { value: 8, label: "8" },
          ],
          marks: [
            { value: 5, label: "5" },
            { value: 8, label: "8" },
          ],
          jump: { from: 5, to: 8, label: "+3" },
        },
        caption:
          "La flecha muestra el resultado de 5 − (−3). Tres lugares a la derecha de 5 aterrizan en 8. Restar un negativo da la misma respuesta que sumar su tamaño. Las marcas muestran esa dirección. Así que la regla es un movimiento por la línea. No es un signo que memorizar.",
      },
    },
    {
      id: "r2",
      kind: "maths.number-line",
      body:
        "Cuatro valores en una línea: menos nueve, menos cuatro, cero y dos. Léelos de izquierda a derecha.",
      notation: "−9 < −4 < 0 < 2",
      caption:
        "De izquierda a derecha es de menor a mayor. Menos nueve está más a la izquierda, así que es el menor. Sin embargo, nueve es la cifra mayor de la línea.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Decide el signo de un producto antes de multiplicar. Cada factor negativo cambia el signo una vez. El tamaño es el producto de los dos tamaños.",
      notation: "(−2) × (−3) = 6",
      caption:
        "Dos cambios devuelven el signo positivo. El tamaño es seis. Viene de multiplicar los dos tamaños. Los signos no cambian el tamaño.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body: "Un denominador común convierte una comparación de fracciones en una comparación de posiciones.",
      notation: "−2/3 = −8/12   −3/4 = −9/12   so −3/4 < −2/3",
      caption:
        "Los dos valores están a la izquierda de cero. Menos nueve doceavos está más a la izquierda que menos ocho doceavos. Así que es el número menor.",
    },
    {
      id: "r5",
      kind: "maths.expression",
      body: "Decide primero el signo. Multiplica o divide los tamaños después.",
      notation: "−3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8",
      caption:
        "Un valor negativo hace negativo el cociente. Dividir por dos quintos es lo mismo que multiplicar por cinco medios. Así que el tamaño es quince octavos.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Calcula 5 − (−3).",
      steps: [
        {
          move: "Empieza en 5. Deshaces un movimiento de 3 a la izquierda.",
          why:
            "Restar un negativo deshace un movimiento a la izquierda. El viaje da la vuelta. No continúa.",
        },
        {
          move: "Deshacer tres a la izquierda significa tres a la derecha. Muévete de 5 a 8.",
          why:
            "El tamaño del movimiento no cambia. Solo se invierte su dirección. Eso es lo que hace el doble signo.",
        },
        {
          move: "Escribe la respuesta como 8. Después compruébala sumando: 8 + (−3) = 5.",
          why:
            "Sumar el negativo de vuelta devuelve el valor inicial. Eso muestra que invertiste la dirección.",
        },
      ],
      answer: "8",
    },
    {
      id: "w2",
      prompt: "Calcula (−2) × (−3) continuando un patrón y comprueba el signo.",
      steps: [
        {
          move:
            "Mantén el segundo factor en menos tres. Baja el primer factor un paso cada vez. 3 × (−3) = −9. 2 × (−3) = −6. 1 × (−3) = −3. 0 × (−3) = 0.",
          why:
            "Cada línea es una copia menos de la misma cantidad negativa. La aritmética impone el patrón. Mantener fijo el segundo factor hace que la última línea sea el producto que necesitas.",
        },
        {
          move: "El producto sube 3 cada vez que el primer factor baja 1.",
          why:
            "El tamaño del paso es el tamaño del segundo factor. Una copia menos quita esa cantidad de un total negativo.",
        },
        {
          move:
            "Continúa dos líneas más. (−1) × (−3) = 3. Después (−2) × (−3) = 6. Compruébalo con 6 ÷ (−3) = −2.",
          why:
            "El producto sigue ahora la misma regla dos líneas seguidas. No cambiaste a otro segundo factor. La división devuelve el primer factor y confirma el signo. Un positivo dividido por un negativo es negativo.",
        },
      ],
      answer: "6",
    },
    {
      id: "w3",
      prompt: "Calcula −2/3 + 1/4.",
      steps: [
        {
          move: "Escribe las dos fracciones con el denominador común 12. −2/3 = −8/12 y 1/4 = 3/12.",
          why:
            "Los doceavos son una unidad común. Ahora puedes sumar los numeradores. Cada fracción conserva su valor. Multiplicaste arriba y abajo por el mismo número.",
        },
        {
          move: "Suma los numeradores con signo. −8 + 3 = −5. Así que la suma es −5/12.",
          why:
            "El término negativo es mayor en tamaño, así que el resultado sigue siendo negativo. Sumar tres doceavos a menos ocho doceavos mueve a la derecha. No llega a cero.",
        },
        {
          move: "Comprueba en la línea. −2/3 es aproximadamente −0.67. Suma 0.25 y te mueves a la derecha hasta aproximadamente −0.42. Eso es −5/12.",
          why:
            "La respuesta debe estar entre −2/3 y 0. Solo sumaste un cuarto positivo. Menos cinco doceavos es aproximadamente −0.42, que encaja.",
        },
      ],
      answer: "−5/12",
    },
    {
      id: "w4",
      prompt: "Calcula −3/4 ÷ 2/5.",
      steps: [
        {
          move: "Decide primero el signo. Hay un valor negativo, así que el cociente es negativo.",
          why:
            "La división sigue la misma regla de signos que la multiplicación. Un factor negativo cambia el signo una vez.",
        },
        {
          move: "Sustituye dividir por 2/5 por multiplicar por su recíproco. El recíproco es 5/2. Así que calcula 3/4 × 5/2.",
          why:
            "Dividir por una fracción pregunta cuántas caben. Multiplicar por el recíproco da la misma cuenta. Tres cuartos dividido por dos quintos es tres cuartos por cinco medios.",
        },
        {
          move: "Multiplica los tamaños. 3 × 5 = 15 y 4 × 2 = 8. Así que el tamaño es 15/8. Aplica el signo y obtienes −15/8, o −1 7/8.",
          why:
            "La respuesta es mayor en tamaño que tres cuartos. Dividir por un número menor que uno aumenta la cuenta. Compruébalo: −15/8 × 2/5 = −30/40 = −3/4.",
        },
      ],
      answer: "−15/8 (o −1 7/8)",
    },
    {
      id: "w5",
      prompt: "¿Qué es menor, −3/4 o −2/3?",
      steps: [
        {
          move: "Escribe las dos fracciones con denominador 12. −3/4 = −9/12 y −2/3 = −8/12.",
          why:
            "Un denominador común hace que todas las piezas sean del mismo tamaño. Los numeradores son entonces cuentas de una misma unidad. Puedes compararlos directamente.",
        },
        {
          move: "Compara las posiciones. −9/12 está un doceavo más a la izquierda que −8/12.",
          why:
            "En la recta numérica, más a la izquierda significa menor. Los signos negativos no invierten eso. Colocan los dos valores a la izquierda de cero.",
        },
        {
          move: "Así que −3/4 es menor. Comprueba con decimales: −0.75 es menos que −0.666... .",
          why:
            "La comprobación decimal coincide con la comparación de fracciones. La conclusión no se apoya en una sola notación.",
        },
      ],
      answer: "−3/4",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Menos siete es mayor que menos dos, porque siete es mayor que dos.",
      whyItFails:
        "El orden en la recta numérica trata de la posición, no de la distancia. Menos siete está más a la izquierda que menos dos. Más a la izquierda es menor. Así que comparar las cifras da la respuesta contraria. Una temperatura de menos siete es más fría que menos dos. Puedes comprobarlo.",
      correction:
        "Compara posiciones, no cifras. Pon los dos números en la línea y lee de izquierda a derecha. Cuando los signos son distintos, el negativo siempre es el menor. Cuando los dos son negativos, cifras mayores dan un número menor.",
      contrast: {
        wrong: "−7 > −2, porque 7 es mayor que 2",
        right: "−7 < −2, porque −7 está más a la izquierda y siete grados más frío",
      },
    },
    {
      id: "m2",
      belief: "5 − (−3) = 2, porque restar siempre hace un número menor.",
      whyItFails:
        "Restar hace un número menor solo cuando restas una cantidad positiva. Restar un negativo elimina una deuda. Así que el total sube en el tamaño de esa deuda. Cancela tres de deuda y el deudor está tres mejor. La posición sube a 8, no baja a 2.",
      correction:
        "Reescribe toda resta de un negativo como suma. 5 − (−3) se convierte en 5 + 3. Entonces la dirección está clara. La recta numérica coincide con la respuesta.",
      contrast: {
        wrong: "5 − (−3) = 2, porque restar lo hace menor",
        right: "5 − (−3) = 8, porque eliminar una deuda de 3 deja 3 más que antes",
      },
    },
    {
      id: "m3",
      belief: "−2/3 + 1/4 = −1/7, porque sumas las partes de arriba y las de abajo.",
      whyItFails:
        "Los denominadores nombran el tamaño de las piezas. Tercios y cuartos son tamaños distintos. Sumarlos como si fueran cuentas de una misma pieza está mal. El denominador que obtienes no es una unidad común. Esa respuesta no describe ninguna cantidad real. Reescribe primero las dos con 12. −8/12 + 3/12 = −5/12.",
      correction:
        "Encuentra primero un denominador común. Después suma solo los numeradores. El signo viaja con cada numerador. Así que el término negativo suma −8 doceavos, no +8 doceavos.",
      contrast: {
        wrong: "−2/3 + 1/4 = −1/7",
        right: "−2/3 + 1/4 = −5/12",
      },
    },
    {
      id: "m4",
      belief: "−3/4 ÷ 2/5 = −3/4 × 2/5, porque dividir por una fracción solo significa multiplicar.",
      whyItFails:
        "Dividir por dos quintos pregunta cuántos dos quintos caben en menos tres cuartos. Ese resultado es mayor que multiplicar por dos quintos. El recíproco es cinco medios, no dos quintos. Multiplicar por la misma fracción hace la respuesta menor. También invierte la operación.",
      correction:
        "Mantén la primera fracción. Cambia la división por multiplicación. Da la vuelta a la segunda fracción. −3/4 × 5/2 = −15/8. Decide primero el signo y después multiplica los tamaños.",
      contrast: {
        wrong: "−3/4 ÷ 2/5 = −6/20",
        right: "−3/4 ÷ 2/5 = −15/8",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Ordena de menor a mayor: −4, 2, −9, 0.",
      hint: "Encuentra dónde está cada valor respecto de cero antes de comparar dos de ellos.",
      answer: "−9, −4, 0, 2",
      feedback: {
        correct: "Ordenar por posición en la línea y no por tamaño de la cifra da esto directamente.",
        incorrect:
          "Menos nueve está más a la izquierda, así que va primero; las cifras solo dicen a qué distancia de cero está cada valor.",
      },
    },
    {
      id: "p2",
      prompt: "Calcula 3 − (−6).",
      hint: "Restar un negativo deshace un movimiento a la izquierda, así que la posición va a la derecha.",
      answer: "9, porque deshacer un movimiento de 6 a la izquierda desde 3 aterriza en 9",
      feedback: {
        correct: "El doble signo invirtió la dirección y la respuesta creció, que es la comprobación de que funcionó.",
        incorrect:
          "Tres con un movimiento de seis a la izquierda eliminado viaja seis a la derecha en su lugar, hasta llegar a nueve.",
      },
    },
    {
      id: "p3",
      prompt: "Calcula (−4) × 5 y decide el signo antes de multiplicar.",
      hint: "Un factor negativo cambia el signo una vez; el tamaño es 4 multiplicado por 5.",
      answer: "−20, porque un factor negativo hace negativo el producto",
      feedback: {
        correct: "El signo se decidió por el número de factores negativos, no por las cifras.",
        incorrect:
          "Cuatro por cinco es veinte, y un factor negativo hace negativo ese producto, así que la respuesta es menos veinte.",
      },
    },
    {
      id: "p4",
      prompt: "Ordena de menor a mayor: −3/4, −1/2, −7/8.",
      hint: "Escribe los tres con denominador 8 antes de compararlos.",
      answer: "−7/8, −3/4, −1/2, porque en octavos son −7/8, −6/8 y −4/8",
      feedback: {
        correct: "Un denominador común convirtió una comparación de fracciones en una comparación de posiciones.",
        incorrect:
          "En octavos los valores son −7/8, −6/8 y −4/8. El más negativo está más a la izquierda, así que va primero.",
      },
    },
    {
      id: "p5",
      prompt: "Calcula −1/2 + 3/4.",
      hint: "Escribe las dos fracciones con denominador 4 y después suma los numeradores con signo.",
      answer: "1/4, porque −2/4 + 3/4 = 1/4",
      feedback: {
        correct: "El denominador común permitió combinar directamente los numeradores con signo.",
        incorrect:
          "Menos un medio es menos dos cuartos. Sumar tres cuartos da un cuarto, que sigue siendo positivo pero menor que tres cuartos.",
      },
    },
    {
      id: "p6",
      prompt: "Calcula (−2/3) × (−3/5).",
      hint: "Decide el signo por el número de factores negativos antes de multiplicar los tamaños.",
      answer: "2/5, porque dos factores negativos dan un producto positivo y 6/15 se simplifica a 2/5",
      feedback: {
        correct: "Decidiste primero el signo y después simplificaste el tamaño.",
        incorrect:
          "Dos factores negativos hacen positivo el producto. Multiplica los tamaños para obtener 6/15, después divide arriba y abajo por 3 para obtener 2/5.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcula −6 + 9.",
      modelAnswer: "3",
      marking: [
        "Mueve nueve lugares a la derecha desde menos seis en lugar de sumar los tamaños sin tener en cuenta el signo.",
        "Da el resultado como 3.",
      ],
      check: { accepted: ["3", "+3"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un alumno escribe (−2) × (−3) = −6 y dice que dos negativos siempre dan un negativo. Explica qué está mal y da el producto correcto.",
      modelAnswer:
        "Cada factor negativo invierte la dirección, así que dos factores negativos la invierten dos veces y el producto es positivo. El tamaño es dos por tres, que es seis, así que el producto es 6 y no menos seis. La comprobación con la división lo confirma: seis dividido por menos tres es menos dos, que devuelve el factor que se multiplicó. El alumno aplicó la regla de un factor negativo a un producto que tiene dos.",
      marking: [
        "Afirma que cada factor negativo cambia el signo, así que dos cambios se cancelan.",
        "Da el producto como 6 con el tamaño dos por tres.",
        "Comprueba la respuesta dividiendo y nombra la regla que el alumno aplicó de más.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt: "Calcula −2/3 + 1/4. Muestra el denominador común.",
      modelAnswer:
        "−2/3 = −8/12 y 1/4 = 3/12, así que −2/3 + 1/4 = −8/12 + 3/12 = −5/12.",
      marking: [
        "Parte (a): escribe −2/3 como −8/12 (1 punto).",
        "Parte (b): suma los numeradores con signo para obtener −5 (1 punto).",
        "Parte (b): escribe la respuesta como −5/12 (1 punto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "¿Cuál es el numerador cuando −2/3 se escribe con denominador 12?",
            marks: 1,
            answer: -8,
            explanation:
              "Multiplicar el numerador y el denominador de −2/3 por 4 da −8/12. El numerador es −8; el signo negativo pertenece a la fracción entera.",
          },
          {
            id: "b",
            prompt: "Por tanto, calcula −2/3 + 1/4. Da tu respuesta como fracción.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "−5/12",
                accept: ["-5/12", "−5/12"],
              },
            ],
            explanation:
              "−8/12 + 3/12 = −5/12. El término negativo es mayor en tamaño, así que el resultado sigue siendo negativo.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "structured",
      prompt: "Calcula −3/4 ÷ 2/5. Da tu respuesta como fracción o número mixto.",
      modelAnswer:
        "−3/4 ÷ 2/5 = −3/4 × 5/2 = −15/8 = −1 7/8.",
      marking: [
        "Parte (a): identifica el recíproco 5/2 (1 punto).",
        "Parte (b): multiplica 3/4 por 5/2 para obtener 15/8 (1 punto).",
        "Parte (b): aplica el signo negativo, dando −15/8 o −1 7/8 (1 punto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "¿Cuál es el recíproco de 2/5?",
            marks: 1,
            response: "short",
            short: [
              {
                id: "a1",
                marks: 1,
                label: "5/2",
                accept: ["5/2", "5 / 2"],
              },
            ],
            explanation:
              "El recíproco de una fracción intercambia su numerador y su denominador: el recíproco de 2/5 es 5/2.",
          },
          {
            id: "b",
            prompt: "Por tanto, calcula −3/4 ÷ 2/5.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "−15/8",
                accept: ["-15/8", "−15/8", "-1 7/8", "−1 7/8"],
              },
            ],
            explanation:
              "−3/4 × 5/2 = −15/8. El cociente es negativo porque hay un valor negativo, y su tamaño es mayor que 3/4 porque se dividió por un número menor que 1.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt: "¿Qué es menor, −3/4 o −2/3? Explica usando un denominador común.",
      modelAnswer:
        "−3/4 = −9/12 y −2/3 = −8/12. Los dos están a la izquierda de cero, y −9/12 está más a la izquierda que −8/12, así que −3/4 es menor. Escribir las dos con 12 convierte la comparación en una comparación de cuentas de una pieza del mismo tamaño: −9 es menos que −8. Los decimales coinciden: −0.75 es menos que −0.666... .",
      marking: [
        "Escribe las dos fracciones con denominador 12, u otro denominador común (1 punto).",
        "Concluye que −3/4 es menor porque está más a la izquierda (1 punto).",
      ],
    },
    {
      id: "a6",
      kind: "short-answer",
      prompt: "Ordena −4, 2, −9 y 0 de menor a mayor.",
      modelAnswer: "−9, −4, 0, 2",
      marking: [
        "Coloca los números negativos a la izquierda de cero y los ordena por posición, así que −9 es menor que −4 aunque 9 sea mayor que 4.",
        "Da el orden completo −9, −4, 0, 2.",
      ],
      check: { accepted: ["-9, -4, 0, 2", "−9, −4, 0, 2", "-9,-4,0,2", "−9,−4,0,2"] },
    },
    {
      id: "a7",
      kind: "constructed-response",
      prompt: "Calcula 3 − (−6). Explica por qué la respuesta es mayor que 3. Comprueba sumando.",
      modelAnswer:
        "3 − (−6) = 3 + 6 = 9. Restar un movimiento de seis a la izquierda elimina ese movimiento a la izquierda, que es lo mismo que moverse seis a la derecha. La respuesta es mayor que 3 porque el punto de partida se mueve en dirección positiva. La comprobación es 9 + (−6) = 3, que devuelve el número con el que empezamos.",
      marking: [
        "Reescribe la resta como suma del opuesto, 3 + 6 (1 punto).",
        "Da la respuesta 9 (1 punto).",
        "Explica el cambio de dirección: eliminar un movimiento a la izquierda mueve el resultado a la derecha (1 punto).",
        "Comprueba con 9 + (−6) = 3 (1 punto).",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "En la cima de una montaña la temperatura es −7 °C y en el nivel del mar es 3 °C. Un alumno dice que la diferencia es 4 °C, porque 7 − 3 = 4. Da la diferencia correcta y explica qué representa la resta.",
      whyItTransfers:
        "El alumno debe elegir una diferencia con signo en lugar de una diferencia de tamaños, y después interpretar el número como un tramo en la línea. Esa elección es el concepto, y ningún cálculo aislado en la página muestra si se hizo.",
      answer:
        "La diferencia es 10 °C, porque 3 − (−7) = 10: desde la cima hasta el nivel del mar la temperatura sube diez grados y cruza cero por el camino. Restar 3 de 7 mide la separación entre las dos cifras e ignora de qué lado de cero está la cima.",
      marking: [
        "Da 10 °C.",
        "Escribe la resta con signo, 3 − (−7), y no 7 − 3.",
        "Explica que el tramo cruza cero y que el alumno comparó tamaños en lugar de posiciones.",
      ],
    },
    {
      id: "t2",
      prompt:
        "Un submarino está a −3/4 km respecto del nivel del mar y desciende otros 2/5 km. ¿Cuál es su nueva posición? Explica por qué la respuesta es más negativa que cualquiera de los valores iniciales.",
      whyItTransfers:
        "Las dos cantidades son fracciones negativas, y la operación es una suma de dos movimientos a la izquierda. El alumno debe encontrar un denominador común y conservar la dirección, en lugar de restar los tamaños porque un valor ya es negativo.",
      answer:
        "La nueva posición es −23/20 km, o −1 3/20 km: −3/4 − 2/5 = −15/20 − 8/20 = −23/20. Los dos movimientos son hacia abajo, así que la posición va más a la izquierda y el resultado es más negativo que cualquiera de los valores iniciales.",
      marking: [
        "Escribe las dos fracciones con denominador 20 (u otro denominador común).",
        "Suma los numeradores con signo para obtener −23/20, o −1 3/20 km.",
        "Explica que dos movimientos hacia abajo hacen la posición más negativa.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Calcula 4 − (−6).",
      answer: "10, porque eliminar un movimiento de seis a la izquierda desde cuatro aterriza en diez.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Calcula (−3) × (−4) y di cuántos cambios de signo hay.",
      answer: "12, porque dos factores negativos cambian el signo dos veces.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "La temperatura sube de −8 °C a 3 °C. Calcula el aumento y escribe la resta que lo muestra.",
      answer:
        "11 °C. El cambio es 3 − (−8) = 11: restar un movimiento negativo lo deshace, así que la temperatura cruza cero y sube once grados en total.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Calcula −1/2 + 3/4.",
      answer: "1/4, porque −2/4 + 3/4 = 1/4.",
      when: "week-later",
    },
    {
      id: "x5",
      prompt: "Calcula (−2/3) × (−3/5).",
      answer: "2/5, porque dos factores negativos dan un producto positivo y 6/15 se simplifica a 2/5.",
      when: "month-later",
    },
  ],

  summary: [
    "Un número negativo es una posición a la izquierda de cero. El signo dice de qué lado. Las cifras dicen a qué distancia.",
    "De izquierda a derecha en la línea es de menor a mayor. Así que menos siete es menor que menos dos.",
    "Restar un negativo deshace un movimiento a la izquierda. Por eso 5 − (−3) = 8.",
    "Cada factor negativo cambia el signo una vez. Así que dos negativos dan un producto positivo.",
    "Las fracciones negativas siguen las mismas reglas. Ordénalas por posición después de un denominador común. Decide el signo antes de multiplicar o dividir.",
    "Para dividir por una fracción, multiplica por su recíproco. El signo se decide por separado del tamaño.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada viaje se anuncia como un inicio, una dirección y un final, así que un movimiento a la izquierda se oye como una dirección y no como un signo menos delante de un número. Una fracción negativa se anuncia como «menos dos tercios», manteniendo el signo unido a la fracción entera.",
    },
    {
      need: "dyslexia",
      alternative:
        "El signo y el tamaño de cada número se etiquetan por separado en los ejemplos resueltos, así que un signo menos nunca se lee como un guion entre dos cantidades.",
    },
    {
      need: "motor",
      alternative:
        "Las respuestas se escriben como números con signo, así que ordenar y restar negativos nunca exige arrastrar marcadores por una línea.",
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
