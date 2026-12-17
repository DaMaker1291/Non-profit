import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SPANISH_TAUGHT_12: Record<string, TaughtLesson> = {
  cells: {
    hook:
      "Rompe la superficie de tu piel. El hueco se cierra en pocos días. No se añade nada desde fuera. Las células del borde del corte se dividen y llenan el espacio. Una célula puede hacer esto porque es un taller que puede copiarse a sí mismo. Un corte en el tallo de una planta se cura de la misma manera.",
    why:
      "Una célula es la unidad más pequeña que puede realizar todos los procesos de la vida. Toma material. Libera energía. Construye moléculas. Copia sus propias instrucciones. Casi todas las preguntas de biología preguntan qué está haciendo una célula. Por eso importan las partes que hay dentro.",
    sections: [
      {
        heading: "Una célula es una frontera alrededor de un taller químico",
        paragraphs: [
          "Toda célula está envuelta en una membrana. Una membrana es una capa fina que separa el interior del exterior y controla qué pasa a través. Sin ese control, la célula no podría tomar glucosa u oxígeno ni eliminar residuos.",
          "Dentro de la membrana está el citoplasma, una disolución acuosa donde ocurren la mayoría de las reacciones de la célula. El citoplasma también contiene el material genético, que lleva las instrucciones para construir y hacer funcionar la célula.",
          "Cada parte dentro de una célula con su propia función se llama orgánulo. Las células animales guardan su material genético dentro de un núcleo y contienen mitocondrias, donde se libera energía de la glucosa durante la respiración.",
        ],
        keyTerms: ["membrana", "citoplasma", "orgánulo", "núcleo", "mitocondrias"],
        question: "¿Cuál es la función de la membrana celular?",
        choices: [
          c("Controla qué entra y sale de la célula", true, "La membrana es una frontera fina que controla qué pasa a través. Deja entrar glucosa y oxígeno y deja salir residuos."),
          c("Libera energía de la glucosa", false, "Las mitocondrias liberan energía de la glucosa. La membrana controla qué entra y sale."),
          c("Guarda el material genético", false, "El núcleo guarda el material genético. La membrana controla qué entra y sale."),
          c("Fabrica proteínas", false, "Los ribosomas fabrican proteínas. La membrana controla qué entra y sale."),
        ],
        why: "La membrana es una frontera fina que controla qué pasa a través. Deja entrar glucosa y oxígeno y deja salir residuos.",
        rule: "Una célula es una unidad delimitada por una membrana donde ocurren las reacciones de la vida; cada orgánulo tiene una función.",
        quickGo: q("¿Dónde se libera energía de la glucosa en una célula animal?", [
          c("En las mitocondrias", true, "Las mitocondrias son los orgánulos donde la respiración libera energía de la glucosa."),
          c("En el núcleo", false, "El núcleo guarda las instrucciones genéticas. Las mitocondrias liberan energía de la glucosa."),
          c("En la membrana celular", false, "La membrana controla qué entra y sale. Las mitocondrias liberan energía de la glucosa."),
          c("Solo en el citoplasma", false, "Algo de respiración ocurre en el citoplasma, pero las mitocondrias son los lugares principales donde se libera energía de la glucosa."),
        ]),
      },
      {
        heading: "Las células vegetales añaden tres estructuras, cada una por un motivo",
        paragraphs: [
          "Una célula vegetal tiene una pared celular fuera de su membrana. La pared está hecha de celulosa, un material fuerte que permite a una planta mantenerse en pie sin huesos. La membrana sigue ahí, dentro de la pared, y sigue controlando qué entra.",
          "Cuando una célula vegetal toma agua, la vacuola se hincha. Empuja la membrana contra la pared. Esa presión mantiene firme un tallo blando en lugar de flácido.",
          "Los cloroplastos contienen clorofila, el pigmento verde que toma la luz para la fotosíntesis. Una célula de raíz no tiene cloroplastos porque la luz no llega a ella bajo tierra. La vacuola permanente almacena agua y sustancias disueltas.",
        ],
        keyTerms: ["pared celular", "celulosa", "vacuola", "cloroplasto", "clorofila"],
        question: "¿Por qué tiene una célula vegetal una pared celular?",
        choices: [
          c("Está hecha de celulosa y da fuerza y soporte a la célula", true, "La pared celular es una capa exterior fuerte de celulosa. Sostiene la célula y permite que la planta se mantenga erguida. La membrana de dentro controla qué entra."),
          c("Controla qué entra y sale de la célula", false, "La membrana controla qué entra y sale. La pared celular da fuerza y soporte."),
          c("Guarda el material genético", false, "El núcleo guarda el material genético. La pared celular da fuerza y soporte."),
          c("Absorbe luz para la fotosíntesis", false, "Los cloroplastos absorben luz. La pared celular da fuerza y soporte."),
        ],
        why: "La pared celular es una capa exterior fuerte de celulosa. Sostiene la célula y permite que la planta se mantenga erguida. La membrana de dentro controla qué entra.",
        rule: "Las células vegetales añaden una pared celular de celulosa, cloroplastos y una vacuola permanente, cada una resuelve un problema de la planta.",
        quickGo: q("¿Por qué no tiene cloroplastos una célula de raíz?", [
          c("No le llega luz bajo tierra, así que no puede hacer la fotosíntesis", true, "Los cloroplastos absorben luz para la fotosíntesis. Bajo tierra no hay luz, así que una célula de raíz no tiene y depende del azúcar fabricado en las hojas."),
          c("Las raíces no necesitan energía", false, "Las células de la raíz siguen respirando y necesitan energía. Obtienen azúcar de las hojas."),
          c("Las raíces no tienen núcleo", false, "Las células de la raíz tienen núcleo. Les faltan cloroplastos porque no hay luz bajo tierra."),
          c("Las raíces son células animales", false, "Las raíces son células vegetales. Les faltan cloroplastos porque no hay luz bajo tierra."),
        ]),
      },
      {
        heading: "La especialización es una forma que hace un trabajo",
        paragraphs: [
          "La mayoría de las células de un organismo grande están especializadas. Eso significa que su forma y sus partes se adaptan a una tarea. Un glóbulo rojo tiene una depresión en cada lado, una forma bicóncava que da una gran superficie para su volumen, de modo que el oxígeno se puede tomar y liberar rápido.",
          "Un glóbulo rojo también pierde su núcleo al madurar, lo que deja más sitio para la hemoglobina, el pigmento que transporta el oxígeno. Sin núcleo no puede dividirse ni repararse, así que vive unos cuatro meses.",
          "Una célula de pelo radical tiene una prolongación larga y fina hacia el suelo, que aumenta su superficie para que el agua y los iones minerales crucen la membrana más rápido. Un espermatozoide tiene una cola y muchas mitocondrias para moverse. Una neurona es larga para que una sola célula pueda llevar una señal muy lejos.",
        ],
        keyTerms: ["especializada", "bicóncava", "hemoglobina", "superficie"],
        question: "¿Por qué pierde un glóbulo rojo su núcleo?",
        choices: [
          c("Para dejar más sitio a la hemoglobina", true, "Perder el núcleo deja más espacio para la hemoglobina, que transporta oxígeno. La contrapartida es que la célula no puede dividirse ni repararse."),
          c("Para ayudarle a dividirse más rápido", false, "Sin núcleo la célula no puede dividirse en absoluto. Pierde el núcleo para dejar sitio a la hemoglobina."),
          c("Para hacerle más grande", false, "Perder el núcleo no hace más grande la célula. Deja sitio para más hemoglobina."),
          c("Para ayudarle a hacer la fotosíntesis", false, "Los glóbulos rojos son células animales y no hacen la fotosíntesis."),
        ],
        why: "Perder el núcleo deja más espacio para la hemoglobina, que transporta oxígeno. La contrapartida es que la célula no puede dividirse ni repararse.",
        rule: "Una célula especializada tiene una forma adaptada a una tarea; su forma es evidencia de esa tarea.",
        quickGo: q("¿Cómo ayuda a una célula de pelo radical su larga prolongación?", [
          c("Aumenta la superficie para que el agua y los iones se absorban más rápido", true, "La prolongación larga y fina da una gran superficie en contacto con el suelo. El agua y los iones minerales cruzan la membrana más rápido."),
          c("Ayuda a la célula a moverse por el suelo", false, "Las células de pelo radical no se mueven. La prolongación añade superficie para la absorción."),
          c("Almacena almidón para la planta", false, "La prolongación sirve para la absorción. El almidón se almacena en otras partes de la planta."),
          c("Transporta oxígeno por la planta", false, "Las células de pelo radical absorben agua e iones. No transportan oxígeno."),
        ]),
      },
      {
        heading: "Por qué las células siguen siendo pequeñas",
        paragraphs: [
          "Cuando una célula crece, su volumen aumenta mucho más rápido que su superficie. El volumen crece con el cubo de una longitud, mientras que la superficie crece con el cuadrado de una longitud. Una célula que duplica su anchura tiene ocho veces el volumen pero solo cuatro veces la membrana.",
          "El oxígeno y la glucosa entran por la membrana, y los residuos salen por la misma vía. Una célula grande no puede abastecer su interior lo bastante rápido. Una membrana mejor no arreglaría eso.",
          "Así que un organismo grande está construido con muchas células pequeñas. Las células que necesitan un intercambio rápido tienen formas que añaden superficie: aplanadas, alargadas o plegadas. Una célula de pelo radical gana superficie sin ganar mucho volumen, y el revestimiento del intestino delgado tiene proyecciones en forma de dedo.",
        ],
        keyTerms: ["superficie", "volumen", "intercambio"],
        question: "¿Por qué crece el volumen de una célula más rápido que su superficie?",
        choices: [
          c("El volumen crece con el cubo de una longitud y la superficie con el cuadrado", true, "Si una célula duplica su anchura, su volumen se multiplica por 2 × 2 × 2 = 8, mientras que su superficie se multiplica por 2 × 2 = 4."),
          c("El volumen crece con el cuadrado y la superficie con el cubo", false, "Es al revés. El volumen crece con el cubo y la superficie con el cuadrado."),
          c("Crecen al mismo ritmo", false, "No. El volumen crece con el cubo de una longitud y la superficie con el cuadrado, así que el volumen sube más rápido."),
          c("La superficie solo crece cuando la célula se divide", false, "La superficie crece a medida que la célula crece. Solo crece más despacio que el volumen."),
        ],
        why: "Si una célula duplica su anchura, su volumen se multiplica por 2 × 2 × 2 = 8, mientras que su superficie se multiplica por 2 × 2 = 4.",
        rule: "Las células siguen siendo pequeñas porque la superficie crece más despacio que el volumen, lo que limita el intercambio.",
        quickGo: q("¿Por qué está plegado el revestimiento del intestino delgado en proyecciones en forma de dedo?", [
          c("Para aumentar la superficie y absorber más rápido", true, "Las proyecciones añaden superficie sin añadir mucho volumen. Eso permite absorber los nutrientes más rápido."),
          c("Para hacer más pequeño el intestino", false, "Las proyecciones aumentan la superficie, no reducen el tamaño del intestino."),
          c("Para almacenar más agua", false, "Las proyecciones sirven para absorber nutrientes, no para almacenar agua."),
          c("Para reducir el número de células", false, "Las proyecciones están hechas de células y aumentan la superficie para la absorción."),
        ]),
      },
    ],
    summary: [
      "¿Puedes describir las partes de una célula animal y sus funciones?",
      "¿Puedes explicar las estructuras extra de una célula vegetal?",
      "¿Puedes explicar cómo la forma de una célula especializada se adapta a su tarea?",
      "¿Puedes explicar por qué las células siguen siendo pequeñas?",
    ],
  },

  photosynthesis: {
    hook:
      "Una patata se queda en un armario oscuro durante un mes. Le sale un brote pálido y fino. La misma patata en el alféizar de una ventana produce un brote corto y verde. La patata tenía la misma energía almacenada en los dos sitios. En el armario no tenía luz.",
    why:
      "La fotosíntesis convierte la energía luminosa en la energía química de la glucosa. Todo lo que construye una planta empieza ahí. Toda cadena alimentaria empieza ahí también. Pero una planta no es un panel solar que solo funciona con luz. También respira, todo el tiempo, en cada célula. El equilibrio entre esas dos velocidades explica el intercambio de gases de la hoja.",
    sections: [
      {
        heading: "La reacción y dónde ocurre",
        paragraphs: [
          "La fotosíntesis toma dióxido de carbono y agua. Usa energía de la luz. Construye glucosa y libera oxígeno. La ecuación con palabras dice todo esto en una línea: dióxido de carbono más agua da glucosa más oxígeno.",
          "La ecuación química ajustada usa seis de cada uno: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. La reacción ocurre dentro de los cloroplastos. Un cloroplasto contiene clorofila, el pigmento verde que absorbe la luz.",
          "Una célula de raíz no tiene cloroplastos, así que una raíz no puede fabricar su propio azúcar. Las raíces dependen de las hojas que tienen encima. El oxígeno sale de la planta como gas, y el oxígeno viene de partir el agua, no del dióxido de carbono.",
        ],
        keyTerms: ["fotosíntesis", "cloroplasto", "clorofila", "glucosa"],
        question: "¿Dónde ocurre la fotosíntesis?",
        choices: [
          c("En los cloroplastos", true, "Los cloroplastos contienen clorofila, el pigmento verde que absorbe la luz. Las reacciones de la fotosíntesis ocurren ahí."),
          c("En las mitocondrias", false, "Las mitocondrias liberan energía de la glucosa durante la respiración. La fotosíntesis ocurre en los cloroplastos."),
          c("En el núcleo", false, "El núcleo guarda las instrucciones genéticas. La fotosíntesis ocurre en los cloroplastos."),
          c("En la pared celular", false, "La pared celular da fuerza a la célula. La fotosíntesis ocurre en los cloroplastos."),
        ],
        why: "Los cloroplastos contienen clorofila, el pigmento verde que absorbe la luz. Las reacciones de la fotosíntesis ocurren ahí.",
        rule: "La fotosíntesis usa energía luminosa para construir glucosa a partir de dióxido de carbono y agua dentro de los cloroplastos, liberando oxígeno.",
        quickGo: q("Una célula de raíz no tiene cloroplastos. ¿Qué significa eso?", [
          c("La raíz no puede fabricar su propio azúcar", true, "Sin cloroplastos, una célula de raíz no puede hacer la fotosíntesis. Depende del azúcar fabricado en las hojas y transportado hacia abajo."),
          c("La raíz no puede respirar", false, "Las células de la raíz siguen respirando. Usan azúcar fabricado en las hojas."),
          c("La raíz no puede absorber agua", false, "Las células de pelo radical absorben agua por ósmosis. No necesitan cloroplastos para eso."),
          c("La raíz no puede almacenar almidón", false, "Las raíces pueden almacenar almidón fabricado a partir del azúcar transportado desde las hojas."),
        ]),
        formula: {
          notation: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
          meaning: "El dióxido de carbono y el agua reaccionan usando energía luminosa para formar glucosa y oxígeno. C es carbono, H es hidrógeno y O es oxígeno.",
          example: "Seis moléculas de dióxido de carbono y seis moléculas de agua dan una molécula de glucosa y seis moléculas de oxígeno.",
        },
      },
      {
        heading: "El factor más lento fija la velocidad",
        paragraphs: [
          "Más luz suele aumentar la velocidad de la fotosíntesis. La subida no continúa para siempre. En una gráfica de velocidad frente a intensidad de luz, la línea sube mientras la luz es limitante y después se aplana.",
          "En la parte plana, la luz ya no es limitante. La concentración de dióxido de carbono o la temperatura ha tomado el relevo. El factor con menor suministro es el factor limitante, y solo ese factor puede aumentar la velocidad ahora.",
          "El dióxido de carbono funciona de forma muy parecida a la luz: aumentarlo eleva la velocidad hasta que la línea se nivela. La temperatura se comporta de otra manera. El calor acelera las reacciones enzimáticas, pero por encima de un óptimo los enzimas sufren desnaturalización y la velocidad cae bruscamente.",
        ],
        keyTerms: ["factor limitante", "desnaturalización", "óptimo"],
        question: "Una gráfica de intensidad de luz se aplana. ¿Qué significa la meseta?",
        choices: [
          c("Otro factor está limitando ahora la velocidad", true, "Una meseta es una velocidad que dejó de subir, no una velocidad cero. Otra cosa, como el dióxido de carbono o la temperatura, fija ahora la velocidad."),
          c("La fotosíntesis se ha detenido", false, "Una meseta es una velocidad que dejó de subir, no una velocidad cero. La fotosíntesis sigue ocurriendo."),
          c("La luz sigue siendo el factor limitante", false, "Si la luz siguiera siendo limitante, más luz seguiría aumentando la velocidad. En la meseta, otro factor ha tomado el relevo."),
          c("La planta se ha quedado sin clorofila", false, "La planta sigue teniendo clorofila. La meseta significa que otro factor limita la velocidad."),
        ],
        why: "Una meseta es una velocidad que dejó de subir, no una velocidad cero. Otra cosa, como el dióxido de carbono o la temperatura, fija ahora la velocidad.",
        rule: "El factor con menor suministro limita la velocidad; una meseta significa que otro factor ha tomado el relevo.",
        quickGo: q("¿Por qué cae bruscamente la velocidad de la fotosíntesis por encima de la temperatura óptima?", [
          c("Los enzimas se desnaturalizan y pierden su forma", true, "Por encima del óptimo, el calor extra rompe los enlaces débiles que mantienen la forma del enzima. El centro activo se deforma y el enzima deja de funcionar."),
          c("La planta se queda sin luz", false, "La luz no es la causa. La caída se debe al calor que daña los enzimas."),
          c("Los cloroplastos desaparecen", false, "Los cloroplastos siguen ahí, pero los enzimas de dentro han perdido su forma."),
          c("El dióxido de carbono deja de difundir", false, "El dióxido de carbono sigue difundiendo. Los enzimas no pueden usarlo porque se han desnaturalizado."),
        ]),
      },
      {
        heading: "Las plantas también respiran, todo el tiempo",
        paragraphs: [
          "La respiración libera energía de la glucosa. Ocurre en cada célula viva, en la oscuridad y con luz. La fotosíntesis necesita clorofila y luz, así que una hoja a la luz del día realiza los dos procesos a la vez.",
          "Por la noche la hoja solo respira. Los dos procesos usan los mismos dos gases, en direcciones opuestas. La dirección del intercambio de gases se sigue de las dos velocidades.",
          "En la oscuridad, entra oxígeno y sale dióxido de carbono. Con luz brillante, la fotosíntesis suele ser más rápida, así que entra dióxido de carbono y sale oxígeno. En el punto de compensación las dos velocidades son iguales y no hay intercambio neto de gas.",
        ],
        keyTerms: ["respiración", "punto de compensación", "intercambio neto"],
        question: "¿Por qué toma una hoja oxígeno por la noche?",
        choices: [
          c("Está respirando y no hace la fotosíntesis", true, "Por la noche no hay luz, así que la fotosíntesis se detiene. La respiración continúa en cada célula viva, usando oxígeno y liberando dióxido de carbono."),
          c("Hace la fotosíntesis más rápido de lo que respira", false, "Por la noche no hay luz, así que la fotosíntesis no puede ocurrir."),
          c("Ha dejado de respirar", false, "La respiración nunca se detiene en una célula viva. Continúa de día y de noche."),
          c("Fabrica glucosa a partir de oxígeno", false, "La fotosíntesis fabrica glucosa a partir de dióxido de carbono y agua, no de oxígeno."),
        ],
        why: "Por la noche no hay luz, así que la fotosíntesis se detiene. La respiración continúa en cada célula viva, usando oxígeno y liberando dióxido de carbono.",
        rule: "Las plantas respiran todo el tiempo; el intercambio de gases es el resultado neto de la fotosíntesis y la respiración.",
        quickGo: q("En el punto de compensación, ¿qué es verdad?", [
          c("La fotosíntesis y la respiración son iguales, así que no hay intercambio neto de gases", true, "En el punto de compensación las dos velocidades son iguales. Los gases producidos por un proceso son usados por el otro, así que no hay intercambio neto."),
          c("La fotosíntesis se ha detenido", false, "La fotosíntesis sigue ocurriendo. Es igual a la respiración, no se ha detenido."),
          c("La respiración se ha detenido", false, "La respiración nunca se detiene en una célula viva. Es igual a la fotosíntesis en este punto."),
          c("La planta no está viva", false, "La planta está viva. Los dos procesos están equilibrados."),
        ]),
      },
      {
        heading: "Prueba la afirmación, no solo la digas",
        paragraphs: [
          "La elodea en agua desprende burbujas de oxígeno. Aleja la lámpara y salen menos burbujas. Representa la velocidad frente a la distancia y la curva baja.",
          "Las burbujas son solo una medida indirecta de la velocidad. Cuentan un producto de la fotosíntesis. Esa cuenta significa algo solo si nada más cambia. La temperatura, el dióxido de carbono y la salud de la planta deben mantenerse constantes.",
          "Repite cada cuenta y deja descansar la planta entre lecturas. Una afirmación sobre un factor limitante es una afirmación sobre una prueba justa: cambia un factor, mantén los demás y encuentra dónde la velocidad deja de responder. Sin ese control, un cambio de velocidad podría tener la causa equivocada.",
        ],
        keyTerms: ["prueba justa", "control"],
        question: "¿Por qué debe mantenerse constante la temperatura al probar la intensidad de luz?",
        choices: [
          c("Para que la temperatura no afecte a la velocidad y confunda el resultado", true, "La temperatura también afecta a la velocidad. Si cambia mientras cambia la luz, no puedes saber qué factor causó el cambio. Por eso debe controlarse."),
          c("Porque la temperatura detiene la fotosíntesis", false, "La temperatura no detiene la fotosíntesis a temperatura ambiente normal. Afecta a la velocidad, por eso debe controlarse."),
          c("Porque las burbujas están hechas de calor", false, "Las burbujas son gas oxígeno, no calor."),
          c("Porque la luz no puede brillar en agua caliente", false, "La luz brilla a través del agua caliente. La temperatura se controla para mantener la prueba justa."),
        ],
        why: "La temperatura también afecta a la velocidad. Si cambia mientras cambia la luz, no puedes saber qué factor causó el cambio. Por eso debe controlarse.",
        rule: "Una prueba justa cambia un factor y mantiene los demás constantes, para que el resultado se pueda relacionar con el factor cambiado.",
        quickGo: q("¿Por qué contar burbujas de oxígeno es una medida indirecta de la velocidad de la fotosíntesis?", [
          c("El oxígeno es un producto, así que más burbujas por minuto significa una velocidad mayor", true, "La fotosíntesis libera oxígeno. Contar burbujas por minuto da una medida de la velocidad a la que ocurre la reacción, siempre que los demás factores estén controlados."),
          c("Las burbujas muestran que la planta está respirando", false, "La respiración usa oxígeno. Las burbujas son oxígeno liberado por la fotosíntesis."),
          c("Las burbujas miden la intensidad de la luz", false, "Las burbujas miden la velocidad de la fotosíntesis, no la intensidad de la luz directamente."),
          c("Las burbujas están hechas de dióxido de carbono", false, "Las burbujas son oxígeno, un producto de la fotosíntesis."),
        ]),
      },
    ],
    summary: [
      "¿Puedes describir la reacción de la fotosíntesis y dónde ocurre?",
      "¿Puedes explicar qué es un factor limitante?",
      "¿Puedes explicar por qué las plantas respiran todo el tiempo?",
      "¿Puedes describir una prueba justa para la velocidad de la fotosíntesis?",
    ],
  },
};
