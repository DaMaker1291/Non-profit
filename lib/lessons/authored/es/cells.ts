import type { AuthoredLesson } from "../../../lesson-contract";

// Spanish draft of the cell biology lesson. The structure, IDs, figures,
// numbers and original accepted answers are unchanged.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "cells",
  version: "1.0.0",
  subject: "biology",
  curriculum: {
    reference: "Biología de secundaria y bachillerato, biología celular: estructura de la célula, células especializadas y superficie",
    level: "Educación Secundaria a Bachillerato",
    note: "Alcance citado a partir del contenido curricular publicado; no se reproduce texto de la especificación.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Nombra las estructuras que comparten las células animales. Di qué hace cada una por la célula. No solo la etiquetes.",
      evidence:
        "El alumno describe la membrana como la frontera que controla lo que entra y sale, el citoplasma como el lugar donde ocurren las reacciones, el núcleo como el almacén del material genético y las mitocondrias como el lugar donde se libera energía de la glucosa.",
    },
    {
      statement:
        "Explica cómo la forma de una célula especializada la ayuda a hacer un trabajo.",
      evidence:
        "Para una célula de pelo radical, el alumno relaciona la larga prolongación con una superficie mayor y, por tanto, con una velocidad mayor de absorción de agua e iones minerales.",
    },
    {
      statement:
        "Explica por qué la mayoría de las células son pequeñas. Usa la relación entre superficie y volumen.",
      evidence:
        "El alumno afirma que, cuando una célula crece, su volumen aumenta más deprisa que su superficie, así que la membrana ya no puede aportar oxígeno suficiente ni retirar residuos suficientes para toda la célula.",
    },
  ],

  priorKnowledge: {
    conceptIds: [],
    check: [
      {
        id: "d1",
        question: "¿Cuál es la unidad más pequeña de la que está hecho un ser vivo?",
        answer:
          "La célula. Algunos seres vivos son una sola célula. Todo ser vivo más grande está formado por muchas células que trabajan juntas.",
        targets: ["cells"],
      },
      {
        id: "d2",
        question:
          "Una casa tiene paredes, habitaciones y un sistema de calefacción. ¿Qué parte de una célula se parece a la pared? ¿Qué parte se parece al sistema de calefacción?",
        answer:
          "La membrana celular se parece a la pared. Separa el interior del exterior. Las mitocondrias se parecen al sistema de calefacción. Liberan energía.",
        targets: ["cells"],
      },
    ],
  },

  introduction: {
    hook:
      "Rómpete la piel. La herida se cierra en pocos días. No se añade nada desde fuera. Las células del borde del corte se dividen y llenan el hueco. Una célula puede hacer esto porque es un taller que puede copiarse a sí mismo. Un corte en un tallo de planta cura del mismo modo. También un rasguño en una escama de pez y una herida en una hoja.",
    why:
      "Una célula es la unidad más pequeña que puede realizar todos los procesos de la vida. Toma materia. Libera energía. Construye moléculas. Copia sus propias instrucciones. Casi todas las preguntas de biología preguntan qué está haciendo una célula. Por eso importan las partes de dentro. Una lista de nombres no es una explicación. Cada parte existe por un trabajo. La forma de una célula es prueba del trabajo que hace.",
  },

  explanation: [
    {
      heading: "Una célula es una frontera alrededor de un taller químico",
      paragraphs: [
        "Toda célula está envuelta por una membrana. Una membrana es una capa fina. Separa el interior del exterior. También controla lo que pasa a través. Ese control es la parte importante. Una pared lisa no dejaría entrar ni salir nada. La célula no podría tomar glucosa ni oxígeno. No podría eliminar los residuos que produce. Dentro de la membrana está el citoplasma. Es una disolución acuosa. Allí ocurren la mayoría de las reacciones de la célula. El citoplasma también contiene el material genético. Ese material lleva las instrucciones para construir y hacer funcionar la célula. Cada parte dentro de una célula con su propio trabajo se llama orgánulo (en México, organelo).",
        "Las células animales guardan su material genético dentro de un núcleo. También contienen mitocondrias. Son los lugares donde se libera energía de la glucosa. Esa liberación ocurre durante la respiración. Las células vegetales tienen las mismas partes básicas. Añaden tres más. Cada añadido responde a un problema que tiene una planta. Un animal no tiene ese problema. Una planta no puede moverse para buscar luz o agua. No puede usar un esqueleto para mantenerse erguida.",
      ],
    },
    {
      heading: "Las células vegetales añaden tres estructuras, cada una por un motivo",
      paragraphs: [
        "Una célula vegetal tiene una pared celular fuera de su membrana. La pared está hecha de celulosa. La celulosa es un material resistente. Esa resistencia permite a una planta mantenerse erguida sin huesos. La membrana sigue allí, dentro de la pared. Sigue controlando lo que entra. Por eso una célula vegetal no es simplemente una caja. Cuando una célula vegetal toma agua, la vacuola se hincha. Empuja la membrana contra la pared. Esa presión mantiene firme un tallo blando en lugar de caído.",
        "Los cloroplastos contienen clorofila. La clorofila es un pigmento verde. Toma la luz. La planta fabrica después glucosa a partir de dióxido de carbono y agua. Una célula radical no tiene cloroplastos. Ninguna luz llega bajo tierra. Por eso la planta depende de sus hojas para obtener azúcar. La vacuola permanente almacena agua y sustancias disueltas. Permanece en la célula, a diferencia de una pequeña gota temporal. Cada una de estas estructuras es prueba de la forma de vida de la planta.",
      ],
    },
    {
      heading: "La especialización es una forma que hace un trabajo",
      paragraphs: [
        "La mayoría de las células de un organismo grande están especializadas. Eso significa que su forma y sus partes sirven para una tarea. Un glóbulo rojo tiene una depresión en cada lado. Esa forma se llama bicóncava. Le da a la célula una superficie grande para su volumen. Así puede tomar y liberar oxígeno deprisa. La célula también pierde su núcleo al madurar. Eso deja más espacio para la hemoglobina. La hemoglobina es el pigmento que transporta el oxígeno. Sin núcleo la célula no puede dividirse ni repararse. Vive unos cuatro meses.",
        "Una célula de pelo radical tiene una prolongación larga y fina hacia el suelo. La prolongación aumenta la superficie de la célula. Así el agua y los iones minerales cruzan la membrana más deprisa. Un espermatozoide tiene una cola para moverse. También tiene muchas mitocondrias. Esas mitocondrias liberan la energía que necesita el movimiento. Una célula nerviosa es larga. Una sola célula puede llevar una señal muy lejos. En todos los casos la forma no es decoración. Es la forma física del trabajo. Los iones minerales también pueden entrar por transporte activo. El transporte activo es movimiento que usa energía, no difusión. Puede empujar una sustancia contra un gradiente. Un gradiente es una diferencia de concentración.",
      ],
    },
    {
      heading: "Por qué las células siguen siendo pequeñas",
      paragraphs: [
        "Cuando una célula crece, su volumen aumenta mucho más deprisa que su superficie. El volumen crece con el cubo de una longitud. El área crece con el cuadrado de una longitud. Una célula que duplica su anchura tiene ocho veces el volumen. Solo tiene cuatro veces la membrana. El oxígeno y la glucosa entran por la membrana. Los residuos salen por el mismo camino. Una célula grande no puede abastecer su interior con suficiente rapidez. Una membrana mejor no arreglaría eso.",
        "Por eso un organismo grande está formado por muchas células pequeñas. Unas pocas células enormes no funcionarían. Las células que necesitan un intercambio rápido tienen forma para añadir superficie. Son aplanadas, alargadas o plegadas. Una célula de pelo radical es pequeña, pero tiene una larga prolongación. Gana superficie sin ganar mucho volumen. El revestimiento del intestino delgado funciona igual. Tiene proyecciones en forma de dedo en lugar de un tubo liso.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "biology.structure-function",
      body:
        "Una célula animal tiene una membrana que controla lo que entra y sale. El citoplasma es donde ocurren las reacciones. El núcleo contiene las instrucciones genéticas. Las mitocondrias liberan energía de la glucosa. Los ribosomas ensamblan proteínas. Cada parte tiene un trabajo en lugar de un nombre, para que la lista signifique algo.",
      notation: "membrana · citoplasma · núcleo · mitocondrias · ribosomas",
      caption:
        "La membrana es la frontera. No es la pared de una habitación, porque elige qué cruza. Una célula que perdiera ese control se llenaría de lo que la rodea. También perdería las sustancias que necesita.",
    },
    {
      id: "r2",
      kind: "biology.process",
      body:
        "El oxígeno entra en una célula porque su concentración fuera es mayor que dentro. Por eso se difunde a favor de ese gradiente. El dióxido de carbono sale por el mismo motivo al revés. La respiración lo produce más deprisa de lo que se usa.",
      notation: "oxígeno: alto fuera → bajo dentro · dióxido de carbono: alto dentro → bajo fuera",
      caption:
        "La difusión necesita una diferencia de concentración. También necesita un camino corto. Una célula aplanada conserva las dos cosas. Por eso la forma de un glóbulo rojo forma parte de su función. No es un accidente del dibujo.",
    },
    {
      id: "r3",
      kind: "biology.structure-function",
      body:
        "Una célula de pelo radical es larga y fina. Esta forma le da una gran superficie en contacto con el suelo. Esa gran área permite que el agua y los iones minerales crucen más deprisa. Una célula corta y redonda del mismo volumen no podría lograrlo.",
      notation: "prolongación larga → gran superficie → absorción más rápida",
      caption:
        "La prolongación añade poco al volumen de la célula. Por eso casi toda la ganancia está en la superficie. Un radiador hace el mismo intercambio. Está construido con aletas por el mismo motivo.",
    },
    {
      id: "r4",
      kind: "biology.structure-function",
      body:
        "Una célula vegetal tiene una pared de celulosa fuera de su membrana. La pared es resistente a la tensión. Esa resistencia permite a la célula mantener su forma. También permite a la planta mantenerse erguida sin esqueleto. La vacuola empuja la membrana contra la pared, así que el tejido sigue firme.",
      notation: "pared celular: celulosa · vacuola: almacén de agua y turgencia",
      caption:
        "Una planta que ha perdido agua se marchita. Sus vacuolas se han encogido. La membrana ya no está apretada contra la pared. La pared sigue allí. Por eso la planta no se derrumba del todo.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Una célula de pelo radical tiene una prolongación larga y fina hacia el suelo. Explica cómo esta forma ayuda a la planta a absorber agua e iones minerales.",
      steps: [
        {
          move:
            "Nombra primero el trabajo de la célula. Absorbe agua e iones minerales del suelo.",
          why:
            "La forma no significa nada sin el trabajo. Sin el trabajo, la prolongación es solo un rasgo que memorizar.",
        },
        {
          move:
            "Relaciona la prolongación con la superficie. La forma larga y fina da una gran superficie de membrana en contacto con el suelo.",
          why:
            "La absorción ocurre a través de la membrana. Por eso la velocidad depende de cuánta membrana está expuesta. Una prolongación más larga expone más membrana para casi el mismo volumen.",
        },
        {
          move:
            "Relaciona la superficie con la velocidad. Más superficie significa que más agua e iones cruzan cada segundo.",
          why:
            "La difusión y el transporte activo dependen del área disponible. La forma no cambia el suelo ni la necesidad de la planta. Cambia la rapidez con que la materia puede cruzar.",
        },
      ],
      answer:
        "La larga prolongación da a la célula una gran superficie en contacto con el suelo. Así el agua y los iones minerales pueden cruzar la membrana más deprisa. Una célula corta y redonda no podría hacerlo.",
    },
    {
      id: "w2",
      prompt:
        "Un glóbulo rojo no tiene núcleo. Un estudiante dice que eso significa que no puede ser una célula viva. Evalúa la afirmación del estudiante.",
      steps: [
        {
          move:
            "Di qué hace normalmente el núcleo. Contiene las instrucciones genéticas y controla la célula.",
          why:
            "La afirmación depende de para qué sirve el núcleo. Una célula sin núcleo ha perdido algo importante. Por eso la afirmación no es absurda.",
        },
        {
          move:
            "Explica qué gana la célula. Tiene más espacio para la hemoglobina, así que cada célula transporta más oxígeno.",
          why:
            "La pérdida es un intercambio, no un fallo. Una célula llena de hemoglobina transporta más oxígeno por célula. Ese es el trabajo para el que existe.",
        },
        {
          move:
            "Concluye que sigue siendo una célula viva, pero especializada y que no puede dividirse.",
          why:
            "Sigue realizando la respiración y otras reacciones. Por eso está viva según la misma prueba que otras células. No puede repararse ni dividirse. Por eso el cuerpo sigue fabricando glóbulos nuevos a partir de células madre. Una célula madre no está especializada. Puede dividirse y convertirse en otro tipo de célula.",
        },
      ],
      answer:
        "La afirmación es incorrecta. La célula está viva, porque sigue realizando reacciones como la respiración. Pero perdió su núcleo a cambio de más hemoglobina. Por eso no puede dividirse y dura solo unos cuatro meses.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Una célula vegetal tiene pared celular en lugar de membrana.",
      whyItFails:
        "La pared está fuera de la membrana. No la sustituye. La membrana sigue allí y sigue controlando lo que entra y sale. Una célula con solo pared sería una caja abierta. La pared da resistencia. La membrana da control.",
      correction:
        "Dibuja la pared como una capa exterior. Dibuja la membrana como una capa interior separada. Después pregunta qué hace cada una. Resistencia y selección son trabajos distintos, así que una célula vegetal necesita las dos.",
      contrast: {
        wrong: "la pared es la cubierta exterior, así que la membrana no hace falta",
        right: "la pared está fuera de la membrana; la membrana sigue controlando lo que cruza",
      },
    },
    {
      id: "m2",
      belief: "Los glóbulos rojos no tienen núcleo porque son células simples.",
      whyItFails:
        "Empiezan con núcleo y lo pierden al madurar. La pérdida es una especialización, porque deja espacio para la hemoglobina. No es señal de que la célula sea primitiva. Una célula que nunca hubiera tenido núcleo no podría guardar las instrucciones para producir hemoglobina.",
      correction:
        "Describe cómo se desarrolla la célula. Una célula madre se divide y se llena de hemoglobina. Después pierde su núcleo. La célula madura está especializada, no es simple.",
      contrast: {
        wrong: "sin núcleo significa una célula simple y primitiva",
        right: "el núcleo se pierde durante la maduración para que la célula transporte más oxígeno",
      },
    },
    {
      id: "m3",
      belief: "Una célula más grande es mejor porque tiene más espacio para sus reacciones.",
      whyItFails:
        "Una célula más grande tiene más volumen. Pero su superficie crece más despacio que su volumen. El oxígeno y los residuos cruzan la membrana. Por eso el interior de una célula grande se abastece más despacio, no más deprisa. El tamaño es un intercambio entre espacio e intercambio.",
      correction:
        "Compara la superficie con el volumen a medida que la célula crece. Si el intercambio es el límite, la célula tiene que seguir pequeña. O tiene que cambiar de forma para añadir superficie, no volumen.",
      contrast: {
        wrong: "célula más grande, más espacio, así que funciona mejor",
        right: "célula más grande, menos superficie por unidad de volumen, así que el intercambio se vuelve limitante",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Un espermatozoide tiene muchas mitocondrias en la parte de la célula justo detrás de la cabeza. Explica por qué es útil.",
      hint:
        "¿Qué libera una mitocondria y qué necesita la cola de un espermatozoide para moverse?",
      answer:
        "Las mitocondrias liberan energía de la glucosa durante la respiración, y la cola necesita energía para mover el espermatozoide hacia el óvulo, así que muchas mitocondrias aportan esa energía cerca de donde se usa.",
      feedback: {
        correct:
          "Relacionaste la estructura con la demanda de energía del movimiento, que es el razonamiento que prueba esta pregunta.",
        incorrect:
          "Las mitocondrias no guardan el material genético del espermatozoide. Nombra el proceso que libera energía y la parte de la célula que la usa.",
      },
    },
    {
      id: "p2",
      prompt:
        "Una célula de un estanque mide 1 mm de ancho, mucho más que una célula típica. Explica un problema que esto le crea.",
      hint:
        "Compara la superficie de la célula con su volumen y piensa cómo llega el oxígeno al interior.",
      answer:
        "Su volumen es grande comparado con su superficie, así que el oxígeno que entra por difusión a través de la membrana no puede llegar al interior lo bastante deprisa para toda la célula, y los residuos no pueden salir lo bastante deprisa.",
      feedback: {
        correct:
          "Usaste la relación superficie-volumen en lugar de decir simplemente que la célula es demasiado grande.",
        incorrect:
          "Ser grande no es un problema por sí mismo. El problema es la razón entre superficie y volumen y lo que eso hace a la difusión.",
      },
    },
    {
      id: "p3",
      prompt:
        "Una planta se queda sin agua y su tallo se dobla. Explica qué ha ocurrido dentro de las células del tallo.",
      hint: "¿Qué presiona normalmente la membrana contra la pared celular?",
      answer:
        "Las vacuolas han perdido agua y se han encogido, así que ya no aprietan la membrana contra la pared celular. Sin esa presión las células pierden firmeza y el tallo se dobla.",
      feedback: {
        correct:
          "Conectaste la pérdida de agua con la vacuola, con la presión sobre la pared y con la forma de la planta.",
        incorrect:
          "La pared celular no ha desaparecido. Piensa qué llena la vacuola y qué hace eso a la presión interna de la célula.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explica por qué un espermatozoide necesita muchas mitocondrias y una cola. Después explica por qué un glóbulo rojo no necesita ninguna de las dos.",
      modelAnswer:
        "Las dos células están especializadas para un trabajo concreto, así que sus estructuras son distintas. Un espermatozoide tiene que viajar hasta el óvulo. Tiene una cola para moverse. También tiene muchas mitocondrias, para liberar la energía que exige el movimiento. Un glóbulo rojo tiene que transportar oxígeno. Tiene forma bicóncava para una gran superficie. Pierde su núcleo para dejar espacio a la hemoglobina. No necesita moverse solo ni dividirse. Por eso una cola y muchas mitocondrias ocuparían espacio que se usa mejor para la hemoglobina.",
      marking: [
        "Afirma que las dos células están especializadas para funciones distintas.",
        "Relaciona la cola del espermatozoide con el movimiento y sus mitocondrias con la liberación de energía.",
        "Relaciona la forma del glóbulo rojo con la superficie y su falta de núcleo con la capacidad de hemoglobina.",
        "Explica la diferencia como un intercambio entre dos trabajos, no como que una célula sea mejor.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Una célula de hoja y una célula radical vienen de la misma planta. Explica una diferencia entre ellas y di por qué existe.",
      modelAnswer:
        "Una célula de hoja contiene cloroplastos. Una célula radical no. La luz llega a la hoja pero no al suelo. Por eso solo la hoja puede hacer la fotosíntesis.",
      marking: [
        "Nombra una diferencia real, como los cloroplastos o la falta de luz bajo tierra.",
        "Explica la diferencia según la función de la célula y su entorno.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "¿Qué orgánulo libera energía de la glucosa en una célula animal?",
      modelAnswer: "La mitocondria.",
      marking: [
        "Nombra la mitocondria.",
        "La distingue del núcleo, que guarda instrucciones en lugar de liberar energía.",
      ],
      check: {
        accepted: [
          "mitochondrion", "mitochondria", "the mitochondrion", "the mitochondria",
        ],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Una célula esférica duplica su diámetro. Su superficie se hace cuatro veces mayor, pero su volumen se hace ocho veces mayor. Explica por qué esto hace que la difusión sola sea insuficiente para el oxígeno y los residuos.",
      modelAnswer:
        "La difusión introduce oxígeno y saca residuos a través de la membrana. Por eso la velocidad depende de la superficie disponible. La necesidad de oxígeno de la célula depende de su volumen. Todo el citoplasma respira. Cuando el diámetro se duplica, la superficie sube por un factor de cuatro. El volumen sube por un factor de ocho. Por eso hay solo la mitad de membrana por cada unidad de volumen. La membrana ya no puede aportar oxígeno suficiente. Tampoco puede retirar residuos lo bastante deprisa. Así que la difusión sola es insuficiente. La célula tiene que seguir pequeña, o hacerse aplanada o plegada.",
      marking: [
        "Afirma que la superficie se hace cuatro veces mayor mientras el volumen se hace ocho veces mayor.",
        "Relaciona la superficie con la velocidad de intercambio y el volumen con la demanda de oxígeno y la producción de residuos.",
        "Concluye que la razón superficie-volumen se reduce a la mitad, así que la difusión sola no basta para toda la célula.",
        "Usa la idea para explicar por qué la mayoría de las células siguen pequeñas o tienen forma aplanada o plegada.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un organismo unicelular vive en un estanque y es mucho más grande que una célula típica. Tiene forma aplanada, como una placa, y muchas vacuolas contráctiles pequeñas que bombean agua fuera. Explica cómo su forma y sus vacuolas lo ayudan a sobrevivir. Usa superficie y volumen en tu respuesta.",
      whyItTransfers:
        "El organismo no es una célula de un diagrama de libro, y no se etiqueta ninguna estructura para el alumno. El mismo razonamiento de superficie tiene que aplicarse a una forma desconocida y a un problema, el equilibrio de agua, que la lección no nombró.",
      answer:
        "Una forma aplanada da una superficie mayor para su volumen, así que el oxígeno puede entrar por difusión y los residuos pueden salir lo bastante deprisa para una célula grande. Las vacuolas contráctiles bombean fuera el exceso de agua que entra por ósmosis, porque un organismo de agua dulce toma agua continuamente y si no se hincharía y estallaría.",
      marking: [
        "Relaciona la forma aplanada con una razón superficie-volumen mayor y un intercambio más rápido.",
        "Explica que el agua entra por ósmosis desde el estanque.",
        "Explica que las vacuolas eliminan el exceso de agua e impiden que la célula estalle.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Nombra tres estructuras que están en una célula vegetal pero no en una animal.",
      answer: "Pared celular, cloroplastos y una vacuola permanente.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "¿Por qué una célula de pelo radical no tiene cloroplastos?",
      answer:
        "Los cloroplastos absorben luz para la fotosíntesis, y a una raíz bajo tierra no le llega luz, así que la célula no los necesita.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Explica por qué una célula que crece demasiado no puede depender solo de la difusión.",
      answer:
        "Su volumen aumenta más deprisa que su superficie, así que la membrana no puede aportar oxígeno suficiente ni retirar residuos lo bastante deprisa para toda la célula.",
      when: "month-later",
    },
  ],

  summary: [
    "Una célula es una unidad envuelta por una membrana. Las reacciones de la vida ocurren dentro. Cada estructura existe por un trabajo.",
    "Las células vegetales añaden una pared de celulosa, cloroplastos y una vacuola permanente. Cada una responde a un problema de la planta.",
    "Una célula especializada tiene forma para un trabajo. La forma es prueba de ese trabajo.",
    "Las células siguen pequeñas. La superficie crece más despacio que el volumen, y eso limita el intercambio.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada diagrama de célula se describe como una lista de estructuras con su función y su posición, para que la descripción lleve la enseñanza y no solo las etiquetas.",
    },
    {
      need: "colour-vision",
      alternative:
        "Las estructuras de cada diagrama llevan su nombre además del sombreado, así que ninguna parte depende solo del color.",
    },
    {
      need: "dyslexia",
      alternative:
        "Cada estructura se presenta con el mismo patrón de tres partes — nombre, trabajo, por qué importa el trabajo — para que la carga de lectura sea predecible.",
    },
    {
      need: "motor",
      alternative:
        "La lección necesita escribir o seleccionar, no arrastrar; los diagramas se leen sin interacción.",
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
        "Todas las explicaciones, ejemplos, prácticas y evaluaciones de esta lección son originales de OpenMind.",
    },
    {
      sourceId: "gcse-biology-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Alcance citado a partir del contenido curricular publicado de biología del GCSE sobre biología celular.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-07",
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
