import type { AuthoredLesson } from "../../../lesson-contract";
import { MATHS_PERCENTAGES as EN } from "../percentages";

// Batch 45 — versión española provisional de percentages.
// Variante: español peninsular (España). Los números, símbolos, IDs y claves de
// respuesta no cambian respecto a la lección inglesa.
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
    reference: "LOMLOE y SEP: porcentajes, variación porcentual y porcentaje inverso",
    level: "De 5.º de primaria al final de la Educación Secundaria Obligatoria",
    note: "Objetivo redactado a partir de los contenidos publicados; no se reproduce texto curricular.",
  },
  objectives: [
    {
      statement:
        "Convertir una fracción, un decimal y un porcentaje uno en otro. Decir por qué un porcentaje es una parte de cien.",
      evidence:
        "El alumno explica que 85% y 0.85 y 85/100 son el mismo valor escrito de tres formas, y dice que el denominador está fijo en 100 para que se puedan comparar dos cantidades.",
    },
    {
      statement: "Calcular un porcentaje de una cantidad. Usar partes de diez por ciento o un solo multiplicador.",
      evidence:
        "El alumno calcula 15% de 40 como 6, sumando 10% y 5% de 40 o multiplicando 40 por 0.15, y puede comprobar la respuesta con una estimación de diez por ciento.",
    },
    {
      statement:
        "Usar un multiplicador para aplicar una variación porcentual y para deshacerla. Decir por qué un aumento y una reducción iguales no se cancelan.",
      evidence:
        "El alumno encuentra el precio original de £48 después de un 20% de descuento como £60 dividiendo por 0.8, y dice que una subida de 20% seguida de una bajada de 20% multiplica por 1.2 y 0.8, dando 0.96 del inicio.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["fractions", "decimals"],
    check: [
      {
        id: "pc1",
        question: "¿Qué te dice el 4 en tres cuartos?",
        answer: "Que el entero se corta en cuatro partes iguales y cada parte es un cuarto.",
        targets: ["fractions"],
      },
      {
        id: "pc2",
        question: "Escribe 0.25 como fracción irreducible.",
        answer: "Un cuarto, porque 25 centésimas se simplifican a un cuarto.",
        targets: ["decimals"],
      },
    ],
  },
  introduction: {
    hook:
      "Dos tiendas dicen 15% de descuento. Una lo aplica a un producto de £40. La otra lo aplica a un producto de £400. El porcentaje es el mismo. El ahorro no. Un porcentaje no es una cantidad. Es una parte de un todo, contada en centésimas.",
    why:
      "Eso es lo que hace útiles los porcentajes. La mitad de una clase pequeña y la mitad de una clase grande son números distintos. Son la misma parte. Para comparar partes, necesitas una unidad común. Un porcentaje es esa unidad: una centésima del todo. Léelo como parte, no como número aislado. Entonces tres tareas se convierten en una sola habilidad. Cambiar de forma, calcular un porcentaje y aplicar una variación usan multiplicadores.",
  },
  explanation: [
    {
      heading: "Un porcentaje es una parte contada en centésimas",
      paragraphs: [
        "La expresión por ciento significa en cada cien. Un porcentaje escribe una parte con denominador fijo de cien. Así que 15% nombra quince centésimas del todo. Corresponde a la fracción 15/100 y al decimal 0.15. Tres formas de escribir un valor siguen siendo un valor. Como el número de abajo nunca cambia, dos porcentajes comparan con justicia. Un descuento y una nota de examen cuentan centésimas de su propio todo. Cien es la unidad común que hace justa esa comparación. Dos fracciones con denominadores distintos son difíciles de comparar. Escribir las dos sobre 100 las pone al mismo nivel.",
        "Una parte también puede ser mayor que un todo. Un precio puede subir 120%, que es 1.2 veces el precio antiguo. La parte de una clase, sin embargo, no puede superar 100%. Un porcentaje por debajo de 1 es pequeño, no cero. Medio por ciento de 400 es 2, porque 0.005 × 400 = 2. Las fracciones se convierten en porcentajes del mismo modo. Ajusta la fracción para que el denominador sea 100, o multiplica por 100. Tres cuartos son 75 centésimas, así que son 75%. Una nota de 80% significa 80 puntos de cada 100 posibles. Recuerda que un porcentaje siempre actúa sobre su propio todo. La misma parte de dos todos distintos da dos cantidades distintas.",
      ],
    },
    {
      heading: "Un porcentaje de una cantidad es una multiplicación",
      paragraphs: [
        "Para calcular un porcentaje de una cantidad, convierte el porcentaje en decimal y multiplica. Quince por ciento de cuarenta es 40 × 0.15, que da 6. Separar el porcentaje también funciona y no necesita calculadora. Diez por ciento de cuarenta es 4. La parte de 5% es la mitad de 4, así que 2. Suma 4 y 2 para obtener 6. La separación funciona porque 15% es 10% más 5%. Esa separación supone que las partes suman el porcentaje entero. El multiplicador 0.15 es quince centésimas, así que hace el mismo trabajo.",
        "Una parte de diez por ciento da una comprobación rápida de tamaño. Diez por ciento es una décima de la cantidad. Así que 15% de 40 debe quedar un poco por encima de 4. Seis pasa esa comprobación, y 60 falla. La comprobación también muestra por qué dos porcentajes pueden engañar. Quince por ciento de una cantidad grande puede superar a 40% de una pequeña. Redondea los números primero y después mira si la respuesta exacta parece razonable. La multiplicación resuelve la comparación. Compara los multiplicadores en vez de los dos porcentajes, y el resultado mayor queda claro.",
      ],
    },
    {
      heading: "Una variación es un multiplicador, así que deshazla dividiendo",
      paragraphs: [
        "Una subida de veinte por ciento multiplica por 1.2. Una bajada de veinte por ciento multiplica por 0.8. Dos variaciones seguidas significan dos multiplicadores, y los multiplicas. Una subida seguida de una bajada igual da 1.2 × 0.8 = 0.96. La cantidad final es noventa y seis centésimas del inicio, no el propio inicio. Prueba con cuarenta libras. Sube a £48 y después baja a £38.40. Multiplicar dos multiplicadores supone que cada porcentaje actúa sobre la nueva cantidad. El segundo porcentaje actúa sobre el precio aumentado. Entonces las dos variaciones no se cancelan. Las preguntas de intereses e impuestos usan la misma idea de multiplicador.",
        "Las preguntas de porcentaje inverso recorren la variación al revés. Eso supone que el descuento se calculó sobre el precio antes de aplicarlo. Un abrigo cuesta £48 después de veinte por ciento de descuento. Los £48 son ochenta por ciento del precio antes de la rebaja. Así que divide £48 por 0.8, lo que da £60. Sumar veinte por ciento a £48 es un error común. Da £57.60, y veinte por ciento de descuento sobre eso da £46.08. Guarda el multiplicador y divide por él para volver. Después multiplica por 1.2 para añadir veinte por ciento de vuelta.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.area-model",
      body:
        "El cuadrado de cien cuadrados sombrea 15, así que cada cuadrado es un por ciento y el todo es 100%. La ecuación dice que 15% de 40 es 6.",
      notation: "15% de 40 = 6",
      caption:
        "Quince cuadrados de cien son quince centésimas. Aplicadas a 40, cada centésima vale 0.4 y quince valen 6.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 40,
          ticks: [
            { value: 0, label: "0" },
            { value: 10, label: "10" },
            { value: 20, label: "20" },
            { value: 30, label: "30" },
            { value: 40, label: "40" },
          ],
          marks: [{ value: 6, label: "6 = 15% de 40" }],
        },
        caption:
          "Seis es quince centésimas del camino de 0 a 40. Así que 6 es 15% de 40. Las marcas cortan el todo en cuatro partes de diez. Seis queda entre 0 y 10, un poco después de la mitad. La cuadrícula de cien cuadrados sombrea la misma parte.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body: "La ecuación separa 15% en 10% y 5% para calcular sin calculadora. Dice que 10% de 40 es 4, 5% es 2 y el total es 6.",
      notation: "15% de 40 = 10% + 5% = 4 + 2 = 6",
      caption:
        "El 10% es una décima de 40 y el 5% es la mitad de eso. Sumar 4 + 2 da 6, igual que multiplicar por 0.15.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body: "La ecuación aplica una subida del 20% y luego una bajada del 20% a 40. Dice que 40 × 1.2 × 0.8 = 38.40, no 40.",
      notation: "40 × 1.2 × 0.8 = 38.40",
      caption:
        "El segundo multiplicador actúa sobre el precio ya aumentado, no sobre el inicio. Juntos dan 0.96 del precio inicial, no 1.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Calcula 15% de 40.",
      steps: [
        {
          move: "Lee el porcentaje como parte. 15% es quince centésimas, o 0.15.",
          why:
            "Un porcentaje es una fracción. El denominador está fijo en 100. Divide por 100 para escribir el decimal.",
        },
        {
          move: "Multiplica la cantidad por esa parte. 40 × 0.15 = 6.",
          why:
            "Un porcentaje de una cantidad es esa parte de ella. La operación es multiplicación, no una regla separada.",
        },
        {
          move: "Comprueba con el camino de la separación. 10% de 40 es 4. 5% es 2. Así que 4 + 2 = 6.",
          why:
            "Dos caminos concuerdan. La respuesta también queda cerca de una décima por diez por ciento. Eso la hace fiable.",
        },
      ],
      answer: "6",
    },
    {
      id: "w2",
      prompt: "Un abrigo cuesta £48 después de un 20% de descuento. Calcula el precio antes del descuento.",
      steps: [
        {
          move: "Di qué es £48. Después de 20% de descuento, es 80% del precio original.",
          why:
            "Un descuento de veinte por ciento deja ochenta por ciento. Así que el precio de la etiqueta es una parte del original, no el original.",
        },
        {
          move: "Escribe la relación como multiplicador. Original × 0.8 = 48.",
          why:
            "Una reducción porcentual es una multiplicación. Eso hace que la relación se pueda invertir dividiendo.",
        },
        {
          move: "Divide para deshacer. 48 ÷ 0.8 = 60. Comprueba que 60 × 0.8 = 48.",
          why:
            "Dividir por el multiplicador devuelve la cantidad de la que partió el descuento. La comprobación confirma el precio de £60.",
        },
      ],
      answer: "£60",
    },
    {
      id: "w3",
      prompt: "Escribe 85% como decimal. Escríbelo como fracción irreducible. Explica por qué los tres nombres describen la misma cantidad.",
      steps: [
        {
          move: "Escribe el porcentaje sobre cien. 85% = 85/100.",
          why:
            "Por ciento significa por cien. El denominador es 100 antes de cualquier simplificación.",
        },
        {
          move: "Divide por 100 para escribir el decimal. 85/100 = 0.85.",
          why:
            "Dividir por 100 mueve cada cifra dos columnas a la derecha. 85 unidades se convierten en 8 décimas y 5 centésimas.",
        },
        {
          move: "Simplifica dividiendo numerador y denominador por 5. 85/100 = 17/20.",
          why:
            "El valor sigue siendo el mismo. La cuenta y el tamaño de la parte se dividen por 5. 17/20 es la misma parte con piezas más grandes.",
        },
      ],
      answer: "85% = 0.85 = 17/20",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief:
        "Para encontrar el precio antes de un descuento de 20%, suma 20% del precio con descuento. Entonces £48 se convierte en £57.60.",
      whyItFails:
        "Veinte por ciento del precio con descuento viene de una cantidad menor. Sumarlo no puede restaurar el original. El descuento salió del original. £48 es ochenta por ciento de ese original. Sumar una quinta parte de £48 da un precio que, con descuento, daría £46.08, no £48. El porcentaje se aplicó al todo equivocado.",
      correction:
        "Decide qué cantidad es el todo. Después elige la operación. Para ir hacia adelante, multiplica por el multiplicador. Para volver, divide por el mismo multiplicador. £48 ÷ 0.8 = £60.",
      contrast: {
        wrong: "48 + 20% de 48 = £57.60",
        right: "48 ÷ 0.8 = £60, porque £48 es 80% del original",
      },
    },
    {
      id: "m2",
      belief: "Una subida de 20% seguida de una bajada de 20% devuelve el precio al punto de partida.",
      whyItFails:
        "Los dos porcentajes vienen de cantidades distintas. La subida es veinte por ciento del original. La bajada es veinte por ciento del precio aumentado. Ese precio es mayor, así que la bajada quita más de lo que añadió la subida. Como multiplicadores, 1.2 × 0.8 = 0.96. Eso deja noventa y seis por ciento del inicio. £40 se convierte en £48, después en £38.40.",
      correction:
        "Multiplica los multiplicadores. No sumes ni restes los porcentajes. Solo una pareja cuyo producto es 1 devuelve el inicio. 1.2 × 0.8 es 0.96.",
      contrast: {
        wrong: "40 → +20% → 48 → −20% → 40",
        right: "40 × 1.2 × 0.8 = 38.40, porque la bajada se quita de £48",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Calcula 30% de 80.",
      hint: "Treinta por ciento son tres partes de diez por ciento, y diez por ciento es una décima.",
      answer: "24, porque una décima de 80 es 8 y tres de esas hacen 24",
      feedback: {
        correct: "El porcentaje se construyó a partir de décimas, lo que no necesita calculadora y es fácil de comprobar.",
        incorrect:
          "Diez por ciento de 80 es 8, y treinta por ciento son tres de esas, así que la respuesta es veinticuatro.",
      },
    },
    {
      id: "p2",
      prompt: "Aumenta 250 en 12%.",
      hint: "Un aumento mantiene el todo y suma la parte, así que el multiplicador es mayor que uno.",
      answer: "280, porque 250 × 1.12 = 280",
      feedback: {
        correct: "El aumento se escribió como multiplicador por encima de uno, así que se mantuvo la cantidad original.",
        incorrect:
          "Doce por ciento de 250 es 30, y sumarlo a 250 da 280; el multiplicador 1.12 hace los dos pasos a la vez.",
      },
    },
    {
      id: "p3",
      prompt: "Después de un descuento de 25%, una chaqueta cuesta £36. Calcula el precio antes del descuento.",
      hint: "Decide qué parte del original es £36 antes de dividir.",
      answer: "£48, porque £36 es 75% del original y 36 ÷ 0.75 = 48",
      feedback: {
        correct: "El precio con descuento se trató como parte del original, así que la división deshizo la variación.",
        incorrect:
          "Un cuarto de descuento deja tres cuartos, así que £36 es setenta y cinco por ciento del original y 36 dividido por 0.75 es 48.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcula 18% de 50.",
      modelAnswer: "9",
      marking: [
        "Multiplica por 0.18 o construye la cantidad a partir de 10% y 8%, en vez de sumar el porcentaje a la cantidad.",
        "Da el resultado como 9.",
      ],
      check: { accepted: ["9"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un alumno dice que un producto de £40 aumentado en 20% y después reducido en 20% vuelve a £40. Explica qué ocurre de verdad y por qué los dos porcentajes no se cancelan.",
      modelAnswer:
        "La subida lleva el precio a £48, porque 40 × 1.2 = 48. La bajada es veinte por ciento de £48, no de £40, así que quita £9.60 y deja £38.40. Escritas como multiplicadores, las dos variaciones son 1.2 y 0.8, cuyo producto es 0.96: noventa y seis por ciento del precio inicial, no cien. Los porcentajes son iguales, pero se quitan de todos distintos, y por eso solo su producto dice el resultado.",
      marking: [
        "Da £38.40 con el valor intermedio £48.",
        "Dice que la bajada se quita del precio aumentado.",
        "Usa los multiplicadores 1.2 y 0.8 y el producto 0.96.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Escribe 85% como decimal y como fracción irreducible. Explica por qué las tres formas son el mismo valor.",
      modelAnswer:
        "85% = 85/100 = 0.85 = 17/20. La forma porcentual cuenta centésimas, el decimal registra las mismas centésimas en el valor posicional, y 17/20 es la misma parte con cuenta y tamaño de parte divididos por cinco. Ninguna de las tres cambia la cantidad.",
      marking: [
        "Da 0.85.",
        "Simplifica 85/100 a 17/20 dividiendo las dos partes por 5.",
        "Explica que las formas difieren en la notación, no en el valor.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Después de un descuento de 15%, una bicicleta cuesta £68. Calcula el precio antes del descuento.",
      modelAnswer: "£80",
      marking: [
        "Reconoce £68 como 85% del original, no 100% menos £68.",
        "Divide por 0.85: 68 ÷ 0.85 = 80.",
        "Comprueba que 80 × 0.85 = 68.",
      ],
      check: { accepted: ["80", "£80", "80 pounds"] },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "La Tienda A ofrece 15% de descuento y después otro 10% sobre el precio reducido. La Tienda B ofrece un solo descuento de 25%. Un alumno dice que las dos tiendas son iguales porque 15 + 10 = 25. Decide cuál es más barata y explica usando los multiplicadores.",
      whyItTransfers:
        "El alumno debe reconocer que los descuentos sucesivos se multiplican en vez de sumarse, y después comparar dos multiplicadores totales sobre un precio que nunca se nombra. Nada en la cuenta muestra si la lectura se hizo, que es exactamente lo que hace de esta una tarea de transferencia.",
      answer:
        "La Tienda B es más barata. La Tienda A multiplica por 0.85 y después por 0.9, dando 0.765, que es un descuento de 23.5%; la Tienda B multiplica por 0.75, un descuento de 25%. El segundo descuento de la Tienda A se quita del precio ya reducido, así que el diez por ciento quita menos que diez por ciento del original, y las dos reducciones no pueden sumarse.",
      marking: [
        "Multiplica los descuentos sucesivos, 0.85 × 0.9 = 0.765.",
        "Compara 0.765 con 0.75 y nombra la Tienda B como más barata.",
        "Explica que el segundo descuento se aplica a una cantidad menor, así que los porcentajes de variación no se suman.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "Escribe 45% como decimal y como fracción irreducible.",
      answer: "0.45 y nueve veinteavos, porque 45 centésimas se simplifican por cinco.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Calcula 12.5% de 80.",
      answer: "10, porque 12.5% es un octavo y un octavo de 80 es 10.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Aumenta 80 en 15% y explica el multiplicador que usaste.",
      answer:
        "92. Un aumento de 15% deja 115% del original, así que el multiplicador es 1.15; 80 por 1.15 es 92. Sumar 15% de 80, que es 12, da el mismo resultado.",
      when: "month-later",
    },
  ],
  summary: [
    "Un porcentaje es una parte. El tamaño de la parte está fijo en una centésima del todo. El denominador siempre es 100.",
    "Un porcentaje de una cantidad es una multiplicación por esa parte. Las partes de diez por ciento dan una comprobación sin calculadora.",
    "Una variación porcentual es un multiplicador. 1.2 para una subida de 20%. 0.8 para una reducción de 20%.",
    "Para deshacer una variación, divide por el multiplicador. Las variaciones sucesivas se multiplican. No se suman.",
  ],
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Todo porcentaje se lee como parte de un todo nombrado, para que la cantidad y el todo se oigan juntos, en vez de un número suelto con un signo después.",
    },
    {
      need: "dyslexia",
      alternative:
        "El multiplicador de cada variación se escribe en su propia línea antes del cálculo, para que el porcentaje y la multiplicación nunca queden apretados en una sola expresión.",
    },
    {
      need: "motor",
      alternative:
        "Las respuestas se escriben como un solo valor con las unidades ya dadas, así que no hace falta escribir ningún símbolo de moneda ni signo de porcentaje.",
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
      attribution: "Alcance citado a partir del contenido curricular publicado de Matemáticas para números.",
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
