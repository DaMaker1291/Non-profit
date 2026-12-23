import type { AuthoredLesson } from "../../../lesson-contract";
import { MATHS_FRACTION_OPS as EN } from "../fraction-ops";

// Batch 45 — versión española provisional de fraction-ops.
// Variante: español peninsular (España). Donde México usa otro término escolar,
// aparece una vez entre paréntesis.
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
    reference: "LOMLOE y SEP: fracciones, operaciones con fracciones y números racionales",
    level: "De 5.º de primaria al inicio de la educación secundaria",
    note: "Objetivo redactado a partir de los contenidos publicados; no se reproduce texto curricular.",
  },
  objectives: [
    {
      statement:
        "Sumar y restar fracciones con denominadores distintos. Reescribirlas primero con un denominador común. Decir por qué los numeradores no pueden sumarse antes de que los tamaños de las partes sean iguales.",
      evidence:
        "El alumno reescribe un tercio y un cuarto como cuatro doceavos y tres doceavos, obtiene siete doceavos y dice que los tamaños tenían que ser iguales antes de sumar las cantidades de partes.",
    },
    {
      statement:
        "Multiplicar dos fracciones propias positivas. Una fracción propia tiene un numerador menor que su denominador. Leer la multiplicación como una parte de una cantidad. Decir por qué la respuesta es menor que cada fracción. Después decir por qué un factor mayor que uno la hace mayor.",
      evidence:
        "El alumno calcula dos tercios de tres quintos como seis quinceavos, lo simplifica a dos quintos y explica que una parte de una parte es menor. También calcula tres medios por ocho tercios como cuatro y explica que el factor mayor que uno hace que el producto sea mayor que ocho tercios.",
    },
    {
      statement:
        "Dividir entre una fracción. Preguntar cuántas veces cabe el divisor en el dividendo. Usar eso para explicar por qué se invierte la segunda fracción y se multiplica.",
      evidence:
        "El alumno responde que dos tercios divididos entre un sexto dan 4, diciendo que cuatro sextos caben en dos tercios, y lo confirma con dos tercios multiplicados por seis sobre uno.",
    },
    {
      statement:
        "Cambiar un número mixto a fracción impropia. Un número mixto es un número entero y una fracción (en México, fracción mixta). Una fracción impropia tiene un numerador al menos tan grande como su denominador. Cambiar los números mixtos antes de sumar, restar, multiplicar o dividir.",
      evidence:
        "El alumno convierte 2 3/4 en 11/4, suma 1 1/2 como 6/4 para obtener 17/4 = 4 1/4 y explica por qué las partes enteras no pueden combinarse aparte con una parte fraccionaria impropia.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["fractions"],
    check: [
      {
        id: "f1",
        question: "¿Qué te dice el 4 en tres cuartos?",
        answer: "Que el entero se corta en cuatro partes iguales, y cada parte es un cuarto.",
        targets: ["fractions"],
      },
      {
        id: "f2",
        question: "¿Un medio y tres sextos representan la misma cantidad?",
        answer:
          "Sí, porque multiplicar el numerador y el denominador por tres cambia la escritura, no el valor.",
        targets: ["fractions"],
      },
    ],
  },
  introduction: {
    hook:
      "Una receta pide dos tercios de taza. La jarra está marcada en doceavos. Nada está mal. Dos tercios no es otra cantidad en doceavos. Es la misma cantidad en partes de otro tamaño. La mayoría de los errores con fracciones son sobre el tamaño de la parte. No son sobre la aritmética.",
    why:
      "El denominador indica el tamaño de una parte. El numerador cuenta cuántas partes tienes. Solo puedes sumar cuentas cuando los tamaños son iguales. Tres metros más cuatro metros son siete metros. Tres metros más cuatro centímetros todavía no son siete de nada. Las fracciones funcionan igual. Cuando ves eso, las cuatro operaciones dejan de ser reglas para memorizar.",
  },
  explanation: [
    {
      heading: "El denominador es un tamaño",
      paragraphs: [
        "Una fracción lleva dos datos. El número de abajo, llamado denominador, indica el tamaño de una parte. Los cuartos son mayores que los sextos, porque el mismo entero se corta en menos piezas. El número de arriba, llamado numerador, cuenta cuántas partes tienes. Tres cuartos más un cuarto es fácil. Las dos cuentas usan el mismo tamaño, así que cuatro cuartos forman un entero. Un tercio más un cuarto no es ese tipo de suma. Las partes contadas tienen tamaños distintos.",
        "La medida funciona igual. Tres metros más cuatro metros son siete metros. Tres metros más cuatro centímetros todavía no son siete de nada hasta que conviertes una unidad. Una suma como un tercio más un cuarto debe reescribirse primero. Hasta entonces, las cuentas no significan lo mismo. Ver que los tamaños son distintos es la parte difícil. La aritmética después de eso es conteo normal.",
      ],
    },
    {
      heading: "Un denominador común cambia los nombres, no las cantidades",
      paragraphs: [
        "Multiplica el numerador y el denominador por el mismo número. El tamaño y la cuenta cambian juntos. El valor no cambia. Un tercio se convierte en cuatro doceavos cuando multiplicas los dos números por cuatro. Las partes son cuatro veces menores. Hay cuatro veces más partes. Un cuarto se convierte en tres doceavos cuando multiplicas los dos números por tres. Ahora las dos fracciones cuentan doceavos. Ese denominador compartido se llama denominador común.",
        "Cualquier múltiplo común sirve. El mínimo común múltiplo mantiene los números pequeños. Es el menor número que los dos denominadores dividen. Doce sirve para tercios y cuartos. Veinticuatro también funciona, pero tienes que simplificar al final. La resta necesita la misma reescritura. Quitar una cuenta de partes exige que las partes tengan el mismo tamaño. Nunca sumes los denominadores. Dos tamaños sumados dan un tamaño que no pertenece a ninguna de las fracciones.",
      ],
    },
    {
      heading: "Multiplicar significa parte de. Dividir significa cuántos caben.",
      paragraphs: [
        "Dos tercios de tres quintos significa una parte de una parte. Las dos son fracciones propias, así que la respuesta debe ser menor que cada una. Multiplica las cuentas y multiplica los tamaños. Seis quinceavos se simplifican a dos quintos. La imagen es un rectángulo cortado en cinco columnas y tres filas. Dos columnas y tres filas están sombreadas. Ese cruce es seis quinceavos. Leerlo como parte de muestra por qué la respuesta puede ser pequeña. La mitad de un medio es un cuarto, no uno. La regla tiene una condición. Si uno de los factores es mayor que uno, el producto es mayor que el otro factor. Tres medios por ocho tercios es cuatro. Cuatro es mayor que ocho tercios. Tres medios significa una copia y media, no una parte.",
        "La división hace otra pregunta. ¿Cuántos del divisor caben en el dividendo? Dos tercios divididos entre un sexto pregunta cuántos sextos caben en dos tercios. La respuesta es cuatro, porque dos tercios son cuatro sextos. Por eso invertir la segunda fracción y multiplicar da la misma cuenta. Invertir es multiplicar por el recíproco. Multiplicar por seis sobre uno cuenta sextos directamente. Dividir entre una fracción menor que uno da una respuesta mayor que el dividendo. Compruébalo antes de confiar en la cuenta.",
      ],
    },
    {
      heading: "Un número mixto y una fracción impropia nombran la misma cantidad",
      paragraphs: [
        "Dos y tres cuartos significa dos enteros más tres cuartos. Eso es un número mixto. Cada entero tiene cuatro cuartos. Dos enteros tienen ocho cuartos. Ocho cuartos más tres cuartos son once cuartos. Eso es una fracción impropia. El numerador es mayor que el denominador. La forma mixta muestra el tamaño de un vistazo. La forma impropia da una sola cuenta de un tamaño de parte. Las cuatro operaciones necesitan eso. Ninguna forma es más correcta. Cambiar de una a otra no cambia el número.",
        "Suma dos y tres cuartos a uno y medio. Cambia los dos primero. Dos y tres cuartos son once cuartos. Uno y medio son tres medios, que son seis cuartos. La suma es diecisiete cuartos. Dieciséis cuartos forman cuatro enteros. Sobra un cuarto. Así que la respuesta es cuatro y un cuarto. Sumar los enteros y las fracciones por separado da tres y cinco cuartos. Eso también es cuatro y un cuarto, pero solo después de cambiar los cinco cuartos. Parar en tres y cinco cuartos deja una fracción impropia dentro de un número mixto.",
        "La multiplicación y la división también empiezan por la forma impropia. Uno y medio por dos y dos tercios es tres medios por ocho tercios. Eso son veinticuatro sextos, o cuatro. Multiplicar los enteros y las fracciones por separado da dos y un tercio. Eso no es cuatro. Un número mixto es un solo número. No puedes multiplicar sus partes por separado.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "La ecuación reescribe 1/3 y 1/4 en doceavos para sumar partes del mismo tamaño. Dice que 4/12 + 3/12 = 7/12.",
      notation: "1/3 + 1/4 = 4/12 + 3/12 = 7/12",
      caption:
        "Multiplicar numerador y denominador por el mismo número cambia el tamaño de las partes, no el valor. Por eso 1/3 + 1/4 = 7/12.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "El modelo de área muestra 2/3 de 3/5 como el cruce sombreado de una cuadrícula de 15 partes. La ecuación dice que el cruce es 6/15, que se simplifica a 2/5.",
      notation: "2/3 × 3/5 = 6/15 = 2/5",
      caption:
        "El cruce es la parte de una parte. Hay dos filas de tres sombreadas dentro de tres columnas de cinco, así que se multiplican los numeradores y los denominadores.",
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body: "La recta numérica marca 2/3 en sextos: cada tercio son dos sextos y dos tercios son cuatro sextos. La división dice que caben 4 veces 1/6 en 2/3.",
      notation: "2/3 ÷ 1/6 = 4",
      caption:
        "Contar los sextos hasta dos tercios da cuatro. Esa es la respuesta de 2/3 ÷ 1/6 sin invertir nada.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 1,
          ticks: [
            { value: 0, label: "0" },
            { value: 1 / 6, label: "1/6" },
            { value: 2 / 6, label: "2/6" },
            { value: 3 / 6, label: "3/6" },
            { value: 4 / 6, label: "4/6" },
            { value: 5 / 6, label: "5/6" },
            { value: 1, label: "1" },
          ],
          marks: [{ value: 2 / 3, label: "2/3" }],
          jump: { from: 0, to: 2 / 3, label: "cuatro sextos" },
        },
        caption:
          "La flecha cuenta sextos de 0 a 2/3. Cuatro de ellos caben exactamente. La marca en 2/3 cae en el cuarto trazo. Así que la cuenta responde 2/3 ÷ 1/6. Mides la distancia. No inviertes nada.",
      },
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Calcula 1/3 + 1/4.",
      steps: [
        {
          move: "Los tamaños de las partes son distintos. Tercios y cuartos no se pueden contar juntos.",
          why: "Las cuentas solo significan algo cuando los tamaños son iguales. Reescribe la suma antes de sumar.",
        },
        {
          move:
            "Reescribe las dos en doceavos. 1/3 = 4/12, después de multiplicar el numerador y el denominador por 4. 1/4 = 3/12, después de multiplicar por 3.",
          why: "El mismo factor cambia el tamaño y la cuenta juntos. El valor no cambia.",
        },
        {
          move:
            "Suma las cuentas de doceavos. 4/12 + 3/12 = 7/12. Comprueba que la respuesta queda entre un tercio y un medio.",
          why: "Los doceavos ahora tienen el mismo tamaño, así que es una suma normal. La estimación confirma el tamaño del resultado.",
        },
      ],
      answer: "7/12",
    },
    {
      id: "w2",
      prompt: "Calcula 2/3 ÷ 1/6 y explica por qué la respuesta es mayor que 2/3.",
      steps: [
        {
          move: "Lee la división como una pregunta. ¿Cuántos sextos caben en dos tercios?",
          why: "La lectura de encaje convierte una regla en una cuenta. Muestra qué mide la respuesta antes de tocar los símbolos.",
        },
        {
          move: "Reescribe dos tercios en sextos. 2/3 = 4/6, porque cada tercio son dos sextos.",
          why: "Un denominador común hace comparables las cuentas. Hace el mismo papel que en la suma.",
        },
        {
          move: "Cuenta. Caben cuatro sextos, así que la respuesta es 4. Confírmalo con 2/3 × 6/1 = 12/3 = 4.",
          why: "Invertir el divisor multiplica por el número de sextos en un entero. Es la misma cuenta, obtenida directamente.",
        },
      ],
      answer: "4",
    },
    {
      id: "w3",
      prompt: "Calcula 3 1/3 + 2 1/2.",
      steps: [
        {
          move: "Cambia los dos números mixtos a fracciones impropias. 3 1/3 = 10/3 y 2 1/2 = 5/2.",
          why: "Cada entero añade el mismo denominador que la parte fraccionaria. Tres enteros son nueve tercios. Dos enteros son cuatro medios. Una cuenta de cada tamaño hace posible la suma.",
        },
        {
          move:
            "Usa el denominador común seis. 10/3 = 20/6 y 5/2 = 15/6. La suma es 35/6.",
          why: "Tercios y medios tienen tamaños distintos. Solo puedes sumar cuentas del mismo tamaño. Seis es el menor número que los dos denominadores dividen.",
        },
        {
          move:
            "Vuelve 35/6 a número mixto. 35 ÷ 6 = 5 y sobran 5. La respuesta es 5 5/6.",
          why: "Seis sextos forman un entero. Treinta y seis sextos serían seis enteros. Treinta y cinco sextos son cinco enteros y cinco sextos. Es la misma cantidad en la forma que usó la pregunta.",
        },
      ],
      answer: "5 5/6",
    },
    {
      id: "w4",
      prompt:
        "Compara dos productos: 2/3 × 3/5 y 3/2 × 8/3. Di cuál es mayor antes de calcular. Después calcula los dos y explica la diferencia.",
      steps: [
        {
          move:
            "Mira los factores primero. En 2/3 × 3/5 los dos son fracciones propias menores que uno. En 3/2 × 8/3 el factor 3/2 es mayor que uno.",
          why: "La regla del tamaño depende de los factores, no de la palabra multiplicación. Una fracción propia toma una parte. Un factor mayor que uno toma más de una copia entera.",
        },
        {
          move:
            "Para 2/3 × 3/5, multiplica las cuentas y los tamaños. 2 × 3 sobre 3 × 5 da 6/15. Eso se simplifica a 2/5. Queda por debajo de 2/3 y de 3/5.",
          why: "Dos tercios de tres quintos es una parte de tres quintos. Esa parte también queda por debajo de dos tercios, porque tres quintos es menor que uno. Las dos comparaciones valen cuando los dos factores son menores que uno.",
        },
        {
          move:
            "Para 3/2 × 8/3, multiplica. 3 × 8 sobre 2 × 3 da 24/6, que es 4. Eso es mayor que 8/3, no menor.",
          why: "Tres medios es un entero y medio. Una copia y media de ocho tercios tiene que ser más que ocho tercios. El producto no es una parte de una parte aquí.",
        },
        {
          move:
            "Enuncia la regla con su condición. Dos fracciones propias positivas tienen producto menor que cada factor. Un factor mayor que uno puede hacer el producto mayor.",
          why: "La condición forma parte de la regla. Decir que la multiplicación siempre hace menores las fracciones contradiría el segundo producto. Entonces el alumno no sabría en qué respuesta confiar.",
        },
      ],
      answer: "2/3 × 3/5 = 2/5, por debajo de los dos factores; 3/2 × 8/3 = 4, por encima de 8/3",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Sumar los numeradores y los denominadores: un tercio más un cuarto son dos séptimos.",
      whyItFails:
        "El denominador indica el tamaño de una parte. Sumar los denominadores inventa un tamaño, un séptimo, menor que las dos partes. La suma de dos fracciones positivas tiene que ser mayor que cada una. Dos séptimos es menor que un tercio. Así que la respuesta no puede estar bien. Las cuentas se sumaron con tamaños distintos. La cuenta no permite eso.",
      correction:
        "Reescribe las dos fracciones con un denominador común primero. Después suma solo los numeradores. Un tercio y un cuarto se convierten en cuatro doceavos y tres doceavos. Suman siete doceavos.",
      contrast: {
        wrong: "1/3 + 1/4 = 2/7, sumando numeradores y denominadores",
        right: "1/3 + 1/4 = 4/12 + 3/12 = 7/12, contando doceavos",
      },
    },
    {
      id: "m2",
      belief:
        "Dividir los numeradores y los denominadores también. Dos tercios divididos entre un sexto son dos dieciochoavos.",
      whyItFails:
        "Esa cuenta responde a otra pregunta. Toma dos dieciochoavos de la primera fracción. No cuenta cuántos sextos caben en ella. Dos tercios contienen cuatro sextos. La respuesta debe ser mayor que dos tercios, porque el divisor es menor que uno. Dos dieciochoavos es menor que los dos números de la pregunta. Esa es la señal de que la operación se leyó mal.",
      correction:
        "Lee la división como cuántos del divisor caben. Cuéntalos con denominador común. O invierte el divisor y multiplica. Dos tercios por seis sobre uno da cuatro.",
      contrast: {
        wrong: "2/3 ÷ 1/6 = 2/18, dividiendo numeradores y denominadores",
        right: "2/3 ÷ 1/6 = 4, porque cuatro sextos caben en dos tercios",
      },
    },
    {
      id: "m3",
      belief:
        "Multiplicar las partes enteras y después las partes fraccionarias. Así 1 1/2 × 2 2/3 = 2 1/3.",
      whyItFails:
        "Un número mixto es un solo número. No es un entero más una fracción separada para multiplicar por su cuenta. Uno y medio son tres medios. Dos y dos tercios son ocho tercios. El producto es veinticuatro sextos, que es cuatro. Multiplicar uno por dos y un medio por dos tercios da dos y un tercio. Eso es mucho menor, porque la mayor parte de cada factor quedó fuera.",
      correction:
        "Cambia todo número mixto a fracción impropia primero. Después multiplica numeradores y denominadores. Simplifica. Vuelve a mixto solo si la pregunta lo pide.",
      contrast: {
        wrong: "1 1/2 × 2 2/3 = 2 1/3, multiplicando enteros y fracciones por separado",
        right: "1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Calcula 1/2 + 1/5.",
      hint: "Medios y quintos tienen tamaños distintos; encuentra un tamaño en el que se puedan escribir los dos.",
      answer: "7/10, porque un medio es cinco décimos y un quinto es dos décimos",
      feedback: {
        correct: "Las dos fracciones se reescribieron en décimos antes de sumar las cuentas.",
        incorrect:
          "Diez sirve para medios y quintos: un medio es cinco décimos y un quinto es dos décimos, así que el total es siete décimos.",
      },
    },
    {
      id: "p2",
      prompt: "Calcula 2/3 × 3/4.",
      hint: "Léelo como dos tercios de tres cuartos, así que la respuesta debe ser menor que los dos.",
      answer: "1/2, porque seis doceavos se simplifican a un medio",
      feedback: {
        correct: "Las cuentas se multiplicaron, el resultado se simplificó y el tamaño se comprobó con las dos fracciones.",
        incorrect:
          "Multiplicar las cuentas da seis doceavos, que se simplifican a un medio, y un medio es menor que las dos fracciones.",
      },
    },
    {
      id: "p3",
      prompt: "Calcula 3/4 ÷ 1/8.",
      hint: "Pregunta cuántos octavos caben en tres cuartos.",
      answer: "6, porque tres cuartos son seis octavos",
      feedback: {
        correct: "La división se respondió como cuenta de octavos, así que la regla no fue necesaria.",
        incorrect:
          "Cada cuarto contiene dos octavos, así que tres cuartos contienen seis, y seis octavos son el entero de tres cuartos.",
      },
    },
    {
      id: "p4",
      prompt: "Calcula 2 1/4 × 1 1/3.",
      hint: "Convierte los dos números mixtos a fracciones impropias antes de multiplicar. Dos y un cuarto son nueve cuartos, y uno y un tercio son cuatro tercios.",
      answer: "3, porque 9/4 × 4/3 = 36/12 = 3",
      feedback: {
        correct:
          "Los dos números mixtos se convirtieron primero, así que las partes enteras no se multiplicaron por separado por error.",
        incorrect:
          "Dos y un cuarto son 9/4 y uno y un tercio son 4/3. Multiplicar da 36/12, que se simplifica a 3; multiplicar enteros y fracciones por separado da 2 1/12 y no es el mismo número.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcula 2/5 + 1/2.",
      modelAnswer: "9/10",
      marking: [
        "Reescribe las dos fracciones con denominador común diez, en vez de sumar numeradores y denominadores.",
        "Da nueve décimos, que es mayor que un medio, como debe ser.",
      ],
      check: { accepted: ["9/10", "0.9"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un alumno escribe un tercio más un cuarto igual a dos séptimos y dice que sumó los numeradores y los denominadores. Explica por qué esa respuesta no puede estar bien y después da la suma correcta.",
      modelAnswer:
        "Sumar los denominadores suma dos tamaños de parte, lo que produce un tamaño de un séptimo que no pertenece a ninguna de las fracciones. La suma de dos fracciones positivas tiene que ser mayor que cada sumando, y dos séptimos es menor que un tercio, así que falla una comprobación que no necesita cuentas. Las fracciones primero deben escribirse en el mismo tamaño de parte: un tercio son cuatro doceavos y un cuarto son tres doceavos, que suman siete doceavos.",
      marking: [
        "Dice que los denominadores indican tamaños de parte y no pueden sumarse.",
        "Usa la comprobación de tamaño: la suma debe superar cada fracción.",
        "Reescribe las dos fracciones en doceavos y da siete doceavos.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Calcula 4 1/5 − 2 3/4. Da la respuesta como número mixto.",
      modelAnswer: "1 9/20",
      marking: [
        "Convierte los dos números mixtos a fracciones impropias: 21/5 y 11/4.",
        "Usa el denominador común 20 y resta 55/20 de 84/20 para obtener 29/20.",
        "Convierte 29/20 de vuelta a 1 9/20.",
      ],
      check: { accepted: ["1 9/20", "29/20", "1.45"] },
    },
    {
      id: "a4",
      kind: "structured",
      prompt:
        "Un panadero tiene 3 3/4 kg de harina. Cada tanda completa de bizcochos usa 2/3 kg. Calcula el número de tandas completas. Encuentra cuánta harina sobra.",
      modelAnswer:
        "3 3/4 = 15/4. Dividir entre 2/3 es lo mismo que multiplicar por 3/2: 15/4 × 3/2 = 45/8 = 5 5/8. Así que se pueden hacer 5 tandas completas. Cinco tandas usan 5 × 2/3 = 10/3 kg. La harina que sobra es 15/4 − 10/3 = 45/12 − 40/12 = 5/12 kg. El 5/8 en 5 5/8 son cinco octavos de una tanda, no cinco octavos de kilogramo.",
      marking: [
        "Convierte 3 3/4 a la fracción impropia 15/4 (M1).",
        "Cambia la división entre 2/3 por la multiplicación por su recíproco 3/2, o usa una división equivalente con denominador común (M1).",
        "Da 45/8 o 5 5/8 (A1).",
        "Interpreta el cociente como 5 tandas completas (A1).",
        "Encuentra la masa restante como 5/12 kg, distinguiéndola de la parte fraccionaria del recuento de tandas (A1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Escribe 3 3/4 como fracción impropia.",
            marks: 1,
            answer: 3.75,
            accepted: ["15/4", "3.75"],
            explanation:
              "Tres enteros son doce cuartos, y los tres cuartos extra hacen quince cuartos. Así que 3 3/4 = 15/4. El denominador sigue siendo cuatro porque las piezas siguen siendo cuartos.",
          },
          {
            id: "b",
            prompt:
              "Calcula 3 3/4 ÷ 2/3. Muestra el cálculo y da la respuesta como número mixto.",
            marks: 2,
            answer: 5.625,
            accepted: ["45/8", "5 5/8", "5.625"],
            method: {
              id: "b:M1",
              marks: 1,
              prompt:
                "Muestra la división transformada en multiplicación por el recíproco, o una división equivalente con denominador común.",
              accept: [
                "15/4 × 3/2",
                "15/4 * 3/2",
                "15/4 ÷ 2/3",
                "45/12 ÷ 8/12",
                "45/12 / 8/12",
                "45 ÷ 8",
                "3 3/4 ÷ 2/3",
              ],
              label: "una división correcta entre 2/3 (multiplicar por 3/2 o dividir octavos en doceavos)",
            },
            explanation:
              "15/4 ÷ 2/3 significa cuántos dos tercios caben en quince cuartos. Dividir entre una fracción es multiplicar por su recíproco: 15/4 × 3/2 = 45/8. Cuarenta y cinco octavos son cinco enteros y cinco octavos, así que 5 5/8. Un método con denominador común da la misma cuenta: 45/12 ÷ 8/12 = 45 ÷ 8 = 5 5/8. El recíproco es 3/2, no 2/3: la pregunta no pide dos tercios de la harina.",
          },
          {
            id: "c",
            prompt: "¿Cuántas tandas COMPLETAS puede hacer el panadero?",
            marks: 1,
            answer: 5,
            accepted: ["5", "5 batches", "five"],
            explanation:
              "La división da 5 5/8 tandas. Cinco tandas completas usan 5 × 2/3 = 10/3 = 3 1/3 kg, y la harina restante no alcanza para otra tanda de 2/3 kg. Así que el panadero puede hacer 5 tandas completas. La parte fraccionaria del cociente es una fracción de tanda, no un número de kilogramos.",
          },
          {
            id: "d",
            prompt: "¿Cuánta harina sobra? Da la respuesta en kilogramos.",
            marks: 1,
            answer: 5 / 12,
            tolerance: { abs: 0.0001 },
            accepted: ["5/12", "5/12 kg", "5/12kg", "0.4167", "0.417"],
            unit: "kg",
            explanation:
              "Cinco tandas usan 5 × 2/3 = 10/3 kg. Resta eso de la harina inicial: 15/4 − 10/3 = 45/12 − 40/12 = 5/12 kg. El 5/8 en 5 5/8 son cinco octavos de una tanda, no cinco octavos de kilogramo. Una tanda es 2/3 kg, así que la parte restante es 5/8 × 2/3 = 5/12 kg, lo que concuerda con la resta.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "structured",
      prompt:
        "Calcula 2 1/3 × 3/4. Muestra el cálculo. Da la respuesta como número mixto en su forma más simple.",
      modelAnswer:
        "2 1/3 = 7/3. Multiplicar numeradores y denominadores da 7/3 × 3/4 = 21/12. El factor común 3 se cancela: 21/12 = 7/4, que es 1 3/4. La respuesta es mayor que 3/4, como debe ser al multiplicar por un número mayor que uno, y menor que 2 1/3, como debe ser al multiplicar por un número menor que uno.",
      marking: [
        "Convierte 2 1/3 a la fracción impropia 7/3 (M1).",
        "Multiplica los numeradores y los denominadores y después simplifica 21/12 a 7/4 o 1 3/4 (A1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Escribe 2 1/3 como fracción impropia.",
            marks: 1,
            answer: 7 / 3,
            tolerance: { abs: 0.0001 },
            accepted: ["7/3", "2.3333", "2.333"],
            explanation:
              "Dos enteros son seis tercios, porque cada entero contiene tres tercios. Suma el tercio extra: seis tercios más un tercio son siete tercios, así que 2 1/3 = 7/3. El denominador sigue siendo tres porque las piezas siguen siendo tercios.",
          },
          {
            id: "b",
            prompt:
              "Calcula 2 1/3 × 3/4. Da la respuesta como número mixto en su forma más simple.",
            marks: 1,
            answer: 1.75,
            accepted: ["7/4", "1 3/4", "1.75"],
            explanation:
              "Usa la fracción impropia: 7/3 × 3/4 = 21/12. Tanto 21 como 12 son divisibles por tres, así que 21/12 = 7/4. Siete cuartos son un entero y tres cuartos, escritos 1 3/4. El tres del numerador y el tres del denominador se cancelan antes de multiplicar, que es la misma simplificación hecha antes.",
          },
        ],
      },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Un panadero tiene 4 tazas de harina y cada hogaza necesita 2/3 de taza. Un alumno calcula 4 × 2/3 = 8/3 y dice que puede hornear dos hogazas y un poco más. Da el número correcto de hogazas. Explica qué operación pide la pregunta.",
      whyItTransfers:
        "El alumno debe decidir si la situación es una pregunta de parte de o de cuántos caben, y después elegir la operación correspondiente. La aritmética en las dos lecturas es fácil; la lectura es el concepto, y queda invisible en una cuenta aislada.",
      answer:
        "Seis hogazas, porque 4 ÷ 2/3 = 4 × 3/2 = 12/2 = 6: la pregunta pide cuántos dos tercios caben en cuatro tazas, así que es una división. Multiplicar da la harina usada por dos hogazas y dos tercios, que es la dirección equivocada: responde cuánta, no cuántas.",
      marking: [
        "Da 6 hogazas.",
        "Escribe la división 4 ÷ 2/3 y la calcula, o cuenta dos tercios hasta cuatro.",
        "Explica que la multiplicación respondería cuánta harina se usa, no cuántas hogazas caben.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Calcula 1/4 + 1/8.",
      answer: "3/8, porque un cuarto son dos octavos y un octavo más da tres.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Calcula 3/5 × 5/6.",
      answer: "1/2, porque quince treintaavos se simplifican a un medio.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Calcula 5/6 − 1/3 y explica por qué los sextos son un denominador común útil.",
      answer:
        "1/2. Un tercio son dos sextos, y cinco sextos menos dos sextos son tres sextos, que se simplifican a un medio. Los sextos sirven porque el denominador existente ya es múltiplo de tres.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Convierte 3 2/5 en fracción impropia, después multiplícala por 5/17 y simplifica.",
      answer:
        "3 2/5 = 17/5. Multiplicar por 5/17 da 85/85, que es 1. Convertir primero reveló el factor común 17 y 5.",
      when: "month-later",
    },
  ],
  summary: [
    "El denominador indica el tamaño de una parte. El numerador cuenta esas partes.",
    "Suma o resta solo cuando los tamaños son iguales. Reescribe con denominador común primero.",
    "Multiplicar dos fracciones propias encuentra una parte de una parte. El producto es menor que cada factor. Un factor mayor que uno puede hacerlo mayor.",
    "Dividir pregunta cuántos del divisor caben. Por eso invertir el divisor y multiplicar da la misma cuenta.",
    "Un número mixto es un entero más una fracción. Cámbialo a fracción impropia antes de sumar, restar, multiplicar o dividir.",
  ],
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada fracción se lee como una cuenta y un tamaño en palabras y en notación, así que un denominador nunca se oye como un segundo número que sumar.",
    },
    {
      need: "dyslexia",
      alternative:
        "El paso del denominador común se escribe en dos líneas separadas antes de la suma, así que la reescritura y la suma nunca quedan en una línea llena.",
    },
    {
      need: "motor",
      alternative:
        "La respuesta puede introducirse como numerador y denominador separados, así que ninguna fracción apilada debe dibujarse en un solo campo.",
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
      attribution: "Alcance citado a partir del contenido publicado de matemáticas GCSE para número.",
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
