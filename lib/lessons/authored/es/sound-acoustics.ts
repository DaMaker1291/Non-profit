import type { AuthoredLesson } from "../../../lesson-contract";

// Spanish draft — sound and acoustics.
// All numbers, symbols, IDs, formulas and answer keys are unchanged from the English lesson.
export const SPANISH_LESSON: AuthoredLesson = {
  conceptId: "sound-acoustics",
  subject: "physics",
  curriculum: {
    reference:
      "Física de GCSE, ondas: sonido, ecos, frecuencia y resonancia",
    level: "Educación Secundaria Obligatoria (Key Stage 4)",
    note:
      "El alcance cita el contenido publicado de Física de GCSE sobre ondas sonoras y ecos. Los ejemplos del eco y del tubo son originales.",
  },
  objectives: [
    {
      statement:
        "Explicar que el sonido es una onda longitudinal y que necesita un medio.",
      evidence:
        "El alumno explica que las partículas vibran en paralelo a la dirección de propagación y que, si no hay partículas, no hay sonido.",
    },
    {
      statement:
        "Usar la relación del eco para calcular una distancia a partir de un tiempo medido.",
      evidence:
        "Con un retraso de eco de 0.6 s y una velocidad de 340 m/s, el alumno divide entre dos y obtiene que la pared está a 102 m.",
    },
    {
      statement:
        "Usar v = fλ para relacionar la velocidad, la frecuencia y la longitud de onda de un sonido.",
      evidence:
        "Para un sonido de 170 Hz que viaja a 340 m/s, el alumno obtiene una longitud de onda de 2 m.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["waves-basics"],
    check: [
      {
        id: "d1",
        question:
          "¿Cuál es la diferencia entre una onda transversal y una onda longitudinal?",
        answer:
          "En una onda transversal, la oscilación es perpendicular a la dirección de propagación. En una onda longitudinal, la oscilación va en la misma dirección que la propagación.",
        targets: ["waves-basics"],
      },
      {
        id: "d2",
        question: "¿Qué mide la frecuencia de una onda?",
        answer:
          "El número de oscilaciones completas por segundo, medido en hercios.",
        targets: ["waves-basics"],
      },
    ],
  },
  introduction: {
    hook: "El sonido de una campana que suena dentro de un frasco de vidrio se va apagando a medida que se extrae el aire. La campana sigue moviéndose, pero ya no hay nada que lleve la vibración hasta tu oído. El sonido es una onda de presión que se propaga en un medio, no una sustancia que viaja por sí sola. En el aire avanza a unos 340 m/s. El eco de una pared situada a 100 m vuelve en aproximadamente medio segundo.",
    why: "El sonido es el tema de ondas en el que el medio importa más. La frecuencia fija el tono, la amplitud fija el volumen y el medio fija la velocidad. Un eco convierte esa velocidad en una medida de distancia. Las ondas estacionarias en tubos y cuerdas explican las notas musicales. Esta lección conecta el modelo de partículas con las medidas.",
  },
  explanation: [
    {
      heading: "El sonido es una onda de presión longitudinal",
      paragraphs: [
        "Una fuente que vibra empuja y tira del aire que la rodea. Las partículas de aire se mueven de un lado a otro a lo largo de la misma línea en la que viaja el sonido. Los científicos llaman a esto una onda longitudinal. Las partículas se agrupan en unas zonas y se separan en otras. Las zonas donde se agrupan se llaman compresiones. Las zonas donde se separan se llaman rarefacciones. Las partículas no viajan de la campana a tu oído. Lo que hacen es pasar el empuje a las partículas vecinas. Por eso el sonido cruza una habitación sin que el aire llegue a tu oído.",
        "Un sonido necesita un material por el que propagarse. Ese material se llama medio. En el vacío no hay partículas que comprimir. Por eso una campana dentro de un frasco vacío no produce ningún sonido. La campana sigue vibrando, pero nada se lleva la vibración. La luz sí puede atravesar el vacío, y por eso las películas muestran explosiones silenciosas en el espacio. El modelo sencillo supone que el aire es continuo y que los cambios de presión son pequeños. Un gas muy tenue o un sonido muy fuerte necesitarían un modelo más cuidadoso.",
      ],
      taught: {
        paragraphs: [
          "Una fuente que vibra empuja y tira del aire que la rodea. Las partículas de aire se mueven de un lado a otro a lo largo de la misma línea en la que viaja el sonido. Los científicos llaman a esto una onda longitudinal.",
          "Las partículas se agrupan en unas zonas y se separan en otras. Las zonas donde se agrupan se llaman compresiones. Las zonas donde se separan se llaman rarefacciones.",
          "Las partículas no viajan de la campana a tu oído. Lo que hacen es pasar el empuje a las partículas vecinas. Por eso el sonido cruza una habitación sin que el aire llegue a tu oído.",
          "Un sonido necesita un material por el que propagarse. Ese material se llama medio. En el vacío no hay partículas que comprimir. Por eso una campana dentro de un frasco vacío no produce ningún sonido.",
          "La campana sigue vibrando, pero nada se lleva la vibración. La luz sí puede atravesar el vacío, y por eso las películas muestran explosiones silenciosas en el espacio. El modelo sencillo supone que el aire es continuo y que los cambios de presión son pequeños. Un gas muy tenue o un sonido muy fuerte necesitarían un modelo más cuidadoso.",
        ],
        keyTerms: ["onda longitudinal", "compresión", "rarefacción", "medio"],
        question: "¿Por qué no puede el sonido propagarse por el vacío?",
        choices: [
          {
            text: "Porque no hay partículas que lleven la vibración",
            correct: true,
            why: "El sonido es una onda mecánica; en el vacío no hay medio que comprimir ni que transmita la perturbación.",
          },
          {
            text: "Porque el sonido no es una onda",
            correct: false,
            why: "El sonido es una onda de presión longitudinal.",
          },
          {
            text: "Porque la luz viaja más rápido",
            correct: false,
            why: "La velocidad de la luz no influye; el sonido necesita un medio en cualquier caso.",
          },
          {
            text: "Porque el vacío está demasiado frío",
            correct: false,
            why: "La temperatura no es la causa; la causa es la ausencia de partículas.",
          },
        ],
        why: "El sonido necesita un medio porque lo transportan las vibraciones de las partículas.",
        rule: "El sonido es una onda de presión longitudinal y necesita un medio para propagarse.",
        quickGo: {
          prompt:
            "En una onda sonora en el aire, ¿cómo se mueven las partículas de aire?",
          choices: [
            {
              text: "De un lado a otro a lo largo de la dirección de propagación",
              correct: true,
              why: "El sonido es longitudinal, así que las partículas oscilan a lo largo de la línea que sigue la onda.",
            },
            {
              text: "De arriba abajo, perpendicularmente a la dirección de propagación",
              correct: false,
              why: "Eso describe una onda transversal, no el sonido en el aire.",
            },
            {
              text: "Desde la fuente hasta tu oído, recorriendo todo el camino",
              correct: false,
              why: "Las partículas transmiten el empuje; no recorren toda la distancia.",
            },
            {
              text: "No se mueven en absoluto",
              correct: false,
              why: "Las partículas vibran alrededor de su posición de reposo.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "La frecuencia es el tono y la amplitud es el volumen",
      paragraphs: [
        "La frecuencia es el número de veces que vibra el aire cada segundo. Se mide en hercios, que significa veces por segundo. Una frecuencia alta se oye como un tono agudo. Una frecuencia baja se oye como un tono grave. La mayoría de las personas oyen entre unos 20 Hz y 20 kHz. El límite superior de ese intervalo baja con la edad. El infrasonido está por debajo de lo que podemos oír. El ultrasonido está por encima. Ambos siguen siendo ondas sonoras y ambos se pueden medir.",
        "La amplitud es el tamaño del cambio de presión. Una amplitud mayor se oye como un sonido más fuerte. El volumen se mide en decibelios, en una escala que crece muy rápido. Una subida pequeña en decibelios puede suponer un gran aumento de energía. Si se duplica la amplitud, no se duplica la lectura en decibelios. El medio y su temperatura fijan la velocidad del sonido. En el aire a temperatura ambiente, el sonido viaja a unos 340 m/s. En el agua viaja más rápido y en el acero todavía más.",
      ],
      taught: {
        paragraphs: [
          "La frecuencia es el número de veces que vibra el aire cada segundo. Se mide en hercios, que significa veces por segundo. Una frecuencia alta se oye como un tono agudo. Una frecuencia baja se oye como un tono grave.",
          "La mayoría de las personas oyen entre unos 20 Hz y 20 kHz. El límite superior de ese intervalo baja con la edad. El infrasonido está por debajo de lo que podemos oír. El ultrasonido está por encima. Ambos siguen siendo ondas sonoras y ambos se pueden medir.",
          "La amplitud es el tamaño del cambio de presión. Una amplitud mayor se oye como un sonido más fuerte. El volumen se mide en decibelios, en una escala que crece muy rápido. Una subida pequeña en decibelios puede suponer un gran aumento de energía. Si se duplica la amplitud, no se duplica la lectura en decibelios.",
          "El medio y su temperatura fijan la velocidad del sonido. En el aire a temperatura ambiente, el sonido viaja a unos 340 m/s. En el agua viaja más rápido y en el acero todavía más.",
        ],
        keyTerms: ["frecuencia", "tono", "amplitud", "volumen", "decibelio"],
        question:
          "Un sonido se hace más fuerte, pero mantiene el mismo tono. ¿Qué ha cambiado?",
        choices: [
          {
            text: "La amplitud ha aumentado",
            correct: true,
            why: "El volumen lo fija la amplitud, así que un sonido más fuerte tiene mayor amplitud.",
          },
          {
            text: "La frecuencia ha aumentado",
            correct: false,
            why: "La frecuencia fija el tono. El tono no cambió, así que la frecuencia tampoco.",
          },
          {
            text: "La velocidad del sonido ha aumentado",
            correct: false,
            why: "La velocidad la fija el medio, no el volumen.",
          },
          {
            text: "La longitud de onda se ha duplicado",
            correct: false,
            why: "Un cambio de volumen es un cambio de amplitud, no de longitud de onda.",
          },
        ],
        why: "El volumen lo fija la amplitud y el tono lo fija la frecuencia.",
        rule: "La frecuencia fija el tono, la amplitud fija el volumen y el medio fija la velocidad.",
        quickGo: {
          prompt:
            "Una onda sonora tiene una frecuencia de 170 Hz y viaja a 340 m/s. ¿Cuál es su longitud de onda?",
          choices: [
            {
              text: "2 m",
              correct: true,
              why: "λ = v ÷ f = 340 m/s ÷ 170 Hz = 2 m.",
            },
            {
              text: "170 m",
              correct: false,
              why: "Hay que dividir la velocidad entre la frecuencia, no dejar la frecuencia como respuesta.",
            },
            {
              text: "340 m",
              correct: false,
              why: "Eso es la velocidad, no la longitud de onda.",
            },
            {
              text: "0.5 m",
              correct: false,
              why: "Eso divide la frecuencia entre la velocidad, al revés.",
            },
          ],
          why: "",
        },
      },
    },
    {
      heading: "Ecos y ondas estacionarias",
      paragraphs: [
        "Un eco es el reflejo del sonido en una superficie dura. El sonido viaja hasta la pared y vuelve. Si el recorrido de ida y vuelta tarda t segundos, el camino total es vt metros. La pared está a la mitad de esa distancia, así que d = vt/2. Una palmada que vuelve a los 0.6 s ha recorrido 204 m. La pared está a 102 m. El error habitual es olvidar el factor dos. Duplica la respuesta y coloca la pared demasiado lejos.",
        "El sonido se refleja en los extremos de un tubo o de una cuerda. Las ondas reflejadas pueden sumarse y formar una onda estacionaria. Una onda estacionaria tiene puntos que no se mueven, llamados nodos. También tiene puntos que se mueven más, llamados vientres. Un tubo abierto por los dos extremos encaja media longitud de onda en su nota más grave. Así que la longitud de onda es el doble de la longitud del tubo, y f = v/(2L). Un tubo cerrado por un extremo encaja un cuarto de longitud de onda. Los instrumentos reales no son tubos sencillos. Su forma y el extremo abierto desplazan un poco la nota.",
      ],
      taught: {
        paragraphs: [
          "Un eco es el reflejo del sonido en una superficie dura. El sonido viaja hasta la pared y vuelve. Si el recorrido de ida y vuelta tarda t segundos, el camino total es vt metros. La pared está a la mitad de esa distancia, así que d = vt/2.",
          "Una palmada que vuelve a los 0.6 s ha recorrido 204 m. La pared está a 102 m. El error habitual es olvidar el factor dos. Duplica la respuesta y coloca la pared demasiado lejos.",
          "El sonido se refleja en los extremos de un tubo o de una cuerda. Las ondas reflejadas pueden sumarse y formar una onda estacionaria. Una onda estacionaria tiene puntos que no se mueven, llamados nodos. También tiene puntos que se mueven más, llamados vientres.",
          "Un tubo abierto por los dos extremos encaja media longitud de onda en su nota más grave. Así que la longitud de onda es el doble de la longitud del tubo, y f = v/(2L). Un tubo cerrado por un extremo encaja un cuarto de longitud de onda. Los instrumentos reales no son tubos sencillos. Su forma y el extremo abierto desplazan un poco la nota.",
        ],
        keyTerms: ["eco", "onda estacionaria", "nodo", "vientre"],
        question:
          "Un eco vuelve a los 0.4 s. Si el sonido viaja a 340 m/s, ¿a qué distancia está el reflector?",
        choices: [
          {
            text: "68 m",
            correct: true,
            why: "d = v t / 2 = 340 × 0.4 / 2 = 68 m.",
          },
          {
            text: "136 m",
            correct: false,
            why: "Esa es la distancia de ida y vuelta. El reflector está a la mitad.",
          },
          {
            text: "340 m",
            correct: false,
            why: "Multiplica la velocidad por el tiempo y divide entre dos.",
          },
          {
            text: "34 m",
            correct: false,
            why: "Eso divide entre 4 en lugar de entre 2.",
          },
        ],
        why: "El tiempo del eco es de ida y vuelta, así que la distancia de ida es la mitad del camino total.",
        rule: "La distancia de un eco es d = vt/2 porque el sonido va hasta el reflector y vuelve.",
        quickGo: {
          prompt:
            "Un sonido tiene una frecuencia de 500 Hz y una longitud de onda de 0.68 m. ¿Cuál es su velocidad?",
          choices: [
            {
              text: "340 m/s",
              correct: true,
              why: "v = f λ = 500 Hz × 0.68 m = 340 m/s.",
            },
            {
              text: "500 m/s",
              correct: false,
              why: "Multiplica la frecuencia por la longitud de onda; no dejes la frecuencia como velocidad.",
            },
            {
              text: "0.68 m/s",
              correct: false,
              why: "Eso es la longitud de onda, no la velocidad.",
            },
            {
              text: "735 m/s",
              correct: false,
              why: "Eso divide la frecuencia entre la longitud de onda; hay que multiplicar.",
            },
          ],
          why: "",
        },
        formula: {
          notation: "d = vt/2",
          meaning:
            "d es la distancia de ida del eco en metros, v es la velocidad del sonido en metros por segundo y t es el tiempo de ida y vuelta en segundos.",
          example:
            "A 340 m/s y con un recorrido de ida y vuelta de 0.6 s, d = 340 × 0.6 ÷ 2 = 102 m.",
        },
      },
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "d es la distancia de ida del eco en metros; v es la velocidad del sonido en metros por segundo; t es el tiempo de ida y vuelta en segundos. La fórmula d = vt/2 dice que la distancia es igual a la velocidad por el tiempo total, dividido entre dos.",
      notation: "d = vt/2",
      caption:
        "A 340 m/s y con un recorrido de ida y vuelta de 0.6 s, la distancia total es 204 m, así que el reflector está a 102 m.",
    },
    {
      id: "r2",
      kind: "physics.equation",
      body:
        "v es la velocidad de la onda en metros por segundo; f es la frecuencia en hercios; λ es la longitud de onda en metros. La ecuación de onda dice que la velocidad es igual a la frecuencia por la longitud de onda para cualquier onda, incluido el sonido.",
      notation: "v = fλ",
      caption:
        "Un sonido de 170 Hz a 340 m/s tiene una longitud de onda de 2 m. Si se duplica la frecuencia, la longitud de onda se reduce a la mitad cuando la velocidad no cambia.",
    },
    {
      id: "r3",
      kind: "physics.units",
      body:
        "v es la velocidad en metros por segundo; f es la frecuencia en hercios; λ y d son la longitud de onda y la distancia en metros; t y s son el tiempo y los segundos; m son los metros. La clave muestra las unidades de las fórmulas.",
      notation: "v: m/s · f: Hz · λ: m · t: s · d: m",
      caption:
        "Hercio significa por segundo. Multiplicar hercios por metros da metros por segundo, así que las unidades de la ecuación de onda son coherentes.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Una palmada vuelve como eco a los 0.6 s. Si el sonido viaja a 340 m/s, ¿a qué distancia está la pared?",
      steps: [
        {
          move: "Usa distancia = velocidad × tiempo para el recorrido de ida y vuelta: 340 m/s × 0.6 s = 204 m.",
          why: "El sonido va hasta la pared y vuelve en el tiempo medido, así que el camino total es la velocidad por el tiempo.",
        },
        {
          move: "Divide la distancia total entre dos: 204 m / 2 = 102 m.",
          why: "La pared está en el punto de giro del recorrido, así que la distancia de ida es la mitad del camino total.",
        },
        {
          move: "La pared está a 102 m.",
          why: "El resultado es una distancia, así que va en metros. El tiempo medido era el de ida y vuelta, no el de ida.",
        },
      ],
      answer: "La pared está a 102 m.",
    },
    {
      id: "w2",
      prompt:
        "Una onda sonora tiene una frecuencia de 170 Hz y viaja a 340 m/s. Calcula su longitud de onda.",
      steps: [
        {
          move: "Reordena v = fλ para obtener λ = v/f.",
          why: "La longitud de onda es la incógnita. Al dividir la velocidad entre la frecuencia queda despejada.",
        },
        {
          move: "Sustituye λ = 340 m/s / 170 Hz.",
          why: "El hercio es por segundo, así que metros por segundo dividido entre por segundo da metros.",
        },
        {
          move: "λ = 2 m.",
          why: "La longitud de onda es la distancia entre compresiones consecutivas. Una frecuencia más baja daría una longitud de onda mayor a la misma velocidad.",
        },
      ],
      answer: "La longitud de onda es 2 m.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "El sonido puede propagarse por el vacío porque es una onda.",
      whyItFails:
        "El sonido es una onda mecánica que se transmite por la interacción entre partículas. En el vacío no hay partículas que comprimir, así que no hay medio que transporte la perturbación. No basta con ser una onda; importa el tipo de onda.",
      correction:
        "Pregúntate si la onda necesita un medio. Las ondas sonoras y las del agua sí lo necesitan; las ondas electromagnéticas, como la luz, no.",
      contrast: {
        wrong: "El sonido es una onda, así que viaja por el espacio.",
        right:
          "El sonido necesita un medio; en el vacío no hay nada que transporte la vibración.",
      },
    },
    {
      id: "m2",
      belief:
        "El tiempo de un eco se puede multiplicar directamente por la velocidad para obtener la distancia a la pared.",
      whyItFails:
        "El tiempo del eco corresponde al recorrido de ida y vuelta, así que el sonido ha recorrido el doble de la distancia a la pared. Usar el tiempo completo da el doble de la distancia correcta.",
      correction:
        "Divide entre dos la distancia de ida y vuelta, o divide el tiempo entre dos antes de multiplicar. Escribe d = vt/2 y deja visible el factor dos.",
      contrast: {
        wrong: "340 × 0.6 = 204 m hasta la pared",
        right: "340 × 0.6 / 2 = 102 m hasta la pared",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "¿Por qué no puede el sonido llegar de una campana a tu oído a través del vacío?",
      hint: "Piensa en lo que necesita la onda sonora para transmitir energía.",
      answer:
        "El sonido lo transportan las vibraciones de las partículas, y en el vacío no hay partículas que vibren.",
      feedback: {
        correct:
          "Has relacionado la necesidad de un medio con el modelo de partículas.",
        incorrect:
          "En el vacío no hay partículas, así que no hay medio que transporte las compresiones y rarefacciones de una onda sonora.",
      },
    },
    {
      id: "p2",
      prompt:
        "Un eco vuelve a los 0.4 s. Si el sonido viaja a 340 m/s, ¿a qué distancia está el reflector?",
      hint: "El sonido hace un recorrido de ida y vuelta, así que divide la distancia total entre dos.",
      answer: "340 × 0.4 / 2 = 68 m.",
      feedback: {
        correct: "Has dividido entre dos la distancia de ida y vuelta.",
        incorrect:
          "El camino total es 136 m, así que el reflector está a 68 m. Si se olvida dividir entre dos, la distancia sale el doble.",
      },
    },
    {
      id: "p3",
      prompt:
        "Un sonido tiene una frecuencia de 500 Hz y una longitud de onda de 0.68 m. ¿Cuál es su velocidad?",
      hint: "Reordena la ecuación de onda para que la velocidad sea la frecuencia por la longitud de onda y sustituye los dos valores.",
      answer: "v = 500 Hz × 0.68 m = 340 m/s.",
      feedback: {
        correct: "Has usado v = fλ y has mantenido las unidades.",
        incorrect:
          "La velocidad es 500 × 0.68 = 340 m/s. Dividir daría una longitud de onda o un periodo, no una velocidad.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Un eco vuelve a los 0.8 s. Si el sonido viaja a 340 m/s, ¿a qué distancia está la pared? Indica la unidad.",
      modelAnswer: "136 m",
      marking: [
        "Calcula la distancia de ida y vuelta como 340 × 0.8 = 272 m.",
        "La divide entre dos y obtiene 136 m con la unidad.",
      ],
      check: {
        accepted: ["136 m", "136m"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Un sonido de 250 Hz viaja a 340 m/s. ¿Cuál es su longitud de onda? Indica la unidad.",
      modelAnswer: "1.36 m",
      marking: [
        "Reordena v = fλ para obtener λ = v/f.",
        "Divide 340 entre 250 y obtiene 1.36 m con la unidad.",
      ],
      check: {
        accepted: ["1.36 m", "1.36m"],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Una nota suena más fuerte sin cambiar su tono. Indica qué magnitud de la onda ha aumentado y cuál se ha mantenido igual.\nDi qué ocurre con la longitud de onda. La velocidad en el aire no cambia.",
      modelAnswer:
        "La amplitud ha aumentado, y eso hace que el sonido sea más fuerte. La frecuencia se ha mantenido igual, así que el tono no cambia. Como la velocidad en el mismo aire no cambia y v = fλ, la longitud de onda tampoco cambia.",
      marking: [
        "Identifica la amplitud como la magnitud que ha aumentado.",
        "Identifica la frecuencia como constante, así que el tono no cambia.",
        "Indica que la longitud de onda se mantiene cuando la frecuencia y la velocidad no cambian.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explica por qué el sonido no puede propagarse por el vacío. Explica cómo un eco permite medir una distancia.\nDi por qué hay que dividir entre dos el tiempo medido.",
      modelAnswer:
        "El sonido es una onda longitudinal que se transmite por las vibraciones de las partículas, así que necesita un medio; en el vacío no hay partículas. Un eco es una reflexión, y el tiempo medido es el que tarda el sonido en ir hasta el reflector y volver. Por tanto, la distancia de ida es la velocidad por la mitad del tiempo, d = vt/2.",
      marking: [
        "Explica que el sonido necesita un medio con partículas.",
        "Describe el eco como una onda sonora reflejada.",
        "Usa el razonamiento de ida y vuelta para justificar que se divide el tiempo entre dos.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Un tubo abierto por los dos extremos mide 0.5 m de largo. La velocidad del sonido en el tubo es 340 m/s. Halla la frecuencia fundamental. Explica por qué el tubo suena sin necesidad de una cuerda. Indica una suposición.",
      whyItTransfers:
        "La lección usa la medición del eco y la ecuación de onda. El tubo introduce una onda estacionaria con una condición de contorno, así que el alumno debe relacionar la longitud de onda con la longitud del tubo antes de usar v = fλ.",
      answer:
        "En un tubo abierto por los dos extremos, la nota más grave tiene un vientre en cada extremo. Tiene un nodo en el centro. Por tanto, la longitud del tubo es media longitud de onda. Así que λ = 2L = 1.0 m. Entonces f = v/λ = 340/1.0 = 340 Hz. La columna de aire entra en resonancia porque las reflexiones en los extremos abiertos refuerzan ciertas frecuencias. El cálculo supone que la velocidad es 340 m/s en todo el tubo, que el tubo es uniforme y que las correcciones de extremo son despreciables.",
      marking: [
        "Relaciona la longitud de onda fundamental con el doble de la longitud del tubo.",
        "Usa v = fλ para obtener 340 Hz.",
        "Explica la resonancia e indica una suposición sobre el tubo o la velocidad.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "¿Por qué necesita el sonido un medio?",
      answer:
        "Lo transportan las vibraciones de las partículas, así que sin partículas no hay nada que transmita la perturbación.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "¿Qué determina la frecuencia de un sonido?",
      answer: "Su tono; una frecuencia más alta se oye como una nota más aguda.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "¿Cómo se calcula la distancia a un reflector a partir del tiempo de un eco?",
      answer: "Se usa d = vt/2, porque el sonido va y vuelve.",
      when: "month-later",
    },
  ],
  summary: [
    "¿Puedes explicar por qué el sonido necesita un medio?",
    "¿Puedes distinguir el tono del volumen usando la frecuencia y la amplitud?",
    "¿Puedes calcular la distancia de un eco con d = vt/2?",
    "¿Puedes usar v = f λ para hallar una longitud de onda o una velocidad?",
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
        "Alcance citado a partir del currículo publicado de Física de GCSE, ondas: sonido, ecos, frecuencia y resonancia.",
      reproduction: "none",
    },
  ],
  authors: [
    {
      author: "OpenMind curriculum team",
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

export const SPANISH_TITLE = "El sonido";
