import type { AuthoredLesson } from "../../../lesson-contract";

// Draft Spanish translation of the English fractions lesson.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "fractions",
  version: "1.1.1",
  subject: "maths",
  curriculum: {
    reference: "Matemáticas, número: fracciones",
    level: "De 1.º a 4.º de ESO",
    note: "Objetivo redactado a partir del contenido oficial de la asignatura. No se reproduce texto de la especificación.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Decidir cuál de dos fracciones es mayor. Decir por qué, usando el tamaño de las piezas.",
      evidence:
        "Ante tres octavos y dos quintos, el alumno escribe que tres octavos es menor porque quince cuarentavos es menos que dieciséis cuarentavos —o compara cada fracción con un medio—, en lugar de decir que ocho es mayor que cuatro.",
    },
    {
      statement: "Escribir una fracción equivalente. Decir por qué su valor sigue siendo el mismo.",
      evidence:
        "El alumno produce quince veinteavos para tres cuartos y dice que multiplicar arriba y abajo por el mismo número cambia el nombre de las piezas sin cambiar la cantidad.",
    },
    {
      statement: "Colocar una fracción en una recta numérica de cero a uno. Leer su lugar como su tamaño.",
      evidence:
        "El alumno coloca cinco octavos a la derecha de un medio y a la izquierda de uno, y dice por qué está más cerca de un medio que de uno.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["division", "multiplication"],
    check: [
      {
        id: "d1",
        question:
          "Una tableta de chocolate se corta en cuatro trozos iguales y te comes uno. Una segunda tableta idéntica se corta en ocho trozos iguales y te comes uno de ellos. ¿Qué trozo era más grande, y por qué?",
        answer:
          "El cuarto. Cortar la misma tableta en más trozos hace cada trozo menor, así que un octavo mide la mitad que un cuarto.",
        targets: ["division"],
      },
      {
        id: "d2",
        question: "¿Qué significa doce dividido por tres, en palabras?",
        answer:
          "O cuántos grupos de tres caben en doce, o cuánto mide cada parte cuando doce se reparte en tres partes iguales. Las dos respuestas son cuatro.",
        targets: ["division"],
      },
      {
        id: "d3",
        question: "¿Cuánto es 3 multiplicado por 4, y cuánto es 2 multiplicado por 4?",
        answer:
          "12 y 8. Multiplicar el numerador y el denominador por el mismo número hace una fracción equivalente. Si estos hechos no están seguros, constrúyelos con grupos iguales antes de continuar.",
        targets: ["multiplication"],
      },
    ],
  },

  introduction: {
    hook:
      "Dos amigos piden pizzas del mismo tamaño. Uno corta la suya en cuatro trozos y come uno. El otro corta la suya en ocho trozos y come uno. Los dos dicen que comieron un trozo. Uno de ellos comió el doble de pizza.",
    why:
      "Las dos cosas pueden ser ciertas a la vez. Una fracción son dos números con dos trabajos distintos. El número de abajo es el tamaño de cada trozo. Dice en cuántos trozos se cortó el entero. El número de arriba cuenta los trozos que tienes. La mayoría de los errores con fracciones vienen de cambiar esos dos trabajos. Esta lección también usa la multiplicación para hacer fracciones iguales. Si la multiplicación no está segura, constrúyela con grupos iguales primero.",
  },

  explanation: [
    {
      heading: "Una fracción cuenta piezas de un mismo tamaño",
      paragraphs: [
        "Escribe una fracción como dos números enteros apilados con una línea entre ellos. En cinco octavos, el número de abajo se llama denominador. Registra en cuántas piezas iguales se cortó el entero. El número de arriba se llama numerador. Cuenta cuántas de esas piezas tomas. Cada pieza es un octavo aquí, así que cinco de ellas forman cinco octavos. La línea significa «de cada», no resta. Lee la fracción como cinco piezas, cada una de un octavo.",
        "Una fracción unitaria tiene numerador uno. Un quinto es una fracción unitaria, y un octavo es otra. Un denominador mayor significa una pieza menor. Corta un pastel en cinco partes iguales y cada parte es un quinto. Corta el mismo pastel en ocho partes y cada trozo es menor. Todas las partes deben encogerse cuando el entero se reparte de más maneras. El pastel no creció. Así que un octavo es menos que un quinto, aunque ocho sea más que cinco. El número de abajo te dice el tamaño de una pieza. Nunca te dice cuántas piezas tienes.",
      ],
    },
    {
      heading: "Una cantidad, muchos nombres",
      paragraphs: [
        "Multiplicar el numerador y el denominador por el mismo número hace una fracción equivalente. Toma un medio y multiplica los dos números por tres. Obtienes tres sextos. Las piezas son ahora menores y hay más. La cantidad total queda exactamente igual. Por eso cabe un signo igual entre las dos fracciones. Cambiaste el nombre, no el valor. Dos tercios se convierte en cuatro sextos, después en seis novenos, después en ocho doceavos. Cada paso mantiene el valor. La regla supone que multiplicas los dos números por el mismo valor distinto de cero.",
        "Para comparar dos fracciones, dales el mismo denominador. Tres cuartos y dos tercios no se pueden comparar solo por sus números de arriba. Reescribe tres cuartos como nueve doceavos. Reescribe dos tercios como ocho doceavos. Ahora las piezas coinciden en tamaño, así que las cuentas deciden. Nueve es más que ocho, así que tres cuartos es mayor. La misma idea simplifica una fracción. Busca un factor común de los dos números. Doce sobre dieciocho divide arriba y abajo por seis y da dos tercios. Para cuando no quede ningún factor mayor que uno. Simplificar supone que el factor que quitas no es cero.",
      ],
    },
    {
      heading: "Una fracción es un número en una recta",
      paragraphs: [
        "Toda fracción es un solo punto en la recta numérica. Tres cuartos está entre cero y uno. Está más cerca de uno que de cero. Cuando ves la fracción como un punto, comparar y sumar se vuelven más fáciles. Comparas posiciones, no malabares de reglas. Una fracción impropia como siete cuartos también es un punto. Siete cuartos es más que uno. Escríbelo como un entero y tres cuartos, que llamamos uno y tres cuartos. Siete cuartos dividido por cuatro da uno con tres de resto. Un número mixto (en México, fracción mixta) simplemente muestra los enteros junto a la parte que sobra.",
        "La recta numérica da una prueba rápida contra un medio. Duplica el numerador y compáralo con el denominador. Si el doble es menor, la fracción está por debajo de un medio. Tres octavos da seis, que es menos que ocho. Así que tres octavos está por debajo de un medio. Dos quintos da cuatro, que es menos que cinco. Así que dos quintos también está por debajo de un medio. Para elegir entre ellas, reescribe las dos con un denominador común. Esta prueba supone que el denominador es positivo.",
      ],
    },
    {
      heading: "Decimales y porcentajes nombran el mismo número",
      paragraphs: [
        "Tres cuartos se puede escribir como cero coma setenta y cinco. La misma cantidad es también setenta y cinco por ciento. Cambiar la forma nunca cambia el tamaño del número. Una fracción, un decimal y un porcentaje son tres maneras de escribir un valor. Ver tres cuartos con claridad hace más simples los dos temas siguientes. Sin esa imagen, los porcentajes pueden parecer un conjunto de trucos. La laguna estaría en realidad en la idea de fracción. Lleva la misma imagen mental a las tres formas.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "La misma cantidad, escrita de tres maneras. Cada línea es un número. Ninguna es una suma.",
      notation: "3/4 = 0.75 = 75%",
      caption:
        "Tres cuartos, cero coma setenta y cinco y setenta y cinco por ciento. Los tres están en un mismo punto de la recta. Los signos igual son verdaderos. Solo cambia el nombre.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Dos barras del mismo tamaño. La barra de arriba tiene cuatro partes y tres están sombreadas. La barra de abajo tiene ocho partes y seis están sombreadas. Las dos barras muestran la misma cantidad sombreada. Eso significa que tres cuartos es igual a seis octavos.",
      notation: "3/4 = 6/8",
      caption:
        "Corta cada cuarto por la mitad. Obtienes el doble de piezas. Cada pieza mide la mitad. La cantidad sombreada no se mueve. Por eso multiplicar las dos partes conserva el valor.",
      figure: {
        spec: {
          kind: "bar",
          rows: [
            {
              parts: [
                { label: "1/4", units: 1, shade: true },
                { label: "1/4", units: 1, shade: true },
                { label: "1/4", units: 1, shade: true },
                { label: "1/4", units: 1 },
              ],
              totalLabel: "4 partes · 3 sombreadas = 3/4",
            },
            {
              parts: [
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1, shade: true },
                { label: "", units: 1 },
                { label: "", units: 1 },
              ],
              totalLabel: "8 partes · 6 sombreadas = 6/8",
            },
          ],
        },
        caption:
          "La barra de arriba tiene tres de sus cuatro cuartos sombreados. Cortar cada cuarto por la mitad da la barra de abajo: seis de ocho piezas iguales sombreadas, la misma cantidad en el doble de piezas.",
      },
    },
    {
      id: "r3",
      kind: "maths.number-line",
      body:
        "Una línea de cero a uno. Marca medios, después cuartos, después octavos. Tres cuartos está a tres cuartos del recorrido. Cinco octavos está justo pasada la mitad.",
      caption:
        "La posición es el tamaño. Cinco octavos está pasada la mitad. Cinco es más que la mitad de ocho. Puedes verlo sin un denominador común.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 1,
          ticks: [
            { value: 0, label: "0" },
            { value: 0.125, label: "1/8" },
            { value: 0.25, label: "1/4" },
            { value: 0.375, label: "3/8" },
            { value: 0.5, label: "1/2" },
            { value: 0.625, label: "5/8" },
            { value: 0.75, label: "3/4" },
            { value: 0.875, label: "7/8" },
            { value: 1, label: "1" },
          ],
          marks: [
            { value: 0.75, label: "3/4 = 6/8", tone: "accent" },
          ],
        },
        caption:
          "Tres cuartos y seis octavos aterrizan en el mismo punto, porque cortar cada cuarto por la mitad duplica la cuenta sin cambiar la cantidad. Cinco octavos está a la izquierda de ese punto y a la derecha de un medio.",
      },
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "¿Cuál es mayor, tres octavos o dos quintos? Muestra cómo lo decides.",
      steps: [
        {
          move:
            "Mira primero el tamaño de las piezas. Una fracción cuenta octavos. La otra cuenta quintos. Todavía no puedes comparar los números de arriba.",
          why:
            "Tres y dos solo se pueden comparar cuando las dos cuentas usan piezas del mismo tamaño. Aquí no es así.",
        },
        {
          move:
            "Reescribe las dos fracciones con cuarenta abajo. Tres octavos se convierte en quince cuarentavos. Dos quintos se convierte en dieciséis cuarentavos.",
          why:
            "Cuarenta es el número más pequeño en el que ocho y cinco se dividen exactamente. Multiplicar arriba y abajo por el mismo número conserva el valor.",
        },
        {
          move:
            "Compara las cuentas de cuarentavos. Quince es menos que dieciséis. Así que tres octavos es la fracción menor.",
          why:
            "Cuando las piezas son del mismo tamaño, el número de arriba es una cuenta sencilla. Quince de un tamaño es menos que dieciséis del mismo tamaño.",
        },
      ],
      answer: "tres octavos es menor que dos quintos (15/40 frente a 16/40, así que 3/8 < 2/5)",
    },
    {
      id: "w2",
      prompt:
        "Una receta usa tres cuartos de bolsa de harina. Otra usa cinco sextos. ¿Cuál usa más, y cuánto más?",
      steps: [
        {
          move: "Encuentra un denominador común para cuartos y sextos. Doce funciona.",
          why:
            "Las piezas son ahora de tamaños distintos. No puedes compararlas ni restarlas hasta que coincidan. Doce es el número más pequeño en el que cuatro y seis se dividen exactamente.",
        },
        {
          move: "Convierte las dos. Tres cuartos es nueve doceavos. Cinco sextos es diez doceavos.",
          why:
            "Cada paso multiplica arriba y abajo por el mismo número. La cantidad de harina no cambia. Solo cambia la cuenta.",
        },
        {
          move: "Compara diez doceavos con nueve doceavos. Diez menos nueve es un doceavo.",
          why:
            "Piezas iguales significan que puedes restar las cuentas directamente. La respuesta es un doceavo de bolsa. No es un doceavo de receta.",
        },
      ],
      answer: "cinco sextos es mayor, por 1/12 de bolsa",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Un octavo es mayor que un cuarto, porque ocho es mayor que cuatro.",
      whyItFails:
        "El número de abajo cuenta las piezas. Un número de abajo mayor significa que cada pieza es menor. Corta una barra en ocho, no en cuatro. Cada pieza mide la mitad que antes. Los números de abajo describen el corte. No describen la cantidad.",
      correction:
        "Lee el de abajo como un tamaño y el de arriba como una cuenta. Una barra cortada en ocho tiene piezas menores que la misma barra cortada en cuatro. Más piezas comparten el mismo entero.",
      contrast: {
        wrong: "1/8 > 1/4 porque 8 > 4",
        right: "1/8 < 1/4 porque los octavos miden la mitad que los cuartos",
      },
    },
    {
      id: "m2",
      belief:
        "Dos fracciones con números de abajo distintos se pueden comparar mirando sus números de arriba.",
      whyItFails:
        "El número de arriba cuenta piezas. Una pieza grande y una pequeña no son lo mismo. Dos trozos grandes y tres trozos pequeños no se pueden contar unos contra otros. Haz primero que los trozos sean del mismo tamaño. Comparar solo los de arriba responde a otra pregunta.",
      correction:
        "Haz primero que las piezas sean del mismo tamaño. Encuentra un denominador común y después compara las cuentas. O compara cada fracción con un medio. Eso no necesita conversión.",
      contrast: {
        wrong: "3/8 > 2/5 porque 3 > 2",
        right: "3/8 < 2/5 porque 15/40 < 16/40",
      },
    },
    {
      id: "m3",
      belief: "Sumar dos fracciones significa sumar los de arriba y sumar los de abajo.",
      whyItFails:
        "Sumar los de abajo cambia el tamaño de cada pieza de la respuesta. Entonces la suma no está hecha con las piezas con las que empezaste. Un medio más un medio se convertiría en dos cuartos. Pero dos medios son un entero. La suma habría descrito otra operación.",
      correction:
        "Suma cuentas de piezas que ya son del mismo tamaño. Si los de abajo coinciden, suma solo los de arriba. Si no coinciden, convierte primero. Después suma los de arriba.",
      contrast: {
        wrong: "1/2 + 1/2 = 2/4",
        right: "1/2 + 1/2 = 2/2 = 1",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "¿Cuál es mayor, dos tercios o tres quintos? Muestra el denominador común que usaste.",
      hint:
        "El número más pequeño en el que tres y cinco se dividen exactamente es quince. Convierte las dos fracciones a quinceavos antes de comparar.",
      answer: "dos tercios es mayor: 2/3 = 10/15 y 3/5 = 9/15",
      feedback: {
        correct:
          "Convertiste las dos a quinceavos y comparaste diez con nueve. El denominador común es lo que hizo posible la comparación.",
        incorrect:
          "Comprueba a qué número convertiste. Si comparaste los de arriba directamente, las piezas seguían siendo de tamaños distintos: convierte primero las dos a quinceavos.",
      },
    },
    {
      id: "p2",
      prompt: "Escribe una fracción equivalente a tres cuartos con denominador veinte.",
      hint:
        "Pregunta por cuánto se multiplicó cuatro para llegar a veinte, y después multiplica el de arriba por el mismo número.",
      answer: "quince veinteavos",
      feedback: {
        correct:
          "Cuatro por cinco es veinte, así que tres por cinco es quince. Multiplicar las dos partes por cinco cambió el nombre de las piezas sin cambiar la cantidad.",
        incorrect:
          "Si escribiste tres veinteavos, solo cambió el de abajo, y eso hace la fracción cinco veces menor. Lo que multiplicas abajo, multiplícalo también arriba.",
      },
    },
    {
      id: "p3",
      prompt: "Ordena cinco octavos, un medio y nueve dieciseisavos, de menor a mayor.",
      hint:
        "Dieciseisavos es un denominador común para las tres. Convierte cada fracción antes de ordenar.",
      answer: "un medio, después nueve dieciseisavos, después cinco octavos",
      feedback: {
        correct:
          "En dieciseisavos las tres son ocho, nueve y diez, así que el orden es un medio, nueve dieciseisavos, cinco octavos.",
        incorrect:
          "Comprueba la conversión de cinco octavos: ocho por dos es dieciséis, así que el de arriba también debe duplicarse a diez. Ordenar solo por los de arriba pondría cinco octavos primero en lugar de último.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explica por qué un octavo es menor que un cuarto. Di por qué que ocho sea mayor que cuatro no lo decide.",
      modelAnswer:
        "El número de abajo dice en cuántas piezas iguales se cortó el entero, así que describe el tamaño de cada pieza y no cuántas tienes. Cortar el mismo entero en ocho piezas en lugar de cuatro hace cada pieza la mitad de grande, así que un octavo es la mitad de un cuarto.",
      marking: [
        "Afirma que el denominador describe el número (o el tamaño) de las piezas, no la cantidad tomada.",
        "Usa el mismo entero cortado en más piezas, así que cada pieza debe ser menor.",
        "Concluye que un octavo es menor que un cuarto, de forma coherente con el razonamiento.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt: "Sam escribe un medio más un medio igual a dos cuartos. Explica qué ha fallado y da la respuesta correcta.",
      modelAnswer:
        "Sam sumó los denominadores, y eso cambia el tamaño de las piezas de la respuesta. Medios y medios ya son del mismo tamaño, así que solo deben sumarse los números de arriba: uno más uno son dos medios, que es un entero. La respuesta es uno, no dos cuartos.",
      marking: [
        "Identifica que sumar los denominadores cambió el tamaño de las piezas.",
        "Afirma que las fracciones con el mismo denominador se suman sumando solo los numeradores.",
        "Da la respuesta correcta de un entero.",
      ],
    },
    {
      id: "a3",
      kind: "diagram",
      prompt:
        "La barra está dividida en cuatro partes iguales y tres de ellas están sombreadas. Empareja cada descripción con la posición del dibujo que describe.",
      modelAnswer:
        "Cada una de las cuatro secciones iguales es un cuarto. Tres de ellas están sombreadas, así que la fracción sombreada es tres cuartos. El denominador es cuatro porque el entero se cortó en cuatro partes iguales, mientras que el numerador es tres porque tres de esas partes están sombreadas.",
      marking: [
        "Reconoce una sección igual como un cuarto del entero.",
        "Reconoce la sección no sombreada como el cuarto restante.",
        "Relaciona tres cuartos sombreados con la fracción tres cuartos.",
        "Relaciona el denominador cuatro con el número de partes iguales del entero.",
      ],
      diagram: {
        width: 360,
        height: 150,
        caption:
          "Un rectángulo dividido en cuatro secciones verticales iguales. Las tres secciones de la izquierda están sombreadas y la de la derecha no. La posición 1 marca una sola parte sombreada (un cuarto de la barra). La posición 2 marca la parte no sombreada (el cuarto final). La posición 3 marca debajo de la barra (el entero cortado en cuatro partes iguales, el denominador). La posición 4 marca encima de la barra (las partes sombreadas contadas, tres, el numerador).",
        shapes: [
          { kind: "rect", x: 20, y: 30, width: 80, height: 70, filled: true },
          { kind: "rect", x: 100, y: 30, width: 80, height: 70, filled: true },
          { kind: "rect", x: 180, y: 30, width: 80, height: 70, filled: true },
          { kind: "rect", x: 260, y: 30, width: 80, height: 70 },
        ],
        targets: [
          { id: "t1", x: 60, y: 65 },
          { id: "t2", x: 300, y: 65 },
          { id: "t3", x: 180, y: 125 },
          { id: "t4", x: 140, y: 18 },
        ],
        labels: [
          { id: "l1", text: "Una sola parte sombreada: un cuarto de la barra", targetId: "t1" },
          { id: "l2", text: "La parte no sombreada: el cuarto final", targetId: "t2" },
          { id: "l3", text: "Debajo de la barra: el entero cortado en cuatro partes iguales, el denominador", targetId: "t3" },
          { id: "l4", text: "Encima de la barra: las partes sombreadas contadas, tres, el numerador", targetId: "t4" },
        ],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Escribe una fracción equivalente a dos tercios con denominador doce.",
      modelAnswer: "8/12",
      marking: [
        "Multiplica el denominador por cuatro para llegar a doce.",
        "Multiplica el numerador por el mismo factor, cuatro, para obtener ocho.",
        "Afirma que el valor no cambia porque las dos partes se escalaron por el mismo número.",
      ],
      check: {
        accepted: ["8/12", "eight twelfths", "eight-twelfths"],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Coloca cinco octavos en una recta numérica entre cero y uno. ¿Está más cerca de un medio o de uno? Explica usando la posición, no un decimal.",
      modelAnswer:
        "Cinco octavos está pasado un medio, porque cinco es más que la mitad de ocho. Un medio es cuatro octavos, así que cinco octavos está un octavo por encima de un medio. Está tres octavos por debajo de uno. Un octavo es una distancia menor que tres octavos, así que cinco octavos está más cerca de un medio que de uno.",
      marking: [
        "Ubica cinco octavos entre un medio y uno, no por debajo de un medio.",
        "Usa octavos como unidad común: un medio es cuatro octavos.",
        "Compara las distancias un octavo y tres octavos y concluye que está más cerca de un medio.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Dos clases del mismo tamaño hacen el mismo examen. Tres quintos de la clase A aprueban y cinco octavos de la clase B aprueban. ¿Qué clase tuvo la mayor proporción de aprobados? Decide sin usar porcentajes. Di cómo lo sabes.",
      whyItTransfers:
        "La comparación es la misma que hizo el ejemplo resuelto, pero el modelo de barras familiar ya no está y las cantidades se describen como partes de un grupo en lugar de partes de una figura. El alumno tiene que elegir el método en lugar de seguir un diagrama.",
      answer:
        "La clase B: cinco octavos es mayor que tres quintos, porque en cuarentavos son veinticinco cuarentavos frente a veinticuatro cuarentavos.",
      marking: [
        "Elige un método válido de comparación (denominador común o comparación con un medio).",
        "Muestra los valores convertidos o el razonamiento que establece el orden.",
        "Nombra la clase B y relaciona la conclusión con la comparación.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Sin calculadora, di cuál es mayor: siete doceavos o cuatro séptimos.",
      answer:
        "Siete doceavos: en ochenta y cuatroavos son cuarenta y nueve ochenta y cuatroavos frente a cuarenta y ocho ochenta y cuatroavos. Siete doceavos es un ochenta y cuatroavo mayor, así que el denominador común lo decide aunque la diferencia sea pequeña.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Escribe cero coma seis como fracción en su forma más simple y explica el enlace con las décimas.",
      answer: "Tres quintos, porque cero coma seis es seis décimas y las dos partes se dividen por dos.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Un alumno dice que un noveno es mayor que un décimo porque nueve es mayor que diez. ¿Qué le dirías?",
      answer:
        "El número de abajo es el número de piezas en que se cortó el entero, así que un noveno es una pieza mayor que un décimo; aquí el alumno tiene el orden bien por accidente y la razón mal, lo que fallará en la pregunta siguiente.",
      when: "month-later",
    },
  ],

  summary: [
    "El número de abajo es el tamaño de cada pieza. Se llama denominador. El número de arriba cuenta las piezas y es el numerador.",
    "Más piezas significa piezas menores. Un número de abajo mayor es una fracción menor.",
    "Multiplica arriba y abajo por el mismo número. Cambias el nombre de las piezas. La cantidad sigue igual.",
    "Una fracción es un número en un lugar de la recta. Decimales y porcentajes son el mismo lugar en otra notación.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada fracción se anuncia como palabras —tres octavos— y el modelo de barras se describe como el número de partes sombreadas de un número total de partes iguales.",
    },
    {
      need: "dyslexia",
      alternative:
        "Los párrafos son cortos y cada ejemplo resuelto repite los mismos tres pasos en el mismo orden, así que la estructura es predecible aunque cambien los números.",
    },
    {
      need: "motor",
      alternative:
        "Nada en la lección exige arrastrar. Las respuestas se escriben o se seleccionan, y la recta numérica se puede leer sin interacción.",
    },
    {
      need: "colour-vision",
      alternative:
        "Las partes sombreadas del modelo de barras se distinguen por el patrón y por una cuenta escrita, no solo por el color.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Escrito para OpenMind.",
      reproduction: "none",
      note: "Todas las explicaciones, los ejemplos, la práctica y las evaluaciones de esta lección son originales de OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Objetivo redactado a partir del contenido oficial de matemáticas del GCSE para número.",
      reproduction: "none",
      note: "Citado solo para el alcance. No se reproduce texto de especificación ni de libro de texto, y no se copia ninguna pregunta.",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-04",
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
      lessonVersion: "1.1.1",
    },
  ],
};
