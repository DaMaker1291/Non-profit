import type { AuthoredLesson } from "../../../lesson-contract";

// Borrador en español de España — Batch 45. Ningún profesor nativo de español
// ha revisado esta versión. El registro de traducción lo dice, la página muestra
// el aviso bilingüe y reports/SPANISH_REVIEW.md lista lo que hay que comprobar.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "quadratics",
  version: "1.1.0",
  subject: "maths",
  curriculum: {
    reference: "Matemáticas GCSE, álgebra: ecuaciones de segundo grado (en México, ecuaciones cuadráticas) y gráficas",
    level: "Etapa clave 4, GCSE Higher",
    note:
      "Alcance citado conforme al contenido publicado de matemáticas del GCSE. No se reproduce texto de especificación ni de libro de texto.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Resolver una ecuación de segundo grado por factorización. Explicar por qué un producto igual a cero se separa en dos ecuaciones más sencillas.",
      evidence:
        "Dado x² + 5x + 6 = 0, el alumno escribe los dos factores, iguala cada factor a cero y explica que un producto solo es cero cuando al menos un factor es cero.",
    },
    {
      statement:
        "Decidir si una ecuación de segundo grado tiene dos, una o ninguna solución real. Usar el discriminante para decidir. Relacionar esa cuenta con la gráfica.",
      evidence:
        "Para x² − 4x + 5 = 0, el alumno calcula el discriminante como −4, afirma que no hay raíces reales y dice que la parábola no cruza el eje x.",
    },
    {
      statement:
        "Convertir una figura o una situación real en una ecuación de segundo grado. Rechazar una solución que la situación no permite.",
      evidence:
        "Para un rectángulo cuyo largo mide 5 cm más que su ancho y cuya área es 24 cm², el alumno plantea x(x + 5) = 24, resuelve y rechaza la raíz negativa porque un largo no puede ser negativo.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["algebra-expand", "straight-lines"],
    check: [
      {
        id: "d1",
        question: "Desarrolla (x + 2)(x + 3).",
        answer:
          "x² + 5x + 6. Cada término del primer paréntesis multiplica a cada término del segundo. Después los dos términos con x se juntan.",
        targets: ["algebra-expand"],
      },
      {
        id: "d2",
        question:
          "¿Cómo es la gráfica de y = x²? ¿Dónde cruza el eje x?",
        answer:
          "Es una curva en forma de U, llamada parábola. El punto más bajo está en el origen. Toca el eje x en x = 0. No cruza en ningún otro punto.",
        targets: ["straight-lines", "quadratics"],
      },
    ],
  },

  introduction: {
    hook:
      "Un jardín rectangular mide 5 m más de largo que de ancho. Su área es 24 m². Podrías adivinar el ancho y probar. Hay un camino mejor. Llama al ancho x. El área es x(x + 5). Iguala eso a 24. La ecuación que aparece es de segundo grado. Resolverla da el único ancho que funciona.",
    why:
      "Una ecuación de segundo grado no es una fórmula para memorizar. Es una relación entre dos cantidades. Una depende del cuadrado de la otra. Por eso su gráfica es una curva, no una recta. La curva puede cruzar el eje x dos veces, una vez o ninguna. Esos cruces son las soluciones. La forma factorizada, el cuadrado completado y el discriminante leen la misma curva. Cada uno responde a una pregunta distinta. Esta lección enseña qué informa cada uno. Así, un método nuevo sigue siendo un problema que puedes empezar.",
  },

  explanation: [
    {
      heading: "Una ecuación de segundo grado describe una curva. Las raíces son los puntos en que la curva encuentra el eje",
      paragraphs: [
        "Una expresión de segundo grado tiene un término x² como mayor potencia. Un ejemplo es x² + 5x + 6. Su gráfica es una parábola. Es una curva suave en forma de U. Se abre hacia arriba cuando el coeficiente de x² es positivo. Se abre hacia abajo cuando ese coeficiente es negativo. Coeficiente es el número delante de la letra. Las soluciones de la ecuación son los valores de x en que la curva cruza el eje x. En esos puntos la expresión vale cero. Esos valores también se llaman raíces. Una curva puede cruzar dos veces, tocar una vez o no encontrar el eje. Por eso una ecuación de segundo grado puede tener dos, una o ninguna solución real. Una solución real es un valor que puedes situar en la recta.",
        "Esa imagen comprueba toda respuesta algebraica. Si la factorización da dos raíces, la parábola debe cruzar en esos dos valores. El discriminante es un número formado por los coeficientes. Es b² − 4ac. Dice cuántas raíces reales existen. Un discriminante negativo significa que la curva queda por encima del eje o por debajo de él. Una respuesta que no coincide con la imagen no es un pequeño desliz. Una de las dos descripciones está mal. Esa discordancia es la información que necesitas. Los cruces también tienen nombre. Son las intersecciones con el eje x.",
      ],
    },
    {
      heading: "La factorización funciona porque un producto solo es cero cuando un factor es cero",
      paragraphs: [
        "Ese hecho se llama propiedad del producto nulo. Si dos números multiplicados dan cero, al menos uno de ellos debe ser cero. Supón (x + 2)(x + 3) = 0. Entonces un paréntesis debe ser cero. O x + 2 es cero, o x + 3 es cero. Eso da x = −2 o x = −3. El paso no es un truco con el signo igual. Es un hecho de la multiplicación. Convierte una ecuación de segundo grado en dos ecuaciones de primer grado. Una ecuación de primer grado tiene x solo en la primera potencia.",
        "Factorizar escribe una suma como producto. Es lo contrario de desarrollar, que multiplica los paréntesis. Desarrolla (x + 2)(x + 3). Obtienes x² + 5x + 6. Entonces una expresión de segundo grado puede escribirse de vuelta como producto. El término constante y el coeficiente del término central deben venir del mismo par. El término constante es el número sin letra. El par debe tener producto igual a la constante. También debe tener suma igual al coeficiente de x. Cuando el coeficiente de x² no es 1, el par también debe dar cuenta de él. Por eso desarrollar los factores de vuelta no es opcional. Así sabes si están bien.",
      ],
    },
    {
      heading: "Completar el cuadrado y el discriminante responden a preguntas distintas",
      paragraphs: [
        "Completar el cuadrado reescribe la expresión alrededor de su punto de giro. El punto de giro es el punto más bajo o más alto de la curva. Toma la mitad del coeficiente de x. Elévala al cuadrado. Suma y resta ese valor, para no cambiar la expresión. Ahora x² + 6x + 5 es (x + 3)² − 4. El paréntesis muestra el menor valor. Es −4, en x = −3. Ese punto se llama vértice. Un máximo es el mayor valor. Un mínimo es el menor. Usa esa forma cuando la pregunta pida un máximo o un mínimo. También responde a una pregunta sobre el punto de giro. La recta vertical que pasa por el vértice es el eje de simetría. La curva es una imagen reflejada en los dos lados.",
        "El discriminante informa cuántas raíces reales existen. No necesitas encontrarlas. Es b² − 4ac, el mismo número de antes. La raíz cuadrada de un número es el valor que, elevado al cuadrado, da ese número. Un valor positivo da dos raíces. Cero da una raíz repetida. Una raíz repetida es un valor usado dos veces. Un valor negativo no da raíces reales. Es una comprobación de la gráfica y de la factorización. No sustituye a ninguna de las dos. Un alumno que conoce las tres formas puede elegir la que la pregunta necesita. No hace falta usar el único método que recuerda.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x es el número buscado, sin unidad. La ecuación dice que x² + 5x + 6 (x al cuadrado) es igual a (x + 2)(x + 3), porque 2 × 3 = 6 y 2 + 3 = 5.",
      notation: "x² + 5x + 6 = (x + 2)(x + 3)",
      caption:
        "El lado derecho desarrollado devuelve el lado izquierdo. Una raíz anula un paréntesis, así que las raíces son −2 y −3, no 2 y 3.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x es un número sin unidad. La ecuación dice que multiplicar (x + 2)(x + 3) da x² (x al cuadrado) + 2x + 3x + 6, que se simplifica a x² + 5x + 6.",
      notation: "(x + 2)(x + 3) = x² + 2x + 3x + 6 = x² + 5x + 6",
      caption:
        "Los cuatro productos son x², 2x, 3x y 6. Los dos términos con x son productos distintos que se suman: 2x + 3x = 5x.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "a, b y c son coeficientes, sin unidad; x es la incógnita, sin unidad; Δ es el discriminante, no un cambio, sin unidad. x = (−b ± √(b² − 4ac)) / 2a indica b al cuadrado y la raíz cuadrada.",
      notation: "x = (−b ± √(b² − 4ac)) / 2a   ·   Δ = b² − 4ac",
      caption:
        "El discriminante Δ = b² − 4ac decide cuántas raíces reales hay. Si es positivo hay dos raíces reales, si es cero hay una raíz repetida y si es negativo no hay raíces reales.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Resuelve x² + 5x + 6 = 0 por factorización.",
      steps: [
        {
          move:
            "Busca dos números. Deben tener producto 6 y suma 5. Aquí son 2 y 3.",
          why:
            "La constante es el producto de los dos números de los paréntesis. El coeficiente de x es su suma. Comprueba las dos condiciones antes de escribir los paréntesis. Eso evita un par que solo cumple una de ellas.",
        },
        {
          move: "Escribe la ecuación como (x + 2)(x + 3) = 0.",
          why:
            "Desarrollar devuelve x² + 5x + 6. Entonces la forma factorizada es equivalente. La ecuación no cambió. Solo cambió la forma de escribirla.",
        },
        {
          move:
            "Usa la propiedad del producto nulo. Haz x + 2 = 0. Haz x + 3 = 0. Entonces x = −2 o x = −3.",
          why:
            "Un producto solo es cero cuando un factor es cero. Entonces cada paréntesis da una ecuación de primer grado. Resolver las dos da las dos raíces. Las raíces son negativas porque cada paréntesis se iguala a cero.",
        },
      ],
      answer: "x = −2 o x = −3",
    },
    {
      id: "w2",
      prompt:
        "Un rectángulo mide 5 cm más de largo que de ancho. Su área es 24 cm². ¿Cuál es el ancho?",
      steps: [
        {
          move:
            "Sea el ancho x. El largo es x + 5. Escribe la ecuación del área x(x + 5) = 24.",
          why:
            "El área es ancho por largo. Nombra el ancho primero. Después el largo puede escribirse con la misma variable. Así la ecuación tiene una incógnita, no dos.",
        },
        {
          move:
            "Desarrolla y reorganiza: x² + 5x − 24 = 0. Después factoriza como (x + 8)(x − 3) = 0.",
          why:
            "La ecuación debe ser igual a cero primero. Solo entonces puedes usar la propiedad del producto nulo. 8 y −3 tienen producto −24. También tienen suma 5.",
        },
        {
          move:
            "Resuelve los factores: x = −8 o x = 3. Rechaza −8. Un ancho no puede ser negativo. Entonces el ancho es 3 cm.",
          why:
            "Los dos valores resuelven el álgebra. Solo uno describe este rectángulo. Comprobar la respuesta con la situación forma parte de resolver un problema modelado. No es un extra opcional.",
        },
      ],
      answer: "El ancho es 3 cm, entonces el largo es 8 cm.",
    },
    {
      id: "w3",
      prompt:
        "Para x² − 6x + 10 = 0, usa el discriminante. Di cuántas raíces reales existen. Explica qué significa eso en la gráfica.",
      steps: [
        {
          move: "Anota a = 1, b = −6 y c = 10. Después sustituye en b² − 4ac.",
          why:
            "El discriminante solo funciona en la forma ax² + bx + c = 0. Lee los coeficientes primero, con sus signos. Eso evita un error de signo antes de empezar. Aquí b es −6, no 6.",
        },
        {
          move: "Calcula Δ = (−6)² − 4(1)(10) = 36 − 40 = −4.",
          why:
            "Un discriminante negativo pone un número negativo dentro de la raíz. Ningún número real al cuadrado da −4. Entonces la fórmula no puede dar una raíz real.",
        },
        {
          move:
            "El discriminante es −4. Entonces no hay raíces reales. La parábola no cruza el eje x. Su vértice queda por encima del eje.",
          why:
            "El signo del discriminante cuenta los cruces. Positivo da dos. Cero da uno. Negativo no da ninguno. El cuadrado completado muestra el mismo hecho. Esa forma es (x − 3)² + 1. Su menor valor es 1, en x = 3.",
        },
      ],
      answer:
        "No hay raíces reales, porque el discriminante es −4. La parábola no cruza el eje x.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Si (x + 2)(x + 3) = 6, entonces x + 2 = 6. O x + 3 = 6.",
      whyItFails:
        "La propiedad del producto nulo necesita un producto igual a cero. Seis tiene muchos pares de factores. Entonces un producto igual a 6 no obliga a ningún paréntesis a valer 6. Reorganiza la ecuación primero. Un lado debe ser cero antes de separar los factores.",
      correction:
        "Pasa todos los términos a un lado primero. Desarrolla y simplifica. Después factoriza la expresión que es igual a cero. Solo entonces iguala cada factor a cero.",
      contrast: {
        wrong: "(x + 2)(x + 3) = 6, luego x = 4 o x = 3",
        right: "x² + 5x + 6 = 6 se convierte en x² + 5x = 0, luego x(x + 5) = 0 y x = 0 o x = −5",
      },
    },
    {
      id: "m2",
      belief:
        "Las raíces de (x + 2)(x + 3) = 0 son 2 y 3.",
      whyItFails:
        "Una raíz es el valor que anula un paréntesis. El paréntesis x + 2 es cero cuando x es −2. No es cero cuando x es +2. Leer los números dentro de los paréntesis como raíces invierte todos los signos.",
      correction:
        "Iguala cada paréntesis a cero. Resuelve esa pequeña ecuación. La raíz tiene el signo opuesto al número del paréntesis.",
      contrast: {
        wrong: "las raíces son 2 y 3",
        right: "x + 2 = 0 da x = −2, y x + 3 = 0 da x = −3",
      },
    },
    {
      id: "m3",
      belief:
        "Una ecuación de segundo grado siempre tiene dos soluciones. Entonces una respuesta con una raíz debe estar incompleta.",
      whyItFails:
        "Una raíz repetida sigue siendo un valor. Un discriminante negativo no da ninguna raíz real. El número de soluciones reales es una propiedad de la curva. No es una regla de que toda ecuación de segundo grado dé dos números distintos.",
      correction:
        "Usa el discriminante o la gráfica primero. Decide cuántas raíces reales existen. Si el discriminante es cero, di que hay una raíz repetida. Si es negativo, di que no hay raíces reales.",
      contrast: {
        wrong: "toda ecuación de segundo grado tiene dos raíces distintas",
        right: "x² − 4x + 4 = (x − 2)² tiene una raíz repetida, x = 2",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Factoriza y resuelve x² + 7x + 12 = 0.",
      hint:
        "Busca dos números con producto 12 y suma 7. Escribe los paréntesis primero, después iguala cada paréntesis a cero.",
      answer: "(x + 3)(x + 4) = 0, luego x = −3 o x = −4.",
      feedback: {
        correct:
          "3 y 4 tienen producto 12 y suma 7, e igualar cada paréntesis a cero da las dos raíces negativas.",
        incorrect:
          "Comprueba las dos condiciones: el par debe tener producto 12 y suma 7. Recuerda que un paréntesis igual a cero da el signo opuesto para x.",
      },
    },
    {
      id: "p2",
      prompt: "Resuelve x² − 4x = 0.",
      hint:
        "Hay un factor común x en los dos términos. Sácalo primero antes de buscar dos paréntesis.",
      answer: "x(x − 4) = 0, luego x = 0 o x = 4.",
      feedback: {
        correct:
          "Sacar el factor común da un producto igual a cero, entonces una raíz es cero y la otra viene de x − 4 = 0.",
        incorrect:
          "No dividas los dos lados entre x: eso pierde la solución x = 0. Factoriza, para que los dos factores sigan visibles.",
      },
    },
    {
      id: "p3",
      prompt:
        "La altura de una pelota, en metros, después de t segundos es h = 12t − 5t². ¿Cuándo vuelve al suelo?",
      hint:
        "El suelo es h = 0. Factoriza el lado derecho sacando t y resuelve los dos factores.",
      answer: "t(12 − 5t) = 0, luego t = 0 o t = 2,4 segundos.",
      feedback: {
        correct:
          "Las dos soluciones son el lanzamiento y la llegada al suelo. La pregunta pide cuándo vuelve, entonces la solución no nula es 2,4 segundos.",
        incorrect:
          "Las dos soluciones son matemáticamente válidas, pero t = 0 es el lanzamiento. La vuelta al suelo es la otra raíz.",
      },
    },
    {
      id: "p4",
      prompt:
        "Usa el discriminante en 2x² + 3x + 5 = 0. ¿Cuántas raíces reales existen? No resuelvas la ecuación.",
      hint:
        "Identifica a = 2, b = 3 y c = 5. Calcula b² − 4ac y lee el signo; no calcules la raíz cuadrada.",
      answer:
        "Δ = 3² − 4(2)(5) = 9 − 40 = −31. Como el discriminante es negativo, no hay raíces reales.",
      feedback: {
        correct:
          "Usaste el discriminante como cuenta de raíces reales: negativo significa que la parábola nunca cruza el eje x, así que ningún valor real de x anula la expresión.",
        incorrect:
          "Comprueba la sustitución antes de interpretar el signo: b² = 9 y 4ac = 4 × 2 × 5 = 40, luego Δ = −31. Un discriminante negativo significa ninguna raíz real; no significa raíces negativas.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Cero es especial. (x + 2)(x + 3) = 0 da x = −2 o x = −3. Seis no es cero. Entonces (x + 2)(x + 3) = 6 no da x = 4 o x = 3. Explica por qué funciona cada caso.",
      modelAnswer:
        "Cero es especial. Un producto de dos números solo es cero cuando al menos un número es cero. Entonces cada paréntesis puede igualarse a cero. Eso da x = −2 o x = −3. Seis no es cero. Muchos pares de números tienen producto 6. Entonces ningún paréntesis está obligado a valer 6. La ecuación con 6 debe reorganizarse para igualar a cero. Solo entonces pueden separarse los factores.",
      marking: [
        "Afirma la propiedad del producto nulo: un producto solo es cero si un factor es cero.",
        "La aplica correctamente a la ecuación igual a cero y obtiene las dos raíces negativas.",
        "Explica que un producto no nulo no obliga a ningún factor a ser igual a ese producto.",
        "Reconoce que la segunda ecuación debe reorganizarse hasta cero antes de factorizar.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Resuelve x² − 7x + 10 = 0.",
      modelAnswer: "x = 2 o x = 5",
      marking: [
        "Factoriza como (x − 2)(x − 5) = 0.",
        "Iguala cada factor a cero y da las dos raíces.",
      ],
      check: {
        accepted: ["x = 2 o x = 5", "x=2 o x=5", "2 o 5", "2 y 5", "x = 2 or x = 5", "x=2 or x=5", "2 or 5", "2, 5"],
      },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "¿Cuántas raíces reales tiene x² − 4x + 5 = 0? Usa el discriminante.",
      modelAnswer: "ninguna raíz real",
      marking: [
        "Sustituye a = 1, b = −4 y c = 5 en b² − 4ac.",
        "Interpreta el discriminante negativo como ninguna raíz real.",
      ],
      check: {
        accepted: ["ninguna raíz real", "ninguna raiz real", "sin raíces reales", "sin raices reales", "cero raíces reales", "0 raíces reales", "no real roots", "0 real roots", "zero real roots"],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "La gráfica de y = x² − 5x + 6 es una parábola. Di sus dos intersecciones con el eje x. Usa el discriminante para confirmar dos raíces reales. Da la ecuación del eje de simetría.",
      modelAnswer:
        "Factorizar da (x − 2)(x − 3). Entonces las intersecciones con el eje x son x = 2 y x = 3. El discriminante es b² − 4ac = 25 − 24 = 1. Es positivo, entonces hay dos raíces reales distintas. La parábola cruza el eje x dos veces. El eje de simetría está a mitad de las raíces. Eso es x = (2 + 3) / 2 = 2,5.",
      marking: [
        "Factoriza o encuentra de otro modo las dos intersecciones 2 y 3.",
        "Calcula el discriminante como 1 y lee un valor positivo como dos raíces reales.",
        "Da el eje de simetría x = 2,5, en el punto medio entre las raíces.",
      ],
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Un camino rectangular mide 2 m más de largo que de ancho. Su área es 35 m². Plantea una ecuación de segundo grado y resuélvela. Di el ancho. Explica por qué se rechaza una solución.",
      modelAnswer:
        "Sea el ancho x metros. Entonces el largo es x + 2 metros. Luego x(x + 2) = 35, que da x² + 2x − 35 = 0. Factorizar da (x + 7)(x − 5) = 0. Entonces x = −7 o x = 5. Un ancho no puede ser negativo. Entonces el ancho es 5 m y el largo es 7 m. Comprobación: 5 × 7 = 35 m².",
      marking: [
        "Define el ancho como x y escribe el largo como x + 2, después plantea x(x + 2) = 35.",
        "Reorganiza a x² + 2x − 35 = 0 y factoriza correctamente como (x + 7)(x − 5).",
        "Obtiene las dos raíces y rechaza −7 con una razón sobre un ancho físico.",
        "Dice que el ancho es 5 m y comprueba el área.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un escenario rectangular mide 3 m más de largo que de ancho. Una norma de seguridad dice que su área debe ser de al menos 40 m². Encuentra el menor ancho entero que cumple la norma. Explica por qué se rechaza la raíz negativa.",
      whyItTransfers:
        "El contexto es una restricción de diseño, no una ecuación de libro. La desigualdad cambia lo que cuenta como respuesta aceptable. El alumno sigue necesitando plantear la ecuación de segundo grado, resolverla e interpretar las raíces en el contexto.",
      answer:
        "Sea el ancho x, entonces x(x + 3) es al menos 40. La ecuación de frontera x² + 3x − 40 = 0 se factoriza como (x + 8)(x − 5) = 0, dando x = 5 o x = −8. El menor ancho entero que cumple la norma es 5 m; la raíz negativa se rechaza porque un ancho no puede ser negativo.",
      marking: [
        "Plantea la expresión del área x(x + 3) y escribe la desigualdad o la ecuación de frontera.",
        "Resuelve correctamente la ecuación de segundo grado y obtiene 5 y −8.",
        "Rechaza −8 con una razón sobre el ancho físico.",
        "Elige 5 como el menor ancho entero que satisface la regla del área.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Factoriza y resuelve x² + 8x + 15 = 0.",
      answer: "(x + 3)(x + 5) = 0, luego x = −3 o x = −5.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "¿Qué dice un discriminante negativo sobre la gráfica de una ecuación de segundo grado?",
      answer:
        "La parábola no cruza el eje x, entonces la ecuación no tiene raíces reales.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Un rectángulo tiene ancho x y largo x + 4. Su área es 21. Plantea y resuelve la ecuación, y explica por qué se rechaza una raíz.",
      answer:
        "x² + 4x − 21 = 0, luego (x + 7)(x − 3) = 0 y x = 3 o x = −7. El ancho debe ser positivo, entonces x = 3 y el largo es 7.",
      when: "month-later",
    },
  ],

  summary: [
    "Las raíces de una ecuación de segundo grado son los puntos en que su parábola encuentra el eje x. Pueden ser dos, una o ninguna.",
    "Factorizar convierte un producto igual a cero en dos ecuaciones de primer grado. Un producto solo es cero cuando un factor es cero.",
    "Completar el cuadrado muestra el punto de giro. El discriminante informa cuántas raíces reales existen.",
    "En un problema modelado, resuelve el álgebra. Después rechaza cualquier raíz que la situación no permita.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Toda expresión se anuncia en palabras y en símbolos, con los paréntesis nombrados, y las raíces de la gráfica se describen como valores en el eje x.",
    },
    {
      need: "dyslexia",
      alternative:
        "Cada ejemplo resuelto sigue los mismos tres pasos rotulados — encontrar el par, escribir los factores, igualar cada factor a cero — para que la estructura sea predecible mientras cambian los números.",
    },
    {
      need: "colour-vision",
      alternative:
        "Las regiones del modelo de área están rotuladas con sus expresiones y también sombreadas, así que ninguna parte depende del color.",
    },
    {
      need: "motor",
      alternative:
        "La lección exige escribir o seleccionar, no arrastrar; el modelo de área y la gráfica se pueden leer sin interacción.",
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
        "Todas las explicaciones, ejemplos, ejercicios y evaluaciones son originales de OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Alcance citado conforme al contenido publicado de matemáticas del GCSE para álgebra.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Equipo curricular de OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-07",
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
      lessonVersion: "1.1.0",
    },
  ],
};
