import type { AuthoredLesson } from "../../../lesson-contract";

// Borrador en español — arcos, sectores y círculos.
// Todas las cifras, símbolos, identificadores y claves de respuesta se mantienen igual que en la lección en inglés.
export const SPANISH_LESSON: AuthoredLesson = {
  conceptId: "circle-area-arc",
  subject: "maths",
  curriculum: {
    reference:
      "Matemáticas de GCSE, geometría y medidas: arcos, sectores y círculos",
    level: "Educación Secundaria Obligatoria (etapa clave 4)",
    note:
      "El alcance cita el contenido publicado de Matemáticas de GCSE sobre círculos, arcos y sectores. Los ejemplos son originales.",
  },
  objectives: [
    {
      statement:
        "Calcular el área de un sector. Calcular la longitud de su arco. Hacer las dos cosas como una fracción del círculo completo.",
      evidence:
        "Para un sector de radio 6 cm y ángulo 60°, el alumno calcula el área como 6π cm² y la longitud del arco como 2π cm.",
    },
    {
      statement:
        "Calcular el perímetro de un sector. Sumar los dos radios al arco.",
      evidence:
        "El alumno calcula el perímetro del sector de 60° como 12 + 2π cm, no como 2π solo.",
    },
    {
      statement:
        "Explicar por qué la fracción θ/360 sirve para el área y para la circunferencia. Usarla para comprobar cada respuesta con el círculo completo.",
      evidence:
        "El alumno afirma que un sector es la misma fracción del área y del borde del círculo, y comprueba que cada respuesta del sector es menor que el círculo completo.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["area-perimeter"],
    check: [
      {
        id: "d1",
        question: "¿Cuál es el área de un círculo? Su radio es r.",
        answer:
          "πr². El radio se eleva al cuadrado, no se duplica. El radio es la línea que va del centro al borde.",
        targets: ["area-perimeter"],
      },
      {
        id: "d2",
        question: "¿Cuál es la circunferencia de un círculo de radio r?",
        answer:
          "2πr. También es πd. La circunferencia es la distancia de una vuelta completa. El diámetro es el doble del radio.",
        targets: ["area-perimeter"],
      },
    ],
  },
  introduction: {
    hook:
      "Una pizza se corta en seis porciones iguales. Cada porción es un sexto de la pizza, así que tiene un sexto del área y un sexto de la corteza. El ángulo central es 60°. ¿Cómo esa única fracción da a la vez el área de la porción y la longitud de su corteza?",
    why:
      "Las dos fórmulas del sector se parecen, así que los alumnos confunden cuál usa el radio al cuadrado. La idea de la fracción elimina esa duda. Un sector es una porción del mismo círculo, así que la misma fracción se aplica a su área y a su borde. La lección también separa la longitud del arco del perímetro.",
  },
  explanation: [
    {
      heading: "El ángulo central da la fracción",
      paragraphs: [
        "Una vuelta completa son 360 grados. Un sector es una porción cortada por dos radios. Su ángulo central te dice qué tamaño tiene la porción. Divide ese ángulo entre 360. El resultado es la fracción del círculo que ocupa el sector. Con 60° la fracción es un sexto. Con 90° es un cuarto. Con 180° es un medio. Una porción de 30° es un doceavo. Una porción de 120° es un tercio. La fracción compara dos ángulos, así que no tiene unidades. Sirve para cualquier parte del mismo círculo.",
        "El arco es la parte curva del borde. Su longitud es esa fracción de la circunferencia. La circunferencia de un círculo es 2πr, así que el arco es (θ/360) × 2πr. El área del sector es la misma fracción del área del círculo. El área de un círculo es πr², así que el área del sector es (θ/360) × πr². Las dos fórmulas se parecen. Solo cambia el total del que se toma la fracción. π vale aproximadamente 3.14 para cualquier círculo.",
      ],
      taught: {
        paragraphs: [
          "Una vuelta completa son 360 grados. Un sector es una porción cortada por dos radios, y su ángulo central te dice qué tamaño tiene la porción. Divide ese ángulo entre 360 y el resultado es la fracción del círculo que ocupa el sector: con 60° la fracción es un sexto, con 90° un cuarto, con 180° un medio. La fracción compara dos ángulos, así que no tiene unidades.",
          "El arco es la parte curva del borde, y su longitud es esa fracción de la circunferencia: arco = (θ/360) × 2πr. El área del sector es la misma fracción del área del círculo: área = (θ/360) × πr². Las dos fórmulas se parecen; solo cambia el total del que se toma la fracción. π vale aproximadamente 3.14 para cualquier círculo.",
        ],
        keyTerms: ["sector", "radios", "arco", "circunferencia"],
        question:
          "¿Qué fracción de un círculo completo es un sector con ángulo central de 120°?",
        choices: [
          {
            text: "1/3",
            correct: true,
            why: "La fracción es θ ÷ 360 = 120 ÷ 360 = 1/3.",
          },
          {
            text: "1/6",
            correct: false,
            why: "Esto es 60 ÷ 360. Para 120°, la fracción es 120 ÷ 360 = 1/3.",
          },
          {
            text: "1/2",
            correct: false,
            why: "Esto es 180 ÷ 360. Para 120°, la fracción es 1/3.",
          },
          {
            text: "1/4",
            correct: false,
            why: "Esto es 90 ÷ 360. Para 120°, la fracción es 1/3.",
          },
        ],
        why: "La fracción es θ ÷ 360 = 120 ÷ 360 = 1/3.",
        rule: "Un sector ocupa θ/360 del círculo completo, así que su área es θ/360 de πr² y su arco es θ/360 de 2πr.",
        formula: {
          notation:
            "fracción = θ/360\nlongitud del arco = (θ/360) × 2πr\nárea del sector = (θ/360) × πr²\nθ = 60°, r = 6: fracción 1/6, arco (1/6) × 12π = 2π, área (1/6) × 36π = 6π",
          meaning:
            "La fracción del ángulo multiplica la circunferencia completa para dar el arco, y multiplica el área completa para dar el área del sector.",
          example:
            "Para un sector de 90° y radio 8: fracción 1/4, arco 1/4 × 16π = 4π cm, área 1/4 × 64π = 16π cm².",
        },
        quickGo: {
          prompt:
            "Un círculo tiene radio 10 cm. ¿Cuál es el área de un sector de 90°?",
          choices: [
            {
              text: "25π cm²",
              correct: true,
              why: "Fracción 90/360 = 1/4, y 1/4 × π × 10² = 25π cm².",
            },
            {
              text: "100π cm²",
              correct: false,
              why: "Este es el área del círculo completo, πr². Un sector de 90° es un cuarto: 25π cm².",
            },
            {
              text: "50π cm²",
              correct: false,
              why: "Esto es medio círculo. Un sector de 90° es un cuarto, que da 25π cm².",
            },
            {
              text: "5π cm²",
              correct: false,
              why: "Aquí se usa r en lugar de r². El área es 1/4 × π × 100 = 25π cm².",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "El perímetro no es lo mismo que la longitud del arco",
      paragraphs: [
        "El borde de un sector tiene tres partes. Una parte es el arco. Las otras dos son los radios que salen del centro. Cada radio va del centro al extremo del arco. Así que el perímetro es el arco más 2r. Un sector de 60° con radio 6 cm tiene un arco de 2π cm. Su perímetro es 2π + 12 cm. Un alumno que escribe 2π cm solo ha medido la curva. Los lados rectos también forman parte de la distancia alrededor. Piensa en una porción de pizza. La corteza es el arco. Los dos bordes cortados son los radios.",
        "Un semicírculo es una buena comprobación de la regla. Su ángulo es 180°, así que su fracción es un medio. Su arco es la mitad de la circunferencia, que es πr. Su lado recto es el diámetro, que es 2r. Así que su perímetro es πr + 2r. Un círculo completo no tiene radios rectos en su borde. Por eso su perímetro es solo 2πr. La regla de la fracción se cumple en todos los casos. Lo que cambia es cómo se cierran los extremos.",
      ],
      taught: {
        paragraphs: [
          "El borde de un sector tiene tres partes: un arco y dos radios que van del centro a los extremos del arco. La longitud del arco es solo la parte curva; el perímetro es el arco más 2r. Un sector de 60° con radio 6 cm tiene un arco de (1/6) × 2π × 6 = 2π cm, así que su perímetro es 2π + 12 cm. Un alumno que escribe 2π cm solo ha medido la curva; los lados rectos también forman parte de la distancia alrededor.",
          "Un semicírculo es una buena comprobación. Su ángulo es 180°, así que su fracción es un medio; su arco es la mitad de la circunferencia, πr, y su lado recto es el diámetro, 2r, lo que da un perímetro de πr + 2r. Un círculo completo no tiene radios rectos en su borde, así que su perímetro es solo 2πr. La regla de la fracción se cumple en todos los casos; solo cambia lo que cierra los extremos.",
        ],
        keyTerms: ["perímetro", "longitud del arco", "semicírculo", "diámetro"],
        question:
          "Un sector tiene radio 5 cm y una longitud de arco de 4 cm. ¿Cuál es su perímetro?",
        choices: [
          {
            text: "14 cm",
            correct: true,
            why: "Perímetro = arco + 2r = 4 + 2 × 5 = 14 cm.",
          },
          {
            text: "4 cm",
            correct: false,
            why: "4 cm es solo el arco. El perímetro añade los dos radios: 4 + 5 + 5 = 14 cm.",
          },
          {
            text: "9 cm",
            correct: false,
            why: "Aquí se suma un solo radio al arco. Un sector tiene dos radios rectos, así que 4 + 2 × 5 = 14 cm.",
          },
          {
            text: "10 cm",
            correct: false,
            why: "Esto es solo 2r y deja fuera el arco. Perímetro = 4 + 10 = 14 cm.",
          },
        ],
        why: "Perímetro = arco + 2r = 4 + 2 × 5 = 14 cm.",
        rule: "El perímetro de un sector es su longitud de arco más los dos radios, no el arco solo.",
        formula: {
          notation:
            "perímetro del sector = arco + 2r\narco para θ = 60°, r = 6: (1/6) × 12π = 2π cm\nperímetro = 2π + 12 cm ≈ 18.28 cm\nsemicírculo: arco πr + diámetro 2r\ncírculo completo: solo 2πr",
          meaning:
            "Los dos radios rectos cierran la porción, así que forman parte de su perímetro. Un círculo completo no tiene esos lados rectos.",
          example:
            "Un sector de 90° y radio 10 tiene arco 1/4 × 20π = 5π cm y perímetro 5π + 20 cm, mientras que su área es 1/4 × 100π = 25π cm².",
        },
        quickGo: {
          prompt:
            "Un sector tiene radio 4 cm y ángulo central de 90°. ¿Cuál es su perímetro?",
          choices: [
            {
              text: "2π + 8 cm",
              correct: true,
              why: "Arco = 1/4 × 8π = 2π, y al añadir los dos radios se obtiene 2π + 8 cm.",
            },
            {
              text: "2π cm",
              correct: false,
              why: "Esto es solo el arco. El perímetro también incluye los dos radios rectos, que añaden 8 cm: 2π + 8 cm.",
            },
            {
              text: "8π + 8 cm",
              correct: false,
              why: "Aquí se usa la circunferencia completa, 8π. El arco de 90° es un cuarto, 2π, así que el perímetro es 2π + 8 cm.",
            },
            {
              text: "π + 8 cm",
              correct: false,
              why: "Aquí se divide el arco por la mitad: 1/4 × 8π = 2π, no π. Perímetro = 2π + 8 cm.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "Comprobar cada sector con el círculo completo",
      paragraphs: [
        "Cada respuesta de un sector debe ser menor que el círculo completo. Su área es menor que πr². Su arco es más corto que 2πr. Eso es cierto para cualquier ángulo menor que 360°. Un área mayor que πr² no puede estar bien. Un arco más largo que la circunferencia tampoco. Una respuesta igual al círculo completo significa que la fracción salió 1. Revisa el ángulo que pusiste. Un sexto de 36π es 6π. Está muy por debajo de 36π, así que pasa la comprobación. Una porción de 300° es grande, pero su área sigue estando por debajo de πr².",
        "Las unidades siguen a las operaciones. El área multiplica dos longitudes, así que usa unidades cuadradas. La longitud del arco y el perímetro son longitudes, así que usan la unidad del radio. Un radio de 6 cm da un área en cm². Da un arco y un perímetro en cm. Fíjate en las unidades al comprobar una respuesta. Un área de sector en cm significa que se usó 2πr por error. Si la pregunta pide cm², quiere el área, no el arco. Haz coincidir la unidad de la pregunta con la unidad de tu respuesta.",
      ],
      taught: {
        paragraphs: [
          "Cada respuesta de un sector debe ser menor que el círculo completo: su área es menor que πr² y su arco es más corto que 2πr. Un sexto de 36π es 6π, muy por debajo de 36π, así que pasa la comprobación; una porción de 300° es grande, pero su área sigue estando por debajo de πr². Una respuesta igual al círculo completo significa que la fracción salió 1, así que revisa el ángulo que pusiste.",
          "Las unidades siguen a las operaciones. El área multiplica dos longitudes, así que usa unidades cuadradas; la longitud del arco y el perímetro son longitudes, así que usan la unidad del radio. Un radio de 6 cm da un área en cm² y un arco y un perímetro en cm. Si la pregunta pide cm², quiere el área, no el arco. Haz coincidir la unidad de la pregunta con la unidad de tu respuesta.",
        ],
        keyTerms: ["unidades cuadradas", "fracción", "radio"],
        question:
          "Un alumno obtiene el área de un sector como 2π cm para un círculo de radio 6 cm. ¿Cuál es el error probable?",
        choices: [
          {
            text: "Usó 2πr, la circunferencia, en lugar de πr².",
            correct: true,
            why: "El área necesita cm², así que un resultado en cm muestra que se usó la fórmula de longitud 2πr en lugar de πr².",
          },
          {
            text: "Usó mal la fracción del ángulo.",
            correct: false,
            why: "Una fracción equivocada cambiaría el número, pero no la unidad. cm (y no cm²) muestra que se usó una fórmula de longitud, 2πr, en lugar de πr².",
          },
          {
            text: "Olvidó sumar los dos radios.",
            correct: false,
            why: "Sumar los dos radios es para el perímetro, no para el área. La unidad cm muestra el error: se usó la circunferencia 2πr en lugar de πr².",
          },
          {
            text: "Elevó el radio al cuadrado dos veces.",
            correct: false,
            why: "Elevar al cuadrado dos veces mantendría unidades cuadradas, no cm. La unidad cm muestra que se usó una fórmula de longitud, 2πr.",
          },
        ],
        why: "El área debe estar en cm² y usar πr²; un resultado en cm obtenido con 2πr es una longitud de arco.",
        rule: "Comprueba que el área de un sector es menor que πr², que su arco es menor que 2πr y que las unidades de la respuesta corresponden a área (unidades cuadradas) o a longitud.",
        formula: {
          notation:
            "comprobación: área del sector < πr², arco < 2πr\nr = 6, θ = 60°: arco 2π cm, área 6π cm²\nunidades de área: cm²\nunidades de arco y perímetro: cm\nárea del sector de 300° = (5/6)πr² < πr²",
          meaning:
            "Un sector siempre es parte de su círculo, así que tanto su área como su arco deben ser menores que los del círculo completo. Las unidades muestran si una respuesta es un área o una longitud.",
          example:
            "Para r = 6 y θ = 60°, el área completa es 36π cm² y el área del sector es 6π cm², un sexto de ella. El arco es 2π cm, un sexto de la circunferencia de 12π cm.",
        },
        quickGo: {
          prompt:
            "Un sector tiene radio 8 cm y ángulo de 45°. ¿Cuál es el área correcta del sector, con unidades?",
          choices: [
            {
              text: "8π cm²",
              correct: true,
              why: "(45/360) × π × 8² = 1/8 × 64π = 8π cm².",
            },
            {
              text: "2π cm²",
              correct: false,
              why: "2π es la longitud del arco, en cm, no el área. Área = 1/8 × 64π = 8π cm².",
            },
            {
              text: "8π cm",
              correct: false,
              why: "Aquí hay unidades de longitud, pero el área necesita unidades cuadradas. El número 8π sí es correcto para el área: 8π cm².",
            },
            {
              text: "64π cm²",
              correct: false,
              why: "Este es el área del círculo completo. Un sector de 45° es un octavo: 8π cm².",
            },
          ],
          why: "",
        },
      },
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "r es el radio en cm; θ es el ángulo del sector en grados; π es pi, razón del círculo, sin unidad. Las fórmulas dicen que el área es θ/360 de πr² (r al cuadrado) y el arco es 2πr.",
      notation:
        "Área del sector = (θ/360) × πr²\nLongitud del arco = (θ/360) × 2πr",
      caption:
        "Aquí θ = 60° y r = 6. La fracción es un sexto. El área es 6π cm². El arco es 2π cm. Cada uno es un sexto de la medida completa.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "r es el radio en cm; θ es el ángulo del sector en grados; π es pi, la razón del círculo, sin unidad. La fórmula dice que el perímetro suma el arco (θ/360 × 2πr) a los dos radios.",
      notation:
        "Perímetro del sector = longitud del arco + 2r = (θ/360) × 2πr + 2r",
      caption:
        "El sector de 60° con radio 6 tiene perímetro 2π + 12 cm. El 12 viene de los dos bordes rectos. No viene del arco.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "La fórmula dice que el ángulo de un sector es una fracción de una vuelta completa. Esa fracción relaciona el ángulo con la longitud y con el área.",
      notation: "60° / 360° = 1/6; 90° / 360° = 1/4; 180° / 360° = 1/2",
      caption:
        "La fracción no tiene unidades. Multiplica la longitud o el área del círculo completo sin cambiar su valor. Por eso una sola idea cubre las dos fórmulas.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Calcula el área de un sector de radio 6 cm y ángulo central de 60°. Da la respuesta en función de π.",
      steps: [
        {
          move: "Escribe la fracción: 60/360 = 1/6.",
          why: "El ángulo es un sexto de una vuelta completa. Así que el área es un sexto del área del círculo.",
        },
        {
          move: "Calcula el área del círculo completo: π × 6² = 36π cm².",
          why: "El radio se eleva al cuadrado, no se duplica. El área completa es lo que reduce la fracción.",
        },
        {
          move: "Multiplica: (1/6) × 36π = 6π cm².",
          why: "La respuesta es menor que 36π, como debe ser en un sector. La unidad es centímetros cuadrados, porque es un área.",
        },
      ],
      answer: "6π cm², aproximadamente 18.85 cm².",
    },
    {
      id: "w2",
      prompt:
        "Calcula el perímetro del mismo sector. El radio es 6 cm y el ángulo es 60°.",
      steps: [
        {
          move: "Halla la longitud del arco: (1/6) × 2π × 6 = 2π cm.",
          why: "El arco es la misma fracción de la circunferencia. La circunferencia es 12π, así que un sexto es 2π.",
        },
        {
          move: "Suma los dos radios: 2π + 6 + 6.",
          why: "El borde incluye los dos lados rectos que salen del centro. No es solo la parte curva.",
        },
        {
          move: "El perímetro es 12 + 2π cm. Eso es aproximadamente 18.28 cm.",
          why: "Los lados rectos dan 12 cm. El arco da aproximadamente 6.28 cm. El total es mayor que cualquiera de las dos partes.",
        },
      ],
      answer: "12 + 2π cm, aproximadamente 18.28 cm.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "El área de un sector es (θ/360) × 2πr.",
      whyItFails:
        "2πr es la circunferencia. Eso es una longitud. Una fracción de una longitud sigue siendo una longitud, no un área. El área necesita dos factores de longitud. Por eso la fórmula del área usa πr². Las dos fórmulas se parecen porque ambas usan la misma fracción. Sus totales son distintos.",
      correction:
        "Decide qué pide la pregunta. Pide o una distancia alrededor del borde o una superficie interior. Usa 2πr para el arco y πr² para el área. Después pon las unidades correctas.",
      contrast: {
        wrong: "Área del sector = (60/360) × 2π × 6 = 2π cm",
        right: "Área del sector = (60/360) × π × 6² = 6π cm²",
      },
    },
    {
      id: "m2",
      belief: "El perímetro de un sector es solo su longitud de arco.",
      whyItFails:
        "El arco es solo la parte curva del borde. El sector también tiene dos radios rectos. Van del centro a los extremos del arco. Dar solo el arco cuenta de menos la distancia alrededor de la figura.",
      correction:
        "Suma el arco a 2r. Un sector de 60° y radio 6 tiene perímetro 2π + 12 cm. No es 2π cm.",
      contrast: {
        wrong: "Perímetro = 2π cm",
        right: "Perímetro = 2π + 12 cm",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Un sector tiene radio 4 cm y ángulo de 90°. Calcula su área.",
      hint: "Un cuarto del área del círculo, πr².",
      answer: "Un cuarto de 16π es 4π cm².",
      feedback: {
        correct: "Usaste la fracción de un cuarto y la fórmula del área.",
        incorrect:
          "90° es un cuarto de 360°, y el área completa es 16π. El área del sector es 4π cm².",
      },
    },
    {
      id: "p2",
      prompt:
        "Un sector tiene radio 10 cm y ángulo de 36°. Calcula la longitud de su arco.",
      hint: "36° es un décimo de una vuelta completa; la circunferencia es 20π.",
      answer: "Un décimo de 20π es 2π cm.",
      feedback: {
        correct:
          "Aplicaste la fracción a la circunferencia y no al área.",
        incorrect:
          "La circunferencia es 2π × 10 = 20π. Un décimo de eso es 2π cm, una longitud.",
      },
    },
    {
      id: "p3",
      prompt:
        "Un sector tiene radio 5 cm y ángulo de 180°. ¿Cuál es su perímetro?",
      hint: "El borde de un semicírculo es el arco más el diámetro.",
      answer: "Arco = 5π cm; perímetro = 5π + 10 cm.",
      feedback: {
        correct: "Sumaste el diámetro, que son los dos radios unidos.",
        incorrect:
          "El arco es la mitad de la circunferencia, 5π. El lado recto es el diámetro, 10 cm, así que el perímetro es 5π + 10 cm.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Calcula el área de un sector de radio 6 cm. Su ángulo es 60°. Da la respuesta en función de π.",
      modelAnswer: "6π",
      marking: [
        "Usa la fracción 60/360 = 1/6.",
        "Multiplica por πr² = 36π para obtener 6π.",
      ],
      check: {
        accepted: ["6π", "6 pi", "6π cm²", "6 pi cm²"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Calcula la longitud del arco del mismo sector. Su radio es 6 cm y su ángulo es 60°. Da la respuesta en función de π.",
      modelAnswer: "2π",
      marking: [
        "Usa la misma fracción 1/6 sobre la circunferencia.",
        "Multiplica 1/6 por 12π para obtener 2π.",
      ],
      check: {
        accepted: ["2π", "2 pi", "2π cm", "2 pi cm"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explica por qué la fracción θ/360 sirve para el área y para la longitud del arco. Explica por qué el perímetro de un sector no es solo su longitud de arco.",
      modelAnswer:
        "Un sector es la parte del círculo que barre un ángulo θ. Así que es θ/360 del círculo completo. Esa fracción se aplica al área πr². También se aplica a la circunferencia 2πr. Las dos son propiedades del mismo total. El arco es solo la parte curva del borde. El perímetro también incluye los dos radios. Van del centro a los extremos del arco. Así que el perímetro es el arco más 2r.",
      marking: [
        "Explica el sector como la misma fracción del círculo completo en las dos medidas.",
        "Nombra πr² y 2πr como los dos totales que multiplica la fracción.",
        "Distingue el arco de los dos radios rectos en el perímetro.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Una pista de atletismo tiene dos tramos rectos de 80 m y dos extremos semicirculares de radio 30 m. Calcula la longitud total de una vuelta. Halla el área encerrada. Indica qué partes usan las fórmulas del círculo y cuáles no.",
      whyItTransfers:
        "La lección trata un solo sector. La pista combina partes rectas y curvas y pide tanto el borde como el área, así que el alumno debe descomponer la figura y evitar aplicar una fórmula de sector al rectángulo.",
      answer:
        "Los dos semicírculos forman un círculo completo de radio 30: circunferencia 60π m, área 900π m². Los dos tramos rectos añaden 160 m al borde. El rectángulo entre ellos mide 80 m por 60 m, con área 4800 m². Vuelta total = 160 + 60π m; área total = 4800 + 900π m².",
      marking: [
        "Combina los dos semicírculos en un solo círculo y usa la circunferencia y el área correctas.",
        "Suma los dos tramos rectos al borde.",
        "Separa el área rectangular del área circular.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "¿Qué fracción de un círculo es un sector de 90°?",
      answer: "Un cuarto, porque 90/360 = 1/4.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "¿Cuál es la fórmula de la longitud del arco de un sector?",
      answer: "(θ/360) × 2πr, la misma fracción de la circunferencia.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "¿Qué dos partes forman el perímetro de un sector?",
      answer: "El arco y los dos radios, así que perímetro = arco + 2r.",
      when: "month-later",
    },
  ],
  summary: [
    "¿Sabes usar θ/360 para hallar la fracción de un círculo que ocupa un sector?",
    "¿Sabes calcular la longitud del arco con θ/360 × 2πr y el área del sector con θ/360 × πr²?",
    "¿Sabes hallar el perímetro de un sector sumando su arco a los dos radios?",
    "¿Sabes comprobar una respuesta de sector con el círculo completo y usar las unidades correctas?",
  ],
  contract: "openmind.lesson/1.0",
  version: "1.0.0",
  declaredStatus: "draft",
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada expresión, tabla y trazo también se dice con palabras, así que un lector que no puede ver la disposición sigue oyendo qué representa cada parte.",
    },
    {
      need: "motor",
      alternative:
        "Las respuestas se escriben en campos normales o se eligen con botones estándar; no hace falta arrastrar, dibujar ni mover el puntero contrarreloj.",
    },
    {
      need: "dyslexia",
      alternative:
        "El desarrollo se divide en líneas cortas con etiquetas, y cada término nuevo se define donde aparece por primera vez en lugar de en un glosario aparte.",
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
        "La explicación, los ejemplos, la práctica, la evaluación, la tarea de transferencia y las preguntas de recuperación son originales de OpenMind.",
    },
    {
      sourceId: "curriculum-citation",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Alcance citado a partir del currículo publicado de Matemáticas de GCSE, geometría y medidas: arcos, sectores y círculos.",
      reproduction: "none",
    },
  ],
  authors: [
    {
      author: "Equipo curricular de OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-12",
      method: "ai-assisted-then-edited",
    },
  ],
  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "es",
      status: "machine",
      translator:
        "OpenMind machine draft; awaiting native Spanish teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};

export const SPANISH_TITLE = "Arcos, sectores y círculos";
