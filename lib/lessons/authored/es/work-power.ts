import type { AuthoredLesson } from "../../../lesson-contract";

// Spanish draft — work, power and efficiency.
// All numbers, symbols, IDs, formulas and answer keys are unchanged from the English lesson.
export const SPANISH_LESSON: AuthoredLesson = {
  conceptId: "work-power",
  subject: "physics",
  curriculum: {
    reference: "Física (GCSE), energía: trabajo, potencia y rendimiento",
    level: "Etapa clave 4 (Educación Secundaria Obligatoria)",
    note:
      "El alcance se cita a partir del contenido curricular publicado de Física (GCSE) sobre trabajo, potencia y rendimiento. Los ejemplos de elevación y de máquinas son originales.",
  },
  objectives: [
    {
      statement:
        "Calcular el trabajo realizado cuando una fuerza desplaza un objeto una distancia en la dirección de la fuerza.",
      evidence:
        "Para una masa de 2 kg elevada 1.5 m, el alumno calcula el trabajo realizado contra la gravedad como 29.4 J.",
    },
    {
      statement:
        "Calcular la potencia como el trabajo realizado dividido entre el tiempo e indicar la unidad.",
      evidence:
        "El alumno obtiene que realizar 29.4 J de trabajo en 0.5 s requiere 58.8 W.",
    },
    {
      statement:
        "Calcular el rendimiento como la salida útil dividida entre la entrada total y explicar a dónde va el resto de la energía.",
      evidence:
        "El alumno obtiene un rendimiento de 0.75 para un motor que usa 200 J para entregar 150 J de trabajo útil y justifica los 50 J transferidos al entorno.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["energy-conservation"],
    check: [
      {
        id: "d1",
        question: "¿Cuál es el principio de conservación de la energía?",
        answer:
          "La energía no se crea ni se destruye; se transfiere entre almacenes y el total permanece constante.",
        targets: ["energy-conservation"],
      },
      {
        id: "d2",
        question: "¿Qué es la energía potencial gravitatoria y cómo se calcula?",
        answer:
          "Es la energía que almacena un objeto al elevarlo en un campo gravitatorio; cerca de la Tierra es mgh.",
        targets: ["energy-conservation"],
      },
    ],
  },
  introduction: {
    hook:
      "Subir una caja a una estantería y llevarla en brazos por una escalera pueden suponer el mismo trabajo contra la gravedad, pero con la escalera se tarda más. El trabajo mide la energía que transfiere una fuerza; la potencia mide a qué ritmo se produce esa transferencia. Una lámpara de 60 W transfiere 60 J cada segundo, mientras que un hervidor de 1,200 W transfiere esos mismos 60 J en una vigésima de segundo.",
    why:
      "Muchas veces se usan trabajo y potencia como sinónimos de esfuerzo, y eso esconde la física. El trabajo es fuerza por desplazamiento en la dirección de la fuerza, así que llevar una caja en horizontal no realiza trabajo contra la gravedad, aunque canse. La potencia es la rapidez de transferencia de energía, y el rendimiento compara la salida útil con la entrada total.",
  },
  explanation: [
    {
      heading: "El trabajo es fuerza por desplazamiento en la dirección de la fuerza",
      paragraphs: [
        "Una fuerza realiza trabajo cuando desplaza algo a lo largo de su propia línea de acción. La ecuación es W = Fs. F es la fuerza en newtons y s es el desplazamiento en metros. El desplazamiento debe medirse a lo largo de la fuerza. La unidad es el julio, que equivale a un newton metro. Levanta una masa de 2 kg 1.5 m. El peso es 2 × 9.8 = 19.6 N. Entonces el trabajo es 19.6 × 1.5 = 29.4 J. Ese trabajo es energía que pasa al almacén gravitatorio. Baja la masa la misma distancia y el almacén devuelve la energía.",
        "La fuerza y el desplazamiento deben apuntar en el mismo sentido para que cuente toda la distancia. Una caja llevada en horizontal por una habitación no gana altura. Su peso tira hacia abajo y el movimiento es lateral. Son perpendiculares, así que el peso no realiza trabajo. La fórmula supone que la fuerza se mantiene constante. También supone que la fuerza apunta en la dirección del movimiento. Cuando no es así, usa solo la parte de la fuerza que va en esa línea. Un carrito empujado por el suelo es el caso sencillo. El empuje actúa en la dirección del movimiento, así que cuenta entero. El rozamiento actúa en sentido contrario, así que realiza trabajo negativo. Quien lleva la caja se cansa igualmente. Las fibras musculares realizan trabajo interno, y esa es otra fuerza.",
      ],
      taught: {
        paragraphs: [
          "Una fuerza realiza trabajo cuando desplaza algo a lo largo de su propia línea de acción. La ecuación es W = Fs. F es la fuerza en newtons y s es el desplazamiento en metros. El desplazamiento debe medirse a lo largo de la fuerza. La unidad es el julio, que equivale a un newton metro.",
          "Levanta una masa de 2 kg 1.5 m. El peso es 2 × 9.8 = 19.6 N. Entonces el trabajo es 19.6 × 1.5 = 29.4 J. Ese trabajo es energía que pasa al almacén gravitatorio. Baja la masa la misma distancia y el almacén devuelve la energía.",
          "La fuerza y el desplazamiento deben apuntar en el mismo sentido para que cuente toda la distancia. Una caja llevada en horizontal por una habitación no gana altura. Su peso tira hacia abajo y el movimiento es lateral. Son perpendiculares, así que el peso no realiza trabajo.",
          "La fórmula supone que la fuerza se mantiene constante. También supone que la fuerza apunta en la dirección del movimiento. Cuando no es así, usa solo la parte de la fuerza que va en esa línea. Un carrito empujado por el suelo es el caso sencillo. El empuje actúa en la dirección del movimiento, así que cuenta entero. El rozamiento actúa en sentido contrario, así que realiza trabajo negativo.",
          "Quien lleva la caja se cansa igualmente. Las fibras musculares realizan trabajo interno, y esa es otra fuerza.",
        ],
        keyTerms: ["trabajo", "desplazamiento", "julio"],
        question:
          "Una fuerza de 50 N desplaza una caja 4 m en la dirección de la fuerza. ¿Cuánto trabajo se realiza?",
        choices: [
          {
            text: "200 J",
            correct: true,
            why: "W = F s = 50 N × 4 m = 200 J.",
          },
          {
            text: "54 J",
            correct: false,
            why: "Multiplica la fuerza por la distancia; no las sumes.",
          },
          {
            text: "12.5 J",
            correct: false,
            why: "Eso divide la fuerza entre la distancia en vez de multiplicarla.",
          },
          {
            text: "200 N",
            correct: false,
            why: "El trabajo se mide en julios, no en newtons.",
          },
        ],
        why: "El trabajo es fuerza por desplazamiento a lo largo de la fuerza.",
        rule:
          "El trabajo es W = Fs, se mide en julios y solo cuenta el desplazamiento a lo largo de la fuerza.",
        quickGo: {
          prompt:
            "Una caja se lleva en horizontal por una habitación a altura constante. ¿Cuánto trabajo realiza la gravedad sobre ella?",
          choices: [
            {
              text: "Cero, porque la gravedad es perpendicular al movimiento",
              correct: true,
              why: "El peso apunta hacia abajo y el movimiento es lateral, así que no hay desplazamiento a lo largo de la fuerza.",
            },
            {
              text: "m g h, porque la caja tiene peso",
              correct: false,
              why: "La altura no cambia, así que el desplazamiento vertical es cero.",
            },
            {
              text: "Igual a la fuerza por la longitud de la habitación",
              correct: false,
              why: "La fuerza y el desplazamiento son perpendiculares, así que su producto a lo largo de la fuerza es cero.",
            },
            {
              text: "Trabajo negativo",
              correct: false,
              why: "Aquí la gravedad realiza trabajo nulo, no negativo.",
            },
          ],
          why: "",
        },
        formula: {
          notation: "W = Fs",
          meaning:
            "W es el trabajo en julios, F es la fuerza en newtons y s es el desplazamiento en metros a lo largo de la fuerza.",
          example: "Un peso de 19.6 N elevado 1.5 m da W = 19.6 × 1.5 = 29.4 J.",
        },
      },
    },
    {
      heading: "La potencia es el ritmo al que se realiza trabajo",
      paragraphs: [
        "La potencia es P = W/t y se mide en vatios. Un vatio es un julio por segundo. Realiza 29.4 J de trabajo en 0.5 s y necesitas 58.8 W. Realiza el mismo trabajo en 2 s y solo necesitas 14.7 W. La energía transferida es la misma. Solo cambia el ritmo. Una lámpara de 60 W transfiere 60 J cada segundo. Un hervidor de 1,200 W transfiere 60 J en una vigésima de segundo. Una máquina más potente no siempre realiza más trabajo. Realiza el mismo trabajo más deprisa. El trabajo total es potencia por tiempo, así que W = Pt.",
        "La idea sirve para cualquier almacén o transferencia. La potencia eléctrica es P = VI. La potencia mecánica con una fuerza constante es P = Fv. La idea común es energía por segundo. Este cálculo supone que el ritmo se mantiene constante. Un ascensor que sube a velocidad constante tiene una potencia constante. Un ascensor que arranca desde el reposo no. Cuando el ritmo cambia, usa la potencia media. También puedes calcular la energía de cada tramo y sumarlas.",
      ],
      taught: {
        paragraphs: [
          "La potencia es P = W/t y se mide en vatios. Un vatio es un julio por segundo. Realiza 29.4 J de trabajo en 0.5 s y necesitas 58.8 W. Realiza el mismo trabajo en 2 s y solo necesitas 14.7 W.",
          "La energía transferida es la misma. Solo cambia el ritmo. Una lámpara de 60 W transfiere 60 J cada segundo. Un hervidor de 1,200 W transfiere 60 J en una vigésima de segundo. Una máquina más potente no siempre realiza más trabajo. Realiza el mismo trabajo más deprisa.",
          "El trabajo total es potencia por tiempo, así que W = Pt. La idea sirve para cualquier almacén o transferencia. La potencia eléctrica es P = VI. La potencia mecánica con una fuerza constante es P = Fv. La idea común es energía por segundo.",
          "Este cálculo supone que el ritmo se mantiene constante. Un ascensor que sube a velocidad constante tiene una potencia constante. Un ascensor que arranca desde el reposo no. Cuando el ritmo cambia, usa la potencia media. También puedes calcular la energía de cada tramo y sumarlas.",
        ],
        keyTerms: ["potencia", "vatio", "potencia media"],
        question: "Una máquina realiza 600 J de trabajo en 3 s. ¿Cuál es su potencia?",
        choices: [
          {
            text: "200 W",
            correct: true,
            why: "P = W ÷ t = 600 J ÷ 3 s = 200 W.",
          },
          {
            text: "1,800 W",
            correct: false,
            why: "Multiplica trabajo por tiempo solo si quieres obtener energía a partir de la potencia; aquí hay que dividir.",
          },
          {
            text: "600 W",
            correct: false,
            why: "Divide también entre los 3 s; no te quedes solo con los 600 J.",
          },
          {
            text: "200 J",
            correct: false,
            why: "La potencia se mide en vatios, no en julios.",
          },
        ],
        why: "La potencia es el trabajo dividido entre el tiempo.",
        rule:
          "La potencia es P = W/t, se mide en vatios y mide la rapidez de transferencia de energía.",
        quickGo: {
          prompt:
            "Un motor de 2,000 W funciona durante 1 s. Un motor de 100 W funciona durante 100 s. ¿Cuál realiza más trabajo?",
          choices: [
            {
              text: "El motor de 100 W, con 10,000 J",
              correct: true,
              why: "W = P t: 2,000 × 1 = 2,000 J, mientras que 100 × 100 = 10,000 J.",
            },
            {
              text: "El motor de 2,000 W, porque es más potente",
              correct: false,
              why: "La potencia es el ritmo. El trabajo total también depende de cuánto tiempo funciona.",
            },
            {
              text: "Los dos realizan el mismo trabajo",
              correct: false,
              why: "2,000 J y 10,000 J no son iguales.",
            },
            {
              text: "Ninguno realiza trabajo",
              correct: false,
              why: "Los dos transfieren energía, así que los dos realizan trabajo.",
            },
          ],
          why: "",
        },
        formula: {
          notation: "P = W/t",
          meaning:
            "P es la potencia en vatios, W es el trabajo en julios y t es el tiempo en segundos.",
          example: "29.4 J transferidos en 0.5 s dan 58.8 W.",
        },
      },
    },
    {
      heading: "El rendimiento compara la salida útil con la entrada total",
      paragraphs: [
        "El rendimiento compara la salida útil con la entrada total. Divide la energía útil entre la energía suministrada. Un motor consume 200 J y entrega 150 J de trabajo útil. Su rendimiento es 150/200 = 0.75. Multiplica por 100 para escribirlo como 75%. Los otros 50 J no se pierden. Se transfieren al entorno, sobre todo por calentamiento y por sonido. Una máquina real no puede superar 1.",
        "El modelo supone que la entrada y la salida cubren el mismo tiempo. También supone que hemos contado todos los almacenes. Carga un móvil y el cargador se calienta. Así que la parte útil de la entrada es menor que 1. La energía también puede quedarse dentro de una máquina un rato. Entonces una medida corta puede parecer mayor que 1, lo que resulta imposible. No es una ley rota. La energía que falta está en un almacén que no hemos contado. Mide durante el tiempo suficiente y la suma vuelve a cuadrar.",
      ],
      taught: {
        paragraphs: [
          "El rendimiento compara la salida útil con la entrada total. Divide la energía útil entre la energía suministrada. Un motor consume 200 J y entrega 150 J de trabajo útil. Su rendimiento es 150/200 = 0.75. Multiplica por 100 para escribirlo como 75%.",
          "Los otros 50 J no se pierden. Se transfieren al entorno, sobre todo por calentamiento y por sonido. Una máquina real no puede superar 1.",
          "El modelo supone que la entrada y la salida cubren el mismo tiempo. También supone que hemos contado todos los almacenes. Carga un móvil y el cargador se calienta. Así que la parte útil de la entrada es menor que 1.",
          "La energía también puede quedarse dentro de una máquina un rato. Entonces una medida corta puede parecer mayor que 1, lo que resulta imposible. No es una ley rota. La energía que falta está en un almacén que no hemos contado. Mide durante el tiempo suficiente y la suma vuelve a cuadrar.",
        ],
        keyTerms: ["rendimiento", "salida útil", "entrada total"],
        question:
          "Un motor usa 200 J y entrega 150 J de trabajo útil. ¿Cuál es su rendimiento?",
        choices: [
          {
            text: "75%",
            correct: true,
            why: "Rendimiento = 150 ÷ 200 = 0.75, es decir, 75%.",
          },
          {
            text: "50%",
            correct: false,
            why: "Eso usa los 50 J desperdiciados, no los 150 J de salida útil.",
          },
          {
            text: "133%",
            correct: false,
            why: "El rendimiento no puede pasar del 100%; divide la parte útil entre la entrada total.",
          },
          {
            text: "150%",
            correct: false,
            why: "Divide entre la entrada total de 200 J; no dejes la salida útil como porcentaje.",
          },
        ],
        why: "El rendimiento es la salida útil dividida entre la entrada total.",
        rule:
          "El rendimiento compara la salida útil con la entrada total y no puede superar 1.",
        quickGo: {
          prompt:
            "Una lámpara usa 100 J de energía eléctrica y produce 20 J de luz útil. ¿Cuál es su rendimiento?",
          choices: [
            {
              text: "20%",
              correct: true,
              why: "20 ÷ 100 = 0.2, es decir, 20%.",
            },
            {
              text: "80%",
              correct: false,
              why: "El 80% es la parte que se transfiere al entorno, no la parte útil.",
            },
            {
              text: "5%",
              correct: false,
              why: "Eso divide la entrada total entre la salida útil, al revés.",
            },
            {
              text: "100%",
              correct: false,
              why: "De los 100 J, solo 20 J son luz útil.",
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
      kind: "physics.equation",
      body:
        "W es el trabajo en julios; F es la fuerza en newtons; s es la distancia en metros. La ecuación W = Fs dice que el trabajo es igual a la fuerza por la distancia.",
      notation: "W = Fs",
      caption:
        "Un peso de 19.6 N elevado 1.5 m da W = 19.6 × 1.5 = 29.4 J. El desplazamiento debe ir a lo largo de la fuerza.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "P es la potencia en vatios; W es el trabajo en julios; t es el tiempo en segundos. La ecuación P = W/t dice que la potencia es igual al trabajo dividido entre el tiempo.",
      notation: "P = W/t",
      caption:
        "29.4 J transferidos en 0.5 s dan 58.8 W. El mismo trabajo en 2 s da 14.7 W, porque el ritmo es menor.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "W es trabajo en J; P es potencia en W; F es fuerza en N; s es distancia en m; t es tiempo en s. La clave muestra esas unidades en las fórmulas.",
      notation: "W: J · P: W · F: N · s: m · t: s",
      caption:
        "Un julio es un newton metro, y un vatio es un julio por segundo. Dividir julios entre segundos da vatios; multiplicar newtons por metros da julios.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Una masa de 2 kg se eleva verticalmente 1.5 m. Calcula el trabajo realizado contra la gravedad, tomando g = 9.8 N/kg.",
      steps: [
        {
          move: "Calcula el peso: W = mg = 2 kg × 9.8 N/kg = 19.6 N.",
          why:
            "La fuerza de elevación debe equilibrar el peso para subir la masa a velocidad constante, así que la fuerza necesaria es el peso.",
        },
        {
          move: "Usa trabajo = fuerza × distancia: W = 19.6 N × 1.5 m.",
          why:
            "El desplazamiento es vertical, en el mismo sentido que la fuerza de elevación, así que cuenta toda la distancia.",
        },
        {
          move: "Sustituye: W = 29.4 J.",
          why:
            "El julio es la unidad de energía transferida. El trabajo queda almacenado como energía potencial gravitatoria.",
        },
      ],
      answer: "El trabajo realizado contra la gravedad es 29.4 J.",
    },
    {
      id: "w2",
      prompt:
        "Un motor usa 200 J de energía eléctrica y entrega 150 J de trabajo mecánico útil. Calcula su rendimiento y la energía desperdiciada.",
      steps: [
        {
          move: "Usa rendimiento = salida útil / entrada total = 150 J / 200 J.",
          why:
            "El rendimiento compara la energía útil con la energía total suministrada. Las dos cantidades deben estar en la misma unidad.",
        },
        {
          move: "Divide: rendimiento = 0.75, es decir, 75%.",
          why:
            "El cociente no tiene unidades. Multiplicarlo por 100 lo expresa en porcentaje.",
        },
        {
          move: "Energía desperdiciada = 200 J − 150 J = 50 J.",
          why:
            "Por la conservación de la energía, la energía que falta se transfiere al entorno, normalmente por calentamiento y por sonido, no se destruye.",
        },
      ],
      answer: "El rendimiento es 0.75 y 50 J se transfieren al entorno.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief:
        "Llevar una caja en horizontal realiza trabajo contra la gravedad porque quien la lleva se cansa.",
      whyItFails:
        "El peso actúa hacia abajo mientras el desplazamiento es horizontal, así que la fuerza y el desplazamiento son perpendiculares y el trabajo contra la gravedad es nulo. El cansancio viene de que los músculos realizan trabajo interno y de acelerar y sostener la caja, no de levantarla.",
      correction:
        "Usa solo la componente de la fuerza que va en la dirección del desplazamiento. Si la caja se lleva en horizontal a altura constante, el peso vertical no tiene desplazamiento en su dirección.",
      contrast: {
        wrong: "Llevar una caja por una habitación realiza un trabajo mgh.",
        right:
          "Llevarla a altura constante no realiza trabajo contra la gravedad; levantarla sí.",
      },
    },
    {
      id: "m2",
      belief: "Una máquina más potente siempre realiza más trabajo.",
      whyItFails:
        "La potencia es el ritmo de trabajo, no el total. Un motor de 2,000 W que funciona 1 s realiza 2,000 J, mientras que un motor de 100 W que funciona 100 s realiza 10,000 J. La máquina más potente puede trabajar más deprisa, pero el total también depende del tiempo.",
      correction:
        "Multiplica la potencia por el tiempo para comparar el trabajo total. Usa P = W/t y despeja W = Pt cuando conoces el ritmo y la duración.",
      contrast: {
        wrong: "El motor de 2,000 W realiza más trabajo porque su potencia es mayor.",
        right:
          "El trabajo total depende de la potencia y del tiempo; el motor de 100 W que funciona más tiempo puede realizar más.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Una fuerza de 50 N desplaza una caja 4 m en la dirección de la fuerza. Calcula el trabajo realizado.",
      hint: "Multiplica la fuerza en newtons por la distancia en metros.",
      answer: "W = 50 N × 4 m = 200 J.",
      feedback: {
        correct:
          "Has multiplicado la fuerza por el desplazamiento y has dado la energía en julios.",
        incorrect:
          "El trabajo es 50 × 4 = 200 J. Dividir entre la distancia daría una fuerza, no un trabajo.",
      },
    },
    {
      id: "p2",
      prompt: "Una máquina realiza 600 J de trabajo en 3 s. Calcula su potencia.",
      hint: "Divide el trabajo en julios entre el tiempo en segundos.",
      answer: "P = 600 J / 3 s = 200 W.",
      feedback: {
        correct: "Has dividido el trabajo entre el tiempo y has mantenido la unidad vatio.",
        incorrect:
          "La potencia es 600/3 = 200 W. Multiplicar daría 1,800 J s, que no es una potencia.",
      },
    },
    {
      id: "p3",
      prompt:
        "Una lámpara usa 100 J de energía eléctrica y produce 20 J de luz útil. ¿Cuál es su rendimiento?",
      hint:
        "Divide la salida útil entre la entrada total y multiplica por 100 si quieres un porcentaje.",
      answer: "20/100 = 0.2, es decir, 20%.",
      feedback: {
        correct: "Has comparado la salida útil con la entrada total.",
        incorrect:
          "El rendimiento es 20 J / 100 J = 0.2. Los 80 J restantes se transfieren por calentamiento.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Calcula el trabajo realizado al levantar 5 kg 2.0 m. Usa g = 9.8 N/kg. Indica la unidad.",
      modelAnswer: "98 J",
      marking: [
        "Calcula el peso como 5 × 9.8 = 49 N.",
        "Multiplica por 2.0 m para obtener 98 J con la unidad.",
      ],
      check: {
        accepted: ["98 J", "98J"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Una máquina transfiere 900 J de energía en 6.0 s. Calcula su potencia e indica la unidad.",
      modelAnswer: "150 W",
      marking: [
        "Usa P = W/t.",
        "Divide 900 entre 6.0 para obtener 150 W con la unidad.",
      ],
      check: {
        accepted: ["150 W", "150W"],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Un motor usa 500 J de energía eléctrica y entrega 375 J de trabajo mecánico útil. Calcula su rendimiento como fracción e indica si es menor que 1.",
      modelAnswer: "0.75, que es menor que 1",
      marking: [
        "Usa rendimiento = salida útil / entrada total.",
        "Divide 375 entre 500 para obtener 0.75 e indica que 0.75 < 1.",
      ],
      check: {
        accepted: [
          "0.75, que es menor que 1",
          "0.75 (menor que 1)",
          "75%, menor que 1",
          "0.75",
          "75%",
          "0.75 (75%)",
          "0.75, which is below 1",
          "0.75 (below 1)",
          "75%, below 1",
        ],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explica por qué llevar una caja en horizontal no realiza trabajo contra la gravedad. Explica por qué el rendimiento no puede superar 1.",
      modelAnswer:
        "El peso actúa en vertical mientras el desplazamiento es horizontal, así que la fuerza no tiene componente en la dirección del desplazamiento y el trabajo contra la gravedad es nulo. El rendimiento es la salida útil dividida entre la entrada total. La energía se conserva, así que la salida útil no puede superar la entrada total; cualquier diferencia se transfiere al entorno, y un rendimiento mayor que 1 significaría que se ha creado energía.",
      marking: [
        "Explica que la fuerza y el desplazamiento son perpendiculares cuando la caja se lleva en horizontal.",
        "Define el rendimiento como la salida útil dividida entre la entrada total.",
        "Usa la conservación de la energía para descartar un rendimiento mayor que 1.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Una bomba eleva 30 kg de agua a 5 m de altura cada 10 s. Calcula el trabajo realizado cada segundo y la potencia útil de la bomba. Halla el rendimiento si consume 200 W. Indica una suposición.",
      whyItTransfers:
        "La lección calcula el trabajo y la potencia de una sola elevación. La bomba repite la elevación de forma continua, así que el alumno debe combinar mgh con un ritmo y después comparar la potencia útil con la potencia de entrada.",
      answer:
        "Trabajo por elevación = mgh = 30 × 9.8 × 5 = 1,470 J. Hacerlo cada 10 s da una potencia útil de 147 W. Rendimiento = 147/200 = 0.735, es decir, 73.5%. El cálculo supone que el agua se eleva a un ritmo constante, que toda el agua elevada llega a la misma altura y que se desprecian las pérdidas distintas de la diferencia entre la entrada y la salida.",
      marking: [
        "Calcula el trabajo por elevación como 1,470 J.",
        "Divide entre 10 s para obtener 147 W.",
        "Divide la potencia útil entre la potencia de entrada para obtener unos 73.5% e indica una suposición.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "¿Qué es el trabajo y cuál es su unidad?",
      answer:
        "El trabajo es fuerza por desplazamiento en la dirección de la fuerza, medido en julios.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "¿Qué es la potencia y cómo se calcula?",
      answer:
        "La potencia es la rapidez de transferencia de energía, P = W/t, medida en vatios.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "¿Cómo se calcula el rendimiento?",
      answer:
        "Energía de salida útil dividida entre energía de entrada total, muchas veces expresada en porcentaje.",
      when: "month-later",
    },
  ],
  summary: [
    "¿Sabes calcular el trabajo con W = Fs y explicar por qué llevar una caja en horizontal no realiza trabajo contra la gravedad?",
    "¿Sabes calcular la potencia con P = W/t?",
    "¿Sabes explicar por qué una máquina más potente no siempre realiza más trabajo?",
    "¿Sabes calcular el rendimiento y decir a dónde va la energía desperdiciada?",
  ],
  contract: "openmind.lesson/1.0",
  version: "1.0.0",
  declaredStatus: "draft",
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada expresión, tabla y traza también se dice con palabras, así que quien no puede ver la disposición sigue oyendo qué representa cada parte.",
    },
    {
      need: "motor",
      alternative:
        "Las respuestas se escriben en campos normales o se eligen con botones estándar; no hace falta arrastrar, dibujar ni mover el puntero con tiempo límite.",
    },
    {
      need: "dyslexia",
      alternative:
        "El desarrollo se divide en líneas cortas y etiquetadas, y cada término nuevo se define donde aparece por primera vez, no en un glosario aparte.",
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
        "Alcance citado a partir del currículo publicado de Física (GCSE), energía: trabajo, potencia y rendimiento.",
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
      translator: "OpenMind machine draft; awaiting native Spanish teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};

export const SPANISH_TITLE = "Trabajo, potencia y rendimiento";
