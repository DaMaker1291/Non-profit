import type { AuthoredLesson } from "../../../lesson-contract";

// Batch 45 — borrador español de straight-lines.
// Variante: español de España (es-ES). Ningún profesor nativo ha revisado esta versión.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "straight-lines",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Matemáticas GCSE, álgebra y gráficas: gráficas de rectas, pendiente, intersección, ecuaciones de rectas, rectas paralelas y perpendiculares y tasas de cambio",
    level: "De la etapa clave 3 a GCSE",
    note:
      "Alcance citado conforme al contenido publicado de matemáticas del GCSE. Todas las explicaciones, ejemplos, prácticas, evaluaciones y la comparación de tarifas son originales. No se reproduce texto de especificación ni pregunta de examen.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Encontrar la pendiente de una recta a partir de su ecuación o de dos puntos. Explicar qué mide la pendiente.",
      evidence:
        "El alumno encuentra la pendiente por los puntos (2, 5) y (6, 13) como 2, muestra la división del cambio de y entre el cambio de x y afirma que y sube dos unidades por cada unidad a la derecha.",
    },
    {
      statement:
        "Nombrar la pendiente y la ordenada en el origen en y = mx + c. Mantener la intersección con el eje y separada de la intersección con el eje x.",
      evidence:
        "Para y = 3x − 4, el alumno afirma que la pendiente es 3 y que la recta cruza el eje vertical en −4, y resuelve 3x − 4 = 0 para hallar que cruza el eje horizontal en 4/3.",
    },
    {
      statement:
        "Encontrar la ecuación de una recta por dos puntos. Encontrarla a partir de un punto y de una pendiente dada.",
      evidence:
        "El alumno encuentra la ecuación por los puntos (1, 3) y (4, 9) como y = 2x + 1 y comprueba que los dos puntos satisfacen la ecuación.",
    },
    {
      statement:
        "Reconocer pendientes paralelas y perpendiculares. Usarlas para resolver un problema sencillo de geometría o modelización.",
      evidence:
        "El alumno afirma que una recta perpendicular a y = 2x + 1 tiene pendiente −1/2 y usa dos ecuaciones de coste para hallar cuándo una tarifa resulta más barata.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["coordinates", "linear-equations"],
    check: [
      {
        id: "d1",
        question: "¿Qué significa el punto (4, −2) en una cuadrícula de coordenadas?",
        answer:
          "Son cuatro unidades a la derecha del origen. Son dos unidades hacia abajo. La primera coordenada es horizontal. La segunda es hacia arriba y hacia abajo. El signo menos sitúa el punto debajo del eje horizontal.",
        targets: ["coordinates"],
      },
      {
        id: "d2",
        question: "Resuelve 3x − 5 = 10. Muestra cada operación inversa.",
        answer:
          "Suma 5 a los dos lados. Después 3x = 15. Divide los dos lados entre 3. Después x = 5. Cada paso mantiene iguales los dos lados.",
        targets: ["linear-equations"],
      },
      {
        id: "d3",
        question: "¿En qué se diferencia el eje x del eje y?",
        answer:
          "El eje x es la recta numérica horizontal. Todo punto de él tiene y = 0. El eje y es la recta numérica vertical. Todo punto de él tiene x = 0. Un punto en el eje x tiene coordenada y cero. Un punto en el eje y tiene coordenada x cero.",
        targets: ["coordinates"],
      },
    ],
  },

  introduction: {
    hook:
      "Un taxi cobra £3 de bajada de bandera y £2 por kilómetro. El viaje de d kilómetros cuesta 3 + 2d. Un kilómetro cuesta £5. Dos cuestan £7. Tres cuestan £9. Esos puntos quedan en una recta. Los £3 son donde empieza la recta en d = 0. Los £2 son cuánto sube por cada kilómetro extra. Toda ecuación de recta lleva esos dos hechos. La situación no tiene por qué ser un taxi.",
    why:
      "Una gráfica es un registro corto de una relación. La ecuación es la regla que la produjo. Un alumno que solo sitúa puntos puede describir la recta. Ese alumno no sabe explicar por qué la recta cruza ahí. No sabe decir dónde se encuentran dos rectas. Mantén la pendiente y la ordenada en el origen separadas. Una recta tiene entonces dos controles. Uno cambia la inclinación. El otro sube o baja la recta sin inclinarla. Usa esa separación para comparar una tasa. Úsala para modelar un coste. Úsala para leer una gráfica en ciencias.",
  },

  explanation: [
    {
      heading: "La pendiente es una tasa, no una inclinación adivinada a ojo",
      paragraphs: [
        "La pendiente mide la rapidez con que sube la recta. Es el cambio de y dividido entre el cambio de x. También se dice subida entre avance. Toma los puntos (2, 5) y (6, 13). El cambio de y es 13 − 5 = 8. El cambio de x es 6 − 2 = 4. Entonces la pendiente es 8 ÷ 4 = 2. La recta sube dos unidades por cada unidad a la derecha.",
        "El orden de la resta importa. Usa el primer punto primero en las dos diferencias. Entonces la respuesta coincide con la que usa el segundo punto primero. Invierte solo una diferencia y el signo cambia. Una recta que baja de izquierda a derecha tiene pendiente negativa. Una recta horizontal tiene pendiente cero. El avance de una recta vertical es cero. Entonces su pendiente no se puede escribir. Una recta vertical no es una función de x. No puedes escribirla como y = mx + c.",
        "La pendiente es una tasa, así que sus unidades vienen de los ejes. Una gráfica distancia–tiempo tiene metros en un eje y segundos en el otro. Su pendiente está en metros por segundo. Una gráfica coste–cantidad tiene pendiente en libras por artículo. Una pendiente sin unidades esconde qué afirma la recta sobre la situación real.",
      ],
    },
    {
      heading: "La constante c dice dónde empieza la recta, no dónde cruza el otro eje",
      paragraphs: [
        "Pon x = 0 en y = mx + c. El valor que obtienes es c. Entonces la recta cruza el eje vertical en (0, c). Toma y = 3x − 4. La recta cruza el eje vertical en −4. El otro cruce es otra pregunta. Es donde y = 0. Resuelve 3x − 4 = 0 y obtienes x = 4/3. Las dos intersecciones suelen ser números distintos. Llamar c a las dos es una fuente fiable de error.",
        "El valor m es la pendiente. Es el número delante de x. Suma 1 a x e y varía en m. Una m positiva hace subir la recta. Una m negativa la hace bajar. Cambiar c mueve la recta entera hacia arriba o hacia abajo. La inclinación no cambia. Cambiar m inclina la recta alrededor de su intersección. Dos rectas con la misma m y distinta c son paralelas. Suben a la misma tasa y nunca se encuentran. Si m y c son iguales, las dos ecuaciones describen una sola recta. Entonces todo punto es compartido. Ese par es coincidente, no paralelo.",
        "Una recta horizontal tiene ecuación y = c. Eso es lo mismo que y = 0x + c. Su pendiente es cero, porque y no cambia. Una recta vertical tiene ecuación x = a. No tiene pendiente en el sentido de y = mx + c. Su inclinación es indefinida, no infinita. Mantén esos dos casos especiales separados. Así no usas una fórmula donde no funciona.",
      ],
    },
    {
      heading: "Dos puntos fijan la recta, y un punto más una pendiente también",
      paragraphs: [
        "Encuentra la pendiente primero. Después ponla en y = mx + c con uno de los puntos. Poner un punto es sustituirlo. Toma (1, 3) y (4, 9). La pendiente es (9 − 3) ÷ (4 − 1) = 2. Pon x = 1 e y = 3 en y = 2x + c. Entonces 3 = 2 + c, luego c = 1. La ecuación es y = 2x + 1. Comprueba el otro punto: 2 × 4 + 1 = 9.",
        "A veces conoces un punto y la pendiente. Entonces solo se desconoce la intersección. Toma una recta de pendiente −3 que pasa por (2, 7). Satisface 7 = −3 × 2 + c. Entonces c = 13 y la ecuación es y = −3x + 13. Cualquier punto funciona del mismo modo. Si dos puntos dan dos valores de c, la pendiente está mal.",
        "Las rectas paralelas comparten la pendiente. Suben a la misma tasa. Las rectas perpendiculares tienen pendientes que se multiplican por −1. Entonces una recta perpendicular a y = 2x + 1 tiene pendiente −1/2. El menos convierte la subida en bajada. El recíproco gira el ángulo en un ángulo recto. La recta no queda solo menos inclinada. Ese es un hecho de la geometría. No es una regla para memorizar sola.",
      ],
    },
    {
      heading: "Una gráfica es una comparación que puedes leer",
      paragraphs: [
        "Puedes comparar dos rectas por sus ecuaciones. Una tarifa es 5 + 0,2d. Otra es 2 + 0,5d. La primera cuesta más de inicio y menos por kilómetro. Iguálalas: 5 + 0,2d = 2 + 0,5d. Entonces 3 = 0,3d y d = 10. En 10 km las dos tarifas cuestan lo mismo. Por debajo de 10 km la segunda es más barata. Por encima de 10 km la primera es más barata. El punto de cruce responde a una pregunta real. No es solo una coordenada.",
        "Lees las gráficas de ciencias del mismo modo. En una gráfica distancia–tiempo, la pendiente es la velocidad. Un tramo horizontal significa que el objeto está quieto. En una gráfica velocidad–tiempo, la pendiente es la aceleración. El área bajo ella es el desplazamiento. La ecuación de la recta une la figura con las cantidades. Entonces lee la pendiente y la intersección con sus unidades y su significado.",
        "Una gráfica puede engañar si no lees los ejes. Una recta que parece inclinada puede tener una pendiente pequeña. Eso ocurre cuando la escala vertical está comprimida. Una recta que parece horizontal puede tener una pendiente grande. Eso ocurre cuando la escala horizontal está estirada. Los números de los ejes forman parte de la evidencia. La ecuación no depende del dibujo. Entonces confía en la ecuación cuando los dos no coincidan.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x es la coordenada horizontal, sin unidad; y es la altura, sin unidad. La recta y = 2x + 1 dice que la pendiente es 2 y el inicio es 1.",
      notation: "y = 2x + 1   ·   pendiente 2   ·   intersección y 1   ·   pasa por (0, 1)",
      caption:
        "La recta sube 2 unidades por cada unidad a la derecha y cruza el eje vertical en 1. La ecuación y = 2x + 1 permite hallar el otro cruce: 2x + 1 = 0 da x = −1/2.",
    },
    {
      id: "r2",
      kind: "maths.graph",
      body:
        "y es la altura en el gráfico, sin unidad. El triángulo muestra una subida de 6 y un avance de 3, así que la pendiente es 6 ÷ 3 = 2.",
      notation: "puntos (1, 3) y (4, 9)   ·   subida 6   ·   avance 3   ·   pendiente 6 ÷ 3 = 2",
      caption:
        "El cateto vertical mide el cambio de y y el horizontal el cambio de x. El triángulo no cambia la recta: 6 sobre 3 es la misma pendiente que 2 sobre 1.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x es la coordenada horizontal, sin unidad; y es la coordenada vertical, sin unidad. La regla dice que una recta perpendicular tiene pendiente menos uno dividido por la pendiente original: aquí −1/2, porque 2 × (−1/2) = −1.",
      notation: "y = 2x + 1   ·   pendiente perpendicular = −1/2   ·   2 × (−1/2) = −1",
      caption:
        "La recta perpendicular baja media unidad por cada unidad a la derecha. Necesita el signo menos y el recíproco, es decir, uno dividido por la pendiente; cambiar solo uno rompe el ángulo recto.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "d es la distancia en km. La ecuación dice que las dos tarifas son iguales cuando 5 + 0,2d = 2 + 0,5d, es decir, d = 10.",
      notation: "5 + 0,2d = 2 + 0,5d   →   3 = 0,3d   →   d = 10",
      caption:
        "En d = 10 km las dos tarifas cobran lo mismo. Resolver la igualdad da 3 = 0,3d y d = 10; cada ecuación representa el coste de una tarifa.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Encuentra la ecuación de la recta que pasa por (1, 3) y (4, 9).",
      steps: [
        {
          move: "Encuentra la pendiente. Entonces (9 − 3) ÷ (4 − 1) = 6 ÷ 3 = 2.",
          why:
            "La pendiente es el cambio de y dividido entre el cambio de x. Usa los puntos en el mismo orden en las dos diferencias.",
        },
        {
          move: "Pon la pendiente y un punto en y = 2x + c. Usa (1, 3): 3 = 2 × 1 + c, luego c = 1.",
          why:
            "El punto pertenece a la recta, así que sus coordenadas deben encajar en la ecuación. Ponlas y solo queda desconocida la intersección.",
        },
        {
          move: "Escribe y = 2x + 1. Comprueba el otro punto: 2 × 4 + 1 = 9.",
          why:
            "No usaste el segundo punto para hallar c. Entonces es una comprobación independiente de que la ecuación describe la misma recta.",
        },
      ],
      answer: "y = 2x + 1",
    },
    {
      id: "w2",
      prompt:
        "Para la recta y = −3x + 12, di la pendiente y las dos intersecciones. Di dónde cruza la recta cada eje.",
      steps: [
        {
          move: "Lee la pendiente en el número delante de x. La pendiente es −3.",
          why:
            "En y = mx + c, el número que multiplica x es la pendiente. El signo menos cuenta. Significa que la recta baja de izquierda a derecha.",
        },
        {
          move: "La intersección con el eje y es 12. Entonces la recta cruza el eje vertical en (0, 12).",
          why:
            "La constante es el valor de y cuando x es cero. Es exactamente el cruce con el eje vertical.",
        },
        {
          move: "Resuelve −3x + 12 = 0. Entonces −3x = −12 y x = 4. La recta cruza el eje horizontal en (4, 0).",
          why:
            "El cruce con el eje horizontal es donde y es cero. Debes resolverlo para hallarlo. No puedes leerlo de la constante.",
        },
      ],
      answer: "pendiente −3; intersección y (0, 12); intersección x (4, 0)",
    },
    {
      id: "w3",
      prompt:
        "Un plan de móvil cuesta £12 al mes más £0,10 por gigabyte. Un segundo cuesta £20 al mes sin cobro de datos. Escribe el coste mensual para g gigabytes. Di cuándo el primer plan es más barato.",
      steps: [
        {
          move: "Escribe el primer coste como 12 + 0,10g. Escribe el segundo como 20.",
          why:
            "La cuota mensual es la intersección. El cobro por gigabyte es la pendiente. El segundo plan tiene pendiente cero. Su coste no cambia con los datos.",
        },
        {
          move: "Iguálalos: 12 + 0,10g = 20. Entonces 0,10g = 8 y g = 80.",
          why:
            "El punto de igualdad es el uso en que los dos costes son iguales. Es la frontera entre que uno sea más barato y el otro sea más barato.",
        },
        {
          move: "Prueba 50, por debajo de 80. El primero cuesta 17 y el segundo 20. Entonces el primero es más barato por debajo de 80 gigabytes. Por encima de 80 el primero cuesta más.",
          why:
            "Probar un valor de cada lado del cruce muestra qué lado es más barato. Probar solo el cruce no dice eso.",
        },
      ],
      answer: "Primero: 12 + 0,10g. Segundo: 20. El primero es más barato para g por debajo de 80 gigabytes.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "La pendiente es avance dividido entre subida.",
      whyItFails:
        "Invertir la división cambia todas las pendientes. Una recta inclinada pasa a describirse como suave. Una recta por (0, 0) y (2, 6) sube seis para un avance de dos. Entonces su pendiente es 3. Avance dividido entre subida da 1/3. Eso describe una recta mucho más suave. El cambio vertical debe quedar arriba. La pendiente mide el cambio de y por una unidad de x.",
      correction:
        "Escribe subida entre avance. Después pon las dos diferencias. Comprueba con un paso. Avanza una unidad a la derecha. y debe variar en la pendiente. Una recta que sube seis en dos sube tres en uno.",
      contrast: {
        wrong: "la pendiente por (0, 0) y (2, 6) es 2 ÷ 6 = 1/3",
        right: "la pendiente por (0, 0) y (2, 6) es 6 ÷ 2 = 3",
      },
    },
    {
      id: "m2",
      belief: "El número c en y = mx + c es la intersección con el eje x.",
      whyItFails:
        "La constante c es el valor de y cuando x = 0. Entonces es el cruce con el eje vertical. Toma y = 2x + 4. La recta cruza el eje vertical en 4, no el eje horizontal. El cruce con el eje horizontal es donde y = 0. Eso se resuelve a x = −2. Cambiar los dos pone la intersección en el eje equivocado. Entonces todo esbozo queda mal.",
      correction:
        "Pon x = 0 para hallar la intersección con el eje y. Pon y = 0 para hallar la intersección con el eje x. Las dos preguntas dan ecuaciones distintas y normalmente números distintos.",
      contrast: {
        wrong: "y = 2x + 4 cruza el eje horizontal en 4",
        right: "y = 2x + 4 cruza el eje vertical en 4 y el eje horizontal en −2",
      },
    },
    {
      id: "m3",
      belief: "Una recta perpendicular tiene la pendiente recíproca, y el signo queda igual.",
      whyItFails:
        "Solo el recíproco mantiene la recta subiendo. Debería bajar. Entonces el ángulo no es recto. Las pendientes de rectas perpendiculares se multiplican por −1. Necesitas el recíproco y el cambio de signo. Una recta perpendicular a y = 3x tiene pendiente −1/3, no 1/3.",
      correction:
        "Invierte la pendiente y cambia el signo. Después comprueba el producto: 3 × (−1/3) = −1. Si el producto no es −1, las rectas no son perpendiculares.",
      contrast: {
        wrong: "una recta perpendicular a y = 3x tiene pendiente 1/3",
        right: "una recta perpendicular a y = 3x tiene pendiente −1/3, porque 3 × (−1/3) = −1",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Encuentra la pendiente de la recta por (2, 1) y (5, 10).",
      hint: "Resta las coordenadas y y las coordenadas x en el mismo orden, después divide el cambio de y entre el cambio de x.",
      answer: "3, porque (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3.",
      feedback: {
        correct:
          "El cambio vertical es 9 y el horizontal es 3, así que la recta sube tres unidades por cada unidad a la derecha.",
        incorrect:
          "El cambio de y es 10 − 1 = 9, no 5 − 2 = 3. Divide 9 entre 3 para obtener la pendiente 3; invertir la división daría 1/3.",
      },
    },
    {
      id: "p2",
      prompt: "Di la pendiente y la intersección y de y = −4x + 7.",
      hint: "Compara la ecuación con y = mx + c. El signo pertenece al coeficiente de x.",
      answer: "pendiente −4; intersección y 7",
      feedback: {
        correct:
          "El coeficiente de x es −4, así que la recta baja cuatro unidades por cada unidad a la derecha, y la constante 7 es el valor en x = 0.",
        incorrect:
          "La pendiente es el coeficiente entero −4, no 4. La intersección y es la constante 7, que es el valor cuando x = 0.",
      },
    },
    {
      id: "p3",
      prompt: "Encuentra la ecuación de la recta por (2, 11) con pendiente 3.",
      hint: "Sustituye x = 2 e y = 11 en y = 3x + c, después resuelve para c.",
      answer: "y = 3x + 5",
      feedback: {
        correct:
          "11 = 3 × 2 + c da c = 5, y comprobar el punto da 3 × 2 + 5 = 11.",
        incorrect:
          "El punto debe satisfacer la ecuación: 11 = 6 + c, entonces c = 5. La ecuación es y = 3x + 5, no y = 3x + 11.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Encuentra la pendiente de la recta por (−1, 4) y (3, 12).",
      modelAnswer: "2",
      marking: [
        "Resta las coordenadas en orden consistente: 12 − 4 = 8 y 3 − (−1) = 4.",
        "Divide el cambio de y entre el cambio de x para obtener 2.",
      ],
      check: { accepted: ["2", "2/1"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Una recta tiene ecuación y = 4x − 8. Un alumno dice que su intersección con el eje x es −8. Explica por qué está mal. Encuentra la intersección correcta con el eje x. Di la intersección con el eje y.",
      modelAnswer:
        "La constante −8 es la intersección con el eje y. Es el valor de y cuando x = 0. Entonces la recta cruza el eje vertical en (0, −8). La intersección con el eje x es donde y = 0. Resuelve 4x − 8 = 0. Entonces 4x = 8 y x = 2. La recta cruza el eje horizontal en (2, 0). El alumno leyó la constante como la intersección equivocada. Las dos intersecciones responden a preguntas distintas. Suelen ser puntos distintos.",
      marking: [
        "Identifica −8 como intersección y y explica que es el valor en x = 0.",
        "Resuelve 4x − 8 = 0 correctamente para obtener x = 2.",
        "Afirma las dos intersecciones como coordenadas o distingue claramente los ejes.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Una recta es paralela a y = −2x + 5 y pasa por (1, 1). Encuentra su ecuación.",
      modelAnswer: "y = −2x + 3",
      marking: [
        "Usa la misma pendiente −2 porque las rectas paralelas comparten la pendiente.",
        "Sustituye (1, 1) para hallar la intersección 3 y comprueba el punto.",
      ],
      check: { accepted: ["y = −2x + 3", "y=-2x+3", "y = -2x + 3"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Una gráfica muestra la recta y = 2x − 1. Di su pendiente y su intersección con el eje y. Encuentra su intersección con el eje x. Di qué significa la pendiente por cada 1 unidad extra de x.",
      modelAnswer:
        "La ecuación está en la forma y = mx + c. Entonces la pendiente es 2 y la intersección y es (0, −1). La intersección x es donde y = 0. Entonces 0 = 2x − 1 da x = 0,5. La recta cruza en (0,5, 0). Una pendiente 2 significa que y sube 2 cuando x sube 1. La recta sube dos veces más rápido de lo que avanza a la derecha.",
      marking: [
        "Lee la pendiente como 2 y la intersección y como (0, −1).",
        "Resuelve 2x − 1 = 0 para encontrar la intersección x 0,5.",
        "Explica la pendiente como cambio de +2 en y por cada +1 en x.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "La distancia de un ciclista desde su casa después de t horas se modela con d = 18t + 5. Un segundo ciclista empieza a 20 km de casa y pedalea hacia ella a 12 km por hora, así que su distancia es d = 20 − 12t. Encuentra cuándo y dónde se encuentran. Explica qué significan aquí las pendientes.",
      whyItTransfers:
        "El alumno debe interpretar dos ecuaciones como recorridos, reconocer que una pendiente es positiva y la otra negativa, resolver la intersección y después traducir las coordenadas de vuelta a tiempo y distancia. El álgebra es la misma comparación de dos rectas, pero los signos y el significado físico exigen una decisión que un esbozo solo no da.",
      answer:
        "Iguala 18t + 5 = 20 − 12t. Entonces 30t = 15, luego t = 0,5 hora, o 30 minutos. Sustituye para hallar d = 18 × 0,5 + 5 = 14 km de casa. La pendiente +18 del primer ciclista significa que la distancia a casa aumenta 18 km cada hora. La pendiente −12 del segundo significa que la distancia a casa disminuye 12 km cada hora, porque el ciclista va hacia casa. Las pendientes tienen signos opuestos porque las distancias cambian en direcciones opuestas.",
      marking: [
        "Iguala las dos expresiones de distancia y resuelve para t.",
        "Sustituye el tiempo de vuelta en una de las ecuaciones para obtener la distancia de encuentro.",
        "Explica la pendiente positiva como alejamiento y la negativa como acercamiento a casa, con unidades de km por hora.",
        "Afirma el tiempo de encuentro como 0,5 hora o 30 minutos y la distancia como 14 km.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Di la pendiente y la intersección y de y = 5x − 2.",
      answer: "pendiente 5; intersección y −2, en el punto (0, −2).",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Encuentra la pendiente de la recta por (0, 4) y (3, 10).",
      answer: "2, porque (10 − 4) ÷ (3 − 0) = 6 ÷ 3 = 2.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "¿Cuál es la pendiente de una recta perpendicular a y = −1/2 x + 7?",
      answer: "2. El recíproco negativo de −1/2 es 2, y su producto es −1.",
      when: "month-later",
    },
  ],

  summary: [
    "Una recta es un valor inicial más una tasa constante. Es y = mx + c. Aquí m es la pendiente. c es la intersección con el eje y.",
    "La pendiente es el cambio de y dividido entre el cambio de x. Es una tasa, así que lleva las unidades de los ejes.",
    "La intersección y es el valor en x = 0. Encuentra la intersección x resolviendo y = 0. Suele ser otro punto.",
    "Dos puntos fijan una recta. Encuentra la pendiente primero. Después pon un punto para hallar la intersección.",
    "Las rectas paralelas comparten la pendiente. Las pendientes perpendiculares se multiplican por −1. Dos rectas se cruzan donde sus ecuaciones dan la misma y.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Toda recta se describe por su ecuación, su pendiente y sus dos intersecciones en palabras, así que la gráfica no es la única fuente de la relación.",
    },
    {
      need: "low-vision",
      alternative:
        "La subida y el avance se dicen como diferencias numéricas antes de la división, y la ecuación se presenta en el mismo texto ampliado de la prosa, no como una imagen pequeña.",
    },
    {
      need: "colour-vision",
      alternative:
        "Las dos rectas de una comparación se distinguen por sus ecuaciones y etiquetas, además de cualquier estilo visual, así que la tarifa más barata se identifica sin color.",
    },
    {
      need: "motor",
      alternative:
        "El alumno escribe pendientes y ecuaciones; no hace falta arrastrar puntos ni dibujar rectas.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Escrito para OpenMind.",
      reproduction: "none",
      note:
        "Todos los textos de enseñanza, ejemplos, prácticas, evaluaciones y la transferencia de los dos ciclistas son originales de OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Alcance citado conforme al contenido publicado de matemáticas del GCSE para gráficas de rectas.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Equipo curricular de OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-11",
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
