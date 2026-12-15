import type { AuthoredLesson } from "../../../lesson-contract";

// Batch 45 — borrador español de coordinates.
// Variante: español de España (es-ES). Ningún profesor nativo ha revisado esta versión.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "coordinates",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, álgebra y gráficas: coordenadas en los cuatro cuadrantes, gráficas de rectas e intersección de dos rectas",
    level: "De Key Stage 3 a GCSE Foundation",
    note:
      "Alcance citado conforme al contenido publicado de matemáticas del GCSE. No se reproduce texto de especificación, libro de texto ni clase comercial.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Situar y leer un par ordenado en cualquiera de los cuatro cuadrantes. Esto incluye coordenadas negativas. Explicar por qué el orden de los dos números forma parte de la dirección.",
      evidence:
        "El alumno sitúa (3, -2) tres unidades a la derecha y dos hacia abajo, lo distingue de (-3, 2) y de (2, 3), nombra el cuadrante y dice que una coordenada cero significa ningún desplazamiento en ese eje.",
    },
    {
      statement:
        "Usar una ecuación como regla. Construir una tabla de valores. Situar los puntos y unirlos. Decidir por sustitución si un punto dado pertenece a la recta.",
      evidence:
        "Para y = 2x + 1, el alumno produce los pares (-1, -1), (0, 1), (1, 3) y (2, 5), y rechaza (2, 4) porque 2(2) + 1 = 5, no 4.",
    },
    {
      statement:
        "Distinguir una recta horizontal de una vertical. Preguntar qué coordenada fija la ecuación. Leer dónde se encuentran dos rectas.",
      evidence:
        "El alumno describe y = 3 como horizontal a la altura 3 y x = -2 como vertical en -2, da la intersección como (-2, 3) y explica que el cruce es el par que satisface las dos ecuaciones.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["negatives"],
    check: [
      {
        id: "d1",
        question: "Calcula -3 + 5.",
        answer:
          "2. Empieza tres casillas a la izquierda del cero. Avanza cinco casillas a la derecha. Terminas dos casillas a la derecha del cero. Situar una coordenada negativa es el mismo movimiento a lo largo de un eje.",
        targets: ["negatives"],
      },
      {
        id: "d2",
        question: "Calcula 2 × (-3) + 1.",
        answer:
          "-5. Doblar tres hacia la izquierda da seis hacia la izquierda. Sumar uno vuelve una casilla hacia el cero. Así entra exactamente una x negativa en y = 2x + 1.",
        targets: ["negatives"],
      },
    ],
  },

  introduction: {
    hook:
      "Una ciudad está organizada en una cuadrícula. La estación de tren está en el centro. Un amigo manda un mensaje: 'encuéntrame en (3, 2)'. Tres manzanas al este y dos al norte es una cafetería. Dos manzanas al este y tres al norte es el canal. Los mismos dos números nombran dos lugares distintos. Las coordenadas son una dirección. El orden es la parte que dice en qué calle entras primero.",
    why:
      "Una cuadrícula convierte un par de números en un lugar. Convierte una ecuación en un conjunto de lugares. Por eso son útiles las gráficas. La figura no es adorno. Guarda todo par que obedece a una regla. Tres preguntas hacen legible cualquier gráfica posterior. ¿Qué número es horizontal y cuál es vertical? ¿Qué significa una coordenada cero? ¿Qué cantidad fija la ecuación? Un alumno que responde a esas tres sabe situar un punto. Sabe probar si un punto pertenece a una recta. Sabe distinguir una recta horizontal de una vertical. Y sabe leer dónde se cruzan dos rectas. El cruce es lo mismo que resolver dos ecuaciones a la vez.",
  },

  explanation: [
    {
      heading: "Un par es un recorrido: primero en horizontal, después en vertical",
      paragraphs: [
        "El primer número de (x, y) es la coordenada horizontal. El segundo es la vertical. Empieza en el origen (0, 0). Entonces (3, -2) significa avanzar tres casillas a la derecha y dos hacia abajo. El orden sigue el alfabeto: x antes que y. También sigue la forma de leer una referencia de mapa. Este va antes que norte. Caminar por el pasillo va antes que subir la escalera. Los dos ejes dividen el plano en cuatro cuadrantes. En la esquina superior derecha, las dos coordenadas son positivas. En la superior izquierda, x es negativa e y es positiva. En la inferior izquierda, las dos son negativas. En la inferior derecha, x es positiva e y es negativa.",
        "Una coordenada cero es información, no un número que falta. (0, 3) significa ningún movimiento horizontal. Entonces el punto queda en el eje vertical, tres hacia arriba. (4, 0) significa ningún movimiento vertical, así que queda en el eje horizontal, cuatro hacia la derecha. Por eso los ejes son las rectas x = 0 e y = 0. Cambiar los dos números refleja el punto en la recta y = x. (2, 5) es dos a la derecha y cinco hacia arriba. (5, 2) es cinco a la derecha y dos hacia arriba. Son lugares distintos, salvo que los números sean iguales. Una pendiente o una distancia leídas desde el punto equivocado también quedarán mal.",
      ],
    },
    {
      heading: "Una ecuación es una regla que dice qué puntos pertenecen",
      paragraphs: [
        "y = 2x + 1 no nombra una figura. Afirma una relación. Elige una x, duplícala y suma uno. El resultado es la y que le corresponde. Elige x = -1, 0, 1 y 2. Entonces y = -1, 1, 3 y 5. Los cuatro pares satisfacen la regla. Son (-1, -1), (0, 1), (1, 3) y (2, 5). Sitúa esos pares y únelos. Obtienes una recta. La rectitud es un hecho sobre la regla. Cada paso de 1 en x suma un 2 constante en y. Una curva que pasa por los puntos de una regla lineal muestra un error de cuenta en la tabla. No es un descubrimiento sobre la regla.",
        "Un punto pertenece a la recta exactamente cuando sus dos coordenadas satisfacen la ecuación. Prueba (2, 4). Sustituye x = 2: 2(2) + 1 = 5. La y del punto es 4. Entonces (2, 4) no pertenece a la recta. Queda una unidad por debajo de (2, 5). La prueba no es opcional. Una gráfica leída a ojo puede fallar por una casilla. Una tabla puede tener un desliz, y la figura entonces lo dibuja fielmente. La intersección con el eje vertical es el punto en que x = 0. Aquí es (0, 1). La recta cruza el eje horizontal donde y = 0. Encuéntralo resolviendo 2x + 1 = 0. No lo leas de la tabla.",
      ],
    },
    {
      heading: "Las rectas horizontales y verticales fijan una coordenada",
      paragraphs: [
        "Una recta cuya ecuación contiene solo y fija la altura. Todo punto de y = 3 tiene y = 3, sea cual sea su x. Entonces (0, 3), (2, 3) y (-1, 3) pertenecen a ella. La recta va en horizontal. Una recta cuya ecuación contiene solo x fija la posición horizontal. Todo punto de x = -2 tiene x = -2. Entonces (-2, 0), (-2, 3) y (-2, -1) pertenecen a ella. La recta va en vertical. La letra de la ecuación dice qué coordenada está fija. La coordenada fija decide la dirección. Una y fija significa recta horizontal. Una x fija significa recta vertical.",
        "También por eso los ejes tienen esas ecuaciones. El eje horizontal es y = 0. El eje vertical es x = 0. No son dos rectas más que memorizar. Los ejes son las rectas en que una coordenada es siempre cero. Una recta como y = 2x pasa por el origen. Sustituir x = 0 da y = 0. Una recta como y = 2x + 1 no pasa. Su intersección con el eje vertical es 1. Leer una intersección en la gráfica es una sustitución disfrazada. Comprobarla así protege de un eje mal rotulado. También protege de una escala irregular.",
      ],
    },
    {
      heading: "Un cruce es un par que satisface las dos reglas",
      paragraphs: [
        "Donde dos rectas se cruzan, el mismo punto pertenece a las dos. Entonces sus coordenadas satisfacen las dos ecuaciones a la vez. Supón que y = x + 3 e y = 2x + 1 se encuentran. En el cruce, x + 3 = 2x + 1. Eso da x = 2 y después y = 5. El punto (2, 5) satisface la primera regla, porque 5 = 2 + 3. Satisface la segunda, porque 5 = 2(2) + 1. Eso es lo que significa resolver un sistema de dos ecuaciones. La gráfica es una figura de la respuesta. No es un método distinto.",
        "Una gráfica es tan honesta como sus ejes. Supón que las escalas horizontal y vertical son distintas. Entonces una recta de pendiente 1 puede parecer más inclinada que una de pendiente 2. Los ángulos leídos de la figura no son fiables. Las coordenadas leídas en las etiquetas siguen siendo fiables. Nombra siempre los ejes. Comprueba la escala antes de describir una forma. La prueba aritmética resuelve cualquier afirmación sobre un punto, una recta o un cruce. Sustituye y compara. Eso funciona sea cual sea el aspecto de la figura.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Un par es un recorrido desde el origen. El primer número avanza en horizontal. El segundo avanza en vertical. Los signos dicen hacia qué lado.",
      notation:
        "(3, -2) = 3 a la derecha, 2 hacia abajo   ·   (-3, 2) = 3 a la izquierda, 2 hacia arriba   ·   (0, -4) = sin movimiento horizontal, 4 hacia abajo",
      caption:
        "Cambiar los números cambia el recorrido. (3, -2) queda en la esquina inferior derecha y (-3, 2) en la superior izquierda. Un cero significa ningún movimiento en ese eje. Por eso (0, -4) queda en el eje vertical, no en un cuadrante.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "Una ecuación da una y para cada x. Una tabla convierte la regla en puntos. Un punto pertenece cuando su par satisface la regla.",
      notation:
        "y = 2x + 1   ·   x = -1, 0, 1, 2   ·   y = -1, 1, 3, 5   ·   prueba (2, 4): 2(2) + 1 = 5, no 4",
      caption:
        "El punto (2, 5) pertenece a la recta. La regla produce 5 a partir de x = 2. (2, 4) queda una unidad por debajo y falla en la misma prueba. La intersección (0, 1) es la fila de la tabla en que x = 0.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Una recta cuya ecuación contiene solo y fija la altura. Por eso es horizontal. Una recta cuya ecuación contiene solo x fija la posición horizontal. Por eso es vertical.",
      notation:
        "y = 3: (0, 3), (2, 3), (-1, 3)   ·   x = -2: (-2, 0), (-2, 3), (-2, -1)   ·   intersección (-2, 3)",
      caption:
        "Todo punto de y = 3 tiene altura 3, sea cual sea x. Eso forma una recta horizontal. Todo punto de x = -2 tiene x = -2, sea cual sea la altura. Se encuentran una vez, en (-2, 3). Ese es el único par que satisface las dos.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Situa A(3, -2), B(-3, 2) y C(0, -4) en una misma cuadrícula. Describe el recorrido hasta cada punto. Di dónde queda cada uno.",
      steps: [
        {
          move: "Para A(3, -2), avanza 3 a la derecha desde el origen. Después avanza 2 hacia abajo. A queda en el cuadrante inferior derecho.",
          why:
            "El primer número es horizontal y el segundo es vertical. El menos del 2 manda el movimiento vertical hacia abajo. No manda hacia la izquierda.",
        },
        {
          move: "Para B(-3, 2), avanza 3 a la izquierda y después 2 hacia arriba. B queda en el cuadrante superior izquierdo.",
          why:
            "El menos pertenece a la coordenada x. Entonces invierte solo el movimiento horizontal. B no es A con los signos cambiados.",
        },
        {
          move: "Para C(0, -4), no hagas movimiento horizontal. Ve 4 hacia abajo. C queda en el eje vertical, no en un cuadrante.",
          why:
            "Una coordenada cero significa que el punto no sale de ese eje. C está en el eje y porque x = 0. Estaría en el eje x solo si su y fuera 0.",
        },
        {
          move: "Comprueba el orden. A es (3, -2), no (-2, 3). Leer el par al revés pondría A en la esquina superior izquierda, donde está B.",
          why:
            "Invertir el par no es un pequeño desliz. Mueve el punto a otro cuadrante. Di el recorrido en voz alta como comprobación: 'tres a la derecha, dos hacia abajo'.",
        },
      ],
      answer:
        "A queda 3 a la derecha y 2 hacia abajo, en el cuadrante inferior derecho. B queda 3 a la izquierda y 2 hacia arriba, en el superior izquierdo. C queda 4 hacia abajo, en el eje vertical.",
    },
    {
      id: "w2",
      prompt:
        "Completa una tabla para y = 2x - 1. Usa x = -1, 0, 1 y 2. Sitúa los puntos y únelos. Después decide si (3, 4) pertenece a la recta.",
      steps: [
        {
          move: "Sustituye cada x. 2(-1) - 1 = -3. 2(0) - 1 = -1. 2(1) - 1 = 1. 2(2) - 1 = 3.",
          why:
            "La tabla es la regla aplicada cuatro veces. Resuelve la x negativa primero. Doblar -1 da -2, no +2, y eso mantiene correcta la primera fila.",
        },
        {
          move: "Los pares son (-1, -3), (0, -1), (1, 1) y (2, 3). Sitúalos. Únelos con una recta.",
          why:
            "Cada par es (x, y), en ese orden. Los puntos son colineales porque cada paso de 1 en x suma 2 en y. Una desviación significaría una fila equivocada.",
        },
        {
          move: "La recta cruza el eje vertical en (0, -1). Ese es el valor de y cuando x = 0.",
          why:
            "La intersección es un dato de la tabla, no un hecho separado. La ecuación y la tabla deben dar el mismo punto.",
        },
        {
          move: "Prueba (3, 4). Sustituye x = 3 en la regla: 2(3) - 1 = 5. La y del punto es 4. Entonces (3, 4) no pertenece a la recta. (3, 5) pertenece.",
          why:
            "Un punto pertenece solo cuando las dos coordenadas satisfacen la ecuación. La sustitución es la prueba. Una gráfica leída a ojo puede fallar por una casilla con facilidad.",
        },
      ],
      answer:
        "Tabla: -3, -1, 1, 3 para x = -1, 0, 1, 2. Intersección (0, -1). (3, 4) no pertenece a la recta. La regla da 5 en x = 3.",
    },
    {
      id: "w3",
      prompt:
        "En una misma cuadrícula, describe las rectas y = 3 y x = -2. Da el punto donde se encuentran.",
      steps: [
        {
          move: "y = 3 fija la altura en 3. Puntos como (0, 3), (2, 3) y (-1, 3) satisfacen. Entonces la recta es horizontal.",
          why:
            "La ecuación contiene solo y, así que x es libre. Una coordenada horizontal libre con altura fija da una recta de izquierda a derecha.",
        },
        {
          move: "x = -2 fija la posición horizontal en -2. Puntos como (-2, 0), (-2, 3) y (-2, -1) satisfacen. Entonces la recta es vertical.",
          why:
            "Aquí y es libre y x está fija. La letra de la ecuación es la coordenada que no puede cambiar. Eso decide la dirección.",
        },
        {
          move: "El cruce debe satisfacer las dos. Su x es -2 y su y es 3. Entonces es (-2, 3).",
          why:
            "Un punto en las dos rectas debe obedecer las dos ecuaciones a la vez. Lee el cruce en la gráfica. Después compruébalo por sustitución. Los dos caminos dan la misma respuesta.",
        },
      ],
      answer: "y = 3 es horizontal a la altura 3. x = -2 es vertical en -2. Se encuentran en (-2, 3).",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "(2, 5) y (5, 2) nombran el mismo punto. Los dos usan los números 2 y 5.",
      whyItFails:
        "El orden es la dirección. (2, 5) es dos a la derecha y cinco hacia arriba. (5, 2) es cinco a la derecha y dos hacia arriba. Cambiar el par refleja el punto en la recta y = x. Entonces son lugares distintos, salvo que los números sean iguales. Toda lectura posterior de pendiente o intersección hereda el error.",
      correction:
        "Di el recorrido en voz alta antes de situar: 'dos a la derecha, cinco hacia arriba'. Escribe x antes que y siempre. En un mapa, usa este antes que norte. Si un punto parece mal, comprueba el orden primero. Después comprueba la cuenta.",
      contrast: {
        wrong: "(2, 5) y (5, 2) son el mismo lugar",
        right: "(2, 5) es 2 a la derecha y 5 hacia arriba; (5, 2) es 5 a la derecha y 2 hacia arriba",
      },
    },
    {
      id: "m2",
      belief: "(0, 3) pertenece al eje x, porque la primera coordenada es 0.",
      whyItFails:
        "Una x cero significa ningún movimiento horizontal. Entonces el punto nunca sale del eje vertical. Queda 3 hacia arriba, en el eje y. El eje x es el conjunto de puntos con y = 0, como (4, 0). No es el conjunto de puntos con x = 0.",
      correction:
        "Pregunta qué coordenada está fijada en cero. Después nombra el otro eje. El eje vertical es x = 0. El eje horizontal es y = 0. Sitúa el punto y mira en qué eje está. No razones por la posición del número en el par.",
      contrast: {
        wrong: "(0, 3) está en el eje x",
        right: "(0, 3) está en el eje y; (3, 0) está en el eje x",
      },
    },
    {
      id: "m3",
      belief: "y = 3 es una recta vertical, porque la ecuación empieza por y.",
      whyItFails:
        "La ecuación fija y, que es la altura, para todo punto. x es libre. Una altura fija con posición horizontal libre dibuja una recta horizontal. La recta x = 3 hace lo contrario. Fija la posición horizontal, así que es vertical.",
      correction:
        "Elige dos puntos que satisfacen la ecuación. Si tienen la misma y y distinta x, la recta es horizontal. Si tienen la misma x y distinta y, es vertical. La letra presente es la coordenada fija. La coordenada fija decide la dirección.",
      contrast: {
        wrong: "y = 3 es vertical",
        right: "y = 3 es horizontal a la altura 3; x = 3 es vertical en 3",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Un punto queda 4 lugares a la izquierda y 3 lugares hacia abajo desde el origen. Escribe sus coordenadas y nombra el cuadrante en que está.",
      hint:
        "Izquierda es la dirección horizontal negativa y abajo es la dirección vertical negativa. Escribe el movimiento horizontal primero.",
      answer:
        "El punto es (-4, -3). Las dos coordenadas son negativas, así que queda en el cuadrante inferior izquierdo, el tercer cuadrante.",
      feedback: {
        correct:
          "Mantuviste el movimiento horizontal primero y diste a los dos negativos su dirección, en vez de tratar los signos como adorno.",
        incorrect:
          "Izquierda hace x negativa y abajo hace y negativa, así que el par es (-4, -3) en ese orden. Escribir (-3, -4) sería 3 a la izquierda y 4 hacia abajo, otro punto.",
      },
    },
    {
      id: "p2",
      prompt:
        "Completa la tabla de valores para x = 0, 1 y 2. Usa y = 3x - 2. Después decide si (2, 5) pertenece a la recta.",
      hint:
        "Sustituye cada x en la regla. Para la última parte, compara la y que produce la regla con la y del par, no solo la x.",
      answer:
        "La tabla es y = -2, 1 y 4 para x = 0, 1 y 2. En x = 2, la regla da 3(2) - 2 = 4, pero el punto tiene y = 5, así que (2, 5) no pertenece a la recta; (2, 4) pertenece.",
      feedback: {
        correct:
          "Usaste la regla para generar la tabla y la usaste otra vez para probar el punto, que es la misma operación en dos direcciones.",
        incorrect:
          "La regla da 4 cuando x = 2, no 5, así que (2, 5) queda una unidad por encima de la recta. Un punto pertenece a la recta solo cuando la regla produce su y a partir de su x.",
      },
    },
    {
      id: "p3",
      prompt: "Describe las rectas y = -1 y x = 4. Da el punto donde se encuentran.",
      hint:
        "Pregunta qué coordenada fija cada ecuación. Una y fija da recta horizontal; una x fija da recta vertical.",
      answer:
        "y = -1 es horizontal a la altura -1; x = 4 es vertical en 4. Se encuentran en (4, -1), el único par cuya x es 4 y cuya y es -1.",
      feedback: {
        correct:
          "Nombrabas la dirección por la coordenada que fija cada ecuación y después combinaste los dos valores fijos para hallar el cruce.",
        incorrect:
          "y = -1 fija la altura, así que es horizontal; x = 4 fija la posición horizontal, así que es vertical. El cruce es (4, -1), no (-1, 4).",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Un punto P queda 2 lugares a la izquierda y 5 lugares hacia arriba del origen. Escribe las coordenadas de P. Nombra su cuadrante. Explica por qué (2, 5) es otro punto. Un alumno dice que (0, 3) pertenece al eje x. Corrígelo. Prueba (4, 7) por sustitución en y = 2x - 1.",
      modelAnswer:
        "P es (-2, 5), en el cuadrante superior izquierdo. (2, 5) es 2 a la derecha y 5 hacia arriba. (-2, 5) es 2 a la izquierda y 5 hacia arriba. El signo de la coordenada x mueve el punto al otro lado del eje vertical. Entonces son lugares distintos. (0, 3) no tiene movimiento horizontal. Entonces queda en el eje y, tres hacia arriba. Un punto en el eje x tiene y = 0, como (3, 0). Ahora prueba (4, 7). Sustituye x = 4 en y = 2x - 1: 2(4) - 1 = 7. Eso es igual a la y del punto. Entonces (4, 7) pertenece a la recta. La sustitución comprueba las dos coordenadas a la vez. Leer en la gráfica podría fallar por una casilla.",
      marking: [
        "Escribe P como (-2, 5) y nombra el cuadrante superior izquierdo, el segundo cuadrante.",
        "Explica que el signo de la coordenada x, no solo el tamaño, distingue (2, 5) de (-2, 5).",
        "Corrige (0, 3) al eje y y da un ejemplo de punto en el eje x con y = 0.",
        "Sustituye x = 4 en la regla, obtiene 7 y concluye que (4, 7) pertenece a la recta.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Un punto queda 3 lugares a la derecha y 4 lugares hacia abajo del origen. Escribe sus coordenadas.",
      modelAnswer: "(3, -4)",
      marking: [
        "Escribe el movimiento horizontal primero: 3.",
        "Usa un negativo para el movimiento hacia abajo: -4, dando (3, -4).",
      ],
      check: { accepted: ["(3, -4)", "(3,-4)", "3, -4", "3,-4"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "¿Dónde cruza la recta x = -2 el eje x? Da las coordenadas del cruce.",
      modelAnswer: "(-2, 0)",
      marking: [
        "Usa x = -2 para la recta vertical.",
        "Define y = 0 en el eje x, dando (-2, 0).",
      ],
      check: { accepted: ["(-2, 0)", "(-2,0)", "-2, 0", "-2,0"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Una tabla da y = 2x − 1. Los valores de x son −1, 0, 1 y 2. Completa la tabla. Sitúa los puntos y únelos. Lee el valor de y cuando x = 1,5. Explica por qué el punto (2, 3) pertenece a la recta.",
      modelAnswer:
        "Los valores de y son −3, −1, 1 y 3. Situados y unidos, forman una recta. En x = 1,5 la recta queda a mitad de camino. Está entre y = 1 e y = 3. Entonces y = 2. El punto (2, 3) pertenece a la recta. Sustituir x = 2 da 2 × 2 − 1 = 3. Eso coincide con su coordenada y.",
      marking: [
        "Completa la tabla con −3, −1, 1 y 3.",
        "Sitúa y une los puntos y lee y = 2 en x = 1,5.",
        "Sustituye x = 2 en y = 2x − 1 y muestra que el resultado es 3, entonces (2, 3) pertenece.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Una aplicación de senderismo muestra dos caminos rectos en un parque: el camino A es y = x + 3 y el camino B es y = 2x + 1. Dos puntos de control están marcados en (-2, 1) y (2, 5). Muestra que los dos puntos pertenecen al camino A. Decide cuál de ellos también pertenece al camino B. Encuentra dónde se cruzan los caminos sin dibujarlos. Explica qué significa el cruce. Di por qué una figura podría engañar sobre la pendiente.",
      whyItTransfers:
        "La lección sitúa una tabla, prueba un punto contra una regla y lee un cruce. Aquí el alumno debe probar dos puntos contra dos reglas, usar el punto compartido como cruce, resolver el par algebraicamente sin cuadrícula y después razonar sobre qué significa una solución común y qué puede y no puede mostrar una escala distorsionada. La aritmética es conocida; la decisión sobre qué hechos se comparan es nueva.",
      answer:
        "Para el camino A, (-2, 1) da -2 + 3 = 1 y (2, 5) da 2 + 3 = 5, así que los dos puntos le pertenecen. Para el camino B, (-2, 1) da 2(-2) + 1 = -3, no 1, así que no pertenece a B; (2, 5) da 2(2) + 1 = 5, así que pertenece. El cruce es el punto que satisface las dos reglas: x + 3 = 2x + 1, entonces x = 2 y después y = 5, que es (2, 5), el punto de control compartido. Ese cruce es la solución del par de ecuaciones: es el único par de valores que hace verdaderas las dos afirmaciones a la vez. Comparar la pendiente a ojo no es fiable cuando los ejes tienen escalas distintas, porque pasos iguales en los dos ejes son distancias distintas en el papel; las coordenadas leídas en las etiquetas siguen siendo correctas, pero el ángulo aparente no.",
      marking: [
        "Sustituye los dos puntos en y = x + 3 y muestra que ambos satisfacen.",
        "Prueba los dos puntos en y = 2x + 1 e identifica (2, 5) como el que está en los dos caminos.",
        "Resuelve x + 3 = 2x + 1 para obtener x = 2, después y = 5, y nombra (2, 5) como cruce.",
        "Explica que el cruce es el par que satisface las dos ecuaciones y que escalas distintas hacen que la pendiente visual sea una comparación poco fiable.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Escribe las coordenadas del punto 5 lugares a la izquierda y 2 lugares hacia arriba del origen.",
      answer: "(-5, 2): el movimiento horizontal es negativo y va primero; el vertical es positivo y va después.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Decide si (3, 8) pertenece a la recta y = 3x - 1, mostrando la sustitución.",
      answer:
        "Sustituir x = 3 da 3(3) - 1 = 8, que es igual a la y del punto, entonces (3, 8) pertenece a la recta.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Describe las rectas y = -2 y x = 4, y da el punto donde se encuentran.",
      answer:
        "y = -2 fija la altura, así que es horizontal en -2; x = 4 fija la posición horizontal, así que es vertical en 4. Se encuentran en (4, -2).",
      when: "month-later",
    },
  ],

  summary: [
    "Un par es (x, y). Avanza en horizontal primero, después en vertical. El orden es la dirección, y cambiar los números mueve el punto.",
    "Una coordenada cero significa ningún movimiento en ese eje. El eje vertical es x = 0. El eje horizontal es y = 0.",
    "Una ecuación es una regla que dice qué puntos pertenecen. Construye una tabla para situar la recta. Sustituye para decidir si un punto le pertenece.",
    "Una y fija da una recta horizontal. Una x fija da una recta vertical. La coordenada fija decide la dirección.",
    "Donde dos rectas se cruzan, las coordenadas satisfacen las dos ecuaciones a la vez. Eso es lo que significa resolverlas simultáneamente.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Todo punto se describe como dirección y distancia en palabras, además del par de números, y toda tabla se escribe como lista de pares (x, y) en orden, para que ninguna respuesta dependa de ver la cuadrícula.",
    },
    {
      need: "low-vision",
      alternative:
        "Coordenadas y ecuaciones se presentan en el texto de lectura al tamaño elegido por el alumno. La figura de la lección se describe en la leyenda, y las respuestas nombran el punto en palabras y símbolos.",
    },
    {
      need: "dyslexia",
      alternative:
        "El movimiento horizontal se dice siempre antes del vertical, y la regla se aplica en cuatro pasos cortos numerados, no en una tabla densa, para que el lector siga una operación cada vez.",
    },
    {
      need: "colour-vision",
      alternative:
        "Los cuadrantes y las rectas se nombran por sus coordenadas y palabras de dirección — superior izquierdo, horizontal a la altura 3 — nunca por color. Nada en la lección pide al alumno distinguir rectas por tono.",
    },
    {
      need: "motor",
      alternative:
        "Todas las respuestas de práctica y evaluación se escriben. No hace falta arrastrar puntos, dibujar rectas ni hacer clic en una cuadrícula para demostrar el método.",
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
        "Todas las explicaciones, ejemplos, prácticas, evaluaciones y la transferencia de los dos caminos del parque son originales de OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Alcance citado conforme al contenido publicado de matemáticas del GCSE para álgebra y gráficas.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-09",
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
