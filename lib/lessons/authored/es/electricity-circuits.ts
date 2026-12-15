import type { AuthoredLesson } from "../../../lesson-contract";

// Borrador en español de España — Batch 45. Ningún profesor nativo de español
// ha revisado esta versión.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "electricity-circuits",
  version: "1.0.0",
  subject: "physics",
  curriculum: {
    reference: "GCSE Physics, electricidad: corriente, diferencia de potencial y resistencia",
    level: "Key Stage 3 a GCSE",
    note: "Alcance citado según el contenido publicado; no se reproduce texto de especificación.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Usar la relación entre diferencia de potencial, corriente y resistencia. Encontrar cualquiera de las tres magnitudes cuando se conocen las otras dos.",
      evidence:
        "Dada una fuente de doce voltios que impulsa tres amperios, el alumno despeja resistencia igual a tensión dividida por corriente y responde cuatro ohmios, con la unidad.",
    },
    {
      statement:
        "Predecir qué se comparte en un circuito en serie y en un circuito en paralelo. Decir si es la corriente o la diferencia de potencial. Justificar la predicción desde la conservación.",
      evidence:
        "El alumno dice que la corriente es la misma en todo punto de un circuito en serie porque la carga no se acumula, y que las diferencias de potencial se suman porque la energía por culombio se transfiere por etapas.",
    },
    {
      statement:
        "Explicar por qué una segunda bombilla en paralelo mantiene el mismo brillo. Explicar por qué una segunda bombilla en serie atenúa las dos.",
      evidence:
        "El alumno atribuye el caso en paralelo a que cada rama recibe toda la tensión de la fuente, y el caso en serie a que la tensión de la fuente se reparte entre dos resistencias.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["energy-conservation"],
    check: [
      {
        id: "d1",
        question: "¿Qué hace una batería con la carga que pasa por ella?",
        answer:
          "Le da energía a la carga. Cada culombio sale con más energía de la que tenía al entrar. Esa energía por culombio es la diferencia de potencial.",
        targets: ["energy-conservation"],
      },
      {
        id: "d2",
        question:
          "Una linterna usa veinte julios de energía en cuatro segundos. ¿Cuál es su potencia y qué significa el número?",
        answer:
          "Cinco vatios. Eso significa que se transfieren cinco julios de energía cada segundo.",
        targets: ["energy-conservation"],
      },
    ],
  },

  introduction: {
    hook:
      "Dos bombillas idénticas. Una batería. Conéctalas una detrás de otra. Las dos se ven más tenues. Ahora conéctalas una al lado de la otra. Da a cada bombilla su propio camino de vuelta a la batería. Las dos se ven tan brillantes como una bombilla sola.",
    why:
      "Las bombillas no cambiaron. La batería no cambió. Así que la diferencia debe estar en lo que recibe cada bombilla. Un circuito es una historia de energía contada en dos monedas. La carga fluye y nunca se agota. La energía por carga se entrega y se agota. Mantén esas dos ideas separadas y este tema es sencillo.",
  },

  explanation: [
    {
      heading: "La corriente es carga que pasa, no carga que se gasta",
      paragraphs: [
        "Un circuito es un camino cerrado para la carga. La corriente es la rapidez con que la carga pasa por un punto. Se mide en amperios. Un amperio es un culombio cada segundo. Un culombio es una cantidad grande de carga. La carga nunca se crea ni se pierde. Así que en un solo lazo, la misma carga pasa por todos los puntos. La corriente es la misma antes y después de la bombilla.",
        "Una bombilla no gasta corriente. Toma energía de la carga que pasa por ella. Por eso un amperímetro marca lo mismo en cualquier punto de un circuito en serie. Un amperímetro es el medidor que mide corriente. Las dos lecturas a cada lado de un componente no son un antes y un después. Si la corriente se gastara, la carga se acumularía dentro de la bombilla. Nada en la física permite eso.",
      ],
    },
    {
      heading: "La diferencia de potencial es energía por carga, y es lo que se reparte",
      paragraphs: [
        "La batería da a cada culombio cierta cantidad de energía. Cuando la carga pasa por un componente, parte de la energía sale como luz y calor. La diferencia de potencial en ese componente cuenta esa energía. Es la energía transferida por cada culombio que pasa. Su unidad es el voltio. Un voltio es un julio por culombio. Así que el número y su unidad forman parte de la respuesta.",
        "En un circuito en serie, la carga pasa por cada componente por turno. La energía por culombio se entrega por etapas. Por eso las diferencias de potencial se suman a la tensión (en Latinoamérica, voltaje) de la fuente. En un circuito en paralelo, cada rama se conecta directamente a la fuente. Cada rama recibe toda la energía por culombio. Por eso cada rama tiene toda la tensión de la fuente. La corriente se divide, porque la carga tiene más de un camino. Un voltímetro mide diferencia de potencial. Se conecta entre los extremos de un componente, no en serie con él.",
      ],
    },
    {
      heading: "La resistencia es la oposición que fija la corriente",
      paragraphs: [
        "La resistencia mide cuánto se opone un componente a la corriente. Su unidad es el ohmio. Para un componente a temperatura estable, la corriente es proporcional a la diferencia de potencial. Proporcional significa que una se duplica cuando la otra se duplica. La constante de esa relación es la resistencia. Así que diferencia de potencial igual a corriente multiplicada por resistencia. Despejar es la habilidad diaria. Resistencia es tensión dividida por corriente. Corriente es tensión dividida por resistencia.",
        "Esa regla supone que la temperatura sigue siendo la misma. Una bombilla de filamento se calienta mientras brilla. Su resistencia sube al calentarse. Por eso su gráfica de corriente frente a tensión se curva. La línea no es recta. Nombrar la suposición forma parte de usar la ecuación con honestidad. Algunos componentes rompen la suposición a propósito. Un termistor cambia la resistencia con la temperatura. Un diodo deja pasar la corriente en un solo sentido.",
      ],
    },
    {
      heading: "Serie y paralelo son consecuencias, no convenciones",
      paragraphs: [
        "En serie hay un solo camino. La corriente no tiene a dónde ir. Así que es la misma en todo el lazo. Las resistencias se suman, porque la carga es empujada por cada obstáculo por turno. En paralelo hay varios caminos. La corriente se reparte entre ellos. La resistencia total baja. Un camino nuevo hace más fácil que fluya la carga. Por eso un circuito en paralelo toma más corriente de la misma fuente.",
        "Las dos reglas vienen de los mismos dos hechos. La carga se conserva en un nodo. La energía por culombio se conserva a lo largo de un lazo. Un alumno que sabe deducir las reglas puede empezar una pregunta nueva. Esa pregunta puede ser una que nunca ha visto. Un alumno que memorizó «serie suma» no tiene a qué recurrir. Un circuito mixto necesita las dos reglas a la vez.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "physics.equation",
      body:
        "La relación entre diferencia de potencial, corriente y resistencia. Despeja antes de sustituir. Así la magnitud que quieres queda sola a la izquierda.",
      notation: "V = I R",
      caption:
        "V es la diferencia de potencial en voltios. I es la corriente en amperios. R es la resistencia en ohmios. La ecuación vale para un componente a temperatura constante.",
    },
    {
      id: "r2",
      kind: "physics.units",
      body:
        "Cada símbolo es una magnitud con unidad. La unidad es lo que hace comprobable una respuesta.",
      notation: "V en voltios (V) · I en amperios (A) · R en ohmios (Ω) · P en vatios (W)",
      caption:
        "Una respuesta «cuatro» no es una respuesta. Cuatro ohmios es una respuesta. Cuatro voltios sería otra afirmación sobre el circuito.",
    },
    {
      id: "r3",
      kind: "physics.model",
      body:
        "Dos circuitos lado a lado. En el circuito en serie, un camino pasa por las dos bombillas. La misma corriente pasa por cada bombilla. La tensión de la fuente se reparte entre ellas. En el circuito en paralelo, cada bombilla tiene su propia rama. Cada rama recibe toda la tensión de la fuente. La corriente se reparte entre las ramas.",
      notation: "serie: un camino · paralelo: dos ramas en la misma fuente",
      caption:
        "Las flechas importan. En serie la corriente tiene una sola ruta. En paralelo se divide en el nodo y se vuelve a juntar. La etiqueta de tensión se escribe en cada rama. No se escribe en todo el circuito.",
    },
    {
      id: "r4",
      kind: "physics.graph",
      body:
        "Corriente frente a diferencia de potencial, para una resistencia fija y para una bombilla de filamento. La resistencia da una recta que pasa por el origen. La curva de la bombilla sube al calentarse. Su resistencia sube con ella.",
      notation: "resistencia: recta por el origen · bombilla: curva que se inclina y luego se aplana",
      caption:
        "La pendiente de la recta es uno dividido por la resistencia. Pendiente es la inclinación. La curva no es un error. La suposición de temperatura constante ha dejado de cumplirse.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Una fuente de doce voltios impulsa una corriente de tres amperios por una resistencia. Calcula su resistencia.",
      steps: [
        {
          move: "Escribe la ecuación. Despeja la magnitud pedida: R = V / I.",
          why:
            "La pregunta da V e I. Pide R. Así que R debe quedar solo antes de poner números. Sustituir primero y despejar después es donde empiezan los errores.",
        },
        {
          move: "Sustituye los valores: R = 12 / 3.",
          why:
            "Doce voltios y tres amperios ya están en las unidades correctas. Así que no hace falta convertir. Escribir las unidades junto a los números muestra qué significa la división.",
        },
        {
          move: "Calcula e indica la unidad: R = 4 Ω.",
          why:
            "Voltios divididos por amperios dan ohmios. Un cuatro solo no dice qué unidad es. Podría ser cuatro ohmios, cuatro voltios o cuatro amperios.",
        },
      ],
      answer: "4 Ω",
    },
    {
      id: "w2",
      prompt:
        "Dos resistencias de seis ohmios se conectan en serie a una fuente de doce voltios. Calcula la corriente del circuito y la diferencia de potencial en cada resistencia.",
      steps: [
        {
          move: "Calcula la resistencia total: R = 6 + 6 = 12 Ω.",
          why:
            "En serie la carga pasa por las dos resistencias por turno. Así que los dos obstáculos se suman. La misma corriente pasa por cada una.",
        },
        {
          move: "Despeja la corriente en V = I R. Luego I = V / R = 12 / 12.",
          why:
            "La tensión de la fuente actúa sobre toda la combinación en serie. Así que la resistencia total es el divisor correcto para la corriente total.",
        },
        {
          move: "Calcula: I = 1 A. Luego calcula cada diferencia de potencial: V = I R = 1 × 6.",
          why:
            "La corriente es la misma en las dos resistencias. Así que cada una lleva un amperio. Cada diferencia de potencial es seis voltios. Las dos suman los doce voltios de la fuente. Esa suma es la comprobación del balance de energía.",
        },
      ],
      answer: "1 A, con 6 V en cada resistencia",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "La corriente se gasta mientras recorre el circuito. Así que la bombilla usa parte de ella.",
      whyItFails:
        "La carga se conserva. Si una bombilla gastara corriente, la carga tendría que acumularse dentro de ella. Nada en la física permite eso. Lo que la bombilla toma es energía, no carga. Así que la corriente después de la bombilla es igual a la corriente antes de ella.",
      correction:
        "Mantén separadas las dos monedas. La carga circula por el lazo y nunca se agota. La energía por carga se entrega en cada componente. Un amperímetro marca el mismo valor en todo un circuito en serie. La lectura del voltímetro es la que cambia.",
      contrast: {
        wrong: "la corriente después de la bombilla es menor porque la bombilla usó parte de ella",
        right: "la corriente es la misma; la bombilla transfirió energía de la carga que pasó por ella",
      },
    },
    {
      id: "m2",
      belief: "La tensión es la misma en todo lugar de un circuito en serie.",
      whyItFails:
        "La diferencia de potencial es energía transferida por culombio. En un circuito en serie cada culombio pasa por cada componente por turno. Supón que cada componente tomara toda la tensión de la fuente. Entonces la carga ganaría energía que nunca recibió. Por eso las diferencias de potencial deben sumar la tensión de la fuente.",
      correction:
        "En serie la corriente es la misma en todo lugar. Las diferencias de potencial se suman. En paralelo la diferencia de potencial es la misma en cada rama. Las corrientes se suman. Las dos reglas son imágenes especulares una de la otra.",
      contrast: {
        wrong: "serie: 12 V en cada una de dos bombillas",
        right: "serie: 6 V en cada una de dos bombillas iguales, sumando 12 V",
      },
    },
    {
      id: "m3",
      belief: "Añadir una segunda bombilla en paralelo hace más difícil empujar corriente. Así que las dos se atenúan.",
      whyItFails:
        "Una rama en paralelo da a la carga otra ruta. Eso facilita el flujo, no lo dificulta. La resistencia total baja, así que la fuente entrega más corriente. Cada rama sigue conectada directamente a la fuente. Así que cada bombilla mantiene toda la tensión y sigue tan brillante como antes.",
      correction:
        "En serie las resistencias se suman. Cada componente comparte la tensión, así que las dos se atenúan. En paralelo cada rama recibe toda la tensión de la fuente. El brillo no cambia y la batería entrega más corriente total.",
      contrast: {
        wrong: "paralelo: dos bombillas comparten 12 V, así que cada una recibe 6 V",
        right: "paralelo: cada rama recibe 12 V y las corrientes se suman",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Una resistencia de ocho ohmios lleva una corriente de dos amperios. ¿Cuál es la diferencia de potencial en sus extremos?",
      hint: "Se pide V, y la ecuación ya tiene V solo a la izquierda.",
      answer: "16 V",
      feedback: {
        correct:
          "Sustituiste en V = I R y conservaste la unidad: dos amperios por ocho ohmios son dieciséis voltios.",
        incorrect:
          "Comprueba qué magnitud calculaste. Dividir en vez de multiplicar daría un cuarto, una respuesta parecida a una resistencia para una pregunta de tensión.",
      },
    },
    {
      id: "p2",
      prompt:
        "Tres bombillas idénticas se conectan en serie a una fuente de doce voltios. ¿Cuál es la diferencia de potencial en cada bombilla y qué corriente circula si cada una tiene resistencia de cuatro ohmios?",
      hint:
        "La tensión de la fuente se reparte por igual porque las bombillas son idénticas. Calcula primero la resistencia total y después la corriente.",
      answer: "4 V en cada bombilla y una corriente de 1 A",
      feedback: {
        correct:
          "Doce voltios repartidos entre tres bombillas idénticas son cuatro voltios en cada una, y doce voltios en doce ohmios son un amperio.",
        incorrect:
          "Si diste doce voltios a cada bombilla, las diferencias de potencial sumarían treinta y seis voltios con una fuente de doce voltios. En serie las tensiones se reparten y la corriente es común.",
      },
    },
    {
      id: "p3",
      prompt:
        "Dos bombillas se conectan en paralelo a una fuente de seis voltios. Cada una tiene resistencia de tres ohmios. Calcula la corriente en cada rama. Después calcula la corriente total de la fuente.",
      hint:
        "Cada rama está conectada directamente a la fuente, así que cada rama recibe los seis voltios completos. Calcula primero una rama.",
      answer: "2 A en cada rama, así que 4 A en total",
      feedback: {
        correct:
          "Cada rama recibió los seis voltios completos y tomó dos amperios, y las corrientes se suman en el nodo porque la carga se conserva.",
        incorrect:
          "Si dividiste la tensión entre las ramas, trataste un circuito en paralelo como si fuera en serie. Cada rama está conectada directamente a la fuente.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explica por qué una segunda bombilla en paralelo no atenúa la primera. Explica por qué una segunda bombilla en serie sí las atenúa.",
      modelAnswer:
        "En paralelo, cada rama se conecta directamente a la fuente. Así que cada bombilla recibe toda la diferencia de potencial de la fuente. Cada bombilla transfiere la misma energía por culombio que antes. La fuente entrega más corriente total porque hay dos rutas. En serie hay una sola ruta. La carga pasa por las dos bombillas. La diferencia de potencial de la fuente se reparte entre ellas. Cada bombilla transfiere menos energía por culombio. Así que las dos quedan más tenues.",
      marking: [
        "Afirma que cada rama en paralelo recibe toda la diferencia de potencial de la fuente.",
        "Afirma que en serie la diferencia de potencial se reparte entre los componentes.",
        "Relaciona la diferencia de potencial en una bombilla con la energía transferida por culombio, y por tanto con el brillo.",
        "Explica el cambio de corriente total en el caso paralelo como una ruta adicional, no como un cambio en cada rama.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Una fuente de doce voltios se conecta a una combinación en serie de una resistencia de cuatro ohmios y una resistencia de ocho ohmios. Calcula la corriente y la diferencia de potencial en cada resistencia.",
      modelAnswer:
        "La resistencia total es doce ohmios. Así que la corriente es un amperio. La resistencia de cuatro ohmios recibe cuatro voltios. La resistencia de ocho ohmios recibe ocho voltios. Cuatro y ocho suman los doce voltios de la fuente.",
      marking: [
        "Suma las resistencias para una combinación en serie.",
        "Usa I = V / R con la resistencia total para obtener un amperio.",
        "Usa V = I R en cada resistencia por separado para obtener cuatro voltios y ocho voltios, y comprueba que suman la tensión de la fuente.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt:
        "Una fuente de 12 V se conecta a una resistencia de 4 Ω. Responde las tres partes, mostrando el cálculo de cada una.",
      modelAnswer:
        "Parte (a): I = V ÷ R = 12 ÷ 4 = 3 A. Parte (b): V = I R = 0.50 × 4 = 2 V. Parte (c): Q = I t = 3 × 20 = 60 C.",
      marking: [
        "Usa corriente = tensión ÷ resistencia en la parte (a).",
        "Da 3 A con la unidad amperio en la parte (a).",
        "Usa tensión = corriente × resistencia en la parte (b).",
        "Da 2 V con la unidad voltio en la parte (b).",
        "Usa carga = corriente × tiempo en la parte (c).",
        "Da 60 C con la unidad culombio en la parte (c).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Calcula la corriente que pasa por la resistencia. Da tu respuesta en A.",
            marks: 2,
            answer: 3,
            unit: "A",
            unitRequired: true,
            accepted: ["3 A", "3A"],
            method: {
              id: "a:M1",
              marks: 1,
              prompt: "Muestra el cálculo que usaste",
              accept: ["12 / 4", "12 ÷ 4", "12/4", "12 ÷ 4 = 3"],
              label: "tensión ÷ resistencia",
            },
            explanation:
              "La corriente es la tensión dividida por la resistencia. Así que 12 V ÷ 4 Ω = 3 A. La unidad amperio pertenece a la respuesta. La corriente es la magnitud calculada, no la tensión.",
          },
          {
            id: "b",
            prompt: "La corriente cambia a 0.50 A. Calcula la diferencia de potencial en la misma resistencia. Da tu respuesta en V.",
            marks: 2,
            answer: 2,
            unit: "V",
            unitRequired: true,
            accepted: ["2 V", "2V", "2.0 V"],
            method: {
              id: "b:M1",
              marks: 1,
              prompt: "Muestra el cálculo que usaste",
              accept: ["0.5 × 4", "0.50 × 4", "0.5*4", "0.50*4", "0.5 x 4", "0.50 x 4"],
              label: "corriente × resistencia",
            },
            explanation:
              "La diferencia de potencial es la corriente multiplicada por la resistencia. Así que 0.50 A × 4 Ω = 2 V. Una corriente menor da una diferencia de potencial menor en la misma resistencia. Es la relación proporcional que describe la ecuación.",
          },
          {
            id: "c",
            prompt: "La corriente de 3 A circula durante 20 s. Calcula la carga transferida. Da tu respuesta en C.",
            marks: 2,
            answer: 60,
            unit: "C",
            unitRequired: true,
            accepted: ["60 C", "60C"],
            method: {
              id: "c:M1",
              marks: 1,
              prompt: "Muestra el cálculo que usaste",
              accept: ["3 × 20", "3*20", "3 x 20", "3 × 20 = 60"],
              label: "corriente × tiempo",
            },
            explanation:
              "La carga es la corriente multiplicada por el tiempo. Así que 3 A × 20 s = 60 C. Multiplicar por el tiempo suma la carga que pasa cada segundo. Por eso la respuesta es carga total, no una tasa.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "diagram",
      prompt:
        "Relaciona cada componente del circuito con su posición en el dibujo.",
      modelAnswer:
        "La batería son las dos líneas paralelas a la izquierda. La resistencia es el rectángulo del cable superior. El amperímetro es el círculo marcado A a la derecha. El cable de conexión es la línea que une los componentes.",
      marking: [
        "Reconoce el símbolo de la batería.",
        "Reconoce el símbolo de la resistencia.",
        "Reconoce el símbolo del amperímetro.",
        "Reconoce un cable de conexión.",
      ],
      diagram: {
        width: 380,
        height: 190,
        caption:
          "Un circuito rectangular. La batería está en el cable de la izquierda. La resistencia está en el cable superior. El amperímetro, marcado A, está en el cable de la derecha. La posición 1 marca la batería en el cable de la izquierda. La posición 2 marca la resistencia en el cable superior. La posición 3 marca el amperímetro, marcado A, en el cable de la derecha. La posición 4 marca un cable de conexión en el cable superior.",
        shapes: [
          { kind: "line", x1: 40, y1: 40, x2: 340, y2: 40 },
          { kind: "line", x1: 340, y1: 40, x2: 340, y2: 140 },
          { kind: "line", x1: 340, y1: 140, x2: 40, y2: 140 },
          { kind: "line", x1: 40, y1: 140, x2: 40, y2: 40 },
          { kind: "line", x1: 28, y1: 78, x2: 52, y2: 78 },
          { kind: "line", x1: 32, y1: 92, x2: 48, y2: 92 },
          { kind: "rect", x: 160, y: 31, width: 60, height: 18 },
          { kind: "circle", cx: 340, cy: 90, r: 16 },
          { kind: "text", x: 335, y: 96, text: "A", size: 15 },
        ],
        targets: [
          { id: "battery", x: 16, y: 85 },
          { id: "resistor", x: 190, y: 22 },
          { id: "ammeter", x: 365, y: 120 },
          { id: "wire", x: 100, y: 40 },
        ],
        labels: [
          { id: "l1", text: "Batería: el componente que proporciona la diferencia de potencial", targetId: "battery" },
          { id: "l2", text: "Resistencia: el componente que se opone a la corriente", targetId: "resistor" },
          { id: "l3", text: "Amperímetro: el medidor que mide corriente", targetId: "ammeter" },
          { id: "l4", text: "Cable de conexión: el camino que lleva la carga por el circuito", targetId: "wire" },
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un coche tiene dos bombillas de faro idénticas. Con las dos conectadas, la batería entrega más corriente que con una. Un alumno dice que eso demuestra que la segunda bombilla está usando energía extra que la primera ya no recibe. Usa las reglas del paralelo para explicar qué ocurre. Explica por qué la primera bombilla no resulta afectada.",
      whyItTransfers:
        "El contexto es un vehículo, no un circuito dibujado, y la explicación equivocada es plausible porque la corriente total sí aumenta. El alumno debe separar la magnitud de la rama de la magnitud de la fuente, que es el mismo razonamiento en un contexto sin diagrama.",
      answer:
        "Las bombillas están en paralelo, así que cada rama recibe toda la tensión de la batería y toma la misma corriente que tomaba sola. La batería entrega más corriente total porque hay dos ramas, no porque la primera bombilla haya perdido algo. La energía por culombio en la primera bombilla no cambió, así que su brillo no cambió.",
      marking: [
        "Identifica la conexión en paralelo y afirma que cada rama recibe toda la tensión de la fuente.",
        "Distingue la corriente total de la corriente de la rama.",
        "Concluye que la diferencia de potencial de la primera bombilla, y por tanto su brillo, no cambia.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "Una resistencia de dos ohmios y una de seis ohmios están en paralelo a una fuente de doce voltios. ¿Cuál es la corriente en cada rama?",
      answer: "Seis amperios en la rama de dos ohmios y dos amperios en la rama de seis ohmios.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Explica, en términos de energía por culombio, qué significa una lectura de seis voltios en un voltímetro conectado a una bombilla.",
      answer:
        "Se transfieren seis julios de energía de la carga al entorno de la bombilla por cada culombio de carga que pasa por ella, como luz y calor.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "La gráfica corriente-tensión de una bombilla de filamento se curva hacia arriba. ¿Qué dice eso sobre su resistencia al calentarse y qué suposición de V = I R ha dejado de cumplirse?",
      answer:
        "La resistencia sube al calentarse el filamento, así que la gráfica no es una recta. La suposición de temperatura constante ha dejado de cumplirse.",
      when: "month-later",
    },
  ],

  summary: [
    "La carga se conserva y fluye. La energía por carga se transfiere. Corriente y diferencia de potencial son esas dos ideas medidas.",
    "En serie la corriente es la misma en todo lugar. Las diferencias de potencial se suman. En paralelo la diferencia de potencial es la misma en cada rama. Las corrientes se suman.",
    "V = I R vale para un componente a temperatura constante. La unidad forma parte de la respuesta.",
    "El brillo sigue la energía transferida por culombio. Esa es la diferencia de potencial en la bombilla.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Los circuitos se describen como componentes conectados en orden de lectura, con la etiqueta de tensión de cada rama anunciada antes de los componentes a los que pertenece.",
    },
    {
      need: "low-vision",
      alternative:
        "El modelo del circuito puede verse a escala grande con flechas de alto contraste, y cada valor también se imprime como texto junto al diagrama.",
    },
    {
      need: "dyslexia",
      alternative:
        "Las dos reglas del circuito se dan como un par de frases cortas, y los ejemplos resueltos siguen siempre la misma secuencia: despejar, sustituir, unidad.",
    },
    {
      need: "motor",
      alternative:
        "No se requiere interacción: los casos en paralelo y en serie se muestran lado a lado en vez de que el alumno los construya.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Escrito para OpenMind.",
      reproduction: "none",
      note: "Todas las explicaciones, ejemplos, práctica y evaluaciones de esta lección son originales de OpenMind.",
    },
    {
      sourceId: "gcse-physics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Alcance citado según el contenido publicado de física del GCSE para electricidad.",
      reproduction: "none",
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
      translator:
        "OpenMind research-based Spanish draft; awaiting native Spanish teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
