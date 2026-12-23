import type { AuthoredLesson } from "../../../lesson-contract";
import { MATHS_FACTORS_PRIMES as EN } from "../factors-primes";

// Batch 45 — versión española provisional de factors-primes.
// Variante: español peninsular (España). Términos de México aparecen una vez
// entre paréntesis.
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
    reference: "LOMLOE y SEP: números primos, factores, múltiplos, MCD, mcm y factorización en primos",
    level: "De 5.º de primaria al inicio de la educación secundaria",
    note: "Objetivo redactado a partir de los contenidos publicados; no se reproduce texto curricular.",
  },
  objectives: [
    {
      statement:
        "Decidir si un número es factor o múltiplo. Encontrar todos los pares de factores de un número entero.",
      evidence:
        "El alumno enumera 1 × 36, 2 × 18, 3 × 12, 4 × 9 y 6 × 6 para 36, y explica que 36 es múltiplo de 6 mientras 6 es factor de 36.",
    },
    {
      statement:
        "Escribir un número entero como producto de factores primos. Usar notación de potencia para las repeticiones.",
      evidence:
        "El alumno descompone 36 en 2 × 2 × 3 × 3 y escribe el mismo producto como 2² × 3², diciendo que todos los factores que quedan son primos.",
    },
    {
      statement:
        "Encontrar el máximo común divisor (MCD; en México, máximo común divisor, MCD) y el mínimo común múltiplo (mcm; en México, mínimo común múltiplo, mcm) a partir de los factores primos.",
      evidence:
        "El alumno usa 24 = 2³ × 3 y 36 = 2² × 3² para obtener MCD = 2² × 3 = 12 y mcm = 2³ × 3² = 72, y explica qué potencias se eligen en cada caso.",
    },
    {
      statement:
        "Explicar por qué un número mayor que 1 tiene una sola factorización en primos. El orden puede cambiar, y nada más.",
      evidence:
        "El alumno dice que dividir un número compuesto en factores menores debe parar en los primos, y que dos productos de primos distintos para el mismo número contradirían el hecho de que un primo no puede formarse con otros primos.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["multiplication", "division"],
    check: [
      {
        id: "f1",
        question: "¿Qué significa 7 × 8, y cuál es la respuesta?",
        answer: "Siete grupos de ocho, u ocho grupos de siete; los dos dan 56.",
        targets: ["multiplication"],
      },
      {
        id: "f2",
        question: "¿Qué pregunta responde 56 ÷ 7?",
        answer:
          "Cuántos grupos de 7 caben en 56, que es 8; también reparte 56 en 7 partes iguales de 8.",
        targets: ["division"],
      },
    ],
  },
  introduction: {
    hook:
      "Un alicatador tiene 36 baldosas cuadradas. Quiere un rectángulo sin huecos. Puede hacer 1 fila de 36. Puede hacer 2 filas de 18. También puede hacer 3 filas de 12. O 4 filas de 9. O 6 filas de 6. Las mismas 36 baldosas forman rectángulos distintos. Cada uno es un par de factores. El número de baldosas nunca cambia.",
    why:
      "Factores y múltiplos son dos direcciones de un mismo hecho de multiplicación. 6 × 6 = 36. Así que 6 es factor de 36. Y 36 es múltiplo de 6. Cuando ves las dos direcciones, el MCD y el mcm dejan de ser reglas nuevas. Preguntan qué factores primos comparten dos números. Y qué primos hacen falta para formar los dos.",
  },
  explanation: [
    {
      heading: "Un factor divide; un múltiplo se forma multiplicando",
      paragraphs: [
        "Un factor de un número entero lo divide exactamente. No sobra resto. Los factores de 36 son 1, 2, 3, 4, 6, 9, 12, 18 y 36. Vienen en pares. Un hecho de división y un hecho de multiplicación describen la misma conexión. 4 × 9 = 36, así que 4 y 9 son factores. Empieza con 1 × 36. Después 2 × 18. Después 3 × 12, 4 × 9 y 6 × 6. El par 6 × 6 aparece una vez. Los dos factores son el mismo número.",
        "Un múltiplo de 6 es 6 veces un número entero. Los múltiplos son 6, 12, 18, 24, 30 y así sucesivamente, para siempre. 36 es múltiplo de 6, porque 6 × 6 = 36. Y 6 es factor de 36. Las dos palabras no son lo mismo. Un número solo es factor de 36 si divide 36 exactamente. Solo es múltiplo de 6 si 6 lo divide exactamente. Así que '¿9 es múltiplo de 36?' es otra pregunta. La respuesta a esa es falsa. '¿9 es factor de 36?' es verdadera.",
        "Todo número entero mayor que 1 tiene al menos dos factores. Son 1 y el propio número. Un número primo tiene exactamente esos dos factores. No tiene otros. 2, 3, 5, 7, 11 y 13 son primos. 1 no es primo, porque tiene un solo factor. 4 no es primo, porque 2 × 2 = 4 añade un tercer factor. 9 no es primo, porque 3 × 3 = 9. Un número con más de dos factores es compuesto. El número 2 es el único primo par. Todo otro número par es divisible por 2.",
      ],
    },
    {
      heading: "La factorización en primos divide un número en primos",
      paragraphs: [
        "Un árbol de factores empieza con el número. Lo separas en cualquier par de factores. Después separas cada factor compuesto otra vez. Paras cuando solo quedan primos. Para 36: separa en 4 × 9. Separa 4 en 2 × 2. Separa 9 en 3 × 3. Las hojas son 2, 2, 3 y 3. Así que 36 = 2 × 2 × 3 × 3. Otra primera separación da las mismas hojas. Prueba con 6 × 6. 6 = 2 × 3. Las dos copias dan 2 × 3 × 2 × 3. El orden cambia. Los primos no.",
        "La notación de potencia cuenta factores repetidos. 2 × 2 × 3 × 3 = 2² × 3². Un exponente no es adorno. No es otro número. Es una forma corta de escribir una multiplicación repetida. Es la misma idea de 4³, que significa 4 × 4 × 4. Una factorización en primos solo termina cuando todo factor es primo. 2 × 2 × 9 no ha terminado, porque 9 es compuesto. 3 × 12 no ha terminado, porque 12 es compuesto.",
        "La unicidad es el motor silencioso de este tema. Supón que 36 tuviera dos conjuntos realmente distintos de primos. Divide los primos que comparten los conjuntos. Tendrías dos productos distintos iguales al mismo número. Y ningún primo en común. Eso es imposible, porque un primo no puede dividirse en otros primos. Así que un árbol de factores puede empezar de muchas formas. Siempre termina en los mismos primos. Por eso también puedes leer el MCD y el mcm de las factorizaciones en primos de una vez. No hace falta enumerar todos los factores.",
      ],
    },
    {
      heading: "El MCD toma los primos compartidos; el mcm toma las potencias mayores",
      paragraphs: [
        "Escribe los dos números como productos de primos. Alinea los primos. Toma 24 y 36. Para 24: 2 × 2 × 2 × 3 = 2³ × 3. Para 36: 2 × 2 × 3 × 3 = 2² × 3². Un divisor común solo puede usar primos que estén en las dos listas. No puede usar más copias que el número que tiene menos. Los primos compartidos son dos 2 y un 3. Así que el máximo común divisor (MCD) es 2² × 3 = 12. El MCD es el mayor número que divide 24 y 36 exactamente.",
        "Un múltiplo común necesita contener primos suficientes para formar cada número. Para formar 24 necesitas tres 2 y un 3. Para formar 36 necesitas dos 2 y dos 3. Toma la mayor potencia de cada primo. Eso da 2³ × 3² = 8 × 9 = 72. Ese es el mínimo común múltiplo (mcm). El mcm es el menor número que 24 y 36 dividen. El producto 24 × 36 = 864 también es múltiplo común. Pero tiene copias extra de los primos compartidos. Así que no es el mínimo.",
        "Para dos números, MCD × mcm = producto de los números. Aquí 12 × 72 = 864 = 24 × 36. Esa identidad es una comprobación. No es un método para memorizar. Funciona porque el MCD guarda los primos compartidos. El mcm guarda cada primo en su mayor potencia. Entre los dos, cada primo se cuenta tantas veces como aparece. La identidad no funciona para tres números. Por eso el método de los factores primos es el fiable.",
      ],
    },
    {
      heading: "El contexto dice si la pregunta es de factor o de múltiplo",
      paragraphs: [
        "Empaquetar cajas iguales a partir de dos cantidades es una pregunta de factor. El número en cada caja debe dividir las dos cantidades. 'El mayor posible' pide el MCD. Dos eventos que se repiten y se vuelven a encontrar es una pregunta de múltiplo. La espera debe ser múltiplo de los dos intervalos. 'Próximo encuentro' pide el mcm. La aritmética puede ser la misma. La decisión es el concepto.",
        "La comprobación es siempre la misma. Una respuesta de MCD debe dividir los dos números. No puede ser mayor que ninguno de ellos. Una respuesta de mcm debe ser al menos tan grande como los dos. Y los dos números deben dividirla. Un alumno escribe 864 para el mcm de 24 y 36. Es un múltiplo común, no el mínimo. Otro escribe 6 para el MCD. Es un divisor común, no el máximo. Las palabras 'máximo' y 'mínimo' hacen trabajo de verdad. Una respuesta que cumple solo la condición más débil no está terminada.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "La tabla muestra los pares de factores de 36, desde 1 × 36 hasta 6 × 6. Cada par multiplica para dar 36 sin resto.",
      notation: "1 × 36 = 36\n2 × 18 = 36\n3 × 12 = 36\n4 × 9 = 36\n6 × 6 = 36",
      caption:
        "Los pares terminan en 6 × 6 porque el siguiente factor repetiría un par. 6 es la raíz cuadrada de 36, por eso el par cuadrado aparece una vez.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "El modelo de área muestra un rectángulo de 4 por 9 baldosas, o de 9 por 4 si se gira. La ecuación dice que 4 × 9 = 36.",
      notation: "4 × 9 = 36",
      caption:
        "El área es el producto de los dos lados. Cada par de factores de 36 corresponde a un rectángulo con esos lados.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "El árbol de factores separa 36 en 4 × 9, 4 en 2 × 2 y 9 en 3 × 3. La ecuación final dice que 2² × 3² es 2 al cuadrado por 3 al cuadrado.",
      notation: "36 = 4 × 9\n4 = 2 × 2\n9 = 3 × 3\n36 = 2 × 2 × 3 × 3 = 2² × 3²",
      caption:
        "El árbol termina cuando todas las hojas son primas. Si empiezas por 6 × 6, las hojas primas son las mismas: 2, 2, 3 y 3.",
    },
    {
      id: "r4",
      kind: "maths.number-line",
      body:
        "La recta numérica muestra los múltiplos de 6 y de 8 desde cero. El primer número en ambas listas es 24, así que mcm(6, 8) = 24 es el mínimo común múltiplo.",
      notation: "6: 6, 12, 18, 24, 30, ...\n8: 8, 16, 24, 32, ...\nmcm(6, 8) = 24",
      caption:
        "Un múltiplo común aparece en las dos listas. El menor es el primer encuentro; 48 también es común, pero no es el menor.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Escribe 36 como producto de sus factores primos y después en forma de potencia.",
      steps: [
        {
          move: "Separa 36 en un par de factores: 4 × 9.",
          why: "Cualquier par de factores sirve para empezar. El método no necesita la separación más lista.",
        },
        {
          move: "Separa 4 en 2 × 2. Separa 9 en 3 × 3.",
          why: "4 y 9 son compuestos. Cada uno debe dividirse más. 2 y 3 son primos, así que no pueden separarse.",
        },
        {
          move: "Junta las hojas primas: 2 × 2 × 3 × 3. Así que 36 = 2² × 3².",
          why: "El exponente cuenta cuántas veces aparece cada primo. Hay dos 2 y dos 3. Así que los dos exponentes son 2.",
        },
      ],
      answer: "36 = 2 × 2 × 3 × 3 = 2² × 3²",
    },
    {
      id: "w2",
      prompt: "Encuentra el MCD y el mcm de 24 y 36.",
      steps: [
        {
          move: "Escribe los dos como productos de primos. 24 = 2³ × 3. Y 36 = 2² × 3².",
          why: "La factorización en primos es un lenguaje común. En él, los dos números se pueden comparar.",
        },
        {
          move: "Para el MCD, toma los primos compartidos en la menor potencia. Eso da 2² × 3 = 12.",
          why: "Un divisor común no puede usar un primo que falta en uno de los números. No puede usar más copias que el número que tiene menos. La menor potencia es la mayor cantidad compartida.",
        },
        {
          move: "Para el mcm, toma cada primo en la mayor potencia. Eso da 2³ × 3² = 8 × 9 = 72.",
          why: "Un múltiplo común necesita contener primos suficientes para formar cada número. La mayor potencia de cada primo es exactamente lo necesario.",
        },
        {
          move: "Comprueba: 12 × 72 = 864 = 24 × 36.",
          why: "Para dos números, el MCD por el mcm es igual al producto. La comprobación detecta una potencia equivocada antes de que uses la respuesta.",
        },
      ],
      answer: "MCD = 12; mcm = 72",
    },
    {
      id: "w3",
      prompt:
        "A las 09:00 dos campanas suenan juntas. Una suena cada 18 minutos y la otra cada 24 minutos. ¿Cuándo vuelven a sonar juntas?",
      steps: [
        {
          move: "La espera debe ser múltiplo de 18 y de 24.",
          why: "La primera campana suena en múltiplos de 18 minutos después de las nueve. La segunda suena en múltiplos de 24. Solo se encuentran en un número que las dos listas alcanzan.",
        },
        {
          move: "Encuentra mcm(18, 24). 18 = 2 × 3² y 24 = 2³ × 3. Así que el mcm es 2³ × 3² = 72.",
          why: "La mayor potencia de 2 es 2³. La mayor potencia de 3 es 3². Potencias menores no formarían uno de los números.",
        },
        {
          move: "Suma 72 minutos a 09:00. La próxima hora es 10:12.",
          why: "El mcm es una espera en minutos. No es una hora del reloj. Sesenta minutos llevan el reloj a 10:00. Los otros 12 minutos llevan a 10:12.",
        },
      ],
      answer: "10:12",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "1 es un número primo, porque no tiene otros factores además de 1 y de sí mismo.",
      whyItFails:
        "Un primo tiene exactamente dos factores distintos. Son 1 y el propio número. Para 1, esos son el mismo factor. Así que 1 tiene un factor, no dos. Tratar 1 como primo también rompe la unicidad. 36 podría ser 2² × 3². O 1 × 2² × 3². O 1 × 1 × 2² × 3². La factorización dejaría de ser única.",
      correction:
        "Los primos empiezan en 2. Un primo tiene exactamente dos factores distintos, 1 y él mismo. 1 no es primo ni compuesto. Es la unidad.",
      contrast: {
        wrong: "1 es primo porque nada más lo divide",
        right: "2, 3, 5, 7, 11, ... son primos; 1 no es primo",
      },
    },
    {
      id: "m2",
      belief: "9 es múltiplo de 36 porque 36 es mayor que 9.",
      whyItFails:
        "Ser menor no hace que un número sea múltiplo. Un múltiplo de 36 es 36 veces un número entero. Son 36, 72, 108 y así sucesivamente. Todos son al menos 36. 9 es factor de 36, porque 9 × 4 = 36. La conexión tiene dirección. Invertirla convierte un hecho verdadero de factor en un hecho falso de múltiplo.",
      correction:
        "Pregunta qué número se multiplica. 9 × 4 = 36 hace que 9 sea factor de 36. Y 36 es múltiplo de 9. Un múltiplo de 36 debe ser 36 veces un número entero.",
      contrast: {
        wrong: "9 es múltiplo de 36",
        right: "9 es factor de 36; 36 es múltiplo de 9",
      },
    },
    {
      id: "m3",
      belief: "El MCD de 24 y 36 es 6 porque 6 es un divisor común.",
      whyItFails:
        "6 divide los dos números. Así que es un divisor común. Pero la pregunta pide el máximo común divisor. 12 también divide los dos: 24 ÷ 12 = 2 y 36 ÷ 12 = 3. Y 12 es mayor que 6. Así que 6 no puede ser el máximo. Parar en el primer divisor común es una búsqueda que no ha terminado.",
      correction:
        "Usa las factorizaciones en primos: 24 = 2³ × 3 y 36 = 2² × 3². Toma los primos compartidos en sus menores potencias. Eso da 2² × 3 = 12. Comprueba que 12 divide los dos. Y comprueba que no existe un divisor común mayor.",
      contrast: {
        wrong: "MCD(24, 36) = 6 porque los dos son pares y divisibles por 6",
        right: "MCD(24, 36) = 12 = 2² × 3",
      },
    },
    {
      id: "m4",
      belief: "El mcm de 24 y 36 es 864 porque 24 × 36 = 864.",
      whyItFails:
        "864 es un múltiplo común. 24 y 36 lo dividen. Pero no es el mínimo. El producto siempre tiene copias extra de los primos compartidos. Aquí 24 × 36 cuenta el 2² × 3 compartido dos veces. El mcm necesita cada primo solo en su mayor potencia.",
      correction:
        "Toma la mayor potencia de cada primo presente: 2³ × 3² = 72. Comprueba que 72 ÷ 24 = 3 y 72 ÷ 36 = 2. El producto es una cota superior. No es la respuesta de 'mínimo'.",
      contrast: {
        wrong: "mcm(24, 36) = 24 × 36 = 864",
        right: "mcm(24, 36) = 2³ × 3² = 72",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Enumera todos los pares de factores de 40.",
      hint:
        "Empieza con 1 × 40 y sube. Para cuando el factor que pruebas vaya a repetir un par que ya tienes.",
      answer:
        "1 × 40, 2 × 20, 4 × 10 y 5 × 8. El siguiente candidato es 8, que repetiría 5 × 8.",
      feedback: {
        correct:
          "Los pares están completos y la búsqueda paró en el límite de la raíz cuadrada, donde los pares empiezan a repetirse.",
        incorrect:
          "Prueba cada número entero desde 1: 1 × 40, 2 × 20, 3 no divide 40, 4 × 10, 5 × 8, y 6, 7 no dividen 40. El par 8 × 5 repite 5 × 8, así que la lista está completa.",
      },
    },
    {
      id: "p2",
      prompt: "Escribe 60 como producto de sus factores primos en forma de potencia.",
      hint: "Empieza con 6 × 10 y después separa los dos factores en primos.",
      answer: "60 = 2 × 2 × 3 × 5 = 2² × 3 × 5",
      feedback: {
        correct:
          "Todo factor que queda es primo, y el 2 repetido está escrito con exponente.",
        incorrect:
          "6 × 10 = (2 × 3) × (2 × 5) = 2 × 2 × 3 × 5. Dos 2 forman 2², y el 3 y el 5 aparecen una vez cada uno, así que 60 = 2² × 3 × 5.",
      },
    },
    {
      id: "p3",
      prompt: "Encuentra el MCD y el mcm de 18 y 30.",
      hint:
        "18 = 2 × 3² y 30 = 2 × 3 × 5. Para el MCD toma los primos compartidos en la menor potencia; para el mcm toma cada primo en la mayor potencia.",
      answer: "MCD = 6; mcm = 90",
      feedback: {
        correct:
          "El MCD usa 2 × 3, y el mcm usa 2 × 3² × 5; las dos comprobaciones dividen correctamente.",
        incorrect:
          "Los primos compartidos son un 2 y un 3, así que MCD = 6. El mcm necesita la mayor potencia de cada primo presente: 2 × 3² × 5 = 90. Comprueba 90 ÷ 18 = 5 y 90 ÷ 30 = 3.",
      },
    },
    {
      id: "p4",
      prompt:
        "Una profesora tiene 24 reglas y 36 lápices. Se reparten en paquetes iguales, sin sobras, cada paquete con un solo tipo de objeto y todos los paquetes con la misma cantidad de objetos. ¿Cuál es el mayor número de objetos en cada paquete?",
      hint:
        "El número en cada paquete debe dividir 24 y 36. 'Mayor' significa el MCD.",
      answer:
        "12 objetos por paquete, porque MCD(24, 36) = 12; eso da 2 paquetes de reglas y 3 paquetes de lápices.",
      feedback: {
        correct:
          "El contexto se leyó como una pregunta de divisor común y se eligió el MAYOR divisor, no solo un divisor común.",
        incorrect:
          "El tamaño del paquete debe dividir 24 y 36, así que es un divisor común. El máximo común divisor es 12: 24 ÷ 12 = 2 y 36 ÷ 12 = 3, sin resto. 6 es un divisor común, pero no el máximo, así que no usa el paquete más grande posible.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Escribe 36 como producto de sus factores primos. No uses notación de potencia.",
      modelAnswer: "2 × 2 × 3 × 3",
      marking: [
        "Los cuatro factores son primos; no queda ningún factor compuesto.",
        "Los cuatro factores multiplican a 36. Las dos condiciones son necesarias para el único punto.",
      ],
      check: {
        accepted: ["2 × 2 × 3 × 3", "2*2*3*3", "2 x 2 x 3 x 3", "2x2x3x3", "2, 2, 3, 3"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Escribe 36 como producto de sus factores primos. Usa forma de potencia, con exponente para las repeticiones.",
      modelAnswer: "2² × 3²",
      marking: [
        "Escribe los dos 2 repetidos y los dos 3 repetidos usando exponentes, no como cuatro factores separados.",
        "La expresión es exactamente 2² × 3² y sigue siendo igual a 36. Las dos condiciones son necesarias para el único punto.",
      ],
      check: {
        accepted: [
          "2^2 × 3^2",
          "2^2*3^2",
          "2^2 x 3^2",
          "2^2x3^2",
          "2² × 3²",
          "2²*3²",
          "2²x3²",
        ],
      },
    },
    {
      id: "a3",
      kind: "structured",
      prompt: "Completa la tabla con una respuesta correcta en cada fila.",
      modelAnswer:
        "Un factor de 36 mayor que 10: 12 (18 y 36 también son correctos). Un múltiplo de 7 entre 20 y 30: 21 (28 también es correcto).",
      marking: [
        "Elige un número que divide 36 exactamente y es mayor que 10 (1 punto).",
        "Elige un número que es 7 veces un número entero y está entre 20 y 30 (1 punto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Escribe un factor de 36 que sea mayor que 10.",
            marks: 1,
            answer: 0,
            response: "table",
            table: {
              columns: ["Tu respuesta"],
              rows: [
                {
                  label: "Un factor de 36 mayor que 10",
                  cells: [{ answer: 12, accepted: ["18", "36"] }],
                },
              ],
            },
            explanation:
              "Un factor de 36 debe dividirlo exactamente: 12 × 3 = 36, 18 × 2 = 36 y 36 × 1 = 36, así que 12, 18 o 36 sirven. 9 es menor que 10, y 8 no divide 36 exactamente porque 36 ÷ 8 deja resto 4.",
          },
          {
            id: "b",
            prompt: "Escribe un múltiplo de 7 que esté entre 20 y 30.",
            marks: 1,
            answer: 0,
            response: "table",
            table: {
              columns: ["Tu respuesta"],
              rows: [
                {
                  label: "Un múltiplo de 7 entre 20 y 30",
                  cells: [{ answer: 21, accepted: ["28"] }],
                },
              ],
            },
            explanation:
              "Un múltiplo de 7 es 7 veces un número entero: 7, 14, 21, 28, 35, ... Entre 20 y 30 los únicos múltiplos son 21 (7 × 3) y 28 (7 × 4). 24 no es múltiplo de 7, y 14 es menor que 20.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Escribe todos los divisores comunes de 9 y 12.",
      modelAnswer: "1 y 3",
      marking: [
        "Da 1 y 3.",
        "No incluye ningún número que no divida 9 o 12; las dos condiciones son necesarias para el único punto.",
      ],
      check: {
        accepted: ["1 y 3", "1 y 3 solamente", "3 y 1", "1 and 3", "1, 3", "1,3", "3 and 1", "1 and 3 only"],
      },
    },
    {
      id: "a5",
      kind: "structured",
      prompt: "Para los números 9 y 12, calcula el MCD y el mcm.",
      modelAnswer:
        "MCD = 3 y mcm = 36, porque 3 es el mayor factor compartido y 36 es el primer múltiplo compartido.",
      marking: [
        "El MCD es el mayor número que divide 9 y 12 (1 punto).",
        "El mcm es el menor número que 9 y 12 dividen (1 punto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Calcula el máximo común divisor (MCD) de 9 y 12.",
            marks: 1,
            answer: 3,
            explanation:
              "Los factores de 9 son 1, 3 y 9; los factores de 12 son 1, 2, 3, 4, 6 y 12. Los factores compartidos son 1 y 3, y el mayor es 3. Así que MCD(9, 12) = 3.",
          },
          {
            id: "b",
            prompt: "Calcula el mínimo común múltiplo (mcm) de 9 y 12.",
            marks: 1,
            answer: 36,
            explanation:
              "Los múltiplos de 9 son 9, 18, 27, 36, ... y los múltiplos de 12 son 12, 24, 36, ... El primer número en las dos listas es 36, así que mcm(9, 12) = 36. El producto 9 × 12 = 108 también es múltiplo común, pero no es el mínimo.",
          },
        ],
      },
    },
    {
      id: "a6",
      kind: "structured",
      prompt: "Encuentra el MCD y el mcm de 24 y 36. Usa factorizaciones en primos.",
      modelAnswer: "24 = 2³ × 3 y 36 = 2² × 3²; MCD = 2² × 3 = 12; mcm = 2³ × 3² = 72.",
      marking: [
        "El MCD es el producto de los primos compartidos en las menores potencias (1 punto).",
        "El mcm es el producto de cada primo en su mayor potencia (1 punto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Calcula el MCD de 24 y 36.",
            marks: 1,
            answer: 12,
            explanation:
              "24 = 2 × 2 × 2 × 3 y 36 = 2 × 2 × 3 × 3. Los primos compartidos son dos 2 y un 3, así que el MCD es 2 × 2 × 3 = 12. Comprueba: 24 ÷ 12 = 2 y 36 ÷ 12 = 3.",
          },
          {
            id: "b",
            prompt: "Calcula el mcm de 24 y 36.",
            marks: 1,
            answer: 72,
            explanation:
              "Toma cada primo en su mayor potencia: 2³ × 3² = 8 × 9 = 72. Comprueba: 72 ÷ 24 = 3 y 72 ÷ 36 = 2. El producto 24 × 36 = 864 es múltiplo común, pero no es el mínimo porque cuenta los primos compartidos dos veces.",
          },
        ],
      },
    },
    {
      id: "a7",
      kind: "constructed-response",
      prompt:
        "Explica por qué un número entero mayor que 1 tiene una sola factorización en primos. Di por qué no cuenta el orden de los factores. Usa 36 = 2² × 3² como ejemplo.",
      modelAnswer:
        "Un número compuesto se puede separar en factores menores hasta que todo factor sea primo; el proceso debe parar porque los factores se hacen menores y no pueden bajar de 2. Si 36 tuviera otra factorización en primos, dividir los primos que comparten los dos productos dejaría dos productos distintos de primos iguales al mismo número y sin factor primo común. Eso es imposible: un primo no puede formarse multiplicando otros primos, así que los productos restantes tendrían que ser iguales. Los primos en 2² × 3² son, por tanto, los únicos primos que multiplican a 36; cambiar su orden no cambia nada del producto.",
      marking: [
        "Explica que la factorización repetida debe terminar en primos (1 punto).",
        "Explica por qué dos productos distintos de primos no pueden representar el mismo número, o usa el argumento de los primos compartidos para 36 (1 punto).",
      ],
    },
    {
      id: "a8",
      kind: "constructed-response",
      prompt:
        "Dos eventos se repiten cada 15 minutos y cada 20 minutos, empezando juntos a las 08:00. Un alumno dice que el próximo encuentro es a las 08:35 porque 15 + 20 = 35. Explica por qué 35 no es un múltiplo común. Da los tres primeros múltiplos comunes de 15 y 20.",
      modelAnswer:
        "Un múltiplo común debe aparecer en los dos horarios. El horario de 15 minutos tiene 15, 30, 45, 60, 75, 90; el de 20 minutos tiene 20, 40, 60, 80, 100. 35 no aparece en ninguno, así que no puede ser una hora en la que ocurren los dos eventos. Los tres primeros múltiplos comunes son 60, 120 y 180 minutos, que son 09:00, 10:00 y 11:00.",
      marking: [
        "Dice que un múltiplo común debe ser múltiplo de los dos números, y 35 no lo es.",
        "Enumera los horarios o los múltiplos para mostrar que 35 no aparece.",
        "Da 60, 120 y 180 como los tres primeros múltiplos comunes.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Una escuela compra 48 bolígrafos rojos y 60 bolígrafos azules. Los bolígrafos se empaquetan en cajas iguales. Cada caja contiene bolígrafos de un solo color, todas las cajas tienen la misma cantidad de bolígrafos y no sobran bolígrafos. ¿Cuál es el mayor número de bolígrafos que puede contener cada caja, y cuántas cajas hacen falta?",
      whyItTransfers:
        "El alumno debe decidir que el tamaño de la caja es un divisor común de 48 y 60, elegir el mayor y después dividir las dos cantidades para obtener el número de cajas. La decisión va primero; la aritmética es la parte fácil.",
      answer:
        "12 bolígrafos por caja. 48 ÷ 12 = 4 cajas de bolígrafos rojos y 60 ÷ 12 = 5 cajas de bolígrafos azules, así que 9 cajas en total. El MCD es 12; 6 es un divisor común, pero no el máximo, así que necesitaría más cajas de las necesarias.",
      marking: [
        "Reconoce el tamaño de la caja como un divisor común y elige el MCD.",
        "Da 12 bolígrafos por caja.",
        "Divide las dos cantidades por 12 y da 9 cajas en total.",
      ],
    },
    {
      id: "t2",
      prompt:
        "Dos autobuses salen de una estación cada 15 minutos y cada 20 minutos. Salen juntos a las 08:00. ¿Cuándo vuelven a salir juntos, y por qué la respuesta no es 35 minutos después?",
      whyItTransfers:
        "La situación es una pregunta de múltiplo común, pero la jugada equivocada tentadora es sumar los intervalos. El alumno debe explicar por qué la suma no modela dos horarios repetidos independientes.",
      answer:
        "A las 09:00, porque mcm(15, 20) = 60 minutos. El primer autobús sale a las 08:15, 08:30, 08:45 y 09:00; el segundo a las 08:20, 08:40 y 09:00. La primera salida común después de las 08:00 es 09:00. Sumar 15 + 20 = 35 no describe ninguna salida: a las 08:35 no sale ningún autobús, y los autobuses han hecho dos y un viaje respectivamente. 35 es la suma de un intervalo de cada horario, no una hora que aparezca en los dos.",
      marking: [
        "Da 09:00 o 60 minutos después de las 08:00.",
        "Usa el mcm en vez de la suma.",
        "Explica que 35 no es una salida común: a las 08:35 no sale ningún autobús, y los dos horarios no se han encontrado.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Enumera los pares de factores de 28.",
      answer: "1 × 28, 2 × 14 y 4 × 7.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Escribe 45 como producto de factores primos en forma de potencia.",
      answer: "45 = 3 × 3 × 5 = 3² × 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Encuentra el MCD y el mcm de 16 y 24. Comprueba con MCD × mcm = 16 × 24.",
      answer:
        "16 = 2⁴ y 24 = 2³ × 3, así que MCD = 2³ = 8 y mcm = 2⁴ × 3 = 48. Comprobación: 8 × 48 = 384 = 16 × 24.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt:
        "Una tienda tiene 30 cuadernos y 42 carpetas. Se empaquetan en cajas iguales sin sobras y con un solo tipo de objeto en cada caja. ¿Cuál es el mayor número de objetos por caja?",
      answer:
        "6, porque MCD(30, 42) = 6. 30 ÷ 6 = 5 cajas y 42 ÷ 6 = 7 cajas, así que 12 cajas en total.",
      when: "month-later",
    },
  ],
  summary: [
    "Un factor divide un número exactamente. Un múltiplo es ese número por un número entero.",
    "Un primo tiene exactamente dos factores distintos, 1 y él mismo. 1 no es primo.",
    "La factorización en primos divide un número hasta que todo factor es primo. La notación de potencia cuenta primos repetidos.",
    "El MCD usa los primos compartidos en las menores potencias. El mcm usa cada primo en su mayor potencia.",
    "El contexto decide. Los grupos idénticos usan el MCD. Los eventos que se repiten y se vuelven a encontrar usan el mcm.",
  ],
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Los árboles de factores se escriben como una secuencia de líneas de multiplicación, así que la estructura se lee en orden en vez de deducirse de un dibujo. Las potencias se escriben con exponente y en palabras.",
    },
    {
      need: "dyslexia",
      alternative:
        "Los métodos de MCD y mcm se separan en dos bloques etiquetados, y los primos compartidos se enumeran antes de cualquier multiplicación, así que los dos procedimientos no se mezclan en un solo párrafo.",
    },
    {
      need: "motor",
      alternative:
        "Las respuestas de factor y múltiplo se pueden escribir como cifras o como producto con espacios; las formas aceptadas incluyen × y *, así que el teclado no decide la nota.",
    },
  ],
  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Escrito para OpenMind.",
      reproduction: "none",
      note: "Todas las explicaciones, ejemplos, prácticas e ítems de evaluación de esta lección son originales de OpenMind.",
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
