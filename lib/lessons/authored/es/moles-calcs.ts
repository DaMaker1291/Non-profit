import type { AuthoredLesson } from "../../../lesson-contract";

// Borrador en español de España — Batch 45. Ningún profesor nativo de español
// ha revisado esta versión.
export const SPANISH_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "moles-calcs",
  version: "1.0.0",
  subject: "chemistry",
  curriculum: {
    reference:
      "GCSE Chemistry, química cuantitativa: el mol, masa molar relativa, concentración, masas reaccionantes y reactivo limitante",
    level: "Etapa clave 4 / GCSE",
    note:
      "Alcance citado según el contenido publicado de química cuantitativa del GCSE. Toda explicación, ejemplo, ejercicio y evaluación es original; no se reproduce texto de especificación, pregunta de examen ni criterio de calificación.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Explicar el mol como una cuenta fija de partículas. Usar la masa molar relativa para convertir una masa en cantidad de sustancia.",
      evidence:
        "El alumno calcula la masa molar relativa de NaOH como 40, convierte 8.0 g en 0.20 mol y hace el cálculo inverso para recuperar 8.0 g a partir de 0.20 mol.",
    },
    {
      statement:
        "Calcular la cantidad de soluto en una disolución. Usar su concentración y su volumen. Convertir centímetros cúbicos en decímetros cúbicos primero.",
      evidence:
        "El alumno calcula que 25.0 cm³ de disolución 0.100 mol/dm³ contienen 0.00250 mol, y explica por qué usar 25 en vez de 0.0250 sería un error de mil veces.",
    },
    {
      statement:
        "Usar los coeficientes de una ecuación ajustada como proporción en moles. Calcular la cantidad de producto formada.",
      evidence:
        "Para C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, el alumno convierte 4.4 g de propano en 0.10 mol, aplica la proporción 1:4 al agua y obtiene 0.40 mol o 7.2 g de agua.",
    },
    {
      statement:
        "Encontrar el reactivo limitante. Dividir cada cantidad por su coeficiente y comparar. Usarlo para calcular la mayor cantidad de producto.",
      evidence:
        "Dados 4.0 mol de H₂ y 1.0 mol de O₂ para 2H₂ + O₂ → 2H₂O, el alumno identifica el oxígeno como limitante y calcula 2.0 mol de agua, quedando 2.0 mol de hidrógeno en exceso.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["atoms-elements", "compounds-mixtures", "proportion"],
    check: [
      {
        id: "d1",
        question:
          "¿Qué te dice la fórmula CO₂ sobre los átomos de una molécula?",
        answer:
          "Una molécula de CO₂ tiene un átomo de carbono y dos átomos de oxígeno. Un subíndice pertenece al símbolo que está justo antes. Así que el 2 duplica solo el oxígeno. No duplica toda la fórmula.",
        targets: ["atoms-elements"],
      },
      {
        id: "d2",
        question:
          "Un compuesto tiene una fórmula fija. Una mezcla puede variar. ¿Por qué importa eso al contar partículas?",
        answer:
          "La fórmula de un compuesto fija la proporción de sus átomos. Una unidad de fórmula siempre contiene la misma cantidad de cada tipo de átomo. Una mezcla puede contener proporciones distintas de sus partes. Así que una sola fórmula de partícula no describe una mezcla.",
        targets: ["compounds-mixtures"],
      },
      {
        id: "d3",
        question:
          "Una receta usa 2 huevos por cada 200 g de harina. ¿Qué significa llamar a los huevos el ingrediente limitante?",
        answer:
          "El número de huevos fija cuántas recetas completas puedes hacer. La harina puede sobrar. Más harina no hace otra receta cuando se acaban los huevos. La cantidad limitante se consume primero, en la proporción que pide la receta.",
        targets: ["proportion"],
      },
    ],
  },

  introduction: {
    hook:
      "No puedes contar 6.02 × 10²³ partículas una por una. Puedes pesar una muestra. El mol une esas dos acciones. Es una cuenta fija de partículas. La masa de un mol en gramos es igual a la masa molar relativa de la sustancia. Esa masa es la masa molar, en gramos por mol. Así un químico convierte una lectura de la balanza en una cuenta de partículas. Después la cuenta vuelve a ser masa de producto.",
    why:
      "Todo cálculo químico hace el mismo movimiento. Obtén primero la cantidad en moles. Después usa una proporción. Una masa, un volumen de disolución y una ecuación ajustada no se pueden comparar tal como están. El mol les da una unidad común. También decide lo que una reacción puede formar. El reactivo que se acaba primero limita el producto. Eso es cierto por mucho que añadas del otro reactivo.",
  },

  explanation: [
    {
      heading: "Un mol es una cuenta que se puede pesar",
      paragraphs: [
        "Un mol es una cantidad de sustancia. Contiene 6.02 × 10²³ partículas. Ese número es la constante de Avogadro. Un mol no es una masa ni un volumen. Es una cuenta. La unidad es grande porque los átomos son muy pequeños.",
        "El número se eligió por una razón. La masa de un mol en gramos es igual a la masa molar relativa. Un mol de carbono-12 son 12 g. Un mol de agua son unos 18 g. Un mol de hidróxido de sodio son 40 g. Cada muestra contiene el mismo número de unidades de fórmula. Las masas son distintas.",
        "La masa molar relativa se escribe Mr. Suma las masas atómicas relativas de cada átomo de la fórmula. Para NaOH, Mr = 23 + 16 + 1 = 40. Para CO₂, Mr = 12 + 2 × 16 = 44. Un subíndice pertenece al átomo que está justo antes. Así que el 2 en CO₂ duplica solo el oxígeno.",
        "Mr es una razón. No tiene unidad. La masa molar es la masa de un mol. Su unidad es g/mol. Su número es igual a Mr. La relación es n = m ÷ M. Aquí n son moles, m es masa en gramos y M es masa molar. Comprueba la unidad: gramos ÷ gramos por mol deja moles. Escribir Mr con unidad mezcla una razón con una masa.",
      ],
    },
    {
      heading: "Trabaja en moles y luego convierte a la unidad pedida",
      paragraphs: [
        "La mayoría de las preguntas dan una magnitud y piden otra. Convierte primero la magnitud dada en moles. Después usa el enlace químico. Después convierte la respuesta a la unidad pedida. Ese orden mantiene separadas la aritmética y la proporción.",
        "Toma 8.0 g de hidróxido de sodio. Mr = 40, así que M = 40 g/mol. Entonces n = 8.0 ÷ 40 = 0.20 mol. Vuelve por el otro camino: m = 0.20 × 40 = 8.0 g. El paso inverso es la comprobación. Debe devolver la masa de la pregunta.",
        "Una pregunta de disolución da concentración y volumen en vez de masa. La concentración es la cantidad de soluto en un decímetro cúbico de disolución. Su unidad es mol/dm³. Un decímetro cúbico son 1000 cm³. Así que divide primero un volumen en cm³ entre 1000. Después usa n = c × V, con V en dm³.",
        "Toma 25.0 cm³ de hidróxido de sodio 0.100 mol/dm³. V = 25.0 ÷ 1000 = 0.0250 dm³. Entonces n = 0.100 × 0.0250 = 0.00250 mol. Usar 25 en vez de 0.0250 da 2.5 mol. Eso es mil veces mayor para un volumen tan pequeño.",
        "Los mismos enlaces funcionan al revés. Para encontrar una concentración, usa c = n ÷ V. Para encontrar un volumen, usa V = n ÷ c. Escribe la unidad en cada sustitución. Un número que está bien en una unidad puede ser absurdo en otra.",
      ],
    },
    {
      heading: "La ecuación ajustada da una proporción en moles",
      paragraphs: [
        "Los coeficientes de una ecuación ajustada dan la proporción en que reaccionan las partículas. Toma 2H₂ + O₂ → 2H₂O. Dos moléculas de hidrógeno se encuentran con una molécula de oxígeno. Forman dos moléculas de agua. Aumenta la escala y la proporción es la misma. Dos moles de hidrógeno reaccionan con un mol de oxígeno. Forman dos moles de agua.",
        "Los coeficientes no son masas. Dos moles de H₂ tienen una masa de unos 4 g. Un mol de O₂ tiene una masa de unos 32 g. Una proporción de 4 a 32 es una proporción de masas. No es la proporción de reacción. Convierte cada masa en moles primero.",
        "Quemar propano es un ejemplo completo. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. La proporción es 1 mol de propano por 5 mol de oxígeno. Da 3 mol de dióxido de carbono y 4 mol de agua. Toma 4.4 g de propano. Su masa molar es 44 g/mol. Entonces n = 4.4 ÷ 44 = 0.10 mol. La proporción da 0.40 mol de agua. Su masa es 0.40 × 18 = 7.2 g.",
        "La proporción pertenece a la ecuación ajustada. No pertenece a la muestra. Una masa distinta de propano cambia los moles que reaccionan. No cambia la proporción 1:4. Ajusta la ecuación primero. Una ecuación sin ajustar no da una proporción fiable.",
      ],
    },
    {
      heading: "El reactivo limitante se acaba primero",
      paragraphs: [
        "A menudo los reactivos no se suministran en la proporción exacta. Uno de ellos se consume primero. Ese reactivo es el reactivo limitante. Limita la cantidad de producto. El otro reactivo está en exceso. Parte de él sobra. El reactivo limitante no es siempre el de menor masa. Tampoco siempre el de menos moles.",
        "Divide la cantidad de cada reactivo por su coeficiente. El cociente menor marca el reactivo limitante. Toma 2H₂ + O₂ → 2H₂O con 4.0 mol de H₂ y 1.0 mol de O₂. El hidrógeno da 4.0 ÷ 2 = 2.0. El oxígeno da 1.0 ÷ 1 = 1.0. El oxígeno tiene el cociente menor. Así que el oxígeno limita la reacción. El producto es 2.0 mol de agua. Después quedan 2.0 mol de hidrógeno.",
        "Una comprobación rápida con palabras da la misma respuesta. Dos moles de hidrógeno necesitan un mol de oxígeno. Cuatro moles de hidrógeno necesitarían dos moles de oxígeno. Solo hay uno. Así que el oxígeno se acaba primero. Esa comprobación es más fácil de decir. La comparación dividida por el coeficiente funciona en todos los casos.",
        "Cuando tengas el reactivo limitante, usa su cantidad con la proporción. No sumes los productos de los dos reactivos. No uses la cantidad en exceso como si toda ella hubiera reaccionado. El reactivo que se acaba fija el máximo de producto.",
      ],
    },
    {
      heading: "Comprueba la unidad, el orden de magnitud y el cálculo inverso",
      paragraphs: [
        "Tres comprobaciones atrapan la mayoría de los errores con moles. Primera, la unidad. Gramos ÷ masa molar da moles. Concentración × volumen en dm³ da moles. Moles × masa molar da gramos. Segunda, el tamaño. Unos gramos de un compuesto suelen ser una fracción de mol. Tercera, el inverso. Multiplica tu respuesta hacia atrás y mira si vuelve el valor inicial.",
        "Mantén la conversión de volumen fuera de la proporción. Cambiar 25.0 cm³ a 0.0250 dm³ es un paso de medida. Aplicar los coeficientes es un paso químico. Una línea sin etiqueta esconde qué paso salió mal.",
        "Redondea solo al final. Da la unidad que pide la pregunta. 0.0025 mol es claro. 0.0025 solo podría ser una masa, un volumen o una cuenta. Una respuesta de concentración necesita mol/dm³. Una respuesta de masa necesita gramos. Una respuesta de cantidad necesita moles.",
        "Por último, pregúntate si la respuesta tiene sentido químico. Una reacción no puede formar más producto del que permite el reactivo limitante. Una disolución no puede contener más soluto del que pusiste. Una masa no aparece de la nada. Los números y la química deben coincidir.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.formula",
      body:
        "n es cantidad en mol; m es masa en gramos (g es gramo, no gravedad); M es masa molar en g/mol; Mᵣ es masa relativa, sin unidad. Muestran que n = m ÷ M y m = n × M.",
      notation: "n = m ÷ M        m = n × M        M en g/mol        Mᵣ no tiene unidades",
      caption:
        "Para el hidróxido de sodio, Mᵣ = 23 + 16 + 1 = 40, así que M = 40 g/mol. Entonces 8.0 g ÷ 40 g/mol = 0.20 mol, y 0.20 mol × 40 g/mol = 8.0 g.",
    },
    {
      id: "r2",
      kind: "chemistry.formula",
      body:
        "c es la concentración en mol/dm³; n es la cantidad en mol; V es el volumen en dm³ (decímetros al cubo). Las ecuaciones dicen que c = n ÷ V y que 1 dm³ = 1000 cm³.",
      notation: "c = n ÷ V        n = c × V        V en dm³        cm³ ÷ 1000 = dm³",
      caption:
        "25.0 cm³ = 0.0250 dm³. Así, 0.100 mol/dm³ × 0.0250 dm³ = 0.00250 mol; usar 25 dm³ daría un resultado mil veces mayor.",
    },
    {
      id: "r3",
      kind: "chemistry.equation",
      body:
        "C es carbono, H es hidrógeno y O es oxígeno, sin unidad. La ecuación dice que la proporción en moles es 1 mol de C₃H₈ : 5 mol de O₂ : 3 mol de CO₂ : 4 mol de H₂O.",
      notation:
        "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O       1 mol : 5 mol : 3 mol : 4 mol",
      caption:
        "Los coeficientes dan la proporción en moles, no en masa. 4.4 g de propano son 0.10 mol, y la proporción 1:4 da 0.40 mol de agua, que pesa 7.2 g.",
    },
    {
      id: "r4",
      kind: "chemistry.particle-model",
      body:
        "C es carbono, H es hidrógeno y O es oxígeno, todos sin unidad. La ecuación muestra que 1 mol de H₂O o CO₂ contiene 6.02 × 10²³ unidades de fórmula (una potencia de 10): unas 18 g de agua y unas 44 g de dióxido de carbono.",
      notation:
        "1 mol H₂O = 6.02 × 10²³ unidades de fórmula ≈ 18 g   ·   1 mol CO₂ = 6.02 × 10²³ unidades de fórmula ≈ 44 g",
      caption:
        "Un mol de cualquier sustancia tiene el mismo número de partículas, 6.02 × 10²³. Las masas difieren porque las moléculas de agua y de dióxido de carbono tienen masas distintas.",
    },
    {
      id: "r5",
      kind: "chemistry.calculation",
      body:
        "H es hidrógeno y O es oxígeno, sin unidad. La ecuación muestra que 4.0 mol de H₂ divididos entre 2 dan 2.0 y 1.0 mol de O₂ dividido entre 1 da 1.0, así que el O₂ es el reactivo limitante y se forman 2.0 mol de H₂O.",
      notation:
        "2H₂ + O₂ → 2H₂O   ·   4.0 mol H₂ ÷ 2 = 2.0   ·   1.0 mol O₂ ÷ 1 = 1.0   ·   O₂ es limitante   ·   2.0 mol H₂O se forman",
      caption:
        "El oxígeno se acaba primero, así que el producto se detiene en 2.0 mol aunque sobre hidrógeno. Los 2.0 mol de hidrógeno que quedan son el exceso.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Encuentra el número de moles en 8.0 g de hidróxido de sodio, NaOH. Usa Na = 23, O = 16 y H = 1. Después encuentra la masa de 0.20 mol de NaOH.",
      steps: [
        {
          move:
            "Suma cada átomo de la fórmula para obtener la masa molar relativa.",
          why:
            "NaOH tiene un sodio, un oxígeno y un hidrógeno. Así que 23 + 16 + 1 = 40. La masa molar relativa es 40, sin unidad. La masa molar es 40 g/mol. Esa es la masa de un mol.",
        },
        {
          move:
            "Divide la masa por la masa molar. Aquí n = m ÷ M = 8.0 ÷ 40.",
          why:
            "Comprueba la unidad: gramos ÷ gramos por mol = moles. Dividir por la masa molar transforma una masa en una cuenta de partículas. Puedes pesar esa masa en una balanza.",
        },
        {
          move:
            "Obtienes n = 0.20 mol. Después haz el paso inverso para la segunda parte.",
          why:
            "0.20 × 40 = 8.0 g. Recuperar la masa inicial muestra que la división y la masa molar coinciden.",
        },
      ],
      answer:
        "Mr(NaOH) = 23 + 16 + 1 = 40. Así que M = 40 g/mol. 8.0 g ÷ 40 g/mol = 0.20 mol. La masa de 0.20 mol es 0.20 mol × 40 g/mol = 8.0 g.",
    },
    {
      id: "w2",
      prompt:
        "Una disolución tiene una concentración de 0.100 mol/dm³. Encuentra la cantidad de soluto en 25.0 cm³ de la disolución.",
      steps: [
        {
          move:
            "Cambia el volumen de centímetros cúbicos a decímetros cúbicos.",
          why:
            "La concentración está en mol/dm³. Así que el volumen debe estar en dm³. Un dm³ son 1000 cm³. Entonces 25.0 cm³ = 0.0250 dm³.",
        },
        {
          move:
            "Multiplica concentración por volumen: n = c × V.",
          why:
            "0.100 mol/dm³ × 0.0250 dm³ da 0.00250 mol. Las unidades dm³ se cancelan. Quedan moles.",
        },
        {
          move:
            "Comprueba el tamaño y el cálculo inverso.",
          why:
            "Un volumen pequeño de una disolución débil debe contener una cantidad pequeña. Divide 0.00250 entre 0.0250 para obtener 0.100 mol/dm³. Esa es la concentración con la que empezaste.",
        },
      ],
      answer:
        "25.0 cm³ = 0.0250 dm³. n = 0.100 × 0.0250 = 0.00250 mol.",
    },
    {
      id: "w3",
      prompt:
        "La ecuación es 2H₂ + O₂ → 2H₂O. Mezclas 4.0 mol de hidrógeno con 1.0 mol de oxígeno. Encuentra el reactivo limitante. Calcula la mayor cantidad de agua formada. ¿Cuánto hidrógeno queda?",
      steps: [
        {
          move:
            "Divide la cantidad de cada reactivo por su coeficiente.",
          why:
            "Hidrógeno: 4.0 ÷ 2 = 2.0. Oxígeno: 1.0 ÷ 1 = 1.0. El cociente menor marca el reactivo que se acaba primero. Es el oxígeno.",
        },
        {
          move:
            "Usa la cantidad limitante con la proporción del producto.",
          why:
            "Un mol de O₂ forma dos moles de H₂O. Así que 1.0 mol de O₂ forma 2.0 mol de H₂O. El oxígeno limita el producto, no la mayor cantidad de hidrógeno.",
        },
        {
          move:
            "Resta el hidrógeno que reaccionó del hidrógeno suministrado.",
          why:
            "Dos moles de H₂ reaccionan con un mol de O₂. Así que se usan 2.0 mol de H₂. De 4.0 mol quedan 2.0 mol de hidrógeno en exceso.",
        },
      ],
      answer:
        "El oxígeno es limitante, porque 1.0 ÷ 1 es menor que 4.0 ÷ 2. La reacción forma 2.0 mol de agua. Quedan 2.0 mol de hidrógeno sin reaccionar.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Un mol es una masa, así que un mol de toda sustancia tiene la misma masa.",
      whyItFails:
        "Un mol es una cuenta de 6.02 × 10²³ partículas. No es una masa fija. Un mol de carbono-12 son 12 g. Un mol de agua son unos 18 g. Sus partículas tienen masas distintas. La cuenta es la misma. La masa de cada partícula no.",
      correction:
        "Mantén la cuenta y la masa separadas. Un mol siempre contiene el número de Avogadro de partículas. Su masa en gramos es igual a la masa molar relativa de esa sustancia.",
      contrast: {
        wrong:
          "un mol de cualquier sustancia pesa lo mismo porque un mol es una masa",
        right:
          "un mol contiene el mismo número de partículas, pero su masa es igual a la masa molar relativa de la sustancia en gramos",
      },
    },
    {
      id: "m2",
      belief:
        "Los coeficientes de una ecuación ajustada pueden usarse directamente como proporción de masas.",
      whyItFails:
        "Los coeficientes cuentan partículas, no gramos. Dos moles de hidrógeno son unos 4 g. Un mol de oxígeno son unos 32 g. Así que la proporción de masas no es 2 a 1. Usar masas como coeficientes da el producto equivocado.",
      correction:
        "Convierte cada masa en moles primero. Aplica la proporción de los coeficientes a las cantidades. Después convierte el producto a la unidad pedida.",
      contrast: {
        wrong:
          "2H₂ + O₂ → 2H₂O significa que 2 g de hidrógeno reaccionan con 1 g de oxígeno",
        right:
          "la ecuación significa que 2 mol de hidrógeno reaccionan con 1 mol de oxígeno; convierte gramos en moles antes de usar esa proporción",
      },
    },
    {
      id: "m3",
      belief:
        "El reactivo limitante es el de menor masa. O es el de menos moles.",
      whyItFails:
        "El reactivo limitante se acaba primero. Se acaba en la proporción que necesita la ecuación. Un reactivo con menor cantidad todavía puede estar en exceso. Eso pasa cuando la ecuación necesita mucho menos de él. Comparar cantidades brutas puede nombrar el reactivo equivocado.",
      correction:
        "Divide cada cantidad por su coeficiente. Compara los cocientes. El cociente menor es el reactivo limitante. Usa su cantidad para calcular el producto.",
      contrast: {
        wrong:
          "el oxígeno es limitante porque 1 mol es un número menor que 4 mol de hidrógeno",
        right:
          "el oxígeno es limitante porque 1.0 ÷ 1 es menor que 4.0 ÷ 2 cuando se incluyen los coeficientes",
      },
    },
    {
      id: "m4",
      belief:
        "Un volumen en centímetros cúbicos puede sustituirse directamente en n = c × V.",
      whyItFails:
        "La concentración es cantidad por decímetro cúbico. No es por centímetro cúbico. Poner 25.0 cm³ como 25 dm³ hace la respuesta 1000 veces mayor. La aritmética solo vale cuando las unidades coinciden.",
      correction:
        "Cambia el volumen a dm³ primero. Divide los centímetros cúbicos entre 1000. Después multiplica por la concentración en mol/dm³. La unidad de volumen se cancela.",
      contrast: {
        wrong:
          "25.0 cm³ de 0.100 mol/dm³ contienen 0.100 × 25 = 2.5 mol",
        right:
          "25.0 cm³ = 0.0250 dm³, así que la cantidad es 0.100 × 0.0250 = 0.00250 mol",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Calcula la masa molar relativa del carbonato de calcio, CaCO₃. Usa Ca = 40, C = 12 y O = 16. Después calcula la cantidad en moles en 10.0 g de CaCO₃.",
      hint:
        "Suma un calcio, un carbono y tres oxígenos. Después divide la masa por el total.",
      answer:
        "Mᵣ(CaCO₃) = 40 + 12 + 3 × 16 = 100, así que M = 100 g/mol. n = 10.0 ÷ 100 = 0.10 mol.",
      feedback: {
        correct:
          "Correcto. Los tres oxígenos aportan 48, así que la masa molar es 100 g/mol y 10.0 g son 0.10 mol.",
        incorrect:
          "Comprueba el subíndice del oxígeno: CaCO₃ tiene tres átomos de oxígeno, que aportan 3 × 16 = 48. La masa molar es 40 + 12 + 48 = 100 g/mol, así que divide 10.0 entre 100.",
      },
    },
    {
      id: "p2",
      prompt:
        "Una disolución contiene 0.0500 mol de soluto en 250 cm³ de disolución. Calcula su concentración en mol/dm³.",
      hint:
        "Convierte 250 cm³ a dm³ antes de dividir la cantidad por el volumen.",
      answer:
        "250 cm³ = 0.250 dm³. c = n ÷ V = 0.0500 ÷ 0.250 = 0.200 mol/dm³.",
      feedback: {
        correct:
          "Correcto. El volumen es 0.250 dm³, y dividir 0.0500 mol entre él da 0.200 mol/dm³.",
        incorrect:
          "No dividas entre 250. Convierte el volumen primero: 250 cm³ = 0.250 dm³, después divide 0.0500 entre 0.250.",
      },
    },
    {
      id: "p3",
      prompt:
        "Para C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, 0.10 mol de propano se quema por completo. Calcula la cantidad de dióxido de carbono formada y su masa. Usa M(CO₂) = 44 g/mol.",
      hint:
        "El coeficiente del CO₂ es 3, mientras que el del propano es 1. Aplica esa proporción antes de convertir en masa.",
      answer:
        "La proporción de propano a dióxido de carbono es 1:3, así que 0.10 mol de propano dan 0.30 mol de CO₂. Su masa es 0.30 mol × 44 g/mol = 13.2 g.",
      feedback: {
        correct:
          "Correcto. Multiplica por 3 para la proporción en moles y después por 44 para la masa.",
        incorrect:
          "La ecuación produce tres moles de CO₂ por cada mol de propano. Usa 0.10 × 3 = 0.30 mol y después multiplica por 44 g/mol.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Encuentra la cantidad en moles en 5.0 g de carbonato de calcio, CaCO₃. Usa M = 100 g/mol.",
      modelAnswer: "0.050 mol",
      marking: [
        "Usa n = masa ÷ masa molar.",
        "Sustituye 5.0 g y 100 g/mol; la unidad g/mol pertenece a la masa molar M.",
        "Da 0.050 mol con la unidad.",
      ],
      check: {
        accepted: ["0.050 mol", "0.05 mol", "0.050", "0.05"],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Encuentra la cantidad de soluto en 40.0 cm³ de disolución 0.250 mol/dm³. Da la respuesta en moles y muestra el cambio de volumen.",
      modelAnswer: "0.0100 mol",
      marking: [
        "Convierte 40.0 cm³ a 0.0400 dm³ dividiendo entre 1,000.",
        "Usa n = c × V = 0.250 × 0.0400.",
        "Da 0.0100 mol con la unidad.",
      ],
      check: {
        accepted: ["0.0100 mol", "0.01 mol", "0.0100", "0.01"],
      },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "La ecuación es 2H₂ + O₂ → 2H₂O. Mezclas 4.0 mol de hidrógeno con 1.0 mol de oxígeno. Encuentra el reactivo limitante. Calcula la mayor cantidad de agua formada. Explica por qué el otro reactivo está en exceso.",
      modelAnswer:
        "Divide cada cantidad por su coeficiente. El hidrógeno da 4.0 ÷ 2 = 2.0. El oxígeno da 1.0 ÷ 1 = 1.0. El oxígeno tiene el cociente menor. Así que el oxígeno es limitante. Un mol de oxígeno forma dos moles de agua. Así que se forman 2.0 mol de agua. Dos moles de hidrógeno reaccionan con ese mol de oxígeno. Eso deja 2.0 mol de los 4.0 mol iniciales de hidrógeno sin usar. El hidrógeno está en exceso. Se suministró más de lo que el oxígeno puede usar.",
      marking: [
        "Divide la cantidad de cada reactivo por su coeficiente.",
        "Identifica el oxígeno como reactivo limitante.",
        "Usa la proporción 1:2 de oxígeno a agua para obtener 2.0 mol de agua.",
        "Explica que quedan 2.0 mol de hidrógeno porque solo esa cantidad reaccionó.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "12.0 g de magnesio reaccionan por completo con ácido clorhídrico en exceso: Mg + 2HCl → MgCl₂ + H₂. Encuentra la masa de hidrógeno formada. Usa M(Mg) = 24 g/mol y M(H₂) = 2 g/mol.",
      modelAnswer:
        "La cantidad de magnesio es n = m ÷ M = 12.0 g ÷ 24 g/mol = 0.50 mol. La ecuación da un mol de H₂ por cada mol de Mg. Así que se forman 0.50 mol de H₂. Su masa es m = n × M = 0.50 mol × 2 g/mol = 1.0 g. El ácido está en exceso. Así que el magnesio es el reactivo limitante.",
      marking: [
        "Convierte 12.0 g de Mg en 0.50 mol usando su masa molar.",
        "Aplica la proporción 1:1 de Mg a H₂ para obtener 0.50 mol de H₂.",
        "Convierte 0.50 mol de H₂ en 1.0 g usando M(H₂) = 2 g/mol.",
        "Identifica el magnesio como limitante porque el ácido está en exceso.",
      ],
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt: "¿Cuál es la masa de 0.25 mol de dióxido de carbono, CO₂? Usa M(CO₂) = 44 g/mol.",
      modelAnswer: "11 g",
      marking: [
        "Usa m = n × M.",
        "Sustituye 0.25 mol y 44 g/mol para obtener 11 g con la unidad.",
      ],
      check: { accepted: ["11 g", "11g", "11", "eleven grams"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Un alumno tiene 10.0 g de carbonato de calcio, CaCO₃, y ácido clorhídrico en exceso. La reacción es CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O. Calcula la masa de dióxido de carbono que puede producirse. Usa M(CaCO₃) = 100 g/mol y M(CO₂) = 44 g/mol.",
      whyItTransfers:
        "La lección usó la combustión del propano para unir masa, moles y una proporción de ecuación ajustada. Aquí el alumno debe aplicar la misma cadena a otra reacción, con proporción 1:1 de gas y un reactivo en exceso, en vez de repetir los números del propano.",
      answer:
        "10.0 g de CaCO₃ son 10.0 ÷ 100 = 0.10 mol. La ecuación da un mol de CO₂ por cada mol de CaCO₃, así que se forman 0.10 mol de CO₂. Su masa es 0.10 × 44 = 4.4 g. El ácido está en exceso, así que no limita el producto; el carbonato de calcio es el reactivo limitante.",
      marking: [
        "Calcula la cantidad de CaCO₃ como 0.10 mol.",
        "Aplica la proporción 1:1 en moles para obtener 0.10 mol de CO₂.",
        "Convierte 0.10 mol de CO₂ en 4.4 g.",
        "Identifica el CaCO₃ como limitante porque el ácido está en exceso.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "Di qué es un mol y explica por qué un mol de agua y un mol de dióxido de carbono tienen masas distintas.",
      answer:
        "Un mol es 6.02 × 10²³ partículas. Un mol de agua tiene una masa de unos 18 g y un mol de dióxido de carbono tiene una masa de 44 g porque sus partículas tienen masas molares relativas distintas, aunque el número de partículas sea el mismo.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Calcula la cantidad de soluto en 50.0 cm³ de disolución 0.200 mol/dm³.",
      answer:
        "50.0 cm³ = 0.0500 dm³. n = c × V = 0.200 × 0.0500 = 0.0100 mol.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Para N₂ + 3H₂ → 2NH₃, 2.0 mol de nitrógeno se mezclan con 3.0 mol de hidrógeno. Identifica el reactivo limitante y calcula la cantidad de amoniaco formada.",
      answer:
        "Nitrógeno: 2.0 ÷ 1 = 2.0. Hidrógeno: 3.0 ÷ 3 = 1.0. El hidrógeno es limitante. La ecuación da dos moles de amoniaco por cada tres moles de hidrógeno, así que 3.0 mol de hidrógeno producen 2.0 mol de amoniaco.",
      when: "month-later",
    },
  ],

  summary: [
    "Un mol es 6.02 × 10²³ partículas. Un mol tiene una masa en gramos igual a la masa molar relativa. Esa masa es la masa molar, en g/mol.",
    "Cambia masa a moles con n = m ÷ M. Cambia un volumen a dm³ antes de usar n = c × V.",
    "Los coeficientes de una ecuación ajustada dan una proporción en moles. No dan una proporción de masas. Convierte cada masa en moles primero.",
    "El reactivo limitante tiene la menor cantidad dividida por su coeficiente. Limita el producto. El otro reactivo está en exceso.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada fórmula se lee con sus unidades, y cada sustitución va seguida de su comprobación de unidad en palabras: gramos divididos por gramos por mol dan moles.",
    },
    {
      need: "colour-vision",
      alternative:
        "El reactivo limitante se identifica por el cociente numérico y la palabra limitante, no por el color. El reactivo en exceso se etiqueta en texto y se indica su cantidad restante.",
    },
    {
      need: "dyslexia",
      alternative:
        "Los cálculos siguen un diseño fijo de cuatro líneas: fórmula, sustitución, aritmética, respuesta con unidad. El mismo diseño se usa en todos los ejemplos y evaluaciones.",
    },
    {
      need: "motor",
      alternative:
        "Todas las respuestas se escriben. Ninguna ecuación debe arrastrarse ni ajustarse moviendo piezas, y una respuesta en moles puede escribirse con dígitos normales como 0.0025.",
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
        "Todas las explicaciones, cálculos, ejercicios, evaluaciones y la transferencia con carbonato de calcio son originales de OpenMind.",
    },
    {
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Alcance citado según el contenido publicado de química del GCSE para química cuantitativa y el mol.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Equipo curricular de OpenMind",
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
      translator:
        "OpenMind research-based Spanish draft; awaiting native Spanish teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
