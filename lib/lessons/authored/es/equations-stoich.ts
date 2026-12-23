import type { AuthoredLesson } from "../../../lesson-contract";

// Spanish draft of the chemistry equations lesson. The structure, IDs,
// equations, numbers, figures and original accepted answers are unchanged.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "equations-stoich",
  version: "1.0.0",
  subject: "chemistry",
  curriculum: {
    reference: "Química de secundaria y bachillerato, química cuantitativa: ecuaciones químicas y el mol",
    level: "Educación Secundaria a Bachillerato",
    note: "Alcance citado a partir del contenido curricular publicado; no se reproduce texto de la especificación.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ajusta una ecuación con símbolos cambiando solo los números de delante. Explica por qué un número pequeño dentro de una fórmula no se puede cambiar nunca.",
      evidence:
        "Al ver la combustión del propano, el alumno escribe C₃H₈ + 5O₂ → 3CO₂ + 4H₂O y dice que cambiar H₂O por H₂O₂ habría inventado otra sustancia en lugar de ajustar la misma reacción.",
    },
    {
      statement:
        "Lee una ecuación ajustada como una razón de cantidades en moles. No es una receta en gramos.",
      evidence:
        "El alumno afirma que dos moles de hidrógeno producen dos moles de agua, y que la razón es de dos a dos independientemente de cuántos gramos se usen.",
    },
    {
      statement:
        "Calcula la masa de un producto a partir de la masa de un reactivo. Usa la masa molar relativa y la razón de cantidades.",
      evidence:
        "A partir de 4.4 g de propano, el alumno obtiene 0.1 mol, escala a 0.4 mol de agua con la razón y responde 7.2 g, en lugar de duplicar 4.4 g.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["atoms-elements", "linear-equations"],
    check: [
      {
        id: "d1",
        question: "En una reacción química, ¿qué ocurre con los átomos?",
        answer:
          "Se reorganizan en grupos nuevos. No se crea ningún átomo. No se destruye ningún átomo. Por eso cada elemento debe coincidir en los dos lados de una ecuación.",
        targets: ["atoms-elements"],
      },
      {
        id: "d2",
        question: "Resuelve 3x = 12 para x. Di qué hiciste en los dos lados.",
        answer: "x = 4. Se dividieron los dos lados entre tres.",
        targets: ["linear-equations"],
      },
    ],
  },

  introduction: {
    hook:
      "Una placa de gas quema metano con una llama azul y limpia. Una caldera defectuosa quema el mismo metano con una llama amarilla. Esa llama produce un gas que puede matar a personas mientras duermen. El combustible es el mismo. El aire no. La cantidad de oxígeno que llegó a la llama cambió el producto.",
    why:
      "La química tiene una afirmación central sobre los átomos. Una reacción nunca los crea. Nunca los destruye. Solo los reorganiza. Una ecuación tiene que registrar eso. Cuando el registro es correcto, la ecuación dice más. Dice cuánto de cada sustancia hace falta y cuánto se produce. Una fábrica, una caldera y un pulmón dependen de eso.",
  },

  explanation: [
    {
      heading: "Una ecuación registra la conservación. No es una descripción.",
      paragraphs: [
        "Una ecuación ajustada con símbolos muestra los mismos átomos antes y después de la reacción. El recuento no cambia. Solo cambia la organización de los átomos. La combustión del metano se escribe CH₄ + 2O₂ → CO₂ + 2H₂O. Cuenta el carbono: un átomo en cada lado. Cuenta el hidrógeno: cuatro átomos en cada lado. Cuenta el oxígeno: cuatro átomos en cada lado. Así, la ecuación registra una regla sobre la materia. La materia nunca se crea en una reacción. Tampoco se destruye. Por eso puedes comprobar una ecuación sin saber cómo ocurre la reacción. Cuenta cada elemento en los dos lados, un elemento cada vez. Si un recuento es distinto, la ecuación ha inventado o perdido materia. Ninguna reacción real hace eso. Esta comprobación también es como un examinador corrige una respuesta de ajuste. El propano, C₃H₈, necesita cinco O₂ para dar tres CO₂ y cuatro H₂O. El carbono es tres y tres. El hidrógeno es ocho y ocho. El oxígeno es diez y diez.",
        "Los números de una ecuación también son un plan para un proceso real. Una placa de gas quema metano con aire suficiente y da una llama azul. Una caldera defectuosa quema el mismo metano con poco aire. Esa llama amarilla produce monóxido de carbono, que puede matar a personas mientras duermen. El combustible no cambió. La cantidad de oxígeno que llegó a la llama cambió. Una ecuación ajustada es el registro. Te dice qué producto puede formar una cantidad de aire dada.",
      ],
    },
    {
      heading: "Un número delante cambia la cantidad. Un número dentro cambia la sustancia.",
      paragraphs: [
        "El número delante de una fórmula se llama coeficiente. Multiplica toda la especie. Dos O₂ significan cuatro átomos de oxígeno, no dos. El número pequeño dentro de una fórmula es un subíndice. Ese número pertenece a la propia sustancia. H₂O es agua. H₂O₂ es peróxido de hidrógeno, que es una lejía. Los dos son productos químicos reales, así que un subíndice nunca se puede cambiar. Cambiar H₂O por H₂O₂ es ajustar otra reacción. El recuento de átomos coincide y la química es falsa. Eso deja un único movimiento permitido, y solo uno. Poner un coeficiente delante de una fórmula entera, o cambiar un coeficiente. Sigue hasta que cada elemento coincida en los dos lados. Piénsalo como álgebra con átomos. Buscas multiplicadores enteros. El conjunto más pequeño de números enteros es la respuesta que espera un examinador. Un coeficiente que no queda entero suele indicar que la ecuación necesita duplicarse. Cambiar O₂ por O₃ crea ozono en lugar de oxígeno. El recuento puede coincidir. Las sustancias están mal.",
      ],
    },
    {
      heading: "Una ecuación ajustada es una razón de cantidades",
      paragraphs: [
        "Los coeficientes dan la razón en la que reaccionan las partículas. Dos H₂ más un O₂ dan dos H₂O. Dos moléculas se encuentran con una molécula y se forman dos moléculas de agua. Si cuentas en moles, la razón es idéntica. Un mol es un número fijo y muy grande de partículas. La razón es una razón de cantidades. Nunca es una razón de masas. Un mol de moléculas de oxígeno tiene una masa de 32 g. Un mol de moléculas de hidrógeno tiene una masa de 2 g. Por eso la razón en moles y la razón en masa son números totalmente distintos. Confundirlas es el error más común de este tema.",
        "La razón también supone que los dos reactivos están presentes en las cantidades correctas. El reactivo que se agota primero es el reactivo limitante. Decide cuánto producto puede formarse. El otro reactivo está en exceso y sobra parte de él. Busca esa frase en la pregunta antes de calcular. Una pregunta puede dar las cantidades de dos reactivos. Calcula los moles de cada uno. Después compara cada uno con la razón de la ecuación.",
      ],
    },
    {
      heading: "Masa y moles se unen con una división",
      paragraphs: [
        "Un mol contiene el número de Avogadro de partículas. Ese número es fijo y muy grande. La masa de un mol, en gramos, es la masa molar relativa. El agua tiene una masa molar relativa de 18. Por eso un mol de agua pesa 18 g. Una división te lleva de una masa a una cantidad. Los moles son igual a la masa dividida por la masa molar relativa. La razón de la ecuación te lleva después a la otra sustancia. Una multiplicación te devuelve a gramos. Toma 4.4 g de propano. Divide entre 44 y tienes 0.1 mol. La ecuación da cuatro moles de agua por cada mol de propano. Por eso tienes 0.4 mol de agua. Multiplica por 18 y la respuesta es 7.2 g. Duplicar 4.4 g sería incorrecto, porque la razón cuenta partículas. Escribe los tres pasos antes de sustituir un número. Así las unidades siguen siendo correctas. Si nunca dividiste, todavía tienes gramos. La razón necesita moles.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.equation",
      body:
        "C es carbono, H es hidrógeno y O es oxígeno, sin unidad. La ecuación muestra que un CH₄ reacciona con dos O₂ y producen un CO₂ y dos H₂O, con los mismos átomos en cada lado.",
      notation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
      caption:
        "Los coeficientes indican cuántas moléculas hay. Si cambias el 2 delante de O₂ o el subíndice de H₂O, los átomos dejan de cuadrar o cambias la sustancia.",
    },
    {
      id: "r2",
      kind: "chemistry.equation",
      body:
        "C es carbono, H es hidrógeno y O es oxígeno, sin unidad. La ecuación muestra que el propano C₃H₈ necesita cinco O₂ y produce tres CO₂ y cuatro H₂O.",
      notation: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
      caption:
        "El carbono obliga a tres CO₂ y el hidrógeno a cuatro H₂O. Quedan diez átomos de oxígeno a la derecha, así que hacen falta cinco O₂ a la izquierda.",
    },
    {
      id: "r3",
      kind: "chemistry.particle-model",
      body:
        "C es carbono, H es hidrógeno y O es oxígeno, sin unidad. El diagrama muestra un CH₄ y dos O₂ que forman un CO₂ y dos H₂O, con cada átomo reorganizado de izquierda a derecha.",
      notation: "1 CH₄ + 2 O₂ → 1 CO₂ + 2 H₂O (recuento de partículas)",
      caption:
        "Nada se crea ni desaparece en la reacción. Los átomos solo se reorganizan, y la ecuación con símbolos resume ese dibujo en una línea.",
    },
    {
      id: "r4",
      kind: "chemistry.calculation",
      body: "n es la cantidad en mol; m es la masa en g; Mᵣ es la masa molar relativa, sin unidad. Los tres pasos dicen que se divide m entre Mᵣ para hallar n, se aplica la razón de la ecuación y se multiplica por Mᵣ para volver a gramos.",
      notation: "n = m / Mᵣ  →  razón de la ecuación ajustada  →  m = n × Mᵣ",
      caption:
        "Dividir la masa entre Mᵣ da moles, la razón ajustada da moles de la otra sustancia y multiplicar por su Mᵣ devuelve gramos. Saltarse el primer paso es el error que evita esta secuencia.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Ajusta la ecuación de la combustión del propano: C₃H₈ + O₂ → CO₂ + H₂O.",
      steps: [
        {
          move: "Ajusta primero el carbono. Tres carbonos a la izquierda necesitan tres CO₂ a la derecha.",
          why:
            "El carbono aparece en un solo producto. Por eso su coeficiente se puede fijar de una vez. Empezar por un elemento que aparece en varios sitios deja cada paso posterior provisional.",
        },
        {
          move: "Ajusta el hidrógeno después. Ocho hidrógenos a la izquierda necesitan cuatro H₂O.",
          why:
            "Cada molécula de agua tiene dos átomos de hidrógeno. Cuatro moléculas de agua tienen ocho. El hidrógeno también aparece en un solo producto. Por eso este coeficiente también queda fijado.",
        },
        {
          move: "Cuenta el oxígeno al final. Tres CO₂ tienen seis átomos. Cuatro H₂O tienen cuatro más. Hacen falta diez, así que cinco O₂.",
          why:
            "El oxígeno aparece en los dos productos. Por eso solo se puede contar después de fijar los demás. Cinco O₂ aportan diez átomos. Eso coincide con el lado derecho.",
        },
      ],
      answer: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
    },
    {
      id: "w2",
      prompt:
        "¿Qué masa de agua se produce cuando se queman por completo 4.4 g de propano? La masa molar relativa del propano es 44 y la del agua es 18.",
      steps: [
        {
          move: "Convierte la masa de propano en moles. 4.4 dividido entre 44 es 0.1 mol.",
          why:
            "La razón es de cantidades, no de gramos. Por eso el primer trabajo siempre es llegar a los moles. Dividir por la masa molar relativa es el único camino desde los gramos.",
        },
        {
          move: "Usa la razón. Un mol de propano da cuatro moles de agua. Por eso 0.1 mol da 0.4 mol.",
          why:
            "El coeficiente del agua es cuatro. El del propano es uno. Por eso cada mol de propano forma cuatro moles de agua. La razón no depende de la cantidad inicial.",
        },
        {
          move: "Vuelve a la masa. 0.4 mol por 18 es 7.2 g.",
          why:
            "Moles por masa molar relativa dan gramos. Multiplicar 4.4 g por cuatro sería incorrecto. Cuatro es una razón de cantidades. Las moléculas de agua son más ligeras que las de propano.",
        },
      ],
      answer: "7.2 g de agua",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Se ajusta una ecuación cambiando los números pequeños dentro de las fórmulas.",
      whyItFails:
        "Un subíndice forma parte de la identidad de la sustancia. Convertir H₂O en H₂O₂ ajusta el oxígeno. También deja de describir el agua. El peróxido de hidrógeno es otro compuesto con otras propiedades. La ecuación estaría ajustada y sería falsa.",
      correction:
        "Ajusta con coeficientes delante de fórmulas enteras. La sustancia fija su fórmula. Solo eliges cuántas de ella tienes.",
      contrast: {
        wrong: "CH₄ + O₂ → CO₂ + H₂O₂ (ajustada editando un subíndice)",
        right: "CH₄ + 2O₂ → CO₂ + 2H₂O (ajustada con coeficientes)",
      },
    },
    {
      id: "m2",
      belief:
        "La ecuación está ajustada si los dos lados tienen el mismo número de moléculas.",
      whyItFails:
        "Contar moléculas no es contar átomos. Un propano y cinco moléculas de oxígeno forman ocho moléculas de producto. Los recuentos de átomos siguen cuadrando. El error contrario es igual de fácil. Recuentos iguales de moléculas pueden esconder recuentos distintos de átomos. Las moléculas tienen tamaños distintos.",
      correction:
        "Cuenta cada elemento por separado en los dos lados. La comprobación es por elemento, nunca por especie.",
      contrast: {
        wrong: "una molécula en cada lado, así que está ajustada",
        right: "un carbono, cuatro hidrógenos y cuatro oxígenos en cada lado, así que está ajustada",
      },
    },
    {
      id: "m3",
      belief: "Los coeficientes son masas. Por eso 4.4 g de propano dan cuatro veces más agua.",
      whyItFails:
        "Los coeficientes cuentan partículas. Partículas distintas tienen masas distintas. Cuatro moles de agua pesan setenta y dos gramos. Un mol de propano pesa cuarenta y cuatro gramos. Por eso la razón de masas no es de cuatro a uno. Tratar una razón en moles como una razón de masas da el tamaño y las unidades equivocados.",
      correction:
        "Convierte primero a moles. Aplica la razón. Después vuelve a masa. Los tres pasos no son opcionales. Cada uno cambia la unidad que tienes.",
      contrast: {
        wrong: "4.4 g × 4 = 17.6 g de agua",
        right: "4.4 g → 0.1 mol → 0.4 mol → 7.2 g de agua",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Ajusta: H₂ + O₂ → H₂O.",
      hint:
        "Cuenta primero los átomos de oxígeno a la izquierda: hay dos en una molécula de O₂, así que el lado derecho también tiene que aportar dos.",
      answer: "2H₂ + O₂ → 2H₂O",
      feedback: {
        correct:
          "Dos moléculas de agua explican los dos átomos de oxígeno, y los cuatro átomos de hidrógeno de la derecha coinciden con dos H₂ a la izquierda.",
        incorrect:
          "Si escribiste H₂ + O₂ → H₂O, el recuento de oxígeno es dos a la izquierda y uno a la derecha. Solo pueden cambiar los coeficientes.",
      },
    },
    {
      id: "p2",
      prompt: "¿Cuántos moles de agua se producen cuando 4 mol de hidrógeno se queman en oxígeno en exceso?",
      hint: "Usa la ecuación ajustada 2H₂ + O₂ → 2H₂O y compara los coeficientes del hidrógeno y del agua.",
      answer: "4 mol de agua",
      feedback: {
        correct:
          "Los coeficientes del hidrógeno y del agua son ambos dos, así que la razón es de uno a uno y cuatro moles dan cuatro moles.",
        incorrect:
          "Si respondiste ocho, multiplicaste por el coeficiente en lugar de usar la razón. El coeficiente da la proporción, no un multiplicador para aplicar dos veces.",
      },
    },
    {
      id: "p3",
      prompt:
        "¿Qué masa de dióxido de carbono se produce cuando se queman por completo 12 g de carbono? La masa molar relativa del dióxido de carbono es 44.",
      hint:
        "El carbono es 12 g por mol. Halla los moles de carbono y después usa C + O₂ → CO₂ para la razón.",
      answer: "44 g de dióxido de carbono",
      feedback: {
        correct:
          "Doce gramos de carbono son un mol, la razón es de uno a uno y un mol de dióxido de carbono tiene una masa de cuarenta y cuatro gramos.",
        incorrect:
          "Comprueba si sumaste la masa de oxígeno a la masa de carbono por accidente y después también multiplicaste. El camino es gramos a moles, razón, moles a gramos.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Un alumno ajusta la combustión del metano como CH₄ + O₂ → CO₂ + H₂O₂. Los recuentos de átomos coinciden. Explica por qué la ecuación sigue estando mal.",
      modelAnswer:
        "El cambio del subíndice convierte el agua en peróxido de hidrógeno. Esa es otra sustancia. El ajuste no puede cambiar qué productos químicos están presentes. Por eso la fórmula sigue siendo H₂O. El coeficiente delante de ella sube a dos. La ecuación corregida es CH₄ + 2O₂ → CO₂ + 2H₂O.",
      marking: [
        "Afirma que un subíndice forma parte de la identidad de la sustancia y que H₂O₂ es otro compuesto.",
        "Afirma que solo pueden cambiarse los coeficientes al ajustar.",
        "Da la ecuación ajustada correcta con el coeficiente dos delante de H₂O y O₂.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Se queman por completo 8.8 g de propano. ¿Qué masa de dióxido de carbono se produce? La masa molar relativa del propano es 44. La del dióxido de carbono es 44.",
      modelAnswer:
        "8.8 g de propano son 0.2 mol. La ecuación C₃H₈ + 5O₂ → 3CO₂ + 4H₂O da tres moles de dióxido de carbono por mol de propano, así que se producen 0.6 mol de dióxido de carbono. A 44 g por mol, eso es 26.4 g.",
      marking: [
        "Convierte la masa de propano en moles dividiendo entre 44.",
        "Usa la razón de coeficientes de tres a uno de la ecuación ajustada.",
        "Convierte los moles de dióxido de carbono otra vez en masa e indica la unidad.",
      ],
      check: {
        accepted: [
          "26.4 g", "26.4g", "26.40 g", "26.40g",
          "8.8 g of propane is 0.2 mol. The equation C₃H₈ + 5O₂ → 3CO₂ + 4H₂O gives three moles of carbon dioxide per mole of propane, so 0.6 mol of carbon dioxide is produced. At 44 g per mole that is 26.4 g.",
          "8,8 g de propano son 0,2 mol. La ecuación C₃H₈ + 5O₂ → 3CO₂ + 4H₂O da tres moles de dióxido de carbono por mol de propano, así que se producen 0,6 mol de dióxido de carbono. A 44 g por mol, eso es 26,4 g.",
        ],
      },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "Se queman por completo 32 g de metano. ¿Qué masa de dióxido de carbono se produce? La masa molar relativa del metano es 16. La del dióxido de carbono es 44.",
      modelAnswer:
        "32 g de metano son 32 ÷ 16 = 2 mol. La ecuación CH₄ + 2O₂ → CO₂ + 2H₂O da un mol de dióxido de carbono por cada mol de metano, así que se producen 2 mol de dióxido de carbono. A 44 g por mol, eso es 2 × 44 = 88 g.",
      marking: [
        "Convierte la masa de metano en moles dividiendo entre 16 para obtener 2 mol.",
        "Usa la razón de uno a uno entre el metano y el dióxido de carbono de la ecuación ajustada.",
        "Convierte los moles otra vez en masa e indica 88 g.",
      ],
      check: {
        accepted: [
          "88 g", "88g", "88.0 g", "88.0g", "88",
          "32 g of methane is 32 ÷ 16 = 2 mol. The equation CH₄ + 2O₂ → CO₂ + 2H₂O gives one mole of carbon dioxide for each mole of methane, so 2 mol of carbon dioxide is produced. At 44 g per mole that is 2 × 44 = 88 g.",
          "32 g de metano son 32 ÷ 16 = 2 mol. La ecuación CH₄ + 2O₂ → CO₂ + 2H₂O da un mol de dióxido de carbono por cada mol de metano, así que se producen 2 mol de dióxido de carbono. A 44 g por mol, eso es 2 × 44 = 88 g.",
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "En una habitación mal ventilada, una estufa quema metano con poco aire y produce monóxido de carbono y agua en lugar de dióxido de carbono y agua. Escribe la ecuación ajustada de la combustión del metano hasta monóxido de carbono. Explica por qué un combustible puede dar dos productos.",
      whyItTransfers:
        "El alumno tiene que construir una ecuación para una reacción que no se mostró en la lección y explicar el cambio de producto en relación con una cantidad distinta de reactivo. Es el mismo razonamiento de conservación aplicado a un caso desconocido, que es justo lo que exige la seguridad con la combustión.",
      answer:
        "2CH₄ + 3O₂ → 2CO + 4H₂O. Con menos oxígeno disponible, cada carbono solo puede llegar a monóxido de carbono en lugar de dióxido de carbono, así que los productos cambian mientras los átomos se siguen conservando.",
      marking: [
        "Da una ecuación ajustada con el mismo número de cada elemento en los dos lados.",
        "Afirma que los productos dependen de cuánto oxígeno hay disponible.",
        "Explica la diferencia por el suministro de oxígeno, no porque cambie el combustible.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Ajusta: Fe + O₂ → Fe₂O₃.",
      answer: "4Fe + 3O₂ → 2Fe₂O₃",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Explica por qué los coeficientes de una ecuación ajustada no se pueden usar como razón de masas.",
      answer:
        "Cuentan partículas o moles, y partículas distintas tienen masas distintas, así que la razón de masas es distinta de la razón en moles salvo que las sustancias tengan casualmente la misma masa molar relativa.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "24 g de magnesio se queman en oxígeno. ¿Qué masa de óxido de magnesio se forma? El magnesio es 24 y el óxido de magnesio es 40.",
      answer: "Un mol de magnesio da un mol de óxido de magnesio, así que 40 g.",
      when: "month-later",
    },
  ],

  summary: [
    "Una ecuación ajusta los átomos, porque una reacción los conserva.",
    "Un coeficiente cambia la cantidad. Un subíndice cambia la sustancia.",
    "Una ecuación ajustada es una razón de moles, no una razón de masas.",
    "El trabajo cuantitativo tiene tres pasos: masa a moles, razón, moles a masa.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Las fórmulas se anuncian elemento por elemento, con los subíndices leídos como palabras — C H cuatro — y los coeficientes se anuncian como «dos moléculas de».",
    },
    {
      need: "low-vision",
      alternative:
        "Las ecuaciones se muestran en tamaño grande, con los coeficientes y los subíndices separados visualmente, para que un coeficiente nunca se confunda con un subíndice.",
    },
    {
      need: "dyslexia",
      alternative:
        "El método de ajuste se da en un orden fijo — carbono, después hidrógeno, después oxígeno — repetido en todos los ejemplos resueltos.",
    },
    {
      need: "colour-vision",
      alternative:
        "El modelo de partículas identifica cada átomo con su símbolo en lugar de depender solo del color.",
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
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Alcance citado a partir del contenido curricular publicado de química cuantitativa del GCSE.",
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
