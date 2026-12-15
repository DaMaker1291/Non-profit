import type { AuthoredLesson } from "../../../lesson-contract";

// Spanish draft, Batch 45 — powers and indices.
// All numbers, symbols, IDs and answer keys are unchanged from the English lesson.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "indices-intro",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Matemáticas, número: potencias con exponentes enteros y fraccionarios, raíces y leyes de los exponentes para multiplicar y dividir potencias",
    level: "Educación Secundaria Obligatoria a Bachillerato",
    note:
      "Alcance citado a partir del contenido curricular publicado de Matemáticas para número. La lección deduce las leyes en lugar de pedir memorización y mantiene explícita la condición de misma base. No se reproduce texto de programa, libro de texto ni lección comercial alguna.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Explicar un índice como una cuenta de factores repetidos. Calcular una potencia sin tratar el índice como un multiplicador.",
      evidence:
        "El alumno dice que 3⁴ es 3 × 3 × 3 × 3 = 81 y no 12, explica por qué 2¹⁰ es 1024 y no 20, y lee 2x³ como 2 × x³ y no como (2x)³.",
    },
    {
      statement:
        "Usar las leyes de multiplicación, división y potencia de una potencia en expresiones con la misma base. Decir por qué es verdadera cada ley.",
      evidence:
        "El alumno simplifica 3a² × 4a³ a 12a⁵, 8x⁵ ÷ 2x² a 4x³ y (2x³)² × x⁴ a 4x¹⁰, deduce la aritmética de los índices escribiendo las copias y se niega a juntar 2³ × 3² en una sola potencia.",
    },
    {
      statement:
        "Explicar y calcular índices cero, negativos y fraccionarios. Deducirlos de la ley de la división y del inverso de la multiplicación.",
      evidence:
        "El alumno deduce a⁰ = 1 de aⁿ ÷ aⁿ, calcula 2⁻³ como 1/8 y calcula 27²⁄³ como 9 sacando primero la raíz cúbica y después elevando al cuadrado, y dice qué número es la raíz y cuál es la potencia.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["order-ops"],
    check: [
      {
        id: "d1",
        question: "Calcula 2 + 3 × 4.",
        answer:
          "14. La multiplicación va antes que la suma aquí. Así que 3 × 4 = 12, después 2 + 12 = 14. Leer de izquierda a derecha daría 20. Esa es la respuesta de la siguiente comprobación.",
        targets: ["order-ops"],
      },
      {
        id: "d2",
        question: "Calcula (2 + 3) × 4.",
        answer:
          "20. El paréntesis se resuelve primero. 2 + 3 = 5, después 5 × 4 = 20. Un paréntesis cambia qué operación actúa primero. En esta lección un paréntesis también cambia la base de una potencia.",
        targets: ["order-ops"],
      },
    ],
  },

  introduction: {
    hook:
      "Una hoja de papel tiene unos 0.1 mm de grosor. Dóblala por la mitad diez veces. La pila tendría 0.1 × 2¹⁰ = 102.4 mm de grosor. Eso es más o menos el ancho de tu mano. La pila tiene 1024 capas. No tiene 10 × 2 = 20 capas. El número pequeño elevado se llama índice. El índice cuenta cuántas copias multiplicas. Así que una duplicación repetida crece mucho más rápido que una suma repetida. La misma notación muestra por qué 2⁵ × 2³ = 2⁸. Pero 2⁵ + 2³ es 40. La ley de la multiplicación junta copias. La suma no.",
    why:
      "Un índice no es una operación nueva. Es una forma breve de escribir una multiplicación repetida. Por eso las leyes son sencillas. Toma a² × a³. Al escribirlo aparecen cinco copias de a, así que las cuentas se suman. Dividir a⁵ entre a² cancela dos de ellas. (a²)³ son tres grupos de dos copias. Las leyes valen solo cuando la base es la misma. Las copias de números distintos no se pueden contar juntas. Los índices cero, negativos y fraccionarios no son tres excepciones separadas. La potencia a⁰ viene de dividir una potencia entre ella misma. La potencia a⁻² viene de seguir la resta por debajo de cero. La potencia a¹⁄² viene de preguntar qué número multiplicado por sí mismo da a. La lección termina con una comprobación para cualquier afirmación dudosa. Pon un número pequeño. Calcula los dos lados.",
  },

  explanation: [
    {
      heading: "El índice cuenta copias. No multiplica.",
      paragraphs: [
        "El símbolo aⁿ significa n copias de a multiplicadas entre sí. Así que a⁵ = a × a × a × a × a. La a es la base. La base es el número que se multiplica. El 5 es el índice. Otro nombre para el índice es exponente. El índice cuenta copias. No es un multiplicador. 3⁴ = 3 × 3 × 3 × 3 = 81. No es 3 × 4 = 12. Del mismo modo 2¹⁰ = 1024, no 20. Calcular una potencia es obtener su valor. Por eso las potencias crecen tan rápido. Doblar el índice eleva el valor al cuadrado, porque a²ⁿ = (aⁿ)². Doblar un multiplicador solo dobla el resultado.",
        "La notación ya está en las unidades de área y volumen. Un cuadrado de lado 5 cm tiene área 5² = 25 cm². Son 5 × 5 cuadrados de 1 cm². Un cubo de lado 5 cm tiene volumen 5³ = 125 cm³. En álgebra la misma notación deja las expresiones cortas. El producto x · x · x es x³. La potencia pertenece solo al número sobre el que está escrita. Así que 2x³ significa 2 × x³. El 2 es el coeficiente. Un coeficiente es el número que multiplica la parte con letras. Un paréntesis cambia la base. (2x)³ = 8x³, mientras que 2x³ = 2 × x³.",
      ],
    },
    {
      heading: "Multiplicar suma las cuentas. Dividir las resta.",
      paragraphs: [
        "Empieza con a² × a³ = (a × a)(a × a × a) = a⁵. Los dos grupos de copias se escriben uno después del otro. Así que sus cuentas se suman. En general aᵐ × aⁿ = aᵐ⁺ⁿ. Esto vale solo cuando la base es la misma. Esa condición no es un adorno. 2³ × 2² = 2⁵. Pero 2³ × 3² no se puede escribir como una sola potencia. Las copias son de números distintos. Su valor es 8 × 9 = 72, no 6⁵.",
        "La división cancela copias. Ahora divide a⁵ entre a². Dos copias se cancelan y quedan tres. Así que aᵐ ÷ aⁿ = aᵐ⁻ⁿ, siempre que a no sea cero. Los coeficientes se tratan aparte de las potencias. Un coeficiente no es una potencia de la base. 3a² × 4a³ = (3 × 4)(a² × a³) = 12a⁵. También 8x⁵ ÷ 2x² = 4x³. Una potencia elevada a otra potencia multiplica los índices. (a²)³ significa tres copias de a². Son seis copias de a. Así que (aᵐ)ⁿ = aᵐⁿ. Esta es una ley distinta de la multiplicación. Confundir las dos es el error más común con índices.",
      ],
    },
    {
      heading: "Los índices cero y negativos siguen el patrón.",
      paragraphs: [
        "La regla es a⁰ = 1 para cualquier base distinta de cero. No es una definición inventada para llenar un hueco. Divide aⁿ entre aⁿ. Eso da aⁿ⁻ⁿ = a⁰. Por ejemplo 5³ ÷ 5³ = 125 ÷ 125 = 1. Así que 5⁰ = 1. La base no puede ser cero. 0ⁿ ÷ 0ⁿ dividiría entre cero. 0⁰ no está definido. Un valor no está definido cuando la regla no da ninguna respuesta. Cero elevado a un índice negativo no está definido por la misma razón.",
        "Un índice negativo significa un recíproco. Un recíproco es 1 dividido por el número. Un índice negativo no es un valor negativo. La ley de la resta sigue bajando de cero. 2² ÷ 2⁵ = 2⁻³. La misma división es 4 ÷ 32 = 1/8. Así que 2⁻³ = 1/8. En general a⁻ⁿ = 1/aⁿ, siempre que a no sea cero. El resultado es positivo siempre que a sea positivo. Las potencias decrecientes de 2 muestran el patrón sin álgebra. 32, 16, 8, 4, 2, 1, 1/2, 1/4. Cada término es la mitad del anterior. Un índice negativo mueve la potencia debajo de la barra de la fracción. No cambia el signo de la respuesta.",
      ],
    },
    {
      heading: "Un índice fraccionario es una raíz. Quedan dos trampas.",
      paragraphs: [
        "Un índice fraccionario significa una raíz. Una raíz es un número que multiplicado por sí mismo da la base. La raíz cuadrada de a, elevada al cuadrado, da a. La raíz cúbica de a, elevada al cubo, da a. La raíz cuarta de a da a cuando se usa cuatro veces. Si a¹⁄² × a¹⁄² = a¹, entonces a¹⁄² multiplicado por sí mismo da a. Así que a¹⁄² = √a, para a ≥ 0. El denominador de la fracción es la raíz. El numerador es la potencia. Así que aᵐ⁄ⁿ = (ⁿ√a)ᵐ. Entonces 16³⁄⁴ = (⁴√16)³ = 2³ = 8. La raíz cuarta de 16 es 2. Después 2 al cubo es 8. También 27²⁄³ = (³√27)² = 3² = 9. Un índice fraccionario no significa multiplicar por la fracción. 16³⁄⁴ es 8, no 12.",
        "Dos trampas sobreviven a todas las leyes anteriores. La primera es a qué pertenece la potencia. 2x³ significa 2 × x³. Pero (2x)³ significa (2x)(2x)(2x) = 8x³. Con x = 2, el primero es 16 y el segundo es 64. Un paréntesis que falta no es una diferencia pequeña. La segunda trampa es usar una ley en la operación equivocada. Multiplicar da a² × a³ = a⁵. Pero a² + a³ no es a⁵. Con a = 2, es 4 + 8 = 12, mientras que a⁵ es 32. Cuando una ley esté en duda, sustituye un número pequeño. Sustituir significa poner un número en lugar de la letra. Después calcula los dos lados. Una regla que falla en a = 2 no es una regla.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Cada ley se ve cuando escribes las copias. La ley de la multiplicación junta dos grupos de copias. La ley de la división cancela copias. La ley de la potencia de una potencia cuenta grupos de copias.",
      notation:
        "a² × a³ = (a·a)(a·a·a) = a⁵   ·   a⁵ ÷ a² = a³   ·   (a²)³ = a⁶   ·   3a² × 4a³ = 12a⁵",
      caption:
        "La primera línea tiene dos copias y después tres copias. Son cinco en total, así que los índices se suman. La segunda línea cancela dos de las cinco copias. Quedan tres, así que los índices se restan. La tercera línea son tres grupos de dos copias. Son seis en total, así que los índices se multiplican. El coeficiente 3 × 4 va aparte. Cuenta términos enteros, no copias de a.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "Una lista decreciente de potencias muestra los índices cero y negativos. Siguen el mismo patrón. No son definiciones nuevas.",
      notation:
        "2⁵ 32 · 2⁴ 16 · 2³ 8 · 2² 4 · 2¹ 2 · 2⁰ 1 · 2⁻¹ 1/2 · 2⁻² 1/4   ·   cada término es el anterior dividido por 2",
      caption:
        "Cada paso divide por 2. Pasar de 2¹ obliga a 2⁰ = 1. Después 2⁻¹ = 1/2 y 2⁻² = 1/4. Los valores siguen siendo positivos. Solo el índice se vuelve negativo. Un índice negativo registra una división, no un número negativo.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Un índice fraccionario se lee en dos partes. El denominador saca la raíz. Después el numerador eleva el resultado a una potencia.",
      notation:
        "16³⁄⁴ = (⁴√16)³ = 2³ = 8   ·   27²⁄³ = (³√27)² = 3² = 9   ·   aᵐ⁄ⁿ = (ⁿ√a)ᵐ",
      caption:
        "El orden es una elección, no una regla. Puedes sacar la raíz antes o después de la potencia. Sacar la raíz primero mantiene los números pequeños. La raíz cuarta de 16 es 2, después 2³ es 8. Elevar primero daría la raíz cuarta de 4096. Es el mismo 8, pero más difícil de ver.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Simplifica 3a² × 4a³. Comprueba el resultado con a = 2.",
      steps: [
        {
          move: "Multiplica los coeficientes: 3 × 4 = 12.",
          why:
            "El coeficiente cuenta copias enteras de a² y a³. No es una potencia de a, así que la ley de los índices no lo toca. Se multiplica por su cuenta.",
        },
        {
          move: "Suma los índices de la misma base: a² × a³ = a²⁺³ = a⁵.",
          why:
            "Escribe las copias. (a × a)(a × a × a) son cinco copias de a. El signo de multiplicación ya ha juntado los grupos. Así que las cuentas se suman y no se multiplican.",
        },
        {
          move: "Junta las dos partes: 3a² × 4a³ = 12a⁵.",
          why:
            "La expresión es un número por una potencia. El coeficiente y la potencia se multiplican, no se suman. Escribir 12a⁵ mantiene el coeficiente fuera de la potencia. Eso es lo que significaba la expresión original.",
        },
        {
          move: "Comprueba con a = 2. El original es 3 × 4 × 4 × 8 = 384. Y 12a⁵ es 12 × 32 = 384.",
          why:
            "Una sustitución calcula el original y la respuesta por separado. Un coeficiente equivocado o un índice equivocado darían dos números distintos. Una cuenta ordenada no puede esconderlo, porque tanto el 12 como el 5 deben sobrevivir.",
        },
      ],
      answer: "12a⁵",
    },
    {
      id: "w2",
      prompt: "Simplifica (2x³)² × x⁴. Comprueba el resultado con x = 2.",
      steps: [
        {
          move: "Eleva el coeficiente al cuadrado. Dobla el índice de dentro del paréntesis. (2x³)² = 2² × x⁶ = 4x⁶.",
          why:
            "El paréntesis hace de 2x³ la base. Así que la potencia se aplica a las dos partes: (2x³)(2x³). El coeficiente se eleva al cuadrado. El índice se multiplica, porque tres copias al cuadrado son seis copias.",
        },
        {
          move: "Multiplica por x⁴: 4x⁶ × x⁴ = 4x⁶⁺⁴ = 4x¹⁰.",
          why:
            "Las dos bases son ahora x. Así que la ley de la multiplicación suma las cuentas. Seis copias y cuatro copias hacen diez. El coeficiente 4 se queda como está. La potencia x⁴ no tiene coeficiente propio más allá de 1.",
        },
        {
          move: "Comprueba con x = 2. (2 × 8)² = 256, después 256 × 16 = 4096. Y 4 × 2¹⁰ = 4 × 1024 = 4096.",
          why:
            "La comprobación ejecuta las operaciones originales en su orden original. Eso incluye el paréntesis. Así detecta una potencia en la base equivocada. También detecta un índice sumado en lugar de multiplicado.",
        },
      ],
      answer: "4x¹⁰",
    },
    {
      id: "w3",
      prompt: "Calcula 27²⁄³ sin calculadora.",
      steps: [
        {
          move: "Lee el denominador como una raíz. 27¹⁄³ = ∛27 = 3, porque 3³ = 27.",
          why:
            "El denominador 3 pregunta qué número al cubo da 27. Esa es la raíz cúbica. Encontrarla primero mantiene los números pequeños.",
        },
        {
          move: "Lee el numerador como una potencia. Eleva la raíz a la potencia 2, así que 3² = 9.",
          why:
            "El numerador cuenta cuántas copias de la raíz multiplicas. Raíz primero, después cuadrado, da la misma respuesta. La aritmética es más fácil así.",
        },
        {
          move: "Comprueba volteando el índice. 9³⁄² = (√9)³ = 3³ = 27. Eso devuelve la base, así que 27²⁄³ = 9 es coherente.",
          why:
            "Los índices 2/3 y 3/2 multiplican a 1. Así que uno deshace el otro y la base debe volver. Una raíz equivocada o una potencia equivocada no volverían a 27.",
        },
        {
          move: "Di el resultado: 27²⁄³ = 9. El denominador 3 dio la raíz 3. El numerador 2 dio el cuadrado 9.",
          why:
            "Decir qué parte del índice dio cada número hace reutilizable el método. El 9 no es una coincidencia del 27. Es la raíz cúbica elevada al cuadrado.",
        },
      ],
      answer: "9",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "a² × a³ = a⁶, porque se multiplican los índices cuando se multiplican potencias.",
      whyItFails:
        "El signo de multiplicación ya ha juntado los dos grupos de copias. Así que las cuentas se suman. (a × a)(a × a × a) son cinco copias, no seis. Multiplicar los índices es la ley para una potencia de una potencia. (a²)³ = a⁶ es otra expresión. Prueba a = 2. Entonces a² × a³ es 4 × 8 = 32. Eso es 2⁵, no 2⁶ = 64.",
      correction:
        "Suma los índices cuando multiplicas potencias de la misma base. Réstalos cuando divides. Multiplícalos solo para una potencia de una potencia. Si las tres leyes se mezclan, comprueba con una base pequeña.",
      contrast: {
        wrong: "a² × a³ = a⁶, así que 2² × 2³ = 64",
        right: "a² × a³ = a⁵, así que 2² × 2³ = 32",
      },
    },
    {
      id: "m2",
      belief:
        "a⁻² es un número negativo, porque el índice es negativo.",
      whyItFails:
        "El signo del índice registra una división. No fija el signo del valor. Sigue las potencias decrecientes de 2. 2⁰ = 1, 2⁻¹ = 1/2 y 2⁻² = 1/4. Todas son positivas. Un índice negativo mueve la potencia debajo de la barra de la fracción. Así que a⁻² = 1/a². Para una base positiva, eso es positivo.",
      correction:
        "Reescribe un índice negativo como recíproco antes de calcular. La regla es a⁻ⁿ = 1/aⁿ. Después toma el signo de la base, no del índice. Una base negativa elevada a una potencia par es positiva. Esa es una regla separada sobre la base.",
      contrast: {
        wrong: "2⁻² = −4, porque el índice es negativo",
        right: "2⁻² = 1/2² = 1/4, que es positivo",
      },
    },
    {
      id: "m3",
      belief:
        "2a³ = (2a)³, porque la potencia se aplica al término entero.",
      whyItFails:
        "Una potencia pertenece solo al número sobre el que está escrita. En 2a³ la base es a. El coeficiente 2 queda fuera de la potencia. En (2a)³ el paréntesis hace de 2a la base. Así que el 2 también se eleva al cubo. Con a = 2, 2a³ es 2 × 8 = 16. Y (2a)³ es 4³ = 64.",
      correction:
        "Escribe el paréntesis siempre que el coeficiente esté dentro de la potencia. Lee 2a³ como 2 × a³. Lee (2a)³ como 2³ × a³ = 8a³. Poner un valor muestra la diferencia al instante.",
      contrast: {
        wrong: "2a³ = (2a)³ = 8a³",
        right: "2a³ = 2 × a³, mientras que (2a)³ = 8a³",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Escribe 5⁴ × 5³ como una sola potencia.",
      hint:
        "La base es la misma en los dos factores. Cuenta las copias de 5: cuatro en la primera potencia y tres en la segunda.",
      answer:
        "5⁷. Las copias son 5 × 5 × 5 × 5 y 5 × 5 × 5, siete en total, así que los índices se suman: 4 + 3 = 7. El valor es 78,125, que es 5⁷.",
      feedback: {
        correct:
          "Sumaste las cuentas porque las bases coincidían, que es exactamente lo que dice la ley de la multiplicación.",
        incorrect:
          "Suma los índices en lugar de multiplicarlos: 5⁴ × 5³ = 5⁴⁺³ = 5⁷. Cuatro copias y tres copias hacen siete copias, mientras que 5¹² serían cuatro grupos de tres copias, una expresión distinta.",
      },
    },
    {
      id: "p2",
      prompt: "Simplifica 8x⁵ ÷ 2x².",
      hint:
        "Divide los coeficientes aparte de las potencias de x y después resta los índices, porque la operación es una división.",
      answer:
        "4x³. Los coeficientes dan 8 ÷ 2 = 4, y las potencias dan x⁵⁻² = x³. Comprueba con x = 2: 8 × 32 = 256 y 2 × 4 = 8, así que el cociente es 32, que es 4 × 8 = 4x³.",
      feedback: {
        correct:
          "Separaste el coeficiente de la potencia y restaste los índices, y después comprobaste el resultado numéricamente.",
        incorrect:
          "Divide los coeficientes y resta los índices: 8 ÷ 2 = 4 y 5 − 2 = 3, así que la respuesta es 4x³. Multiplicar los índices trataría la división como una potencia de una potencia, que no lo es.",
      },
    },
    {
      id: "p3",
      prompt: "Calcula 2⁻³ y 16¹⁄².",
      hint:
        "Un índice negativo significa recíproco, así que escribe 2⁻³ como 1/2³ antes de calcular. Un índice de un medio significa raíz cuadrada.",
      answer:
        "2⁻³ = 1/2³ = 1/8, que es 0.125. 16¹⁄² = √16 = 4, porque 4 × 4 = 16. Ninguna respuesta es negativa: el índice negativo registró una división y el índice fraccionario registró una raíz.",
      feedback: {
        correct:
          "Reescribiste el índice negativo como recíproco y el índice fraccionario como raíz antes de hacer ninguna cuenta.",
        incorrect:
          "Reescribe primero: 2⁻³ = 1/2³ = 1/8, no −8, y 16¹⁄² = √16 = 4. El signo del índice y el tamaño del índice hacen trabajos distintos.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explica por qué a⁰ = 1, para a ≠ 0. Explica por qué a⁻² = 1/a². Usa la ley de la división y un ejemplo numérico en cada caso.",
      modelAnswer:
        "Empieza con la ley de la división, aᵐ ÷ aⁿ = aᵐ⁻ⁿ. Vale para a ≠ 0, porque dividir entre cero no está definido. Si m y n son iguales, la ley da aⁿ ÷ aⁿ = aⁿ⁻ⁿ = a⁰. Escribe esa división. Es un número dividido entre sí mismo, que es 1. Así que a⁰ debe ser 1. Por ejemplo 5³ ÷ 5³ = 125 ÷ 125 = 1. La ley da 5³⁻³ = 5⁰. Así que 5⁰ = 1. Ahora divide una potencia menor entre una mayor. a² ÷ a⁴ = a²⁻⁴ = a⁻². Escrito entero, la división cancela dos copias y deja 1/a². Así que a⁻² = 1/a². Por ejemplo 3² ÷ 3⁴ = 9 ÷ 81 = 1/9. La ley da 3⁻², así que 3⁻² = 1/9. Un índice negativo viene de restar un índice mayor de uno menor. Registra un recíproco. No es un valor negativo.",
      marking: [
        "Enuncia la ley de la división y la condición a ≠ 0.",
        "Deduce a⁰ de aⁿ ÷ aⁿ y da un ejemplo numérico como 5³ ÷ 5³ = 1.",
        "Deduce a⁻² de una potencia menor dividida entre una mayor, o continuando el patrón por debajo de cero.",
        "Da un ejemplo numérico como 3⁻² = 1/9 y dice que el valor es positivo, no negativo.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Simplifica 4x² × 3x⁵.",
      modelAnswer: "12x⁷",
      marking: [
        "Multiplica los coeficientes: 4 × 3 = 12.",
        "Suma los índices de la misma base: 2 + 5 = 7, y da 12x⁷.",
      ],
      check: { accepted: ["12x^7", "12x⁷", "12 x^7", "12x7"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Calcula 27²⁄³.",
      modelAnswer: "9",
      marking: [
        "Saca primero la raíz cúbica: 27¹⁄³ = 3.",
        "Eleva la raíz al cuadrado: 3² = 9.",
      ],
      check: { accepted: ["9"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un rumor empieza con una persona. En cada hora, cada persona que lo oyó en la hora anterior se lo cuenta a tres personas nuevas. Escribe el número de personas que lo oyen en la hora n como una potencia. ¿Cuántas lo oyen en la hora 4, y cuántas personas en total lo han oído hasta entonces, incluida la primera? ¿Después de cuántas horas el número que lo oye en una hora supera 100 por primera vez? Explica por qué la respuesta no es 3n. Explica por qué el total no es 3⁵.",
      whyItTransfers:
        "La lección calcula potencias sueltas y simplifica expresiones algebraicas. Aquí el alumno debe modelar un proceso con una potencia, calcular una hora y un total acumulado, encontrar la primera hora que cruza un umbral y explicar dos errores distintos: tratar el crecimiento como lineal y tratar el total acumulado como la potencia siguiente. Las leyes de los índices son familiares; construir la expresión y separar la cuenta por hora del total acumulado son nuevos.",
      answer:
        "La hora 0 tiene 1 = 3⁰ persona, la hora 1 tiene 3 = 3¹, la hora 2 tiene 9 = 3², así que la hora n tiene 3ⁿ oyentes nuevos. La hora 4 tiene 3⁴ = 81. El total hasta la hora 4 es 1 + 3 + 9 + 27 + 81 = 121, que es (3⁵ − 1)/2. La hora 4 da 81, por debajo de 100, y la hora 5 da 3⁵ = 243, por encima de 100, así que el número por hora supera 100 en la hora 5. La respuesta no es 3n: en la hora 4 eso sería 12, porque suma tres cada hora en lugar de multiplicar por tres los oyentes de la hora anterior. El total no es 3⁵ = 243: ese es el número que lo oye solo en la hora 5, mientras que el total cuenta todas las horas incluida la primera, así que es 121.",
      marking: [
        "Escribe el número por hora como 3ⁿ, identificando 3 como multiplicador y n como número de horas.",
        "Calcula 3⁴ = 81 para la hora 4.",
        "Suma las horas hasta 121, o usa (3⁵ − 1)/2, y distingue el total acumulado de la cuenta por hora.",
        "Encuentra la hora 5 como la primera por encima de 100 (243) y explica por qué 3n y 3⁵ son respuestas incorrectas a preguntas distintas.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Escribe a⁵ ÷ a² como una sola potencia y di qué operación sufren los índices.",
      answer:
        "a³, porque cinco copias de a divididas entre dos copias cancelan dos y dejan tres. Los índices se restan: 5 − 2 = 3.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "¿Cuánto es 7⁰, y por qué no es 0?",
      answer:
        "7⁰ = 1. Dividir 7ⁿ entre 7ⁿ da 7ⁿ⁻ⁿ = 7⁰, y un número distinto de cero dividido entre sí mismo es 1. El valor no es 0 porque el índice cuenta copias; cero copias de un factor dejan la identidad multiplicativa, 1, y no nada.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Calcula 25¹⁄² y 8¹⁄³.",
      answer:
        "25¹⁄² = √25 = 5, porque 5² = 25. 8¹⁄³ = ∛8 = 2, porque 2³ = 8. El denominador del índice fraccionario es la raíz.",
      when: "month-later",
    },
  ],

  summary: [
    "aⁿ significa n copias de a multiplicadas entre sí. El índice cuenta copias. No es un multiplicador, así que 3⁴ = 81, no 12.",
    "Multiplicar potencias de la misma base suma los índices. Dividir los resta. Una potencia de una potencia los multiplica. Bases distintas no se pueden juntar.",
    "a⁰ = 1 para a ≠ 0, porque aⁿ ÷ aⁿ = 1. Y a⁻ⁿ = 1/aⁿ. Así que un índice negativo significa un recíproco. No significa un valor negativo.",
    "aᵐ⁄ⁿ = (ⁿ√a)ᵐ. El denominador es la raíz. El numerador es la potencia. Así que 27²⁄³ = 9.",
    "Una potencia pertenece solo a su base. 2x³ = 2 × x³, mientras que (2x)³ = 8x³. Si una ley está en duda, pon un número pequeño. Después calcula los dos lados.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada potencia se escribe también con palabras en la frase que la rodea (a elevado a 5, la raíz cúbica de 27), y cada desarrollo se da como una lista de factores, así que ninguna respuesta depende de leer la posición de un superíndice.",
    },
    {
      need: "low-vision",
      alternative:
        "Las potencias y raíces se componen en el texto de lectura al tamaño elegido por el alumno, y las tres leyes se repiten como una lista sencilla y no solo dentro de un diagrama o una etiqueta pequeña.",
    },
    {
      need: "dyslexia",
      alternative:
        "Cada ley se enuncia en su propia línea con la condición de misma base al lado, y la comprobación numérica es una rutina de dos pasos: sustituir un valor pequeño, calcular los dos lados, comparar.",
    },
    {
      need: "motor",
      alternative:
        "Todas las respuestas de práctica y evaluación se escriben. No hace falta arrastrar, dibujar ni seleccionar un superíndice para demostrar el método.",
    },
    {
      need: "no-audio",
      alternative:
        "La enseñanza de la lección está entera en texto. El vídeo opcional del plan no es necesario para ningún objetivo, y su estado de subtítulos se marca como desconocido en lugar de describirse como subtitulado.",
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
        "Todas las explicaciones, ejemplos, prácticas, evaluaciones y la transferencia sobre la difusión de un rumor son originales de OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Alcance citado a partir del contenido curricular publicado de Matemáticas para número: índices enteros y fraccionarios.",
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
