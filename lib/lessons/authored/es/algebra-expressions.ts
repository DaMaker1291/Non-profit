import type { AuthoredLesson } from "../../../lesson-contract";

// Spanish draft, Batch 45 — algebraic expressions.
// All numbers, symbols, IDs and answer keys are unchanged from the English lesson.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "algebra-expressions",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Matemáticas, álgebra: notación, agrupar términos semejantes y desarrollar paréntesis",
    level: "Educación Secundaria Obligatoria",
    note:
      "Alcance citado a partir del contenido curricular publicado de Matemáticas. No se reproduce texto de programa ni de libro de texto.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Leer 5x como una cuenta de x. Explicar en qué se diferencian 5x, 5 + x y x por x.",
      evidence:
        "Para x = 4, el alumno calcula 5x como 20, lo distingue de 5 + x = 9 y explica que x multiplicado por x es x² y no 2x.",
    },
    {
      statement:
        "Simplificar una expresión agrupando términos con la misma letra. Decir por qué no se pueden juntar términos no semejantes.",
      evidence:
        "El alumno simplifica 7x + 4 − 3x + 9 a 4x + 13, agrupa los términos con x aparte de las constantes y rechaza 3x + 2y = 5xy con una sustitución.",
    },
    {
      statement:
        "Desarrollar un paréntesis multiplicando cada término que contiene. Comprobar la respuesta con un valor.",
      evidence:
        "El alumno desarrolla 3(x + 4) a 3x + 12, explica por qué 3x + 4 es demasiado pequeño y comprueba las dos formas en x = 2 obteniendo 18 de cada una.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["order-ops"],
    check: [
      {
        id: "d1",
        question: "Calcula 3 + 4 × 2.",
        answer:
          "11. La multiplicación forma una sola cantidad de ocho. El tres se añade a ella. De izquierda a derecha daría 14 por error.",
        targets: ["order-ops"],
      },
      {
        id: "d2",
        question: "Calcula (3 + 4) × 2.",
        answer:
          "14. El paréntesis hace de siete la cantidad que se dobla. Es un agrupamiento distinto del de la primera comprobación.",
        targets: ["order-ops"],
      },
    ],
  },

  introduction: {
    hook:
      "Un colegio guarda los rotuladores de pizarra en cajas idénticas. Cada caja tiene el mismo número desconocido de rotuladores. La estantería tiene tres cajas y cuatro rotuladores sueltos. Puedes escribir el total como 3x + 4. Eso es más corto que dibujar todas las cajas. Solo sirve si todavía puedes responder preguntas. ¿Cuántos rotuladores hay si una caja tiene seis? ¿Qué pasa si otro profesor añade dos cajas más? La expresión es una descripción breve de una cantidad. No es un código que haya que aprender.",
    why:
      "El álgebra empieza cuando un número todavía no se conoce. Aun así hay que contarlo, combinarlo y compararlo. Una letra es un nombre para ese número. El número que va delante de la letra dice cuántas copias tienes. Un problema puede dar a la letra valores distintos. Dentro de una expresión, la letra representa un solo valor. De esa idea salen tres pasos. Agrupa los términos que describen la misma clase de cosa. Desarrolla un paréntesis que multiplica una cantidad entera. Pon un valor para comprobar que la expresión sigue significando lo mismo.",
  },

  explanation: [
    {
      heading: "Una letra es un número con nombre",
      paragraphs: [
        "En 5x, el 5 se llama coeficiente. La x es la incógnita. La expresión significa cinco copias de x sumadas. Si x es 4, el valor es 20. No significa cinco seguido de cuatro. Tampoco significa cinco más cuatro. El coeficiente te dice cuántas copias de la incógnita tienes. La letra te dice qué incógnita se está contando. Así que 5x y 5 + x son expresiones distintas. Tienen los mismos dos símbolos, pero no representan la misma cantidad.",
        "Una letra puede ser una variable. Una variable es un número que cambia de un caso a otro. Una letra también puede ser una incógnita. Una incógnita es un número que todavía no has encontrado. Un cuaderno cuesta £3. El coste de n cuadernos es 3n. Aquí n es una variable, porque el número de cuadernos puede cambiar. Ahora toma tres cajas y cuatro rotuladores sueltos, con veintidós rotuladores en total. Aquí x es una incógnita, porque hay un valor que encontrar. El álgebra funciona del mismo modo en los dos casos. Pon un valor y la expresión se convierte en un número. Mantén ese significado a la vista. Así no tratarás x como un objeto. No leerás x como una forma breve de escribir el dígito 1.",
      ],
    },
    {
      heading: "Solo los términos semejantes se pueden contar juntos",
      paragraphs: [
        "Los términos son las partes de una expresión. La suma y la resta los separan. En 7x + 4 − 3x + 9 hay cuatro términos. Dos son términos con x. Dos son constantes. Los términos con x son semejantes, porque su parte literal es exactamente la misma. Las constantes también son semejantes, porque no tienen parte literal. Agrupa 7x y −3x para obtener 4x. Agrupa 4 y 9 para obtener 13. La expresión se simplifica a 4x + 13. El orden de los términos no cambia el valor. Agrupar las familias hace que la cuenta se vea fácil.",
        "Los términos con letras distintas no se pueden juntar. No puedes sumar sus coeficientes. En 3x + 2y, x e y son incógnitas distintas. La expresión cuenta tres de una cosa y dos de otra. Así que se queda como 3x + 2y. Escribir 5xy inventa un producto que nunca estuvo en la pregunta. La sustitución muestra el error enseguida. Toma x = 2 e y = 2. La expresión original es 10. La expresión 5xy es 20. La misma regla mantiene separados x y x². Una x es una longitud. x² es un área. Así que 3x + 2x² no puede convertirse en 5x² ni en 5x al cubo. Las partes literales nombran cantidades de tamaños distintos.",
      ],
    },
    {
      heading: "Desarrollar multiplica el paréntesis entero",
      paragraphs: [
        "Un paréntesis agrupa términos en una sola cantidad. En 3(x + 4), toda la cantidad x + 4 se triplica. Así que la x y el 4 se triplican los dos. Eso da 3x + 12. El modelo de área muestra por qué. Dibuja un rectángulo de tres unidades de alto. Divide su ancho en una parte con la etiqueta x y otra con la etiqueta 4. La celda grande tiene área 3x. La celda estrecha tiene área 12. El área total es la suma de las dos celdas. Desarrollar escribe las dos áreas por separado. Nombrar el rectángulo entero de una vez hace el mismo trabajo en un paso.",
        "La regla funciona también con una resta dentro del paréntesis. También funciona cuando el factor es negativo. En 4(2x − 3), el 4 multiplica 2x y −3. Eso da 8x − 12. En −2(x + 5), el signo menos pertenece al factor. Los dos productos cambian de signo, así que la respuesta es −2x − 10. Una buena comprobación es poner un número después de desarrollar. Toma x = 1. Entonces 4(2x − 3) es 4 × (−1) = −4. Y 8x − 12 es 8 − 12 = −4. Si los dos valores son distintos, te faltó un término o perdiste un signo.",
      ],
    },
    {
      heading: "La sustitución muestra que la expresión sigue significando lo mismo",
      paragraphs: [
        "Sustituir significa poner un número en lugar de cada copia de la letra. Después calculas el resultado. Calcular es obtener su valor. Es la prueba más directa de una simplificación. La expresión original y la simplificada deben dar el mismo valor para cualquier número permitido. Toma 7x + 4 − 3x + 9 y su simplificación 4x + 13. En x = 2 la original da 21: 14 + 4 − 6 + 9. La expresión simplificada es 8 + 13 = 21. Supón que un alumno escribió 4x + 9. Entonces el valor sería 17. La comprobación encuentra enseguida la constante que falta.",
        "Sustituir también convierte una expresión en una herramienta. Toma un rectángulo. Su ancho es x centímetros. Su largo es dos veces el ancho más cinco centímetros. El perímetro es 2x + 2(2x + 5). Eso se simplifica a 6x + 10. En x = 8 el perímetro es 58 centímetros. El álgebra no cambió el rectángulo. Hizo que la relación fuera lo bastante corta para calcularla, compararla y usarla otra vez. La última sustitución no es un extra. Une la expresión con la cantidad que describe.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Un coeficiente cuenta copias de una incógnita. Tres cajas y cuatro fichas sueltas son tres copias de x más cuatro. No son los dígitos tres y cuatro escritos uno al lado del otro.",
      notation: "3x + 4",
      caption:
        "El 3 dice que hay tres cajas. La x nombra lo que hay en una caja. El 4 cuenta fichas sueltas, así que es otra familia. No se puede juntar con las cajas.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Un rectángulo de tres unidades de alto tiene anchos x y 4. Se divide en dos celdas. Las áreas de las celdas son 3x y 12. El área entera es su suma.",
      notation: "3(x + 4) = 3 × x + 3 × 4 = 3x + 12",
      caption:
        "El modelo de área muestra por qué se multiplica cada término del paréntesis. El 12 no es un extra. Es el área de la segunda celda.",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 4, label: "4" },
          ],
          heightParts: [{ units: 3, label: "3" }],
        },
        caption:
          "Tres filas de altura 3 cubren una franja de ancho x y otra de ancho 4. Las áreas de las dos celdas son 3x y 12. El rectángulo entero es 3x + 12. El paréntesis describe la misma cantidad. Puedes leer el total desde la imagen.",
      },
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Agrupar términos semejantes agrupa primero por la parte literal. Los términos con x y las constantes se cuentan en familias separadas. Después se escriben juntos.",
      notation: "7x + 4 − 3x + 9 = (7x − 3x) + (4 + 9) = 4x + 13",
      caption:
        "Los términos con x se combinan en cuatro copias de x. Las constantes se combinan en trece. Los dos resultados siguen separados, porque describen clases distintas de cantidad.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Simplifica 7x + 4 − 3x + 9.",
      steps: [
        {
          move: "Agrupa los términos con x. Agrupa las constantes. Eso da 7x − 3x y 4 + 9.",
          why:
            "Solo se pueden contar juntos los términos con la misma parte literal. Agrupar primero hace más difícil juntar por error un término con x y una constante.",
        },
        {
          move: "Resta los coeficientes de x: 7 − 3 = 4. Los términos con x forman 4x.",
          why:
            "Los coeficientes cuentan copias de la misma incógnita. Sus cuentas se restan. La parte literal sigue siendo x.",
        },
        {
          move: "Suma las constantes: 4 + 9 = 13. La expresión simplificada es 4x + 13.",
          why:
            "Las constantes son otra familia, así que 13 sigue siendo una constante. La respuesta conserva el 4 de los términos con x y el 13 de las constantes.",
        },
      ],
      answer: "4x + 13",
    },
    {
      id: "w2",
      prompt: "Desarrolla y simplifica 3(2x − 5) + 4x.",
      steps: [
        {
          move: "Multiplica los dos términos del paréntesis por 3. 3 × 2x = 6x y 3 × (−5) = −15.",
          why:
            "El paréntesis es una sola cantidad que se triplica. Cada término de dentro se triplica. Multiplicar solo el 2x dejaría el −5 en su tamaño antiguo.",
        },
        {
          move: "Escribe el desarrollo como 6x − 15 + 4x. Después agrupa los términos con x.",
          why:
            "6x y 4x son términos semejantes. El −15 es una constante. Los términos semejantes dan 6x + 4x = 10x.",
        },
        {
          move: "La expresión simplificada es 10x − 15. Comprueba en x = 2. La original da 3(−1) + 8 = 5. La respuesta da 20 − 15 = 5.",
          why:
            "Las dos formas dan el mismo valor. Eso confirma que el desarrollo y la agrupación conservaron la expresión. La respuesta conserva el 10 de los términos con x y el 15 de la constante.",
        },
      ],
      answer: "10x − 15",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "3x + 2y se simplifica a 5xy, porque sumas los coeficientes y juntas las letras.",
      whyItFails:
        "Sumar cuenta cuántas copias tienes de cada clase. Las letras x e y son clases distintas, así que sus cuentas no se pueden juntar. Juntar las letras también convierte una suma en un producto que nunca estuvo ahí. Toma x = 2 e y = 2. La expresión original es 10. El producto 5xy es 20.",
      correction:
        "Mantén separados los términos con letras distintas. Deja 3x + 2y como está. Después pon un valor en la original y en la simplificación propuesta. Los valores serán distintos.",
      contrast: {
        wrong: "3x + 2y = 5xy",
        right: "3x + 2y se queda como 3x + 2y, porque x e y no son términos semejantes",
      },
    },
    {
      id: "m2",
      belief: "3(x + 4) se desarrolla como 3x + 4, porque el 3 solo multiplica la x.",
      whyItFails:
        "El paréntesis agrupa x + 4 como una sola cantidad. El 3 multiplica esa cantidad entera. El 4 forma parte del grupo, así que también se multiplica. En x = 2 el valor verdadero es 18. La expresión 3x + 4 da 10.",
      correction:
        "Dibuja las dos celdas del modelo de área. O escribe la multiplicación sobre los dos términos: 3 × x más 3 × 4. Después pon un valor en el paréntesis y en el desarrollo. Si no coinciden, te faltó un término.",
      contrast: {
        wrong: "3(x + 4) = 3x + 4",
        right: "3(x + 4) = 3x + 12",
      },
    },
    {
      id: "m3",
      belief: "x multiplicado por x es 2x, porque los dos términos con x suman sus coeficientes.",
      whyItFails:
        "La multiplicación y la suma son operaciones distintas. Dos copias de x sumadas forman 2x. Dos copias multiplicadas forman x², porque la letra se usa dos veces como factor. En x = 3, 2x es 6. x² es 9.",
      correction:
        "Pregunta si la expresión cuenta copias o multiplica factores. Usa el modelo de área para un producto. Un cuadrado de lado x tiene área x², no dos veces x. Escribe el coeficiente y la potencia en lugares separados.",
      contrast: {
        wrong: "x × x = 2x",
        right: "x × x = x², mientras que x + x = 2x",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Simplifica 5x + 8 − 2x + 3.",
      hint:
        "Separa los términos con x de las constantes antes de hacer ninguna cuenta. Solo se pueden combinar términos de la misma familia.",
      answer:
        "Los términos con x dan 5x − 2x = 3x, y las constantes dan 8 + 3 = 11, así que la expresión es 3x + 11.",
      feedback: {
        correct:
          "Agrupaste cada familia por separado e impediste que el término con x y la constante se juntaran.",
        incorrect:
          "Agrupa 5x y −2x, después agrupa 8 y 3. Los dos resultados siguen separados: 3x + 11, no 14x.",
      },
    },
    {
      id: "p2",
      prompt: "Desarrolla 2(3x + 4).",
      hint:
        "El 2 multiplica todo el paréntesis, así que debe llegar tanto al 3x como al 4.",
      answer:
        "2 × 3x = 6x y 2 × 4 = 8, así que el desarrollo es 6x + 8. Comprueba en x = 1: 2(7) = 14 y 6 + 8 = 14.",
      feedback: {
        correct:
          "Se multiplicaron los dos términos del paréntesis y la comprobación por sustitución da el mismo valor en las dos formas.",
        incorrect:
          "Multiplica el 4 además del 3x. El paréntesis es una sola cantidad que se dobla, así que 2(3x + 4) es 6x + 8, no 6x + 4.",
      },
    },
    {
      id: "p3",
      prompt: "Calcula 4x − 3 cuando x = −2.",
      hint:
        "Pon el valor negativo entre paréntesis antes de multiplicar, para que el signo viaje con el número. La multiplicación se completa antes de la resta.",
      answer:
        "4 × (−2) − 3 = −8 − 3 = −11. El valor negativo hace negativo el primer término, y restar tres más lleva el resultado a −11.",
      feedback: {
        correct:
          "Sustituiste el valor negativo con su signo y completaste la multiplicación antes de restar.",
        incorrect:
          "Escribe primero 4 × (−2), que es −8, y después resta 3: −8 − 3 = −11. Escribir 4 × −2 sin paréntesis es como se pierde el signo.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explica por qué 3x + 2y no puede convertirse en 5xy. Muchos alumnos desarrollan 3(x + 4) como 3x + 4. Explica por qué el desarrollo correcto es 3x + 12. Usa una sustitución en al menos una respuesta.",
      modelAnswer:
        "Los términos 3x y 2y tienen letras distintas. Describen clases distintas de cantidad, así que sus cuentas no se pueden sumar. Escribir 5xy convierte su suma en un producto. En x = 2 e y = 2 la original es 10. El producto 5xy es 20. Así que la simplificación propuesta cambió el valor. En 3(x + 4) el paréntesis agrupa x + 4 en una sola cantidad. El 3 multiplica todo el grupo, así que los dos términos se triplican. Eso da 3x + 12. En x = 2 el paréntesis da 18. La expresión 3x + 12 también da 18. La expresión 3x + 4 da solo 10. El modelo de área muestra lo mismo. El 12 es el área de la segunda celda, no un extra.",
      marking: [
        "Afirma que x e y no son términos semejantes, así que sus coeficientes no se pueden sumar.",
        "Explica que 5xy es un producto y no una suma, y apoya la diferencia con una sustitución.",
        "Explica que el factor multiplica todo el paréntesis, no solo su primer término.",
        "Desarrolla correctamente a 3x + 12 y usa una sustitución o el modelo de área para confirmar el valor.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Simplifica 8x + 5 − 3x + 2.",
      modelAnswer: "5x + 7",
      marking: [
        "Agrupa los términos con x: 8x − 3x = 5x.",
        "Agrupa las constantes: 5 + 2 = 7, y mantiene separadas las dos familias.",
      ],
      check: { accepted: ["5x + 7", "5x+7"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Desarrolla 4(2x − 3).",
      modelAnswer: "8x − 12",
      marking: [
        "Multiplica 4 por 2x para obtener 8x.",
        "Multiplica 4 por −3 para obtener −12, conservando el signo negativo.",
      ],
      check: { accepted: ["8x - 12", "8x−12", "8x-12"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un rectángulo tiene ancho x centímetros y largo 2x + 5 centímetros. Escribe una expresión para su perímetro y simplifícala. Después calcula el perímetro cuando x = 8.",
      whyItTransfers:
        "La lección simplifica expresiones y desarrolla un paréntesis en un ejemplo resuelto. Aquí el alumno debe elegir la estructura del perímetro, formar dos copias de cada dimensión, desarrollar el paréntesis, agrupar los términos resultantes y después calcular la expresión simplificada en la situación original. El álgebra es familiar; la cantidad y el orden de los pasos no vienen dados.",
      answer:
        "El perímetro es 2x + 2(2x + 5). Al desarrollar queda 2x + 4x + 10, que se simplifica a 6x + 10. Cuando x = 8, el perímetro es 6 × 8 + 10 = 48 + 10 = 58 centímetros. Una comprobación desde las dimensiones da ancho 8 cm y largo 21 cm, así que 2(8 + 21) = 58 cm.",
      marking: [
        "Forma el perímetro como dos veces el ancho más dos veces el largo, en lugar de sumar solo una de cada uno.",
        "Desarrolla 2(2x + 5) a 4x + 10 y agrupa los términos con x para obtener 6x + 10.",
        "Sustituye x = 8 en la expresión simplificada y obtiene 58.",
        "Indica la unidad en centímetros y comprueba el resultado desde las dimensiones reales.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Simplifica 4x + 3x − 2.",
      answer:
        "Los términos con x se combinan en 7x, mientras que la constante queda separada, así que la expresión es 7x − 2.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Desarrolla 5(x − 2).",
      answer:
        "El 5 multiplica los dos términos del paréntesis: 5x − 10. En x = 3 el paréntesis es 5 y el desarrollo es 15 − 10 = 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "¿Por qué 3x + 2x² no es igual a 5x²?",
      answer:
        "Las partes literales son distintas: x y x² son cantidades de tamaños distintos, así que sus coeficientes no se pueden sumar. En x = 2 la original es 6 + 8 = 14, mientras que 5x² es 20.",
      when: "month-later",
    },
  ],

  summary: [
    "Un coeficiente cuenta copias de una incógnita. 3x significa tres copias de x. No significa tres más x.",
    "Solo se pueden agrupar los términos con la misma parte literal. 3x + 2y y 3x + 2x² quedan separados.",
    "Desarrollar multiplica cada término del paréntesis. Así que 3(x + 4) = 3x + 12.",
    "Pon un valor en la forma original y en la simplificada. Los dos valores deben coincidir.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada expresión se lee como frase además de como símbolos: 3x se describe como tres copias de x, y cada paso resuelto nombra la operación antes del resultado.",
    },
    {
      need: "low-vision",
      alternative:
        "El modelo de área se describe con palabras y las expresiones se colocan en bloques grandes de alto contraste, sin que el significado dependa solo del color o de un superíndice pequeño.",
    },
    {
      need: "dyslexia",
      alternative:
        "La lección separa la familia que se agrupa del resultado aritmético en su propia línea, así que el lector no tiene que seguir dos clases de término en un párrafo denso.",
    },
    {
      need: "motor",
      alternative:
        "Toda la práctica se escribe o se selecciona, y no hace falta arrastrar términos.",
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
        "Las explicaciones, ejemplos, prácticas y evaluación son originales de OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Alcance citado a partir del contenido curricular publicado de Matemáticas para álgebra.",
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
