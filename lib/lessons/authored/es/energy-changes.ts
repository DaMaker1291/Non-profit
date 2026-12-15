import type { AuthoredLesson } from "../../../lesson-contract";

// Spanish draft of the chemistry energy changes lesson. The structure, IDs,
// equations, numbers, figures and original accepted answers are unchanged.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "energy-changes",
  version: "1.1.0",
  subject: "chemistry",
  curriculum: {
    reference:
      "Química de secundaria y bachillerato, cambios de energía: reacciones exotérmicas y endotérmicas, energías de enlace, perfiles de reacción y calorimetría",
    level: "Educación Secundaria a Bachillerato",
    note:
      "Alcance citado a partir del contenido curricular publicado sobre cambios de energía. Todas las explicaciones, ejemplos, prácticas y evaluaciones son originales; no se reproduce texto de currículo, pregunta de examen ni criterio de corrección.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Clasifica una reacción como exotérmica o endotérmica. Usa el cambio de temperatura y el signo de ΔH. Di qué describe el signo.",
      evidence:
        "Para un calentador de manos, una bolsa fría y la combustión del metano, el alumno dice si el entorno se calienta o se enfría, da el signo de ΔH y explica que el signo describe el sistema, no el termómetro.",
    },
    {
      statement:
        "Calcula ΔH a partir de las entalpías de enlace. Di por qué la respuesta es solo una estimación.",
      evidence:
        "Para H₂ + Cl₂ → 2HCl, el alumno suma los enlaces rotos (436 + 243 = 679), suma los enlaces formados (2 × 432 = 864), informa ΔH = −185 kJ/mol y dice que las entalpías medias de enlace hacen que el resultado sea aproximado.",
    },
    {
      statement:
        "Usa q = m c ΔT para hallar el calor intercambiado. Divídelo entre los moles para obtener ΔH por mol.",
      evidence:
        "El alumno calcula q para una masa y una subida de temperatura dadas, convierte julios en kilojulios, divide entre la cantidad que reaccionó y asigna el signo según si el agua se calentó o se enfrió.",
    },
    {
      statement:
        "Distingue la energía de activación de ΔH en un perfil de reacción. Di qué cambia un catalizador.",
      evidence:
        "El alumno marca Eₐ como la subida desde los reactivos hasta el máximo y ΔH como la diferencia entre los niveles de reactivos y productos, y afirma que un catalizador baja Eₐ sin mover ninguno de los dos niveles.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["rates-reaction", "energy-conservation"],
    check: [
      {
        id: "d1",
        question:
          "El hidrógeno y el oxígeno no reaccionan a temperatura ambiente. La reacción libera mucha energía. ¿Por qué no ocurre?",
        answer:
          "Las moléculas tienen que chocar primero. Un choque debe llevar energía suficiente para romper los enlaces. Después se pueden formar enlaces nuevos. A temperatura ambiente muy pocos choques tienen esa energía. Por eso la reacción es muy lenta. Aun así libera energía en conjunto. Solo es demasiado lenta para verla.",
        targets: ["rates-reaction"],
      },
      {
        id: "d2",
        question:
          "Una pelota cae, choca contra el suelo y se para. ¿Se destruyó su energía? Di a dónde fue.",
        answer:
          "No. El almacén de energía cinética de la pelota se vació. La energía pasó al almacén térmico de la pelota, del suelo y del aire. Parte se convirtió en sonido. La energía total del sistema más amplio es la misma.",
        targets: ["energy-conservation"],
      },
    ],
  },

  introduction: {
    hook:
      "Abre un calentador de manos y se pone caliente. Rompe una bolsa fría y se pone fría. Las dos son reacciones químicas. Ninguna está enchufada. La diferencia es la dirección de la energía. En el calentador de manos, los productos guardan menos entalpía que los reactivos. La energía que sobra sale como calor. En la bolsa fría, los productos guardan más. Esa energía extra sale de tu mano.",
    why:
      "Los cambios de energía son cómo la química se paga a sí misma. Un combustible es útil porque al quemarlo libera energía. Una bolsa fría es útil porque disolver una sal absorbe energía. La misma contabilidad explica un perfil de reacción. Explica por qué el perfil tiene una colina. Explica por qué un catalizador hace una reacción más rápida. No hace que la reacción libere más energía. También explica un resultado de calorimetría. Una subida de temperatura tiene que dividirse entre la cantidad que reaccionó. Una sola definición de exotérmico no puede responder a esas preguntas.",
  },

  explanation: [
    {
      heading: "El signo de ΔH dice hacia dónde fue la energía",
      paragraphs: [
        "La entalpía es la energía que guarda un sistema a presión constante. Una reacción puede cambiar lo que guarda. Los productos pueden quedar por debajo de los reactivos. Pueden quedar por encima. ΔH es la diferencia. Es productos menos reactivos. Cuando los productos guardan menos, ΔH es negativo. Esa reacción es exotérmica. La energía que salió del sistema calienta el entorno. Cuando los productos guardan más, ΔH es positivo. Esa reacción es endotérmica. Toma energía del entorno, así que el entorno se enfría.",
        "El termómetro lee el entorno, no el sistema. Por eso el signo puede parecer al revés. Una reacción exotérmica tiene ΔH negativo. Aun así calienta la disolución. Una reacción endotérmica tiene ΔH positivo. Enfría la disolución. Una reacción que no parece ni caliente ni fría también puede cambiar de energía. El cambio puede ser pequeño. La reacción también puede ser lenta. El calor entonces sale tan rápido como entra.",
      ],
    },
    {
      heading: "Romper enlaces cuesta energía; formar enlaces la devuelve",
      paragraphs: [
        "Un enlace covalente es una organización estable de electrones compartidos. Separar los átomos cuesta energía. Por eso todo enlace roto en los reactivos es un coste. Formar un enlace nuevo libera energía. Por eso todo enlace formado en los productos es un pago. Una reacción es exotérmica cuando los pagos son mayores que los costes. Romper un enlace no libera energía. La contabilidad total simplemente tiene más entradas que salidas.",
        "Las entalpías de enlace son medias. Cada una se mide para un enlace en estado gaseoso. Por eso el total es una estimación, no un valor exacto. El mismo enlace O–H tiene entalpías ligeramente distintas en el agua y en un alcohol. La tabla da una media entre muchos compuestos. El método predice bien el signo. También predice bien el tamaño aproximado. No puede sustituir a un calorímetro cuando hace falta un valor exacto. El cálculo también supone que todos los enlaces de la lista se rompen. Eso es cierto para los átomos. El mecanismo puede romper enlaces distintos.",
      ],
    },
    {
      heading: "La calorimetría mide el calor; después el mol lo divide",
      paragraphs: [
        "El recipiente que contiene el agua se llama calorímetro. Un experimento de calorimetría deja que la reacción caliente o enfríe una masa conocida de agua. La energía intercambiada es la masa del agua por su capacidad calorífica específica. Multiplícalo por el cambio de temperatura. La capacidad calorífica específica es la energía necesaria para subir un gramo un grado Celsius. Para el agua es unos 4.18 julios por gramo y grado. El resultado, q, es el calor de la cantidad que reaccionó en ese experimento. No es el calor de un mol entero.",
        "Para informar ΔH por mol, divide q entre el número de moles que reaccionaron. Convierte julios en kilojulios antes de informar kilojulios por mol. Después elige el signo según el cambio de temperatura. Si el agua se calentó, la reacción liberó calor. Por eso ΔH es negativo. La división es donde fallan muchas respuestas. q es una energía total. No tiene significado por mol hasta que se divide entre la cantidad.",
      ],
    },
    {
      heading: "Un perfil muestra una barrera y una diferencia",
      paragraphs: [
        "Un perfil de reacción representa la energía frente al avance de la reacción. Los reactivos están en un nivel. Los productos están en otro. Entre ellos hay un máximo. La subida desde los reactivos hasta el máximo es la energía de activación. Es la energía mínima que necesitan las partículas que chocan para iniciar la reacción. La diferencia entre los dos niveles es ΔH. Son dos alturas distintas. Confundirlas es el error que mejor expone el diagrama.",
        "Un catalizador abre otra ruta. Baja el máximo, así que más choques tienen energía suficiente. La velocidad aumenta. El catalizador no mueve los niveles de reactivos ni de productos. Por eso ΔH no cambia. En una reacción exotérmica los productos quedan por debajo de los reactivos. En una endotérmica quedan por encima. El perfil es un esquema. Muestra la barrera y la diferencia. No muestra cada paso de un mecanismo real.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.equation",
      body:
        "La ecuación ajustada fija cuántos enlaces se rompen y cuántos se forman. Una molécula de hidrógeno y una de cloro rompen tres enlaces en total. Después se forman dos moléculas de cloruro de hidrógeno con dos enlaces nuevos.",
      notation: "H₂ + Cl₂ → 2HCl",
      caption:
        "La ecuación está ajustada. Cada lado tiene dos átomos de hidrógeno y dos de cloro. Usa H–H 436, Cl–Cl 243 y H–Cl 432 kJ/mol. Entonces ΔH = 679 − 864 = −185 kJ/mol.",
    },
    {
      id: "r2",
      kind: "chemistry.calculation",
      body:
        "La ecuación de la calorimetría cuenta el calor ganado por el agua. La masa tiene que estar en gramos. La capacidad calorífica específica tiene que estar en julios por gramo y grado. El cambio de temperatura tiene que estar en grados Celsius. El resultado está en julios.",
      notation: "q = m × c × ΔT",
      caption:
        "El agua tiene una masa de 100 g y se calienta 6.8 °C. Entonces q = 100 × 4.18 × 6.8 = 2842.4 J. Ese es el calor de la cantidad que reaccionó. Todavía no es un cambio de entalpía por mol.",
    },
    {
      id: "r3",
      kind: "chemistry.particle-model",
      body:
        "En el máximo, las partículas que chocan tienen energía suficiente para empezar a romper los enlaces antiguos. El máximo es un estado de transición. No es un producto estable. Las partículas que no lo alcanzan rebotan sin cambiar. Por eso una reacción favorable puede seguir siendo lenta.",
      notation: "reactivos → estado de transición → productos",
      caption:
        "La barrera es la energía de activación. La diferencia entre los niveles de reactivos y productos es ΔH. Un catalizador baja la barrera. No cambia la diferencia.",
    },
    {
      id: "r4",
      kind: "chemistry.formula",
      body:
        "La contabilidad de enlaces es una resta, y el orden importa. Suma todos los enlaces rotos en los reactivos. Suma todos los enlaces formados en los productos. Después resta el segundo total del primero. Un resultado negativo significa que los enlaces formados liberaron más de lo que los enlaces rotos absorbieron.",
      notation: "ΔH = Σ(enlaces rotos) − Σ(enlaces formados)",
      caption:
        "Para H₂ + Cl₂ → 2HCl: 679 − 864 = −185 kJ/mol. La respuesta es una estimación. Las entalpías de enlace son medias, no valores de esta reacción.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Calcula ΔH para H₂ + Cl₂ → 2HCl. Usa H–H 436, Cl–Cl 243 y H–Cl 432 kJ/mol. Di si la reacción es exotérmica o endotérmica.",
      steps: [
        {
          move: "Anota los enlaces rotos en los reactivos: un H–H y un Cl–Cl.",
          why:
            "Romper enlaces es el coste de energía. Cuenta todo enlace de los reactivos que se rompe antes de mirar ningún enlace de los productos.",
        },
        {
          move: "Suma las entalpías de enlace: 436 + 243 = 679 kJ/mol absorbidos.",
          why:
            "Son medias de enlaces gaseosos. El total estima la energía necesaria para separar los reactivos en átomos.",
        },
        {
          move: "Anota y suma los enlaces formados: dos enlaces H–Cl. Eso es 2 × 432 = 864 kJ/mol liberados.",
          why:
            "Se forman dos enlaces H–Cl. La ecuación ajustada forma dos moléculas de cloruro de hidrógeno, no una.",
        },
        {
          move: "Resta la energía liberada de la energía absorbida. ΔH = 679 − 864 = −185 kJ/mol.",
          why:
            "Un resultado negativo significa que formar enlaces liberó más de lo que absorber romper enlaces. Por eso la reacción es exotérmica.",
        },
      ],
      answer: "ΔH = −185 kJ/mol, así que la reacción es exotérmica.",
    },
    {
      id: "w2",
      prompt:
        "Una reacción eleva la temperatura de 100 g de agua en 6.8 °C. La cantidad que reacciona es 0.0500 mol. Toma c = 4.18 J/g °C. Calcula ΔH por mol.",
      steps: [
        {
          move: "Calcula el calor ganado por el agua: q = 100 × 4.18 × 6.8 = 2842.4 J.",
          why:
            "La masa del agua, su capacidad calorífica específica y su subida de temperatura son los datos. Juntos dan la energía que absorbió. La unidad es el julio.",
        },
        {
          move: "Convierte el calor en kilojulios: 2842.4 ÷ 1000 = 2.8424 kJ.",
          why:
            "ΔH por mol suele informarse en kilojulios por mol. Por eso convierte primero los julios.",
        },
        {
          move: "Divide entre la cantidad que reacciona: 2.8424 ÷ 0.0500 = 56.848 kJ/mol.",
          why:
            "El experimento midió el calor de 0.0500 mol. No midió un mol entero, así que hay que escalarlo a uno.",
        },
        {
          move: "Elige el signo. El agua se calentó, así que la reacción liberó calor. Eso da ΔH = −56.8 kJ/mol.",
          why:
            "El termómetro mide el entorno. Una subida de temperatura significa que el sistema perdió entalpía hacia el entorno.",
        },
      ],
      answer: "ΔH = −56.8 kJ/mol, así que la reacción es exotérmica.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Romper enlaces libera energía, y por eso un combustible que arde da calor.",
      whyItFails:
        "Romper cualquier enlace consume energía. Un enlace es una organización estable. Separarlo cuesta. Un combustible arde de forma exotérmica por otro motivo. Los enlaces nuevos del dióxido de carbono y del agua liberan más energía. Los enlaces rotos del combustible y del oxígeno absorbieron menos. El calor es la diferencia. No viene de la ruptura.",
      correction:
        "Escribe la contabilidad en dos líneas. Los enlaces rotos son un coste. Los enlaces formados son un pago. El signo de ΔH es pagos menos costes.",
      contrast: {
        wrong: "los enlaces del combustible se rompen y liberan el calor",
        right:
          "romper los enlaces del combustible cuesta energía; formar dióxido de carbono y agua libera más, así que la diferencia sale como calor",
      },
    },
    {
      id: "m2",
      belief: "Una reacción exotérmica tiene ΔH positivo, porque la temperatura sube.",
      whyItFails:
        "ΔH describe el sistema. La temperatura describe el entorno. En una reacción exotérmica el sistema pierde entalpía hacia el entorno. Por eso ΔH es negativo, aunque el termómetro suba. Una reacción endotérmica tiene ΔH positivo. Enfría el entorno.",
      correction:
        "Decide el signo por la dirección de la transferencia de energía. No lo leas en el termómetro. Exotérmica significa que la energía sale del sistema, así que ΔH es negativo.",
      contrast: {
        wrong: "la mezcla se puso más caliente, así que ΔH tiene que ser positivo",
        right:
          "la mezcla se puso más caliente porque el sistema liberó entalpía, así que ΔH es negativo",
      },
    },
    {
      id: "m3",
      belief: "El q de m c ΔT ya es el cambio de entalpía por mol.",
      whyItFails:
        "q es el calor intercambiado por la cantidad que reaccionó en ese experimento. Su unidad es el julio. La entalpía por mol necesita q dividido entre los moles. Después hay que convertir a kilojulios por mol. Elige el signo según el cambio de temperatura. Informar solo q da una energía total. Ese total depende de cuánto usaste.",
      correction:
        "Lleva las unidades. q está en julios. n está en moles. q ÷ n está en julios por mol. Convierte a kilojulios por mol solo después de la división.",
      contrast: {
        wrong: "q = 2842.4 J, así que ΔH = 2842.4 kJ/mol",
        right:
          "q = 2842.4 J para 0.0500 mol, así que ΔH = −2.8424 ÷ 0.0500 = −56.8 kJ/mol",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Usa las entalpías de enlace para calcular ΔH de N₂ + 3H₂ → 2NH₃. N≡N 945, H–H 436 y N–H 391 kJ/mol.",
      hint:
        "Cuenta tres enlaces H–H rotos y seis enlaces N–H formados; los coeficientes de la ecuación ajustada deciden los dos recuentos.",
      answer:
        "Enlaces rotos = 945 + 3 × 436 = 2253 kJ/mol. Enlaces formados = 6 × 391 = 2346 kJ/mol. ΔH = 2253 − 2346 = −93 kJ/mol, así que la reacción es exotérmica.",
      feedback: {
        correct:
          "Correcto. Los seis enlaces N–H vienen de dos moléculas de NH₃, cada una con tres enlaces N–H; el signo negativo significa que los enlaces formados liberaron más de lo que absorbieron los enlaces rotos.",
        incorrect:
          "Revisa los recuentos: se rompen tres enlaces H–H y dos moléculas de NH₃ forman seis enlaces N–H. Después resta los enlaces formados de los enlaces rotos.",
      },
    },
    {
      id: "p2",
      prompt:
        "25.0 cm³ de ácido clorhídrico 1.00 mol/dm³ se neutralizan con hidróxido de sodio en exceso. La temperatura sube 6.5 °C. Calcula q y después ΔH por mol de agua formada. Supón que la disolución tiene la densidad y la capacidad calorífica específica del agua.",
      hint:
        "25.0 cm³ de disolución son unos 25.0 g. Convierte el volumen a dm³ antes de hallar los moles: 25.0 cm³ = 0.0250 dm³.",
      answer:
        "q = 25.0 × 4.18 × 6.5 = 679.25 J = 0.679 kJ. Moles de ácido = 1.00 × 0.0250 = 0.0250 mol, y cada mol de ácido forma un mol de agua. ΔH = −0.679 ÷ 0.0250 = −27.2 kJ/mol.",
      feedback: {
        correct:
          "Correcto. El signo es negativo porque la temperatura subió, y la división entre 0.0250 mol es lo que convierte el calor medido en un cambio de entalpía molar.",
        incorrect:
          "Dos comprobaciones: 25.0 cm³ son 0.0250 dm³, no 25 dm³; y q tiene que dividirse entre los moles antes de llamarlo ΔH por mol.",
      },
    },
    {
      id: "p3",
      prompt:
        "Una reacción exotérmica tiene reactivos a 120 kJ/mol y productos a 50 kJ/mol. El máximo de su perfil está a 270 kJ/mol. Indica la energía de activación y ΔH. Explica qué cambia un catalizador y qué no cambia.",
      hint:
        "Eₐ es la subida desde los reactivos hasta el máximo; ΔH es el nivel de los productos menos el nivel de los reactivos.",
      answer:
        "Eₐ = 270 − 120 = 150 kJ/mol. ΔH = 50 − 120 = −70 kJ/mol. Un catalizador baja el máximo, así que Eₐ disminuye, pero no mueve los niveles de reactivos ni de productos, así que ΔH sigue en −70 kJ/mol.",
      feedback: {
        correct:
          "Correcto. La barrera se mide desde los reactivos, mientras que ΔH se mide entre los dos niveles; por eso un catalizador puede cambiar uno sin cambiar el otro.",
        incorrect:
          "Eₐ es la subida desde los reactivos hasta el máximo (150 kJ/mol), no la altura del máximo sobre cero; ΔH es productos menos reactivos, así que 50 − 120 = −70 kJ/mol.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Calcula ΔH para H₂ + Br₂ → 2HBr. Usa H–H 436, Br–Br 193 y H–Br 366 kJ/mol.",
      modelAnswer: "ΔH = −103 kJ/mol",
      marking: [
        "Suma los enlaces rotos: 436 + 193 = 629 kJ/mol.",
        "Suma los enlaces formados: 2 × 366 = 732 kJ/mol, y después informa 629 − 732 = −103 kJ/mol.",
      ],
      check: {
        accepted: [
          "−103 kJ/mol",
          "-103 kJ/mol",
          "ΔH = −103 kJ/mol",
          "ΔH = -103 kJ/mol",
          "−103",
          "-103",
        ],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Una reacción eleva la temperatura de 50.0 g de agua en 4.0 °C. Calcula el calor ganado por el agua. Toma c = 4.18 J/g °C.",
      modelAnswer: "836 J",
      marking: [
        "Usa q = m c ΔT con la masa en gramos y el cambio de temperatura en grados.",
        "Informa 50.0 × 4.18 × 4.0 = 836 J con la unidad.",
      ],
      check: {
        accepted: ["836 J", "836", "0.836 kJ"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Un catalizador hace una reacción más rápida. El cambio de entalpía con y sin catalizador es el mismo. Explica por qué las dos afirmaciones son ciertas.",
      modelAnswer:
        "Un catalizador abre otra ruta. Esa ruta tiene una energía de activación más baja. Por eso más choques tienen energía suficiente para reaccionar. La velocidad sube. El catalizador no cambia la energía de los reactivos ni de los productos. ΔH es la diferencia entre esos dos niveles. Por eso ΔH no cambia. El catalizador baja la barrera entre los niveles. No mueve los niveles. El catalizador tampoco se consume. Por eso puede repetir la misma ruta muchas veces.",
      marking: [
        "Explica que un catalizador baja la energía de activación al ofrecer una ruta alternativa.",
        "Relaciona la barrera más baja con una fracción mayor de choques eficaces y, por tanto, con una velocidad mayor.",
        "Afirma que los niveles de energía de reactivos y productos, y por tanto ΔH, no cambian.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Un alumno planea un experimento de calorimetría. El zinc reacciona con una disolución de sulfato de cobre(II). Describe las medidas necesarias. Explica cómo hallar el calor intercambiado. Después explica cómo hallar ΔH por mol. Indica un cambio que reduciría la pérdida de calor.",
      modelAnswer:
        "Mide un volumen conocido de disolución de sulfato de cobre(II). Supón que su densidad es la del agua para obtener la masa. Anota la temperatura inicial. Añade una cantidad conocida de zinc en exceso. Agita. Anota la temperatura máxima alcanzada. Calcula el calor ganado por la disolución con q = m c ΔT, usando c = 4.18 J/g °C. Halla los moles de sulfato de cobre(II) que reaccionaron. Usa su concentración y su volumen. Convierte q en kilojulios. Divide entre esos moles. La reacción es exotérmica, así que la disolución se calienta y ΔH es negativo: ΔH = −q/n. Usa un vaso aislado o una tapa. Eso reduce la pérdida de calor al entorno. Añade el zinc deprisa para no perder la temperatura máxima.",
      marking: [
        "Mide el volumen o la masa de la disolución, la temperatura inicial y la temperatura máxima después de añadir el zinc.",
        "Usa q = m c ΔT con la masa de la disolución y la subida de temperatura, y convierte julios en kilojulios.",
        "Divide q entre los moles de sulfato de cobre(II) que reaccionaron y da signo negativo a ΔH porque la disolución se calentó.",
        "Indica una mejora real, como un recipiente aislado o una tapa, que reduce la pérdida de calor al entorno.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Una bolsa fría contiene nitrato de amonio sólido separado del agua por un precinto. Cuando se rompe el precinto, la sal se disuelve y la bolsa se enfría. Explica por qué se enfría la bolsa usando ΔH y el entorno. Predice el signo de ΔH para la disolución.",
      whyItTransfers:
        "La lección usó una reacción entre dos productos químicos. Aquí el proceso es una disolución, y el alumno tiene que trasladar la misma contabilidad entre sistema y entorno a un cambio físico en lugar de una reacción, y después elegir el signo según la dirección de la transferencia de energía.",
      answer:
        "La disolución del nitrato de amonio es endotérmica: el proceso absorbe más energía de la que libera. El sistema (la sal y el agua) gana entalpía, así que ΔH es positivo. Esa energía viene del entorno, incluidos el agua y la bolsa, así que su energía térmica baja y la bolsa se siente fría. La energía no se destruyó; pasó del entorno al sistema. La bolsa es útil porque la sensación de frío dura mientras la sal se sigue disolviendo.",
      marking: [
        "Identifica el proceso como endotérmico y da signo positivo a ΔH.",
        "Explica que la energía se toma del entorno, bajando su temperatura.",
        "Usa la conservación de la energía en lugar de decir que el frío se crea o que la energía desaparece.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Indica la relación entre romper enlaces, formar enlaces y el signo de ΔH.",
      answer:
        "Romper enlaces absorbe energía y formar enlaces la libera. ΔH es la energía absorbida menos la energía liberada; un ΔH negativo significa que se liberó más de lo que se absorbió, así que la reacción es exotérmica.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Una reacción eleva la temperatura de 150 g de agua en 10.0 °C. Tomando c = 4.18 J/g °C, calcula el calor ganado por el agua.",
      answer: "q = 150 × 4.18 × 10.0 = 6270 J, o 6.27 kJ.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Explica por qué la energía de activación en un perfil de reacción no es la misma cantidad que ΔH.",
      answer:
        "La energía de activación es la altura desde los reactivos hasta el máximo, la barrera que tiene que superar un choque. ΔH es la diferencia entre los niveles de reactivos y productos. Un catalizador puede bajar la barrera sin cambiar ΔH.",
      when: "month-later",
    },
  ],

  summary: [
    "ΔH es la entalpía de los productos menos la de los reactivos. Es negativa en las reacciones exotérmicas y positiva en las endotérmicas.",
    "Romper enlaces cuesta energía. Formar enlaces la libera. Por eso ΔH = enlaces rotos − enlaces formados. Las entalpías medias de enlace hacen que el resultado sea una estimación.",
    "La calorimetría da q = m c ΔT para la cantidad que reaccionó. Divide entre los moles. Después convierte a kilojulios por mol.",
    "En un perfil, Eₐ es la subida desde los reactivos hasta el máximo. ΔH es la diferencia entre los dos niveles. Un catalizador cambia solo la subida.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Toda ecuación y todo cálculo también se dicen con palabras, y el perfil de reacción se describe como una lista ordenada de niveles y alturas en lugar de una curva de color.",
    },
    {
      need: "colour-vision",
      alternative:
        "Exotérmico y endotérmico se etiquetan con palabras y signos, no solo con colores; el máximo y los niveles del perfil llevan etiquetas de texto.",
    },
    {
      need: "dyslexia",
      alternative:
        "Cada cálculo sigue el mismo patrón de cuatro líneas: la relación, la sustitución con unidades, el resultado en kilojulios y el signo con su motivo.",
    },
    {
      need: "motor",
      alternative:
        "Todas las respuestas se escriben o se seleccionan; no hay que arrastrar, dibujar ni redimensionar ningún diagrama para completar la lección.",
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
        "Todas las explicaciones, ejemplos, prácticas, evaluaciones y la descripción del perfil de reacción son originales de OpenMind.",
    },
    {
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Alcance citado a partir del contenido curricular publicado de química del GCSE sobre cambios de energía.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-10",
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
      lessonVersion: "1.1.0",
    },
  ],
};
