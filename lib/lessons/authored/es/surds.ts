import type { AuthoredLesson } from "../../../lesson-contract";

export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "surds",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Matemáticas GCSE, número: radicales, simplificación de raíces cuadradas, suma y multiplicación de radicales y racionalización de denominadores",
    level: "De la etapa clave 4 a GCSE Higher",
    note:
      "Alcance citado según el contenido publicado de matemáticas del GCSE. Todas las explicaciones, ejemplos, práctica, evaluación y la transferencia de área exacta son originales. No se reproduce texto de especificación, libro de texto ni examen.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Decir qué es un radical. Explicar por qué una raíz exacta puede ser más útil que una aproximación decimal.",
      evidence:
        "El alumno afirma que √2 es irracional, que 1.414 es solo una aproximación y que elevar 1.414 al cuadrado no devuelve exactamente 2.",
    },
    {
      statement:
        "Simplificar una raíz cuadrada. Sacar el mayor factor cuadrado, usando la regla del producto para raíces.",
      evidence:
        "El alumno simplifica √72 a 6√2 escribiendo 72 como 36 × 2 y usando √36 = 6, y simplifica √50 a 5√2.",
    },
    {
      statement:
        "Sumar o multiplicar radicales solo cuando la regla lo permite. Agrupar radicales semejantes.",
      evidence:
        "El alumno simplifica √18 + √8 a 5√2, pero rechaza √2 + √3 = √5 y explica por qué la suma no puede combinarse.",
    },
    {
      statement:
        "Racionalizar un denominador que contiene una raíz. Usar el conjugado cuando el denominador tiene dos términos.",
      evidence:
        "El alumno racionaliza 6/√3 a 2√3 y 1/(3 + √2) a (3 − √2)/7, mostrando el multiplicador que hace racional el denominador.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["indices-intro"],
    check: [
      {
        id: "d1",
        question: "¿Qué significa elevar un número al cuadrado? ¿Cuál es la raíz cuadrada de 49?",
        answer:
          "Elevar al cuadrado significa multiplicar un número por sí mismo. Siete al cuadrado es 49. La raíz cuadrada de 49 es 7, porque 7 × 7 = 49. La raíz cuadrada pregunta qué número se elevó al cuadrado para dar este valor.",
        targets: ["indices-intro"],
      },
      {
        id: "d2",
        question: "¿Cuánto es 36 × 2? ¿Por qué es útil partir 72 en esos dos factores?",
        answer:
          "36 × 2 = 72. El factor 36 es un cuadrado perfecto. Su raíz cuadrada es un número entero. Partir un número en un factor cuadrado y un resto hace la raíz más simple.",
        targets: ["indices-intro"],
      },
      {
        id: "d3",
        question: "¿Cuál es la diferencia entre 2√5 y √10?",
        answer:
          "2√5 significa dos copias de la raíz cuadrada de cinco. √10 es la raíz cuadrada de diez. Son números distintos. 2√5 es aproximadamente 4.47 y √10 es aproximadamente 3.16. Un número fuera del radical lo multiplica. No se suma al número de dentro.",
        targets: ["indices-intro"],
      },
    ],
  },

  introduction: {
    hook:
      "Un cuadrado tiene área de 2 metros cuadrados. Su lado es la raíz cuadrada de 2 metros. Ninguna fracción escribe esa longitud con exactitud. El decimal 1.414 sigue para siempre y nunca se repite. Supón que un albañil redondea el lado a 1.4. El área pasa a 1.96 metros cuadrados. El error crece cuando se multiplican varias longitudes así. Conserva el lado como √2 y la relación sigue siendo exacta. Un radical es el número mismo, escrito para que siga siendo exacto.",
    why:
      "Los radicales aparecen siempre que un cálculo deshace un cuadrado. Pasa en Pitágoras, en la fórmula general, en trigonometría y en áreas exactas. Redondear pronto convierte una cancelación exacta en un pequeño error. También esconde la estructura de la respuesta. Simplificar hace comparables los radicales. √50 y 5√2 son el mismo número. Verlo permite sumar o cancelar términos correctamente. Las reglas no son un álgebra aparte. Vienen de elevar al cuadrado y de la regla del producto.",
  },

  explanation: [
    {
      heading: "Una raíz exacta es un número, no un decimal",
      paragraphs: [
        "La raíz cuadrada de un número es el valor que da ese número al elevarlo al cuadrado. Nueve es tres al cuadrado, así que la raíz cuadrada de 9 es 3. La raíz cuadrada de 2 es el número positivo que al cuadrado da 2. Ninguna fracción da exactamente 2 al elevarla al cuadrado. Un número así se llama irracional. Su decimal nunca termina y nunca se repite. Por eso √2 conserva el valor exacto. El valor exacto es el número mismo, no una copia redondeada. El decimal 1.414 conserva solo cuatro cifras. Es una aproximación. Está cerca, pero no es el mismo número. Una raíz escrita con el signo de raíz se llama radical. Un radical conserva el valor exacto.",
        "Eleva el lado al cuadrado para ver por qué importa. Un lado de √2 da un área de exactamente 2. Redondea el lado a 1.414 y el área pasa a 1.999396. La respuesta debería ser un número entero. Ahora es un poco menor. Una pequeña diferencia puede crecer. Multiplica varias longitudes redondeadas y las diferencias también se multiplican. Conserva la forma exacta en su lugar. Redondea una sola vez, al final. Así eliges dónde ocurre el redondeo.",
        "Un radical puede simplificarse sin aproximarlo. 72 es 36 × 2, y √36 es 6. Entonces √72 = 6√2. El valor no ha cambiado. Solo ha cambiado la forma de escribirlo. La forma más simple muestra la estructura. También hace que dos radicales sean más fáciles de comparar.",
      ],
    },
    {
      heading: "La regla del producto saca un factor cuadrado",
      paragraphs: [
        "La regla del producto dice √(a × b) = √a × √b. Funciona cuando a y b son cero o más. La regla no es una suposición. Eleva al cuadrado el lado derecho para verlo. √a × √b × √a × √b da a × b. Ambos lados son cero o más. El mismo cuadrado significa el mismo número. Por eso la regla es verdadera. Así sale un factor cuadrado de una raíz. Un número cuadrado, también llamado cuadrado perfecto, es un número entero multiplicado por sí mismo.",
        "Para √72, busca el mayor factor cuadrado. Los factores de un número son enteros que se multiplican para dar ese número. 36 y 2 son factores, y 36 es un cuadrado. Entonces √72 = √36 × √2 = 6√2. Elegir 9 × 8 da 3√8. Es correcto pero está inacabado, porque 8 todavía contiene el cuadrado 4. El mayor factor cuadrado da la forma más simple. Comprueba siempre que no quede ningún factor cuadrado.",
        "La regla también funciona al revés, para multiplicar. √3 × √12 = √36 = 6. √5 × √5 = 5, porque dos raíces iguales forman el número mismo. Un número delante multiplica por su cuenta. El número delante se llama coeficiente. 2√3 × 4√5 = 8√15. Los coeficientes se multiplican entre sí. Los números dentro de las raíces se multiplican entre sí. No se cruzan.",
      ],
    },
    {
      heading: "Solo se pueden sumar radicales semejantes",
      paragraphs: [
        "La suma funciona como agrupar términos semejantes. 3√2 + 4√2 = 7√2, porque hay siete copias de un radical. √2 + √3 es distinto. Las dos raíces son números diferentes. Su suma no es la raíz de la suma. Comprueba con decimales. √2 + √3 es aproximadamente 3.146. √5 es aproximadamente 2.236. Los dos están muy lejos, así que la regla falla. Los radicales con el mismo número bajo la raíz son radicales semejantes.",
        "Dos radicales que parecen distintos pueden convertirse en semejantes. √18 = 3√2 y √8 = 2√2. Entonces √18 + √8 = 5√2. Simplifica cada raíz primero, siempre. El radical común puede estar escondido dentro de un número mayor. Un cambio en el coeficiente no cambia el radical. Solo cambia el número bajo la raíz.",
        "√2 + √8 puede simplificarse, porque el segundo término contiene √2. √2 + √3 no puede. La prueba es la parte bajo la raíz, después de sacar todo factor cuadrado. Si esas partes coinciden, agrupa los coeficientes. Si no coinciden, deja la suma como está. Una suma exacta sin combinar es una respuesta terminada. No es un error.",
      ],
    },
    {
      heading: "Racionalizar conserva el valor",
      paragraphs: [
        "Una raíz en el denominador de una fracción está permitida. El número de abajo de una fracción se llama denominador. Esas fracciones son incómodas de comparar o sumar. Racionalizar un denominador es reescribirlo con un número entero abajo. Multiplica arriba y abajo por lo mismo. Eso es multiplicar por 1, así que el valor no cambia. Para 6/√3, multiplica ambos por √3. Arriba queda 6√3 y abajo queda 3. La respuesta es 2√3.",
        "Un denominador como 3 + √2 necesita otro multiplicador. √2 solo no lo elimina, porque el denominador es una suma. El conjugado es la misma expresión con el signo central cambiado. Aquí es 3 − √2. Multiplica los dos: 9 − 2 = 7, un número entero. Los términos cruzados se cancelan. Esa es la diferencia de dos cuadrados. El patrón es (a + b)(a − b) = a² − b². Los dos términos cuadrados permanecen y los cruzados desaparecen. Multiplica arriba por el mismo conjugado. Así, 1/(3 + √2) = (3 − √2)/7.",
        "Encuentra el conjugado cambiando el signo entre los términos. No cambies el signo de todo el denominador. Para 5 − √3, el conjugado es 5 + √3. Su producto es 25 − 3 = 22. El signo equivocado deja un radical abajo. También suele cambiar el valor. Comprueba con un decimal antes y después. Una racionalización correcta da el mismo decimal, con otra forma.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "La ecuación simplifica √72 separando el factor cuadrado 36: √72 = √36 × √2 = 6√2. La regla del producto dice que la raíz cuadrada de un producto es el producto de las raíces cuadradas.",
      notation: "√72 = √(36 × 2) = √36 × √2 = 6√2",
      caption:
        "36 es un cuadrado perfecto y su raíz es 6. El factor 2 no tiene otro factor cuadrado, así que 6√2 está totalmente simplificado.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "La ecuación usa la raíz cuadrada para simplificar: √18 = 3√2 y √8 = 2√2. Dice que 3√2 + 2√2 = 5√2, mientras que √2 + √3 no se puede combinar.",
      notation: "√18 + √8 = 3√2 + 2√2 = 5√2   ·   √2 + √3 no se puede combinar",
      caption:
        "La primera suma tiene cinco copias de √2. La segunda tiene dos radicales distintos y su suma no es la raíz de la suma.",
    },
    {
      id: "r3",
      kind: "maths.proof",
      body:
        "La ecuación racionaliza el denominador con una raíz cuadrada, 3 + √2, multiplicando por el conjugado 3 − √2. Dice que el resultado es (3 − √2)/7 porque 9 − 2 = 7.",
      notation: "1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7",
      caption:
        "El conjugado elimina los términos con raíz del denominador: (3 + √2)(3 − √2) = 9 − 2 = 7. El valor de la fracción no cambia porque se multiplica por una forma de 1.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "La ecuación eleva al cuadrado (√2 + √3) y muestra que el resultado es 5 + 2√6, aproximadamente 9.899, no 5. La raíz cuadrada de 5 al cuadrado sí es 5.",
      notation: "(√2 + √3)² = 5 + 2√6 ≈ 9.899   ·   (√5)² = 5",
      caption:
        "El cuadrado de √2 + √3 incluye el término cruzado 2√6, por eso es mucho mayor que 5. Así se ve que √2 + √3 no es √5.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Simplifica √72.",
      steps: [
        {
          move: "Busca el mayor factor cuadrado de 72. 36 × 2 = 72, y 36 es un cuadrado.",
          why:
            "Un factor cuadrado convierte parte de la raíz en un número entero. El mayor da la respuesta más simple.",
        },
        {
          move: "Usa la regla del producto. √72 = √36 × √2.",
          why:
            "La raíz de un producto es el producto de las raíces. Así el factor cuadrado puede salir de la raíz.",
        },
        {
          move: "√36 es 6, así que la respuesta es 6√2.",
          why:
            "Seis es exacto. La raíz de 2 permanece, porque 2 no tiene factor cuadrado.",
        },
        {
          move: "Comprueba que 2 no tiene factor cuadrado mayor que 1. Entonces 6√2 está totalmente simplificado.",
          why:
            "Un factor cuadrado que quedara dentro exigiría más trabajo. La comprobación muestra que la forma está completa.",
        },
      ],
      answer: "6√2",
    },
    {
      id: "w2",
      prompt: "Simplifica √18 + √8.",
      steps: [
        {
          move: "Simplifica cada raíz. √18 = √(9 × 2) = 3√2, y √8 = √(4 × 2) = 2√2.",
          why:
            "Simplificar primero muestra el radical común. Sin eso, los dos términos parecen distintos.",
        },
        {
          move: "Los dos términos contienen √2. Agrupa los coeficientes: 3 + 2 = 5, así que la suma es 5√2.",
          why:
            "El coeficiente cuenta copias de un radical. Es lo mismo que agrupar términos semejantes.",
        },
        {
          move: "Comprueba con decimales: 4.243 + 2.828 = 7.071, y 5√2 es 7.071.",
          why:
            "Una comprobación decimal muestra que la forma combinada tiene el mismo valor que la suma.",
        },
      ],
      answer: "5√2",
    },
    {
      id: "w3",
      prompt: "Racionaliza el denominador de 1/(3 + √2).",
      steps: [
        {
          move: "Multiplica arriba y abajo por el conjugado, 3 − √2.",
          why:
            "Esa elección hace que los términos con raíz se cancelen. El denominador se convierte entonces en un número entero.",
        },
        {
          move: "Desarrolla el denominador: (3 + √2)(3 − √2) = 9 − 2 = 7.",
          why:
            "Los dos paréntesis son una diferencia de dos cuadrados. Los términos cruzados se cancelan.",
        },
        {
          move: "Arriba queda 3 − √2, así que la fracción es (3 − √2)/7.",
          why:
            "Arriba debe recibir el mismo multiplicador. Eso mantiene el valor.",
        },
        {
          move: "Comprueba: 1/(3 + 1.414) es aproximadamente 0.2265, y (3 − 1.414)/7 es aproximadamente 0.2265.",
          why:
            "El decimal no cambia. Racionalizar cambió solo la forma, no el valor.",
        },
      ],
      answer: "(3 − √2)/7",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "La raíz cuadrada de una suma es la suma de las dos raíces cuadradas. Así que √2 + √3 = √5.",
      whyItFails:
        "Eleva ambos lados al cuadrado para ver el error. El cuadrado de √5 es 5. El cuadrado de √2 + √3 es 5 + 2√6. Eso es aproximadamente 9.899. Falta el término cruzado en la regla propuesta. Por eso los dos lados no son iguales. Los decimales coinciden: √2 + √3 es aproximadamente 3.146, y √5 es aproximadamente 2.236.",
      correction:
        "La regla del producto es para multiplicar, no para sumar. Suma radicales solo cuando son semejantes. Deja las sumas distintas en forma exacta. No inventes una raíz combinada.",
      contrast: {
        wrong: "√2 + √3 = √5",
        right: "√2 + √3 queda como está; √2 × √3 = √6 porque se aplica la regla del producto",
      },
    },
    {
      id: "m2",
      belief: "Un coeficiente fuera del radical puede entrar. Basta con sumarlo al número que está bajo la raíz.",
      whyItFails:
        "2√5 significa 2 × √5. No significa √(5 + 2). Para meter el 2 dentro, elévalo al cuadrado primero. 2√5 = √(4 × 5) = √20. Sumar da √7, un número mucho menor. Para sacar un factor cuadrado, saca su raíz cuadrada. √20 = √(4 × 5) = 2√5. El coeficiente multiplica. Solo elevar al cuadrado y extraer la raíz conservan el valor.",
      correction:
        "Eleva un número al cuadrado antes de meterlo en una raíz. Saca la raíz cuadrada para llevar un factor cuadrado fuera. Sumarlo, restarlo o dividirlo cambia el valor.",
      contrast: {
        wrong: "2√5 = √7",
        right: "2√5 = √20, porque 2 al cuadrado es 4 y 4 × 5 = 20",
      },
    },
    {
      id: "m3",
      belief: "Para racionalizar un denominador basta el radical, aunque el denominador tenga dos términos.",
      whyItFails:
        "Toma 3 + √2 y multiplícalo por √2. Obtienes 3√2 + 2, y sigue habiendo un radical. El denominador es una suma, así que un solo factor no puede eliminarla. Necesitas el conjugado, 3 − √2. Entonces los términos cruzados se cancelan, por la diferencia de dos cuadrados.",
      correction:
        "Usa el radical mismo para un denominador de un término, como √3. Usa el conjugado para un denominador de dos términos, como 3 + √2. Multiplica arriba y abajo por lo mismo.",
      contrast: {
        wrong: "1/(3 + √2) se racionaliza multiplicando por √2",
        right: "1/(3 + √2) se racionaliza multiplicando por (3 − √2)/(3 − √2)",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Simplifica √50.",
      hint: "Encuentra el mayor factor cuadrado de 50. Los cuadrados son 1, 4, 9, 16, 25, 36 y 49.",
      answer: "5√2, porque 50 = 25 × 2 y √25 = 5.",
      feedback: {
        correct:
          "Sacaste el mayor factor cuadrado y dejaste la raíz de 2 irreducible, así que el radical está totalmente simplificado.",
        incorrect:
          "El mayor factor cuadrado de 50 es 25, no 5. √50 = √25 × √2 = 5√2, y 2 no tiene ningún factor cuadrado restante.",
      },
    },
    {
      id: "p2",
      prompt: "Simplifica √75 + √12.",
      hint: "Simplifica cada raíz por separado. Busca el mayor factor cuadrado en 75 y en 12, y luego mira si los radicales que quedan coinciden.",
      answer: "7√3, porque √75 = 5√3 y √12 = 2√3.",
      feedback: {
        correct:
          "Las dos raíces contienen √3 después de simplificar, así que los coeficientes 5 y 2 suman 7.",
        incorrect:
          "√75 = √(25 × 3) = 5√3 y √12 = √(4 × 3) = 2√3. La suma es 7√3, no √87; a diferencia de la regla del producto, la suma no combina los números bajo las raíces.",
      },
    },
    {
      id: "p3",
      prompt: "Racionaliza 8/√2.",
      hint: "Multiplica el numerador y el denominador por √2. El denominador pasa a 2, así que la fracción puede simplificarse.",
      answer: "4√2",
      feedback: {
        correct:
          "Multiplicar por √2/√2 da 8√2/2, que se simplifica a 4√2.",
        incorrect:
          "El denominador pasa a 2, no a 1, así que el numerador 8√2 se divide entre 2. La respuesta es 4√2, no 8√2 ni 4.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Simplifica √98.",
      modelAnswer: "7√2",
      marking: [
        "Encuentra el mayor factor cuadrado 49 y escribe √98 = √49 × √2.",
        "Sustituye √49 por 7 y deja √2 en la respuesta.",
      ],
      check: { accepted: ["7√2", "7 sqrt 2", "7sqrt2"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un alumno escribe √2 + √8 = √10. Explica por qué está mal. Da la suma simplificada correcta. Describe una prueba que detectaría el error.",
      modelAnswer:
        "El alumno sumó los números bajo las raíces. Pero la raíz cuadrada de una suma no es la suma de las raíces cuadradas. Simplifica √8 primero: √8 = √(4 × 2) = 2√2. Después √2 + 2√2 = 3√2. El √10 propuesto es aproximadamente 3.162. 3√2 es aproximadamente 4.243. Por eso los valores son distintos. Eleva ambos lados al cuadrado o comprueba los decimales para detectar el error. El cuadrado de √2 + √8 tiene un término cruzado. √10 no lo tiene.",
      marking: [
        "Afirma que las raíces no se pueden sumar sumando los radicandos.",
        "Simplifica √8 a 2√2 y agrupa radicales semejantes para obtener 3√2.",
        "Usa una comprobación decimal o de cuadrados para mostrar que √10 y 3√2 son distintos.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Racionaliza el denominador de 10/√5.",
      modelAnswer: "2√5",
      marking: [
        "Multiplica el numerador y el denominador por √5.",
        "Simplifica 10√5/5 a 2√5.",
      ],
      check: { accepted: ["2√5", "2 sqrt 5", "2sqrt5"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Racionaliza el denominador de 5/(2 + √3). Muestra el conjugado. Desarrolla el denominador. Comprueba el resultado con decimales.",
      modelAnswer:
        "Multiplica arriba y abajo por el conjugado, 2 − √3. Eso da 5(2 − √3)/((2 + √3)(2 − √3)). El denominador es 4 − 3 = 1. Así que el resultado es 5(2 − √3) = 10 − 5√3. Comprueba con decimales. 5/(2 + 1.732) es aproximadamente 1.340. 10 − 5(1.732) también es aproximadamente 1.340. Por eso el valor no cambia.",
      marking: [
        "Elige el conjugado 2 − √3, no solo √3.",
        "Desarrolla el denominador como diferencia de cuadrados para obtener 1.",
        "Multiplica el numerador por el mismo conjugado y afirma 10 − 5√3.",
        "Comprueba el resultado numéricamente o por sustitución.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un rectángulo tiene lados de longitud √7 + 2 metros y √7 − 2 metros. Calcula su área exactamente. Muestra que el resultado es un número entero. Explica por qué los dos lados no pueden ser racionales.",
      whyItTransfers:
        "El alumno debe multiplicar un par de radicales conjugados, reconocer la diferencia de dos cuadrados e interpretar el resultado exacto en un contexto geométrico. Los lados son irracionales por separado, pero su producto es racional, lo que es una propiedad de los conjugados y no una coincidencia. La tarea también pide una razón, no solo un número.",
      answer:
        "Área = (√7 + 2)(√7 − 2) = 7 − 4 = 3 metros cuadrados. Los términos cruzados +2√7 y −2√7 se cancelan porque los paréntesis son conjugados, dejando la diferencia de los cuadrados. Un área entera no hace racional ninguno de los lados: √7 es irracional, y sumar o restar 2 no elimina esa parte irracional. El producto es racional porque las partes irracionales son iguales y opuestas.",
      marking: [
        "Multiplica los dos binomios y cancela los términos cruzados correctamente.",
        "Obtiene el área exacta 3 metros cuadrados.",
        "Explica que cada lado contiene √7 y por tanto es irracional, mientras que su producto es racional porque los paréntesis son conjugados.",
        "Expresa el resultado con unidades cuadradas.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Simplifica √45.",
      answer: "3√5, porque 45 = 9 × 5 y √9 = 3.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Simplifica √12 + √27.",
      answer:
        "√12 = 2√3 y √27 = 3√3, así que la suma es 5√3. Las raíces se vuelven semejantes después de simplificar.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Racionaliza 3/(2 − √3).",
      answer:
        "Multiplica por (2 + √3)/(2 + √3). El denominador pasa a 4 − 3 = 1, así que el resultado es 3(2 + √3) = 6 + 3√3.",
      when: "month-later",
    },
  ],

  summary: [
    "Un radical es una raíz exacta. Un decimal es solo una aproximación, aunque tenga muchas cifras.",
    "Simplifica una raíz sacando el mayor factor cuadrado. √72 = 6√2 y √50 = 5√2.",
    "Suma solo radicales semejantes. Simplifica primero y nunca sumes los números bajo las raíces.",
    "Multiplica con la regla del producto. Los coeficientes quedan fuera y las raíces dentro.",
    "Racionaliza un denominador de un término con el radical. Racionaliza un denominador de dos términos con su conjugado. Las dos son multiplicaciones por 1.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Todo radical se lee como la raíz cuadrada de un número, y todo coeficiente se pronuncia como multiplicador, para que dos raíz de cinco no se confunda con la raíz de veinticinco.",
    },
    {
      need: "dyslexia",
      alternative:
        "La simplificación se presenta en tres líneas cortas —factor, separar la raíz, calcular la raíz cuadrada— en lugar de una cadena densa de símbolos.",
    },
    {
      need: "low-vision",
      alternative:
        "El signo radical y el radicando aparecen en el mismo texto ampliado que la prosa, y la notación está disponible como fórmula hablada, no solo como un glifo pequeño.",
    },
    {
      need: "motor",
      alternative:
        "Todas las respuestas se escriben; no hace falta arrastrar factores fuera de una raíz ni usar simplificación interactiva.",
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
        "Todo el texto didáctico, los ejemplos, la práctica, la evaluación y la transferencia del rectángulo conjugado son originales de OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Alcance citado según el contenido publicado de matemáticas del GCSE para radicales.",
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
