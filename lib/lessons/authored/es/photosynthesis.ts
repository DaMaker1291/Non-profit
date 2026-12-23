import type { AuthoredLesson } from "../../../lesson-contract";

// Spanish draft of the photosynthesis lesson. The structure, IDs, figures,
// numbers and original accepted answers are unchanged.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "photosynthesis",
  version: "1.0.0",
  subject: "biology",
  curriculum: {
    reference: "Biología de secundaria y bachillerato, bioenergética: fotosíntesis y factores limitantes",
    level: "Educación Secundaria a Bachillerato",
    note: "Alcance citado a partir del contenido curricular publicado; no se reproduce texto de la especificación.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Nombra qué toma la fotosíntesis, qué produce y dónde ocurre. Di qué hace la planta con cada producto.",
      evidence:
        "El alumno nombra el dióxido de carbono y el agua como reactivos, la glucosa y el oxígeno como productos, sitúa el proceso en el cloroplasto y dice que la glucosa se usa para crecer, guardarse como almidón o respirar, mientras el oxígeno sale de la hoja.",
    },
    {
      statement:
        "Lee una gráfica de velocidad frente a luz. Di qué factor limita la velocidad en un punto.",
      evidence:
        "En la parte empinada de la curva el alumno nombra la intensidad de luz como limitante; en la meseta dice que otro factor, como la concentración de dióxido de carbono o la temperatura, ha tomado el relevo y propone cómo probarlo.",
    },
    {
      statement:
        "Explica por qué una planta tanto fabrica alimento como respira. Di por qué el intercambio de gases de una hoja se invierte.",
      evidence:
        "El alumno afirma que la respiración ocurre todo el tiempo en toda célula viva, mientras la fotosíntesis solo ocurre con luz, así que a oscuras una hoja toma oxígeno y libera dióxido de carbono y con luz brillante ocurre lo contrario en neto.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["enzymes"],
    check: [
      {
        id: "d1",
        question: "¿Qué hace una enzima y qué le ocurre cuando se calienta demasiado?",
        answer:
          "Cataliza una reacción sujetando su sustrato en un centro activo. Si hace demasiado calor, el centro activo cambia de forma, así que la enzima se desnaturaliza y la velocidad baja.",
        targets: ["enzymes"],
      },
      {
        id: "d2",
        question: "¿Por qué la velocidad de una reacción dentro de una célula deja de subir cuando la enzima está saturada?",
        answer:
          "Todos los centros activos están ocupados, así que añadir más sustrato no puede aumentar la velocidad. Otra cosa distinta de la concentración de sustrato se ha vuelto limitante.",
        targets: ["enzymes"],
      },
    ],
  },

  introduction: {
    hook:
      "Una patata se queda en un armario oscuro un mes. Echa un brote pálido y fino. La misma patata en el alféizar echa un brote corto y verde. La patata tenía la misma energía almacenada en los dos sitios. En el armario no tenía luz.",
    why:
      "La fotosíntesis convierte la energía luminosa en la energía química de la glucosa. Todo lo que construye una planta empieza ahí. Toda cadena alimentaria empieza ahí también. Pero una planta no es un panel solar que solo funciona con luz. También respira, todo el tiempo, en cada célula. El equilibrio entre esas dos velocidades explica el intercambio de gases de la hoja. Toma un gas de día y el otro de noche.",
  },

  explanation: [
    {
      heading: "La reacción y dónde ocurre",
      paragraphs: [
        "La fotosíntesis toma dióxido de carbono y agua. Usa energía de la luz. Construye glucosa y libera oxígeno. La ecuación con palabras dice todo esto en una línea. Dióxido de carbono más agua da glucosa más oxígeno. La ecuación ajustada con símbolos usa seis de cada uno. Seis dióxido de carbono más seis agua dan una glucosa y seis oxígeno. La reacción ocurre dentro de los cloroplastos. Un cloroplasto contiene clorofila. La clorofila es el pigmento verde que absorbe la luz. Una célula radical no tiene cloroplastos. Por eso una raíz no puede fabricar su propio azúcar. Las raíces dependen de las hojas de arriba.",
        "La glucosa no es solo combustible. Parte de la glucosa se usa al instante en la respiración. Parte se transforma en almidón y se guarda. El almidón es como una planta reserva azúcar para la noche. Parte se convierte en celulosa para las paredes celulares. Parte se une con nitrógeno para formar aminoácidos. El oxígeno sale de la planta como gas. El oxígeno viene de romper el agua. No viene del dióxido de carbono. Ese detalle da puntos en un examen. El oxígeno sale de la hoja por difusión. La concentración dentro de la hoja es mayor que fuera. La difusión lleva el oxígeno a favor de ese gradiente.",
      ],
    },
    {
      heading: "El factor más lento fija la velocidad",
      paragraphs: [
        "Más luz suele aumentar la velocidad de la fotosíntesis. La subida no continúa para siempre. En una gráfica de velocidad frente a intensidad de luz, la línea sube. La parte que sube significa que la luz es limitante. La luz es lo que está más escaso, así que más luz añade más fotosíntesis. Después la línea se aplana. En la parte plana, la luz ya no es limitante. La concentración de dióxido de carbono o la temperatura ha tomado el relevo. El factor más escaso es el limitante. Solo ese factor puede aumentar la velocidad ahora. Las enzimas muestran el mismo patrón de saturación.",
        "El dióxido de carbono funciona casi igual que la luz. Sube la concentración de dióxido de carbono y la velocidad sube. Después la línea vuelve a nivelarse. Un invernadero añade dióxido de carbono exactamente por eso. La temperatura se comporta de otra manera. El calor acelera las reacciones enzimáticas dentro del cloroplasto. Durante un tiempo la velocidad sube con la temperatura. Pasado un óptimo, las enzimas se desnaturalizan. Su forma se destruye y dejan de funcionar. La velocidad entonces cae bruscamente, y la luz no puede rescatarla. Una planta demasiado caliente tiene un problema mayor que poca luz.",
      ],
    },
    {
      heading: "Las plantas también respiran, todo el tiempo",
      paragraphs: [
        "La respiración libera energía de la glucosa. Ocurre en toda célula viva. Ocurre a oscuras y con luz. La fotosíntesis necesita clorofila y luz. Por eso una hoja de día hace los dos procesos a la vez. De noche la hoja solo respira. Los dos procesos usan los mismos dos gases, en direcciones opuestas. La dirección del intercambio de gases se deduce de esas dos velocidades. A oscuras, entra oxígeno y sale dióxido de carbono. Con luz brillante, la fotosíntesis suele ser más rápida. Entonces entra dióxido de carbono y sale oxígeno. En el punto de compensación las dos velocidades son iguales. No hay intercambio neto de gas.",
      ],
    },
    {
      heading: "Prueba la afirmación, no solo la digas",
      paragraphs: [
        "La elodea en agua desprende burbujas de oxígeno. Aleja la lámpara y salen menos burbujas. Representa la velocidad frente a la distancia y la curva baja. Las burbujas son solo una medida indirecta de la velocidad. Cuentan un producto de la fotosíntesis. Ese recuento significa algo solo si nada más cambia. La temperatura, el dióxido de carbono y la salud de la planta tienen que mantenerse constantes. Repite cada recuento y deja reposar la planta entre lecturas. Una afirmación sobre un factor limitante es una afirmación sobre un experimento justo. Cambia un factor, mantén los demás y encuentra dónde la velocidad deja de responder. Sin ese control, un cambio de velocidad podría tener la causa equivocada. Esta es la debilidad más común en las respuestas de examen.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "biology.process",
      body:
        "C es carbono, H es hidrógeno y O es oxígeno, sin unidad. La ecuación muestra que con luz y clorofila, 6CO₂ y 6H₂O forman glucosa C₆H₁₂O₆ y 6O₂.",
      notation: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
      caption:
        "La energía luminosa impulsa la reacción: quitar la luz la detiene aunque sigan los reactivos. El oxígeno sale de la hoja por difusión, desde mayor concentración dentro hacia fuera.",
    },
    {
      id: "r2",
      kind: "biology.structure-function",
      body:
        "El diagrama muestra el mesófilo en empalizada como una capa superior de células alargadas llena de cloroplastos. Su posición arriba les permite captar primero la mayor cantidad de luz.",
      notation: "mesófilo en empalizada: rico en cloroplastos, capa superior",
      caption:
        "La estructura sirve a la función: unos cloroplastos colocados abajo capturarían mucha menos luz. La hoja está construida para aprovechar la luz disponible.",
    },
    {
      id: "r3",
      kind: "biology.structure-function",
      body:
        "El diagrama muestra un estoma en el envés de la hoja conectado con espacios de aire entre células esponjosas. Esa estructura da al gas un camino corto y húmedo y una gran superficie de difusión.",
      notation: "estoma + espacio de aire: camino corto de difusión, gran superficie",
      caption:
        "La difusión necesita un gradiente y un camino corto. La hoja ofrece ambos; una hoja gruesa y seca haría mal la fotosíntesis incluso a pleno sol.",
    },
    {
      id: "r4",
      kind: "biology.experiment",
      body:
        "El montaje muestra la elodea a 10, 20, 30 y 40 cm de una lámpara, con las burbujas de oxígeno contadas por minuto. La temperatura y el dióxido de carbono se mantienen constantes y la planta descansa antes de cada recuento.",
      notation: "distancia 10, 20, 30, 40 cm · burbujas por minuto anotadas · otros factores controlados",
      caption:
        "Las burbujas por minuto representan la velocidad de la fotosíntesis. Mantener constantes los otros factores permite atribuir el cambio a la distancia.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Un estudiante mide la velocidad de fotosíntesis de la elodea. La intensidad de luz sube. La velocidad sube y después se nivela. Explica qué ocurre en cada parte de la gráfica. Di cómo podría el estudiante probar la explicación.",
      steps: [
        {
          move:
            "En la parte que sube, nombra la luz como factor limitante. Más luz da más velocidad.",
          why:
            "Un factor es limitante cuando cambiarlo cambia la velocidad. La subida es prueba directa. La luz es lo más escaso en esos puntos.",
        },
        {
          move:
            "En la meseta, la luz ya no es limitante. Otro factor ha tomado el relevo. El dióxido de carbono o la temperatura son los probables.",
          why:
            "La velocidad ha dejado de responder al cambio que hiciste. Eso solo pasa cuando otro factor se ha vuelto el cuello de botella.",
        },
        {
          move:
            "Pruébalo. Repite el experimento con más dióxido de carbono. Mantén la luz, la temperatura y la planta igual. Mira si sube la meseta.",
          why:
            "La afirmación es que ahora el dióxido de carbono limita la velocidad. Una prueba justa cambia solo ese factor. Si la meseta sube, la afirmación se sostiene. Si no, la temperatura es una respuesta mejor.",
        },
      ],
      answer:
        "La luz limita la parte que sube. El dióxido de carbono o la temperatura limitan la meseta. Sube el dióxido de carbono y mantén todo lo demás. Si es el factor limitante, la meseta sube.",
    },
    {
      id: "w2",
      prompt:
        "Una hoja está sellada en una cámara transparente. Con luz brillante la concentración de dióxido de carbono en la cámara baja; a oscuras sube. Explica las dos observaciones usando los dos procesos que ocurren en la hoja.",
      steps: [
        {
          move:
            "La fotosíntesis toma dióxido de carbono. La respiración lo libera. Los dos ocurren en la hoja.",
          why:
            "Un proceso solo no puede explicar la observación. Los dos están siempre ahí. La luz cambia la velocidad de la fotosíntesis.",
        },
        {
          move:
            "Con luz brillante, la fotosíntesis es más rápida que la respiración. El efecto neto es que entra dióxido de carbono.",
          why:
            "El intercambio neto es una diferencia entre dos velocidades. No es un interruptor. La fotosíntesis usa dióxido de carbono más deprisa de lo que la respiración lo produce.",
        },
        {
          move:
            "A oscuras, la fotosíntesis se ha detenido. La respiración continúa. El efecto neto es que sale dióxido de carbono.",
          why:
            "La respiración no necesita luz. Con la fotosíntesis a cero, solo la respiración mueve el dióxido de carbono. Lo libera.",
        },
      ],
      answer:
        "Con luz, la fotosíntesis vence a la respiración. La hoja toma dióxido de carbono. A oscuras, la fotosíntesis se detiene y la respiración continúa. La hoja libera dióxido de carbono.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Las plantas hacen la fotosíntesis en lugar de respirar, así que solo toman dióxido de carbono.",
      whyItFails:
        "La respiración ocurre en toda célula viva, todo el tiempo. Eso incluye las plantas y la luz del día. La respiración es una serie controlada de reacciones, por pasos. La fotosíntesis es un proceso extra. No sustituye a la respiración. Sin respiración, una planta no podría liberar la energía de la glucosa que acaba de formar.",
      correction:
        "Los dos funcionan de día. Solo la respiración funciona de noche. Lo que se mide es el neto de las dos velocidades. Por eso la dirección puede invertirse.",
      contrast: {
        wrong: "las plantas toman dióxido de carbono y sueltan oxígeno, y punto",
        right: "las plantas respiran siempre y hacen la fotosíntesis con luz; el intercambio neto de gases depende de qué velocidad sea mayor",
      },
    },
    {
      id: "m2",
      belief: "La parte plana de una gráfica de intensidad de luz significa que la fotosíntesis se ha detenido.",
      whyItFails:
        "Una meseta es una velocidad que dejó de subir. No es una velocidad igual a cero. La fotosíntesis sigue ocurriendo en la meseta. A menudo es más rápida allí que en cualquier punto anterior. Lo que se detuvo fue la respuesta a la luz.",
      correction:
        "Lee la meseta como un cambio de factor limitante. Ahora otro factor fija la velocidad. Más luz no ayudará.",
      contrast: {
        wrong: "la velocidad es cero, así que la fotosíntesis se ha detenido",
        right: "la velocidad es constante y alta, así que otro factor se ha vuelto limitante",
      },
    },
    {
      id: "m3",
      belief: "Una planta obtiene su alimento del suelo.",
      whyItFails:
        "El suelo da agua y minerales. No da energía. La mayor parte de la masa de un árbol viene del dióxido de carbono del aire. La fotosíntesis fija ese carbono en glucosa. Una planta con agua, aire y luz puede crecer. Una planta en suelo sin luz no puede.",
      correction:
        "Separa las materias primas de la energía. Las raíces toman agua y minerales. La luz y el aire dan la energía y el carbono. La glucosa es el alimento de la planta, y la planta la fabrica.",
      contrast: {
        wrong: "la planta come nutrientes del suelo",
        right: "la planta fabrica glucosa con dióxido de carbono y agua usando luz, y toma minerales del suelo",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Un invernadero se mantiene caliente y bien iluminado, pero las plantas siguen creciendo despacio. Propón un cambio que podría subir la velocidad de la fotosíntesis. Explica el razonamiento.",
      hint: "Caliente y bien iluminado significa que dos factores ya están dados. ¿Qué reactivo no se ha mencionado?",
      answer:
        "Subir la concentración de dióxido de carbono, por ejemplo con un quemador de parafina o un sistema de enriquecimiento con CO₂, porque la luz y la temperatura ya son adecuadas, así que el dióxido de carbono es el factor limitante probable.",
      feedback: {
        correct:
          "Identificaste el factor que no se había aportado y usaste la idea de factor limitante para justificar el cambio.",
        incorrect:
          "Añadir más luz o calor no ayudará si ya son adecuados. Busca el reactivo o la condición que el enunciado no menciona.",
      },
    },
    {
      id: "p2",
      prompt:
        "Las dos hojas son del mismo tamaño. Una hoja variegada tiene bordes blancos. Explica por qué hace menos fotosíntesis que una hoja completamente verde.",
      hint: "¿Qué le falta a la parte blanca y para qué sirve esa sustancia?",
      answer:
        "Las zonas blancas no contienen clorofila, así que no pueden absorber energía luminosa ni hacer la fotosíntesis, lo que deja una superficie útil menor para el mismo tamaño de hoja.",
      feedback: {
        correct:
          "Relacionaste el pigmento ausente con la función ausente, que es el razonamiento de estructura a función que pide este tema.",
        incorrect:
          "A la hoja no le falta agua ni dióxido de carbono. Comprueba qué no contiene la región blanca.",
      },
    },
    {
      id: "p3",
      prompt:
        "En una hoja con luz brillante se encuentra una concentración de oxígeno mayor dentro que fuera. Explica por qué sale oxígeno de la hoja.",
      hint: "La difusión mueve partículas de donde hay más a donde hay menos.",
      answer:
        "La fotosíntesis produce oxígeno más deprisa de lo que la respiración lo usa, así que la concentración dentro de la hoja es mayor que fuera y el oxígeno se difunde hacia fuera a favor del gradiente.",
      feedback: {
        correct:
          "Combinaste las dos velocidades con la dirección de la difusión, que es la explicación completa.",
        incorrect:
          "La hoja no empuja el oxígeno hacia fuera. Nombra el proceso que lo mueve y el gradiente que lo impulsa.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Explica por qué el intercambio neto de gases de una hoja cambia entre el día y la noche.",
      modelAnswer:
        "La respiración ocurre continuamente en todas las células vivas y libera dióxido de carbono mientras toma oxígeno. La fotosíntesis solo ocurre con luz y toma dióxido de carbono mientras libera oxígeno. Durante el día la fotosíntesis suele ser más rápida que la respiración, así que el intercambio neto es toma de dióxido de carbono y liberación de oxígeno. De noche la fotosíntesis se detiene mientras la respiración continúa, así que el intercambio neto se invierte.",
      marking: [
        "Afirma que la respiración ocurre todo el tiempo y la fotosíntesis solo con luz.",
        "Indica correctamente la dirección de los gases en cada proceso.",
        "Explica el intercambio neto como la diferencia entre dos velocidades, no como un interruptor entre procesos.",
        "Aplica el razonamiento tanto al caso de día como al de noche.",
      ],
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un estudiante afirma que una planta dentro de un recipiente sellado e iluminado acabará dejando de hacer la fotosíntesis porque agotará todo el dióxido de carbono. Explica qué ocurrirá de verdad. Di por qué la afirmación solo es en parte cierta.",
      modelAnswer:
        "La fotosíntesis se hará más lenta a medida que baje la concentración de dióxido de carbono, porque el dióxido de carbono se vuelve el factor limitante. La planta también respira y libera dióxido de carbono, así que queda una pequeña concentración en el recipiente sellado. La fotosíntesis continúa entonces a la misma velocidad que la respiración, que es el punto de compensación, y no hay intercambio neto de dióxido de carbono ni de oxígeno. La afirmación acierta en que el dióxido de carbono se vuelve limitante, pero se equivoca en que la fotosíntesis se detenga del todo.",
      marking: [
        "Identifica el dióxido de carbono como el factor que se vuelve limitante.",
        "Afirma que la respiración continúa y libera dióxido de carbono.",
        "Concluye que la velocidad cae a un valor bajo en lugar de detenerse de golpe.",
      ],
    },
    {
      id: "a3",
      kind: "gap-fill",
      prompt:
        "Completa el resumen de la fotosíntesis. Cada hueco vale como una respuesta entera, y el banco de palabras tiene más palabras que huecos.",
      modelAnswer:
        "El dióxido de carbono entra por los estomas y el agua llega por el xilema. En el cloroplasto, la clorofila absorbe energía luminosa. Los productos son la glucosa, que la planta usa para respirar o guarda como almidón, y el oxígeno, que sale de la hoja por difusión.",
      marking: [
        "Nombra el dióxido de carbono como el gas que entra.",
        "Nombra el agua como el otro reactivo.",
        "Nombra el cloroplasto como el orgánulo.",
        "Nombra la glucosa como el producto carbohidrato.",
        "Nombra el oxígeno como el gas que se libera.",
      ],
      gaps: {
        template:
          "La fotosíntesis toma [[g1]] del aire y [[g2]] del suelo. Ocurre en el [[g3]], donde la clorofila absorbe luz. La planta produce [[g4]] y libera [[g5]].",
        wordBank: ["dióxido de carbono", "agua", "cloroplasto", "glucosa", "oxígeno", "nitrógeno", "mitocondria"],
        gaps: [
          { id: "g1", label: "Gas que entra del aire", accepted: ["dióxido de carbono", "dioxido de carbono", "CO2", "carbon dioxide", "carbon dioxide gas"] },
          { id: "g2", label: "Reactivo que entra del suelo", accepted: ["agua", "H2O", "water"] },
          { id: "g3", label: "Orgánulo donde ocurre la fotosíntesis", accepted: ["cloroplasto", "cloroplastos", "chloroplast", "chloroplasts"] },
          { id: "g4", label: "Producto carbohidrato", accepted: ["glucosa", "azúcar", "azucar", "glucose", "sugar"] },
          { id: "g5", label: "Gas liberado", accepted: ["oxígeno", "oxigeno", "O2", "oxygen", "oxygen gas"] },
        ],
      },
    },
    {
      id: "a4",
      kind: "matching",
      prompt:
        "Empareja cada estructura o sustancia con el trabajo que hace en la fotosíntesis.",
      modelAnswer:
        "La clorofila absorbe energía luminosa; los estomas dejan entrar el dióxido de carbono; el cloroplasto es el orgánulo que contiene clorofila; el xilema transporta agua a la hoja; y la glucosa es el producto carbohidrato usado para respirar o guardado como almidón.",
      marking: [
        "Empareja la clorofila con la absorción de luz.",
        "Empareja los estomas con el intercambio de gases.",
        "Empareja el cloroplasto con el lugar de la fotosíntesis.",
        "Empareja el xilema con el transporte de agua.",
        "Empareja la glucosa con el producto carbohidrato.",
      ],
      matching: {
        leftHeading: "Estructura o sustancia",
        rightHeading: "Trabajo en la fotosíntesis",
        left: [
          { id: "m1", text: "Clorofila" },
          { id: "m2", text: "Estomas" },
          { id: "m3", text: "Cloroplasto" },
          { id: "m4", text: "Xilema" },
          { id: "m5", text: "Glucosa" },
        ],
        right: [
          { id: "r1", text: "Absorbe energía luminosa" },
          { id: "r2", text: "Deja entrar el dióxido de carbono en la hoja" },
          { id: "r3", text: "El orgánulo donde ocurre la fotosíntesis" },
          { id: "r4", text: "Transporta agua a la hoja" },
          { id: "r5", text: "El producto carbohidrato usado para respirar o guardado como almidón" },
        ],
        pairs: { m1: "r1", m2: "r2", m3: "r3", m4: "r4", m5: "r5" },
      },
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "Una gráfica de velocidad frente a intensidad de luz sube empinada con poca luz y después se vuelve plana a 12 mm³ de oxígeno por minuto por encima de 20 unidades arbitrarias de luz. Indica qué factor limita la velocidad por encima de 20 unidades. Explica por qué más luz no la aumenta.",
      modelAnswer:
        "Por encima de 20 unidades, la luz ya no es el factor limitante; la meseta está fijada por otro factor, como la concentración de dióxido de carbono o la temperatura. Las reacciones que captan la luz ya aportan tanto como pueden manejar las reacciones que usan sus productos, así que la luz extra no puede aumentar la velocidad global. La gráfica se lee mirando la sección plana: la variable del eje horizontal ha dejado de ser el cuello de botella.",
      marking: [
        "Lee la meseta como que la luz ya no limita la velocidad.",
        "Nombra otro factor limitante, como la concentración de dióxido de carbono o la temperatura.",
        "Explica que el otro factor está saturado o es escaso, así que más luz no puede aumentar la velocidad.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un lago se ha vuelto turbio por el crecimiento de algas cerca de la superficie. Las plantas que viven en el fondo, a varios metros de profundidad, se están muriendo. Usa los factores limitantes para explicar por qué mueren las plantas. Sugiere por qué añadir nutrientes podría empeorarlo.",
      whyItTransfers:
        "El escenario es un ecosistema en lugar de una hoja, y la cadena causal pasa por la penetración de la luz, la fotosíntesis en el fondo y la competencia en la superficie. El alumno tiene que aplicar el mismo razonamiento de factores limitantes sin gráfica ni diagrama etiquetado.",
      answer:
        "Las algas absorben la luz cerca de la superficie, así que llega menos luz al fondo y la luz se vuelve el factor limitante para las plantas sumergidas, que hacen la fotosíntesis demasiado despacio para sobrevivir. Añadir nutrientes alimenta más a las algas, hace el agua más turbia y reduce aún más la penetración de la luz.",
      marking: [
        "Identifica la luz como el factor limitante para las plantas sumergidas.",
        "Relaciona la luz reducida con una velocidad menor de fotosíntesis y con la muerte de las plantas.",
        "Explica que los nutrientes extra aumentan el crecimiento de las algas y reducen más la penetración de la luz.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Nombra los reactivos y productos de la fotosíntesis y el orgánulo donde ocurre.",
      answer:
        "Reactivos: dióxido de carbono y agua; productos: glucosa y oxígeno; en el cloroplasto.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "¿Por qué subir la temperatura de una planta que hace la fotosíntesis aumenta la velocidad hasta cierto punto y después la reduce bruscamente?",
      answer:
        "Unas condiciones más cálidas aumentan la velocidad de las reacciones controladas por enzimas hasta un óptimo; más allá, las enzimas se desnaturalizan y la velocidad baja.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Una planta se deja a oscuras dos días. Explica por qué sus hojas siguen produciendo dióxido de carbono.",
      answer:
        "La respiración continúa en todas las células vivas independientemente de la luz y libera dióxido de carbono, mientras la fotosíntesis se ha detenido.",
      when: "month-later",
    },
  ],

  summary: [
    "La fotosíntesis usa energía luminosa. Construye glucosa con dióxido de carbono y agua en el cloroplasto.",
    "El factor más lento fija la velocidad. Una meseta significa que otro factor es el limitante.",
    "Las plantas respiran todo el tiempo. El intercambio de gases es el neto de dos velocidades.",
    "La estructura sirve a la función. Los cloroplastos, los estomas y los espacios de aire hacen eficiente el proceso.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "El diagrama del proceso se describe como una lista ordenada de pasos con el motor de cada paso nombrado, y la gráfica se da como una tabla de valores junto a su descripción.",
    },
    {
      need: "colour-vision",
      alternative:
        "Los casos de luz y oscuridad en la gráfica se distinguen por el estilo de línea y las etiquetas, no por el color.",
    },
    {
      need: "dyslexia",
      alternative:
        "Los dos procesos se presentan en una comparación de dos columnas para que los casos de día y noche se lean en paralelo y no se extraigan de la prosa.",
    },
    {
      need: "low-vision",
      alternative:
        "Todos los diagramas se pueden ampliar, y cada etiqueta está disponible como texto al mismo tamaño que el cuerpo del texto.",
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
      sourceId: "gcse-biology-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Alcance citado a partir del contenido curricular publicado de biología del GCSE sobre bioenergética.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Equipo curricular de OpenMind",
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
      lessonVersion: "1.0.0",
    },
  ],
};
