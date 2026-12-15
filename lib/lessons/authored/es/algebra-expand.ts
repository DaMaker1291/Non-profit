import type { AuthoredLesson } from "../../../lesson-contract";

// Spanish draft, Batch 45 — expanding and factorising.
// All numbers, symbols, IDs and answer keys are unchanged from the English lesson.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "algebra-expand",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Matemáticas, álgebra: desarrollar paréntesis simples y dobles, agrupar términos semejantes, factorizar expresiones cuadráticas y la diferencia de dos cuadrados",
    level: "Educación Secundaria Obligatoria",
    note:
      "Alcance citado a partir del contenido curricular publicado de Matemáticas. La lección deduce el desarrollo a partir de un modelo de área y escribe todos sus ejemplos, prácticas, evaluación y tareas de transferencia. No se reproduce texto de programa, libro de texto ni examen.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Desarrollar un paréntesis simple. Multiplicar cada término de dentro. Decir por qué el término de fuera no puede saltarse ninguno.",
      evidence:
        "El alumno desarrolla 4(2x − 5) a 8x − 20, afirma que tanto el 2x como el −5 se multiplican por 4 y comprueba el resultado en x = 3 calculando las dos formas.",
    },
    {
      statement:
        "Desarrollar un par de paréntesis. Formar los cuatro productos. Agrupar los términos cruzados. Mostrar de dónde viene el coeficiente del término central.",
      evidence:
        "El alumno desarrolla (x + 3)(x + 2) a x² + 5x + 6, identifica x², 2x, 3x y 6 como cuatro productos separados y explica que el 5 es la suma de los dos coeficientes cruzados.",
    },
    {
      statement:
        "Factorizar una cuadrática con coeficiente principal 1. Encontrar dos números. Deben multiplicarse hasta dar la constante. Deben sumar el coeficiente del término central.",
      evidence:
        "El alumno factoriza x² + 7x + 12 como (x + 3)(x + 4), muestra que 3 × 4 = 12 y 3 + 4 = 7, y rechaza (x + 2)(x + 6) porque su término central sería 8x.",
    },
    {
      statement:
        "Reconocer la diferencia de dos cuadrados. Usarla cuando el término cuadrado tiene coeficiente.",
      evidence:
        "El alumno factoriza x² − 25 como (x + 5)(x − 5) y 9x² − 16 como (3x + 4)(3x − 4), y explica que los términos cruzados se cancelan porque son iguales y de signo opuesto.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["algebra-expressions"],
    check: [
      {
        id: "d1",
        question: "Simplifica 5x + 3 − 2x + 8. Nombra los términos semejantes que agrupaste.",
        answer:
          "5x y −2x son términos semejantes. Se combinan en 3x. Las constantes 3 y 8 se combinan en 11. Así que la expresión es 3x + 11. Solo se pueden agrupar términos con la misma parte literal.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d2",
        question: "Antes de desarrollar, ¿qué significa 3(x + 4)?",
        answer:
          "Significa tres copias de toda la cantidad x + 4. Cada parte de esa cantidad se triplica. Así que el resultado es 3x + 12. El 4 está dentro del paréntesis. No se puede dejar sin multiplicar.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d3",
        question: "Si x = 4, ¿cuánto es x²? ¿Por qué no es 2x?",
        answer:
          "x² significa x multiplicado por x. En x = 4 es 16. 2x significa dos copias de x, que es 8. El índice cuenta factores repetidos de x. El coeficiente cuenta copias del término.",
        targets: ["algebra-expressions"],
      },
    ],
  },

  introduction: {
    hook:
      "Un jardín mide x + 3 metros de largo y x + 2 metros de ancho. La parte x está marcada en el mismo sitio en cada lado. Unas líneas unen esas marcas, así que el jardín se divide en cuatro rectángulos más pequeños. Uno es un cuadrado de área x². Dos son franjas de área 2x y 3x. Uno es una esquina de área 6. El área total es x² + 5x + 6. El 5x no es una regla que alguien inventó. Son las dos franjas puestas una al lado de la otra.",
    why:
      "Desarrollar paréntesis se enseña muchas veces como una cantinela. Primero, fuera, dentro, último. La cantinela puede dar los símbolos correctos. Pero el alumno puede no saber por qué está el término central. Por eso x² + 6 es una respuesta incorrecta tan común. El modelo de área muestra las piezas que faltan. Factorizar se convierte después en buscar las longitudes de lado que formaron esas cuatro áreas. La misma imagen ayuda con las cuadráticas. Ayuda a completar el cuadrado. Ayuda con la diferencia de dos cuadrados. Así que el esfuerzo se recupera varias veces.",
  },

  explanation: [
    {
      heading: "Un paréntesis es una cantidad. Cada parte se multiplica.",
      paragraphs: [
        "Una expresión como 4(2x − 5) significa cuatro copias de todo el paréntesis. El paréntesis contiene dos términos. Multiplicar el paréntesis por cuatro multiplica cada parte. Cuatro copias de 2x dan 8x. Cuatro copias de −5 dan −20. Así que el desarrollo es 8x − 20. Escribe 8x − 5 y el 4 solo habrá llegado al primer término. Eso cambia el valor de la expresión.",
        "La propiedad distributiva es el nombre formal de esta regla. El modelo de área es la razón de que sea verdadera. Toma un rectángulo de ancho 4 y largo 2x − 5. Divídelo en una parte de área 8x y una parte de área −20. Esa división solo funciona si la parte negativa cuenta como parte del largo. El signo menos no es un adorno. Pertenece al término. Se multiplica con el tamaño de ese término.",
        "Una comprobación por sustitución hace que la regla se corrija sola. En x = 3, la original 4(2x − 5) es 4 × 1 = 4. El desarrollo correcto 8x − 20 da 24 − 20 = 4. El incorrecto 8x − 5 da 24 − 5 = 19. Un solo valor de x basta para mostrar el error. La comprobación no te pide confiar en el desarrollo que estás probando.",
      ],
    },
    {
      heading: "Dos paréntesis forman cuatro productos. Dos son piezas cruzadas.",
      paragraphs: [
        "(x + 3)(x + 2) es el área de un rectángulo. Su largo y su ancho se dividen cada uno en dos partes. Los cuatro rectángulos pequeños tienen áreas x², 2x, 3x y 6. El primero viene de x por x. Los dos siguientes son productos cruzados: x por 2, y 3 por x. El último es 3 por 2. Desarrollar significa escribir las cuatro áreas. Después agrupa las dos que son términos semejantes. 2x + 3x = 5x.",
        "Así que el coeficiente 5 no es 3 + 2 elegido al azar. Es la suma de los dos números que multiplican x una vez cada uno. En (x + 3)(x + 2) esos números son 3 y 2. En (x + 7)(x + 1) son 7 y 1. El término central es 8x. La constante es siempre el producto de los dos números. El coeficiente central es siempre su suma. Ver los dos trabajos a la vez hace posible factorizar después.",
        "Un signo pertenece al término que va justo después. Toma (x − 3)(x + 2). El segundo paréntesis da +2x. El primero da −3x y −6. Los términos cruzados son +2x y −3x, que suman −x. La constante es −6. Así que el desarrollo es x² − x − 6. El menos delante del 3 no desaparece cuando el término se encuentra con x. Cambia el signo de todo ese producto.",
      ],
    },
    {
      heading: "Factorizar lee el mismo rectángulo desde su área",
      paragraphs: [
        "Factorizar x² + 5x + 6 hace una pregunta. ¿Qué dos números podrían haber formado la constante y el coeficiente central? La constante 6 es el producto de los dos números. El coeficiente central 5 es su suma. La pareja 2 y 3 cumple las dos cosas. 2 × 3 = 6 y 2 + 3 = 5. Así que la expresión es (x + 2)(x + 3). El orden de los paréntesis no importa. La multiplicación es conmutativa. Pero los dos números deben cumplir las dos condiciones.",
        "Una pareja que solo cumple una condición no es una factorización. La pareja 1 y 6 multiplica a 6. Suma 7, no 5. Así que (x + 1)(x + 6) se desarrolla como x² + 7x + 6. Esa no es la expresión con la que empezamos. El coeficiente central es la segunda prueba. También es la prueba que más se salta. Desarrollar el candidato otra vez es la comprobación fiable. Si vuelve la expresión original, los factores son correctos.",
        "Los signos estrechan la búsqueda. Una constante positiva significa que los dos números tienen el mismo signo. Su suma lleva entonces ese mismo signo. Una constante negativa significa que los dos números tienen signos opuestos. El coeficiente central dice entonces qué signo tiene mayor tamaño. Toma x² − x − 6. El producto es negativo y la suma es negativa. Así que el número negativo tiene mayor tamaño. −3 y +2 dan −6 y −1. Por tanto, (x − 3)(x + 2).",
      ],
    },
    {
      heading: "Cuando las piezas cruzadas se cancelan, desaparece el término central",
      paragraphs: [
        "(x + 5)(x − 5) tiene términos cruzados +5x y −5x. Tienen el mismo tamaño y signo opuesto. Suman cero. Lo que queda es x² − 25. Es la diferencia de dos cuadrados. Significa una cantidad al cuadrado menos otra cantidad al cuadrado. El patrón no es una excepción al desarrollo. Es lo que el desarrollo hace siempre cuando los paréntesis solo difieren en un signo.",
        "El patrón sigue funcionando cuando los términos al cuadrado llevan coeficientes. 9x² − 16 es (3x)² − 4². Así que se factoriza como (3x + 4)(3x − 4). La raíz cuadrada del primer término da la parte con x de cada paréntesis. La raíz cuadrada del segundo da el número. Un error común escribe (3x + 4)(3x + 4). Eso eleva el paréntesis al cuadrado y deja un término central. No lo elimina.",
        "El patrón ahorra tiempo. La comprobación del desarrollo sigue valiendo. Multiplica otra vez los factores candidatos. Confirma que los términos cruzados se cancelan. Si sobrevive un término central, una de dos cosas es verdadera. La original no era una diferencia de dos cuadrados. O los factores se eligieron mal. La comprobación impide que un atajo se convierta en una apuesta.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Un paréntesis simple multiplica cada término de dentro. El número de fuera multiplica toda la cantidad. No es una etiqueta del primer término.",
      notation: "4(2x − 5) = 8x − 20   ·   3(x + 4) = 3x + 12",
      caption:
        "El 4 multiplica tanto 2x como −5. Comprueba en x = 3. El paréntesis da 4 × 1 = 4. El desarrollo da 24 − 20 = 4. Así que las dos formas coinciden en ese valor, que es para lo que sirve la comprobación.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Un producto de dos paréntesis es un rectángulo. Se divide en cuatro rectángulos más pequeños. Cada término del primer paréntesis se encuentra con cada término del segundo. Los dos rectángulos cruzados se juntan en el término central.",
      notation: "(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6",
      caption:
        "Las cuatro áreas son x², 2x, 3x y 6. El coeficiente central 5 es la suma de los dos coeficientes cruzados. No es un número elegido para que la respuesta quede ordenada.",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          heightParts: [
            { units: 1, label: "x" },
            { units: 2, label: "2" },
          ],
        },
        caption:
          "Ancho x + 3 y alto x + 2. Las cuatro celdas son x², 3x, 2x y 6. Los dos términos cruzados tienen aquí tamaños distintos. Al sumarlos se obtiene el término central 5x.",
      },
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Factorizar recorre el modelo de área al revés. La constante da el producto de los dos números. El coeficiente central da su suma. Las dos pistas deben cumplirse a la vez.",
      notation: "x² + 7x + 12 = (x + 3)(x + 4)   porque 3 × 4 = 12 y 3 + 4 = 7",
      caption:
        "La pareja 2 y 6 también multiplica a 12. Suma 8, así que (x + 2)(x + 6) se rechaza. Desarrollar el candidato otra vez es la comprobación de que se cumplieron las dos condiciones.",
    },
    {
      id: "r4",
      kind: "maths.proof",
      body:
        "La diferencia de dos cuadrados es el caso en que los productos cruzados son iguales. También son opuestos. Su cancelación viene de desarrollar. No es una regla separada.",
      notation: "(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25",
      caption:
        "El +5x y el −5x se cancelan. Tienen el mismo tamaño con signos opuestos. Lo que sobrevive es el cuadrado del primer término, menos el cuadrado del segundo.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Desarrolla y simplifica (2x + 3)(x − 4).",
      steps: [
        {
          move: "Multiplica 2x por x y por −4. Eso da 2x² y −8x.",
          why:
            "El primer término del primer paréntesis debe encontrarse con los dos términos del segundo. Así que forma dos productos, no uno.",
        },
        {
          move: "Multiplica 3 por x y por −4. Eso da 3x y −12.",
          why:
            "El segundo término también se encuentra con los dos términos del segundo paréntesis. Eso completa los cuatro rectángulos del modelo de área.",
        },
        {
          move: "Agrupa los términos semejantes: −8x + 3x = −5x.",
          why:
            "Los dos términos con x son las piezas cruzadas. Tienen la misma parte literal, así que sus coeficientes se suman. El x² y la constante son de clases distintas. Quedan separados.",
        },
        {
          move: "El desarrollo es 2x² − 5x − 12. Comprueba en x = 1. Los paréntesis dan 5 × (−3) = −15. El desarrollo da 2 − 5 − 12 = −15.",
          why:
            "Una sustitución prueba todo el desarrollo, signos incluidos. No depende de los pasos que lo produjeron.",
        },
      ],
      answer: "2x² − 5x − 12",
    },
    {
      id: "w2",
      prompt: "Factoriza x² + 9x + 20.",
      steps: [
        {
          move: "Enumera las parejas de factores de 20: 1 y 20, 2 y 10, 4 y 5.",
          why:
            "La constante es el producto de los dos números de los paréntesis. Así que solo las parejas que multiplican a 20 pueden ser candidatas.",
        },
        {
          move: "Suma cada pareja. 1 + 20 = 21, 2 + 10 = 12, 4 + 5 = 9.",
          why:
            "El coeficiente central es la suma de esos mismos dos números. La pareja también debe dar 9.",
        },
        {
          move: "Elige 4 y 5, y escribe (x + 4)(x + 5).",
          why:
            "Es la única pareja que cumple el producto y la suma. Así que es la factorización, no una aproximación.",
        },
        {
          move: "Desarrolla (x + 4)(x + 5) para comprobarlo. Los productos son x², 5x, 4x y 20. Se agrupan en x² + 9x + 20.",
          why:
            "Desarrollar el candidato devuelve la expresión original. Por eso los factores son correctos para cualquier valor de x.",
        },
      ],
      answer: "(x + 4)(x + 5)",
    },
    {
      id: "w3",
      prompt: "Factoriza 16x² − 25.",
      steps: [
        {
          move: "Ve 16x² como el cuadrado de 4x. Ve 25 como el cuadrado de 5.",
          why:
            "El patrón de la diferencia de dos cuadrados necesita que los dos términos sean cuadrados perfectos. Solo entonces se pueden escribir los factores.",
        },
        {
          move: "Escribe los factores con los mismos dos términos. Un paréntesis lleva más y el otro menos: (4x + 5)(4x − 5).",
          why:
            "Los signos opuestos hacen que los productos cruzados sean +20x y −20x. Se cancelan, así que no queda término central.",
        },
        {
          move: "Desarrolla (4x + 5)(4x − 5) para comprobarlo. 16x² − 20x + 20x − 25 = 16x² − 25.",
          why:
            "Los términos cruzados cancelados son todo el sentido del patrón. Verlos cancelarse confirma los factores. Que coincida solo el primer término no bastaría.",
        },
      ],
      answer: "(4x + 5)(4x − 5)",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "(x + 3)(x + 2) se desarrolla como x² + 6. Los dos números son el único producto que importa.",
      whyItFails:
        "Los dos paréntesis contienen cuatro productos, no uno. Dos productos son x por x y 3 por 2. Los otros dos son productos cruzados: x por 2 y 3 por x. Suman 5x. Si los quitas, el valor cambia. En x = 10 los paréntesis dan 13 × 12 = 156. La respuesta incorrecta da solo 106. El 50 que falta son exactamente las dos piezas cruzadas.",
      correction:
        "Escribe los cuatro productos antes de agrupar nada: x², 2x, 3x y 6. Después combina los dos términos con x. El modelo de área es el recordatorio. Las piezas cruzadas son rectángulos reales, no extras opcionales.",
      contrast: {
        wrong: "(x + 3)(x + 2) = x² + 6",
        right: "(x + 3)(x + 2) = x² + 5x + 6",
      },
    },
    {
      id: "m2",
      belief: "Un signo menos delante de un paréntesis solo cambia el primer término de dentro.",
      whyItFails:
        "El menos pertenece a cada término que va detrás dentro del paréntesis. En (x − 3)(x + 2), el −3 multiplica tanto x como +2. Eso da −3x y −6. Si aplicas el menos solo al primer producto, la constante queda positiva. El valor del desarrollo cambia. Una sustitución en x = 4 muestra la diferencia enseguida.",
      correction:
        "Trata el signo como parte de su término. Escribe los cuatro productos con sus signos. Después agrupa. Si ayuda, reescribe la resta como suma de un negativo antes de desarrollar.",
      contrast: {
        wrong: "(x − 3)(x + 2) = x² + 5x + 6",
        right: "(x − 3)(x + 2) = x² − x − 6",
      },
    },
    {
      id: "m3",
      belief: "Cualquier pareja de números que multiplica a la constante es una factorización válida.",
      whyItFails:
        "La constante y el coeficiente central son dos pistas separadas. Toma x² + 5x + 6. La pareja 1 y 6 multiplica a 6 pero suma 7. Así que (x + 1)(x + 6) se desarrolla como x² + 7x + 6. El candidato tiene la constante correcta y el término central incorrecto. Eso lo convierte en otra expresión. Las dos condiciones deben cumplirse.",
      correction:
        "Comprueba la suma además del producto. Después desarrolla el candidato otra vez. Una factorización solo es correcta cuando el desarrollo da exactamente la expresión original.",
      contrast: {
        wrong: "x² + 5x + 6 = (x + 1)(x + 6) porque 1 × 6 = 6",
        right: "x² + 5x + 6 = (x + 2)(x + 3) porque 2 × 3 = 6 y 2 + 3 = 5",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Desarrolla 3(2x + 7).",
      hint:
        "Multiplica los dos términos de dentro del paréntesis por 3. Comprueba en x = 1 cuando tengas una respuesta.",
      answer: "6x + 21",
      feedback: {
        correct:
          "Se multiplicaron los dos términos: 3 × 2x = 6x y 3 × 7 = 21. La comprobación en x = 1 da 3 × 9 = 27 y 6 + 21 = 27.",
        incorrect:
          "El 3 debe multiplicar todo el paréntesis, no solo 2x. El desarrollo correcto es 6x + 21; 6x + 7 daría 13 en x = 1 mientras que el paréntesis da 27.",
      },
    },
    {
      id: "p2",
      prompt: "Desarrolla (x + 6)(x − 2).",
      hint:
        "Escribe los cuatro productos, manteniendo el signo menos con el 2. Después agrupa los dos términos con x.",
      answer: "x² + 4x − 12",
      feedback: {
        correct:
          "Los cuatro productos son x², −2x, 6x y −12. Los términos cruzados se combinan en +4x, así que el desarrollo es x² + 4x − 12.",
        incorrect:
          "Los términos cruzados son −2x y +6x, que suman +4x, no +8x ni −8x. La constante es −12 porque +6 por −2 es negativo.",
      },
    },
    {
      id: "p3",
      prompt: "Factoriza x² − 2x − 15.",
      hint:
        "La constante es negativa, así que los dos números tienen signos opuestos. Su suma es −2, así que el número negativo debe ser mayor en tamaño.",
      answer: "(x − 5)(x + 3)",
      feedback: {
        correct:
          "−5 × 3 = −15 y −5 + 3 = −2, así que se cumplen las dos pistas. Desarrollar da x² + 3x − 5x − 15 = x² − 2x − 15.",
        incorrect:
          "La pareja debe multiplicar a −15 y sumar −2. La pareja −5 y +3 cumple las dos cosas, y da (x − 5)(x + 3); la pareja −3 y +5 suma +2.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Desarrolla y simplifica (x + 7)(x − 3).",
      modelAnswer: "x² + 4x − 21",
      marking: [
        "Forma los cuatro productos, incluidos los dos términos cruzados −3x y 7x.",
        "Agrupa los términos cruzados en 4x y mantiene negativa la constante.",
      ],
      check: { accepted: ["x² + 4x − 21", "x^2+4x-21", "x²+4x−21"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un alumno dice que x² + 10x + 16 se factoriza como (x + 2)(x + 8). Su razón: 2 × 8 = 16. ¿Tiene razón el alumno? Desarrolla para justificar tu respuesta.",
      modelAnswer:
        "El alumno tiene razón. El producto 2 × 8 = 16 da la constante, y la suma 2 + 8 = 10 da el coeficiente central. Desarrollar (x + 2)(x + 8) da x² + 8x + 2x + 16 = x² + 10x + 16, que es la expresión original. Se cumplen las dos pistas, así que la factorización es válida. Una pareja que multiplicara a 16 pero sumara algo distinto de 10, como 1 y 16, no funcionaría.",
      marking: [
        "Comprueba tanto el producto 16 como la suma 10.",
        "Desarrolla el candidato para recuperar la expresión original.",
        "Concluye que la factorización es correcta y explica por qué una comprobación solo del producto no basta.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Factoriza 25x² − 49.",
      modelAnswer: "(5x + 7)(5x − 7)",
      marking: [
        "Reconoce los dos términos como cuadrados y usa signos opuestos en los dos paréntesis.",
        "Comprueba que los términos cruzados se cancelan y no dejan término con x.",
      ],
      check: { accepted: ["(5x + 7)(5x − 7)", "(5x-7)(5x+7)", "(5x+7)(5x-7)"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un marco rectangular tiene un largo exterior de x + 8 metros y un ancho exterior de x + 3 metros. El marco tiene 2 metros de grosor por todos los lados, así que el rectángulo interior tiene largo x + 4 y ancho x − 1. Escribe expresiones para las áreas exterior e interior. Réstalas para obtener el área del marco. Desarrolla el resultado. Comprueba la expresión en x = 5.",
      whyItTransfers:
        "El alumno debe construir dos productos a partir de un objeto físico descrito, restar un área de otra y desarrollar una diferencia de dos productos de paréntesis. El álgebra es el mismo desarrollo, pero la situación exige decidir qué dimensiones multiplicar e interpretar un ancho interior negativo como una condición sobre x. Esa toma de decisiones es la transferencia, no un ejercicio de desarrollo con otras palabras.",
      answer:
        "Área exterior = (x + 8)(x + 3) = x² + 11x + 24. Área interior = (x + 4)(x − 1) = x² + 3x − 4. Área del marco = (x² + 11x + 24) − (x² + 3x − 4) = 8x + 28. En x = 5, el rectángulo exterior mide 13 por 8 con área 104, el interior mide 9 por 4 con área 36, y el marco es 68; la expresión da 8 × 5 + 28 = 68. El ancho interior x − 1 es positivo solo cuando x > 1, así que el modelo solo vale para marcos con x mayor que 1.",
      marking: [
        "Desarrolla correctamente las áreas exterior e interior, incluidos los signos del producto interior.",
        "Resta el área interior del área exterior y simplifica a 8x + 28.",
        "Comprueba la expresión en x = 5 con las dimensiones.",
        "Indica la condición x > 1 para que el ancho interior sea positivo.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Desarrolla 5(3x − 4).",
      answer: "15x − 20, porque los dos términos de dentro del paréntesis se multiplican por 5.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Factoriza x² + 8x + 15.",
      answer:
        "(x + 3)(x + 5). La pareja 3 y 5 multiplica a 15 y suma 8, y desarrollar los factores devuelve la expresión original.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Desarrolla (x − 6)(x + 6) y explica por qué no hay término con x.",
      answer:
        "x² − 36. Los productos cruzados son −6x y +6x, iguales y opuestos, así que se cancelan. Es la diferencia de dos cuadrados.",
      when: "month-later",
    },
  ],

  summary: [
    "Un multiplicador fuera de un paréntesis multiplica cada término de dentro.",
    "Dos paréntesis forman cuatro productos. El coeficiente central es la suma de los dos coeficientes cruzados.",
    "Para factorizar una cuadrática con coeficiente principal 1, encuentra dos números. Multiplican a la constante. Suman el coeficiente central.",
    "Un signo menos pertenece a su término. Viaja a cada producto al que ese término se une.",
    "La diferencia de dos cuadrados es el caso en que los productos cruzados se cancelan. Comprueba cualquier factorización desarrollándola otra vez.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "El desarrollo de cuatro productos se lee como una lista de cuatro áreas con sus signos, y los términos al cuadrado se dicen como x al cuadrado en lugar de como un símbolo superíndice.",
    },
    {
      need: "dyslexia",
      alternative:
        "Cada desarrollo se presenta con un producto por línea antes de la respuesta agrupada, así que el alumno no tiene que seguir varios términos dentro de una línea densa de símbolos.",
    },
    {
      need: "colour-vision",
      alternative:
        "Ninguna parte del modelo de área depende del color para distinguir las cuatro regiones; cada región lleva una etiqueta de texto y la leyenda nombra las áreas en orden.",
    },
    {
      need: "motor",
      alternative:
        "Todas las factorizaciones y desarrollos se escriben; no hay emparejamiento de factores para arrastrar y soltar.",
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
        "Todo el texto de enseñanza, los ejemplos, las prácticas, las evaluaciones y la transferencia del marco son originales de OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Alcance citado a partir del contenido curricular publicado de Matemáticas para el desarrollo y la factorización algebraicos.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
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
